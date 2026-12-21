/* ---------- village houses: shared kit ---------- */
/* window 13x15 with frame, sill, glass reflections, optional shutters/curtains/flower box */
function pxWin(p,x,y,o){ o=o||{}; var fr=o.fr||RP.wood,g=o.lit?RP.glow:RP.glass,w=o.w||11,h=o.h||12;
  p.rect(x,y,w,h,INK); p.rect(x+1,y+1,w-2,h-2,fr[3]); p.rect(x+1,y+1,w-2,1,fr[5]); p.rect(x+2,y+2,w-4,h-4,g[2]);
  p.fn(x+2,y+2,w-4,h-4,function(i,j,u,v){ var d=u+v; return o.lit?(v<2?g[2]:(d%7<2?g[4]:g[3])):(d%8<2?g[4]:v>h-8&&u>1?g[2]:g[3]); });
  p.rect(x+2,y+2,w-4,1,o.lit?g[1]:g[0]); var mx=x+(w>>1),my=y+(h>>1)-(h>9?1:0); p.rect(mx,y+2,1,h-4,fr[2]); p.rect(x+2,my,w-4,1,fr[2]); p.set(mx,my,fr[4]);
  if(o.cur){ p.rect(x+2,y+3,2,h-6,o.cur[3]); p.rect(x+w-4,y+3,2,h-6,o.cur[2]); p.rect(x+2,y+3,1,h-6,o.cur[4]); }
  p.rect(x-1,y+h-1,w+2,2,INK); p.rect(x,y+h-1,w,1,fr[4]);
  if(o.sh){ [x-5,x+w].forEach(function(q,k){ p.rect(q,y,5,h,INK); p.rect(q+1,y+1,3,h-2,o.sh[3]); p.rect(q+1,y+1,1,h-2,o.sh[4]); for(var j=y+2;j<y+h-2;j+=2)p.rect(q+1,j,3,1,o.sh[2]); }); }
  if(o.box){ p.rect(x-1,y+h,w+2,4,INK); p.rect(x,y+h+1,w,2,RP.woodR[3]); p.rect(x,y+h+1,w,1,RP.woodR[4]); for(var i=0;i<w;i++){ var q=ph(i,x,17); p.set(x+i,y+h-1,q<0.5?RP.leaf[3]:RP.leaf[4]); if(q>0.35)p.set(x+i,y+h-2,q>0.8?RP.red[4]:q>0.6?RP.gold[5]:RP.leaf[4]); if(i%3===1){ p.set(x+i,y+h-3,o.box[4]); p.set(x+i+1,y+h-2,o.box[3]); } } } }
/* plank door w x h with frame, step, handle */
function pxDoor(p,x,y,w,h,r,o){ o=o||{}; p.rect(x,y,w,h,INK); p.rect(x+1,y+1,w-2,h-1,RP.wood[4]); p.rect(x+1,y+1,1,h-1,RP.wood[5]); p.rect(x+w-2,y+1,1,h-1,RP.wood[2]); p.rect(x+2,y+2,w-4,h-2,INK);
  p.planksV(x+3,y+3,w-6,h-3,r,3,x); p.rect(x+3,y+3,w-6,1,r[1]); p.rect(x+3,y+6,w-6,1,RP.iron[1]); p.rect(x+3,y+h-5,w-6,1,RP.iron[1]); p.set(x+3,y+6,RP.iron[4]); p.set(x+3,y+h-5,RP.iron[4]);
  if(o.pane){ p.rect(x+5,y+5,w-10,6,INK); p.rect(x+6,y+6,w-12,4,o.lit?RP.glow[3]:RP.glass[3]); p.set(x+6,y+6,o.lit?RP.glow[5]:RP.glass[5]); }
  p.rect(x+w-6,y+(h>>1)+1,2,2,RP.brass[4]); p.set(x+w-5,y+(h>>1)+2,RP.brass[2]); }
function pxChim(p,x,y,w,h,r){ p.rect(x-1,y,w+2,h,INK); p.bricks(x,y+1,w,h-1,r||RP.brick,x); p.rect(x+w-2,y+4,2,h-4,(r||RP.brick)[2]); p.rect(x-2,y-1,w+4,4,INK); p.rect(x-1,y,w+2,2,RP.stoneW[4]); p.rect(x-1,y+1,w+2,1,RP.stoneW[2]); p.rect(x+1,y,w-2,1,INK); }
/* hipped front-sloping roof: slightly narrower ridge, eave with fascia and shadow */
function pxRoof(p,x,y,w,h,r,seed,sl){ sl=sl==null?5:sl; var j,i;
  for(j=0;j<h;j++){ var t=j/(h-1),in_=Math.round(sl*(1-t)); for(i=x+in_;i<x+w-in_;i++)p.set(i,y+j,r[3]); }
  var tmp=new Px(w,h); tmp.shingles(0,0,w,h,r,6,5,seed); for(j=0;j<h;j++)for(i=0;i<w;i++)if(p.has(x+i,y+j)){ var c=tmp.hex(i,j); p.set(x+i,y+j,c); }
  /* light falls on the upper left, shade gathers at the right */
  for(j=0;j<h;j++){ t=j/(h-1); in_=Math.round(sl*(1-t)); p.set(x+in_,y+j,r[5]); p.set(x+in_+1,y+j,r[4]); p.set(x+w-in_-1,y+j,r[1]); p.set(x+w-in_-2,y+j,r[1]); p.dark(x+w-in_-9,y+j,7,1,0.16); }
  p.rect(x+sl,y,w-sl*2,2,r[4]); p.rect(x+sl,y,w-sl*2,1,r[5]); for(i=x+sl+4;i<x+w-sl;i+=5)p.set(i,y+1,r[2]);   /* ridge caps */
  p.rect(x,y+h-1,w,1,r[1]); p.rect(x-1,y+h,w+2,3,INK); p.rect(x,y+h,w,2,RP.wood[3]); p.rect(x,y+h,w,1,RP.wood[4]); }
