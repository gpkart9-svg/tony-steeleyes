/* GAME: driving, traffic, the clock, the junctions, the screen furniture. */
'use strict';
const $=q=>document.querySelector(q),TAU=Math.PI*2;
const Save={d:{best:{},car:2,paint:0,driver:'yuki',name:'Penny',mus:.8,sfx:.9,msg:1,help:1,far:0},load(){try{const q=JSON.parse(localStorage.getItem('ponytail1')||'null');if(q)Object.assign(this.d,q)}catch(e){}},put(){try{localStorage.setItem('ponytail1',JSON.stringify(this.d))}catch(e){}}};
const nm=s=>s.replace(/\$P/g,Save.d.name),who=k=>k==='penny'?Save.d.name:'Yuki';
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
let G=null,mode='boot',now=0;const In={steer:0,brake:0,gas:1,keys:{},p:new Map()};
const rgba=h=>{const c=h3(h);return 0xff000000|c[2]<<16|c[1]<<8|c[0]};
const PORT={};

/* ---- speed limits of physics ---- */
const LATC=.42,vTop=(g,c)=>(g.th==='city'?46:g.ram?44:71)*c.vm;
const hold=(g,c)=>Math.sqrt(10*c.gr/(LATC/Math.sqrt(c.gr)*Math.max(1e-5,Math.abs(g.c))));
/* a clean lap on paper: what the clock is set from, so slower cars get a longer clock */
function par(T,a,b,c,cap){let n=b-a,v=new Float32Array(n+1);for(let i=0;i<=n;i++){const g=T.s[Math.min(T.s.length-1,a+i)];v[i]=Math.min(vTop(g,c),hold(g,c)*.96,cap||999)}for(let i=n-1;i>=0;i--)v[i]=Math.min(v[i],Math.sqrt(v[i+1]**2+2*17*SEG));v[0]=Math.min(v[0],1);let t=0;for(let i=1;i<=n;i++){const u=v[i-1],m=vTop(T.s[Math.min(T.s.length-1,a+i)],c);v[i]=Math.min(v[i],Math.sqrt(u*u+2*13*c.ac*Math.max(.05,1-(u/(m*1.04))**2)*SEG));t+=SEG/Math.max(2,(u+v[i])/2)}return t}

function newRun(T,o){const c=CARS[Save.d.car];const g=Object.assign({T,c,s:40,x:T.s[8].one?1.8:3,v:0,vx:0,st:0,t:0,left:60,tot:60,paint:PAINTS[Save.d.paint],driver:Save.d.driver,traf:[],parts:[],flap:0,wind:0,shake:0,spin:0,inv:0,say:null,q:[],toast:null,state:'count',cd:3.2,off:0,slip:0,brk:0,cars:1,close:0,near:0,bumps:0,mi:0,cake:100,papers:0,greens:0,reds:0,env:null,fade:0},o);
 // open cars should not start behind anything
 G=g;prebake();return g}
function carState(yaw,fr,brake,roll){return{car:G.c.id,paint:G.paint,driver:G.driver,wind:G.wind,fr,yaw,brake,ppm:Math.round(R.ppm*100)/100,box:G.m&&G.m.cake,roll:roll||0}}
function prebake(){for(const w of[0,1])for(let f=0;f<5;f++)for(const b of[0,1])for(const y of(w?[-2,-1,0,1,2]:[0])){G.wind=w;carSpr(carState(y*.10,f,b,0))}G.wind=0}

/* ---- starting a mission ---- */
function startMission(m){const T=m.trip(),c=CARS[Save.d.car],fin=T.s.length-26;
 const hwf=T.s[fin].hw;T.put(fin,gate('PONYTAIL EXPRESS','#e0407e',hwf),0,{wide:1});
 newRun(T,{m,fin:fin*SEG});const p=par(T,8,fin,c,m.wave?m.wave:0);G.tot=G.left=p*m.t+(m.booths||0)*5.5;
 if(m.papers){G.box=[];const r=rng(11);for(let i=0;i<m.papers;i++){const k=Math.round(lerp(46,fin-20,i/(m.papers-1))+r()*6),sd=r()<.62?1:-1;let q=k;while(T.s[q]&&T.s[q].x)q++;if(!T.s[q])continue;const o={s:S.mail[0],x:sd*(T.s[q].hw+1.0),box:1};T.s[q].sp.push(o);const mk={s:S.mark,x:o.x,mk:1,k:.55};T.s[q].sp.push(mk);G.box.push({i:q,o,mk,sd})}G.need=m.need}
 if(m.booths){G.stop=[.27,.56,.84].map((k,i)=>{let q=Math.round(fin*k);while(T.s[q].x||Math.abs(T.s[q].c)>.002||T.s[q+3].x||T.s[q+6].x)q++;const g=T.s[q];g.sp.push({s:S.booth[i===2?0:1],x:g.hw+1.5});const mk={s:S.mark,x:g.hw-1.9,mk:1};g.sp.push(mk);for(let z=-3;z<7;z++){if(T.s[q+z])T.s[q+z].pad=1}return{i:q,mk,last:i===2}});G.sk=0}
 if(m.wave){let last=0;for(const k of T.marks)if(k.sig)k.st=2;G.lights=T.marks.filter(k=>{if(k.i<34||k.i>fin-8||k.i-last<30)return false;last=k.i;return true}).map(k=>{if(!k.sig){k.sig=1;T.put(k.i+1,S.sig[2],T.s[k.i].hw+1.2,{sig:k})}k.at=par(T,8,k.i,c,m.wave);k.per=11;k.st=0;return k})}
 if(m.jump)G.jumpAt=fin*SEG*.42;
 G.sun=m.sun;G.trafN=m.tr;G.line=(m.mid||[]).map(q=>[q[0]*fin*SEG,q[1],q[2]]);A.play(m.song);startCount()}
function startCount(){G.state='count';G.cd=3.4;mode='drive';ui(null)}

