/* TRACK: turns real Riverside streets and the real freeways around them into road the renderer can draw.
   A track is a list of 5 metre slices. */
'use strict';
const SEG=5;
class Track{
 constructor(name){this.name=name;this.s=[];this.hd=0;this.y=0;this.marks=[]}
 get len(){return this.s.length*SEG}
 at(s){return this.s[clamp(Math.floor(s/SEG),0,this.s.length-1)]}
 add(o){const p=this.s[this.s.length-1];this.hd+=(o.c||0)*SEG;this.y+=(o.g||0)*SEG;const g=Object.assign({c:0,hw:7,th:'city',nm:'',ln:4,sp:[],wl:[],rd:null},o,{y:this.y,hd:this.hd,i:this.s.length});this.s.push(g);return g}
 y_(s){const i=clamp(s/SEG,0,this.s.length-1.001),a=i|0;return lerp(this.s[a].y,this.s[a+1].y,i-a)}
 put(i,s,x,o){const g=this.s[i|0];if(g)g.sp.push(Object.assign({s,x},o))}
 /* join another track on the end */
 append(t){const n=this.s.length,dy=(n?this.s[n-1].y:0)-(t.s[0]?t.s[0].y:0);for(const g of t.s){g.i+=n;g.y+=dy;for(const w of g.wl)w.u+=0;this.s.push(g)}for(const m of t.marks){m.i+=n;this.marks.push(m)}this.pos=(this.pos||[]).concat(t.pos||[]);this.y=this.s[this.s.length-1].y;return n}
 wall(i,x,tex,o){const g=this.s[i|0];if(g)g.wl.push(Object.assign({x,t:tex,h:tex.hm,u:(i|0)*SEG},o))}
}

