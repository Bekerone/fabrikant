/* ЧЕРНОВИК 2: конкуренты дают отпор */
var FIGHTK={start:0.6, wins:10, days:25, rest:10, moves:['price','poach','wool']};
function fiS(){ var d=drS(); return d.fi||(d.fi={war:null,won:{},n:0,cool:0,boost:{}}); }
function fiWar(){ return fiS().war; }
DRM.push({name:'fight',
  priceK:function(c){ var w=fiWar(); return w&&w.c===c&&w.move==='price'&&!w.paid?0.8:1; },
  rivK:function(c){ var f=fiS(), w=f.war, k=f.won[c]?0.85:(f.boost[c]||1); if(w&&w.c===c)k*=1.15; return k; },
  wageK:function(){ var w=fiWar(); return w&&w.move==='poach'&&w.raise?1.25:1; },
  woolK:function(){ var w=fiWar(); return w&&w.move==='wool'&&!w.paid?1.4:1; },
  buyWhy:function(c){ var f=fiS(); if(f.won[c])return ''; var w=f.war; return w&&w.c===c?T2('Идёт торговая война: дней с перевесом ','Trade war: days ahead ')+w.wins+T2(' из ',' of ')+FIGHTK.wins:T2('Сначала он должен ответить вам, а вы выстоять','First he has to strike back and you have to hold out'); },
  day:function(){ var f=fiS(), m=mkS(), w=f.war;
    if(w){ w.days++; if(youVol(w.c)>compVol(w.c))w.wins++;
      if(w.wins>=FIGHTK.wins){ f.won[w.c]=1; f.war=null; f.cool=S.day+FIGHTK.rest; note(T2('Вы выстояли: ','You held out: ')+L2(MKC[w.c].comp)+T2(' отступает. Теперь его можно выкупить.',' backs down. Now you can buy him out.')); calS().sig=1; }
      else if(w.days>=FIGHTK.days){ f.boost[w.c]=Math.min(1.3,(f.boost[w.c]||1)*1.15); f.war=null; f.cool=S.day+FIGHTK.rest; note(T2('Вы не удержали перевес: ','You could not stay ahead: ')+L2(MKC[w.c].comp)+T2(' усилился.',' grows stronger.')); calS().sig=1; }
      return; }
    if(S.day<f.cool)return;
    var c=Object.keys(MKC).filter(function(c){ return c!=='vil'&&m.ag[c]&&!m.bought[c]&&!f.won[c]&&compVol(c)>0&&(m.vol[c]||0)>=FIGHTK.start*compVol(c); })[0];
    if(!c)return;
    f.war={c:c,move:FIGHTK.moves[f.n++%3],days:0,wins:0}; drAsk({m:'fight',id:'war'+f.n,c:c});
  },
  popup:function(q){ var w=fiWar(), n=L2(MKC[q.c].comp), t=n+T2(' наносят ответный удар',' strike back'), g=T2(' Война идёт до '+FIGHTK.days+' дней: продавайте в городе больше него в '+FIGHTK.wins+' из них.',' The war lasts up to '+FIGHTK.days+' days: outsell him there on '+FIGHTK.wins+' of them.');
    if(!w)return {t:t,x:T2('Война уже кончилась.','The war is over.'),o:[[T2('Дальше','Continue'),0,null]]};
    var cost=Math.round(mkBuyPrice(q.c)*0.1/50)*50;
    if(w.move==='price')return {t:t,x:T2('Он сбивает цену: ваш товар в этом городе подешевеет на пятую часть.','He cuts prices: your goods in this town lose a fifth of their price.')+g,o:[[T2('Держать цену и терпеть','Hold on and bear it'),0,null],[T2('Договориться с лавочниками, цена не упадёт','Deal with the shopkeepers, keep your price'),cost,function(){ w.paid=1; }]]};
    if(w.move==='poach')return {t:t,x:T2('Его люди ходят по вашему цеху и зовут к себе за большие деньги.','His men walk your shop floor and offer your workers more money.')+g,o:[[T2('Поднять всем плату на четверть до конца войны','Raise everyone by a quarter until the war ends'),0,function(){ w.raise=1; }],[T2('Отказать: уйдут двое лучших','Refuse: your two best leave'),0,function(){ var ws=S.workers.filter(function(x){ return !x.home; }).sort(function(a,b){ return b.speed-a.speed; }).slice(0,2); S.workers=S.workers.filter(function(x){ return ws.indexOf(x)<0; }); }]]};
    return {t:t,x:T2('Он скупает шерсть у ваших поставщиков: она подорожает почти в полтора раза.','He buys up wool from your suppliers: it will cost almost half as much again.')+g,o:[[T2('Заключить свой договор с фермерами','Sign your own deal with the farmers'),cost,function(){ w.paid=1; }],[T2('Терпеть дорогую шерсть','Bear the dear wool'),0,null]]};
  },
  card:function(c){ var w=fiWar(); if(!w||w.c!==c)return ''; return '<p class="bad" style="margin:2px 0 6px">'+T2('Торговая война: день ','Trade war: day ')+w.days+T2(' из ',' of ')+FIGHTK.days+T2(', с перевесом ',', ahead on ')+w.wins+T2(' из ',' of ')+FIGHTK.wins+'.</p>'; }
});