/* triangular front gable (dormer/attic): apex at cx,y ; half-width hw */
function pxGable(p,cx,y,hw,h,r,fill,seed){ var j,i; for(j=0;j<h;j++){ var k=Math.round(hw*(j+1)/h); for(i=cx-k;i<=cx+k;i++)p.set(i,y+j,fill(i,y+j)); }
  for(j=-1;j<h+1;j++){ k=Math.round(hw*(j+1)/h); for(var q=0;q<6;q++){ var c=q===5?INK:q===4?r[1]:q===3?r[2]:q===0?r[5]:q===1?r[4]:r[3]; if(q===2&&((j+seed)%4)===0)c=r[2]; p.set(cx-k-3+q,y+j-1,q===0?INK:c); p.set(cx+k+3-q,y+j-1,q===0?INK:(q===1?r[3]:q===2?r[2]:q===5?INK:r[1])); } }
  p.rect(cx-1,y-3,3,2,r[5]); p.rect(cx-1,y-4,3,1,INK); }
/* timber-framed wall */
function pxTimber(p,x,y,w,h,pl,tr,seed){ p.plaster(x,y,w,h,pl,seed); }
function pxFound(p,x,y,w,h,seed){ p.stones(x,y,w,h,RP.stoneW,6,seed); p.rect(x,y,w,1,RP.stoneW[5]); p.rect(x,y+h-1,w,1,RP.stoneW[0]); }
function pxBeamV(p,x,y,h,r){ r=r||RP.wood; p.rect(x,y,3,h,r[2]); p.rect(x,y,1,h,r[4]); p.rect(x+2,y,1,h,r[1]); for(var j=y;j<y+h;j+=5)p.set(x+1,j+(x%3),r[3]); }
function pxBeamH(p,x,y,w,r){ r=r||RP.wood; p.rect(x,y,w,3,r[2]); p.rect(x,y,w,1,r[4]); p.rect(x,y+2,w,1,r[1]); for(var i=x;i<x+w;i+=7)p.rect(i+2,y+1,3,1,r[3]); }
function pxBrace(p,x0,y0,x1,y1,r){ r=r||RP.wood; p.line(x0,y0,x1,y1,r[3]); p.line(x0+1,y0,x1+1,y1,r[2]); p.line(x0+2,y0,x1+2,y1,r[1]); }
/* hanging sign on an iron bracket */
function pxSign(p,x,y,w,h,r){ p.rect(x-2,y,w+3,1,RP.iron[1]); p.set(x+2,y+1,RP.iron[3]); p.set(x+w-3,y+1,RP.iron[3]); p.rect(x,y+2,w,h,INK); p.rect(x+1,y+3,w-2,h-2,r[4]); p.rect(x+1,y+3,w-2,1,r[5]); p.rect(x+1,y+h,w-2,1,r[2]); }

/* ---- grandfather's house: 6x5 tiles footprint, sprite is taller. anchor = bottom-left of the footprint ---- */
SPX.h_home={w:112,h:108,ox:8,oy:104,opts:['','lit'],draw:function(p,f,o){ var lit=(o||'').indexOf('lit')>=0,x=8,W=96,b=104;
  /* walls */
  p.rect(x-1,b-46,W+2,46,INK); p.plaster(x,b-46,W,40,RP.plast,3); pxFound(p,x,b-7,W,7,4);
  p.dark(x,b-46,W,6,0.38); p.dark(x,b-40,W,2,0.18);
  pxBeamH(p,x,b-10,W); [0,18,46,72,93].forEach(function(q){ pxBeamV(p,x+q,b-42,34); }); pxBeamH(p,x,b-26,18); pxBeamH(p,x+72,b-26,21);
  pxBrace(p,x+3,b-12,x+14,b-23); pxBrace(p,x+76,b-23,x+88,b-12);
  pxWin(p,x+4,b-41,{lit:lit,w:12,h:13,box:RP.red}); pxWin(p,x+54,b-36,{lit:lit,w:13,h:16,cur:RP.red,box:RP.gold}); pxWin(p,x+77,b-41,{lit:lit,w:12,h:13,box:RP.red});
  /* roof */
  pxRoof(p,2,b-88,108,44,RP.roofR,2,7);
  pxChim(p,86,b-100,10,26);
  /* attic gable over the door */
  var pl=function(i,j){ return ph(i>>1,j>>1,9)<0.08?RP.plast[2]:RP.plast[3]; };
  pxGable(p,x+32,b-78,19,34,RP.roofR,pl,1); p.dark(x+15,b-48,35,3,0.3); pxWin(p,x+27,b-64,{lit:lit,w:11,h:12});
  /* porch */
  p.rect(x+18,b-44,30,3,INK); p.rect(x+19,b-43,28,1,RP.wood[4]);
  pxDoor(p,x+24,b-32,18,32,RP.woodR,{pane:1,lit:lit}); p.rect(x+21,b-3,24,4,INK); p.rect(x+22,b-3,22,3,RP.stone[4]); p.rect(x+22,b-1,22,1,RP.stone[2]);
  p.outline(); }};
