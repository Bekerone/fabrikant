/* ---------- relationships with villagers ---------- */
var REL_T=[0,2,8,18,32], REL_N=['Незнакомец','Знакомый','Приятель','Друг','Близкий'];
var NPCI={}; NPCDEF.forEach(function(d){ NPCI[d.k]=d; });
var NSEL='', NLINE='', NMOOD='calm', NLOG='';
function L2(p){ return LANG==='en'?p[1]:p[0]; }
function npcName(k){ return L2(NPCI[k].n); }
function relOf(k){ if(!S.rel)S.rel={}; return S.rel[k]||(S.rel[k]={p:0,td:-1,gd:-1,m:0}); }
function relLevel(k){ var p=relOf(k).p, l=0; for(var i=0;i<REL_T.length;i++)if(p>=REL_T[i])l=i; return l; }
function relBar(k){
  var p=relOf(k).p, l=relLevel(k); if(l>=4)return 100;
  return Math.round((p-REL_T[l])/(REL_T[l+1]-REL_T[l])*100);
}
function giftTier(k,t,rot){
  var d=NPCI[k]; if(rot)return 'rot'; if(TRINK[t])return TRINK[t].L.indexOf(k)>=0?'love6':'ok';
  if(d.L.indexOf(t)>=0)return 'love'; if(d.K.indexOf(t)>=0)return 'like'; if(d.D.indexOf(t)>=0)return 'dis'; return 'ok';
}
var GIFTPTS={love6:6,love:4,like:2,ok:1,dis:-1,rot:-3};
var GIFTSAY={
  love6:[['Это... мне? Как раз то, о чём я давно мечтал! Спасибо!','For me? Exactly what I have long dreamed of! Thank you!'],['Вы запомнили! Я этого не забуду.','You remembered! I will not forget this.']],
  love:[['Это моё любимое! Вы меня балуете.','My favourite! You spoil me.'],['Как раз то, о чём я мечтал. Спасибо от души!','Just what I was dreaming of. Thank you from the heart!']],
  like:[['Какая прелесть, спасибо!','How lovely, thank you!'],['Это очень кстати. Благодарю вас.','Very timely. I thank you.']],
  ok:[['Спасибо. Не откажусь.','Thank you. I will not refuse.'],['Мило с вашей стороны.','Kind of you.']],
  dis:[['Э-э... Спасибо. Не очень люблю такое, но жест ценю.','Er... Thanks. Not really my taste, but I value the gesture.'],['Ну... съем. Из вежливости.','Well... I will eat it. Out of politeness.']],
  rot:[['Это же испорчено! Вы шутите?','This is spoiled! Are you joking?'],['Фу! Заберите это, пожалуйста.','Ugh! Take that away, please.']]
};
function npcBand(l){ return l<=1?0:l<=3?1:2; }
function openNpc(k){ if(k==='richard')return openRival(); NSEL=k; NMOOD='calm'; NLOG=''; var r=relOf(k);
  NLINE=r.m?L2(NPCI[k].l[npcBand(relLevel(k))*2+(r.ti||0)%2]):L2(NPCI[k].i);
  openDlg('npc'); }
