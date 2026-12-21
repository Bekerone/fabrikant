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

/* ---- second part of the kit: any gable profile, thatch, arched sashes, small props ---- */
function hMix(a,b,k){ return a.map(function(c,i){ var p=pc(c),q=pc(b[i]); return '#'+((1<<24)|(Math.round(p[0]*(1-k)+q[0]*k)<<16)|(Math.round(p[1]*(1-k)+q[1]*k)<<8)|Math.round(p[2]*(1-k)+q[2]*k)).toString(16).slice(1); }); }
var HR={ white:['#6d6478','#9c93a0','#c9c2c0','#ece6da','#faf6ea','#ffffff'], mint:['#3f5f68','#6c928f','#9dbcae','#c6dbc8','#e0eeda','#f6fbea'], moss:hMix(RP.roofR,RP.woodG,0.42), dirty:hMix(RP.plast,RP.woodG,0.42), slateB:hMix(RP.roofS,RP.roofP,0.35), barn:hMix(RP.woodR,RP.woodG,0.35), ash:hMix(RP.stoneW,RP.plast,0.45), navy:hMix(RP.iron,RP.roofB,0.4) };
/* draw something but keep only pixels that pass the test */
function pxClip(p,draw,test){ var t=new Px(p.w,p.h); draw(t); for(var j=0;j<p.h;j++)for(var i=0;i<p.w;i++)if(t.d[(j*p.w+i)*4+3]&&test(i,j))p.set(i,j,t.hex(i,j)); }
/* roof of a building that faces us with its gable. f(d,side) = drop of the edge at distance d from the ridge; th = visible depth of the roof */
function pxChev(p,cx,y,hl,hr,f,th,r,seed,trim){ trim=trim||RP.wood; for(var i=-hl;i<=hr;i++){ var s=i<0?-1:1,d=Math.abs(i),y0=y+Math.round(f(d,s)),c=Math.floor((d+1)/5),k=(d+1)%5,R0=s<0;
    for(var v=0;v<th;v++){ var q=(v+(c%2)*3)%7,n=Math.floor((v+(c%2)*3)/7),b=ph(c*2+(R0?0:1),n,seed|0),bs=b<0.2?2:b>0.85?4:3,col;
      if(v===th-1)col=INK; else if(v===th-2)col=trim[1]; else if(v===th-3)col=R0?trim[3]:trim[2]; else if(v===th-4)col=R0?trim[5]:trim[4]; else if(v===th-5)col=r[0];
      else { if(!R0)bs--; if(k===4)col=r[R0?1:0]; else if(q===6)col=r[1]; else if(k===1&&q<5)col=r[Math.min(5,bs+1)]; else if(k===0)col=r[Math.max(1,bs-1)]; else col=r[bs]; if(v===0)col=r[R0?5:3]; else if(v===1&&k!==4)col=r[R0?4:2]; }
      p.set(cx+i,y0+v,col); } }
  for(v=0;v<th-5;v++){ p.set(cx-1,y+v,r[5]); p.set(cx,y+v,v%5===4?r[1]:r[4]); p.set(cx+1,y+v,r[2]); } }
/* wall under such a roof */
function pxGWall(p,cx,y,hl,hr,f,th,base,mat){ var t=function(i,j){ return i>=cx-hl&&i<=cx+hr&&j<base&&j>=y+Math.round(f(Math.abs(i-cx),i<cx?-1:1))+th-2; };
  pxClip(p,mat,t); for(var i=cx-hl;i<=cx+hr;i++){ var y0=y+Math.round(f(Math.abs(i-cx),i<cx?-1:1))+th; p.dark(i,y0,1,4,0.34); p.dark(i,y0+4,1,2,0.15); } }
