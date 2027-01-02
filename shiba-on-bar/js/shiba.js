// Kohi the Shiba. The body is sculpted from distance fields into one smooth skin,
// then covered with shells of real-time fur. Arms are fur tubes that bend to reach anything.
'use strict';

const SD={
  len:(x,y,z)=>Math.sqrt(x*x+y*y+z*z),
  ell:(p,c,r)=>{const x=(p[0]-c[0])/r[0],y=(p[1]-c[1])/r[1],z=(p[2]-c[2])/r[2],k=SD.len(x,y,z),q=SD.len(x/r[0],y/r[1],z/r[2]);return k<1e-5?-Math.min(...r):k*(k-1)/q;},
  cap:(p,a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=p[0]-a[0],py=p[1]-a[1],pz=p[2]-a[2];const t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz));return SD.len(px-bx*t,py-by*t,pz-bz*t)-lerp(ra,rb,t);},
  u:(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;},
  s:(a,b,k)=>-SD.u(-a,b,k),
};
// Surface nets: smooth mesh from a distance function.
function surface(f,min,max,n){
  const sz=[max[0]-min[0],max[1]-min[1],max[2]-min[2]],h=Math.max(...sz)/n,N=sz.map(s=>Math.ceil(s/h)+2),[X,Y,Z]=N;
  const v=new Float32Array(X*Y*Z),id=(i,j,k)=>i+X*(j+Y*k),P=(i,j,k)=>[min[0]+(i-.5)*h,min[1]+(j-.5)*h,min[2]+(k-.5)*h];
  for(let k=0;k<Z;k++)for(let j=0;j<Y;j++)for(let i=0;i<X;i++)v[id(i,j,k)]=f(P(i,j,k));
  const vi=new Int32Array(X*Y*Z).fill(-1),pos=[],E=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){
    const c=[];let m=0;for(let q=0;q<8;q++){const a=v[id(i+(q&1),j+((q>>1)&1),k+(q>>2))];c.push(a);if(a<0)m++;}
    if(m===0||m===8)continue;let x=0,y=0,z=0,t=0;
    for(const [a,b] of E){if((c[a]<0)===(c[b]<0))continue;const s=c[a]/(c[a]-c[b]);x+=lerp(a&1,b&1,s);y+=lerp((a>>1)&1,(b>>1)&1,s);z+=lerp(a>>2,b>>2,s);t++;}
    const p=P(i,j,k);vi[id(i,j,k)]=pos.length/3;pos.push(p[0]+x/t*h,p[1]+y/t*h,p[2]+z/t*h);}
  const idx=[],quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d);};
  for(let k=1;k<Z-1;k++)for(let j=1;j<Y-1;j++)for(let i=1;i<X-1;i++){const s=v[id(i,j,k)]<0;
    if(s!==(v[id(i+1,j,k)]<0))quad(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],!s);
    if(s!==(v[id(i,j+1,k)]<0))quad(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],!s);
    if(s!==(v[id(i,j,k+1)]<0))quad(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],!s);}
  const g=new THREE.BufferGeometry(),pa=new Float32Array(pos),no=new Float32Array(pos.length),e=h*.6;
  for(let i=0;i<pa.length;i+=3){const p=[pa[i],pa[i+1],pa[i+2]],d=a=>{const q=p.slice(),r=p.slice();q[a]+=e;r[a]-=e;return f(q)-f(r);};
    for(let it=0;it<2;it++){const q=f(p);const nx=d(0),ny=d(1),nz=d(2),l=SD.len(nx,ny,nz)||1;p[0]-=q*nx/l*.8;p[1]-=q*ny/l*.8;p[2]-=q*nz/l*.8;}
    const nx=d(0),ny=d(1),nz=d(2),l=SD.len(nx,ny,nz)||1;no[i]=nx/l;no[i+1]=ny/l;no[i+2]=nz/l;pa[i]=p[0];pa[i+1]=p[1];pa[i+2]=p[2];}
  g.setAttribute('position',new THREE.BufferAttribute(pa,3));g.setAttribute('normal',new THREE.BufferAttribute(no,3));g.setIndex(idx);return g;
}

