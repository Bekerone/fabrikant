/* ---------- PORTRAITS 64x72 ----------
   SPX 'pt', option 'name:mood' (calm|happy|sad), transparent background. Eyes are tuned in PTEC / PTEY / PTIR; ptEyeTest() checks every look. */

var PTDN={}, PTUP={};                                   /* colour -> one step darker / lighter inside its own ramp */
function ptMix(a,b,k){ var p=pc(a),q=pc(b); return '#'+((1<<24)|(Math.round(p[0]+(q[0]-p[0])*k)<<16)|(Math.round(p[1]+(q[1]-p[1])*k)<<8)|Math.round(p[2]+(q[2]-p[2])*k)).toString(16).slice(1); }
function ptReg(r){ for(var i=0;i<r.length;i++){ PTDN[r[i]]=r[Math.max(0,i-1)]; PTUP[r[i]]=r[Math.min(r.length-1,i+1)]; } return r; }
/* cloth / hair ramp around a base colour: shadows go plum, lights go warm */
function ptR(b,hi,lo){ hi=hi||'#ffe6a8'; lo=lo||'#2a1034'; return ptReg([ptMix(b,lo,0.8),ptMix(b,lo,0.56),ptMix(b,lo,0.28),b,ptMix(b,hi,0.24),ptMix(b,hi,0.5)]); }
function ptSkin(b,red){ red=red||0; b=ptMix(b,'#e8704a',red); return ptReg([ptMix(b,'#4a1430',0.72),ptMix(b,'#8c2c48',0.5),ptMix(b,'#b8485a',0.27),b,ptMix(b,'#fff0c8',0.38),ptMix(b,'#fffaea',0.7)]); }
/* smooth curve through points; a third value 1 makes a sharp corner */
function ptCurve(pts,closed){ var n=pts.length,out=[],seg=closed?n:n-1; for(var i=0;i<seg;i++){ var a=pts[(i-1+n)%n],b=pts[i],c=pts[(i+1)%n],d=pts[(i+2)%n]; if(!closed){ if(i===0)a=b; if(i===n-2)d=c; }
    var m1x=b[2]?0:(c[0]-a[0])/2,m1y=b[2]?0:(c[1]-a[1])/2,m2x=c[2]?0:(d[0]-b[0])/2,m2y=c[2]?0:(d[1]-b[1])/2,k=Math.max(4,Math.ceil((Math.abs(c[0]-b[0])+Math.abs(c[1]-b[1]))*2));
    for(var j=0;j<k;j++){ var t=j/k,t2=t*t,t3=t2*t,h1=2*t3-3*t2+1,h2=t3-2*t2+t,h3=-2*t3+3*t2,h4=t3-t2; out.push([h1*b[0]+h2*m1x+h3*c[0]+h4*m2x,h1*b[1]+h2*m1y+h3*c[1]+h4*m2y,(i+t)/seg]); } }
  if(!closed)out.push([pts[n-1][0],pts[n-1][1],1]); return out; }
function ptKit(p){ var W=p.w,H=p.h,q={p:p};
  q.el=function(cx,cy,rx,ry){ return [0,1,2,3,4,5,6,7].map(function(i){ return [cx+rx*Math.cos(i*Math.PI/4),cy+ry*Math.sin(i*Math.PI/4)]; }); };
  function inM(m,x,y){ return x>=0&&y>=0&&x<W&&y<H&&m[y*W+x]; }
  q.mask=function(pts,sharp){ if(pts.BYTES_PER_ELEMENT)return pts; var c=sharp?pts:ptCurve(pts,true),n=c.length,m=new Uint8Array(W*H); for(var y=0;y<H;y++){ var xs=[],Y=y+0.5; for(var i=0;i<n;i++){ var a=c[i],b=c[(i+1)%n]; if((a[1]<=Y)!==(b[1]<=Y))xs.push(a[0]+(Y-a[1])*(b[0]-a[0])/(b[1]-a[1])); } xs.sort(function(u,v){return u-v;}); for(i=0;i+1<xs.length;i+=2)for(var x=Math.max(0,Math.ceil(xs[i]-0.5));x<W&&x+0.5<=xs[i+1];x++)m[y*W+x]=1; } return m; };
  q.sh=function(x,y,n){ if(!p.has(x,y))return; n=n||1; for(var c=p.hex(x,y);n>0;n--)c=PTDN[c]||c; for(;n<0;n++)c=PTUP[c]||c; p.set(x,y,c); };
  q.edge=function(m,c){ for(var y=0,i=0;y<H;y++)for(var x=0;x<W;x++,i++)if(!m[i]&&((x&&m[i-1])||(x<W-1&&m[i+1])||(y&&m[i-W])||(y<H-1&&m[i+W]))&&p.has(x,y))p.set(x,y,c); };
  /* a volume: rounded edges of radius r, light from the upper left */
  q.form=function(pts,rp,o){ o=o||{}; var m=q.mask(pts),r=o.r||6,b=o.b==null?3:o.b,amp=o.amp||2.2,lo=o.min==null?1:o.min,hi=o.max==null?4:o.max,top=o.top?99:0,x,y,i,k,x0=W,x1=-1,y0=H,y1=-1,h=new Float32Array(W*H),d=new Float32Array(W*H);
    if(o.ol!==0)q.edge(m,o.ol||rp[0]);
    for(y=0;y<H;y++)for(x=0;x<W;x++)if(m[y*W+x]){ d[y*W+x]=99; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; } if(x1<0)return m;
    var g=function(X,Y,c){ return (X<0||X>=W||Y>=H?99:Y<0?top:d[Y*W+X])+c; };
    for(k=0;k<2;k++){ var s=k?1:-1; for(y=k?y1:y0;k?y>=y0:y<=y1;y-=s)for(x=k?x1:x0;k?x>=x0:x<=x1;x-=s){ i=y*W+x; var v=d[i],t; if(!v)continue; t=g(x+s,y,1); if(t<v)v=t; t=g(x,y+s,1); if(t<v)v=t; t=g(x+s,y+s,1.4); if(t<v)v=t; t=g(x-s,y+s,1.4); if(t<v)v=t; d[i]=v; } }
    for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){ i=y*W+x; t=d[i]/r; if(t>1)t=1; h[i]=r*Math.sqrt(1-(1-t)*(1-t)); }
    var X0=Math.max(0,x0-3),X1=Math.min(W-1,x1+3),Y0=Math.max(0,y0-3),Y1=Math.min(H-1,y1+3);
    for(k=0;k<2;k++){ var h2=new Float32Array(W*H); for(y=Y0;y<=Y1;y++){ var ya=(y?y-1:0)*W,yb=y*W,yc=(y<H-1?y+1:y)*W; for(x=X0;x<=X1;x++){ var xa=x?x-1:0,xc=x<W-1?x+1:x; h2[yb+x]=(h[ya+xa]+h[ya+x]+h[ya+xc]+h[yb+xa]+h[yb+x]+h[yb+xc]+h[yc+xa]+h[yc+x]+h[yc+xc])/9; } } h=h2; }
    for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++)if(m[y*W+x]){ var gx=(h[y*W+(x<W-1?x+1:x)]-h[y*W+(x?x-1:0)])/2,gy=(h[(y<H-1?y+1:y)*W+x]-h[(y?y-1:0)*W+x])/2,l=Math.floor(b+0.5+(gx*0.62+gy*0.78)/Math.sqrt(gx*gx+gy*gy+1)*amp); p.set(x,y,rp[l<lo?lo:l>hi?hi:l]); }
    return m; };
  return q; }
/* Style: saturated ramps, plum contour, flat planes of shade, fibrous locks.
   Authored looking to the left; q.X(true) mirrors the whole head. Ramps are hand-picked, dark -> light. */
var PTOL={}, PT2={};
function ptC(){ var r=Array.prototype.slice.call(arguments); ptReg(r); r.forEach(function(c){ PTOL[c]=r[0]; }); return r; }
function ptKit2(p){ var q=ptKit(p),W=p.w,H=p.h,TX=0,TY=0,TK=0,MX=false,dry=null; q.K=ptKit(p);
  q.X=function(on){ MX=!!on; }; q.mir=function(){ return MX; }; q.T=function(x,y,k){ TX=x||0;TY=y||0;TK=k||0; };
  function tt(a){ var x=a[0]+TX+(50-a[1])*TK,y=a[1]+TY+(a[0]-32)*TK; return [MX?64-x:x,y,a[2]]; }
  function T(l){ return l.map(tt); }
  function anc(x,y,w){ var a=tt([x+w/2,y]); return [Math.round(a[0]-w/2),Math.round(a[1])]; }
  q.m=function(pts){ return pts.BYTES_PER_ELEMENT?pts:q.mask(T(pts)); };
  q.at=anc;
  function done(m){ if(dry){ for(var i=0;i<m.length;i++)if(m[i])dry[i]=1; return true; } }
  q.fl=function(pts,c,ol){ var m=q.m(pts); if(done(m))return m; if(ol)q.edge(m,ol); for(var i=0;i<m.length;i++)if(m[i])p.set(i%W,(i/W)|0,c); return m; };
  q.in=function(face,pts,c){ var m=q.m(pts); for(var i=0;i<m.length;i++)if(m[i]&&face[i])p.set(i%W,(i/W)|0,c); };
  q.fo=function(pts,rp,o){ var m=q.m(pts); if(done(m))return m; o=o||{}; if(o.max==null)o.max=5; return q.form(m,rp,o); };
  q.ln=function(pts,c){ if(dry)return; var s=ptCurve(T(pts)),px,py; s.forEach(function(a){ var x=Math.floor(a[0]),y=Math.floor(a[1]); if(x===px&&y===py)return; px=x;py=y; if(typeof c==='number')q.sh(x,y,c); else p.set(x,y,c); }); };
  q.a=function(x,y,rows,pal,fl){ if(dry)return; var a=anc(x,y,rows[0].length); p.art(a[0],a[1],rows,pal,MX!==!!fl); };
  q.d=function(x,y,c){ if(dry)return; var a=anc(x,y,1); if(typeof c==='number')q.sh(a[0],a[1],c); else p.set(a[0],a[1],c); };
  /* lock of hair made of fibres: pr = profile of ramp steps from the lit to the dark side, hl = glossy stretch */
  q.L=function(pts,w,rp,o){ o=o||{}; var s=ptCurve(T(pts)),m=new Uint8Array(W*H),V=new Int8Array(W*H),pr=o.pr||[3,4,5,4,3,3,2,1],hl=o.hl||[0.2,0.55],sd=o.s||0,x,y,i,n=s.length,mid=s[n>>1],m2=s[Math.min(n-1,(n>>1)+2)],nx=-(m2[1]-mid[1]),ny=m2[0]-mid[0],lit=(nx*-0.5+ny*-0.85)>0?1:-1,R=Math.max(w[0],w[1],w[2])/2+1,x0=99,x1=0,y0=99,y1=0,sx=new Float64Array(n),sy=new Float64Array(n);
    s.forEach(function(c,k){ sx[k]=c[0]; sy[k]=c[1]; x0=Math.min(x0,c[0]);x1=Math.max(x1,c[0]);y0=Math.min(y0,c[1]);y1=Math.max(y1,c[1]); }); x0=Math.max(0,Math.floor(x0-R));x1=Math.min(W-1,Math.ceil(x1+R));y0=Math.max(0,Math.floor(y0-R));y1=Math.min(H-1,Math.ceil(y1+R));
    for(y=y0;y<=y1;y++)for(x=x0;x<=x1;x++){ var bd=1e9,bi=0,cx=x+0.5,cy=y+0.5; for(i=0;i<n;i++){ var dx=cx-sx[i],dy=cy-sy[i],d=dx*dx+dy*dy; if(d<bd){bd=d;bi=i;} } if(bd>R*R)continue; var t=s[bi][2],hw=(t<0.5?w[0]+(w[1]-w[0])*t*2:w[1]+(w[2]-w[1])*(t-0.5)*2)/2; bd=Math.sqrt(bd); if(bd>hw+0.05)continue; m[y*W+x]=1;
      var a=s[Math.max(0,bi-1)],b=s[Math.min(n-1,bi+1)],c=((b[0]-a[0])*(y+0.5-s[bi][1])-(b[1]-a[1])*(x+0.5-s[bi][0]))*lit>0?-bd:bd,k=Math.max(0,Math.min(pr.length-1,Math.floor((c/Math.max(hw,0.7)+1)/2*pr.length))),j=ph(k,sd+(pts[0][0]*7|0),9)*0.16-0.08,l=pr[k]+(o.b||0);
      if(t<hl[0]+j||t>hl[1]+j)l--; if(t>0.9)l--; if(w[1]<3&&k<2)l=Math.min(l,4); V[y*W+x]=Math.max(0,Math.min(5,l)); }
    if(done(m))return m; if(o.ol!==0)q.edge(m,o.ol||rp[1]); for(i=0;i<W*H;i++)if(m[i])p.set(i%W,(i/W)|0,rp[V[i]]); return m; };
  /* hair layer throws a flat crimson shadow on the face; features are drawn between */
  q.over=function(face,sk,d,hair,feat){ dry=new Uint8Array(W*H); hair(); var m=dry; dry=null; for(var y=0;y<H;y++)for(var x=0;x<W;x++)if(face[y*W+x])for(var k=1;k<=d;k++){ var sx=x-(k>2?1:0); if(y-k>=0&&m[(y-k)*W+sx]){ p.set(x,y,k<2?sk[1]:sk[2]); break; } } feat(); hair(); };
  q.br=function(pts,w,c){ if(dry)return; var s=ptCurve(T(pts)); s.forEach(function(a){ var t=a[2],h=Math.max(1,Math.round(t<0.5?w[0]+(w[1]-w[0])*t*2:w[1]+(w[2]-w[1])*(t-0.5)*2)); for(var j=0;j<h;j++)p.set(Math.floor(a[0]),Math.floor(a[1])+j,c); }); };
  /* contour takes the darkest step of whatever it bounds */
  q.out=function(){ var o=[],x,y; for(y=0;y<H;y++)for(x=0;x<W;x++)if(!p.has(x,y)){ var c=p.has(x,y+1)?p.hex(x,y+1):p.has(x+1,y)?p.hex(x+1,y):p.has(x-1,y)?p.hex(x-1,y):p.has(x,y-1)?p.hex(x,y-1):null; if(c)o.push([x,y,PTOL[c]||'#3a0c2c']); } o.forEach(function(a){p.set(a[0],a[1],a[2]);}); };
  return q; }
/* eye palette: lash, whites, iris */
function ptEye(l,ir,sk){ return {K:l,k:ptMix(l,sk[1],0.5),R:ptMix(sk[1],sk[2],0.35),s:ptMix(sk[2],sk[3],0.4),S:sk[2],D:ptMix(ir[0],ir[1],0.35),P:'#120824',m:ptMix(ir[1],ir[2],0.35),l:ir[2],L:ir[3],H:'#ffffff'}; }
function ptMo(sk,a,b,c){ return {d:sk[0],D:sk[1],u:a,l:b,h:c,m:'#5a0a2e',t:'#ffffff',T:'#a8c4f4',g:'#e8404a',s:sk[3],S:sk[2],k:sk[5]}; }
/* skins, dark -> light */
var PTS={ fair:['#6a0e3c','#b02c56','#ec7466','#ffa488','#ffd4b0','#fff0dc'], warm:['#6e1438','#b83450','#ee7e62','#ffb088','#ffdcb4','#fff2dc'], peach:['#5a1034','#a83448','#e07858','#f8a478','#ffcfa0','#ffe8c8'],
  tan:['#5c1028','#a83834','#dc7440','#f69c62','#ffc68c','#ffe6b8'], brown:['#3c0820','#7c2030','#b04c34','#d47a48','#f0a868','#ffd09c'], olive:['#4c0c24','#92302e','#c8643c','#e69458','#fcc084','#ffe2b0'],
  red:['#580c20','#a42c2c','#dc5c40','#f48858','#ffb680','#ffdcb0'], pale:['#4a0e3c','#90386a','#cc7480','#eca49c','#fcd6c0','#fff4e6'] };
function ptSk(n){ return ptC.apply(null,PTS[n]); }
/* ONE PLACE TO TUNE EYES. add: extra rows of the opening; iris: which iris below; wing: lash tail at the outer corner (px up); glow: 0..1 brightness of the lower iris */
var PTEC={ bold:{add:1,iris:'4',wing:0,glow:0.2}, lady:{add:1,iris:'5n',wing:1,glow:0.1}, child:{add:1,iris:'6',wing:0,glow:0.15}, man:{add:0,iris:'3',wing:0,glow:0.1}, hard:{add:1,iris:'3',wing:0,glow:0.2}, tired:{add:1,iris:'3',wing:0,glow:0.25}, old:{add:0,iris:'2',wing:0,glow:0.2}, grin:{add:0,iris:'2',wing:1,glow:0.2}, slit:{add:0,iris:'1',wing:0,glow:0.2}, joy:{add:0,iris:'1',wing:0,glow:0} };
/* Eyes. W = the opening, always an even number wider than the iris, so a straight look is exactly centred in both eyes.
   n = near eye (outer corner on the right), f = far eye (outer corner on the left). R crease of the lid, K lash, s soft lower line. */
