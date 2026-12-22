/* ---------- the village, calm version: one idea per house, everything else is quiet. Anchor = bottom-left of the footprint ---------- */
/* builder's shop, 4x5, door 1: the gambrel roof */
SPX.h_shop={w:104,h:112,ox:26,oy:104,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=26,W=64,b=104,cx=x+32,g=function(d){ return d<18?d*0.5:9+(d-18)*1.85; };
  hsGW(p,cx,b-84,31,31,g,b,HR.honey,{kind:'plank'}); hsBase(p,x+1,b,63,4);
  hsChev(p,cx,b-94,37,37,g,20,RP.roofW,{seed:3});
  hsSign(p,cx-10,b-66,21,'',RP.woodR); p.art(cx-6,b-62,['.iiiiiiiii...','iiiiiiiiiiii.','sssssssssssii','sssssssss..ss','....www......','....www......','....wwd......','....wwd......','....wwd......','....wwd......','....wwd......','....ddd......'],{i:RP.iron[3],s:RP.iron[2],w:RP.wood[4],d:RP.wood[3]});
  hsDoor(p,x+16,b-30,16,30,RP.roofT,{lit:lit}); hsWin(p,x+41,b-30,16,16,{lit:lit,fr:RP.woodP}); hsStep(p,x+13,b,22);
  /* stack of boards beside the shop (tile 9,7) */
  hsAdd(p,function(t){ [[0,0],[2,5],[0,10]].forEach(function(q,n){ var X=x-18+q[0],Y=b-4-q[1]; t.rect(X,Y,16,2,HR.honey[5]); t.rect(X,Y+2,16,3,HR.honey[n%2?3:2]); t.rect(X,Y+4,16,1,HR.honey[1]); }); });
  hsOut(p); hsGrass(p,x+36,x+62,b,5); pxCast(p,x,b,W,40); }};

/* cafe, 5x5, door 2: broad blue roof with a cup on it, striped awnings */
SPX.h_cafe={w:112,h:114,ox:14,oy:106,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=80,b=106,cx=x+40;
  hsWall(p,x,b-44,W,44,HR.cream,{kind:'brick',seed:4}); hsBase(p,x,b,W,7,RP.roofB); hsShade(p,x,b-40,W,3); hsChim(p,x+60,b-101,11,16);
  hsRoof(p,x-8,b-92,W+16,52,RP.roofB,{L:function(t){ return 16-13*Math.pow(t,0.6)-(t>0.85?(t-0.85)*20:0); },seed:4});
  hsDisc(p,cx,b-66,14,HR.white,RP.roofB[1],function(t){ var y=b-67; t.rect(cx-6,y,12,3,'#fffaf0'); t.rect(cx-5,y+3,10,2,'#f1e9da'); t.rect(cx-4,y+5,8,1,'#d3c9c4'); t.rect(cx-8,y+7,16,1,'#fffaf0'); t.rect(cx+6,y+1,2,1,'#fffaf0'); t.rect(cx+7,y+2,1,2,'#fffaf0'); t.rect(cx-6,y,12,1,RP.wood[3]); [-3,1].forEach(function(q){ t.rect(cx+q,y-3,1,2,'#fffaf0'); t.rect(cx+q+1,y-6,1,3,'#fffaf0'); }); });
  hsWin(p,x+6,b-31,20,19,{lit:lit}); hsWin(p,x+54,b-31,20,19,{lit:lit}); hsAwn(p,x+4,b-37,25,7,RP.red,HR.white); hsAwn(p,x+51,b-37,25,7,RP.red,HR.white);
  hsDoor(p,x+32,b-30,16,30,RP.roofB,{lit:lit}); hsStep(p,x+29,b,22);
  hsAdd(p,function(t){ var tx=x+66,ty=b-8; t.rect(tx,ty,2,10,RP.wood[2]); t.rect(tx-3,ty+9,8,2,RP.wood[2]); t.ell(tx+1,ty,9,3,HR.white[4]); t.ell(tx+1,ty+2,9,2,HR.white[2]); t.ell(tx+1,ty,9,2.4,HR.white[5]); t.rect(tx-3,ty-3,4,3,RP.red[4]); t.rect(tx+3,ty-2,4,3,RP.cloth[3]); });
  hsOut(p); hsGrass(p,x,x+26,b,3); pxCast(p,x,b,W,42); }};

