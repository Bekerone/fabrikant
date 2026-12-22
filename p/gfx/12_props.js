/* ---------- village props: market stall, notice board, pasture, washing place, lamps, small life ---------- */
var PR_LEN=RP.wool;
function prLantern(p,x,y,lit){ var g=lit?RP.glow:RP.glass; p.rect(x+2,y,1,1,RP.iron[2]); p.rect(x+1,y+1,3,1,RP.iron[3]); p.rect(x,y+2,5,1,RP.iron[1]); p.rect(x,y+3,5,4,RP.iron[1]); p.rect(x+1,y+3,3,4,g[lit?4:2]); p.set(x+1,y+3,g[5]); p.set(x+2,y+5,lit?g[5]:g[3]); p.set(x+3,y+6,g[lit?2:1]); p.rect(x,y+7,5,1,RP.iron[2]); }
/* wicker basket */
function prBasket(p,x,y,w,h){ p.fn(x,y,w,h,function(a,b,u,v){ if((v===h-1)&&(u===0||u===w-1))return null; var k=((u>>1)+(v>>1))&1; return v===0?RP.wood[5]:u===w-1||v===h-1?RP.wood[2]:k?RP.wood[4]:RP.wood[3]; }); }
/* open crate, seen from above and front: top opening th px */
function prCrate(p,x,y,w,h,th){ p.rect(x,y,w,h,INK); p.rect(x+1,y+1,w-2,th,RP.wood[1]); p.planksH(x+1,y+th+1,w-2,h-th-2,RP.wood,4,x); p.rect(x+1,y+th+1,w-2,1,RP.wood[5]); p.rect(x+1,y+th+1,2,h-th-2,RP.wood[4]); p.rect(x+w-3,y+th+1,2,h-th-2,RP.wood[2]); }
function prSkein(p,x,y,r){ p.art(x,y,['.ab.','abcb','abcb','bccd','.cd.'],{a:r[5],b:r[4],c:r[3],d:r[2]}); }
function prWoolHeap(p,cx,cy,rx,ry,s){ p.ell(cx,cy,rx,ry,function(x,y,u,v){ var l=-(u*0.4+v*0.9)+(ph(x>>1,y>>1,s)-0.5)*0.8; return RP.wool[l>0.5?5:l>0?4:l>-0.55?3:2]; }); }
SPX.pr_stall={w:100,h:72,ox:10,oy:68,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',L=10,R0=90,b=68,x,y,i,w=RP.wood;
  /* back: dark inside of the booth with shelves */
  p.rect(L+2,30,76,24,'#3a2028'); p.planksV(L+3,30,74,22,['#2a1824','#3a2028','#4a2a2c','#55322f','#63403a','#744d42'],6,3); p.rect(L+3,41,74,2,w[1]); p.rect(L+3,41,74,1,w[3]);
  /* skeins on pegs and folded cloth on the shelf */
  var yr=[RP.yarn,RP.red,RP.cloth,RP.gold,RP.velvet]; for(i=0;i<5;i++)prSkein(p,L+20+i*5,35+(i%2),yr[i]);
  [[RP.red,57],[RP.cloth,65],[RP.yarn,73]].forEach(function(q){ for(var j=0;j<3;j++){ p.rect(L+q[1]-6,34+j*2+1,7,2,q[0][3-(j%2)]); p.rect(L+q[1]-6,34+j*2+1,7,1,q[0][4]); } });
  /* posts */
  [L+1,R0-4].forEach(function(q){ p.rect(q-1,28,5,b-29,INK); p.rect(q,28,3,b-30,w[3]); p.rect(q,28,1,b-30,w[5]); p.rect(q+2,28,1,b-30,w[2]); });
  /* counter: top board + planked front with cloth runner */
  p.rect(L-2,48,84,8,INK); p.rect(L-1,49,82,5,w[4]); p.rect(L-1,49,82,1,w[5]); for(i=0;i<74;i+=9)p.rect(L+i+2,51+(i%2),5,1,w[3]); p.rect(L-1,54,82,1,w[2]);
  p.rect(L,56,80,b-57,INK); p.planksV(L+1,56,78,b-58,w,7,9); p.dark(L+1,56,78,2,0.4); p.rect(L+1,b-4,78,1,w[1]);
  p.fn(L+24,55,34,9,function(a,c,u,v){ var e=[9,8,8,7,7,8,8,9][u%8]; if(v>=e)return null; if(v===e-1)return RP.gold[3]; return v===0?RP.cloth[4]:((u+v)%9===0)?RP.cloth[2]:RP.cloth[3]; });
  /* goods on the counter */
  prCrate(p,L+2,40,18,13,5); prWoolHeap(p,L+11,41,8,4,3); prWoolHeap(p,L+7,39,4,3,8);
  prBasket(p,L+57,47,11,6); [[58,RP.red],[62,RP.yarn],[65,RP.gold]].forEach(function(q){ p.ell(L+q[0]+1,45,2,2,function(a,c,u,v){ return q[1][u+v<-0.4?5:u+v>0.7?2:3]; }); p.set(L+q[0]+1,46,q[1][2]); });
  /* on the ground: sack, basket, bolts standing in a barrel */
  p.ell(L+7,b-8,7,7,function(a,c,u,v){ var l=-(u*0.6+v*0.7); return RP.woodP[l>0.5?5:l>0?4:l>-0.5?3:2]; }); prWoolHeap(p,L+7,b-14,5,3,12); p.line(L+4,b-9,L+3,b-4,RP.woodP[2]); p.line(L+9,b-10,L+10,b-5,RP.woodP[2]);
  p.rect(L+66,b-14,12,13,INK); p.planksV(L+67,b-13,10,11,w,3,4); p.rect(L+67,b-11,10,1,RP.iron[3]); p.rect(L+67,b-5,10,1,RP.iron[2]); p.rect(L+76,b-13,1,11,w[1]);
  [[66,9,RP.red],[70,12,RP.gold],[74,8,RP.cloth]].forEach(function(q){ p.rect(L+q[0],b-14-q[1],5,q[1]+1,INK); p.rect(L+q[0]+1,b-13-q[1],3,q[1],q[2][3]); p.rect(L+q[0]+1,b-13-q[1],1,q[1],q[2][5]); p.rect(L+q[0]+3,b-13-q[1],1,q[1],q[2][2]); p.set(L+q[0]+2,b-13-q[1],q[2][1]); });
  /* awning: slanting striped canvas with a scalloped edge */
  for(y=5;y<25;y++){ var t=(y-5)/19,in_=Math.round(6*(1-t)); for(x=L-6+in_;x<R0+6-in_;x++){ var u=(x-50)/(44+6*t)*48+48,k=Math.floor(u/8),q=((u%8)+8)%8,r=(k&1)?RP.wool:RP.red,z=t<0.1?5:t<0.3?4:t<0.75?3:2; if(q<1.2&&z<5)z++; if(q>6.8)z--; if(y%7===3&&q>2&&q<5&&t>0.3)z=Math.max(1,z-1); if((k&1)&&z<3)z=2; p.set(x,3+y,r[z]); } }
  p.rect(L,7,80,1,w[4]); p.rect(L,8,80,1,w[2]);
  for(x=L-6;x<R0+6;x++){ u=(x-50)/50*48+48;k=Math.floor(u/8);q=Math.floor(((u%8)+8)%8);r=(k&1)?RP.wool:RP.red; var dd=[3,5,6,7,7,6,5,3][q]; for(y=0;y<dd;y++)p.set(x,28+y,y===0?r[2]:y===dd-1?r[2]:q===0?r[2]:r[3+(q<3&&y>1?1:0)]); }
  prLantern(p,L-5,35,lit); prLantern(p,R0,35,lit); p.set(L-3,34,INK); p.set(R0+2,34,INK);
  natOut(p); /* shade the awning throws on goods */ p.dark(L+3,35,74,3,0.35); }};
