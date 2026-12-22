/* ЧЕРНОВИК 1: у городов свои вкусы */
var TASTEK={plain:0.35, of:{liv:'fine', lon:'fine', gla:'white'}};
function drTasteName(t){ return t==='fine'?T2('тонкую ткань (из пряжи мюль-машины)','fine cloth (from mule yarn)'):T2('белёную ткань (из белильни)','bleached cloth (from the bleachery)'); }
DRM.push({name:'taste',
  taste:function(c){ return TASTEK.of[c]||null; },
  card:function(c){ var t=TASTEK.of[c]; var x=t?T2('Здесь хотят '+drTasteName(t)+'. Простой ткани город берёт не больше '+Math.floor(MKC[c].D.cloth*TASTEK.plain)+' в день.','This town wants '+drTasteName(t)+'. It takes no more than '+Math.floor(MKC[c].D.cloth*TASTEK.plain)+' plain cloth a day.'):T2('Берут любую ткань.','They take any cloth.'); return '<p class="'+(t?'bad':'dim')+'" style="margin:2px 0 6px">'+x+'</p>'; }
});
