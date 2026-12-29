/* CRUISE: free driving on the real street grid. The road ahead is laid down block by block, and
   relaid from the next corner when you signal, so any street that meets yours can be turned onto. */
'use strict';
const LOCK=8; /* a corner is settled this many slices (40 m) before you reach it */
const wrapA=a=>a-TAU*Math.round(a/TAU);
/* where the streets run out at the edge of town, and the ramp that is there in life */
const RAMP_DEF=[['14th St','x','91',XY.DT91,['EI','DT'],['VB','DT']],['University Ave','x','91',[-117.3665,33.978],['EI','DT'],['DT','EI']],['Mission Inn Ave','x','91',[-117.366,33.981],['EI','DT'],['DT','EI']],['3rd St','x','91',[-117.3645,33.984],['EI','DT'],['DT','EI']],['Central Ave','x','91',[-117.387,33.955],['DT','VB'],['VB','DT']],['Arlington Ave','x','91',[-117.3872,33.9466],['DT','VB'],['VB','DT']],['Magnolia Ave','z','91',[-117.409,33.9365],['DT','VB'],['VB','DT']],
 ['Market St','-z','60',XY.MK60,['EI','MK'],['ML','MK']],['Main St','-z','60',[-117.3675,34],['EI','MK'],['MK','EI']],['Orange St','-z','60',[-117.3675,34],['EI','MK'],['MK','EI']],
 ['Van Buren Blvd','-x','VB',[-117.4532,33.944],['VB','MF']],['Central Ave','-x','VB',[-117.4532,33.944],['VB','MF']],['Jurupa Ave','-x','VB',[-117.4532,33.944],['VB','MF']]];
