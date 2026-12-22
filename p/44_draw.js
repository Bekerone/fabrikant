/* ---------- drawing the world ---------- */
/* the mill: the tool palette lies over the canvas, so the camera may travel past the wall by the palette's size and no cell is ever hidden */
var CPAD={l:0,b:0,n:0};
function camPad(){
  if(CPAD.n-->0)return CPAD; CPAD.n=20; CPAD.l=0; CPAD.b=0;
  var el=document.getElementById('tools'); if(P.sc!=='factory'||!el||el.hidden)return CPAD;
  var r=el.getBoundingClientRect(), c=cvs.getBoundingClientRect(), k=VW/Math.max(1,c.width); if(!r.width||!r.height)return CPAD;
  if(r.width>r.height)CPAD.b=Math.max(0,Math.min(72,Math.round((c.bottom-r.top)*k))); else CPAD.l=Math.max(0,Math.min(72,Math.round((r.right-c.left)*k)));
  return CPAD;
}
function camFor(sc){
  var wp=sc.w*TS(), hp=sc.h*TS(), cpx=P.x, cpy=P.y, l=0, b=0; if(ANIM){ cpx=8*T; cpy=9*T; }
  if(P.sc==='factory'){ var q=camPad(); l=q.l?Math.max(0,q.l-FT+4):0; b=q.b?Math.max(0,q.b-FT+4):0; }
  camX=wp+l<=VW?-Math.max(l,Math.round((VW-wp)/2)):Math.max(-l,Math.min(wp-VW+(P.sc==='factory'?20:0),Math.round(cpx-(VW+l)/2)));
  camY=hp+b<=VH?-Math.max(0,Math.round((VH-b-hp)/2)):Math.max(0,Math.min(hp-VH+b+(DLG==='npc'?38:0),Math.round(cpy-12-(VH-b)/2+(DLG==='npc'?38:0))));
}
function drawRiverWheels(t){
  var n=0, cw=function(c){ if(c.type==='wheel'&&c.v!=='steam')n++; }; if(S.inG)withOther(function(){ forCells(cw); }); else forCells(cw); n=Math.min(3,n);
  var PS=[[33*T+11,16*T+8],[33*T+11,17*T+16],[34*T+16,17*T+2]];
  for(var i=n-1;i>=0;i--){ var cx=PS[i][0], cy=PS[i][1]; R(32*T,cy-1,cx-32*T,3,IR); R(32*T,cy-1,cx-32*T,1,IRL); R(32*T,cy-5,4,10,'#8d8776'); R(32*T,cy-5,4,1,'#b9b3a3'); drawWaterWheel(cx,cy,t*1.4+i,11); }
}
/* ---------- village scene: only the order of layers; the art lives in the hooks ----------
   drawGround  - grass, roads, water, square (gfx/10_nature.js)
   drawTrees   - pushes trees (gfx/10_nature.js)          drawProps - stall, board, fences, barn, bench... (gfx/12_props.js)
   drawBuildings - every house, factory, building lot (gfx/20_houses.js) */
