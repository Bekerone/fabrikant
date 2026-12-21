/* ---------- the back yard: rear wall of the house, garden, fence, what lies around ---------- */
var YD_X=80,YD_Y=48;   /* painted land reaches past the yard so that no black shows around it */
SPX.yd_house={w:236,h:84,ox:22,oy:50,opts:['','lit'],draw:function(p,f,o){ var lit=o==='lit',X=22,Y=50,x0=8,W=220,i,x,y;
  /* wall */
  p.rect(x0-1,Y+4,W+2,30,INK); p.plaster(x0,Y+4,W,23,RP.plast,5); pxFound(p,x0,Y+26,W,7,6);
  p.dark(x0,Y+4,W,8,0.4); p.dark(x0,Y+12,W,2,0.2); pxBeamH(p,x0,Y+23,W);
  [x0,X+1,X+34,X+58,X+82,X+112,X+134,X+166,X+190,x0+W-3].forEach(function(q){ pxBeamV(p,q,Y+9,15); });
  pxBrace(p,X+86,Y+22,X+98,Y+11); pxBrace(p,X+170,Y+11,X+182,Y+22);
  /* a few patches where plaster fell and bricks show */
  p.bricks(X+18,Y+16,9,7,RP.brick,3); p.set(X+18,Y+16,RP.plast[2]); p.set(X+26,Y+22,RP.plast[2]); p.set(X+26,Y+16,RP.plast[2]);
  pxWin(p,X+65,Y+10,{lit:lit,w:13,h:12,cur:RP.red,box:RP.gold}); pxWin(p,X+117,Y+11,{lit:lit,w:11,h:10,cur:RP.cloth});
  pxDoor(p,X+143,Y+5,18,28,RP.woodR,{pane:1,lit:lit}); p.rect(X+140,Y+30,24,4,INK); p.rect(X+141,Y+30,22,3,RP.stone[4]); p.rect(X+141,Y+32,22,1,RP.stone[2]);
  p.dark(X+143,Y+5,18,4,0.3);
  /* roof */
  var t=new Px(p.w,Y+4); t.shingles(0,0,p.w,Y+3,RP.roofR,6,5,4); for(y=0;y<Y+3;y++)for(x=2;x<p.w-2;x++)p.set(x,y,t.hex(x,y)); p.rect(1,0,1,Y+3,INK); p.rect(p.w-2,0,1,Y+3,INK); p.rect(2,0,1,Y+3,RP.roofR[5]); p.dark(p.w-9,0,7,Y+3,0.2);
  p.rect(1,Y+3,p.w-2,4,INK); p.rect(2,Y+3,p.w-4,2,RP.wood[3]); p.rect(2,Y+3,p.w-4,1,RP.wood[5]); for(i=6;i<p.w-6;i+=9)p.rect(i,Y+5,3,1,RP.wood[2]);
  /* missing tiles patched with boards */ p.rect(X+30,Y-14,13,6,INK); p.planksV(X+31,Y-13,11,4,RP.woodG,4,2);
  /* tools hanging on the wall: rake and shears */
  p.rect(X+102,Y+9,1,15,RP.woodP[3]); p.rect(X+99,Y+22,7,1,RP.iron[3]); [99,101,103,105].forEach(function(q){p.set(X+q,Y+23,RP.iron[2]);}); p.rect(X+107,Y+10,1,14,RP.woodP[4]); p.rect(X+106,Y+20,3,5,RP.iron[3]); p.rect(X+106,Y+20,1,5,RP.iron[4]);
  /* ivy on the right corner */
  pxCrown(p,[[X+194,Y+12,5,6],[X+188,Y+19,6,6],[X+196,Y+22,5,7],[X+181,Y+26,7,6],[X+192,Y+28,8,5],[X+172,Y+30,6,3]],RP.leaf,71);
  /* chimney */ p.dark(X+173,Y-24,12,4,0.3); pxChim(p,X+172,Y-44,11,24);
  prLantern(p,X+135,Y+12,lit); }};
