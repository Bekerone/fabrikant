/* ---------- nature: trees, bushes, flowers, ground ---------- */
/* leafy crown out of overlapping clumps; b = [[cx,cy,rx,ry],...] back to front, r = ramp */
function pxCrown(p,b,r,seed,bias){
  var x,y,k; bias=bias||0;
  for(k=0;k<b.length;k++){ var c=b[k],cx=c[0],cy=c[1],rx=c[2],ry=c[3];
    for(y=Math.floor(cy-ry-1);y<=cy+ry+1;y++)for(x=Math.floor(cx-rx-1);x<=cx+rx+1;x++){
      var u=(x-cx)/rx,v=(y-cy)/ry,q=u*u+v*v,j=ph(x>>1,y>>1,seed+k)*0.34; if(q>1.02-j+0.08)continue;
      var l=-(u*0.42+v*0.86)*0.95-q*0.18; /* light from the top-left */
      var lx=(x+((y>>1)%2)*2)%4, leaf=ph((x+((y>>1)%2)*2)>>2,y>>1,seed+k*7);
      l+=(leaf-0.5)*0.85; if(lx===0&&leaf>0.45)l+=0.22; if(lx===3)l-=0.2;
      var i=l>0.8?5:l>0.3?4:l>-0.2?3:l>-0.62?2:1; if(q>0.8-j&&v>0.25)i=Math.min(i,1+(leaf>0.6?1:0));
      p.set(x,y,r[Math.max(0,Math.min(5,i+bias))]); } }
}
function pxTrunk(p,cx,y0,y1,w,r){ for(var y=y0;y<=y1;y++){ var t=(y-y0)/(y1-y0),f=t>0.72?Math.round((t-0.72)*w*1.5):0,a=cx-(w>>1)-f,b=cx+(w>>1)+f; for(var x=a;x<=b;x++){ var u=(x-a)/(b-a),i=u<0.16?2:u<0.42?4:u<0.7?3:u<0.88?2:1; if(ph(x,y>>2,5)<0.2)i=Math.max(1,i-1); p.set(x,y,r[i]); } } }
/* drop one-pixel nibs, then outline */
function natOut(p,c,sel){ var w=p.w,h=p.h,D=[],x,y; for(y=0;y<h;y++)for(x=0;x<w;x++)if(p.has(x,y)&&(p.has(x-1,y)+p.has(x+1,y)+p.has(x,y-1)+p.has(x,y+1))<2)D.push([x,y]); D.forEach(function(q){p.del(q[0],q[1]);}); p.outline(c,sel); }
/* roots, bark cracks and the shade a crown throws on its own trunk */
function natTrunk(p,cx,y0,y1,w,r,sh){ pxTrunk(p,cx,y0,y1,w,r); var h=w>>1,q=y1-1;
  p.set(cx-h-3,y1,r[2]);p.set(cx-h-2,q,r[3]);p.set(cx-h-4,y1,r[1]); p.set(cx+h+3,y1,r[1]);p.set(cx+h+2,q,r[2]);p.set(cx+h+4,y1,r[1]);
  p.set(cx-1,y1,r[1]);p.set(cx-1,q,r[1]);p.set(cx+2,y1,r[0]); if(w>4){ p.rect(cx-1,y0+((y1-y0)>>1),1,3,r[1]); p.set(cx+1,y1-5,r[1]); }
  p.dark(cx-h-1,y0,w+3,sh||4,0.42); }
/* second sway frame: the upper part of the crown leans 1px to the right */
function natLean(p,cut){ var w=p.w,d=p.d,x,y,k; for(y=0;y<cut;y++)for(x=w-1;x>=0;x--){ k=(y*w+x)*4; for(var q=0;q<4;q++)d[k+q]=x>0?d[k-4+q]:0; } }
var NAT_OAK=[
  [[20,31,12,6],[8,25,7,7],[32,25,7,7],[20,23,13,9],[12,15,9,8],[28,16,9,8],[20,9,9,7]],
  [[20,31,11,6],[10,26,9,7],[31,23,8,8],[19,21,12,10],[11,15,8,7],[27,12,9,8],[18,8,8,6]],
  [[20,32,12,5],[11,25,9,8],[30,27,8,7],[21,20,12,10],[13,13,9,8],[29,16,8,8],[21,8,9,6]],
  [[20,30,13,7],[7,22,6,6],[33,22,6,6],[20,22,12,10],[13,13,8,7],[27,13,8,7],[20,8,7,6]]];
/* option: 'o' = autumn, 'l' = lime green, 's' = sway frame */
SPX.oak={w:42,h:54,ox:20,oy:50,n:4,draw:function(p,f,o){ o=o||''; var r=o.indexOf('o')>=0?RP.leafO:o.indexOf('l')>=0?NAT_LIME:RP.leaf;
  natTrunk(p,20,30,49,8,RP.bark,8); p.line(16,37,11,31,RP.bark[2]); p.line(25,37,30,32,RP.bark[1]);
  pxCrown(p,NAT_OAK[f&3],r,f*13+3); if(o.indexOf('s')>=0)natLean(p,20); p.outline(null,true); }};
var NAT_LIME=['#1c4038','#2f6a3c','#4b8f3c','#77b445','#a7d455','#dcf08a'];
var NAT_BIRCH=['#4a3f4c','#8d8186','#c3b8b0','#e8e0d2','#faf6ea','#ffffff'];
SPX.birch={w:32,h:54,ox:15,oy:51,n:2,draw:function(p,f,o){ var b=NAT_BIRCH,y,i; for(y=18;y<=50;y++){ var k=y>47?1:0; for(i=-2-k;i<=2+k;i++)p.set(15+i,y,i<-1?b[2]:i<1?b[4]:i<2?b[3]:b[1]); }
  [[13,23,3],[16,28,2],[13,33,2],[15,37,3],[13,42,3],[16,46,2]].forEach(function(q){ p.rect(q[0],q[1],q[2],1,b[0]); p.set(q[0]+(q[0]<15?0:q[2]-1),q[1]+1,b[0]); });
  p.line(13,34,8,28,b[2]); p.line(17,32,22,27,b[1]); p.dark(12,18,7,17,0.34);
  pxCrown(p,f?[[15,29,8,5],[8,24,6,6],[23,25,6,6],[15,18,9,8],[10,12,6,6],[20,13,6,7],[15,7,6,5]]:[[16,29,8,5],[9,26,6,6],[23,22,6,7],[15,19,9,7],[9,15,6,6],[20,11,7,6],[14,7,6,5]],NAT_LIME,60+f*9);
  /* hanging twigs */
  [[4,30],[9,33],[21,32],[26,29]].forEach(function(q,k2){ p.rect(q[0],q[1]-2,1,3+((k2+f)%2),NAT_LIME[2]); p.set(q[0]+1,q[1]-1,NAT_LIME[3]); });
  if((o||'').indexOf('s')>=0)natLean(p,18); p.outline(null,true); }};