/* roof sloping to us with free side shapes: L,Rr = inset(t), t 0 top .. 1 eave */
function pxRoofS(p,x,y,w,h,r,o){ var tmp=new Px(w,h),j,i,t,a,b; tmp.shingles(0,0,w,h,r,o.sw||6,o.sh||5,o.seed||1);
  for(j=0;j<h;j++){ t=j/(h-1); a=Math.round(o.L(t)); b=w-1-Math.round((o.R||o.L)(t)); for(i=a;i<=b;i++)p.set(x+i,y+j,tmp.hex(i,j));
    p.set(x+a,y+j,r[5]); p.set(x+a+1,y+j,r[4]); p.set(x+b,y+j,r[0]); p.set(x+b-1,y+j,r[1]); p.set(x+b-2,y+j,r[1]); p.dark(x+b-9,y+j,7,1,0.16);
    if(j<2)for(i=a;i<=b;i++)p.set(x+i,y+j,(i-a)%5===4&&j?r[2]:r[j?4:5]); }
  a=Math.round(o.L(1)); b=w-1-Math.round((o.R||o.L)(1)); var g=o.trim||RP.wood; p.rect(x+a,y+h-1,b-a+1,1,r[1]); p.rect(x+a-1,y+h,b-a+3,3,INK); p.rect(x+a,y+h,b-a+1,1,g[4]); p.rect(x+a,y+h+1,b-a+1,1,g[2]); }
function pxThatch(p,x0,x1,yt,yb,seed){ var r=RP.roofY,i,j; for(i=x0;i<=x1;i++){ var a=Math.round(yt(i)),b=Math.round(yb(i)),e=Math.min(1,(i-x0)/9),e2=Math.min(1,(x1-i)/12);
    for(j=a;j<=b;j++){ var v=j-a,u=b-j,g=ph(i,(j+Math.floor(ph(i>>1,3,seed)*9))>>3,seed),bs=g<0.2?2:g>0.8?4:3,lay=(v+Math.floor(ph(i>>2,5,seed)*3))%13;
      if(v>11&&u>4){ if(lay===12)bs-=1; if(lay===0)bs=Math.min(4,bs+1); } if(e<0.5)bs++; if(e2<0.6)bs--; if(e2<0.25)bs--;
      if(u<4)bs=u===3?4:u===2?3:2; if(u<2&&ph(i,1,seed)<0.4)bs=1;
      if(v<9){ var z=(i+200)%8,sc=v>=6+(z<4?z:7-z)-2; bs=sc?bs:(v<2?5:4); if(!sc&&((i+v)%8===0||(i-v+80)%8===0))bs=2; if(sc&&v===7)bs=1; }
      p.set(i,j,r[Math.max(0,Math.min(5,bs))]); }
    p.set(i,b+1,INK); } }
/* sash window with free bars, arch height ah, glass and light */
function pxSash(p,x,y,w,h,o){ o=o||{}; var fr=o.fr||HR.white,g=o.lit?RP.glow:o.dead?RP.iron:RP.glass,ah=o.ah||0,nx=o.nx==null?2:o.nx,ny=o.ny==null?3:o.ny,c=(w-1)/2;
  if(o.lit){ p.light(x-3,y-2,w+6,h+4,0.12); p.light(x-1,y-1,w+2,h+2,0.12); }
  function top(i,k){ if(!ah)return k; var q=(i-c)/(c-k+0.55); return ah-Math.sqrt(Math.max(0,1-q*q))*(ah-k); }
  p.fn(x,y,w,h,function(X,Y,i,j){ var k; for(k=2;k>=0;k--)if(i>=k&&i<=w-1-k&&j<=h-1-k&&j>=Math.round(top(i,k)))break; if(k<0)return null; if(k===0)return INK; if(k===1)return j<=top(i,1)+1||i===1?fr[4]:fr[2];
    if(nx&&(i-2)%Math.floor((w-3)/nx)===Math.floor((w-3)/nx)-1&&i<w-3)return fr[2]; if(ny&&(j-2)%Math.floor((h-3)/ny)===Math.floor((h-3)/ny)-1&&j<h-3)return fr[i%2?3:2];
    var d=i+j; if(j<=top(i,2)+1)return g[1]; return o.lit?(d%9<3?g[4]:j<h*0.3?g[2]:g[3]):(d%9<2?g[4]:d%9===3?g[4]:j>h*0.6?g[2]:g[3]); });
  if(o.cur){ var ch=h-5-(ah>>1); p.rect(x+2,y+3+(ah>>1),2,ch,o.cur[3]); p.rect(x+2,y+3+(ah>>1),1,ch,o.cur[4]); p.rect(x+w-4,y+3+(ah>>1),2,ch,o.cur[2]); p.rect(x+w-3,y+3+(ah>>1),1,ch,o.cur[1]); }
  if(!o.nosill){ p.rect(x-2,y+h-1,w+4,3,INK); p.rect(x-1,y+h-1,w+2,1,fr[5]); p.rect(x-1,y+h,w+2,1,fr[2]); } }
