/* ---------- village orders, customer trust, courses ---------- */
var ORDC={sarah:'yarn',rose:'cloth',ella:'cloth',mary:'cloth',henry:'yarn',william:'cloth'};
var OVOL=[0,6,8,10,14,20], OPREM=[0,0.15,0.20,0.25,0.30,0.35];
var OWHY={sarah:['Для рукоделия','For her sewing'],rose:['На заказ','A commission'],ella:['На занавески для школы','Curtains for the school'],mary:['На скатерти для кафе','Tablecloths for the cafe'],henry:['Для мастерской','For the workshop'],william:['Для конторы','For the office']};
function ordS(){ if(!S.ord)S.ord={offers:[],act:[],trust:{},done:0,next:2,bigDay:-99,id:1,cool:{}}; return S.ord; }
function trustPts(k){ var t=ordS().trust; return t[k]===undefined?2:t[k]; }
function stars(k){ return Math.min(5,Math.floor(trustPts(k)/2)); }
function starTxt(k){ var s=stars(k); return '★'.repeat(s)+'☆'.repeat(5-s); }
function ordPay(k,item,n,big){ return Math.round(n*BASE_P[item]*(1+(big?0.5:OPREM[Math.max(1,stars(k))]))*(1+skv('ord'))*10)/10; }
function ordMake(k,big){
  var o=ordS(), item=ORDC[k], st=Math.max(1,stars(k)), n, due;
  if(big){ n=30; due=10; }
  else { var vol=item==='cloth'?Math.ceil(OVOL[st]*0.6):OVOL[st]; n=Math.max(2,Math.round(vol*(0.55+Math.random()*0.45))); due=item==='cloth'?4+Math.ceil(n/2):3+Math.ceil(n/3); }
  return {id:o.id++,who:k,item:item,n:n,pay:ordPay(k,item,n,big),dur:due,exp:S.day+4,big:!!big,ext:0};
}
function ordNewDay(){
  var o=ordS(); o.offers=o.offers.filter(function(f){return f.exp>=S.day;});
  Object.keys(o.cool).forEach(function(k){ if(S.day>=o.cool[k]){ delete o.cool[k]; o.trust[k]=2; } });
  if(S.day<2||S.day<o.next)return;
  var used={}; o.offers.concat(o.act).forEach(function(f){used[f.who]=1;});
  if(S.day-o.bigDay>=15&&!used.william&&trustPts('william')>=4&&!o.cool.william){ o.offers.push(ordMake('william',true)); o.bigDay=S.day; note(T2('Уильям предлагает крупный контракт. Загляните на доску объявлений.','William offers a large contract. Check the notice board.')); o.next=S.day+2; return; }
  if(o.offers.length>=2)return;
  var cand=Object.keys(ORDC).filter(function(k){ return !used[k]&&!o.cool[k]&&trustPts(k)>=2; });
  if(!cand.length)return;
  var k=cand[Math.floor(Math.random()*cand.length)]; o.offers.push(ordMake(k,false)); o.next=S.day+2+Math.floor(Math.random()*2);
  note(T2('На доске объявлений новый заказ: '+npcName(k)+'.','A new order on the notice board: '+npcName(k)+'.'));
}
function ordDay(){
  var o=ordS(), keep=[];
  o.act.forEach(function(f){
    if(S.day>=f.due){ ordFail(f); return; }
    if(f.due-S.day===1)note(T2('Заказ '+npcName(f.who)+': срок завтра.','Order for '+npcName(f.who)+': due tomorrow.'));
    keep.push(f); });
  o.act=keep;
}
function ordFail(f){
  var o=ordS(), t=trustPts(f.who)-2; o.trust[f.who]=Math.max(0,t); if(t<=0)o.cool[f.who]=S.day+4;
  var rv=(S.riv&&!S.riv.bought&&Math.random()<0.3)?T2(' Ричард перехватил заказ.',' Richard snatched it up.'):'';
  note(T2('Заказ провален: '+npcName(f.who)+'. Доверие упало.'+rv,'Order failed: '+npcName(f.who)+'. Trust dropped.'+rv));
}
function ordAccept(id){
  var o=ordS(); if(o.act.length>=3)return; var i=o.offers.findIndex(function(f){return f.id===id;}); if(i<0)return;
  var f=o.offers.splice(i,1)[0]; f.due=S.day+f.dur; o.act.push(f); note(T2('Принят заказ: '+npcName(f.who)+', '+f.n+' '+(f.item==='yarn'?'пряжи':'ткани')+' до дня '+(f.due+1)+'.','Order accepted: '+npcName(f.who)+', '+f.n+' '+f.item+' by day '+(f.due+1)+'.')); save(); renderDlg();
}
function ordFind(id){ return ordS().act.filter(function(f){return f.id===id;})[0]; }
function ordDeliver(id,part){
  var o=ordS(), f=ordFind(id); if(!f)return; var have=S.stock[f.item];
  if(part&&have>=f.n)part=false;
  if(!part){
    if(have<f.n)return; S.stock[f.item]-=f.n; S.money+=f.pay; S.ds.rev[f.item]+=f.pay; loanCut(f.pay);
    o.trust[f.who]=Math.min(10,trustPts(f.who)+1); o.done++; o.act=o.act.filter(function(x){return x!==f;});
    note(T2('Заказ выполнен: '+npcName(f.who)+', получено '+fmt(f.pay)+'.','Order done: '+npcName(f.who)+', received '+fmt(f.pay)+'.'));
    if(f.big)skAward('ord',1,T2('Крупный контракт','Large contract')); else if(o.done%4===0)skAward('ord',1,T2('Четыре заказа выполнено','Four orders completed'));
  } else {
    if(have<1||S.day<f.due-0&&false)return; var k=have, p=Math.round(k*f.pay/f.n*0.7*10)/10; S.stock[f.item]-=k; S.money+=p; S.ds.rev[f.item]+=p; loanCut(p); o.act=o.act.filter(function(x){return x!==f;});
    note(T2('Частичная сдача: '+npcName(f.who)+', '+k+' из '+f.n+', получено '+fmt(p)+'.','Partial delivery: '+npcName(f.who)+', '+k+' of '+f.n+', received '+fmt(p)+'.'));
  }
  save(); renderDlg();
}
function ordExt(id){ var f=ordFind(id); if(!f||f.ext)return; f.ext=1; f.due+=2; f.pay=Math.round(f.pay*0.85*10)/10; note(T2('Отсрочка на 2 дня: '+npcName(f.who)+', оплата −15%.','Extension of 2 days: '+npcName(f.who)+', pay −15%.')); save(); renderDlg(); }
function ordCard(){
  var o=ordS(), h='<section class="card"><h3>'+T2('Заказы деревни','Village orders')+'</h3><div class="list">';
  if(!o.act.length&&!o.offers.length)h+='<p class="dim">'+T2('Пока заказов нет. Заглядывайте каждый день.','No orders yet. Check back every day.')+'</p>';
  o.act.forEach(function(f){
    var left=f.due-S.day, nm=T2(f.item==='yarn'?'пряжи':'ткани',f.item);
    h+='<div class="item"><div class="t"><b>'+npcName(f.who)+'</b> '+(f.big?'<span class="tag">'+T2('крупный','large')+'</span>':'')+'<div class="tag">'+f.n+' '+nm+' · '+fmt(f.pay)+' · '+T2('осталось дней: ','days left: ')+(left+1)+' · '+T2('есть ','have ')+S.stock[f.item]+'</div></div>'+
    '<button class="btn pri" data-act="odel" data-id="'+f.id+'" data-dis="odel:'+f.id+'">'+T2('Сдать','Deliver')+'</button>'+
    '<button class="btn" data-act="opart" data-id="'+f.id+'" data-dis="opart:'+f.id+'">'+T2('Часть','Part')+'</button>'+
    '<button class="btn" data-act="oext" data-id="'+f.id+'" data-dis="oext:'+f.id+'">'+T2('+2 дня','+2 days')+'</button></div>'; });
  o.offers.forEach(function(f){
    var nm=T2(f.item==='yarn'?'пряжи':'ткани',f.item);
    h+='<div class="item"><div class="t"><b>'+npcName(f.who)+'</b> <span class="tag">'+starTxt(f.who)+'</span><div class="tag">'+L2(OWHY[f.who])+': '+f.n+' '+nm+' · '+fmt(f.pay)+' · '+T2('срок ','term ')+f.dur+T2(' дн.',' d')+'</div></div><button class="btn" data-act="oacc" data-id="'+f.id+'" data-dis="oacc:'+f.id+'">'+T2('Принять','Accept')+'</button></div>'; });
  return h+'</div><p class="dim">'+T2('Не более 3 активных заказов. Опоздали: доверие падает. Сдать можно здесь же.','At most 3 active orders. Late: trust drops. Deliver right here.')+'</p></section>';
}
/* courses */
var CRSP=[40,120,300,700,1500,3000], CRSD=[0,0,0.05,0.10,0.15];
var CRS=[
 {k:'sarah',t:['Подбор пряжи и уход за нитью','Choosing yarn and caring for thread'],l:['Нить любит ровное дыхание. Не дёргайте, и она сама ляжет, как надо.','Thread likes an even breath. Do not tug, and it will lie just right.']},
 {k:'edward',t:['Как устроен станок','How a loom works'],l:['Станок ничего не прощает, но и не обманывает. Поймёте ритм, и он вас слушается.','A loom forgives nothing, but it never cheats either. Learn the rhythm and it obeys.']},
 {k:'ella',t:['Счёт и учёт','Counting and accounts'],l:['Запишите всё: что купили, что продали. Цифры не врут, если их не забывать.','Write everything down: what you bought, what you sold. Numbers do not lie if you do not forget them.']},
 {k:'william',t:['Деловые бумаги и кредит','Business papers and credit'],l:['Контракт читают до подписи, а не после. И кредит берут под дело, а не под настроение.','A contract is read before signing, not after. And a loan is for business, not for a mood.']},
 {k:'mary',t:['Кухня и запасы','Kitchen and stores'],l:['Хорошая хозяйка знает, что у неё в кладовой. Берегите запас, и еды хватит на всех.','A good housekeeper knows what is in her larder. Mind your stores and there is food for all.']},
 {k:'james',t:['Здоровье и сон','Health and sleep'],l:['Силы возвращает сон, а не усердие. Ложитесь вовремя, и работать будете дольше.','Strength returns with sleep, not with zeal. Go to bed on time and you will work longer.']}
];
function crsS(){ if(!S.crs)S.crs={taken:{}}; return S.crs; }
function crsCount(){ return Object.keys(crsS().taken).length; }
function crsPrice(k){ var base=CRSP[Math.min(5,crsCount())]; return Math.round(base*(1-CRSD[Math.min(4,relLevel(k))])); }
function crsWhy(k){
  if(crsS().taken[k])return T2('Уже пройден','Already taken');
  if(relLevel(k)<1)return T2('Сначала познакомьтесь','Get to know them first');
  if(S.money<crsPrice(k))return T2('Нужно £','Need £')+fmt(crsPrice(k));
  if(S.en<15)return T2('Не хватает энергии (нужно 15)','Not enough energy (15 needed)');
  if(S.dayT+2*DAY/18>DAY-30)return T2('Слишком поздно: курс идёт 2 часа','Too late: the course takes 2 hours');
  return '';
}
function courseBtn(k){
  var c=CRS.filter(function(x){return x.k===k;})[0]; if(!c)return '';
  var why=crsWhy(k);
  return '<button class="btn" data-act="course" data-k="'+k+'" data-dis="course:'+k+'">'+(crsS().taken[k]?'✔ ':'')+T2('Курс: ','Course: ')+L2(c.t)+(crsS().taken[k]?'':' ('+fmt(crsPrice(k))+')')+'</button>';
}
function crsTake(k){
  if(crsWhy(k))return; var c=CRS.filter(function(x){return x.k===k;})[0], p=crsPrice(k);
  S.money-=p; spendEn(15,true); S.dayT=Math.min(DAY-5,S.dayT+2*DAY/18); crsS().taken[k]=1;
  NLINE=L2(c.l); NMOOD='happy'; NLOG='<p class="dim"><b>'+T2('Курс пройден: ','Course taken: ')+L2(c.t)+'</b> · −'+fmt(p)+'</p>';
  note(T2('Курс пройден: ','Course taken: ')+L2(c.t)+'.'); skAward('crs',1,T2('Курс: ','Course: ')+L2(c.t)); save(); renderDlg();
}
/* skills window tabs */
SKEXTRA=function(){ return [['ord',['Заказы','Orders']],['crs',['Курсы','Courses']]]; };
SKBODY=function(tab){
  var h='';
  if(tab==='ord'){
    h+='<div class="skms"><div class="card"><h3>'+T2('Доверие заказчиков','Customer trust')+'</h3>'+Object.keys(ORDC).map(function(k){ var cd=ordS().cool[k]; return '<div class="row2"><span>'+npcName(k)+'</span><span class="mono" style="color:var(--brass)">'+starTxt(k)+(cd?' <small class="dim">'+T2('пауза до дня ','paused until day ')+(cd+1)+'</small>':'')+'</span></div>'; }).join('')+'<p class="dim">'+T2('Звёзды растут с каждым выполненным заказом и падают при провале. Чем больше звёзд, тем крупнее и выгоднее заказы.','Stars rise with each completed order and drop on failure. More stars mean bigger, better-paying orders.')+'</p></div>'+
      '<div class="card"><h3>'+T2('Очки за заказы','Points from orders')+'</h3><p>'+T2('Выполнено заказов: ','Orders completed: ')+'<b class="mono">'+ordS().done+'</b></p><p class="dim">'+T2('Каждый 4-й заказ и каждый крупный контракт Уильяма дают очко (всего до 6). Заказы берите на доске объявлений на площади.','Every 4th order and every large contract from William gives a point (up to 6 in all). Take orders at the notice board on the square.')+'</p><p>'+T2('Сейчас активных: ','Active now: ')+'<b class="mono">'+ordS().act.length+'/3</b></p></div></div>';
  } else if(tab==='crs'){
    h+='<div class="skms">'+CRS.map(function(c){ var tk=crsS().taken[c.k], lv=relLevel(c.k); return '<div class="card"><h3>'+npcName(c.k)+(tk?' <span class="ok">✔</span>':'')+'</h3><p>'+L2(c.t)+'</p><p class="dim">'+(tk?T2('Пройден','Taken'):(lv<1?T2('Сначала познакомьтесь','Get to know them first'):T2('Цена сейчас: ','Price now: ')+fmt(crsPrice(c.k))+(CRSD[Math.min(4,lv)]?' (−'+Math.round(CRSD[Math.min(4,lv)]*100)+'%)':'')))+'</p></div>'; }).join('')+'</div><p class="dim">'+T2('Курс идёт у самого учителя: поговорите с ним. Занимает 2 часа и 15 энергии, каждый следующий курс дороже, а чем лучше вы знакомы, тем скидка больше (до 15%).','Take the course with the teacher in person: talk to them. It takes 2 hours and 15 energy, each next course costs more, and the better you know them the bigger the discount (up to 15%).')+'</p>';
  }
  return h;
};
