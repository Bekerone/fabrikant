/* ---------- factory floor: machines, track, shafts, status lamps, guide scenes, tool icons ----------
   Machine sprites are 20x32 with the anchor at (2,16): the cell is x 2..17, y 16..31, everything above sticks up over the cell behind. */
var MMS='#26143458';
/* contact shadow: only on empty pixels */
function mmSh(p,x,y,w,h){ for(var j=y;j<y+(h||1);j++)for(var i=x;i<x+w;i++)if(!p.has(i,j)&&i<p.w&&j<p.h&&i>=0)p.set(i,j,MMS); }
function mmPost(p,x,y,w,h,r,k){ k=k||3; p.rect(x,y,w,h,r[k]); p.rect(x,y,1,h,r[k+1]); p.rect(x+w-1,y,1,h,r[k-2]); if(w>3)p.rect(x+w-2,y,1,h,r[k-1]); p.rect(x,y,w,1,r[Math.min(5,k+2)]); }
function mmBeam(p,x,y,w,h,r,k){ k=k||3; p.rect(x,y,w,h,r[k]); p.rect(x,y,w,1,r[Math.min(5,k+2)]); if(h>2)p.rect(x,y+h-1,w,1,r[k-2]); if(h===2)p.rect(x,y+1,w,1,r[k-1]); }
/* bobbin / cop 3 wide: thread ramp r, wooden flanges */
function mmBob(p,x,y,h,r,tw){ p.rect(x,y,3,h,r[3]); p.rect(x,y,1,h,r[5]); p.rect(x+2,y,1,h,r[1]); for(var j=(tw||0)%2;j<h;j+=2)p.set(x+1,y+j,r[4]); }
/* spoked wheel, pixel-exact: a = frame, n = frames per spoke step */
function mmWheel(p,cx,cy,r,rim,sp,hub,a,o){ o=o||{}; var k,q,ns=o.ns||4;
  p.ring(cx,cy,r,INK,1); p.ring(cx,cy,r-1,function(x,y,u,v){ return u+v<-0.5?rim[5]:u+v<0.5?rim[4]:rim[2]; },o.th||1); if(o.fill)p.ell(cx,cy,r-1-(o.th||1),r-1-(o.th||1),o.fill);
  for(k=0;k<ns;k++){ var b=a+k*Math.PI*2/ns; for(q=1;q<r-(o.th||1)-0.4;q+=0.5)p.set(Math.round(cx+Math.cos(b)*q),Math.round(cy+Math.sin(b)*q),sp); }
  p.set(cx,cy,hub[5]); p.set(cx+1,cy,hub[3]); p.set(cx,cy+1,hub[3]); p.set(cx+1,cy+1,hub[1]); }
/* ---- cargo: 14x12, stands on its bottom edge. o: 'wool' 'yarn' 'cloth' + flags w p f ---- */
function mmCargo(p,x,y,o){ var t=o.split('|')[0],fl=o.split('|')[1]||'',f=fl.indexOf('f')>=0,w=fl.indexOf('w')>=0,pt=fl.indexOf('p')>=0,r,i,j,c;
  if(t==='wool'){ r=RP.wool; p.art(x,y,[
    '...ooo.ooo....','..o554o543oo..','.o55444544s3o.','o554s43444s33o','o544s44434s32o','o444s34343s22o','o4sssssssssssss'.slice(0,13)+'o','o434s33332s22o','.o33s23222s2o.','..oooooooooo..'],
    {o:INK,5:r[5],4:r[4],3:r[3],2:r[2],1:r[1],s:RP.wood[3]}); }
  else if(t==='yarn'){ r=f?['#5c4a1e','#8d7a2c','#bfa83e','#e2cc62','#f4e694','#fffbd4']:RP.yarn;
    /* twisted hank with a paper band */
    p.art(x,y,['..oooo..oooo..','.o4554oo5443o.','o455443344332o','o554433544332o','o54433554332oo'.slice(0,13)+'o','o44335544322oo'.slice(0,13)+'o','o43355443321oo'.slice(0,13)+'o','o33544332221oo'.slice(0,13)+'o','.o3322oo2211o.','..oooo..oooo..'],{o:INK,5:r[5],4:r[4],3:r[3],2:r[2],1:r[1]});
    for(i=1;i<13;i++)for(j=1;j<9;j++){ if(p.hex(x+i,y+j)===INK)continue; if((i+j*2)%5===0)p.set(x+i,y+j,r[1]); }
    p.rect(x+6,y+1,2,8,f?RP.red[3]:RP.plast[4]); p.rect(x+7,y+1,1,8,f?RP.red[2]:RP.plast[2]); p.rect(x+6,y,2,1,INK); p.rect(x+6,y+9,2,1,INK); }
  else{ r=w?['#5c6a94','#93a0c4','#c3cde2','#e6ebf2','#f8faf8','#ffffff']:pt?RP.red:RP.cloth;
    p.rect(x+3,y,10,10,INK); p.rect(x+13,y+1,1,8,INK); for(j=0;j<8;j++)p.rect(x+3,y+1+j,10,1,r[[4,5,4,3,3,3,2,1][j]]); p.rect(x+12,y+2,1,7,r[1]);
    if(pt){ c=RP.gold; for(i=5;i<13;i++)for(j=1;j<8;j++){ var q=(i+j)%4===0,z=(i-j+16)%4===0; if(q&&z)p.set(x+i,y+1+j-0,c[5]); else if(q||z)p.set(x+i,y+1+j-0,c[3]); } if(w)for(i=5;i<13;i++)for(j=1;j<8;j++)if((i+j)%4&&(i-j+16)%4)p.set(x+i,y+1+j,r[4]); }
    else { p.rect(x+8,y+1,2,8,w?RP.cloth[3]:RP.wool[4]); p.rect(x+9,y+1,1,8,w?RP.cloth[2]:RP.wool[2]); }
    /* rolled end */
    p.art(x,y,['..ooo.','.o444o','o45554','o5ddd5','o5d5d5','o5d5d4','o5dd54','o45544','.o444o','..ooo.'],{o:INK,5:r[5],4:r[4],d:r[1]}); }
}
SPX.mm_cargo={w:16,h:13,ox:8,oy:12,opts:['wool'],draw:function(p,f,o){ mmCargo(p,1,2,o||'wool'); if((o||'').split('|')[1]&&o.split('|')[1].indexOf('f')>=0)p.art(11,0,['..y..','..y..','yywyy','..y..','..y..'],{y:RP.gold[5],w:'#ffffff'}); }};
/* loaded trolley: cargo in a low iron-bound tub. anchor = centre of the cell (8,8) */
SPX.mm_cart={w:18,h:20,ox:9,oy:13,opts:['wool'],draw:function(p,f,o){ o=o||'wool'; mmCargo(p,2,1,o); var w=RP.wood,i=RP.iron;
  p.rect(1,9,16,7,INK); p.rect(2,10,14,1,w[5]); p.rect(2,11,14,3,w[3]); p.rect(2,13,14,1,w[2]); p.rect(2,14,14,1,i[2]); [2,8,15].forEach(function(x){ p.rect(x,10,1,4,i[4]); p.set(x,13,i[2]); });
  [3,11].forEach(function(x){ p.rect(x,14,4,4,INK); p.rect(x+1,15,2,2,i[3]); p.set(x+1,15,i[5]); }); mmSh(p,2,17,14,1);
  if((o.split('|')[1]||'').indexOf('f')>=0)p.art(12,0,['..y..','..y..','yywyy','..y..','..y..'],{y:RP.gold[5],w:'#ffffff'}); }};