function pxQuoin(p,x,y,h,r,left){ for(var j=0;j<h;j+=5){ var w=(j/5)%2?4:6,q=left?x:x-w+1; p.rect(q,y+j,w,5,r[1]); p.rect(q,y+j,w-1,4,r[3]); p.rect(q,y+j,w-1,1,r[4]); } }
function pxLeafs(p,b,seed,r){ var t=new Px(p.w,p.h); pxCrown(t,b,r||RP.leaf,seed,-0); for(var j=0;j<p.h;j++)for(var i=0;i<p.w;i++)if(t.has(i,j))p.set(i,j,t.hex(i,j)); }
function pxIvy(p,x,y,w,h,seed){ var q=new Px(p.w,p.h),i,j; for(j=0;j<h;j++){ var t=j/h,hw=w*0.5*(0.22+0.78*Math.pow(t,0.7))*(0.75+0.5*ph(j>>3,seed,1)),cx=x+w/2+Math.sin(j*0.23+seed)*w*0.16; for(i=Math.floor(cx-hw);i<=cx+hw;i++){ var e=Math.abs(i-cx)/(hw+0.5),lf=ph((i+((j>>1)%2))>>1,j>>1,seed); if(e>0.55&&lf<(e-0.4)*1.1)continue; var l=lf*1.1-(i-cx)/(hw+1)*0.4-0.1; q.set(i,y+j,RP.leaf[l>0.85?4:l>0.45?3:l>0.1?2:1]); } }
  for(j=0;j<p.h;j++)for(i=0;i<p.w;i++)if(q.has(i,j)){ p.set(i,j,!q.has(i,j+1)?RP.leaf[1]:!q.has(i,j-1)?RP.leaf[4]:q.hex(i,j)); if(!q.has(i,j+1)&&p.has(i,j+1))p.dark(i,j+1,1,1,0.35); } }
/* round halo of a lamp on whatever is already painted */
function pxHalo(p,cx,cy,r){ for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++){ var d=Math.sqrt(i*i+j*j)/r; if(d<1)p.light(cx+i,cy+j,1,1,d<0.45?0.28:d<0.75?0.17:0.08); } }
function pxTufts(p,x0,x1,y,seed,d){ for(var x=x0;x<x1;x+=3){ var q=ph(x,seed,77); if(q>(d||0.6))continue; var h=2+Math.floor(q*7)%3; p.rect(x,y-h,1,h+1,RP.leaf[3]); p.set(x,y-h,RP.leaf[4]); p.rect(x+1,y-h+1,1,h,RP.leaf[2]); p.rect(x+2,y-h,1,h+1,RP.leaf[ph(x,3,seed)<0.5?3:2]); if(q<0.09)p.set(x+1,y-h-1,RP.gold[5]); else if(q<0.16)p.set(x+1,y-h-1,RP.red[5]); } }
/* soft shadow on the grass: strip under the wall and a slanted patch to the right. Call after outline() */
function pxCast(p,x,b,W,hh,n){ n=n||9; hh=hh||34; function s(i,j,c){ if(i<0||j<0||i>=p.w||j>=p.h||p.d[(j*p.w+i)*4+3])return; p.set(i,j,c); }
  for(var j=b-hh;j<b+4;j++){ var k=Math.min(n,Math.round((j-b+hh)*0.7)); if(j>=b)k-=(j-b)*2; for(var i=x+W-6;i<=x+W+k;i++)s(i,j,i>x+W+k-2?'#26143422':'#26143448'); } for(i=x+1;i<x+W;i++){ s(i,b+1,'#26143460'); s(i,b+2,'#26143448'); s(i,b+3,'#26143424'); } }
