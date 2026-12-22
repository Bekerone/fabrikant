// живой тест цеха с клеткой 24 px: клики мышью и пальцем попадают в нужную клетку, ходьба, камера, вход и выход
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
(async()=>{const b=await chromium.launch(), bad=[]; fs.mkdirSync('shots/live',{recursive:true});
for(const mob of [false,true]){
 const cx=await b.newContext(mob?{viewport:{width:844,height:390},hasTouch:true,isMobile:true,locale:'ru-RU'}:{viewport:{width:1296,height:800},locale:'ru-RU'});
 const pg=await cx.newPage(); pg.on('pageerror',e=>bad.push('ERR '+e.stack.slice(0,300))); await pg.route('**/fonts.g*/**',r=>r.abort());
 await pg.goto('file://'+path.resolve('fabrikant3.html')); await pg.waitForTimeout(400); await pg.evaluate(()=>document.querySelector('[data-act=newgame]').click()); await pg.waitForTimeout(300);
 await pg.evaluate(()=>{for(let i=0;i<14;i++){const e=document.querySelector('[data-act=inext]')||document.querySelector('[data-act=ctrlset]')||document.querySelector('[data-act=close]');if(e)e.click();}});
 if(mob)for(let i=0;i<8;i++){await pg.waitForTimeout(150);await pg.evaluate(()=>{const e=document.querySelector('[data-act=ctrlset]');if(e)e.click();});}
 for(const land of [0,1,2,3]){
  const d=await pg.evaluate(land=>{const f=__fab,S=f.S;S.houseDone=1;S.hall=1;S.money=99999;S.bp={jenny:true,loom:true,wheel:true};S.dayT=200;f.setLand();S.land=land;S.grid=[];try{f.ensureGrid&&f.ensureGrid();}catch(e){} const D=f.dims();S.grid=Array.from({length:D.h||D[1]},()=>Array(D.w||D[0]).fill(null)); const sc=f.getScene('factory'); f.tp('factory',sc.doorX*24+12,(sc.h-1)*24-2); return {D,w:sc.w,h:sc.h,door:sc.doorX,mode:f.MODE};},land);
  await pg.waitForTimeout(250); const gw=d.w-2, gh=d.h-3; let ok=0,n=0;
  // клики: ставим путь в несколько видимых клеток
  for(let k=0;k<14;k++){ const x=Math.floor((k*5+1)%gw), y=(k*3)%gh;
   const p=await pg.evaluate(([x,y])=>{const f=__fab,c=document.getElementById('g'),r=c.getBoundingClientRect(),px=(x+1)*24+12-f.camX,py=(y+2)*24+12-f.camY; const X=r.left+px*r.width/320,Y=r.top+py*r.height/192; return {X,Y,top:document.elementFromPoint(X,Y)===c};},[x,y]);
   if(!p.top)continue; n++; await pg.evaluate(()=>{const b=document.querySelector('[data-tool=belt]');if(b)b.click();else __fab.S.tool='belt';});
   if(mob&&k<1)await pg.waitForTimeout(100);
   if(mob){ await pg.touchscreen.tap(p.X,p.Y); await pg.waitForTimeout(60); await pg.evaluate(()=>{const b=document.querySelector('#fconf button');if(b)b.click();}); } else await pg.mouse.click(p.X,p.Y); await pg.waitForTimeout(30);
   const got=await pg.evaluate(([x,y])=>{const c=__fab.S.grid[y]&&__fab.S.grid[y][x];return c&&c.type;},[x,y]); if(got==='belt')ok++; else bad.push('клик '+(mob?'моб ':'')+land+' '+x+','+y+' -> '+got);
  }
  // ходьба до левого верхнего угла и назад к двери
  await pg.evaluate(()=>{__fab.S.grid.forEach(r=>r.fill(null));}); let walk='-';
  if(!mob){ await pg.keyboard.down('w'); await pg.waitForTimeout(3500); await pg.keyboard.up('w'); const a=await pg.evaluate(()=>[__fab.S.pl.x|0,__fab.S.pl.y|0,__fab.camX|0,__fab.camY|0]);
   await pg.keyboard.down('a'); await pg.waitForTimeout(4500); await pg.keyboard.up('a'); const c=await pg.evaluate(()=>[__fab.S.pl.x|0,__fab.S.pl.y|0,__fab.camX|0,__fab.camY|0]); await pg.screenshot({path:`shots/live/mill${land}.png`});
   await pg.evaluate(([d])=>__fab.tp('factory',d.door*24+12,(d.h-1)*24-2),[d]); await pg.keyboard.down('s'); await pg.waitForTimeout(900); await pg.keyboard.up('s'); await pg.waitForTimeout(500); const e=await pg.evaluate(()=>[__fab.S.pl.sc,__fab.S.pl.x|0,__fab.S.pl.y|0]); walk=JSON.stringify([a,c,e]); if(e[0]!=='village')bad.push('не вышел '+land);
  } else await pg.screenshot({path:`shots/live/mob${land}.png`});
  console.log(mob?'моб':'пк','земля',land,'сетка',gw+'x'+gh,'клики',ok+'/'+n,walk);
 }}
 console.log(JSON.stringify(bad)); await b.close();})();
