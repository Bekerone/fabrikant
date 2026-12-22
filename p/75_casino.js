/* ---------- Club «Червонный туз»: building, hall and games ---------- */
var CASOPEN=12/18;   /* 18:00 */
var CASK={round:5, horses:[{n:['Гнедая Молли','Bay Molly'],o:2,c:'#a8322c'},{n:['Синий Джек','Blue Jack'],o:3,c:'#2a5ab0'},{n:['Изумруд','Emerald'],o:4,c:'#3a7a3a'},{n:['Рыжий Том','Ginger Tom'],o:6,c:'#d9a441'},{n:['Тёмная Бесс','Dark Bess'],o:8,c:'#6a3a6a'}]};
var CAS=null;
function casOpen(){ return S.dayT>=DAY*CASOPEN&&S.dayT<DAY; }
function casMax(){ return S.riv&&S.riv.bought?500:S.hall?50:5; }
function casS(){ return S.cas||(S.cas={net:0,best:0,worst:0,n:0}); }
function casBetOK(b){ return b>=1&&b<=casMax()&&S.money>=b; }
function casRound(){ S.dayT=Math.min(DAY,S.dayT+CASK.round); }
function casEnter(){
  if(S.dayT>=DAY){ say(T2('Клуб закрыт: уже полночь. Пора спать.','The club is closed: it is midnight. Time for bed.')); return; }
  if(!casOpen()){ say(T2('Клуб «Червонный туз» открывается в 18:00.','The Red Ace club opens at 18:00.')); return; }
  sfx('bell',1); FADE={t:0,w:{to:'casino',sx:5*T+8,sy:7*T+6,d:1},done:false};
}
function casStart(g){ if(!casOpen()){ say(T2('Клуб закрывается: уже полночь.','The club is closing: it is midnight.')); return; }
  var b=CAS&&CAS.bet?Math.min(CAS.bet,casMax()):Math.min(5,casMax()); CAS={g:g,bet:b,ph:'bet',msg:'',t:0,pick:(CAS&&CAS.g===g?CAS.pick:null)}; openDlg('cas'); }
/* ----- cards ----- */
var CRANK=['A','2','3','4','5','6','7','8','9','10','J','Q','K'], CSUIT=['h','d','c','s'];
function cDraw(){ return {r:Math.floor(Math.random()*13),s:CSUIT[Math.floor(Math.random()*4)]}; }
function hVal(h){ var v=0,a=0; h.forEach(function(c){ var r=c.r+1; if(r===1){a++;v+=11;} else v+=Math.min(10,r); }); while(v>21&&a>0){v-=10;a--;} return v; }
function bjStart(){ var c=CAS; if(!casBetOK(c.bet))return; S.money-=c.bet; c.stake=c.bet; c.p=[cDraw(),cDraw()]; c.d=[cDraw(),cDraw()]; c.ph='play'; c.msg=''; c.dbl=0;
  if(hVal(c.p)===21)bjEnd(); }
function bjHit(){ var c=CAS; c.p.push(cDraw()); if(hVal(c.p)>21)bjEnd(); else if(hVal(c.p)===21)bjEnd(); }
function bjDouble(){ var c=CAS; if(c.p.length!==2||S.money<c.stake)return; S.money-=c.stake; c.stake*=2; c.dbl=1; c.p.push(cDraw()); bjEnd(); }
function bjEnd(){ var c=CAS, pv=hVal(c.p), bj=pv===21&&c.p.length===2, win=0;
  if(pv<=21&&!bj){ while(hVal(c.d)<17)c.d.push(cDraw()); }
  var dv=hVal(c.d), dbj=dv===21&&c.d.length===2;
  if(pv>21){ win=0; c.msg=T2('Перебор: '+pv+'. Ставка проиграна.','Bust: '+pv+'. You lose.'); }
  else if(bj&&!dbj){ win=c.stake*2.5; c.msg=T2('Блэк Джек! Выплата 3:2.','Blackjack! Pays 3:2.'); }
  else if(dbj&&!bj){ win=0; c.msg=T2('У дилера Блэк Джек.','The dealer has blackjack.'); }
  else if(dv>21){ win=c.stake*2; c.msg=T2('У дилера перебор ('+dv+'). Вы выиграли!','The dealer busts ('+dv+'). You win!'); }
  else if(pv>dv){ win=c.stake*2; c.msg=T2(pv+' против '+dv+'. Вы выиграли!',pv+' against '+dv+'. You win!'); }
  else if(pv===dv){ win=c.stake; c.msg=T2('Ничья ('+pv+'). Ставка возвращается.','A push ('+pv+'). Your stake comes back.'); }
  else { win=0; c.msg=T2(pv+' против '+dv+'. Ставка проиграна.',pv+' against '+dv+'. You lose.'); }
  S.money+=win; casFix(win-c.stake); c.ph='done'; casRound(); }
