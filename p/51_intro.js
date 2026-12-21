/* ---------- intro story and tutorial slides ---------- */
var IS=0, IT0=0;
function igrass(){ for(var y=0;y<12;y++)for(var x=0;x<20;x++)drawGrass(x,y,x*T,y*T); }
function ipath(x0,y0,x1,y1){ for(var y=y0;y<=y1;y++)for(var x=x0;x<=x1;x++)drawPath(x,y,x*T,y*T,null); }
function itint(rgb,a){ if(a>0.01){ ctx.fillStyle='rgba('+rgb+','+a.toFixed(2)+')'; ctx.fillRect(0,0,VW,VH); } }
function ikey(x,y,w){ R(x,y+2,w,12,'#0008'); R(x,y,w,12,'#eadfc6'); R(x+1,y+1,w-2,10,'#cdbf9e'); }
function dstall(px,py){
  R(px+2,py+27,80,5,'rgba(0,0,0,0.25)'); R(px,py+14,80,18,C.wood); R(px,py+14,80,3,C.woodL); R(px+2,py+20,76,1,C.woodD);
  for(var i=0;i<80;i+=8){R(px+i,py+2,8,12,(i/8)%2?'#f2ead8':'#b5433a');} R(px,py+13,80,2,'#7e2f28');
  ico('wool',px+4,py+4,12); ico('yarn',px+16,py+4,12); ico('cloth',px+58,py+4,12);
}
function dpanel(){ ctx.fillStyle='#14100c'; ctx.fillRect(0,0,VW,VH); R(24,12,272,168,'#3a2c1e'); R(26,14,268,164,'#5a432b'); R(30,18,260,156,'#2b2016'); }
function dSpinDemo(t){
  dpanel(); var cx=92, cy=96, a=t*3, i;
  circlePts(cx,cy,34,C.woodL,0.025); circlePts(cx,cy,33,C.wood,0.025); circlePts(cx,cy,32,C.woodD,0.025);
  for(i=0;i<6;i++){ var aa=a+i*1.047; for(var q=2;q<32;q++)R(Math.round(cx+Math.cos(aa)*q),Math.round(cy+Math.sin(aa)*q),1,1,C.wood); }
  R(cx-4,cy-4,8,8,C.brass); R(cx-2,cy-2,4,4,C.ink); R(205,cy-26,6,58,C.wall); R(198,cy-30,20,14,C.yarn); R(cx+30,cy-1,205-cx-30,1,C.yarn);
  var m=0.5+0.5*Math.sin(t*1.8), zc=0.62, zw=0.24, hit=Math.abs(m-zc)<=zw/2;
  R(60,138,200,16,C.ink); R(62,140,196,12,'#3a2c1e'); R(62+(zc-zw/2)*196,140,zw*196,12,'#4f9140'); R(62+(zc-zw/2)*196,140,zw*196,2,'#7ab560');
  R(60+m*196,135,4,22,hit?'#86b06f':'#f0d890');
  for(i=0;i<6;i++){ R(60+i*16,34,12,8,C.ink); R(61+i*16,35,10,6,i<3?'#86b06f':'#4a3c2c'); }
}
function dWeaveDemo(t){
  dpanel(); var i, cyc=t%2.4, u=1-Math.min(1,cyc/1.4), n=Math.floor(t/2.4)%5, dirn=(Math.floor(t/2.4)%2)?1:-1;
  for(i=0;i<31;i++){R(80+i*5,52,1,70,'#d8c7a0');}
  R(74,48,172,6,C.woodD); R(74,122,172,6,C.woodD); R(70,44,6,90,C.wood); R(244,44,6,90,C.wood);
  for(i=0;i<n;i++){ R(80,116-i*8,152,6,i%2?'#6f9bd6':'#8cb2e4'); R(80,121-i*8,152,1,'#4a6fa0'); }
  var px=160+dirn*(cyc>1.4?60:0); R(px-14,38,28,7,C.ink); R(px-13,39,26,5,C.woodL);
  if(cyc<1.4){ var rr=8+u*22; circlePts(160,86,rr,'#f0d890',0.08); circlePts(160,86,8,'#86b06f',0.2);
    var d=dirn; R(160-d*8,84,16,4,'#f0d890'); for(i=0;i<7;i++){R(160+d*(8-i)-1,86-i,2,1+i*2,'#f0d890');} }
  R(100,150,36,18,C.ink); R(102,152,32,14,dirn<0&&cyc<1.4?'#d09a3a':'#5a432b'); R(184,150,36,18,C.ink); R(186,152,32,14,dirn>0&&cyc<1.4?'#d09a3a':'#5a432b');
}
function dSteps(t){
  dpanel();
  var i;
  for(i=0;i<6;i++){
    var ox=48+(i%3)*78, oy=26+Math.floor(i/3)*78, act=Math.floor(t*1.2)%6===i, bx=0, by=0;
    ctx.save(); ctx.translate(ox,oy); ctx.scale(2,2);
    R(bx-1,by-1,36,36,act?'#8a6a3c':'#4a3a28'); R(bx,by,34,34,'#2a261e');
    if(i===0){ R(bx+7,by+5,20,24,'#e8d8a8'); R(bx+10,by+10,14,2,'#4a6fa0'); R(bx+10,by+15,10,2,'#4a6fa0'); R(bx+10,by+20,14,2,'#4a6fa0'); }
    if(i===1){ R(bx+2,by+2,30,30,C.g2); for(var k=0;k<4;k++){R(bx+2+k*9,by+2,2,6,C.woodD);R(bx+2+k*9,by+26,2,6,C.woodD);} R(bx+2,by+4,30,1,C.woodL); R(bx+2,by+28,30,1,C.woodL); }
    if(i===2){ R(bx+4,by+14,26,18,C.br1); R(bx+4,by+14,26,2,C.brm); R(bx+6,by+6,5,10,C.br2); R(bx+14,by+22,6,10,C.woodD); smoke(bx+8,by+6,t); }
    if(i===3){ drawWaterWheel(bx+17,by+17,t,11); }
    if(i===4){ drawChar(palFor(2),0,t*3,bx+17,by+30); }
    if(i===5){ var sp=mk('spinner'); sp.state='работает'; sp.busy=true; sp.prog=(t*0.9%1)*3; drawCell(sp,0,0,bx+9,by+9,t); }
    ctx.restore();
  }
}
var INTRO=[
  {title:'Англия, 1800 год',tag:'История',
   txt:'Паровые машины и водяные колёса меняют страну. Там, где раньше пряли вручную, теперь грохочут фабрики, а деревни пустеют. Ваша семья веками жила прядением, но этой весной дела идут хуже, чем когда-либо.',
   draw:function(t){ igrass(); ipath(9,0,10,11); for(var i=0;i<6;i++)drawTree(15+(i%3)*2,1+Math.floor(i/3)*7,0.3*i%1);
     var d=[]; d.push({y:8*T,f:function(){drawHouse(3,3,6,5,{door:2,wall:C.wall,chim:true,sign:'#e9ddc0'},t);}});
     var wx=9.5*T+((t*10)%60)-6; d.push({y:11*T,f:function(){drawChar('player',2,t*3,wx,11*T);}}); d.sort(function(a,b){return a.y-b.y;}); d.forEach(function(o){o.f();});
     itint('240,150,60',0.32+0.1*Math.sin(t)); }},
  {title:'Всё, что у вас есть',tag:'История',
   txt:'От деда вам достался полуразрушенный дом с задним двориком, старая прялка, мешок шерсти и 15 фунтов. Крыша течёт, пол гниёт, а ткацкий станок сломан. Но прялка ещё крутится. Соседи говорят, что ручной труд больше не прокормит. А в большом городе строят фабрики, и их хозяева быстро богатеют.',
   draw:function(t){ igrass(); ipath(0,10,19,10); drawHouse(0,4,5,4,{door:2,wall:C.wall,chim:true},t);
     drawFactoryBld(11,3,8,5,4,t); drawWaterWheel(19*T+4,6*T,t,10); drawChar('player',2,t*3,6*T+((t*14)%90),11*T); }},
  {title:'Ваша мечта',tag:'История',
   txt:'Вы решили стать фабрикантом. Сначала заработайте руками, потом купите чертежи станков, участок и здание. Наймите рабочих, запустите колесо, а там и до торговли по всей Англии недалеко.',
   draw:function(t){ igrass(); ipath(0,7,19,8); drawHouse(0,2,5,4,{door:2,wall:C.wall,chim:true},t); drawFactoryBld(11,1,8,5,4,t);
     for(var i=0;i<3;i++){ var ax=5*T+8+((t*30+i*28)%80); R(ax,7*T+4,4,8,C.brass); R(ax+4,7*T+2,2,12,C.brass); R(ax+6,7*T+4,2,8,C.brass); }
     for(var k=0;k<4;k++){ var u=((t*0.5+k/4)%1); R(13*T+k*28,5*T-u*40,5,5,'#f0c24a'); R(13*T+k*28+1,5*T-u*40+1,3,3,'#c58a22'); } }},
  {title:'Как ходить',tag:'Обучение',
   txt:'Ходите клавишами <b>W A S D</b> или стрелками (на телефоне есть кнопки на экране). Подойдите к чему-нибудь, и внизу появится подсказка. Нажмите <b>E</b> или пробел, чтобы действовать.',
   draw:function(t){ igrass(); ipath(0,7,19,8); dstall(13*T,3*T); var near=((t*20)%200)>100;
     var x=20+((t*30)%190); drawChar('merchant',0,0,15*T+8,5*T+13); drawChar('player',2,t*3,x,9*T);
     if(x>150){ ikey(x-6,9*T-34,12); } }},
  {title:'Прядение',tag:'Обучение',
   txt:'Дома подойдите к прялке и нажмите <b>E</b>. Нажимайте <b>E</b>, когда ползунок в зелёной зоне. Чем точнее, тем больше пряжи. Из 2 шерсти получается 1 пряжа.',draw:dSpinDemo},
  {title:'Ремонт дома',tag:'Обучение',
   txt:'Дом деда разваливается. Купите доски, гвозди и черепицу в строительном магазине слева от рынка. Потом подойдите к ящику с инструментами в доме и забивайте гвозди в мини-игре. Или наймите мастера за деньги. Сначала почините ткацкий станок, потом крышу, пол и забор на заднем дворе.',
   draw:function(t){ igrass(); ipath(0,10,19,10); drawHouse(1,4,6,5,{door:2,wall:C.wall,chim:true},t); drawShop(11,4,t);
     drawChar('player',2,t*3,6*T+((t*14)%90),11*T);
     var hy=(Math.floor(t*3)%2)?66:44; R(150,90,5,2,'#b0b0b0'); R(150,hy,24,10,'#5a5a64'); R(174,hy+3,22,5,C.woodL); }},
  {title:'Ткачество',tag:'Обучение',
   txt:'Рядом стоит ткацкий станок. Жмите <b>←</b> или <b>→</b>, как показывает стрелка, пока кольцо сжимается. Из 2 пряжи получается 1 ткань. Сначала станок нужно починить.',draw:dWeaveDemo},
  {title:'Торговля',tag:'Обучение',
   txt:'Выйдите на площадь к торговцу. Там вы покупаете шерсть и продаёте пряжу и ткань, выбирая количество. Цена падает с каждой проданной штукой, поэтому продавайте понемногу. Рынок обновляется в конце дня.',
   draw:function(t){ igrass(); ipath(0,8,19,9); for(var y=1;y<8;y++)for(var x=4;x<16;x++)drawStone(x,y,x*T,y*T); dstall(7*T,2*T); drawChar('merchant',0,0,9*T+8,4*T+13);
     var n=Math.floor(t*2)%9; for(var i=0;i<9;i++){ var h=Math.round(20*Math.max(0.3,1-0.07*i)); R(20+i*8,176-h,6,h,i<=n?'#d09a3a':'#4a3c2c'); R(20+i*8,176,6,1,'#8a6a3c'); }
     R(20,150,4,4,'#f0c24a'); }},
  {title:'День и сон',tag:'Обучение',
   txt:'Время идёт само: час длится минуту. Когда закончите дела, ложитесь в кровать дома, и наступит новый день с итогами. В полночь вы заснёте сами. Следите за часами в углу экрана.',
   draw:function(t){ igrass(); ipath(9,8,10,11); drawHouse(5,3,6,5,{door:2,wall:C.wall,chim:true},t);
     var f=(t%10)/10, ang=Math.PI*f, sx=Math.round(160-Math.cos(ang)*120), sy=Math.round(60-Math.sin(ang)*44); R(sx-6,sy-6,12,12,f<0.75?'#ffd35a':'#e8e8f0'); R(sx-4,sy-4,8,8,f<0.75?'#fff0a0':'#ffffff');
     itint(f>0.7?'25,20,70':'240,150,60',Math.max(0,(f-0.5))*0.9); }},
  {title:'Дорога к фабрике',tag:'Обучение',
   txt:'Цели подсказывает строка вверху, а новости читайте в «Вестнике». Путь такой: чертёж прялки, участок и здание в конторе, водяное колесо, рабочие и станки. Внутри фабрики есть «Справка» с анимациями.',draw:dSteps}
];
function dIntro(){
  var s=INTRO[IS], dots=INTRO.map(function(x,i){return '<span class="dot'+(i===IS?' on':'')+'"></span>';}).join('');
  return '<div class="dhead"><span class="tag">'+s.tag+' · '+(IS+1)+' из '+INTRO.length+'</span><button class="btn" data-act="iskip">Пропустить</button></div>'+
    '<canvas id="icv" width="320" height="192"></canvas><div class="itext"><h2>'+s.title+'</h2><p>'+s.txt+'</p></div>'+
    '<div class="dhead"><div class="dots">'+dots+'</div><div class="row">'+(IS>0?'<button class="btn" data-act="iprev">Назад</button>':'')+
    '<button class="btn pri" data-act="inext">'+(IS===INTRO.length-1?'Начать игру':'Продолжить')+'</button></div></div>';
}
function drawIntro(now){
  var cv=document.getElementById('icv'); if(!cv)return; var g=cv.getContext('2d'); g.imageSmoothingEnabled=false;
  var main=ctx; ctx=g; camX=0; camY=0; INTRO[IS].draw(Math.max(0,now-IT0)); ctx=main;
}
function introGo(n){ IS=Math.max(0,Math.min(INTRO.length-1,n)); IT0=performance.now()/1000; renderDlg(); }
