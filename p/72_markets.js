/* ---------- markets of Britain ---------- */
var MAPP=["M103.8 211.8 L145.3 220.4 L153.9 253.5 L164.1 271.6 L136.8 285.5 L143.6 320.2 L150.5 340.4 L138.2 383.1 L113.0 384.2 L72.0 402.9 L20.9 421.5 L0.5 386.9 L17.5 362.3 L46.5 324.4 L7.3 317.5 L10.7 288.1 L14.8 273.2 L41.4 272.1 L61.8 269.5 L72.0 253.5 L72.0 224.1 L103.8 211.8 Z", "M184.5 38.9 L205.0 42.7 L235.7 40.0 L251.7 37.9 L249.3 48.6 L230.6 65.6 L218.6 80.0 L211.8 98.7 L223.1 93.9 L243.2 87.0 L286.8 88.6 L294.3 98.7 L284.1 117.4 L270.8 140.9 L253.8 154.2 L267.1 163.8 L242.5 176.1 L232.3 177.2 L246.3 179.8 L269.8 178.8 L286.8 191.0 L300.5 210.8 L306.6 231.0 L314.1 248.7 L334.2 259.3 L352.3 279.1 L348.2 296.1 L358.8 307.9 L341.4 301.5 L355.0 314.8 L366.6 331.4 L361.8 344.2 L355.0 345.2 L371.7 342.0 L399.3 342.6 L414.0 360.2 L415.0 366.6 L409.6 386.9 L401.0 394.3 L394.2 403.4 L384.0 408.2 L379.2 416.7 L365.2 418.9 L380.9 422.1 L404.4 425.3 L399.7 438.6 L388.1 450.4 L374.4 453.6 L363.2 460.0 L350.2 455.2 L328.1 460.0 L317.5 456.2 L307.3 453.6 L290.9 460.5 L271.5 469.6 L254.8 460.5 L239.1 465.8 L230.9 487.2 L213.9 479.7 L198.2 481.3 L177.7 501.0 L160.3 495.2 L168.2 487.7 L182.2 477.0 L200.6 444.5 L211.8 441.3 L236.7 434.9 L252.7 433.8 L263.0 418.9 L246.9 420.5 L220.7 412.5 L207.7 415.7 L194.8 409.8 L174.3 398.6 L185.2 392.2 L196.1 386.9 L215.9 370.3 L216.9 353.8 L192.4 349.5 L209.4 331.4 L198.2 322.8 L206.7 316.4 L224.4 321.2 L249.3 320.2 L252.7 316.4 L252.7 304.1 L251.0 295.1 L252.4 289.7 L257.2 281.7 L245.2 280.1 L231.3 259.3 L234.0 251.3 L245.9 234.8 L232.3 237.4 L216.9 240.6 L205.0 248.1 L189.3 251.3 L183.5 237.4 L189.7 221.4 L197.2 207.6 L188.0 192.1 L201.6 183.0 L184.5 186.8 L174.3 210.8 L157.3 216.1 L164.1 192.1 L167.5 173.4 L168.5 156.9 L143.0 139.8 L156.3 125.4 L160.3 110.5 L157.3 104.0 L160.7 86.4 L179.1 77.4 L176.4 64.0 L184.5 38.9 Z", "M201.6 282.8 L207.7 266.8 L196.5 274.8 L191.4 282.3 L201.6 282.8 Z", "M301.1 463.2 L310.7 458.4 L318.2 463.2 L310.7 468.0 L301.1 463.2 Z"];
var MKC={
 vil:{n:['Ваша деревня','Your village'],x:272,y:301,D:{yarn:40,cloth:25},pm:{yarn:1,cloth:1},days:0,tc:0,ag:0,fee:0,comp:['Грейвс','Graves'],cb:0,col:'#8a6a48'},
 man:{n:['Манчестер','Manchester'],x:279,y:313,D:{yarn:100,cloth:320},pm:{yarn:1.05,cloth:0.86},days:2,tc:0.10,ag:300,fee:30,route:['канал','canal'],comp:['Брэдшоу и сыновья','Bradshaw & Sons'],cb:290,col:'#6f7f9a',unl:function(){return invHas('shuttle');},lockT:['после летучего челнока','after the flying shuttle']},
 liv:{n:['Ливерпуль','Liverpool'],x:253,y:317,D:{yarn:60,cloth:400},pm:{yarn:0.9,cloth:1.01},days:3,tc:0.12,ag:600,fee:50,route:['канал','canal'],comp:['Торговые дома Ливерпуля','Liverpool trading houses'],cb:280,col:'#7a9a6f',swing:1,unl:function(){return invHas('frame');},lockT:['после водяной рамы','after the water frame']},
 lon:{n:['Лондон','London'],x:351,y:418,D:{yarn:80,cloth:370},pm:{yarn:1.1,cloth:1.18},days:5,tc:0.30,ag:1200,fee:80,route:['дорога','road'],comp:['Ост-Лондонская мануфактура','East London Manufactory'],cb:330,col:'#9a6f7f',unl:function(){return invHas('steam');},lockT:['после паровой машины','after the steam engine']},
 gla:{n:['Глазго','Glasgow'],x:210,y:186,D:{yarn:60,cloth:210},pm:{yarn:1,cloth:0.95},days:6,tc:0.35,ag:1000,fee:70,route:['дорога','road'],comp:['Глазговские мастерские','Glasgow workshops'],cb:170,col:'#8f8a5a',unl:function(){return invHas('bleach');},lockT:['после белильного порошка','after the bleaching powder']}
};
var MKK={satK:0.33,win:0.5,comm:0.05,vilCap:true,compCap:0.5,buyK:75,divK:0.3,unitP:2.5};
function mkBuyPrice(c){ return Math.round(compVol(c)*MKK.unitP*MKK.buyK/50)*50; }
function mkBuyWhy(c){ var m=mkS(); if(m.bought[c])return T2('Уже ваш','Already yours'); if(!m.ag[c])return T2('Нужен агент в этом городе','You need an agent in this city'); var dw=drFirst('buyWhy',c); if(dw)return dw; if((m.vol[c]||0)<=compVol(c))return T2('Сначала продавайте здесь больше, чем он','First outsell him here'); if(S.money<mkBuyPrice(c))return T2('Нужно ','You need ')+fmt(mkBuyPrice(c)); return ''; }
var MKSEL={c:'man',p:'cloth',n:20};
function mkS(){ var m=S.mk||(S.mk={ag:{},auto:{},st:{},ship:[],sat:{},vol:{},wk:{},swing:1,won:0,last:{}}); ['ag','auto','st','sat','vol','wk','last','bought','bv'].forEach(function(k){ if(!m[k])m[k]={}; }); if(!m.ship)m.ship=[]; return m; }
function mkDays(c){ var d=MKC[c].days; return (invHas('rail')?Math.max(1,Math.ceil(d/2)):d)+drSum('daysAdd',c); }
function mkTc(c,p){ return MKC[c].tc*(invHas('rail')?0.5:1)*(p==='yarn'?0.5:1); }
function mkName(c){ return L2(MKC[c].n); }
function mkOpen(c){ var d=MKC[c]; return c==='vil'||(!d.unl||d.unl()); }
function mkHasAg(c){ return c==='vil'||!!mkS().ag[c]; }
function mkAutoOn(){ var m=mkS(); return Object.keys(m.auto).some(function(c){ return m.auto[c]&&m.ag[c]; }); }
function mkCSt(c){ var m=mkS(); return m.st[c]||(m.st[c]={yarn:0,cloth:0}); }
function mkSat(c){ var m=mkS(); return m.sat[c]||(m.sat[c]={yarn:0,cloth:0}); }
function mkPrice(c,p,satv){ var d=MKC[c]; if(c==='vil')return mprice(p); var s=satv===undefined?mkSat(c)[p]:satv; return drMul('priceK',c)*BASE_P[p]*d.pm[p]*(d.swing&&p==='cloth'?mkS().swing:1)*Math.max(0.6,1-MKK.satK*s); }
function compVol(c){ var d=MKC[c]; if(c!=='vil'&&mkS().bought&&mkS().bought[c])return 0;
  if(c==='vil'){ return S.riv&&S.riv.bought?0:Math.min(60,Math.max(8,(S.riv?S.riv.rev:20)/3)); }
  return drMul('rivK',c)*Math.min(MKK.compCap*d.D.cloth, d.cb*Math.min(1.6,1+0.003*S.day)*(typeof invRivMul==='function'?invRivMul():1)); }
