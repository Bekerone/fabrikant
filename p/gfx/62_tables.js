/* ---------- gambling tables on the 320x150 canvas: blackjack, dice, mechanical races ---------- */
/* wooden rail + cloth. o = bj | dice | race */
SPX.tb_table={w:320,h:150,opts:['bj','dice','race'],draw:function(p,f,o){ var x,y,i,F=RP.felt;
  /* felt: woven nap with a pool of lamplight */
  p.fn(0,0,320,150,function(x,y){ var dx=(x-160)/190,dy=(y-70)/105,q=1-dx*dx-dy*dy,s=1.7+q*1.6,k=Math.floor(s); if(s-k>mgBay(x,y))k++; var g=ph(x>>1,y>>1,3); if(g<0.05)k--; if((x+y*2)%5===0&&g>0.6)k=Math.min(4,k+0); return F[Math.max(1,Math.min(3,k))]; });
  function gl(x,y){ p.set(x,y,RP.gold[3]); p.set(x,y+1,'#123a3a88'); }
  if(o==='bj'){ /* printed arc, betting box, suits */
    for(i=0;i<=260;i++){ var a=Math.PI*(0.12+0.76*i/260); gl(Math.round(160+Math.cos(a)*150),Math.round(18+Math.sin(a)*52)); if(i%6<4)gl(Math.round(160+Math.cos(a)*144),Math.round(16+Math.sin(a)*47)); }
    p.ring(268,96,23,RP.gold[3]); p.ring(268,96,20,RP.gold[2]); for(i=0;i<16;i++){ a=i*0.3927; p.set(Math.round(268+Math.cos(a)*21.5),Math.round(96+Math.sin(a)*21.5),RP.gold[5]); }
    ['h','s','d','c'].forEach(function(s,k){ tbSuit(p,136+k*13,77,s,'#1b5446',7); }); }
  if(o==='dice'){ for(y=20;y<128;y++){ if(y%8<5){ p.rect(158,y,3,1,RP.gold[3]); p.set(158,y,RP.gold[4]); } } [[16,16,136,82],[167,16,137,82]].forEach(function(q){ p.rect(q[0]+4,q[1],q[2]-8,1,RP.gold[2]); p.rect(q[0]+4,q[1]+q[3],q[2]-8,1,RP.gold[2]); p.rect(q[0],q[1]+4,1,q[3]-8,RP.gold[2]); p.rect(q[0]+q[2],q[1]+4,1,q[3]-8,RP.gold[2]); [[0,0],[1,0],[0,1],[1,1]].forEach(function(c){ var X=q[0]+c[0]*q[2],Y=q[1]+c[1]*q[3]; p.ring(X,Y,4,RP.gold[3]); p.set(X,Y,RP.gold[5]); }); }); }
  if(o==='race'){ /* painted track: turf lanes divided by brass slots */
    for(i=0;i<5;i++){ y=12+i*25; p.fn(8,y,304,25,function(x,j,u,v){ var st=Math.floor((u-10)/22)%2,g=ph(x>>2,j>>1,i+3),k=st?3:4; if(g<0.1)k--; if(v===0)k=5; if(v>18&&v<23)return RP.dirt[v===19?4:g<0.2?2:3]; if(v>=23)return RP.grass[1]; return RP.grass[k]; }); }
    /* white rail behind every lane */
    for(i=0;i<5;i++){ y=12+i*25; p.rect(28,y+5,262,1,'#fffdf4'); p.rect(28,y+6,262,1,RP.wool[1]); for(x=30;x<290;x+=13){ p.rect(x,y+3,2,7,'#fffdf4'); p.rect(x+1,y+4,1,6,RP.wool[1]); } }
    for(i=0;i<5;i++){ y=12+i*25+21; p.rect(26,y,268,1,RP.brass[4]); p.rect(26,y+1,268,1,INK); p.rect(26,y+2,268,1,RP.brass[2]); for(x=34;x<290;x+=32)p.set(x,y,RP.brass[5]); }
    /* finish line */ for(y=12;y<137;y+=3)for(x=0;x<3;x++)p.rect(286+x*3,y,3,3,((y/3+x)&1)?'#2a1824':'#fffdf4');
    /* machine box */ mgLay(p,function(q){ q.planksV(296,8,20,134,RP.woodR,20,3); q.rect(296,8,1,134,RP.woodR[5]); q.rect(296,60,20,44,RP.woodR[1]); q.rect(297,61,18,42,'#1e1420'); }); }
  /* rail: rounded polished wood */
  var R0=RP.wood; function rail(x,y,d,hor,far){ var r=far?[2,3,5,4,3,2,1,0][d]:[0,2,4,5,4,3,2,1][d]; var g=ph(hor?x>>3:y>>3,d,4+(hor?0:9)); if(g<0.18&&r>1&&r<5)r--; return R0[r]; }
  for(y=0;y<150;y++)for(x=0;x<320;x++){ var l=x,t=y,r=319-x,b=149-y,m=Math.min(l,t,r,b); if(m>8)continue; if(m===8){ p.set(x,y,INK); continue; } p.set(x,y,m===t||m===l?rail(x,y,m,m===t,false):R0[[0,1,2,3,4,3,2,1][m]]); }
  for(i=0;i<8;i++){ [[i,i],[319-i,i],[i,149-i],[319-i,149-i]].forEach(function(c){ p.set(c[0],c[1],R0[1]); }); }
  p.dark(9,9,302,3,0.35); p.dark(9,12,302,2,0.18); p.dark(9,12,2,129,0.25); p.light(9,140,302,1,0.12);
  for(i=0;i<9;i++){ x=20+i*35; [3,146].forEach(function(Y){ p.rect(x-1,Y-1,3,3,RP.brass[1]); p.set(x-1,Y-1,RP.brass[5]); p.set(x,Y-1,RP.brass[4]); p.set(x-1,Y,RP.brass[4]); p.set(x,Y,RP.brass[3]); }); }
  [[0,0,1,1],[319,0,-1,1],[0,149,1,-1],[319,149,-1,-1]].forEach(function(c,k){ for(var j=0;j<14;j++)for(var i=0;i<14-j;i++){ if(i>8&&j>8)continue; p.set(c[0]+i*c[2],c[1]+j*c[3],RP.brass[i+j===13?0:i===0||j===0?(k<2?5:2):(i+j)%5===0?4:3]); } p.set(c[0]+4*c[2],c[1]+4*c[3],RP.brass[0]); p.set(c[0]+5*c[2],c[1]+4*c[3],RP.brass[5]); }); }};
