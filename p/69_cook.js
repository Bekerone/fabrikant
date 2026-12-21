/* ---------- cooking mini-game: keep the pot in the green band ---------- */
var COOKDUR=9;
function startCook(k,eat){
  if(disabled((eat?'cookeat:':'cook:')+k))return;
  takeFresh(k,true); spendEn(cookE(k));
  M={type:'cook',k:k,eat:!!eat,t:0,h:0.4,good:0,burn:0,cd:0,over:false,flash:0,fc:'#86b06f',endT:0,stir:0};
  MODE='mini'; closeDlgKeep(); setHint(T2('Готовка: жмите E, пробел или касание, чтобы помешать и сбить жар. Держите жар в зелёной зоне.','Cooking: press E, Space or tap to stir and cool the pot. Keep the heat in the green band.'));
}
function closeDlgKeep(){ DLG=''; var d=document.getElementById('dlg'); if(d)d.hidden=true; }
function updateCook(dt){
  M.cd=Math.max(0,M.cd-dt); M.stir=Math.max(0,M.stir-dt);
  var rate=0.17+0.12*Math.sin(M.t*1.7)+0.07*Math.sin(M.t*3.3+1)+0.05*Math.min(1,M.t/COOKDUR);
  M.h=Math.max(0,Math.min(1,M.h+rate*dt));
  if(M.h>=0.36&&M.h<=0.64)M.good+=dt; if(M.h>0.88)M.burn+=dt;
  if(M.t>=COOKDUR)finishCook();
}
function cookPress(){ if(M.cd>0)return; M.cd=0.14; M.stir=0.25; M.h=Math.max(0,M.h-0.15); M.flash=0.2; M.fc='#86b06f'; }
function finishCook(){
  var sc=M.good/COOKDUR-M.burn/COOKDUR*0.5, q=sc>=0.65?1.15:sc>=0.35?1:0.5, k=M.k, name=FOODS[k].n.toLowerCase();
  M.over=true; M.endT=2.4; M.q=q; M.sc=sc;
  var msg=q>1?T2('Отлично! Блюдо удалось на славу (+15% энергии).','Excellent! The dish came out wonderfully (+15% energy).'):q===1?T2('Готово: блюдо вышло хорошо.','Done: the dish turned out well.'):T2('Подгорело: блюдо даст вдвое меньше энергии.','Burnt: the dish will give half the energy.');
  if(M.eat){ eatFood(k,'home',q,true); } else { addItem(k,false); S.items[S.items.length-1].q=q; S.items[S.items.length-1].own=1; }
  setHint(msg+T2(' Нажмите, чтобы продолжить.',' Press to continue.')); note(T2('Готовка: ','Cooking: ')+msg);
}
function drawCook(){
  var i, cx=110, cy=110, hot=M.h>0.88, fr=Math.floor(M.t*8);
  R(60,150,100,5,C.woodD); for(i=0;i<5;i++)R(70+i*18,146,10,6,fr%2?'#e0902a':'#f0b040');
  for(i=0;i<5;i++)R(72+i*18,142+((fr+i)%3),6,4,'#c0583f');
  R(cx-46,cy-18,92,50,'#1a1a20'); R(cx-44,cy-16,88,46,'#34343c'); R(cx-44,cy-16,88,6,'#4e4e58'); R(cx-52,cy-8,8,5,'#4e4e58'); R(cx+44,cy-8,8,5,'#4e4e58');
  var broth=hot?'#7a3a1a':'#c8702a'; R(cx-40,cy-22,80,8,broth); R(cx-40,cy-22,80,2,hot?'#9a4a22':'#e08c3a');
  for(i=0;i<5;i++){ var by=cy-26-((M.t*14+i*9)%14); R(cx-30+i*14+(i%2)*3,Math.round(by),4,3,'rgba(255,230,180,'+(0.7-((M.t*14+i*9)%14)/24).toFixed(2)+')'); }
  var sx=cx+Math.round(Math.sin(M.t*10)*(M.stir>0?18:0)); R(sx-1,cy-44,3,34,C.woodL); R(sx-4,cy-14,9,4,C.wood);
  if(M.h>0.6){ for(i=0;i<3;i++)R(cx-20+i*20,cy-40-Math.round((M.t*20+i*7)%12),5,5,'rgba(220,220,230,'+(0.5*(M.h-0.55)*2).toFixed(2)+')'); }
  var gx=214, gy=30, gh=124;
  R(gx-2,gy-2,24,gh+4,C.ink); R(gx,gy,20,gh,'#2b2016');
  R(gx,gy+Math.round(gh*(1-0.64)),20,Math.round(gh*0.28),'#4f9140'); R(gx,gy+Math.round(gh*(1-0.64)),20,2,'#7ab560'); R(gx,gy,20,Math.round(gh*0.12),'#7a2a22');
  var my=gy+Math.round(gh*(1-M.h)); R(gx-6,my-2,32,4,M.flash>0?M.fc:'#f0d890'); R(gx-8,my-4,5,8,'#f0d890');
  R(60,34,200,8,C.ink); R(61,35,Math.round(198*Math.min(1,M.t/COOKDUR)),6,'#d09a3a');
  R(60,50,60,6,C.ink); R(61,51,Math.round(58*Math.min(1,M.good/COOKDUR/0.65)),4,'#86b06f');
}
