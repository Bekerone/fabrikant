const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:1100,height:700}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('file://'+require('path').resolve(__dirname,'../itch/index.html'));await p.click('[data-act=newgame]');await p.waitForTimeout(1500);
const st=()=>p.evaluate(()=>{const M=window.__fab.MUS;return {log:M.log.slice(),playing:!!M.cur,sec:M.buf.map(x=>Math.round(x.duration))}});
console.log('start',JSON.stringify(await st()));
const d=(await st()).sec[0];await p.waitForTimeout((d+5)*1000);console.log('after first',JSON.stringify(await st()));
await p.evaluate(()=>window.__fab.openDlg('menu'));await p.waitForTimeout(400);await p.screenshot({path:'/tmp/menu.png'});
await p.click('[data-act=musvol][data-v="0"]');await p.waitForTimeout(300);console.log('off',JSON.stringify(await st()));
await p.click('[data-act=musvol][data-v="1"]');await p.waitForTimeout(300);console.log('on',JSON.stringify(await st()));
console.log('errors',e);await b.close()})();