/* ---- track. o = dir + feed code: s straight, l/r curve fed from the left/right hand side, L/R/B straight + spurs ---- */
SPX.mm_belt={w:16,h:16,ox:0,oy:0,n:8,opts:['1s'],draw:function(p,f,o){ o=o||'1s'; var d=+o[0],m=o[1],W=RP.wood,I=RP.iron;
  /* canonical frame: travel to +u, across v (right hand = +v) */
  function tr(x,y){ return d===1?[x,y]:d===2?[y,15-x]:d===3?[15-x,15-y]:[15-y,x]; }
  function at(x,y){ if(x<0||y<0||x>15||y>15){ x=Math.max(0,Math.min(15,x)); y=Math.max(0,Math.min(15,y)); } var q=tr(x,y),u=q[0],v=q[1],a,b;
    if(m==='l'||m==='r'){ if(m==='r')v=15-v; var dx=15.5-u,dy=v+0.5,r=Math.sqrt(dx*dx+dy*dy); b=r-8; a=Math.atan2(dy,dx)/(Math.PI/2)*16; b=Math.floor(b)+0.5; }
    else { a=u; b=v-7.5; }
    var ab=Math.abs(b),c=0; if(ab>7.6)return 0; if(ab===7.5)c=1; else { var s=((a%8)+8)%8; c=(s>=1&&s<6)?(s<2?4:s<5?3:5):2; if(ab===6.5||ab===5.5)c=6; if(ab<3){ c=ab===2.5?9:7; var z=((a-f+ab)%8+8)%8; if(ab<2&&z<2)c=8; else if(ab<2&&z<3)c=10; } }
    if(m==='L'||m==='B'){ if(v<8&&u>3&&u<12){ if(v<3){ if(u===4||u===11)c=6; else c=v===0||v===2?2:3; } else if(v<5)c=u===4||u===11?5:3; } }
    if(m==='R'||m==='B'){ if(v>7&&u>3&&u<12){ if(v>12){ if(u===4||u===11)c=6; else c=v===15||v===13?2:3; } else if(v>10)c=u===4||u===11?5:3; } }
    return c; }
  function at2(x,y){ return (m==='l'||m==='r')&&(x<0||y<0)?at(x+1,y+1)===6&&at(x<0?0:x,y<0?0:y):at(x,y); }
  p.fn(0,0,16,16,function(x,y){ var c=at(x,y); if(!c)return null; if(c===1)return INK; if(c===2)return '#4b2628'; if(c===9)return '#33202c'; if(c===10)return '#7a4a32'; if(c===3)return ph(x+d*3,y,7)<0.18?W[2]:W[3]; if(c===4)return d%2?W[4]:W[3]; if(c===5)return W[1];
    if(c===6){ return at2(x-1,y-1)!==6?I[5]:I[2]; }
    if(c===7)return '#5a3636'; return RP.gold[3]; }); }};
function mmBeltOpt(c,x,y){ var d=c.dir||0,fd=function(k){ k=(k+4)%4; var n=cell(x+DX[k],y+DY[k]); return !!(n&&n.type==='belt'&&n.dir===(k+2)%4); };
  var b=fd(d+2),l=fd(d+3),r=fd(d+1); return d+(b||(!l&&!r)?(l&&r?'B':l?'L':r?'R':'s'):(l&&r?'B':l?'l':'r')); }

/* ---- line shaft parts. axis at y=6 of the cell ---- */
function mmRodH(p,x,y,w,f){ var I=RP.iron; p.rect(x,y,w,5,INK); p.rect(x,y+1,w,1,I[5]); p.rect(x,y+2,w,1,I[3]); p.rect(x,y+3,w,1,I[2]); for(var i=x;i<x+w;i++){ var q=((i-f*2)%8+8)%8; if(q===0){ p.rect(i,y+1,1,3,I[1]); } if(q===1)p.set(i,y+2,I[4]); } }
function mmRodV(p,x,y,h,f){ var I=RP.iron; p.rect(x,y,5,h,INK); p.rect(x+1,y,1,h,I[5]); p.rect(x+2,y,1,h,I[3]); p.rect(x+3,y,1,h,I[2]); for(var j=y;j<y+h;j++){ var q=((j-f*2)%8+8)%8; if(q===0)p.rect(x+1,j,3,1,I[1]); } }
/* o: mask of rods 'urdl' letters, then '/' then U or D for leather straps to machines, then '*' if live */
SPX.mm_shaft={w:16,h:18,ox:0,oy:2,n:4,opts:['rl/*'],draw:function(p,f,o){ o=o||'rl/'; var a=o.split('/'),m=a[0],st=a[1]||'',live=st.indexOf('*')>=0,W=RP.wood,B=RP.brass,i,h=function(k){return m.indexOf(k)>=0;};
  mmSh(p,h('l')?0:3,12,(h('r')?16:12)-(h('l')?0:3),2);
  if(h('u'))mmRodV(p,6,2,7,f); if(h('d'))mmRodV(p,6,9,9,f);
  /* bearing block */
  p.rect(3,10,10,6,INK); p.rect(4,12,8,3,W[2]); p.rect(4,11,8,1,W[4]); p.rect(4,14,8,1,W[1]); p.set(5,13,RP.iron[4]); p.set(10,13,RP.iron[4]);
  if(h('d')){ mmRodV(p,6,11,7,f); }
  if(h('l'))mmRodH(p,0,6,8,f); if(h('r'))mmRodH(p,8,6,8,f); if(!m)mmRodH(p,1,6,14,f);
  /* leather straps go to the machine behind / in front */
  function strap(y,h,dir){ p.rect(5,y,6,h,INK); p.rect(6,y,1,h,RP.woodR[3]); p.rect(9,y,1,h,RP.woodR[2]); p.rect(7,y,2,h,INK); if(live)for(var j=0;j<h;j++){ if((j+f)%4===0)p.set(6,y+j,RP.woodR[5]); if((j-f+8)%4===0)p.set(9,y+j,RP.woodR[4]); } }
  if(st.indexOf('U')>=0)strap(0,7); if(st.indexOf('D')>=0)strap(10,8);
  if(/[UD]/.test(st)){ /* brass pulley with crowned rim */
    p.rect(4,3,8,10,INK); p.rect(5,4,6,8,B[3]); p.rect(5,4,6,1,B[4]); p.rect(5,5,6,2,B[4]); p.rect(6,5,3,1,B[5]); p.rect(5,9,6,2,B[2]); p.rect(5,11,6,1,B[1]); p.rect(5,4,1,8,B[live?5:3]); p.rect(10,4,1,8,B[1]);
    for(i=0;i<8;i++)if((i-f*2+16)%8===0||(i-f*2+16)%8===4)p.rect(6,4+i,4,1,(i-f*2+16)%8===0?B[1]:B[2]);
  } else { /* bolted coupling in a brass-lined bearing */
    p.rect(5,4,6,9,INK); p.rect(6,5,4,7,RP.iron[3]); p.rect(6,5,4,1,RP.iron[5]); p.rect(6,6,4,1,RP.iron[4]); p.rect(6,10,4,2,RP.iron[1]); p.rect(6,5,1,7,B[4]); p.rect(9,5,1,7,B[2]); p.set(6,5,B[5]); p.set(6,11,B[2]); p.set(9,11,B[1]); i=[6,8,10,-1][f]; if(i>0)p.rect(7,i,2,1,i===10?RP.iron[4]:RP.iron[5]); }
  if(!live){ p.dark(4,3,8,10,0.2); } }};