/* small orchard tree; '' apples, 'b' = blossom, 'g' = no fruit */
SPX.apple={w:32,h:38,ox:16,oy:35,n:2,draw:function(p,f,o){ o=o||''; natTrunk(p,16,20,34,5,RP.bark,5); p.line(13,26,9,21,RP.bark[2]); p.line(18,26,22,21,RP.bark[1]);
  pxCrown(p,f?[[16,20,10,5],[8,16,6,6],[24,15,6,6],[16,13,9,7],[12,8,6,5],[20,8,6,5]]:[[16,20,9,5],[8,14,6,6],[24,16,6,6],[15,13,9,7],[11,8,6,5],[20,7,6,5]],o.indexOf('b')>=0?NAT_LIME:RP.leaf,80+f*7);
  var F=[[7,15],[12,10],[18,6],[23,12],[14,17],[20,18],[26,17],[9,20],[17,12]];
  F.forEach(function(q,i){ var x=q[0]+(f?1:0),y=q[1]+(i%2); if(!p.has(x,y)||!p.has(x+1,y+1))return; if(o.indexOf('b')>=0){ p.rect(x-1,y,3,1,'#f9d3dc');p.rect(x,y-1,1,3,'#fff0f0');p.set(x,y,RP.gold[4]);p.set(x+3,y+2,'#f3b2c4');p.set(x+4,y+2,'#fff0f0'); } else if(o.indexOf('g')<0){ p.rect(x,y,2,2,RP.red[3]);p.set(x,y,RP.red[5]);p.set(x+1,y+1,RP.red[2]);p.set(x,y+2,RP.leaf[0]); } });
  if(o.indexOf('s')>=0)natLean(p,11); p.outline(null,true); }};
SPX.pine={w:34,h:58,ox:16,oy:54,n:4,draw:function(p,f,o){ var r=RP.leafD,A; natTrunk(p,16,44,53,5,RP.bark,3);
  A=[[[41,14],[33,12],[25,10],[17,7.5],[10,5]],[[42,13],[35,12.5],[28,10],[20,8.5],[12,5.5]],[[41,14.5],[34,11],[27,11],[19,7],[11,5]],[[42,12],[36,11],[30,10],[24,8],[18,6.5],[12,4]]][f&3];
  A.forEach(function(q,k){ var y1=q[0]+6,h=14,W=q[1],x,y; for(y=y1-h;y<=y1;y++){ var t=(y-(y1-h))/h,hw=W*Math.pow(t,0.85); for(x=Math.floor(16-hw);x<=Math.ceil(16+hw);x++){ var u=(x-16)/(hw+0.6); if(Math.abs(u)>1)continue; if(y>=y1-1&&(x+k)%4<(y===y1?2:1))continue;
      var l=-u*0.55-(t-0.35)*1.1+(ph(x>>1,y,k+f*9)-0.5)*0.9; p.set(x,y,r[l>0.7?5:l>0.34?4:l>-0.05?3:l>-0.55?2:1]); } } });
  if(o==='s')natLean(p,22); p.outline(null,true); }};
SPX.pineS={w:22,h:36,ox:10,oy:33,n:2,draw:function(P0,f,o){ var p=new Px(22,32); var r=f?RP.leafD:['#12313a','#1d4f48','#2a6a4a','#418a4b','#6aac50','#a5cf62']; natTrunk(p,10,24,28,3,RP.bark,2);
  [[25,8.5],[19,7],[13,5.5],[8,3.5]].forEach(function(q,k){ var y1=q[0],h=9,x,y; for(y=y1-h;y<=y1;y++){ var t=(y-(y1-h))/h,hw=q[1]*Math.pow(t,0.9); for(x=Math.floor(10-hw);x<=Math.ceil(10+hw);x++){ var u=(x-10)/(hw+0.6); if(Math.abs(u)>1||(y===y1&&(x+k)%3===0))continue; var l=-u*0.6-(t-0.35)*1.1+(ph(x>>1,y,k+f*5+3)-0.5)*0.9; p.set(x,y,r[l>0.7?5:l>0.34?4:l>-0.05?3:l>-0.55?2:1]); } } });
  if(o==='s')natLean(p,12); P0.blit(p,0,4); P0.outline(null,true); }};
/* shrubs: 'b' berries, 'r' roses, 'w' elder blossom, 'y' broom */
SPX.bush={w:26,h:22,ox:13,oy:19,n:3,opts:['','b','r','w','y'],draw:function(p,f,o){ o=o||'';
  pxCrown(p,[[[13,14,10,5],[7,12,6,6],[18,11,6,6],[13,9,7,6]],[[13,14,11,5],[8,10,6,6],[19,12,5,5],[14,8,6,5]],[[13,15,9,4],[7,13,5,5],[18,13,6,5],[12,11,6,5]]][f],f===1?RP.leafD:f===2?NAT_LIME:RP.leaf,40+f*5);
  var F=[[7,9],[12,6],[18,9],[10,13],[16,13],[21,12],[5,14],[14,10]],c={r:[RP.red[5],RP.red[4],RP.red[2]],w:['#ffffff','#f3ecd6','#c9c4a6'],y:[RP.gold[5],RP.gold[4],RP.gold[2]],b:[RP.red[4],RP.red[3],RP.red[1]]}[o.charAt(0)];
  if(c)F.forEach(function(q){ if(!p.has(q[0],q[1])||!p.has(q[0]+1,q[1]+1))return; p.set(q[0],q[1],c[0]);p.set(q[0]+1,q[1],c[1]);p.set(q[0],q[1]+1,c[1]);p.set(q[0]+1,q[1]+1,c[2]); if(o==='w'||o==='y'){ p.set(q[0]-1,q[1]+1,c[1]); p.set(q[0]+2,q[1]+1,c[0]); p.set(q[0]+1,q[1]+2,c[2]); } });
  natOut(p,null,true); }};
SPX.stump={w:22,h:16,ox:10,oy:13,n:2,draw:function(p,f){ var r=RP.bark,y,x; for(y=6;y<13;y++){ var k=y>10?y-10:0; for(x=4-k;x<=15+k;x++)p.set(x,y,r[x<6?3:x<9?4:x<12?3:x<14?2:1]); } p.rect(8,8,1,4,r[1]); p.rect(12,9,1,3,r[1]);
  p.ell(9.5,5,6,3,r[4]); p.ell(9.5,5,4.5,2,RP.woodP[4]); p.ell(9.5,5,2.5,1,RP.woodP[3]); p.set(9,5,RP.woodP[1]); p.set(10,5,RP.woodP[1]);
  if(f){ p.rect(16,9,2,3,RP.wool[4]); p.rect(15,7,4,2,RP.red[3]); p.set(16,7,RP.red[5]); p.set(18,8,RP.red[2]); p.set(17,7,'#ffffff'); } else { p.set(3,10,RP.leaf[4]);p.set(4,9,RP.leaf[4]);p.set(4,10,RP.leaf[3]);p.set(5,8,RP.leaf[3]);p.set(5,11,RP.leaf[2]); }
  natOut(p,null,true); }};