/* ---------------- Riverside ---------------- */
const RIV={ready:false,
 init(){if(this.ready)return;const M=window.MAP,n=[];for(let i=0;i<M.nodes.length;i+=2)n.push({x:M.nodes[i],z:M.nodes[i+1],e:[]});this.n=n;
  for(const [a,b,nm,ln,one,lim,med,art] of M.edges){const A=n[a],B=n[b],L=Math.hypot(A.x-B.x,A.z-B.z);if(L<.5)continue;const e={a,b,nm:M.names[nm],ln,one,art,L};A.e.push(e);B.e.push(e)}
  this.g=new Map();M.buildings.forEach((b,i)=>{const k=Math.floor(b[0]/60)+','+Math.floor(b[1]/60);let q=this.g.get(k);if(!q)this.g.set(k,q=[]);q.push(i)});this.ready=true},
 near(x,z){this.init();let b=0,d=1e9;this.n.forEach((q,i)=>{if(!q.e.length)return;const D=(q.x-x)**2+(q.z-z)**2;if(D<d){d=D;b=i}});return b},
 /* node nearest to where two named streets cross */
 cross(a,b){this.init();let best=-1,bd=1e9;const A=[],B=[];this.n.forEach((q,i)=>{if(q.e.some(e=>e.nm===a))A.push(i);if(q.e.some(e=>e.nm===b))B.push(i)});for(const i of A)for(const j of B){const d=Math.hypot(this.n[i].x-this.n[j].x,this.n[i].z-this.n[j].z);if(d<bd){bd=d;best=i}}if(best<0||bd>120)console.warn('no crossing',a,b,bd|0);return best},
 path(from,to,like){const N=this.n,D=new Float64Array(N.length).fill(1e12),P=new Int32Array(N.length).fill(-1),E=[],Q=[[0,from]];D[from]=0;
  while(Q.length){let m=0;for(let i=1;i<Q.length;i++)if(Q[i][0]<Q[m][0])m=i;const [d,u]=Q[m];Q[m]=Q[Q.length-1];Q.pop();if(d>D[u])continue;if(u===to)break;for(const e of N[u].e){const v=e.a===u?e.b:e.a,c=d+e.L*(like&&like.includes(e.nm)?.35:e.art?1:1.7);if(c<D[v]){D[v]=c;P[v]=u;E[v]=e;Q.push([c,v])}}}
  const r=[];for(let v=to;v!==-1;v=P[v])r.push({v,e:E[v]});return r.reverse()},
 /* pts: node ids to visit in order. Returns a finished Track with real buildings beside it. */
 route(name,pts,like,seed){this.init();const N=this.n;let P=[];for(let i=0;i+1<pts.length;i++){const q=this.path(pts[i],pts[i+1],like);if(i)q.shift();P=P.concat(q)}
  // resample to slices
  const X=[],Z=[],E=[],V=[];for(let i=0;i+1<P.length;i++){const a=N[P[i].v],b=N[P[i+1].v],e=P[i+1].e;X.push(a.x);Z.push(a.z);E.push(e);V.push(P[i].v)}const L=N[P[P.length-1].v];X.push(L.x);Z.push(L.z);V.push(P[P.length-1].v);return this.line(name,X,Z,E,V,seed||7,9,6)},
 /* any run of points becomes road: X,Z points, E the street each stretch belongs to, V the map node at each point */
 line(name,X,Z,E,V,seed,w1,w2){const N=this.n,T=new Track(name),r=rng(seed);
  const cum=[0];for(let i=1;i<X.length;i++)cum.push(cum[i-1]+Math.hypot(X[i]-X[i-1],Z[i]-Z[i-1]));const tot=cum[cum.length-1],n=Math.floor(tot/SEG),px=[],pz=[],pe=[];let j=0;for(let i=0;i<=n;i++){const d=i*SEG;while(j<X.length-2&&cum[j+1]<d)j++;const k=(d-cum[j])/(cum[j+1]-cum[j]||1);px.push(lerp(X[j],X[j+1],k));pz.push(lerp(Z[j],Z[j+1],k));pe.push(E[Math.min(j,E.length-1)])}
  // headings, unwrapped then smoothed so corners become drivable sweeps
  let h=[];for(let i=0;i<n;i++)h.push(Math.atan2(px[i+1]-px[i],-(pz[i+1]-pz[i])));for(let i=1;i<n;i++){while(h[i]-h[i-1]>Math.PI)h[i]-=2*Math.PI;while(h[i]-h[i-1]<-Math.PI)h[i]+=2*Math.PI}
  const sm=(a,w)=>{const c=[0];for(const v of a)c.push(c[c.length-1]+v);return a.map((_,i)=>{const l=Math.max(0,i-w),q=Math.min(a.length,i+w+1);return(c[q]-c[l])/(q-l)})};const raw=h.slice();h=sm(sm(h,w1),w2);
  T.hd=h[0];T.pos=[];let hill=r()*6;for(let i=0;i<n;i++){const e=pe[i],c=i?(h[i]-h[i-1])/SEG:0,ln=clamp(e.ln,1,2),hw=e.one?ln*2*1.75+1.6:ln*3.5+1.4;
   const g=.022*Math.sin(i*.043+hill)*smooth(i/30)*smooth((n-i)/30)+.012*Math.sin(i*.11+hill*2);T.add({c,g,hw:Math.max(6.6,hw),ln:e.one?ln*2:ln*2,one:e.one,nm:e.nm,th:'city',raw:raw[i]});T.pos.push([px[i],pz[i],raw[i]])}
  T.hd0=h[0];
  // crossings with their real names
  for(let k=1;k<V.length-1;k++){const q=N[V[k]];if(!q)continue;const mine=new Set([E[k-1].nm,E[k]&&E[k].nm]),ot=q.e.filter(e=>!mine.has(e.nm));const turn=E[k]&&E[k-1].nm!==E[k].nm;if(!ot.length&&!turn)continue;const i=Math.round(cum[k]/SEG);if(i<6||i>n-6)continue;if(T.marks.length&&i-T.marks[T.marks.length-1].i<9)continue;const e=ot[0]||E[k],big=ot.some(e=>e.art)||turn;T.marks.push({i,nm:turn?E[k].nm:e.nm,big,turn});for(let u=-1;u<=1;u++)if(T.s[i+u])T.s[i+u].x=1;if(T.s[i-2])T.s[i-2].zb=1;if(T.s[i+2])T.s[i+2].zb=1}
  this.dress(T,r);return T},
 dress(T,r){const M=window.MAP,used=new Set(),n=T.s.length,occ=[new Uint8Array(n),new Uint8Array(n)];
  for(let i=2;i<n;i++){const [x,z,a]=T.pos[i],fx=Math.sin(a),fz=-Math.cos(a),rx=Math.cos(a),rz=Math.sin(a),hw=T.s[i].hw;
   for(const side of[-1,1]){let best=null,bo=1e9;const cx=x+rx*side*26,cz=z+rz*side*26;for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++){const q=this.g.get((Math.floor(cx/60)+u)+','+(Math.floor(cz/60)+v));if(!q)continue;for(const id of q){if(used.has(id))continue;const b=M.buildings[id],dx=b[0]-x,dz=b[1]-z,al=dx*fx+dz*fz;if(al<0||al>=SEG)continue;const la=(dx*rx+dz*rz)*side;if(la<hw||la>64)continue;const ca=Math.abs(Math.cos(b[4])*fx+Math.sin(b[4])*fz),ex=(ca*b[2]+Math.sqrt(1-ca*ca)*b[3]),dp=(ca*b[3]+Math.sqrt(1-ca*ca)*b[2]);const off=la-dp/2;if(off<bo){bo=off;best={id,b,ex,dp,off}}}}
    if(!best||best.off>42)continue;used.add(best.id);const st=M.styles[best.b[6]],house=st==='house',L=clamp(Math.round(best.ex/SEG),2,16),d=Math.max(best.off,hw+(house?8:4.4)),dep=clamp(best.dp,6,26),i0=Math.max(3,i-(L>>1));const o=occ[side<0?0:1];let ok=0;for(let k=0;k<L;k++){const q=i0+k;if(q>=n-1||o[q]||T.s[q].x)break;ok++}if(ok<2)continue;
    const fl=house?1:clamp(best.b[5],1,12),tex=wallTex(st==='clinic'?'stucco':(st==='warehouse'||st==='hangar')&&fl>2?'office':st,fl,best.id%7),rc=house?['#8a5a48','#6a6a74','#a86a48','#5a5058'][best.id%4]:null;for(let k=0;k<ok;k++){o[i0+k]=house?1:2;T.wall(i0+k,side*d,tex,{u:k*SEG,dep,roof:house?rc:null,cap:k===0,end:k===ok-1,L:ok*SEG,house,far:house?side*(d+dep):0})}}}
  // yards, trees, lamps, signs
  const near=(nm,re)=>re.test(nm);let last=-9;
  for(let i=4;i<n-2;i++){const g=T.s[i],down=/Market|Main|Mission Inn|University|Orange St|Lemon|Lime|^\d+(st|nd|rd|th)|Fourteenth/.test(g.nm),mag=near(g.nm,/Magnolia|Victoria|Brockton/),R=side=>occ[side<0?0:1][i];if(g.x)continue;
   for(const side of[-1,1]){const hw=g.hw,k=i*2+(side>0?1:0);
    if(i%8===(side>0?0:4)){T.put(i,down?S.rain:S.hlamp,side*(hw+1.1),{f:side<0?0:1,solid:.4});}
    else if(mag&&i%6===3)T.put(i,S.palms[k%4],side*(hw+2.2),{solid:.5});
    else if(down&&i%9===6)T.put(i,S.palms[(k*3)%4],side*(hw+1.6),{solid:.5});
    else if(!down&&!mag&&r()<.13)T.put(i,r()<.35?S.palms[r()*4|0]:r()<.3?S.jac[r()*2|0]:S.shade[r()*3|0],side*(hw+2.4+r()*2),{solid:.6});
    if(!R(side)&&r()<.34)T.put(i,r()<.4?S.orange[r()*2|0]:S.shade[r()*3|0],side*(hw+9+r()*16),{});
    if(R(side)===1&&r()<.3)T.put(i,S.bush[r()*3|0],side*(hw+5+r()*2),{});
    if(!down&&side<0&&i%11===5)T.put(i,S.pole,side*(hw+2.8),{solid:.4});
    if(down&&r()<.1)T.put(i,S.dudes[r()*4|0],side*(hw+1.8+r()),{})}
   if(i%70===30)T.put(i,speedSign(/Magnolia|Arlington|Central|Van Buren|Jurupa/.test(g.nm)?40:30),g.hw+1.3,{});
   if(i-last>120&&i>50&&!R(1)&&r()<.2){last=i;T.put(i,BOARDS[(i>>3)%BOARDS.length](),g.hw+15,{})}}
  for(const m of T.marks){const g=T.s[m.i];if(m.big){m.sig=[];const o={sig:m,f:0};T.put(m.i+1,S.sig[2],g.hw+1.2,o);T.put(m.i-1,streetSign(m.nm),-g.hw-1.4,{})}else T.put(m.i-1,streetSign(m.nm),g.hw+1.4,{});}
  // chevrons on the outside of tight bends
  for(let i=8;i<n-8;i++){const c=T.s[i].c;if(Math.abs(c)>.0075&&i%4===0&&!T.s[i].x)T.put(i,arrow(Math.sign(c)),-Math.sign(c)*(T.s[i].hw+1.9),{f:0})}}
};