/* counting office, 7x5, door 3: white portico with a gold coin */
SPX.h_office={w:142,h:118,ox:14,oy:110,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=112,b=110,cx=x+56,i,w=HR.white,s=HR.stone;
  hsWall(p,x,b-60,W,60,s,{kind:'stone',seed:6}); hsBase(p,x,b,W,6,RP.stone); hsShade(p,x,b-57,W,4);
  hsChim(p,x+11,b-106,11,24);
  hsRoof(p,x-6,b-96,W+12,40,RP.roofS,{L:function(t){ return 20*(1-t); },seed:9});
  [x+8,x+86].forEach(function(q){ hsWin(p,q,b-44,18,28,{lit:lit,ah:8,fr:HR.stone}); });
  hsWall(p,cx-20,b-58,41,58,hMix(s,s.map(function(c){ return s[1]; }),0.22),{kind:'stone',seed:3}); p.dark(cx-20,b-58,41,6,0.22);
  hsDoor(p,cx-9,b-32,18,32,RP.roofG,{lit:lit});
  [cx-25,cx+18].forEach(function(q){ p.rect(q,b-58,8,58,w[4]); p.rect(q,b-58,2,58,w[5]); p.rect(q+6,b-58,2,58,w[2]); p.rect(q+3,b-54,1,50,hM(w[4],w[2],0.6)); p.rect(q+5,b-54,1,50,hM(w[4],w[2],0.75)); p.rect(q,b-54,1,50,hM(w[5],w[2],0.35)); p.rect(q-1,b-58,10,3,w[4]); p.rect(q-1,b-55,10,1,w[2]); p.rect(q-1,b-4,10,4,w[3]); });
  p.rect(cx-28,b-65,57,7,w[4]); p.rect(cx-28,b-65,57,1,w[5]); p.rect(cx-28,b-59,57,1,w[2]); [-15,0,14].forEach(function(q){ p.rect(cx+q,b-64,1,5,hM(w[4],w[2],0.6)); });
  for(i=0;i<27;i++){ var hw=Math.round(30*(i+1)/27); p.rect(cx-hw,b-92+i,hw*2+1,1,w[3]); p.rect(cx-hw,b-92+i,4,1,w[5]); p.rect(cx+hw-3,b-92+i,4,1,w[2]); } [[-14,-78,29],[-21,-72,43]].forEach(function(q){ p.rect(cx+q[0],b+q[1],q[2],1,hM(w[3],w[2],0.55)); }); [[-12,-77,5],[13,-77,5],[-18,-71,5],[-4,-71,5],[9,-71,5],[19,-71,5]].forEach(function(q){ p.rect(cx+q[0],b+q[1],1,q[2],hM(w[3],w[2],0.55)); }); p.rect(cx-30,b-66,61,1,w[2]);
  hsDisc(p,cx,b-76,8,RP.gold,RP.gold[4],function(t){ pxIcon(t,'coin',cx-4,b-80); });
  p.rect(cx-28,b-3,57,2,RP.stone[5]); p.rect(cx-28,b-1,57,1,RP.stone[3]); p.rect(cx-28,b,57,2,RP.stone[4]); p.rect(cx-28,b+2,57,1,RP.stone[2]);
  hsOut(p); hsGrass(p,x,x+26,b,3); hsGrass(p,x+88,x+110,b,8); pxCast(p,x,b,W,46); }};