SPX.rock={w:22,h:15,ox:11,oy:13,n:3,draw:function(p,f){ var r=RP.stone,A=[['....eeeedd......','..eeffeeeddd....','.eefeeeedddccc..','.eeeeedddcccdcb.','eeeeddddccddccbb','deddddcccddcccbb','cddcccccccccbbba','.cccccccbbbbbba.','..bbbbbbbbaaaa..'],['...eeee.....','..effeedd...','.eefeeeddc..','.eeeeddddcb.','eeeedddccccb','eedddddcccbb','ddddcccccbba','cdccccccbbba','.ccccbbbbaa.','..bbbbaaaa..'],['..eeed.....','.effeedc...','eeeeeddccb.','eedddcccbbb','dddcccccbba','.cccbbbbaa.']][f],P={a:r[1],b:r[2],c:r[3],d:natMix(r[3],r[4],0.5),e:r[4],f:r[5]};
  p.art([3,5,5][f],13-A.length,A,P); [[f?7:5,13-A.length+1],[f?8:6,13-A.length+1],[f?8:7,14-A.length],[f?7:6,15-A.length]].forEach(function(q,i){ p.set(q[0],q[1],RP.leaf[i===1?4:3]); }); p.line(11,8,13,10,r[1]); p.set(14,10,r[4]); p.outline(null,true); }};
SPX.reeds={w:22,h:30,ox:11,oy:27,n:2,draw:function(p,f){ var r=NAT_LIME,g=RP.leaf,L=[[3,20,-1],[5,13,-1],[7,17,0],[8,8,0],[10,14,0],[12,5,1],[13,16,0],[15,10,1],[17,15,1],[19,19,1]];
  L.forEach(function(q,i){ var x,y,n=27-q[1]; for(y=27;y>=q[1];y--){ var t=(27-y)/n; x=Math.round(11+(q[0]-11)*(0.55+0.45*t)+q[2]*t*t*2+(f?t*t*1.2:0)); p.set(x,y,t>0.75?r[4]:t>0.35?(i%2?r[3]:g[3]):g[2]); if(t<0.6&&!p.has(x+1,y))p.set(x+1,y,g[1]); }
    if(i===3||i===5||i===7){ p.rect(x,q[1]-1,1,1,RP.woodP[4]); p.rect(x,q[1],2,5,RP.woodR[1]); p.rect(x,q[1],1,4,RP.woodR[3]); p.set(x+1,q[1]+5,g[0]); } }); p.ell(11,27,7,1,RP.water[1]); p.rect(5,26,13,1,g[1]); }};
SPX.lily={w:20,h:12,ox:10,oy:6,n:3,draw:function(p,f){ var r=RP.leaf,P={k:RP.water[1],d:r[2],m:r[3],l:r[4],h:r[5],w:'#ffffff',q:'#f6c7d6',e:'#d98aa6',y:RP.gold[4]};
  var A=['..lhhll..','.lhlllmm.','lhllkkmmm','lllmmmmmd','.dmmmmdd.','..kkkkk..'],B=['..lhl..','.lllkm.','.dmmmd.','..kkk..'],F=['..w.w..','.wqwqw.','weqyqew','.eqeqe.','..kkk..'];
  if(f===0){ p.art(0,1,A,P); p.art(10,5,B,P); } else if(f===1){ p.art(2,3,A,P); p.art(5,2,F,P); } else { p.art(9,4,A,P); p.art(1,1,B,P); p.art(11,2,F,P); } }};

/* ---- ground ---- */
function natMix(a,b,t){ var x=pc(a),y=pc(b); return '#'+((1<<24)|(Math.round(x[0]+(y[0]-x[0])*t)<<16)|(Math.round(x[1]+(y[1]-x[1])*t)<<8)|Math.round(x[2]+(y[2]-x[2])*t)).toString(16).slice(1); }
/* smooth value noise 0..1 */
var NATL={};
function natCell(L,i,j,k){ if(i<0||j<0||i>255||j>255)return ph(i,j,k); var n=j*256+i,v=L[n]; if(v<0)v=L[n]=ph(i,j,k); return v; }
function natN(x,y,s,k){ var L=NATL[k]; if(!L){ L=NATL[k]=new Float32Array(65536); L.fill(-1); } x/=s; y/=s; var i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j; u=u*u*(3-2*u); v=v*v*(3-2*v); var a=natCell(L,i,j,k),b=natCell(L,i+1,j,k),c=natCell(L,i,j+1,k),d=natCell(L,i+1,j+1,k); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; }
var NG=(function(){ var r=RP.grass; return {d2:natMix(r[2],r[3],0.12),d1:natMix(r[2],r[3],0.62),m:r[3],l1:natMix(r[3],r[4],0.3),l2:natMix(r[3],r[4],0.8),f0:natMix(r[1],r[2],0.55),f1:natMix(r[1],r[2],1),hi:r[5]}; })();
/* little plants stamped into the ground buffer */
function natTuft(p,x,y,k){ var r=RP.grass,b=NG;
  if(k===0){ p.set(x,y,b.l2);p.set(x,y+1,b.l2);p.set(x+1,y+2,r[2]);p.set(x+2,y,r[4]);p.set(x+2,y+1,b.l2);p.set(x+1,y+1,b.d1);p.set(x,y+2,b.d1);p.set(x+2,y+2,b.d2); }
  else if(k===1){ p.set(x+1,y,r[4]);p.set(x+1,y+1,b.l2);p.set(x,y+2,b.l2);p.set(x+1,y+2,b.d1);p.set(x+3,y+1,b.l2);p.set(x+3,y+2,b.d1);p.set(x+2,y+3,r[2]);p.set(x+1,y+3,b.d2);p.set(x+3,y+3,b.d2); }
  else if(k===2){ p.set(x,y,b.l1);p.set(x+1,y+1,b.d1);p.set(x+3,y,b.l1);p.set(x+2,y+1,b.d1); }
  else if(k===3){ p.set(x+1,y,b.d1);p.set(x,y+1,b.d1);p.set(x+1,y+1,r[2]); }
  else { /* tall clump */ p.fn(x,y,7,6,function(i,j,u,v){ var c=['..h....','h.l.h..','l.lhl.h','dllldll','.dldlld','..xddx.'][v][u]; return c==='h'?r[5]:c==='l'?r[4]:c==='d'?r[2]:c==='x'?r[1]:null; }); } }
var NATF=[['#ffffff','#e4e6ee','#f8d65a'],['#f8d65a','#e6b035','#c58a22'],['#e8755a','#ad2f38','#4a1328'],['#95bde8','#4370b5','#f8f1df'],['#f7b6cf','#d8709c','#fff3a6'],['#cca4d0','#83569b','#fff3a6']];
function natFlower(p,x,y,k,s){ var c=NATF[k],r=RP.grass; if(s){ p.set(x,y,c[0]);p.set(x+1,y,c[1]);p.set(x,y+1,r[1]);p.set(x+1,y+1,r[2]); return; }
  p.set(x+1,y,c[0]);p.set(x,y+1,c[0]);p.set(x+2,y+1,c[1]);p.set(x+1,y+2,c[1]);p.set(x+1,y+1,c[2]);p.set(x+1,y+3,r[1]);p.set(x+2,y+3,r[2]);p.set(x,y+3,r[4]); }
