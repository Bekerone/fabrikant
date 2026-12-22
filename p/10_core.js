
var LANG='ru';
try{ LANG=localStorage.getItem('fabrikant-lang')||''; }catch(e){}
if(LANG!=='ru'&&LANG!=='en'){ LANG=((navigator.language||'ru')+'').toLowerCase().indexOf('ru')===0?'ru':'en'; }
var TXRE=null, TXC={};
function tx(s){
  if(LANG==='ru'||!s)return s;
  s=String(s); if(TXC[s]!==undefined)return TXC[s];
  if(!TXRE){ var ks=Object.keys(EN).sort(function(a,b){return b.length-a.length;}).map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}); TXRE=new RegExp(ks.join('|'),'g'); }
  var r=s.replace(TXRE,function(m){return EN[m];});
  if(Object.keys(TXC).length>3000)TXC={}; TXC[s]=r; return r;
}
var STAT=new WeakMap();
function applyStatic(){
  var root=document.getElementById('stage'); if(!root)return;
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null), n;
  while((n=w.nextNode())){
    var p=n.parentNode; if(!p||p.closest('[data-bind],#dlg,#tools,#hint,#prompt,#info'))continue;
    if(!STAT.has(n)){ if(!/[А-Яа-яЁё]/.test(n.nodeValue))continue; STAT.set(n,n.nodeValue); }
    var o=STAT.get(n), v=LANG==='ru'?o:tx(o); if(n.nodeValue!==v)n.nodeValue=v;
  }
  root.querySelectorAll('[aria-label]').forEach(function(e){
    if(!e.dataset.ruAria){ e.dataset.ruAria=e.getAttribute('aria-label'); }
    e.setAttribute('aria-label',LANG==='ru'?e.dataset.ruAria:tx(e.dataset.ruAria));
  });
  document.title=tx('Фабрикант 1800'); document.documentElement.lang=LANG;
}
function setLang(l){
  LANG=l==='en'?'en':'ru'; try{localStorage.setItem('fabrikant-lang',LANG);}catch(e){}
  applyStatic();
}
var T=16, FT=24, VW=320, VH=192, DAY=1080, TSC=3, DK=DAY/45, STEP=0.1, SAVE_KEY='fabrikant1800-draft-125';
var DX=[0,1,0,-1], DY=[-1,0,1,0], ARROW=['↑','→','↓','←'];
var FN=['Томас','Уильям','Джон','Эдмунд','Генри','Сара','Мэри','Элиза','Джейн','Анна','Джозеф','Чарльз'];
var FS=['Бэнкс','Купер','Хартли','Фостер','Тейлор','Блэк','Милн','Хоуп','Райт','Эшворт'];
var BASE_P={yarn:2.0,cloth:4.5};
var NAMES={wool:'шерсть',yarn:'пряжа',cloth:'ткань'};
var DEF={
  belt:{name:'Путь',cost:2,paint:true,hint:'Вагонеточный путь: возит товар по стрелке'},
  shaft:{name:'Вал',cost:3,paint:true,hint:'Передаёт энергию от колеса'},
  wheel:{name:'Колесо',cost:50,bp:'wheel',solid:1,hint:'Водяное колесо на реке: даёт 10 ед. энергии. Ставится у правой стены'},
  spinner:{name:'Прялка',cost:30,bp:'jenny',solid:1,need:2,time:3,prod:'yarn',cons:3,inCap:8,outCap:4},
  loom:{name:'Станок',cost:60,bp:'loom',solid:1,need:2,time:4,prod:'cloth',cons:4,inCap:8,outCap:4},
  wframe:{name:'Водяная рама',cost:80,base:'spinner',v:'frame',inv:'frame',solid:1,hint:'Прялка Аркрайта: на 40% быстрее обычной'},
  bleach:{name:'Белильня',cost:300,inv:'bleach',solid:1,need:1,time:3,prod:'cloth',cons:2,inCap:8,outCap:4,hint:'Теннант: белит ткань с пути, белёная на 40% дороже'},
  steam:{name:'Паровая машина',cost:600,base:'wheel',v:'steam',inv:'steam',solid:1,hint:'30 энергии, ставится где угодно, ест уголь на £8 в день'},
  mule:{name:'Мюль-машина',cost:200,base:'spinner',v:'mule',inv:'mule',solid:1,hint:'Машина Кромптона: тонкая пряжа, на 25% дороже'},
  jqloom:{name:'Жаккардовый станок',cost:900,base:'loom',v:'jacq',inv:'jacq',solid:1,hint:'Узорная ткань по перфокартам, на 60% дороже'},
  pwloom:{name:'Механический станок',cost:400,base:'loom',v:'power',inv:'power',solid:1,hint:'Картрайт: вдвое быстрее, рабочий на 2 станка, 8 энергии'},
  sloom:{name:'Станок с челноком',cost:110,base:'loom',v:'shuttle',inv:'shuttle',solid:1,hint:'Станок с летучим челноком: на 25% быстрее обычного'},
  gate:{name:'Закупщик',cost:15,solid:1,hint:'Покупает шерсть на рынке и кладёт на путь'},
  dock:{name:'Док',cost:15,solid:1,hint:'Принимает товар с пути в лавку'},
  wh:{name:'Склад',cost:40,solid:1,hint:'+80 к вместимости лавки. Товар, который сюда привёз путь, хранится и не продаётся сам: только вручную у торговца.'}
};
var TOOLS=['select','belt','shaft','wheel','steam','spinner','wframe','mule','loom','sloom','pwloom','jqloom','bleach','gate','dock','wh','erase'];
var BP={
  jenny:{name:'Прялка «Дженни»',cost:45,desc:'Станок для прядения. Ставится на фабрике.'},
  loom:{name:'Ткацкий станок',cost:90,desc:'Делает ткань из пряжи.'},
  wheel:{name:'Водяное колесо',cost:70,desc:'Источник энергии для станков.'}
};
var UPS=[60,150,350], UPL=[90,220,500], UPS2=[120,300,700], UPL2=[160,380,850], LANDC=[60,250,3000], HALLC=150;
var EVENTS=[
  {m:'Ярмарка в соседнем городе: ткань нарасхват.',f:function(s){s.mood.cloth=1.4;}},
  {m:'Затяжные дожди: шерсть подорожала.',f:function(s){s.mwool*=1.35;}},
  {m:'Сухая погода, стрижка идёт быстро: шерсть дешевле.',f:function(s){s.mwool*=0.8;}},
  {m:'Слухи о войне: спрос на пряжу упал.',f:function(s){s.mood.yarn=0.7;}},
  {m:'Новая мода на ткани: спрос растёт.',f:function(s){s.mood.yarn=1.2;s.mood.cloth=1.2;}}
];
var TESTER=false;
function cyrb53(s){ var h1=0xdeadbeef,h2=0x41c6ce57; for(var i=0;i<s.length;i++){var c=s.charCodeAt(i); h1=Math.imul(h1^c,2654435761); h2=Math.imul(h2^c,1597334677);} h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909); h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909); return 4294967296*(2097151&h2)+(h1>>>0); }
var S, P, tick=0, MODE='walk', DLG='', M=null, HOV=null, accT=0, LASTSUM=null, PENDING=false, UIQ={wool:6,yarn:1,cloth:1}, GSEL='chain';

