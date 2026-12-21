/* ---------- people: hand-drawn heads + procedural clothes. SPX.ch option = character key ----------
   frames: 0 idle, 1..4 walk (step, pass, step, pass), 5 blink, 6-7 working hands, 8 sitting, 9 sitting + blink; option 'key/down|up|side' */
var CHOX=15, CHOY=38, CHSW=30, CHSH=42;
/* ---- colour ramps: 6 steps from one base colour (index 3 = base); shadows go to plum, lights to yellow ---- */
var _chR={};
function chHex(r,g,b){ function k(v){ return Math.max(0,Math.min(255,Math.round(v))); } return '#'+((1<<24)|(k(r)<<16)|(k(g)<<8)|k(b)).toString(16).slice(1); }
function chMix(a,b,t){ var p=pc(a),q=pc(b); return chHex(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t); }
function chMul(a,f){ var p=pc(a); return chHex(p[0]*f,p[1]*f,p[2]*f); }
function chSat(a,f){ var p=pc(a),m=(p[0]*0.3+p[1]*0.55+p[2]*0.15); return chHex(m+(p[0]-m)*f,m+(p[1]-m)*f,m+(p[2]-m)*f); }
function chRamp(c,kind){ var k=c+(kind||''); if(_chR[k])return _chR[k]; var r,p=pc(c),lum=(p[0]*0.3+p[1]*0.55+p[2]*0.15);
  if(kind==='skin'){ c=chSat(c,1.08); r=['#6b2f35',chMix(chMul(c,0.62),'#8e2f3c',0.22),chMix(chMul(c,0.85),'#c0584a',0.2),c,chMix(c,'#fff0cc',0.42),chMix(c,'#fff8e4',0.72)]; }
  else if(kind==='hair'){ c=lum<48?chMix(c,'#4a3038',0.45):chSat(c,1.2); r=[chMix(chMul(c,0.34),'#2a1030',0.35),chMix(chMul(c,0.55),'#3a1640',0.24),chMix(chMul(c,0.78),'#5a2440',0.12),c,chMix(chMul(c,1.2),'#ffce7a',lum<60?0.17:0.22),chMix(chMul(c,1.32),'#ffe9a8',lum<60?0.34:0.48)]; }
  else { if(lum<62)c=chMix(c,'#5c5a78',0.24); else if(lum<190)c=chSat(chMul(c,1.06),1.36-Math.min(0.34,(Math.max(p[0],p[1],p[2])-Math.min(p[0],p[1],p[2]))/330)); r=[chMix(chMul(c,0.36),'#24123a',0.36),chMix(chMul(c,0.56),'#331a4c',0.24),chMix(chMul(c,0.79),'#4a2a5c',0.12),c,chMix(chMul(c,1.12),'#ffe6a0',0.17),chMix(chMul(c,1.2),'#fff2c0',0.4)]; }
  return (_chR[k]=r); }
/* ---- head grids: 16 wide, head occupies columns 2..13, rows 3..14. Digits = steps of the ramp ---- */
var CHFACE={
 down:['','','','.....444443.....','...44444333322..','..444444433332..','..444444433332..','..344444443332..','..344444443332..','..344444443332..','..344444443332..','..234444443321..','...3444443332...','...2344433322...','....22333322....'],
 side:['','','','....44444333....','...4444444433...','..444444444433..','..444444444443..','..344444444443..','..334444444443..','..333344444443..','..3333444444443.','..23333444444442','...233334444433.','....2333344443..','.....22233332...'],
 up:['','','','.....444443.....','...44444333322..','..444444433332..','..444444433332..','..344444443332..','..344444443332..','..333333333332..','..333333333332..','..233333333321..','...2222222222...','....11222211....','.....111111.....']};
var CHHAIR={
 messy:{
  down:['','......3..33.....','....34443333....','...3455444332...','..345554343322..','..345443443322..','.23443343333221.','..3433343232211.','..3432.232.322..','..32....2...21..','..2..........1..'],
  side:['','.....33..3......','...3444433332...','..345554443332..','..3455444343332.','.234544343433321','..34433343432322','..3343332332211.','..23333321..2...','..2333321.......','..123332........','...12321........','....111.........'],
  up:['','......3..33.....','....34443333....','...3455444332...','..345554343322..','..345443443322..','.23454344333221.','..3444334333211.','..344334333321..','..333334323321..','..233233323221..','..122332232211..','...1122132211...','.....111111.....']},
 neat:{
  down:['','','.....333333.....','...3455443332...','..345544433332..','..345431233332..','..34432.1333321.','..3432....13321.','..332.......21..','..32........21..','..2..........1..'],
  side:['','','....3333333.....','...34554433322..','..345554443332..','..3454443333332.','..344433333321..','..33433321...1..','..3333321.......','..2333221.......','..123321........','...12221........','....111.........'],
  up:['','','.....333333.....','...3455444332...','..345554433322..','..345444333322..','..344443333322..','..344433333221..','..333433332221..','..333333322221..','..233333222211..','..122332222211..','...1122222211...','.....111111.....']},
 crop:{
  down:['','','','....3444333.....','...3454443332..','..345433333322..','..3443333233222.','..33..2..2..32..','..32........21..','..2..........1..'],
  side:['','','','....3444333.....','...34544333322..','..345443333333..','..3443333323222.','..33333321......','..2333321.......','..2333221.......','..122321........','...11221........'],
  up:['','','','....3444333.....','...3454443332..','..345443333322..','..344433333322..','..333433333221..','..333333332221..','..233333322221..','..122332222211..','...1222222211...','....11111111....']},
 bald:{
  down:['','','','','................','................','................','.23..........2..','.332........321.','.332........321.','.32..........21.','.22..........11.','.12.............'],
  side:['','','','','................','................','................','..233...........','.333332.........','.3343332........','.23433321.......','.12333321.......','..1232221.......','...1111.........'],
  up:['','','','','................','................','................','.22..........1..','.333........221.','.3343333333221..','.23434333332211.','.12333433322211.','..122333222211..','...1111111111...']},
 lady:{
  down:['','','.....334433.....','...3455443332...','..345554443332..','..345444333332..','..3444311333322.','..3432....23321.','..332......221..','..32........21..','..2..........1..','..2..........1..'],
  side:['','','....3344433.....','...3455544332...','..345554443333..','..3454444333332.','..3444333333322.','..3433333322.2..','..3333332.......','..2333321.......','..233332........','..122321........','...11221........'],
  up:['','','.....334433.....','...3455443332...','..345554443332..','..345444333322..','..344443333322..','..344343333221..','..334333332221..','..233333232211..','..122333222211..','...1223222211...','....11222211....']},
 fringe:{
  down:['','','.....334433.....','...3455443332...','..345554443332..','..345444433332..','..344343343332..','..343343334332..','..3323.232.232..','..32........21..','..2..........1..','..2..........1..'],
  side:['','','....3344433.....','...3455544332...','..345554443333..','..3454444333332.','..34443333343332','..34333333433322','..3333332..2.2..','..2333321.......','..233332........','..122321........','...11221........'],
  up:null},
 back:{ /* combed back, no fringe */
  down:['','','.....444333.....','...3445443332...','..345444333322..','..344333333322..','..3322222222321.','..33........221.','..32........21..','..2..........1..'],
  side:['','','....3444333.....','...3455443332...','..345544333332..','..345443333322..','..34443333222...','..3433332.......','..3333321.......','..2333221.......','..122321........','...11221........'],
  up:null}};