function natClover(p,x,y,s){ var r=RP.grass; p.ell(x+7,y+4,7,4,function(X,Y,u,v){ if(u*u+v*v>0.75&&ph(X,Y,s)<0.5)return null; var k=(X+(Y>>1&1)*2)&3,j=Y&1; return j?(k===0?NG.f1:k===1?NG.d2:NG.d2):(k<2?NG.d1:NG.f1); }); for(var i=0;i<4;i++){ var a=x+2+Math.floor(ph(i,s,31)*10),b=y+1+Math.floor(ph(i,s,32)*5); p.set(a,b,i&1?'#fff6ee':'#f4c3d4');p.set(a+1,b,'#fff6ee');p.set(a,b+1,'#d9a5bd');p.set(a+1,b+1,r[1]); } }
function natPeb(p,x,y,k,r){ r=r||RP.stoneW; if(k===0){ p.rect(x,y,2,1,r[4]);p.rect(x,y+1,2,1,r[2]); } else if(k===1){ p.rect(x,y,3,1,r[5]);p.rect(x,y+1,3,1,r[3]);p.set(x+3,y+1,r[2]);p.rect(x,y+2,4,1,r[1]); } else p.set(x,y,r[2]); }
/* paints a whole piece of land. bs(x,y) -> 0 grass, 1 road, 2 water, 3 paving.
   o: {trees:[{x,y,rx}] shade, seed, beds:[[x,y,w,k]], far:1 (opposite river bank on the right edge)} */
