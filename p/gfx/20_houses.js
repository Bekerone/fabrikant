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

/* ==== CALM KIT (hs*): big quiet planes, soft inner lines, a coloured outline. One idea per house. ==== */
function hMix(a,b,k){ return a.map(function(c,i){ var p=pc(c),q=pc(b[i]); return '#'+((1<<24)|(Math.round(p[0]*(1-k)+q[0]*k)<<16)|(Math.round(p[1]*(1-k)+q[1]*k)<<8)|Math.round(p[2]*(1-k)+q[2]*k)).toString(16).slice(1); }); }
function hM(a,b,k){ return hMix([a],[b],k)[0]; }
var HR={ frame:['#4a2a22','#7a4a30','#a06a40','#c08a56','#d6a56e','#f0cf9a'], white:['#6d6478','#9c93a0','#d3c9c4','#f1e9da','#fbf6ea','#ffffff'], cream:['#7d5a50','#b08c6c','#dcbf90','#f3e0b4','#fbefcf','#fffae8'], ochre:['#6e4028','#a86a34','#d79a48','#f0c062','#f9d98a','#ffefb8'], mint:['#2f5c60','#5f9a90','#93c9b2','#bfe6cc','#dcf5e0','#f4fff0'], terra:hMix(RP.roofR,RP.leafO,0.6), dirty:hMix(RP.plast,RP.woodG,0.42), faded:hMix(RP.roofR,RP.woodG,0.42), honey:hMix(RP.woodP,RP.roofY,0.45), stone:['#54484f','#8a7a74','#b9a890','#d9caac','#ebdfc4','#f9f1dc'], navy:hMix(RP.roofS,RP.roofB,0.5), grim:['#23142a','#432636','#5e3642','#77464c','#95605c','#b58274'] };
/* outline in the dark tone of whatever it touches */
function hsOut(p,k){ k=k||0.27; var w=p.w,h=p.h,m=[],x,y,q,d=p.d; for(q=0;q<w*h;q++)m[q]=d[q*4+3]>127; function hx(v){ return ('0'+Math.max(0,Math.min(255,v|0)).toString(16)).slice(-2); }
  for(y=0;y<h;y++)for(x=0;x<w;x++){ q=y*w+x; if(m[q])continue; var n=y<h-1&&m[q+w]?q+w:x<w-1&&m[q+1]?q+1:x>0&&m[q-1]?q-1:y>0&&m[q-w]?q-w:-1; if(n<0)continue; n*=4; p.set(x,y,'#'+hx(d[n]*k+14)+hx(d[n+1]*k*0.8+6)+hx(d[n+2]*k+20)); } }