/* H1, the Banks family: terracotta gable with a timber cross */
SPX.h_h1={w:96,h:98,ox:14,oy:90,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=64,b=90,cx=x+32,t=RP.wood,g=function(d){ return d*1.02; };
  hsChim(p,x+5,b-76,10,26);
  hsGW(p,cx,b-74,31,31,g,b,HR.cream,{seed:8}); hsBase(p,x+1,b,63,4);
  [1,34,59].forEach(function(q){ hsBeam(p,x+q,b-36,4,30); }); hsBeam(p,cx-2,b-74,4,18); hsBrace(p,x+21,b-52,x+13,b-39); hsBrace(p,x+40,b-52,x+48,b-39); hsBeam(p,x+1,b-39,62,3);
  hsChev(p,cx,b-86,37,37,g,17,HR.terra,{seed:2});
  hsWin(p,cx-7,b-56,15,14,{lit:lit}); hsDoor(p,x+16,b-30,16,30,RP.wood,{lit:lit}); hsWin(p,x+41,b-30,16,16,{lit:lit}); hsStep(p,x+13,b,22);
  /* carpenter's trestle */
  hsAdd(p,function(q){ var X=x+38,Y=b-9; q.rect(X,Y,23,2,HR.honey[5]); q.rect(X,Y+2,23,1,HR.honey[2]); [3,17].forEach(function(k){ q.rect(X+k,Y+3,3,7,t[3]); q.rect(X+k,Y+3,1,7,t[4]); }); });
  hsOut(p); hsGrass(p,x,x+12,b,3); pxCast(p,x,b,W,36); }};

/* H2, the Coopers: sunny ochre walls between two chimneys, a barrel */
SPX.h_h2={w:96,h:98,ox:14,oy:90,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=64,b=90;
  hsWall(p,x,b-44,W,44,HR.ochre,{kind:'brick',seed:12}); hsBase(p,x,b,W,4); hsShade(p,x,b-41,W,3); hsChim(p,x+1,b-87,11,20); hsChim(p,x+W-12,b-87,11,20);
  hsRoof(p,x-6,b-78,W+12,38,hMix(RP.roofW,RP.roofR,0.15),{L:function(t){ return 7*(1-t); },seed:22});
  hsDoor(p,x+16,b-30,16,30,RP.roofB,{lit:lit}); hsWin(p,x+40,b-33,18,17,{lit:lit}); hsStep(p,x+13,b,22); hsBarrel(p,x+52,b+1);
  hsOut(p); hsGrass(p,x,x+12,b,3); pxCast(p,x,b,W,38); }};

/* H3, the Hartleys: one long green slope down to the left */
SPX.h_h3={w:98,h:102,ox:16,oy:94,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=16,W=64,b=94,cx=x+42,g=function(d,s){ return s<0?d*0.95:d*1.7; };
  hsChim(p,x+53,b-88,10,34,RP.stone);
  hsGW(p,cx,b-74,41,21,g,b,HR.stone,{kind:'stone',seed:5}); hsBase(p,x+1,b,62,4,RP.stone);
  hsChev(p,cx,b-88,47,26,g,19,RP.roofG,{seed:5});
  hsWin(p,cx-6,b-56,13,13,{lit:lit,ah:6}); hsWin(p,x+40,b-32,18,17,{lit:lit}); hsBox(p,x+39,b-13,20,RP.red);
  hsDoor(p,x+16,b-29,16,29,RP.roofG,{lit:lit}); hsStep(p,x+13,b,22);
  hsOut(p); hsGrass(p,x,x+12,b,3); hsGrass(p,x+38,x+60,b,6); pxCast(p,x,b,W,38); }};

