/* ---------- the village: every house its own silhouette. Anchor = bottom-left of the footprint ---------- */
/* builder's shop, 4x5, door 1: gambrel barn of weathered boards, hoist, timber stack */
SPX.h_shop={w:104,h:112,ox:26,oy:104,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=26,W=64,b=104,cx=x+32,i;
  var g=function(d){ return d<17?d*0.55:9+(d-17)*1.75; };
  /* timber leaning at the left wall is drawn first */
  p.rect(x-1,b-46,W+2,46,INK);
  p.planksH(x,b-46,W,40,RP.woodP,5,4); pxFound(p,x,b-7,W,7,8);
  pxGWall(p,cx,b-88,32,32,g,17,b-42,function(t){ t.planksV(x,b-90,W,50,RP.woodP,5,7); });
  pxBeamH(p,x,b-43,W); p.dark(x,b-40,W,3,0.3); pxBeamV(p,x,b-40,33); pxBeamV(p,x+36,b-40,33); pxBeamV(p,x+61,b-40,33);
  /* loft hatch with hay and a hoist */
  p.rect(cx-8,b-66,17,21,INK); p.rect(cx-7,b-65,15,20,RP.wood[4]); p.rect(cx-6,b-64,13,19,lit?RP.glow[2]:'#2c1a2c'); p.rect(cx-6,b-64,13,3,lit?RP.glow[1]:INK);
  p.planksV(cx-4,b-55,9,9,RP.woodR,3,2); p.rect(cx-4,b-55,9,1,RP.woodR[5]); p.rect(cx-5,b-56,11,1,INK); p.rect(cx-4,b-51,9,1,RP.iron[2]);
  pxChev(p,cx,b-88,37,37,g,18,RP.roofW,3);
  p.rect(cx-2,b-74,5,8,INK); p.rect(cx-1,b-74,3,7,RP.wood[4]); p.rect(cx+1,b-74,1,7,RP.wood[2]); p.ell(cx,b-65,2,2,RP.iron[1]); p.set(cx-1,b-66,RP.iron[4]); p.rect(cx,b-63,1,5,RP.woodP[4]); p.rect(cx-1,b-58,3,1,RP.iron[1]);
  /* door, window, sign */
  pxDoor(p,x+15,b-33,18,33,RP.roofT,{pane:1,lit:lit}); p.dark(x+16,b-32,16,2,0.4);
  pxSash(p,x+42,b-34,17,16,{lit:lit,fr:RP.woodP,nx:2,ny:2});
  p.rect(x+40,b-17,21,5,INK); p.rect(x+41,b-16,19,3,RP.wood[3]); p.rect(x+41,b-16,19,1,RP.wood[5]);
  /* pots of nails and a jug on the shelf */
  p.rect(x+43,b-20,4,4,INK); p.rect(x+44,b-19,2,3,RP.iron[3]); p.rect(x+51,b-21,5,5,INK); p.rect(x+52,b-20,3,4,RP.roofT[3]); p.set(x+52,b-20,RP.roofT[5]);
  /* saw and square hung on the wall under the shelf */
  p.art(x+42,b-11,['bbk.........','b.bwwwwwwwwk','bbkwggggggk.','..kkk.k.k...'],{b:RP.woodR[4],k:INK,w:RP.iron[5],g:RP.iron[4]});
  pxShop(p,x+1,b-40,'tools');
  p.rect(x+2,b-10,9,9,INK); p.planksH(x+3,b-9,7,7,RP.wood,3,2); p.rect(x+3,b-9,7,1,RP.wood[5]);
  pxStep(p,x+13,b-2,22);
  /* stack of boards beside the shop (tile 9,7) */
  [[0,0,17],[1,5,16],[0,10,17],[2,15,14]].forEach(function(q,n){ var X=x-18+q[0],Y=b-5-q[1]; p.rect(X-1,Y-2,q[2]+2,7,INK); p.rect(X,Y-1,q[2],2,RP.woodP[n%2?5:4]); p.rect(X,Y+1,q[2],2,RP.woodP[n%2?3:2]); p.rect(X+q[2]-3,Y+1,3,2,RP.woodP[1]); p.rect(X+3+n*2,Y-1,4,1,RP.woodP[3]); });
  [[-16,-40],[-11,-46],[-7,-37]].forEach(function(q,n){ for(var j=0;j<-q[1]-20;j++){ var X=x+q[0]+Math.round((1-j/(-q[1]-20))*2); p.rect(X-1,b+q[1]+j,6,1,INK); p.rect(X,b+q[1]+j,4,1,RP.woodP[3+n%2]); p.set(X,b+q[1]+j,RP.woodP[5]); p.set(X+3,b+q[1]+j,RP.woodP[1]); } p.rect(x+q[0]+1,b+q[1]-1,6,1,INK); });
  p.outline(); pxTufts(p,x+34,x+64,b+1,5,0.4); pxCast(p,x,b,W,40); }};

