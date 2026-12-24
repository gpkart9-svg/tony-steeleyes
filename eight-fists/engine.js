// ===== maths
const TAU=Math.PI*2,DEG=Math.PI/180,clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t,sstep=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
 cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:a=>Math.hypot(a[0],a[1],a[2]),norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1e-9;return[a[0]/l,a[1]/l,a[2]/l]},
 perp:(a,d)=>{const k=a[0]*d[0]+a[1]*d[1]+a[2]*d[2];return V.norm([a[0]-d[0]*k,a[1]-d[1]*k,a[2]-d[2]*k])},mix:(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]};
// 3x3 row-major
const M={mul(a,b){const r=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return r},
 v:(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]],
 T:m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]],
 rot(ax,a){const c=Math.cos(a),s=Math.sin(a),t=1-c,[x,y,z]=ax;return[t*x*x+c,t*x*y-s*z,t*x*z+s*y,t*x*y+s*z,t*y*y+c,t*y*z-s*x,t*x*z-s*y,t*y*z+s*x,t*z*z+c]},
 frame(d,f){const n=V.cross(d,f);return[d[0],f[0],n[0],d[1],f[1],n[1],d[2],f[2],n[2]]},
 // rotation taking rest frame (d0,f0) to (d1,f1)
 align(d0,f0,d1,f1){return M.mul(M.frame(d1,V.perp(f1,d1)),M.T(M.frame(d0,V.perp(f0,d0))))},
 slerp(a,b,t){const r=M.mul(b,M.T(a));const c=clamp((r[0]+r[4]+r[8]-1)/2,-1,1),an=Math.acos(c);if(an<1e-4)return b;let ax=[r[7]-r[5],r[2]-r[6],r[3]-r[1]];if(V.len(ax)<1e-5)ax=[0,1,0];return M.mul(M.rot(V.norm(ax),an*t),a)}};
