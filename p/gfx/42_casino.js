/* ---------- the Red Ace club hall: SPX.cs_* ---------- */
var CSW=['#2c1020','#47172a','#651f34','#7f2c3d','#9a4048','#bd6a5c'];     /* burgundy wall cloth */
var CSC=['#250f22','#3a1629','#4d1d31','#5d2738','#743643','#96544f'];     /* carpet */
var CSM=['#26121c','#40202a','#5e2e2d','#7c4033','#9c5a3e','#c88856'];     /* mahogany */
/* visitors of the club */
(function(){ if(typeof APS==='undefined')return;
  APS.cs_a={skin:'#e8b98a',hair:'#5a4030',hs:'short',coat:'#4f6a45',shirt:'#f0ece0',pants:'#33303f',boots:'#1a1410',vest:'#b08a3a',stache:1};
  APS.cs_b={skin:'#f0c89a',hair:'#8a4a26',hs:'bun',coat:'#7a5a9a',shirt:'#f0ece0',pants:'#5a4630',boots:'#2a1c14',skirt:'#7a5a9a'};
  APS.cs_c={skin:'#e0a87a',hair:'#8a8a8a',hs:'short',coat:'#5a7a4a',shirt:'#f0ece0',pants:'#3a3430',boots:'#1a1410',vest:'#a6372a',beard:'#8a8a8a'};
  APS.cs_d={skin:'#f0c89a',hair:'#3a2a1c',hs:'short',coat:'#8a3040',shirt:'#f0ece0',pants:'#33303f',boots:'#1a1410',vest:'#d9c07a'};
})();
function csDrape(p,x,y,w,h,side){ var V=RP.red; p.rect(x-1,y,w+2,h+1,INK); p.fn(x,y,w,h,function(i,j,u,v){ var tie=Math.round(h*0.62),pin=v<tie?Math.round(Math.pow(v/tie,2)*(w-5)):Math.round((1-(v-tie)/(h-tie)*0.55)*(w-5)); var q=side?w-1-u:u; if(q>=w-pin)return CSW[0]; var a=(u+(v>>3))%4; return v<1?V[1]:a===0?V[3]:a===1?V[2]:a===2?V[1]:V[2]; }); var ty=y+Math.round(h*0.62); p.rect(side?x+w-6:x,ty,6,2,RP.gold[3]); p.rect(side?x+w-6:x,ty,6,1,RP.gold[5]); p.rect(side?x+w-6:x+4,ty+2,2,3,RP.gold[3]); }
function csFrame(p,x,y,w,h,f){ var G=RP.gold; p.rect(x,y,w,h,INK); p.rect(x+1,y+1,w-2,h-2,G[2]); p.rect(x+1,y+1,w-2,1,G[5]); p.rect(x+1,y+1,1,h-2,G[4]); p.rect(x+1,y+h-2,w-2,1,G[1]); [[x,y],[x+w-2,y],[x,y+h-2],[x+w-2,y+h-2]].forEach(function(q){ p.rect(q[0],q[1],2,2,G[4]); }); p.rect(x+3,y+3,w-6,h-6,INK); f(x+3,y+3,w-6,h-6); }
function csFace(p,x,y,w,h,hair,coat){ p.rect(x,y,w,h,'#3f3140'); p.rect(x,y,w,1,'#5a4550'); var c=x+(w>>1); p.rect(c-2,y+1,4,2,hair); p.rect(c-2,y+2,4,4,RP.skin[3]); p.rect(c-2,y+2,1,4,RP.skin[4]); p.set(c-1,y+3,INK); p.set(c+1,y+3,INK); p.rect(c-3,y+6,6,h-6,coat); p.rect(c-1,y+6,2,2,RP.wool[4]); }
SPX.cs_room={w:192,h:144,ox:0,oy:0,draw:function(p){ var G=RP.gold,M=CSM,i,j; p.rect(0,0,192,144,INK);
  /* dark parquet round the edge */
  p.fn(16,32,160,96,function(x,y,u,v){ var a=(Math.floor(u/8)+Math.floor(v/8))%2,k=a?u%8:v%8,z=a?v%8:u%8; return k%4===3?M[0]:z===7?M[0]:k%4===0?M[3]:M[2]; });
  /* carpet: garland border, field of medallions */
  p.rect(20,36,152,88,INK); p.fn(21,37,150,86,function(x,y,u,v){ var e=Math.min(u,v,149-u,85-v); if(e===0)return G[1]; if(e===1)return CSC[1]; if(e<8){ var hz=(v<8||v>77),t=hz?u:v,q=((t-1)%10+10)%10,d=e-4.5; if(Math.abs(q-4.5)*0.8+Math.abs(d)<1.6)return G[3]; if(Math.abs(q-4.5)*0.7+Math.abs(d)<2.9)return CSC[5]; if((q===0||q===9)&&Math.abs(d)<1)return RP.leaf[2]; return CSC[0]; } if(e===8)return G[2]; if(e===9)return CSC[1];
    var X=((u-11)%16+16)%16-7.5,Y=((v-11)%16+16)%16-7.5,m=Math.abs(X)+Math.abs(Y),c2=Math.abs(Math.abs(X)-7.5)+Math.abs(Math.abs(Y)-7.5); if(m<1.5)return CSC[5]; if(m<3.5)return CSC[4]; if(m<4.5)return CSC[1]; if(c2<1.5)return CSC[4]; if(c2<3)return CSC[1]; if(Math.abs(m-8)<0.6)return CSC[4]; return m<8?CSC[3]:CSC[2]; });
  /* damask */
  p.fn(16,6,160,14,function(x,y,u,v){ var cx=u%10,yy=(v+(Math.floor(u/10)%2)*6)%12,R0=['....4.....','...444....','..4.4.4...','.44444.4..','..4444....','...44.....','.4..4..4..','..444.4...','...4......','..........','..........','..........'][yy]; return R0[cx]==='4'?CSW[4]:cx===9?CSW[1]:CSW[2]; });
  /* cornice with gilding, dado */
  p.rect(16,0,160,6,INK); p.rect(16,1,160,4,M[3]); p.rect(16,1,160,1,M[5]); p.rect(16,4,160,1,G[2]); for(i=18;i<176;i+=6){ p.rect(i,2,3,2,G[3]); p.set(i,2,G[5]); } p.dark(16,6,160,2,0.35);
  p.rect(16,20,160,12,INK); p.rect(16,20,160,2,M[4]); p.rect(16,20,160,1,G[3]); p.rect(16,22,160,9,M[2]); for(i=16;i<176;i+=16){ p.rect(i+2,23,12,6,M[1]); p.rect(i+3,24,10,4,M[3]); p.rect(i+3,24,10,1,M[1]); p.rect(i+4,27,9,1,M[4]); p.rect(i+15,22,1,8,M[1]); p.rect(i,22,1,8,M[3]); } p.rect(16,30,160,1,M[4]);
  /* mirror and portraits */
  csFrame(p,29,5,23,18,function(x,y,w,h){ p.fn(x,y,w,h,function(a,b,u,v){ return (u+v)%11<3?RP.glass[4]:v<3?'#c98a5a':v<6?RP.glass[2]:RP.glass[1]; }); p.rect(x+4,y+1,1,2,G[5]); p.rect(x+8,y+1,1,2,G[5]); });
  csFrame(p,76,4,13,15,function(x,y,w,h){ csFace(p,x,y,w,h,'#d8d0c0',RP.cloth[2]); });
  csFrame(p,145,5,19,17,function(x,y,w,h){ p.rect(x,y,w,h,RP.water[4]); p.rect(x,y+6,w,h-6,RP.grass[2]); p.rect(x,y+6,w,1,RP.leaf[2]); p.rect(x+3,y+5,7,3,RP.bark[3]); p.rect(x+9,y+3,2,3,RP.bark[3]); p.rect(x+3,y+8,1,2,RP.bark[1]); p.rect(x+8,y+8,1,2,RP.bark[1]); p.rect(x+5,y+3,2,2,RP.red[3]); });
  csDrape(p,17,5,11,27,0); csDrape(p,164,5,11,27,1);
  p.dark(16,32,160,4,0.4); p.dark(16,36,160,2,0.2); p.dark(16,38,3,90,0.28); p.dark(174,38,2,90,0.18);
  /* cut walls: mahogany plate with a gilt inlay */
  inCap(p,2,2,12,140,M,5,true); inCap(p,178,2,12,140,M,6,true); inCap(p,14,130,164,12,M,7,false);
  p.rect(0,0,192,2,INK); p.rect(0,0,2,144,INK); p.rect(190,0,2,144,INK); p.rect(0,142,192,2,INK); p.rect(14,2,2,128,INK); p.rect(176,2,2,128,INK); p.rect(14,128,164,2,INK);
  p.rect(13,2,1,128,M[4]); p.rect(2,2,1,138,M[4]); p.rect(7,8,1,128,G[2]); p.rect(184,8,1,128,G[2]); p.rect(7,136,178,1,G[2]); p.rect(16,130,160,1,M[4]); [[7,8],[184,8],[7,136],[184,136]].forEach(function(q){ p.rect(q[0]-1,q[1]-1,3,3,G[3]); p.set(q[0]-1,q[1]-1,G[5]); });
  /* way out between portieres */
  p.rect(66,126,44,18,INK); p.rect(81,127,14,17,CSC[3]); p.fn(81,127,14,17,function(x,y,u,v){ return u===0||u===13?G[2]:u===1||u===12?CSC[1]:(u+v)%6===0&&(u-v+60)%6===0?G[3]:null; });
  [0,1].forEach(function(s){ var X=s?96:67; p.fn(X,127,13,16,function(x,y,u,v){ var q=s?12-u:u,a=(u+(v>>2))%4,V=RP.red; if(v>10&&q<Math.round((v-10)*0.7))return null; return v<2?G[v?2:4]:a===0?V[3]:a===1?V[2]:V[1]; }); p.rect(X,136,13,2,G[3]); p.rect(X,136,13,1,G[5]); });
}};
/* small things on tables */
function csCard(p,x,y,red,back){ p.rect(x,y,6,8,INK); p.rect(x+1,y+1,4,6,back?RP.red[2]:RP.wool[5]); if(back){ p.rect(x+2,y+2,2,4,RP.red[4]); p.set(x+2,y+3,RP.red[1]); p.set(x+3,y+4,RP.red[1]); } else { p.rect(x+2,y+3,2,2,red?RP.red[3]:INK); p.set(x+1,y+1,red?RP.red[3]:INK); p.rect(x+1,y+6,4,1,RP.wool[3]); } }
function csChips(p,x,y,n,r){ p.rect(x-1,y-n*2,6,n*2+2,INK); for(var i=0;i<n;i++){ p.rect(x,y-i*2,4,1,r[2]); p.rect(x,y-i*2-1,4,1,r[4]); p.set(x+1,y-i*2,RP.wool[4]); } p.rect(x,y-n*2+1,4,1,r[5]); p.rect(x,y+1,4,1,r[1]); }
/* blackjack: straight side for the dealer, curved for the players */
SPX.cs_bj={w:58,h:46,ox:5,oy:43,draw:function(p){ var M=CSM,F=RP.felt,G=RP.gold,cx=28.5,x,j; function fy(x,rx,h){ var u=(x-cx)/rx; return Math.round(h*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u),2.6)))); }
  inSub(p,0,0,58,46,function(q){
    [[12,38],[42,38],[27,41]].forEach(function(l){ q.rect(l[0],28,5,l[1]-28,M[3]); q.rect(l[0],28,1,l[1]-28,M[5]); q.rect(l[0]+4,28,1,l[1]-28,M[1]); q.rect(l[0]-1,l[1],7,3,M[2]); q.rect(l[0]-1,l[1],7,1,M[4]); });
    for(x=3;x<55;x++){ var d=5+Math.max(2,fy(x,26.5,27)); q.rect(x,5,1,d-5+6,M[2]); q.rect(x,d,1,1,M[1]); q.rect(x,d+1,1,4,x<16?M[4]:x<40?M[3]:M[2]); if(x%6===0)q.rect(x,d+1,1,4,M[1]); q.set(x,d+5,M[0]); q.set(x,d+2,G[x<30?3:2]); }
    for(x=3;x<55;x++){ d=5+Math.max(2,fy(x,26.5,27)); q.rect(x,4,1,d-4,CSM[4]); q.set(x,4,M[5]); q.set(x,d-1,M[3]); }
    for(x=6;x<52;x++){ d=5+Math.max(1,fy(x,23,23)); q.rect(x,7,1,d-6,F[3]); q.set(x,7,F[0]); q.set(x,8,F[1]); if(ph(x>>1,3,2)<0.3)q.rect(x,12+(x*7)%9,1,2,F[2]); }
    for(x=6;x<9;x++)q.rect(x,8,1,5,F[2]);
    for(x=12;x<46;x++){ q.set(x,11+fy(x,18,9),G[4]); } });
  /* tray, shoe, cards, stakes */
  p.rect(22,7,13,4,INK); [RP.red,RP.cloth,RP.gold,RP.roofG].forEach(function(r,i){ p.rect(23+i*3,8,2,2,r[3]); p.rect(23+i*3,8,2,1,r[5]); });
  p.rect(40,6,9,7,INK); p.rect(41,7,7,3,M[5]); p.rect(41,10,7,2,M[3]); 
  csCard(p,24,12,0,1); csCard(p,29,12,1,0); csCard(p,11,15,1,0); csCard(p,15,17,0,0); csCard(p,38,17,0,0); csCard(p,42,15,1,0); csCard(p,25,23,1,0); csCard(p,29,22,0,0);
  csChips(p,20,26,2,RP.red); csChips(p,37,28,3,RP.cloth); csChips(p,10,12,2,RP.gold); }};