/* ---- water-wheel drive: oak cog wheel + iron pinion on the axle that goes through the wall ---- */
SPX.mm_wheel={w:21,h:22,ox:1,oy:5,n:9,opts:['lw'],draw:function(p,f,o){ var W=RP.wood,I=RP.iron,cx=8,cy=11,k,a0=f/9*Math.PI/2,st=RP.stone; o=o||'';
  if(o.indexOf('l')>=0)mmRodH(p,0,9,5,f%4);
  /* stone socket in the wall */
  if(o.indexOf('w')>=0){ p.rect(15,3,6,17,INK); p.rect(16,4,5,15,st[2]); p.rect(16,4,5,1,st[4]); p.rect(16,4,1,15,st[4]); p.rect(16,9,5,1,st[1]); p.rect(16,14,5,1,st[1]); p.rect(17,7,4,9,INK); }
  mmRodH(p,13,9,o.indexOf('w')>=0?8:4,f%4);
  mmSh(p,3,20,13,1);
  /* cogs */
  for(k=0;k<12;k++){ var a=a0+k*Math.PI/6,x=Math.round(cx+Math.cos(a)*7.4),y=Math.round(cy+Math.sin(a)*7.4); p.rect(x-1,y-1,3,3,INK); }
  p.ell(cx,cy,7.4,7.4,INK);
  for(k=0;k<12;k++){ a=a0+k*Math.PI/6; x=Math.round(cx+Math.cos(a)*7.2); y=Math.round(cy+Math.sin(a)*7.2); p.set(x,y,Math.cos(a)+Math.sin(a)<0?RP.woodP[5]:RP.woodP[3]); }
  p.ring(cx,cy,6.2,function(x,y,u,v){ return u+v<-0.6?W[5]:u+v<0.5?W[4]:W[2]; },1); p.ring(cx,cy,5.2,function(x,y,u,v){ return u+v<-0.3?W[4]:u+v<0.7?W[3]:W[1]; },1);
  p.ell(cx,cy,3.9,3.9,INK);
  for(k=0;k<4;k++){ a=a0+k*Math.PI/2; for(var q=1;q<4.6;q+=0.4){ var sx=cx+Math.cos(a)*q,sy=cy+Math.sin(a)*q; p.set(Math.round(sx+0.5*Math.sin(a)),Math.round(sy-0.5*Math.cos(a)),W[5]); p.set(Math.round(sx-0.5*Math.sin(a)),Math.round(sy+0.5*Math.cos(a)),W[3]); } }
  p.rect(cx-1,cy-1,3,3,RP.brass[3]); p.set(cx-1,cy-1,RP.brass[5]); p.set(cx,cy-1,RP.brass[4]); p.set(cx+1,cy+1,RP.brass[1]); }};

/* ---- steam engine: brick furnace, riveted boiler, chimney, walking beam, flywheel ---- */
SPX.mm_steam={w:22,h:36,ox:2,oy:20,n:6,opts:['on'],draw:function(p,f,o){ var on=o==='on',I=RP.iron,B=RP.brass,a=f/6*Math.PI*2,bk=RP.brick,G=RP.roofG,s=Math.round(Math.sin(a)*1.6),i;
  /* chimney */
  p.rect(2,1,6,14,INK); p.rect(3,3,4,12,I[2]); p.rect(3,3,1,12,I[4]); p.rect(6,3,1,12,I[1]); p.rect(2,2,6,2,INK); p.rect(2,1,6,3,INK); p.rect(3,2,4,1,I[4]); p.rect(3,8,4,1,B[3]); p.set(3,8,B[5]); p.rect(3,9,4,1,I[0]);
  /* boiler: lying barrel */
  p.rect(1,13,13,11,INK); p.rect(2,12,11,1,INK); p.fn(2,13,11,9,function(x,y,u,v){ return v===0?G[4]:v===1?G[5]:v<4?G[4]:v<6?G[3]:v<8?G[2]:G[1]; });
  [4,10].forEach(function(x){ p.rect(x,13,1,9,B[3]); p.rect(x,14,1,1,B[5]); p.rect(x,19,1,3,B[1]); }); for(i=0;i<3;i++){ p.set(2+0,15+i*3,G[1]); p.set(7,14+i*3,G[1]); p.set(12,15+i*3,G[0]); }
  /* furnace */
  p.rect(1,22,13,13,INK); p.bricks(2,23,11,11,bk,3); p.rect(2,23,11,1,bk[5]); p.rect(12,24,1,10,bk[1]);
  p.rect(3,26,8,7,INK); p.rect(4,25,6,1,INK); p.rect(4,26,6,1,I[2]);
  if(on){ var g=RP.glow; p.rect(4,27,6,5,g[1]); p.rect(4,30,6,2,g[2]); [0,1,2,3,4,5].forEach(function(k){ var h=1+Math.floor(ph(k,f,5)*4); p.rect(4+k,32-h,1,h,g[3]); p.rect(4+k,32-Math.max(1,h-1),1,Math.max(1,h-2),g[4]); }); p.set(6,31,g[5]); p.set(7,31,g[5]); }
  else { p.rect(4,30,6,2,I[1]); p.set(5,30,I[3]); p.set(8,30,I[3]); p.set(6,31,RP.glow[0]); }
  p.rect(5,27,1,5,I[0]); p.rect(8,27,1,5,I[0]);
  /* flywheel */
  var cx=14,cy=26; mmSh(p,9,35,11,1); mmWheel(p,cx,cy,7,RP.red,RP.red[4],B,a,{ns:5,th:2,fill:'#3b2030'});
  /* column and walking beam */
  p.rect(9,8,4,5,INK); p.rect(10,8,2,5,I[4]); p.rect(11,8,1,5,I[2]);
  for(i=5;i<=18;i++){ var y=7+Math.round((i-11)*s/6); p.rect(i,y-1,1,4,INK); } for(i=6;i<=17;i++){ y=7+Math.round((i-11)*s/6); p.set(i,y,B[5]); p.set(i,y+1,B[3]); } p.set(11,7,I[1]); p.set(11,8,I[1]);
  /* rods */
  var ye=8+Math.round(6*s/6),kx=cx+Math.round(Math.cos(a+Math.PI/2)*0+Math.cos(a)*3),ky=cy+Math.round(Math.sin(a)*3); p.line(15,ye+1,kx-1,ky,INK); p.line(18,ye,kx+2,ky,INK); p.line(17,ye,kx+1,ky,I[2]); p.line(16,ye,kx,ky,I[5]); p.rect(kx,ky,2,2,B[4]);
  var yl=8-s; p.rect(6,yl,1,14-yl,I[5]); p.rect(7,yl,1,14-yl,INK); p.rect(5,12,4,2,INK); p.rect(6,12,2,1,B[4]);
  }};

