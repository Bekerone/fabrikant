/* ---------- where the buildings stand: uses VL (43_scenes.js), art comes from 20-22 ---------- */
function vx(k,x){ return x+VL[k][0]; } function vy(k,y){ return y+VL[k][1]; }
function drawRiverWheels(t){
  var n=0, cw=function(c){ if(c.type==='wheel'&&c.v!=='steam')n++; }; if(S.inG)withOther(function(){ forCells(cw); }); else forCells(cw); n=Math.min(3,n);
  var ox=VL.mill[0]*T, oy=VL.mill[1]*T, PS=[[33*T+10,16*T+3],[33*T+10,17*T+15],[35*T+6,17*T+1]];
  for(var i=n-1;i>=0;i--){ var cx=PS[i][0]+ox, cy=PS[i][1]+oy, x0=32*T+4+ox; R(x0,cy-2,cx-x0,5,INK); R(x0,cy-1,cx-x0,1,RP.iron[4]); R(x0,cy,cx-x0,1,RP.iron[3]); R(x0,cy+1,cx-x0,1,RP.iron[1]); for(var q=0;q<cx-x0;q+=8)R(x0+(q+Math.floor(t*6))%(cx-x0),cy-1,2,1,RP.iron[5]); spr('h_pier',32*T+ox,cy); drawWaterWheel(cx,cy,t*1.1+i*0.35); }
}
function drawBuildings(dr,t){
  function add(y,f){ dr.push({y:y*T,f:f}); }
  var hx=vx('home',3), hy=vy('home',3), gy=(hy+5)*T;
  add(hy+5,function(){ if(ANIM){ drawHouseAnim(t); return; } drawRuin(hx,hy,6,5); if(S.rep.roof)smoke(hx*T+81,gy-102,t); });
  if(!S.rep.fence&&!ANIM){ dr.push({y:gy+14,f:function(){ spr('h_fence',(hx-1)*T-2,gy+14,0); }}); dr.push({y:gy+17,f:function(){ spr('h_fence',(hx+3)*T+10,gy+17,1); }}); }
  add(vy('shop',8),function(){ drawShop(vx('shop',10),vy('shop',3),t); });
  add(vy('cafe',19),function(){ drawCafe(vx('cafe',4),vy('cafe',14),t); });
  add(vy('club',23),function(){ drawClub(vx('club',1),vy('club',19),t); });
  add(vy('office',8),function(){ hPut('h_office',vx('office',27),vy('office',3),5,hEve('OF',2)?'lit':'',[16,-107],t,56); });
  var mx=vx('mill',24), my=vy('mill',14);
  if(S.hall)add(my+5,function(){ drawFactoryBld(mx,my,8,5,4,t); drawRiverWheels(t); });
  else dr.push({y:S.land>=1?(my+5)*T-8:(my+5)*T,f:function(){ spr('h_lot',mx*T,(my+5)*T,0,S.land>=1?'site':''); }});
  drawNewBuildings(dr,t);
}
function drawNewBuildings(dr,t){
  [['H1',11,13,'h_h1',[10,-77]],['H2',16,13,'h_h2',[6,-88]],['H3',11,19,'h_h3',null],['H4',16,19,'h_h4',[51,-89]],['SC',2,24,'h_school',null,40],['DR',10,24,'h_doctor',null,40],['MT',24,24,'h_butcher',[54,-89]],['WK',32,19,'h_wheel',null]].forEach(function(h,i){
    var x=vx(h[0],h[1]), y=vy(h[0],h[2]); dr.push({y:(y+4)*T,f:function(){ hPut(h[3],x,y,4,hEve(h[0],i)?'lit':'',h[4],t,h[5]||24); }}); });
  drawRivalFactory(dr,t);
}
function drawRivalFactory(dr,t){
  var x=vx('RF',15)*T, y=vy('RF',28)*T;
  dr.push({y:y,f:function(){ var own=S.riv.bought,st=rivalStage(),l=curHour(),lit=homeLit('RFin')||(l>=18.5&&l<23.5); spr('h_graves',x,y,0,(own?'own':st)+(lit?'lit':'')); if(lit)hPool(x+56,y+3,14,9); smoke(x+98,y-88,t+2,own?'':'d'); if(own||st>=2)smoke(x+13,y-80,t,own?'':'d'); }});
}