/* suits: s = 5 | 7 | 13 */
var TBS={h:['.##.##.','#######','#######','#######','.#####.','..###..','...#...'],d:['...#...','..###..','.#####.','#######','.#####.','..###..','...#...'],s:['...#...','..###..','.#####.','#######','#######','##.#.##','..###..'],c:['..###..','..###..','.#.#.#.','#######','#######','.#.#.#.','..###..']};
var TBS5={h:['.#.#.','#####','#####','.###.','..#..'],d:['..#..','.###.','#####','.###.','..#..'],s:['..#..','.###.','#####','#.#.#','.###.'],c:['.###.','.###.','#####','#.#.#','.###.']};
function tbSuit(p,x,y,s,c,k,flip){ var a=k===5?TBS5[s]:TBS[s]; for(var j=0;j<k;j++)for(var i=0;i<k;i++)if(a[flip?k-1-j:j][i]==='#')p.set(x+i,y+j,c); }
function tbBig(p,cx,cy,s,r){ mgLay(p,function(q){ var f=function(x,y,u,v){ var l=-(x-cx)*0.05-(y-cy)*0.08; return r[l>0.45?5:l>0.1?4:l>-0.35?3:2]; };
  if(s==='h'){ q.ell(cx-3.5,cy-2.5,4,4,f); q.ell(cx+3.5,cy-2.5,4,4,f); mgPoly(q,[[cx-7.4,cy-1],[cx+8,cy-1],[cx+0.8,cy+8]],f); } else if(s==='d')mgPoly(q,[[cx+0.5,cy-9],[cx+7.5,cy],[cx+0.5,cy+9],[cx-6.5,cy]],f);
  else if(s==='s'){ q.ell(cx-3.5,cy+1.5,4,4,f); q.ell(cx+3.5,cy+1.5,4,4,f); mgPoly(q,[[cx-7,cy+1],[cx+7.6,cy+1],[cx+0.5,cy-9]],f); mgPoly(q,[[cx,cy+2],[cx+1.6,cy+2],[cx+4,cy+9],[cx-3,cy+9]],f); }
  else { q.ell(cx,cy-4.5,4,4,f); q.ell(cx-4.5,cy+2,4,4,f); q.ell(cx+4.5,cy+2,4,4,f); q.rect(cx-1,cy-2,3,5,r[3]); mgPoly(q,[[cx,cy+2],[cx+1.6,cy+2],[cx+4,cy+9],[cx-3,cy+9]],f); } },null); }
/* 5x7 rank glyphs */
var TBR={A:['.###.','##.##','##.##','#####','##.##','##.##','##.##'],2:['####.','...##','...##','.###.','##...','##...','#####'],3:['####.','...##','...##','.###.','...##','...##','####.'],4:['##.##','##.##','##.##','#####','...##','...##','...##'],5:['#####','##...','##...','####.','...##','...##','####.'],6:['.###.','##...','##...','####.','##.##','##.##','.###.'],7:['#####','...##','...##','..##.','..##.','.##..','.##..'],8:['.###.','##.##','##.##','.###.','##.##','##.##','.###.'],9:['.###.','##.##','##.##','.####','...##','...##','.###.'],0:['.###.','##.##','##.##','##.##','##.##','##.##','.###.'],1:['..##.','.###.','..##.','..##.','..##.','..##.','.####'],J:['..###','...##','...##','...##','##.##','##.##','.###.'],Q:['.###.','##.##','##.##','##.##','##.##','##.#.','.##.#'],K:['##.##','##.##','####.','###..','####.','##.##','##.##'],
  T:['##.###','##.#.#','##.#.#','##.#.#','##.#.#','##.#.#','##.###'],':':['.....','..##.','..##.','.....','..##.','..##.','.....']};
