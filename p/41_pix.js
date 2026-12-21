/* ---------- pixel art helpers ---------- */
var cvs=null, ctx=null, camX=0, camY=0;
function R(x,y,w,h,c){ ctx.fillStyle=c; ctx.fillRect(Math.round(x),Math.round(y),w,h); }
function H(x,y,s){ var n=(x*374761393+y*668265263+(s||0)*2147483647)|0; n=Math.imul(n^(n>>>13),1274126177); return ((n^(n>>>16))>>>0)/4294967296; }
var C={
  g1:'#79b33f',g2:'#6ea538',g3:'#84bd47',gd:'#5d8f2f',
  p1:'#c8a56a',p2:'#bf9b60',p3:'#d1b077',pe:'#9c7a46',
  w1:'#4f93c7',w2:'#5aa0d2',wr:'#8cc6ea',wd:'#3d78a8',
  s1:'#b9b3a3',s2:'#aaa493',sl:'#8d8776',
  f1:'#b98a55',f2:'#a97b49',fs:'#8f6538',
  wall:'#d8c7a0',wallD:'#c4b186',trim:'#7a5a3a',
  br1:'#a8533a',br2:'#97462f',brm:'#6e3a2a',
  roof:'#a0452f',roof2:'#8c3a27',roofD:'#6e2c1e',
  slate:'#5a6270',slate2:'#4b525e',slateD:'#383d47',
  wood:'#8a5a2e',woodD:'#6b4423',woodL:'#a8844f',
  wool:'#e9ddc0',yarn:'#9fc27e',cloth:'#6f9bd6',brass:'#d9a441',brassD:'#8a6a2c',
  ink:'#2a1c14',leaf1:'#3f7d34',leaf2:'#4f9140',leaf3:'#2f6528',trunk:'#6b4423'
};
function circlePts(cx,cy,r,col,step){
  for(var a=0;a<6.283;a+=step||0.25){ R(Math.round(cx+Math.cos(a)*r),Math.round(cy+Math.sin(a)*r),1,1,col); }
}

