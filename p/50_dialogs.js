/* ---------- market, summary and guide dialogs ---------- */
function qtyRow(p){
  return '<div class="qty"><button class="btn" data-act="qty" data-p="'+p+'" data-d="-5">−5</button><button class="btn" data-act="qty" data-p="'+p+'" data-d="-1">−1</button>'+
    '<input class="qin" type="number" inputmode="numeric" min="0" step="1" data-qin="'+p+'" value="'+UIQ[p]+'" aria-label="'+T2('Количество','Amount')+'"><button class="btn" data-act="qty" data-p="'+p+'" data-d="1">+1</button><button class="btn" data-act="qty" data-p="'+p+'" data-d="5">+5</button>'+
    '<button class="btn" data-act="qty" data-p="'+p+'" data-d="max">Всё</button></div>';
}
function mi(k){ return '<img src="'+ICO[k]+'" style="width:28px;height:28px;image-rendering:pixelated;vertical-align:middle;margin-right:8px">'; }
function sellCard(p,title){
  return '<section class="card"><h3>'+mi(p)+title+'</h3><div class="row"><span class="mono" data-bind="stk:'+p+'"></span><span class="dim">на складе</span></div>'+
    '<p>Цена сейчас: <b class="mono" data-bind="pr:'+p+'"></b> за штуку</p>'+qtyRow(p)+
    '<p>Выручка: <b class="mono" data-bind="cost:'+p+'"></b></p>'+
    '<button class="btn pri" data-act="sell" data-p="'+p+'" data-dis="sell:'+p+'">Продать</button></section>';
}
function dMarket(){
  clampQ('wool'); clampQ('yarn'); clampQ('cloth');
  return '<div class="dhead"><h2>Торговец на площади</h2><button class="btn" data-act="close">Закрыть</button></div>'+(loanOverdue()?'<p class="bad">Кредит просрочен. Банк забирает 15% с каждой продажи в счёт долга, пока вы не вернёте его в конторе.</p>':'')+
  '<p class="dim">Выберите, сколько штук, и нажмите кнопку. Цена пряжи и ткани падает с каждой проданной единицей и со временем восстанавливается, поэтому выгоднее продавать понемногу. Газета в конторе поднимает цены.</p>'+
  '<div class="grid"><section class="card"><h3>'+mi('wool')+'Купить шерсть</h3><p>Цена сегодня: <b class="mono" data-bind="pr:wool"></b> за единицу</p>'+qtyRow('wool')+
  '<p>К оплате: <b class="mono" data-bind="cost:wool"></b></p><button class="btn pri" data-act="buy" data-dis="buy:wool">Купить</button></section>'+
  trinketCards()+sellCard('yarn','Продать пряжу')+sellCard('cloth','Продать ткань')+(S.rep.fence?sheepCard():'')+'</div>'+foodCards();
}
function sumRow(a,b,cls){ return '<div class="sumrow'+(cls?' '+cls:'')+'"><span>'+a+'</span><span class="mono">'+b+'</span></div>'; }
function dSummary(){
  var L=LASTSUM; if(!L)return '<div class="dhead"><h2>Итоги дня</h2><button class="btn" data-act="close">Закрыть</button></div>';
  var d=L.ds, h='<div class="dhead"><h2>Итоги дня '+L.day+'</h2><button class="btn pri" data-act="close">Продолжить</button></div>'+statsHtml(L)+'<div class="grid">';
  h+='<section class="card"><h3>Доходы</h3>'+sumRow('Пряжа, продано '+d.sold.yarn+' шт.',fmt(d.rev.yarn))+sumRow('Ткань, продано '+d.sold.cloth+' шт.',fmt(d.rev.cloth))+(d.mk?sumRow(T2('Продажи агентов в городах','Agents’ sales in the cities'),fmt(d.mk)):'')+(d.div?sumRow(T2('Доход с выкупленных фабрик','Income from mills you bought'),fmt(d.div)):'')+(d.casW?sumRow(T2('Выигрыши в клубе','Winnings at the club'),fmt(d.casW)):'')+sumRow('Всего',fmt(L.rev),'tot')+'</section>';
  h+='<section class="card"><h3>Расходы</h3>'+sumRow('Шерсть',fmt(d.exp.wool))+sumRow('Покупки и стройка',fmt(d.exp.build))+sumRow('Зарплата ('+L.workers+' чел.)',fmt(d.exp.wages))+sumRow('Проценты по долгу',fmt(d.exp.interest))+(d.exp.trade?sumRow(T2('Торговля и уголь','Trade and coal'),fmt(d.exp.trade)):'')+(d.exp.upk?sumRow(T2('Уход за машинами','Machine upkeep'),fmt(d.exp.upk)):'')+(d.exp.idle?sumRow(T2('Простой мануфактур','Idle mills'),fmt(d.exp.idle)):'')+(d.exp.tax?sumRow(T2('Подоходный налог','Income tax'),fmt(d.exp.tax)):'')+(d.exp.cas?sumRow(T2('Проигрыши в клубе','Losses at the club'),fmt(d.exp.cas)):'')+sumRow('Всего',fmt(L.exp),'tot')+'</section>';
  h+='<section class="card"><h3>Итог</h3>'+sumRow('Прибыль за день',(L.net>=0?'+':'')+fmt(L.net),L.net>=0?'good':'bad')+sumRow('В кассе',fmt(L.money))+(L.loan>0?sumRow('Долг',fmt(L.loan)):'')+
    sumRow('Произведено пряжи',String(d.made.yarn))+sumRow('Произведено ткани',String(d.made.cloth))+'</section>';
  var pr=L.prices||{wool:[L.wool,L.wool],yarn:[0,0],cloth:[0,0]};
  function prow(n,a){ var d=a[1]-a[0], tr=Math.abs(d)<0.005?'без изменений':(d>0?'вверх':'вниз'); return sumRow(n,fmt(a[0])+' → '+fmt(a[1])+' ('+tr+')'); }
  h+='<section class="card"><h3>Цены на завтра</h3>'+prow('Шерсть',pr.wool)+prow('Пряжа',pr.yarn)+prow('Ткань',pr.cloth)+(L.tomorrow?'<p>'+L.tomorrow+'</p>':'')+'<p class="dim">Рынок обновляется в конце дня. Рабочие отдохнули и вернули часть сил.</p></section>';
  return h+'</div>';
}

