/* ---------- task chain ---------- */
function machCount(){ return machN(); }
var TASKS=[
 {k:'loom',t:'Починить ткацкий станок',d:'Купите доски и гвозди в строительном магазине и почините станок в доме: самому у ящика с инструментами или через мастера.',done:function(){return !!S.rep.loom;}},
 {k:'land',t:'Купить участок под фабрику',d:'Накопите £60: прядите и ткайте дома и продавайте товар торговцу на площади. Участок продают в конторе (здание с серой крышей справа от площади).',done:function(){return S.land>0;}},
 {k:'hall',t:'Построить здание фабрики',d:'Закажите постройку здания в конторе.',done:function(){return !!S.hall;}},
 {k:'bps',t:'Купить чертежи',d:function(){ function li(ok,n,p){ return '<div class="bpl">'+(ok?'✓ ':'○ ')+n+' · '+p+'</div>'; } return 'Чертежи продаёт контора. Без них станки на фабрике не поставить.'+li(S.bp.jenny,'Прялка «Дженни»','£45')+li(S.bp.wheel,'Водяное колесо','£70')+li(S.bp.loom,'Ткацкий станок','£90'); },done:function(){return !!(S.bp.jenny&&S.bp.wheel&&S.bp.loom);}},
 {k:'worker',t:'Нанять рабочего',d:'Рабочих нанимают на доске объявлений на площади.',done:function(){return S.workers.length>0;}},
 {k:'chain',t:'Собрать цепочку на фабрике',d:'Войдите в фабрику и соберите цепочку: закупщик, путь, прялка, путь, ткацкий станок, путь, док. Колесо и валы дадут энергию.',done:function(){ var s=0,l=0; forCells(function(c){ if(c.type==='spinner')s++; if(c.type==='loom')l++; }); return s>0&&l>0; }},
 {k:'grow',t:'Расти дальше',d:'Больше рабочих, реклама, склады. Продавайте товар небольшими партиями: цена падает с каждой проданной единицей.',done:function(){return false;}}
];
var TASKS2=[
 {k:'roof',t:'Починить крышу',d:'Пока она течёт, дождь портит часть пряжи и ткани за ночь.',done:function(){return !!S.rep.roof;}},
 {k:'floor',t:'Починить пол',d:'После ремонта лавка вместит на 30 единиц больше.',done:function(){return !!S.rep.floor;}},
 {k:'fence',t:'Починить забор на заднем дворе',d:'Починенный забор открывает задний двор для овец.',done:function(){return !!S.rep.fence;}},
 {k:'sheep',t:'Завести овец',d:T2('Овец покупают у торговца на площади. Раз в день их можно стричь во дворе мини-игрой.','Buy sheep from the merchant on the square. Once a day you can shear them in the yard with a mini-game.'),done:function(){return S.sheep>0;}}
];
function chainHtml(list){
  var cur=-1; list.forEach(function(q,i){ if(cur<0&&!q.done())cur=i; });
  var h='<div class="chain">';
  list.forEach(function(q,i){
    var st=q.done()?'done':(i===cur?'cur':'lock');
    h+='<div class="st '+st+'"><span class="dot">'+(st==='done'?'✓':'')+'</span><div class="tt">'+q.t+'</div>'+(st==='cur'?'<div class="dd">'+(typeof q.d==='function'?q.d():q.d)+'</div>':'')+'</div>';
  });
  return h+'</div>';
}
function dTasks(){
  return '<div class="dhead"><h2>Задачи</h2><button class="btn" data-act="close">Закрыть</button></div>'+
  '<section class="card"><h3>Путь к фабрике</h3>'+chainHtml(TASKS)+'</section>'+
  '<section class="card"><h3>Дом деда</h3>'+chainHtml(TASKS2)+'</section>'+
  '<section class="card"><h3>'+T2('Захват Британии','Conquering Britain')+'</h3>'+chainHtml(TASKS3)+'</section>';
}
function checkTasks(){
  var first=!S.tinit; S.tinit=1; if(!S.tdone)S.tdone={};
  TASKS.concat(TASKS2).concat(TASKS3).forEach(function(q){
    if(!S.tdone[q.k]&&q.done()){ S.tdone[q.k]=1; if(!first)note('Задача выполнена: '+q.t+'.'); }
  });
}

