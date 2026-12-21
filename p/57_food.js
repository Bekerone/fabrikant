/* ---------- energy, food, cafe, stove ---------- */
var HOUR=DAY/24;
var FOODS={
  bread:{n:'Хлеб',en:8,cafe:0.5,kit:0.15,cook:4,fx:null,h:0,d:'Простой хлеб. Без побочных эффектов.'},
  soup:{n:'Похлёбка',en:25,cafe:1.5,kit:0.5,cook:5,fx:'sharp',h:3,d:T2('Сытная похлёбка. До сна ловкие руки: зелёные зоны шире.','Hearty soup. Until bed, nimble hands: green zones are wider.')},
  pie:{n:'Пирог',en:40,cafe:2.5,kit:0.9,cook:5,fx:'sharp',h:6,d:T2('Румяный пирог. До сна ловкие руки: зелёные зоны шире.','Golden pie. Until bed, nimble hands: green zones are wider.')},
  coffee:{n:'Кофе',en:15,cafe:1.5,kit:0,cook:0,fx:'fast',h:3,pen:10,sleep:1,d:T2('Крепкий кофе. Как торт: до сна работа идёт быстрее (нужно меньше попыток), но весь следующий день максимум энергии на 10% ниже. Сил добавляет немного.','Strong coffee. Like cake: until bed, work goes faster (fewer attempts), but all next day your max energy is 10% lower. It gives only a little energy.')},
  cake:{n:'Торт',en:80,cafe:4,kit:0,cook:0,fx:'fast',h:6,pen:10,sleep:1,d:T2('Праздничный торт. До конца дня, пока не ляжете спать, работа идёт быстрее: нужно меньше попыток. Но весь следующий день максимум энергии на 10% ниже, и выше он не поднимется.','Festive cake. For the rest of the day, until you go to bed, work goes faster: fewer attempts needed. But all of the next day your maximum energy is 10% lower and cannot rise above that.')}
};
var KITFOOD=['bread','soup','pie'], SPOIL=4, FOODCAP=20;
function isRot(it){ return !TRINK[it.t]&&S.day-it.d>=SPOIL; }
function freshOf(t,kit){ return S.items.filter(function(i){return i.t===t&&!!i.kit===!!kit&&!isRot(i);}).sort(function(a,b){return a.d-b.d;}); }
function rotOf(t,kit){ return S.items.filter(function(i){return i.t===t&&!!i.kit===!!kit&&isRot(i);}); }
function addItem(t,kit,w){ var o={t:t,kit:!!kit,d:S.day}; if(w)o.w=1; S.items.push(o); }
function invFull(){ return S.items.length>=FOODCAP; }
function takeFresh(t,kit){ var l=freshOf(t,kit); if(!l.length)return false; S.items.splice(S.items.indexOf(l[0]),1); return l[0]; }
function enMax(){ return Math.round((100+bonus('enMax')+skv('en'))*(1-Math.min(30,S.maxPen||0)/100)); }
function enOK(){ if(S.en>0)return true; say('Нет энергии. Поешьте в кафе, приготовьте еду дома или поспите.'); return false; }
function spendEn(n,quiet){ if(S.love&&S.love.p)n*=0.9; S.en=Math.max(0,S.en-n); if(S.en<=0&&!quiet&&MODE==='walk')say('Силы кончились. Нужна еда или сон.'); }
var FED={a:100,b:1e9,m1:0.75,m2:0.75,own:0.4};
function fedNow(){ return S.fed||0; }
function fedFactor(x){ return x<FED.a?1:x<FED.b?FED.m1:FED.m2; }
function fedAbsorb(nom,own){
  var w=own&&skHas('k2')?1-FED.own:1, gain=0, x=fedNow(), n=Math.floor(nom), r=nom-n, i;
  for(i=0;i<n;i++){ gain+=fedFactor(x); x+=w; }
  if(r>0){ gain+=r*fedFactor(x); x+=r*w; }
  S.fed=x; return gain;
}
function fedLine(){
  var x=Math.round(fedNow()), s=x<FED.a?T2('сыты не полностью','room to eat'):T2('еда даёт 75% энергии','food gives 75% energy');
  return '<p class="dim">'+T2('Сытость за день: ','Fullness today: ')+'<b class="mono">'+x+' / '+FED.a+'</b> · '+s+'. '+T2('Сон сбрасывает.','Sleep resets it.')+'</p>';
}
function eatFood(k,where,mult,own){
  var f=FOODS[k], before=S.en, gainNom=f.en*(mult||1)*(1+skv('food')), full=fedNow()>=FED.a; S.en=Math.max(S.en,Math.min(enMax(),S.en+fedAbsorb(gainNom,own)));
  var hadBuff=!!S.buffs.sleep, got=f.fx&&!hadBuff;
  if(got){ S.buffs[f.fx]=1e9; S.buffs.sleep=f.fx; if(f.pen)S.nextPen=f.pen; }
  say(f.n+': +'+Math.round(S.en-before)+' энергии'+(full?T2(' (объелись: усваивается хуже)',' (stuffed: absorbs less)'):'')+(got&&f.pen?T2('. Завтра максимум энергии на '+f.pen+'% ниже.','. Tomorrow your max energy is '+f.pen+'% lower.'):'.')+(f.fx&&hadBuff?T2(' Сегодня уже действует эффект первой еды, новый не добавился.',' The effect of your first food today is already active; the new one was not added.'):''));
}
function fxLine(f){
  return '<p class="fx'+(f.pen?' warn':'')+'">'+f.d+(f.fx?T2(' За день действует эффект только первой такой еды.',' Only the effect of the first such food each day applies.'):'')+'</p>';
}
function dCafe(){
  var h='<div class="dhead"><h2>Кафе у дома</h2><button class="btn" data-act="close">Закрыть</button></div>'+
  '<p class="dim">Горячая еда без хлопот. Дороже, чем готовить самому, зато не тратит силы. Ваша энергия: <b class="mono" data-bind="enl"></b></p>'+fedLine()+'<div class="grid">';
  ['bread','soup','pie','cake'].forEach(function(k){
    var f=FOODS[k];
    h+='<section class="card"><h3>'+mi(k)+f.n+'</h3><p>Восстановит: <b class="mono">+'+f.en+'</b></p>'+fxLine(f)+'<p>Цена: <b class="mono">'+fmt(cafeP(k))+'</b></p>'+
    '<div class="row"><button class="btn pri" data-act="buyfood" data-k="'+k+'" data-dis="buyfood:'+k+'">В инвентарь</button><button class="btn" data-act="eat" data-k="'+k+'" data-dis="eat:'+k+'">Съесть здесь</button></div></section>';
  });
  return h+'</div>';
}
function dStove(){
  var h='<div class="dhead"><h2>Печь</h2><button class="btn" data-act="close">Закрыть</button></div>'+
  '<p class="dim">Продукты покупаются у торговца на площади. Готовка тратит немного энергии, но выходит дешевле, чем в кафе. Ваша энергия: <b class="mono" data-bind="enl"></b></p><div class="grid">';
  KITFOOD.forEach(function(k){
    var f=FOODS[k];
    var pk=partnerCooks()?'<button class="btn" data-act="pcook" data-k="'+k+'" data-dis="pcook:'+k+'">'+(LANG==='en'?'Ask '+partnerName()+' to cook':'Попросить '+partnerName()+' приготовить')+'</button>':'';
    h+='<section class="card"><h3>'+mi(k)+f.n+'</h3><p>Продуктов: <b class="mono">'+freshOf(k,true).length+'</b></p><p>Готовка: <b class="mono">−'+r1(cookE(k))+'</b>, еда: <b class="mono">+'+f.en+'</b> энергии (итого <b class="mono">+'+r1(f.en-cookE(k))+'</b>)</p>'+fxLine(f)+
    '<div class="row"><button class="btn pri" data-act="cook" data-k="'+k+'" data-dis="cook:'+k+'">Приготовить</button><button class="btn" data-act="cookeat" data-k="'+k+'" data-dis="cookeat:'+k+'">Приготовить и съесть</button>'+pk+'</div></section>';
  });
  return h+'</div>';
}
function foodCards(){
  var h='<h3 style="margin:14px 0 6px">Продукты для готовки дома</h3><div class="grid">';
  KITFOOD.forEach(function(k){
    var f=FOODS[k];
    h+='<section class="card"><h3>'+mi(k)+f.n+' (набор)</h3><p>Цена: <b class="mono">'+fmt(f.kit)+'</b> · У вас: <b class="mono">'+freshOf(k,true).length+'</b></p><div class="row">'+
    '<button class="btn" data-act="kit" data-k="'+k+'" data-n="1" data-dis="kit:'+k+'|1">Купить 1</button><button class="btn" data-act="kit" data-k="'+k+'" data-n="5" data-dis="kit:'+k+'|5">Купить 5 · '+fmt(f.kit*5)+'</button></div></section>';
  });
  return h+'</div>';
}
function drawStove(px,py,t){
  R(px+10,py-8,4,13,'#2f2f36'); R(px+10,py-8,1,13,'#4a4a54');
  R(px+1,py+14,14,2,'rgba(0,0,0,0.25)');
  R(px+1,py+3,14,12,'#4a4a54'); R(px+1,py+3,14,2,'#6a6a76'); R(px+1,py+13,14,2,'#2f2f36');
  R(px+4,py+7,8,6,'#1a1a1e'); var fl=Math.floor(t*6)%2; R(px+5,py+10,6,3,fl?'#e8803a':'#f0a04a'); R(px+7,py+9+fl,2,2,'#ffd35a');
  R(px+3,py,8,4,'#6a6a72'); R(px+3,py,8,1,'#8a8a94'); R(px+11,py+1,2,2,'#6a6a72');
  smoke(px+12,py-8,t);
}
function drawCafe(bx,by,t){
  drawHouse(bx,by,5,5,{door:2,wall:'#ead9b8',roof:['#3f6f8f','#4d82a4','#2f5470'],sign:'#e8d8b0',icon:'bowl',lit:homeLit('CFin')},t);
  var px=bx*T, py=by*T;
  /* mug sign over the window */
  R(px+3,py+42,10,9,'#f2ead8'); R(px+3,py+42,10,1,'#c9bb98'); R(px+13,py+44,3,5,'#f2ead8'); R(px+14,py+45,1,3,'#ead9b8'); R(px+5,py+39,1,2,'#cfc4a8'); R(px+8,py+38,1,3,'#cfc4a8');
  /* awning and table */
  var ax=px+3*T, ay=py+48; R(ax,ay,T*2-2,5,'#b5433a'); for(var i=0;i<T*2-2;i+=4)R(ax+i,ay,2,5,'#f2ead8');
  R(px+T*4-2,py+5*T-18,14,2,C.woodD); R(px+T*4+3,py+5*T-16,3,13,C.woodD); R(px+T*4-1,py+5*T-22,10,4,C.woodL);
}

