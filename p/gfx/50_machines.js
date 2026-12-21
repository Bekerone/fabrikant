/* ---------- factory floor: machines, track, shafts, status lamps, guide scenes, tool icons ----------
   Cell = FT (24 px). Machine sprites are 28x40 with the anchor at (2,16): the cell is x 2..25, y 16..39.
   House rule: one big calm shape + one moving mechanism + one accent; 2-3 px of bare floor around; INK only as the outer contour. */
var MMS='#2614343c';
/* contact shadow: only on empty pixels */
function mmSh(p,x,y,w,h){ for(var j=y;j<y+(h||1);j++)for(var i=x;i<x+w;i++)if(!p.has(i,j)&&i<p.w&&j<p.h&&i>=0)p.set(i,j,MMS); }
function mmFoot(p,x,y,w){ mmSh(p,x,y,w,1); mmSh(p,x+1,y+1,w-2,1); }
/* calm block: lit top edge, shaded right side */
function mmBlk(p,x,y,w,h,r,k){ k=k==null?3:k; p.rect(x,y,w,h,r[k]); p.rect(x,y,w,1,r[Math.min(5,k+1)]); if(w>3)p.rect(x+w-1,y+1,1,h-1,r[k-1]); if(h>4)p.rect(x,y+h-1,w,1,r[k-1]); }
/* upright standing cylinder (cop, bobbin) */
function mmCyl(p,x,y,w,h,r){ p.rect(x,y,w,h,r[3]); p.rect(x,y,w>3?2:1,h,r[4]); p.rect(x+w-1,y,1,h,r[2]); }
/* spoked wheel: rim, spokes, hub. a = angle */
function mmWheel(p,cx,cy,r,rim,a,o){ o=o||{}; var k,q,ns=o.ns==null?4:o.ns,th=o.th||2; if(o.fill)p.ell(cx,cy,r-1,r-1,o.fill);
  var R1=Math.ceil(r),hw=o.fat?1.15:0.62; for(var y=-R1;y<=R1;y++)for(var x=-R1;x<=R1;x++){ q=Math.sqrt(x*x+y*y); if(q>r-th+0.6)continue; for(k=0;k<ns;k++){ var b=a+k*Math.PI*2/ns,al=x*Math.cos(b)+y*Math.sin(b),pr=Math.abs(x*Math.sin(b)-y*Math.cos(b)); if(al>=0&&pr<=hw){ p.set(cx+x,cy+y,rim[3]); break; } } }
  p.ring(cx,cy,r,function(x,y,u,v){ return u+v<-0.55?rim[4]:u+v<0.75?rim[3]:rim[2]; },th);
  p.ell(cx,cy,1.5,1.5,(o.hub||RP.brass)[3]); p.set(cx-1,cy,(o.hub||RP.brass)[4]); p.set(cx,cy-1,(o.hub||RP.brass)[4]); }

/* ---- cargo: one big thing 16x13. o: 'wool' 'yarn' 'cloth' + '|' + flags w p f ---- */
function mmCargo(p,x,y,o){ var t=o.split('|')[0],fl=o.split('|')[1]||'',f=fl.indexOf('f')>=0,w=fl.indexOf('w')>=0,pt=fl.indexOf('p')>=0,r,i,j;
  if(t==='wool'){ r=RP.wool; p.ell(x+8,y+7,7.4,5.4,r[4]); p.ell(x+4,y+5,3.4,3.4,r[4]); p.ell(x+11,y+5,3.4,3.4,r[4]); p.ell(x+7,y+4,4,3.2,r[5]); p.ell(x+4,y+4,2,1.6,r[5]);
    p.fn(x,y+9,16,4,function(i,j){ return p.has(i,j)?r[j>y+10?2:3]:null; }); p.fn(x+13,y+5,3,6,function(i,j){ return p.has(i,j)?r[3]:null; });
    p.fn(x+7,y,2,13,function(i,j){ return p.has(i,j)?RP.wood[i===x+7?4:3]:null; }); }
  else if(t==='yarn'){ r=f?['#5c4a1e','#8d7a2c','#c4a53c','#e6cb5c','#f6e690','#fffbd4']:RP.yarn;
    p.ell(x+4,y+6,4.2,5.4,r[3]); p.ell(x+11,y+6,4.2,5.4,r[3]); p.rect(x+4,y+2,8,9,r[3]);
    p.fn(x,y,16,13,function(i,j){ if(!p.has(i,j))return null; var u=i-x,v=j-y; if(v>9)return r[2]; if((u+v)%5===0)return r[2]; return v<4?r[4]:r[3]; });
    p.rect(x+6,y+2,4,9,f?RP.red[3]:RP.plast[4]); p.rect(x+9,y+2,1,9,f?RP.red[2]:RP.plast[2]); }
  else{ r=w?['#5c6a94','#9aa6c8','#cbd4e6','#eef1f6','#ffffff','#ffffff']:pt?RP.red:RP.cloth;
    p.rect(x+4,y+1,11,11,r[3]); p.rect(x+4,y+1,11,3,r[4]); p.rect(x+4,y+9,11,3,r[2]); p.set(x+15,y+1,null); p.rect(x+15,y+2,1,9,r[2]);
    if(pt)[[8,3],[12,5],[8,9]].forEach(function(q){ p.rect(x+q[0]+1,y+q[1]-1,1,3,RP.gold[w?2:4]); p.rect(x+q[0],y+q[1],3,1,RP.gold[w?2:4]); });
    else if(w){ p.rect(x+10,y+1,2,11,RP.cloth[3]); p.rect(x+10,y+9,2,3,RP.cloth[2]); }
    p.ell(x+4,y+6,3.6,5.4,r[4]); p.rect(x+3,y+3,3,7,r[2]); p.rect(x+4,y+4,1,5,r[4]); }
}
function mmSpk(p,x,y){ p.rect(x+2,y,1,5,RP.gold[5]); p.rect(x,y+2,5,1,RP.gold[5]); p.set(x+2,y+2,'#ffffff'); }
/* trolley: cargo on a low plank with two small wheels. anchor = centre of the cell */
SPX.mm_cart={w:22,h:24,ox:11,oy:14,opts:['wool'],draw:function(p,f,o){ o=o||'wool'; var W=RP.wood; mmCargo(p,3,2,o); mmBlk(p,2,15,18,3,W); p.rect(5,18,3,2,RP.iron[2]); p.rect(14,18,3,2,RP.iron[2]); p.set(5,18,RP.iron[4]); p.set(14,18,RP.iron[4]); p.outline(); mmSh(p,3,21,16,1); if((o.split('|')[1]||'').indexOf('f')>=0)mmSpk(p,17,0); }};