/* ---- the open road ---- */
function legTrack(a,b,seed,at){const e=ROADS.find(q=>q[0]===a&&q[1]===b||q[0]===b&&q[1]===a),fw=e[0]===a;let T;if(e[2]==='city'){const P=[X('Market St','3rd St'),X('Market St','14th St'),X('14th St','Vine St')];T=trip('leg',[{c:a==='MK'?P:P.slice().reverse(),like:['Market St','14th St']}],{seed})}
 else{const A0=at||(fw?e[3]:e[4]),B0=fw?e[4]:e[3],p=LL(...A0),q=LL(...B0),dist=Math.hypot(p[0]-q[0],p[1]-q[1]),k=e[2]==='VB'||e[2]==='10'?.2:.25;T=trip('leg',[{f:e[2],a:A0,b:B0}],{k:Math.min(1,Math.max(k,900/dist)),seed})}T.from=a;T.to=b;T.road=e[2];const d=fw?e[5]:FLIP[e[5]];T.dir=d;T.toward=fw?e[6]:(REV[e[2]]&&REV[e[2]][a==='EI'&&0?a:b]||PLACE[b]);
 if(e[2]==='city'){T.dir='';T.toward=a==='MK'?'Downtown':'the 60'}return T}
const NEXT={DT:{MK:['VB','EI'],EI:['VB','MK'],VB:['EI','MK']},EI:{DT:['BX','SB'],MK:['DT','BX'],BX:['DT','SB'],SB:['DT','BX']},VB:{DT:['CO','MF'],CO:['DT','MF'],MF:['DT','CO']},ML:{CO:['MK','ON'],ON:['MK','CO'],MK:['CO','ON']},MK:{ML:['DT','EI'],EI:['ML','DT'],DT:['ML','EI']},CO:{VB:['ML'],ML:['VB']},BX:{EI:['MF'],MF:['EI']},MF:{BX:['VB'],VB:['BX']},SB:{EI:['ON'],ON:['EI']},ON:{SB:['ML'],ML:['SB']}};
function startOpen(timed){const T=legTrack('MK','DT',(Math.random()*99|0)+3);newRun(T,{open:1,timed,leg:0,at:'DT',from:'MK',legs:[T],been:new Set(['DT']),miles:0});G.trafN=.6;G.sun=4.9;G.hour=Math.random();const p=par(T,8,T.s.length,G.c);G.tot=G.left=p*1.6;planFork(T,0);A.play(Math.random()*3|0);startCount()}
const legInfo=T=>T.road==='city'?(G.cruise?[T.from==='MK'?'Market St':'14th St','Downtown']:['Market St',T.toward]):[(T.road==='VB'?'Van Buren':T.road),(T.dir+' '+T.toward).trim()];
/* get the end of the current leg ready: either it flows straight on, or the road splits */
function planFork(T,base){const L=G.legs[G.legs.length-1],opts=NEXT[L.to][L.from],end=T.s.length;G.fork=null;const seed=5+G.leg*7;
 if(opts.length===1){const n=legTrack(L.to,opts[0],seed);joinHd(T,n);G.fork={i:end,go:n,flow:1};T.append(n);return}
 const h0=T.s[end-1].hdr!=null?T.s[end-1].hdr:T.s[end-1].hd,cand=opts.map(o=>{const n=legTrack(L.to,o,seed+(o.charCodeAt(0)%5)),k=Math.min(n.s.length-1,70);let d=(n.s[k].hdr!=null?n.s[k].hdr:n.s[k].hd)-h0;d-=TAU*Math.round(d/TAU);return{n,d}}).sort((a,b)=>a.d-b.d);
 const f={i:end,L:cand[0].n,R:cand[1].n,a:0};const Z=62,hw=9;for(let k=0;k<Z+90;k++){let g=T.s[end-Z+k];if(k>=Z){g=T.add({c:0,g:0,hw,ln:4,one:1,nm:'Junction',th:T.s[end-1].th==='city'?'suburb':T.s[end-1].th});g.hd=T.s[end-1].hd;g.tmp=1}const q=smooth(k/Z),a=q*(hw+5)+(k>Z?(k-Z)*.28:0);if(k===Z)f.a=a;g.sp=[];g.wl=[];g.x=0;g.opp=false;g.zb=0;if(g.th==='city')g.th='suburb';g.hw=lerp(k?g.hw:g.hw,hw,smooth(k/20));g.ln=g.hw>8.5?4:3;g.rd=[[-a,g.hw],[a,g.hw]];g.fk=a;const r=hs(end*3+k);if(k%3===0)for(const s of[-1,1])T.put(end-Z+k,r<.5?S.bush[k%3]:S.palms[k%4],s*(a+hw+5+hs(k*7+s)*8),{});if(a>hw+2.2&&k%3===0)T.put(end-Z+k,k%6?S.bush[(k>>1)%3]:S.cone,(hs(k)-.5)*(a-hw)*1.0,{solid:1})}
 const sg=(n,s,at)=>{const [r,d]=legInfo(n);T.put(end-Z+at,guide([(/^\d/.test(r)?'>':'')+r,d],{k:2}),s*(T.s[end-Z+at].fk+hw+7),{})};for(const at of[14,44]){sg(f.L,-1,at);sg(f.R,1,at)}
 T.put(end-1,arrow(-1),-2.2,{solid:1});T.put(end-1,arrow(1),2.2,{solid:1});G.fork=f}
