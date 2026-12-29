/* PIX: a shared palette, index-colour sprites, and a small 3D baker that turns simple models into pixel sprites.
   Every pixel in the game world is a palette number, so sunset, night and fog are just palette swaps, the way arcade boards did it. */
'use strict';
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
function rng(seed){let a=seed>>>0||1;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const MAXC=1024,PAL={rgb:[[0,0,0]],em:[0],map:new Map(),n:1,rev:0};
/* C('#rrggbb') gives a palette number. A leading ! means the colour glows and ignores the time of day. */
let C=function(h){let i=PAL.map.get(h);if(i)return i;const e=h[0]==='!',s=e?h.slice(1):h,v=parseInt(s.slice(1),16);i=PAL.n++;if(i>=MAXC)throw Error('palette full');PAL.rgb[i]=[v>>16,v>>8&255,v&255];PAL.em[i]=e?1:0;PAL.map.set(h,i);PAL.rev++;return i};
const hex=(r,g,b)=>'#'+[r,g,b].map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
/* A five-step ramp from one colour: shadows lean violet, highlights lean warm. */
const _rc=new Map();
function ramp(h){let q=_rc.get(h);if(q)return q;const v=parseInt(h.slice(1),16),r=v>>16,g=v>>8&255,b=v&255;
 q=[.4,.62,.82,1,1.2].map((k,i)=>{const s=1-i/4,hi=i===4?22:0;return C(hex(r*k+s*14+hi,g*k+hi*.8,b*k+s*30+hi*.35))});_rc.set(h,q);return q}

class Spr{
 constructor(w,h,ppm){this.w=w|0;this.h=h|0;this.ppm=ppm||12;this.d=new Uint16Array(this.w*this.h);this.ax=this.w/2}
 px(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c;return this}
 get(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:0}
 rect(x,y,w,h,c){for(let j=Math.max(0,y|0),e=Math.min(this.h,(y|0)+(h|0));j<e;j++)for(let i=Math.max(0,x|0),f=Math.min(this.w,(x|0)+(w|0));i<f;i++)this.d[j*this.w+i]=c;return this}
 frame(x,y,w,h,c){return this.rect(x,y,w,1,c).rect(x,y+h-1,w,1,c).rect(x,y,1,h,c).rect(x+w-1,y,1,h,c)}
 ell(cx,cy,rx,ry,c){for(let j=Math.floor(cy-ry);j<=cy+ry;j++)for(let i=Math.floor(cx-rx);i<=cx+rx;i++){const u=(i+.5-cx)/rx,v=(j+.5-cy)/ry;if(u*u+v*v<=1)this.px(i,j,c)}return this}
 line(x0,y0,x1,y1,c,t){t=t||1;const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0)))||1;for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;t===1?this.px(Math.round(x),Math.round(y),c):this.rect(Math.round(x-t/2),Math.round(y-t/2),t,t,c)}return this}
 poly(p,c){let a=1e9,b=-1e9;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}for(let y=Math.max(0,Math.floor(a));y<=Math.min(this.h-1,b);y++){const X=[];for(let i=0;i<p.length;i++){const A=p[i],B=p[(i+1)%p.length],Y=y+.5;if((A[1]<=Y)!==(B[1]<=Y))X.push(A[0]+(Y-A[1])/(B[1]-A[1])*(B[0]-A[0]))}X.sort((m,n)=>m-n);for(let i=0;i+1<X.length;i+=2)for(let x=Math.round(X[i]);x<Math.round(X[i+1]);x++)this.px(x,y,c)}return this}
 /* checkerboard fill, for shade that stays pixel-honest */
 dith(x,y,w,h,c,k){k=k==null?.5:k;for(let j=y|0;j<y+h;j++)for(let i=x|0;i<x+w;i++)if(this.get(i,j)&&BAYER[(j&3)*4+(i&3)]<k)this.px(i,j,c);return this}
 outline(c){const o=this.d.slice(),w=this.w,h=this.h;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(!o[i]&&((x&&o[i-1])||(x<w-1&&o[i+1])||(y&&o[i-w])||(y<h-1&&o[i+w])))this.d[i]=c}return this}
 put(s,x,y){x|=0;y|=0;for(let j=0;j<s.h;j++)for(let i=0;i<s.w;i++){const v=s.d[j*s.w+i];if(v)this.px(x+i,y+j,v)}return this}
 text(str,x,y,c,font,k){return FONT.draw(this,str,x,y,c,font,k)}
 grain(n,cs,r){for(let i=0;i<n;i++){const x=r()*this.w|0,y=r()*this.h|0;if(this.get(x,y))this.px(x,y,cs[r()*cs.length|0])}return this}
}

