/* ---------- calendar, diary (book), skipping time, manager ---------- */
var CAL={wk:7,mo:14,yr:168,se:42}, SEAS=[['Весна','Spring'],['Лето','Summer'],['Осень','Autumn'],['Зима','Winter']];
var CALK={eff:0.65,effM:0.9,lim:14,limM:28,mgr:50,mgrCut:0.08,repair:12,keep:20};
var SKIPPING=false, CALTODO=[];
function calInfo(d){ var r=d%CAL.yr; return {y:Math.floor(d/CAL.yr)+1,s:Math.floor(r/CAL.se),m:Math.floor(r/CAL.mo)+1,w:Math.floor((r%CAL.mo)/CAL.wk)+1}; }
function calText(d){ var c=calInfo(d); return T2('Год '+c.y+' · '+SEAS[c.s][0]+' · мес. '+c.m,'Year '+c.y+' · '+SEAS[c.s][1]+' · month '+c.m); }
function calS(){ if(!S.cal)S.cal={visit:S.day,broken:0,mgr:0,rep:[],pg:-1,tab:'rec',rum:[]}; return S.cal; }
function calLim(){ var c=calS(); return (c.mgr||!mainMachN())&&!needMgrG()?CALK.limM:CALK.lim; }
function calAway(){ return Math.max(0,S.day-calS().visit); }
function calWear(){ return Math.min(100,Math.round(calAway()/calLim()*100)); }
function calTick(){ if(P&&P.sc==='factory'){ var c=calS(); if(c.visit!==S.day)c.visit=S.day; } }
function calDay(){ var c=calS(); invDay(); if(!machN()){ c.visit=S.day; return; } calEventRoll(); if(!c.broken&&S.day-c.visit>=calLim()){ c.broken=1; note(T2('Без хозяина станки не выдержали и встали. Нужно приехать и починить.','Without their master the machines gave out and stopped. Go and repair them.')); } }
function mgrDay(){ return S.cal?(S.cal.mgr?CALK.mgr:0)+(S.cal.mgrG?CALK.mgr:0):0; }
function machN(){ var n=0, f=function(c){ if(isMachine(c))n++; }; forCells(f); withOther(function(){ forCells(f); }); return n; }
function gravesMachN(){ var n=0, f=function(c){ if(isMachine(c))n++; }; if(S.inG)forCells(f); else withOther(function(){ forCells(f); }); return n; }
function mainMachN(){ return machN()-gravesMachN(); }
function needMgrG(){ return gravesMachN()>0&&!calS().mgrG; }
function skipEff(){ return calS().mgr?CALK.effM:CALK.eff; }
function skipEffG(){ return calS().mgrG?CALK.effM:CALK.eff; }
function repairCost(){ return CALK.repair*machN(); }
/* ----- skipping ----- */
function ordReserve(p){ var n=0; ordS().act.forEach(function(f){ if(f.item===p)n+=f.n; }); var v=invVisitor(); if(v&&p==='yarn'&&v.fee&&v.fee.yarn&&invS(v.id).q<3)n+=v.fee.yarn; return n; }
function skipSell(local){ if(local===undefined)local=true; var auto=mkAutoOn(), sell=function(p,k){ var m0=S.money; sellGoods(p,k); loanCut(S.money-m0); }; ['yarn','cloth'].forEach(function(p){ var wk=S.whk&&S.whk[p]||0; if(wk>S.stock[p]){ wk=Math.max(0,Math.floor(S.stock[p])); S.whk[p]=wk; } var n=Math.max(0,Math.floor(S.stock[p])-Math.max(ordReserve(p),wk)); if(n<=0)return;
  if(auto){ var cap=local?Math.max(0,MKC.vil.D[p]-S.ds.sold[p]):0, k=Math.min(n,cap); if(k>0)sell(p,k); n-=k; if(n>0)n-=mkAutoShip(p,n); if(local&&n>0)sell(p,n); }
  else if(local)sell(p,n); }); }