SPX.pr_board={w:32,h:38,ox:16,oy:36,draw:function(p){ var w=RP.wood; [5,24].forEach(function(x){ p.rect(x,8,3,28,w[3]); p.rect(x,8,1,28,w[5]); p.rect(x+2,8,1,28,w[1]); p.set(x-1,35,w[1]); p.set(x+3,35,w[1]); });
  p.rect(4,10,24,17,w[1]); p.planksH(5,11,22,15,RP.woodP,5,4); p.rect(4,10,24,1,w[4]); p.rect(4,26,24,1,w[2]); p.rect(4,11,1,15,w[4]); p.rect(27,11,1,15,w[2]);
  function pap(x,y,W,H,c,s){ p.rect(x+1,y+1,W,H,RP.woodP[1]); p.rect(x,y,W,H,c); p.rect(x,y+H-1,W,1,RP.wool[2]); for(var j=2;j<H-1;j+=2)p.rect(x+1,y+j,W-2-((j*s)%3),1,'#9a8a94'); p.set(x+(W>>1),y,RP.red[3]); }
  pap(7,13,6,8,RP.wool[5],1); pap(14,12,5,6,'#f7e2b0',2); pap(20,14,6,8,RP.wool[4],1); pap(14,19,5,6,'#cfe0ea',2); p.rect(8,22,3,3,'#f7e2b0'); p.set(24,20,RP.red[3]); p.set(24,21,RP.red[2]);
  /* little roof */ for(var y=0;y<7;y++){ var h=Math.round(11+y*0.75); for(var x=16-h;x<16+h;x++){ var k=((x+(y>>1)%2*2)%5+5)%5; p.set(x,2+y,y===0?RP.roofR[5]:(y&1)===0?(k===0?RP.roofR[1]:RP.roofR[3]):(k===0?RP.roofR[1]:k===1?RP.roofR[4]:RP.roofR[2])); } } p.rect(4,9,24,1,w[1]); p.outline(); }};
SPX.pr_well={w:40,h:48,ox:20,oy:44,draw:function(p){ var w=RP.wood,x,y; /* ring */
  p.ell(20,30,14,6,RP.stoneW[4]); p.fn(5,30,31,14,function(a,b,u,v){ var q=(a-20)/14.4,lim=30+6*Math.sqrt(Math.max(0,1-q*q))+7; if(Math.abs(q)>1||b>lim)return null; var row=Math.floor((b-6*Math.sqrt(Math.max(0,1-q*q)))/4),k=((b-Math.round(6*Math.sqrt(Math.max(0,1-q*q))))%4+4)%4,m=((a+row*3)%7+7)%7,sh=q<-0.5?1:q>0.55?-1:0; if(k===3||m===0)return RP.stoneW[1]; return RP.stoneW[Math.max(1,3+sh+(k===0?1:0)-(m===6?1:0))]; });
  p.ell(20,30,14,6,function(a,b,u,v){ return ((a*3+b)%9===0)?RP.stoneW[3]:v<0?RP.stoneW[4]:RP.stoneW[5]; }); p.ell(20,30,11,4,RP.stone[0]); p.ell(20,31,10,3,function(a,b){ return b>32?RP.water[2]:RP.water[0]; }); p.rect(16,33,4,1,RP.water[4]);
  [6,31].forEach(function(q){ p.rect(q-1,12,5,21,INK); p.rect(q,12,3,20,w[3]); p.rect(q,12,1,20,w[5]); p.rect(q+2,12,1,20,w[1]); });
  p.rect(9,18,22,3,w[2]); p.rect(9,18,22,1,w[4]); p.rect(16,17,8,5,INK); p.rect(17,17,6,4,RP.woodP[3]); for(x=17;x<23;x+=2)p.rect(x,17,1,4,RP.woodP[1]); p.rect(20,21,1,6,RP.woodP[4]); p.rect(33,18,3,1,RP.iron[3]); p.rect(35,18,1,4,RP.iron[3]);
  p.rect(16,25,9,7,INK); p.planksV(17,26,7,5,w,3,2); p.rect(17,27,7,1,RP.iron[3]); p.rect(17,25,7,1,w[5]);
  for(y=0;y<13;y++){ var h=Math.round(11+y*0.62); for(x=20-h;x<20+h;x++)p.set(x,2+y,'#ffffff'); } var tm=new Px(40,13); tm.shingles(0,0,40,13,RP.roofW,5,4,6); for(y=0;y<13;y++)for(x=0;x<40;x++)if(p.has(x,2+y)&&p.hex(x,2+y)==='#ffffff')p.set(x,2+y,y===0?RP.roofW[5]:tm.hex(x,y)); p.rect(1,15,38,2,w[1]); p.rect(2,15,36,1,w[4]);
  natOut(p); p.set(7,42,RP.leaf[3]);p.set(8,41,RP.leaf[4]);p.set(9,42,RP.leaf[2]);p.set(31,41,RP.leaf[3]);p.set(32,40,RP.leaf[4]); }};
