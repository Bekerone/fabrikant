/* ---------- mobile / pointer controls: joystick, tap-to-move, context button, factory placement ---------- */
var TOUCH=(function(){ try{ return matchMedia('(hover:none)').matches||('ontouchstart' in window); }catch(e){ return false; } })();
var CTRL=(function(){ try{ return localStorage.getItem('fab-ctrl')||''; }catch(e){ return ''; } })();
var CTRLS=['both','joy','tap','pad','keys'];
function ctrlMode(){ return CTRL||(TOUCH?'both':'keys'); }
function ctrlHas(k){ var m=ctrlMode(); return m===k||(m==='both'&&(k==='joy'||k==='tap')); }
function ctrlName(m){ return {both:T2('Джойстик и нажатие','Joystick and tap'),joy:T2('Джойстик','Joystick'),tap:T2('Нажатие: персонаж идёт сам','Tap to walk'),pad:T2('Кнопки-стрелки','Arrow buttons'),keys:T2('Только клавиатура','Keyboard only')}[m]; }
function setCtrl(v){ if(CTRLS.indexOf(v)<0)return; CTRL=v; try{ localStorage.setItem('fab-ctrl',v); }catch(e){} applyCtrl(); }
function applyCtrl(){ var b=document.body; CTRLS.forEach(function(c){ b.classList.toggle('ctrl-'+c,ctrlMode()===c); }); b.classList.toggle('touch',TOUCH); JOY.on=false; hideJoy(); }
function ctrlChosen(){ return !!CTRL; }

var JOY={on:false,x:0,y:0,m:0}, PATH=null, TAPMK=null, MG=null, FPD=null, FCONF=null;

/* ---- joystick DOM ---- */
function joyEl(){ return document.getElementById('joy'); }
function showJoy(cx,cy){ var j=joyEl(), st=document.getElementById('stage').getBoundingClientRect(); if(!j)return; j.hidden=false; j.style.left=(cx-st.left-55)+'px'; j.style.top=(cy-st.top-55)+'px'; knob(0,0); }
function hideJoy(){ var j=joyEl(); if(j)j.hidden=true; }
function knob(x,y){ var k=document.querySelector('#joy b'); if(k)k.style.transform='translate('+Math.round(x*38)+'px,'+Math.round(y*38)+'px)'; }