/* H4, the Fosters' farm: a big soft hat of thatch, and the cat */
SPX.h_h4={w:100,h:104,ox:16,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=16,W=64,b=96,i,j,r=RP.roofY,c=x+32,brow=function(X){ var d=Math.abs(X-c); return d<17?(Math.cos(d/17*Math.PI)+1)*5.5:0; };
  hsWall(p,x,b-54,W,54,hMix(HR.white,HR.cream,0.35),{seed:7}); hsBase(p,x,b,W,4,RP.stone); hsChim(p,x+46,b-88,11,16,HR.stone);
  hsWin(p,c-7,b-49,14,14,{lit:lit}); 
  for(i=x-9;i<=x+W+8;i++){ var e=Math.min(i-x+9,x+W+8-i),y0=Math.round(b-80+(e<18?Math.pow((18-e)/18,2.3)*36:0)),y1=Math.round(b-36-brow(i)); for(j=y0;j<=y1;j++){ var v=j-y0,u=y1-j,k=(i+800)%14,sc=9+(k<7?k:13-k)*0.6,n=ph(i,(j+Math.floor(ph(i>>1,9,1)*20))>>3,3),lay=(v+Math.floor(ph(i>>2,5,2)*3))%12,col=v<2?r[5]:v<sc?((i+v)%7===0||(i-v+99)%7===0?r[3]:r[4]):v<sc+1?r[2]:u<1?r[1]:u<4?hM(r[2],r[1],i%3===1?0.45:0):u<5?r[4]:n<0.18?hM(r[3],r[2],0.6):n>0.82?hM(r[3],r[4],0.6):n>0.6?hM(r[3],r[4],0.22):r[3]; if(v>sc+4&&u>7&&lay===11)col=hM(r[3],r[2],0.85); if(v>sc+4&&u>7&&lay===0)col=hM(col,r[4],0.5); if(i>x+W-4&&v>1&&u>3)col=hM(col,r[2],0.45); if(i<x-7)col=r[4]; p.set(i,j,col); } if(i>=x&&i<x+W){ p.dark(i,y1+1,1,3,0.24); } }
  hsDoor(p,x+16,b-28,16,28,RP.wood,{lit:lit}); hsWin(p,x+41,b-28,16,15,{lit:lit}); hsStep(p,x+13,b,22);
  hsOut(p);
  /* ginger cat dozing on the ridge */
  p.art(x+15,b-88,['.k.....k..........','kok...kok.........','kookkkookkkkkk....','koooooookoodoodkk.','kogooogokoodoodook','koowkwookoodoodook','kowwwwwokoooodddok','.kwwwwwkwwkddddddk','..kkkkkkkkkkkkkkk.'],{k:'#5a2a24',o:RP.leafO[4],d:RP.leafO[3],w:RP.wool[5],g:RP.leaf[2]});
  hsGrass(p,x,x+12,b,3); hsGrass(p,x+36,x+62,b,6); pxCast(p,x,b,W,38); }};

/* school, 6x4, door centre x=40: red boards and a white bell tower over the door */
SPX.h_school={w:130,h:104,ox:14,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=96,b=96,i,z,cx=x+40,w=HR.white,tw=hMix(w,HR.cream,0.3),rd=hMix(RP.roofR,RP.brick,0.35);
  hsWall(p,x,b-42,W,42,rd,{kind:'board'}); hsBase(p,x,b,W,4); hsShade(p,x,b-37,W,3);
  hsRoof(p,x-6,b-70,W+12,34,HR.navy,{L:function(t){ return 7*(1-t); },seed:31});
  [x+6,x+56,x+77].forEach(function(q){ hsWin(p,q,b-32,16,21,{lit:lit,ah:7,fr:HR.cream}); });
  hsWall(p,cx-13,b-76,27,76,tw,{kind:'board'}); hsBase(p,cx-13,b,27,4); p.dark(cx+14,b-68,3,64,0.2);
  p.rect(cx-6,b-70,13,16,HR.navy[1]); p.rect(cx-5,b-71,11,1,HR.navy[1]); hsAdd(p,function(t){ t.rect(cx-1,b-67,3,2,RP.gold[3]); t.rect(cx-2,b-65,5,4,RP.gold[4]); t.rect(cx-3,b-61,7,2,RP.gold[3]); t.rect(cx-1,b-65,1,4,RP.gold[5]); t.rect(cx,b-59,1,1,RP.gold[1]); });
  p.rect(cx-14,b-52,29,2,w[5]); p.rect(cx-14,b-50,29,1,w[2]);
  for(i=0;i<14;i++){ var hw=Math.round(1+15*Math.pow(i/13,1.1)),n=Math.round(hw*0.35); for(z=-hw;z<=hw;z++)p.set(cx+z,b-90+i,hsTile(z+hw,i,HR.navy,5,6,3)); p.rect(cx-hw,b-90+i,2,1,HR.navy[5]); p.dark(cx+n,b-90+i,hw-n+1,1,0.18); } p.rect(cx,b-91,1,2,RP.gold[4]); hsShade(p,cx-13,b-76,27,2);
  hsDoor(p,cx-8,b-29,16,29,HR.navy,{lit:lit}); hsStep(p,cx-11,b,22);
  hsOut(p); hsGrass(p,x,x+25,b,3); hsGrass(p,x+56,x+94,b,6); pxCast(p,x,b,W,36); }};

