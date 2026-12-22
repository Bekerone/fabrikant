/* ---------- the two mills, building lots, water wheels, smoke, and the hooks that put houses on the map ---------- */
function hsStack(p,cx,y,w,h,r){ for(var j=0;j<h;j++){ var hw=(w>>1)-(j<h*0.45?1:0); for(var i=-hw;i<=hw;i++){ var u=i/hw; var row=j>>2,q=(i+60+(row%2)*3)%6,c=j%4===3||q===5?hM(r[3],r[2],0.95):r[3]; p.set(cx+i,y+j,u<-0.6?hM(c,r[4],0.7):u<0.35?c:hM(c,r[1],0.38)); } } [[0,4],[9,2]].forEach(function(b){ var hw=w>>1; p.rect(cx-hw-1,y+b[0],hw*2+3,b[1],r[4]); p.rect(cx+2,y+b[0],hw,b[1],r[3]); p.rect(cx-hw-1,y+b[0]+b[1],hw*2+3,1,r[1]); }); p.rect(cx-(w>>1)+1,y,(w>>1)*2-1,1,r[1]); }
/* tooth of the saw roof: a pane of glass and one quiet slate slope */
function hsTooth(p,x,y,w,h,lit,r){ var g=lit?RP.glow:RP.glass; for(var j=0;j<h;j++){ var t=j/(h-1),a=Math.round(5*(1-t)),b=Math.round(11+(w-12)*t); for(var i=a;i<=b;i++){ var k=i-a,c; if(k<11)c=k<1||j<2?HR.white[4]:k===10?HR.white[2]:j===13?HR.white[3]:((k+j)%26<4?g[5]:g[3]); else c=j<2?r[5]:hsTile(i,j-2,r,6,8,3); if(i===b&&k>10)c=r[4]; p.set(x+i,y+j,c); } } }
/* the player's mill: 8x5, door tile 4: saw roof, four windows, the gate */
SPX.h_mill={w:158,h:120,ox:14,oy:110,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=128,b=110,i,cx=x+72,r=RP.brick,s=HR.cream;
  hsStack(p,x+14,b-104,13,50,r); for(i=0;i<4;i++)hsTooth(p,x+i*32,b-80,32,28,lit,RP.roofS);
  hsWall(p,x,b-52,W,52,r,{kind:'brick',seed:9}); hsBase(p,x,b,W,5); p.rect(x-3,b-53,W+6,5,s[4]); p.rect(x-3,b-53,W+6,1,s[5]); p.rect(x-3,b-49,W+6,1,s[2]); hsShade(p,x,b-48,W,3);
  [9,33,92,110].forEach(function(q){ hsWin(p,x+q,b-38,14,26,{lit:lit,ah:7,my:12,fr:HR.cream}); });
  p.ell(cx,b-24,15,14,function(X,Y){ return Y<=b-24?s[4]:null; }); p.rect(cx-15,b-24,31,24,s[4]); p.rect(cx+13,b-24,3,24,s[2]); p.ell(cx,b-24,12,11,function(X,Y){ return Y<=b-24?RP.roofG[3]:null; }); p.rect(cx-12,b-24,25,24,RP.roofG[3]); p.rect(cx+10,b-24,3,24,RP.roofG[2]); for(i=-12;i<13;i++)if(i%4===0)p.rect(cx+i,b-22,1,22,hM(RP.roofG[2],RP.roofG[1],0.4)); p.rect(cx,b-35,1,35,RP.roofG[0]); p.rect(cx-12,b-7,25,2,RP.iron[2]); p.rect(cx-12,b-24,25,2,RP.roofG[2]); p.rect(cx-4,b-14,2,3,RP.gold[4]); p.rect(cx+3,b-14,2,3,RP.gold[4]);
  hsDisc(p,cx,b-51,10,RP.gold,'#fffaf0',function(t){ pxIcon(t,'spool',cx-4,b-55); });
  hsStep(p,cx-14,b,29); hsOut(p); hsGrass(p,x,x+54,b,3); hsGrass(p,x+92,x+126,b,4); pxCast(p,x,b,W,44,8); }};

