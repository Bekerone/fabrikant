/* ---------- romance ---------- */
var GEN={rose:'f',ella:'f',edward:'m',james:'m'};
var CONF={
 rose:[['Я давно хотела сказать… С вами мне спокойно и тепло. Может, попробуем быть вместе?','I have wanted to say this for a while... I feel calm and warm around you. Shall we try being together?'],['Спасибо. Это для меня очень много значит. Я останусь рядом.','Thank you. That means a great deal. I will stay close.'],['Понимаю. Давайте останемся друзьями. Я всё равно рада вам.','I understand. Let us stay friends. I am glad of you all the same.']],
 ella:[['Я каждый день ищу повод заглянуть к вам. Кажется, пора признаться: вы мне дороги.','I look for a reason to visit every day. Time to admit it: you are dear to me.'],['Ох, я так боялась услышать «нет»! Вот и славно.','Oh, I was so afraid of hearing no! Wonderful.'],['Хорошо. Дружба тоже много стоит. Не пропадайте.','All right. Friendship is worth a lot too. Do not vanish.']],
 edward:[['Я не мастер говорить красиво. Но с вами мне хорошо. Давайте будем вместе.','I am no master of fine words. But I am happy near you. Let us be together.'],['Вот и хорошо. Рад, что сказал.','Good then. Glad I said it.'],['Ясно. Не обижусь, останемся друзьями.','I see. No hard feelings, we stay friends.']],
 james:[['Простите за прямоту: вы мне небезразличны. Не хотите ли попробовать… быть вместе?','Forgive my directness: you matter to me. Would you care to try... being together?'],['Это лучший день за долгое время. Спасибо.','This is the best day in a long time. Thank you.'],['Конечно. Я ценю нашу дружбу, и этого достаточно.','Of course. I value our friendship, and that is enough.']]
};
function isCand(k){ return !!GEN[k]; }
function partnerName(){ return S.love&&S.love.p?npcName(S.love.p):''; }
function partnerVerb(){ return GEN[S.love.p]==='f'?'приготовила':'приготовил'; }
function homeActive(){ var l=S.love; return !!(l&&l.p&&l.s==='home'&&S.day>l.mv); }
function partnerCooks(){ return homeActive()&&GEN[S.love.p]==='f'; }
function loveReady(k){ var l=S.love; return isCand(k)&&relLevel(k)>=4&&!l.p&&!l.d[k]; }
function loveBox(k){
  var l=S.love, h='';
  if(!isCand(k))return '';
  if(l.p===k){
    h+='<p class="dim">♥ '+(LANG==='en'?'Your partner':'Ваша пара')+'</p><div class="row" style="margin:4px 0">';
    if(l.s==='dating')h+='<button class="btn pri" data-act="moveIn" data-k="'+k+'" data-dis="moveIn:'+k+'">'+(LANG==='en'?'Suggest living together (£5)':'Предложить жить вместе (£5)')+'</button>';
    else if(!homeActive())h+='<span class="dim">'+(LANG==='en'?'Moves in tomorrow morning.':'Переедет завтра утром.')+'</span>';
    if(GEN[k]==='m'&&l.s==='home'){
      [['spin','Прясть пряжу','Spin yarn'],['weave','Ткать ткань','Weave cloth'],['none','Отдыхать','Rest']].forEach(function(o){
        h+='<button class="btn'+(l.task===o[0]?' pri':'')+'" data-act="ptask" data-v="'+o[0]+'">'+(LANG==='en'?o[2]:o[1])+'</button>'; });
    }
    return h+'</div>';
  }
  if(l.p)return '';
  if(loveReady(k)){
    return '<div class="speech" style="margin:8px 0">«'+L2(CONF[k][0])+'»</div><div class="row"><button class="btn pri" data-act="conf" data-k="'+k+'" data-v="1">'+(LANG==='en'?'Return the feeling':'Ответить взаимностью')+'</button><button class="btn" data-act="conf" data-k="'+k+'" data-v="0">'+(LANG==='en'?'Stay friends':'Остаться друзьями')+'</button></div>';
  }
  if(l.d[k]&&relLevel(k)>=4)return '<div class="row"><button class="btn" data-act="conf" data-k="'+k+'" data-v="1">'+(LANG==='en'?'Invite to date':'Пригласить встречаться')+'</button></div>';
  return '';
}
function loveAnswer(k,v){
  var l=S.love; if(l.p)return;
  if(+v){ l.p=k; l.s='dating'; l.d={}; NLINE=L2(CONF[k][1]); NMOOD='happy'; note('♥ '+npcName(k)+(LANG==='en'?' and you are together now.':' теперь ваша пара.')); }
  else { l.d[k]=1; NLINE=L2(CONF[k][2]); NMOOD='calm'; }
  NLOG=''; save(); renderDlg();
}
function loveMoveIn(k){
  var l=S.love; if(disabled('moveIn:'+k))return;
  S.money-=5; l.s='home'; l.mv=S.day; note(npcName(k)+(LANG==='en'?' will move into your house tomorrow.':' переедет к вам завтра.')); save(); renderDlg();
}
function faceHomePartner(){ if(DLG==='npc'&&P.sc==='home'&&homeActive()&&NSEL===S.love.p){ var fx=11.5*T-P.x, fy=5*T+14-P.y; P.d=Math.abs(fx)>Math.abs(fy)?(fx>0?2:3):(fy>0?0:1); P.w=0; } }
function partnerNear(){
  if(!homeActive())return null;
  var k=S.love.p;
  return {x:11.6,y:5.2,r:2,label:'Поговорить: '+npcName(k),fn:function(){ openNpc(k); }};
}
function drawHomeLove(dr,t){
  if(S.love&&S.love.p&&S.love.s==='home'){
    dr.push({y:6*T+6,f:function(){
      R(9*T,6*T,T,T-2,'#8a5a2e'); R(9*T,6*T,T,4,'#a97a44');
      for(var i=0;i<S.love.tbl;i++){ R(9*T+2+i*5,6*T-3,5,4,'#d9a441'); R(9*T+2+i*5,6*T-3,5,1,'#f0c36a'); }
    }});
  }
  if(homeActive()){
    var k=S.love.p; if(!APS['n_'+k])APS['n_'+k]=NPCI[k].ap; dr.push({y:4*T+14,f:function(){ drawChar('n_'+k,0,0,5.2*T,4*T+14); }});
  }
}
function tableTake(){
  var l=S.love;
  if(!l.tbl){ say('На столе пусто.'); return; }
  if(invFull()){ say('Инвентарь полон.'); return; }
  l.tbl--; addItem('bread',false,true); say('Взяли тёплый хлеб со стола.'); save();
}
function loveMorning(){
  var l=S.love; if(!l||!l.p||l.s!=='home'||S.day+1<=l.mv)return;
  if(GEN[l.p]==='f'){
    var b=takeFresh('bread',true);
    if(b&&l.tbl<3){ l.tbl++; note(npcName(l.p)+(LANG==='en'?' baked bread. It is on the table at home.':' испекла хлеб. Он на столе дома.')); }
    else if(b)S.items.push(b);
  } else if(l.task==='spin'){
    var n=Math.min(Math.floor(S.wool/2),4,Math.max(0,stockCap()-S.stock.yarn));
    if(n>0){ S.wool-=2*n; S.stock.yarn+=n; note(npcName(l.p)+(LANG==='en'?' spun yarn: ':' напрядал пряжи: ')+n); }
  } else if(l.task==='weave'){
    var m=Math.min(Math.floor(S.stock.yarn/2),3,Math.max(0,stockCap()-S.stock.cloth));
    if(m>0){ S.stock.yarn-=2*m; S.stock.cloth+=m; note(npcName(l.p)+(LANG==='en'?' wove cloth: ':' соткал ткани: ')+m); }
  }
}