function casFix(net){ if(net>0)sfx('coin'); var cs=casS(); cs.n++; cs.net+=net; if(net>cs.best)cs.best=net; if(net<cs.worst)cs.worst=net;
  if(net>0)S.ds.casW=(S.ds.casW||0)+net; else if(net<0)S.ds.exp.cas=(S.ds.exp.cas||0)-net;
  if(net>=100)note('★ '+T2('Клуб «Червонный туз»: вы выиграли '+fmt(net)+'!','The Red Ace club: you won '+fmt(net)+'!'));
  else if(net<=-100)note(T2('Клуб «Червонный туз»: проиграно '+fmt(-net)+'.','The Red Ace club: you lost '+fmt(-net)+'.')); }
/* ----- dice: higher total wins ----- */
function diceRoll(){ var c=CAS; if(!casBetOK(c.bet))return; S.money-=c.bet; c.stake=c.bet; c.ph='roll'; c.t=0; sfx('dice');
  c.pd=[1+Math.floor(Math.random()*6),1+Math.floor(Math.random()*6)]; c.dd=[1+Math.floor(Math.random()*6),1+Math.floor(Math.random()*6)]; }
function diceEnd(){ var c=CAS, p=c.pd[0]+c.pd[1], d=c.dd[0]+c.dd[1], win=0;
  if(p>d){ win=c.stake*2; c.msg=T2('У вас '+p+', у дилера '+d+'. Вы выиграли!','You rolled '+p+', the dealer '+d+'. You win!'); }
  else if(p===d){ win=c.stake; c.msg=T2('Поровну: '+p+'. Ставка возвращается.','A tie: '+p+'. Your stake comes back.'); }
  else { c.msg=T2('У вас '+p+', у дилера '+d+'. Ставка проиграна.','You rolled '+p+', the dealer '+d+'. You lose.'); }
  S.money+=win; casFix(win-c.stake); c.ph='done'; casRound(); }
/* ----- mechanical horse race ----- */
function raceGo(h){ var c=CAS; if(!casBetOK(c.bet))return; S.money-=c.bet; c.stake=c.bet; c.pick=h; c.ph='run'; c.t=0;
  var w=CASK.horses.map(function(x){ return 1/(x.o+1); }), tot=w.reduce(function(a,b){return a+b;},0), r=Math.random()*tot, k=0; while(r>w[k]){ r-=w[k]; k++; }
  c.win=Math.min(k,4); c.pos=[0,0,0,0,0]; c.sp=CASK.horses.map(function(x,i){ return i===c.win?1:0.78+Math.random()*0.17; }); }
function raceTick(dt){ var c=CAS; c.t+=dt; var done=false;
  for(var i=0;i<5;i++){ var jerk=(Math.sin(c.t*9+i*2.1)>0.2?1.6:0.5); c.pos[i]=Math.min(1,c.pos[i]+dt*0.22*c.sp[i]*jerk*(0.85+Math.random()*0.3)); if(i!==c.win&&c.pos[i]>=c.pos[c.win]-0.001&&c.pos[c.win]<1)c.pos[i]=Math.max(0,c.pos[c.win]-0.01-Math.random()*0.02); }
  if(c.pos[c.win]>=1){ var hs=CASK.horses[c.pick], win=c.pick===c.win?c.stake*(hs.o+1):0;
    c.msg=c.pick===c.win?T2('Первой пришла '+L2(hs.n)+'! Выплата '+hs.o+':1.','First past the post: '+L2(hs.n)+'! Pays '+hs.o+':1.'):T2('Первой пришла '+L2(CASK.horses[c.win].n)+'. Ставка проиграна.','First past the post: '+L2(CASK.horses[c.win].n)+'. You lose.');
    S.money+=win; casFix(win-c.stake); c.ph='done'; casRound(); renderDlg(); } }