/* cafe, 5x5, door 2: blue mansard with dormers, striped awnings, table with cups */
SPX.h_cafe={w:112,h:114,ox:14,oy:106,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=80,b=106,i;
  p.rect(x-1,b-46,W+2,46,INK); p.plaster(x,b-46,W,40,RP.plast,8); pxFound(p,x,b-7,W,7,14);
  p.planksV(x,b-20,W,13,RP.roofB,5,3); p.rect(x,b-21,W,1,RP.roofB[5]); p.rect(x,b-20,W,1,RP.roofB[1]); p.rect(x-1,b-22,W+2,1,INK);
  p.dark(x,b-46,W,6,0.36); p.dark(x,b-40,W,2,0.16); pxQuoin(p,x,b-45,24,HR.white,true); pxQuoin(p,x+W-1,b-45,24,HR.white,false);
  pxChim(p,x+61,b-101,11,22,RP.brick);
  /* mansard: steep curved lower part, flat top with a rail */
  var L=function(t){ return 15-12*Math.pow(t,0.55)+(t>0.86?-(t-0.86)*20:0); };
  pxRoofS(p,x-8,b-87,W+16,41,RP.roofB,{L:L,seed:4,sw:6,sh:5,trim:HR.white});
  for(i=x+10;i<x+W-9;i+=6){ p.rect(i,b-91,1,4,RP.iron[1]); p.set(i,b-92,RP.brass[4]); } p.rect(x+8,b-90,W-15,1,RP.iron[2]);
  /* two dormers with rounded pediments */
  [x+13,x+48].forEach(function(q){ p.rect(q-1,b-71,21,24,INK); p.rect(q,b-70,19,22,HR.white[3]); p.rect(q,b-70,2,22,HR.white[5]); p.rect(q+17,b-70,2,22,HR.white[2]); pxSash(p,q+3,b-68,13,18,{lit:lit,ah:5,nx:2,ny:2,cur:RP.red});
    p.ell(q+9,b-70,14,7,function(X,Y){ return Y>b-70?null:INK; }); p.ell(q+9,b-69,13,6,function(X,Y,u,v){ return Y>b-70?null:v<-0.72?RP.roofB[5]:u<-0.1?RP.roofB[4]:RP.roofB[3]; }); p.rect(q-4,b-70,27,1,INK); p.rect(q-4,b-71,27,1,HR.white[4]); p.rect(q-4,b-69,27,1,RP.roofB[0]); });
  /* ground floor */
  pxSash(p,x+7,b-37,20,17,{lit:lit,nx:3,ny:2,ah:0,cur:RP.roofB}); pxSash(p,x+54,b-37,21,17,{lit:lit,nx:3,ny:2,cur:RP.roofB});
  pxDoor(p,x+31,b-33,18,33,RP.roofB,{pane:1,lit:lit});
  pxAwn(p,x+4,b-43,26,8,RP.red,RP.wool); pxAwn(p,x+51,b-43,27,8,RP.red,RP.wool);
  /* signboard with a bowl over the door */
  p.rect(x+30,b-52,20,17,INK); p.rect(x+31,b-51,18,15,RP.wood[4]); p.rect(x+31,b-51,18,1,RP.wood[5]); p.rect(x+32,b-50,16,13,HR.white[4]); p.rect(x+32,b-50,16,1,HR.white[2]); p.rect(x+31,b-37,18,1,RP.wood[2]); pxIcon(p,'bowl',x+36,b-48);
  pxStep(p,x+29,b-2,22);
  /* laurel tub on the left */
  p.rect(x+13,b-7,10,8,INK); p.rect(x+14,b-6,8,6,RP.woodR[3]); p.rect(x+14,b-6,8,1,RP.woodR[5]); p.rect(x+14,b-3,8,1,RP.iron[2]); pxCrown(p,[[18,b-12,6,6]].map(function(q){ return [x+q[0],q[1],q[2],q[3]]; }),RP.leaf,6);
  /* round table with a cloth, two cups and a stool */
  var tx=x+66,ty=b-11; p.rect(tx-1,ty+4,3,11,INK); p.rect(tx,ty+4,1,10,RP.wood[4]); p.rect(tx-4,ty+13,9,2,INK); p.ell(tx,ty+3,10,3,INK); p.ell(tx,ty+3,9,2.4,HR.white[2]); p.ell(tx,ty,10,4,INK); p.ell(tx,ty,9,3,function(X,Y){ return ((X>>1)+(Y>>1))%2?HR.white[5]:RP.red[5]; });
  p.rect(tx-6,ty-4,5,4,INK); p.rect(tx-5,ty-3,3,2,HR.white[5]); p.set(tx-5,ty-3,RP.wood[2]); p.set(tx-4,ty-3,RP.wood[2]); p.rect(tx+2,ty-5,5,4,INK); p.rect(tx+3,ty-4,3,2,RP.cloth[5]); p.set(tx+3,ty-4,RP.wood[2]); p.set(tx+4,ty-4,RP.wood[2]);
  p.outline(); pxTufts(p,x-2,x+12,b+1,3,0.4); pxCast(p,x,b,W,42); }};

/* counting office, 7x5, door 3: ashlar and brick, portico with a clock */
SPX.h_office={w:142,h:118,ox:14,oy:110,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=112,b=110,cx=x+56,gdB=RP.brass,i;
  pxChim(p,x+10,b-106,11,30,RP.brick); pxChim(p,x+W-21,b-106,11,30,RP.brick);
  var st=RP.stoneW;
  p.rect(x-1,b-66,W+2,66,INK); p.bricks(x,b-64,W,58,RP.brick,6);
  /* rusticated ground floor */
  p.fn(x,b-24,W,24,function(X,Y,u,v){ var r=Math.floor(v/6),k=v%6,q=(u+(r%2)*7)%14; return k===5||q===13?st[1]:k===0||q===0?st[5]:q===12||k===4?st[2]:ph(Math.floor((u+(r%2)*7)/14),r,4)<0.3?st[3]:st[4]; });
  p.rect(x-2,b-31,W+4,1,INK); p.rect(x-2,b-30,W+4,2,st[5]); p.rect(x-2,b-28,W+4,2,st[3]); p.rect(x-2,b-26,W+4,1,st[1]); p.dark(x,b-25,W,2,0.3);
  pxQuoin(p,x,b-62,30,st,true); pxQuoin(p,x+W-1,b-62,30,st,false);
  /* roof with cornice */
  pxRoofS(p,x-7,b-93,W+14,27,RP.roofS,{L:function(t){ return 16*(1-t); },seed:9,sw:5,sh:4,trim:st});
  p.rect(x-5,b-64,W+10,1,INK); p.rect(x-4,b-63,W+8,2,st[4]); for(i=x-3;i<x+W+3;i+=4)p.rect(i,b-61,2,2,st[3]); p.dark(x,b-61,W,4,0.35);
  /* windows: 2 left, 2 right, both floors */
  [5,20,80,95].forEach(function(q){ p.rect(x+q-1,b-59,14,3,st[4]); p.rect(x+q-1,b-59,14,1,st[5]); p.rect(x+q-1,b-56,14,1,RP.brick[0]); pxSash(p,x+q,b-55,12,21,{lit:lit,nx:2,ny:3,cur:q===5||q===95?RP.roofG:null}); pxSash(p,x+q,b-22,12,14,{lit:lit,nx:2,ny:2}); });
  p.rect(x-1,b-5,W+2,5,INK); p.rect(x,b-5,W,3,st[2]); p.rect(x,b-5,W,1,st[4]);
  /* portico: wall behind, columns, entablature, pediment with a clock */
  p.rect(cx-14,b-62,28,60,st[3]); p.plaster(cx-14,b-60,28,58,hMix(st,RP.plast,0.3),3); p.dark(cx-14,b-60,28,58,0.14); p.dark(cx-14,b-60,28,6,0.3);
  p.rect(cx-9,b-56,19,19,INK); p.rect(cx-8,b-55,17,17,gdB[3]); p.rect(cx-8,b-55,17,1,gdB[5]); p.rect(cx+8,b-54,1,16,gdB[1]); p.rect(cx-7,b-54,15,15,RP.roofG[2]); p.rect(cx-7,b-54,15,1,RP.roofG[0]); p.rect(cx-7,b-53,1,14,RP.roofG[1]); pxIcon(p,'coin',cx-4,b-51);
  pxDoor(p,cx-9,b-33,18,33,RP.roofG,{pane:1,lit:lit});
  [cx-19,cx+13].forEach(function(q){ p.rect(q-1,b-62,8,62,INK); for(var j=0;j<54;j++){ p.set(q,b-58+j,st[4]); p.set(q+1,b-58+j,'#fff8e4'); p.set(q+2,b-58+j,st[5]); p.set(q+3,b-58+j,st[4]); p.set(q+4,b-58+j,st[3]); p.set(q+5,b-58+j,st[2]); } [b-61,b-57,b-5].forEach(function(y){ p.rect(q-2,y-1,10,4,INK); p.rect(q-1,y,8,2,st[5]); p.rect(q-1,y+1,8,1,st[3]); }); p.rect(q+6,b-54,2,48,RP.stoneW[1]); });
  p.rect(cx-24,b-70,49,9,INK); p.rect(cx-23,b-69,47,2,'#fff8e4'); p.rect(cx-23,b-67,47,4,st[4]); p.rect(cx-23,b-63,47,1,st[2]);
  for(i=0;i<20;i++){ var hw=Math.round(26*(i+1)/20); p.rect(cx-hw-1,b-90+i,hw*2+3,1,INK); if(i>1){ p.rect(cx-hw+1,b-90+i,hw*2-1,1,st[3]); p.rect(cx-hw+1,b-90+i,3,1,'#fff8e4'); p.rect(cx+hw-3,b-90+i,3,1,st[2]); if(hw>8){ p.set(cx-hw+4,b-90+i,st[1]); p.set(cx+hw-4,b-90+i,st[1]); } } } p.rect(cx-26,b-71,53,1,INK); p.rect(cx-24,b-73,49,2,st[5]);
  p.ell(cx,b-80,8,8,INK); p.ell(cx,b-80,7,7,function(X,Y,u,v){ return u+v<-0.4?RP.brass[5]:u+v>0.5?RP.brass[2]:RP.brass[3]; }); p.ell(cx,b-80,5,5,lit?RP.glow[5]:HR.white[5]); [[0,-4],[4,0],[0,4],[-4,0]].forEach(function(q){ p.set(cx+q[0],b-80+q[1],RP.wood[2]); }); p.line(cx,b-80,cx,b-83,INK); p.line(cx,b-80,cx+2,b-79,INK);
  /* wide steps */
  p.rect(cx-21,b-3,43,7,INK); p.rect(cx-20,b-3,41,2,RP.stone[5]); p.rect(cx-20,b-1,41,1,RP.stone[2]); p.rect(cx-20,b,41,1,RP.stone[4]); p.rect(cx-20,b+1,41,2,RP.stone[2]);
  p.outline(); pxTufts(p,x-2,x+34,b+1,3,0.3); pxTufts(p,x+80,x+112,b+1,4,0.3); pxCast(p,x,b,W,46); }};