function dNews(){
  var h='<div class="dhead"><h2>Вестник</h2><button class="btn" data-act="close">Закрыть</button></div><section class="card"><h3>Последние новости</h3><div class="list">';
  S.log.forEach(function(l){ h+='<div class="item"><span class="tag">день '+(l.d+1)+'</span><span class="t">'+l.m+'</span></div>'; });
  return h+'</div></section>'+rivalCard();
}
function langRow(){ return '<div class="row"><button class="btn'+(LANG==='ru'?' on':'')+'" data-act="lang" data-v="ru">Русский</button><button class="btn'+(LANG==='en'?' on':'')+'" data-act="lang" data-v="en">English</button></div>'; }
function dTitle(){
  var hs=hasSave();
  return '<div class="ttl"><h1>Фабрикант 1800</h1><p class="dim">Постройте свою фабрику в Англии эпохи промышленной революции.</p>'+
  '<button class="btn pri" data-act="cont"'+(hs?'':' disabled')+'>Продолжить'+(hs?'<br><small>День '+(S.day+1)+' · '+fmt(S.money)+'</small>':'')+'</button>'+
  '<button class="btn" data-act="newgame">Новая игра</button>'+
  '<div class="langb"><span class="dim">Язык</span>'+langRow()+'</div>'+
  '<div class="row" style="justify-content:center;margin-top:6px"><button class="btn" data-act="import">Загрузить из файла</button></div><p class="dim">Игра сохраняется автоматически в этом браузере.</p></div>';
}
function dMenu(){
  return '<div class="dhead"><h2>Меню</h2><button class="btn" data-act="close">Закрыть</button></div><div class="grid">'+
  '<section class="card"><h3>Управление</h3><p>WASD или стрелки: ходьба. E или пробел: действие. R: повернуть постройку. Esc: закрыть окно.</p><p class="dim">На телефоне есть кнопки на экране. Ткань и пряжа делаются в доме, продаются торговцу на площади. Новый день начинается, когда вы ложитесь спать. В полночь вы засыпаете сами.</p></section>'+
  ctrlCard()+'<section class="card"><h3>Язык</h3>'+langRow()+'<button class="btn" data-act="title">В главное меню</button></section>'+
  saveCard()+'<section class="card"><h3>Справка</h3><button class="btn" data-act="guide">Справка по фабрике</button><button class="btn" data-act="fs">На весь экран</button><button class="btn" data-act="intro">Показать вступление</button></section>'+
  '<section class="card"><h3>Для проверки</h3>'+(TESTER?'<div class="row"><button class="btn" data-act="cheat">+£500</button><button class="btn" data-act="cheatres" data-k="wool">+50 шерсти</button><button class="btn" data-act="cheatres" data-k="yarn">+20 пряжи</button><button class="btn" data-act="cheatres" data-k="cloth">+20 ткани</button><button class="btn" data-act="unlock">Открыть всё</button><button class="btn" data-act="reset" id="resetBtn">Новая игра</button></div>':'<p class="dim">Введите пароль, чтобы открыть тестовые функции.</p><div class="row"><input id="tpass" type="password" autocomplete="off" style="font:inherit;padding:6px 8px;background:var(--panel2);color:var(--ink);border:1px solid var(--brass);border-radius:3px;min-width:0;flex:1" placeholder="Пароль"><button class="btn" data-act="tpass">Войти</button></div><div class="row"><button class="btn" data-act="reset" id="resetBtn">Новая игра</button></div>')+'</section></div>';
}
var GD={
  chain:{title:'Вся цепочка',cost:'',short:'Цепочка: закупщик, путь, прялка, путь, станок, путь, док.',
    txt:'Так выглядит рабочая фабрика. Закупщик покупает шерсть, путь везёт её в прялку, пряжа едет в ткацкий станок, ткань попадает в док и в вашу лавку. Колесо и валы снабжают станки энергией.',
    steps:['Поставьте закупщика, пути и станки в ряд.','Проведите вал от колеса к станкам.','Наймите рабочих на доске объявлений. Они сами встанут к станкам.']},
  belt:{title:'Путь',cost:'£2',short:'Путь: возит товар по стрелке. R поворачивает.',
    txt:'Вагонеточный путь возит шерсть, пряжу и ткань. Каждая клетка везёт один предмет и передаёт его дальше по стрелке.',
    steps:['Выберите «Путь» и нажимайте R, чтобы повернуть стрелку.','Проведите мышью или пальцем по полу, чтобы нарисовать дорожку.','Последняя стрелка должна смотреть на станок или док.']},
  shaft:{title:'Вал',cost:'£3',short:'Вал: передаёт энергию от колеса к станкам.',
    txt:'Вал передаёт энергию от водяного колеса. Станок работает, если стоит вплотную к колесу или к валу, подключённому к колесу.',
    steps:['Поставьте колесо у правой стены.','Продлите от него цепочку валов к станкам.','Подсвеченный вал значит, что энергия идёт.']},
  wheel:{title:'Водяное колесо',cost:'£50, нужен чертёж',short:'Колесо: даёт 10 единиц энергии.',
    txt:'Колесо крутится снаружи, на реке, а внутрь через правую стену идёт вал с шестернёй. Ставить его можно только у правой стены. Оно даёт 10 единиц энергии. Прялка берёт 3, ткацкий станок 4. Если энергии не хватает, станки замедляются.',
    steps:['Купите чертёж в конторе.','Поставьте колесо у правой стены и протяните от него валы к станкам.','Следите за строкой «Энергия» под экраном.']},
  spinner:{title:'Прялка',cost:'£30, нужен чертёж',short:'Прялка: 2 шерсти в 1 пряжу за 3 секунды.',
    txt:'Прялка превращает 2 шерсти в 1 пряжу за 3 секунды. Ей нужны энергия и рабочий. Шерсть приходит по пути, пряжа уходит по соседнему пути. Улучшения в конторе (до 3 уровней каждое) дают +25% скорости и +1 лишнюю пряжу на каждые 5 циклов за уровень. Золотые точки на станке показывают скорость, голубые выход.',
    steps:['Подведите путь с шерстью к прялке.','Поставьте вал рядом, чтобы дать энергию.','Отведите готовую пряжу путём, который не смотрит на прялку.']},
  loom:{title:'Ткацкий станок',cost:'£60, нужен чертёж',short:'Станок: 2 пряжи в 1 ткань за 4 секунды.',
    txt:'Станок превращает 2 пряжи в 1 ткань за 4 секунды. Подавайте пряжу путём, ткань уходит на соседний путь. Улучшения в конторе (до 3 уровней каждое) дают +25% скорости и +1 лишнюю ткань на каждые 5 циклов за уровень.',
    steps:['Подведите путь с пряжей.','Подключите станок к валу.','Ведите ткань путём в док.']},
  gate:{title:'Закупщик',cost:'£15',short:'Закупщик: сам покупает шерсть. Выбрать включает и выключает.',
    txt:'Закупщик раз в 1,5 секунды (после паровой машины раз в секунду) покупает шерсть по рыночной цене и кладёт её на соседний путь. Деньги берутся из кассы.',
    steps:['Поставьте закупщика рядом с началом пути.','Инструмент «Выбрать» и касание включают или выключают его.','Если касса пуста, он ждёт.']},
  dock:{title:'Док',cost:'£15',short:'Док: принимает товар с пути в вашу лавку.',
    txt:'Док забирает товар с пути и кладёт его в лавку. Продавать готовое вы будете у торговца на площади. Если лавка полна, док перестаёт принимать.',
    steps:['Последний путь цепочки должен смотреть на док.','Склады увеличивают вместимость лавки.']},
  wh:{title:'Склад',cost:'£40',short:'Склад: +80 к вместимости, хранит товар с пути до ручной продажи.',
    txt:'Каждый склад добавляет 80 к вместимости лавки по пряже и по ткани. Если направить конвейер прямо на склад, привезённый товар хранится там и не продаётся автопродажей: только вручную у торговца. Склад можно ставить и без путей.',
    steps:['Ставьте склады, когда лавка часто забита.','Продавайте товар понемногу, чтобы не ронять цену.']}
};
var GORDER=['chain','belt','shaft','wheel','spinner','loom','gate','dock','wh'];
function dGuide(){
  var g=GD[GSEL], h='<div class="dhead"><h2>Справка по фабрике</h2><button class="btn" data-act="close">Закрыть</button></div>';
  h+='<div class="gtabs">'+GORDER.map(function(k){return '<button class="btn'+(k===GSEL?' on':'')+'" data-act="gsel" data-k="'+k+'">'+GD[k].title+'</button>';}).join('')+'</div>';
  h+='<div class="gbody"><canvas id="gcv" width="128" height="48"></canvas><div class="gtext"><h3>'+g.title+(g.cost?' <span class="tag">'+g.cost+'</span>':'')+'</h3><p>'+g.txt+'</p><ol>'+g.steps.map(function(s){return '<li>'+s+'</li>';}).join('')+'</ol></div></div>';
  return h;
}