function natLand(w,h,bs,o){ o=o||{}; var W=w*16,HH=h*16,p=new Px(W,HH),M=new Uint8Array(W*HH),sd=o.seed||0,x,y,i,k,r=RP.grass,q=RP.dirt,ww=RP.water;
  var D=new Float32Array(W*HH),A=new Float32Array(W*HH),FT=new Uint8Array(W*HH);
  function fld(test){ var g=new Float32Array((w+2)*(h+2)),a,b; for(b=-1;b<=h;b++)for(a=-1;a<=w;a++){ var ca=Math.max(0,Math.min(w-1,a)),cb=Math.max(0,Math.min(h-1,b)); g[(b+1)*(w+2)+a+1]=test(bs(ca,cb),ca,cb)?1:0; }
    return function(px,py){ var fx=(px+0.5)/16+0.5,fy=(py+0.5)/16+0.5,i0=Math.floor(fx),j0=Math.floor(fy),u=fx-i0,v=fy-j0,n=j0*(w+2)+i0; return (g[n]*(1-u)+g[n+1]*u)*(1-v)+(g[n+w+2]*(1-u)+g[n+w+3]*u)*v; }; }
  var fd=fld(function(b,x,y){return b===1||(b===3&&bs(x,y+1)===1);}),fw=fld(function(b){return b===2;}),anyW=false; for(y=0;y<h;y++)for(x=0;x<w;x++)if(bs(x,y)===2)anyW=true;
  /* 1. materials */
  for(y=0;y<HH;y++)for(x=0;x<W;x++){ i=y*W+x; var wob=(natN(x,y,7,sd+3)-0.5)*4.4+(natN(x,y,3,sd+4)-0.5)*2.2,d=(fd(x,y)-0.5)*16+wob,a=-99; if(anyW){ a=(fw(x,y)-0.5)*16+(natN(x,y,11,sd+5)-0.5)*4.5+(natN(x,y,4,sd+6)-0.5)*1.6; if(o.far)a=Math.min(a,W-7-x+(natN(3,y,13,sd+7)-0.5)*9+(natN(1,y,4,sd+8)-0.5)*2); }
    D[i]=d; A[i]=a; M[i]=bs(x>>4,y>>4)===3?3:a>0?2:d>0?1:0; }
  /* ragged grass blades over the edge of roads */
  for(y=2;y<HH-3;y++)for(x=0;x<W;x++){ i=y*W+x; if(M[i])continue; if(M[i+W]===1&&M[i+2*W]===1&&ph(x,y,sd+11)<0.36){ M[i+W]=9; if(ph(x,y,sd+12)<0.4)M[i+2*W]=9; } }
  for(y=HH-3;y>2;y--)for(x=0;x<W;x++){ i=y*W+x; if(M[i]===0&&M[i-W]===1&&M[i-2*W]===1&&ph(x,y,sd+13)<0.3){ M[i-W]=9; if(ph(x,y,sd+14)<0.5)M[i-2*W]=9; } }
  for(i=0;i<W*HH;i++)if(M[i]===9)M[i]=0;
  /* distance from every water pixel to the nearest land, with direction */
  if(anyW){ var VX=new Int16Array(W*HH),VY=new Int16Array(W*HH); for(i=0;i<W*HH;i++)VX[i]=M[i]===2?999:0;
    var tryv=function(x,y,a,b){ var X=x+a,Y=y+b; if(X<0||Y<0||X>=W||Y>=HH)return; var j=y*W+x,n=Y*W+X,u=VX[n]-a,v=VY[n]-b; if(VX[n]===999)return; if(VX[j]===999||u*u+v*v<VX[j]*VX[j]+VY[j]*VY[j]){VX[j]=u;VY[j]=v;} };
    for(y=0;y<HH;y++){ for(x=0;x<W;x++)if(M[y*W+x]===2){ tryv(x,y,-1,0);tryv(x,y,0,-1);tryv(x,y,-1,-1);tryv(x,y,1,-1); } for(x=W-1;x>=0;x--)if(M[y*W+x]===2)tryv(x,y,1,0); }
    for(y=HH-1;y>=0;y--){ for(x=W-1;x>=0;x--)if(M[y*W+x]===2){ tryv(x,y,1,0);tryv(x,y,0,1);tryv(x,y,1,1);tryv(x,y,-1,1); } for(x=0;x<W;x++)if(M[y*W+x]===2)tryv(x,y,-1,0); }
    for(i=0;i<W*HH;i++)if(M[i]===2)A[i]=Math.sqrt(VX[i]*VX[i]+VY[i]*VY[i]); }
  /* forest shade */
  (o.trees||[]).forEach(function(t){ var cx=t.x*16+8,cy=t.y*16+13,R0=t.rx||15,a,b; for(b=-22;b<=20;b++)for(a=-28;a<=28;a++){ var X=cx+a,Y=cy+b; if(X<0||Y<0||X>=W||Y>=HH)continue; var e=Math.sqrt(a*a/(1.5*1.5)+b*b*1.1); if(t.edge&&e+(natN(X,Y,6,sd+15)-0.5)*8<15)FT[Y*W+X]|=1; var u=(a-2)/(R0+0.5),v=b/(R0*0.36+0.5); if(u*u+v*v<=1)FT[Y*W+X]|=2; } });
  /* 2. colours */
  var NW={s:natMix(ww[2],ww[3],0.35),m:natMix(ww[2],ww[3],0.7),d:natMix(ww[1],ww[2],0.72)};
  for(y=0;y<HH;y++)for(x=0;x<W;x++){ i=y*W+x; var m=M[i],c,g1=ph(x>>1,y>>1,sd+21),n;
    if(m===0){ n=natN(x,y,46,sd+22)*0.62+natN(x,y,15,sd+23)*0.38+(ph((x+(y>>1)%2)>>2,y>>1,sd+24)-0.5)*0.17; c=n>0.66?NG.l1:n<0.36?NG.d1:NG.m; if(FT[i]&1)c=n>0.62?NG.d1:n<0.44?NG.f0:NG.d2;
      var dn=y<HH-1?M[i+W]:0,d2=y<HH-2?M[i+2*W]:0,up=y>0?M[i-W]:0,u2=y>1?M[i-2*W]:0,lf=x>0?M[i-1]:0,rt=x<W-1?M[i+1]:0;
      if(dn===1||dn===2)c=r[1]; else if(d2===1||d2===2)c=r[2]; else if(rt===1||rt===2)c=NG.d2; else if(up===1||up===2)c=r[4]; else if(lf===1)c=NG.l2; else if((u2===1||u2===2)&&g1<0.4)c=NG.l2; }
    else if(m===1){ n=natN(x,y,30,sd+25)*0.6+natN(x,y,9,sd+26)*0.4+(ph(x>>2,y>>1,sd+27)-0.5)*0.2; c=n>0.68?natMix(q[3],q[4],0.45):n<0.34?natMix(q[2],q[3],0.45):q[3];
      up=y>0?M[i-W]:1; u2=y>1?M[i-2*W]:1; var u3=y>2?M[i-3*W]:1; lf=x>0?M[i-1]:1; rt=x<W-1?M[i+1]:1; if(up===0)c=q[1]; else if(u2===0)c=natMix(q[1],q[2],0.6); else if(u3===0||lf===0)c=natMix(q[2],q[3],0.25); else if(rt===0)c=q[4]; else if(D[i]<2.4&&g1<0.35)c=natMix(q[2],q[3],0.3); }
    else if(m===2){ /* bank: how much we see of the face depends on which side the land is */
      /* nx,ny: unit vector from the land; ny>0 = land above, we see the face of the bank */
      var nd=A[i]||1,nx=VX[i]/nd,ny=VY[i]/nd,wet=natN(x,y,24,sd+29),fh=1+Math.max(0,ny)*7+Math.abs(nx)*2.4,dd=nd+(natN(x,y,5,sd+28)-0.5)*1.6,sand=false;
      if(wet>0.58&&ny<0.75&&(!o.far||x<W-26)){ fh+=(wet-0.58)*30*(ny<0?0.7:1); sand=fh>4.5; }
      if(dd<fh){ var s=RP.soil; if(sand){ c=dd<1.4?q[2]:dd>fh-1.4?q[3]:g1<0.12?q[3]:g1>0.9?q[5]:q[4]; if(dd<0.7)c=r[1]; } else { c=dd<1?r[0]:dd<2.2?s[1]:dd>fh-1.2?s[1]:g1<0.22?s[2]:g1>0.8?s[4]:s[3]; if(ny>0.5&&ph(x>>2,(y+(x>>2)%2)>>1,sd+30)<0.24&&dd>2)c=RP.stoneW[(y&1)?2:4]; } }
      else { var e2=dd-fh; n=natN(x,y*2.6,26,sd+31)*0.6+natN(x,y*2.4,9,sd+32)*0.4; c=e2>11+n*12?(n>0.6?NW.s:n<0.4?NW.d:ww[2]):e2>4+n*7?(n>0.62?NW.m:NW.s):(n>0.55?ww[3]:NW.m); if(ny>0.6&&e2<4.5)c=e2<3?ww[1]:NW.d; else if(e2<1.1)c=ww[5]; else if(e2<2.2&&g1<0.5)c=ww[4]; } }
    if(m!==3)p.set(x,y,c); }
  /* 3. paving: hand-laid setts with a kerb */
  natPave(p,w,h,bs,sd);
  /* 4. wheel ruts */
  function road(a,b){ return bs(a,b)===1; }
  var q23=natMix(q[2],q[3],0.45),q12=natMix(q[1],q[2],0.75),q34=natMix(q[3],q[4],0.6);
  function rut(x0,y0,L,vert){ for(var a=0;a<L;a++){ var wv=Math.round((natN(vert?x0*9:x0+a,vert?y0+a:y0*9,13,sd+41)-0.5)*5),X=vert?x0+wv:x0+a,Y=vert?y0+a:y0+wv,n=natN(X,Y,8,sd+42)*0.7+natN(X,Y,3,sd+43)*0.3; if(X<1||Y<1||X>=W-3||Y>=HH-3||n<0.45)continue; var j=Y*W+X; if(M[j]!==1||D[j]<2.5)continue; var dp=n>0.62;
      if(vert){ p.set(X,Y,dp?q12:q23); p.set(X+1,Y,dp?q[2]:q23); if(dp)p.set(X+2,Y,q34); } else { p.set(X,Y,dp?q12:q23); p.set(X,Y+1,dp?q[2]:q23); if(dp)p.set(X,Y+2,q34); } } }
  for(y=0;y<h;y++){ for(x=0;x<w;x++){ if(!road(x,y)||(x>0&&road(x-1,y)))continue; for(k=x;k<w&&road(k,y);)k++; if(k-x>=3){ var wide=road(x+1,y-1)||road(x+1,y+1); if(wide)rut(x*16,y*16+(road(x+1,y+1)?8:7),(k-x)*16,false); else { rut(x*16,y*16+4,(k-x)*16,false); rut(x*16,y*16+10,(k-x)*16,false); } } } }
  for(x=0;x<w;x++){ for(y=0;y<h;y++){ if(!road(x,y)||(y>0&&road(x,y-1)))continue; for(k=y;k<h&&road(x,k);)k++; if(k-y>=3){ rut(x*16+4,y*16,(k-y)*16,true); rut(x*16+10,y*16,(k-y)*16,true); } } }
  /* 5. scatter on a jittered grid */
  function free(x,y,z,m){ return x>1&&y>1&&x<W-9&&y<HH-7&&M[y*W+x]===m&&M[(y+z)*W+x]===m&&M[(y+z)*W+x+z]===m&&M[y*W+x+z]===m; }
  for(var gy2=0;gy2<HH/9;gy2++)for(var gx2=0;gx2<W/9;gx2++){ x=Math.floor(gx2*9+ph(gx2,gy2,sd+51)*8); y=Math.floor(gy2*9+ph(gx2,gy2,sd+52)*8); var z=ph(gx2,gy2,sd+53),dk=FT[y*W+x]&1;
    if(free(x,y,4,0)){ var mead=natN(x,y,34,sd+54),k3=Math.floor(natN(x,y,60,sd+55)*7.9)%6; if(dk){ if(z<0.16){ p.set(x,y,RP.leafO[3]);p.set(x+1,y,RP.leafO[2]);p.set(x+1,y+1,NG.f0); } else if(z<0.3){ p.set(x,y+1,RP.soil[3]);p.set(x+1,y,RP.soil[4]);p.set(x+2,y+1,NG.f0); } else if(z<0.55)natTuft(p,x,y,3); else if(z>0.93)natTuft(p,x,y,4); continue; }
      if(mead>0.63&&z<0.42&&free(x,y,6,0)){ natFlower(p,x,y,z<0.1?(k3+1)%6:k3,z>0.34); continue; }
      if(z<0.16)natTuft(p,x,y,0); else if(z<0.3)natTuft(p,x,y,1); else if(z<0.46)natTuft(p,x,y,2); else if(z<0.58)natTuft(p,x,y,3); else if(z<0.6&&free(x,y,7,0))natTuft(p,x,y,4); else if(z<0.612)natPeb(p,x,y,1); else if(z>0.985&&free(x,y,14,0))natClover(p,x,y,gx2+gy2*9); else if(z>0.965)natFlower(p,x,y,Math.floor(ph(gx2,gy2,sd+56)*6),true); }
    else if(free(x,y,3,1)&&D[y*W+x]>1.5){ if(z<0.1)natPeb(p,x,y,1); else if(z<0.24)natPeb(p,x,y,0); else if(z<0.36)natPeb(p,x,y,0,[q[0],q[1],q[1],q[3],q[5],q[5]]); else if(z<0.5){ p.set(x,y,q[1]);p.set(x+1,y,q[2]); } else if(z<0.6){ p.set(x,y,q[4]);p.set(x+1,y,q[4]);p.set(x+1,y+1,q[2]); } } }
  if(o.after)o.after(p,M,A,W,HH);
  NATL={};
  /* 6. tree shadows, all in one tone */
  for(i=0;i<W*HH;i++)if(FT[i]&2)p.dark(i%W,(i/W)|0,1,1,0.3);
  return {p:p,M:M,A:A}; }