/* Bitmap fonts, read off the two pixel typefaces at their native 8px. */
const FONT={g:{},
 load(){for(const [k,f,sz] of [['s','Silkscreen',8],['p','Press Start 2P',8]]){const c=document.createElement('canvas');c.width=20;c.height=14;const x=c.getContext('2d',{willReadFrequently:true});x.textBaseline='alphabetic';const G=this.g[k]={};
  for(let i=32;i<127;i++){const ch=String.fromCharCode(i);x.clearRect(0,0,20,14);x.font=sz+'px "'+f+'"';x.fillStyle='#fff';x.fillText(ch,2,10);const d=x.getImageData(0,0,20,14).data,P=[];for(let yy=0;yy<14;yy++)for(let xx=0;xx<20;xx++)if(d[(yy*20+xx)*4+3]>110)P.push([xx-2,yy-2]);G[ch]={a:Math.round(x.measureText(ch).width),P}}}},
 width(s,f){let w=0;const G=this.g[f||'s'];for(const ch of s)w+=(G[ch]||G['?']).a;return w},
 draw(sp,s,x,y,c,f,k){k=k||1;const G=this.g[f||'s'];for(const ch of s){const g=G[ch]||G['?'];for(const p of g.P)k===1?sp.px(x+p[0],y+p[1],c):sp.rect(x+p[0]*k,y+p[1]*k,k,k,c);x+=g.a*k}return sp}};

