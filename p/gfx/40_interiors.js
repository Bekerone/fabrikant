/* ---------- interiors: the home and the mill hall. Prefix in* / SPX.in_* ----------
   Static backgrounds (walls, floor, wall decor, rug) are one cached sprite per state; furniture = sprites; light = stepped spots */
var IFL=['#54302a','#81503a','#a06c47','#b37f53','#c18f60','#d3a775'];            /* floor boards, calmer than furniture wood */
var ISG=['#2c3a38','#3f554b','#577361','#749077','#96ad8c','#c0cfab'];            /* sage paint of the wainscot */
var IFG=['#83735f','#9c8b75','#a99882','#ae9d87','#b4a48d','#bdad96'];            /* flagstones of the mill: calm on purpose */
var IFD=['#3f3947','#524b58','#5b5461','#5f5865','#655e6a','#6f6872'];            /* flagstones, Graves */
var IBR=['#442630','#643a3c','#7a4842','#845047','#8d594d','#9d6a5a'];            /* muted mill brick */
var IBD=['#281a28','#392634','#453040','#4c3646','#543d4c','#634b58'];
/* draw into a sub-buffer, outline it, paste it: every object keeps its own contour */
function inSub(p,x,y,w,h,f,col,sel){ var q=new Px(w,h); f(q); q.outline(col,sel); p.blit(q,x,y); return p; }
/* floor of long boards: butt joints, nails, grain, knots */
function inBoards(p,x,y,w,h,r,bh,seed){ var row,n=Math.ceil(h/bh); for(row=0;row<n;row++){ var cx=-Math.floor(ph(row,seed,1)*38),k=0; while(cx<w){ var len=34+Math.floor(ph(row,k,seed+2)*34),b=ph(row,k,seed+3),base=b<0.22?2:3,x0=cx,x1=cx+len; cx=x1;
    for(var j=0;j<bh;j++)for(var i=Math.max(0,x0);i<Math.min(w,x1);i++){ var yy=row*bh+j; if(yy>=h)continue; var c=r[base];
      if(j===bh-1)c=r[1]; else if(i===x1-1)c=r[1]; else if(j===0)c=r[base+1]; else if(i===x0)c=r[base+1]; else { var g=ph((i+j*5)>>3,row*bh+j,seed+k*5+9); if(g<0.17)c=r[base-1]; else if(g>0.88)c=r[base+1]; }
      p.set(x+i,y+yy,c); }
    var ny=y+row*bh; [x0+2,x1-3].forEach(function(q){ if(q>=0&&q<w){ if(ny+2<y+h)p.set(x+q,ny+2,r[0]); if(ny+bh-3<y+h)p.set(x+q,ny+bh-3,r[0]); } });
    if(b>0.55&&bh>5){ var kx=x0+9+Math.floor(b*97%(len-18)); if(kx>1&&kx<w-5){ p.rect(x+kx,ny+3,4,2,r[1]); p.set(x+kx+1,ny+3,r[0]); p.set(x+kx+2,ny+4,r[2]); p.rect(x+kx-2,ny+2,3,1,r[2]); p.rect(x+kx+3,ny+5,3,1,r[2]); } }
    k++; } } }
/* top of a cut wall: a timber plate seen from above. side: l r b */
function inCap(p,x,y,w,h,r,seed,vert){ p.rect(x,y,w,h,r[2]); p.fn(x,y,w,h,function(i,j,u,v){ var a=vert?u:v,b=vert?v:u,g=ph(a+3,(b+a*3)>>3,seed); return g<0.13?r[1]:g>0.9?r[3]:null; }); }
/* soft stepped light spot on the scene */
function inGlow(cx,cy,rx,ry,col,a){ cx=Math.round(cx); cy=Math.round(cy); for(var k=0;k<3;k++){ var X=Math.round(rx*(1-k*0.27)),Y=Math.round(ry*(1-k*0.27)); ctx.fillStyle='rgba('+col+','+(a*(k?0.8:1)).toFixed(3)+')'; for(var y=-Y;y<=Y;y++){ var q=Math.round(X*Math.sqrt(Math.max(0,1-(y*y)/((Y+0.4)*(Y+0.4))))/2)*2; if(q>0)ctx.fillRect(cx-q,cy+y,q*2,1); } } }
/* fire: w x h, hot core, 4 frames */
function inFire(p,x,y,w,h,f){ var g=RP.glow; for(var i=0;i<w;i++){ var m=1-Math.abs(i-(w-1)/2)/(w/2+0.6),hh=Math.max(1,Math.round(h*(0.35+0.65*m)*(0.62+0.5*ph(i>>1,f,77)))); for(var j=0;j<hh;j++){ var u=j/hh; p.set(x+i,y+h-1-j,u>0.78?g[1]:u>0.5?g[2]:u>0.22?g[3]:m>0.55?g[5]:g[4]); } } }
function inKey(){ var f=S.dayT/DAY; return f>0.76?'n':f>0.64?'e':'d'; }

/* ===== small wall things ===== */
function inFrame(p,x,y,w,h,r,fill){ p.rect(x,y,w,h,INK); p.rect(x+1,y+1,w-2,h-2,r[3]); p.rect(x+1,y+1,w-2,1,r[5]); p.rect(x+1,y+1,1,h-2,r[4]); p.rect(x+1,y+h-2,w-2,1,r[2]); p.rect(x+2,y+2,w-4,h-4,INK); fill(x+2,y+2,w-4,h-4); }
function inLandscape(p,x,y,w,h){ p.rect(x,y,w,h,RP.water[4]); p.rect(x,y,w,1,RP.water[3]); p.ell(x+w-3,y+2,1,1,RP.glow[4]); p.fn(x,y,w,h,function(i,j,u,v){ var a=h*0.55-Math.sin(u*0.55)*1.6,b=h*0.74+Math.sin(u*0.7+2)*1.1; return v>b?(v>b+1?RP.grass[2]:RP.grass[4]):v>a?RP.leaf[2]:null; }); }
function inBook(p,x,y,h,r){ p.rect(x,y,3,h,r[2]); p.rect(x,y,1,h,r[4]); p.rect(x+2,y,1,h,r[1]); p.rect(x,y+2,3,1,RP.gold[4]); }
function inSkein(p,x,y,r){ p.art(x,y,['.4543.','354332','543421','434212','324121','.2111.'],{1:r[1],2:r[2],3:r[3],4:r[4],5:r[5]}); }
/* interior window with panes, sill, curtains; k: d e n */
function inWindow(p,x,y,w,h,k,cur){ var W=RP.woodP,mx=x+(w>>1);
  p.rect(x,y,w,h,INK); p.rect(x+1,y+1,w-2,h-2,W[3]); p.rect(x+1,y+1,w-2,1,W[5]);
  var s=k==='n'?['#141a3c','#1c2650','#27356a']:k==='e'?['#e88a4a','#f4b05c','#fbd27c']:[RP.glass[3],RP.glass[4],RP.glass[5]];
  p.fn(x+2,y+2,w-4,h-4,function(i,j,u,v){ return k==='n'?(ph(i,j,8)>0.94?'#e8ecd8':v<4?s[0]:s[1]):(u+v)%9<2?s[2]:v>h-9?(k==='e'?s[0]:RP.grass[4]):v>h-10?(k==='e'?RP.velvet[4]:RP.leaf[3]):s[1]; });
  p.rect(x+2,y+2,w-4,1,k==='n'?s[0]:RP.glass[2]); p.rect(mx,y+2,1,h-4,W[2]); p.rect(x+2,y+(h>>1),w-4,1,W[2]); p.set(mx,y+(h>>1),W[4]);
  p.rect(x-2,y+h-1,w+4,3,INK); p.rect(x-1,y+h-1,w+2,1,W[5]); p.rect(x-1,y+h,w+2,1,W[2]);
  if(cur){ p.rect(x-4,y-2,w+8,2,INK); p.rect(x-3,y-2,w+6,1,RP.brass[3]); p.set(x-4,y-2,RP.brass[5]); p.set(x+w+3,y-2,RP.brass[4]);
    [0,1].forEach(function(s2){ for(var j=0;j<h+1;j++){ var wd=j<h*0.55?5-Math.floor(j/4):4+(j>h-3?1:0); for(var i=0;i<wd;i++){ var X=s2?x+w+1-i:x-2+i,c=i===wd-1?cur[1]:i%3===0?cur[s2?3:4]:i%3===1?cur[3]:cur[2]; if(j===0)c=cur[2]; p.set(X,y-1+j,c); } p.set(s2?x+w+2:x-3,y-1+j,INK); } p.rect(s2?x+w-3:x-2,y+Math.floor(h*0.55),5,1,RP.gold[4]); }); } }
/* plank door in a deep frame */
function inDoor(p,x,y,w,h,r,k){ var F=RP.wood; p.rect(x-1,y,w+2,h,INK); p.rect(x,y+1,w,h-1,F[3]); p.rect(x,y+1,w,1,F[5]); p.rect(x,y+1,1,h-1,F[4]); p.rect(x+w-1,y+1,1,h-1,F[1]); p.rect(x+2,y+3,w-4,h-3,INK); p.planksV(x+3,y+4,w-6,h-4,r,3,x); p.rect(x+3,y+4,w-6,1,r[1]);
  [y+7,y+h-6].forEach(function(j){ p.rect(x+3,j,w-7,2,RP.iron[1]); p.rect(x+3,j,w-7,1,RP.iron[3]); });
  p.rect(x+w-6,y+16,2,3,RP.brass[2]); p.set(x+w-6,y+16,RP.brass[5]); }