/* sprites: 12x16 characters, built from palette letters */
var ROWS={
  down:['....cccc....','...cccccc...','..cccccccc..','..hssssssh..','..ssessess..','..ssssssss..','...ssssss...','..vvvvvvvv..','.avvvwwvvva.','.avvvwwvvva.','.svvvvvvvvs.','...vvkkvv...'],
  up:['....cccc....','...cccccc...','..cccccccc..','..hhhhhhhh..','..hhhhhhhh..','..hhhhhhhh..','...hhhhhh...','..vvvvvvvv..','.avvvvvvvva.','.avvvvvvvva.','.svvvvvvvvs.','...vvkkvv...'],
  side:['....cccc....','...cccccc...','..ccccccccc.','..hhssssss..','..hhsssses..','..hhssssss..','...hssss....','...vvvvvv...','...vvwwvva..','...vvwwvva..','...vvvvvvs..','...vkkvvv...']
};
var LEGS={
  down:[['...pppppp...','...pp..pp...','...pp..pp...','..bbb..bbb..'],['...pppppp...','..pp....pp..','..pp....pp..','.bbb....bbb.']],
  up:[['...pppppp...','...pp..pp...','...pp..pp...','..bbb..bbb..'],['...pppppp...','..pp....pp..','..pp....pp..','.bbb....bbb.']],
  side:[['...pppppp...','....pppp....','....pppp....','...bbbbb....'],['...pppppp...','...pp..pp...','...pp..pp...','..bbb..bbb..']]
};
var PALS={
  player:{c:'#6b4f35',h:'#4a3220',s:'#f0c89a',e:'#2a1a10',v:'#3f6fb0',w:'#f2ead8',a:'#e8e0cc',p:'#5a4630',b:'#2a1c14',k:'#d09a3a'},
  merchant:{c:'#a6372a',h:'#6b4a2a',s:'#e8b98a',e:'#2a1a10',v:'#5a8a4a',w:'#f2ead8',a:'#e8e0cc',p:'#4a4038',b:'#2a1c14',k:'#d09a3a'}
};
var VESTS=['#a6372a','#7a5aa8','#c08a2a','#2f8a8a','#8a4a6a','#5a7a3a'];
function palFor(id){
  if(!PALS['w'+id]){ var v=VESTS[id%VESTS.length]; PALS['w'+id]={c:'#4b4b52',h:'#3a2a1c',s:'#e8b98a',e:'#2a1a10',v:v,w:'#e8e0cc',a:'#d8d0bc',p:'#4a4038',b:'#2a1c14',k:'#b0b0b0'}; }
  return 'w'+id;
}
var SPR={}, APS={};
function hsh(str){ var h=7; for(var i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))>>>0; return h; }
function apFor(pal){
  if(APS[pal])return APS[pal];
  var p=PALS[pal], hh=hsh(pal), ap;
  if(pal==='player') ap={skin:p.s,hair:'#5a3a22',hs:'short',coat:'#4a78b8',shirt:'#e8e0cc',pants:'#5a4630',boots:'#2e2018',vest:'#7a5a3a'};
  else if(pal==='merchant') ap={skin:p.s,hair:'#3a2a1c',hs:'short',hat:'top',hatc:'#26262e',coat:'#a6372a',shirt:'#f0ece0',pants:'#2e2e38',boots:'#1a1410',apron:'#e8dfc4',stache:1};
  else{
    var k=hh%7, woman=(k===2||k===5), hairs=['#3a2a1c','#6b4a2a','#2a1a10','#9a5a2a','#8a8a8a'];
    ap={skin:p.s,hair:p.h,hs:woman?'bun':'short',coat:p.v,shirt:p.w,pants:p.p,boots:p.b};
    if(woman){ ap.skirt=p.v; ap.hat='bonnet'; ap.hatc='#efe6d0'; ap.apron='#efe6d0'; ap.hair=hairs[hh%5]; }
    else{
      var hk=hh%5; ap.hat=hk===0?'cap':hk===1?'flat':hk===2?null:null; ap.hatc=p.c; ap.vest=VESTS[hh%6];
      if(pal.charAt(0)==='w'){ ap.coat='#7a6a52'; ap.apron=null; ap.hat='cap'; ap.hatc=VESTS[hh%6]; ap.vest=null; }
      if(hk===3)ap.stubble=1; if(hk===4){ap.beard=p.h;}
    }
  }
  return (APS[pal]=ap);
}
var WALKF=[0,1,0,3];
function drawChar(pal,d,w,fx,fy){
  var dir=d===1?'up':d===0?'down':'side', flip=d===3;
  var fr=w>0?WALKF[((Math.floor(w*2)%4)+4)%4]:0, bob=(fr===1||fr===3)?0:0;
  var key=pal+dir+fr, s=SPR[key]; if(!s)s=SPR[key]=buildChar(apFor(pal),dir,fr);
  R(fx-5,fy-2,10,3,'rgba(0,0,0,0.22)');
  var x=Math.round(fx-12), y=Math.round(fy-CHFOOT);
  if(flip){ctx.save();ctx.translate(x+CHW,y);ctx.scale(-1,1);ctx.drawImage(s,0,0);ctx.restore();} else ctx.drawImage(s,x,y);
}