/* H1, the Banks family (carpenter): jettied timber cross-wing on the right, low porch side on the left */
SPX.h_h1={w:96,h:98,ox:14,oy:90,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=64,b=90,i,pl=RP.plast;
  p.rect(x-1,b-40,W+2,40,INK); p.plaster(x,b-40,W,34,pl,5); pxFound(p,x,b-7,W,7,21); p.dark(x,b-40,W,6,0.36);
  pxBeamV(p,x,b-38,31); pxBeamV(p,x+12,b-38,31); pxBeamH(p,x,b-10,40); pxBrace(p,x+3,b-12,x+9,b-24);
  pxRoofS(p,x-6,b-65,46,27,RP.roofR,{L:function(t){ return 5*(1-t); },R:function(){ return 0; },seed:12});
  pxChim(p,x+6,b-76,9,18);
  /* cross-wing: brick below, close timbering above */
  p.rect(x+35,b-36,31,36,INK); p.bricks(x+36,b-35,28,29,RP.brick,8); pxFound(p,x+36,b-7,28,7,3);
  p.rect(x+31,b-44,37,9,INK); var cx=x+49,g=function(d){ return d*1.1; };
  pxGWall(p,cx,b-71,16,16,g,12,b-37,function(t){ t.plaster(x+30,b-80,40,46,pl,4); for(i=x+33;i<x+68;i+=6){ t.rect(i,b-80,2,46,RP.wood[2]); t.rect(i,b-80,1,46,RP.wood[4]); } });
  p.rect(x+32,b-45,1,9,INK); p.rect(x+66,b-45,1,9,INK);
  pxBeamH(p,x+32,b-38,35); p.rect(x+32,b-35,35,1,INK); for(i=0;i<4;i++){ p.rect(x+34+i*10,b-35,3,3,INK); p.rect(x+34+i*10,b-35,2,2,RP.wood[4]); } p.dark(x+36,b-33,28,3,0.4);
  pxSash(p,cx-6,b-50,13,12,{lit:lit,fr:RP.woodP,nx:3,ny:2,cur:RP.yarn});
  pxChev(p,cx,b-71,22,21,g,13,RP.roofR,8);
  pxSash(p,x+42,b-29,16,17,{lit:lit,fr:RP.woodP,nx:2,ny:2}); 
  /* door with a little hood */
  pxDoor(p,x+15,b-32,18,32,RP.woodG,{pane:1,lit:lit}); p.rect(x+13,b-37,22,5,INK); p.rect(x+14,b-36,20,1,RP.roofR[5]); p.rect(x+14,b-35,20,2,RP.roofR[3]); for(i=x+17;i<x+34;i+=4)p.rect(i,b-36,1,3,RP.roofR[1]); p.dark(x+16,b-31,16,2,0.35);
  pxStep(p,x+13,b-2,22);
  /* trestle with a plank and a hand saw */
  p.art(x+36,b-13,['...ppppppppppppppppppp....','..pqqqqqqqqqqqqqqqqqqqq...','..kkkkkkkkkkkkkkkkkkkkkk..','....bdk............bdk....','....bdk............bdk....','...bdkbd..........bdkbd...','...bdk.bd.........bdk.bd..','..bdkbbbbd.......bdkbbbbd.','..bdk...bd.......bdk...bd.','.bdk....bdk.....bdk....bdk','.bdk....bdk.....bdk....bdk'],{p:RP.woodP[5],q:RP.woodP[3],b:RP.wood[4],d:RP.wood[2],k:INK}); p.rect(x+42,b-5,14,2,RP.woodP[4]); p.set(x+44,b-1,RP.woodP[5]); p.set(x+50,b,RP.woodP[4]); p.set(x+55,b-1,RP.woodP[5]);
  p.outline(); pxTufts(p,x-2,x+12,b+1,3,0.6); pxCast(p,x,b,W,36); }};