SPX.yd_veg={w:12,h:12,ox:6,oy:9,n:4,draw:function(p,f){ var g=RP.leaf,l=NAT_LIME; if(f===0)p.art(1,2,['...ab....','.dabbcd..','dcbabbcd.','cbbacbbcd','dcbbbbcd.','.edccde..','..eeee...'],{a:l[5],b:l[4],c:l[3],d:g[2],e:RP.soil[0]});
  else if(f===1)p.art(1,0,['.b...b...','b.b.b.b..','.cb.bc...','..cbc.b..','.b.cbc...','..oqo....','..eqe....'],{b:l[4],c:g[3],o:'#d97a30',q:'#f0a93f',e:RP.soil[0]});
  else if(f===2)p.art(1,1,['..r..b...','.bbbrbb..','.cbrbbcr.','.dcbbcbc.','..dcrcd..','..edded..'],{b:g[4],c:g[3],d:g[1],r:RP.red[4],e:RP.soil[0]});
  else p.art(1,-1<0?0:0,['...b.....','..bcb....','...c..b..','.b.c.bcb.','bcbc..c..','.c.dc.d..','..eddde..'],{b:l[4],c:g[3],d:g[1],e:RP.soil[0]}); }};
SPX.yd_hive={w:22,h:26,ox:11,oy:23,draw:function(p){ var g=['#6b4522','#946428','#bf8c33','#dcb047','#efcc62','#fbe793']; for(var y=3;y<18;y++){ var h=Math.round(8*Math.sqrt(Math.min(1,(y-2)/9))),q=(y-3)%3; for(var x=11-h;x<11+h;x++){ var u=(x-11)/h; p.set(x,y,g[Math.max(0,Math.min(5,(u<-0.5?4:u<0.2?3:u<0.6?2:1)+(q===0?1:q===2?-1:0)))]); } } p.rect(9,14,4,3,INK); p.rect(1,18,20,2,RP.wood[3]); p.rect(1,18,20,1,RP.wood[5]); p.rect(3,20,2,4,RP.wood[2]); p.rect(17,20,2,4,RP.wood[2]); p.outline(); }};
var YD_TREES=[[-34,26,'oak',0,''],[-62,40,'pine',1,''],[-52,78,'birch',0,''],[-24,66,'bush',0,'r'],[-60,120,'apple',1,'b'],[-30,150,'bush',2,'y'],[-66,158,'oak',2,''],[232,34,'pine',0,''],[252,60,'oak',1,'l'],[222,78,'bush',1,'w'],[238,112,'apple',0,''],[262,140,'pine',2,''],[226,154,'bush',0,''],[20,156,'bush',1,'b'],[58,164,'bush',0,''],[108,158,'stump',1,''],[146,163,'bush',2,'y'],[184,158,'bush',0,'r']];
function ydLand(){ if(NATG.y)return NATG.y; var bs=function(x,y){ x-=5;y-=3; return (x===9&&(y===2||y===3))||(x===8&&y===3)||(x===7&&y===4&&false)?1:0; },tr=YD_TREES.filter(function(q){return q[2]!=='stump';}).map(function(q){ return {x:(q[0]+YD_X-8)/16,y:(q[1]+YD_Y-14)/16,rx:q[2]==='oak'?17:12,edge:q[2]!=='bush'}; });
  var g=natLand(22,14,bs,{trees:tr,seed:19,after:function(p){ var x=YD_X+62,y=YD_Y+51,i,k,r=RP.soil;
    /* garden bed: rounded edge, ridges, three rows */
    p.fn(x,y,52,33,function(a,b,u,v){ var e=Math.min(u,51-u,v,32-v)+(natN(a,b,4,91)-0.5)*3; if(e<0.3)return null; if(e<1.3)return r[v>28?0:4]; var q=(v-2)%10; return q<2?r[0]:q<4?(ph(a>>1,b,92)<0.2?r[2]:r[1]):q<6?(ph(a>>1,b,93)<0.25?r[4]:r[3]):(ph(a>>1,b,94)<0.2?r[1]:r[2]); });
    for(k=0;k<3;k++)for(i=0;i<5;i++)natStamp(p,'yd_veg',x+7+i*10,y+10+k*10,k===0?0:k===1?1:(i%2?3:2));
    /* trodden earth by the trough, dandelions along the wall */
    natBed(p,YD_X+99,YD_Y+34,36,2); [[14,98],[36,112],[150,104],[120,112],[170,60],[20,64],[128,60],[52,96]].forEach(function(q,j){ natFlower(p,YD_X+q[0],YD_Y+q[1],[1,0,4,0,1,3,0,4][j]); }); }});
  return (NATG.y=g.p.canvas()); }
