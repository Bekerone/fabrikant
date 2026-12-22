/* ---------- mini-games: large close-up scenes 320x192. Only drawing; the logic stays in 80_minigames.js and friends ---------- */
/* ---- mg toolkit: big round forms on top of Px ---- */
/* put a separate layer with its own outline on the picture */
function mgLay(p,f,ol,sel){ var q=new Px(p.w,p.h); f(q); if(ol!==null)q.outline(ol||INK,sel); p.blit(q,0,0); return q; }
/* capsule / turned rod. hw = half-width or function(t,px along) -> half-width; lit from the top-left */
function mgRod(p,x0,y0,x1,y1,hw,r,o){ o=o||{}; var dx=x1-x0,dy=y1-y0,L=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/L,uy=dy/L,mx=o.max||(typeof hw==='number'?hw:10),nl=(-uy)*-0.55+ux*-0.84,k=o.k||0,x,y;
  for(y=Math.floor(Math.min(y0,y1)-mx-1);y<=Math.max(y0,y1)+mx+1;y++)for(x=Math.floor(Math.min(x0,x1)-mx-1);x<=Math.max(x0,x1)+mx+1;x++){
    var a=(x-x0)*ux+(y-y0)*uy,b=(x-x0)*-uy+(y-y0)*ux,t=a/L; if(o.round){ if(a<0||a>L){ var e=a<0?a:a-L,w0=typeof hw==='number'?hw:hw(a<0?0:1,a<0?0:L); if(e*e+b*b>(w0+0.35)*(w0+0.35))continue; } } else if(a<-0.4||a>L+0.4)continue;
    var tt=Math.max(0,Math.min(1,t)),w=typeof hw==='number'?hw:hw(tt,Math.max(0,Math.min(L,a))); if(Math.abs(b)>w+0.35)continue;
    var s=w>0.6?b/w:0,l=s*(Math.abs(nl)<0.2?-1:nl); 
    var i=l>0.78?3:l>0.32?4:l>-0.12?3:l>-0.6?2:1; if(l>0.42&&l<0.66&&w>2.4)i=5; if(w<1.6)i=l>0.1?4:l<-0.3?2:3;
    if(o.grain!==0){ var g=ph(Math.round(b*1.3),Math.floor(a/5),31+(o.seed|0)); if(g<0.13&&i>1)i--; }
    if(o.fold){ var fo=((a+b*b*0.09+(b>0?2:0)+ph(Math.floor(a/9),1,o.seed|0)*3)%9+9)%9; if(fo<1.3)i--; else if(fo<2.6&&i<5)i++; }
    p.set(x,y,r[Math.max(0,Math.min(5,i+k))]); }
  return p; }
/* organic body: smooth union of ellipsoids lit as one surface. b = [[cx,cy,rx,ry,height]..] */
function mgBlob(p,b,r,k){ var w=p.w,h=p.h,z=new Float32Array(w*h),x,y; for(y=0;y<h;y++)for(x=0;x<w;x++){ var s=0; for(var i=0;i<b.length;i++){ var c=b[i],u=(x-c[0])/c[2],v=(y-c[1])/c[3],q=1-u*u-v*v; if(q>0){ var H1=Math.sqrt(q)*(c[4]||Math.min(c[2],c[3])); s+=H1*H1*H1*H1; } } z[y*w+x]=Math.pow(s,0.25); }
  for(y=0;y<h;y++)for(x=0;x<w;x++){ var a=z[y*w+x]; if(a<=0.6)continue; var zx=((x<w-1?z[y*w+x+1]:0)-(x>0?z[y*w+x-1]:0))/2,zy=((y<h-1?z[(y+1)*w+x]:0)-(y>0?z[(y-1)*w+x]:0))/2,n=Math.sqrt(zx*zx+zy*zy+1),l=(zx*0.5+zy*0.78+0.5)/n; var j=l>0.86?5:l>0.6?4:l>0.22?3:l>-0.28?2:1; p.set(x,y,r[Math.max(0,Math.min(5,j+(k||0)))]); } return p; }
/* shaded ball / ellipsoid */
function mgBall(p,cx,cy,rx,ry,r,k){ return p.ell(cx,cy,rx,ry,function(x,y,u,v){ var l=-(u*0.55+v*0.84),q=u*u+v*v; var i=l>0.62&&q<0.8?5:l>0.3?4:l>-0.2?3:l>-0.62?2:1; return r[Math.max(0,Math.min(5,i+(k||0)))]; }); }
/* fleece: soft body made of curls (jittered cells), b = [[cx,cy,rx,ry]..] */
function mgFleece(p,b,r,seed,sz,k){ sz=sz||6; k=k||0; var x0=999,y0=999,x1=-999,y1=-999; b.forEach(function(c){ x0=Math.min(x0,c[0]-c[2]);x1=Math.max(x1,c[0]+c[2]);y0=Math.min(y0,c[1]-c[3]);y1=Math.max(y1,c[1]+c[3]); });
  for(var y=Math.floor(y0-2);y<=y1+2;y++)for(var x=Math.floor(x0-2);x<=x1+2;x++){
    var gx=Math.floor(x/sz),gy=Math.floor(y/sz),d=99,d2=99,bx=0,by=0,cx=0,cy=0,h=0; for(var a=-1;a<2;a++)for(var q=-1;q<2;q++){ var X=gx+a,Y=gy+q,ux=(X+0.2+0.6*ph(X,Y,seed+1))*sz,uy=(Y+0.2+0.6*ph(X,Y,seed+2))*sz,e=Math.sqrt((x-ux)*(x-ux)+(y-uy)*(y-uy)); if(e<d){d2=d;d=e;bx=x-ux;by=y-uy;cx=ux;cy=uy;h=ph(X,Y,seed+3);}else if(e<d2)d2=e; }
    /* a curl belongs to the body when its centre does: gives a scalloped edge */
    var best=9,l=-9; for(q=0;q<b.length;q++){ var c=b[q],u=(cx-c[0])/c[2],v=(cy-c[1])/c[3],w=u*u+v*v; if(w<best)best=w; if(w<=1){ var ll=-(u*0.5+v*0.8); l=ll; } }
    if(best>1)continue; if(d>sz*0.86){ if(best<0.72)p.set(x,y,r[2]); continue; }
    var s=l*1.5+0.1,m=-(bx*0.6+by*0.8)/sz; var i=3.35+s*1.0+m*2.1+(h-0.5)*0.5; if(d2-d<0.9&&(bx+by>0))i-=0.75; if(sz>4&&Math.abs(d-sz*0.36)<0.55&&bx-by*0.4>0)i-=0.55; if(sz>4&&d<sz*0.18)i+=0.35;
    p.set(x,y,r[Math.max(0,Math.min(5,Math.round(i)+k))]); }
  /* close pinholes between the curls */
  var hol=[]; for(y=Math.floor(y0);y<=y1;y++)for(x=Math.floor(x0);x<=x1;x++)if(!p.has(x,y)){ var n=0; [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(D){ for(var q=1;q<=sz;q++)if(p.has(x+D[0]*q,y+D[1]*q)){ n++; break; } }); if(n>3)hol.push([x,y]); } hol.forEach(function(q){ p.set(q[0],q[1],r[Math.max(0,2+k)]); });
  return p; }
/* straight-edge polygon fill */
function mgPoly(p,pts,c){ var y0=1e9,y1=-1e9,i; pts.forEach(function(q){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);}); for(var y=Math.floor(y0);y<=y1;y++){ var xs=[]; for(i=0;i<pts.length;i++){ var a=pts[i],b=pts[(i+1)%pts.length]; if((a[1]<=y+0.5)!==(b[1]<=y+0.5))xs.push(a[0]+(y+0.5-a[1])*(b[0]-a[0])/(b[1]-a[1])); } xs.sort(function(a,b){return a-b;}); for(i=0;i+1<xs.length;i+=2)for(var x=Math.round(xs[i]);x<Math.round(xs[i+1]);x++)p.set(x,y,typeof c==='function'?c(x,y):c); } return p; }
var MGB=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
function mgBay(x,y){ return (MGB[(y&3)*4+(x&3)]+0.5)/16; }
/* vertical blend through a list of colours with a dithered border */
function mgGrad(p,x,y,w,h,cols,f){ var n=cols.length-1; return p.fn(x,y,w,h,function(i,j,u,v){ var t=(f?f(u/w,v/h):v/h)*n,k=Math.floor(t),q=t-k; q=q<0.3?0:q>0.7?1:(q-0.3)/0.4; if(q>mgBay(i,j>>0))k++; return cols[Math.max(0,Math.min(n,k))]; }); }
/* big wooden plank with a lit upper edge, long grain, knots and nail heads */
function mgPlank(p,x,y,w,h,r,seed,o){ o=o||{}; p.fn(x,y,w,h,function(i,j,u,v){ if(v===0)return r[5]; if(v===1)return r[4]; if(v===h-1)return r[1]; if(v===h-2)return r[2];
    var kx=ph(seed,Math.floor(u/53),4)*30+12,ky=h*0.3+ph(seed,Math.floor(u/53),5)*h*0.4,dx=(u%53)-kx,dy=v-ky,kd=Math.sqrt(dx*dx*0.35+dy*dy*1.4); if(h>9&&ph(seed,Math.floor(u/53),6)<0.6){ if(kd<1.1)return r[0]; if(kd<2)return r[1]; if(kd<2.8)return r[2]; if(kd<3.7)return r[4]; }
    var wv=v+Math.round(Math.sin(u*0.05+seed)*1.2+(kd<9&&h>9?(dy>0?1:-1)*(9-kd)*0.2:0)),g=ph(wv,Math.floor((u+wv*13)/17),seed+9),g2=ph(wv,3,seed+2); if(g2<0.3)return g<0.72?r[2]:r[3]; if(g>0.9)return r[4]; if(g<0.08)return r[2]; return r[3]; });
  if(o.nails)[x+3,x+w-5].forEach(function(q){ p.set(q,y+(h>>1),RP.iron[4]); p.set(q+1,y+(h>>1),RP.iron[1]); p.set(q,y+(h>>1)+1,RP.iron[1]); }); return p; }
/* soft dark corners and light shaft are dithered in steps */
function mgVign(p,x0,y0,x1,y1,a){ var d=p.d,w=p.w; for(var y=0;y<p.h;y++)for(var x=0;x<w;x++){ var e=Math.max(x<x0?(x0-x)/x0:x>x1?(x-x1)/(w-x1):0,0),f=Math.max(y<y0?(y0-y)/y0:y>y1?(y-y1)/(p.h-y1):0,0),q=Math.min(1,Math.sqrt(e*e+f*f)),s=q*14,k=Math.floor(s); if(s-k>mgBay(x,y))k++; if(k>0){ var m=1-a*k/14,i=(y*w+x)*4; d[i]*=m; d[i+1]*=1-(1-m)*1.15; d[i+2]*=1-(1-m)*0.75; } } }

/* ---- shared room backdrop. o: spin | weave | cook | fix ---- */
function mgWin(p,x,y,w,h,o){ /* daylight window with a view and a deep sill */
  mgLay(p,function(q){ q.rect(x-4,y-4,w+8,h+8,RP.wood[3]); q.rect(x-4,y-4,w+8,1,RP.wood[5]); q.rect(x-4,y-4,1,h+8,RP.wood[4]); q.rect(x+w+2,y-3,2,h+7,RP.wood[1]); q.rect(x-4,y+h+2,w+8,2,RP.wood[2]); q.rect(x-1,y-1,w+2,h+2,RP.wood[1]);
    mgGrad(q,x,y,w,h,['#79b6dc','#93cce0','#c4e8ee','#f8efc4']);
    q.fn(x,y,w,h,function(i,j,u,v){ var hy=h*0.62+Math.sin(u*0.16)*2.4,h2=h*0.78-Math.sin(u*0.12+1)*2; if(v>h2)return v-h2<1.2?RP.grass[5]:(ph(i>>1,j>>1,4)<0.2?RP.grass[3]:RP.grass[4]); if(v>hy)return v-hy<1.2?'#9fd0a0':'#7fbf92'; return null; });
    q.ell(x+w*0.7,y+h*0.62,4,3.5,RP.leaf[2]); q.ell(x+w*0.68,y+h*0.6,3,2.4,RP.leaf[3]); q.ell(x+w*0.3,y+h*0.22,5,1.5,'#f0fcfa'); q.ell(x+w*0.38,y+h*0.17,3,1.6,'#f0fcfa');
    for(var i=0;i<h-3;i++)if((i%9)<2)for(var k=0;k<4;k++)q.set(x+3+k+((h-i)>>1)%5,y+i,'#ffffff44');
    var mx=x+(w>>1)-1,my=y+(h>>1)-2; q.rect(mx,y,2,h,RP.wood[4]); q.rect(mx+1,y,1,h,RP.wood[2]); q.rect(x,my,w,2,RP.wood[4]); q.rect(x,my+1,w,1,RP.wood[2]); q.rect(x,y,w,1,RP.wood[0]); q.rect(x,y,1,h,RP.wood[0]); });
  mgLay(p,function(q){ mgPlank(q,x-7,y+h+4,w+14,5,RP.woodP,7); }); p.dark(x-6,y+h+10,w+12,2,0.25);
  if(o&&o.cur){ mgLay(p,function(q){ [-1,1].forEach(function(s){ for(var j=0;j<h+6;j++){ var wd=Math.round(6+(j<h*0.45?(h*0.45-j)*0.12:0)+(j>h*0.55?(j-h*0.55)*0.12:0)); for(var i=0;i<wd;i++){ var X=s<0?x-4+i:x+w+3-i,f=(i+(s<0?0:1))%4; q.set(X,y-4+j,o.cur[f===0?4:f===3?2:j%7===3?4:3]); } } q.rect(s<0?x-4:x+w-4,y-4+Math.round(h*0.48),8,2,RP.gold[3]); }); q.rect(x-7,y-7,w+14,2,RP.iron[2]); q.rect(x-7,y-7,w+14,1,RP.iron[4]); mgBall(q,x-8,y-6,1.5,1.5,RP.brass); mgBall(q,x+w+7,y-6,1.5,1.5,RP.brass); }); } }
function mgBoards(p,y0,r,seed){ /* floor in perspective: boards grow towards the viewer, joints fan out */
  var y=y0,k=0; while(y<192){ var h=5+k*2; p.fn(0,y,320,h,function(i,j,u,v){ var row=k,c=160+(i-160)*(1-(j-y0)*0.0022),g=ph(Math.floor(c/19),j,seed+row),jn=((Math.floor(c)+Math.floor(ph(row,seed,3)*71))%71)===0; if(v===h-1||jn)return r[1]; if(v===0)return r[4]; if(v===h-2&&g<0.6)return r[2]; var t=ph(Math.floor((c+Math.floor(ph(row,seed,3)*71))/71),row,seed); return g<0.16?r[2]:g>0.9?r[4]:r[t<0.25?2:3]; }); y+=h; k++; } }