/* ================= SPINNING ================= */
/* spinning jenny: big hand wheel behind, slanted bed, five spindles */
SPX.mm_spinner={w:20,h:32,ox:2,oy:16,n:4,draw:function(p,f){ var W=RP.wood,Y=RP.yarn,k,a=f/4*Math.PI/3+0.26;
  mmWheel(p,11,13,8,RP.woodP,RP.woodP[4],RP.brass,a,{ns:6,th:1});
  /* legs, stretcher */
  p.rect(2,21,16,10,INK); p.del(7,29,6,2); mmPost(p,3,22,2,8,W); mmPost(p,15,22,2,8,W); p.rect(5,27,10,1,W[2]);
  /* left upright with the drive cord */
  p.rect(2,12,3,10,INK); p.rect(3,13,1,9,W[4]); p.set(3,12,RP.brass[4]); p.line(4,14,8,20,RP.wool[2]);
  /* bed: sloped top, front board */
  p.rect(1,22,18,6,INK); p.rect(2,23,16,1,W[5]); p.rect(2,24,16,1,W[4]); p.rect(2,25,16,2,W[2]); for(k=0;k<15;k+=5)p.rect(3+k,25,2,1,W[3]);
  /* roving shows as loose wool on the bed edge */
  for(k=0;k<5;k++)p.set(3+k*3+f%2,24,RP.wool[4]);
  for(k=0;k<5;k++){ var x=3+k*3; p.rect(x,17,2,1,INK); p.set(x,16,RP.iron[5]); p.set(x,17,RP.iron[4]); p.rect(x-1,18,4,6,INK); p.rect(x,18,2,5,Y[3]); p.rect(x,18,1,5,Y[5]); p.set(x+((k+f)%2),19,Y[2]); p.set(x+((k+f+1)%2),21,Y[1]); }
  p.outline(); mmSh(p,5,30,10,1); }};
/* water frame: tall oak press, creel of rovings above, brass rollers, flyers below */
SPX.mm_wframe={w:20,h:32,ox:2,oy:16,n:4,draw:function(p,f){ var W=RP.woodR,B=RP.brass,I=RP.iron,k;
  p.rect(3,6,14,24,INK);
  for(k=0;k<3;k++){ mmBob(p,5+k*4,9,5,RP.wool,f+k); }
  p.rect(5,15,11,3,INK); p.rect(5,15,11,1,B[5]); p.rect(5,16,11,1,B[3]); p.rect(5,17,11,1,B[1]); for(k=0;k<11;k++)if((k+f)%4===0)p.set(5+k,16,B[1]);
  for(k=0;k<3;k++){ var x=5+k*4; p.rect(x+1,18,1,2,RP.wool[4]); /* flyer */ var o=f%2; p.rect(x+(o?0:1),20,o?3:1,1,I[5]); if(o){ p.set(x,21,I[4]); p.set(x+2,21,I[3]); } mmBob(p,x,21,4,RP.yarn,f+k); }
  mmBeam(p,3,25,14,3,W); p.rect(5,28,11,2,I[1]); p.rect(5,28,11,1,I[3]); for(k=0;k<11;k++)if((k-f+8)%4===0)p.set(5+k,28,I[5]);
  mmPost(p,2,7,3,24,W); mmPost(p,16,7,2,24,W,3); mmBeam(p,1,5,18,3,W); p.set(3,16,B[4]); p.set(16,16,B[4]);
  p.outline(); mmSh(p,5,30,10,1); }};
/* mule: green cast-iron headstock, carriage rolling out on rails */
var MMUL=[0,1,3,5,4,2];
SPX.mm_mule={w:20,h:32,ox:2,oy:16,n:6,draw:function(p,f){ var G=RP.roofT,B=RP.brass,I=RP.iron,W=RP.wood,k,c=17+MMUL[f];
  /* rails on the floor */
  [3,15].forEach(function(x){ p.rect(x-1,20,4,12,INK); p.rect(x,20,1,11,I[4]); p.rect(x+1,20,1,11,I[2]); });
  p.rect(6,20,8,9,MMS);
  /* headstock */
  p.rect(2,7,16,13,INK); p.rect(3,8,14,3,G[3]); p.rect(3,8,14,1,G[5]); p.rect(3,10,14,1,G[2]);
  for(k=0;k<4;k++)mmBob(p,4+k*3+(k>1?1:0),11,4,RP.wool,f+k);
  p.rect(3,15,14,1,INK); p.rect(3,16,14,1,B[5]); p.rect(3,17,14,1,B[3]); p.rect(3,18,14,1,B[1]); for(k=0;k<14;k++)if((k+f)%3===0)p.set(3+k,17,B[2]);
  p.rect(2,8,2,11,G[3]); p.rect(2,8,1,11,G[4]); p.rect(16,8,2,11,G[2]); p.rect(16,8,1,11,G[3]);
  /* threads */
  for(k=0;k<5;k++)p.rect(4+k*3-(k>2?1:0),19,1,c-16,RP.wool[k%2?3:5]);
  /* carriage */
  p.rect(1,c+4,18,6,INK); for(k=0;k<5;k++){ var x=4+k*3-(k>2?1:0); p.rect(x-1,c+1,4,4,INK); p.rect(x,c+2,2,3,RP.yarn[3]); p.rect(x,c+2,1,3,RP.yarn[5]); p.set(x,c+1,I[5]); }
  p.rect(2,c+5,16,1,RP.red[5]); p.rect(2,c+6,16,2,RP.red[3]); p.rect(2,c+8,16,1,RP.red[1]); p.set(4,c+6,B[5]); p.set(15,c+6,B[5]);
  p.outline(); }};

