// node tools/sheet.js out.png [scale] name[:frame[:opt]] ...   |  name* = все кадры спрайтов по префиксу
// Рендерит спрайты SPX без браузера. Фон: трава (по умолчанию) или BG=#rrggbb
const fs=require('fs'),path=require('path'),zlib=require('zlib'),vm=require('vm');
const G=path.resolve(__dirname,'../p/gfx'); const ctxv={console,Math,Uint8ClampedArray,Uint8Array,ctx:null,ICO:{},ICI:{},document:undefined,T:16};
vm.createContext(ctxv); const order=['px.js'].concat(fs.readdirSync(G).filter(f=>f.endsWith('.js')&&f!=='px.js').sort());
for(const f of order){ try{ vm.runInContext(fs.readFileSync(G+'/'+f,'utf8'),ctxv,{filename:f}); }catch(e){ console.log('LOAD',f,e.message); } }
const args=process.argv.slice(2),out=args.shift(); let sc=6; if(/^\d+$/.test(args[0]))sc=+args.shift();
const list=[]; for(const a of args){ if(a.endsWith('*')){ for(const n of Object.keys(ctxv.SPX).filter(n=>n.startsWith(a.slice(0,-1)))){ const s=ctxv.SPX[n]; for(let f=0;f<(s.n||1);f++)list.push([n,f,(s.opts||[undefined])[0]]); } } else { const [n,f,...o]=a.split(':'); list.push([n,+(f||0),o.length?o.join(':'):undefined]); } }
if(!list.length){ console.log(Object.keys(ctxv.SPX).join(' ')); process.exit(); }
const ps=list.map(([n,f,o])=>{ if(!ctxv.SPX[n])throw new Error('нет спрайта '+n); return ctxv.spxPx(n,f,o); });
const MAXW=Math.max(+process.env.W||300,...ps.map(p=>p.w+8)); let x=4,y=4,rh=0; const pos=ps.map(p=>{ if(x+p.w+4>MAXW){x=4;y+=rh+4;rh=0;} const q=[x,y]; x+=p.w+4; rh=Math.max(rh,p.h); return q; }); const W=MAXW,H=y+rh+4;
const bg=(process.env.BG||'#6cb945').slice(1),B=[0,2,4].map(i=>parseInt(bg.slice(i,i+2),16)); const im=new Uint8Array(W*H*3); for(let i=0;i<W*H;i++){im[i*3]=B[0];im[i*3+1]=B[1];im[i*3+2]=B[2];}
ps.forEach((p,k)=>{ for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){ const s=(j*p.w+i)*4,a=p.d[s+3]/255; if(!a)continue; const o=((pos[k][1]+j)*W+pos[k][0]+i)*3; for(let q=0;q<3;q++)im[o+q]=im[o+q]*(1-a)+p.d[s+q]*a; } });
const RW=W*sc,RH=H*sc,raw=Buffer.alloc((RW*3+1)*RH); for(let j=0;j<RH;j++){ const r=j*(RW*3+1); for(let i=0;i<RW;i++){ const s=(((j/sc)|0)*W+((i/sc)|0))*3; raw[r+1+i*3]=im[s];raw[r+2+i*3]=im[s+1];raw[r+3+i*3]=im[s+2]; } }
const crcT=[...Array(256)].map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;}); const crc=b=>{let c=~0;for(const v of b)c=crcT[(c^v)&255]^(c>>>8);return (~c)>>>0;};
const ch=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const c=Buffer.alloc(4);c.writeUInt32BE(crc(td));return Buffer.concat([l,td,c]);};
const ih=Buffer.alloc(13);ih.writeUInt32BE(RW,0);ih.writeUInt32BE(RH,4);ih[8]=8;ih[9]=2; fs.mkdirSync(path.dirname(path.resolve(out)),{recursive:true});
fs.writeFileSync(out,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',zlib.deflateSync(raw,{level:4})),ch('IEND',Buffer.alloc(0))])); console.log(out,RW+'x'+RH,ps.length+' спрайтов');
