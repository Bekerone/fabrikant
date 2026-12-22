/* ---------- villagers: graph, locations, daily schedules ---------- */
var NODES={
  A:[7,11],B:[7,15],a0:[13,15],C:[17,15],D:[30,15],E:[35,15],F:[46,15],G:[46,11],M:[30,13],Q:[30,12],K:[26,12],L:[34,12],SH:[17,11],
  a1:[13,20],a2:[13,25],a3:[13,26],a4:[13,34],a5:[13,42],CF:[7,26],
  h1b:[19,25],h1:[19,24],h2:[27,25],H:[35,20],b2:[35,25],I:[35,26],N:[44,26],b3:[35,34],b4:[35,42],
  h3:[19,34],h4b:[28,34],h4:[28,33],w1:[46,34],wk:[49,34],gt:[46,38],p1:[46,40],p2:[49,41],p3:[45,40],
  sc:[6,42],dr:[19,42],mt:[39,42],
  U:[52,15],LW:[52,12],BN:[52,10],RF:[29,42]
};
var EDGES=[['A','B'],['B','a0'],['a0','C'],['C','D'],['D','E'],['E','F'],['F','G'],['D','M'],['M','Q'],['Q','K'],['Q','L'],['C','SH'],
  ['a0','a1'],['a1','a2'],['a2','a3'],['a3','a4'],['a4','a5'],['a3','CF'],
  ['a2','h1b'],['h1b','h1'],['h1b','h2'],['h2','b2'],['E','H'],['H','b2'],['b2','I'],['I','N'],['I','b3'],['b3','b4'],
  ['a4','h3'],['h3','h4b'],['h4b','h4'],['h4b','b3'],['b3','w1'],['w1','wk'],['w1','gt'],['gt','p1'],['p1','p2'],['p1','p3'],
  ['a5','sc'],['a5','dr'],['dr','RF'],['RF','b4'],['b4','mt'],
  ['F','U'],['U','LW'],['LW','BN']];
