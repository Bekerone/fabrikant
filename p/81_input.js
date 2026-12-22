/* ---------- player, scenes, input ---------- */
var keys={}, vk={}, FADE=null, lastPrompt='';
function goToBed(forced){
  if(M){M=null;setHint('');} if(DLG&&DLG!=='summary'){DLG='';document.getElementById('dlg').hidden=true;} MODE='walk';
  endDay(); FADE={t:0,w:{to:'home',sx:232,sy:88,d:0},done:false};
  if(forced)note('Наступила полночь, вы заснули от усталости.');
}
function sleep(){ goToBed(false); }
function inp(){ return {l:keys.ArrowLeft||keys.KeyA||vk.l,r:keys.ArrowRight||keys.KeyD||vk.r,u:keys.ArrowUp||keys.KeyW||vk.u,d:keys.ArrowDown||keys.KeyS||vk.d}; }
function canStand(sc,x,y){
  var pts=[[x-4,y-1],[x+4,y-1],[x-4,y-5],[x+4,y-5]];
  for(var i=0;i<4;i++){ if(sc.solid(Math.floor(pts[i][0]/TS()),Math.floor(pts[i][1]/TS())))return false; }
  return true;
}
function movePlayer(dt){
  var sc=getScene(P.sc), k=inp(), ix=(k.r?1:0)-(k.l?1:0), iy=(k.d?1:0)-(k.u?1:0), jrun=false;
  if(ix||iy)PATH=null;
  else if(JOY.on&&JOY.m>0.18){ ix=JOY.x; iy=JOY.y; jrun=JOY.m>0.9; }
  else if(PATH){ var pv=pathStep(dt); if(pv){ ix=pv[0]; iy=pv[1]; } }
  if(!ix&&!iy){P.w=0;return;}
  var run=(keys.ShiftLeft||keys.ShiftRight||vk.run||jrun)&&S.en>0, len=Math.sqrt(ix*ix+iy*iy), sp=(P.sc==='village'?1.3:1)*(run?100:64)*(S.en>0?1:0.55)*dt, dx=ix/len*sp, dy=iy/len*sp;
  if(Math.abs(ix)>=Math.abs(iy)&&ix)P.d=ix>0?2:3; else P.d=iy>0?0:1;
  if(canStand(sc,P.x+dx,P.y))P.x+=dx;
  if(canStand(sc,P.x,P.y+dy))P.y+=dy;
  P.w+=dt*(run?4.5:3); if(run&&P.sc!=='factory')spendEn(0.1*sp/16,true);
  var tx=Math.floor(P.x/TS()), ty=Math.floor((P.y-1)/TS());
  for(var i=0;i<sc.warps.length;i++){ var w=sc.warps[i]; if(w.x===tx&&w.y===ty&&(!w.req||w.req())&&!FADE){FADE={t:0,w:w,done:false};break;} }
}
function applyWarp(w){
  if(w.to==='factory'&&S.wantG&&!S.inG){ gSwap(); say(T2('Бывшая фабрика Грейвса: стройте здесь так же, как у себя. Рабочие общие.','The former Graves mill: build here just like at home. Workers are shared.')); } S.wantG=0;
  if(w.to!=='factory'&&S.inG)gSwap();
  P.sc=w.to;
  if(w.to==='factory'){ var f=getScene('factory'); P.x=f.doorX*FT+FT/2; P.y=(f.h-1)*FT-2; P.d=1; }
  else{ P.x=w.sx; P.y=w.sy; P.d=w.d; }
  HOV=null; renderTools(); save();
  if(P.sc==='factory'){ calTick(); }
  if(P.sc==='factory'&&!S.seenGuide){ S.seenGuide=true; openDlg('guide'); }
  else if(P.sc==='factory'&&S.cal&&S.cal.broken)openDlg('mrepair');
  else if(P.sc==='village'&&S.cal&&S.cal.ev&&!DLG)openDlg('event');
}
function nearest(){
  var sc=getScene(P.sc), best=null, bd=1e9;
  sc.inter.forEach(function(it){ if(it.show&&!it.show())return; var dx=it.x*T-P.x, dy=it.y*T-(P.y-4), d=Math.sqrt(dx*dx+dy*dy); if(d<=it.r*T&&d<bd){bd=d;best=it;} });
  if(!best&&P.sc==='village')best=npcNear();
  if(!best&&P.sc==='home')best=partnerNear();
  return best;
}
function pressAct(){
  if(FADE)return;
  if(MODE==='mini'){ if(M.over)exitMini(); else if(M.type==='spin')spinPress(); else if(M.type==='shear')shearPress(); else if(M.type==='cook')cookPress(); else if(M.type==='repair')repairPress(); return; }
  if(MODE!=='walk')return;
  var it=nearest(); if(it)it.fn();
}
function hasSave(){ try{return !!localStorage.getItem(SAVE_KEY);}catch(e){return false;} }
function startNewGame(){
  S=newState(); P=S.pl; ensureGrid(); FCACHE=null; M=null; MODE='walk'; DLG=''; PENDING=false; LASTSUM=null; FADE=null; accT=0; document.getElementById('dlg').hidden=true;
  S.cands=[genCand(),genCand(),genCand()]; save(); renderLog(); renderTools(); IS=0; IT0=performance.now()/1000; openDlg('intro');
}
function esc(){ if(DLG==='title')return; if(DLG)closeDlg(); else if(M)exitMini(); }
function rotate(){ if(P.sc==='factory'){S.rot=(S.rot+1)%4;update();} }
function useTool(gx,gy){
  var sc=getScene('factory'); if(gx<0||gy<0||gx>=sc.w-2||gy>=sc.h-3)return;
  var t=S.tool;
  if(t==='select'){var c=cell(gx,gy);if(c&&c.type==='gate')c.on=!c.on; else if(c&&c.type==='dock')c.auto=(c.auto===false);}
  else if(t==='erase')erase(gx,gy); else if(place(gx,gy,t)&&performance.now()-SND.built>140){ SND.built=performance.now(); sfx('hammer'); }
}
document.getElementById('savefile').addEventListener('change',function(e){ var fl=e.target.files&&e.target.files[0]; importFile(fl); e.target.value=''; });
document.addEventListener('input',function(e){
  var t=e.target; if(!t||!t.dataset||!t.dataset.qin)return; var p=t.dataset.qin, n=parseInt(t.value,10);
  if(isNaN(n))n=0; var mx=maxQ(p); if(n>mx){ n=mx; t.value=String(n); } if(n<0){ n=0; t.value='0'; } UIQ[p]=n;
});
document.addEventListener('change',function(e){ var t=e.target; if(t&&t.dataset&&t.dataset.qin)t.value=String(UIQ[t.dataset.qin]); });
document.addEventListener('keydown',function(e){
  if(e.target&&e.target.dataset&&e.target.dataset.qin){ if(e.code==='Enter'||e.code==='Escape')e.target.blur(); e.stopPropagation(); return; }
  if(e.target&&e.target.id==='tpass'){ if(e.code==='Enter'){var tb=document.querySelector('[data-act="tpass"]'); if(tb)tb.click();} e.stopPropagation(); return; }
  var c=e.code, game=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].indexOf(c)>=0;
  if(game&&MODE!=='dlg')e.preventDefault();
  if(e.repeat)return;
  if(c==='Escape'){esc();return;}
  if(c==='KeyK'&&!e.ctrlKey&&!e.metaKey){ if(DLG==='skills')closeDlg(); else if(MODE==='walk'&&!DLG&&S)openDlg('skills'); return; }
  if(c==='KeyJ'&&!e.ctrlKey&&!e.metaKey){ if(DLG==='folk')closeDlg(); else if(MODE==='walk'&&!DLG&&S)openDlg('folk'); return; }
  if(c==='Tab'){ e.preventDefault(); if(DLG==='inv')closeDlg(); else if(MODE==='walk'&&!DLG&&S)openDlg('inv'); return; }
  if(DLG==='intro'){ if(c==='ArrowRight'){ if(IS>=INTRO.length-1)closeDlg(); else introGo(IS+1); } else if(c==='ArrowLeft')introGo(IS-1); return; }
  if(MODE==='dlg')return;
  keys[c]=true;
  if(c==='KeyE'||c==='Space'||c==='Enter')pressAct();
  if(c==='ArrowLeft'||c==='KeyA')weaveKey('l'); if(c==='ArrowRight'||c==='KeyD')weaveKey('r');
  if(c==='KeyR'||c==='KeyК')rotate();
});
document.addEventListener('keyup',function(e){keys[e.code]=false;});
window.addEventListener('blur',function(){keys={};vk={};});
document.getElementById('pad').addEventListener('pointerdown',function(e){
  var b=e.target.closest('[data-k]'); if(!b)return; e.preventDefault(); var k=b.dataset.k; vk[k]=true;
  try{b.setPointerCapture(e.pointerId);}catch(_){}
  if(k==='a')pressAct(); if(k==='l'||k==='r')weaveKey(k);
});
['pointerup','pointercancel','lostpointercapture'].forEach(function(ev){
  document.getElementById('pad').addEventListener(ev,function(e){var b=e.target.closest('[data-k]'); if(b)vk[b.dataset.k]=false;});
});
document.getElementById('pad').addEventListener('contextmenu',function(e){e.preventDefault();});

