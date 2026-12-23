// табличка энергии и ответы во всплывающем окне при долге
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),errs=[];
for(const [w,h,lang] of [[1296,800,'ru-RU'],[844,390,'en-US']]){const cx=await b.newContext({viewport:{width:w,height:h},locale:lang});await cx.route('**/fonts.g*/**',r=>r.abort());const p=await cx.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+path.resolve('fabrikant3.html'));await p.waitForTimeout(400);await p.evaluate(()=>document.querySelector('[data-act=newgame]').click());await p.waitForTimeout(300);
for(let i=0;i<14;i++)await p.evaluate(()=>{const e=document.querySelector('[data-act=inext]')||document.querySelector('[data-act=ctrlset]')||document.querySelector('#dlg [data-act=close]');if(e)e.click();});
await p.evaluate(()=>{const f=__fab,S=f.S;S.houseDone=1;S.hall=1;S.land=2;const [W,H]=f.dims();S.grid=Array.from({length:H},()=>Array(W).fill(null));
 const m=t=>({type:t,inb:0,out:0,prog:0,busy:false});for(let x=0;x<W;x++)S.grid[1][x]={type:'shaft'};S.grid[1][W-1]={type:'wheel'};for(let x=1;x<5;x++)S.grid[0][x]=m('loom');S.grid[3][2]=m('spinner');f.P.sc='factory';f.P.x=40;f.P.y=80;});
await p.waitForTimeout(900);console.log(lang,await p.evaluate(()=>{const e=document.getElementById('uipow');return [e.hidden,e.innerText,e.className]}));await p.screenshot({path:'/tmp/pow_'+w+'.png'});
await p.evaluate(()=>{const f=__fab;f.S.money=-250;f.drS().pop=[{m:'wool',id:'farm0'}];f.openDlg('draft');});await p.waitForTimeout(300);
console.log('кнопки',await p.evaluate(()=>[...document.querySelectorAll('#dlg button[data-k=pop]')].map(b=>[b.innerText,b.disabled])));
await p.locator('#dlg button[data-k=pop]').nth(1).click();await p.waitForTimeout(300);console.log('после «обойдусь»',await p.evaluate(()=>[__fab.drS().pop.length,__fab.S.money,document.getElementById('dlg').hidden]));await cx.close();}
console.log('errs',errs);await b.close();})();