/* hazard table: deep rails, boxes, dice. 3 throws */
SPX.cs_dice={w:58,h:46,ox:5,oy:43,n:3,draw:function(p,f){ var M=CSM,F=RP.felt,G=RP.gold,i;
  inSub(p,0,0,58,46,function(q){ [5,47].forEach(function(x){ q.rect(x,34,6,9,M[3]); q.rect(x,34,2,9,M[5]); q.rect(x+5,34,1,9,M[1]); q.rect(x-1,38,8,2,M[4]); });
    q.rect(3,28,52,9,M[2]); q.rect(3,28,52,1,M[1]); for(i=5;i<52;i+=12){ q.rect(i,30,11,5,M[1]); q.rect(i+1,31,9,3,M[3]); q.rect(i+1,33,9,1,M[4]); q.rect(i+4,31,3,2,G[3]); q.set(i+4,31,G[5]); } q.rect(3,36,52,1,M[0]);
    q.rect(3,4,52,25,M[4]); q.rect(3,4,52,1,M[5]); q.rect(3,4,1,25,M[5]); q.rect(3,28,52,1,M[5]); q.rect(54,5,1,23,M[2]); });
  p.rect(6,7,46,19,INK); p.rect(7,8,44,3,F[1]); p.rect(7,8,2,17,F[1]); p.fn(9,11,42,14,function(x,y){ return ph(x>>2,y>>1,4)<0.14?F[2]:F[3]; }); p.rect(9,11,42,1,F[2]); p.rect(9,24,42,1,F[4]);
  [[6,7],[49,7],[6,23],[49,23]].forEach(function(c){ p.rect(c[0],c[1],3,3,G[2]); p.rect(c[0],c[1],2,1,G[5]); });
  /* layout lines */
  p.rect(12,13,34,1,F[5]); p.rect(12,22,34,1,F[5]); [12,20,38,45].forEach(function(x){ p.rect(x,13,1,10,F[5]); }); p.ell(16,17.5,2,2.4,F[4]); p.ell(41.5,17.5,2,2.4,F[4]); p.rect(21,17,17,1,F[4]);
  function die(x,y,n){ p.rect(x-1,y,9,9,INK); p.rect(x,y-1,7,10,INK); p.rect(x,y,7,5,RP.wool[5]); p.rect(x,y+5,7,3,RP.wool[2]); p.rect(x,y,1,8,RP.wool[4]); var P={1:[[3,2]],2:[[1,1],[5,3]],3:[[1,1],[3,2],[5,3]],4:[[1,1],[5,1],[1,3],[5,3]],5:[[1,1],[5,1],[3,2],[1,3],[5,3]],6:[[1,1],[3,1],[5,1],[1,3],[3,3],[5,3]]}[n]; P.forEach(function(q){ p.set(x+q[0],y+q[1],n===1?RP.red[3]:INK); }); p.set(x+3,y+6,INK); }
  p.dark(23,20,9,2,0.3); p.dark(32,16,9,3,0.3); var N=[[5,3],[6,1],[2,4]][f]; die([23,24,22][f],12,N[0]); die([33,33,34][f],[10,14,12][f],N[1]);
  /* cup and stakes */
  inSub(p,41,5,11,14,function(q){ q.rect(1,3,8,8,RP.bark[3]); q.rect(1,3,2,8,RP.bark[5]); q.rect(7,3,2,8,RP.bark[1]); q.ell(4.5,3,4,1.6,RP.bark[4]); q.ell(4.5,3.2,2.6,0.8,INK); q.rect(1,8,8,1,G[3]); });
  csChips(p,13,20,3,RP.red); csChips(p,19,21,2,RP.gold); csChips(p,46,22,2,RP.cloth); }};