/* an object in front of a wall: gets its own soft outline */
function hsAdd(p,f,k){ var t=new Px(p.w,p.h); f(t); hsOut(t,k||0.34); p.blit(t,0,0); }
/* 3..6 hints of masonry instead of the full grid */
function hsHints(p,x,y,w,h,r,kind,n,seed){ var a=hM(r[3],r[2],0.8),l=hM(r[3],r[4],0.8); for(var k=0;k<n;k++){ var X=x+3+Math.floor((k+0.15+0.5*ph(k,seed,1))/n*(w-14)),Y=y+Math.floor(ph(k,seed,2)*(h-9)); if(kind==='stone'){ p.rect(X+1,Y,6,4,a); p.rect(X,Y+1,8,2,a); p.rect(X+1,Y,5,1,l); if(k%2){ p.rect(X+7,Y+4,4,3,a); p.rect(X+7,Y+4,3,1,l); } } else { p.rect(X,Y,6,2,a); p.rect(X+4,Y+3,6,2,a); if(k%2)p.rect(X-3,Y+3,6,2,a); } } }
/* quiet wall. kind: brick, stone, board, plank or none; n = number of hints */
/* colour of one wall pixel. Masonry shows in groups (about a third), at the corners and low down; the rest is quiet */
function hsMat(u,v,w,h,r,kind,seed){ var c=r[3],row,q,k,cc,b,m;
  if(kind==='board'){ row=Math.floor((h-v)/5); k=(h-v)%5; b=ph(row,seed,4); c=b<0.3?hM(r[3],r[2],0.22):b>0.75?hM(r[3],r[4],0.3):r[3]; if(k===0)c=hM(r[3],r[2],0.85); else if(k===4)c=hM(c,r[4],0.55); else if((u+Math.floor(b*40))%37===0)c=hM(r[3],r[2],0.7); else if(ph(u>>2,v,seed)<0.07)c=hM(c,r[2],0.35); }
  else if(kind==='plank'){ row=Math.floor(u/6); k=u%6; b=ph(row,seed,4); c=b<0.35?hM(r[3],r[2],0.3):b>0.75?hM(r[3],r[4],0.35):r[3]; if(k===5)c=hM(r[3],r[2],0.95); else if(k===0)c=hM(c,r[4],0.45); else if(ph(u,(v+Math.floor(b*9))>>2,seed)<0.12)c=hM(c,r[2],0.4); }
  else if(kind==='brick'||kind==='stone'){ var bw=kind==='brick'?8:11,bh=kind==='brick'?4:7; row=Math.floor(v/bh); k=v%bh; q=u+(row%2)*(bw>>1); cc=Math.floor(q/bw); q%=bw; m=ph(cc>>1,row>>1,seed); b=ph(cc,row,seed+5);
    if(m<0.3||(b<0.6&&(u<bw||u>w-bw-2))||(v>h-13&&b<0.55)){ c=b<0.3?hM(r[3],r[2],0.55):b>0.7?hM(r[3],r[4],0.45):hM(r[3],r[2],0.2); if(k===bh-1||q===bw-1)c=hM(r[3],r[2],1.0); else if(k===0)c=hM(c,r[4],0.5); if(kind==='stone'&&(k===0||k===bh-2)&&(q===0||q===bw-2))c=hM(r[3],r[2],0.8); } else if(ph(u>>2,v>>1,seed+9)<0.06)c=hM(r[3],r[2],0.3); }
  else { b=ph(u>>2,v>>1,seed+9); if(b<0.07)c=hM(r[3],r[2],0.34); else if(b>0.94)c=hM(r[3],r[4],0.6); }
  return u<w*0.3?hM(c,r[4],0.24):u>w*0.8?hM(c,r[2],0.4):c; }
function hsWall(p,x,y,w,h,r,o){ o=o||{}; for(var j=0;j<h;j++)for(var i=0;i<w;i++)p.set(x+i,y+j,hsMat(i,j,w,h,r,o.kind,o.seed||1)); }
/* one timber beam with a lit edge and a little grain */
function hsBeam(p,x,y,w,h){ var r=RP.wood,v=h>w; for(var j=0;j<h;j++)for(var i=0;i<w;i++){ var a=v?i:j,l=v?j:i,n=v?w:h; p.set(x+i,y+j,a===0?r[4]:a===n-1?r[2]:ph(l>>2,x+y,3)<0.25?hM(r[3],r[2],0.5):r[3]); } p.dark(v?x+w:x,v?y:y+h,v?1:w,v?h:1,0.16); }
function hsBrace(p,x0,y0,x1,y1){ for(var j=y0;j<=y1;j++){ var X=Math.round(x0+(x1-x0)*(j-y0)/(y1-y0)); p.set(X,j,RP.wood[4]); p.set(X+1,j,RP.wood[3]); p.set(X+2,j,RP.wood[2]); } }
function hsShade(p,x,y,w,n){ p.dark(x,y,w,n||3,0.3); p.dark(x,y+(n||3),w,1,0.15); }
function hsBase(p,x,b,w,h,r){ r=r||RP.stoneW; h=Math.max(6,h||6); for(var j=0;j<h;j++)for(var i=0;i<w;i++){ var c=Math.floor((i+(x%5))/9),q=(i+(x%5))%9,n=ph(c,3,7),k=n<0.3?hM(r[3],r[2],0.6):n>0.7?hM(r[3],r[4],0.35):r[3]; if(i>w*0.8)k=hM(k,r[2],0.45); p.set(x+i,b-h+j,j===0?r[4]:j===h-1?r[1]:q===8?hM(r[2],r[1],0.35):j===h-2?hM(k,r[2],0.5):k); } }
/* colour of one roof pixel: rows of big tiles, low contrast */
function hsTile(u,v,r,rh,tw,seed){ rh=rh||6; tw=tw||8; var row=Math.floor(v/rh),k=v-row*rh,uu=u+800+(row%2)*(tw>>1),c=Math.floor(uu/tw),q=uu-c*tw,b=ph(c,row,seed|0),t=b<0.22?hM(r[3],r[2],0.42):b>0.82?hM(r[3],r[4],0.5):b>0.55?hM(r[3],r[4],0.16):r[3];
  if(k===rh-1||(k===rh-2&&(q===0||q===tw-1)))return hM(r[2],r[1],0.42); if(q===tw-1)return hM(r[3],r[2],0.95); if(k===0)return hM(t,r[2],0.45); if(k===1&&q<tw-2)return hM(t,r[4],0.5); return t; }