/* one big slab c x h: joint on the top/left, faint lit edge, a few worn clusters */
function inSlab(p,x,y,w,h,r,s){ var b=ph(s,1,5),B=b<0.3?2:b>0.75?4:3; p.fn(x,y,w,h,function(i,j,u,v){ if(u===0||v===0)return r[1]; if((u===1&&v===1)||(u===w-1&&(v===1||v===h-1))||(u===1&&v===h-1))return r[2]; if(v===1||u===1)return r[B+1]; return ph((i+j)>>2,j>>1,s)<0.03?r[B-1]:r[B]; }); }
/* ===== HOME background 192x144. o: roof 0/1, floor 0/1, light d/e/n ===== */
SPX.in_home={w:288,h:176,ox:0,oy:0,opts:['11d'],draw:function(p,f,o){ o=o||'11d'; var roof=o[0]==='1',flr=o[1]==='1',k=o[2],W=RP.wood,i,j,poor=!roof||!flr; p.rect(0,0,288,176,INK);
  inBoards(p,16,32,256,128,IFL,8,4); inBoards(p,144,160,16,16,IFL,8,9);
  if(!flr)inRuinFloor(p);
  /* wallpaper */
  var A=RP.plast; p.fn(16,5,256,16,function(x,y,u,v){ var s=u%12,q=Math.floor(u/12); var c=(u%6)===0?A[2]:A[3]; if((u%6)===3)c=A[4]; var yy=(v+(q%2)*5)%10; if(yy===1&&s===5)c=RP.red[4]; if(yy===2&&(s===4||s===6))c=RP.red[4]; if(yy===2&&s===5)c=RP.gold[4]; if(yy===3&&s===5)c=RP.red[3]; if((yy===4&&s===5)||(yy===5&&(s===4||s===5))||(yy===4&&s===7))c=ISG[3]; return c; });
  if(poor)inRuinWall(p,roof);
  /* cornice, chair rail, panels, skirting */
  p.rect(16,0,256,5,INK); p.rect(16,1,256,3,W[2]); p.rect(16,1,256,1,W[4]); p.rect(16,3,256,1,W[1]); for(i=20;i<272;i+=9)p.rect(i,2,4,1,W[3]); p.dark(16,5,256,2,0.3);
  p.rect(16,20,256,12,INK); p.rect(16,20,256,2,ISG[4]); p.rect(16,20,256,1,ISG[5]); p.rect(16,22,256,7,ISG[3]); p.rect(16,22,256,1,ISG[1]);
  for(i=16;i<266;i+=10){ p.rect(i+1,23,8,6,ISG[2]); p.rect(i+2,24,6,4,ISG[3]); p.rect(i+2,24,6,1,ISG[1]); p.rect(i+2,24,1,4,ISG[1]); p.rect(i+3,27,5,1,ISG[4]); p.set(i+7,26,ISG[4]); }
  p.rect(16,29,256,2,ISG[2]); p.rect(16,29,256,1,ISG[4]);
  if(poor){ [[30,23],[60,25],[121,24],[179,23],[262,25]].forEach(function(q){ p.rect(q[0],q[1],3,5,ISG[1]); p.rect(q[0]+1,q[1],1,5,INK); }); }
  /* posts in the corners and by the chimney */
  [16,268].forEach(function(x){ p.rect(x-1,4,5,27,INK); p.rect(x,4,3,27,W[2]); p.rect(x,4,1,27,W[4]); p.rect(x+2,4,1,27,W[1]); });
  /* chimney breast */
  p.rect(137,4,24,28,INK); p.bricks(138,4,22,28,RP.brick,3); p.dark(155,4,5,28,0.18); p.rect(135,10,28,4,INK); p.rect(136,10,26,2,W[4]); p.rect(136,10,26,1,W[5]); p.rect(136,12,26,1,W[2]); p.dark(138,14,22,2,0.35);
  p.rect(139,5,3,5,RP.brass[3]); p.rect(139,5,1,5,RP.brass[5]); p.rect(138,9,5,1,RP.brass[2]); p.rect(145,6,5,4,RP.cloth[3]); p.rect(145,6,5,1,RP.cloth[5]); p.rect(146,8,3,1,RP.wool[4]);
  /* window */
  inWindow(p,82,6,13,15,k,RP.red); inWindow(p,232,6,13,15,k,RP.red);
  /* shelf with yarn, books, mugs */
  inShelf(p,40,3,poor);
  if(roof){ inFrame(p,20,7,14,11,RP.brass,function(x,y,w,h){ inLandscape(p,x,y,w,h); }); }
  if(!poor){ inFrame(p,256,7,8,10,RP.wood,function(x,y,w,h){ p.rect(x,y,w,h,RP.cloth[1]); p.rect(x+1,y+1,2,2,RP.skin[4]); p.rect(x+1,y,2,1,RP.bark[2]); p.rect(x,y+3,w,3,RP.red[2]); p.rect(x+1,y+3,2,1,RP.wool[5]); });
    p.ell(172,12,5,5,INK); p.ell(172,12,4,4,W[3]); p.ell(172,12,3,3,RP.wool[4]); p.rect(172,10,1,3,INK); p.rect(172,12,2,1,INK); p.rect(170,17,5,3,INK); p.rect(171,17,3,2,RP.brass[3]); 
    p.rect(179,9,10,2,W[1]); p.rect(179,9,10,1,W[4]); p.rect(180,11,3,7,RP.cloth[2]); p.rect(180,11,1,7,RP.cloth[4]); p.rect(185,11,3,5,RP.gold[2]); p.rect(185,11,1,5,RP.gold[4]); }
  inDoor(p,192,2,16,30,RP.woodR,k); p.rect(191,31,18,2,RP.stoneW[3]); p.rect(191,31,18,1,RP.stoneW[4]);
  /* hearth slab under the stove */
  p.rect(136,31,27,19,INK); p.stones(137,32,25,17,RP.stoneW,7,5); p.rect(137,32,25,1,RP.stoneW[4]);
  /* shadows on the floor */
  p.dark(16,32,256,4,0.34); p.dark(16,36,256,2,0.16); p.dark(16,38,3,122,0.26); p.dark(19,38,2,122,0.12); p.dark(270,38,2,122,0.14);
  /* cut walls */
  inCap(p,2,2,12,172,W,5,true); inCap(p,274,2,12,172,W,6,true); inCap(p,16,162,256,12,W,7,false);
  [[2,1],[274,1]].forEach(function(q){ p.rect(q[0],0,2,176,W[1]); p.rect(q[0]+10,0,2,176,W[1]); p.rect(q[0]+2,0,1,176,W[4]); }); p.rect(1,0,286,1,INK); p.rect(2,172,284,2,W[1]); p.rect(14,163,128,1,W[4]); p.rect(162,163,112,1,W[4]); p.rect(14,161,2,2,INK);
  for(j=20;j<162;j+=37){ p.rect(4,j,8,1,W[1]); p.set(6,j+3,W[0]); p.set(9,j+3,W[0]); p.rect(276,j+9,8,1,W[1]); p.set(278,j+12,W[0]); p.set(281,j+12,W[0]); }
  for(i=44;i<272;i+=41){ p.rect(i,164,1,8,W[1]); p.set(i+3,166,W[0]); p.set(i+3,170,W[0]); }
  p.rect(14,31,2,131,INK); p.rect(272,31,2,131,INK); p.rect(14,160,260,2,INK); p.rect(0,174,288,2,INK); p.rect(0,0,2,176,INK); p.rect(286,0,2,176,INK);
  /* front door gap, threshold, mat */
  p.rect(141,159,22,17,INK); p.rect(142,159,3,17,W[4]); p.rect(144,159,1,17,W[1]); p.rect(159,159,3,17,W[2]); p.rect(159,159,1,17,W[4]); inBoards(p,145,159,14,13,IFL,8,9); p.rect(145,171,14,4,RP.stoneW[3]); p.rect(145,171,14,1,RP.stoneW[5]); p.rect(145,174,14,1,RP.stoneW[1]); if(k!=='n')p.light(145,166,14,8,k==='e'?0.14:0.24);
  /* rug in the middle of the room */
  inRug(p,104,86,96,38,poor);
  /* door mat inside */
  p.rect(143,157,18,9,INK); p.fn(144,158,16,7,function(x,y,u,v){ return (v===0||v===6||u===0||u===15)?RP.wood[1]:(u+v)%2?RP.woodP[2]:RP.woodP[1]; });
  if(k!=='n'){ inPaneLight(p,81,41,19,k==='e'?0.15:0.2); inPaneLight(p,231,41,19,k==='e'?0.15:0.2); }
}};
/* light of a window lying on the floor: 2x2 panes, slanting to the left, stepped rim */
function inPaneLight(p,x,y,w,a){ for(var q=0;q<2;q++)for(var j=0;j<15;j++){ var Y=y+q*17+j,off=Math.floor((q*17+j)/4),h2=w>>1; [0,1].forEach(function(s){ var X=x-off+s*(h2+2),e=(j===0||j===14); p.light(X+(e?1:0),Y,h2-(e?2:0),1,a); if(!e&&j>2&&j<12)p.light(X+1,Y,h2-2,1,a*0.6); }); } }
function inShelf(p,x,y,poor){ var W=RP.wood;
  inSub(p,x-1,y+1,32,17,function(q){ q.rect(1,13,30,2,W[4]); q.rect(1,14,30,1,W[2]); q.rect(4,15,2,1,W[1]); q.rect(26,15,2,1,W[1]);
    inSkein(q,2,8,RP.yarn); inSkein(q,8,8,RP.red); inSkein(q,5,3,RP.gold);
    if(!poor){ inBook(q,16,5,8,RP.cloth); inBook(q,19,6,7,RP.roofG); } else { q.rect(15,11,8,2,RP.cloth[2]); q.rect(15,11,8,1,RP.cloth[4]); }
    q.rect(24,8,5,5,RP.plast[4]); q.rect(24,8,1,5,RP.plast[5]); q.rect(27,9,2,4,RP.plast[2]); q.rect(24,10,5,1,RP.cloth[2]); q.set(29,10,RP.plast[2]); q.rect(25,8,3,1,W[1]); }); p.dark(x+2,y+18,28,1,0.25); }