function mgShelf(p,x,y,w,items){ mgLay(p,function(q){ mgPlank(q,x,y,w,4,RP.wood,x); mgRod(q,x+5,y+4,x+5,y+9,1,RP.wood); mgRod(q,x+w-6,y+4,x+w-6,y+9,1,RP.wood); }); p.dark(x+2,y+5,w-4,2,0.3); items.forEach(function(f){ mgLay(p,f); }); }
/* skein / cone / jar props for shelves; (x,y) = bottom centre */
function mgBobbin(q,x,y,r,h){ h=h||12; q.rect(x-4,y-1,9,2,RP.wood[4]); q.rect(x-4,y,9,1,RP.wood[2]); q.rect(x-4,y-h,9,2,RP.wood[4]); q.rect(x-4,y-h+1,9,1,RP.wood[2]); q.fn(x-4,y-h+2,9,h-3,function(i,j,u,v){ var b=(v===0||v===h-4)?1:0; if(u<b||u>8-b)return null; return (v+(u>>1))%3===0?r[2]:u<2?r[4]:u===2?r[5]:u<6?r[3]:r[2]; }); q.rect(x,y-h-2,1,2,RP.wood[3]); }
function mgSkein(q,x,y,r){ q.ell(x,y-4,8,4,function(i,j,u,v){ var a=(i+j*2)%4; return r[a===0?2:v<-0.3?5:v<0.2?4:3]; }); q.ell(x,y-5,3,1,r[1]); }
function mgJug(q,x,y,r){ for(var j=0;j<13;j++){ var w=[2,3,2,2,3,4,5,5,5,5,4,4,3][j]; for(var i=-w;i<=w;i++){ var u=i/w; q.set(x+i,y-12+j,r[u<-0.7?3:u<-0.2?5:u<0.3?4:u<0.75?3:2]); } } q.rect(x-2,y-12,5,1,r[1]); q.line(x+5,y-9,x+7,y-7,r[2]); q.line(x+7,y-6,x+5,y-3,r[2]); }
SPX.mg_room={w:320,h:192,draw:function(p,f,o){ var fl=112;
  /* plaster with stained patches */
  p.fn(0,0,320,fl,function(i,j){ var r=RP.plast,g=ph(i>>2,j>>1,41),b=Math.sin(i*0.045+j*0.03)+Math.sin(i*0.021-j*0.06+2); if(g<0.07)return r[2]; if(g>0.95&&b>0)return r[4]; if(b>1.3)return r[4]; if(b<-1.35)return r[2]; return r[3]; });
  /* missing plaster shows the brick */
  if(o!=='weave')mgLay(p,function(q){ mgPoly(q,[[286,52],[300,49],[312,55],[319,53],[319,74],[308,79],[296,74],[290,64]],function(x,y){ return '#000001'; }); var t=new Px(320,192); t.bricks(280,46,40,40,RP.brick,3); for(var y=40;y<90;y++)for(var x=280;x<320;x++)if(q.has(x,y))q.set(x,y,t.hex(x,y)); },RP.plast[1]);
  /* timber frame */
  function beam(x0,y0,x1,y1,w){ mgLay(p,function(q){ mgPoly(q,[[x0,y0],[x1,y1],[x1+w,y1],[x0+w,y0]],function(x,y){ var u=x-(x0+(x1-x0)*(y-y0)/((y1-y0)||1)),g=ph(Math.round(u),y>>3,x0+5); return RP.wood[u<1?4:u>w-2?1:g<0.25?1:g>0.88?3:2]; }); }); }
  beam(54,14,54,92,8); beam(252,14,252,92,8); beam(4,92,40,14,7); beam(302,92,268,14,7);
  p.fn(0,0,320,16,function(i,j){ return RP.wood[1]; }); mgPlank(p,0,0,320,8,RP.woodR,3); mgPlank(p,0,8,320,8,RP.wood,5); p.rect(0,16,320,1,INK); p.dark(0,17,320,5,0.32); p.dark(0,22,320,3,0.16);
  /* wainscot */
  p.rect(0,88,320,1,INK); mgPlank(p,0,89,320,4,RP.wood,8); p.planksV(0,93,320,fl-96,RP.wood,9,2); p.dark(0,93,320,2,0.35); p.dark(0,93,320,fl-93,0.3); p.rect(0,fl-4,320,1,INK); p.rect(0,fl-3,320,1,RP.wood[4]); p.rect(0,fl-2,320,2,RP.wood[2]);
  mgBoards(p,fl,RP.wood,5); p.dark(0,fl,320,4,0.35); p.dark(0,fl+4,320,3,0.18);
  if(o==='spin'){ mgWin(p,138,36,40,44,{cur:RP.red});
    /* sunlight on the floor */
    mgPoly(p,[[140,116],[186,116],[240,190],[160,190]],function(x,y){ var c=Math.abs((x-140)-(y-116)*0.62-23)<2||(y>150&&y<154); if(!c)p.light(x,y,1,1,0.2); return null; });
    mgShelf(p,66,64,58,[function(q){ mgBobbin(q,74,63,RP.yarn); mgBobbin(q,87,63,RP.cloth); mgSkein(q,103,63,RP.red); },function(q){ mgJug(q,117,63,RP.roofT); }]);
    mgShelf(p,268,96,46,[]); }
  if(o==='weave'){ mgWin(p,10,60,28,34,{cur:RP.cloth}); mgPoly(p,[[8,116],[46,116],[100,190],[30,190]],function(x,y){ p.light(x,y,1,1,0.17); return null; });
    mgShelf(p,274,72,42,[function(q){ mgBobbin(q,282,71,RP.yarn,13); mgBobbin(q,294,71,RP.yarn,13); mgBobbin(q,306,71,RP.red,13); }]); mgShelf(p,274,98,42,[function(q){ mgFold(q,277,97,15,RP.cloth); mgFold(q,295,97,16,RP.red); }]); }
  if(o==='fix'){ mgWin(p,22,56,28,30,{}); mgPoly(p,[[20,116],[60,116],[130,190],[50,190]],function(x,y){ p.light(x,y,1,1,0.17); return null; });
    /* tool rack */
    mgLay(p,function(q){ mgPlank(q,222,56,84,4,RP.wood,4); }); p.dark(223,61,84,2,0.25);
    mgLay(p,function(q){ mgRod(q,234,60,234,72,1.2,RP.woodP); mgPoly(q,[[230,72],[239,72],[237,90],[232,90]],function(x,y){ return RP.iron[x<233?5:x<236?4:3]; }); mgRod(q,254,60,254,66,2,RP.woodR); mgRod(q,254,67,254,86,1.4,RP.iron,{grain:0}); mgPoly(q,[[266,60],[290,60],[290,63],[272,76],[266,76]],function(x,y){ return RP.iron[y<62?5:(x+y)%7===0?5:4]; }); for(var i=0;i<16;i+=2)q.set(273+i,75-Math.floor(i*0.72),RP.iron[2]); mgRod(q,268,60,268,76,2.5,RP.woodR); mgRod(q,300,60,300,80,1.4,RP.woodP); q.rect(295,80,11,6,RP.iron[3]); q.rect(295,80,11,1,RP.iron[5]); q.rect(295,85,11,1,RP.iron[1]); }); }
  mgVign(p,70,46,250,150,0.5); }};
/* folded cloth */
function mgFold(q,x,y,w,r){ for(var k=0;k<3;k++){ q.rect(x,y-3-k*4,w,4,r[3]); q.rect(x,y-3-k*4,w,1,r[5]); q.rect(x,y-k*4,w,1,r[1]); q.rect(x+w-1,y-2-k*4,1,2,r[2]); q.rect(x,y-2-k*4,1,2,r[4]); for(var i=2;i<w-2;i+=4)q.set(x+i,y-1-k*4,r[4]); } }

/* ---- gauge: carved wooden case with brass corners. The scale itself is x 62..258, 12 px high at y ---- */
SPX.mg_gauge={w:228,h:40,ox:14,oy:12,draw:function(p){ /* anchor = (60, y-2) of the old bar */
  mgLay(p,function(q){ q.rect(2,4,224,32,RP.wood[3]); mgPlank(q,2,4,224,7,RP.wood,3); mgPlank(q,2,29,224,7,RP.wood,6); q.rect(2,11,9,18,RP.wood[3]); q.rect(2,11,1,18,RP.wood[5]); q.rect(3,11,1,18,RP.wood[4]); q.rect(217,11,9,18,RP.wood[2]); q.rect(225,11,1,18,RP.wood[1]); for(var j=12;j<29;j+=4){ q.rect(6,j,2,2,RP.wood[2]); q.rect(220,j,2,2,RP.wood[1]); }
    [0,1].forEach(function(a){ [0,1].forEach(function(b){ var X=a?217:0,Y=b?27:2; for(var j=0;j<11;j++)for(var i=0;i<11;i++){ var u=a?10-i:i,v=b?10-j:j; if(u+v>12||(u>6&&v>6))continue; if(u>5&&v>5)continue; q.set(X+i,Y+j,RP.brass[u===0||v===0?(b?2:4):(u+v)===12?1:(u+v)%5===0?5:3]); } mgBall(q,a?222:5,b?33:7,1.6,1.6,RP.brass,1); q.set(a?223:6,b?34:8,RP.brass[0]); }); }); });
  p.rect(12,10,204,20,INK); p.rect(13,11,202,18,RP.wood[0]);
  p.fn(16,14,196,12,function(i,j,u,v){ return v<2?'#1e1420':v<3?'#2a1a24':(ph(i>>2,j,3)<0.12?'#33202a':'#3b2630'); });
  for(var i=0;i<=20;i++){ var X=16+Math.round(i*9.75); p.rect(X,i%5?27:26,1,i%5?1:2,RP.brass[i%5?2:4]); } }};
/* Y = top of the scale (the old y=140) */
function mgGauge(Y,m,zc,zw,flash,ok){ var x0=Math.round(62+(zc-zw/2)*196),x1=Math.round(62+(zc+zw/2)*196); spr('mg_gauge',60,Y-2);
  x0=Math.max(62,x0); x1=Math.min(258,x1); var w=x1-x0,g=['#1f5a3a','#2f8a44','#46ad48','#74cf52','#b9ee74'];
  R(x0,Y,w,12,g[2]); R(x0,Y,w,2,g[3]); R(x0,Y+1,w,1,g[4]); R(x0,Y+9,w,3,g[1]); R(x0,Y+11,w,1,g[0]); R(x0,Y,1,12,g[4]); R(x1-1,Y,1,12,g[1]); for(var i=x0+3;i<x1-4;i+=8){ R(i+2,Y+3,2,2,g[3]); R(i+1,Y+5,2,2,g[3]); R(i,Y+7,2,1,g[3]); }
  var c=62+m*196,on=flash>0; spr('mg_ptr',c,Y,on?(ok?1:2):0);
  if(on){ var k=1-flash/0.3; ctx.globalAlpha=Math.max(0,1-k); var col=ok?'#d8ff9a':'#ff9a7a'; R(62,Y-1,196,1,col); R(62,Y+12,196,1,col); ctx.globalAlpha=1; } }
SPX.mg_ptr={w:13,h:32,ox:6,oy:10,n:3,draw:function(p,f){ var r=f===1?RP.yarn:f===2?RP.red:RP.brass; p.rect(5,8,3,16,INK); p.rect(6,8,1,16,'#fffbe0');
  mgLay(p,function(q){ for(var j=0;j<6;j++){ var w=5-j; for(var i=-w;i<=w;i++)q.set(6+i,3+j,r[i<-w+2?5:i>w-2?2:4]); } q.rect(1,1,11,2,r[4]); q.rect(1,1,11,1,r[5]); q.rect(1,2,11,1,r[3]); for(j=0;j<6;j++){ w=j; for(i=-w;i<=w;i++)q.set(6+i,23+j,r[i<-w+2?4:i>w-2?1:3]); } q.rect(1,29,11,1,r[2]); }); }};
/* tokens: 0 empty socket, 1 success, 2 miss, 3 the current one */
SPX.mg_tok={w:14,h:14,ox:1,oy:3,n:4,draw:function(p,f){ var r=f===1?RP.yarn:f===2?RP.red:null; if(!r){ p.ell(6.5,6.5,6,6,INK); p.ell(6.5,6.5,5,5,function(x,y,u,v){ return v<-0.3?'#1e1420':f===3?RP.brass[1]:'#3b2630'; }); if(f===3)p.ring(6.5,6.5,5.4,RP.brass[4]); return; }
  p.ell(6.5,6.5,6,6,INK); p.ell(6.5,6.5,5,5,function(x,y,u,v){ var l=-(u*0.6+v*0.8),q=u*u+v*v; if(q>0.62)return r[l>0.2?5:l>-0.3?3:1]; return r[l>0.3?3:2]; }); var c=f===1?'#fffff0':'#ffe8d8';
  if(f===1)[[4,7],[5,8],[6,8],[7,7],[8,6],[9,5],[5,7],[6,9],[7,8],[8,7],[9,6]].forEach(function(q){p.set(q[0],q[1],c);}); else for(var i=0;i<5;i++){ p.set(4+i,4+i,c); p.set(9-i,4+i,c); p.set(5+i,4+i,c); p.set(8-i,4+i,c); } }};
SPX.mg_plaq={w:function(o){return +o+16;},h:26,ox:8,oy:9,opts:['96'],draw:function(p,f,o){ var w=+o; mgLay(p,function(q){ mgPlank(q,1,3,w+14,19,RP.wood,w); q.rect(1,3,1,19,RP.wood[5]); q.rect(w+14,3,1,19,RP.wood[1]); [4,w+9].forEach(function(x){ q.rect(x,0,2,4,RP.iron[3]); q.set(x,0,RP.iron[5]); mgBall(q,x+0.5,5,1.4,1.4,RP.brass,1); }); }); p.dark(6,8,w+4,11,0.18); }};
function mgToks(n,res,x,y,step,cur){ spr('mg_plaq',x,y,0,String((n-1)*step+12)); for(var i=0;i<n;i++)spr('mg_tok',x+i*step,y-1,i<res.length?(res[i]?1:2):(cur&&i===res.length?3:0)); }
/* burst of sparks / wool puffs around a point during the flash */
function mgBurst(cx,cy,fl,ok,n,rad){ if(fl<=0)return; var k=1-fl/0.3; n=n||10; rad=rad||22; for(var i=0;i<n;i++){ var a=i/n*6.283+i*0.7,d=(0.25+k*0.85)*rad*(0.7+0.5*ph(i,3,8)),x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*0.8+k*k*6,s=k<0.4?3:k<0.75?2:1; var c=ok?['#fffbd0','#ffe388','#b9e468'][i%3]:['#f8a987','#d14a42','#7d1f32'][i%3]; if(s===3){ R(x-1,y,3,1,c); R(x,y-1,1,3,c); } else R(x,y,s,s,c); } }
/* gentle dust in the light */
function mgMotes(t,x,y,w,h,n){ for(var i=0;i<n;i++){ var u=(ph(i,1,77)+t*0.012*(1+ph(i,2,7)))%1,v=(ph(i,3,77)+Math.sin(t*0.4+i)*0.03-t*0.008+9)%1; R(x+u*w,y+v*h,1,1,'rgba(255,240,190,'+(0.35+0.3*Math.sin(t*1.3+i*2)).toFixed(2)+')'); } }

