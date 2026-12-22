/* ---------- pixel interface: 9-slice frames, icons, clock, map, logo. Styles live in p/a.html (<style id="uicss">) ---------- */
/* Every picture is made on Px at 1 px = 2 css px and handed to the stylesheet as --u-<name>. The new stylesheet is switched on only when all of them are ready; otherwise the old dark look stays. */
var UIP=['#8a5f3a','#b98a52','#d3b278','#e4cb95','#f1deb1','#faefcf'];   /* parchment ramp */
function uiSh(r,k){ return r[k<0?0:k>5?5:k]; }
/* wooden frame of thickness th around a w x h picture; the middle stays transparent */
function uiWoodFrame(p,w,h,th,r,seed){
  p.fn(0,0,w,h,function(x,y){ var l=x,t=y,rr=w-1-x,b=h-1-y,d=Math.min(l,t,rr,b); if(d>=th)return null;
    var hor=(t===d||b===d)&&!(l<t&&l<b)&&!(rr<t&&rr<b), top=t===d&&hor, left=!hor&&l===d, lit=top||left, u=hor?x:y;
    if(d===0||d===th-1)return INK; if(d===1)return lit?r[5]:r[2]; if(d===th-2)return lit?r[1]:r[4];
    if(d===2)return lit?r[4]:r[3];
    var g=ph(u>>2,d,seed+(top?1:left?2:hor?3:4)), m=lit?3:2; if((u+(hor?0:9))%31===13&&d===((th/2)|0))return r[1]; if(g<0.2)return r[m-1]; if(g>0.86)return r[m+1]; return r[m]; }); }
/* brass corner plate s x s with a rivet; q = quarter 0 tl,1 tr,2 br,3 bl */
function uiCorner(p,X,Y,s,q,arm){ var B=RP.brass;
  for(var j=0;j<s;j++)for(var i=0;i<s;i++){ if(i+j<1)continue; if(i>=arm&&j>=arm)continue; if((i===s-1&&(j===0||j>=arm-1))||(j===s-1&&(i===0||i>=arm-1)))continue;
    var e=i===0||j===0||(i===1&&j===1&&0)||i===s-1||j===s-1||(i===arm-1&&j>=arm-1)||(j===arm-1&&i>=arm-1), x=q===1||q===2?X+s-1-i:X+i, y=q>=2?Y+s-1-j:Y+j;
    var litx=q===1||q===2, lity=q>=2, c=e?INK:(j===1&&!lity)||(i===1&&!litx)?B[5]:(j===1&&lity)||(i===1&&litx)?B[1]:((i===arm-2&&j>=arm-1)||(j===arm-2&&i>=arm-1))?(lity||litx?B[4]:B[2]):(i+j)===9?B[4]:B[3]; p.set(x,y,c); } 
  var a=(arm/2)|0, cx=q===1||q===2?X+s-1-a:X+a, cy=q>=2?Y+s-1-a:Y+a; p.del(q===1||q===2?X+s-1:X,q>=2?Y+s-1:Y); if(arm>7){ p.rect(cx-1,cy-1,3,3,B[1]); p.rect(cx-1,cy-1,2,2,B[5]); p.set(cx+1,cy+1,INK); p.set(cx,cy,B[4]); } else p.set(cx,cy,B[1]); }
function uiCorners(p,w,h,s,arm){ uiCorner(p,0,0,s,0,arm); uiCorner(p,w-s,0,s,1,arm); uiCorner(p,w-s,h-s,s,2,arm); uiCorner(p,0,h-s,s,3,arm); }
SPX.ui_dlg={w:96,h:96,ox:0,oy:0,draw:function(p){ uiWoodFrame(p,96,96,10,RP.wood,3); uiCorners(p,96,96,16,11);
  [40,56].forEach(function(k){ [[k,4],[k,91],[4,k],[91,k]].forEach(function(a){ p.set(a[0],a[1],RP.brass[4]); p.set(a[0]+1,a[1],RP.brass[2]); p.set(a[0],a[1]+1,RP.brass[1]); p.set(a[0]+1,a[1]+1,INK); }); }); }};
SPX.ui_hud={w:48,h:48,ox:0,oy:0,draw:function(p){ uiWoodFrame(p,48,48,6,RP.wood,8); uiCorners(p,48,48,9,6); }};
SPX.ui_port={w:40,h:40,ox:0,oy:0,draw:function(p){ uiWoodFrame(p,40,40,6,RP.brass,5); p.fn(6,6,28,28,function(x,y,u,v){ return u===0||v===0?'#2a182466':null; }); [0,39].forEach(function(x){[0,39].forEach(function(y){p.del(x,y);});}); }};
/* sheet of paper lying on the parchment */
function uiPaper(p,w,h,f,ln,cut){ p.fn(0,0,w,h,function(x,y){ var l=x,t=y,r=w-1-x,b=h-2-y; if(b<0)return (l<cut||r<cut)?null:'#7a4e3055'; var c=Math.min(l,r)+Math.min(t,b); if(c<cut)return null; var d=Math.min(l,t,r,b);
  if(d===0||c===cut)return ln[0]; if(d===1||c===cut+1)return t===1||l===1?UIP[5]:ln[1]; return f; }); }
SPX.ui_card={w:24,h:24,ox:0,oy:0,draw:function(p){ uiPaper(p,24,24,'#f8ebc8',[UIP[0],UIP[3]],2); }};
SPX.ui_sel={w:24,h:24,ox:0,oy:0,draw:function(p){ uiPaper(p,24,24,'#fdf4d6',['#8a4a1c',RP.brass[3]],2); p.fn(2,2,20,19,function(x,y,u,v){ return u===0||v===0||u===19||v===18?RP.brass[4]:null; }); }};
SPX.ui_item={w:16,h:16,ox:0,oy:0,draw:function(p){ p.rect(0,0,16,16,'#ecd6a4'); p.rect(0,0,16,1,UIP[2]); p.rect(0,0,1,16,UIP[2]); p.rect(0,15,16,1,UIP[5]); p.rect(15,0,1,16,UIP[5]); [[0,0],[15,0],[0,15],[15,15]].forEach(function(a){p.del(a[0],a[1]);}); }};
SPX.ui_speech={w:24,h:24,ox:0,oy:0,draw:function(p){ uiPaper(p,24,24,'#fff8e2',[RP.wood[1],UIP[4]],3); }};
/* recessed slot for one item */
SPX.ui_slot={w:22,h:22,ox:0,oy:0,draw:function(p,f,o){ var c=o==='gold'?RP.brass:o==='ok'?RP.yarn:RP.wood; p.rect(0,0,22,22,c[1]); p.rect(1,1,20,20,c[4]); p.rect(1,1,20,1,c[2]); p.rect(1,1,1,20,c[2]); p.rect(2,2,18,18,'#d6b57c'); p.rect(2,2,18,2,'#b28a55'); p.rect(2,2,2,18,'#b28a55'); p.fn(4,4,16,16,function(x,y,u,v){ return ph(u>>1,v>>1,77)>0.9?'#dfc28b':null; }); [[0,0],[21,0],[0,21],[21,21]].forEach(function(a){p.del(a[0],a[1]);}); }};
/* buttons. o: '' hover down | pri prih prid | on | off */
SPX.ui_btn={w:20,h:20,ox:0,oy:0,draw:function(p,f,o){ o=o||''; var K={'':[RP.wood,2],hover:[RP.wood,3],down:[RP.wood,2],pri:[RP.brass,3],prih:[RP.brass,4],prid:[RP.brass,3],on:[RP.brass,4],off:[['#2f2a35','#4b4349','#6b605d','#998e80','#b8ac94','#d6ccb2'],3]}[o], r=K[0], k=K[1], dn=o==='down'||o==='prid'||o==='on', top=dn?2:0, lip=dn?1:3, w=20,h=20;
  var face=o===''?'#7f452b':o==='hover'?'#95552f':o==='down'?'#6c3a28':r[k]; p.fn(0,top,w,h-top,function(x,y,u,v){ var H=h-top,c=Math.min(u,w-1-u)+Math.min(v,H-1-v); if(c<1)return null; if(u===0||v===0||u===w-1||v===H-1||c===1)return INK; if(v>=H-1-lip)return v===H-1-lip?r[Math.max(0,k-1)]:r[Math.max(0,k-2)];
    if(dn){ return v===1||u===1?uiSh(r,k-2):face; } if(v===1)return uiSh(r,k+2); if(u===1)return uiSh(r,k+1); if(u===w-2)return uiSh(r,k-1); return face; }); 
  if(!dn){ p.set(2,2,uiSh(r,k+2)); p.set(w-3,2,uiSh(r,k+1)); } }};
SPX.ui_tab={w:20,h:20,ox:0,oy:0,draw:function(p,f,o){ var on=o==='on'; p.fn(0,on?0:3,20,on?20:17,function(x,y,u,v){ var c=Math.min(u,19-u)+v; if(c<2)return null; if(u===0||u===19||v===0||c===2)return INK; if(!on&&y===19)return INK; if(v===1||c===3)return on?UIP[5]:RP.wood[4]; if(u===1)return on?UIP[5]:RP.wood[3]; if(u===18)return on?UIP[2]:RP.wood[1]; return on?'#f8ebc8':'#7f452b'; }); }};
/* dark hanging board for hints over the world */
SPX.ui_tip={w:32,h:24,ox:0,oy:0,draw:function(p){ p.fn(0,0,32,24,function(x,y){ var c=Math.min(x,31-x)+Math.min(y,23-y); if(c<2)return null; if(x===0||y===0||x===31||y===23||c===2)return INK; if(y===1)return RP.wood[4]; if(x===1)return RP.wood[3]; if(y===22||x===30)return RP.wood[0]; if(y===21)return RP.wood[1]; return '#57302a'; });
  [[4,4],[27,4],[4,19],[27,19]].forEach(function(a){ p.set(a[0],a[1],RP.brass[5]); p.set(a[0]+1,a[1],RP.brass[3]); p.set(a[0],a[1]+1,RP.brass[3]); p.set(a[0]+1,a[1]+1,RP.brass[0]); }); }};
SPX.ui_in={w:16,h:16,ox:0,oy:0,draw:function(p,f,o){ var a=o==='f'; p.rect(0,0,16,16,a?'#8a4a1c':RP.wood[1]); p.rect(1,1,14,14,'#fff9e6'); p.rect(1,1,14,1,UIP[1]); p.rect(1,1,1,14,UIP[2]); if(a){ p.rect(1,14,14,1,RP.brass[3]); p.rect(14,1,1,14,RP.brass[3]); } [[0,0],[15,0],[0,15],[15,15]].forEach(function(q){p.del(q[0],q[1]);}); }};
SPX.ui_pill={w:44,h:32,ox:0,oy:0,draw:function(p,f,o){ var dn=o==='down'; p.fn(0,dn?2:0,44,dn?30:32,function(x,y,u,v){ var H=dn?30:32,R=15,cx=u<R?R:u>43-R?43-R:u,cy=v<R?R:v>H-1-R?H-1-R:v,q=Math.sqrt((u-cx)*(u-cx)+(v-cy)*(v-cy)); if(q>15.3)return null; if(q>14.3)return INK; if(v>H-5&&!dn)return RP.brass[0]; if(q>13.2)return v<H/2?RP.brass[5]:RP.brass[2]; if(q>12.1)return RP.brass[3]; if(q>11.2)return INK; return dn?'#6c3a28':v<8?'#95552f':'#7f452b'; }); }};
SPX.ui_round={w:44,h:44,ox:0,oy:0,draw:function(p,f,o){ var dn=o==='down'; p.ell(21.5,22.5,21.4,21.4,INK); p.ell(21.5,dn?22.5:21.5,20.4,dn?20.4:19.6,function(x,y,u,v){ var q=Math.sqrt(u*u+v*v); if(q>0.93)return v<0?RP.brass[5]:RP.brass[1]; if(q>0.84)return u+v<0?RP.brass[4]:RP.brass[3]; if(q>0.79)return INK; return dn?'#6c3a28':v<-0.35?'#95552f':'#7f452b'; }); }};
SPX.ui_mini={w:22,h:22,ox:0,oy:0,draw:function(p,f,o){ var r=o==='ok'?RP.leaf:o==='no'?RP.red:RP.gold,k=o==='ok'?3:o==='no'?3:3; p.ell(10.5,10.5,10.6,10.6,INK); p.ell(10.5,10,9.4,9,function(x,y,u,v){ var q=u*u+v*v; return v>0.62?r[k-2]:v<-0.6||(q>0.8&&u+v<-0.4)?r[k+2]:r[k]; });
  var A={ok:['.......##','......##.','#....##..','##..##...','.####....','..##.....'],no:['##...##','.##.##.','..###..','..###..','.##.##.','##...##'],rot:['..####..#','.##..####','##....###','##...####','##.......','.##...##.','..#####..']}[o]; p.art(Math.round(10.5-A[0].length/2),Math.round(10.5-A.length/2),A,{'#':o==='rot'?INK:'#fffbe8'}); }};
SPX.ui_joy={w:55,h:55,ox:0,oy:0,draw:function(p){ p.ell(27,27,26.4,26.4,function(x,y,u,v){ var q=Math.sqrt(u*u+v*v); return q>0.96?INK:q>0.89?(u+v<0?RP.brass[4]:RP.brass[2]):q>0.85?INK:'#2a182466'; }); [[27,6,0,-1],[27,48,0,1],[6,27,-1,0],[48,27,1,0]].forEach(function(a){ for(var k=0;k<3;k++){ for(var i=-k;i<=k;i++)p.set(a[2]?a[0]-a[2]*k:a[0]+i,a[2]?a[1]+i:a[1]-a[3]*k,'#fff0c8'); } }); }};
SPX.ui_knob={w:22,h:22,ox:0,oy:0,draw:function(p){ p.ell(10.5,10.5,10.6,10.6,INK); p.ell(10.5,10,9.4,9,function(x,y,u,v){ var q=(u+0.35)*(u+0.35)+(v+0.4)*(v+0.4); return q<0.08?RP.wood[5]:v>0.6?RP.wood[1]:q<0.5?RP.wood[4]:RP.wood[3]; }); }};
/* tiles */
SPX.ui_parch={w:64,h:64,ox:0,oy:0,draw:function(p){ p.fn(0,0,64,64,function(x,y){ var a=ph(x>>2,y>>1,91),b=ph(x>>3,y>>2,92); return a>0.985?'#ead6a7':b>0.96?'#f4e3b9':a<0.012?'#ecd9ac':UIP[4]; }); }};
SPX.ui_plank={w:96,h:26,ox:0,oy:0,draw:function(p){ var r=['#3d1f22','#4a2725','#5c3129','#6b3a2c','#7f4a33','#96603c']; p.fn(0,0,96,26,function(x,y){ var b=y<13?0:1,k=y%13,g=ph(x>>2,y,14+b); if(k===12)return r[0]; if((x+b*41)%96===20)return r[0]; if(k===0)return r[4]; if((x===24+b*44||x===112-96+b*44)&&k===6)return RP.brass[3]; return g<0.2?r[1]:g>0.88?r[3]:r[2]; }); }};
SPX.ui_leather={w:64,h:64,ox:0,oy:0,draw:function(p){ var r=['#3a1720','#54212a','#6b2b30','#7e3835','#96483c','#b8653f']; p.fn(0,0,64,64,function(x,y){ var d=Math.min(x,y,63-x,63-y),c=Math.min(x,63-x)+Math.min(y,63-y),t=y===d||x===d; if(c<2)return null; if(d===0||c===2)return INK; if(d===1)return t?r[5]:r[1]; if(d===4)return RP.brass[3]; if(d===5)return r[1]; var g=ph(x>>1,y>>1,55); return g<0.12?r[1]:g>0.9?r[3]:r[2]; });
  [[0,0,0],[52,0,1],[52,52,2],[0,52,3]].forEach(function(a){ uiCorner(p,a[0],a[1],12,a[2],9); }); }};