/* rug: border of diamonds, medallion, fringe on the short sides */
function inRug(p,x,y,w,h,poor){ var A=['#4a1c2a','#6d2630','#8c3436','#a5443c','#ba5a48','#d98a66'],N=['#26304e','#36496b','#4a6484','#6985a0','#93aabb','#c8d4d4'],G=['#5a3018','#865a2a','#a9803c','#c49a4c','#d8b768','#ecd79a'],c=RP.wool; p.dark(x-1,y+h,w+2,2,0.25);
  for(var j=1;j<h-1;j+=2){ p.rect(x-3,y+j,3,1,c[3]); p.set(x-3,y+j,c[2]); p.rect(x+w,y+j,3,1,c[2]); }
  p.rect(x,y,w,h,INK); p.fn(x+1,y+1,w-2,h-2,function(X,Y,u,v){ var W=w-2,H_=h-2,e=Math.min(u,v,W-1-u,H_-1-v),cx=Math.abs(u-(W-1)/2),cy=Math.abs(v-(H_-1)/2);
    if(e===0)return A[1]; if(e===1)return G[3]; if(e<7){ var t=(v<7||v>=H_-7)?u-7:v-7,a=(e-4),z=Math.abs(((t%8)+8)%8-3.5)+Math.abs(a)*1.2; return z<1.2?G[4]:z<2.8?A[4]:e===2||e===6?N[0]:N[1]; } if(e===7)return G[2];
    var d=cx/2.1+cy; if(d<2.5)return G[4]; if(d<5)return N[1]; if(d<6)return c[3]; if(d<9.5)return A[2]; if(d<10.5)return G[3]; if(d<11.5)return A[1];
    var s1=Math.abs(cx-32)+Math.abs(cy)*1.2; if(s1<1.5)return G[4]; if(s1<4)return N[1]; if(s1<5)return G[3];
    var m=((u+v)%8===0&&(u-v+400)%8===0); if(m)return A[4]; return ph(u>>2,v>>1,6)<0.12?A[2]:A[3]; });
  p.light(x+1,y+1,w-2,1,0.12); p.dark(x+1,y+h-3,w-2,2,0.18);
  if(poor){ [[62,24,13,7],[34,6,9,5],[84,12,7,6]].forEach(function(q){ for(var b=0;b<q[3];b++){ var m=Math.round((q[2]/2)*Math.sqrt(1-Math.pow((b-(q[3]-1)/2)/(q[3]/2+0.3),2))+ph(b,q[0],3)*1.6),cx=x+q[0]+(q[2]>>1),yy=y+q[1]+b; p.rect(cx-m,yy,m*2,1,b===0?A[0]:IFL[b===1?1:3]); p.set(cx-m-1,yy,c[2]); p.set(cx+m,yy,c[1]); if(b%2)p.set(cx+m+1,yy,c[2]); } }); p.rect(x+w-6,y+h-4,6,4,IFL[2]); p.rect(x+w-7,y+h-5,1,5,INK); p.rect(x+w-7,y+h-5,7,1,INK); } }
/* holes, broken boards, rubbish */
function inRuinFloor(p){ var r=IFL;
  [[24,40,14,13],[86,66,15,7],[210,40,13,14],[23,129,16,14],[240,139,18,7],[180,64,14,7],[104,135,16,8],[226,100,13,9]].forEach(function(q,n){ var x=q[0],y=q[1],w=q[2],h=q[3];
    for(var j=0;j<h;j++){ var a=Math.floor(ph(j>>1,n,51)*4),b=Math.floor(ph(j>>1,n,52)*4); for(var i=a;i<w-b;i++){ var e=(i===a||i===w-b-1||j===0||j===h-1); p.set(x+i,y+j,e?INK:j<3?'#160c18':'#22121f'); } p.set(x+a-1,y+j,r[5]); p.set(x+w-b,y+j,r[1]); }
    for(i=4;i<w-3;i+=7)p.rect(x+i,y+3,2,h-4,'#3b2430'); p.rect(x+4,y+3,2,1,'#57343a');
    if(n%2===0){ p.line(x+2,y+h-3,x+w-4,y+4,INK); p.line(x+2,y+h-4,x+w-4,y+3,r[4]); p.line(x+2,y+h-5,x+w-4,y+2,r[3]); p.line(x+2,y+h-6,x+w-4,y+1,INK); } });
  /* missing and lifted boards, cracks */
  [[130,70,22],[36,86,14],[168,144,20],[244,104,9],[60,40,10],[210,128,16],[92,112,12]].forEach(function(q){ p.rect(q[0],q[1],q[2],7,r[2]); for(var i=0;i<q[2];i++)if(ph(i>>1,q[0],5)<0.5)p.set(q[0]+i,q[1]+3+(i%3===0?1:0),r[0]); p.rect(q[0],q[1]+6,q[2],1,INK); p.rect(q[0],q[1],1,7,INK); });
  /* rubble, straw, plaster crumbs */
  for(var i=0;i<58;i++){ var x=22+Math.floor(ph(i,1,61)*244),y=40+Math.floor(ph(i,2,62)*116),k=ph(i,3,63); if(k<0.4){ p.rect(x,y,2,1,RP.plast[4]); p.rect(x,y+1,2,1,RP.plast[1]); } else if(k<0.7){ p.rect(x,y,3,2,RP.stoneW[3]); p.rect(x,y,2,1,RP.stoneW[5]); p.rect(x,y+2,3,1,r[1]); } else { p.line(x,y,x+4,y-2,RP.roofY[4]); p.line(x,y+1,x+4,y-1,r[1]); } } }
function inRuinWall(p,roof){ var A=RP.plast;
  [[166,8,20,11,2],[45,14,9,6,3],[68,9,9,8,4],[212,12,11,8,5],[248,10,13,9,6]].forEach(function(q){ var w=q[2],h=q[3]; for(var j=0;j<h;j++){ var a=Math.floor(ph(j>>1,q[4],1)*4),b=Math.floor(ph(j>>1,q[4],2)*4); for(var i=a;i<w-b;i++){ var row=(j%4),c=row===3?RP.brickD[0]:((i+((j>>2)%2)*4)%8===0)?RP.brickD[0]:row===0?RP.brickD[4]:RP.brickD[3]; p.set(q[0]+i,q[1]+j,c); } p.set(q[0]+a-1,q[1]+j,A[5]); p.set(q[0]+w-b,q[1]+j,A[1]); } });
  p.line(188,6,185,12,A[0]); p.line(185,12,187,18,A[0]); p.line(72,17,75,20,A[0]);
  if(!roof)p.fn(98,6,28,15,function(x,y,u,v){ var d=Math.abs(u-13)+v*0.2+ph(u>>1,0,3)*6; return d<12&&(v<14)?(d<9?'#b79a78':'#c9ad86'):null; }); }
/* roof hole with broken laths, light changes with the hour */
SPX.in_hole={w:32,h:17,ox:0,oy:0,opts:['d','e','n'],draw:function(p,f,o){ var sky=o==='n'?['#141a3c','#27356a']:o==='e'?['#e88a4a','#fbd27c']:['#7fc0e4','#c4e8f4']; for(var x=0;x<30;x++){ var h=6+Math.round(5*Math.sin((x+1)/31*3.14)+ph(x>>1,1,4)*3); for(var y=0;y<h;y++)p.set(x+1,y,y>h-3?'#3a2230':sky[y<4&&ph(x>>2,y>>1,7)<0.4?1:0]); p.set(x+1,h,INK); }
  [[5,0,4,12],[13,0,3,8],[21,0,4,13],[27,0,3,7]].forEach(function(q){ p.rect(q[0],q[1],q[2],q[3],INK); p.rect(q[0]+1,q[1],q[2]-2,q[3]-1,RP.wood[2]); p.rect(q[0]+1,q[1],1,q[3]-2,RP.wood[4]); }); p.line(1,5,29,3,INK); p.line(1,4,29,2,RP.wood[3]); p.line(1,3,29,1,INK); }};
/* wash tub under the leak, 4 ripple frames */
SPX.in_tub={w:26,h:16,ox:13,oy:14,n:4,draw:function(p,f){ p.ell(12.5,10,11,4,RP.wood[2]); p.rect(2,6,22,4,RP.wood[3]); for(var x=2;x<24;x++){ var d=Math.round(4*Math.sqrt(Math.max(0,1-Math.pow((x-12.5)/11.5,2)))); for(var y=6;y<10+d;y++)p.set(x,y,x%4===0?RP.wood[1]:x<9?RP.wood[4]:x>18?RP.wood[2]:RP.wood[3]); p.set(x,8+d,RP.iron[1]); p.set(x,7+d,RP.iron[3]); }
  p.ell(12.5,5.5,11,3.4,RP.wood[4]); p.ell(12.5,5.7,9.6,2.5,RP.water[1]); p.ell(12.5,6.2,9,2,RP.water[3]); var r=[1,3,5,8][f]; p.fn(3,3,20,6,function(x,y){ var u=(x-12.5)/r,v=(y-5.8)/(r*0.33+0.3),q=u*u+v*v; return q>0.6&&q<1.3?(f===3?RP.water[4]:RP.water[5]):null; }); p.outline(); }};