/* ---------- spinning ---------- */
var MGW={cx:98,cy:86,r:38};
SPX.mg_wheel={w:88,h:88,ox:44,oy:44,n:8,opts:['0','1','2','3'],draw:function(p,f,o){ var c=43.5,i,a,up=+(o||0),N=10,st=6.2832/N;
  mgLay(p,function(q){ for(i=0;i<N;i++){ a=i*st+f/8*st; mgRod(q,c+Math.cos(a)*5,c+Math.sin(a)*5,c+Math.cos(a)*34,c+Math.sin(a)*34,function(t){ return t<0.12?1.6:t<0.2?2.4:t<0.28?1.2:t<0.62?1.2+Math.sin((t-0.28)/0.34*3.14)*1.1:t<0.7?1:t<0.76?2.2:1.1; },RP.wood,{max:3,k:0}); } });
  /* rim: outer band, groove for the driving band, inner band */
  mgLay(p,function(q){ q.ring(c,c,41,function(x,y,u,v){ var d=Math.sqrt((x-c)*(x-c)+(y-c)*(y-c)),l=-(u*0.55+v*0.84),s=d>39.4?1:d>38?-1:d>35?0:-2; var seg=Math.floor((Math.atan2(y-c,x-c)-f/8*st+12.566)/1.0472),jn=Math.abs(((Math.atan2(y-c,x-c)-f/8*st+12.566)%1.0472))<0.03;
      if(s===-1)return RP.wood[l>0.2?1:0]; if(jn)return RP.wood[1]; var b=l>0.45?5:l>0.05?4:l>-0.45?3:2; if(s===-2)b=l>0.3?2:l>-0.3?3:4; if(s===1)b=Math.max(2,b); var g=ph(Math.floor((Math.atan2(y-c,x-c)-f/8*st+12.566)*9),Math.floor(d),3); if(g<0.18)b--; return RP.wood[Math.max(1,Math.min(5,b))]; },8); });
  if(up)for(i=0;i<up*2;i++){ a=i*6.2832/(up*2)+f/8*st+0.3; for(var k=-3;k<=3;k++){ var b=a+k*0.022; for(var d=33;d<=41;d++)p.set(Math.round(c+Math.cos(b)*d),Math.round(c+Math.sin(b)*d),RP.brass[Math.abs(k)===3?1:d>39?5:d<35?2:k<0?4:3]); } }
  /* hub */
  mgLay(p,function(q){ mgBall(q,c,c,6.5,6.5,RP.wood); q.ring(c,c,6.4,function(x,y,u,v){return RP.wood[u+v<0?5:1];}); mgBall(q,c,c,3.4,3.4,RP.brass,0); }); p.set(43,43,RP.brass[5]); p.set(44,44,RP.brass[0]); p.set(45,44,RP.brass[1]); }};
function mgTurn(t){ /* profile of a turned post */ return t<0.08?3.6:t<0.14?2:t<0.2?3.8:t<0.26?2:t<0.62?2+Math.sin((t-0.26)/0.36*3.14)*1.9:t<0.68?1.8:t<0.76?3.6:t<0.82?2:3; }
/* the stand behind (o='b') and in front (o='f') of the wheel */
SPX.mg_stand={w:320,h:192,opts:['b','f'],draw:function(p,f,o){ var cx=MGW.cx,cy=MGW.cy;
  if(o==='b'){ /* shadow */ for(var y=0;y<9;y++)p.rect(50+y*2,150+y,220-y*3,1,'#2614344d');
    mgLay(p,function(q){ mgRod(q,72,126,60,172,mgTurn,RP.wood,{max:5}); mgRod(q,226,114,246,170,mgTurn,RP.wood,{max:5}); mgRod(q,cx+7,118,cx+2,cy-2,2.6,RP.wood,{k:-1}); });
    /* distaff with dressed wool */
    mgLay(p,function(q){ mgRod(q,244,112,244,30,function(t,a){ return a<5?3.2:a<8?1.8:a<13?3.4:a<40?1.5:a>78?2.2:1.3; },RP.wood,{max:4}); mgBall(q,244,28,2.8,2.8,RP.wood); });
    mgLay(p,function(q){ mgFleece(q,[[244,72,9,9],[244,62,14,12],[243,48,11,12],[245,40,6,7]],RP.wool,3,5); });
    for(var i=0;i<13;i++){ p.set(236+i,54+Math.round(i*0.5),RP.red[i<3?4:3]); p.set(236+i,55+Math.round(i*0.5),RP.red[2]); p.set(250-i,51+Math.round(i*0.6),RP.red[i>9?4:3]); }
    mgLay(p,function(q){ mgRod(q,246,58,251,66,1,RP.red,{grain:0}); mgRod(q,246,58,243,67,1,RP.red,{grain:0}); q.rect(244,56,4,4,RP.red[4]); q.rect(245,57,3,3,RP.red[2]); });
    return; }
  /* bench: thick sloping plank, top plane and front edge */
  mgLay(p,function(q){ mgPoly(q,[[52,118],[258,102],[262,107],[56,123]],function(x,y){ var g=ph((y+Math.floor(x*0.078))*3,x>>4,5); return RP.wood[g<0.25?3:g>0.8?5:4]; }); mgPoly(q,[[56,123],[262,107],[262,114],[56,130]],function(x,y){ var v=y-(123-(x-56)*0.0777),g=ph(Math.floor(v),x>>4,8); return RP.wood[v<1?4:v>5.6?1:g<0.3?2:3]; }); });
  for(var i=0;i<5;i++){ var bx=86+i*34,by=Math.round(126-(bx-56)*0.0777); p.rect(bx,by,3,2,RP.wood[1]); p.set(bx+1,by-1,RP.wood[1]); p.set(bx+1,by+2,RP.wood[4]); }
  /* front leg, wheel post */
  mgLay(p,function(q){ mgRod(q,150,120,146,176,mgTurn,RP.wood,{max:5}); });
  mgLay(p,function(q){ mgRod(q,cx-5,121,cx-1,cy+5,function(t){ return t<0.1?4:t<0.2?2.4:t<0.32?4:t<0.42?2.4:t<0.9?3:3.6; },RP.wood,{max:5}); mgBall(q,cx-0.5,cy+0.5,4.4,4.4,RP.wood); mgBall(q,cx-0.5,cy+0.5,2.2,2.2,RP.brass); });
  /* maidens and mother-of-all */
  mgLay(p,function(q){ mgRod(q,182,103,236,99,3,RP.wood,{round:1}); });
  mgLay(p,function(q){ mgRod(q,188,102,188,74,function(t){ return t<0.12?3.4:t<0.2?2:t<0.55?2.8:t<0.62?1.8:t<0.86?2.6:1.6; },RP.wood,{max:5}); mgBall(q,188,73,2.6,2.6,RP.wood); });
  mgLay(p,function(q){ mgRod(q,230,99,230,74,function(t){ return t<0.12?3.4:t<0.2?2:t<0.55?2.8:t<0.62?1.8:t<0.86?2.6:1.6; },RP.wood,{max:5}); mgBall(q,230,73,2.6,2.6,RP.wood); });
  }};
/* flyer with bobbin: frame = spin phase, o = fill 0..6 */
SPX.mg_flyer={w:52,h:28,ox:0,oy:14,n:4,opts:['0','3','6'],draw:function(p,f,o){ var fill=+(o||0),h=[9,6,3,6][f],i;
  mgLay(p,function(q){ mgRod(q,0,14,50,14,1.2,RP.iron,{grain:0}); q.ell(7,14,2.4,6,function(x,y,u,v){return RP.wood[v<-0.4?5:v<0.2?3:1];}); q.set(7,14,INK); });
  /* back arm */ if(f===1||f===3)mgLay(p,function(q){ mgRod(q,14,14-h,40,14-h,1,RP.wood,{k:-1}); });
  mgLay(p,function(q){ q.ell(14,14,1.8,6.5,function(x,y,u,v){return RP.wood[v<-0.4?5:v<0.2?4:2];}); q.ell(35,14,1.8,6.5,function(x,y,u,v){return RP.wood[v<-0.4?5:v<0.2?4:2];}); });
  mgLay(p,function(q){ var rr=2.2+fill*0.75; q.fn(16,14-9,18,19,function(x,y,u,v){ var d=(y-14)/(rr+Math.sin(u/17*3.14)*1.2); if(Math.abs(d)>1)return null; var tw=(u+Math.round(d*2)+f)%3===0; if(fill<1)return RP.wood[d<-0.3?4:d<0.3?3:2]; return RP.yarn[Math.max(1,(d<-0.55?4:d<-0.15?5:d<0.35?3:2)-(tw?1:0))]; }); });
  mgLay(p,function(q){ if(h>4||1){ q.ell(42,14,2,h+1,function(x,y,u,v){return RP.wood[v<-0.3?5:v<0.3?4:2];}); mgRod(q,16,14+h,42,14+h,1.3,RP.wood); if(f!==1&&f!==3)mgRod(q,16,14-h,42,14-h,1.3,RP.wood); for(i=18;i<40;i+=4){ q.set(i,14+h+2,RP.iron[4]); } } });
  }};
/* ---------- hands: brown fingerless leather gloves, blue sleeve of the hero with a rolled cuff ---------- */
/* palettes: [contour, shadow, body, light] */
var HVS=['#33182a','#c9805f','#ecb48a','#fcd8ac'],HVG=['#33182a','#6d3b2a','#9c5f36','#c98e4e'],HVB=['#33182a','#4a2b2c','#6b4234','#8f6242'];
/* who = 'p' (the player) or 'd' (the dealer: bare hand, white cuff, black coat) */
var HVW={p:{glove:1,sl:['#1f2a5c','#2f58a4','#3f74c2','#78a8e6'],cuff:['#1f2a5c','#c9b49c','#f4ecd8','#fffdf4'],roll:1},d:{glove:0,sl:['#120e1c','#241f30','#38303f','#5c5264'],cuff:['#33182a','#b8b0c0','#f4f2f2','#ffffff'],roll:0}};
/* one closed part. s = {c:[chain,..], q:[polygon,..]}; chain = [[x,y,r],..] - a bent tapered finger. o.join = [[x,y,r]..] no contour there; o.sh/hl = width of the shade and light rim */
function hvPart(p,s,c,o){ o=o||{}; var w=p.w,h=p.h,m=new Uint8Array(w*h),x,y;
  (s.c||[]).forEach(function(ch){ for(var k=0;k<ch.length-1;k++){ var a=ch[k],b=ch[k+1],dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1,R0=Math.max(a[2],b[2])+1; for(y=Math.max(0,Math.floor(Math.min(a[1],b[1])-R0));y<=Math.min(h-1,Math.max(a[1],b[1])+R0);y++)for(x=Math.max(0,Math.floor(Math.min(a[0],b[0])-R0));x<=Math.min(w-1,Math.max(a[0],b[0])+R0);x++){ var t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/L)),X=x-a[0]-dx*t,Y=y-a[1]-dy*t,r=a[2]+(b[2]-a[2])*t; if(X*X+Y*Y<=r*r)m[y*w+x]=1; } } });
  if(s.q){ var t1=new Px(w,h); s.q.forEach(function(q){ mgPoly(t1,q,'#ffffff'); }); for(var i=0;i<w*h;i++)if(t1.d[i*4+3])m[i]=1; }
  function M(x,y){ return x>=0&&y>=0&&x<w&&y<h?m[y*w+x]:(o.bleed?1:0); }
  var sh=o.sh==null?2:o.sh,hl=o.hl==null?1:o.hl;
  for(y=0;y<h;y++)for(x=0;x<w;x++){ if(m[y*w+x]){ var col=c[2]; if(sh&&(!M(x+sh,y+sh)||!M(x,y+sh)))col=c[1]; else if(hl&&(!M(x-hl,y-hl)||!M(x,y-hl)))col=c[3]; p.set(x,y,col); }
    else if(o.ol!==0&&(M(x-1,y)&&x>0||M(x+1,y)&&x<w-1||M(x,y-1)&&y>0||M(x,y+1)&&y<h-1)){ var J=false; (o.join||[]).forEach(function(q){ if((x-q[0])*(x-q[0])+(y-q[1])*(y-q[1])<=q[2]*q[2])J=true; }); if(!J)p.set(x,y,c[0]); } }
  return p; }
/* sleeve + cuff from the wrist side (x0,y0) to (x1,y1) */
function hvSleeve(p,x0,y0,x1,y1,r0,r1,who){ var P0=HVW[who],dx=x1-x0,dy=y1-y0,L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,S=P0.sl; function quad(a,b,ra,rb){ return [[x0+ux*a+nx*ra,y0+uy*a+ny*ra],[x0+ux*b+nx*rb,y0+uy*b+ny*rb],[x0+ux*b-nx*rb,y0+uy*b-ny*rb],[x0+ux*a-nx*ra,y0+uy*a-ny*ra]]; }
  hvPart(p,{q:[quad(4,L,r0,r1)]},S,{sh:4,hl:2,bleed:1});
  for(var k=0;k<5;k++){ var a=20+k*15; if(a>L-4)break; p.line(x0+ux*a+nx*(r0-1),y0+uy*a+ny*(r0-1),x0+ux*(a+4)+nx*(r0*0.1),y0+uy*(a+4)+ny*(r0*0.1),S[1]); }
  if(P0.roll){ /* blue cloth turned back over the cream shirt */ hvPart(p,{q:[quad(3,11,r0+1.6,r0+2.2)]},[S[0],S[1],'#5688d2',S[3]],{sh:2,hl:1}); hvPart(p,{q:[quad(-1,3,r0+0.6,r0+1)]},P0.cuff,{sh:1,hl:1}); }
  else { hvPart(p,{q:[quad(-2,6,r0+0.8,r0+1.4)]},P0.cuff,{sh:2,hl:1}); p.rect(Math.round(x0+ux*2+nx*r0*0.4),Math.round(y0+uy*2+ny*r0*0.4),2,2,RP.brass[4]); } }
/* wrist strap, bare forearm and sleeve from the wrist w to the end point e */
function hvArm(p,w,e,r,who){ var dx=e[0]-w[0],dy=e[1]-w[1],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux; hvPart(p,{c:[[[w[0]+ux*2,w[1]+uy*2,r],[w[0]+ux*22,w[1]+uy*22,r+0.8]]]},HVS,{sh:3,hl:1});
  hvSleeve(p,w[0]+ux*(HVW[who].glove?17:12),w[1]+uy*(HVW[who].glove?17:12),e[0],e[1],r+2.2,r+7,who); }
function hvStrap(p,w,e,r){ var dx=e[0]-w[0],dy=e[1]-w[1],L=Math.sqrt(dx*dx+dy*dy),ux=dx/L,uy=dy/L,nx=-uy,ny=ux,R0=r+1.6; hvPart(p,{q:[[[w[0]+nx*R0,w[1]+ny*R0],[w[0]+ux*7+nx*R0,w[1]+uy*7+ny*R0],[w[0]+ux*7-nx*R0,w[1]+uy*7-ny*R0],[w[0]-nx*R0,w[1]-ny*R0]]]},HVB,{sh:2,hl:1}); var x=Math.round(w[0]+ux*3.5)-2,y=Math.round(w[1]+uy*3.5)-2; p.rect(x,y,5,5,RP.brass[1]); p.rect(x,y,4,4,RP.brass[4]); p.set(x,y,RP.brass[5]); p.rect(x+1,y+1,2,2,HVB[1]); }
/* a finger: bare chain with the leather over its first joints. n = how far (in segments) the glove reaches */
function hvFinger(p,c,n,who,join){ var gl=HVW[who].glove; hvPart(p,{c:[c]},HVS,{sh:2,hl:1,join:gl?null:join}); if(!gl)return; var k=Math.floor(n),t=n-k,q=c.slice(0,k+1).map(function(a){ return [a[0],a[1],a[2]+0.7]; }); if(t>0)q.push([c[k][0]+(c[k+1][0]-c[k][0])*t,c[k][1]+(c[k+1][1]-c[k][1])*t,c[k][2]+0.7]); hvPart(p,{c:[q]},HVG,{sh:2,hl:1,join:join}); }
function hvT(o){ var ca=Math.cos(o.a||0),sa=Math.sin(o.a||0),f=o.f||1,m=o.m||1; return function(u,v,r){ var U=u*f,V=v*m; return [o.x+U*ca-V*sa,o.y+U*sa+V*ca,r]; }; }
function hvTip(p,n){ p.rect(Math.round(n[0])-1,Math.round(n[1])-1,3,3,HVS[3]); p.set(Math.round(n[0])+1,Math.round(n[1])+1,HVS[2]); }
/* WHICH HAND: own right palm seen with the fingers up has the thumb on the right, the back of the right hand has it on the left; the left hand is the opposite.
   Closed hand seen from the palm side. The handle runs along u, +u is the thumb/index end; four fingers come from +v, cross in front of the handle, their tips rest on the palm at -v.
   f=-1 (head of the tool to the left) = RIGHT hand; a=-90 deg, f=1 (thumb end up) = LEFT hand.
   o={x,y centre of the grip, a, f, g half thickness of the handle, e end of the arm, fist: the forearm is square to the handle (else it almost continues it)}. stage 0 = arm and palm, 1 = fingers and thumb */