CHHAIR.fringe.up=CHHAIR.lady.up; CHHAIR.back.up=CHHAIR.lady.up;
/* extra locks: drawn over the shoulders / behind */
var CHXTRA={
 bun:{down:['.......3432.....','......345432....','......234321....'],side:['.','.','..','.3432...........','345432..........','344321..........','233211..........','.1111...........'],up:['.....34432......','....3454332.....','....3443221.....','....2332211.....','.....11111......']},
 long:{down:{r:7,g:['.33..........2..','.343........332.','.343........332.','.343........332.','.334........322.','.333........322.','.3432......2322.','.3333......3222.','.2343......3221.','.1333......2221.','..233......221..','...1........1...']},
  side:{r:7,g:['.33333..........','.343333.........','.3433332........','.3434332........','.3334332........','.33343332.......','.33343332.......','.23433322.......','.2343332........','.1333321........','..123221........','...1121.........']},
  up:{r:6,g:['.33..........2..','.3434333333332..','.3434433333232..','.3434433323232..','.3334343323222..','.3334343323222..','.3333343323222..','.2334343323221..','.2333343322221..','.1334333322221..','.1233323322211..','..12331222211...','...11.1211.1....']}},
 bob:{down:{r:7,g:['.33..........2..','.343........332.','.343........332.','.343........332.','.334........322.','.333........322.','.2333......3221.','.12321....12211.']},
  side:{r:7,g:['.3333...........','.343333.........','.3434332........','.3433332........','.3334332........','.33343332.......','.23333322.......','..1222211.......']},
  up:{r:6,g:['.33..........2..','.3434433333232..','.3434433323232..','.3434433323232..','.3334343323222..','.3334343323222..','.2333343323221..','.1233323322211..','..11111111111...']}},
 curly:{down:{r:0,g:['.....3344332....','...344543433222.','..34543443433232','.345434334343321','.343343433333232','2343334333233321','.34432.2..2.2332','23322........221','.343..........32','3432..........21','2332.........232','.2332.......2321','.1232.......221.','..1221.....211..']},
  side:{r:0,g:['....3344332.....','..34454344322...','.3454344343322..','345434434334332.','3434334333433322','.343433433323322','3343343333..23..','2334334332......','.333433332......','3343343321......','2333433232......','.233323321......','.123222321......','..11.1211.......']},
  up:{r:0,g:['.....3344332....','...34454343322..','..3454344343322.','.345434434343321','.344343343333321','2343343433433321','.334334334333321','2334343343323211','.333433433232321','3343343343332321','2333433233232211','.23323323323211.','.12232232211211.','..11.112211.1...']}}
};
function chGrid(p,x,y,g,r,flip){ if(!g)return; for(var j=0;j<g.length;j++){ var s=g[j]; for(var i=0;i<s.length;i++){ var c=s.charCodeAt(flip?s.length-1-i:i)-48; if(c>=0&&c<6)p.set(x+i,y+j,r[c]); } } }
/* ---- character descriptions ---- */
var CHX={ /* personal touches on top of ap; keys are the drawChar palettes */
 n_john:{hd:'crop',wapron:'#a5673a',bigNose:1},
 n_sarah:{hd:'lady'},
 n_william:{hd:'neat',temple:'#a8a49a',long:1,cravat:'#f2ece0',book:1},
 n_eliza:{hd:'none',ex:'curly'},
 n_henry:{hd:'messy',kneepatch:'#6a6a80',cravat:'#b5533a'},
 n_jane:{hd:'lady',ex:'bun',tired:1,shawl:'#b09a86'},
 n_anna:{hd:'lady',twin:1,kid:1},
 n_thomas:{hd:'crop',hat:'wide',long:1,cravat:'#8a4a32'},
 n_charles:{hd:'bald',old:1,cane:1,cravat:'#8a5a4a'},
 n_mary:{hd:'lady',ex:'bob'},
 n_rose:{hd:'fringe',ex:'long'},
 n_ella:{hd:'lady',ex:'bun',lock:1},
 n_edward:{hd:'crop',wapron:'#8a5230',rolledM:1},
 n_james:{hd:'neat',long:1,cravat:'#f2ece0'},
 n_marta:{hd:'back'},
 n_richard:{hd:'neat',long:1,cravat:'#f4f0e6',chain:1},
 n_kay:{hd:'crop'}, n_arkwright:{hd:'back',long:1,cravat:'#f4f0e6',old:1}, n_crompton:{hd:'messy',long:1}, n_watt:{hd:'neat',long:1,cravat:'#f2ece0',old:1},
 n_cartwright:{hd:'bald',long:1,cravat:'#ffffff'}, n_tennant:{hd:'neat',long:1,cravat:'#efe8d8'}, n_leroux:{hd:'back',long:1,cravat:'#efe8d8',ex:'bun'}, n_stephenson:{hd:'crop',cravat:'#8a3a32'}
};
/* mill hands: 14 different people, chosen by id */
var CHWORK=[
 {skin:'#eeb98c',hair:'#6b4428',hd:'messy',hat:'cap',hatc:'#5a6a8a',coat:'#8a6a48',shirt:'#e8dfc8',pants:'#4c4a58',boots:'#33231c',vest:'#5f6f4a',cravat:'#b5432f'},
 {skin:'#f3c9a2',hair:'#a4532a',hd:'lady',ex:'bun',skirt:'#4c5f86',coat:'#5f7fae',shirt:'#ece4d0',sleeve:'#ece4d0',rolled:1,apron:'#eee4cc',boots:'#33231c',eye:'#4f7a4a',belt:'#8a5a3a',collar:'#ece4d0',freckles:1},
 {skin:'#d99c6c',hair:'#241a18',hd:'crop',hat:'none',coat:'#e4dac0',shirt:'#e4dac0',pants:'#5b4632',boots:'#2a1c18',braces:'#7a3a2a',rolledM:1,stubble:1},
 {skin:'#f0c39a',hair:'#d9ad58',hd:'lady',hat:'kerchief',hatc:'#c04a3a',skirt:'#6a4a3a',coat:'#a87a3a',shirt:'#ece4d0',sleeve:'#ece4d0',rolled:1,boots:'#33231c',eye:'#4a7ab0',apron:'#d8cfae',collar:'#ece4d0'},
 {skin:'#ecb58a',hair:'#8a5a34',hd:'messy',hat:'flat',hatc:'#7a5a3a',coat:'#4f7a62',shirt:'#e8dfc8',pants:'#4a4038',boots:'#2a1c18',vest:'#b08a4a',cravat:'#e8dfc8',beard:'#8a5a34'},
 {skin:'#f0c8a2',hair:'#4a2e20',hd:'fringe',hat:'bonnet',hatc:'#f4ecd8',skirt:'#8a3f4a',coat:'#a84a52',shirt:'#ece4d0',apron:'#f0e8d2',boots:'#2a1c18',eye:'#6a4a2a',cuff:'#f0e8d2',collar:'#f0e8d2'},
 {skin:'#e6b083',hair:'#b9b2a4',hd:'bald',old:1,coat:'#7a5a7a',shirt:'#e8dfc8',pants:'#4c4a58',boots:'#2a1c18',vest:'#8a7a5a',wapron:'#9a6238',stache:1},
 {skin:'#dea878',hair:'#2c1c1a',hd:'back',braid:1,acc:'#e0a03a',skirt:'#3f6a5c',coat:'#4f8a74',shirt:'#ece4d0',sleeve:'#ece4d0',rolled:1,boots:'#33231c',eye:'#3a2a1c',belt:'#e0a03a',collar:'#ece4d0'},
 {skin:'#f2c6a0',hair:'#c8682e',hd:'messy',hat:'none',coat:'#b0762f',shirt:'#ece4d0',pants:'#3f4c66',boots:'#33231c',vest:'#4a5a86',rolledM:1,freckles:1,kidish:1},
 {skin:'#eab98e',hair:'#8d8478',hd:'lady',ex:'bun',hat:'bonnet',hatc:'#cfd8e0',skirt:'#5a5470',coat:'#75709a',shirt:'#ece4d0',apron:'#dcd6c8',boots:'#2a1c18',old:1,eye:'#5a6a7a',shawl:'#a08a9a'},
 {skin:'#c98a5c',hair:'#1f1716',hd:'crop',hat:'cap',hatc:'#8a3a32',coat:'#506a92',shirt:'#e4dac0',pants:'#5b4632',boots:'#2a1c18',vest:'#8a6a3a',stache:1},
 {skin:'#f3cba6',hair:'#7a4a2a',hd:'fringe',ex:'long',hat:'kerchief',hatc:'#4a7ab0',skirt:'#a0763c',coat:'#c09448',shirt:'#ece4d0',sleeve:'#ece4d0',rolled:1,boots:'#33231c',eye:'#5a8a4a',belt:'#6a4a2a',collar:'#ece4d0'},
 {skin:'#e8b488',hair:'#5a3a26',hd:'neat',hat:'none',coat:'#8a4a3a',shirt:'#ece4d0',pants:'#4a4038',boots:'#2a1c18',wapron:'#a5673a',beard:'#5a3a26',rolledM:1},
 {skin:'#efc096',hair:'#cda75e',hd:'crop',hat:'flat',hatc:'#5c6a52',coat:'#66768a',shirt:'#e4dac0',pants:'#4e3f38',boots:'#2a1c18',vest:'#9a4a3a',cravat:'#d8a23a',stubble:1}
];
/* well-dressed casino guests (ids 701..704) */
var CHGUEST=[
 {skin:'#ecc09a',hair:'#3a2a22',hd:'neat',hat:'top',hatc:'#3a3448',coat:'#4a5a92',shirt:'#f4f0e6',pants:'#c9b48c',boots:'#2a1c18',vest:'#d0a848',cravat:'#f4f0e6',long:1,stache:1},
 {skin:'#f0c8a4',hair:'#4a2e22',hd:'neat',coat:'#2e6a54',shirt:'#f4f0e6',pants:'#3a3848',boots:'#231820',vest:'#e0d4b0',cravat:'#f4f0e6',long:1},
 {skin:'#f4d0ae',hair:'#e0b860',hd:'lady',ex:'bun',acc:'#c8434a',skirt:'#8a3a6a',coat:'#a64a80',shirt:'#f4ecdc',cuff:'#f4ecdc',collar:'#f4ecdc',belt:'#f0c860',trim:'#f0c860',boots:'#33231c',eye:'#4a7ab0',mouth:'smile'},
 {skin:'#e4ac80',hair:'#8d8478',hd:'bald',old:1,coat:'#a83a34',shirt:'#f4f0e6',pants:'#e6dcc0',boots:'#231820',vest:'#e6dcc0',cravat:'#f4f0e6',long:1,stache:1,chain:1}];
function chWorker(id){ id=Math.abs(id|0); if(id>=701&&id<=704)return CHGUEST[id-701]; return CHWORK[id%CHWORK.length]; }
var CHBASE={
 player:{skin:'#f3c8a0',hair:'#7a4726',hd:'messy',coat:'#3f74c2',shirt:'#f4ecd8',pants:'#6b5138',boots:'#4a2c20',vest:'#c08a44',cravat:'#cf4636',eye:'#3a5f96',hero:1},
 merchant:{skin:'#eebc92',hair:'#4a3022',hd:'neat',hat:'top',hatc:'#33304a',coat:'#c03c30',shirt:'#f6f0e0',pants:'#4a4660',boots:'#2c1e22',apron:'#f0e6ca',stache:1,cravat:'#e8b84a',cheek:1}
};
var _chA={};
/* full description by palette key; APS (filled by the game) + CHX, or CHBASE / workers */
function chAp(k){ var a=_chA[k]; if(a)return a; var src=null,q;
  if(CHBASE[k])src=CHBASE[k]; else if(/^w\d+$/.test(k))src=chWorker(+k.slice(1)); else if(typeof APS!=='undefined'&&APS[k])src=APS[k]; else if(CHTEST[k])src=CHTEST[k];
  a={}; if(src)for(q in src)a[q]=src[q]; else { a={}; src=CHWORK[0]; for(q in src)a[q]=src[q]; return a; }
  if(CHX[k])for(q in CHX[k])a[q]=CHX[k][q]; return (_chA[k]=a); }
