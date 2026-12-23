/* ---------- boot and loop ---------- */
function fit(){
  var st=document.getElementById('stage'), w=st.clientWidth, h=st.clientHeight, s=Math.max(0.5,Math.min(w/VW,h/VH));
  cvs.style.width=Math.round(VW*s)+'px'; cvs.style.height=Math.round(VH*s)+'px';
}
cvs=document.getElementById('g'); ctx=cvs.getContext('2d'); ctx.imageSmoothingEnabled=false;
S=load(); P=S.pl;
if(['village','home','yard','factory','casino'].indexOf(P.sc)<0||(P.sc==='factory'&&!S.hall)){P.sc='home';P.x=88;P.y=100;P.d=0;}
if(P.sc==='home'){ var hs=getScene('home'); if(hs.solid(Math.floor(P.x/T),Math.floor(P.y/T))){ P.x=152; P.y=120; P.d=0; } }
if(P.sc==='factory'){ var f0=getScene('factory'); P.x=f0.doorX*FT+FT/2; P.y=(f0.h-1)*FT-2; }
ensureGrid(); if(!S.cands||!S.cands.length)S.cands=[genCand(),genCand(),genCand()];
renderTools(); fit(); window.addEventListener('resize',fit); document.addEventListener('fullscreenchange',function(){setTimeout(fit,50);}); if(window.ResizeObserver)new ResizeObserver(fit).observe(document.getElementById('stage')); update();
applyStatic(); openDlg('title');
var last=performance.now(), uiT=0, saveT=0;
function frame(now){
  var dt=Math.min(0.1,(now-last)/1000); last=now; var t=now/1000;
  if(FADE){ FADE.t+=dt; if(!FADE.done&&FADE.t>=0.18){FADE.done=true; if(FADE.w)applyWarp(FADE.w);} if(FADE.t>=0.36)FADE=null; }
  if(MODE==='walk'&&!FADE)movePlayer(dt);
  if(MODE==='mini')updateMini(dt);
  if(ANIM)updateAnim(dt); else if(MODE==='walk'&&!FADE)houseAnimCheck();
  if(P.sc==='village'&&!FADE)updateNpcs(dt*2);
  faceHomePartner();
  if(!PENDING&&!DLG&&!ANIM){ accT+=dt*S.speed; var g=0; while(accT>=STEP&&g++<40&&!PENDING){step(STEP);accT-=STEP;} }
  if(PENDING&&MODE==='walk'&&!FADE){ PENDING=false; openDlg('summary'); }
  if(DLG==='guide')drawGuide(t);
  if(DLG==='cas')casDraw(t);
  if(DLG==='intro')drawIntro(t);
  var pr=document.getElementById('prompt'), txt='';
  if(MODE==='walk'&&!FADE){ var it=nearest(); if(it){ txt=(typeof it.label==='function'?it.label():it.label); txt='[E] '+tx(txt); } }
  if(txt!==lastPrompt){lastPrompt=txt;pr.textContent=tx(txt);pr.hidden=!txt;}
  ctrlTick();
  sndTick();
  uiT+=dt; saveT+=dt; if(uiT>=0.2){uiT=0;update();} if(saveT>=15){saveT=0;save();}
  drawWorld(t);
  if(MODE==='mini'&&M)drawMini(t);
  if(FADE){ var a=FADE.t<0.18?FADE.t/0.18:(0.36-FADE.t)/0.18; ctx.fillStyle='rgba(0,0,0,'+Math.max(0,Math.min(1,a)).toFixed(2)+')'; ctx.fillRect(0,0,VW,VH); }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
window.__fab={mapShot:function(n,t){ var sc=getScene(n), c=document.createElement('canvas'), o=[ctx,camX,camY,VW,VH,P.sc]; c.width=sc.w*(n==='factory'?FT:T); c.height=sc.h*(n==='factory'?FT:T); ctx=c.getContext('2d'); ctx.imageSmoothingEnabled=false; camX=0; camY=0; VW=c.width; VH=c.height; P.sc=n;
  try{ if(n==='village')drawVillage(sc,t||1); else if(n==='home')drawHome(sc,t||1); else if(n==='yard')drawYard(sc,t||1); else if(n==='casino')drawCasino(sc,t||1); else drawFactory(sc,t||1); } finally{ ctx=o[0]; camX=o[1]; camY=o[2]; VW=o[3]; VH=o[4]; P.sc=o[5]; } return c.toDataURL(); },
INV:INV,drS:drS,drChoose:drChoose,drView:drView,drAct:drAct,drCities:drCities,DRM:DRM,miWhy:function(c){return miWhy(c);},miLv:function(c){return miLv(c);},endDay:endDay,MKK:MKK,skipWhy:skipWhy,mgrCard:mgrCard,calLim:calLim,machN:machN,gravesMachN:gravesMachN,place:place,tx:tx,CAS:function(){return CAS;},casStart:casStart,casAct:casAct,casEnter:casEnter,casOpen:casOpen,raceTick:raceTick,diceEnd:diceEnd,getScene:getScene,loanBest:loanBest,LOANS:LOANS,wCredit:wCredit,taxDay:taxDay,TAX:TAX,bkEntry:bkEntry,hwTick:hwTick,hwState:hwState,woolEraK:woolEraK,upkeepDay:upkeepDay,fabCap:fabCap,HWON:HWON,lastSum:function(){return LASTSUM;},gSwap:gSwap,withOther:withOther,applyWarp:applyWarp,dims:dims,LANDC:LANDC,skipSell:function(l){skipSell(l);},setLand:function(){S.land=2;S.hall=1;ensureGrid();},invVisitor:function(){return invVisitor();},invTalk:function(){invTalk();},invRivMul:function(){return invRivMul();},evForce:function(i){evForce(i);},evPick:function(i,w){evPick(i,w);},evBuild:function(w){return evBuild(w);},get LS(){return LASTSUM;},diarySkip:function(n){diarySkip(n);},calS:function(){return calS();},skipWhy:function(n){return skipWhy(n);},machN:function(){return machN();},ordS:function(){return ordS();},ordNewDay:function(){ordNewDay();},ordDay:function(){ordDay();},ordAccept:function(i){ordAccept(i);},ordDeliver:function(i,p){ordDeliver(i,p);},crsTake:function(k){crsTake(k);},crsPrice:function(k){return crsPrice(k);},crsWhy:function(k){return crsWhy(k);},rivalDay:function(r){rivalDay(r);},rivalEvent:function(){rivalEvent();},rivalBuy:function(){rivalBuy();},loveMorning:function(){loveMorning();},get S(){return S;},get P(){return P;},step:step,place:place,startSpin:startSpin,startWeave:startWeave,spinPress:spinPress,weaveKey:weaveKey,
  SND:SND,MUS:MUS,startSpin:startSpin,startWeave:startWeave,startShear:startShear,weaveKey:weaveKey,get M(){return M;},get MODE(){return MODE;},openDlg:openDlg,tp:function(sc,x,y){P.sc=sc;P.x=x;P.y=y;renderTools();},press:pressAct,getScene:getScene,openNpc:openNpc,get NPCS(){return NPCS;},eatFood:eatFood,enMax:enMax,nightLock:nightLock,mkBuyPrice:mkBuyPrice,compVol:compVol,youVol:youVol,mkShare:mkShare,rivalBuy:rivalBuy,rivalAhead:rivalAhead,rivalPrice:rivalPrice,mkAct:mkAct,mkBuyWhy:mkBuyWhy,mkOpen:mkOpen,invS:invS,invReady:invReady,invStage:invStage,MKC:MKC,mkS:function(){return mkS();},mkDay:function(ds){return mkDay(ds);},mkNat:function(){return mkNat();},mkShip:function(c,p,n){return mkShip(c,p,n);},get camX(){return camX;},get camY(){return camY;},renderTools:renderTools,startSpin:startSpin,startWeave:startWeave,drawSit:drawSit,startOwnShear:startOwnShear,gateOK:gateOK,dockAuto:dockAuto,fedNow:fedNow,goToBed:goToBed,relLevel:relLevel,talkNpc:talkNpc,giveNpc:giveNpc};

})();