/* ================= WEAVING ================= */
function mmWarp(p,x,y,w,h,f){ p.fn(x,y,w,h,function(i,j,u,v){ return u%2?RP.wool[1]:RP.wool[4]; }); }
/* two heddle shafts that swap places */
function mmHedd(p,x,y,w,up,r){ var y1=y+(up?0:2),y2=y+(up?2:0); [[y1,r[3],r[5]],[y2+1,r[2],r[4]]].forEach(function(q){ p.rect(x,q[0]-0,w,2,INK); p.rect(x,q[0],w,1,q[2]); }); }
function mmCloth(p,x,y,w,h,pt){ var c=RP.cloth; p.fn(x,y,w,h,function(i,j,u,v){ var b=v===0?5:v<h-1?3:2; if(u===0)b=Math.min(5,b+1); if(u===w-1)b=Math.max(1,b-1); if(pt){ var q=(u+v*3)%6,z=(u-v*3+60)%6; if(q===1||z===1)return RP.gold[v?4:5]; return RP.red[b]; } return u%5===3&&v?c[b-1]:c[b]; }); }
function mmShut(p,x,y,B,dir){ p.rect(x-1,y-1,7,4,INK); p.rect(x,y,5,2,B[4]); p.rect(x,y,5,1,B[5]); p.set(x+2,y+1,RP.yarn[2]); }
/* common wooden loom. o.r frame ramp; o.fly - flying shuttle boxes */
function mmLoomW(p,f,W,fly){ var up=f<3,k,hy=fly?(up?12:14):(up?13:14);
  p.rect(4,9,12,21,INK); mmWarp(p,5,10,10,9);
  /* heddle frame lifts the threads */
  p.rect(4,hy-1,12,4,INK); p.rect(5,hy,10,1,W[5]); p.rect(5,hy+1,10,1,W[3]);
  /* cloth in the making, roll on the breast beam */
  p.rect(4,19,12,1,INK); mmCloth(p,5,20,10,4);
  p.rect(3,24,14,5,INK); p.rect(4,24,12,1,RP.cloth[5]); p.rect(4,25,12,1,RP.cloth[4]); p.rect(4,26,12,1,RP.cloth[2]); p.rect(4,27,12,1,RP.cloth[1]);
  /* treadles */
  p.rect(6,28+(up?1:0),3,2,W[4]); p.rect(11,28+(up?0:1),3,2,W[4]);
  mmPost(p,2,8,3,23,W); mmPost(p,16,8,2,23,W); p.rect(5,9,1,20,INK); p.rect(15,9,1,20,INK);
  if(fly){ mmBeam(p,1,6,18,3,W); p.rect(5,7,2,1,W[2]); p.rect(12,7,2,1,W[2]); }
  else { /* warp beam: a fat roll of yarn between two horned posts */
    var L=RP.wool; mmPost(p,2,4,3,10,W); mmPost(p,16,4,2,10,W); p.rect(5,6,11,6,INK); p.rect(6,7,9,1,L[5]); p.rect(6,8,9,1,L[4]); p.rect(6,9,9,1,L[2]); p.rect(6,10,9,1,L[1]); for(k=0;k<3;k++)p.rect(7+k*3,7+((f+k*2)%4),1,1,L[0]); p.rect(5,7,1,4,W[4]); p.rect(15,7,1,4,W[2]); p.set(3,8,RP.iron[4]); p.set(16,8,RP.iron[4]); }
}
SPX.mm_loom={w:20,h:32,ox:2,oy:16,n:6,draw:function(p,f){ mmLoomW(p,f,RP.wood); mmShut(p,[5,7,10,10,7,5][f],17,RP.brass); p.outline(); mmSh(p,5,30,10,1); }};
SPX.mm_sloom={w:20,h:32,ox:2,oy:16,n:6,draw:function(p,f){ var W=RP.woodP,D=RP.woodR,B=RP.brass; mmLoomW(p,f,W,1);
  /* shuttle race with a box at each end, picking cords from the peg on top */
  p.rect(1,16,18,5,INK); p.rect(5,19,10,1,D[3]); p.rect(5,17,10,2,'#4a2a33');
  [1,15].forEach(function(x){ p.rect(x,16,4,4,D[3]); p.rect(x,16,4,1,D[5]); p.rect(x,19,4,1,D[1]); p.set(x+1,17,B[4]); p.set(x+2,17,B[3]); });
  var s=[5,8,11,11,8,5][f],mv=f%3===1; if(mv){ p.rect(5,17,10,1,B[1]); } p.rect(s-0,17,4,2,B[4]); p.rect(s,17,4,1,B[5]); p.set(s+1,18,INK); p.set(s+3,18,INK);
  p.line(10,4,3,15,RP.wool[4]); p.line(10,4,16,15,RP.wool[3]); p.rect(9,2,3,4,D[4]); p.rect(9,2,3,1,B[5]); p.rect(11,3,1,3,D[2]);
  p.outline(); mmSh(p,5,30,10,1); }};
/* power loom: cast-iron arch, brass gearing, belt pulley on the right */
SPX.mm_pwloom={w:20,h:32,ox:2,oy:16,n:6,draw:function(p,f){ var I=RP.iron,B=RP.brass,k,up=f<3;
  p.rect(3,9,14,21,INK); mmWarp(p,5,11,9,7);
  var hy=up?12:14; p.rect(5,hy-1,9,4,INK); p.rect(5,hy,9,1,B[5]); p.rect(5,hy+1,9,1,B[2]);
  /* crank shaft + batten */
  var bt=[0,1,1,0,0,0][f]; p.rect(4,17+bt,11,3,INK); p.rect(5,18+bt,9,1,I[5]); p.rect([5,7,9,9,7,5][f],17+bt,4,2,B[4]); p.rect([5,7,9,9,7,5][f],17+bt,4,1,B[5]);
  mmCloth(p,5,20,9,4); p.rect(3,24,13,4,INK); p.rect(4,24,11,1,RP.cloth[5]); p.rect(4,25,11,1,RP.cloth[3]); p.rect(4,26,11,1,RP.cloth[1]); p.rect(4,28,11,2,I[1]); p.rect(4,28,11,1,I[3]);
  /* cast cheeks with an arched top rail */
  mmPost(p,2,9,3,22,I); p.rect(15,9,3,22,I[2]); p.rect(15,9,1,22,I[4]); p.rect(4,7,12,2,I[4]); p.rect(4,7,12,1,I[5]); p.rect(3,8,2,2,I[5]); p.rect(15,8,2,2,I[3]); p.rect(6,6,8,1,I[5]); p.rect(7,9,6,1,I[1]);
  for(k=12;k<29;k+=5)p.set(3,k,I[5]); p.rect(1,29,4,2,I[3]); p.rect(1,29,4,1,I[4]);
  /* gears + pulley */
  p.ell(16,13,2.6,2.6,INK); p.ell(16,13,1.6,1.6,B[3]); p.set(15,12,B[5]); p.set(16,13,INK); p.set(f%2?17:16,f%2?13:14,B[1]);
  mmWheel(p,15,23,5,RP.red,RP.red[5],B,f/6*Math.PI/2,{ns:4,th:1,fill:'#3b2030'});
  p.outline(); mmSh(p,5,30,8,1); }};
/* jacquard: iron-and-walnut loom under a tall head with a chain of punched cards */
SPX.mm_jqloom={w:20,h:36,ox:2,oy:20,n:6,draw:function(p,f){ var W=RP.woodR,B=RP.brass,I=RP.iron,C=RP.woodP,k,j;
  p.rect(4,16,12,17,INK);
  /* harness cords fan out of the head */
  for(k=0;k<10;k++){ var tx=5+k,sx=7+Math.floor(k*0.7); p.line(sx,13,tx,20,k%2?RP.wool[4]:RP.wool[1]); }
  p.rect(5,20,10,1,B[4]); p.rect(5,21,10,1,INK);
  var bt=f%3===1?1:0; p.rect(5,22+bt,10,1,W[4]); p.rect([5,8,11,11,8,5][f],21+bt,4,1,B[5]); 
  mmCloth(p,5,24,10,4,1); p.rect(3,28,14,4,INK); p.rect(4,28,12,1,RP.red[5]); p.rect(4,29,12,1,RP.red[3]); p.rect(4,30,12,1,RP.red[1]); for(k=5;k<16;k+=3){ p.set(k,28,RP.gold[5]); p.set(k+1,29,RP.gold[4]); p.set(k,30,RP.gold[2]); }
  mmPost(p,2,15,3,20,W); mmPost(p,16,15,2,20,W); p.rect(5,16,1,17,INK); p.rect(15,16,1,17,INK); mmBeam(p,1,13,18,3,W); p.set(3,14,B[5]); p.set(16,14,B[5]);
  /* head: iron box with brass griffe */
  var g=f<3?0:1; p.rect(7,3,11,11,INK); p.rect(8,4,9,9,I[2]); p.rect(8,4,9,1,I[5]); p.rect(8,4,1,9,I[4]); p.rect(16,5,1,8,I[1]); p.rect(9,6+g,7,2,B[4]); p.rect(9,6+g,7,1,B[5]); for(k=0;k<4;k++)p.rect(9+k*2,8+g,1,4-g,B[3]); p.rect(9,12,7,1,I[0]);
  /* cards: over the cylinder and down the left side */
  p.rect(1,2,8,14,INK); for(j=0;j<13;j++){ var q=(j-f+24)%4; if(q===3)continue; var y=3+j,no=Math.floor((j-f+24)/4); p.rect(2,y,6,1,q===0?C[5]:q===1?C[4]:C[3]); if(q===1)for(k=0;k<3;k++)if(ph(k,no%3,4)<0.7)p.set(3+k*2-(k>1?1:0),y,INK); }
  p.outline(); mmSh(p,5,34,10,1); }};