function natPave(p,w,h,bs,sd){ var moss=natMix(RP.grass[1],RP.soil[2],0.35),x,y,s=RP.stone,v=RP.stoneW,j0=natMix(RP.soil[2],s[1],0.5),tone=[]; for(x=0;x<6;x++)tone.push(natMix(s[x],v[x],0.55)); var ton2=[]; for(x=0;x<6;x++)ton2.push(natMix(s[x],v[x],0.15));
  for(var ty=0;ty<h;ty++)for(var tx=0;tx<w;tx++){ if(bs(tx,ty)!==3)continue; for(y=ty*16;y<ty*16+16;y++)for(x=tx*16;x<tx*16+16;x++){
      var u=x&15,z=y&15,L=bs(tx-1,ty)!==3?u:99,Rr=bs(tx+1,ty)!==3?15-u:99,U=bs(tx,ty-1)!==3?z:99,B=bs(tx,ty+1)!==3?15-z:99; if(bs(tx,ty+1)===1)B=99; if(bs(tx-1,ty)!==3&&bs(tx+1,ty)!==3){ L=L<1?0:99; Rr=Rr<1?0:99; }
      var e=Math.min(L,Rr,U,B),c;
      if(e<5){ var along=(e===U||e===B)?x:y,sg=(along+(e===U||e===B?3:7))%13,bk=ph(Math.floor((along+(e===U||e===B?3:7))/13),(e===U?1:e===B?2:e===L?3:4)+ty*0,sd+61);
        /* kerb: long dressed blocks */
        if(e===0)c=(e===B||e===Rr)?INK:s[1]; else if(e===4)c=j0; else if(sg===0)c=s[1]; else c=sg===1?tone[5]:e===(e===U||e===L?1:3)?tone[5]:e===(e===U||e===L?3:1)?tone[2]:tone[bk<0.3?3:4]; if(e>0&&e<4&&bk>0.8&&sg>7&&sg<10&&e===2)c=tone[2]; }
      else { var row=Math.floor(y/6),k=y%6,off=Math.floor(ph(row,3,sd+62)*9),uu=x+off,c0=Math.floor(uu/18),cut=7+Math.floor(ph(c0,row,sd+63)*5),q=uu-c0*18,wd=q<cut?cut:18-cut,qq=q<cut?q:q-cut,id=c0*2+(q<cut?0:1),b=ph(id,row,sd+64),R=ph(id,row,sd+65)<0.35?ton2:tone,base=b<0.22?2:b>0.82?4:3;
        if(k===5||qq===wd-1)c=ph(x>>2,y>>1,sd+66)<0.12&&ph(id,row,sd+67)<0.45?moss:j0; else if((k===0||k===4)&&(qq===0||qq===wd-2))c=natMix(j0,R[2],0.5); else if(k===0||(qq===0&&k<4))c=R[Math.min(5,base+1)]; else if(k===4||qq===wd-2)c=R[base-1]; else c=ph(x>>1,y,sd+68)<0.08?R[base-1]:R[base]; }
      p.set(x,y,c); } } }

/* ---- river surface: 8 looping frames of ripples and glints ---- */
function natRipples(g,x0,x1,o){ var W=(x1-x0),HH=g.p.h,w0=g.p.w,out=[],f,a,b,w=RP.water; for(f=0;f<8;f++){ var p=new Px(W,HH);
    for(b=0;b<HH/11;b++)for(a=0;a<W/15;a++){ if(ph(a,b,201)<0.32)continue; var x=Math.floor(a*15+ph(a,b,202)*12),y=Math.floor(b*11+ph(a,b,203)*9),k=(f+Math.floor(ph(a,b,204)*8))%8,L=[2,4,6,7,7,5,3,0][k],y2=y+(k>>2); if(!L)continue; var bright=ph(a,b,205)<0.4,x2=x-(L>>1)+3;
      for(var i=0;i<L;i++){ var X=x2+i,Y=y2+((i===0||i===L-1)&&L>3?1:0); if(Y>=HH||X<0||X>=W||X+x0>=w0)continue; if(g.M[Y*w0+X+x0]!==2||g.A[Y*w0+X+x0]<7)continue; p.set(X,Y,(bright&&i>0&&i<L-1)?w[5]:w[4]); if(L>4&&i>1&&i<L-2&&Y+1<HH)p.set(X,Y+1,w[1]+'88'); } }
    /* foam breathing along the shore */
    for(b=0;b<HH;b++)for(a=0;a<W;a++){ var j=b*w0+a+x0; if(g.M[j]!==2)continue; var c=g.p.d,n=j*4; if(c[n]===201&&c[n+1]===238){ if(ph((a+f)>>2,(b+f*2)>>2,206)<0.3)p.set(a,b,w[4]); } }
    out.push(p.canvas()); } return out; }