function joinHd(T,n){let d=n.s[0].hd-T.s[T.s.length-1].hd;d-=TAU*Math.round(d/TAU);const h=T.s[T.s.length-1].hd,o=n.s[0].hd-(h+d);n.s.forEach((g,i)=>{g.hd-=o;if(i<60)g.hd-=d*(1-smooth(i/60))})}
function takeFork(){const f=G.fork,T=G.T,L=G.legs[G.legs.length-1];let n;if(f.flow)n=f.go;else{const s=G.x>0?1:-1;n=s>0?f.R:f.L;if(G.cruise&&n.road==='city'){G.leg++;G.been.add(L.to);if(L.to==='MK')CR.enterEdge('Market St','-z',{v:18,fade:.45,msg:['Market St','Home again']});else CR.enterEdge('14th St','x',{v:18,fade:.45,msg:['14th St','Home again']});A.s('ding');return}T.s.length=f.i;T.pos&&(T.pos.length=Math.min(T.pos.length,f.i));T.y=T.s[f.i-1].y;joinHd(T,n);const hw0=T.s[f.i-1].hw;for(let k=0;k<70&&k<n.s.length;k++){const g=n.s[k];g.opp=false;g.wl=g.wl.filter(w=>w.x*s>0&&Math.abs(w.x)<30);g.rd=[[0,g.hw],[-s*(f.a*2+k*k*.03),hw0]];if(k<46)g.c=s*.0021*Math.sin(k/46*Math.PI);g.sp=g.sp.filter(o=>o.x*s>0);if(g.th==='city'&&k<20)g.th='suburb';g.hw=lerp(hw0,g.hw,smooth(k/40))}T.append(n);G.x-=s*f.a;for(const c of G.traf)c.x-=s*f.a;G.traf=G.traf.filter(c=>Math.abs(c.x)<8)}
 const t=par(T,f.i,Math.min(T.s.length,f.i+n.s.length),G.c)*Math.max(1.02,1.24-G.leg*.012);for(let i=0;i<f.i-220;i++)if(T.s[i].sp.length||T.s[i].wl.length){T.s[i].sp=[];T.s[i].wl=[]}G.leg++;G.been.add(L.to);G.legs.push(n);const sc=L.road==='city'?1:L.road==='VB'||L.road==='10'?.2:.25;G.miles+=0;
 if(G.timed){G.left+=t;G.tot=G.left;A.s('time')}else A.s('ding');toast(PLACE[L.to],G.timed?'+'+Math.round(t)+' seconds':legInfo(n).join(' '));const st=T.s.length;planFork(T,st);if(L.to==='DT'&&G.leg>1)say('yuki','Home again! Same downtown, better hair.')}

/* ---- talk and toasts ---- */
function say(w,t){if(!Save.d.msg)return;if(G.say&&G.say.t>1.1){if(G.q.length<2)G.q.push([w,t]);return}G.say={w,t:Math.max(2.6,1.4+t.length*.062),full:nm(t),n:0}}
const pick=a=>a[Math.random()*a.length|0];
function toast(a,b,c){G.toast={a:nm(a),b:b?nm(b):'',t:2.3,c}}

/* ---- traffic ---- */
const KINDS=['sedan','sedan','hatch','wagon','pickup','van','sedan','hatch','citrus','semi','bus','patrol'];
function lanes(g){if(g.th==='city'&&!g.one){return g.ln>=4?[1.9,5.4]:[g.hw-2.1]}const n=g.ln,o=[];if(g.th==='city'){for(let q=0;q<n;q++)o.push((q+.5-n/2)*(g.hw*2-1)/n);return o}for(let q=0;q<n;q++)o.push((q+.5-n/2)*3.6);return o}
function spawn(s,dir){const g=G.T.at(s),city=g.th==='city';if(dir<0&&g.one&&!g.opp)return;if(g.fk>3)return;const L=lanes(g),r=Math.random,k=r()*L.length|0;let kind=KINDS[r()*KINDS.length|0];if(city&&kind==='semi')kind='bus';if(!city&&kind==='bus')kind='van';const big=DIM[kind][1]>8;let x=L[big&&!city?L.length-1:k];if(dir<0)x=g.opp?-(g.hw*2+1.4)+L[k]:-x;for(const c of G.traf)if(Math.abs(c.s-s)<(c.x*x>0&&Math.abs(c.x-x)<2?24:9))return;
 // never wall off every lane at once
 if(dir>0&&L.length>1){const row=G.traf.filter(c=>c.dir>0&&Math.abs(c.s-s)<30);if(row.length>=L.length-1)return}
 const base=city?(G.street?14:19):lerp(37,29,k/(L.length||1))*(big?.86:1);G.traf.push({s,x,tx:x,lane:k,dir,kind,ci:r()*TCOL.length|0,v:base*(.9+r()*.24)*Math.min(1,G.c.vm+.12)*dir,w:DIM[kind][0],l:DIM[kind][1],big,hop:0,t:r()*9})}
function moveTraffic(dt){const want=Math.round((G.s<200?.5:1)*G.trafN*(G.T.at(G.s+200).th==='city'&&G.T.at(G.s+200).ln<4?8:13));let n=0;for(const c of G.traf)if(c.dir>0)n++;if(n<want&&Math.random()<.2)spawn(G.s+(G.street?110+Math.random()*420:250+Math.random()*420),1);if(Math.random()<.05*G.trafN*1.6)spawn(G.s+(G.street?300+Math.random()*200:520+Math.random()*120),-1);
 for(const c of G.traf){let v=c.v;const g=G.T.at(c.s);if(c.dir>0){for(const d of G.traf)if(d!==c&&d.dir>0&&Math.abs(d.x-c.x)<1.9){const q=d.s-c.s;if(q>0&&q<c.l/2+d.l/2+11)v=Math.min(v,d.v*.94)}if(c.s>G.s&&c.s<G.s+60&&c.x<(g.th==='city'?3:0)&&G.traf.some(d=>d!==c&&d.dir>0&&Math.abs(d.s-c.s)<22&&Math.abs(d.x-c.x)>2))v*=1.45;{const q=G.s-c.s;if(q>0&&q<c.l/2+13&&Math.abs(G.x-c.x)<2.2)v=Math.min(v,Math.max(0,G.v*.96-(q<c.l/2+4?3:0)))}c.t-=dt;if(c.t<0){c.t=4+Math.random()*8;const L=lanes(g);if(L.length>1&&!c.big&&G.trafN>.3&&Math.random()<.5){const k=clamp(c.lane+(Math.random()<.5?-1:1),0,L.length-1),x=L[k];if(!G.traf.some(d=>d!==c&&Math.abs(d.s-c.s)<15&&Math.abs(d.x-x)<2)&&!(Math.abs(c.s-G.s)<16&&Math.abs(G.x-x)<2.6)){c.lane=k;c.tx=x}}}const L=lanes(g);const tx=L[Math.min(c.lane,L.length-1)];c.tx=tx+(g.fk&&g.fk>1?(c.lane<L.length/2?-1:1)*g.fk:0)}
  c.x+=clamp(c.tx-c.x,-2.4*dt,2.4*dt)*(c.dir>0?1:0);c.s+=v*dt;c.hop=Math.max(0,c.hop-dt*3)}
 G.traf=G.traf.filter(c=>c.s>G.s-50&&c.s<G.s+760&&c.s<G.T.len-20&&!(G.T.at(c.s).th==='city'&&G.T.at(c.s).ram))}

