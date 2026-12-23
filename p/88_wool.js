/* ЧЕРНОВИК 4: большой фабрике не хватает шерсти с рынка */
var WOOLK={market:1500, per:1500, farms:[
  {cost:1000, ag:null, n:['ферма Брауна','Brown’s farm']},
  {cost:4000, ag:null, n:['стада сэра Эшворта','Sir Ashworth’s flocks']},
  {cost:9000, ag:'man', n:['йоркширские овцеводы','the Yorkshire breeders']},
  {cost:15000, ag:'liv', n:['ирландская шерсть через Ливерпуль','Irish wool through Liverpool']}]};
function woS(){ var d=drS(); return d.wo||(d.wo={n:0,used:0,next:0}); }
function woLimit(){ return WOOLK.market+WOOLK.per*woS().n; }
function woNextOk(){ var f=WOOLK.farms[woS().n]; return !!f&&(!f.ag||!!mkS().ag[f.ag]); }
DRM.push({name:'wool',
  woolUsed:function(){ woS().used++; return 0; },
  woolStop:function(){ var w=woS(); if(w.used<woLimit())return ''; if(woNextOk()&&S.day>=w.next&&S.money>=WOOLK.farms[w.n].cost){ w.next=S.day+5; drAsk({m:'wool',id:'farm'+w.n}); } if(!w.told||w.told<S.day){ w.told=S.day+1; note(T2('Шерсть на рынке кончилась: сегодня больше не купить.','The wool market is sold out for today.')); } return 'stop'; },
  day:function(){ woS().used=0; },
  popup:function(){ var w=woS(), f=WOOLK.farms[w.n]; if(!f)return null; return {t:T2('Фабрике мало шерсти','The mill needs more wool'),x:T2('Рынок даёт вам не больше '+woLimit()+' шерсти в день, и станки стоят. Можно договориться напрямую: '+L2(f.n)+' даст ещё '+WOOLK.per+' в день.','The market sells you no more than '+woLimit()+' wool a day and the machines stand idle. You can deal directly: '+L2(f.n)+' will add '+WOOLK.per+' a day.'),o:[[T2('Заключить договор','Sign the deal'),f.cost,function(){ woS().n++; }],[T2('Пока обойдусь','Not now'),0,null]]}; },
  head:function(){ var f=WOOLK.farms[woS().n]; return '<p class="dim" style="margin:4px 0">'+T2('Шерсть для фабрики: сегодня взято ','Mill wool: taken today ')+Math.round(woS().used)+T2(' из ',' of ')+woLimit()+(f?' · '+T2('следующий договор: ','next deal: ')+L2(f.n)+' ('+fmt(f.cost)+(f.ag&&!mkS().ag[f.ag]?', '+T2('нужен агент: ','agent needed: ')+mkName(f.ag):'')+')':'')+'</p>'; }
});