function newDs(){ return {hand:{yarn:0,cloth:0},wk:{},rev:{yarn:0,cloth:0},sold:{yarn:0,cloth:0},exp:{wool:0,build:0,wages:0,interest:0},made:{yarn:0,cloth:0}}; }
function newState(){
  return {v:3,t:0,day:0,dayT:0,speed:1,paused:false,money:15,loan:0,loanDay:-1,rep:{roof:0,loom:0,floor:0,fence:0},mat:{planks:0,nails:0,tiles:0},prog:{},sheep:0,tdone:{},tinit:0,wool:10,
    stock:{yarn:0,cloth:0},sat:{yarn:0,cloth:0},mood:{yarn:1,cloth:1},mwool:0.5,
    ad:0,bp:{jenny:false,loom:false,wheel:false},upS:0,upL:0,upS2:0,upL2:0,land:0,hall:false,grid:null,
    workers:[],cands:[],nid:1,ds:newDs(),news:[],seenGuide:false,seenIntro:false,tool:'select',rot:1,
    pl:{sc:'home',x:88,y:100,d:0,w:0},stat:{bestY:0,bestC:0,bestRev:0,lifeY:0,lifeC:0,hist:[]},wkT:{},moT:{},en:100,maxPen:0,nextPen:0,items:[],buffs:{fast:0,sharp:0},rel:{},love:{p:'',s:'',d:{},task:'none',tbl:0,mv:-1},riv:{rev:6,ph:[],pa:0,wU:0,aU:0,ev:-9,bought:0,met:0,div:0,li:0},
    log:[{d:0,m:'Весна 1800 года. У вас прялка, немного шерсти и 15 фунтов.'}]};
}
function migrate(o){
  var s=newState();
  for(var k in o){s[k]=o[k];}
  if(o.seenIntro===undefined)s.seenIntro=true;
  if(o.rep===undefined)s.rep={roof:1,loom:1,floor:1,fence:1};
  if(!s.items)s.items=[];
  if(s.kits){ for(var kk in s.kits){ for(var q=0;q<s.kits[kk];q++)s.items.push({t:kk,kit:true,d:s.day}); } delete s.kits; }
  return s;
}
function load(){
  var s=newState();
  try{ var raw=localStorage.getItem(SAVE_KEY); if(raw){var o=JSON.parse(raw); if(o&&o.v===3)s=migrate(o);} }catch(e){}
  return s;
}
function save(){ try{localStorage.setItem(SAVE_KEY,JSON.stringify(S));}catch(e){} }
function fmt(n){ return (n<0?'-':'')+'£'+Math.abs(n).toFixed(Math.abs(n)>=1000?0:2); }
function rnd(a,b){ return a+Math.random()*(b-a); }
function r1(n){ return Math.round(n*10)/10; }
function dims(){ if(S.inG)return [12,8]; return S.land>=3?[16,10]:S.land>=2?[12,8]:[8,6]; }
var OTH=0;
function withOther(fn){ if(!S.gridG)return; var k=S.grid; S.grid=S.gridG; OTH=1; try{ fn(); } finally { OTH=0; S.gridG=S.grid; S.grid=k; } }
function gSwap(){ if(!S.gridG){ var g=[]; for(var y=0;y<8;y++){ var row=[]; for(var x=0;x<12;x++)row.push(null); g.push(row); } S.gridG=g; } var t=S.grid; S.grid=S.gridG; S.gridG=t; S.inG=!S.inG; FCACHE=null; }
function ensureGrid(){
  if(S.land<1){S.grid=null;return;}
  var d=dims(), W=d[0], H=d[1], old=S.grid, g=[];
  for(var y=0;y<H;y++){var row=[];for(var x=0;x<W;x++){row.push((old&&old[y]&&old[y][x])||null);}g.push(row);}
  S.grid=g; fixWheels();
}
function fixWheels(){
  if(!S.grid||S.inG)return; var W=S.grid[0].length, H=S.grid.length, moved=0, back=0;
  for(var y=0;y<H;y++)for(var x=0;x<W-1;x++){ var c=S.grid[y][x]; if(!c||c.type!=='wheel'||c.v==='steam')continue;
    var ty=-1; for(var d=0;d<H&&ty<0;d++){ if(y+d<H&&!S.grid[y+d][W-1])ty=y+d; else if(y-d>=0&&!S.grid[y-d][W-1])ty=y-d; }
    S.grid[y][x]=null; if(ty>=0){ S.grid[ty][W-1]=c; moved++; } else { S.money+=DEF.wheel.cost; back++; } }
  if(moved||back)note(T2('Колёса теперь стоят снаружи, на реке: приводы перенесены к правой стене'+(back?', за '+back+' возвращены деньги':'')+'. Проверьте валы к станкам.','Wheels now turn outside on the river: their drives were moved to the right wall'+(back?', '+back+' refunded':'')+'. Check the shafts to your machines.'));
}
function cell(x,y){ return (S.grid&&S.grid[y]&&S.grid[y][x])||null; }
function needOf(t){ return DEF[t].need; }
function forCells(fn){ if(!S.grid)return; for(var y=0;y<S.grid.length;y++){for(var x=0;x<S.grid[y].length;x++){var c=S.grid[y][x]; if(c)fn(c,x,y);}} }
function isMachine(c){ return c.type==='spinner'||c.type==='loom'||c.type==='bleach'; }
function stockCap(){ var n=0, f=function(c){if(c.type==='wh')n++;}; forCells(f); if(typeof withOther==='function')withOther(function(){ forCells(f); }); return 40+80*n+(S.rep&&S.rep.floor?30:0)+skv('stock'); }
function adCost(){ return 20*Math.pow(2,S.ad)*(1-bonus('adD'))*rivalAdMul(); }
function spend(x,cat){ S.money-=x; S.ds.exp[cat]=(S.ds.exp[cat]||0)+x; }
function mprice(p){ return (1+bonus('sell_'+p)+monop())*BASE_P[p]*S.mood[p]*(1+0.1*S.ad)*Math.max(0.35,1-0.6*S.sat[p]); }
function sellTotal(p,n){ var s=S.sat[p], tot=0, fn=Math.min(n,fineS()[p]), wn=p==='cloth'?Math.min(n,whS().cloth):0, pn=p==='cloth'?Math.min(n,patS().cloth):0; for(var i=0;i<n;i++){ tot+=(1+bonus('sell_'+p)+monop())*BASE_P[p]*S.mood[p]*(1+0.1*S.ad)*Math.max(0.35,1-0.6*s)*unitK(p,i<fn,i<wn,i<pn); s=Math.min(1,s+0.006); } return tot; }
function maxQ(p){ return p==='wool'?Math.floor(S.money/WP()+1e-9):S.stock[p]; }
function clampQ(p){ UIQ[p]=Math.max(0,Math.min(UIQ[p],maxQ(p))); }
function sellGoods(p,n){ fineClamp(); for(var i=0;i<n;i++){ var fi=fineS()[p]>0, wi=p==='cloth'&&whS().cloth>0, pi=p==='cloth'&&patS().cloth>0, pr=mprice(p)*unitK(p,fi,wi,pi); if(fi)S.fine[p]--; if(wi)S.white.cloth--; if(pi)S.pat.cloth--; S.money+=pr; S.ds.rev[p]+=pr; S.ds.sold[p]++; S.stock[p]--; S.sat[p]=Math.min(1,S.sat[p]+0.006); } if(S.whk&&S.whk[p]>S.stock[p])S.whk[p]=Math.max(0,S.stock[p]); }
function say(m){ var e=document.getElementById('hint'); e.className='hint'; e.textContent=tx(m); e.hidden=false; clearTimeout(say.t); say.t=setTimeout(function(){ if(!M){e.hidden=true;} },3500); }
function note(m){ S.log.unshift({d:S.day,m:m}); S.log=S.log.slice(0,30); renderLog(); }
function dateStr(){ return calText(S.day)+' · '+clock(); }
function calStr(){ return calText(S.day); }
function clock(){ var m=Math.floor(6*60+S.dayT/DAY*18*60); var h=Math.floor(m/60)%24, mi=Math.floor((m%60)/10)*10; return (h<10?'0':'')+h+':'+(mi<10?'0':'')+mi; }