/* Graves' mill, 7x4, gate at x = 56: dark, tall, sharp. o: stage 1..3 or own; plus lit */
SPX.h_graves={w:136,h:108,ox:10,oy:98,opts:['1','2','3','own','3lit','ownlit'],draw:function(p,f,o){ o=o||'1'; var own=o.indexOf('own')>=0,lit=o.indexOf('lit')>=0,st=own?3:+o.charAt(0),x=10,W=112,b=98,cx=x+56,i,r=own?hMix(RP.brickD,RP.brick,0.45):HR.grim,sl=own?RP.roofS:hMix(RP.iron,RP.roofS,0.35),s=own?HR.cream:RP.stone,g=function(d){ return d*0.8; };
  if(st>=2)hsStack(p,x+13,b-79,11,30,r); hsStack(p,x+98,b-87,13,38,r);
  hsWall(p,x,b-46,W,46,r,{kind:'brick',seed:4}); hsShade(p,x,b-42,W,4);
  hsRoof(p,x-5,b-65,W+10,24,sl,{L:function(t){ return 9*(1-t); },seed:6});
  if(st>=3){ p.rect(cx,b-87,1,10,RP.iron[2]); for(i=0;i<13;i++){ var y=b-87+(i%8>3?1:0); p.rect(cx+1+i,y,1,i>9?5:7,own?RP.roofG[i%8>3?3:4]:RP.red[i%8>3?2:3]); } }
  hsGW(p,cx,b-75,25,25,g,b,r,{kind:'brick',seed:17}); for(i=-26;i<=26;i++){ var y0=b-78+Math.round(g(Math.abs(i))); p.rect(cx+i,y0,1,4,s[4]); p.set(cx+i,y0,s[5]); p.set(cx+i,y0+3,s[2]); p.dark(cx+i,y0+4,1,2,0.25); }
  p.rect(cx-25,b-56,1,56,r[4]); p.rect(cx+23,b-54,3,54,r[2]); hsBase(p,x,b,W,5,s);
  [6,20,82,96].forEach(function(q){ hsWin(p,x+q,b-36,11,24,{lit:lit,ah:own?5:0,my:own?10:8,fr:own?HR.cream:RP.stone,nosill:!own}); if(!own&&!lit)p.dark(x+q+2,b-34,7,20,0.3); });
  hsAdd(p,function(t){ t.rect(cx-14,b-55,29,14,own?RP.gold[3]:RP.iron[3]); t.rect(cx-12,b-53,25,10,own?RP.roofG[2]:'#2b1c35'); pxIcon(t,'spool',cx-4,b-53); });
  var d=own?RP.roofG:hMix(RP.woodG,RP.brickD,0.35); p.rect(cx-13,b-33,27,33,s[3]); p.rect(cx-13,b-33,27,1,s[5]); p.rect(cx+11,b-32,3,32,s[2]); p.rect(cx-10,b-30,21,30,d[3]); p.rect(cx+8,b-30,3,30,d[2]); for(i=-10;i<11;i++)if(i%4===0)p.rect(cx+i,b-28,1,28,hM(d[2],d[1],0.4)); p.rect(cx,b-30,1,30,d[0]); p.rect(cx-10,b-30,21,2,d[1]); if(!own){ p.rect(cx-10,b-23,21,2,RP.iron[2]); p.rect(cx-10,b-9,21,2,RP.iron[2]); } p.rect(cx-3,b-16,2,3,RP.gold[3]); p.rect(cx+2,b-16,2,3,RP.gold[3]);
  hsStep(p,cx-13,b,27); hsOut(p); if(own){ hsGrass(p,x,x+40,b,3); hsGrass(p,x+72,x+110,b,5); } pxCast(p,x,b,W,40,8); }};