function hvGrip(p,stage,o){ var T1=hvT(o),g=o.g,F=o.fist;
  if(!stage){ var w=F?T1(-1,-24):T1(-27,-4); hvArm(p,w,o.e,7.4,'p');
    hvPart(p,{q:[F?[T1(-15,-7),T1(-13,-20),T1(-8,-26),T1(6,-26),T1(13,-19),T1(15,-8),T1(14,g+5),T1(-13,g+6)]:[T1(-29,-12),T1(-17,-g-9),T1(-4,-g-8),T1(12,-g-4),T1(16,0),T1(14,g+5),T1(-11,g+7),T1(-21,g+3),T1(-29,4)]]},HVG,{sh:3,hl:1}); hvStrap(p,w,o.e,7.6); return; }
  [[-11,5,0.4,3],[-4,6.6,1.6,3.4],[3.4,7,2,3.5],[11,5.6,1,3.4]].forEach(function(q){ var b=g+q[1],t=-g-q[2],c=[T1(q[0]+1,b,q[3]),T1(q[0]+0.6,b+(t-b)*0.5,q[3]+0.2),T1(q[0]-(F?0.6:2.2),t,q[3]-0.4)]; hvFinger(p,c,1,'p'); hvTip(p,c[2]); });
  var c=F?[T1(3,-19,5.8),T1(13,-13,4.8),T1(17,-3,4),T1(14,6,3.2)]:[T1(-16,-g-4,6),T1(-4,-g-7.4,5),T1(9,-g-6.4,4),T1(19,-g-3.4,3.1)]; hvFinger(p,c,1.35,'p',[F?T1(1,-19,8):T1(-19,-g-1,8)]); hvTip(p,c[3]); }
/* Open hand seen from the back, fingers forward along +u, thumb on the -v side (m=1) or on the +v side (m=-1). Fingers to the right: m=1 is a RIGHT hand, m=-1 a LEFT one; turning by a keeps the hand.
   b = bend of the fingers, th = own thumb chain, n = finger length factor */
function hvFlat(p,o){ var T1=hvT(o),who=o.who||'p',gl=HVW[who].glove,b=o.b||0,n=o.n||1,w=T1(-18,3);
  hvFinger(p,(o.th||[[-8,-7,5],[0,-15,4.4],[8,-20,3.7],[14,-22,3]]).map(function(q){ return T1(q[0],q[1],q[2]); }),1.3,who); hvArm(p,w,o.e,7.6,who);
  [[9.6,16,3.1],[3.6,21,3.5],[-2.8,23,3.6],[-9,20,3.5]].forEach(function(q){ var L=q[1]*n,v=q[0],bb=b*(1+(v+9)*0.02),c=[T1(6,v,q[2]+0.3),T1(6+L*0.5,v-0.4+bb*0.4,q[2]),T1(6+L*0.8,v+bb*1.5,q[2]-0.3),T1(6+L,v+bb*3.2+0.4,q[2]-0.8)]; hvFinger(p,c,1.25,who); });
  hvPart(p,{q:[[T1(-23,-6),T1(-12,-11.5),T1(3,-13),T1(8,-10),T1(9,9),T1(5,13.6),T1(-9,14),T1(-21,11)]]},gl?HVG:HVS,{sh:3,hl:1,join:[T1(8,-9,3.6),T1(8,-3,3.6),T1(8,3.6,3.6),T1(8,9.4,3.2)]});
  [-9,-2.8,3.6].forEach(function(v){ var a=T1(3,v+3),c=T1(7,v+3.2); p.line(Math.round(a[0]),Math.round(a[1]),Math.round(c[0]),Math.round(c[1]),(gl?HVG:HVS)[1]); }); if(gl){ hvStrap(p,w,o.e,7.6); [-10,-5,0].forEach(function(u){ var a=T1(u,-1); p.set(Math.round(a[0]),Math.round(a[1]),HVG[3]); }); } }
/* pinch: the tips of thumb and index close on the thread at the anchor, the other fingers are relaxed behind; forearm goes down to the right */
SPX.mg_hand={w:92,h:128,ox:11,oy:47,draw:function(p){
  [[[45,53,3.6],[49,40,3.2],[49,33,2.9],[47,28,2.5]],[[40,50,3.9],[41,35,3.5],[38,25,3.2],[34,20,2.7]],[[35,50,4],[33,35,3.6],[29,26,3.3],[25,21,2.8]]].forEach(function(c){ hvFinger(p,c,1.25,'p',[[c[0][0],c[0][1],4.5]]); });
  var w=[43.5,73],e=[60,128]; hvArm(p,w,e,6.6,'p');
  hvPart(p,{q:[[[29,49],[34,45],[41,45],[48,50],[51,60],[50,74],[38,76],[33,71],[29,62]]]},HVG,{sh:3,hl:1,join:[[34,48,4],[40,47,4],[45,49,4]]}); hvStrap(p,w,e,6.4);
  for(var i=0;i<4;i++)p.set(38+i*3,56+i,HVG[3]); [[36,52],[41,51],[46,54]].forEach(function(q){ p.line(q[0],q[1],q[0]+1,q[1]+4,HVG[1]); });
  /* index: up from the knuckle, over and down on the thread */
  hvFinger(p,[[32,52,4.2],[27,39,3.7],[18,35.8,3.4],[11.6,44,2.8]],1.2,'p',[[34,55,5]]);
  /* thumb: from the heel forward, its pad meets the index from below */
  hvFinger(p,[[38,69,5.6],[29,64,4.7],[19,57,4],[12,49.6,2.9]],1.35,'p',[[40,68,6.4]]);
  p.rect(9,41,2,3,HVS[3]); p.rect(11,50,3,2,HVS[3]);
  /* the thread runs between the two tips, a wisp of wool stands up behind */
  p.rect(2,46,12,1,'#f8fff0'); p.rect(2,47,10,1,'#5b9250'); p.rect(14,45,3,2,'#fffdf4'); p.set(17,46,'#d3c5b5'); p.set(16,44,'#fffdf4'); }};
SPX.mg_basket={w:60,h:52,ox:30,oy:50,n:5,draw:function(p,f){ /* f = how full */
  if(f>0)mgLay(p,function(q){ var h=f*4; mgFleece(q,[[30,26,20,6+h*0.2],[20,25-h*0.4,11,8],[40,25-h*0.4,11,8],[30,22-h*0.8,13,9]],RP.wool,9,5); });
  mgLay(p,function(q){ if(!f){ q.ell(30,25,24,5,RP.wood[1]); }
    for(var y=25;y<49;y++){ var t=(y-25)/24,w=Math.round(24-t*5); for(var x=30-w;x<=30+w;x++){ var u=(x-30)/w,cc=Math.floor((x+100)/4),rw=Math.floor((y-25)/3),ov=(cc+rw)%2,kx=(x+100)%4,ky=(y-25)%3; var i=ov?(ky===0?5:ky===1?4:2):(kx===0?1:ky===2?1:3); i+=u<-0.5?0:u>0.55?-1:0; q.set(x,y,RP.woodP[Math.max(0,Math.min(5,i-0))]); } }
    mgRod(q,5,25,55,25,2,RP.woodP,{round:1}); for(x=6;x<56;x+=4){ q.set(x,24,RP.woodP[1]); q.set(x+1,25,RP.woodP[1]); q.set(x+2,26,RP.woodP[1]); } }); }};
/* home upgrades */
SPX.mg_frame={w:52,h:78,ox:0,oy:76,n:4,draw:function(p,f){ mgLay(p,function(q){ mgPlank(q,2,66,46,10,RP.roofB,2); mgPlank(q,2,6,46,8,RP.roofB,4); mgRod(q,5,14,5,66,3,RP.roofB,{grain:0}); mgRod(q,45,14,45,66,3,RP.roofB,{grain:0}); q.rect(3,9,3,2,RP.brass[4]); q.rect(44,9,3,2,RP.brass[4]); q.rect(3,70,3,2,RP.brass[4]); q.rect(44,70,3,2,RP.brass[4]); });
  mgLay(p,function(q){ [22,28].forEach(function(y,k){ mgRod(q,8,y,42,y,2,k?RP.iron:RP.wood,{grain:0}); for(var i=10;i<42;i+=8){ q.rect(i+((f+k*2)%4),y-2,2,4,(k?RP.iron:RP.wood)[1]); } }); });
  for(var i=0;i<3;i++){ var x=14+i*11; p.rect(x,14,1,7,RP.wool[4]); p.rect(x,31,1,14,RP.yarn[4]); if(f%2)p.set(x+1,36,RP.yarn[5]); (function(x){ mgLay(p,function(q){ mgBobbin(q,x,63,RP.yarn,16); }); })(x); } }};
SPX.mg_mule={w:56,h:22,ox:0,oy:18,n:4,draw:function(p,f){ mgLay(p,function(q){ mgPlank(q,1,13,53,6,RP.woodR,3); mgBall(q,8,19,2.4,2.4,RP.iron); mgBall(q,46,19,2.4,2.4,RP.iron); }); for(var i=0;i<5;i++){ (function(x,i){ mgLay(p,function(q){ q.rect(x,2,1,11,RP.iron[4]); q.fn(x-2,5,5,8,function(a,b,u,v){ if(v<2&&(u===0||u===4))return null; return RP.yarn[(v+f+i)%3===0?2:u<1?5:u<3?4:3]; }); }); })(7+i*10,i); } }};
SPX.mg_gem={w:8,h:8,ox:4,oy:4,draw:function(p){ mgLay(p,function(q){ mgBall(q,3.5,3.5,2.6,2.6,RP.brass); q.rect(3,3,2,2,'#7fd0ff'); q.set(3,3,'#e8fbff'); }); }};
/* s={t,m,zc,zw,res,rounds,flash,ok,up,up2,frame,mule,fail,hits} */
function mgSpinScene(s){ var W=MGW,ang=s.ang,i; ctx.drawImage(spx('mg_room',0,'spin'),0,0);
  if(s.frame)spr('mg_frame',2,140,Math.floor(s.t*9)%4);
  ctx.drawImage(spx('mg_stand',0,'b'),0,0);
  /* driving band behind the wheel edge */
  var f=((Math.floor(ang*8/0.62832)%8)+8)%8; spr('mg_wheel',W.cx,W.cy,f,String(Math.min(3,s.up||0)));
  mgLn(W.cx+8,W.cy+38,196,93,'#e0c890','#6e4a42');
  ctx.drawImage(spx('mg_stand',0,'f'),0,0);
  if(s.mule)spr('mg_mule',180,120,Math.floor(s.t*12)%4);
  mgLn(W.cx+6,W.cy-38,196,82,'#f3e2b0','#8a6a5a');
  for(i=0;i<5;i++){ var bu=((s.ang*0.35+i/5)%1+1)%1; R(W.cx+6+bu*(196-W.cx-6),W.cy-38+bu*(82-W.cy+38),2,1,'#fffbe0'); }
  spr('mg_flyer',188,87,Math.floor(ang*3.2)%4<0?0:Math.floor(ang*3.2)%4,String(Math.min(6,s.hits)));
  for(i=0;i<(s.up2||0);i++)spr('mg_gem',118+i*10,119-i);
  /* thread: wool -> fingers -> flyer orifice */
  var pull=Math.floor(s.t*2.5)%2,hx=268,hy=87+pull;
  if(!s.fail){ mgLn(238,87,hx,hy,'#dcedb6','#5b9250'); var tw=(s.t*3)%1; for(i=0;i<6;i++){ var q=((i+tw)/6); R(238+(hx-238)*q,87+(hy-87)*q-1,2,1,'#ffffff'); } } else { for(i=0;i<9;i++){ R(238+i,87+Math.round(i*i*0.13),1,1,'#b2d387'); R(hx-i*0.6,hy+i,1,1,'#b2d387'); } }
  mgWisp(256,62,hx+1,hy-2,s.t);
  spr('mg_hand',hx,hy); spr('mg_basket',292,176,3);
  mgMotes(s.t,120,40,110,110,14);
  if(s.flash>0)mgBurst(212,87,s.flash,s.ok,12,26);
  mgToks(s.rounds,s.res,60,34,16,true); mgGauge(140,s.m,s.zc,s.zw,s.flash,s.ok); }
function mgLn(x0,y0,x1,y1,c,c2){ x0=Math.round(x0);y0=Math.round(y0);x1=Math.round(x1);y1=Math.round(y1); var n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1; if(c2)for(var i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n+1,1,1,c2); for(i=0;i<=n;i++)R(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,1,1,c); }
/* fibres drawn out of the wool: thick at the start, thin at the fingers */
function mgWisp(x0,y0,x1,y1,t){ for(var i=0;i<=26;i++){ var u=i/26,x=x0+(x1-x0)*u+Math.sin(u*3.1)*3,y=y0+(y1-y0)*u-Math.sin(u*3.1)*3+Math.sin(u*9+t*4)*0.6,w=Math.max(1,Math.round(5*(1-u)*(1-u))); R(x-w/2,y,w,1,i%5===0?'#d3c5b5':'#fffdf4'); R(x-w/2,y+1,w,1,u<0.7?'#eadfc9':'#b3a09c'); } }
function mgAng(k){ /* smooth wheel angle even when the speed jumps */ var a=M._ga||0,d=M.t-(M._gt==null?0:M._gt); if(d<0||d>0.5)d=0; M._gt=M.t; if(M._ga==null)M._ga=M.t*k; else M._ga=a+d*k; return M._ga; }
function mgIsOk(){ return M.fc!=='#c0583f'; }
function mgSpin(){ mgSpinScene({t:M.t,ang:mgAng(M.over&&M.hits<M.rounds/2?0.4:1.5+M.hits*1.2),m:M.m,zc:M.zc,zw:M.zw,res:M.res,rounds:M.rounds,flash:M.flash,ok:mgIsOk(),up:S.upS,up2:S.upS2,frame:homeHas('frame'),mule:homeHas('mule'),hits:M.hits*6/Math.max(1,M.rounds)|0,fail:M.over&&M.beat-M.hits>=Math.ceil(M.rounds/2)&&M.hits<M.rounds}); }
function drawMini(now){
  if(M.type==='spin')mgSpin(); else if(M.type==='repair')drawRepair(); else if(M.type==='shear')drawShear(); else if(M.type==='cook')drawCook(); else mgWeave(); }