function chNorm(a){ var hs=a.hs; if(!a.hd)a.hd=a.skirt?(a.noFringe?'back':'lady'):'neat'; if(!a.ex&&(hs==='bun'||hs==='long'))a.ex=hs; if(hs==='braid'&&!a.twin)a.braid=1; return a; }

/* ---------- the painter ---------- */
function chDraw(p,ap,dir,f){ ap=chNorm(ap);
  var side=dir==='side',back=dir==='up',wm=!!ap.skirt,kid=!!ap.kid, sit=f>=8, blink=f===5||f===9, work=f===6?1:f===7?2:0, st=f>=1&&f<=4?f:0;
  var S=chRamp(ap.skin,'skin'),Hr=chRamp(ap.hair,'hair'),C=chRamp(ap.coat),Sl=chRamp(ap.sleeve||ap.coat),V=ap.vest?chRamp(ap.vest):null,W=chRamp(ap.shirt||'#e8dfc8'),Pt=chRamp(ap.pants||'#4a4038'),B=chRamp(chMix(ap.boots||'#2a1c14',wm?'#7a4c34':'#6e4a38',0.42));
  var Sk=wm?chRamp(ap.skirt):null,An=ap.apron?chRamp(ap.apron):null,Wa=ap.wapron?chRamp(ap.wapron):null,Cr=ap.cravat?chRamp(ap.cravat):null,X=15;
  if(ap.braces)Sl=C=W;
  var legH=kid?7:9, bodyH=kid?8:9, lift=(st===2||st===4)?1:0, sw=st===1?1:st===3?-1:0, half=st===2?1:st===4?-1:0;
  if(sit)lift=-2;
  var yF=37, hip=yF-legH+1-lift, sh=hip-bodyH, hy=sh-15; /* grid row 14 = chin, sits on row sh-1 */
  var stoop=ap.old&&side?1:0, i,j,k,x,y,c,u;
  function row(a,b,yy,col){ p.rect(a,yy,b-a+1,1,col); }

  /* hair falling behind the back */
  var ex=ap.ex&&CHXTRA[ap.ex], hx=X-8+stoop;
  /* ---- legs ---- */
  function boot(x0,yy,w,dk){ p.rect(x0,yy-3,w,4,B[2]); if(dk){ p.rect(x0+w-1,yy-3,1,4,B[1]); p.rect(x0,yy-3,w,1,B[1]); }; if(!dk){ p.rect(x0,yy-3,w,1,B[4]); p.set(x0+1,yy-1,B[4]); p.set(x0,yy-2,B[3]); p.set(x0+1,yy-2,B[3]); } p.rect(x0,yy,w,1,B[1]); }
  function legF(x0,len,dk,out){ var P=Pt; for(j=0;j<len;j++){ p.set(x0,hip+j,P[dk?2:4]); p.set(x0+1,hip+j,P[dk?2:3]); p.set(x0+2,hip+j,P[dk?1:2]); } if(!dk){ p.set(x0+1,hip+3,P[2]); p.set(x0,hip+4,P[3]); }
    var yb=hip+len+(kid?2:3); boot(out<0?x0-1:x0,yb,4,dk); }
  function legS(len,off,dk,lifted){ /* side leg: off = forward shift at the foot */
    var n=len+4,yy,o=0; for(j=0;j<n;j++){ o=Math.round(off*Math.min(1,(j+1)/(n-2))); yy=hip+j; if(yy>yF-(lifted||0))break; if(j<n-4){ p.set(X-2+o,yy,Pt[dk?2:3]); p.set(X-1+o,yy,Pt[dk?2:4]); p.set(X+o,yy,Pt[dk?1:3]); p.set(X+1+o,yy,Pt[dk?1:2]); } }
    yy=yF-(lifted||0); x=X-2+Math.round(off); var bk=dk?chMix(B[1],B[2],0.65):B[2]; p.rect(x,yy-3,4,4,bk); p.rect(x+4,yy-1,1,2,bk); if(dk)p.rect(x,yy-3,4,1,B[1]); if(!dk){ p.rect(x,yy-3,4,1,B[4]); p.set(x+1,yy-2,B[3]); p.set(x+3,yy-1,B[4]); p.set(x+2,yy-2,B[3]); } p.rect(x,yy,5,1,B[1]); }
  /* ---- skirt ---- */
  function skirt(){ var top=hip-1,bot=yF-1,n=bot-top,bw=kid?5.2:6.6; 
    if(sit){ top=hip-1; for(j=0;j<5;j++){ for(i=-4+(j<1?1:0);i<=6;i++)p.set(X+i,top+j,Sk[j===0?4:j<3?3:i>4?1:2]); } for(j=5;j<=bot-top;j++)for(i=1;i<=6;i++)p.set(X+i,top+j,Sk[i===1?4:i>4?1:i===4?2:3]); p.rect(X+3,yF-1,4,2,B[2]); return; }
    /* boots under the hem */
    if(side){ var a1=sw*2; p.rect(X-2-(a1),yF-1-(sw?1:0),4,2,B[1]); p.rect(X-1+a1,yF-1,4,2,B[2]); p.set(X+1+a1,yF-1,B[4]); p.rect(X-1+a1,yF,4,1,B[1]); }
    else { p.rect(X-4,yF-1-(sw<0?1:0),3,2,B[sw<0?1:2]); p.rect(X+1,yF-1-(sw>0?1:0),3,2,B[sw>0?1:2]); if(!back){ p.set(X-3,yF-1-(sw<0?1:0),B[4]); p.set(X+2,yF-1-(sw>0?1:0),B[4]); } }
    var hem=bot-(kid?1:0);
    for(y=top;y<=hem;y++){ k=(y-top)/(hem-top); var hw=(side?3.3:3.8)+(bw-(side?3.6:3.6))*Math.sqrt(Math.min(k,0.72)/0.72), sx=Math.round(sw*(side?0.9:0.8)*Math.min(1,k*1.3)), a=Math.round(X-hw)+sx, b=Math.round(X+hw)-1+sx; if(side&&sw&&k>0.6){ a--; b++; }
      if(y===hem){ a++; b--; }
      for(x=a;x<=b;x++){ u=(x-a+0.5)/(b-a+1); c=u<0.12?4:u<0.62?3:u<0.86?2:1; if(u>0.12&&u<0.27&&k>0.15)c=4; 
        var f1=Math.abs(u-(0.36-0.06*k)),f2=Math.abs(u-(0.68+0.04*k)); if(k>0.28&&f1<0.045)c=2; if(k>0.18&&f2<0.045)c=1; if(k>0.55&&Math.abs(u-0.52)<0.05)c=2;
        if(y===hem)c=Math.max(1,c-1); if(y===top)c=1; p.set(x,y,Sk[c]); }
      if(y===hem-1&&ap.trim){ var Tr=chRamp(ap.trim); for(x=a;x<=b;x++)p.set(x,y,Tr[x-a<3?4:x>b-3?2:3]); }
      if(y===hem&&ap.worn)for(x=a+1;x<b;x+=3)p.set(x,y,Sk[0]);
      if(An&&!back){ var aw=Math.round((side?1.4:2.6)+k*1.1), ax=side?X+1+sx:X-aw+sx, bx=side?b-0:X+aw-1+sx; if(y<hem-1)for(x=ax;x<=bx;x++){ c=x===ax?4:x>=bx-1?2:3; if(k>0.35&&x===X+(side?2:0)+sx)c=2; if(y===hem-2)c=2; if(y===top)c=4; p.set(x,y,An[c]); } }
    }
    if(ap.patch&&!back&&!An){ var Pa=chRamp(ap.patch); x=side?X-3:X-4; y=top+(kid?2:4); p.rect(x,y,3,3,Pa[4]); p.set(x+2,y+2,Pa[2]); p.set(x+1,y+1,Pa[3]); p.set(x+3,y+1,Sk[1]); p.set(x+1,y+3,Sk[1]); }
    if(ap.patch&&An&&!back){ Pa=chRamp(ap.patch); x=side?X-3:X+4; p.rect(x,hem-4,2,2,Pa[3]); } }
  /* ---- arms ---- */
  function cuffHand(x0,yy,dk,w){ p.rect(x0,yy,w||2,2,S[dk?2:3]); if(!dk)p.set(x0,yy,S[4]); p.set(x0+(w||2)-1,yy+1,S[dk?1:2]); }
  function armF(left,mode){ /* mode: 0 rest, 1 forward, -1 back, 2 raised (working, seen from the back) */
    var x0=left?(wm?X-6:X-6):(wm?X+4:X+4), y0=sh+1, n=kid?5:6, dk=mode<0, bare=(ap.rolled||ap.rolledM)?3:0, q=left?0:1;
    if(wm)x0+=left?1:-1;
    if(mode===2)n=3;
    if(mode===1)n-=1; 
    for(j=0;j<n;j++){ var R_=j>=n-bare?S:Sl, l=left?[4,3]:[3,2]; if(dk)l=[2,1]; p.set(x0,y0+j,R_[l[0]]); p.set(x0+1,y0+j,R_[l[1]]); }
    if(bare){ p.set(x0,y0+n-bare-1,Sl[dk?1:5]); p.set(x0+1,y0+n-bare-1,Sl[dk?1:left?4:3]); }
    else { var Cu=ap.cuff?chRamp(ap.cuff):null; p.set(x0,y0+n-1,Cu?Cu[4]:Sl[2]); p.set(x0+1,y0+n-1,Cu?Cu[2]:Sl[1]); if(!wm&&!Cu&&!dk&&V)p.set(x0,y0+n-1,W[3]),p.set(x0+1,y0+n-1,W[2]); }
    if(ap.elbow&&!dk){ var El=chRamp(ap.elbow); p.rect(x0,y0+2,2,1,El[2]); }
    if(!dk&&!bare)p.set(x0+1,y0+3,Sl[left?2:1]);
    if(mode===2){ var o2=left?-1:1; for(j=0;j<3;j++){ R_=bare&&j>0?S:Sl; p.set(x0+o2,y0+2-j,R_[left?4:3]); p.set(x0+1+o2,y0+2-j,R_[left?3:2]); } p.rect(x0+o2,y0-2,2,2,S[3]); p.set(x0+o2,y0-2,S[4]); p.set(x0+1+o2,y0-1,S[2]); return; }
    cuffHand(x0+(mode===1?(left?1:-1):0),y0+n,dk); p.set(left?x0+0:x0+1,y0,Sl[left?4:2]); }
  function armS(off,dk,fwd){ var n=kid?6:7,bare=(ap.rolled||ap.rolledM)?3:0,x0=X-2+stoop,y0=sh+1,o=0;
    if(fwd){ /* bent forearm reaching forward */ var up=fwd===1?0:1; for(j=0;j<4;j++){ p.set(x0,y0+j,Sl[4]); p.set(x0+1,y0+j,Sl[3]); p.set(x0+2,y0+j,Sl[1]); } for(i=0;i<6;i++){ var RR=(bare&&i>1)||i>4?S:Sl; p.set(x0+1+i,y0+3-(i>2?up:0),RR[4]); p.set(x0+1+i,y0+4-(i>2?up:0),RR[2]); } p.set(x0+7,y0+3-up,S[3]); return; }
    for(j=0;j<n;j++){ o=Math.round(off*j/(n-1)); var R_=j>=n-bare?S:Sl; p.set(x0+o,y0+j,R_[dk?1:4]); p.set(x0+1+o,y0+j,R_[dk?1:3]); if(!(bare&&j>=n-bare))p.set(x0+2+o,y0+j,R_[dk?1:1]); else p.set(x0+2+o,y0+j,R_[dk?1:2]);
      if(j===n-1&&!bare){ var Cu=ap.cuff?chRamp(ap.cuff):V&&!wm?W:Sl; p.rect(x0+o,y0+j,3,1,Cu[dk?1:Cu===Sl?2:3]); }
      if(bare&&j===n-bare-1&&!dk)p.rect(x0+o,y0+j,3,1,Sl[5]); if(ap.elbow&&!dk&&j===3)p.rect(x0+o,y0+j,2,1,chRamp(ap.elbow)[2]); }
    p.rect(x0+o,y0+n,3,2,S[dk?1:3]); if(!dk){ p.set(x0+o,y0+n,S[4]); p.set(x0+2+o,y0+n+1,S[2]); p.set(x0+2+o,y0+n,S[2]); } }
  /* ---- torso ---- */
  function torsoF(){ var a=wm?X-3:X-4,b=wm?X+2:X+3;
    for(j=0;j<bodyH;j++){ y=sh+j; for(x=a;x<=b;x++){ u=x-a; c=x===a?4:x<=X?3:x<b?3:2; if(x===b)c=1; if(j===bodyH-1)c=Math.max(1,c-1); p.set(x,y,C[c]); } p.set(a,y,C[j>1?1:4]); }
    row(a-1,b+1,sh,C[4]); p.set(b+1,sh,C[2]); p.set(b,sh,C[3]);
    if(back){ p.set(X,sh+3,C[2]); for(j=3;j<bodyH;j++)p.set(X-(wm?0:0),sh+j,C[wm?3:2]); row(X-2,X+1,sh+bodyH-3,C[2]); p.set(a+1,sh+2,C[4]); p.set(a+2,sh+2,C[4]); p.set(a+1,sh+3,C[4]); }
    if(ap.braces){ var Bz=chRamp(ap.braces); for(j=0;j<bodyH;j++){ if(back){ p.set(X-2+Math.min(1,j>>2),sh+j,Bz[2]); p.set(X+1-Math.min(1,j>>2),sh+j,Bz[1]); } else { p.set(X-3,sh+j,Bz[3]); p.set(X+2,sh+j,Bz[2]); } } p.rect(a,sh+bodyH-1,b-a+1,1,Pt[2]); if(!back){ p.set(X-1,sh+2,W[2]); p.set(X-1,sh+4,W[1]); p.set(X-1,sh+6,W[1]); } }
    if(!back){
      if(V){ for(j=0;j<bodyH;j++){ y=sh+j; p.set(X-2,y,V[4]); p.set(X-1,y,V[3]); p.set(X,y,V[3]); p.set(X+1,y,V[2]); if(j>2&&j%2===1)p.set(X-1,y,RP.brass[4]); else if(j>2)p.set(X-1,y,V[2]); } p.rect(X-2,sh+bodyH-1,4,1,V[1]);
        /* lapels */ p.set(X-3,sh+1,C[5]); p.set(X-3,sh+2,C[5]); p.set(X-2,sh+2,C[4]); p.set(X-2,sh+3,C[1]); p.set(X-3,sh+3,C[4]); p.set(X+2,sh+1,C[4]); p.set(X+2,sh+2,C[4]); p.set(X+1,sh+2,C[3]); p.set(X+1,sh+3,C[1]); for(j=4;j<bodyH;j++){ p.set(X-3,sh+j,C[4]); p.set(X+2,sh+j,C[1]); }
        if(ap.chain){ p.set(X-2,sh+6,RP.brass[5]); p.set(X-1,sh+7,RP.brass[4]); p.set(X,sh+7,RP.brass[3]); p.set(X+1,sh+6,RP.brass[5]); }
        if(ap.hero){ p.set(X-3,sh+6,C[1]); p.set(X+2,sh+6,C[0]); } }
      else if(!ap.braces&&!wm){ for(j=2;j<bodyH;j+=2)p.set(X-1,sh+j,RP.brass[4]); for(j=1;j<bodyH;j++)p.set(X,sh+j,C[1]); p.set(X-3,sh+1,C[5]); p.set(X-2,sh+2,C[4]); p.set(X+2,sh+1,C[4]); p.set(X+1,sh+2,C[4]); }
      if(wm){ /* bodice: soft bust shade, waist */ p.set(X-2,sh+2,C[4]); p.set(X-1,sh+2,C[4]); p.set(X-2,sh+3,C[4]); p.rect(X-2,sh+4,5,1,C[2]); for(j=5;j<bodyH-1;j++)p.set(X-1,sh+j,W[j%2?3:1]); p.set(X+2,sh+5,C[1]); p.set(a,sh+5,C[1]); }
    }
    if(ap.belt){ var Be=chRamp(ap.belt); row(a,b,sh+bodyH-1,Be[2]); row(a,X-1,sh+bodyH-1,Be[3]); if(!back)p.set(X-1,sh+bodyH-1,ap.buckle||RP.brass[4]); }
    if(An){ if(!back){ for(j=2;j<bodyH;j++){ var hw=wm?2:3; for(x=X-hw;x<X+hw;x++)p.set(x,sh+j,An[x===X-hw?5:x>=X+hw-1?2:x===X&&j>4?3:4]); } p.rect(X-(wm?2:3),sh+2,wm?4:6,1,An[5]); p.set(X-(wm?2:3),sh+1,An[4]); p.set(X+(wm?1:2),sh+1,An[3]); row(a,b,sh+bodyH-2,An[1]); if(!wm)p.rect(X-1,sh+4,2,1,An[2]); }
      else { row(a,b,sh+bodyH-2,An[3]); p.rect(X-2,sh+bodyH-3,2,2,An[4]); p.rect(X+1,sh+bodyH-3,2,2,An[3]); p.set(X,sh+bodyH-2,An[1]); p.set(X-1,sh+bodyH,An[3]); p.set(X+1,sh+bodyH,An[2]); p.set(X-1,sh+bodyH+1,An[2]); p.line(X-3,sh,X-2,sh+2,An[3]); p.line(X+2,sh,X+1,sh+2,An[2]); } }
    /* collar */
    if(wm){ var Co=chRamp(ap.collar||ap.shirt||'#e6dcc4'); if(back){ row(X-2,X+1,sh,Co[3]); } else { row(X-3,X+2,sh,Co[4]); p.set(X-1,sh,S[2]); p.set(X,sh,S[1]); p.set(X-2,sh+1,Co[4]); p.set(X-1,sh+1,Co[3]); p.set(X,sh+1,Co[3]); p.set(X+1,sh+1,Co[2]); p.set(X+2,sh,Co[2]); } }
    else if(back){ row(X-3,X+2,sh,C[5]); row(X-2,X+1,sh,W[3]); if(Cr)row(X-2,X+1,sh,Cr[2]); }
    else { p.set(X-2,sh,W[5]); p.set(X+1,sh,W[3]); p.set(X-1,sh,S[2]); p.set(X,sh,S[1]); p.set(X-1,sh+1,W[4]); p.set(X,sh+1,W[3]);
      if(Cr){ row(X-3,X+2,sh,Cr[3]); p.set(X-3,sh,Cr[4]); p.set(X-2,sh,Cr[4]); p.set(X+2,sh,Cr[1]); p.set(X-1,sh+1,Cr[4]); p.set(X,sh+1,Cr[2]); p.set(X-1,sh+2,Cr[3]); p.set(X,sh+2,Cr[1]); if(ap.hero){ p.set(X-2,sh+1,Cr[3]); p.set(X+1,sh+1,Cr[2]); p.set(X-1,sh+3,Cr[2]); p.set(X-2,sh+3,Cr[3]); p.set(X-2,sh+2,Cr[4]); } } }
    if(ap.shawl){ var Sh=chRamp(ap.shawl); row(a-1,b+1,sh+1,Sh[3]); row(a-2,b+2,sh+2,Sh[3]); row(a-2,b+2,sh+3,Sh[2]); p.rect(a-2,sh+2,3,1,Sh[4]); p.rect(a-1,sh+1,3,1,Sh[4]); if(back){ row(a,b,sh+4,Sh[3]); row(a+1,b-1,sh+5,Sh[2]); row(X-1,X,sh+6,Sh[1]); } else { p.rect(X-1,sh+2,2,1,C[2]); p.set(X-1,sh+3,Sh[1]); p.set(X,sh+3,Sh[4]); p.set(X-1,sh+4,Sh[3]); p.set(X,sh+4,Sh[2]); } } }
  function torsoS(){ var a=X-(wm?3:4)+stoop,b=X+2+stoop-(0); if(wm)b=X+2;
    for(j=0;j<bodyH;j++){ y=sh+j; var s0=stoop&&j>4?-1:0; if(stoop&&j>4){ a=X-(wm?3:4); b=X+2; } for(x=a;x<=b;x++){ u=x-a; c=u===0?4:u<3?3:2; if(x===b)c=2; if(j===bodyH-1)c=1; p.set(x,y,C[c]); } }
    a=X-(wm?3:4)+stoop; b=X+2+stoop;
    if(wm){ p.set(b+1,sh+3,C[3]); p.set(b+1,sh+2,C[4]); p.set(b,sh+2,C[4]); p.set(b+1,sh+4,C[1]); p.set(b-1,sh+3,C[3]); p.set(b,sh+4,C[2]); }
    if(V){ for(j=1;j<bodyH;j++){ p.set(b-1,sh+j,V[4]); p.set(b,sh+j,V[3]); if(j>2&&j%2)p.set(b,sh+j,RP.brass[4]); p.set(b-2,sh+j,C[1]); } p.set(b-2,sh+1,C[5]); p.set(b-2,sh+2,C[4]); p.set(b-1,sh+bodyH-1,V[2]); p.set(b,sh+bodyH-1,V[1]); if(stoop)p.del(b,sh+6,1,3); }
    if(ap.braces){ for(j=0;j<bodyH;j++)p.set(b-1,sh+j,chRamp(ap.braces)[3]); p.rect(a,sh+bodyH-1,7,1,Pt[2]); }
    if(ap.belt){ var Be=chRamp(ap.belt); row(a,b,sh+bodyH-1,Be[2]); }
    if(An){ for(j=2;j<bodyH;j++)for(x=b-1;x<=b+(wm?1:0);x++)p.set(x,sh+j,An[x>b-1?3:4]); row(a,b,sh+bodyH-2,An[2]); p.set(a,sh+bodyH-2,An[4]); p.set(a-1,sh+bodyH-1,An[3]); p.set(a-1,sh+bodyH,An[2]); }
    if(wm){ var Co=chRamp(ap.collar||ap.shirt||'#e6dcc4'); row(X-1,X+2,sh,Co[4]); p.set(X+2,sh+1,Co[3]); }
    else if(Cr){ row(X-2+stoop,X+2+stoop,sh,Cr[3]); p.set(X-2+stoop,sh,Cr[4]); p.set(X+1+stoop,sh+1,Cr[4]); p.set(X+2+stoop,sh+1,Cr[2]); if(ap.hero){ p.set(X+2,sh+2,Cr[3]); p.set(X+1,sh+2,Cr[2]); p.set(X-3,sh+1,Cr[3]); if(st)p.set(X-4,sh+1,Cr[4]),p.set(X-5,sh+(st%2?1:2),Cr[3]); else p.set(X-3,sh+2,Cr[2]); } }
    else { row(X+stoop,X+2+stoop,sh,W[4]); p.set(X+2+stoop,sh+1,W[3]); }
    if(ap.shawl){ var Sh=chRamp(ap.shawl); row(a,b,sh+1,Sh[4]); row(a-1,b+1,sh+2,Sh[3]); row(a-1,b,sh+3,Sh[3]); row(a-1,b-2,sh+4,Sh[2]); } }
  /* coat skirts (long coat) over the legs, waist apron */
  function tails(){ if(wm)return; var L=ap.long?4:(V||ap.hero)?1:0;
    if(back){ if(L||!ap.braces)for(j=0;j<Math.max(1,L);j++){ row(X-4,X+3,hip+j,C[3]); p.set(X-4,hip+j,C[4]); p.set(X+3,hip+j,C[1]); p.set(X,hip+j,C[0]); p.set(X-1,hip+j,C[2]); if(j===L-1)row(X-4,X+3,hip+j,C[1]); } }
    else if(side){ for(j=0;j<L;j++){ var o=ap.long?Math.round(-Math.abs(sw)*j/2.5):0; row(X-4+o,X-(ap.long?0:0)+(ap.long?-j/2|0:1),hip+j,C[3]); p.set(X-4+o,hip+j,C[4]); if(j===L-1)row(X-4+o,X-(j/2|0),hip+j,C[1]); } }
    else for(j=0;j<L;j++){ p.set(X-4,hip+j,C[4]); p.set(X-3,hip+j,C[j===L-1?1:3]); p.set(X+2,hip+j,C[2]); p.set(X+3,hip+j,C[1]); if(j===L-1){ p.set(X-4,hip+j,C[2]); } }
    if(Wa){ if(back){ row(X-4,X+3,hip-2,Wa[2]); p.rect(X-1,hip-2,2,3,Wa[3]); } else if(side){ for(j=-3;j<4;j++){ p.set(X,hip+j,Wa[2]); p.set(X+1,hip+j,Wa[4]); p.set(X+2,hip+j,Wa[3]); } row(X-3,X+2,hip-3,Wa[1]); }
      else { for(j=-3;j<4;j++)for(x=X-3;x<=X+2;x++)p.set(x,hip+j,Wa[x===X-3?4:x>X+1?2:3]); row(X-3,X+2,hip-3,Wa[5]); row(X-4,X+3,hip-2,Wa[1]); row(X-3,X+2,hip+3,Wa[1]); p.set(X-1,hip,Wa[2]); p.set(X,hip,Wa[2]); p.set(X+1,hip,Wa[2]); p.set(X+1,hip+1,Wa[1]); } }
    if(An&&!back){ if(side){ for(j=0;j<4;j++){ p.set(X+1,hip+j,An[4]); p.set(X+2,hip+j,An[2]); } p.set(X+3,hip+2,An[2]); p.set(X+3,hip+1,An[3]); } else { for(j=0;j<5;j++)for(x=X-3;x<=X+2;x++)p.set(x,hip+j,An[j===4?2:x===X-3?5:x>X+1?2:(x===X-1&&j>0)?3:4]); } }
    if(ap.kneepatch&&!back&&!side){ p.rect(X-4,hip+3,2,2,chRamp(ap.kneepatch)[4]); } }

  /* ================= compose ================= */
  if(sit){ /* on a bench, facing right */
    if(wm)skirt(); else { /* far leg, near leg */ var kx=X+5; p.rect(X-3,hip-2,8,4,Pt[1]); p.rect(kx,hip,4,yF-hip-2,Pt[1]); p.rect(kx,yF-3,4,4,B[1]); p.rect(kx+4,yF-1,2,2,B[1]);
      p.rect(X-4,hip-1,9,4,Pt[3]); p.rect(X-3,hip-1,8,1,Pt[4]); p.rect(X-4,hip+2,8,1,Pt[1]); p.set(X-4,hip-1,Pt[2]); kx=X+2; p.rect(kx,hip+1,4,yF-hip-3,Pt[3]); p.rect(kx,hip+1,1,yF-hip-3,Pt[4]); p.rect(kx+3,hip,1,yF-hip-2,Pt[2]); p.set(kx+3,hip-1,Pt[3]);
      p.rect(kx,yF-3,4,4,B[2]); p.rect(kx,yF-3,4,1,B[4]); p.rect(kx+4,yF-1,2,2,B[2]); p.set(kx+3,yF-1,B[4]); p.set(kx+1,yF-2,B[3]); p.rect(kx,yF,6,1,B[1]); }
    torsoS(); if(!wm){ row(X-4,X-1,hip-1,C[2]); row(X-4,X-2,hip,C[3]); row(X-4,X-3,hip+1,C[1]); }
    armS(0,false,1);
    if(ap.cane){ var cx=X+7; p.rect(cx,sh+4,1,yF-sh-3,RP.wood[4]); p.rect(cx+1,sh+4,1,yF-sh-3,RP.wood[1]); p.rect(cx-2,sh+3,4,1,RP.wood[5]); p.set(cx-2,sh+4,RP.wood[3]); p.rect(cx-1,sh+4,3,2,S[3]); p.set(cx-1,sh+4,S[4]); p.set(cx+1,sh+5,S[2]); }
  } else if(side){
    if(work)armS(0,true,work===1?2:1); else armS(-(sw*3+half),true);
    if(wm)skirt(); else { var ln=legH-4; if(sw){ legS(ln,-sw*3.4,sw>0,sw>0?1:0); legS(ln,sw*3.4,sw<0,sw<0?1:0); if(sw<0){ legS(ln,-sw*3.4,false,0); } } else if(half){ legS(ln,half>0?0:-2,half>0?true:true,half>0?0:2); if(half>0)legS(ln,-2,false,2); else legS(ln,0,false,0); } else { legS(ln,1,true,0); legS(ln,-0.6,false,0); } }
    torsoS(); tails(); if(ap.cane&&!work){ var cz=X+6+sw; p.rect(cz,sh+6,1,yF-sh-5,RP.wood[4]); p.rect(cz-1,sh+5,3,1,RP.wood[5]); armS(0,false,1); } else armS(sw*3+half,false,work);
  } else {
    var L=work===1?2:work===2?0:sw>0?-1:sw<0?1:0, Rr=work===2?2:work===1?0:sw>0?1:sw<0?-1:0;
    if(back){ L=work?L:-L; Rr=work?Rr:-Rr; }
    if(L<0)armF(true,L); if(Rr<0)armF(false,Rr);
    if(wm)skirt(); else { var l0=legH-4+0, dl=sw>0?0:sw<0?-2:(half<0?0:0), dr=sw<0?0:sw>0?-2:0; if(half>0)dr=-1; if(half<0)dl=-1; l0+=lift;
      row(X-4,X+3,hip,Pt[2]); row(X-4,X-1,hip,Pt[3]); row(X-1,X,hip+1,Pt[1]);
      if(dl<0){ legF(X-4,l0+dl,true,-1); legF(X+1,l0+dr,dr<0,1); } else { legF(X+1,l0+dr,dr<0,1); legF(X-4,l0+dl,false,-1); } p.rect(X-1,hip+1,2,1,Pt[0]); }
    torsoF(); tails();
    if(L>=0)armF(true,L); if(Rr>=0)armF(false,Rr);
    if(ap.cane&&!work){ x=X+6; p.rect(x,sh+8,1,yF-sh-7,RP.wood[4]); p.rect(x-1,sh+7,3,1,RP.wood[5]); }
    if(ap.book&&!back&&!st){ p.rect(X+3,sh+5,3,4,RP.red[2]); p.rect(X+3,sh+5,1,4,RP.red[3]); p.rect(X+4,sh+5,2,1,RP.plast[4]); p.set(X+4,sh+8,S[3]); }
  }
  p.dark(X-5,sh,11,1,0.2);
  /* ---- head ---- */
  hy+=(st===1||st===3)?0:0; chGrid(p,hx,hy,CHFACE[dir],S);
  var ey=hy+10, E0='#2b1622', iris=ap.eye?chMix(chSat(ap.eye,1.4),'#30203a',0.12):'#4a2c24', brow=ap.brow||(ap.old||ap.beard==='#ebebe3'?'#d8d4c8':Hr[1]), lip=ap.lip||(wm?'#c4505a':chMix(S[1],'#a84a44',0.35)), G=function(cx,cy,co){ p.set(hx+cx,hy+cy,co); };
  if(ap.old&&ap.hair!=='#ebebe3')brow=Hr[2];
  if(dir==='down'){
    var eyeAt=function(a,m){ /* a = left column of a 2x2 eye */ var o=m?a+1:a,q=m?a:a+1;
      if(blink){ G(a,11,S[1]); G(a+1,11,S[1]); return; }
      G(a,10,E0); G(a+1,10,E0); G(q,11,iris); G(o,11,'#fff6ea'); if(ap.old||ap.tired){ G(a,12,S[2]); G(a+1,12,S[2]); }
      if(wm){ if(ap.bigEyes||ap.kid){ G(o,10,'#fff6ea'); G(o,9,E0); G(q,9,E0); } } };
    eyeAt(4,0); eyeAt(10,1);
    G(3,8,null); if(!(wm&&(ap.bigEyes||ap.kid)&&!blink)){ if(!wm){ var bb=chMix(brow,S[3],ap.old||ap.beard?0:0.3); G(4,8,bb); G(5,8,bb); G(10,8,bb); G(11,8,bb); } else { G(4,8,chMix(brow,S[3],0.35)); G(5,8,chMix(brow,S[3],0.2)); G(10,8,chMix(brow,S[3],0.2)); G(11,8,chMix(brow,S[3],0.35)); } }
    G(8,11,S[2]); if(ap.bigNose||ap.nose==='big'||ap.old){ G(7,11,S[5]); G(8,11,S[1]); } 
    var ch=chMix(S[3],'#e8505a',wm||ap.cheek?0.42:ap.hero?0.32:0.22); G(3,12,ch); G(4,12,ch); G(11,12,ch); G(12,12,chMix(S[2],'#d8404a',0.3));
    if(ap.freckles){ G(5,12,S[2]); G(4,12,S[2]); G(10,12,S[2]); }
    /* mouth */
    var m=ap.mouth, sm=chMix(S[2],lip,0.35), grin=m==='smile'||ap.kid||ap.hero;
    G(7,13,lip); G(8,13,lip); if(grin){ G(6,12,sm); G(9,12,sm); G(6,13,S[3]); } if(m==='smirk')G(9,12,lip); if(m==='line'||ap.tired){ G(7,13,S[1]); G(8,13,S[1]); }
    if(ap.stubble){ var sb=chMix(S[2],Hr[1],0.3); [[3,13],[4,13],[5,14],[6,14],[7,14],[8,14],[9,14],[10,14],[11,13],[4,14],[11,14],[12,13],[5,13],[10,13]].forEach(function(q){ G(q[0],q[1],sb); }); }
    if(ap.beard){ var Bd=chRamp(ap.beard,'hair'); chGrid(p,hx,hy+11,['..3..........1..','..33........21..','..343444333321..','..3434 1 2 3321..','...3434333321...','....34343321....','.....233221.....'].map(function(s){return s.replace(/ (?=\d)/g,' ');}),Bd); G(6,12,Bd[4]);G(7,12,Bd[4]);G(8,12,Bd[3]);G(9,12,Bd[2]);G(5,12,Bd[3]);G(10,12,Bd[2]); G(7,13,lip); G(8,13,lip); G(6,13,Bd[1]);G(9,13,Bd[1]); G(5,13,Bd[3]);G(10,13,Bd[3]); G(7,14,Bd[4]); }
    if(ap.stache&&!ap.beard){ var Ms=ap.temple?chRamp('#2a2224','hair'):Hr; G(5,12,Ms[1]);G(6,12,Ms[3]);G(7,12,Ms[2]);G(8,12,Ms[2]);G(9,12,Ms[2]);G(10,12,Ms[1]);G(4,13,Ms[1]);G(5,13,Ms[2]);G(10,13,Ms[1]);G(11,13,Ms[0]); G(6,13,Ms[1]);G(9,13,Ms[1]); }
  } else if(side){
    if(blink){ G(10,11,S[1]); G(11,11,S[1]); } else { G(10,10,E0); G(11,10,E0); G(11,11,iris); G(10,11,'#fff6ea'); if(wm&&(ap.bigEyes||ap.kid)){ G(10,10,'#fff6ea'); G(11,10,iris); G(10,9,E0); G(11,9,E0); } }
    if(!wm){ bb=chMix(brow,S[3],ap.old||ap.beard?0:0.3); G(10,8,bb); G(11,8,bb); G(12,8,bb); } else if(!(ap.bigEyes||ap.kid)){ G(11,8,chMix(brow,S[3],0.4)); G(12,8,chMix(brow,S[3],0.4)); }
    if(ap.old||ap.tired){ G(10,12,S[2]); G(11,12,S[2]); }
    G(6,10,S[2]); G(7,10,S[4]); G(6,11,S[1]); G(7,11,S[2]); G(14,11,S[4]); G(14,12,S[1]); G(13,12,S[3]); if(ap.bigNose||ap.nose==='big'||ap.old)G(15,11,S[3]); else p.del(hx+15,hy+11);
    ch=chMix(S[3],'#e8505a',wm||ap.cheek?0.42:0.25); G(9,12,ch); G(10,12,ch); if(ap.freckles){ G(10,12,S[2]); G(8,12,S[2]); }
    G(12,13,lip); G(13,13,wm?lip:S[2]); if(ap.mouth==='smile'||ap.hero||ap.kid)G(11,12,chMix(S[2],lip,0.4)); if(ap.mouth==='line')G(12,13,S[1]);
    if(ap.stubble){ sb=chMix(S[2],Hr[1],0.3); [[7,13],[8,13],[9,13],[8,14],[9,14],[10,14],[11,14],[12,14],[10,13]].forEach(function(q){ G(q[0],q[1],sb); }); }
    if(ap.beard){ Bd=chRamp(ap.beard,'hair'); chGrid(p,hx,hy+11,['......32........','.......3344333..','......33431 3 32.','......3343433332','.......34343321.','........233221..'],Bd); G(12,13,lip); G(13,13,Bd[2]); G(11,13,Bd[1]); }
    if(ap.stache&&!ap.beard){ Ms=ap.temple?chRamp('#2a2224','hair'):Hr; G(11,12,Ms[2]);G(12,12,Ms[3]);G(13,12,Ms[2]);G(10,13,Ms[1]);G(11,13,Ms[1]);G(14,12,Ms[1]); }
  }
  /* bald pate gloss */
  if(ap.hd==='bald'){ if(dir!=='up'){ G(5,4,S[5]); G(6,4,S[5]); G(4,5,S[5]); G(5,5,S[5]); if(dir==='down'){ G(6,7,S[2]); G(7,7,S[2]); G(8,7,S[2]); G(9,7,S[2]); } } else { G(5,4,S[5]); G(6,4,S[5]); G(5,5,S[5]); G(4,5,S[5]); } }
  /* hair */
  var hd=CHHAIR[ap.hd]; if(hd){ var hg=hd[dir]||hd.down; if(ap.hd!=='bald')for(j=3;j<(back?11:side?6:5);j++)for(i=2;i<14;i++)if(p.has(hx+i,hy+j)&&!(((hg[j]||'').charCodeAt(i)-48)>=0))G(i,j,Hr[i>11?1:2]); chGrid(p,hx,hy,hg,Hr); }
  if(ap.temple){ var Tm=chRamp(ap.temple,'hair'); if(dir==='down'){ [[2,7,4],[2,8,3],[2,9,3],[3,8,3],[12,8,2],[13,8,2],[13,9,2],[13,7,3]].forEach(function(q){ G(q[0],q[1],Tm[q[2]]); }); } else if(side){ [[5,8,3],[6,8,3],[4,9,3],[5,9,4],[6,9,3],[4,10,2],[5,10,3]].forEach(function(q){ G(q[0],q[1],Tm[q[2]]); }); } else { [[2,9,4],[2,10,3],[3,10,3],[13,9,2],[12,10,2],[3,11,2]].forEach(function(q){ G(q[0],q[1],Tm[q[2]]); }); } }
  if(ex&&ap.ex!=='bun'){ var g=ex[dir]; chGrid(p,hx,hy+g.r+(lift&&ap.ex==='long'?0:0),g.g,Hr); }
  if(ap.ex==='bun'&&!(ap.hat==='bonnet'))chGrid(p,hx+(side?-2:0),hy+(back?-1:-1),ex[dir],Hr);
  if(ap.lock&&dir==='down'){ G(2,10,Hr[4]);G(2,11,Hr[4]);G(2,12,Hr[3]);G(2,13,Hr[2]);G(13,10,Hr[2]);G(13,11,Hr[2]);G(13,12,Hr[1]); }
  function braid(bx,yy,n,m){ var Ac=chRamp(ap.acc||'#b5433a'); for(var q=0;q<n;q++){ var z=q%3; p.set(bx,yy+q,Hr[z===2?1:4]); p.set(bx+1,yy+q,Hr[z===2?0:3]); p.set(bx+2,yy+q,Hr[z===0?2:1]); if(z===1)p.set(bx+(m?1:1),yy+q,Hr[5]); } p.rect(bx,yy+n,3,1,Ac[3]); p.set(bx,yy+n,Ac[5]); p.rect(bx,yy+n+1,2,1,Hr[3]); p.set(bx+2,yy+n+1,Hr[1]); }
  if(ap.braid){ if(dir==='down')braid(hx+11,hy+13+(sw?0:0),8); else if(back)braid(hx+7-(sw>0?1:0),hy+11,9); else braid(hx+2-(sw?1:0),hy+11,9); }
  if(ap.twin){ if(side){ braid(hx+3-(sw?1:0),hy+11,6); } else { braid(hx+(back?1:1)-(lift?1:0),hy+10,6); braid(hx+12+(lift?1:0),hy+10,6); } }
  if(ap.acc&&!ap.braid&&!ap.twin){ var Ac=chRamp(ap.acc); if(dir==='down'){ p.rect(hx+11,hy+5,2,2,Ac[3]); G(11,5,Ac[5]); G(13,6,Ac[1]); } else if(side){ p.rect(hx+4,hy+5,3,2,Ac[3]); G(4,5,Ac[5]); G(6,6,Ac[1]); } else { p.rect(hx+6,hy+6,4,2,Ac[3]); G(6,6,Ac[5]); G(9,7,Ac[1]); } }
  /* hats */
  if(ap.hat&&ap.hat!=='none'){ var T_=chRamp(ap.hatc||'#5a5a66'); chHat(p,hx,hy,ap.hat,dir,T_,ap,Hr); }
  p.outline(); }

