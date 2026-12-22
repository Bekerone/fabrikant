/* ---------- the two mills, building lots, water wheels, smoke, and the hooks that put houses on the map ---------- */
/* round brick stack with bands; tapers upwards */
function pxStack(p,cx,y,w,h,r,bands){ for(var j=0;j<h;j++){ var hw=Math.round(w/2-1.5*(1-j/h)); for(var i=-hw;i<=hw;i++){ var u=(i+hw)/(hw*2),row=Math.floor(j/4),q=(i+60+(row%2)*3)%6,bs=u<0.16?4:u<0.42?3:u<0.72?3:u<0.88?2:1; if(j%4===3)bs=Math.max(0,bs-(u<0.8?2:1)); else if(q===5)bs=Math.max(1,bs-1); else if(ph(Math.floor((i+60)/6),row,5)>0.8)bs=Math.min(5,bs+1); p.set(cx+i,y+j,r[bs]); } p.set(cx-hw-1,y+j,INK); p.set(cx+hw+1,y+j,INK); }
  bands.forEach(function(b){ var hw=(w>>1)+(b[1]||1); p.rect(cx-hw-1,y+b[0]-1,hw*2+3,b[2]+2,INK); p.fn(cx-hw,y+b[0],hw*2+1,b[2],function(X,Y,u,v){ var k=u/(hw*2); return r[(k<0.2?5:k<0.6?4:k<0.85?3:1)-(v===b[2]-1?1:0)]; }); }); p.rect(cx-(w>>1)+2,y-1,w-4,2,INK); }
/* one tooth of a sawtooth roof, w wide, h high: glazed steep side, slated long side */
function pxTooth(p,x,y,w,h,lit,seed,r){ var g=lit?RP.glow:RP.glass,j,i; for(j=0;j<h;j++){ var t=j/(h-1),a=Math.round(6*(1-t)),b=Math.round(10+(w-10)*t); for(i=a;i<b;i++){ var c,gw=a+10; if(i<gw){ var k=i-a; c=k===0||k===9?HR.white[k?2:4]:(k===3||k===6)?RP.iron[2]:(j%6===5?RP.iron[2]:lit?g[(k+j)%7<2?5:j<6?3:4]:g[(k+j)%8<2?5:k<4?4:3]); if(j<2)c=RP.iron[1]; }
      else { var v=Math.floor((j-2)/4),q=(i+(v%2)*3)%6,m=(j+2)%4,bs=ph(Math.floor((i+(v%2)*3)/6),v,seed)<0.25?2:3; c=m===3?r[1]:q===5?r[1]:m===0?r[bs+1]:r[bs]; if(i>=b-2)c=r[1]; if(j<2)c=r[j?4:5]; }
      p.set(x+i,y+j,c); } p.set(x+a-1,y+j,INK); p.set(x+b,y+j,INK); if(j===0)p.rect(x+a-1,y-1,b-a+2,1,INK); } }
