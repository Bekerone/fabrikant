/* ---------- scenes ---------- */
var SCN={}, FCACHE=null;
function buildVillage(){
  var w=40,h=31, base=new Uint8Array(w*h), sol=new Uint8Array(w*h), res=new Uint8Array(w*h);
  function rb(x0,y0,x1,y1,v){for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)base[y*w+x]=v;}
  function rs(x0,y0,x1,y1){for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)sol[y*w+x]=1;}
  rb(36,0,39,h-1,2); rs(36,0,39,h-1); rb(33,14,35,18,2); rs(33,14,35,18);
  rb(4,11,35,12,1); rb(5,8,5,10,1); rb(30,8,30,10,1); rb(14,5,24,9,3); rb(19,10,19,10,3);
  rb(11,8,11,10,1); rb(22,13,22,28,1); rb(22,20,28,20,1); rb(28,19,28,19,1);
  rb(9,13,9,28,1); rb(6,19,9,19,1); rs(4,14,8,18);
  rb(10,17,21,17,1); rb(9,23,35,23,1); rb(3,28,27,28,1); rb(35,8,35,10,1); rb(30,24,30,24,1);
  rs(11,13,14,16); rs(16,13,19,16); rs(11,19,14,22); rs(16,19,19,22);
  rs(3,24,6,27); rs(11,24,14,27); rs(15,24,21,27); rs(24,24,27,27); rs(32,19,35,22); rs(35,6,35,7);
  rb(28,24,35,28,0);
  for(var fx=28;fx<=35;fx++){ if(fx!==30)sol[24*w+fx]=1; sol[28*w+fx]=1; } for(var fy=24;fy<=28;fy++){ sol[fy*w+28]=1; sol[fy*w+35]=1; }
  rs(33,25,34,26);
  rs(2,19,4,22); rb(3,23,8,23,1);
  rs(3,3,8,7); sol[7*w+5]=0; rs(10,3,13,7); rs(9,7,9,7); rs(27,3,33,7); rs(16,5,20,6); rs(22,7,22,7); rs(18,7,18,7); rs(24,14,31,18);
  for(var y=0;y<h;y++)for(var x=0;x<w;x++){ if(base[y*w+x]||sol[y*w+x]){ for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy; if(xx>=0&&yy>=0&&xx<w&&yy<h)res[yy*w+xx]=1;} } }
  var trees=[];
  for(y=0;y<h;y++)for(x=0;x<w;x++){
    if(res[y*w+x]&&!(y<2||y>=29||x<2))continue;
    var edge=(y<2||y>=29||x<2), r=H(x,y,50);
    if((edge&&r<0.8)||(!edge&&r<0.06&&x<36&&!(x>=21&&x<=33&&y>=13&&y<=21)&&!(x>=28&&x<=35&&y>=24))){ trees.push({x:x,y:y,k:H(x,y,51)}); sol[y*w+x]=1; }
  }
  for(y=13;y<=19;y++)for(x=26;x<=32;x++){ if(x>=31&&y>=19)continue; if(!(x>=24&&x<=31&&y>=14&&y<=18)&&!(x>=33))sol[y*w+x]=0; }
  for(y=14;y<=18;y++)for(x=24;x<=31;x++)sol[y*w+x]=1;
  sol[18*w+28]=0;
  trees.sort(function(a,b){return a.y-b.y;});
  return {w:w,h:h,base:base,trees:trees,
    solid:function(tx,ty){ if(tx<0||ty<0||tx>=w||ty>=h)return true; if(tx===28&&ty===18)return !S.hall; return !!sol[ty*w+tx]; },
    warps:[{x:5,y:7,to:'home',sx:88,sy:126,d:1},{x:28,y:18,to:'factory',req:function(){return S.hall;}}],
    inter:[
      {x:18.5,y:7.5,r:2.2,label:'Поговорить с торговцем',fn:function(){openDlg('market');}},
      {x:11.5,y:8.4,r:1.8,label:'Войти в строительный магазин',fn:function(){openDlg('shop');}},
      {x:3.5,y:23.4,r:1.5,label:function(){ return casOpen()?T2('Клуб «Червонный туз»: войти','The Red Ace club: go in'):T2('Клуб «Червонный туз» (с 18:00 до полуночи)','The Red Ace club (18:00 to midnight)'); },fn:function(){casEnter();}},
      {x:6.5,y:19.4,r:1.8,label:'Войти в кафе',fn:function(){openDlg('cafe');}},
      {x:12.5,y:17.4,r:1.5,label:'Дом Бэнксов',fn:function(){say(homeSay('H1','Здесь живут Джон и Сара Бэнкс.'));}},
      {x:17.5,y:17.4,r:1.5,label:'Дом Куперов',fn:function(){say(homeSay('H2','Здесь живут Уильям и Элиза Купер.'));}},
      {x:12.5,y:23.4,r:1.5,label:'Дом Хартли',fn:function(){say(homeSay('H3','Здесь живут Генри и Джейн Хартли.'));}},
      {x:17.5,y:23.4,r:1.5,label:'Ферма Фостеров',fn:function(){say(homeSay('H4','Здесь живут пастух Томас и его дочь Анна.'));}},
      {x:4.5,y:28.4,r:1.5,label:'Школа',fn:function(){say(homeSay('SC','Деревенская школа. Здесь учит Элла Хоуп.'));}},
      {x:18.5,y:28.4,r:1.6,label:function(){return S.riv.bought?T2('Войти на фабрику (бывшую Грейвса)','Enter the mill (formerly Graves’)'):'Мануфактура Грейвса';},fn:function(){ if(S.riv.bought){ S.wantG=1; FADE={t:0,w:{to:'factory'},done:false}; return; } else say(homeSay('RFin','Мануфактура Ричарда Грейвса.')); }},
      {x:12.5,y:28.4,r:1.5,label:'Кабинет доктора',fn:function(){say(homeSay('DR','Кабинет доктора Эшворта.'));}},
      {x:25.5,y:28.4,r:1.5,label:'Мясная лавка Марты Блэк',fn:function(){say(homeSay('MT','Мясная лавка Марты Блэк.'));}},
      {x:33.5,y:23.4,r:1.5,label:'Мастерская колёс',fn:function(){say(homeSay('WK','Мастерская колёсного мастера Эдварда Райта.'));}},
      {x:21.5,y:10.2,r:1.7,show:function(){return !!invVisitor();},label:function(){var v=invVisitor(); return (LANG==='en'?'Talk: ':'Поговорить: ')+L2(VIS[v.who].n);},fn:function(){invTalk();}},
      {x:22.5,y:7.5,r:1.8,label:'Доска объявлений: найм и заказы',fn:function(){openDlg('board');}},
      {x:30.5,y:8.4,r:1.8,label:'Войти в контору',fn:function(){openDlg('office');}},
      {x:28.5,y:19.4,r:2.6,label:function(){return !S.land?'Пустырь продаётся. Участок покупают в конторе':!S.hall?'Участок куплен. Заказать здание можно в конторе':'Войти в фабрику (дверь выше)';},fn:function(){say(!S.land?'Участок можно купить в конторе.':!S.hall?'Закажите постройку здания в конторе.':'Подойдите к двери.');}}
    ]};
}
function buildHome(){
  var w=12,h=9;
  return {w:w,h:h,
    solid:function(tx,ty){
      if(tx<0||ty<0||tx>=w||ty>=h)return true;
      if(tx===0||tx===w-1)return true; if(ty<2)return !(tx===9&&ty===1); if(tx===1&&ty===6)return true; if(ty===h-1)return tx!==5;
      if(ty===3&&(tx===3||tx===7||tx===8))return true; if(tx===10&&(ty===3||ty===4))return true; if(ty===6&&(tx===3||tx===4))return true; if(tx===9&&ty===6)return true; if(S.houseDone&&tx===10&&ty===5)return true; if(tx===6&&ty===2)return true;
      return false;
    },
    warps:[{x:5,y:8,to:'village',sx:88,sy:142,d:0},{x:9,y:1,to:'yard',sx:9*T+8,sy:3*T+6,d:0}],
    inter:[
      {x:6.5,y:3.4,r:1.6,label:'Печь: приготовить еду',fn:function(){openDlg('stove');}},
      {x:3.5,y:3.5,r:1.9,label:'Прясть пряжу (мини-игра)',fn:function(){startSpin();}},
      {x:8,y:3.5,r:2.2,label:function(){return S.rep.loom?'Ткать ткань (мини-игра)':'Сломанный станок: нужен ремонт';},fn:function(){ if(S.rep.loom)startWeave(); else openDlg('house'); }},
      {x:2,y:6.6,r:1.7,label:'Ящик с инструментами и список ремонта',fn:function(){openDlg('house');}},
      {x:10.5,y:5.6,r:1.4,show:function(){return !!S.houseDone;},label:function(){return LANG==='en'?'Diary: turn the pages':'Дневник: пролистать время';},night:1,fn:function(){openDlg('diary');}},
      {x:10.5,y:4,r:1.9,label:'Лечь спать и перейти к следующему дню',night:1,fn:function(){sleep();}},
      {x:9.5,y:6.8,r:1.5,label:function(){return S.love&&S.love.tbl?'Взять хлеб со стола':(LANG==='en'?'Table':'Стол');},fn:function(){tableTake();}},
      {x:3.8,y:6.5,r:1.7,label:'Мешки с шерстью',fn:function(){say('В мешках '+S.wool+' шерсти. Докупить можно у торговца на площади.');}}
    ]};
}
function factoryScene(){
  var d=dims(), w=d[0]+2, h=d[1]+3, key=S.land+(S.inG?'g':'');
  if(FCACHE&&FCACHE.key===key)return FCACHE.sc;
  var dx=Math.floor(w/2);
  var sc={w:w,h:h,doorX:dx,
    solid:function(tx,ty){
      if(tx<0||ty<0||tx>=w||ty>=h)return true; if(ty<2||tx===0||tx===w-1)return true; if(ty===h-1)return tx!==dx;
      var c=cell(tx-1,ty-2); return !!(c&&DEF[c.type].solid);
    },
    warps:[{x:dx,y:h-1,to:'village',sx:S.inG?18*T+8:456,sy:S.inG?29*T+12:318,d:0}], inter:[]};
  FCACHE={key:key,sc:sc}; return sc;
}
function getScene(n){ if(n==='factory')return factoryScene(); return SCN[n]||(SCN[n]=(n==='village'?buildVillage():n==='yard'?buildYard():n==='casino'?buildCasino():buildHome())); }