function pxBarrel(p,x,y,w,h){ w=w||11; h=h||14; for(var j=0;j<h;j++){ var k=j<2||j>h-3?1:0; for(var i=k;i<w-k;i++){ var u=i/(w-1); p.set(x+i,y+j,RP.wood[u<0.12?3:u<0.35?5:u<0.62?4:u<0.85?3:2]); if(i%3===2)p.set(x+i,y+j,RP.wood[u<0.6?3:1]); } } [2,h-4].forEach(function(q){ p.rect(x,y+q,w,1,RP.iron[4]); p.rect(x+3,y+q,2,1,RP.iron[5]); p.rect(x,y+q+1,w,1,RP.iron[1]); }); p.rect(x+1,y,w-2,1,RP.wood[1]);
  for(j=0;j<h;j++){ k=j<2||j>h-3?0:-1; p.set(x+k,y+j,INK); p.set(x+w-1-k,y+j,INK); } p.rect(x+1,y-1,w-2,1,INK); p.rect(x+1,y+h,w-2,1,INK); }
function pxWheel(p,cx,cy,r,rot){ var i,q; p.ell(cx,cy,r-1,r-1,'#2a182499'); for(var k=0;k<8;k++){ var a=(rot||0)+k*Math.PI/4; for(q=2;q<r-1;q++){ p.set(Math.round(cx+Math.cos(a)*q),Math.round(cy+Math.sin(a)*q),RP.wood[k%4===0?5:4]); } }
  p.ring(cx,cy,r+1,INK,1); p.ring(cx,cy,r,function(x,y,u,v){ return u+v<-0.3?RP.wood[5]:u+v>0.6?RP.wood[2]:RP.wood[4]; },1); p.ring(cx,cy,r-1,function(x,y,u,v){ return u+v<0?RP.wood[3]:RP.wood[2]; },1); p.ring(cx,cy,r-2,INK+'66',1); p.rect(cx-1,cy-1,3,3,RP.iron[1]); p.set(cx-1,cy-1,RP.iron[4]); p.set(cx,cy,RP.brass[4]); }
function pxLamp(p,x,y,lit){ var g=lit?RP.glow:RP.glass; if(lit)pxHalo(p,x+2,y+4,9); p.rect(x+1,y,3,1,INK); p.rect(x,y+1,5,2,RP.iron[1]); p.set(x+1,y+1,RP.iron[4]); p.rect(x,y+3,5,5,INK); p.rect(x+1,y+3,3,4,lit?g[4]:g[2]); p.set(x+2,y+4,lit?g[5]:g[4]); p.set(x+2,y+5,lit?g[5]:g[3]); p.rect(x+1,y+8,3,1,RP.iron[1]); }
function pxAwn(p,x,y,w,h,a,b){ for(var j=0;j<h;j++){ var k=Math.round((1-j/h)*2); for(var i=k;i<w-k;i++){ var s=Math.floor(i/4)%2,c=s?a:b; p.set(x+i,y+j,c[j===0?5:j<h*0.5?4:3]); if(i%4===3)p.set(x+i,y+j,c[2]); } } for(i=0;i<w;i++){ s=Math.floor(i/4)%2; c=s?a:b; p.set(x+i,y+h,c[2]); if(i%4===1||i%4===2)p.set(x+i,y+h+1,c[2]); p.set(x+i,y+h+(i%4===1||i%4===2?2:1),INK); } for(j=0;j<=h;j++){ k=Math.round((1-j/h)*2); p.set(x+k-1,y+j,INK); p.set(x+w-k,y+j,INK); } p.rect(x+2,y-1,w-4,1,INK); }
function pxStep(p,x,y,w){ p.rect(x-1,y,w+2,5,INK); p.rect(x,y,w,2,RP.stone[5]); p.rect(x,y+1,w,1,RP.stone[4]); p.rect(x,y+2,w,2,RP.stone[2]); p.set(x+(w>>1),y+2,RP.stone[1]); }
/* little pictures for signs, 9x9 */
var HICO={
 tools:['.kkkkk...','kwwwwwk..','kgggggkk.','.kkbkk...','..kbk....','..kbk.gg.','..kbkgbb.','..kbk.gg.','..kkk....'],
 bowl:['...g..g..','..g..g...','...g..g..','.kkkkkkk.','kooyoyook','kwwwwwwwk','.kwwwwgk.','..kwwgk..','...kkk...'],
 coin:['..ddddd..','.dyyyyyd.','dyywdddyd','dywdyyyyd','dyddddyyd','dyydyyyyd','dyddddddd','.dyyyyyd.','..ddddd..'],
 bell:['....k....','...dyd...','..dywyd..','..dywyd..','..dyyyd..','.dyyyyyd.','.dyyyyyd.','dddddddd.','...kk....'],
 cross:['...eee...','...ele...','...ele...','eeelleeee','ellllleee','eeeleeeee','...lee...','...lee...','...eee...'],
 ham:['.kkkk....','krrrrkk..','krpprrrk.','krpprrrrk','krrrrrrrk','.krrrrrk.','..kkkkwk.','.....kwwk','......kk.'],
 wheel:['..kkkkk..','.k..b..k.','k.b.b.b.k','k..bbb..k','kbbbdbbbk','k..bbb..k','k.b.b.b.k','.k..b..k.','..kkkkk..'],
 spool:['.kkkkkkk.','.kbbbbbk.','..kwwwk..','..kcccc..','..kwwwkc.','..kcccckc','..kwwwk.c','.kbbbbbk.','.kkkkkkk.'],
 heart:['.rr...rr.','rprr.rrrr','rprrrrrrr','rrrrrrrrr','.rrrrrrr.','..rrrrr..','...rrr...','....r....','.........']};