/* ---------- weaving ----------
   warp x 80..232; the cloth grows from the breast beam upwards; the shuttle runs along the race at y 68 */
SPX.mg_loom={w:320,h:192,opts:['b','f'],draw:function(p,f,o){ var i;
  if(o==='b'){ for(i=0;i<8;i++)p.rect(44+i*2,166+i,232-i*4,1,'#2614344d');
    /* rear posts and warp beam */
    mgLay(p,function(q){ q.planksV(66,34,7,86,RP.wood,7,3); q.planksV(247,34,7,86,RP.wood,7,4); q.dark(66,34,7,86,0.4); q.dark(247,34,7,86,0.4); mgRod(q,74,50,246,50,4,RP.woodP,{seed:2}); });
    return; }
  /* breast beam with a cloth roll under it */
  mgLay(p,function(q){ mgRod(q,72,134,248,134,6,RP.wood,{seed:4}); });
  mgLay(p,function(q){ mgPlank(q,64,122,192,8,RP.wood,7); });
  /* front posts: heavy square oak, two faces */
  [48,250].forEach(function(x,k){ mgLay(p,function(q){ q.fn(x,20,22,152,function(a,b,u,v){ if(u>16){ return RP.wood[u===17?2:1]; } var g=ph(u+Math.round(Math.sin(v*0.05+k)*1.2),v>>4,x); return RP.wood[u===0?5:u===1?4:g<0.24?2:g>0.86?4:3]; }); 
      [[8,60],[6,112]].forEach(function(c){ q.ell(x+c[0],c[1]+k*17,2,3,RP.wood[1]); q.ell(x+c[0],c[1]+k*17,1,1.6,RP.wood[0]); });
      /* pegs */ [44,126,150].forEach(function(y){ q.rect(x+6,y,4,4,RP.wood[1]); q.rect(x+6,y,3,3,RP.wood[4]); }); }); mgLay(p,function(q){ mgPlank(q,x-5,166,34,9,RP.wood,x); }); });
  /* cape on top */
  mgLay(p,function(q){ mgPlank(q,38,13,244,20,RP.wood,11); q.rect(38,13,1,20,RP.wood[5]); for(i=0;i<9;i++){ q.set(38+i,33-9+i,null); } });
  p.dark(48,33,22,5,0.35); p.dark(250,33,22,5,0.35);
  /* carved rosettes */
  [59,261].forEach(function(x){ p.ell(x,23,6,6,RP.wood[1]); p.ell(x,23,5,5,RP.wood[4]); for(i=0;i<6;i++){ var a=i*1.047; p.ell(x+Math.cos(a)*3,23+Math.sin(a)*3,1,1,RP.wood[2]); } p.set(x,23,RP.wood[5]); }); }};
SPX.mg_shaft={w:180,h:24,ox:12,oy:0,n:2,draw:function(p,f){ var r=f?RP.woodR:RP.wood; mgLay(p,function(q){ mgPlank(q,1,1,176,4,r,f+2); mgPlank(q,1,18,176,4,r,f+6); }); for(var i=0;i<30;i++){ var x=14+i*5+(f?2:0); p.rect(x,5,1,13,RP.woodP[f?4:5]); p.rect(x-1,10,3,3,RP.iron[1]); p.set(x,11,'#fff4d6'); p.set(x-1,10,RP.iron[4]); } }};
SPX.mg_beater={w:200,h:26,ox:24,oy:0,draw:function(p){ mgLay(p,function(q){ mgPlank(q,14,0,172,4,RP.woodP,3); mgPlank(q,4,13,192,8,RP.woodP,5); q.rect(4,13,192,2,RP.woodP[5]); q.planksV(14,4,5,9,RP.woodP,5,1); q.planksV(181,4,5,9,RP.woodP,5,1); }); p.fn(20,5,160,8,function(x,y,u,v){ return u%3===0?RP.iron[v<2?5:3]:null; }); p.rect(6,22,188,2,'#26143455'); }};
/* one woven row 156x6; o = kind g|b|cap, f = pattern line */
SPX.mg_weft={w:156,h:7,n:6,opts:['g','b'],draw:function(p,f,o){ var r=RP.cloth,x,y;
  if(o==='b'){ for(x=0;x<156;x++){ y=3+Math.round(Math.sin(x*0.21+f)*1.6+Math.sin(x*0.53+f*2)*1.1); if(x%5===2)p.rect(x,0,1,6,RP.wool[2]); p.set(x,y,RP.red[4]); p.set(x,y+1,RP.red[2]); if(ph(x>>3,f,2)<0.3){ p.set(x,y-2,RP.red[3]); } } [22,66,109,140].forEach(function(c,k){ p.ring(c+f*2,3,2,RP.red[k%2?3:4]); }); return; }
  for(y=0;y<6;y++)for(x=0;x<156;x++){ /* lozenge twill in blue, cream and gold */
    var Y=f*6+y,u=Math.abs(((x+3)%26)-13),v=Math.abs(((Y+2)%18)-9),d=u*0.69+v,k; var c=RP.cloth,i=3; if(d<2){ c=RP.gold;i=4; } else if(Math.abs(d-6)<1.1){ c=RP.wool;i=3; } else if(d>9.5)i=2;
    k=(x+Y)%4; if(k===0)i=Math.min(5,i+1); if(k===2&&y%2)i--; if(x<3||x>152){ c=RP.red;i=x===0||x===153?4:3; } if(y===5&&x%2)i--; p.set(x,y,c[Math.max(0,i)]); } }};
SPX.mg_shut={w:44,h:14,ox:22,oy:7,opts:['','fly'],draw:function(p,f,o){ mgLay(p,function(q){ for(var x=1;x<43;x++){ var u=(x-21.5)/21,w=5.2*Math.pow(1-u*u,0.55); for(var y=-6;y<=6;y++)if(Math.abs(y)<=w){ var l=-y/w; q.set(x,7+y,(o==='fly'?RP.gold:RP.woodR)[l>0.55?5:l>0?4:l>-0.5?3:1]); } }
    q.rect(11,5,21,5,RP.wood[0]); q.fn(12,5,19,4,function(x,y,u,v){ return RP.yarn[(u+v)%3===0?2:v===0?5:v<3?4:3]; }); q.rect(1,6,4,3,RP.brass[4]); q.rect(1,6,4,1,RP.brass[5]); q.rect(39,6,4,3,RP.brass[3]); q.rect(39,6,4,1,RP.brass[5]); if(o==='fly')[10,33].forEach(function(x){ q.ell(x,11.5,2,1.6,RP.iron[3]); q.set(x,11,RP.iron[5]); }); }); }};
SPX.mg_key={w:44,h:26,ox:4,oy:4,n:2,opts:['l','r'],draw:function(p,f,o){ var r=f?RP.gold:RP.wood; mgLay(p,function(q){ q.rect(1,2+f,42,22-f,r[1]); q.rect(1,2+f,42,18,r[3]); q.rect(2,3+f,40,14,r[f?4:3]); q.rect(1,2+f,42,1,r[5]); q.rect(1,2+f,1,18,r[4]); q.rect(42,3+f,1,17,r[2]); q.rect(2,19,40,1,r[2]); if(!f)for(var i=0;i<6;i++)q.rect(5+i*7,6+(i*5)%10,5,1,r[2]); });
  var c=f?'#5a2a18':RP.woodP[5],c2=f?RP.gold[5]:RP.wood[1],d=o==='l'; for(var k=0;k<7;k++){ var X=d?11+k:32-k; p.rect(X,11+f-k,1,1+k*2,c); p.set(X,12+f+k,c2); } if(d){ p.rect(18,9+f,14,5,c); p.rect(18,14+f,14,1,c2); } else { p.rect(12,9+f,14,5,c); p.rect(12,14+f,14,1,c2); } }};
SPX.mg_cap={w:26,h:12,ox:2,oy:0,opts:['1','3'],draw:function(p,f,o){ var r=o==='3'?RP.brass:RP.woodR; mgLay(p,function(q){ mgPlank(q,1,1,23,9,r,3); [5,18].forEach(function(x){ mgBall(q,x+0.5,5,1.6,1.6,r,1); }); }); }};
SPX.mg_gear={w:36,h:36,ox:18,oy:18,n:4,opts:['b','i'],draw:function(p,f,o){ var r=o==='i'?RP.iron:RP.brass,c=17.5; mgLay(p,function(q){ for(var y=0;y<36;y++)for(var x=0;x<36;x++){ var dx=x-c,dy=y-c,d=Math.sqrt(dx*dx+dy*dy),a=Math.atan2(dy,dx)-f/4*0.5236+12.566,t=(a%0.5236)/0.5236,R1=t>0.25&&t<0.75?16:13; if(d>R1)continue; if(d<10&&d>5){ var s=((a%1.5708)/1.5708-0.5)*d*1.57; if(Math.abs(s)>1.8)continue; } if(d<1.8){ q.set(x,y,r[0]); continue; } var l=-(dx*0.55+dy*0.84)/(d||1); q.set(x,y,r[d>12.6?(l>0.2?5:l>-0.3?3:2):d>10?(l>0.3?4:l>-0.4?3:2):d>5?3:(l>0.2?5:2)]); } }); }};
SPX.mg_arrow={w:36,h:26,ox:18,oy:13,n:2,opts:['l','r'],draw:function(p,f,o){ var d=o==='l'; mgLay(p,function(q){ for(var y=0;y<20;y++)for(var x=0;x<31;x++){ var hw=x<12?(x+0.5)*0.82:3.6,v=y-9.5; if(Math.abs(v)<=hw){ var X=d?2+x:33-x; q.set(X,3+y,RP.gold[v<-hw+1.6?5:v>hw-1.8?2:4]); } } }); if(f)p.light(0,0,36,26,0.35); }};
/* s={t,shut,cloth[],rounds,prompt,dirn,u,wait,up,up2,fly,power,flash,ok,keys} */
function mgWeaveScene(s){ var i,n=s.cloth.length,G=8; ctx.drawImage(spx('mg_room',0,'weave'),0,0); ctx.drawImage(spx('mg_loom',0,'b'),0,0);
  if(s.power){ spr('mg_gear',290,140,Math.floor(s.t*8)%4,'i'); spr('mg_gear',271,121,3-Math.floor(s.t*8)%4,'b'); }
  /* two heald shafts take turns */
  var a=n%2,k=s.flash>0.15?1-(s.flash-0.15)/0.15:1,d1=Math.round((a?4:-3)*k+(a?-3:4)*(1-k)),d2=1-d1; for(i=0;i<31;i++)R(80+i*5,33,1,14,'#c4a97c');
  [90,222].forEach(function(x){ mgLn(x,33,x,40+d1,RP.woodP[3]); mgLn(x+8,33,x+8,40+d2,RP.woodP[2]); });
  spr('mg_shaft',78,35+d1,1); spr('mg_shaft',74,38+d2,0);
  /* warp: threads alternate up and down in the shed */
  for(i=0;i<31;i++){ var up=(i+n)%2,x=80+i*5; R(x,70,1,54,up?'#fff4d6':'#c9a884'); R(x+1,70,1,54,'#4a2a2466'); }
  var beat=s.flash>0?Math.round(Math.sin(Math.min(1,(0.3-s.flash)/0.24)*3.14)*5):0;
  /* woven rows: base strip already on the loom */
  spr('mg_weft',78,117,5,'g'); for(i=0;i<n;i++)spr('mg_weft',78,111-i*5,i%6,s.cloth[i]?'g':'b'); var top=111-(n-1)*5; if(n){ R(78,top-1,156,1,'#1f2a5c'); } else R(78,116,156,1,'#1f2a5c');
  var ry=Math.min(58,top-18)+beat; spr('mg_beater',78,ry); 
  /* weft thread from the shuttle to the edge of the cloth */
  var sx=Math.round(s.shut),sy=ry+14; mgLn(s.shut<160?232:80,top-1,sx,sy,'#b2d387','#3a6d4066'); spr('mg_shut',sx,sy,0,s.fly?'fly':'');
  ctx.drawImage(spx('mg_loom',0,'f'),0,0);
  /* finished cloth falls over the breast beam */
  for(i=0;i<3;i++)spr('mg_weft',78,122+i*5,(5-i+n)%6,'g'); R(78,121,156,1,'rgba(255,250,230,0.5)'); R(78,136,156,3,'#1f2a5c'); R(78,133,156,3,'rgba(38,20,52,0.35)'); R(74,139,164,2,'rgba(38,20,52,0.3)');
  if(s.up){ var o=s.up>=3?'3':'1'; spr('mg_cap',48,38,0,o); spr('mg_cap',250,38,0,o); if(s.up>1){ spr('mg_cap',48,154,0,o); spr('mg_cap',250,154,0,o); } }
  for(i=0;i<(s.up2||0);i++){ spr('mg_gem',59,58+i*9); spr('mg_gem',259,58+i*9); }
  for(i=0;i<s.rounds;i++)spr('mg_tok',80+i*20,19,i<n?(s.cloth[i]?1:2):i===n?3:0);
  if(s.prompt){ /* shrinking ring */ var rr=8+s.u*22,cx=160,cy=98; ctx.globalAlpha=0.42; mgDisc(cx,cy,Math.round(rr),'#2a1824'); ctx.globalAlpha=1; mgRing(cx,cy,rr+1.6,'#2a1824'); mgRing(cx,cy,rr+0.8,'#8e561c'); mgRing(cx,cy,rr,s.u<0.35?'#ff9a5a':'#f8d65a'); mgRing(cx,cy,rr-0.9,s.u<0.35?'#ffd0a0':'#fff3a6'); mgRing(cx,cy,8,'#b9e468'); spr('mg_arrow',cx,cy,Math.floor(s.t*6)%2,s.dirn); }
  spr('mg_key',100,150,s.prompt&&s.dirn==='l'?1:0,'l'); spr('mg_key',184,150,s.prompt&&s.dirn==='r'?1:0,'r');
  mgMotes(s.t,20,60,60,100,8); if(s.flash>0){ mgBurst(sx,sy,s.flash,s.ok,10,20); if(s.ok){ ctx.globalAlpha=Math.min(1,s.flash*2.4); R(78,top,156,1,'#ffffff'); R(78,top+1,156,1,'#fff3a6'); ctx.globalAlpha=1; } } }
function mgRing(cx,cy,r,c){ ctx.fillStyle=c; var x=Math.round(r),y=0,e=1-x; while(x>=y){ [[x,y],[y,x],[-y,x],[-x,y],[-x,-y],[-y,-x],[y,-x],[x,-y]].forEach(function(q){ ctx.fillRect(cx+q[0],cy+q[1],1,1); }); y++; if(e<0)e+=2*y+1; else { x--; e+=2*(y-x)+1; } } }
function mgDisc(cx,cy,r,c){ ctx.fillStyle=c; for(var y=-r;y<=r;y++){ var w=Math.round(Math.sqrt(r*r-y*y)); ctx.fillRect(cx-w,cy+y,2*w+1,1); } }
function mgWeave(){ mgWeaveScene({t:M.t,shut:M.px,cloth:M.cloth,rounds:M.rounds,prompt:M.state==='prompt',dirn:M.dirn,u:Math.max(0,1-M.t/M.limit),up:S.upL,up2:S.upL2,fly:homeHas('shuttle'),power:homeHas('power'),flash:M.flash,ok:mgIsOk()}); }