/* ---- the drive ---- */
function hit(kind,vx){if(G.inv>0||G.state!=='go')return;G.bumps++;G.inv=1.3;G.shake=kind==='spin'?3.5:1.5;buzz(40);if(kind==='spin'){G.spin=1.25;G.sv=G.v;G.sd=vx||1;A.s('crash');say(...pick(SPINS));puff(14,1)}else{A.s('bump');if(Math.random()<.6)say(...pick(BUMPS));puff(5,0)}if(G.m&&G.m.cake){G.cake-=kind==='spin'?30:11}}
function puff(n,big){for(let i=0;i<n;i++)G.parts.push({k:'puff',x:(Math.random()-.5)*2,y:.2+Math.random()*.5,vx:(Math.random()-.5)*4,vy:.8+Math.random()*1.6,t:.5+Math.random()*.5,r:.22+Math.random()*(big?.4:.2)})}
function step(dt){const T=G.T,c=G.c;G.t+=dt;now+=dt;if(G.state==='count'){const a=Math.ceil(G.cd);G.cd-=dt;const b=Math.ceil(G.cd);if(b!==a&&b>0&&b<4)A.s('beep');if(G.cd<=0){G.state='go';A.s('go');toast('GO','',1)}G.wind=0;ambient(dt);return}
 const g=T.at(G.s),gN=T.at(G.s+30),grade=(T.y_(G.s+8)-T.y_(G.s-8))/16;
 let st=In.steer,br=In.brake,gas=1;if(G.bot){const b=bot();st=b.st;br=b.br}if(G.state==='done'||G.state==='out'){st=clamp((lanes(g)[lanes(g).length-1]-G.x)*.4,-1,1);br=G.state==='done'?.75:.35;gas=0}
 if(G.spin>0){G.spin-=dt;G.v=lerp(G.sv*.12,G.sv,clamp(G.spin/1.25,0,1)**1.5);G.x+=G.sd*dt*1.4*clamp(G.v/20,0,1);st=0;gas=0;if(Math.random()<.5)puff(1,1)}
 G.st+=(st-G.st)*Math.min(1,dt*(9*c.gr));const top=G.street?Math.min(vTop(g,c),CR.top(c)):vTop(g,c);
 // on or off the road
 let on=false;const rd=g.rd||[[0,g.hw]];for(const r of rd)if(Math.abs(G.x-r[0])<r[1]+.35)on=true;if(g.x&&Math.abs(G.x)<g.hw+9)on=true;G.off=on?0:1;
 let a=0;if(gas&&!(G.spin>0))a=13*c.ac*(1-(G.v/(top*1.04))**2)*(br>.05?0:1);if(G.v>top)a-=G.street?clamp((G.v-top)*4,0,20):(G.v-top)*.9;a-=br*(27+c.gr*3)*(G.v>.2?1:0);a-=9.8*grade*(1.3-c.ac*.35);if(!on)a-=(G.v>13?17:2);if(G.state==='out')a-=6;G.brk=br>.08&&G.v>1;if(!(G.spin>0))G.v=Math.max(0,G.v+a*dt);
 // cornering: the road pushes, the tyres push back
 const S0=10*c.gr*Math.min(1,G.v/13),push=LATC/Math.sqrt(c.gr)*g.c*G.v*G.v,want=G.st*S0;if(!(G.spin>0)){G.x+=(want-push*.96)*dt;if(Save.d.help&&!G.bot&&Math.abs(st)<.12)G.x+=push*.42*dt}G.slip=clamp(Math.abs(push)/(10*c.gr)-.62,0,1)+(br>.8&&G.v>20?.16:0);if(G.slip>.12&&Math.random()<.4&&G.v>14)puff(1,0);
 // edges
 const rw=g.opp?-g.hw+.35+c.w/2-.3:null;if(rw!=null&&G.x<rw){G.x=rw;if(G.v>12){G.v*=1-.9*dt;if(Math.random()<.4)G.parts.push({k:'spark',x:-c.w/2,y:.4,vx:-1+Math.random()*2,vy:2+Math.random()*2,t:.3,r:.07});if(G.m&&G.m.cake)G.cake-=dt*7;if(!G.scr){A.s('bump');G.scr=1}}}else G.scr=0;
 const mx=(rd.length>1?Math.max(...rd.map(r=>r[0]+r[1])):g.hw)+(g.th==='city'&&!g.x?2.7:g.rw==='sound'||g.rw==='cut'?2.1:g.ram?0:7),mn=g.opp?-99:(rd.length>1?Math.min(...rd.map(r=>r[0]-r[1])):-g.hw)-(g.th==='city'&&!g.x?2.7:g.ram?0:7);if(G.x>mx){G.x=mx;G.v*=1-1.2*dt;0}if(G.x<mn){G.x=mn;G.v*=1-1.2*dt;0}
 const s0=G.s;G.s+=G.v*dt;G.mi+=G.v*dt;
 // roadside things with weight
 if(!on||g.fk>9)for(let i=Math.floor(s0/SEG);i<=Math.floor(G.s/SEG);i++){const q=T.s[i];if(q)for(const o of q.sp)if(o.solid&&!o.gone&&Math.abs(o.x-G.x)<o.solid+c.w/2-.15&&G.inv<=0&&!G.bot){if(G.v>17)hit('spin',-Math.sign(o.x-G.x)*Math.sign(1));else{hit('bump');G.v*=.4}G.x+=Math.sign(G.x-o.x||1)*.8;break}}
 G.inv-=dt;
 // cars
 for(const k of G.traf){const ds=k.s-G.s,dx=k.x-G.x;if(Math.abs(ds)<k.l/2+2&&Math.abs(dx)<(k.w+c.w)/2-.12){if(G.inv<=0&&G.state==='go'&&(ds>-1||k.dir<0)){const rel=G.v-k.v;if(k.dir<0||(rel>27&&ds>0)){hit('spin',-Math.sign(dx)||1);k.v*=.9}else{hit('bump');if(ds>0){G.v=Math.max(4,k.v*.72);G.s=Math.min(G.s,k.s-k.l/2-2.1)}else G.v*=.9;G.x-=Math.sign(dx)*.5;k.hop=.35}k.ok=1}}
  else if(k.dir>0&&!k.ok&&s0<k.s+1&&G.s>=k.s+1&&G.v-k.v>9){k.ok=1;if(Math.abs(dx)<(k.w+c.w)/2+.75){G.near++;A.s('close');if(G.left<900&&G.state==='go'&&!(G.open&&!G.timed)){G.left+=.5;G.plus={t:1,s:'+0.5 close one'}}}}else if(k.dir<0&&!k.hn&&ds<60&&ds>0&&Math.abs(dx)<2.2){k.hn=1;A.s('horn')}}
 moveTraffic(dt);ambient(dt);A.car(G.v/71,clamp((G.v/(top*1.02)*4.0)%1*.65+.25*Math.min(1,G.v/20)+(G.v/top>.98?.2:0),0,1.1),a>1,G.slip,!on,c.base);
 if(G.state==='go')rules(dt,s0);if(G.fork&&G.s/SEG>=G.fork.i)takeFork();if(G.cruise&&G.state==='go'){G.miles+=G.v*dt/1609*(G.street?1:4);G.street?CR.step(dt):CR.exits()}}