/* H2, the Coopers: tall brick cottage with chimneys at both ends and barrels */
SPX.h_h2={w:96,h:98,ox:14,oy:90,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=64,b=90,i,rr=hMix(RP.roofW,RP.roofS,0.2);
  pxChim(p,x+2,b-76,10,26,RP.brick); pxChim(p,x+W-12,b-76,10,26,RP.brick);
  p.rect(x-1,b-44,W+2,44,INK); p.bricks(x,b-44,W,38,RP.brick,17); pxFound(p,x,b-7,W,7,31); p.dark(x,b-44,W,6,0.38);
  pxQuoin(p,x,b-42,35,RP.stoneW,true); pxQuoin(p,x+W-1,b-42,35,RP.stoneW,false);
  pxRoofS(p,x-5,b-70,W+10,27,rr,{L:function(t){ return 9*(1-t); },seed:22,trim:HR.white});
  /* shed dormer with two lights */
  p.rect(x+17,b-62,30,15,INK); p.rect(x+18,b-61,28,13,HR.white[3]); pxSash(p,x+20,b-59,11,10,{lit:lit,nosill:1,nx:2,ny:2}); pxSash(p,x+33,b-59,11,10,{lit:lit,nosill:1,nx:2,ny:2}); p.rect(x+18,b-49,28,1,HR.white[1]);
  p.fn(x+13,b-67,38,8,function(X,Y,u,v){ var k=Math.round((7-v)*0.5); if(u<k||u>37-k)return null; if(u===k||u===37-k||v===0||v===7)return INK; return v===1?rr[5]:v===6?rr[1]:(u+(v>3?3:0))%6===0?rr[1]:rr[v<4?4:3]; });
  /* stone string and keystoned windows */
  pxSash(p,x+40,b-34,15,18,{lit:lit,nx:2,ny:3,cur:RP.gold}); p.rect(x+39,b-37,17,3,RP.stoneW[4]); p.rect(x+39,b-37,17,1,RP.stoneW[5]); p.rect(x+46,b-38,4,4,RP.stoneW[5]); p.rect(x+49,b-37,1,3,RP.stoneW[2]);
  [x+36,x+56].forEach(function(q){ p.rect(q-1,b-34,5,19,INK); p.rect(q,b-33,3,17,RP.roofB[3]); p.rect(q,b-33,1,17,RP.roofB[4]); for(i=b-31;i<b-17;i+=2)p.rect(q+1,i,2,1,RP.roofB[2]); });
  p.rect(x+13,b-37,22,37,INK); p.rect(x+14,b-36,20,36,HR.white[4]); p.rect(x+14,b-36,1,36,HR.white[5]); p.rect(x+32,b-36,2,36,HR.white[2]); p.rect(x+14,b-36,20,1,HR.white[5]); pxDoor(p,x+15,b-33,18,33,RP.roofB,{pane:1,lit:lit}); p.rect(x+11,b-40,26,4,INK); p.rect(x+12,b-39,24,1,HR.white[5]); p.rect(x+12,b-38,24,1,HR.white[2]);
  pxStep(p,x+13,b-2,22);
  pxBarrel(p,x+38,b-12,11,14); pxBarrel(p,x+51,b-12,11,14); pxBarrel(p,x+1,b-11,10,12);
  p.outline(); pxTufts(p,x+34,x+66,b+2,3,0.3); pxCast(p,x,b,W,38); }};

/* H3, the Hartleys: field stone, long catslide roof, oriel window, ivy */
SPX.h_h3={w:98,h:102,ox:16,oy:94,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=16,W=64,b=94,i,cx=x+40,g=function(d,s){ return s<0?d*0.93:d*1.5; };
  pxChim(p,x+49,b-77,9,28,RP.stoneW);
  p.rect(x-1,b-28,W+2,28,INK); p.stones(x,b-34,W,34,RP.stoneW,7,3);
  pxGWall(p,cx,b-78,40,24,g,17,b-6,function(t){ t.stones(x,b-84,W,80,RP.stoneW,7,3); });
  p.rect(x,b-34,W,28,'#00000000');
  pxClip(p,function(t){ t.rect(x+18,b-66,W-18,24,INK); t.plaster(x+18,b-65,W-18,23,RP.plast,6); [24,33,42,51,60].forEach(function(q){ pxBeamV(t,x+q-6,b-66,23); }); },function(i,j){ return i>=x&&i<x+W&&j>=b-78+Math.round(g(Math.abs(i-cx),i<cx?-1:1))+16; });
  pxBeamH(p,x+16,b-43,W-16); p.dark(x+16,b-40,W-16,3,0.3); p.rect(x+W,b-40,1,38,INK); p.rect(x-1,b-20,1,20,INK);
  for(i=x;i<x+W;i++){ var y0=b-78+Math.round(g(Math.abs(i-cx),i<cx?-1:1))+17; p.dark(i,y0,1,4,0.34); }
  p.rect(x,b-2,W,1,RP.stoneW[0]);
  pxChev(p,cx,b-78,45,28,g,18,RP.roofG,5);
  pxSash(p,cx-6,b-55,13,11,{lit:lit,fr:RP.woodP,nx:2,ny:2,cur:RP.roofP});
  /* oriel: three-sided bay with its own tiled hood */
  var ox=x+39; p.rect(ox-2,b-33,24,25,INK); p.rect(ox-1,b-32,22,23,RP.wood[3]); p.rect(ox-1,b-32,22,1,RP.wood[5]); pxSash(p,ox+3,b-32,14,17,{lit:lit,nosill:1,fr:RP.woodP,nx:3,ny:3}); p.rect(ox-1,b-31,4,15,INK); p.rect(ox,b-30,2,13,lit?RP.glow[4]:RP.glass[4]); p.rect(ox,b-24,2,1,RP.wood[2]); p.rect(ox+17,b-31,4,15,INK); p.rect(ox+18,b-30,2,13,lit?RP.glow[2]:RP.glass[2]); p.rect(ox+18,b-24,2,1,RP.wood[1]);
  p.planksV(ox,b-15,20,6,RP.wood,4,2); p.rect(ox-1,b-16,22,1,RP.wood[5]);
  for(i=0;i<8;i++){ var k=Math.round((7-i)*0.7); p.rect(ox-4+k,b-40+i,28-k*2,1,INK); p.rect(ox-3+k,b-40+i,26-k*2,1,i===7?INK:RP.roofG[i===0?0:i<3?5:i<5?4:3]); if(i>1&&i<7)for(var q=ox+k+(i>4?2:0);q<ox+22-k;q+=5)p.set(q,b-40+i,RP.roofG[1]); }
  p.rect(ox+1,b-9,18,2,INK); p.rect(ox+4,b-8,12,2,RP.stoneW[2]);
  pxDoor(p,x+15,b-31,18,31,RP.roofG,{pane:1,lit:lit}); p.rect(x+13,b-34,22,4,INK); p.rect(x+14,b-33,20,2,RP.wood[4]); p.rect(x+14,b-33,20,1,RP.wood[5]); p.rect(x+14,b-32,20,1,RP.wood[2]);
  pxStep(p,x+13,b-2,22); pxLamp(p,x+8,b-25,lit);
  p.outline(); pxIvy(p,x+58,b-46,9,48,7); pxTufts(p,x-2,x+12,b+1,3,0.7); pxTufts(p,x+36,x+58,b+1,6,0.8); pxCast(p,x,b,W,40); }};

