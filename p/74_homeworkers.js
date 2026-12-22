/* ---------- home workers (putting-out), era wool price, tax & upkeep ---------- */
var HWK={spinT:12,weaveT:18,payY:0.4,payC:1.0};
var HWON={spin:0,weave:0};
function hwAt(k){ for(var i=0;i<S.workers.length;i++){ var w=S.workers[i]; if(w.home===k&&!(w.sick>S.day))return w; } return null; }
function hwHired(k){ return S.workers.some(function(w){return w.home===k;}); }
function hwFree(){ return !hwHired('spin')?'spin':!hwHired('weave')?'weave':''; }
function hwSpinK(){ return (homeHas('frame')?1.4:1)*(homeHas('mule')?1.25:1); }
function hwWeaveK(){ return (homeHas('shuttle')?1.25:1)*(homeHas('power')?1.25:1); }
function hwPay(x){ S.money-=x; S.ds.exp.wages=(S.ds.exp.wages||0)+x; S.ds.hwPay=(S.ds.hwPay||0)+x; }
function hwTick(dt){
  HWON.spin=0; HWON.weave=0; if(!dt||nightLock())return;
  var s=hwAt('spin'), nd=needOf('spinner');
  if(s&&!(M&&M.type==='spin')&&S.wool>=nd&&S.stock.yarn<stockCap()){ HWON.spin=1;
    S.hwS=(S.hwS||0)+dt*s.speed*hwSpinK();
    while(S.hwS>=HWK.spinT&&S.wool>=nd&&S.stock.yarn<stockCap()){ S.hwS-=HWK.spinT; S.wool-=nd; S.stock.yarn++; macMade(s,'yarn',1); hwPay(HWK.payY); if(homeHas('mule')&&Math.random()<1/3){ fineS().yarn++; fineClamp(); } } }
  var w=hwAt('weave'), nl=needOf('loom');
  if(w&&S.rep.loom&&!(M&&M.type==='weave')&&S.stock.yarn>=nl&&S.stock.cloth<stockCap()){ HWON.weave=1;
    S.hwW=(S.hwW||0)+dt*w.speed*hwWeaveK();
    while(S.hwW>=HWK.weaveT&&S.stock.yarn>=nl&&S.stock.cloth<stockCap()){ S.hwW-=HWK.weaveT; fineClamp(); var fu=Math.min(fineS().yarn,nl); fineS().yarn-=fu; if(fu>=nl)fineS().cloth++; S.stock.yarn-=nl; S.stock.cloth++; macMade(w,'cloth',1); hwPay(HWK.payC); } }
}
function hwState(k){ var w=hwAt(k); if(!w)return hwHired(k)?T2('болеет','is ill'):'';
  if(nightLock())return T2('отдыхает: поздно','resting: it is late');
  if(k==='spin'){ if(S.wool<needOf('spinner'))return T2('ждёт шерсть: принесите её в дом','waiting for wool: bring some home'); if(S.stock.yarn>=stockCap())return T2('некуда класть пряжу','no room for yarn'); return T2('прядёт','spinning'); }
  if(!S.rep.loom)return T2('станок сломан','the loom is broken'); if(S.stock.yarn<needOf('loom'))return T2('ждёт пряжу','waiting for yarn'); if(S.stock.cloth>=stockCap())return T2('некуда класть ткань','no room for cloth'); return T2('ткёт','weaving'); }
