// node tools/g60.js <outdir> <scale> name[=js] ...  — рисует крупные экраны напрямую (без HUD). Сцены описаны ниже.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const out=path.resolve(process.argv[2]),K=+process.argv[3],want=process.argv.slice(4); fs.mkdirSync(out,{recursive:true});
const spin=(x)=>`M=Object.assign({type:'spin',rounds:6,beat:3,hits:2,res:[true,false,true],m:0.62,dir:1,spd:0,zc:0.4,zw:0.18,over:false,t:1.3,flash:0,fc:'#86b06f'},${x||'{}'});drawMini(1.3);M=null;`;
const weave=(x)=>`M=Object.assign({type:'weave',rounds:8,idx:4,hits:3,state:'prompt',dirn:'l',t:0.3,limit:0.8,cloth:[true,true,false,true],px:160,tx:160,over:false,flash:0,fc:'#86b06f'},${x||'{}'});drawMini(1.3);M=null;`;
const shear=(x)=>`M=Object.assign({type:'shear',rounds:4,beat:1,hits:1,res:[true],wool:9,m:0.3,dir:1,zc:0.6,zw:0.2,over:false,t:1.3,flash:0,fc:'#86b06f'},${x||'{}'});drawMini(1.3);M=null;`;
const cook=(x)=>`M=Object.assign({type:'cook',k:'soup',t:4.3,h:0.5,good:3,burn:0,cd:0,over:false,flash:0,fc:'#86b06f',stir:0},${x||'{}'});drawMini(1.3);M=null;`;
const rep=(k,x,n)=>`S.prog={${k}:${n==null?3:n}};M=Object.assign({type:'repair',k:'${k}',m:0.3,zc:0.6,zw:0.2,over:false,t:1.3,flash:0,fc:'#86b06f'},${x||'{}'});drawMini(1.3);M=null;`;
const cas=(x,t)=>`CAS=${x};CASLAST=0;__cas(${t||1.3});CAS=null;`;
const SC={ spin:spin(), spin0:spin("{res:[],hits:0,beat:0,m:0.1,t:0.2}"), spinhit:spin("{flash:0.24,hits:5,rounds:6,res:[true,true,true,true,true],m:0.4}"), spinmiss:spin("{flash:0.24,fc:'#c0583f',res:[true,true,false],m:0.8}"), spinup:`S.upS=3;S.upS2=3;S.homeUp={frame:1,mule:1};`+spin("{res:[true,true,true,true],hits:4}")+`S.upS=0;S.upS2=0;S.homeUp={};`,
 weave:weave(), weave0:weave("{cloth:[],state:'wait',px:220}"), weavefull:weave("{cloth:[true,true,true,true,true,false,true,true],dirn:'r',t:0.1,px:220,flash:0.2}"), weaveup:`S.upL=3;S.upL2=3;S.homeUp={shuttle:1,power:1};`+weave("{px:120,state:'wait',cloth:[true,true,true,true,true,true]}")+`S.upL=0;S.upL2=0;S.homeUp={};`,
 shear:shear(), shearhit:shear("{flash:0.22,res:[true,true],wool:18}"), shearmiss:shear("{flash:0.22,fc:'#c0583f',res:[true,false],m:0.9}"), shearover:shear("{over:true,res:[true,true,false,true],wool:28}"),
 cook:cook(), cookhot:cook("{h:0.95,k:'pie',t:6}"), cookcold:cook("{h:0.12,k:'bread',stir:0.2,flash:0.15,t:1}"),
 reploom:rep('loom'), reproof:rep('roof',"{flash:0.27}",6), repfloor:rep('floor',"{flash:0.27,fc:'#c0583f'}"), repfence:rep('fence',"{flash:0.12}",1),
 bj:cas("{g:'bj',bet:5,stake:50,ph:'play',p:[{r:0,s:'h',_a:-9},{r:11,s:'s',_a:-9}],d:[{r:9,s:'d',_a:-9},{r:5,s:'c',_a:-9}]}"), bjdone:cas("{g:'bj',bet:5,stake:500,ph:'done',p:[{r:12,s:'h',_a:-9},{r:3,s:'c',_a:-9},{r:10,s:'d',_a:-9},{r:1,s:'s',_a:-9},{r:0,s:'c',_a:-9}],d:[{r:10,s:'c',_a:-9},{r:7,s:'h',_a:-9},{r:12,s:'d',_a:-9},{r:11,s:'h',_a:-9}]}"), bjbet:cas("{g:'bj',bet:5,ph:'bet'}"),
 dicebet:cas("{g:'dice',bet:50,ph:'bet'}"), diceroll:cas("{g:'dice',bet:5,stake:5,ph:'roll',t:0.35,pd:[1,2],dd:[3,4]}"), diceroll2:cas("{g:'dice',bet:5,stake:5,ph:'roll',t:0.85,pd:[1,2],dd:[3,4]}"), dice:cas("{g:'dice',bet:5,stake:5,ph:'done',pd:[5,6],dd:[1,4]}"),
 race:cas("{g:'race',bet:5,stake:5,ph:'done',pick:2,win:1,pos:[0.4,1,0.6,0.3,0.12]}"), racebet:cas("{g:'race',bet:5,ph:'bet',pick:0}"), racerun:cas("{g:'race',bet:5,stake:10,ph:'run',t:1,pick:3,win:1,sp:[0.8,1,0.9,0.8,0.8],pos:[0.42,0.5,0.35,0.3,0.45]}"),
  ...Object.fromEntries([...'abcd'].flatMap(v=>[['hs_'+v,`HANDV='${v}';`+spin()+`HANDV='a';`],['hc_'+v,`HANDV='${v}';`+shear('{m:0.62}')+`HANDV='a';`],['hx_'+v,`HANDV='${v}';`+shear('{m:0.62,flash:0.2,res:[true,true],hits:2}')+`HANDV='a';`]])),
 title:`drawTitleBg(ctx,320,192,2.3);`, title2:`drawTitleBg(ctx,320,192,40);`};