/* ---- the baker ---- */
class Model{
 constructor(){this.t=[]}
 tri(a,b,c,m){this.t.push([a,b,c,m]);return this}
 quad(a,b,c,d,m){return this.tri(a,b,c,m).tri(a,c,d,m)}
 box(x0,x1,y0,y1,z0,z1,m,o){o=o||{};const p=(x,y,z)=>[x,y,z];
  this.quad(p(x0,y0,z0),p(x0,y1,z0),p(x1,y1,z0),p(x1,y0,z0),o.back||m);this.quad(p(x1,y0,z1),p(x1,y1,z1),p(x0,y1,z1),p(x0,y0,z1),o.front||m);
  this.quad(p(x0,y1,z0),p(x0,y1,z1),p(x1,y1,z1),p(x1,y1,z0),o.top||m);this.quad(p(x0,y0,z1),p(x0,y1,z1),p(x0,y1,z0),p(x0,y0,z0),o.side||m);this.quad(p(x1,y0,z0),p(x1,y1,z0),p(x1,y1,z1),p(x1,y0,z1),o.side||m);return this}
 /* rings run rear to front; each ring is a list of points going round the body */
 loft(R,m,o){o=o||{};const n=R[0].length;for(let i=0;i+1<R.length;i++)for(let j=0;j<n;j++){const k=(j+1)%n,mm=o.mat?o.mat(i,j)||m:m;this.quad(R[i][j],R[i+1][j],R[i+1][k],R[i][k],mm)}
  for(const [r,f,c] of [[R[0],1,o.cap0],[R[R.length-1],0,o.cap1]]){if(c===null)continue;const q=r.reduce((a,p)=>[a[0]+p[0]/n,a[1]+p[1]/n,a[2]+p[2]/n],[0,0,0]);for(let j=0;j<n;j++){const a=r[j],b=r[(j+1)%n];f?this.tri(q,a,b,c||m):this.tri(q,b,a,c||m)}}return this}
 ball(x,y,z,rx,ry,rz,m,q){q=q||8;const v=(i,j)=>{const a=i/q*Math.PI,b=j/(q*1.5)*Math.PI*2;return[x+rx*Math.sin(a)*Math.cos(b),y+ry*Math.cos(a),z+rz*Math.sin(a)*Math.sin(b)]};for(let i=0;i<q;i++)for(let j=0;j<q*1.5;j++)this.quad(v(i,j),v(i,j+1),v(i+1,j+1),v(i+1,j),m);return this}
 wheel(x,y,z,r,w,m,hub){const n=12;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2,p=(s,t)=>[x+s*w/2,y+r*Math.sin(t),z+r*Math.cos(t)];this.quad(p(-1,a),p(-1,b),p(1,b),p(1,a),m);for(const s of[-1,1]){this.tri([x+s*w/2,y,z],p(s,a),p(s,b),m);const h=t=>[x+s*(w/2+.012),y+r*.58*Math.sin(t),z+r*.58*Math.cos(t)];this.tri([x+s*(w/2+.012),y,z],h(a),h(b),hub||m)}}return this}
}
/* Materials: a hex string becomes a shaded ramp, a leading = is flat, ! is flat and glowing. */
const _mat=new Map();
function matOf(m){let q=_mat.get(m);if(!q){q=m[0]==='='?{f:C(m.slice(1))}:m[0]==='!'?{f:C(m)}:{r:ramp(m)};_mat.set(m,q)}return q}
function bake(mod,o){const ppm=o.ppm,D=o.dist,h=o.camH,ow=Math.ceil(o.w*ppm)+4,oh=Math.ceil(o.h*ppm)+4,sp=new Spr(ow,oh,ppm),Z=new Float32Array(ow*oh).fill(1e9),cy=Math.cos(o.yaw||0),sy=Math.sin(o.yaw||0),cr=Math.cos(o.roll||0),sr=Math.sin(o.roll||0),cp=Math.cos(o.pitch||0),sP=Math.sin(o.pitch||0),F=ppm*D,base=oh-3-(o.lift||0)*ppm;
 const T=p=>{let x=p[0]*cr-p[1]*sr,y=p[0]*sr+p[1]*cr,z=p[2];const y2=y*cp+z*sP;z=-y*sP+z*cp;y=y2;return[x*cy+z*sy,y,-x*sy+z*cy]};
 const L=[-.42,.8,-.42];
 for(const [a,b,c,m] of mod.t){const A=T(a),B=T(b),E=T(c);let nx=(B[1]-A[1])*(E[2]-A[2])-(B[2]-A[2])*(E[1]-A[1]),ny=(B[2]-A[2])*(E[0]-A[0])-(B[0]-A[0])*(E[2]-A[2]),nz=(B[0]-A[0])*(E[1]-A[1])-(B[1]-A[1])*(E[0]-A[0]);const l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
  const vx=A[0],vy=A[1]-h,vz=A[2]+D;if(nx*vx+ny*vy+nz*vz>0){nx=-nx;ny=-ny;nz=-nz}
  const li=clamp((nx*L[0]+ny*L[1]+nz*L[2])*.5+.5,0,1),M=matOf(m),lv=M.r?li*4.6-.1:0;
  const S=[A,B,E].map(p=>{const z=p[2]+D;return[ow/2+F*p[0]/z,base+F*(h-p[1])/z-ppm*h,z]});
  const x0=Math.max(0,Math.floor(Math.min(S[0][0],S[1][0],S[2][0]))),x1=Math.min(ow-1,Math.ceil(Math.max(S[0][0],S[1][0],S[2][0]))),y0=Math.max(0,Math.floor(Math.min(S[0][1],S[1][1],S[2][1]))),y1=Math.min(oh-1,Math.ceil(Math.max(S[0][1],S[1][1],S[2][1])));
  const ar=(S[1][0]-S[0][0])*(S[2][1]-S[0][1])-(S[2][0]-S[0][0])*(S[1][1]-S[0][1]);if(Math.abs(ar)<1e-6)continue;
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const X=x+.5,Y=y+.5,w1=((X-S[0][0])*(S[2][1]-S[0][1])-(S[2][0]-S[0][0])*(Y-S[0][1]))/ar,w2=((S[1][0]-S[0][0])*(Y-S[0][1])-(X-S[0][0])*(S[1][1]-S[0][1]))/ar,w0=1-w1-w2;if(w0<-.001||w1<-.001||w2<-.001)continue;const z=w0*S[0][2]+w1*S[1][2]+w2*S[2][2],i=y*ow+x;if(z>=Z[i])continue;Z[i]=z;
   if(M.f)sp.d[i]=M.f;else{const q=Math.floor(lv+(BAYER[(y&3)*4+(x&3)]-.5)*(o.dith==null?.3:o.dith));sp.d[i]=M.r[clamp(q,0,4)]}}}
 if(o.ol!==0)sp.outline(C(o.ol||'#1a1026'));sp.base=3+(o.lift||0)*ppm;return sp}