/* ---------------- the freeways ---------------- */
const LL=(lon,lat)=>[(lon+117.409)*92320,(33.97-lat)*110900];
/* exits in the places I know them to be: [freeway, name, lon, lat] */
const EXITS=[['91','Mission Inn Ave',-117.366,33.981],['91','14th St',-117.3715,33.9745],['91','Central Ave',-117.387,33.955],['91','Arlington Ave',-117.3872,33.9466],['91','Madison St',-117.409,33.9365],['91','Adams St',-117.4235,33.928],['91','Van Buren Blvd',-117.4385,33.918],['91','Tyler St',-117.4565,33.9075],['91','La Sierra Ave',-117.468,33.9],['91','Magnolia Ave',-117.487,33.8885],['91','McKinley St',-117.517,33.8835],
 ['15','Hidden Valley Pkwy',-117.557,33.905],['15','Second St Norco',-117.56,33.918],['15','Sixth St Norco',-117.558,33.9305],['15','Limonite Ave',-117.551,33.975],['15','Jurupa St',-117.548,34.047],
 ['60','Etiwanda Ave',-117.5235,34.0185],['60','Country Village Rd',-117.5,34.015],['60','Pedley Rd',-117.475,34.0105],['60','Pyrite St',-117.458,34.0105],['60','Valley Way',-117.437,34.0095],['60','Rubidoux Blvd',-117.4055,34.0055],['60','Market St',-117.378,34.0035],['60','Main St',-117.3675,34],
 ['215','University Ave',-117.3395,33.9755],['215','M L King Blvd',-117.3335,33.966],['215','Watkins Dr',-117.312,33.9555],['215','Box Springs Rd',-117.298,33.9455],['215','Eucalyptus Ave',-117.286,33.931],['215','Alessandro Blvd',-117.286,33.917],['215','Cactus Ave',-117.282,33.9095],['215','Columbia Ave',-117.345,34.003],['215','Center St',-117.338,34.0165],['215','Barton Rd',-117.329,34.0345],['215','Washington St',-117.314,34.048],
 ['10','Pepper Ave',-117.352,34.066],['10','Riverside Ave',-117.3705,34.067],['10','Cedar Ave',-117.3965,34.068],['10','Sierra Ave',-117.4365,34.0675],['10','Citrus Ave',-117.4525,34.0675],['10','Cherry Ave',-117.4885,34.0675],['10','Etiwanda Ave',-117.5235,34.0675],
 ['VB','Mockingbird Canyon Rd',-117.415,33.8903],['VB','Wood Rd',-117.351,33.8842],['VB','Trautwein Rd',-117.334,33.8874],['VB','Barton Rd',-117.311,33.888]].map(e=>({f:e[0],n:e[1],p:LL(e[2],e[3])}));