/* freeway exits that let you off onto these streets */
const OFFS={'91':{'Mission Inn Ave':'x','14th St':'x','Central Ave':'x','Arlington Ave':'x'},'60':{'Market St':'-z','Main St':'-z'},'215':{'University Ave':'x'}};
const STARTS=[['Downtown','Market St','6th St','14th St'],['Riverside Ave','Riverside Ave','Arlington Ave','Central Ave'],['Magnolia Center','Magnolia Ave','Central Ave','14th St'],['Wood Streets','Palm Ave','Jurupa Ave','14th St']];
const CR={
 edge(nm,k){RIV.init();let b=-1,m=-1e9;RIV.n.forEach((q,i)=>{if(q.e.some(e=>e.nm===nm)){const v=k==='x'?q.x:k==='-x'?-q.x:k==='z'?q.z:-q.z;if(v>m){m=v;b=i}}});return b},
 ramps(){if(!this.rp){this.rp=new Map();for(const [nm,k,f,at,...to] of RAMP_DEF)this.rp.set(this.edge(nm,k),{nm,f,at,to})}return this.rp},
 other:(e,v)=>e.a===v?e.b:e.a,
 /* a point some way down a street, so that a kinked first metre does not fool the compass */
 ahead(v,w,d){const N=RIV.n;let a=v,b=w,g=0;for(let k=0;k<12;k++){g+=Math.hypot(N[b].x-N[a].x,N[b].z-N[a].z);if(g>=d||N[b].e.length!==2)break;const e=N[b].e.find(e=>this.other(e,b)!==a);if(!e)break;const c=this.other(e,b);a=b;b=c}return N[b]},
 opts(u,v){const N=RIV.n,p=this.ahead(v,u,24),q=N[v],h=Math.atan2(q.x-p.x,-(q.z-p.z)),me=(q.e.find(e=>this.other(e,v)===u)||{}).nm;let L=null,S=null,R=null;const all=q.e.map(e=>({e,w:this.other(e,v),ok:!e.one||e.a===v})).filter(o=>o.w!==u&&o.w!==v),use=all.some(o=>o.ok)?all.filter(o=>o.ok):all;
  for(const o of use){const z=this.ahead(v,o.w,26);o.d=wrapA(Math.atan2(z.x-q.x,-(z.z-q.z))-h);o.nm=o.e.nm;o.sc=Math.abs(o.d)-(o.nm===me?.35:0)}
  for(const o of use)if(Math.abs(o.d)<.78&&(!S||o.sc<S.sc))S=o;if(!S)for(const o of use)if(o.nm===me&&Math.abs(o.d)<1.3&&(!S||o.sc<S.sc))S=o;
  for(const o of use){if(o===S)continue;const s=S?o.d-S.d*.5:o.d;if(s<-.3&&(!L||Math.abs(o.d+1.57)<Math.abs(L.d+1.57)))L=o;if(s>.3&&(!R||Math.abs(o.d-1.57)<Math.abs(R.d-1.57)))R=o}
  return{L,S,R}},
 def:o=>o.S||(o.L&&o.R?(o.L.e.art&&!o.R.e.art?o.L:o.R):o.L||o.R),
 /* follow the street from u through v until there is something to decide */
 walk(u,v,min){const N=RIV.n,ns=[v];let d=Math.hypot(N[u].x-N[v].x,N[u].z-N[v].z);for(let k=0;k<90;k++){const rp=this.ramps().get(v);if(rp)return{ns,u,v,d,rp,dead:1};const o=this.opts(u,v),n=this.def(o);if(!n)return{ns,u,v,d,dead:1};if((o.L&&n!==o.L||o.R&&n!==o.R||!o.S)&&d>=min)return{ns,u,v,d,o};d+=n.e.L;u=v;v=n.w;ns.push(v)}return{ns,u,v,d,dead:1}},
 nmOf(a,b){const e=RIV.n[a].e.find(e=>this.other(e,a)===b);return e},
 /* lay road from a point, through the corner at node c, out along w to 40 m short of the next corner */
 piece(st,from,c,w,first){const N=RIV.n,T=st.T,g=this.walk(c,w,first?10:75),X=[],Z=[],E=[],V=[];const add=(x,z,v,e)=>{X.push(x);Z.push(z);V.push(v);if(e)E.push(e)};let pr=c;
  if(first){/* a run-up behind the starting corner, so there is room to choose at once */const q=this.ahead(c,w,30),L=Math.hypot(q.x-N[c].x,q.z-N[c].z)||1,e0=this.nmOf(c,w);add(N[c].x-(q.x-N[c].x)/L*80,N[c].z-(q.z-N[c].z)/L*80,-1);add(N[c].x,N[c].z,-1,e0)}else{add(from[0],from[1],-1);add(N[c].x,N[c].z,c,this.nmOf(st.last.u,c)||N[c].e[0])}
  for(const v of g.ns){add(N[v].x,N[v].z,v,this.nmOf(pr,v));pr=v}
  // stop short of the next corner
  let cut=LOCK*SEG;for(;;){const n=X.length,L=Math.hypot(X[n-1]-X[n-2],Z[n-1]-Z[n-2]);if(L>cut+.5||n<=2){const k=Math.max(.05,1-cut/L);X[n-1]=lerp(X[n-2],X[n-1],k);Z[n-1]=lerp(Z[n-2],Z[n-1],k);V[n-1]=-1;break}cut-=L;X.pop();Z.pop();V.pop();E.pop()}
  const p=RIV.line('st',X,Z,E,V,(c*131+w*7+5)>>>0,first?5:4,first?4:3);if(!p.s.length)return null;if(T.s.length)joinHd(T,p);T.append(p);T.pos.length=T.s.length;const q=T.pos[T.pos.length-1],cn={i:T.s.length-1+Math.round(Math.hypot(q[0]-N[g.v].x,q[1]-N[g.v].z)/SEG),cut:T.s.length,u:g.u,v:g.v,o:g.o,dead:g.dead,rp:g.rp};
  if(cn.rp){const h=Math.atan2(N[g.v].x-N[g.u].x,-(N[g.v].z-N[g.u].z));cn.o={};for(const [to,fr] of cn.rp.to){const e=ROADS.find(q=>q[0]===fr&&q[1]===to||q[0]===to&&q[1]===fr),a=LL(...cn.rp.at),b=LL(...(e[0]===to?e[3]:e[4])),d=wrapA(Math.atan2(b[0]-a[0],-(b[1]-a[1]))-h),dir=e[0]===fr?e[5]:FLIP[e[5]];const k=cn.rp.f==='VB'?'L':d<0?'L':'R';cn.o[cn.o[k]?(k==='L'?'R':'L'):k]={to,fr,nm:cn.rp.f==='VB'?'Van Buren':cn.rp.f+' '+dir}}}
  st.last=cn;st.ch.push(cn);return cn},
 /* road past a dead end, so the view has something in it */
 filler(st){const T=st.T,c=st.last,p=T.pos[T.pos.length-1],l=T.s[T.s.length-1],n=c.i-T.s.length,h=p[2],r=rng(c.v+9);for(let k=0;k<170;k++){const g=T.add({c:0,g:0,hw:l.hw,ln:l.ln,one:l.one,nm:l.nm,th:'city',x:k>=n-1&&k<=n+1?1:0,raw:h});g.hd=l.hd;g.tmp=1;T.pos.push([p[0]+Math.sin(h)*SEG*(k+1),p[1]-Math.cos(h)*SEG*(k+1),h]);if(k>n+2){for(const s of[-1,1])if(r()<.3)T.put(T.s.length-1,S.shade[k%3],s*(l.hw+4+r()*14),{});if(k===n+4&&!c.rp)for(const x of[-5,-2,1,4])T.put(T.s.length-1,S.cone,x,{})}}
  if(c.rp)for(const [k,s] of[['L',-1],['R',1]])if(c.o[k])T.put(Math.max(2,c.i-5),guide([(/^\d/.test(c.o[k].nm)?'>':'')+c.o[k].nm.split(' ')[0],c.o[k].nm.split(' ').slice(1).join(' ')||'Fwy']),s*(l.hw+3.6),{});c.end=1},
 extend(st,s){for(let k=0;k<14&&st.T.len-s<860&&!st.last.end;k++){const c=st.last;if(c.dead){this.filler(st);break}const w=this.pick(c,0);if(!this.piece(st,st.T.pos[st.T.pos.length-1],c.v,w.w))break}},
 pick:(c,sig)=>sig<0&&c.o.L||sig>0&&c.o.R||CR.def(c.o),
 make(u,v){const st={T:new Track('cruise'),ch:[],sig:0,hold:0,last:{u,v}};st.T.pos=[];this.piece(st,null,u,v,true);this.extend(st,0);return st},
 /* signal: -1 left, 0 straight on, 1 right */
 signal(sg){const st=G.street,c=st&&st.ch[0];if(!c||!this.open(c)||sg===st.sig)return false;if(sg<0&&!c.o.L||sg>0&&!c.o.R)return false;const was=c.rp?0:this.pick(c,st.sig),will=c.rp?0:this.pick(c,sg);st.sig=sg;st.bl=0;A.s('tick');if(was===will)return true;const T=st.T;T.s.length=T.pos.length=c.cut;T.y=T.s[c.cut-1].y;T.marks=T.marks.filter(m=>m.i<c.cut);st.ch=[c];st.last=c;if(!this.piece(st,T.pos[c.cut-1],c.v,will.w))return false;this.extend(st,G.s);return true},
 open:c=>c.o&&G.s/SEG<c.cut-1&&c.i*SEG-G.s<260,
 tap(sg){const st=G.street;if(st)this.signal(st.sig===sg?0:sg)},
 enter(u,v,o){o=o||{};const st=this.make(u,v);G.street=st;G.T=st.T;G.fork=null;G.exit=null;G.legs=[];G.s=24;const g=st.T.at(24),L=lanes(g);G.x=L[L.length-1];G.v=o.v==null?12:o.v;G.traf=[];G.vx=0;G.fade=o.fade||0;G.ms=.075;if(o.msg)toast(...o.msg)},
 enterEdge(nm,k,o){const u=this.edge(nm,k),e=RIV.n[u].e.find(e=>e.nm===nm)||RIV.n[u].e[0];this.enter(u,this.other(e,u),o)},
 freeway(rp,op){const T=legTrack(op.fr,op.to,(G.t*7|0)%97+3,rp.at);G.street=null;G.T=T;G.legs=[T];G.s=40;G.v=Math.max(G.v,20);G.traf=[];G.fade=.45;G.leg++;const L=lanes(T.at(40));G.x=L[L.length-1];planFork(T);const [a,b]=legInfo(T);toast(a==='Van Buren'?a:'The '+a,b);A.s('ding')},
 /* cruising speed: easy by default, thumb up for more, and always slow enough for the corner you asked for */
 top(c){const st=G.street;let v=lerp(20,44*c.vm,In.up||0);for(let i=0;i<26;i++){const q=hold(G.T.at(G.s+i*SEG),c)*.84;v=Math.min(v,Math.sqrt(q*q+2*13*i*SEG))}const e=st.ch[0];if(e&&e.dead)v=Math.min(v,Math.sqrt(64+2*10*Math.max(0,e.i*SEG-G.s-6)));return v},
 step(dt){const st=G.street,c=st.ch[0];if(!c)return;const d=c.i*SEG-G.s;
  // hold the wheel over to signal
  const s=G.bot?0:In.steer;if(Math.abs(s)>.72){if(!st.used)st.hold+=dt;if(st.hold>.42&&!st.used){st.used=1;const sg=Math.sign(s);if(st.sig===-sg)this.signal(0);else this.signal(sg)}}else if(Math.abs(s)<.45){st.hold=0;st.used=0}
  if(st.sig&&(st.bl=(st.bl||0)+dt)>.36){st.bl=0;A.s('tick')}
  if(c.dead&&d<8){if(c.rp&&st.sig){this.freeway(c.rp,st.sig<0?c.o.L:c.o.R);return}this.enter(c.v,c.u,{v:7,fade:.45,msg:['Turning around',c.rp?'Signal to take the ramp':'Dead end']});return}
  if(!c.dead&&G.s/SEG>c.i+5){st.ch.shift();if(st.sig&&Math.random()<.3)say(...pick(TURNS));st.sig=0;const T=st.T;for(let i=Math.max(0,(G.s/SEG|0)-90);i<(G.s/SEG|0)-40;i++){T.s[i].sp=[];T.s[i].wl=[]}}
  if(st.T.len-G.s<700)this.extend(st,G.s)},
 /* on the freeway: drift into the exit lane and you leave the freeway */
 exits(){const T=G.T,i=G.s/SEG|0;G.exit=null;for(const m of T.marks){if(!m.exit)continue;const g=T.s[m.i],k=OFFS[g&&g.f];if(!k||!k[m.nm])continue;const d=m.i-i;if(d>4&&d<84&&(!G.exit||d*SEG<G.exit[1]))G.exit=[m.nm,d*SEG];if(d>=3&&d<=12&&G.x>T.at(G.s).hw+.9){G.exit=null;this.enterEdge(m.nm,k[m.nm],{v:16,fade:.45,msg:[m.nm,'Back on the streets']});A.s('ding');return}}},
 /* the two street names, just above the dash */
 tabs(){const st=G.street,c=st.ch[0],W=R.W,port=R.port,y=(port?R.H-safeB-74:R.H-safeB)-19,x0=port?3:74,x1=port?W-3:W-121,w=((x1-x0)/2|0)-2;if(!c||!c.o||c.i*SEG-G.s>330)return;const op=this.open(c),bl=(now*2.8|0)%2;
  const fit=(s,m)=>{while(tw(s)>m&&s.length>3)s=s.slice(0,-1);return s.trim()};for(const [o,s] of[[c.o.L,-1],[c.o.R,1]]){if(!o)continue;const on=st.sig===s,x=s<0?x0:x1-w,bg=on?(bl?rgba('#ffb020'):rgba('#a85a10')):op?rgba('#1c6a58'):rgba('#34463f'),fg=on&&bl?COL.k:op||on?COL.w:COL.m;box(x,y,w,16,bg);box(x,y,w,1,COL.w);const t=fit(o.nm,w-18);txt('<>'[s<0?0:1],s<0?x+4:x+w-9,y+2,fg,'s',1,0);txt(t,s<0?x+14:x+w-13-tw(t),y+2,fg,'s',1,0)}},
 lamp(X0){const st=G.street;if(!st||!st.sig||(now*2.8|0)%2)return;const s=R.f/(R.CZ-2.05),y=R.horY+(R.cy-G.T.y_(G.s)-.62)*s,x=X0+st.sig*G.c.w*.47*s;for(let v=-2;v<3;v++)for(let u=-2;u<3;u++)if(u*u+v*v<7)px(x+u,y+v,u*u+v*v<2?0xffffffff:0xff30b8ff)},
 /* the street atlas */
 streets(ln,to,x,y,w,h){const N=RIV.n,c=rgba('#3c5674'),b=rgba('#7f9cc0');for(const n of N)for(const e of n.e){if(N[e.a]!==n)continue;const p=to([n.x,n.z]),q=to([N[e.b].x,N[e.b].z]);if(Math.max(p[0],q[0])<x||Math.min(p[0],q[0])>x+w||Math.max(p[1],q[1])<y||Math.min(p[1],q[1])>y+h)continue;ln(p,q,e.art?b:c)}}
};
const TURNS=[['yuki','Blinker and everything. Look at us.'],['penny','Ooh, I know this street.'],['yuki','I used to know somebody on this street. Or the next one.'],['penny','Hands and hair inside the vehicle.'],['yuki','Left, right, it is all Riverside.'],['penny','We are not lost. We are browsing.']];
function startCruise(){const s=STARTS[(Save.d.cs||0)%STARTS.length],u=X(s[1],s[2]),t=RIV.n[X(s[1],s[3])],N=RIV.n;let b=null,bd=1e9;for(const e of N[u].e)if(e.nm===s[1]){const w=CR.other(e,u),d=Math.hypot(N[w].x-t.x,N[w].z-t.z);if(d<bd){bd=d;b=w}}const st=CR.make(u,b);newRun(st.T,{open:1,timed:0,cruise:1,leg:0,legs:[],been:new Set(['DT']),miles:0});G.street=st;G.s=24;const L=lanes(st.T.at(24));G.x=L[L.length-1];G.trafN=.42;G.sun=4.9;G.hour=.06;G.ms=.075;G.left=G.tot=999;A.play(0);startCount()}