/* race machine: five lanes under a brass rail */
SPX.cs_race={w:78,h:36,ox:5,oy:33,draw:function(p){ var M=CSM,G=RP.gold,D=RP.dirt,i;
  inSub(p,0,0,78,36,function(q){ q.rect(2,3,70,30,M[2]); q.rect(2,3,70,1,M[5]); q.rect(2,4,70,1,M[4]); q.rect(2,3,2,30,M[4]); q.rect(70,4,2,29,M[1]);
    q.rect(2,26,70,1,M[5]); q.rect(2,27,70,6,M[3]); for(i=5;i<68;i+=13){ if(i===31)continue; q.rect(i,28,11,4,M[1]); q.rect(i+1,29,9,2,M[2]); q.rect(i+1,31,9,1,M[4]); } q.rect(29,27,16,6,G[2]); q.rect(29,27,16,1,G[5]); q.rect(29,32,16,1,G[1]); q.rect(35,28,2,1,RP.red[3]); q.rect(38,28,2,1,RP.red[3]); q.rect(35,29,5,1,RP.red[3]); q.rect(36,30,3,1,RP.red[3]); q.set(37,31,RP.red[3]); });
  p.rect(5,5,64,21,INK); for(i=0;i<5;i++){ p.fn(6,6+i*4,62,4,function(x,y,u,v){ return ph(u>>1,v,i+3)<0.13?D[2]:i%2?D[2]:D[3]; }); p.fn(6,6+i*4,62,4,function(x,y,u,v){ return ph(u>>1,v,i+9)<0.1?D[i%2?3:4]:null; }); if(i)p.rect(6,5+i*4,62,1,D[4]); } p.dark(6,6,62,2,0.25); p.rect(5,25,64,1,G[3]); p.rect(5,25,20,1,G[5]);
  for(i=0;i<19;i++){ p.set(61,6+i,(i>>1)%2?INK:RP.wool[5]); p.set(62,6+i,(i>>1)%2?RP.wool[5]:INK); } p.rect(12,6,1,19,RP.wool[4]);
  inSub(p,58,0,8,9,function(q){ q.rect(3,1,1,7,G[4]); q.rect(4,1,3,3,RP.red[3]); q.rect(4,1,3,1,RP.red[5]); }); }};