function ambient(dt){G.flap+=dt*(1.6+G.v*.11);G.wind=G.v>9?1:0;G.shake=Math.max(0,G.shake-dt*14);if(G.say){G.say.n+=dt*46;G.say.t-=dt;if(G.say.t<=0){G.say=null;if(G.q.length)say(...G.q.shift())}}if(G.toast&&(G.toast.t-=dt)<=0)G.toast=null;if(G.plus&&(G.plus.t-=dt)<=0)G.plus=null;for(const p of G.parts){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k!=='puff')p.vy-=9*dt}G.parts=G.parts.filter(p=>p.t>0);if(G.flash>0)G.flash-=dt;if(G.fade>0)G.fade-=dt}

function rules(dt,s0){const m=G.m,T=G.T;if(!(G.open&&!G.timed)){const a=Math.ceil(G.left);G.left-=dt;if(Math.ceil(G.left)!==a&&G.left<10&&G.left>0)A.s('tick')}
 if(G.line&&G.line.length&&G.s>G.line[0][0]){const l=G.line.shift();say(l[1],l[2])}
 if(G.open&&!G.say&&Math.random()<dt*.055)say(...pick(CHAT));
 if(m){
  if(m.papers)for(const b of G.box)if(!b.d&&G.s+3>b.i*SEG){b.d=1;const g=T.s[b.i],reach=Math.abs(G.x-b.sd*(g.hw-1.5));b.mk.gone=1;if(reach<2.6){b.o.s=S.mail[1];G.papers++;A.s('paper');G.parts.push({k:'paper',x:b.sd*.6,y:1.3,vx:b.sd*7,vy:2.6,t:.55,r:.2});if(G.papers===m.need)toast('Quota met!','Extras are style points')}}
  if(m.booths&&G.sk<G.stop.length){const p=G.stop[G.sk],d=G.s-p.i*SEG;G.near2=-d;if(d>-9&&d<34&&G.v<3.2){G.hold=(G.hold||0)+dt;if(G.hold>.35){G.hold=0;p.mk.gone=1;A.s(p.last?'ring':'bad');say(...m.booth[G.sk]);G.sk++;if(p.last){finish(true);return}}}else if(d>38){G.left-=5;G.s-=170;G.v=14;G.x=T.at(G.s).hw*.5;G.fade=.5;G.traf=[];toast('Around the block','-5 seconds');A.s('bad')}}
  if(m.wave)for(const k of G.lights){const u=(((G.t-3.4-k.at)%k.per)+k.per)%k.per,w=2.4;k.st=u<w||u>k.per-w?2:u<w+1?1:0;const s=k.i*SEG;if(s0<s&&G.s>=s){if(k.st===0){G.reds++;G.left-=4;G.flash=.25;A.s('photo');toast('Red light','-4 seconds');say(...pick(RED))}else{G.greens++;G.left+=.8;A.s('ding');G.plus={t:1,s:'+0.8 green'}}}}
  if(m.jump&&!G.jumped&&G.s>G.jumpAt){G.jumped=1;G.jl=G.left*.28;G.jz=G.left-G.jl;G.jt=1.6;A.s('photo');toast('2 IS NOW 3','The clocks just sprang forward');say('penny','Where did the hour go? WHERE DID THE HOUR GO?')}if(G.jt>0){G.jt-=dt;G.left-=G.jl/1.6*dt}
  if(m.cake){if(G.slip>.12)G.cake-=G.slip*dt*7;if(G.off&&G.v>12)G.cake-=dt*6;if(G.cake<=0){G.cake=0;finish(false,'cake');return}}
  if(!m.booths&&G.s>=G.fin){finish(!m.papers||G.papers>=m.need,m.papers?'papers':'');return}
  if(m.booths&&G.s>=G.fin){finish(false);return}}
 if(G.left<=0&&!(G.open&&!G.timed)){G.left=0;finish(false,'time')}}

function finish(ok,why){G.state=ok?'done':'out';G.ok=ok;G.why=why;A.s(ok?'win':'lose');if(ok)toast('ON TIME!',G.left.toFixed(1)+' seconds to spare');else toast(why==='cake'?'FROSTING EVERYWHERE':why==='papers'?'NOT ENOUGH PAPERS':G.open?'OUT OF TIME':"IT'S FREE",'');const m=G.m;if(m){let st=0;if(ok){const k=G.left/G.tot;st=1+(k>.12?1:0)+(k>.21?1:0);if(m.cake)st=Math.min(st,G.cake>80?3:G.cake>50?2:1);if(m.papers)st=Math.min(st,G.papers>=m.papers-3?3:G.papers>=m.need+3?2:1);if(m.wave&&G.reds)st=Math.min(st,2)}G.stars=st;if(ok){const b=Save.d.best[m.id]||{};G.rec=G.left>(b.l||0);Save.d.best[m.id]={l:Math.max(b.l||0,G.left),s:Math.max(b.s||0,st)};Save.put()}}else if(G.open&&G.timed){G.rec=G.leg>(Save.d.far||0);Save.d.far=Math.max(Save.d.far||0,G.leg);Save.put()}
 setTimeout(()=>{if(G&&(G.state==='done'||G.state==='out')&&mode==='drive'){mode='res';A.quiet();ui('res')}},3100)}

