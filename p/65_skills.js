/* ---------- skill points and tree ---------- */
var SKTREE=[
 {id:'m',n:['Мастер','Craftsman'],s:['Руки, мини-игры, качество','Hands, mini-games, quality'],nodes:[
  {id:'m1',c:1,e:'spinZ',v:0.10,n:['Ловкие пальцы','Nimble Fingers'],d:['Зелёная зона в прялке шире на 10%.','The green zone in spinning is 10% wider.'],z:['Зона прялки +10%','Spinning zone +10%']},
  {id:'m2',c:1,e:'weaveZ',v:0.10,n:['Твёрдая рука','Steady Hand'],d:['На станке больше времени на ответ: +10%.','More time to react at the loom: +10%.'],z:['Время на станке +10%','Loom reaction time +10%']},
  {id:'m3',c:2,e:'price',v:0.03,n:['Ровная нить','Even Thread'],d:['Пряжа и ткань продаются дороже на 3%. Складывается с другими бонусами цены.','Yarn and cloth sell for 3% more. Stacks with other price bonuses.'],z:['Цена пряжи и ткани +3%','Yarn and cloth price +3%']},
  {id:'m4',c:2,e:'series',v:1,n:['Серия','Streak'],d:['После трёх идеальных результатов подряд следующая партия даёт на 1 единицу больше.','After three perfect results in a row the next batch gives 1 extra unit.'],z:['3 идеальных подряд: +1 ед.','3 perfect in a row: +1 unit']},
  {id:'m5',c:3,e:'saveWool',v:0.10,n:['Бережливая нить','Thrifty Thread'],d:['С шансом 10% партия пряжи не тратит шерсть.','10% chance that a batch of yarn uses no wool.'],z:['10% шанс не тратить шерсть','10% chance of no wool used']},
  {id:'m6',c:3,e:'gold',v:1,n:['Золотые руки','Golden Hands'],d:['Раз в день первое прядение или ткачество засчитывается как идеальное.','Once a day your first spin or weave counts as perfect.'],z:['Раз в день идеал','Once a day: perfect']}]},
 {id:'h',n:['Хозяин','Proprietor'],s:['Деньги, торговля, соперник','Money, trade, rival'],nodes:[
  {id:'h1',c:1,e:'price',v:0.03,n:['Торговая жилка','Trader’s Knack'],d:['Цена продажи пряжи и ткани выше на 3%.','Yarn and cloth sell for 3% more.'],z:['Цена продажи +3%','Selling price +3%']},
  {id:'h2',c:1,e:'stock',v:40,n:['Запас','Stockroom'],d:['Склад вмещает на 40 больше.','The stockroom holds 40 more.'],z:['Склад +40','Storage +40']},
  {id:'h3',c:2,e:'wool',v:0.05,n:['Выгодные поставки','Good Suppliers'],d:['Шерсть у торговца дешевле на 5%.','Wool at the merchant is 5% cheaper.'],z:['Шерсть −5%','Wool −5%']},
  {id:'h4',c:2,e:'int',v:0.10,n:['Кредитная история','Credit Record'],d:['Процент по кредиту ниже на 10%.','Loan interest is 10% lower.'],z:['Ставка −10%','Interest −10%']},
  {id:'h5',c:3,e:'ord',v:0.10,n:['Доверие заказчиков','Customer Trust'],d:['Заказы деревни платят на 10% больше.','Village orders pay 10% more.'],z:['Заказы +10%','Orders +10%']},
  {id:'h6',c:3,e:'mono',v:1,n:['Монополист','Monopolist'],d:['Помехи Ричарда вдвое слабее и короче. После выкупа цены растут ещё на 5%.','Richard’s tricks are half as strong and shorter. After the buyout prices rise a further 5%.'],z:['Помехи Ричарда слабее','Richard’s tricks weaker']}]},
 {id:'k',n:['Хозяйство','Household'],s:['Энергия, еда, рабочие','Energy, food, workers'],nodes:[
  {id:'k1',c:1,e:'en',v:10,n:['Выносливость','Stamina'],d:['Максимум энергии +10.','Maximum energy +10.'],z:['Макс. энергия +10','Max energy +10']},
  {id:'k2',c:1,e:'food',v:0.05,n:['Домашняя кухня','Home Cooking'],d:['Еда даёт на 5% больше энергии, а блюда, приготовленные вами самим, сытнее: в дневной лимит сытости они считаются на 40% меньше.','Food gives 5% more energy, and dishes you cooked yourself are more filling: they count 40% less towards the daily fullness limit.'],z:['Еда +5%, своя еда считается на 40% меньше в сытости','Food +5%, your own cooking counts 40% less to fullness']},
  {id:'k3',c:2,e:'tire',v:0.15,n:['Бригадир','Foreman'],d:['Рабочие устают на 15% медленнее.','Workers tire 15% slower.'],z:['Устают на 15% медленнее','Tire 15% slower']},
  {id:'k4',c:2,e:'cand',v:1,n:['Наставник','Mentor'],d:['Кандидаты в найм приходят со скоростью выше на 1.','Job candidates arrive with 1 more speed.'],z:['Кандидаты быстрее на 1','Candidates 1 faster']},
  {id:'k5',c:3,e:'rest',v:10,n:['Тёплый дом','Warm Home'],d:['Утром энергия на 10 выше максимума, запас на первую половину дня.','You wake up with 10 energy above the maximum.'],z:['Утром +10 сверх максимума','+10 over max each morning']},
  {id:'k6',c:3,e:'crew',v:1,n:['Крепкая бригада','Sturdy Crew'],d:['Зарплата рабочих ниже на 10%, а работают они быстрее на 5%.','Wages are 10% lower and workers are 5% faster.'],z:['Зарплата −10%, скорость +5%','Wages −10%, speed +5%']}]}
];
var SKN={}; SKTREE.forEach(function(b){ b.nodes.forEach(function(n,i){ n.b=b.id; n.i=i; SKN[n.id]=n; }); });
var SKTAB='tree', SKSEL='m1';
function skState(){ if(!S.sk)S.sk={pts:0,got:{},ms:{},perf:0,streak:0,gd:-1,shear:0,loanPaid:0,rev100:0,src:{ms:0,ord:0,riv:0,crs:0}}; return S.sk; }
function skHas(id){ return !!(S.sk&&S.sk.got[id]); }
function skv(e){ var t=0; if(!S.sk)return 0; for(var id in S.sk.got){ var n=SKN[id]; if(n&&n.e===e)t+=n.v; } return t; }
function skSpent(){ var t=0; if(S.sk)for(var id in S.sk.got)t+=SKN[id].c; return t; }
function skFree(){ return skState().pts-skSpent(); }
var SKMAX={ms:10,ord:6,riv:4,crs:6};
function skAward(src,n,msg){
  if(SKIPPING)return; var k=skState(); if(k.src[src]+n>SKMAX[src])n=Math.max(0,SKMAX[src]-k.src[src]); if(n<=0)return;
  k.src[src]+=n; k.pts+=n; note('★ '+msg+' +'+n+' '+T2('очк.','pt')+'.'); say('★ '+msg+' +'+n+' '+T2('очко мастерства','skill point')); 
}
var SKMS=[
 {id:'y100',b:'m',t:['Спрясть 100 пряжи','Spin 100 yarn'],f:function(){return S.stat.lifeY>=100;},p:function(){return Math.min(100,S.stat.lifeY)+'/100';}},
 {id:'c100',b:'m',t:['Соткать 100 ткани','Weave 100 cloth'],f:function(){return S.stat.lifeC>=100;},p:function(){return Math.min(100,S.stat.lifeC)+'/100';}},
 {id:'perf10',b:'m',t:['10 идеальных результатов','10 perfect results'],f:function(){return skState().perf>=10;},p:function(){return Math.min(10,S.sk.perf)+'/10';}},
 {id:'shear',b:'m',t:['Идеальная стрижка у Марты','A flawless shearing at Marta’s'],f:function(){return skState().shear>0;},p:function(){return S.sk.shear?'✔':'—';}},
 {id:'m500',b:'h',t:['Накопить £500','Save £500'],f:function(){return S.money>=500;},p:function(){return fmt(Math.min(500,S.money))+'/£500';}},
 {id:'m5000',b:'h',t:['Накопить £5000','Save £5000'],f:function(){return S.money>=5000;},p:function(){return fmt(Math.min(5000,S.money))+'/£5000';}},
 {id:'loan',b:'h',t:['Выплатить кредит','Repay a loan'],f:function(){return skState().loanPaid>0;},p:function(){return S.sk.loanPaid?'✔':'—';}},
 {id:'rev100',b:'h',t:['Выручка за день выше £100','Daily revenue above £100'],f:function(){return skState().rev100>0;},p:function(){return S.sk.rev100?'✔':'—';}},
 {id:'w1',b:'k',t:['Нанять первого рабочего','Hire your first worker'],f:function(){return S.workers.length>=1;},p:function(){return Math.min(1,S.workers.length)+'/1';}},
 {id:'w5',b:'k',t:['5 рабочих одновременно','5 workers at once'],f:function(){return S.workers.length>=5;},p:function(){return Math.min(5,S.workers.length)+'/5';}}
];
var SKRV=[
 {id:'r1',pt:1,t:['Первый обгон Ричарда','First time ahead of Richard'],f:function(){return S.riv.hold>=1||S.riv.bought;}},
 {id:'r2',pt:1,t:['Удержать отрыв 10 дней','Stay ahead for 10 days'],f:function(){return S.riv.hold>=10||S.riv.bought;}},
 {id:'r3',pt:2,t:['Выкупить мануфактуру','Buy out the mill'],f:function(){return !!S.riv.bought;}}
];
function skTick(){
  var k=skState(); if(!S.stat)return;
  SKMS.forEach(function(m){ if(!k.ms[m.id]&&m.f()){ k.ms[m.id]=1; skAward('ms',1,T2('Мастерство: ','Mastery: ')+L2(m.t)); } });
  SKRV.forEach(function(m){ if(!k.ms[m.id]&&m.f()){ k.ms[m.id]=1; skAward('riv',m.pt,T2('Соперник: ','Rival: ')+L2(m.t)); } });
}
function skDay(revT){ if(SKIPPING)return; var k=skState(); if(revT>=100)k.rev100=1; }
/* mini-game helpers */
function skGold(){ var k=skState(); if(skHas('m6')&&k.gd!==S.day){ k.gd=S.day; return true; } return false; }
function skResult(perfect){ var k=skState(); if(perfect){ k.perf++; k.streak++; } else k.streak=0; if(skHas('m4')&&k.streak>=3){ k.streak=0; note('★ '+T2('Серия: +1 единица.','Streak: +1 unit.')); return 1; } return 0; }
/* UI */
function skNodeState(n){ if(skHas(n.id))return 'got'; var prev=n.i===0||skHas(SKTREE.filter(function(b){return b.id===n.b;})[0].nodes[n.i-1].id); return prev&&skFree()>=n.c?'av':(prev?'need':'lock'); }
function dSkills(){
  var k=skState(), free=skFree(), tot=k.src.ms+k.src.ord+k.src.riv+k.src.crs, h='';
  h+='<div class="dhead"><h2>'+T2('Навыки','Skills')+'</h2><button class="btn" data-act="close">'+T2('Закрыть (K)','Close (K)')+'</button></div>';
  h+='<div class="skpts"><span>'+T2('Свободно очков: ','Free points: ')+'<b class="mono">'+free+'</b></span><span class="dim">'+T2('Получено ','Earned ')+tot+' / '+(SKMAX.ms+SKMAX.ord+SKMAX.riv+SKMAX.crs)+'</span></div>';
  h+='<div class="row">'+[['tree',['Дерево','Tree']],['ms',['Мастерство','Mastery']]].concat(SKEXTRA?SKEXTRA():[]).map(function(t){ return '<button class="btn'+(SKTAB===t[0]?' on':'')+'" data-act="sktab" data-v="'+t[0]+'">'+L2(t[1])+'</button>'; }).join('')+'</div>';
  if(SKTAB==='tree'){
    h+='<div class="skcols">';
    SKTREE.forEach(function(b){
      var got=b.nodes.filter(function(n){return skHas(n.id);}).reduce(function(a,n){return a+n.c;},0);
      h+='<div class="skcol"><h3>'+L2(b.n)+' <span class="mono dim">'+got+'/12</span></h3><div class="sub">'+L2(b.s)+'</div>';
      b.nodes.forEach(function(n){ var st=skNodeState(n);
        h+='<button class="sknode '+st+(SKSEL===n.id?' sel':'')+'" data-act="sknode" data-k="'+n.id+'"><span class="skic"><img src="'+ICO['sk_'+n.id]+'"></span><span class="nm">'+L2(n.n)+'<small>'+L2(n.z)+'</small></span><span class="skcost">'+n.c+'</span></button>'; });
      h+='</div>'; });
    h+='</div>';
    var n=SKN[SKSEL], st=skNodeState(n), why=st==='got'?T2('Изучено','Learned'):st==='lock'?T2('Сначала изучите предыдущий узел','Learn the previous node first'):st==='need'?T2('Не хватает очков','Not enough points'):'';
    h+='<div class="skdet"><span class="skic big"><img src="'+ICO['sk_'+n.id]+'"></span><div class="t"><h3>'+L2(n.n)+' <span class="dim" style="font-size:14px">· '+L2(SKTREE.filter(function(b){return b.id===n.b;})[0].n)+T2(', узел ',', node ')+(n.i+1)+T2(' · цена ',' · cost ')+n.c+'</span></h3><div>'+L2(n.d)+'</div></div><button class="btn pri" data-act="skbuy" data-k="'+n.id+'"'+(st==='av'?'':' disabled')+'>'+(st==='got'?T2('Изучено','Learned'):T2('Изучить за ','Learn for ')+n.c)+'</button></div>';
    if(why&&st!=='got')h+='<p class="dim">'+why+'</p>';
  } else if(SKTAB==='ms'){
    var grp=[['m',['Мастер','Craftsman']],['h',['Хозяин','Proprietor']],['k',['Хозяйство','Household']]];
    h+='<div class="skms">';
    grp.forEach(function(g){ h+='<div class="card"><h3>'+L2(g[1])+' <span class="dim" style="font-size:13px">+1 '+T2('очко за каждую','point each')+'</span></h3>'+SKMS.filter(function(m){return m.b===g[0];}).map(function(m){ var d=!!k.ms[m.id]; return '<div class="row2"><span class="'+(d?'ok':'')+'">'+(d?'✔ ':'○ ')+L2(m.t)+'</span><span class="mono dim">'+m.p()+'</span></div>'; }).join('')+'</div>'; });
    h+='<div class="card"><h3>'+T2('Соперник','Rival')+'</h3>'+SKRV.map(function(m){ var d=!!k.ms[m.id]; return '<div class="row2"><span class="'+(d?'ok':'')+'">'+(d?'✔ ':'○ ')+L2(m.t)+'</span><span class="mono dim">'+m.pt+' '+T2('очк.','pt')+'</span></div>'; }).join('')+'</div></div>';
  } else if(SKEXTRA&&SKBODY){ h+=SKBODY(SKTAB); }
  h+='<div class="sksrc"><div>'+T2('Мастерство','Mastery')+' <b class="mono">'+k.src.ms+'/'+SKMAX.ms+'</b></div><div>'+T2('Заказы','Orders')+' <b class="mono">'+k.src.ord+'/'+SKMAX.ord+'</b></div><div>'+T2('Соперник','Rival')+' <b class="mono">'+k.src.riv+'/'+SKMAX.riv+'</b></div><div>'+T2('Курсы','Courses')+' <b class="mono">'+k.src.crs+'/'+SKMAX.crs+'</b></div></div>';
  return h;
}
var SKEXTRA=null, SKBODY=null;
function skBuy(id){
  var n=SKN[id]; if(!n||skNodeState(n)!=='av')return;
  S.sk.got[id]=1; note('★ '+T2('Изучено: ','Learned: ')+L2(n.n)+'.'); save(); renderDlg();
}