SPX.cs_horse={w:14,h:12,ox:7,oy:11,n:2,opts:['#c8443a','#4a7fd0','#4f9a52','#e6b035','#8a559a'],draw:function(p,f,o){ var c=pc(o||'#c8443a'),h=function(k){ return '#'+((1<<24)|(Math.min(255,c[0]*k|0)<<16)|(Math.min(255,c[1]*k|0)<<8)|Math.min(255,c[2]*k|0)).toString(16).slice(1); };
  p.art(1,1,['.....s..b...','....www.bbb.','....wwwba.aa','c.bbbbbaa...','ccaaaaaaa...','c.aaaaada...',f?'..a.d..d.a..':'..da....ad..',f?'.a...d.d..a.':'...d....a...'],{a:h(1),b:h(1.4),c:h(0.55),d:h(0.6),w:RP.wool[5],s:RP.skin[3]}); p.outline(); }};
SPX.cs_crank={w:12,h:14,ox:2,oy:7,n:4,draw:function(p,f){ var a=[[0,-4],[4,0],[0,4],[-1,0]][f]; p.rect(1,5,3,4,RP.iron[3]); p.line(3,7,5+a[0]*0.8,7+a[1],RP.iron[4]); p.rect(5+a[0]*0.8,6+a[1],3,2,RP.woodR[4]); p.outline(); }};
/* buffet */
SPX.cs_buffet={w:42,h:42,ox:5,oy:40,draw:function(p){ var M=CSM,G=RP.gold,L=RP.wool,i;
  inSub(p,0,14,42,28,function(q){ q.rect(3,9,36,16,M[2]); for(i=4;i<36;i+=11){ q.rect(i+1,12,10,10,M[1]); q.rect(i+2,13,8,8,M[3]); q.rect(i+2,13,8,1,M[1]); q.rect(i+3,20,7,1,M[4]); q.rect(i+5,15,2,4,M[4]); q.rect(i+4,16,4,2,M[4]); } q.rect(2,24,38,2,M[1]); q.rect(2,24,38,1,M[3]);
    q.rect(2,2,38,6,M[4]); q.rect(2,2,38,1,M[5]); q.rect(2,8,38,1,M[1]); q.rect(8,2,26,6,L[4]); q.rect(8,2,26,1,L[5]); for(i=8;i<34;i++){ q.rect(i,8,1,i%4<2?4:3,i%4===0?L[2]:L[3]); } q.rect(8,9,26,1,RP.red[3]); });
  function bottle(x,y,r,l){ inSub(p,x,y,6,15,function(q){ q.rect(2,1,2,5,r[3]); q.rect(1,5,4,9,r[2]); q.rect(1,5,1,8,r[4]); q.rect(4,6,1,8,r[1]); q.rect(1,8,4,3,l||L[4]); q.rect(2,1,2,1,G[4]); }); }
  bottle(2,4,RP.leafD); bottle(6,6,RP.velvet,RP.gold[4]); bottle(1,9,RP.roofY,RP.wool[4]);
  /* coffee pot */
  inSub(p,26,3,15,18,function(q){ var B=RP.brass; q.rect(4,6,7,10,B[3]); q.rect(4,6,2,10,B[5]); q.rect(9,7,2,9,B[1]); q.rect(3,13,9,3,B[3]); q.rect(3,13,3,2,B[5]); q.rect(5,4,5,2,B[4]); q.rect(7,2,1,2,B[5]); q.line(3,11,1,7,B[4]); q.rect(12,7,1,5,CSM[3]); q.rect(11,7,2,1,CSM[3]); q.rect(11,12,2,1,CSM[3]); q.rect(3,16,9,1,B[1]); });
  /* pie and cups */
  inSub(p,12,12,15,10,function(q){ q.ell(6.5,5,5.6,2.6,L[5]); q.rect(2,7,10,1,L[2]); q.ell(6.5,3.6,4.6,2.2,RP.wood[4]); q.rect(3,5,8,1,RP.wood[2]); for(i=3;i<11;i+=2)q.set(i,3,RP.wood[5]); q.set(6,4,RP.red[3]); q.set(9,3,RP.red[3]); q.set(4,4,RP.red[3]); });
  inSub(p,22,16,8,7,function(q){ q.rect(1,1,4,4,L[4]); q.rect(1,1,1,4,L[5]); q.rect(2,1,2,1,RP.bark[1]); q.rect(5,2,1,2,L[2]); q.rect(1,5,5,1,RP.cloth[4]); }); }};