/* empty lot: rail fence and a board with a coin; and the building site */
SPX.h_lot={w:136,h:98,ox:4,oy:92,opts:['','site'],draw:function(p,f,o){ var x=4,b=92,W=128,i,j,r=RP.wood,t=b-80,cx=x+64;
  function post(X,Y,h){ p.rect(X,Y,3,h,r[4]); p.rect(X+2,Y,1,h,r[2]); p.rect(X,Y,3,1,r[5]); }
  function rail(X,Y,w){ p.rect(X,Y,w,1,r[5]); p.rect(X,Y+1,w,1,r[3]); }
  if(o==='site'){ var d=RP.dirt,st=HR.stone;
    p.fn(x+4,t+8,120,68,function(X,Y,u,v){ var e=Math.min(u,119-u,v*1.4,(67-v)*1.4); return e<ph(X>>2,Y>>2,3)*7?null:ph(X>>2,Y>>1,8)<0.14?hM(d[2],d[1],0.5):e<10?d[3]:d[2]; });
    p.rect(x+15,t+17,98,49,d[0]); hsWall(p,x+17,t+20,94,46,st,{kind:'stone',seed:12}); p.rect(x+17,t+20,94,1,st[5]); p.rect(x+17,t+63,94,3,st[1]);
    p.rect(x+26,t+29,76,26,d[3]); p.rect(x+26,t+29,76,3,d[1]); p.rect(cx-10,t+54,22,20,d[3]); p.rect(cx-10,t+54,1,12,d[1]);
    [[4,4],[122,4],[4,68],[122,68]].forEach(function(q){ post(x+q[0],t+q[1],9); }); p.rect(x+7,t+6,115,1,HR.white[4]); p.rect(x+7,t+70,115,1,HR.white[4]);
    hsAdd(p,function(q){ for(j=0;j<3;j++){ q.rect(x+36+j%2*3,t+47-j*5,40,2,HR.honey[5]); q.rect(x+36+j%2*3,t+49-j*5,40,3,HR.honey[j%2?3:2]); } });
  } else {
    [0,b-10-t].forEach(function(q){ rail(x,t+q+2,W); rail(x,t+q+6,W); for(i=0;i<=W;i+=32)post(x+Math.min(i,W-3),t+q,11); }); [x,x+W-3].forEach(function(X){ p.rect(X,t+11,1,59,r[4]); p.rect(X+1,t+11,1,59,r[2]); post(X,t+35,11); });
    post(cx-9,t+44,14); post(cx+7,t+44,14); hsWall(p,cx-15,t+22,31,23,HR.honey,{kind:'board',seed:3}); p.rect(cx-15,t+22,31,1,HR.honey[5]); p.rect(cx-15,t+43,31,2,HR.honey[2]); p.ell(cx,t+33,8,8,RP.gold[3]); pxIcon(p,'coin',cx-4,t+29);
    hsOut(p); pxTufts(p,cx-13,cx+14,t+58,6,0.5); pxTufts(p,x+10,x+118,t+66,5,0.07); pxTufts(p,x+10,x+118,t+30,2,0.05); }
}};

/* water wheel, 6 frames cover one paddle step. The lower part sits in the river */
SPX.h_wwheel={w:34,h:34,ox:16,oy:16,n:6,draw:function(p,f){ var cx=15,cy=16,r=8,a0=f/6*Math.PI/4,k,q,a;
  p.ell(cx+3,cy,r-1,r-1,RP.wood[0]); p.ring(cx+3,cy,r-1,RP.wood[2],1);
  for(k=0;k<8;k++){ a=a0+k*Math.PI/4; var ux=Math.cos(a),uy=Math.sin(a),X=cx+ux*r,Y=cy+uy*r; for(q=-2;q<=3;q++){ var bx=Math.round(X-uy*0+ux*q*0.75),by=Math.round(Y+uy*q*0.75); p.rect(bx,by,4,2,q>2&&uy>0?RP.water[4]:RP.woodG[q>1?4:3]); if(q>1)p.set(bx,by,RP.woodG[5]); } }
  p.ell(cx,cy,r-2,r-2,INK);
  for(k=0;k<8;k++){ a=a0+k*Math.PI/4; for(q=2;q<r-1;q++){ X=Math.round(cx+Math.cos(a)*q); Y=Math.round(cy+Math.sin(a)*q); p.set(X,Y+1,RP.wood[1]); p.set(X,Y,RP.wood[k%2?4:5]); } }
  p.ring(cx,cy,r-1,function(x,y,u,v){ return u+v<-0.3?RP.wood[5]:u+v>0.7?RP.wood[2]:RP.wood[4]; },1); p.ring(cx,cy,r-2,function(x,y,u,v){ return u+v<0.2?RP.wood[3]:RP.wood[2]; },1);
  p.ell(cx,cy,2,2,RP.iron[1]); p.ell(cx,cy,1,1,RP.iron[3]); p.set(cx-1,cy-1,RP.iron[5]); p.set(cx,cy,RP.brass[4]);
  p.outline();
  /* river covers the lowest paddles; foam where they dip */
  for(q=cy+7;q<p.h;q++)for(X=0;X<p.w;X++)if(p.has(X,q))p.set(X,q,q>cy+9?RP.water[1]+'cc':RP.water[2]+'99');
  for(X=5;X<27;X++){ var n=ph((X+f*3)>>1,f,7),y0=cy+7+Math.round(Math.sin(X*0.8+f)*0.8); if(n>0.35){ p.set(X,y0,RP.water[5]); if(n>0.7){ p.set(X,y0+1,RP.water[4]); p.set(X+1,y0+2,RP.water[4]); } } }
  for(k=0;k<6;k++){ var u=((f/6+k/6)%1),sx=k%2?cx+9+Math.round(u*4):cx-9-Math.round(u*4); p.set(sx,cy+6-Math.round(Math.sin(u*3.14)*(5+k%3*2)),RP.water[k%3?5:4]); } }};