/* ----- dialog ----- */
var CASLAST=0;
function casTitle(g){ return g==='bj'?T2('Блэк Джек','Blackjack'):g==='dice'?T2('Кости: у кого больше','Dice: highest roll wins'):T2('Механические скачки','Mechanical horse race'); }
function casRules(g){ return g==='bj'?T2('Наберите больше дилера, но не больше 21. Картинки по 10, туз 1 или 11. Блэк Джек (21 с двух карт) платится 3:2. Дилер добирает до 17.','Beat the dealer without going over 21. Face cards count 10, an ace 1 or 11. Blackjack (21 with two cards) pays 3:2. The dealer draws to 17.')
  :g==='dice'?T2('Вы и дилер бросаете по две кости. У кого больше, тот и выиграл. Поровну: ставка возвращается.','You and the dealer each throw two dice. The higher total wins. A tie returns your stake.')
  :T2('Крупье крутит ручку, жестяные лошадки едут к финишу. Ставьте на лошадь: выплата по её коэффициенту.','The croupier turns the handle and the tin horses run for the post. Back a horse: it pays at its odds.'); }
function dCas(){ var c=CAS; if(!c)return '';
  var busy=c.ph==='play'||c.ph==='roll'||c.ph==='run', mx=casMax();
  var h='<div class="dhead"><h2>'+casTitle(c.g)+'</h2><button class="btn" data-act="close"'+(busy?' disabled':'')+'>'+T2('Отойти от стола','Leave the table')+'</button></div>';
  h+='<div class="casbox"><canvas id="ccv" width="320" height="150"></canvas></div>';
  h+='<p class="dim">'+casRules(c.g)+'</p>';
  if(c.msg)h+='<p class="'+(/выиграли|win!|Блэк Джек!|Blackjack!|Выплата|Pays/.test(c.msg)?'good':'')+'"><b>'+c.msg+'</b></p>';
  if(!busy){
    h+='<div class="row casbet"><span>'+T2('Ставка: ','Bet: ')+'<b class="mono">'+fmt(c.bet)+'</b></span>';
    [1,5,10,50,100,500].forEach(function(v){ if(v<=mx)h+='<button class="btn" data-act="casbet" data-v="'+v+'">'+fmt(v).replace('.00','')+'</button>'; });
    h+='<span class="dim">'+T2('предел ','limit ')+fmt(mx).replace('.00','')+'</span></div>';
    if(c.g==='bj')h+='<div class="row"><button class="btn pri" data-act="casgo" data-dis="casgo">'+T2('Раздать','Deal')+'</button></div>';
    if(c.g==='dice')h+='<div class="row"><button class="btn pri" data-act="casgo" data-dis="casgo">'+T2('Бросить кости','Throw the dice')+'</button></div>';
    if(c.g==='race')h+='<div class="row">'+CASK.horses.map(function(x,i){ return '<button class="btn'+(c.pick===i?' sel':'')+'" data-act="caspick" data-h="'+i+'"'+(c.pick===i?' style="outline:2px solid #f0d68a"':'')+'><span style="color:'+x.c+'">■</span> '+L2(x.n)+' '+x.o+':1</button>'; }).join('')+'</div><div class="row"><button class="btn pri" data-act="casgo" data-dis="casgo">'+(c.pick==null?T2('Сначала выберите лошадь','Pick a horse first'):T2('Старт: ','Start: ')+L2(CASK.horses[c.pick].n))+'</button></div>';
  } else if(c.g==='bj'&&c.ph==='play'){
    h+='<div class="row"><button class="btn pri" data-act="bjhit">'+T2('Ещё карту','Hit')+'</button><button class="btn" data-act="bjstand">'+T2('Хватит','Stand')+'</button>'+(c.p.length===2&&S.money>=c.stake?'<button class="btn" data-act="bjdbl">'+T2('Удвоить','Double')+'</button>':'')+'</div>';
  }
  var cs=casS(); h+='<p class="dim">'+T2('В кассе: ','Cash: ')+fmt(S.money)+' · '+T2('за всё время в клубе: ','all-time at the club: ')+(cs.net>=0?'+':'−')+fmt(Math.abs(cs.net))+' · '+T2('сейчас ','now ')+clockText()+'</p>';
  return h; }
