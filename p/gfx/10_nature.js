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
SPX.oak={w:40,h:52,ox:20,oy:49,n:3,draw:function(p,f,o){ var r=o==='o'?RP.leafO:RP.leaf,s=f*13+3;
  pxTrunk(p,20,30,48,7,RP.bark); p.set(13,49,RP.bark[1]); p.set(27,49,RP.bark[1]);
  pxCrown(p,f===1?[[20,30,12,7],[10,25,8,8],[30,24,8,8],[20,22,13,11],[13,15,9,8],[27,14,9,8],[20,9,9,7]]:f===2?[[20,31,13,6],[11,26,9,7],[30,27,8,7],[21,21,12,10],[12,17,8,8],[28,16,9,9],[19,10,10,7]]:[[20,30,13,7],[9,24,8,8],[31,25,8,8],[20,22,12,10],[12,14,9,8],[28,15,9,8],[21,9,9,7]],r,s);
  p.outline(null,true); }};
SPX.pine={w:32,h:56,ox:16,oy:53,n:2,draw:function(p,f){ var r=RP.leafD; pxTrunk(p,16,44,52,5,RP.bark);
  var T0=[[41,14],[33,12],[25,10],[17,7.5],[10,5]]; if(f)T0=[[42,13],[35,12.5],[28,10],[20,8.5],[12,5.5]];
  T0.forEach(function(q,k){ var y1=q[0]+6,h=14,W=q[1]; for(var y=y1-h;y<=y1;y++){ var t=(y-(y1-h))/h,hw=W*Math.pow(t,0.85); for(var x=Math.floor(16-hw);x<=Math.ceil(16+hw);x++){ var u=(x-16)/(hw+0.6); if(Math.abs(u)>1)continue; var edge=(y===y1||y===y1-1)&&((x+k)%4===(y===y1?1:3)); if(y>=y1-1&&(x+k)%4<(y===y1?2:1))continue; var l=-u*0.55-(t-0.35)*1.1+(ph(x>>1,y,k+f*9)-0.5)*0.9; var i=l>0.7?5:l>0.34?4:l>-0.05?3:l>-0.55?2:1; p.set(x,y,r[i]); } } });
  p.outline(null,true); }};
SPX.bush={w:26,h:22,ox:13,oy:19,n:2,opts:['','b'],draw:function(p,f,o){ pxCrown(p,[[13,14,10,5],[8,11,6,6],[18,11,6,6],[13,9,7,6]],f?RP.leafD:RP.leaf,40+f*5); if(o==='b'){ [[7,9],[12,6],[18,9],[10,13],[16,13],[21,12]].forEach(function(q){ p.set(q[0],q[1],RP.red[4]);p.set(q[0]+1,q[1],RP.red[3]);p.set(q[0],q[1]+1,RP.red[3]);p.set(q[0]+1,q[1]+1,RP.red[1]); }); } p.outline(null,true); }};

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