function invFoodHtml(){
  var h='<section class="card"><h3>Еда</h3>'+fedLine(), any=false, rotAny=false;
  [[false,'bread','soup','pie','cake'],[true,'bread','soup','pie']].forEach(function(g){
    var kit=g[0];
    g.slice(1).forEach(function(k){
      var fr=freshOf(k,kit), rt=rotOf(k,kit); if(!fr.length&&!rt.length)return; any=true; if(rt.length)rotAny=true;
      var left=fr.length?Math.min.apply(null,fr.map(function(i){return SPOIL-(S.day-i.d);})):0;
      h+='<div class="invr"><img src="'+ICO[k]+'"><b>'+FOODS[k].n+(kit?' (набор)':'')+'<br><small class="dim">'+(fr.length?'Свежее ещё дней: '+left:'')+(fr.length&&rt.length?' · ':'')+(rt.length?'испорчено: '+rt.length:'')+'</small></b><span class="mono">×'+fr.length+'</span>'+
      (kit?'':'<button class="btn pri" data-act="eatinv" data-k="'+k+'" data-dis="eatinv:'+k+'">Съесть</button>')+'</div>';
    });
  });
  if(!any)h+='<p class="dim">Еды пока нет. Купите в кафе или приготовьте на печи дома.</p>';
  if(rotAny)h+='<button class="btn" data-act="trash">Выбросить испорченное</button>';
  return h+'<p class="dim" style="margin:8px 0 0">Занято мест: '+S.items.length+' / '+FOODCAP+'. Еда портится через '+SPOIL+' дня и становится несъедобной.</p></section>';
}

function ii(k){ return '<img class="ii" src="'+ICO[k]+'">'; }
function ti(k){ return ICO[k]?'<img class="ti" src="'+ICO[k]+'">':''; }