/* bleachery: a big hooped tub of bleaching liquor, white cloth on a rack above */
SPX.mm_bleach={w:20,h:32,ox:2,oy:16,n:4,draw:function(p,f,o){ var W=RP.wood,I=RP.iron,k,L=['#4f7f86','#86bdb0','#b9e2c8','#e6f8dc'],c=['#8f9cc0','#c3cde2','#e9eef4','#ffffff'];
  p.rect(2,6,2,18,W[3]); p.rect(2,6,1,18,W[5]); p.rect(16,6,2,18,W[2]); p.rect(16,6,1,18,W[4]); mmBeam(p,1,5,18,2,W);
  /* a long sheet dipping into the tub and a short one drying beside it */
  var dip=[0,1,2,1][f],fold=function(x,y,u,v,w){ var q=(u+(v>5&&f%2?1:0))%5; return v===0?c[3]:u===w-1?c[0]:q===3?c[0]:q===2?c[1]:q===4||q===0?c[3]:c[2]; };
  p.rect(4,7,12,12,INK); p.fn(4,6,7,14,function(x,y,u,v){ return fold(x,y,u,v,7); }); p.fn(12,6,4,9+(f%2),function(x,y,u,v){ return v>=7&&v<9&&u<3?RP.cloth[3]:fold(x,y,u,v,4); });
  /* tub */
  p.ell(10,21,9,3,INK); p.rect(1,21,18,9,INK); p.rect(3,30,14,1,INK);
  p.ell(10,21,8,2.2,W[5]); p.rect(4,20,12,3,L[0]); p.rect(3,21,14,1,L[1]); p.rect(4,21,12,2,L[1]); p.rect(5,22,10,1,L[2]); for(k=0;k<3;k++)p.set(5+((k*4+f*3)%11),21+(k%2),L[3]);
  p.rect(5,19,6,2+(dip>0?1:0),c[2]); p.rect(5,19,2,2,c[3]); p.rect(10,19,1,2,c[0]);
  p.fn(2,23,16,7,function(x,y,u,v){ if((u===0||u===15)&&v>5)return null; if(v===0)return u<11?W[5]:W[4]; if(v===2||v===5)return u<2?I[4]:u<5?I[5]:u<11?I[3]:I[2]; return u%4===3?W[1]:u<3?W[4]:u<11?W[3]:W[2]; }); p.set(2,22,W[4]); p.set(17,22,W[3]);
  p.outline(); }};

/* ================= TRADE ================= */
/* small pennant: up & green / down & red */
function mmFlag(p,x,y,on,f){ var W=RP.wood; p.rect(x,y,1,13,W[4]); p.set(x,y,RP.brass[5]); if(on){ p.art(x+1,y+1,f%2?['aab..','bbbba','ccbb.','..c..']:['aabb.','bbbba','cbbb.','.cc..'],{a:'#c2ee84',b:'#5fb84a',c:'#2f7d40'}); } else p.art(x+1,y+4,['ab..','abb.','bbb.','bcb.','bc..','c...'],{a:'#f0907a',b:'#c23d3c',c:'#7d1f32'}); }
/* wool buyer: bales + steelyard on a post */
function mmBale(p,x,y){ var r=RP.wool; p.rect(x,y,8,7,INK); p.rect(x+1,y+1,6,2,r[5]); p.rect(x+1,y+3,6,3,r[3]); p.rect(x+1,y+5,6,1,r[2]); p.set(x+1,y+1,r[4]); p.rect(x+6,y+3,1,3,r[2]); p.rect(x+3,y+1,1,5,RP.wood[3]); p.rect(x+3,y+1,1,2,RP.wood[4]); p.set(x+5,y+4,r[1]); p.set(x+2,y+4,r[4]); }
SPX.mm_gate={w:20,h:32,ox:2,oy:16,n:2,opts:['on'],draw:function(p,f,o){ var W=RP.wood,B=RP.brass,I=RP.iron,b=f;
  /* post and steelyard */
  p.rect(13,9,2,20,W[3]); p.rect(13,9,1,20,W[5]); 
  p.line(3,12+b,17,10-0,I[1]); p.line(3,11+b,17,9,B[4]); p.rect(12,8,4,4,B[3]); p.rect(12,8,4,1,B[5]); p.rect(4,13+b,1,2,I[4]); 
  /* bale on the hook */
  mmBale(p,1,14+b);
  p.rect(16,11,2,3,I[4]); p.rect(16,13,2,2,I[2]);
  mmBale(p,2,24); mmBale(p,9,24); mmBale(p,8,18);
  if(o!=='ico')mmFlag(p,13,1,o==='on',f);
  p.outline(); mmSh(p,3,31,14,1); }};
/* dock: hand cart with a crate, rolls and hanks */
SPX.mm_dock={w:20,h:32,ox:2,oy:16,n:2,opts:['on'],draw:function(p,f,o){ var W=RP.wood,C=RP.cloth,Y=RP.yarn,I=RP.iron,k;
  /* crate */
  p.rect(8,12,9,11,INK); p.rect(9,13,7,2,RP.woodP[5]); p.rect(9,15,7,7,RP.woodP[3]); p.rect(9,18,7,1,RP.woodP[1]); p.rect(9,15,1,7,RP.woodP[4]); p.rect(15,15,1,7,RP.woodP[2]); p.line(10,21,14,16,RP.woodP[1]);
  /* two rolls standing in front */
  [[3,15],[6,17]].forEach(function(q,i){ p.rect(q[0]-1,q[1]-1,5,10,INK); p.rect(q[0],q[1],3,8,C[3-i]); p.rect(q[0],q[1],1,8,C[4]); p.rect(q[0]+2,q[1],1,8,C[1]); p.rect(q[0],q[1],3,1,C[5]); p.set(q[0]+1,q[1],C[1]); });
  p.rect(9,19,5,4,INK); p.rect(10,20,3,3,Y[3]); p.rect(10,20,3,1,Y[5]); p.set(11,21,Y[1]); p.set(12,22,Y[1]);
  /* cart bed */
  p.rect(1,22,18,5,INK); p.rect(2,23,16,1,W[5]); p.rect(2,24,16,2,W[3]); p.rect(2,25,16,1,W[2]); [3,9,15].forEach(function(x){ p.rect(x,23,1,3,I[3]); }); mmPost(p,3,26,2,4,W);
  mmWheel(p,9,27,4,RP.woodR,RP.woodR[4],RP.brass,0.78,{ns:4,th:1,fill:'#3b2030'}); mmPost(p,16,26,2,5,W);
  if(o!=='ico')mmFlag(p,13,2,o==='on',f);
  p.outline(); mmSh(p,3,30,14,1); }};