SPX.pr_lamp={w:13,h:44,ox:6,oy:41,opts:['','lit'],draw:function(p,f,o){ var i=RP.iron,g=o==='lit'?RP.glow:RP.glass; p.rect(3,39,7,2,i[1]); p.rect(3,39,6,1,i[3]); p.rect(4,36,5,3,i[2]); p.rect(4,36,2,3,i[3]); p.rect(5,14,3,22,i[2]); p.rect(5,14,1,22,i[4]); p.rect(7,14,1,22,i[1]); p.rect(4,29,5,1,i[3]); p.rect(3,16,7,1,i[2]); p.set(3,15,i[3]);p.set(9,15,i[2]);
  p.rect(4,13,5,1,i[3]); for(var y=0;y<8;y++){ var h=y<3?3:y<6?3:2; h=[4,4,4,3,3,3,2,2][y]; for(var x=6-h;x<=6+h;x++)p.set(x,5+y,Math.abs(x-6)===h?i[1]:x===6-h+1?g[5]:g[o==='lit'?(y<5?4:3):(x<6?4:3)]); } p.rect(6,5,1,8,i[2]); if(o==='lit'){ p.rect(5,8,3,3,g[5]); }
  p.rect(1,4,11,1,i[1]); p.rect(2,3,9,1,i[3]); p.rect(4,2,5,1,i[2]); p.rect(6,1,1,1,i[4]); p.outline(); }};
SPX.pr_barn={w:52,h:58,ox:10,oy:54,draw:function(p){ var x,y,r=['#3a1424','#5e1f28','#84302f','#a5443a','#c25f49','#de8662'],c=RP.wool,W=RP.wood,cx=26,b=54; /* gambrel profile */
  function hw(y){ return y<8?4+(y)*1.4:y<20?15.2+(y-8)*0.42:20; }
  for(y=2;y<b;y++){ var h=y<26?Math.min(18,hw(y)):17; for(x=Math.ceil(cx-h);x<cx+h;x++)p.set(x,y,'#ffffff'); }
  var t=new Px(52,58); t.planksV(0,0,52,58,r,4,2); for(y=0;y<b;y++)for(x=0;x<52;x++)if(p.has(x,y))p.set(x,y,t.hex(x,y)); p.dark(39,20,4,34,0.22);
  p.stones(9,b-5,34,5,RP.stoneW,6,2); p.rect(9,b-5,34,1,RP.stoneW[5]);
  /* loft hatch */ p.rect(19,10,14,12,INK); p.rect(20,11,12,10,c[3]); p.rect(20,11,12,1,c[5]); p.rect(21,12,10,8,'#3a2028'); prHayFill(p,21,16,10,4,4); p.rect(23,7,6,2,W[2]); p.rect(25,9,1,3,RP.iron[3]);
  /* doorway with half doors */ p.rect(15,28,22,26,INK); p.rect(16,29,20,25,c[3]); p.rect(16,29,20,1,c[5]); p.rect(18,31,16,23,'#2f1b26'); prHayFill(p,18,47,16,7,9); p.dark(18,31,16,4,0.4);
  p.rect(18,42,16,12,INK); p.planksV(18,43,16,11,r,4,5); p.rect(18,43,16,1,c[4]); p.rect(18,52,16,1,c[3]); p.line(18,51,25,44,c[4]); p.line(26,44,33,51,c[3]); p.rect(25,43,2,11,INK);
  /* roof band along the profile */
  for(y=1;y<27;y++){ h=hw(y); for(var k=-1;k<6;k++){ var z=k===5?0:k<1?4:k<3?3:2,xl=Math.round(cx-h-3+k),xr=Math.round(cx+h+2-k); p.set(xl,y,(y%4===3&&k<5)?RP.roofS[1]:RP.roofS[z]); p.set(xr,y,(y%4===3&&k<5)?RP.roofS[0]:RP.roofS[Math.max(0,z-1)]); } } p.rect(21,1,10,3,RP.roofS[3]); p.rect(21,1,10,1,RP.roofS[5]);
  p.outline(); p.dark(9,27,34,2,0.35); }};