function drawGround(sc,t){
  var x0=Math.max(0,Math.floor(camX/T)), y0=Math.max(0,Math.floor(camY/T)), x1=Math.min(sc.w-1,x0+VW/T+1), y1=Math.min(sc.h-1,y0+VH/T+1);
  function bs(x,y){return (x<0||y<0||x>=sc.w||y>=sc.h)?0:sc.base[y*sc.w+x];}
  for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++){
    var b=bs(x,y), px=x*T, py=y*T;
    if(b===0)drawGrass(x,y,px,py); else if(b===2)drawWater(x,y,px,py,t); else if(b===3)drawStone(x,y,px,py);
    else drawPath(x,y,px,py,{n:bs(x,y-1)===0,s:bs(x,y+1)===0,w:bs(x-1,y)===0,e:bs(x+1,y)===0});
  }
}
function drawTrees(dr,sc,t){ var x0=Math.max(0,Math.floor(camX/T)), y0=Math.max(0,Math.floor(camY/T)), x1=Math.min(sc.w-1,x0+VW/T+1), y1=Math.min(sc.h-1,y0+VH/T+1);
  sc.trees.forEach(function(tr){ if(tr.x>=x0-1&&tr.x<=x1+1&&tr.y>=y0-1&&tr.y<=y1+2)dr.push({y:(tr.y+1)*T,f:function(){drawTree(tr.x,tr.y,tr.k);}}); });
}
function drawBuildings(dr,t){
  dr.push({y:8*T,f:function(){drawHouse(3,3,6,5,{door:2,wall:C.wall,chim:!!S.rep.roof,sign:'#e9ddc0'},t); if(ANIM)drawHouseAnim(t); else drawRuin(3,3,6,5);}});
  dr.push({y:8*T,f:function(){drawShop(10,3,t);}});
  dr.push({y:19*T,f:function(){ drawCafe(4,14,t); }});
  dr.push({y:23*T,f:function(){ drawClub(2,19,t); }});
  dr.push({y:8*T,f:function(){drawHouse(27,3,7,5,{door:3,wall:'#cfd2c4',roof:[C.slate,C.slate2,C.slateD],sign:'#e8d8b0',icon:'coin'},t);}});
  if(S.land>=1&&!S.hall){ dr.push({y:19*T,f:function(){ var px=24*T,py=14*T; R(px,py,128,80,C.p3); for(var i=0;i<128;i+=4)R(px+i,py+Math.floor(H(i,1,3)*70),2,1,C.pe);
      R(px+8,py+8,112,64,C.s2); R(px+8,py+8,112,2,C.sl); R(px+8,py+70,112,2,C.sl);
      for(var s=0;s<4;s++){R(px+4+s*40,py+4,2,10,C.woodD);R(px+4+s*40,py+66,2,10,C.woodD);} R(px+4,py+10,120,1,'#e8d8a8'); R(px+96,py+50,20,10,C.woodL); R(px+98,py+40,16,10,C.wood); }}); }
  if(S.land<1){ dr.push({y:19*T,f:function(){ var px=24*T,py=14*T;
      for(var i=0;i<=128;i+=16){R(px+i,py,2,10,C.woodD);R(px+i,py+70,2,10,C.woodD);} R(px,py+3,128,2,C.woodL); R(px,py+73,128,2,C.woodL);
      for(var j=0;j<=80;j+=16){R(px,py+j,2,10,C.woodD);R(px+126,py+j,2,10,C.woodD);}
      R(px+54,py+30,20,14,'#e8d8a8'); R(px+54,py+30,20,1,C.ink); R(px+54,py+43,20,1,C.ink); R(px+60,py+34,8,6,C.roof); R(px+63,py+44,2,10,C.woodD); }}); }
  if(S.hall){ dr.push({y:19*T,f:function(){ drawFactoryBld(24,14,8,5,4,t); drawRiverWheels(t); }}); }
  drawNewBuildings(dr,t);
}
function drawProps(dr,t){
  dr.push({y:7*T,f:function(){ var px=16*T,py=5*T; R(px+2,py+27,80,5,'rgba(0,0,0,0.25)'); R(px,py+14,80,18,C.wood); R(px,py+14,80,3,C.woodL); R(px+2,py+20,76,1,C.woodD);
      for(var i=0;i<80;i+=8){R(px+i,py+2,8,12,(i/8)%2?'#f2ead8':'#b5433a');} R(px,py+13,80,2,'#7e2f28');
      ico('wool',px+4,py+4,12); ico('yarn',px+16,py+4,12); ico('cloth',px+58,py+4,12); R(px+2,py,2,16,C.woodD); R(px+76,py,2,16,C.woodD); }});
  dr.push({y:8*T,f:function(){ var px=22*T,py=7*T; R(px+3,py+14,10,2,'rgba(0,0,0,0.25)'); R(px+7,py+8,2,8,C.woodD); R(px+1,py+1,14,9,C.wood); R(px+2,py+2,12,7,C.woodL); R(px+3,py+3,4,3,'#f2ead8'); R(px+8,py+4,5,3,'#f2ead8'); R(px+5,py+6,3,2,'#e8d8a8'); }});
}
function drawVillage(sc,t){
  drawGround(sc,t);
  var dr=[];
  drawTrees(dr,sc,t); drawBuildings(dr,t); drawProps(dr,t);
  dr.push({y:11*T-1,f:function(){ drawChar('merchant',0,0,29*T+8,11*T-3); }});
  drawVisitors(dr);
  NPCS.forEach(function(n){ if(n.hid)return; if(n.x>=camX-12&&n.x<=camX+VW+12&&n.y>=camY&&n.y<=camY+VH+20)dr.push({y:n.y,f:function(){ if(LOC[n.loc]&&LOC[n.loc].sit&&!n.to&&!n.path.length)drawSit(n.id,n.x,n.y); else drawChar(n.id,n.d,n.w,n.x,n.y);}}); });
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();});
}
function drawHome(sc,t){
  var w=sc.w,h=sc.h,x,y;
  for(y=2;y<h-1;y++)for(x=1;x<w-1;x++)drawFloor(x,y,x*T,y*T);
  if(!S.rep.floor){ for(y=2;y<h-1;y++)for(x=1;x<w-1;x++){ var hh=H(x,y,9); if(hh<0.15){ R(x*T+2,y*T+4,11,7,'#1a120c'); R(x*T+1,y*T+3,13,1,C.woodD); R(x*T+4,y*T+11,6,1,C.woodD); } else if(hh<0.32){ R(x*T+3,y*T+2,9,2,C.woodD); R(x*T+7,y*T+8,1,5,C.woodD); } } }
  for(x=0;x<w;x++){ for(y=0;y<2;y++){R(x*T,y*T,T,T,C.wall); } R(x*T,T,T,T-1,C.wallD); R(x*T,2*T-3,T,3,C.trim); }
  for(y=0;y<h;y++){R(0,y*T,T,T,C.trim);R((w-1)*T,y*T,T,T,C.trim);}
  for(x=0;x<w;x++){ if(x!==5){R(x*T,(h-1)*T,T,T,C.trim);} }
  R(5*T,(h-1)*T,T,T,C.woodD); R(5*T+2,(h-1)*T+2,12,12,C.woodL);
  var bd=9*T; R(bd+1,10,14,22,C.trim); R(bd+2,11,12,21,C.woodD); R(bd+3,12,4,19,C.wood); R(bd+9,12,4,19,C.wood); R(bd+11,22,2,2,C.brass);
  if(!S.rep.roof){ R(T+4,0,20,12,'#1b130d'); R(T+7,3,14,7,'#3a2a1c'); ctx.fillStyle='rgba(255,236,170,0.10)'; ctx.fillRect(T+6,12,16,5*T-6); R(T+4,5*T+9,22,6,'#3d5a76'); R(T+6,5*T+10,18,3,'#5a82a6'); var dy=12+((t*55)%(5*T-4)); R(T+13,Math.round(dy),2,3,'#9cc4e0'); }
  R(5*T+2,T,12,10,C.trim); R(5*T+3,T+1,10,8,'#a8d4e8'); R(5*T+7,T+1,1,8,C.trim); R(5*T+3,T+5,10,1,C.trim);
  R(3*T,T+2,28,4,C.woodD); ico('wool',3*T+1,T-9,12); ico('yarn',3*T+12,T-8,12);
  R(3*T,5*T+4,6*T,3*T-8,'#8c3a3a'); R(3*T+2,5*T+6,6*T-4,3*T-12,'#a84a40'); R(3*T+6,5*T+10,6*T-12,3*T-20,'#8c3a3a');
  var dr=[];
  dr.push({y:3*T,f:function(){ drawStove(6*T,2*T,t); }});
  dr.push({y:4*T,f:function(){ var px=3*T,py=3*T,a=t*((M&&M.type==='spin')||HWON.spin?8:0);
    if(homeHas('mule')){ R(px-4,py+13,22,1,'#3a3a42'); R(px-4,py+15,22,1,'#3a3a42'); R(px-4,py+3,4,10,C.woodD); for(var mi=0;mi<3;mi++)R(px-3,py+4+mi*3,2,2,C.wool);
      var mx=px+2+Math.round(Math.sin(a*0.2)*2+2); R(mx,py+5,10,1,C.woodL); R(mx,py+11,10,2,C.wood); for(var mj=0;mj<5;mj++){ R(mx+1+mj*2,py+6,1,5,'#5c5c66'); R(mx+1+mj*2,py+8,1,3,C.yarn); }
      for(var mk2=0;mk2<3;mk2++)R(px,py+5+mk2*2,mx-px,1,'#f2ead8'); R(mx+1,py+13,2,2,C.ink); R(mx+7,py+13,2,2,C.ink); return; }
    if(homeHas('frame')){ R(px+1,py+1,1,14,C.woodD); R(px+14,py+1,1,14,C.woodD); R(px+1,py+1,14,1,C.woodL); R(px+1,py+14,14,2,C.woodD);
      for(var r2=0;r2<3;r2++){ R(px+3,py+2+r2*2,10,1,r2===1?'#8e8e98':'#5c5c66'); }
      for(var b2=0;b2<4;b2++){ var bx=px+3+b2*3; R(bx,py+8,2,4,C.yarn); R(bx,py+8,2,1,'#c8e0a8'); R(bx,py+7,1,1,'#f2ead8'); }
      circlePts(px+13,py+12,2,C.brass,0.5); R(Math.round(px+13+Math.cos(a)*2),Math.round(py+12+Math.sin(a)*2),1,1,C.ink); R(px+13,py+2,1,8,'#7a5230'); R(px+9,py+14,6,1,C.woodL);
      ico('wool',px-6,py+4,8); return; }
    R(px+2,py+12,12,4,C.wood); R(px+1,py+15,14,1,C.woodD); circlePts(px+6,py+7,6,C.woodL,0.18); circlePts(px+6,py+7,5,C.wood,0.2);
    for(var k=0;k<4;k++){var aa=a+k*1.571; for(var q=1;q<6;q++)R(Math.round(px+6+Math.cos(aa)*q),Math.round(py+7+Math.sin(aa)*q),1,1,C.woodD);} R(px+5,py+6,3,3,C.brass);
    R(px+12,py+4,2,9,C.wall); R(px+10,py+3,5,3,C.yarn); R(px+8,py+7,4,1,C.yarn); }});
  dr.push({y:4*T,f:function(){ var px=7*T,py=2*T+4;
    R(px,py,32,28,'rgba(0,0,0,0.0)'); R(px+1,py,3,28,C.woodD); R(px+28,py,3,28,C.woodD); R(px+1,py,30,4,C.wood); R(px+1,py+22,30,4,C.wood);
    for(var k=5;k<28;k+=(S.rep.loom?2:6))R(px+k,py+4,1,18,C.wall);
    if(S.rep.loom&&homeHas('shuttle')){ R(px+5,py+18,22,5,C.cloth); R(px+5,py+20,22,1,'#4a6fa0');
      R(px+1,py+10,5,5,'#4a3624'); R(px+26,py+10,5,5,'#4a3624'); R(px+1,py+10,5,1,C.woodL); R(px+26,py+10,5,1,C.woodL); R(px+5,py+14,22,1,C.woodD);
      var ssx=px+6+Math.floor(t*((M&&M.type==='weave')||HWON.weave?18:0))%16; R(ssx,py+11,8,2,'#d9a441'); R(ssx,py+11,8,1,'#f2d98a'); R(ssx-1,py+11,1,2,C.ink); R(ssx+8,py+11,1,2,C.ink);
      R(px+15,py+4,1,6,'#a0784a'); R(px+13,py+3,5,2,C.brassD); }
    else if(S.rep.loom){ R(px+5,py+18,22,5,C.cloth); R(px+5,py+20,22,1,'#4a6fa0'); R(px+4+Math.floor(t*((M&&M.type==='weave')||HWON.weave?10:0))%20,py+11,6,3,C.woodD); }
    else{ R(px+14,py+4,2,20,C.ink); R(px+9,py+9,12,2,C.ink); R(px+3,py+26,11,3,C.woodD); R(px+17,py+28,13,2,C.woodL); } }});
  if(S.houseDone)dr.push({y:5*T+14,f:function(){drawDiaryStand(t);}});
  dr.push({y:7*T,f:function(){ var px=T,py=6*T; R(px,py+6,16,10,C.woodD); R(px+1,py+7,14,8,C.wood); R(px+1,py+7,14,2,C.woodL); R(px+6,py+10,4,3,C.brass); R(px,py+5,16,2,C.woodD); R(px+3,py+2,2,5,'#8a8a8a'); R(px+2,py+2,5,2,'#6a6a72'); }});
  dr.push({y:5*T,f:function(){ var px=10*T,py=3*T; R(px+1,py+2,14,30,C.woodD); R(px+2,py+3,12,28,'#e8e0cc'); R(px+2,py+3,12,8,'#f4f0e4'); R(px+2,py+14,12,16,'#a84a40'); R(px+2,py+14,12,2,'#c0584c'); }});
  dr.push({y:7*T,f:function(){ var px=3*T,py=6*T; R(px,py+4,32,12,C.wood); R(px,py+4,32,3,C.woodL); R(px+3,py+10,3,6,C.woodD); R(px+26,py+10,3,6,C.woodD); ico('wool',px+4,py-6,12); ico('yarn',px+18,py-5,12); }});
  hwDraw(dr);
  drawHomeLove(dr,t);
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();});
}
function drawFactory(sc,t){
  var w=sc.w,h=sc.h,x,y;
  for(y=2;y<h-1;y++)for(x=1;x<w-1;x++){ drawFloor(x,y,x*T,y*T); }
  drawBrick(0,0,w*T,2*T,C.br1,C.br2); R(0,2*T-3,w*T,3,C.brm);
  for(x=2;x<w-2;x+=4){ R(x*T+1,5,14,18,C.ink); R(x*T+2,6,12,16,'#9cc4d8'); R(x*T+8,6,1,16,C.ink); R(x*T+2,13,12,1,C.ink); }
  drawBrick(0,2*T,T,(h-2)*T,C.br1,C.br2); drawBrick((w-1)*T,2*T,T,(h-2)*T,C.br1,C.br2);
  for(x=0;x<w;x++){ if(x!==sc.doorX)drawBrick(x*T,(h-1)*T,T,T,C.br1,C.br2); }
  R(sc.doorX*T+1,(h-1)*T+2,14,13,C.woodD);
  var gw=w-2,gh=h-3;
  forCells(function(c,gx,gy){ drawCell(c,gx,gy,(gx+1)*T,(gy+2)*T,t); });
  if(S.tool==='wheel'&&MODE!=='dlg'&&!S.inG){ for(var wy=0;wy<gh;wy++){ if(cell(gw-1,wy))continue; ctx.fillStyle='rgba(134,208,111,0.32)'; ctx.fillRect(gw*T,(wy+2)*T,T,T); R(gw*T,(wy+2)*T,T,1,'#86d06f'); } }
  if(HOV&&HOV[0]>=0&&HOV[1]>=0&&HOV[0]<gw&&HOV[1]<gh){
    var hx=(HOV[0]+1)*T, hy=(HOV[1]+2)*T;
    if(DEF[S.tool]&&!cell(HOV[0],HOV[1])){ctx.globalAlpha=0.55;drawCell(mk(S.tool,S.rot),HOV[0],HOV[1],hx,hy,t);ctx.globalAlpha=1;}
    ctx.strokeStyle='#d09a3a'; ctx.lineWidth=1; ctx.strokeRect(hx+0.5,hy+0.5,T-1,T-1);
  }
  var dr=[];
  S.workers.forEach(function(wk){
    if(wk.cx==null||wk.og)return; var best=null;
    [[0,1],[0,-1],[1,0],[-1,0]].forEach(function(o){ if(best)return; var nx=wk.cx+o[0],ny=wk.cy+o[1]; if(nx<0||ny<0||nx>=gw||ny>=gh)return; var c=cell(nx,ny); if(!c||c.type==='shaft')best=[nx,ny,o]; });
    if(!best)best=[wk.cx,wk.cy,[0,1]];
    var fx=(best[0]+1)*T+8, fy=(best[1]+2)*T+14, face=best[2][1]===1?1:best[2][1]===-1?0:(best[2][0]===1?3:2);
    dr.push({y:fy,f:function(){drawChar(palFor(wk.id),face,0,fx,fy,true);}});
  });
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();});
}
/* light of the day: warm sunset (from ~18:30), then blue night. Multiply keeps the pixel colours rich instead of veiling them */
var TINTK=[[0,255,240,226],[0.05,255,255,255],[0.66,255,255,255],[0.75,255,226,184],[0.82,246,190,158],[0.88,176,150,190],[0.94,120,122,192],[1,100,106,180]];
function drawTint(){
  var f=Math.max(0,Math.min(1,S.dayT/DAY)), out=P.sc==='village'||P.sc==='yard', k=0, q; while(k<TINTK.length-2&&f>TINTK[k+1][0])k++;
  var a=TINTK[k], b=TINTK[k+1], u=(f-a[0])/(b[0]-a[0]), c=[1,2,3].map(function(i){ var v=a[i]+(b[i]-a[i])*u; if(!out)v=255-(255-v)*0.3; return Math.round(v/3)*3; });
  if(c[0]>=253&&c[1]>=253&&c[2]>=253)return;
  ctx.save(); ctx.globalCompositeOperation='multiply'; ctx.fillStyle='rgb('+c.join(',')+')'; ctx.fillRect(0,0,VW,VH); ctx.restore();
}
function drawWorld(t){
  var sc=getScene(P.sc); camFor(sc);
  ctx.fillStyle='#0e0c0a'; ctx.fillRect(0,0,VW,VH);
  ctx.save(); ctx.translate(-camX,-camY);
  if(P.sc==='village')drawVillage(sc,t); else if(P.sc==='home')drawHome(sc,t); else if(P.sc==='yard')drawYard(sc,t); else if(P.sc==='casino')drawCasino(sc,t); else drawFactory(sc,t);
  ctx.restore();
  drawMobMarks(t);
  drawTint();
  if(typeof drawGlow==='function')drawGlow(t);
}