const RX=a=>M.rot([1,0,0],a),RY=a=>M.rot([0,1,0],a),RZ=a=>M.rot([0,0,1],a);
// ===== pose schema
const SCH={h:3,hr:3,cr:3,nr:3,L:3,R:3,el:3,er:3,pl:3,pr:3,dl:4,dr:4,lf:3,rf:3,la:4,ra:4,kl:3,kr:3,g:2,sl:4,sr:4,x:2};
const OFF={};let PN=0;for(const k in SCH){OFF[k]=PN;PN+=SCH[k]}
const SHAPE={fist:[86,100,52,0],palm:[4,8,12,3],claw:[-14,72,30,9],beak:[48,34,46,-5],cup:[50,62,18,2],knife:[2,6,38,-1],loose:[34,40,20,2],glove:[60,70,40,0],two:[4,4,55,0]};
function mk(base,o){const p=base?Float32Array.from(base):new Float32Array(PN);for(const k in o){let v=o[k];if(k=='s'){p.set(SHAPE[v],OFF.sl);p.set(SHAPE[v],OFF.sr);continue}if((k=='sl'||k=='sr')&&typeof v=='string')v=SHAPE[v];if(!(k in SCH))throw Error('pose key '+k);if(typeof v=='number')v=[v];for(let i=0;i<v.length;i++)if(v[i]!=null)p[OFF[k]+i]=v[i]}return p}
function mixPose(a,b,t,o){for(let i=0;i<PN;i++)o[i]=a[i]+(b[i]-a[i])*t;return o}
// ===== model
const B64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer};
const TA={uint8:Uint8Array,int8:Int8Array,uint16:Uint16Array,int16:Int16Array,uint32:Uint32Array};
function decodeModel(j){const buf=B64(j.b64);delete j.b64;const geo={};for(const nm in j.meshes){const m=j.meshes[nm],get=k=>new TA[m[k][2]](buf,m[k][0],m[k][1]),g=new THREE.BufferGeometry();
  const q=get('pos'),nq=get('nrm'),n=m.n,P=new Float32Array(n*3),N=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++){P[i*3+k]=q[i*4+k]/65535*m.sz+m.lo[k];N[i*3+k]=nq[i*4+k]/127}
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));
  const at=(k,s,nr)=>m[k]&&g.setAttribute(k=='uv'?'uv':k,new THREE.BufferAttribute(get(k),s,nr));at('si',4,false);at('sw',4,true);at('col',4,true);at('uv',2,true);at('m1',4,true);at('m2',4,true);at('m3',4,true);at('trim',4,true);at('mat',4,true);at('cut',1,true);
  g.setIndex(new THREE.BufferAttribute(get('idx'),1));g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1,0),4);geo[nm]=g}
 j.geo=geo;
 // rig rest data
 const I={};j.bones.forEach((b,i)=>I[b[0]]=i);const H=j.bones.map(b=>b.slice(2,5)),T=j.bones.map(b=>b.slice(5,8)),r={I,H,T,par:j.bones.map(b=>b[1])};
 for(const s of'LR'){const S=H[I['uarm'+s]],E=H[I['fore'+s]],W=H[I['hand'+s]],K=T[I['hand'+s]];const a={S,E,W,l1:V.len(V.sub(E,S)),l2:V.len(V.sub(W,E)),d1:V.norm(V.sub(E,S)),d2:V.norm(V.sub(W,E)),hd:V.norm(V.sub(K,W)),palm:j.axis['palm'+s]};
   a.palm=V.perp(a.palm,a.hd);a.hl=V.len(V.sub(K,W));a.f=V.perp([0,.15,1],a.d1);a.f2=V.perp(a.f,a.d2);r['arm'+s]=a;
   const h=H[I['thigh'+s]],k=H[I['shin'+s]],f=H[I['foot'+s]],t=H[I['toe'+s]];r['leg'+s]={h,k,f,t,l1:V.len(V.sub(k,h)),l2:V.len(V.sub(f,k)),d1:V.norm(V.sub(k,h)),d2:V.norm(V.sub(f,k)),fl:V.len(V.sub(t,f)),fd:V.norm([t[0]-f[0],0,t[2]-f[2]])}}
 r.kl=(r.legL.l1+r.legL.l2)/.86;r.ka=(r.armL.l1+r.armL.l2)/.54;r.mid=V.mul(V.add(H[I.uarmL],H[I.uarmR]),.5);j.rig=r;return j}
