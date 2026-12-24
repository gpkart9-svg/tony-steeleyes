// Helpers that turn outlines into brush strokes. Used by lessons.js.
const svgP=document.createElementNS('http://www.w3.org/2000/svg','path');
const probe=mk(4,4).getContext('2d');
const inside=(d,x,y)=>probe.isPointInPath(typeof d==='string'?(inside.c[d]||(inside.c[d]=new Path2D(d))):d,x,y);inside.c={};
function pts(d,step=9){svgP.setAttribute('d',d);const n=svgP.getTotalLength(),m=Math.max(2,Math.ceil(n/step)),o=[];for(let i=0;i<=m;i++){const q=svgP.getPointAtLength(n*i/m);o.push([q.x,q.y])}return o}
// smooth curve through points
function sm(a,closed){const n=a.length,g=i=>closed?a[(i+n)%n]:a[clamp(i,0,n-1)];let d=`M${a[0]}`;for(let i=0;i<(closed?n:n-1);i++){const[p,q,r,s]=[g(i-1),g(i),g(i+1),g(i+2)];d+=`C${[q[0]+(r[0]-p[0])/6,q[1]+(r[1]-p[1])/6,r[0]-(s[0]-q[0])/6,r[1]-(s[1]-q[1])/6,r[0],r[1]].map(v=>v.toFixed(1))}`}return d+(closed?'Z':'')}
const poly=(a,open)=>'M'+a.map(p=>p.map(v=>+v.toFixed(1)).join(' ')).join('L')+(open?'':'Z');
const ell=(x,y,a,b=a)=>`M${x-a} ${y}A${a} ${b} 0 1 1 ${x+a} ${y}A${a} ${b} 0 1 1 ${x-a} ${y}Z`;
const rect=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}Z`;
const at=(a,x,y,s=1,r=0,fx=1)=>a.map(([u,v])=>{u*=s*fx;v*=s;return[x+u*Math.cos(r)-v*Math.sin(r),y+u*Math.sin(r)+v*Math.cos(r)]});
// pressure: a number, or a list spread along the stroke
const press=(p,t)=>{if(p==null)return .6;if(typeof p==='number')return p;const u=t*(p.length-1),i=Math.min(p.length-2,u|0);return lerp(p[i],p[i+1],u-i)};
const st=(b,c,z,d,p,o={})=>{const a=typeof d==='string'?pts(d,o.step):d;return{b,c,z,p:a.map((q,i)=>[q[0],q[1],press(p,i/(a.length-1))]),...o}};
// scrub back and forth inside a shape
function scrub(b,c,z,d,{gap=z*.5,ang=0,p=.6,wob=4,inset=0,seed=3,...o}={}){
  const r=rng(seed),a=pts(d,14),C=Math.cos(ang),S=Math.sin(ang),u=a.map(([x,y])=>[x*C+y*S,-x*S+y*C]);
  const X0=Math.min(...u.map(q=>q[0])),X1=Math.max(...u.map(q=>q[0])),Y0=Math.min(...u.map(q=>q[1])),Y1=Math.max(...u.map(q=>q[1])),out=[];let flip=0;
  const cols=[].concat(c);
  for(let v=Y0+gap/2+inset;v<Y1-inset;v+=gap){let run=[];const go=()=>{if(run.length>2){const cut=Math.round(inset/10);run=run.slice(cut,run.length-cut);if(run.length>1){if(flip++%2)run.reverse();const m=run.length;out.push({b,c:cols[r()*cols.length|0],z,p:run.map((q,i)=>[q[0],q[1],press(p,i/(m-1))]),...o})}}run=[]};
    const w=r()*9;
    for(let t=X0;t<=X1;t+=10){const vv=v+Math.sin(t/60+w)*wob,x=t*C-vv*S,y=t*S+vv*C;inside(d,x,y)?run.push([x,y]):go()}go()}
  return out;
}
// many short touches inside a shape; ang(x,y) gives their direction
function touches(b,c,z,d,n,len,ang,{p=[.7,.8,.4],seed=7,sort,not,...o}={}){
  const r=rng(seed),a=pts(d,20),X0=Math.min(...a.map(q=>q[0])),X1=Math.max(...a.map(q=>q[0])),Y0=Math.min(...a.map(q=>q[1])),Y1=Math.max(...a.map(q=>q[1])),out=[],cols=typeof c==='function'?c:()=>[].concat(c)[r()*[].concat(c).length|0];
  let guard=n*12;while(out.length<n&&guard--){let x=lerp(X0,X1,r()),y=lerp(Y0,Y1,r());if(!inside(d,x,y)||(not&&inside(not,x,y)))continue;
    const k=4,q=[],L=len*(.7+r()*.6),col=cols(x,y,r);let u=x,v=y;const a0=typeof ang==='function'?ang:()=>ang;
    for(let i=0;i<=k;i++){q.push([u,v,press(p,i/k)]);const g=a0(u,v)+(r()-.5)*.16;u+=Math.cos(g)*L/k;v+=Math.sin(g)*L/k}
    out.push({b,c:col,z:z*(.8+r()*.4),p:q,...o})}
  if(sort)out.sort((s,t)=>s.p[0][1]-t.p[0][1]);return out;
}
// keep only the parts of a path that pass a test
function runs(b,c,z,a,ok,p=.7,o={}){const out=[];let run=[];const go=()=>{if(run.length>1)out.push(st(b,c,z,run,p,o));run=[]};for(const q of a)ok(q[0],q[1])?run.push(q):go();go();return out}
const shape=(c,d,b='block',o={})=>({b,c,z:0,p:pts(d,7).map(q=>[q[0],q[1],1]),...o});
const flat=a=>a.flat(9);