/* pier with a bearing that carries the wheel shaft */
SPX.h_pier={w:12,h:16,ox:3,oy:8,draw:function(p){ p.rect(1,4,9,11,RP.stoneW[3]); p.rect(8,4,2,11,RP.stoneW[2]); p.rect(1,4,9,1,RP.stoneW[5]); p.rect(3,1,6,4,RP.wood[3]); p.rect(3,1,6,1,RP.wood[5]); p.ell(6,7,2,2,RP.iron[1]); p.set(5,6,RP.iron[4]); hsOut(p); }};
/* smoke puffs: 6 ages, options: '' light, 'd' coal */
SPX.h_puff={w:16,h:16,ox:8,oy:8,n:6,opts:['','d'],draw:function(p,f,o){ var R0=[2,3,4,5,6,6][f],A=['d8','bb','90','68','44','24'][f],c=o==='d'?['#5c5468','#7d7486','#a39aa4']:['#b9b2c4','#ddd8dc','#fbf6ee'],b=[[8,8,R0*0.85+0.2],[8-R0*0.5,8.2+R0*0.15,R0*0.62+0.3],[8+R0*0.55,7.6+R0*0.1,R0*0.6+0.3],[8+R0*0.15,8-R0*0.42,R0*0.66]],x,y,k;
  for(y=0;y<16;y++)for(x=0;x<16;x++){ var q=-1,l=0; for(k=0;k<4;k++){ var u=(x-b[k][0])/b[k][2],v=(y-b[k][1])/b[k][2],d=u*u+v*v; if(d<=1){ q=k; l=Math.max(l,-(u*0.5+v)+0.2*(1-d)); } } if(q<0)continue; if(f>3&&ph(x>>1,y>>1,f)<(f-3)*0.2)continue; p.set(x,y,(l>0.55?c[2]:l>0.05?c[1]:c[0])+A); } }};
function smoke(x,y,t,o){ var n=6; for(var i=0;i<n;i++){ var u=(t*0.17+i/n)%1,k=Math.floor(t*0.17+i/n),w=ph(k,i,3); spr('h_puff',x+u*u*13+Math.sin(u*7+i*2+w*3)*2,y-1-u*30-w*2,Math.min(5,Math.floor(u*6.2)),o||''); } }