/* side-on roof. L,R = inset by t (0 ridge .. 1 eave) */
function hsRoof(p,x,y,w,h,r,o){ o=o||{}; var L=o.L||function(t){ return 6*(1-t); },Rr=o.R||L; for(var j=0;j<h;j++){ var t=j/(h-1),a=Math.round(L(t)),b=w-1-Math.round(Rr(t)),sh=b-Math.round((b-a)*0.16); for(var i=a;i<=b;i++){ var c=j<2?r[j?4:5]:j>h-4?(j===h-3?hM(r[3],r[4],0.4):j===h-2?r[2]:r[1]):i===a?r[4]:hsTile(i,j-2,r,o.rh,o.tw,o.seed); if(i>sh&&j>1&&j<h-3)c=hM(c,r[2],0.36); p.set(x+i,y+j,c); } } }
/* wall below a gable roof; same profile f */
function hsGW(p,cx,y,hl,hr,f,base,r,o){ var t=new Px(p.w,p.h),i,j; hsWall(t,cx-hl,y,hl+hr+1,base-y,r,o); for(i=cx-hl;i<=cx+hr;i++){ var y0=y+Math.round(f(Math.abs(i-cx),i<cx?-1:1)); for(j=y0;j<base;j++)p.set(i,j,t.hex(i,j)); } }
/* roof that shows its gable to us: two flat slopes, th = visible depth */
function hsChev(p,cx,y,hl,hr,f,th,r,o){ o=o||{}; var rh=6; for(var i=-hl;i<=hr;i++){ var s=i<0?-1:1,d=Math.abs(i),y0=y+Math.round(f(d,s)); for(var v=0;v<th;v++){ var c=v===0?r[s<0?5:4]:v===th-1?r[1]:v===th-2?r[2]:v===th-3?r[4]:hsTile(v+(o.seed||0),d+1,r,rh,8,o.seed||2); if(s>0&&v&&v<th-3)c=hM(c,r[2],0.42); p.set(cx+i,y0+v,c); } if(o.on)p.set(cx+i,y0-1,o.on); p.dark(cx+i,y0+th,1,3,0.24); p.dark(cx+i,y0+th+3,1,1,0.1); } for(v=1;v<th-3;v++)p.set(cx,y+v,r[4]); }
/* window: light frame, two tones of glass, one glint, one cross */
function hsWin(p,x,y,w,h,o){ o=o||{}; var fr=o.fr||HR.frame,g=o.lit?RP.glow:RP.glass,ah=o.ah||0,c=(w-1)/2,mx=w>>1,my=o.my||(ah?ah:Math.floor(h*0.42)); if(o.lit){ p.light(x-3,y-2,w+6,h+5,0.10); p.light(x-1,y-1,w+2,h+2,0.12); }
  function top(i,k){ if(!ah)return k; var q=(i-c)/(c-k+0.55); return ah-Math.sqrt(Math.max(0,1-q*q))*(ah-k); }
  p.fn(x,y,w,h,function(X,Y,i,j){ if(j<Math.round(top(i,0)))return null; if(i<2||i>w-3||j>h-3||j<Math.round(top(i,2)))return i===w-1||j===h-1?fr[2]:i===w-2&&!o.lit?hM(fr[4],fr[2],0.4):fr[4]; if(!o.plain&&(i===mx||j===my))return fr[4]; if(w>18&&!o.plain&&(i===mx-1))return fr[4]; if(j===Math.round(top(i,2)))return g[o.lit?2:1]; var d=i+j-Math.floor(w*0.55); return d>=0&&d<4?g[4]:o.lit?g[3]:g[j>h*0.6?2:3]; });
  if(o.cur){ for(var j=2;j<h-2;j++){ var n=j<h*0.45?4:3; for(var i=2;i<2+n;i++){ if(j>=top(i,2)){ p.set(x+i,y+j,o.cur[i===2?4:3]); p.set(x+w-1-i,y+j,o.cur[i===2?2:3]); } } } }
  if(!o.nosill){ p.rect(x-1,y+h,w+2,2,fr[2]); p.rect(x-1,y+h,w+2,1,fr[5]); for(var z=1;z<h;z++){ if(z>ah)p.dark(x-1,y+z,1,1,0.2); } p.dark(x-1,y+h+2,w+2,1,0.25); } }
