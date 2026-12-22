// музыка по времени суток, зацикливание и ползунки громкости
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:1296,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.route('**/fonts.g*/**',r=>r.abort());
await p.goto('file://'+path.resolve('fabrikant3.html'));await p.waitForTimeout(400);await p.click('[data-act=newgame]');await p.waitForTimeout(300);
for(let i=0;i<14;i++)await p.evaluate(()=>{const e=document.querySelector('[data-act=inext]')||document.querySelector('[data-act=ctrlset]')||document.querySelector('#dlg [data-act=close]');if(e)e.click();});
await p.mouse.click(5,5);await p.waitForTimeout(1500);
const st=()=>p.evaluate(()=>({slot:__fab.MUS.slot,playing:__fab.MUS.src.length,dayT:Math.round(__fab.S.dayT),vol:[__fab.MUS.vol,__fab.SND.vol]}));
for(const h of [6,12,17.9,18.5,19,23,6]){await p.evaluate(h=>{__fab.S.dayT=(h-6)*60;},h);await p.waitForTimeout(400);console.log(h+':00',JSON.stringify(await st()));}
await p.waitForTimeout(15000);console.log('после 15 с (круг повторён)',JSON.stringify(await st()),await p.evaluate(()=>__fab.MUS.log.join()));
await p.evaluate(()=>__fab.openDlg('menu'));await p.waitForTimeout(400);
for(const k of ['mus','sfx']){const r=await p.locator('#dlg input[data-vol='+k+']').boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await p.mouse.move(r.x+r.width*(k==='mus'?0.2:0.8),r.y+r.height/2,{steps:8});await p.waitForTimeout(500);await p.mouse.up();}
await p.screenshot({path:'/tmp/vol.png'});console.log('после перетаскивания',JSON.stringify(await st()));
await p.locator('#dlg input[data-vol=mus]').fill('0');await p.waitForTimeout(600);console.log('музыка 0',JSON.stringify(await st()));
await p.reload();await p.waitForTimeout(500);console.log('после перезагрузки',await p.evaluate(()=>[__fab.MUS.vol,__fab.SND.vol]));
console.log('errs',errs);await b.close();})();