/* doctor, 6x4, door centre x=40: mint walls, green cross, the chemist's window */
SPX.h_doctor={w:126,h:104,ox:14,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=96,b=96,m=HR.mint,w=HR.white,fr=HR.cream,cx=x+40,g=lit?RP.glow:RP.glass;
  hsChim(p,x+72,b-87,11,20,HR.stone); hsRoof(p,x-1,b-80,W+2,26,RP.roofT,{L:function(t){ return 18*(1-t); },seed:41});
  hsWall(p,x,b-52,W,52,m,{kind:'brick',seed:14}); hsBase(p,x,b,W,4,RP.stone); p.rect(x-3,b-56,W+6,6,w[4]); p.rect(x-3,b-56,W+6,1,w[5]); p.rect(x-3,b-51,W+6,1,w[2]); hsShade(p,x,b-50,W,3);
  hsAdd(p,function(t){ t.rect(cx-7,b-47,15,13,'#fffaf0'); t.rect(cx-7,b-35,15,1,w[2]); t.rect(cx-1,b-46,3,11,RP.leaf[2]); t.rect(cx-5,b-42,11,3,RP.leaf[2]); t.rect(cx-1,b-46,1,11,RP.leaf[3]); });
  hsWin(p,x+6,b-37,18,23,{lit:lit,fr:fr});
  /* the chemist's window: one wide pane with three lights and a row of coloured flasks */
  var X=x+56,Y=b-39,i; if(lit)p.light(X-2,Y-2,37,33,0.12); p.rect(X,Y,33,30,fr[4]); p.rect(X,Y,33,1,fr[5]); p.rect(X+32,Y+1,1,29,fr[2]); p.fn(X+2,Y+3,29,17,function(A,B,u,v){ if(u===9||u===19)return fr[4]; var d=u+v; return v===0?g[lit?2:1]:(d>12&&d<16)||(d>30&&d<34)?g[4]:g[3]; });
  [[RP.red,2],[RP.gold,9],[RP.leaf,16],[RP.velvet,23]].forEach(function(q,k){ var c=q[0],B=X+2+q[1]; p.rect(B+1,Y+10,2,3,c[2]); p.rect(B,Y+13,5,6,c[3]); p.rect(B,Y+13,2,4,c[4]); p.rect(B+4,Y+14,1,5,c[2]); p.rect(B+1,Y+9,3,1,RP.wood[2]); p.rect(B+3,Y+10,1,3,c[2]); });
  p.rect(X+2,Y+19,29,1,RP.wood[3]); p.rect(X-1,Y+20,35,2,fr[5]); p.rect(X-1,Y+22,35,1,fr[2]); p.rect(X+2,Y+24,29,5,RP.roofT[3]); p.rect(X+2,Y+24,29,1,RP.roofT[2]); [11,21].forEach(function(q){ p.rect(X+q,Y+23,2,7,fr[4]); }); p.dark(X,Y+30,33,1,0.25);
  hsDoor(p,cx-8,b-29,16,29,RP.roofT,{lit:lit,fr:HR.stone}); hsStep(p,cx-11,b,22);
  hsOut(p); hsGrass(p,x,x+27,b,3); hsGrass(p,x+56,x+94,b,6); pxCast(p,x,b,W,30); }};