var HPAL={k:INK,w:'#fff6e0',g:RP.iron[4],b:RP.wood[2],y:RP.gold[4],d:RP.gold[1],o:RP.leafO[3],r:RP.red[3],p:RP.red[5],e:RP.roofG[2],l:RP.roofG[4],c:RP.cloth[3]};
function pxIcon(p,k,x,y){ if(HICO[k])p.art(x,y,HICO[k],HPAL); }
SPX.hico={w:9,h:9,ox:0,oy:0,opts:Object.keys(HICO),draw:function(p,f,o){ pxIcon(p,o,0,0); }};
function pxShop(p,x,y,k,r){ pxSign(p,x,y,13,13,r||RP.plast); pxIcon(p,k,x+2,y+4); }

/* ---- grandfather's house: 6x5 tiles footprint. Flags in o: lit; R = broken roof, W = broken windows and door, F = cracked walls ---- */
function pxHole(p,cx,cy,rx,ry,seed,r){ var x,y,m={}; for(y=cy-ry-1;y<=cy+ry+1;y++)for(x=cx-rx-1;x<=cx+rx+1;x++){ var u=(x-cx)/rx,v=(y-cy)/ry; if(u*u+v*v<0.4+0.85*ph((x+(Math.floor((y+2)/5)%2)*3)/6,Math.floor((y+2)/5),seed)&&p.has(x,y))m[x+','+y]=1; }
  function h(a,b){ return m[a+','+b]; }
  for(var k in m){ var q=k.split(','); x=+q[0]; y=+q[1]; var c='#24152a'; if((x-cx+80)%9<3)c=(x-cx+80)%9===0?RP.woodG[3]:(x-cx+80)%9===1?RP.wood[2]:RP.wood[0]; else if((y-cy+60)%7===0)c=RP.wood[1]; if(!h(x,y-1)||!h(x,y-2))c=INK; else if(!h(x-1,y))c=INK; p.set(x,y,c); }
  for(k in m){ q=k.split(','); x=+q[0]; y=+q[1]; if(!h(x,y+1)&&p.has(x,y+1))p.set(x,y+1,r[5]); if(!h(x+1,y)&&p.has(x+1,y))p.set(x+1,y,r[4]); } }