/* ===== furniture ===== */
/* cast iron range; anchor = bottom-left of its tile */
SPX.in_stove={w:28,h:42,ox:9,oy:40,n:4,draw:function(p,f){ var I=RP.iron,B=RP.brass;
  p.rect(16,0,5,17,I[1]); p.rect(16,0,1,17,I[3]); p.rect(17,0,1,17,I[2]); p.rect(20,0,1,17,I[0]); p.rect(15,9,7,2,I[2]); p.rect(15,9,7,1,I[4]);
  p.rect(5,17,18,21,I[1]); p.rect(5,17,18,1,I[0]); p.rect(5,18,2,19,I[2]); p.rect(5,18,1,19,I[3]); p.rect(21,18,2,19,I[0]);
  p.rect(3,13,22,4,I[3]); p.rect(3,13,22,1,I[5]); p.rect(3,16,22,1,I[2]); p.rect(4,14,20,1,I[3]); p.ell(9,14,4,1,I[1]); 
  /* kettle */
  p.rect(6,8,7,5,I[2]); p.rect(6,8,2,4,I[4]); p.rect(7,7,5,1,I[3]); p.set(9,6,B[4]); p.rect(12,9,1,3,I[1]); p.set(13,9,I[3]); p.set(14,8,I[4]); p.set(5,6,I[2]); p.rect(6,5,6,1,I[2]); p.set(12,6,I[2]);
  /* fire door */
  p.rect(7,20,13,9,INK); p.rect(8,21,11,7,'#4a1822'); p.rect(8,26,11,2,RP.glow[0]); inFire(p,8,21,11,7,f); p.rect(11,21,1,7,I[0]); p.rect(15,21,1,7,I[0]); p.rect(7,29,13,1,I[4]);
  /* ash drawer, knobs, legs */
  p.rect(7,31,13,5,I[0]); p.rect(8,32,11,3,I[2]); p.rect(8,32,11,1,I[3]); p.rect(12,33,3,1,B[4]); p.rect(6,18,17,1,B[2]); p.rect(6,18,6,1,B[4]);
  p.rect(4,37,20,1,I[0]); p.rect(5,38,3,2,I[2]); p.rect(20,38,3,2,I[1]); p.outline(); }};
/* Saxony wheel: 4 frames of the spokes */
function inWheelRim(p,cx,cy,r,f,n,k){ var W=RP.wood; for(var i=0;i<k;i++){ var a=(i+f/n)*6.2832/k; p.line(Math.round(cx),Math.round(cy),Math.round(cx+Math.cos(a)*(r-1)),Math.round(cy+Math.sin(a)*(r-1)),W[i%2?2:3]); }
  p.ring(cx,cy,r+1,INK,1); p.ring(cx,cy,r,function(x,y,u,v){ var l=-(u*0.5+v*0.8); return l>0.45?W[5]:l>-0.1?W[4]:l>-0.6?W[3]:W[2]; },2); p.ring(cx,cy,r-2,W[0],1); p.rect(cx-1,cy-1,3,3,INK); p.rect(cx-1,cy-1,2,2,RP.brass[4]); p.set(cx-1,cy-1,RP.brass[5]); }
SPX.in_spin={w:36,h:36,ox:18,oy:34,n:4,draw:function(p,f){ var W=RP.woodR;
  inSub(p,0,0,36,36,function(q){ q.line(8,25,5,33,W[3]); q.line(9,25,6,33,W[2]); q.line(14,24,17,33,W[2]); q.line(15,24,18,33,W[1]); q.line(28,20,31,33,W[3]); q.line(29,20,32,33,W[2]);
    for(var i=0;i<27;i++){ var y=25-Math.floor(i/5); q.rect(4+i,y-1,1,1,W[5]); q.rect(4+i,y,1,2,W[3]); q.rect(4+i,y+2,1,1,W[1]); }
    q.rect(25,8,2,12,W[3]); q.rect(25,8,1,12,W[5]); q.rect(30,12,2,8,W[3]); q.rect(30,12,1,8,W[5]); q.rect(33,2,1,18,W[2]); });
  inSub(p,0,0,36,36,function(q){ q.rect(24,11,9,4,RP.yarn[2]); q.rect(24,11,9,1,RP.yarn[5]); q.rect(25,12,1,3,RP.yarn[3]); q.rect(28,12,1,3,RP.yarn[3]); q.rect(31,12,1,3,RP.yarn[1]); });
  inSub(p,27,0,9,12,function(q){ q.ell(4.5,5,3,4,RP.wool[3]); q.ell(4,4,2,2.5,RP.wool[5]); q.set(6,8,RP.wool[1]); q.set(5,6,RP.wool[2]); q.set(3,8,RP.wool[2]); q.rect(2,7,5,1,RP.red[3]); });
  p.line(13,5,25,11,RP.wool[4]); p.line(15,23,25,14,RP.wool[2]); inWheelRim(p,12,14,9,f,4,8); p.rect(12,16,1,8,W[4]); p.rect(13,16,1,8,W[2]); p.set(12,14,RP.brass[5]); }};
/* water frame: rollers on top, four bobbins, hand wheel */
SPX.in_frame={w:36,h:38,ox:18,oy:36,n:4,draw:function(p,f){ var W=RP.wood,I=RP.iron,Y=RP.yarn;
  inSub(p,0,0,30,38,function(q){ q.rect(4,6,22,28,'#4b2a2c'); q.rect(3,4,3,31,W[3]); q.rect(3,4,1,31,W[5]); q.rect(5,4,1,31,W[1]); q.rect(24,4,3,31,W[3]); q.rect(24,4,1,31,W[4]); q.rect(26,4,1,31,W[1]);
    q.rect(2,3,26,3,W[4]); q.rect(2,3,26,1,W[5]); q.rect(2,5,26,1,W[2]);
    for(var i=0;i<4;i++){ var x=6+i*5; q.rect(x,0,3,4,RP.wool[3]); q.rect(x,0,1,4,RP.wool[5]); q.rect(x+2,0,1,4,RP.wool[1]); }
    [8,11,14].forEach(function(y,k){ q.rect(6,y,18,2,I[k===1?4:3]); q.rect(6,y,18,1,I[5]); q.rect(6,y+1,18,1,I[1]); for(var i=0;i<4;i++)q.rect(7+i*5,y,2,2,RP.woodR[(k+f)%2?3:4]); });
    for(i=0;i<4;i++){ x=7+i*5; q.rect(x,16,1,4,RP.wool[4]); q.rect(x-1,20,3,8,Y[3]); q.rect(x-1,20,1,8,Y[5]); q.rect(x+1,20,1,8,Y[1]); q.rect(x-1,21+((f+i)%4)*2,2,1,Y[2]); q.rect(x-1,19,3,1,W[5]); q.rect(x-1,28,3,1,W[4]); }
    q.rect(2,30,26,3,W[3]); q.rect(2,30,26,1,W[5]); q.rect(2,32,26,1,W[1]); q.rect(3,33,3,3,W[2]); q.rect(24,33,3,3,W[2]); });
  inWheelRim(p,28,24,6,f,4,4); p.line(28,18,26,12,RP.wool[2]); }};
/* mule: creel at the left, carriage rolls out 0..5 px over 6 frames */
SPX.in_mule={w:44,h:34,ox:22,oy:32,n:6,draw:function(p,f){ var W=RP.wood,I=RP.iron,Y=RP.yarn,d=[0,2,4,5,4,2][f];
  p.rect(2,29,40,1,INK); p.rect(2,30,40,1,I[4]); p.rect(2,31,40,1,I[1]); p.rect(2,32,40,1,INK);
  inSub(p,0,0,16,32,function(q){ q.rect(2,3,11,26,'#4b2a2c'); q.rect(1,2,2,28,W[3]); q.rect(1,2,1,28,W[5]); q.rect(12,2,2,28,W[2]); q.rect(1,2,13,2,W[4]); q.rect(1,2,13,1,W[5]); for(var i=0;i<6;i++){ var x=4+(i%2)*4,y=6+(i>>1)*6; q.rect(x,y,3,4,RP.wool[3]); q.rect(x,y,1,4,RP.wool[5]); q.rect(x+2,y,1,4,RP.wool[1]); q.rect(x-1,y+4,5,1,W[3]); } q.rect(1,26,13,3,W[3]); q.rect(1,26,13,1,W[5]); });
  for(var k=0;k<4;k++)p.line(13,8+k*2,19+d+k*4,13,RP.wool[4]);
  inSub(p,16+d,8,24,25,function(q){ q.rect(1,13,20,5,W[3]); q.rect(1,13,20,1,W[5]); q.rect(1,17,20,1,W[1]); for(var i=0;i<5;i++){ var x=2+i*4; q.rect(x+1,3,1,10,I[4]); q.rect(x,6,3,7,Y[2]); q.rect(x,6,1,7,Y[4]); q.rect(x+2,7,1,6,Y[1]); q.rect(x,7+((f+i)%3)*2,2,1,Y[5]); } q.rect(1,11,20,1,W[4]); [4,17].forEach(function(x){ q.ell(x,20,2.4,2.4,I[2]); q.set(x-1,19,I[5]); q.set(x,20,RP.brass[4]); }); }); }};