var CHHATS={
 cap:{r:1,down:['.....344433.....','...3445543332...','..344554443332..','..344444433322..','..333333333221..','...1222222221...','...0111111110...'],
  side:['....344433......','..3445544332....','..34554443332...','..344444433321..','..33333333332222','...11111111222221','..........011110'],
  up:['.....344433.....','...3445543332...','..344554443332..','..344444433322..','..344434433322..','..333332332221..','..122222222211..','...0111111110...']},
 flat:{r:1,down:['....3444443.....','..34455443332...','.3445544433332..','.34444433333321.','.23333333322221.','..122222222211..','...0011111100...'],
  side:['...34444333.....','.344554443332...','.3455444433333..','.34444443333332.','.2333333333322221','..111222222111111','.............000'],
  up:['....3444443.....','..34455443332...','.3445544433332..','.34444433333321.','.34434433233221.','.23333333322221.','..122222222211..','...0011111100...']},
 wide:{r:-1,down:['.....344433.....','....34544332....','....34544332....','....34443322....','....11111110....','...3444433322...','.34455444333332.','3444444333333221','.1222222222211..','...0000000000...'],
  side:['....344433......','...34544332.....','...34544332.....','...34443322.....','...11111110.....','..3444433322....','344554443333332.','3444444433333321','.12222222222211.','...000000000....'],
  up:['.....344433.....','....34544332....','....34544332....','....34443322....','....11111110....','...3444433322...','.34455444333332.','3444444333333221','.1222222222211..','...0000000000...']},
 top:{r:-2,down:['....35443322....','....35443322....','....35443322....','....35443322....','....35443322....','....aaabbbcc....','....aaabbbcc....','..3445443332221.','.12333333322211.','...0000000000...'],
  side:['....35443322....','....35443322....','....35443322....','....35443322....','....35443322....','....aaabbbcc....','....aaabbbcc....','..344544333222..','.12333333322221.','...0000000000...'],up:null},
 bonnet:{r:1,down:['....3444443.....','..34455444333...','.3445444443332..','.34444344434332.','.33434343343332.','3444444444443332','.21212121212121.'],
  side:['...3444443......','.34455444332....','3445444434332...','34443444434332..','34434443434332..','344344434343342.','3343433331212131','2333332.........','1233321.........','.12221..........'],
  up:['....3444443.....','..34455444333...','.3445444443332..','.34444344434332.','.34434344343332.','.34434344343332.','.34343343343322.','.33343343333222.','3444444444443332','.21212121212121.','....2333221.....']},
 kerchief:{r:2,down:['.....344433.....','...3455443332...','..345544433332..','..3444443533332.','..3443333333322.','..332......1332.','..32........121.'],
  side:['....344433......','..34554433322...','..3455444333332.','.23444434333333.','.3344433333321..','.3333333321.....','.233332.........','2233321.........','3322221.........','.2111...........'],
  up:['.....344433.....','...3455443332...','..345544433332..','..3444443533332.','..344443333332..','..333443333221..','..233333332221..','...1233332211...','....12333211....','.....322221.....','....33.1.221....','....2....11.....']}};