/* ---- track: two thin rails on rare sleepers, bare floor between. o = dir + feed code + (h = bright arrow) ---- */
SPX.mm_belt={w:24,h:24,ox:0,oy:0,opts:['1s','1sh'],draw:function(p,f,o){ o=o||'1s'; var d=+o[0],m=o[1],hi=o[2]==='h';
  function tr(x,y){ return d===1?[x,y]:d===2?[y,23-x]:d===3?[23-x,23-y]:[23-y,x]; }
  /* 1 rail, 2 sleeper, 3 arrow */
  function at(x,y){ var q=tr(x,y),u=q[0],v=q[1],a,b,cur=m==='l'||m==='r'; 
    if(cur){ if(m==='r')v=23-v; var dx=23.5-u,dy=v+0.5,r=Math.sqrt(dx*dx+dy*dy); b=r-12; a=Math.atan2(dy,dx)/(Math.PI/2)*24; } else { a=u+0.5; b=v-11.5; }
    var ab=Math.abs(b),z=((a%12)+12)%12;
    if((m==='L'||m==='B')&&v<6){ if(Math.abs(Math.abs(u-11.5)-6.5)<=0.5)return 1; if(v>2&&v<6&&Math.abs(u-11.5)<6)return 0; }
    if((m==='R'||m==='B')&&v>17){ if(Math.abs(Math.abs(u-11.5)-6.5)<=0.5)return 1; if(v>17&&v<21&&Math.abs(u-11.5)<6)return 0; }
    if(cur?(b>6&&b<=7.05||b<-6&&b>=-7.05):ab>5.9&&ab<=7.1)return 1;
    if(ab<3.4&&a-7-(3-ab)>=0&&a-7-(3-ab)<(cur?2.4:2))return 3;
    if(ab<9.1&&(cur?(b>-8&&(z>=1.5&&z<5.5)):(z>=1&&z<5)))return 2; return 0; }
  p.fn(0,0,24,24,function(x,y){ var c=at(x,y); if(!c)return (at(x,y-1)===1||(d%2===0&&at(x-1,y)===1))&&y>0?'#26143426':null; if(c===3)return hi?RP.gold[4]:'#5f312688'; if(c===2)return at(x,y-1)!==2&&at(x,y-1)!==1?'#a5734a':'#8d5d3d'; return '#a39a98'; }); }};
function mmBeltOpt(c,x,y){ var d=c.dir||0,fd=function(k){ k=(k+4)%4; var n=cell(x+DX[k],y+DY[k]); return !!(n&&n.type==='belt'&&n.dir===(k+2)%4); };
  var b=fd(d+2),l=fd(d+3),r=fd(d+1); return d+(b||(!l&&!r)?(l&&r?'B':l?'L':r?'R':'s'):(l&&r?'B':l?'l':'r')); }


/* ---- line shaft: plain muted steel tube, axis in the middle of the cell ----
   o: rods 'urdl' / U,D thin straps, b bearing, * live */
