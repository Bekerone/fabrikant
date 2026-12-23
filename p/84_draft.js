/* ===== ЧЕРНОВИК: общий каркас новых механик и правило победы ===== */
var DRM=[];
var DRWIN={cities:3,own:0.2,days:7};
function drS(){ return S.dr||(S.dr={pop:[],hold:0}); }
function drEach(k,a){ var r=[]; DRM.forEach(function(m){ if(m[k])r.push(m[k](a)); }); return r; }
function drMul(k,a){ return drEach(k,a).reduce(function(x,v){ return x*v; },1); }
function drSum(k,a){ return drEach(k,a).reduce(function(x,v){ return x+(v||0); },0); }
function drHtml(k,a){ return drEach(k,a).join(''); }
function drFirst(k,a){ return drEach(k,a).filter(function(v){ return !!v; })[0]||''; }
function drTaste(c){ var t=null; DRM.forEach(function(m){ if(m.taste)t=m.taste(c)||t; }); return t; }
/* сколько товара нужного качества отправить / сколько город купит */
function drPick(c,p,q,have,n){ var t=drTaste(c); if(p==='cloth'&&t===q)return Math.min(have,n); return Math.max(0,Math.min(have,n-(Math.floor(S.stock[p])-have))); }
function drSellable(c,p,st){ var t=drTaste(c); if(p!=='cloth'||!t)return 1e9; return (st[t==='fine'?'fcloth':'wcloth']||0)+Math.floor(MKC[c].D.cloth*TASTEK.plain); }
function drCap(c,p){ var t=drTaste(c), D=MKC[c].D[p]; if(p!=='cloth'||!t)return D; var m=t==='fine'?fineS().cloth:whS().cloth; return Math.min(D,Math.floor(m)+Math.floor(D*TASTEK.plain)); }
/* всплывающий выбор: {m:имя модуля, ...}; модуль отдаёт {t, x, o:[[подпись, цена, функция]]} */
function drAsk(q){ var d=drS(); if(!d.pop.some(function(e){ return e.m===q.m&&e.id===q.id; })){ d.pop.push(q); calS().sig=1; } }
function drView(){ var q=drS().pop[0]; if(!q)return null; var m=DRM.filter(function(x){ return x.name===q.m; })[0]; return m?m.popup(q):null; }
function drPopup(){ if(!S.dr||!S.dr.pop.length||MODE!=='walk'||DLG)return false; openDlg('draft'); return true; }
function drChoose(i){ var v=drView(), d=drS(); if(!v){ d.pop.shift(); return true; } var o=v.o[i]; if(!o||(o[1]>0&&S.money<o[1]))return false; var q=d.pop.shift(); if(o[1])spend(o[1],'build'); if(o[2])o[2](q); save(); return true; }
function drAct(d){ if(d.k==='pop'){ if(drChoose(+d.i)){ if(drS().pop.length)renderDlg(); else closeDlg(); } return; } DRM.forEach(function(m){ if(m.name===d.m&&m.act)m.act(d); }); save(); renderDlg(); }
function dDraft(){ var v=drView(); if(!v){ drS().pop.shift(); return '<button class="btn pri" data-act="close">'+T2('Дальше','Continue')+'</button>'; }
  return '<div class="dhead"><h2>'+v.t+'</h2></div><p>'+v.x+'</p>'+v.o.map(function(o,i){ return '<button class="btn'+(i?'':' pri')+'"'+(o[1]>0&&S.money<o[1]?' disabled':'')+' data-act="draft" data-k="pop" data-i="'+i+'" style="display:block;width:100%;margin:6px 0">'+o[0]+(o[1]?' · '+fmt(o[1]):'')+'</button>'; }).join(''); }
DBUILD.draft=dDraft;
function drDay(){ drEach('day'); }
/* победа: 50% рынка, не меньше трёх городов по 20%, семь дней подряд */
function drCities(){ return Object.keys(MKC).filter(function(c){ return c!=='vil'&&youVol(c)/mkDem(c)>=DRWIN.own; }).length; }
function drWinDay(nat){ var d=drS(); d.hold=(nat>=MKK.win&&drCities()>=DRWIN.cities)?d.hold+1:0; return d.hold>=DRWIN.days; }
DRM.push({name:'win',head:function(){ return '<p class="dim" style="margin:4px 0"><b>'+T2('Черновик ','Draft ')+DRTAG+'.</b> '+T2('Для победы: 50% рынка, не меньше трёх городов (кроме деревни) по 20% в каждом, и так 7 дней подряд. Сейчас городов: ','To win: 50% of the market, at least three towns (not the village) at 20% each, held for 7 days. Towns now: ')+drCities()+' · '+T2('дней подряд: ','days in a row: ')+drS().hold+'</p>'; }});