CHHATS.top.up=CHHATS.top.side;
function chHat(p,x,y,h,dir,r,ap,hr){ var H_=CHHATS[h]; if(!H_)return; var g=H_[dir];
  /* hair must not stick out above the hat */
  p.del(x-1,0,18,y+H_.r+1); if(h!=='bonnet'){ for(var j=0;j<4;j++)for(var i=-1;i<17;i++){ var s=g[j]||'',c=s.charCodeAt(i)-48; if(y+H_.r+j<y+6&&!(c>=0&&c<60))p.del(x+i,y+H_.r+j); } }
  chGrid(p,x,y+H_.r,g,r); var B_=chRamp(ap.band||'#a83a3a'),k;
  if(h==='top')for(j=0;j<g.length;j++)for(i=0;i<16;i++){ k='abc'.indexOf(g[j][i]); if(k>=0)p.set(x+i,y+H_.r+j,B_[4-k]); }
  if(h==='bonnet'&&dir!=='side'){ B_=chRamp(ap.coat); } }

/* ---- registry: sheet.js uses the test table; the game fills APS ---- */
var CHTEST={
 n_john:{skin:'#e8b98a',hair:'#6a4a2a',hs:'short',coat:'#8a6a4a',shirt:'#d9cfb4',pants:'#4a4038',boots:'#2a1c14',vest:'#5a4a32',stubble:1},
 n_sarah:{skin:'#f0c8a0',hair:'#5a3a22',hs:'braid',acc:'#b5433a',shirt:'#e6dcc4',boots:'#2a1c14',eye:'#5a7aa0',brow:'#4a2e1a',worn:1,coat:'#5f8a6a',sleeve:'#5f8a6a',cuff:'#e6dcc4',skirt:'#4a5a4a',pants:'#4a5a4a',belt:'#e6dcc4',collar:'#e6dcc4'},
 n_william:{skin:'#efc9a0',hair:'#1f1a16',hs:'short',coat:'#2f3f4a',shirt:'#f2ece0',pants:'#2a2a32',boots:'#1a1410',vest:'#5a5a6a',stache:1},
 n_eliza:{skin:'#d9a577',hair:'#2a1a10',hs:'short',shirt:'#e6dcc4',boots:'#2a1c14',eye:'#3a2a1c',brow:'#1a100c',bigEyes:1,worn:1,coat:'#6a7a8a',sleeve:'#e6dcc4',rolled:1,skirt:'#4a5560',pants:'#4a5560',belt:'#8a6a4a',collar:'#e6dcc4',patch:'#5a6a74'},
 n_henry:{skin:'#e3b080',hair:'#b8954a',hs:'short',hat:'flat',hatc:'#6a6a72',coat:'#7a6a52',shirt:'#cfc4a8',pants:'#3a3a42',boots:'#241a14',vest:'#5a4a32',stubble:1},
 n_jane:{skin:'#f0cfae',hair:'#9a8a6a',hs:'bun',shirt:'#e6dcc4',boots:'#2a1c14',eye:'#7a8a6a',brow:'#7a6a4a',worn:1,coat:'#8a6a5a',sleeve:'#8a6a5a',cuff:'#e6dcc4',skirt:'#5a4a42',pants:'#5a4a42',belt:'#d9cfb4',collar:'#e6dcc4'},
 n_anna:{skin:'#f7d6b8',hair:'#b07840',hs:'braid',acc:'#b5433a',shirt:'#e6dcc4',boots:'#3a2a20',freckles:1,eye:'#4a7ab0',brow:'#8a5a2a',worn:1,coat:'#c9a24a',sleeve:'#e6dcc4',rolled:1,skirt:'#7a5a3a',pants:'#7a5a3a',patch:'#a07a4a'},
 n_thomas:{skin:'#d89a70',hair:'#6a4a2a',hs:'short',hat:'flat',hatc:'#6a5a3a',beard:'#6a4a2a',coat:'#6a5a3a',shirt:'#d9cfb4',pants:'#4a4038',boots:'#2a1c14',vest:'#4a5a3a'},
 n_charles:{skin:'#e0b890',hair:'#ebebe3',hs:'short',beard:'#ebebe3',coat:'#5a4a3a',shirt:'#d9cfb4',pants:'#3a3a42',boots:'#241a14',vest:'#7a6a52'},
 n_mary:{skin:'#f2c9a0',hair:'#7a4a2a',hs:'long',shirt:'#e6dcc4',boots:'#2a1c14',eye:'#6f8a3a',mouth:'smile',brow:'#5a3a20',worn:1,coat:'#a0524a',sleeve:'#e6dcc4',rolled:1,skirt:'#5a3a3a',pants:'#5a3a3a',apron:'#e0d6bc'},
 n_rose:{skin:'#f3d1b0',hair:'#b5532a',hs:'long',acc:'#6a8fb5',shirt:'#e6dcc4',boots:'#3a2a20',bigEyes:1,eye:'#3f7a4a',freckles:1,mouth:'smile',brow:'#a04a22',lip:'#d0605a',worn:1,coat:'#6a8fb5',sleeve:'#e6dcc4',rolled:1,skirt:'#4f6f94',pants:'#4f6f94',belt:'#8a6a4a',collar:'#e6dcc4',patch:'#7a8a98',elbow:'#587a9e'},
 n_ella:{skin:'#f0c89a',hair:'#e0c070',hs:'bun',acc:'#7a7092',shirt:'#e6dcc4',boots:'#241a14',part:1,eye:'#3f6fb0',mouth:'small',browThin:1,brow:'#b89a4a',worn:1,coat:'#7a7092',sleeve:'#7a7092',cuff:'#3a3a4a',skirt:'#5f5878',pants:'#5f5878',belt:'#e6dcc4',collar:'#e6dcc4'},
 n_edward:{skin:'#d9a577',hair:'#4a3220',hs:'short',coat:'#7a5a3a',shirt:'#e8dfc4',pants:'#3a3a42',boots:'#241a14',vest:'#5a4a32',stubble:1},
 n_james:{skin:'#f0c8a0',hair:'#1f1a16',hs:'short',coat:'#2f4f58',shirt:'#f2ece0',pants:'#2a2a32',boots:'#1a1410',vest:'#7a2a2a'},
 n_marta:{skin:'#e8b98a',hair:'#17110e',hs:'braid',acc:'#8a4a3a',shirt:'#e6dcc4',boots:'#2a1c14',noFringe:1,brow:'#0e0a08',eye:'#2a1a10',mouth:'smirk',nose:'big',worn:1,coat:'#6f4a3a',sleeve:'#e6dcc4',rolled:1,skirt:'#3a3a40',pants:'#3a3a40',apron:'#d9cfb4',patch:'#4a4a52'},
 n_richard:{skin:'#f0cfae',hair:'#3a2a22',hs:'short',hat:'top',hatc:'#1a1a20',coat:'#1f1f2a',shirt:'#f4f0e6',pants:'#25252e',boots:'#14100e',vest:'#6a2a2a',stache:1},
 n_kay:{skin:'#dcb48c',hair:'#5a4028',hs:'short',coat:'#6f6a52',shirt:'#e8dfc4',pants:'#3a3a42',boots:'#241a14',vest:'#4a4030',stubble:1},
 n_arkwright:{skin:'#ecc29c',hair:'#a49a88',hs:'short',coat:'#2f3f6a',shirt:'#f4f0e6',pants:'#2a2a34',boots:'#1a1410',vest:'#5a3a2a',stache:1},
 n_crompton:{skin:'#ecc6a4',hair:'#3a2a1e',hs:'short',coat:'#3c3a40',shirt:'#efe8d8',pants:'#2a2a30',boots:'#1a1410',vest:'#2e2c32'},
 n_watt:{skin:'#e6bf9c',hair:'#8a7a66',hs:'short',coat:'#2f4a3a',shirt:'#f2ece0',pants:'#2a2a30',boots:'#1a1410',vest:'#4a3a2a'},
 n_cartwright:{skin:'#ecc6a4',hair:'#6a5a48',hs:'short',coat:'#1e1c22',shirt:'#f4f0e6',pants:'#1e1c22',boots:'#141010',vest:'#2a2830'},
 n_tennant:{skin:'#f0cbaa',hair:'#9a4a24',hs:'short',coat:'#4a3a5a',shirt:'#efe8d8',pants:'#2a2a30',boots:'#1a1410',vest:'#3a2e46',stubble:1},
 n_leroux:{skin:'#e4b890',hair:'#2a1e18',hs:'short',coat:'#5a2a2a',shirt:'#efe8d8',pants:'#2a2a30',boots:'#1a1410',vest:'#3a1e1e',stache:1},
 n_stephenson:{skin:'#e2b48c',hair:'#7a6a5a',hs:'short',coat:'#3a3a2e',shirt:'#efe8d8',pants:'#2a2a24',boots:'#1a1410',vest:'#4a3a2a',stubble:1}
};
var CHDIRS=['down','up','side'];
SPX.ch={w:CHSW,h:CHSH,ox:CHOX,oy:CHOY,n:10,opts:['player/down'],draw:function(p,f,o){ var a=(o||'player/down').split('/'); chDraw(p,chAp(a[0]),a[1]||'down',f); }};