function mk(type,dir){
  var d=DEF[type]; if(d.base){ var cb=mk(d.base,dir); cb.v=d.v; return cb; }
  var c={type:type};
  if(type==='belt'){c.dir=dir||0;c.item=null;}
  if(d.need){c.inb=0;c.out=0;c.prog=0;c.busy=false;c.state='';c.pw=0;c.wid=0;}
  if(type==='gate'){c.on=true;c.t=0;}
  if(type==='shaft'||type==='wheel'){c.live=false;}
  return c;
}
function place(x,y,type){
  var d=DEF[type];
  if(!S.grid||y<0||x<0||y>=S.grid.length||x>=S.grid[0].length)return false;
  var ex=S.grid[y][x];
  if(ex){ if(type==='belt'&&ex.type==='belt'){ex.dir=S.rot;return true;} say('Клетка занята.'); return false; }
  if(d.bp&&!S.bp[d.bp]){say('Нужен чертёж: '+BP[d.bp].name+'.');return false;}
  if(d.inv&&!invHas(d.inv)){say(T2('Сначала нужно получить изобретение.','You need the invention first.'));return false;}
  if(type==='wheel'&&!d.base&&!S.inG&&x!==S.grid[0].length-1){say(T2('Колесо ставится только у правой стены, той, что к реке: само колесо крутится снаружи, внутрь через стену идёт вал.','The wheel can only go by the right wall, the one facing the river: the wheel turns outside and its shaft comes in through the wall.'));return false;}
  if(d.solid&&Math.floor(P.x/T)===x+1&&Math.floor((P.y-1)/T)===y+2){say('Вы стоите на этой клетке.');return false;}
  if(S.money<d.cost){say('Не хватает денег: нужно '+fmt(d.cost)+'.');return false;}
  spend(d.cost,'build'); S.grid[y][x]=mk(type,S.rot); return true;
}
function defKey(c){ return c.v==='frame'?'wframe':c.v==='shuttle'?'sloom':c.v==='mule'?'mule':c.v==='steam'?'steam':c.v==='power'?'pwloom':c.v==='jacq'?'jqloom':c.type; }
var FINEK=1.25;
function fineS(){ return S.fine||(S.fine={yarn:0,cloth:0}); }
var BLK=1.4;
function whS(){ return S.white||(S.white={cloth:0}); }
var PATK=1.6;
function patS(){ return S.pat||(S.pat={cloth:0}); }
function unitK(p,fi,wi,pi){ return (fi?FINEK:1)*(wi&&p==='cloth'?BLK:1)*(pi&&p==='cloth'?PATK:1); }
function fineClamp(){ var f=fineS(); ['yarn','cloth'].forEach(function(p){ f[p]=Math.max(0,Math.min(f[p],Math.floor(S.stock[p]))); }); var w=whS(); w.cloth=Math.max(0,Math.min(w.cloth,Math.floor(S.stock.cloth))); var pt=patS(); pt.cloth=Math.max(0,Math.min(pt.cloth,Math.floor(S.stock.cloth))); }
function hasMachV(v){ var f=false; forCells(function(c){ if(c.v===v)f=true; }); return f; }
function erase(x,y){ var c=cell(x,y); if(!c)return; S.money+=DEF[defKey(c)].cost*0.5; S.grid[y][x]=null; }

/* tile size of the current scene: the mill floor uses bigger cells */
function TS(){ return P&&P.sc==='factory'?FT:T; }