/* ---- village land, painted once ---- */
var NATG={};
/* what stands on each "tree" tile. Low things along the southern lane so that people stay visible */
var NAT_PROP={'0,10':1,'1,10':1,'1,11':1,'1,12':1,'1,13':1,'1,14':1,'2,14':1};
function natPick(tr,sc){ var x=tr.x,y=tr.y,a=ph(x,y,301),b=ph(x,y,302),z=natN(x*16,y*16,75,303); if(NAT_PROP[x+','+y])return null;
  if(sc.base[y*sc.w+x]===2&&x<sc.w-1)return y<2?(x===53?['rock',0,'',7]:x===54&&y===0?['reeds',0,'',7]:null):(y===sc.h-2&&x===54)?null:['reeds',b<0.5?0:1,'',7];
  if(y>=sc.h-2){ if(y===sc.h-2||(x<2&&y<sc.h-1))return a<0.5?['bush',b<0.4?0:b<0.7?1:2,'',12]:a<0.62?['bush',0,'r',12]:a<0.74?['bush',2,'y',12]:a<0.84?['bush',1,'w',12]:a<0.93?['stump',b<0.5?0:1,'',9]:['pineS',1,'',9]; return a<0.3?['apple',b<0.5?0:1,'g',13]:a<0.45?['apple',0,'b',13]:a<0.72?['pineS',b<0.5?0:1,'',9]:['bush',b<0.5?0:1,b>0.7?'b':'',12]; }
  if(tr.b)return ['bush',b<0.4?0:b<0.7?1:2,a<0.2?'r':a<0.4?'y':a<0.55?'w':'',12];
  if(y>1&&x>1)return a<0.36?['oak',Math.floor(b*4),'',17]:a<0.5?['oak',Math.floor(b*4),'l',17]:a<0.68?['birch',b<0.5?0:1,'',12]:a<0.86?['apple',b<0.5?0:1,'',13]:['pine',Math.floor(b*4),'',14];
  if(x===sc.w-1)return ['birch',b<0.5?0:1,'',12];
  if(x===1&&y>22&&y<30)return ['bush',b<0.4?0:b<0.7?1:2,a<0.3?'b':a<0.5?'r':'',11];
  if(x<2&&(y===14||y===17))return ['bush',b<0.4?0:b<0.7?1:2,a<0.4?'y':'',12];
  if(x<2&&y===18)return a<0.5?['pineS',0,'',9]:['apple',0,'b',13];
  if(z>0.55)return a<0.62?['pine',Math.floor(b*4),'',14]:a<0.8?['oak',Math.floor(b*4),'',17]:['birch',b<0.5?0:1,'',12];
  return a<0.52?['oak',Math.floor(b*4),'',17]:a<0.66?['oak',Math.floor(b*4),'l',17]:a<0.8?['birch',b<0.5?0:1,'',12]:a<0.88?['pine',Math.floor(b*4),'',14]:['apple',b<0.5?0:1,b<0.6?'b':'',13]; }
function natJit(tr){ return [Math.round((ph(tr.x,tr.y,311)-0.5)*7)-(tr.x===1?3:0),Math.round((ph(tr.x,tr.y,312)-0.5)*4)]; }
function natVillage(sc){ if(NATG.v&&NATG.v.sc===sc)return NATG.v; var tr=[],bs=function(x,y){ if(x<0||y<0||x>=sc.w||y>=sc.h)return 0; var b=sc.base[y*sc.w+x]; if(!b&&x<4&&(y===16||(y===15&&x>1)))return 1; return b; };
  sc.trees.forEach(function(t){ var k=natPick(t,sc); if(!k||(sc.base[t.y*sc.w+t.x]===2&&t.x<sc.w-1))return; var j=natJit(t); tr.push({x:t.x+j[0]/16,y:t.y+j[1]/16,rx:k[3],edge:t.x<2||t.y<2||t.y>sc.h-3}); });
  var g=natLand(sc.w,sc.h,bs,{trees:tr,seed:7,far:1,after:natVillageDeco}); return (NATG.v={sc:sc,c:g.p.canvas(),rip:natRipples(g,50*16,sc.w*16),rx:50*16}); }
/* flat decoration baked into the village ground */
function natStamp(p,n,x,y,f,o,M){ var s=SPX[n],q=spxPx(n,f,o),a,b,X,Y; p.blit(q,x-s.ox,y-s.oy); if(M)for(b=0;b<q.h;b++)for(a=0;a<q.w;a++){ X=x-s.ox+a;Y=y-s.oy+b; if(q.has(a,b)&&X>=0&&Y>=0&&X<p.w&&Y<p.h)M[Y*p.w+X]=5; } }
function natBed(p,x,y,w,s){ var h=9,i; p.fn(x,y,w,h,function(a,b,u,v){ if((u===0||u===w-1)&&(v===0||v===h-1))return null; var e=v===0||v===h-1||u===0||u===w-1; if(e)return RP.stoneW[((u+v)%5===0)?1:v===h-1?3:4]; return RP.soil[ph(a>>1,b,s)<0.3?2:1]; });
  for(i=0;i<Math.floor((w-4)/4);i++){ var k=[0,4,1,2,3,5][(i+s)%6],X=x+2+i*4; p.set(X,y+5,RP.leaf[3]);p.set(X+2,y+6,RP.leaf[3]);p.set(X+1,y+6,RP.leaf[2]);p.set(X+1,y+5,RP.leaf[4]); var c=NATF[k],Y=y+1+(i%2); p.set(X+1,Y,c[0]);p.set(X,Y+1,c[0]);p.set(X+2,Y+1,c[1]);p.set(X+1,Y+2,c[1]);p.set(X+1,Y+1,c[2]);p.set(X+1,Y+3,RP.leaf[2]); } }
function natVillageDeco(p,M){
  natBed(p,25*16+10,7*16+6,20,1); natBed(p,32*16+6,7*16+6,52,3); function vy2(y){ return y>=200&&y<=310?y+96:Math.round(y*1.48); }
  [[587,60,0],[600,72,1],[618,150,2],[606,205,1],[588,216,0],[612,340,2],[596,352,0],[622,420,1],[600,92,2],[541,240,1]].forEach(function(q){ natStamp(p,'lily',q[0]+272,vy2(q[1]),q[2],'',M); });
  [[583,46,1],[582,232,0],[584,330,2],[583,398,0],[535,238,2],[585,436,1],[584,300,2]].forEach(function(q){ natStamp(p,'rock',q[0]+272,vy2(q[1]),q[2],'',M); });
  natStamp(p,'pr_jetty',573+272,159+32,0,'',M); }
function natCopy(c,ox,oy){ /* visible part only */ var x=Math.max(ox,Math.floor(camX)),y=Math.max(oy,Math.floor(camY)),x2=Math.min(ox+c.width,Math.ceil(camX+VW)+1),y2=Math.min(oy+c.height,Math.ceil(camY+VH)+1); if(x2>x&&y2>y)ctx.drawImage(c,x-ox,y-oy,x2-x,y2-y,x,y,x2-x,y2-y); }
function drawGround(sc,t){ var g=natVillage(sc); natCopy(g.c,0,0); natCopy(g.rip[Math.floor(t*5)%8],g.rx,0); }