const COATS={
  red:{b:'#cd9d66',d:'#9a6636',c:'#fffaf0',t:'#dca468'}, sesame:{b:'#a0703f',d:'#33221a',c:'#fdf4e4',t:'#c08a58'},
  cream:{b:'#ecd3a8',d:'#d3ae78',c:'#fdf6e8',t:'#f7e6c6'}, tan:{b:'#2a2220',d:'#171211',c:'#f4e6d2',t:'#4b3c36'},
};
const K={};
K.furMat=function(o){
  const m=new THREE.MeshLambertMaterial({vertexColors:true}); m.userData.u={uLen:{value:o.len},uDen:{value:o.den},uComb:{value:V3(...(o.comb||[0,-.5,0]))},uT:K.uT};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,m.userData.u);
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      attribute float aShell;attribute float aFur;attribute vec3 aRest;uniform float uLen,uT;uniform vec3 uComb;varying float vS,vF;varying vec3 vR,vNv,vVv;`)
     .replace('#include <begin_vertex>',`vec3 transformed=position;vS=aShell;vF=aFur;vR=aRest;float L=uLen*aFur*aShell;vec3 cb=uComb-normal*dot(uComb,normal);
      transformed+=normal*L*(1.-.28*aShell)+cb*L*aShell*1.15+vec3(sin(uT*1.7+aRest.y*22.),0.,cos(uT*1.3+aRest.x*19.))*L*aShell*.05;`)
     .replace('#include <project_vertex>','#include <project_vertex>\nvNv=normalize(normalMatrix*objectNormal);vVv=normalize(-mvPosition.xyz);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying float vS,vF;varying vec3 vR,vNv,vVv;uniform float uDen;
      vec3 h3(vec3 p){p=fract(p*vec3(.1031,.103,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}`)
     .replace('#include <color_fragment>',`#include <color_fragment>
      vec3 q=vR*uDen;vec3 c=floor(q);vec3 h=h3(c);vec3 f=fract(q)-.5-(h-.5)*.5;float lenv=mix(.45,1.,h.x);
      if(vS>0.){float rr=.62*(1.-vS/lenv*.82);if(vS>lenv||dot(f,f)>rr*rr||vF<.03)discard;}
      vec3 h2=h3(floor(q*.16)+7.);diffuseColor.rgb*=mix(mix(.5,.84,diffuseColor.b),1.22,pow(vS,.7))*mix(.84,1.14,h.y)*mix(.9,1.08,h2.x);if(vF<.03)diffuseColor.rgb*=1.5;`)
     .replace('#include <opaque_fragment>',`float rim=pow(1.-abs(dot(normalize(vNv),normalize(vVv))),2.6);outgoingLight+=diffuseColor.rgb*rim*vS*vec3(1.25,1.05,.85)*.85;
      #include <opaque_fragment>`);};
  return m;
};
K.fur=function(geo,o,p){ // geo needs color + aFur attributes
  const n=K.shells,g=new THREE.InstancedBufferGeometry(); g.index=geo.index; for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);
  if(!g.attributes.aRest)g.setAttribute('aRest',g.attributes.position.clone()); geo.userData.rest=g.attributes.aRest;
  const sh=new Float32Array(n);for(let i=0;i<n;i++)sh[i]=i/(n-1);g.setAttribute('aShell',new THREE.InstancedBufferAttribute(sh,1));g.instanceCount=n;
  const m=new THREE.Mesh(g,K.furMat(o));m.frustumCulled=false;m.receiveShadow=true;if(p)p.add(m);
  const cs=new THREE.Mesh(geo,K.shadowOnly);cs.castShadow=true;cs.frustumCulled=false;m.add(cs);m.userData.cs=cs;return m;
};
K.paint=function(geo,fn){const p=geo.attributes.position,c=new Float32Array(p.count*3),f=new Float32Array(p.count),t=COL();
  for(let i=0;i<p.count;i++){const r=fn(p.getX(i),p.getY(i),p.getZ(i),geo.attributes.normal,i);t.copy(r[0]);c[i*3]=t.r;c[i*3+1]=t.g;c[i*3+2]=t.b;f[i]=r[1];}
  geo.setAttribute('color',new THREE.BufferAttribute(c,3));geo.setAttribute('aFur',new THREE.BufferAttribute(f,1));return geo;};

