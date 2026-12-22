/* ---------- scenes ---------- */
var SCN={}, FCACHE=null;
/* village layout: every building stands on its own plot. Value = shift in tiles from the first, crowded map (40x31) */
var VW0=57, VH0=46;
var VL={home:[2,2],shop:[6,2],sq:[11,3],office:[16,2],cafe:[1,7],mill:[17,6],club:[3,11],H1:[7,7],H2:[10,8],H3:[7,11],H4:[11,10],WK:[16,11],SC:[2,14],DR:[7,14],RF:[11,14],MT:[14,14],past:[16,14],river:[17,2]};
function buildVillage(){
  var w=VW0,h=VH0, base=new Uint8Array(w*h), sol=new Uint8Array(w*h), res=new Uint8Array(w*h);
  function rb(x0,y0,x1,y1,v){for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)base[y*w+x]=v;}
  function rs(x0,y0,x1,y1,k){ var q=k?VL[k]:[0,0]; for(var y=y0+q[1];y<=y1+q[1];y++)for(var x=x0+q[0];x<=x1+q[0];x++)sol[y*w+x]=1;}
  /* river and the mill pond */
  rb(53,0,56,h-1,2); rs(53,0,56,h-1); rb(50,20,52,24,2); rs(50,20,52,24);
  /* high street with a gentle step, the square */
  rb(2,15,24,16,1); rb(23,15,52,16,1); rb(25,8,35,12,3); rb(30,13,30,14,3);
  /* footpaths to the doors */
  rb(7,10,7,14,1); rb(17,10,17,14,1); rb(46,10,46,14,1); rb(52,10,52,14,1);
  /* west lane: wanders a little */
  rb(13,17,13,42,1); rb(7,26,13,26,1);
  /* middle lane past the Banks and Cooper houses */
  rb(13,25,35,25,1); rb(19,24,19,24,1);
  /* east lane, mill yard */
  rb(35,17,35,42,1); rb(35,26,45,26,1); rb(45,25,45,25,1);
  /* lower lane: club, Hartley, farm, wheelwright, pasture gate */
  rb(6,34,49,34,1); rb(28,33,28,33,1); rb(46,35,46,38,1);
  /* south lane: school, doctor, Graves, butcher */
  rb(6,42,39,42,1);
  rs(4,14,8,18,'cafe'); rs(11,13,14,16,'H1'); rs(16,13,19,16,'H2'); rs(11,19,14,22,'H3'); rs(16,19,19,22,'H4');
  rs(2,24,7,27,'SC'); rs(10,24,15,27,'DR'); rs(15,24,21,27,'RF'); rs(24,24,27,27,'MT'); rs(32,19,35,22,'WK'); rs(35,6,35,7,'river'); rs(1,19,5,22,'club');
  var px=VL.past[0],py=VL.past[1],fx,fy,x,y;
  rb(28+px,24+py,35+px,28+py,0);
  for(fx=28;fx<=35;fx++){ if(fx!==30)rs(fx,24,fx,24,'past'); rs(fx,28,fx,28,'past'); } rs(28,24,28,28,'past'); rs(35,24,35,28,'past'); rs(33,25,34,26,'past');
  rs(3,3,8,7,'home'); sol[9*w+7]=0; rs(10,3,13,7,'shop'); rs(9,7,9,7,'shop'); rs(27,3,33,7,'office'); rs(16,5,20,6,'sq'); rs(22,7,22,7,'sq'); rs(18,7,18,7,'sq'); rs(16,2,17,2,'sq');
  rs(24,14,31,18,'mill'); sol[24*w+45]=0;
  for(y=0;y<h;y++)for(x=0;x<w;x++){ if(base[y*w+x]||sol[y*w+x]){ for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy; if(xx>=0&&yy>=0&&xx<w&&yy<h)res[yy*w+xx]=1;} } }
  /* roofs rise above their plots: keep two more rows behind a house clear */
  for(y=2;y<h-2;y++)for(x=2;x<w-1;x++)if(sol[y*w+x]&&!base[y*w+x]&&y>2)res[(y-2)*w+x]=1;
  var trees=[];
  function tree(x,y,b){ if(sol[y*w+x])return; trees.push({x:x,y:y,k:H(x,y,51),b:b}); sol[y*w+x]=1; }
  var bld=new Uint8Array(sol);
  /* a crown is three tiles tall: it must not hide a door, a facade or people on a lane right behind it */
  function clear(x,y,up){ if((x>=49&&y>=5&&y<=14)||(x>=46&&y>=24&&y<=28)||(x>=45&&y>=29&&y<=34)||(x<=5&&y>=8&&y<=15)||x<2||y<4||x>w-5||y>h-3||res[y*w+x]||sol[y*w+x])return false;
    for(var a=-1;a<=1;a++)for(var b=1;b<=up;b++){ var k=(y-b)*w+x+a; if(bld[k]||(base[k]===1&&a===0)||base[k]===3)return false; } return true; }
  function near(x,y,d){ return trees.some(function(q){ return Math.abs(q.x-x)<=d&&Math.abs(q.y-y)<=d; }); }
  /* groves on the commons */
  [[39,29],[41,30],[43,29],[40,32],[38,31],[44,31]].forEach(function(q){ if(clear(q[0],q[1],2))tree(q[0],q[1]); });
  /* then trees all over the town, in a loose random order, never closer than two tiles */
  var spots=[]; for(y=4;y<h-2;y++)for(x=2;x<w-4;x++)if(clear(x,y,3))spots.push([H(x,y,61),x,y]); spots.sort(function(a,b){return a[0]-b[0];});
  spots.forEach(function(q){ if(!near(q[1],q[2],H(q[1],q[2],62)<0.35?1:2))tree(q[1],q[2]); });
  /* low bushes where a tree would be in the way */
  spots=[]; for(y=4;y<h-2;y++)for(x=2;x<w-4;x++)if(clear(x,y,0))spots.push([H(x,y,63),x,y]); spots.sort(function(a,b){return a[0]-b[0];});
  spots.forEach(function(q){ if(q[0]<0.45&&!near(q[1],q[2],2))tree(q[1],q[2],1); });
  for(y=0;y<h;y++)for(x=0;x<w;x++){
    var edge=(y<2||y>=h-2||x<2), r=H(x,y,50); if(!edge)continue;
    if(base[y*w+x]===1)continue; if(r<0.8)tree(x,y);
  }
  trees.sort(function(a,b){return a.y-b.y;});
  return {w:w,h:h,base:base,trees:trees,
    solid:function(tx,ty){ if(tx<0||ty<0||tx>=w||ty>=h)return true; if(tx===45&&ty===24)return !S.hall; return !!sol[ty*w+tx]; },
    warps:[{x:7,y:9,to:'home',sx:88,sy:126,d:1},{x:45,y:24,to:'factory',req:function(){return S.hall;}}],
    inter:[
      {x:18.5+VL.sq[0],y:7.5+VL.sq[1],r:2.2,label:'Поговорить с торговцем',fn:function(){openDlg('market');}},
      {x:11.5+VL.shop[0],y:8.4+VL.shop[1],r:1.8,label:'Войти в строительный магазин',fn:function(){openDlg('shop');}},
      {x:3.5+VL.club[0],y:23.4+VL.club[1],r:1.5,label:function(){ return casOpen()?T2('Клуб «Червонный туз»: войти','The Red Ace club: go in'):T2('Клуб «Червонный туз» (с 18:00 до полуночи)','The Red Ace club (18:00 to midnight)'); },fn:function(){casEnter();}},
      {x:6.5+VL.cafe[0],y:19.4+VL.cafe[1],r:1.8,label:'Войти в кафе',fn:function(){openDlg('cafe');}},
      {x:12.5+VL.H1[0],y:17.4+VL.H1[1],r:1.5,label:'Дом Бэнксов',fn:function(){say(homeSay('H1','Здесь живут Джон и Сара Бэнкс.'));}},
      {x:17.5+VL.H2[0],y:17.4+VL.H2[1],r:1.5,label:'Дом Куперов',fn:function(){say(homeSay('H2','Здесь живут Уильям и Элиза Купер.'));}},
      {x:12.5+VL.H3[0],y:23.4+VL.H3[1],r:1.5,label:'Дом Хартли',fn:function(){say(homeSay('H3','Здесь живут Генри и Джейн Хартли.'));}},
      {x:17.5+VL.H4[0],y:23.4+VL.H4[1],r:1.5,label:'Ферма Фостеров',fn:function(){say(homeSay('H4','Здесь живут пастух Томас и его дочь Анна.'));}},
      {x:4.5+VL.SC[0],y:28.4+VL.SC[1],r:1.5,label:'Школа',fn:function(){say(homeSay('SC','Деревенская школа. Здесь учит Элла Хоуп.'));}},
      {x:18.5+VL.RF[0],y:28.4+VL.RF[1],r:1.6,label:function(){return S.riv.bought?T2('Войти на фабрику (бывшую Грейвса)','Enter the mill (formerly Graves’)'):'Мануфактура Грейвса';},fn:function(){ if(S.riv.bought){ S.wantG=1; FADE={t:0,w:{to:'factory'},done:false}; return; } else say(homeSay('RFin','Мануфактура Ричарда Грейвса.')); }},
      {x:12.5+VL.DR[0],y:28.4+VL.DR[1],r:1.5,label:'Кабинет доктора',fn:function(){say(homeSay('DR','Кабинет доктора Эшворта.'));}},
      {x:25.5+VL.MT[0],y:28.4+VL.MT[1],r:1.5,label:'Мясная лавка Марты Блэк',fn:function(){say(homeSay('MT','Мясная лавка Марты Блэк.'));}},
      {x:33.5+VL.WK[0],y:23.4+VL.WK[1],r:1.5,label:'Мастерская колёс',fn:function(){say(homeSay('WK','Мастерская колёсного мастера Эдварда Райта.'));}},
      {x:21.5+VL.sq[0],y:10.2+VL.sq[1],r:1.7,show:function(){return !!invVisitor();},label:function(){var v=invVisitor(); return (LANG==='en'?'Talk: ':'Поговорить: ')+L2(VIS[v.who].n);},fn:function(){invTalk();}},
      {x:22.5+VL.sq[0],y:7.5+VL.sq[1],r:1.8,label:'Доска объявлений: найм и заказы',fn:function(){openDlg('board');}},
      {x:30.5+VL.office[0],y:8.4+VL.office[1],r:1.8,label:'Войти в контору',fn:function(){openDlg('office');}},
      {x:28.5+VL.mill[0],y:19.4+VL.mill[1],r:2.6,label:function(){return !S.land?'Пустырь продаётся. Участок покупают в конторе':!S.hall?'Участок куплен. Заказать здание можно в конторе':'Войти в фабрику (дверь выше)';},fn:function(){say(!S.land?'Участок можно купить в конторе.':!S.hall?'Закажите постройку здания в конторе.':'Подойдите к двери.');}}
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
    warps:[{x:5,y:8,to:'village',sx:120,sy:174,d:0},{x:9,y:1,to:'yard',sx:9*T+8,sy:3*T+6,d:0}],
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
    warps:[{x:dx,y:h-1,to:'village',sx:S.inG?472:728,sy:S.inG?684:414,d:0}], inter:[]};
  FCACHE={key:key,sc:sc}; return sc;
}
function getScene(n){ if(n==='factory')return factoryScene(); return SCN[n]||(SCN[n]=(n==='village'?buildVillage():n==='yard'?buildYard():n==='casino'?buildCasino():buildHome())); }