SPX.ui_rule={w:32,h:5,ox:0,oy:0,draw:function(p){ p.rect(0,2,32,1,UIP[1]); p.rect(0,3,32,1,UIP[5]); }};
SPX.ui_orn={w:27,h:7,ox:0,oy:0,draw:function(p){ var c=RP.wood[2],g=RP.brass[3]; p.art(0,0,['.............g.............','............ggg............','.cc....c...ggggg...c....cc.','cccccccccc.ggGgg.cccccccccc','.cc....c...ggggg...c....cc.','............ggg............','.............g.............'],{c:c,g:g,G:RP.brass[5]}); }};
/* small icons, 12 x 12 (2 css px per pixel) */
var UIIC={
 coin:['...DDDDDD...','..DHHLLLLD..','.DHLLDDLLMD.','DHLLDLLDLLMD','DHLLDLLLLLMD','DLLDDDLLLLMD','DLLLDLLLLLMD','DLLLDLLLDLMD','DLLDDDDDLMMD','.DLLLLLLMMD.','..DMMMMMMD..','...DDDDDD...'],
 bolt:['......KKKK..','.....KYYYK..','....KYYYK...','...KYYYK....','..KYYYKKK...','.KYYYYYYK...','.KKKYYYK....','...KYYK.....','..KYYK......','..KYK.......','..KK........','............'],
 bag:['....KKKK....','...KbKKbK...','..KKKKKKKK..','.KwWWWWWWbK.','.KWbbbbbbdK.','KWbbbbbbbbdK','KWbdddddddbK','KWbdKYYKddbK','KbbdKYyKddbK','KbbbdKKdbbdK','.KddddddddK.','..KKKKKKKK..'],
 folk:['............','..KKK..KKK..','.KhhhKKrrrK.','.KhsskkssrK.','.KsssKKsssK.','..KsK..KsK..','.KKKKKKKKKK.','KgGGgKKuUUuK','KgggggKuuuuK','KgggggKuuuuK','KKKKKKKKKKKK','............'],
 star:['.....KK.....','.....KK.....','....KYYK....','....KYYK....','KKKKYyyYKKKK','KYYYYyyyyyyK','.KYYyyyyyyK.','..KYyyyyyK..','..KYyyyydK..','.KYyydKyydK.','.KydKKKKdyK.','.KKK....KKK.'],
 news:['............','KKKKKKKKKK..','KPPPPPPPPK..','KPttttttPKKK','KPPPPPPPPKpK','KPttPbbbPKpK','KPPPPbBbPKpK','KPttPbbbPKpK','KPPPPPPPPKpK','KPttttttPKpK','KPPPPPPPPPPK','.KKKKKKKKKK.'],
 tasks:['...KKKKKK...','.KKKyyyyKKK.','.KPKKKKKKPK.','.KPPPPPPPPK.','.KPgPttttPK.','.KPPPPPPPPK.','.KPgPttttPK.','.KPPPPPPPPK.','.KPrPttttPK.','.KPPPPPPPPK.','.KPPPPPPPpK.','.KKKKKKKKKK.'],
 menu:['....KKKK....','.KKKiIIiKKK.','.KIiiiiiiiK.','.KiiKKKKiiK.','KKiK....KiKK','KIiK....KiiK','KiiK....KijK','KKiK....KjKK','.KiiKKKKiiK.','.KiiiiiijjK.','.KKKijjjKKK.','....KKKK....'],
 full:['............','KKKKK..KKKKK','KPPPK..KPPPK','KPKKK..KKKPK','KPK......KPK','KKK......KKK','KKK......KKK','KPK......KPK','KPKKK..KKKPK','KPPPK..KPPPK','KKKKK..KKKKK','............'],
 x:['............','.KKK....KKK.','.KPPK..KPPK.','.KPPPKKPPPK.','..KPPPPPPK..','...KPPPPK...','...KPPPPK...','..KPPPPPPK..','.KPPPKKPPPK.','.KPPK..KPPK.','.KKK....KKK.','............'],
 disk:['KKKKKKKKKKK.','KuKPPPPKKuUK','KuKPPPPKKuuK','KuKPPPPPPuuK','KuuKKKKKKuuK','KuuuuuuuuuuK','KuPPPPPPPPuK','KuPttttttPuK','KuPPPPPPPPuK','KuPttttttPuK','KuPPPPPPPPuK','KKKKKKKKKKKK'],
 lock:['....KKKK....','...KiiiiK...','..KiKKKKiK..','..KiK..KiK..','..KiK..KiK..','.KKKKKKKKKK.','.KYYYYYYYyK.','.KYyyKKyyyK.','.KYyyKKyydK.','.KYyyyKyydK.','.KyyyyyyddK.','.KKKKKKKKKK.'],
 play:['............','..KKK.......','..KPPKK.....','..KPPPPKK...','..KPPPPPPKK.','..KPPPPPPPPK','..KPPPPPPPpK','..KPPPPPPKK.','..KPPPPKK...','..KPPKK.....','..KKK.......','............']
};
var UIICP={K:INK,D:RP.gold[1],H:RP.gold[5],L:RP.gold[4],M:RP.gold[2],Y:'#ffe978',y:RP.gold[3],d:RP.gold[2],w:'#f0cf9a',W:RP.wood[4],b:RP.wood[3],h:RP.wood[2],r:RP.red[3],k:INK,s:RP.skin[4],g:RP.leaf[3],G:RP.leaf[4],u:RP.cloth[2],U:RP.cloth[4],P:'#fff6dc',p:'#d9c79a',t:'#8a6a50',B:RP.water[3],i:RP.iron[4],I:RP.iron[5],j:RP.iron[3]};
var UIPB={d:RP.wood[2]};
SPX.ui_ic={w:12,h:12,ox:0,oy:0,draw:function(p,f,o){ var q=UIICP; if(o==='bag'){ q=Object.assign({},UIICP,{d:RP.wood[2]}); } if(o==='news')q=Object.assign({},UIICP,{b:RP.water[2]}); p.art(0,0,UIIC[o],q); if(o==='x'||o==='full'||o==='play')p.dark(0,8,12,4,0.1); }};
SPX.ui_medal={w:12,h:16,ox:0,oy:0,n:3,draw:function(p,f){ var r=[RP.gold,RP.iron,RP.wood][f]; p.art(0,0,['.KKKK.KKKKK.','.KrRKKKuUK..','..KrRKuUK...','..KKrRuKK...','...KKKKK....'],{K:INK,r:RP.red[2],R:RP.red[3],u:RP.cloth[2],U:RP.cloth[3]}); p.ell(5.5,10,5.4,5.4,INK); p.ell(5.5,10,4.4,4.4,function(x,y,u,v){ return u+v<-0.6?r[5]:u+v>0.7?r[2]:r[4]; }); p.rect(5,8,2,5,r[1]); if(f===1){ p.rect(4,8,1,5,r[1]); p.rect(7,8,1,5,r[1]); p.rect(5,8,2,5,r[4]); } if(f===2){ p.rect(3,8,1,5,r[1]); p.rect(5,8,1,5,r[1]); p.rect(6,8,1,5,r[4]); p.rect(7,8,1,5,r[1]); } }};
SPX.ui_dot={w:9,h:9,ox:0,oy:0,draw:function(p,f,o){ var r=o==='done'?RP.leaf:o==='cur'?RP.gold:RP.woodG; p.ell(4,4,4.3,4.3,INK); p.ell(4,4,3.3,3.3,function(x,y,u,v){ return o==='lock'?(u+v<0?'#c3ab80':UIP[3]):u+v<-0.5?r[5]:u+v>0.7?r[2]:r[o==='done'?3:4]; }); if(o==='done')p.art(2,2,['....#','...##','#.##.','###..','.#...'],{'#':'#fffbe8'}); if(o==='cur')p.rect(3,3,3,3,RP.red[2]); }};

/* ---- little sky over the clock: sun and moon travel along the arc of the day. k = 0..1 from 6:00 to 24:00, s = season ---- */
SPX.ui_sky={w:104,h:30,ox:0,oy:0,draw:function(p,f,o){ var a=(o||'0,0').split(','),k=+a[0],s=+a[1],W=104,H=30;   /* f unused */
  var C=k<0.1?['#7f8fd0','#c49ac0','#f3b9a0','#ffdf9c']:k<0.6?['#4f9ad8','#6fb6e4','#97d0ec','#c8ebf0']:k<0.72?['#5a6fb8','#b57aa8','#ee9070','#ffc873']:k<0.8?['#2f3470','#5a4488','#96598c','#d0787a']:['#141a44','#1f2a5c','#2c3b74','#3f5088'];
  p.fn(0,0,W,H,function(x,y){ var v=y/22*4,i=Math.min(3,Math.floor(v)),fr=v-i; if(fr>0.7&&i<3&&((x+y)&1))i++; return C[i]; });
  if(k>=0.72)for(var i=0;i<16;i++){ var X=(ph(i,1,3)*W)|0,Y=(ph(i,2,3)*15)|0; p.set(X,Y,i%4?'#9fb0dc':'#fff6d8'); }
  var sun=k<0.76, q=sun?k/0.76:(k-0.72)/0.42, cx=Math.round(8+q*88), cy=Math.round(21-Math.sin(Math.PI*Math.min(1,q))*14);
  if(sun){ p.ell(cx,cy,6,6,k>0.6||k<0.1?'#ffd98a66':'#fff3b866'); p.ell(cx,cy,4,4,function(x,y,u,v){ return u+v<-0.5?'#fffbd8':k>0.6||k<0.08?'#ff9d4a':'#ffd94f'; }); }
  else { p.ell(cx,cy,4,4,function(x,y,u,v){ var z=(x-cx-2)*(x-cx-2)+(y-cy+1)*(y-cy+1); return z<11?null:(u<-0.6?'#fffbe8':'#e6e2c4'); }); }
  if(k<0.8)[[14,6],[52,4],[82,9]].forEach(function(c,i){ if(Math.abs(c[0]+5-cx)<9)return; p.rect(c[0],c[1]+1,11,2,'#ffffffbb'); p.rect(c[0]+2,c[1],6,1,'#ffffffdd'); });
  var G=[RP.leaf,RP.leaf,RP.leafO,RP.stone][s], n=k>=0.76; var h1=function(x){ return 21+Math.round(2.2*Math.sin(x/11+1)); }, h2=function(x){ return 25+Math.round(1.7*Math.sin(x/8)); };
  for(var x=0;x<W;x++){ for(var y=h1(x);y<H;y++)p.set(x,y,y===h1(x)?G[s===3?5:4]:G[s===3?4:3]); }
  /* mill with a chimney, trees */
  p.rect(76,15,16,8,INK); p.rect(77,16,14,7,RP.brick[2]); p.rect(77,16,14,1,RP.brick[4]); for(i=0;i<4;i++)p.rect(79+i*3,18,2,2,n||k>0.66?'#ffd96a':RP.glass[3]); p.rect(88,8,4,9,INK); p.rect(89,9,2,8,RP.brick[3]); p.rect(75,14,18,2,INK); p.rect(76,14,16,1,RP.roofS[3]);
  [[90,5,3],[92,3,3],[95,1,4]].forEach(function(c){ p.rect(c[0],c[1],c[2],2,n?'#8a90b8aa':'#f4efe4cc'); });
  [[10,20],[17,21],[36,18],[62,19]].forEach(function(t,i){ var L=s===3?RP.leafD:G; p.rect(t[0]+2,t[1]+3,1,3,INK); p.ell(t[0]+2,t[1],2.6,3,function(x,y,u,v){ return u+v<-0.4?L[4]:u+v>0.5?L[1]:L[2]; }); });
  for(x=0;x<W;x++){ for(y=h2(x);y<H;y++)p.set(x,y,y===h2(x)?G[s===3?5:3]:(ph(x>>1,y,7)>0.86?G[s===3?3:3]:G[s===3?4:2])); }
  if(n)p.dark(0,14,W,16,0.42); else if(k>0.6)p.dark(0,17,W,13,0.16);
  p.rect(0,0,W,1,INK); p.rect(0,H-1,W,1,INK); p.rect(0,0,1,H,INK); p.rect(W-1,0,1,H,INK); }};