var NB={}; EDGES.forEach(function(e){(NB[e[0]]=NB[e[0]]||[]).push(e[1]);(NB[e[1]]=NB[e[1]]||[]).push(e[0]);});
/* location: node, facing (0 down,1 up,2 right,3 left), in = hidden (inside a building), ox/oy pixel offset */
var LOC={
  H1:{n:'h1',d:1,in:1},H2:{n:'h2',d:1,in:1},H3:{n:'h3',d:1,in:1},H4:{n:'h4',d:1,in:1},
  CFin:{n:'CF',d:1,in:1},CFd:{n:'CF',d:0},SC:{n:'sc',d:1,in:1},SCd:{n:'sc',d:0},DR:{n:'dr',d:1,in:1},DRd:{n:'dr',d:0},
  MT:{n:'mt',d:1,in:1},MTd:{n:'mt',d:0},WK:{n:'wk',d:1,in:1},WKd:{n:'wk',d:0},
  SHd:{n:'SH',d:0},OF:{n:'G',d:0},BD:{n:'L',d:1},SQ_K:{n:'K',d:0},SQ_Q:{n:'Q',d:0},SQ_M:{n:'M',d:2},
  RFin:{n:'RF',d:1,in:1},RFd:{n:'RF',d:0},HOME:{n:'A',d:0,in:1},BN:{n:'BN',d:2,ox:1,oy:-5,sit:1,ax:841,ay:146},LW:{n:'LW',d:2},GT:{n:'p1',d:0},P1:{n:'p3',d:2},P2:{n:'p2',d:3}
};
var LITB={H1:['john','sarah'],H2:['william','eliza'],H3:['henry','jane'],H4:['thomas','anna'],CFin:['mary','charles','rose'],SC:['ella'],DR:['james'],MT:['marta'],WK:['edward'],RFin:['richard']};
var SCHED={
  richard:[[6,'RFin'],[8,'RFd'],[9,'SHd'],[11,'SQ_K'],[12.5,'CFd'],[13.5,'LW'],[16,'RFd'],[18,'RFin']],
  john:[[6,'H1'],[8,'SHd'],[12,'CFd'],[13,'SHd'],[17.5,'SQ_K'],[19,'H1']],
  sarah:[[6,'H1'],[9,'SQ_K'],[11,'SQ_M'],[14,'CFd'],[16,'LW'],[18,'H1']],
  william:[[6,'H2'],[8,'OF'],[12.5,'SQ_Q'],[13.5,'OF'],[18,'BD'],[19.5,'H2']],
  eliza:[[6,'H2'],[7,'LW'],[12,'SQ_Q'],[13,'LW'],[17,'H2']],
  henry:[[6,'H3'],[8,'BD'],[12,'SQ_K'],[13,'BD'],[17,'SQ_M'],[19,'H3']],
  jane:[[6,'H3'],[12,'SQ_Q'],[14,'H3'],[18,'SQ_M'],[19.5,'H3']],
  anna:[[6,'H4'],[8,'GT'],[12,'H4'],[13,'SQ_K'],[17,'GT'],[19,'H4']],
  thomas:[[6,'H4'],[7,'P2'],[12,'H4'],[13,'P2'],[18,'H4']],
  charles:[[6,'CFin'],[8,'BN'],[12,'CFd'],[13,'BN'],[17,'CFin']],
  mary:[[6,'CFin'],[8,'CFd'],[11,'CFin'],[14,'CFd'],[17,'CFin']],
  rose:[[6,'CFin'],[9,'LW'],[13,'CFd'],[14,'SQ_Q'],[18,'CFin']],
  ella:[[6,'SC'],[8,'SCd'],[9,'SC'],[13,'SQ_K'],[15,'SCd'],[17,'SC']],
  edward:[[6,'WK'],[7,'WKd'],[12,'P1'],[13,'WKd'],[18,'BN'],[20,'WK']],
  james:[[6,'DR'],[8,'DRd'],[12,'GT'],[13,'DRd'],[16,'SQ_K'],[18,'DR']],
  marta:[[6,'MT'],[7,'MTd'],[12,'MT'],[13,'P1'],[17,'MTd'],[19,'MT']]
};
function curHour(){ return 6+S.dayT/DAY*18; }
function schedJit(k){ var a=0,i; for(i=0;i<k.length;i++)a=(a*31+k.charCodeAt(i))%97; return ((a%9)-4)*0.18; }
function schedLoc(k,h){ if(S.love&&S.love.p===k&&homeActive())return 'HOME'; var s=SCHED[k], r=s[0][1]; h-=schedJit(k); for(var i=0;i<s.length;i++)if(h>=s[i][0])r=s[i][1]; return r; }
function nodePos(nm){ var p=NODES[nm]; return [p[0]*T+8,p[1]*T+14]; }
function locPos(l,idx){ var L=LOC[l]; if(L.ax)return [L.ax,L.ay+(idx%2)*10]; var p=nodePos(L.n), ox=L.ox!==undefined?L.ox:((idx*7)%7-3)*8, oy=L.oy!==undefined?L.oy:((idx*5)%5-2)*6; return [p[0]+(L.in?0:ox),p[1]+(L.in?0:oy)]; }
function bfs(a,b){
  if(a===b)return [];
  var prev={},q=[a],seen={}; seen[a]=1;
  while(q.length){ var c=q.shift(); if(c===b)break; (NB[c]||[]).forEach(function(k){ if(!seen[k]){seen[k]=1;prev[k]=c;q.push(k);} }); }
  if(!seen[b])return [];
  var path=[],c2=b; while(c2!==a){path.unshift(c2);c2=prev[c2];} return path;
}
var NPCS=[], NDAY=-1, NLAST=-99;
function initNpcs(){
  NPCS=[];
  if(P.sc==='village'&&!canStand(getScene('village'),P.x,P.y)){ P.x=120; P.y=174; }
  NPCDEF.forEach(function(def,i){
    if(def.k==='richard'&&S.riv&&S.riv.bought)return;
    APS['n_'+def.k]=def.ap;
    NPCS.push({id:'n_'+def.k,key:def.k,name:def.n[0],idx:i,x:0,y:0,d:0,w:0,at:'A',to:null,path:[],loc:'',hid:false,wait:0});
  });
  snapNpcs();
}
function snapNpcs(){
  var h=curHour(); NDAY=S.day;
  NPCS.forEach(function(n){
    var l=schedLoc(n.key,h), L=LOC[l], p=locPos(l,n.idx);
    n.loc=l; n.at=L.n; n.to=null; n.path=[]; n.x=p[0]; n.y=p[1]; n.d=L.d; n.w=0; n.hid=!!L.in; n.wait=0;
  });
}
function updateNpcs(dt){
  if(!NPCS.length)initNpcs();
  if(S.day!==NDAY||S.t-NLAST>3)snapNpcs(); NLAST=S.t;
  var h=curHour();
  NPCS.forEach(function(n){
    if(DLG==='npc'&&NSEL===n.key&&!n.hid&&P.sc==='village'){ var fx=P.x-n.x, fy=P.y-n.y; n.w=0; n.d=Math.abs(fx)>Math.abs(fy)?(fx>0?2:3):(fy>0?0:1); P.d=Math.abs(fx)>Math.abs(fy)?(fx>0?3:2):(fy>0?1:0); P.w=0; return; }
    var want=schedLoc(n.key,h);
    if(want!==n.loc&&!n.to){
      n.loc=want; var L=LOC[want]; n.path=bfs(n.at,L.n);
      if(n.hid&&n.path.length){ n.hid=false; var q=nodePos(n.at); n.x=q[0]; n.y=q[1]; }
      if(!n.path.length){ var p=locPos(want,n.idx); n.x=p[0]; n.y=p[1]; n.d=L.d; n.hid=!!L.in; n.w=0; }
    }
    if(!n.to&&n.path.length)n.to=n.path.shift();
    if(!n.to){ n.w=0; return; }
    var last=!n.path.length&&n.to===LOC[n.loc].n, t=last?locPos(n.loc,n.idx):nodePos(n.to);
    if(n.hid)n.hid=false;
    var dx=t[0]-n.x, dy=t[1]-n.y, dist=Math.sqrt(dx*dx+dy*dy), sp=(n.idx%3===0?16:21)*dt;
    if(dist<=sp){ n.x=t[0]; n.y=t[1]; n.at=n.to; n.to=null; n.w=0;
      if(!n.path.length&&n.at===LOC[n.loc].n){ var L2=LOC[n.loc]; n.d=L2.d; n.hid=!!L2.in; }
      return; }
    n.x+=dx/dist*sp; n.y+=dy/dist*sp; n.w+=dt*2.2;
    n.d=Math.abs(dx)>Math.abs(dy)?(dx>0?2:3):(dy>0?0:1);
  });
}
function npcNear(){
  var best=null, bd=1e9;
  NPCS.forEach(function(n){ if(n.hid)return; var dx=n.x-P.x, dy=n.y-P.y, d=Math.sqrt(dx*dx+dy*dy); if(d<=22&&d<bd){bd=d;best=n;} });
  if(!best)return null;
  return {label:'Поговорить: '+npcName(best.key),fn:function(){ best.wait=6; openNpc(best.key); }};
}
function homeLit(b){
  var h=curHour(); if(h<18.5||h>=23)return false;
  var res=LITB[b]||[], i;
  for(i=0;i<NPCS.length;i++){ var n=NPCS[i]; if(res.indexOf(n.key)>=0&&n.hid&&n.loc===b)return true; }
  return false;
}