/* the player's mill: 8x5, door tile 4. o: lit, work */
SPX.h_mill={w:158,h:120,ox:14,oy:110,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=128,b=110,i,cx=x+72,r=RP.brick,s=RP.stoneW;
  pxStack(p,x+13,b-104,13,46,r,[[0,2,4],[10,1,2]]);
  p.rect(x-1,b-56,W+2,56,INK); p.bricks(x,b-56,W,50,r,41); pxFound(p,x,b-7,W,7,12);
  for(i=0;i<4;i++)pxTooth(p,x+i*32,b-79,32,24,lit,i,RP.roofS);
  /* dentil cornice */
  p.rect(x-4,b-56,W+8,6,INK); p.rect(x-3,b-55,W+6,2,s[5]); p.rect(x-3,b-53,W+6,2,s[3]); for(i=x;i<x+W;i+=4){ p.rect(i,b-50,2,2,r[4]); p.rect(i+2,b-50,2,2,r[0]); } p.dark(x,b-48,W,4,0.3);
  /* pilasters */
  [0,28,56,84,112,122].forEach(function(q){ p.bricks(x+q,b-50,6,43,r,q); p.rect(x+q,b-50,1,43,r[5]); p.rect(x+q+5,b-50,1,43,r[0]); p.rect(x+q+6,b-48,2,41,r[1]); p.rect(x+q-1,b-10,8,3,s[4]); p.rect(x+q-1,b-8,8,1,s[1]); });
  /* arched windows with stone heads */
  [9,37,93].forEach(function(q,n){ p.ell(x+q+8,b-33,10,10,function(X,Y){ return Y>b-33?null:(X-x-q-8+20)%5===0?r[1]:r[5]; }); pxSash(p,x+q,b-42,17,30,{lit:lit,ah:8,nx:3,ny:4,fr:HR.white}); p.rect(x+q+7,b-45,4,4,s[5]); p.rect(x+q+10,b-45,1,4,s[2]); });
  /* the gate */
  p.ell(cx,b-29,12,11,function(X,Y){ return Y>b-28?null:(X-cx+30)%5===0?s[2]:s[4]; }); p.rect(cx-12,b-28,25,28,s[4]); p.rect(cx+11,b-28,2,28,s[2]); for(i=b-24;i<b;i+=6)p.rect(cx-12,i,25,1,s[2]);
  p.ell(cx,b-28,10,9,function(X,Y){ return Y>b-28?null:INK; }); p.rect(cx-10,b-28,21,28,INK); p.ell(cx,b-28,9,8,function(X,Y,u,v){ if(Y>b-28)return null; var a=Math.abs(u); return X===cx||Math.abs(a-Math.abs(v)*0.9)<0.1?HR.white[3]:lit?RP.glow[4]:RP.glass[v<-0.5?2:3]; });
  p.planksV(cx-9,b-26,9,26,RP.roofG,3,3); p.planksV(cx+1,b-26,9,26,RP.roofG,3,5); [b-23,b-8].forEach(function(y){ p.rect(cx-9,y,19,2,RP.iron[1]); p.rect(cx-9,y,19,1,RP.iron[3]); }); p.rect(cx,b-26,1,26,INK); p.rect(cx-3,b-14,2,3,RP.brass[4]); p.rect(cx+2,b-14,2,3,RP.brass[3]); p.rect(cx-9,b-26,19,1,RP.roofG[0]);
  /* signboard with a spool, over the gate */
  p.rect(cx-23,b-55,47,15,INK); p.rect(cx-22,b-54,45,13,RP.brass[3]); p.rect(cx-22,b-54,45,1,RP.brass[5]); p.rect(cx-22,b-42,45,1,RP.brass[1]); p.rect(cx-20,b-52,41,9,RP.roofG[1]); p.rect(cx-20,b-52,41,1,RP.roofG[0]); pxIcon(p,'spool',cx-4,b-52); [-17,8].forEach(function(q){ p.rect(cx+q,b-50,9,1,RP.gold[4]); p.rect(cx+q,b-48,9,1,RP.gold[4]); p.rect(cx+q,b-46,9,1,RP.gold[3]); });
  pxLamp(p,cx+15,b-30,lit);
  pxStep(p,cx-12,b-2,25);
  /* wool bales, crate */
  [[93,0,13],[107,0,12],[100,10,12]].forEach(function(q,n){ var X=x+q[0],Y=b+1-q[1]; p.rect(X-1,Y-11,q[2]+2,12,INK); p.rect(X,Y-10,q[2],10,RP.wool[3]); p.rect(X,Y-10,q[2],2,RP.wool[5]); p.rect(X,Y-2,q[2],2,RP.wool[1]); p.rect(X+q[2]-2,Y-8,2,7,RP.wool[2]); p.rect(X+3,Y-10,1,10,RP.wood[3]); p.rect(X+q[2]-4,Y-10,1,10,RP.wood[2]); p.set(X+6,Y-6,RP.wool[2]); });
  p.outline(); pxTufts(p,x-2,x+56,b+1,3,0.35); pxTufts(p,x+122,x+130,b+1,4,0.5); pxCast(p,x,b,W,44,8); }};