function youVol(c){ var mm=mkS(), v=mm.vol[c]||0; if(mm.bought&&mm.bought[c])v+=(mm.bv[c]||0)*drMul('millK',c); if(c==='vil'&&S.riv&&S.riv.bought)v+=Math.min(60,Math.max(8,S.riv.rev/3)); return v; }
function mkDem(c){ var D=MKC[c].D; return D.yarn+D.cloth; }
function mkShare(c){ var y=youVol(c), k=compVol(c); return y/Math.max(mkDem(c),y+k); }
function mkNat(){ var tot=0, you=0, parts={}; Object.keys(MKC).forEach(function(c){ var D=mkDem(c), y=youVol(c), k=compVol(c), base=Math.max(D,y+k); tot+=D; you+=D*y/base; parts[c]=D*k/base; });
  var r={you:you/tot,comp:{}}; Object.keys(parts).forEach(function(c){ r.comp[c]=parts[c]/tot; }); return r; }
/* send goods from stock to a city */
function mkShip(c,p,n,auto){ var d=MKC[c]; n=Math.floor(Math.min(n,S.stock[p])); if(n<=0||!mkHasAg(c)||c==='vil')return 0;
  var cost=n*mkTc(c,p); if(S.money<cost&&!auto)return 0; fineClamp(); var fn=drPick(c,p,'fine',fineS()[p],n); fineS()[p]-=fn; var wn=p==='cloth'?drPick(c,p,'white',whS().cloth,n):0; if(wn)whS().cloth-=wn; var pn=p==='cloth'?Math.min(patS().cloth,n):0; if(pn)patS().cloth-=pn; S.stock[p]-=n; S.money-=cost; S.ds.exp.trade=(S.ds.exp.trade||0)+cost;
  var m=mkS(), arr=S.day+mkDays(c), e=m.ship.filter(function(s){ return s.c===c&&s.p===p&&s.d===arr; })[0];
  if(e){ e.n+=n; e.f=(e.f||0)+fn; e.w=(e.w||0)+wn; e.pt=(e.pt||0)+pn; } else m.ship.push({c:c,p:p,n:n,d:arr,f:fn,w:wn,pt:pn}); m.shipped=1; if(S.whk&&S.whk[p]>S.stock[p])S.whk[p]=Math.max(0,S.stock[p]); return n; }