/* ---------- glue with the game (same signatures as before) ---------- */
function chKey(pal){ if(/^w\d+$/.test(pal)){ var id=+pal.slice(1); if(!(id>=701&&id<=704))return 'w'+(id%CHWORK.length); } return pal; }
function chNow(){ return (typeof performance!=='undefined'?performance.now():0)/1000; }
/* short blink every 3-5 s, own rhythm for everybody */
function chBlink(pal){ var h=hsh(pal), per=3.1+(h%19)/10; return (chNow()+(h%97)/7)%per<0.13; }
/* kept for compatibility: one 24x36 frame as canvas, feet on row CHFOOT */
function buildChar(ap,dir,fr){ var a={},q,p=new Px(CHSW,CHSH),o=new Px(CHW,CHH); for(q in ap)a[q]=ap[q]; chDraw(p,a,dir,fr||0); o.blit(p,CHW/2-CHOX,CHFOOT-CHOY); return o.canvas(); }
/* work=true: standing person moves the hands (2 poses + rest) */
function drawChar(pal,d,w,fx,fy,work){
  var dir=d===1?'up':d===0?'down':'side', k=chKey(pal), f;
  if(w>0)f=1+(((Math.floor(w*2)%4)+4)%4);
  else if(work){ var q=Math.floor(chNow()*3+hsh(pal)%7)%4; f=q===0?6:q===2?7:0; }
  else f=d!==1&&chBlink(pal)?5:0;
  fx=Math.round(fx); fy=Math.round(fy);
  shad(fx,fy-1,7,2,0.3); spr('ch',fx,fy,f,k+'/'+dir,d===3); }
/* offset puts the sitter on the bench seat (bench tile 35,6; anchor LOC.BN) */
var CHSITX=-2, CHSITY=6;
function drawSit(pal,fx,fy){ fx=Math.round(fx)+CHSITX; fy=Math.round(fy)+CHSITY; shad(fx+2,fy-1,9,2,0.3); spr('ch',fx,fy,chBlink(pal)?9:8,chKey(pal)+'/side'); }