var PTEY={
  lady:{n:['...RRRRR...','..KKKKKKK..','.KKKKKKKKKK','kWWWWWWWWKK','.WWWWWWWWk.','.WWWWWWWW..','..WWWWWW...','...sssss...'],f:['..RRRR..','.KKKKKK.','KKKKKKKK','KWWWWWWk','.WWWWWW.','.WWWWWW.','..WWWW..','..ssss..']},
  man: {n:['...RRRRR...','...........','.KKKKKKKKK.','KWWWWWWWWKK','.WWWWWWWW..','..WWWWWW...','...ssss....'],f:['..RRRR..','........','.KKKKKK.','KWWWWWWK','.WWWWWW.','..WWWW..','...ss...']},
  bold:{n:['..RRRRRR...','...........','.KKKKKKKKK.','kWWWWWWWWKK','.WWWWWWWWk.','..WWWWWW...','...ssss....'],f:['..RRRR..','........','.KKKKKK.','KWWWWWWK','.WWWWWW.','..WWWW..','...ss...']},
  child:{n:['...RRRRR...','..KKKKKKK..','.KKKKKKKKK.','KWWWWWWWWWK','.WWWWWWWWW.','.WWWWWWWWW.','.WWWWWWWWW.','..WWWWWWW..','...sssss...'],f:['..RRRR...','.KKKKKKK.','KKKKKKKKK','KWWWWWWWk','.WWWWWWW.','.WWWWWWW.','.WWWWWWW.','..WWWWW..','...sss...']},
  hard:{n:['..KKKKKKK..','.KKKKKKKKKK','.WWWWWWWWKK','.WWWWWWWW..','...SSSSS...'],f:['.KKKKKK.','KKKKKKKK','KWWWWWW.','.WWWWWW.','..SSSS..']},
  tired:{n:['..RRRRRR...','..ssssss...','.KKKKKKKKK.','kKKKKKKKKKK','.WWWWWWWWk.','.WWWWWWWW..','..SSSSSS...'],f:['..RRRR..','..ssss..','.KKKKKK.','KKKKKKKK','KWWWWWW.','.WWWWWW.','..SSSS..']},
  old: {n:['..RRRRRR...','..KKKKKKKK.','.KKKKKKKKKK','.WWWWWWWWS.','..WWWWWW.S.','...SSSS....'],f:['..RRRR..','.KKKKKK.','KKKKKKKK','.WWWWWW.','..WWWW..','..SSSS..']},
  joy: {n:['...KKKKK...','.KKKKKKKKK.','KKKK...KKKK','KK.......KK','...sssss...'],f:['..KKKK..','.KKKKKK.','KKK..KKK','KK....KK','..ssss..']},
  grin:{n:['..KKKKKKK..','.KKKKKKKKK.','KWWWWWWWWKK','.WWWWWWWW..','.sSSSSSSs..'],f:['.KKKKKK.','KKKKKKKK','KWWWWWWK','.WWWWWW.','.sSSSSs.']},
  slit:{n:['..KKKKKKK..','.KKKKKKKKKK','KWWWWWWWWKK','..SSSSSSS..'],f:['.KKKKKK.','KKKKKKKK','KWWWWWWK','.sSSSSs.']}
};
/* iris on the screen, never mirrored: D under the lid, P pupil, H the single glint (light from the upper left), l and L glow from below */
var PTIR={ '4':['DHPD','mPPm','mllm','.LL.'], '6':['.DDD.','DHPPD','mPPPm','mPPPm','mlllm','.LLL.'], '5n':['DHPD','mPPm','mPPm','mllm','.LL.'], '3':['DHPD','mPPm','.lL.'], '2':['DHPD','lPPl'], '1':['mHPm'] }, PTLOOK={};
/* grief: the outer corner of the lid hangs over the opening */
function ptDroop(R,near){ var k=-1,i,o=R.map(function(r){return r.split('');}),n=0,x; for(i=0;i<R.length;i++)if(k<0&&R[i].indexOf('W')>=0)k=i; for(x=near?R[k].length-1:0;x>=0&&x<R[k].length&&n<2;x+=near?-1:1)if(o[k][x]==='W'){ o[k][x]='K'; n++; if(o[k-1][x]==='K')o[k-1][x]='s'; } else if(o[k-1][x]!=='.')o[k-1][x]='.'; return o.map(function(r){return r.join('');}); }
var PTSAD={ '4':['DHHD','mPPm','mllm','.LL.'], '6':['.DDD.','DDDDD','DHHPD','mPPPm','mlllm','.LLL.'], '5n':['DDDD','DHHD','mPPm','mllm','.LL.'], '3':['DHHD','mPPm','.LL.'], '2':['DHHD','lPPl'] };
function ptTall(R,n){ var o=R.slice(),i; for(i=0;i<o.length;i++)if(o[i].indexOf('W')>=0){ while(n-->0)o.splice(i+1,0,o[i+1]&&o[i+1].indexOf('W')>=0?o[i+1]:o[i]); break; } return o; }
(function(){ var old=ptKit2; ptKit2=function(p){ var q=old(p);
  /* q.ey(shape, near x, far x, y, look [dx,dy] shared by both eyes, iris height, palette, sad glint) */
  q.look=[];
  q.ey=function(t,nx,fx,y,g,E,big){ var C=PTEC[t],S={n:ptTall(PTEY[t].n,C.add),f:ptTall(PTEY[t].f,C.add)},base=S; if(big)S={n:ptDroop(S.n,true),f:ptDroop(S.f,false)}; q.look=[]; [['n',nx],['f',fx]].forEach(function(e){ var R=S[e[0]],w=R[0].length,a=q.at(e[1],y,w),mir=q.mir(),i,j,W={},x0=99,x1=-1,y0=99,cell,O=base[e[0]];
      for(j=0;j<R.length;j++)for(i=0;i<w;i++){ var ch=R[j][mir?w-1-i:i]; if(ch==='.')continue; if(ch!=='W'){ p.set(a[0]+i,a[1]+j,E[ch]); continue; } W[i+','+j]=1; }
      for(j=0;j<O.length;j++)if(O[j].indexOf('W')>=0){ y0=j; for(i=0;i<w;i++)if(O[j][mir?w-1-i:i]==='W'){ x0=Math.min(x0,i); x1=Math.max(x1,i); } break; }
      for(cell in W){ i=+cell.split(',')[0]; j=+cell.split(',')[1]; var up=!W[i+','+(j-1)],dn=!W[i+','+(j+1)]; p.set(a[0]+i,a[1]+j,up?'#b9b2dc':dn?'#fff0dc':(W[(i-1)+','+j]&&W[(i+1)+','+j])?'#fbf6f2':'#e6dcea'); }
      if(C.wing){ var oc=(e[0]==='n')!==mir?w:-1; for(j=0;j<R.length;j++)if(R[j].indexOf('W')>=0){ p.set(a[0]+oc,a[1]+j-1-C.wing+1,E.K); break; } }
      if(x1<0)return; var ir=(big&&PTSAD[C.iris]?PTSAD:PTIR)[C.iris],iw=ir[0].length,ox=x0+(x1-x0+1-iw)/2+(mir?-1:1)*(g[0]||0),oy=y0,mn=99,mx=-1,px=[]; if(ox!==Math.round(ox))throw new Error('iris off centre in '+t+e[0]);
      for(j=0;j<ir.length;j++)for(i=0;i<iw;i++){ var k=ir[j][i]; if(k==='.'||!W[(ox+i)+','+(oy+j)])continue; var cc=k==='L'||k==='l'?ptMix(E[k],E.L,k==='l'?C.glow*2:0):E[k]; p.set(a[0]+ox+i,a[1]+oy+j,cc); mn=Math.min(mn,ox+i); mx=Math.max(mx,ox+i); px.push([a[0]+ox+i,a[1]+oy+j,cc]); }
      q.look.push({eye:e[0],shift:(mn+mx)/2-(x0+x1)/2,px:px}); }); };
  /* warm flat flush on the cheeks */
  q.bl=function(f,sk,pts,k){ var m=q.m(pts),a=[sk[3],sk[4],sk[5]],b=a.map(function(c){return ptMix(c,'#ff6a5c',k||0.26);}),i,c; for(i=0;i<m.length;i++)if(m[i]&&f[i]){ c=a.indexOf(p.hex(i%64,(i/64)|0)); if(c>=0)p.set(i%64,(i/64)|0,b[c]); } };
  /* flat-shaded face: the far cheek and the jaw fall into shade along the contour */
  q.face=function(pts,sk,o){ o=o||{}; var f=q.fl(pts,sk[4],sk[0]),s=q.mir()?-1:1,W=64,x,y,far=o.far||4,jw=o.jaw||4,yy=o.y||30; function F(x,y){ return x>=0&&y>=0&&x<64&&y<72&&f[y*W+x]; }
    for(y=0;y<72;y++)for(x=0;x<64;x++)if(F(x,y)){ if(!F(x+s*jw,y+(y>38?2:0))&&y>yy)p.set(x,y,sk[3]); if(!F(x-s*far,y)&&y>yy-2)p.set(x,y,sk[3]); if(!F(x+s*2,y+1)&&y>yy+5)p.set(x,y,sk[2]); } return f; };
  q.nk=function(sk,x0,x1,b){ q.fl([[x0,42,1],[x1,38,1],[x1+0.6,b,1],[x0-0.6,b,1]],sk[4],sk[0]); q.fl([[x0,42,1],[x1,38,1],[x1,53],[(x0+x1)/2+1,b-2],[x0,54]],sk[2]); q.fl([[x0,42,1],[x1,38,1],[x1,48],[x0+4,53],[x0,52]],sk[1]); };
  q.ear=function(x,y,sk){ q.fl([[x-2,y],[x+3,y-2.4],[x+6,y+1],[x+4,y+7],[x+1,y+10],[x-2,y+9]],sk[4],sk[0]); q.ln([[x+1,y+2],[x+4,y+1],[x+3,y+5],[x+1,y+7]],sk[2]); q.d(x+2,y+3,sk[1]); };
  q.jk=function(co,a,b,y,o){ return q.fo([[a,74,1],[a+2,y+7],[a+11,y],[26,y-3],[43,y-3],[b-11,y],[b-2,y+7],[b,74,1]],co,o||{r:7,amp:3,max:4}); };
  q.lp=function(co,a,b,y,m,n){ q.fo([[a+5,74,1],[a+13,y+1],[m,y-4],[m-1,y+5],[m+6,74,1]],co,{r:4,amp:3,max:4}); q.fo([[n-6,74,1],[n+1,y+5],[n+1,y-5],[b-11,y],[b-4,74,1]],co,{r:4,b:2.4,amp:3,max:4}); };
  return q; }; })();

