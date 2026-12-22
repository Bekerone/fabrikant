/* ---------- house repair, builder's shop, backyard, sheep ---------- */
var MATS={planks:{n:'Доски',p:0.9},nails:{n:'Гвозди',p:0.15},tiles:{n:'Черепица',p:0.7}};
var REPK=['loom','roof','floor','fence'];
var REP={
  loom:{n:'Ткацкий станок',d:'Дедов станок сломан. Пока он не починен, ткать нельзя.',planks:4,tiles:0,hits:6,hire:30},
  roof:{n:'Крыша',d:'Крыша течёт: за ночь дождь портит 8% пряжи и ткани в лавке.',planks:2,tiles:8,hits:8,hire:45},
  floor:{n:'Пол',d:'Гнилые доски. После ремонта лавка вмещает на 30 единиц больше.',planks:6,tiles:0,hits:6,hire:35},
  fence:{n:'Забор на заднем дворе',d:'Дыры в заборе. Если починить, во дворе можно держать овец.',planks:6,tiles:0,hits:6,hire:40}
};
var REPEN={loom:2.5,roof:3.1,floor:3.3,fence:1.7};
var SHEEPMAX=3, SHEEPCOST=18, SHEEPWOOL=4;
function dHouse(){
  var h='<div class="dhead"><h2>Дом деда</h2><button class="btn" data-act="close">Закрыть</button></div>'+
  '<p class="dim">Дом достался вам полуразрушенным. Чинить можно самому: купите материалы в строительном магазине и забивайте гвозди в мини-игре. Или наймите мастера за деньги.</p>'+
  '<p>Материалы: Доски <b class="mono">'+S.mat.planks+'</b> · Гвозди <b class="mono">'+S.mat.nails+'</b> · Черепица <b class="mono">'+S.mat.tiles+'</b></p><div class="grid">';
  REPK.forEach(function(k){
    var r=REP[k]; h+='<section class="card"><h3>'+r.n+'</h3><p class="dim">'+r.d+'</p>';
    if(S.rep[k])h+='<span class="own">Починено</span>';
    else{
      var pr=S.prog[k]||0;
      h+='<p>Нужно: доски '+r.planks+(r.tiles?', черепица '+r.tiles:'')+', гвозди от '+(r.hits-pr)+'</p><p>Забито гвоздей: '+pr+'/'+r.hits+'</p>'+
      '<div class="row"><button class="btn" data-act="repself" data-k="'+k+'" data-dis="repself:'+k+'">Чинить самому</button>'+
      '<button class="btn pri" data-act="rephire" data-k="'+k+'" data-dis="rephire:'+k+'">'+ti('master')+'Нанять мастера '+fmt(repHire(k))+'</button></div>';
    }
    h+='</section>';
  });
  return h+'</div>';
}
function dShop(){
  var h='<div class="dhead"><h2>Строительный магазин</h2><button class="btn" data-act="close">Закрыть</button></div>'+
  '<p class="dim">Всё для ремонта дома: доски, гвозди и черепица. Чинить можно в доме деда у ящика с инструментами.</p><div class="grid">';
  ['planks','nails','tiles'].forEach(function(k){
    var m=MATS[k]; h+='<section class="card"><h3>'+mi(k)+m.n+'</h3><p>Цена: <b class="mono">'+fmt(matP(k))+'</b> за штуку</p><p>У вас: <b class="mono">'+S.mat[k]+'</b></p><div class="row">';
    [1,5,20].forEach(function(n){ h+='<button class="btn" data-act="mbuy" data-m="'+k+'" data-n="'+n+'" data-dis="mbuy:'+k+'|'+n+'">Купить '+n+' · '+fmt(matP(k)*n)+'</button>'; });
    h+='</div></section>';
  });
  return h+'</div>';
}
function sheepCard(){
  return '<section class="card"><h3>'+mi('sheep')+'Овцы</h3><p>Во дворе: <b class="mono">'+S.sheep+'/'+SHEEPMAX+'</b></p><p class="dim">'+T2('Стригите их во дворе раз в день: до '+SHEEPWOOL+' шерсти с овцы за точную стрижку.','Shear them in the yard once a day: up to '+SHEEPWOOL+' wool per sheep for a clean cut.')+'</p><button class="btn pri" data-act="sheep" data-dis="sheep">Купить овцу '+fmt(SHEEPCOST)+'</button></section>';
}
/* repair minigame */
function startRepair(k){
  var r=REP[k]; if(S.rep[k])return;
  if(S.mat.planks<r.planks||S.mat.tiles<r.tiles||S.mat.nails<1){ say('Не хватает материалов: нужны доски, черепица и хотя бы один гвоздь.'); return; }
  if(!enOK())return;
  M={type:'repair',k:k,m:0,dir:1,spd:0.9,zc:0.5,zw:0.26,over:false,t:0,flash:0,fc:'#86b06f',endT:0,beat:0};
  spinZone(); MODE='mini'; repHint();
}
function repHint(){ var r=REP[M.k]; setHint('Ремонт: гвоздей забито '+(S.prog[M.k]||0)+' из '+r.hits+', осталось гвоздей: '+S.mat.nails+'. Жмите E, пробел или коснитесь, когда молоток над гвоздём (зелёная зона).'); }
function repairPress(){
  var r=REP[M.k], hit=Math.abs(M.m-M.zc)<=M.zw/2;
  if(S.mat.nails<1)return;
  sfx('hammer'); S.mat.nails--; spendEn(REPEN[M.k]); M.beat++; M.flash=0.3; M.fc=hit?'#86b06f':'#c0583f';
  if(hit)S.prog[M.k]=(S.prog[M.k]||0)+1;
  M.spd=Math.min(1.7,M.spd+0.05); M.zw=Math.max(0.14,M.zw-0.01); spinZone();
  if((S.prog[M.k]||0)>=r.hits){
    S.mat.planks-=r.planks; S.mat.tiles-=r.tiles; S.rep[M.k]=1; delete S.prog[M.k];
    M.over=true; M.endT=2.4; setHint('Готово! Нажмите, чтобы продолжить.'); note('Вы починили: '+r.n+'.');
  }else if(S.en<=0){
    M.over=true; M.endT=2.6; setHint('Силы кончились. Прогресс сохранён: поешьте или поспите.');
  }else if(S.mat.nails<1){
    M.over=true; M.endT=2.6; setHint('Гвозди кончились. Прогресс сохранён: купите ещё в строительном магазине.');
  }else repHint();
}
function drawRepair(){
  var r=REP[M.k], pr=S.prog[M.k]||0, i, down=M.flash>0, ok=M.fc==='#86b06f';
  for(i=0;i<r.hits;i++){ R(60+i*18,32,14,8,C.ink); R(61+i*18,33,12,6,i<pr?'#86b06f':'#4a3c2c'); }
  R(52,92,216,34,C.woodD); R(54,94,212,30,C.wood); for(i=0;i<5;i++)R(54,96+i*6,212,1,C.woodL);
  for(i=0;i<pr;i++)R(64+i*Math.floor(190/Math.max(1,r.hits)),104,5,2,'#b8b8c0');
  var nx=160, ny=down&&ok?96:84;
  if(down&&!ok){ R(nx-1,82,2,8,'#8a8a8a'); R(nx+1,88,7,2,'#8a8a8a'); R(nx-3,80,6,2,'#b0b0b0'); }
  else{ R(nx-1,ny+3,2,92-ny+3,'#8a8a8a'); R(nx-3,ny,6,3,'#b8b8c0'); }
  var hy=down?62:36;
  R(nx-12,hy,24,12,'#5a5a64'); R(nx-12,hy,24,3,'#7a7a86'); R(nx+12,hy+3,22,5,C.woodL); R(nx+30,hy+2,6,8,C.wood);
  R(60,138,200,16,C.ink); R(62,140,196,12,'#3a2c1e');
  R(62+(M.zc-M.zw/2)*196,140,M.zw*196,12,'#4f9140'); R(62+(M.zc-M.zw/2)*196,140,M.zw*196,2,'#7ab560');
  R(60+M.m*196,135,4,22,M.flash>0?M.fc:'#f0d890');
}
/* builder's shop building */
function drawShop(bx,by,t){
  drawHouse(bx,by,4,5,{door:1,wall:'#d8c8a4',roof:['#6b4f35','#7d5f42','#4a3624'],sign:'#e8d8b0',icon:'tools'},t);
  var px=(bx-1)*T+1, py=(by+4)*T-2;
  R(px,py+6,14,3,C.woodD); R(px,py+2,14,3,C.woodL); R(px+1,py-2,12,3,C.wood); R(px+2,py-5,10,3,C.woodL);
  var sx=(bx+1)*T+1, sy=by*T+Math.round(T*5*0.46)+2; R(sx+3,sy,10,2,C.woodD); R(sx+7,sy-3,2,3,C.woodD);
}
/* backyard */
function buildYard(){
  var w=12,h=8;
  return {w:w,h:h,
    solid:function(tx,ty){ if(tx<0||ty<0||tx>=w||ty>=h)return true; if(tx===0||tx===w-1||ty===h-1)return true; if(ty<2)return !(tx===9&&ty===1); if(ty===2&&(tx===1||tx===2))return true; if(tx===9&&ty===5)return true; return false; },
    warps:[{x:9,y:1,to:'home',sx:12*T+8,sy:3*T+6,d:0}],
    inter:[{x:6,y:6.7,r:3.6,label:function(){return S.rep.fence?(S.sheep>0?T2('Стричь овец (мини-игра)','Shear the sheep (mini-game)'):T2('Двор для овец','Sheep yard')):'Дырявый забор: нужен ремонт';},fn:function(){ if(!S.rep.fence)openDlg('house'); else if(S.sheep>0)startOwnShear(); else say(T2('Во дворе пока нет овец. Овец покупают у торговца на площади.','No sheep in the yard yet. Sheep are sold by the merchant in the square.')); }}]};
}
function drawSheep(x,y,dir){
  R(x-7,y-1,14,3,'rgba(0,0,0,0.22)'); R(x-6,y-9,12,8,'#f2ead8'); R(x-5,y-10,10,2,'#fff8e6'); R(x-6,y-3,12,2,'#d8cfba');
  R(x+(dir>0?5:-9),y-8,4,5,'#3a2e26'); R(x-4,y-2,2,3,'#3a2e26'); R(x+2,y-2,2,3,'#3a2e26');
}
function drawYard(sc,t){
  var x,y,i;
  for(y=0;y<sc.h;y++)for(x=0;x<sc.w;x++)drawGrass(x,y,x*T,y*T);
  for(x=0;x<sc.w;x++)R(x*T,0,T,2*T,C.wall);
  R(0,0,sc.w*T,6,C.roof); R(0,6,sc.w*T,2,C.roofD); R(0,2*T-3,sc.w*T,3,'#8d8776');
  for(x=0;x<sc.w;x++)R(x*T,8,2,2*T-11,C.trim);
  R(4*T+2,10,12,11,C.trim); R(4*T+3,11,10,9,'#a8d4e8'); R(4*T+7,11,1,9,C.trim);
  var dx=9*T; R(dx+1,10,14,22,C.trim); R(dx+2,11,12,21,C.woodD); R(dx+3,12,4,19,C.wood); R(dx+9,12,4,19,C.wood); R(dx+11,22,2,2,C.brass);
  // vegetable patch
  R(4*T,3*T+4,3*T,2*T-4,'#5a3e28'); for(i=0;i<5;i++){ R(4*T+3+i*9,3*T+8,6,5,'#6fa04a'); R(4*T+3+i*9,3*T+22,6,5,'#86b06f'); }
  // woodpile and trough
  for(i=0;i<3;i++){ R(T+1,2*T+3+i*4,30,3,i%2?C.wood:C.woodL); R(T+1,2*T+3+i*4,2,3,C.woodD); R(T+29,2*T+3+i*4,2,3,C.woodD); }
  R(9*T+1,5*T+6,14,8,C.woodD); R(9*T+2,5*T+7,12,5,'#6aa6a8');
  // fence: bottom, left and right sides
  var ok=!!S.rep.fence;
  for(x=1;x<sc.w-1;x++){ var gap=!ok&&H(x,7,5)<0.5;
    if(!gap){ R(x*T,7*T+5,T,2,C.woodL); R(x*T,7*T+10,T,2,C.woodL); }
    R(x*T+7,7*T+(gap?7:2),3,gap?9:14,C.woodD); }
  for(y=2;y<sc.h;y++){ var gl=!ok&&H(0,y,6)<0.5, gr=!ok&&H(11,y,7)<0.5;
    if(!gl){R(0+6,y*T,2,T,C.woodL);} R(4,y*T+(gl?9:3),3,gl?7:13,C.woodD);
    if(!gr){R(11*T+6,y*T,2,T,C.woodL);} R(11*T+8,y*T+(gr?9:3),3,gr?7:13,C.woodD); }
  var dr=[];
  for(i=0;i<S.sheep;i++){ (function(i){ var bx=[4.5,7,6][i]*T, by=[5.6,4.9,6.3][i]*T, a=t*0.5+i*2.1, sx=bx+Math.sin(a)*18, sy=by+Math.cos(t*0.37+i*1.3)*6;
    dr.push({y:sy,f:function(){drawSheep(sx,sy,Math.cos(a)>0?1:-1);}}); })(i); }
  dr.push({y:P.y,f:function(){drawChar('player',P.d,P.w,P.x,P.y);}});
  dr.sort(function(a,b){return a.y-b.y;}); dr.forEach(function(o){o.f();});
}