function drawYard(sc,t){ var lit=prLit()?'lit':'',ok=!!S.rep.fence,dr=[],x,y,i,g=ok?'':'g';
  natCopy(ydLand(),-YD_X,-YD_Y);
  ctx.fillStyle='rgba(38,20,52,0.26)'; ctx.fillRect(-14,33,220,4); ctx.fillRect(-14,37,218,1);
  spr('yd_house',0,0,0,lit);
  YD_TREES.forEach(function(q,k){ dr.push({y:q[1],f:function(){ natPut([q[2],q[3],q[4]],q[0],q[1],natSway(k*3,k,t)); }}); });
  function put(n,px,py,f,o,sh){ dr.push({y:py,f:function(){ if(sh)shad(px+(sh[2]||0),py-1,sh[0],sh[1]); spr(n,px,py,f||0,o||''); }}); }
  put('pr_wood',32,48,0,'',[17,3]); put('pr_trough',153,95,0,'',[9,2]); put('pr_barrel',194,46,0,'w',[7,2]); put('yd_hive',-26,104,0,'',[9,2]); put('yd_hive',-48,100,0,'',[9,2]);
  /* fence */
  for(x=0;x<12;x++){ var gap=!ok&&x>0&&x<11&&H(x,7,5)<0.5; put('pr_fenH',x*16+(x===0?4:x===11?0:3),126,x%3,gap?(H(x,3,3)<0.5?'gb1':'gb2'):x===11?g+'':g); }
  for(y=2;y<8;y++){ var gl=!ok&&H(0,y,6)<0.5,gr=!ok&&H(11,y,7)<0.5,b=y*16+15; if(y===7)b=125; put('pr_fenV',4,b,y&1,gl?'gb':g); put('pr_fenV',188,b,y&1,gr?'gb':g); }
  if(!ok){ put('pr_wood',214,124,1,''); }
  for(i=0;i<S.sheep;i++)(function(i){ var c=Math.floor(t/8+i*0.37),u=t/8+i*0.37-c,bx=[34,130,78][i%3],by=[92,76,110][i%3],rg=[20,20,34][i%3],a=(ph(c-1,i,41)-0.5)*2*rg,b=(ph(c,i,41)-0.5)*2*rg,a2=(ph(c-1,i,42)-0.5)*8,b2=(ph(c,i,42)-0.5)*8,mv=u<0.32,k=Math.min(1,u/0.32),X=bx+a+(b-a)*k,Y=by+a2+(b2-a2)*k; dr.push({y:Y,f:function(){ drawSheep(X,Y,b>a?1:-1,i===1?'w':'',mv?(Math.floor(t*5)&1):(ph(c,i,43)<0.6?2:0)); }}); })(i);
  if(curHour()<18.5)[[88,60],[150,110],[24,70]].forEach(function(q,i){ var X=q[0]+Math.sin(t*0.5+i*2)*16+Math.sin(t*1.3+i)*4,Y=q[1]+Math.sin(t*0.7+i)*7; dr.push({y:Y+20,f:function(){ var a=Math.round(X),b=Math.round(Y),c=PR_BC[i],o=Math.floor(t*9+i)&1; if(o){ R(a-2,b-1,2,2,c[0]);R(a+1,b-1,2,2,c[0]);R(a-1,b+1,1,1,c[1]);R(a+1,b+1,1,1,c[1]); } else { R(a-1,b-2,1,3,c[0]);R(a+1,b-2,1,3,c[1]); } R(a,b-1,1,3,INK); }}); });
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();}); }