function hsDoor(p,x,y,w,h,r,o){ o=o||{}; var f=o.fr||RP.wood,n=w>18?5:4; p.rect(x-2,y-2,w+4,h+2,f[3]); p.rect(x-2,y-2,w+4,1,f[5]); p.rect(x-2,y-1,1,h+1,f[4]); p.rect(x+w+1,y-1,1,h+1,f[1]); p.rect(x+w,y-1,1,h+1,f[2]); p.rect(x-1,y,1,h,f[1]);
  p.fn(x,y,w,h,function(X,Y,i,j){ var c=Math.floor(i/n),k=i%n; if(j===0)return r[0]; if(j===1)return r[1]; if(k===n-1)return hM(r[2],r[1],0.5); var t=ph(c,x,2)<0.4?hM(r[3],r[2],0.4):r[3]; if(ph(i,(j+c*3)>>2,6)<0.12)t=hM(t,r[2],0.5); return i>w-3?hM(t,r[2],0.6):k===0?hM(t,r[4],0.55):t; });
  if(o.pane!==0){ p.rect(x+3,y+4,w-7,7,f[1]); p.rect(x+4,y+5,w-9,5,o.lit?RP.glow[4]:RP.glass[3]); if(!o.lit)p.rect(x+4,y+5,2,2,RP.glass[4]); } p.rect(x,y+h-7,w-3,2,hM(r[1],RP.iron[1],0.5)); p.rect(x+w-5,y+(h>>1)+2,2,2,RP.brass[4]); p.set(x+w-4,y+(h>>1)+3,RP.brass[2]); }
