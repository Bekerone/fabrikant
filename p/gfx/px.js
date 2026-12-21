/* ---------- PX: pixel-art toolkit. Everything is drawn into small pixel buffers (Px), cached as sprites (SPX registry) ---------- */
var INK='#2a1824';                       /* main outline: very dark plum, never pure black */
/* Ramps go dark -> light. Shadows shift to plum/blue, lights shift to yellow. Index 0 = darkest (selective outline), 5 = highlight */
var RP={
  wood:  ['#3d1f22','#5f3126','#854a2c','#ab6a37','#cb8f4c','#e8bb74'],
  woodR: ['#421a20','#6d2a24','#973f2b','#bd5a36','#d97f4a','#f0ab70'],
  woodP: ['#4a3135','#75513f','#9d7550','#c19a68','#dcbd88','#f3deb0'],   /* pale planks */
  woodG: ['#2f2a35','#4b4349','#6b605d','#8c8073','#aea18a','#d0c5a8'],   /* grey weathered wood */
  bark:  ['#35202a','#56322d','#784a33','#99663f','#b98650','#d6aa70'],
  leaf:  ['#12313a','#1c5140','#2c7440','#4b9a3f','#7fbf45','#bfe060'],
  leafD: ['#10283a','#173f42','#225a45','#357a48','#559a4b','#8dbd5c'],   /* dark firs */
  leafO: ['#3f1f28','#75302a','#ad4b2b','#d97a30','#f0a93f','#fbd769'],
  grass: ['#23603c','#36803f','#4f9f40','#6cb945','#8dcf4e','#b9e468'],
  dirt:  ['#7a4430','#a0633b','#c4874b','#dba662','#ecc27c','#f7dda0'],
  soil:  ['#3a1f26','#55302b','#724432','#8f5d3f','#ab7a51','#c79b6b'],
  stone: ['#3a3547','#57526a','#7a7789','#9c9ba4','#bfbdbb','#dedccf'],
  stoneW:['#4b3d45','#6e5c5c','#938071','#b5a58b','#d2c6a6','#ebe3c6'],   /* warm stone */
  brick: ['#451b28','#702a2e','#9a3f35','#bd5a40','#d67c54','#eca679'],
  brickD:['#33162a','#53212f','#762f35','#96443d','#b15f4c','#cc8468'],
  plast: ['#8a6a5a','#b8977a','#d8bd96','#ecd9b2','#f7ebcb','#fffae6'],   /* plaster walls */
  roofR: ['#481426','#7a2130','#a83436','#cb5040','#e57752','#f7a876'],
  roofB: ['#1c2750','#2a4478','#3a669b','#5389b8','#79aed0','#a9d2e4'],
  roofG: ['#17333c','#22534e','#33745b','#4f9569','#79b57b','#acd29a'],
  roofP: ['#2a1746','#442562','#623a80','#83569b','#a679b5','#cca4d0'],
  roofY: ['#4d2c22','#7c4c28','#a87230','#cb993d','#e4bd58','#f6de8a'],
  roofT: ['#13343f','#1c5358','#2b7470','#469586','#70b59d','#a4d4b8'],
  roofS: ['#262638','#3c3f56','#575c74','#767d92','#9aa2b0','#c2c9ce'],   /* slate */
  roofW: ['#3d1f22','#5f3126','#7f4a30','#a0673e','#be8850','#dbb072'],   /* brown shingles */
  iron:  ['#1f1d2b','#34334a','#504f68','#74758a','#a0a2ae','#d2d4d4'],
  brass: ['#4f2a1e','#7f4a22','#b07428','#d9a238','#f2cb59','#fdf0a0'],
  water: ['#1d3a78','#2a5b9e','#3a80bd','#55a5d2','#84c9e4','#c9eef2'],
  cloth: ['#1f2a5c','#2e4a8c','#4370b5','#6496d3','#95bde8','#cfe4f6'],
  yarn:  ['#234a35','#3a6d40','#5b9250','#86b566','#b2d387','#dcedb6'],
  wool:  ['#8a7480','#b3a09c','#d3c5b5','#eadfc9','#f8f1df','#fffdf4'],
  red:   ['#4a1328','#7d1f32','#ad2f38','#d14a42','#e8755a','#f8a987'],
  gold:  ['#5a3018','#8e561c','#c58a22','#e6b035','#f8d65a','#fff3a6'],
  glass: ['#2b4a78','#4178a4','#64a6c8','#93cce0','#c4e8ee','#f0fcfa'],
  glow:  ['#8a3a20','#c96a28','#f09a35','#fcc353','#ffe388','#fffbd0'],
  skin:  ['#7a3a34','#a85c48','#d08a62','#ecb488','#f9d3aa','#ffeccc'],
  felt:  ['#123a3a','#1b5446','#28704e','#3b8d58','#5ca968','#8cc787'],
  velvet:['#2b1030','#4a1a3e','#6f2648','#943a52','#b85a64','#d98a84']
};
var _PC={};
function pc(c){ var v=_PC[c]; if(v)return v; var n,a=255; if(c.length===9){ a=parseInt(c.slice(7),16); n=parseInt(c.slice(1,7),16); } else n=parseInt(c.slice(1),16); return (_PC[c]=[(n>>16)&255,(n>>8)&255,n&255,a]); }
/* deterministic hash 0..1 */
function ph(x,y,s){ var n=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263)+Math.imul((s||0)|0,1442695041))|0; n=Math.imul(n^(n>>>13),1274126177); return ((n^(n>>>16))>>>0)/4294967296; }
function Px(w,h){ this.w=w; this.h=h; this.d=new Uint8ClampedArray(w*h*4); }
Px.prototype={
  set:function(x,y,c){ x|=0; y|=0; if(x<0||y<0||x>=this.w||y>=this.h||!c)return this; var p=pc(c),i=(y*this.w+x)*4,d=this.d; if(p[3]===255||d[i+3]===0){ d[i]=p[0];d[i+1]=p[1];d[i+2]=p[2];d[i+3]=p[3]; } else { var a=p[3]/255; d[i]=d[i]*(1-a)+p[0]*a; d[i+1]=d[i+1]*(1-a)+p[1]*a; d[i+2]=d[i+2]*(1-a)+p[2]*a; } return this; },
  has:function(x,y){ return x>=0&&y>=0&&x<this.w&&y<this.h&&this.d[(y*this.w+x)*4+3]>127; },
  hex:function(x,y){ var i=(y*this.w+x)*4,d=this.d; return '#'+((1<<24)|(d[i]<<16)|(d[i+1]<<8)|d[i+2]).toString(16).slice(1); },
  del:function(x,y,w,h){ for(var j=y;j<y+(h||1);j++)for(var i=x;i<x+(w||1);i++)if(i>=0&&j>=0&&i<this.w&&j<this.h)this.d[(j*this.w+i)*4+3]=0; return this; },
  rect:function(x,y,w,h,c){ for(var j=y;j<y+h;j++)for(var i=x;i<x+w;i++)this.set(i,j,c); return this; },
  /* box with outline + lit top/left, dark bottom/right. r = ramp, k = base index */
  box:function(x,y,w,h,r,k,ink){ k=k==null?3:k; this.rect(x,y,w,h,ink||r[0]); this.rect(x+1,y+1,w-2,h-2,r[k]); this.rect(x+1,y+1,w-2,1,r[Math.min(5,k+1)]); this.rect(x+1,y+h-2,w-2,1,r[Math.max(0,k-1)]); this.rect(x+w-2,y+2,1,h-3,r[Math.max(0,k-1)]); return this; },
  line:function(x0,y0,x1,y1,c){ x0|=0;y0|=0;x1|=0;y1|=0; var dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy; for(;;){ this.set(x0,y0,c); if(x0===x1&&y0===y1)break; var q=2*e; if(q>=dy){e+=dy;x0+=sx;} if(q<=dx){e+=dx;y0+=sy;} } return this; },
  ell:function(cx,cy,rx,ry,c){ for(var y=Math.floor(cy-ry);y<=cy+ry;y++)for(var x=Math.floor(cx-rx);x<=cx+rx;x++){ var u=(x-cx)/(rx+0.01),v=(y-cy)/(ry+0.01); if(u*u+v*v<=1)this.set(x,y,typeof c==='function'?c(x,y,u,v):c); } return this; },
  ring:function(cx,cy,r,c,th){ th=th||1; for(var y=Math.floor(cy-r);y<=cy+r;y++)for(var x=Math.floor(cx-r);x<=cx+r;x++){ var q=Math.sqrt((x-cx)*(x-cx)+(y-cy)*(y-cy)); if(q<=r+0.3&&q>r-th+0.3)this.set(x,y,typeof c==='function'?c(x,y,(x-cx)/r,(y-cy)/r):c); } return this; },
  /* per-pixel fill: fn(x,y) -> colour or null */
  fn:function(x,y,w,h,f){ for(var j=y;j<y+h;j++)for(var i=x;i<x+w;i++){ var c=f(i,j,i-x,j-y); if(c)this.set(i,j,c); } return this; },
  /* ascii sprite: rows of chars, pal {char:colour}; '.' and ' ' are transparent */
  art:function(x,y,rows,pal,flip){ for(var j=0;j<rows.length;j++)for(var i=0;i<rows[j].length;i++){ var ch=rows[j][flip?rows[j].length-1-i:i]; if(ch!=='.'&&ch!==' '&&pal[ch])this.set(x+i,y+j,pal[ch]); } return this; },
  blit:function(s,x,y,flip){ for(var j=0;j<s.h;j++)for(var i=0;i<s.w;i++){ var k=(j*s.w+(flip?s.w-1-i:i))*4; if(s.d[k+3]){ var X=x+i,Y=y+j; if(X<0||Y<0||X>=this.w||Y>=this.h)continue; var o=(Y*this.w+X)*4; if(s.d[k+3]===255||!this.d[o+3]){ for(var q=0;q<4;q++)this.d[o+q]=s.d[k+q]; } else { var a=s.d[k+3]/255; for(q=0;q<3;q++)this.d[o+q]=this.d[o+q]*(1-a)+s.d[k+q]*a; } } } return this; },
  /* outer outline around everything drawn. col omitted = INK. sel=true: selective (darkened neighbour colour) on the top/left lit side */
  outline:function(col,sel){ var w=this.w,h=this.h,m=new Uint8Array(w*h),i,x,y,t=this; for(i=0;i<w*h;i++)m[i]=this.d[i*4+3]>127?1:0;
    for(y=0;y<h;y++)for(x=0;x<w;x++){ if(m[y*w+x])continue; var L=x>0&&m[y*w+x-1],Rr=x<w-1&&m[y*w+x+1],U=y>0&&m[(y-1)*w+x],D=y<h-1&&m[(y+1)*w+x]; if(!(L||Rr||U||D))continue;
      if(sel&&(D||Rr)&&!U&&!L){ var k=D?((y+1)*w+x)*4:(y*w+x+1)*4,d=t.d; t.set(x,y,'#'+((1<<24)|(((d[k]*0.42+16)|0)<<16)|(((d[k+1]*0.34+8)|0)<<8)|((d[k+2]*0.42+20)|0)).toString(16).slice(1)); } else t.set(x,y,col||INK); }
    return this; },
  /* multiply darker (soft shadow) inside already drawn pixels; colour shifts to plum */
dark:function(x,y,w,h,a){ a=a==null?0.28:a; for(var j=y;j<y+h;j++)for(var i=x;i<x+w;i++)if(this.has(i,j)){ var k=(j*this.w+i)*4,d=this.d; d[k]*=1-a; d[k+1]*=1-Math.min(1,a*1.2); d[k+2]*=1-a*0.6; } return this; },
  light:function(x,y,w,h,a){ a=a==null?0.2:a; for(var j=y;j<y+h;j++)for(var i=x;i<x+w;i++)if(this.has(i,j)){ var k=(j*this.w+i)*4,d=this.d; d[k]=d[k]*(1-a)+255*a; d[k+1]=d[k+1]*(1-a)+240*a; d[k+2]=d[k+2]*(1-a)+180*a; } return this; },
  /* ---- materials ---- */
  /* vertical planks */
  planksV:function(x,y,w,h,r,pw,seed){ pw=pw||5; return this.fn(x,y,w,h,function(i,j,u,v){ var p=Math.floor(u/pw),k=u%pw,b=ph(p,seed|0,3),base=b<0.3?2:b<0.75?3:3; if(k===pw-1)return r[1]; if(k===0)return r[Math.min(5,base+1)]; var g=ph(i,(v+Math.floor(b*9))>>2,5+p); if(g<0.16)return r[base-1]; if(g>0.93)return r[base+1]; if(b>0.75&&v%11===Math.floor(b*10)&&k===2)return r[1]; return r[base]; }); },
  /* horizontal boards (clapboard): each board lit on top, shadow line under */
  planksH:function(x,y,w,h,r,ph_,seed){ var bh=ph_||4; return this.fn(x,y,w,h,function(i,j,u,v){ var p=Math.floor(v/bh),k=v%bh,off=Math.floor(ph(p,seed|0,7)*w),jnt=((u+off)%23)===0; if(k===bh-1)return r[1]; if(jnt)return r[1]; if(k===0)return r[4]; var g=ph(i>>1,j,11+p); return g<0.14?r[2]:g>0.92?r[4]:r[3]; }); },
  /* staggered rounded shingles / roof tiles, lit from the top */
  shingles:function(x,y,w,h,r,sw,sh,seed){ sw=sw||6; sh=sh||5; return this.fn(x,y,w,h,function(i,j,u,v){ var row=Math.floor(v/sh),k=v%sh,uu=u+((row%2)*(sw>>1)),c=Math.floor(uu/sw),q=uu%sw,b=ph(c,row,(seed|0)+21); var base=b<0.18?2:b>0.86?4:3; if(k===sh-1)return (q===0||q===sw-1)?r[0]:r[1]; if(q===sw-1)return r[1]; if(k===0)return r[Math.max(1,base-1)]; if(k===1&&q<sw-2)return r[Math.min(5,base+1)]; if(q===0)return r[Math.min(5,base+1)]; return r[base]; }); },
  bricks:function(x,y,w,h,r,seed){ return this.fn(x,y,w,h,function(i,j,u,v){ var row=Math.floor(v/4),k=v%4,uu=u+(row%2)*4,q=uu%8,b=ph(Math.floor(uu/8),row,(seed|0)+31),base=b<0.2?2:b>0.84?4:3; if(k===3||q===7)return r[1]; if(k===0)return r[Math.min(5,base+1)]; if(q===6||k===2)return r[base-1]; return r[base]; }); },
  /* rounded field stones on a grid with jitter (Voronoi) */
  stones:function(x,y,w,h,r,sz,seed){ sz=sz||7; return this.fn(x,y,w,h,function(i,j,u,v){ var gx=Math.floor(u/sz),gy=Math.floor(v/sz),d1=99,d2=99,bx=0,by=0,bk=0; for(var a=-1;a<2;a++)for(var b=-1;b<2;b++){ var X=gx+a,Y=gy+b,cx=(X+0.25+0.5*ph(X,Y,(seed|0)+1))*sz+((Y%2)?sz*0.3:0),cy=(Y+0.25+0.5*ph(X,Y,(seed|0)+2))*sz,q=Math.sqrt((u-cx)*(u-cx)+(v-cy)*(v-cy)*1.25); if(q<d1){d2=d1;d1=q;bx=u-cx;by=v-cy;bk=ph(X,Y,(seed|0)+3);} else if(q<d2)d2=q; } var e=d2-d1; if(e<1.1)return r[1]; var base=bk<0.25?2:3; if(by<-sz*0.12&&e<3.2)return r[Math.min(5,base+1)]; if(by>sz*0.18&&e<2.6)return r[base-1]; if(bx<0&&by<0&&bk>0.6&&e>2.4)return r[base+1]; return r[base]; }); },
  plaster:function(x,y,w,h,r,seed){ return this.fn(x,y,w,h,function(i,j,u,v){ var g=ph(i>>1,j>>1,(seed|0)+41); if(v<2)return r[2]; if(g<0.06)return r[2]; if(g>0.94)return r[4]; return r[3]; }); }
};
Px.prototype.canvas=function(){ var c=document.createElement('canvas'); c.width=this.w; c.height=this.h; var g=c.getContext('2d'), id=g.createImageData(this.w,this.h); id.data.set(this.d); g.putImageData(id,0,0); return c; };
/* ---- sprite registry ----
   SPX.name={w,h,ox,oy,n,draw:function(p,f,o){...}}  ox,oy = anchor inside the sprite; n = frames; o = option string */