function pxMoss(p,x,y,w,seed){ for(var i=0;i<w;i++){ var a=Math.sin((i+0.5)/w*3.14)*2.6+ph((x+i)>>1,y,seed)*1.6; for(var j=0;j<a;j++)if(p.has(x+i,y-j))p.set(x+i,y-j,RP.leaf[j>=a-1?4:j===0?1:ph(x+i,j,seed)<0.3?2:3]); } }
function pxBoards(p,x,y,w,h){ p.rect(x,y,w,h,INK); p.rect(x+1,y+1,w-2,h-2,RP.woodG[4]); p.rect(x+2,y+2,w-3,h-3,RP.woodG[2]); p.rect(x+2,y+2,w-4,h-4,'#241a38'); p.rect(x+(w>>1),y+2,1,h-4,RP.woodG[2]); p.set(x+3,y+h-4,RP.glass[3]); p.set(x+4,y+h-4,RP.glass[4]); p.set(x+3,y+h-5,RP.glass[2]); p.set(x+w-4,y+3,RP.glass[3]); p.set(x+w-5,y+3,RP.glass[4]); p.set(x+w-4,y+4,RP.glass[2]);
  [[Math.floor(h*0.25),1],[Math.floor(h*0.62),-1]].forEach(function(q,n){ for(var i=-3;i<w+3;i++){ var yy=y+q[0]+Math.round(q[1]*(i/w)*3-q[1]); p.set(x+i,yy-1,INK); p.set(x+i,yy,RP.woodG[n===1?4:5]); p.set(x+i,yy+1,RP.woodG[(i+n*3)%6===0?2:3]); p.set(x+i,yy+2,INK); if(i===-3||i===w+2)p.rect(x+i,yy,1,2,INK); if(i===-1||i===w)p.set(x+i,yy,INK); } }); }