for(let i=0;i<10;i++){ SC['i'+i]=`INTRO[${i}].draw(1.3);`; SC['i'+i+'b']=`INTRO[${i}].draw(5.2);`; SC['i'+i+'d']=`INTRO[${i}].draw(12);`; SC['i'+i+'c']=`INTRO[${i}].draw(8.6);`; }
(async()=>{const b=await chromium.launch(); const pg=await (await b.newContext({viewport:{width:1296,height:800},locale:'ru-RU'})).newPage();
pg.on('pageerror',e=>console.log('ERR',e.stack.slice(0,500)));
let html=fs.readFileSync(path.resolve(__dirname,'../fabrikant3.html'),'utf8'); const k=html.lastIndexOf('})();');
html=html.slice(0,k)+`window.__ev=function(s,W,H){ var o=ctx,m=M,cx=camX,cy=camY,mo=MODE; var c=document.createElement('canvas'); c.width=W;c.height=H; ctx=c.getContext('2d'); ctx.imageSmoothingEnabled=false; camX=0;camY=0;
 function __cas(t){ var ge=document.getElementById, main=ctx; document.getElementById=function(id){return id==='ccv'?c:ge.call(document,id);}; try{casDraw(t);}finally{document.getElementById=ge;} }
 var t0=performance.now(); try{ eval(s); } finally{ ctx=o; M=m; camX=cx;camY=cy; MODE=mo; } return [c.toDataURL(),performance.now()-t0]; };`+html.slice(k);
fs.writeFileSync('/tmp/g60.html',html);
await pg.route('**/fonts.g*/**',r=>r.abort()); await pg.goto('file:///tmp/g60.html'); await pg.waitForTimeout(300);
for(const n of want){ const s=SC[n]; if(!s){console.log('нет',n);continue;} const H=/^(bj|dice|race)/.test(n)?150:192;
 try{ const r=await pg.evaluate(async([s,H,K])=>{ const r=__ev(s,320,H); const r2=__ev(s,320,H); const i=new Image();i.src=r[0];await i.decode();const c=document.createElement('canvas');c.width=320*K;c.height=H*K;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#f0f';g.fillRect(0,0,9999,9999);g.drawImage(i,0,0,c.width,c.height);return [c.toDataURL(),r[1],r2[1]];},[s,H,K]);
 fs.writeFileSync(out+'/'+n+'.png',Buffer.from(r[0].split(',')[1],'base64')); console.log(n,'first',r[1].toFixed(0)+'ms','next',r[2].toFixed(1)+'ms'); }catch(e){console.log(n,e.message.slice(0,400));} }
await b.close();})();