/* auto agents take surplus; returns units shipped */
function mkAutoShip(p,avail){ var m=mkS(), cs=Object.keys(MKC).filter(function(c){ return c!=='vil'&&m.ag[c]&&m.auto[c]; }).sort(function(a,b){ return (drTaste(b)?1:0)-(drTaste(a)?1:0); }); if(!cs.length||avail<=0)return 0;
  var sent=0, pend=function(c){ var n=mkCSt(c)[p]||0; m.ship.forEach(function(x){ if(x.c===c&&x.p===p)n+=x.n; }); return n; };
  /* 1) the city where you are closest to overtaking the rival gets up to 60% of the goods, just enough to pass him */
  var fight=cs.filter(function(c){ return !m.bought[c]&&compVol(c)>0; }).sort(function(a,b){ return (m.vol[b]||0)/compVol(b)-(m.vol[a]||0)/compVol(a); });
  fight.slice(0,1).forEach(function(c){ if(sent>=avail)return; var oth=p==='yarn'?'cloth':'yarn', need=Math.min(drCap(c,p),Math.max(0,compVol(c)*1.08+4-Math.min(MKC[c].D[oth],(m.vol[c]||0)*0)) ), room=Math.max(0,Math.ceil(need*(mkDays(c)+1))-pend(c)); var n=Math.min(Math.floor(avail*0.6),room); if(n>0)sent+=mkShip(c,p,n,true); });
  /* 2) the rest by demand, as before */
  /*    never more than a city can sell before the next load arrives; the rest stays at home */
  var left=avail-sent; if(left>0){ var tot=cs.reduce(function(a,c){ return a+MKC[c].D[p]; },0), room=function(c){ return Math.max(0,drCap(c,p)*(mkDays(c)+1)-pend(c)); };
    cs.forEach(function(c){ var n=Math.min(Math.floor(left*MKC[c].D[p]/tot),room(c)); if(n>0)sent+=mkShip(c,p,n,true); });
    cs.forEach(function(c){ var n=Math.min(avail-sent,room(c)); if(n>0)sent+=mkShip(c,p,n,true); }); }
  return sent; }