/* a patient robot driver, for the title screen and for testing */
function bot(){const g=G.T.at(G.s+G.v*.35),c=G.c;let L=lanes(g).slice();if(g.th==='city'&&!g.one&&g.ln<4)L.push(.3);if(g.fk>2)L=[G.botSide>0?g.fk:-g.fk];if(g.fk>2&&!G.botSide)G.botSide=Math.random()<.5?-1:1;if(!g.fk)G.botSide=0;let best=null,bs=-1e9;for(const x of L){let sc=-Math.abs(x-G.x)*2.2+x*.5;for(const k of G.traf){const d=k.s-G.s;if(d>-8&&d<30+G.v*1.7&&Math.abs(k.x-x)<2.3)sc-=(90-d*.5)*(k.dir<0?1.5:1)}if(sc>bs){bs=sc;best=x}}let vt=999;for(let i=0;i<34;i++){const q=G.T.at(G.s+i*SEG),v=hold(q,c)*(G.m&&G.m.cake?.84:.93);vt=Math.min(vt,Math.sqrt(v*v+2*20*i*SEG))}
 if(G.m&&G.m.wave)vt=Math.min(vt,G.m.wave*1.0);if(G.m&&G.m.booths&&G.stop[G.sk]){const d=G.stop[G.sk].i*SEG+8-G.s;if(d<150)best=g.hw-1.9;if(d<130)vt=Math.min(vt,Math.sqrt(Math.max(0,2*19*d)))}
 if(G.m&&G.m.papers){const b=G.box.find(b=>!b.d);if(b&&b.i*SEG-G.s<90&&b.sd>0)best=g.hw-1.7}
 for(const k of G.traf){const d=k.s-G.s-k.l/2-3;if(d>-4&&d<60&&Math.abs(k.x-G.x)<2.0&&k.dir>0)vt=Math.min(vt,(d<5?k.v-2:k.v)+Math.sqrt(2*14*Math.max(0,d-7)))}
 const push=LATC/Math.sqrt(c.gr)*G.T.at(G.s).c*G.v*G.v;return{st:clamp((clamp((best-G.x)*2.4,-7,7)+push)/(10*c.gr),-1,1),br:G.v>vt+1?clamp((G.v-vt)/5,.2,1):0}}

/* ---- drawing ---- */
function envNow(){const m=G.m;if(m){const p=m.by==='s'?clamp(G.s/G.fin,0,1):clamp(1-G.left/G.tot,0,1),E=m.env;for(let i=1;i<E.length;i++)if(p<=E[i][0]){const a=E[i-1],b=E[i];return[ENV[a[1]],ENV[b[1]],(p-a[0])/(b[0]-a[0]||1)]}const l=ENV[E[E.length-1][1]];return[l,l,0]}
 const cyc=['day','golden','sunset','dusk','night','night','predawn','dawn','day'],u=((G.t/300+(G.hour||0))%1)*8,i=u|0;return[ENV[cyc[i]],ENV[cyc[i+1]],smooth((u-i)*1.6-.3)]}
let envKey='';
function frame(){const T=G.T;const [ea,eb,k]=envNow(),q=Math.round(k*40)/40,key=ea.fd+'|'+ea.sel+'|'+eb.sel+'|'+eb.fd+'|'+q+'|'+R.W+'|'+R.H;if(key!==envKey||PAL.rev!==R.crev){envKey=key;R.setEnv(mixEnv(ea,eb,q))}
 const bk=new Map();for(const c of G.traf){const i=c.s/SEG|0;let a=bk.get(i);if(!a)bk.set(i,a=[]);a.push(c)}
 const cs=Math.max(1,G.s-R.CZ),gi=clamp(G.s/SEG|0,0,(T.pos||[]).length-1),P=T.pos&&T.pos[gi]||[0,0,0];
 const e=R.env,air=[];if(e.sel>.03&&!(G.m&&G.m.comet)){for(let i=0;i<4;i++)air.push({a:i*1.57+.6+Math.sin(G.t*.01+i)*.05,el:.20+.05*Math.sin(i*3+G.t*.05),s:S.balloon[i%3],k:.30+.12*(i%2),l:5});air.push({a:((G.t*.035+2)%6.28),el:.33,s:S.plane,k:.42,l:4})}
 const st={t:now,bk,ridge:RIDGE.riverside,marks:hillMarks(P[0],P[1]),sunAz:G.sun||4.9,air,comet:G.m&&G.m.comet&&e.st>1?G.m.comet:0,cometEl:.30,clouds:1};
 // the comet sits ahead of you once you are above the fog
 if(st.comet)st.comet=T.at(G.fin).hd-.12;
 st.mid=()=>drawCar();
 R.world(T,{s:cs,x:G.x*.93,shake:G.shake?(Math.random()-.5)*G.shake:0},st);if(G.flash>0||G.fade>.25){const c=G.flash>0?0xffffffff:0xff20101a;for(let i=0;i<R.b.length;i+=G.flash>0?2:1)R.b[i]=c}
 if(!G.demo)hud();R.show();if(!G.demo)faces()}
function drawCar(){const g=G.T.at(G.s),z=R.CZ,s=R.f/z,X0=R.W/2+(G.x*.07)*s,gy=R.horY+(R.cy-G.T.y_(G.s))*s;
 let yaw=G.st*.15+clamp(g.c*G.v*.35,-.12,.12)*(G.v>5?1:0);let fr=Math.floor(G.flap)%5;if(G.spin>0){const a=(1-G.spin/1.25)*TAU*2*G.sd;yaw=Math.round(a/(TAU/16))*(TAU/16);fr=(now*12|0)%5}else yaw=clamp(Math.round(yaw/.10),-2,2)*.10;
 const l=0;R.shadow(X0,gy+R.ppm*.55,G.c.w*.62*s*1.15,s*.42,R.H);const sp=carSpr(carState(yaw,fr,G.brk?1:0));const bl=sp.base;R.blit(sp,X0,gy,s,l,R.H);if(G.street&&!(G.spin>0))CR.lamp(X0);
 for(const p of G.parts){const x=X0+p.x*s*1.25,y=gy+s*.35-p.y*s*1.1;if(p.k==='puff'){const r=Math.max(1,p.r*s*(1.6-p.t)),c=R.lut[C(G.off?'#c8a878':'#e8e4ea')];for(let v=-r|0;v<=r;v++)for(let u=-r|0;u<=r;u++)if(u*u+v*v<=r*r&&((x+u+y+v)&1)&&p.t>Math.random()*.2)px(x+u,y+v,c)}else if(p.k==='paper'){for(let v=0;v<4;v++)for(let u=0;u<6;u++)px(x+u,y+v,v===1||v===3?0xff9a9a9a:0xffffffff)}else px(x,y,0xff50c8ff)}}