/* animated mini scenes: 8x3 tiles drawn with the real tile art */
function T3(type,x,y,dir){ return {type:type,x:x,y:y,dir:dir||1}; }
var GSC={
  chain:{tiles:[T3('shaft',2,0),T3('shaft',3,0),T3('shaft',4,0),T3('shaft',5,0),T3('shaft',6,0),T3('wheel',7,0),T3('gate',0,1),T3('belt',1,1),T3('spinner',2,1),T3('belt',3,1),T3('loom',4,1),T3('belt',5,1),T3('dock',6,1)],
    items:function(t){ var p=t%6, o=[]; if(p<1)o.push({x:1.1+p*0.8,y:1,t:'wool'}); if(p>=2&&p<3)o.push({x:3.1+(p-2)*0.8,y:1,t:'yarn'}); if(p>=4&&p<5)o.push({x:5.1+(p-4)*0.8,y:1,t:'cloth'});
      for(var k=0;k<3;k++){o.push({x:6-((t*1.5+k*1.4)%4),y:0,t:'e'});} return o; }},
  belt:{tiles:[T3('belt',1,1),T3('belt',2,1),T3('belt',3,1),T3('belt',4,1),T3('belt',5,1),T3('belt',6,1)],
    items:function(t){ var o=[]; for(var k=0;k<3;k++)o.push({x:1+((t*1.4+k*2)%6),y:1,t:'yarn'}); return o; }},
  shaft:{tiles:[T3('spinner',1,1),T3('shaft',2,1),T3('shaft',3,1),T3('shaft',4,1),T3('wheel',5,1)],
    items:function(t){ var o=[]; for(var k=0;k<4;k++)o.push({x:4-((t*1.6+k*1.1)%3),y:1,t:'e'}); return o; }},
  wheel:{tiles:[T3('loom',2,1),T3('shaft',3,1),T3('shaft',4,1),T3('wheel',5,1)],
    items:function(t){ var o=[]; for(var k=0;k<3;k++)o.push({x:4-((t*1.6+k*1.2)%2),y:1,t:'e'}); return o; }},
  spinner:{tiles:[T3('wheel',5,0),T3('shaft',4,0),T3('shaft',3,0),T3('gate',1,1),T3('belt',2,1),T3('spinner',3,1),T3('belt',4,1),T3('dock',5,1)],
    items:function(t){ var p=t%3, o=[]; if(p<1)o.push({x:2.1+p*0.8,y:1,t:'wool'}); if(p>=1.5&&p<2.5)o.push({x:4.1+(p-1.5)*0.8,y:1,t:'yarn'}); return o; }},
  loom:{tiles:[T3('wheel',5,0),T3('shaft',4,0),T3('shaft',3,0),T3('belt',2,1),T3('loom',3,1),T3('belt',4,1),T3('dock',5,1)],
    items:function(t){ var p=t%3.5, o=[]; if(p<1)o.push({x:2.1+p*0.8,y:1,t:'yarn'}); if(p>=2&&p<3)o.push({x:4.1+(p-2)*0.8,y:1,t:'cloth'}); return o; }},
  gate:{tiles:[T3('gate',1,1),T3('belt',2,1),T3('belt',3,1),T3('belt',4,1),T3('dock',5,1)],
    items:function(t){ var o=[]; for(var k=0;k<2;k++){var x=2+((t*1.4+k*1.5)%3.2); if(x<5)o.push({x:x,y:1,t:'wool'});} return o; }},
  dock:{tiles:[T3('belt',1,1),T3('belt',2,1),T3('belt',3,1),T3('dock',4,1)],
    items:function(t){ var o=[]; for(var k=0;k<2;k++){var x=1+((t*1.4+k*1.6)%3.2); if(x<4)o.push({x:x,y:1,t:'cloth'});} return o; }},
  wh:{tiles:[T3('wh',2,1),T3('wh',3,1),T3('wh',4,1)],items:function(){return [];}}
};
function drawGuide(now){
  var cv=document.getElementById('gcv'); if(!cv||!GSC[GSEL])return;
  var g=cv.getContext('2d'); g.imageSmoothingEnabled=false;
  var sc=GSC[GSEL], main=ctx, oldGrid=S.grid, x, y, mock=[[],[],[]];
  for(y=0;y<3;y++)for(x=0;x<8;x++)mock[y].push(null);
  sc.tiles.forEach(function(s){
    var c=mk(s.type,s.dir-0); if(c.type==='belt')c.dir=s.dir; if(isMachine(c)){c.state='работает';c.busy=true;c.prog=(now*0.9%1)*DEF[c.type].time;} if(c.live!==undefined)c.live=true; mock[s.y][s.x]=c;
  });
  S.grid=mock; ctx=g;
  g.fillStyle='#2a261e'; g.fillRect(0,0,128,48);
  for(y=0;y<3;y++)for(x=0;x<8;x++)drawFloor(x,y,x*T,y*T);
  forCells(function(c,gx,gy){ drawCell(c,gx,gy,gx*T,gy*T,now); });
  sc.items(now).forEach(function(it){
    var cx=Math.round(it.x*T), cy=Math.round(it.y*T+8);
    if(it.t==='e'){ R(cx-1,cy-1,3,3,'#ffe08a'); R(cx,cy,1,1,'#fff'); }
    else { R(cx-3,cy-3,6,6,C.ink); R(cx-2,cy-2,4,4,C[it.t]); }
  });
  ctx=main; S.grid=oldGrid;
}