// ---- Shapes. Model space faces +z; the whole dog is turned to face the counter.
const HS=.11; // head unit in metres
K.sdHead=p=>{const x=Math.abs(p[0]),q=[x,p[1],p[2]];
  let d=SD.ell(q,[0,.12,-.02],[.9,.86,.9]);
  d=SD.u(d,SD.ell(q,[.43,-.25,.2],[.57,.55,.58]),.34);                // cheeks
  d=SD.u(d,SD.cap(q,[0,-.22,.62],[0,-.29,1.24],.39,.215),.26);          // muzzle
  d=SD.u(d,SD.ell(q,[.14,-.37,1.04],[.18,.16,.28]),.13);              // flews
  d=SD.u(d,SD.cap(q,[0,-.52,.5],[0,-.5,1.08],.2,.13),.12);            // jaw
  d=SD.u(d,SD.ell(q,[.3,.34,.62],[.2,.13,.14]),.24);                 // brow
  d=SD.s(d,SD.ell(q,[.345,.1,.86],[.14,.1,.12]),.12);               // eye sockets
  d=SD.u(d,SD.ell(q,[0,-.5,-.25],[.72,.66,.66]),.4);                 // ruff
  return d;};
K.sdEar=p=>{let d=SD.cap([p[0],p[1],p[2]*1.9],[0,0,0],[0,.72,.06],.37,.05);d=Math.max(d,-(p[1]+.2));
  return SD.s(d,SD.cap([p[0],p[1],(p[2]-.2)*1.5],[0,.02,0],[0,.55,.04],.23,.03),.06);};
K.sdBody=p=>{const x=Math.abs(p[0]),q=[x,p[1],p[2]];
  let d=SD.ell(q,[0,.5,-.01],[.172,.19,.16]); d=SD.u(d,SD.ell(q,[0,.8,.015],[.15,.2,.14]),.1);
  d=SD.u(d,SD.ell(q,[.1,.9,.0],[.075,.085,.08]),.07); d=SD.u(d,SD.cap(q,[0,.93,0],[0,1.1,.01],.115,.1),.07);
  d=SD.u(d,SD.cap(q,[.085,.42,.0],[.095,.12,.0],.1,.055),.06); return d;};
K.sdPaw=p=>{const x=p[0];let d=SD.ell(p,[0,.002,0],[.031,.024,.042]);
  for(const [a,z] of [[-.0225,.034],[-.0078,.046],[.0078,.046],[.0225,.034]])d=SD.u(d,SD.ell(p,[a,-.002,z],[.0108,.0165,.019]),.006);
  return SD.u(d,SD.cap(p,[0,.008,-.01],[0,.02,-.045],.026,.027),.02);};