/* ---- universal house (intro and anything else): size and colours come from the caller ---- */
var HRK=['roofR','roofB','roofG','roofP','roofY','roofT','roofS','roofW'],HWK=['plast','stoneW','wool','woodP'];
function hNear(c,ks,at){ if(!c)return ks[0]; var p=pc(c),b=ks[0],m=1e9; ks.forEach(function(k){ var q=pc(RP[k][at]),d=Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2]); if(d<m){m=d;b=k;} }); return b; }
SPX.h_any={w:function(o){ return +o.split(',')[0]*16+28; },h:function(o){ return +o.split(',')[1]*16+36; },ox:12,oy:0,opts:['5,4,2,roofR,plast,1,,'],draw:function(p,f,o){ var a=o.split(','),bw=+a[0],bh=+a[1],dr=+a[2],r=RP[a[3]],w=a[4]==='plast'?HR.cream:RP[a[4]],lit=a[6]==='1',x=12,W=bw*16,b=bh*16+28,wh=Math.round(bh*16*0.55),rh=bh*16-wh+6,dx=x+dr*16+8,n,g=function(d){ return d*1.2; };
  hsWall(p,x,b-wh,W,wh,w,{kind:a[4]==='woodP'?'board':a[4]==='stoneW'?'stone':'',seed:bw}); hsBase(p,x,b,W,4); hsShade(p,x,b-wh+2,W,3); if(a[5]==='1')hsChim(p,x+W-20,b-wh-rh-8,11,20); hsRoof(p,x-6,b-wh-rh+2,W+12,rh,r,{seed:bw+bh});
  if(bw>5&&rh>30){ hsGW(p,dx,b-wh-rh+10,16,16,g,b-wh+3,w,{}); hsChev(p,dx,b-wh-rh+7,20,20,g,9,r,{seed:1}); }
  var lw=dr*16-6,rw=(bw-dr-1)*16-6; if(lw>13){ n=Math.min(18,lw-4); hsWin(p,x+((lw-n)>>1)+1,b-31,n,16,{lit:lit}); } if(rw>13){ n=Math.min(18,rw-4); hsWin(p,x+W-rw+((rw-n)>>1)+1,b-31,n,16,{lit:lit}); }
  hsDoor(p,dx-8,b-29,16,29,RP.woodR,{lit:lit}); hsStep(p,dx-11,b,22); if(a[7])hsSign(p,dx-7,b-wh-14,15,a[7]);
  hsOut(p); hsGrass(p,x,dx-12,b,3); pxCast(p,x,b,W,34); }};
function drawHouse(bx,by,bw,bh,o,t){ o=o||{}; var k=[bw,bh,o.door||0,hNear(o.roof&&o.roof[0],HRK,2),hNear(o.wall,HWK,3),o.chim?1:0,o.lit?1:0,o.icon||''].join(','); spr('h_any',bx*T,by*T-28,0,k); if(o.chim)smoke(bx*T+bw*T-15,(by+bh)*T-Math.round(bh*16*0.55)-(bh*16-Math.round(bh*16*0.55)+6)-9,t); }
function signIcon(k,x,y){ if(HICO[k])spr('hico',x,y,0,k); }
function drawWaterWheel(cx,cy,t){ spr('h_wwheel',cx,cy,((Math.floor(t*7)%6)+6)%6); }