/* H4, the Fosters' farm: thatch with eyebrow dormers, whitewashed cob */
SPX.h_h4={w:100,h:100,ox:16,oy:92,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=16,W=64,b=92,i,ww=hMix(HR.white,RP.plast,0.45);
  pxChim(p,x+44,b-77,11,22,RP.stoneW);
  p.rect(x-1,b-46,W+2,46,INK); p.plaster(x,b-46,W,41,ww,9); p.stones(x,b-9,W,9,RP.stone,6,5); p.rect(x,b-10,W,1,ww[2]);
  for(i=0;i<W;i++)p.rect(x+i,b-10,1,1+Math.floor(ph(i>>2,2,6)*4),ww[2]);
  var brow=function(i){ var a=0; [x+11,x+50].forEach(function(c){ var d=Math.abs(i-c); if(d<13)a=Math.max(a,(Math.cos(d/13*Math.PI)+1)*5.5); }); return a; };
  p.dark(x,b-46,W,14,0.12);
  pxSash(p,x+5,b-47,12,14,{lit:lit,fr:RP.woodP,nx:2,ny:2}); pxSash(p,x+44,b-47,12,14,{lit:lit,fr:RP.woodP,nx:2,ny:2});
  var yb=function(i){ return b-36-brow(i)-(i<x?0:0); };
  for(i=x;i<x+W;i++)p.dark(i,Math.round(yb(i))+1,1,4,0.34);
  pxThatch(p,x-9,x+W+8,function(i){ var d=Math.min(i-(x-9),x+W+8-i); return b-71+(d<16?Math.pow((16-d)/16,2.2)*34:0)-1.5*Math.cos((i-x)/64*Math.PI*2); },yb,11);
  pxSash(p,x+40,b-26,17,14,{lit:lit,fr:RP.woodP,nx:3,ny:2,cur:RP.gold});
  pxDoor(p,x+15,b-31,18,31,RP.wood,{lit:lit}); p.rect(x+16,b-16,16,2,INK); p.rect(x+17,b-15,14,1,RP.wood[5]); if(lit){ p.rect(x+18,b-28,12,12,RP.glow[3]); p.rect(x+18,b-28,12,3,RP.glow[2]); p.rect(x+18,b-20,12,4,RP.glow[4]); } else { p.rect(x+18,b-28,12,12,'#3a2030'); p.rect(x+18,b-28,12,3,INK); p.rect(x+24,b-21,5,5,RP.wood[2]); }
  pxStep(p,x+13,b-1,22);
  /* milk churn, sheaf and pitchfork */
  p.art(x+36,b-13,['...kkk...','..kgwgk..','...kgk...','..kwggk..','.kwwggdk.','.kwgggdk.','.kkkkkkk.','.kwgggdk.','.kwgggdk.','.kwgggdk.','.kwggddk.','..kkkkk..'],{k:INK,w:RP.iron[5],g:RP.iron[4],d:RP.iron[2]});
  for(i=0;i<16;i++){ var u=i/15,h=Math.round(16*Math.sqrt(1-Math.pow(u*2-1,2)*0.85)); for(var j=0;j<h;j++){ var bs=u<0.3?4:u<0.7?3:2; if((i+(j>>2))%4===0)bs--; if(j>h-3)bs=5; p.set(x+48+i,b+1-j,RP.gold[bs]); } p.set(x+48+i,b+1-h,INK); } p.rect(x+48,b-6,16,2,RP.wood[3]); p.rect(x+48,b-6,8,1,RP.wood[5]);
  for(i=0;i<24;i++)p.rect(x+63-(i>>3),b-i,1,1,RP.wood[4]); p.rect(x+57,b-26,7,1,RP.iron[2]); [57,60,63].forEach(function(q){ p.rect(x+q,b-31,1,5,RP.iron[1]); });
  p.outline(); pxTufts(p,x-2,x+12,b+1,3,0.8); pxTufts(p,x+34,x+48,b+1,6,0.6);
  /* ginger cat dozing on the ridge */
  p.art(x+14,b-79,['.k.....k..........','kok...kok.........','kookkkookkkkkk....','kododododoodoodkk.','kogooogokoodoodook','koowkwookoodoodook','kowwwwwokoooodddok','.kwwwwwkwwkddddddk','..kkkkkkkkkkkkkkk.'],{k:INK,o:RP.leafO[4],d:RP.leafO[2],w:RP.wool[5],g:RP.leaf[2]});
  pxCast(p,x,b,W,38); }};