/* ---------- shearing ---------- */
var RPSH=['#8a5f68','#b98880','#dcae9a','#f0cfb6','#fbe6d0','#fffaee'];
SPX.mg_meadow={w:320,h:192,draw:function(p){ isSky(p,0,0,320,110,'day'); isCloudOn(p,70,26,1,'day'); isCloudOn(p,214,18,0,'day'); isCloudOn(p,290,40,2,'day');
  isRidge(p,72,[9,0.021,0.6],[4,0.05,2],'far'); isRidge(p,84,[7,0.026,3],[3,0.06,1],'mid',{fields:1,seed:4,trees:16}); isRidge(p,98,[4,0.018,1.2],[2,0.05,4],'near',{seed:9,trees:5});
  p.fn(0,106,320,86,function(x,y,u,v){ var g=ph((x+v)>>2,y>>1,9); if(v<2)return RP.grass[5]; return RP.grass[g<0.1?2:g>0.93?4:3]; });
  for(var i=0;i<90;i++){ var x=ph(i,1,5)*318|0,y=112+(ph(i,2,5)*78|0); p.set(x,y,RP.grass[5]);p.set(x,y+1,RP.grass[4]);p.set(x+1,y+2,RP.grass[1]);p.set(x+2,y,RP.grass[4]);p.set(x+2,y+1,RP.grass[4]); if(i%6===0){ var c=[RP.red,RP.gold,RP.wool][i%3]; p.set(x+6,y,c[4]);p.set(x+5,y+1,c[4]);p.set(x+7,y+1,c[3]);p.set(x+6,y+1,RP.gold[5]);p.set(x+6,y+2,c[3]);p.set(x+6,y+3,RP.grass[1]); } }
  /* fence */
  mgLay(p,function(q){ mgPlank(q,0,92,320,5,RP.woodP,3); mgPlank(q,0,104,320,5,RP.woodP,8); for(var i=0;i<9;i++){ var x=8+i*38; q.planksV(x,84,8,34,RP.woodP,8,i); q.rect(x,84,8,1,RP.woodP[5]); q.rect(x+1,83,6,1,RP.woodP[5]); q.rect(x+3,94,2,2,RP.iron[2]); q.rect(x+3,106,2,2,RP.iron[2]); } }); for(i=0;i<320;i++){ var h=ph(i>>1,3,7)*5|0; p.rect(i,118-h,1,h+1,RP.grass[h>3?4:3]); }
  /* straw mat under the sheep */
  p.ell(150,138,84,15,function(x,y,u,v){ var q=u*u+v*v; if(q>0.8&&ph(x>>1,y,3)<0.5)return null; var g=ph(x>>2,y,6); return RP.gold[g<0.25?2:g>0.8?5:g>0.5?4:3]; }); for(i=0;i<60;i++){ x=80+ph(i,4,2)*140|0;y=128+ph(i,5,2)*20|0; p.line(x,y,x+4,y+(i%3)-1,RP.gold[i%2?1:5]); } }};
/* big sheep: body  o = full|shorn|rag */
SPX.mg_sheep={w:124,h:92,ox:62,oy:88,opts:['full','shorn','rag'],draw:function(p,f,o){ var leg=['#2a1e2c','#43323e','#5c4850','#786068','#947c80','#b8a09c'];
  mgLay(p,function(q){ [[40,60],[88,60]].forEach(function(c){ mgRod(q,c[0],c[1],c[0]-1,82,3.4,leg,{k:-1,grain:0}); q.rect(c[0]-5,81,8,4,leg[0]); }); });
  mgLay(p,function(q){ [[28,60],[78,60]].forEach(function(c){ mgRod(q,c[0],c[1],c[0],84,4,leg,{grain:0}); q.rect(c[0]-4,84,9,4,leg[1]); q.rect(c[0]-4,84,9,1,leg[3]); q.rect(c[0],85,1,3,leg[0]); }); });
  var body=[[54,42,40,24],[30,42,22,22],[80,40,22,21],[54,30,30,16]];
  if(o==='full'){ mgLay(p,function(q){ mgFleece(q,[[11,44,7,9],[54,42,41,24],[28,40,23,23],[82,38,21,22],[48,28,28,17],[68,28,18,14],[55,52,40,15]],RP.wool,14,6); }); return; }
  mgLay(p,function(q){ mgBlob(q,[[13,44,4,8,3],[30,42,19,18,15],[56,45,30,18,15],[80,41,18,19,15],[95,33,12,11,9]],RPSH); for(var i=0;i<9;i++)for(var j=0;j<9;j++){ var x=18+i*9+(j%2)*4,y=28+j*4; if(q.has(x-1,y)&&q.has(x+5,y+1)){ q.line(x,y,x+3,y+1,RPSH[j<3?3:j<7?2:1]); q.set(x,y-1,RPSH[j<3?5:4]); } } });
  if(o==='rag')mgLay(p,function(q){ mgFleece(q,[[26,34,15,13],[62,28,16,8],[84,46,13,13],[46,56,10,7]],RP.wool,14,6); }); }};
SPX.mg_shead={w:44,h:52,ox:14,oy:22,n:3,opts:['full','shorn'],draw:function(p,f,o){ var r=['#241a2a','#3a2c3a','#544250','#705a64','#8e7678','#b09890'],w=o==='full'?RP.wool:RPSH;
  if(o==='shorn')mgLay(p,function(q){ mgRod(q,10,31,19,21,7.4,RPSH,{grain:0,max:9,round:1}); });
  mgLay(p,function(q){ /* far ear */ mgRod(q,30,14,38,10,2.6,r,{round:1,grain:0,k:-1}); });
  mgLay(p,function(q){ mgRod(q,20,16,30,32,function(t){ return 9.4-t*3.4; },r,{round:1,grain:0,max:11}); if(f===2)q.rect(26,38,8,2,r[1]); });
  mgLay(p,function(q){ mgRod(q,13,16,2,20,3.4,r,{round:1,grain:0}); q.line(4,20,10,18,'#c88a88'); q.line(5,21,10,19,'#a86a70'); });
  /* face */ p.rect(33,33,2,1,'#c88a88'); p.rect(29,35,2,1,'#c88a88'); p.line(29,37,34,36,r[0]);
  if(f===1){ p.rect(20,20,5,1,r[0]); p.rect(20,21,5,1,r[4]); p.rect(29,19,3,1,r[0]); } else { p.ell(22,20,3,3,INK); p.ell(22,20,2,2,RP.gold[4]); p.rect(21,20,3,1,INK); p.rect(22,20,1,2,INK); p.rect(20,18,2,1,'#fffbe8'); p.set(21,19,'#fffbe8'); p.ell(30.5,18.5,1.4,2,INK); p.set(30,18,'#fffbe8'); p.set(31,19,RP.gold[3]); }
  mgLay(p,function(q){ mgFleece(q,o==='full'?[[20,7,11,7],[12,10,6,6],[26,8,6,5]]:[[20,7,8,5]],o==='full'?RP.wool:w,5,5); }); }};
/* spring shears pointing left, held by the RIGHT hand from the lower right: palm side to us, thumb on top along the upper handle. anchor = tip of the blades */
SPX.mg_shears={w:240,h:120,ox:4,oy:34,n:3,draw:function(p,f){ var a=[7,4,1][f],H={x:82,y:34,f:-1,g:8,e:[250,112]}; hvGrip(p,0,H);
  mgLay(p,function(q){ [-1,1].forEach(function(s){ mgPoly(q,[[44,34+s*(3+a*0.4)-1],[44,34+s*(9+a*0.5)-1],[30,34+s*(6+a*0.9)],[4,34+s*a],[6,34+s*a-s],[30,34+s*(a*0.6)]],function(x,y){ var d=(y-34)*s; return RP.iron[d>5+a*0.6?5:s<0?4:3]; }); q.line(40,34+s*(a*0.5+1),6,34+s*a-(s>0?1:0),RP.iron[5]); }); });
  mgLay(p,function(q){ [-1,1].forEach(function(s){ mgRod(q,42,34+s*(6+a*0.4),97,34+s*(5+a*0.25),2.2,RP.iron,{grain:0}); }); q.ring(101,34,8+a*0.3,function(x,y,u,v){ return x<97?null:RP.iron[v<-0.3?5:v<0.4?3:1]; },4); });
  hvGrip(p,1,H); }};
SPX.mg_lamb={w:30,h:24,ox:15,oy:22,n:2,opts:['','s'],draw:function(p,f,o){ var w=o==='s'?RPSH:RP.wool; mgLay(p,function(q){ [7,11,18,21].forEach(function(x,i){ q.rect(x,15,2,7-(i%2),'#43323e'); }); if(o==='s')mgRod(q,8,12,20,12,5,RPSH,{round:1,grain:0}); else mgFleece(q,[[14,11,10,7],[8,11,5,5]],w,6+f,4); }); mgLay(p,function(q){ mgRod(q,22,8+f*2,26,12+f*2,2.8,['#241a2a','#3a2c3a','#544250','#705a64','#8e7678','#b09890'],{round:1,grain:0}); q.rect(18,8+f*2,3,2,'#3a2c3a'); q.set(24,8+f*2,'#fffbe8'); mgBall(q,21,6+f*2,2.4,1.8,w); }); }};
SPX.mg_tuft={w:14,h:11,ox:7,oy:6,n:3,draw:function(p,f){ mgLay(p,function(q){ mgFleece(q,[[7,5,4.5-f*0.8,3.4-f*0.5]],RP.wool,3+f*4,3); }); }};
function drawShear(){ var i,t=M.t,last=M.res.length?M.res[M.res.length-1]:null,fl=M.flash>0,show=fl||M.over,ok=last===true,st=show?(ok?'shorn':'rag'):'full',cx=170,gy=125;
  ctx.drawImage(spx('mg_meadow'),0,0);
  /* the queue: sheep still waiting on the right, shorn ones graze on the left */
  var left=Math.max(0,M.rounds-M.beat-(fl?0:1)),done=M.beat-(show?1:0); for(i=0;i<left;i++)spr('mg_lamb',304-i*27,114+(i%2)*4,Math.floor(t*0.7+i*0.6)%2,'',i%2?0:1); for(i=0;i<done;i++)spr('mg_lamb',14+i*28,112+(i%2)*4,Math.floor(t*0.8+i*0.4)%2,'s',0);
  shad(cx,gy-2,54,6,0.3); var br=Math.sin(t*2.2)>0.4?1:0,sk=fl&&!ok?(Math.floor(t*30)%2?1:-1):0;
  spr('mg_sheep',cx+sk,gy,0,st,1); var hf=(t%3.1)<0.14?1:(Math.floor(t*3)%4===0?2:0); spr('mg_shead',cx-42+sk,gy-52+br,hf,st==='shorn'?'shorn':'full',1);
  /* shears follow the slider */
  var X=cx-24+M.m*70,cut=fl?2:Math.floor(t*4)%3===0?1:0; var sy=gy-57+(fl?3:Math.round(Math.sin(t*3)));
  spr('mg_shears',X,sy,cut);
  var pile=Math.min(4,Math.ceil(M.wool/6)); shad(58,138,26,3,0.25); spr('mg_basket',58,140,pile);
  if(fl){ var k=1-M.flash/0.3; if(ok)for(i=0;i<9;i++){ var u=Math.min(1,k*1.15),x0=cx+40-i*9,x1=76-(i%4)*10,y0=gy-58+(i*13)%22,y1=gy-40; spr('mg_tuft',x0+(x1-x0)*u*(0.6+(i%3)*0.2),y0+(y1-y0)*u-Math.sin(u*3.14)*(20+(i%4)*8),i%3); } mgBurst(X,gy-60,M.flash,ok,8,18); }
  else if(!M.over){ for(i=0;i<3;i++){ var q=(t*0.45+i/3)%1; spr('mg_tuft',cx-34+i*22,gy-14+q*15,(i+1)%3); } }
  mgToks(M.rounds,M.res,60,34,16,true); mgGauge(130,M.m,M.zc,M.zw,M.flash,mgIsOk()); }

/* ---------- cooking ---------- */
/* flames: layered tongues, 6 frames; o = l|m|h */
SPX.mg_fire={w:100,h:52,ox:50,oy:50,n:6,opts:['l','m','h'],draw:function(p,f,o){ var K=o==='h'?1.25:o==='l'?0.62:0.95,T0=[[14,17,8],[28,26,9],[43,33,10],[58,30,10],[73,25,9],[86,16,7],[36,20,7],[66,21,7]],L=[RP.red[3],RP.glow[1],RP.glow[2],RP.glow[3],RP.glow[5]],S0=[1.12,0.95,0.78,0.56,0.32];
  for(var k=0;k<5;k++)T0.forEach(function(c,i){ var ph0=f/6*6.2832+i*2.1,H0=c[1]*K*(0.85+0.2*Math.sin(ph0))*S0[k],W0=c[2]*S0[k]; for(var y=0;y<H0;y++){ var v=y/H0,w=W0*Math.pow(1-v,0.75)*(0.75+0.5*Math.sin(v*2.6)),sw=Math.sin(ph0+v*3.4)*v*4.2; for(var x=Math.round(c[0]+sw-w);x<=c[0]+sw+w;x++)p.set(x,49-y,L[k]); } }); 
  for(var i=0;i<5;i++){ var q=(f/6+i*0.21)%1; p.set(16+i*17+Math.round(Math.sin(q*6+i)*3),Math.round(30-q*28*K),q<0.5?RP.glow[4]:RP.glow[2]); } }};