function drawSit(pal,fx,fy){
  var key=pal+'side0', s=SPR[key]; if(!s)s=SPR[key]=buildChar(apFor(pal),'side',0);
  R(fx-6,fy-1,12,3,'rgba(0,0,0,0.22)');
  var x=Math.round(fx-12), y=Math.round(fy-CHFOOT)+4;
  ctx.drawImage(s,0,0,CHW,CHH-7,x,y,CHW,CHH-7);
  R(fx+2,fy-6,7,3,'#3a2c1e');
}
/* ground tiles */
function drawGrass(x,y,px,py){
  var h=H(x,y,1); R(px,py,T,T,h<0.34?C.g1:h<0.67?C.g2:C.g3);
  var t=H(x,y,2);
  if(t<0.25){ var ox=Math.floor(H(x,y,3)*11)+2, oy=Math.floor(H(x,y,4)*9)+4; R(px+ox,py+oy,1,3,C.gd); R(px+ox+2,py+oy+1,1,2,C.gd); }
  else if(t>0.93){ var fx=Math.floor(H(x,y,5)*11)+2, fy=Math.floor(H(x,y,6)*11)+2, k=H(x,y,7);
    R(px+fx,py+fy,2,2,k<0.33?'#f4e04d':k<0.66?'#f4f4f4':'#e87aa0'); R(px+fx,py+fy+2,1,2,C.gd); }
}
function drawPath(x,y,px,py,gb){
  var h=H(x,y,8); R(px,py,T,T,h<0.34?C.p1:h<0.67?C.p2:C.p3);
  for(var i=0;i<3;i++){R(px+Math.floor(H(x,y,10+i)*14),py+Math.floor(H(x,y,20+i)*14),1,1,C.pe);}
  if(gb){ if(gb.n)R(px,py,T,1,C.pe); if(gb.s)R(px,py+15,T,1,C.pe); if(gb.w)R(px,py,1,T,C.pe); if(gb.e)R(px+15,py,1,T,C.pe); }
}
function drawWater(x,y,px,py,t){
  R(px,py,T,T,(x+y)%2?C.w1:C.w2);
  var o=Math.floor(t*6+x*3+y*5)%16; R(px+o,py+4,5,1,C.wr); R(px+(o+8)%16,py+11,4,1,C.wr);
}
function drawStone(x,y,px,py){
  R(px,py,T,T,(x+y)%2?C.s1:C.s2); R(px,py+7,T,1,C.sl); R(px+(y%2?4:11),py,1,8,C.sl); R(px+(y%2?11:4),py+8,1,8,C.sl);
}
function drawFloor(x,y,px,py){
  R(px,py,T,T,(x+y)%2?C.f1:C.f2); R(px,py+15,T,1,C.fs); R(px+(y%2?5:11),py,1,16,C.fs);
}
function drawBrick(px,py,w,h,col1,col2){
  R(px,py,w,h,col1);
  for(var y=0;y<h;y+=4){ R(px,py+y+3,w,1,C.brm); for(var x=((y/4)%2)*4;x<w;x+=8){ R(px+x,py+y,1,3,C.brm); } if(y%8===0)R(px+2,py+y,3,2,col2); }
}