var MMST=['#454257','#6b687c','#8c8a9a','#b4b3bd'];
SPX.mm_shaft={w:24,h:26,ox:0,oy:1,n:4,opts:['rl/b*'],draw:function(p,f,o){ var a=(o||'rl/').split('/'),m=a[0]||'rl',st=a[1]||'',live=st.indexOf('*')>=0,L=RP.woodR,h=function(k){return m.indexOf(k)>=0;},i;
  function strap(y,n){ p.rect(10,y,1,n,'#83533f'); p.rect(13,y,1,n,'#6b4238'); if(live)for(var j=0;j<n;j++){ if((j+f*2)%8===0)p.set(10,y+j,'#b98260'); if((j-f*2+16)%8===0)p.set(13,y+j,'#9c6c50'); } }
  if(st.indexOf('U')>=0)strap(0,12); if(st.indexOf('D')>=0)strap(13,13);
  var x0=h('l')?0:10,x1=h('r')?24:14;
  if(h('l')||h('r'))mmSh(p,x0,16,x1-x0,2);
  if(h('u')){ p.rect(10,1,1,12,MMST[2]); p.rect(11,1,1,12,MMST[1]); p.rect(12,1,1,12,MMST[1]); p.rect(13,1,1,12,MMST[0]); }
  if(h('d')){ p.rect(10,13,1,12,MMST[2]); p.rect(11,13,2,12,MMST[1]); p.rect(13,13,1,12,MMST[0]); }
  if(h('l')||h('r')){ p.rect(x0,11,x1-x0,1,MMST[2]); p.rect(x0,12,x1-x0,2,MMST[1]); p.rect(x0,14,x1-x0,1,MMST[0]); if(live)for(i=x0;i<x1;i++)if((i-f*6+48)%24<3)p.set(i,11,MMST[3]); }
  if(st.indexOf('b')>=0){ p.rect(9,10,6,8,MMST[0]); p.rect(10,11,4,4,MMST[1]); p.rect(10,11,4,1,MMST[2]); p.rect(8,17,8,2,MMST[0]); p.rect(9,17,6,1,MMST[1]); mmSh(p,8,19,9,1); }
  else if(/[UD]/.test(st)||m.length>2||(m.length===2&&m!=='rl'&&m!=='ud')){ p.rect(9,10,6,6,MMST[0]); p.rect(10,11,4,4,MMST[1]); p.rect(10,11,4,1,MMST[2]); } }};
/* ---- water-wheel drive: one big oak cog wheel, axle into the wall ---- */
SPX.mm_wheel={w:32,h:30,ox:2,oy:3,n:9,opts:['lw'],draw:function(p,f,o){ var W=RP.wood,cx=13,cy=15,k,a0=f/9*Math.PI/2; o=o||'';
  if(o.indexOf('l')>=0){ p.rect(2,13,4,1,MMST[2]); p.rect(2,14,4,2,MMST[1]); p.rect(2,16,4,1,MMST[0]); }
  if(o.indexOf('w')>=0){ p.rect(26,8,6,14,RP.stone[3]); p.rect(26,8,6,1,RP.stone[4]); p.rect(26,21,6,1,RP.stone[2]); p.rect(27,10,5,10,RP.stone[0]); }
  p.rect(22,13,o.indexOf('w')>=0?10:4,1,MMST[2]); p.rect(22,14,o.indexOf('w')>=0?10:4,2,MMST[1]); p.rect(22,16,o.indexOf('w')>=0?10:4,1,MMST[0]);
  for(k=0;k<8;k++){ var a=a0+k*Math.PI/4+0.39; p.rect(Math.round(cx+Math.cos(a)*9)-1,Math.round(cy+Math.sin(a)*9)-1,3,3,W[Math.cos(a)+Math.sin(a)<0.4?4:2]); }
  p.ell(cx,cy,7.4,7.4,'#5a3432'); mmWheel(p,cx,cy,8,W,0,{ns:0,th:3,fill:W[2]}); for(k=0;k<4;k++){ a=a0+k*Math.PI/2; p.ell(Math.round(cx+Math.cos(a)*4.6),Math.round(cy+Math.sin(a)*4.6),1.1,1.1,'#5a3432'); } p.ell(cx,cy,2.4,2.4,RP.brass[3]); p.rect(cx-1,cy-2,2,1,RP.brass[4]); p.set(cx-2,cy-1,RP.brass[4]);
  p.outline(); mmSh(p,6,27,15,1); }};

/* ---- steam engine: green boiler on a brick hearth, chimney, red flywheel ---- */
SPX.mm_steam={w:28,h:44,ox:2,oy:20,n:6,opts:['on'],draw:function(p,f,o){ var on=o==='on',I=RP.iron,G=RP.roofG,K=RP.brick,B=RP.brass,a=f/6*Math.PI*2,g=RP.glow;
  /* chimney */
  p.rect(5,6,5,14,I[2]); p.rect(5,6,2,14,I[3]); p.rect(4,4,7,2,I[3]); p.rect(4,4,7,1,I[4]);
  /* boiler */
  p.rect(3,18,17,11,G[3]); p.rect(3,18,17,3,G[4]); p.rect(3,26,17,3,G[2]); p.del(3,18,1,1); p.del(19,18,1,1); p.rect(8,18,2,11,B[3]); p.rect(8,18,2,2,B[4]); p.rect(8,26,2,3,B[2]);
  /* hearth */
  p.rect(3,29,17,11,K[3]); p.rect(3,29,17,1,K[4]); p.rect(3,39,17,1,K[2]);
  p.rect(5,32,7,7,'#3b1f2a'); p.rect(6,31,5,1,'#3b1f2a'); if(on){ p.rect(5,35,7,4,g[2]); p.rect(6,34-(f%2),2,3+(f%2),g[2]); p.rect(9,33+(f%2),2,3,g[2]); p.rect(6,36,5,3,g[4]); } else p.rect(5,37,7,2,'#5a3038');
  /* flywheel + rod */
  var cx=18,cy=31,kx=cx+Math.round(Math.cos(a)*4),ky=cy+Math.round(Math.sin(a)*4);
  var q=new Px(28,44); mmWheel(q,cx,cy,7,RP.red,a,{ns:3,th:2,fill:'#4a2030',fat:1}); q.outline(); p.outline(); p.blit(q,0,0);
  p.line(16,22,kx,ky,I[4]); p.line(17,22,kx+1,ky,I[2]); p.rect(15,20,4,3,B[3]); p.rect(15,20,4,1,B[5]); p.rect(kx,ky,2,2,B[5]);
  mmSh(p,4,41,18,1); }};

