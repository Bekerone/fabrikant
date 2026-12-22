// node tools/shots.js <outdir> [name ...]   — снимает сцены игры. Масштаб x3 (карта x2).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const out=path.resolve(process.argv[2]||'shots'), want=process.argv.slice(3); fs.mkdirSync(out,{recursive:true});
const W=n=>!want.length||want.includes(n);
(async()=>{const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1296,height:800},locale:'ru-RU'})).newPage();
const errs=[]; pg.on('pageerror',e=>errs.push(e.stack.slice(0,400)));
await pg.route('**/fonts.g*/**',r=>r.abort());
await pg.goto('file://'+path.resolve(__dirname,'../fabrikant3.html')); await pg.waitForTimeout(500);
if(W('title'))await pg.screenshot({path:out+'/title.png'});
await pg.click('[data-act=newgame]'); await pg.waitForTimeout(500);
if(W('intro'))await pg.screenshot({path:out+'/intro.png'});
await pg.evaluate(()=>{for(let i=0;i<12;i++){const e=document.querySelector('[data-act=inext]')||document.querySelector('[data-act=ctrlset]')||document.querySelector('[data-act=close]');if(e)e.click();}});
const F=(f,a)=>pg.evaluate(f,a);
const save=(n,u)=>fs.writeFileSync(out+'/'+n+'.png',Buffer.from(u.split(',')[1],'base64'));
const up=(u,k)=>F(async([u,k])=>{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(i,0,0,c.width,c.height);return c.toDataURL();},[u,k]);
const map=async(n,scene,k,t)=>{ if(W(n))save(n,await up(await F(([s,t])=>__fab.mapShot(s,t),[scene,t||1.3]),k||3)); };
await F(()=>{const S=__fab.S; S.dayT=300; __fab.tp('village',8*16,12*16);});
await map('village_ruin','village',2); await map('home_ruin','home',4);
await F(()=>{const f=__fab,S=f.S; S.houseDone=1; S.hall=1; S.rep={roof:1,loom:1,floor:1,fence:1}; S.sheep=3; S.money=30000; S.bp={jenny:true,loom:true,wheel:true}; S.inv={shuttle:{q:4},frame:{q:4},mule:{q:4},steam:{q:4},power:{q:4},bleach:{q:4},jacq:{q:4}}; f.setLand(); S.wool=60;S.stock.yarn=30;S.stock.cloth=20;
 for(let i=0;i<7;i++)S.workers.push({id:S.nid++,name:'W'+i,speed:1,stam:1,wage:24,energy:100});
 S.rot=1; ['gate','belt','spinner','belt','loom','belt','dock'].forEach((t,x)=>f.place(x,0,t)); ['gate','belt','wframe','belt','sloom','belt','wh'].forEach((t,x)=>f.place(x,2,t)); ['gate','belt','mule','belt','pwloom','belt','bleach','belt','dock'].forEach((t,x)=>f.place(x,4,t)); ['gate','belt','spinner','belt','jqloom','belt','bleach','belt','wh'].forEach((t,x)=>f.place(x,6,t));
 for(const y of [1,3,5,7])for(let x=2;x<11;x++)f.place(x,y,'shaft'); f.place(11,1,'wheel');f.place(11,3,'wheel');f.place(11,5,'wheel');f.place(10,7,'erase');f.place(11,7,'steam');
 [0,2,4,6].forEach(y=>{const c=S.grid[y]&&S.grid[y][0]; if(c)c.on=true;}); S.dayT=150; f.tp('factory',7*24+12,10*24-2); for(let i=0;i<900;i++)f.step(0.1); S.dayT=400; });
await map('factory','factory',4,2.2); await map('home','home',4); await map('yard','yard',4); await map('casino','casino',4);
await map('village','village',3);
const view=async(n,sc,x,y,h)=>{ if(!W(n))return; await F(([sc,x,y,h])=>{__fab.S.dayT=(h-6)*60; __fab.tp(sc,x*16,y*16);},[sc,x,y,h]); await pg.waitForTimeout(450); await pg.screenshot({path:out+'/'+n+'.png'}); };
await view('v_square','village',30,13,12); await view('v_factory','village',45,26,15); await view('v_school','village',13,42.7,10); await view('v_night','village',13,26,21.5); await view('v_sunset','village',30,13,20); await view('v_late','village',30,13,23.3); await view('v_farm','village',43,35.5,17);
const mini=async(n,f)=>{ if(!W(n))return; try{ await F(f); await pg.waitForTimeout(700); await pg.screenshot({path:out+'/'+n+'.png'}); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200);}catch(e){console.log(n,e.message.slice(0,150));} };
await F(()=>{__fab.S.dayT=300;__fab.tp('home',5*16,5*16);});
await mini('m_spin',()=>{__fab.startSpin();}); await mini('m_weave',()=>{__fab.startWeave();});
for(const d of ['market','office','board','inv','cafe','shop','skills','diary','markets','tasks','news','menu','folk','summary','stove','guide'])
 if(W('d_'+d)){ try{ await F(d=>{__fab.openDlg(d);},d); await pg.waitForTimeout(300); await pg.screenshot({path:out+'/d_'+d+'.png'}); await F(()=>{const c=document.querySelector('#dlg [data-act=close]');if(c)c.click();});}catch(e){console.log(d,e.message.slice(0,120));} }
await F(()=>{__fab.S.dayT=780;});
for(const g of ['bj','dice','race']) if(W('c_'+g)){ await F(g=>{__fab.tp('casino',88,96);__fab.casStart(g);__fab.casAct('casbet',{v:5});if(g==='race')__fab.casAct('caspick',{h:2});__fab.casAct('casgo',{});},g); await pg.waitForTimeout(1500); await pg.screenshot({path:out+'/c_'+g+'.png'}); await F(()=>{const c=document.querySelector('#dlg [data-act=close]');if(c)c.click();});}
console.log('errors',JSON.stringify(errs)); await b.close();})();