/* hand loom. o: '' plain, s shuttle boxes, p power, x broken. 6 frames of work */
SPX.in_loom={w:48,h:50,ox:8,oy:48,n:6,opts:['','s','p','x'],draw:function(p,f,o){ o=o||''; var pw=o==='p',bk=o==='x',W=pw?RP.iron:RP.wood,L=RP.wool,D=RP.cloth,i,j,x0=8,ww=32,up=f%2;
  inSub(p,0,0,48,50,function(q){
    q.rect(x0+2,8,ww-4,30,'#3d2430'); q.rect(x0+2,30,ww-4,8,'#321c2a');
    /* back beam with the warp roll */
    q.rect(x0+3,9,ww-6,4,L[2]); q.rect(x0+3,9,ww-6,1,L[4]); q.rect(x0+3,12,ww-6,1,L[0]);
    if(!bk){ for(i=x0+4;i<x0+ww-4;i+=2){ q.rect(i,13,1,17,L[(i>>1)%2?3:4]); } 
      /* two heddle shafts go up and down */
      [[15,up?0:2],[18,up?2:0]].forEach(function(h,k){ var y=h[0]+h[1]-1; q.rect(x0+3,y,ww-6,1,RP.woodR[4]); q.rect(x0+3,y+3,ww-6,1,RP.woodR[2]); for(i=x0+5+k;i<x0+ww-4;i+=4)q.rect(i,y+1,1,2,L[5]); });
      /* cloth: checked, on the breast beam */
      q.fn(x0+4,30,ww-8,8,function(x,y,u,v){ var a=(u%8)<2,b=((v+(pw?f>>1:0))%4)===0; return a&&b?D[5]:a||b?D[4]:u===0?D[3]:D[v>5?1:2]; }); }
    else { [[13,16],[17,9],[20,22],[27,12],[31,18],[33,7]].forEach(function(h,k){ q.rect(h[0],13,1,h[1],L[3]); q.set(h[0]+(k%2?1:-1),13+h[1],L[2]); q.set(h[0]+(k%2?2:-2),14+h[1],L[2]); });
      q.line(x0+3,15,x0+17,20,RP.woodR[3]); q.line(x0+3,16,x0+17,21,RP.woodR[1]); q.fn(x0+4,32,10,8,function(x,y,u,v){ return v<8-Math.floor(ph(u>>1,2,2)*5)?(u%5===0?D[3]:D[2]):null; }); }
    /* frame */
    q.rect(x0-1,4,4,42,W[3]); q.rect(x0-1,4,1,42,W[5]); q.rect(x0+2,4,1,42,W[1]);
    if(!bk){ q.rect(x0+ww-3,4,4,42,W[3]); q.rect(x0+ww-3,4,1,42,W[4]); q.rect(x0+ww,4,1,42,W[1]); q.rect(x0-3,3,ww+6,5,W[3]); q.rect(x0-3,3,ww+6,1,W[5]); q.rect(x0-3,7,ww+6,1,W[1]); }
    else { q.rect(x0+ww-3,16,4,30,W[3]); q.rect(x0+ww-3,16,1,30,W[4]); q.rect(x0+ww,16,1,30,W[1]); q.set(x0+ww-2,15,W[4]); q.set(x0+ww,14,W[3]); for(i=0;i<27;i++){ var yy=3+Math.floor(i*i/90); q.rect(x0-3+i,yy,1,4,W[3]); q.set(x0-3+i,yy,W[5]); q.set(x0-3+i,yy+4,W[1]); } }
    if(!bk&&!pw){ [x0+7,x0+ww-10].forEach(function(x){ q.rect(x,5,3,5,RP.brass[3]); q.rect(x,5,1,5,RP.brass[5]); q.rect(x+1,10,1,4,L[2]); }); for(i=x0+13;i<x0+20;i+=3)q.rect(i,5,1,1,W[1]); }
    /* beater with reed */
    if(!bk){ var by=23+(f===2||f===5?2:0); q.rect(x0+3,by,ww-6,1,W[5]); q.rect(x0+3,by+1,ww-6,1,W[3]); for(i=x0+4;i<x0+ww-4;i+=2)q.rect(i,by+2,1,3,RP.brass[2]); q.rect(x0+3,by+5,ww-6,1,W[2]); }
    /* breast beam, cloth roll, treadles */
    q.rect(x0-2,37,ww+4,4,W[3]); q.rect(x0-2,37,ww+4,1,W[5]); q.rect(x0-2,40,ww+4,1,W[1]);
    if(!bk){ q.rect(x0+5,41,ww-10,3,D[2]); q.rect(x0+5,41,ww-10,1,D[1]); q.rect(x0+5,42,ww-10,1,D[4]); if(!pw){ q.rect(x0+9,44+up,5,2,RP.woodR[3]); q.rect(x0+18,45-up,5,2,RP.woodR[3]); q.rect(x0+9,44+up,5,1,RP.woodR[5]); q.rect(x0+18,45-up,5,1,RP.woodR[5]); } } });
  if(!bk){ var pos=[0,5,11,16,11,5][f];
    if(o==='s'){ [x0-5,x0+ww-3].forEach(function(x){ inSub(p,x,21,10,9,function(q){ q.rect(1,2,8,5,RP.woodR[3]); q.rect(1,2,8,1,RP.woodR[5]); q.rect(1,6,8,1,RP.woodR[1]); q.rect(3,4,4,1,INK); }); }); p.line(x0+2,22,x0+16,14,L[4]); p.line(x0+ww-3,22,x0+16,14,L[4]); p.rect(x0+15,12,3,3,RP.brass[4]); }
    inSub(p,x0+3+pos,26,11,5,function(q){ var B=o==='s'||pw?RP.brass:RP.woodP; q.rect(1,1,8,2,B[3]); q.rect(2,1,6,1,B[5]); q.rect(4,2,3,1,D[3]); });
    if(pw){ /* line shaft, fly wheel and belt */ var a; inSub(p,34,24,14,22,function(q){ q.ell(6,10,5.4,8.5,RP.iron[1]); q.ell(6,10,4.4,7.4,RP.iron[3]); q.ell(6,10,3,5.5,RP.iron[1]); for(a=0;a<4;a++){ var t=(a+f/6)*1.5708; q.line(6,10,Math.round(6+Math.cos(t)*3.4),Math.round(10+Math.sin(t)*6),RP.iron[4]); } q.rect(5,9,2,2,RP.brass[4]); });
      p.line(37,9,37,27,RP.woodR[1]); p.line(43,9,43,27,RP.woodR[1]); inSub(p,34,1,13,11,function(q){ q.ell(6,5,4,4,RP.iron[2]); q.ell(5.5,4.5,3,3,RP.iron[4]); q.ell(6,5,1.4,1.4,RP.brass[4]); q.set(4+f%3,3+(f>>1),RP.iron[5]); }); } }
  else { inSub(p,24,40,24,10,function(q){ q.line(2,7,20,2,RP.wood[4]); q.line(2,8,20,3,RP.wood[3]); q.line(3,8,20,4,RP.wood[1]); }); } }};
/* bed: carved boards, pillow, patchwork quilt */
SPX.in_bed={w:20,h:46,ox:2,oy:44,draw:function(p){ var W=RP.woodR,L=RP.wool; p.rect(2,6,16,37,W[2]);
  p.rect(2,4,16,8,W[3]); p.rect(3,3,14,1,W[4]); p.rect(6,2,8,1,W[5]); p.rect(2,4,1,8,W[5]); p.rect(5,5,10,4,W[2]); p.rect(6,6,8,2,W[4]); p.rect(2,1,2,4,W[4]); p.rect(16,1,2,4,W[3]); p.set(2,1,W[5]);
  p.rect(3,10,14,29,L[3]); p.rect(4,10,12,7,L[4]); p.rect(4,10,12,1,L[2]); p.rect(5,11,9,3,L[5]); p.rect(4,16,12,1,L[1]); p.set(14,13,L[2]); p.set(13,14,L[2]);
  p.rect(3,17,14,3,L[5]); p.rect(3,19,14,1,L[2]);
  var Q=[RP.red,RP.cloth,RP.roofY,RP.yarn,RP.velvet]; p.fn(3,20,14,19,function(x,y,u,v){ var a=Math.floor(u/5),b=Math.floor(v/5),uu=u%5,vv=v%5,q=Q[(a*3+b*2)%5]; if(uu===4||vv===4)return q[1]; if(uu===0||vv===0)return q[4]; if((a+b)%2&&uu===2&&vv===2)return L[4]; return q[3]; }); p.rect(3,20,14,1,RP.red[1]);
  p.dark(14,20,3,19,0.12); p.rect(2,38,16,6,W[3]); p.rect(2,38,16,1,W[5]); p.rect(2,39,1,5,W[4]); p.rect(5,40,10,3,W[2]); p.rect(6,41,8,1,W[4]); p.rect(2,43,16,1,W[1]); p.outline(); }};
/* work table: basket of wool, skeins, spool */
SPX.in_table={w:40,h:42,ox:4,oy:40,draw:function(p){ var W=RP.wood,L=RP.wool;
  inSub(p,0,12,40,30,function(q){ q.rect(4,9,32,16,'#3d2430'); q.rect(3,8,3,19,W[3]); q.rect(3,8,1,19,W[4]); q.rect(34,8,3,19,W[2]); q.rect(3,8,34,3,W[2]); q.rect(3,10,34,1,W[1]);
    q.rect(2,2,36,6,W[4]); q.rect(2,2,36,1,W[5]); q.rect(2,7,36,1,W[2]); q.rect(4,4,14,1,W[3]); q.rect(23,5,11,1,W[3]); q.rect(20,3,6,1,W[3]); });
  /* sack under the table */
  inSub(p,8,23,16,17,function(q){ q.ell(7.5,9.5,6,5.5,RP.woodP[3]); q.ell(6.5,8.5,4,4,RP.woodP[4]); q.rect(5,2,5,3,RP.woodP[3]); q.rect(5,4,5,1,RP.wood[2]); q.set(11,11,RP.woodP[2]); q.set(12,10,RP.woodP[2]); q.set(5,8,RP.woodP[5]); q.rect(6,14,5,1,RP.woodP[2]); });
  inSub(p,25,29,9,11,function(q){ inSkein(q,1,1,RP.cloth); inSkein(q,1,5,RP.red); });
  /* basket */
  inSub(p,2,0,20,20,function(q){ q.ell(9.5,6.5,7.5,5,L[3]); [[5,5],[10,3],[14,6]].forEach(function(c){ q.ell(c[0],c[1],2.8,2.3,L[4]); q.set(c[0]-1,c[1]-1,L[5]); q.set(c[0],c[1]-1,L[5]); q.set(c[0]+2,c[1]+1,L[2]); q.set(c[0]+1,c[1]+2,L[1]); q.set(c[0],c[1]+2,L[2]); }); q.rect(6,8,3,1,L[2]);
    q.fn(2,9,16,9,function(x,y,u,v){ if((v>5&&(u===0||u===15))||(v===8&&(u===1||u===14)))return null; return v===0?RP.woodP[5]:v===1?RP.woodP[2]:((u>>1)+(v>>1))%2?RP.woodP[u<5?4:3]:RP.woodP[u>12?1:2]; }); });
  inSub(p,22,6,16,14,function(q){ inSkein(q,1,7,RP.yarn); inSkein(q,8,8,RP.yarn); inSkein(q,5,2,RP.yarn); }); }};