/* ================= SPINNING ================= */
/* jenny: a big hand wheel over a plain bench, a fat cop on each side */
SPX.mm_spinner={w:28,h:40,ox:2,oy:16,n:4,draw:function(p,f){ var W=RP.wood;
  p.ell(14,17,8.4,8.4,'#63403a'); mmWheel(p,14,17,9,RP.woodP,f/4*Math.PI/3,{ns:6,th:2});
  p.rect(5,28,18,3,W[4]); p.rect(5,28,18,1,W[5]); p.rect(5,31,18,3,W[2]); p.rect(6,34,3,3,W[3]); p.rect(19,34,3,3,W[2]);
  var q=new Px(28,40); [5,19].forEach(function(x){ mmCyl(q,x,20,4,8,RP.yarn); q.rect(x+1,18,2,2,RP.iron[4]); }); q.outline('#3d3a30'); p.blit(q,0,0);
  p.outline(); mmFoot(p,6,38,16); }};
/* water frame: red press, a row of white rovings over a row of green cops */
SPX.mm_wframe={w:28,h:40,ox:2,oy:16,n:3,draw:function(p,f){ var W=RP.woodR,k;
  p.rect(5,8,18,29,W[1]); for(k=0;k<3;k++){ var x=7+k*5; mmCyl(p,x,12,4,7,RP.wool); p.rect(x+1,21,2,5,RP.wool[3]); mmCyl(p,x,25,4,7,RP.yarn); p.rect(x,25+((f+k)%3)*2+1,4,1,RP.yarn[2]); }
  p.rect(5,20,18,2,RP.brass[3]); p.rect(5,20,18,1,RP.brass[4]);
  p.rect(5,8,2,29,W[4]); p.rect(21,8,2,29,W[2]); p.rect(4,7,20,3,W[3]); p.rect(4,7,20,1,W[5]); p.rect(5,32,18,3,W[3]); p.rect(5,32,18,1,W[4]); p.del(8,35,12,2);
  p.outline(); mmFoot(p,6,38,16); }};
/* mule: teal cast-iron body, red carriage rolling out on its threads */
var MMUL=[0,1,3,5,4,2];
SPX.mm_mule={w:28,h:40,ox:2,oy:16,n:6,draw:function(p,f){ var G=RP.roofT,k,c=25+MMUL[f];
  p.rect(4,9,20,14,G[3]); p.rect(4,9,20,2,G[4]); p.rect(22,11,2,12,G[2]); p.rect(6,13,16,6,G[1]); for(k=0;k<3;k++)mmCyl(p,7+k*5,13,4,6,RP.wool); p.rect(4,21,20,2,G[2]);
  p.rect(6,23,2,14,RP.iron[3]); p.rect(20,23,2,14,RP.iron[2]); p.rect(8,23,12,c-22,G[0]);
  for(k=0;k<4;k++){ p.rect(8+k*3+(k>1?1:0),23,1,c-20,RP.wool[4]); }
  var q=new Px(28,40); for(k=0;k<4;k++){ var x=6+k*4; q.rect(x+1,c,3,5,RP.yarn[3]); q.rect(x+1,c,1,5,RP.yarn[4]); } mmBlk(q,3,c+4,22,5,RP.red); q.outline('#2f2430'); p.blit(q,0,0);
  p.outline(); mmFoot(p,5,38,18); }};

/* ================= WEAVING: white warp above, finished cloth below ================= */
function mmWarp(p,x,y,w,h){ p.fn(x,y,w,h,function(i,j,u,v){ return u%3===2?RP.wool[2]:RP.wool[4]; }); }
function mmCloth(p,x,y,w,h,r){ p.rect(x,y,w,h,r[3]); p.rect(x,y,w,2,r[4]); p.rect(x,y+h-2,w,2,r[2]); }
var MMSH=[0,3,7,8,5,1];
SPX.mm_loom={w:28,h:40,ox:2,oy:16,n:6,draw:function(p,f){ var W=RP.wood,x=7+MMSH[f]*8/8;
  mmWarp(p,8,12,12,12); mmCloth(p,8,24,12,9,RP.cloth);
  p.rect(5,8,3,29,W[4]); p.rect(20,8,3,29,W[2]); p.rect(20,8,1,29,W[3]);
  p.ell(14,11,0,0,W[3]); p.rect(7,9,14,4,W[3]); p.rect(7,9,14,1,W[5]); p.rect(7,12,14,1,W[2]);
  p.rect(7,32,14,3,W[3]); p.rect(7,32,14,1,W[4]);
  p.rect(x,21,6,3,W[1]); p.rect(x,21,6,2,RP.brass[4]);
  p.outline(); mmFoot(p,6,38,16); }};
