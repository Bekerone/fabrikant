/* ---------- mini-games ---------- */
function setHint(txt){ var e=document.getElementById('hint'); e.className='hint'+(M?' low':''); e.textContent=tx(txt)||''; e.hidden=!txt; }
function exitMini(){ var dm=M&&M.demo; if(dm)invDemoEnd(M); M=null; MODE='walk'; setHint(''); if(dm)invAfterDemo(); }
function startSpin(){ if(nightLock()){ say(T2('Уже поздно: прясть и ткать сегодня нельзя. Отдохните и продолжите завтра.','It is late: no spinning or weaving today. Rest and carry on tomorrow.')); return; }
  if(S.wool<needOf('spinner')){say('Нужно хотя бы '+needOf('spinner')+' шерсти. Купите её у торговца на площади.');return;}
  if(S.stock.yarn>=stockCap()){say('Лавка забита пряжей. Подождите, пока продастся.');return;}
  if(!enOK())return; spendEn(4);
  var R6=(S.buffs.fast>0?4:6)-(homeHas('frame')?1:0);
  M={type:'spin',rounds:R6,beat:0,hits:0,res:[],m:0,dir:1,spd:0.92*(1-0.08*S.upS),zc:0.5,zw:0.21*(1+bonus('spinZ')+skv('spinZ')+0.05*S.upS)*(homeHas('frame')?INVK.frameHand:1)*(homeHas('mule')?1.1:1)+(S.buffs.sharp>0?0.06:0),over:false,t:0,flash:0,fc:'#86b06f',endT:0};
  spinZone(); MODE='mini'; setHint('Прялка: нажмите E, пробел или коснитесь экрана, когда ползунок в зелёной зоне. Нужно попыток: '+R6+'.');
}
function spinZone(){ M.zc=rnd(0.2,0.8); }
function spinPress(){
  var hit=Math.abs(M.m-M.zc)<=M.zw/2; M.res.push(hit); if(hit)M.hits++;
  M.beat++; M.flash=0.3; M.fc=hit?'#86b06f':'#c0583f'; M.spd+=0.12; M.zw=Math.max(0.10,M.zw-0.025); spinZone();
  setHint('Прялка: попаданий '+M.hits+' из '+M.beat+'.');
  if(M.beat-M.hits>=Math.ceil(M.rounds/2)&&M.beat<M.rounds+1&&M.hits<M.rounds){
    var lost=Math.min(2,S.wool); S.wool-=lost; S.ds.exp.wool+=0; skState().streak=0; M.over=true; M.endT=2.4;
    setHint(T2('Нить порвалась, пряжа не получилась: потеряно шерсти '+lost+'. Нажмите, чтобы продолжить.','The thread snapped and the batch is ruined: '+lost+' wool lost. Press to continue.')); note(T2('Прялка: провал, потеряно шерсти '+lost+'.','Spinning failed: lost '+lost+' wool.')); return;
  }
  if(M.beat>=M.rounds){
    if(skGold())M.hits=M.rounds;
    var n=M.hits>=M.rounds?3:M.hits>=Math.ceil(M.rounds*2/3)?2:M.hits>=Math.ceil(M.rounds/3)?1:0;
    n+=skResult(n===3);
    n+=handExtra('y',n,S.upS2);
    n=Math.min(n,Math.floor(S.wool/needOf('spinner')),stockCap()-S.stock.yarn); S.wool-=(skHas('m5')&&Math.random()<0.1)?0:needOf('spinner')*n; S.stock.yarn+=n; S.ds.made.yarn+=n; handMade('yarn',n); if(homeHas('mule')){ var fy=0; for(var q=0;q<n;q++)if(Math.random()<1/3)fy++; if(fy){ fineS().yarn+=fy; fineClamp(); } }
    M.over=true; M.endT=2.2; setHint(n?'Готово: +'+n+' пряжи ('+M.hits+'/'+M.rounds+'). Нажмите, чтобы продолжить.':'Нить порвалась ('+M.hits+'/'+M.rounds+'). Пряжи нет, шерсть цела.');
    if(n)note('Напрядено пряжи: '+n+'.');
  }
}
function handExtra(k,n,lv){ if(n<=0||!lv)return 0; var h=S.hb||(S.hb={y:0,c:0}); h[k]+=0.2*lv; if(h[k]>=0.999){ h[k]-=1; return 1; } return 0; }
function startWeave(){ if(nightLock()){ say(T2('Уже поздно: прясть и ткать сегодня нельзя. Отдохните и продолжите завтра.','It is late: no spinning or weaving today. Rest and carry on tomorrow.')); return; }
  if(!S.rep.loom){say('Станок сломан. Почините его: ящик с инструментами в доме.');return;}
  if(S.stock.yarn<needOf('loom')){say('Нужно хотя бы '+needOf('loom')+' пряжи. Напрядите её у прялки.');return;}
  if(S.stock.cloth>=stockCap()){say('Лавка забита тканью. Подождите, пока продастся.');return;}
  if(!enOK())return; spendEn(6);
  var R8=(S.buffs.fast>0?6:8)-(homeHas('shuttle')?1:0)-(homeHas('power')?1:0);
  M={type:'weave',rounds:R8,sharp:S.buffs.sharp>0,idx:0,hits:0,state:'wait',delay:0.4,dirn:'l',t:0,limit:0.8,cloth:[],px:160,tx:160,over:false,flash:0,fc:'#86b06f',endT:0};
  MODE='mini'; setHint('Станок: жмите ← или → (A или D), как показывает стрелка. Нужно проходов челнока: '+R8+'.');
}
function weaveResolve(ok){
  sfx('loom',ok?0:0.8); M.cloth.push(ok); if(ok)M.hits++; M.idx++; M.tx=ok?(M.dirn==='l'?100:220):160; M.flash=0.3; M.fc=ok?'#86b06f':'#c0583f'; M.state='wait'; M.delay=0.2;
  setHint('Станок: удачных проходов '+M.hits+' из '+M.idx+'.');
  if(M.idx-M.hits>=Math.ceil(M.rounds/2)&&M.hits<M.rounds-1){
    var lost=Math.min(2,S.stock.yarn); S.stock.yarn-=lost; skState().streak=0; M.over=true; M.state='done'; M.endT=2.4;
    setHint(T2('Полотно перепутано, ткань не получилась: потеряно пряжи '+lost+'. Нажмите, чтобы продолжить.','The weave is tangled and the batch is ruined: '+lost+' yarn lost. Press to continue.')); note(T2('Станок: провал, потеряно пряжи '+lost+'.','Loom failed: lost '+lost+' yarn.')); return;
  }
  if(M.idx>=M.rounds){
    if(skGold())M.hits=M.rounds;
    var n=M.hits>=M.rounds-1?3:M.hits>=Math.ceil(M.rounds*0.6)?2:M.hits>=Math.ceil(M.rounds*0.35)?1:0;
    n+=skResult(n===3);
    n+=handExtra('c',n,S.upL2);
    n=Math.min(n,Math.floor(S.stock.yarn/needOf('loom')),stockCap()-S.stock.cloth); fineClamp(); var fu=Math.min(fineS().yarn,needOf('loom')*n), fc=Math.floor(fu/needOf('loom')); fineS().yarn-=fu; fineS().cloth+=fc; S.stock.yarn-=needOf('loom')*n; S.stock.cloth+=n; S.ds.made.cloth+=n; handMade('cloth',n);
    M.over=true; M.state='done'; M.endT=2.2; setHint(n?'Готово: +'+n+' ткани ('+M.hits+'/'+M.rounds+'). Нажмите, чтобы продолжить.':'Полотно перепутано ('+M.hits+'/'+M.rounds+'). Ткани нет, пряжа цела.');
    if(n)note('Соткано ткани: '+n+'.');
  }
}
function weaveKey(k){ if(M&&M.type==='weave'&&M.state==='prompt')weaveResolve(k===M.dirn); }
function updateMini(dt){
  M.t+=dt; M.flash=Math.max(0,M.flash-dt);
  if(M.over){ M.endT-=dt; if(M.endT<=0)exitMini(); return; }
  if(M.type==='cook'){ updateCook(dt); return; }
  if(M.type==='spin'||M.type==='repair'||M.type==='shear'){ M.m+=M.dir*M.spd*dt; if(M.m>=1){M.m=1;M.dir=-1;} if(M.m<=0){M.m=0;M.dir=1;} }
  else{
    M.px+=(M.tx-M.px)*Math.min(1,dt*10);
    if(M.state==='wait'){ M.delay-=dt; if(M.delay<=0){M.state='prompt';M.dirn=Math.random()<0.5?'l':'r';M.t=0;M.limit=(Math.max(0.34,0.8-0.08*M.idx)+(M.sharp?0.25:0))*(1+skv('weaveZ'))*(homeHas('shuttle')?INVK.shuttleWeave:1)*(1+0.08*S.upL);M.tx=160;} }
    else if(M.state==='prompt'){ if(M.t>M.limit)weaveResolve(false); }
  }
}
function drawMini(now){
  ctx.fillStyle='rgba(8,6,4,0.8)'; ctx.fillRect(0,0,VW,VH);
  R(24,12,272,168,'#3a2c1e'); R(26,14,268,164,'#5a432b'); R(30,18,260,156,'#2b2016');
  var i;
  if(M.type==='spin'){
    var cx=92, cy=84, a=M.t*(1.5+M.hits*1.2);
    circlePts(cx,cy,34,C.woodL,0.025); circlePts(cx,cy,33,C.wood,0.025); circlePts(cx,cy,32,C.woodD,0.025);
    for(i=0;i<6;i++){ var aa=a+i*1.047; for(var q=2;q<32;q++)R(Math.round(cx+Math.cos(aa)*q),Math.round(cy+Math.sin(aa)*q),1,1,C.wood); }
    R(cx-4,cy-4,8,8,C.brass); R(cx-2,cy-2,4,4,C.ink);
    if(S.upS>0)circlePts(cx,cy,33,S.upS>=3?'#e0b04a':'#b88a50',0.03);
    for(i=0;i<(S.upS2||0);i++)R(cx-5+i*4,cy+7,3,3,'#7fd0ff');
    if(homeHas('frame')){ R(110,cy+36,150,8,'#2f5d80'); R(110,cy+36,150,2,'#5a9bc9'); for(i=0;i<6;i++)R(116+i*24+Math.floor(M.t*14)%10,cy+39,8,1,'#8cc4e8'); for(i=0;i<3;i++){ R(228,cy-18+i*9,12,6,'#d9c7a0'); R(228,cy-18+i*9,12,1,'#fff4d6'); } }
    R(150,cy+30,70,4,C.woodD); R(205,cy-26,6,58,C.wall); R(198,cy-30,20,14,C.yarn);
    var th=1+M.hits; R(cx+30,cy-1,205-cx-30,1+(th>3?1:0),C.yarn);
    R(198,cy-30,20,3,'#b8d898');
    for(i=0;i<M.rounds;i++){ var col=i<M.res.length?(M.res[i]?'#86b06f':'#c0583f'):'#4a3c2c'; R(60+i*16,34,12,8,C.ink); R(61+i*16,35,10,6,col); }
    R(60,138,200,16,C.ink); R(62,140,196,12,'#3a2c1e');
    R(62+(M.zc-M.zw/2)*196,140,M.zw*196,12,'#4f9140'); R(62+(M.zc-M.zw/2)*196,140,M.zw*196,2,'#7ab560');
    R(60+M.m*196,135,4,22,M.flash>0?M.fc:'#f0d890');
  }else if(M.type==='repair'){ drawRepair();
  }else if(M.type==='shear'){ drawShear();
  }else if(M.type==='cook'){ drawCook();
  }else{
    for(i=0;i<31;i++){R(80+i*5,52,1,70,'#d8c7a0');}
    R(74,48,172,6,C.woodD); R(74,122,172,6,C.woodD); R(70,44,6,90,C.wood); R(244,44,6,90,C.wood);
    for(i=0;i<M.cloth.length;i++){ var y=116-i*8; if(M.cloth[i]){R(80,y,152,6,i%2?'#6f9bd6':'#8cb2e4');R(80,y+5,152,1,'#4a6fa0');}else{R(80,y,152,2,'#c0583f');} }
    if(S.upL>0){ var gc=S.upL>=3?'#e0b04a':'#b88a50'; R(70,44,6,6,gc); R(244,44,6,6,gc); R(70,128,6,6,gc); R(244,128,6,6,gc); }
    for(i=0;i<(S.upL2||0);i++)R(150+i*8,56,6,3,'#7fd0ff');
    if(homeHas('shuttle')){ var sx=Math.round(M.px); R(sx-18,38,36,7,C.ink); R(sx-17,39,34,5,'#d9a441'); R(sx-17,39,34,1,'#f2d98a'); R(sx-20,40,3,3,C.brass); R(sx+17,40,3,3,C.brass); R(sx-9,41,18,1,C.yarn); }
    else { R(Math.round(M.px)-14,38+0,28,7,C.ink); R(Math.round(M.px)-13,39,26,5,C.woodL); R(Math.round(M.px)-9,41,18,1,C.yarn); }
    for(i=0;i<M.rounds;i++){ var c2=i<M.cloth.length?(M.cloth[i]?'#86b06f':'#c0583f'):'#4a3c2c'; R(80+i*20,22,14,8,C.ink); R(81+i*20,23,12,6,c2); }
    if(M.state==='prompt'){
      var u=1-M.t/M.limit, rr=8+u*22; circlePts(160,86,rr,'#f0d890',0.08); circlePts(160,86,8,'#86b06f',0.2);
      var d=M.dirn==='l'?-1:1; R(160-d*8,84,16,4,'#f0d890'); for(i=0;i<7;i++){R(160+d*(8-i)-1+ (d>0?0:0),86-i,2,1+i*2,'#f0d890');}
    }
    R(100,150,36,18,C.ink); R(102,152,32,14,M.dirn==='l'&&M.state==='prompt'?'#d09a3a':'#5a432b'); R(184,150,36,18,C.ink); R(186,152,32,14,M.dirn==='r'&&M.state==='prompt'?'#d09a3a':'#5a432b');
    R(113,158,10,2,'#eadfc6'); R(113,157,2,4,'#eadfc6'); R(197,158,10,2,'#eadfc6'); R(205,157,2,4,'#eadfc6');
  }
  if(M.flash>0){ ctx.globalAlpha=M.flash; R(30,18,260,4,M.fc); ctx.globalAlpha=1; }
}