/* ---- shop-sign logo ---- */
var UIL={   /* letters 17 px high; each draws its mask into m at x,y and returns the width */
 stem:function(m,x,y,h){ m.rect(x+1,y,4,h,'#ffffff'); m.rect(x,y,6,2,'#ffffff'); m.rect(x,y+h-2,6,2,'#ffffff'); },
 bowl:function(m,x,y,w,h){ m.rect(x,y,w-3,h,'#ffffff'); m.rect(x,y+1,w-1,h-2,'#ffffff'); m.rect(x,y+3,w,h-6,'#ffffff'); m.del(x,y+2,w-5,h-4); m.del(x,y+3,w-4,h-6); },
 diag:function(m,x0,y0,x1,y1,w){ for(var j=y0;j<=y1;j++){ var x=Math.round(x0+(x1-x0)*(j-y0)/(y1-y0)); m.rect(x,j,w,1,'#ffffff'); } },
 'Ф':function(m,x,y){ m.rect(x+2,y+3,13,11,'#ffffff'); m.rect(x,y+5,17,7,'#ffffff'); m.rect(x+1,y+4,15,9,'#ffffff'); m.del(x+5,y+5,7,7); m.del(x+4,y+6,9,5); UIL.stem(m,x+5,y,17); m.rect(x+5,y,7,2,'#ffffff'); m.rect(x+5,y+15,7,2,'#ffffff'); m.rect(x+7,y,3,17,'#ffffff'); return 17; },
 'А':function(m,x,y){ UIL.diag(m,x+6,y,x+2,y+16,2); UIL.diag(m,x+6,y,x+10,y+16,4); m.rect(x+5,y,4,2,'#ffffff'); m.rect(x+4,y+10,7,2,'#ffffff'); m.rect(x,y+15,6,2,'#ffffff'); m.rect(x+9,y+15,7,2,'#ffffff'); return 16; },
 'Б':function(m,x,y){ UIL.stem(m,x,y,17); m.rect(x,y,13,2,'#ffffff'); m.rect(x+11,y,2,5,'#ffffff'); UIL.bowl(m,x+5,y+7,8,10); m.rect(x+4,y+7,4,2,'#ffffff'); m.rect(x+4,y+15,4,2,'#ffffff'); return 13; },
 'Р':function(m,x,y){ UIL.stem(m,x,y,17); UIL.bowl(m,x+5,y,8,10); m.rect(x+4,y,4,2,'#ffffff'); m.rect(x+4,y+8,4,2,'#ffffff'); return 13; },
 'R':function(m,x,y){ UIL['Р'](m,x,y); UIL.diag(m,x+6,y+9,x+10,y+16,4); m.rect(x+9,y+15,7,2,'#ffffff'); return 16; },
 'И':function(m,x,y){ UIL.stem(m,x,y,17); UIL.stem(m,x+10,y,17); UIL.diag(m,x+4,y+13,x+9,y+13,1); for(var i=0;i<6;i++)m.rect(x+5+i,y+11-i*2,2,4,'#ffffff'); return 16; },
 'N':function(m,x,y){ UIL.stem(m,x,y,17); UIL.stem(m,x+10,y,17); for(var i=0;i<6;i++)m.rect(x+5+i,y+2+i*2,2,4,'#ffffff'); return 16; },
 'К':function(m,x,y){ UIL.stem(m,x,y,17); UIL.diag(m,x+11,y,x+5,y+9,3); UIL.diag(m,x+6,y+7,x+10,y+16,4); m.rect(x+9,y,6,2,'#ffffff'); m.rect(x+9,y+15,7,2,'#ffffff'); return 16; },
 'Н':function(m,x,y){ UIL.stem(m,x,y,17); UIL.stem(m,x+9,y,17); m.rect(x+4,y+7,7,3,'#ffffff'); return 15; },
 'Т':function(m,x,y){ UIL.stem(m,x+4,y,17); m.rect(x,y,14,2,'#ffffff'); m.rect(x,y,2,5,'#ffffff'); m.rect(x+12,y,2,5,'#ffffff'); return 14; },
 'M':function(m,x,y){ UIL.stem(m,x,y,17); UIL.stem(m,x+13,y,17); for(var i=0;i<5;i++){ m.rect(x+5+i,y+1+i*2,2,4,'#ffffff'); m.rect(x+13-i,y+1+i*2,2,4,'#ffffff'); } return 19; },
 'I':function(m,x,y){ UIL.stem(m,x,y,17); return 6; },
 'L':function(m,x,y){ UIL.stem(m,x,y,17); m.rect(x,y+15,12,2,'#ffffff'); m.rect(x+10,y+12,2,5,'#ffffff'); return 12; },
 'O':function(m,x,y){ m.rect(x+3,y,8,17,'#ffffff'); m.rect(x+1,y+2,12,13,'#ffffff'); m.rect(x,y+4,14,9,'#ffffff'); m.del(x+5,y+2,4,13); m.del(x+4,y+4,6,9); return 14; },
 'W':function(m,x,y){ for(var i=0;i<17;i++){ var k=Math.round(i*4/16); m.rect(x+1+k,y+i,4,1,'#ffffff'); m.rect(x+19-k,y+i,2,1,'#ffffff'); if(i>3){ m.rect(x+11-Math.round((i-3)*4/13)+(0),y+i,2,1,'#ffffff'); m.rect(x+10+Math.round((i-3)*4/13),y+i,4,1,'#ffffff'); } } m.rect(x,y,7,2,'#ffffff'); m.rect(x+16,y,7,2,'#ffffff'); return 23; },
 'E':function(m,x,y){ UIL.stem(m,x,y,17); m.rect(x,y,12,2,'#ffffff'); m.rect(x+10,y,2,5,'#ffffff'); m.rect(x,y+15,12,2,'#ffffff'); m.rect(x+10,y+12,2,5,'#ffffff'); m.rect(x+4,y+7,5,2,'#ffffff'); m.rect(x+8,y+5,2,6,'#ffffff'); return 12; },
 ' ':function(){ return 6; },
 '1':function(m,x,y){ m.rect(x+3,y,4,17,'#ffffff'); m.rect(x+1,y+2,3,2,'#ffffff'); m.rect(x+2,y+1,3,2,'#ffffff'); m.rect(x,y+15,10,2,'#ffffff'); return 10; },
 '8':function(m,x,y){ m.rect(x+2,y,7,17,'#ffffff'); m.rect(x+1,y+1,9,6,'#ffffff'); m.rect(x+1,y+9,9,7,'#ffffff'); m.rect(x,y+10,11,5,'#ffffff'); m.del(x+4,y+2,3,5); m.del(x+4,y+10,3,5); return 11; },
 '0':function(m,x,y){ m.rect(x+3,y,6,17,'#ffffff'); m.rect(x+1,y+2,10,13,'#ffffff'); m.rect(x,y+4,12,9,'#ffffff'); m.del(x+4,y+2,4,13); return 12; }
};
function uiWord(m,s,x,y){ for(var i=0;i<s.length;i++)x+=UIL[s[i]](m,x,y)+(s[i]===' '?0:1); return x-1; }
/* turn a white mask into raised brass letters */
function uiBrassText(p,m,r){ var x,y,W=m.w,H=m.h; for(y=0;y<H;y++)for(x=0;x<W;x++)if(m.has(x,y)){ for(var a=-1;a<2;a++)for(var b=-1;b<3;b++)p.set(x+a,y+b,INK); }
  for(y=0;y<H;y++)for(x=0;x<W;x++)if(m.has(x,y)){ var U=!m.has(x,y-1),L=!m.has(x-1,y),D=!m.has(x,y+1),Rr=!m.has(x+1,y); p.set(x,y,D?r[1]:U?r[5]:L?r[4]:Rr?r[2]:((x-y+400)%23<4?r[5]:r[(m.oy0!=null&&y>m.oy0+9)?3:4])); } }
function uiBoard(p,x,y,w,h,r,seed){ p.rect(x+1,y,w-2,h,INK); p.rect(x,y+1,w,h-2,INK); p.rect(x+2,y+1,w-4,h-2,r[3]); p.rect(x+1,y+2,w-2,h-4,r[3]);
  p.rect(x+1,y+2,w-2,1,r[5]); p.rect(x+1,y+2,1,h-4,r[4]); p.rect(x+w-2,y+2,1,h-4,r[1]); p.rect(x+1,y+h-3,w-2,2,r[1]); p.rect(x+3,y+4,w-6,h-8,INK); var bh=Math.floor((h-10)/Math.max(1,Math.round((h-10)/9))),d=['#2f1a22','#432328','#54302b','#623930','#74452f','#8a5838'];
  p.fn(x+4,y+5,w-8,h-10,function(i,j,u,v){ var b=Math.floor(v/bh),k=v%bh,g=ph(i>>2,j,seed+b); if(k===bh-1&&v<h-11)return d[0]; if(k===0)return d[4]; if((u+Math.floor(ph(b,seed,5)*70))%71===0)return d[0]; return g<0.2?d[1]:g>0.88?d[3]:d[2]; }); }
function uiChain(p,x,y0,y1){ for(var y=y0;y<y1;y++){ var k=(y-y0)%6; if(k<4){ p.set(x-1,y,k===0||k===3?null:RP.iron[4]); p.set(x+1,y,k===0||k===3?null:RP.iron[2]); if(k===0||k===3)p.set(x,y,RP.iron[3]); } else { p.set(x,y,RP.iron[1]); } } for(y=y0;y<y1;y++)for(var i=-2;i<3;i+=4)p.set(x+i,y,'#2a182488'); }
function uiGear(p,cx,cy,r,rm){ for(var a=0;a<8;a++){ var t=a*Math.PI/4,X=Math.round(cx+Math.cos(t)*(r+1)),Y=Math.round(cy+Math.sin(t)*(r+1)); p.rect(X-2,Y-2,5,5,INK); } p.ell(cx,cy,r+1,r+1,INK); for(a=0;a<8;a++){ t=a*Math.PI/4; X=Math.round(cx+Math.cos(t)*(r+1)); Y=Math.round(cy+Math.sin(t)*(r+1)); p.rect(X-1,Y-1,3,3,rm[X+Y<cx+cy?4:2]); } p.ell(cx,cy,r,r,function(x,y,u,v){ return u+v<-0.7?rm[5]:u+v>0.8?rm[2]:rm[3]; }); p.ell(cx,cy,r*0.45,r*0.45,INK); p.ell(cx,cy,r*0.25,r*0.25,rm[4]); }
SPX.ui_logo={w:188,h:78,ox:0,oy:0,opts:['ru','en'],draw:function(p,f,o){ var s=o==='en'?'MILL OWNER':'ФАБРИКАНТ', B=RP.brass;
  var m=new Px(188,78); m.oy0=18; var w=uiWord(new Px(300,40),s,0,0), x0=Math.round((188-w)/2); uiWord(m,s,x0,18);
  [34,153].forEach(function(x){ uiChain(p,x,0,11); }); [68,119].forEach(function(x){ uiChain(p,x,43,51); });
  uiBoard(p,2,9,184,36,RP.wood,4); p.fn(6,14,176,26,function(x,y,u,v){ return u<1||v<1||u>174||v>24?B[1]:null; });
  uiCorner(p,2,9,14,0,9); uiCorner(p,172,9,14,1,9); uiCorner(p,172,31,14,2,9); uiCorner(p,2,31,14,3,9);
  uiBrassText(p,m,B);
  uiBoard(p,54,49,80,28,RP.wood,9); var m2=new Px(188,78); m2.oy0=54; w=uiWord(new Px(300,40),'1800',0,0); uiWord(m2,'1800',Math.round((188-w)/2),54); uiBrassText(p,m2,['#4a1328','#7d1f32','#c23c38','#e05a48','#f0845e','#ffd0a0']);
  uiGear(p,54,63,8,B);
  /* bobbin of thread on the right end */
  p.rect(127,52,16,22,INK); p.rect(128,53,14,3,RP.wood[4]); p.rect(128,53,14,1,RP.wood[5]); p.rect(128,70,14,3,RP.wood[3]); p.rect(128,72,14,1,RP.wood[1]); p.fn(129,57,12,12,function(x,y,u,v){ return v%3===2?RP.yarn[1]:u<3?RP.yarn[4]:u>9?RP.yarn[2]:RP.yarn[3]; }); p.line(141,60,147,66,RP.yarn[4]); p.line(147,66,145,72,RP.yarn[3]); }};

/* ---- the map of Britain, 130 x 140 pixels (4 svg units each) ---- */
var UIMC={vil:[69,72],man:[74,82],liv:[60,81],lon:[88,105],gla:[53,47]}, UIMAPC={};
function uiPolys(){ return MAPP.map(function(d){ var n=(d.match(/-?\d+(\.\d+)?/g)||[]).map(Number),a=[]; for(var i=0;i<n.length;i+=2)a.push([n[i]/4,n[i+1]/4]); return a; }); }
function uiMapPx(key){ var W=130,H=140,p=new Px(W,H),land=new Uint8Array(W*H),P0=uiPolys(),x,y;
  P0.forEach(function(q,n){ for(var y=0;y<H;y++)for(var x=0;x<W;x++){ var c=false,X=x+0.5,Y=y+0.5; for(var i=0,j=q.length-1;i<q.length;j=i++)if((q[i][1]>Y)!==(q[j][1]>Y)&&X<(q[j][0]-q[i][0])*(Y-q[i][1])/(q[j][1]-q[i][1])+q[i][0])c=!c; if(c)land[y*W+x]=n===0?2:1; } });
  var L=function(x,y){ return x>=0&&y>=0&&x<W&&y<H?land[y*W+x]:0; };
  var near=function(x,y,r){ for(var j=-r;j<=r;j++)for(var i=-r;i<=r;i++)if(i*i+j*j<=r*r+1&&L(x+i,y+j))return true; return false; };
  var w=RP.water;
  for(y=0;y<H;y++)for(x=0;x<W;x++){ var l=L(x,y); if(l){ var g=l===2?RP.grass:RP.grass, k=3, a=ph(x>>2,y>>1,31); if(a<0.14)k=2; else if(a>0.9)k=4; if(!L(x,y-1)||!L(x-1,y))k=5; else if(!L(x,y+1)||!L(x+1,y))k=1; p.set(x,y,l===2?['#4a6a48','#6a8a52','#8aa662','#9cb56c','#b0c57c','#d0dc9a'][k]:g[k]); }
    else { if(L(x,y-1)){ p.set(x,y,'#8a5f3a'); continue; } if(L(x,y-2)&&!L(x,y-1)){ p.set(x,y,INK); continue; } p.set(x,y,near(x,y,1)?w[5]:near(x,y,3)?w[4]:w[3]); if(!near(x,y,4)){ var q=ph(Math.floor((x+(y>>2)*5)/9),y>>2,8); if(y%4===1&&q>0.72&&(x+(y>>2)*5)%9<5)p.set(x,y,w[4]); if(y%4===2&&q>0.9&&(x+(y>>2)*5)%9<3)p.set(x,y,w[2]); } } }
  function hill(x,y,s){ for(var j=0;j<=s;j++)for(var i=-j;i<=j;i++)p.set(x+i,y-s+j,j===0||(j===1&&s>3)?(s>3?'#fffdf4':RP.stoneW[5]):i<0?RP.stoneW[3]:i===0?RP.stoneW[4]:RP.stoneW[1]); for(j=0;j<=s;j++){ p.set(x-j-1,y-s+j,INK); p.set(x+j+1,y-s+j,INK); } p.set(x,y-s-1,INK); }
  [[52,22,4],[58,26,5],[46,31,4],[54,34,3],[63,33,4],[60,57,3],[65,62,3],[66,67,2],[56,91,3],[59,97,3],[54,100,2],[16,85,2],[24,91,3]].forEach(function(h){ hill(h[0],h[1],h[2]); });
  function tree(x,y,d){ var r=d?RP.leafD:RP.leaf; p.rect(x-1,y-3,3,3,r[2]); p.rect(x-1,y-3,2,1,r[4]); p.set(x+1,y-1,r[1]); p.set(x,y-4,r[3]); p.set(x,y,RP.bark[0]); }
  [[66,29,1],[69,31,1],[48,38,1],[70,47,1],[63,49,0],[84,68,0],[80,88,0],[84,91,0],[77,95,0],[94,92,0],[98,96,0],[75,107,0],[70,111,0],[66,117,0],[82,111,0],[95,110,0],[56,119,0],[25,75,0],[29,79,0],[20,97,0],[31,88,0],[10,95,0]].forEach(function(t){ if(L(t[0],t[1]))tree(t[0],t[1],t[2]); });
  function ship(x,y,fl){ p.art(x,y,['....k......','...wk......','..wwkww....','.wwwkwww...','.wwwkwwww..','....k......','bbbbbbbbbb.','.bBBBBBBb..','..bbbbbb...'],{k:INK,w:'#fff6dc',b:INK,B:RP.wood[3]},fl); p.rect(x+1,y+9,8,1,w[5]); }
  ship(108,60); ship(27,120,true); ship(8,24); ship(112,124,true);
  /* compass */
  var cx=113,cy=18; p.ell(cx,cy,10,10,INK); p.ell(cx,cy,9,9,'#f1deb1'); p.ring(cx,cy,8,'#b98a52'); for(var k=0;k<8;k++){ var ww=k<7?(k<3?0:k<5?1:1):1; p.rect(cx-(k>4?1:0),cy-7+k,k>4?3:1,1,RP.red[2]); p.rect(cx-(k>4?1:0),cy+7-k,k>4?3:1,1,INK); p.rect(cx-7+k,cy-(k>4?1:0),1,k>4?3:1,INK); p.rect(cx+7-k,cy-(k>4?1:0),1,k>4?3:1,INK); } p.set(cx,cy,RP.gold[4]);
  /* roads and canals to the cities where there is an agent */
  key.split(';').forEach(function(s){ var a=s.split(':'),c=a[0],st=a[1]; if(c!=='vil'&&(st==='g'||st==='b')){ var A=UIMC.vil,B=UIMC[c],n=Math.max(Math.abs(A[0]-B[0]),Math.abs(A[1]-B[1])),can=MKC[c].route[0]==='канал'; for(var i=2;i<n;i++){ var X=Math.round(A[0]+(B[0]-A[0])*i/n),Y=Math.round(A[1]+(B[1]-A[1])*i/n); if(can)p.set(X,Y,w[1]),p.set(X+1,Y,w[4]); else if(i%4<3)p.set(X,Y,RP.wood[0]),p.set(X,Y-1,'#f7dda0'); } } });
  p.rect(0,0,W,1,INK); p.rect(0,H-1,W,1,INK); p.rect(0,0,1,H,INK); p.rect(W-1,0,1,H,INK); return p; }