/* trees, houses */
function drawTree(tx,ty,k){
  var px=tx*T, py=ty*T; R(px+3,py+13,10,3,'rgba(0,0,0,0.2)'); R(px+6,py+8,4,8,C.trunk); R(px+6,py+8,1,8,'#523416');
  var c1=k<0.5?C.leaf1:C.leaf2;
  R(px+1,py-6,14,12,c1); R(px+3,py-9,10,4,c1); R(px-1,py-2,18,6,c1);
  R(px+3,py-5,4,3,C.leaf2); R(px+9,py,4,3,C.leaf3); R(px+1,py+3,6,2,C.leaf3);
}
function smoke(x,y,t){
  for(var i=0;i<3;i++){ var u=((t*0.4+i/3)%1), a=0.5*(1-u); ctx.fillStyle='rgba(235,235,235,'+a.toFixed(2)+')'; ctx.fillRect(Math.round(x+Math.sin(u*5+i)*3-1),Math.round(y-u*22),3+Math.round(u*3),3+Math.round(u*3)); }
}
function signIcon(k,x,y){
  var I=C.ink;
  if(k==='tools'){ R(x+1,y+6,1,1,'#7a5230'); R(x+2,y+5,1,1,'#7a5230'); R(x+3,y+4,1,1,'#7a5230'); R(x+4,y+3,1,1,'#7a5230'); R(x+3,y+1,4,2,'#6a6a72'); R(x+6,y+1,1,3,'#8a8a92');
    R(x+5,y+7,4,1,'#8a8a92'); R(x+5,y+6,1,1,'#8a8a92'); R(x+7,y+6,1,1,'#8a8a92'); R(x+8,y+5,1,2,'#7a5230'); }
  else if(k==='bowl'){ R(x+1,y+4,7,1,I); R(x+1,y+5,7,2,'#f2ead8'); R(x+2,y+7,5,1,'#cfc4a8'); R(x+2,y+4,5,1,'#c9893a'); R(x+3,y+1,1,2,'#cfc4a8'); R(x+5,y,1,3,'#cfc4a8'); }
  else if(k==='coin'){ R(x+2,y,5,1,'#b8862e'); R(x+1,y+1,7,6,'#e0b04a'); R(x+2,y+7,5,1,'#b8862e'); R(x+1,y+1,1,6,'#b8862e'); R(x+3,y+2,3,1,'#7a5520'); R(x+3,y+2,1,4,'#7a5520'); R(x+2,y+4,3,1,'#7a5520'); R(x+3,y+6,4,1,'#7a5520'); }
  else if(k==='bell'){ R(x+4,y,1,1,I); R(x+3,y+1,3,1,'#e0b04a'); R(x+2,y+2,5,3,'#e0b04a'); R(x+1,y+5,7,1,'#e0b04a'); R(x+1,y+6,7,1,'#b8862e'); R(x+4,y+7,1,1,I); R(x+3,y+2,1,3,'#f2d98a'); }
  else if(k==='cross'){ R(x+3,y+1,3,7,'#3a8a5a'); R(x+1,y+3,7,3,'#3a8a5a'); }
  else if(k==='ham'){ R(x+2,y+2,5,5,'#b5433a'); R(x+1,y+3,1,3,'#b5433a'); R(x+7,y+3,1,3,'#b5433a'); R(x+3,y+3,2,2,'#e8a89a'); R(x+6,y+1,2,1,'#f2ead8'); R(x+7,y,1,1,'#f2ead8'); }
  else if(k==='wheel'){ R(x+2,y,5,1,'#6b4f35'); R(x+2,y+8,5,1,'#6b4f35'); R(x,y+2,1,5,'#6b4f35'); R(x+8,y+2,1,5,'#6b4f35'); R(x+1,y+1,1,1,'#6b4f35'); R(x+7,y+1,1,1,'#6b4f35'); R(x+1,y+7,1,1,'#6b4f35'); R(x+7,y+7,1,1,'#6b4f35');
    R(x+4,y+1,1,7,'#8a6a48'); R(x+1,y+4,7,1,'#8a6a48'); R(x+3,y+3,3,3,'#b88a50'); }
  else if(k==='spool'){ R(x+1,y,7,1,'#6b4f35'); R(x+1,y+7,7,1,'#6b4f35'); R(x+2,y+1,5,6,'#f2ead8'); R(x+2,y+2,5,1,'#cfc4a8'); R(x+2,y+4,5,1,'#cfc4a8'); R(x+7,y+3,2,1,'#f2ead8'); }
}
function drawHouse(bx,by,bw,bh,o,t){
  var px=bx*T, py=by*T, W=bw*T, Hh=bh*T, roofH=Math.round(Hh*0.46), wy=py+roofH-2;
  R(px+2,py+Hh-3,W,5,'rgba(0,0,0,0.25)');
  R(px,wy,W,Hh-roofH+2,o.wall);
  for(var x=0;x<=W-2;x+=T){R(px+x,wy,2,Hh-roofH+2,C.trim);} R(px+W-2,wy,2,Hh-roofH+2,C.trim);
  R(px,py+Hh-3,W,3,'#8d8776');
  // windows
  var wins=Math.max(1,Math.floor((bw-2)/2));
  for(var i=0;i<bw;i++){ if(i===o.door||(i>=o.door-0&&i<=o.door))continue; if(i%2===1||bw<=4){ var wx=px+i*T+2, wyy=py+Hh-T-6; R(wx,wyy,12,11,C.trim); R(wx+1,wyy+1,10,9,o.lit?'#ffd36a':'#a8d4e8'); R(wx+5,wyy+1,1,9,C.trim); R(wx+1,wyy+4,10,1,C.trim); R(wx+1,wyy+1,3,2,o.lit?'#fff0b0':'#d8eef8'); if(o.lit){ R(wx-1,wyy+11,14,2,'rgba(255,210,110,0.35)'); } } }
  // door
  var dx=px+o.door*T; R(dx+1,py+Hh-28,14,28,C.trim); R(dx+2,py+Hh-27,12,27,C.woodD); R(dx+3,py+Hh-26,4,25,C.wood); R(dx+9,py+Hh-26,4,25,C.wood); R(dx+11,py+Hh-10,2,2,C.brass);
  // roof
  var rc=o.roof||[C.roof,C.roof2,C.roofD];
  R(px-3,py,W+6,roofH,rc[0]);
  for(var y=0;y<roofH-3;y+=4){ for(var x=-3;x<W+3;x+=6){ R(px+x+((y/4)%2)*3,py+y,5,3,rc[1]); } R(px-3,py+y+3,W+6,1,rc[2]); }
  R(px-3,py+roofH-3,W+6,3,rc[2]);
  if(o.chim){ var cx=px+W-18; R(cx,py-10,8,14,C.br1); R(cx,py-10,8,2,C.brm); smoke(cx+4,py-10,t); }
  if(o.sign&&o.icon){ var sx=px+o.door*T+16, sy=py+Hh-31; R(sx,sy+1,1,10,C.woodD); R(sx,sy,4,1,C.woodD); R(sx+1,sy+1,13,12,C.ink); R(sx+2,sy+2,11,10,o.sign); signIcon(o.icon,sx+3,sy+3); }
  else if(o.sign){ var sx=px+o.door*T+16; R(sx,py+Hh-26,1,6,C.woodD); R(sx+1,py+Hh-27,9,8,o.sign); R(sx+1,py+Hh-27,9,1,C.ink); R(sx+1,py+Hh-20,9,1,C.ink); }
}
function drawFactoryBld(bx,by,bw,bh,door,t){
  var px=bx*T, py=by*T, W=bw*T, Hh=bh*T, wy=py+22;
  R(px+2,py+Hh-3,W,5,'rgba(0,0,0,0.25)');
  drawBrick(px,wy,W,Hh-22,C.br1,C.br2);
  R(px,py+Hh-4,W,4,'#6e6a60');
  for(var i=0;i<bw;i++){ if(i===door)continue; if(i%2===0){ var wx=px+i*T+3, wyy=py+Hh-T-12; R(wx,wyy,10,14,C.ink); R(wx+1,wyy+1,8,12,'#9cc4d8'); R(wx+4,wyy+1,1,12,C.ink); R(wx+1,wyy+6,8,1,C.ink); } }
  var dx=px+door*T; R(dx,py+Hh-26,16,26,C.ink); R(dx+1,py+Hh-25,14,25,C.woodD); R(dx+2,py+Hh-24,6,24,C.wood); R(dx+8,py+Hh-24,6,24,C.wood); R(dx+13,py+Hh-12,2,2,C.brass);
  // sawtooth roof
  var n=Math.floor(W/32);
  for(var k=0;k<n;k++){ var sx=px+k*32; R(sx,py+6,32,18,C.slate); for(var y=0;y<18;y+=3){R(sx,py+6+y,32,1,C.slate2);} R(sx,py+6,3,18,C.slateD); R(sx+3,py+6,2,18,'#7e90a0'); R(sx+5,py+6,2,18,C.slate2); }
  R(px-2,py+22,W+4,3,C.slateD);
  var cx=px+10; R(cx,py-26,10,34,C.br1); R(cx,py-26,10,3,C.brm); R(cx+8,py-26,2,34,C.br2); smoke(cx+5,py-26,t); smoke(cx+5,py-26,t+0.5);
  R(px+W-30,py+Hh-40,22,8,'#e8d8a8'); R(px+W-30,py+Hh-40,22,1,C.ink); R(px+W-30,py+Hh-33,22,1,C.ink); R(px+W-26,py+Hh-38,14,3,C.brassD);
}
function drawWaterWheel(cx,cy,t,r){
  R(cx-r,cy+r-2,2*r,3,'rgba(0,0,0,0.2)');
  circlePts(cx,cy,r,C.woodD,0.12); circlePts(cx,cy,r-1,C.wood,0.12);
  for(var k=0;k<8;k++){ var a=t*0.9+k*Math.PI/4; for(var q=2;q<r;q++){R(Math.round(cx+Math.cos(a)*q),Math.round(cy+Math.sin(a)*q),1,1,C.woodL);}
    R(Math.round(cx+Math.cos(a)*r)-1,Math.round(cy+Math.sin(a)*r)-1,3,3,C.wd); }
  R(cx-1,cy-1,3,3,C.brass);
}