/* nightly: arrivals, agent sales, fees, shares */
function mkDay(ds){ var m=mkS(), rev=0; m.last={};
  m.ship=m.ship.filter(function(s){ if(s.d<=S.day+1){ var cs=mkCSt(s.c); cs[s.p]+=s.n; cs['f'+s.p]=(cs['f'+s.p]||0)+(s.f||0); cs['w'+s.p]=(cs['w'+s.p]||0)+(s.w||0); cs['p'+s.p]=(cs['p'+s.p]||0)+(s.pt||0); return false; } return true; });
  Object.keys(MKC).forEach(function(c){ if(c==='vil')return; var st=mkCSt(c), sat=mkSat(c), sold=0, got=0;
    if(m.ag[c])['yarn','cloth'].forEach(function(p){ var n=Math.min(st[p],MKC[c].D[p],drSellable(c,p,st)); for(var i=0;i<n;i++){ var fi=(st['f'+p]||0)>0; if(fi)st['f'+p]--; var wi=(st['w'+p]||0)>0; if(wi)st['w'+p]--; var pi=(st['p'+p]||0)>0; if(pi)st['p'+p]--; var pr=mkPrice(c,p)*(1-MKK.comm)*unitK(p,fi,wi,pi)*(wi&&c==='liv'?1.1:1)*(pi&&c==='lon'?1.15:1); got+=pr; sat[p]=Math.min(1,sat[p]+0.25/MKC[c].D[p]); } st[p]-=n; sold+=n; if(ds){ ds.rev[p]+=0; } });
    if(got>0&&loanOverdue()){ var lc=Math.min(got*0.15,S.loan); S.loan-=lc; got-=lc; if(S.loan<0.01){ S.loan=0; S.loanDay=-1; } }
    S.money+=got; rev+=got; if(ds){ ds.mk=(ds.mk||0)+got; } m.last[c]={sold:sold,got:got};
    m.vol[c]=(m.vol[c]||0)*0.7+sold*0.3; sat.yarn*=0.3; sat.cloth*=0.3;
    if(m.ag[c]&&S.day%7===6){ S.money-=MKC[c].fee; if(ds)ds.exp.trade=(ds.exp.trade||0)+MKC[c].fee; }
  });
  Object.keys(m.bought).forEach(function(c){ if(!m.bought[c])return; var dv=(m.bv[c]||0)*MKK.unitP*MKK.divK*drMul('millK',c); S.money+=dv; if(ds)ds.div=(ds.div||0)+dv; });
  var vs=ds?ds.sold.yarn+ds.sold.cloth:0; m.vol.vil=(m.vol.vil||0)*0.7+vs*0.3;
  m.swing=Math.max(0.75,Math.min(1.3,m.swing*rnd(0.9,1.1)+(1-m.swing)*0.2));
  var w=m.wk; w.got=(w.got||0)+rev;
  var nat=mkNat().you; m.best=Math.max(m.best||0,nat);
  if(!m.won&&drWinDay(nat)){ m.won=1; m.winPending=1; }
  return rev;
}
function mkDayText(){ var m=mkS(), parts=[]; Object.keys(m.last||{}).forEach(function(c){ var l=m.last[c]; if(l.sold)parts.push(mkName(c)+': '+l.sold+' '+T2('шт.','pcs')+' · '+fmt(l.got)); }); return parts.join(' · '); }
/* ---- UI ---- */
function mkMap(){ var m=mkS(), h='<svg viewBox="0 0 520 560" class="mkmap"><rect width="520" height="560" fill="#9cc0d0"/>';
  MAPP.forEach(function(d){ h+='<path d="'+d+'" fill="#b9c98f" stroke="#5a4428" stroke-width="2.5" stroke-linejoin="round"/>'; });
  var v=MKC.vil; Object.keys(MKC).forEach(function(c){ if(c==='vil')return; var d=MKC[c]; if(m.ag[c])h+='<path d="M'+v.x+' '+v.y+' L'+d.x+' '+d.y+'" stroke="'+(d.route[0]==='канал'?'#3d78a8':'#7a5230')+'" stroke-width="3" stroke-dasharray="5 4" fill="none"/>'; });
  Object.keys(MKC).forEach(function(c){ var d=MKC[c], op=mkOpen(c), col=c==='vil'?'#d9a441':m.ag[c]?'#86d06f':op?'#e0c27a':'#999';
    h+='<g class="mkpin" data-act="mksel" data-c="'+c+'"><circle cx="'+d.x+'" cy="'+d.y+'" r="'+(MKSEL.c===c?9:7)+'" fill="'+col+'" stroke="#2a1c14" stroke-width="3"/></g>'; });
  var L={vil:[14,-30],man:[16,6],liv:[-16,6],lon:[12,-6],gla:[12,-10]};
  Object.keys(MKC).forEach(function(c){ var d=MKC[c], o=L[c], right=o[0]<0, x=d.x+o[0], y=d.y+o[1], t=mkName(c), w=t.length*7.4+10;
    h+='<g data-act="mksel" data-c="'+c+'" opacity="'+(mkOpen(c)?1:0.65)+'"><rect x="'+(right?x-w:x)+'" y="'+y+'" width="'+w+'" height="18" fill="#e9ddc0" stroke="#6b4423"/><text x="'+(right?x-5:x+5)+'" y="'+(y+13)+'" font-family="Georgia" font-weight="700" font-size="13" fill="#2a1c14" text-anchor="'+(right?'end':'start')+'">'+t+'</text></g>'; });
  return h+'</svg>'; }