SPX.ui_town={w:15,h:15,ox:0,oy:0,draw:function(p,f,o){ var a=(o||'vil.o').split('.'),c=a[0],st=a[1],off=st==='l',r=off?RP.roofS:c==='vil'?RP.roofR:c==='lon'?RP.roofB:RP.brick,wl=off?RP.stone:RP.plast;
  function hs(x,y,w,h){ p.rect(x,y,w,h,INK); p.rect(x+1,y+3,w-2,h-4,wl[4]); p.rect(x+w-2,y+3,1,h-4,wl[2]); p.rect(x+1,y+1,w-2,2,r[3]); p.rect(x+1,y+1,w-2,1,r[4]); p.set(x+2,y+h-3,off?RP.stone[1]:RP.glow[3]); }
  if(c==='lon'){ hs(1,8,7,6); hs(8,7,6,7); p.rect(5,2,4,8,INK); p.rect(6,3,2,7,wl[4]); p.rect(6,3,2,2,r[4]); p.set(6,6,INK); } else if(c==='vil'){ hs(3,7,8,7); p.rect(9,3,3,6,INK); p.rect(10,4,1,5,RP.brick[3]); p.rect(9,1,2,1,'#ffffff'); } else { hs(1,7,7,7); hs(7,8,7,6); p.rect(3,3,3,5,INK); p.rect(4,4,1,4,off?RP.stone[3]:RP.brick[4]); }
  if(st==='g'||st==='b'){ p.rect(11,1,1,8,INK); p.rect(12,1,3,3,st==='b'?RP.gold[4]:RP.leaf[4]); p.rect(12,3,3,1,st==='b'?RP.gold[2]:RP.leaf[2]); } if(off){ p.rect(10,1,5,6,INK); p.rect(11,4,3,2,RP.gold[3]); p.rect(12,2,1,2,RP.iron[4]); } }};
SPX.ui_ptr={w:9,h:8,ox:0,oy:0,draw:function(p){ p.art(0,0,['..KKKKK..','..KYYyK..','..KYYyK..','KKKYYyKKK','KYYYyyydK','.KYyyydK.','..KYydK..','...KKK...'],{K:INK,Y:'#fff3a6',y:RP.gold[4],d:RP.gold[2]}); }};
/* =====================================================================================================
   GAME LAYOUT: clock medallion, purse, energy flask, slot bar, book, shop, talk. New sprites are 1x,
   the stylesheet scales them by --p (3 on big screens, 2 on small ones).
   ===================================================================================================== */
var UW=['#4a2028','#6d3329','#8f4a2e','#b56a3a','#d8964f','#f2c57c'];   /* warm frame wood; its darkest step is the coloured contour */
var UQ=['#7a4a2c','#a8703c','#cf9a58','#e6be7e','#f3d9a2','#fff0c8'];   /* light inner wood / honey */
/* depth inside a rounded rectangle: 0 = contour, 1.. = inside, <0 = outside */
function uiD(x,y,w,h,R){ var cx=x<R?R-0.5:x>w-1-R?w-R-0.5:x, cy=y<R?R-0.5:y>h-1-R?h-R-0.5:y; if(cx===x||cy===y)return Math.min(x,y,w-1-x,h-1-y); var q=Math.sqrt((x-cx)*(x-cx)+(y-cy)*(y-cy)); return Math.floor(R-q+0.12); }
function uiLit(x,y,w,h){ return (x/w+y/h)<1; }
/* carved frame: th rows of wood round a w x h picture, R = outer radius. in_ = fill of the middle or null */
function uiCarve(p,w,h,th,R,in_,seed){ p.fn(0,0,w,h,function(x,y){ var d=uiD(x,y,w,h,R); if(d<0)return null; if(d>=th)return in_; var L=uiLit(x,y,w,h), hor=Math.min(y,h-1-y)<Math.min(x,w-1-x), u=hor?x:y;
    if(d===0)return UW[0]; if(d===th-1)return UW[0]; if(d===1)return L?UW[5]:UW[3]; if(d===th-2)return L?UW[1]:UW[4]; if(d===2)return L?UW[4]:UW[2];
    var g=ph(u>>2,d,seed+(hor?1:2)+(L?0:4)); return UW[(L?3:2)+(g<0.16?-1:g>0.88?1:0)]; }); }
function uiStud(p,x,y){ p.rect(x,y,3,3,RP.brass[0]); p.rect(x,y,2,2,RP.brass[4]); p.set(x,y,RP.brass[5]); p.set(x+1,y+1,RP.brass[3]); p.set(x+2,y+2,UW[0]); }
/* leaf-shaped brass mount for a corner */
function uiMount(p,w,h){ var A=['.KKKKKK..','KHHHHHLK.','KHLLLLMLK','KHLHLMDK.','KHLLMDK..','KHLMDK...','KLMDK....','.KLK.....','..K......'],q={K:RP.brass[0],H:RP.brass[5],L:RP.brass[4],M:RP.brass[3],D:RP.brass[2]};
  for(var j=0;j<9;j++)for(var i=0;i<9;i++){ var c=q[A[j][i]]; if(!c)continue; p.set(i,j,c); p.set(w-1-i,j,c===RP.brass[5]?RP.brass[4]:c); p.set(i,h-1-j,c===RP.brass[5]?RP.brass[4]:c); p.set(w-1-i,h-1-j,c===RP.brass[5]?RP.brass[3]:c===RP.brass[4]?RP.brass[3]:c); } }
SPX.v_win={w:56,h:56,ox:0,oy:0,draw:function(p){ uiCarve(p,56,56,8,6,null,3); uiMount(p,56,56); }};
SPX.v_tray={w:40,h:32,ox:0,oy:0,draw:function(p){ uiCarve(p,40,32,4,5,'#6d3329',5); p.fn(4,4,32,24,function(x,y,u,v){ return v===0?UW[0]:v<3?'#5a2829':v===23?'#8f4a2e':null; }); }};
SPX.v_slot={w:20,h:20,ox:0,oy:0,draw:function(p,f,o){ o=o||''; var on=o==='on',hv=o==='hover',off=o==='off',F=off?['#8a7468','#a89484','#b8a695','#c8b8a4']:on?['#c8862c','#f2cb59','#fbe694','#fff8cc']:hv?['#a8703c','#f0cf92','#fae6b6','#fff6d8']:['#99623a','#dcb070','#ecca8e','#f8e2b0'];
  p.fn(0,0,20,20,function(x,y){ var d=uiD(x,y,20,20,4),L=uiLit(x,y,20,20); if(d<0)return null; if(d===0)return on?'#7a3a1c':UW[0]; if(d===1)return on?(L?'#fff8cc':'#f2a63a'):L?F[0]:F[3]; if(d===2&&!on)return L?F[1]:F[2]; return y>11?F[1]:F[2]; }); }};
/* buttons: chunky, rounded, coloured contour, no straight border */
SPX.v_btn={w:18,h:18,ox:0,oy:0,draw:function(p,f,o){ o=o||''; var K={'':['#6a2f28','#a85a34','#c4743e','#e6a05a','#ffd596'],hover:['#6a2f28','#bb6a3a','#d88848','#f4b468','#ffe6b0'],down:['#5c2826','#8f4a2e','#a85a34','#a85a34','#8f4a2e'],pri:['#2c5a34','#4b8f3c','#68ac42','#92cc58','#d4f08c'],prih:['#2c5a34','#58a040','#7cc04c','#a8dc68','#ecfcae'],prid:['#26502f','#3d7a36','#4b8f3c','#4b8f3c','#3d7a36'],on:['#8a4a1c','#e6b035','#f8d65a','#f8d65a','#e6b035'],off:['#6b5a58','#9c8c80','#b0a090','#bcae9c','#cfc2ae']}[o], dn=o==='down'||o==='prid'||o==='on',t=dn?2:0,H=18-t;
  p.fn(0,t,18,H,function(x,y,u,v){ var d=uiD(u,v,18,H,5); if(d<0)return null; if(d===0)return K[0]; if(!dn&&v>=H-4){ return v===H-4?K[1]:ptSafe(K[0],K[1]); } var e=uiD(u,v,18,dn?H:H-3,5); if(e<=1&&v<9)return K[4]; if(v<H*0.42)return K[3]; return K[2]; }); }};
function ptSafe(a,b){ var p=pc(a),q=pc(b); return '#'+((1<<24)|(((p[0]+q[0])>>1)<<16)|(((p[1]+q[1])>>1)<<8)|((p[2]+q[2])>>1)).toString(16).slice(1); }
/* parchment label with a coloured contour; o=tail: a small pointer is drawn separately */
SPX.v_tip={w:20,h:18,ox:0,oy:0,draw:function(p){ p.fn(0,0,20,18,function(x,y){ var d=uiD(x,y,20,18,4); if(d<0)return null; if(d===0)return '#7a3f2a'; if(d===1)return uiLit(x,y,20,18)?'#fffbe6':'#e2c184'; return '#faeac0'; }); }};
SPX.v_tail={w:9,h:5,ox:0,oy:0,draw:function(p){ p.art(0,0,['kfffffffk','.kfffffk.','..kfffk..','...kfk...','....k....'],{k:'#7a3f2a',f:'#f0d9a2'}); }};
SPX.v_name={w:40,h:20,ox:0,oy:0,draw:function(p){ p.fn(0,0,40,20,function(x,y){ var d=uiD(x,y,40,20,5); if(d<0)return null; if(d===0)return UW[0]; if(d===1)return y<10?UW[5]:UW[2]; if(d===2)return y<10?UW[4]:UW[1]; var g=ph(x>>2,y,61); return UW[g<0.18?1:g>0.88?3:2]; }); uiStud(p,3,8); uiStud(p,34,8); }};
SPX.v_toast={w:24,h:20,ox:0,oy:0,draw:function(p){ p.fn(0,0,24,20,function(x,y){ var d=uiD(x,y,24,20,4); if(d<0)return null; if(d===0)return UW[0]; if(d===1)return y<10?UW[5]:UW[3]; if(d===2)return UW[1]; return y>14?'#f0d9a2':'#fbebc2'; }); }};
/* pages of the book */
SPX.v_cover={w:48,h:48,ox:0,oy:0,draw:function(p){ var r=['#481c34','#702a3e','#8f3a46','#b4504e','#d8765e','#f4aa7e']; p.fn(0,0,48,48,function(x,y){ var d=uiD(x,y,48,48,6),L=uiLit(x,y,48,48); if(d<0)return null; if(d===0)return r[0]; if(d===1)return L?r[4]:r[1]; if(d===5)return RP.brass[L?4:3]; if(d===6)return r[1]; if(d===8)return r[0]; if(d>8)return null; var g=ph(x>>1,y>>1,9); return r[g<0.14?1:g>0.9?3:2]; }); uiMount(p,48,48); }};
SPX.v_spine={w:16,h:4,ox:0,oy:0,draw:function(p){ var c=['#f3dfae','#efd8a2','#e9ce92','#dfbf7e','#cfa966','#b98d50','#96683c','#6d4530','#96683c','#c39a5c','#dcbb7a','#e9ce92','#f0daa4','#f5e4b6','#f8e9c0','#f5e4b6']; p.fn(0,0,16,4,function(x){ return c[x]; }); }};
/* recessed field for the book pages and shop lists */
SPX.v_row={w:20,h:20,ox:0,oy:0,draw:function(p,f,o){ var s=o==='on'; p.fn(0,0,20,20,function(x,y){ var d=uiD(x,y,20,20,4); if(d<0)return null; if(d===0)return s?'#c07a28':'#d2ab6a'; if(d===1)return s?'#fff6c8':y<10?'#fff6d8':'#ead09a'; return s?'#fdeaa8':'#f9eac4'; }); }};
SPX.v_step={w:14,h:14,ox:0,oy:0,draw:function(p,f,o){ var a=(o||'l').split('.'),h=a[1]==='h',c=h?['#8a3a20','#f0a04a','#ffd080']:['#7a3a24','#cc7a3c','#f0b060'],A=a[0].length===2?['....k..k','...kc.kc','..kcckcc','.kccckcc','.kddckdd','..kdkkdk','...kd.kd','....k..k']:['.....k','....kc','...kcc','..kccc','..kddc','...kdd','....kd','.....k']; var q=new Px(14,14); q.art(a[0].length===2?2:3,3,A,{k:c[0],c:c[2],d:c[1]}); for(var y=0;y<14;y++)for(var x=0;x<14;x++)if(q.has(x,y))p.set(a[0][0]==='r'?13-x:x,y,q.hex(x,y)); }};
/* energy flask: 18 x 74; liquid is a separate tile clipped by the page */
SPX.v_flask={w:18,h:76,ox:0,oy:0,draw:function(p,f,o){ if(o==='bg'){ p.fn(3,12,12,58,function(x,y,u,v){ var d=uiD(u,v,12,58,4); return d<0?null:d===0?'#3a2338':u<4?'#6e5566':'#5a4254'; }); return; }
  /* glass highlights, brass collar and foot */
  p.fn(2,11,14,60,function(x,y,u,v){ var d=uiD(u,v,14,60,5); if(d===0)return UW[0]; if(d===1)return u<7?'#fff3cc':'#c98a48'; if(d===2&&u<7&&v>6&&v<50)return '#ffffff88'; return null; });
  p.fn(1,66,16,9,function(x,y,u,v){ var d=uiD(u,v,16,9,3); return d<0?null:d===0?UW[0]:v<3?UW[5]:v<6?UW[3]:UW[2]; });
  p.fn(1,0,16,14,function(x,y,u,v){ var d=uiD(u,v,16,14,5); return d<0?null:d===0?UW[0]:d===1?(v<7?UW[5]:UW[2]):UW[3]; }); p.art(5,2,['....KK.','...KYK.','..KYYK.','.KYYKKK','KKKYYYK','..KYYK.','..KYK..','..KK...'],{K:'#6a2f28',Y:'#ffe978'}); for(var i=0;i<4;i++)p.rect(12,22+i*11,3,1,'#fff3cc99'); }};
SPX.v_liq={w:10,h:8,ox:0,oy:0,draw:function(p,f,o){ var r={g:['#2f7a3a','#58ae40','#92d450','#dcf88a'],y:['#a8621c','#e09a28','#f8cc48','#fff3a0'],r:['#7d1f32','#c83a3c','#ee6a50','#ffb890']}[o||'g']; p.fn(0,0,10,8,function(x,y){ return x<2?r[3]:x>7?r[0]:ph(x,y,3)>0.96?r[3]:x>5?r[1]:r[2]; }); }};
/* clock: round dial 46 x 46 with the arc of the day. o='k,season' */
SPX.v_dial={w:46,h:46,ox:0,oy:0,draw:function(p,f,o){ var a=(o||'0.3,0').split(','),k=+a[0],s=+a[1],c=22.5,sky=spxPx('ui_sky',0,k.toFixed(3)+','+s); var N=k>=0.76;
  p.ell(c,c,22.6,22.6,UW[0]); p.ell(c,c,21.6,21.6,function(x,y,u,v){ return u+v<-0.5?RP.brass[5]:u+v>0.6?RP.brass[2]:RP.brass[4]; }); p.ell(c,c,19.6,19.6,function(x,y,u,v){ return u+v<-0.3?RP.brass[2]:RP.brass[4]; }); p.ell(c,c,18.6,18.6,UW[0]);
  var C=k<0.1?['#7f8fd0','#c49ac0','#f3b9a0','#ffdf9c']:k<0.6?['#4f9ad8','#6fb6e4','#97d0ec','#c8ebf0']:k<0.72?['#5a6fb8','#b57aa8','#ee9070','#ffc873']:k<0.8?['#2f3470','#5a4488','#96598c','#d0787a']:['#141a44','#1f2a5c','#2c3b74','#3f5088'], G=[RP.leaf,RP.leaf,RP.leafO,RP.stone][s];
  var sun=k<0.76,q=sun?k/0.76:(k-0.72)/0.42,an=Math.PI*(1-Math.min(1,q)),sx=Math.round(c+Math.cos(an)*13),sy=Math.round(27-Math.sin(an)*15);
  p.ell(c,c,17.6,17.6,function(x,y){ var g=29+Math.round(1.6*Math.sin(x/5)),v=(y-5)/24*4,i=Math.max(0,Math.min(3,Math.floor(v)));
    var ds=(x-sx)*(x-sx)+(y-sy)*(y-sy); if(y<g&&ds<20){ if(sun)return ds<13?((x-sx)+(y-sy)<-2?'#fffbd8':k>0.6||k<0.08?'#ff9d4a':'#ffd94f'):'#ffe9a0'; if((x-sx-2)*(x-sx-2)+(y-sy+1)*(y-sy+1)>10&&ds<15)return '#fff6d8'; }
    if(y<g){ if(N&&ph(x,y,4)>0.965)return '#fff6d8'; if(v-i>0.7&&i<3&&((x+y)&1))i++; return C[i]; } var z=y===g?G[s===3?5:4]:y<g+4?G[s===3?4:3]:G[s===3?3:2]; return N?ptSafe(z,'#1a1c40'):z; });
  /* cottage on the hill */
  p.rect(26,25,8,6,UW[0]); p.rect(27,27,6,3,N?RP.plast[1]:RP.plast[4]); p.rect(27,25,6,2,RP.roofR[N?1:3]); p.set(29,28,N?'#ffd96a':RP.glass[2]); p.rect(12,26,1,4,RP.bark[1]); p.ell(12,24,2.4,2.4,N?RP.leafD[1]:G[s===3?3:2]); p.set(11,23,N?RP.leafD[2]:G[4]);
  [[22,0],[22,43],[0,22],[43,22]].forEach(function(t){ p.rect(t[0],t[1]+(t[1]?0:0),2,3,UW[0]); }); }};