function tbGlyph(p,x,y,ch,c,flip){ var a=TBR[ch]; if(!a)return 0; var h=a.length,w=a[0].length; for(var j=0;j<h;j++)for(var i=0;i<w;i++)if(a[flip?h-1-j:j][flip?w-1-i:i]==='#')p.set(x+i,y+j,c); return w; }
/* court figures, upper half 17x17 */
var TBF={K:['...g...g...g.....','...gg.ggg.gg.....','...ggrggrggg.....','...GGGGGGGGG.....','..hhssssssshh....','..hsiissiissh....','..hswissiwssh....','..hhsssSssshh....','..hhhmmmmmhhh....','..rhhhhhhhhhr.G..','.rrrhhhhhhhrrrG..','rrgrrhhhhhrrgrG..','rbgwwrhhhrwwgbssG','rbbgwwrhrwwgbbssG','rrbbgwwgwwgbbrrG.','brrbbgwgwgbbrrbG.','bbrrbbggbbrrbbb..'],
  Q:['....g..g..g......','....gg.g.gg......','....ggrgrgg......','...hhGGGGGhh.....','..hhssssssshh....','..hhsiissiihh....','..hhswisswihh....','..hhsssSsssh.....','..hhssmmmsshh....','.hh.sssssss.hh.f.','.hhrwwssswwrhhfyf','hhrrwgwwwgwrrh.f.','hrbbrwwgwwrbbrsl.','rrbbbrwwwrbbbrss.','rbgbbbrrrbbgbrrl.','rbbgbbrgrbgbbrr..','bbbbggrgrggbbbb..'],
  J:['..........ww.....','..rrrrrrrwwh.....','.rrrRrrrrrwr.....','.gggggggggggg....','..hhssssssshh....','..hhsiissiihh....','..hhswisswihh....','..hhsssSssshh....','..hhssmmmsshh..i.','...hsssssssh..iii','..bbwssssswbb..w.','.bbgwwsswwwgbb.w.','bbrggwwwwwggrbsw.','brrrbggwggbrrrss.','bbrbbbgggbbbrbbw.','.bbrbbrgrbbrbbbw.','bbbbrbrgrbrbbbbw.']};
var TBPIP={2:[[15,10],[15,34]],3:[[15,10],[15,22],[15,34]],4:[[9,10],[21,10],[9,34],[21,34]],5:[[9,10],[21,10],[15,22],[9,34],[21,34]],6:[[9,10],[21,10],[9,22],[21,22],[9,34],[21,34]],7:[[9,10],[21,10],[9,22],[21,22],[9,34],[21,34],[15,16]],8:[[9,10],[21,10],[9,22],[21,22],[9,34],[21,34],[15,16],[15,28]],9:[[9,10],[21,10],[9,18],[21,18],[9,26],[21,26],[9,34],[21,34],[15,22]],10:[[9,10],[21,10],[9,18],[21,18],[9,26],[21,26],[9,34],[21,34],[15,14],[15,30]]};
/* card 33x47 incl. outline. o = 'back' | rank+suit ('10h'); f: 0 flat, 1 half turned, 2 edge */
SPX.tb_card={w:35,h:49,n:3,draw:function(p,f,o){ var c=new Px(35,49),W=RP.wool,x,y;
  c.rect(2,1,31,45,INK); c.rect(1,2,33,43,INK); c.rect(2,2,31,43,W[4]); c.rect(2,2,31,1,W[5]); c.rect(2,2,1,43,W[5]); c.rect(32,3,1,42,W[2]); c.rect(3,44,30,1,W[2]);
  if(o==='back'){ c.rect(4,4,27,39,RP.red[1]); c.fn(5,5,25,37,function(x,y,u,v){ var a=(u+v)%6,b=(u-v+60)%6; if(a===0&&b===0)return RP.gold[4]; if(a===0||b===0)return RP.red[4]; if(a===3&&b===3)return RP.gold[2]; return RP.red[2]; }); c.rect(4,4,27,1,RP.gold[3]); c.rect(4,42,27,1,RP.gold[2]); c.rect(4,4,1,39,RP.gold[3]); c.rect(30,4,1,39,RP.gold[2]); c.ell(17,23,7.4,9.4,RP.gold[3]); c.ell(17,23,6.4,8.4,RP.red[1]); tbSuit(c,14,20,'h',RP.gold[4],7); c.rect(15,17,5,1,RP.gold[3]); c.rect(15,29,5,1,RP.gold[3]); }
  else { var s=o.slice(-1),k=o.slice(0,-1),red=s==='h'||s==='d',col=red?RP.red[2]:'#2a1f3a',ch=k==='10'?'T':k; 
    if(TBF[k]){ var pal={g:RP.gold[4],G:RP.gold[2],h:k==='Q'?RP.roofY[3]:k==='J'?RP.wood[3]:RP.stoneW[4],s:RP.skin[4],S:RP.skin[2],i:INK,w:'#fffdf4',m:RP.red[3],r:red?RP.red[3]:RP.roofP[2],R:red?RP.red[4]:RP.roofP[3],b:red?RP.cloth[1]:RP.red[2],f:RP.red[4],y:RP.gold[5],l:RP.leaf[3]}; if(k==='K')pal.h=RP.wood[2]; if(k==='K')pal.m=RP.wood[1]; var a=new Px(35,49); a.rect(8,5,19,35,k==='Q'?'#fff3d8':'#f4ecd8'); a.art(9,6,TBF[k],pal); /* lower half: turned round */ for(y=0;y<18;y++)for(x=0;x<19;x++){ var h=a.hex(8+x,5+y); a.set(26-x,40-y,h); } for(x=8;x<27;x++){ a.set(x,22,(x&1)?RP.gold[4]:RP.gold[2]); a.set(x,23,(x&1)?RP.gold[2]:RP.gold[4]); } a.rect(7,4,21,1,col); a.rect(7,41,21,1,col); a.rect(7,4,1,38,col); a.rect(27,4,1,38,col); c.blit(a,0,0); }
    else if(k==='A'){ tbBig(c,16,23,s,red?RP.red:['#1a1226','#241a34','#33284a','#443860','#62567e','#8c82a4']); [[17,8],[17,38]].forEach(function(q){ c.rect(q[0]-3,q[1],7,1,RP.gold[3]); c.set(q[0],q[1]-1,RP.gold[3]); c.set(q[0],q[1]+1,RP.gold[3]); }); }
    else TBPIP[+k].forEach(function(q){ tbSuit(c,q[0],q[1]-1,s,col,5,q[1]>22); });
    /* corners with a clear background */
    var w=ch==='T'?6:5; c.rect(3,3,w+1,14,W[4]); c.rect(3,3,w+1,1,W[4]); c.rect(32-w-1,30,w+1,14,W[4]); tbGlyph(c,3,3,ch,col); tbGlyph(c,32-w,37,ch,col,1); tbSuit(c,3,11,s,col,5); tbSuit(c,27,31,s,col,5,1); }
  if(!f){ p.rect(3,46,31,2,'#1a0f2a55'); p.rect(34,4,1,43,'#1a0f2a55'); p.blit(c,0,0); }
  else { var n=f===1?19:5,o0=Math.round(17-n/2); for(y=0;y<49;y++)for(x=0;x<n;x++){ var X=Math.floor((x+0.5)/n*33)+1,i=(y*35+X)*4; if(c.d[i+3])p.set(o0+x,y,c.hex(X,y)); } } }};