function prHayFill(p,x,y,w,h,s){ p.fn(x,y,w,h,function(a,b,u,v){ if(v===0&&ph(a>>1,s,1)<0.4)return null; var k=ph(a>>1,b,s); return RP.gold[k<0.25?2:k>0.75?4:3]; }); }
SPX.pr_hay={w:26,h:28,ox:13,oy:25,draw:function(p){ var g=['#6b4522','#946428','#bf8c33','#dcb047','#efcc62','#fbe793'],x,y; for(y=3;y<26;y++){ var t=(y-3)/22,h=t<0.75?2+9*Math.sqrt(t/0.75):11; for(x=Math.ceil(12-h);x<=12+h;x++){ var u=(x-12)/(h+0.4),l=-u*0.8-(t-0.4)*0.7+(ph(x+(y>>2),y>>1,5)-0.5)*0.9; p.set(x,y,g[l>0.75?5:l>0.3?4:l>-0.2?3:l>-0.6?2:1]); } } for(y=12;y<14;y++)for(x=3;x<22;x++)if(p.has(x,y))p.set(x,y,RP.wood[y===12?3:1]); p.rect(12,0,1,5,RP.wood[3]); [[2,25],[22,24],[24,25],[5,26],[18,26]].forEach(function(q){p.set(q[0],q[1],g[4]);}); natOut(p,null,true); }};
/* post-and-rail fence. fenH: one tile, post on the left; o: 'e' closing post only, 'b1'/'b2' broken, 'g' grey old wood */
SPX.pr_fenH={w:16,h:20,ox:0,oy:18,n:3,draw:function(p,f,o){ o=o||''; var w=o.indexOf('g')>=0?RP.woodG:RP.woodP,bk=o.indexOf('b')>=0,k=o.indexOf('b1')>=0;
  function rail(y,x0,x1,s){ for(var x=x0;x<x1;x++){ var d=Math.round(Math.sin((x+f*5)*0.4)*0.5+(s||0)*(x-x0)); p.set(x,y+d,w[5]);p.set(x,y+1+d,w[3]);p.set(x,y+2+d,w[1]); if(ph(x>>1,y,f)<0.2)p.set(x,y+1+d,w[2]); } }
  if(o.indexOf('e')<0){ if(!bk){ rail(5,0,16); rail(11,0,16); } else if(k){ rail(5,0,7,0.35); rail(12,9,16,-0.15); } else { rail(11,0,16,0.3); } }
  var tp=bk&&!k?7:1+(f%2); p.rect(0,tp,4,18-tp,w[3]); p.rect(0,tp,1,18-tp,w[5]); p.rect(3,tp,1,18-tp,w[1]); p.rect(0,tp,4,1,w[5]); p.set(1,tp+6,w[1]); p.set(2,tp+9,w[2]); if(bk&&!k){ p.set(0,7,null);p.del(0,7,1,1);p.del(3,7,1,1); }
  p.outline(null,true); }};
SPX.pr_fenV={w:9,h:26,ox:2,oy:24,n:2,draw:function(p,f,o){ o=o||''; var w=o.indexOf('g')>=0?RP.woodG:RP.woodP,bk=o.indexOf('b')>=0; if(!bk){ p.rect(3,0,1,26,w[4]); p.rect(4,0,1,26,w[2]); } else { p.rect(3,0,1,5,w[4]); p.rect(4,0,1,7,w[2]); }
  var tp=bk?12:8+f; p.rect(1,tp,5,24-tp,w[3]); p.rect(1,tp+2,1,22-tp,w[4]); p.rect(5,tp,1,24-tp,w[1]); p.rect(1,tp,5,3,w[5]); p.rect(5,tp+1,1,2,w[4]); p.set(3,tp+1,w[3]); p.rect(3,tp+6,1,3,w[2]); p.outline(null,true); }};
SPX.pr_trough={w:20,h:16,ox:10,oy:13,draw:function(p){ var w=RP.woodG; p.rect(3,4,14,3,w[4]); p.rect(3,4,14,1,w[5]); p.rect(4,5,12,3,RP.water[2]); p.rect(5,5,5,1,RP.water[5]); p.rect(11,6,3,1,RP.water[4]); p.planksH(3,8,14,5,w,3,2); p.rect(3,8,14,1,w[5]); p.rect(3,8,1,5,w[4]); p.rect(16,8,1,5,w[1]); p.rect(4,13,2,1,w[1]); p.rect(14,13,2,1,w[1]); p.rect(5,8,1,5,RP.iron[2]); p.rect(14,8,1,5,RP.iron[2]); p.outline(); }};
SPX.pr_bench={w:20,h:36,ox:2,oy:34,draw:function(p){ var w=RP.wood; /* the long side runs away from us; back rest on the left, seat to the right */
  [[7,10],[15,10],[7,31],[15,31]].forEach(function(q){ p.rect(q[0],q[1],2,4,w[1]); });
  p.fn(6,9,12,22,function(a,b,u,v){ var k=u%4; return k===3?INK:v===21?w[2]:k===0?w[5]:ph(a>>1,b>>2,3)<0.22?w[3]:w[4]; }); p.rect(6,31,12,1,w[1]); p.dark(6,9,2,22,0.35);
  [2,10,18,26].forEach(function(y){ p.rect(2,y,2,7,w[2]); p.rect(2,y,1,7,w[4]); }); p.rect(1,1,3,28,w[3]); p.rect(1,1,1,28,w[5]); p.rect(3,2,1,27,w[2]); [6,13,20,27].forEach(function(y){ p.rect(1,y,3,1,w[1]); }); p.rect(1,29,3,5,w[2]); p.rect(1,29,1,5,w[4]);
  p.rect(4,25,13,2,w[4]); p.rect(4,25,13,1,w[5]); p.rect(4,27,13,1,w[1]); p.rect(15,27,2,5,w[2]); p.outline(); }};