/* ---- path finding over scene tiles ---- */
function tileOk(sc,tx,ty){ return tx>=0&&ty>=0&&tx<sc.w&&ty<sc.h&&canStand(sc,tx*TS()+(TS()>>1),ty*TS()+10); }
function isWarp(sc,tx,ty){ for(var i=0;i<sc.warps.length;i++){ var w=sc.warps[i]; if(w.x===tx&&w.y===ty&&(!w.req||w.req()))return true; } return false; }
function mobPath(sc,goalFn){
  var sx=Math.floor(P.x/TS()), sy=Math.floor((P.y-1)/TS()), W=sc.w, H=sc.h, prev=new Int32Array(W*H).fill(-2), q=[sy*W+sx], h=0;
  prev[sy*W+sx]=-1;
  while(h<q.length){ var id=q[h++], x=id%W, y=(id/W)|0;
    if(goalFn(x,y)){ var p=[], c=id; while(c>=0){ p.push([c%W,(c/W)|0]); c=prev[c]; } return p.reverse(); }
    for(var k=0;k<4;k++){ var nx=x+DX[k], ny=y+DY[k]; if(nx<0||ny<0||nx>=W||ny>=H)continue; var ni=ny*W+nx; if(prev[ni]!==-2)continue;
      if(!tileOk(sc,nx,ny)&&!isWarp(sc,nx,ny))continue; prev[ni]=id; q.push(ni); } }
  return null;
}
function tapWorld(cx,cy){ var r=cvs.getBoundingClientRect(); return [(cx-r.left)/r.width*VW+camX,(cy-r.top)/r.height*VH+camY]; }
function tapAt(cx,cy){
  var w=tapWorld(cx,cy), wx=w[0], wy=w[1], sc=getScene(P.sc);
  if(P.sc==='factory'){ var gx=Math.floor(wx/TS())-1, gy=Math.floor(wy/TS())-2, c=cell(gx,gy); if(c&&(c.type==='gate'||c.type==='dock')){ useTool(gx,gy); update(); return; } }
  var best=null, bd=1.4*TS();
  sc.inter.forEach(function(it){ if(it.show&&!it.show())return; var d=Math.hypot(it.x*TS()-wx,it.y*TS()-wy); if(d<bd){ bd=d; best={it:it,x:it.x*TS(),y:it.y*TS(),r:it.r*TS()}; } });
  if(P.sc==='village')NPCS.forEach(function(n){ if(n.hid)return; var d=Math.hypot(n.x-wx,n.y-12-wy); if(d<16&&d<bd){ bd=d; best={npc:n}; } });
  var path=null;
  if(best&&best.it){ path=mobPath(sc,function(x,y){ return Math.hypot(x*TS()+(TS()>>1)-best.x,y*TS()+6-best.y)<=best.r-1; }); }
  else if(best&&best.npc){ var n=best.npc; path=mobPath(sc,function(x,y){ return Math.hypot(x*TS()+(TS()>>1)-n.x,y*TS()+10-n.y)<=18; }); }
  if(!path){ best=null; var gx2=Math.floor(wx/TS()), gy2=Math.floor(wy/TS()), bestD=1e9, goal=null;
    for(var y=Math.max(0,gy2-3);y<=Math.min(sc.h-1,gy2+3);y++)for(var x=Math.max(0,gx2-3);x<=Math.min(sc.w-1,gx2+3);x++){ if(!tileOk(sc,x,y)&&!isWarp(sc,x,y))continue; var d2=Math.hypot(x*TS()+(TS()>>1)-wx,y*TS()+10-wy); if(d2<bestD){ bestD=d2; goal=[x,y]; } }
    if(goal)path=mobPath(sc,function(x,y){ return x===goal[0]&&y===goal[1]; }); }
  if(!path)return;
  var pts=path.slice(1).map(function(p){ return [p[0]*TS()+(TS()>>1),p[1]*TS()+10]; });
  if(!best&&pts.length){ var last=path[path.length-1]; if(isWarp(sc,last[0],last[1]))pts[pts.length-1]=[last[0]*TS()+(TS()>>1),last[1]*TS()+12]; }
  PATH={pts:pts,i:0,sc:P.sc,act:best,stuck:0,lx:P.x,ly:P.y};
  TAPMK={x:pts.length?pts[pts.length-1][0]:P.x,y:pts.length?pts[pts.length-1][1]:P.y,t:0.9};
  if(!pts.length)pathDone();
}
function pathDone(){
  var a=PATH&&PATH.act; PATH=null; if(!a||MODE!=='walk'||FADE)return;
  if(a.npc){ var n=npcNear(); if(n)n.fn(); return; }
  if(a.it){ var it=nearest(); if(it===a.it)a.it.fn(); else if(it)it.fn(); }
}
/* returns a unit-ish direction for movePlayer, or null */
function pathStep(dt){
  if(!PATH)return null; if(PATH.sc!==P.sc){ PATH=null; return null; }
  while(PATH.i<PATH.pts.length){ var p=PATH.pts[PATH.i], dx=p[0]-P.x, dy=p[1]-P.y, d=Math.hypot(dx,dy); if(d>2.2)break; PATH.i++; }
  if(PATH.i>=PATH.pts.length){ pathDone(); return null; }
  var q=PATH.pts[PATH.i], ex=q[0]-P.x, ey=q[1]-P.y, dd=Math.hypot(ex,ey)||1;
  if(Math.hypot(P.x-PATH.lx,P.y-PATH.ly)<0.2){ PATH.stuck+=dt; if(PATH.stuck>0.7){ pathDone(); return null; } } else PATH.stuck=0;
  PATH.lx=P.x; PATH.ly=P.y;
  return [ex/dd,ey/dd];
}
function drawMobMarks(t){
  if(PATH&&PATH.sc===P.sc){ for(var i=PATH.i;i<PATH.pts.length;i++){ var p=PATH.pts[i]; R(Math.round(p[0]-camX)-1,Math.round(p[1]-camY)-3,2,2,'rgba(255,255,255,0.75)'); } }
  if(TAPMK){ TAPMK.t-=0.016; if(TAPMK.t<=0){ TAPMK=null; return; } var a=Math.max(0,Math.min(1,TAPMK.t/0.9)), sx=Math.round(TAPMK.x-camX), sy=Math.round(TAPMK.y-camY)-1;
    ctx.globalAlpha=a; R(sx-5,sy-1,10,1,'#fff'); R(sx-5,sy+2,10,1,'#fff'); R(sx-7,sy,2,2,'#fff'); R(sx+5,sy,2,2,'#fff'); ctx.globalAlpha=1; }
}