function mkBar(c){ var y=mkShare(c), k=Math.min(1-y,compVol(c)/Math.max(mkDem(c),youVol(c)+compVol(c))); return '<div class="mkbar"><i style="width:'+(y*100).toFixed(1)+'%;background:#d9a441"></i><i style="width:'+(k*100).toFixed(1)+'%;background:'+MKC[c].col+'"></i></div>'; }
function mkCard(c){ var d=MKC[c], m=mkS(), op=mkOpen(c), sel=MKSEL.c===c, h='<div class="mkcard'+(sel?' sel':'')+(op?'':' lock')+'" data-act="mksel" data-c="'+c+'">';
  h+='<h3>'+mkName(c)+'<span>'+(c==='vil'?T2('здесь','here'):(invHas('rail')?T2('железная дорога','railway'):L2(d.route))+' · '+mkDays(c)+' '+T2('дн.','d')+' · '+T2('ткань ','cloth ')+fmt(mkTc(c,'cloth'))+T2(', пряжа ',', yarn ')+fmt(mkTc(c,'yarn'))+'/'+T2('шт','pc'))+'</span></h3>';
  if(!op)return h+'<p class="dim">'+T2('Откроется ','Opens ')+L2(d.lockT)+'.</p></div>';
  h+='<div class="mkrow"><span>'+T2('Спрос в день','Demand per day')+'</span><span>'+T2('пряжа','yarn')+' '+d.D.yarn+' · '+T2('ткань','cloth')+' '+d.D.cloth+'</span></div>';
  h+='<div class="mkrow"><span>'+T2('Цена сейчас','Price now')+'</span><span>'+fmt(mkPrice(c,'yarn'))+' · '+fmt(mkPrice(c,'cloth'))+'</span></div>';
  h+='<div class="mkrow"><span>'+T2('Ваша доля здесь','Your share here')+'</span><span>'+Math.round(mkShare(c)*100)+'%</span></div>'+mkBar(c);
  if(c!=='vil'){ h+='<p class="dim" style="margin:2px 0 6px">'+T2('Ваше влияние в городе считается по доле товара, который вы сюда возите: и пряжи, и ткани.','Your influence in a city is the share of the goods you bring here: yarn and cloth both count.')+'</p>';
    if(m.ag[c]&&!m.bought[c]){ var yv=Math.round(m.vol[c]||0), kv=Math.round(compVol(c));
      h+='<p class="'+(yv>kv?'good':'dim')+'" style="margin:2px 0 6px">'+(yv>kv?T2('Вы продаёте здесь больше конкурента ('+yv+' против '+kv+' в день). Его можно выкупить.','You outsell your rival here ('+yv+' against '+kv+' a day). You can buy him out.')
        :T2('Конкурент продаёт '+kv+' в день, вы '+yv+'. Чтобы обогнать его, везите сюда больше'+(kv-yv<=40?': осталось совсем немного.':'. Автоотправка сама везёт товар сначала туда, где вы ближе к победе.'),'Your rival sells '+kv+' a day, you '+yv+'. To overtake him, bring more here'+(kv-yv<=40?': you are very close.':'. Auto-shipping sends goods first where you are closest to winning.')))+'</p>'; } }
  if(c==='vil')return h+'<p class="dim">'+T2('Продаёте сами у торговца на площади или автопродажей дока. Конкурент: ','You sell to the merchant in the square or via dock auto-sale. Rival: ')+L2(d.comp)+(S.riv&&S.riv.bought?T2(' (выкуплен)',' (bought out)'):'')+'.</p></div>';
  var why=mkBuyWhy(c);
  h+='<div class="mkrow"><span>'+T2('Конкурент','Rival')+'</span><span>'+L2(d.comp)+(m.bought[c]?T2(' · выкуплен',' · bought out'):' · '+Math.round(compVol(c))+' '+T2('шт. в день','pcs a day'))+'</span></div>';
  if(m.bought[c])h+=drHtml('mill',c);
  if(m.bought[c])h+='<p class="dim">'+T2('Его фабрика теперь ваша: она приносит ','His mill is now yours: it brings in ')+fmt((m.bv[c]||0)*MKK.unitP*MKK.divK*drMul('millK',c))+T2(' в день.',' a day.')+'</p>';
  else if(m.ag[c])h+='<button class="btn" data-act="mkbuy" data-c="'+c+'" data-dis="mkbuy:'+c+'">'+T2('Выкупить','Buy out')+' '+fmt(mkBuyPrice(c))+'</button>'+(why?'<small class="dim"> '+why+'</small>':'');
  if(!m.ag[c])return h+'<p class="dim">'+T2('Чтобы продавать здесь, нужен агент: ','To sell here you need an agent: ')+fmt(d.ag)+T2(' сразу и ',' up front and ')+fmt(d.fee)+T2(' в неделю, берёт ',' a week, takes ')+Math.round(MKK.comm*100)+'%.</p><button class="btn pri" data-act="mkag" data-c="'+c+'" data-dis="mkag:'+c+'">'+T2('Открыть агентство','Open an agency')+' '+fmt(d.ag)+'</button></div>';
  var st=mkCSt(c), tr=m.ship.filter(function(s){ return s.c===c; });
  h+='<div class="mkrow"><span>'+T2('На складе агента','At the agent')+'</span><span>'+T2('пряжа','yarn')+' '+st.yarn+' · '+T2('ткань','cloth')+' '+st.cloth+'</span></div>';
  if(tr.length)h+='<div class="mkrow"><span>'+T2('В пути','In transit')+'</span><span>'+tr.map(function(s){ return s.n+' '+(s.p==='yarn'?T2('пряжи','yarn'):T2('ткани','cloth'))+', '+Math.max(0,s.d-S.day)+' '+T2('дн.','d'); }).join(' · ')+'</span></div>';
  h+=drHtml('card',c);
  h+='<button class="btn" data-act="mkauto" data-c="'+c+'">'+(m.auto[c]?'✓ ':'')+T2('Автоотправка излишков: ','Auto-ship surplus: ')+(m.auto[c]?T2('вкл','on'):T2('выкл','off'))+'</button>';
  return h+'</div>'; }