function clockText(){ var m=Math.floor(S.dayT/DAY*18*60)+360, hh=Math.floor(m/60)%24, mm=m%60; return (hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm; }
function casAct(a,d){ var c=CAS; if(!c)return;
  if(a==='casbet'){ c.bet=Math.min(+d.v,casMax()); c.msg=''; }
  else if(a==='casgo'){ if(!casOpen()){ c.msg=T2('Клуб закрывается: полночь.','The club is closing: midnight.'); renderDlg(); return; } if(!casBetOK(c.bet)){ c.msg=T2('Не хватает денег на такую ставку.','Not enough money for that bet.'); renderDlg(); return; }
    c.msg=''; if(c.g==='bj')bjStart(); else if(c.g==='dice')diceRoll(); else { if(d.h!=null)c.pick=+d.h; if(c.pick==null)return; raceGo(c.pick); } }
  else if(a==='caspick'){ c.pick=+d.h; c.msg=''; }
  else if(a==='bjhit')bjHit(); else if(a==='bjstand')bjEnd(); else if(a==='bjdbl')bjDouble();
  renderDlg(); }
function casDisabled(k){ if(k==='casgo')return !CAS||!casBetOK(CAS.bet)||!casOpen()||(CAS.g==='race'&&CAS.pick==null); return false; }
/* ----- per-frame drawing of the table ----- */
function casDraw(now){ var cv=document.getElementById('ccv'); if(!cv||!CAS)return; var g=cv.getContext('2d'), c=CAS, dt=Math.min(0.1,now-(CASLAST||now)); CASLAST=now;
  function F(x,y,w,h,col){ g.fillStyle=col; g.fillRect(Math.round(x),Math.round(y),w,h); }
  function disc(cx,cy,r,col){ for(var y=-r;y<=r;y++){ var w=Math.round(Math.sqrt(r*r-y*y)); F(cx-w,cy+y,2*w+1,1,col);} }
  var FONT={'0':'111101101101111','1':'010110010010111','2':'111001111100111','3':'111001111001111','4':'101101111001001','5':'111100111001111','6':'111100111101111','7':'111001001001001','8':'111101111101111','9':'111101111001111','A':'010101111101101','K':'101101110101101','Q':'010101101111011','J':'001001001101010',':':'000010000010000'};
  function tx3(s,x,y,col,k){ k=k||1; s=String(s); for(var i=0;i<s.length;i++){ var gl=FONT[s[i]]; if(gl)for(var q=0;q<15;q++)if(gl[q]==='1')F(x+(q%3)*k,y+Math.floor(q/3)*k,k,k,col); x+=4*k; } }
  function card(x,y,cd,back){ F(x,y,22,30,C.ink); F(x+1,y+1,20,28,back?'#7a2a2a':'#f2ead8'); if(back){ for(var i=0;i<6;i++)F(x+3,y+4+i*4,16,1,'#a84a40'); return; }
    var red=cd.s==='h'||cd.s==='d', col=red?'#a8322c':C.ink; tx3(CRANK[cd.r],x+3,y+3,col);
    var cx=x+11, cy=y+18; if(cd.s==='h'){ F(cx-4,cy-3,3,2,col);F(cx+1,cy-3,3,2,col);F(cx-5,cy-2,10,3,col);F(cx-3,cy+1,6,2,col);F(cx-1,cy+3,2,1,col);} else if(cd.s==='d'){ for(var k=0;k<5;k++)F(cx-k,cy-4+k,2*k+1,1,col); for(k=3;k>=0;k--)F(cx-k,cy+4-k,2*k+1,1,col);} else if(cd.s==='s'){ for(var k2=0;k2<4;k2++)F(cx-k2,cy-4+k2,2*k2+1,1,col); F(cx-4,cy,9,2,col); F(cx-1,cy+2,2,3,col);} else { disc(cx,cy-3,2,col); disc(cx-3,cy+1,2,col); disc(cx+3,cy+1,2,col); F(cx-1,cy+1,2,4,col);} }
  function die(x,y,n,s){ s=s||16; F(x,y,s,s,C.ink); F(x+1,y+1,s-2,s-2,'#f2ead8'); var p={1:[[2,2]],2:[[1,1],[3,3]],3:[[1,1],[2,2],[3,3]],4:[[1,1],[3,1],[1,3],[3,3]],5:[[1,1],[3,1],[2,2],[1,3],[3,3]],6:[[1,1],[3,1],[1,2],[3,2],[1,3],[3,3]]}[n]; var u=(s-2)/4; p.forEach(function(q){ F(x+1+q[0]*u-1,y+1+q[1]*u-1,2,2,C.ink); }); }
  F(0,0,320,150,'#6b4423'); F(5,5,310,140,c.g==='race'?'#c8a56a':'#2f6b3e'); F(5,5,310,2,c.g==='race'?'#9c7a46':'#245533');
  if(c.g==='bj'){
    F(130,12,60,4,'#245533'); var dl=c.d||[], pl=c.p||[];
    dl.forEach(function(cd,i){ card(60+i*26,18,cd,c.ph==='play'&&i===1); });
    pl.forEach(function(cd,i){ card(60+i*26,92,cd,false); });
    if(pl.length){ tx3(hVal(pl),30,100,'#f2ead8',2); }
    if(dl.length&&c.ph!=='play'){ tx3(hVal(dl),30,26,'#f2ead8',2); }
    if(!pl.length){ card(140,55,null,true); card(144,58,null,true); }
    F(250,60,40,30,'#245533'); disc(270,75,8,'#a8322c'); F(266,75,9,1,'#f2ead8'); }
  else if(c.g==='dice'){
    if(c.ph==='roll'){ c.t+=dt; var rr=function(){return 1+Math.floor(Math.random()*6);}; die(80,40,rr(),26); die(112,48,rr(),26); die(190,40,rr(),26); die(222,48,rr(),26); if(c.t>1.1)diceEnd(), renderDlg(); }
    else if(c.pd){ die(80,40,c.pd[0],26); die(112,48,c.pd[1],26); die(190,40,c.dd[0],26); die(222,48,c.dd[1],26); tx3(c.pd[0]+c.pd[1],98,92,'#f2ead8',3); tx3(c.dd[0]+c.dd[1],208,92,'#f2ead8',3); }
    else { die(96,48,6,26); die(206,48,6,26); }
    F(158,30,2,90,'#245533'); }
  else { if(c.ph==='run')raceTick(dt);
    var pos=c.pos||[0,0,0,0,0];
    CASK.horses.forEach(function(hs,i){ var y=14+i*25; F(10,y,280,22,i%2?'#d1b077':'#c8a56a'); F(10,y+20,280,2,'#9c7a46'); tx3(hs.o+':1',14,y+8,C.ink);
      var x=36+Math.round(pos[i]*236), bob=c.ph==='run'?(Math.floor(now*10+i)%2):0; F(x,y+6+bob,22,9,hs.c); F(x+18,y+1+bob,6,7,hs.c); F(x+21,y+2+bob,3,2,C.ink); F(x+2,y+15,3,5,C.ink); F(x+16,y+15,3,5,C.ink); F(x+6,y+2+bob,7,4,'#f2ead8');
      if(c.pick===i){ F(x+8,y-1+bob,3,3,'#ffd36a'); F(10,y,3,22,'#ffd36a'); } });
    for(var yy=10;yy<140;yy+=6)F(292,yy,5,3,'#f2ead8'); F(292,10,1,130,C.ink); F(300,50,12,40,'#6b4423'); disc(306,94,4,'#d9a441'); }
}
/* ----- the hall scene ----- */
function buildCasino(){ var w=12,h=9;
  return {w:w,h:h,
    solid:function(tx,ty){ if(tx<0||ty<0||tx>=w||ty>=h)return true; if(tx===0||tx===w-1)return true; if(ty<2)return true; if(ty===h-1)return tx!==5;
      if(ty>=3&&ty<=4&&tx>=1&&tx<=3)return true; if(ty>=3&&ty<=4&&tx>=8&&tx<=10)return true; if(ty===2&&tx>=4&&tx<=7)return true; if(ty===6&&tx>=9&&tx<=10)return true; return false; },
    warps:[{x:5,y:8,to:'village',sx:6*T+8,sy:34*T+10,d:0}],
    inter:[
      {x:2.5,y:5.4,r:1.7,label:function(){return T2('Стол Блэк Джека','Blackjack table');},fn:function(){casStart('bj');}},
      {x:6,y:3.6,r:1.9,label:function(){return T2('Механические скачки','Mechanical horse race');},fn:function(){casStart('race');}},
      {x:9.5,y:5.4,r:1.7,label:function(){return T2('Стол для костей','Dice table');},fn:function(){casStart('dice');}},
      {x:9.8,y:7.2,r:1.3,label:function(){return T2('Буфет: еда и кофе','Buffet: food and coffee');},fn:function(){ openDlg('buffet'); }}
    ]}; }
function drawCasino(sc,t){ var w=sc.w,h=sc.h,x,y;
  for(y=2;y<h-1;y++)for(x=1;x<w-1;x++){ R(x*T,y*T,T,T,(x+y)%2?'#5a2a2a':'#4e2424'); R(x*T,y*T+15,T,1,'#3e1c1c'); }
  for(x=0;x<w;x++){ R(x*T,0,T,2*T,'#3a2a3f'); R(x*T+7,0,1,2*T,'#2c2030'); } R(0,2*T-3,w*T,3,C.woodD);
  [2,9].forEach(function(cx){ var px=cx*T+8; R(px-1,0,2,6,C.brass); for(var k=0;k<3;k++)R(px-6+k*5,8,3,4,'#ffd36a'); R(px-7,7,14,1,C.brass); });
  [4.2,7.2].forEach(function(cx){ var px=cx*T; R(px,6,12,14,C.ink); R(px+1,7,10,12,'#1a1430'); R(px+1,7,10,1,'#ffd36a'); });
  for(y=0;y<h;y++){ R(0,y*T,T,T,'#3a2a3f'); R((w-1)*T,y*T,T,T,'#3a2a3f'); }
  for(x=0;x<w;x++){ if(x!==5)R(x*T,(h-1)*T,T,T,'#3a2a3f'); } R(5*T,(h-1)*T,T,T,C.woodD); R(5*T+2,(h-1)*T+2,12,12,C.woodL);
  var dr=[];
  dr.push({y:5*T,f:function(){ var px=1*T,py=3*T; R(px+1,py+2,46,28,C.woodD); R(px+3,py+4,42,24,'#2f6b3e'); R(px+3,py+4,42,2,'#245533'); for(var i=0;i<3;i++){ R(px+8+i*12,py+12,8,11,'#f2ead8'); R(px+8+i*12,py+12,8,1,C.ink); } R(px+22,py+6,4,4,'#a8322c'); }});
  dr.push({y:5*T,f:function(){ var px=8*T,py=3*T; R(px+1,py+2,46,28,C.woodD); R(px+3,py+4,42,24,'#3b7f4b'); R(px+12,py+12,7,7,'#f2ead8'); R(px+14,py+14,2,2,C.ink); R(px+26,py+10,7,7,'#f2ead8'); R(px+27,py+11,1,1,C.ink); R(px+30,py+14,1,1,C.ink); }});
  dr.push({y:3*T,f:function(){ var px=4*T,py=1*T+10; R(px,py,64,22,C.woodD); R(px+2,py+2,60,18,'#c8a56a'); for(var i=0;i<4;i++){ R(px+2,py+3+i*4,58,1,'#9c7a46'); var hx=px+6+((Math.floor(t*12)+i*9)%46)*(1); R(hx,py+2+i*4,5,3,['#a8322c','#2a5ab0','#3a7a3a','#d9a441'][i]); } R(px+60,py+2,2,18,C.ink); R(px+62,py+6,4,10,C.woodL); }});
  dr.push({y:7*T,f:function(){ var px=9*T,py=6*T; R(px,py+2,32,14,C.woodD); R(px,py+2,32,3,C.woodL); R(px+4,py-2,3,6,'#7a2a2a'); R(px+10,py-1,3,5,'#3a6a4a'); R(px+20,py,6,4,C.brass); }});
  [[2.5*T,2*T+14,701],[6*T,1*T+12,702],[9.5*T,2*T+14,703],[10*T,6*T+4,704]].forEach(function(o){ dr.push({y:o[1],f:function(){ drawChar(palFor(o[2]),0,0,o[0],o[1]); }}); });
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();}); }
/* ----- the club building in the village ----- */
function drawClub(bx,by,t){ drawHouse(bx,by,3,4,{door:2,wall:'#e3d6b8',roof:['#4a3557','#3d2b49','#2a1d33'],lit:true,chim:true},t);
  var px=bx*T, py=by*T, Hh=4*T; [0,2].forEach(function(i){ var wx=px+i*T+2, wy=py+Hh-T-6; R(wx+1,wy+1,3,9,'#a8322c'); R(wx+8,wy+1,3,9,'#a8322c'); });
  var sx=px+T+1, sy=py+Hh-38; R(sx,sy,14,10,C.ink); R(sx+1,sy+1,12,8,'#f2ead8');
  R(sx+3,sy+2,2,1,'#a8322c'); R(sx+8,sy+2,2,1,'#a8322c'); R(sx+2,sy+3,9,2,'#a8322c'); R(sx+3,sy+5,7,1,'#a8322c'); R(sx+4,sy+6,5,1,'#a8322c'); R(sx+6,sy+7,1,1,'#a8322c');
  var lx=px+T-1, ly=py+Hh-24; R(lx,ly,1,12,C.ink); R(lx-2,ly-4,5,5,C.ink); R(lx-1,ly-3,3,3,casOpen()?'#ffd36a':'#8a7a5a'); }