SPX.pr_tub={w:20,h:16,ox:10,oy:14,draw:function(p){ var w=RP.woodP; p.ell(9,6,7,3,w[4]); p.planksV(2,6,15,7,w,3,1); p.del(2,12,1,1);p.del(16,12,1,1); p.rect(2,8,15,1,RP.iron[3]); p.rect(3,12,13,1,w[1]); p.rect(16,6,1,6,w[1]); p.ell(9,6,6,2,RP.water[3]); p.rect(5,5,5,1,'#ffffff'); p.rect(4,6,8,1,RP.wool[4]); p.rect(9,4,5,2,RP.wool[5]); p.rect(12,5,3,5,RP.wool[4]); p.rect(14,5,1,5,RP.wool[2]); p.rect(12,8,3,1,RP.cloth[4]); natOut(p); }};
SPX.pr_jetty={w:38,h:22,ox:1,oy:17,draw:function(p){ var w=RP.woodP,x; p.fn(1,2,34,12,function(a,b,u,v){ var k=u%5; if(k===4)return w[1]; if(v===0||v===11)return w[v?2:5]; return k===0?w[5]:ph(a,b>>1,4)<0.18?w[3]:ph(a,b>>1,4)>0.92?w[2]:w[4]; }); for(x=5;x<34;x+=13){ p.rect(x,14,3,5,w[2]); p.rect(x,14,1,5,w[3]); p.rect(x,18,4,1,RP.water[5]); } p.rect(32,0,3,6,w[3]); p.rect(32,0,1,6,w[5]); p.rect(32,3,3,1,RP.wool[2]); p.outline(); p.fn(2,15,34,4,function(a,b){ return p.has(a,b)?null:RP.water[1]; }); p.rect(0,3,2,11,RP.dirt[2]); p.rect(0,3,1,11,RP.dirt[3]); }};
SPX.pr_boat={w:44,h:22,ox:22,oy:16,draw:function(p){ var w=RP.woodR,x,y; for(x=2;x<41;x++){ var u=(x-21)/19.5,top=5+Math.round((1-Math.pow(Math.abs(u),2.4))*3)-(x>36?1:0),bot=16-Math.round(Math.pow(Math.abs(u),3.2)*7); for(y=top;y<=bot;y++)p.set(x,y,y===top?w[5]:y===top+1?RP.wool[4]:y===top+2?RP.cloth[3]:y===top+3?RP.cloth[2]:y>bot-2?w[1]:w[3]); }
  p.ell(21,7,15,2,RP.wood[1]); p.rect(10,6,3,3,RP.wood[4]); p.rect(10,6,1,3,RP.wood[5]); p.rect(25,6,3,3,RP.wood[4]); p.rect(25,6,1,3,RP.wood[5]); p.line(14,8,32,4,RP.woodP[4]); p.rect(32,3,4,2,RP.woodP[5]); p.outline(); for(x=5;x<38;x++)if((x%7)<5)p.set(x,18,RP.water[5]); for(x=8;x<36;x++)p.set(x,19,RP.water[1]); }};
SPX.pr_duck={w:16,h:13,ox:8,oy:10,n:2,opts:['','w'],draw:function(p,f,o){ var d=o==='w',c=d?RP.wool:RP.woodP; p.art(1,2,['.......hhh..','......hheh..','......hhhyy.','t......nn...','tt.bbbbnn...','.tbaabbbbc..','.bbbaaabbc..','..cbbbbbc...','...cccc.....'],{h:d?c[5]:RP.leaf[2],e:INK,y:RP.gold[3],n:d?c[4]:'#ffffff',t:c[d?4:1],b:c[d?4:3],a:c[d?5:4],c:c[2]}); if(!d){ p.set(8,2,RP.leaf[4]); p.set(8,3,RP.leaf[3]); } p.outline(null,true); p.rect(3+f,11,9,1,RP.water[5]); p.set(1,12-f,RP.water[4]); p.set(2,12,RP.water[4]); }};
SPX.pr_wood={w:34,h:26,ox:17,oy:23,n:2,draw:function(p,f){ var w=RP.wood,e=RP.woodP,rows=f?[[3,17,5],[6,12,4],[9,7,3]]:[[3,17,5],[6,12,5],[3,7,5]],i; p.rect(3,f?17:8,28,f?6:15,INK);
  rows.forEach(function(q,k){ for(i=0;i<q[2];i++){ var x=q[0]+i*6-(k===1&&!f?3:0),y=q[1],r=(i*2+k)%3; if(x>27)continue; p.art(x,y,['.aaa..','aeeeb.','aeheeb','aeeedb','.bddb.','..bb..'],{a:w[4],b:w[2],e:e[r?4:3],h:e[r?3:2],d:e[r?3:2]}); } });
  [1,31].forEach(function(x){ p.rect(x,5,2,18,w[2]); p.rect(x,5,1,18,w[4]); }); if(!f){ p.rect(0,3,34,4,RP.roofW[3]); p.rect(0,3,34,1,RP.roofW[5]); p.rect(0,6,34,1,RP.roofW[1]); for(i=4;i<34;i+=6)p.rect(i+(i%4),4,1,2,RP.roofW[1]); } p.outline(); }};
SPX.pr_cart={w:50,h:34,ox:25,oy:30,draw:function(p){ var w=RP.wood,x; /* two-wheeled hay cart */ prHayFill(p,9,5,28,8,3); p.ell(17,8,8,4,function(a,b){return RP.gold[ph(a>>1,b,7)<0.3?3:ph(a>>1,b,7)>0.7?5:4];}); p.ell(28,8,8,5,function(a,b,u,v){return RP.gold[(v>0.4?-1:0)+(ph(a>>1,b,8)<0.3?3:4)];});
  p.rect(6,11,34,11,INK); p.planksH(7,12,32,9,RP.woodR,4,3); [7,17,27,37].forEach(function(q){ p.rect(q,10,2,12,w[2]); p.rect(q,10,1,12,w[4]); }); p.rect(38,18,11,2,w[3]); p.rect(38,18,11,1,w[5]); p.rect(38,20,9,1,w[1]);
  p.ring(20,22,8,function(a,b,u,v){ return u+v<0?w[4]:w[2]; },2); for(x=0;x<4;x++){ var dx=[6,4,0,-4][x],dy=[0,4,6,4][x]; p.line(20-dx,22-dy,20+dx,22+dy,w[3]); } p.rect(19,21,3,3,RP.iron[3]); p.set(19,21,RP.iron[5]); p.rect(42,20,2,10,w[2]); p.outline(); }};
SPX.pr_sign={w:28,h:36,ox:13,oy:33,draw:function(p){ var w=RP.wood,e=RP.woodP; p.rect(12,2,4,31,w[3]); p.rect(12,2,1,31,w[5]); p.rect(15,2,1,31,w[1]); p.rect(12,1,4,1,w[5]);
  function arm(x,y,L,d){ for(var j=0;j<7;j++){ var k=3-Math.abs(j-3); for(var i=0;i<L+k;i++){ var X=d>0?x+i:x-i; p.set(X,y+j,j===0?e[5]:j===6?e[1]:(j===3&&i>3&&i<L-2&&i%4!==0)?e[1]:e[3+(j<3?1:0)]); } } } p.rect(5,4,20,9,INK); arm(5,5,18,1); p.rect(3,14,16,9,INK); arm(20,15,15,-1); p.set(13,8,RP.iron[4]);p.set(13,18,RP.iron[4]); p.del(3,14,1,2);p.del(3,21,1,2);p.del(24,4,1,2);p.del(24,11,1,2);
  p.outline(); p.set(9,33,RP.leaf[4]);p.set(10,32,RP.leaf[4]);p.set(10,33,RP.leaf[2]);p.set(17,32,RP.leaf[4]);p.set(18,33,RP.leaf[3]); }};
