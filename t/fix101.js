// надомники в отчёте, «Часть», просроченный кредит, автоотправка
const {chromium}=require('playwright'),path=require('path');(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve('fabrikant3.html'));await p.waitForTimeout(600);await p.evaluate(()=>document.querySelector('[data-act=newgame]').click());await p.waitForTimeout(300);
const r=await p.evaluate(()=>{const f=__fab,S=f.S,o={},r2=x=>Math.round(x*100)/100;
  // 1 зарплата надомников
  S.workers=[{id:1,name:'A',speed:1,stam:1,wage:24,energy:100,home:'spin'}];S.houseDone=1;S.rep={roof:1,loom:1,floor:1,fence:1};S.wool=20;S.money=500;S.dayT=100;for(let i=0;i<1000;i++)f.hwTick(0.1);const paid=500-S.money;f.endDay();o.hw=[r2(paid),r2(f.lastSum().ds.exp.wages)];
  // 2 «Часть»
  const A=()=>{f.ordS().act=[{id:9,who:Object.keys(f.ordS().trust)[0]||'anna',item:'cloth',n:4,pay:20,due:S.day+1,dur:3}];};
  A();S.stock.cloth=70;S.loan=0;let m=S.money;f.ordDeliver(9,true);o.partBig=[S.stock.cloth,r2(S.money-m)];
  A();S.stock.cloth=3;m=S.money;f.ordDeliver(9,true);o.partSmall=[S.stock.cloth,r2(S.money-m)];
  // 3 просроченный кредит: автопродажа
  S.day=50;S.workers=[];f.ordS().act=[];S.loan=100;S.loanT=0;S.loanDay=S.day-30;S.stock.cloth=10;S.stock.yarn=0;S.money=0;f.skipSell(true);o.loan=[r2(S.money),r2(100-S.loan),r2(S.money/(S.money+100-S.loan))];
  // 4 автоотправка
  S.loan=0;S.money=100000;const mk=f.mkS();mk.ag.man=1;mk.auto.man=1;mk.ag.liv=1;mk.auto.liv=1;mk.ship=[];mk.st={};S.ds.sold={yarn:0,cloth:0};S.stock.cloth=20000;for(let i=0;i<5;i++)f.skipSell(false);
  o.ship=['man','liv'].map(c=>[c,mk.ship.filter(s=>s.c===c).reduce((a,s)=>a+s.n,0),f.MKC[c].D.cloth*(f.MKC[c].days+1)]);o.left=S.stock.cloth;
  // неделя поставок: склад в городе не растёт, продажи идут каждый день
  const hist=[];for(let d=0;d<14;d++){S.stock.cloth=20000;f.skipSell(false);S.ds.mk=0;f.mkDay(S.ds);S.day++;hist.push([mk.last.man&&mk.last.man.sold,(mk.st.man||{}).cloth]);}o.hist=JSON.stringify(hist.slice(-6));
  return o;});
console.log(r,errs);await b.close();})();