function hsStep(p,x,b,w){ var r=RP.stone; p.rect(x,b-2,w,2,r[4]); p.rect(x,b-2,w,1,r[5]); p.rect(x,b,w,2,r[2]); [0.36,0.7].forEach(function(q){ p.rect(x+Math.round(w*q),b-1,1,3,r[2]); }); }
function hsChim(p,x,y,w,h,r){ r=r||RP.brick; for(var j=0;j<h;j++)for(var i=0;i<w;i++){ var row=j>>2,q=(i+(row%2)*3)%6,c=j%4===3||q===5?hM(r[3],r[2],0.95):ph(Math.floor((i+(row%2)*3)/6),row,x)>0.7?hM(r[3],r[4],0.5):r[3]; p.set(x+i,y+j,i===0?hM(c,r[4],0.6):i>w-4?hM(c,r[1],0.35):c); } p.rect(x-1,y,w+2,3,r[4]); p.rect(x-1,y,w+2,1,r[5]); p.rect(x-1,y+3,w+2,1,r[1]); }
/* square hanging board */
function hsSign(p,x,y,s,k,fr,bg){ fr=fr||RP.wood; hsAdd(p,function(t){ t.rect(x,y,s,s,fr[3]); t.rect(x,y,s,1,fr[5]); t.rect(x+2,y+2,s-4,s-4,bg||HR.cream[4]); pxIcon(t,k,x+((s-9)>>1),y+((s-9)>>1)); }); }
/* round plate */
function hsDisc(p,cx,cy,R0,rim,bg,f){ hsAdd(p,function(t){ t.ell(cx,cy,R0,R0,function(X,Y,u,v){ return u+v<0?rim[4]:rim[2]; }); t.ell(cx,cy,R0-2,R0-2,bg); f(t); }); }
function hsAwn(p,x,y,w,h,a,b){ hsAdd(p,function(t){ for(var i=0;i<w;i++){ var s=Math.floor(i/5)%2?a:b,q=i%5; for(var j=0;j<h+(q===0||q===4?0:2);j++)t.set(x+i,y+j,s[j===0?5:j>=h-1?2:3]); } }); p.dark(x+1,y+h+3,w-2,2,0.25); }
function hsLamp(p,x,b,h,lit){ hsAdd(p,function(t){ t.rect(x+2,b-h+7,1,h-7,RP.iron[2]); t.rect(x+1,b-1,3,1,RP.iron[2]); t.rect(x,b-h+1,5,6,lit?RP.glow[4]:RP.glass[3]); t.rect(x+1,b-h+2,1,3,lit?RP.glow[5]:RP.glass[5]); t.rect(x,b-h,5,1,RP.iron[2]); t.rect(x+1,b-h-1,3,1,RP.iron[2]); t.rect(x,b-h+7,5,1,RP.iron[2]); }); if(lit)pxHalo(p,x+2,b-h+4,8); }
function hsBarrel(p,x,b){ hsAdd(p,function(t){ for(var j=0;j<14;j++)for(var i=(j<2||j>11?1:0);i<(j<2||j>11?10:11);i++)t.set(x+i,b-14+j,(j===3||j===10)?RP.iron[i<5?4:2]:j===0?RP.wood[1]:RP.wood[i<2?5:i<7?4:3]); }); }
function hsBox(p,x,y,w,c){ hsAdd(p,function(t){ t.rect(x,y,w,4,RP.wood[3]); t.rect(x,y,w,1,RP.wood[4]); for(var i=0;i<w;i++){ t.rect(x+i,y-2-(i%4===1||i%4===2?1:0),1,3,RP.leaf[i%4===3?2:3]); } for(i=1;i<w-2;i+=5){ t.rect(x+i,y-4+(i%2),3,3,c[4]); t.rect(x+i,y-4+(i%2),2,1,c[5]); } }); }
function hsBush(p,cx,b,rx,ry,c){ hsAdd(p,function(t){ t.ell(cx,b-ry,rx,ry,function(X,Y,u,v){ return RP.leaf[u*0.5+v<-0.45?4:u*0.5+v<0.35?3:2]; }); if(c)[[-0.5,-0.2],[0.1,-0.6],[0.5,0],[-0.1,0.2]].forEach(function(q){ t.rect(Math.round(cx+q[0]*rx),Math.round(b-ry+q[1]*ry),2,2,c[4]); }); }); }
function hsWheel(p,cx,cy,r,bg){ hsAdd(p,function(t){ t.ell(cx,cy,r,r,RP.wood[4]); t.ell(cx,cy,r,r,function(X,Y,u,v){ return u+v>0.5?RP.wood[3]:RP.wood[5]; }); t.ell(cx,cy,r-2.4,r-2.4,bg); for(var k=0;k<4;k++){ var a=k*Math.PI/4; for(var q=-(r-2);q<=r-2;q++){ var X=Math.round(cx+Math.cos(a)*q),Y=Math.round(cy+Math.sin(a)*q); t.set(X,Y,RP.wood[4]); if(r>9)t.set(X+(k===2?1:0),Y+(k===2?0:1),RP.wood[3]); } } t.ell(cx,cy,r>9?3:2,r>9?3:2,RP.wood[5]); t.rect(cx,cy,1,1,RP.wood[1]); }); }
function hsGrass(p,x0,x1,b,seed){ pxTufts(p,x0,x1,b+1,seed,0.2); }
function pxTufts(p,x0,x1,y,seed,d){ for(var x=x0;x<x1;x+=3){ var q=ph(x,seed,77); if(q>(d||0.6))continue; var h=2+Math.floor(q*7)%3; p.rect(x,y-h,1,h+1,RP.leaf[3]); p.set(x,y-h,RP.leaf[4]); p.rect(x+1,y-h+1,1,h,RP.leaf[2]); p.rect(x+2,y-h,1,h+1,RP.leaf[ph(x,3,seed)<0.5?3:2]); if(q<0.09)p.set(x+1,y-h-1,RP.gold[5]); else if(q<0.16)p.set(x+1,y-h-1,RP.red[5]); } }
function pxCast(p,x,b,W,hh,n){ n=n||9; hh=hh||34; function s(i,j,c){ if(i<0||j<0||i>=p.w||j>=p.h||p.d[(j*p.w+i)*4+3])return; p.set(i,j,c); }
  for(var j=b-hh;j<b+4;j++){ var k=Math.min(n,Math.round((j-b+hh)*0.7)); if(j>=b)k-=(j-b)*2; for(var i=x+W-6;i<=x+W+k;i++)s(i,j,i>x+W+k-2?'#26143422':'#26143448'); } for(i=x+1;i<x+W;i++){ s(i,b+1,'#26143460'); s(i,b+2,'#26143448'); s(i,b+3,'#26143424'); } }
