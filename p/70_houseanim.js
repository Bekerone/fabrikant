/* ---------- the house is finished: a short outdoor animation ---------- */
var ANIM=null;
function allRepaired(){ return REPK.every(function(k){return !!S.rep[k];}); }
function houseAnimCheck(){
  if(S.houseDone||!allRepaired()||P.sc!=='village')return;
  ANIM={t:0,dur:6.5}; MODE='anim'; P.d=1; P.w=0; setHint('');
}
function updateAnim(dt){
  if(!ANIM)return; ANIM.t+=dt;
  if(ANIM.t>=ANIM.dur){ ANIM=null; S.houseDone=1; MODE='walk'; note(T2('Дом деда снова как новый: всё починено!','Grandpa’s house is like new again: everything is repaired!')); say(T2('Дом полностью починен.','The house is fully repaired.')); save(); }
}
function animProg(){ return ANIM?Math.max(0,Math.min(1,(ANIM.t-1.0)/4.2)):1; }
function drawHouseAnim(t){
  var p=animProg(), bx=3*T, by=3*T, W=6*T, Hh=5*T;
  /* old ruin fades away */
  var sv=S.rep; S.rep={roof:0,loom:0,floor:0,fence:0}; ctx.save(); ctx.globalAlpha=Math.max(0,1-p*1.15); drawRuin(3,3,6,5); ctx.restore(); S.rep=sv;
  /* scaffolding */
  var sc=ANIM.t<0.6?ANIM.t/0.6:(ANIM.t>ANIM.dur-0.9?Math.max(0,(ANIM.dur-ANIM.t)/0.9):1);
  if(sc>0){ ctx.save(); ctx.globalAlpha=sc;
    [bx-6,bx+W+2].forEach(function(x){ R(x,by+4,3,Hh+6,C.woodL); R(x+1,by+4,1,Hh+6,C.wood); });
    for(var y=by+16;y<by+Hh;y+=18){ R(bx-8,y,W+18,2,C.woodL); R(bx-8,y+2,W+18,1,C.woodD); }
    ctx.restore(); }
  /* hammer taps and dust */
  if(p>0&&p<1){
    for(var i=0;i<7;i++){ var ph=(ANIM.t*1.3+i*0.37)%1, px=bx+8+((i*29+7)%(W-16)), py=by+14+((i*17)%(Hh-22))-Math.round(ph*10);
      R(px,py,4,4,'rgba(214,200,170,'+(0.7-ph*0.7).toFixed(2)+')'); R(px+3,py-2,3,3,'rgba(190,176,148,'+(0.5-ph*0.5).toFixed(2)+')'); }
    var hx=bx+W/2+Math.round(Math.sin(ANIM.t*9)*10), hy=by+Hh/2-Math.abs(Math.sin(ANIM.t*9))*10;
    R(hx,hy,2,12,C.woodL); R(hx-3,hy-3,9,5,'#8a8f9a'); R(hx-3,hy-3,9,1,'#c9ced8');
  }
  /* sparkles when done */
  if(p>=0.85){ for(var j=0;j<10;j++){ var a=(ANIM.t*2+j*0.7)%1.4, sx=bx+4+((j*37)%(W-8)), sy=by+6+((j*23)%(Hh-8)); if(a<0.5){ R(sx,sy,1,5,'#fff4b0'); R(sx-2,sy+2,5,1,'#fff4b0'); } } }
}