SPX.v_plate={w:32,h:24,ox:0,oy:0,draw:function(p){ uiCarve(p,32,24,4,5,null,8); p.fn(4,4,24,16,function(x,y,u,v){ return v===0?'#d9b574':v===1?'#ecd29a':'#f9eac4'; }); }};
SPX.v_season={w:11,h:11,ox:0,oy:0,draw:function(p,f,o){ var A=[[['...PPP.....','..PpppP.PP.','..PpYpPPppP','.PPpppPYppP','PppPPPppPP.','PpYpPGPPP..','PpppPGG....','.PPPGG.GG..','....GGGG...','....GG.....','...GG......'],{P:'#a8385e',p:'#f8a0b4',Y:'#ffe978',G:'#3f8f3c'}],[['.....O.....','.O..OYO..O.','..O.OYO.O..','...OYYYO...','.OOYyyyYOO.','OYYYyyyYYYO','.OOYyyyYOO.','...OYYYO...','..O.OYO.O..','.O..OYO..O.','.....O.....'],{O:'#b86a1c',Y:'#ffd94f',y:'#fff6b8'}],[['......RR...','..R..RoR...','.RoRRooR.R.','.RooRooRRoR','..RoooooooR','RRRoyooooR.','RoooyoooRR.','.RooyyooR..','..RRoyRR...','....RyR....','....RR.....'],{R:'#8f3420',o:'#e8803a',y:'#fbd769'}],[['.....B.....','...B.B.B...','.B..BBB..B.','..B..B..B..','B.BB.B.BB.B','.BBBBBBBBB.','B.BB.B.BB.B','..B..B..B..','.B..BBB..B.','...B.B.B...','.....B.....'],{B:'#3a78b4'}]][+(o||0)]; p.art(0,0,A[0],A[1]); }};
SPX.v_heart={w:11,h:10,ox:0,oy:0,draw:function(p,f,o){ var full=o==='1',half=o==='h',A=['.KKK...KKK.','KHHRK.KRRRK','KHRRRKRRRDK','KRRRRRRRRDK','KRRRRRRRRDK','.KRRRRRRDK.','..KRRRRDK..','...KRRDK...','....KDK....','.....K.....'],e={K:'#a8785a',H:'#e8c890',R:'#e0bc82',D:'#d2a96c'},r={K:'#7a1c34',H:'#ffc4b0',R:'#e8505a',D:'#b43048'}; p.art(0,0,A,full?r:e); if(half)p.art(0,0,A.map(function(s){return s.slice(0,5);}),r); }};
/* flat 12px icons for the new places */
UIIC.diary=['..KKKKKKKKK.','.KrrrrrrrRPK','.KrrrrrrrRPK','.KryyyyyrRPK','.KryPPPyrRPK','.KryyyyyrRPK','.KrrrrrrrRPK','.KrrrrrrrRPK','.KrrrrrrrRPK','.KKKKKKKKKPK','.KPPPPPPPPPK','..KKKKKKKKK.'];
UIIC.map=['KKK..KKK..K.','KPPKKgggKKPK','KPgPPggPPPPK','KggPPPPPgPPK','KgPPrrPggggK','KPPPrrPPgggK','KBBPPrPPPggK','KBBBPPrPPPPK','KPBBBPPrrPPK','KPPBBPPPPPPK','.KKPPKKKPPK.','...KK...KK..'];
UIIC.hand=['....KK......','...KPPK.....','...KPPK.....','...KPPKKK...','...KPPPPPKK.','KK.KPPPPPPPK','KPKKPPPPPPPK','KPPPPPPPPPPK','.KPPPPPPPPpK','..KPPPPPPpK.','...KPPPPpK..','....KKKKK...'];
UIIC.hammer=['...KKKKKK...','..KIiiiiiK..','.KIiiiiiijK.','.KiijKKjijK.','..KKKbbKKK..','....KWbK....','....KWbK....','....KWbK....','....KWbK....','....KWbK....','....KbhK....','.....KK.....'];
UIIC.rot=['....KKKKK.K.','..KKYYYYYKYK','.KYYYKKKYYYK','.KYYK..KYYYK','KYYK...KKKKK','KYYK........','KYYK.....KK.','KYYK....KYYK','.KYYK..KYYK.','.KYYYKKYYYK.','..KKYYYYKK..','....KKKK....'];
UIIC.help=['...KKKKKK...','..KYYYYYYK..','.KYYKKKYYYK.','.KYYK.KYYYK.','..KK.KYYYK..','....KYYYK...','....KYYK....','....KKKK....','....KYYK....','....KYYK....','....KKKK....','............'];
UIIC.gift=['..KKK.KKKK..','.KrrrKrrrrK.','.KrKKrKKKrK.','KKKKKrrKKKKK','KpppprrppppK','KKKKKrrKKKKK','.KuuurRuuuK.','.KuuurRuuuK.','.KuuurRuuuK.','.KuuurRuuuK.','.KuuurRuuuK.','.KKKKKKKKKK.'];
UIIC.talk=['..KKKKKKKK..','.KPPPPPPPPK.','KPPPPPPPPPPK','KPPkPPkPPkPK','KPPkPPkPPkPK','KPPPPPPPPPPK','.KPPPPPPPPK.','..KKPPPKKK..','...KPPK.....','...KPK......','...KK.......','............'];
UIIC.info=['............','...KKKKKK...','..KuUUUuuK..','.KuuuPPuuuK.','.KuuuuuuuuK.','.KuuPPPuuuK.','.KuuuPPuuuK.','.KuuuPPuuuK.','.KuuPPPPuuK.','..KuuuuuuK..','...KKKKKK...','............'];
UIIC.back=['............','.....KK.....','....KYK.....','...KYYKKKKK.','..KYYYYYYYYK','.KYYYYYYYYYK','.KyyyyyyyyyK','..KyyyyyyyyK','...KyyKKKKK.','....KyK.....','.....KK.....','............'];
UIIC.bell=['.....KK.....','....KYYK....','...KYYYyK...','..KYYYYyyK..','..KYYYYyyK..','..KYYYYyyK..','..KYYYYyyK..','.KYYYYYyyyK.','KYYYYYYyyydK','KKKKKKKKKKKK','....KyyK....','.....KK.....'];
UIICP.k='#8a5a3a'; UIICP.R=RP.red[2]; UIICP.K='#4a2028'; UIICP.o=RP.red[4];
SPX.v_ar={w:10,h:10,ox:0,oy:0,draw:function(p,f,o){ var on=o.indexOf('.on')>0,n=o[0]==='3'?2:1,c=on?{k:'#7a3a1c',c:'#fff8c0',d:'#f8c848'}:{k:'#6a2f28',c:'#fbe2b0',d:'#e0a860'},A=['k....','kk...','kck..','kcck.','kcdk.','kdk..','kk...','k....']; for(var i=0;i<n;i++)p.art(n===2?i*4:2,1,A,c); }};
/* stall round the merchant: awning on top, counter below; the middle is left for the portrait */
SPX.v_stall={w:80,h:96,ox:0,oy:0,draw:function(p,f,o){ var i,x,y;
  if(o==='bg'){ p.fn(4,8,72,76,function(x,y){ var g=ph(x>>2,y>>1,71); return y<60?(g<0.1?'#a9835c':g>0.93?'#c79f70':'#b88f63'):'#8a6246'; }); for(y=20;y<62;y+=14){ p.rect(5,y+10,70,2,UW[1]); p.rect(5,y+10,70,1,UW[4]); for(i=0;i<8;i++){ x=7+i*8+(y>40?2:0); if(ph(i,y,5)<0.22)continue; var r=[RP.yarn,RP.cloth,RP.red,RP.wool,RP.gold][Math.floor(ph(i,y,6)*5)]; p.rect(x,y+3,6,7,ptSafe(r[0],'#8a6246')); p.rect(x+1,y+4,4,6,ptSafe(r[3],'#b88f63')); p.rect(x+1,y+4,4,1,ptSafe(r[5],'#b88f63')); p.rect(x+1,y+7,4,1,ptSafe(r[2],'#b88f63')); } } return; }
  [2,73].forEach(function(x){ p.rect(x,10,5,72,UW[0]); p.rect(x+1,10,3,72,UW[3]); p.rect(x+1,10,1,72,UW[5]); });
  for(x=0;x<80;x++){ var s=Math.floor(x/10)%2,c=s?['#8f2c36','#c8423e','#e8655a']:['#c8a888','#f3e4c6','#fffbe8'],k=x%10,b=k<1||k>8?15:k<2||k>7?17:18; for(y=0;y<b;y++)p.set(x,y,y===0?UW[0]:y<3?c[2]:k===9?c[0]:c[1]); p.set(x,b,UW[0]); p.set(x,b-1,c[0]); }
  for(x=0;x<80;x++)p.dark(x,14,1,3,0.12); p.rect(0,0,1,16,UW[0]); p.rect(79,0,1,16,UW[0]);
  p.rect(0,76,80,20,UW[0]); p.fn(1,77,78,4,function(x,y,u,v){ return v===0?UW[5]:v===3?UW[2]:UW[4]; }); p.planksV(1,82,78,13,UW,8,4); p.rect(1,81,78,1,UW[1]); p.rect(1,94,78,1,UW[0]); uiStud(p,6,87); uiStud(p,71,87); }};
SPX.v_scene={w:72,h:80,ox:0,oy:0,draw:function(p,f,o){ var k=+(o||0),C=k>0.76?['#1f2a5c','#2c3b74','#3f5088','#5a6aa0']:k>0.6?['#8f6aa8','#d8807c','#f4a872','#ffd894']:['#7cbfe6','#9cd2ee','#bfe6f2','#e2f5f0']; p.fn(0,0,72,80,function(x,y){ var v=y/52*4,i=Math.min(3,Math.floor(v)); if(v-i>0.75&&i<3&&((x+y)&1))i++; var h=50+Math.round(4*Math.sin(x/13)+2*Math.sin(x/5)); return y<h?C[i]:y===h?RP.leaf[4]:y<h+9?RP.leaf[3]:RP.leaf[2]; }); if(k>0.76)p.dark(0,40,72,40,0.4); }};
if(typeof PTF!=='undefined')PTF.u_merch=function(p,q,h){ var sk=ptSkin('#eab98c',0.08),hr=ptR('#5a3422','#f0b070'),ha=ptR('#3a3444','#b0b8e8','#0c0818'),co=ptR('#a83436','#ffb080'),ve=ptR('#d8a03c','#fff0a0'),wh=ptR('#eee4cc','#ffffff'),ir=ptIris('#7a5a30'),lp=ptLip(sk,'#b84c4c',0.5),E={sk:sk,ir:ir,iw:3,ih:4,lash:'#3a2020',crease:0};
  q.form([[2,72,1],[5,64],[14,59],[25,56],[42,56],[53,59],[60,65],[63,72,1]],co,{r:7}); q.form([[22,58,1],[45,58,1],[41,72,1],[26,72,1]],ve,{r:4}); q.form([[11,72,1],[18,58],[24,63],[29,72,1]],co,{r:3,cast:[1,1]}); q.form([[38,72,1],[43,63],[49,58],[56,72,1]],co,{r:3,b:2.4}); q.form([[24,53,1],[43,53,1],[38,62],[29,62]],wh,{r:3}); q.form([[26,59],[33,62],[41,59],[41,65],[33,63],[26,65]],ptR('#3a5a8c','#c0e0ff'),{r:2}); q.s(33,68,RP.gold[5]);q.s(33,71,RP.gold[5]);
  q.T(0,h?0:1,h?-0.04:0.03);
  q.form([[17,30],[13,29],[12,35],[15,41],[19,40]],sk,{r:3}); q.form([[48,30],[52,29],[52,35],[49,41],[46,40]],sk,{r:3,b:2});
  q.head([[17,22],[22,14],[44,14],[49,22],[49,34],[48,45],[41,54],[25,54],[18,45],[17,34]],sk);
  q.lock([[18,20],[15,27],[18,36]],[4,5,2],hr); q.lock([[48,20],[51,27],[48,36]],[4,5,2],hr,{b:2.4});
  if(h){ q.arc(22,31,[2,1,0,0,1,2],'#5a2c2c',sk); q.arc(37,31,[2,1,0,0,1,2],'#5a2c2c',sk); } else { q.ey(21,30,-1,[1,0,0,0,0,1],[3,3,3,3,3,3],23,E); q.ey(38,30,1,[1,0,0,0,0,1],[3,3,3,3,3,3],40,E); }
  q.lock([[30,h?25:27],[24,h?23:24.6],[18,h?26:27]],[2.6,2.8,1],hr); q.lock([[36,h?25:27],[42,h?23:24.6],[48,h?26:27]],[2.6,2.8,1],hr);
  q.sk(30,31,PTN.bulb,sk); q.blush(23,38,4,2.4,sk,.5); q.blush(43,38,4,2.4,sk,.5);
  if(h)q.art(28,46,['dttttttttd','.dmmmmmmd.','..dllld...'],lp); else q.art(29,47,['ddddddddd','.dllllld.'],lp);
  q.lock([[33,42],[26,44],[17,h?39:42],[15,36]],[6,6,3,1],hr,{hl:[.1,.6]}); q.lock([[34,42],[41,44],[50,h?39:42],[52,36]],[6,6,3,1],hr,{hl:[.1,.5]});
  q.form([[19,16,1],[17,1],[18,-6,1],[49,-6,1],[50,1],[48,16,1]],ha,{r:9,amp:2.6}); q.form([[18,10,1],[33,12.5],[49,10,1],[48.5,15,1],[33,18],[18.5,15,1]],ptR('#c8423e','#ffc090'),{r:3}); q.form([[9,14],[20,16],[33,17.5],[46,16],[57,14],[58,18],[48,21],[33,22.5],[18,21],[8,18]],ha,{r:3,cast:[0,3,1],b:3}); q.line([[12,15],[22,17],[33,18.4],[45,17]],ha[5]); q.T(0,0); };

function uiURL(c,k){ if(typeof c==='string')c=spx.apply(null,c.split('|')); k=k||1; var d=document.createElement('canvas'); d.width=c.width*k; d.height=c.height*k; var g=d.getContext('2d'); g.imageSmoothingEnabled=false; g.drawImage(c,0,0,d.width,d.height); return d.toDataURL(); }