var downPtr=false;
function ptrTile(e){
  var r=cvs.getBoundingClientRect(), px=(e.clientX-r.left)/r.width*VW, py=(e.clientY-r.top)/r.height*VH;
  return [Math.floor((px+camX)/TS())-1,Math.floor((py+camY)/TS())-2,px];
}
document.getElementById('g').addEventListener('pointerdown',function(e){
  downPtr=true;
  if(MODE!=='mini'&&mobDown(e))return;
  if(MODE==='mini'){ var p=ptrTile(e); if(M.over)exitMini(); else if(M.type==='spin')spinPress(); else if(M.type==='shear')shearPress(); else if(M.type==='cook')cookPress(); else if(M.type==='repair')repairPress(); else weaveKey(p[2]<VW/2?'l':'r'); return; }
  if(MODE==='walk'&&P.sc==='factory'){ var t=ptrTile(e); HOV=[t[0],t[1]]; useTool(t[0],t[1]); update(); }
});
document.getElementById('g').addEventListener('pointermove',function(e){
  if(mobMove(e))return;
  if(P.sc!=='factory'||MODE!=='walk')return; var t=ptrTile(e), ch=!HOV||HOV[0]!==t[0]||HOV[1]!==t[1]; HOV=[t[0],t[1]];
  if(downPtr&&ch&&((DEF[S.tool]&&DEF[S.tool].paint)||S.tool==='erase'))useTool(t[0],t[1]);
});
window.addEventListener('pointerup',function(e){downPtr=false; mobUp(e);});
window.addEventListener('pointercancel',function(e){ mobUp(e); });
document.getElementById('g').addEventListener('pointerleave',function(){HOV=null;});