function lvlUp(k,before){
  var a=relLevel(k); if(a>before)return '<p class="lvlup">'+(LANG==='en'?'You and '+npcName(k)+' are now: ':'Теперь вы с '+npcName(k)+': ')+'<b>'+REL_N[a]+'</b>.</p>';
  return '';
}
function talkNpc(k){
  var r=relOf(k); if(r.td===S.day)return;
  var before=relLevel(k), first=!r.m, def=NPCI[k];
  r.td=S.day; r.p+=first?2:1; r.m=1; r.ti=(r.ti||0)+1;
  var l=relLevel(k);
  NLINE=L2(def.l[npcBand(l)*2+(first?0:(r.ti)%2)]); NMOOD='happy';
  NLOG=lvlUp(k,before); save();
}
function giveNpc(k,t,rot){
  var r=relOf(k); if(r.gd===S.day)return;
  var its=S.items.filter(function(i){return i.t===t&&!i.kit&&isRot(i)===!!rot;}); if(!its.length)return;
  S.items.splice(S.items.indexOf(its[0]),1);
  var before=relLevel(k), tier=giftTier(k,t,rot), pts=GIFTPTS[tier];
  r.gd=S.day; r.m=1; r.p=Math.max(0,r.p+pts);
  NLINE=L2(GIFTSAY[tier][(S.day+k.length)%2]); NMOOD=(tier==='love6'||tier==='love'||tier==='like'||tier==='ok')?'happy':'calm';
  var pl=pts>0?'+'+pts:''+pts;
  NLOG='<p class="dim">'+(TRINK[t]?TRINK[t].n:FOODS[t].n)+(rot?' (испорчено)':'')+': <b class="mono">'+pl+'</b></p>'+lvlUp(k,before); save();
}
function giftBtns(k){
  var r=relOf(k), h='', done=r.gd===S.day, any=false;
  Object.keys(FOODS).forEach(function(t){
    [false,true].forEach(function(rot){
      var c=S.items.filter(function(i){return i.t===t&&!i.kit&&isRot(i)===rot;}).length; if(!c)return; any=true;
      h+='<button class="btn" data-act="gift" data-k="'+k+'" data-t="'+t+'" data-rot="'+(rot?1:0)+'"'+(done?' disabled':'')+'>'+mi(t)+FOODS[t].n+(rot?' (испорчено)':'')+' ×'+c+'</button>';
    });
  });
  Object.keys(TRINK).forEach(function(t){ var c=S.items.filter(function(i){return i.t===t;}).length; if(!c)return; any=true; h+='<button class="btn" data-act="gift" data-k="'+k+'" data-t="'+t+'" data-rot="0"'+(done?' disabled':'')+'>'+mi(t)+TRINK[t].n+' ×'+c+'</button>'; });
  if(!any)return '<p class="dim">В инвентаре нет подарков. Приготовьте блюдо у печи или купите в кафе.</p>';
  return (done?'<p class="dim">Сегодня вы уже дарили подарок.</p>':'')+'<div class="row">'+h+'</div>';
}
function likesLine(k){
  var d=NPCI[k], l=relLevel(k); if(l<2)return '';
  function names(a){ return a.map(function(t){return FOODS[t].n.toLowerCase();}); }
  var tl=Object.keys(TRINK).filter(function(t){return TRINK[t].L.indexOf(k)>=0;}).map(function(t){return TRINK[t].n.toLowerCase();});
  var lv=names(d.L).concat(tl), parts=[];
  if(lv.length)parts.push('любит: '+lv.join(', '));
  if(d.K.length)parts.push('нравится: '+names(d.K).join(', '));
  if(d.D.length)parts.push('не любит: '+names(d.D).join(', '));
  var s=parts.join('; '); return '<p class="dim">'+s.charAt(0).toUpperCase()+s.slice(1)+'.</p>';
}
function portrait(k,mood,cls){ return '<img class="'+cls+'" alt="" src="data:image/png;base64,'+NPORT[k][mood]+'">'; }
function dNpc(){
  if(NSEL==='richard')return dRival();
  var k=NSEL, d=NPCI[k], r=relOf(k), l=relLevel(k), done=r.td===S.day;
  return '<div class="npcrow npcdlg">'+portrait(k,NMOOD,'portrait')+'<div class="npcmain">'+
  '<div class="dhead"><h2>'+npcName(k)+' <small class="dim">· '+L2(d.r)+'</small></h2><button class="btn" data-act="close">Закрыть</button></div>'+
  '<p class="relrow"><b>'+REL_N[l]+'</b><span class="bar"><i style="width:'+relBar(k)+'%"></i></span></p>'+
  '<div class="speech">«'+NLINE+'»</div>'+NLOG+
  '<div class="row" style="margin:8px 0 6px"><button class="btn pri" data-act="talk" data-k="'+k+'"'+(done?' disabled':'')+'>'+(done?'Сегодня уже говорили':'Поговорить')+'</button><button class="btn" data-act="folk">Знакомства</button>'+specialBtns(k)+'</div>'+
  loveBox(k)+likesLine(k)+bonusHtml(k)+'<h3 style="margin:10px 0 6px">Подарить</h3>'+giftBtns(k)+'</div></div>';
}
function dFolk(){
  var h='<div class="dhead"><h2>Знакомства</h2><button class="btn" data-act="close">Закрыть</button></div>'+
  '<p class="dim">Говорите с жителями раз в день и дарите еду, которая им по вкусу. Дружить можно со всеми.</p><div class="folk">';
  NPCDEF.forEach(function(d){
    if(d.rival)return;
    var r=relOf(d.k), known=!!r.m, l=relLevel(d.k);
    h+='<div class="fcard'+(known?'':' unk')+'">'+portrait(d.k,'calm','fport')+'<div><b>'+(known?npcName(d.k):'???')+'</b><p class="dim">'+(known?L2(d.r):'Вы ещё не знакомы')+'</p>'+
    '<p class="relrow"><span>'+(S.love.p===d.k?'♥ ':'')+REL_N[l]+'</span><span class="bar"><i style="width:'+relBar(d.k)+'%"></i></span></p></div></div>';
  });
  return h+'</div>';
}
DBUILD.npc=dNpc; DBUILD.folk=dFolk;