/* butcher, 4x4, door 1: half-hipped roof, one big red awning, hams in the window */
SPX.h_butcher={w:96,h:104,ox:14,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=14,W=64,b=96,cx=x+32,r=hMix(RP.roofS,RP.roofP,0.42),i,j,g=function(d){ return d<13?0:(d-13)*1.35; };
  hsChim(p,x+49,b-88,11,26);
  hsGW(p,cx,b-66,31,31,g,b,HR.stone,{kind:'stone',seed:12}); hsBase(p,x+1,b,63,4);
  hsChev(p,cx,b-80,38,38,g,17,r,{seed:7});
  for(j=0;j<22;j++){ var hw=13+Math.round(j*0.18); for(i=-hw;i<=hw;i++)p.set(cx+i,b-80+j,j<1?r[5]:j>19?r[j===20?2:1]:j===19?r[4]:hsTile(i+40,j,r,6,8,3)); } p.dark(cx-16,b-58,33,3,0.24);
  hsDisc(p,cx,b-47,9,RP.wood,HR.cream[4],function(t){ pxIcon(t,'ham',cx-4,b-51); });
  p.rect(x+37,b-26,23,17,lit?RP.glow[3]:'#5a2f42'); p.rect(x+37,b-26,23,2,lit?RP.glow[1]:'#3f2032'); [39,50].forEach(function(q){ p.rect(x+q+3,b-25,1,4,HR.cream[4]); pxIcon(p,'ham',x+q-1,b-22); }); p.rect(x+35,b-10,27,3,HR.white[4]); p.rect(x+35,b-8,27,1,HR.white[2]);
  hsAwn(p,x+34,b-35,30,9,RP.red,HR.white);
  hsDoor(p,x+16,b-29,16,29,RP.woodR,{lit:lit}); hsStep(p,x+13,b,22);
  hsOut(p); hsGrass(p,x,x+12,b,3); hsGrass(p,x+38,x+62,b,6); pxCast(p,x,b,W,38); }};

/* wheelwright, 4x4, door 1: a giant wheel on the gable */
SPX.h_wheel={w:102,h:104,ox:20,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=20,W=64,b=96,cx=x+32,r=hMix(RP.wood,RP.roofR,0.25),g=function(d){ return d*0.82; };
  hsGW(p,cx,b-66,31,31,g,b,r,{kind:'plank'}); hsBase(p,x+1,b,63,4,RP.stone);
  hsChev(p,cx,b-82,38,38,g,18,hMix(RP.roofS,RP.woodG,0.65),{seed:13});
  hsWheel(p,cx,b-49,11,r[1]);
  hsDoor(p,x+16,b-29,16,29,HR.ochre,{lit:lit,fr:RP.woodP}); hsWin(p,x+41,b-28,16,16,{lit:lit,fr:RP.woodP}); hsStep(p,x+13,b,22);
  hsWheel(p,x-1,b-7,8,r[1]);
  hsOut(p); hsGrass(p,x+38,x+62,b,6); pxCast(p,x,b,W,34); }};

/* the Red Ace club, 5x4, door centre x=40: wide purple mansard with the red heart */
SPX.h_club={w:114,h:104,ox:16,oy:96,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',x=16,W=80,b=96,cx=x+40,gd=RP.gold;
  hsWall(p,x,b-46,W,46,HR.cream,{kind:'brick',seed:21}); hsBase(p,x,b,W,5,RP.roofP); hsShade(p,x,b-40,W,3);
  hsRoof(p,x-8,b-88,W+16,48,RP.roofP,{L:function(t){ return t<0.7?20-9*Math.pow(t/0.7,0.8):11*Math.pow((1-t)/0.3,1.5); },seed:51}); p.rect(x-8,b-42,W+16,2,gd[3]); p.rect(x-8,b-42,W+16,1,gd[4]);
  hsDisc(p,cx,b-65,13,gd,lit?RP.glow[5]:'#fffaf0',function(t){ var R2=RP.red; t.art(cx-7,b-71,['..rrr.....rrr..','.rpprr...rrrrr.','rpprrrr.rrrrrrr','rprrrrrrrrrrrrr','rrrrrrrrrrrrrrr','rrrrrrrrrrrrrrd','.rrrrrrrrrrrrd.','..rrrrrrrrrrd..','...rrrrrrrrd...','....rrrrrrd....','.....rrrrd.....','......rrd......','.......d.......'],{r:R2[3],p:R2[5],d:R2[2]}); });
  [x+7,x+55].forEach(function(q){ hsWin(p,q,b-34,18,22,{lit:lit,ah:8,cur:RP.red}); });
  hsDoor(p,cx-8,b-30,16,30,RP.red,{lit:lit,fr:gd}); hsStep(p,cx-11,b,22);
  hsOut(p); hsLamp(p,x-9,b+1,36,lit); hsGrass(p,x+2,x+27,b,4); hsGrass(p,x+54,x+78,b,9); pxCast(p,x,b,W,38); }};