/* ---- hand the pictures to the stylesheet ---- */
function uiInstall(){ var st=document.documentElement.style, set=function(n,spec,k){ st.setProperty('--u-'+n,'url('+uiURL(spec,k||2)+')'); };
  ['dlg','hud','port','card','sel','item','speech','slot','btn','tab','tip','in','pill','round','joy','knob','leather','parch','plank','orn'].forEach(function(n){ set(n,'ui_'+n); });
  set('slotg','ui_slot|0|gold'); set('sloto','ui_slot|0|ok'); ['hover','down','pri','prih','prid','on','off'].forEach(function(o){ set('btn-'+o,'ui_btn|0|'+o); }); set('tab-on','ui_tab|0|on'); set('inf','ui_in|0|f');
  set('pill-d','ui_pill|0|down'); set('round-d','ui_round|0|down'); ['ok','no','rot'].forEach(function(o){ set('m-'+o,'ui_mini|0|'+o); }); [0,1,2].forEach(function(i){ set('medal'+i,'ui_medal|'+i); }); ['done','cur','lock'].forEach(function(o){ set('dot-'+o,'ui_dot|0|'+o); });
  Object.keys(UIIC).forEach(function(o){ set('i-'+o,'ui_ic|0|'+o); });
  ['hover','down','pri','prih','prid','on','off'].forEach(function(o){ set('btn-'+o,'v_btn|0|'+o); }); set('btn','v_btn');
  var v=function(n,spec){ st.setProperty('--v-'+n,'url('+uiURL(spec,1)+')'); };
  ['win','tray','slot','tip','tail','name','toast','cover','spine','row','flask','plate','stall','scene'].forEach(function(n){ v(n,'v_'+n); }); ['hover','on','off'].forEach(function(o){ v('slot-'+o,'v_slot|0|'+o); }); v('row-on','v_row|0|on'); v('flask-bg','v_flask|0|bg'); v('stall-bg','v_stall|0|bg');
  ['l','ll','r','rr'].forEach(function(o){ v('st-'+o,'v_step|0|'+o); v('st-'+o+'h','v_step|0|'+o+'.h'); }); ['g','y','r'].forEach(function(o){ v('liq-'+o,'v_liq|0|'+o); }); [0,1,2,3].forEach(function(i){ v('sea'+i,'v_season|0|'+i); }); ['1','h','0'].forEach(function(o){ v('hrt'+o,'v_heart|0|'+o); });
  ['1','3','1.on','3.on'].forEach(function(o){ v('ar'+o.replace('.','-'),'v_ar|0|'+o); }); Object.keys(UIIC).forEach(function(o){ v('i-'+o,'ui_ic|0|'+o); });
  var css=document.getElementById('uicss'); css.media='all'; document.body.classList.add('uipx'); }
var UION=false; try{ uiInstall(); UION=true; }catch(e){ UION=false; }

/* ---- dialogs: same content, plus a class per window, kept scroll position and pixel pictures ---- */
var UILAST='';
function uiMode(){ var t=UION&&DLG==='title'; document.body.classList.toggle('titlemode',t); }
function renderDlg(){ var d=document.getElementById('dlg'); if(!DLG||!DBUILD[DLG]){d.hidden=true;uiMode();return;}
  var keep=UILAST===DLG&&!d.hidden, SC='.dbox,.bkpg,.uscr', old=keep?[].map.call(d.querySelectorAll(SC),function(e){return e.scrollTop;}):[], sd=keep?d.scrollTop:0, bk=UION&&UIBOOK.indexOf(DLG)>=0, talk=DLG==='npc'||DLG==='invtalk';
  if(!keep){ UIS.gift=0; UIS.about=0; }
  d.hidden=false; d.className=(talk?'dlg npcmode':DLG==='diary'&&!bk?'dlg bookmode':'dlg')+' d-'+DLG;
  d.innerHTML=tx('<div class="dbox'+(bk?' ubook':'')+(UION&&DLG==='market'?' ushop':'')+(UION&&talk?' utalk':'')+'">'+(bk?uiTabs()+'<div class="upages">':'')+DBUILD[DLG]()+(bk?'</div>':'')+'</div>'); UILAST=DLG; uiMode(); if(UION)uiDecor(d); update();
  [].forEach.call(d.querySelectorAll(SC),function(e,i){ if(old[i])e.scrollTop=old[i]; }); if(sd)d.scrollTop=sd; }
function uiDecor(d){
  [].forEach.call(d.querySelectorAll('.medal'),function(e){ var i=['\ud83e\udd47','\ud83e\udd48','\ud83e\udd49'].indexOf(e.textContent); if(i>=0){ e.textContent=''; e.className='medal m'+i; e.setAttribute('aria-label',String(i+1)); } });
  [].forEach.call(d.querySelectorAll('img.fport'),function(e){ var w=document.createElement('span'); w.className='fpw'; e.parentNode.insertBefore(w,e); w.appendChild(e); });
  var mp=d.querySelector('.mkmap'); if(mp)uiMapLabels(mp);
  var lg=d.querySelector('#uilogo'); if(lg){ var c=spx('ui_logo',0,LANG==='en'?'en':'ru'); lg.width=c.width; lg.height=c.height; lg.getContext('2d').drawImage(c,0,0); } }
if(UION)DBUILD.title=function(){ var hs=hasSave();
  return '<div class="ttl"><h1 class="uisr">Фабрикант 1800</h1><canvas id="uilogo" width="188" height="78" aria-hidden="true"></canvas><p class="ttag">Постройте свою фабрику в Англии эпохи промышленной революции.</p><div class="ttlbox">'+
  '<button class="btn pri" data-act="cont"'+(hs?'':' disabled')+'>Продолжить'+(hs?'<br><small>День '+(S.day+1)+' · '+fmt(S.money)+'</small>':'')+'</button>'+
  '<button class="btn" data-act="newgame">Новая игра</button><button class="btn" data-act="import">Загрузить из файла</button>'+
  '<div class="langb"><span class="dim">Язык</span>'+langRow()+'</div><p class="dim">Игра сохраняется автоматически в этом браузере.</p></div></div>'; };