/* ---------- trinkets sold by the merchant ---------- */
var TRINK={
  ribbon:{n:'Лента для волос',p:0.8,L:['rose','anna','eliza','sarah']},
  whistle:{n:'Свистулька',p:0.6,L:['anna','henry','thomas']},
  pipe:{n:'Трубка',p:2.0,L:['charles','edward','william','thomas']},
  brooch:{n:'Брошь',p:3.5,L:['mary','jane','ella','rose']},
  quill:{n:'Перо с чернильницей',p:1.5,L:['ella','william','james']},
  knife:{n:'Складной нож',p:2.5,L:['marta','edward','john','james']}
};
function trinketCards(){
  var h='<section class="card" style="grid-column:1/-1"><h3>Безделушки на подарки</h3><p class="dim">Не портятся. Тому, кто их любит, подарок запомнится: +6 к отношениям. У вас в инвентаре занято мест: '+S.items.length+' / '+FOODCAP+'.</p><div class="grid">';
  Object.keys(TRINK).forEach(function(k){
    var t=TRINK[k], who=t.L.filter(function(x){return relOf(x).m;}).map(npcName), n=S.items.filter(function(i){return i.t===k;}).length;
    h+='<div class="item">'+mi(k)+'<div class="t"><b>'+t.n+'</b><div class="tag">'+(who.length?'любят: '+who.join(', '):'Вы ещё не знаете, кому это понравится')+(n?' · у вас: '+n:'')+'</div></div><button class="btn" data-act="trbuy" data-k="'+k+'" data-dis="trbuy:'+k+'">'+fmt(t.p)+'</button></div>';
  });
  return h+'</div></section>';
}
/* ---------- bonuses for relationship levels (Приятель, Друг, Близкий) ---------- */
var BON={
  john:{e:'shopD',v:[5,10,15],k:'p',t:['Скидка в строительном магазине: −{v}%','Builders\' shop discount: −{v}%']},
  thomas:{e:'woolD',v:[5,10,15],k:'p',t:['Шерсть у торговца дешевле на {v}%','Wool from the merchant is {v}% cheaper']},
  mary:{e:'cafeD',v:[10,20,30],k:'p',t:['Скидка в кафе: −{v}%','Cafe discount: −{v}%']},
  sarah:{e:'sell_yarn',v:[2,4,6],k:'p',t:['Пряжа продаётся дороже на {v}% (Сара расхваливает вас соседям)','Yarn sells {v}% higher (Sarah praises you to the neighbours)']},
  rose:{e:'sell_cloth',v:[3,6,10],k:'p',t:['Ткань продаётся дороже на {v}% (Роуз шьёт из неё на заказ)','Cloth sells {v}% higher (Rose sews from it to order)']},
  william:{e:'intD',v:[5,10,15],k:'p',t:['Процент по кредиту ниже на {v}%','Loan interest is {v}% lower']},
  henry:{e:'wageD',v:[5,10,15],k:'p',t:['Зарплата рабочих ниже на {v}% (Генри знает, кого рекомендовать)','Worker wages are {v}% lower (Henry knows whom to recommend)']},
  ella:{e:'adD',v:[5,10,15],k:'p',t:['Реклама в газете дешевле на {v}% (Элла пишет тексты)','Newspaper ads are {v}% cheaper (Ella writes the copy)']},
  edward:{e:'hireD',v:[5,10,15],k:'p',t:['Мастер для ремонта берёт на {v}% меньше','The repair master charges {v}% less']},
  james:{e:'enMax',v:[3,6,10],k:'a',t:['Максимум энергии +{v} (советы доктора)','Max energy +{v} (the doctor\'s advice)']},
  eliza:{e:'cookD',v:[15,20,30],k:'p',t:['Готовка тратит на {v}% меньше энергии','Cooking costs {v}% less energy']},
  jane:{e:'spinZ',v:[10,20,30],k:'p',t:['Зелёная зона в прялке шире на {v}%','The green zone in spinning is {v}% wider']},
  marta:{e:'shear',v:[0,0,0],k:'a',tt:[['Подсказки по стрижке: зелёная зона в стрижке шире на 15%','Shearing tips: the green zone in shearing is 15% wider'],['Можно стричь овец на её пастбище: шерсть берёте за небольшую плату','You may shear sheep on her pasture: you pay a small price for the wool'],['Шерсть дешевле (0.2 за единицу), а за ровную стрижку +1 шерсти','Cheaper wool (0.2 each) and +1 wool for a clean shear']]},
  charles:{e:'storyE',v:[8,10,12],k:'a',tt:[['Раз в день рассказывает историю: +8 энергии','Tells a story once a day: +8 energy'],['Раз в день рассказывает историю: +10 энергии','Tells a story once a day: +10 energy'],['Раз в день рассказывает историю: +12 энергии','Tells a story once a day: +12 energy']]},
  anna:{e:'woolG',v:[1,2,3],k:'a',t:['Анна приносит {v} шерсти каждый день','Anna brings {v} wool every day']}
};
var BON_CAP={shopD:0.4,woolD:0.4,cafeD:0.5,intD:0.5,wageD:0.3,adD:0.5,hireD:0.5,cookD:0.6,spinZ:0.5};
function bonus(e){
  if(!S||!S.rel)return 0; var tot=0;
  for(var k in BON){ var b=BON[k]; if(b.e!==e)continue; var l=relLevel(k); if(l>=2){ var v=b.v[Math.min(l,4)-2]; tot+=b.k==='p'?v/100:v; } }
  return BON_CAP[e]!==undefined?Math.min(BON_CAP[e],tot):tot;
}
function WP(){ return (calWm()?calWm().v:1)*S.mwool*(1-bonus('woolD'))*(1-skv('wool'))*rivalWoolMul()*drMul("woolK"); }
function matP(k){ return MATS[k].p*(1-bonus('shopD')); }
function cafeP(k){ return FOODS[k].cafe*(1-bonus('cafeD')); }
function cookE(k){ return FOODS[k].cook*(1-bonus('cookD')); }
function repHire(k){ return REP[k].hire*(1-bonus('hireD')); }
function bonTxt(k,i){ var b=BON[k]; if(b.tt)return L2(b.tt[i]); return L2(b.t).replace('{v}',b.v[i]); }
var BONLV=['Приятель','Друг','Близкий'];
function bonusHtml(k){
  var b=BON[k]; if(!b)return ''; var l=relLevel(k), h='<div class="bons">';
  for(var i=0;i<3;i++){ var on=l>=i+2; h+='<div class="bon'+(on?' on':'')+'"><b>'+BONLV[i]+'</b> '+(on?bonTxt(k,i):(i===0||l>=i+1?bonTxt(k,i):'???'))+'</div>'; }
  return h+'</div>';
}