/* Graves' mill, 7x4, gate at x = 56. o: stage 1..3 or own; plus lit */
SPX.h_graves={w:136,h:108,ox:10,oy:98,opts:['1','2','3','own','3lit','ownlit'],draw:function(p,f,o){ o=o||'1'; var own=o.indexOf('own')>=0,lit=o.indexOf('lit')>=0,st=own?3:+o.charAt(0),x=10,W=112,b=98,cx=x+56,i,r=own?RP.brickD:hMix(RP.brickD,RP.iron,0.34),s=hMix(RP.stone,RP.brickD,0.15),sl=HR.navy;
  if(st>=2)pxStack(p,x+7,b-75,5,30,r,[[0,1,3]]);
  pxStack(p,x+103,b-65,12,20,r,[[0,1,2]]); pxStack(p,x+103,b-78,5,14,r,[[0,1,3],[7,1,1]]);
  if(st>=3){ p.rect(cx-4,b-79,1,14,INK); p.rect(cx-3,b-79,1,12,RP.iron[3]); p.fn(cx-2,b-79,8,7,function(X,Y,u,v){ var y=v-Math.round(Math.sin(u*0.7)); if(y<0||y>5||(u>5&&Math.abs(y-3)<u-5))return null; return y===0?INK:y===5?INK:own?RP.roofG[u%6<3?4:3]:RP.red[u%6<3?3:2]; }); }
  p.rect(x-1,b-46,W+2,46,INK); p.bricks(x,b-46,W,42,r,61); p.stones(x,b-6,W,6,s,6,3); p.rect(x,b-6,W,1,s[4]);
  /* two long roofs with a dark clerestory */
  [[x-4,46],[x+70,46]].forEach(function(q,n){ p.rect(q[0]+6,b-64,q[1]-12,7,INK); for(i=q[0]+8;i<q[0]+q[1]-8;i+=5){ p.rect(i,b-63,4,4,lit?RP.glow[3]:own?RP.glass[3]:RP.glass[1]); p.set(i,b-63,lit?RP.glow[5]:RP.glass[own?5:3]); } p.rect(q[0]+4,b-66,q[1]-8,3,INK); p.rect(q[0]+5,b-65,q[1]-10,1,sl[4]); 
    pxRoofS(p,q[0],b-59,q[1],15,sl,{L:function(t){ return 5*(1-t); },seed:6+n,sw:5,sh:4,trim:RP.iron}); });
  p.dark(x,b-43,W,5,0.36);
  /* stepped gable in the middle */
  [[24,-46],[18,-53],[12,-59],[6,-63]].forEach(function(q){ p.rect(cx-q[0]-2,b+q[1]-4,q[0]*2+5,5,INK); p.rect(cx-q[0]-1,b+q[1]-1,q[0]*2+3,30,INK); p.bricks(cx-q[0],b+q[1],q[0]*2+1,30,r,q[0]); }); 
  [[24,-46],[18,-53],[12,-59],[6,-63]].forEach(function(q){ p.rect(cx-q[0]-1,b+q[1]-3,q[0]*2+3,2,s[4]); p.rect(cx-q[0]-1,b+q[1]-3,q[0]*2+3,1,s[5]); p.rect(cx-q[0]-1,b+q[1]-1,q[0]*2+3,1,s[1]); });
  [[16,-50],[10,-57],[4,-63]].forEach(function(q){ p.bricks(cx-q[0],b+q[1],q[0]*2+1,5,r,q[0]); }); p.bricks(cx-24,b-46,49,40,r,8); p.rect(cx-25,b-47,1,44,INK); p.rect(cx+25,b-47,1,44,INK); p.rect(cx+22,b-46,3,40,r[1]); p.rect(cx-24,b-46,1,40,r[4]);
  p.bricks(cx-16,b-50,33,5,r,4); p.rect(cx-24,b-6,49,6,s[2]); p.rect(cx-24,b-6,49,1,s[4]);
  /* narrow barred windows */
  [5,17,83,95].forEach(function(q){ pxSash(p,x+q,b-37,10,24,{lit:lit,ah:5,nx:own?2:3,ny:own?3:4,fr:own?HR.white:RP.iron,dead:0,cur:null}); if(!own&&!lit)p.dark(x+q+1,b-36,8,22,0.3); });
  p.ell(cx,b-53,6,6,INK); p.ell(cx,b-53,5,5,s[3]); p.ell(cx,b-53,4,4,lit?RP.glow[3]:RP.glass[own?3:1]); p.rect(cx,b-57,1,9,INK); p.rect(cx-4,b-53,9,1,INK); if(!own)p.set(cx-2,b-55,RP.glass[4]);
  /* signboard */
  p.rect(cx-20,b-46,41,13,INK); p.rect(cx-19,b-45,39,11,own?RP.brass[3]:RP.iron[2]); p.rect(cx-19,b-45,39,1,own?RP.brass[5]:RP.iron[4]); p.rect(cx-18,b-44,37,9,own?RP.roofG[2]:'#241a30'); if(own){ pxIcon(p,'spool',cx-4,b-44); [-16,7].forEach(function(q){ p.rect(cx+q,b-42,9,1,RP.gold[4]); p.rect(cx+q,b-40,9,1,RP.gold[4]); p.rect(cx+q,b-38,9,1,RP.gold[3]); }); } else { pxIcon(p,'spool',cx-4,b-44); p.dark(cx-4,b-44,9,9,0.25); [-16,7].forEach(function(q){ p.rect(cx+q,b-42,9,1,RP.brass[3]); p.rect(cx+q,b-40,9,1,RP.brass[2]); p.rect(cx+q,b-38,9,1,RP.brass[2]); }); }
  /* gate with iron straps, spiked fence, lanterns */
  p.rect(cx-12,b-31,25,31,INK); p.rect(cx-11,b-30,23,30,s[3]); p.rect(cx-11,b-30,23,1,s[5]); p.rect(cx+10,b-30,2,30,s[1]); p.rect(cx-9,b-28,19,28,INK); var d=own?RP.roofG:hMix(RP.woodG,RP.brickD,0.35); p.planksV(cx-8,b-27,8,27,d,3,2); p.planksV(cx+1,b-27,8,27,d,3,7); [b-23,b-15,b-6].forEach(function(y){ p.rect(cx-8,y,17,2,RP.iron[1]); p.rect(cx-8,y,17,1,RP.iron[own?4:2]); }); p.rect(cx,b-27,1,27,INK); p.set(cx-2,b-12,RP.brass[4]); p.set(cx+2,b-12,RP.brass[4]);
  pxLamp(p,cx-20,b-28,lit); pxLamp(p,cx+16,b-28,lit); pxStep(p,cx-11,b-2,23);
  if(!own)[[0,29],[83,29]].forEach(function(q){ p.rect(x+q[0],b-8,q[1],1,RP.iron[3]); p.rect(x+q[0],b-3,q[1],1,RP.iron[2]); for(i=1;i<q[1];i+=4){ p.rect(x+q[0]+i,b-11,1,12,RP.iron[1]); p.set(x+q[0]+i,b-12,RP.iron[5]); } });
  else [5,17,83,95].forEach(function(q){ p.rect(x+q-2,b-12,14,5,INK); p.rect(x+q-1,b-11,12,3,RP.woodR[3]); p.rect(x+q-1,b-11,12,1,RP.woodR[5]); for(i=0;i<12;i++){ p.set(x+q-1+i,b-12,RP.leaf[i%3?3:4]); if(i%3===1)p.set(x+q-1+i,b-13,RP.gold[5]); if(i%3===2)p.set(x+q-1+i,b-13,RP.red[4]); } });
  /* coal heap by the big stack */
  if(!own)for(i=0;i<18;i++){ var h=Math.round(8*Math.sin((i+1)/19*3.14)+ph(i>>1,2,3)*2); for(var j=0;j<h;j++)p.set(x+92+i,b+2-j,RP.iron[ph(i>>1,j>>1,8)<0.25?3:ph(i,j>>1,8)<0.6?1:0]); p.set(x+92+i,b+2-h,j?RP.iron[4]:INK); }
  p.outline(); pxTufts(p,x+36,x+44,b+1,3,0.4); pxCast(p,x,b,W,40,8); }};