/* clay chips: a stack of n, denomination colours */
var TBC={1:RP.wool,5:RP.red,10:RP.cloth,50:RP.yarn,100:['#120e1c','#241c34','#3a3050','#564a70','#84789c','#c4bcd4'],500:RP.roofP};
SPX.tb_chip={w:26,h:46,ox:13,oy:40,opts:['5x3'],draw:function(p,f,o){ var a=o.split('x'),r=TBC[+a[0]],n=+a[1]; mgLay(p,function(q){ for(var k=0;k<n;k++){ var y=38-k*3,x=12+Math.round((ph(k,+a[0],5)-0.5)*2.4); q.ell(x,y,9.4,4.6,INK); q.ell(x,y-1,9,4.3,function(X,Y,u,v){ var e=Math.floor((X-x+40)/4)%3===0; return e?(+a[0]===1?RP.gold[3]:RP.wool[4]):r[u<-0.4?3:u<0.4?2:1]; }); q.ell(x,y-3,9,4.3,r[4]); if(k===n-1){ q.ell(x,y-3,9,4.3,function(X,Y,u,v){ var an=Math.atan2(v,u)+6.3,d=u*u+v*v; if(d>0.55)return Math.floor(an/0.785)%2?RP.wool[5]:r[3]; if(d>0.44)return r[1]; return r[v<0?4:3]; }); q.rect(x-2,y-4,4,2,r[+a[0]===1?1:5]); } } }); }};
function tbStacks(v){ var out=[],v0=v; [500,100,50,10,5,1].forEach(function(d){ if(d>1&&d===v0)return; var n=Math.floor(v/d+1e-6); if(n>0){ v-=n*d; while(n>0){ out.push([d,Math.min(8,n)]); n-=8; } } }); return out.slice(0,5); }
function tbChips(cx,cy,v){ var a=tbStacks(v),P0=[[0,2],[-13,-3],[13,-4],[-6,-11],[8,-12]]; a.map(function(q,i){return [q,P0[i]];}).sort(function(x,y){return x[1][1]-y[1][1];}).forEach(function(z){ shad(cx+z[1][0]+2,cy+z[1][1]+1,11,4,0.35); spr('tb_chip',cx+z[1][0],cy+z[1][1],0,z[0][0]+'x'+z[0][1]); }); }
/* score plaque with big engraved figures */
SPX.tb_score={w:36,h:28,ox:18,oy:14,draw:function(p,f,o){ mgLay(p,function(q){ q.rect(2,2,32,24,RP.brass[3]); q.rect(2,2,32,1,RP.brass[5]); q.rect(2,2,1,24,RP.brass[4]); q.rect(2,25,32,1,RP.brass[1]); q.rect(33,2,1,24,RP.brass[1]); }); p.rect(4,4,28,20,INK); p.rect(5,5,26,18,RP.velvet[1]); p.rect(5,5,26,2,RP.velvet[0]); var w=o.length*11-1,x=18-(w>>1); for(var i=0;i<o.length;i++){ var a=TBR[o[i]]; for(var j=0;j<7;j++)for(var k=0;k<5;k++)if(a[j][k]==='#'){ p.rect(x+i*11+k*2,8+j*2,2,2,j<2?RP.gold[5]:j<5?RP.gold[4]:RP.gold[3]); if(!a[j+1]||a[j+1][k]!=='#')p.rect(x+i*11+k*2,10+j*2,2,1,INK); } } }};
/* dealing shoe with the edge of the pack */
SPX.tb_shoe={w:56,h:50,draw:function(p){ mgLay(p,function(q){ mgPoly(q,[[10,8],[50,8],[54,40],[4,40]],function(x,y){ var g=ph(x>>3,y,4); return RP.woodR[y<10?5:g<0.25?2:3]; }); q.rect(4,40,50,6,RP.woodR[1]); q.rect(4,40,50,1,RP.woodR[4]); mgPoly(q,[[14,14],[46,14],[48,34],[11,34]],function(x,y){ return INK; }); mgPoly(q,[[15,17],[45,17],[47,33],[13,33]],function(x,y){ return y%2?RP.wool[2]:RP.wool[4]; }); mgPoly(q,[[14,22],[46,22],[48,33],[12,33]],function(x,y){ var a=(x+y)%6,b=(x-y+60)%6; return y===22?RP.wool[5]:a===0||b===0?RP.red[4]:RP.red[2]; }); q.rect(6,12,3,3,RP.brass[4]); q.rect(47,12,3,3,RP.brass[3]); tbSuit(q,26,39,'h',RP.gold[4],7); }); }};
function tbCard(cd,x,y,back,now,i){ if(cd._a==null)cd._a=now+i*0.12; var key=back?'back':CRANK[cd.r]+cd.s,u=Math.max(0,Math.min(1,(now-cd._a)/0.28)),e=1-(1-u)*(1-u); if(now<cd._a-1)cd._a=now; if(u<=0)return; var X=x,Y=y,f=0; if(u<1){ X=Math.round(272+(x-272)*e); Y=Math.round(20+(y-20)*e); f=0; if(u<0.55)key='back'; else if(u<0.75)f=1; }
  if(back)cd._b=1; else if(cd._b){ if(cd._b===1)cd._b=now+1; var d=now+1-cd._b; if(d<0.07){key='back';f=1;} else if(d<0.13){f=2;} else if(d<0.2)f=1; }
  if(f)R(X+6,Y+46,24,2,'rgba(26,15,42,0.35)'); ctx.drawImage(spx('tb_card',f,key),X,Y); }