/* rough elevations in feet, blended between known places */
const ELV=[[-117.375,33.978,850],[-117.549,33.882,680],[-117.55,34.02,780],[-117.47,34.01,760],[-117.38,34.0,800],[-117.349,33.99,920],[-117.336,33.97,1060],[-117.312,33.955,1330],[-117.293,33.9455,1640],[-117.286,33.93,1570],[-117.277,33.888,1510],[-117.33,33.887,1640],[-117.37,33.8825,1330],[-117.42,33.893,1000],[-117.44,33.917,790],[-117.4,33.944,840],[-117.33,34.034,1010],[-117.3,34.064,1010],[-117.37,34.067,1130],[-117.45,34.0675,1100],[-117.545,34.066,1010]].map(e=>[...LL(e[0],e[1]),e[2]*.3048]);
const elev=(x,z)=>{let a=0,b=0;for(const e of ELV){const w=1/((e[0]-x)**2+(e[1]-z)**2+4e5)**1.6;a+=e[2]*w;b+=w}return a/b};
const FN={'91':'Riverside Fwy','60':'Pomona Fwy','215':'Interstate 215','15':'Ontario Fwy','10':'San Bernardino Fwy','VB':'Van Buren Blvd'};
function scene(f,x,z){const lon=x/92320-117.409,lat=33.97-z/110900;
 if(f==='VB')return lon<-117.40?'orchard':'grass';if(f==='91')return lat>33.94?'suburb':lon>-117.445?'orchard':lon>-117.50?'canyon':'suburb';if(f==='15')return lat<33.96?'grass':lat<34.0?'orchard':'city5';if(f==='60')return lon<-117.51?'city5':lon<-117.40?'desert':'suburb';if(f==='10')return'city5';
 return lat>34.0?'grass':lat>33.968?'suburb':lat>33.925?'desert':'grass'}