/* empty lot: rail fence and a FOR SALE board; and the building site */
SPX.h_lot={w:136,h:98,ox:4,oy:92,opts:['','site'],draw:function(p,f,o){ var cx,x=4,b=92,W=128,i,j,r=RP.wood,t=b-80;
  function post(X,Y,h){ p.rect(X-1,Y,5,h,INK); p.rect(X,Y,3,h,r[3]); p.rect(X,Y,1,h,r[5]); p.rect(X+2,Y,1,h,r[1]); p.rect(X,Y,3,1,r[5]); }
  function rail(X,Y,w){ p.rect(X,Y,w,1,r[5]); p.rect(X,Y+1,w,1,r[3]); for(var k=X+5;k<X+w;k+=11)p.set(k,Y+1,r[2]); }
  function side(X){ p.rect(X-1,t+6,4,70,INK); p.rect(X,t+6,1,70,r[4]); p.rect(X+1,t+6,1,70,r[2]); for(j=t;j<b-4;j+=16)post(X-1,j,11); }
  if(o==='site'){
    p.fn(x+4,t+8,120,66,function(X,Y,u,v){ var e=Math.min(u,119-u,v*1.4,(65-v)*1.4); if(e<ph(X>>2,Y>>2,3)*7)return null; var g=ph(X>>2,Y>>1,8),d=RP.dirt; return g<0.16?d[1]:g>0.88?d[3]:d[2]; });
    /* trench with the first courses of the foundation */
    p.rect(x+14,t+16,100,50,INK); p.rect(x+15,t+17,98,48,RP.soil[1]); p.rect(x+15,t+17,98,3,RP.soil[0]); p.stones(x+17,t+19,94,9,RP.stoneW,6,3); p.stones(x+17,t+24,8,38,RP.stoneW,6,4); p.stones(x+103,t+24,8,38,RP.stoneW,6,5); p.stones(x+17,t+55,38,9,RP.stoneW,6,6); p.stones(x+77,t+55,34,9,RP.stoneW,6,7);
    p.rect(x+25,t+28,78,27,RP.dirt[2]); p.rect(x+25,t+28,78,3,RP.dirt[0]); p.fn(x+25,t+31,78,24,function(X,Y){ return ph(X>>2,Y>>1,18)<0.16?RP.dirt[1]:null; }); p.bricks(x+17,t+15,42,7,RP.brick,5); p.rect(x+17,t+14,42,1,INK); p.rect(x+17,t+15,42,1,RP.brick[5]);
    [[4,4],[122,4],[4,68],[122,68]].forEach(function(q){ post(x+q[0],t+q[1],9); }); for(i=0;i<116;i++){ var y=t+6; p.set(x+7+i,y,HR.white[4]); p.set(x+7+i,y+64,HR.white[4]); }
    p.rect(x+56,t+55,20,18,RP.dirt[3]); p.rect(x+56,t+55,1,10,RP.soil[0]); p.rect(x+75,t+55,1,10,RP.dirt[4]); [[60,59],[69,63],[63,69]].forEach(function(q){ p.rect(x+q[0],t+q[1],3,1,RP.dirt[1]); });
    /* bricks, timber, barrow, spade */
    for(j=0;j<3;j++)for(i=0;i<4-j;i++){ var X=x+84+i*7+j*3,Y=t+47-j*5; p.rect(X-1,Y-1,9,7,INK); p.rect(X,Y,7,2,RP.brick[5]); p.rect(X,Y+2,7,3,RP.brick[3]); }
    for(j=0;j<4;j++){ X=x+32+(j%2)*2; Y=t+48-j*4; p.rect(X-1,Y-1,34,6,INK); p.rect(X,Y,32,2,RP.woodP[j%2?5:4]); p.rect(X,Y+2,32,2,RP.woodP[2]); p.rect(X+29,Y+2,3,2,RP.woodP[1]); }
    p.art(x+57,t+57,['........kk..........','.......kssk.........','.....kksssskk.......','bbbbkdssdsssddkbbbbb','...kwwwwwwwwwwk.....','....kwbbbbbbwk......','.....kkkkkkkk.kkk...','....bb.......kiiik..','...bb........kidik..','..bb.........kiiik..','..............kkk...'],{k:INK,s:RP.dirt[4],d:RP.dirt[2],b:RP.wood[4],w:RP.woodR[4],i:RP.iron[3]});
    p.rect(x+110,t+44,2,16,INK+''); p.rect(x+110,t+44,1,16,RP.wood[5]); p.rect(x+108,t+43,5,2,RP.wood[3]); p.rect(x+108,t+59,5,6,INK); p.rect(x+109,t+59,3,5,RP.iron[4]);
  } else {
    rail(x,t+3,W); rail(x,t+7,W); for(i=0;i<=W;i+=16)post(x+Math.min(i,W-3),t,12); side(x); side(x+W-2);
    cx=x+64; post(cx-13,t+26,30); post(cx+11,t+26,30); p.rect(cx-20,t+24,41,22,INK); p.planksH(cx-19,t+25,39,20,RP.woodP,5,3); p.rect(cx-19,t+25,39,1,RP.woodP[5]); p.rect(cx-19,t+44,39,1,RP.woodP[1]);
    /* picture: a little mill and a coin */ p.art(cx-15,t+29,['...kk.........','...kk.........','...kk.k..k..k.','...kk.kk.kk.kk','.rrrrrrrrrrrrr','.rwrrwrrkkrrwr','.rrrrrrrkkrrrr'].map(function(q){ return q; }),{k:INK,r:RP.red[2],w:RP.gold[4]}); pxIcon(p,'coin',cx+4,t+29); p.rect(cx-14,t+40,29,1,RP.wood[1]);
    rail(x,b-7,W); rail(x,b-3,W); for(i=0;i<=W;i+=16)post(x+Math.min(i,W-3),b-10,12); }
  if(o!=='site'){ p.outline(); pxTufts(p,x+8,x+W-8,t+22,3,0.14); pxTufts(p,x+8,x+W-8,t+36,4,0.1); pxTufts(p,x+8,x+W-8,t+64,5,0.16); pxTufts(p,cx-16,cx+18,t+57,6,0.8); for(i=x;i<x+W;i++)if(!p.has(i,b+3))p.set(i,b+3,'#26143440'); } }};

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
SPX.h_pier={w:12,h:16,ox:3,oy:8,draw:function(p){ p.stones(1,4,9,11,RP.stoneW,5,3); p.rect(1,4,9,1,RP.stoneW[5]); p.rect(3,1,6,4,RP.wood[3]); p.rect(3,1,6,1,RP.wood[5]); p.ell(6,7,2,2,RP.iron[1]); p.set(5,6,RP.iron[4]); p.outline(); }};
/* smoke puffs: 6 ages, options: '' light, 'd' coal */
SPX.h_puff={w:16,h:16,ox:8,oy:8,n:6,opts:['','d'],draw:function(p,f,o){ var R0=[2,3,4,5,6,6][f],A=['d8','bb','90','68','44','24'][f],c=o==='d'?['#5c5468','#7d7486','#a39aa4']:['#b9b2c4','#ddd8dc','#fbf6ee'],b=[[8,8,R0*0.85+0.2],[8-R0*0.5,8.2+R0*0.15,R0*0.62+0.3],[8+R0*0.55,7.6+R0*0.1,R0*0.6+0.3],[8+R0*0.15,8-R0*0.42,R0*0.66]],x,y,k;
  for(y=0;y<16;y++)for(x=0;x<16;x++){ var q=-1,l=0; for(k=0;k<4;k++){ var u=(x-b[k][0])/b[k][2],v=(y-b[k][1])/b[k][2],d=u*u+v*v; if(d<=1){ q=k; l=Math.max(l,-(u*0.5+v)+0.2*(1-d)); } } if(q<0)continue; if(f>3&&ph(x>>1,y>>1,f)<(f-3)*0.2)continue; p.set(x,y,(l>0.55?c[2]:l>0.05?c[1]:c[0])+A); } }};