/* warehouse rack: rolls on top, hanks below, crate on the roof */
SPX.mm_wh={w:20,h:32,ox:2,oy:16,n:1,opts:['0','1','2'],draw:function(p,f,o){ var W=RP.wood,k,s=+(o||0),cs=[RP.cloth,RP.cloth,RP.red,RP.stoneW],y,x;
  p.rect(2,9,16,22,INK); p.rect(3,10,14,20,'#3b2030');
  for(k=0;k<3;k++){ var r=cs[Math.floor(ph(k,s,3)*3.2)]; x=4+k*4; p.art(3+k*5,12,['.55.','5434','4143','4332','.21.'],{5:r[5],4:r[4],3:r[3],2:r[2],1:r[0]}); }
  mmBeam(p,3,17,14,2,W);
  for(k=0;k<4;k++){ x=3+k*4-(k>2?1:0); var Y=ph(k,s,8)<0.25?RP.wool:RP.yarn; p.rect(x,19,3,5,Y[3]); p.rect(x,19,1,5,Y[5]); p.rect(x+2,20,1,4,Y[1]); p.rect(x,21,3,1,RP.plast[4]); }
  mmBeam(p,3,24,14,2,W);
  p.rect(4,26,6,4,RP.woodP[3]); p.rect(4,26,6,1,RP.woodP[5]); p.rect(4,28,6,1,RP.woodP[1]); mmBale(p,9,24+1); p.rect(10,26,6,1,RP.wool[5]);
  p.rect(2,9,1,22,W[4]); p.rect(17,9,1,22,W[2]); mmBeam(p,1,7,18,3,W); mmBeam(p,2,30,16,1,W);
  if(s!==1){ p.rect(4,2,8,6,INK); p.rect(5,3,6,2,RP.woodP[5]); p.rect(5,5,6,2,RP.woodP[3]); p.set(6,6,RP.woodP[1]); p.set(9,6,RP.woodP[1]); }
  if(s!==2){ p.rect(12,4,5,4,INK); p.rect(13,4,3,3,RP.cloth[3]); p.rect(13,4,3,1,RP.cloth[5]); p.set(14,5,RP.cloth[1]); }
  p.outline(); }};

SPX.mm_gear={w:function(o){return (+o||5)*2+6;},h:function(o){return (+o||5)*2+6;},ox:8,oy:8,n:4,opts:['5'],draw:function(p,f,o){ var r=+o||5,c=r+3,k,W=RP.wood; for(k=0;k<10;k++){ var a=(k+f/4)*Math.PI/5; p.rect(Math.round(c+Math.cos(a)*(r+1))-1,Math.round(c+Math.sin(a)*(r+1))-1,2,2,W[2]); } mmWheel(p,c,c,r+1,W,W[4],RP.brass,f/4*Math.PI/5,{ns:4,th:2,fill:'#3b2030'}); }};
function drawGear(cx,cy,r,a){ r=Math.max(3,Math.round(r)); spr('mm_gear',cx+8-(r+3),cy+8-(r+3),((Math.floor(a/(Math.PI/20))%4)+4)%4,String(r)); }

/* ================= CELLS ================= */
var MMSPR={spinner:'mm_spinner',wframe:'mm_wframe',mule:'mm_mule',loom:'mm_loom',sloom:'mm_sloom',pwloom:'mm_pwloom',jqloom:'mm_jqloom',bleach:'mm_bleach'};
var MMFPS={spinner:9,wframe:10,mule:5,loom:7,sloom:12,pwloom:14,jqloom:7,bleach:3};
function mmItemO(it){ var f=(it.w?'w':'')+(it.p?'p':'')+(it.f?'f':''); return it.t+(f?'|'+f:''); }
/* trolleys glide between cells: remember where every item stood before the last hop */
var MMGL=typeof WeakMap!=='undefined'?new WeakMap():null;
function mmTrack(it,x,y,t){ var g=MMGL.get(it); if(!g){ g={x:x,y:y,px:x,py:y,t:-9}; MMGL.set(it,g); } else if(g.x!==x||g.y!==y){ var near=Math.abs(g.x-x)+Math.abs(g.y-y)===1; g.px=near?g.x:x; g.py=near?g.y:y; g.x=x; g.y=y; g.t=t; } return g; }
function mmCartAt(it,x,y,px,py,t,late){ var g=mmTrack(it,x,y,t),q=Math.max(0,Math.min(1,(t-g.t)/0.1)),dx=(g.px-x)*(1-q),dy=(g.py-y)*(1-q); if(!late&&(dx>0.01||dy>0.01))return; spr('mm_cart',px+8+dx*16,py+8+dy*16,0,mmItemO(it)); }
function drawCell(c,x,y,px,py,t){
  var k,n,i; t=t||0;
  if(c.type==='belt'){
    spr('mm_belt',px,py,((t*6)|0)%8,mmBeltOpt(c,x,y));
    if(c.item){ if(MMGL&&ctx.globalAlpha===1)mmCartAt(c.item,x,y,px,py,t); else spr('mm_cart',px+8,py+8,0,mmItemO(c.item)); }
    /* a trolley that has just left for the cell on the left / above is still partly here */
    if(MMGL)for(i=0;i<2;i++){ n=cell(x-(i?0:1),y-(i?1:0)); if(n&&n.type==='belt'&&n.item){ var g=MMGL.get(n.item); if(g&&g.px===x&&g.py===y&&t-g.t<0.1&&t>=g.t)mmCartAt(n.item,x-(i?0:1),y-(i?1:0),px-(i?0:16),py-(i?16:0),t,1); } }
  }else if(c.type==='shaft'){
    var m='',st='',L='urdl'; for(k=0;k<4;k++){ n=cell(x+DX[k],y+DY[k]); if(!n)continue; if(n.type==='shaft'||n.type==='wheel')m+=L[k]; else if(isMachine(n)){ if(k%2)m+=L[k]; else st+=k?'D':'U'; } }
    spr('mm_shaft',px,py,c.live?((t*10)|0)%4:0,m+'/'+st+(c.live?'*':''));
  }else if(c.type==='wheel'&&c.v==='steam'){
    var on=!!c.live; shad(px+8,py+15,8,1,0.22); spr('mm_steam',px,py,on?((t*8)|0)%6:0,on?'on':'off');
    if(on)for(k=0;k<4;k++){ var a=((t*0.7+k/4)%1),sx=Math.round(px+3+a*a*7+Math.sin(a*6+k)*1.2),sy=Math.round(py-20-a*15),r=a<0.2?1:a<0.55?2:3; ctx.fillStyle='rgba(236,226,220,'+(0.72*(1-a)).toFixed(2)+')'; ctx.fillRect(sx-r+1,sy-r,r*2-1,r*2+1); ctx.fillRect(sx-r,sy-r+1,r*2+1,r*2-1); }
  }else if(c.type==='wheel'){
    n=cell(x-1,y); spr('mm_wheel',px,py,((t*(c.live?8:1.7))|0)%9,(n&&(n.type==='shaft'||n.type==='wheel')?'l':'')+(!S.grid||!S.grid[0]||x>=S.grid[0].length-1||S.grid.length<4?'w':''));
  }else if(isMachine(c)){
    var key=defKey(c),s=MMSPR[key]||MMSPR[c.type],w=c.state==='работает';
    spr(s,px,py,w?((t*(MMFPS[key]||8)+x*2+y)|0)%SPX[s].n:0);
    status(c,px,py);
  }else if(c.type==='gate')spr('mm_gate',px,py,c.on?((t*3)|0)%2:0,c.on?'on':'off');
  else if(c.type==='dock')spr('mm_dock',px,py,c.auto===false?0:((t*3+1)|0)%2,c.auto===false?'off':'on');
  else if(c.type==='wh')spr('mm_wh',px,py,0,String((x+y*2)%3));
}
/* lamp on the right post, progress as a glass column under it, upgrade studs on the left post */
SPX.mm_lamp={w:6,h:6,ox:1,oy:1,n:1,opts:['g','y','r'],draw:function(p,f,o){ var r={g:['#1f6b3a','#58c24e','#d3ff9a'],y:['#9a5a12','#ffc93a','#fff6b0'],r:['#7d1f32','#e2453c','#ffb49a']}[o||'g']; p.rect(1,0,4,6,INK); p.rect(0,1,6,4,INK); p.rect(1,1,4,4,r[1]); p.rect(1,4,4,1,r[0]); p.rect(4,1,1,4,r[0]); p.set(1,1,r[2]); p.set(2,1,r[2]); p.set(1,2,r[2]); }};
SPX.mm_star={w:4,h:4,ox:0,oy:0,n:1,opts:['g','b'],draw:function(p,f,o){ var r=o==='b'?RP.glass:RP.gold; p.rect(0,0,4,4,INK); p.rect(1,1,2,2,r[4]); p.set(1,1,r[5]); p.set(2,2,r[2]); }};
function status(c,px,py){
  var a=c.type==='spinner'?S.upS:c.type==='loom'?S.upL:0,b=c.type==='spinner'?S.upS2:c.type==='loom'?S.upL2:0,q,n=0;
  for(q=0;q<(a||0);q++)spr('mm_star',px-1,py-2+3*n++,0,'g'); for(q=0;q<(b||0);q++)spr('mm_star',px-1,py-2+3*n++,0,'b');
  if(!c.state)return;
  if(c.busy){ var d=DEF[c.type],h=Math.max(0,Math.min(9,Math.round(9*(c.prog||0)/d.time))); R(px+13,py+3,4,11,INK); R(px+14,py+4,2,9,'#4b4060'); R(px+14,py+13-h,2,h,'#f2b832'); R(px+14,py+13-h,1,h,'#ffe68a'); }
  spr('mm_lamp',px+13,py-1,0,c.state==='работает'?'g':(c.state==='нет сырья'||c.state==='выход забит')?'y':'r');
}

