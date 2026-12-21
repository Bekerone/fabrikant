#!/usr/bin/env python3
"""Собирает «Fab Pixel» из fabpixel.txt и подмножества Alegreya Sans / Neucha, встраивает в p/a.html между /*FONTS*/ и /*END FONTS*/.
   python3 tools/font/build_fonts.py <папка node_modules/@fontsource>   (нужны fonttools и brotli)"""
import sys,os,io,re,base64
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.merge import Merger
H=os.path.dirname(os.path.abspath(__file__)); FS=sys.argv[1]; U=100
SAME=dict(zip('АВЕКМНОРСТХаеорсух','ABEKMHOPCTXaeopcyx'))
def loops(px):
    e={}
    def add(a,b):
        if a in e.get(b,[]): e[b].remove(a)
        else: e.setdefault(a,[]).append(b)
    for x,y in px:   # y вверх, обход по часовой
        add((x,y),(x,y+1)); add((x,y+1),(x+1,y+1)); add((x+1,y+1),(x+1,y)); add((x+1,y),(x,y))
    out=[]
    while any(e.values()):
        s=next(k for k,v in e.items() if v); p=[s]; c=s; d=None
        while True:
            opts=e[c]
            if len(opts)>1 and d:   # касание углами: держимся своего пикселя (поворот направо)
                opts=sorted(opts,key=lambda n:(n[0]-c[0],n[1]-c[1])!=(d[1],-d[0]))
            n=opts[0]; e[c].remove(n); d=(n[0]-c[0],n[1]-c[1]); c=n
            if c==s: break
            p.append(c)
        q=[p[i] for i in range(len(p)) if (p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])!=(p[(i+1)%len(p)][0]-p[i][0],p[(i+1)%len(p)][1]-p[i][1])]
        out.append(q)
    return out
G={}
for ln in open(H+'/fabpixel.txt',encoding='utf8'):
    ln=ln.rstrip('\n')
    if not ln.strip(): continue
    ch=ln[0]; rest=ln[1:].strip(); top=0
    if ch=='#' and not rest: continue
    if rest.startswith('@'): t,rest=rest[1:].split(' ',1); top=int(t)
    if ' =' in rest: rest,t=rest.split(' ='); top=int(t)
    rows=rest.strip().split('/'); G[ch]=(top,rows)
for a,b in SAME.items(): G[a]=G[b]
order=['.notdef','space']; cmap={32:'space',160:'space'}; gl={}; mt={'.notdef':(500,0),'space':(300,0)}
for n in('.notdef','space'): gl[n]=TTGlyphPen(None).glyph()
for ch,(top,rows) in G.items():
    n='u%04X'%ord(ch); order.append(n); cmap[ord(ch)]=n; pen=TTGlyphPen(None)
    px={(i,6-top-j) for j,r in enumerate(rows) for i,c in enumerate(r) if c=='#'}
    for l in loops(px):
        pen.moveTo((l[0][0]*U,l[0][1]*U)); [pen.lineTo((x*U,y*U)) for x,y in l[1:]]; pen.closePath()
    gl[n]=pen.glyph(); mt[n]=((max(map(len,rows))+1)*U,min(x for x,y in px)*U)
fb=FontBuilder(1000,isTTF=True); fb.setupGlyphOrder(order); fb.setupCharacterMap(cmap); fb.setupGlyf(gl); fb.setupHorizontalMetrics(mt)
fb.setupHorizontalHeader(ascent=900,descent=-200); fb.setupNameTable({'familyName':'Fab Pixel','styleName':'Regular'}); fb.setupOS2(sTypoAscender=900,sTypoDescender=-200,sTypoLineGap=0,usWinAscent=1000,usWinDescent=200,sxHeight=500,sCapHeight=700); fb.setupPost()
fb.font.flavor='woff2'; b=io.BytesIO(); fb.save(b); faces=[('Fab Pixel','100 900','normal',b.getvalue())]
UN=''.join(map(chr,range(32,127)))+'£—–«»№·−×“”‘’„…é•\u00a0'+''.join(map(chr,range(0x410,0x450)))+'Ёё'
def lining(f):   # цифры сразу «высокие», без font-feature-settings
    if 'GSUB' not in f: return
    m={}
    for r in f['GSUB'].table.FeatureList.FeatureRecord:
        if r.FeatureTag=='lnum':
            for i in r.Feature.LookupListIndex:
                for st in f['GSUB'].table.LookupList.Lookup[i].SubTable:
                    st=getattr(st,'ExtSubTable',st); m.update(getattr(st,'mapping',{}))
    for t in f['cmap'].tables:
        for c in list(t.cmap):
            if 48<=c<=57 or c in(0xa3,0x25): t.cmap[c]=m.get(t.cmap[c],t.cmap[c])
def sub(fam,w,st='normal'):
    for s in('latin','cyrillic'):
        o=subset.Options(); o.flavor='woff2'; o.layout_features=['kern','ccmp','locl','mark']; o.hinting=False
        f=TTFont(f'{FS}/{fam}/files/{fam}-{s}-{w}-{st}.woff2'); sb=subset.Subsetter(o); sb.populate(text=UN); cov=[c for c in f.getBestCmap() if chr(c) in UN]; lining(f); sb.subset(f); f.flavor='woff2'; b=io.BytesIO(); f.save(b)
        yield b.getvalue(),cov
def ur(cs):
    cs=sorted(cs); r=[]
    for c in cs:
        if r and r[-1][1]==c-1: r[-1][1]=c
        else: r.append([c,c])
    return ','.join('U+%X'%a if a==b else 'U+%X-%X'%(a,b) for a,b in r)
css='@font-face{font-family:"Fab Pixel";font-weight:100 900;font-display:block;src:url(data:font/woff2;base64,%s) format("woff2")}\n'%base64.b64encode(faces[0][3]).decode()
tot=len(faces[0][3]); print('Fab Pixel',tot)
for fam,nm,w,cw in(('alegreya-sans','Alegreya Sans',500,'400 500'),('alegreya-sans','Alegreya Sans',700,'600 900'),('neucha','Neucha',400,'100 900')):
    for d,cov in sub(fam,w):
        tot+=len(d); print(nm,w,len(d),len(cov)); css+='@font-face{font-family:"%s";font-weight:%s;font-display:block;src:url(data:font/woff2;base64,%s) format("woff2");unicode-range:%s}\n'%(nm,cw,base64.b64encode(d).decode(),ur(cov))
print('всего woff2',tot,'байт; в base64',len(css))
p=H+'/../../p/a.html'; s=open(p,encoding='utf8').read()
assert '/*FONTS*/' in s; s=re.sub(r'/\*FONTS\*/.*?/\*END FONTS\*/',lambda m:'/*FONTS*/\n'+css+'/*END FONTS*/',s,flags=re.S); open(p,'w',encoding='utf8').write(s)
if len(sys.argv)>2: open(sys.argv[2],'w').write(css)