SPX.pr_barrel={w:16,h:20,ox:8,oy:18,opts:['','w'],draw:function(p,f,o){ var w=RP.wood; for(var y=3;y<18;y++){ var h=(y<5||y>15)?5:6; for(var x=8-h;x<8+h;x++){ var u=(x-8)/h; p.set(x,y,w[u<-0.6?4:u<-0.1?5-(x%3===0?2:1):u<0.5?(x%3===0?2:3):1]); } } [6,13].forEach(function(y){ p.rect(2,y,12,1,RP.iron[3]); p.rect(2,y,4,1,RP.iron[4]); p.rect(10,y,4,1,RP.iron[1]); }); p.ell(7.5,3,5,1.6,o==='w'?RP.water[3]:w[4]); if(o==='w')p.rect(5,3,3,1,RP.water[5]); else p.rect(4,3,8,1,w[3]); natOut(p); }};
/* sheep: frames 0 stand, 1 step, 2 graze. o: '' dark face, 'w' white face, 'l' lamb */
SPX.sheep={w:28,h:24,ox:13,oy:20,n:3,opts:['','w','l'],draw:function(p,f,o){ var W=RP.wool,F=o==='w'?['#8c6f6a','#c9a78f','#ecd3b4','#fbeed6']:['#241722','#3b2833','#543d46','#775c60'],lb=o==='l';
  function leg(x,y,n){ p.rect(x,y,2,n,F[1]); p.set(x,y,F[2]); p.set(x,y+n-1,F[0]); p.set(x+1,y+n-1,F[0]); }
  if(lb){ var s=f===1?1:0; leg(8-s,15,5);leg(11,15,4);leg(14,15,4);leg(16+s,15,5); prFleece(p,[[12.5,12,5.5,3.5],[9,11,3,3],[15,10.5,3.5,3]],7); p.set(6,11,W[4]);p.set(5,12,W[3]); var hx=f===2?18:17,hy=f===2?13:6; p.rect(hx,hy,4,5,F[2]); p.rect(hx+1,hy+1,4,3,F[2]); p.set(hx+1,hy,F[3]); p.set(hx+2,hy+2,INK); p.set(hx-1,hy+1,F[1]); p.set(hx-2,hy+1,F[2]); p.rect(hx,hy-1,2,1,W[5]); natOut(p,null,true); return; }
  s=f===1?1:0; leg(7-s,15,5);leg(10+s,15,4);leg(15-s,15,4);leg(18+s,15,5);
  prFleece(p,[[12.5,14,8.5,3],[6.5,10.5,4.5,4],[18,10.5,4,4],[12,8.5,7,4.5],[8.5,7.5,4,3],[15.5,7.5,4,3]],2); p.set(1,11,W[3]);p.set(1,12,W[2]);p.set(2,10,W[4]);
  if(f===2){ p.rect(20,13,4,3,F[2]); p.rect(20,15,5,4,F[2]); p.rect(22,18,3,1,F[1]); p.set(21,14,F[3]);p.set(22,16,INK);p.set(21,16,F[3]); p.rect(18,13,2,1,F[1]); p.rect(19,11,4,2,W[5]);p.set(22,12,W[4]); p.set(25,20,RP.grass[4]);p.set(24,19,RP.grass[4]); }
  else { p.rect(20,6,4,6,F[2]); p.rect(21,7,5,4,F[2]); p.rect(21,11,4,1,F[1]); p.set(25,10,F[1]); p.rect(20,7,1,4,F[1]); p.rect(21,7,2,1,F[3]); p.set(23,8,INK); p.set(22,8,o==='w'?F[1]:'#fff8e8'); p.rect(17,7,3,1,F[1]); p.set(18,8,F[2]); p.rect(19,4,4,2,W[5]);p.rect(18,5,2,1,W[4]);p.set(22,5,W[4]); }
  natOut(p,null,true); }};
function prFleece(p,b,s){ var W=RP.wool; b.forEach(function(c,k){ p.ell(c[0],c[1],c[2],c[3],function(x,y,u,v){ var l=-(u*0.35+v*0.85),q=((x+(y>>1)*2+k)%4+4)%4,c2=(y&1)?(q===0?-0.35:q===2?0.1:0):(q===1?0.28:0); l+=c2+(ph(x>>1,y>>1,s+k)-0.5)*0.35; return W[l>0.5?5:l>0.02?4:l>-0.5?3:l>-0.85?2:1]; }); }); }
/* x,y = feet, dir>0 looks right. kind/frame optional; without a frame the legs follow the way walked */
function drawSheep(x,y,dir,kind,fr){ kind=kind||''; if(fr==null)fr=Math.floor(Math.abs(x)/3)&1; shad(x,y,kind==='l'?7:10,2); spr('sheep',x,y,fr,kind,dir<0); }