function tbBj(c,now){ ctx.drawImage(spx('tb_table',0,'bj'),0,0); ctx.drawImage(spx('tb_shoe'),254,8);
  var dl=c.d||[],pl=c.p||[]; function row(h,y,hole){ var st=h.length>1?Math.min(37,Math.floor((h.length>5||y>50?166:166)/(h.length-1))):0; h.forEach(function(cd,i){ tbCard(cd,52+i*st,y,hole&&i===1,now,i<2?i*2+(y<50?1:0):0); }); }
  row(dl,12,c.ph==='play'); row(pl,92,false);
  if(pl.length)spr('tb_score',31,116,0,String(hVal(pl))); if(dl.length&&c.ph!=='play')spr('tb_score',31,36,0,String(hVal(dl)));
  if(!pl.length){ ctx.drawImage(spx('tb_card',0,'back'),120,50); ctx.drawImage(spx('tb_card',0,'Ks'),142,48); ctx.drawImage(spx('tb_card',0,'Ah'),164,50); }
  tbChips(268,100,c.ph==='play'||c.ph==='done'?(c.stake||c.bet):c.bet); 
  if(c.ph==='done'&&c.stake){ var pv=hVal(pl),dv=hVal(dl); if(pv<=21&&(dv>21||pv>dv))tbSpark(now,268,88,30); } }