function smoke(x,y,t,o){ var n=6; for(var i=0;i<n;i++){ var u=(t*0.17+i/n)%1,k=Math.floor(t*0.17+i/n),w=ph(k,i,3); spr('h_puff',x+u*u*13+Math.sin(u*7+i*2+w*3)*2,y-1-u*30-w*2,Math.min(5,Math.floor(u*6.2)),o||''); } }

/* ---- universal house (intro and anything else): size and colours come from the caller ---- */
var HRK=['roofR','roofB','roofG','roofP','roofY','roofT','roofS','roofW'],HWK=['plast','stoneW','wool','woodP'];
function hNear(c,ks,at){ if(!c)return ks[0]; var p=pc(c),b=ks[0],m=1e9; ks.forEach(function(k){ var q=pc(RP[k][at]),d=Math.abs(p[0]-q[0])+Math.abs(p[1]-q[1])+Math.abs(p[2]-q[2]); if(d<m){m=d;b=k;} }); return b; }
SPX.h_any={w:function(o){ return +o.split(',')[0]*16+28; },h:function(o){ return +o.split(',')[1]*16+36; },ox:12,oy:0,opts:['5,4,2,roofR,plast,1,,'],draw:function(p,f,o){ var a=o.split(','),bw=+a[0],bh=+a[1],dr=+a[2],r=RP[a[3]],w=RP[a[4]],ch=a[5]==='1',lit=a[6]==='1',ic=a[7],x=12,W=bw*16,b=bh*16+28,wh=Math.round(bh*16*0.55),rh=bh*16-wh+4,i,dx=x+dr*16+8;
  p.rect(x-1,b-wh,W+2,wh,INK); if(a[4]==='woodP')p.planksH(x,b-wh,W,wh-6,w,4,3); else p.plaster(x,b-wh,W,wh-6,w,bw); pxFound(p,x,b-7,W,7,bh); p.dark(x,b-wh,W,6,0.36);
  pxBeamH(p,x,b-10,W); pxBeamV(p,x,b-wh+3,wh-10); pxBeamV(p,x+W-3,b-wh+3,wh-10);
  for(i=0;i<bw;i++){ var X=x+i*16+2; if(Math.abs(i-dr)<1||(bw>5&&i%2===dr%2))continue; pxWin(p,X,b-Math.round(wh*0.72),{lit:lit,w:12,h:13,box:i%2?RP.red:RP.gold}); }
  for(i=1;i<bw;i++)if(i!==dr&&i!==dr+1)pxBeamV(p,x+i*16-2,b-wh+3,wh-10); pxBeamV(p,dx-14,b-wh+3,wh-10); pxBeamV(p,dx+11,b-wh+3,wh-10);
  pxRoof(p,x-6,b-wh-rh,W+12,rh,r,bw+bh,7); if(ch)pxChim(p,x+W-20,b-wh-rh-10,10,24);
  if(bw>4){ pxGable(p,dx,b-wh-rh+8,15,rh-10,r,function(I,J){ return ph(I>>1,J>>1,9)<0.08?w[2]:w[3]; },1); pxWin(p,dx-4,b-wh-16,{lit:lit,w:9,h:10}); }
  pxDoor(p,dx-9,b-31,18,31,RP.woodR,{pane:1,lit:lit}); pxStep(p,dx-11,b-2,22); if(ic)pxShop(p,dx+11,b-33,ic);
  p.outline(); pxTufts(p,x,dx-12,b+1,3,0.4); pxTufts(p,dx+13,x+W,b+1,5,0.4); pxCast(p,x,b,W,34); }};
