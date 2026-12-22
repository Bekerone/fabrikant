/* ЧЕРНОВИК 5: кризисы по главам */
var CRISK={war:{days:20,cost:1500}, ludd:{cost:2500}, fire:{cost:3000}, crash:{days:14,cost:4000}};
function crS(){ var d=drS(); return d.cr||(d.cr={done:{},war:0,crash:0}); }
function crGo(id){ crS().done[id]=1; drAsk({m:'crisis',id:id}); }
DRM.push({name:'crisis',
  daysAdd:function(c){ return S.day<crS().war&&(c==='man'||c==='liv')?3:0; },
  priceK:function(c){ return S.day<crS().crash&&c!=='vil'?0.7:1; },
  day:function(){ var k=crS(), m=mkS(), sh=mkNat().you, ags=Object.keys(m.ag).filter(function(c){ return m.ag[c]; }).length;
    if(!k.done.war&&ags>=1&&sh>=0.1)crGo('war');
    else if(!k.done.ludd&&sh>=0.2)crGo('ludd');
    else if(!k.done.fire&&sh>=0.33)crGo('fire');
    else if(!k.done.crash&&sh>=0.45)crGo('crash'); },
  popup:function(q){ var k=crS();
    if(q.id==='war')return {t:T2('Война с Францией: канал занят войсками','War with France: the army takes the canal'),x:T2('Баржи в Манчестер и Ливерпуль встанут в очередь на '+CRISK.war.days+' дней: дорога туда на 3 дня дольше.','Barges to Manchester and Liverpool wait their turn for '+CRISK.war.days+' days: the trip takes 3 days longer.'),o:[[T2('Нанять свои обозы','Hire your own wagons'),CRISK.war.cost,null],[T2('Ждать','Wait'),0,function(){ crS().war=S.day+CRISK.war.days; }]]};
    if(q.id==='ludd')return {t:T2('Луддиты','The Luddites'),x:T2('Ночью у ворот собираются люди с молотами. Они говорят, что ваши станки отняли у них хлеб.','Men with hammers gather at the gate at night. They say your machines took their bread.'),o:[[T2('Нанять охрану','Hire guards'),CRISK.ludd.cost,null],[T2('Понадеяться на замки: станки придётся чинить','Trust the locks: you will have to repair the machines'),0,function(){ calS().broken=1; }]]};
    if(q.id==='fire')return {t:T2('Пожар на складах','Fire at the warehouses'),x:T2('Горят склады ваших агентов. Можно поднять весь город на тушение, но это стоит денег.','Your agents’ warehouses are burning. You can raise the whole town to fight it, but it costs money.'),o:[[T2('Заплатить пожарным и возчикам','Pay the firemen and carters'),CRISK.fire.cost,null],[T2('Дать сгореть: пропадёт весь товар в городах и в пути','Let it burn: all goods in towns and in transit are lost'),0,function(){ var m=mkS(); m.st={}; m.ship=[]; }]]};
    return {t:T2('Банкирский дом лопнул','A banking house has failed'),x:T2('Купцы остались без денег и берут товар только по дешёвке.','The merchants are out of money and buy only cheap.'),o:[[T2('Дать им отсрочку из своих денег','Give them credit from your own purse'),CRISK.crash.cost,null],[T2('Продавать на треть дешевле '+CRISK.crash.days+' дней','Sell a third cheaper for '+CRISK.crash.days+' days'),0,function(){ crS().crash=S.day+CRISK.crash.days; }]]};
  },
  head:function(){ var k=crS(), a=[]; if(S.day<k.war)a.push(T2('канал занят ещё дней: ','canal busy for days: ')+(k.war-S.day)); if(S.day<k.crash)a.push(T2('дешёвый сбыт ещё дней: ','cheap sales for days: ')+(k.crash-S.day)); return a.length?'<p class="bad" style="margin:4px 0">'+a.join(' · ')+'</p>':''; }
});