/* ---- lamps ---- */
function prV(k,x,y,a,b,c){ return [x+VL[k][0]*16,y+VL[k][1]*16,a,b,c]; }
var PR_LAMPS=[prV('shop',216,133,0),prV('sq',204,172,0),prV('office',437,129,0),prV('cafe',151,305,0),prV('river',572,96,0),prV('sq',250,90,1),prV('sq',340,90,1),prV('past',497,388,2),[588,418,0],[232,552,0],[588,690,0]];   /* x, y feet; 0 post lamp, 1 hangs on the stall, 2 pasture gate */
function prLit(){ return curHour()>=17.4; }
var PR_GLOW=null;
function prGlowC(){ if(PR_GLOW)return PR_GLOW; var p=new Px(97,73); [[47,'#ffb04a12'],[36,'#ffb85414'],[25,'#ffc4661c'],[14,'#ffd88428'],[6,'#fff0b838']].forEach(function(q,k){ var R0=q[0]; for(var y=0;y<73;y++)for(var x=0;x<97;x++){ var u=x-48,v=(y-36)*1.33,d=Math.sqrt(u*u+v*v)+(((x>>1)+(y>>1))&1?1.6:-0.4); if(d<=R0){ var i=(y*97+x)*4,c=pc(q[1]); p.d[i]=c[0];p.d[i+1]=Math.max(p.d[i+1],c[1]);p.d[i+2]=Math.max(p.d[i+2],c[2]);p.d[i+3]+=c[3]; } } }); return (PR_GLOW=p.canvas()); }
/* call after drawTint, untransformed context. Warm pools around lamps, fireflies */
function drawGlow(t){ var v=P.sc==='village',ya=P.sc==='yard'; if(!v&&!ya)return; var h=curHour(),a=Math.max(0,Math.min(1,(h-17.4)/2)); if(a<=0)return; var L=v?PR_LAMPS.map(function(q){return [q[0],q[2]===0?q[1]-33:q[2]===1?q[1]:q[1]-14];}):[[139,12]],c=prGlowC();
  ctx.save(); ctx.globalCompositeOperation='lighter'; L.forEach(function(q,i){ var x=q[0]-camX,y=q[1]-camY; if(x<-50||y<-40||x>VW+50||y>VH+40)return; ctx.globalAlpha=a*(h<21.8?0.34:0.52)*(0.92+((Math.floor(t*6+i*3)%7===0)?-0.1:0)); ctx.drawImage(c,Math.round(x)-48,Math.round(y)-36); ctx.drawImage(c,Math.round(x)-48,Math.round(y)-20); }); ctx.restore();
  if(h>20){ var F=v?PR_FLY:[[30,70],[170,100],[150,60],[60,110],[-20,60],[210,40]]; F.forEach(function(q,i){ var k=Math.sin(t*1.3+i*2.4); if(k<0)return; var x=Math.round(q[0]+Math.sin(t*0.31+i)*14+Math.sin(t*0.83+i*3)*5-camX),y=Math.round(q[1]+Math.cos(t*0.27+i*2)*9-camY); if(x<2||y<2||x>VW-3||y>VH-3)return; if(k>0.5){ ctx.fillStyle='rgba(214,240,110,0.22)'; ctx.fillRect(x-1,y-2,3,5); ctx.fillRect(x-2,y-1,5,3); } ctx.fillStyle=k>0.35?'#f6ffb0':'#b9d95a'; ctx.fillRect(x,y,1,1); }); } }
var PR_FLY=VFAR([[40,150],[52,268],[120,345],[60,440],[150,470],[260,468],[380,470],[565,60],[560,200],[545,235],[470,330],[420,350],[330,60],[230,40],[470,60],[500,440],[540,455],[300,290]]);
function VFAR(a){ return a.map(function(q){ return [Math.round(q[0]*1.42),Math.round(q[1]*1.48)]; }); }

/* ---- small life: pure functions of time ---- */
var PR_BFLY=VFAR([[240,76],[372,74],[330,330],[330,210],[150,430],[470,430],[92,60],[392,205]]),PR_BC=[['#ffffff','#cfe4f6'],['#f8d65a','#e6b035'],['#f0a93f','#ad2f38'],['#95bde8','#4370b5']];
function prLife(dr,sc,t){ var h=curHour(),day=h<18.5;
  if(day)PR_BFLY.forEach(function(q,i){ if(i===6&&h>15)return; var x=q[0]+Math.sin(t*0.42+i*1.7)*17+Math.sin(t*1.1+i)*5,y=q[1]+Math.sin(t*0.63+i*2.3)*8+Math.sin(t*2.3+i)*2; if(x<camX-4||x>camX+VW+4||y<camY-4||y>camY+VH+4)return; dr.push({y:y+14,f:function(){ var X=Math.round(x),Y=Math.round(y),c=PR_BC[i%4],o=Math.floor(t*9+i)%3; R(X-2,Y+12,4,1,'rgba(38,20,52,0.18)'); if(o===0){ R(X-2,Y-1,2,2,c[0]);R(X+1,Y-1,2,2,c[0]);R(X-1,Y+1,1,1,c[1]);R(X+1,Y+1,1,1,c[1]); } else if(o===1){ R(X-1,Y-2,1,3,c[0]);R(X+1,Y-2,1,3,c[0]); } else { R(X-2,Y,2,1,c[0]);R(X+1,Y,2,1,c[0]);R(X-1,Y+1,3,1,c[1]); } R(X,Y-1,1,3,INK); }}); });
  /* sparrows on the paving and by the pasture */
  if(day)[prV('sq',338,146),prV('sq',348,150),prV('sq',262,142),prV('past',470,378),prV('past',480,374)].forEach(function(q,i){ var cyc=Math.floor(t/5+i*0.37),x=q[0]+Math.round((ph(cyc,i,7)-0.5)*14),y=q[1]+Math.round((ph(cyc,i,8)-0.5)*6),near=Math.abs(P.x-x)<18&&Math.abs(P.y-y)<16; if(near)return; var hop=((t*2+i)%3)<0.25?1:0,pk=((t*1.4+i*0.7)%2)<0.5,fl=ph(cyc,i,9)<0.5; dr.push({y:y,f:function(){ R(x-2,y,5,1,'rgba(38,20,52,0.25)'); spr('pr_bird',x,y-hop,pk?1:0,'',fl); }}); });
  /* leaves drifting down from the wood */
  for(var i=0;i<9;i++){ var P0=7+i%3,u=(t/P0+i*0.311),c=Math.floor(u); u-=c; var tr=sc.trees[Math.floor(ph(i,c,11)*sc.trees.length)]; if(!tr||tr.y>sc.h-4||sc.base[tr.y*sc.w+tr.x]===2)continue; (function(tr,u,i,c){ var x=tr.x*16+8+Math.sin(u*9+i)*6+u*14,y=tr.y*16-22+u*40; dr.push({y:tr.y*16+40,f:function(){ if(u>0.93&&(Math.floor(t*8)&1))return; var k=Math.floor(u*14)%2,cl=ph(i,c,12)<0.5?RP.leaf[4]:RP.leafO[4]; R(x,y,k?2:1,k?1:2,cl); }}); })(tr,u,i,c); }
  /* ducks */
  [[878,362,20,''],[876,374,17,'w'],[884,590,12,'']].forEach(function(q,i){ var a=t*0.16+i*0.5+(i===2?3:0),x=q[0]+Math.sin(a)*(q[2]-6),y=q[1]+Math.sin(a*0.53+i*0.2)*22,f=Math.cos(a)<0; dr.push({y:y,f:function(){ spr('pr_duck',x,y,Math.floor(t*2+i)&1,q[3],f); }}); });
}
SPX.pr_bird={w:10,h:9,ox:4,oy:7,n:2,draw:function(p,f){ var P={b:RP.wood[2],l:RP.wood[4],w:RP.wool[4],e:INK,y:RP.gold[2],k:RP.wood[0]}; p.art(1,1,f?['.......','..bb...','kbbbb..','.lwwbeb','..w..by','..k.k..']:['...bb..','...beby','.bbbw..','kblww..','..ww...','..k.k..'],P); }};