/* open tool chest */
SPX.in_chest={w:22,h:30,ox:3,oy:28,draw:function(p){ var W=RP.wood,I=RP.iron,B=RP.brass;
  inSub(p,0,0,22,20,function(q){ q.line(5,4,8,14,W[4]); q.line(6,4,9,14,W[2]); q.rect(2,2,7,3,I[3]); q.rect(2,2,7,1,I[5]); q.set(9,3,I[2]); q.rect(12,7,7,2,W[3]); q.rect(12,7,2,5,W[4]); q.rect(17,7,2,5,W[2]); for(var i=0;i<6;i++)q.rect(13,9+i,Math.max(1,6-i),1,i%2?I[4]:I[5]); });
  inSub(p,0,12,22,18,function(q){ q.rect(2,2,18,4,W[1]); q.rect(2,2,18,1,W[4]); q.rect(3,3,16,2,INK); q.rect(2,6,18,10,W[3]); q.rect(2,6,18,1,W[5]); q.rect(2,10,18,1,W[1]); q.rect(2,11,18,1,W[4]); q.rect(2,15,18,1,W[1]); [2,17].forEach(function(x){ q.rect(x,6,3,10,I[2]); q.rect(x,6,1,10,I[4]); q.set(x+1,8,I[5]); q.set(x+1,13,I[5]); }); q.rect(9,6,4,5,B[3]); q.rect(9,6,4,1,B[5]); q.rect(12,7,1,4,B[2]); q.rect(10,8,2,2,INK); }); }};
/* small dinner table with a cloth. o: number of loaves */
SPX.in_dine={w:24,h:32,ox:4,oy:30,opts:['0','2','n0'],draw:function(p,f,o){ var W=RP.woodR,L=RP.wool,nt=(o||'')[0]==='n',n=+(o||'').replace('n','')||0;
  inSub(p,0,8,24,24,function(q){ q.rect(10,12,4,8,W[2]); q.rect(10,12,1,8,W[4]); q.rect(6,19,12,2,W[3]); q.rect(6,19,12,1,W[4]); q.rect(4,20,3,2,W[2]); q.rect(17,20,3,2,W[2]);
    q.ell(11.5,8,10,5,L[3]); for(var x=2;x<22;x++){ var d=Math.round(5*Math.sqrt(Math.max(0,1-Math.pow((x-11.5)/10.5,2)))); q.rect(x,8+d-1,1,4+(x%4<2?1:0),x%4===0?L[1]:x%4===1?L[2]:L[3]); q.set(x,8+d+2,RP.red[3]); }
    q.ell(11.5,7,10,4.6,L[4]); q.ell(9,6,5,2.4,L[5]); });
  if(nt)inSub(p,n?9:7,0,10,15,function(q){ var B=RP.brass; q.rect(3,2,4,7,RP.glow[4]); q.rect(4,3,2,5,RP.glow[5]); q.rect(3,2,1,7,RP.glow[3]); q.rect(4,1,2,1,RP.glass[4]); q.rect(2,9,6,2,B[3]); q.rect(2,9,3,1,B[5]); q.rect(3,11,4,1,B[1]); q.rect(2,12,6,1,B[3]); });
  else inSub(p,n?9:7,n?0:1,10,14,function(q){ q.rect(3,7,4,5,RP.cloth[3]); q.rect(3,7,1,5,RP.cloth[5]); q.rect(6,8,1,4,RP.cloth[1]); q.rect(2,3,6,4,RP.leaf[3]); q.rect(2,2,2,2,RP.red[4]); q.rect(5,1,2,2,RP.gold[4]); q.rect(7,3,1,2,RP.wool[5]); q.set(4,4,RP.red[4]); q.set(3,6,RP.leaf[1]); });
  var B=RP.wood; for(var i=0;i<n;i++)inSub(p,[1,12,6][i],[11,11,14][i],11,8,function(q){ q.art(1,1,['..4554..','.454344.','44344343','43434332','.322221.'],{1:B[1],2:B[2],3:B[3],4:B[4],5:B[5]}); }); }};
/* lectern with the diary: tile 16 wide; anchor bottom-left */
SPX.in_diary={w:20,h:24,ox:2,oy:22,draw:function(p){ var W=RP.woodR,L=RP.plast;
  inSub(p,0,8,20,16,function(q){ q.rect(8,3,4,9,W[2]); q.rect(8,3,1,9,W[4]); q.rect(4,12,12,2,W[3]); q.rect(4,12,12,1,W[5]); q.rect(3,13,2,1,W[2]); q.rect(15,13,2,1,W[2]); });
  inSub(p,0,0,20,16,function(q){ q.rect(2,3,16,9,W[3]); q.rect(2,11,16,2,W[4]); q.rect(2,12,16,1,W[1]);
    q.rect(3,2,7,8,L[4]); q.rect(10,2,7,8,L[4]); q.rect(3,1,5,1,L[5]); q.rect(12,1,5,1,L[5]); q.rect(3,2,6,1,L[5]); q.rect(9,2,2,9,L[1]); q.rect(3,10,6,1,L[1]); q.rect(11,10,6,1,L[1]); q.rect(16,3,1,7,L[2]);
    for(var i=0;i<3;i++){ q.rect(4,4+i*2,i===2?3:4,1,RP.bark[2]); q.rect(12,4+i*2,i===1?2:4,1,RP.bark[2]); } q.set(4,4,RP.red[3]); q.rect(13,9,2,5,RP.red[3]); q.set(13,9,RP.red[4]); q.set(14,13,RP.red[1]); }); }};
SPX.in_bang={w:8,h:14,ox:4,oy:13,draw:function(p){ var B=RP.gold; p.rect(2,1,4,7,B[4]); p.rect(2,1,1,7,B[5]); p.rect(5,1,1,7,B[2]); p.rect(3,7,2,1,B[3]); p.rect(2,10,4,3,B[4]); p.rect(2,10,1,3,B[5]); p.rect(3,12,3,1,B[2]); p.outline(); }};

/* evening shade: plum veil with stepped pools of light. o = 'w,h,strength%;x,y,rx,ry;...' */
SPX.in_shade={w:function(o){ return +o.split(',')[0]; },h:function(o){ return +o.split(',')[1]; },ox:0,oy:0,opts:['192,144,30;96,60,70,44'],draw:function(p,f,o){ var L=o.split(';'),a=(+L[0].split(',')[2])/100; L=L.slice(1).map(function(q){ return q.split(',').map(Number); }); function hx(v){ v=Math.round(v*255); return (v<16?'0':'')+v.toString(16); }
  for(var y=0;y<p.h;y++)for(var x=0;x<p.w;x++){ var m=9,X=x>>1<<1; L.forEach(function(q){ var u=(X-q[0])/q[2],v=(y-q[1])/q[3]; m=Math.min(m,Math.sqrt(u*u+v*v)); }); var k=m<0.62?0:m<0.82?0.33:m<1?0.66:1; if(k)p.set(x,y,'#1c1440'+hx(a*k)); } }};
/* ===== replaced hooks ===== */
function drawStove(px,py,t){ var f=Math.floor(t*7)%4; shad(px+5,py+16,11,2,0.3); spr('in_stove',px,py+16,f);
  for(var i=0;i<2;i++){ var u=(t*0.45+i/2)%1; if(u<0.8)R(px+5+Math.sin(u*6+i)*1.5,py-10-u*9,u>0.4?2:1,u>0.4?2:1,'rgba(255,250,235,'+(u<0.4?0.5:0.28)+')'); } }
function drawDiaryStand(t){ var px=15*T,py=6*T+2,c=S.cal; shad(px+8,py+17,7,1,0.3); spr('in_diary',px,py+18); if(c&&c.ev&&Math.floor(t*2)%2===0)spr('in_bang',px+8,py-3-(Math.floor(t*4)%2)); }
function drawHomeLove(dr,t){ var L=S.love,own=L&&L.p&&L.s==='home';
  dr.push({y:7*T+15,f:function(){ shad(13*T+8,8*T-1,9,2,0.28); spr('in_dine',13*T,8*T,0,(inKey()==='n'?'n':'')+(own?Math.min(3,L.tbl||0):0)); }});
  if(homeActive()){ var k=L.p; if(!APS['n_'+k])APS['n_'+k]=NPCI[k].ap; dr.push({y:5*T+14,f:function(){ drawChar('n_'+k,0,0,11.5*T,5*T+14); }}); } }