function pxIvy(p,x,y,w,h,seed){ var q=new Px(p.w,p.h),i,j; for(j=0;j<h;j++){ var t=j/h,hw=w*0.5*(0.22+0.78*Math.pow(t,0.7))*(0.75+0.5*ph(j>>3,seed,1)),cx=x+w/2+Math.sin(j*0.23+seed)*w*0.16; for(i=Math.floor(cx-hw);i<=cx+hw;i++){ var e=Math.abs(i-cx)/(hw+0.5),lf=ph((i+((j>>1)%2))>>1,j>>1,seed); if(e>0.55&&lf<(e-0.4)*1.1)continue; var l=lf*1.1-(i-cx)/(hw+1)*0.4-0.1; q.set(i,y+j,RP.leaf[l>0.85?4:l>0.45?3:l>0.1?2:1]); } }
  for(j=0;j<p.h;j++)for(i=0;i<p.w;i++)if(q.has(i,j)){ p.set(i,j,!q.has(i,j+1)?RP.leaf[1]:!q.has(i,j-1)?RP.leaf[4]:q.hex(i,j)); if(!q.has(i,j+1)&&p.has(i,j+1))p.dark(i,j+1,1,1,0.35); } }
function pxHalo(p,cx,cy,r){ for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++){ var d=Math.sqrt(i*i+j*j)/r; if(d<1)p.light(cx+i,cy+j,1,1,d<0.45?0.28:d<0.75?0.17:0.08); } }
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

/* ---- grandfather's house, 6x5, door tile 2. The big red roof is the idea. Flags: lit; R broken roof, W broken windows and door, F cracked walls ---- */
function hsHole(p,cx,cy,rx,ry,seed,r){ var x,y,m={}; for(y=cy-ry-1;y<=cy+ry+1;y++)for(x=cx-rx-1;x<=cx+rx+1;x++){ var u=(x-cx)/rx,v=(y-cy)/ry; if(u*u+v*v<0.55+0.6*ph(Math.floor(x/5),Math.floor(y/6),seed)&&p.has(x,y))m[x+','+y]=1; }
  for(var k in m){ var q=k.split(','); x=+q[0]; y=+q[1]; var g=(x-cx+88)%11; p.set(x,y,!m[x+','+(y-1)]||!m[x+','+(y-2)]?'#1f1326':g<3?RP.woodG[g===2?1:2]:'#35202f'); }
  for(k in m){ q=k.split(','); x=+q[0]; y=+q[1]; if(!m[x+','+(y+1)]&&p.has(x,y+1))p.set(x,y+1,r[5]); } }