/* flying shuttle: pale loom, a long red race sticking out on both sides */
SPX.mm_sloom={w:28,h:40,ox:2,oy:16,n:6,draw:function(p,f){ var W=RP.woodP,D=RP.woodR,x=8+MMSH[f];
  mmWarp(p,8,11,12,10); mmCloth(p,8,26,12,8,RP.cloth);
  p.rect(6,9,3,28,W[4]); p.rect(19,9,3,28,W[2]); p.rect(19,9,1,28,W[3]);
  p.rect(5,8,18,3,W[3]); p.rect(5,8,18,1,W[5]); p.rect(7,33,14,2,W[3]);
  p.rect(12,5,4,3,D[3]); p.rect(12,5,4,1,D[4]);
  p.rect(3,20,22,6,D[3]); p.rect(3,20,22,1,D[4]); p.rect(3,25,22,1,D[2]); p.rect(7,22,14,2,D[1]); p.rect(x-1,22,6,2,RP.brass[4]);
  p.outline(); mmFoot(p,6,38,16); }};
/* power loom: iron arch with a red flywheel */
SPX.mm_pwloom={w:28,h:40,ox:2,oy:16,n:6,draw:function(p,f){ var I=RP.iron;
  mmWarp(p,8,12,12,12); mmCloth(p,8,24,12,9,RP.cloth); p.rect(7,22+(f<3?0:1),14,2,I[4]);
  p.rect(5,10,3,27,I[4]); p.rect(20,10,3,27,I[2]); p.rect(7,7,14,3,I[4]); p.rect(6,8,2,2,I[4]); p.rect(20,8,2,3,I[3]); p.rect(8,7,12,1,I[5]); p.rect(8,10,12,2,I[2]); p.rect(7,33,14,2,I[3]);
  var q=new Px(28,40); mmWheel(q,20,28,5,RP.red,0,{ns:0,th:2,fill:RP.red[2]}); q.rect(Math.round(20+Math.cos(f/6*6.283)*3),Math.round(28+Math.sin(f/6*6.283)*3),1,1,RP.gold[5]); q.rect(Math.round(20-Math.cos(f/6*6.283)*3),Math.round(28-Math.sin(f/6*6.283)*3),1,1,RP.red[0]); q.outline(); p.outline(); p.blit(q,0,0); mmFoot(p,6,38,16); }};
/* jacquard: walnut loom, a tall chain of punched cards, red-and-gold cloth */
SPX.mm_jqloom={w:28,h:40,ox:2,oy:16,n:5,draw:function(p,f){ var W=RP.woodR,C=RP.woodP,j,k;
  mmWarp(p,8,20,12,5); mmCloth(p,8,25,12,9,RP.red); [[9,27],[13,29],[17,27]].forEach(function(q){ p.rect(q[0],q[1],2,2,RP.gold[4]); });
  p.rect(5,17,3,20,W[4]); p.rect(20,17,3,20,W[2]); p.rect(4,17,20,3,W[3]); p.rect(4,17,20,1,W[4]); p.rect(7,33,14,2,W[3]);
  /* cards 5 px high crawl up */
  for(j=0;j<14;j++){ var q=(j+f)%5,n=Math.floor((j+f)/5); p.rect(8,3+j,12,1,q===4?C[2]:q===0?C[5]:C[4]); if(q===1||q===2)[[1,5,9],[3,6,9],[1,4,8]][n%3].forEach(function(u){ p.rect(9+u-1,3+j,2,1,'#6b4a40'); }); }
  p.rect(7,3,1,14,W[3]); p.rect(20,3,1,14,W[2]);
  p.outline(); mmFoot(p,6,38,16); }};
/* bleachery: one white sheet over one round tub */
SPX.mm_bleach={w:28,h:40,ox:2,oy:16,n:4,draw:function(p,f){ var W=RP.wood,s=['#a9b6d4','#d5dcea','#f4f6fa','#ffffff'],d=[0,1,2,1][f];
  p.rect(5,9,2,16,W[4]); p.rect(21,9,2,16,W[2]); p.rect(4,7,20,2,W[3]); p.rect(4,7,20,1,W[5]);
  p.ell(14,26,9.4,2.6,W[4]); p.ell(14,26,8,1.6,'#86c4b4'); p.rect(7,27,14,1,'#a5dcc4');
  p.fn(8,8,12,17,function(x,y,u,v){ if(v===0)return s[3]; return u<4?s[3]:u<5?s[1]:u<9?s[2]:u<10?s[1]:u===11?s[0]:s[2]; });
  p.rect(8+d,24,11-d,3,s[2]); p.rect(8+d,26,11-d,1,s[1]); p.rect(18-d*3,27,2,1,'#e6f8dc');
  p.fn(4,27,20,11,function(x,y,u,v){ var e=(u-9.5)/10,yy=Math.round(Math.sqrt(1-e*e)*2),in_=v>7?1:0,t=v-yy+1; if(t<0||v>8+yy||u<in_||u>19-in_)return null; if(t===4)return u<14?RP.iron[4]:RP.iron[3]; return t===0?W[5]:u<4?W[4]:u<15?W[3]:W[2]; });
  p.outline(); mmFoot(p,7,38,14); }};