/* chandelier, 4 frames of candles */
SPX.cs_chand={w:28,h:22,ox:14,oy:0,n:4,draw:function(p,f){ var G=RP.brass,X=[3,7,12,17,21],Y=[7,9,10,9,7];
  inSub(p,0,0,28,22,function(q){ q.rect(12,0,2,9,G[2]); q.rect(12,0,1,9,G[4]); X.forEach(function(x,i){ q.line(12,16,x+1,Y[i]+5,G[3]); q.line(12,17,x+1,Y[i]+6,G[1]); q.rect(x-1,Y[i]+4,5,1,G[5]); q.rect(x,Y[i]+5,3,1,G[2]); q.rect(x,Y[i],2,4,RP.wool[4]); q.set(x+1,Y[i]+3,RP.wool[2]); }); q.ell(12.5,16,2.2,2.2,G[3]); q.set(11,15,G[5]); q.rect(12,19,2,1,G[4]); });
  X.forEach(function(x,i){ var h=3+Math.floor(ph(i,f,5)*2),y=Y[i]-h; p.rect(x,y,2,h,RP.glow[3]); p.set(x+(f+i)%2,y-1,RP.glow[2]); p.set(x,Y[i]-1,RP.glow[5]); p.set(x+1,Y[i]-1,RP.glow[5]); }); }};