function skipWhy(n){
  var c=calS();
  if(c.ev)return T2('Сначала решите, что делать с событием.','First decide what to do about the event.');
  if(c.broken)return T2('Станки сломаны. Сначала приедьте и почините.','The machines are broken. Go and repair them first.');
  if(!machN()||!S.workers.length)return T2('Пока нечего пропускать: нужны станок и рабочий.','Nothing to skip yet: you need a machine and a worker.');
  if(n>CALK.lim&&!c.mgr&&mainMachN())return T2('Нужен управляющий.','You need a manager.');
  if(n>CALK.lim&&needMgrG())return T2('Нужен управляющий и для фабрики Грейвса.','The Graves mill needs a manager too.');
  var due=ordS().act.filter(function(f){ return f.due-S.day<=1; })[0];
  if(due)return T2('Скоро срок заказа: '+npcName(due.who)+'. Сначала сдайте его.','An order is due soon: '+npcName(due.who)+'. Deliver it first.');
  return '';
}
function simRest(E,EG){ if(EG===undefined)EG=E; var Ecur=S.inG?EG:E, Eoth=S.inG?E:EG;
  var g=1.5, k=0, sellAt=60, nextSell=S.dayT+sellAt;
  while(S.dayT<DAY){
    var gd=Math.min(g,DAY-S.dayT); S.dayT+=gd;
    if(S.grid){
      var simC=function(E){ forCells(function(c,x,y){
        if(isMachine(c))work(c,x,y,gd*E);
        else if(c.type==='gate'){ c.t+=gd*E; var gt=GATET(); while(c.t>=gt&&c.on&&gateOK()&&emit(x,y,'wool')){ woolBill(WP()); c.t-=gt; } if(c.t>3)c.t=3; }
      }); };
      if(k%10===0){ var wi=0; withOther(function(){ computePower(); wi=assignWorkers(0,false); }); computePower(); assignWorkers(wi,!!S.gridG); }
      withOther(function(){ simC(Eoth); }); simC(Ecur);
      S.beltT=(S.beltT||0)+gd*Ecur; while(S.beltT>=0.3){ S.beltT-=0.3; moveBelts(); withOther(moveBelts); }
    }
    hwTick(gd);
    if(S.dayT>=nextSell){ skipSell(); nextSell+=sellAt; }
    k++;
  }
  skipSell();
}
function diarySkip(n){
  if(skipWhy(n)||SKIPPING)return;
  var c=calS(), stat0={y:S.stat.lifeY,c:S.stat.lifeC}, acc=null, done=0, stopMsg='', E=skipEff(), mgr=c.mgr;
  function open(){ var r=calInfo(S.day); return {d0:S.day,days:0,y:r.y,s:r.s,m:r.m,w:r.w,rev:{yarn:0,cloth:0},sold:{yarn:0,cloth:0},wool:0,wages:0,interest:0,cut:0,mk:0,div:0,oth:0,tax:0,build:0,ev:[],money0:S.money,eff:E,mgr:mgr}; }
  function close(){ if(!acc||!acc.days)return; acc.d1=S.day-1; acc.net=S.money-acc.money0; acc.full=Math.round(acc.rev.yarn+acc.rev.cloth)/E; acc.rv=Math.round(S.riv.rev); acc.pl=Math.round(S.riv.pa); acc.gb=S.riv.bought?Math.round(S.riv.div||0):-1; c.rep.push(acc); c.rep=c.rep.slice(-CALK.keep); acc=null; }
  c.sig=0; c.newRum=[]; SKIPPING=true;
  try{
    for(var i=0;i<n;i++){
      if(skipWhy(n>14?14:n)&&i>0){ stopMsg=skipWhy(14); break; }
      if(!acc)acc=open();
      simRest(E,skipEffG()); endDay(); PENDING=false;
      var ds=LASTSUM.ds, rv=ds.rev.yarn+ds.rev.cloth, cut=mgr?rv*CALK.mgrCut:0; if(cut){ S.money-=cut; }
      acc.days++; done++; acc.rev.yarn+=ds.rev.yarn; acc.rev.cloth+=ds.rev.cloth; acc.sold.yarn+=ds.sold.yarn; acc.sold.cloth+=ds.sold.cloth; acc.wool+=ds.exp.wool; acc.wages+=ds.exp.wages; acc.interest+=ds.exp.interest; acc.cut+=cut; acc.mk+=ds.mk||0; acc.div+=ds.div||0; acc.oth+=(ds.exp.trade||0)+(ds.exp.upk||0)+(ds.exp.idle||0); acc.tax+=ds.exp.tax||0; acc.build+=ds.exp.build||0;
      if(LASTSUM.tomorrow&&acc.ev.indexOf(LASTSUM.tomorrow)<0)acc.ev.push(LASTSUM.tomorrow);
      if(c.newRum&&c.newRum.length){ c.newRum.forEach(function(t){ acc.ev.push('\u261E '+L2(t)); }); c.newRum=[]; }
      if(acc.days>=CAL.wk)close();
      if(c.broken||c.ev||c.sig){ c.sig=0; stopMsg='stop'; break; }
    }
  }finally{ SKIPPING=false; }
  close();
  S.stat.lifeY=stat0.y; S.stat.lifeC=stat0.c;
  if(done){ P.sc='home'; P.x=88; P.y=100; P.d=0; HOV=null; S.dayT=0; renderTools(); c.pg=c.rep.length-1; c.tab='rec'; }
  if(stopMsg&&stopMsg!=='stop')note(stopMsg);
  save(); renderDlg();
}
/* ----- breakdown / repair, manager ----- */
function dMrepair(){
  var cost=repairCost();
  return '<div class="dhead"><h2>'+T2('Станки встали','The machines stopped')+'</h2></div><p>'+T2('Вас долго не было, и станки износились. Мастера починят их, если заплатить.','You were away too long and the machines wore out. The mechanics will repair them if paid.')+'</p><div class="row"><button class="btn pri" data-act="mrep" data-dis="mrep">'+T2('Починить','Repair')+' ('+fmt(cost)+')</button><button class="btn" data-act="close">'+T2('Позже','Later')+'</button></div>';
}
function mrepDo(){ var c=calS(); if(!c.broken||S.money<repairCost())return; spend(repairCost(),'build'); c.broken=0; c.visit=S.day; note(T2('Станки починены.','Machines repaired.')); closeDlg(); }
function mgrCard(){
  var c=calS(), h='<section class="card"><h3>'+T2('Управляющий','Manager')+'</h3>';
  if(c.mgr)h+='<div class="item"><div class="t"><b>'+T2('Управляющий нанят','Manager hired')+'</b><div class="tag">'+fmt(CALK.mgr)+T2(' в день + ',' a day + ')+Math.round(CALK.mgrCut*100)+T2('% выручки за ваше отсутствие · работа ','% of revenue while you are away · work ')+Math.round(CALK.effM*100)+T2('% · без визита до ',' % · up to ')+CALK.limM+T2(' дн.',' days away')+'</div></div><button class="btn" data-act="mgrfire">'+T2('Уволить','Fire')+'</button></div>';
  else if(mainMachN()<3)h+='<p class="dim">'+T2('Управляющий появится, когда на фабрике будет 3 станка.','A manager becomes available when you have 3 machines.')+'</p>';
  else h+='<div class="item"><div class="t"><b>'+T2('Нанять управляющего','Hire a manager')+'</b><div class="tag">'+fmt(CALK.mgr)+T2(' в день + ',' a day + ')+Math.round(CALK.mgrCut*100)+T2('% выручки за ваше отсутствие. Станки работают на ',' of revenue while you are away. Machines run at ')+Math.round(CALK.effM*100)+T2('% вместо ','% instead of ')+Math.round(CALK.eff*100)+T2('%, без визита можно до ',', and you can stay away up to ')+CALK.limM+T2(' дней.',' days.')+'</div></div><button class="btn pri" data-act="mgrhire">'+T2('Нанять','Hire')+'</button></div>';
  if(S.riv&&S.riv.bought){ h+='<h3 style="margin-top:10px">'+T2('Фабрика Грейвса','The Graves mill')+'</h3>';
    if(c.mgrG)h+='<div class="item"><div class="t"><b>'+T2('Управляющий нанят','Manager hired')+'</b><div class="tag">'+fmt(CALK.mgr)+T2(' в день · работа ',' a day · work ')+Math.round(CALK.effM*100)+'%</div></div><button class="btn" data-act="mgrfireg">'+T2('Уволить','Fire')+'</button></div>';
    else if(gravesMachN()<3)h+='<p class="dim">'+T2('Свой управляющий понадобится, когда в цехе Грейвса будет 3 станка. Без него при пропуске дней станки там работают на ','Its own manager becomes available at 3 machines in the Graves mill. Without one, while you skip days, machines there run at ')+Math.round(CALK.eff*100)+'%.</p>';
    else h+='<div class="item"><div class="t"><b>'+T2('Нанять управляющего','Hire a manager')+'</b><div class="tag">'+fmt(CALK.mgr)+T2(' в день. Станки в цехе Грейвса при пропуске работают на ',' a day. While you skip days, the Graves mill runs at ')+Math.round(CALK.effM*100)+T2('% вместо ','% instead of ')+Math.round(CALK.eff*100)+T2('%, и без него нельзя пропускать больше 14 дней подряд.','%, and without one you cannot skip more than 14 days in a row.')+'</div></div><button class="btn pri" data-act="mgrhireg">'+T2('Нанять','Hire')+'</button></div>'; }
  return h+'</section>';
}
/* ----- the book ----- */
function bkRow(a,b,cls){ return '<div class="bkrow"><span>'+a+'</span><i></i><span class="'+(cls||'')+'">'+b+'</span></div>'; }
function bkEntry(e){
  var rv=e.rev.yarn+e.rev.cloth, h='<h1>'+(e.days<CAL.wk?T2('Записи ','Notes ')+'(' +e.days+T2(' дн.',' d')+')':T2('Неделя ','Week ')+e.w)+'</h1><div class="bksub">'+T2('дни ','days ')+(e.d0+1)+'–'+(e.d1+1)+' · '+calText(e.d0)+'</div>';
  h+=bkRow(T2('Пряжа: ','Yarn: ')+e.sold.yarn+T2(' шт.',' pcs'),'+'+fmt(e.rev.yarn),'pl')+bkRow(T2('Ткань: ','Cloth: ')+e.sold.cloth+T2(' шт.',' pcs'),'+'+fmt(e.rev.cloth),'pl')+(e.mk>0.005?bkRow(T2('Продажи агентов','Agents’ sales'),'+'+fmt(e.mk),'pl'):'')+(e.div>0.005?bkRow(T2('Доход с выкупленных фабрик','Income from mills you bought'),'+'+fmt(e.div),'pl'):'')+bkRow(T2('Шерсть','Wool'),'−'+fmt(e.wool),'mi')+bkRow(T2('Зарплаты','Wages'),'−'+fmt(e.wages),'mi');
  if(e.interest>0.005)h+=bkRow(T2('Проценты','Interest'),'−'+fmt(e.interest),'mi');
  if(e.cut>0.005)h+=bkRow(T2('Управляющему','Manager'),'−'+fmt(e.cut),'mi');
  if(e.oth>0.005)h+=bkRow(T2('Сборы, уголь, уход за машинами','Fees, coal, machine upkeep'),'−'+fmt(e.oth),'mi');
  if(e.tax>0.005)h+=bkRow(T2('Подоходный налог','Income tax'),'−'+fmt(e.tax),'mi');
  if(e.build>0.005)h+=bkRow(T2('Покупки и стройка','Purchases and building'),'−'+fmt(e.build),'mi');
  if(e.mk!==undefined){ var ex=e.net-(rv+(e.mk||0)+(e.div||0)-e.wool-e.wages-e.interest-e.cut-(e.oth||0)-(e.tax||0)-(e.build||0)); if(Math.abs(ex)>=0.5)h+=bkRow(T2('Прочее (события, покупки)','Other (events, purchases)'),(ex>=0?'+':'−')+fmt(Math.abs(ex)),ex>=0?'pl':'mi'); }
  h+=bkRow('<i>'+T2('Итого','Total')+'</i>',(e.net>=0?'+':'−')+fmt(Math.abs(e.net)),e.net>=0?'pl':'mi');
  h+='<p class="bksm">'+T2('Без вас станки дали '+Math.round(e.eff*100)+'%: при вас вышло бы около '+fmt(e.full)+' выручки. ','Without you the machines ran at '+Math.round(e.eff*100)+'%: with you the revenue would be about '+fmt(e.full)+'. ')+(e.gb>=0?'':T2('Ричард Грейвс: '+fmt(e.rv)+' в день, вы: '+fmt(e.pl)+'.','Richard Graves: '+fmt(e.rv)+' a day, you: '+fmt(e.pl)+'.'))+'</p>';
  e.ev.forEach(function(m){ h+='<p class="bkev">✎ '+m+'</p>'; });
  return h;
}
function dDiary(){
  var c=calS(), ci=calInfo(S.day), away=calAway(), lim=calLim(), why14=skipWhy(14), h='<div class="bkcover"><div class="bkrib"></div>';
  h+='<button class="bktab" style="top:70px" data-act="dtab" data-v="rec">'+T2('Записи','Notes')+'</button><button class="bktab t2" style="top:166px" data-act="dtab" data-v="rum">'+T2('Слухи','Rumors')+'</button><button class="bktab t3" style="top:262px" data-act="close">'+T2('Закрыть','Close')+'</button>';
  h+='<div class="book"><div class="bkpg l"><h1>'+T2('Год '+ci.y+', '+SEAS[ci.s][0],'Year '+ci.y+', '+SEAS[ci.s][1])+'</h1><div class="bksub">'+T2('месяц '+ci.m+', неделя '+ci.w+' · день '+(S.day+1),'month '+ci.m+', week '+ci.w+' · day '+(S.day+1))+'</div>';
  h+='<h2>'+T2('Пролистать время','Turn the pages')+'</h2><p>'+T2('Фабрика работает без вас, а вы записываете, что случилось. Деньги идут, а очки навыков, заказы, курсы и знакомства стоят.','The mill runs without you and you write down what happened. Money flows, but skill points, orders, courses and friendships stand still.')+'</p>';
  h+='<button class="bkstamp" data-act="dskip" data-n="7" data-dis="dskip:7">'+T2('неделя','a week')+'</button><button class="bkstamp s2" data-act="dskip" data-n="14" data-dis="dskip:14">'+T2('месяц','a month')+'</button>'+(c.mgr?'<button class="bkstamp" data-act="dskip" data-n="28" data-dis="dskip:28">'+T2('2 месяца','2 months')+'</button>':'');
  if(why14&&(!c.mgr||c.broken||c.ev))h+='<p class="bkwarn">'+why14+'</p>';
  h+='<p class="bksm">'+T2('Без хозяина работа идёт на '+Math.round(skipEff()*100)+'%. Через '+lim+' дней без визита станки встают. Последний визит: день '+(c.visit+1)+'. Износ: '+calWear()+'%.','Without you the work runs at '+Math.round(skipEff()*100)+'%. After '+lim+' days without a visit the machines stop. Last visit: day '+(c.visit+1)+'. Wear: '+calWear()+'%.')+'</p>';
  h+='<h2>'+T2('Ждут вас','Waiting for you')+'</h2>';
  var rows=0; ordS().act.forEach(function(f){ rows++; h+=bkRow(npcName(f.who)+': '+f.n+' '+T2(f.item==='yarn'?'пряжи':'ткани',f.item),T2('до дня ','by day ')+(f.due+1)); });
  CALTODO.forEach(function(fn){ var r=fn(); if(r){ rows++; h+=bkRow(r[0],r[1]); } });
  if(c.broken){ rows++; h+=bkRow(T2('Починить станки','Repair the machines'),T2('на фабрике','at the mill')); }
  if(!rows)h+='<p class="bksm">'+T2('Пока ничего.','Nothing for now.')+'</p>';
  h+='<div class="bknum" style="left:40px">— 1 —</div></div><div class="bkpg r">';
  if(c.tab==='rum'){
    h+='<h1>'+T2('Слухи','Rumors')+'</h1><div class="bksub">'+T2('что говорят в деревне','what the village says')+'</div>';
    if(!c.rum.length)h+='<p>'+T2('Пока тихо. Слухи появятся, когда в мире что-то затеют.','All quiet for now. Rumors will come when something stirs in the world.')+'</p>';
    c.rum.slice().reverse().forEach(function(r){ h+='<p class="bkev">✎ <i>'+calText(r.d)+'</i><br>'+L2(r.t)+'</p>'; });
  } else if(c.ev&&evBuild(false)){
    var eb=evBuild(false); h+='<h1>'+eb.title+'</h1><div class="bksub">'+calText(c.ev.d)+'</div><p>'+eb.text+'</p>'+evHtml(eb,false)+'<p class="bksm">'+T2('Лично на площади условия лучше.','Better terms if you meet them on the square.')+'</p>';
  } else {
    if(!c.rep.length)h+='<h1>'+T2('Записи','Notes')+'</h1><p>'+T2('Здесь будут записи о неделях, которые вы пролистали.','Entries about the weeks you turned will appear here.')+'</p>';
    else { var i=Math.max(0,Math.min(c.rep.length-1,c.pg<0?c.rep.length-1:c.pg)); h+=bkEntry(c.rep[i])+'<div class="bkpager"><button class="bkarr" data-act="dpg" data-v="-1"'+(i<=0?' disabled':'')+'>‹</button><span>'+(i+1)+' / '+c.rep.length+'</span><button class="bkarr" data-act="dpg" data-v="1"'+(i>=c.rep.length-1?' disabled':'')+'>›</button></div>'; }
  }
  h+='<div class="bknum" style="right:40px">— 2 —</div></div></div></div>';
  return h;
}
function calDisabled(n,b){
  if(n==='dskip')return !!skipWhy(+b);
  if(n==='mrep')return S.money<repairCost();
  if(n==='evopt')return evDisabled(b);
  return false;
}
function calAct(a,d){
  switch(a){
    case 'diary': openDlg('diary'); return true;
    case 'dskip': diarySkip(+d.n); return true;
    case 'dpg': var c=calS(); c.pg=Math.max(0,Math.min(c.rep.length-1,(c.pg<0?c.rep.length-1:c.pg)+(+d.v))); renderDlg(); return true;
    case 'dtab': calS().tab=d.v; renderDlg(); return true;
    case 'mrep': mrepDo(); return true;
    case 'evpick': var w=DLG==='event'; evPick(+d.i,w); if(w)closeDlg(); else renderDlg(); return true;
    case 'mgrhire': calS().mgr=1; note(T2('Нанят управляющий.','A manager is hired.')); save(); renderDlg(); return true;
    case 'mgrfire': calS().mgr=0; note(T2('Управляющий уволен.','The manager is let go.')); save(); renderDlg(); return true;
    case 'mgrhireg': calS().mgrG=1; note(T2('Нанят управляющий для фабрики Грейвса.','A manager is hired for the Graves mill.')); save(); renderDlg(); return true;
    case 'mgrfireg': calS().mgrG=0; note(T2('Управляющий фабрики Грейвса уволен.','The Graves mill manager is let go.')); save(); renderDlg(); return true;
  }
  return false;
}
/* ----- events with a choice (stage 2) ----- */
var EVK={p:0.25,gap:4,from:4,trader:{cost:30,perM:10,pct:0.20,slow:0.92,haggle:[0.5,0.7],days:7,hagPct:0.25},sick:{doc:20,docW:15,broth:5,days:7,brothDays:3},insp:{fine:60,bribe:30,bribeOk:0.75,bribeFine:120,show:[0.4,0.65],showFine:80}};
function calWm(){ var w=S.cal&&S.cal.wm; return w&&w.until>S.day?w:null; }
function evWorker(e){ for(var i=0;i<S.workers.length;i++)if(S.workers[i].id===e.wid)return S.workers[i]; return null; }
var EVTS={
 trader:{ok:function(){ return machN()>=1; },init:function(){ return {cost:EVK.trader.cost+EVK.trader.perM*machN()}; },
  build:function(e,w){ var K=EVK.trader, hg=K.haggle[w?1:0], pc=Math.round(K.pct*100), pc2=Math.round(K.hagPct*100);
   return {title:T2('Торговец шерстью','Wool trader'),
    text:T2('На площади остановился торговец шерстью: «Договор на неделю, цена сходная. Качество, ну, вы понимаете».','A wool trader has stopped on the square: “A week’s contract at a fair price. The quality, well, you understand.”'),
    opts:[
     {t:T2('Подписать договор','Sign the contract'),d:T2('−'+fmt(e.cost)+'. Шерсть дешевле на '+pc+'% неделю, но неровная: станки медленнее на 8%.','−'+fmt(e.cost)+'. Wool '+pc+'% cheaper for a week, but uneven: machines 8% slower.'),cost:e.cost,go:function(){ S.money-=e.cost; S.cal.wm={v:1-K.pct,sl:K.slow,until:S.day+K.days}; return T2('Договор на шерсть подписан: дешевле на '+pc+'% неделю, станки чуть медленнее.','Wool contract signed: '+pc+'% cheaper for a week, machines slightly slower.'); }},
     {t:T2('Торговаться','Haggle'),d:T2('Шанс '+Math.round(hg*100)+'%: шерсть дешевле на '+pc2+'%, платите половину. Не вышло: торговец уходит.',''+Math.round(hg*100)+'% chance: wool '+pc2+'% cheaper, pay half. Fail: he walks away.'),cost:Math.round(e.cost/2),go:function(){ if(Math.random()<hg){ S.money-=Math.round(e.cost/2); S.cal.wm={v:1-K.hagPct,sl:K.slow,until:S.day+K.days}; return T2('Торг удался: шерсть дешевле на '+pc2+'% неделю.','The haggling worked: wool '+pc2+'% cheaper for a week.'); } return T2('Торговец махнул рукой и уехал.','The trader waved a hand and left.'); }},
     {t:T2('Отказаться','Decline'),d:'',cost:0,go:function(){ return T2('Вы отказались от договора.','You turned the contract down.'); }}]}; }},
 sick:{ok:function(){ return S.workers.some(function(w){ return !(w.sick>S.day); }); },init:function(){ var l=S.workers.filter(function(w){ return !(w.sick>S.day); }); return {wid:l[Math.floor(Math.random()*l.length)].id}; },
  build:function(e,w){ var K=EVK.sick, wk=evWorker(e), nm=wk?wk.name:'?', doc=w?K.docW:K.doc;
   return {title:T2('Заболел рабочий','A worker is ill'),
    text:T2('Слёг с кашлем: '+nm+'. Работать '+(wk&&wk.home?'у вас дома':'у станка')+' не может.','Down with a cough: '+nm+'. Cannot work '+(wk&&wk.home?'at your home':'the machine')+'.'),
    opts:[
     {t:T2('Позвать врача','Call the doctor'),d:T2('−'+fmt(doc)+'. Рабочий здоров сразу.','−'+fmt(doc)+'. Back at work at once.'),cost:doc,go:function(){ S.money-=doc; if(wk)wk.sick=0; return T2('Болезнь прошла после визита врача: '+nm+'.','Recovered after the doctor’s visit: '+nm+'.'); }},
     {t:T2('Бульон и покой','Broth and rest'),d:T2('−'+fmt(K.broth)+'. Болеет '+K.brothDays+' дня.','−'+fmt(K.broth)+'. Ill for '+K.brothDays+' days.'),cost:K.broth,go:function(){ S.money-=K.broth; if(wk)wk.sick=S.day+K.brothDays; return T2('Отлёживается '+K.brothDays+' дня: '+nm+'.','Resting for '+K.brothDays+' days: '+nm+'.'); }},
     {t:T2('Ничего не делать','Do nothing'),d:wk&&wk.home?T2('Болеет '+K.days+' дней, дома работа стоит.','Ill for '+K.days+' days, work at home stops.'):T2('Болеет '+K.days+' дней, зарплата идёт.','Ill for '+K.days+' days, wages still paid.'),cost:0,go:function(){ if(wk)wk.sick=S.day+K.days; return T2('Болеет '+K.days+' дней: '+nm+'.','Ill for '+K.days+' days: '+nm+'.'); }}]}; }},
 insp:{ok:function(){ return machN()>=2&&S.day>=14; },init:function(){ return {}; },
  build:function(e,w){ var K=EVK.insp, sh=K.show[w?1:0];
   return {title:T2('Инспектор','The inspector'),
    text:T2('На фабрику приехал инспектор: «Условия труда, проводка, пожарная безопасность. Посмотрим».','An inspector has come to the mill: “Working conditions, wiring, fire safety. Let us see.”'),
    opts:[
     {t:T2('Принять штраф','Accept the fine'),d:T2('−'+fmt(K.fine)+', без разговоров.','−'+fmt(K.fine)+', no fuss.'),cost:K.fine,go:function(){ S.money-=K.fine; return T2('Вы заплатили штраф '+fmt(K.fine)+'.','You paid a fine of '+fmt(K.fine)+'.'); }},
     {t:T2('Сунуть взятку','Offer a bribe'),d:T2('−'+fmt(K.bribe)+', шанс '+Math.round(K.bribeOk*100)+'%. Не взял: штраф '+fmt(K.bribeFine)+'.','−'+fmt(K.bribe)+', '+Math.round(K.bribeOk*100)+'% chance. If refused: fine of '+fmt(K.bribeFine)+'.'),cost:K.bribe,go:function(){ S.money-=K.bribe; if(Math.random()<K.bribeOk)return T2('Инспектор взял конверт и ушёл довольный.','The inspector took the envelope and left content.'); S.money-=K.bribeFine; return T2('Инспектор отказался и выписал штраф '+fmt(K.bribeFine)+'.','The inspector refused and wrote a fine of '+fmt(K.bribeFine)+'.'); }},
     {t:w?T2('Показать фабрику','Show the mill'):T2('Показать бумаги','Show the papers'),d:T2('Шанс '+Math.round(sh*100)+'%: ничего не платите. Не вышло: штраф '+fmt(K.showFine)+'.',''+Math.round(sh*100)+'% chance: pay nothing. Fail: fine of '+fmt(K.showFine)+'.'),cost:0,go:function(){ if(Math.random()<sh)return T2('Инспектор остался доволен и ушёл без штрафа.','The inspector was satisfied and left without a fine.'); S.money-=K.showFine; return T2('Придирки инспектора обошлись в '+fmt(K.showFine)+'.','The inspector’s nitpicks cost '+fmt(K.showFine)+'.'); }}]}; }}
};
function calEventRoll(){
  var c=calS(); if(c.ev||S.day<EVK.from||S.day-(c.evLast===undefined?-99:c.evLast)<EVK.gap||Math.random()>=EVK.p)return;
  var ids=Object.keys(EVTS).filter(function(k){ return EVTS[k].ok(); }); if(!ids.length)return;
  var id=ids[Math.floor(Math.random()*ids.length)], e=EVTS[id].init(); e.id=id; e.d=S.day; c.ev=e;
  if(!SKIPPING)note(T2('На площади кто-то ждёт вас. Загляните туда или в дневник.','Someone is waiting on the square. Look in, or check the diary.'));
}
function evForce(id){ var c=calS(), e=EVTS[id].init(); e.id=id; e.d=S.day; c.ev=e; }
function evBuild(w){ var c=calS(); return c.ev&&EVTS[c.ev.id]?EVTS[c.ev.id].build(c.ev,w):null; }
function evPick(i,w){
  var c=calS(), b=evBuild(w); if(!b||!b.opts[i]||S.money<b.opts[i].cost)return;
  var r=b.opts[i].go(); c.ev=null; c.evLast=S.day;
  if(!w&&c.rep.length)c.rep[c.rep.length-1].ev.push(r);
  note(r); save();
}
function evHtml(b,w){
  var h=''; b.opts.forEach(function(o,i){ h+=(w?'<div class="item"><div class="t"><b>'+o.t+'</b><div class="tag">'+o.d+'</div></div><button class="btn'+(i===0?' pri':'')+'" data-act="evpick" data-i="'+i+'" data-dis="evopt:'+i+(w?'w':'d')+'">'+T2('Выбрать','Choose')+'</button></div>':'<button class="bkopt" data-act="evpick" data-i="'+i+'" data-dis="evopt:'+i+'d">✎ <u>'+o.t+'</u> <span>'+o.d+'</span></button>'); });
  return h;
}
function dEvent(){
  var b=evBuild(true); if(!b)return '<div class="dhead"><h2>'+T2('Событие','Event')+'</h2><button class="btn" data-act="close">'+T2('Закрыть','Close')+'</button></div>';
  return '<div class="dhead"><h2>'+b.title+'</h2><button class="btn" data-act="close">'+T2('Позже','Later')+'</button></div><p>'+b.text+'</p><div class="list">'+evHtml(b,true)+'</div><p class="dim">'+T2('Можно ответить позже в дневнике, но условия там хуже.','You can answer later in the diary, but the terms there are worse.')+'</p>';
}
function evDisabled(b2){ var w=b2.slice(-1)==='w', i=+b2.slice(0,-1), bb=evBuild(w); return !bb||!bb.opts[i]||S.money<bb.opts[i].cost; }
function drawDiaryStand(t){
  var px=10*T, py=5*T+2, c=S.cal;
  R(px+3,py+13,2,5,C.woodD); R(px+11,py+13,2,5,C.woodD); R(px+2,py+10,12,4,C.wood); R(px+2,py+10,12,1,C.woodL);
  R(px+2,py+3,12,8,'#e8dcc0'); R(px+2,py+3,12,1,'#f4ecd8'); R(px+8,py+3,1,8,'#b9a579'); R(px+1,py+2,1,9,'#6b4425'); R(px+14,py+2,1,9,'#6b4425');
  for(var k=0;k<3;k++){ R(px+3,py+5+k*2,4,1,'#9a8a66'); R(px+10,py+5+k*2,3,1,'#9a8a66'); }
  R(px+10,py+10,2,5,'#8d2a1f');
  if(c&&c.ev&&Math.floor(t*2)%2===0){ R(px+6,py-6,4,7,C.brass); R(px+6,py+3,4,2,C.brass); }
}