class Rig{constructor(model){this.m=model;this.r=model.rig;this.n=model.bones.length;this.R=new Array(this.n);this.P=new Array(this.n);this.u=new Float32Array(this.n*12);this.x=[0,0]}
 // pose -> bone matrices; coordinates: +x forward, +y up, +z toward camera
 solve(p){const r=this.r,I=r.I,H=r.H,R=this.R,P=this.P,g=(k,i=0)=>p[OFF[k]+i],v3=k=>[p[OFF[k]],p[OFF[k]+1],p[OFF[k]+2]];const kl=r.kl,ka=r.ka;
  const ori=(y,l,t)=>M.mul(RZ(-l*DEG),M.mul(RX(t*DEG),RY((90-y)*DEG)));
  const ph=[g('h',0)*kl,g('h',1)*kl,g('h',2)*kl];
  const hipC=V.mul(V.add(r.legL.h,r.legR.h),.5);const Rp=ori(g('hr'),g('hr',1),g('hr',2)),Rc=ori(g('cr'),g('cr',1),g('cr',2)),Rh=ori(g('nr'),g('nr',1),g('nr',2));
  const child=(c,pa)=>V.add(P[pa],M.v(R[pa],V.sub(H[c],H[pa])));
  let i=I.pelvis;R[i]=Rp;P[i]=V.add(ph,M.v(Rp,V.sub(H[i],hipC)));
  R[I.spine]=M.slerp(Rp,Rc,.5);P[I.spine]=child(I.spine,I.pelvis);R[I.chest]=Rc;P[I.chest]=child(I.chest,I.spine);R[I.neck]=M.slerp(Rc,Rh,.45);P[I.neck]=child(I.neck,I.chest);R[I.head]=Rh;P[I.head]=child(I.head,I.neck);
  const mid=V.add(P[I.chest],M.v(Rc,V.sub(r.mid,H[I.chest])));this.mid=mid;
  for(const s of'LR'){const a=r['arm'+s],sg=s=='L'?-1:1,low=s=='L'?'l':'r';const c=I['clav'+s],ua=I['uarm'+s],fo=I['fore'+s],ft=I['ftw'+s],ha=I['hand'+s];
   const tg=V.add(mid,V.mul(v3(s),ka));
   P[c]=child(c,I.chest);const s0=V.add(P[c],M.v(Rc,V.sub(H[ua],H[c])));const cd=V.norm(V.sub(s0,P[c])),td=V.norm(V.sub(tg,P[c]));const reach=clamp(V.len(V.sub(tg,s0))/(a.l1+a.l2),0,1);let ax=V.cross(cd,td);const al=V.len(ax);R[c]=al>1e-3?M.mul(M.rot(V.mul(ax,1/al),Math.min(.5,Math.asin(clamp(al,0,1))*.34*reach)),Rc):Rc;
   const S=P[ua]=V.add(P[c],M.v(R[c],V.sub(H[ua],H[c])));let d=V.sub(tg,S),L=V.len(d);const mx=(a.l1+a.l2)*.995;L=clamp(L,.12,mx);d=V.norm(d);
   let pole=v3('e'+low);if(V.len(pole)<.01)pole=[-.35,-1,sg*.45];pole=V.perp(pole,d);const ca=clamp((a.l1*a.l1+L*L-a.l2*a.l2)/(2*a.l1*L),-1,1),sa=Math.sqrt(1-ca*ca);
   const E=V.add(S,V.add(V.mul(d,a.l1*ca),V.mul(pole,a.l1*sa))),W=V.add(S,V.mul(d,L));const d1=V.norm(V.sub(E,S)),d2=V.norm(V.sub(W,E)),fl=V.mul(pole,-1);
   R[ua]=M.align(a.d1,a.f,d1,fl);const Rf=M.align(a.d2,a.f2,d2,fl);P[fo]=E;P[ha]=W;
   const dw=g('d'+low,3);let hd=d2;if(dw>.01)hd=V.norm(V.mix(d2,V.norm([g('d'+low,0),g('d'+low,1),g('d'+low,2)]),dw));
   let pv=v3('p'+low);if(V.len(pv)<.01)pv=[0,-.3,-sg];const pp=V.perp(pv,hd);R[ha]=M.align(a.hd,a.palm,hd,pp);
   const p0=V.perp(M.v(Rf,a.palm),d2),p1=V.perp(V.sub(pv,V.mul(V.sub(hd,d2),.0)),d2);let an=Math.atan2(V.dot(V.cross(p0,p1),d2),V.dot(p0,p1));if(sg*an>2.6)an-=sg*TAU;
   R[fo]=M.mul(M.rot(d2,an*.25),Rf);R[ft]=M.mul(M.rot(d2,an*.7),Rf);P[ft]=V.add(E,V.mul(d2,V.len(V.sub(H[ft],a.E))));
   const lat=V.cross(hd,pp),sh=k=>g('s'+low,k);
   for(let f=1;f<6;f++){const A=I['f'+f+'a'+s],B=I['f'+f+'b'+s];P[A]=child(A,ha);let r1,r2;if(f==1){const dir=V.norm(M.v(R[ha],V.sub(H[B],H[A]))),toP=V.dot(lat,dir)>0?V.mul(lat,-1):lat;const ax=V.norm(V.cross(dir,V.norm(V.add(V.mul(pp,1),V.mul(toP,.8)))));r1=M.rot(ax,sh(2)*.6*DEG);r2=M.rot(ax,sh(2)*1.35*DEG)}else{const sp=(3.4-f)*sh(3)*DEG*(V.dot(lat,M.v(R[ha],V.sub(H[I['f2a'+s]],H[I['f5a'+s]])))>0?1:-1);const q=M.rot(pp,0*sp);const e=(f-3)*4*(sh(0)>30?1:0);r1=M.mul(M.rot(lat,(sh(0)+e)*DEG),q);r2=M.mul(M.rot(lat,(sh(0)+sh(1)+e)*DEG),q)}
     R[A]=M.mul(r1,R[ha]);P[B]=V.add(P[A],M.v(R[A],V.sub(H[B],H[A])));R[B]=M.mul(r2,R[ha])}
   // leg
   const l=r['leg'+s],th=I['thigh'+s],si=I['shin'+s],fo2=I['foot'+s],to=I['toe'+s],q='a',lo=low+'a';const yaw=g(lo),heel=g(lo,1),fk=g(lo,2),pt=g(lo,3);
   const ft0=v3(low+'f');const lift=Math.sin(Math.max(0,heel)*DEG)*l.fl*(1-fk);const tgF=[ft0[0]*kl,ft0[1]*kl+l.f[1]+lift,ft0[2]*kl];
   const Hp=P[th]=V.add(P[I.pelvis],M.v(Rp,V.sub(H[th],H[I.pelvis])));d=V.sub(tgF,Hp);L=clamp(V.len(d),.15,(l.l1+l.l2)*.997);d=V.norm(d);
   const fdir=[Math.cos(yaw*DEG),0,Math.sin(yaw*DEG)];let kp=v3('k'+low);if(V.len(kp)<.01)kp=[fdir[0],.15,fdir[2]];kp=V.perp(kp,d);
   const c2=clamp((l.l1*l.l1+L*L-l.l2*l.l2)/(2*l.l1*L),-1,1),s2=Math.sqrt(1-c2*c2),K=V.add(Hp,V.add(V.mul(d,l.l1*c2),V.mul(kp,l.l1*s2))),F=V.add(Hp,V.mul(d,L));const e1=V.norm(V.sub(K,Hp)),e2=V.norm(V.sub(F,K)),bk=V.mul(kp,-1);
   R[th]=M.align(l.d1,[0,0,-1],e1,bk);R[si]=M.align(l.d2,[0,0,-1],e2,bk);P[si]=K;P[fo2]=F;
   const flat=M.align(l.fd,[0,1,0],fdir,[0,1,0]),lt=V.cross([0,1,0],fdir);let Rf0=M.mul(M.rot(lt,heel*DEG),flat);
   if(fk>.001){const kl_=V.norm(M.v(R[si],[1,0,0]));const Rk=M.mul(M.rot(kl_,pt*DEG),R[si]);Rf0=fk>.999?Rk:M.slerp(Rf0,Rk,fk);R[to]=M.mul(M.rot(kl_,0),Rf0)}else R[to]=heel>0?flat:Rf0;
   R[fo2]=Rf0;P[to]=V.add(F,M.v(Rf0,V.sub(H[to],H[fo2])))}
  // global flip/spin about hip
  const fl=g('g'),sp=g('g',1);if(Math.abs(fl)>.01||Math.abs(sp)>.01){const G=M.mul(RZ(-fl*DEG),RY(-sp*DEG));for(let k=0;k<this.n;k++){R[k]=M.mul(G,R[k]);P[k]=V.add(ph,M.v(G,V.sub(P[k],ph)))}}
  const u=this.u;for(let k=0;k<this.n;k++){const m=R[k],h=H[k],q=P[k],o=k*12;for(let a=0;a<3;a++){u[o+a*4]=m[a*3];u[o+a*4+1]=m[a*3+1];u[o+a*4+2]=m[a*3+2];u[o+a*4+3]=q[a]-(m[a*3]*h[0]+m[a*3+1]*h[1]+m[a*3+2]*h[2])}}
  this.x[0]=g('x');this.x[1]=g('x',1)}
 at(b,off){const k=this.r.I[b];return off?V.add(this.P[k],M.v(this.R[k],off)):this.P[k]}
 end(b){const k=this.r.I[b];return V.add(this.P[k],M.v(this.R[k],V.sub(this.r.T[k],this.r.H[k])))}}