SPX.mg_kitchen={w:320,h:192,draw:function(p){ var x,y,i; p.blit(spxPx('mg_room',0,'cook'),0,0);
  /* chimney breast */
  mgLay(p,function(q){ q.stones(34,0,154,160,RP.stoneW,13,5); }); p.dark(34,0,154,16,0.3); p.dark(176,16,12,140,0.2);
  /* arch */
  mgLay(p,function(q){ for(y=62;y<158;y++)for(x=50;x<172;x++){ var u=(x-111)/61,arch=62+16*(1-Math.sqrt(Math.max(0,1-u*u))); if(y>=arch)q.set(x,y,'#1f1420'); } });
  p.fn(51,64,120,94,function(i2,j){ if(p.hex(i2,j)!=='#1f1420')return null; var dx=(i2-111)/60,dy=(j-150)/86,d=Math.sqrt(dx*dx+dy*dy),row=Math.floor(j/6),b=((i2+(row%2)*6)%12===0)||j%6===0; var s=(1-d)*5.4,k=Math.floor(s); if(s-k>mgBay(i2,j))k++; k=Math.max(0,Math.min(4,k)); return b?['#170f1a','#2a1420','#45191f','#6b2a22','#8f3f28'][k]:['#1f1420','#33182a','#58222a','#8a3a2a','#b85c34'][k]; });
  /* voussoirs round the arch */
  for(i=0;i<17;i++){ var a0=Math.PI+(i+0.5)/17*Math.PI,cx=111+Math.cos(a0)*66,cy=79+Math.sin(a0)*20; }
  /* mantel beam carries the two bars */
  mgLay(p,function(q){ mgPlank(q,24,26,176,34,RP.wood,21); q.rect(24,26,1,34,RP.wood[5]); q.rect(199,26,1,34,RP.wood[1]); }); mgLay(p,function(q){ mgPlank(q,20,20,184,7,RP.woodR,4); }); p.dark(34,61,154,5,0.35);
  mgLay(p,function(q){ mgJug(q,40,19,RP.roofB); }); mgLay(p,function(q){ mgBobbin(q,186,19,RP.gold,10); q.rect(182,8,9,11,RP.brass[3]); q.rect(182,8,9,1,RP.brass[5]); q.rect(182,8,2,11,RP.brass[4]); q.rect(189,9,2,10,RP.brass[1]); });
  /* hearth slab */
  mgLay(p,function(q){ q.rect(26,157,170,12,RP.stone[3]); q.stones(27,158,168,5,RP.stone,11,3); q.rect(26,157,170,1,RP.stone[5]); q.rect(26,163,170,6,RP.stone[2]); q.rect(26,163,170,1,RP.stone[4]); for(i=0;i<6;i++)q.rect(52+i*27,164,1,5,RP.stone[0]); });
  /* warm glow on the floor */
  p.ell(111,176,92,14,function(x,y,u,v){ var q=1-u*u-v*v; if(q>mgBay(x,y)*0.7)p.light(x,y,1,1,0.16); return null; });
  /* crane and its hook */
  mgLay(p,function(q){ mgRod(q,58,82,58,156,2,RP.iron,{grain:0}); mgRod(q,57,78,124,71,2,RP.iron,{grain:0}); mgRod(q,60,100,86,76,1.2,RP.iron,{grain:0}); mgBall(q,125,71,2.6,2.6,RP.iron); mgRod(q,110,72,110,78,1,RP.iron,{grain:0}); });
  /* table on the right */
  mgLay(p,function(q){ mgRod(q,258,128,256,184,mgTurn,RP.wood,{max:5}); mgRod(q,308,128,310,184,mgTurn,RP.wood,{max:5}); });
  mgLay(p,function(q){ mgPoly(q,[[256,108],[320,108],[320,124],[248,124]],function(x,y){ var g=ph(y,(x+y*7)>>4,3); return RP.woodP[g<0.2?2:g>0.85?4:3]; }); q.rect(248,124,72,7,RP.woodP[2]); q.rect(248,124,72,1,RP.woodP[5]); q.rect(248,130,72,1,RP.woodP[1]); });
  /* hams, herbs and onions on the beam */
  mgLay(p,function(q){ q.rect(268,17,1,8,RP.woodP[2]); for(i=0;i<5;i++)mgBall(q,268+[0,-3,3,-1,2][i],28+i*4,3,3,RP.woodR,i%2); q.rect(292,17,1,6,RP.woodP[2]); for(i=0;i<9;i++)mgRod(q,292,23,285+i*1.8,40+(i%3)*2,1,RP.leaf,{grain:0,k:i%2}); q.rect(290,23,5,2,RP.red[3]); q.rect(310,17,1,5,RP.woodP[2]); mgBall(q,310,32,7,10,RP.woodR,-1); mgBall(q,309,31,4,6,RP.red,1); q.rect(309,21,3,3,RP.wool[4]); }); }};
SPX.mg_pot={w:112,h:70,ox:56,oy:20,draw:function(p){ /* anchor: middle of the rim */
  var r=RP.iron; mgLay(p,function(q){ [[24,56],[88,56]].forEach(function(c,k){ mgRod(q,c[0],c[1],c[0]+(k?5:-5),67,2.6,r,{grain:0}); });
    for(var y=0;y<44;y++){ var t=y/43,w=t<0.12?38+t*30:42+Math.sin((t-0.12)/0.88*1.9+0.35)*6-Math.pow(Math.max(0,t-0.5)*2,2.6)*30; for(var x=-Math.round(w);x<=w;x++){ var u=x/w,l=-u*0.75-u*u*0.35-(t-0.3)*(t-0.1)*1.2+0.1,i=l>0.72?4:l>0.25?3:l>-0.35?2:1; if(u>-0.72&&u<-0.5&&t>0.2&&t<0.62)i=u<-0.6?5:4; if(t>0.78)i=Math.max(i,1); q.set(56+x,20+y,r[i]); } } });
  /* fire reflected on the belly */
  for(var y=50;y<64;y++)for(var x=14;x<98;x++)if(p.has(x,y)&&p.hex(x,y)!=='#2a1824'){ var s=(y-50)/14*(1-Math.abs(x-56)/50); if(s*1.3>mgBay(x,y))p.set(x,y,s>0.7?RP.glow[1]:RP.red[2]); }
  mgLay(p,function(q){ [[12,28],[100,28]].forEach(function(c){ q.ring(c[0],c[1],5,function(x,y,u,v){return r[u+v<0?5:2];},2); }); });
  /* rim */ mgLay(p,function(q){ q.ell(56,20,41,9,function(x,y,u,v){ return r[v<-0.2?2:u<-0.2?5:4]; }); q.ell(56,20,37,6.6,r[0]); }); }};
SPX.mg_bail={w:96,h:34,ox:48,oy:32,draw:function(p){ mgLay(p,function(q){ for(var a=0;a<=60;a++){ var t=a/60*3.1416,x=48-Math.cos(t)*43,y=32-Math.sin(t)*27; q.rect(Math.round(x),Math.round(y),2,2,RP.iron[a<34?4:2]); q.set(Math.round(x),Math.round(y),RP.iron[a<34?5:3]); } }); }};
/* soup surface; f = bubble frame, o = food + (h = scorched) */
SPX.mg_soup={w:76,h:18,ox:38,oy:9,n:6,opts:['soup','soup-h','pie','bread'],draw:function(p,f,o){ var hot=/-h/.test(o||''),k=(o||'').split('-')[0],r=hot?['#22141c','#3a1f1e','#54301f','#704424','#8f5a2c','#b57a40']:k==='pie'?['#5a1a30','#8a2a3c','#b84048','#d8605a','#f08a74','#ffc0a0']:k==='bread'?['#9a6a40','#c49458','#e2be82','#f2dcac','#fbeecb','#fffbe8']:['#6a2a18','#a04a1e','#cf7428','#e89a3a','#f8c25a','#ffe49a'];
  p.ell(38,9,36,6.4,function(x,y,u,v){ var w=Math.sin(x*0.24+f*1.05)+Math.sin(x*0.13-y*0.7+f*1.05); return r[w>1.1?4:w<-1.1?2:3]; }); p.ell(38,4,30,1.4,function(x,y,u,v){ return v<0.2&&(x>>2)%2?r[1]:null; });
  if(k==='soup')[[16,9,RP.roofY,4],[27,6,RP.leaf,4],[33,12,RP.red,4],[48,7,RP.roofY,4],[56,11,RP.leaf,4],[44,12,RP.wool,3]].forEach(function(c,i){ var dy=(f+i)%6<3?0:1; p.rect(c[0],c[1]+dy,4,2,c[2][hot?2:c[3]]); p.rect(c[0],c[1]+dy,4,1,c[2][hot?3:5]); p.rect(c[0],c[1]+dy+2,4,1,r[1]); });
  if(k==='pie')for(var i=0;i<9;i++){ var X=12+i*6,Y=6+(i*5)%8; p.rect(X,Y,3,2,r[1]); p.set(X,Y,r[5]); }
  [[22,8],[38,11],[52,6],[60,9],[14,7]].forEach(function(c,i){ var q=(f+i*2)%6; if(q<2){ p.ell(c[0],c[1],1+q,0.8+q*0.5,r[4]); p.set(c[0]-1,c[1]-1,r[5]); } else if(q<4){ p.ell(c[0],c[1]-1,3,2.2,r[4]); p.ell(c[0]-0.5,c[1]-1.6,1.6,1,r[5]); p.rect(c[0]-2,c[1]+1,5,1,r[1]); } else if(q===4){ p.ring(c[0],c[1],2.6,r[5]); p.ell(c[0],c[1],1.4,1,r[2]); } }); }};
SPX.mg_spoon={w:200,h:90,ox:150,oy:68,n:3,draw:function(p,f){ /* anchor = where it dips. LEFT fist from the left, palm side: index on top, thumb closed over it */ var dx=[-8,0,8][f],H={x:151+dx*0.35,y:49,a:-1.5708+dx*0.018,f:1,g:3,fist:1,e:[-6,60]}; hvGrip(p,0,H);
  mgLay(p,function(q){ mgRod(q,150,70,152+dx,16,function(t){ return 1.7+t*0.8; },RP.woodP,{max:3}); mgBall(q,152+dx,15,3,3,RP.woodP); }); hvGrip(p,1,H); p.del(136,69,34,21); }};
SPX.mg_logs={w:96,h:18,ox:48,oy:16,draw:function(p){ mgLay(p,function(q){ mgRod(q,8,12,70,9,4,RP.bark,{seed:2}); }); mgLay(p,function(q){ mgRod(q,28,8,88,12,4,RP.bark,{seed:5}); q.ell(88,12,2.6,4,RP.woodP[3]); q.ell(88,12,1.2,2,RP.woodP[1]); }); for(var i=0;i<26;i++){ var x=10+i*3,y=12+(ph(i,2,3)*4|0); p.set(x,y,RP.glow[1+(i%4)]); p.set(x+1,y,RP.red[3]); } }};
/* vertical heat gauge: scale x 214..234, y 30..154 */
SPX.mg_vgauge={w:44,h:158,ox:12,oy:17,draw:function(p){ mgLay(p,function(q){ q.planksV(3,3,38,152,RP.wood,38,4); q.rect(3,3,38,1,RP.wood[5]); q.rect(3,3,1,152,RP.wood[5]); q.rect(40,3,1,152,RP.wood[1]); q.rect(3,152,38,3,RP.wood[1]); [[1,1],[33,1],[1,147],[33,147]].forEach(function(c){ q.rect(c[0],c[1],10,10,RP.brass[3]); q.rect(c[0],c[1],10,1,RP.brass[5]); q.rect(c[0],c[1],1,10,RP.brass[4]); q.rect(c[0],c[1]+9,10,1,RP.brass[1]); q.rect(c[0]+9,c[1],1,10,RP.brass[2]); mgBall(q,c[0]+4.5,c[1]+4.5,1.8,1.8,RP.brass,1); q.set(c[0]+5,c[1]+5,RP.brass[0]); }); });
  p.rect(10,14,24,130,INK); p.fn(12,17,20,124,function(x,y,u,v){ var t=1-v/124; if(v<15)return RP.red[(u+v)%6<2?3:2]; return u<2?'#1e1420':(ph(u>>2,v>>2,3)<0.12?'#33202a':'#3b2630'); });
  /* green band: heat 0.36..0.64 */ var y0=17+Math.round(124*(1-0.64)),h=Math.round(124*0.28),g=['#1f5a3a','#2f8a44','#46ad48','#74cf52','#b9ee74']; p.rect(12,y0,20,h,g[2]); p.rect(12,y0,20,1,g[4]); p.rect(12,y0,2,h,g[3]); p.rect(30,y0,2,h,g[1]); p.rect(12,y0+h-2,20,2,g[1]); for(var j=5;j<h-4;j+=8)for(var i=0;i<6;i++)p.rect(18+i,y0+j+3-(i>>1),1,2,g[3]);
  for(i=0;i<=10;i++){ var Y=17+Math.round(i*12.3); p.rect(35,Y,i%5?2:4,1,RP.brass[i%5?2:4]); }
  /* flame at the top, snowy blue drop at the bottom */ p.art(18,4,['...a....','..aba...','.aabb.a.','.abcba..','.bccbb..','..bcb...'],{a:RP.red[4],b:RP.glow[2],c:RP.glow[5]}); p.art(19,146,['..a..','.aba.','abbba','.bbb.'],{a:RP.water[5],b:RP.water[3]}); }};
SPX.mg_vptr={w:42,h:13,ox:12,oy:6,n:2,draw:function(p,f){ var r=f?RP.yarn:RP.brass; p.rect(11,5,20,3,INK); p.rect(11,6,20,1,'#fffbe0'); mgLay(p,function(q){ for(var i=0;i<7;i++){ for(var j=-(6-i)*0.8;j<=(6-i)*0.8;j++){ q.set(4+i,6+Math.round(j),r[j<-1?5:j>1?2:4]); q.set(37-i,6+Math.round(j),r[j<-1?5:j>1?2:3]); } } q.rect(2,1,2,11,r[3]); q.rect(2,1,1,11,r[5]); q.rect(38,1,2,11,r[2]); }); }};
SPX.mg_bar={w:function(o){return +o+8;},h:14,ox:4,oy:3,opts:['132','60'],draw:function(p,f,o){ var w=+o; mgLay(p,function(q){ q.rect(1,1,w+6,12,RP.brass[3]); q.rect(1,1,w+6,1,RP.brass[5]); q.rect(1,12,w+6,1,RP.brass[1]); q.rect(1,1,1,12,RP.brass[4]); }); p.rect(3,2,w+2,10,INK); p.rect(4,3,w,8,'#3b2630'); p.rect(4,3,w,2,'#1e1420'); }};
/* ingredients on the table by dish */
SPX.mg_food={w:74,h:40,ox:0,oy:36,opts:['soup','pie','bread'],draw:function(p,f,o){ if(o==='soup'){ mgLay(p,function(q){ mgBall(q,16,26,9,8,RP.leaf,1); q.line(16,19,12,31,RP.leaf[5]); q.line(16,19,21,31,RP.leaf[2]); q.line(14,25,9,28,RP.leaf[5]); }); [[28,30,46,24],[30,34,50,30]].forEach(function(c,i){ mgLay(p,function(q){ mgRod(q,c[0],c[1],c[2],c[3],function(t){ return 0.6+t*2.8; },RP.roofY,{round:1,grain:0,k:0}); for(var k=0;k<4;k++)mgRod(q,c[2]+1,c[3],c[2]+7+k%2*2,c[3]-5+k*2,0.8,RP.leaf,{grain:0,k:1}); }); }); mgLay(p,function(q){ mgBall(q,62,29,5.5,5,RP.woodR,1); q.rect(61,22,2,3,RP.woodP[3]); }); }
  else if(o==='pie'){ mgLay(p,function(q){ mgPoly(q,[[6,24],[46,24],[42,35],[10,35]],function(x,y){ return RP.roofB[x<12?5:x<30?3:2]; }); q.ell(26,24,21,5,RP.woodP[4]); for(var i=0;i<14;i++)q.ell(7+i*2.9,24+(i%2),1.6,1.6,RP.woodP[i%2?5:3]); q.ell(26,23,15,3,RP.red[2]); for(i=0;i<5;i++)q.line(14+i*5,21,18+i*5,25,RP.woodP[5]); }); [[54,30],[63,31],[58,25]].forEach(function(c){ mgLay(p,function(q){ mgBall(q,c[0],c[1],4.4,4.2,RP.red); q.rect(c[0],c[1]-6,1,3,RP.wood[2]); q.set(c[0]+1,c[1]-5,RP.leaf[4]); }); }); }
  else { mgLay(p,function(q){ mgBall(q,20,27,15,8,RP.woodP,0); [12,19,26].forEach(function(x){ q.line(x,21,x+3,27,RP.woodP[5]); q.line(x+1,21,x+4,27,RP.woodP[1]); }); }); mgLay(p,function(q){ mgPoly(q,[[44,16],[60,16],[63,35],[41,35]],function(x,y){ return RP.wool[x<46?5:x<56?3:2]; }); q.rect(44,14,17,3,RP.wool[4]); q.rect(47,22,9,5,RP.red[3]); }); mgLay(p,function(q){ mgRod(q,8,35,38,35,1.8,RP.wood,{round:1}); }); } }};
