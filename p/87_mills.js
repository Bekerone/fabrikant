/* ЧЕРНОВИК 3: выкупленную мануфактуру надо поднимать */
var MILLK={idle:50, steps:[
  {money:6000, cloth:0, inv:null, n:['Починить здание','Repair the building']},
  {money:10000, cloth:120, inv:'frame', n:['Поставить водяные рамы и завезти ткань на пуск','Fit water frames and bring cloth to start up']},
  {money:4000, cloth:0, inv:'mule', n:['Поставить мюль-машины и нанять управляющего','Fit mules and hire a manager']}]};
function miS(){ var d=drS(); return d.mi||(d.mi={}); }
function miLv(c){ return miS()[c]||0; }
function miWhy(c){ var s=MILLK.steps[miLv(c)]; if(!s)return 'x'; if(s.inv&&!invHas(s.inv))return T2('сначала изобретение: ','invention first: ')+L2(invDef(s.inv).n); if(S.stock.cloth<s.cloth)return T2('нужно ткани на фабрике: '+s.cloth+' (поставьте склад)','cloth needed at the mill: '+s.cloth+' (build a warehouse)'); if(S.money<s.money)return T2('не хватает денег','not enough money'); return ''; }
function invDef(id){ return INV.filter(function(v){ return v.id===id; })[0]; }
DRM.push({name:'mill',
  millK:function(c){ return miLv(c)/3; },
  mill:function(c){ var lv=miLv(c), s=MILLK.steps[lv], h='<p class="'+(lv<3?'bad':'good')+'" style="margin:2px 0">'+T2('Мануфактура поднята: ','Mill restored: ')+lv+T2(' из 3. ',' of 3. ')+(lv?'':T2('Пока она стоит и ест '+fmt(MILLK.idle)+' в день.','For now it stands idle and costs '+fmt(MILLK.idle)+' a day.'))+'</p>';
    if(s){ var why=miWhy(c); h+='<button class="btn"'+(why?' disabled':'')+' data-act="draft" data-k="mill" data-m="mill" data-c="'+c+'">'+L2(s.n)+' · '+fmt(s.money)+(s.cloth?' + '+s.cloth+' '+T2('ткани','cloth'):'')+'</button>'+(why?'<small class="dim"> '+why+'</small>':''); } return h; },
  act:function(d){ var c=d.c; if(!mkS().bought[c]||miWhy(c))return; var s=MILLK.steps[miLv(c)]; spend(s.money,'build'); S.stock.cloth-=s.cloth; fineClamp(); miS()[c]=miLv(c)+1; },
  idle:function(){ return MILLK.idle*Object.keys(mkS().bought).filter(function(c){ return mkS().bought[c]&&!miLv(c); }).length; }
});