K.build=function(save){
  K.uT={value:0}; K.shells=R.q.fur; K.shadowOnly=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false});
  const C=COATS[save.coat]||COATS.red, c={b:COL(C.b),d:COL(C.d),c:COL(C.c),t:COL(C.t)}, mix=(a,b,t)=>a.clone().lerp(b,clamp(t)), dark=COL('#1d120d');
  const root=K.root=grp(0,0,0); const bod=K.bod=grp(0,0,0,root); bod.rotation.y=Math.PI; const torso=K.torso=grp(0,0,0,bod);

  // Body
  const bg=surface(K.sdBody,[-.24,.04,-.22],[.24,1.24,.22],74), waist=.655;
  K.underApron=(x,y,z)=>{const a=Math.abs(Math.atan2(x,z));if(y<waist+.012&&y>.27&&a<2.35)return 1;const hw=lerp(.145,.085,sst(waist,.9,y));return (z>0&&y<.93&&y>waist-.01&&Math.abs(x)<hw)?1:0;};
  K.paint(bg,(x,y,z)=>{const front=sst(-.02,.09,z)*(1-sst(.08,.13,Math.abs(x)));let k=mix(c.b,c.c,front);k=mix(k,c.d,sst(-.06,-.14,z)*(1-sst(.02,.11,Math.abs(x)))*.5);k=mix(k,c.c,sst(.26,.16,y));
    return [k,K.underApron(x,y,z)?.0:Math.abs(y-1.025+.035*Math.cos(Math.atan2(x,z)))<.03?.35:lerp(.75,1.1,sst(.75,1.05,y))];});
  K.fbody=K.fur(bg,{len:.032,den:330,comb:[0,-1.0,0]},torso);

  // Apron: the same skin pushed outward and trimmed to cut
  const ap=surface(p=>K.sdBody(p)-.016-(p[1]<waist?sst(waist,.3,p[1])*.022:0),[-.27,.24,-.25],[.27,.96,.25],74);
  {const p=ap.attributes.position,I=ap.index.array,o=[];const inA=i=>{const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.abs(Math.atan2(x,z));if(y<.285)return 0;if(y<waist+.014)return a<2.52+Math.sin(y*26)*.03;return z>0&&y<.915&&Math.abs(x)<lerp(.15,.088,sst(waist,.9,y));};
    for(let i=0;i<I.length;i+=3)if(inA(I[i])&&inA(I[i+1])&&inA(I[i+2]))o.push(I[i],I[i+1],I[i+2]);ap.setIndex(o);
    const uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[i*2]=Math.atan2(p.getX(i),p.getZ(i))*.19;uv[i*2+1]=p.getY(i);}ap.setAttribute('uv',new THREE.BufferAttribute(uv,2));}
  const can=TX.cv(128,128,(g,w,h)=>{g.fillStyle='#999';g.fillRect(0,0,w,h);for(let i=0;i<128;i+=2){g.fillStyle=i%4?'#777':'#c5c5c5';g.globalAlpha=.55;g.fillRect(i,0,1,h);g.fillRect(0,i,w,1);}g.globalAlpha=.14;for(let i=0;i<400;i++){g.fillStyle=rnd()>.5?'#fff':'#000';g.fillRect(rnd(w),rnd(h),rnd(9),1);}});
  const cloth=M.cloth=M.std(save.apron,.92,0,{side:THREE.DoubleSide,bumpMap:TX.tex(can,16,16,0),bumpScale:1.1,roughnessMap:TX.tex(can,16,16,0)});
  const apm=mesh(ap,cloth,0,0,0,torso);

  // Straps, band and bandana are ribbons laid on the skin.
  const snap=(x,y,z,off)=>{const p=[x,y,z];for(let i=0;i<14;i++){const d=K.sdBody(p)-off,e=.003,g=[0,1,2].map(a=>{const q=p.slice(),r=p.slice();q[a]+=e;r[a]-=e;return K.sdBody(q)-K.sdBody(r);}),l=SD.len(...g)||1;for(let a=0;a<3;a++)p[a]-=d*g[a]/l*.8;p.n=[g[0]/l,g[1]/l,g[2]/l];}return p;};
  const ribbon=(pts,w,off,mat,closed,par)=>{const n=pts.length,P=[],I=[],U=[];for(let i=0;i<n;i++){const s=snap(...pts[i],typeof off==='function'?off(i):off),a=pts[closed?(i+n-1)%n:Math.max(0,i-1)],b=pts[closed?(i+1)%n:Math.min(n-1,i+1)];const t=V3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),N=V3(...s.n),B=t.cross(N).normalize(),ww=typeof w==='function'?w(i/(n-1)):w;
      for(const [k,e] of [[-1,0],[-.82,.004],[.82,.004],[1,0]]){P.push(s[0]+B.x*ww*k+N.x*e,s[1]+B.y*ww*k+N.y*e,s[2]+B.z*ww*k+N.z*e);U.push((k+1)/2,i/n*6);}}
    const m=closed?n:n-1;for(let i=0;i<m;i++)for(let k=0;k<3;k++){const a=i*4+k,b=((i+1)%n)*4+k;I.push(a,b,a+1,b,b+1,a+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return mesh(g,mat,0,0,0,par||torso);};
  const lea=M.std('#4a2a18',.5,0,{side:THREE.DoubleSide}), line=(a,b,n)=>Array.from({length:n},(_,i)=>a.map((v,j)=>lerp(v,b[j],i/(n-1))));
  for(const s of [-1,1]){const pts=[[s*.075,.9,.13],[s*.088,.93,.1],[s*.1,.955,.02],[s*.085,.93,-.08],[s*.035,.87,-.14],[-s*.02,.82,-.16],[-s*.07,.74,-.16],[-s*.115,.665,-.13]];
    const cv=new THREE.CatmullRomCurve3(pts.map(p=>V3(...p)));ribbon(cv.getPoints(46).map(v=>[v.x,v.y,v.z]),.0125,.021,lea);}
  const ring=(y,r,n=64,rz=1)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return [Math.sin(a)*r,y,Math.cos(a)*r*rz];});
  ribbon(ring(waist+.005,.19),.017,.027,cloth,1);
  // Bow at the back
  const bow=K.bow=grp(0,waist+.005,-.178,torso), loop=(s,len,dr)=>{const q=[];for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;q.push(V3(s*(1-Math.cos(a))*len*.5,Math.sin(a)*.022-(1-Math.cos(a))*dr,-.012-Math.sin(a*.5)*.018));}return q;};
  const strip=(q,w,mat,par)=>{const P=[],I=[],U=[];q.forEach((p,i)=>{P.push(p.x,p.y-w,p.z,p.x,p.y+w,p.z);U.push(0,i/8,.3,i/8);if(i<q.length-1){const a=i*2;I.push(a,a+2,a+1,a+2,a+3,a+1);}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return mesh(g,mat,0,0,0,par);};
  strip(loop(1,.088,.014),.011,cloth,bow);strip(loop(-1,.088,.014),.011,cloth,bow);mesh(G.sph(.0165),cloth,0,0,-.016,bow).scale.set(1.05,1,.8);
  for(const s of [-1,1]){const t=strip([0,1,2,3,4,5,6].map(i=>V3(s*i*.0016,-i*.0005,-.004-Math.sin(i*.9)*.004)),.0,cloth,bow);t.visible=false;
    const q=[];for(let i=0;i<8;i++)q.push(V3(s*(.012+i*.0055+Math.sin(i)*.002),-.01-i*.021,-.012-Math.sin(i*.7)*.007));const P=[],I=[];q.forEach((p,i)=>{P.push(p.x-.01,p.y,p.z,p.x+.01,p.y,p.z);if(i<7){const a=i*2;I.push(a,a+2,a+1,a+2,a+3,a+1);}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(P.length/3*2).fill(0),2));g.setIndex(I);g.computeVertexNormals();mesh(g,cloth,0,0,0,bow);}
  // Bandana
  const ban=M.bandana=M.std(save.bandana,.85,0,{side:THREE.DoubleSide,bumpMap:TX.tex(can,30,30,0),bumpScale:1}), nb=[];
  for(let i=0;i<64;i++){const a=i/64*Math.PI*2;nb.push([Math.sin(a)*.13,1.025+Math.cos(a)*-.035,Math.cos(a)*.13]);} ribbon(nb.map((p,i)=>[p[0],p[1]+Math.sin(i*.9)*.003,p[2]]),.021,i=>.015+.0045*Math.sin(i*1.35)+.003*Math.sin(i*2.9+1),ban,1);ribbon(nb.map((p,i)=>[p[0],p[1]+.012+Math.sin(i*.7)*.003,p[2]]),.013,i=>.02+.004*Math.sin(i*1.1+2),ban,1);
  {const P=[],I=[],U=[],nr=16,nc=15;for(let i=0;i<nr;i++)for(let j=0;j<nc;j++){const k=i/(nr-1),u=j/(nc-1)*2-1,w=lerp(.1,.004,k),q=snap(u*w,1.0-k*.17,.2,.024+.005*Math.sin(u*7+k*3)*(1-k)+.004*k);P.push(q[0],q[1],q[2]);U.push(u*w*4,k);if(i<nr-1&&j<nc-1){const a=i*nc+j;I.push(a,a+nc,a+1,a+1,a+nc,a+nc+1);}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();mesh(g,ban,0,0,0,torso);}
  const kn=grp(0,1.06,-.152,torso);mesh(G.sph(.019),ban,0,0,0,kn).scale.set(1.25,1,.9);
  for(const s of [-1,1]){const g=new THREE.BufferGeometry(),P=[],I=[];for(let i=0;i<7;i++){const k=i/6,w=lerp(.006,.02,Math.sin(k*2.2));P.push(s*(.008+k*.06)-w*.4,-k*.05+w,-.01-Math.sin(k*3)*.012,s*(.008+k*.06)+w*.4,-k*.05-w,-.01-Math.sin(k*3)*.012);if(i<6){const a=i*2;I.push(a,a+2,a+1,a+2,a+3,a+1);}}g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Array(P.length/3*2).fill(0),2));g.setIndex(I);g.computeVertexNormals();mesh(g,ban,0,0,0,kn);}

  // Head
  const head=K.head=grp(0,1.185,.02,torso); const hs=grp(0,0,0,head);hs.scale.setScalar(HS);
  const hg=surface(K.sdHead,[-1.25,-1.25,-1.15],[1.25,1.1,1.58],64);
  K.paint(hg,(x,y,z)=>{const ax=Math.abs(x);
    let w=sst(.36,.56,z)*sst(.2,-.02,y)*(1-sst(.34,.5,ax)*sst(.9,.5,z));                                      // muzzle sides
    w=Math.max(w,sst(.12,-.16,y)*sst(-.2,.25,z)*(1-sst(1.0,1.15,ax)),sst(-.3,-.6,y)*sst(-.45,.0,z));            // cheeks, throat
    w=Math.max(w,1-sst(.07,.15,Math.hypot((ax-.31),(y-.38)*1.3,(z-.74)*.5)));                                  // eyebrow spots
    w*=1-sst(.13,.05,ax)*sst(.06,-.1,-y)*sst(.55,.8,z)*.9;                                                    // bridge stays coloured
    let k=mix(c.b,c.c,w);k=mix(k,c.d,Math.max(sst(.3,.9,y)*(1-sst(.1,.6,ax))*.35,sst(.1,-.7,z)*(.35+.3*Math.sin(ax*3+y*2)))*(1-w));
    const e=Math.hypot((ax-.345)*.95,(y-.095+(ax-.345)*-.25)*1.35,(z-.79)*.7);k=mix(k,dark,1-sst(.1,.15,e));
    const mo=Math.abs(y+.475-ax*ax*1.5)+(z<.7?.2:0)+(ax>.24?.2:0);k=mix(k,dark,(1-sst(.0,.022,mo))*.85);
    const no=Math.hypot(x,y+.18,z-1.44);let f=lerp(1.15,.3,sst(.35,.85,z));f*=sst(.115,.21,e)*sst(.1,.24,no);f=lerp(f,1.7,sst(.0,-.6,y)*sst(.5,.0,z));return [k,Math.max(.04,f)];});
  K.fhead=K.fur(hg,{len:.2,den:40,comb:[0,-.3,-1.25]},hs);
  const eyeM=M.phy('#120906',.05,0,{clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.2}), iris=M.phy('#3a1d0e',.1,0,{clearcoat:1,envMapIntensity:1.6});
  K.eyes=[-1,1].map(s=>{const e=grp(s*.337,.095,.745,hs);e.rotation.y=s*.34;e.rotation.z=s*.2;const b=mesh(G.sph(.1,24,18),iris,0,0,0,e);b.scale.set(1.15,.82,.9);const pu=mesh(G.sph(.068,20,14),eyeM,0,0,.038,e);pu.scale.set(1,1,.85);mesh(G.sph(.016,8,6),new THREE.MeshBasicMaterial({color:COL('#fff').multiplyScalar(2)}),-.03,.032,.092,e);
    const lid=mesh(new THREE.SphereGeometry(.111,24,12,0,Math.PI*2,0,Math.PI/2),M.std('#2a1811',.9),0,0,0,e);lid.rotation.x=-.95;e.userData.lid=lid;return e;});
  const noseG=G.sph(.132,24,18);{const p=noseG.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),x=p.getX(i);p.setX(i,x*(1.05+y*2.2));p.setZ(i,p.getZ(i)*.72);p.setY(i,y*.78);}noseG.computeVertexNormals();}
  mesh(noseG,M.phy('#15100e',.34,0,{clearcoat:.7,clearcoatRoughness:.25}),0,-.155,1.43,hs); for(const s of [-1,1])mesh(G.sph(.034,10,8),M.std('#050303',.9),s*.06,-.17,1.515,hs).scale.set(1,.8,.5);
  // Tongue, for good moments
  K.tongue=mesh(G.box(.15,.3,.045,.022),M.phy('#e5788a',.35,0,{clearcoat:.6}),0,-.55,1.14,hs);K.tongue.rotation.x=.5;K.tongue.visible=false;
  // Ears
  const eg=surface(K.sdEar,[-.5,-.25,-.35],[.5,.85,.4],40);
  K.paint(eg,(x,y,z)=>{const inn=sst(-.02,.06,z)*(1-sst(.2,.27,Math.abs(x)+y*.16))*sst(.72,.5,y);return [mix(c.b,mix(c.c,COL('#d99a86'),.45),inn).lerp(c.d,sst(.45,.75,y)*.35),inn>.5?.35:.55];});
  K.ears=[-1,1].map(s=>{const e=grp(s*.52,.68,.02,hs);e.rotation.set(.12,s*.3,-s*.2);K.fur(eg,{len:.12,den:46,comb:[0,.9,-.2]},e);return e;});

  // Tail: a tight curl carried over the back
  const tp=[];for(let i=0;i<=40;i++){const k=i/40,a=-.5+k*5.0,r=lerp(.118,.045,k);tp.push(V3(.012+k*.052,Math.sin(a)*r+.045,-.085-Math.cos(a)*r));}
  const tg=K.tube(tp,k=>.05*Math.sin(Math.PI*Math.min(1,k*.82+.16))+.012,18);
  K.paint(tg,(x,y,z,n,i)=>{const u=tg.userData.ring[i],r=tg.userData.k[i];const inner=sst(.0,.7,-Math.cos(u));return [mix(mix(c.b,c.d,.15),c.c,Math.max(inner,sst(.72,.98,r)*.85)),1.5];});
  K.tail=grp(0,.66,-.1,torso);K.fur(tg,{len:.05,den:270,comb:[0,.3,-.3]},K.tail);

  // Arms and paws live in root space so they can reach world targets.
  const pg=surface(K.sdPaw,[-.055,-.045,-.085],[.055,.055,.085],44);K.paint(pg,(x,y,z)=>[mix(c.c,c.d,(1-sst(.0,.0035,Math.min(Math.abs(x),Math.abs(Math.abs(x)-.0155))))*sst(.03,.045,z)*.75),z>.02?.42:.9]);
  K.arms=[-1,1].map(s=>{const g=K.tube(Array.from({length:22},(_,i)=>V3(0,0,i*.016)),K.armRad,16);
    K.paint(g,(x,y,z,n,i)=>{const k=g.userData.k[i],u=g.userData.ring[i];return [mix(c.b,c.c,Math.max(sst(.66,.84,k),sst(.2,.9,Math.cos(u))*.65)),lerp(1.1,.6,k)];});
    const f=K.fur(g,{len:.022,den:350,comb:[0,-.5,-.2]},root), paw=grp(0,0,0,root);K.fur(pg,{len:.0085,den:560,comb:[0,-.1,-.5]},paw);
    for(const a of [-.0235,-.008,.008,.0235])mesh(G.sph(.0042,8,6),M.std('#2a1a14',.4),a,-.008,Math.abs(a)>.02?.052:.0645,paw).scale.set(.8,.8,1.7);
    return {s,g,f,paw,pos:V3(s*.16,.93,-.1),tgt:V3(s*.16,.93,-.1),rest:f.geometry.attributes.aRest};});
  K.mood=0;K.wag=0;K.lookT=V3(0,1,-1);K.look=V3(0,1,-1);K.blink=2;K.twitch=3;K.walk=0;K.tilt=0;K.tiltT=0;K.glance=0;
};
// Tube with per-vertex ring angle and length kept for painting.
K.tube=function(pts,rad,seg){const n=pts.length,g=new THREE.BufferGeometry(),P=new Float32Array((n*seg+2)*3),N=new Float32Array(P.length),I=[],ring=[],ks=[];
  for(let i=0;i<n;i++)for(let j=0;j<seg;j++){ring.push(j/seg*Math.PI*2);ks.push(i/(n-1));if(i<n-1){const a=i*seg+j,b=i*seg+(j+1)%seg;I.push(a,a+seg,b,b,a+seg,b+seg);}}
  ring.push(0,0);ks.push(0,1);const A=n*seg,B=A+1;for(let j=0;j<seg;j++){I.push(A,j,(j+1)%seg,B,(n-1)*seg+(j+1)%seg,(n-1)*seg+j);}
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setIndex(I);g.userData={ring,k:ks,n,seg,rad};K.tubeSet(g,pts);return g;};
K.tubeSet=function(g,pts,up){const {n,seg,rad}=g.userData,P=g.attributes.position.array,N=g.attributes.normal.array;let pn=up?up.clone():V3(1,0,0);const t=V3(),b=V3();
  for(let i=0;i<n;i++){t.subVectors(pts[Math.min(n-1,i+1)],pts[Math.max(0,i-1)]).normalize();pn.addScaledVector(t,-pn.dot(t)).normalize();b.crossVectors(t,pn);const r=rad(i/(n-1));
    for(let j=0;j<seg;j++){const a=j/seg*Math.PI*2,c=Math.cos(a),s=Math.sin(a),o=(i*seg+j)*3;N[o]=b.x*c+pn.x*s;N[o+1]=b.y*c+pn.y*s;N[o+2]=b.z*c+pn.z*s;P[o]=pts[i].x+N[o]*r;P[o+1]=pts[i].y+N[o+1]*r;P[o+2]=pts[i].z+N[o+2]*r;}}
  for(const [v,i,s] of [[n*seg,0,-1],[n*seg+1,n-1,1]]){t.subVectors(pts[Math.min(n-1,i+1)],pts[Math.max(0,i-1)]).normalize();const r=rad(i/(n-1))*.5;P[v*3]=pts[i].x+t.x*s*r;P[v*3+1]=pts[i].y+t.y*s*r;P[v*3+2]=pts[i].z+t.z*s*r;N[v*3]=t.x*s;N[v*3+1]=t.y*s;N[v*3+2]=t.z*s;}
  g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true;};