function pxCrack(p,x,y,n,seed){ for(var i=0;i<n;i++){ p.set(x,y,RP.stoneW[0]); p.set(x+1,y,RP.plast[1]); if(i%4===3){ p.set(x-1,y,RP.plast[0]); p.set(x+2,y,RP.plast[0]); } y++; x+=ph(i,seed,9)<0.5?-1:ph(i,seed,8)<0.6?1:0; } }
function pxBare(p,cx,cy,rx,ry,seed){ p.ell(cx,cy,rx+1,ry+1,function(x,y,u,v){ return ph(x>>1,y>>1,seed)<0.75?RP.plast[1]:null; }); pxClip(p,function(t){ t.bricks(cx-rx-1,cy-ry-1,rx*2+3,ry*2+3,RP.brick,seed); },function(x,y){ var u=(x-cx)/rx,v=(y-cy)/ry; return u*u+v*v<0.75+0.4*ph(x>>1,y>>1,seed); }); }
SPX.h_home={w:124,h:114,ox:12,oy:106,opts:['','lit','R','RWF','W','F','WF'],draw:function(p,f,o){ o=o||''; var bR=o.indexOf('R')>=0,bW=o.indexOf('W')>=0,bF=o.indexOf('F')>=0,lit=o.indexOf('lit')>=0&&!bW,x=12,W=96,b=106,rf=bR?HR.moss:RP.roofR,pr=bF?HR.dirty:RP.plast,wd=bF?hMix(RP.wood,RP.woodG,0.45):RP.wood,i;
  p.rect(x-1,b-46,W+2,46,INK); p.plaster(x,b-46,W,40,pr,3); pxFound(p,x,b-7,W,7,4);
  p.dark(x,b-46,W,6,0.38); p.dark(x,b-40,W,2,0.18);
  if(bF){ pxBare(p,x+64,b-15,6,4,3); pxBare(p,x+27,b-37,4,5,5); pxBare(p,x+85,b-15,7,4,9); pxCrack(p,x+72,b-40,20,3); pxCrack(p,x+11,b-24,12,6); pxCrack(p,x+26,b-28,14,8); }
  pxBeamH(p,x,b-10,W,wd); [0,22,52,74,93].forEach(function(q){ pxBeamV(p,x+q,b-42,34,wd); }); pxBeamH(p,x,b-26,22,wd); pxBeamH(p,x+74,b-26,19,wd);
  pxBrace(p,x+4,b-12,x+17,b-23,wd); pxBrace(p,x+78,b-23,x+89,b-12,wd);
  if(bF){ p.rect(x+8,b-6,8,5,'#1f1428'); p.rect(x+10,b-7,4,1,'#1f1428'); p.rect(x+8,b-2,8,1,RP.stoneW[4]); p.rect(x+82,b-5,6,4,'#1f1428'); p.rect(x+82,b-10,4,3,INK); }
  if(bW){ pxBoards(p,x+6,b-41,12,13); pxBoards(p,x+57,b-37,13,17); pxBoards(p,x+79,b-41,12,13); }
  else { pxWin(p,x+6,b-41,{lit:lit,w:12,h:13,box:RP.red}); pxWin(p,x+57,b-37,{lit:lit,w:13,h:17,cur:RP.red,box:RP.gold}); pxWin(p,x+79,b-41,{lit:lit,w:12,h:13,box:RP.red}); }
  /* roof, sagging when broken */
  var t=new Px(p.w,p.h); pxRoof(t,x-6,b-88,108,44,rf,2,7);
  if(bR){ var sg=function(X){ var u=(X-x)/96; return Math.round(5*Math.exp(-Math.pow((u-0.24)*5,2))+3*Math.exp(-Math.pow((u-0.66)*6,2))); }; for(i=0;i<p.w;i++){ var s=sg(i); for(var j=0;j<p.h;j++){ var v=(j-(b-88))/44,sj=v<0?j:Math.round(j-s*Math.max(0,1-v)); if(v>=0&&v<s/44)continue; if(sj<b-88&&v>=0)continue; if(t.has(i,sj))p.set(i,j,t.hex(i,sj)); } } } else p.blit(t,0,0);
  if(bR){ pxHole(p,x+8,b-63,10,9,3,rf); pxHole(p,x+75,b-61,14,10,8,rf); pxHole(p,x+94,b-49,7,5,5,rf); [[24,-80],[56,-55],[60,-78],[92,-74],[2,-50],[67,-83]].forEach(function(q){ p.rect(x+q[0],b+q[1],5,4,INK); p.rect(x+q[0]+1,b+q[1]+1,4,2,RP.wood[1]); p.rect(x+q[0]+1,b+q[1]+4,5,2,rf[4]); p.rect(x+q[0]+1,b+q[1]+5,5,1,rf[1]); });
    pxMoss(p,x-3,b-46,18,1); pxMoss(p,x+14,b-73,9,2); pxMoss(p,x+58,b-46,16,3); pxMoss(p,x+84,b-82,14,4); pxMoss(p,x+60,b-70,8,5); pxMoss(p,x+33,b-86,8,6); }
  if(bR){ pxChim(p,86+4,b-95,10,24,hMix(RP.brick,RP.woodG,0.25)); p.del(88,b-97,6,6); p.rect(88,b-91,6,1,INK); p.rect(93,b-97,1,6,INK); p.del(94,b-97,3,2); p.rect(94,b-95,4,1,INK); pxMoss(p,90,b-78,9,8); } else pxChim(p,90,b-100,10,26);
  var pl=function(i,j){ return ph(i>>1,j>>1,9)<0.08?pr[2]:pr[3]; };
  pxGable(p,x+40,b-78,19,34,rf,pl,1); p.dark(x+23,b-48,35,3,0.3); pxBeamH(p,x+27,b-50,27,wd);
  if(bW)pxBoards(p,x+35,b-65,11,12); else pxWin(p,x+35,b-65,{lit:lit,w:11,h:12}); if(bR)pxMoss(p,x+47,b-58,7,11);
  /* porch roof on brackets, door, step */
  if(bW){ var dx=x+31,dy=b-32; p.rect(dx,dy,18,32,INK); p.rect(dx+1,dy+1,16,31,wd[2]); p.rect(dx+1,dy+1,1,31,wd[4]); p.rect(dx+2,dy+2,14,30,'#1f1428'); p.planksV(dx+3,dy+3,5,29,RP.woodG,3,4); p.planksV(dx+9,dy+9,6,23,RP.woodG,3,5); p.rect(dx+9,dy+8,6,1,INK); p.rect(dx+3,dy+7,5,1,RP.iron[1]); p.rect(dx+3,dy+25,11,1,RP.iron[1]); p.del; for(i=-3;i<21;i++){ var yy=dy+17-Math.round(i*0.28); p.set(dx+i,yy-1,INK); p.rect(dx+i,yy,1,2,RP.woodG[4]); p.set(dx+i,yy,RP.woodG[5]); p.set(dx+i,yy+2,RP.woodG[2]); p.set(dx+i,yy+3,INK); if(i===-3||i===20)p.rect(dx+i,yy,1,3,INK); if(i===0||i===17)p.set(dx+i,yy+1,INK); } }
  else pxDoor(p,x+31,b-32,18,32,RP.woodR,{pane:1,lit:lit});
  p.rect(x+24,b-37,32,5,INK); for(i=0;i<30;i++){ p.set(x+25+i,b-36,rf[i%5===4?2:5]); p.set(x+25+i,b-35,rf[i%5===4?1:4]); p.set(x+25+i,b-34,rf[i%5===4?1:3]); } p.dark(x+32,b-31,16,3,0.35);
  if(bR){ p.rect(x+40,b-37,6,3,'#24152a'); p.rect(x+40,b-34,6,1,wd[3]); }
  pxStep(p,x+29,b-2,22);
  if(!bW)pxLamp(p,x+26,b-29,lit);
  p.outline();
  if(bF){ pxIvy(p,x-3,b-40,13,42,3); pxIvy(p,x+66,b-30,14,30,6); pxTufts(p,x-3,x+30,b+1,3,0.8); pxTufts(p,x+52,x+98,b+1,5,0.8); } else { pxIvy(p,x+88,b-34,11,34,4); pxTufts(p,x-2,x+27,b+1,3,0.35); pxTufts(p,x+54,x+96,b+1,5,0.4); }
  if(bR){ [[-4,1],[14,2],[60,2],[84,1],[90,3],[66,4]].forEach(function(q,n){ p.rect(x+q[0],b+q[1]-2,6,4,INK); p.rect(x+q[0]+1,b+q[1]-1,4,1,RP.roofR[4]); p.rect(x+q[0]+1,b+q[1],4,1,RP.roofR[n%2?2:3]); }); p.art(x+58,b-91,['.kk....','okkk...','.kikkk.','..kkkkk','...k.k.'],{k:INK,o:RP.gold[3],i:RP.iron[2]}); }
  pxCast(p,x,b,W,40); }};
