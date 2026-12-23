/* ---------- bindings ---------- */
function goal(){
  var s=0,l=0, gf=function(c){ if(c.type==='spinner')s++; if(c.type==='loom')l++; }; forCells(gf); withOther(function(){ forCells(gf); });
  if(!S.rep.loom)return 'Цель: прядите и продавайте пряжу. Купите доски и гвозди в строительном магазине (слева от рынка) и почините дедов ткацкий станок: самому у ящика с инструментами в доме или через мастера.';
  if(!S.land)return 'Цель: прядите и ткайте дома, продавайте товар торговцу на площади. Накопите £60 и купите участок под фабрику в конторе (здание с серой крышей справа от площади).';
  if(!S.hall)return 'Цель: закажите постройку здания фабрики в конторе.';
  if(!S.bp.jenny||!S.bp.wheel||!S.bp.loom)return 'Цель: купите в конторе чертежи: прялка «Дженни», водяное колесо и ткацкий станок.';
  if(!S.workers.length)return 'Цель: наймите рабочего на доске объявлений на площади.';
  if(!s||!l)return 'Цель: войдите в фабрику и соберите цепочку: закупщик, путь, прялка, путь, ткацкий станок, путь, док. Колесо и валы дадут энергию.';
  return 'Растите: больше рабочих, реклама, склады. Продавайте товар торговцу небольшими партиями: цена падает с каждой проданной единицей.';
}
function workerById(id){ return S.workers.filter(function(q){return q.id===+id;})[0]; }
function bindVal(k){
  var a=k.split(':'), n=a[0], b=a[1];
  switch(n){
    case 'date': return dateStr();
    case 'dayn': return 'День '+(S.day+1);
    case 'cal': return calStr();
    case 'time': return clock();
    case 'money': return fmt(S.money);
    case 'wool': return String(S.wool);
    case 'yarn': return S.stock.yarn+'/'+stockCap();
    case 'cloth': return S.stock.cloth+'/'+stockCap();
    case 'mwool': return fmt(WP());
    case 'goal': return goal();
    case 'enp': return Math.round(S.en/enMax()*100)+'%';
    case 'enl': return Math.round(S.en)+' / '+enMax();
    case 'stk': return S.stock[b]+' / '+stockCap();
    case 'pr': return b==='wool'?fmt(WP()):fmt(mprice(b));
    case 'q': return String(UIQ[b]);
    case 'cost': return fmt(b==='wool'?UIQ.wool*WP():sellTotal(b,UIQ[b]));
    case 'rot': return ARROW[S.rot];
    case 'at': var w=workerById(b); return w?(w.at?'у станка: '+w.at:'без станка'):'';
  }
  return '';
}
function barVal(k){
  var a=k.split(':'), n=a[0], b=a[1];
  if(n==='day')return S.dayT/DAY;
  if(n==='pen')return Math.min(1,S.en/enMax());
  if(n==='stk')return S.stock[b]/stockCap();
  if(n==='en'){var w=workerById(b);return w?w.energy/100:0;}
  return 0;
}
function disabled(k){
  var a=k.split(':'), n=a[0], b=a[1];
  switch(n){
    case 'eat': return S.en>=enMax()-0.5||S.money<cafeP(b);
    case 'kit': return S.money<FOODS[b.split('|')[0]].kit*(+b.split('|')[1])||S.items.length+(+b.split('|')[1])>FOODCAP;
    case 'bonus': return !LASTSUM||!LASTSUM.st||!LASTSUM.st.award||LASTSUM.st.award.done||S.money<LASTSUM.st.award.amt;
    case 'buyfood': return S.money<cafeP(b)||invFull();
    case 'cook': return !freshOf(b,true).length||S.en<=0;
    case 'cookeat': return !freshOf(b,true).length||S.en<=0||S.en>=enMax()-0.5;
    case 'eatinv': return !freshOf(b,false).length||S.en>=enMax()-0.5;
    case 'buy': return UIQ.wool<1||S.money<UIQ.wool*WP();
    case 'sell': return UIQ[b]<1||UIQ[b]>S.stock[b];
    case 'bp': return S.bp[b]||S.money<BP[b].cost;
    case 'mkag': case 'mkgo': case 'mkbuy': return mkDisabled(n,b);
    case 'homeup': return !!(S.homeUp&&S.homeUp[b])||S.money<HOMEUP[b].cost;
    case 'upg2': return b==='spin'?(S.upS2>=3||S.money<UPS2[S.upS2]):(S.upL2>=3||S.money<UPL2[S.upL2]);
    case 'upg': return b==='spin'?(S.upS>=3||S.money<UPS[S.upS]):(S.upL>=3||S.money<UPL[S.upL]);
    case 'land': return S.land>=3||(S.land===2&&!invHas('steam'))||S.money<LANDC[S.land];
    case 'hall': return S.hall||S.land<1||S.money<HALLC;
    case 'ad': return S.ad>=5||S.money<adCost();
    case 'hire': var c=S.cands[+b]; return !c||S.money<c.fee||fabCount()>=fabCap();
    case 'casgo': return casDisabled('casgo');
    case 'hirehome': var c3=S.cands[+b]; return !c3||S.money<c3.fee||!hwFree();
    case 'repself': return !!S.rep[b]||S.mat.planks<REP[b].planks||S.mat.tiles<REP[b].tiles||S.mat.nails<1;
    case 'rephire': return !!S.rep[b]||S.money<repHire(b);
    case 'moveIn': return S.money<5||S.love.s!=='dating';
    case 'invpay': case 'invspons': return invDisabled(n,b);
    case 'dskip': case 'mrep': case 'evopt': return calDisabled(n,b);
    case 'odel': var of1=ordFind(+b); return !of1||S.stock[of1.item]<of1.n;
    case 'opart': var of2=ordFind(+b); return !of2||S.stock[of2.item]<1||S.day<of2.due-1;
    case 'oext': var of3=ordFind(+b); return !of3||!!of3.ext;
    case 'oacc': return ordS().act.length>=3;
    case 'course': return !!crsWhy(b);
    case 'skbuy': return !SKN[b]||skNodeState(SKN[b])!=='av';
    case 'rbuy': return S.riv.bought||!rivalAhead()||S.money<rivalPrice();
    case 'pcook': return !freshOf(b,true).length||invFull();
    case 'trbuy': return S.money<TRINK[b].p||invFull();
    case 'mbuy': var mb=b.split('|'); return S.money<matP(mb[0])*(+mb[1])-1e-9;
    case 'sheep': return S.sheep>=SHEEPMAX||S.money<SHEEPCOST;
    case 'repay': return S.loan<=0||S.money<=0;
    case 'repayall': return S.loan<=0||S.money<=0;
    case 'loan': var lt=LOANS[+b]; return S.loan>0.005||!lt||!lt.ok();
  }
  return false;
}
function update(){ checkTasks();
  document.querySelectorAll('[data-bind]').forEach(function(e){var v=tx(bindVal(e.dataset.bind)); if(e.dataset.bind==='goal')v=v.replace(/^(Цель|Goal): /,''); v=v.charAt(0).toUpperCase()+v.slice(1);if(e.textContent!==v)e.textContent=v;});
  document.querySelectorAll('[data-qin]').forEach(function(e){ if(document.activeElement===e)return; var v=String(UIQ[e.dataset.qin]); if(e.value!==v)e.value=v; });
  document.querySelectorAll('[data-bar]').forEach(function(e){var bv=Math.max(0,Math.min(1,barVal(e.dataset.bar))); e.style.width=(bv*100)+'%'; if(e.dataset.bar==='pen'){ var hue=Math.round(bv*118); e.style.background='linear-gradient(rgba(255,255,255,.3),rgba(0,0,0,.14)),hsl('+hue+',82%,47%)'; }});
  document.querySelectorAll('[data-dis]').forEach(function(e){e.disabled=!!disabled(e.dataset.dis);});
  var m=document.getElementById('money'); if(m)m.classList.toggle('neg',S.money<0);
  document.querySelectorAll('[data-act="speed"]').forEach(function(b){
    b.classList.toggle('on',S.speed===+b.dataset.v);
  });
  var inf=document.getElementById('info'), inFab=P.sc==='factory';
  inf.hidden=!inFab; if(inFab){var t=tx(tinfo()); if(inf.textContent!==t)inf.textContent=t;}
}
function renderLog(){ if(DLG==='news')renderDlg(); }
function tinfo(){
  var q=uiPowStat(), pw='Энергия: '+(q.use||0)+' из '+(q.cap||0)+' ед. ';
  if(!HOV)return pw+'Коснитесь клетки пола, чтобы поставить выбранное.';
  var x=HOV[0], y=HOV[1], c=cell(x,y), pos=' ('+(x+1)+','+(y+1)+')';
  if(!c)return pw+'Пустая клетка'+pos;
  var d=DEF[c.type], s=pw+DEF[defKey(c)].name+pos+'. ';
  if(isMachine(c)){
    var w=workerById(c.wid);
    return s+c.state+'. Вход '+c.inb+'/'+d.inCap+', выход '+c.out+'/'+d.outCap+'. Рабочий: '+(w?w.name+' ('+Math.round(w.energy)+'%)':'нет')+'. Энергия '+Math.round(c.pw*100)+'%.';
  }
  if(c.type==='gate')return s+(c.on?'Закупает шерсть по '+fmt(WP())+', пока её не хватает. Шерсть берётся в счёт, счёт оплачивается ночью: сейчас '+fmt(S.wbill||0)+'.':'Выключен.')+' Инструмент «Выбрать» переключает.';
  if(c.type==='dock')return s+(c.auto===false?'Автопродажа выключена.':'Автопродажа: готовый товар сам уходит торговцу (кроме запаса под заказы).')+' Инструмент «Выбрать» переключает.';
  if(c.type==='belt')return s+'Направление '+ARROW[c.dir]+(c.item?', везёт: '+NAMES[c.item.t]:'')+'.';
  if(c.type==='shaft'||c.type==='wheel')return s+(c.live?'Подключён к колесу.':'Нет колеса в сети.');
  return s+(d.hint||'');
}