/* school, 4x4, door 1: white weatherboard hall, belfry over the porch */
SPX.h_school={w:98,h:104,ox:14,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=64,b=96,i,cx=x+24,w=HR.white,g=function(d){ return d*1.05; };
  p.rect(x-1,b-40,W+2,40,INK); p.planksH(x,b-40,W,34,w,4,2); p.bricks(x,b-7,W,7,RP.brick,3); p.rect(x,b-7,W,1,RP.stoneW[4]); p.dark(x,b-40,W,6,0.32);
  pxRoofS(p,x-6,b-65,W+12,27,RP.roofP,{L:function(t){ return 6*(1-t); },seed:31,trim:w});
  /* slim bellcote on the hall ridge: narrow, so people on the lane behind stay visible */
  var tx=x+47; p.rect(tx-6,b-65,12,5,INK); p.rect(tx-5,b-64,10,2,w[5]); p.rect(tx-5,b-62,10,2,w[2]); p.rect(tx-5,b-73,10,8,INK); p.rect(tx-4,b-72,2,7,w[5]); p.rect(tx+2,b-72,2,7,w[3]); p.rect(tx-2,b-72,4,7,'#33244a');
  p.rect(tx-1,b-71,2,1,RP.gold[2]); p.rect(tx-1,b-70,2,2,RP.gold[4]); p.rect(tx-2,b-68,4,2,RP.gold[4]); p.set(tx-1,b-70,RP.gold[5]); p.rect(tx+1,b-68,1,2,RP.gold[2]); p.rect(tx-1,b-66,2,1,RP.gold[1]);
  for(i=0;i<5;i++){ p.rect(tx-1-i,b-77+i,2+i*2,1,RP.roofP[i===4?1:3]); p.rect(tx-1-i,b-77+i,1+(i>>1),1,RP.roofP[5]); p.set(tx+i,b-77+i,RP.roofP[1]); } p.set(tx-1,b-79,RP.brass[5]); p.set(tx-1,b-78,RP.brass[3]); p.set(tx,b-78,RP.brass[2]);
  /* tall arched windows of the hall */
  [x+46].forEach(function(q){ pxSash(p,q-2,b-34,16,24,{lit:lit,ah:8,nx:2,ny:3}); });
  /* front porch bay */
  p.rect(cx-19,b-44,39,44,INK); p.planksH(cx-18,b-44,37,37,w,4,6); p.bricks(cx-18,b-7,37,7,RP.brick,5); p.rect(cx-18,b-7,37,1,RP.stoneW[4]);
  pxGWall(p,cx,b-67,18,18,g,12,b-40,function(t){ t.planksH(cx-18,b-76,37,40,w,4,6); });
  p.rect(cx-19,b-44,1,44,INK); p.rect(cx+19,b-44,1,44,INK); p.rect(cx-18,b-43,2,36,w[5]); p.rect(cx+17,b-43,2,36,w[2]);
  pxChev(p,cx,b-67,23,23,g,13,RP.roofP,2,w);
  p.ell(cx,b-44,6,6,INK); p.ell(cx,b-44,5,5,w[4]); p.ell(cx,b-44,4,4,lit?RP.glow[3]:RP.glass[3]); p.rect(cx,b-48,1,9,w[3]); p.rect(cx-4,b-44,9,1,w[3]); p.set(cx-2,b-46,lit?RP.glow[5]:RP.glass[5]);
  pxDoor(p,cx-9,b-32,18,32,RP.roofP,{pane:1,lit:lit}); p.rect(cx-11,b-35,22,4,INK); p.rect(cx-10,b-34,20,1,w[5]); p.rect(cx-10,b-33,20,1,w[3]);
  pxStep(p,cx-11,b-2,22);
  /* slate with chalk marks leaning on the wall, hopscotch ball */
  p.rect(x+48,b-10,13,11,INK); p.rect(x+49,b-9,11,9,RP.wood[4]); p.rect(x+50,b-8,9,7,RP.roofS[1]); p.rect(x+51,b-6,3,1,w[4]); p.rect(x+52,b-7,1,3,w[4]); p.rect(x+55,b-7,3,1,w[4]); p.rect(x+55,b-5,3,1,w[4]); p.rect(x+51,b-3,6,1,w[2]);
  p.outline(); pxTufts(p,x-2,x+12,b+1,3,0.5); pxTufts(p,x+38,x+66,b+1,6,0.5); pxCast(p,x,b,W,36); }};

/* doctor, 4x4, door 1: mint stucco town house, parapet, bow window */
SPX.h_doctor={w:92,h:104,ox:14,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=64,b=96,i,m=HR.mint,w=HR.white,cx=x+44;
  pxChim(p,x+1,b-77,6,26,RP.brick);
  pxRoofS(p,x+9,b-67,W-11,15,RP.roofT,{L:function(t){ return 11*Math.pow(1-t,0.8); },seed:41,sw:5,sh:4});
  /* round dormer */
  p.ell(x+36,b-58,7,7,INK); p.ell(x+36,b-58,6,6,w[4]); p.ell(x+36,b-58,4,4,INK); p.ell(x+36,b-58,3,3,function(X,Y,u,v){ return lit?RP.glow[v<0?3:4]:RP.glass[u+v<0?4:3]; }); p.rect(x+36,b-61,1,7,w[2]); p.rect(x+33,b-58,7,1,w[2]);
  p.rect(x-1,b-52,W+2,52,INK); p.plaster(x,b-50,W,46,m,5); p.rect(x,b-6,W,6,RP.stone[3]); p.rect(x,b-6,W,1,RP.stone[5]); p.rect(x,b-1,W,1,RP.stone[1]);
  pxQuoin(p,x,b-46,40,w,true); pxQuoin(p,x+W-1,b-46,40,w,false);
  /* parapet with cornice and urns */
  p.rect(x-3,b-54,W+6,8,INK); p.rect(x-2,b-53,W+4,2,w[5]); p.rect(x-2,b-51,W+4,3,w[3]); p.rect(x-2,b-48,W+4,1,w[1]); for(i=x;i<x+W;i+=4)p.rect(i,b-49,2,1,w[1]); p.dark(x,b-46,W,3,0.32);
  [x+10,x+W-6].forEach(function(q){ p.rect(q-1,b-61,7,8,INK); p.rect(q,b-60,5,2,w[5]); p.rect(q,b-58,4,2,w[4]); p.rect(q+1,b-56,3,2,w[2]); });
  /* upper floor */
  [x+42].forEach(function(q){ [q-4,q+15].forEach(function(s){ p.rect(s-1,b-46,5,12,INK); p.rect(s,b-45,3,10,RP.roofT[3]); p.rect(s,b-45,1,10,RP.roofT[5]); for(i=b-43;i<b-36;i+=2)p.rect(s+1,i,2,1,RP.roofT[1]); }); pxSash(p,q,b-46,15,11,{lit:lit,nx:3,ny:2}); });
  /* bow window with a copper hood */
  p.rect(cx-12,b-24,27,19,INK); for(i=-11;i<=13;i++){ var c=(i+11)%6,k=Math.abs(i-1)/12; p.rect(cx+i,b-23,1,10,c===0?w[k<0.5?5:3]:lit?RP.glow[i<-4?4:i<6?3:2]:RP.glass[i<-4?4:i<6?3:2]); p.rect(cx+i,b-13,1,7,w[i<-6?5:i<5?4:i<10?3:2]); p.rect(cx+i,b-18,1,1,w[3]); p.set(cx+i,b-13,w[5]); if(c===3)p.rect(cx+i,b-10,1,4,w[2]); }
  p.fn(cx-13,b-29,29,6,function(X,Y,u,v){ var k=Math.round(Math.pow((5-v)/5,2)*7); if(u<k||u>28-k)return null; if(u===k||u===28-k||v===0||v===5)return INK; return RP.roofT[u<9?5:u<18?4:2]; });
  /* bottles in the window */
  p.rect(cx-7,b-17,3,4,RP.red[3]); p.set(cx-6,b-18,RP.red[4]); p.rect(cx+1,b-17,3,4,RP.leaf[3]); p.set(cx+2,b-18,RP.leaf[4]); p.rect(cx+7,b-17,3,4,RP.cloth[3]); p.set(cx+8,b-18,RP.cloth[4]);
  /* door case with a fanlight */
  p.rect(x+12,b-37,24,37,INK); p.rect(x+13,b-36,22,36,w[4]); p.rect(x+13,b-36,1,36,w[5]); p.rect(x+33,b-36,2,36,w[2]); pxDoor(p,x+15,b-30,18,30,RP.roofT,{lit:lit}); p.ell(x+24,b-30,8,5,function(X,Y,u,v){ return Y>b-31?null:u*u+v*v>0.72?INK:(X===x+24||Math.abs(u)>0.4&&Math.abs(Math.abs(u)-Math.abs(v))<0.14)?w[4]:lit?RP.glow[3]:RP.glass[3]; });
  pxSign(p,x-1,b-34,13,13,w); pxIcon(p,'cross',x+1,b-30);
  pxStep(p,x+13,b-2,22);
  p.outline(); pxTufts(p,x+1,x+11,b+1,2,0.6); pxTufts(p,x+36,x+64,b+1,6,0.4); pxCast(p,x,b,W,30,2); }};