const px=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<R.W&&y<R.H)R.b[y*R.W+x]=c};
const box=(x,y,w,h,c)=>{for(let j=Math.max(0,y|0);j<Math.min(R.H,(y|0)+h);j++)R.span(j,x,x+w,c)};
const dim=(x,y,w,h)=>{x|=0;y|=0;for(let j=Math.max(0,y);j<Math.min(R.H,y+h);j++)for(let i=Math.max(0,x);i<Math.min(R.W,x+w);i++){const k=j*R.W+i,c=R.b[k];R.b[k]=0xff000000|((c>>>2)&0x3f3f3f)}};
function txt(s,x,y,c,f,k,sh){k=k||1;const F=FONT.g[f||'s'];const go=(X,Y,c)=>{for(const ch of s){const g=F[ch]||F['?'];for(const p of g.P)for(let a=0;a<k;a++)for(let b=0;b<k;b++)px(X+p[0]*k+a,Y+p[1]*k+b,c);X+=g.a*k}};if(sh!==0)go(x+k,y+k,0xff20101a);go(x,y,c)}
const tw=(s,f,k)=>FONT.width(s,f)*(k||1);
const COL={w:rgba('#fff4dc'),y:rgba('#ffd23c'),r:rgba('#ff5a48'),g:rgba('#6ce08a'),p:rgba('#ff8ab8'),t:rgba('#58d8d0'),k:rgba('#1a1026'),d:rgba('#2c2044'),m:rgba('#8a7ca8')};
function clockTxt(){const m=G.m;if(!m)return'';const k=clamp(1-G.left/G.tot,0,1),a=m.clock[0]*60+m.clock[1],b=m.end[0]*60+m.end[1];let t;if(m.jump)t=G.jumped?180+30*clamp(1-G.left/(G.jz||1),0,1):lerp(a,119.9,clamp(G.s/G.jumpAt,0,1));else t=lerp(a,b,k);t=Math.floor(t);let h=(t/60|0)%24;const mm=(t%60+60)%60;return((h+11)%12+1)+':'+String(mm).padStart(2,'0')+(h<12?' AM':' PM')}
let safeB=0;
function hud(){const W=R.W,H=R.H,m=G.m,port=R.port,B=H-safeB;const free=G.open&&!G.timed,low=!free&&G.left<10&&(now*4|0)%2;
 const tm=free?'':G.left>=60?(G.left/60|0)+':'+String(G.left%60|0).padStart(2,'0'):G.left.toFixed(1),mph=String(Math.round(G.v*[1.78,2.0,2.237][G.c.id]));
 const g=G.T.at(G.s);let place=g.nm||'';if(g.f&&!g.ram)place=(g.f==='VB'?'Van Buren Blvd':g.f==='215'?'215 Fwy':g.f+' Fwy');
 if(port){const dh=74,y=B-dh;dim(0,y,W,H-y);box(0,y,W,1,COL.p);const pr=m?clamp(G.s/G.fin,0,1):G.street?clamp(1-((G.street.ch[0]||{i:0}).i*SEG-G.s)/260,0,1):clamp((G.s/SEG-(G.lb||0))/((G.fork?G.fork.i:1)-(G.lb||0)),0,1);box(0,y,W*pr,2,COL.y);
  map(4,y+7,62,60);txt(place,72,y+5,COL.t);
  if(free){txt(mph,72,y+20,COL.w,'p',3)}else{txt(tm,72,y+19,low?COL.r:COL.w,'p',3)}
  const xr=W-6;if(!free){txt(mph,xr-tw(mph,'p',2)+0,y+48,COL.w,'p',2);txt('MPH',xr-tw(mph,'p',2)-tw('MPH')-3,y+55,COL.m)}else txt('MPH',74+tw(mph,'p',3),y+34,COL.m);
  let l2=m?clockTxt():free?G.miles.toFixed(1)+' miles':'Stop '+(G.leg+1);txt(l2,72,y+55,COL.y);extra(72,y+44,62,1)}
 else{const y=B-66;dim(4,y,66,62);map(6,y+2,62,58);dim(W-118,y+14,114,48);txt(free?mph:tm,W-112,y+20,low?COL.r:COL.w,'p',2);if(!free){txt(mph,W-8-tw(mph,'p',1),y+24,COL.w,'p',1);txt('MPH',W-8-tw('MPH'),y+34,COL.m)}txt(m?clockTxt():free?G.miles.toFixed(1)+' miles':'Stop '+(G.leg+1),W-112,y+48,COL.y);txt(place,74,B-14,COL.t);extra(W-112,y+38,60,0)}
 // words over the road
 if(G.street&&G.state==='go')CR.tabs();if(G.exit&&!G.toast){const a='EXIT '+G.exit[0].toUpperCase(),b=G.x>g.hw+.6?'YOU ARE IN THE EXIT LANE':'MOVE RIGHT TO TAKE IT',Y=Math.round(H*.17);txt(a,(W-tw(a))/2|0,Y,COL.y);txt(b,(W-tw(b))/2|0,Y+11,COL.w)}
 const cy=Math.round(H*(port?.17:.13));if(G.state==='count'&&G.cd<3.05){const s=String(Math.ceil(G.cd));txt(s,(W-tw(s,'p',5))/2,cy,COL.y,'p',5)}
 if(G.toast){const t=G.toast,k=tw(t.a,'p',2)<W-10?2:1;const f=tw(t.a,'p',k)<W-6?'p':'s';txt(t.a,(W-tw(t.a,f,k))/2|0,cy,G.state==='out'?COL.r:COL.y,f,k);if(t.b)txt(t.b,(W-tw(t.b))/2|0,cy+8*k+6,COL.w)}else if(G.plus)txt(G.plus.s,(W-tw(G.plus.s))/2|0,cy+8,COL.g);
 if(G.fork&&!G.fork.flow){const d=G.fork.i*SEG-G.s;if(d<620&&d>0){for(const [n,s] of[[G.fork.L,-1],[G.fork.R,1]]){const [a,b]=legInfo(n),on=(G.x>0)===(s>0)&&d<330,[b1,b2]=[n.dir||'',n.toward],w=Math.max(tw(a,'s',2)+10,tw(b1),tw(b2))+10,x=s<0?4:W-4-w,yy=cy+20;box(x,yy,w,b1?43:33,on?rgba('#1c7a54'):rgba('#23443c'));box(x,yy,w,1,COL.w);box(x,yy+(b1?42:32),w,1,COL.w);txt(a,x+5,yy,COL.w,'s',2,0);if(b1)txt(b1,x+5,yy+19,COL.w,'s',1,0);txt(b2,x+5,yy+(b1?29:19),COL.w,'s',1,0);const ax=s<0?x+w-9:x+w-9;if(on)txt(s<0?'<':'>',ax-2,yy+4,COL.y,'s',1,0)}}}
 if(m&&m.booths&&G.sk<3&&G.near2<260&&G.near2>-34&&G.state==='go'){const s=G.near2>0?'PHONE '+Math.round(G.near2*3.28)+' FT':'STOP!';txt(s,(W-tw(s,'p'))/2|0,cy+4,G.near2<40?COL.r:COL.y,'p')}}