/* ---- hooks ---- */
/* evening windows: someone at home (homeLit), otherwise a lamp burns till a different hour in every house */
function hEve(k,i){ var h=curHour(); return homeLit(k)||(h>=18.5&&h<22.2+((i||0)*7%5)*0.35); }
function hPool(x,y,rx,ry){ ctx.fillStyle='rgba(255,196,92,0.16)'; for(var k=0;k<2;k++){ var a=k?rx*0.6:rx,b=k?ry*0.6:ry; for(var j=0;j<=b;j++){ var w=Math.round(a*Math.sqrt(1-(j/(b+0.3))*(j/(b+0.3)))); ctx.fillRect(Math.round(x-w),Math.round(y+j),w*2,1); } } }
function hPut(name,bx,by,bh,o,sm,t,dx){ var x=bx*T,y=(by+bh)*T; spr(name,x,y,0,o||''); if(o&&String(o).indexOf('lit')>=0)hPool(x+dx,y+3,13,9); if(sm)smoke(x+sm[0],y+sm[1],t,sm[2]); }
function homeOpt(){ var r=S.rep,o=(r.roof?'':'R')+(r.loom?'':'W')+(r.floor?'':'F'); return o+(r.loom&&hEve('HOME',4)?'lit':''); }
function drawRuin(bx,by,bw,bh){ var o=homeOpt(); spr('h_home',bx*T,(by+bh)*T,0,o); if(o.indexOf('lit')>=0)hPool((bx+2.5)*T,(by+bh)*T+3,13,9); }
function drawShop(bx,by,t){ hPut('h_shop',bx,by,5,hEve('SH',1)?'lit':'',null,t,24); }
function drawCafe(bx,by,t){ hPut('h_cafe',bx,by,5,hEve('CFin',3)?'lit':'',[65,-102],t,40); }
function drawClub(bx,by,t){ hPut('h_club',bx,by,4,casOpen()?'lit':'',null,t,40); if(casOpen())hPool(bx*T-4,(by+4)*T+1,9,5); }
function drawFactoryBld(bx,by,bw,bh,door,t){ var l=curHour(); hPut('h_mill',bx,by,5,l>=18.5&&l<23.5?'lit':'',[14,-105],t,72); }
/* ---- the repair scene: scaffolding goes up, the new house appears board by board from the ground, the ruin leaves from the top ---- */
function drawHouseAnim(t){
  var p=animProg(),s=SPX.h_home,x=(3+VL.home[0])*T,y=(8+VL.home[1])*T,X=x-s.ox,Y=y-s.oy,h=s.h,cut=Math.round(h*(1-p)),A=ANIM.t,i,k;
  var a=spx('h_home',0,'RWF'),b=spx('h_home',0,'');
  if(cut>0)ctx.drawImage(a,0,0,s.w,cut,X,Y,s.w,cut);
  if(cut<h){ for(i=0;i<s.w;i+=8){ var c=Math.max(0,Math.min(h,cut+(p>0&&p<1?Math.round(ph(i,1,5)*8-4):0))); if(c<cut)ctx.drawImage(b,i,c,8,h-c,X+i,Y+c,8,h-c); else { if(c>cut)ctx.drawImage(a,i,cut,8,c-cut,X+i,Y+cut,8,c-cut); ctx.drawImage(b,i,c,8,h-c,X+i,Y+c,8,h-c); } } }
  if(p>=1)smoke(x+81,y-102,t);
  /* scaffolding rises from the ground and is taken down the same way */
  var sc=A<0.8?A/0.8:A>ANIM.dur-0.9?Math.max(0,(ANIM.dur-A)/0.9):1;
  if(sc>0){ var g=spx('h_scaf',0),gh=Math.round(g.height*sc); ctx.drawImage(g,0,g.height-gh,g.width,gh,x-16,y-106+g.height-gh,g.width,gh); }
  if(p>0&&p<1){
    for(i=0;i<9;i++){ var u=(A*1.3+i*0.37)%1; spr('h_puff',x+4+((i*29+7)%92),Y+cut+4+((i*7)%9)-Math.round(u*9),Math.min(5,1+Math.floor(u*5)),''); }
    for(i=0;i<3;i++){ var d=Math.floor(A*7+i)%4<2,hx=x+14+i*33,hy=Math.max(Y+18,Math.min(y-14,Y+cut+(i-1)*3)); spr('h_hammer',hx,hy,d?1:0); if(d)for(k=0;k<3;k++)R(hx+3+k*3-(k===1?1:0),hy+5-k%2*2,1,1,RP.glow[5]); }
    for(i=0;i<8;i++){ u=(A*0.9+i*0.13)%1; R(x+6+((i*41)%88)+u*4,Y+cut+u*u*46,2,1,RP.woodP[i%2?5:3]); }
  }
  if(p>=0.85)for(i=0;i<10;i++){ var q=(A*2+i*0.7)%1.4; if(q<0.6)spr('h_spark',x+4+((i*37)%88),y-84+((i*23)%72),q<0.2||q>0.4?0:1); }
}
SPX.h_hammer={w:18,h:18,ox:6,oy:12,n:2,draw:function(p,f){ if(f)p.art(0,4,['..kkk........','.kwggk.......','.kwggkkkkkkkk','.kwggbbbbbbbk','.kwggkkkkkkkk','.kwgdk.......','.kwgdk.......','..kkk........'],{k:INK,w:RP.iron[5],g:RP.iron[4],d:RP.iron[2],b:RP.wood[4]}); else p.art(2,1,['.kkkkkk..','kwwwwwgk.','kggggddk.','.kkkbkkk.','...kbk...','...kbk...','....kbk..','....kbk..','....kbk..','.....kbk.','.....kbk.','.....kkk.'],{k:INK,w:RP.iron[5],g:RP.iron[4],d:RP.iron[2],b:RP.wood[4]}); }};
SPX.h_spark={w:9,h:9,ox:4,oy:4,n:2,draw:function(p,f){ var c=RP.gold[5]; p.set(4,4,'#fffdf0'); [[0,1],[1,0],[0,-1],[-1,0]].forEach(function(q){ for(var i=1;i<=(f?4:2);i++)p.set(4+q[0]*i,4+q[1]*i,i>2?RP.gold[4]:c); }); if(f){ p.set(3,3,c);p.set(5,5,c);p.set(3,5,c);p.set(5,3,c); } }};