/* ---------- ui actions ---------- */
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-act]'); if(!b||b.disabled)return;
  var a=b.dataset.act, d=b.dataset;
  switch(a){
    case 'close': closeDlg(); return;
    case 'musvol': musVol(+d.v); renderDlg(); return;
    case 'sndvol': sndVol(+d.v); sfx('coin'); renderDlg(); return;
    case 'speed': S.speed=+d.v; break;
    case 'qty': var cur=UIQ[d.p], mx=maxQ(d.p); UIQ[d.p]=d.d==='max'?mx:Math.max(0,Math.min(mx,cur+(+d.d))); break;
    case 'buy': var n=UIQ.wool, cst=n*WP(); if(n>=1&&S.money>=cst){spend(cst,'wool');S.wool+=n;say('Куплено шерсти: '+n+'.');clampQ('wool');} break;
    case 'sell': var sn=UIQ[d.p]; if(sn>=1&&sn<=S.stock[d.p]){var earn=sellTotal(d.p,sn), od=loanOverdue(); sellGoods(d.p,sn); sfx('coin'); var cut=0; if(od){cut=Math.min(earn*0.15,S.loan); S.loan-=cut; S.money-=cut; if(S.loan<0.01){S.loan=0;S.loanDay=-1;}} say('Продано: '+sn+' шт. за '+fmt(earn)+'.'+(cut>0?' Банк забрал '+fmt(cut)+' в счёт долга.':'')); clampQ(d.p);} break;
    case 'gsel': GSEL=d.k; break;
    case 'guide': openDlg('guide'); return;
    case 'ad': spend(adCost(),'build'); S.ad++; note('Объявление в газете. Цены на товар выросли.'); break;
    case 'bp': spend(BP[d.k].cost,'build'); S.bp[d.k]=true; note('Куплен чертёж: '+BP[d.k].name+'.'); break;
    case 'homeup': if(homeHas(d.k)||S.money<HOMEUP[d.k].cost)break; spend(HOMEUP[d.k].cost,'build'); sfx('hammer'); (S.homeUp||(S.homeUp={}))[d.k]=1; note(T2(HOMEUP[d.k].n+' теперь стоит у вас дома.',tx(HOMEUP[d.k].n)+' is now installed at home.')); renderDlg(); break;
    case 'upg2': if(d.k==='spin'){spend(UPS2[S.upS2],'build');S.upS2++;note('Прялки стали эффективнее: уровень '+S.upS2+'.');}else{spend(UPL2[S.upL2],'build');S.upL2++;note('Ткацкие станки стали эффективнее: уровень '+S.upL2+'.');} break;
    case 'upg': if(d.k==='spin'){spend(UPS[S.upS],'build');S.upS++;note('Прялки усовершенствованы: уровень '+S.upS+'.');}else{spend(UPL[S.upL],'build');S.upL++;note('Ткацкие станки улучшены: уровень '+S.upL+'.');} break;
    case 'news': openDlg('news'); return;
    case 'tasks': openDlg('tasks'); return;
    case 'inv': openDlg('inv'); return;
    case 'folk': openDlg('folk'); return;
    case 'skills': openDlg('skills'); return;
    case 'diary': case 'dskip': case 'dpg': case 'dtab': case 'mrep': case 'mgrhire': case 'mgrfire': case 'evpick': calAct(a,d); return;
    case 'sktab': SKTAB=d.v; renderDlg(); return;
    case 'sknode': SKSEL=d.k; renderDlg(); return;
    case 'skbuy': skBuy(d.k); return;
    case 'invgo': invAct(d.a); return;
    case 'oacc': ordAccept(+d.id); return;
    case 'odel': ordDeliver(+d.id,false); return;
    case 'opart': ordDeliver(+d.id,true); return;
    case 'oext': ordExt(+d.id); return;
    case 'course': crsTake(d.k); return;
    case 'pcook': if(!disabled('pcook:'+d.k)){ takeFresh(d.k,true); addItem(d.k,false,true); say(LANG==='en'?partnerName()+' cooked '+tx(FOODS[d.k].n).toLowerCase()+'. Added to inventory.':partnerName()+' '+partnerVerb()+': '+FOODS[d.k].n.toLowerCase()+'. Положено в инвентарь.'); } renderDlg(); return;
    case 'conf': loveAnswer(d.k,d.v); return;
    case 'moveIn': loveMoveIn(d.k); return;
    case 'ptask': S.love.task=d.v; renderDlg(); return;
    case 'tableTake': tableTake(); return;
    case 'rtalk': NLINE=rivalLine(); NMOOD=(S.riv.pa>=S.riv.rev?'happy':'calm'); renderDlg(); return;
    case 'rbuy': rivalBuy(); return;
    case 'tip': tipMarta(); renderDlg(); return;
    case 'story': storyCharles(); renderDlg(); return;
    case 'shear': startShear(); return;
    case 'trbuy': if(!disabled('trbuy:'+d.k)){ spend(TRINK[d.k].p,'build'); addItem(d.k,false); say('Куплено: '+TRINK[d.k].n.toLowerCase()+'.'); } renderDlg(); return;
    case 'talk': talkNpc(d.k); renderDlg(); return;
    case 'gift': giveNpc(d.k,d.t,d.rot==='1'); renderDlg(); return;
    case 'export': exportSave(); return;
    case 'import': document.getElementById('savefile').click(); return;
    case 'copycode': copyCode(); return;
    case 'importcode': var tc=document.getElementById('savecode'); if(!tc||!tc.value.trim()){ say('Вставьте код в поле.'); return; } importText(tc.value); return;
    case 'bonus': if(!disabled('bonus')){ giveBonus(); } renderDlg(); return;
    case 'eat': if(!disabled('eat:'+d.k)){ spend(cafeP(d.k),'build'); eatFood(d.k,'cafe'); } renderDlg(); return;
    case 'buyfood': if(!disabled('buyfood:'+d.k)){ spend(cafeP(d.k),'build'); addItem(d.k,false); say('Положено в инвентарь: '+FOODS[d.k].n.toLowerCase()+'.'); } renderDlg(); return;
    case 'kit': var kn=+d.n; if(!disabled('kit:'+d.k+'|'+kn)){ spend(FOODS[d.k].kit*kn,'build'); for(var q=0;q<kn;q++)addItem(d.k,true); say('Куплено: '+FOODS[d.k].n.toLowerCase()+' (набор) ×'+kn+'.'); } renderDlg(); return;
    case 'cook': startCook(d.k,false); return;
    case 'cookeat': startCook(d.k,true); return;
    case 'eatinv': if(!disabled('eatinv:'+d.k)){ var ei=takeFresh(d.k,false); eatFood(d.k,'inv',(ei&&ei.w?1.1:1)*(ei&&ei.q||1),ei&&ei.own); } renderDlg(); return;
    case 'trash': S.items=S.items.filter(function(i){return !isRot(i);}); say('Испорченная еда выброшена.'); renderDlg(); return;
    case 'intro': IS=0; IT0=performance.now()/1000; openDlg('intro'); return;
    case 'inext': if(IS>=INTRO.length-1)closeDlg(); else introGo(IS+1); return;
    case 'iprev': introGo(IS-1); return;
    case 'iskip': closeDlg(); return;
    case 'menu': openDlg('menu'); return;
    case 'fs':
      try{ var st=document.getElementById('stage');
        if(document.fullscreenElement){document.exitFullscreen();}
        else if(st.requestFullscreen){var pr=st.requestFullscreen(); if(pr&&pr.catch)pr.catch(function(){say('Полный экран здесь недоступен: окно игры и так занимает всю страницу.');});}
        else say('Полный экран здесь недоступен: окно игры и так занимает всю страницу.');
      }catch(err){say('Полный экран здесь недоступен: окно игры и так занимает всю страницу.');}
      return;
    case 'land': if(S.inG)gSwap(); spend(LANDC[S.land],'build'); S.land++; ensureGrid(); FCACHE=null; note(S.land===1?'Куплен участок под фабрику.':'Участок расширен.'); break;
    case 'hall': spend(HALLC,'build'); S.hall=true; note('Здание фабрики построено.'); break;
    case 'hire': var c2=S.cands[+d.i]; spend(c2.fee,'build');
      S.workers.push({id:S.nid++,name:c2.name,speed:c2.speed,stam:c2.stam,wage:c2.wage,energy:100,at:null}); S.cands.splice(+d.i,1); note('Нанят рабочий: '+c2.name+'.'); break;
    case 'fire': S.workers=S.workers.filter(function(w){return w.id!==+d.id;}); break;
    case 'hirehome': var c4=S.cands[+d.i], hk=hwFree(); if(!c4||!hk||S.money<c4.fee)break; spend(c4.fee,'build');
      S.workers.push({id:S.nid++,name:c4.name,speed:c4.speed,stam:c4.stam,wage:0,energy:100,at:null,home:hk}); S.cands.splice(+d.i,1); note(T2('Нанят надомный рабочий: '+c4.name+' ('+(hk==='spin'?'прялка':'станок')+').','Hired a home worker: '+c4.name+' ('+(hk==='spin'?'wheel':'loom')+').')); break;
    case 'hwswap': S.workers.forEach(function(w){ if(w.id===+d.id&&w.home){ var o=w.home==='spin'?'weave':'spin'; if(!hwHired(o))w.home=o; } }); break;
    case 'casbet': case 'caspick': case 'casgo': case 'bjhit': case 'bjstand': case 'bjdbl': casAct(a,d); return;
    case 'loanoff': var lo=LOANS[S.loanOff||0]; if(S.loan<=0.005&&lo&&lo.ok()){ S.loanT=S.loanOff||0; S.loan=lo.n; S.loanDay=S.day; S.money+=lo.n; note(T2('Взят кредит '+fmt(lo.n)+'. Вернуть за '+lo.days+' дней.','Took a loan of '+fmt(lo.n)+'. Repay within '+lo.days+' days.')); } closeDlg(); return;
    case 'loan': var lk=+(d.k||0), lt=LOANS[lk]; if(S.loan>0.005||!lt||!lt.ok())return; S.loanT=lk; S.loan=lt.n; S.loanDay=S.day; S.money+=lt.n; note(T2('Взят кредит '+fmt(lt.n)+'. Вернуть за '+lt.days+' дней.','Took a loan of '+fmt(lt.n)+'. Repay within '+lt.days+' days.')); break;
    case 'repay': case 'repayall': var p=Math.min(a==='repay'?loanStep():1e9,S.loan,Math.max(0,S.money)); S.loan-=p; S.money-=p; if(S.loan<0.01){S.loan=0;S.loanDay=-1;skState().loanPaid=1;note('Кредит погашен.');} break;
    case 'tool': S.tool=d.k; if(GD[d.k])say(GD[d.k].short); document.querySelectorAll('.tool[data-k]').forEach(function(t){t.classList.toggle('on',t.dataset.k===S.tool);}); update(); return;
    case 'rot': rotate(); return;
    case 'cheatres': if(!TESTER)break; if(d.k==='wool')S.wool+=50; else S.stock[d.k]=Math.min(stockCap(),S.stock[d.k]+20); say(T2('Добавлено для проверки.','Added for testing.')); break;
    case 'tpass': var pi=document.getElementById('tpass'); if(pi&&cyrb53(pi.value)===7926348328428228){TESTER=true;say('Режим тестера включён.');}else say('Неверный пароль.'); break;
    case 'mbuy': var mn=+d.n, mp=matP(d.m)*mn; if(S.money<mp-1e-9)return; spend(mp,'build'); S.mat[d.m]+=mn; say('Закуплено: '+MATS[d.m].n+' ×'+mn+'.'); break;
    case 'repself': closeDlg(); startRepair(d.k); return;
    case 'rephire': var rr=REP[d.k]; if(S.rep[d.k]||S.money<repHire(d.k))return; spend(repHire(d.k),'build'); S.rep[d.k]=1; delete S.prog[d.k]; note('Мастер починил: '+rr.n+'.'); break;
    case 'sheep': if(S.sheep>=SHEEPMAX||S.money<SHEEPCOST)return; spend(SHEEPCOST,'build'); S.sheep++; note('Куплена овца. Во дворе: '+S.sheep+'.'); break;
    case 'cheat': if(!TESTER)return; S.money+=500; break;
    case 'unlock':
      if(!TESTER)return;
      S.rep={roof:1,loom:1,floor:1,fence:1};
      S.bp={jenny:true,loom:true,wheel:true}; S.land=2; S.hall=true; S.money+=500; ensureGrid(); FCACHE=null;
      while(S.workers.length<4){var g=genCand(); S.workers.push({id:S.nid++,name:g.name,speed:g.speed,stam:g.stam,wage:g.wage,energy:100,at:null});}
      note('Включён режим проверки: всё открыто.'); renderTools(); break;
    case 'reset':
      if(!b.dataset.sure){b.dataset.sure='1';b.textContent=tx('Точно сбросить?');setTimeout(function(){delete b.dataset.sure;b.textContent=tx('Новая игра');},3000);return;}
      startNewGame(); return;
    case 'newgame':
      if(hasSave()&&!b.dataset.sure){b.dataset.sure='1';var rb=b.textContent;b.textContent=tx('Нажмите ещё раз для подтверждения');setTimeout(function(){delete b.dataset.sure;b.textContent=rb;},3500);return;}
      startNewGame(); return;
    case 'cont': if(hasSave())closeDlg(); return;
    case 'title': save(); openDlg('title'); return;
    case 'lang': setLang(d.v); lastPrompt=null; ACTB_L=null; renderTools(); break;
    case 'ctrl': openDlg('ctrl'); return;
    case 'markets': openDlg('markets'); return;
    case 'mksel': case 'mkag': case 'mkauto': case 'mkp': case 'mkn': case 'mkgo': case 'mkbuy': mkAct(a,d); return;
    case 'ctrlset': setCtrl(d.v); closeDlg(); return;
  }
  if(DLG)renderDlg(); else update();
});