/* A trip is a list of parts. City parts: {c:[nodes], like}. Freeway parts: {f:'91', a:[lon,lat], b:[lon,lat]}. */
function trip(name,parts,o){o=o||{};RIV.init();const T=new Track(name),K=o.k||.25,seed=o.seed||5,r=rng(seed);let prev=null;
 const P=[];// [x,z,step,kind,part]
 const bits=parts.map(p=>{if(p.c)return{city:RIV.route(name,p.c,p.like,seed+P.length+1)};const q=window.FWY[p.f],n=a=>{const [x,z]=LL(a[0],a[1]);let b=0,d=1e9;q.forEach((v,i)=>{const D=(v[0]-x)**2+(v[1]-z)**2;if(D<d){d=D;b=i}});return b};let i=n(p.a),j=n(p.b);const s=i<=j?q.slice(i,j+1):q.slice(j,i+1).reverse();return{f:p.f,pts:s,to:p.to,p}});
 // group consecutive freeway parts so that interchanges bend naturally
 const out=[];for(const b of bits){if(b.city)out.push(b);else{const l=out[out.length-1];if(l&&l.fw)l.fw.push(b);else out.push({fw:[b]})}}
 out.forEach((b,bi)=>{if(b.city){T.append(b.city);return}
  const ends=[];const pv=out[bi-1],nx=out[bi+1];let pts=[];if(pv){const a=pv.city.pos,q=a[a.length-1];pts.push([q[0],q[1],'ramp',null])}for(const w of b.fw)for(const q of w.pts)pts.push([q[0],q[1],w.f,w]);if(nx){const q=nx.city.pos[0];pts.push([q[0],q[1],'ramp',null])}
  pts=pts.filter((p,i)=>!i||Math.hypot(p[0]-pts[i-1][0],p[1]-pts[i-1][1])>30);
  const X=[],Z=[],F=[],W=[];for(let i=0;i+1<pts.length;i++){const a=pts[i],q=pts[i+1],L=Math.hypot(a[0]-q[0],a[1]-q[1]),ram=a[2]==='ramp'||q[2]==='ramp',jn=!ram&&a[2]!==q[2],st=SEG/(ram?Math.min(1,Math.max(K,200/L)):jn?.5:K),n=Math.max(1,Math.round(L/st));for(let k=0;k<n;k++){X.push(lerp(a[0],q[0],k/n));Z.push(lerp(a[1],q[1],k/n));F.push(ram?'ramp':q[2]);W.push(ram?null:q[3])}}
  const n=X.length;let h=[];for(let i=0;i<n;i++){const j=Math.min(n-1,i+1),q=j-1;h.push(Math.atan2(X[j]-X[q],-(Z[j]-Z[q])))}const un=()=>{for(let i=1;i<n;i++){while(h[i]-h[i-1]>Math.PI)h[i]-=2*Math.PI;while(h[i]-h[i-1]<-Math.PI)h[i]+=2*Math.PI}};un();
  const sm=(a,w)=>{const c=[0];for(const v of a)c.push(c[c.length-1]+v);return a.map((_,i)=>{const l=Math.max(0,i-w),q=Math.min(a.length,i+w+1);return(c[q]-c[l])/(q-l)})};const raw=h.slice();h=sm(sm(h,16),12);
  if(pv){const p=pv.city.s[pv.city.s.length-1].hd;let q=h[0]-p;q-=2*Math.PI*Math.round(q/(2*Math.PI));const sh=p+q-h[0];h=h.map(v=>v+sh);for(let i=0;i<50&&i<n;i++)h[i]-=q*(1-smooth(i/50))}
  if(nx){const p=nx.city.s[0].hd;let q=p-h[n-1];q-=2*Math.PI*Math.round(q/(2*Math.PI));for(let i=0;i<50&&i<n;i++)h[n-1-i]+=q*(1-smooth(i/50))}
  const Q=new Track(name);Q.pos=[];let ey=elev(X[0],Z[0]);const E=sm(X.map((x,i)=>elev(x,Z[i])),14);
  for(let i=0;i<n;i++){const f=F[i],ram=f==='ramp',c=clamp(i?(h[i]-h[i-1])/SEG:0,-1/(ram?60:235),1/(ram?60:235)),g=clamp((i?E[i]-E[i-1]:0)*(ram?.5:.62)/SEG,-.07,.075)+(ram?0:.014*Math.sin(i*.07+seed))+(ram?.02*Math.sin(i/9):0),near=Math.min(Math.abs(i-0),n-i);const sc=ram?'suburb':scene(f,X[i],Z[i]),ln=ram?2:f==='VB'?2:f==='15'||f==='10'?4:3;let hw=ln*1.8+1.6;Q.add({c,g,hw,ln,one:1,opp:!ram,ram,f,nm:ram?'Ramp':FN[f],th:sc,hdr:h[i]});Q.s[i].hd=h[i];Q.pos.push([X[i],Z[i],raw[i]])}
  // ease road width through ramps
  const hs_=sm(Q.s.map(g=>g.hw),5);Q.s.forEach((g,i)=>g.hw=hs_[i]);
  dressFwy(Q,b.fw,r,{X,Z,F,W,pv,nx});T.append(Q)});
 // straighten joins: one continuous heading list for the backdrop
 for(let i=1;i<T.s.length;i++){let d=T.s[i].hd-T.s[i-1].hd;d-=2*Math.PI*Math.round(d/(2*Math.PI));T.s[i].hd=T.s[i-1].hd+d}
 return T}
