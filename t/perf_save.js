// 1) сохранение, сделанное в v94, открывается в новой версии во всех сценах; 2) время кадра старой и новой версии
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch(),errs=[];
const cx=await b.newContext({viewport:{width:1296,height:800},locale:'ru-RU'}); await cx.route('**/fonts.g*/**',r=>r.abort());
fs.mkdirSync('/tmp/sv',{recursive:true}); const cur='/tmp/sv/i.html';
// у черновиков свой ключ сохранения: сохранение v94 кладём под ключ проверяемой сборки
const keyOf=f=>fs.readFileSync(f,'utf8').match(/SAVE_KEY='([^']+)'/)[1], K0=keyOf('release/v94.html'), K1=keyOf('fabrikant3.html');
const perf=async(pg,tag)=>{ for(const [sc,x,y,h] of [['village',300,200,12],['village',150,300,22],['factory',100,150,12],['home',88,100,12],['yard',90,100,12],['casino',88,96,19]]){
 const r=await pg.evaluate(async([sc,x,y,h])=>{const f=__fab;f.S.dayT=(h-6)*60;f.tp(sc,x,y);await new Promise(r=>setTimeout(r,900));let n=0,t0=performance.now(),mx=0,l=t0;return await new Promise(res=>{const k=()=>{const q=performance.now();mx=Math.max(mx,q-l);l=q;n++;if(q-t0>1500)res([(1000*n/(q-t0)).toFixed(0)+' к/с','макс '+mx.toFixed(0)+' мс']);else requestAnimationFrame(k);};requestAnimationFrame(k);});},[sc,x,y,h]); console.log(tag,sc,h+'ч',r.join(' ')); } };
for(const [src,tag] of [['release/v94.html','v94'],['fabrikant3.html','новая']]){
 fs.copyFileSync(src,cur); const pg=await cx.newPage(); pg.on('pageerror',e=>errs.push(tag+' '+e.stack.slice(0,250)));
 const t=Date.now(); await pg.goto('file://'+cur); await pg.waitForTimeout(500);
 if(tag==='v94'){ await pg.evaluate(()=>document.querySelector('[data-act=newgame]').click()); await pg.waitForTimeout(300);
  await pg.evaluate(()=>{for(let i=0;i<14;i++){const e=document.querySelector('[data-act=inext]')||document.querySelector('[data-act=ctrlset]')||document.querySelector('[data-act=close]');if(e)e.click();} const f=__fab,S=f.S;S.houseDone=1;S.money=7777;S.bp={jenny:true,loom:true,wheel:true};S.sheep=3;S.rep={roof:1,loom:1,floor:1,fence:1};f.setLand();S.wool=50;['gate','belt','spinner','belt','loom','belt','dock'].forEach((t,x)=>f.place(x,0,t));for(let x=2;x<11;x++)f.place(x,1,'shaft');f.place(11,1,'wheel');for(let i=0;i<3;i++)S.workers.push({id:S.nid++,name:'W'+i,speed:1,stam:1,wage:24,energy:100});S.cands=S.cands||[];f.tp('factory',100,150);}); await perf(pg,tag);
  await pg.evaluate(()=>__fab.tp('factory',200,170)); await pg.waitForTimeout(16000);
  await pg.evaluate(([a,b])=>{const v=localStorage.getItem(a);if(!v)throw new Error('v94 не сохранилась');localStorage.setItem(b,v);},[K0,K1]);
 } else { const has=await pg.evaluate(()=>{const e=document.querySelector('[data-act=continue]')||document.querySelector('[data-act=close]');if(e)e.click();return [e&&e.textContent,__fab.S.money|0,__fab.S.pl.sc,__fab.S.pl.x,__fab.S.pl.y,__fab.S.grid.flat().filter(Boolean).length,__fab.S.workers.length];}); console.log('сохранение v94 →',JSON.stringify(has)); await pg.waitForTimeout(600); await perf(pg,tag); }
 await pg.close(); }
console.log(JSON.stringify(errs)); await b.close();})();