/* ---- factory placement on touch: tap = preview + confirm, drag = paint ---- */
function fTile(e){ var w=tapWorld(e.clientX,e.clientY); return [Math.floor(w[0]/TS())-1,Math.floor(w[1]/TS())-2]; }
function fStart(e){ hideConf(); var t=fTile(e); FPD={x:t[0],y:t[1],last:t,painted:false,id:e.pointerId}; HOV=[t[0],t[1]]; try{ e.target.setPointerCapture(e.pointerId); }catch(_){} }
function fMove(e){
  if(!FPD||e.pointerId!==FPD.id)return; var t=fTile(e); if(t[0]===FPD.last[0]&&t[1]===FPD.last[1])return;
  var paint=(DEF[S.tool]&&DEF[S.tool].paint)||S.tool==='erase'; if(!paint){ FPD.x=t[0]; FPD.y=t[1]; FPD.last=t; HOV=[t[0],t[1]]; return; }
  if(S.tool==='belt'){ var dx=t[0]-FPD.last[0], dy=t[1]-FPD.last[1]; if(Math.abs(dx)+Math.abs(dy)===1){ var dir=dx===1?1:dx===-1?3:dy===1?2:0; S.rot=dir; var pc=cell(FPD.last[0],FPD.last[1]); if(FPD.painted&&pc&&pc.type==='belt')pc.dir=dir; } }
  if(!FPD.painted){ FPD.painted=true; useTool(FPD.last[0],FPD.last[1]); var c0=cell(FPD.last[0],FPD.last[1]); if(S.tool==='belt'&&c0&&c0.type==='belt')c0.dir=S.rot; }
  useTool(t[0],t[1]); FPD.last=t; HOV=[t[0],t[1]]; update();
}
function fEnd(e){ if(!FPD||e.pointerId!==FPD.id)return; var f=FPD; FPD=null; if(f.painted){ HOV=null; return; } showConf(f.last[0],f.last[1]); }
function showConf(gx,gy){
  var sc=getScene('factory'); if(gx<0||gy<0||gx>=sc.w-2||gy>=sc.h-3){ HOV=null; return; }
  FCONF={x:gx,y:gy}; HOV=[gx,gy];
  var el=document.getElementById('fconf'), r=cvs.getBoundingClientRect(), st=document.getElementById('stage').getBoundingClientRect();
  var sx=((gx+1)*FT+FT/2-camX)/VW*r.width+r.left-st.left, sy=((gy+2)*FT-camY)/VH*r.height+r.top-st.top;
  el.hidden=false; el.style.left=Math.round(Math.max(4,Math.min(st.width-160,sx-75)))+'px'; el.style.top=Math.round(Math.max(4,sy-58))+'px';
  var lb=el.querySelector('.fcl'); if(lb){ var d=DEF[S.tool]; lb.textContent=S.tool==='erase'?T2('Снести','Demolish'):(d?tx(d.name)+' · '+fmt(d.cost):''); }
  var rb=el.querySelector('[data-f=rot]'); if(rb)rb.hidden=!(DEF[S.tool]&&(S.tool==='belt'||S.tool==='gate'));
}
function hideConf(){ FCONF=null; var el=document.getElementById('fconf'); if(el)el.hidden=true; }
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('#fconf [data-f]'); if(!b)return; e.preventDefault(); e.stopPropagation();
  var f=b.dataset.f; if(!FCONF){ hideConf(); return; }
  if(f==='ok'){ useTool(FCONF.x,FCONF.y); update(); hideConf(); HOV=null; }
  else if(f==='rot'){ rotate(); }
  else { hideConf(); HOV=null; }
},true);

/* ---- canvas pointer entry points (called from d.js) ---- */
function mobDown(e){
  if(MODE!=='walk'||FADE)return false;
  if(P.sc==='factory'&&S.tool!=='select'){ if(e.pointerType==='mouse')return false; fStart(e); return true; }
  hideConf();
  if(!ctrlHas('joy')&&!ctrlHas('tap'))return false;
  MG={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),joy:false};
  try{ e.target.setPointerCapture(e.pointerId); }catch(_){}
  return true;
}
function mobMove(e){
  if(FPD){ fMove(e); return true; }
  if(!MG||e.pointerId!==MG.id)return false;
  var dx=e.clientX-MG.x, dy=e.clientY-MG.y, d=Math.hypot(dx,dy);
  if(!MG.joy&&ctrlHas('joy')&&d>14){ MG.joy=true; JOY.on=true; PATH=null; showJoy(MG.x,MG.y); }
  if(MG.joy){ var m=Math.min(1,d/45), a=Math.atan2(dy,dx); JOY.x=Math.cos(a)*m; JOY.y=Math.sin(a)*m; JOY.m=m; knob(JOY.x,JOY.y); }
  return true;
}
function mobUp(e){
  if(FPD){ fEnd(e); return; }
  if(!MG||e.pointerId!==MG.id)return; var g=MG; MG=null;
  if(g.joy){ JOY.on=false; JOY.m=0; hideJoy(); return; }
  if(performance.now()-g.t<700&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<16){
    if(ctrlHas('tap'))tapAt(e.clientX,e.clientY);
    else if(P.sc==='factory'){ var t=fTile(e), c=cell(t[0],t[1]); if(c&&(c.type==='gate'||c.type==='dock')){ useTool(t[0],t[1]); update(); } }
  }
}