const FLORA={canyon:[['bush',.30,3,14],['oak',.10,8,34],['rock',.10,4,12],['agave',.06,3,8]],suburb:[['palms',.12,4,12],['euc',.08,6,18],['bush',.14,3,6],['jac',.03,6,16]],city5:[['palms',.12,4,14],['bush',.10,3,5],['euc',.05,8,20]],grass:[['oak',.06,8,40],['bush',.12,3,16],['rock',.05,4,14],['euc',.07,6,18]],orchard:[['bush',.05,3,5],['palms',.05,4,6]],desert:[['bush',.20,3,24],['rock',.24,4,20],['agave',.08,3,12],['palmS',.03,5,14]]};
function dressFwy(T,fw,r,q){const n=T.s.length,used=new Set();let wl=null,wr=null,wc=0;
 // what the shield signs say at each change of freeway
 for(let i=1;i<n;i++){const f=q.F[i],p=q.F[i-1];if(f!==p&&f!=='ramp'){const w=q.W[i];if(w&&w.to){const at=Math.max(2,i-26);T.put(at,guide(['>'+(f==='VB'?'VAN BUREN':f),w.to[0].toUpperCase(),w.to[1]]),T.s[at].hw+4.2,{});T.put(Math.min(n-1,i+24),guide(['>'+(f==='VB'?'VAN BUREN':f),w.to[0].toUpperCase()]),T.s[Math.min(n-1,i+24)].hw+3.4,{})}}}
 const ex=[];for(const e of EXITS){let b=-1,d=520;for(let i=8;i<n-8;i++)if(q.F[i]===e.f){const D=Math.hypot(q.X[i]-e.p[0],q.Z[i]-e.p[1]);if(D<d){d=D;b=i}}if(b>0&&!ex.some(x=>Math.abs(x.i-b)<24))ex.push({i:b,n:e.n})}ex.sort((a,b)=>a.i-b.i);T.marks=ex.map(e=>({i:e.i,nm:e.n,exit:1}));
 const nearX=i=>ex.some(e=>i>e.i-42&&i<e.i+4);
 for(const e of ex){T.put(e.i,overpass(e.n.toUpperCase()),-T.s[e.i].hw*.55,{wide:1});if(e.i>24)T.put(e.i-20,guide([e.n,'EXIT']),T.s[e.i-20].hw+6.6,{});for(let k=-26;k<13;k++){const g=T.s[e.i-15+k];if(g&&!g.ram&&!g.rd)g.rd=k<0?[[g.hw+(k<-18?(k+26)*.17:1.4),k<-18?.4+(k+26)*.22:2.2],[0,g.hw]]:[[g.hw+1.4+k*k*.09,2.4],[0,g.hw]]}}
 for(let i=0;i<n;i++){const g=T.s[i],hw=g.hw,oc=-(hw*2+1.4),lOut=g.opp?oc-hw:-hw,x=q.X[i],z=q.Z[i];
  if(g.opp)T.wall(i,-hw-.5,WALLS.krail(),{thin:1});
  if(wc--<=0){wc=24+r()*30|0;const t=g.th,p=r();wr=wl=null;if(t==='suburb'){if(p<.45)wr='sound';if(r()<.45)wl='sound'}else if(t==='desert'){if(p<.45)wr='cut';if(r()<.45)wl='cut'}else if(t==='city5'){if(p<.3)wr='sound'}else if(t==='grass'&&p<.6){wr='fence';wl='fence'}else if(t==='canyon'&&p<.35)wr='cut'}
  const nx=nearX(i),R=g.ram||nx?null:wr,Lw=g.ram?null:wl,prev=T.s[i-1];if(R)T.wall(i,hw+(R==='fence'?6:3.2),WALLS[R](),{cap:!prev||prev.rw!==R,dep:R==='cut'?30:.4});if(Lw)T.wall(i,lOut-(Lw==='fence'?6:3.2),WALLS[Lw](),{cap:!prev||prev.lw!==Lw,dep:Lw==='cut'?30:.4});g.rw=R;g.lw=Lw;
  if(g.ram){T.wall(i,hw+.5,WALLS.rail(),{thin:1});T.wall(i,-hw-.5,WALLS.rail(),{thin:1})}
  const bR=R==='sound'||R==='cut',bL=Lw==='sound'||Lw==='cut';
  for(const [k,ch,a,f] of FLORA[g.th]||[]){const L=[].concat(S[k]);for(const side of[-1,1]){if(r()>=ch||(side>0?bR||nx:bL))continue;const d=a+r()*r()*(f-a);T.put(i,L[r()*L.length|0],side>0?hw+d:lOut-d,{solid:.5})}}
  if(g.th==='orchard'&&i%2===0&&!g.ram)for(let v=0;v<5;v++){if(!nx)T.put(i,S.orange[(i+v)&1],hw+8+v*6.5,{});T.put(i,S.orange[(i+v)&1],lOut-7-v*6.5,{})}
  if(i%12===0&&!nx)T.put(i,S.hlamp,hw+1.4,{f:1,solid:.4});if(i%12===6&&g.opp)T.put(i,S.hlamp,lOut-1.2,{f:0});
  if(i%110===60&&!nx)T.put(i,speedSign(55),hw+1.8,{});if(i%62===40&&!nx&&!bR&&!g.ram)T.put(i,BOARDS[(i*7>>4)%BOARDS.length](),hw+15,{});
  // March Field: bombers parked by the road
  const lon=x/92320-117.409,lat=33.97-z/110900;if(!g.ram&&lat<33.912&&lon>-117.29&&i%14===0)for(const s of[-1,1])T.put(i,S.bomber,s>0?hw+26:lOut-24,{f:s<0?1:0});
  if(Math.abs(g.c)>.0032&&i%5===0&&!nx)T.put(i,arrow(Math.sign(g.c)),-Math.sign(g.c)*(hw+1.6),{});
  if(i%9===4&&q.F[i]==='15'&&lat<33.94&&lat>33.91)T.put(i,S.horse,hw+9+r()*10,{f:r()<.5?1:0})}}
/* places people start from, finish at, or fork at */
const XY={DT91:[-117.3705,33.9745],MK60:[-117.378,34.0038],EI:[-117.3564,33.9934],CO:[-117.5475,33.8825],ML:[-117.5505,34.02],VB91:[-117.4385,33.917],MF:[-117.277,33.888],BX:[-117.2935,33.9455],SB:[-117.2975,34.0645],ON:[-117.5442,34.0665]};