/* ================= TRADE ================= */
/* plain pennant: up & green / half-mast & red */
function mmFlag(p,x,y,h,on){ var c=on?['#8edb62','#57ae48']:['#dd5a4e','#a8323c']; p.rect(x,y,1,h,RP.wood[4]); y+=on?0:5; p.rect(x+1,y,5,2,c[0]); p.rect(x+1,y+2,5,2,c[1]); p.set(x+6,y+1,c[0]); p.set(x+6,y+2,c[1]); }
function mmBale(p,x,y,w,h){ var r=RP.wool; p.rect(x,y,w,h,r[4]); p.rect(x,y,w,2,r[5]); p.rect(x+w-1,y+1,1,h-1,r[2]); p.rect(x,y+h-2,w,2,r[3]); p.rect(x+(w>>1)-1,y,2,h,RP.wood[3]); p.rect(x+(w>>1)-1,y,2,2,RP.wood[4]); }
SPX.mm_gate={w:28,h:40,ox:2,oy:16,opts:['on'],draw:function(p,f,o){ if(o!=='ico')mmFlag(p,16,7,11,o==='on'); var q;
  q=new Px(28,40); mmBale(q,8,18,10,9); q.outline(); p.outline(); p.blit(q,0,0); q=new Px(28,40); mmBale(q,4,28,9,9); mmBale(q,14,28,9,9); q.outline(); p.blit(q,0,0); mmFoot(p,5,38,18); }};
/* dock: one hand cart with one crate */
SPX.mm_dock={w:28,h:40,ox:2,oy:16,opts:['on'],draw:function(p,f,o){ var W=RP.wood,C=RP.woodP,q; if(o!=='ico')mmFlag(p,18,7,18,o==='on');
  p.rect(7,16,11,10,C[3]); p.rect(7,16,11,2,C[4]); p.rect(17,17,1,9,C[2]); p.rect(7,21,11,1,C[2]);
  p.outline(); q=new Px(28,40); mmBlk(q,4,26,18,5,W); q.rect(22,25,3,2,W[3]); q.rect(20,31,2,6,W[2]); q.outline(); p.blit(q,0,0); q=new Px(28,40); mmWheel(q,11,32,5,RP.woodR,0.78,{ns:4,th:2,fill:'#5f3126'}); q.outline(); p.blit(q,0,0); mmFoot(p,6,38,16); }};
/* warehouse rack: two shelves, two big things on each */
SPX.mm_wh={w:28,h:40,ox:2,oy:16,opts:['0','1','2'],draw:function(p,f,o){ var W=RP.wood,s=+(o||0);
  p.rect(4,9,20,28,'#6a4034');
  function roll(x,r){ p.art(x,13,['..444..','.44444.','4433333','4431333','3333333','.33332.','..222..'],{4:r[4],3:r[3],2:r[2],1:r[1]}); }
  function hank(x,y){ p.rect(x,y,7,7,RP.yarn[3]); p.rect(x,y,7,2,RP.yarn[4]); p.rect(x,y+5,7,2,RP.yarn[2]); p.rect(x+3,y,2,7,RP.plast[4]); }
  function box(x,y){ mmBlk(p,x,y,7,7,RP.woodP); p.rect(x,y+3,7,1,RP.woodP[2]); }
  roll(6,RP.cloth); if(s===1)hank(15,13); else roll(15,s?RP.red:RP.cloth);
  if(s===2){ box(6,27); hank(15,27); } else { hank(6,27); if(s)hank(15,27); else box(15,27); }
  p.rect(4,20,20,3,W[3]); p.rect(4,20,20,1,W[4]); p.rect(4,34,20,3,W[3]); p.rect(4,34,20,1,W[4]);
  p.rect(4,9,2,28,W[4]); p.rect(22,9,2,28,W[2]); p.rect(3,7,22,3,W[3]); p.rect(3,7,22,1,W[5]);
  p.outline(); mmFoot(p,5,38,18); }};
SPX.mm_gear={w:function(o){return (+o||5)*2+7;},h:function(o){return (+o||5)*2+7;},ox:0,oy:0,n:4,opts:['5'],draw:function(p,f,o){ var r=+o||5,c=r+3,k; for(k=0;k<10;k++){ var a=(k+f/4)*Math.PI/5; p.rect(Math.round(c+Math.cos(a)*(r+1))-1,Math.round(c+Math.sin(a)*(r+1))-1,2,2,RP.wood[3]); } mmWheel(p,c,c,r,RP.wood,f/4*Math.PI/5,{ns:4,th:2,fill:'#4b2a2a'}); p.outline(); }};
function drawGear(cx,cy,r,a){ r=Math.max(3,Math.round(r)); spr('mm_gear',cx-r-3,cy-r-3,((Math.floor(a/(Math.PI/20))%4)+4)%4,String(r)); }

