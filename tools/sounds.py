"""Пересобирает p/82_sounds.js: 8 звуков, выбранных пользователем (1Б 2касса 3мягкая 4ножницы 5Б 6В 7А 8звонок)."""
import re,subprocess,base64,json,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
src=open('tools/sound_make.py').read()
# свои звуки: берём функции синтеза из генератора страницы прослушивания, в том же порядке случайных чисел
g={}; exec(src.split('# --- library (CC0)')[0],g)
np=g['np']; SR=g['SR']
# музыка: сразу после звуков, чтобы случайные числа совпали со страницей прослушивания
exec('# --- music (own)'+src.split('# --- music (own)')[1].split('def level')[0],g)
def load(n):
    raw=subprocess.run(['ffmpeg','-v','error','-i','tools/sfx_src/'+n+'.flac','-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    x=np.frombuffer(raw,np.float32).astype(float); return x[np.argmax(np.abs(x)>.004):]
def level(x,target,fade=True):
    x=x-x.mean(); a=np.abs(x); act=x[a>a.max()*.05]
    y=x*min(target/(np.sqrt(np.mean(act**2))+1e-9),.85/a.max())
    if fade: n=min(len(y),int(.012*SR)); y[-n:]*=np.linspace(1,0,n)
    return y
def enc(x,br='64k'):
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ac','1','-ar',str(SR),'-i','-','-c:a','libmp3lame','-b:a',br,'-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
    return base64.b64encode(r).decode()
# станок В: один удар из серии (на один проход челнока)
stroke=g['loom'][2][:int(.40*SR)]
# прялка А: та же прялка без нарастания и затухания, ровно 6 оборотов, чтобы крутилась по кругу
d=6/3.2; t=g['T'](d+.1)
h=g['bp'](g['noise'](d+.1),420*.7,420*1.6)*(1-.85+.85*(.5+.5*np.sin(2*np.pi*3.2*t))**2)
n=int(d*SR); x=int(.1*SR); h=h[:n+x]; k=np.linspace(0,1,x); h[:x]=h[:x]*k+h[n:n+x]*(1-k); h=h[:n]
loop=g['mix']([(0,1,h)]+[(i/3.2,.25,g['tick'](700)) for i in range(6)],d)
S={'hammer':(g['hammer'][1],.11),'coin':(load('money-register'),.11),'btn':(load('click-button-soft'),.09),'shears':(load('props-scissors'),.11),
   'dice':(g['dice'][1],.11),'loom':(stroke,.09),'spin':(loop,.06),'bell':(load('props-shop-bell'),.09)}
data={k:enc(level(v,a,k!='spin')) for k,(v,a) in S.items()}
mus=[enc(level(x,.09),'80k') for n,x in g['music']]
tpl=open('tools/sounds_tpl.js').read()
open('p/82_sounds.js','w').write(tpl.replace('/*DATA*/{}',json.dumps(data)).replace('/*MUSIC*/[]',json.dumps(mus)))
print({k:len(v)//1024 for k,v in data.items()},'музыка',[len(v)//1024 for v in mus],'KB')