function hwDraw(dr){
  ['spin','weave'].forEach(function(k){ var w=hwAt(k); if(!w)return; var fx=k==='spin'?2*T+11:5*T+12, fy=k==='spin'?4*T+13:7*T+13, d=k==='spin'?2:3, wk=HWON[k];
    dr.push({y:(k==='spin'?5:8)*T+1,f:function(){ var bob=wk&&(Math.floor(performance.now()/300)%2)?1:0; drawChar(palFor(w.id),d,0,fx,fy+bob); }}); });
}
/* wool gets dearer as the mills multiply */
var WOOLERA=[1,1,1,1.05,1.15,1.25,1.35,1.5,1.5];
function woolEraN(){ var n=0; if(typeof INV!=='undefined')INV.forEach(function(v){ if(S.day>=v.rel)n++; }); return n; }
function woolEraK(){ return WOOLERA[Math.min(WOOLERA.length-1,woolEraN())]; }
/* upkeep of machines */
var UPK={wframe:0.2,sloom:0.2,mule:0.5,pwloom:1,jqloom:2,bleach:1,steam:2};
function upkeepDay(){ var u=0, f=function(c){ var k=defKey(c); if(UPK[k])u+=UPK[k]; }; forCells(f); withOther(function(){ forCells(f); }); return u; }
/* income tax (Pitt, 1799): 10% of weekly profit above £60 */
var TAX={rate:0.10,free:60,day:210,rumor:196};
function taxOn(){ return S.day>=TAX.day; }
function taxDay(){ var c=calS(); if(!c.newRum)c.newRum=[]; if(!c.rum)c.rum=[];
  if(S.day===TAX.rumor&&!S.taxR){ S.taxR=1; var t=['В парламенте спорят о новом налоге: война с Францией стоит дорого, и министры хотят брать долю с доходов фабрикантов и купцов.','Parliament is arguing over a new tax: the war with France is costly, and the ministers want a share of what mill owners and merchants earn.']; c.rum.push({d:S.day,t:t}); c.newRum.push(t); c.sig=1; note('☞ '+L2(t)); }
  if(S.day>=TAX.day&&!S.taxIn){ S.taxIn=1; S.taxAcc=0; var t2=['Парламент ввёл подоходный налог. Каждую неделю казна берёт 10% вашей прибыли сверх £60. Платят все, у кого есть доход, от лавочника до фабриканта.','Parliament has passed an income tax. Every week the Treasury takes 10% of your profit above £60. Everyone with an income pays, from shopkeeper to mill owner.']; c.rum.push({d:S.day,t:t2}); c.newRum.push(t2); c.sig=1; note('★ '+L2(t2)); S.taxPop=1; } }
function dTax(){ return '<div class="dhead"><h2>'+T2('Подоходный налог','Income tax')+'</h2><button class="btn pri" data-act="close">'+T2('Понятно','Got it')+'</button></div><section class="card"><h3>'+mi('news')+T2('«Вестник»: экстренный выпуск','The Herald: special edition')+'</h3><p>'+T2('Война с Наполеоном опустошила казну. Парламент принял закон о подоходном налоге.','The war with Napoleon has emptied the Treasury. Parliament has passed an income tax act.')+'</p><p>'+T2('С этой недели каждое воскресенье сборщик берёт <b>10% прибыли за неделю сверх £60</b>. Если неделя была убыточной или прибыль меньше £60, платить ничего не нужно.','From this week, every Sunday the collector takes <b>10% of the week’s profit above £60</b>. If the week made a loss or less than £60, you owe nothing.')+'</p><p class="dim">'+T2('Налог виден в итогах дня и в дневнике.','You will see the tax in the day summary and in the diary.')+'</p></section>'; }
function taxWeek(net){ if(!taxOn())return 0; S.taxAcc=(S.taxAcc||0)+net; if(S.day%7!==6)return 0; var base=S.taxAcc-TAX.free; S.taxAcc=0; if(base<=0)return 0; var t=Math.round(base*TAX.rate*100)/100; return t; }

/* bank offers a loan when the buyers stop */
function loanBest(){ var b=-1; LOANS.forEach(function(l,i){ if(l.ok())b=i; }); return b; }
function loanOfferCheck(){ if(S.loan>0.005)return; if(S.loanOffD!=null&&S.day-S.loanOffD<7)return; var b=loanBest(); if(b<0)return; S.loanOffD=S.day; S.loanOff=b; S.loanPop=1; }
function dLoanOff(){ var l=LOANS[S.loanOff||0];
  return '<div class="dhead"><h2>'+T2('Банк предлагает кредит','The bank offers a loan')+'</h2><button class="btn" data-act="close">'+T2('Отказаться','Decline')+'</button></div><section class="card"><h3>'+mi('coins')+T2('Письмо из банка','A letter from the bank')+'</h3><p>'+T2('«Мы слышали, что ваши закупщики остались без шерсти. Банк готов помочь: ','“We hear your buyers have run out of wool. The bank is ready to help: ')+'<b>'+fmt(l.n)+'</b>'+T2(' под '+r1(l.r*(1-bonus('intD'))*(1-skv('int')))+'% в день, вернуть за '+l.days+' дней».',' at '+r1(l.r*(1-bonus('intD'))*(1-skv('int')))+'% a day, to be repaid within '+l.days+' days.”')+'</p><p class="dim">'+T2('Проценты: ','Interest: ')+fmt(l.n*l.r/100)+T2(' в день. Если не вернуть в срок, банк будет забирать 15% с каждой продажи.',' a day. If you miss the deadline, the bank takes 15% of every sale.')+'</p><div class="row"><button class="btn pri" data-act="loanoff">'+T2('Взять ','Take ')+fmt(l.n)+'</button></div></section>'; }
