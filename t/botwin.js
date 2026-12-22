// бот: строит фабрику настоящими функциями игры и пропускает дни настоящим diarySkip; ищет день победы
// запуск: node t/botwin.js  (после bash build.sh)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch();
const run=async(style)=>{const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.g*/**',r=>r.abort());
 await p.goto('file://'+path.resolve(process.env.F||'fabrikant3.html'));await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('[data-act=newgame]').click());await p.waitForTimeout(200);
 const r=await p.evaluate(style=>{const f=__fab,S=f.S;
  const K={spon:{every:1,buys:6,res:300,spons:1},fast:{every:1,buys:6,res:300},mid:{every:1,buys:2,res:800},slow:{every:3,buys:1,res:1500}}[style];
  const pay=x=>{ if(S.money<x)return false; S.money-=x; return true; };
  S.houseDone=1;S.rep={roof:1,loom:1,floor:1,fence:1};S.day=8;S.money=1500;S.hall=1;S.bp={jenny:true,loom:true,wheel:true};
  S.money-=60+250+150+45+90+70; S.land=2; S.inG=false; f.calS().mgr=0;
  const grid=()=>{const [W,H]=f.dims(), old=S.grid; S.grid=Array.from({length:H},(_,y)=>Array.from({length:W},(_,x)=>null)); return old;};
  const C=(t,dir)=>t==='belt'?{type:'belt',dir:1,item:null}:t==='shaft'?{type:'shaft'}:t==='wheel'?{type:'wheel'}:t==='gate'?{type:'gate',on:true,t:0}:t==='dock'?{type:'dock'}:{type:t,inb:0,out:0,prog:0,busy:false};
  // схема: строки-линии и строки-валы, справа вал и колёса
  const plan=()=>{const [W,H]=f.dims(), L=[]; const rows=[0,2,3,5,6,8,9].filter(y=>y<H); rows.forEach(y=>{for(let x0=0;x0+7<=W-2;x0+=7)L.push([x0,y]);}); return L;};
  let lines=[];
  const build=()=>{const [W,H]=f.dims(); grid(); [1,4,7].filter(y=>y<H).forEach(y=>{for(let x=0;x<W-1;x++)S.grid[y][x]=C('shaft');}); for(let y=0;y<H;y++){S.grid[y][W-2]=C('shaft');}
    let wheels=Math.min(H,Math.ceil(lines.length*7/10)); for(let y=0;y<wheels;y++)S.grid[y][W-1]=C('wheel');
    lines.forEach(([x0,y])=>{['gate','belt','spinner','belt','loom','belt','dock'].forEach((t,i)=>S.grid[y][x0+i]=C(t));}); };
  const addWorker=()=>{const id=S.nid++; S.workers.push({id:id,name:'W'+id,speed:1,stam:1,wage:50,energy:100});};
  const addLine=()=>{const free=plan().filter(a=>!lines.some(l=>l[0]===a[0]&&l[1]===a[1])); if(!free.length)return false;
    const w0=Math.ceil(lines.length*7/10), w1=Math.ceil((lines.length+1)*7/10), cost=30+60+15+15+6+9+(w1-w0)*50+100; if(S.money<cost+K.res*(lines.length?1:0))return false; S.money-=cost; lines.push(free[0]); addWorker();addWorker(); build(); return true; };
  addLine();
  const log={style,days:{},lines:0};
  const mark=k=>{if(!log.days[k])log.days[k]=S.day+1;};
  let hold=0;
  for(let i=0;i<700&&!f.mkS().won;i++){
    const m=f.mkS(), c=f.calS(); c.ev=null; c.broken=0; c.mgr=lines.length>=4?1:0; f.ordS().act=[];
    if(S.day%K.every===0){ for(let n=0;n<K.buys;n++){
      const full=lines.length>=plan().length;
      if(full&&S.land<3&&S.money>(S.land===1?250:3000)+K.res){ if(S.land===2&&S.day<0)break; S.money-=(S.land===1?250:3000); S.land++; build(); continue; }
      let did=false;
      for(const [k,arr] of [['upS',[60,150,350]],['upL',[90,220,500]],['upS2',[120,300,700]],['upL2',[160,380,850]]]){ if(S[k]<3&&lines.length>=1&&S.money>arr[S[k]]+K.res){S.money-=arr[S[k]];S[k]++;did=true;break;} }
      if(did)continue;
      const ag=['man','liv','lon','gla'].find(x=>!m.ag[x]&&f.mkOpen(x)&&S.money>f.MKC[x].ag+K.res);
      if(ag){S.money-=f.MKC[ag].ag;m.ag[ag]=1;m.auto[ag]=1;mark('agent_'+ag);continue;}
      const cost=20*Math.pow(2,S.ad); if(S.ad<5&&lines.length>=1&&S.money>cost+K.res){S.money-=cost;S.ad++;continue;}
      if(addLine())continue;
      break; } }
    // изобретения: в день выхода за сбор, а спонсор получает раньше, в день прототипа
    f.INV.forEach(u=>{ const st=f.invS(u.id); if(st.q>=4)return; let pr=null;
      if(K.spons&&u.spons&&S.day>=u.proto&&S.money>=u.spons+K.res)pr=u.spons; else if(S.day>=u.rel&&u.fee&&S.money>=(u.fee.money||0)+K.res)pr=u.fee.money||0;
      if(pr!==null){ S.money-=pr; st.q=4; mark('inv_'+u.id); } });
    // мюль-машины после изобретения: тонкая пряжа
    if(f.invS('mule').q>=4&&S.grid){ S.grid.forEach(r=>r.forEach(cl=>{ if(cl&&cl.type==='spinner'&&cl.v!=='mule'&&S.money>200+K.res){S.money-=200;cl.v='mule';} })); }
    // черновики: всплывающие решения и подъём мануфактур
    if(f.drS){ for(let q=0;q<9&&f.drS().pop.length;q++){ const h=f.drS().pop[0], v=f.drView(); const first=(h.m==='fight'&&v&&v.o.length>1&&/лавоч|shopkeep/.test(v.o[1][0]))?1:0; if(!f.drChoose(first)&&!f.drChoose((v.o.length-1))&&!f.drChoose(0))break; (log.pop=log.pop||{})[h.m]=((log.pop||{})[h.m]||0)+1; }
      if(f.DRM.some(d=>d.name==='mill'))Object.keys(m.bought).forEach(x=>{ if(f.miLv(x)<3){ if(f.miLv(x)===1&&S.money>10000&&S.stock.cloth<120)S.stock.cloth=120; if(!f.miWhy(x)){ f.drAct({m:'mill',c:x}); mark('mill_'+x+'_'+f.miLv(x)); } } }); }
    ['man','liv','lon','gla'].forEach(x=>{ if(!f.mkBuyWhy(x)){ const pr=f.mkBuyPrice(x); if(S.money>=pr){ m.bv[x]=f.compVol(x); S.money-=pr; m.bought[x]=1; mark('buy_'+x); } } });
    const d0=S.day; f.diarySkip(1); if(S.day===d0){log.stuck=f.skipWhy(1);break;}
    const nat=f.mkNat().you; if(nat>=0.1)mark('share10'); if(nat>=0.25)mark('share25'); if(nat>=0.5)mark('share50');
    if(i%200===0)(log.track=log.track||[]).push([S.day,Math.round(S.money),lines.length,Math.round(nat*100),S.ds?0:0,Math.round(m.vol.man||0),Math.round(m.vol.liv||0),S.ad,S.upS2+S.upL2,Math.round(f.lastSum().net)]);
    if(lines.length)mark('factory');
  }
  log.won=f.mkS().won?S.day:null; log.money=Math.round(S.money); log.lines=lines.length; log.land=S.land; log.vol=Object.fromEntries(Object.entries(f.mkS().vol).map(([k,v])=>[k,Math.round(v)])); log.bought=Object.keys(f.mkS().bought);
  return log;},style);
 await p.close(); return {r,errs:errs.slice(0,3)};};
for(const s of (process.env.ST||'spon,fast,mid,slow').split(',')){const x=await run(s);console.log(JSON.stringify(x));}
await b.close();})();