const _a=V3(),_b=V3(),_c=V3(),_q=new THREE.Quaternion(),_m=new THREE.Matrix4();
K.reach=(i,x,y,z)=>K.arms[i].tgt.set(x,y,z); // world
K.update=function(dt,t){
  K.uT.value=t; const r=K.root; r.updateMatrixWorld();
  const w=K.walk, ph=t*9; K.bod.position.y=Math.abs(Math.sin(ph))*.022*w+Math.sin(t*1.5)*.0025; K.torso.rotation.z=Math.sin(ph)*.05*w; K.torso.rotation.y=Math.sin(ph)*.06*w;
  const br=1+Math.sin(t*1.9)*.006; K.torso.scale.set(br,1,br);
  // Tail
  K.wag=damp(K.wag,.25+K.mood*.9,3,dt); K.tail.rotation.z=Math.sin(t*(5+K.wag*9))*.16*K.wag; K.tail.rotation.y=Math.sin(t*(5+K.wag*9)+.6)*.3*K.wag; K.mood=Math.max(0,K.mood-dt*.45);
  if(K.mood>.5)K.torso.rotation.y+=Math.sin(t*16)*.05*(K.mood-.5)*2;
  // Head follows the work, with the odd look back at you
  K.glance-=dt; K.look.lerp(K.lookT,1-Math.exp(-6*dt));
  _a.copy(K.look); K.bod.worldToLocal(_a); _a.sub(K.head.position); let yaw=Math.atan2(_a.x,_a.z),pit=Math.atan2(_a.y,Math.hypot(_a.x,_a.z));
  if(K.glanceYaw&&K.glance>0){yaw=K.glanceYaw;pit=.05;}
  yaw=clamp(yaw,-1.75,1.75);pit=clamp(pit,-.95,.5); K.tilt=damp(K.tilt,K.tiltT,5,dt); K.tiltT=damp(K.tiltT,0,.7,dt);
  const h=K.head.rotation; h.order='YXZ'; h.y=damp(h.y,yaw,7,dt); h.x=damp(h.x,-pit,7,dt); h.z=K.tilt+Math.sin(t*.7)*.015;
  // Ears and blinks
  if((K.twitch-=dt)<0){K.twitch=rndT(1.5,5);K.tw=[Math.random()<.5?0:1,.35];}
  if(K.tw&&K.tw[1]>0)K.tw[1]-=dt; K.ears.forEach((e,i)=>{const s=i?1:-1,k=K.tw&&K.tw[0]===i&&K.tw[1]>0?Math.sin(K.tw[1]*36)*.22:0;e.rotation.z=-s*.2-s*Math.abs(k)+(K.mood>.5?-s*.12:0);e.rotation.x=.12+(K.mood>.5?-.28:0)+Math.sin(ph)*.06*w;});
  if((K.blink-=dt)<-.14)K.blink=rndT(1.5,4.5); const bl=K.blink<0?Math.sin(-K.blink/.14*Math.PI):0, hap=K.happy?.55:0; K.eyes.forEach(e=>e.userData.lid.rotation.x=lerp(-.95,1.0,Math.max(bl,hap)));
  K.tongue.visible=!!K.happy||K.mood>.75;
  // Arms
  for(const A of K.arms){A.pos.lerp(A.tgt,1-Math.exp(-(K.fast||11)*dt)); const p=_a.copy(A.pos).sub(r.position);
    const sh=_b.set(A.s*.125,.885+K.bod.position.y,-.02), d=sh.distanceTo(p), mid=_c.addVectors(sh,p).multiplyScalar(.5); const slack=Math.sqrt(Math.max(0,.46*.46-d*d))*.5; mid.y-=slack*.75+.012; mid.x+=A.s*(slack*.55+.02);
    const wr=p.clone().add(V3(0,.02,.05)),pts=[];for(let i=0;i<22;i++){const k=i/21,a=(1-k)*(1-k),b=2*k*(1-k),c=k*k;pts.push(V3(sh.x*a+mid.x*b+wr.x*c,sh.y*a+mid.y*b+wr.y*c,sh.z*a+mid.z*b+wr.z*c));}
    K.tubeSet(A.g,pts,V3(1,0,0)); A.paw.position.copy(p);
    const dir=V3(p.x-mid.x,0,p.z-mid.z); A.paw.rotation.set(A.pitch||0,Math.atan2(dir.x,dir.z),0);
  }
};
const rndT=(a,b)=>a+Math.random()*(b-a);
K.armRad=k=>lerp(.06,.033,sst(0,.8,k));
K.recolor=save=>{M.cloth.color.set(save.apron);M.bandana.color.set(save.bandana);M.red.color.set(save.machine);};