function extra(x,y,w,port){const m=G.m;if(!m)return;const bar=(k,c,l)=>{box(x,y+3,w,5,COL.k);box(x+1,y+4,(w-2)*clamp(k,0,1),3,c)};if(m.cake)bar(G.cake/100,G.cake>50?COL.p:COL.r);else if(m.papers){const s=G.papers+'/'+m.need;port?txt('Papers '+s,x,y-1,G.papers>=m.need?COL.g:COL.p):txt(s,x+64,y+10,COL.p)}else if(m.wave){const d=(G.v-m.wave)/m.wave;box(x,y+3,w,5,COL.k);box(x+w/2-w*.07,y+3,w*.14,5,COL.g);box(clamp(x+w/2+d*w,x,x+w-3),y+1,3,9,COL.w)}else if(m.sunclock)bar(G.left/G.tot,COL.y)}
/* a little road atlas */
function map(x,y,w,h){const T=G.T,P=T.pos;box(x,y,w,h,rgba('#1c2a3c'));if(!P)return;const i=clamp(G.s/SEG|0,0,P.length-1),p=P[i],city=T.s[i]&&T.s[i].th==='city',sc=G.ms=lerp(G.ms||.012,G.street?.075:city?.034:.0052,.04),cx=x+w/2,cy=y+h/2;const to=q=>[cx+(q[0]-p[0])*sc,cy+(q[1]-p[1])*sc];const ln=(a,b,c,t)=>{const n=Math.ceil(Math.max(Math.abs(a[0]-b[0]),Math.abs(a[1]-b[1])));if(n>400)return;for(let k=0;k<=n;k++){const X=a[0]+(b[0]-a[0])*k/(n||1)|0,Y=a[1]+(b[1]-a[1])*k/(n||1)|0;if(X>=x&&X<x+w&&Y>=y&&Y<y+h){px(X,Y,c);if(t&&X+1<x+w)px(X+1,Y,c)}}};
 for(const k in FWY){const f=FWY[k];let a=to(f[0]);for(let j=1;j<f.length;j++){const b=to(f[j]);if(Math.min(a[0],b[0])<x+w&&Math.max(a[0],b[0])>x&&Math.min(a[1],b[1])<y+h&&Math.max(a[1],b[1])>y)ln(a,b,rgba('#4a6484'));a=b}}
 if(G.street)CR.streets(ln,to,x,y,w,h);const st=city?2:4;for(let j=Math.max(0,i-160);j+st<P.length&&j<i+420;j+=st){if(T.s[j]&&T.s[j].tmp)continue;const a=to(P[j]),b=to(P[j+st]);if(Math.abs(a[0]-cx)>w&&Math.abs(b[0]-cx)>w)continue;ln(a,b,j<i?rgba('#8a5a78'):COL.p,1)}
 for(const [n,q] of Object.entries(NUMS)){const a=to(q),s=n.split(' ')[0];if(a[0]>x+1&&a[0]+tw(s)<x+w&&a[1]>y+2&&a[1]<y+h-8&&!city)txt(s,a[0],a[1]-4,COL.w,'s',1)}
 const b=(now*3|0)%2;box(cx-2,cy-2,4,4,b?COL.y:COL.w);const h2=P[i][2];px(cx+Math.sin(h2)*5,cy-Math.cos(h2)*5,COL.y);px(cx+Math.sin(h2)*4,cy-Math.cos(h2)*4,COL.y)}
const NUMS={'91':LL(-117.43,33.932),'60':LL(-117.45,34.018),'215':LL(-117.30,33.93),'15':LL(-117.565,33.95),'10':LL(-117.42,34.075),'215 n':LL(-117.325,34.04),'91 w':LL(-117.505,33.898)};
/* portraits and speech go on last, over the finished picture */
function faces(){if(!G.say)return;const c=R.x,s=G.say,port=R.port,im=PORT[s.w],W=R.W,w=port?W-8:Math.min(230,W-210),x=port?4:(W-w)/2-20|0,y=(port?R.H-safeB-74-42:R.H-safeB-40)-(G.street?20:0),n=Math.min(s.full.length,s.n|0);c.fillStyle='#1a1026';c.fillRect(x,y,w,38);c.fillStyle=s.w==='penny'?'#ffd23c':'#ff8ab8';c.fillRect(x,y,w,1);if(im)c.drawImage(im,x+2,y+2,34,34);
 const words=s.full.split(' '),L=[''];for(const q of words){if(FONT.width((L[L.length-1]+' '+q).trim())>w-44)L.push(q);else L[L.length-1]=(L[L.length-1]+' '+q).trim()}let k=0;c.fillStyle='#fff4dc';L.slice(0,3).forEach((l,i)=>{let X=x+40;for(const ch of l){if(k++>n)break;const g=FONT.g.s[ch]||FONT.g.s['?'];for(const p of g.P)c.fillRect(X+p[0],y+3+i*11+p[1],1,1);X+=g.a}k++})}
