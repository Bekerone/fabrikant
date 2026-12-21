/* ---------- new village buildings ---------- */
function drawNewBuildings(dr,t){
  function B(key,bx,by,o){ o.lit=homeLit(key); o.door=1; dr.push({y:(by+4)*T,f:function(){ drawHouse(bx,by,4,4,o,t); }}); }
  B('H1',11,13,{wall:'#e3d3ae',sign:'#c9a14a'});
  B('H2',16,13,{wall:'#d6d2c0',roof:['#7a5a4a','#8c6a58','#5a3e32']});
  B('H3',11,19,{wall:'#e8dcc0',roof:['#4a6a5a','#5a7e6a','#364e42']});
  B('H4',16,19,{wall:'#cfb98a',roof:['#8a7a3a','#9c8c4a','#6a5c28'],sign:'#8a5a2a'});
  B('SC',3,24,{wall:'#e6d8d8',roof:['#7a5a8a','#8c6a9c','#5a3e6a'],sign:'#e8d8b0',icon:'bell'});
  B('DR',11,24,{wall:'#d8e4e0',roof:['#3f6a6a','#4f7e7e','#2c4e4e'],sign:'#f2ead8',icon:'cross',chim:1});
  B('MT',24,24,{wall:'#bfb7a6',roof:['#4a4a52','#5a5a64','#34343a'],sign:'#e8d8b0',icon:'ham'});
  drawRivalFactory(dr,t);
  B('WK',32,19,{wall:'#c9b08a',roof:['#6b4f35','#7d5f42','#4a3624'],sign:'#e8d8b0',icon:'wheel',chim:1});
  /* door decorations */
  dr.push({y:28*T+1,f:function(){ var px=25*T,py=28*T-26; R(px-2,py,20,4,'#b5433a'); for(var i=0;i<20;i+=4)R(px-2+i,py,2,4,'#f2ead8'); R(px+17,py+8,1,8,C.woodD); R(px+18,py+8,3,6,'#8a2a22'); }});
  dr.push({y:23*T+1,f:function(){ var px=33*T-14,py=23*T-12; R(px,py,13,13,C.woodD); R(px+1,py+1,11,11,C.woodL); R(px+5,py+1,3,11,C.woodD); R(px+1,py+5,11,3,C.woodD); }});
  /* pasture: rails, barn, hay, sheep */
  dr.push({y:24*T+6,f:function(){ var x;
    for(x=28;x<=35;x++){ if(x===30)continue; R(x*T,24*T+6,T,2,C.woodL); R(x*T,24*T+10,T,2,C.woodD); R(x*T,24*T+2,2,12,C.woodD); }
    R(30*T-2,24*T+2,2,12,C.woodD); R(31*T-2,24*T+2,2,12,C.woodD); }});
  dr.push({y:28*T+4,f:function(){ var x,y;
    for(x=28;x<=35;x++){ R(x*T,28*T-6,T,2,C.woodL); R(x*T,28*T-2,T,2,C.woodD); R(x*T,28*T-10,2,10,C.woodD); }
    for(y=24;y<=28;y++){ R(28*T,y*T,2,T,C.woodD); R(35*T+12,y*T,2,T,C.woodD); } }});
  dr.push({y:27*T,f:function(){ var px=33*T,py=25*T; R(px+2,py+30,2*T,3,'rgba(0,0,0,0.25)'); R(px,py+12,2*T,20,'#8a5a3a'); R(px,py+12,2*T,2,'#a8744a'); for(var i=3;i<2*T;i+=5)R(px+i,py+14,1,18,'#6a4228'); R(px+10,py+18,12,14,'#3a2a1e'); R(px-3,py,2*T+6,14,'#7a2f28'); R(px-3,py,2*T+6,3,'#9a4034'); R(px-1,py+14,2*T+2,2,'#5a2a20'); }});
  if(curHour()<19){ [[30,26,0],[32,27,1],[29,27,0],[31,25.5,1],[34,27.3,0]].forEach(function(s,i){ var bob=Math.sin(t*1.2+i*2)*0.6; dr.push({y:s[1]*T+8,f:function(){ drawSheep(s[0]*T+8+Math.round(bob),s[1]*T+8,s[2]?1:-1); }}); }); }
  /* bench by the water and washing place */
  dr.push({y:7*T,f:function(){ var px=35*T,py=6*T; R(px+2,py+30,12,2,'rgba(0,0,0,0.22)'); R(px+1,py+4,3,26,C.woodD); R(px+4,py+8,11,3,C.woodL); R(px+4,py+14,11,3,C.wood); R(px+4,py+20,11,3,C.woodL); R(px+4,py+26,2,5,C.woodD); R(px+13,py+26,2,5,C.woodD); }});
  dr.push({y:10*T,f:function(){ var px=34*T,py=9*T; R(px+1,py+13,13,2,'rgba(0,0,0,0.25)'); R(px+2,py+5,11,9,C.wood); R(px+2,py+5,11,2,C.woodL); R(px+3,py+6,9,3,'#f2ead8'); R(px+2,py+10,11,1,C.woodD); }});
}
function homeSay(b,txt){
  var res=LITB[b]||[], inside=NPCS.filter(function(n){return res.indexOf(n.key)>=0&&n.hid&&n.loc===b;});
  return txt+(inside.length?' Кто-то дома.':' Сейчас никого нет.');
}
