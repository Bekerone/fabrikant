/* ---------- factory floor cells (16x16 pixel art) ---------- */
var IR='#5c5c66',IRL='#8e8e98',IRD='#3a3a42';
function drawGear(cx,cy,r,a){ for(var k=0;k<10;k++){ var aa=a+k*Math.PI/5; R(Math.round(cx+Math.cos(aa)*(r+1))-1,Math.round(cy+Math.sin(aa)*(r+1))-1,2,2,C.woodD); }
  circlePts(cx,cy,r,C.wood,0.1); circlePts(cx,cy,r-1,C.woodL,0.12); for(var k2=0;k2<4;k2++){ var b=a+k2*Math.PI/2; for(var q=1;q<r-1;q++)R(Math.round(cx+Math.cos(b)*q),Math.round(cy+Math.sin(b)*q),1,1,C.woodD);} R(cx-1,cy-1,3,3,C.brass); }
function drawCell(c,x,y,px,py,t){
  var cx=px+8, cy=py+8, k;
  if(c.type==='belt'){
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(c.dir*Math.PI/2);
    for(var i=-7;i<8;i+=4)R(-6,i,12,2,C.woodD);
    R(-5,-8,2,16,IRD); R(-5,-8,1,16,IRL); R(3,-8,2,16,IRD); R(3,-8,1,16,IRL);
    if(!c.item){ R(-1,-4,2,1,'#e0c27a'); R(-2,-3,4,1,'#e0c27a'); R(-3,-2,6,1,'#e0c27a'); }
    ctx.restore();
    if(c.item){ ico(c.item.t,cx-6,cy-8,12); if(c.item.w){ ctx.globalAlpha=0.7; R(cx-5,cy-6,10,6,'#f6f4ec'); ctx.globalAlpha=1; } if(c.item.p){ R(cx-3,cy-5,1,1,'#d9a441'); R(cx-2,cy-4,1,1,'#d9a441'); R(cx+1,cy-5,1,1,'#d9a441'); R(cx+2,cy-4,1,1,'#d9a441'); R(cx-1,cy-3,2,1,'#d9a441'); } if(c.item.f){ R(cx+3,cy-8,1,3,'#fff6c0'); R(cx+2,cy-7,3,1,'#fff6c0'); } R(px+3,py+13,2,2,C.ink); R(px+11,py+13,2,2,C.ink); R(px+2,py+9,12,4,IR); R(px+2,py+9,12,1,IRL); R(px+2,py+12,12,1,IRD); }
  }else if(c.type==='shaft'){
    var live=!!c.live, s=live?((t*10)|0)%4:0, any=false;
    for(k=0;k<4;k++){var n=cell(x+DX[k],y+DY[k]); if(n&&(n.type==='shaft'||n.type==='wheel')){ any=true;
      if(k%2===0){ var y0=k===0?py:cy; R(cx-1,y0,3,8,IR); R(cx-1,y0,1,8,IRL); R(cx+1,y0,1,8,IRD); for(var q=(s%4);q<8;q+=4)R(cx-1,y0+q,3,1,IRD); }
      else { var x0=k===1?cx:px; R(x0,cy-1,8,3,IR); R(x0,cy-1,8,1,IRL); R(x0,cy+1,8,1,IRD); for(var q2=(s%4);q2<8;q2+=4)R(x0+q2,cy-1,1,3,IRD); } }}
    if(!any){ R(cx-1,cy-6,3,12,IR); R(cx-1,cy-6,1,12,IRL); }
    var bc=live?C.brass:C.brassD; R(cx-3,cy-3,7,6,bc); R(cx-3,cy-3,7,1,live?'#f2d98a':C.brass); R(cx-3,cy+2,7,1,C.brassD); R(cx-1+(s%3),cy-3,1,6,C.brassD);
  }else if(c.type==='wheel'&&c.v==='steam'){
    var on=!!c.live;
    R(px+1,py+5,7,10,'#a8533a'); for(var by=7;by<15;by+=3)R(px+1,py+by,7,1,'#6e3a2a'); R(px+2,py+11,5,3,C.ink); R(px+3,py+12,3,1,on?((t*6|0)%2?'#f0a030':'#e07020'):'#5a2a1a');
    R(px+3,py-2,3,7,'#5a5a62'); R(px+3,py-2,1,7,IRL); R(px+2,py-3,5,1,IRD);
    R(px+8,py+3,2,9,IR); R(px+8,py+3,1,9,IRL);
    var fx=px+12, fy=py+10, fa=t*(on?3:0); circlePts(fx,fy,4,IRD,0.15); circlePts(fx,fy,3,IR,0.2); for(k=0;k<4;k++){ var aa=fa+k*Math.PI/2; R(Math.round(fx+Math.cos(aa)*2),Math.round(fy+Math.sin(aa)*2),1,1,IRL); } R(fx,fy,1,1,C.brass);
    var bm=Math.round(Math.sin(t*(on?3:0))*1.5); R(px+5,py+3+bm,9,1,C.woodD); R(px+9,py+2,2,2,C.brass);
    if(on)for(k=0;k<2;k++){ var sy=py-4-((t*10+k*4)%8); R(px+4+k,Math.round(sy),2,2,'rgba(230,230,230,0.6)'); }
    R(px+11,py+14,4,2,'#2a2420');
  }else if(c.type==='wheel'){
    R(px+12,py+1,6,14,'#8d8776'); R(px+13,py+2,4,12,'#2a2420'); R(px+12,py+1,6,1,'#b9b3a3');
    R(px+9,py+7,8,2,IR); R(px+9,py+7,8,1,IRL); drawGear(px+7,py+8,5,t*(c.live?1.4:0.3));
  }else if(c.type==='spinner'&&c.v==='mule'){
    var wm=c.state==='работает';
    R(px,py+13,16,1,IRD); R(px,py+15,16,1,IRD);
    R(px,py+3,4,10,C.woodD); for(k=0;k<3;k++){ R(px+1,py+4+k*3,2,2,C.wool); }
    var mcx=px+5+(wm?Math.round(Math.sin(t*1.5)*2+2):2); R(mcx,py+5,8,1,C.woodL); R(mcx,py+11,8,2,C.wood);
    for(k=0;k<4;k++){ var msx=mcx+1+k*2; R(msx,py+6,1,5,IR); R(msx,py+8,1,3,C.yarn); }
    for(var mq=0;mq<3;mq++)R(px+4,py+5+mq*2,mcx-px-4,1,'#f2ead8'); R(mcx+1,py+13,2,2,C.ink); R(mcx+6,py+13,2,2,C.ink);
    status(c,px,py);
  }else if(c.type==='spinner'&&c.v==='frame'){
    var wf=c.state==='работает';
    R(px+1,py+2,1,13,C.woodD); R(px+14,py+2,1,13,C.woodD); R(px+1,py+2,14,1,C.woodL); R(px+1,py+14,14,1,C.woodD);
    for(k=0;k<3;k++){ R(px+3,py+3+k*2,10,1,k===1?IRL:IR); }
    for(k=0;k<4;k++){ var fx=px+3+k*3; R(fx,py+9,2,4,C.yarn); R(fx,py+9,2,1,'#c8e0a8'); R(fx,py+8,1,1,'#f2ead8'); }
    R(px+12,py+9,2,4,C.wood); circlePts(px+13,py+11,2,C.brass,0.6); var fa=t*(wf?6:0); R(Math.round(px+13+Math.cos(fa)*2),Math.round(py+11+Math.sin(fa)*2),1,1,C.ink); R(px+13,py+3,1,6,'#7a5230');
    status(c,px,py);
  }else if(c.type==='loom'&&c.v==='jacq'){
    var wj=c.state==='работает';
    R(px+3,py-6,10,7,C.woodD); R(px+3,py-6,10,1,C.woodL);
    var jo=wj?(t*4|0)%3:0; for(k=0;k<4;k++){ var jy=py-5+k*2; R(px+4,jy,8,1,'#e8d8b0'); for(var jd=0;jd<3;jd++)R(px+5+((jd*3+k+jo)%7),jy,1,1,C.ink); }
    for(k=4;k<12;k+=2)R(px+k,py+1,1,3,'#cfc4a8');
    R(px+1,py+2,2,13,C.woodD); R(px+13,py+2,2,13,C.woodD); R(px+1,py+2,14,2,C.wood); R(px+1,py+2,14,1,C.woodL);
    for(k=3;k<13;k++)R(px+k,py+4,1,4,k%2?'#f2ead8':'#cfc4a8');
    R(px+3,py+8,10,4,C.cloth); for(var jq=0;jq<3;jq++){ R(px+4+jq*3,py+9,1,1,'#f2ead8'); R(px+5+jq*3,py+10,1,1,'#f2ead8'); R(px+4+jq*3,py+11,1,1,'#f2ead8'); R(px+3+jq*3,py+10,1,1,'#f2ead8'); }
    R(px+4,py+14,3,1,C.woodL); R(px+9,py+14,3,1,C.woodL);
    status(c,px,py);
  }else if(c.type==='loom'&&c.v==='power'){
    var wp=c.state==='работает';
    R(px+1,py+2,2,13,IR); R(px+13,py+2,2,13,IR); R(px+1,py+2,14,2,IRD); R(px+1,py+2,14,1,IRL);
    for(k=3;k<13;k++)R(px+k,py+4,1,5,k%2?'#f2ead8':'#cfc4a8'); R(px+3,py+8,10,1,IRD);
    var psx=px+3+(wp?((t*18|0)%8):3); R(psx,py+7,3,1,C.brass);
    R(px+3,py+9,10,3,C.cloth); R(px+3,py+9,10,1,'#9cbde6'); R(px+3,py+11,10,1,'#4a6fa0');
    circlePts(px+13,py+12,2,IRL,0.5); var pa=t*(wp?8:0); R(Math.round(px+13+Math.cos(pa)*2),Math.round(py+12+Math.sin(pa)*2),1,1,C.ink);
    R(px+14,py,1,10,'#6b4423'); R(px+12,py,1,10,'#6b4423'); R(px+12,py,3,1,'#6b4423');
    status(c,px,py);
  }else if(c.type==='loom'&&c.v==='shuttle'){
    var ws=c.state==='работает';
    R(px+1,py+1,2,14,C.woodD); R(px+13,py+1,2,14,C.woodD); R(px+1,py+1,14,2,C.wood); R(px+1,py+1,14,1,C.woodL);
    for(k=3;k<13;k++)R(px+k,py+3,1,6,k%2?'#f2ead8':'#cfc4a8');
    R(px+3,py+8,10,1,C.woodD); R(px+1,py+7,3,3,'#4a3624'); R(px+12,py+7,3,3,'#4a3624'); R(px+1,py+7,3,1,C.woodL); R(px+12,py+7,3,1,C.woodL);
    var ssx=px+4+(ws?((t*14|0)%7):3); R(ssx,py+7,4,1,C.brass); R(ssx-1,py+7,1,1,C.ink); R(ssx+4,py+7,1,1,C.ink);
    R(px+8,py+3,1,3,'#a0784a'); R(px+7,py+3,3,1,C.brassD);
    R(px+3,py+10,10,2,C.cloth); R(px+3,py+10,10,1,'#9cbde6'); R(px+3,py+11,10,1,'#4a6fa0'); R(px+4,py+14,3,1,C.woodL); R(px+9,py+14,3,1,C.woodL);
    status(c,px,py);
  }else if(c.type==='spinner'){
    var w=c.state==='работает';
    R(px+1,py+13,14,2,C.woodD); R(px+1,py+3,1,11,C.woodD); R(px+14,py+3,1,11,C.woodD);
    R(px+1,py+3,14,1,C.woodL); R(px+2,py+8,12,1,C.wood);
    for(k=0;k<5;k++){ var sx=px+3+k*2+(k>2?1:0); R(sx,py+4,1,4,IR); R(sx,py+5,2,3,C.yarn); R(sx,py+5,1,1,'#c8e0a8'); }
    R(px+2,py+9,12,1,C.wool); R(px+2,py+10,12,1,'#d6c8a6');
    circlePts(px+5,py+12,2,C.woodL,0.5); var a=t*(w?6:0); R(Math.round(px+5+Math.cos(a)*2),Math.round(py+12+Math.sin(a)*2),1,1,C.ink); R(px+5,py+12,1,1,C.brass);
    R(px+9,py+11,5,1,C.woodD);
    status(c,px,py);
  }else if(c.type==='loom'){
    R(px+1,py+1,2,14,C.woodD); R(px+13,py+1,2,14,C.woodD); R(px+1,py+1,14,2,C.wood); R(px+1,py+1,14,1,C.woodL);
    for(k=3;k<13;k++)R(px+k,py+3,1,6,k%2?'#f2ead8':'#cfc4a8');
    R(px+3,py+8,10,1,C.woodD);
    var shx=px+3+(c.state==='работает'?((t*9|0)%8):3); R(shx,py+6,3,1,C.brass); R(shx-1,py+6,1,1,C.ink); R(shx+3,py+6,1,1,C.ink);
    R(px+3,py+9,10,3,C.cloth); R(px+3,py+9,10,1,'#9cbde6'); R(px+3,py+11,10,1,'#4a6fa0');
    R(px+4,py+14,3,1,C.woodL); R(px+9,py+14,3,1,C.woodL);
    status(c,px,py);
  }else if(c.type==='bleach'){
    R(px+2,py+1,12,1,C.woodD); R(px+2,py+1,1,6,C.woodD); R(px+13,py+1,1,6,C.woodD);
    for(k=0;k<3;k++){ R(px+4+k*3,py+2,2,5,'#f6f4ec'); R(px+4+k*3,py+6,2,1,'#dcdad0'); }
    var vat=function(vx,vy){ R(vx,vy,6,6,C.woodD); R(vx,vy,6,1,C.woodL); R(vx+1,vy+1,4,2,'#cfe8c8'); R(vx+1,vy+1,4,1,'#e8f6e2'); R(vx,vy+3,6,1,'#4a3624'); };
    vat(px+1,py+9); vat(px+9,py+9); var bb=c.state==='работает'?(t*3|0)%3:0; R(px+2+bb,py+9,1,1,'#fff'); R(px+11-bb,py+9,1,1,'#fff'); R(px+7,py+12,2,3,'#8cb27e');
    status(c,px,py);
  }else if(c.type==='gate'){
    R(px+1,py+14,12,1,C.woodD);
    var bale=function(bx,by){ R(bx,by,6,5,C.wool); R(bx,by,6,1,'#f6f0e0'); R(bx,by+4,6,1,'#cfc0a0'); R(bx+2,by,1,5,'#a0784a'); R(bx,by+2,6,1,'#a0784a'); };
    bale(px+1,py+9); bale(px+7,py+9); bale(px+4,py+4);
    R(px+13,py+1,1,10,C.woodD); R(px+11,py+1,3,1,C.woodD); R(px+11,py+2,1,3,IR); R(px+10,py+5,3,1,C.brass);
    R(px+12,py,4,4,C.ink); R(px+13,py+1,2,2,c.on?C.ok:'#777');
  }else if(c.type==='dock'){
    R(px+2,py+8,12,3,C.wood); R(px+2,py+8,12,1,C.woodL); R(px+2,py+10,12,1,C.woodD);
    R(px+1,py+7,1,4,C.woodD); R(px+14,py+6,2,1,C.woodD); R(px+13,py+7,1,2,C.woodD);
    circlePts(px+6,py+12,2,C.ink,0.6); R(px+6,py+12,1,1,C.brassD);
    R(px+3,py+4,7,4,C.cloth); R(px+3,py+4,7,1,'#9cbde6'); R(px+3,py+7,7,1,'#4a6fa0'); R(px+3,py+4,1,4,'#4a6fa0'); R(px+9,py+4,1,4,'#9cbde6');
    R(px+10,py+5,3,3,C.yarn); R(px+11,py+5,1,3,'#7ea05e');
    R(px,py,5,5,C.ink); R(px+1,py+1,3,3,c.auto===false?'#c0583f':'#86d06f');
  }else if(c.type==='wh'){
    R(px+1,py+1,1,15,C.woodD); R(px+14,py+1,1,15,C.woodD); R(px+1,py+1,14,1,C.woodL);
    R(px+1,py+7,14,1,C.woodD); R(px+1,py+14,14,1,C.woodD);
    for(k=0;k<3;k++){ var wx=px+2+k*4; R(wx,py+3,4,4,C.cloth); R(wx,py+3,4,1,'#9cbde6'); R(wx+1,py+4,2,2,'#4a6fa0'); }
    for(k=0;k<4;k++){ var wx2=px+2+k*3; R(wx2,py+9,2,5,C.yarn); R(wx2,py+9,2,1,'#c8e0a8'); R(wx2,py+11,2,1,'#7ea05e'); }
  }
}
function status(c,px,py){
  var lv=c.type==='spinner'?S.upS:c.type==='loom'?S.upL:0; for(var q=0;q<lv;q++){R(px+2+q*3,py+1,2,2,'#ffd35a');} var ly=c.type==='spinner'?S.upS2:c.type==='loom'?S.upL2:0; for(var q2=0;q2<ly;q2++){R(px+2+q2*3,py+4,2,2,'#7fd0ff');}
  var col=c.state==='работает'?'#86b06f':(c.state==='нет сырья'||c.state==='выход забит')?'#d6a843':'#c0583f';
  R(px+12,py+1,3,3,C.ink); R(px+13,py+2,1,1,col);
  if(c.busy){ var d=DEF[c.type]; R(px+2,py+15,12,1,C.ink); R(px+2,py+15,Math.round(12*c.prog/d.time),1,C.brass); }
}