/* ---------- dialogs ---------- */
var HOMEUP={power:{inv:'power',cost:300,n:'Механический станок для дома',d:'ручное ткачество: ещё на 1 проход меньше'},mule:{inv:'mule',cost:150,n:'Мюль-машина для дома',d:'ручное прядение: зона шире на 10%, каждая третья пряжа тонкая'},frame:{inv:'frame',cost:60,n:'Водяная рама для дома',d:'ручное прядение: на 1 нажатие меньше, зона шире на 10%'},shuttle:{inv:'shuttle',cost:70,n:'Летучий челнок для дома',d:'ручное ткачество: на 1 проход меньше, на 10% больше времени'}};
function homeHas(k){ return !!(S.homeUp&&S.homeUp[k]); }
function homeUpHtml(){ var h=''; Object.keys(HOMEUP).forEach(function(k){ var u=HOMEUP[k]; if(!invHas(u.inv))return;
  h+='<div class="item">'+ii(k==='shuttle'?'up_loom':'up_spin')+'<div class="t"><b>'+u.n+'</b><div class="tag">'+u.d+'</div></div>'+(homeHas(k)?'<span class="own">'+T2('Стоит дома','Installed at home')+'</span>':'<button class="btn" data-act="homeup" data-k="'+k+'" data-dis="homeup:'+k+'">'+fmt(u.cost)+'</button>')+'</div>'; }); return h; }