function mkShipForm(){ var c=MKSEL.c, d=MKC[c]; if(c==='vil'||!mkOpen(c)||!mkHasAg(c))return '';
  var p=MKSEL.p, n=Math.max(0,Math.min(MKSEL.n,Math.floor(S.stock[p]))), cost=n*mkTc(c,p);
  return '<section class="mkship"><b>'+T2('Отправить партию в ','Send a shipment to ')+mkName(c)+'</b><div class="row">'+
   '<button class="btn'+(p==='yarn'?' pri':'')+'" data-act="mkp" data-v="yarn">'+T2('Пряжа','Yarn')+' ('+Math.floor(S.stock.yarn)+')</button><button class="btn'+(p==='cloth'?' pri':'')+'" data-act="mkp" data-v="cloth">'+T2('Ткань','Cloth')+' ('+Math.floor(S.stock.cloth)+')</button></div>'+
   '<div class="row"><button class="btn" data-act="mkn" data-v="-10">−10</button><button class="btn" data-act="mkn" data-v="-1">−1</button><b class="mono big">'+n+'</b><button class="btn" data-act="mkn" data-v="1">+1</button><button class="btn" data-act="mkn" data-v="10">+10</button><button class="btn" data-act="mkn" data-v="all">'+T2('Всё','All')+'</button></div>'+
   '<p class="dim">'+T2('Перевозка ','Freight ')+fmt(cost)+' · '+T2('прибудет через ','arrives in ')+mkDays(c)+' '+T2('дн.','d')+' · '+T2('там сейчас ','price there ')+fmt(mkPrice(c,p))+'</p>'+
   '<button class="btn pri" data-act="mkgo" data-dis="mkgo">'+T2('Отправить','Send')+'</button></section>'; }