function drawFloor(x,y,px,py){ spr('in_flag',px,py,(x*5+y*3)%8); }   /* 24 px slab, joints on the top/left: works for 16 and 24 px grids drawn row by row */
SPX.in_flag={w:24,h:24,ox:0,oy:0,n:8,draw:function(p,f){ inSlab(p,0,0,24,24,IFG,f*17+3); }};
SPX.in_brick={w:32,h:32,ox:0,oy:0,opts:['','d'],draw:function(p,f,o){ p.bricks(0,0,32,32,o==='d'?RP.brickD:RP.brick,5); }};
function drawBrick(px,py,w,h,c1,c2){ var c=spx('in_brick',0,c1&&c1!==C.br1?'d':''); px=Math.round(px); py=Math.round(py); for(var y=0;y<h;y+=32)for(var x=0;x<w;x+=32){ var a=Math.min(32,w-x),b=Math.min(32,h-y); ctx.drawImage(c,0,0,a,b,px+x,py+y,a,b); } }

/* ===== MILL HALL background, 24 px grid. o = 'w,h,doorX,graves,light' in tiles ===== */
function inMillWin(p,x,y,w,h,k,g){ var I=RP.iron,j,i,A=g?3:5,pw=g?7:8,s=k==='n'?['#18204a','#1e2854','#27356a']:k==='e'?['#e0884e','#eea25a','#f7c474']:g?['#74898d','#839a9b','#9db1af']:['#9fcfe0','#b4dde8','#dcf2f2'], B=g?IBD:IBR; function up(i,n){ return Math.round(A*Math.sin((i+0.5)/n*3.1416)); }
  for(i=0;i<w+8;i++){ var a=up(i,w+8); p.rect(x-4+i,y-4-a,1,h+5+a,INK); p.rect(x-4+i,y-3-a,1,h+3+a,i%5===4?B[2]:B[5]); }
  for(i=-1;i<=w;i++){ a=up(i+4,w+8); p.rect(x+i,y-a-1,1,h+a+1,INK); }
  for(i=0;i<w;i++){ a=up(i+4,w+8); for(j=-a;j<h;j++){ var ii=(i+1)%pw,jj=(j+pw*3+1)%pw,c; if(j===-a||ii===0||jj===0||i===w-1)c=I[k==='n'?1:2]; else { var q=ph(Math.floor((i+1)/pw),Math.floor((j+pw*3+1)/pw),g?9:4); c=q<0.25?s[0]:s[1]; if(k!=='n'){ if((i+j+66)%22<4)c=s[2]; if(g&&q>0.84)c='#4a4a55'; } else if(ph(i,j,8)>0.985)c='#e8ecd8'; } p.set(x+i,y+j,c); } }
  p.rect(x-6,y+h,w+12,5,INK); p.rect(x-5,y+h,w+10,3,g?RP.stone[2]:RP.stoneW[3]); p.rect(x-5,y+h,w+10,1,g?RP.stone[3]:RP.stoneW[5]); p.rect(x-5,y+h+3,w+10,1,g?RP.stone[1]:RP.stoneW[2]); }
function inBarrel(p,x,y,r){ inSub(p,x,y,14,17,function(q){ var W=r||RP.wood; q.fn(1,3,12,12,function(X,Y,u,v){ if((u===0||u===11)&&(v===0||v===11))return null; var c=u<2?W[4]:u<4?W[5]:u<8?W[3]:W[2]; if(u%3===2)c=W[1]; if(v===2||v===8)c=RP.iron[u<4?4:2]; if(v===3||v===9)c=RP.iron[1]; return c; }); q.ell(6.5,3,5,1.7,W[4]); q.ell(6.5,3.2,3.6,1,W[2]); }); }
function inCrate(p,x,y,w,h,r){ inSub(p,x,y,w+2,h+2,function(q){ q.rect(1,1,w,3,r[4]); q.rect(1,1,w,1,r[5]); q.planksH(1,4,w,h-3,r,3,x); q.rect(1,4,2,h-3,r[4]); q.rect(w-1,4,2,h-3,r[2]); q.rect(1,4,w,1,r[1]); q.rect(1,h,w,1,r[1]); q.set(2,6,r[1]); q.set(w-1,6,r[0]); q.set(2,h-2,r[1]); q.set(w-1,h-2,r[0]); q.rect(4,2,4,1,r[3]); }); }
function inSack(p,x,y,s){ inSub(p,x,y,14,16,function(q){ var r=RP.woodP; q.ell(6.5,9.5,5.4,5,r[3]); q.rect(2,11,10,4,r[3]); q.ell(5,8.5,3,3.5,r[4]); q.rect(2,14,10,1,r[2]); q.rect(11,9,1,5,r[2]); q.rect(4,2,5,3,r[4]); q.rect(4,4,6,1,RP.red[2]); q.set(3,2,r[5]); q.set(9,1,r[3]); q.set(9,7,r[2]); q.set(8,8,r[2]); q.rect(5,10,3,2,s||RP.cloth[2]); }); }
function inBale(p,x,y){ inSub(p,x,y,18,13,function(q){ var L=RP.wool; q.rect(1,1,16,11,L[3]); q.rect(1,1,16,3,L[4]); q.rect(2,1,12,1,L[5]); q.rect(1,10,16,2,L[2]); q.rect(15,4,2,7,L[2]); [4,11].forEach(function(i){ q.rect(i,1,2,11,RP.wood[2]); q.rect(i,1,1,11,RP.wood[4]); }); q.set(8,6,L[2]); q.set(9,7,L[2]); q.set(2,7,L[2]); }); }
SPX.in_mill={w:function(o){ return (o||'14,11,7,0,d').split(',')[0]*24; },h:function(o){ return (o||'14,11,7,0,d').split(',')[1]*24; },ox:0,oy:0,opts:['14,11,7,0,d'],draw:function(p,f,o){ var a=(o||'14,11,7,0,d').split(','),F2=24,tw=+a[0],th=+a[1],dx=+a[2]*F2,g=a[3]==='1',k=a[4],W=tw*F2,Hh=th*F2,B=g?IBD:IBR,F=g?IFD:IFG,S1=g?RP.stone:RP.stoneW,D=g?RP.woodG:RP.wood,i,j,x,y;
  p.rect(0,0,W,Hh,INK);
  /* floor: slabs two cells long, joints lie on the grid */
  for(y=0;y<th-3;y++)for(x=(y%2?-1:0);x<tw-2;x+=2){ var x0=Math.max(0,x),x1=Math.min(tw-2,x+2); inSlab(p,24+x0*24,48+y*24,(x1-x0)*24,24,F,x*7+y*31+5); }
  /* wall */
  p.bricks(24,6,W-48,36,B,3); p.rect(24,0,W-48,8,INK); p.rect(24,1,W-48,6,D[2]); p.rect(24,1,W-48,1,D[4]); p.rect(24,6,W-48,1,D[1]); for(i=30;i<W-40;i+=23)p.rect(i,3+(i%2),9,1,D[3]); p.dark(24,8,W-48,3,0.28);
  p.rect(24,41,W-48,7,INK); p.fn(24,42,W-48,5,function(X,Y,u,v){ return u%24===23?S1[1]:v===0?S1[4]:v===4?S1[1]:S1[2]; });
  var nb=Math.max(1,Math.round((tw-2)/4)),bw=(W-48)/nb;
  for(i=0;i<nb;i++){ x=Math.round(24+(i+0.5)*bw); if(g)inMillWin(p,x-18,18,36,15,k,1); else inMillWin(p,x-28,17,57,18,k,0); }
  /* posts between the bays carry the beam */
  for(i=0;i<=nb;i++){ x=i===0?24:i===nb?W-32:Math.round(24+i*bw)-4; p.rect(x-1,7,10,35,INK); p.rect(x,7,8,35,D[2]); p.rect(x,7,1,35,D[4]); p.rect(x+1,7,1,35,D[3]); p.rect(x+6,7,2,35,D[1]); p.rect(x-3,7,14,4,INK); p.rect(x-2,7,12,2,D[3]); p.rect(x-2,7,12,1,D[4]); p.rect(x-1,40,10,7,INK); p.rect(x,41,8,5,S1[3]); p.rect(x,41,8,1,S1[5]); p.rect(x,45,8,1,S1[1]); }
  p.dark(24,48,W-48,5,0.26); p.dark(24,53,W-48,3,0.12); p.dark(24,56,3,Hh-80,0.18); p.dark(27,56,2,Hh-80,0.08); p.dark(W-26,56,2,Hh-80,0.1);
  /* tall windows throw slanting patches on the slabs, two stepped tones */
  if(k!=='n')for(i=0;i<nb;i++){ x=Math.round(24+(i+0.5)*bw); var al=(k==='e'?0.17:0.2)*(g?0.45:1),n=g?2:4,pw=g?17:14; for(j=0;j<52;j++){ if(j%18>15)continue; for(var c=0;c<n;c++){ var X=x-(n*pw>>1)+c*pw+Math.floor(j/4); p.light(X,57+j,pw-2,1,al*(j>35?0.55:1)); } } }
  /* very little by the walls: only the two ends */
  inBarrel(p,W-49,31,D); if(!g)inSack(p,33,32); else inCrate(p,34,34,13,11,D);
  for(i=1;i<nb;i++)inLamp(p,Math.round(24+i*bw),14,g);
  if(g)for(i=0;i<nb;i++){ x=Math.round(24+(i+0.5)*bw)+27; for(j=8;j<30;j+=2){ p.set(x,j,RP.iron[3]); p.set(x+(j%4?1:0),j+1,RP.iron[1]); } p.rect(x-1,30,3,3,RP.iron[2]); }
  /* cut walls: quiet brick from above */
  var cap=function(x,y,w,h){ p.fn(x,y,w,h,function(X,Y,u,v){ var vert=h>w,s=vert?u:v,t=vert?v:u,row=Math.floor(s/10),z=(t+row*9)%18; return s%10===9||z===17?B[1]:s%10===0?B[3]:B[2]; }); };
  cap(2,2,20,Hh-4); cap(W-22,2,20,Hh-4); cap(22,Hh-22,W-44,20); p.dark(2,2,20,Hh-4,0.12); p.dark(W-22,2,20,Hh-4,0.12); p.dark(22,Hh-22,W-44,20,0.12);
  p.rect(22,2,2,Hh-24,INK); p.rect(W-24,2,2,Hh-24,INK); p.rect(22,Hh-24,W-44,2,INK); p.rect(21,2,1,Hh-26,B[4]); p.rect(24,Hh-22,W-48,1,B[4]);
  /* gate: oak posts, leaves folded back, worn step */
  [0,1].forEach(function(s){ var X=s?dx+27:dx-18,R0=g?RP.woodG:RP.wood; p.rect(X-1,Hh-21,17,20,INK); p.planksV(X,Hh-20,15,18,R0,5,s); p.rect(X,Hh-20,15,1,R0[5]); [Hh-16,Hh-7].forEach(function(q){ p.rect(X,q,15,2,RP.iron[1]); p.rect(X,q,15,1,RP.iron[3]); }); });
  p.rect(dx-4,Hh-25,32,25,INK); p.rect(dx-3,Hh-24,3,24,D[3]); p.rect(dx-3,Hh-24,1,24,D[5]); p.rect(dx+24,Hh-24,3,24,D[3]); p.rect(dx+24,Hh-24,1,24,D[4]); inSlab(p,dx,Hh-24,24,24,F,4); p.rect(dx,Hh-7,24,6,S1[3]); p.rect(dx,Hh-7,24,1,S1[5]); p.rect(dx,Hh-2,24,1,S1[1]); if(k!=='n')p.light(dx,Hh-18,24,17,k==='e'?0.12:0.2);
}};
function inLamp(p,x,y,g){ var B=g?RP.iron:RP.brass; inSub(p,x-5,y,11,14,function(q){ q.rect(5,1,1,3,RP.iron[3]); q.rect(3,3,5,2,B[3]); q.rect(3,3,5,1,B[5]); q.rect(3,5,5,5,RP.glow[3]); q.rect(4,6,3,3,RP.glow[5]); q.rect(3,5,1,5,B[2]); q.rect(7,5,1,5,B[2]); q.rect(2,10,7,2,B[3]); q.rect(2,11,7,1,B[1]); }); }
/* selection: four pixel corners */
function inCorners(x,y,c1,c2,t,z){ z=(z||16)-1; var o=Math.floor(t*2)%2; [[x-o,y-o,1,1],[x+z+o,y-o,-1,1],[x-o,y+z+o,1,-1],[x+z+o,y+z+o,-1,-1]].forEach(function(q){ var X=q[0],Y=q[1],a=q[2],b=q[3]; R(a>0?X-1:X-4,b>0?Y-1:Y-1,6,3,INK); R(a>0?X-1:X-1,b>0?Y-1:Y-4,3,6,INK); }); [[x-o,y-o,1,1],[x+z+o,y-o,-1,1],[x-o,y+z+o,1,-1],[x+z+o,y+z+o,-1,-1]].forEach(function(q){ var X=q[0],Y=q[1],a=q[2],b=q[3]; R(a>0?X:X-3,Y,4,1,b>0?c1:c2); R(X,b>0?Y:Y-3,1,4,a>0?c1:c2); }); }
function drawFactory(sc,t){
  var w=sc.w,h=sc.h,k=inKey(),g=S.inG?1:0,gw=w-2,gh=h-3,i;
  spr('in_mill',0,0,0,[w,h,sc.doorX,g,k].join(','));
  var nb=Math.max(1,Math.round((w-2)/4)),bw=(w-2)*FT/nb,fl=[0,1,0,2][Math.floor(t*5)%4]; for(i=1;i<nb;i++){ var lx=FT+i*bw; inGlow(lx,22,14+fl,11,'255,200,90',k==='n'?0.16:0.06); if(k!=='d'||g)inGlow(lx,74,46+fl,19,'255,190,90',k==='n'?0.08:0.04); }
  forCells(function(c,gx,gy){ drawCell(c,gx,gy,(gx+1)*FT,(gy+2)*FT,t); });
  if(S.tool==='wheel'&&MODE!=='dlg'&&!S.inG){ for(var wy=0;wy<gh;wy++){ if(cell(gw-1,wy))continue; ctx.fillStyle='rgba(134,208,111,0.32)'; ctx.fillRect(gw*FT,(wy+2)*FT,FT,FT); R(gw*FT,(wy+2)*FT,FT,1,'#86d06f'); } }
  if(HOV&&HOV[0]>=0&&HOV[1]>=0&&HOV[0]<gw&&HOV[1]<gh){
    var hx=(HOV[0]+1)*FT, hy=(HOV[1]+2)*FT;
    if(DEF[S.tool]&&!cell(HOV[0],HOV[1])){ctx.globalAlpha=0.55;drawCell(mk(S.tool,S.rot),HOV[0],HOV[1],hx,hy,t);ctx.globalAlpha=1;}
    inCorners(hx,hy,RP.gold[5],RP.gold[3],t,FT);
  }
  var dr=[];
  S.workers.forEach(function(wk){
    if(wk.cx==null||wk.og)return; var best=null;
    [[0,1],[0,-1],[1,0],[-1,0]].forEach(function(o){ if(best)return; var nx=wk.cx+o[0],ny=wk.cy+o[1]; if(nx<0||ny<0||nx>=gw||ny>=gh)return; var c=cell(nx,ny); if(!c||c.type==='shaft')best=[nx,ny,o]; });
    if(!best)best=[wk.cx,wk.cy,[0,1]];
    var m=cell(wk.cx,wk.cy), busy=!!(m&&m.state==='работает'), low=best[2][1]===1;
    var fx=(best[0]+1)*FT+FT/2+(low?7:0), fy=(best[1]+2)*FT+FT-3+(low?2:0), face=low?1:best[2][1]===-1?0:(best[2][0]===1?3:2);
    dr.push({y:fy,f:function(){drawChar(palFor(wk.id),face,0,fx,fy,busy);}});
  });
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();});
  if(k==='n'){ var sh=[w*FT,h*FT,g?32:24].join(','); for(i=1;i<nb;i++)sh+=';'+Math.round(FT+i*bw)+',60,130,100'; spr('in_shade',0,0,0,sh); }
}

