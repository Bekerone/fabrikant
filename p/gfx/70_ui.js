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
function uiURL(c,k){ if(typeof c==='string')c=spx.apply(null,c.split('|')); k=k||1; var d=document.createElement('canvas'); d.width=c.width*k; d.height=c.height*k; var g=d.getContext('2d'); g.imageSmoothingEnabled=false; g.drawImage(c,0,0,d.width,d.height); return d.toDataURL(); }

/* ---- hand the pictures to the stylesheet ---- */
function uiInstall(){ var st=document.documentElement.style, set=function(n,spec,k){ st.setProperty('--u-'+n,'url('+uiURL(spec,k||2)+')'); };
  ['dlg','hud','port','card','sel','item','speech','slot','btn','tab','tip','in','pill','round','joy','knob','leather','parch','plank','orn'].forEach(function(n){ set(n,'ui_'+n); });
  set('slotg','ui_slot|0|gold'); set('sloto','ui_slot|0|ok'); ['hover','down','pri','prih','prid','on','off'].forEach(function(o){ set('btn-'+o,'ui_btn|0|'+o); }); set('tab-on','ui_tab|0|on'); set('inf','ui_in|0|f');
  set('pill-d','ui_pill|0|down'); set('round-d','ui_round|0|down'); ['ok','no','rot'].forEach(function(o){ set('m-'+o,'ui_mini|0|'+o); }); [0,1,2].forEach(function(i){ set('medal'+i,'ui_medal|'+i); }); ['done','cur','lock'].forEach(function(o){ set('dot-'+o,'ui_dot|0|'+o); });
  Object.keys(UIIC).forEach(function(o){ set('i-'+o,'ui_ic|0|'+o); });
  var css=document.getElementById('uicss'); css.media='all'; document.body.classList.add('uipx'); }
var UION=false; try{ uiInstall(); UION=true; }catch(e){ UION=false; }

/* ---- dialogs: same content, plus a class per window, kept scroll position and pixel pictures ---- */
var UILAST='';
function uiMode(){ var t=UION&&DLG==='title'; document.body.classList.toggle('titlemode',t); }
function renderDlg(){ var d=document.getElementById('dlg'); if(!DLG||!DBUILD[DLG]){d.hidden=true;uiMode();return;}
  var ob=d.querySelector('.dbox'), keep=UILAST===DLG&&!d.hidden, sc=ob&&keep?ob.scrollTop:0, pgs=keep?[].map.call(d.querySelectorAll('.bkpg'),function(e){return e.scrollTop;}):[], sd=keep?d.scrollTop:0;
  d.hidden=false; d.className=((DLG==='npc'||DLG==='invtalk')?'dlg npcmode':DLG==='diary'?'dlg bookmode':'dlg')+' d-'+DLG; d.innerHTML=tx('<div class="dbox">'+DBUILD[DLG]()+'</div>'); UILAST=DLG; uiMode(); if(UION)uiDecor(d); update();
  var b=d.querySelector('.dbox'); if(b&&sc)b.scrollTop=sc; if(sd)d.scrollTop=sd; [].forEach.call(d.querySelectorAll('.bkpg'),function(e,i){ if(pgs[i])e.scrollTop=pgs[i]; }); }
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
function uiSky(){ var c=document.getElementById('uisky'); if(!c||!c.offsetParent)return; var k=Math.round(Math.max(0,Math.min(1,S.dayT/DAY))*90)/90, s=calInfo(S.day).s, o=k.toFixed(3)+','+s; if(o===UISKY)return; UISKY=o; var g=c.getContext('2d'), pic=spxPx('ui_sky',0,o).canvas(); g.clearRect(0,0,c.width,c.height); g.drawImage(pic,0,0); }
function uiTitleBg(now){ var c=document.getElementById('titlebg'); if(!c)return; if(DLG!=='title'){ return; }
  var st=document.getElementById('stage'), W=st.clientWidth, H=st.clientHeight, k=Math.max(2,Math.round(Math.min(H/200,W/160))), w=Math.ceil(W/k), h=Math.ceil(H/k); if(c.width!==w||c.height!==h){ c.width=w; c.height=h; c.style.width=w*k+'px'; c.style.height=h*k+'px'; }
  var g=c.getContext('2d'), t=UICALM?8:now/1000; g.imageSmoothingEnabled=false; if(typeof drawTitleBg==='function')drawTitleBg(g,w,h,t); else uiStubBg(g,w,h,t); }
function uiStubBg(g,w,h,t){ var b=['#4f9ad8','#6fb6e4','#97d0ec','#c8ebf0'],i,x; for(i=0;i<4;i++){ g.fillStyle=b[i]; g.fillRect(0,Math.round(h*i/4*0.8),w,h); } g.fillStyle=RP.leaf[4]; for(x=0;x<w;x++){ var y=Math.round(h*0.76+5*Math.sin(x/37)+3*Math.sin(x/13)); g.fillRect(x,y,1,h); } g.fillStyle=RP.leaf[3]; for(x=0;x<w;x++){ y=Math.round(h*0.86+4*Math.sin(x/29+2)); g.fillRect(x,y,1,h); }
  g.fillStyle='#fffdf4'; for(i=0;i<5;i++){ x=Math.round((i*83+t*(2+i%3))%(w+60))-40; y=8+(i*37)%Math.round(h*0.4); g.fillRect(x,y+2,34,5); g.fillRect(x+6,y,18,8); } }
var UICALM=false; try{ var uiMq=matchMedia('(prefers-reduced-motion:reduce)'); UICALM=uiMq.matches; uiMq.addEventListener('change',function(e){ UICALM=e.matches; }); }catch(e){}
function uiFrame(now){ uiTitleBg(now); var mn=MODE==='mini'; if(mn!==uiFrame.mn){ uiFrame.mn=mn; document.body.classList.toggle('inmini',mn); } if(now-UITBT>250){ UITBT=now; uiSky(); uiMode(); document.body.classList.toggle('infab',P.sc==='factory'); var tl=document.querySelector('.hud.tl'), lc=document.querySelector('.lcol'); if(tl&&lc){ var v=(tl.offsetTop+tl.offsetHeight+6)+'px'; if(lc.style.getPropertyValue('--tlh')!==v)lc.style.setProperty('--tlh',v); } } requestAnimationFrame(uiFrame); }
if(UION)requestAnimationFrame(uiFrame);

/* ---- factory palette: wrap the bare name in a span so that it can be laid out; keep the placement bar inside the stage ---- */
if(UION){ var uiRT=renderTools; renderTools=function(){ uiRT(); document.body.classList.toggle('infab',P.sc==='factory');
    [].forEach.call(document.querySelectorAll('#tools .tool'),function(b){ if(b.querySelector('.tn'))return; var h=b.querySelector('.tlb')||b, n; [].slice.call(h.childNodes).forEach(function(q){ if(q.nodeType===3&&q.nodeValue.trim())n=q; }); if(n){ var s=document.createElement('span'); s.className='tn'; h.insertBefore(s,n); s.appendChild(n); } }); };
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
window.addEventListener('resize',function(){ var m=UION&&document.querySelector('#dlg .mkmap'); if(m)uiMapLabels(m); });