/* ---- context action button ---- */
var ACTB_L=null;
function updateActB(){
  var b=document.getElementById('actb'); if(!b)return;
  var show=TOUCH&&ctrlMode()!=='pad'&&ctrlMode()!=='keys'&&MODE==='walk'&&!FADE&&!DLG, it=show?nearest():null, l='';
  if(it){ l=tx(typeof it.label==='function'?it.label():it.label); }
  if(l!==ACTB_L){ ACTB_L=l; b.hidden=!l; b.textContent=l; }
}
document.addEventListener('pointerdown',function(e){ var b=e.target.closest&&e.target.closest('#actb'); if(!b)return; e.preventDefault(); PATH=null; pressAct(); });

/* ---- choice dialog ---- */
function dCtrl(){
  var h='<div class="dhead"><h2>'+T2('Управление','Controls')+'</h2>'+(ctrlChosen()?'<button class="btn" data-act="close">'+T2('Закрыть','Close')+'</button>':'')+'</div>';
  h+='<p class="dim">'+T2('Как удобнее управлять персонажем? Это можно поменять в любой момент в меню.','How would you like to move around? You can change this any time in the menu.')+'</p><div class="ctrlopts">';
  var info={
    both:T2('Короткое нажатие: персонаж сам идёт туда. Зажали и ведёте пальцем: появляется джойстик. Кнопка действия появляется рядом с людьми и дверями.','Tap: the character walks there. Press and drag: a joystick appears. The action button shows up next to people and doors.'),
    joy:T2('Ставите палец в любое место и ведёте: джойстик. До края: бег. Справа кнопка действия.','Put a finger down anywhere and drag: joystick. Push to the edge to run. The action button is on the right.'),
    tap:T2('Нажмите на землю, человека или дверь: персонаж дойдёт сам и заговорит или войдёт.','Tap the ground, a person or a door: the character walks there and talks or enters.'),
    pad:T2('Старые кнопки: стрелки слева, «Бег» и «Действие» справа.','The classic buttons: arrows on the left, Run and Action on the right.'),
    keys:T2('Без кнопок на экране: WASD или стрелки, E для действия.','No on-screen controls: WASD or arrows, E to act.')};
  (TOUCH?['both','joy','tap','pad']:['keys','both','tap','joy']).forEach(function(m){
    h+='<button class="btn ctrlopt'+(ctrlMode()===m&&ctrlChosen()?' on':'')+'" data-act="ctrlset" data-v="'+m+'"><b>'+ctrlName(m)+(m===(TOUCH?'both':'keys')?T2(' · рекомендуем',' · recommended'):'')+'</b><small>'+info[m]+'</small></button>';
  });
  return h+'</div>';
}
function ctrlCard(){ return '<section class="card"><h3>'+T2('Управление на экране','On-screen controls')+'</h3><p>'+T2('Сейчас: ','Now: ')+'<b>'+ctrlName(ctrlMode())+'</b></p><button class="btn" data-act="ctrl">'+T2('Сменить','Change')+'</button></section>'; }
function ctrlTick(){
  if(S.taxPop===1&&!DLG&&MODE==='walk'&&!SKIPPING){ S.taxPop=2; openDlg('tax'); }
  else if(S.loanPop===1&&!DLG&&MODE==='walk'&&!SKIPPING){ S.loanPop=0; if(S.loan<=0.005)openDlg('loanoff'); }
  updateActB(); mkWinCheck();
  if(TOUCH&&!ctrlChosen()&&MODE==='walk'&&!DLG&&!FADE&&!ANIM)openDlg('ctrl');
  if(P.sc!=='factory'||S.tool==='select'||DLG)hideConfIfAway();
}
function hideConfIfAway(){ if(FCONF)hideConf(); }

applyCtrl();
ICO.wframe=ICO.wframe||ICO.spinner; ICO.mule=ICO.mule||ICO.spinner; ICO.steam=ICO.steam||ICO.wheel; ICO.pwloom=ICO.pwloom||ICO.loom; ICO.bleach=ICO.bleach||ICO.cloth; ICO.jqloom=ICO.jqloom||ICO.loom; ICO.sloom=ICO.sloom||ICO.loom;