function hsMoss(p,x,y,w){ for(var i=0;i<w;i++){ var a=Math.round(Math.sin((i+0.5)/w*3.14)*3.4); for(var j=0;j<a;j++)if(p.has(x+i,y-j))p.set(x+i,y-j,RP.leaf[j>=a-1?4:j===0?2:3]); } }
function hsPlank(p,x0,y0,x1,y1){ hsAdd(p,function(t){ for(var i=x0;i<=x1;i++){ var y=Math.round(y0+(y1-y0)*(i-x0)/(x1-x0)); t.set(i,y,RP.woodG[5]); t.rect(i,y+1,1,2,RP.woodG[4]); } }); }
function hsBroken(p,x,y,w,h){ p.rect(x,y,w,h,RP.woodG[3]); p.rect(x,y,w,1,RP.woodG[4]); p.rect(x+2,y+2,w-4,h-4,'#2a1b35'); p.fn(x+2,y+h-7,5,5,function(X,Y,u,v){ return u<=v?RP.glass[2]:null; }); hsPlank(p,x-2,y+3,x+w+1,y+6); hsPlank(p,x-2,y+h-6,x+w+1,y+h-9); }
SPX.h_home={w:124,h:114,ox:12,oy:106,opts:['','lit','R','RWF','W','F','WF'],draw:function(p,f,o){ o=o||''; var bR=o.indexOf('R')>=0,bW=o.indexOf('W')>=0,bF=o.indexOf('F')>=0,lit=o.indexOf('lit')>=0&&!bW,x=12,W=96,b=106,rf=bR?HR.faded:RP.roofR,wl=bF?HR.dirty:HR.cream,cx=x+40,i,j,g=function(d){ return d*1.3; };
  hsWall(p,x,b-42,W,42,wl,{seed:3}); hsBase(p,x,b,W,5); hsShade(p,x,b-38,W,4);
  if(bF){ [[x+6,b-16,14,7],[x+76,b-34,13,6]].forEach(function(q,k){ p.rect(q[0]+1,q[1]-1,q[2]-2,q[3]+2,wl[2]); p.rect(q[0],q[1],q[2],q[3],RP.brick[3]); p.rect(q[0],q[1]+3,q[2],1,RP.brick[2]); p.rect(q[0]+4,q[1],1,3,RP.brick[2]); p.rect(q[0]+9,q[1]+4,1,3,RP.brick[2]); });
    var X=x+58; for(i=0;i<22;i++){ p.set(X,b-37+i,wl[1]); if(i%5===3){ X+=ph(i,2,3)<0.5?-1:1; p.set(X,b-37+i,wl[1]); } } p.rect(x+66,b-4,9,4,'#2a1b2c'); }
  [0,25,53,W-4].forEach(function(q){ hsBeam(p,x+q,b-37,4,31); }); hsBeam(p,x,b-9,26,3); hsBeam(p,x+55,b-9,W-55,3);
  if(bR)hsChim(p,x+76,b-92,11,16,hMix(RP.brick,RP.woodG,0.3)); else hsChim(p,x+76,b-101,11,20); if(bR){ p.del(x+75,b-92,5,4); p.del(x+80,b-92,3,2); }
  var t=new Px(p.w,p.h); hsRoof(t,x-7,b-88,W+14,51,rf,{seed:4});
  if(bR){ for(i=0;i<p.w;i++){ var s=Math.round(5*Math.exp(-Math.pow((i-x-58)/20,2))); for(j=b-88;j<b-36;j++){ var v=(j-b+88)/51; if(j<b-88+s)continue; var sj=Math.round(j-s*(1-v)); if(t.has(i,sj))p.set(i,j,t.hex(i,sj)); } }
    hsHole(p,x+76,b-62,15,11,3,rf); hsHole(p,x+7,b-54,7,6,5,rf); [[14,-76],[62,-48]].forEach(function(q){ p.rect(x+q[0],b+q[1],8,4,rf[1]); }); hsMoss(p,x-4,b-39,16); hsMoss(p,x+84,b-76,12); } else p.blit(t,0,0);
  hsGW(p,cx,b-79,19,19,g,b-37,wl,{}); hsChev(p,cx,b-82,24,24,g,11,rf,{seed:1,on:rf[2]}); if(bR)hsMoss(p,cx+9,b-61,9);
  if(bW)hsBroken(p,cx-6,b-59,13,13); else hsWin(p,cx-6,b-59,13,12,{lit:lit}); hsBeam(p,cx-22,b-39,45,3);
  if(bW){ hsBroken(p,x+6,b-31,18,18); hsBroken(p,x+67,b-31,18,18); } else { hsWin(p,x+6,b-31,18,17,{lit:lit}); hsWin(p,x+67,b-31,18,17,{lit:lit}); hsBox(p,x+66,b-12,20,RP.gold); }
  if(bW){ p.rect(x+30,b-31,20,31,RP.woodG[4]); p.rect(x+32,b-29,16,29,'#2a1b35'); p.rect(x+32,b-29,8,29,RP.woodG[3]); p.rect(x+32,b-29,1,29,RP.woodG[4]); p.rect(x+39,b-29,1,29,RP.woodG[1]); p.rect(x+40,b-15,8,15,RP.woodG[3]); p.rect(x+40,b-15,8,1,RP.woodG[1]); hsPlank(p,x+27,b-12,x+52,b-19); } else hsDoor(p,x+32,b-30,16,30,RP.woodR,{lit:lit});
  hsStep(p,x+29,b,22); hsOut(p);
  if(bF){ pxIvy(p,x+86,b-36,12,37,3); pxTufts(p,x-2,x+28,b+1,3,0.6); pxTufts(p,x+53,x+96,b+1,5,0.6); } else hsGrass(p,x,x+28,b,3);
  if(bR)[[56,2],[82,3],[16,3]].forEach(function(q){ p.rect(x+q[0],b+q[1]-2,6,3,RP.roofR[3]); p.rect(x+q[0],b+q[1]-2,6,1,RP.roofR[4]); p.rect(x+q[0],b+q[1]+1,6,1,RP.roofR[0]); });
  pxCast(p,x,b,W,40); }};