function drawCook(){ var i,t=M.t,cx=110,cy=94,hot=M.h>0.88||(M.over&&M.q<1),fr=Math.floor(t*9)%6,o=M.h>0.7?'h':M.h<0.3?'l':'m';
  ctx.drawImage(spx('mg_kitchen'),0,0);
  /* flicker on the back wall */ ctx.fillStyle='rgba(255,150,60,'+(0.05+0.04*Math.sin(t*11)+0.03*Math.sin(t*17)).toFixed(3)+')'; ctx.fillRect(52,84,118,72);
  spr('mg_fire',cx,157,fr,o); spr('mg_logs',cx,163);
  spr('mg_bail',cx,cy+8);
  spr('mg_pot',cx,cy); spr('mg_soup',cx,cy,fr,M.k+(hot?'-h':''));
  var st=M.stir>0,a=t*22,sx=cx+Math.round(st?Math.cos(a)*18:Math.sin(t*0.9)*3),sy=cy+1+Math.round(st?Math.sin(a)*3:0); R(sx-4,sy,9,1,'rgba(255,240,200,0.55)'); spr('mg_spoon',sx,sy,st?1+Math.round(Math.cos(a)):1); R(sx-5,sy+1,11,1,'rgba(60,20,20,0.35)');
  if(st)for(i=0;i<5;i++){ var k=(0.25-M.stir)/0.25; R(sx-14+i*7,sy-4-Math.sin(k*3.14)*(6+i%3*4),2,2,'#f8c25a'); }
  /* a low front flame in front of the pot */
  if(o==='h'){ ctx.save(); ctx.beginPath(); ctx.rect(56,138,110,22); ctx.clip(); spr('mg_fire',cx+6,172,(fr+3)%6,'m'); ctx.restore(); }
  /* steam or smoke: rising puffs */
  var n=M.h>0.6?9:5; for(i=0;i<n;i++){ var q=(t*0.34+i/n)%1,px=cx-26+(i*23)%54+Math.sin(q*6+i)*4,py=cy-6-q*46,rr=Math.round(2+q*5),al=(M.h>0.6?0.5:0.32)*(1-q); ctx.globalAlpha=al; mgDisc(Math.round(px),Math.round(py),rr,hot?'#5a4658':'#fff4e4'); ctx.globalAlpha=al*0.8; mgDisc(Math.round(px)-1,Math.round(py)-1,Math.max(1,rr-2),hot?'#7a6470':'#ffffff'); ctx.globalAlpha=1; }
  spr('mg_food',246,122,0,M.k==='soup'||M.k==='pie'?M.k:'bread');
  /* bars on the mantel */
  spr('mg_bar',60,34,0,'132'); var w=Math.round(132*Math.min(1,t/COOKDUR)); R(60,34,w,8,'#d9a238'); R(60,34,w,2,'#fdf0a0'); R(60,40,w,2,'#a8722c'); 
  spr('mg_bar',60,49,0,'60'); w=Math.round(60*Math.min(1,M.good/COOKDUR/0.65)); R(60,49,w,8,'#46ad48'); R(60,49,w,2,'#b9ee74'); R(60,55,w,2,'#2f8a44'); spr('mg_tok',128,48,w>=60?1:0);
  spr('mg_vgauge',214,30); var my=30+Math.round(124*(1-M.h)); spr('mg_vptr',214,my,M.flash>0?1:0);
  if(M.h>0.88&&Math.floor(t*8)%2){ ctx.globalAlpha=0.6; R(214,30,20,15,'#ffb060'); ctx.globalAlpha=1; }
  if(M.over){ if(M.q>1)for(i=0;i<8;i++){ var b=(t*0.8+i/8)%1; R(cx-40+i*11,cy-b*40,3,1,'#fff3a6'); R(cx-39+i*11,cy-1-b*40,1,3,'#fff3a6'); } } }

/* ---------- repairing ---------- */
SPX.mg_bench={w:320,h:192,opts:['loom','floor','roof','fence'],draw:function(p,f,o){ var i,x,y;
  if(o==='fence'||o==='roof'){ isSky(p,0,0,320,120,o==='roof'?'dawn':'day'); isCloudOn(p,54,30,1,o==='roof'?'dawn':'day'); isCloudOn(p,250,22,0,o==='roof'?'dawn':'day'); isRidge(p,74,[9,0.021,2],[4,0.05,0],'far',{warm:o==='roof'}); isRidge(p,86,[7,0.026,1],[3,0.06,3],'mid',{fields:1,seed:7,trees:18}); isRidge(p,100,[4,0.02,3],[2,0.05,4],'near',{seed:3,trees:6}); }
  if(o==='fence'){ p.fn(0,104,320,88,function(x,y,u,v){ var g=ph((x+v)>>2,y>>1,9); return RP.grass[v<1?5:g<0.1?2:g>0.93?4:3]; }); for(i=0;i<70;i++){ x=ph(i,1,6)*318|0;y=112+(ph(i,2,6)*78|0); p.set(x,y,RP.grass[5]);p.set(x,y+1,RP.grass[4]);p.set(x+1,y+2,RP.grass[1]);p.set(x+2,y,RP.grass[4]);p.set(x+2,y+1,RP.grass[4]); }
    mgLay(p,function(q){ mgPlank(q,0,72,44,5,RP.woodG,3); mgPlank(q,270,74,50,5,RP.woodG,8); [6,30,276,302].forEach(function(x,i){ q.planksV(x,60+i%2*3,10,60,RP.woodG,10,i); q.rect(x+1,59+i%2*3,8,1,RP.woodG[5]); }); }); }
  else if(o==='roof'){ mgLay(p,function(q){ q.shingles(0,104,320,88,RP.roofR,18,13,4); }); p.dark(0,104,320,3,0.2); mgLay(p,function(q){ mgPlank(q,0,98,320,7,RP.wood,4); }); mgLay(p,function(q){ q.bricks(20,40,38,62,RP.brick,3); q.rect(50,44,8,58,RP.brick[2]); q.rect(15,34,48,8,RP.stoneW[4]); q.rect(15,34,48,1,RP.stoneW[5]); q.rect(15,40,48,2,RP.stoneW[2]); }); }
  else { p.blit(spxPx('mg_room',0,'fix'),0,0); if(o==='floor'){ mgLay(p,function(q){ mgPoly(q,[[58,168],[74,165],[80,170],[96,164],[120,168],[132,164],[150,167],[158,176],[150,186],[128,183],[112,189],[90,184],[66,189],[46,184],[54,176]],function(x,y){ return y<174?'#120a14':(y+Math.floor(x/9))%5===0?'#3a2030':'#21131d'; }); mgPoly(q,[[86,160],[96,160],[104,192],[92,192]],function(x,y){ return RP.wood[x<92+(y-160)*0.2?4:2]; }); }); } if(o==='loom')mgLay(p,function(q){ q.planksV(122,40,7,74,RP.wood,7,2); q.planksV(196,40,7,74,RP.wood,7,3); mgPlank(q,116,34,94,8,RP.wood,5); mgPlank(q,120,98,86,7,RP.wood,6); mgPlank(q,128,60,40,4,RP.woodP,6); for(i=0;i<13;i++)q.rect(132+i*5,43,1,i%4===1?20:54,RP.wool[3]); mgRod(q,150,62,186,78,2,RP.woodP); }); }
  if(o==='loom'||o==='floor')p.dark(0,28,320,92,0.12);
  /* two trestles */
  mgLay(p,function(q){ [[84,64],[236,256]].forEach(function(c){ mgRod(q,c[0],122,c[1],186,4,RP.wood); mgRod(q,c[0]+(c[0]<160?-6:6),122,c[0]+(c[0]<160?14:-14),186,4,RP.wood,{k:-1}); }); });
  /* the board being mended */
  if(o==='roof'){ mgLay(p,function(q){ mgPlank(q,46,92,228,34,RP.woodP,31); }); mgLay(p,function(q){ for(i=0;i<8;i++){ if(i===3||i===4)continue; var X=48+i*28; q.rect(X,96,27,24,RP.roofR[3]); q.rect(X,96,27,3,RP.roofR[4]); q.rect(X,96,27,1,RP.roofR[5]); q.rect(X,96,1,24,RP.roofR[5]); q.rect(X+25,98,2,22,RP.roofR[2]); q.rect(X,117,27,3,RP.roofR[1]); for(var k=0;k<5;k++)q.rect(X+4+k*4,103+(k*7+i*3)%11,3,1,RP.roofR[k%2?2:4]); } }); }
  else mgLay(p,function(q){ var r=o==='fence'?RP.woodP:RP.wood; mgPlank(q,46,86,228,9,r,17); mgPoly(q,[[46,86],[274,86],[268,92],[52,92]],function(x,y){ return null; }); mgPlank(q,46,94,228,32,r,31); q.ell(274,109,2,15,r[4]); });
  p.rect(47,124,226,2,'#2614344d'); p.dark(60,127,200,4,0.35); }};
SPX.mg_nail={w:14,h:30,ox:7,oy:28,opts:['up','bent','in'],draw:function(p,f,o){ var r=RP.iron; if(o==='in'){ mgLay(p,function(q){ q.ell(7,26,3,1.8,r[4]); q.rect(5,25,3,1,r[5]); }); return; } mgLay(p,function(q){ if(o==='up'){ q.rect(6,6,3,22,r[3]); q.rect(6,6,1,22,r[5]); q.rect(8,6,1,22,r[2]); q.rect(3,3,9,3,r[4]); q.rect(3,3,9,1,r[5]); q.rect(3,5,9,1,r[2]); } else { q.rect(6,16,3,12,r[3]); q.rect(6,16,1,12,r[5]); mgRod(q,7,16,12,8,1.2,r,{grain:0}); mgRod(q,9,5,13,10,1.4,r,{grain:0}); } }); if(o!=='in'){ p.rect(3,28,9,1,'#26143466'); } }};
/* hammer in the RIGHT hand from the lower right: palm side to us, thumb on top along the handle. The hand is the pivot: 0 raised (head up), 1 on the way, 2 hit.
   anchor = middle of the striking face at the hit; the same for all frames */
SPX.mg_hammer={w:240,h:200,ox:64,oy:140,n:3,draw:function(p,f){ var a=[0.86,0.42,0.07][f],gx=[151,147,142][f],gy=[112,120,127][f],ca=Math.cos(a),sa=Math.sin(a),H={x:gx,y:gy,a:a,f:-1,g:3.4,e:[gx+100,gy+[48,42,36][f]]},hx=gx-78*ca,hy=gy-78*sa;
  function P2(u,v){ return [hx+u*ca-(v+19)*sa,hy+u*sa+(v+19)*ca]; } /* u along the handle from the head, v = 0 at the face */
  hvGrip(p,0,H); var h0=P2(-4,-19),h1=P2(104,-19);
  mgLay(p,function(q){ mgRod(q,h0[0],h0[1],h1[0],h1[1],function(t){ return 2.6+t*1.2-(t>0.3&&t<0.6?0.5:0); },RP.woodR,{max:5}); });
  mgLay(p,function(q){ var pts=[P2(-8,0),P2(8,0),P2(8,-6),P2(6,-8),P2(6,-28),P2(3,-38),P2(-3,-38),P2(-6,-28),P2(-6,-8),P2(-8,-6)]; mgPoly(q,pts,function(x,y){ var dx=x-hx,dy=y-hy,u=dx*ca+dy*sa,v=-dx*sa+dy*ca-19; if(v>-6)return RP.iron[u<-5?5:u<2?4:u<5?3:2]; if(v>-8)return RP.iron[1]; if(v<-30)return RP.iron[u<-1?5:3]; return RP.iron[u<-4?5:u<-1?4:u<3?3:u<5?2:1]; }); var m=P2(0,-19); mgRod(q,m[0]-3*ca,m[1]-3*sa,m[0]+3*ca,m[1]+3*sa,2.4,RP.woodP,{grain:0}); });
  hvGrip(p,1,H); }};
SPX.mg_left={w:160,h:80,ox:134,oy:22,draw:function(p){ /* LEFT hand from the left, seen from the back: fingers to the right, thumb below, nearer to us */ hvFlat(p,{x:104,y:22,a:0.03,m:-1,e:[-6,34],b:0.25}); }};
SPX.mg_tbox={w:60,h:46,ox:30,oy:44,draw:function(p){ mgLay(p,function(q){ mgRod(q,16,30,8,6,1.6,RP.woodP); mgPoly(q,[[2,3],[14,1],[15,7],[4,9]],function(x,y){return RP.iron[y<4?5:3];}); mgPoly(q,[[34,8],[52,2],[54,6],[38,24],[34,24]],function(x,y){ return RP.iron[(x+y)%5===0?5:4]; }); mgRod(q,36,28,33,10,2.4,RP.woodR); mgRod(q,26,28,25,8,1,RP.iron,{grain:0}); mgRod(q,25,16,25,6,2.2,RP.red,{grain:0}); }); mgLay(p,function(q){ mgPlank(q,3,24,54,18,RP.wood,9); q.rect(3,24,2,18,RP.wood[5]); q.rect(55,24,2,18,RP.wood[1]); q.rect(25,30,10,7,RP.brass[3]); q.rect(25,30,10,1,RP.brass[5]); q.rect(29,33,2,3,INK); }); }};
function drawRepair(){ var r=REP[M.k],pr=S.prog[M.k]||0,i,t=M.t,fl=M.flash,ok=mgIsOk(),nx=160,by=M.k==='roof'?104:96,res=[]; if(M.over&&!S.prog[M.k]&&S.rep[M.k])pr=r.hits;
  ctx.drawImage(spx('mg_bench',0,M.k),0,0);
  /* driven nails */ var st=Math.floor(190/Math.max(1,r.hits)),vis=fl>0&&ok?pr-1:pr; for(i=0;i<vis;i++)spr('mg_nail',62+i*st+(62+i*st>140&&62+i*st<184?(62+i*st<160?-14:22):0),by+16,0,'in');
  spr('mg_tbox',292,176); spr('mg_left',122,98);
  if(!M.over||fl>0){ if(fl>0)spr('mg_nail',nx,by+10,0,ok?'in':'bent'); else spr('mg_nail',nx,by+10,0,'up'); }
  var f=fl>0.2?2:fl>0.1?1:0,hy=(ok||f!==2)?by+8:by-6;
  spr('mg_hammer',nx,hy+(f===0?Math.round(Math.sin(t*3)*1.5):0),f);
  if(fl>0){ var k=1-fl/0.3; mgBurst(nx,by+4,fl,ok,ok?14:8,ok?34:18); for(i=0;i<8;i++){ var a=-0.3-i*0.36,d=10+k*34; var X=nx+Math.cos(a)*d*(i%2?1:0.7),Y=by+6+Math.sin(a)*d*0.8+k*k*34; R(X,Y,4-(i%3),2,RP.woodP[2+i%4]); R(X+1,Y+1,2,1,RP.wood[2]); } if(f===2&&ok){ R(nx-22,by+7,8,1,'#fff'); R(nx+15,by+7,8,1,'#fff'); R(nx-16,by-4,1,5,'#fff'); R(nx+18,by-4,1,5,'#fff'); } }
  for(i=0;i<pr;i++)res.push(true); mgToks(r.hits,res,61,34,18,true); mgGauge(140,M.m,M.zc,M.zw,M.flash,ok); }