var SPX={}, SPXC={};
function spxPx(name,f,o){ var s=SPX[name], p=new Px(typeof s.w==='function'?s.w(o):s.w,typeof s.h==='function'?s.h(o):s.h); s.draw(p,f||0,o); return p; }
function spx(name,f,o){ var k=name+'|'+(f||0)+'|'+(o==null?'':o), c=SPXC[k]; if(!c){ c=SPXC[k]=spxPx(name,f,o).canvas(); } return c; }
/* draw sprite: (x,y) is where the anchor goes */
function spr(name,x,y,f,o,flip){ var s=SPX[name], c=spx(name,f,o), X=Math.round(x)-(flip?c.width-(s.ox||0):(s.ox||0)), Y=Math.round(y)-(s.oy||0);
  if(flip){ ctx.save(); ctx.translate(X+c.width,Y); ctx.scale(-1,1); ctx.drawImage(c,0,0); ctx.restore(); } else ctx.drawImage(c,X,Y); }
/* soft oval contact shadow */
function shad(cx,cy,rx,ry,a){ ctx.fillStyle='rgba(38,20,52,'+(a||0.28)+')'; cx=Math.round(cx); cy=Math.round(cy); for(var y=-ry;y<=ry;y++){ var w=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+0.4)*(ry+0.4))))); if(w>0)ctx.fillRect(cx-w,cy+y,w*2,1); } }