/* ================= CELLS ================= */
var MMSPR={spinner:'mm_spinner',wframe:'mm_wframe',mule:'mm_mule',loom:'mm_loom',sloom:'mm_sloom',pwloom:'mm_pwloom',jqloom:'mm_jqloom',bleach:'mm_bleach'};
var MMFPS={spinner:7,wframe:6,mule:4,loom:6,sloom:10,pwloom:12,jqloom:5,bleach:2};
function mmItemO(it){ var f=(it.w?'w':'')+(it.p?'p':'')+(it.f?'f':''); return it.t+(f?'|'+f:''); }
/* trolleys glide between cells: remember where every item stood before the last hop */
var MMGL=typeof WeakMap!=='undefined'?new WeakMap():null;
function mmTrack(it,x,y,t){ var g=MMGL.get(it); if(!g){ g={x:x,y:y,px:x,py:y,t:-9}; MMGL.set(it,g); } else if(g.x!==x||g.y!==y){ var near=Math.abs(g.x-x)+Math.abs(g.y-y)===1; g.px=near?g.x:x; g.py=near?g.y:y; g.x=x; g.y=y; g.t=t; } return g; }
function mmCartAt(it,x,y,px,py,t,late){ var g=mmTrack(it,x,y,t),q=Math.max(0,Math.min(1,(t-g.t)/0.1)),dx=(g.px-x)*(1-q),dy=(g.py-y)*(1-q); if(!late&&(dx>0.01||dy>0.01))return; spr('mm_cart',px+FT/2+dx*FT,py+FT/2+dy*FT,0,mmItemO(it)); }
function drawCell(c,x,y,px,py,t){
  var k,n,i; t=t||0;
  if(c.type==='belt'){
    var hot=S.tool==='belt'||(HOV&&HOV[0]===x&&HOV[1]===y)||ctx.globalAlpha<1;
    spr('mm_belt',px,py,0,mmBeltOpt(c,x,y)+(hot?'h':''));
    if(c.item){ if(MMGL&&ctx.globalAlpha===1)mmCartAt(c.item,x,y,px,py,t); else spr('mm_cart',px+FT/2,py+FT/2,0,mmItemO(c.item)); }
    /* a trolley that has just left for the cell on the left / above is still partly here */
    if(MMGL)for(i=0;i<2;i++){ n=cell(x-(i?0:1),y-(i?1:0)); if(n&&n.type==='belt'&&n.item){ var g=MMGL.get(n.item); if(g&&g.px===x&&g.py===y&&t-g.t<0.1&&t>=g.t)mmCartAt(n.item,x-(i?0:1),y-(i?1:0),px-(i?0:FT),py-(i?FT:0),t,1); } }
  }else if(c.type==='shaft'){
    var m='',st='',L='urdl'; for(k=0;k<4;k++){ n=cell(x+DX[k],y+DY[k]); if(!n)continue; if(n.type==='shaft'||n.type==='wheel')m+=L[k]; else if(isMachine(n)){ if(k%2)m+=L[k]; else st+=k?'D':'U'; } }
    spr('mm_shaft',px,py,c.live?((t*6)|0)%4:0,m+'/'+st+(((x+y)%2||m.length<2)&&!/[UD]/.test(st)?'b':'')+(c.live?'*':''));
  }else if(c.type==='wheel'&&c.v==='steam'){
    var on=!!c.live; spr('mm_steam',px,py,on?((t*7)|0)%6:0,on?'on':'off');
    if(on)for(k=0;k<3;k++){ var a=((t*0.5+k/3)%1),sx=Math.round(px+5+a*a*6),sy=Math.round(py-18-a*14),r=a<0.3?1:2; ctx.fillStyle='rgba(236,226,220,'+(0.6*(1-a)).toFixed(2)+')'; ctx.fillRect(sx-r+1,sy-r,r*2-1,r*2+1); ctx.fillRect(sx-r,sy-r+1,r*2+1,r*2-1); }
  }else if(c.type==='wheel'){
    n=cell(x-1,y); spr('mm_wheel',px,py,((t*(c.live?6:1.5))|0)%9,(n&&(n.type==='shaft'||n.type==='wheel')?'l':'')+(!S.grid||!S.grid[0]||x>=S.grid[0].length-1||S.grid.length<4?'w':''));
  }else if(isMachine(c)){
    var key=defKey(c),s=MMSPR[key]||MMSPR[c.type],w=c.state==='работает';
    spr(s,px,py,w?((t*(MMFPS[key]||8)+x*2+y)|0)%SPX[s].n:0);
    status(c,px,py);
  }else if(c.type==='gate')spr('mm_gate',px,py,0,c.on?'on':'off');
  else if(c.type==='dock')spr('mm_dock',px,py,0,c.auto===false?'off':'on');
  else if(c.type==='wh')spr('mm_wh',px,py,0,String((x+y*2)%3));
}
/* one lamp on the right shoulder, a thin progress line under the working machine, upgrade rivets at the feet */
SPX.mm_lamp={w:5,h:5,ox:0,oy:0,opts:['g','y','r'],draw:function(p,f,o){ var r={g:['#3f9a45','#6fd65c','#d3ff9a'],y:['#c98a1c','#ffc93a','#fff6b0'],r:['#a82f38','#e2453c','#ffb49a']}[o||'g']; p.rect(1,0,3,5,INK); p.rect(0,1,5,3,INK); p.rect(1,1,3,3,r[1]); p.set(1,1,r[2]); p.set(3,3,r[0]); }};
function status(c,px,py){
  var a=c.type==='spinner'?S.upS:c.type==='loom'?S.upL:0,b=c.type==='spinner'?S.upS2:c.type==='loom'?S.upL2:0,q;
  for(q=0;q<(a||0);q++)R(px+4+q*3,py+19,2,2,RP.gold[4]); for(q=0;q<(b||0);q++)R(px+18-q*3,py+19,2,2,'#93cce0');
  if(!c.state)return;
  if(c.busy&&c.state==='работает'){ var d=DEF[c.type]; R(px+3,py+23,18,1,'rgba(38,20,52,0.45)'); R(px+3,py+23,Math.max(0,Math.min(18,Math.round(18*(c.prog||0)/d.time))),1,'#ffd35a'); }
  spr('mm_lamp',px+19,py-5,0,c.state==='работает'?'g':(c.state==='нет сырья'||c.state==='выход забит')?'y':'r');
}

