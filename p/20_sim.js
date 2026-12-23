/* ---------- simulation ---------- */
function computePower(){
  var claimed={}, seen={}; S.pcap=0; S.puse=0;
  forCells(function(c){ if(isMachine(c))c.pw=0; if(c.type==='shaft'||c.type==='wheel')c.live=false; });
  forCells(function(c,x,y){
    if(c.type!=='wheel'||seen[x+','+y])return;
    var q=[[x,y]], net=[], wheels=0; seen[x+','+y]=1;
    while(q.length){
      var p=q.pop(), n=cell(p[0],p[1]); n.live=true; net.push(p); if(n.type==='wheel')wheels+=(n.v==='steam'?3:1);
      for(var k=0;k<4;k++){var nx=p[0]+DX[k],ny=p[1]+DY[k],m=cell(nx,ny),key=nx+','+ny;
        if(m&&(m.type==='shaft'||m.type==='wheel')&&!seen[key]){seen[key]=1;q.push([nx,ny]);}}
    }
    var ms=[], use=0;
    net.forEach(function(p){ for(var k=0;k<4;k++){var nx=p[0]+DX[k],ny=p[1]+DY[k],m=cell(nx,ny),key=nx+','+ny;
      if(m&&isMachine(m)&&!claimed[key]){claimed[key]=1;ms.push(m);use+=(m.v==='power'?8:m.v==='jacq'?6:DEF[m.type].cons);}} });
    var cap=wheels*10, ratio=use>0?Math.min(1,cap/use):1;
    ms.forEach(function(m){m.pw=ratio;}); S.pcap+=cap; S.puse+=use;
  });
}
function assignWorkers(i0,cont){
  var i=i0||0, pool=S.workers.filter(function(w){return !(w.sick>S.day)&&!w.home;}); if(!cont)S.workers.forEach(function(w){w.at=null;w.cx=null;});
  var share=null;
  forCells(function(c,x,y){
    if(!isMachine(c))return;
    var w; if(c.v==='power'&&share){ w=share; share=null; } else { w=pool[i++]; if(c.v==='power')share=w||null; }
    c.wid=w?w.id:0;
    if(w){w.at=DEF[defKey(c)].name+' ('+(x+1)+','+(y+1)+')'+((OTH?1:0)^(S.inG?1:0)?T2(', фабрика Грейвса',', Graves mill'):''); w.cx=x; w.cy=y; w.og=OTH;}
  });
  return i;
}
function emit(x,y,type,f,wh,pt){
  for(var k=0;k<4;k++){var n=cell(x+DX[k],y+DY[k]); if(n&&n.type==='belt'&&!n.item&&n.dir!==(k+2)%4){n.item={t:type,mv:0}; if(f)n.item.f=1; if(wh)n.item.w=1; if(pt)n.item.p=1; return true;}}
  return false;
}
function work(c,x,y,dt){
  var d=DEF[c.type];
  if(S.cal&&S.cal.broken){c.state='сломан';return;}
  if(c.out>0&&emit(x,y,d.prod,(c.fout||0)>0,c.type==='bleach',(c.pout||0)>0)){ c.out--; if(c.fout>0)c.fout--; if(c.pout>0)c.pout--; }
  var w=null; for(var i=0;i<S.workers.length;i++){if(S.workers[i].id===c.wid){w=S.workers[i];break;}}
  if(!w){c.state='нет рабочего';return;}
  if(c.pw<=0){c.state='нет энергии';return;}
  if(!c.busy){
    if(c.out>=d.outCap){c.state='выход забит';return;}
    var nd=needOf(c.type); if(c.inb<nd){c.state='нет сырья';return;}
    c.inb-=nd; c.busy=true; c.prog=c.prog||0; c.fnext=c.v==='mule'?1:0; c.pnext=c.v==='jacq'?1:0; if(c.type==='bleach'&&(c.pinb||0)>=nd){ c.pinb-=nd; c.pnext=1; } if(c.type==='loom'||c.type==='bleach'){ var fb=c.finb||0; if(fb>=nd){ c.finb=fb-nd; c.fnext=1; } else c.finb=Math.max(0,fb-nd); }
  }
  var eff=(calWm()?calWm().sl:1)*(c.v==='shuttle'?INVK.shuttleLoom:1)*(c.v==='frame'?INVK.frameSpin:1)*(c.v==='mule'?1.2:1)*(c.v==='power'?2:1)*(c.v==='jacq'?0.8:1)*w.speed*(skHas('k6')?1.05:1)*(w.bonusUntil>S.day?1.15:1)*(w.energy<30?0.6:1)*c.pw*(1+0.25*(c.type==='spinner'?S.upS:c.type==='loom'?S.upL:0));
  c.prog+=dt*eff; w.energy=Math.max(0,w.energy-dt*1.1/w.stam/DK*(1-skv('tire'))); c.state='работает';
  if(c.prog>=d.time){c.busy=false;c.prog-=d.time;c.out++; if(c.fnext)c.fout=(c.fout||0)+1; if(c.pnext)c.pout=(c.pout||0)+1; if(c.type!=='bleach')macMade(w,d.prod,1); c.bonus=(c.bonus||0)+0.2*(c.type==='spinner'?S.upS2:c.type==='loom'?S.upL2:0); if(c.bonus>=0.999){c.bonus-=1;c.out++; if(c.fnext)c.fout=(c.fout||0)+1; if(c.pnext)c.pout=(c.pout||0)+1; macMade(w,d.prod,1);}}
}
function moveBelts(){
  tick++;
  forCells(function(c,x,y){
    if(c.type!=='belt'||!c.item||c.item.mv===tick)return;
    var n=cell(x+DX[c.dir],y+DY[c.dir]); if(!n)return; var it=c.item;
    if(n.type==='belt'){ if(!n.item&&n.dir!==(c.dir+2)%4){n.item=it;it.mv=tick;c.item=null;} }
    else if((n.type==='spinner'&&it.t==='wool')||(n.type==='loom'&&it.t==='yarn')||(n.type==='bleach'&&it.t==='cloth'&&!it.w)){ if(n.inb<DEF[n.type].inCap){n.inb++; if(it.f&&n.type!=='spinner')n.finb=(n.finb||0)+1; if(it.p&&n.type==='bleach')n.pinb=(n.pinb||0)+1; c.item=null;} }
    else if(n.type==='dock'||n.type==='wh'){
      if(it.t==='wool'){S.wool++;c.item=null;}
      else if(S.stock[it.t]<stockCap()){S.stock[it.t]++;S.ds.made[it.t]++; if(it.f)fineS()[it.t]++; if(it.w)whS().cloth++; if(it.p)patS().cloth++; c.item=null; if(n.type==='wh'){ var wk=S.whk||(S.whk={yarn:0,cloth:0}); wk[it.t]=(wk[it.t]||0)+1; }}
    }
  });
}
function dockAuto(){ var f=false; forCells(function(c){ if(c.type==='dock'&&c.auto!==false)f=true; }); withOther(function(){ forCells(function(c){ if(c.type==='dock'&&c.auto!==false)f=true; }); }); return f; }
function gateReserve(){ return 0; }
function gateNeed(){ var ns=0, nw=0; forCells(function(c){ if(c.type==='spinner'){ ns++; nw+=c.inb||0; } else if(c.type==='belt'&&c.item&&c.item.t==='wool')nw++; }); return nw<ns*6; }
function woolBill(x){ drSum('woolUsed',1); S.wbill=(S.wbill||0)+x; S.ds.exp.wool=(S.ds.exp.wool||0)+x; }
var WCREDIT=300;
function wCredit(){ var n=0, f=function(c){ if(c.type==='spinner')n++; }; forCells(f); withOther(function(){ forCells(f); }); return WCREDIT*Math.max(1,n); }
function GATET(){ return invHas('steam')?1.0:1.5; }
function gateOK(){ if(!gateNeed()||drFirst('woolStop'))return false; if((S.wbill||0)+WP()<=S.money+wCredit())return true; S.gateBlk=1; return false; }
function step(dt){
  var gdt=dt*TSC; skTick(); S.t+=dt; calTick(); S.dayT+=gdt; if(S.buffs){ S.buffs.fast=Math.max(0,S.buffs.fast-gdt); S.buffs.sharp=Math.max(0,S.buffs.sharp-gdt); }
  if(S.dayT>=DAY){ S.dayT=DAY; gdt=0; }
  if(S.dayT>=DAY*16/18&&!S.lateNote){ S.lateNote=1; note(T2('Уже поздно: прясть и ткать сегодня больше нельзя. В полночь время остановится, пока вы не ляжете спать.','It is late: no more spinning or weaving today. At midnight time stops until you go to bed.')); }
  hwTick(gdt);
  if(S.grid){
    var simC=function(){ forCells(function(c,x,y){
      if(isMachine(c))work(c,x,y,gdt);
      else if(c.type==='gate'){ c.t+=gdt;
        if(c.on&&c.t>=GATET()&&gateOK()&&emit(x,y,'wool')){woolBill(WP());c.t=0;} }
    }); };
    var wi=0, has=!!S.gridG; withOther(function(){ computePower(); wi=assignWorkers(0,false); simC(); });
    computePower(); assignWorkers(wi,has); simC();
    S.autoT=(S.autoT||0)+gdt; if(S.autoT>=30){ S.autoT=0; if(dockAuto()||mkAutoOn()){ var m0=S.money; skipSell(dockAuto()); if(S.money>m0)S.ds.auto=(S.ds.auto||0)+(S.money-m0); } }
    S.beltT=(S.beltT||0)+gdt; if(S.beltT>=0.3){S.beltT-=0.3;moveBelts(); withOther(moveBelts);}
  }
}
function genCand(){
  var sp=r1(rnd(0.7,1.4)+skv('cand')), st=r1(rnd(0.7,1.5)), wage=Math.round((0.8+sp*0.9+st*0.4)*24);
  return {name:FN[Math.floor(Math.random()*FN.length)]+' '+FS[Math.floor(Math.random()*FS.length)],speed:sp,stam:st,wage:wage,fee:wage};
}
var LOANDAYS=10;
var LOANS=[{n:100,days:10,r:3,ok:function(){return true;}},{n:500,days:20,r:1.5,ok:function(){return !!S.hall;},need:['нужно здание фабрики','you need the mill building']},{n:2000,days:30,r:1,ok:function(){return S.land>=2;},need:['нужен большой участок 12×8','you need the 12×8 plot']},{n:6000,days:40,r:0.7,ok:function(){return !!(S.riv&&S.riv.bought)||S.land>=3;},need:['после выкупа Грейвса или пристройки 16×10','after buying out Graves or the 16×10 annex']}];
function loanStep(){ return Math.min(S.loan,Math.max(50,Math.round(loanT().n/4))); }
function loanT(){ return LOANS[S.loanT||0]||LOANS[0]; }
function loanRate(){ return loanT().r/100*(1-bonus('intD'))*(1-skv('int')); }
function loanLeft(){ if(S.loan<=0.005)return null; if(S.loanDay==null||S.loanDay<0)S.loanDay=S.day; return S.loanDay+loanT().days-S.day; }
function loanOverdue(){ var l=loanLeft(); return l!==null&&l<=0; }
/* overdue loan: the bank keeps 15% of every sale */
function loanCut(earn){ if(earn<=0||!loanOverdue())return 0; var cut=Math.min(earn*0.15,S.loan); S.loan-=cut; S.money-=cut; if(S.loan<0.01){ S.loan=0; S.loanDay=-1; } return cut; }
function endDay(){
  var ds=S.ds, wages=mgrDay(); S.workers.forEach(function(w){if(w.home){w.energy=100;return;} wages+=w.wage*drMul('wageK')*(1-bonus('wageD')-(skHas('k6')?0.10:0));w.energy=Math.min(100,w.energy+60);});
  var oldP={wool:S.mwool,yarn:mprice('yarn'),cloth:mprice('cloth')};
  var interest=S.loan*loanRate(); S.money-=wages+interest; ds.exp.wages=(ds.exp.wages||0)+wages; ds.exp.interest=interest;
  fineClamp(); mkDay(ds); if(S.wbill){ S.money-=S.wbill; S.wbill=0; } { var nst=0; var cst=function(c){ if(c.type==='wheel'&&c.v==='steam')nst++; }; forCells(cst); withOther(function(){ forCells(cst); }); if(nst){ var coal=nst*8; S.money-=coal; ds.exp.trade=(ds.exp.trade||0)+coal; } }
  if(!S.rep.roof){ var sy=Math.ceil(S.stock.yarn*0.08), sc2=Math.ceil(S.stock.cloth*0.08); if(sy+sc2>0){S.stock.yarn-=sy;S.stock.cloth-=sc2;note('Дождь протёк сквозь крышу: испорчено пряжи '+sy+', ткани '+sc2+'.');} }
  { var gw=bonus('woolG'); if(gw>0){ S.wool+=gw; note('Анна принесла шерсти: '+gw+'.'); } }
  { var up=upkeepDay(); if(up>0){ S.money-=up; ds.exp.upk=up; } }
  { var r0=ds.rev.yarn+ds.rev.cloth+(ds.mk||0)+(ds.div||0), e0=ds.exp.wool+ds.exp.build+ds.exp.wages+ds.exp.interest+(ds.exp.trade||0)+(ds.exp.upk||0); var tx0=taxWeek(r0-e0); if(tx0>0){ S.money-=tx0; ds.exp.tax=tx0; note(T2('Подоходный налог за неделю: '+fmt(tx0)+' (10% прибыли сверх £60).','Weekly income tax: '+fmt(tx0)+' (10% of profit above £60).')); } }
  { var idl=drSum('idle'); if(idl>0){ S.money-=idl; ds.exp.idle=idl; } }
  var revT=ds.rev.yarn+ds.rev.cloth+(ds.mk||0)+(ds.div||0)+(ds.casW||0), expT=ds.exp.wool+ds.exp.build+ds.exp.wages+ds.exp.interest+(ds.exp.trade||0)+(ds.exp.upk||0)+(ds.exp.tax||0)+(ds.exp.cas||0)+(ds.exp.idle||0);
  LASTSUM={day:S.day+1,ds:ds,rev:revT,exp:expT,net:revT-expT,money:S.money,news:S.news.slice(),workers:S.workers.length,loan:S.loan};
  LASTSUM.st=buildStats(ds,revT);
  note('Итог дня '+(S.day+1)+': выручка '+fmt(revT)+', расходы '+fmt(expT)+'.');
  S.fed=0; S.lateNote=0; if(S.buffs&&S.buffs.sleep){ S.buffs[S.buffs.sleep]=0; S.buffs.sleep=''; } S.maxPen=S.nextPen||0; S.nextPen=0; S.en=enMax()+(S.maxPen>0?0:skv('rest')); if(S.maxPen>0)note(T2('Торт аукнулся: сегодня максимум энергии на '+S.maxPen+'% ниже.','The cake caught up: your max energy is '+S.maxPen+'% lower today.'));
  loveMorning(); rivalDay(revT); skDay(revT); ordDay();
  { var gon=false, gf=function(c){ if(c.type==='gate'&&c.on)gon=true; }; forCells(gf); withOther(function(){ forCells(gf); }); var blk=S.gateBlk; S.gateBlk=0; if(gon&&blk){ note(T2('⚠ Закупщикам не хватило денег на шерсть: в долг дают не больше '+fmt(wCredit())+'. Продайте товар, сократите расходы или возьмите кредит в конторе.','⚠ The buyers ran short of money for wool: you can owe at most '+fmt(wCredit())+'. Sell goods, cut costs or take a loan at the office.')); loanOfferCheck(); } }

  S.day++; ordNewDay(); calDay(); taxDay(); drDay(); var spN=S.items.filter(function(i){return !TRINK[i.t]&&S.day-i.d===SPOIL;}).length; if(spN)note('Испортилось еды: '+spN+'.');
  { var ll=loanLeft(); if(ll!==null){ if(ll<=0)note('Кредит просрочен: банк забирает 15% с каждой продажи, пока вы не вернёте долг.'); else if(ll<=3)note('До срока по кредиту осталось дней: '+ll+'.'); } }
  S.ds=newDs(); S.news=[]; S.dayT=0;
  ['yarn','cloth'].forEach(function(p){S.sat[p]*=0.2;});
  S.mood={yarn:rnd(0.9,1.1),cloth:rnd(0.9,1.1)}; var wk0=S.woolK||1, wk1=woolEraK(); S.woolK=wk1; S.mwool=0.5*wk1*rnd(0.85,1.15); if(wk1>wk0+0.001)note(T2('Фабрик в стране всё больше, и шерсть дорожает: теперь она в '+wk1.toFixed(2).replace('.',',')+' раза дороже, чем в 1800 году.','There are more mills every year and wool keeps getting dearer: it now costs '+wk1.toFixed(2)+'× the 1800 price.'));
  if(Math.random()<0.35){var ev=EVENTS[Math.floor(Math.random()*EVENTS.length)];ev.f(S);note(ev.m);S.news.push(ev.m);LASTSUM.tomorrow=ev.m;}
  LASTSUM.wool=S.mwool; LASTSUM.prices={wool:[oldP.wool,S.mwool],yarn:[oldP.yarn,mprice('yarn')],cloth:[oldP.cloth,mprice('cloth')]};
  S.cands=[genCand(),genCand(),genCand()]; rivalEvent();
  PENDING=true; save();
}