/* butcher, 4x4, door 1: half-hipped slate roof, smokehouse stack, shop front with hams */
SPX.h_butcher={w:96,h:104,ox:14,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=64,b=96,i,cx=x+32,st=hMix(RP.stone,RP.stoneW,0.5),g=function(d){ return d<9?0:(d-9)*0.82; };
  p.rect(x-1,b-44,W+2,44,INK); p.stones(x,b-44,W,44,st,7,13);
  pxGWall(p,cx,b-67,32,32,g,14,b-38,function(t){ t.plaster(x,b-80,W,40,RP.plast,4); [-26,-14,12,24].forEach(function(q){ t.rect(cx+q,b-80,3,40,RP.wood[2]); t.rect(cx+q,b-80,1,40,RP.wood[4]); }); });
  pxBeamH(p,x,b-41,W); p.dark(x,b-38,W,3,0.3);
  pxSash(p,cx-9,b-54,15,11,{lit:lit,fr:RP.woodP,nx:2,ny:2,cur:RP.red});
  pxChev(p,cx,b-67,38,38,g,15,HR.slateB,7);
  /* clipped front of the ridge */
  p.fn(cx-13,b-67,27,12,function(X,Y,u,v){ var hw=9+v*0.28; if(Math.abs(u-13)>hw)return null; var c=(v)%4,q=(u+(Math.floor(v/4)%2)*3)%5; return v<1?HR.slateB[5]:c===3?HR.slateB[1]:q===4?HR.slateB[2]:HR.slateB[c===0?5:4]; }); p.rect(cx-13,b-55,27,1,INK); p.rect(cx-13,b-56,27,1,RP.wood[4]);
  /* smokehouse stack at the right */
  p.rect(x+50,b-77,8,24,INK); p.bricks(x+51,b-75,6,24,RP.brickD,5); p.rect(x+55,b-75,2,24,RP.brickD[1]); p.rect(x+49,b-78,10,5,INK); p.rect(x+50,b-77,8,2,RP.brickD[5]); p.rect(x+50,b-75,8,1,RP.brickD[2]); p.rect(x+52,b-77,4,1,INK);
  p.fn(x+46,b-60,16,19,function(X,Y,u,v){ var k=Math.max(0,4-v); if(u<k||u>15-k)return null; if(u===k||u===15-k||v<4&&(u<k+2||u>13-k)||v===18)return v<4&&u!==k&&u!==15-k?RP.stoneW[u<8?5:2]:INK; return null; }); p.bricks(x+47,b-56,14,14,RP.brickD,5); p.rect(x+59,b-56,2,14,RP.brickD[1]); p.rect(x+51,b-60,6,4,RP.brickD[3]); p.rect(x+47,b-56,14,1,RP.brickD[5]);
  /* shop front: window, board, awning, meat */
  p.rect(x+35,b-31,28,20,INK); p.rect(x+36,b-30,26,18,lit?RP.glow[3]:'#4a2436'); p.rect(x+36,b-30,26,3,lit?RP.glow[1]:INK); p.rect(x+36,b-26,26,1,RP.iron[3]);
  p.art(x+37,b-26,['..k......k......k......k.','..k......k......k......k.','.rrk...rrrrk...rrk...pppk','rprk..rprrrrk.rprk..pwppk','rprk..rprrrrk.rprk..pppek','.rrk..rrrrrek..rrk..ppek.','.wk....rreek...wk...wwk..','.wk.....wk.....wk...wk...'],{k:INK,r:RP.red[3],p:RP.red[5],w:RP.wool[5],e:RP.red[1]});
  p.rect(x+34,b-12,30,6,INK); p.rect(x+35,b-11,28,2,RP.woodP[5]); p.rect(x+35,b-9,28,2,RP.woodP[2]); 
  p.rect(x+42,b-14,8,3,RP.red[4]); p.rect(x+43,b-14,3,1,RP.red[5]); p.rect(x+42,b-12,8,1,INK); p.rect(x+53,b-14,6,2,RP.wool[4]);
  pxAwn(p,x+33,b-39,33,8,RP.red,RP.wool);
  pxDoor(p,x+15,b-32,18,32,RP.woodR,{pane:1,lit:lit}); p.rect(x+13,b-36,20,5,INK); p.rect(x+14,b-35,18,3,st[4]); p.rect(x+14,b-35,18,1,st[5]);
  pxSign(p,x-1,b-37,13,13,RP.plast); pxIcon(p,'ham',x+1,b-33);
  pxStep(p,x+13,b-2,22);
  /* chopping block with a cleaver */
  p.rect(x+1,b-9,11,11,INK); p.planksV(x+2,b-6,9,7,RP.wood,3,4); p.rect(x+2,b-8,9,2,RP.woodP[4]); p.rect(x+4,b-7,4,1,RP.woodP[2]); p.art(x+3,b-15,['..kkkk','.kwwwk','.kwggk','b.kgk.','.bkk..'],{k:INK,w:RP.iron[5],g:RP.iron[4],b:RP.wood[4]});
  p.outline(); pxTufts(p,x+36,x+64,b+1,6,0.4); pxCast(p,x,b,W,38); }};