/* self-test: both eyes must look the same way and stay visible. Returns the table, throws on a squint */
function ptEyeTest(){ var out=[],bad=[]; Object.keys(PT2).forEach(function(k){ ['calm','happy','sad'].forEach(function(m){ spxPx('pt',0,k+':'+m); var L=PTLOOK[k+':'+m]||[]; if(!L.length){ out.push(k+':'+m+' closed'); return; } var a=L[0],b=L[1],s=k+':'+m+' near '+a.shift+' far '+b.shift+' visible '+a.vis+'/'+b.vis; out.push(s); if(Math.abs(a.shift-b.shift)>0.5||(m==='calm'&&Math.abs(a.shift)>1)||a.vis<0.9||b.vis<0.9)bad.push(s); }); }); if(bad.length)throw new Error('eyes: '+bad.join('; ')); return out; }
/* ===== Rose Milne, seamstress ===== */
PT2.rose=function(p,q,h){ var sk=ptC('#6a0e3c','#b02c56','#ec7466','#ffa488','#ffd4b0','#fff0dc'),hr=ptC('#520a30','#961434','#d63a20','#f8701e','#ffa832','#ffe680'),dr=ptC('#141c5c','#1c3c9c','#2468d0','#3a98f0','#7cc8ff','#d0f0ff'),wh=ptC('#4a2a6a','#8a78b8','#c4c0e4','#f0ecf4','#ffffff','#ffffff'),tp=ptC('#6a2a10','#b86a10','#f0a818','#ffd83c','#fff080','#fffcd0'),E=ptEye('#3c0a24',['#0a2a2c','#0c5c3c','#20a050','#8cf078'],sk),M=ptMo(sk,'#c01c3c','#f0505a','#ffa49a'),i;
  q.X(true); q.T(0,0,h==='sad'?-0.05:0.04);
  /* mane behind */
  q.fl([[20,14],[36,6],[50,14],[54,30],[53,44],[58,56],[57,66],[44,68],[18,66],[11,56],[14,40],[15,26]],hr[1]);
  q.T(0,0,0);
  q.fo([[9,74,1],[12,65],[20,60],[30,58],[42,58],[50,60],[57,66],[58,74,1]],dr,{r:6,amp:3});
  q.fl([[28,42,1],[42,40,1],[43,56],[45,60],[39,64],[31,64],[25,61],[28,57]],sk[4],sk[0]); q.fl([[28,45,1],[42,40,1],[43,54],[38,58],[31,56]],sk[2]); q.fl([[30,46,1],[42,41,1],[42,49],[34,53]],sk[1]);
  q.fo([[22,57],[28,61],[34,63],[41,61],[48,56],[50,60],[43,65],[34,67.5],[25,65],[20,61]],wh,{r:3}); for(i=25;i<47;i+=4)q.ln([[i,62+(i>28&&i<42?1:0)],[i+.5,66]],wh[2]); q.ln([[34,68],[34,72]],dr[1]);q.ln([[29,68],[31,72]],dr[1]);q.ln([[40,68],[38,72]],dr[1]);
  q.L([[23,59],[21,66],[24,76]],[3.6,4,4],tp,{pr:[4,5,4,3],hl:[.1,.5],ol:tp[0]}); q.L([[46,58],[49,65],[47,76]],[3.6,4,4],tp,{pr:[4,4,3,2],ol:tp[0]}); [62,65,68,71].forEach(function(y){ q.d(21,y,tp[0]);q.d(48,y,tp[0]); });
  q.T(0,0,h==='sad'?-0.05:0.04);
  var f=q.fl([[21,18],[18,27],[19,31],[18,35],[19,40],[23,45.6],[28,49],[31,49],[37,45.6],[42,40],[44,34],[44,20],[33,12]],sk[4],sk[0]);
  q.in(f,[[17,30],[21,31],[22,36],[23,42],[27,50],[24,51],[17,42]],sk[3]); q.in(f,[[44,30],[43,38],[38,45],[33,49],[36,52],[46,46],[48,32]],sk[3]); q.in(f,[[46,34],[43,41],[37,47],[38,51],[48,44]],sk[2]);
  q.over(f,sk,5,function(){
    /* swept from a side parting */
    q.L([[30,12],[37,15],[43,23],[45,33],[43,42],[45,50]],[4,8,4],hr,{hl:[.12,.4]}); q.L([[30,9],[40,11],[47,20],[48,32],[46,43]],[4,9,6],hr,{hl:[.15,.4],s:2});
    q.L([[30,11],[24,12],[17,17],[13.5,26],[11,35]],[4,6,2.4],hr,{hl:[.2,.5],s:1}); q.L([[31,7],[21,8],[13,15],[10.5,26],[11,38]],[4,6,4],hr,{hl:[.22,.5],s:3}); q.L([[28,7],[34,4],[42,7],[48,13]],[3,5,2],hr,{hl:[.2,.6],s:4});
    q.L([[28,13],[24,16],[22,21]],[2.6,2.4,1],hr); q.L([[27,6],[22,3],[18,5]],[2,2,1],hr);
  },function(){
    q.bl(f,sk,[[32,34],[39,33.4],[41,35],[37,37.6],[33,37]],h==='happy'?.3+.16:.3); q.bl(f,sk,[[17,34],[21,34.6],[21.4,37],[18,37]],.3); q.a(23,32,['..3.','..3.','.33.','.255','1255','.11.'],sk); q.ey(h==='happy'?'joy':'lady',30,17,h==='happy'?27:25,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[1]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[25,23+u],[21,22+u],[18,24+u]],[1,2,1],hr[1]); q.br([[31,23+u],[35,21.6+u],[41,24+u]],[1,2,1],hr[1]); }
     
    if(h==='happy'){ q.a(22,39,['d.........d','.duuuuuuud.','.uTttttttu.','..dmmmmmd..','..dmgggmd..','...ulllu...','....SS.....'],M); }
    else if(h==='sad'){ q.a(24,42,['..uuu..','.udddu.','d.lhl.d','..SSS..'],M); }
    else { q.a(23,41,['d.......d','.duu.uudS','..uuuuu..','..lhhl...','...SSS...'],M); }
    [[20,35],[33,35],[36,36],[38,34]].forEach(function(c){ q.d(c[0],c[1],sk[3]===0?0:ptMix(sk[3],sk[2],.7)); });
    
  });
  /* curls over the shoulders */
  q.L([[43,42],[50,48],[49,56],[55,63],[53,73]],[6,8,4],hr,{hl:[.2,.45]}); q.L([[47,40],[56,47],[53,56],[60,62],[61,57]],[5,7,1.5],hr,{hl:[.15,.45],s:2}); q.L([[44,48],[45,54],[50,61],[47,70]],[3,4.4,1.6],hr,{hl:[.3,.6],s:5}); q.L([[52,58],[57,65],[54,72]],[4,5,2],hr,{s:6});
  q.L([[14,34],[9,41],[14,50],[9,58],[12,70]],[5,8,4],hr,{hl:[.2,.45],s:1}); q.L([[15,38],[14,46],[18,53],[13,61],[14,72]],[4,5.4,2.4],hr,{hl:[.3,.6],s:4}); q.L([[13,42],[6,48],[8,56],[3,60],[4,55]],[4,5,1.5],hr,{hl:[.2,.5],s:7}); q.L([[10,56],[6,64],[8,73]],[3,5,3],hr,{s:8});
  q.fo([[45,17],[50,14],[52,18],[48,21]],dr,{r:2}); q.fo([[47,19],[46,25],[49,26],[51,20]],dr,{r:2});
};
/* ===== Doctor James Ashworth ===== */
PT2.james=function(p,q,h){ var sk=ptC('#5a1034','#a83448','#e07858','#f8a478','#ffcfa0','#ffe8c8'),hr=ptC('#12061a','#200c2a','#2a1c40','#34366a','#4a68a8','#a4d8f0'),co=ptC('#0a1836','#0e3450','#125870','#1a7c88','#36a49c','#80dcc0'),ve=ptC('#4a0820','#8a1028','#c82a2c','#f05038','#ff9058','#ffd0a0'),wh=ptC('#3a2c68','#7878b8','#b8c0e8','#eef0fa','#ffffff','#ffffff'),gd=RP.brass,E=ptEye('#1c0818',['#061c34','#0c5c78','#1ca4a8','#90f4e0'],sk),M=ptMo(sk,'#c04848','#ec7c60','#ffb898');
  q.fo([[1,74,1],[4,65],[13,59],[25,56],[44,56],[54,59],[62,66],[64,74,1]],co,{r:7,amp:3,max:4}); q.fo([[20,62,1],[44,62,1],[40,74,1],[24,74,1]],ve,{r:4});
  q.fl([[28,42,1],[44,38,1],[45,58,1],[26,60,1]],sk[3],sk[0]); q.fl([[28,44,1],[44,38,1],[44,50],[34,58],[29,56]],sk[1]); q.fl([[40,46],[44,44],[45,56],[41,57]],sk[2]);
  q.fo([[24,55],[30,58],[37,57],[44,52],[48,54],[46,60],[37,64],[27,62]],wh,{r:3}); q.ln([[27,58],[35,61],[45,56]],wh[2]); q.fo([[30,62],[37,62],[41,69],[36,74],[31,71],[26,74],[25,68]],wh,{r:4}); q.ln([[32,64],[30,71]],wh[1]);q.ln([[36,64],[38,71]],wh[2]);
  q.fo([[6,74,1],[14,59],[23,55],[22,63],[28,74,1]],co,{r:4,amp:3,max:4}); q.fo([[37,74,1],[46,63],[48,53],[55,58],[60,74,1]],co,{r:4,b:2.4,amp:3}); q.ln([[15,65],[21,65],[19,61]],co[0]); q.ln([[54,64],[48,65],[50,61]],co[0]);
  q.T(0,0,h==='happy'?0.03:h==='sad'?-0.04:0);
  q.fl([[42,30],[47,28],[50,31],[48,37],[45,41],[42,40]],sk[4],sk[0]); q.ln([[45,32],[48,31],[47,35],[45,37]],sk[2]); q.d(46,33,sk[1]);
  var f=q.fl([[21,16],[18,25],[19,30],[18,35],[19,40],[22,45.6],[26,50],[31,50.4],[37,47.6],[42,43],[44,37],[45,20],[33,11]],sk[4],sk[0]);
  q.in(f,[[17,30],[22,30],[23,37],[23,42],[27,52],[22,51],[16,42]],sk[3]); q.in(f,[[45,34],[42,42],[36,48],[30,51],[34,54],[46,48],[48,34]],sk[2]); q.in(f,[[42,32],[41,40],[36,46],[40,46],[46,38]],sk[3]);
  q.over(f,sk,5,function(){
    q.L([[41,28],[44,22],[43,16]],[3,5,5],hr,{b:-1}); q.L([[44,14],[49,20],[49,27],[46,33]],[5,6,1.6],hr,{hl:[.1,.4],b:-.4});
    q.L([[41,11],[33,11],[25,14],[20,20],[15,20]],[6,7,1.5],hr,{hl:[.25,.55]}); q.L([[40,13],[34,14],[29,18],[25,22]],[5,5.4,1],hr,{hl:[.25,.55],s:1}); q.L([[42,9],[33,7],[24,9],[17,14],[12,13]],[5,7,1.4],hr,{hl:[.3,.6],s:2}); q.L([[41,7],[33,4],[25,4],[19,8]],[4,5,1],hr,{hl:[.3,.65],s:3}); q.L([[38,6],[45,5],[50,11],[54,12]],[4,6,1.2],hr,{hl:[.2,.5],s:4,b:-.3}); q.L([[42,10],[48,14],[52,22],[51,29]],[5,6,1.4],hr,{hl:[.15,.45],s:5,b:-.3}); q.L([[41,16],[41,21],[43,25]],[4,4,1],hr,{s:6});
  },function(){
    q.bl(f,sk,[[32,34],[39,33.4],[41,35],[37,37.6],[33,37]],h==='happy'?.18+.16:.18); q.bl(f,sk,[[17,34],[21,34.6],[21.4,37],[18,37]],.18); q.a(22,29,['...3..','...3..','..33..','..34..','..34..','.355..','.355..','1235..','.112..'],sk); q.ey(h==='happy'?'grin':'man',30,17,h==='happy'?28:27,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[1]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[25,26+u],[21,24+u],[17,25+u]],[2,2,1],hr[1]); q.br([[29,26+u],[35,23.6+u],[41,25+u]],[2,3,1],hr[1]); }
    
    if(h==='happy')q.a(21,40,['d........d','.dDDDDDDd.','.dTttttd..','..dmmmmd..','..dggd....','...SSS....'],M); else if(h==='sad')q.a(22,42,['..DDDD..','.dddddd.','d..uu..D','..SSSS..'],M); else q.a(22,42,['.......d','dddddddd','..uuu...','..SSS...'],M);
    /* spectacles */
    var o={o:gd[2],b:gd[4],B:gd[5]}; q.a(16,27,['...bbbb..','.........','b.......b','b.......b','o.......o','o.......o','.o.....o.','..ooooo..'],o); q.a(29,27,['...bbBBb...','...........','b.........b','b.........b','o.........o','o.........o','.o.......o.','..ooooooo..'],o); q.ln([[24,30],[26,29.2],[28,30]],gd[4]); q.ln([[39,30],[43,31]],gd[3]);
  });
};
/* ===== Ella Hope, schoolmistress ===== */
PT2.ella=function(p,q,h){ var sk=ptC('#6e1438','#b83450','#ee7e62','#ffb088','#ffdcb4','#fff2dc'),hr=ptC('#74123e','#b8343c','#ea8428','#ffc030','#ffe95a','#fffcd8'),dr=ptC('#2a1450','#4c2a80','#7450b4','#9c7cd8','#c8b0f4','#ece0ff'),wh=ptC('#4a2a6a','#8a78b8','#c8c4e8','#f2eefa','#ffffff','#ffffff'),bk=ptC('#3a0820','#7a1028','#b42434','#d84840','#ff8860','#ffc8a0'),E=ptEye('#44102c',['#0a1450','#1838a0','#2c78e4','#90dcff'],sk),M=ptMo(sk,'#c42848','#f2646a','#ffb0a4');
  q.T(0,0,h==='sad'?0.05:0);
  q.fl([[38,20],[46,24],[47,38],[42,46],[36,40]],hr[1]);
  q.T(0,0,0);
  q.fo([[8,74,1],[11,66],[20,60],[29,57],[41,57],[49,60],[56,66],[58,74,1]],dr,{r:6,amp:3});
  q.fl([[29,42,1],[41,40,1],[42,58,1],[29,58,1]],sk[4],sk[0]); q.fl([[29,44,1],[42,38,1],[42,51],[36,55],[30,53]],sk[2]); q.fl([[29,45,1],[42,39,1],[42,46],[34,51]],sk[1]);
  q.fo([[27,54],[32,56],[37,56],[42,53],[45,57],[40,62],[31,62],[26,58]],dr,{r:3}); q.fo([[26,53],[29,54.6],[34,56],[39,55],[43,51.6],[44,54.6],[38,58],[31,58],[26,56]],wh,{r:2}); q.d(30,56,wh[2]);q.d(34,57,wh[2]);q.d(38,56,wh[2]);q.d(42,54,wh[2]);
  q.fo([[21,59],[28,61],[34,64],[32,70],[22,66]],wh,{r:3}); q.fo([[47,58],[40,61],[34,64],[36,70],[46,65]],wh,{r:3,b:2.5}); q.fo(q.el(34,63,3.2,3.8),RP.brass,{r:2,ol:'#4a2010'}); q.fl(q.el(34,63,2,2.6),'#b03c68'); q.fl([[33,61,1],[35,61,1],[35,65,1],[33,65,1]],'#fff0ea');
  q.ln([[16,65],[19,72]],1);q.ln([[52,65],[50,72]],1);
  q.T(0,0,h==='sad'?0.05:h==='happy'?-0.03:0);
  q.fl([[42,29],[46,27],[48,30],[46,36],[43,39],[41,37]],sk[4],sk[0]); q.ln([[44,31],[46,30],[45,34]],sk[2]); q.d(44,40,RP.gold[4]);q.d(44,41,RP.gold[3]);
  var f=q.fl([[22,17],[19,26],[20,30],[19,34],[21,40],[25,45.6],[29,49],[32,49],[38,45.6],[42,40],[44,34],[44,18],[33,11]],sk[4],sk[0]);
  q.in(f,[[17,29],[22,30],[23,36],[24,42],[28,50],[24,50],[17,41]],sk[3]); q.in(f,[[44,31],[42,39],[37,46],[32,50],[37,52],[47,46],[48,32]],sk[3]); q.in(f,[[46,34],[43,42],[37,47.4],[38,52],[48,45]],sk[2]);
  q.over(f,sk,4,function(){
    /* bun */
    q.L([[40,16],[48,15],[51,9],[46,5]],[5,5,2],hr,{hl:[.2,.5],b:-.4,s:1}); q.L([[38,12],[39,5],[45,4],[49,8]],[4,5,3],hr,{hl:[.2,.6],s:2}); q.L([[40,13],[43,8],[47,9],[47,12]],[4,5,2],hr,{hl:[.1,.5],s:3});
    q.L([[45,22],[47,31],[45,39]],[4,4,1.4],hr,{b:-1}); 
    q.L([[27,11],[34,14],[41,21],[45,29]],[4,8,4],hr,{hl:[.15,.5]}); q.L([[27,8],[36,9],[44,15],[47,25]],[4,8,4],hr,{hl:[.2,.5],s:4}); q.L([[27,6],[34,5],[42,9],[47,17]],[3,5,3],hr,{hl:[.2,.55],s:5});
    q.L([[28,10],[23,13],[20,20],[17,26]],[4,6,2],hr,{hl:[.2,.5],s:6}); q.L([[28,7],[21,9],[17,16],[16,24]],[3,6,2],hr,{hl:[.2,.5],s:7});
    q.L([[18,24],[16,31],[18,38],[15,42]],[2.4,2.4,1],hr,{hl:[.2,.6]}); q.L([[43,33],[46,40],[43,46],[45,49]],[2.4,2.4,1],hr,{hl:[.2,.6]}); q.L([[45,13],[51,14],[53,18]],[2,2,1],hr); q.L([[30,9],[27,13],[28,17]],[2,2,1],hr);
  },function(){
    q.bl(f,sk,[[32,34],[39,33.4],[41,35],[37,37.6],[33,37]],h==='happy'?.26+.16:.26); q.bl(f,sk,[[17,34],[21,34.6],[21.4,37],[18,37]],.26); q.a(24,31,['..3.','..3.','..3.','.35.','.255','1255','.11.'],sk); q.ey(h==='happy'?'grin':'lady',30,17,h==='happy'?27:25,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[1]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[26,24+u],[22,22.4+u],[18,24+u]],[1,1,1],hr[1]); q.br([[31,24+u],[36,22+u],[42,24+u]],[1,2,1],hr[1]); }
    
    if(h==='happy')q.a(23,40,['d.......d','.duuuuud.','.dtttttd.','..uTttu..','...lhl...','...SSS...'],M); else if(h==='sad')q.a(25,41,['..uuu..','.ddddd.','d.lhl.d','..SSS..'],M); else q.a(25,41,['..u.u..d','.uuuuud.','dddddd..','.llhl...','..SSS...'],M);
    
  });
  /* a book against the shoulder */
  q.T(0,0,0); q.fo([[40,63,1],[57,59,1],[61,75,1],[44,75,1]],bk,{r:3,max:3,b:2.6}); q.ln([[43,63],[47,75]],bk[1]); q.ln([[41,62],[56,58.4]],wh[4]);q.ln([[41,61],[56,57.4]],bk[0]); q.ln([[48,66],[55,64]],RP.gold[4]);q.ln([[49,69],[56,67]],RP.gold[3]);
  q.fo([[43,70],[50,67],[55,69],[55,75],[43,75]],sk,{r:4,amp:1.6,b:3.6}); q.ln([[46,71],[53,70]],sk[1]);
};
/* ===== Henry Hartley, looking for work ===== */
PT2.henry=function(p,q,h){ var sk=ptC('#5c1028','#a83834','#dc7440','#f69c62','#ffc68c','#ffe6b8'),hr=ptC('#5a1a1c','#94441c','#cc8420','#f0b830','#ffe068','#fff8c4'),ca=ptC('#1c1a38','#34385c','#545e84','#7c8aa8','#aebcc8','#e4ecdc'),co=ptC('#1c2014','#3c4420','#646c28','#90983c','#bcc05c','#e8e498'),sc=ptC('#4a0820','#8c1028','#cc2c28','#f45434','#ff9054','#ffcc90'),sh=ptC('#4a3050','#94809c','#ccbcb8','#f0e6cc','#fff8e4','#ffffff'),E=ptEye('#34100c',['#081c50','#1448a0','#2c88e0','#98e0ff'],sk),M=ptMo(sk,'#bc4440','#f07c58','#ffb890');
  q.X(true);
  q.fo([[3,74,1],[7,66],[15,60],[26,57],[42,57],[52,60],[59,66],[63,74,1]],co,{r:7,amp:3});
  q.fl([[29,42,1],[42,38,1],[43,60,1],[28,60,1]],sk[3],sk[0]); q.fl([[29,44,1],[42,38,1],[42,50],[34,56]],sk[1]);
  q.fo([[24,62,1],[44,62,1],[40,74,1],[28,74,1]],sh,{r:3});
  q.fo([[23,56],[31,60],[43,54],[48,58],[43,65],[32,67],[23,63]],sc,{r:4,amp:3}); q.ln([[25,59],[33,63],[45,58]],1); q.fo([[29,63],[36,63],[40,75,1],[29,75,1]],sc,{r:3,amp:3}); q.ln([[33,66],[34,73]],1);
  q.fo([[7,74,1],[16,60],[23,61],[27,74,1]],co,{r:4,amp:3}); q.fo([[41,74,1],[46,64],[50,59],[58,74,1]],co,{r:4,b:2.4,amp:3}); q.fo([[49,66,1],[56,65,1],[57,71,1],[50,72,1]],ptC('#143020','#1c5434','#2c8048','#50ac58','#90d470','#d0f090'),{r:2}); [[50,65],[53,65],[56,64],[58,68],[48,69],[53,72]].forEach(function(c){q.d(c[0],c[1],'#ffeeb0');});
  q.T(0,0,h==='happy'?0.06:h==='sad'?-0.03:0.02);
  q.fl([[42,29],[48,25],[52,28],[50,35],[45,40],[42,39]],sk[4],sk[0]); q.ln([[45,32],[49,29],[49,33],[46,36]],sk[2]); q.d(47,32,sk[1]);q.d(46,33,sk[1]);
  q.L([[40,20],[43,28],[42,36]],[6,5,2],hr,{b:-.6});
  var f=q.fl([[21,16],[18,25],[19,30],[17,35],[18,40],[22,46],[26,50.4],[31,50.4],[37,47],[42,41],[43,36],[44,18],[33,11]],sk[4],sk[0]);
  q.in(f,[[16,30],[22,30],[23,37],[23,43],[27,52],[22,51],[15,42]],sk[3]); q.in(f,[[45,34],[41,42],[35,48],[29,51],[33,54],[46,48],[48,34]],sk[3]); q.in(f,[[45,38],[41,43.6],[36,49],[37,53],[47,48]],sk[2]);
  /* a few days without a razor */
  p.fn(14,42,36,11,function(i,j){ return f[j*64+i]&&(i+j)%2===0&&(i-34)*(i-34)/160+(j-36)*(j-36)/110>1?({})[1]||PTDN[p.hex(i,j)]:null; });
  q.over(f,sk,4,function(){
    q.L([[23,17],[20,20],[15,24]],[4,4,1],hr,{hl:[.1,.6]}); q.L([[28,16],[25,20],[21,25]],[5,5,1],hr,{hl:[.1,.6],s:1}); q.L([[34,16],[31,20],[28,24]],[5,5,1],hr,{hl:[.1,.6],s:2}); q.L([[38,16],[37,20],[40,24]],[4,4,1],hr,{hl:[.1,.6],s:3}); q.L([[42,15],[42,22],[43,29]],[4,5,1.4],hr,{hl:[.2,.6],s:4}); q.L([[45,18],[48,21],[52,22]],[4,4,1],hr,{s:5});
    q.fo([[15,15],[17,7],[27,2],[40,2],[51,7],[54,14],[50,19],[40,17],[28,16]],ca,{r:7,amp:3}); q.ln([[34,3],[31,9],[32,15]],ca[1]); q.ln([[34,3],[43,8],[47,16]],ca[1]); q.ln([[34,3],[24,6],[20,13]],ca[1]); q.fo(q.el(34,3,2.4,1.4),ca,{r:2});
    q.fo([[9,20],[13,15],[22,13],[34,14],[41,17],[36,20],[26,18.6],[17,20],[11,23]],ca,{r:3,b:2.6,amp:3}); q.ln([[13,16],[22,14],[33,15]],ca[5]);
  },function(){
    q.bl(f,sk,[[32,34],[39,33.4],[41,35],[37,37.6],[33,37]],h==='happy'?.24+.16:.24); q.bl(f,sk,[[17,34],[21,34.6],[21.4,37],[18,37]],.24); q.a(22,30,['...3..','...3..','..33..','..34..','..45..','.355..','2555..','12552.','.112..'],sk); q.ey(h==='happy'?'joy':'man',30,17,h==='happy'?27:26,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[1]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[1]); } else if(h==='happy'){ q.br([[25,24],[22,22],[18,24]],[2,2,1],hr[1]); q.br([[30,24],[35,21.6],[41,24]],[2,2,1],hr[1]); } else { q.br([[25,25],[21,24],[17,25.4]],[2,2,1],hr[1]); q.br([[30,24],[35,21.6],[41,23]],[2,2,1],hr[1]); }
    
    [[20,34],[21,36],[31,35],[33,34],[34,36],[36,35]].forEach(function(c){q.d(c[0],c[1],sk[2]);});
    if(h==='happy')q.a(20,39.6,['d..........d','.dDDDDDDDDd.','.dtttTttttd.','..dttTtttd..','..dmmmmmd...','...dggd.....','....SSS.....'],M); else if(h==='sad')q.a(22,42,['..ddddd..','.d.uuu.d.','d..SSS..d'],M); else q.a(22,40,['.........d','........dD','ddddddddd.','.dtttDD...','..uuu.....','..SSS.....'],M);
    if(h==='happy')q.ln([[34,38],[36,41]],sk[2]);
  });
};
/* ===== Richard Graves, mill owner: chin up, lids down ===== */
PT2.richard=function(p,q,h){ var sk=ptC('#3a0c34','#7e2c5c','#bc6484','#e49c98','#f8d0b8','#fff0e0'),hr=ptC('#14040e','#2a0a1a','#421220','#5e1e26','#8a3c30','#c87c50'),ha=ptC('#08061a','#100e26','#1a1a38','#282e52','#46568a','#94b8dc'),co=ptC('#08061a','#101028','#1a1c3e','#283058','#40528a','#7c9cc8'),ve=ptC('#2a041c','#540c2a','#84142e','#ac2438','#d84c48','#ffa078'),wh=ptC('#2c2460','#6c6cb0','#b0b8e4','#eceefa','#ffffff','#ffffff'),E=ptEye('#1c0618',['#0a1c38','#1c5074','#48a0b8','#b8f0f0'],sk),M=ptMo(sk,'#a03c54','#d87478','#f0a8a0');
  q.fo([[0,74,1],[3,65],[12,59],[25,56],[43,56],[54,59],[62,65],[64,74,1]],co,{r:7,amp:3}); q.fo([[22,62,1],[44,62,1],[39,74,1],[27,74,1]],ve,{r:4,amp:3});
  q.fl([[28,42,1],[42,38,1],[43,58,1],[27,58,1]],sk[3],sk[0]); q.fl([[28,44,1],[42,38,1],[42,54],[34,58]],sk[1]);
  q.fo([[24,49,1],[29,54],[33,60,1],[25,61,1]],wh,{r:3}); q.fo([[46,46,1],[39,53],[33,60,1],[45,61,1]],wh,{r:3,b:2.5});
  q.fo([[24,57],[33,61],[45,56],[45,61],[38,64],[41,71],[34,75],[27,71],[30,64],[24,61]],ve,{r:3,amp:3}); q.ln([[31,65],[30,71]],1);q.ln([[36,65],[37,71]],1); q.fo([[30,60],[37,60],[37,64],[31,64]],ve,{r:2}); q.fo(q.el(34,68,1.8,1.8),RP.gold,{r:2,ol:'#4a1a10'}); q.d(33,67,'#fffbe0');
  q.fo([[4,74,1],[12,58],[19,49,1],[24,53],[24,63],[30,74,1]],co,{r:4,amp:3}); q.fo([[37,74,1],[44,63],[43,52],[49,47,1],[55,58],[61,74,1]],co,{r:4,b:2.3,amp:3}); q.ln([[13,62],[20,65],[20,60]],co[0]); q.ln([[55,61],[47,65],[48,59]],co[0]); q.ln([[20,52],[21,61],[27,72]],co[5]);
  q.T(0,h==='sad'?1:0,h==='sad'?0:-0.06);
  q.fl([[42,29],[46,27],[48,31],[46,37],[43,40],[41,37]],sk[3],sk[0]); q.ln([[44,31],[46,31],[45,35]],sk[1]);
  var f=q.fl([[21,18],[18,26],[19,30],[18,35],[20,40],[22,46],[25,51.6],[29,52.4],[34,48.8],[41,42],[43,36],[44,20],[33,12]],sk[4],sk[0]);
  q.in(f,[[17,29],[22,30],[23,36],[22,42],[26,54],[21,52],[17,41]],sk[3]);
  /* hollow cheek under a hard cheekbone */
  q.in(f,[[45,32],[41,36],[34,39],[31,42],[32,47],[29,52],[36,54],[47,44]],sk[3]); q.in(f,[[46,34],[41,38],[36,41],[35,45],[32,51],[36,53],[47,46]],sk[2]); q.ln([[33,36],[37,35.4]],sk[5]);
  q.over(f,sk,5,function(){
    q.L([[42,18],[46,24],[45,32],[41,39]],[6,6,1.4],hr,{hl:[.2,.5]}); q.L([[40,19],[42,24],[42,30]],[4,3.4,1],hr,{hl:[.2,.6],s:2}); q.L([[45,18],[50,24],[49,31],[51,34]],[4,5,1],hr,{b:-1,s:3}); q.L([[23,18],[20,22],[19,28]],[4,3,1],hr,{hl:[.1,.6]});
    q.fo([[17,20,1],[15,6],[15,-8,1],[50,-8,1],[50,4],[47,19,1]],ha,{r:9,amp:3,top:1}); q.ln([[21,-2],[20,11]],ha[5]);q.ln([[22,-2],[21,12]],ha[4]);q.ln([[25,-2],[24,12]],ha[4]); 
    q.fo([[16.5,12,1],[32,14.6],[48,11,1],[47,18,1],[32,21],[17,19,1]],ve,{r:3,amp:3,b:2.7}); q.fo([[8,17],[18,18],[32,20],[45,18],[55,14],[58,18],[48,22],[33,24],[17,23],[8,21]],ha,{r:3,amp:3,b:2.6}); q.ln([[11,18],[21,19.6],[32,21],[45,19]],ha[5]);
  },function(){
    q.a(20,28,['....3..','....33.','....34.','...344.','...345.','..3455.','..3455.','.34555.','.345542','1244432','122222.','.111...'],sk); q.ey(h==='happy'?'slit':'tired',29,16,h==='happy'?28:25,h==='sad'?[-1,0]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,23],[21,24.6],[17,27]],[2,2,1],hr[0]); q.br([[30,23],[35,24.4],[41,27.4]],[2,2,1],hr[0]); } else { q.br([[26,28],[22,25.4],[17,24]],[2,2,1],hr[0]); q.br([[29,28],[35,h==='happy'?23.4:24.6],[42,h==='happy'?23:23.6]],[2,2,1],hr[0]); }
    
    /* thin waxed moustache */
    if(h==='happy'){ q.br([[27,43.4],[24,44],[21.4,42]],[2,1,1],hr[0]); q.br([[28,43.4],[32,44],[36,41.6]],[2,2,1],hr[0]); q.a(23,45,['......dd','.dttttd.','.dTtdd..','..uu....','..SS....'],M); }
    else { q.br([[27,43.4],[24,44],[21.4,45.6]],[2,1,1],hr[0]); q.br([[28,43.4],[31,44],[35,45.6]],[2,2,1],hr[0]); if(h==='sad')q.a(23,46,['.ddddd..','d.uuu.d.','..SSS...'],M); else q.a(23,46,['..ddddd.','dd.uuu..','..SSS...'],M); }
    q.d(27,51,sk[2]);q.d(27,52,sk[2]);
  });
};
/* ===== Old Charles by the cafe ===== */
/* ===== The merchant on the square: gold-banded topper, chestnut beard, red coat, white apron ===== */
PT2.merchant=function(p,q,h){ var sk=ptSk('red'),hr=ptC('#2c0a12','#5c1c1c','#8c3824','#b85c30','#e09048','#fcd08c'),ha=ptC('#0c0818','#1c1830','#30284c','#4c4470','#7c78a4','#ccd0f0'),gd=ptC('#54200c','#a05410','#e09c20','#fccc3c','#fff078','#fffcd0'),co=ptC('#480818','#841424','#bc2830','#e4483c','#fc8460','#ffc8a0'),ap=ptC('#54305c','#a08098','#dcc8b8','#fbf0da','#fffcf0','#ffffff'),wh=ptC('#3a2c68','#7878b8','#b8c0e8','#f4f2f4','#ffffff','#ffffff'),E=ptEye('#2c0c0c',['#280c0c','#6c3414','#b0641c','#fcc058'],sk),M=ptMo(sk,'#b02c34','#e8645c','#fca48c'),i;
  q.X(true); q.jk(co,-2,66,58,{r:8,amp:3}); q.nk(sk,28,43,58); q.fo([[23,55],[34,60],[47,53],[48,60],[35,66],[22,62]],wh,{r:3}); q.lp(co,-2,66,58,18,52); [[11,66],[57,66]].forEach(function(c){ q.fo(q.el(c[0],c[1],1.9,1.9),gd,{r:2}); });
  q.fo([[17,63,1],[34,66],[52,62,1],[53,76,1],[16,76,1]],ap,{r:4,b:2.9}); q.ln([[18,65],[34,68],[51,64]],ap[2]); q.fo([[16,56,1],[20,55,1],[22,65,1],[17.6,65,1]],ap,{r:2}); q.fo([[49,54,1],[53,55,1],[51.6,64,1],[47,65,1]],ap,{r:2,b:2.5});
  q.T(0,0,h==='happy'?0.06:h==='sad'?-0.05:0.02); q.ear(45,29,sk);
  var f=q.face([[21,17],[18,25],[18,31],[16,36],[18,44],[25,51],[36,51],[44,45],[47,35],[46,19],[33,12]],sk,{far:3,jaw:4});
  q.over(f,sk,4,function(){
    q.L([[45,18],[50,24],[47,31],[50,37]],[6,7,1.4],hr,{hl:[.2,.6],b:-.2}); q.L([[44,18],[45,25],[44.6,32]],[4,4,1.4],hr,{s:1}); q.L([[22,18],[17,21],[16,28]],[4,4,1],hr,{s:2});
    q.fo([[18,18,1],[16.6,6],[17.6,-1],[33,-3],[49,-1],[49.4,6],[47,18,1]],ha,{r:9,amp:3,top:1}); q.ln([[22,0],[21.6,10]],ha[5]);q.ln([[23,0],[22.6,10]],ha[4]);q.ln([[26,0],[25.6,10]],ha[4]);
    q.fo([[17.4,10.6,1],[33,13],[48.4,10.4,1],[47.6,16.6,1],[33,19],[17.8,17,1]],gd,{r:3,amp:2.8}); q.ln([[18,16],[33,18],[47,15.8]],gd[1]); q.fo([[7,16.4],[17,17],[33,19],[46,17],[56,14],[59,17.4],[48,21.6],[33,23],[18,22],[7,20]],ha,{r:3,amp:3,b:2.7}); q.ln([[10,17.4],[20,18.6],[33,20],[46,18]],ha[5]);
  },function(){
    q.a(20,29,['....33..','....34..','...345..','..3455..','..34553.','.345555.','35555542','25554432','12444321','.11..11.'],sk); q.bl(f,sk,[[32,34],[41,33.6],[43,37],[33,39]],.4); q.bl(f,sk,[[16,35],[21,34.6],[21,38],[17,39]],.4);
    q.ey(h==='happy'?'joy':'bold',30,17,h==='happy'?27:26,h==='sad'?[-1,1]:[0,0],E,h==='sad'); if(h!=='sad'){ q.ln([[42,31],[45,30]],sk[2]);q.ln([[42,33],[45,34]],sk[2]); }
    if(h==='sad'){ q.br([[26,22.6],[22,24],[17,26.4]],[2,3,1],hr[1]); q.br([[30,22.6],[36,24],[43,27]],[2,3,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[26,24.6+u],[21,23.4+u],[17,25+u]],[2,3,1],hr[1]); q.br([[30,24.4+u],[36,22+u],[43,24.4+u]],[2,3,1],hr[1]); }
  });
  /* round trimmed beard */
  q.fl([[17,38],[21,41.4],[29,41],[38,41],[42,37],[46,30,1],[49,35],[48,46],[42,54],[34,58],[27,57],[20,51]],hr[1],hr[0]);
  q.L([[46,31],[47,40],[43,49],[44,55]],[4,7,1.4],hr,{hl:[.1,.45],b:-.3}); q.L([[42,38],[42,46],[37,54],[38,60]],[5,7,1.4],hr,{hl:[.1,.5],s:1}); q.L([[18,40],[20,48],[26,55]],[4,6,1.4],hr,{hl:[.1,.6],s:2}); q.L([[23,46],[25,52],[31,59]],[4,6,1.4],hr,{hl:[.1,.55],s:3}); q.L([[34,47],[35,53],[32,59]],[5,7,1.4],hr,{hl:[.1,.5],s:4}); q.L([[29,48],[29,53],[33,58]],[4,4,1],hr,{hl:[.1,.6],s:5});
  if(h==='happy')q.a(21,44,['dDDDDDDDDd','dtttttttTd','.dmmmmmmd.','..dgggd...','...uuu....'],M); else q.a(23,44,h==='sad'?['.ddddd.','d.uuu.d','...l...']:['d.....d','.ddddd.','..lhl..'],M);
  var e=h==='happy'?39.6:h==='sad'?46:42; q.L([[27,40.4],[22,42],[17,e],[15,e-1.6]],[3.4,4.4,1],hr,{hl:[.05,.65],ol:hr[0]}); q.L([[27,40.4],[33,42],[39,e],[42,e-1.8]],[3.4,4.4,1],hr,{hl:[.05,.6],s:1,ol:hr[0]});
};
PT2.charles=function(p,q,h){ var sk=ptC('#5e1028','#b03838','#e4704c','#fa9e70','#ffca98','#ffeccc'),hr=ptC('#38306c','#6c6cac','#a4a8d4','#dce0f4','#ffffff','#ffffff'),co=ptC('#2a141c','#4c2a28','#744430','#a0683c','#cc9850','#f0cc84'),ve=ptC('#1c2c24','#34502c','#547838','#80a048','#b4c868','#e4ec9c'),wh=ptC('#4a3050','#94809c','#ccbcb8','#f0e6cc','#fff8e4','#ffffff'),pi=ptC('#380a14','#6c1c18','#a83c1c','#dc6c28','#ffa848','#ffe08c'),E=ptEye('#4a1828',['#0c2458','#2460b0','#4ca4ec','#b8f0ff'],sk),M=ptMo(sk,'#b83c40','#e8685c','#ffa890');
  q.X(true);
  q.fo([[2,74,1],[5,66],[13,60],[25,57],[44,57],[54,60],[61,66],[64,74,1]],co,{r:7,amp:3}); q.fo([[8,74,1],[16,60],[22,63],[27,74,1]],co,{r:4,amp:3}); q.fo([[44,74,1],[49,63],[51,59],[59,74,1]],co,{r:4,b:2.4,amp:3});
  q.T(0,h==='sad'?2:1,h==='happy'?0.04:h==='sad'?-0.05:0);
  q.L([[43,22],[51,26],[52,35],[48,43]],[6,9,5],hr,{hl:[.1,.5]}); q.L([[45,20],[54,23],[57,31],[55,36]],[4,5,1.2],hr,{hl:[.1,.5],s:2}); q.L([[48,34],[55,38],[53,45],[57,49]],[5,6,1.2],hr,{hl:[.1,.4],s:3});
  q.fl([[43,29],[48,27],[51,31],[49,38],[45,42],[43,39]],sk[4],sk[0]); q.ln([[45,32],[48,31],[48,35],[46,38]],sk[2]); q.d(46,33,sk[1]);
  var f=q.fl([[20,20],[23,11],[31,7],[39,9],[44,17],[45,30],[44,42],[38,50],[26,51],[20,43],[18,35],[19,30],[18,26]],sk[4],sk[0]);
  q.in(f,[[17,24],[22,28],[23,36],[23,50],[16,46]],sk[3]); q.in(f,[[42,8],[41,18],[43,28],[41,38],[47,44],[49,20]],sk[3]); q.fl([[25,12],[29,10],[33,11],[31,14],[26,15]],sk[5]); q.d(24,17,sk[5]);
  q.ln([[23,20],[29,19],[38,20.6]],sk[3]);q.ln([[24,22.6],[30,21.8],[39,23.4]],sk[2]);
  q.in(f,[[17,27],[44,26],[46,31],[36,31],[29,29],[17,31]],sk[2]);
  q.a(19,30,['....33...','....34...','...345...','...3452..','..34552..','..345532.','.34555532','.35555542','.34555432','..2333321','..1211121'],sk); q.ey(h==='happy'?'joy':'old',30,16,h==='happy'?28:27,h==='sad'?[1,0]:[0,0],E,h==='sad');
  q.ln([[40,31],[43,30]],sk[1]);q.ln([[40,33],[44,34]],sk[1]);q.ln([[32,36],[36,37],[40,35]],sk[2]);
  q.in(f,q.el(37,38,4,2),sk[3]); q.in(f,q.el(37,38.4,2.6,1.2),'#ff8468'); q.d(20,37,'#ff8468');q.d(21,37,'#ff8468');q.d(20,38,'#ff8468');
  /* beard */
  q.fl([[19,37],[22,42],[28,41],[35,41],[41,40],[45,32],[49,36],[50,48],[46,60],[37,69],[29,72],[20,62],[16,50],[16,42]],hr[2],hr[0]);
  q.L([[47,32],[49,42],[48,52],[51,58]],[4,7,1.4],hr,{hl:[.1,.4],b:-.4}); q.L([[44,38],[46,50],[44,60],[47,66]],[4,7,1.2],hr,{hl:[.1,.45],s:1}); q.L([[20,39],[16,47],[18,56],[14,62]],[4,7,1.2],hr,{hl:[.15,.6],s:2}); q.L([[22,44],[20,54],[24,63],[21,69]],[5,7,1.2],hr,{hl:[.15,.55],s:3}); q.L([[40,46],[41,57],[37,66],[39,72]],[6,8,1.2],hr,{hl:[.15,.5],s:4}); q.L([[33,49],[35,60],[31,69],[33,76]],[6,8,1.4],hr,{hl:[.15,.5],s:5}); q.L([[27,48],[26,58],[29,67],[25,73]],[6,7,1.2],hr,{hl:[.15,.55],s:6});
   q.d(21,38,'#ff8c6c');q.d(22,38,'#ff8c6c');
  /* moustache, brows */
  if(h==='happy')q.a(22,46,['dDDDDDDDd','dtttttttd','.dTtttTd.','..dmgmd..','...ddd...'],M); else if(h==='sad')q.a(24,46,['.ddddd.','d.uuu.d','.......'],M); else q.a(23,47,['dddddddd','.uuuuu..','..SSS...'],M);
  var mu=h==='happy'?43:h==='sad'?49:46; q.L([[27,43],[23,44],[18,mu+.6],[15,mu-1]],[4,5,1],hr,{hl:[.05,.6],ol:hr[0]}); q.L([[27,43],[33,44],[41,mu+.6],[45,mu-2]],[4,5,1],hr,{hl:[.05,.6],s:1,ol:hr[0]});
  if(h==='sad'){ q.L([[26,24],[21,25.4],[16,29]],[4,4,1],hr,{hl:[0,.7],ol:hr[1]}); q.L([[30,24],[36,25],[42,30]],[4,4,1],hr,{hl:[0,.7],ol:hr[1]}); } else { var u=h==='happy'?-2:0; q.L([[26,28+u],[21,25.6+u],[15,26+u]],[3.4,4,1],hr,{hl:[0,.8],ol:hr[1]}); q.L([[30,28+u],[36,25+u],[44,27+u]],[3.4,4.4,1],hr,{hl:[0,.7],ol:hr[1]}); }
  q.L([[44,16],[48,19],[50,25]],[2,4,2],hr,{hl:[.2,.7]}); q.L([[21,17],[17,20],[16,25],[13,27]],[2,4,1],hr,{hl:[.2,.7],s:2});
  /* pipe: held in the teeth, lowered when he grieves */
  if(h!=='sad'){ q.ln([[23,49],[17,52],[11,52]],pi[0]);q.ln([[23,47],[17,50],[11,50]],pi[0]);q.ln([[23,48],[17,51],[11,51]],pi[4]); q.fo([[5,45,1],[13,45,1],[13,52],[9,56],[5,52]],pi,{r:3,amp:3}); q.ln([[5,45],[12,45]],pi[0]); q.d(7,45,'#ffd84c');q.d(9,45,'#ff8c2c');q.d(10,45,'#ffd84c'); [[9,42],[8,41],[8,40],[9,39],[10,38],[10,37],[9,36],[8,35]].forEach(function(c,i){ q.d(c[0],c[1],i%3?'#c8d4ec':'#8c9cc8'); }); }
};
/* ===== John Banks, carpenter: square and quiet, pencil behind the ear ===== */
PT2.john=function(p,q,h){ var sk=ptSk('tan'),hr=ptC('#30080e','#5c1c14','#8c3a1a','#bc6426','#e89a44','#fcd488'),co=ptC('#2c1018','#5c2820','#8c4826','#b8703a','#dc9c5c','#f8d090'),sh=ptC('#4a3050','#94809c','#d0c0b4','#f2e8d0','#fffaea','#ffffff'),ve=ptC('#1c2418','#344024','#546430','#7c8c3c','#a8b854','#dce490'),E=ptEye('#2c0c0c',['#0c2c10','#1c6c24','#3cb034','#b8f860'],sk),M=ptMo(sk,'#b84440','#ec7c5c','#ffb890');
  var le=ptC('#3c1418','#7c3c1c','#b0682c','#d8944c','#f4bc74','#ffe4b0'),gn=ptC('#0c2c24','#1c5438','#3c8448','#64b058','#9cd878','#dcf8b4');
  q.jk(sh,-1,65,59,{r:8,amp:3}); q.ln([[4,66],[9,73]],sh[2]);q.ln([[60,65],[56,73]],sh[2]); q.nk(sk,28,43,58);
  q.fo([[12,74,1],[14,59],[21,55],[27,62],[34,70],[42,62],[48,54],[53,59],[54,74,1]],co,{r:4,amp:3}); q.fo([[22,55],[27,59],[34,66],[42,59],[46,53],[49,57],[42,66],[34,71],[26,66],[20,59]],sh,{r:3});
  q.fo([[25,54],[34,59],[44,52],[47,56],[40,62],[30,62],[23,58]],gn,{r:3,amp:3}); q.fo([[31,60],[36,60],[41,69],[36,70],[33,65],[29,70],[26,68]],gn,{r:3,amp:3}); q.fo([[31,58],[36,58],[36,62],[31,62]],gn,{r:2});
  q.fo([[15,60,1],[19,59,1],[24,70,1],[45,70,1],[48,58,1],[52,59,1],[52,75,1],[16,75,1]],le,{r:3,amp:3}); for(var i=22;i<48;i+=3)q.d(i,72,le[1]);
  q.T(0,0,h==='happy'?0.04:h==='sad'?-0.05:0); q.ear(45,29,sk);
  var f=q.face([[20,18],[17,26],[18,31],[17,36],[18,43],[21,49],[27,51],[33,51],[40,48],[45,42],[46,20],[33,11]],sk);
  p.fn(10,42,46,12,function(x,y){ return f[y*64+x]&&(x+y)%2&&(y>46||x<20||x>41)?PTDN[p.hex(x,y)]:null; });
  q.over(f,sk,4,function(){
    q.L([[43,20],[46,26],[46,34]],[5,5,1.6],hr,{b:-.6}); q.L([[44,14],[49,20],[49,28]],[5,6,1.4],hr,{hl:[.1,.4],b:-.5});
    q.L([[43,11],[35,14],[27,19],[21,18]],[6,7,1.4],hr,{hl:[.3,.6]}); q.L([[42,8],[32,8],[23,13],[16,19]],[5,8,1.4],hr,{hl:[.3,.6],s:1}); q.L([[42,6],[32,4],[23,6],[16,12]],[4,6,1.2],hr,{hl:[.3,.6],s:2}); q.L([[38,6],[45,7],[50,14],[52,19]],[4,6,1.2],hr,{hl:[.15,.45],s:3}); q.L([[43,13],[40,18],[34,22]],[4,4,1],hr,{s:4}); q.L([[24,13],[19,18],[17,25]],[4,4,1],hr,{hl:[.1,.5],s:5});
  },function(){
    q.a(21,29,['...33..','...34..','...34..','..334..','..345..','.3355..','.34555.','.245552','1244332','.12211.'],sk); q.ey(h==='happy'?'joy':'bold',31,17,h==='happy'?29:27,h==='sad'?[-1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[0]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[0]); } else { var u=h==='happy'?-1:0; q.br([[25,26+u],[21,25+u],[17,25.6+u]],[2,2,2],hr[0]); q.br([[31,26+u],[36,24.6+u],[42,26+u]],[2,3,2],hr[0]); }
    
    if(h==='happy')q.a(21,41,['d.........d','.dDDDDDDDd.','.dtttttTtd.','..dttttd...','...dddd....','...SSSS....'],M); else if(h==='sad')q.a(22,43,['..ddddd..','.d.uuu.d.','..SSSS...'],M); else q.a(21,43,['.DDDDDDD.','ddddddddd','..uuuu...','..SSSS...'],M);
  });
  /* pencil */
  q.ln([[40,24],[57,28]],INK);q.ln([[40,27],[57,31]],INK); q.ln([[40,25],[56,29]],'#ffe05c');q.ln([[40,26],[56,30]],'#e89a1c'); q.d(38,25,INK);q.d(39,25,'#5a4a5a');q.d(40,25,'#ffe8b8');q.d(40,26,'#e8c088');q.d(57,30,'#a85c18');q.d(57,29,'#e8c088');
};
/* ===== Sarah Banks: a heavy plait, eyes that miss nothing ===== */
PT2.sarah=function(p,q,h){ var sk=ptSk('peach'),hr=ptC('#28061a','#501028','#7c2a28','#aa4e30','#d8884c','#fccc8c'),dr=ptC('#06241c','#0c4434','#187048','#30a05c','#74cc7c','#c8f4b0'),wh=ptC('#4a2a6a','#8a78b8','#c8c0dc','#f2ecf0','#ffffff','#ffffff'),E=ptEye('#2c0818',['#0c1c4c','#1c4c94','#3c8cd0','#a0e4fc'],sk),M=ptMo(sk,'#c4283c','#f0605a','#ffac9c');
  q.X(true); q.T(0,0,h==='sad'?-0.05:0.06); q.fl([[22,14],[36,7],[48,16],[51,30],[49,44],[42,50],[30,46],[18,36]],hr[1]); q.T(0,0,0);
  q.jk(dr,7,58,61); q.nk(sk,29,42,58); q.fl([[27,57],[34,68],[43,57],[43,54],[28,54]],sk[4]); q.fl([[29,55],[42,54],[40,59],[34,61]],sk[2]);
  q.fo([[27,53],[30,60],[35,68],[36,72,1],[27,69],[18,62]],wh,{r:4}); q.fo([[44,52],[41,60],[35,68],[34,72,1],[43,69],[51,61]],wh,{r:4,b:2.5}); q.ln([[23,60],[29,66],[34,70]],wh[2]);q.ln([[47,60],[41,66],[36,70]],wh[2]); q.fo(q.el(35,69,2.2,2),RP.brass,{r:2,ol:'#4a2010'});
  q.T(0,0,h==='sad'?-0.05:0.06);
  var f=q.face([[21,17],[18,26],[19,30],[18,34],[20,40],[24,45.4],[28,48.6],[31,48.6],[38,44.6],[43,38.6],[44,30],[44,20],[33,12]],sk,{jaw:3});
  q.over(f,sk,4,function(){
    q.L([[31,10],[23,11],[16,17],[13,27],[15,37]],[4,6,2],hr,{hl:[.2,.5]}); q.L([[32,7],[21,7],[13,15],[11,26],[13,36]],[4,5,2],hr,{hl:[.2,.5],s:1});
    q.L([[31,10],[38,13],[44,21],[46,32],[44,42]],[4,8,5],hr,{hl:[.15,.45],s:2}); q.L([[31,7],[40,8],[48,16],[50,30],[47,44]],[4,8,5],hr,{hl:[.15,.4],s:3}); q.L([[30,12],[27,15],[23,20]],[2.4,2.6,1],hr); q.L([[45,38],[47,43],[44,48]],[3,3,1],hr);
  },function(){
    q.a(22,31,['...3..','..33..','..34..','..35..','.335..','.3555.','1255..','.11...'],sk); q.ey(h==='happy'?'joy':'lady',31,18,h==='happy'?28:27,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[1]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[1]); } else { var u=h==='happy'?0:-1; q.br([[25,24+u],[21,22.4+u],[17,24+u]],[1,2,1],hr[1]); q.br([[31,23+u],[37,20.6+u],[43,24+u]],[1,2,1],hr[1]); }
    
    if(h==='happy')q.a(22,39,['d.........d','.duuuuuuud.','.uTttttttu.','..dtttttd..','..dgggmd...','...ulu.....','...SSS.....'],M); else if(h==='sad')q.a(24,41,['..uuu..','.ddddd.','d.lhl.d','..SSS..'],M); else q.a(23,41,['d........d','.d.uuu..d.','..ddddddd.','...lhhl...','....SS....'],M);
  });
  q.T(0,0,0);
  [[49,42],[53,47],[50,51],[54,55],[51,59],[54,63]].forEach(function(c,i){ var s=i%2?1:-1; q.L([[c[0]+s*3.6,c[1]-3],[c[0]+s*1.4,c[1]+.6],[c[0]-s*3,c[1]+4]],[3,6.6,2],hr,{hl:[.15,.6],b:i%2?-.4:0,s:i,ol:hr[0]}); }); q.L([[53,67],[55,71],[52,76]],[4,6,4],hr); q.fo([[49,64],[57,64],[58,67],[50,68]],RP.red,{r:2,ol:RP.red[0]});
};
/* ===== William Cooper, clerk: narrow, starched, quill behind the ear ===== */
PT2.william=function(p,q,h){ var sk=ptSk('pale'),hr=ptC('#0a0618','#161228','#22203c','#363a5c','#5c6c94','#b0d0ec'),co=ptC('#0a1430','#14284c','#22446c','#38688c','#64a0b4','#b0dcdc'),wh=ptC('#3a2c68','#7878b8','#b8c0e8','#eef0fa','#ffffff','#ffffff'),bk=ptC('#0a0618','#181430','#262440','#3c3e62','#6474a0','#b0cce8'),ve=ptC('#402010','#7c4c18','#b07c28','#d8a83c','#f4d468','#fff4b4'),qu=ptC('#48407c','#7c80b8','#b4bce4','#e8ecfa','#ffffff','#ffffff'),E=ptEye('#14081c',['#141c34','#344868','#6888a8','#c0dcec'],sk),M=ptMo(sk,'#a84458','#dc7c78','#f4b0a8');
  q.jk(co,3,61,60,{r:6,amp:3,max:4}); q.fo([[22,62,1],[45,62,1],[39,74,1],[28,74,1]],wh,{r:4}); q.fo([[19,64,1],[27,67],[33,74,1],[17,74,1]],ve,{r:3}); q.fo([[48,63,1],[40,67],[34,74,1],[50,74,1]],ve,{r:3,b:2.4}); q.nk(sk,29,41,58);
  q.fo([[24,48,1],[29,54],[33,61,1],[25,62,1]],wh,{r:3}); q.fo([[45,46,1],[39,53],[33,61,1],[44,62,1]],wh,{r:3,b:2.5});
  q.fo([[23,58],[33,61],[45,57],[45,62],[33,65],[23,63]],bk,{r:3,amp:3}); q.fo([[33,63],[25,59],[21,66],[30,67]],bk,{r:3,amp:3}); q.fo([[34,63],[43,58],[46,66],[36,67]],bk,{r:3,amp:3,b:2.6}); q.fo([[31,61],[36,61],[36,66],[31,66]],bk,{r:2}); q.lp(co,3,61,60,21,48);
  q.T(0,0,h==='happy'?-0.02:h==='sad'?0.04:-0.03); q.ear(44,28,sk);
  var f=q.face([[22,16],[19,25],[20,30],[19,35],[20,41],[23,47],[27,51.6],[31,51.6],[36,48],[41,42],[44,35],[44,18],[33,9]],sk); q.in(f,[[43,34],[37,38],[34,45],[38,48],[45,42]],sk[3]);
  q.over(f,sk,3,function(){
    q.L([[43,18],[46,25],[44,34]],[6,6,2],hr,{b:-.4}); q.L([[43,25],[45,30],[43,36]],[3,3,1],ptC('#383454','#605c84','#9490b0','#c4c4d8','#ececf4','#ffffff'),{});
    q.L([[27,10],[34,12],[41,18],[46,26]],[3,7,3],hr,{hl:[.15,.6]}); q.L([[26,8],[36,7],[44,13],[48,23]],[3,7,3],hr,{hl:[.15,.6],s:1}); q.L([[26,6],[35,4],[44,8],[49,16]],[2,5,3],hr,{hl:[.2,.6],s:2}); q.L([[27,9],[22,12],[20,18],[18,25]],[3,5,1],hr,{hl:[.1,.6],s:3});
  },function(){
    q.a(22,28,['....3.','...33.','...34.','...34.','..345.','..345.','.3455.','.34552','124332','.1222.'],sk); q.ey(h==='happy'?'slit':'hard',31,18,h==='happy'?29:28,h==='sad'?[-1,0]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[0]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[0]); } else { var u=h==='happy'?-2:0; q.br([[26,27+u],[22,25+u],[18,25+u]],[2,1,1],hr[0]); q.br([[31,27+u],[36,24.4+u],[42,25.6+u]],[2,2,1],hr[0]); }
    
    if(h==='happy')q.a(23,43,['..dDDDDd.','..dttttd.','...dddd..','...SSS...'],M); else q.a(24,45,h==='sad'?['.ddddd.','d.uuu.d','..SSS..']:['ddddddd','..uuu..','..SSS..'],M);
    var e=h==='happy'?41:h==='sad'?45:43.6; q.br([[27,41.4],[24,41.6],[20,e]],[2,2,1],hr[0]); q.br([[28,41.4],[32,41.6],[37,e]],[2,2,1],hr[0]); q.d(25,41,hr[4]);q.d(31,41,hr[4]);
  });
  q.L([[42,34],[51,26],[57,15],[55,2]],[2,9,1],qu,{pr:[4,4,3,1,3,3,2],hl:[.2,.8],ol:qu[0]}); q.ln([[39,37],[43,33]],qu[2]); [[50,18],[52,12],[60,17]].forEach(function(c){q.d(c[0],c[1],qu[1]);q.d(c[0]+1,c[1]+1,qu[1]);});
};
/* ===== Eliza Cooper, laundress: storm of curls, kerchief, one eyebrow up ===== */
PT2.eliza=function(p,q,h){ var sk=ptSk('brown'),hr=ptC('#1c0414','#3c0c1c','#641c20','#983e22','#d07238','#f8bc6c'),dr=ptC('#101c48','#20407c','#3868a8','#5c94cc','#98c8e8','#dcf4fc'),wh=ptC('#4a3058','#8c78a0','#ccc0cc','#f4ecdc','#fffcf0','#ffffff'),kr=ptC('#4a0820','#8c1430','#cc3034','#f45c44','#ff9c6c','#ffd8a8'),E=ptEye('#1c0410',['#1c0608','#54200c','#985018','#ecb050'],sk),M=ptMo(sk,'#b42834','#e8584c','#ff9c80'),i;
  function sw(a,w,i,b){ q.L(a,w,hr,{hl:[.12,.5],s:i,b:b||0,ol:hr[0]}); }
  /* corkscrew: short bright coils stacked along a path */
  function cork(x,y,n,dx,b){ for(var k=0;k<n;k++){ var X=x+dx*k,Y=y+k*3.6,w=3.4-k*.25; q.L([[X-w,Y+1.6],[X,Y-1],[X+w,Y+.6]],[2.4,3.6,1.8],hr,{hl:[.2,.65],b:b||0,s:k,ol:hr[0],pr:[4,5,3,2]}); } }
  q.X(true); q.T(0,0,h==='happy'?0.06:0.02); q.fl([[20,12],[34,7],[48,12],[57,24],[58,38],[52,50],[42,52],[24,52],[12,46],[8,34],[11,20]],hr[1]);
  /* back of the mane */
  sw([[46,14],[56,19],[53,28],[60,34],[56,42],[61,46]],[7,8,1.4],1,-.5); sw([[48,24],[55,32],[50,40],[57,48],[53,54]],[7,8,1.4],2,-.6); sw([[44,38],[50,44],[46,50],[52,55]],[6,7,1.4],3,-.7);
  sw([[20,14],[9,18],[12,27],[4,33],[8,41],[2,44]],[7,8,1.4],4,0); sw([[17,24],[9,32],[14,39],[6,46],[10,53]],[7,8,1.4],5,0); sw([[20,38],[14,44],[19,50],[13,56]],[6,7,1.4],6,-.2);
  cork(57,24,5,.4,-.4); cork(7,24,5,-.3,.2); cork(13,40,4,-.6,0); cork(52,42,3,.5,-.4); q.T(0,0,0);
  q.jk(wh,3,61,59,{r:7}); q.nk(sk,29,43,58); q.fl([[28,56],[44,55],[46,60],[41,67],[30,67],[24,61]],sk[4],sk[0]); q.fl([[30,55],[43,54],[41,59],[34,61]],sk[2]); q.ln([[29,62],[33,64]],sk[2]);q.ln([[43,62],[39,64]],sk[2]);
  q.fo([[17,74,1],[19,60],[25,57],[29,66],[42,66],[46,56],[51,59],[53,74,1]],dr,{r:5,amp:3}); q.ln([[25,66],[35,69],[46,65]],dr[0]); for(i=28;i<46;i+=4)q.ln([[i,69],[i,73]],dr[1]); q.ln([[8,66],[13,73]],wh[2]);q.ln([[59,66],[55,73]],wh[2]);
  q.T(0,0,h==='happy'?0.06:0.02);
  var f=q.face([[20,18],[17,26],[18,30],[17,35],[19,41],[24,46.6],[28,49.4],[32,49.4],[39,46],[44,40],[45,31],[45,20],[33,12]],sk,{jaw:3});
  q.over(f,sk,4,function(){ 
    sw([[36,9],[45,11],[50,19],[47,27],[51,34],[48,41]],[7,8,1.6],7,-.2); sw([[34,9],[42,13],[46,20],[44,25]],[5,6,1.2],8); sw([[33,9],[23,11],[14,18],[13,27],[9,34],[12,40]],[7,8,1.6],9); sw([[34,10],[26,14],[18,20],[17,25]],[5,5.4,1.2],10);
    cork(23,14,2,-1.4,.2); cork(30,13,2,.6,.2); cork(38,13,2,1.2,0); sw([[33,10],[34,15],[30,19],[33,22]],[3,3.6,1],11); },function(){
    q.a(21,31,['...33..','...34..','...34..','..345..','.33553.','.345542','1244332','.12.1..'],sk); q.ey(h==='happy'?'joy':'lady',31,17,h==='happy'?28:27,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[0]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[0]); } else if(h==='happy'){ q.br([[25,24],[21,22],[17,24]],[2,2,1],hr[0]); q.br([[31,24],[37,21],[43,24]],[2,2,1],hr[0]); } else { q.br([[25,25.6],[21,24],[17,25]],[2,2,1],hr[0]); q.br([[31,24],[37,19.6],[43,22.6]],[2,2,1],hr[0]); }
    
    if(h==='happy')q.a(21,39,['d..........d','.dDDDDDDDDd.','.utttttttTu.','.udttttttdu.','..udddddu...','...ulhlu....','...SSSS.....'],M); else if(h==='sad')q.a(23,41,['..uuuu..','.uddddu.','d.lhll.d','..llll..','...SSS..'],M); else q.a(22,41,['...uu.uu..d','.uuuuuuudd.','dddddddd...','.ulhhllu...','..ullu.....','...SSS.....'],M);
  });
  sw([[45,13],[53,10],[56,15],[60,14]],[6,6,1.2],12,-.3); sw([[40,10],[46,5],[52,8],[56,6]],[6,6,1.2],13,-.2); sw([[33,10],[37,4],[43,5],[46,2]],[6,6,1.2],14); sw([[30,11],[25,4],[19,7],[15,4]],[6,7,1.2],15); sw([[24,13],[15,9],[12,15],[7,13]],[6,7,1.2],16); sw([[36,10],[31,5],[26,4]],[4,5,1.2],17,.2);
};
PT2.jane=function(p,q,h){ var sk=ptSk('warm'),hr=ptC('#4a2030','#80484a','#b07c58','#d8b074','#f0dca0','#fffae0'),sw=ptC('#1c2840','#385468','#5c8488','#88aca4','#b8d4c4','#ecf8e4'),dr=ptC('#2c141c','#542c30','#80504a','#a87864','#d0a888','#f0dcc0'),wh=ptC('#4a2a6a','#8a78b8','#c8c0dc','#f2ecf0','#ffffff','#ffffff'),E=ptEye('#3c1424',['#1c3024','#406848','#78a470','#d4f0b4'],sk),M=ptMo(sk,'#b84c5c','#e48484','#f8b8b0');
  q.T(2,3,0.05); q.L([[38,12],[41,4],[48,3],[52,9]],[5,7,3],hr,{hl:[.2,.6]}); q.L([[52,12],[47,15],[42,11],[46,6]],[5,5,2],hr,{hl:[.3,.7],s:2,b:-.4}); q.L([[50,5],[55,2],[58,6]],[2.4,2,1],hr); q.L([[45,3],[44,-1],[40,-2]],[2,2,1],hr); q.T(0,0,0);
  q.jk(dr,9,57,61); q.nk(sk,29,40,60); q.fl([[28,56],[41,56],[35,68]],sk[4]); q.fl([[29,55],[41,54],[38,60],[33,61]],sk[2]); q.fo([[26,54],[29,60],[35,68],[33,72],[23,64]],wh,{r:3}); q.fo([[43,53],[41,60],[35,68],[36,72],[46,63]],wh,{r:3,b:2.4});
  q.fo([[3,74,1],[6,66],[14,60],[25,55],[24,62],[33,74,1]],sw,{r:6,amp:3,max:4}); q.fo([[62,74,1],[59,66],[52,59],[44,54],[45,62],[35,74,1]],sw,{r:6,b:2.4,amp:3,max:4}); q.ln([[9,65],[17,68],[25,74]],sw[1]); q.ln([[17,60],[22,66],[29,73]],sw[1]); q.ln([[56,65],[49,68],[42,74]],sw[1]); q.ln([[50,60],[46,66],[39,73]],sw[0]); q.ln([[13,62],[20,67],[27,73]],sw[5]);
  q.T(0,h==='happy'?0:1,h==='happy'?0:h==='sad'?0.12:0.07);
  var f=q.face([[22,17],[19,26],[20,31],[19,35],[21,41],[25,46.6],[29,50],[32,50],[37,46.4],[41,40],[44,32],[44,20],[33,11]],sk,{jaw:3}); q.in(f,[[42,35],[37,38],[35,44],[38,46],[44,40]],sk[3]);
  q.over(f,sk,4,function(){
    q.L([[31,9],[38,12],[44,20],[46,30]],[4,7,3],hr,{hl:[.15,.5]}); q.L([[31,7],[40,8],[47,15],[49,26]],[4,7,3],hr,{hl:[.15,.5],s:1}); q.L([[31,10],[25,13],[20,20],[18,29]],[4,6,2],hr,{hl:[.2,.55],s:2}); q.L([[31,7],[23,9],[17,16],[16,26]],[4,5,2],hr,{hl:[.2,.55],s:3});
    q.L([[17,26],[15,34],[18,41],[15,49]],[2.4,2.6,1],hr,{hl:[.2,.6]}); q.L([[46,30],[49,38],[46,45],[49,52]],[2.6,3,1],hr,{hl:[.2,.6]}); q.L([[30,11],[27,17],[29,22],[26,27]],[2,2.2,1],hr,{hl:[.2,.6]}); q.L([[30,7],[27,4],[23,5]],[1.6,1.6,1],hr);
  },function(){
    q.a(23,31,['...3.','..33.','..34.','..34.','..35.','.355.','1245.','.11..'],sk); q.ey(h==='happy'?'grin':'tired',31,18,h==='happy'?29:27,h==='sad'?[-1,0]:[0,0],E,h==='sad'); if(h!=='happy'){ q.ln([[32,35],[35,36],[39,34.6]],sk[1]); q.ln([[20,35],[23,35.6]],sk[1]); }
    if(h==='happy'){ q.br([[26,24],[22,23],[19,25]],[1,1,1],hr[1]); q.br([[31,24],[36,22.6],[41,25]],[1,2,1],hr[1]); } else { q.br([[26,22.6],[22,24],[19,26]],[1,1,1],hr[1]); q.br([[31,22.6],[36,23.6],[41,26.4]],[1,2,1],hr[1]); }
    
    if(h==='happy')q.a(23,41,['d.......d','.uuuuuud.','.dtttttd.','..ulhlu..','...SSS...'],M); else if(h==='sad')q.a(24,42,['..uuu..','.ddddd.','d.lll.d','..SSS..'],M); else q.a(24,42,['..u.u...','.uuuuu..','ddddddd.','..lhl...','..SSS...'],M);
  });
};
/* ===== Anna Foster, thirteen: round cheeks, flying plaits, goose feather ===== */
PT2.anna=function(p,q,h){ var sk=ptSk('fair'),hr=ptC('#5a1424','#a83c1c','#dc7024','#f8a038','#ffcc64','#fff0b8'),dr=ptC('#5c2410','#a45414','#e09420','#ffc83c','#ffe878','#fffcc8'),wh=ptC('#4a2a6a','#8a78b8','#c8c0dc','#f2ecf0','#ffffff','#ffffff'),qu=ptC('#48407c','#7c80b8','#b4bce4','#e8ecfa','#ffffff','#ffffff'),E=ptEye('#4a1420',['#0c1c58','#1c58b4','#3c9cec','#a8f0ff'],sk),M=ptMo(sk,'#d03c48','#f47468','#ffb0a4'),u=h==='happy'?-5:h==='sad'?3:0;
  q.X(true); q.T(0,0,h==='happy'?0.08:h==='sad'?-0.06:0.03);
  function plait(L,b){ L.forEach(function(c,i){ if(!i)return; var a=L[i-1],s=i%2?1:-1; q.L([[a[0]+s*2.6,a[1]-1],[(a[0]+c[0])/2,(a[1]+c[1])/2],[c[0]-s*2.4,c[1]+2]],[2.6,6,2],hr,{hl:[.15,.6],b:b,s:i,ol:hr[0]}); }); var e=L[L.length-1],g=L[L.length-2],vx=e[0]-g[0],vy=e[1]-g[1]; q.L([e,[e[0]+vx*.8,e[1]+vy*.8],[e[0]+vx*1.8,e[1]+vy*1.7]],[3,5,1.4],hr,{b:b}); q.fo(q.el(e[0],e[1],3,2),RP.red,{r:2,ol:RP.red[0]}); }
  plait([[18,40],[14,43+u*.3],[11,46+u*.6],[8,50+u],[6,54+u*1.3]],0); plait([[47,40],[51,43+u*.3],[54,47+u*.6],[57,51+u],[59,55+u*1.3]],-.4); q.T(0,0,0);
  q.jk(dr,14,53,65,{r:5,amp:3}); q.nk(sk,30,40,63); q.fo([[29,58],[34,66],[33,72],[23,69],[22,63]],wh,{r:3}); q.fo([[41,58],[35,66],[36,72],[46,69],[47,62]],wh,{r:3,b:2.5});
  q.T(0,2,h==='happy'?0.08:h==='sad'?-0.06:0.03); q.ear(45,32,sk);
  var f=q.face([[20,18],[17,27],[17,33],[16,38],[18,44],[23,49],[29,51.4],[34,51.4],[41,48.6],[46,43],[47,34],[46,20],[33,11]],sk,{y:34,far:3,jaw:3});
  q.over(f,sk,4,function(){
    q.L([[33,8],[25,10],[18,18],[16,29]],[4,8,2],hr,{hl:[.2,.55]}); q.L([[33,12],[27,15],[22,20],[18,27]],[3,5,1],hr,{hl:[.2,.55],s:1}); q.L([[32,6],[22,7],[15,15],[14,28],[18,37]],[3,6,2],hr,{hl:[.2,.5],s:2});
    q.L([[33,8],[41,10],[47,18],[49,30]],[4,8,3],hr,{hl:[.15,.5],s:3}); q.L([[33,12],[38,15],[43,21],[47,28]],[3,5,1],hr,{hl:[.15,.5],s:4}); q.L([[34,6],[44,7],[51,16],[51,28],[48,38]],[3,6,2],hr,{hl:[.15,.45],s:5});
    q.L([[30,7],[26,2],[22,3]],[2,2,1],hr); q.L([[36,6],[41,1],[45,3]],[2,2,1],hr); q.L([[33,11],[31,16],[33,20]],[2,2,1],hr);
  },function(){
    q.a(23,37,['.35.','355.','2553','.22.'],sk); if(h==='happy')q.a(30,31,['...KKKK...','..KKKKKK..','.KK....KK.','.K......K.'],E),q.a(18,31,['..KKK..','.KKKKK.','KK...KK','K.....K'],E); else q.ey('child',30,16,28,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,21.6],[21.6,23.6],[17.6,26.6]],[2,2,1],hr[1]); q.br([[31,21.6],[35.6,23.2],[41.6,27]],[2,2,1],hr[1]); } else { var v=h==='happy'?-1:0; q.br([[25,26+v],[21,25+v],[18,26.6+v]],[1,2,1],hr[1]); q.br([[32,26+v],[37,24.6+v],[42,26.6+v]],[1,2,1],hr[1]); }
     [[20,39],[22,40],[19,41],[31,40],[34,39],[36,41],[33,42],[38,40]].forEach(function(c){q.d(c[0],c[1],sk[2]);}); q.a(35,41,['3.3.3.','.3.3..'],sk);
    if(h==='happy')q.a(20,42,['d...........d','.dDDDDDDDDDd.','.dttttttttTd.','..dmmmmmmmd..','..ddggggdd...','....dddd.....','....SSSS.....'],M); else if(h==='sad')q.a(24,45,['.ddddd.','d.uuu.d','..SSS..'],M); else q.a(23,44,['d.......d','.d.....d.','..ddddd..','...lhl...','....S....'],M);
  });
  q.L([[43,22],[50,15],[54,7],[51,1]],[2,7.4,1],qu,{pr:[4,4,3,1,3,3,2],hl:[.2,.8],ol:qu[0]}); q.ln([[40,25],[43,22]],qu[2]);
};
/* ===== Thomas Foster, shepherd: wide felt hat, great beard, crook ===== */
PT2.thomas=function(p,q,h){ var sk=ptSk('red'),hr=ptC('#2a0c10','#54241a','#844620','#b06e30','#d89c50','#f8d494'),ha=ptC('#30181c','#5c3828','#8c6038','#b88c4c','#dcb870','#f8e4a8'),co=ptC('#1c2414','#38441c','#5c6c28','#849440','#acb85c','#dce494'),ve=ptC('#40180c','#7c3c18','#b46c28','#dc9c40','#f4c868','#fff0a8'),nk=ptC('#40100c','#7c2414','#b44024','#dc6840','#f49c68','#ffd0a0'),wd=ptC('#30100c','#5c2814','#8c4c20','#b87834','#dca854','#f8dc90'),E=ptEye('#2c0c0c',['#10280c','#246020','#4c9c30','#b0e868'],sk),M=ptMo(sk,'#a83434','#dc6850','#f8a080');
  q.jk(co,-1,65,59); q.fo([[20,60,1],[48,60,1],[42,74,1],[26,74,1]],ve,{r:5,amp:3}); q.lp(co,-1,65,59,20,50); q.fo([[22,57],[34,62],[48,56],[47,63],[35,68],[23,63]],nk,{r:3,amp:3});
  q.T(0,0,h==='happy'?0.05:h==='sad'?0.05:0); q.ear(45,29,sk);
  var f=q.face([[20,18],[18,26],[19,31],[18,36],[19,44],[26,52],[36,52],[44,44],[46,34],[46,20],[33,14]],sk);
  q.over(f,sk,5,function(){
    q.L([[44,18],[48,25],[47,34]],[6,7,2],hr,{hl:[.3,.6],b:-.3}); q.L([[42,18],[44,24],[44,30]],[4,4,1],hr); q.L([[21,18],[16,22],[15.4,29]],[4,3,1],hr);
    q.fo([[21,15],[21,6],[26,1],[33,3],[40,1],[46,6],[47,15]],ha,{r:7,amp:3}); q.ln([[33,3],[31,9]],ha[1]); q.fo([[20,11],[34,14],[48,11],[48,16.6],[34,19],[20,16.6]],ptC('#1c0810','#3c181c','#5c2c24','#804430','#ac6c48','#dca470'),{r:3,amp:3}); q.fo([[1,18],[13,16],[24,16],[34,18],[45,16],[56,15],[64,17],[56,22],[45,23.4],[33,23],[21,24],[8,23]],ha,{r:3,b:2.8,amp:3}); q.ln([[8,19],[21,18],[33,20],[46,18],[57,17]],ha[5]);
  },function(){
    q.a(20,29,['....3...','...34...','...345..','..3445..','..3455..','.34555..','.3555542','35555542','34554432','.2333221','..1..1..'],sk); q.ey(h==='happy'?'grin':'bold',30,17,h==='happy'?28:27,h==='sad'?[-1,1]:[0,0],E,h==='sad'); q.ln([[42,31],[45,30]],sk[1]); q.ln([[42,33],[46,34]],sk[1]); 
    var u=h==='happy'?-1:0; if(h==='sad'){ q.br([[26,24],[22,25.4],[17,28]],[3,3,1],hr[1]); q.br([[30,24],[35,25],[42,28.6]],[3,3,1],hr[1]); } else { q.br([[26,27+u],[22,25+u],[17,25.6+u]],[3,3,2],hr[1]); q.br([[30,27+u],[36,24.6+u],[43,26+u]],[3,3,2],hr[1]); }
    q.bl(f,sk,[[31,34],[40,34],[41,38],[32,38]],.3);
  });
  /* beard */
  q.fl([[17,37],[22,42],[30,41],[38,41],[43,36],[47,28,1],[50,33],[50,45],[45,56],[36,65],[31,65],[22,58],[17,48]],hr[1],hr[0]);
  q.L([[47,30],[49,39],[46,48],[48,54]],[4,7,1.4],hr,{hl:[.1,.4],b:-.3}); q.L([[43,37],[45,47],[41,56],[42,62]],[5,7,1.2],hr,{hl:[.1,.45],s:1}); q.L([[19,38],[18,47],[22,55],[20,60]],[4,6,1.2],hr,{hl:[.15,.6],s:2}); q.L([[23,44],[23,53],[29,62]],[5,7,1.2],hr,{hl:[.15,.55],s:3}); q.L([[38,45],[39,54],[35,63],[36,67]],[6,7,1.2],hr,{hl:[.15,.5],s:4}); q.L([[31,49],[31,58],[33,67]],[6,7,1.2],hr,{hl:[.15,.5],s:5});
   
  if(h==='happy')q.a(22,44,['dDDDDDDDd','dttttttTd','.dddddd..','..uuu....'],M); else q.a(23,45,h==='sad'?['.ddddd.','d.uuu.d']:['ddddddd','.uuuuu.'],M);
  var mu=h==='happy'?41:h==='sad'?47:44.6; q.L([[27,41],[22,42.4],[17,mu],[15,mu-1.4]],[4,5,1],hr,{hl:[.05,.6],ol:hr[0]}); q.L([[27,41],[33,42.4],[40,mu],[43,mu-1.4]],[4,5,1],hr,{hl:[.05,.6],s:1,ol:hr[0]});
  q.T(0,0,0); q.L([[57,76],[57,56],[57,44],[54,36],[59,30],[63,35],[60,39]],[4,4,2.6],wd,{hl:[.05,.95],ol:wd[0]}); q.fo([[51,59],[56,57],[62,59],[62,63],[61,67],[52,67],[50,63]],sk,{r:4,amp:3}); q.ln([[52,61],[61,61]],sk[1]);q.ln([[52,64],[61,64]],sk[1]);
};
/* ===== Mary, keeper of the cafe: round and rosy, chestnut bob, apron ===== */
PT2.mary=function(p,q,h){ var sk=ptSk('warm'),hr=ptC('#2c0818','#58181c','#843024','#ac5430','#d88448','#f8c484'),dr=ptC('#4a0820','#881428','#c02c34','#e4544c','#f88c70','#ffc8a4'),ap=ptC('#54305c','#a08098','#dcc8b8','#fbf0da','#fffcf0','#ffffff'),E=ptEye('#340c14',['#1c2c08','#3c6c10','#78b42c','#d4f470'],sk),M=ptMo(sk,'#cc2c40','#f4605c','#ffac9c'),i;
  q.T(0,0,h==='sad'?0.05:-0.03); q.fl([[20,14],[34,5],[48,14],[55,28],[55,42],[50,49],[18,50],[12,42],[13,26]],hr[1]); q.T(0,0,0);
  q.jk(dr,4,61,60,{r:8,amp:3,max:4}); q.nk(sk,28,43,58); q.fl([[27,56],[44,56],[48,59],[41,65],[30,65],[22,60]],sk[4],sk[0]); q.fl([[29,55],[43,54],[40,59],[33,60]],sk[2]);
  q.fo([[20,57],[27,63],[35,65.6],[43,63],[49,56],[52,60],[45,67],[35,70],[25,67],[17,61]],ap,{r:3}); for(i=24;i<48;i+=4)q.ln([[i,65+(i>28&&i<42?1:0)],[i,68]],ap[2]);
  q.fo([[13,60,1],[18,59,1],[23,71,1],[47,71,1],[51,58,1],[56,59,1],[53,76,1],[17,76,1]],ap,{r:3,b:2.8}); q.ln([[7,67],[10,73]],dr[1]);q.ln([[58,66],[56,73]],dr[1]);
  q.T(0,0,h==='sad'?0.05:-0.03);
  var f=q.face([[21,17],[17,25],[17,31],[16,36],[18,42],[23,47.6],[29,50],[34,50],[41,47.4],[46,41],[47,33],[46,20],[33,11]],sk,{jaw:3});
  q.over(f,sk,4,function(){
    q.L([[36,8],[44,12],[50,21],[51,33],[47,46]],[4,9,5],hr,{hl:[.15,.45]}); q.L([[35,11],[42,15],[46,23],[47,33]],[4,6,2],hr,{hl:[.15,.45],s:1}); q.L([[37,6],[47,8],[54,18],[56,32],[52,47],[47,50]],[3,7,2],hr,{hl:[.15,.4],s:2});
    q.L([[37,9],[29,14],[21,19],[15,25]],[4,7,1.6],hr,{hl:[.2,.55],s:3}); q.L([[36,7],[26,9],[17,16],[13,27],[13,40],[17,49]],[4,8,2],hr,{hl:[.2,.45],s:4}); q.L([[35,5],[27,4],[19,9]],[2,5,1.4],hr,{hl:[.2,.6],s:5}); q.L([[36,5],[43,3],[49,8]],[2,4,1.2],hr,{hl:[.2,.5],s:6}); q.L([[18,24],[16,33],[13,41],[8,44]],[3,4,1],hr,{hl:[.2,.5],s:7});
  },function(){
    q.bl(f,sk,[[32,34],[41,33.6],[44,36],[40,39.6],[33,39]],.3); q.bl(f,sk,[[16,34],[21.6,34],[22,38],[17,39]],.3);
    q.a(23,32,['...3.','...3.','..34.','.345.','.2555','.1244','..11.'],sk); q.ey(h==='happy'?'joy':'lady',31,18,h==='happy'?27:25,h==='sad'?[-1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[26,21],[22,23],[18,25.6]],[2,2,1],hr[1]); q.br([[31,21],[36,22.4],[42,26]],[2,2,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[26,23+u],[22,21.6+u],[18,23.6+u]],[1,2,1],hr[1]); q.br([[31,23+u],[36,21+u],[42,23.4+u]],[1,2,1],hr[1]); }
    
    if(h==='happy')q.a(21,39,['d...........d','.dDDDDDDDDDd.','.uttttttttTu.','..uttttttTu..','..dmmmmmmd...','...dgggmd....','....ulu......','....SSS......'],M); else if(h==='sad')q.a(24,41,['..uuuu..','.dddddd.','d.lhll.d','...SSS..'],M); else q.a(22,40,['d.........d','.d..uuu..d.','..ddddddd..','...lhhl....','....SS.....'],M);
  });
  q.fo([[43,9],[49,6],[51,11],[46,14]],ap,{r:2}); q.fo([[46,12],[48,18],[51,17],[50,11]],ap,{r:2,b:2.4});
};
/* ===== Edward Wright, wheelwright: neck of a bull, nose broken twice ===== */
PT2.edward=function(p,q,h){ var sk=ptSk('brown'),hr=ptC('#1c060c','#3c1214','#5e2818','#8a4824','#b87438','#ecb870'),sh=ptC('#4a3050','#94809c','#d0c0b4','#f2e8d0','#fffaea','#ffffff'),ve=ptC('#4c1c0c','#8c4818','#c47c28','#e8a844','#fccc6c','#fff0b0'),le=ptC('#280c10','#542018','#843c1c','#ac5c30','#d08850','#f4c088'),bl=ptC('#0c1c38','#1c4460','#30708c','#5098ac','#88c8c8','#d0f0e4'),E=ptEye('#1c060c',['#1c0608','#4c200c','#8c4c18','#e0a048'],sk),M=ptMo(sk,'#a03430','#d06c48','#f0a078'),i;
  q.X(true); q.jk(sh,-3,67,57,{r:9,amp:3}); q.fl([[21,38,1],[49,34,1],[52,56],[42,66],[30,66],[18,57]],sk[4],sk[0]); q.fl([[21,40,1],[49,34,1],[51,52],[40,59],[28,58],[20,54]],sk[2]); q.fl([[22,40,1],[49,34,1],[48,48],[34,55],[24,52]],sk[1]); q.ln([[22,58],[28,64]],sk[3]);
  q.fo([[10,74,1],[13,57],[19,53],[26,62],[35,70],[44,61],[51,51],[56,56],[58,74,1]],ve,{r:4,amp:3}); q.fo([[17,55],[23,53],[30,60],[37,63],[45,58],[52,51],[53,56],[44,64],[36,68],[26,64]],bl,{r:3,amp:3}); q.fo([[34,63],[39,62],[42,70],[37,72],[33,70]],bl,{r:3,amp:3});
  q.fo([[14,59,1],[19,58,1],[24,70,1],[46,70,1],[50,57,1],[55,58,1],[54,75,1],[16,75,1]],le,{r:3,amp:3}); for(i=21;i<50;i+=3)q.d(i,72,le[5]); q.ln([[3,63],[8,72]],sh[2]);q.ln([[62,62],[59,72]],sh[2]);
  q.T(0,0,h==='happy'?0.05:h==='sad'?-0.05:0); q.ear(46,28,sk);
  var f=q.face([[20,16],[17,24],[18,30],[16,35],[17,44],[21,50],[27,52.6],[34,52.6],[42,49],[47,42],[48,18],[33,10]],sk,{jaw:5});
  p.fn(10,42,46,12,function(x,y){ return f[y*64+x]&&(x+y)%2&&(y>46||x>40||x<22)?PTDN[p.hex(x,y)]:null; });
  q.over(f,sk,3,function(){
    q.L([[45,14],[49,22],[48,32]],[6,6,3],hr,{hl:[.1,.4],b:-.4});
    [[21,19,18,10],[25,17,23,7],[30,16.4,29,5],[35,16.4,36,5],[40,17,43,6],[45,18,49,10]].forEach(function(c,i){ q.L([[c[2],c[3]],[(c[0]+c[2])/2-1,(c[1]+c[3])/2],[c[0],c[1]]],[4,6.6,1.4],hr,{hl:[.1,.45],s:i,b:i>3?-.4:0}); }); q.L([[20,14],[17,19],[18,26]],[4,4,1],hr,{s:8});
  },function(){
    q.a(20,28,['....33..','...344..','..3455..','..2345..','...3455.','..34555.','.3455552','.3555542','12444321','.112211.'],sk); q.ey(h==='happy'?'joy':'man',31,17,h==='happy'?28:27,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[26,21.6],[22,23.6],[17,26]],[3,3,2],hr[0]); q.br([[31,21.6],[36,23],[43,26.6]],[3,3,2],hr[0]); } else { var u=h==='happy'?-2:0; q.br([[27,26+u],[22,24+u],[17,24.6+u]],[3,3,2],hr[0]); q.br([[31,26+u],[37,23.4+u],[44,25+u]],[3,3,2],hr[0]); }
     q.ln([[24,31],[27,32]],sk[5]);
    q.ln([[34,38],[36,42]],sk[2]);
    if(h==='happy')q.a(21,41,['d.........d','.dDDDDDDDd.','.dttttTttd.','..dttttd...','...dddd....','...SSSS....'],M); else if(h==='sad')q.a(22,43,['..dddddd..','.d.uuuu.d.','..SSSSS...'],M); else q.a(21,43,['.........d','dddddddddd','..uuuuu...','..SSSSS...'],M);
    q.d(29,49,sk[2]);q.d(29,50,sk[2]);
  });
};
/* ===== Marta Black, butcher: broad, calm, dark plait, the shadow of a smirk ===== */
PT2.marta=function(p,q,h){ var sk=ptSk('olive'),hr=ptC('#140818','#281430','#40244c','#604070','#9478a4','#dcc8e4'),dr=ptC('#340c14','#642418','#944424','#bc6c3c','#e09c60','#f8d49c'),sh=ptC('#4a3050','#94809c','#d0c0b4','#f2e8d0','#fffaea','#ffffff'),ap=ptC('#4c3454','#987c90','#d4c0b0','#f4e8cc','#fffaea','#ffffff'),E=ptEye('#1c0612',['#1c0808','#542410','#94501c','#e8a450'],sk),M=ptMo(sk,'#b03438','#e06c54','#f8ac88'),i;
  q.X(true); q.jk(sh,-3,67,58,{r:9,amp:3}); q.fl([[20,40,1],[49,36,1],[51,56],[43,66],[29,66],[18,57]],sk[4],sk[0]); q.fl([[20,42,1],[49,36,1],[50,53],[40,59],[27,57]],sk[2]); q.fl([[22,44,1],[49,38,1],[46,49],[34,54]],sk[1]); q.ln([[24,61],[30,65]],sk[2]); q.ln([[48,60],[41,65]],sk[2]);
  q.fo([[10,74,1],[12,59],[18,55],[25,64],[35,68],[45,63],[52,53],[57,58],[58,74,1]],dr,{r:5,amp:3}); q.fo([[14,59,1],[19,57.4,1],[24,67],[35,70.4],[46,66],[50,56,1],[55,58,1],[55,76,1],[15,76,1]],ap,{r:3}); q.ln([[25,70],[35,73],[46,69.6]],ap[2]); q.ln([[3,64],[8,73]],sh[2]);q.ln([[62,63],[58,73]],sh[2]);
  q.T(0,0,h==='happy'?0.05:h==='sad'?-0.04:0.02);
  q.ear(46,30,sk); q.d(49,41,RP.gold[4]);q.d(49,42,RP.gold[3]);q.d(48,42,RP.gold[2]);
  var f=q.face([[19,18],[15,27],[16,32],[14,38],[17,45],[23,50.6],[30,52.6],[36,52],[43,49],[48,42],[49,18],[34,10]],sk,{jaw:4});
  q.over(f,sk,3,function(){
    q.L([[34,9],[42,12],[48,20],[51,30],[48,34]],[4,8,3],hr,{hl:[.15,.5]}); q.L([[34,12],[40,15],[45,21],[48,28]],[3,5,2],hr,{hl:[.15,.5],s:1}); q.L([[36,7],[46,9],[53,19],[54,30]],[3,6,3],hr,{hl:[.15,.4],s:2});
    q.L([[34,9],[25,12],[18,19],[14,28]],[4,7,2],hr,{hl:[.2,.6],s:3}); q.L([[33,7],[24,8],[16,15],[12,26],[14,33]],[3,6,2],hr,{hl:[.2,.55],s:4}); q.L([[34,12],[28,14],[22,19]],[2.4,3.4,1],hr,{s:5,hl:[.2,.6]});
    q.T(0,3,0.02); q.fo([[25,8],[26,2],[33,-1.6],[41,0],[44,5],[42,9.6],[34,11]],hr,{r:6,b:2.8,amp:3,ol:hr[0]}); q.ln([[28,5],[32,1.6],[37,1.6]],hr[5]); q.ln([[29,6],[33,3],[38,3]],hr[4]); q.ln([[31,9],[36,5.4],[41,6]],hr[1]); q.fo([[27,9],[34,11.6],[42,9.4],[42,12],[34,13.6],[27,11.6]],RP.red,{r:2,ol:RP.red[0]}); q.T(0,0,h==='happy'?0.05:h==='sad'?-0.04:0.02);
  },function(){
    q.bl(f,sk,[[33,35],[42,34.6],[45,38],[34,39]],.24);
    q.a(20,30,['....33..','...344..','...345..','..3455..','..34553.','.345555.','35555542','35555432','12444321','.11..11.'],sk); q.ey(h==='happy'?'grin':'bold',31,17,h==='happy'?29:26,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,22.4],[21,24.6],[16,27]],[3,2,1],hr[0]); q.br([[31,22.4],[37,24],[44,27.4]],[3,3,1],hr[0]); } else if(h==='happy'){ q.br([[26,25],[21,23],[16,25]],[2,3,1],hr[0]); q.br([[31,25],[37,22.4],[44,25]],[2,3,1],hr[0]); } else { q.br([[26,24.6],[21,23],[16,25]],[2,2,1],hr[0]); q.br([[31,24.4],[37,21.6],[44,24.4]],[2,3,1],hr[0]); }
    
    if(h==='happy')q.a(20,42,['d..........d','.duuuuuuuud.','.uttttttttu.','..uttTttu...','...llllu....','....SSSS....'],M); else if(h==='sad')q.a(22,44,['..uuuuu..','.ddddddd.','d.lhll..d','..SSSSS..'],M); else q.a(20,43,['d.........d','.d.uuuuu.d.','..ddddddd..','...lhhll...','....SSS....'],M);
    q.ln([[28,52],[34,53],[40,51]],sk[2]);
  }); q.T(0,0,0);
  [[52,41],[55,46],[52,50],[56,54],[53,58],[56,62]].forEach(function(c,i){ var s=i%2?1:-1; q.L([[c[0]+s*3.6,c[1]-3],[c[0]+s*1.4,c[1]+.6],[c[0]-s*3,c[1]+4]],[3,6.4,2],hr,{hl:[.15,.6],b:i%2?-.3:.2,s:i,ol:hr[0]}); }); q.L([[55,66],[57,70],[54,76]],[4,6,4],hr); q.fo([[51,63],[59,63],[60,66],[52,67]],RP.red,{r:2,ol:RP.red[0]});
};
/* ===== John Kay, weaver: worn thin by lawsuits, still bright, his shuttle in hand ===== */
PT2.kay=function(p,q,h){ var sk=ptSk('tan'),hr=ptC('#2c0c14','#582418','#8c4824','#b87038','#e09c54','#f8d498'),co=ptC('#24201c','#4c4824','#787434','#a09c4c','#c8c474','#f0ecac'),ve=ptC('#2c1418','#54302c','#80503c','#a87854','#d0a87c','#f0d8a8'),wh=ptC('#4a3050','#94809c','#d0c0b4','#f2e8d0','#fffaea','#ffffff'),ye=ptC('#443010','#846420','#bc9c34','#e4cc54','#fcec80','#fffcc8'),wd=ptC('#40180c','#84481c','#c08438','#e8b864','#fce098','#fff8d0'),bl=RP.cloth,E=ptEye('#2c0c14',['#141c34','#34587c','#5c94bc','#bce8f8'],sk),M=ptMo(sk,'#a83c3c','#e07458','#f8b088');
  q.X(true); q.jk(co,2,62,60,{r:6,amp:3,max:4}); q.fo([[22,60,1],[46,60,1],[40,74,1],[27,74,1]],ve,{r:4,amp:3}); q.nk(sk,29,42,58); q.fo([[25,54],[34,59],[44,52],[47,57],[39,64],[29,64],[23,59]],wh,{r:3}); q.fo([[24,58],[34,62],[46,56],[45,62],[35,67],[25,63]],ye,{r:3,amp:3}); q.fo([[31,63],[37,63],[39,71],[33,73],[29,70]],ye,{r:3,amp:3}); q.lp(co,2,62,60,21,48);
  q.T(0,0,h==='happy'?0.06:h==='sad'?-0.05:0.03); q.ear(44,29,sk);
  var f=q.face([[22,17],[18,25],[19,30],[18,35],[20,41],[23,47],[27,51],[31,51],[37,47.4],[42,41],[44,34],[45,20],[33,11]],sk); q.in(f,[[42,35],[36,38],[34,44],[37,48],[45,41]],sk[3]);
  p.fn(10,43,46,12,function(x,y){ return f[y*64+x]&&(x+y)%2&&(y>46||x>38)?PTDN[p.hex(x,y)]:null; });
  q.over(f,sk,4,function(){
    q.L([[42,18],[46,24],[45,34]],[6,6,2],hr,{b:-.4}); q.L([[42,12],[48,18],[49,28]],[5,6,1.4],hr,{hl:[.1,.4],b:-.3});
    q.L([[34,11],[27,14],[21,20],[17,26]],[5,6,1.2],hr,{hl:[.2,.6]}); q.L([[34,9],[25,10],[18,15],[14,20]],[4,6,1.2],hr,{hl:[.2,.6],s:1}); q.L([[34,11],[38,16],[43,20],[47,27]],[4,6,1.2],hr,{hl:[.15,.5],s:2}); q.L([[33,8],[41,8],[48,13],[52,20]],[4,6,1.2],hr,{hl:[.15,.5],s:3}); q.L([[36,8],[30,4],[23,6]],[3,4,1],hr,{hl:[.2,.6],s:4}); q.L([[34,7],[40,3],[46,6]],[3,4,1],hr,{hl:[.2,.6],s:5}); q.L([[33,12],[31,17],[33,21]],[2.4,2.6,1],hr);
  },function(){
    q.a(21,28,['....3.','...33.','...34.','..344.','..345.','.3455.','.34552','.35542','123322','.111..'],sk); q.ey(h==='happy'?'joy':'man',30,17,h==='happy'?28:27,h==='sad'?[1,1]:[0,0],E,h==='sad'); q.ln([[31,34],[35,35.4],[39,34]],sk[2]); q.ln([[42,30],[44,29]],sk[2]);
    if(h==='sad'){ q.br([[25,22],[21,23.6],[17,26]],[2,2,1],hr[0]); q.br([[30,22],[35,23.4],[41,26.6]],[2,2,1],hr[0]); } else { var u=h==='happy'?-1:0; q.br([[25,24.6+u],[21,23.4+u],[17,25+u]],[2,2,1],hr[0]); q.br([[30,24.6+u],[35,22.4+u],[41,24.6+u]],[2,2,1],hr[0]); }
     q.ln([[33,38],[35,43]],sk[2]);
    if(h==='happy')q.a(21,41,['d........d','.dDDDDDDd.','.dttttTd..','..dddddd..','...uuu....','...SSS....'],M); else if(h==='sad')q.a(23,43,['.ddddd.','d.uuu.d','..SSS..'],M); else q.a(22,42,['.......d','.uu.uudd','ddddddd.','..lll...','..SSS...'],M);
  }); q.T(0,0,0);
  q.fo([[4,60],[13,59],[24,61],[31,66],[25,70],[13,69],[6,65]],wd,{r:4,amp:3}); q.fo([[10,62],[20,63],[19,67],[10,66]],[wd[0],bl[1],bl[2],bl[3],bl[4],bl[5]],{r:2,ol:wd[0]}); q.ln([[12,62],[12,66]],bl[5]);q.ln([[15,63],[15,67]],bl[5]); q.d(4,61,'#c8d4e8');q.d(31,66,'#c8d4e8'); q.fo([[8,74],[9,68],[14,66.6],[19,68],[23,69],[22,76],[9,76]],sk,{r:3,amp:3}); q.ln([[14,69],[14,73]],sk[1]);q.ln([[18,69],[18,73]],sk[1]);
};
/* ===== Richard Arkwright: vast, self-made, powdered wig ===== */
PT2.arkwright=function(p,q,h){ var sk=ptSk('red'),hr=ptC('#3c2c5c','#7468a0','#b0a8c4','#e0dce4','#fbf8f4','#ffffff'),co=ptC('#0c1444','#1c2c78','#304cac','#5078d4','#88b0f0','#d0e8ff'),ve=ptC('#4c2008','#985410','#d09028','#f4c844','#ffe878','#fffcc8'),wh=ptC('#3a2c68','#7878b8','#b8c0e8','#eef0fa','#ffffff','#ffffff'),E=ptEye('#34101c',['#0c1c44','#24509c','#4c90d8','#b0e4ff'],sk),M=ptMo(sk,'#b03038','#e46454','#fca088'),i;
  q.jk(co,-4,68,58,{r:9,amp:3,max:4}); q.fo([[18,60,1],[50,60,1],[48,74,1],[20,74,1]],ve,{r:9,amp:3}); q.fo([[20,55],[34,60],[48,54],[49,60],[35,65],[20,61]],wh,{r:3}); q.fo([[27,61],[34,63],[41,60],[46,67],[41,71],[35,68],[28,72],[23,67]],wh,{r:4}); q.ln([[31,64],[29,70]],wh[1]);q.ln([[37,63],[40,69]],wh[1]);q.ln([[34,64],[34,67]],wh[2]);
  q.lp(co,-4,68,58,17,53); [[11,65],[14,71],[56,65],[54,71]].forEach(function(c){ q.fo(q.el(c[0],c[1],2,2),RP.brass,{r:2,ol:'#4a2010'}); });
  q.T(0,0,h==='happy'?-0.04:h==='sad'?0.05:0.02);
  q.L([[50,30],[56,40],[53,52]],[7,8,5],hr,{hl:[.2,.5],b:-.5}); 
  q.fl([[17,42],[34,48],[51,38],[53,47],[47,55],[35,58.6],[23,56],[15,49]],sk[3],sk[0]); q.ln([[19,53],[28,56.6],[38,57],[47,53]],sk[2]);
  var f=q.face([[21,16],[17,24],[18,30],[14,36],[13,42],[17,48],[25,51.6],[34,52],[44,49],[50,42],[50,33],[48,18],[33,9]],sk,{far:3,jaw:4}); q.ln([[18,50],[26,53],[36,53],[46,49]],sk[1]);
  q.over(f,sk,3,function(){
    q.L([[34,10],[44,13],[50,22],[52,31]],[6,9,6],hr,{hl:[.1,.5]}); q.L([[34,6],[46,7],[54,18],[56,28]],[5,7,4],hr,{hl:[.1,.45],s:1}); q.L([[34,10],[25,12],[18,18],[15,27]],[6,7,3],hr,{hl:[.2,.6],s:2}); q.L([[35,6],[24,7],[15,14],[12,25]],[4,6,3],hr,{hl:[.2,.6],s:3}); q.L([[24,5],[33,2],[43,4]],[2,5,2],hr,{hl:[.2,.6],s:4});
    [[12,30,-.1],[11,37,0],[54,33,-.4],[55,40,-.4]].forEach(function(c){ q.fo(q.el(c[0],c[1],c[0]<30?4.6:6,3.8),hr,{r:4,b:2.9+c[2],amp:3}); q.ln([[c[0]-2,c[1]+1.4],[c[0]-1,c[1]-1],[c[0]+1.6,c[1]-1],[c[0]+1.6,c[1]+1],[c[0],c[1]+.8]],hr[1]); });
  },function(){
    q.bl(f,sk,[[31,34],[41,33.6],[46,37],[42,41],[33,40]],.32); q.bl(f,sk,[[13,35],[20,34],[21,39],[14,41]],.32);
    q.a(19,28,['....33..','....34..','...345..','..3455..','..34553.','.345555.','35555542','35555542','34554432','.2333321','..11.11.'],sk); q.ey(h==='happy'?'joy':'bold',31,17,h==='happy'?27:26,h==='sad'?[-1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[26,22.6],[22,24],[17,26.4]],[2,2,1],hr[1]); q.br([[31,22.6],[36,24],[43,27]],[2,2,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[26,24.6+u],[22,22.4+u],[17,24+u]],[2,2,1],hr[1]); q.br([[31,24.6+u],[37,21.6+u],[44,23.6+u]],[2,2,1],hr[1]); }
     q.d(21,36,'#ff8068');q.d(22,37,'#ff8068'); q.ln([[31,38],[34,42],[33,45]],sk[2]);
    if(h==='happy')q.a(20,42,['dDDDDDDDDd.','dtttttttTd.','.dmmmmmd...','..dgggd....','...uuu.....'],M); else q.a(22,44,h==='sad'?['.ddddd.','d.uuu.d','..SSS..']:['d.....d','ddddddd','.uuuuu.','..SSS..'],M);
    var e=h==='happy'?40:h==='sad'?45:42.6; q.L([[26,40.6],[22,41.6],[18,e]],[2.4,3,1],hr,{hl:[0,.7],ol:hr[1]}); q.L([[27,40.6],[32,41.6],[37,e]],[2.4,3,1],hr,{hl:[0,.6],s:1,ol:hr[1]});
  });
};
/* ===== Samuel Crompton: shy genius under a mop of dark hair ===== */
PT2.crompton=function(p,q,h){ var sk=ptSk('fair'),hr=ptC('#200812','#441820','#6c2e28','#985038','#c88050','#f4c48c'),co=ptC('#24141c','#48302c','#70504a','#947060','#c0a084','#e8d4b0'),ve=ptC('#1c2c30','#3c5854','#648478','#8cb09c','#b8d8bc','#e8fce0'),wh=ptC('#3a2c68','#7878b8','#b8c0e8','#eef0fa','#ffffff','#ffffff'),E=ptEye('#280c18',['#1c0c0c','#58301c','#94602c','#e8b468'],sk),M=ptMo(sk,'#b8404c','#ec7c70','#fcb0a0');
  q.jk(co,6,59,61,{r:6,amp:3,max:4}); q.fo([[23,61,1],[45,61,1],[40,74,1],[28,74,1]],ve,{r:4,amp:3}); q.nk(sk,29,41,58); q.fo([[26,53],[33,58],[43,52],[45,57],[35,63],[25,59]],wh,{r:3}); q.fo([[31,61],[37,61],[40,68],[34,73],[29,68]],wh,{r:4}); q.ln([[33,63],[32,70]],wh[1]); q.lp(co,6,59,61,22,47);
  q.T(0,h==='happy'?0:1,h==='happy'?-0.02:h==='sad'?0.13:0.08);
  q.L([[42,22],[47,32],[45,44]],[7,8,3],hr,{b:-1});
  var f=q.face([[22,17],[19,26],[20,31],[19,35],[21,41],[24,46.4],[28,50],[31,50],[37,46.6],[42,40],[44,32],[44,20],[33,11]],sk,{jaw:3});
  q.over(f,sk,5,function(){
    q.L([[36,9],[44,13],[48,24],[46,34],[49,42]],[5,8,1.6],hr,{hl:[.12,.4],b:-.2}); q.L([[37,8],[47,10],[52,21],[50,32],[54,37]],[4,7,1.4],hr,{hl:[.12,.4],s:1,b:-.2});
    q.L([[37,10],[32,14],[27,19],[25,26]],[5,7,1],hr,{hl:[.2,.6],s:2}); q.L([[38,10],[37,15],[34,20],[33,25]],[5,6,1],hr,{hl:[.2,.6],s:3}); q.L([[36,9],[27,11],[21,17],[18,25],[19,30]],[5,7,1],hr,{hl:[.2,.55],s:4}); q.L([[36,7],[25,7],[16,14],[14,25],[11,30]],[4,7,1.2],hr,{hl:[.2,.55],s:5}); q.L([[39,11],[42,17],[43,23],[42,27]],[4,5,1],hr,{hl:[.2,.5],s:6}); q.L([[35,6],[29,2],[22,4]],[3,4,1],hr,{hl:[.2,.6],s:7}); q.L([[36,6],[43,3],[49,8]],[3,4,1],hr,{hl:[.2,.6],s:8});
  },function(){
    q.bl(f,sk,[[33,35],[40,34.6],[41,37],[34,38]],h==='happy'?.36:.2);
    q.a(22,30,['...3.','..33.','..34.','..35.','.335.','.3552','12442','.111.'],sk); q.ey(h==='happy'?'grin':'man',31,18,h==='happy'?28:27,h==='sad'?[-1,1]:[0,0],E,h==='sad');
    if(h==='happy'){ q.br([[26,24],[22,23],[18,25]],[2,2,1],hr[0]); q.br([[31,24],[36,22.6],[42,25]],[2,2,1],hr[0]); } else { q.br([[26,22.4],[22,24.4],[18,27]],[2,2,1],hr[0]); q.br([[31,22.4],[36,24],[42,27]],[2,2,1],hr[0]); }
    
    if(h==='happy')q.a(22,42,['d.......d','.duuuudd.','..tttt...','..ulu....','..SSS....'],M); else if(h==='sad')q.a(24,43,['..uuu..','.ddddd.','d.ll..d','..SS...'],M); else q.a(24,42,['...uu..','.uuuuu.','ddddddd','..lhl..','..SSS..'],M);
  });
};
/* ===== James Watt: gaunt, thoughtful, dividers in hand ===== */
PT2.watt=function(p,q,h){ var sk=ptSk('peach'),hr=ptC('#38243c','#685868','#9c887c','#c4b09c','#e8dcc0','#fffcec'),co=ptC('#08241c','#0c4434','#1c6c4c','#349468','#6cc088','#c0ecb4'),ve=ptC('#483420','#8c7044','#c8ac6c','#ecd89c','#fff4c4','#fffff0'),wh=ptC('#3a2c68','#7878b8','#b8c0e8','#eef0fa','#ffffff','#ffffff'),br=ptC('#40180c','#8c4c14','#d08c24','#f8c844','#fff080','#fffce0'),E=ptEye('#2c1420',['#0c2428','#2c6460','#5ca894','#c0f4dc'],sk),M=ptMo(sk,'#a44448','#dc7c64','#f8b494');
  q.X(true); q.jk(co,2,62,60); q.fo([[21,61,1],[46,61,1],[41,74,1],[26,74,1]],ve,{r:4,amp:3}); q.nk(sk,29,42,58); q.fo([[25,53],[34,58],[44,51],[46,57],[35,63],[24,59]],wh,{r:3}); q.ln([[27,57],[35,60],[44,55]],wh[2]); q.fo([[30,62],[38,61],[42,69],[36,74],[29,72],[26,67]],wh,{r:4}); q.ln([[33,63],[31,71]],wh[1]);q.ln([[36,63],[38,71]],wh[2]); q.lp(co,2,62,60,21,48);
  q.T(0,0,h==='happy'?0.03:h==='sad'?-0.07:-0.02); q.L([[45,24],[51,34],[49,44],[53,50]],[7,8,1.6],hr,{b:-.7}); q.ear(44,29,sk);
  var f=q.face([[21,14],[17,23],[19,30],[18,35],[19,41],[23,48],[28,52.6],[32,52.6],[37,48],[42,41],[44,34],[45,18],[38,8],[27,7]],sk); q.in(f,[[43,34],[36,38],[33,45],[36,50],[45,42]],sk[3]); q.in(f,[[45,37],[40,41],[36,47],[38,51],[46,44]],sk[2]);
  q.ln([[24,17],[30,16],[37,17]],sk[3]);q.ln([[23,20],[30,19],[38,20]],sk[2]);
  q.over(f,sk,2,function(){
    q.L([[29,7],[38,8],[46,15],[50,26],[55,33]],[4,8,1.6],hr,{hl:[.15,.5]}); q.L([[38,9],[44,16],[47,26],[46,36]],[4,7,2],hr,{hl:[.15,.5],s:1}); q.L([[27,5],[37,3],[48,8],[54,20],[59,25]],[3,6,1.4],hr,{hl:[.15,.5],s:2}); q.L([[28,6],[21,9],[17,16],[17,23]],[4,5,1],hr,{hl:[.2,.6],s:3}); q.L([[47,28],[50,38],[54,43]],[5,5,1.2],hr,{hl:[.2,.5],s:4});
  },function(){
    q.a(20,27,['.....3.','....33.','....34.','...344.','...345.','..3455.','.34555.','.345552','1355542','1233321','.11111.'],sk); q.ey(h==='happy'?'slit':'old',30,17,h==='happy'?28:27,h==='sad'?[1,1]:[0,0],E,h==='sad'); q.ln([[31,34],[35,35],[39,33.6]],sk[2]); q.ln([[42,30],[45,29]],sk[2]);q.ln([[42,32],[45,33]],sk[2]);
    if(h==='sad'){ q.L([[26,22.6],[22,24],[17,27]],[2.4,3,1],hr,{hl:[0,.7]}); q.L([[30,22.6],[36,24],[43,28]],[2.4,3,1],hr,{hl:[0,.7]}); } else { var u=h==='happy'?-2:0; q.L([[26,25.6+u],[21,23.6+u],[16,25+u]],[2.6,3,1],hr,{hl:[0,.7]}); q.L([[30,25.6+u],[36,22.8+u],[43,25+u]],[2.6,3.2,1],hr,{hl:[0,.7]}); }
     q.ln([[31,39],[33,44]],sk[1]);
    if(h==='happy')q.a(21,43,['d........d','.dDDDDDDd.','..dtttTd..','...dddd...','...SSS....'],M); else if(h==='sad')q.a(23,44,['.ddddd.','d.uuu.d','..SSS..'],M); else q.a(22,43,['.uu.uu.d','ddddddd.','..lll...','..SSS...'],M);
  }); q.T(0,0,0);
  /* fist first, then the open dividers in front of it, all in the clear */
  q.fo([[2,70],[4,65],[9,63.4],[16,63.6],[21,67],[22,76],[2,76]],sk,{r:4,amp:3}); [6.6,10.8,15].forEach(function(x){ q.ln([[x,65.6],[x+.4,70]],sk[1]); }); q.ln([[4,71],[12,72],[18,70.6]],sk[1]);
  q.L([[11,38],[7,48],[2.6,60]],[2.4,2.6,1.2],br,{ol:br[0],hl:[0,.8]}); q.L([[12,38],[16,48],[20.4,60]],[2.4,2.6,1.2],br,{ol:br[0],b:-.5}); q.ln([[2.6,59],[1.6,62]],'#e8f0f8');q.ln([[20.4,59],[21.4,62]],'#b8c8dc'); q.ln([[6.6,50],[11.5,52],[16.6,50]],br[0]); q.ln([[7,49],[11.5,51],[16,49]],br[4]);
  q.fo(q.el(11.6,36.6,3,3),br,{r:3,amp:3}); q.d(11,36,br[5]); q.fo([[10,30,1],[13.4,30,1],[13,34,1],[10.4,34,1]],br,{r:2});
};
PT2.cartwright=function(p,q,h){ var sk=ptSk('warm'),hr=ptC('#30181c','#5c3c38','#8c6850','#b49068','#dcc090','#f8ecc4'),co=ptC('#0c0820','#1c183c','#30305c','#484c80','#7078ac','#b0c0e0'),wh=ptC('#3a2c68','#7878b8','#b8c0e8','#f2f2fc','#ffffff','#ffffff'),E=ptEye('#34141c',['#1c2410','#48542c','#84945c','#d8e8a4'],sk),M=ptMo(sk,'#b84044','#ec7460','#fcac94');
  q.jk(co,2,63,59,{r:8,amp:3,max:4}); q.nk(sk,28,42,58); q.fo([[24,53],[34,58],[45,52],[47,58],[35,63],[23,59]],wh,{r:3}); q.fo([[28,61,1],[34,62.6,1],[33,75,1],[25,74,1]],wh,{r:2}); q.fo([[35,62.6,1],[41,61,1],[45,74,1],[37,75,1]],wh,{r:2,b:2.6}); q.ln([[13,63],[18,69],[20,74]],co[0]);q.ln([[56,63],[51,69],[50,74]],co[0]); q.ln([[10,65],[15,71]],co[5]);
  q.T(0,h==='sad'?1:0,h==='happy'?-0.06:h==='sad'?0.07:-0.02);
  q.L([[44,16],[52,24],[52,35],[47,43]],[7,10,5],hr,{hl:[.1,.45]}); q.L([[47,16],[55,24],[57,34],[53,42]],[4,5,1.4],hr,{hl:[.1,.45],s:1}); q.ear(45,29,sk);
  var f=q.face([[20,18],[17,25],[18,31],[15,36],[17,43],[23,49],[29,51.4],[34,51.4],[42,48.6],[47,42],[47,30],[47,18],[41,9],[33,6],[25,9]],sk,{far:3,jaw:4}); q.fl([[23,12],[28,9],[33,10],[31,13],[25,15]],sk[5]); q.d(22,17,sk[5]); q.ln([[25,20],[31,19],[38,20.4]],sk[3]);
  q.bl(f,sk,[[32,34],[41,33.6],[44,37],[40,40],[33,39]],.28); q.bl(f,sk,[[15,35],[21,34.4],[21,39],[16,40]],.28);
  q.L([[21,14],[16,19],[14,27],[16,35]],[2,5,2],hr,{hl:[.2,.6]}); q.L([[43,14],[47,19],[47,27]],[2,4,1.4],hr,{hl:[.2,.5],s:2}); q.L([[30,7],[34,4],[39,7]],[1,2,1],hr);
  q.a(20,30,['....3...','...33...','...34...','..345...','..3455..','.34555..','.3555542','.3455432','..233221','...1.1..'],sk); q.ey(h==='happy'?'joy':'man',31,17,h==='happy'?28:27,h==='sad'?[-1,1]:[0,0],E,h==='sad');
  if(h==='sad'){ q.br([[26,22],[22,24],[17,26.6]],[2,2,1],hr[1]); q.br([[31,22],[36,23.4],[43,27]],[2,2,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[26,24+u],[22,22.4+u],[17,25+u]],[2,2,1],hr[1]); q.br([[31,24+u],[37,22+u],[43,25+u]],[2,2,1],hr[1]); }
  
  if(h==='happy')q.a(20,41,['d..........d','.dDDDDDDDDd.','.dtttttttTd.','..dttttttd..','...ddddd....','....uuu.....'],M); else if(h==='sad')q.a(23,43,['.dddddd.','d..uuu.d','..SSSS..'],M); else q.a(21,42,['d........d','.dddddddd.','..uuuuu...','...SSS....'],M);
  q.ln([[26,48.6],[30,49.6],[34,48.4]],sk[2]);
};
/* ===== Charles Tennant, Glasgow chemist: red-headed, brash, flask and tartan ===== */
PT2.tennant=function(p,q,h){ var sk=ptSk('fair'),hr=ptC('#48081c','#841c1c','#c43c14','#ec6c1c','#ffa038','#ffe080'),co=ptC('#200c3c','#441c6c','#683098','#9050bc','#bc84dc','#ecc8fc'),ve=ptC('#4c2008','#985410','#d09028','#f4c844','#ffe878','#fffcc8'),wh=ptC('#3a2c68','#7878b8','#b8c0e8','#eef0fa','#ffffff','#ffffff'),gn=ptC('#08241c','#0c4430','#1c6c3c','#34945c','#64bc78','#b0e8a8'),gl=ptC('#1c3c6c','#3474a8','#64b0d4','#a0dcec','#d4f8fc','#ffffff'),li=ptC('#245c1c','#48942c','#80c83c','#b4ec58','#e4ff90','#ffffd8'),E=ptEye('#40101c',['#0c1c48','#2858a0','#4c98dc','#b0ecff'],sk),M=ptMo(sk,'#b83c3c','#ec7460','#fcac94'),i,j,m;
  q.X(true); q.jk(co,0,64,59,{r:7,amp:3,max:4}); q.fo([[20,60,1],[48,60,1],[43,74,1],[25,74,1]],ve,{r:5,amp:3}); q.nk(sk,28,43,58); q.fo([[24,49,1],[29,55],[34,61,1],[24,62,1]],wh,{r:3}); q.fo([[47,46,1],[40,54],[34,61,1],[47,61,1]],wh,{r:3,b:2.4});
  m=q.fo([[23,58],[34,62],[47,56],[47,62],[40,65],[44,73],[35,76],[27,73],[31,65],[23,63]],gn,{r:3,amp:3}); for(j=52;j<72;j++)for(i=12;i<52;i++)if(m[j*64+i]&&p.hex(i,j)!==gn[1]){ var a=(i+j)%7===0,b=(i-j+70)%7===0; if(a||b)p.set(i,j,a&&b?'#ffe060':a?'#e84030':'#b02430'); } q.lp(co,0,64,59,20,50);
  q.T(0,0,h==='happy'?0.08:h==='sad'?-0.04:0.04); q.ear(45,29,sk);
  var f=q.face([[21,16],[18,24],[19,30],[17,35],[19,43],[23,49],[28,51.4],[33,51.4],[40,48],[45,41],[46,18],[33,10]],sk);
  p.fn(10,43,46,12,function(x,y){ return f[y*64+x]&&(x+y)%2&&y>45?ptMix(p.hex(x,y),'#e07038',.5):null; });
  q.over(f,sk,4,function(){
    q.L([[43,19],[47,28],[45,38],[39,44]],[7,8,1.6],hr,{hl:[.2,.5],b:-.3});  q.L([[21,18],[17,25],[17,32]],[4,4,1.2],hr);
    [[[31,14],[25,17],[19,17],[15,19]],[[33,13],[24,12],[17,14],[13,13]],[[33,12],[26,8],[20,8],[17,5]],[[36,13],[32,8],[28,6],[25,3]],[[38,13],[39,8],[36,5],[36,2]],[[40,13],[45,9],[46,7],[47,4]],[[42,15],[48,14],[51,14],[54,12]],[[43,19],[50,21],[53,25],[57,24]]].forEach(function(c,i){ q.L(c,[6,8,1],hr,{hl:[.25,.65],s:i,b:i>4?-.3:0}); });
    q.L([[34,13],[29,17],[27,22],[23,24]],[5,5,1],hr,{hl:[.2,.6],s:9}); q.L([[39,14],[36,18],[36,23]],[5,5,1],hr,{hl:[.2,.6],s:10});
  },function(){
    q.bl(f,sk,[[32,34],[39,33.6],[41,36],[34,38]],.3);
    q.a(21,29,['...33..','...34..','..344..','..345..','.3455..','.34555.','3555542','1244332','.12211.'],sk); q.ey(h==='happy'?'joy':'bold',31,17,h==='happy'?28:26,h==='sad'?[1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[26,22],[22,24],[17,26.6]],[3,3,1],hr[1]); q.br([[31,22],[36,23.6],[43,27]],[3,3,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[26,25.4+u],[21,23+u],[16,24.4+u]],[3,3,1],hr[1]); q.br([[31,25+u],[37,21.8+u],[44,24+u]],[3,3,1],hr[1]); }
    
    if(h==='happy')q.a(20,40,['d..........d','.dDDDDDDDDd.','.dttttttTtd.','..dttttttd..','..dmmmmmd...','...dgggd....','....uuu.....'],M); else if(h==='sad')q.a(22,43,['..ddddd..','.d.uuu.d.','..SSSS...'],M); else q.a(21,41,['..........d','.........dd','dddddddddd.','.dtttTdd...','..uuuu.....','...SSS.....'],M);
    q.d(29,49,sk[2]);q.d(29,50,sk[2]);
  }); q.T(0,0,0);
  q.fo([[7,48,1],[12,48,1],[12,56],[18,66],[15,72],[4,72],[1,66],[7,56]],gl,{r:4,amp:3}); q.fo([[4,63,1],[15,63,1],[17,67],[14,71],[5,71],[2,67]],li,{r:4,amp:3,ol:gl[1]}); q.ln([[4,62],[15,62]],li[5]); q.fo([[6,45,1],[13,45,1],[13,49,1],[6,49,1]],ptC('#40180c','#84481c','#c08438','#e8b864','#fce098','#fff8d0'),{r:2}); q.ln([[11,51],[11,57],[14,62]],gl[5]); q.d(8,66,li[5]);q.d(11,68,li[5]);q.d(7,69,li[5]);
};
/* ===== Jean-Baptiste Leroux, silk weaver of Lyon: waxed moustache, goatee, one brow raised ===== */
PT2.leroux=function(p,q,h){ var sk=ptSk('olive'),hr=ptC('#14040e','#2c0a18','#4c1c24','#743430','#ac6440','#f0b478'),co=ptC('#400818','#781428','#ac2c34','#d44c48','#f0846c','#ffc4a0'),ve=ptC('#54305c','#a08098','#dccca8','#f8ecc4','#fffce8','#ffffff'),sl=ptC('#4a2c68','#9080b0','#ccc4dc','#f4f0f4','#ffffff','#ffffff'),bl=ptC('#0c1c50','#1c3c84','#3464b4','#5c94dc','#98c8f8','#e0f4ff'),E=ptEye('#180410',['#1c0608','#4c200c','#8c4c18','#e0a048'],sk),M=ptMo(sk,'#b03038','#e46454','#fca088');
  q.L([[46,34],[53,41],[52,51],[58,59]],[6,9,1.6],hr,{hl:[.3,.6]}); q.L([[47,40],[50,49],[47,57]],[4,6,1.4],hr,{b:-.4}); q.fo([[45,36],[52,35],[53,40],[46,41]],bl,{r:2,amp:3}); q.fo([[51,38],[58,34],[59,41]],bl,{r:2,amp:3});
  q.jk(co,3,61,60); q.fo([[21,60,1],[46,60,1],[41,74,1],[26,74,1]],ve,{r:4,amp:3}); q.nk(sk,29,41,58); q.fo([[25,53],[34,58],[44,51],[46,57],[35,63],[24,59]],sl,{r:3}); q.fo([[33,64],[24,59],[19,65],[24,70]],sl,{r:4}); q.fo([[35,64],[44,58],[49,64],[45,70]],sl,{r:4,b:2.5}); q.fo([[31,65],[37,65],[41,74],[34,72],[28,75]],sl,{r:3}); q.fo([[31,61],[37,61],[37,67],[31,67]],sl,{r:2}); q.ln([[23,63],[29,65]],sl[1]);q.ln([[46,62],[40,65]],sl[1]);
  q.lp(co,3,61,60,18,51);
  q.T(0,0,h==='happy'?-0.09:h==='sad'?0.06:-0.05); q.ear(44,29,sk); q.d(46,39,'#ffe060');q.d(46,40,'#d89020');
  var f=q.face([[22,16],[18,25],[19,30],[18,35],[20,41],[24,47.6],[28,52],[31,52],[37,47],[42,40],[44,33],[45,18],[33,10]],sk);
  q.over(f,sk,4,function(){
    q.L([[42,17],[47,24],[46,35]],[6,6,3],hr,{hl:[.2,.5],b:-.2}); q.L([[36,9],[45,13],[50,23],[49,34]],[4,7,3],hr,{hl:[.15,.4],s:1});
    q.L([[39,12],[30,12],[22,16],[18,23],[21,26]],[5,7,1.4],hr,{hl:[.25,.6],s:2}); q.L([[39,8],[29,7],[20,11],[15,18],[12,18]],[5,7,1.2],hr,{hl:[.25,.6],s:3}); q.L([[40,14],[34,16],[31,21],[34,24]],[4,5,1],hr,{hl:[.2,.6],s:4}); q.L([[37,6],[28,2],[21,5]],[3,5,1],hr,{hl:[.2,.6],s:5}); q.L([[37,6],[45,4],[52,10],[55,10]],[3,5,1],hr,{hl:[.2,.5],s:6});
  },function(){
    q.a(20,28,['.....3.','....33.','....34.','...344.','...345.','..3455.','.34555.','.345542','1244432','.111.1.'],sk); if(h==='happy'){ q.ey('grin',30,17,28,[0,0],E); } else q.ey('man',30,17,27,h==='sad'?[-1,1]:[0,0],E,h==='sad');
    if(h==='sad'){ q.br([[25,22],[21,24],[17,26.4]],[2,2,1],hr[0]); q.br([[30,22],[35,23.4],[41,27]],[2,2,1],hr[0]); } else { q.br([[25,25.4],[21,24],[17,25]],[2,2,1],hr[0]); q.br([[30,h==='happy'?22.6:24],[36,h==='happy'?19.6:20.6],[42,h==='happy'?23:23.4]],[2,3,1],hr[0]); }
     q.bl(f,sk,[[32,34],[39,33.6],[41,36],[34,38]],h==='happy'?.34:.2);
    if(h==='happy')q.a(22,42,['.dDDDDDd','.dttttTd','..dtttd.','...ddd..'],M); else q.a(23,43,h==='sad'?['.dddd..','d.uuu.d']:['......d','.ddddd.','..uuu..'],M);
    q.br([[26,40],[23,41.4],[20.6,h==='sad'?43:41.6],[18.4,h==='sad'?43.6:38.6]],[2,1,1],hr[0]); q.br([[27,40],[31,41.4],[36,h==='sad'?43:41.6],[39,h==='sad'?42:37.6]],[2,2,1],hr[0]); if(h!=='sad'){ q.d(19,38,hr[0]);q.d(38,36.6,hr[0]);q.d(37,37,hr[0]); } q.d(24,41,hr[4]);q.d(30,41,hr[4]);
    q.L([[26.6,47],[26.6,50],[26,54.6]],[3.4,4,1.2],hr,{hl:[.1,.4],ol:sk[2]});
  });
};
/* ===== George Stephenson, railwayman: slate cap, red kerchief, soot on the cheek ===== */
PT2.stephenson=function(p,q,h){ var sk=ptSk('tan'),hr=ptC('#302028','#5c4844','#8c7464','#b49c80','#dcc8a4','#fcf4d4'),ca=ptC('#0c1428','#1c2c44','#344c68','#50708c','#80a4b8','#c4e0e4'),co=ptC('#14201c','#2c3c28','#4c5c38','#6c804c','#98ac6c','#d4e0a0'),ve=ptC('#34100c','#642818','#944828','#bc6c3c','#e09c60','#f8d49c'),wh=ptC('#4a3050','#94809c','#d0c0b4','#f2e8d0','#fffaea','#ffffff'),sc=ptC('#4a0820','#8c1028','#c42c2c','#e8503c','#fc8c5c','#ffc890'),E=ptEye('#2c1018',['#0c2428','#2c5c60','#5ca098','#bcecdc'],sk),M=ptMo(sk,'#a43c38','#dc7050','#f8ac80');
  q.jk(co,-2,66,58,{r:8,amp:3,max:4}); q.fo([[20,60,1],[48,60,1],[43,74,1],[25,74,1]],ve,{r:5,amp:3}); q.nk(sk,26,45,58); q.fo([[23,54],[33,60],[46,52],[49,57],[42,64],[26,64],[21,59]],wh,{r:3}); q.fo([[23,57],[34,62],[47,55],[48,61],[36,67],[24,63]],sc,{r:3,amp:3}); q.fo([[31,63],[38,63],[42,72],[36,71],[31,75],[27,71]],sc,{r:3,amp:3}); q.fo([[31,61],[38,61],[38,66],[31,66]],sc,{r:2}); q.lp(co,-2,66,58,19,51);
  q.T(0,0,h==='happy'?-0.04:h==='sad'?0.05:0); q.ear(46,28,sk);
  var f=q.face([[20,16],[17,24],[18,30],[16,35],[17,43],[20,49],[26,52],[34,52],[42,49],[47,42],[48,18],[33,10]],sk,{jaw:4});
  p.fn(10,42,46,12,function(x,y){ return f[y*64+x]&&(x+y)%2&&(y>45||x>41)?PTDN[p.hex(x,y)]:null; });
  q.over(f,sk,3,function(){
    /* clipped side-whiskers that end in a neat point on the jaw */
    q.L([[47,18],[49,25],[47,31]],[5,6,4],hr,{hl:[.2,.6],b:-.2}); q.L([[45,20],[45.6,28],[44.4,36],[40,41]],[4,6,1.4],hr,{hl:[.15,.5]}); q.L([[47.4,29],[47,36],[44,42]],[3,4,1.2],hr,{hl:[.1,.4],s:1,b:-.4}); q.L([[21,18],[18,22],[18,27]],[3.4,3,1.2],hr,{s:2}); q.L([[31,16],[26,19],[22,20]],[4,3.6,1],hr,{hl:[.2,.6],s:3}); q.L([[39,16],[35,19],[30,21]],[4,3.6,1],hr,{hl:[.2,.6],s:4});
    /* driver's cap: stiff flat top, wide band with a brass button, short lacquered peak */
    var bd=ptC('#1c0c10','#3c1c20','#6c2c28','#a04834','#d07c50','#f8c494'),pk=ptC('#08081c','#141830','#24304c','#3c5474','#7ca4c0','#e4f8fc');
    q.fo([[14,10],[17,3],[28,0],[42,0],[54,5],[56,10],[50,13],[34,12],[19,13]],ca,{r:6,amp:3}); q.ln([[18,5],[29,2],[43,2]],ca[5]); q.ln([[16,10],[33,9.6],[54,9.6]],ca[1]);
    q.fo([[17,11,1],[34,12.4],[51,10.6,1],[50.6,17,1],[34,18.4],[17.6,17,1]],bd,{r:3,amp:2.6}); q.ln([[18,12.6],[34,13.6],[50,12]],bd[5]); q.ln([[18,16],[34,17],[50,15.6]],bd[1]); q.fo(q.el(26,14.6,2,2),RP.brass,{r:2,ol:'#4a2010',max:5});
    q.fo([[12,19],[17,16.6],[27,17],[37,18],[39,20],[31,21.6],[20,22],[13,21.4]],pk,{r:3,b:2.4,amp:3}); q.ln([[15,18.6],[22,18],[31,18.6]],pk[5]);
  },function(){
    q.a(20,28,['....33..','....34..','...344..','...345..','..3455..','..34553.','.3455542','.3555542','12444321','.111111.'],sk); q.ey(h==='happy'?'joy':'man',31,17,h==='happy'?28:27,h==='sad'?[-1,1]:[0,0],E,h==='sad'); q.ln([[42,31],[45,30]],sk[2]);q.ln([[42,33],[45,34]],sk[2]);
    if(h==='sad'){ q.br([[26,22.6],[22,24.4],[17,26.6]],[3,3,1],hr[1]); q.br([[31,22.6],[36,24],[43,27]],[3,3,1],hr[1]); } else { var u=h==='happy'?-1:0; q.br([[26,25.4+u],[22,23.4+u],[16,24.4+u]],[3,3,1],hr[1]); q.br([[31,25.4+u],[37,22.8+u],[44,24.6+u]],[3,3,1],hr[1]); }
     q.ln([[31,38],[34,43]],sk[2]);
    q.ln([[31,34],[35,35.4],[39,34]],sk[2]);
    if(h==='happy')q.a(20,41,['d.........d','.dDDDDDDDd.','.dttttTttd.','..dttttd...','...dddd....','...SSSS....'],M); else if(h==='sad')q.a(22,43,['.dddddd.','d..uuu.d','..SSSS..'],M); else q.a(21,43,['.DDDDDDD.','ddddddddd','..uuuu...','..SSSS...'],M);
    q.d(27,49,sk[1]);q.d(27,50,sk[1]);q.d(27,51,sk[1]);
  });
};
SPX.pt={w:64,h:72,ox:32,oy:72,n:1,draw:function(p,f,o){ o=(o||'john:calm').split(':'); var F=PT2[o[0]],q; if(!F)return; q=ptKit2(p); F(p,q,o[1]||'calm'); q.out(); q.look.forEach(function(e){ e.vis=e.px.filter(function(c){return p.hex(c[0],c[1])===c[2];}).length/e.px.length; }); PTLOOK[o.join(':')]=q.look; }};
/* ---- page side: <img> with a cached data URL. The picture itself is transparent (strangers become clean silhouettes); the warm backdrop is CSS ---- */
var PTURL={};
function ptUrl(k,mood){ if(k==='u_merch')k='merchant'; mood=mood==='happy'||mood==='sad'?mood:'calm'; var id=k+':'+mood; if(!PTURL[id]){ if(PT2[k]){ PTURL[id]=spx('pt',0,id).toDataURL(); delete SPXC['pt|0|'+id]; } else if(typeof NPORT!=='undefined'&&NPORT[k])PTURL[id]='data:image/png;base64,'+(NPORT[k][mood]||NPORT[k].calm); else return ''; } return PTURL[id]; }
function portrait(k,mood,cls){ var u=ptUrl(k,mood); return '<img class="'+(cls||'portrait')+'" alt=""'+(u?' src="'+u+'"':'')+'>'; }
/* whole-number scale for 64x72 art, so that every pixel stays square */
if(typeof document!=='undefined'&&document.head)(function(){ var s=document.createElement('style'); s.textContent=
  '.portrait,.fport{box-sizing:content-box;object-fit:contain;background:radial-gradient(circle at 36% 30%,#8a6f4e 0,#6b5140 45%,#46343a 100%)}'+
  '.npcdlg .portrait{width:128px;height:144px}.fport{width:64px;height:72px}.fcard.unk .fport{filter:brightness(0);background:none}'+
  '@media(max-width:560px){.portrait,.npcdlg .portrait{width:128px;height:144px}}'; document.head.appendChild(s); })();
/* ---- third mood: 'sad' after an unwelcome gift, a declined confession, a failed trial or lost contraband. Game rules stay in their own files; only the mood is replaced afterwards ---- */
if(typeof giveNpc==='function')(function(){ var give=giveNpc,love=loveAnswer,demo=invDemoEnd,act=invAct;
  giveNpc=function(k,t,rot){ var was=relOf(k).gd,tier=giftTier(k,t,rot),v=give(k,t,rot); if(was!==S.day&&relOf(k).gd===S.day&&(tier==='dis'||tier==='rot'))NMOOD='sad'; return v; };
  loveAnswer=function(k,v){ var free=!S.love.p,r=love(k,v); if(free&&!+v){ NMOOD='sad'; renderDlg(); } return r; };
  invDemoEnd=function(m){ var r=demo(m); if(INVMOOD==='calm')INVMOOD='sad'; return r; };
  invAct=function(a){ var v=invVisitor(),b=v&&invS(v.id).sban,r=act(a); if(a==='smug'&&v&&invS(v.id).sban!==b){ INVMOOD='sad'; if(DLG)renderDlg(); } return r; };
})();