function drawHome(sc,t){
  var k=inKey(), rf=S.rep.roof?1:0, fl=S.rep.floor?1:0; spr('in_home',0,0,0,''+rf+fl+k);
  if(!rf){ spr('in_hole',98,0,0,k); if(k!=='n'){ var lc=k==='e'?'255,190,110':'255,244,196'; for(var q=0;q<2;q++){ ctx.fillStyle='rgba('+lc+','+(q?0.17:0.13)+')'; for(var y=14;y<80;y++){ var w=(q?9:16)+Math.floor(y/10)*2; ctx.fillRect(113-(w>>1),y,w,1); } } inGlow(113,82,17,6,lc,0.12); } }
  /* warmth of the fire on the floor */
  var fk=Math.floor(t*7)%4, fg=(k==='n'?0.15:0.09); inGlow(9.5*T-3,3*T+5,22+[0,1,0,2][fk],10+[0,0,1,0][fk],'255,150,50',fg);
  var dr=[];
  if(!rf)dr.push({y:5*T,f:function(){ var u=(t*1.1)%1,yy=14+Math.round(u*u*56); shad(111,78,12,3,0.25); spr('in_tub',111,80,u<0.86?(Math.floor((t*1.1)%1*4)+3)%4:0); R(111,yy,1,3,RP.water[4]); R(111,yy+2,1,1,RP.water[5]); if(u<0.18){ R(107-u*10,69-u*20,1,1,RP.water[5]); R(115+u*10,68-u*16,1,1,RP.water[5]); } }});
  dr.push({y:3*T,f:function(){ drawStove(9*T,2*T,t); }});
  dr.push({y:5*T,f:function(){ var on=(M&&M.type==='spin')||HWON.spin, cx=3*T+8, by=5*T; shad(cx,by-1,14,2,0.28);
    if(homeHas('mule'))spr('in_mule',cx,by,on?Math.floor(t*6)%6:0); else if(homeHas('frame'))spr('in_frame',cx,by,on?Math.floor(t*12)%4:0); else spr('in_spin',cx,by,on?Math.floor(t*12)%4:0); }});
  dr.push({y:8*T,f:function(){ var on=(M&&M.type==='weave')||HWON.weave, o=!S.rep.loom?'x':homeHas('power')?'p':homeHas('shuttle')?'s':''; shad(4*T,8*T-1,18,2,0.3); spr('in_loom',3*T,8*T,on&&o!=='x'?Math.floor(t*(o?11:7))%6:0,o); }});
  if(S.houseDone)dr.push({y:6*T+14,f:function(){drawDiaryStand(t);}});
  dr.push({y:10*T,f:function(){ shad(T+8,10*T-1,9,2,0.3); spr('in_chest',T,10*T); }});
  dr.push({y:5*T,f:function(){ spr('in_bed',15*T,5*T); }});
  dr.push({y:10*T,f:function(){ shad(7*T,10*T-1,18,2,0.3); spr('in_table',6*T,10*T); }});
  hwDraw(dr); drawHomeLove(dr,t);
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();});
  if(k==='n'){ R(138,3,2,1,RP.glow[2]); R(138,4,2,1,RP.glow[4]); spr('in_shade',0,0,0,'288,176,38;149,48,92,58;216,116,52,40;60,86,56,40'); inGlow(13*T+8,7*T+8,20+fk%2,12,'255,190,90',0.06); if(S.houseDone&&S.cal&&S.cal.ev&&Math.floor(t*2)%2===0)spr('in_bang',15*T+8,6*T-1-(Math.floor(t*4)%2)); }
}
