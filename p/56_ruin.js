/* ---------- ruined look of grandfather's house (outside) ---------- */
function drawRuin(bx,by,bw,bh){
  var px=bx*T, py=by*T, W=bw*T, Hh=bh*T, roofH=Math.round(Hh*0.46), wy=py+roofH-2, i, x;
  if(!S.rep.roof){
    R(px+9,py+7,16,11,'#1b130d'); R(px+11,py+9,12,7,'#3a2a1c'); R(px+9,py+12,16,1,C.woodD); R(px+16,py+7,1,11,C.woodD);
    R(px+W-34,py+13,20,13,'#1b130d'); R(px+W-32,py+15,16,9,'#3a2a1c'); R(px+W-34,py+19,20,1,C.woodD); R(px+W-25,py+13,1,13,C.woodD);
    R(px+W-6,py+roofH-12,9,12,'#1b130d'); R(px-3,py+roofH-9,8,7,'#1b130d');
    for(i=0;i<14;i++){ var rx=px+Math.floor(H(i,1,21)*(W-8)), ry=py+4+Math.floor(H(i,2,22)*(roofH-12)); R(rx,ry,6,3,i%3?'#3a2c20':'#5b7a3a'); }
    R(px+30,py+roofH-5,34,2,'#2a1e14'); R(px+34,py+roofH-8,3,3,'#2a1e14');
    R(px+22,py+Hh-2,5,3,'#b5433a'); R(px+W-30,py+Hh,6,3,'#7e2f28'); R(px+W-44,py+Hh+1,5,2,'#b5433a');
  }
  if(!S.rep.floor){
    for(i=0;i<9;i++){ R(px+22+(i%2)*3,wy+3+i*4,1,4,'#3a342b'); R(px+W-30-(i%3)*2,wy+2+i*4,1,4,'#3a342b'); }
    R(px+23,wy+12,5,1,'#3a342b'); R(px+W-32,wy+20,5,1,'#3a342b');
    for(x=0;x<W;x+=11){ if(H(x,3,23)<0.55)R(px+x,py+Hh-4,7,4,'#1e1812'); }
    for(x=2;x<W;x+=9){ if(H(x,4,24)<0.7){ R(px+x,py+Hh-7,2,5,'#4f8a3a'); R(px+x+3,py+Hh-5,2,3,'#6fa04a'); } }
  }
  if(!S.rep.loom){
    for(i=0;i<bw;i++){ if(i===2)continue; if(i%2!==1)continue; var wx=px+i*T+2, wyy=py+Hh-T-6;
      R(wx+1,wyy+1,10,9,'#16110d'); R(wx+2,wyy+2,3,3,'#a8d4e8'); R(wx+8,wyy+6,3,3,'#a8d4e8');
      R(wx-2,wyy+3,16,2,C.wood); R(wx-1,wyy+7,14,2,C.woodL); R(wx+4,wyy-1,3,13,C.woodD); }
    var dx=px+2*T; R(dx+9,py+Hh-20,4,19,'#1e1812'); R(dx+2,py+Hh-21,2,6,'#1e1812');
  }
  if(!S.rep.fence){
    for(i=0;i<4;i++){ var fx=px-14+i*12; R(fx,py+Hh+6,3,11,C.woodD); if(i%2===0)R(fx,py+Hh+8,12,2,C.woodL); else R(fx+1,py+Hh+13,10,2,C.woodL); }
    R(px+W+6,py+Hh+9,3,8,C.woodD); R(px+W+9,py+Hh+10,10,2,C.woodL); R(px+W-8,py+Hh+14,12,2,C.woodD);
    R(px+8,py+Hh+8,4,3,'#8d8776'); R(px+14,py+Hh+10,3,2,'#8d8776');
  }
}

function dInv(){
  function row(k,n,v){ return '<div class="invr"><img src="'+ICO[k]+'"><b>'+n+'</b><span class="mono">'+v+'</span></div>'; }
  return '<div class="dhead"><h2>Инвентарь</h2><button class="btn" data-act="close">Закрыть</button></div>'+
  '<section class="card"><h3>Ресурсы</h3>'+row('wool','Шерсть',S.wool)+row('yarn','Пряжа',S.stock.yarn+' / '+stockCap()+(fineS().yarn?' · '+T2('тонкой ','fine ')+fineS().yarn:''))+row('cloth','Ткань',S.stock.cloth+' / '+stockCap()+(fineS().cloth?' · '+T2('тонкой ','fine ')+fineS().cloth:'')+(whS().cloth?' · '+T2('белёной ','bleached ')+whS().cloth:'')+(patS().cloth?' · '+T2('узорной ','patterned ')+patS().cloth:''))+'</section><section class="card"><h3>Энергия</h3><div class="invr"><b>Энергия</b><span class="mono" data-bind="enl"></span></div>'+(S.buffs.fast>0?'<div class="invr"><b>Быстрая работа</b><span class="mono">'+(S.buffs.sleep==='fast'?'до сна':'осталось часов: '+Math.ceil(S.buffs.fast/HOUR))+'</span></div>':'')+(S.buffs.sharp>0?'<div class="invr"><b>Ловкие руки</b><span class="mono">'+(S.buffs.sleep==='sharp'?'до сна':'осталось часов: '+Math.ceil(S.buffs.sharp/HOUR))+'</span></div>':'')+(S.maxPen>0?'<div class="invr"><b>Штраф максимума энергии</b><span class="mono">−'+S.maxPen+'%</span></div>':'')+
  '</section>'+invOwnedHtml()+invFoodHtml()+'<p class="dim" style="margin:10px 4px">Tab — открыть и закрыть</p>';
}