/* ================= GUIDE ================= */
SPX.mm_spark={w:7,h:7,ox:3,oy:3,n:2,draw:function(p,f){ var g=RP.gold; p.art(0,0,f?['...4...','...5...','..555..','4555554','..555..','...5...','...4...']:['.......','...4...','...5...','.45554.','...5...','...4...','.......'],{4:g[4],5:'#fffbe0'}); }};
function drawGuide(now){
  var cv=document.getElementById('gcv'); if(!cv||!GSC[GSEL])return;
  var g=cv.getContext('2d'); g.imageSmoothingEnabled=false;
  var sc=GSC[GSEL], main=ctx, oldGrid=S.grid, x, y, mock=[[],[],[]], its=sc.items(now);
  for(y=0;y<3;y++)for(x=0;x<8;x++)mock[y].push(null);
  sc.tiles.forEach(function(s){
    var c=mk(s.type,s.dir-0); if(c.type==='belt')c.dir=s.dir; if(isMachine(c)){c.state='работает';c.busy=true;c.prog=(now*0.9%1)*DEF[c.type].time;} if(c.live!==undefined)c.live=true; mock[s.y][s.x]=c;
  });
  S.grid=mock; ctx=g;
  try{
    g.fillStyle='#2a261e'; g.fillRect(0,0,128,48);
    for(y=0;y<3;y++)for(x=0;x<8;x++)drawFloor(x,y,x*T,y*T);
    /* track first, trolleys on it, then machines: goods roll in and out from behind them */
    forCells(function(c,gx,gy){ if(c.type==='belt')drawCell(c,gx,gy,gx*T,gy*T,now); });
    its.forEach(function(it){ if(it.t!=='e')spr('mm_cart',it.x*T,it.y*T+8,0,it.t); });
    forCells(function(c,gx,gy){ if(c.type!=='belt')drawCell(c,gx,gy,gx*T,gy*T,now); });
    its.forEach(function(it,i){ if(it.t==='e')spr('mm_spark',it.x*T,it.y*T+8,((now*8+i)|0)%2); });
  } finally { ctx=main; S.grid=oldGrid; }
}

/* ================= TOOL ICONS (24x24) ================= */
var MMICO={belt:['mm_belt',2,'1s'],shaft:['mm_shaft',1,'rl/*'],wheel:['mm_wheel',0,'lw'],steam:['mm_steam',1,'on',[0,1,2,3,4,9,10,11,15,17,19,35]],spinner:['mm_spinner',0,,[20,25,27]],wframe:['mm_wframe',1,,[11,27]],mule:['mm_mule',3,,[12]],loom:['mm_loom',1,,[21,26]],sloom:['mm_sloom',1],pwloom:['mm_pwloom',1],jqloom:['mm_jqloom',1,,[12,13,17,18,25,26,31,32,33]],bleach:['mm_bleach',0],gate:['mm_gate',0,'ico'],dock:['mm_dock',0,'ico'],wh:['mm_wh',0,'0',[2,3,4,5,28,29]]};
function mmIconPx(k){ var d=MMICO[k],s=spxPx(d[0],d[1],d[2]),p=new Px(24,24),cut=d[3]||[],x0=99,x1=-1,y0=99,y1=-1,x,y; if(k==='belt'){ var c=spxPx('mm_cart',0,'wool'); p.blit(s,-4,8); p.blit(s,12,8); p.rect(0,7,24,1,INK); p.rect(0,24,24,1,INK); p.blit(c,3,1); return p; }
  if(k==='shaft'){ mmRodH(p,0,7,24,1); s=spxPx('mm_shaft',1,'rl/D*'); p.blit(s,4,1); p.rect(8,19,8,4,INK); for(y=17;y<24;y++){ p.set(10,y,RP.woodR[3]); p.set(13,y,RP.woodR[2]); } return p; }
  if(cut.length){ var s2=new Px(s.w,s.h-cut.length),yy=0; for(y=0;y<s.h;y++)if(cut.indexOf(y)<0){ for(x=0;x<s.w;x++)if(s.has(x,y))s2.set(x,yy,s.hex(x,y)); yy++; } s=s2; }
  for(y=0;y<s.h;y++)for(x=0;x<s.w;x++)if(s.has(x,y)){ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); }
  var h=y1-y0+1,w=x1-x0+1; p.blit(s,Math.round((24-w)/2)-x0,(h>24?0:Math.round((24-h)/2))-y0); return p; }
SPX.mm_icon={w:24,h:24,ox:0,oy:0,n:1,opts:['belt'],draw:function(p,f,o){ p.blit(mmIconPx(o||'belt'),0,0); }};
if(typeof document!=='undefined'&&document){ (function(){ for(var k in MMICO){ try{ ICO[k]=mmIconPx(k).canvas().toDataURL(); var im=new Image(); im.src=ICO[k]; ICI[k]=im; }catch(e){} } })(); }
/* tool icons are 24px: show them 1:1 so that pixels stay square */
function ti(k){ return ICO[k]?'<img class="ti" src="'+ICO[k]+'"'+(MMICO[k]?' style="width:24px;height:24px"':'')+'>':''; }