// ===== materials
const GLOB={uTime:{value:0},uRimC:{value:new THREE.Color(1,.8,.6)},uRim2:{value:new THREE.Color(.3,.5,1)},uKey:{value:new THREE.Vector3(.4,.8,.6)},uKeyC:{value:new THREE.Color(1,1,1)},uFill:{value:new THREE.Color(.1,.1,.1)}};
const NB=43;
const SKV=`attribute vec4 si;attribute vec4 sw;uniform vec4 uB[${NB*3}];uniform float uGrow;
vec4 bR(int r){ivec4 k=ivec4(si+.5)*3+r;return uB[k.x]*sw.x+uB[k.y]*sw.y+uB[k.z]*sw.z+uB[k.w]*sw.w;}
#ifdef MORPH3
attribute vec4 m1;attribute vec4 m2;attribute vec4 m3;uniform vec3 uX;
vec3 restP(vec3 p){return p+(m1.xyz*uX.x+m2.xyz*uX.y+m3.xyz*uX.z)*.04;}
#else
vec3 restP(vec3 p){return p;}
#endif
`;
const NOISE=`float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
function fighterMat(kind,u,opt={}){const m=new THREE.MeshStandardMaterial({roughness:.6,metalness:0,side:kind=='gear'?THREE.DoubleSide:THREE.FrontSide,...opt});
 m.defines={...(m.defines||{}),[kind=='skin'?'IS_SKIN':kind=='gear'?'IS_GEAR':'IS_DYN']:1};if(kind=='skin')m.defines.MORPH3=1;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,GLOB);const dyn=kind=='dyn';
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+(dyn?'':SKV)+`attribute vec4 col;varying vec4 vC;varying vec3 vBP;varying vec3 vWN;
#ifdef IS_SKIN
varying vec2 vU;
#endif
#ifdef IS_GEAR
attribute vec4 trim;attribute vec4 mat;attribute float cut;varying vec4 vT;varying vec4 vM;varying float vCut;varying float vNz;
#endif`).replace('#include <beginnormal_vertex>',dyn?'#include <beginnormal_vertex>':`vec4 r0=bR(0),r1=bR(1),r2=bR(2);vec3 objectNormal=vec3(dot(r0.xyz,normal),dot(r1.xyz,normal),dot(r2.xyz,normal));`)
  .replace('#include <begin_vertex>',dyn?'vec3 transformed=position;vC=col;vBP=position;':`vec4 rp=vec4(restP(position),1.);vec3 transformed=vec3(dot(r0,rp),dot(r1,rp),dot(r2,rp));vC=col;vBP=position;
#ifdef IS_SKIN
vU=uv;
#endif
#ifdef IS_GEAR
vT=trim;vM=mat;vCut=cut;vNz=normal.z;
#endif
`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE+`varying vec4 vC;varying vec3 vBP;uniform float uTime;uniform vec3 uRimC,uRim2,uKey,uKeyC,uFlash,uFill;uniform float uFlashA;
#ifdef IS_SKIN
varying vec2 vU;uniform sampler2D uTex;
#endif
#ifdef IS_GEAR
varying vec4 vT;varying vec4 vM;varying float vCut;varying float vNz;uniform sampler2D uDecal;uniform vec3 uS2;
#endif
#ifdef IS_DYN
#define RIMK .22
#else
#define RIMK 1.
#endif
float gK=0.,gA=1.,gR=.6,gM=0.;
vec3 bump(vec3 N,vec3 vp,float h,float s){vec3 a=dFdx(vp),b=dFdy(vp);vec3 r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-s*g);}
`).replace('#include <map_fragment>',`gA=vC.a;
#ifdef IS_SKIN
vec3 tx=pow(texture2D(uTex,vU).rgb,vec3(2.2));diffuseColor.rgb=tx*vC.rgb;gR=.5+.12*n3(vBP*90.);
#endif
#ifdef IS_GEAR
if(vCut<0.)discard;gK=floor(vM.g*8.+.5);gR=vM.r;vec3 bc=vC.rgb;
if(vM.b>.1&&abs(vBP.x)<.42){vec2 du=vec2((vBP.x+.5)*.5+(gl_FrontFacing?(vNz<0.?.5:0.):(vNz<0.?.5:0.)),vBP.y/1.9);if(vNz<0.)du.x=1.-(vBP.x+.5)*.5;vec4 dc=texture2D(uDecal,du);bc=mix(bc,dc.rgb/max(dc.a,.01),dc.a);}
float tw=vT.a*.8;if(tw>.004){float e=smoothstep(tw,tw-.008,vCut);bc=mix(bc,vT.rgb,e);bc*=1.-.25*smoothstep(.02,0.,abs(vCut-tw));}
if(vM.a<.16)bc=mix(bc,vT.rgb,smoothstep(.09,.085,vM.a));if(uS2.r>=0.&&vM.a<.2)bc=mix(bc,uS2,smoothstep(.085,.09,vM.a)*smoothstep(.15,.145,vM.a));
if(!gl_FrontFacing)bc*=.45;
bc=pow(bc,vec3(2.2));
if(gK==0.){bc*=.93+.14*n3(vBP*260.);}
if(gK==1.){float s=sin(vBP.x*150.)*sin(vBP.y*110.+sin(vBP.x*75.)*1.5);bc*=1.+.10*smoothstep(.35,.5,s);}
if(gK==2.)gM=1.;
diffuseColor.rgb=bc;
#endif
#ifdef IS_DYN
diffuseColor.rgb=pow(vC.rgb,vec3(2.2));gK=uFill.x*0.+vKind;gR=gK==3.?.42:.7;if(gK!=3.&&!gl_FrontFacing)diffuseColor.rgb*=.75;
#endif
diffuseColor.rgb*=mix(.55,1.,gA);`).replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gM;')
  .replace('#include <normal_fragment_maps>',`#ifdef IS_GEAR
if(gK<1.5){float hh=n3(vBP*vec3(38.,16.,38.))*.9+n3(vBP*90.)*.25;normal=bump(normal,-vViewPosition,hh,.0035);}
if(gK==3.){float hh=n3(vBP*vec3(260.,60.,260.));normal=bump(normal,-vViewPosition,hh,.0016);}
#endif
#ifdef IS_SKIN
normal=bump(normal,-vViewPosition,n3(vBP*420.),.0004);
#endif
`).replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
{vec3 Vd=normalize(vViewPosition),Kd=normalize(uKey);float nl=dot(normal,Kd),fr=pow(1.-saturate(dot(normal,Vd)),3.);
float ao=gA;reflectedLight.indirectDiffuse*=mix(.35,1.,ao);reflectedLight.indirectSpecular*=ao*ao;reflectedLight.directDiffuse*=mix(.72,1.,ao);
#ifdef IS_SKIN
float wr=saturate((nl+.45)/1.45);reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.,.32,.2)*uKeyC*max(0.,wr-saturate(nl))*.34*ao;reflectedLight.indirectSpecular+=uKeyC*pow(1.-saturate(dot(normal,Vd)),4.)*.05*ao;
#endif
if(gK==3.){vec3 T=normalize(cross(normal,cross(vec3(0.,1.,0.),normal))+.0001);vec3 Hv=normalize(Kd+Vd);float th=dot(T,Hv);float sp=pow(sqrt(max(0.,1.-th*th)),70.);reflectedLight.directSpecular=(diffuseColor.rgb*2.2+.05)*sp*.55*uKeyC*saturate(nl+.3)*ao;}
if(gK==1.)reflectedLight.indirectSpecular+=diffuseColor.rgb*fr*1.1*ao;
float side=normal.x;reflectedLight.indirectSpecular+=(uRimC*smoothstep(.0,.9,-side+.35*normal.y)+uRim2*smoothstep(.0,.9,side+.35*normal.y))*fr*1.25*mix(.25,1.,ao)*(gK==3.?.6:1.)*RIMK;}`)
  .replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,uFlash,uFlashA);\n#include <opaque_fragment>');
  if(dyn){s.vertexShader=s.vertexShader.replace('attribute vec4 col;','attribute vec4 col;attribute float kd;varying float vKind;').replace('vC=col;','vC=col;vKind=kd;');s.fragmentShader=s.fragmentShader.replace('varying vec4 vC;','varying vec4 vC;varying float vKind;')}
 };m.customProgramCacheKey=()=>kind;return m}
function depthMat(kind,u){const m=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.DoubleSide});if(kind=='skin')m.defines={MORPH3:1};m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+SKV+(kind=='gear'?'attribute float cut;varying float vCut;':'')).replace('#include <begin_vertex>','vec4 r0=bR(0),r1=bR(1),r2=bR(2);vec4 rp=vec4(restP(position),1.);vec3 transformed=vec3(dot(r0,rp),dot(r1,rp),dot(r2,rp));'+(kind=='gear'?'vCut=cut;':''));if(kind=='gear')s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vCut;').replace('#include <map_fragment>','if(vCut<0.)discard;')};m.customProgramCacheKey=()=>'d'+kind;return m}
function inkMat(kind,u){return new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{...u,uInk:{value:new THREE.Color(.02,.015,.03)},uW:{value:.0023}},defines:kind=='skin'?{MORPH3:1}:{},vertexShader:SKV+(kind=='gear'?'attribute float cut;attribute vec4 mat;varying float vCut;':'')+`uniform float uW;void main(){vec4 r0=bR(0),r1=bR(1),r2=bR(2);vec4 rp=vec4(restP(position),1.);vec3 p=vec3(dot(r0,rp),dot(r1,rp),dot(r2,rp)),n=vec3(dot(r0.xyz,normal),dot(r1.xyz,normal),dot(r2.xyz,normal));${kind=='gear'?'vCut=cut;':''}vec4 mv=modelViewMatrix*vec4(p,1.);vec3 nn=normalize((modelViewMatrix*vec4(n,0.)).xyz);mv.xyz+=nn*uW${kind=='gear'?'*(abs(mat.g*8.-3.)<.4?.35:1.)':''};gl_Position=projectionMatrix*mv;}`,fragmentShader:(kind=='gear'?'varying float vCut;':'')+`uniform vec3 uInk;void main(){${kind=='gear'?'if(vCut<.02)discard;':''}gl_FragColor=vec4(uInk,1.);}`})}
// ===== cloth strips / tails
class Tails{constructor(rig,defs){this.rig=rig;this.c=defs.map(d=>({...d,n:d.n||9,p:null}));let nv=0,ni=0;for(const c of this.c){c.s=c.sides||(c.kind==3?7:4);c.o=nv;nv+=c.n*c.s;ni+=(c.n-1)*c.s*6}
  const g=this.g=new THREE.BufferGeometry(),P=this.P=new Float32Array(nv*3),N=this.N=new Float32Array(nv*3),C=new Uint8Array(nv*4),K=new Float32Array(nv),ix=[];const col=new THREE.Color();
  for(const c of this.c)for(let i=0;i<c.n;i++)for(let k=0;k<c.s;k++){const v=c.o+i*c.s+k;const e=c.tip&&i>=c.n-2?c.tip:c.col;const h=parseInt(e.slice(1),16);C[v*4]=h>>16;C[v*4+1]=h>>8&255;C[v*4+2]=h&255;C[v*4+3]=255;K[v]=c.kind||0;if(i<c.n-1){const a=v,b=c.o+i*c.s+(k+1)%c.s;ix.push(a,b,b+c.s,a,b+c.s,a+c.s)}}
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('col',new THREE.BufferAttribute(C,4,true));g.setAttribute('kd',new THREE.BufferAttribute(K,1));g.setIndex(ix);g.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,1,0),6)}
 update(rx,ry,dt,wind=0){const rig=this.rig,I=rig.r.I;dt=Math.min(dt,.033);const sp=[['chest',.135,[0,.08,0]],['pelvis',.14,[0,0,0]],['head',.115,[0,.1,.03]]].map(([b,r,o])=>{const q=rig.at(b,o);return[q[0]+rx,q[1]+ry,q[2],r]});for(const s of'LR'){const a=rig.at('thigh'+s),b=rig.at('shin'+s);for(const t of[.35,.75]){const q=V.mix(a,b,t);sp.push([q[0]+rx,q[1]+ry,q[2],.1])}}
  for(const c of this.c){const k=I[c.bone],a=V.add(rig.P[k],M.v(rig.R[k],V.sub(c.at,rig.r.H[k])));a[0]+=rx;a[1]+=ry;const dir=M.v(rig.R[k],c.dir||[0,-.3,-1]),sl=c.len/(c.n-1);
   if(!c.p||Math.abs(c.p[0][0]-a[0])>1){c.p=[];c.q=[];for(let i=0;i<c.n;i++){const e=[a[0]+dir[0]*sl*i*.5,a[1]-sl*i*.8,a[2]+dir[2]*sl*i*.5];c.p.push(e);c.q.push(e.slice())}}
   const dr=Math.pow(c.drag||.93,dt*60),gr=(c.grav||7)*dt*dt;const st=c.stiff||0;
   for(let i=1;i<c.n;i++){const p=c.p[i],q=c.q[i],vx=(p[0]-q[0])*dr,vy=(p[1]-q[1])*dr,vz=(p[2]-q[2])*dr;q[0]=p[0];q[1]=p[1];q[2]=p[2];const w=Math.sin(GLOB.uTime.value*3.1+i*.7+c.o)*.6+wind;p[0]+=vx+w*dt*dt*1.2;p[1]+=vy-gr;p[2]+=vz+Math.cos(GLOB.uTime.value*2.3+i*.9+c.o)*dt*dt*.7}
   c.p[0]=a.slice();if(i1(c))c.p[1]=[a[0]+dir[0]*sl/V.len(dir),a[1]+dir[1]*sl/V.len(dir),a[2]+dir[2]*sl/V.len(dir)];
   for(let it=0;it<4;it++){for(let i=1;i<c.n;i++){const A=c.p[i-1],Bp=c.p[i],d=V.sub(Bp,A),L=V.len(d)||1e-6,f=(L-sl)/L,fi=i==1?1:.5;for(let j=0;j<3;j++){Bp[j]-=d[j]*f*fi;if(i>1)A[j]+=d[j]*f*(1-fi)}
     if(st&&i>1){const pr=c.p[Math.max(0,i-2)];const e=V.sub(c.p[i-1],pr);for(let j=0;j<3;j++)Bp[j]+=(c.p[i-1][j]+e[j]-Bp[j])*st}}
    for(let i=1;i<c.n;i++){const p=c.p[i];for(const s of sp){const d=[p[0]-s[0],p[1]-s[1],p[2]-s[2]],L=V.len(d);if(L<s[3]){const f=s[3]/(L||1e-6);p[0]=s[0]+d[0]*f;p[1]=s[1]+d[1]*f;p[2]=s[2]+d[2]*f}}if(p[1]<.012)p[1]=.012}}
   let bn=V.norm(M.v(rig.R[k],c.wide||[1,0,0]));
   for(let i=0;i<c.n;i++){const p=c.p[i],T=V.norm(V.sub(c.p[Math.min(i+1,c.n-1)],c.p[Math.max(i-1,0)]));bn=V.perp(bn,T);const nn=V.cross(T,bn),t=i/(c.n-1);let w=c.w*(c.kind==3?(.55+1.5*t*(1-t)*1.5)*(1-t*t*t*.92):c.flare?1+c.flare*t:1),h=c.kind==3?w*.8:c.th||.004;if(c.braid)w*=1+.22*Math.sin(i*2.4),h=w*.85;
    for(let s=0;s<c.s;s++){const an=(s+.5)/c.s*TAU,ca=Math.cos(an),sa=Math.sin(an),v=(c.o+i*c.s+s)*3;const sq=c.kind==3?1:1.414;for(let j=0;j<3;j++){this.P[v+j]=p[j]+(bn[j]*ca*w+nn[j]*sa*h)*sq-(j==0?rx:j==1?ry:0);this.N[v+j]=c.kind==3?bn[j]*ca+nn[j]*sa:nn[j]*Math.sign(sa)}}}}
  this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=true}}
const i1=c=>c.fix;