/* ---------- special actions: Marta (shearing) and Charles (stories) ---------- */
var TIPS=[
 ['Ползунок любит ритм. Не гонитесь за ним, жмите, когда он сам подходит к зелёному.','The slider loves rhythm. Do not chase it, press as it comes to the green.'],
 ['Овцу стригут от брюха к спине. Спешка стоит клока шерсти.','A sheep is sheared belly to back. Haste costs a tuft of wool.'],
 ['С каждой овцой зона уже, а ползунок быстрее. Берегите лучший заход на последнюю.','With every sheep the zone narrows and the slider speeds up. Save your best for the last one.'],
 ['Лучше пропустить зелёное и взять следующее, чем махнуть наугад.','Better to skip a green and wait for the next than to swing blind.'],
 ['Сытый стригальщик работает ровнее. Поешьте до пастбища.','A fed shearer works steadier. Eat before the pasture.'],
 ['Хорошая шерсть идёт целым руном. Одна ровная стрижка стоит четырёх рваных.','Good wool comes in one fleece. One clean shear is worth four ragged ones.']
];
var SHEEPN=4, SHEARC=8;
function shearPrice(){ return relLevel('marta')>=4?0.2:0.3; }
function shearGood(){ return relLevel('marta')>=4?5:4; }
function shearMax(){ return SHEEPN*shearGood()*shearPrice(); }
function specialBtns(k){
  var l=relLevel(k), r=relOf(k), h='';
  if(k==='marta'){
    if(l>=2)h+='<button class="btn" data-act="tip">Совет по стрижке</button>';
    if(l>=3){
      var why=S.shearDay===S.day?'Сегодня уже стригли':curHour()>=19?'Овцы уже в хлеву':S.money<shearMax()?'Нужно £'+fmt(shearMax()):'';
      h+='<button class="btn pri" data-act="shear"'+(why?' disabled':'')+'>'+(why||'Стричь овец')+'</button>';
    }
  }
  if(k==='charles'&&l>=2){
    var sd=r.sd===S.day;
    h+='<button class="btn pri" data-act="story"'+(sd?' disabled':'')+'>'+(sd?'Сегодня уже слушали':'Послушать историю')+'</button>';
  }
  return h+courseBtn(k);
}
function tipMarta(){ var r=relOf('marta'); r.tp=((r.tp||0)+1)%TIPS.length; NLINE=L2(TIPS[r.tp]); NMOOD='calm'; NLOG=''; }
function storyCharles(){
  var r=relOf('charles'); if(r.sd===S.day)return;
  var i=(r.si||0)%STORIES.length, st=STORIES[i], g=BON.charles.v[Math.min(relLevel('charles'),4)-2];
  r.si=(r.si||0)+1; r.sd=S.day; var before=S.en; S.en=Math.min(enMax(),S.en+g);
  NLINE=L2(st[1]); NMOOD='happy'; NLOG='<p class="dim"><b>'+L2(st[0])+'</b> · +'+Math.round(S.en-before)+(LANG==='en'?' energy':' энергии')+'</p>'; save();
}
function startOwnShear(){
  if(S.sheep<1)return; if(S.yShear===S.day){ say(T2('Сегодня овец уже стригли. Шерсть отрастёт к завтра.','The sheep were already sheared today. The wool grows back by tomorrow.')); return; }
  if(!enOK())return; spendEn(Math.ceil(SHEARC/2));
  M={type:'shear',own:1,rounds:S.sheep,beat:0,hits:0,res:[],wool:0,m:0,dir:1,spd:0.8,zc:0.5,zw:0.24*(relLevel('marta')>=2?1.15:1)*(1+(S.buffs.sharp>0?0.2:0)),over:false,t:0,flash:0,fc:'#86b06f',endT:0};
  spinZone(); MODE='mini'; setHint(T2('Стрижка своих овец: жмите E, пробел или касание, когда ползунок в зелёной зоне. Овец: '+S.sheep+'.','Shearing your sheep: press E, Space or tap when the slider is in the green zone. Sheep: '+S.sheep+'.'));
}
function startShear(){
  if(S.shearDay===S.day||curHour()>=19||S.money<shearMax()||!enOK())return;
  closeDlg(); spendEn(SHEARC);
  M={type:'shear',rounds:SHEEPN,beat:0,hits:0,res:[],wool:0,m:0,dir:1,spd:0.85,zc:0.5,zw:0.22*(relLevel('marta')>=2?1.15:1)*(1+(S.buffs.sharp>0?0.2:0)),over:false,t:0,flash:0,fc:'#86b06f',endT:0};
  spinZone(); MODE='mini'; setHint('Стрижка: жмите E, пробел или касание, когда ползунок в зелёной зоне. Овец: '+SHEEPN+'.');
}
function shearPress(){
  sfx('shears'); var hit=Math.abs(M.m-M.zc)<=M.zw/2, w=hit?(M.own?SHEEPWOOL:shearGood()):1; M.res.push(hit); if(hit)M.hits++; M.wool+=w;
  M.beat++; M.flash=0.3; M.fc=hit?'#86b06f':'#c0583f'; M.spd+=0.12; M.zw=Math.max(0.1,M.zw-0.02); spinZone();
  setHint('Стрижка: овец '+M.beat+' из '+M.rounds+', шерсти '+M.wool+'.');
  if(M.beat>=M.rounds&&M.own){ S.wool+=M.wool; S.yShear=S.day; M.over=true; M.endT=2.4; setHint(T2('Готово: +'+M.wool+' шерсти. Нажмите, чтобы продолжить.','Done: +'+M.wool+' wool. Press to continue.')); note(T2('Овцы острижены: +'+M.wool+' шерсти.','Sheep sheared: +'+M.wool+' wool.')); save(); return; }
  if(M.beat>=M.rounds){
    var pay=M.wool*shearPrice(); S.money-=pay; S.ds.exp.wool+=pay; S.wool+=M.wool; S.shearDay=S.day; if(M.hits>=M.rounds)skState().shear=1;
    M.over=true; M.endT=2.6; M.pay=pay; setHint('Готово: +'+M.wool+' шерсти, Марте '+fmt(pay)+'. Нажмите, чтобы продолжить.');
    note('Стрижка у Марты: +'+M.wool+' шерсти за '+fmt(pay)+'.'); relOf('marta').p+=1; save();
  }
}
function drawShear(){
  var i, cx=150, cy=96;
  for(i=0;i<M.rounds;i++){ var col=i<M.res.length?(M.res[i]?'#86b06f':'#c0583f'):'#4a3c2c'; R(60+i*16,34,12,8,C.ink); R(61+i*16,35,10,6,col); }
  R(40,150,240,18,'#3b2f22');
  var shorn=M.over||(M.flash>0&&M.res.length&&M.res[M.res.length-1]);
  /* sheep, big */
  R(cx-44,cy+28,88,6,'rgba(0,0,0,0.3)');
  R(cx-40,cy-8,80,40,shorn?'#d8b8a0':'#f2ead8'); R(cx-36,cy-14,72,10,shorn?'#d8b8a0':'#fff8e6'); R(cx-40,cy+24,80,6,shorn?'#c0a088':'#d8cfba');
  if(!shorn){ for(i=0;i<14;i++)R(cx-38+((i*37)%72),cy-12+((i*53)%36),6,4,'#ffffff'); }
  R(cx+36,cy-10,22,18,'#3a2e26'); R(cx+48,cy-6,3,3,'#f2ead8'); R(cx-30,cy+30,8,14,'#3a2e26'); R(cx+22,cy+30,8,14,'#3a2e26');
  /* wool pile */
  var pile=Math.min(40,M.wool*2); R(222,cy+34-Math.floor(pile/2),44,Math.floor(pile/2)+4,'#f2ead8'); R(222,cy+34-Math.floor(pile/2),44,2,'#fff');
  R(60,128,200,16,C.ink); R(62,130,196,12,'#3a2c1e');
  R(62+(M.zc-M.zw/2)*196,130,M.zw*196,12,'#4f9140'); R(62+(M.zc-M.zw/2)*196,130,M.zw*196,2,'#7ab560');
  R(60+M.m*196,125,4,22,M.flash>0?M.fc:'#f0d890');
  if(M.flash>0.15&&M.res.length){ var lastHit=M.res[M.res.length-1]; if(lastHit)for(i=0;i<5;i++)R(cx-20+i*10,cy-24-((M.t*40+i*7)%12),4,3,'#fff'); }
}