/* ---- everything that stands in the village ---- */
function prPut(dr,n,x,y,f,o,sh,sy){ if(x<camX-60||x>camX+VW+60||y<camY-10||y>camY+VH+66)return; dr.push({y:sy||y,f:function(){ if(sh)shad(x+(sh[2]||0),y-1,sh[0],sh[1]); spr(n,x,y,f||0,o); }}); }
function drawProps(dr,t){ var sc=getScene('village'),lit=prLit()?'lit':'',i,x,y;
  prPut(dr,'pr_stall',256+VL.sq[0]*16,112+VL.sq[1]*16,0,lit,[42,3,42]);
  prPut(dr,'pr_board',360+VL.sq[0]*16,127+VL.sq[1]*16,0,'',[13,3]);
  PR_LAMPS.forEach(function(q){ if(q[2]===0)prPut(dr,'pr_lamp',q[0],q[1],0,lit,[6,2]); });
  prPut(dr,'pr_well',270+VL.sq[0]*16,43+VL.sq[1]*16,0,'',[17,4]);
  prPut(dr,'pr_wood',44,173,0,'',[16,3]); prPut(dr,'pr_cart',36,205,0,'',[20,4]); prPut(dr,'pr_sign',36,253,0,'',[7,2]);
  /* river */
  prPut(dr,'pr_bench',560+VL.river[0]*16,127+VL.river[1]*16,0,'',[8,2,9],144); prPut(dr,'pr_tub',552+VL.river[0]*16,158+VL.river[1]*16,0,'',[9,2]); prPut(dr,'pr_boat',607+VL.river[0]*16,172+VL.river[1]*16+(Math.sin(t*1.1)>0.3?1:0),0,'');
  var QX=VL.past[0]*16,QY=VL.past[1]*16,put=prPut; (function(){ var prPut=function(d,n,x,y,f,o,sh,sy){ put(d,n,x+QX,y+QY,f,o,sh,sy===undefined?undefined:sy+QY); };
  /* pasture */
  for(x=28;x<=34;x++)if(x!==30)prPut(dr,'pr_fenH',x*16,24*16+14,ph(x,24,5)*3|0,''); prPut(dr,'pr_fenH',30*16-2,24*16+14,1,'e',null,24*16+13); prPut(dr,'pr_fenH',35*16,24*16+14,0,'');
  for(x=28;x<=35;x++)prPut(dr,'pr_fenH',x*16,28*16+4,ph(x,28,5)*3|0,'');
  for(y=25;y<=28;y++){ prPut(dr,'pr_fenV',28*16,y*16+(y===28?4:6),y&1,'',null,y*16+(y===28?5:6)); prPut(dr,'pr_fenV',36*16-4,y*16+(y===28?4:6),y&1,'',null,y*16+(y===28?5:6)); }
  prPut(dr,'pr_fenV',36*16-4,24*16+14,0,'',null,24*16+15);
  if(lit)dr.push({y:24*16+15+QY,f:function(){ spr('pr_lan',497+QX,374+QY,0,'lit'); }}); else dr.push({y:24*16+15+QY,f:function(){ spr('pr_lan',497+QX,374+QY,0,''); }});
  prPut(dr,'pr_barn',528,432,0,'',[21,3,17]); prPut(dr,'pr_hay',567,441,0,'',[11,3]); prPut(dr,'pr_trough',460,424,0,'',[9,2]);
  if(curHour()<19)[[30,26,0,''],[32,27.1,1,'w'],[29.3,27.2,0,''],[31.4,25.4,1,''],[30.6,26.9,1,'l'],[29.5,25.2,0,'l']].forEach(function(s,i){ var c=Math.floor(t/7+i*0.43),fr=ph(c,i,3)<0.55?2:0,u=(t/7+i*0.43)-c,a=(ph(c-1,i,4)-0.5)*14,b=(ph(c,i,4)-0.5)*14,mv=u<0.25,ox=mv?a+(b-a)*u*4:b,d=mv?(b>a?1:-1):(ph(c,i,6)<0.5?1:-1); var X=QX+s[0]*16+8+Math.round(ox),Y=QY+Math.round(s[1]*16)+8; dr.push({y:Y,f:function(){ drawSheep(X,Y,d,s[3],mv?(Math.floor(t*5)&1):fr); }}); });
  })();
  prLife(dr,sc,t); }
SPX.pr_lan={w:9,h:12,ox:4,oy:1,opts:['','lit'],draw:function(p,f,o){ prLantern(p,2,2,o==='lit'); p.outline(); }};