/* city names: letters keep the exact pixel size whatever the size of the map is */
function uiMapLabels(m){ var u=520/(m.clientWidth||390), k=2*u;
  [].forEach.call(m.querySelectorAll('.mklab'),function(g){ var t=g.dataset.t, c=g.dataset.c, w=(Math.ceil(uiTextW(t)/2)+7)*k, x=+g.dataset.x-(g.dataset.l==='1'?w:0), y=+g.dataset.y; x=Math.max(k,Math.min(520-k-w,x));
    g.innerHTML='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+13*k+'" fill="'+INK+'"/><rect x="'+(x+k)+'" y="'+(y+k)+'" width="'+(w-2*k)+'" height="'+11*k+'" fill="'+(MKSEL.c===c?'#f8d65a':mkOpen(c)?'#faefcf':'#d3b278')+'"/><text x="'+(x+4*k)+'" y="'+(y+9*k)+'" font-size="'+10*k+'" fill="'+INK+'">'+t+'</text>'; }); }
/* ---- living parts: sky dial, title background ---- */
var UISKY='', UITBT=0;
function uiTitleBg(now){ var c=document.getElementById('titlebg'); if(!c)return; if(DLG!=='title'){ return; }
  var st=document.getElementById('stage'), W=st.clientWidth, H=st.clientHeight, k=Math.max(2,Math.round(Math.min(H/200,W/160))), w=Math.ceil(W/k), h=Math.ceil(H/k); if(c.width!==w||c.height!==h){ c.width=w; c.height=h; c.style.width=w*k+'px'; c.style.height=h*k+'px'; }
  var g=c.getContext('2d'), t=UICALM?8:now/1000; g.imageSmoothingEnabled=false; if(typeof drawTitleBg==='function')drawTitleBg(g,w,h,t); else uiStubBg(g,w,h,t); }
function uiStubBg(g,w,h,t){ var b=['#4f9ad8','#6fb6e4','#97d0ec','#c8ebf0'],i,x; for(i=0;i<4;i++){ g.fillStyle=b[i]; g.fillRect(0,Math.round(h*i/4*0.8),w,h); } g.fillStyle=RP.leaf[4]; for(x=0;x<w;x++){ var y=Math.round(h*0.76+5*Math.sin(x/37)+3*Math.sin(x/13)); g.fillRect(x,y,1,h); } g.fillStyle=RP.leaf[3]; for(x=0;x<w;x++){ y=Math.round(h*0.86+4*Math.sin(x/29+2)); g.fillRect(x,y,1,h); }
  g.fillStyle='#fffdf4'; for(i=0;i<5;i++){ x=Math.round((i*83+t*(2+i%3))%(w+60))-40; y=8+(i*37)%Math.round(h*0.4); g.fillRect(x,y+2,34,5); g.fillRect(x+6,y,18,8); } }
var UICALM=false; try{ var uiMq=matchMedia('(prefers-reduced-motion:reduce)'); UICALM=uiMq.matches; uiMq.addEventListener('change',function(e){ UICALM=e.matches; }); }catch(e){}
/* ---- factory palette: wrap the bare name in a span so that it can be laid out; keep the placement bar inside the stage ---- */
if(UION){ var uiRT=renderTools; renderTools=function(){ uiRT(); uiTools(); };
  var uiSC=showConf; showConf=function(gx,gy){ uiSC(gx,gy); var e=document.getElementById('fconf'), w=document.getElementById('stage').clientWidth; if(e&&!e.hidden)e.style.left=Math.max(4,Math.min(w-e.offsetWidth-4,e.offsetLeft))+'px'; }; }

/* ---- market map: pixel chart, same clickable groups ---- */
var UIMT=null;
function uiTextW(t){ if(!UIMT)UIMT=document.createElement('canvas').getContext('2d'); UIMT.font='20px "Fab Pixel"'; return UIMT.measureText(t).width; }
function uiMapUrl(){ var m=mkS(), key=Object.keys(MKC).map(function(c){ return c+':'+uiCity(c,m); }).join(';'); if(!UIMAPC[key])UIMAPC[key]=uiURL(uiMapPx(key).canvas()); return UIMAPC[key]; }
function uiCity(c,m){ return c==='vil'?'o':m.bought[c]?'b':m.ag[c]?'g':mkOpen(c)?'o':'l'; }
if(UION)mkMap=function(){ var m=mkS(), u=4, h='<svg viewBox="0 0 520 560" class="mkmap"><image href="'+uiMapUrl()+'" width="520" height="560" class="uipix"/>';
  var LB={vil:[8,-17],man:[9,-6],liv:[-9,-6],lon:[9,-6],gla:[9,-6]};
  Object.keys(MKC).forEach(function(c){ var q=UIMC[c], st=uiCity(c,m); h+='<g class="mkpin" data-act="mksel" data-c="'+c+'"><rect x="'+(q[0]-8)*u+'" y="'+(q[1]-10)*u+'" width="68" height="60" fill="transparent"/><image href="'+uiURL('ui_town|0|'+c+'.'+st)+'" x="'+(q[0]-7)*u+'" y="'+(q[1]-11)*u+'" width="60" height="60" class="uipix"/></g>'; });
  Object.keys(MKC).forEach(function(c){ h+='<g class="mklab" data-act="mksel" data-c="'+c+'" data-x="'+(UIMC[c][0]+LB[c][0])*u+'" data-y="'+(UIMC[c][1]+LB[c][1])*u+'" data-l="'+(LB[c][0]<0?1:0)+'" data-t="'+mkName(c)+'"></g>'; });
  var s=UIMC[MKSEL.c]; if(s)h+='<image class="uipix mkptr" href="'+uiURL('ui_ptr')+'" x="'+(s[0]-4)*u+'" y="'+(s[1]-20)*u+'" width="36" height="32" pointer-events="none"/>';
  return h+'</svg>'; };
if(typeof window!=='undefined')window.addEventListener('resize',function(){ var m=UION&&document.querySelector('#dlg .mkmap'); if(m)uiMapLabels(m); });

/* ==================== GAME LAYOUT: behaviour ==================== */
var UIBOOK=['inv','folk','skills','diary','tasks','menu'], UIS={inv:'',folk:'',shop:'buy',gift:0,about:0,page:'tools'};
function uiKeyName(a){ return {inv:'Tab',folk:'J',skills:'K',diary:'L',tasks:'O',news:'N',markets:'M',menu:'P'}[a]||''; }
function uiActName(a){ return {inv:T2('Сумка','Bag'),folk:T2('Знакомства','Acquaintances'),skills:T2('Навыки','Skills'),diary:T2('Дневник','Diary'),tasks:T2('Задачи','Tasks'),news:T2('Газета «Вестник»','The Herald'),markets:T2('Рынки Британии','Markets of Britain'),menu:T2('Настройки','Settings'),close:T2('Закрыть','Close')}[a]; }
function uiMkOpen(){ return Object.keys(MKC).some(function(c){ return c!=='vil'&&mkOpen(c); }); }
function esq(t){ return String(t).replace(/<[^>]*>/g,'').replace(/&/g,'&amp;').replace(/"/g,'&quot;'); }
function uiInfo(t){ return '<button class="uinf" data-ui="info" aria-label="'+T2('Подробнее','Details')+'" data-tip="'+esq(t)+'"></button>'; }
function uiTabs(){ return '<nav class="utabs">'+UIBOOK.map(function(a){ return '<button class="utab'+(DLG===a?' on':'')+'" data-act="'+a+'" aria-label="'+uiActName(a)+'" data-tip="'+uiActName(a)+'" data-key="'+uiKeyName(a)+'"><i class="ic i-'+(a==='inv'?'bag':a==='skills'?'star':a)+'"></i></button>'; }).join('')+'<button class="utab x" data-act="close" aria-label="'+uiActName('close')+'" data-tip="'+uiActName('close')+'" data-key="Esc"><i class="ic i-x"></i></button></nav>'; }

/* ---- pictures of things ---- */
function uiIco(k){ return ICO[k]?'<img src="'+ICO[k]+'" alt="">':''; }
function uiHearts(k){ var l=relLevel(k), b=relBar(k), h='<span class="uhr" role="img" aria-label="'+REL_N[l]+'">'; for(var i=0;i<4;i++)h+='<i class="h h'+(l>i?'1':l===i&&b>=34?'h':'0')+'"></i>'; return h+'</span>'; }

/* ---- bag ---- */
function uiInvAll(){ var o=[], f=fineS(), w=whS(), pt=patS();
  function a(g,id,ic,n,nm,d,ex){ o.push({g:g,id:id,ic:ic,n:n,nm:nm,d:d||'',x:ex||'',q:0}); return o[o.length-1]; }
  a('r','wool','wool',S.wool,'Шерсть',T2('Сырьё для прялки. Покупается у торговца на площади.','Raw material for the wheel. Sold by the merchant on the square.'));
  a('r','yarn','yarn',S.stock.yarn,'Пряжа',S.stock.yarn+' / '+stockCap()+' '+T2('на складе','in stock')+(f.yarn?' · '+T2('тонкой ','fine ')+f.yarn:''));
  a('r','cloth','cloth',S.stock.cloth,'Ткань',S.stock.cloth+' / '+stockCap()+' '+T2('на складе','in stock')+(f.cloth?' · '+T2('тонкой ','fine ')+f.cloth:'')+(w.cloth?' · '+T2('белёной ','bleached ')+w.cloth:'')+(pt.cloth?' · '+T2('узорной ','patterned ')+pt.cloth:''));
  Object.keys(MATS).forEach(function(k){ if(S.mat[k])a('r','m_'+k,k,S.mat[k],MATS[k].n,T2('Для ремонта дедова дома.','For repairing grandfather’s house.')); });
  [false,true].forEach(function(kit){ Object.keys(FOODS).forEach(function(k){ var fr=freshOf(k,kit), rt=rotOf(k,kit), F=FOODS[k], nm=F.n+(kit?' (набор)':'');
    if(fr.length){ var left=Math.min.apply(null,fr.map(function(i){return SPOIL-(S.day-i.d);})); a('b',(kit?'k_':'f_')+k,k,fr.length,nm,(kit?T2('Приготовьте на печи дома. ','Cook it on the stove at home. '):'+'+F.en+' '+T2('энергии. ','energy. ')+F.d+(F.fx?T2(' За день действует эффект только первой такой еды.',' Only the effect of the first such food each day applies.'):'')+' ')+'Свежее ещё дней: '+left,kit?'':'<button class="btn pri" data-act="eatinv" data-k="'+k+'" data-dis="eatinv:'+k+'">Съесть</button>').kit=kit; }
    if(rt.length)a('b',(kit?'kr_':'r_')+k,k,rt.length,nm+' · '+T2('испорчено','spoiled'),T2('Есть уже нельзя.','No longer edible.'),'<button class="btn" data-act="trash">Выбросить испорченное</button>').rot=1; }); });
  Object.keys(TRINK).forEach(function(k){ var c=S.items.filter(function(i){return i.t===k;}).length; if(c){ var who=TRINK[k].L.filter(function(z){return relOf(z).m;}).map(npcName); a('b','t_'+k,k,c,TRINK[k].n,T2('Подарок. Не портится. ','A gift. It does not spoil. ')+(who.length?'любят: '+who.join(', '):'Вы ещё не знаете, кому это понравится')); } });
  var IC={shuttle:'sloom',frame:'wframe',mule:'mule',steam:'steam',power:'pwloom',bleach:'bleach',jacq:'jqloom'};
  INV.forEach(function(v){ if(invHas(v.id))a('i','i_'+v.id,IC[v.id]||'bp_wheel','',L2(v.n),L2(v.eff)+' '+T2('Работает само, ставить никуда не нужно.','It works on its own; there is nothing to install.')); });
  return o; }
function uiSlotBtn(it){ return '<button class="uslot'+(UIS.inv===it.id?' on':'')+(it.rot?' rot':'')+'" data-ui="sel" data-k="'+it.id+'" aria-label="'+esq(it.nm)+'" data-tip="'+esq(it.nm)+'">'+uiIco(it.ic)+(it.kit?'<em class="kit"></em>':'')+(it.n!==''?'<b>'+it.n+'</b>':'')+'</button>'; }
if(UION)DBUILD.inv=function(){ var all=uiInvAll(), sel=all.filter(function(x){return x.id===UIS.inv;})[0]||all[0]; UIS.inv=sel.id; var g=function(k){ return all.filter(function(x){return x.g===k;}); }, bag=g('b'), inv=g('i'), e='', i;
  for(i=bag.length;i<FOODCAP;i++)e+='<span class="uslot emp"></span>'; var fx='';
  if(S.buffs.fast>0)fx+='<p class="ust">Быстрая работа<b>'+(S.buffs.sleep==='fast'?'до сна':'осталось часов: '+Math.ceil(S.buffs.fast/HOUR))+'</b></p>'; if(S.buffs.sharp>0)fx+='<p class="ust">Ловкие руки<b>'+(S.buffs.sleep==='sharp'?'до сна':'осталось часов: '+Math.ceil(S.buffs.sharp/HOUR))+'</b></p>'; if(S.maxPen>0)fx+='<p class="ust">Штраф максимума энергии<b>−'+S.maxPen+'%</b></p>';
  return '<section class="upg l uscr"><h2>'+uiActName('inv')+'</h2><div class="uslots">'+g('r').map(uiSlotBtn).join('')+'</div><h3>'+T2('Еда и подарки','Food and gifts')+' <span class="dim">'+S.items.length+' / '+FOODCAP+'</span>'+uiInfo('Занято мест: '+S.items.length+' / '+FOODCAP+'. Еда портится через '+SPOIL+' дня и становится несъедобной.')+'</h3><div class="uslots">'+bag.map(uiSlotBtn).join('')+e+'</div></section>'+
  '<section class="upg r uscr"><div class="udet"><span class="ubig">'+uiIco(sel.ic)+'</span><div><h3>'+sel.nm+'</h3>'+(sel.n!==''?'<b class="ucnt">×'+sel.n+'</b>':'')+'</div></div><p class="udsc">'+sel.d+'</p>'+(sel.x?'<div class="row">'+sel.x+'</div>':'')+
  '<div class="ustat"><p class="ust"><span><i class="ic s i-bolt"></i>Энергия</span><b data-bind="enl"></b></p><p class="ust"><span>'+T2('Сытость за день','Fullness today')+uiInfo((fedNow()<FED.a?T2('Вы сыты не полностью.','There is room to eat.'):T2('Еда даёт 75% энергии.','Food gives 75% energy.'))+' '+T2('Сон сбрасывает.','Sleep resets it.'))+'</span><b>'+Math.round(fedNow())+' / '+FED.a+'</b></p>'+fx+'</div>'+
  (inv.length?'<h3>'+T2('Изобретения','Inventions')+'</h3><div class="uslots">'+inv.map(uiSlotBtn).join('')+'</div>':'')+'</section>'; };

/* ---- acquaintances ---- */
if(UION)DBUILD.folk=function(){ var L=NPCDEF.filter(function(d){return !d.rival;}), kn=L.filter(function(d){return relOf(d.k).m;}); L=kn.concat(L.filter(function(d){return !relOf(d.k).m;})); if(!UIS.folk||!NPCI[UIS.folk])UIS.folk=L[0].k; var k=UIS.folk, d=NPCI[k], r=relOf(k), m=!!r.m, l=relLevel(k);
  var h='<section class="upg l uscr"><h2>Знакомства</h2><div class="ulist">'; L.forEach(function(q){ var z=relOf(q.k), o=!!z.m;
    h+='<button class="ufolk'+(q.k===k?' on':'')+(o?'':' unk')+'" data-ui="folk" data-k="'+q.k+'"><span class="upt">'+portrait(q.k,'calm','fp')+'</span><span class="unm">'+(o?npcName(q.k):'???')+(S.love.p===q.k?' ♥':'')+'<br>'+uiHearts(q.k)+'</span>'+(o?'<i class="ic s i-talk'+(z.td===S.day?' done':'')+'" data-tip="'+(z.td===S.day?'Сегодня уже говорили':T2('Сегодня ещё не говорили','Not talked today'))+'"></i><i class="ic s i-gift'+(z.gd===S.day?' done':'')+'" data-tip="'+(z.gd===S.day?'Сегодня вы уже дарили подарок.':T2('Сегодня подарка ещё не было','No gift today'))+'"></i>':'')+'</button>'; });
  h+='</div></section><section class="upg r uscr"><div class="uprof"><span class="upf">'+portrait(k,l>1?'happy':'calm','fp'+(m?'':' unk'))+'</span><div><h2>'+(m?npcName(k):'???')+'</h2><p class="dim">'+(m?L2(d.r):'Вы ещё не знакомы')+'</p>'+uiHearts(k)+'<p>'+REL_N[l]+'</p></div></div>';
  return h+(m?likesLine(k)+bonusHtml(k):'')+'<p class="dim utiny">Говорите с жителями раз в день и дарите еду, которая им по вкусу. Дружить можно со всеми.</p></section>'; };

/* ---- market stall ---- */
function uiStep(p){ function b(d,c,t){ return '<button class="ustep '+c+'" data-act="qty" data-p="'+p+'" data-d="'+d+'" aria-label="'+t+'"></button>'; }
  return '<span class="uqty">'+b(-5,'ll','−5')+b(-1,'l','−1')+'<input class="qin" type="number" inputmode="numeric" min="0" step="1" data-qin="'+p+'" value="'+UIQ[p]+'" aria-label="'+T2('Количество','Amount')+'">'+b(1,'r','+1')+b(5,'rr','+5')+'<button class="btn umax" data-act="qty" data-p="'+p+'" data-d="max">Всё</button></span>'; }
function uiRow(ic,nm,sub,tip,rest,cls){ return '<div class="urow'+(cls?' '+cls:'')+'"><span class="uslot st">'+uiIco(ic)+'</span><span class="unm">'+nm+(tip?uiInfo(tip):'')+(sub?'<small>'+sub+'</small>':'')+'</span>'+rest+'</div>'; }
if(UION)DBUILD.market=function(){ clampQ('wool'); clampQ('yarn'); clampQ('cloth'); var buy=UIS.shop==='buy', od=loanOverdue(), rows='', cap=S.items.length+' / '+FOODCAP;
  function qr(p,nm,sub,tip,b){ return uiRow(p,nm,sub,tip,'<span class="upr" data-bind="pr:'+p+'"></span>'+uiStep(p)+'<span class="utot" data-bind="cost:'+p+'"></span>'+b,'q'); }
  if(buy){ rows+=qr('wool','Шерсть',T2('в сумке: ','in the bag: ')+S.wool,T2('Из 2 шерсти выходит 1 пряжа. Цена меняется каждый день.','2 wool make 1 yarn. The price changes every day.'),'<button class="btn pri" data-act="buy" data-dis="buy:wool">Купить</button>');
    if(S.rep.fence)rows+=uiRow('sheep',T2('Овца','Sheep'),T2('во дворе: ','in the yard: ')+S.sheep+'/'+SHEEPMAX,T2('Стригите их во дворе раз в день: до '+SHEEPWOOL+' шерсти с овцы за точную стрижку.','Shear them in the yard once a day: up to '+SHEEPWOOL+' wool per sheep for a clean cut.'),'<span class="upr">'+fmt(SHEEPCOST)+'</span><button class="btn pri" data-act="sheep" data-dis="sheep">Купить</button>');
    KITFOOD.forEach(function(k){ var f=FOODS[k]; rows+=uiRow(k,f.n+' (набор)',T2('у вас: ','you have: ')+freshOf(k,true).length,T2('Продукты для готовки дома, на печи. ','Ingredients to cook at home, on the stove. ')+f.d,'<span class="upr">'+fmt(f.kit)+'</span><button class="btn" data-act="kit" data-k="'+k+'" data-n="1" data-dis="kit:'+k+'|1">×1</button><button class="btn" data-act="kit" data-k="'+k+'" data-n="5" data-dis="kit:'+k+'|5">×5 · '+fmt(f.kit*5)+'</button>'); });
    Object.keys(TRINK).forEach(function(k){ var t=TRINK[k], who=t.L.filter(function(x){return relOf(x).m;}).map(npcName), n=S.items.filter(function(i){return i.t===k;}).length; rows+=uiRow(k,t.n,T2('подарок · у вас: ','a gift · you have: ')+n,(who.length?'любят: '+who.join(', '):'Вы ещё не знаете, кому это понравится')+'. '+T2('Не портится. Тому, кто такое любит, подарок запомнится: +6 к отношениям.','It does not spoil. Someone who loves it will remember the gift: +6 to the relationship.'),'<span class="upr">'+fmt(t.p)+'</span><button class="btn pri" data-act="trbuy" data-k="'+k+'" data-dis="trbuy:'+k+'">Купить</button>'); });
  } else { ['yarn','cloth'].forEach(function(p){ rows+=qr(p,p==='yarn'?'Пряжа':'Ткань',S.stock[p]+' / '+stockCap()+' '+T2('на складе','in stock'),T2('Цена падает с каждой проданной единицей и со временем восстанавливается. Газета в конторе поднимает цены.','The price drops with every unit sold and recovers over time. A newspaper ad at the office raises prices.'),'<button class="btn pri" data-act="sell" data-p="'+p+'" data-dis="sell:'+p+'">Продать</button>'); }); }
  var say_=od?T2('Банк просил передать: пока долг не возвращён, с каждой продажи он берёт 15%.','The bank sent word: until the debt is paid, it takes 15% of every sale.'):buy?T2('Доброго дня! Шерсть свежая, только с холмов.','Good day! The wool is fresh, straight from the hills.'):T2('Продавайте понемногу: с каждой штукой цена падает.','Sell a little at a time: the price drops with every piece.');
  return '<header class="uname"><h2>Торговец на площади</h2></header><button class="ux" data-act="close" aria-label="'+uiActName('close')+'"></button>'+
  '<aside class="ukeep"><div class="ustall"><i class="bg"></i>'+portrait('u_merch',buy||od?'calm':'happy','um')+'<i class="fg"></i></div><p class="usay'+(od?' bad':'')+'">'+say_+'</p><div class="upurse"><i class="ic s i-coin"></i><span data-bind="money"></span></div></aside>'+
  '<div class="ugoods"><div class="ustabs"><button class="ustab'+(buy?' on':'')+'" data-ui="shop" data-k="buy">'+T2('Купить','Buy')+'</button><button class="ustab'+(buy?'':' on')+'" data-ui="shop" data-k="sell">'+T2('Продать','Sell')+'</button><span class="ucap">'+(buy?T2('мест в сумке: ','bag: ')+cap:'')+'</span></div><div class="uwares uscr">'+rows+'</div></div>'; };

/* ---- talk ---- */
var UITY={key:'',t0:0,n:0,len:0};
function uiOpt(at,t,dis,ic){ return '<button class="uopt" '+at+(dis?' disabled':'')+'>'+(ic?'<i class="ic s i-'+ic+'"></i>':'')+t+'</button>'; }
function uiTalk(k,nm,role,mood,line,log,opts,side,panel){ return '<header class="uname"><h2>'+nm+'</h2><span>'+role+'</span></header><button class="ux" data-act="close" aria-label="'+uiActName('close')+'"></button><div class="utmain"><p id="utext" class="utext" data-line="'+esq(line)+'"></p>'+(log?'<div class="ulog">'+log+'</div>':'')+(panel||'')+'<div class="uopts">'+opts+'</div></div><aside class="utside"><span class="upf">'+portrait(k,mood,'fp')+'</span>'+side+'</aside>'; }
function uiAsOpts(h){ return h.replace(/<div class="row"[^>]*>|<\/div>/g,'').replace(/<button class="btn[^"]*"/g,'<button class="uopt"'); }
if(UION)DBUILD.npc=function(){ if(NSEL==='richard')return uiOld(dRival()); var k=NSEL, d=NPCI[k], r=relOf(k), l=relLevel(k), done=r.td===S.day, o='', panel='', lb=loveBox(k), lsp='';
  if(UIS.gift){ panel='<div class="ugifts">'+giftBtns(k).replace(/class="btn"/g,'class="uslotb"')+'</div>'; o=uiOpt('data-ui="gift"',T2('Назад','Back'),0,'back'); }
  else if(UIS.about){ panel='<div class="uabout">'+(likesLine(k)||'<p class="dim">'+T2('Подружитесь, чтобы узнать вкусы.','Become friends to learn their tastes.')+'</p>')+bonusHtml(k)+'</div>'; o=uiOpt('data-ui="about"',T2('Назад','Back'),0,'back'); }
  else { var mm=lb.match(/<div class="speech"[^>]*>([\s\S]*?)<\/div>/); if(mm){ lsp='<p class="ulove">'+mm[1]+'</p>'; lb=lb.replace(mm[0],''); } var pp=lb.match(/<p[\s\S]*?<\/p>/g)||[]; pp.forEach(function(x){ lb=lb.replace(x,''); lsp+=x; });
    o=uiOpt('data-act="talk" data-k="'+k+'"',done?'Сегодня уже говорили':'Поговорить',done,'talk')+uiOpt('data-ui="gift"',T2('Подарить…','Give a gift…')+(r.gd===S.day?' · '+T2('сегодня уже дарили','already given today'):''),0,'gift')+uiAsOpts(specialBtns(k))+uiAsOpts(lb)+uiOpt('data-ui="about"',T2('Что вы уже знаете','What you know so far'),0,'info')+uiOpt('data-act="close"',T2('Попрощаться','Say goodbye'),0,'x'); panel=lsp; }
  return uiTalk(k,npcName(k),L2(d.r),NMOOD,'«'+NLINE+'»',NLOG,o,uiHearts(k)+'<b class="urel">'+REL_N[l]+'</b>',panel); };
/* rival and inventors: take their ready markup apart and pour it into the same frame */
function uiOld(h){ var d=document.createElement('div'); d.innerHTML=h; var im=d.querySelector('img'), h2=d.querySelector('h2'), sm=h2.querySelector('small'), role=sm?sm.textContent.replace(/^\s*·\s*/,''):'', sp=d.querySelector('.speech'), line=sp.textContent, btns='', rest=''; if(sm)sm.remove(); var nm=h2.textContent.trim(); d.querySelector('.dhead').remove(); sp.remove(); im.className='fp'; im.remove();
  [].forEach.call(d.querySelectorAll('button'),function(b){ b.className='uopt'; btns+=b.outerHTML; b.remove(); }); [].forEach.call(d.querySelectorAll('.npcmain>p'),function(q){ if(q.textContent.trim())rest+=q.outerHTML; });
  return '<header class="uname"><h2>'+nm+'</h2><span>'+role+'</span></header><button class="ux" data-act="close" aria-label="'+uiActName('close')+'"></button><div class="utmain"><p id="utext" class="utext" data-line="'+esq(line)+'"></p><div class="ulog">'+rest+'</div><div class="uopts">'+btns+uiOpt('data-act="close"',T2('Попрощаться','Say goodbye'),0,'x')+'</div></div><aside class="utside"><span class="upf">'+im.outerHTML+'</span></aside>'; }
if(UION){ var uiInvT=DBUILD.invtalk; DBUILD.invtalk=function(){ var h=uiInvT(); return h.indexOf('speech')<0?h:uiOld(h); }; }
function uiType(now){ var e=document.getElementById('utext'); if(!e)return; var L=e.dataset.line, key=DLG+NSEL+L; if(UITY.key!==key){ UITY.key=key; UITY.t0=now; UITY.len=L.length; UITY.n=-1; } var n=UICALM?L.length:Math.min(L.length,Math.floor((now-UITY.t0)/1000*48)); if(n===UITY.n&&e.firstChild)return; UITY.n=n;
  if(!e.firstChild){ e.appendChild(document.createElement('span')); var g=document.createElement('span'); g.className='gh'; e.appendChild(g); } e.firstChild.textContent=L.slice(0,n); e.lastChild.textContent=L.slice(n); }
function uiTyping(){ return !!document.getElementById('utext')&&UITY.n<UITY.len; }
function uiTypeAll(){ UITY.t0=-1e9; }

/* ---- notices: a stack in the lower left corner ---- */
var UITOAST=[];
function uiToast(m){ var b=document.getElementById('uitoasts'); if(!b)return; m=tx(m); var key=m.replace(/[^A-Za-zА-Яа-я0-9]/g,'').slice(0,16), now=Date.now(); UITOAST=UITOAST.filter(function(t){ if(t.key===key&&now-t.t<1500){ t.e.remove(); return false; } return t.e.parentNode; });
  while(UITOAST.length>2)UITOAST.shift().e.remove(); var ic=/★|♥/.test(m)?'star':/£|Куплен|Продан|кредит|банк|Bought|Sold|loan|bank/i.test(m)?'coin':/Задача|Task/.test(m)?'tasks':/нельзя|нет |Нужно|поздно|закрыт|cannot|need|late|closed/i.test(m)?'info':'bell';
  var e=document.createElement('div'); e.className='utoast'; e.setAttribute('role','status'); e.innerHTML='<i class="ic s i-'+ic+'"></i><span></span>'; e.lastChild.textContent=m.replace(/^★\s*/,''); b.appendChild(e); UITOAST.push({e:e,key:key,t:now}); setTimeout(function(){ e.classList.add('out'); setTimeout(function(){ e.remove(); },400); },4200+m.length*22); }
function say(m){ if(UION){ uiToast(m); return; } var e=document.getElementById('hint'); e.className='hint'; e.textContent=tx(m); e.hidden=false; clearTimeout(say.t); say.t=setTimeout(function(){ if(!M){e.hidden=true;} },3500); }
function note(m){ S.log.unshift({d:S.day,m:m}); S.log=S.log.slice(0,30); renderLog(); if(UION&&!SKIPPING&&!PENDING&&(MODE==='walk'||(DLG&&DLG!=='title'&&DLG!=='summary')))uiToast(m); }

/* ---- slot bar, tools, clock, flask, plate over the hero ---- */
function uiStrip(b){ var sm=b.querySelector('small'), im=b.querySelector('.ti'), k=b.dataset.k||b.dataset.act, bare=b.cloneNode(true), q=bare.querySelector('small'); if(q)q.remove(); var nm=bare.textContent.trim(), sub=sm?sm.textContent.trim():'';
  var d=DEF[k], g=GD[k]; b.dataset.tip=nm+(d?' · '+sub:'')+(d&&d.hint?'. '+tx(d.hint):g&&d?'. '+tx(g.short).replace(/^[^:]*: ?/,'').replace(/^./,function(c){return c.toUpperCase();}):sub&&!d?'. '+sub:''); b.setAttribute('aria-label',nm); b.classList.add('uslot'); if(k==='rot'){ b.dataset.key='R'; b.dataset.tip=nm.replace(/\s*\(R\)/,''); }
  b.innerHTML=im?im.outerHTML:'<i class="ic i-'+(k==='select'?'hand':k==='erase'?'hammer':k==='rot'?'rot':'help')+'"></i>'; if(sm&&(im||k==='rot')){ if(im&&/£/.test(sub))sm.textContent=sub.replace(/\.00$/,''); else if(im){ sm.textContent=''; b.insertAdjacentHTML('beforeend','<i class="ic s i-lock lk"></i>'); } b.appendChild(sm); } }
function uiTools(){ var fab=P.sc==='factory'; document.body.classList.toggle('infab',fab); [].forEach.call(document.querySelectorAll('#tools .tool'),function(b){ if(!b.classList.contains('uslot'))uiStrip(b); }); uiPage(); }
function uiPage(){ document.body.classList.toggle('uitoolpg',P.sc==='factory'&&UIS.page==='tools'); }
function uiHud(){ var k=Math.round(Math.max(0,Math.min(1,S.dayT/DAY))*60)/60, s=calInfo(S.day).s, o=k.toFixed(3)+','+s, c=document.getElementById('uidial'); if(c&&o!==UISKY){ UISKY=o; var g=c.getContext('2d'); g.clearRect(0,0,46,46); g.drawImage(spxPx('v_dial',0,o).canvas(),0,0); var se=document.getElementById('uisea'); if(se)se.className='sea s'+s; }
  var f=document.getElementById('uien'); if(f){ var e=Math.max(0,Math.min(1,S.en/enMax())), i=f.querySelector('i'), h=Math.round(e*52); if(i.dataset.h!==String(h)){ i.dataset.h=h; i.style.setProperty('--h',h); i.className=e>0.5?'g':e>0.2?'y':'r'; f.classList.toggle('low',e<=0.2); } }
  if(uiHud.l!==LANG){ uiHud.l=LANG; [].forEach.call(document.querySelectorAll('#uitray [data-act]'),function(b){ var n=uiActName(b.dataset.act); b.setAttribute('aria-label',n); b.querySelector('.lb').textContent=n; }); [].forEach.call(document.querySelectorAll('.uflip'),function(b){ var n=b.closest('.lcol')?T2('Вещи и окна','Bag and windows'):T2('Инструменты','Tools'); b.setAttribute('aria-label',n); b.dataset.tip=n; }); [['ok','Поставить','Place'],['rot','Повернуть','Rotate'],['no','Отмена','Cancel']].forEach(function(q){ var e=document.querySelector('#fconf [data-f='+q[0]+']'); if(e)e.setAttribute('aria-label',T2(q[1],q[2])); }); }
  var mk=document.querySelector('#uitray [data-act=markets]'); if(mk)mk.hidden=!uiMkOpen(); var bd=document.getElementById('uibadge'), n=skFree(); if(bd){ bd.hidden=n<=0; if(bd.textContent!==String(n))bd.textContent=n; }
  var tl=document.getElementById('tools'); if(tl)document.querySelector('.lcol').classList.toggle('ovf',tl.scrollWidth>tl.clientWidth+4); }
function uiPrompt(){ var e=document.getElementById('prompt'); if(!e||e.hidden)return; if(/^\[E\] /.test(e.textContent)&&!e.querySelector('kbd')){ var t=e.textContent.slice(4); e.innerHTML='<kbd>E</kbd><span></span>'; e.lastChild.textContent=t; }
  var r=cvs.getBoundingClientRect(), st=document.getElementById('stage').getBoundingClientRect(), k=r.width/VW, w=e.offsetWidth, h=e.offsetHeight, x=(P.x-camX)*k+r.left-st.left, y=(P.y-camY-35)*k+r.top-st.top, X=Math.max(6,Math.min(st.width-w-6,x-w/2)), Y=Math.max(6,y-h); e.style.transform='translate('+Math.round(X)+'px,'+Math.round(Y)+'px)'; e.style.setProperty('--tx',Math.round(Math.max(16,Math.min(w-16,x-X)))+'px'); }
/* ---- small plates with names, keys and long descriptions ---- */
var UITIP=null, UITT=0;
function uiTipShow(b){ var t=document.getElementById('uitip'); if(!t||(DLG&&(b.id==='uiclk'||b.id==='uien')))return; var s=b.dataset.tip, k=b.dataset.key; if(b.dataset.act&&!s)s=uiActName(b.dataset.act); if(b.id==='uiclk')s=calStr()+' · '+T2('День ','Day ')+(S.day+1); if(b.id==='uien')s=T2('Энергия: ','Energy: ')+Math.round(S.en)+' / '+enMax(); if(!s){ uiTipHide(); return; } UITIP=b; t.hidden=false; t.innerHTML='<span></span>'+(k&&!TOUCH?'<kbd>'+k+'</kbd>':''); t.firstChild.textContent=tx(s);
  var r=b.getBoundingClientRect(), st=document.getElementById('stage').getBoundingClientRect(), w=t.offsetWidth, h=t.offsetHeight, x=r.left-st.left+r.width/2-w/2, y=r.top-st.top-h-8; if(y<4)y=r.bottom-st.top+8; if(b.id==='uiclk'||b.id==='uien'){ x=r.left-st.left-w-8; y=r.top-st.top+r.height/2-h/2; } t.style.left=Math.round(Math.max(6,Math.min(st.width-w-6,x)))+'px'; t.style.top=Math.round(Math.max(6,Math.min(st.height-h-6,y)))+'px'; }
function uiTipHide(){ UITIP=null; var t=document.getElementById('uitip'); if(t)t.hidden=true; }
function uiFrame(now){ uiTitleBg(now); var mn=MODE==='mini', dl=!!DLG&&DLG!=='title', np=DLG==='npc'||DLG==='invtalk', st=(mn?1:0)+(dl?2:0)+(np?4:0); if(st!==uiFrame.st){ uiFrame.st=st; var c=document.body.classList; c.toggle('inmini',mn); c.toggle('indlg',dl); c.toggle('innpc',np); uiTipHide(); if(dl){ var od=Date.now()-400; UITOAST=UITOAST.filter(function(q){ if(q.t<od){ q.e.remove(); return false; } return true; }); } }
  uiType(now); uiPrompt(); if(UITIP&&(!UITIP.isConnected||!UITIP.offsetParent))uiTipHide(); if(now-UITBT>200){ UITBT=now; uiHud(); uiMode(); if((P.sc==='factory')!==document.body.classList.contains('infab'))uiTools(); } requestAnimationFrame(uiFrame); }
if(UION){ requestAnimationFrame(uiFrame);
  document.addEventListener('pointerover',function(e){ if(e.pointerType==='touch')return; var b=e.target.closest&&e.target.closest('[data-tip],#uitray [data-act],#uiclk,#uien'); if(b!==UITIP){ if(b)uiTipShow(b); else uiTipHide(); } });
  document.addEventListener('focusin',function(e){ var b=e.target.closest&&e.target.closest('[data-tip],#uitray [data-act]'); if(b&&b.matches(':focus-visible'))uiTipShow(b); });
  document.addEventListener('pointerdown',function(e){ if(uiTyping()&&e.target.closest('.utalk')&&!e.target.closest('button'))uiTypeAll(); if(e.pointerType==='touch'&&!(e.target.closest('[data-ui=info]')))uiTipHide(); });
  document.addEventListener('click',function(e){ var b=e.target.closest('[data-ui]'), a=e.target.closest('.tool,#uien,#uiclk');
    if(a&&TOUCH&&!e.target.closest('[data-act=speed]')){ setTimeout(function(){ uiTipShow(a); clearTimeout(UITT); UITT=setTimeout(uiTipHide,2600); },0); }
    if(!b)return; var u=b.dataset.ui, k=b.dataset.k; if(u==='info'){ if(TOUCH&&UITIP===b)uiTipHide(); else uiTipShow(b); return; }
    if(u==='flip'){ UIS.page=UIS.page==='tools'?'menu':'tools'; uiPage(); uiTipHide(); return; } if(u==='tsc'){ var tl=document.getElementById('tools'); tl.scrollBy({left:(+k)*tl.clientWidth*0.8,behavior:UICALM?'auto':'smooth'}); return; }
    if(u==='sel')UIS.inv=k; else if(u==='folk')UIS.folk=k; else if(u==='shop')UIS.shop=k; else if(u==='gift')UIS.gift=UIS.gift?0:1; else if(u==='about')UIS.about=UIS.about?0:1; uiTipHide(); renderDlg(); });
  document.getElementById('tools').addEventListener('wheel',function(e){ if(!e.deltaX&&e.deltaY){ this.scrollLeft+=e.deltaY; e.preventDefault(); } },{passive:false});
  var UIKEY={KeyJ:'folk',KeyK:'skills',KeyL:'diary',KeyO:'tasks',KeyN:'news',KeyM:'markets',KeyP:'menu',Tab:'inv'};
  document.addEventListener('keydown',function(e){ var t=e.target; if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||(t&&/^(INPUT|TEXTAREA)$/.test(t.tagName)))return; var c=e.code, stop=function(){ e.preventDefault(); e.stopPropagation(); };
    if(DLG==='npc'||DLG==='invtalk'){ var os=[].filter.call(document.querySelectorAll('.uopts .uopt'),function(o){return !o.disabled;}), i=os.indexOf(document.activeElement);
      if(c==='KeyE'||c==='Space'||c==='Enter'){ stop(); if(uiTyping())uiTypeAll(); else if(i>=0)os[i].click(); else if(os[0])os[0].focus(); return; }
      if(c==='ArrowDown'||c==='KeyS'||c==='ArrowUp'||c==='KeyW'){ stop(); var n=c==='ArrowDown'||c==='KeyS'?1:-1; if(os.length)os[(i<0?(n>0?0:os.length-1):(i+n+os.length)%os.length)].focus(); return; }
      var m=/^Digit([1-9])$/.exec(c); if(m&&os[m[1]-1]){ stop(); os[m[1]-1].click(); } return; }
    var to=UIKEY[c]; if(!to||(to==='markets'&&!uiMkOpen())||!S)return; if(DLG===to){ stop(); closeDlg(); } else if((MODE==='walk'&&!DLG&&!FADE)||UIBOOK.indexOf(DLG)>=0||DLG==='news'||DLG==='markets'){ stop(); openDlg(to); } },true);
}