SPX.cs_palm={w:28,h:40,ox:14,oy:38,draw:function(p){ var L=RP.leafD; [[-11,-6],[-9,-14],[-3,-18],[4,-18],[9,-13],[11,-5],[-6,-10],[6,-9]].forEach(function(e,k){ for(var i=0;i<=12;i++){ var u=i/12,x=Math.round(14+e[0]*u),y=Math.round(26+e[1]*Math.sin(u*2.1)*1.05); p.set(x,y,L[k%2?4:5]); p.set(x,y+1,L[3]); if(i>3&&i%2){ p.set(x+(e[0]<0?-1:1),y+2,L[2]); p.set(x,y+3,L[1]); p.set(x,y+2,L[3]); } } });
  p.rect(10,27,8,2,RP.brass[4]); p.rect(10,27,8,1,RP.brass[5]); p.rect(9,29,10,5,RP.brass[3]); p.rect(9,29,2,5,RP.brass[5]); p.rect(16,29,3,5,RP.brass[1]); p.rect(10,34,8,3,RP.brass[2]); p.outline(); }};

function drawCasino(sc,t){ var fl=[0,1,0,2][Math.floor(t*6)%4], f2=[1,0,2,0][Math.floor(t*5)%4], i; spr('cs_room',0,0);
  /* pools of candle light, in steps */
  inGlow(64,16,26+fl,14,'255,190,90',0.12); inGlow(132,16,26+f2,14,'255,190,90',0.12); inGlow(66,84,46+fl,24+(fl>>1),'255,180,90',0.085); inGlow(126,84,46+f2,24+(f2>>1),'255,180,90',0.085);
  var dr=[];
  dr.push({y:2*T+12,f:function(){ shad(23,46,6,1,0.3); spr('cs_palm',24,3*T); }});
  dr.push({y:5*T,f:function(){ shad(40,79,23,3,0.35); spr('cs_bj',1*T,5*T); }});
  dr.push({y:5*T,f:function(){ shad(152,79,24,2,0.35); spr('cs_dice',8*T,5*T,Math.floor(t/3)%3); }});
  dr.push({y:3*T,f:function(){ shad(96,3*T-1,36,2,0.35); spr('cs_race',4*T,3*T);
    CASK.horses.forEach(function(h,q){ var u=(t*(6.5+((q*37)%5)*0.55)+q*9)%62, x=Math.min(46,u); spr('cs_horse',72+x,24+q*4,x<46?Math.floor(t*7+q)%2:0,SPX.cs_horse.opts[q]); });
    spr('cs_crank',133,3*T-9,Math.floor(t*6)%4); }});
  dr.push({y:7*T,f:function(){ shad(160,7*T-1,19,2,0.35); spr('cs_buffet',9*T,7*T); for(i=0;i<2;i++){ var u=(t*0.5+i/2)%1; if(u<0.8)R(177+Math.sin(u*6+i)*1.4,81-u*9,u>0.4?2:1,u>0.4?2:1,'rgba(255,250,235,'+(u<0.4?0.45:0.25)+')'); } }});
  [[2.5*T,3*T+3,701],[6*T,2*T+3,702],[9.5*T,3*T+3,703],[10*T,6*T+3,704]].forEach(function(o){ dr.push({y:o[1],f:function(){ drawChar(palFor(o[2]),0,0,o[0],o[1]); }}); });
  [[58,3*T+2,'cs_a',0],[115,2*T+3,'cs_c',0],[135,3*T+2,'cs_b',0],[169,3*T+2,'cs_d',0]].forEach(function(o){ dr.push({y:o[1],f:function(){ drawChar(o[2],o[3],0,o[0],o[1]); }}); });
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();});
  spr('cs_chand',65,1,Math.floor(t*7)%4); spr('cs_chand',132,1,(Math.floor(t*6)+2)%4);
}