/* single tiles for scenes that still draw tile by tile (intro etc.) */
function natTile(b){ if(!NATG['t'+b])NATG['t'+b]=natLand(20,12,function(){return b;},{seed:30+b}).p.canvas(); return NATG['t'+b]; }
function drawGrass(x,y,px,py){ ctx.drawImage(natTile(0),((x%20)+20)%20*16,((y%12)+12)%12*16,16,16,px,py,16,16); }
function drawPath(x,y,px,py,gb){ ctx.drawImage(natTile(1),((x%20)+20)%20*16,((y%12)+12)%12*16,16,16,px,py,16,16); if(gb){ var o=(gb.n?'n':'')+(gb.s?'s':'')+(gb.w?'w':'')+(gb.e?'e':''); if(o)spr('gedge',px,py,(x+y*3)&3,o); } }
function drawStone(x,y,px,py){ ctx.drawImage(natTile(3),(2+((x%16)+16)%16)*16,(2+((y%8)+8)%8)*16,16,16,px,py,16,16); }
function drawWater(x,y,px,py,t){ ctx.drawImage(natTile(2),((x%20)+20)%20*16,((y%12)+12)%12*16,16,16,px,py,16,16); var k=(Math.floor(t*5)+x*3+y*5)&7,L=[2,4,6,7,7,5,3,0][k]; if(L)R(px+4,py+4+((x*7+y*3)&7),L,1,RP.water[4]); }

/* ---- trees ---- */
function natSway(x,y,t){ return Math.sin(t*0.9-x*0.35+y*0.2)+Math.sin(t*0.37+x*0.8)*0.6>0.75; }
function natPut(k,x,y,sw){ var o=k[2]; if(k[0]==='reeds'){ spr('reeds',x,y,sw?1:0); return; } if(sw&&k[0]!=='bush'&&k[0]!=='stump'&&k[0]!=='rock')o+='s'; spr(k[0],x,y,k[1],o); }
function drawTrees(dr,sc,t){ natVillage(sc);
  sc.trees.forEach(function(tr){ var px=tr.x*16,py=tr.y*16; if(px<camX-40||px>camX+VW+32||py<camY-24||py>camY+VH+48)return; if(tr.nk===undefined){ tr.nk=natPick(tr,sc); tr.nj=natJit(tr); } var k=tr.nk; if(!k)return;
    var x=px+8+tr.nj[0],y=py+14+tr.nj[1],s=SPX[k[0]];
    dr.push({y:y,f:function(){ /* a crown in front of the player turns glassy */ var hide=P.y<y-2&&P.y>y-s.oy+3&&Math.abs(P.x-x)<s.w/2+3&&s.h>28; if(hide)ctx.globalAlpha=0.55; natPut(k,x,y,natSway(tr.x,tr.y,t)); if(hide)ctx.globalAlpha=1; }}); }); }
/* a lone tree on a tile (intro and other scenes). k 0..1 picks the kind */
function drawTree(tx,ty,k){ var x=tx*16+8,y=ty*16+14,a=ph(Math.floor(tx),Math.floor(ty),321),f=Math.floor(a*4); shad(x+2,y-1,14,4); if(k<0.34)spr('oak',x,y,f); else if(k<0.5)spr('birch',x,y,f&1); else if(k<0.62)spr('apple',x,y,f&1); else if(k<0.85)spr('pine',x,y,f); else spr('oak',x,y,f,'l'); }

/* ---- ground tiles 16x16. Variants by frame ---- */
SPX.grass={w:16,h:16,n:8,draw:function(p,f){ var r=RP.grass; p.fn(0,0,16,16,function(x,y){ var g=ph((x+f*16)>>2,(y+f*7)>>1,3); return g<0.10?r[2]:r[3]; });
  /* short blades: v-shaped tufts */
  var n=[2,1,3,1,0,2,1,3][f]; for(var i=0;i<n;i++){ var x=2+Math.floor(ph(i,f,61)*11),y=3+Math.floor(ph(i,f,62)*10); p.set(x,y,r[4]);p.set(x,y+1,r[4]);p.set(x+1,y+2,r[1]);p.set(x+2,y+1,r[4]);p.set(x+2,y,r[5]);p.set(x+1,y+1,r[2]);p.set(x,y+2,r[2]);p.set(x+2,y+2,r[2]); }
  for(i=0;i<4;i++){ x=Math.floor(ph(i,f,71)*15);y=Math.floor(ph(i,f,72)*15); p.set(x,y,r[4]); p.set(x+1,y+1,r[2]); } }};
SPX.dirt={w:16,h:16,n:6,draw:function(p,f){ var r=RP.dirt; p.fn(0,0,16,16,function(x,y){ var g=ph((x+f*16)>>2,(y+f*5)>>1,8); return g<0.13?r[2]:g>0.9?r[4]:r[3]; });
  for(var i=0;i<3;i++){ var x=1+Math.floor(ph(i,f,81)*13),y=1+Math.floor(ph(i,f,82)*13); if(ph(i,f,83)<0.5){ p.set(x,y,r[4]);p.set(x+1,y,r[4]);p.set(x,y+1,r[2]);p.set(x+1,y+1,r[1]);p.set(x+2,y+1,r[2]); } else { p.set(x,y,r[1]);p.set(x+1,y,r[2]); } } }};
/* grass overhanging a dirt/stone tile. o = sides string of n,s,w,e,1(nw),2(ne),3(sw),4(se) */
SPX.gedge={w:16,h:16,n:4,draw:function(p,f,o){ var r=RP.grass; o=o||'';
  function dep(k,s){ return 2+Math.floor(ph(k>>1,f,s)*2.6)+((k&1)&&ph(k,f,s+9)<0.4?1:0); }
  for(var y=0;y<16;y++)for(var x=0;x<16;x++){ var q=0,low=0; 
    if(o.indexOf('n')>=0){ var d=dep(x,91); if(y<d)q=1; else if(y===d)low=1; }
    if(o.indexOf('s')>=0){ d=dep(x,92)-1; if(15-y<d)q=1; }
    if(o.indexOf('w')>=0){ d=dep(y,93)-1; if(x<d)q=1; else if(x===d)low=low||2; }
    if(o.indexOf('e')>=0){ d=dep(y,94)-1; if(15-x<d)q=1; }
    if(o.indexOf('1')>=0&&x+y<4)q=1; if(o.indexOf('2')>=0&&15-x+y<4)q=1; if(o.indexOf('3')>=0&&x+15-y<4)q=1; if(o.indexOf('4')>=0&&30-x-y<4)q=1;
    if(q){ var g=ph(x>>1,y>>1,95+f); p.set(x,y,g<0.18?r[2]:g>0.86?r[4]:r[3]); } }
  /* rim: dark green under the overhang, brown shade on dirt */
  for(x=0;x<16;x++)for(y=15;y>=0;y--)if(p.has(x,y)&&!(p.has(x,y+1))&&y<15){ p.set(x,y,r[1]); p.set(x,y+1,'#7a443066'); }
  for(y=0;y<16;y++)for(x=0;x<16;x++)if(p.has(x,y)&&p.d[(y*16+x)*4+3]===255){ var R1=x<15&&!p.has(x+1,y),L1=x>0&&!p.has(x-1,y),U1=y>0&&!p.has(x,y-1); if(R1||L1)p.set(x,y,r[2]); else if(U1)p.set(x,y,r[4]); } }};
/* paint the village while the title is on screen, so that the first step outside does not stutter */
if(typeof setTimeout==='function'&&typeof document!=='undefined'&&document)setTimeout(function(){ try{ natVillage(getScene('village')); }catch(e){} },400);