/* pieces of the fallen fence */
SPX.h_fence={w:48,h:26,ox:0,oy:22,n:2,draw:function(p,f){ var r=RP.woodG; function post(x,y,h,l){ for(var j=0;j<h;j++){ var q=Math.round(l*(1-j/h)); p.rect(x+q,y+j,4,1,r[3]); p.set(x+q,y+j,r[5]); p.set(x+q+3,y+j,r[1]); if(j%5===2)p.set(x+q+1,y+j,r[2]); } p.rect(x+Math.round(l),y,4,1,r[5]); }
  function rail(x0,y0,x1,y1){ var n=Math.abs(x1-x0); for(var i=0;i<=n;i++){ var y=Math.round(y0+(y1-y0)*i/n); p.set(x0+i,y,r[5]); p.set(x0+i,y+1,r[i%9===4?2:4]); p.set(x0+i,y+2,r[1]); } }
  if(f===0){ rail(4,10,20,12); rail(4,16,15,21); rail(22,20,40,22); post(3,5,17,0); post(18,6,16,3); post(35,9,13,-3); } else { rail(3,20,20,18); rail(24,11,42,12); post(6,8,14,5); post(24,6,16,0); post(40,7,15,2); p.rect(30,20,6,3,RP.stone[3]); p.rect(30,20,5,1,RP.stone[5]); }
  p.outline(); pxTufts(p,1,46,23,f+9,0.55); for(var i=2;i<46;i++)if(!p.has(i,23))p.set(i,23,'#26143440'); }};
/* scaffolding for the repair scene */
SPX.h_scaf={w:128,h:112,ox:16,oy:106,draw:function(p){ var r=RP.woodP,b=106,i; [4,42,80,118].forEach(function(x){ p.rect(x,8,4,98,r[3]); p.rect(x,8,1,98,r[5]); p.rect(x+3,8,1,98,r[1]); for(i=20;i<100;i+=30){ p.rect(x-1,i-1,6,1,RP.woodP[4]); p.rect(x-1,i,6,1,RP.woodP[1]); } });
  [24,52,80].forEach(function(y,k){ p.rect(1,y,125,4,INK); p.planksH(2,y+1,123,2,r,9,k); p.rect(2,y+1,123,1,r[5]); }); p.outline(); 
  /* ladder */ for(i=0;i<28;i++){ var x=58+(i>>2); p.rect(x,80-i,2,1,RP.wood[4]); p.rect(x+8,80-i,2,1,RP.wood[2]); if(i%4===2)p.rect(x+2,80-i,6,1,RP.wood[5]); } }};