function dMarkets(){ var nat=mkNat(), h='<div class="dhead"><h2>'+T2('Рынки Британии','Markets of Britain')+'</h2><button class="btn" data-act="close">'+T2('Закрыть','Close')+'</button></div>';
  h+='<section class="mkshare"><b>'+T2('Ваша доля рынка Британии: ','Your share of the British market: ')+Math.round(nat.you*100)+'%</b> · '+T2('цель ','goal ')+Math.round(MKK.win*100)+'%<div class="mkbar big"><i style="width:'+(nat.you*100).toFixed(1)+'%;background:#d9a441"></i>';
  var leg='<span><b style="background:#d9a441"></b>'+T2('Вы','You')+' '+Math.round(nat.you*100)+'%</span>';
  Object.keys(MKC).forEach(function(c){ var v=nat.comp[c]; if(c==='vil'&&S.riv&&S.riv.bought)return; h+='<i style="width:'+(v*100).toFixed(1)+'%;background:'+MKC[c].col+'"></i>'; leg+='<span><b style="background:'+MKC[c].col+'"></b>'+L2(MKC[c].comp)+' '+Math.round(v*100)+'%</span>'; });
  h+='</div><div class="mkleg">'+leg+'<span><b style="background:#4a3f33"></b>'+T2('Не занято','Unclaimed')+'</span></div></section>';
  h+=drHtml('head');
  h+='<div class="mkgrid"><div class="mkmapw">'+mkMap()+'</div><div class="mkcards">';
  Object.keys(MKC).forEach(function(c){ h+=mkCard(c); });
  h+=mkShipForm()+'</div></div>';
  var lt=mkDayText(); if(lt)h+='<p class="dim">'+T2('Агенты продали вчера: ','Agents sold yesterday: ')+lt+'</p>';
  return h; }
function mkDisabled(k,a){ if(k==='mkbuy')return !!mkBuyWhy(a); if(k==='mkag')return S.money<MKC[a].ag||!mkOpen(a); if(k==='mkgo'){ var c=MKSEL.c, n=Math.min(MKSEL.n,Math.floor(S.stock[MKSEL.p])); return n<=0||S.money<n*mkTc(c,MKSEL.p); } return false; }
function mkAct(a,d){ var m=mkS();
  if(a==='mksel'){ MKSEL.c=d.c; }
  else if(a==='mkag'){ var c=d.c; if(m.ag[c]||!mkOpen(c)||S.money<MKC[c].ag)return; spend(MKC[c].ag,'build'); m.ag[c]=1; MKSEL.c=c; note(T2('Агентство открыто: ','Agency opened: ')+mkName(c)+'.'); }
  else if(a==='mkauto'){ m.auto[d.c]=!m.auto[d.c]; }
  else if(a==='mkbuy'){ var cb=d.c; if(mkBuyWhy(cb))return; var pr=mkBuyPrice(cb); m.bv[cb]=compVol(cb); spend(pr,'build'); m.bought[cb]=1; note(T2('Вы выкупили ','You bought out ')+L2(MKC[cb].comp)+'. '+T2('Его продажи теперь ваши.','His sales are now yours.')); }
  else if(a==='mkp'){ MKSEL.p=d.v; }
  else if(a==='mkn'){ if(d.v==='all')MKSEL.n=Math.floor(S.stock[MKSEL.p]); else MKSEL.n=Math.max(0,MKSEL.n+parseInt(d.v,10)); }
  else if(a==='mkgo'){ var n=mkShip(MKSEL.c,MKSEL.p,MKSEL.n,false); if(n)note(T2('Отправлено: ','Shipped: ')+n+' → '+mkName(MKSEL.c)+'.'); }
  renderDlg(); }
