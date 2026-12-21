/* ---------- end-of-day statistics ---------- */
var RANKS=[[0,'Ремесленник'],[100,'Мастер-прядильщик'],[400,'Владелец мануфактуры'],[1500,'Фабрикант'],[5000,'Магнат']];
var BONUSW=30, BONUSM=120;
function handMade(k,n){ var h=S.ds.hand||(S.ds.hand={yarn:0,cloth:0}); h[k]+=n; }
function macMade(w,k,n){ S.ds.made[k]+=n; var m=S.ds.wk||(S.ds.wk={}); var e=m[w.id]||(m[w.id]={name:w.name,yarn:0,cloth:0}); e[k]+=n; }
function buildStats(ds,rev){
  var st=S.stat, hist=st.hist, prev=hist.length?hist[hist.length-1]:null, hand=ds.hand||{yarn:0,cloth:0}, tY=ds.made.yarn, tC=ds.made.cloth;
  var wk=ds.wk||{}; S.workers.forEach(function(w){ if(!wk[w.id])wk[w.id]={name:w.name,yarn:0,cloth:0}; wk[w.id].name=w.name; });
  var rows=[]; for(var id in wk){ rows.push({id:+id,name:wk[id].name,y:wk[id].yarn,c:wk[id].cloth,n:wk[id].yarn+wk[id].cloth,you:false}); }
  rows.push({id:0,name:'Вы лично',y:hand.yarn,c:hand.cloth,n:hand.yarn+hand.cloth,you:true});
  rows.sort(function(a,b){return b.n-a.n;});
  var out={hand:hand,tY:tY,tC:tC,prev:prev?{y:prev.y,c:prev.c}:null,rows:rows,
    recY:!!prev&&tY>st.bestY,recC:!!prev&&tC>st.bestC,recR:!!prev&&rev>st.bestRev,machY:tY-hand.yarn,machC:tC-hand.cloth};
  st.bestY=Math.max(st.bestY,tY); st.bestC=Math.max(st.bestC,tC); st.bestRev=Math.max(st.bestRev,rev);
  st.lifeY+=tY; st.lifeC+=tC; hist.push({d:S.day+1,y:tY,c:tC}); if(hist.length>7)hist.shift();
  out.best={y:st.bestY,c:st.bestC,r:st.bestRev}; out.life={y:st.lifeY,c:st.lifeC}; out.hist=hist.slice();
  var life=st.lifeY+st.lifeC, ri=0; RANKS.forEach(function(r,i){ if(life>=r[0])ri=i; });
  out.rank=RANKS[ri][1]; out.next=RANKS[ri+1]?RANKS[ri+1][0]-life:0;
  rows.forEach(function(r){ if(r.you)return; var a=S.wkT[r.id]||(S.wkT[r.id]={name:r.name,n:0}); a.n+=r.n; a.name=r.name; var b=S.moT[r.id]||(S.moT[r.id]={name:r.name,n:0}); b.n+=r.n; b.name=r.name; });
  var nd=S.day+1, kind=nd%30===0?'month':nd%7===0?'week':null;
  if(kind){
    var T=kind==='month'?S.moT:S.wkT, best=null;
    for(var k in T){ if(workerById(k)&&T[k].n>0&&(!best||T[k].n>best.n))best={id:+k,name:T[k].name,n:T[k].n}; }
    if(best)out.award={kind:kind,id:best.id,name:best.name,n:best.n,amt:kind==='month'?BONUSM:BONUSW,done:false};
  }
  if(nd%7===0)S.wkT={}; if(nd%30===0)S.moT={};
  return out;
}
function giveBonus(){
  var a=LASTSUM&&LASTSUM.st&&LASTSUM.st.award; if(!a||a.done)return; var w=workerById(a.id); if(!w){a.done=true;return;}
  S.money-=a.amt; a.done=true;
  if(a.kind==='month'){ w.speed=Math.min(2.2,r1(w.speed+0.1)); note('Премия за месяц: '+w.name+' стал работать быстрее навсегда.'); }
  else{ w.bonusUntil=S.day+7; note('Премия за неделю: '+w.name+' работает на 15% быстрее 7 дней.'); }
  save();
}
function statsHtml(L){
  var s=L.st; if(!s)return '';
  function d(n,p){ if(p==null)return '<td class="dim">—</td>'; var x=n-p; return '<td class="'+(x>0?'up':x<0?'dn':'dim')+'">'+(x>0?'▲ +':x<0?'▼ ':'= ')+(x<0?x:x>0?x:'0')+'</td>'; }
  var rec=function(f){ return f?'<span class="rec">РЕКОРД</span>':''; };
  var h='';
  if(s.recY||s.recC||s.recR)h+='<p class="congrats">Молодец! Новый рекорд: '+[s.recY?'пряжа '+s.tY:'',s.recC?'ткань '+s.tC:'',s.recR?'выручка '+fmt(L.rev):''].filter(Boolean).join(', ')+'.</p>';
  h+='<div class="sgrid">';
  h+='<section class="card"><h3>Произведено сегодня</h3><table class="stt"><tr><th></th><th>Вы лично</th><th>Рабочие</th><th>Всего</th><th>Вчера</th></tr>'+
   '<tr><td>'+mi('yarn')+'Пряжа</td><td>'+s.hand.yarn+'</td><td>'+s.machY+'</td><td><b>'+s.tY+'</b>'+rec(s.recY)+'</td>'+d(s.tY,s.prev&&s.prev.y)+'</tr>'+
   '<tr><td>'+mi('cloth')+'Ткань</td><td>'+s.hand.cloth+'</td><td>'+s.machC+'</td><td><b>'+s.tC+'</b>'+rec(s.recC)+'</td>'+d(s.tC,s.prev&&s.prev.c)+'</tr></table>';
  var hn=s.hand.yarn+s.hand.cloth, tn=s.tY+s.tC;
  if(tn>0){ var pc=Math.round(hn/tn*100); h+='<h3 style="margin-top:12px">Кто сколько сделал</h3><div class="sbar"><i style="width:'+pc+'%;background:#d09a3a"></i><i style="width:'+(100-pc)+'%;background:#6fb4e8"></i></div><div class="srow dim"><span>Вы лично '+pc+'%</span><span>'+T2('Рабочие ','Workers ')+(100-pc)+'%</span></div>'; }
  h+='</section>';
  h+='<section class="card"><h3>Лучшие работники</h3>';
  var meds=['🥇','🥈','🥉'];
  s.rows.forEach(function(r,i){ h+='<div class="srow"><span><span class="medal">'+(i<3&&r.n>0?meds[i]:'·')+'</span>'+r.name+'</span><b>'+r.n+' шт.</b></div>'; });
  var top=s.rows.filter(function(r){return !r.you&&r.n>0;})[0];
  if(top)h+='<div class="dim" style="margin-top:4px">Мастер дня: '+top.name+'</div>';
  var a=s.award;
  if(a){
    h+='<div class="award"><b>Лучший работник '+(a.kind==='month'?'месяца':'недели')+': '+a.name+'</b> ('+a.n+' шт.)<p class="dim">'+(a.kind==='month'?'Премия за месяц: навсегда +0.1 к скорости работы.':'Премия за неделю: работа быстрее на 15% в течение 7 дней.')+'</p>'+
     (a.done?'<span class="own">Премия выдана</span>':'<button class="btn pri" data-act="bonus" data-dis="bonus">Выдать премию '+fmt(a.amt)+'</button>')+'</div>';
  }
  h+='</section>';
  h+='<section class="card"><h3>Рекорды</h3><div class="srow"><span>Пряжа за день</span><b>'+s.best.y+(s.recY?' <span class="rec">НОВЫЙ</span>':'')+'</b></div>'+
   '<div class="srow"><span>Ткань за день</span><b>'+s.best.c+(s.recC?' <span class="rec">НОВЫЙ</span>':'')+'</b></div>'+
   '<div class="srow"><span>Выручка за день</span><b>'+fmt(s.best.r)+(s.recR?' <span class="rec">НОВЫЙ</span>':'')+'</b></div>'+
   '<div class="srow dim"><span>Всего за игру</span><span>пряжи '+s.life.y+' · ткани '+s.life.c+'</span></div></section>';
  var mx=Math.max.apply(null,s.hist.map(function(x){return x.y+x.c;}).concat([1]));
  h+='<section class="card"><h3>Последние 7 дней (всего)</h3><div class="schart">'+s.hist.map(function(x,i){ return '<div'+(i===s.hist.length-1?' class="t"':'')+' style="height:'+Math.max(4,Math.round((x.y+x.c)/mx*100))+'%" title="День '+x.d+': '+(x.y+x.c)+'"></div>'; }).join('')+'</div>'+
   '<div class="srow dim"><span>Ранг: <b style="color:#efe6cf">'+s.rank+'</b></span>'+(s.next?'<span>до следующего: '+s.next+' шт.</span>':'<span>высший ранг</span>')+'</div></section>';
  return h+'</div>';
}