/* wheelwright, 4x4, door 1: plank barn with a lean-to forge, wheels everywhere */
SPX.h_wheel={w:102,h:104,ox:20,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=20,W=64,b=96,i,cx=x+20,r=RP.woodR,g=function(d,s){ return s<0||d<14?d:14+(d-14)*0.3; };
  pxChim(p,x+47,b-73,11,34,RP.stoneW);
  p.rect(x-1,b-36,W+2,36,INK); p.planksV(x,b-40,42,40,HR.barn,5,6);
  pxGWall(p,cx,b-70,20,44,g,14,b-4,function(t){ t.planksV(x,b-84,42,84,HR.barn,5,6); t.stones(x+42,b-60,24,60,RP.stoneW,7,9); });
  p.rect(x,b-4,W,4,RP.stone[2]); p.rect(x,b-4,W,1,RP.stone[4]);
  pxBeamH(p,x,b-39,41); pxBeamV(p,x,b-42,38); pxBeamV(p,x+39,b-48,44); p.dark(x+3,b-36,36,2,0.3);
  /* loft: spare wheel as a sign over the door */
  /* open forge */
  p.rect(x+43,b-33,20,30,INK); p.rect(x+44,b-32,18,28,'#2a1828'); p.rect(x+43,b-35,21,3,INK); p.rect(x+43,b-34,20,1,RP.wood[4]);
  p.rect(x+46,b-14,14,10,RP.brickD[2]); p.bricks(x+46,b-14,14,10,RP.brickD,3); p.rect(x+46,b-15,14,1,INK); p.ell(x+53,b-17,6,3,RP.glow[1]); p.ell(x+53,b-17,4,2,RP.glow[3]); p.rect(x+51,b-18,4,1,RP.glow[5]); p.light(x+44,b-26,18,9,0.10); p.light(x+47,b-23,12,6,0.14);
  p.rect(x+47,b-30,1,6,RP.iron[3]); p.rect(x+50,b-30,1,4,RP.iron[4]); p.rect(x+56,b-30,1,7,RP.iron[3]); p.rect(x+55,b-24,3,1,RP.iron[4]); p.rect(x+59,b-30,1,4,RP.iron[3]);
  pxChev(p,cx,b-70,26,51,g,15,RP.roofW,13);
  pxWheel(p,cx,b-45,6,0.2);
  pxDoor(p,x+15,b-33,18,33,RP.woodG,{pane:1,lit:lit}); 
  pxSash(p,x+4,b-32,9,12,{lit:lit,fr:RP.woodP,nx:2,ny:2});
  pxStep(p,x+13,b-2,22);
  pxShop(p,x+47,b-50,'wheel');
  pxWheel(p,x+3,b-8,9,0.1); pxWheel(p,x-7,b-7,8,0.5); 
  /* anvil on a block */
  p.art(x+40,b-10,['kkkkkkkkkk..','kwwwwwwwgkk.','.kkggggdk...','...kgdk.....','..kkkkkk....','..kbbbak....','..kbbbak....','..kbbbak....','..kbbbak....','..kkkkkk....'],{k:INK,w:RP.iron[5],g:RP.iron[3],d:RP.iron[2],b:RP.wood[4],a:RP.wood[2]});
  p.outline(); pxTufts(p,x+34,x+42,b+1,6,0.6); pxCast(p,x,b,W,34); }};

/* the Red Ace club, 3x4, door 2: narrow, bell-shaped purple mansard, gilt trim */
SPX.h_club={w:80,h:104,ox:14,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=48,b=96,i,cx=x+24,gd=RP.gold,w=hMix(RP.plast,RP.stoneW,0.3);
  pxChim(p,x+35,b-77,8,20,RP.brickD);
  p.rect(x-1,b-46,W+2,46,INK); p.plaster(x,b-46,W,40,w,6); p.planksV(x,b-17,W,12,RP.velvet,4,3); p.rect(x,b-18,W,1,gd[4]); p.rect(x,b-17,W,1,gd[1]); p.rect(x,b-5,W,5,RP.stone[2]); p.rect(x,b-5,W,1,RP.stone[4]); p.dark(x,b-46,W,7,0.4); p.dark(x,b-39,W,2,0.18);
  pxRoofS(p,x-7,b-73,W+14,27,RP.roofP,{L:function(t){ return t<0.72?15-8*Math.pow(t/0.72,0.5)*0.9:7.8*Math.pow((1-t)/0.28,1.6); },seed:51,sw:5,sh:4,trim:gd});
  for(i=x+10;i<x+W-15;i+=4){ p.rect(i,b-77,1,4,RP.iron[1]); p.set(i,b-78,gd[4]); } p.rect(x+8,b-75,W-21,1,RP.iron[2]);
  /* round eye window with a heart */
  p.ell(cx,b-60,10,10,INK); p.ell(cx,b-60,9,9,function(X,Y,u,v){ return u+v<-0.3?gd[5]:u+v>0.6?gd[2]:gd[4]; }); p.ell(cx,b-60,7,7,INK); p.ell(cx,b-60,6,6,lit?RP.glow[4]:HR.white[5]); pxIcon(p,'heart',cx-4,b-64);
  /* windows with crimson curtains */
  pxSash(p,x+4,b-40,13,20,{lit:lit,ah:6,nx:2,ny:2,cur:RP.red,fr:gd}); pxSash(p,x+20,b-40,10,20,{lit:lit,ah:5,nx:0,ny:2,cur:RP.red,fr:gd});
  pxDoor(p,x+32,b-32,16,32,RP.velvet,{lit:lit}); p.rect(x+36,b-24,8,8,INK); p.art(x+37,b-23,['r..r..','rrrrr.','rrrrr.','.rrr..','..r...'],{r:RP.red[4]});
  pxAwn(p,x+30,b-39,20,6,RP.red,gd);
  /* lantern on a post by the wall */
  pxStep(p,x+30,b-2,18);
  p.outline(); p.rect(x-6,b-26,3,28,INK); p.rect(x-5,b-26,1,27,RP.iron[3]); p.rect(x-8,b+1,7,2,INK); pxLamp(p,x-7,b-35,lit);
  pxTufts(p,x+2,x+28,b+1,4,0.4); pxCast(p,x,b,W,38); }};