function dOffice(){
  var h='<div class="dhead"><h2>Контора</h2><button class="btn" data-act="close">Закрыть</button></div><div class="grid">';
  h+='<section class="card"><h3>Бюро патентов</h3><div class="list">';
  Object.keys(BP).forEach(function(k){var b=BP[k];
    h+='<div class="item">'+ii('bp_'+k)+'<div class="t"><b>'+b.name+'</b><div class="tag">'+b.desc+'</div></div>'+(S.bp[k]?'<span class="own">Куплено</span>':'<button class="btn" data-act="bp" data-k="'+k+'" data-dis="bp:'+k+'">'+fmt(b.cost)+'</button>')+'</div>';});
  h+='<div class="item">'+ii('up_spin')+'<div class="t"><b>Усовершенствованная прялка</b><div class="tag">+25% скорости прялок · уровень '+S.upS+'/3</div></div>'+(S.upS>=3?'<span class="own">Максимум</span>':'<button class="btn" data-act="upg" data-k="spin" data-dis="upg:spin">'+fmt(UPS[S.upS])+'</button>')+'</div>';
  h+='<div class="item">'+ii('up_loom')+'<div class="t"><b>Улучшенный ткацкий станок</b><div class="tag">+25% скорости станков · уровень '+S.upL+'/3</div></div>'+(S.upL>=3?'<span class="own">Максимум</span>':'<button class="btn" data-act="upg" data-k="loom" data-dis="upg:loom">'+fmt(UPL[S.upL])+'</button>')+'</div>';
  h+='<div class="item">'+ii('ef_spin')+'<div class="t"><b>Эффективная прялка</b><div class="tag">каждый уровень: +1 лишняя пряжа на 5 циклов · уровень '+S.upS2+'/3</div></div>'+(S.upS2>=3?'<span class="own">Максимум</span>':'<button class="btn" data-act="upg2" data-k="spin" data-dis="upg2:spin">'+fmt(UPS2[S.upS2])+'</button>')+'</div>';
  h+='<div class="item">'+ii('ef_loom')+'<div class="t"><b>Эффективный ткацкий станок</b><div class="tag">каждый уровень: +1 лишняя ткань на 5 циклов · уровень '+S.upL2+'/3</div></div>'+(S.upL2>=3?'<span class="own">Максимум</span>':'<button class="btn" data-act="upg2" data-k="loom" data-dis="upg2:loom">'+fmt(UPL2[S.upL2])+'</button>')+'</div>'+homeUpHtml()+'</div></section>';
  h+='<section class="card"><h3>'+T2('Рынки Британии','Markets of Britain')+'</h3><p class="dim">'+T2('Агенты в других городах, отправка партий и ваша доля рынка страны. Цель: половина рынка Британии.','Agents in other cities, shipments and your share of the national market. Goal: half of the British market.')+'</p><button class="btn pri" data-act="markets">'+T2('Открыть карту','Open the map')+'</button></section>';
  h+='<section class="card"><h3>Земельная контора</h3><div class="list">'+
    '<div class="item">'+ii('land')+'<div class="t"><b>Участок под фабрику</b><div class="tag">'+(S.land===0?'8×6 клеток':S.land===1?'расширить до 12×8':S.land===2?(invHas('steam')?T2('пристройка до 16×10: паровая машина освобождает от реки','annex up to 16×10: the steam engine frees you from the river'):T2('пристройка до 16×10 после паровой машины','annex up to 16×10 after the steam engine')):'')+'</div></div>'+(S.land>=3?'<span class="own">Максимум</span>':'<button class="btn" data-act="land" data-dis="land">'+fmt(LANDC[S.land])+'</button>')+'</div>'+
    '<div class="item">'+ii('hall')+'<div class="t"><b>Здание фабрики</b><div class="tag">нужно, чтобы ставить станки</div></div>'+(S.hall?'<span class="own">Построено</span>':'<button class="btn" data-act="hall" data-dis="hall">'+fmt(HALLC)+'</button>')+'</div></div></section>';
  h+='<section class="card"><h3>'+mi('news')+'Газета</h3><p class="dim">Каждый уровень рекламы даёт +30% к спросу.</p><p>Реклама: <b class="mono">'+S.ad+'/5</b></p>'+(S.ad>=5?'<p class="own">Максимум</p>':'<button class="btn pri" data-act="ad" data-dis="ad">Дать объявление '+fmt(adCost())+'</button>')+'</section>';
  h+='<section class="card"><h3>'+mi('coins')+'Банк</h3><p class="dim">'+T2('Одновременно можно взять только один кредит. Проценты списываются каждый вечер. Если не вернуть в срок, банк будет забирать 15% с каждой продажи, и вашей, и агентов, пока долг не погашен.','You can hold only one loan at a time. Interest is charged every evening. If you miss the deadline, the bank takes 15% of every sale, yours and your agents’, until the debt is paid.')+'</p>'+
    (S.loan>0.005?'<p>'+T2('Долг: ','Debt: ')+'<b class="mono">'+fmt(S.loan)+'</b> · '+r1(loanRate()*100)+T2('% в день','% a day')+' ('+fmt(S.loan*loanRate())+T2(' в день)',' a day)')+'</p>'+(loanOverdue()?'<p class="bad">Срок прошёл. Банк забирает 15% с каждой продажи, пока вы не вернёте долг.</p>':'<p>Срок: осталось дней: <b>'+loanLeft()+'</b></p>')+'<div class="row"><button class="btn" data-act="repay" data-dis="repay">'+T2('Вернуть ','Repay ')+fmt(loanStep())+'</button><button class="btn" data-act="repayall" data-dis="repayall">Вернуть всё</button></div>'
     :'<div class="list">'+LOANS.map(function(l,i){ var ok=l.ok(); return '<div class="item"><div class="t"><b>'+fmt(l.n)+'</b><div class="tag">'+r1(l.r*(1-bonus('intD'))*(1-skv('int')))+T2('% в день · вернуть за ','% a day · repay within ')+l.days+T2(' дн.',' days')+(ok?'':' · '+L2(l.need))+'</div></div><button class="btn" data-act="loan" data-k="'+i+'" data-dis="loan:'+i+'">'+T2('Взять','Take')+'</button></div>'; }).join('')+'</div>')+'</section>';
  return h+'</div>';
}
function dBoard(){
  var h='<div class="dhead"><h2>Доска объявлений</h2><button class="btn" data-act="close">Закрыть</button></div><div class="grid"><section class="card"><h3>Ищут работу</h3><div class="list">';
  if(!S.cands.length)S.cands=[genCand(),genCand(),genCand()];
  S.cands.forEach(function(c,i){h+='<div class="item">'+ii('worker')+'<div class="t"><b>'+c.name+'</b><div class="tag">скорость '+c.speed+' · выносл. '+c.stam+' · '+fmt(c.wage)+'/день</div></div><div class="bcol"><button class="btn" data-act="hire" data-i="'+i+'" data-dis="hire:'+i+'">Нанять '+fmt(c.fee)+'</button><button class="btn" data-act="hirehome" data-i="'+i+'" data-dis="hirehome:'+i+'" title="'+T2('Будет работать у вас дома за прялкой или станком, платите за штуку','Works in your home at the wheel or loom, paid by the piece')+'">'+T2('Нанять в дом ','Hire for home ')+fmt(c.fee)+'</button></div></div>';});
  h+='</div><p class="dim">Новые люди приходят каждый день.</p></section><section class="card"><h3>Ваши рабочие</h3><div class="list">';
  if(!S.workers.length)h+='<p class="dim">Пока никого.</p>';
  S.workers.forEach(function(w){ if(w.home){ h+='<div class="item"><div class="t"><b>'+w.name+'</b><div class="tag">'+T2('работает дома: ','works at home: ')+(w.home==='spin'?T2('прялка','spinning wheel'):T2('ткацкий станок','loom'))+' · '+T2('скорость ','speed ')+w.speed+'</div><div class="tag">'+T2('сдельно: ','piece pay: ')+(w.home==='spin'?fmt(HWK.payY)+T2(' за пряжу',' per yarn'):fmt(HWK.payC)+T2(' за ткань',' per cloth'))+' · '+hwState(w.home)+'</div></div><div class="bcol">'+(!hwHired(w.home==='spin'?'weave':'spin')?'<button class="btn" data-act="hwswap" data-id="'+w.id+'">'+(w.home==='spin'?T2('За станок','To the loom'):T2('За прялку','To the wheel'))+'</button>':'')+'<button class="btn" data-act="fire" data-id="'+w.id+'">Уволить</button></div></div>'; return; }
    h+='<div class="item"><div class="t"><b>'+w.name+'</b><div class="tag">скорость '+w.speed+' · выносл. '+w.stam+' · '+fmt(w.wage)+'/день'+(w.bonusUntil>S.day?' · премия до дня '+(w.bonusUntil+1):'')+'</div><div class="tag" data-bind="at:'+w.id+'"></div><div class="bar e"><i data-bar="en:'+w.id+'"></i></div></div><button class="btn" data-act="fire" data-id="'+w.id+'">Уволить</button></div>';});
  return h+'</div><p class="dim">Рабочие сами встают к свободным станкам. Усталый работает медленнее, за ночь силы возвращаются.</p><p class="dim">'+T2('Фабричных рабочих: ','Factory workers: ')+fabCount()+' / '+fabCap()+'. '+T2('Надомные работают с 6:00 до 22:00 за вашей прялкой и станком: берут шерсть и пряжу из инвентаря и кладут туда готовое. Платите только за сделанное.','Home workers use your wheel and loom from 6:00 to 22:00: they take wool and yarn from your inventory and put the goods back. You pay only for what they make.')+'</p></section>'+mgrCard()+ordCard()+'</div>';
}
var DBUILD={buffet:dBuffet,cas:dCas,tax:dTax,loanoff:dLoanOff,ctrl:dCtrl,markets:dMarkets,mkwin:dMkWin,invtalk:dInvTalk,event:dEvent,diary:dDiary,mrepair:dMrepair,skills:dSkills,market:dMarket,office:dOffice,board:dBoard,summary:dSummary,guide:dGuide,news:dNews,menu:dMenu,intro:dIntro,title:dTitle,house:dHouse,shop:dShop,tasks:dTasks,inv:dInv,cafe:dCafe,stove:dStove};
function renderDlg(){ var d=document.getElementById('dlg'); if(!DLG||!DBUILD[DLG]){d.hidden=true;return;} d.hidden=false; d.className=(DLG==='npc'||DLG==='invtalk')?'dlg npcmode':DLG==='diary'?'dlg bookmode':'dlg'; d.innerHTML=tx('<div class="dbox">'+DBUILD[DLG]()+'</div>'); update(); }
function fabCount(){ return S.workers.filter(function(w){return !w.home;}).length; }
function fabCap(){ return 8+4*(S.land||0)+(S.riv&&S.riv.bought?8:0); }
function nightLock(){ return S.dayT>=DAY*16/18; }
function openDlg(n){ if(DLG!==n&&(n==='shop'||n==='cafe'||n==='office'))sfx('bell',1); DLG=n; MODE='dlg'; renderDlg(); }
function closeDlg(){ if(DLG==='cas'&&CAS){ if(CAS.ph==='roll')diceEnd(); else if(CAS.ph==='play')bjEnd(); else if(CAS.ph==='run'){ var gq=0; while(CAS.ph==='run'&&gq++<5000)raceTick(0.05); } } if(DLG==='intro'){S.seenIntro=true;save();} DLG=''; MODE='walk'; M=null; document.getElementById('dlg').hidden=true; renderTools(); }
function renderTools(){
  var el=document.getElementById('tools'); el.hidden=P.sc!=='factory'; if(P.sc!=='factory')return;
  var h='';
  TOOLS.forEach(function(k){
    if(DEF[k]&&DEF[k].inv&&!invHas(DEF[k].inv))return;
    var label,sub='',dis=false;
    if(k==='select'){label='Выбрать';sub='закупщик, док вкл/выкл';}
    else if(k==='erase'){label='Снести';sub='вернёт 50%';}
    else{var d=DEF[k];label=d.name;sub=fmt(d.cost);if(d.bp&&!S.bp[d.bp]){dis=true;sub='нужен чертёж';}}
    h+='<button class="tool'+(S.tool===k?' on':'')+'" data-act="tool" data-k="'+k+'"'+(dis?' disabled':'')+'><span class="tlb">'+(k==='select'||k==='erase'?'':ti(k))+label+'</span><small>'+sub+'</small></button>';
  });
  h+='<button class="tool" data-act="rot">Поворот (R)<small data-bind="rot"></small></button>';
  h+='<button class="tool" data-act="guide">Справка<small>как это работает</small></button>';
  el.innerHTML=tx(h); update();
}