/* pieces of the fallen fence */
SPX.h_fence={w:48,h:26,ox:0,oy:22,n:2,draw:function(p,f){ var r=RP.woodG; function post(x,y,h,l){ for(var j=0;j<h;j++){ var q=Math.round(l*(1-j/h)); p.rect(x+q,y+j,4,1,r[3]); p.set(x+q,y+j,r[5]); p.set(x+q+3,y+j,r[1]); if(j%5===2)p.set(x+q+1,y+j,r[2]); } p.rect(x+Math.round(l),y,4,1,r[5]); }
  function rail(x0,y0,x1,y1){ var n=Math.abs(x1-x0); for(var i=0;i<=n;i++){ var y=Math.round(y0+(y1-y0)*i/n); p.set(x0+i,y,r[5]); p.set(x0+i,y+1,r[i%9===4?2:4]); p.set(x0+i,y+2,r[1]); } }
  if(f===0){ rail(4,10,20,12); rail(4,16,15,21); rail(22,20,40,22); post(3,5,17,0); post(18,6,16,3); post(35,9,13,-3); } else { rail(3,20,20,18); rail(24,11,42,12); post(6,8,14,5); post(24,6,16,0); post(40,7,15,2); p.rect(30,20,6,3,RP.stone[3]); p.rect(30,20,5,1,RP.stone[5]); }
  hsOut(p); pxTufts(p,1,46,23,f+9,0.55); for(var i=2;i<46;i++)if(!p.has(i,23))p.set(i,23,'#26143440'); }};
/* scaffolding for the repair scene */
SPX.h_scaf={w:128,h:112,ox:16,oy:106,draw:function(p){ var r=RP.woodP,b=106,i; [4,42,80,118].forEach(function(x){ p.rect(x,8,4,98,r[3]); p.rect(x,8,1,98,r[5]); p.rect(x+3,8,1,98,r[1]); for(i=20;i<100;i+=30){ p.rect(x-1,i-1,6,1,RP.woodP[4]); p.rect(x-1,i,6,1,RP.woodP[1]); } });
  [24,52,80].forEach(function(y,k){ p.rect(1,y,125,4,r[1]); p.rect(1,y,125,1,r[5]); p.rect(1,y+1,125,2,r[3]); for(i=9+k*7;i<120;i+=23)p.rect(i,y+1,1,2,r[2]); }); hsOut(p); 
  /* ladder */ for(i=0;i<28;i++){ var x=58+(i>>2); p.rect(x,80-i,2,1,RP.wood[4]); p.rect(x+8,80-i,2,1,RP.wood[2]); if(i%4===2)p.rect(x+2,80-i,6,1,RP.wood[5]); } }};