/* ================= GUIDE ================= */
SPX.mm_spark={w:7,h:7,ox:3,oy:3,n:2,draw:function(p,f){ var g=RP.gold; p.art(0,0,f?['...4...','...5...','..555..','4555554','..555..','...5...','...4...']:['.......','...4...','...5...','.45554.','...5...','...4...','.......'],{4:g[4],5:'#fffbe0'}); }};
function drawGuide(now){
  var cv=document.getElementById('gcv'); if(!cv||!GSC[GSEL])return;
  if(cv.width!==FT*8){ cv.width=FT*8; cv.height=FT*3; }
  var g=cv.getContext('2d'); g.imageSmoothingEnabled=false;
  var sc=GSC[GSEL], main=ctx, oldGrid=S.grid, x, y, mock=[[],[],[]], its=sc.items(now);
  for(y=0;y<3;y++)for(x=0;x<8;x++)mock[y].push(null);
  sc.tiles.forEach(function(s){
    var c=mk(s.type,s.dir-0); if(c.type==='belt')c.dir=s.dir; if(isMachine(c)){c.state='работает';c.busy=true;c.prog=(now*0.9%1)*DEF[c.type].time;} if(c.live!==undefined)c.live=true; mock[s.y][s.x]=c;
  });
  S.grid=mock; ctx=g;
  try{
    g.fillStyle='#2a261e'; g.fillRect(0,0,FT*8,FT*3);
    for(y=0;y*T<FT*3;y++)for(x=0;x*T<FT*8;x++)drawFloor(x,y,x*T,y*T);
    /* track first, trolleys on it, then machines: goods roll in and out from behind them */
    forCells(function(c,gx,gy){ if(c.type==='belt')drawCell(c,gx,gy,gx*FT,gy*FT,now); });
    its.forEach(function(it){ if(it.t!=='e')spr('mm_cart',it.x*FT,it.y*FT+FT/2,0,it.t); });
    forCells(function(c,gx,gy){ if(c.type!=='belt')drawCell(c,gx,gy,gx*FT,gy*FT,now); });
    its.forEach(function(it,i){ if(it.t==='e')spr('mm_spark',it.x*FT,it.y*FT+FT/2,((now*8+i)|0)%2); });
  } finally { ctx=main; S.grid=oldGrid; }
}

/* ================= TOOL ICONS (24x24) ================= */
var MMICO={belt:1,shaft:1,wheel:['mm_wheel',0,'l'],steam:['mm_steam',1,'on',[4,5,6,7,8,9,10,11,12,13,20,21,37,38]],spinner:['mm_spinner',0,,[30,33,34,35,36]],wframe:['mm_wframe',0,,[11,14,15,23,28,29,33]],mule:['mm_mule',2,,[10,14,15,24]],loom:['mm_loom',2,,[14,15,16,17,27,28,29]],sloom:['mm_sloom',2,,[13,14,15,16,28,29,30,34,35]],pwloom:['mm_pwloom',2,,[13,14,15,16,17,18,36]],jqloom:['mm_jqloom',0,,[13,14,15,16,17,22,23,27,28,31,34,35]],bleach:['mm_bleach',0,,[11,12,13,14,15,16,17]],gate:['mm_gate',0,'ico'],dock:['mm_dock',0,'ico'],wh:['mm_wh',0,'0',[11,12,24,25,30,35,36]]};
function mmIconPx(k){ var d=MMICO[k],s,p=new Px(24,24),x0=99,x1=-1,y0=99,y1=-1,x,y; 
  if(k==='belt'){ s=spxPx('mm_belt',0,'1sh'); p.blit(s,0,1); p.blit(spxPx('mm_cart',0,'wool'),1,-1); return p; }
  if(k==='shaft'){ p.rect(0,8,24,2,MMST[3]); p.rect(0,10,24,2,MMST[2]); p.rect(0,12,24,2,MMST[1]); p.rect(8,6,8,14,'#7a5744'); p.rect(8,6,8,2,'#a07a60'); p.rect(9,8,6,6,MMST[2]); p.rect(9,8,6,2,MMST[3]); p.rect(6,18,12,3,'#7a5744'); p.outline(); return p; }
  s=spxPx(d[0],d[1],d[2]); var cut=d[3]||[];
  if(cut.length){ var s2=new Px(s.w,s.h-cut.length),yy=0; for(y=0;y<s.h;y++)if(cut.indexOf(y)<0){ for(x=0;x<s.w;x++)if(s.has(x,y))s2.set(x,yy,s.hex(x,y)); yy++; } s=s2; }
  for(y=0;y<s.h;y++)for(x=0;x<s.w;x++)if(s.has(x,y)){ x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); }
  var h=y1-y0+1,w=x1-x0+1; p.blit(s,Math.round((24-w)/2)-x0,(h>24?0:Math.round((24-h)/2))-y0); return p; }
SPX.mm_icon={w:24,h:24,ox:0,oy:0,n:1,opts:['belt'],draw:function(p,f,o){ p.blit(mmIconPx(o||'belt'),0,0); }};
if(typeof document!=='undefined'&&document){ (function(){ for(var k in MMICO){ try{ ICO[k]=mmIconPx(k).canvas().toDataURL(); var im=new Image(); im.src=ICO[k]; ICI[k]=im; }catch(e){} } })(); }
/* tool icons are 24px: show them 1:1 so that pixels stay square */
function ti(k){ return ICO[k]?'<img class="ti" src="'+ICO[k]+'"'+(MMICO[k]?' style="width:24px;height:24px"':'')+'>':''; }