function mkWinCheck(){ var m=mkS(); if(drPopup())return; if(m.winPending&&MODE==='walk'&&!DLG){ m.winPending=0; openDlg('mkwin'); } }
function dMkWin(){ return '<div class="dhead"><h2>'+T2('Король текстиля','King of Textiles')+'</h2></div>'+
  '<p>'+T2('Утро. Над долиной дымят ваши трубы, по каналу идут баржи с вашими тюками, а от Ливерпуля до Лондона на прилавках лежит ткань с вашим клеймом. Половина Британии одевается в то, что сделали ваши люди.','Morning. Your chimneys smoke over the valley, barges with your bales move along the canal, and from Liverpool to London the counters carry cloth with your mark. Half of Britain dresses in what your people have made.')+'</p>'+
  '<p>'+T2('Дед Чарльз долго смотрит с моста на фабрику, а потом говорит: «Я думал, оставляю тебе развалины. А ты построил всё это».','Grandfather Charles looks at the mill from the bridge for a long while, then says: “I thought I was leaving you ruins. And you built all this.”')+'</p>'+
  '<p>'+T2('Газеты называют вас королём текстиля. Но работа не кончается: рынки растут, изобретатели не спят, и у вас ещё много дел.','The newspapers call you the king of textiles. But the work does not end: markets grow, inventors never sleep, and you still have much to do.')+'</p>'+
  '<button class="btn pri" data-act="close">'+T2('Продолжить','Continue')+'</button>'; }

var TASKS3=[
 {k:'mkman',t:'Открыть агентство в Манчестере',d:'После летучего челнока в конторе откройте «Рынки Британии» и наймите агента в Манчестере.',done:function(){ return !!(S.mk&&S.mk.ag&&S.mk.ag.man); }},
 {k:'mkship',t:'Отправить первую партию',d:'В окне рынков выберите Манчестер, товар и количество и нажмите «Отправить». Через пару дней агент продаст товар.',done:function(){ return !!(S.mk&&S.mk.shipped); }},
 {k:'mkgraves',t:'Выкупить фабрику Грейвса',d:'Обгоните Грейвса по обороту или получите водяную раму, накопите денег и предложите ему выкуп.',done:function(){ return !!(S.riv&&S.riv.bought); }},
 {k:'mkliv',t:'Открыть агентство в Ливерпуле',d:'После водяной рамы откройте агента в Ливерпуле: там огромный спрос на ткань для Америки.',done:function(){ return !!(S.mk&&S.mk.ag&&S.mk.ag.liv); }},
 {k:'mk10',t:'Доля рынка Британии 10%',d:'Отправляйте больше товара в города. Включите автоотправку у агентов, чтобы излишки уходили сами.',done:function(){ return !!(S.mk&&S.mk.best>=0.1); }},
 {k:'mkbuy',t:'Выкупить крупного конкурента',d:'В городе, где вы продаёте больше конкурента, его фабрику можно выкупить. Его продажи станут вашими.',done:function(){ return !!(S.mk&&S.mk.bought&&Object.keys(S.mk.bought).some(function(c){return S.mk.bought[c];})); }},
 {k:'mk25',t:'Доля рынка Британии 25%',d:'Расширяйте фабрику и открывайте новые города.',done:function(){ return !!(S.mk&&S.mk.best>=0.25); }},
 {k:'mk50',t:'Король текстиля: доля 50%',d:'Половина рынка Британии. Цель игры.',done:function(){ return !!(S.mk&&S.mk.won); }}
];