function tbSpark(t,cx,cy,r){ for(var i=0;i<9;i++){ var q=(t*0.7+i/9)%1,a=i*2.4,x=Math.round(cx+Math.cos(a)*r*(0.4+q*0.7)),y=Math.round(cy+Math.sin(a)*r*0.7*(0.4+q*0.7)-q*6); if(q>0.85)continue; R(x-1,y,3,1,q<0.5?'#fff3a6':'#f8d65a'); R(x,y-1,1,3,q<0.5?'#fff3a6':'#f8d65a'); } }
/* ivory die: rounded top face turned by angle f*15 degrees and a side wall. o = face */
SPX.tb_die={w:42,h:44,ox:21,oy:20,n:12,opts:['1','2','3','4','5','6'],draw:function(p,f,o){ var a=f*Math.PI/12,ca=Math.cos(a),sa=Math.sin(a),W=['#6e5668','#a08a86','#cdb9a0','#e9dcbf','#f8f1df','#fffef8'],B=11.4; function ins(dx,dy,b){ dy/=0.86; var u=dx*ca+dy*sa,v=-dx*sa+dy*ca,x=Math.abs(u),y=Math.abs(v); if(x>b||y>b)return null; if(x>b-3&&y>b-3&&(x-b+3)*(x-b+3)+(y-b+3)*(y-b+3)>9.5)return null; return [u,v]; }
  var Q=mgLay(p,function(q){ for(var h=9;h>0;h--)for(var y=0;y<44;y++)for(var x=0;x<42;x++){ var z=ins(x-20.5,y-16-h,B); if(z)q.set(x,y,W[x<14?3:x<28?2:1]); }
    for(y=0;y<44;y++)for(x=0;x<42;x++){ z=ins(x-20.5,y-16,B); if(z){ var e=!ins(x-21.5,y-17,B)||!ins(x-20.5,y-17.2,B),d=!ins(x-19.5,y-15,B); q.set(x,y,W[e?5:d?3:4]); } } });
  var P1={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[+o]; var red=+o===1;
  P1.forEach(function(q){ var u=q[0]*6,v=q[1]*6,x=20.5+u*ca-v*sa,y=16+(u*sa+v*ca)*0.86,R0=red?3:2; p.ell(Math.round(x),Math.round(y),R0,R0*0.9,red?RP.red[2]:'#2a1824'); if(!red)p.set(Math.round(x),Math.round(y)+1,'#54405a'); }); }};
/* leather cup round (cx,cy), its axis turned by a from upright, clockwise */
function tbCupAt(q,cx,cy,a,r){ var ca=Math.cos(a),sa=Math.sin(a),x,y,u,v,dx,dy; for(y=Math.floor(cy-26);y<cy+26;y++)for(x=Math.floor(cx-26);x<cx+26;x++){ dx=x-cx;dy=y-cy;u=dx*ca+dy*sa;v=-dx*sa+dy*ca; var w=13-(v+17)*0.09,t=(v+17)/34; if(t<0||t>1||Math.abs(u)>w+(t>0.9?-(t-0.9)*14:0))continue; var s=u/w; if(Math.sin(a)<-0.3)s=-s; var i=s<-0.75?2:s<-0.35?4:s<-0.1?5:s<0.35?3:s<0.75?2:1; if((v>-12&&v<-9)||(v>10&&v<13)){ q.set(x,y,RP.brass[Math.max(0,i)]); continue; } if(Math.abs(v)<3&&Math.abs(Math.abs(s*8%4)-2)<0.7)i=Math.max(0,i-1); q.set(x,y,r[i]); }
  var mx=cx+17*sa,my=cy-17*ca; for(y=Math.floor(my-14);y<my+15;y++)for(x=Math.floor(mx-14);x<mx+15;x++){ dx=x-mx;dy=y-my;u=dx*ca+dy*sa;v=-dx*sa+dy*ca; var e=u*u/169+v*v/16; if(e<=1)q.set(x,y,e>0.72?r[v<0?5:4]:e>0.6?r[1]:'#1e1016'); } }
SPX.tb_cup={w:60,h:60,ox:30,oy:48,opts:['p','d'],draw:function(p,f,o){ mgLay(p,function(q){ tbCupAt(q,30,30,0,o==='d'?RP.velvet:RP.woodR); }); }};
/* LEFT hand of the player with the cup, seen from above: back of the hand, fingers over the far side, thumb along the near side, mouth to the right. The dealer sits opposite: the same picture turned by 180 degrees.
   frames 0 shaking, 1 pouring. anchor = back of the hand */
SPX.tb_throw={w:150,h:150,ox:75,oy:75,n:2,opts:['p','d'],draw:function(p,f,o){ var d=o==='d',pi=d?Math.PI:0,k=d?-1:1,a=[-1.05,-0.8][f],ax=[-0.2,0.12][f],cx=75+k*(8*Math.cos(a)+14*Math.cos(ax)),cy=75+k*(8*Math.sin(a)+14*Math.sin(ax)); mgLay(p,function(q){ tbCupAt(q,Math.round(cx),Math.round(cy),ax+1.5708+pi,d?RP.velvet:RP.woodR); });
  hvFlat(p,{x:75,y:75,a:a+pi,m:-1,e:[75-k*66,75+k*62],b:0.2,n:1.02,who:o||'p',th:[[-7,-7,5],[-3,-17,4.4],[3,-26,3.7],[9,-31,3]]}); }};
function tbDie(x,y,n,rot,z){ shad(x+3,y+13,13,5,0.32); spr('tb_die',x,y-(z||0),((rot%12)+12)%12,String(n)); }
var TBDP=[[93,53,1],[125,61,11],[203,53,0],[235,61,2]];
function tbDice(c,now){ ctx.drawImage(spx('tb_table',0,'dice'),0,0); var i,q,t=c.ph==='roll'?c.t:9,face=c.pd?[c.pd[0],c.pd[1],c.dd[0],c.dd[1]]:[6,6,6,6];
  tbChips(160,126,c.ph==='bet'?c.bet:(c.stake||c.bet));
  if(c.ph==='roll'){ var sh=t<0.42,k=Math.min(1,(t-0.42)/0.5);
    if(!sh)for(i=0;i<4;i++){ q=TBDP[i]; var x0=i<2?70:254,y0=i<2?84:40,u=Math.max(0,Math.min(1,k*1.15-(i%2)*0.12)),e=1-(1-u)*(1-u),z=Math.abs(Math.sin(u*3.14*2.2))*(1-u)*24; tbDie(Math.round(x0+(q[0]-x0)*e),Math.round(y0+(q[1]-y0)*e),u>=0.98?face[i]:1+Math.floor(ph(Math.floor(now*22),i,5)*6),u>=0.98?q[2]:Math.floor(now*30+i*3)%12,Math.round(z)); }
    var j=sh?Math.round(Math.sin(t*46)*3):0,j2=sh?Math.round(Math.cos(t*41)*3):0; shad(62,122,20,4,0.25); spr('tb_throw',44+j,110+j2,sh?0:1,'p'); shad(262,56,20,4,0.25); spr('tb_throw',(sh?276:284)+j2,(sh?38:24)+j,sh?0:1,'d'); }
  else { shad(38,86,16,5,0.3); spr('tb_cup',36,86,0,'p'); shad(286,86,16,5,0.3); spr('tb_cup',284,86,0,'d'); for(i=0;i<4;i++){ q=TBDP[i]; tbDie(q[0],q[1],face[i],q[2]); }
    if(c.pd){ var a=c.pd[0]+c.pd[1],b=c.dd[0]+c.dd[1]; spr('tb_score',104,116,0,String(a)); spr('tb_score',216,116,0,String(b)); if(a!==b)tbSpark(now,a>b?104:216,112,26); } } }
/* carved race horse with a jockey: 4 gallop frames + 4 = standing. anchor = nose x-24, feet */
SPX.tb_horse={w:52,h:40,ox:18,oy:35,n:5,opts:['0','1','2','3','4'],draw:function(p,f,o){ var r=[RP.red,RP.cloth,RP.leafD,RP.gold,RP.roofP][+o],mane=[RP.wood,RP.wool,RP.gold,RP.woodR,RP.iron][+o],b=[0,-1,-2,-1,0][f],Y=20+b; p.rect(22,24,2,13,RP.brass[2]); p.rect(22,24,1,13,RP.brass[4]);
  var L=[ /* hip/shoulder -> knee -> hoof, two near, two far */
    [[-5,5,-3,10],[-1,6,2,9],[4,5,1,9],[1,5,-3,8]],
    [[-6,4,-11,7],[-3,5,-7,9],[6,3,10,6],[4,5,7,10]],
    [[-7,3,-13,5],[-5,4,-11,8],[7,2,13,4],[5,4,11,8]],
    [[-2,5,2,9],[-4,5,-3,10],[3,5,3,10],[5,4,3,8]],
    [[-1,5,-1,10],[1,5,1,10],[0,5,0,10],[2,5,2,10]] ][f];
  function leg(q,x,a,k){ mgRod(q,x,Y+4,x+a[0]*0.6,Y+4+a[1],1.8,r,{k:k,grain:0}); mgRod(q,x+a[0]*0.6,Y+4+a[1],x+a[2]*0.7,Y+4+a[3],1,r,{k:k,grain:0}); q.rect(Math.round(x+a[2]*0.7)-1,Math.round(Y+4+a[3]),3,2,INK); }
  mgLay(p,function(q){ leg(q,16,L[1],-1); leg(q,30,L[3],-1); });
  mgLay(p,function(q){ /* tail */ mgRod(q,12,Y-1,4-(f%2),Y+(f===2?-1:3),function(t){ return 1.2+Math.sin(t*3)*1.6; },mane,{grain:0}); });
  mgLay(p,function(q){ mgBlob(q,[[16,Y+1,7,6.5,6],[23,Y+1,10,5.4,5],[30,Y+1,6.5,6,5]],r); mgRod(q,31,Y,38,Y-8,function(t){ return 4.6-t*1.6; },r,{grain:0,max:6}); mgRod(q,37,Y-9,44,Y-6,function(t){ return 3-t*0.9; },r,{round:1,grain:0}); q.rect(36,Y-13,2,3,r[4]); q.set(38,Y-12,r[2]); leg(q,15,L[0],0); leg(q,31,L[2],0); });
  for(var i=0;i<7;i++){ p.rect(31+i-(i>4?1:0),Y-4-i-(i>4?1:0),2,3,mane[i%2?4:2]); } p.set(40,Y-9,INK); p.set(44,Y-6,INK); p.set(39,Y-10,'#fffdf4'); p.line(38,Y-6,43,Y-9,RP.gold[4]); p.line(39,Y-5,27,Y-6,RP.wood[1]);
  /* carved bands on the body */ p.set(18,Y-2,r[5]); p.set(19,Y-2,r[5]); p.set(20,Y+3,r[1]); p.set(26,Y+3,r[1]);
  /* saddle cloth and jockey bent forward */ p.rect(20,Y-4,8,6,RP.wool[4]); p.rect(20,Y+1,8,1,RP.wool[2]); p.rect(20,Y-4,8,1,RP.gold[4]); p.rect(27,Y-3,1,4,RP.gold[3]);
  mgLay(p,function(q){ mgRod(q,23,Y-6,29,Y-11,2.6,RP.wool,{grain:0,round:1}); mgRod(q,23,Y-6,27,Y-3,1.6,RP.wool,{grain:0,k:1}); q.rect(26,Y-2,3,3,INK); mgRod(q,28,Y-10,32,Y-6,1,r,{grain:0,k:1}); mgBall(q,31.5,Y-14,2.6,2.6,RP.skin); q.rect(29,Y-17,5,2,r[4]); q.rect(29,Y-17,5,1,r[5]); q.rect(30,Y-15,6,1,r[2]); }); p.set(33,Y-14,INK); }};
SPX.tb_base={w:30,h:8,ox:12,oy:2,draw:function(p){ mgLay(p,function(q){ q.rect(2,2,26,3,RP.brass[3]); q.rect(2,2,26,1,RP.brass[5]); q.rect(4,5,3,2,RP.iron[3]); q.rect(23,5,3,2,RP.iron[3]); }); }};
SPX.tb_odds={w:22,h:15,opts:['2','3','4','6','8'],n:2,draw:function(p,f,o){ mgLay(p,function(q){ q.rect(1,1,20,13,f?RP.gold[4]:RP.wool[4]); q.rect(1,1,20,1,f?RP.gold[5]:RP.wool[5]); q.rect(1,13,20,1,f?RP.gold[2]:RP.wool[1]); }); var c=INK; tbGlyph(p,3,4,o,c); p.rect(10,6,2,2,c); p.rect(10,9,2,2,c); tbGlyph(p,13,4,'1',c); }};
SPX.tb_flag={w:16,h:26,ox:2,oy:25,n:4,draw:function(p,f){ mgLay(p,function(q){ q.rect(2,1,1,24,RP.wool[4]); for(var x=0;x<10;x++){ var y=2+Math.round(Math.sin(x*0.7-f*1.57)*1.1*(x/9)); for(var j=0;j<7;j++)q.set(3+x,y+j,((x>>1)+(j>>1))%2?'#fffdf4':RP.red[3]); } }); p.set(2,1,RP.gold[4]); }};
SPX.tb_crank={w:26,h:46,ox:13,oy:23,n:8,draw:function(p,f){ var a=f*0.7854,x=13+Math.cos(a)*5,y=22+Math.sin(a)*13; mgLay(p,function(q){ mgRod(q,13,22,x,y,2.2,RP.brass,{grain:0,round:1}); mgBall(q,13,22,3,3,RP.brass); }); mgLay(p,function(q){ mgBall(q,x,y,3.6,3.6,RP.red); }); }};
function tbRace(c,now){ ctx.drawImage(spx('tb_table',0,'race'),0,0); var pos=c.pos||[0,0,0,0,0],run=c.ph==='run';
  var gf=run?Math.floor(now*12)%4:0; ctx.save(); ctx.beginPath(); ctx.rect(297,61,18,42); ctx.clip(); spr('mg_gear',300,70,gf,'b'); spr('mg_gear',316,92,3-gf,'i'); ctx.restore();
  CASK.horses.forEach(function(hs,i){ var y=12+i*25,pk=c.pick===i,x=46+Math.round(pos[i]*226),f=run&&pos[i]<1?(Math.floor(now*11+i*1.7)%4):4;
    if(pk){ ctx.globalAlpha=0.28+0.1*Math.sin(now*4); R(9,y+1,277,17,'#fff3a6'); ctx.globalAlpha=1; } 
    ctx.drawImage(spx('tb_odds',pk?1:0,String(hs.o)),9,y+4);
    shad(x+8,y+20,16,2,0.35); spr('tb_base',x+8,y+20); spr('tb_horse',x,y+20,f,String(i));
    if(run&&f%2)for(var k=0;k<3;k++)R(x-14-k*5-(Math.floor(now*20+k)%3),y+17-(k*3+f)%5,2,2,k%2?'#ecc27c':'#dba662');
    if(pk){ var by=y-3+(Math.floor(now*4)%2); R(x+3,by,5,1,'#fff3a6'); R(x+4,by+1,3,1,'#f8d65a'); R(x+5,by+2,1,1,'#c58a22'); }
    if(c.ph==='done'&&c.win===i)tbSpark(now,x+8,y+8,22); });
  spr('tb_flag',291,24,Math.floor(now*7)%4); spr('tb_flag',291,146,Math.floor(now*7+1)%4);
  spr('tb_crank',306,126-3,run?Math.floor(now*13)%8:2); }
function casDraw(now){ var cv=document.getElementById('ccv'); if(!cv||!CAS)return; var g=cv.getContext('2d'),c=CAS,dt=Math.min(0.1,now-(CASLAST||now)),fin=false; CASLAST=now;
  if(c.g==='dice'&&c.ph==='roll'){ c.t+=dt; fin=c.t>1.1; }
  if(c.g==='race'&&c.ph==='run')raceTick(dt);
  var main=ctx; ctx=g; g.imageSmoothingEnabled=false;
  try{ if(c.g==='bj')tbBj(c,now); else if(c.g==='dice')tbDice(c,now); else tbRace(c,now); } finally{ ctx=main; }
  if(fin){ diceEnd(); renderDlg(); } }