function drawHouse(bx,by,bw,bh,o,t){ o=o||{}; var k=[bw,bh,o.door||0,hNear(o.roof&&o.roof[0],HRK,2),hNear(o.wall,HWK,3),o.chim?1:0,o.lit?1:0,o.icon||''].join(','); spr('h_any',bx*T,by*T-28,0,k); if(o.chim)smoke(bx*T+bw*T-15,(by+bh)*T-Math.round(bh*16*0.55)-(bh*16-Math.round(bh*16*0.55)+4)-11,t); }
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
function drawCafe(bx,by,t){ hPut('h_cafe',bx,by,5,hEve('CFin',3)?'lit':'',[66,-103],t,40); }
function drawClub(bx,by,t){ hPut('h_club',bx,by,4,casOpen()?'lit':'',casOpen()?[39,-78]:null,t,40); if(casOpen())hPool(bx*T-4,(by+4)*T+1,9,5); }
function drawFactoryBld(bx,by,bw,bh,door,t){ var l=curHour(); hPut('h_mill',bx,by,5,l>=18.5&&l<23.5?'lit':'',[13,-105],t,72); }
function drawRiverWheels(t){
  var n=0, cw=function(c){ if(c.type==='wheel'&&c.v!=='steam')n++; }; if(S.inG)withOther(function(){ forCells(cw); }); else forCells(cw); n=Math.min(3,n);
  var PS=[[33*T+10,16*T+3],[33*T+10,17*T+15],[35*T+6,17*T+1]];
  for(var i=n-1;i>=0;i--){ var cx=PS[i][0], cy=PS[i][1],x0=32*T+4; R(x0,cy-2,cx-x0,5,INK); R(x0,cy-1,cx-x0,1,RP.iron[4]); R(x0,cy,cx-x0,1,RP.iron[3]); R(x0,cy+1,cx-x0,1,RP.iron[1]); for(var q=0;q<cx-x0;q+=8)R(x0+(q+Math.floor(t*6))%(cx-x0),cy-1,2,1,RP.iron[5]); spr('h_pier',32*T,cy); drawWaterWheel(cx,cy,t*1.1+i*0.35); }
}
function drawBuildings(dr,t){
  dr.push({y:8*T,f:function(){ if(ANIM){ drawHouseAnim(t); return; } drawRuin(3,3,6,5); if(S.rep.roof)smoke(3*T+83,8*T-101,t); }});
  if(!S.rep.fence&&!ANIM){ dr.push({y:8*T+14,f:function(){ spr('h_fence',2*T-2,8*T+14,0); }}); dr.push({y:8*T+17,f:function(){ spr('h_fence',6*T+10,8*T+17,1); }}); }
  dr.push({y:8*T,f:function(){ drawShop(10,3,t); }});
  dr.push({y:19*T,f:function(){ drawCafe(4,14,t); }});
  dr.push({y:23*T,f:function(){ drawClub(2,19,t); }});
  dr.push({y:8*T,f:function(){ hPut('h_office',27,3,5,hEve('OF',2)?'lit':'',[16,-107],t,56); }});
  if(S.hall)dr.push({y:19*T,f:function(){ drawFactoryBld(24,14,8,5,4,t); drawRiverWheels(t); }});
  else dr.push({y:S.land>=1?19*T-8:19*T,f:function(){ spr('h_lot',24*T,19*T,0,S.land>=1?'site':''); }});
  drawNewBuildings(dr,t);
}
function drawNewBuildings(dr,t){
  [['H1',11,13,'h_h1',[10,-77]],['H2',16,13,'h_h2',[7,-77]],['H3',11,19,'h_h3',null],['H4',16,19,'h_h4',[49,-78]],['SC',3,24,'h_school',null],['DR',11,24,'h_doctor',null],['MT',24,24,'h_butcher',[54,-79]],['WK',32,19,'h_wheel',null]].forEach(function(h,i){
    dr.push({y:(h[2]+4)*T,f:function(){ hPut(h[3],h[1],h[2],4,hEve(h[0],i)?'lit':'',null,t,24); }});
    /* smoke is sorted before the lane behind the house, so it never veils people walking there */
    if(h[4])dr.push({y:(h[2]-(h[2]===24?1:2))*T+0.5,f:function(){ smoke(h[1]*T+h[4][0],(h[2]+4)*T+h[4][1],t+i*1.7); }}); });
  drawRivalFactory(dr,t);
}
function drawRivalFactory(dr,t){
  dr.push({y:28*T,f:function(){ var own=S.riv.bought,st=rivalStage(),l=curHour(),lit=homeLit('RFin')||(l>=18.5&&l<23.5),y=28*T; spr('h_graves',15*T,y,0,(own?'own':st)+(lit?'lit':'')); if(lit)hPool(15*T+56,y+3,14,9); }});
  dr.push({y:23*T+0.5,f:function(){ var own=S.riv.bought,y=28*T; smoke(15*T+103,y-79,t+2,own?'':'d'); if(own||rivalStage()>=2)smoke(15*T+7,y-76,t,own?'':'d'); }});
}
/* ---- the repair scene: scaffolding goes up, the new house appears board by board from the ground, the ruin leaves from the top ---- */
function drawHouseAnim(t){
  var p=animProg(),s=SPX.h_home,x=(3+VL.home[0])*T,y=(8+VL.home[1])*T,X=x-s.ox,Y=y-s.oy,h=s.h,cut=Math.round(h*(1-p)),A=ANIM.t,i,k;
  var a=spx('h_home',0,'RWF'),b=spx('h_home',0,'');
  if(cut>0)ctx.drawImage(a,0,0,s.w,cut,X,Y,s.w,cut);
  if(cut<h){ for(i=0;i<s.w;i+=8){ var c=Math.max(0,Math.min(h,cut+(p>0&&p<1?Math.round(ph(i,1,5)*8-4):0))); if(c<cut)ctx.drawImage(b,i,c,8,h-c,X+i,Y+c,8,h-c); else { if(c>cut)ctx.drawImage(a,i,cut,8,c-cut,X+i,Y+cut,8,c-cut); ctx.drawImage(b,i,c,8,h-c,X+i,Y+c,8,h-c); } } }
  if(p>=1)smoke(x+83,y-101,t);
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
