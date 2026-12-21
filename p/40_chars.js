/* ---------- procedural characters (style C2): 4 directions x 4 walk frames ---------- */
var CHW=24, CHH=36, CHFOOT=34;
function chShade(c,f){ var n=parseInt(c.slice(1),16), r=(n>>16)&255, g=(n>>8)&255, b=n&255; function k(v){return Math.max(0,Math.min(255,Math.round(v*f)));} return 'rgb('+k(r)+','+k(g)+','+k(b)+')'; }
function buildChar(ap,dir,fr){
  var cv=document.createElement('canvas'); cv.width=CHW; cv.height=CHH; var g=cv.getContext('2d');
  function r(x,y,w,h,c){ g.fillStyle=c; g.fillRect(x,y,w,h); }
  var cx=12, hw=8, hh=9, bw=8, bh=9, aw=2, ah=8, lw=3, lh=8, gap=2;
  var hx0=cx-4, hy0=6, by0=hy0+hh+1, bx0=cx-4, ly0=by0+bh;
  var skin=ap.skin, sd=chShade(skin,0.8), sdd=chShade(skin,0.62), coat=ap.coat, cd=chShade(coat,0.8), cl=chShade(coat,1.12);
  var L1=fr===1, L3=fr===3, hc=ap.hair, side=dir==='side', back=dir==='up';
  var ey=hy0+4, my=ey+3, brow=ap.beard?'#b8b8b8':hc;
  var woman=!!ap.skirt;
  if(!side){
    /* legs or skirt */
    if(woman){
      var sway=L1?-1:L3?1:0, sx=cx-5, sw=11, sk=ap.skirt;
      r(sx,ly0-1,sw,lh+1,sk); r(sx,ly0-1,sw,1,chShade(sk,0.8)); r(sx+sw-2,ly0,2,lh,chShade(sk,0.82)); r(sx,ly0+lh-1,sw,1,chShade(sk,0.85));
      r(cx-3+sway,ly0+lh,2,1,ap.boots); r(cx+1+sway,ly0+lh,2,1,ap.boots);
    }else{
      for(var k=0;k<2;k++){
        var lx=8+k*(lw+gap), rz=((k===0&&L1)||(k===1&&L3))?2:0, len=9-rz;
        r(lx,ly0,lw,len,ap.pants); r(lx+lw-1,ly0,1,len,chShade(ap.pants,0.8));
        r(lx,ly0+len-2,lw,2,ap.boots); r(lx+lw-1,ly0+len-2,1,2,chShade(ap.boots,0.8));
      }
    }
    /* arms */
    var aL=L1?1:L3?-1:0;
    r(bx0-aw,by0+aL,aw,ah,coat); r(bx0-1,by0+aL,1,ah,cd); r(bx0-aw,by0+aL+ah,aw,1,skin);
    r(bx0+bw,by0-aL,aw,ah,coat); r(bx0+bw+1,by0-aL,1,ah,cd); r(bx0+bw,by0-aL+ah,aw,1,skin);
    /* body */
    r(bx0,by0,bw,bh,coat); r(bx0+bw-1,by0,1,bh,cd); r(bx0,by0,1,bh,cl); r(bx0,by0+bh-1,bw,1,cd);
    if(!back){
      if(ap.vest&&!woman){ r(bx0+1,by0+1,bw-2,bh-2,ap.vest); r(cx,by0+1,1,bh-2,chShade(ap.vest,0.75)); }
      r(cx-1,by0,2,1,ap.shirt);
      if(ap.apron){ r(bx0+1,by0+2,bw-2,bh-2,ap.apron); r(bx0+1,by0+2,bw-2,1,chShade(ap.apron,0.9)); }
    }else if(ap.apron){ r(bx0,by0+4,bw,1,chShade(ap.apron,0.9)); r(cx,by0+5,1,3,ap.apron); }
    r(cx-1,hy0+hh,2,1,sdd);
    /* head */
    r(hx0,hy0,hw,hh,skin);
    g.clearRect(hx0,hy0,1,1); g.clearRect(hx0+hw-1,hy0,1,1); g.clearRect(hx0,hy0+hh-1,1,1); g.clearRect(hx0+hw-1,hy0+hh-1,1,1);
    r(hx0+hw-1,hy0+2,1,hh-3,chShade(skin,0.88));
    if(back){
      r(hx0,hy0,hw,hh-2,hc); g.clearRect(hx0,hy0,1,1); g.clearRect(hx0+hw-1,hy0,1,1);
      r(hx0+2,hy0+hh-2,hw-4,1,hc); r(hx0+hw-1,hy0+2,1,hh-4,chShade(hc,0.8)); r(hx0+1,hy0+2,1,3,chShade(hc,1.2));
      r(hx0-1,ey,1,2,sd); r(hx0+hw,ey,1,2,sdd);
    }else{
      r(hx0-1,ey,1,2,sd); r(hx0+hw,ey,1,2,sdd);
      r(hx0+1,ey-1,2,1,brow); r(hx0+hw-3,ey-1,2,1,brow);
      r(hx0+1,ey,1,1,'#f4f0e6'); r(hx0+2,ey,1,1,'#2a1c14'); r(hx0+hw-3,ey,1,1,'#2a1c14'); r(hx0+hw-2,ey,1,1,'#f4f0e6');
      r(hx0+1,ey+1,2,1,sd); r(hx0+hw-3,ey+1,2,1,sd);
      r(cx,ey+1,1,2,sd);
      r(cx-1,my,2,1,woman?'#c0605a':'#a8564a');
      if(woman){ r(hx0+1,my-1,1,1,'#e8958a'); r(hx0+hw-2,my-1,1,1,'#e8958a'); }
      r(hx0+1,hy0+hh-1,hw-2,1,sd);
      if(ap.stubble){ for(var q=0;q<hw-2;q++){ if((q*7)%3)r(hx0+1+q,hy0+hh-1,1,1,sdd); } r(cx-1,my+1,2,1,sdd); }
      if(ap.stache) r(hx0+1,my-1,hw-2,1,hc);
      if(ap.beard){ r(hx0+1,my-1,hw-2,1,ap.beard); for(var yy=my;yy<hy0+hh;yy++)r(hx0+1,yy,hw-2,1,ap.beard); r(cx-1,my,2,1,'#a8564a'); }
      /* hair frame */
      r(hx0,hy0,hw,2,hc); r(hx0,hy0+1,1,3,hc); r(hx0+hw-1,hy0+1,1,3,hc);
      if(woman) r(hx0+1,hy0+2,hw-2,1,hc); else r(hx0+1,hy0+2,hw/2-1,1,hc);
      if(ap.hs==='bun'){ r(cx-1,hy0-2,3,2,hc); }
    }
  }else{
    /* ---- side view, facing right ---- */
    var swing=L1?1:L3?-1:0;
    if(woman){
      var sk2=ap.skirt, sxx=cx-4+(swing?swing:0);
      r(cx-4,ly0-1,8,lh+1,sk2); r(cx-4,ly0-1,8,1,chShade(sk2,0.8)); r(cx+2,ly0,2,lh,chShade(sk2,0.82)); r(cx-4,ly0+lh-1,8,1,chShade(sk2,0.85));
      r(cx-1+swing,ly0+lh,2,1,ap.boots); r(cx+1-swing,ly0+lh,2,1,ap.boots);
    }else{
      /* back leg */
      var bxl=cx-2-2*swing, fxl=cx-1+2*swing, bl=swing?7:9, fl=swing?9:9;
      r(bxl,ly0,lw,bl,chShade(ap.pants,0.85)); r(bxl,ly0+bl-2,lw+(swing<0?0:1),2,chShade(ap.boots,0.9));
      r(fxl,ly0,lw,fl,ap.pants); r(fxl+lw-1,ly0,1,fl,chShade(ap.pants,0.8)); r(fxl,ly0+fl-2,lw+1,2,ap.boots);
    }
    /* back arm */
    r(cx-2-swing*2,by0+1,aw,ah-1,cd); r(cx-2-swing*2,by0+ah,aw,1,sd);
    /* body */
    r(cx-3,by0,6,bh,coat); r(cx+2,by0,1,bh,cd); r(cx-3,by0,1,bh,cd); r(cx-3,by0+bh-1,6,1,cd);
    if(ap.vest&&!woman){ r(cx-1,by0+1,3,bh-2,ap.vest); }
    if(ap.apron){ r(cx,by0+3,3,bh-3,ap.apron); }
    r(cx,by0,2,1,ap.shirt);
    /* front arm */
    r(cx-1+swing*2,by0,aw,ah,coat); r(cx-1+swing*2,by0,1,ah,cl); r(cx+swing*2,by0,1,ah,cd); r(cx-1+swing*2,by0+ah,aw,1,skin);
    /* neck + head */
    r(cx-1,hy0+hh,2,1,sdd);
    r(hx0,hy0,hw,hh,skin);
    g.clearRect(hx0,hy0,1,1); g.clearRect(hx0,hy0+hh-1,1,1); g.clearRect(hx0+hw-1,hy0,1,1); g.clearRect(hx0+hw-1,hy0+hh-1,1,1);
    r(hx0+hw,ey+1,1,2,skin); r(hx0+hw,ey+2,1,1,sd);                       /* nose */
    r(hx0+5,ey-1,2,1,brow); r(hx0+5,ey,1,1,'#f4f0e6'); r(hx0+6,ey,1,1,'#2a1c14');
    r(hx0+6,my,2,1,woman?'#c0605a':'#a8564a');
    if(woman) r(hx0+4,my-1,1,1,'#e8958a');
    r(hx0+3,ey,1,2,sd); r(hx0+5,hy0+hh-1,2,1,sd);
    if(ap.stubble){ for(var q2=3;q2<7;q2++) if(q2%2) r(hx0+q2,hy0+hh-1,1,1,sdd); }
    if(ap.stache) r(hx0+5,my-1,3,1,hc);
    if(ap.beard){ for(var y3=my-1;y3<hy0+hh;y3++) r(hx0+3,y3,5,1,ap.beard); r(hx0+6,my,2,1,'#a8564a'); }
    /* hair on back of the head */
    r(hx0,hy0,hw-1,2,hc); r(hx0,hy0+1,4,hh-3,hc); r(hx0+4,hy0+1,3,1,hc);
    if(ap.hs==='bun') r(hx0-1,hy0-1,3,3,hc);
  }
  /* hats */
  var hat=ap.hat, hcol=ap.hatc;
  if(hat==='cap'){
    if(side){ r(hx0,hy0-1,hw,3,hcol); r(hx0+hw-1,hy0+1,3,1,chShade(hcol,0.7)); r(hx0+1,hy0-1,hw-2,1,chShade(hcol,1.15)); }
    else{ r(hx0,hy0-1,hw,3,hcol); r(hx0-1,hy0+2,hw+2,1,chShade(hcol,0.7)); r(hx0+1,hy0-1,hw-2,1,chShade(hcol,1.15)); }
  }else if(hat==='flat'){
    if(side){ r(hx0-1,hy0-1,hw+1,2,hcol); r(hx0,hy0-2,hw-2,1,hcol); r(hx0+hw-1,hy0,3,1,chShade(hcol,0.7)); }
    else{ r(hx0-1,hy0-1,hw+2,2,hcol); r(hx0,hy0-2,hw-1,1,hcol); r(hx0-1,hy0+1,hw+2,1,chShade(hcol,0.7)); }
  }else if(hat==='bonnet'){
    if(side){ r(hx0-1,hy0-1,hw,3,hcol); r(hx0-1,hy0+2,4,hh-2,hcol); r(hx0+hw-2,hy0-1,2,2,hcol); r(hx0+2,hy0+hh-1,2,1,chShade(hcol,0.85)); }
    else if(back){ r(hx0-1,hy0-1,hw+2,hh-1,hcol); r(cx-1,hy0+hh-2,2,3,chShade(hcol,0.8)); }
    else{ r(hx0-1,hy0-1,hw+2,3,hcol); r(hx0-1,hy0+2,2,hh-1,hcol); r(hx0+hw-1,hy0+2,2,hh-1,hcol); r(hx0-1,hy0-1,hw+2,1,chShade(hcol,1.05)); if(woman)r(hx0+1,hy0+2,hw-2,1,hc); }
  }else if(hat==='top'){
    r(hx0-1,hy0,hw+2,1,hcol); r(hx0+1,hy0-5,hw-2,5,hcol); r(hx0+1,hy0-2,hw-2,1,'#7a2a2a'); r(hx0+2,hy0-5,1,4,chShade(hcol,1.5));
  }
  
  if(woman){
    var aLx=(typeof aL==='undefined')?0:aL, dk=function(c,f){return chShade(c,f);};
    if(!side){
      if(ap.sleeve){ r(bx0-aw,by0+aLx,aw,ah-1,ap.sleeve); r(bx0-1,by0+aLx,1,ah-1,dk(ap.sleeve,0.85)); r(bx0+bw,by0-aLx,aw,ah-1,ap.sleeve); r(bx0+bw+1,by0-aLx,1,ah-1,dk(ap.sleeve,0.82));
        if(ap.cuff){ r(bx0-aw,by0+aLx+ah-2,aw,1,ap.cuff); r(bx0+bw,by0-aLx+ah-2,aw,1,ap.cuff); } }
      if(ap.belt){ r(bx0,by0+bh-2,bw,1,ap.belt); if(!back){ r(cx-1,by0+bh-2,2,1,ap.buckle||'#d9b24a'); } }
      if(ap.collar){ r(cx-2,by0,4,1,ap.collar); if(!back){ r(cx-1,by0+1,2,1,ap.collar); } }
      if(ap.trim){ r(sx,ly0+lh-1,sw,1,ap.trim); }
      if(ap.hs==='long'){
        if(back){ r(hx0-1,hy0+1,hw+2,hh+7,hc); g.clearRect(hx0-1,hy0+1,1,1); g.clearRect(hx0+hw,hy0+1,1,1); r(hx0+hw,hy0+3,1,hh+4,dk(hc,0.8)); r(hx0+2,hy0+3,1,hh+2,dk(hc,1.2)); r(hx0-1,hy0+hh+6,2,2,hc); }
        else{ r(hx0-1,hy0+2,2,hh+4,hc); r(hx0+hw-1,hy0+2,2,hh+4,hc); r(hx0-1,hy0+4,1,hh,dk(hc,1.2)); r(hx0+hw,hy0+hh,1,4,dk(hc,0.8)); }
      }
      if(ap.hs==='braid'){
        if(back){ for(var bq=0;bq<10;bq++) r(cx-1,hy0+hh-1+bq,2,1,bq%2?dk(hc,0.8):hc); r(cx-1,hy0+hh+9,2,1,ap.acc||hc); }
        else{ for(var bq2=0;bq2<9;bq2++) r(hx0+hw,hy0+hh-1+bq2,2,1,bq2%2?dk(hc,0.8):hc); r(hx0+hw,hy0+hh+8,2,1,ap.acc||hc); }
      }
      if(ap.acc&&!back){ r(hx0+hw-2,hy0+1,2,2,ap.acc); }
    }else{
      if(ap.sleeve){ r(cx-1+swing*2,by0,aw,ah-1,ap.sleeve); r(cx+swing*2,by0,1,ah-1,dk(ap.sleeve,0.82)); if(ap.cuff) r(cx-1+swing*2,by0+ah-2,aw,1,ap.cuff); }
      if(ap.belt) r(cx-3,by0+bh-2,6,1,ap.belt);
      if(ap.collar) r(cx,by0,3,1,ap.collar);
      if(ap.trim) r(cx-4,ly0+lh-1,8,1,ap.trim);
      if(ap.hs==='long'){ r(hx0-1,hy0+1,4,hh+7,hc); r(hx0-1,hy0+hh+4,3,4,dk(hc,0.85)); r(hx0+3,hy0+hh-1,1,5,hc); }
      if(ap.hs==='braid'){ for(var bq3=0;bq3<10;bq3++) r(hx0-1,hy0+hh-2+bq3,2,1,bq3%2?dk(hc,0.8):hc); r(hx0-1,hy0+hh+8,2,1,ap.acc||hc); }
      if(ap.acc) r(hx0+1,hy0+1,2,2,ap.acc);
    }
  }

  if(woman){
    var ey2=hy0+4, my2=ey2+3, fk=dk(skin,0.88), lip=ap.lip||'#c0605a', dkc='#2a1c14';
    if(!side&&!back){
      var sl=dk(skin,0.94); r(hx0+1,ey2+1,2,1,skin); r(hx0+hw-3,ey2+1,2,1,skin); r(cx,ey2+1,1,2,sl); r(hx0+1,hy0+hh-1,hw-2,1,sl);
      if(ap.noFringe){ r(hx0+1,hy0+2,hw-2,1,skin); }
      if(ap.part){ r(hx0+4,hy0+2,hw-4,1,skin); r(hx0+hw-1,hy0+1,1,2,hc); }
      if(ap.brow){ r(hx0+1,ey2-1,2,1,ap.brow); r(hx0+hw-3,ey2-1,2,1,ap.brow); }
      if(ap.browThin){ r(hx0+1,ey2-1,1,1,skin); r(hx0+hw-2,ey2-1,1,1,skin); }
      if(ap.eye){ r(hx0+2,ey2,1,1,ap.eye); r(hx0+hw-3,ey2,1,1,ap.eye); }
      if(ap.bigEyes){ r(hx0+2,ey2+1,1,1,ap.eye||dkc); r(hx0+hw-3,ey2+1,1,1,ap.eye||dkc); r(hx0+1,ey2-1,1,1,dkc); r(hx0+hw-2,ey2-1,1,1,dkc); }
      if(ap.freckles){ r(hx0+2,ey2+2,1,1,fk); r(hx0+hw-3,ey2+2,1,1,fk); }
      
      if(ap.nose==='big') r(cx,ey2+3,1,1,sd);
      if(ap.mouth==='smile'){ r(hx0+3,my2,3,1,lip); r(hx0+2,my2-1,1,1,sd); r(hx0+hw-3,my2-1,1,1,sd); }
      if(ap.mouth==='smirk'){ r(cx-1,my2,2,1,lip); r(cx+1,my2-1,1,1,lip); }
      if(ap.mouth==='small'){ r(cx-1,my2,2,1,lip); }
      if(ap.mouth==='line'){ r(cx-1,my2,2,1,dk(lip,0.6)); }
    }
    if(side){
      r(hx0+3,ey2,1,2,dk(skin,0.94)); r(hx0+5,hy0+hh-1,2,1,dk(skin,0.94));
      if(ap.brow) r(hx0+5,ey2-1,2,1,ap.brow);
      if(ap.eye) r(hx0+6,ey2,1,1,ap.eye);
      if(ap.bigEyes){ r(hx0+6,ey2+1,1,1,ap.eye||dkc); r(hx0+7,ey2-1,1,1,dkc); }
      if(ap.freckles){ r(hx0+4,ey2+2,1,1,fk); r(hx0+6,ey2+2,1,1,fk); }
      
      if(ap.mouth==='smile') r(hx0+5,my2,3,1,lip);
      if(ap.mouth==='line') r(hx0+6,my2,2,1,dk(lip,0.6));
    }
    /* wear */
    if(!side){
      if(ap.worn){ for(var wx=sx;wx<sx+sw;wx++) if(wx%2===0) r(wx,ly0+lh-2,1,1,dk(ap.skirt,0.78)); }
      if(ap.patch&&!back){ r(sx+2,ly0+4,3,3,ap.patch); r(sx+2,ly0+4,3,1,dk(ap.patch,0.8)); r(sx+3,ly0+5,1,1,dk(ap.patch,0.9)); }
      if(ap.elbow){ r(bx0-aw,by0+aLx+2,aw,2,ap.elbow); r(bx0+bw,by0-aLx+2,aw,2,ap.elbow); }
      if(ap.rolled){ r(bx0-aw,by0+aLx+ah-4,aw,4,skin); r(bx0+bw,by0-aLx+ah-4,aw,4,skin); r(bx0-aw,by0+aLx+ah-5,aw,1,ap.sleeve||coat); r(bx0+bw,by0-aLx+ah-5,aw,1,ap.sleeve||coat); }
    }else{
      if(ap.worn){ for(var wx2=cx-4;wx2<cx+4;wx2++) if(wx2%2===0) r(wx2,ly0+lh-2,1,1,dk(ap.skirt,0.78)); }
      if(ap.patch) r(cx-3,ly0+4,3,3,ap.patch);
      if(ap.rolled) r(cx-1+swing*2,by0+ah-4,aw,4,skin);
    }
  }
  /* outline */
  var id=g.getImageData(0,0,CHW,CHH), d=id.data, m=new Uint8Array(CHW*CHH), i, x, y;
  for(i=0;i<CHW*CHH;i++)m[i]=d[i*4+3]>0?1:0;
  for(y=0;y<CHH;y++)for(x=0;x<CHW;x++){ if(m[y*CHW+x])continue;
    if((x>0&&m[y*CHW+x-1])||(x<CHW-1&&m[y*CHW+x+1])||(y>0&&m[(y-1)*CHW+x])||(y<CHH-1&&m[(y+1)*CHW+x])){ var o=(y*CHW+x)*4; d[o]=42;d[o+1]=28;d[o+2]=20;d[o+3]=255; } }
  g.putImageData(id,0,0);
  return cv;
}