/* ----- buffet: cafe food plus coffee ----- */
ICO.coffee='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAAlUlEQVR4nGNgoCW4c+fOCUJqmIjRiM8grAaQAvAaoKKiYkGpBQQBIzJHS0bkv4EEF1aFF158Y7j25A0jujiGASfOHcFqgIWRDZyNbBALNsURraiBvqLaAq5RS0bkP7IcVgNgGtABumasBly7cgmrZpgL0MUwwgCnbnwGaMmI/N9zaAc+vSjAxc4DbhjcAKJ143HNwAAATpY2pxxciOQAAAAASUVORK5CYII='; (function(){ if(typeof ICI!=='undefined'&&!ICI.coffee){ var im=new Image(); im.src=ICO.coffee; ICI.coffee=im; } })();
function dBuffet(){
  var h='<div class="dhead"><h2>'+T2('Буфет клуба','The club buffet')+'</h2><button class="btn" data-act="close">'+T2('Закрыть','Close')+'</button></div><p class="dim">'+T2('Та же еда, что в кафе, по тем же ценам. А ещё крепкий кофе. Ваша энергия: ','The same food as at the cafe, at the same prices. And strong coffee. Your energy: ')+'<b class="mono" data-bind="enl"></b></p>'+fedLine()+'<div class="grid">';
  ['coffee','bread','soup','pie','cake'].forEach(function(k){ var f=FOODS[k];
    h+='<section class="card"><h3>'+mi(k)+f.n+'</h3><p>'+T2('Восстановит: ','Restores: ')+'<b class="mono">+'+f.en+'</b></p>'+fxLine(f)+'<p>'+T2('Цена: ','Price: ')+'<b class="mono">'+fmt(cafeP(k))+'</b></p>'+
    '<div class="row"><button class="btn pri" data-act="buyfood" data-k="'+k+'" data-dis="buyfood:'+k+'">'+T2('В инвентарь','To inventory')+'</button><button class="btn" data-act="eat" data-k="'+k+'" data-dis="eat:'+k+'">'+T2('Съесть здесь','Eat here')+'</button></div></section>'; });
  return h+'</div>'; }
