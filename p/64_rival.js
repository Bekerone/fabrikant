/* ---------- rival: Richard Graves ---------- */
var RIV={base0:5,baseK:0.9,chase0:1.22,chaseK:0.002,chaseMin:0.88,lag:0.3,buyK:18,buyDays:30,divK:0.3,monop:0.12,evP:0.18,evGap:6,evFrom:12};
function T2(ru,en){ return LANG==='en'?en:ru; }
function rivalOn(){ return !S.riv.bought; }
function rivalStage(){ var v=S.riv.rev; return v<60?1:v<200?2:3; }
function rivalWorkers(){ return Math.min(30,Math.round(2+S.riv.rev/12)); }
/* цена выкупа: по лучшей выручке за последние RIV.buyDays дней, чтобы её нельзя было сбить простоем */
function rivalPrice(){ return Math.max(100,Math.round((S.riv.rh||[]).reduce(function(a,b){ return Math.max(a,b); },S.riv.rev)*RIV.buyK/10)*10); }
function rivalAhead(){ return S.riv.pa>S.riv.rev||invHas('frame'); }
function monop(){ return (S.riv&&S.riv.bought?RIV.monop+(skHas('h6')?0.05:0):0)+skv('price'); }
function rivalWoolMul(){ return S.riv&&S.riv.wU>0&&!S.riv.bought?(skHas('h6')?1.04:1.08):1; }
function rivalAdMul(){ return S.riv&&S.riv.aU>0&&!S.riv.bought?(skHas('h6')?1.05:1.1):1; }
function rivalDay(revT){
  var r=S.riv;
  if(r.bought)return;
  r.ph.push(revT); if(r.ph.length>7)r.ph.shift();
  r.pa=r.ph.reduce(function(a,b){return a+b;},0)/r.ph.length;
  if(r.wU>0)r.wU--; if(r.aU>0)r.aU--;
  var d=S.day+1, base=RIV.base0+d*RIV.baseK, f=Math.max(RIV.chaseMin,RIV.chase0-d*RIV.chaseK), target=Math.max(base,Math.max(r.pa,revT)*f);
  if(r.pa>r.rev)r.hold=(r.hold||0)+1; else r.hold=0;
  target*=invRivMul(); r.rev+=(target-r.rev)*RIV.lag; if(r.rev<base*0.8)r.rev=base*0.8;
  r.rh=r.rh||[]; r.rh.push(Math.round(r.rev*10)/10); if(r.rh.length>RIV.buyDays)r.rh.shift();
}
function rivalEvent(){
  var r=S.riv; if(r.bought||S.day<RIV.evFrom||S.day-r.ev<RIV.evGap||Math.random()>RIV.evP)return;
  r.ev=S.day; var k=Math.floor(Math.random()*3);
  if(k===0){ r.wU=skHas('h6')?2:3; note(T2('Грейвс скупает шерсть оптом: у торговца на 8% дороже ещё три дня.','Graves is buying wool in bulk: 8% dearer at the merchant for three more days.')); }
  else if(k===1){ r.aU=skHas('h6')?2:3; note(T2('Грейвс занял целую полосу в газете: ваша реклама дороже на 10% три дня.','Graves has taken a whole page of the gazette: your ads cost 10% more for three days.')); }
  else if(S.cands.length){ var c=S.cands.splice(0,1)[0]; note(T2('Грейвс перекупил кандидата в найм: '+c.name+'. Как любезно с его стороны.','Graves poached a job candidate: '+c.name+'. How kind of him.')); }
}
var RL={
 intro:[['Ричард Грейвс. Слышал, вы тоже ткёте. Как мило, что в деревне ещё занимаются рукоделием.','Richard Graves. I hear you weave too. How charming that the village still goes in for handicrafts.']],
 behind:[['Я только что открыл ещё один цех. Не волнуйтесь, у вас тоже скоро получится… что-нибудь.','I have just opened another workshop. Do not worry, you will manage something soon... something.'],
         ['Вы продаёте пряжу? Прелестно. Я как раз закрыл крупный заказ на ткань. Но вы продолжайте.','You sell yarn? Delightful. I have just closed a large cloth order. But do carry on.'],
         ['Говорят, вы работаете сами, своими руками. Как это… трогательно.','They say you work with your own hands. How... touching.']],
 close:[['Любопытно. Вы всё-таки умеете считать. Я почти удивлён.','Curious. So you can count after all. I am almost surprised.'],
        ['Я слышал о ваших успехах. Не торопитесь: с высоты легко упасть.','I have heard of your progress. Do not hurry: it is easy to fall from a height.'],
        ['Вы дышите мне в спину. Приятно, когда за тобой кто-то бежит.','You are breathing down my neck. It is pleasant to be chased.']],
 ahead:[['Поздравляю. Я бы сказал, что это везение, но у нас обоих хорошие манеры.','Congratulations. I would call it luck, but we both have good manners.'],
        ['В «Вестнике» ваше имя выше моего. Я, разумеется, рад. Совершенно искренне. Почти.','Your name is above mine in the Gazette. I am, of course, delighted. Quite sincerely. Almost.'],
        ['Неплохо для самоучки. Мне просто интересно, как долго вы продержитесь.','Not bad for a self-taught man. I am merely curious how long you will last.']],
 ask:['Продать вам фабрику? Вы это серьёзно? …Ну, давайте поговорим о цене.','Sell you my mill? You cannot be serious. ...Very well, let us talk about the price.'],
 no:['Мою фабрику? Вернитесь, когда обгоните меня в «Вестнике». Хотя бы раз.','My mill? Come back when you have overtaken me in the Gazette. Just once.'],
 sold:['Что ж, теперь вы владелец всего. Надеюсь, вам тоже будет не скучно.','Well, you own it all now. I hope you will not be bored either.']
};
function rivalLine(){
  var r=S.riv, g=r.met?(r.pa>=r.rev?RL.ahead:(r.pa>=r.rev*0.6?RL.close:RL.behind)):RL.intro;
  r.met=1; r.li=(r.li||0)+1; return L2(g[r.li%g.length]);
}
function openRival(){ NSEL='richard'; NMOOD='calm'; NLINE=rivalLine(); NLOG=''; openDlg('npc'); }
function rivalCard(){
  var r=S.riv, a=Math.round(r.pa), b=Math.round(r.rev), diff=b>0?Math.round((a/b-1)*100):0;
  var s=r.bought?T2('Фабрика Грейвса теперь ваша.','The Graves mill is now yours.'):(a>b?T2('Вы впереди на ','You lead by ')+diff+'%':T2('Вы отстаёте на ','You trail by ')+(-diff)+'%');
  return '<section class="card"><h3>'+T2('Рейтинг мануфактур','Mill ranking')+'</h3>'+
   '<p class="dim">'+T2('Средняя выручка в день за последнюю неделю.','Average daily revenue over the last week.')+'</p>'+
   '<div class="sumrow"><span>'+T2('Вы','You')+'</span><b class="mono">'+fmt(r.pa)+' · '+S.workers.length+' '+T2('раб.','wkrs')+'</b></div>'+
   (r.bought?'':'<div class="sumrow"><span>'+T2('Ричард Грейвс','Richard Graves')+'</span><b class="mono">'+fmt(r.rev)+' · '+rivalWorkers()+' '+T2('раб.','wkrs')+'</b></div>')+
   '<p>'+s+'</p></section>';
}
function dRival(){
  var r=S.riv, p=rivalPrice(), ahead=rivalAhead(), why=r.bought?'':(!ahead?T2('Сначала обгоните его по обороту','Overtake him in revenue first'):S.money<p?T2('Нужно £','Need £')+fmt(p):'');
  return '<div class="npcrow npcdlg">'+portrait('richard',NMOOD,'portrait')+'<div class="npcmain">'+
  '<div class="dhead"><h2>'+npcName('richard')+' <small class="dim">· '+L2(NPCI.richard.r)+'</small></h2><button class="btn" data-act="close">'+T2('Закрыть','Close')+'</button></div>'+
  '<p class="relrow dim">'+T2('Оборот в день: вы ','Daily revenue: you ')+fmt(r.pa)+T2(', он ',', him ')+fmt(r.rev)+'</p>'+
  '<div class="speech">«'+NLINE+'»</div>'+
  '<div class="row" style="margin:8px 0 6px"><button class="btn pri" data-act="rtalk">'+T2('Поговорить','Talk')+'</button>'+
  (r.bought?'':'<button class="btn" data-act="rbuy"'+(why?' disabled':'')+'>'+T2('Предложить выкуп','Offer to buy him out')+' ('+fmt(p)+')</button>')+'</div>'+
  (why&&!r.bought?'<p class="dim">'+why+'</p>':'')+'</div></div>';
}
function rivalBuy(){
  var r=S.riv, p=rivalPrice(); if(r.bought||!rivalAhead()||S.money<p)return;
  S.money-=p; r.bought=1; r.div=0; NPCS=NPCS.filter(function(n){return n.key!=='richard';});
  NLINE=L2(RL.sold); NMOOD='happy'; note(T2('Вы выкупили мануфактуру Грейвса. Цены на ткань и пряжу в деревне выросли, а его цех теперь ваш: войдите в здание и ставьте там свои станки.','You bought out the Graves mill. Cloth and yarn prices in the village went up, and his workshop is yours now: go inside and set up your own machines.')); save(); renderDlg();
}
function rivalNear(){ return null; }
function drawRivalFactory(dr,t){
  var bx=15*T, by=24*T, st=rivalStage(), own=S.riv.bought;
  dr.push({y:28*T,f:function(){
    if(RFIMG.complete)ctx.drawImage(RFIMG,bx,by);
    var sx=bx+103;
    if(!own||true){ for(var i=0;i<(own?1:(st>=3?4:3));i++){ var ph=(t*0.5+i*0.33)%1.0; R(Math.round(sx-2+ph*8+Math.sin(t+i)*2),Math.round(by-4-ph*22),Math.round(6+ph*4),Math.round(5+ph*3),'rgba(200,200,210,'+(0.75-ph*0.7).toFixed(2)+')'); } }
    if(st>=2&&!own){ R(bx+8,by+2,7,22,'#8a3e30'); R(bx+6,by,11,3,'#6a2e24'); }
    if(st>=3&&!own){ R(bx+50,by+4,1,12,C.woodD); R(bx+51,by+4,7,4,'#b5433a'); }
    R(bx+41,by+39,27,4,own?'#2f4a36':'#1e1e28'); R(bx+42,by+40,25,2,own?'#d9b24a':'#bf9646');
  }});
}
