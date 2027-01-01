/* Shibark 4.0 - a cozy Shiba Inu walking game.
   Everything (models, textures, animation, sound) is generated in this file.
   Needs lib/three.min.js (Three.js). */
(function(){'use strict';
const T=window.THREE, VERSION='4.0';
const PI=Math.PI, TAU=PI*2;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t);};
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
const angD=(a,b)=>{let d=(b-a)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;return d;};
const hyp=Math.hypot, $=s=>document.querySelector(s);
function rng(seed){let s=seed>>>0||1;return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hashStr(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
const pick=(r,a)=>a[Math.floor(r()*a.length)%a.length];
const col=h=>new T.Color(h);
const V=(x,y,z)=>new T.Vector3(x,y,z);

/* ---------- save data ---------- */
const SAVE_KEY='shibark2';
const save={quality:'high',tod:'flow',weather:'auto',sound:1,music:1,haptics:1,points:1,treats:0,cam:0,stickRight:0,name:'Kitsu',coat:'red',bandana:0,
  streak:0,best:0,lastDay:'',days:0,finds:{},friends:{},mails:0,dist:0,joy:0,quests:0,day:'',done:{},prog:{},pm:{},seenHelp:0,homeSeen:0,home:null};
try{Object.assign(save,JSON.parse(localStorage.getItem(SAVE_KEY)||'{}'));}catch(e){}
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save));}catch(e){}}
function dayKey(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}

const Q={
  high:{dpr:1.6,msaa:4,shadow:2048,grass:13000,fur:15,near:44,far:190,bloom:true,lamps:1,part:420},
  balanced:{dpr:1.1,msaa:2,shadow:1024,grass:5000,fur:7,near:34,far:125,bloom:true,lamps:0,part:240}};
let q=Q[save.quality]||Q.high;

/* ---------- shared uniforms + material patching ---------- */
const U={uTime:{value:0},uWind:{value:.5},uSunV:{value:V(0,0,-1)},uSunCol:{value:col('#ffb060')},uSunI:{value:1},uWet:{value:0},uSnow:{value:0},
  uNight:{value:0},uDog:{value:V(0,0,0)},uMask:{value:null},uBox:{value:new T.Vector4(0,0,1,1)},uDet:{value:null},uAO:{value:null},uTrail:{value:null},uTrC:{value:new T.Vector4(1e9,1e9,24,1/1024)},uPond:{value:new T.Vector4(0,0,0,0)},uShaft:{value:0},uSkyCol:{value:col('#8fb8e0')},uFar:{value:q.far}};
T.ShaderChunk.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFV;\n#endif';
T.ShaderChunk.fog_vertex='#ifdef USE_FOG\nvFV=mvPosition.xyz;\n#endif';
T.ShaderChunk.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;uniform float fogDensity;varying vec3 vFV;uniform vec3 uSunV,uSunCol;\n#endif';
T.ShaderChunk.fog_fragment=`#ifdef USE_FOG
 { float fd=length(vFV); float ff=1.-exp(-fogDensity*fogDensity*fd*fd); float sg=pow(max(dot(vFV/fd,uSunV),0.),5.);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor+uSunCol*sg,ff); }
#endif`;
/* opt: wind(amount), leaf(translucency), box(world-scaled detail), window, snowTop, frag(custom GLSL after color), vert(custom) */
function mat(params,opt={}){
  const lam=opt.std?new T.MeshStandardMaterial(params):new T.MeshLambertMaterial(params);
  lam.onBeforeCompile=sh=>{
    for(const k in U)sh.uniforms[k]=U[k];
    let vs=sh.vertexShader,fs=sh.fragmentShader;
    vs=vs.replace('#include <common>',`#include <common>
uniform float uTime,uWind,uFar;uniform vec3 uDog;varying vec3 vWP;varying vec3 vWN;varying vec3 vOP;varying vec3 vSc;varying float vR;${opt.vpars||''}`);
    vs=vs.replace('#include <begin_vertex>',`#include <begin_vertex>
 mat4 iM=modelMatrix;
 #ifdef USE_INSTANCING
  iM=modelMatrix*instanceMatrix;
 #endif
 vSc=vec3(length(iM[0].xyz),length(iM[1].xyz),length(iM[2].xyz)); vR=fract(sin(dot(iM[3].xz,vec2(12.9898,78.233)))*43758.5453);
 vOP=position*vSc; vWN=normal;
 ${opt.wind?`{ float ph=iM[3].x*.31+iM[3].z*.27; float hgt=max(0.,position.y*vSc.y); float a=${opt.wind.toFixed(3)}*uWind*hgt;
   transformed.x+=(sin(uTime*1.3+ph)+.5*sin(uTime*2.9+ph*2.+position.z*4.))*a/vSc.x; transformed.z+=cos(uTime*1.1+ph*1.3+position.x*4.)*a*.6/vSc.z; }`:''}
 ${opt.vert||''}
 vWP=(iM*vec4(transformed,1.)).xyz;`);
    fs=fs.replace('#include <common>',`#include <common>
uniform float uTime,uWet,uSnow,uNight,uSunI;uniform sampler2D uDet;uniform vec3 uSkyCol;varying vec3 vWP;varying vec3 vWN;varying vec3 vOP;varying vec3 vSc;varying float vR;${opt.fpars||''}`);
    if(opt.leaf)fs=fs.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace(/gl_FrontFacing \? 1\.0 : - 1\.0/,'1.0'));
    let f='';
    if(opt.box)f+=`{ vec3 an=abs(vWN); vec2 buv=an.y>.75?vOP.xz:(an.x>an.z?vOP.zy:vOP.xy); vec4 dt=texture2D(uDet,buv*${(opt.box).toFixed(3)}+vR); diffuseColor.rgb*=.82+.36*dt.b; diffuseColor.rgb*=mix(1.,smoothstep(-.2,1.3,vWP.y),${(opt.dirt||0).toFixed(2)}); }`;
    if(opt.frag)f+=opt.frag;
    if(opt.snowTop)f+=`{ vec3 wn=normalize(cross(dFdx(vWP),dFdy(vWP))); if(wn.y<0.)wn=-wn; float s=smoothstep(.35,.75,wn.y)*uSnow; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.97),s); }`;
    if(opt.leaf)f+=`diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.92,.98),uSnow*smoothstep(.35,.8,texture2D(uDet,vWP.xz*.21+vWP.y*.1).a+vWN.y*.35)*.9);`;
    fs=fs.replace('#include <alphatest_fragment>',f+'\n#include <alphatest_fragment>');
    let e='';
    if(opt.leaf)e+=`{ float tl=pow(max(dot(normalize(vFV),uSunV),0.),3.); totalEmissiveRadiance+=diffuseColor.rgb*uSunCol*uSunI*tl*${opt.leaf.toFixed(2)}; }`;
    if(opt.emis)e+=opt.emis;
    if(e)fs=fs.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n'+e);
    if(opt.nrm)fs=fs.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+opt.nrm);
    if(opt.fade)fs=fs.replace('#include <alphatest_fragment>',`#include <alphatest_fragment>
 { float nd=length(vFV); if(nd<2.6){ float dz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(nd<1.1+dz*1.5)discard; } }`);
    if(opt.post)fs=fs.replace('#include <opaque_fragment>',opt.post+'\n#include <opaque_fragment>');
    sh.vertexShader=vs;sh.fragmentShader=fs;
  };
  lam.customProgramCacheKey=()=>JSON.stringify(opt)+(opt.std?'s':'l');
  return lam;
}

/* ---------- procedural textures ---------- */
function vnoise(size,per,seed){ // tileable value noise
  const r=rng(seed),g=new Float32Array(per*per);for(let i=0;i<g.length;i++)g[i]=r();
  const o=new Float32Array(size*size);
  for(let y=0;y<size;y++){const fy=y/size*per,iy=fy|0,ty=fy-iy,sy=ty*ty*(3-2*ty),y1=(iy+1)%per;
    for(let x=0;x<size;x++){const fx=x/size*per,ix=fx|0,tx=fx-ix,sx=tx*tx*(3-2*tx),x1=(ix+1)%per;
      o[y*size+x]=lerp(lerp(g[iy*per+ix],g[iy*per+x1],sx),lerp(g[y1*per+ix],g[y1*per+x1],sx),sy);}}
  return o;}
function fbm(size,per,oct,seed,gain=.5){const o=new Float32Array(size*size);let a=1,s=0;for(let k=0;k<oct;k++){const n=vnoise(size,per<<k,seed+k*17);for(let i=0;i<o.length;i++)o[i]+=n[i]*a;s+=a;a*=gain;}for(let i=0;i<o.length;i++)o[i]/=s;return o;}
function dataTex(size,fn,srgb){const d=new Uint8Array(size*size*4),c=[0,0,0,255];for(let y=0,i=0;y<size;y++)for(let x=0;x<size;x++,i+=4){c[3]=255;fn(x,y,c);d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2];d[i+3]=c[3];}
  const t=new T.DataTexture(d,size,size,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace;t.needsUpdate=true;return t;}
function canvasTex(w,h,draw,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;}
const TEX={};
function makeTextures(){
  const S=512,rr=rng(5);
  // R: grass blades, G: asphalt grit, B: plaster/concrete, A: soft large noise
  const g1=fbm(S,48,3,11,.7),g2=vnoise(S,8,3),as=fbm(S,32,4,21,.75),co=fbm(S,16,5,31,.62),big=fbm(S,4,5,41,.5);
  const grit=new Float32Array(S*S);for(let i=0;i<S*S;i++)grit[i]=rr();
  for(let k=0;k<9000;k++){const x=rr()*S|0,y=rr()*S|0,l=4+rr()*9|0,s=(rr()-.5)*1.3,v=(rr()-.45)*.5;for(let j=0;j<l;j++){const p=((y+j)%S)*S+((x+(s*j|0)+S)%S);g1[p]=clamp(g1[p]+v*(1-j/l));}}
  TEX.det=dataTex(S,(x,y,c)=>{const i=y*S+x;c[0]=clamp(g1[i]*.8+g2[i]*.2)*255;c[1]=clamp(as[i]*.55+grit[i]*.45)*255;c[2]=clamp(co[i]*.85+grit[i]*.15)*255;c[3]=clamp((big[i]-.5)*1.7+.5)*255;});
  U.uDet.value=TEX.det;
  const N=256,nz=fbm(N,16,4,61,.6);
  // asphalt shingles
  const sr=rng(9),tone=new Float32Array(16*16);for(let i=0;i<256;i++)tone[i]=.68+sr()*.5;
  TEX.shingle=dataTex(N,(x,y,c)=>{const row=y/16|0,xx=(x+(row&1)*8+((row*5)%7))%N,cx=xx/16|0;const inY=y%16,inX=xx%16;let v=tone[row*16+cx]*(.8+.4*nz[y*N+x]);v*=.72+.28*smooth(0,5,inY);if(inX<1)v*=.68;v=clamp(v*.8);c[0]=c[1]=c[2]=v*255;},true);
  // clay barrel tile
  TEX.tile=dataTex(N,(x,y,c)=>{const inX=(x%32)/32,row=y/32|0,inY=(y%32)/32,hmp=Math.sin(inX*PI);let v=(.42+.58*hmp)*(.7+.3*smooth(0,.25,inY))*(.8+.4*nz[y*N+x]);v*=.86+.28*tone[(row*7+(x/32|0))%256]-.14;v=clamp(v*.95);c[0]=c[1]=c[2]=v*255;},true);
  TEX.wood=dataTex(N,(x,y,c)=>{const p=x/32|0;let v=.62+.22*tone[p]+.3*(nz[((y>>3)*N+x)]-.5)+.18*(nz[y*N+(x+p*37)%N]-.5);if(x%32<1)v*=.45;v=clamp(v);c[0]=c[1]=c[2]=v*255;},true);
  TEX.bark=dataTex(N,(x,y,c)=>{let v=.35+.75*nz[((y>>2)*N+x)%(N*N)];c[0]=c[1]=c[2]=clamp(v)*255;},true);
  // leaf cluster, alpha cut
  const leafTex=(seed,n,len,wid,blossom)=>canvasTex(256,256,(g,w,h)=>{const r=rng(seed);g.clearRect(0,0,w,h);
    for(let i=0;i<n;i++){const a=r()*TAU,d=Math.sqrt(r())*w*.38,x=w/2+Math.cos(a)*d,y=h/2+Math.sin(a)*d;g.save();g.translate(x,y);g.rotate(a+(r()-.5)*1.8);const l=len*(.7+r()*.6),b=.5+r()*.5;
      g.fillStyle=blossom&&r()<blossom?`hsl(0,0%,${92+r()*8}%)`:`hsl(0,0%,${b*92}%)`;g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-wid,l,0);g.quadraticCurveTo(0,wid,-l,0);g.fill();
      g.strokeStyle='rgba(0,0,0,.16)';g.lineWidth=1.2;g.beginPath();g.moveTo(-l,0);g.lineTo(l,0);g.stroke();g.restore();}});
  TEX.leaf=leafTex(3,130,15,12);TEX.needle=leafTex(8,190,20,6);
  TEX.palm=canvasTex(256,256,(g,w,h)=>{const r=rng(4);g.clearRect(0,0,w,h);g.strokeStyle='#777';g.lineWidth=5;g.beginPath();g.moveTo(w/2,h);g.lineTo(w/2,h*.55);g.stroke();
    for(let i=0;i<34;i++){const a=-PI/2+(i/33-.5)*3.6,l=w*(.42+.06*r());g.fillStyle=`hsl(0,0%,${50+r()*46}%)`;g.save();g.translate(w/2,h*.56);g.rotate(a);g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(l*.6,-7,l,0);g.quadraticCurveTo(l*.6,7,0,4);g.fill();g.restore();}});
  TEX.glow=canvasTex(128,128,(g,w)=>{const a=g.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(.25,'rgba(255,255,255,.45)');a.addColorStop(.6,'rgba(255,255,255,.1)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,w,w);});
  // particle atlas: soft, heart, sparkle, leaf
  TEX.part=canvasTex(256,256,(g)=>{const soft=(x,y)=>{const a=g.createRadialGradient(x,y,0,x,y,60);a.addColorStop(0,'rgba(255,255,255,1)');a.addColorStop(.5,'rgba(255,255,255,.55)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(x-64,y-64,128,128);};
    soft(64,64);g.fillStyle='#fff';g.beginPath();g.moveTo(192,108);g.bezierCurveTo(130,68,146,20,176,24);g.quadraticCurveTo(188,26,192,40);g.quadraticCurveTo(196,26,208,24);g.bezierCurveTo(238,20,254,68,192,108);g.fill();
    g.save();g.translate(64,192);for(let i=0;i<4;i++){g.rotate(PI/2);g.beginPath();g.moveTo(0,-7);g.quadraticCurveTo(12,-4,54,0);g.quadraticCurveTo(12,4,0,7);g.fill();}g.beginPath();g.arc(0,0,9,0,TAU);g.fill();g.restore();
    g.save();g.translate(192,192);g.rotate(.7);g.beginPath();g.moveTo(-44,0);g.quadraticCurveTo(0,-34,44,0);g.quadraticCurveTo(0,34,-44,0);g.fill();g.restore();});
}

/* ---------- renderer + post ---------- */
let lampL=[],R,scene,camera,sun,hemi,rtMain,rtA,rtB,rtC,rtD,rtE,rtF,post,postCam,postQuad,resScale=1,vw=1,vh=1;
const PM={};
function initRenderer(){
  R=new T.WebGLRenderer({canvas:$('#gl'),antialias:false,powerPreference:'high-performance',stencil:false,depth:false});
  R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.outputColorSpace=T.SRGBColorSpace;R.info.autoReset=false;
  scene=new T.Scene();scene.fog=new T.FogExp2('#cfe0f0',.0075);
  camera=new T.PerspectiveCamera(55,1,.12,900);
  hemi=new T.HemisphereLight('#bcd8ff','#7a6a48',1);scene.add(hemi);
  sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(q.shadow,q.shadow);
  const s=q===Q.high?30:22;Object.assign(sun.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:150});sun.shadow.bias=-.0006;sun.shadow.normalBias=.035;sun.shadow.radius=2.2;sun.userData.s=s;scene.add(sun,sun.target);
  lampL=[];for(let i=0;i<q.lamps;i++){const l=new T.PointLight('#ffad5c',0,13,1.5);l.position.set(0,-99,0);scene.add(l);lampL.push(l);}
  const vs='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const mk=(fs,u)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,toneMapped:false});
  PM.bright=mk(`varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);vec3 s=min(texture2D(t,vUv+o*px).rgb,vec3(14.));c+=s;}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.05,2.6,l),1.);}`,{t:{value:null},px:{value:new T.Vector2()}});
  PM.blur=mk(`varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`,{t:{value:null},d:{value:new T.Vector2()}});
  PM.mask=mk(`varying vec2 vUv;uniform sampler2D t;uniform vec2 sp,px;uniform float asp;void main(){float a=0.;for(int i=0;i<4;i++){vec2 o=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.)*1.5;a+=1.-clamp(texture2D(t,vUv+o*px).a,0.,1.);}a*=.25;vec2 d=(vUv-sp)*vec2(asp,1.);gl_FragColor=vec4(vec3(a*exp(-dot(d,d)*2.6)),1.);}`,{t:{value:null},sp:{value:new T.Vector2()},px:{value:new T.Vector2()},asp:{value:1}});
  PM.ray=mk(`varying vec2 vUv;uniform sampler2D t;uniform vec2 sp;void main(){vec2 d=(sp-vUv)/22.*.82;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));vec2 u=vUv+d*j;float a=0.,w=1.,s=0.;for(int i=0;i<22;i++){a+=texture2D(t,u).r*w*step(0.,u.x)*step(u.x,1.)*step(u.y,1.);s+=w;w*=.955;u+=d;}gl_FragColor=vec4(vec3(a/s),1.);}`,{t:{value:null},sp:{value:new T.Vector2()}});
  PM.final=new T.ShaderMaterial({vertexShader:vs,depthTest:false,depthWrite:false,uniforms:{t:{value:null},b1:{value:null},b2:{value:null},k:{value:.55},tint:{value:col('#fff')},time:U.uTime,asp:{value:1},ry:{value:null},rc:{value:col('#fff')},rk:{value:0}},
    fragmentShader:`varying vec2 vUv;uniform sampler2D t,b1,b2,ry;uniform float k,time,asp,rk;uniform vec3 tint,rc;
    void main(){vec3 c=texture2D(t,vUv).rgb;c+=(texture2D(b1,vUv).rgb*.55+texture2D(b2,vUv).rgb*.9)*k;c*=tint; if(rk>.001){float r=texture2D(ry,vUv).r;c=mix(c,c*(1.-.12*rk)+rc*r,1.);}
      vec2 p=(vUv-.5)*vec2(min(asp,1.)*.6+.4,1.);c*=1.-dot(p,p)*.62;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      gl_FragColor.rgb=mix(vec3(dot(gl_FragColor.rgb,vec3(.3,.59,.11))),gl_FragColor.rgb,1.12);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;}`});
  postCam=new T.OrthographicCamera(-1,1,1,-1,0,1);postQuad=new T.Mesh(new T.PlaneGeometry(2,2),PM.final);postQuad.frustumCulled=false;post=new T.Scene();post.add(postQuad);
  resize();addEventListener('resize',resize);
  $('#gl').addEventListener('webglcontextlost',e=>{e.preventDefault();setTimeout(()=>location.reload(),300);});
}
function resize(){
  vw=innerWidth;vh=innerHeight;const d=Math.min(devicePixelRatio||1,q.dpr)*resScale;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(vw,vh);
  const w=Math.max(8,Math.round(vw*d)),h=Math.max(8,Math.round(vh*d));
  for(const r of [rtMain,rtA,rtB,rtC,rtD,rtE,rtF])if(r)r.dispose();
  const o={type:T.HalfFloatType,depthBuffer:false,generateMipmaps:false};
  rtMain=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:q.msaa,depthBuffer:true});
  const w2=Math.max(4,w>>2),h2=Math.max(4,h>>2),w3=Math.max(4,w>>4),h3=Math.max(4,h>>4);
  rtA=new T.WebGLRenderTarget(w2,h2,o);rtB=new T.WebGLRenderTarget(w2,h2,o);rtC=new T.WebGLRenderTarget(w3,h3,o);rtD=new T.WebGLRenderTarget(w3,h3,o);rtE=new T.WebGLRenderTarget(Math.max(4,w>>3),Math.max(4,h>>3),o);rtF=new T.WebGLRenderTarget(Math.max(4,w>>3),Math.max(4,h>>3),o);
  camera.aspect=vw/vh;camera.updateProjectionMatrix();PM.final.uniforms.asp.value=vw/vh;
}
function pass(m,rt){postQuad.material=m;R.setRenderTarget(rt);R.render(post,postCam);}
const sceneInfo={calls:0,tris:0},_sp=new T.Vector3();
function renderFrame(){
  R.info.reset();R.shadowMap.autoUpdate=true;
  R.setRenderTarget(rtMain);R.render(scene,camera);sceneInfo.calls=R.info.render.calls;sceneInfo.tris=R.info.render.triangles;
  R.shadowMap.autoUpdate=false;
  const b=PM.bright.uniforms,u=PM.blur.uniforms;
  b.t.value=rtMain.texture;b.px.value.set(1/rtMain.width,1/rtMain.height);pass(PM.bright,rtA);
  u.t.value=rtA.texture;u.d.value.set(1/rtA.width,0);pass(PM.blur,rtB);u.t.value=rtB.texture;u.d.value.set(0,1/rtA.height);pass(PM.blur,rtA);
  u.t.value=rtA.texture;u.d.value.set(1.6/rtC.width,0);pass(PM.blur,rtC);u.t.value=rtC.texture;u.d.value.set(0,1.6/rtC.height);pass(PM.blur,rtD);
  u.t.value=rtD.texture;u.d.value.set(3/rtC.width,0);pass(PM.blur,rtC);u.t.value=rtC.texture;u.d.value.set(0,3/rtC.height);pass(PM.blur,rtD);
  { // sun shafts: only when the sun is somewhere near the frame
    const u2=PM.mask.uniforms,v=_sp.copy(U.uSunV.value),f=PM.final.uniforms;let k=0;if(v.z<-.05){const tn=Math.tan(camera.fov*PI/360),x=v.x/-v.z/(tn*camera.aspect),y=v.y/-v.z/tn;k=smooth(2.1,.9,Math.abs(x))*smooth(2.3,1.1,Math.abs(y))*clamp(U.uSunI.value*.9)*smooth(-.05,-.35,v.z);if(k>.01){u2.sp.value.set(x*.5+.5,y*.5+.5);PM.ray.uniforms.sp.value.copy(u2.sp.value);u2.t.value=rtMain.texture;u2.px.value.set(2/rtMain.width,2/rtMain.height);u2.asp.value=camera.aspect;pass(PM.mask,rtE);PM.ray.uniforms.t.value=rtE.texture;pass(PM.ray,rtF);u.t.value=rtF.texture;u.d.value.set(1/rtF.width,0);pass(PM.blur,rtE);u.t.value=rtE.texture;u.d.value.set(0,1/rtF.height);pass(PM.blur,rtF);}}
    f.ry.value=rtF.texture;f.rk.value=k;f.rc.value.copy(U.uSunCol.value).multiplyScalar(k*.46);}
  const f=PM.final.uniforms;f.t.value=rtMain.texture;f.b1.value=rtA.texture;f.b2.value=rtD.texture;pass(PM.final,null);
}

/* ---------- instanced fields: whole-map lists, only what is near goes to the GPU ---------- */
const CELL=24;
class Field{
  constructor(geo,m,{farGeo=null,far=1,cast=true,color=true,receive=true,cap=0,nearOnly=false}={}){
    this.g=geo;this.fg=farGeo||geo;this.m=m;this.cast=cast;this.recv=receive;this.useCol=color;this.farK=far;this.nearOnly=nearOnly;this.cells=new Map();this.n=0;}
  add(mx,c){const x=mx.elements[12],z=mx.elements[14],k=Math.floor(x/CELL)*4096+Math.floor(z/CELL);let a=this.cells.get(k);if(!a){a={x:(Math.floor(x/CELL)+.5)*CELL,z:(Math.floor(z/CELL)+.5)*CELL,m:[],c:[]};this.cells.set(k,a);}a.m.push(...mx.elements);const cc=c||WHITE;a.c.push(cc.r,cc.g,cc.b);this.n++;}
  build(group){const mk=(g,cast)=>{const im=new T.InstancedMesh(g,this.m,Math.max(1,this.n));if(this.useCol)im.instanceColor=new T.InstancedBufferAttribute(new Float32Array(Math.max(1,this.n)*3),3);im.castShadow=cast;im.receiveShadow=this.recv;im.frustumCulled=false;im.count=0;group.add(im);return im;};
    this.a=mk(this.g,this.cast);if(!this.nearOnly)this.b=mk(this.fg,false);}
  refresh(x,z,near,far){let na=0,nb=0;const A=this.a,B=this.b;far*=this.farK;
    for(const c of this.cells.values()){const d=hyp(c.x-x,c.z-z);const n=c.m.length/16;
      if(d<near+CELL*.7){A.instanceMatrix.array.set(c.m,na*16);if(this.useCol)A.instanceColor.array.set(c.c,na*3);na+=n;}
      else if(B&&d<far+CELL*.7){B.instanceMatrix.array.set(c.m,nb*16);if(this.useCol)B.instanceColor.array.set(c.c,nb*3);nb+=n;}}
    const up=(M,n)=>{M.count=n;M.visible=n>0;if(!n)return;const u=(a,k)=>{a.clearUpdateRanges();a.addUpdateRange(0,n*k);a.needsUpdate=true;};u(M.instanceMatrix,16);if(M.instanceColor)u(M.instanceColor,3);};
    up(A,na);if(B)up(B,nb);}
}
const WHITE=new T.Color(1,1,1);
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_p=new T.Vector3(),_s=new T.Vector3();
function MX(x,y,z,ry=0,sx=1,sy=sx,sz=sx,rx=0,rz=0){_e.set(rx,ry,rz,'YXZ');return new T.Matrix4().compose(_p.set(x,y,z),_q.setFromEuler(_e),_s.set(sx,sy,sz));}
/* ---------- a scrolling map of everything pressed into the snow or the lawn ---------- */
const TRS=24;
class Trails{
  constructor(n){const mkM=(vs,fs,eq,u={})=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendEquation:eq,blendSrc:T.OneFactor,blendDst:T.OneFactor,toneMapped:false});
    this.n=n;this.q=[];this.cx=this.cz=1e9;this.ft=0;this.K=64;const g=new T.InstancedBufferGeometry(),p=new T.PlaneGeometry(2,2);g.index=p.index;g.setAttribute('position',p.attributes.position);this.a=new T.InstancedBufferAttribute(new Float32Array(this.K*4),4);this.b=new T.InstancedBufferAttribute(new Float32Array(this.K*4),4);g.setAttribute('aA',this.a);g.setAttribute('aB',this.b);g.instanceCount=0;this.g=g;
    this.m=new T.Mesh(g,mkM('attribute vec4 aA,aB;varying vec2 p,k;void main(){p=position.xy*1.45;k=aB.zw;vec2 q=p*aA.zw;q=vec2(q.x*aB.y+q.y*aB.x,-q.x*aB.x+q.y*aB.y);gl_Position=vec4((aA.xy+q)*2.-1.,0.,1.);}',
      `varying vec2 p,k;float el(vec2 q,vec2 c,vec2 r){return length((q-c)/r);}void main(){float d;if(k.y<.5)d=length(p);else{d=el(p,vec2(0.,-.28),vec2(.62,.55));vec2 q=vec2(abs(p.x),p.y);d=min(d,el(q,vec2(.25,.58),vec2(.24,.32)));d=min(d,el(q,vec2(.66,.3),vec2(.22,.3)));}
       float dn=smoothstep(1.05,.55,d),rim=smoothstep(.80,1.08,d)*smoothstep(1.42,1.08,d);gl_FragColor=vec4(dn*k.x,rim*k.x*.8,0.,1.);}`,T.MaxEquation));this.m.frustumCulled=false;this.sc=new T.Scene();this.sc.add(this.m);
    this.fu={f:{value:.0045}};this.fs=new T.Scene();const fm=new T.Mesh(new T.PlaneGeometry(2,2),mkM('void main(){gl_Position=vec4(position.xy,0.,1.);}','uniform float f;void main(){gl_FragColor=vec4(f,f,0.,0.);}',T.ReverseSubtractEquation,this.fu));fm.frustumCulled=false;this.fs.add(fm);this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
    this.rt=new T.WebGLRenderTarget(n,n,{depthBuffer:false,format:T.RGFormat,type:T.UnsignedByteType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,generateMipmaps:false,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});U.uTrail.value=this.rt.texture;U.uTrC.value.set(1e9,1e9,TRS,1/n);}
  stamp(x,z,yaw,sx,sz,k=1,sh=0){if(this.q.length<300)this.q.push([x,z,yaw,sx,sz,k,sh]);}
  reset(){this.cx=1e9;this.q.length=0;}
  update(fx,fz,dt,snow){const S=TRS,st=2,cx=Math.round(fx/st)*st,cz=Math.round(fz/st)*st,mv=cx!==this.cx||cz!==this.cz;this.ft+=dt;const every=snow?1.6:.14,fade=this.ft>every;if(!mv&&!fade&&!this.q.length)return;
    const pt=R.getRenderTarget(),pa=R.autoClear,sh=R.shadowMap.autoUpdate,cc=new T.Color(),ca=R.getClearAlpha();R.getClearColor(cc);R.autoClear=false;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);const t=this.rt,n=this.n,w=Math.round(n*st/S),md=v=>((v%S)+S)%S;
    const clr=(x,y,W2,H2)=>{t.scissorTest=true;t.scissor.set(x,y,W2,H2);R.setRenderTarget(t);R.clear(true,false,false);t.scissorTest=false;};
    if(mv){const dx=cx-this.cx,dz=cz-this.cz;if(Math.abs(dx)>=S||Math.abs(dz)>=S)clr(0,0,n,n);else{for(let i=0;i<Math.abs(dx)/st;i++)clr(Math.round(md(dx>0?this.cx+S/2+i*st:this.cx-S/2-(i+1)*st)/S*n),0,w,n);for(let i=0;i<Math.abs(dz)/st;i++)clr(0,Math.round(md(dz>0?this.cz+S/2+i*st:this.cz-S/2-(i+1)*st)/S*n),n,w);}this.cx=cx;this.cz=cz;U.uTrC.value.x=cx;U.uTrC.value.y=cz;}
    R.setRenderTarget(t);if(fade){this.ft=0;R.render(this.fs,this.cam);}
    const f=v=>v-Math.floor(v);for(let pass=0;pass<6&&this.q.length;pass++){let i=0;while(this.q.length&&i<this.K-4){const[x,z,yaw,sx,sz,k,s2]=this.q.shift();if(Math.abs(x-cx)>S/2-.5||Math.abs(z-cz)>S/2-.5)continue;const u=f(x/S),v=f(z/S),r=1.5*Math.max(sx,sz)/S,us=u<r?[0,1]:u>1-r?[0,-1]:[0],vs=v<r?[0,1]:v>1-r?[0,-1]:[0];for(const a of us)for(const b of vs){this.a.setXYZW(i,u+a,v+b,sx/S,sz/S);this.b.setXYZW(i,Math.sin(yaw),Math.cos(yaw),k,s2);i++;}}
    if(i){this.g.instanceCount=i;this.a.needsUpdate=this.b.needsUpdate=true;R.render(this.sc,this.cam);}}
    R.setRenderTarget(pt);R.autoClear=pa;R.shadowMap.autoUpdate=sh;R.setClearColor(cc,ca);}
}
let trails=null,snowP=null;
const SNOWG=`uniform sampler2D uTrail,uMask;uniform vec4 uTrC,uPond,uBox;
float snN(vec2 w){return textureLod(uDet,w*.021,1.).a*.62+textureLod(uDet,w*.071+.31,1.).a*.38;}
float snEdge(vec2 w){vec4 m=textureLod(uMask,(w-uBox.xy)*uBox.w,0.);float e=smoothstep(.02,.62,min(m.g,m.b))*max(smoothstep(2.72,3.4,m.r),.45*smoothstep(.2,.45,m.r)*smoothstep(1.08,.8,m.r));if(uPond.z>0.){vec2 p=(w-uPond.xy)/(uPond.zw+.6);e*=smoothstep(1.,1.12,dot(p,p));}return e;}
vec2 trl(vec2 w){vec2 d=abs(w-uTrC.xy);float k=smoothstep(uTrC.z*.5-.3,uTrC.z*.5-1.6,max(d.x,d.y));return k>0.?textureLod(uTrail,w/uTrC.z,0.).rg*k:vec2(0.);}
float snDepth(vec2 w){return (.050+.135*snN(w))*snEdge(w);}`;
const SNOWC=`vec3 snowCol(vec2 w,float tr){float g=texture2D(uDet,w*1.7).g,a=texture2D(uDet,w*.13).a;vec3 c=mix(vec3(.50,.59,.76),vec3(.70,.75,.84),a*.6+texture2D(uDet,w*.42).a*.5);c*=.96+.08*g;return mix(c,c*vec3(.70,.80,.97),tr*.8);}
float glit(vec2 w,float t,vec3 v){vec2 p=w*38.;vec2 i=floor(p);float h=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5453);float a=fract(h*57.)*6.283+dot(v.xy,vec2(31.,27.));return step(.93,h)*smoothstep(.28,.05,length(fract(p)-.5))*pow(.5+.5*sin(a+t*.4),18.);}`;
/* geometry helpers */
function paint(g,c){const n=g.attributes.position.count,a=new Float32Array(n*3);const k=c.isColor?c:col(c);for(let i=0;i<n;i++){a[i*3]=k.r;a[i*3+1]=k.g;a[i*3+2]=k.b;}g.setAttribute('color',new T.BufferAttribute(a,3));return g;}
function geo(g,o={}){g=g.index?g.toNonIndexed():g;const m=MX(o.x||0,o.y||0,o.z||0,o.ry||0,o.sx??o.s??1,o.sy??o.s??1,o.sz??o.s??1,o.rx||0,o.rz||0);g.applyMatrix4(m);for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);return paint(g,o.c||'#fff');}
const box=(w,h,d,o)=>geo(new T.BoxGeometry(w,h,d),o),cyl=(a,b,h,n,o)=>geo(new T.CylinderGeometry(a,b,h,n),o),sph=(r,o,a=10,b=7)=>geo(new T.SphereGeometry(r,a,b),o);
const merge=a=>T.mergeGeometries(a);

/* =====================================================================
   WORLD
   ===================================================================== */
const MAPS={};
const PLACES={
  park:{name:'Komorebi Park',sub:'An imaginary park: pond, torii gate, big lawns',goal:null,goalName:'the torii gate',icon:'⛩️'},
  snow:{name:'Komorebi Park in Winter',sub:'Deep snow. Maximum zoomies',goal:null,goalName:'the torii gate',icon:'❄️'}};
function makePark(){ // imaginary place, authored in code
  const el=(cx,cy,rx,ry,a0,a1,n)=>{const p=[];for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n);p.push([cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]);}return p;};
  const wig=(p,amp)=>{const o=[];for(let i=0;i<p.length-1;i++)for(let k=0;k<8;k++){const t=k/8,x=lerp(p[i][0],p[i+1][0],t),y=lerp(p[i][1],p[i+1][1],t);o.push([x+Math.sin((i+t)*3.1)*amp,y+Math.cos((i+t)*2.7)*amp]);}o.push(p[p.length-1]);return o;};
  return{id:'park',park:1,half:100,start:[0,74,PI],roads:[{k:'residential',w:10,n:'Park Lane',sw:1,p:[[-190,92],[-60,90],[60,90],[190,93]]}],
    walks:[{w:3,p:el(0,10,72,58,0,TAU,72)},{w:2.4,p:wig([[0,84],[2,68],[-6,40],[-4,18]],1.5)},{w:2.2,p:el(-22,-6,26,20,0,TAU,48)},{w:2,p:wig([[4,-8],[30,-14],[58,-24]],2)},{w:2,p:wig([[-4,18],[22,26],[48,20],[70,16]],2.2)},{w:2,p:wig([[-22,-26],[-20,-40],[-18,-47]],1)}],
    pond:{x:-22,z:-6,rx:20,ry:14},torii:[-20,-37],bldgs:[],lots:[],greens:[]};}
MAPS.park=makePark();

const W={map:null,group:null,fields:[],col:new Map(),rx:1e9,rz:1e9};
let maskN=0,maskS=0,maskMin=0,mR,mP,mS,mT;
function mAt(a,x,z){const f=maskN/maskS,u=clamp((x-maskMin)*f-.5,0,maskN-1.001),v=clamp((z-maskMin)*f-.5,0,maskN-1.001),i=u|0,j=v|0,s=u-i,t=v-j,k=j*maskN+i;
  return (a[k]*(1-s)+a[k+1]*s)*(1-t)+(a[k+maskN]*(1-s)+a[k+maskN+1]*s)*t;}
const dRoad=(x,z)=>mAt(mR,x,z),dPath=(x,z)=>mAt(mP,x,z),dServ=(x,z)=>mAt(mS,x,z);
const groundY=(x,z)=>{const d=dRoad(x,z);return d<0?-.12*smooth(0,-.12,d):0;};
function surface(x,z){if(W.home)return H&&P?homeSurface(x,z,P.base||0):'wood';const r=dRoad(x,z);if(r<0||dServ(x,z)<0)return'road';if(dPath(x,z)<0||(r>1.1&&r<2.7))return'path';return W.map.snow?'snow':'grass';}
function splatSeg(arr,a,b,hw,mx=9){const h=maskS/maskN,x0=Math.max(0,((Math.min(a[0],b[0])-hw-mx-maskMin)/h)|0),x1=Math.min(maskN-1,((Math.max(a[0],b[0])+hw+mx-maskMin)/h)|0),y0=Math.max(0,((Math.min(a[1],b[1])-hw-mx-maskMin)/h)|0),y1=Math.min(maskN-1,((Math.max(a[1],b[1])+hw+mx-maskMin)/h)|0);
  const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1e-9;
  for(let j=y0;j<=y1;j++){const y=maskMin+(j+.5)*h;for(let i=x0;i<=x1;i++){const x=maskMin+(i+.5)*h;const t=clamp(((x-a[0])*dx+(y-a[1])*dy)/L);const d=hyp(x-a[0]-dx*t,y-a[1]-dy*t)-hw;const k=j*maskN+i;if(d<arr[k])arr[k]=d;}}}
const splatLine=(arr,p,hw,mx)=>{for(let i=0;i<p.length-1;i++)splatSeg(arr,p[i],p[i+1],hw,mx);if(p.length===1)splatSeg(arr,p[0],p[0],hw,mx);};
function splatRect(arr,cx,cz,ry,hw,hd){const h=maskS/maskN,r=hyp(hw,hd)+3,c=Math.cos(ry),s=Math.sin(ry);
  for(let j=Math.max(0,((cz-r-maskMin)/h)|0);j<=Math.min(maskN-1,((cz+r-maskMin)/h)|0);j++)for(let i=Math.max(0,((cx-r-maskMin)/h)|0);i<=Math.min(maskN-1,((cx+r-maskMin)/h)|0);i++){
    const x=maskMin+(i+.5)*h-cx,z=maskMin+(j+.5)*h-cz,lx=x*c-z*s,lz=x*s+z*c;const qx=Math.abs(lx)-hw,qz=Math.abs(lz)-hd;const d=hyp(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0);const k=j*maskN+i;if(d<arr[k])arr[k]=d;}}

/* colliders */
function addCol(o){const r=o.r||hyp(o.hw,o.hd);for(let i=Math.floor((o.x-r)/8);i<=Math.floor((o.x+r)/8);i++)for(let j=Math.floor((o.z-r)/8);j<=Math.floor((o.z+r)/8);j++){const k=i*4096+j;let a=W.col.get(k);if(!a)W.col.set(k,a=[]);a.push(o);}}
const colC=(x,z,r)=>addCol({x,z,r}),colB=(x,z,ry,hw,hd)=>addCol({x,z,hw,hd,c:Math.cos(ry),s:Math.sin(ry)});
function collide(p,rad){let hit=false;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=W.col.get((Math.floor(p.x/8)+i)*4096+Math.floor(p.z/8)+j);if(!a)continue;
    for(const o of a){const dx=p.x-o.x,dz=p.z-o.z;if(o.r){const d=hyp(dx,dz),m=o.r+rad;if(d<m){const k=d>1e-4?m/d:1;p.x=o.x+(d>1e-4?dx*k:m);p.z=o.z+dz*k;hit=true;}}
      else{const lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c,cx=clamp(lx,-o.hw,o.hw),cz=clamp(lz,-o.hd,o.hd),ex=lx-cx,ez=lz-cz,d=hyp(ex,ez);
        if(d<rad){let nx,nz;if(d>1e-4){nx=cx+ex/d*rad;nz=cz+ez/d*rad;}else{const px=o.hw-Math.abs(lx),pz=o.hd-Math.abs(lz);if(px<pz){nx=(lx<0?-1:1)*(o.hw+rad);nz=lz;}else{nz=(lz<0?-1:1)*(o.hd+rad);nx=lx;}}
          p.x=o.x+nx*o.c+nz*o.s;p.z=o.z-nx*o.s+nz*o.c;hit=true;}}}}
  return hit;}
function blocked(x,z,r){const p={x,z};return collide(p,r);}

/* ---------- unit geometries ---------- */
const G={};
function makeGeos(){
  // roof: two slabs, ridge along x, eaves at y=0, ridge at y=1, footprint 1x1
  const quad=(pts)=>{const g=new T.BufferGeometry();const p=[];for(const f of pts){const[a,b,c,d]=f;p.push(...a,...b,...c);if(d)p.push(...a,...c,...d);}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.computeVertexNormals();return paint(g,'#fff');};
  const t=.09;
  G.gable=quad([[[-.5,0,.5],[.5,0,.5],[.5,1,0],[-.5,1,0]],[[.5,0,-.5],[-.5,0,-.5],[-.5,1,0],[.5,1,0]],[[-.5,-t,.5],[.5,-t,.5],[.5,0,.5],[-.5,0,.5]],[[.5,-t,-.5],[-.5,-t,-.5],[-.5,0,-.5],[.5,0,-.5]],
    [[-.5,-t,.5],[-.5,0,.5],[-.5,1,0],[-.5,1-t,0]],[[-.5,0,-.5],[-.5,-t,-.5],[-.5,1-t,0],[-.5,1,0]],[[.5,0,.5],[.5,-t,.5],[.5,1-t,0],[.5,1,0]],[[.5,-t,-.5],[.5,0,-.5],[.5,1,0],[.5,1-t,0]],
    [[.5,-t,.5],[-.5,-t,.5],[-.5,1-t,0],[.5,1-t,0]],[[-.5,-t,-.5],[.5,-t,-.5],[.5,1-t,0],[-.5,1-t,0]]]);
  G.prism=quad([[[.5,0,.5],[.5,0,-.5],[.5,1,0]],[[-.5,0,-.5],[-.5,0,.5],[-.5,1,0]]]);
  const hr=.24;G.hip=quad([[[-.5,0,.5],[.5,0,.5],[.5-hr,1,0],[-.5+hr,1,0]],[[.5,0,-.5],[-.5,0,-.5],[-.5+hr,1,0],[.5-hr,1,0]],[[.5,0,.5],[.5,0,-.5],[.5-hr,1,0]],[[-.5,0,-.5],[-.5,0,.5],[-.5+hr,1,0]],
    [[-.5,-t,.5],[.5,-t,.5],[.5,0,.5],[-.5,0,.5]],[[.5,-t,-.5],[-.5,-t,-.5],[-.5,0,-.5],[.5,0,-.5]],[[.5,-t,.5],[.5,-t,-.5],[.5,0,-.5],[.5,0,.5]],[[-.5,-t,-.5],[-.5,-t,.5],[-.5,0,.5],[-.5,0,-.5]],[[-.5,-t,-.5],[.5,-t,-.5],[.5,-t,.5],[-.5,-t,.5]]]);
  G.box=geo(new T.BoxGeometry(1,1,1),{y:.5});
  // window: frame + mullions + glass (glass flagged by blue vertex colour), 1x1 facing +z
  const gl='#0000ff';G.window=merge([box(1,1,.05,{z:.02,c:gl}),box(1.12,.09,.12,{y:.52,z:.03}),box(1.18,.1,.2,{y:-.54,z:.06}),box(.08,1,.12,{x:-.52,z:.03}),box(.08,1,.12,{x:.52,z:.03}),box(.035,1,.08,{z:.03}),box(1,.035,.08,{z:.03,y:.12})]);
  G.door=merge([box(1,2.05,.08,{y:1.025}),box(1.16,.1,.14,{y:2.1,c:'#fff'}),box(.09,2.1,.14,{x:-.54,y:1.05}),box(.09,2.1,.14,{x:.54,y:1.05}),box(.32,.5,.1,{x:-.21,y:.55,c:'#c8c8c8'}),box(.32,.5,.1,{x:.21,y:.55,c:'#c8c8c8'}),box(.32,.62,.1,{x:-.21,y:1.4,c:'#c8c8c8'}),box(.32,.62,.1,{x:.21,y:1.4,c:'#c8c8c8'}),sph(.045,{x:.4,y:1,z:.08,c:'#e0b050'},8,6)]);
  {const p=[box(1,1,.05,{y:.5,c:'#d8d8d8'})];for(let r=0;r<4;r++)for(let c=0;c<4;c++)p.push(box(.21,.19,.07,{x:-.375+c*.25,y:.125+r*.25}));p.push(box(1.08,.05,.12,{y:1.02}),box(.045,1.02,.12,{x:-.52,y:.51}),box(.045,1.02,.12,{x:.52,y:.51}));G.garage=merge(p);}
  G.porchlamp=merge([box(.12,.05,.14,{y:.13,c:'#222'}),box(.1,.2,.1,{c:'#ffcc55'}),box(.13,.03,.13,{y:-.11,c:'#222'})]);
  // trees: canopies made of leaf cards with outward normals
  const canopy=(n,size,seed,sq=.8,inner=.55)=>{const r=rng(seed),P=[],N=[],UV=[],C=[];for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,a=i*2.39996+r()*.5,s=Math.sqrt(1-y*y),rad=lerp(inner,1,Math.pow(r(),.6));const c=V(Math.cos(a)*s*rad,y*rad*sq,Math.sin(a)*s*rad),nrm=c.clone().normalize();
      const f=nrm.clone().add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(2.4)).normalize(),u=V(0,1,0).cross(f).normalize(),v=f.clone().cross(u),ro=r()*TAU,uu=u.clone().multiplyScalar(Math.cos(ro)).addScaledVector(v,Math.sin(ro)),vv=v.clone().multiplyScalar(Math.cos(ro)).addScaledVector(u,-Math.sin(ro));
      const h=size*(.8+r()*.45),ao=(.5+.5*smooth(-.9,.7,c.y/sq))*(.62+.38*smooth(inner,1,rad))*(.88+r()*.24);
      for(const[a1,b1]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){P.push(c.x+(uu.x*a1+vv.x*b1)*h,c.y+(uu.y*a1+vv.y*b1)*h,c.z+(uu.z*a1+vv.z*b1)*h);const nn=nrm.clone().add(V(0,.35,0)).normalize();N.push(nn.x,nn.y,nn.z);UV.push(a1*.5+.5,b1*.5+.5);C.push(ao,ao,ao);}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g;};
  G.can=canopy(96,.44,1,.8,.62);G.canF=canopy(26,.68,2,.8,.62);G.bush=canopy(34,.5,7,.72,.6);G.bushF=canopy(10,.78,8,.72,.6);
  // conifer / cypress: stacked cone of cards
  // layered boughs that leave the trunk, dip, and lift again at the tip
  const cone=(lv,per,seed)=>{const r=rng(seed),P=[],N=[],UV=[],C=[];for(let l=0;l<lv;l++){const f=l/(lv-1),y=lerp(-.86,.97,Math.pow(f,.92)),rad=lerp(.98,.10,Math.pow(f,.85))*(.88+r()*.2),n=Math.max(3,Math.round(lerp(per,3,f))),ph=r()*TAU;
      for(let i=0;i<n;i++){const a=ph+i/n*TAU+(r()-.5)*.35,c=Math.cos(a),k=Math.sin(a),L=rad*(.85+r()*.3),w=lerp(.40,.16,f)*(.85+r()*.3),dip=-.16*L-.03,tl=(r()-.5)*.35;const pt=(t,e)=>{const d=t*L,yy=y+dip*Math.sin(t*2.3)+.06*t*t-Math.abs(e)*.05;return[c*d-k*e*w*lerp(.55,1,t),yy+e*tl*w,k*d+c*e*w*lerp(.55,1,t)];};
        const ao=t=>(.42+.62*t)*(.72+.28*f)*(.88+r()*.2);const rows=[0,.5,1.08];for(let q=0;q<2;q++){const t0=rows[q],t1=rows[q+1];const A=[pt(t0,-1),pt(t0,1),pt(t1,1),pt(t1,-1)],U4=[[0,q*.5],[1,q*.5],[1,q*.5+.5],[0,q*.5+.5]],a0=ao(t0),a1=ao(t1);for(const j of[0,1,2,0,2,3]){P.push(...A[j]);UV.push(...U4[j]);const nn=V(c*.75,.75,k*.75).normalize();N.push(nn.x,nn.y,nn.z);const v=j<2?a0:a1;C.push(v,v,v);}}}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g;};
  G.cyp=cone(13,9,11);G.cypF=cone(8,6,12);
  // fan palm crown
  {const r=rng(5),P=[],N=[],UV=[],C=[];const leaf=(a,el,l,w,c)=>{const d=V(Math.cos(a)*Math.cos(el),Math.sin(el),Math.sin(a)*Math.cos(el)),s=V(-Math.sin(a),0,Math.cos(a)),up=s.clone().cross(d).normalize();if(up.y<0)up.negate();const b=d.clone().multiplyScalar(.1);
      const tip=d.clone().multiplyScalar(l).add(V(0,-l*l*.18,0));const q4=[b.clone().addScaledVector(s,-w),b.clone().addScaledVector(s,w),tip.clone().addScaledVector(s,w),tip.clone().addScaledVector(s,-w)],uv=[[0,0],[1,0],[1,1],[0,1]];
      for(const i of[0,1,2,0,2,3]){P.push(q4[i].x,q4[i].y,q4[i].z);N.push(d.x*.4,.85,d.z*.4);UV.push(...uv[i]);C.push(c[0],c[1],c[2]);}};
    for(let i=0;i<30;i++)leaf(i*2.399,.95-i/30*1.5,1.05+r()*.25,.52,[.8+r()*.2,1,.7]);for(let i=0;i<14;i++)leaf(i*2.399+1,-1.05-r()*.3,1.15,.4,[1.25,.72,.42]);
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));G.palm=g;}
  {const mk=(n)=>{const p=[cyl(.62,1,1,n,{y:.5})];for(let i=0;i<4;i++){const a=i*1.7+.4;p.push(cyl(.2,.42,.55,5,{x:Math.cos(a)*.55,y:1.12,z:Math.sin(a)*.55,rz:-Math.cos(a)*.75,rx:Math.sin(a)*.75}));}return merge(p);};G.trunk=mk(9);G.trunkF=cyl(.62,1,1.3,5,{y:.65});}
  G.ptrunk=merge([cyl(.75,1.15,1,8,{y:.5}),cyl(1.2,1.5,.05,8,{y:.02})]);
  {const p=[];for(let i=0;i<18;i++){const a=i*2.4,y=1-2*(i+.5)/18,s=Math.sqrt(1-y*y);p.push(geo(new T.IcosahedronGeometry(.085,1),{x:Math.cos(a)*s*.93,y:y*.76-.05,z:Math.sin(a)*s*.93}));}G.fruit=merge(p);}
  // hydrant - the most important object in the game
  G.hydrant=merge([cyl(.16,.18,.06,12,{y:.03}),cyl(.115,.125,.5,12,{y:.3}),cyl(.15,.15,.04,12,{y:.52}),sph(.125,{y:.55,sy:.95},12,8),cyl(.03,.035,.07,6,{y:.69}),cyl(.055,.055,.36,10,{y:.4,rz:PI/2}),cyl(.075,.075,.04,8,{x:.19,y:.4,rz:PI/2,c:'#ddd'}),cyl(.075,.075,.04,8,{x:-.19,y:.4,rz:PI/2,c:'#ddd'}),cyl(.075,.075,.16,10,{y:.38,z:.12,rx:PI/2}),cyl(.095,.095,.045,8,{y:.38,z:.21,rx:PI/2,c:'#ddd'})]);
  G.mailbox=merge([box(.09,1.02,.09,{y:.5,c:'#8a6a48'}),box(.22,.17,.46,{y:1.1}),geo(new T.CylinderGeometry(.11,.11,.46,12,1,false,0,PI),{y:1.185,rx:PI/2,rz:PI/2}),box(.02,.14,.05,{x:.12,y:1.24,z:.05,c:'#d33'})]);
  G.bin=merge([box(.52,.86,.56,{y:.5}),box(.58,.07,.64,{y:.96}),box(.5,.06,.06,{y:.9,z:-.34}),cyl(.1,.1,.6,10,{y:.1,z:-.24,rz:PI/2,c:'#333'})]);
  {const p=[cyl(.06,.1,5.6,8,{y:2.8,c:'#8d9290'}),cyl(.16,.18,.4,8,{y:.2,c:'#8d9290'})];for(let i=0;i<6;i++){const t0=i/6,t1=(i+1)/6,x0=t0*1.7,x1=t1*1.7,y0=5.5+Math.sin(t0*1.4)*.62,y1=5.5+Math.sin(t1*1.4)*.62;p.push(cyl(.035,.04,hyp(x1-x0,y1-y0)*1.1,6,{x:(x0+x1)/2,y:(y0+y1)/2,rz:-(PI/2-Math.atan2(y1-y0,x1-x0)),c:'#8d9290'}));}
    p.push(box(.62,.12,.24,{x:1.95,y:6.12,c:'#7d8280'}),box(.44,.05,.18,{x:1.98,y:6.04,c:'#ffcc55'}));G.lamp=merge(p);}
  G.parklamp=merge([cyl(.05,.08,3,8,{y:1.5,c:'#2c3a34'}),cyl(.14,.16,.3,8,{y:.15,c:'#2c3a34'}),cyl(.16,.1,.36,8,{y:3.15,c:'#ffcc55'}),cyl(.02,.24,.18,8,{y:3.42,c:'#2c3a34'})]);
  // fences
  {const p=[];for(let i=0;i<9;i++)p.push(box(.212,1.72+(i%3)*.012,.022,{x:-.9+.106+i*.2+0,y:.87,z:(i&1)*.006}));p.push(box(1.8,.08,.05,{y:.4,z:-.03}),box(1.8,.08,.05,{y:1.45,z:-.03}),box(.1,1.8,.1,{x:-.9,y:.9,z:-.05}));G.fence=merge(p);G.fenceF=box(1.8,1.74,.04,{y:.87});}
  {const p=[];for(let i=0;i<6;i++){p.push(box(.1,.72,.025,{x:-.75+i*.3,y:.42}),geo(new T.ConeGeometry(.071,.09,4),{x:-.75+i*.3,y:.825,ry:PI/4,sz:.35}));}p.push(box(1.8,.06,.04,{y:.25,z:-.03}),box(1.8,.06,.04,{y:.62,z:-.03}),box(.11,.95,.11,{x:-.9,y:.47,z:-.02}));G.picket=merge(p);G.picketF=box(1.8,.5,.03,{y:.5});}
  // cars: extruded side profile
  const car=(body,glass,w,len,wr,axf,axb,extra=[])=>{const ex=(pts,wd,bev,o)=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();const g=new T.ExtrudeGeometry(s,{depth:wd-bev*2,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:3,curveSegments:4});g.translate(0,0,-(wd-bev*2)/2);return geo(g,o);};
    const p=[ex(body,w,.1,{}),ex(glass,w-.16,.13,{c:'#0a1016'})];
    for(const ax of[axf,axb])for(const s of[-1,1])p.push(cyl(wr,wr,.22,16,{x:ax,y:wr,z:s*(w/2-.09),rx:PI/2,c:'#090909'}),cyl(wr*.6,wr*.6,.24,10,{x:ax,y:wr,z:s*(w/2-.085),rx:PI/2,c:'#8a8d92'}),cyl(wr*1.22,wr*1.22,.1,16,{x:ax,y:wr+.03,z:s*(w/2-.047),rx:PI/2,c:'#050505'}));
    const hl=len/2;for(const s of[-1,1])p.push(box(.08,.13,.34,{x:hl-.02,y:.66,z:s*(w/2-.28),c:'#e8eef4'}),box(.06,.14,.3,{x:-hl+.01,y:.74,z:s*(w/2-.24),c:'#c01010'}),box(.12,.1,.12,{x:.62,y:1.0,z:s*(w/2+.06)}));p.push(box(.05,.12,.8,{x:hl,y:.5,c:'#181a1c'}),box(.04,.12,.32,{x:-hl-.02,y:.6,c:'#e8e8e0'}));return merge(p.concat(extra));};
  G.sedan=car([[-2.2,.32],[2.2,.32],[2.26,.62],[2.05,.82],[1.0,.95],[-1.55,.98],[-2.2,.9],[-2.27,.6]],[[1.0,.93],[.28,1.36],[-.95,1.4],[-1.7,.95]],1.78,4.5,.32,1.38,-1.38,[box(1.25,.05,1.42,{x:-.35,y:1.485})]);
  G.suv=car([[-2.15,.42],[2.15,.42],[2.22,.75],[2.02,.98],[1.05,1.08],[-2.1,1.1],[-2.22,.75]],[[1.05,1.06],[.45,1.6],[-1.85,1.62],[-2.05,1.08]],1.86,4.45,.37,1.36,-1.34,[box(2.25,.06,1.56,{x:-.72,y:1.71}),box(2,.04,.05,{x:-.72,y:1.78,z:.68,c:'#333'}),box(2,.04,.05,{x:-.72,y:1.78,z:-.68,c:'#333'})]);
  G.truck=car([[-2.6,.45],[2.5,.45],[2.56,.8],[2.4,1.02],[1.25,1.1],[-2.55,1.1],[-2.65,.8]],[[1.25,1.08],[.72,1.68],[-.55,1.7],[-.72,1.1]],1.9,5.2,.4,1.62,-1.6,[box(1.2,.06,1.6,{x:.07,y:1.79}),box(1.75,.03,1.5,{x:-1.66,y:1.13,c:'#111'})]);
  G.bench=merge([box(1.6,.05,.13,{y:.45,z:-.14}),box(1.6,.05,.13,{y:.45}),box(1.6,.05,.13,{y:.45,z:.14}),box(1.6,.12,.04,{y:.68,z:-.25,rx:-.15}),box(1.6,.12,.04,{y:.85,z:-.28,rx:-.15}),box(.06,.45,.4,{x:-.65,y:.22,c:'#333'}),box(.06,.45,.4,{x:.65,y:.22,c:'#333'}),box(.06,.5,.04,{x:-.65,y:.68,z:-.29,c:'#333'}),box(.06,.5,.04,{x:.65,y:.68,z:-.29,c:'#333'})]);
  G.torii=merge([cyl(.17,.2,3.7,14,{x:-1.6,y:1.85}),cyl(.17,.2,3.7,14,{x:1.6,y:1.85}),cyl(.25,.28,.4,14,{x:-1.6,y:.2,c:'#111'}),cyl(.25,.28,.4,14,{x:1.6,y:.2,c:'#111'}),box(4,.22,.2,{y:2.9}),box(4.8,.24,.3,{y:3.7}),box(5.1,.14,.42,{y:3.88,c:'#141414'}),box(.6,.1,.44,{x:2.6,y:3.95,rz:.22,c:'#141414'}),box(.6,.1,.44,{x:-2.6,y:3.95,rz:-.22,c:'#141414'}),box(.34,.6,.12,{y:3.28})]);
  G.lantern=merge([box(.55,.14,.55,{y:.07}),cyl(.12,.16,.75,8,{y:.5}),box(.46,.1,.46,{y:.92}),box(.32,.3,.32,{y:1.12,c:'#ffcc55'}),box(.07,.32,.07,{x:.15,z:.15,y:1.12}),box(.07,.32,.07,{x:-.15,z:.15,y:1.12}),box(.07,.32,.07,{x:.15,z:-.15,y:1.12}),box(.07,.32,.07,{x:-.15,z:-.15,y:1.12}),geo(new T.ConeGeometry(.46,.26,4),{y:1.4,ry:PI/4}),sph(.07,{y:1.56},8,6)]);
  {const r=rng(31),p=[];for(let i=0;i<9;i++){const a=r()*TAU,d=Math.sqrt(r())*.8;p.push(geo(new T.IcosahedronGeometry(.05,0),{x:Math.cos(a)*d,y:.16+r()*.14,z:Math.sin(a)*d}),cyl(.008,.008,.2,3,{x:Math.cos(a)*d,y:.1,z:Math.sin(a)*d,c:'#3a6a20'}));}G.flower=merge(p);}
  G.bulb=geo(new T.OctahedronGeometry(.055,0),{});G.rock=geo(new T.IcosahedronGeometry(1,1),{sy:.62});
  G.pool=geo(new T.PlaneGeometry(1,1),{rx:-PI/2});G.joint=new T.PlaneGeometry(.028,1.56).rotateX(-PI/2);G.sprite=new T.PlaneGeometry(1,1);
}

/* ---------- materials ---------- */
const M={};
const GRASS=`vec3 grassCol(vec4 n1,vec4 n2,float tone){ vec3 c=mix(vec3(.066,.132,.028),vec3(.142,.200,.050),n2.r*.6+n1.a*.4); float dry=clamp(n2.a*1.1+tone*.75-.72,0.,1.); c=mix(c,vec3(.33,.265,.085),dry*.72); return c; }`;
function makeMats(){
  const vc={vertexColors:true};
  const EAVE=`{ float up=vSc.y-vOP.y; diffuseColor.rgb*=mix(.62,1.,smoothstep(0.,.75,up)*.55+.45*smoothstep(0.,.22,up)); }`;
  M.wall=mat({...vc},{box:.45,dirt:.35,snowTop:1});
  M.stucco=mat({...vc},{box:.45,dirt:.35,snowTop:1,frag:EAVE+`{ float g=texture2D(uDet,(abs(vWN.y)>.7?vOP.xz:(abs(vWN.x)>abs(vWN.z)?vOP.zy:vOP.xy))*2.3).g; diffuseColor.rgb*=.90+.20*g; }`});
  M.siding=mat({...vc},{box:.45,dirt:.30,snowTop:1,frag:EAVE+`if(abs(vWN.y)<.6){ float y=vOP.y/.165,f=fract(y),aw=clamp(fwidth(y),.0,1.); float sh=mix(1.-.42*smoothstep(.86,1.,f)-.10*(1.-f),.90,smoothstep(.35,.9,aw)); float bd=floor(y),u=(abs(vWN.x)>abs(vWN.z)?vOP.z:vOP.x); diffuseColor.rgb*=sh*(.95+.08*fract(sin(bd*91.7+floor(u/3.6+fract(bd*.37)*3.)*17.)*431.)); }`});
  M.brick=mat({...vc},{snowTop:1,frag:`{ vec2 p=(abs(vWN.y)>.7?vOP.xz:(abs(vWN.x)>abs(vWN.z)?vOP.zy:vOP.xy))/vec2(.215,.075); float rw=floor(p.y); p.x+=mod(rw,2.)*.5; vec2 f=fract(p); vec2 aw=clamp(fwidth(p),0.,1.); float mo=max(smoothstep(.93-aw.x,.97,f.x),smoothstep(.84-aw.y,.92,f.y)); float h=fract(sin(dot(vec2(floor(p.x),rw),vec2(12.99,78.23)))*43758.5); vec3 b=diffuseColor.rgb*(.68+.55*h)*(.85+.3*texture2D(uDet,vOP.xy*2.).g); diffuseColor.rgb=mix(mix(b,vec3(.52,.48,.43),mo),diffuseColor.rgb*.95,smoothstep(.3,1.2,max(aw.x,aw.y))); }`});M.trim=mat({...vc},{snowTop:1});
  const roofUV=(tex)=>mat({...vc,side:T.DoubleSide},{snowTop:1,fpars:'uniform sampler2D uRoof;',frag:`{ vec3 an=abs(normalize(vWN/vSc)); if(an.y>.12){ vec2 ruv=an.x>an.z?vOP.zx:vOP.xz; vec3 t=texture2D(uRoof,ruv*vec2(.42,.46)).rgb; float mo=texture2D(uDet,vWP.xz*.09+vWP.y*.05).a; diffuseColor.rgb*=t*(.95+.75*mo); } else diffuseColor.rgb=vec3(.62,.6,.56); }`,roof:tex});
  M.roof=roofUV('s');M.roofT=roofUV('t');
  for(const[m,t]of[[M.roof,'shingle'],[M.roofT,'tile']]){const o=m.onBeforeCompile;m.onBeforeCompile=s=>{s.uniforms.uRoof={value:TEX[t]};o(s);};}
  M.window=mat({...vc},{vpars:'varying vec3 vLV;',vert:'{ vec3 wv=(iM*vec4(position,1.)).xyz-cameraPosition; vLV=vec3(dot(iM[0].xyz,wv)/vSc.x,dot(iM[1].xyz,wv)/vSc.y,dot(iM[2].xyz,wv)/vSc.z); }',fpars:'varying vec3 vLV;vec3 gRoom;float gFr;',
    frag:`float isGl=step(.5,vColor.b-vColor.r); gRoom=vec3(0.); gFr=0.;
 if(isGl>.5){ // a small furnished room behind every pane
   vec3 d=normalize(vLV); vec2 hw=vec2(vSc.x*.5+.9,0.); float yb=-1.35,yt=1.15,dz=2.6+fract(vR*5.)*1.2; vec3 p=vec3(vOP.xy,0.); d.z=min(d.z,-.02); float tz=-dz/d.z,tx=((d.x>0.?hw.x:-hw.x)-p.x)/(abs(d.x)<.001?.001:d.x),ty=((d.y>0.?yt:yb)-p.y)/(abs(d.y)<.001?.001:d.y); float t=min(tz,min(tx,ty)); vec3 h=p+d*t;
   float r1=fract(vR*13.7),r2=fract(vR*29.3); vec3 wc=mix(vec3(.62,.50,.36),mix(vec3(.45,.52,.50),vec3(.60,.42,.36),r1),r2); vec3 c; if(t==tz){ c=wc; vec2 q=vec2(h.x-(r1-.5)*1.1,h.y-.25); float fr=step(abs(q.x),.42)*step(abs(q.y),.30); c=mix(c,mix(vec3(.10,.07,.05),vec3(.30+.3*r2,.35,.42),step(abs(q.x),.36)*step(abs(q.y),.24)),fr); c*=mix(1.,.45,step(h.y,-.62)*step(abs(h.x-(r2-.5)),1.)); } else if(t==ty) c=d.y>0.?wc*1.15:vec3(.26,.17,.10); else c=wc*.80;
   float lx=(r2-.5)*vSc.x*.9; vec3 lp=vec3(lx,-.12,-dz*.72); float gl=1./(1.+dot(h-lp,h-lp)*1.6); float lampR=length((p+d*max(0.,dot(lp-p,d)))-lp); float shd=smoothstep(.20,.16,lampR);
   float xm=${new Date().getMonth()===11?'step(.55,r1)':'0.'}; float tree=0.; vec3 tl=vec3(0.); if(xm>.5){ float tt=(-.62-p.z)/d.z; vec3 q=p+d*tt; float cx=-sign(lx+.001)*min(vSc.x*.26,.55); vec2 k=vec2(q.x-cx,q.y+.62); float w=.44*(1.-k.y/1.35)*(.86+.14*sin(k.y*26.)); tree=step(0.,k.y)*step(k.y,1.32)*smoothstep(w+.02,w-.02,abs(k.x)); vec2 g=k*11.; vec2 gi=floor(g); float hh=fract(sin(dot(gi,vec2(41.3,17.9)))*4375.5); float dt=step(.55,hh)*smoothstep(.30,.12,length(fract(g)-.5)); tl=(hh<.68?vec3(1.,.15,.10):hh<.8?vec3(.15,.9,.25):hh<.9?vec3(.25,.45,1.):vec3(1.,.72,.2))*dt*(.55+.45*sin(uTime*2.+hh*60.)); c=mix(c,vec3(.025,.075,.035)*(.6+.8*fract(k.y*5.)),tree); gl=mix(gl,.55,tree); }
   float cur=smoothstep(.0,.03,abs(vOP.x)-vSc.x*(.36+.08*r1)); float fold=.72+.28*sin(vOP.x*70.); vec3 cc=mix(vec3(.72,.68,.60),vec3(.62,.50,.42),r2)*fold;
   gRoom=c*(.10+1.35*gl)+shd*(1.-tree)*vec3(1.6,1.1,.6)+tl*tree*2.4; gRoom=mix(gRoom,cc*.62,cur); gRoom+=0.;
   vec3 v=normalize(vFV),nn=normalize(cross(dFdx(vFV),dFdy(vFV))); vec3 rf=reflect(v,nn); gFr=.07+.85*pow(max(0.,1.-abs(dot(v,nn))),3.); float up=smoothstep(-.35,.6,vOP.y*.4+rf.y); vec3 day=c*(.055+.05*gl); day=mix(day,cc*.30,cur); diffuseColor.rgb=day; gRoom=mix(gRoom,vec3(0.),0.); diffuseColor.rgb*=1.-gFr; }`,
    emis:`{ float lit=step(.38,vR)*uNight*isGl; totalEmissiveRadiance+=gRoom*vec3(1.,.70,.42)*lit*(1.15+.7*fract(vR*7.)); if(isGl>.5){ vec3 v=normalize(vFV),nn=normalize(cross(dFdx(vFV),dFdy(vFV))),rf=reflect(v,nn); float ry=(vec4(rf,0.)*viewMatrix).y; vec3 rw=(vec4(rf,0.)*viewMatrix).xyz; float tr=smoothstep(.10,.34,ry+.22*texture2D(uDet,rw.xz*.35+vWP.xz*.013).a); totalEmissiveRadiance+=uSkyCol*gFr*mix(.18,.95,tr); totalEmissiveRadiance+=uSunCol*uSunI*.9*pow(max(dot(rf,uSunV),0.),60.)*4.; } }`});
  M.lit=mat({...vc},{snowTop:1,emis:`{ float g=step(.95,vColor.r)*step(vColor.b,.2); totalEmissiveRadiance+=vec3(1.,.62,.26)*g*uNight*7.; }`});
  M.bulb=mat({...vc},{emis:`totalEmissiveRadiance+=vColor.rgb*(.25+uNight*4.5*(.55+.45*sin(uTime*1.7+vR*40.)));`});
  const leafM=(map,w,o={})=>mat({...vc,map,alphaTest:.40,alphaToCoverage:true,side:T.DoubleSide},{wind:w,leaf:o.leaf??1.3,fade:1,...o});
  M.leaf=leafM(TEX.leaf,.035);M.needle=leafM(TEX.needle,.02,{leaf:.7});M.palm=leafM(TEX.palm,.03,{leaf:.7});M.bush=leafM(TEX.leaf,.03);
  M.bark=mat({...vc},{fpars:'uniform sampler2D uBark;',frag:`diffuseColor.rgb*=.35+texture2D(uBark,vec2(atan(vOP.z,vOP.x)*.8,vOP.y*.35)).rgb;`,wind:.0001,snowTop:1});
  {const o=M.bark.onBeforeCompile;M.bark.onBeforeCompile=s=>{s.uniforms.uBark={value:TEX.bark};o(s);};}
  M.wood=mat({...vc},{snowTop:1,fpars:'uniform sampler2D uWood;',frag:`diffuseColor.rgb*=.35+texture2D(uWood,vOP.xy*vec2(.62,.4)+vR).rgb;`});
  {const o=M.wood.onBeforeCompile;M.wood.onBeforeCompile=s=>{s.uniforms.uWood={value:TEX.wood};o(s);};}
  M.car=mat({...vc},{snowTop:1,vpars:'varying vec3 vRaw;',vert:'vRaw=color.rgb;',fpars:'varying vec3 vRaw;',frag:'float part=step(vRaw.r,.97); float isGlass=part*step(.003,vRaw.b-vRaw.r)*step(vRaw.r,.2); if(part>.5)diffuseColor.rgb=vRaw;',emis:'totalEmissiveRadiance+=vRaw*uNight*part*step(.5,vRaw.r)*step(vRaw.b,.1)*.5;',post:`{ float shin=mix(1.,isGlass*.62+.06,part); vec3 n=normalize(normal),v=normalize(vFV); float fr=pow(1.-abs(dot(n,v)),3.); vec3 r=reflect(v,n); float lum=clamp(dot(reflectedLight.directDiffuse,vec3(.4))*4.,0.,1.); float isP=step(.02,dot(diffuseColor.rgb,vec3(1.))); outgoingLight+=uSkyCol*(.05+.55*fr)*shin; outgoingLight+=uSunCol*uSunI*(pow(max(dot(r,uSunV),0.),70.)*5.+pow(max(dot(r,uSunV),0.),8.)*.22)*(.25+lum)*shin; }`});
  M.flower=mat({...vc},{wind:.06});M.fruit=mat({...vc},{wind:.035,emis:'totalEmissiveRadiance+=diffuseColor.rgb*.06;'});
  M.cloth=mat({...vc,side:T.DoubleSide},{});
  // the ground: every surface in one draw, from a distance-field street map
  M.ground=mat({color:'#fff'},{fpars:`uniform sampler2D uAO;${SNOWG}${SNOWC}float gWet;float gAsp;float gSw;float gAo;${GRASS}`,
    frag:`{ vec2 w=vWP.xz; vec2 mu=(w-uBox.xy)*uBox.w; vec4 m=texture2D(uMask,mu); float e=.0012; 
 vec2 gd=vec2(texture2D(uMask,mu+vec2(e,0.)).r-m.r,texture2D(uMask,mu+vec2(0.,e)).r-m.r); gd=gd/max(length(gd),1e-5);
 vec4 n1=texture2D(uDet,w*.42),n2=texture2D(uDet,w*.037+.3),n3=texture2D(uDet,w*.13);
 float aw=max(fwidth(m.r),.012);
 vec3 gr=grassCol(n1,n2,m.a)*(.42+.95*n1.r); gr*=.93+.14*step(0.,sin(dot(w,vec2(.7,.7))*2.2+m.a*9.));
 float tr0=trl(w).r; vec3 snow=snowCol(w,tr0*.6); gSw=uSnow*smoothstep(.02,.35,min(m.g,m.b)+n1.b*.12); gr=mix(gr*(1.-.14*tr0*(1.-uSnow)),snow,gSw); gAo=texture2D(uAO,mu).r;
 vec3 asp=vec3(.074,.074,.079)*(.62+.75*n1.g)*(.8+.45*n3.a); float crk=smoothstep(.035,.0,abs(n3.b-.5))*smoothstep(.55,.75,n2.a); asp*=1.-.45*crk;
 vec3 con=vec3(.42,.395,.355)*(.72+.42*n1.b)*(.86+.28*n3.a);
 vec3 c=gr; float hard=0.;
 float ks=1.-smoothstep(0.,max(fwidth(m.b),.02),m.b); c=mix(c,asp*1.5,ks);
 float kp=1.-smoothstep(0.,max(fwidth(m.g),.02),m.g); vec3 drv=con*1.04; { vec2 jt=abs(fract(w*.36)-.5); drv*=1.-.0*jt.x; } c=mix(c,drv,kp*(1.-uSnow*.35*smoothstep(.45,.7,n3.a)));
 float sw=smoothstep(1.1-aw,1.1,m.r)*(1.-smoothstep(2.7,2.7+aw,m.r))*step(m.b,40.)*(1.-ks);
 float edge=min(m.r-1.1,2.7-m.r); vec3 swc=con*(.8+.2*smoothstep(0.,.09,edge)); c=mix(c,swc,sw);
 float cb=1.-smoothstep(.15,.15+aw,m.r); c=mix(c,con*1.06,cb);
 float rd=smoothstep(-.012,-.05,vWP.y)*step(-.2,vWP.y); vec3 rc=mix(asp,con*.8,smoothstep(-.42-aw,-.42,m.r)); if(vWP.y>-.115)rc=con*mix(.72,1.05,smoothstep(-.12,0.,vWP.y)); c=mix(c,rc,rd);
 hard=clamp(max(max(ks,kp),max(sw,max(cb,rd))),0.,1.); gSw*=1.-hard; gAsp=max(rd*step(vWP.y,-.115),ks); float pud=smoothstep(.56,.64,n2.a*.55+n3.a*.45)*gAsp; gWet=uWet*hard*(.55+.45*pud)+pud*uWet*.4; c*=1.-.5*uWet*hard; diffuseColor.rgb=c; }`,
    nrm:`{ vec2 w=vWP.xz; if(gSw>.02){ float e=.14; float h0=snN(w),hx=snN(w+vec2(e,0.)),hz=snN(w+vec2(0.,e)); float f0=texture2D(uDet,w*.35).a,fx=texture2D(uDet,w*.35+vec2(.012,0.)).a,fz=texture2D(uDet,w*.35+vec2(0.,.012)).a; vec3 g=vec3((h0-hx)*.135/e*1.5+(f0-fx)*1.1,0.,(h0-hz)*.135/e*1.5+(f0-fz)*1.1); normal=normalize(normal+(viewMatrix*vec4(g*gSw,0.)).xyz); } }`,
    post:`{ vec3 v=normalize(vFV),n=normalize(normal); outgoingLight-=reflectedLight.indirectDiffuse*gAo*.85+reflectedLight.directDiffuse*gAo*.30; if(gSw>.02){ outgoingLight+=diffuseColor.rgb*uSkyCol*.10*gSw; outgoingLight+=directionalLights[0].color*glit(vWP.xz,uTime,v)*gSw*clamp(dot(reflectedLight.directDiffuse,vec3(.33))*3.-.10,0.,1.)*1.2; } float g=texture2D(uDet,vWP.xz*.6).g-.5; vec3 nn=normalize(n+vec3(g,0.,g)*.10*(1.-gWet)); vec3 r=reflect(v,nn); float fr=pow(1.-max(dot(-v,n),0.),4.); float lum=clamp(dot(reflectedLight.directDiffuse,vec3(.33))*9.,0.,1.);
 outgoingLight+=uSkyCol*fr*(gWet*.85+gAsp*.10); outgoingLight+=uSunCol*uSunI*lum*(pow(max(dot(r,uSunV),0.),mix(9.,90.,gWet))*(gAsp*.16+gWet*2.2)); }`});
  {const o=M.ground.onBeforeCompile;M.ground.onBeforeCompile=s=>{o(s);};}
  M.line=mat({color:'#caa23a',polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2},{frag:`if(texture2D(uDet,vWP.xz*.5).g<.34)discard;`});
  M.joint=mat({color:'#1c1712',transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2},{});
  M.pool=new T.MeshBasicMaterial({map:TEX.glow,color:'#ffb45e',transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
  // grass blades around the camera
  M.tuft=mat({color:'#fff',side:T.DoubleSide},{leaf:.75,vpars:`attribute vec4 aOff;uniform sampler2D uDet;uniform float uSnow;${SNOWG}varying float vTone;varying float vH;varying float vHs;uniform vec3 uCen,uCen2;`,
    vert:`{ float rg=aOff.w; vec3 ce=rg<15.?uCen2:uCen; vec2 o=aOff.xy*rg; vec2 w=mod(o-ce.xz+rg*.5,rg)-rg*.5+ce.xz; vec4 m=texture2D(uMask,(w-uBox.xy)*uBox.w); float lawn=(step(2.80,m.r)+step(.24,m.r)*step(m.r,1.02))*step(.07,m.g)*step(.07,m.b); if(uPond.z>0.){vec2 pq=(w-uPond.xy)/(uPond.zw+.3);lawn*=step(1.,dot(pq,pq));}
 float d=length(w-ce.xz)/(rg*.5); float h=fract(aOff.z*7.31); float big=textureLod(uDet,w*.05,1.).a; float sc=lawn*(1.-smoothstep(.62,1.,d))*(.55+.50*h+.35*big)*(1.-uSnow); float a=aOff.z*6.2831; vec3 pp=position; pp.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*pp.xz*(rg<15.?1.:1.5); pp*=sc;
 float bend=position.y*sc; float gust=textureLod(uDet,w*.018-vec2(uTime*.035,uTime*.012),1.).a; pp.x+=((sin(uTime*1.7+w.x*.6+w.y*.4)*.5+.4*sin(uTime*4.1+w.y*2.))*.30+gust*.75)*uWind*bend; vec2 dd=w-uDog.xz; float dl=length(dd); float push=max((1.-smoothstep(.08,.36,dl)),0.); float pr=trl(w).r; pp.xz+=dd/max(dl,.01)*push*bend*.8; pp.y*=1.-max(.72*push,.74*pr); pp.xz+=vec2(cos(a*3.),sin(a*3.))*bend*pr*.7;
 transformed=vec3(w.x,0.,w.y)+pp; vH=position.y*11.; vHs=h; vTone=m.a; }`,
    fpars:`varying float vTone;varying float vH;varying float vHs;${GRASS}`,frag:`{ vec2 w=vWP.xz; vec4 n1=texture2D(uDet,w*.42),n2=texture2D(uDet,w*.037+.3); vec3 c=grassCol(n1,n2,vTone); c=mix(c,c*vec3(1.35,1.12,.62),step(.86,vHs)*.8); diffuseColor.rgb=c*mix(.42,1.75,clamp(vH,0.,1.1))*(.85+.35*vHs); }`});
  U.uCen={value:V(0,0,0)};U.uCen2={value:V(0,0,0)};U.uRange={value:q===Q.high?32:22};
  M.snowP=mat({color:'#fff'},{vpars:`uniform sampler2D uDet;${SNOWG}varying float vDp;uniform vec3 uSnC;uniform float uSnR;float sh(vec2 w){vec2 d=abs(w-uSnC.xz);float f=smoothstep(uSnR,uSnR-1.6,max(d.x,d.y));vec2 t=trl(w);float D=snDepth(w)*f;return D*(1.-.93*t.r)+t.g*(1.-t.r)*.035*f*step(.01,D);}`,
    vert:`{ vec2 w=(modelMatrix*vec4(position,1.)).xz; float h=sh(w); vDp=h; transformed.y=h-.010; }`,
    fpars:`${SNOWG}${SNOWC}varying float vDp;uniform vec3 uSnC;uniform float uSnR;`,frag:`if(vDp<.0105)discard; float tR=trl(vWP.xz).r; diffuseColor.rgb=snowCol(vWP.xz,tR);`,
    nrm:`{ vec2 w=vWP.xz; float e=.05; vec2 q0=trl(w-vec2(e,0.)),q1=trl(w+vec2(e,0.)),q2=trl(w-vec2(0.,e)),q3=trl(w+vec2(0.,e)); vec2 tg=vec2((q1.r-q1.g*.5)-(q0.r-q0.g*.5),(q3.r-q3.g*.5)-(q2.r-q2.g*.5)); float E=.14; float ex=snDepth(w+vec2(E,0.))-snDepth(w-vec2(E,0.)),ez=snDepth(w+vec2(0.,E))-snDepth(w-vec2(0.,E)); float f0=texture2D(uDet,w*.35).a,fx=texture2D(uDet,w*.35+vec2(.012,0.)).a,fz=texture2D(uDet,w*.35+vec2(0.,.012)).a; vec3 g=vec3(tg.x*1.05-ex/(2.*E)*1.5+(f0-fx)*1.1,0.,tg.y*1.05-ez/(2.*E)*1.5+(f0-fz)*1.1); normal=normalize(normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)+(viewMatrix*vec4(g,0.)).xyz); }`,
    post:`{ vec3 v=normalize(vFV); float tr1=trl(vWP.xz).r; outgoingLight-=reflectedLight.indirectDiffuse*tr1*.30; float lm=clamp(dot(reflectedLight.directDiffuse,vec3(.33))*3.-.10,0.,1.); outgoingLight+=diffuseColor.rgb*uSkyCol*.10; outgoingLight+=diffuseColor.rgb*directionalLights[0].color*pow(max(dot(v,uSunV),0.),4.)*.05; outgoingLight+=directionalLights[0].color*glit(vWP.xz,uTime,v)*lm*1.3; }`});
  U.uSnC={value:V(0,0,0)};U.uSnR={value:q===Q.high?6.5:5};
  M.water=mat({color:'#1d3b3c',transparent:true,opacity:.94},{frag:`{ diffuseColor.rgb=mix(vec3(.03,.075,.07),vec3(.7,.8,.92),uSnow*.75); }`,post:`{ vec2 w=vWP.xz; float a=texture2D(uDet,w*.05+uTime*.008).a-texture2D(uDet,w*.05+.13+uTime*.008).a,b=texture2D(uDet,w*.21-uTime*.02).b-.5; vec3 v=normalize(vFV); vec3 n=normalize(normal+vec3(a*.5+b*.16,0.,b*.16)*(1.-uSnow*.9)); float fr=.06+.94*pow(1.-max(dot(-v,n),0.),4.); outgoingLight+=uSkyCol*fr*.9*(1.-uSnow*.5); vec3 r=reflect(v,n); outgoingLight+=uSunCol*uSunI*(pow(max(dot(r,uSunV),0.),160.)*14.+pow(max(dot(r,uSunV),0.),14.)*.4); }`});
}

/* ---------- world building ---------- */
const STUCCO=['#e9dcc3','#dcc7a4','#d9b48f','#e6d2b8','#c9d2c4','#b9c7cf','#efe6d6','#cfa98a','#d8d0c0','#a9b8a8','#e3c6a0','#c4b7a6','#d6a892','#bcc4b0'];
const ROOFC=['#8a7a6c','#6e6660','#9a8672','#5f6368','#7d6a5c','#a08a74'],TILEC=['#c9704a','#b9623e','#d0845a'];
const DOORC=['#8c2f26','#2f5d62','#3c5a86','#6b3f22','#d08a2e','#46603a','#1f2a36','#a34a3a'];
const CARC=['#e8e8e6','#1b1d20','#9da3a8','#7a1c1c','#23405f','#5b6066','#c9c2b2','#2f4a3c','#b5562a','#dfe3e8'];
function clearWorld(){if(!W.group)return;scene.remove(W.group);W.group.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.userData.own){o.geometry.dispose();}if(o.isMesh&&!o.isInstancedMesh&&o.material.map&&!Object.values(TEX).includes(o.material.map)){o.material.map.dispose();o.material.dispose();o.geometry.dispose();}});if(U.uMask.value)U.uMask.value.dispose();W.col.clear();W.fields=[];}
async function buildWorld(id,step){
  if(id==='home')return buildHome(step);
  W.home=0;  clearWorld();W.group=new T.Group();scene.add(W.group);W.id=id;const map=W.map=Object.assign({},MAPS[id==='snow'?'park':id],{snow:id==='snow'});
  W.spots=[];W.sprinklers=[];W.porches=[];W.lampPos=[];W.fenceTops=[];W.yardTrees=[];W.trees=[];W.benches=[];W.birdSpots=[];W.bins=[];W.houses=[];
  const r=rng(hashStr(map.id)+7),ext=map.park?160:map.half*1.5;maskMin=-ext;maskS=ext*2;maskN=ext>280?1280:ext>200?1024:768;
  const n2=maskN*maskN;mR=new Float32Array(n2).fill(12);mP=new Float32Array(n2).fill(12);mS=new Float32Array(n2).fill(12);mT=new Float32Array(n2).fill(.5);
  U.uBox.value.set(maskMin,maskMin,maskS,1/maskS);
  const streets=[];
  for(const rd of map.roads){if(rd.sw)streets.push(rd),splatLine(mR,rd.p,rd.w/2,10);else splatLine(mS,rd.p,rd.w/2);}
  // round bulbs on the cul-de-sac ends
  const BULBS=map.id==='a'?[[66,141.5],[219.4,49.7],[117.6,233.9]]:[];for(const b of BULBS)splatSeg(mR,b,b,8.6,10);
  for(const w of map.walks){if(map.park){splatLine(mP,w.p,w.w/2,6);continue;}
    // sidewalks along a street already belong to the curb profile: keep only the stretches that leave it
    for(let i=0;i<w.p.length-1;i++){const a=w.p[i],c=w.p[i+1],L=hyp(c[0]-a[0],c[1]-a[1]),n=Math.max(1,Math.ceil(L/.7));let last=null;for(let k=0;k<=n;k++){const t=k/n,x=lerp(a[0],c[0],t),z=lerp(a[1],c[1],t),ok=dRoad(x,z)>3.4;if(ok&&last)splatSeg(mP,last,[x,z],w.w/2,3);last=ok?[x,z]:null;}}}
  await step(.12,'Reading the street map');
  // fields
  const F={},fld=(k,g,m,o)=>{F[k]=new Field(g,m,o);W.fields.push(F[k]);};
  fld('wall',G.box,M.stucco);fld('wallS',G.box,M.siding);fld('prismS',G.prism,M.siding);fld('brick',G.box,M.brick,{far:.7});fld('trim',G.box,M.trim,{nearOnly:false});fld('gable',G.gable,M.roof);fld('hip',G.hip,M.roof);fld('gableT',G.gable,M.roofT);fld('hipT',G.hip,M.roofT);fld('prism',G.prism,M.stucco);
  fld('window',G.window,M.window,{cast:false});fld('door',G.door,M.trim,{cast:false,far:.6});fld('garage',G.garage,M.trim,{cast:false,far:.8});fld('porch',G.porchlamp,M.lit,{cast:false,far:.6});
  fld('trunk',G.trunk,M.bark,{farGeo:G.trunkF});fld('can',G.can,M.leaf,{farGeo:G.canF});fld('ptrunk',G.ptrunk,M.bark);fld('palm',G.palm,M.palm);fld('cyp',G.cyp,M.needle,{farGeo:G.cypF});
  fld('bush',G.bush,M.bush,{farGeo:G.bushF,far:.7});fld('fruit',G.fruit,M.fruit,{cast:false,nearOnly:true});fld('flower',G.flower,M.flower,{cast:false,nearOnly:true});
  fld('hydrant',G.hydrant,M.trim,{far:.5});fld('mailbox',G.mailbox,M.trim,{far:.5});fld('bin',G.bin,M.trim,{far:.5});fld('lamp',G.lamp,M.lit);fld('parklamp',G.parklamp,M.lit);
  fld('fence',G.fence,M.wood,{farGeo:G.fenceF});fld('picket',G.picket,M.trim,{farGeo:G.picketF,far:.7});
  fld('sedan',G.sedan,M.car,{far:.8});fld('suv',G.suv,M.car,{far:.8});fld('truck',G.truck,M.car,{far:.8});
  fld('bench',G.bench,M.trim);fld('torii',G.torii,M.trim);fld('lantern',G.lantern,M.lit);fld('rock',G.rock,M.wall);fld('bulb',G.bulb,M.bulb,{cast:false,far:.45});fld('joint',G.joint,M.joint,{cast:false,color:false,far:.42});fld('pool',G.pool,M.pool,{cast:false,receive:false,far:.7});
  const near=(x,z,f)=>f(x,z);
  /* nearest named street point */
  const nearRoad=(x,z,skip)=>{let b=null,bd=1e9;for(const rd of streets)for(let i=0;i<rd.p.length-1;i++){const a=rd.p[i],c=rd.p[i+1],dx=c[0]-a[0],dy=c[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dy)/(dx*dx+dy*dy||1)),px=a[0]+dx*t,pz=a[1]+dy*t,d=hyp(x-px,z-pz)-rd.w/2;if(d<bd){bd=d;b={x:px,z:pz,d,rd};}}return b;};
  const blds=map.bldgs.slice();
  // fill blank stretches of mapped streets so the blocks feel lived in
  if(!map.park)for(const rd of streets){let acc=6;for(let i=0;i<rd.p.length-1;i++){const a=rd.p[i],c=rd.p[i+1],L=hyp(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;for(;acc<L;acc+=17)for(const s of[-1,1]){const o=rd.w/2+2.7+6.2+5.5,x=a[0]+ux*acc-uz*o*s,z=a[1]+uz*acc+ux*o*s;if(Math.abs(x)>ext-14||Math.abs(z)>ext-14)continue;if(dRoad(x,z)<9.5||dServ(x,z)<8.5||dPath(x,z)<7)continue;if(blds.some(b=>hyp(b[0]-x,b[1]-z)<6.8+Math.max(b[2],b[3])/2))continue;blds.push([x,z,12.5+r()*2.5,10+r()*1.5,Math.atan2(uz,ux),4.6+r(),'house']);}acc-=L;}}
  const H=new T.Matrix4(),put=(f,m,c)=>f.add(_m.copy(H).multiply(m),c);
  const xmas=(new Date().getMonth()===11);const XC=['#ff2a1a','#20d040','#2a6aff','#ffb020','#ff50c0'].map(col);
  const frontTrees=[];
  for(const b of blds){const[bx,bz,bw,bd,rot,bh,type]=b,area=bw*bd;const nr=nearRoad(bx,bz);if(!nr)continue;
    // choose the footprint side that faces the street
    let best=null;for(let k=0;k<4;k++){const a=rot+k*PI/2,fx=Math.cos(a),fz=Math.sin(a),dt=((nr.x-bx)*fx+(nr.z-bz)*fz)/(hyp(nr.x-bx,nr.z-bz)||1);if(!best||dt>best.dt)best={dt,fx,fz,k};}
    const D=(best.k%2===0)?bw:bd,Wd=(best.k%2===0)?bd:bw,ry=Math.atan2(best.fx,best.fz),c=Math.cos(ry),s=Math.sin(ry),L=(lx,lz)=>[bx+lx*c+lz*s,bz-lx*s+lz*c];
    H.copy(MX(bx,0,bz,ry));colB(bx,bz,ry,Wd/2,D/2);
    const hr=rng((bx*131+bz*977)|0);
    const shed=type==='other'&&area<75,big=type==='shop'||(type==='other'&&area>240)||type==='apts';
    if(shed){const wc=col(pick(hr,STUCCO));put(F.wall,MX(0,0,0,0,Wd,2.3,D),wc);const ridgeX=Wd>=D,sp=Math.min(Wd,D);put(F.gable,ridgeX?MX(0,2.3,0,0,Wd+.5,sp*.24,D+.5):MX(0,2.3,0,PI/2,D+.5,sp*.24,Wd+.5),col(pick(hr,ROOFC)));put(F.prism,ridgeX?MX(0,2.3,0,0,Wd,sp*.22,D):MX(0,2.3,0,PI/2,D,sp*.22,Wd),wc);if(Wd>3.4)put(F.garage,MX(0,.02,D/2+.02,0,Math.min(2.9,Wd-.8),2.05,1));continue;}
    if(big){const st=type==='apts'?2:1,wh=st*3+.4,wc=col(pick(hr,STUCCO));put(F.wall,MX(0,0,0,0,Wd,wh,D),wc);put(F.trim,MX(0,wh-.05,0,0,Wd+.3,.35,D+.3),col('#d8cfbf'));put(F.trim,MX(0,0,0,0,Wd+.12,.4,D+.12),col('#8f877a'));
      for(let f=0;f<st;f++)for(const[side,len,off]of[[0,Wd,D/2],[PI,Wd,D/2],[PI/2,D,Wd/2],[-PI/2,D,Wd/2]]){const n=Math.floor(len/4.2);for(let i=0;i<n;i++){const u=(i-(n-1)/2)*4.2;const sm=Math.sin(side),cm=Math.cos(side);put(F.window,MX(u*cm+off*sm,1.6+f*3,-u*sm+off*cm,side,2,1.35,1),WHITE);}}
      if(type==='apts'){put(F.hip,MX(0,wh,0,Wd>=D?0:PI/2,Math.max(Wd,D)+1,Math.min(Wd,D)*.22,Math.min(Wd,D)+1),col(pick(hr,ROOFC)));}
      continue;}
    /* a proper little house */
    const tile=hr()<.24,wc=col(pick(hr,STUCCO)).multiplyScalar(.92+hr()*.12),tr=col(hr()<.75?'#f4efe4':'#e2d6c0'),rc=col(pick(hr,tile?TILEC:ROOFC)),acc=col(pick(hr,DOORC));
    const sty=Math.abs((bx*7.3+bz*3.1)|0)%5,FW=sty<2?F.wallS:F.wall,FP=sty<2?F.prismS:F.prism;
    const two=bh>6.6&&hr()<.6,wh=two?5.3:2.75,ov=1.1,hip=hr()<.5,ridgeX=Wd>=D*.92,LA=ridgeX?Wd:D,SA=ridgeX?D:Wd,rise=SA*.5*(tile?.4:.46),rF=tile?(hip?F.hipT:F.gableT):(hip?F.hip:F.gable),rG=tile?F.gableT:F.gable;
    put(FW,MX(0,0,0,0,Wd,wh,D),wc);put(F.wall,MX(0,-.02,0,0,Wd+.1,.32,D+.1),col('#9a9184'));
    put(rF,MX(0,wh+.02,0,ridgeX?0:PI/2,LA+ov,rise,SA+ov),rc);if(!hip)put(FP,MX(0,wh,0,ridgeX?0:PI/2,LA,rise*(SA/(SA+ov))*.98+.12,SA),wc);
    const side=hr()<.5?-1:1,hasG=hr()<.72&&Wd>9,ww=clamp(Wd*.42,3.4,5.6),pr=1.0+hr()*1.4,wx=side*(Wd/2-ww/2);
    // front wing with its own gable
    put(FW,MX(wx,0,D/2+pr/2-.1,0,ww,wh>3?2.75:wh,pr+.2),wc);const wr=ww*.5*(tile?.4:.46);put(rG,MX(wx,2.77,D/2-SA*.15+pr/2,PI/2,pr+SA*.3+.7,wr*(ww+.9)/ww,ww+.9),rc);put(F.prism,MX(wx,2.75,D/2+pr/2-.1,PI/2,pr+.2,wr+.05,ww),hr()<.35?tr:wc);
    for(const e of[-1,1]){put(F.trim,MX(e*(Wd/2+.02),.05,D/2-.10,0,.07,wh-.12,.07),tr);put(F.trim,MX(e*(Wd/2+.02),0,-D/2+.08,0,.10,wh-.05,.10),tr);put(F.trim,MX(wx+e*(ww/2),0,D/2+pr-.02,0,.11,2.72,.11),tr);}
    colB(...L(wx,D/2+pr/2),ry,ww/2,pr/2+.05);
    const fz=D/2+pr;
    if(hasG){const gw=ww-.9;put(F.garage,MX(wx,.02,fz+.02,0,gw,2.12,1),tr);
      let len=0;for(;len<30;len+=.5){const p=L(wx,fz+len);if(dRoad(...p)<.05)break;}
      if(len<26){const p=L(wx,fz+len/2);splatRect(mP,p[0],p[1],ry,Math.min(gw,4.6)/2+.15,len/2+.3);b.drv=[wx,fz,len,ww];if(hr()<.62&&len>7.5){const cp=L(wx+(hr()-.5)*.4,fz+2.9+hr()*.6),k=pick(hr,['sedan','suv','truck','sedan','suv']);const ca=ry+(hr()<.5?PI/2:-PI/2);F[k].add(MX(cp[0],0,cp[1],ca),col(pick(hr,CARC)));colB(cp[0],cp[1],ca,2.35,.95);}}
    }else{if(sty!==0)put(F.brick,MX(wx,0,fz+.03,0,ww+.05,.80,.12),col(sty&1?'#a35a42':'#8f7f70'));put(F.window,MX(wx,1.5,fz+.02,0,Math.min(2.4,ww-1.2),1.3,1),tr);}
    const ox=-side*(Wd/2-(Wd-ww)/2),open=Wd-ww,dx=side*(Wd/2-ww-1.05);
    put(F.door,MX(dx,.16,D/2+.02,0,.95,1,1),acc);put(F.trim,MX(dx,0,D/2+.75,0,2.1,.16,1.6),col('#a89f90'));
    put(F.porch,MX(dx-side*.82,1.95,D/2+.1),WHITE);W.porches.push(L(dx,D/2+1.2));
    const lp=L(dx,D/2+1.4);F.pool.add(MX(lp[0],.03,lp[1],0,5,1,5),col('#ffb060').multiplyScalar(.5));
    if(hr()<.6){for(const px of[dx-1.1,dx+1.1])put(F.trim,MX(px,.1,D/2+1.45,0,.13,2.55,.13),tr);put(rG,MX(dx,2.62,D/2+.75,PI/2,1.9,.55,2.9),rc);put(F.prism,MX(dx,2.6,D/2+.8,PI/2,1.5,.5,2.6),tr);}
    // path from the door to the sidewalk
    {let len=0;for(;len<26;len+=.5){const p=L(dx,D/2+1.5+len);if(dRoad(...p)<2.4)break;}if(len<24){const p=L(dx,D/2+1.5+len/2);splatRect(mP,p[0],p[1],ry,.58,len/2+.4);b.pth=[dx,len];}}
    const nx=ox-side*.35,nw=clamp(open-3.1,1.2,2.6);if(open>3.4){if(sty===1||sty===3)put(F.brick,MX(nx,0,D/2+.03,0,Math.min(open-2.4,nw+1.5),.82,.14),col('#a35a42'));put(F.window,MX(nx,1.5,D/2+.02,0,nw,1.3,1),tr);if(hr()<.5)for(const e of[-1,1])put(F.trim,MX(nx+e*(nw/2+.32),.82,D/2+.03,0,.34,1.38,.06),acc);
      const nb=2+(hr()*2|0);for(let i=0;i<nb;i++){const sc=.42+hr()*.25;put(F.bush,MX(nx+(i-(nb-1)/2)*.95,.3,D/2+.75,hr()*6,sc,sc*.95,sc),col('#fff').setHSL(.24+hr()*.08,.42,.30+hr()*.1));if(hr()<.45)put(F.flower,MX(nx+(i-(nb-1)/2)*.95,0,D/2+1.35,hr()*6,.7),col(pick(hr,['#ff6fae','#ffd23f','#ffffff','#ff8a3c','#b48cff'])));}}
    for(const e of[-1,1])for(const wz of[-D*.24,D*.22])if(hr()<.8)put(F.window,MX(e*(Wd/2+.02),1.55,wz,e*PI/2,1.25,1.05,1),tr);
    if(two)for(let i=-1;i<=1;i++)put(F.window,MX(i*Wd*.29,4.1,D/2+.02,0,1.4,1.2,1),tr);
    put(F.window,MX(-Wd*.2,1.55,-D/2-.02,PI,1.8,1.1,1),tr);
    if(hr()<.42)put(F.brick,MX((hr()-.5)*Wd*.5,wh+rise*.35,-SA*.12,0,.75,rise*.9+.5,.6),col('#9c5b43'));
    if(xmas&&hr()<.42){const n=Math.floor((Wd+ov)/.34),multi=hr()<.6,wcx=col('#ffca70');for(let i=0;i<=n;i++){const x=-(Wd+ov)/2+i*.34;if((x>wx-ww/2-.4&&x<wx+ww/2+.4))continue;put(F.bulb,MX(x,wh-.08+Math.sin(i*1.05)*.03,(ridgeX||hip)?(D+ov)/2+.03:D/2+.06),multi?XC[i%5]:wcx);}
      const m=10;for(let i=0;i<=m*2;i++){const t=i/m-1;put(F.bulb,MX(wx+t*(ww+.9)/2,2.74+(1-Math.abs(t))*wr*(ww+.9)/ww,fz+.4),multi?XC[i%5]:wcx);}}
    if(hr()<.55){const p=L(wx+side*(ww/2+.5),fz-1);F.bin.add(MX(p[0],0,p[1],ry),col(pick(hr,['#2c5a36','#26456e','#4a4a4a'])));W.bins.push({x:p[0],z:p[1]});colC(p[0],p[1],.35);}
    W.houses.push({x:bx,z:bz,ry,W:Wd,D,fz,side,front:L(0,fz),door:L(dx,D/2+1.6),dface:ry});
    const tl=hr();splatTone(bx+best.fx*6,bz+best.fz*6,11,tl);
    // front yard tree
    if(hr()<.75){const p=L(ox+(hr()-.5)*2,D/2+3.2+hr()*2);frontTrees.push([p[0],p[1],hr()]);}
    if(hr()<.3){const p=L(ox,D/2+4.2);W.sprinklers.push({x:p[0],z:p[1]});}
    // side fences between neighbours
    if(hr()<.85){const fcol=col('#fff').setHSL(.075+hr()*.02,.32,.42+hr()*.16),gap=clamp(2.2+hr()*2,2,4.5);for(const e of[-1,1]){const n=Math.round(gap/1.8);for(let i=0;i<n;i++){const p=L(e*(Wd/2+.9+i*1.8),D/2-1.6);if(dRoad(...p)<3.2||dPath(...p)<.5||dServ(...p)<.6)break;if(blds.some(o=>o!==b&&Math.abs(o[0]-p[0])<o[2]/2+.9&&Math.abs(o[1]-p[1])<o[3]/2+.9))break;F.fence.add(MX(p[0],0,p[1],ry),fcol);colB(p[0],p[1],ry,.92,.08);W.fenceTops.push({x:p[0],z:p[1],ry});}}}
    b.H={ry,L,D,Wd,hr,ox,side};
  }
  await step(.4,'Building houses');
  function splatTone(x,z,rad,v){const h=maskS/maskN;for(let j=Math.max(0,((z-rad-maskMin)/h)|0);j<Math.min(maskN,((z+rad-maskMin)/h)|0);j++)for(let i=Math.max(0,((x-rad-maskMin)/h)|0);i<Math.min(maskN,((x+rad-maskMin)/h)|0);i++)mT[j*maskN+i]=v;}
  const lawnOK=(x,z,m=.6)=>dRoad(x,z)>2.8+m&&dPath(x,z)>m&&dServ(x,z)>m&&!blocked(x,z,m);
  /* trees */
  const LEAFC=[[.25,.42,.27],[.22,.40,.30],[.29,.42,.25],[.20,.45,.33],[.10,.62,.42],[.055,.65,.42]];
  const tree=(x,z,kind,sz,h2)=>{const rr=rng((x*97+z*331)|0),t={x,z,kind,r:.2};
    if(kind==='palm'){const h=8+sz*6;F.ptrunk.add(MX(x,0,z,rr()*6,.2,h,.2,(rr()-.5)*.05,(rr()-.5)*.05),col('#a08c74'));F.palm.add(MX(x,h,z,rr()*6,1.75,1.75,1.75),col('#fff').setHSL(.25,.4,.42));t.h=h;t.r=.26;}
    else if(kind==='cyp'){const h=4.5+sz*3.5;F.trunk.add(MX(x,0,z,0,.13,h*.3,.13),col('#6a5846'));F.cyp.add(MX(x,h*.55,z,rr()*6,h*.42,h*.5,h*.42),col('#fff').setHSL(.29,.36,.36));t.h=h;}
    else{const orange=kind==='orange',jac=kind==='jac',h=orange?1.5:2.3+sz*1.5,cr=orange?1.45:1.9+sz*1.3,tr=orange?.11:.16+sz*.12;F.trunk.add(MX(x,-.02,z,rr()*6,tr,h+.25,tr,(rr()-.5)*.1,(rr()-.5)*.1),col(jac?'#8b8076':'#7c6550'));
      const lc=jac?col('#fff').setHSL(.735+rr()*.02,.42,.52):orange?col('#fff').setHSL(.31,.52,.25):(()=>{const a=map.park&&rr()<.3?LEAFC[4+(rr()*2|0)]:LEAFC[rr()*4|0];return col('#fff').setHSL(a[0]+(rr()-.5)*.03,a[1],a[2]);})();
      F.can.add(MX(x,h+cr*.62,z,rr()*6,cr,cr*.86,cr),lc);if(!orange){const a=rr()*6,n=sz>.4?3:2;for(let k=0;k<n;k++){const b=a+k*TAU/n+rr()*.6;F.can.add(MX(x+Math.cos(b)*cr*.62,h+cr*(.22+rr()*.3),z+Math.sin(b)*cr*.62,rr()*6,cr*(.5+rr()*.16)),lc);}}
      if(orange)F.fruit.add(MX(x,h+cr*.6,z,rr()*6,cr),col('#ff7a12'));t.h=h+cr;t.r=tr*1.2;t.ch=h;}
    colC(x,z,t.r+.05);W.trees.push(t);};
  for(const[x,z,k]of frontTrees)if(lawnOK(x,z,.7)&&!W.trees.some(t=>hyp(t.x-x,t.z-z)<4))tree(x,z,k<.24?'orange':k<.36?'palm':k<.46?'cyp':k<.58?'jac':'oak',(k*7)%1);
  /* street furniture along every curb */
  const curb=[];
  for(const rd of streets){for(const s of[-1,1]){let acc=2;for(let i=0;i<rd.p.length-1;i++){const a=rd.p[i],c=rd.p[i+1],Ln=hyp(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/Ln,uz=(c[1]-a[1])/Ln;for(;acc<Ln;acc+=3){const px=a[0]+ux*acc,pz=a[1]+uz*acc,nx=-uz*s,nz=ux*s,o=rd.w/2+.62,x=px+nx*o,z=pz+nz*o;if(Math.abs(dRoad(x,z)-.62)>.16)continue;curb.push({x,z,nx,nz,ux,uz,rd,i:curb.length});}acc-=Ln;}}}
  let lastL=-99,lastT=-99,lastC=-99,lastH=-99,lastM=-99,lampS=0;const used=[];const freeAt=(x,z,d)=>!used.some(u=>hyp(u[0]-x,u[1]-z)<d);
  for(const c of curb){const{x,z,nx,nz}=c,drv=dPath(x,z)<.7||dServ(x,z)<1.2,yaw=Math.atan2(nx,nz);
    if(c.i-lastH>=12&&!drv&&freeAt(x,z,2)){lastH=c.i;F.hydrant.add(MX(x,0,z,yaw+PI,1),col('#ffc21a'));colC(x,z,.17);used.push([x,z]);W.spots.push({x,z,kind:'hydrant'});}
    else if(c.i-lastL>=12&&!drv&&freeAt(x,z,2)&&!W.lampPos.some(p=>hyp(p.x-x,p.z-z)<24)){lastL=c.i;F.lamp.add(MX(x,0,z,Math.atan2(nz,-nx)),WHITE);colC(x,z,.12);used.push([x,z]);const lx=x-nx*1.95,lz=z-nz*1.95;W.lampPos.push({x:lx,z:lz});F.pool.add(MX(lx,-.085,lz,0,15,1,15),col('#ffb45e'));W.spots.push({x,z,kind:'lamp'});}
    else if(c.i-lastT>=(c.rd.w>12?3:4)&&!drv&&freeAt(x,z,4.5)&&r()<.75){lastT=c.i;tree(x,z,c.rd.w>12&&r()<.35?'palm':r()<.16?'jac':'oak',r()*.8);used.push([x,z]);}
    else if(c.i-lastM>=5&&!drv&&dPath(x,z)<2.6&&freeAt(x,z,1.6)&&!map.park){lastM=c.i;F.mailbox.add(MX(x,0,z,yaw+PI),col(pick(r,['#3b4148','#e9e6dc','#2f5d62','#7a2f28','#20304a'])));colC(x,z,.14);used.push([x,z]);W.spots.push({x,z,kind:'mailbox'});}
    // parked cars
    if(c.i-lastC>=3&&c.rd.w<=14&&!drv&&r()<(map.park?.3:.3)){const px=x-nx*1.72,pz=z-nz*1.72,ex=2.9;if(dRoad(px,pz)<-.95&&dPath(x+c.ux*ex,z+c.uz*ex)>.5&&dPath(x-c.ux*ex,z-c.uz*ex)>.5&&Math.abs(dRoad(x+c.ux*4,z+c.uz*4)-.62)<.2&&Math.abs(dRoad(x-c.ux*4,z-c.uz*4)-.62)<.2&&hyp(px-map.start[0],pz-map.start[1])>7){lastC=c.i;const ca=Math.atan2(-c.uz,c.ux)+(c.i&1?0:PI);F[pick(r,['sedan','suv','truck','sedan'])].add(MX(px,-.12,pz,ca),col(pick(r,CARC)));colB(px,pz,ca,2.35,.95);W.cars=(W.cars||0)+1;}}
  }
  /* sidewalk joints: follow the middle of every sidewalk, so they turn with the curves */
  {const hit=new Map(),key=(x,z)=>Math.floor(x/1.2)*8192+Math.floor(z/1.2),grad=(x,z)=>{const gx=dRoad(x+.6,z)-dRoad(x-.6,z),gz=dRoad(x,z+.6)-dRoad(x,z-.6),l=hyp(gx,gz);return l<.5?null:[gx/l,gz/l];},snap=(x,z)=>{for(let i=0;i<4;i++){const g=grad(x,z);if(!g)return null;const d=1.9-dRoad(x,z);x+=g[0]*d;z+=g[1]*d;}return Math.abs(dRoad(x,z)-1.9)<.12?[x,z]:null;},busy=(x,z)=>{for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=hit.get(key(x+i*1.2,z+j*1.2));if(a&&a.some(p=>hyp(p[0]-x,p[1]-z)<1.15))return true;}return false;};
    const lay=(x,z)=>{const g=grad(x,z);if(!g)return;const k=key(x,z);(hit.get(k)||hit.set(k,[]).get(k)).push([x,z]);if(dServ(x,z)>.1)F.joint.add(MX(x,.004,z,Math.atan2(g[0],g[1])));};
    for(const c of curb)for(const dir of[1,-1]){let p=snap(c.x+c.nx*1.28,c.z+c.nz*1.28);if(!p||(dir>0&&busy(p[0],p[1])))continue;if(dir>0)lay(p[0],p[1]);for(let i=0;i<900;i++){const g=grad(p[0],p[1]);if(!g)break;const n=snap(p[0]-g[1]*1.5*dir,p[1]+g[0]*1.5*dir);if(!n||Math.abs(n[0])>ext-3||Math.abs(n[1])>ext-3||hyp(n[0]-p[0],n[1]-p[1])<1.2||busy(n[0],n[1]))break;lay(n[0],n[1]);p=n;}}}
  /* yards: picket fences, extra bushes */
  for(const b of blds)if(b.H){const{L,D,Wd,hr,ox}=b.H;
    if(hr()<.2){const pc=col(hr()<.7?'#f6f2ea':'#c9b08a');for(let x=-Wd/2-1;x<Wd/2+1;x+=1.8){let len=0,ok=false;for(;len<16;len+=.4){const p=L(x,D/2+2.6+len);if(dRoad(...p)<3.05){ok=true;break;}}if(!ok)continue;const p=L(x,D/2+2.4+len);if(dPath(...p)<1.05||dServ(...p)<1)continue;F.picket.add(MX(p[0],0,p[1],b.H.ry),pc);colB(p[0],p[1],b.H.ry,.92,.07);}}
    for(let i=0;i<4;i++){const p=L((hr()-.5)*(Wd+3),D/2+1.5+hr()*6);if(lawnOK(p[0],p[1],.5)){const sc=.35+hr()*.3;F.bush.add(MX(p[0],sc*.55,p[1],hr()*6,sc),col('#fff').setHSL(hr()<.25?.93:.24+hr()*.09,.4,.3+hr()*.1));W.spots.push({x:p[0],z:p[1],kind:'bush'});if(hr()<.5)F.flower.add(MX(p[0]+.5,0,p[1]+.4,hr()*6,.8),col(pick(hr,['#ff6fae','#ffd23f','#ffffff','#ff8a3c'])));}}
  }
  /* street name signs */
  if(!map.park){const seen=[];for(const A of streets)for(const pa of[A.p[0],A.p[A.p.length-1]])for(const B of streets)if(B.n!==A.n&&seen.length<8)for(const pb of B.p)if(hyp(pa[0]-pb[0],pa[1]-pb[1])<2&&!seen.some(q=>hyp(q[0]-pa[0],q[1]-pa[1])<20)){
      let sp=null;for(let a=0;a<24&&!sp;a++)for(let d=5;d<14;d+=.5){const x=pa[0]+Math.cos(a/24*TAU+.6)*d,z=pa[1]+Math.sin(a/24*TAU+.6)*d;if(Math.abs(dRoad(x,z)-.6)<.25&&dPath(x,z)>.4){sp=[x,z];break;}}
      if(!sp)continue;seen.push(pa);const g=new T.Group();const pole=new T.Mesh(cyl(.035,.035,3,8,{y:1.5,c:'#8b9092'}),M.trim);pole.castShadow=true;g.add(pole);
      [A,B].forEach((rd,i)=>{const t=canvasTex(512,96,(c,w,h)=>{c.fillStyle='#e9efe9';c.fillRect(0,0,w,h);c.fillStyle='#17603f';c.fillRect(6,6,w-12,h-12);c.fillStyle='#fff';c.font='700 56px "Arial Narrow",Roboto,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';const n=rd.n.replace('Avenue','Ave').replace('Street','St').replace('Drive','Dr').replace('Court','Ct').replace('Place','Pl');c.fillText(n,w/2,h/2+4,w-40);});
        const near2=nearSeg(rd.p,sp),m=new T.Mesh(new T.BoxGeometry(1.15,.215,.02),mat({map:t}));m.position.y=2.95-i*.25;m.rotation.y=Math.atan2(-near2[1],near2[0]);g.add(m);});
      g.position.set(sp[0],0,sp[1]);W.group.add(g);colC(sp[0],sp[1],.1);}}
  function nearSeg(p,s){let b=[1,0],bd=1e9;for(let i=0;i<p.length-1;i++){const dx=p[i+1][0]-p[i][0],dz=p[i+1][1]-p[i][1],t=clamp(((s[0]-p[i][0])*dx+(s[1]-p[i][1])*dz)/(dx*dx+dz*dz||1)),d=hyp(p[i][0]+dx*t-s[0],p[i][1]+dz*t-s[1]),l=hyp(dx,dz);if(d<bd){bd=d;b=[dx/l,dz/l];}}return b;}
  /* the park */
  if(map.park){const pd=map.pond,inPond=(x,z,m=0)=>((x-pd.x)/(pd.rx+m))**2+((z-pd.z)/(pd.ry+m))**2<1;
    const g=new T.CircleGeometry(1,72);g.rotateX(-PI/2);const w=new T.Mesh(g,M.water);w.scale.set(pd.rx,1,pd.ry);w.position.set(pd.x,.035,pd.z);w.receiveShadow=true;w.userData.own=1;W.group.add(w);
    if(!map.snow){for(let a=0;a<TAU;a+=PI/9)colC(pd.x+Math.cos(a)*(pd.rx-3),pd.z+Math.sin(a)*(pd.ry-3),3);colB(pd.x,pd.z,0,pd.rx-5,pd.ry-5);}
    for(let i=0;i<64;i++){const a=i/64*TAU+r()*.06;if(r()<.88)F.rock.add(MX(pd.x+Math.cos(a)*(pd.rx+.1),.02,pd.z+Math.sin(a)*(pd.ry+.1),r()*6,.35+r()*.4),col('#8f8a80').multiplyScalar(.8+r()*.4));}
    F.torii.add(MX(map.torii[0],0,map.torii[1],0,1),col('#d8401f'));colC(map.torii[0]-1.6,map.torii[1],.25);colC(map.torii[0]+1.6,map.torii[1],.25);PLACES.park.goal=PLACES.snow.goal=map.torii;
    for(const[dx,dz]of[[-2.6,3],[2.6,3],[-2.6,7],[2.6,7]]){const x=map.torii[0]+dx,z=map.torii[1]+dz;if(inPond(x,z,1))continue;F.lantern.add(MX(x,0,z),col('#a5a196'));colC(x,z,.3);W.lampPos.push({x,z});F.pool.add(MX(x,.03,z,0,5,1,5),col('#ffb45e').multiplyScalar(.6));}
    for(const wk of map.walks){let acc=6,k=0;for(let i=0;i<wk.p.length-1;i++){const a=wk.p[i],c=wk.p[i+1],Ln=hyp(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/Ln,uz=(c[1]-a[1])/Ln;for(;acc<Ln;acc+=9){k++;const s=k&1?1:-1,o=wk.w/2+.9,x=a[0]+ux*acc-uz*o*s,z=a[1]+uz*acc+ux*o*s;if(dPath(x,z)<.5||dRoad(x,z)<3||inPond(x,z,.8))continue;
        if(k%3===0){F.parklamp.add(MX(x,0,z),WHITE);colC(x,z,.1);W.lampPos.push({x,z});F.pool.add(MX(x,.03,z,0,11,1,11),col('#ffb45e').multiplyScalar(.75));W.spots.push({x,z,kind:'lamp'});}
        else if(k%3===1){const yw=Math.atan2(uz*s,-ux*s);F.bench.add(MX(x,0,z,yw),col('#9a6a42'));colB(x,z,yw,.8,.25);W.benches.push({x,z});W.spots.push({x,z,kind:'bench'});}
        else if(r()<.4){F.hydrant.add(MX(x,0,z,r()*6),col('#d43a2a'));colC(x,z,.17);W.spots.push({x,z,kind:'hydrant'});}}acc-=Ln;}}
    for(let i=0;i<900&&W.trees.length<215;i++){const x=(r()-.5)*230,z=(r()-.5)*230-6,cd=hyp(x/72,(z-10)/58);if(!lawnOK(x,z,1.1)||inPond(x,z,1.6))continue;if(cd<.95&&r()<.72)continue;if(cd<.95&&hyp(x-40,z+2)<17)continue;if(W.trees.some(t=>hyp(t.x-x,t.z-z)<(cd>1.1?4:6.5)))continue;tree(x,z,r()<.2?'cyp':r()<.12?'jac':'oak',r());}
    for(let i=0;i<260;i++){const x=(r()-.5)*170,z=(r()-.5)*140+8;if(!lawnOK(x,z,.7)||inPond(x,z,1))continue;if(i<110){const s=.35+r()*.45;F.bush.add(MX(x,s*.55,z,r()*6,s),col('#fff').setHSL(r()<.2?.95:.24+r()*.09,.42,.3+r()*.1));if(i<45)W.spots.push({x,z,kind:'bush'});}else if(!map.snow)F.flower.add(MX(x,0,z,r()*6,1),col(pick(r,['#ff6fae','#ffd23f','#ffffff','#b48cff'])));}
    for(let i=0;i<6;i++)W.sprinklers.push({x:18+r()*40,z:-16+r()*34});W.pond=pd;
  }else W.pond=null;
  for(const t of W.trees)if(t.kind!=='palm')W.spots.push({x:t.x,z:t.z,kind:'tree'});
  await step(.55,'Planting trees');
  // mask texture
  {const d=new Uint16Array(n2*4),hf=T.DataUtils.toHalfFloat;for(let i=0;i<n2;i++){d[i*4]=hf(mR[i]);d[i*4+1]=hf(mP[i]);d[i*4+2]=hf(mS[i]);d[i*4+3]=hf(mT[i]);}
    const t=new T.DataTexture(d,maskN,maskN,T.RGBAFormat,T.HalfFloatType);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;U.uMask.value=t;}
  // soft contact shade where houses, cars, trees and bushes meet the ground
  {const ao=new Float32Array(n2),h=maskS/maskN,spl=(x,z,rad,f)=>{for(let j=Math.max(0,((z-rad-maskMin)/h)|0);j<Math.min(maskN,((z+rad-maskMin)/h)|0);j++)for(let i=Math.max(0,((x-rad-maskMin)/h)|0);i<Math.min(maskN,((x+rad-maskMin)/h)|0);i++){const v=f(maskMin+(i+.5)*h,maskMin+(j+.5)*h),k=j*maskN+i;if(v>ao[k])ao[k]=v;}},seen=new Set();
    for(const a of W.col.values())for(const o of a){if(seen.has(o))continue;seen.add(o);if(o.r){if(o.r<2)spl(o.x,o.z,1.3,(x,z)=>.55*Math.exp(-Math.max(0,hyp(x-o.x,z-o.z)-o.r)/.42));}else{const car=o.hw===2.35,big=o.hd>1.2,R0=hyp(o.hw,o.hd)+3;spl(o.x,o.z,R0,(x,z)=>{const dx=x-o.x,dz=z-o.z,lx=Math.abs(dx*o.c-dz*o.s)-o.hw,lz=Math.abs(dx*o.s+dz*o.c)-o.hd,d=hyp(Math.max(lx,0),Math.max(lz,0));return car?.88*Math.exp(-d/.32):big?.62*Math.exp(-d/.95):.34*Math.exp(-d/.3);});}}
    for(const c of F.bush.cells.values())for(let i=0;i<c.m.length;i+=16){const x=c.m[i+12],z=c.m[i+14],r2=hyp(c.m[i],c.m[i+2]);spl(x,z,r2+1,(a,b)=>.6*Math.exp(-Math.max(0,hyp(a-x,b-z)-r2*.8)/.35));}
    const d=new Uint8Array(n2);for(let i=0;i<n2;i++)d[i]=clamp(ao[i])*255;const t=new T.DataTexture(d,maskN,maskN,T.RedFormat);t.magFilter=t.minFilter=T.LinearFilter;t.unpackAlignment=1;t.needsUpdate=true;if(U.uAO.value)U.uAO.value.dispose();U.uAO.value=t;U.uPond.value.set(...(map.pond?[map.pond.x,map.pond.z,map.pond.rx,map.pond.ry]:[0,0,0,0]));if(trails)trails.reset();}
  await step(.66,'Pouring sidewalks');
  buildGround(ext,streets);
  for(const f of W.fields)f.build(W.group);
  // far mountains
  {const g=new T.BufferGeometry(),P=[],C=[],n=240;for(const[rad,hh,sd,cc]of[[640,95,3,'#6f86a8'],[520,46,9,'#5a6f7e']]){const nn=vnoise(n,12,sd),n3=vnoise(n,40,sd+4);const H2=i=>{const k=i%n,a=k/n*TAU;return hh*(.25+.75*nn[k]+.28*n3[k])*(.55+.45*smooth(-.4,.8,-Math.sin(a)));};const c=col(cc);
      for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,x0=Math.cos(a)*rad,z0=Math.sin(a)*rad,x1=Math.cos(b)*rad,z1=Math.sin(b)*rad,h0=H2(i),h1=H2(i+1);P.push(x0,-4,z0,x1,h1,z1,x1,-4,z1,x0,-4,z0,x0,h0,z0,x1,h1,z1);for(let k=0;k<6;k++)C.push(c.r,c.g,c.b);}}
    g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{f:{value:scene.fog.color},s:U.uSunCol,sv:U.uSunV,snow:U.uSnow},vertexShader:'attribute vec3 color;varying vec3 c;varying vec3 v;varying float h;void main(){c=color;h=position.y;vec4 m=viewMatrix*vec4(position+vec3(cameraPosition.x,0.,cameraPosition.z),1.);v=m.xyz;gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 c,v;varying float h;uniform vec3 f,s,sv;uniform float snow;void main(){float g=pow(max(dot(normalize(v),sv),0.),6.);vec3 a=mix(c,vec3(.9),smoothstep(55.,90.,h)*.7);gl_FragColor=vec4(mix(a*(.25+f),f,.62+.3*exp(-h*.045))+s*g*.55,1.);}'});
    const me=new T.Mesh(g,m);me.frustumCulled=false;me.userData.own=1;W.group.add(me);W.mount=me;}
  {const L=W.lampPos.map(p=>[p.x,map.park?(F.lantern.n&&hyp(p.x-map.torii[0],p.z-map.torii[1])<9?1.12:3.15):6.0,p.z,1]).concat(W.porches.map(p=>[p[0],1.95,p[1],.42])),g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L.flatMap(l=>l.slice(0,3)),3));g.setAttribute('s',new T.Float32BufferAttribute(L.map(l=>l[3]),1));
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{n:U.uNight,t:{value:TEX.glow},h:{value:1}},vertexShader:'attribute float s;uniform float h,n;varying float f;void main(){vec4 p=modelViewMatrix*vec4(position,1.);f=smoothstep(170.,20.,-p.z);gl_Position=projectionMatrix*p;gl_PointSize=min(400.,s*h*2.6/-p.z);}',fragmentShader:'uniform sampler2D t;uniform float n;varying float f;void main(){float a=texture2D(t,gl_PointCoord).a;gl_FragColor=vec4(vec3(1.,.62,.28)*a*n*f*1.5,1.);}'});const pt=new T.Points(g,m);pt.frustumCulled=false;pt.renderOrder=6;pt.userData.own=1;W.group.add(pt);W.halo=pt;}
  W.rx=1e9;await step(.74,'Letting the grass grow');
}
function buildGround(ext,streets){
  const S=1,CH=60,n=Math.ceil(ext*2/CH);
  const vals=(x,z)=>dRoad(x,z);
  for(let ci=0;ci<n;ci++)for(let cj=0;cj<n;cj++){const P=[],N=[];const ox=-ext+ci*CH,oz=-ext+cj*CH;
    const tri=(a,b,c,nn)=>{for(const p of[a,b,c]){P.push(p[0],p[1],p[2]);N.push(...nn);}};
    const poly=(p,nn)=>{for(let i=1;i<p.length-1;i++)tri(p[0],p[i+1],p[i],nn);};
    for(let j=0;j<CH/S;j++){let run=null;const flush=()=>{if(run){const{x0,x1,z,y}=run;poly([[x0,y,z],[x1,y,z],[x1,y,z+S],[x0,y,z+S]],[0,1,0]);run=null;}};
      for(let i=0;i<CH/S;i++){const x=ox+i*S,z=oz+j*S,c=[[x,z],[x+S,z],[x+S,z+S],[x,z+S]],d=c.map(p=>vals(p[0],p[1])),neg=d.filter(v=>v<0).length;
        if(neg===0||neg===4){const y=neg?-.12:0;if(run&&run.y===y)run.x1=x+S;else{flush();run={x0:x,x1:x+S,z,y};}continue;}
        flush();const land=[],road=[],cut=[];
        for(let k=0;k<4;k++){const a=c[k],b=c[(k+1)%4],da=d[k],db=d[(k+1)%4];(da<0?road:land).push(da<0?[a[0],-.12,a[1]]:[a[0],0,a[1]]);if((da<0)!==(db<0)){const t=da/(da-db),px=lerp(a[0],b[0],t),pz=lerp(a[1],b[1],t),low=-.1*(1-smooth(-.1,.75,Math.min(dPath(px,pz),dServ(px,pz))));land.push([px,low,pz]);road.push([px,-.12,pz]);cut.push([px,low,pz]);}}
        if(neg===2&&(d[0]<0)===(d[2]<0)){/* saddle: rare */poly(c.map(p=>[p[0],0,p[1]]),[0,1,0]);continue;}
        poly(land,[0,1,0]);poly(road,[0,1,0]);
        const[a,b]=cut;let nx=-(dRoad(x+S/2+.3,z+S/2)-dRoad(x+S/2-.3,z+S/2)),nz=-(dRoad(x+S/2,z+S/2+.3)-dRoad(x+S/2,z+S/2-.3));const l=hyp(nx,nz)||1,nn=[nx/l,.25,nz/l],a2=[a[0],-.12,a[2]],b2=[b[0],-.12,b[2]];
        const flip=(b[0]-a[0])*nz-(b[2]-a[2])*nx>0;if(flip){tri(a,b2,b,nn);tri(a,a2,b2,nn);}else{tri(a,b,b2,nn);tri(a,b2,a2,nn);}}
      flush();}
    if(!P.length)continue;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.computeBoundingSphere();const m=new T.Mesh(g,M.ground);m.receiveShadow=true;m.userData.own=1;W.group.add(m);}
  // everything past the edge
  {const g=new T.RingGeometry(ext*.99,1200,4,1,PI/4);const big=new T.PlaneGeometry(2400,2400);big.rotateX(-PI/2);const m=new T.Mesh(big,M.ground);m.position.y=-.35;m.userData.own=1;W.group.add(m);g.dispose();}
  // painted centre lines on the wide streets
  {const P=[],N=[];for(const rd of streets)if(rd.w>=14)for(let i=0;i<rd.p.length-1;i++){const a=rd.p[i],c=rd.p[i+1],L=hyp(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/L,uz=(c[1]-a[1])/L;for(let s=0;s<L;s+=2){const e=Math.min(L,s+2),mx=a[0]+ux*(s+e)/2,mz=a[1]+uz*(s+e)/2;if(streets.some(o=>o.n!==rd.n&&o.p.some((p,k)=>k&&segD(o.p[k-1],p,mx,mz)<o.w/2+2)))continue;
        for(const o of[-.13,.13]){const q=(t,w)=>[a[0]+ux*t-uz*(o+w),-.114,a[1]+uz*t+ux*(o+w)];const v=[q(s,-.05),q(s,.05),q(e,.05),q(e,-.05)];for(const k of[0,1,2,0,2,3]){P.push(...v[k]);N.push(0,1,0);}}}}
    if(P.length){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));const m=new T.Mesh(g,M.line);m.receiveShadow=true;m.userData.own=1;W.group.add(m);}}
}
function segD(a,b,x,z){const dx=b[0]-a[0],dy=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dy)/(dx*dx+dy*dy||1));return hyp(x-a[0]-dx*t,z-a[1]-dy*t);}
let tufts;
function buildTufts(){
  if(tufts){scene.remove(tufts);tufts.geometry.dispose();}
  const g=new T.InstancedBufferGeometry(),P=[],N=[],IX=[],r=rng(77);for(let b=0;b<6;b++){const a=b*1.7+r(),x=(r()-.5)*.13,z=(r()-.5)*.13,h=.050+r()*.045,w=.0052,l=(r()-.5)*.05,l2=(r()-.5)*.05,c=Math.cos(a),k=Math.sin(a),mid=[x+l*.35,h*.58,z+l2*.35],tip=[x+l,h,z+l2],A1=[x-c*w,0,z-k*w],B1=[x+c*w,0,z+k*w],A2=[mid[0]-c*w*.8,mid[1],mid[2]-k*w*.8],B2=[mid[0]+c*w*.8,mid[1],mid[2]+k*w*.8];for(const v of [A1,B1,B2,A2,tip]){P.push(...v);N.push(-k*.35,1,c*.35);}const j=b*5;IX.push(j,j+1,j+2,j,j+2,j+3,j+3,j+2,j+4);}g.setIndex(IX);
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));
  const o=new Float32Array(q.grass*4),far=U.uRange.value;for(let i=0;i<q.grass;i++){o[i*4]=r();o[i*4+1]=r();o[i*4+2]=r();o[i*4+3]=r()<.56?(q===Q.high?9.5:8):far;}g.setAttribute('aOff',new T.InstancedBufferAttribute(o,4));g.instanceCount=q.grass;
  tufts=new T.Mesh(g,M.tuft);tufts.frustumCulled=false;tufts.receiveShadow=true;scene.add(tufts);
  // deep snow around the dog: a fine sheet that really gets ploughed
  if(snowP){scene.remove(snowP);snowP.geometry.dispose();}
  const D=q===Q.high?13:10,K=q===Q.high?170:110,sg=new T.PlaneGeometry(D,D,K,K).rotateX(-PI/2);snowP=new T.Mesh(sg,M.snowP);snowP.userData={D,st:D/K};snowP.frustumCulled=false;snowP.receiveShadow=true;snowP.visible=false;scene.add(snowP);if(!trails)trails=new Trails(q===Q.high?1536:1024);
}
function refreshFields(x,z,force){if(!force&&hyp(x-W.rx,z-W.rz)<9)return;W.rx=x;W.rz=z;for(const f of W.fields)f.refresh(x,z,q.near,q.far);}

/* ---------- sky, sun and weather ---------- */
let sky,TOD=.5,WX={rain:0,cloud:.16,wind:.5};
const KEY=[ // t, sun azimuth(deg from +z toward +x), elevation, sun colour/intensity, sky top, sky horizon, hemi, fog density, sun glow, night, exposure
 {n:'morning',az:52,el:17,sc:'#ffd29a',si:3.7,st:'#3878d0',sh:'#e6dcc6',hs:'#b4cdf0',hg:'#8a7a58',hi:1.15,fd:.0052,glow:'#ffc98a',gi:.5,ni:0,ex:1.5},
 {n:'day',az:0,el:50,sc:'#ffefd2',si:4.0,st:'#2468c8',sh:'#bcd6ec',hs:'#bcd8ff',hg:'#8a7c5c',hi:1.12,fd:.0030,glow:'#fff0d0',gi:.16,ni:0,ex:1.28},
 {n:'golden',az:-58,el:11.5,sc:'#ffa24c',si:5.2,st:'#2f6cc6',sh:'#ffbe78',hs:'#b7c4ec',hg:'#a87a4c',hi:1.30,fd:.0044,glow:'#ff9a3a',gi:1.0,ni:.12,ex:1.50},
 {n:'dusk',az:-66,el:2.2,sc:'#ff8f6a',si:1.0,st:'#1b2a68',sh:'#d88f92',hs:'#8f9ee0',hg:'#544a6c',hi:2.05,fd:.0050,glow:'#ff7f58',gi:.45,ni:1,ex:1.86}];
function buildSky(){
  sky=new T.Mesh(new T.SphereGeometry(800,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{st:{value:col('#fff')},sh:{value:col('#fff')},sd:{value:V(0,1,0)},sc:{value:col('#fff')},gi:{value:0},cl:{value:.3},ni:U.uNight,uTime:U.uTime,uDet:U.uDet,wet:{value:0}},
    vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader:`varying vec3 d;uniform vec3 st,sh,sd,sc;uniform float gi,cl,ni,uTime,wet;uniform sampler2D uDet;
    void main(){vec3 n=normalize(d);float h=max(n.y,0.);vec3 c=mix(sh,st,pow(smoothstep(0.,.60,h),.62));float sdn=max(dot(n,sd),0.);
      c+=sc*gi*(pow(sdn,5.)*.42+pow(sdn,40.)*.5);
      // clouds: warped noise, eroded edges, lit by marching a little way toward the sun
      vec2 dr=vec2(uTime*.0009,uTime*.0004),u=n.xz/(h+.11)*.085; float th=.655-cl*.36; vec2 wp=vec2(texture2D(uDet,u*1.7+dr).a,texture2D(uDet,u*1.7+.37-dr).a)-.5;
      #define CL(p) (texture2D(uDet,(p)+dr+wp*.05).a*.62+texture2D(uDet,(p)*2.9-dr*1.6+wp*.10).a*.27+texture2D(uDet,(p)*9.1+dr*3.).b*.11)
      float f=CL(u); float m=smoothstep(th,th+.17,f)*smoothstep(.015,.13,h); vec2 sv=sd.xz/max(.18,sd.y+.25)*.0085; float occ=0.; for(int i=1;i<3;i++){vec2 pp=u+sv*float(i)*1.4;occ+=max(0.,texture2D(uDet,pp+dr+wp*.05).a*.66+texture2D(uDet,pp*2.9-dr*1.6+wp*.10).a*.34-th)*float(3-i)*1.5;} float lit=exp(-occ*5.2); float core=smoothstep(th+.05,th+.34,f);
      vec3 shade=mix(st*.62+sh*.34,sh*.80,.35)*(1.-.35*core); vec3 lum=mix(vec3(1.02)*(1.-.62*ni),sc*1.25,.35+.40*gi)*(1.-.45*ni); lum+=sc*gi*pow(sdn,4.)*.9; vec3 cc=mix(shade,lum,lit*(1.-.35*core)); cc+=sc*gi*(1.-core)*pow(sdn,12.)*1.4; cc=mix(cc,vec3(dot(cc,vec3(.33)))*.82,wet); c=mix(c,cc,m*.93);
      c+=sc*smoothstep(.99955,.9998,sdn)*22.*(1.-m*.9)*(1.-wet);
      vec3 q=n*170.;vec3 qi=floor(q);float s=fract(sin(dot(qi,vec3(12.98,78.23,37.71)))*43758.5);c+=step(.9945,s)*smoothstep(.42,.05,length(fract(q)-.5))*ni*smoothstep(.10,.45,h)*(1.-m)*(.55+.45*sin(uTime*1.6+s*9000.))*(.5+2.2*pow(fract(s*733.),4.))*1.5;
      gl_FragColor=vec4(c,wet>.5?.5:m*.55);}`}));
  sky.material.transparent=false;sky.material.blending=T.NoBlending;sky.frustumCulled=false;sky.renderOrder=5;scene.add(sky);
}
const sunDir=V(0,1,0),C1=col('#fff'),C2=col('#fff');
let expo=1,todCur=null;
function applyTOD(t){ // t in 0..4: morning, day, golden, dusk, (wrap)
  const i=Math.floor(t)%4,j=(i+1)%4,f=smooth(.0,1,t-Math.floor(t)),A=KEY[i],B=KEY[j],L=k=>lerp(A[k],B[k],f),K=k=>C1.set(A[k]).lerp(C2.set(B[k]),f);
  const az=(i===3?lerp(-66,52,smooth(.35,.65,f)):L('az'))*PI/180,el=(i===3?lerp(2.2,17,f):L('el'))*PI/180,ov=clamp(WX.rain*1+WX.over*.75);
  sunDir.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
  const u=sky.material.uniforms;u.sd.value.copy(sunDir);
  sun.color.copy(K('sc'));sun.intensity=L('si')*(1-ov*.86)*(W.map&&W.map.snow?.86:1);u.sc.value.copy(sun.color);u.gi.value=L('gi')*(1-ov*.9);u.wet.value=ov;u.cl.value=lerp(WX.cloud,1.25,ov);
  const grey=C2.set('#8d97a3').multiplyScalar(lerp(.95,.35,L('ni')));
  u.st.value.copy(K('st')).lerp(C2.set('#6d7986').multiplyScalar(lerp(1,.35,L('ni'))),ov*.85);u.sh.value.copy(K('sh')).lerp(C2.set('#a9b2ba').multiplyScalar(lerp(1,.35,L('ni'))),ov*.85);
  if(W.map&&W.map.snow){u.st.value.lerp(C2.set('#9fb4cc').multiplyScalar(lerp(1,.3,L('ni'))),.35);}
  U.uSkyCol.value.copy(u.sh.value).lerp(u.st.value,.35);
  hemi.color.copy(K('hs')).lerp(C2.set('#c6d0da'),ov*.6);hemi.groundColor.copy(K('hg'));if(W.map&&W.map.snow)hemi.groundColor.lerp(C2.set('#b8c4d8'),.7);hemi.intensity=L('hi')*(1+ov*.25)*(W.map&&W.map.snow?.82:1);
  scene.fog.color.copy(u.sh.value).lerp(u.st.value,.14);scene.fog.density=L('fd')*(1+ov*.7)*(q===Q.balanced?1.35:1)*(W.map&&W.map.park?1.1:1);
  U.uSunCol.value.copy(K('glow')).multiplyScalar(L('gi')*(1-ov*.92));U.uSunI.value=lerp(.35,1.1,L('gi'))*(1-ov*.9);
  U.uNight.value=clamp(L('ni')+ov*.12);M.pool.opacity=U.uNight.value*.24;M.pool.visible=true;expo=L('ex')*(1+ov*.12);R.toneMappingExposure=expo;
}
const _sv=V(0,0,0);
function lampTick(){if(W.home)return;const n=U.uNight.value;for(const l of lampL)l.userData.ok=0;if(n<.03){for(const l of lampL)l.intensity=0;return;}
  const park=W.map.park,A=W.lampPos,cx=P.x+Math.sin(P.yaw)*2,cz=P.z+Math.cos(P.yaw)*2;let c=[];for(const p of A){const d=hyp(p.x-cx,p.z-cz);if(d<26)c.push([d,p]);}c.sort((a,b)=>a[0]-b[0]);c=c.slice(0,lampL.length);
  // keep a lamp's light where it is while it stays among the nearest, so nothing jumps
  const free=lampL.slice(),left=[];for(const[d,p]of c){const i=free.findIndex(l=>l.userData.p===p);if(i>=0){free[i].userData.d=d;free.splice(i,1);}else left.push([d,p]);}
  for(const[d,p]of left){const l=free.shift();if(!l)break;if(l.intensity>.4&&l.userData.p){l.userData.d=99;continue;}l.userData.p=p;l.userData.d=d;const ln=park&&hyp(p.x-W.map.torii[0],p.z-W.map.torii[1])<9;l.userData.k=ln?.28:1;l.position.set(p.x,ln?1.15:park?3.0:5.7,p.z);}
  for(const l of free)l.userData.d=99;for(const l of lampL){const w=l.userData.p?n*(park?7:30)*(l.userData.k||1)*smooth(25,14,l.userData.d||99):0;l.intensity=damp(l.intensity,w,4,.016);}}
function updateSun(cx,cz,dt){lampTick();
  const s=sun.userData.s,tx=2*s/q.shadow;sun.target.position.set(cx,0,cz);
  // snap to shadow texels so edges do not crawl
  const d=sunDir.y<.12?_sv.copy(sunDir).setY(.12).normalize():_sv.copy(sunDir);const rgt=V(0,1,0).cross(d).normalize(),up=d.clone().cross(rgt);const tp=sun.target.position,a=tp.dot(rgt),b=tp.dot(up);tp.addScaledVector(rgt,Math.round(a/tx)*tx-a).addScaledVector(up,Math.round(b/tx)*tx-b);
  sun.position.copy(tp).addScaledVector(d,75);sun.target.updateMatrixWorld();sun.updateMatrixWorld();
  U.uSunV.value.copy(sunDir).transformDirection(camera.matrixWorldInverse);sky.position.set(0,0,0);
}

/* =====================================================================
   DOGS: ellipsoids and capsules are melted together into one smooth skin
   (signed-distance blend + surface nets), then rigged and given shell fur.
   ===================================================================== */
const B={hips:0,chest:1,neck:2,head:3,jaw:4,earL:5,earR:6,tail1:7,tail2:8,FLu:9,FLl:10,FLp:11,FRu:12,FRl:13,FRp:14,BLu:15,BLl:16,BLp:17,BRu:18,BRl:19,BRp:20};
const PARENT=[-1,0,1,2,3,3,3,0,7,1,9,10,1,12,13,0,15,16,0,18,19];
function dogShape(s){ // s: leg,len,girth,head,snout,ears,tail,fluff
  const lg=s.leg??.30,bl=s.len??1,g=s.girth??1,hs=s.head??1,sn=s.snout??1,fl=s.fluff??1,dy=lg-.30,k=lg/.30,pr=[];
  const E=(b,c,r,kk=.035)=>pr.push({b:[].concat(b),e:1,c,r,k:kk}),C=(b,a,c,ra,rb,kk=.02,fz=1)=>pr.push({b:[].concat(b),a,c,ra,rb,k:kk,fz});
  const nz=.165*bl,ny=.415+dy,hy=ny+.098*(s.neck??1),hz=nz+.088;
  const jp=[];const S0=0;jp[B.hips]=[0,.36+dy,-.17*bl];jp[B.chest]=[0,.37+dy,.05*bl];jp[B.neck]=[0,ny,nz];jp[B.head]=[0,hy,hz];
  E(B.chest,[0,.348+dy,.095*bl],[.094*g,.114*g,.128*bl],.03);E([B.hips,B.chest],[0,.352+dy,-.04*bl],[.084*g,.094*g,.15*bl],.05);E(B.hips,[0,.362+dy,-.165*bl],[.09*g,.1*g,.11],.05);
  C([B.neck,B.chest],[0,ny-.035,nz-.02],[0,ny+.02,nz+.025],.094*g,.086*Math.sqrt(g),.05);C(B.neck,[0,ny+.01,nz+.02],[0,hy+.0,hz-.012],.088*Math.sqrt(g),.070*hs,.05);E(B.chest,[0,.375+dy,.185*bl],[.068*g,.085*g,.055*fl],.045);
  const H=(x,y,z)=>[x*hs,hy+y*hs,hz+z*hs];
  let sl=.115*sn+.03;
  if(s.shiba){ // broad skull, clear stop, full cheeks, short wedge of a muzzle
    E(B.head,H(0,.034,.002),[.081*hs,.062*hs,.074*hs],.03);E(B.head,H(0,.050,.036),[.052*hs,.030*hs,.034*hs],.03);
    for(const e of[1,-1]){E(B.head,H(e*.050,-.002,.020),[.047*hs,.046*hs,.046*hs],.034);E(B.head,H(e*.0185,-.0005,.090),[.0175*hs,.0145*hs,.024*hs],.014);}
    sl=.108;C(B.head,H(0,.013,.050),H(0,.0085,.103),.036*hs,.0225*hs,.026);C(B.jaw,H(0,-.017,.045),H(0,-.0165,.092),.025*hs,.0145*hs,.007);}
  else{E(B.head,H(0,.036,.010),[.086*hs,.066*hs,.080*hs],.03);for(const e of[1,-1])E(B.head,H(e*.047,.002,.018),[.050*hs,.046*hs,.050*hs],.035);
  C(B.head,H(0,.012,.055),H(0,.008,sl),(.044+Math.max(0,sn-1)*.02)*hs,(.0285+Math.max(0,sn-1)*.022)*hs,.034);C(B.jaw,H(0,-.012,.05),H(0,-.0135,sl-.018),.026*hs,.0155*hs,.006);}
  jp[B.jaw]=H(0,-.004,.04);
  if(s.ears==='flop'){for(const e of[1,-1]){const b=e>0?B.earL:B.earR;C(b,H(e*.07,.06,-.002),H(e*.1,-.03,.012),.026*hs,.036*hs,.012,.5);jp[b]=H(e*.065,.075,0);}}
  else{const eh=(s.shiba?.80:s.ears==='bat'?1.25:s.ears==='small'?.68:.86),ew=s.shiba?.0405:.036;for(const e of[1,-1]){const b=e>0?B.earL:B.earR;for(let i=0;i<4;i++){const t0=i/4,t1=(i+1)/4,w=t=>lerp(ew,.006,Math.pow(t,s.shiba?.92:.8))*hs;C(b,H(e*(.052+.018*t0),.085+.082*eh*t0,-.006+.014*t0),H(e*(.052+.018*t1),.085+.082*eh*t1,-.006+.014*t1),w(t0),w(t1),i?.004:.018,.5);}jp[b]=H(e*.052,.085,-.004);}}
  const ty=.425+dy,tz=-.255*bl;jp[B.tail1]=[0,ty,tz+.01];jp[B.tail2]=[0,ty+.1,tz-.03];
  if(s.tail==='curl'||!s.tail){C(B.tail1,[0,ty-.01,tz],[0,ty+.075,tz-.035],.032,.044*fl,.035);const T0=[[0,.075,-.035,.044],[.004,.142,-.018,.052],[.01,.168,.045,.053],[.014,.146,.1,.046],[.016,.105,.118,.03]];for(let i=0;i<4;i++)C(B.tail2,[T0[i][0],ty+T0[i][1],tz+T0[i][2]],[T0[i+1][0],ty+T0[i+1][1],tz+T0[i+1][2]],T0[i][3]*fl,T0[i+1][3]*fl,.012);}
  else if(s.tail==='stub')E(B.tail1,[0,ty,tz-.005],[.03,.03,.04],.03);
  else if(s.tail==='plume'){C(B.tail1,[0,ty-.01,tz],[0,ty+.03,tz-.11],.03,.045,.03);C(B.tail2,[0,ty+.03,tz-.11],[0,ty+.1,tz-.24],.045,.02,.015);jp[B.tail2]=[0,ty+.03,tz-.11];}
  else{const up=s.tail==='cat',r=s.tailR||.015;C(B.tail1,[0,ty-.01,tz],[0,ty+(up?.05:.02),tz-.12],r*1.3,r,.02);C(B.tail2,[0,ty+(up?.05:.02),tz-.12],[0,ty+(up?.2:.06),tz-(up?.17:.25)],r,r*.8,.008);jp[B.tail2]=[0,ty+(up?.05:.02),tz-.12];}
  const lt=s.legT??1;
  for(const e of[1,-1]){const f=e>0?B.FLu:B.FRu,b=e>0?B.BLu:B.BRu,fx=e*.062*g,bx=e*.064*g;
    jp[f]=[fx,.31*k,.125*bl];jp[f+1]=[fx*1.04,.178*k,.098*bl];jp[f+2]=[fx*1.04,.05*k,.112*bl];
    C([f,B.chest],[fx*.9,.335*k,.12*bl],jp[f],.052*g,.042*lt,.035);C(f,jp[f],jp[f+1],.043*lt,.031*lt,.022);C(f+1,jp[f+1],jp[f+2],.030*lt,.0225*lt,.012);E(f+2,[fx*1.04,.0225*k+.001,(s.shiba?.120:.128)*bl],[.029*lt,.0235,(s.shiba?.033:.039)*lt],.012);if(s.shiba)for(let t=0;t<4;t++)E(f+2,[fx*1.04+(t-1.5)*.0135*lt,.0165,(.143+(t===1||t===2?.010:0))*bl],[.0088*lt,.0150,.0165*lt],.004);
    jp[b]=[bx*.9,.335*k,-.165*bl];jp[b+1]=[bx*1.08,.205*k,-.125*bl];jp[b+2]=[bx*1.08,.108*k,-.222*bl];const pw=[bx*1.08,.022,-.195*bl];
    C([b,B.hips],jp[b],[bx*1.05,.27*k,-.15*bl],.066*g,.055*g,.03);C(b,[bx*1.05,.27*k,-.15*bl],jp[b+1],.054*g*lt,.036*lt,.02);C(b+1,jp[b+1],jp[b+2],.034*lt,.0215*lt,.012);C(b+2,jp[b+2],[pw[0],.03,-.203*bl],.0205*lt,.02*lt,.01);E(b+2,[pw[0],.0225,pw[2]+(s.shiba?.004:.012)],[.028*lt,.0235,(s.shiba?.033:.038)*lt],.012);if(s.shiba)for(let t=0;t<4;t++)E(b+2,[pw[0]+(t-1.5)*.013*lt,.0160,pw[2]+.027+(t===1||t===2?.009:0)],[.0085*lt,.0145,.016*lt],.004);}
  return{shiba:!!s.shiba,pr,jp,hy,hz,hs,sl,ny,nz,k,bl,dy,g,ty,tz};
}
function sdPrim(p,x,y,z){
  if(p.e){const a=(x-p.c[0])/p.r[0],b=(y-p.c[1])/p.r[1],c=(z-p.c[2])/p.r[2],k0=Math.sqrt(a*a+b*b+c*c);if(k0<1e-5)return-Math.min(p.r[0],p.r[1],p.r[2]);const d=a/p.r[0],e=b/p.r[1],f=c/p.r[2];return k0*(k0-1)/Math.sqrt(d*d+e*e+f*f);}
  const f=p.fz,bx=p.c[0]-p.a[0],by=p.c[1]-p.a[1],bz=(p.c[2]-p.a[2]),px=x-p.a[0],py=y-p.a[1],pz=z-p.a[2],t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)),dx=px-bx*t,dy=py-by*t,dz=(pz-bz*t)/f;return(Math.sqrt(dx*dx+dy*dy+dz*dz)-lerp(p.ra,p.rb,t))*(f<1?.75:1);}
function sdAll(pr,x,y,z){let d=1;for(let i=0;i<pr.length;i++){const p=pr[i],e=sdPrim(p,x,y,z),k=p.k,h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*.25;}return d;}
function meshSkin(S,h,painter){
  const pr=S.pr;let mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9];for(const p of pr){for(const[c,r]of p.e?[[p.c,p.r]]:[[p.a,[p.ra,p.ra,p.ra]],[p.c,[p.rb,p.rb,p.rb]]])for(let i=0;i<3;i++){mn[i]=Math.min(mn[i],c[i]-r[i]);mx[i]=Math.max(mx[i],c[i]+r[i]);}}
  for(let i=0;i<3;i++){mn[i]-=h*2.2;mx[i]+=h*2.2;}
  const nx=Math.ceil((mx[0]-mn[0])/h)+1,ny=Math.ceil((mx[1]-mn[1])/h)+1,nz=Math.ceil((mx[2]-mn[2])/h)+1,F=new Float32Array(nx*ny*nz).fill(1),id=(i,j,k)=>(k*ny+j)*nx+i;
  // coarse pass: skip empty blocks
  const Bk=4;for(let k=0;k<nz;k+=Bk)for(let j=0;j<ny;j+=Bk)for(let i=0;i<nx;i+=Bk){const c=sdAll(pr,mn[0]+(i+1.5)*h,mn[1]+(j+1.5)*h,mn[2]+(k+1.5)*h);if(Math.abs(c)>h*Bk*1.25){if(c<0)for(let a=0;a<Bk&&k+a<nz;a++)for(let b=0;b<Bk&&j+b<ny;b++)for(let e=0;e<Bk&&i+e<nx;e++)F[id(i+e,j+b,k+a)]=-1;continue;}
    for(let a=0;a<Bk&&k+a<nz;a++)for(let b=0;b<Bk&&j+b<ny;b++)for(let e=0;e<Bk&&i+e<nx;e++)F[id(i+e,j+b,k+a)]=sdAll(pr,mn[0]+(i+e)*h,mn[1]+(j+b)*h,mn[2]+(k+a)*h);}
  const vi=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[];
  const ED=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const v=[];let m=0;for(let c=0;c<8;c++){const f=F[id(i+(c&1),j+(c>>1&1),k+(c>>2))];v.push(f);if(f<0)m|=1<<c;}if(m===0||m===255)continue;
    let x=0,y=0,z=0,n=0;for(const[a,b]of ED){if((v[a]<0)===(v[b]<0))continue;const t=v[a]/(v[a]-v[b]);x+=lerp(a&1,b&1,t);y+=lerp(a>>1&1,b>>1&1,t);z+=lerp(a>>2,b>>2,t);n++;}
    vi[id(i,j,k)]=P.length/3;P.push(mn[0]+(i+x/n)*h,mn[1]+(j+y/n)*h,mn[2]+(k+z/n)*h);}
  const q4=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c);};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const f=F[id(i,j,k)]<0;
    if(f!==F[id(i+1,j,k)]<0)q4(vi[id(i,j-1,k-1)],vi[id(i,j,k-1)],vi[id(i,j,k)],vi[id(i,j-1,k)],f);
    if(f!==F[id(i,j+1,k)]<0)q4(vi[id(i-1,j,k-1)],vi[id(i-1,j,k)],vi[id(i,j,k)],vi[id(i,j,k-1)],f);
    if(f!==F[id(i,j,k+1)]<0)q4(vi[id(i-1,j-1,k)],vi[id(i,j-1,k)],vi[id(i,j,k)],vi[id(i-1,j,k)],f);}
  const n=P.length/3,N=new Float32Array(n*3),Cc=new Float32Array(n*3),Fu=new Float32Array(n),SI=new Uint8Array(n*4),SW=new Float32Array(n*4),e=h*.6,bd=new Float32Array(21);
  for(let i=0;i<n;i++){let x=P[i*3],y=P[i*3+1],z=P[i*3+2];
    let gx=sdAll(pr,x+e,y,z)-sdAll(pr,x-e,y,z),gy=sdAll(pr,x,y+e,z)-sdAll(pr,x,y-e,z),gz=sdAll(pr,x,y,z+e)-sdAll(pr,x,y,z-e);const l=hyp(gx,gy,gz)||1;gx/=l;gy/=l;gz/=l;
    const d0=sdAll(pr,x,y,z);P[i*3]=x-=gx*d0*.8;P[i*3+1]=y-=gy*d0*.8;P[i*3+2]=z-=gz*d0*.8;
    N[i*3]=gx;N[i*3+1]=gy;N[i*3+2]=gz;bd.fill(1);for(const p of pr){const d=sdPrim(p,x,y,z)+(p.b.length>1?.012:0);for(const b of p.b)if(d<bd[b])bd[b]=d;}
    // spine blends along its length
    let mnD=1;for(let b=0;b<21;b++)mnD=Math.min(mnD,bd[b]);const w=[];for(let b=0;b<21;b++){let v=1-(bd[b]-mnD)/.034;if(v>0)w.push([v*v,b]);}w.sort((a,b)=>b[0]-a[0]);let s=0;for(let k=0;k<4;k++)s+=w[k]?w[k][0]:0;for(let k=0;k<4;k++){SI[i*4+k]=w[k]?w[k][1]:0;SW[i*4+k]=w[k]?w[k][0]/s:0;}
    const c=painter(x,y,z,gx,gy,gz,w[0][1],S);Cc[i*3]=c[0];Cc[i*3+1]=c[1];Cc[i*3+2]=c[2];Fu[i]=c[3];}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(Cc,3));g.setAttribute('aFur',new T.BufferAttribute(Fu,1));g.setAttribute('skinIndex',new T.BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.BufferAttribute(SW,4));g.setIndex(n>65535?new T.Uint32BufferAttribute(I,1):new T.Uint16BufferAttribute(I,1));return g;}

/* ---- coats ---- */
const COATS={red:{n:'Red',d:'Classic toasted orange with cream urajiro.',base:'#cf8347',back:'#b4652f',cream:'#fff6e8',tan:null},
  sesame:{n:'Dirty Red',d:'Red with sooty black tips. Looks like trouble.',base:'#b86c34',back:'#7d4a26',cream:'#f3e4cd',tan:null,soot:.8},
  honey:{n:'Honey',d:'Golden red, matched to photos of a very good dog.',base:'#d79c62',back:'#b9743c',cream:'#fff7ec',tan:null},
  black:{n:'Black & Tan',d:'Tuxedo dog with tan eyebrows.',base:'#17120f',back:'#0f0c0b',cream:'#f3e4cc',tan:'#b4611f'}};
const lin=h=>{const c=col(h);return[c.r,c.g,c.b];},mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const nTri=(x,y,z)=>{const s=Math.sin;return(s(x*61+s(z*47)*2)+s(y*53+s(x*39)*2)+s(z*57+s(y*43)*2))/6+.5;};
/* fur length by body area */
function furLen(b,x,y,z,S,hx,hy,hz){const sh=S.shiba;if(b===B.head)return sh?(hz>.115?.0032:lerp(lerp(.020,.0075,smooth(-.03,.055,hz)),.0046,smooth(.055,.09,hz))*(1+.5*smooth(.045,.085,hx)*smooth(.03,-.02,hy))):hz>.075?.0042:lerp(.017,.008,smooth(.0,.06,hz));if(b===B.jaw)return.0042;if(b===B.earL||b===B.earR)return.0058;if(b===B.tail1||b===B.tail2)return sh?.038:.03;if(b===B.neck)return sh?.031:.027;if([B.FLl,B.FRl,B.BLl,B.BRl].includes(b))return.009;if([B.FLp,B.FRp,B.BLp,B.BRp].includes(b))return.0048;if(b===B.hips||b===B.BLu||b===B.BRu)return sh?.025:.021;return sh?.0235:.021;}
function shibaPaint(coatId){const c=COATS[coatId],bs=lin(c.base),bk=lin(c.back),cr=lin(c.cream),tn=c.tan&&lin(c.tan);
  return(x,y,z,nx,ny,nz,b,S)=>{const hx=Math.abs(x)/S.hs,hy=(y-S.hy)/S.hs,hz=(z-S.hz)/S.hs,ax=Math.abs(x);let u=0;const nn=(nTri(x,y,z)-.5);
    const top=smooth(.1,.9,ny);let base=mix3(bs,bk,top*.75);
    let dark=0,pink=0,soft=0,stripe=0,sooty=0;
    if(b===B.head){const side=smooth(.012,.030,hx),muz=smooth(.050,.076,hz);
      u=smooth(.010,-.014,hy-hz*.06)*smooth(.018,.042,hx+muz*.06);                         // cheeks and jaw line
      u=Math.max(u,muz*Math.max(side,smooth(.0165,.006,hy)));                                // sides of the muzzle, colour stays on the bridge
      u=Math.max(u,smooth(.030,.050,hx)*smooth(.034,.006,hy)*smooth(-.025,.018,hz));
      if(tn)u=Math.max(u,smooth(.0130,.0075,hyp(hx-.0275,(hy-.0655)*1.2,(hz-.056)*.62))*.52);
      else{const br=hyp(hx-.0265+(hy-.058)*.30,(hy-.0590)*.60,(hz-.056)*.45);u=Math.max(u,smooth(.0135,.0045,br)*.80);soft=smooth(.0120,.0040,hyp(hx-.0300,(hy-.0560)*.9,(hz-.056)*.45))*.34*smooth(.35,.75,nTri(x*3.1,y*1.2,z*2.7));stripe=smooth(.0075,.0015,hx)*smooth(.048,.062,hy)*smooth(.104,.086,hy)*.55;}
      u*=1-smooth(.0150,.0050,hyp(hx-.0235-(.030-hy)*.12,(hy-.0140)*.62,(hz-.074)*.45))*(tn?.2:.62); // the warm patch beside the muzzle
      sooty=smooth(.086,.100,hz)*smooth(.0055,-.0045,hy)*smooth(.030,.012,hx)*.55;  // the eyebrow dots
      const ey=hyp((hx-.0350)*.92,(hy-.0375-(hx-.0345)*.10)*1.30,(hz-.056)*.5);dark=smooth(.0150,.0108,ey)*.85;dark=Math.max(dark,smooth(.098,.112,hz)*smooth(-.004,.010,hy)*smooth(.022,.008,hx)*.75);}
    else if(b===B.jaw){u=1;sooty=smooth(.074,.096,hz)*smooth(-.036,-.016,hy)*.60;}
    else if(b===B.neck||b===B.chest)u=Math.max(smooth(.25,.75,nz-ny*.35)*smooth(S.hy+.02,S.hy-.05,y),smooth(-.35,-.8,ny));
    else if(b===B.hips)u=Math.max(smooth(-.45,-.85,ny),smooth(-.55,-.9,nz)*smooth(.02,-.03,y-S.ty+.03)*.8);
    else if(b===B.tail1||b===B.tail2){const ty=y-S.ty,tz=z-S.tz;const inner=b===B.tail2?smooth(.15,-.5,ny*.9+(tz<.03?-nz*.8:nz*.5)):smooth(-.2,-.8,nz);u=Math.max(b===B.tail2?smooth(.35,.95,Math.abs(nx))*.0+inner*.95:inner*.7,b===B.tail2?smooth(.085,.125,tz):0);}
    else if(b===B.earL||b===B.earR){base=mix3(bs,bk,smooth(.1,.16,hy)*.9);if(nz>.30){u=.80*smooth(.30,.75,nz)*smooth(.158,.12,hy);pink=smooth(.55,.9,nz)*smooth(.150,.10,hy)*.42;}}
    else{const front=b>=B.FLu&&b<=B.FRp,up=(b-B.FLu)%3===0,inner=smooth(.15,.65,-Math.sign(x)*nx);u=Math.max(inner*.95,smooth(.13*S.k,.05*S.k,y)*.9);if(up)u=Math.max(inner*.8,u);if(front)u=Math.max(u,smooth(.45,.9,nz)*.55);}
    u=clamp(u+nn*.28*u*(1-u)*4);
    let o;if(tn){const t=smooth(.12,.5,u),v=smooth(.55,.9,u);o=mix3(mix3(base,tn,t),cr,v);}else{const mid=mix3(bs,cr,.45);o=u<.5?mix3(base,mid,smooth(0,.5,u)):mix3(mid,cr,smooth(.5,1,u));}
    if(c.soot&&u<.6){const st=(.34+.40*smooth(.30,.72,nTri(x*1.1,y*1.5,z*.9)))*(.22+.78*smooth(-.1,.75,ny))*(1-u/.6)*c.soot*(b===B.head?.55:1);o=mix3(o,[.018,.013,.011],st);}
    if(stripe)o=mix3(o,mix3(bk,[.10,.035,.012],.35),stripe);if(soft)o=mix3(o,[.10,.085,.08],soft);if(sooty)o=mix3(o,[.085,.072,.070],sooty*(.55+.9*clamp(nTri(x*4.3,y*4.1,z*3.7))));if(pink)o=mix3(o,[.62,.30,.24],pink);if(dark)o=mix3(o,[.030,.016,.010],dark);
    return[o[0],o[1],o[2],furLen(b,x,y,z,S,hx,hy,hz)*(1+.35*u*(b===B.neck||b===B.chest?1:0))];};}
/* other breeds: base, second colour (belly/face/legs), optional saddle */
function breedPaint(o){const a=lin(o.c1),b2=lin(o.c2),sd=o.c3&&lin(o.c3);return(x,y,z,nx,ny,nz,b,S)=>{const hx=Math.abs(x)/S.hs,hy=(y-S.hy)/S.hs,hz=(z-S.hz)/S.hs;let u=0;const top=smooth(-.1,.7,ny);
    if(b===B.head){u=Math.max(smooth(.05,.085,hz)*(o.muz??1),smooth(.012,.0,hx)*(o.blaze?1:0)*smooth(.0,.03,hz));if(o.mask)u=Math.max(u,smooth(.034,.008,hy)*smooth(.0,.03,hz));}else if(b===B.jaw)u=1;
    else if(b===B.neck||b===B.chest)u=Math.max(smooth(.3,.75,nz)*(o.bib??1),smooth(-.35,-.8,ny));else if(b===B.hips)u=smooth(-.4,-.85,ny);else if(b===B.earL||b===B.earR)u=(o.earDark?0:nz>.4?.5:0);else if(b===B.tail2)u=smooth(.3,.9,o.tip??0);else if(b>=B.FLu)u=smooth(.16*S.k,.07*S.k,y)*(o.socks??1);
    let c=mix3(a,b2,clamp(u));if(sd&&b!==B.jaw)c=mix3(c,sd,top*(1-u)*(b<=B.neck||b===B.tail1?1:.55)*(o.sad??1));if(o.eyes&&b===B.head){const m=hyp((hx-.036),(hy-.035)*1.2,(hz-.065)*.6);c=mix3(c,lin(o.eyes),smooth(.034,.022,m));}
    if(o.rings&&b>=B.tail1&&b<=B.tail2)c=mix3(c,[.03,.028,.026],step2(Math.sin((S.tz-z)*95)));if(o.earC&&(b===B.earL||b===B.earR))c=lin(o.earC);
    if(o.spot){const n=nTri(x*.35,y*.3,z*.3);c=mix3(c,lin(o.spot),smooth(.55,.62,n));}
    return[c[0],c[1],c[2],furLen(b,x,y,z,S,hx,hy,hz)*(o.fur??1)];};}
const step2=v=>v>0?1:0;
let furMats={};
/* shell fur: long tapering strands that gather into locks, pale undercoat, a soft sheen along the comb, snow and water that cling to it */
U.uPS={value:0};U.uPW={value:0};
function furMat(n,dens=175,me=0){const key=n+'_'+dens+'_'+me;if(furMats[key])return furMats[key];
  const m=mat({vertexColors:true,alphaToCoverage:true},{key,vpars:`attribute float aShell;attribute float aFur;varying vec3 vB;varying float vSh;varying float vFl;varying vec3 vVN;varying vec3 vTg;uniform float uPW,uPS;varying float vUp;${me?'varying float vJw;':''}`,
    vert:`{ ${me?GRIN_A:''} vB=position; vSh=aShell; vFl=aFur; float l=aFur*(.80+.20*sin(position.x*170.+position.z*130.+position.y*150.))${me?'*(1.-.38*uPW)':''}; vec3 cb=vec3(sign(position.x)*.10,-.55,-.78); cb-=normal*dot(cb,normal); transformed+=normal*l*aShell*(1.-.20*aShell)+cb*l*aShell*aShell*${me?'mix(.95,1.35,uPW)':'.9'}; transformed.x+=sin(uTime*2.3+position.z*30.+position.y*20.)*l*aShell*aShell*.06*uWind; vVN=normalize(normalMatrix*objectNormal); vec3 tg=normal*(1.-.4*aShell)+cb*(.35+1.5*aShell); 
 #ifdef USE_SKINNING
  tg=(bindMatrixInverse*(skinMatrix)*bindMatrix*vec4(tg,0.)).xyz;
 #endif
 vTg=normalize(normalMatrix*tg); vUp=normalize((modelMatrix*vec4(objectNormal,0.)).xyz).y; }`,
    fpars:`${me?GRIN_V+GRIN_F:''}varying vec3 vB;varying float vSh;varying float vFl;varying vec3 vVN;varying vec3 vTg;uniform float uPW,uPS;varying float vUp;float gSn;float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
 float strand(vec3 q,float t,out float h){ vec3 id=floor(q); h=h31(id+7.); vec3 of=vec3(h31(id+1.3),h31(id+2.7),h31(id+5.1))-.5; float L=.48+.52*h; return .66*sqrt(max(0.,1.-t/L))-length(fract(q)-.5-of*.42); }`,
    frag:`{ if(vFl<.0024)discard; ${me?'if(uGrin.w>.2&&vJw>.03&&vJw<.97&&grin(vB)>-.004)discard;':''} float dn=${dens.toFixed(1)}*(vFl<.0105?1.55:1.);
 vec3 cg=vB*dn*.23; vec3 cc=(floor(cg)+.5+(vec3(h31(floor(cg)+3.1),h31(floor(cg)+4.7),h31(floor(cg)+9.2))-.5)*.5)/(dn*.23); vec3 bp=vB+(vB-cc)*vSh*vSh*${me?'mix(.30,.95,uPW)':'.30'}*step(.0105,vFl);
 bp+=(sin(bp.zxy*61.)+sin(bp.yzx*97.+1.7))*.0011; vec3 g=mat3(.64,.60,.48,-.77,.52,.37,-.03,-.61,.79)*bp*dn; float h1,h2; float a1=strand(g,vSh,h1),a2=strand(g*1.07+vec3(.5,.37,.61)+11.,vSh,h2); float a=max(a1,a2),h=a1>a2?h1:h2; float w=max(fwidth(a),.0008)*.8; a=smoothstep(-w,w,a);
 float lod=smoothstep(.55,1.5,length(fwidth(vB))*dn); a=mix(a,pow(max(0.,1.-vSh),.85),lod); if(a<.06)discard; diffuseColor.a=a;
 float tone=.90+.20*h31(floor(vB*52.)+3.); float lum=dot(diffuseColor.rgb,vec3(.3,.5,.2)); vec3 under=mix(diffuseColor.rgb*.42,vec3(.55,.40,.27)*min(1.,lum*2.6),.45*step(.0105,vFl)); vec3 body=diffuseColor.rgb*(.92+.22*h); vec3 tip=mix(body*1.10,body*.72,smoothstep(.45,1.,vWN.y)*smoothstep(.0,.35,.5-lum)*.8);
 vec3 fc=mix(under*${me?'.80':'1.05'},body,smoothstep(${me?'.10,.55':'.0,.42'},vSh)); fc=mix(fc,tip,smoothstep(.60,1.,vSh)); diffuseColor.rgb=fc*tone; gSn=0.;
 ${me?`diffuseColor.rgb*=1.-.45*uPW; { float nz=texture2D(uDet,vB.xz*2.3+vB.y*1.7).a*.6+texture2D(uDet,vB.zy*6.1).b*.4; gSn=smoothstep(.62,.80,uPS*(.55+.55*smoothstep(-.1,.8,vUp)+.35*smoothstep(.17,.25,vB.z))+nz*.42)*smoothstep(.25,.7,vSh+.35*uPS); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.88,.92,.99),gSn); }`:''} }`,
    emis:`{ vec3 v=normalize(vFV); float rim=pow(max(0.,1.-abs(dot(normalize(vVN),v))),2.2); float tl=pow(max(dot(v,uSunV),0.),1.5); totalEmissiveRadiance+=(diffuseColor.rgb*.85+.10)*uSunCol*uSunI*rim*tl*(.2+vSh)*1.7; totalEmissiveRadiance+=diffuseColor.rgb*uSkyCol*rim*.12; }`,
    post:`{ vec3 v=-normalize(vFV),T=normalize(vTg),L=uSunV,H=normalize(L+v); float th=dot(T,H),sn=sqrt(max(0.,1.-th*th)); float lit=clamp(dot(reflectedLight.directDiffuse,vec3(.34))*3.2/max(.05,dot(diffuseColor.rgb,vec3(.34))),0.,1.5); float sp=pow(sn,${me?'mix(26.,70.,uPW)':'26.'})*vSh*lit; outgoingLight+=(vec3(.10)+diffuseColor.rgb*.32)*directionalLights[0].color*sp*${me?'mix(.16,.38,uPW)':'.15'}*(1.-gSn); outgoingLight*=mix(${me?'.70':'.84'},1.04,smoothstep(0.,.8,vSh)); }`});
  m.defines=Object.assign(m.defines||{},{});
  return furMats[key]=m;}
let skinMat,skinMe,glossMat;
const gloss=()=>glossMat||(glossMat=mat({vertexColors:true},{post:`{ vec3 n=normalize(normal),v=normalize(vFV),r=reflect(v,n); outgoingLight+=uSkyCol*(.02+.16*pow(1.-abs(dot(n,v)),4.)); outgoingLight+=vec3(1.)*pow(max(dot(r,normalize(vec3(.35,.75,.55))),0.),60.)*.7; outgoingLight+=uSunCol*uSunI*pow(max(dot(r,uSunV),0.),60.)*3.; }`}));
let eyeM_;const eyeMat=()=>eyeM_||(eyeM_=mat({vertexColors:true},{post:`{ vec3 n=normalize(normal),v=normalize(vFV),r=reflect(v,n); float lm=dot(vColor.rgb,vec3(.34)); float cat=step(.55,lm); float f=.03+.35*pow(max(0.,1.-abs(dot(n,v))),3.); outgoingLight=vColor.rgb*(.55+.75*clamp(dot(uSkyCol,vec3(.4)),0.,1.))*mix(1.35,1.,cat)*mix(1.,2.2,cat); vec3 rw=(vec4(r,0.)*viewMatrix).xyz; outgoingLight+=uSkyCol*f*smoothstep(-.1,.5,rw.y)*(1.-cat); outgoingLight+=uSunCol*uSunI*pow(max(dot(r,uSunV),0.),90.)*3.; }`}));
const _t1=V(0,0,0),_t2=V(0,0,0);

/* the open grin: a real tongue, a few teeth, and a dark mouth where the jaw pulls away from the muzzle */
let tongueM;const tongueMat=()=>tongueM||(tongueM=mat({vertexColors:true,side:T.DoubleSide},{post:`{ vec3 n=normalize(normal),v=normalize(vFV),r=reflect(v,n); outgoingLight+=vec3(.9)*pow(max(dot(r,normalize(vec3(.25,.8,.55))),0.),34.)*.28; }`}));
U.uGrin={value:new T.Vector4(0,0,1,0)}; // head y, head z, head size, how open
const GRIN_V='varying float vJw;',GRIN_F='uniform vec4 uGrin;float grin(vec3 p){vec3 g=vec3(abs(p.x),p.y-uGrin.x,p.z-uGrin.y)/uGrin.z;float c=pow(abs(vJw-.5)/.5,2.)*.010;return min(min(.037-c-g.x,(g.z-.050-c)*.8),g.y+.021);}',GRIN_A=`vJw=0.;
 #ifdef USE_SKINNING
  vJw=dot(skinWeight,vec4(1.)-step(.5,abs(skinIndex-vec4(4.))));
 #endif
`;
/* everything under the lip line belongs to the jaw, so the chin really drops */
function jawWeights(g,S){const P=g.attributes.position,I=g.attributes.skinIndex,W0=g.attributes.skinWeight;for(let i=0;i<P.count;i++){const y=(P.getY(i)-S.hy)/S.hs,z=(P.getZ(i)-S.hz)/S.hs;if(z<.022||y>.01||y<-.05)continue;const line=-.0075+.011*smooth(.085,.045,z),a=smooth(line+.0055,line-.0055,y)*smooth(.026,.050,z),idx=[I.getX(i),I.getY(i),I.getZ(i),I.getW(i)],w=[W0.getX(i),W0.getY(i),W0.getZ(i),W0.getW(i)];
    const front=smooth(.040,.060,z)*smooth(.052,.034,Math.abs(P.getX(i))/S.hs);let j=idx.findIndex((b,k)=>b===B.jaw&&w[k]>0),old=j>=0?w[j]:0;const want=lerp(old,a,front);if(j<0){j=0;for(let k=1;k<4;k++)if(w[k]<w[j])j=k;w[j]=0;idx[j]=B.jaw;}w[j]=0;let s=w[0]+w[1]+w[2]+w[3];if(s<1e-4){const h=(j+1)%4;idx[h]=B.head;w[h]=1;s=1;}for(let k=0;k<4;k++)w[k]=w[k]/s*(1-want);w[j]=want;I.setXYZW(i,...idx);W0.setXYZW(i,...w);}}
function shibaGrin(D,hs,put){const wd0=.0172,len=.064,g=new T.PlaneGeometry(wd0*2*hs,len*hs,12,20).rotateX(-PI/2),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const t=.5+p.getZ(i)/(len*hs),u=p.getX(i)/(wd0*hs),w=Math.sqrt(Math.max(0,1-Math.pow(Math.max(0,(t-.60)/.40),4))),ov=Math.max(0,t-.72);p.setXYZ(i,p.getX(i)*(.78+.34*t)*w,(.0045*u*u*(1-t*.55)-.0010*(1-Math.abs(u))*(1-t)-ov*ov*.20+ov*.016)*hs,(t-.5)*len*hs*(1-ov*.16));}
  g.computeVertexNormals();const q0=g.toNonIndexed(),P0=q0.attributes.position,c=new Float32Array(P0.count*3),a=lin('#e2707f'),b=lin('#b84a5e');for(let i=0;i<P0.count;i++)c.set(mix3(b,a,smooth(0,.0034*hs,Math.abs(P0.getX(i)))),i*3);q0.setAttribute('color',new T.BufferAttribute(c,3));D.tongue.geometry.dispose();D.tongue.geometry=q0;D.tongue.material=tongueMat();
  const cone=(x,y,z,r,h,dn)=>geo(new T.ConeGeometry(r*hs,h*hs,8),{x:x*hs,y:y*hs,z:z*hs,rx:dn?PI:0,c:'#f6efdf'}),lo=[],up=[];
  for(const e of[-1,1]){lo.push(cone(e*.0092,.0045,.0560,.0021,.0090),cone(e*.0128,.0052,.0455,.0026,.0060),cone(e*.0150,.0068,.0365,.0028,.0062));for(let k=0;k<3;k++)lo.push(cone(e*(.0014+k*.0027),.0030,.0622-k*k*.0010,.0014,.0042));up.push(cone(e*.0120,-.0095,.0965,.0024,.0105,1),cone(e*.0168,-.0070,.0820,.0028,.0068,1),cone(e*.0195,-.0050,.0700,.0028,.0060,1));}
  D.teethL=put(merge(lo),D.b[B.jaw],0,0,0);D.teethU=put(merge(up),D.b[B.head],0,0,0);D.teethL.visible=D.teethU.visible=false;}

class Dog{
  constructor(spec,opt={}){
    this.spec=spec;const S=this.S=dogShape(spec.shape);const size=spec.size||1;this.size=size;
    const g=this.geo=meshSkin(S,opt.h||.0165,spec.paint);
    const bones=[];for(let i=0;i<21;i++){const b=new T.Bone(),p=S.jp[i],q0=PARENT[i]>=0?S.jp[PARENT[i]]:[0,0,0];b.position.set(p[0]-q0[0],p[1]-q0[1],p[2]-q0[2]);b.userData.p=b.position.clone();bones.push(b);if(PARENT[i]>=0)bones[PARENT[i]].add(b);}
    this.b=bones;this.root=new T.Group();this.inner=new T.Group();this.inner.scale.setScalar(size);this.root.add(this.inner);
    skinMat=skinMat||mat({vertexColors:true},{frag:'diffuseColor.rgb*=.80;',emis:`{ vec3 v=normalize(vFV); totalEmissiveRadiance+=diffuseColor.rgb*uSunCol*uSunI*.22*pow(1.-abs(dot(normalize(vNormal),v)),2.)*max(dot(v,uSunV),0.); }`});
    if(spec.me)jawWeights(g,S);if(spec.me){skinMe=skinMe||mat({vertexColors:true,side:T.DoubleSide},{vpars:GRIN_V,vert:GRIN_A,fpars:GRIN_V+GRIN_F,frag:`diffuseColor.rgb*=.80; if(uGrin.w>.15){ float gd=grin(vOP); if(gd>.0&&vJw>.10&&vJw<.90)discard; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.030,.018,.018),smoothstep(.0,.04,vJw)*smoothstep(1.,.96,vJw)*smoothstep(-.007,-.002,gd)); } if(!gl_FrontFacing)diffuseColor.rgb=vec3(.070,.014,.018);`,emis:`{ vec3 v=normalize(vFV); totalEmissiveRadiance+=diffuseColor.rgb*uSunCol*uSunI*.22*pow(1.-abs(dot(normalize(vNormal),v)),2.)*max(dot(v,uSunV),0.); }`});}
    this.inner.add(bones[0]);this.inner.updateMatrixWorld(true);const sk=new T.Skeleton(bones);this.sk=sk;
    const mk=(ge,m)=>{const s=new T.SkinnedMesh(ge,m);s.frustumCulled=false;s.bind(sk,new T.Matrix4());this.inner.add(s);return s;};
    // geometry is in model units while bones carry the size, so bind with bones measured at unit scale
    this.inner.scale.setScalar(1);this.inner.updateMatrixWorld(true);sk.calculateInverses();this.inner.scale.setScalar(size);
    this.skin=mk(g,spec.me?skinMe:skinMat);this.skin.castShadow=true;this.skin.receiveShadow=true;
    const shells=opt.fur||0;if(shells){const fg=new T.InstancedBufferGeometry();const fm=opt.fh?meshSkin(S,opt.fh,spec.paint):g;if(spec.me&&fm!==g)jawWeights(fm,S);for(const k in fm.attributes)fg.setAttribute(k,fm.attributes[k]);fg.setIndex(fm.index);const a=new Float32Array(shells);for(let i=0;i<shells;i++)a[i]=(i+1)/shells;fg.setAttribute('aShell',new T.InstancedBufferAttribute(a,1));fg.instanceCount=shells;this.fur=mk(fg,furMat(0,(spec.dens||175),spec.me?1:0));this.fur.receiveShadow=true;}
    this.face(spec,S);this.gear=[];if(!G.blob){const t=canvasTex(64,64,(g,w)=>{const a=g.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'rgba(0,0,0,1)');a.addColorStop(.45,'rgba(0,0,0,.55)');a.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=a;g.fillRect(0,0,w,w);});M.blob=new T.MeshBasicMaterial({map:t,color:'#000',transparent:true,opacity:.5,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});G.blob=new T.PlaneGeometry(1,1).rotateX(-PI/2);}
    this.sh=new T.Mesh(G.blob,M.blob);this.sh.scale.set(.42*size,1,.86*size*(spec.shape.len||1));this.sh.position.y=.012;this.sh.renderOrder=2;this.root.add(this.sh);
    // leg measurements
    this.legs=[['FLu',1,0],['FRu',1,1],['BLu',0,0],['BRu',0,1]].map(([n,f,s])=>{const i=B[n],a=S.jp[i],b=S.jp[i+1],c=S.jp[i+2],par=S.jp[f?B.chest:B.hips],l={i,f,s,off:[a[1]-par[1],a[2]-par[2]],L1:hyp(b[1]-a[1],b[2]-a[2]),L2:hyp(c[1]-b[1],c[2]-b[2]),a1:Math.atan2(b[2]-a[2],b[1]-a[1]),a2:Math.atan2(c[2]-b[2],c[1]-b[1]),px:c[0],pz:f?c[2]:c[2],h:c[1],v:[-c[1]+.0,0]};return l;});
    this.x=0;this.z=0;this.y=0;this.yaw=0;this.speed=0;this.ph=Math.random();this.t=Math.random()*9;this.w={sit:0,sniff:0,bow:0,dig:0,lift:0,shake:0,lie:0,low:0,roll:0,pan:0,buried:0,scream:0,brake:0,dive:0,tilt:0,bonk:0,hdig:0,wdig:0,snoot:0,groll:0,curl:0};this.dgP=0;this.act='';this.actT=0;this.sniffH=0;
    this.look=null;this.nY=0;this.nP=0;this.hR=0;this.jaw=0;this.mood=.5;this.vy=0;this.air=0;this.blink=2;this.ear=[0,0];this.earT=1;this.spin=0;this.turn=0;this.wagP=0;this.sq=0;this.pant=0;this.bark=0;this.stepCb=null;this.lean=0;this.gal=0;
  }
  face(spec,S){const H=this.b[B.head],hs=S.hs,put=(g,par,x,y,z)=>{const m=new T.Mesh(g,gloss());m.position.set(x,y,z);m.castShadow=false;par.add(m);return m;},jp=S.jp;
    const surf=(x,y,z,dx,dy,dz)=>{for(let i=0;i<60;i++){const d=sdAll(S.pr,x,y,z);if(d>-.0008)break;x+=dx*Math.max(.001,-d*.8);y+=dy*Math.max(.001,-d*.8);z+=dz*Math.max(.001,-d*.8);}return[x,y,z];};
    this.eyes=[];const sh=S.shiba,es=(spec.eye||1)*hs*(sh?1.06:1);for(const e of[1,-1]){const p=sh?surf(e*.0345*hs,S.hy+.0375*hs,S.hz+.010*hs,e*.10,.0,.995):surf(e*.0345*hs,S.hy+.043*hs,S.hz+.02*hs,e*.06,.0,.998);
      const iris=spec.eyeC||(sh?'#4a230f':'#3a1c0c');
      const g=sh?merge([sph(.0128*es,{sz:.44,sy:.86,c:'#080504'},20,14),sph(.0098*es,{sz:.50,sy:.96,z:.0016*es,c:iris},20,14),sph(.0052*es,{sz:.60,z:.0038*es,c:'#050303'},14,10),sph(.0046*es,{sx:2.1,sy:.20,sz:.34,x:e*.0155*es,y:.0010*es,z:-.0022*es,rz:-e*.10,c:'#0b0706'},10,6),sph(.0040*es,{sx:1.5,sy:.42,sz:.40,x:-e*.0128*es,y:-.0022*es,z:-.0004*es,rz:e*.35,c:'#0b0706'},10,6),sph(.0026*es,{x:.0030*es,y:.0036*es,z:.0062*es,sz:.4,c:'#ffffff'},8,6),sph(.0011*es,{x:-.0034*es,y:-.0032*es,z:.0062*es,sz:.4,c:'#d8c4b4'},6,5)]):merge([sph(.0128*es,{sz:.52,sy:.90,c:'#070403'},18,12),sph(.0100*es,{sz:.52,sy:.98,z:.0019*es,c:iris},18,12),sph((sh?.0076:.0066)*es,{sz:.55,z:.0036*es,sy:sh?1.12:1,c:'#030202'},14,10),geo(new T.TorusGeometry(.0122*es,.0019*es,7,26),{sy:.86,z:.0004*es,c:'#0a0504'}),
        sph((sh?.0025:.0030)*es,{x:.0032*es,y:.0044*es,z:.0066*es,sz:.4,c:'#ffffff'},8,6),sph(.0013*es,{x:-.0040*es,y:-.0036*es,z:.0070*es,sz:.4,c:'#d8c4b4'},6,5)]);
      const m=put(g,H,p[0]-jp[B.head][0],p[1]-jp[B.head][1],p[2]-jp[B.head][2]);m.material=eyeMat();m.rotation.set(-.10,e*(sh?.46:.42),e*(sh?.05:.24));if(sh)m.scale.set(1.08,1,1);m.userData.sy=1;m.userData.rz=m.rotation.z;m.userData.e=e;this.eyes.push(m);}
    // nose: a soft triangle with real nostrils
    const nz=S.hz+(sh?.1275:S.sl+.0255)*hs,nk=sh?1.04:1,NC=spec.noseC||(sh?'#1d1514':'#14100f');const nose=merge([...(sh?[sph(.0094*hs*nk,{y:.0002*hs,z:.0050*hs,sy:.62,sz:.64,c:spec.noseC||'#3d2826'},14,10)]:[]),sph(.0150*hs*nk,{sx:1.08,sy:.70,sz:.70,y:.002*hs,c:NC},18,12),sph(.0098*hs*nk,{y:-.0062*hs,sx:.86,sy:.8,sz:.86,c:NC},14,10),...[1,-1].map(e=>sph(.0088*hs*nk,{x:e*.0078*hs*nk,y:-.0012*hs,z:.0018*hs,sy:.82,sz:.85,c:NC},12,9)),...[1,-1].map(e=>sph(.0034*hs*nk,{x:e*.0072*hs*nk,y:-.0024*hs,z:.0088*hs*nk,sx:1.25,sz:.5,rz:e*.5,c:'#020101'},8,6)),box(.0012*hs,.0085*hs,.002*hs,{y:-.0085*hs,z:.0070*hs*nk,c:'#050303'})]);
    this.nose=put(nose,H,0,S.hy+(sh?.0165:.019)*hs-jp[B.head][1],nz-jp[B.head][2]);this.nose.userData.wet=1;
    // smile
    const pts=[];for(const[y,z]of sh?[[.0035,.0130],[-.0035,.0095],[-.0060,.0030],[-.0050,-.007],[.0000,-.0175],[.0075,-.0270]]:[[.004,.020],[-.006,.012],[-.0095,-.004],[-.008,-.03],[-.001,-.05]])pts.push([y,z]);const g=[];for(const e of[1,-1]){const P=pts.map(([y,z],i)=>{const wy=S.hy+(y+.002)*hs,wz=S.hz+(S.sl+z)*hs;if(i===0)return V(0,wy-jp[3][1],wz+(sh?.0085:.004)*hs-jp[3][2]);let x=e*.002;for(let k=0;k<60&&sdAll(S.pr,x,wy,wz)<-.0004;k++)x+=e*.001;return V(x*(sh?1.01:1.01)+(sh?e*.0013:0)-jp[3][0],wy-jp[3][1],wz-jp[3][2]);});g.push(geo(new T.TubeGeometry(new T.CatmullRomCurve3(P),18,(sh?.0017:.0019)*hs,6),{c:'#120806'}));}
    put(merge(g),H,0,0,0);
    this.tongue=put(merge([sph(.014*hs,{sx:.85,sy:.22,sz:1.9,c:'#e8707c'},14,9)]),this.b[B.jaw],0,(S.shiba?.0125:.0085)*hs,(S.sl-.045)*hs);this.tongue.visible=false;if(sh&&spec.me){shibaGrin(this,hs,put);U.uGrin.value.set(S.hy,S.hz,hs,0);}
    this.mouth=new T.Group();this.mouth.position.set(0,-.004*hs,(S.sl-.028)*hs);this.b[B.jaw].add(this.mouth);}
  /* harness, bandana, leash ring */
  dress(cBand,cScarf){for(const m of this.gear){m.parent.remove(m);m.geometry.dispose();}this.gear=[];const S=this.S;
    const ring=(bone,c,tilt,w,off,cc,tri)=>{const P=[],I=[],n=40,j=S.jp[bone],ct=Math.cos(tilt),st=Math.sin(tilt);for(let i=0;i<=n;i++){const a=i/n*TAU,dx=Math.sin(a),dv=-Math.cos(a);/* v axis in tilted plane */const dy=dv*ct,dz=dv*st;let r=.03;for(let k=0;k<80;k++){const d=sdAll(S.pr,c[0]+dx*r,c[1]+dy*r,c[2]+dz*r);if(d>-.0005)break;r+=Math.max(.0008,-d*.7);if(r>.16)break;}
        const front=tri?Math.pow(Math.max(0,1-Math.abs(angD(PI*0,a))/1.15),1):0,oo=tri?off+front*.012:off*(1-(bone===B.neck?0:.6)*smooth(-.35,-.9,dy));const px=c[0]+dx*(r+oo),py=c[1]+dy*(r+oo),pz=c[2]+dz*(r+oo),ax=[0,-st,ct];const lo=-w-(tri?front*.085:0),hi=w;
        for(const[s,o2]of[[lo,0],[lo*.5,.0025],[hi,0]])P.push(px+dx*o2-j[0],py+ax[1]*-s*(tri?-1:1)+dy*o2-(tri&&s<0?0:0)-j[1],pz+ax[2]*s*(tri?-.35:1)+dz*o2+(tri&&s<0?front*.03:0)-j[2]);
        if(i<n)for(let k=0;k<2;k++){const b=i*3+k;I.push(b,b+3,b+1,b+1,b+3,b+4);}}
      let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();paint(g,cc);const m=new T.Mesh(g,M.cloth);m.castShadow=true;m.receiveShadow=true;this.b[bone].add(m);this.gear.push(m);return m;};
    ring(B.chest,[0,.35+S.dy,.045*S.bl],-.06,.013,.0155,cBand);
    if(this.spec.me)wearOn(this,ring);if(cScarf)ring(B.neck,[0,S.ny+.03,S.nz+.03],-.80,.012,.024,cScarf,true);
    const rg=new T.Mesh(geo(new T.TorusGeometry(.011,.0028,6,12),{c:'#d8d8dc'}),gloss());rg.position.set(0,.355*0+(.35+S.dy+.098*S.g)-S.jp[1][1]+.022,.045*S.bl-S.jp[1][2]);this.b[B.chest].add(rg);this.gear.push(rg);this.ring=rg;}
  hop(v=2.1){if(this.air)return false;this.air=1;this.dove=false;this.vy=v;this.w.low=0;return true;}
  do(a,t){this.act=a;this.actT=t;}
  headPos(o){return this.nose.getWorldPosition(o||V(0,0,0));}
  shells(n){if(!this.fur||this.nSh===n)return;const g=this.fur.geometry,a=g.attributes.aShell;n=Math.min(n,a.count);for(let i=0;i<n;i++)a.array[i]=(i+1)/n;a.needsUpdate=true;g.instanceCount=n;this.nSh=n;}
  update(dt,vis=true){
    this.t+=dt;const S=this.S,b=this.b,w=this.w,t=this.t,sp=this.speed/this.size;if(this.actT>0){this.actT-=dt;if(this.actT<=0)this.act='';}
    for(const k in w)w[k]=damp(w[k],this.act===k||(k==='sit'&&this.act==='wave')||(k==='dive'&&this.air&&this.dove)||(k==='curl'&&this.act==='lie'&&this.lie2)?1:0,k==='sit'||k==='roll'?7:k==='buried'||k==='hdig'||k==='wdig'?16:k==='groll'?6:k==='curl'?2.5:9,dt);
    if(this.air){this.y+=this.vy*dt;this.vy-=9.4*dt;if(this.y<=0){this.y=0;this.air=0;this.vy=0;w.low=.9;this.landDove=this.dove;this.dove=false;if(this.landCb)this.landCb();}}
    this.root.position.set(this.x,this.gy=this.base??groundY(this.x,this.z),this.z);this.gyS=this.air&&this.base!=null?this.gy:damp(this.gyS??this.gy,this.gy,16,dt);this.root.position.y=this.gyS;this.root.rotation.y=this.yaw;
    if(!vis){this.root.visible=false;return;}this.root.visible=true;
    // gait: walk below ~1.5, trot to ~3.4, gallop above
    const tr=smooth(1.35,2.1,sp),gl=this.gal=damp(this.gal,smooth(3.5,4.3,sp),6,dt),mv=smooth(.03,.35,sp),k=S.k;
    const freq=lerp(lerp(1.15+sp*.75,1.9+sp*.28,tr),2.5+sp*.09,gl)/Math.pow(k,.35);const p0=this.ph;this.ph=(this.ph+freq*dt*mv)%1;
    if(this.stepCb&&mv>.3&&!this.air){const st=gl>.5?2:4;if(Math.floor(p0*st)!==Math.floor(this.ph*st))this.stepCb(sp);}
    const duty=lerp(lerp(.63,.5,tr),.36,gl),stride=Math.min(sp*duty/Math.max(freq,.1),.34*k*(1+gl*.45)),lift=lerp(lerp(.045,.07,tr),.09,gl)*k*mv;
    const offs=[lerp(lerp(.0,.0,tr),.52,gl),lerp(lerp(.5,.5,tr),.62,gl),lerp(lerp(.75,.5,tr),.0,gl),lerp(lerp(.25,0,tr),.1,gl)];
    const ph=this.ph*TAU,bob=lerp(Math.cos(ph*2)*.006*(1+tr*1.7),Math.sin(ph+1.2)*.028,gl)*mv,brt=Math.sin(t*2.1)*.5+.5;
    const airT=this.air?clamp(this.vy/2.1,-1,1):0;
    // body pose
    const sniffLow=w.sniff*(1-this.sniffH),dg=w.dig,hd1=w.hdig,wd1=w.wdig,snt=w.snoot,grl=w.groll,rl=Math.min(1,w.roll+grl),cu=w.curl,dP=this.dgP;
    let hy=S.jp[0][1]+bob+this.y/this.size,pitch=0,spine=0;
    hy-=w.sit*(S.jp[0][1]-.125)*1;pitch-=w.sit*.66;spine-=w.sit*.12;
    hy-=sniffLow*.022*k;pitch+=sniffLow*.17*k+w.sniff*.02;spine+=sniffLow*.12;
    hy+=w.bow*.012;pitch+=w.bow*.52;spine+=w.bow*.06;hy-=dg*.02;pitch+=dg*.24;spine+=dg*.1;
    hy+=hd1*(.006+Math.sin(dP*2)*.006)+snt*.014;pitch+=hd1*(.47+Math.sin(dP*2+1)*.03)+snt*.58-wd1*(.05+Math.sin(dP*2)*.03);spine+=hd1*.15+snt*.12-wd1*.06;
    hy-=w.lie*(S.jp[0][1]-.10);hy-=w.low*.075*k;pitch+=gl*Math.sin(ph+.3)*.13*mv;spine+=gl*Math.sin(ph-1.1)*.17*mv;pitch-=airT*.32*(this.air?1:0);
    hy-=w.lift*.012;hy-=(w.pan+w.brake)*(S.jp[0][1]-.105);pitch-=w.brake*.12;pitch-=w.scream*.12;spine-=w.scream*.12;
    const hipZ=S.jp[0][2]-w.bow*.03-w.sit*.02+w.sniff*.0,roll=Math.sin(ph)*.035*mv*(1-gl)*(1+tr*.0)+(w.lift*.16),shk=w.shake*Math.sin(t*46)*.42;
    b[0].position.set(0,hy,hipZ);b[0].rotation.set(pitch,Math.sin(ph)*.05*mv*(1-gl),roll+shk*.7+this.lean*.5);
    b[1].rotation.set(spine,-Math.sin(ph)*.06*mv*(1-gl)+clamp(this.turn*.12,-.3,.3),-roll*.8+shk*.5);
    b[0].rotation.y+=hd1*Math.sin(dP)*.05+wd1*Math.sin(dP)*.05;b[1].rotation.y+=-hd1*Math.sin(dP)*.07-wd1*Math.sin(dP)*.10+grl*Math.sin(t*5.6)*.42+cu*.55;b[0].rotation.y-=grl*Math.sin(t*5.6)*.30;b[1].scale.setScalar(1+brt*.008+(w.lie>.5?brt*.018:0));
    const cy=hy+S.jp[1][1]*0+((S.jp[1][1]-S.jp[0][1])*Math.cos(pitch)-(S.jp[1][2]-S.jp[0][2])*Math.sin(pitch)),cz=hipZ+((S.jp[1][1]-S.jp[0][1])*Math.sin(pitch)+(S.jp[1][2]-S.jp[0][2])*Math.cos(pitch));
    // legs
    this.legs.forEach((l,n)=>{const f=l.f,pa=f?pitch+spine:pitch,oy=l.off[0],oz=l.off[1],ry=(f?cy:hy)+oy*Math.cos(pa)-oz*Math.sin(pa),rz=(f?cz:hipZ)+oy*Math.sin(pa)+oz*Math.cos(pa);
      let u=(this.ph+offs[n])%1,ty=l.h,tz=l.pz,flex=0;
      if(mv>.01){let zz,yy=0;if(u<duty){zz=stride*(.5-u/duty);}else{const s=(u-duty)/(1-duty);zz=stride*(-.5+smooth(0,1,s));yy=Math.sin(s*PI)*lift;flex=Math.sin(s*PI)*(f?.9:.7)*mv;}tz+=zz*mv;ty+=yy;if(gl>.01)tz+=gl*(f?.03:.02);}
      if(this.air){ty+=(this.y/this.size)*(1)+.05*k-Math.max(0,airT)*.02;tz+=f?airT*.09+.03:-airT*.1-.02;flex=.55;}
      if(w.sit>.01){if(f){tz=lerp(tz,hipZ+.285*S.bl,w.sit);}else{tz=lerp(tz,hipZ+.07,w.sit);ty=lerp(ty,.028,w.sit);flex=lerp(flex,-1.28,w.sit);}}
      if(w.lie>.01){if(f){tz=lerp(tz,l.pz+.13,w.lie);ty=lerp(ty,.03,w.lie);flex=lerp(flex,-1.1,w.lie);}else{tz=lerp(tz,hipZ+.09,w.lie);ty=lerp(ty,.028,w.lie);flex=lerp(flex,-1.3,w.lie);}}
      if(w.pan+w.brake>.01){const k2=clamp(w.pan+w.brake);tz=lerp(tz,f?l.pz+.17:hipZ-.17*S.bl,k2);ty=lerp(ty,.03,k2);flex=lerp(flex,f?-1.2:1.25,k2);}
      if(w.roll>.01){ty+=w.roll*(.10+Math.sin(t*19+n*1.9)*.035);tz+=w.roll*Math.cos(t*19+n*1.9)*.05;flex+=w.roll*.6;}
      if(w.buried>.01){if(f){ty+=w.buried*.09;tz-=w.buried*.10;}else{ty+=w.buried*(.03+Math.max(0,Math.sin(t*24+l.s*PI))*.07);tz-=w.buried*(.06+Math.sin(t*24+l.s*PI)*.05);}}
      if(w.bow>.01&&f){tz+=w.bow*.13*S.bl;ty=lerp(ty,.035,w.bow);flex-=w.bow*1.0;}
      if(dg>.01&&f){const s=Math.sin(t*17+(l.s?PI:0));tz+=dg*(.04+s*.075);ty+=dg*Math.max(0,s+.2)*.06;flex+=dg*.5*Math.max(0,s);}
      if(hd1+wd1+snt>.01){const a=dP+(l.s?PI:0),c1=Math.cos(a),s1=Math.sin(a);if(f){tz+=hd1*(.085+s1*.088);ty+=hd1*(.010+Math.max(0,c1)*.070);flex+=hd1*(.15+.65*Math.max(0,c1));tz+=wd1*(.175+s1*.055);ty+=wd1*(.150+c1*.072);flex+=wd1*(.35+.4*c1);tz+=snt*.13*S.bl;ty=lerp(ty,.035,snt);flex-=snt*1.0;}else{tz-=(hd1+snt)*.035;tz-=wd1*.02;}}
      if(grl>.01){const a=t*7.5+n*1.9;ty+=grl*(.10+Math.sin(a)*.05);tz+=grl*(Math.cos(a)*.075+(f?.02:-.03));flex+=grl*(.5+.4*Math.sin(a+1));}
      if(w.lift>.01&&!f&&l.s===0){ty+=w.lift*.15*k;tz-=w.lift*.02;}
      if(this.act==='wave'&&f&&l.s===1){ty+=.16+Math.sin(t*9)*.025;tz+=.07;flex=.7;}
      let dy=ty-ry,dz=tz-rz;const D=clamp(hyp(dy,dz),Math.abs(l.L1-l.L2)+.004,l.L1+l.L2-.0015),ba=Math.atan2(dz,dy),al=Math.acos(clamp((l.L1*l.L1+D*D-l.L2*l.L2)/(2*l.L1*D),-1,1)),A1=ba+(f?al:-al),ky=ry+Math.cos(A1)*l.L1,kz=rz+Math.sin(A1)*l.L1,ey=ry+Math.cos(ba)*D,ez=rz+Math.sin(ba)*D,A2=Math.atan2(ez-kz,ey-ky);
      const d1=angD(l.a1,A1),d2=angD(l.a2,A2);b[l.i].rotation.x=d1-pa;b[l.i+1].rotation.x=d2-d1;b[l.i+2].rotation.x=flex-d2;
      b[l.i].rotation.z=(!f&&l.s===0?w.lift*1.05:0)+(l.s?-1:1)*(w.sit*(f?-.02:.16)+w.lie*(f?0:.25))-(f?0:0)-(roll*.6);});
    // neck + head: absolute angles so the head stays steady while the body works
    let tY=0,tP=0;if(this.look){const hx=this.look.x-this.x,hz=this.look.z-this.z,yw=angD(this.yaw,Math.atan2(hx,hz)),d=hyp(hx,hz);if(Math.abs(yw)<2.2){tY=clamp(yw,-1.15,1.15);tP=clamp(-Math.atan2((this.look.y??.4)-S.hy*this.size,Math.max(.25,d)),-.75,.6);}}
    else if(mv<.2&&!this.act)tY=Math.sin(t*.37)*.35+Math.sin(t*.83+1)*.2;
    this.nY=damp(this.nY,tY+clamp(this.turn*.22,-.5,.5),5,dt);this.nP=damp(this.nP,tP,5,dt);this.hR=damp(this.hR,this.tilt||0,6,dt);
    const sn=Math.sin(t*21)*.035*w.sniff,run=smooth(2.5,5,sp);
    let nk=this.nP*.35+mv*.10+run*.28-Math.cos(ph*2)*.03*mv+sniffLow*1.38+w.sniff*this.sniffH*.25+dg*1.0+w.bow*-.05-w.shake*0+w.lie*.1+gl*Math.sin(ph)*.1,hd=this.nP+mv*.03+sniffLow*.95+w.sniff*this.sniffH*.12+dg*.75-w.bow*.32-this.bark*.38+run*.04+sn-w.scream*.95-w.brake*.6+w.dive*.25+Math.sin(t*20)*w.bonk*.12;nk-=w.scream*.35+w.brake*.2;nk+=w.buried*.55;hd+=w.buried*.35;nk+=hd1*1.22+snt*1.38+wd1*.12+grl*.42+cu*.62;hd+=hd1*(.80+Math.sin(dP*2)*.05)+snt*(.86+Math.sin(t*16)*.06)+wd1*(.52+Math.sin(dP*2)*.05)+grl*(.62+Math.sin(t*5.6)*.16)+cu*.55;
    const pB=pitch+spine;b[2].rotation.set(nk-pB,this.nY*.45,shk*.6);b[3].rotation.set(hd-nk,this.nY*.6+(w.shake?Math.sin(t*46+1.2)*.5*w.shake:0)+Math.sin(t*3.3)*.14*w.sniff,this.hR+shk);
    b[2].position.copy(b[2].userData.p);b[2].position.y-=sniffLow*.028;b[2].position.z+=sniffLow*.03+snt*(.022+Math.sin(t*9)*.012);b[2].position.y-=(snt+hd1*.6)*.022;b[2].rotation.y+=-grl*Math.sin(t*5.6+.5)*.45+cu*.85+snt*Math.sin(t*6.5)*.16;b[3].rotation.y+=snt*Math.sin(t*6.5+.6)*.34-grl*Math.sin(t*5.6+.9)*.35+cu*.55;b[3].rotation.z+=snt*Math.sin(t*6.5)*.18;
    // mouth
    const pantW=clamp(this.pant*(.75+.25*Math.sin(t*15))*(1-w.sniff));this.bark=damp(this.bark,0,11,dt);this.jaw=damp(this.jaw,Math.max(pantW*(this.teethL?.50:.32),this.bark>.12?.5:0,w.scream*(.62+Math.sin(t*50)*.05),w.brake*.45,w.roll*.3,grl*(.30+(this.growl||0)*(.10+Math.sin(t*64)*.035)),this.holding?.13:0,dg*.0),22,dt);b[4].rotation.x=this.jaw;const tg=this.pant>.25&&!this.holding&&w.sniff<.3;this.tongue.visible=tg;if(this.teethL){const op=this.jaw>.10;this.teethL.visible=this.teethU.visible=op;U.uGrin.value.w=smooth(.06,.22,this.jaw);if(tg){const k=S.hs;this.tongue.position.set(0,(.0070+.0010*Math.sin(t*15))*k,(.0415+.0030*pantW)*k);this.tongue.rotation.x=-.02+.05*Math.sin(t*15);}}else if(tg){this.tongue.position.z=(S.sl-(S.shiba?.036:.045)+.012*pantW)*S.hs;this.tongue.rotation.x=.16+.1*Math.sin(t*15);}
    // ears lag behind the head, flatten at speed, twitch when idle
    this.earT-=dt;if(this.earT<0){this.earT=1.2+Math.random()*3.5;this.ear[Math.random()<.5?0:1]=1;}
    const fl_=this.spec.shape.ears==='flop'?.35:1;for(let i=0;i<2;i++){this.ear[i]=damp(this.ear[i],0,5,dt);const e=b[B.earL+i],s=i?-1:1;e.rotation.set(-run*.62-w.bow*.12-((this.earBack||0)+w.scream+w.brake*.8+w.dive)*.6+Math.sin(ph*2+1)*.06*mv+this.ear[i]*Math.sin(t*38)*.12,s*(this.ear[i]*.5+(this.earOut||0)),s*-(run*.18+this.ear[i]*.22+(this.earBack||0)*.35)*fl_+shk*.8);}
    // tail: speed and size of the wag is the mood
    const wa=(.10+this.mood*.42)*(1-w.lift*.7)+w.buried*.3+hd1*.42+snt*.85+wd1*.3-cu*.1*(this.mood>.3?1:0),wf=5.5+this.mood*10+w.buried*14+(hd1+snt)*13+wd1*8;this.wagP+=wf*dt;const wg=Math.sin(this.wagP)*wa,wg2=Math.sin(this.wagP-.9)*wa;b[7].rotation.set(-w.sit*.35+run*.12-w.sniff*.05,wg*.55,wg*.75+shk*.6);b[7].rotation.y+=cu*.9;b[8].rotation.set(Math.sin(ph*2)*.05*mv,wg2*.35,wg2*.55);b[0].rotation.y+=wg*.09*this.mood*(1-mv*.6);
    // eyes
    this.blink-=dt;if(this.blink<-.13)this.blink=1.6+Math.random()*3.6;const bl=this.blink<0||cu>.6?.12:1;this.sq=damp(this.sq,this.happyEyes||this.act==='roll'||this.act==='scream'||this.act==='groll'||this.act==='snoot'?1:0,9,dt);for(const e of this.eyes){e.scale.y=Math.min(bl,lerp(1,S.shiba?(this.act&&this.act!=='sit'?.40:.70):.24,this.sq))*(1-w.sniff*.25)*(e.userData.sy||1);if(S.shiba)e.rotation.z=lerp(e.userData.rz,-e.userData.e*(this.act&&this.act!=='sit'?.24:.10),Math.max(this.sq,bl<.5?.6:0));}
    {const I=this.inner,z=this.size;I.rotation.set(0,0,0);I.position.set(0,-(this.sink||0),0);
      if(rl>.003){const th=PI*rl+Math.sin(t*15)*.24*w.roll+Math.sin(t*5.6)*.40*grl,c=.33*S.k;I.rotation.z=th;I.position.x=Math.sin(th)*c*z;I.position.y+=(c-c*Math.cos(th)-.215*S.k*rl)*z;}
      const rx=w.buried*1.12+w.dive*clamp(.45-this.vy*.28,-.1,1.15);if(Math.abs(rx)>.003){const py=.12+w.dive*.2,pz=.15-w.dive*.13;I.rotation.x=rx;I.position.y+=(py-(py*Math.cos(rx)-pz*Math.sin(rx))-w.buried*.15)*z;I.position.z=(pz-(py*Math.sin(rx)+pz*Math.cos(rx)))*z;}
      this.sh.position.y=.012;}
    this.sh.visible=this.y<.6;
  }
}
/* leash: a little rope simulation from the harness to your hand */
class Leash{constructor(){this.n=22;this.p=[];for(let i=0;i<this.n;i++)this.p.push({x:0,y:0,z:0,ox:0,oy:0,oz:0});const seg=5,P=new Float32Array(this.n*seg*3),I=[];for(let i=0;i<this.n-1;i++)for(let j=0;j<seg;j++){const a=i*seg+j,b=i*seg+(j+1)%seg;I.push(a,b,a+seg,b,b+seg,a+seg);}
    this.g=new T.BufferGeometry();this.g.setAttribute('position',new T.BufferAttribute(P,3));this.g.setAttribute('normal',new T.BufferAttribute(new Float32Array(P.length),3));this.g.setIndex(I);paint(this.g,'#b3202a');this.m=new T.Mesh(this.g,M.cloth);this.m.frustumCulled=false;this.m.castShadow=true;scene.add(this.m);this.seg=seg;this.init=0;}
  update(dt,a,h,tight){const p=this.p,n=this.n,mx=(a.x+h.x)/2,mz=(a.z+h.z)/2,d=hyp(a.x-h.x,a.y-h.y,a.z-h.z);
    if(!this.init||hyp(this.sx-mx,this.sz-mz)>3){this.sx=mx;this.sz=mz;this.vx=this.vz=0;this.sag=.3;this.init=1;}
    const w=7,st=Math.min(dt,.05);for(const[k,v,m]of[['sx','vx',mx],['sz','vz',mz]]){const e=Math.exp(-w*st),u=this[k]-m,c=this[v]+w*u;this[k]=m+(u+c*st)*e;this[v]=(this[v]-w*c*st)*e;}
    this.sag=damp(this.sag,lerp(.30,.015,clamp(tight))*Math.min(1,d/2.2),5,st);const lx=clamp(this.sx-mx,-.3,.3),lz=clamp(this.sz-mz,-.3,.3);
    for(let i=0;i<n;i++){const t=i/(n-1),b=4*t*(1-t);p[i].x=lerp(a.x,h.x,t)+lx*b;p[i].y=Math.max(W.map.snow?.17:.02,lerp(a.y,h.y,t)-this.sag*b*(1.15-.3*t));p[i].z=lerp(a.z,h.z,t)+lz*b;}
    const P=this.g.attributes.position.array,N=this.g.attributes.normal.array;let k=0;for(let i=0;i<n;i++){const u=p[Math.max(0,i-1)],v=p[Math.min(n-1,i+1)];_t1.set(v.x-u.x,v.y-u.y,v.z-u.z).normalize();const sx=_t1.z,sz=-_t1.x,l=hyp(sx,sz)||1,ax=sx/l,az=sz/l;_t2.set(ax,0,az).cross(_t1);for(let j=0;j<this.seg;j++,k+=3){const c=Math.cos(j/this.seg*TAU),s=Math.sin(j/this.seg*TAU),nx=ax*c+_t2.x*s,ny=_t2.y*s,nz=az*c+_t2.z*s;N[k]=nx;N[k+1]=ny;N[k+2]=nz;const r=.0055;P[k]=p[i].x+nx*r;P[k+1]=p[i].y+ny*r;P[k+2]=p[i].z+nz*r;}}
    this.g.attributes.position.needsUpdate=true;this.g.attributes.normal.needsUpdate=true;}}

/* =====================================================================
   SOUND - all synthesized
   ===================================================================== */
const A={ctx:null};
function audioInit(){if(A.ctx){if(A.ctx.state==='suspended')A.ctx.resume();return;}
  try{const c=A.ctx=new(window.AudioContext||window.webkitAudioContext)();A.master=c.createGain();A.master.gain.value=save.sound?.9:0;const cp=c.createDynamicsCompressor();A.master.connect(cp);cp.connect(c.destination);
    const nb=A.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    const rv=A.rev=c.createConvolver(),ib=c.createBuffer(2,c.sampleRate*1.6,c.sampleRate);for(let k=0;k<2;k++){const e=ib.getChannelData(k);for(let i=0;i<e.length;i++)e[i]=(Math.random()*2-1)*Math.pow(1-i/e.length,3.2);}rv.buffer=ib;const rg=c.createGain();rg.gain.value=.22;rv.connect(rg);rg.connect(A.master);
    const loop=(type,f,q,g)=>{const s=c.createBufferSource();s.buffer=nb;s.loop=true;const fl=c.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const gn=c.createGain();gn.gain.value=g;s.connect(fl);fl.connect(gn);gn.connect(A.master);s.start(0,Math.random());return{g:gn.gain,f:fl.frequency};};
    A.wind=loop('lowpass',420,.4,0);A.traffic=loop('lowpass',130,.6,0);A.rain=loop('highpass',2600,.3,0);A.spr=loop('bandpass',5200,1.2,0);
    A.crk=c.createOscillator();A.crk.type='sine';A.crk.frequency.value=4350;const am=c.createGain();am.gain.value=0;const lfo=c.createOscillator();lfo.type='square';lfo.frequency.value=17;const lg=c.createGain();lg.gain.value=.5;const sl=c.createGain();sl.gain.value=0;A.crk.connect(am);lfo.connect(lg);lg.connect(am.gain);am.connect(sl);sl.connect(A.master);A.crk.start();lfo.start();A.crick=sl.gain;
    A.musicG=c.createGain();A.musicG.gain.value=save.music?.5:0;A.musicG.connect(A.master);A.musicG.connect(rv);A.nextNote=c.currentTime+2;A.nextBird=1;}catch(e){A.ctx=null;}}
function tone(f0,f1,t,v,type='sine',when=0,dst,att=.006){const c=A.ctx;if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=c.currentTime+when;o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),n+t);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+att);g.gain.exponentialRampToValueAtTime(.0004,n+t);o.connect(g);g.connect(dst||A.master);o.start(n);o.stop(n+t+.03);return g;}
function hiss(t,v,f,qq=1,type='bandpass',when=0,f2){const c=A.ctx;if(!c)return;const s=c.createBufferSource(),fl=c.createBiquadFilter(),g=c.createGain(),n=c.currentTime+when;s.buffer=A.noise;fl.type=type;fl.frequency.setValueAtTime(f,n);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,n+t);fl.Q.value=qq;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v,n+Math.min(.01,t*.2));g.gain.exponentialRampToValueAtTime(.0004,n+t);s.connect(fl);fl.connect(g);g.connect(A.master);s.start(n,Math.random()*1.5,t+.05);}
const sfx={
  step(s){const v=.035+Math.random()*.02;if(s==='grass')hiss(.07,v*.9,1500,.7,'bandpass');else if(s==='snow'){hiss(.13,v*1.9,2400,.9);hiss(.08,v,700,.8);}else{hiss(.028,v*1.4,3400,1.6);tone(210,110,.035,v*.6);}},
  jingle(v=.02){for(let i=0;i<3;i++){const f=5200+Math.random()*3200;tone(f,f*.99,.09+Math.random()*.1,v*(.5+Math.random()*.5),'sine',i*.022+Math.random()*.012);}},
  bark(p=1,v=.4){const c=A.ctx;if(!c)return;for(const[f0,f1,t,g,ty]of[[430,250,.13,.5,'sawtooth'],[640,360,.11,.25,'square']]){const o=c.createOscillator(),gn=c.createGain(),fl=c.createBiquadFilter(),n=c.currentTime;o.type=ty;o.frequency.setValueAtTime(f0*p*.75,n);o.frequency.linearRampToValueAtTime(f0*p*1.15,n+.03);o.frequency.exponentialRampToValueAtTime(f1*p,n+t);fl.type='bandpass';fl.Q.value=1.6;fl.frequency.setValueAtTime(700*p,n);fl.frequency.linearRampToValueAtTime(1500*p,n+.04);fl.frequency.linearRampToValueAtTime(600*p,n+t);gn.gain.setValueAtTime(0,n);gn.gain.linearRampToValueAtTime(v*g,n+.012);gn.gain.exponentialRampToValueAtTime(.001,n+t);o.connect(fl);fl.connect(gn);gn.connect(A.master);gn.connect(A.rev);o.start(n);o.stop(n+t+.02);}hiss(.07,v*.22,1700*p,1.2);},
  sniff(){for(let i=0;i<4;i++)hiss(.075,.11,1500,1.3,'bandpass',i*.16,2900);},
  hop(){tone(300,560,.13,.09,'triangle');},land(s){if(s==='snow'){hiss(.28,.17,1300,.6,'lowpass');}else hiss(.06,.08,500,.8);},
  chime(n=0){[0,4,7,12,16].slice(0,3+n).forEach((k,i)=>{const f=523.25*Math.pow(2,k/12);tone(f,f,.7,.10,'sine',i*.085,A.musicG&&A.master);tone(f*2,f*2,.35,.03,'sine',i*.085);});},
  pop(){tone(520,880,.07,.08,'sine');},dig(){hiss(.1,.13,700,.7);},shake(){for(let i=0;i<7;i++)hiss(.05,.10,900+i%2*700,.8,'bandpass',i*.075);},
  flap(){for(let i=0;i<9;i++)hiss(.04,.09*(1-i/11),900,.7,'bandpass',i*.062+Math.random()*.02);},meow(){tone(620,820,.12,.08,'triangle');tone(820,430,.38,.09,'triangle',.11);},chitter(){for(let i=0;i<6;i++)tone(2600+Math.random()*700,1900,.035,.05,'square',i*.06);},splash(){hiss(.35,.2,1200,.5,'lowpass',0,500);},
  whoosh(){hiss(.22,.10,700,.8,'bandpass',0,1900);},click(){hiss(.02,.2,3800,2);hiss(.02,.16,2600,2,'bandpass',.07);},bell(){for(let i=0;i<2;i++){tone(2100,2090,.5,.07,'sine',i*.18);tone(3300,3290,.35,.035,'sine',i*.18);}},beep(){tone(420,418,.14,.10,'square');tone(420,418,.2,.10,'square',.2);},creak(){tone(170,240,.16,.06,'sawtooth');},cute(){tone(700,1050,.16,.05,'sine');tone(1050,900,.14,.045,'sine',.15);},flop(){hiss(.14,.16,320,.6,'lowpass');},
  roll(s){for(let i=0;i<5;i++)hiss(.2,s==='snow'?.12:.07,s==='snow'?1500:2100,.6,'bandpass',i*.23);},howl(){tone(330,620,.5,.12,'triangle');tone(620,440,.9,.12,'triangle',.45);},
  scream(p=1){const c=A.ctx;if(!c)return;const n=c.currentTime,o=c.createOscillator(),o2=c.createOscillator(),lf=c.createOscillator(),lg=c.createGain(),f1=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='triangle';lf.frequency.value=13;lg.gain.value=38;lf.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);for(const q of[o,o2]){q.frequency.setValueAtTime(420*p,n);q.frequency.exponentialRampToValueAtTime(1080*p,n+.2);q.frequency.setValueAtTime(1080*p,n+.55);q.frequency.exponentialRampToValueAtTime(560*p,n+.98);q.connect(f1);}f1.type='bandpass';f1.Q.value=1.1;f1.frequency.setValueAtTime(900,n);f1.frequency.linearRampToValueAtTime(1900,n+.25);f1.frequency.linearRampToValueAtTime(1000,n+1);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.24,n+.06);g.gain.setValueAtTime(.24,n+.6);g.gain.exponentialRampToValueAtTime(.001,n+1);f1.connect(g);g.connect(A.master);g.connect(A.rev);for(const q of[o,o2,lf]){q.start(n);q.stop(n+1.05);}},
  paw(k,e){const v=.11+Math.random()*.04,p=e>0?1:.84;if(k==='door'){hiss(.10,v*1.5,1500*p,1.1,'bandpass',0,2600*p);tone(150*p,95,.05,.05);}else if(k==='wood'||k==='wicker')hiss(.075,v*1.25,2900*p,1.3,'bandpass',0,4300*p);else if(k==='tile')hiss(.06,v*1.2,4200*p,1.6,'bandpass',0,5600*p);else if(k==='rug')hiss(.085,v*1.1,1500*p,.9,'bandpass',0,2500*p);else{hiss(.09,v*1.25,820*p,.8,'bandpass',0,1500*p);hiss(.05,v*.7,260,.7,'lowpass');}},
  growl(p=1){const c=A.ctx;if(!c)return;const n=c.currentTime,T0=.55+Math.random()*.35,o=c.createOscillator(),o2=c.createOscillator(),lf=c.createOscillator(),lg=c.createGain(),am=c.createGain(),f=c.createBiquadFilter(),f2=c.createBiquadFilter(),g=c.createGain();o.type='sawtooth';o2.type='square';const b=92*p;for(const[q0,m]of[[o,1],[o2,1.507]]){q0.frequency.setValueAtTime(b*m,n);q0.frequency.linearRampToValueAtTime(b*m*(1.25+Math.random()*.5),n+T0*.45);q0.frequency.linearRampToValueAtTime(b*m*.85,n+T0);}lf.type='triangle';lf.frequency.setValueAtTime(24,n);lf.frequency.linearRampToValueAtTime(31,n+T0);lg.gain.value=.5;am.gain.value=.55;lf.connect(lg);lg.connect(am.gain);f.type='bandpass';f.Q.value=1.5;f.frequency.setValueAtTime(420,n);f.frequency.linearRampToValueAtTime(900*p,n+T0*.5);f.frequency.linearRampToValueAtTime(380,n+T0);f2.type='lowpass';f2.frequency.value=2300;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.34,n+.07);g.gain.setValueAtTime(.34,n+T0*.7);g.gain.exponentialRampToValueAtTime(.001,n+T0);o.connect(am);const o2g=c.createGain();o2g.gain.value=.35;o2.connect(o2g);o2g.connect(am);am.connect(f);f.connect(f2);f2.connect(g);g.connect(A.master);for(const q0 of[o,o2,lf]){q0.start(n);q0.stop(n+T0+.05);}hiss(T0*.8,.05,700,.8);},
  snuf(){hiss(.13,.14,900,1.1,'bandpass',0,1700);hiss(.09,.09,1300,1.1,'bandpass',.14,700);},huff(){hiss(.18,.13,1100,.8,'bandpass',0,520);},snore(){hiss(.75,.05,260,1.2,'bandpass',0,420);},drag(){hiss(.24,.10,340,.9,'bandpass',0,420);tone(88,76,.2,.04,'sawtooth');},thump(){tone(130,58,.14,.22,'sine');hiss(.06,.10,420,.7,'lowpass');},tap(){tone(420,260,.05,.09,'triangle');hiss(.03,.09,1800,1);},scrabble(){for(let i=0;i<6;i++)hiss(.035,.10,3000+Math.random()*1400,1.8,'bandpass',i*.045+Math.random()*.015);},
  vac(sad){tone(sad?520:660,sad?390:990,.16,.05,'square');tone(sad?390:880,sad?300:1320,.2,.045,'square',.17);},squeak(){tone(900,1750,.09,.13,'triangle');tone(1650,820,.13,.10,'triangle',.11);},crunch(){for(let i=0;i<4;i++)hiss(.045,.17,1700+Math.random()*900,1.2,'bandpass',i*.085);},crash(){hiss(.35,.26,2600,.6,'bandpass',0,900);for(let i=0;i<5;i++)tone(1200+Math.random()*1800,900,.12+Math.random()*.15,.05,'sine',i*.03+Math.random()*.05);tone(120,60,.18,.2);},
  bird(pan){const c=A.ctx;if(!c)return;const k=Math.random();const b=2300+Math.random()*1700;if(k<.4)for(let i=0;i<3+Math.random()*4;i++)tone(b*(1+.2*(i&1)),b*1.35,.07,.022,'sine',i*.11,A.rev);else if(k<.75)for(let i=0;i<2;i++)tone(b*1.4,b*.8,.24,.025,'sine',i*.32,A.rev);else for(let i=0;i<9;i++)tone(b*1.1,b*1.25,.03,.018,'sine',i*.045,A.rev);}
};
const SCALE=[0,2,4,7,9,12,14,16,19];let mStep=0,mLast=4;
function audioTick(dt){const c=A.ctx;if(!c)return;const n=U.uNight.value,rn=WX.rain,s=(p,v)=>p.setTargetAtTime(v,c.currentTime,.4);
  s(A.wind.g,.03+.035*U.uWind.value);s(A.traffic.g,.5*(A.carNear||0)+(W.map&&W.map.park?.09:.17+.05*Math.sin(U.uTime.value*.13)));s(A.rain.g,rn*.05);s(A.crick,n*(1-rn)*(W.map&&W.map.snow?0:.0035));s(A.spr.g,W.nearSpr?.035*(.6+.4*Math.sin(U.uTime.value*18)):0);
  A.nextBird-=dt;if(A.nextBird<0){A.nextBird=(1.2+Math.random()*4)*(1+n*3+rn*2);sfx.bird();}
  // soft kalimba, pentatonic, lots of space
  if(save.music&&c.currentTime>A.nextNote){const beat=n>.5?.62:.5;A.nextNote=c.currentTime+beat*(Math.random()<.3?2:1);mStep++;if(Math.random()<.72){mLast=clamp(mLast+Math.round((Math.random()-.5)*4.4),0,8);const rt=[196,196,220,174.6][(mStep>>4)%4]*(n>.5?.84:1),f=rt*Math.pow(2,SCALE[mLast]/12);tone(f,f,1.7,.075,'sine',0,A.musicG,.004);tone(f*3,f*3,.18,.018,'sine',0,A.musicG,.002);if(mStep%8===0)tone(rt/2,rt/2,3,.08,'sine',0,A.musicG,.05);}}}
function buzz(ms){if(save.haptics&&navigator.vibrate)try{navigator.vibrate(ms);}catch(e){}}

/* =====================================================================
   PARTICLES, PRECIPITATION, PRINTS, SCENT
   ===================================================================== */
let parts,precip,prints,wisps,trailM;
function buildFX(){
  {const n=q.part,g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('aC',new T.BufferAttribute(new Float32Array(n*4),4));g.setAttribute('aS',new T.BufferAttribute(new Float32Array(n*3),3));
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:TEX.part},h:{value:800}},vertexShader:'attribute vec4 aC;attribute vec3 aS;varying vec4 c;varying vec2 s;uniform float h;void main(){c=aC;s=aS.yz;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=aS.x*h/-p.z;}',
      fragmentShader:'varying vec4 c;varying vec2 s;uniform sampler2D t;void main(){vec2 p=gl_PointCoord-.5;float a=s.y;p=mat2(cos(a),-sin(a),sin(a),cos(a))*p;if(max(abs(p.x),abs(p.y))>.5)discard;p+=.5;vec2 cell=vec2(mod(s.x,2.),floor(s.x/2.));vec2 uv=(vec2(p.x,p.y)+cell)*.5;uv.y=1.-uv.y;vec4 k=texture2D(t,uv);if(k.a*c.a<.01)discard;gl_FragColor=vec4(c.rgb,k.a*c.a);}'});
    const pt=new T.Points(g,m);pt.frustumCulled=false;pt.renderOrder=8;scene.add(pt);parts={pt,n,i:0,L:Array.from({length:n},()=>({l:0}))};}
  {const n=1400,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0],3));const o=new Float32Array(n*3);for(let i=0;i<o.length;i++)o[i]=Math.random();g.setAttribute('o',new T.InstancedBufferAttribute(o,3));g.instanceCount=n;
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{cam:{value:V(0,0,0)},uTime:U.uTime,snow:{value:0},a:{value:0},c:{value:col('#fff')}},vertexShader:`attribute vec3 o;uniform vec3 cam;uniform float uTime,snow;varying vec2 v;varying float f;void main(){vec3 S=vec3(16.,9.,16.);vec3 p=o*S;float sp=mix(9.5,1.05,snow)*(.8+.4*fract(o.x*17.));p.y-=uTime*sp;p.x+=mix(uTime*1.2,sin(uTime*.8+o.z*40.)*.6+uTime*.5,snow);p=mod(p-cam+S*.5,S)-S*.5+cam;vec4 q=viewMatrix*vec4(p,1.);vec2 e=position.xy;v=e*vec2(1.,2.)-vec2(0.,1.);f=smoothstep(8.,5.,length(q.xyz))*smoothstep(.5,1.6,-q.z);q.xy+=mix(vec2(e.x*.0045,e.y*.34),(e*vec2(1.,2.)-vec2(0.,1.))*(.006+.009*o.x),snow);gl_Position=projectionMatrix*q;}`,
      fragmentShader:'varying vec2 v;varying float f;uniform float a,snow;uniform vec3 c;void main(){float k=mix(1.-abs(v.y),smoothstep(1.,.2,length(v)),snow);gl_FragColor=vec4(c,k*f*a*mix(.32,.95,snow));}'});
    precip=new T.Mesh(g,m);precip.frustumCulled=false;precip.renderOrder=9;precip.visible=false;scene.add(precip);}
  {const t=canvasTex(64,64,g=>{g.fillStyle='#fff';const e=(x,y,a,b)=>{g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);g.fill();};e(32,42,13,10);e(13,27,6,8);e(25,15,6,8.5);e(39,15,6,8.5);e(51,27,6,8);});
    const m=mat({map:t,color:'#7d8ca8',transparent:true,depthWrite:false,opacity:.62,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});const im=new T.InstancedMesh(new T.PlaneGeometry(.085,.085).rotateX(-PI/2),m,260);im.frustumCulled=false;im.count=0;im.renderOrder=1;scene.add(im);prints={im,i:0,wet:0};}
  {// curls of scent above things worth sniffing
    const P=[],UV=[],n=26;for(let s=0;s<2;s++)for(let i=0;i<n;i++){const f=t=>{const a=t*5.2+s*PI,r=.05+.085*t;return[Math.cos(a)*r,.12+t*.72,Math.sin(a)*r];},a=f(i/n),b=f((i+1)/n),w=.02;for(const[p,u,e]of[[a,i/n,-1],[a,i/n,1],[b,(i+1)/n,1],[a,i/n,-1],[b,(i+1)/n,1],[b,(i+1)/n,-1]]){P.push(p[0],p[1]+e*w,p[2]);UV.push(u,e);}}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:U.uTime,ni:U.uNight},vertexShader:'varying vec2 v;varying vec3 c;varying float d;uniform float uTime;void main(){v=uv;c=instanceColor;vec3 p=position;float a=uTime*.8+instanceMatrix[3].x;p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;vec4 q=modelViewMatrix*instanceMatrix*vec4(p,1.);d=-q.z;gl_Position=projectionMatrix*q;}',
      fragmentShader:'varying vec2 v;varying vec3 c;varying float d;uniform float uTime,ni;void main(){float a=smoothstep(1.,.25,abs(v.y))*smoothstep(0.,.18,v.x)*smoothstep(1.,.45,v.x)*(.55+.45*sin(v.x*11.-uTime*3.4))*smoothstep(30.,14.,d);gl_FragColor=vec4(c*mix(1.5,1.15,ni),a*.8);}'});
    wisps=new T.InstancedMesh(g,m,64);wisps.instanceColor=new T.InstancedBufferAttribute(new Float32Array(192),3);wisps.frustumCulled=false;wisps.count=0;wisps.renderOrder=7;scene.add(wisps);}
  {const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:U.uTime,dog:U.uDog,c:{value:col('#b48cff')},s:{value:0},len:{value:1}},vertexShader:'attribute vec2 a;varying vec2 v;varying float d;varying float al;uniform vec3 dog;uniform float uTime;void main(){v=uv;al=a.x;vec3 p=position;float w=a.y;p.y+=sin(a.x*1.1+w*2.1+uTime*1.5)*.10;p.x+=sin(a.x*.9+w*2.7-uTime*.9)*.16;p.z+=cos(a.x*.8+w*1.9-uTime*1.1)*.16;d=length(p.xz-dog.xz);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
      fragmentShader:'varying vec2 v;varying float d;varying float al;uniform float uTime,s;uniform vec3 c;void main(){float a=smoothstep(1.,.0,abs(v.y));a*=a;a*=.35+.65*smoothstep(.2,1.,sin(al*.9-uTime*5.)*.5+.5);a*=smoothstep(20.,7.,d)*smoothstep(s-1.5,s+1.,al);gl_FragColor=vec4(c*(1.25+smoothstep(.6,0.,abs(v.y))*1.3),a);}'});
    trailM=new T.Mesh(new T.BufferGeometry(),m);trailM.frustumCulled=false;trailM.visible=false;trailM.renderOrder=7;scene.add(trailM);}
}
function emit(o){const p=parts.L[parts.i];parts.i=(parts.i+1)%parts.n;Object.assign(p,{x:0,y:0,z:0,vx:0,vy:0,vz:0,g:0,l:1,T:1,s:.06,cell:0,r:1,gg:1,b:1,a:1,rot:0,vr:0,dr:.6,gr:0},o);p.T=p.l;}
function burst(kind,x,y,z,n,o={}){for(let i=0;i<n;i++){const a=Math.random()*TAU,r=Math.random();if(kind==='heart')emit({x:x+Math.cos(a)*r*.16,y:y+r*.12,z:z+Math.sin(a)*r*.16,vx:Math.cos(a)*.18,vy:.45+r*.4,vz:Math.sin(a)*.18,l:1.1+r*.7,s:.075+r*.05,cell:1,r:2.1,gg:.30,b:.42,rot:(r-.5)*.6,...o});
    else if(kind==='spark')emit({x,y,z,vx:Math.cos(a)*(.4+r),vy:.5+Math.random()*1.3,vz:Math.sin(a)*(.4+r),g:-1.6,l:.6+r*.6,s:.05+r*.06,cell:2,r:2.6,gg:1.7,b:.55,vr:3,...o});
    else if(kind==='snow')emit({x:x+Math.cos(a)*.12,y:y+.03,z:z+Math.sin(a)*.12,vx:Math.cos(a)*(.4+r*1.1),vy:.7+Math.random()*1.5,vz:Math.sin(a)*(.4+r*1.1),g:-4.6,l:.55+r*.5,s:.02+r*.05,r:.85,gg:.9,b:1,a:.7,...o});
    else if(kind==='dust')emit({x:x+Math.cos(a)*.08,y:y+.03,z:z+Math.sin(a)*.08,vx:Math.cos(a)*.35*r,vy:.22+r*.3,vz:Math.sin(a)*.35*r,l:.5+r*.5,s:.10+r*.1,gr:.2,r:.30,gg:.25,b:.19,a:.13,...o});
    else if(kind==='fluff')emit({x:x+(r-.5)*.16,y:y+Math.random()*.05,z:z+(Math.random()-.5)*.16,vx:Math.cos(a)*.6*r,vy:.9+Math.random()*.9,vz:Math.sin(a)*.6*r,g:-1.5,dr:2.4,l:.9+r*.8,s:.022+r*.028,r:.95,gg:.93,b:.88,a:.75,...o});
    else if(kind==='water')emit({x:x+(r-.5)*.3,y:y+Math.random()*.2,z:z+(Math.random()-.5)*.3,vx:Math.cos(a)*(1+r*1.6),vy:.8+Math.random()*1.7,vz:Math.sin(a)*(1+r*1.6),g:-7,l:.4+r*.4,s:.022+r*.025,r:.8,gg:.92,b:1,a:.8,...o});
    else if(kind==='leaf')emit({x:x+Math.cos(a)*r*1.4,y:y+Math.random(),z:z+Math.sin(a)*r*1.4,vx:.3,vy:-.4,vz:Math.sin(a)*.3,l:3,s:.07,cell:3,vr:2,r:.3,gg:.42,b:.12,...o});}}
let glowF=null;
function fireflies(){const n=46,g=new T.BufferGeometry(),o=new Float32Array(n*3);for(let i=0;i<n*3;i++)o[i]=Math.random();g.setAttribute('position',new T.BufferAttribute(o,3));
  glowF=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{uTime:U.uTime,ce:{value:V(0,0,0)},k:{value:0},h:{value:800}},vertexShader:'uniform vec3 ce;uniform float uTime,h,k;varying float a;void main(){vec3 o=position;vec3 S=vec3(22.,1.7,22.);vec3 p=o*S;p.x+=sin(uTime*(.23+o.y*.3)+o.z*40.)*1.6;p.z+=cos(uTime*(.19+o.x*.3)+o.y*50.)*1.6;p.xz=mod(p.xz-ce.xz+S.xz*.5,S.xz)-S.xz*.5+ce.xz;p.y=.18+p.y*(.75+.25*sin(uTime*.7+o.x*30.));float b=sin(uTime*(.9+o.x)+o.z*60.);a=smoothstep(.15,.95,b)*k*smoothstep(11.,7.,length(p.xz-ce.xz));vec4 q=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(80.,.17*h/-q.z);}',
    fragmentShader:'varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=exp(-d*d*7.)*.55+smoothstep(.22,.05,d)*2.2;gl_FragColor=vec4(vec3(1.05,1.25,.32)*g*a*(1.-smoothstep(.8,1.,d)),1.);}'}));glowF.frustumCulled=false;glowF.renderOrder=8;scene.add(glowF);}
let breathT=0;
function airTick(dt){if(W.home)return;if(!glowF)fireflies();const u=glowF.material.uniforms,sn=W.map.snow,k=sn||WX.rain>.3?0:smooth(.55,.95,U.uNight.value);u.k.value=k;glowF.visible=k>.01;u.h.value=rtMain.height*.5/Math.tan(camera.fov*PI/360);u.ce.value.set(P.x,0,P.z);
  if(sn&&state!=='pause'&&(breathT-=dt)<0){breathT=P.speed>2.6?.55:1.7;const h=P.headPos(_t1);for(let i=0;i<4;i++)emit({x:h.x+Math.sin(P.yaw)*.04,y:h.y-.02,z:h.z+Math.cos(P.yaw)*.04,vx:Math.sin(P.yaw)*(.16+i*.05)+(Math.random()-.5)*.06,vy:.05+Math.random()*.06,vz:Math.cos(P.yaw)*(.16+i*.05)+(Math.random()-.5)*.06,l:.9+Math.random()*.5,s:.035,gr:.11,r:.9,gg:.94,b:1,a:.16});}}
function fxTick(dt){airTick(dt);const g=parts.pt.geometry,P=g.attributes.position.array,C=g.attributes.aC.array,S=g.attributes.aS.array;let n=0;for(const p of parts.L){if(p.l<=0)continue;p.l-=dt;p.vy+=p.g*dt;const k=Math.exp(-p.dr*dt);p.vx*=k;p.vz*=k;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.rot+=p.vr*dt;p.s+=p.gr*dt;if(p.y<.01&&p.g<0)p.l=0;const f=clamp(p.l/p.T);P[n*3]=p.x;P[n*3+1]=p.y;P[n*3+2]=p.z;C[n*4]=p.r;C[n*4+1]=p.gg;C[n*4+2]=p.b;C[n*4+3]=p.a*Math.min(1,f*2.2);S[n*3]=p.s;S[n*3+1]=p.cell;S[n*3+2]=p.rot;n++;}
  g.setDrawRange(0,n);for(const k of['position','aC','aS'])g.attributes[k].needsUpdate=true;W.halo.material.uniforms.h.value=W.halo.visible?rtMain.height*.5/Math.tan(camera.fov*PI/360):1;W.halo.visible=U.uNight.value>.03;parts.pt.material.uniforms.h.value=rtMain.height*.5/Math.tan(camera.fov*PI/360);
  const snow=W.map&&W.map.snow,a=snow?1:WX.rain;precip.visible=a>.02&&!W.home;precip.material.uniforms.snow.value=snow?1:0;precip.material.uniforms.a.value=a;precip.material.uniforms.cam.value.copy(camera.position);precip.material.uniforms.c.value.copy(U.uSkyCol.value).lerp(WHITE,snow?.6:.35).multiplyScalar(snow?1.15:1);}
function press(x,z,yaw,sx,sz,k,sh=0){if(trails)trails.stamp(x,z,yaw,sx,sz,k,sh);}
/* a dog ploughs: four paws and a chest */
function plough(d,dt){if(W.home)return;const sn=W.map.snow,s=d.size||1;if(d.air&&d.y>.12)return;const mv=(d._px===undefined)?9:hyp(d.x-d._px,d.z-d._pz);if(mv<.045&&!(d._pt>.4))  {d._pt=(d._pt||0)+dt;return;}d._pt=0;d._px=d.x;d._pz=d.z;const sy=Math.sin(d.yaw),cy=Math.cos(d.yaw),low=d.act==='lie'||d.act==='sit'||d.act==='roll'||d.act==='pan';
  if(sn){press(d.x+sy*.04*s,d.z+cy*.04*s,d.yaw,(low?.20:.115)*s,(low?.30:.24)*s,low?.92:.55);for(const e of[-1,1])for(const f of[-1,1])press(d.x+cy*.066*e*s+sy*f*.155*s,d.z-sy*.066*e*s+cy*f*.155*s,d.yaw,.046*s,.058*s,1,0);}
  else press(d.x,d.z,d.yaw,(low?.22:.12)*s,(low?.32:.20)*s,low?1:.75);}
function addPrint(x,z,yaw,s=1){if(W.map&&W.map.snow){if(s>2)press(x,z,yaw,.085*s,.105*s,1);return;}const p=prints;p.im.setMatrixAt(p.i,MX(x,.008+groundY(x,z)*0+(.0),z,yaw+PI,s));p.i=(p.i+1)%260;p.im.count=Math.max(p.im.count,p.i);p.im.instanceMatrix.needsUpdate=true;}

/* ---------- finding a way along the sidewalks ---------- */
const nav={};
function buildNav(){const h=2,ex=W.map.half,n=nav.n=Math.ceil(ex*2/h);nav.h=h;nav.o=-ex;nav.c=new Float32Array(n*n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=-ex+(i+.5)*h,z=-ex+(j+.5)*h,s=surface(x,z);let c=s==='path'?1:s==='road'?4.5:3;if(blocked(x,z,.45))c=1e6;if(W.pond&&!W.map.snow&&((x-W.pond.x)/(W.pond.rx+.5))**2+((z-W.pond.z)/(W.pond.ry+.5))**2<1)c=1e6;nav.c[j*n+i]=c;}}
function navFences(){const{n,h,o,c}=nav,seen=new Set();for(const a of W.col.values())for(const k of a){if(k.r||k.hd>.15||seen.has(k))continue;seen.add(k);for(let t=-1;t<=1;t+=.5){const x=k.x+k.c*k.hw*t,z=k.z-k.s*k.hw*t,i=Math.floor((x-o)/h),j=Math.floor((z-o)/h);if(i<0||j<0||i>=n||j>=n)continue;if(surface(o+(i+.5)*h,o+(j+.5)*h)!=='path')c[j*n+i]=1e6;}}}
function path(ax,az,bx,bz){const{n,h,o,c}=nav,ix=v=>clamp(Math.floor((v-o)/h),0,n-1),s=ix(az)*n+ix(ax),e=ix(bz)*n+ix(bx),ex=e%n,ez=e/n|0,G2=new Float32Array(n*n).fill(1e9),F=new Int32Array(n*n).fill(-1),H=[[0,s]];G2[s]=0;
  const push=v=>{let i=H.length;H.push(v);while(i>0){const p=(i-1)>>1;if(H[p][0]<=H[i][0])break;[H[p],H[i]]=[H[i],H[p]];i=p;}},pop=()=>{const r=H[0],l=H.pop();if(H.length){H[0]=l;let i=0;for(;;){let a=i*2+1,m=i;if(a<H.length&&H[a][0]<H[m][0])m=a;if(a+1<H.length&&H[a+1][0]<H[m][0])m=a+1;if(m===i)break;[H[m],H[i]]=[H[i],H[m]];i=m;}}return r;};
  let it=0;while(H.length&&it++<60000){const[,k]=pop();if(k===e)break;const x=k%n,z=k/n|0;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dz)continue;const a=x+dx,b=z+dz;if(a<0||b<0||a>=n||b>=n)continue;const k2=b*n+a,cc=k2===e?1:c[k2];if(cc>1e5)continue;const g=G2[k]+cc*(dx&&dz?1.414:1);if(g<G2[k2]){G2[k2]=g;F[k2]=k;push([g+hyp(a-ex,b-ez),k2]);}}}
  if(F[e]<0&&s!==e)return null;const p=[];for(let k=e;k>=0;k=F[k])p.push([o+(k%n+.5)*h,o+((k/n|0)+.5)*h]);p.reverse();p[0]=[ax,az];p[p.length-1]=[bx,bz];
  for(let r=0;r<3;r++)for(let i=1;i<p.length-1;i++){const x=(p[i-1][0]+p[i][0]*2+p[i+1][0])/4,z=(p[i-1][1]+p[i][1]*2+p[i+1][1])/4;if(!blocked(x,z,.35))p[i]=[x,z];}
  const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p,L,len:L[L.length-1]};}
function showTrail(tr,c){const P=[],UV=[],Aa=[];for(let w=0;w<3;w++)for(let i=0;i<tr.p.length-1;i++){const a=tr.p[i],b=tr.p[i+1],y=.24+w*.09,h=.024,sub=2;for(let k=0;k<sub;k++){const f=t=>[lerp(a[0],b[0],t),y,lerp(a[1],b[1],t),lerp(tr.L[i],tr.L[i+1],t)],u=f(k/sub),v=f((k+1)/sub);for(const[p,e]of[[u,-1],[u,1],[v,1],[u,-1],[v,1],[v,-1]]){P.push(p[0],p[1]+e*h,p[2]);UV.push(0,e);Aa.push(p[3],w);}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(UV,2));g.setAttribute('a',new T.Float32BufferAttribute(Aa,2));trailM.geometry.dispose();trailM.geometry=g;trailM.material.uniforms.c.value.set(c);trailM.material.uniforms.s.value=0;trailM.visible=true;}

/* =====================================================================
   NEIGHBORS: birds, butterflies, squirrels, cats, dogs, people
   ===================================================================== */
const Sh=(o)=>Object.assign({leg:.30},o);
const BREEDS={
  corgi:{size:.92,shape:Sh({leg:.165,len:1.12,girth:1.02,head:1.0,ears:'prick',tail:'stub',snout:1}),p:{c1:'#c9762f',c2:'#fbf4e6',blaze:1}},
  golden:{size:1.32,shape:Sh({leg:.31,len:1.06,girth:1.0,head:.95,snout:1.25,ears:'flop',tail:'plume',legT:1.1}),p:{c1:'#dba868',c2:'#f0d6a6',fur:.95}},
  dachshund:{size:.8,shape:Sh({leg:.13,len:1.38,girth:.86,head:.84,snout:1.4,ears:'flop',tail:'whip'}),p:{c1:'#4a2413',c2:'#a45a26',fur:.35}},
  poodle:{size:1.05,shape:Sh({leg:.34,len:.88,girth:1.0,head:.92,snout:1.25,ears:'flop',tail:'stub',legT:1.35}),p:{c1:'#e9e2d8',c2:'#f6f1ea',fur:1.5}},
  bulldog:{size:.95,shape:Sh({leg:.18,len:.9,girth:1.28,head:1.28,snout:.55,ears:'small',tail:'stub',legT:1.35,neck:.75}),p:{c1:'#d9b489',c2:'#fbf6ee',fur:.35,blaze:1}},
  husky:{size:1.25,eyeC:'#4aa3e0',shape:Sh({leg:.32,len:1.05,girth:.98,head:.98,snout:1.1,ears:'prick',tail:'curl',fluff:1}),p:{c1:'#4a4f58',c2:'#fafafa',mask:1,blaze:1}},
  pomeranian:{size:.62,shape:Sh({leg:.19,len:.85,girth:1.3,head:1.12,snout:.7,ears:'small',tail:'curl',fluff:1.25}),p:{c1:'#e08a3c',c2:'#fbe2bc',fur:1.7}},
  collie:{size:1.18,shape:Sh({leg:.31,len:1.05,girth:.92,head:.88,snout:1.3,ears:'small',tail:'plume'}),p:{c1:'#17181b',c2:'#fbfbf8',blaze:1,fur:1.25}},
  dane:{size:1.6,shape:Sh({leg:.40,len:1.05,girth:.86,head:.82,snout:1.35,ears:'flop',tail:'whip'}),p:{c1:'#7d8691',c2:'#8f98a2',fur:.3}},
  shiba:{size:1.05,shape:Sh({leg:.262,head:1.18,girth:1.08,len:.98,snout:.92,legT:1.1,shiba:1}),coat:'sesame'},
  cat:{size:.62,eye:1.25,eyeC:'#8fbf3a',noseC:'#d58a8a',shape:Sh({leg:.27,len:.95,girth:.74,head:.98,snout:.45,ears:'prick',tail:'cat',legT:.85}),p:{c1:'#2a2c30',c2:'#f5f3ee',blaze:0,fur:.5}},
  cat2:{size:.62,eye:1.25,eyeC:'#d9a520',noseC:'#d58a8a',shape:Sh({leg:.27,len:.95,girth:.78,head:.98,snout:.45,ears:'prick',tail:'cat',legT:.85}),p:{c1:'#d07a2c',c2:'#fbeedb',fur:.5}},
  raccoon:{size:.72,shape:Sh({leg:.19,len:.95,girth:1.15,head:1.02,snout:.85,ears:'small',tail:'cat',tailR:.034,legT:.9}),p:{c1:'#6d6a66',c2:'#d9d6d0',eyes:'#0c0b0b',rings:1,fur:1.1}},
  possum:{size:.62,noseC:'#e79aa0',shape:Sh({leg:.16,len:1.05,girth:1.05,head:.9,snout:1.35,ears:'small',tail:'whip',tailR:.012,legT:.8}),p:{c1:'#8b8a88',c2:'#f4f2ee',mask:1,earC:'#1c1a1a',fur:1.2}}};
const FRIENDS={"biscuit":{"n":"Biscuit","b":"corgi","d":"Polite. Likes a proper sniff hello, then a play bow.","likes":["sniff","cute"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"duke":{"n":"Duke","b":"golden","d":"All play. Two play bows and he is yours.","likes":["cute","cute"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"noodle":{"n":"Noodle","b":"dachshund","d":"Shy. Show your belly first so she feels safe.","likes":["roll","sniff"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"pepper":{"n":"Pepper","b":"poodle","d":"Fancy. A bow, then a graceful belly roll.","likes":["cute","roll"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"tank":{"n":"Tank","b":"bulldog","d":"Grumpy. Keep it cool: sniff, and sniff again. No screaming.","likes":["sniff","sniff"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"ziggy":{"n":"Ziggy","b":"husky","d":"Loud. Loves a scream-off. Scream twice.","likes":["scream","scream"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"lulu":{"n":"Lulu","b":"pomeranian","d":"Bouncy. Hop, hop, then a play bow.","likes":["jump","jump","cute"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"rocket":{"n":"Rocket","b":"collie","d":"Busy. A bounce to get his attention, then a roll.","likes":["jump","roll"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"hana":{"n":"Hana","b":"shiba","d":"A fellow Shiba. A quick scream, then a sniff. She gets it.","likes":["scream","sniff"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"bruno":{"n":"Bruno","b":"dane","d":"A gentle giant. Roll over, then a play bow.","likes":["roll","cute"],"own":null,"item":"favorite toy","icon":"🧸","mail":null,"hood":"park"},"pickles":{"n":"Pickles","b":"corgi","d":"Runs the fence line like it is a job. Sniff, then a bounce.","likes":["sniff","jump"],"own":"Mr. Okafor","item":"squeaky pickle","icon":"🥒","mail":["Pickles was here. Pickles is always here.","Pickles: SQUIRREL went up the big tree at 7:02.","Pickles: the mail lady gave me a biscuit. Jealous?"],"hood":"a"},"mango":{"n":"Mango","b":"golden","d":"The friendliest nose on the block. Play bow, then a belly roll.","likes":["cute","roll"],"own":"Priya","item":"tennis ball","icon":"🎾","mail":["Mango: hi!!! hi!!! have a great day!!!","Mango: I lost my tennis ball near here. If found, it is mine. Thank you!!!","Mango: I love everyone."],"hood":"a"},"otis":{"n":"Otis","b":"bulldog","d":"Not a morning dog. Not an afternoon dog. Two calm sniffs.","likes":["sniff","sniff"],"own":"Mrs. Delgado","item":"rope toy","icon":"🪢","mail":["Otis: Get off my lawn.","Otis: The cat is back. I am watching.","Otis: nap. nap. snack. nap."],"hood":"a"},"juniper":{"n":"Juniper","b":"husky","d":"Talks back. A scream, then a hop.","likes":["scream","jump"],"own":"Theo","item":"blue frisbee","icon":"🥏","mail":["Juniper: AWOOOOO (this means good morning)","Juniper: I can hear the ice cream truck from three streets away.","Juniper: Rain is just a bath you did not ask for."],"hood":"a"},"waffles":{"n":"Waffles","b":"dachshund","d":"Small and careful. Show your belly, then a bow.","likes":["roll","cute"],"own":"Grandpa Lou","item":"plush duck","icon":"🐤","mail":["Waffles: hello. sorry. hello.","Waffles: the leaves here are crunchy. 10 out of 10.","Waffles: I was very brave today."],"hood":"a"},"sergeant":{"n":"Sergeant","b":"collie","d":"Wants everyone in a neat line. Hop, roll, bow.","likes":["jump","roll","cute"],"own":"the Parkers","item":"chew bone","icon":"🦴","mail":["Sergeant: All neighbors accounted for. Except the cat.","Sergeant: Walk on the sidewalk, please.","Sergeant: I herded three pigeons today. A personal best."],"hood":"a"},"peanut":{"n":"Peanut","b":"pomeranian","d":"A fluffball on springs. Two hops.","likes":["jump","jump"],"own":"Ms. Harper","item":"squeaky mouse","icon":"🐭","mail":["Peanut: I am BIG. (I am small.)","Peanut: boing boing boing","Peanut: I barked at a leaf and it left. I win."],"hood":"b"},"bear":{"n":"Bear","b":"golden","d":"A big soft giant. Polite sniff, then a bow.","likes":["sniff","cute"],"own":"Coach Ray","item":"slobbery ball","icon":"⚾","mail":["Bear: Take it easy out there, little friend.","Bear: I carried a stick for 4 blocks. Very proud.","Bear: The kid at the corner house gives the best ear scratches."],"hood":"b"},"ginger":{"n":"Ginger","b":"shiba","d":"Another Shiba. Of course she wants a scream first.","likes":["scream","roll"],"own":"Mika","item":"sweet potato chew","icon":"🍠","mail":["Ginger: I refused to walk past this tree. It was worth it.","Ginger: AAAAAAA (normal Tuesday)","Ginger: Respect the Shiba Brake."],"hood":"b"},"biscotti":{"n":"Biscotti","b":"poodle","d":"Very fancy. Two bows and a graceful roll.","likes":["cute","cute","roll"],"own":"Mr. Bellamy","item":"ribbon ball","icon":"🎀","mail":["Biscotti: Freshly groomed. You may admire.","Biscotti: Mud is for other dogs.","Biscotti: I left my ribbon ball somewhere tragic."],"hood":"b"},"tater":{"n":"Tater","b":"corgi","d":"Thinks about snacks a lot. Sniff, then roll over.","likes":["sniff","roll"],"own":"the Nguyens","item":"plush tater tot","icon":"🥔","mail":["Tater: Crumb found here. Already eaten. Sorry.","Tater: The bakery smell is strong today.","Tater: I sat very nicely and got nothing. Unfair."],"hood":"b"},"luna":{"n":"Luna","b":"husky","d":"Sings at the moon, and at you. Hop, then scream.","likes":["jump","scream"],"own":"the Riveras","item":"glow-in-the-dark ball","icon":"🌕","mail":["Luna: The moon was SO round last night.","Luna: awoo? awoo.","Luna: Someone dropped their keys by here. They smell like coffee."],"hood":"b"}};
const HOODDOGS={park:['duke','lulu','rocket','hana','pepper','noodle','tank','ziggy']};
const COLORS={pickles:{c1:'#2a2320',c2:'#f4ecc0',blaze:1},juniper:{c1:'#9a6a5a',c2:'#f4f0ea',mask:1,blaze:1},waffles:{c1:'#3a2418',c2:'#b87a3a',fur:.35},sergeant:{c1:'#8a5a32',c2:'#f5f2ee',blaze:1,fur:1.25},bear:{c1:'#33241a',c2:'#5a4028',fur:1.1},luna:{c1:'#2a3040',c2:'#f2f2f2',mask:1,blaze:1},pepper:{c1:'#24282c',c2:'#30363a',fur:1.5},otis:{c1:'#c9a27a',c2:'#f5f0e8',fur:.35}};
const specCache={};
function specOf(b,coat,id){const k=b+(coat||'')+(id&&COLORS[id]?id:'');if(specCache[k])return specCache[k];const B0=BREEDS[b];return specCache[k]={...B0,paint:id&&COLORS[id]?breedPaint(COLORS[id]):B0.p?breedPaint(B0.p):shibaPaint(coat||B0.coat||'red')};}
let N={birds:[],flies:[],squirrels:[],dogs:[],cats:[],night:[],people:[]};
let birdM,wingM,flyM;
function buildCritters(){
  const bd=merge([sph(.055,{sx:.85,sy:.9,sz:1.45,c:'#8a7f76'},9,7),sph(.036,{y:.05,z:.06,c:'#5d5a60'},8,6),geo(new T.ConeGeometry(.010,.035,5),{y:.045,z:.108,rx:PI/2,c:'#d59a3a'}),box(.05,.012,.11,{y:.008,z:-.115,rx:.2,c:'#5d5650'}),sph(.005,{x:.03,y:.06,z:.08,c:'#000'},5,4),sph(.005,{x:-.03,y:.06,z:.08,c:'#000'},5,4),cyl(.004,.004,.05,4,{x:.018,y:-.065,c:'#c98540'}),cyl(.004,.004,.05,4,{x:-.018,y:-.065,c:'#c98540'}),sph(.042,{y:-.012,z:.03,sz:1.1,c:'#cdb9a4'},8,6)]);
  const wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute([0,0,.05,.17,0,.02,.13,0,-.05,0,0,.05,.13,0,-.05,0,0,-.05,.17,0,.02,.27,0,-.05,.13,0,-.05],3));wg.computeVertexNormals();paint(wg,'#6d655f');wg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(18),2));
  const vm=mat({vertexColors:true,side:T.DoubleSide},{});birdM=new T.InstancedMesh(bd,vm,16);wingM=new T.InstancedMesh(wg,vm,32);const fg=new T.BufferGeometry();fg.setAttribute('position',new T.Float32BufferAttribute([0,0,.03,.05,0,.045,.045,0,-.005,0,0,.03,.045,0,-.005,0,0,-.012,.0,0,-.004,.036,0,-.014,.028,0,-.04],3));fg.computeVertexNormals();flyM=new T.InstancedMesh(fg,mat({side:T.DoubleSide,color:'#fff'},{emis:'totalEmissiveRadiance+=diffuseColor.rgb*.25;'}),24);
  for(const m of[birdM,wingM,flyM]){m.frustumCulled=false;m.castShadow=m!==flyM;scene.add(m);}flyM.instanceColor=new T.InstancedBufferAttribute(new Float32Array(72),3);
  const sb=merge([sph(.05,{sx:.8,sy:.9,sz:1.35,y:.07,c:'#8c5a30'},9,7),sph(.034,{y:.115,z:.07,c:'#94612f'},9,7),sph(.018,{y:.105,z:.098,c:'#c9a27a'},7,5),sph(.034,{y:.055,z:.03,sz:1.1,c:'#e6d2b4'},8,6),geo(new T.ConeGeometry(.011,.03,5),{x:.018,y:.15,z:.06,c:'#6d4220'}),geo(new T.ConeGeometry(.011,.03,5),{x:-.018,y:.15,z:.06,c:'#6d4220'}),sph(.006,{x:.025,y:.123,z:.09,c:'#000'},5,4),sph(.006,{x:-.025,y:.123,z:.09,c:'#000'},5,4),sph(.028,{x:.03,y:.035,z:-.035,sz:1.4,c:'#8c5a30'},7,5),sph(.028,{x:-.03,y:.035,z:-.035,sz:1.4,c:'#8c5a30'},7,5),sph(.036,{y:.08,z:-.085,c:'#7d5230'},8,6),sph(.044,{y:.14,z:-.105,c:'#8d5f3a'},8,6),sph(.04,{y:.2,z:-.09,c:'#a0714a'},8,6)]);
  for(let i=0;i<3;i++){const m=new T.Mesh(sb,vm);m.castShadow=true;scene.add(m);N.squirrels.push({m,st:'hide',t:i*3,x:0,z:0,y:0,yaw:0});}
}
const near2=(p,r0,r1,ok)=>{for(let i=0;i<30;i++){const a=Math.random()*TAU,d=lerp(r0,r1,Math.random()),x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;if(!blocked(x,z,.4)&&(!W.pond||((x-W.pond.x)/W.pond.rx)**2+((z-W.pond.z)/W.pond.ry)**2>1.1)&&(!ok||ok(x,z)))return[x,z];}return null;};
function crittersTick(dt){const t=U.uTime.value,snow=W.map.snow,rain=WX.rain>.4,night=U.uNight.value>.6;
  // birds
  if(!N.birds.length)for(let i=0;i<14;i++)N.birds.push({st:'gone',t:i<7?.2:4+i*.3,x:0,y:0,z:0,yaw:0,f:i<7?0:1,p:Math.random()*9});
  let bi=0,scat=0;for(const b of N.birds){b.t-=dt;if(b.st==='gone'){if(b.t<0&&!rain){const L=N.birds.find(o=>o.f===b.f&&o!==b&&o.st==='ground');const p=L?near2(L,.4,1.8):near2(P,11,26,(x,z)=>surface(x,z)!=='road');if(p){b.x=p[0];b.z=p[1];b.y=0;b.st='ground';b.yaw=Math.random()*TAU;b.t=1;}else b.t=1;}else{if(b.t<0)b.t=2;continue;}}
    let flap=0,peck=0,gy=.09;
    if(b.st==='ground'){const d=hyp(b.x-P.x,b.z-P.z);if(d<(P.speed>2.4?3.4:1.9)||P.bark>.6&&d<8){b.st='fly';b.t=5;const a=Math.atan2(b.x-P.x,b.z-P.z)+(Math.random()-.5)*1.3;b.yaw=a;b.vx=Math.sin(a)*(3.4+Math.random());b.vz=Math.cos(a)*(3.4+Math.random());b.vy=2.3+Math.random()*.9;scat++;}else if(d>42){b.st='gone';b.t=.5;}
      if(b.t<0){b.t=.4+Math.random()*1.6;b.yaw+=(Math.random()-.5)*1.8;b.hop=.22;}if(b.hop>0){b.hop-=dt;b.x+=Math.sin(b.yaw)*dt*.7;b.z+=Math.cos(b.yaw)*dt*.7;gy+=Math.sin(clamp(b.hop/.22)*PI)*.05;}else peck=Math.max(0,Math.sin(t*5+b.p*4))*(Math.sin(t*.9+b.p)>0?.8:0);b.y=gy;}
    else{b.x+=b.vx*dt;b.z+=b.vz*dt;b.y+=b.vy*dt;b.vy=damp(b.vy,1.1,.6,dt);flap=Math.sin(t*30+b.p*5);if(b.t<0){b.st='gone';b.t=3+Math.random()*7;continue;}}
    const mm=MX(b.x,b.y,b.z,b.yaw,1.15,1.15,1.15,peck,0);birdM.setMatrixAt(bi,mm);const fold=b.st==='ground';for(const s of[1,-1])wingM.setMatrixAt(bi*2+(s>0?0:1),mm.clone().multiply(fold?MX(s*.036,.025,-.01,s*-1.25,s*.55,1,.8,0,s*-.95):MX(s*.02,.03,0,0,s,1,1,0,s*flap*.95)));bi++;}
  birdM.count=bi;wingM.count=bi*2;birdM.instanceMatrix.needsUpdate=wingM.instanceMatrix.needsUpdate=true;if(scat){sfx.flap();if(scat>1)ev('birds');}
  // butterflies
  if(!N.flies.length)for(let i=0;i<9;i++)N.flies.push({x:1e4,z:0,y:1,p:Math.random()*99,c:col(['#ff9a2e','#ffe25a','#8fc4ff','#ffffff','#ff7ac0'][i%5])});let fi=0;
  if(!snow&&!rain&&!night)for(const f of N.flies){if(hyp(f.x-P.x,f.z-P.z)>20){const p=near2(P,5,17,(x,z)=>surface(x,z)==='grass');if(p){f.x=p[0];f.z=p[1];}}const a=t*.55+f.p;f.x+=Math.sin(a*1.7+f.p)*dt*.8;f.z+=Math.cos(a*1.3)*dt*.8;f.y=.55+Math.sin(a*2.1)*.28+Math.sin(t*6+f.p)*.05;const yw=Math.atan2(Math.sin(a*1.7+f.p),Math.cos(a*1.3)),fl=Math.sin(t*19+f.p)*1.05;for(const s of[1,-1]){flyM.setMatrixAt(fi,MX(f.x,f.y,f.z,yw).multiply(MX(0,0,0,0,s,1,1,0,s*(fl*.5+.5))));flyM.instanceColor.setXYZ(fi,f.c.r,f.c.g,f.c.b);fi++;}
      if(P.air&&hyp(f.x-P.x,f.z-P.z)<.8)ev('butterfly');if(!P.look&&hyp(f.x-P.x,f.z-P.z)<1.6)P.flyLook=f;}
  flyM.count=fi;flyM.instanceMatrix.needsUpdate=true;flyM.instanceColor.needsUpdate=true;
  // squirrels
  for(const s of N.squirrels){s.t-=dt;const d=hyp(s.x-P.x,s.z-P.z);s.m.visible=s.st!=='hide';
    if(s.st==='hide'){if(s.t<0){s.t=2;if(rain)continue;const tr=W.trees.filter(o=>o.kind!=='palm'&&hyp(o.x-P.x,o.z-P.z)>7&&hyp(o.x-P.x,o.z-P.z)<24);if(tr.length){const o=tr[Math.random()*tr.length|0],p=near2(o,1.6,4.2);if(p){s.tree=o;s.x=p[0];s.z=p[1];s.y=0;s.st='idle';s.t=20;s.yaw=Math.random()*6;}}}continue;}
    if(s.st==='idle'){s.m.rotation.set(Math.sin(t*3+s.x)>.55?-.5:0,s.yaw,0);if(d<4.4||(P.bark>.5&&d<9)){s.st='run';s.ch=d<4.4;sfx.chitter();}else if(d>40||s.t<0){s.st='hide';s.t=3;}else if(Math.random()<dt*.5)s.yaw+=1;}
    else if(s.st==='run'){const dx=s.tree.x-s.x,dz=s.tree.z-s.z,l=hyp(dx,dz);s.yaw=Math.atan2(dx,dz);s.x+=dx/l*5.4*dt;s.z+=dz/l*5.4*dt;s.y=Math.abs(Math.sin(t*22))*.07;s.m.rotation.set(Math.cos(t*22)*.25,s.yaw,0);if(l<s.tree.r+.12){s.st='climb';if(s.ch)ev('squirrel');}}
    else{s.y+=3.1*dt;s.m.rotation.set(-PI/2,s.yaw,0,'YXZ');s.m.rotation.order='YXZ';if(s.y>(s.tree.ch||2.4)+.6){s.st='hide';s.t=9+Math.random()*10;}}
    if(s.st!=='climb')s.m.rotation.order='XYZ';s.m.position.set(s.x,s.y,s.z);s.m.scale.setScalar(1.35);}
  // sprinklers
  W.nearSpr=false;if(!snow&&!rain)for(const s of W.sprinklers){const d=hyp(s.x-P.x,s.z-P.z);if(d>26)continue;if(d<9)W.nearSpr=true;const a=Math.sin(t*.7+s.x)*1.9+s.z;for(let i=0;i<2;i++)if(Math.random()<dt*46){const e=a+(Math.random()-.5)*.22,v=2.4+Math.random()*1.7;emit({x:s.x,y:.13,z:s.z,vx:Math.sin(e)*v,vz:Math.cos(e)*v,vy:3.1+Math.random()*.5,g:-7.4,dr:.25,l:1.1,s:.03+Math.random()*.025,r:.95,gg:1.02,b:1.1,a:.62});}
      if(d<2.5&&P.speed>.6&&!(s.cd>t)){s.cd=t+14;ev('sprinkler');joy(4);P.wet=1;sfx.splash();}}
  // cats, raccoons, possums
  for(const c of N.cats.concat(N.night)){const isN=N.night.includes(c);const d=hyp(c.x-P.x,c.z-P.z);
    if(isN&&!night){c.root.visible=false;c.x=1e4;continue;}
    if(d>46||c.st==='gone'){c.root.visible=false;c.re=(c.re??0)-dt;if(c.re<0){c.re=2.5;const pool=isN?(W.bins.length?W.bins:W.benches):(W.fenceTops.length?W.fenceTops:W.benches),o=pool.filter(p=>{const e=hyp(p.x-P.x,p.z-P.z);return e>9&&e<34;});if(o.length){const p=o[Math.random()*o.length|0];c.fence=!isN&&W.fenceTops.length>0;c.x=p.x+(isN?.8:0);c.z=p.z+(isN?.5:0);c.lift=c.fence?1.74:0;c.st='sit';c.speed=0;c.stare=0;c.done=false;c.yaw=Math.random()*6;c.act=isN?'sniff':'sit';c.actT=1e9;}else c.x=1e4,c.st='gone';}continue;}
    if(c.st==='sit'){c.look=d<13?{x:P.x,z:P.z,y:.4-(c.lift||0)}:null;const w=Math.atan2(P.x-c.x,P.z-c.z);if(d<11)c.yaw+=clamp(angD(c.yaw,w),-1.4*dt,1.4*dt);
      if(!isN&&d<3.4&&P.speed<.25&&!c.done){c.stare+=dt;if(c.stare>2.2){c.done=true;ev('cat');joy(5);sfx.meow();c.happyEyes=true;}}
      if(d<(isN?3.6:1.3)&&(isN||P.speed>1.5&&!c.fence)){c.st='flee';c.fl=2.6;c.act='';c.actT=0;if(isN){if(c===N.night[1]){c.st='dead';c.fl=4;award('Possum played dead!',35);}else ev('night');}else sfx.meow();}}
    else if(c.st==='dead'){c.fl-=dt;c.w.lie=1;if(c.fl<0){c.st='flee';c.fl=2.4;}c.root.rotation.z=damp(c.root.rotation.z,c.fl<0?0:1.45,8,dt);c.root.position.set(c.x,.1,c.z);continue;}
    else if(c.st==='flee'){c.fl-=dt;const a=Math.atan2(c.x-P.x,c.z-P.z);c.yaw+=clamp(angD(c.yaw,a),-6*dt,6*dt);c.speed=damp(c.speed,3.4,5,dt);const p={x:c.x+Math.sin(c.yaw)*c.speed*dt,z:c.z+Math.cos(c.yaw)*c.speed*dt};collide(p,.15);c.x=p.x;c.z=p.z;if(c.fl<0){c.st='gone';c.re=8;c.speed=0;}}
    c.root.rotation.z=0;c.update(dt);c.root.position.y+=c.lift||0;}
}
/* ---- neighbors on two legs ---- */
function makeHuman(i){const r=rng(hashStr('neighbor'+i*31)),sk=pick(r,['#a8714c','#d8a27a','#edc4a0','#8a5c3e','#f5d3b4']),sh=pick(r,['#3f6f8f','#b5533c','#e0b23c','#5b7f52','#7a5a8c']),pt=pick(r,['#3a4252','#6d5c48','#28303a']),hr=pick(r,['#2a1a12','#6b4a2a','#c9c4bc','#141214']);const g=new T.Group();
  const lg=r()<.5,apron=r()<.35,SK=lin(sk),SH2=lin(sh),PT=lin(pt),HR=lin(hr),SO=[.75,.72,.66],pr=[],E=(c,rr,k=.03,b=0)=>pr.push({b:[b],e:1,c,r:rr,k}),C=(a,c,ra,rb,k=.03,fz=1,b=0)=>pr.push({b:[b],a,c,ra,rb,k,fz});
  for(const e of[1,-1]){const lb=e>0?1:2;C([e*.075,.60,0],[e*.079,.36,0],.078,.066,.03,1,lb);C([e*.079,.34,0],[e*.082,.12,0],.066,.056,.03,1,lb+2);E([e*.085,.045,.03],[.052,.045,.095],.02,lb+2);}
  E([0,.70,0],[.142,.13,.112],.05);C([0,.78,0],[0,1.0,0],.128,.122,.05,.8);C([.085,1.045,0],[-.085,1.045,0],.07,.07,.05);C([0,1.06,0],[0,1.18,.005],.046,.044,.03);
  E([0,1.315,.004],[.128,.142,.13],.02);E([0,1.30,.131],[.017,.015,.016],.012);for(const e of[1,-1])E([e*.128,1.30,-.005],[.016,.03,.022],.012);
  const hairAt=pr.length;E([0,1.36,-.034],[.142,.125,.128],.006);if(lg){C([.075,1.33,-.07],[.082,1.10,-.05],.065,.045,.03);C([-.075,1.33,-.07],[-.082,1.10,-.05],.065,.045,.03);}else E([0,1.43,.03],[.11,.05,.10],.02);
  C([-.148,1.04,0],[-.205,.84,.01],.045,.038,.04,1,5);C([-.205,.84,.01],[-.212,.655,.05],.036,.028,.015,1,5);E([-.213,.62,.058],[.03,.042,.026],.015,5);
  const gm=meshSkin({pr},q===Q.high?.0155:.021,(x,y,z)=>{let c=SK;if(y<.095)c=SO;else if(y<.735&&Math.abs(x)<.185)c=PT;else if(y<1.09&&Math.abs(x)<.17)c=apron&&z>.03&&Math.abs(x)<.10?[.85,.8,.68]:SH2;else if(x<-.14&&y<1.09)c=y>.86?SH2:SK;else if(y>1.05){const face=0,h2=sdPrim(pr[hairAt],x,y,z);if(h2<.012&&!(z>.055&&y<1.40)||y<1.24&&z<-.03&&lg&&Math.abs(x)>.03||y<1.3&&z<.0&&lg&&Math.abs(x)>.045&&Math.abs(x)<.16&&z<-.01)c=HR;if(!lg&&y>1.42)c=HR;if(c===SK&&z>.07&&hyp(Math.abs(x)-.07,y-1.272)<.022)c=mix3(SK,[.75,.25,.18],.45);}return[c[0],c[1],c[2],0];});
  gm.deleteAttribute('aFur');const JB=[[0,0,0,-1],[.075,.64,0,0],[-.075,.64,0,0],[.079,.35,0,1],[-.079,.35,0,2],[-.15,1.04,0,0]],bn=JB.map(j=>{const b=new T.Bone(),q0=j[3]>=0?JB[j[3]]:[0,0,0];b.position.set(j[0]-q0[0],j[1]-q0[1],j[2]-q0[2]);return b;});JB.forEach((j,k)=>{if(j[3]>=0)bn[j[3]].add(bn[k]);});const body=new T.SkinnedMesh(gm,M.cloth);body.frustumCulled=false;body.add(bn[0]);body.updateMatrixWorld(true);body.bind(new T.Skeleton(bn));body.castShadow=body.receiveShadow=true;g.add(body);
  const f=new T.Mesh(merge([...[1,-1].map(e=>sph(.0145,{x:e*.045,y:1.315,z:.119,sy:1.35,sz:.6,c:'#160c08'},10,8)),...[1,-1].map(e=>sph(.004,{x:e*.045+.004,y:1.322,z:.1275,c:'#fff'},6,5)),geo(new T.TorusGeometry(.036,.0052,6,16,PI*.86),{y:1.277,z:.118,rz:PI+.22,rx:-.1,c:'#7a2c28'}),...[1,-1].map(e=>box(.034,.007,.008,{x:e*.046,y:1.352,z:.124,rz:e*-.12,c:hr}))]),eyeMat());g.add(f);
  const arm=new T.Group();arm.position.set(.142,1.045,0);const ap={pr:[{b:[0],a:[0,0,0],c:[.02,-.2,0],ra:.047,rb:.038,k:.03,fz:1},{b:[0],a:[.02,-.2,0],c:[.02,-.38,.01],ra:.036,rb:.028,k:.015,fz:1},{b:[0],e:1,c:[.02,-.43,.012],r:[.032,.046,.024],k:.015},{b:[0],a:[.01,-.42,.012],c:[-.022,-.45,.012],ra:.012,rb:.011,k:.01,fz:1}]};const ag=meshSkin(ap,.016,(x,y)=>[...(y>-.17?SH2:SK),0]);for(const k of['skinIndex','skinWeight','aFur'])ag.deleteAttribute(k);const am=new T.Mesh(ag,M.cloth);am.castShadow=true;arm.add(am);g.add(arm);const ph=new T.Mesh(box(.075,.14,.012,{x:.02,y:-.47,z:.045,c:'#15181c'}),gloss());ph.visible=false;arm.add(ph);g.scale.setScalar(1.14);g.userData={arm,bn,phone:ph};return g;}
function peopleTick(dt){const t=U.uTime.value;for(const h of N.people){const d=hyp(h.x-P.x,h.z-P.z);h.g.visible=d<70;if(!h.g.visible)continue;h.g.position.set(h.x,h.y||0,h.z);const w=d<9?Math.atan2(P.x-h.x,P.z-h.z):h.yaw;h.cy=(h.cy??h.yaw)+angD(h.cy??h.yaw,w)*Math.min(1,dt*3);h.g.rotation.y=h.cy;h.g.scale.y=1.14+Math.sin(t*1.8+h.x)*.004;const wv=d<8||h.want?1:0;h.wv=damp(h.wv||0,wv,5,dt);h.photoT=(h.photoT||0)-dt;h.ph=h.ph||0;if(wv&&!(h.snap>0)&&!(h.shock>0))h.wave=.2;poseHuman(h,dt,0);if(d<4&&!h.hi){h.hi=1;ev('neighbor');joy(2);}}}

/* =====================================================================
   GAME
   ===================================================================== */
const timers=[];const later=(ms,f)=>timers.push({t:ms/1000,f});function timersTick(dt){for(let i=timers.length-1;i>=0;i--){const o=timers[i];o.t-=dt;if(o.t<=0){timers.splice(i,1);o.f();}}}
let P=null,leash=null,state='boot',place='home',joyV=0,quest=null,spots=[],goalHit=false,left=false,near=null,idle=0,surf='path',barkCD=0,camYaw=0,camP=0,camD=1,dragT=9,runT=0,titleT=0,carried=null,tag=null,cards=[];
const FINDS=[['🎾','Tennis Ball, Pre-Loved'],['🌰','A Perfect Acorn'],['🪶','Blue Jay Feather'],['🧦','The Legendary Lost Sock'],['🍁','Crunchiest Leaf'],['🦴','Someone’s Emergency Bone'],['🪙','Lucky Penny'],['🍊','Runaway Navel Orange'],['🥏','Half a Frisbee'],['🧤','Left Glove'],['🪨','Extremely Good Rock'],['🌻','Sunflower Seed Stash'],['🧸','Tiny Bear'],['🔔','Little Bell'],['🥨','Sidewalk Pretzel (Confiscated)'],['🐚','Seashell? Here?'],['🪵','The Stick'],['🎀','Red Ribbon'],['💌','A Note That Says “Good Dog”'],['🍡','Dango Skewer'],['🎐','Wind Chime Piece'],['🗝️','Key to Nothing'],['🐾','Fossil Paw Print'],['⛩️','Fox Charm']];
const CURIOS=[["🪁","Tangled Kite","Someone had a great windy day.",0],["⌚","Old Pocket Watch","Still ticking. Very fancy.",0],["🦆","Rubber Duck","Squeaks when you sniff it. Perfect.",0],["🥏","Golden Frisbee","The legend is true.",0],["🍾","Message in a Bottle","It says: you are a very good dog.",0],["👑","Pinecone Crown","Fit for the ruler of the park.",0],["🎵","Harmonica","A tiny song for a tiny howl.",0],["🔮","Snow Globe","A whole park inside a park.",0],["🧸","Tiny Shiba Plush","It looks just like you!",1],["🧦","The Legendary Lost Sock","Every Shiba dreams of this moment.",1],["💌","A Note That Says \"Good Dog\"","Well. Yes.",1],["🪙","Lucky Penny","Heads up. Lucky day.",0],["🔵","Lost Marble","A perfect blue swirl.",0],["🔔","Wind Chime Bell","Ting. Ting. Ting.",0],["🧙","Garden Gnome Hat","Somewhere a gnome is cold.",0],["🖍️","Sidewalk Chalk","Still has some hopscotch left in it.",0],["🍊","The Perfect Orange","Fell right off a backyard tree.",0],["✈️","Paper Airplane","It flew a very long way.",0],["🧃","Juice Box Straw","Bendy. Excellent.",0],["🎗️","Hair Scrunchie","Fuzzy. Chewy. Do not chew.",0],["🚗","Tiny Toy Car","Vroom, but small.",0],["🍂","Golden Leaf","The crunchiest leaf on the block.",0],["🔘","Shiny Button","Fell off someone's good coat.",0],["🥄","Ice Cream Spoon","Still a little sweet.",0],["🧵","Kite String","The kite got away. The string did not.",0],["📿","Friendship Bracelet","Somebody made this for a best friend.",0],["🪶","Blue Feather","From a very fancy bird.",0],["🔴","Bouncy Ball","Boing. It got away from someone.",0],["🐚","Snail Shell","Nobody home. Very clean.",0],["🦴","Wishbone","Make a wish. Wish for snacks.",0],["⭐","Gold Sticker Star","Somebody did a great job today.",0],["🧦","A Single Sock","From the dryer of mystery.",1],["💌","Chalk Heart on the Sidewalk","Someone drew it for you. Probably.",1],["🧸","Tiny Shiba Plush","It looks just like you!",1]];
for(const c of CURIOS)if(!FINDS.some(f=>f[1]===c[1]))FINDS.push([c[0],c[1],c[2]]);
const ITEMS={ball:['🎾','#c8e03a'],duck:['🦆','#ffd23f'],keys:['🔑','#d8d8dc'],bone:['🦴','#f4ead6'],toy:['🧸','#c98a5a']};
const FACTS=['Shibas are one of Japan’s six native dog breeds.','“Urajiro” is the cream-white fur on a Shiba’s cheeks, chest and belly.','The Shiba almost vanished during World War II. Three bloodlines rebuilt the breed.','Black and tan Shibas look like they have a second pair of eyes: those tan eyebrow dots.','“Shiba” may come from brushwood, the shrubs they hunted through, or from an old word for small.','A sesame Shiba is red with black-tipped hairs scattered all over.','The famous “Shiba scream” is real. It is mostly about baths.','Hachikō, the loyal station dog, was an Akita: the Shiba’s much bigger cousin.','Shibas groom themselves like cats, and hold grudges like cats.','That curled tail makes a built-in nose warmer for naps.'];
const MAIL=['{n} was here. {n} says the grass is excellent today.','{n} walked by an hour ago, in a very good mood.','{n} had chicken. {n} wants everyone to know.','Three sniffs deep: {n}, a squirrel, then {n} again.','{n} is looking for a friend to do laps with.','A strongly worded message from {n} about the mail truck.','{n} marked this as a favorite spot. Four stars.','{n} rolled in something here and regrets nothing.','{n} says the cat on the fence is watching. Always watching.','{n} misses you. It is right here in the smell.'];
const TASKS={goal:['Reach {g}',1],mails:['Read 3 pee-mails',3],hydrant:['Inspect 2 fire hydrants',2],friend:['Say hi to a neighborhood dog',1],trail:['Follow a scent trail',1],birds:['Scatter some birds',1],squirrel:['Send a squirrel up a tree',1],cat:['Win a stare-down with a cat',1],hop:['Do 5 happy hops',5],bark:['Announce yourself 3 times',3],find:['Dig up a treasure',1],give:['Return something lost',1],sprinkler:['Run through a sprinkler',1],neighbor:['Greet a neighbor',1],rest:['Sit and enjoy the view',1],zoom:['Zoomies in deep snow',1]};
function dailyTasks(){if(place==='home'){const r=rng(hashStr(dayKey()+'home')),p=['hroll','hlap','hnap','hpuz','hlaunch','htilt'],o=['hdigs'];while(o.length<4){const k=p.splice(r()*p.length|0,1)[0];o.push(k);}return o;}const grp=place,r=rng(hashStr(dayKey()+grp));let pool=place==='snow'?['dive','dive','boing','wiggle','smoosh','catch','glide','loop','photo','brake','combo','find','friend','bestpal']:['hydrant','friend','trail','birds','squirrel','cat','hop','bark','find','give','neighbor','rest','photo','brake','wiggle','loop','combo','bestpal','leaf','scream'];if(place==='park')pool.push('frisbee','frisbee');if(place==='a'||place==='b')pool.push('mailman','lizard');if(WX.auto==='rain'&&place!=='park')pool.push('puddle','puddle');if(place==='snow'||place==='park')pool=pool.filter(k=>k!=='neighbor'&&k!=='cat');if(place!=='snow'&&W.sprinklers.length>2&&WX.auto!=='rain')pool.push('sprinkler');
  const o=['goal'];if(place!=='snow')o.push('mails');while(o.length<5){const k=pool.splice(r()*pool.length|0,1)[0];if(!o.includes(k))o.push(k);}return o;}
let tasks=[];
const pk=k=>place+':'+k;
function checkDay(){const d=dayKey();if(save.day!==d){save.day=d;save.prog={};save.done={};save.pm={};}}
function ev(k,n=1){if(state!=='play')return;checkDay();G2.stats[k]=(G2.stats[k]||0)+n;if(EVP[k])award(EVP[k][0],EVP[k][1],{trick:!['give','goal','trail','find','mails'].includes(k)});const t=tasks.includes(k);save.prog[pk(k)]=(save.prog[pk(k)]||0)+n;if(t&&!save.done[pk(k)]&&save.prog[pk(k)]>=TASKS[k][1]){save.done[pk(k)]=1;toast('✓ '+label(k),'good');sfx.chime(1);buzz(25);joy(8);burst('spark',P.x,.6,P.z,14);const c=tasks.filter(x=>save.done[pk(x)]).length;if(c>=3&&!W.home)markWalked();if(c===tasks.length)setTimeout(()=>card('🏅','Every box ticked',(W.home?'A full day’s work, all of it indoors. ':'That was a complete walk. ')+save.name+' is a very good dog.'),900);}
  drawTasks();persist();}
const label=k=>TASKS[k][0].replace('{g}',PLACES[place].goalName);
function markWalked(){const d=dayKey();if(save.lastDay===d)return;const y=new Date();y.setDate(y.getDate()-1);save.streak=save.lastDay===dayKey(y)?save.streak+1:1;save.lastDay=d;save.best=Math.max(save.best,save.streak);save.days++;const ms={3:['Regular',60],7:['Block Captain',150],14:['Neighborhood Legend',300],30:['Mayor of Walkies',600]}[save.streak];if(ms){save.treats=(save.treats||0)+ms[1];setTimeout(()=>card('🏅',ms[0],save.streak+' days of walkies! +'+ms[1]+' treats.'),2600);}persist();setTimeout(()=>card('🔥',save.streak>1?save.streak+' days in a row':'Today’s walk counts','Walkies logged for today. Keep strolling as long as you like.'),1400);}
function joy(n,msg){const b=joyV;if(msg)floatText(msg);joyV=Math.min(100,joyV+n);save.joy=(save.joy||0)+n;if(P)P.mood=clamp(.35+joyV/100*.65);if(b<100&&joyV>=100){card('💛','Happiest dog alive',W.home?'The happy meter is full. The couch never stood a chance.':'The happy meter is full. Zoomies are now a legal right.');burst('heart',P.x,.6,P.z,26);sfx.chime(2);P.hop(2.4);}drawJoy();}

/* ---------- spots ---------- */
function setupSpots(){const g0=PLACES[place].goal||W.map.start,near3=s=>W.map.park?0:Math.max(0,segD(W.map.start,g0,s.x,s.z)-18)/60;const r=rng(hashStr(dayKey()+place+'spots')),dogs=HOODDOGS[place==='snow'?'park':place];spots=[];const h=W.map.half-4,all=W.spots.filter(s=>Math.abs(s.x)<h&&Math.abs(s.z)<h&&!blocked(s.x,s.z,-0.4)).map(s=>({...s,k:r()-(s.kind==='hydrant'?.6:0)+near3(s)})).sort((a,b)=>a.k-b.k);
  const lim=W.map.park?38:120;for(const s of all){if(spots.length>=lim)break;if(spots.some(o=>hyp(o.x-s.x,o.z-s.z)<(s.kind==='hydrant'?6:9)))continue;const v=r();let type=s.kind==='hydrant'?'mail':v<.42?'mail':v<.72?'trail':'find';spots.push({...s,type,dog:pick(r,dogs),txt:pick(r,MAIL),fi:r()*FINDS.length|0,key:place+Math.round(s.x)+'_'+Math.round(s.z)});}
  // make sure there is something good within a few steps of the start
  const st=W.map.start;const n0=spots.filter(s=>s.kind!=='hydrant').sort((a,b)=>hyp(a.x-st[0],a.z-st[1])-hyp(b.x-st[0],b.z-st[1]));if(n0[0])n0[0].type='trail';if(n0[1])n0[1].type='mail';
  for(const s of spots)s.used=!!save.pm[s.key];}
const SPOTC={mail:col('#ffb52e'),trail:col('#a478ff'),find:col('#46d8b4')};
function drawWisps(){let n=0;const vis=spots.filter(s=>!s.used).map(s=>[hyp(s.x-P.x,s.z-P.z),s]).filter(a=>a[0]<32).sort((a,b)=>a[0]-b[0]).slice(0,40);for(const[,s]of vis){const h=s.kind==='tree'||s.kind==='lamp'?.0:.28,o=s.kind==='tree'?.45:s.kind==='lamp'?.2:0,a=Math.atan2(P.x-s.x,P.z-s.z);wisps.setMatrixAt(n,MX(s.x+Math.sin(a)*o,h,s.z+Math.cos(a)*o,0,s===near?1.35:1.1));wisps.instanceColor.setXYZ(n,SPOTC[s.type].r,SPOTC[s.type].g,SPOTC[s.type].b);n++;}
  if(quest&&quest.end){wisps.setMatrixAt(n,MX(quest.end[0],.1,quest.end[1],0,1.9+Math.sin(U.uTime.value*3)*.1));wisps.instanceColor.setXYZ(n,.9,.5,1.4);n++;}
  wisps.count=n;wisps.instanceMatrix.needsUpdate=true;wisps.instanceColor.needsUpdate=true;}

/* ---------- things carried in the mouth ---------- */
function itemMesh(k){const c=ITEMS[k][1];let g;if(k==='ball')g=sph(.032,{c},12,9);else if(k==='duck')g=merge([sph(.034,{sz:1.3,c},10,8),sph(.022,{y:.034,z:.03,c},9,7),geo(new T.ConeGeometry(.009,.022,6),{y:.032,z:.056,rx:PI/2,c:'#ff8a2a'})]);else if(k==='bone')g=merge([cyl(.011,.011,.11,8,{rz:PI/2,c}),sph(.018,{x:.058,y:.012,c}),sph(.018,{x:.058,y:-.012,c}),sph(.018,{x:-.058,y:.012,c}),sph(.018,{x:-.058,y:-.012,c})]);
  else if(k==='keys')g=merge([geo(new T.TorusGeometry(.022,.0035,6,14),{c}),box(.009,.05,.003,{x:.012,y:-.045,rz:.25,c:'#d9b24a'}),box(.009,.045,.003,{x:-.012,y:-.043,rz:-.2,c}),sph(.012,{y:-.03,x:-.024,c:'#d8402a'})]);else g=merge([sph(.032,{sy:1.15,c}),sph(.024,{y:.045,c}),sph(.009,{x:.018,y:.066,c}),sph(.009,{x:-.018,y:.066,c})]);return new T.Mesh(g,gloss());}
function carry(k){drop();carried=itemMesh(k);P.mouth.add(carried);P.holding=true;}
function drop(){if(carried){carried.parent&&carried.parent.remove(carried);carried=null;}if(P)P.holding=false;}

/* ---------- quests ---------- */
function farPoint(from,r0,r1){const h=W.map.half-12;for(let r1b=r1;r1b<r1*2.2;r1b*=1.2)for(let i=0;i<40;i++){const a=Math.random()*TAU,d=lerp(r0,r1b,Math.random()),x=from.x+Math.cos(a)*d,z=from.z+Math.sin(a)*d;if(Math.abs(x)>h||Math.abs(z)>h||blocked(x,z,.6))continue;const s=surface(x,z);if(s!=='path'&&s!=='grass'&&s!=='snow')continue;if(!W.map.park&&dRoad(x,z)>7)continue;const t=path(P.x,P.z,x,z);if(t&&t.len<r1*2.6)return t;}return null;}
function startQuest(){const opts=['dig','lost','friend'];if(W.porches.length&&N.people.length)opts.push('keys','keys');const k=pick(Math.random,opts);let t;
  if(k==='friend'){const ds=N.dogs.filter(d=>hyp(d.x-P.x,d.z-P.z)>14&&hyp(d.x-P.x,d.z-P.z)<120);const d=ds.sort((a,b)=>hyp(a.x-P.x,a.z-P.z)-hyp(b.x-P.x,b.z-P.z))[0];if(d&&(t=path(P.x,P.z,d.x,d.z))){quest={k,dog:d,end:[d.x,d.z],t};showTrail(t,'#ff8ac0');toast('👃 You know this smell. Somebody friendly is close.');drawGoal();return;}}
  t=farPoint(P,24,58);if(!t)return toast('👃 The trail fades out here. Plenty more to sniff.');
  quest={k:k==='friend'?'dig':k,t,end:t.p[t.p.length-1]};showTrail(t,'#a478ff');toast('👃 A scent thread! Follow it.');drawGoal();}
function questArrive(){const q0=quest;if(q0.k==='dig'){P.do('dig',1.7);sfx.dig();later(1500,()=>{giveFind(Math.random()*FINDS.length|0);});endQuest();ev('trail');}
  else if(q0.k==='friend'){endQuest();ev('trail');joy(6);greet(q0.dog);}
  else if(q0.k==='lost'){const it=pick(Math.random,['ball','duck','bone','toy']);const ds=N.dogs.slice().sort((a,b)=>hyp(a.x-P.x,a.z-P.z)-hyp(b.x-P.x,b.z-P.z)).filter(d=>hyp(d.x-P.x,d.z-P.z)<170);let d=null,t=null;for(const x of ds){t=path(P.x,P.z,x.x,x.z);if(t){d=x;break;}}ev('trail');P.do('sniff',.8);sfx.sniff();
    if(!d){endQuest();giveFind(Math.random()*FINDS.length|0);return;}carry(it);const f=FRIENDS[d.id];quest={k:'return',it,dog:d,t,end:[d.x,d.z]};showTrail(t,'#ff8ac0');card(ITEMS[it][0],'This smells like '+f.n,'Someone dropped a favorite toy. Follow the pink thread and bring it back.');drawGoal();}
  else if(q0.k==='keys'){ev('trail');carry('keys');P.do('sniff',.8);const hs=N.people.slice().sort((a,b)=>hyp(a.x-P.x,a.z-P.z)-hyp(b.x-P.x,b.z-P.z));let h=null,t=null;for(const x of hs){if(hyp(x.x-P.x,x.z-P.z)<15)continue;t=path(P.x,P.z,x.x,x.z);if(t){h=x;break;}}if(!h){endQuest();drop();giveFind(6);return;}h.want=1;quest={k:'keysback',h,t,end:[h.x,h.z]};showTrail(t,'#ffc04a');card('🔑','Lost keys!','They smell like hand lotion and one very specific dog. Follow the golden thread to a porch.');drawGoal();}
  else if(q0.k==='return'){const d=q0.dog,f=FRIENDS[d.id];drop();endQuest();save.quests++;ev('give');joy(14);save.friends[d.id]=(save.friends[d.id]||0)+3;d.do('bow',1.8);d.mood=1;burst('heart',d.x,.6,d.z,14);sfx.chime(2);card('💞',f.n+' is overjoyed','“MY '+f.item.toUpperCase()+'.” Friendship +3.');}
  else if(q0.k==='keysback'){q0.h.want=0;drop();endQuest();save.quests++;ev('give');joy(14);P.do('sit',2.5);P.happyEyes=true;later(2500,()=>P.happyEyes=false);burst('heart',P.x,.6,P.z,14);sfx.chime(2);card('🔑','Keys returned','“Oh, you wonderful dog!” One treat and a very thorough ear scratch.');}
  persist();}
function endQuest(){quest=null;trailM.visible=false;for(const h of N.people)h.want=0;drawGoal();}
function giveFind(i){const f=FINDS[i],isNew=!save.finds[i];save.finds[i]=(save.finds[i]||0)+1;joy(isNew?10:5);burst('spark',P.x+Math.sin(P.yaw)*.4,.3,P.z+Math.cos(P.yaw)*.4,18);sfx.chime(1);ev('find');card(f[0],f[1],isNew?(f[2]?f[2]+' ':'')+'New for the shelf: '+Object.keys(save.finds).length+' of '+FINDS.length+'.':'Another one. The shelf approves.');persist();}

/* ---------- dogs in the neighborhood ---------- */
function greet(d){const f=FRIENDS[d.id],first=!save.friends[d.id];save.friends[d.id]=(save.friends[d.id]||0)+1;d.met=1;ev('friend');joy(first?9:5);const a=Math.atan2(d.x-P.x,d.z-P.z);P.yaw=a;d.yaw=a+PI;P.do('sniff',1.3);P.sniffH=1;d.do('sniff',1.3);d.sniffH=1;P.speed=0;sfx.sniff();later(1350,()=>{P.do('bow',1.2);d.do('bow',1.2);sfx.bark(d.size>1?.8:1.35,.2);burst('heart',(d.x+P.x)/2,.55,(d.z+P.z)/2,10);});card('🐕',f.n+(first?', new friend':''),(save.pals||{})[d.id]?f.d:helloHint(f));if(f.likes[0]==='sniff'&&!(save.pals||{})[d.id])later(1500,()=>interact('sniff'));persist();}
function startTag(d){tag={d,t:0};d.act='';d.actT=0;toast('🏃 Tag! Catch '+FRIENDS[d.id].n+' with a happy boop.');sfx.bark(1.1,.25);}
function dogsTick(dt){for(const d of N.dogs){const dx=P.x-d.x,dz=P.z-d.z,ds=hyp(dx,dz);if(ds>(q===Q.high?60:42)){d.root.visible=false;d.x=d.hx;d.z=d.hz;continue;}
    const tg=tag&&tag.d===d;let want=0,ty=d.yaw;d.timer=(d.timer||0)-dt;
    if(tg){tag.t+=dt;const a=Math.atan2(d.x-P.x,d.z-P.z)+Math.sin(tag.t*1.3)*1.1+(hyp(d.x-d.hx,d.z-d.hz)>16?angD(Math.atan2(d.x-P.x,d.z-P.z),Math.atan2(d.hx-d.x,d.hz-d.z))*.75:0);want=ds<6?3.3:ds>9?0:2.2;ty=a;d.mood=1;if(ds<.75){tag=null;d.do('bow',1.6);P.hop(2.2);award('Tagged! What a game!',40);burst('heart',d.x,.6,d.z,14);sfx.chime(1);save.friends[d.id]=(save.friends[d.id]||0)+1;}else if(ds<9&&want===0)d.act='bow';}
    else if(ds<5.5){ty=Math.atan2(dx,dz);d.look={x:P.x,z:P.z,y:.4};d.mood=damp(d.mood,.9,2,dt);if(!d.act&&d.timer<0){d.timer=3+Math.random()*4;d.act=Math.random()<.5?'bow':'';d.actT=1.1;if(Math.random()<.4)sfx.bark(d.size>1?.75:1.4,.10),d.bark=1;}}
    else{d.look=null;d.mood=damp(d.mood,.4,1,dt);if(d.timer<0){d.timer=3+Math.random()*6;const m=Math.random();d.goal=null;if(m<.45){const p=[d.hx+(Math.random()-.5)*7,d.hz+(Math.random()-.5)*7];if(!blocked(p[0],p[1],.5)&&dRoad(p[0],p[1])>.6)d.goal=p;}else if(m<.75){d.act='sit';d.actT=5;}else{d.act='sniff';d.sniffH=0;d.actT=2.5;}}if(d.goal&&!d.act){const gx=d.goal[0]-d.x,gz=d.goal[1]-d.z;if(hyp(gx,gz)<.4)d.goal=null;else{want=.8;ty=Math.atan2(gx,gz);}}}
    const a=angD(d.yaw,ty);d.turn=damp(d.turn,clamp(a,-1,1),6,dt);d.yaw+=clamp(a,-1,1)*Math.min(1,dt*(tg?6:3.2));if(d.act&&d.act!=='wave')want=0;d.speed=damp(d.speed,want,5,dt);const p={x:d.x+Math.sin(d.yaw)*d.speed*dt,z:d.z+Math.cos(d.yaw)*d.speed*dt};collide(p,.2);d.x=p.x;d.z=p.z;d.pant=tg?1:0;
    if(ds<.52&&!tg){const k=(.52-ds)*.5;P.x+=dx/ds*k;P.z+=dz/ds*k;}
    d.update(dt);if(d.fur)d.fur.visible=ds<18;if(ds<11)plough(d,dt);}}

/* ---------- context action ---------- */
function findNear(){near=null;let b=1.75;const h=P.headPos(_t1);for(const s of spots)if(!s.used){const d=hyp(s.x-h.x,s.z-h.z);if(d<b){b=d;near=s;}}
  let nd=null;for(const d of N.dogs)if(d.root.visible&&hyp(d.x-P.x,d.z-P.z)<1.7)nd=d;if(tag)nd=null;
  let a=['👃','Sniff'];if(nd)a=!nd.met?['🐕','Say hi']:(save.pals||{})[nd.id]?['🏃','Tag!']:['👃','Sniff hi'];else if(near)a=near.kind==='hydrant'?['🚒','Hydrant!']:near.type==='mail'?['📬','Pee-mail']:near.type==='trail'?['🧵','Scent']:['🐾','Dig'];act2=nd?{dog:nd}:near?{spot:near}:{};const k=a.join();if(k!==actK){actK=k;$('#act').innerHTML='<i>'+a[0]+'</i><b>'+a[1]+'</b>';$('#act').classList.toggle('hot',!!(nd||near));}}
let actK='',act2={};
function doAct(){if(W.home)return homeAct();if(state!=='play'||P.act&&P.act!=='sit')return;audioInit();buzz(12);if(act2.dog){const d=act2.dog;if((save.pals||{})[d.id]&&d.met)startTag(d);else if(!d.met)greet(d);else{P.speed=0;P.sniffH=1;P.do('sniff',.9);sfx.sniff();interact('sniff');}return;}
  if(act2.spot){const s=act2.spot;s.used=true;save.pm[s.key]=1;P.speed=0;P.yaw=Math.atan2(s.x-P.x,s.z-P.z);P.sniffH=s.kind==='hydrant'||s.kind==='mailbox'||s.kind==='lamp'?.62:s.kind==='bush'||s.kind==='tree'?.4:0;sfx.sniff();P.do('sniff',1.25);
    later(1250,()=>{if(state!=='play')return;if(s.kind==='hydrant'){ev('hydrant');P.yaw+=PI/2;P.do('lift',1.2);later(1250,()=>{P.do('',0);P.hop(1.9);sfx.hop();burst('heart',P.x,.5,P.z,8);});}else{P.hop(1.7);sfx.hop();}
      if(s.type==='mail'){save.mails++;ev('mails');joy(5);const f=FRIENDS[s.dog];card('📬','Pee-mail from '+f.n,f.mail?f.mail[hashStr(s.key)%f.mail.length].replace(/^[^:]{2,12}: /,''):s.txt.replaceAll('{n}',f.n));}else if(s.type==='trail'){if(quest){joy(4,'Mmm');}else startQuest();}else{P.do('dig',1.6);sfx.dig();later(1450,()=>giveFind(s.fi));}});persist();return;}
  P.sniffH=0;P.do('sniff',1.2);sfx.sniff();const c=spots.filter(s=>!s.used).sort((a,b)=>hyp(a.x-P.x,a.z-P.z)-hyp(b.x-P.x,b.z-P.z))[0];if(c){const d=hyp(c.x-P.x,c.z-P.z);later(700,()=>{for(let i=0;i<14;i++){const t=i/14;emit({x:lerp(P.x,c.x,Math.min(1,4/d)*t),y:.3+Math.sin(t*PI)*.25,z:lerp(P.z,c.z,Math.min(1,4/d)*t),vy:.05,l:.9+t*1.1,s:.09,cell:0,r:SPOTC[c.type].r*1.6,gg:SPOTC[c.type].g*1.6,b:SPOTC[c.type].b*1.6,a:.8});}});}}
function doBark(){if(state!=='play'||barkCD>0)return;if(W.home)return homeBark();audioInit();barkCD=.32;P.bark=1;sfx.bark(.95+Math.random()*.14);buzz(18);ev('bark');joy(.4);}

/* ---------- input: floating stick anywhere on the lower screen, drag above it to look ---------- */
const inp={x:0,y:0,m:0,id:null,sx:0,sy:0,look:null},keys={};
function bindInput(){const cv=$('#touch'),st=$('#stick'),kn=$('#knob');
  cv.addEventListener('pointerdown',e=>{audioInit();if(state!=='play')return;try{cv.setPointerCapture(e.pointerId);}catch(_){}const onStick=H&&H.grid||e.clientY>vh*.42&&(vw>vh?(save.stickRight?e.clientX>vw*.5:e.clientX<vw*.5):true);if(inp.id===null&&onStick){inp.id=e.pointerId;inp.sx=e.clientX;inp.sy=e.clientY;st.style.transform=`translate(${e.clientX-64}px,${e.clientY-64}px)`;st.classList.add('on');kn.style.transform='';}else if(!inp.look&&!(H&&H.grid))inp.look={id:e.pointerId,x:e.clientX,y:e.clientY};});
  cv.addEventListener('pointermove',e=>{if(e.pointerId===inp.id){let dx=e.clientX-inp.sx,dy=e.clientY-inp.sy;const d=hyp(dx,dy),R2=58;if(d>R2*1.5){const k=(d-R2*1.5)/d;inp.sx+=dx*k;inp.sy+=dy*k;st.style.transform=`translate(${inp.sx-64}px,${inp.sy-64}px)`;dx=e.clientX-inp.sx;dy=e.clientY-inp.sy;}const m=Math.min(1,hyp(dx,dy)/R2),l=hyp(dx,dy)||1;inp.x=dx/l;inp.y=dy/l;inp.m=m<.12?0:m;kn.style.transform=`translate(${dx/l*Math.min(d,R2)*.8}px,${dy/l*Math.min(d,R2)*.8}px)`;}
    else if(inp.look&&e.pointerId===inp.look.id){camYaw-=(e.clientX-inp.look.x)*.0065;camP=clamp(camP+(e.clientY-inp.look.y)*.004,-.32,.75);inp.look.x=e.clientX;inp.look.y=e.clientY;dragT=0;}});
  const up=e=>{if(e.pointerId===inp.id){inp.id=null;inp.m=0;st.classList.remove('on');}if(inp.look&&e.pointerId===inp.look.id)inp.look=null;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  const tap=(s,f)=>$(s).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f();});tap('#act',doAct);tap('#hop',doHop);tap('#bark',doBark);tap('#roll',doRoll);tap('#cute',doCute);tap('#scream',doScream);tap('#zoom',doZoom);$('#pause').addEventListener('click',()=>pause());{const d=$('#dig');d.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{d.setPointerCapture(e.pointerId);}catch(_){}digStart();});for(const k of['pointerup','pointercancel','lostpointercapture'])d.addEventListener(k,digStop);}tap('#gundo',gridUndo);tap('#greset',gridReset);tap('#ghint',gridHint);$('#gexit').addEventListener('click',()=>gridEnd());$('#puz').addEventListener('click',()=>puzSheet());$('#tasks').addEventListener('click',()=>{$('#tasks').classList.toggle('open');});$('#view').addEventListener('click',()=>{save.cam=(save.cam+1)%3;persist();toast(['📷 Close walk','📷 Rooftop view','📷 Dog’s-eye view'][save.cam]);});
  addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;keys[e.key.toLowerCase()]=1;if(e.repeat)return;if(e.key===' '){doHop();e.preventDefault();}if(e.key==='e'||e.key==='Enter')doAct();if(e.key==='f')doBark();if(e.key==='q')doCute();if(e.key==='r')doRoll();if(e.key==='g')doScream();if(e.key==='z')doZoom();if(e.key==='x')digStart();if(e.key==='Escape')onBack();});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0;if(e.key==='x')digStop();});
  document.addEventListener('contextmenu',e=>e.preventDefault());
  document.addEventListener('visibilitychange',()=>{if(document.hidden){persist();if(A.ctx)A.ctx.suspend();if(state==='play')pause();}else if(A.ctx)A.ctx.resume();});}
function onBack(){if(!$('#sheet').hidden){closeSheet();return true;}if(state==='play'){pause();return true;}if(state==='pause'){resume();return true;}return false;}
window.shibarkBack=onBack;

/* ---------- player ---------- */
function playerTick(dt){
  let ix=inp.m?inp.x*inp.m:0,iy=inp.m?inp.y*inp.m:0;if(keys.w||keys.arrowup)iy=-1;if(keys.s||keys.arrowdown)iy=1;if(keys.a||keys.arrowleft)ix=-1;if(keys.d||keys.arrowright)ix=1;let m=Math.min(1,hyp(ix,iy));if(keys.shift&&m)m=.45;
  const busy=P.act&&P.act!=='sit';if(m>0&&P.act==='sit')P.act='';runT=m>.97?runT+dt:Math.max(0,runT-dt*2);
  let want=busy?0:m<.05?0:m<.55?lerp(.55,1.5,(m-.05)/.5):lerp(1.5,3.0,(m-.55)/.45);if(runT>1.1&&!busy)want=lerp(3,5.2,smooth(1.1,2,runT));if(surf==='snow')want*=.9;if(G2.zoomT>0&&!busy&&m>.05)want=lerp(4.6,6.8,m);
  let turn=0;if(m>.05&&!busy){const a=camYaw+Math.atan2(-ix,-iy),d=angD(P.yaw,a);turn=clamp(d,-1.2,1.2);want*=1-.55*smooth(.9,2.6,Math.abs(d));P.yaw+=clamp(d*7,-5.5,5.5)*dt*(P.speed>3.6?.62:1);idle=0;}else idle+=dt;
  P.turn=damp(P.turn,turn,7,dt);P.lean=damp(P.lean,-turn*P.speed*.022,5,dt);P.speed=damp(P.speed,want,want>P.speed?4.2:7,dt);
  const ox=P.x,oz=P.z,ice=onIce(P.x,P.z),dv=P.air&&P.dove?(G2.diveV||0):0,tx=Math.sin(P.yaw)*(P.speed+dv),tz=Math.cos(P.yaw)*(P.speed+dv),ik=ice?1-Math.exp(-(m>.05&&!busy?1.5:.5)*dt):1;G2.vx+=(tx-G2.vx)*ik;G2.vz+=(tz-G2.vz)*ik;const p={x:P.x+G2.vx*dt,z:P.z+G2.vz*dt};collide(p,.24);const h=W.map.half;p.x=clamp(p.x,-h,h);p.z=clamp(p.z,-h,h);P.x=p.x;P.z=p.z;const mv=hyp(P.x-ox,P.z-oz);save.dist+=mv;if(P.speed>1&&mv<P.speed*dt*.3)P.speed*=.9;
  surf=surface(P.x,P.z);if(surf==='snow'&&onIce(P.x,P.z))surf='ice';
  // idle life: look around, then sit and take in the view
  if(idle>4.5&&!P.act&&!P.air){P.act='sit';P.actT=1e9;P.sitT=0;}if(P.act==='sit'){P.sitT=(P.sitT||0)+dt;P.tilt=Math.sin(U.uTime.value*.5)>.55?.32:0;if(P.sitT>4&&!P.rested){P.rested=1;ev('rest');joy(4,'What a view');}}else{P.rested=0;if(!(G2.tiltT>0))P.tilt=0;}
  P.pant=damp(P.pant,P.speed>2.6||P.act==='sit'&&joyV>45||P.happyEyes?1:0,1.2,dt);
  P.look=null;let bd=7;for(const d of N.dogs)if(d.root.visible){const e=hyp(d.x-P.x,d.z-P.z);if(e<bd){bd=e;P.look={x:d.x,z:d.z,y:.4};}}if(!P.look)for(const c of N.cats)if(c.root.visible){const e=hyp(c.x-P.x,c.z-P.z);if(e<bd){bd=e;P.look={x:c.x,z:c.z,y:.3+(c.lift||0)};}}if(!P.look)for(const s of N.squirrels)if(s.st!=='hide'){const e=hyp(s.x-P.x,s.z-P.z);if(e<bd){bd=e;P.look={x:s.x,z:s.z,y:s.y+.1};}}if(!P.look&&P.flyLook&&hyp(P.flyLook.x-P.x,P.flyLook.z-P.z)<2)P.look=P.flyLook;
  if(P.act==='dig'&&Math.random()<dt*34){const f=surf==='snow'?'snow':'dust';burst(f,P.x+Math.sin(P.yaw)*.32,.04,P.z+Math.cos(P.yaw)*.32,1,{vx:-Math.sin(P.yaw)*1.3+(Math.random()-.5)*.7,vz:-Math.cos(P.yaw)*1.3+(Math.random()-.5)*.7,vy:1.2});}
  if(P.wet>0){P.wet-=dt*.16;if(P.wet<.75&&!P.shook&&P.speed<.4&&!P.act){P.shook=1;P.do('shake',.85);sfx.shake();burst('water',P.x,.4,P.z,46);joy(4);P.wet=0;}}else P.shook=0;
  P.update(dt);plough(P,dt);
  { // snow and water cling to the coat until she shakes
    const sn=surf==='snow';let a=U.uPS.value;if(P.act==='buried')a=Math.min(.80,a+dt*2.2);else if(P.act==='roll'&&sn)a=Math.min(.74,a+dt*.8);else if(P.act==='shake'){a=damp(a,0,5,dt);}else a=Math.max(0,a-dt*(sn?.012:.05));if(W.map.snow&&a<.16)a=Math.min(.16,a+dt*.004);if(WX.rain>.4)P.damp=Math.min(.6,(P.damp||0)+dt*.03);else P.damp=Math.max(0,(P.damp||0)-dt*.03);U.uPS.value=a;U.uPW.value=damp(U.uPW.value,Math.max(clamp(P.wet||0),P.damp||0),4,dt);}
  // snow trench and splashes
  if(surf==='snow'&&P.speed>3.2&&Math.random()<dt*26)burst('snow',P.x,.03,P.z,1);
  if(WX.rain>.4&&surf==='road'&&P.speed>1.5&&Math.random()<dt*14)burst('water',P.x,.0,P.z,1,{s:.018,vy:.8});
  if(quest&&quest.end){const d=hyp(quest.end[0]-P.x,quest.end[1]-P.z);let bi=0,bd2=1e9;for(let i=0;i<quest.t.p.length;i++){const e=hyp(quest.t.p[i][0]-P.x,quest.t.p[i][1]-P.z);if(e<bd2){bd2=e;bi=i;}}trailM.material.uniforms.s.value=Math.max(0,quest.t.L[bi]-.5);if((quest.k==='return'||quest.k==='friend')&&quest.dog){quest.end=[quest.dog.x,quest.dog.z];}if(d<1.55&&!P.act)questArrive();}
  const g=PLACES[place].goal;if(g&&!goalHit&&hyp(P.x-g[0],P.z-g[1])<8.5){goalHit=true;ev('goal');joy(8);sfx.chime(1);drawGoal();}
  const hd=hyp(P.x-W.map.start[0],P.z-W.map.start[1]);if(hd>45)left=true;if(left&&hd<3.2){left=false;homeCard();}
  barkCD-=dt;
}
function stepFx(sp){sfx.step(W.home&&(surf==='rug'||surf==='soft')?'grass':surf);if(sp>1.8||Math.random()<.4)sfx.jingle(.008+sp*.003);if(W.home)return;const s=Math.sin(P.yaw),c=Math.cos(P.yaw),e=(P.pf=!P.pf)?1:-1;if(surf==='snow'){addPrint(P.x+c*.06*e,P.z-s*.06*e,P.yaw,1.15);burst('snow',P.x,.02,P.z,sp>2?3:1,{vy:.5,s:.03});}else if((surf==='path'||surf==='road')&&(P.wet>.1||WX.rain>.6&&surf==='path'))addPrint(P.x+c*.05*e,P.z-s*.05*e,P.yaw,.8);else if(sp>3.4)burst('dust',P.x,.02,P.z,2);}

/* ---------- camera ---------- */
const cam={x:0,y:2,z:0,tx:0,ty:.4,tz:0,sh:0};
function cameraTick(dt,snap){
  if(W.home)return state==='title'||state==='dress'?homeTitle(dt):homeCam(dt,snap);
  dragT+=dt;const port=vw<vh;
  if(state==='title'||state==='dress'){titleT+=dt;const a=P.yaw+(state==='dress'?.62:.55+Math.sin(titleT*.09)*.35),D=state==='dress'?2.5:2.3;const px=P.x+Math.sin(a)*D,pz=P.z+Math.cos(a)*D;camera.position.set(px,.62,pz);const off=port?(state==='dress'?-.50:-.05):-.12,rx=port?0:(state==='dress'?.55:.62);camera.lookAt(P.x-Math.cos(a)*rx*-1,.40+off,P.z-Math.sin(a)*rx);camera.fov=port?52:36;camera.updateProjectionMatrix();camYaw=P.yaw;cam.x=camera.position.x;cam.z=camera.position.z;cam.y=.7;cam.tx=P.x;cam.tz=P.z;return;}
  if(P.speed>.3&&dragT>1.1)camYaw+=angD(camYaw,P.yaw)*Math.min(1,dt*(.35+P.speed*.42)*(Math.abs(angD(camYaw,P.yaw))>2.4?.25:1));if(dragT>3)camP=damp(camP,0,.8,dt);
  const mode=save.cam,run=smooth(2.5,5,P.speed);let D,H2,tY,F;if(mode===1){D=port?9:9.5;H2=port?9.5:7.6;tY=0;F=port?42:34;}else if(mode===2){D=1.75;H2=.62;tY=.42;F=port?66:50;}else{D=(port?3.35:3.5)+run*.7;H2=(port?1.62:1.5)+run*.12;tY=port?.52:.46;F=(port?58:44)+run*5;}
  const el=Math.atan2(H2-tY,D)+camP,LL=hyp(D,H2-tY);let ca=clamp(el,-.03,1.35),d=Math.cos(ca)*LL,hgt=tY+Math.sin(ca)*LL;
  // keep walls out of the lens
  const sx=-Math.sin(camYaw),sz=-Math.cos(camYaw);let best=d;for(let r=.7;r<=d;r+=.35){const x=P.x+sx*r,z=P.z+sz*r;if(hitWall(x,z,.28)){best=Math.max(.9,r-.3);break;}}camD=damp(camD,best/d,best/d<camD?14:2.5,dt);if(snap)camD=1;d*=camD;if(camD<.8)hgt+=(1-camD)*1.3;
  const k=snap?1:1-Math.exp(-9*dt);cam.tx+=(P.x+Math.sin(P.yaw)*.25-cam.tx)*k;cam.tz+=(P.z+Math.cos(P.yaw)*.25-cam.tz)*k;cam.ty=damp(cam.ty,tY+P.y*.35,snap?99:7,dt);cam.yaw=cam.yaw==null||snap?camYaw:cam.yaw+angD(cam.yaw,camYaw)*(1-Math.exp(-12*dt));
  const bob=Math.sin(U.uTime.value*5.2)*.008*smooth(.4,1.5,P.speed);camera.position.set(cam.tx-Math.sin(cam.yaw)*d,Math.max(.22,cam.y=damp(cam.y,hgt,snap?99:8,dt))+bob,cam.tz-Math.cos(cam.yaw)*d);const ah=mode===1?0:.8;camera.lookAt(cam.tx+Math.sin(cam.yaw)*ah,cam.ty+(mode===0?(port?-.02:.05):0),cam.tz+Math.cos(cam.yaw)*ah);if(Math.abs(camera.fov-F)>.05){camera.fov=damp(camera.fov,F,snap?99:4,dt);camera.updateProjectionMatrix();}}
function hitWall(x,z,r){const a=W.col.get(Math.floor(x/8)*4096+Math.floor(z/8));if(!a)return false;for(const o of a){if(o.r||o.hw<2.4&&o.hd>.5&&o.hd<1.2||o.hd<.3)continue;const dx=x-o.x,dz=z-o.z,lx=dx*o.c-dz*o.s,lz=dx*o.s+dz*o.c;if(Math.abs(lx)<o.hw+r&&Math.abs(lz)<o.hd+r)return true;}return false;}
const _hand=V(0,0,0),_rt=V(0,0,0),_fw=V(0,0,0),_ring=V(0,0,0);
function leashTick(dt){const on=!W.home&&save.cam!==1&&(state==='play'||state==='pause');leash.m.visible=on;if(!on)return;P.ring.getWorldPosition(_ring);camera.getWorldDirection(_fw);_rt.set(-_fw.z,0,_fw.x).normalize();const port=vw<vh;_hand.copy(camera.position).addScaledVector(_fw,.75).addScaledVector(_rt,port?.27:.55);_hand.y-=.52;leash.update(dt,_ring,_hand,Math.max(smooth(1.2,3.6,P.speed)*.8,G2.tug));}

/* =====================================================================
   2.1 FEATURES (carried over from Shibark 1.x): tricks, points, leash tugs,
   snow toys, frisbee, street life, best pals, outfits
   ===================================================================== */
const newG2=()=>({score:0,combo:0,comboT:0,maxCombo:0,last:'',rep:0,zoom:0,zoomT:0,zDist:0,tAcc:0,tT:0,chain:0,landT:9,chainOk:false,tug:0,tugT:0,pullT:0,askT:35+Math.random()*30,ask:0,brakes:0,stats:{},fresh:new Set(),cool:{},vx:0,vz:0,watch:0,glide:0,tiltT:0});
let G2=newG2();
const RANKS=[[0,'Good Pup'],[2000,'Very Good Pup'],[4500,'Block Celebrity'],[8000,'Neighborhood Legend'],[13000,'Certified Floof'],[20000,'Supreme Shiba']];
const rankOf=s=>RANKS.filter(r=>s>=r[0]).pop()[1];
Object.assign(TASKS,{dive:['Snoot Dive into the snow 3 times',3],boing:['Chain 6 Snow Boings',6],wiggle:['Do 3 rolls or Snow Wiggles',3],photo:['Get your photo taken twice',2],brake:['Do the Shiba Brake',1],loop:['Do a Zoomie Loop',1],smoosh:['Zoomie through a snowman',1],catch:['Catch a snowball in the air',1],glide:['Glide on the frozen pond',3],frisbee:['Catch a frisbee',1],bestpal:['Make a Best Pal',1],combo:['Reach a 6 trick combo',1],zoomies:['Get the zoomies',1],puddle:['Splash in 3 puddles',3],leaf:['Pounce on 2 blowing leaves',2],lizard:['Chase a lizard',1],mailman:['Say hi to the mail carrier',1],scream:['Do a Shiba Scream',1]});
const EVP={birds:['Bird Scatter',15],squirrel:['Treed it!',40],cat:['The cat blinked first!',45],sprinkler:['Sprinkler Zoom!',14],night:['Critter shooed!',45],butterfly:['Butterfly Boop',10],goal:['Made it!',60],trail:['Trail followed',40],give:['Good deed',120],mails:['Pee-mail read',30],find:['Treasure!',60]};
const everybody=()=>N.people.concat(N.walkers||[],N.kids||[],N.thrower?[N.thrower]:[],N.biker?[N.biker]:[]);
function award(name,pts,o={}){if(state!=='play')return 0;const g=G2,trick=o.trick!==false,x=o.x??P.x,z=o.z??P.z;let e=pts;
  if(trick){if(name===g.last)g.rep++;else g.rep=0;g.last=name;e=Math.max(pts*.35,pts*(1-.15*Math.max(0,g.rep-1)));g.combo++;g.comboT=3.6;g.maxCombo=Math.max(g.maxCombo,g.combo);if(g.combo===6)ev('combo');}
  let k=1+Math.min(Math.max(0,g.combo-1),12)*.25+Math.min(g.watch,4)*.5,fresh=false;if(o.fresh){const c=Math.floor(x/2)+','+Math.floor(z/2);if(!g.fresh.has(c)){g.fresh.add(c);fresh=true;k*=1.5;}}
  const d=Math.round(e*k);g.score+=d;save.treats=(save.treats||0)+d/20;if(g.zoomT<=0){const was=g.zoom;g.zoom=Math.min(1,g.zoom+e/360);if(was<1&&g.zoom>=1&&!W.home){toast('💨 Zoomies ready!');sfx.pop();}}
  joy(Math.min(4,pts/22));floatText(name,'+'+d+(fresh?' fresh snow':''),pts>=60);drawScore();return d;}
let floatN=0;
function floatText(t,p,big){if(save.points===0&&p)p='';const e=document.createElement('div');e.className='float'+(big?' big':'');e.style.marginTop=((floatN++%3)*34)+'px';e.innerHTML=esc(t)+(p?` <b>${p}</b>`:'');$('#floats').append(e);setTimeout(()=>e.remove(),1500);}
function drawScore(){const g=G2;$('#score').textContent=save.points===0?'':g.score.toLocaleString('en-US');const c=$('#combo');c.hidden=save.points===0||g.combo<2;if(!c.hidden)c.innerHTML=`<b>${g.combo} trick combo</b> ×${(1+Math.min(g.combo-1,12)*.25+Math.min(g.watch,4)*.5).toFixed(2).replace(/\.?0+$/,'')}${g.watch?` <span>👀 ${g.watch}</span>`:''}`;$('#zoom').style.setProperty('--z',W.home?(g.zoomT>0?g.zoomT/11:1):g.zoomT>0?g.zoomT/7:g.zoom);$('#zoom').classList.toggle('hot',(g.zoom>=1&&!W.home)||g.zoomT>0);}
const onIce=(x,z)=>!!(W.map.snow&&W.pond&&((x-W.pond.x)/W.pond.rx)**2+((z-W.pond.z)/W.pond.ry)**2<.96);
const free=()=>state==='play'&&!P.air&&(!P.act||P.act==='sit');
const nearDog=r=>{let b=null,bd=r||2.6;for(const d of N.dogs)if(d.root.visible){const e=hyp(d.x-P.x,d.z-P.z);if(e<bd){bd=e;b=d;}}return b;};

/* ---- tricks ---- */
function doHop(){if(state!=='play')return;audioInit();if(W.home){if(H.grid)return;if(!P.air){if(P.act==='lie'||P.act==='sit')P.act='';if(!P.act&&!H.dig.on&&!(H.spinL>0)){homeHop();ev('hop');}return;}}if(P.air){if(!P.dove){P.dove=true;P.vy=Math.max(P.vy,1.75);G2.diveV=2.6;sfx.whoosh();buzz(10);}return;}
  if(P.act&&P.act!=='sit')return;P.act='';const sn=surf==='snow';if(!P.hop(sn?2.75:P.speed>3?2.6:2.35))return;G2.chainOk=G2.landT<.75;sfx.hop();buzz(10);ev('hop');P.happyEyes=true;later(500,()=>P.happyEyes=false);if(sn)burst('snow',P.x,.03,P.z,10);interact('jump');}
function onLand(){if(W.home)return homeLand();sfx.land(surf);const ice=onIce(P.x,P.z),fx=Math.sin(P.yaw),fz=Math.cos(P.yaw),g=G2;g.diveV=0;
  for(const l of N.leaves||[])if(hyp(l.x-P.x,l.z-P.z)<1.15&&l.y<1.2){l.x=1e4;burst('leaf',P.x,.1,P.z,9);award('Leaf Pounce!',25);ev('leaf');}
  if(puddleAt(P.x,P.z))splash();
  if(P.landDove){if(ice){P.do('pan',1.5);g.vx+=fx*4;g.vz+=fz*4;award('Belly Slide!',30);}
    else if(surf==='snow'){P.speed=0;P.do('buried',1.05);const x=P.x+fx*.42,z=P.z+fz*.42;press(x,z,P.yaw,.42,.5,1);burst('snow',x,.05,z,60,{l:1.1});burst('snow',x,.05,z,18,{s:.09,vy:2.4});addPrint(x,z,P.yaw,4.5);award('Snoot Dive!',40,{fresh:true});ev('dive');buzz(30);later(1050,()=>{burst('snow',P.x+fx*.35,.25,P.z+fz*.35,26);P.do('shake',.55);sfx.shake();P.happyEyes=true;later(700,()=>P.happyEyes=false);});}
    else if(surf==='grass'){P.do('bow',.7);burst('leaf',P.x+fx*.4,.1,P.z+fz*.4,8);award('Grass Pounce',25);}
    else{P.do('bonk',.55);burst('dust',P.x+fx*.4,.05,P.z+fz*.4,7);award('Faceplant',10);}}
  else if(ice){P.do('pan',1.0);award('Ice Spin',20);g.spin=TAU;}
  else{g.chain=g.chainOk?g.chain+1:1;if(surf==='snow'){burst('snow',P.x,.03,P.z,30);press(P.x,P.z,P.yaw,.27,.36,.95);buzz(14);award(g.chain>1?'Snow Boing ×'+g.chain:'Snow Boing',10+Math.min(g.chain-1,6)*5,{fresh:true});ev('boing');if(g.chain%6===0)ev('zoom');}
    else{if(surf==='grass')burst('leaf',P.x,.1,P.z,2,{l:.8,vy:.8,g:-2});if(g.chain>=3)award('Bouncy ×'+g.chain,8+g.chain*2);}}
  g.landT=0;}
function doRoll(){if(W.home){if(state==='play'&&!H.grid)homeRoll();return;}if(!free())return;audioInit();P.act='';buzz(12);
  if(P.wet>0){P.wet=0;P.shook=1;P.do('shake',.9);sfx.shake();burst('water',P.x,.4,P.z,60);award('Big Shake!',40);for(const h of everybody())if(hyp(h.x-P.x,h.z-P.z)<4){h.shock=1.4;award('Splash!',25);}return;}
  const soft=surf==='snow'||surf==='grass';P.speed=0;if(!soft){P.do('pan',1.2);award('Shiba Pancake',15);sfx.flop();}
  else{P.do('roll',1.45);sfx.roll(surf);award(surf==='snow'?'Snow Wiggle':'Grass Roll',surf==='snow'?30:20,{fresh:surf==='snow'});ev('wiggle');const s=surf;for(let i=0;i<5;i++)later(180+i*210,()=>burst(s==='snow'?'snow':'leaf',P.x+(Math.random()-.5)*.4,.05,P.z+(Math.random()-.5)*.4,s==='snow'?9:1));if(s==='snow')later(800,()=>addPrint(P.x,P.z,P.yaw+1.57,5));}
  interact('roll');}
function doCute(){if(W.home){if(!H.grid)homeCute();return;}if(!free())return;audioInit();buzz(10);P.act='';const c=N.cats.find(c=>c.root.visible&&c.st==='sit'&&!c.done&&hyp(c.x-P.x,c.z-P.z)<5.5);
  if(interact('cute')){P.do('bow',1.2);return;}G2.tiltT=1.15;P.speed=0;P.do('tilt',1.1);P.happyEyes=false;sfx.cute();
  if(c){c.done=true;c.happyEyes=true;P.yaw=Math.atan2(c.x-P.x,c.z-P.z);sfx.meow();ev('cat');return;}
  if(!(G2.cool.cute>0)){G2.cool.cute=1.4;award('Head Tilt',10);}let n=0;for(const h of everybody())if(!(h.photoT>0)&&hyp(h.x-P.x,h.z-P.z)<9.5&&n<3){n++;h.photoT=7;h.snap=1.5;later(350+n*180,()=>{award('Photo!',50,{trick:n<2});ev('photo');sfx.click();emit({x:h.x+(P.x-h.x)*.06,y:1.45,z:h.z+(P.z-h.z)*.06,l:.14,s:.42,r:3.4,gg:3.4,b:3.7,a:1,cell:0});});}}
function doScream(){if(W.home){if(state==='play'&&!H.grid)homeScream();return;}if(state!=='play'||P.air||P.act&&P.act!=='sit')return;audioInit();buzz([20,30,60]);P.act='';P.speed*=.3;P.bark=.95;
  if(G2.ask>0){G2.ask=0;G2.brakes++;P.speed=0;P.do('brake',1.9);sfx.scream(1.05);G2.tug=1;award(G2.brakes===1?'Shiba Brake!':G2.brakes===2?'Double Brake!':'Ultimate Brake!',50+Math.min(G2.brakes,4)*25,{trick:false});ev('brake');toast('Your human sighs, and lets you stay.');return;}
  P.do('scream',1.05);sfx.scream(1);for(const h of everybody())if(hyp(h.x-P.x,h.z-P.z)<11)h.shock=1.1;const d=nearDog(4);ev('scream');if(interact('scream')){if(d&&/husky/.test(FRIENDS[d.id].b))later(600,()=>{sfx.howl();d.do('scream',1.2);});return;}
  if(N.squirrels.some(s=>s.st==='climb'&&hyp(s.x-P.x,s.z-P.z)<4))award('Tree Yell!',25);else if(!(G2.cool.scream>0)){G2.cool.scream=3;award('Shiba Scream',12);}}
function doZoom(){if(state!=='play')return;audioInit();if(W.home){if(!H.grid)homeZoom();return;}if(G2.zoom<1||G2.zoomT>0){if(G2.zoomT<=0)toast('Do tricks to charge up the zoomies');return;}G2.zoom=0;G2.zoomT=7;G2.tAcc=0;G2.zDist=0;P.act='';sfx.chime(1);sfx.bark(1.2,.3);buzz(40);ev('zoomies');toast('💨 ZOOMIES! Run in a circle!');}

/* ---- every dog has a favorite hello ---- */
const TI={sniff:'👃',cute:'🥺',roll:'🌀',jump:'🐇',scream:'😱'},TN={sniff:'a sniff',cute:'Cute',roll:'a Roll',jump:'a Hop',scream:'a Scream'};
function interact(k){const d=nearDog(2.7);if(!d||tag)return false;const f=FRIENDS[d.id];save.pals=save.pals||{};if(save.pals[d.id]){if(!(G2.cool['d'+d.id]>0)){G2.cool['d'+d.id]=4;award(f.n+' is happy!',20);burst('heart',d.x,.6,d.z,6);d.mood=1;}return true;}
  if(!d.met){d.met=1;if(!save.friends[d.id]){save.friends[d.id]=1;ev('friend');}}d.step=d.step||0;
  if(f.likes[d.step]===k){d.step++;burst('heart',d.x,.6,d.z,7);d.mood=1;d.hop(1.8);if(d.step>=f.likes.length){save.pals[d.id]=1;save.friends[d.id]=(save.friends[d.id]||0)+5;d.do('bow',1.4);award('Best Pals with '+f.n+'!',150);ev('bestpal');sfx.chime(2);buzz(40);burst('heart',(d.x+P.x)/2,.7,(d.z+P.z)/2,22);card('💞','Best Pals with '+f.n,'You learned the secret handshake. Tap Tag! any time you meet.');persist();}else{award(f.n+' likes that',30);toast('♥'.repeat(d.step)+'♡'.repeat(f.likes.length-d.step)+'  Now try '+TN[f.likes[d.step]]+' '+TI[f.likes[d.step]]);}}
  else if(!(d.hint>0)){d.step=0;d.hint=2.5;d.do('sit',1.5);toast(f.n+' would like '+TN[f.likes[0]]+' first '+TI[f.likes[0]]);}
  return true;}
const helloHint=f=>f.d+' '+f.likes.map(k=>TI[k]).join(' → ');

/* ---- puddles match the ones the wet-street shader draws ---- */
function detA(u,v){const im=TEX.det.image,s=im.width,x=((Math.floor(u*s)%s)+s)%s,y=((Math.floor(v*s)%s)+s)%s;return im.data[(y*s+x)*4+3]/255;}
function puddleAt(x,z){return U.uWet.value>.5&&dRoad(x,z)<-.1&&detA(x*.037+.3,z*.037+.3)*.55+detA(x*.13,z*.13)*.45>.6;}
function splash(){if(G2.cool.pud>0)return;G2.cool.pud=1.6;P.wet=1;burst('water',P.x,.02,P.z,40);sfx.splash();award('Splash!',20);ev('puddle');}

/* ---------- toys and street life ---------- */
let leafM,frisM,ballM,carM,lizM;
function clearExtras(){for(const k of['walkers','kids'])for(const h of N[k]||[])scene.remove(h.g);if(N.thrower)scene.remove(N.thrower.g);if(N.biker)scene.remove(N.biker.g);for(const s of N.snowmen||[])scene.remove(s.m);for(const l of N.lizards||[])scene.remove(l.m);N.walkers=[];N.kids=[];N.snowmen=[];N.lizards=[];N.leaves=[];N.balls=[];N.thrower=null;N.biker=null;N.fris=null;N.car=null;if(carM)carM.visible=false;if(frisM)frisM.visible=false;if(leafM)leafM.count=0;if(ballM)ballM.count=0;}
function smooth2(p){for(let k=0;k<2;k++){const o=[p[0]];for(let i=0;i<p.length-1;i++){const a=p[i],b=p[i+1];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75]);}o.push(p[p.length-1]);p=o;}return p;}
function setupExtras(){clearExtras();const map=W.map,r=rng(hashStr(dayKey()+place+'x')),sx=map.start[0],sz=map.start[1];
  const human=(i,o={})=>{const g=makeHuman(i);if(o.s)g.scale.setScalar(o.s);scene.add(g);return Object.assign({g,x:0,z:0,yaw:0,ph:r()*6,photoT:r()*4,snap:0,shock:0},o);};
  if(!leafM){const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute([-.09,0,0,0,.018,.045,.09,0,0,-.09,0,0,.09,0,0,0,.018,-.045],3));lg.computeVertexNormals();leafM=new T.InstancedMesh(lg,mat({color:'#d08a30',side:T.DoubleSide},{}),12);
    frisM=new T.Mesh(merge([cyl(.13,.145,.028,20,{c:'#ff5a3c'}),cyl(.075,.075,.031,16,{c:'#ffd23f'})]),M.cloth);ballM=new T.InstancedMesh(sph(.075,{c:'#ffffff'},10,8),mat({vertexColors:true},{emis:'totalEmissiveRadiance+=vec3(.12);'}),6);
    carM=new T.InstancedMesh(G.sedan,M.car,1);carM.instanceColor=new T.InstancedBufferAttribute(new Float32Array([.16,.30,.42]),3);for(const m of[leafM,frisM,ballM,carM]){m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;scene.add(m);}leafM.count=ballM.count=0;frisM.visible=carM.visible=false;
    lizM=merge([sph(.022,{sz:2.2,sy:.6,y:.02,c:'#7a7350'},8,6),sph(.017,{sz:1.4,sy:.7,y:.026,z:.058,c:'#857d58'},8,6),geo(new T.ConeGeometry(.014,.13,6),{rx:-PI/2,y:.016,z:-.1,c:'#6d6648'}),...[[1,.03],[-1,.03],[1,-.03],[-1,-.03]].map(([a,b])=>box(.045,.006,.009,{x:a*.03,y:.008,z:b,ry:a*b*8,c:'#6d6648'}))]);}
  const grass=(x0,z0,r0,r1)=>{for(let i=0;i<200;i++){const a=r()*TAU,d=lerp(r0,r1,r()),x=x0+Math.cos(a)*d,z=z0+Math.sin(a)*d;const s=surface(x,z);if((s==='grass'||s==='snow')&&!blocked(x,z,.8)&&dPath(x,z)>.9&&!(W.pond&&((x-W.pond.x)/(W.pond.rx+1))**2+((z-W.pond.z)/(W.pond.ry+1))**2<1))return[x,z];}return[x0,z0];};
  if(map.snow){const sm=merge([sph(.46,{y:.36,sy:.9,c:'#f7fbff'},16,12),sph(.34,{y:.95,sy:.95,c:'#f7fbff'},16,12),sph(.235,{y:1.4,c:'#f7fbff'},16,12),geo(new T.ConeGeometry(.034,.2,8),{y:1.4,z:.3,rx:PI/2,c:'#ff8a2a'}),sph(.026,{x:.075,y:1.47,z:.21,c:'#111'},8,6),sph(.026,{x:-.075,y:1.47,z:.21,c:'#111'},8,6),...[0,1,2].map(i=>sph(.024,{y:1.12-i*.13,z:.315+(i===1?.015:-.01),c:'#111'},8,6)),cyl(.012,.018,.55,5,{x:.5,y:1.1,rz:-1.05,c:'#5a4028'}),cyl(.012,.018,.55,5,{x:-.5,y:1.1,rz:1.05,c:'#5a4028'}),geo(new T.TorusGeometry(.2,.055,8,18),{y:1.2,rx:PI/2,c:'#d13a2e'}),box(.09,.28,.05,{x:.14,y:1.04,z:.27,c:'#d13a2e'}),cyl(.25,.25,.025,16,{y:1.6,c:'#1c1c22'}),cyl(.16,.17,.22,16,{y:1.72,c:'#1c1c22'})]);
    for(let i=0;i<5;i++){const p=i?grass(0,16,8,52):grass(sx,sz-6,7,14);const m=new T.Mesh(sm,M.cloth);m.castShadow=m.receiveShadow=true;m.position.set(p[0],-.04,p[1]);m.rotation.y=r()*6;scene.add(m);const c={x:p[0],z:p[1],r:.45};addCol(c);N.snowmen.push({m,c,x:p[0],z:p[1],t:0});}
    for(let i=0;i<3;i++){const p=i?grass(0,20,10,42):grass(sx,sz-14,6,14),h=human(40+i,{s:.8,throwT:3+i*2});h.x=p[0];h.z=p[1];N.kids.push(h);}}
  if(map.park){const loop=map.walks[0].p.map(p=>p);for(let i=0;i<(map.snow?3:5);i++)N.walkers.push(human(20+i,{pts:loop,loop:1,s_:0,i:Math.floor(r()*loop.length),dir:i&1?1:-1,sp:i===0?2.6:1.05+r()*.3,lane:(i&1?.7:-.7)}));
    if(!map.snow){const p=grass(sx+8,sz-22,3,16);N.thrower=human(31,{throwT:6});N.thrower.x=p[0];N.thrower.z=p[1];const b=human(33,{pts:loop,loop:1,i:20,dir:1,sp:4.6,lane:1.15,bike:1});const bg=[];for(const z of[.52,-.52])bg.push(geo(new T.TorusGeometry(.3,.025,8,22),{y:.32,z,ry:PI/2,c:'#17181a'}),cyl(.035,.035,.06,8,{y:.32,z,rz:PI/2,c:'#aaa'}));const tube=(a,b2,c,w=.02)=>{const d=hyp(b2[0]-a[0],b2[1]-a[1]);bg.push(cyl(w,w,d,7,{y:(a[0]+b2[0])/2,z:(a[1]+b2[1])/2,rx:Math.atan2(b2[1]-a[1],b2[0]-a[0]),c}));};
      tube([.32,-.52],[.36,-.05],'#1f7a8c');tube([.36,-.05],[.78,-.2],'#1f7a8c');tube([.36,-.05],[.76,.36],'#1f7a8c');tube([.74,-.18],[.8,.34],'#1f7a8c');tube([.32,.52],[.94,.36],'#1f7a8c');tube([.32,-.52],[.74,-.18],'#1f7a8c',.014);bg.push(box(.14,.05,.24,{y:.83,z:-.22,c:'#1a1a1c'}),cyl(.014,.014,.46,7,{y:.96,z:.34,rz:PI/2,c:'#222'}));const bm=new T.Mesh(merge(bg),M.cloth);bm.castShadow=true;b.g.add(bm);bm.scale.setScalar(1/1.14);N.biker=b;}}
  else{const ph=map.half-14,pt=()=>{for(let i=0;i<80;i++){const a=r()*TAU,d=r()*75,x=sx+Math.cos(a)*d,z=sz+Math.sin(a)*d;if(Math.abs(x)<ph&&Math.abs(z)<ph&&Math.abs(dRoad(x,z)-1.9)<.4)return[x,z];}return null;};
    for(let i=0,tr=0;i<4&&tr<60;tr++){const a=pt(),b=pt();if(!a||!b)continue;const t=path(a[0],a[1],b[0],b[1]);if(!t||t.len<22)continue;const h=human(50+i,{pts:smooth2(t.p),i:Math.floor(r()*10),dir:1,sp:i===1?2.4:1+r()*.3,lane:0,mail:i===0});if(h.mail){const bag=new T.Mesh(merge([box(.1,.24,.3,{x:.2,y:.72,c:'#2c4a86'}),box(.03,.62,.05,{x:.06,y:1.0,z:.13,rz:.75,c:'#22386a'}),cyl(.135,.135,.06,14,{y:1.46,c:'#2c4a86'}),cyl(.1,.1,.012,14,{y:1.44,z:.12,c:'#2c4a86'})]),M.cloth);h.g.add(bag);}N.walkers.push(h);i++;}
    const rds=map.roads.filter(q=>q.sw&&q.w>=10).flatMap(q=>q.p.slice(1).map((c,i)=>({a:q.p[i],c,w:q.w}))).filter(q=>hyp(q.a[0]-q.c[0],q.a[1]-q.c[1])>70).sort((a,b)=>segD(a.a,a.c,sx,sz)-segD(b.a,b.c,sx,sz)).slice(0,3);if(rds.length)N.car={rds,t:9,on:0};
    for(let i=0;i<4;i++){const a=i?pt():[sx+1,sz+18];if(a&&!blocked(a[0],a[1],.3)){const m=new T.Mesh(lizM,M.cloth);m.castShadow=true;scene.add(m);N.lizards.push({m,x:a[0],z:a[1],yaw:r()*6,t:0,st:0});}}}
  if(!map.snow)for(let i=0;i<7;i++)N.leaves.push({x:1e4,z:0,y:.3,p:r()*20});
  resetWalk();}
function resetWalk(){G2=newG2();if($('#score')){drawScore();}}
function poseHuman(h,dt,sp){const b=h.g.userData.bn,a=h.g.userData.arm,t=U.uTime.value;h.ph+=dt*(2.2+sp*3.1);const m=clamp(sp/1.1)*.52*(sp>2?1.35:1),s=Math.sin(h.ph)*m;
  if(h.bike){for(const[i,o]of[[1,0],[2,PI]]){b[i].rotation.x=-1.15+Math.sin(h.ph*1.3+o)*.36;b[i+2].rotation.x=1.25+Math.cos(h.ph*1.3+o)*.4;}b[0].position.y=.17;b[5].rotation.x=-1.05;a.rotation.set(-1.05,0,.12);a.position.y=1.215;return;}
  b[1].rotation.x=-s;b[2].rotation.x=s;b[3].rotation.x=Math.max(0,Math.sin(h.ph-1.1))*m*1.5;b[4].rotation.x=Math.max(0,-Math.sin(h.ph-1.1))*m*1.5;b[5].rotation.x=s*.8;b[0].position.y=Math.abs(Math.cos(h.ph))*m*.035;
  let rx=-s*.8,rz=.1;if(h.snap>0){h.snap-=dt;rx=-1.5;rz=.05;}else if(h.shock>0){h.shock-=dt;rz=2.75+Math.sin(t*16)*.12;b[5].rotation.z=-2.4;}else if(h.wind>0){rx=-2.7;}else if(h.wave>0){h.wave-=dt;rz=2.6+Math.sin(t*9)*.25;}if(!(h.shock>0))b[5].rotation.z=damp(b[5].rotation.z,0,8,dt);h.g.userData.phone.visible=h.snap>0;h.rx=damp(h.rx||0,rx,11,dt);h.rz=damp(h.rz||0,rz,9,dt);a.rotation.set(h.rx,0,h.rz);}
function walkersTick(dt){const L=N.walkers.concat(N.biker?[N.biker]:[]);for(const h of L){h.photoT-=dt;const p=h.pts,n=p.length,j=h.loop?((h.i%n)+n)%n:clamp(h.i,0,n-1),w=p[j],k=h.loop?((j+h.dir)%n+n)%n:clamp(j+h.dir,0,n-1),dx0=p[k][0]-w[0],dz0=p[k][1]-w[1],l0=hyp(dx0,dz0)||1,tx=w[0]-dz0/l0*h.lane*h.dir,tz=w[1]+dx0/l0*h.lane*h.dir;if(!h.init){h.init=1;h.x=tx;h.z=tz;}
    const dx=tx-h.x,dz=tz-h.z,d=hyp(dx,dz),pd=hyp(h.x-P.x,h.z-P.z);let sp=h.sp;if(d<.35+(h.bike?.4:0)){h.i=h.loop?k:h.i+h.dir;if(!h.loop&&(h.i>=n||h.i<0)){h.dir*=-1;h.i=clamp(h.i,0,n-1);}}
    const busy=P.act&&P.act!=='sit'||P.air||G2.zoomT>0;if(!h.bike){if(h.watch>0){h.watch-=dt;sp=0;}else if(pd<7&&busy&&!(h.wc>0)&&h.sp<2){h.watch=4;h.wc=15;}h.wc=(h.wc||0)-dt;if(pd<1.15||h.snap>0)sp=0;}
    else{h.bell=(h.bell||0)-dt;h.stop=(h.stop||0)-dt;const a=(P.x-h.x)*Math.sin(h.yaw)+(P.z-h.z)*Math.cos(h.yaw);if(pd<7&&a>0&&h.bell<0){h.bell=5;sfx.bell();}if(pd<1&&!P.air&&!(h.stop>-2)){h.stop=1.4;P.do('bonk',.5);G2.combo=0;toast('🔔 Watch the bikes!');buzz(40);}if(h.stop>0)sp=0;else if(pd<4&&a>0)sp*=.45;}
    h.cur=damp(h.cur||0,sp,5,dt);if(d>.02){h.x+=dx/d*h.cur*dt;h.z+=dz/d*h.cur*dt;}const face=sp===0&&pd<8?Math.atan2(P.x-h.x,P.z-h.z):Math.atan2(dx,dz);h.yaw+=angD(h.yaw,face)*Math.min(1,dt*(h.bike?5:6));h.g.position.set(h.x,groundY(h.x,h.z),h.z);h.g.rotation.y=h.yaw;h.g.visible=pd<75;if(!h.g.visible)continue;
    if(h.mail&&pd<2.6&&!h.hi){h.hi=1;h.wave=2;award('Hi, mail carrier!',40);ev('mailman');sfx.chime(0);}poseHuman(h,dt,h.bike?h.cur:h.cur);if(!h.bike&&pd<.42){P.x+=(P.x-h.x)*dt*4;P.z+=(P.z-h.z)*dt*4;}}
  for(const h of N.kids.concat(N.thrower?[N.thrower]:[])){h.photoT-=dt;const pd=hyp(h.x-P.x,h.z-P.z);h.g.visible=pd<75;h.yaw+=angD(h.yaw,Math.atan2(P.x-h.x,P.z-h.z))*Math.min(1,dt*3);h.g.position.set(h.x,0,h.z);h.g.rotation.y=h.yaw;poseHuman(h,dt,0);h.throwT-=dt;
    if(h.wind>0){h.wind-=dt;if(h.wind<=0){const T1=(h===N.thrower?1.35:.8)+pd*.045,lead=T1*.6,tx=P.x+Math.sin(P.yaw)*P.speed*lead,tz=P.z+Math.cos(P.yaw)*P.speed*lead;if(h===N.thrower)N.fris={x0:h.x,z0:h.z,x1:tx,z1:tz,t:0,T:T1,st:'fly'};else N.balls.push({x0:h.x,z0:h.z,x1:tx+(Math.random()-.5)*.8,z1:tz+(Math.random()-.5)*.8,t:0,T:T1});sfx.whoosh();}}
    else if(h.throwT<0){if(pd<15&&pd>3&&!(h===N.thrower&&N.fris)&&!(P.act&&P.act!=='sit')){h.wind=.55;h.throwT=h===N.thrower?9:6+Math.random()*5;if(h===N.thrower&&!h.told){h.told=1;toast('🥏 Frisbee! Hop to catch it.');}else if(h!==N.thrower&&!N.told){N.told=1;toast('❄️ Snowball! Hop to catch it.');}}else h.throwT=1;}}}
function toysTick(dt){const t=U.uTime.value,g=G2;
  // snowballs
  let n=0;for(const b of N.balls){b.t+=dt;const k=Math.min(1,b.t/b.T),x=lerp(b.x0,b.x1,k),z=lerp(b.z0,b.z1,k),y=lerp(1.1,.35,k)+4*(.7+b.T*.35)*k*(1-k),d=hyp(P.x-x,P.z-z);if(k>.6&&P.air&&d<1.0&&Math.abs(y-P.y-.4)<.85){b.d=1;award('Snowball Catch!',60);ev('catch');burst('snow',P.x,.6,P.z,22);sfx.land('snow');}else if(k>=1){b.d=1;burst('snow',x,.1,z,16);sfx.land('snow');if(d<.7){P.do('bonk',.5);award('Bonk! (still cute)',6,{trick:false});}}else if(n<6)ballM.setMatrixAt(n++,MX(x,y,z));}N.balls=N.balls.filter(b=>!b.d);ballM.count=n;ballM.instanceMatrix.needsUpdate=true;
  // frisbee
  const f=N.fris;frisM.visible=!!f;if(f){f.t+=dt;if(f.st==='fly'){const k=Math.min(1,f.t/f.T);f.x=lerp(f.x0,f.x1,k);f.z=lerp(f.z0,f.z1,k);f.y=1.25+1.5*Math.sin(k*PI)*(1-k*.3)-k*.75;const d=hyp(P.x-f.x,P.z-f.z);if(k>.5&&P.air&&d<1.15&&Math.abs(f.y-P.y-.45)<.95){f.st='held';f.t=0;P.holding=true;award('Frisbee Catch!',80);ev('frisbee');sfx.chime(1);buzz(30);toast('Bring it back for bonus points');}else if(k>=1){f.st='down';f.t=0;}}
    else if(f.st==='held'){P.mouth.getWorldPosition(_t2);f.x=_t2.x;f.y=_t2.y;f.z=_t2.z;if(hyp(P.x-N.thrower.x,P.z-N.thrower.z)<2){N.fris=null;P.holding=!!carried;N.thrower.wave=2;N.thrower.throwT=4;award('Good Return!',40);burst('heart',P.x,.6,P.z,8);}else if(f.t>30){N.fris=null;P.holding=!!carried;}}
    else{f.y=.03;if(f.t>5)N.fris=null;}
    frisM.position.set(f.x,f.y,f.z);frisM.rotation.set(f.st==='fly'?.12:0,t*(f.st==='fly'?19:0),0);}
  // snowmen
  for(const s of N.snowmen){if(s.t>0){s.t-=dt;if(s.t<=0){s.m.visible=true;s.c.r=.45;}}else if(g.zoomT>0&&P.speed>3.6&&hyp(s.x-P.x,s.z-P.z)<1.0){s.t=30;s.m.visible=false;s.c.r=.001;burst('snow',s.x,.4,s.z,70,{l:1.3});burst('snow',s.x,1.1,s.z,40,{s:.1});award('Snowman Smoosh!',45);ev('smoosh');sfx.land('snow');buzz(50);}}
  // blowing leaves
  n=0;if(WX.rain<.5&&N.leaves.length){for(const l of N.leaves){if(hyp(l.x-P.x,l.z-P.z)>15){const a=Math.random()*TAU,d=7+Math.random()*6;l.x=P.x+Math.cos(a)*d-3;l.z=P.z+Math.sin(a)*d;l.y=.2+Math.random();}l.x+=(1.1+Math.sin(t*1.7+l.p)*.6)*dt;l.z+=(.35+Math.cos(t*1.3+l.p)*.6)*dt;l.y=.1+Math.abs(Math.sin(t*.9+l.p))*.75;leafM.setMatrixAt(n++,MX(l.x,l.y,l.z,t+l.p,1,1,1,Math.sin(t*3+l.p)*.9,t*2+l.p));}}leafM.count=n;leafM.instanceMatrix.needsUpdate=true;
  // lizards
  for(const l of N.lizards){const d=hyp(l.x-P.x,l.z-P.z);l.t+=dt;if(!l.st&&d<2.6&&P.speed>1.2){l.st=1;l.t=0;l.yaw=Math.atan2(l.x-P.x,l.z-P.z)+(Math.random()-.5);l.c=1;}if(l.st){l.x+=Math.sin(l.yaw)*4.6*dt;l.z+=Math.cos(l.yaw)*4.6*dt;l.yaw+=Math.sin(l.t*22)*.05;if(l.c&&l.t>.5&&d<6){l.c=0;award('Lizard Zoom!',25);ev('lizard');}if(l.t>1.4){l.st=2;if(l.t>16){const p=near2(P,14,26,(x,z)=>surface(x,z)==='path');if(p){l.x=p[0];l.z=p[1];l.st=0;}l.t=2;}l.m.visible=false;}}l.m.visible=l.st<2&&d<30&&!U.uNight.value;l.m.position.set(l.x,groundY(l.x,l.z)+(l.st?0:Math.max(0,Math.sin(t*5+l.x))*.012*(Math.sin(t*.7+l.x)>.3)),l.z);l.m.rotation.y=l.yaw+(l.st?Math.sin(t*40)*.2:0);l.m.scale.setScalar(1.25);}
  // one unhurried car that always stops for a dog
  const c=N.car;if(c){if(!c.on){c.t-=dt;if(c.t<0){const q=pick(Math.random,c.rds),rv=Math.random()<.5,a=rv?q.c:q.a,b=rv?q.a:q.c,L=hyp(b[0]-a[0],b[1]-a[1]);Object.assign(c,{on:1,s:0,L,ax:a[0],az:a[1],ux:(b[0]-a[0])/L,uz:(b[1]-a[1])/L,o:q.w>12?2.5:1.45,v:0,w:0});}}
    else{const x=c.ax+c.ux*c.s-c.uz*c.o,z=c.az+c.uz*c.s+c.ux*c.o,al=(P.x-x)*c.ux+(P.z-z)*c.uz,la=Math.abs((P.x-x)*c.uz-(P.z-z)*c.ux),st=al>0&&al<9.5&&la<2.3;c.v=damp(c.v,st?0:7.2,st?3.4:.8,dt);if(st&&c.v<.4&&!c.w){c.w=1;award('Cars wait for royalty',5,{trick:false});sfx.beep();}c.s+=c.v*dt;const d=hyp(P.x-x,P.z-z);A.carNear=clamp(1-d/28)*clamp(c.v/6);if(c.s>c.L){c.on=0;c.t=14+Math.random()*22;A.carNear=0;}
      const k=smooth(0,5,c.s)*smooth(0,5,c.L-c.s);carM.visible=k>.02&&d<120;carM.setMatrixAt(0,MX(x,-.12,z,Math.atan2(-c.uz,c.ux),k));carM.instanceMatrix.needsUpdate=true;if(la<1.15&&Math.abs(al)<2.5){const sd=((P.x-x)*-c.uz+(P.z-z)*c.ux)>0?1:-1;P.x+=-c.uz*sd*dt*4;P.z+=c.ux*sd*dt*4;}}if(!c.on)carM.visible=false;}}
function featuresTick(dt){const g=G2;for(const k in g.cool)g.cool[k]-=dt;for(const d of N.dogs)if(d.hint>0)d.hint-=dt;g.landT+=dt;
  if(g.comboT>0){g.comboT-=dt;if(g.comboT<=0){if(g.combo>=6)toast(g.combo+' trick combo!');g.combo=0;drawScore();}}$('#combo').style.setProperty('--c',clamp(g.comboT/3.6));
  let w=0;for(const h of everybody()){const d=hyp(h.x-P.x,h.z-P.z);if(d<9&&(h.watch>0||h.snap>0||h.shock>0||N.kids.includes(h)||h===N.thrower))w++;}if(w!==g.watch){g.watch=w;drawScore();}
  // zoomies
  if(g.zoomT>0){g.zoomT-=dt;g.zDist+=P.speed*dt;if(g.zDist>5){g.zDist=0;award(surf==='snow'?'Snow Zoom!':'Zoom!',surf==='snow'?9:6,{fresh:surf==='snow'});}g.tAcc+=angD(g.py??P.yaw,P.yaw);g.tT+=dt;if(Math.abs(g.tAcc)>=TAU*.94){g.tAcc=0;g.tT=0;award('Zoomie Loop!',60);ev('loop');burst(surf==='snow'?'snow':'dust',P.x,.05,P.z,30);}if(g.tT>4){g.tAcc*=.5;g.tT=1.5;}if(Math.random()<dt*30)burst(surf==='snow'?'snow':'dust',P.x,.03,P.z,1);if(g.zoomT<=0)toast('Phew.');drawScore();}g.py=P.yaw;
  // leash tugs
  g.tug=damp(g.tug,g.tugT>0?1:0,8,dt);g.tugT-=dt;if(P.speed>2.7&&g.zoomT<=0)g.pullT+=dt;else g.pullT=0;if(g.pullT>1.1&&!(g.cool.pull>0)){g.cool.pull=9;g.tugT=.5;camera.fov+=2.5;award('Leash Tug!',8,{trick:false});sfx.creak();sfx.jingle(.05);buzz([12,25,12]);}
  const hd=hyp(P.x-W.map.start[0],P.z-W.map.start[1]);g.askT-=dt*(P.speed<.4||left&&hd<16?1:.15);if(g.ask>0){g.ask-=dt;g.tugT=.3;if(Math.random()<dt*1.6){sfx.jingle(.03);P.x-=Math.sin(camYaw)*.03;P.z-=Math.cos(camYaw)*.03;}$('#scream').classList.toggle('hot',g.ask>0);if(g.ask<=0)$('#scream').classList.remove('hot');}
  else{$('#scream').classList.remove('hot');if(g.askT<0&&free()){g.askT=70+Math.random()*50;g.ask=7;toast(left&&hd<16?'🦮 Almost home... SCREAM to plant your feet!':'🦮 Tug tug. Your human wants to go. SCREAM to brake!');sfx.creak();}}
  if(puddleAt(P.x,P.z)&&!P.air&&P.speed>2.2)splash();
  if(onIce(P.x,P.z)&&!P.air&&hyp(g.vx,g.vz)>1.6){g.glide+=dt;if(g.glide>.9){g.glide=0;award('Ice Glide',12);ev('glide');}}
  if(g.spin>0){const d=Math.min(g.spin,dt*9);g.spin-=d;P.yaw+=d;}if(g.tiltT>0){g.tiltT-=dt;P.tilt=.55*Math.sin(clamp(1-g.tiltT/1.15)*PI);}
  P.sink=damp(P.sink||0,surf==='snow'&&!onIce(P.x,P.z)?.055:0,9,dt);
  walkersTick(dt);toysTick(dt);}

/* ---------- outfits, bought with treats ---------- */
const WEAR=[['collar','neck','Red Collar',0],['scarf','neck','Knit Scarf',60],['beanie','head','Bobble Beanie',100],['booties','feet','Snow Booties',200],['shades','face','Sunglasses',260],['jacket','back','Puffy Jacket',320],['straw','head','Straw Hat',420],['flowers','neck','Flower Collar',650],['pack','back','Tiny Backpack',850],['crown','head','Royal Crown',1600],['detective','head','Detective Cap',0]];
const wearOpen=id=>id==='detective'?Object.keys(save.finds).length>=12:id==='collar'||(save.owned||[]).includes(id);
function wearOn(D,ring){const S=D.S,hs=S.hs,b=D.b,w=save.wear||{},add=(bone,g,x,y,z,rx=0,ry=0,rz=0)=>{const m=new T.Mesh(g,M.cloth);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;b[bone].add(m);D.gear.push(m);return m;},H=(g,y,z=0,rx=0)=>add(B.head,g,0,y*hs,z*hs,rx);
  const nk=[0,S.ny+.03,S.nz+.03];if(w.neck==='collar')ring(B.neck,nk,-.80,.011,.021,'#c8202a');if(w.neck==='scarf'){for(let i=0;i<4;i++)ring(B.neck,[0,nk[1]-.012+i*.010,nk[2]-.010+i*.009],-.80,.0165,.024+(i%3?.004:0),i===1?'#f4f4f0':'#2f6fa8');add(B.neck,merge([box(.05,.15,.018,{c:'#2f6fa8'}),box(.052,.03,.02,{y:-.05,c:'#f4f4f0'})]),.045,-.06,.105*S.g,-.25,.2,.2);}
  if(w.neck==='flowers')for(let i=0;i<14;i++){const a=i/14*TAU,dx=Math.sin(a),dy=-Math.cos(a)*Math.cos(-.8),dz=-Math.cos(a)*Math.sin(-.8);let r0=.04;for(let k=0;k<60&&sdAll(S.pr,nk[0]+dx*r0,nk[1]+dy*r0,nk[2]+dz*r0)<0;k++)r0+=.003;r0+=.02;const c=['#ff8ac0','#fff0b0','#ff9a5a','#ffffff'][i%4],j=S.jp[B.neck];add(B.neck,merge([0,1,2,3,4].map(k=>sph(.010,{x:Math.cos(k*1.257)*.011,y:Math.sin(k*1.257)*.011,c},6,5)).concat([sph(.007,{z:.005,c:'#e8a020'},6,5)])),nk[0]+dx*r0-j[0],nk[1]+dy*r0-j[1],nk[2]+dz*r0-j[2],Math.atan2(-dy,Math.hypot(dx,dz)),Math.atan2(dx,dz));}
  if(w.head==='beanie')H(merge([geo(new T.SphereGeometry(.079,20,10,0,TAU,0,PI*.52),{sy:.95,c:'#e8443c'}),geo(new T.TorusGeometry(.078,.014,8,24),{rx:PI/2,y:.002,c:'#fff6ea'}),sph(.024,{y:.084,c:'#fff6ea'},10,8)]).scale(hs,hs,hs),.062,-.012,-.12);
  if(w.head==='straw')H(merge([cyl(.165,.168,.008,28,{c:'#e8c87a'}),cyl(.068,.08,.062,20,{y:.034,c:'#eacb80'}),cyl(.0805,.082,.018,20,{y:.012,c:'#c23a2a'})]).scale(hs,hs,hs),.098,-.008,-.08);
  if(w.head==='crown')H(merge([geo(new T.CylinderGeometry(.056,.052,.032,20,1,true),{c:'#f0b828'}),geo(new T.CylinderGeometry(.055,.051,.032,20,1,true),{sx:-1,c:'#c08a10'}),...[0,1,2,3,4,5,6].map(i=>geo(new T.ConeGeometry(.012,.036,4),{x:Math.sin(i*TAU/7)*.054,z:Math.cos(i*TAU/7)*.054,y:.03,c:'#f0b828'})),...[0,1,2,3,4,5,6].map(i=>sph(.006,{x:Math.sin(i*TAU/7)*.054,z:Math.cos(i*TAU/7)*.054,y:.05,c:i&1?'#d02a3a':'#3a7ad0'},7,5))]).scale(hs,hs,hs),.118,-.004,-.06);
  if(w.head==='detective')H(merge([geo(new T.SphereGeometry(.08,20,10,0,TAU,0,PI*.5),{sy:.86,sz:1.05,c:'#8a6236'}),box(.105,.008,.07,{z:.095,y:-.002,rx:.28,c:'#6b4a28'}),box(.105,.008,.06,{z:-.095,y:-.002,rx:-.28,c:'#6b4a28'}),sph(.012,{y:.07,c:'#6b4a28'},8,6)]).scale(hs,hs,hs),.066,-.01,-.1);
  if(w.face==='shades'){for(const e of D.eyes){const m=new T.Mesh(cyl(.0235*hs,.0235*hs,.005*hs,20,{rx:PI/2,c:'#0c0c10'}),gloss());m.position.copy(e.position);m.position.z+=.014*hs;m.position.x*=1.05;m.rotation.set(-.1,Math.sign(e.position.x)*.32,0);b[B.head].add(m);D.gear.push(m);}const e=D.eyes[0].position;add(B.head,box(.034*hs,.006*hs,.006*hs,{c:'#0c0c10'}),0,e.y+.006*hs,e.z+.024*hs);for(const s of[1,-1])add(B.head,box(.005*hs,.006*hs,.085*hs,{c:'#0c0c10'}),s*.071*hs,e.y+.006*hs,e.z-.03*hs,0,s*.28);}
  if(w.back==='jacket')for(let i=0;i<6;i++)ring(i<3?B.chest:B.hips,[0,.356+S.dy,(.055-i*.034)*S.bl],0,.024,.021+(i&1?.003:0),i&1?'#f0b428':'#e8a418');
  // clothes press the coat flat, so nothing pokes through
  if(D.fur){const ge=D.fur.geometry,A=ge.attributes.aFur,SI=ge.attributes.skinIndex,PO=ge.attributes.position,NN=ge.attributes.normal;D.fur0=D.fur0||A.array.slice();const paw=[B.FLp,B.FRp,B.BLp,B.BRp];if(D.fur0.length===A.array.length){for(let i=0;i<A.count;i++){let k=1;const bn=SI.getX(i),y=PO.getY(i),z=PO.getZ(i);if(w.feet==='booties'&&(paw.includes(bn)||y<.075))k=0;if(w.back==='jacket'&&(bn===B.chest||bn===B.hips)&&z<.080*S.bl&&z>-.135*S.bl)k=.05;if((w.neck==='scarf')&&bn===B.neck)k=.45;if((w.head==='beanie'||w.head==='detective')&&bn===B.head&&y>S.hy+.070*hs&&z<S.hz+.05*hs)k=.15;A.array[i]=D.fur0[i]*k;}A.needsUpdate=true;}}
  if(w.back==='pack'){const y=.35+S.dy+.115*S.g-S.jp[1][1];add(B.chest,merge([box(.105,.075,.13,{y:.04,c:'#3a9a5a'}),box(.107,.02,.05,{y:.078,z:.03,c:'#f2d08a'}),box(.07,.045,.02,{y:.035,z:-.072,c:'#2f7f4a'}),box(.012,.03,.012,{y:.085,z:-.02,c:'#f2d08a'})]),0,y,.0);ring(B.chest,[0,.352+S.dy,.075*S.bl],0,.009,.026,'#2a5a3a');ring(B.chest,[0,.352+S.dy,-.02*S.bl],0,.009,.026,'#2a5a3a');}
  if(w.feet==='booties')for(const i of[B.FLp,B.FRp,B.BLp,B.BRp]){const f=i<15;add(i,merge([sph(.040,{sy:.84,sz:1.50,z:.004,c:'#d8322c'},16,11),cyl(.029,.031,.03,12,{y:.032,z:-.014,c:'#d8322c'}),cyl(.032,.032,.01,12,{y:.047,z:-.014,c:'#fff6ea'})]),0,.026-S.jp[i][1],f?.014:.036);}}
function wearShop(){save.wear=save.wear||{};save.owned=save.owned||[];return`<h3>Outfits <em>🦴 ${Math.floor(save.treats||0)} treats</em></h3><div class="wears">${WEAR.map(([id,sl,n,c])=>{const o=wearOpen(id),on=save.wear[sl]===id;return`<button data-w="${id}" class="${on?'on':''} ${o?'':'lock'}">${n}<small>${on?'Wearing':o?'Yours':id==='detective'?'Find 12 treasures':'🦴 '+c}</small></button>`;}).join('')}</div>`;}
function wearTap(id){const w=WEAR.find(a=>a[0]===id);if(!wearOpen(id)){if(id!=='detective'&&(save.treats||0)>=w[3]){save.treats-=w[3];save.owned.push(id);sfx.chime(1);}else{toast(id==='detective'?'Find 12 treasures to earn this':'Earn treats by doing tricks on walks');sfx.pop();return;}}save.wear[w[1]]=save.wear[w[1]]===id?null:id;if(save.wear.neck&&w[1]==='neck')save.bandana=0;dressUp();persist();}

/* ---------- end of the walk ---------- */
const STATN={dive:'Snoot Dives',boing:'Snow Boings',wiggle:'Rolls',photo:'Photos',brake:'Shiba Brakes',loop:'Zoomie Loops',smoosh:'Snowmen smooshed',catch:'Snowballs caught',glide:'Ice glides',frisbee:'Frisbees caught',bestpal:'New Best Pals',puddle:'Puddle splashes',leaf:'Leaf pounces',lizard:'Lizards chased',mails:'Pee-mails read',birds:'Bird flocks scattered',squirrel:'Squirrels treed',cat:'Cat stare-downs',find:'Treasures',give:'Lost things returned',friend:'New friends',night:'Night critters',hdig:'Digs',hroll:'Growly rolls',hlap:'Whole house loops',hlaunch:'Couch launches',hnap:'Naps',hpuz:'Puzzles solved'};
function results(home){const g=G2,b=save.bests=save.bests||{},nb=g.score>(b[place]||0)&&g.score>0;if(nb)b[place]=g.score;persist();if(g.score<=0)return false;state='pause';inp.m=0;inp.id=null;$('#stick').classList.remove('on');const st=Object.entries(g.stats).filter(([k,v])=>STATN[k]&&v>0).sort((a,b)=>b[1]-a[1]).slice(0,6);
  sheetBack=()=>{if(home)goTitle();else{resume();}};sheet(`<h2>${W.home?'Good chaos!':home?'Good walk!':'Home sweet home'}</h2><div class="big">${g.score.toLocaleString('en-US')}</div><p class="ctr">${esc(save.name)} is a <b>${rankOf(g.score)}</b>${nb?'<br>New best for '+PLACES[place].name:''}</p><div class="stats three"><div><b>${g.maxCombo}</b>best combo</div><div><b>+${Math.floor(g.score/20)}</b>treats 🦴</div><div><b>${save.streak}</b>day streak</div></div>${st.map(([k,v])=>`<div class="line"><span>${STATN[k]}</span><b>${v}</b></div>`).join('')}<button class="go" id="r1">${home?'Nice':'Keep walking'}</button>${home?'':'<button id="r3">Go inside</button><button id="r2">Rest for now</button>'}`,'pause');on('#r1',()=>closeSheet());on('#r3',()=>goTo('home'));if(!home)on('#r2',()=>{sheetBack=null;SH.hidden=true;goTitle();});return true;}
function goTitle(){if(H&&H.grid)gridEnd();$('#toasts').innerHTML='';$('#card').classList.remove('on');endQuest();drop();tag=null;cards=[];timers.length=0;N.fris=null;resetWalk();resetDog();showTitle();}

/* =====================================================================
   INTERFACE
   ===================================================================== */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toast(t,c=''){const e=document.createElement('div');e.className='toast '+c;e.textContent=t;$('#toasts').prepend(e);while($('#toasts').children.length>2)$('#toasts').lastChild.remove();setTimeout(()=>e.classList.add('out'),2900);setTimeout(()=>e.remove(),3400);}
let cardT=0;function card(i,t,b){cards.push([i,t,b]);if(!cardT)nextCard();}
function nextCard(){const c=cards.shift(),e=$('#card');if(!c||state!=='play'&&state!=='pause'){e.classList.remove('on');cardT=0;return;}e.innerHTML=`<i>${c[0]}</i><div><b>${esc(c[1])}</b><p>${esc(c[2])}</p></div>`;e.classList.add('on');sfx.pop();clearTimeout(cardT);cardT=setTimeout(()=>{e.classList.remove('on');cardT=setTimeout(nextCard,320);},cards.length?3000:4600);}
function drawJoy(){$('#joyfill').style.transform=`scaleX(${joyV/100})`;$('#joy').classList.toggle('full',joyV>=100);}
function drawTasks(){const d=tasks.filter(k=>save.done[pk(k)]).length;$('#tasks').innerHTML=`<header><b>${W.home?'Today at home':'Today’s walkies'}</b><span>${d}/${tasks.length}</span></header><ul>${tasks.map(k=>{const n=Math.min(TASKS[k][1],Math.floor(save.prog[pk(k)]||0)),x=save.done[pk(k)];return`<li class="${x?'done':''}"><s></s>${esc(label(k))}${TASKS[k][1]>1&&!x?` <em>${n}/${TASKS[k][1]}</em>`:''}</li>`;}).join('')}</ul>`;}
function drawGoal(){const e=$('#goal');let t='',c=null;if(quest){t={dig:'Follow the scent',lost:'Follow the scent',keys:'Follow the scent',friend:'Find your friend',return:'Bring toy to '+(quest.dog?FRIENDS[quest.dog.id].n:''),keysback:'Return the keys'}[quest.k];c=quest.end;}else if(!goalHit&&PLACES[place].goal){t='To '+PLACES[place].goalName;c=PLACES[place].goal;}else if(left){t='Home, whenever you like';c=[W.map.start[0],W.map.start[1]];}
  e.hidden=!t;if(!t)return;e.dataset.x=c[0];e.dataset.z=c[1];$('#goalt').textContent=t;goalTick();}
function goalTick(){const e=$('#goal');if(e.hidden)return;let x=+e.dataset.x,z=+e.dataset.z;if(quest&&quest.end){x=quest.end[0];z=quest.end[1];}const d=hyp(x-P.x,z-P.z),a=angD(cam.yaw??camYaw,Math.atan2(x-P.x,z-P.z));$('#arrow').style.transform=`rotate(${-a}rad)`;$('#dist').textContent=Math.round(d)+' m';}
function homeCard(){markWalked();drawGoal();joy(6);sfx.chime(2);card('🏠','Home sweet home',`${save.name} has walked ${(save.dist/1609.34).toFixed(1)} miles with you so far. Go around again, or rest from the menu.`);goalHit=false;drawGoal();later(2600,()=>{if(state==='play')results(false);});}
const SH=$('#sheet');
function sheet(html,cls=''){SH.hidden=false;SH.className=cls;SH.innerHTML=`<div class="in">${html}</div>`;SH.scrollTop=0;}
let sheetBack=null;function closeSheet(){SH.hidden=true;const f=sheetBack;sheetBack=null;if(f)f();}
function on(sel,f){SH.querySelectorAll(sel).forEach(e=>e.addEventListener('click',()=>{audioInit();sfx.pop();f(e);}));}
const seg=(k,opts)=>`<div class="seg" data-k="${k}">${opts.map(([v,t])=>`<button data-v="${v}" class="${String(save[k])===String(v)?'on':''}">${t}</button>`).join('')}</div>`;
function showTitle(){state='title';titlePose();document.body.className='title';$('#title').hidden=false;$('#hud').hidden=true;checkDay();const tdy=save.lastDay===dayKey();
  $('#title').innerHTML=`<div class="logo"><h1>Shibark</h1><p>${esc(save.name)} ${W.home?'has the run of the house':'is ready for walkies'}</p></div><div class="bottom"><div class="streak">${save.streak&&(tdy||save.lastDay)?`<b>🔥 ${tdy?save.streak:save.streak} day${save.streak===1?'':'s'}</b><span>${tdy?'Walked today':'Walk today to keep it going'}</span>`:'<b>Day one</b><span>A walk today starts your streak</span>'}</div>
  <div class="places">${['home','a','b','park','snow'].filter(k=>MAPS[k==='snow'?'park':k]).map(k=>`<button data-p="${k}" class="${k===place?'on':''}"><i>${PLACES[k].icon}</i><b>${PLACES[k].name}</b></button>`).join('')}</div><button class="go" id="go">${W.home?'Play inside':'Grab the leash'}</button><div class="row"><button id="tDog">My dog</button><button id="tJour">Journal</button><button id="tSet">Settings</button></div></div>`;
  $('#title').querySelectorAll('[data-p]').forEach(b=>b.addEventListener('click',async()=>{audioInit();if(b.dataset.p!==place){place=b.dataset.p;save.place=place;persist();await loadPlace();}showTitle();}));
  $('#go').addEventListener('click',()=>{audioInit();startWalk();});$('#tDog').addEventListener('click',()=>showDress());$('#tJour').addEventListener('click',()=>showJournal(null));$('#tSet').addEventListener('click',()=>showSettings(null));}
const BANDS=[['None',null],['Vermilion','#d8401f'],['Indigo','#2c4a8c'],['Matcha','#7a9a3a'],['Sakura','#f0a0b8'],['Marigold','#f0b020']];
function dressUp(){P.dress((save.wear||{}).back==='jacket'?'#e8a418':'#8c1f28',BANDS[save.bandana]&&BANDS[save.bandana][1]);}
function showDress(){state='dress';$('#title').hidden=true;const draw=()=>{sheet(`<div class="grab"></div><label class="nm">Name <input id="nm" maxlength="14" value="${esc(save.name)}"></label><h3>Coat</h3><div class="coats">${Object.entries(COATS).map(([k,c])=>`<button data-c="${k}" class="${save.coat===k?'on':''}"><i style="background:linear-gradient(135deg,${c.base} 55%,${c.tan||c.cream} 56%)"></i>${c.n}</button>`).join('')}</div><p class="sub">${COATS[save.coat].d}</p><h3>Bandana</h3><div class="bands">${BANDS.map((b,i)=>`<button data-b="${i}" class="${save.bandana===i?'on':''}" aria-label="${b[0]}"><i style="background:${b[1]||'transparent'}">${b[1]?'':'✕'}</i></button>`).join('')}</div>${wearShop()}<button class="go" id="ok">Looking good</button>`,'dress');on('[data-w]',e=>{wearTap(e.dataset.w);const y=SH.querySelector('.in').scrollTop;draw();SH.querySelector('.in').scrollTop=y;});
    on('[data-c]',e=>{save.coat=e.dataset.c;makePlayer();draw();P.hop(1.9);});on('[data-b]',e=>{save.bandana=+e.dataset.b;if(save.bandana&&save.wear)save.wear.neck=null;dressUp();draw();});on('#ok',()=>closeSheet());$('#nm').addEventListener('input',e=>{save.name=e.target.value.trim()||'Kitsu';persist();});persist();};sheetBack=()=>showTitle();draw();}
function showJournal(back){sheetBack=back;const fr=Object.entries(FRIENDS).filter(([k])=>HOODDOGS.park.includes(k));sheet(`<h2>Journal</h2><div class="stats"><div><b>${save.streak}</b>day streak</div><div><b>${save.best}</b>best streak</div><div><b>${(save.dist/1609.34).toFixed(1)}</b>miles</div><div><b>${save.mails}</b>pee-mails</div></div><h3>Treasure shelf <em>${Object.keys(save.finds).length}/${FINDS.length}</em></h3><div class="finds">${FINDS.map((f,i)=>`<div class="${save.finds[i]?'got':''}"><i>${save.finds[i]?f[0]:'?'}</i>${save.finds[i]?esc(f[1]):'Not found yet'}</div>`).join('')}</div><h3>Friends</h3>${fr.map(([k,f])=>`<div class="fr ${save.friends[k]?'':'un'}"><b>${save.friends[k]?f.n:'A dog you have not met'}</b><span>${save.friends[k]?'♥'.repeat(Math.min(5,Math.ceil(save.friends[k]/2))):''}</span><p>${save.friends[k]?((save.pals||{})[k]?'<b>Best Pals.</b> ':'Favorite hello: '+f.likes.map(x=>TI[x]).join(' → ')+'. ')+f.d:'Out there somewhere, being good.'}</p></div>`).join('')}<div class="fact">${FACTS[Math.random()*FACTS.length|0]}</div><button class="go" id="ok">Back</button>`,'page');on('#ok',closeSheet);}
function showSettings(back){sheetBack=back;const draw=()=>{sheet(`<h2>Settings</h2><h3>Time of day</h3>${seg('tod',[['flow','Flow'],['morning','Morning'],['golden','Golden'],['dusk','Dusk']])}<h3>Weather</h3>${seg('weather',[['auto','Daily'],['clear','Clear'],['cloud','Cloudy'],['rain','Drizzle']])}<h3>Graphics</h3>${seg('quality',[['high','High'],['balanced','Balanced']])}<p class="sub">Resolution also adjusts itself to keep the walk smooth. Balanced trims fur, grass and view distance.</p><h3>Sound</h3>${seg('sound',[[1,'On'],[0,'Off']])}<h3>Music</h3>${seg('music',[[1,'On'],[0,'Off']])}<h3>Points and combos</h3>${seg('points',[[1,'Show'],[0,'Hide']])}<h3>Vibration</h3>${seg('haptics',[[1,'On'],[0,'Off']])}<h3>Stick side (landscape)</h3>${seg('stickRight',[[0,'Left'],[1,'Right']])}<p class="sub">Shibark ${VERSION}. Works offline, collects nothing. Built with Three.js.</p><button class="go" id="ok">Done</button>`,'page');
    on('.seg button',e=>{const k=e.parentNode.dataset.k;let v=e.dataset.v;if(/^\d$/.test(v))v=+v;const old=save[k];save[k]=v;persist();if(k==='quality'&&old!==v){location.reload();return;}if(k==='sound'&&A.master)A.master.gain.value=v?.9:0;if(k==='music'&&A.musicG)A.musicG.gain.value=v?.5:0;if(k==='points')drawScore();if(k==='tod')setTod();if(k==='weather')setWeather();draw();});on('#ok',closeSheet);};draw();}
function pause(){if(state!=='play')return;state='pause';inp.m=0;inp.id=null;$('#stick').classList.remove('on');for(const k in keys)keys[k]=0;persist();sheetBack=()=>{if(state==='pause')resume();};
  sheet(`<h2>Taking a breather</h2><p class="sub">${FACTS[Math.random()*FACTS.length|0]}</p><button class="go" id="r">${W.home?'Keep playing':'Keep walking'}</button>${W.home?'<button id="z">Puzzles</button>':''}<button id="j">Journal</button><button id="s">Settings</button>${W.home?'<button id="w">Go for a walk</button>':'<button id="h">Go inside</button>'}<button id="t">${W.home?'Back to title':'Head home'}</button>`,'pause');on('#z',()=>{sheetBack=null;puzSheet();});on('#w',()=>{sheetBack=null;doorSheet();});on('#h',()=>goTo('home'));on('#r',()=>closeSheet());on('#j',()=>showJournal(()=>{state='play';pause();}));on('#s',()=>showSettings(()=>{state='play';pause();}));on('#t',()=>{sheetBack=null;SH.hidden=true;state='play';goHome();});}
function resume(){SH.hidden=true;sheetBack=null;state='play';}
function goHome(){timers.length=0;if(!results(true))goTitle();}

/* ---------- time and weather ---------- */
function setTod(snap){const m={morning:0,golden:2,dusk:3};if(save.tod==='flow'){if(todCur==null)todCur=1.75;}else{todTarget=m[save.tod];if(snap||todCur==null||state!=='play')todCur=todTarget;}}
let todTarget=2;
function todTick(dt){if(save.tod==='flow'){const i=Math.floor(todCur)%4,f=todCur%1;/* linger on golden hour */const sp=(i===1&&f>.55||i===2&&f<.45)?.0032:(i===3&&f>.3)?.03:.0085;todCur=(todCur+dt*sp)%4;}else{let d=(todTarget-todCur)%4;if(d<0)d+=4;if(d>.002)todCur=(todCur+Math.min(d,dt*.5))%4;}applyTOD(todCur);}
function setWeather(){let w=save.weather;if(w==='auto'){const r=rng(hashStr(dayKey()+'wx'))();w=r<.64?'clear':r<.84?'cloud':'rain';if(!save.days)w='clear';}WX.auto=w;WX.tr=w==='rain'&&!(W.map&&W.map.snow)?1:0;WX.to=w==='cloud'||w==='rain'&&W.map&&W.map.snow?.7:0;WX.over??=0;}
function wxTick(dt,snap){const k=snap?1:Math.min(1,dt*.35);WX.rain+=(WX.tr-WX.rain)*k;WX.over+=(WX.to-WX.over)*k;U.uWet.value+=(WX.tr-U.uWet.value)*(snap?1:Math.min(1,dt*(WX.tr?.12:.03)));U.uWind.value=.45+.28*Math.sin(U.uTime.value*.21)+.2*Math.sin(U.uTime.value*.53+1)+WX.rain*.25;}

const WAXED=["#.............S.....r.r...................G.#.#.:2", ".........r#.......#..Sr.........G....#.........#:3", "...#.........#..#..b.r.....G.#......#..S........:4", "....#..#...#...br.#.S.......#G.................#:5", ".##..............r..#...#..b.#..S........#G#....:6", ".#..G#......r......##.......##......bS.#....b...:7", "..#....#..#.G.S...#.r.#b.#.....#br.#............:8", "...#..#.......#...........b.##b##......Sr....#.G:9", "........rb.###...S#...#.#..b...G#.#.b.......r..#:10", "#.......#.....S..#...#..#b..G..#...r.##.b.....#b:11", ".....#rr.#b.#.bS....#.....#..#.#.G#..b.......##.:13", "....b#.##.......#..#.r..#b..r....G....S#...##.b#:15"],BOXES=[".......BS........#.......#.......#.....#..x#....:9", "...#.x.#..#....#......S....#B.......#.#.........:13", "#.x....#......x....#...#...B..SB......#..#......:20", "..S.#..#B.#..B..#......##...........#.x...x.....:24", "...x##.......B.#..S...##.#..B...............#..x:29", "...##.....B..B#.......S.#....#.........#x##.x...:37", "#x.#...x..#.....#...#.#....BB.#.B....S...#.....x:34", ".......B.......BB#..#..x..x..#.#...#.x..#.#...S#:43", ".#......B#.....#.....BB..##....#x..x..#x#....S..:54", "#...S..B.B...##.##.#.Bx..#.....#x#........x.....:56", "##......###...#..x.....x..#.Sx....##.BBB........:59", "....#....B..#.#.B...#.#x.x#.B.....#.S.x.#..#..#.:79"];
/* =====================================================================
   HOME: an invented little house. Five rooms, soft things that bunch up
   when dug, furniture to climb, a robot vacuum, and one patient human.
   ===================================================================== */
const HW=8,HD=6,HH=2.5,WT=.14; // house is 16 x 12 m, walls 2.5 m
MAPS.home={id:'home',home:1,half:20,start:[-4.7,1.25,PI*.75],roads:[],walks:[],bldgs:[],lots:[],greens:[]};
PLACES.home={name:'Home',sub:'Couch, zoomies and puzzles',goal:null,goalName:'',icon:'🏠'};HOODDOGS.home=[];
const ROOMS=[['living',-8,1,0,6,'#eadfca'],['kitchen',-8,-1.5,-6,0,'#cddccd'],['hall',-1.5,1.5,-6,0,'#f0e2cc'],['bedroom',1.5,8,-6,0,'#b9cbdb'],['sunroom',1,8,0,6,'#f3e8cf']];
const roomAt=(x,z)=>ROOMS.find(r=>x>r[1]&&x<r[2]&&z>r[3]&&z<r[4]);
let H=null; // everything about the house that is loaded right now

/* rounded box: soft edges make furniture read as furniture */
function rb(w,h,d,r=.05,o={}){const g=new T.BoxGeometry(w,h,d,5,5,5),p=g.attributes.position,n=g.attributes.normal,f=(v,s)=>{const i=Math.round((v/s+.5)*5);return[-s/2,-s/2+r*.3,-s/2+r,s/2-r,s/2-r*.3,s/2][i];};r=Math.min(r,w/2.01,h/2.01,d/2.01);
  for(let i=0;i<p.count;i++){const x=f(p.getX(i),w),y=f(p.getY(i),h),z=f(p.getZ(i),d),cx=clamp(x,-w/2+r,w/2-r),cy=clamp(y,-h/2+r,h/2-r),cz=clamp(z,-d/2+r,d/2-r);let nx=x-cx,ny=y-cy,nz=z-cz;const l=hyp(nx,ny,nz);if(l<1e-6)continue;nx/=l;ny/=l;nz/=l;p.setXYZ(i,cx+nx*r,cy+ny*r,cz+nz*r);n.setXYZ(i,nx,ny,nz);}
  return geo(g,o);}

/* a soft thing: a sheet of points that remembers being dug */
class Soft{constructor(o){Object.assign(this,{nx:28,nz:20,edge:.12,drop:.12,relax:.5,amp:.07,crown:.02},o);const{w,d,nx,nz}=this,n=(nx+1)*(nz+1);this.n=n;
    const g=this.g=new T.PlaneGeometry(w,d,nx,nz).rotateX(-PI/2);this.p=g.attributes.position;this.b0=new Float32Array(n);this.bx=new Float32Array(n);this.bz=new Float32Array(n);this.dx=new Float32Array(n);this.dy=new Float32Array(n);this.dz=new Float32Array(n);this.ry=new Float32Array(n);
    for(let i=0;i<n;i++){const x=this.bx[i]=this.p.getX(i),z=this.bz[i]=this.p.getZ(i),e=Math.min(w/2-Math.abs(x),d/2-Math.abs(z)),k=clamp(e/this.edge);this.b0[i]=this.round?0:-(1-Math.sqrt(1-(1-k)*(1-k)))*this.drop+this.crown*smooth(0,.5,e/Math.min(w,d)*2);if(this.rest0)this.ry[i]=this.rest0(x,z);}
    this.m=new T.Mesh(g,this.mat);this.m.position.set(this.x,this.h,this.z);this.m.rotation.y=this.ry0||0;this.m.castShadow=true;this.m.receiveShadow=true;this.m.userData.own=1;this.awake=1;this.step(0,true);}
  hit(x,z,m=0){return Math.abs(x-this.m.position.x)<this.w/2+m&&Math.abs(z-this.m.position.z)<this.d/2+m;}
  /* one paw stroke at (x,z): cloth under the paw goes down and is raked back along (fx,fz) */
  dig(x,z,fx,fz,k=1,r=.27){const px=x-this.m.position.x,pz=z-this.m.position.z,ph=Math.random()*TAU,A=this.amp;for(let i=0;i<this.n;i++){const X=this.bx[i]+this.dx[i]-px,Z=this.bz[i]+this.dz[i]-pz,al=X*fx+Z*fz,ac=-X*fz+Z*fx,d=hyp(al,ac);if(d<r*1.9){const f=Math.max(0,1-(d/r)**2),back=Math.max(0,1-((al+r*.95)/(r*.75))**2-(ac/(r*1.1))**2);
        const edge=smooth(0,this.edge*1.3,Math.min(this.w/2-Math.abs(this.bx[i]),this.d/2-Math.abs(this.bz[i])));
        this.dy[i]=clamp(this.dy[i]+(-f*f*.42+back*.46+(f+back)*.20*Math.sin(al*34+ac*7+ph))*A*.42*k,-A*.8,A*1.5)*(.25+.75*edge);
        const pull=(f*f+back*.3)*A*.30*k*edge;this.dx[i]=clamp(this.dx[i]-fx*pull,-A*1.6,A*1.6);this.dz[i]=clamp(this.dz[i]-fz*pull,-A*1.6,A*1.6);}}this.awake=3;}
  press(x,z,r,k){const px=x-this.m.position.x,pz=z-this.m.position.z;for(let i=0;i<this.n;i++){const d2=((this.bx[i]-px)**2+(this.bz[i]-pz)**2)/(r*r);if(d2<1)this.dy[i]=Math.max(-this.amp*.8,this.dy[i]-(1-d2)*k);}this.awake=Math.max(this.awake,1);}
  flat(){this.dx.fill(0);this.dy.fill(0);this.dz.fill(0);this.awake=1;}
  step(dt,force){if(this.awake<=0&&!force)return;this.awake-=dt*.25;const e=Math.exp(-this.relax*dt),P=this.p.array,lo=this.k==='rug'?-this.h+.006:-9;for(let i=0;i<this.n;i++){this.dx[i]*=e;this.dy[i]*=e;this.dz[i]*=e;P[i*3]=this.bx[i]+this.dx[i];P[i*3+1]=Math.max(lo,this.b0[i]+this.dy[i]+this.ry[i]);P[i*3+2]=this.bz[i]+this.dz[i];}
    const N=this.g.attributes.normal.array,s=this.nx+1;for(let j=0;j<=this.nz;j++)for(let i=0;i<=this.nx;i++){const k=j*s+i,l=i?k-1:k,r=i<this.nx?k+1:k,u=j?k-s:k,d=j<this.nz?k+s:k;const ax=P[r*3]-P[l*3],ay=P[r*3+1]-P[l*3+1],az=P[r*3+2]-P[l*3+2],bx=P[d*3]-P[u*3],by=P[d*3+1]-P[u*3+1],bz=P[d*3+2]-P[u*3+2];let nx=by*az-bz*ay,ny=bz*ax-bx*az,nz=bx*ay-by*ax;const q0=hyp(nx,ny,nz)||1;N[k*3]=nx/q0;N[k*3+1]=ny/q0;N[k*3+2]=nz/q0;}
    this.p.needsUpdate=true;this.g.attributes.normal.needsUpdate=true;}
}

/* ---------- materials that belong to the house ---------- */
const HM={};
function homeMats(){if(HM.obj)return;const fab=`{ vec3 an=abs(vWN); vec2 f=an.y>.6?vOP.xz:(an.x>an.z?vOP.zy:vOP.xy); float w=sin(f.x*520.)*sin(f.y*520.); diffuseColor.rgb*=.93+.06*w*smoothstep(3.,.8,length(vFV))+.14*(texture2D(uDet,f*.9).a-.5); }`;
  const cutP='uniform float uCut;uniform float uCy;',cut=`{ float dz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(vWP.y>uCy&&uCut>dz*.98+.01)discard; }`;
  HM.wall=()=>cutMat({vertexColors:true},{fpars:cutP,frag:`${cut} { float y=vWP.y; diffuseColor.rgb*=.95+.07*texture2D(uDet,(abs(vWN.x)>.5?vWP.zy:vWP.xy)*.35).b; if(abs(vWN.y)<.5){ float bb=step(y,.105); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.83,.77),bb); diffuseColor.rgb*=1.-.38*smoothstep(.016,.0,abs(y-.108)); diffuseColor.rgb*=.80+.20*smoothstep(0.,.55,y); diffuseColor.rgb*=.86+.14*smoothstep(2.5,2.1,y); } }`},.3);
  HM.tall=()=>cutMat({vertexColors:true,side:T.DoubleSide},{fpars:cutP,frag:cut},.06);
  const nr=` { float nd=length(vFV); if(nd<1.4){ float dz=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(nd<.95+dz*.35)discard; } }`;
  HM.obj=mat({vertexColors:true},{frag:`{ vec3 an=abs(vWN); vec2 f=an.y>.75?vOP.xz:(an.x>an.z?vOP.zy:vOP.xy); diffuseColor.rgb*=.92+.15*texture2D(uDet,f*.8).b; }`+nr});
  HM.fab=mat({vertexColors:true},{frag:fab+nr});
  HM.soft=(c,map)=>mat(map?{map}:{color:c},{frag:fab});
  HM.shade=mat({vertexColors:true,side:T.DoubleSide},{emis:'totalEmissiveRadiance+=vColor.rgb*vec3(1.,.72,.42)*uNight*1.7;'});
  HM.leaf=mat({vertexColors:true,side:T.DoubleSide},{frag:'diffuseColor.rgb*=.8+.4*vR;'+nr});
  if(!G.blob){const t=canvasTex(64,64,(g,w)=>{const a=g.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,'rgba(0,0,0,1)');a.addColorStop(.45,'rgba(0,0,0,.55)');a.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=a;g.fillRect(0,0,w,w);});M.blob=new T.MeshBasicMaterial({map:t,color:'#000',transparent:true,opacity:.5,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});G.blob=new T.PlaneGeometry(1,1).rotateX(-PI/2);}}
function cutMat(p,o,y){const m=mat(p,o),b=m.onBeforeCompile,c={value:0},cy={value:y};m.onBeforeCompile=s=>{b(s);s.uniforms.uCut=c;s.uniforms.uCy=cy;};m.userData.cut=c;m.shadowSide=T.DoubleSide;return m;}

/* ---------- pictures, rugs, fabrics ---------- */
function rugTex(kind,seed=1){const r=rng(seed);return canvasTex(512,kind==='runner'?1024:340,(g,w,h)=>{const P={living:['#8e4a3a','#eadfc8','#cf9356','#3d5a66'],runner:['#35565a','#efe0c2','#d07a3c','#7d3b2e'],bed:['#e9e2d4','#c9b79c','#a7bccb','#8a9bb0']}[kind];
    g.fillStyle=P[0];g.fillRect(0,0,w,h);g.strokeStyle=P[1];g.lineWidth=9;g.strokeRect(20,20,w-40,h-40);g.lineWidth=3;g.strokeRect(36,36,w-72,h-72);g.save();g.beginPath();g.rect(40,40,w-80,h-80);g.clip();
    const s=kind==='runner'?86:64;for(let y=-1;y<h/s+1;y++)for(let x=-1;x<w/s+1;x++){const cx=x*s+(y&1)*s/2,cy=y*s;for(const[k,c]of[[.5,P[2]],[.36,P[1]],[.24,P[3]],[.1,P[1]]]){g.fillStyle=c;g.beginPath();g.moveTo(cx,cy-s*k);g.lineTo(cx+s*k,cy);g.lineTo(cx,cy+s*k);g.lineTo(cx-s*k,cy);g.fill();}}g.restore();
    for(let i=0;i<9000;i++){g.fillStyle=r()<.5?'rgba(0,0,0,.05)':'rgba(255,255,255,.05)';g.fillRect(r()*w,r()*h,2+r()*3,1.5);}for(let y=0;y<h;y+=4){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,y,w,1.5);}});}
function throwTex(a,b,c){return canvasTex(256,256,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);g.globalAlpha=.55;for(const[o,s,k]of[[30,34,b],[108,14,c],[158,34,b],[226,10,c]]){g.fillStyle=k;g.fillRect(o,0,s,h);g.fillRect(0,o,w,s);}g.globalAlpha=1;for(let i=0;i<w;i+=3){g.fillStyle='rgba(255,255,255,.06)';g.fillRect(i,0,1,h);g.fillRect(0,i,w,1);}});}
function artTex(k){return canvasTex(256,320,(g,w,h)=>{const r=rng(k*77+3);g.fillStyle='#f6efe0';g.fillRect(0,0,w,h);g.save();g.beginPath();g.rect(26,26,w-52,h-52);g.clip();
    if(k===0){g.fillStyle='#f2c879';g.fillRect(0,0,w,h);g.fillStyle='#d8522a';g.beginPath();g.arc(150,120,48,0,TAU);g.fill();for(let i=0;i<4;i++){g.fillStyle=['#8fa9a6','#5f8385','#3f6468','#274347'][i];g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,170+i*30+Math.sin(x*.022+i*1.7)*18);g.lineTo(w,h);g.fill();}}
    else if(k===1){g.fillStyle='#23424a';g.fillRect(0,0,w,h);for(let i=0;i<26;i++){g.strokeStyle=['#f0c25a','#e57a3c','#f5e9cf'][i%3];g.lineWidth=5;const x=r()*w,y=r()*h;g.beginPath();g.arc(x,y,12+r()*26,r()*6,r()*6+2);g.stroke();}}
    else if(k===2){g.fillStyle='#dfe6df';g.fillRect(0,0,w,h);for(let i=0;i<7;i++){g.fillStyle=`hsl(${95+r()*50},${28+r()*20}%,${30+r()*22}%)`;g.save();g.translate(128,285);g.rotate((i-3)*.3);g.beginPath();g.ellipse(0,-115,15+r()*8,92,0,0,TAU);g.fill();g.restore();}}
    else{g.fillStyle='#e7b9a0';g.fillRect(0,0,w,h);for(let i=0;i<5;i++){g.fillStyle=['#b8503a','#f4e5cb','#5b7d8c','#e0a23e','#3b2e36'][i];g.fillRect(30+r()*90,30+i*50,70+r()*70,40);}}
    g.restore();g.strokeStyle='rgba(0,0,0,.15)';g.strokeRect(26,26,w-52,h-52);});}
function floorTex(shades){const S=q===Q.high?128:84,w=Math.round(2*HW*S),h=Math.round(2*HD*S);return canvasTex(w,h,(g)=>{const r=rng(4242),X=x=>(x+HW)*S,Z=z=>(z+HD)*S;
    const planks=(R0,base,pw,dirX)=>{g.save();g.beginPath();g.rect(X(R0[1]),Z(R0[3]),(R0[2]-R0[1])*S,(R0[4]-R0[3])*S);g.clip();const a0=dirX?R0[3]:R0[1],a1=dirX?R0[4]:R0[2],b0=dirX?R0[1]:R0[3],b1=dirX?R0[2]:R0[4];
      for(let a=a0,i=0;a<a1;a+=pw,i++){let b=b0-r()*1.4;while(b<b1){const L=1.1+r()*1.1,hu=base[0]+(r()-.5)*5,sa=base[1]+(r()-.5)*8,li=base[2]+(r()-.5)*10;const rx=dirX?X(b):X(a),ry=dirX?Z(a):Z(b),rw=(dirX?L:pw)*S,rh=(dirX?pw:L)*S;g.fillStyle=`hsl(${hu},${sa}%,${li}%)`;g.fillRect(rx,ry,rw,rh);
          g.lineWidth=1;for(let k=0;k<9;k++){g.strokeStyle=`hsla(${hu-4},${sa}%,${li-10-r()*8}%,${.16+r()*.22})`;const o=r()*pw*S,wv=(r()-.5)*pw*S*.3;g.beginPath();if(dirX){g.moveTo(rx,ry+o);g.quadraticCurveTo(rx+rw/2,ry+o+wv,rx+rw,ry+o);}else{g.moveTo(rx+o,ry);g.quadraticCurveTo(rx+o+wv,ry+rh/2,rx+o,ry+rh);}g.stroke();}
          g.strokeStyle='rgba(50,22,6,.45)';g.lineWidth=1.4;g.strokeRect(rx,ry,rw,rh);b+=L;}}g.restore();};
    planks(ROOMS[0],[31,34,54],.135,true);planks([0,-1.5,1.5,-6,0],[31,34,54],.135,true);planks(ROOMS[4],[35,32,64],.16,true);planks([0,-1.5,1,-.2,.2],[31,34,54],.135,true);
    {const R0=ROOMS[1],t=.42;g.save();g.beginPath();g.rect(X(R0[1]),Z(R0[3]),(R0[2]-R0[1])*S,(R0[4]-R0[3]-.02)*S);g.clip();for(let x=R0[1],i=0;x<R0[2];x+=t,i++)for(let z=R0[3],j=0;z<R0[4];z+=t,j++){g.fillStyle=(i+j)&1?`hsl(40,22%,${84+r()*4}%)`:`hsl(150,11%,${58+r()*5}%)`;g.fillRect(X(x),Z(z),t*S,t*S);g.strokeStyle='rgba(90,80,64,.35)';g.lineWidth=2;g.strokeRect(X(x),Z(z),t*S,t*S);}g.restore();}
    {const R0=ROOMS[3];g.fillStyle='#cdbfae';g.fillRect(X(R0[1]),Z(R0[3]),(R0[2]-R0[1])*S,(R0[4]-R0[3])*S);for(let i=0;i<26000;i++){g.fillStyle=r()<.5?'rgba(80,62,44,.09)':'rgba(255,250,240,.11)';g.fillRect(X(R0[1]+r()*(R0[2]-R0[1])),Z(R0[3]+r()*(R0[4]-R0[3])),2+r()*2,2+r()*2);}}
    // soft shade where things meet the floor, baked once
    g.save();g.shadowColor='rgba(28,12,4,.62)';g.shadowOffsetX=5000;for(const[x,z,hw,hd,b]of shades){g.shadowBlur=(b||.26)*S;g.fillStyle='#000';g.fillRect(X(x-hw)-5000,Z(z-hd),hw*2*S,hd*2*S);}g.restore();});}

/* ---------- building blocks ---------- */
function hplat(o){o=Object.assign({h:9},o);H.plats.push(o);return o;}
function hadd(g,m,o={}){const e=new T.Mesh(g,m);e.castShadow=o.cast!==false;e.receiveShadow=true;e.userData.own=1;if(o.p)e.position.set(...o.p);if(o.ry)e.rotation.y=o.ry;(o.to||W.group).add(e);return e;}
function hwall(ax,pos,a,b,ops=[],ext){ // ax 'x': runs along x at z=pos. ops: [from,to,y0,y1]
  const P=[],seg=(u0,u1,y0,y1)=>{if(u1-u0<.005||y1-y0<.005)return;const cu=(u0+u1)/2,cy=(y0+y1)/2,g=ax==='x'?box(u1-u0,y1-y0,WT,{x:cu,y:cy,z:pos}):box(WT,y1-y0,u1-u0,{x:pos,y:cy,z:cu}),C=g.attributes.color.array,N=g.attributes.normal.array,V0=g.attributes.position.array;
      for(let f=0;f<6;f++){const k=f*6,nx=N[k*3],nz=N[k*3+2];let mx=0,mz=0;for(let i=0;i<6;i++){mx+=V0[(k+i)*3]/6;mz+=V0[(k+i)*3+2]/6;}const R0=roomAt(mx+nx*.2,mz+nz*.2);const c=lin(Math.abs(N[k*3+1])>.5?'#f4ecdc':R0?R0[5]:'#dbb48c');for(let i=0;i<6;i++){C[(k+i)*3]=c[0];C[(k+i)*3+1]=c[1];C[(k+i)*3+2]=c[2];}}P.push(g);};
  ops=ops.slice().sort((p,q0)=>p[0]-q0[0]);let u=a;const solid=(u0,u1)=>{if(u1-u0>.01)hplat(ax==='x'?{x:(u0+u1)/2,z:pos,hw:(u1-u0)/2,hd:WT/2,k:'wall'}:{x:pos,z:(u0+u1)/2,hw:WT/2,hd:(u1-u0)/2,k:'wall'});};
  let su=a;for(const o of ops){seg(u,o[0],0,HH);seg(o[0],o[1],0,o[2]);seg(o[0],o[1],o[3],HH);u=o[1];if(o[2]<.05){solid(su,o[0]);su=o[1];}
    // trim
    const t='#f7f1e4',d=WT+.05,mid=(o[0]+o[1])/2,L=o[1]-o[0],b1=(w,h,uu,y,dd=d)=>P.push(ax==='x'?box(w,h,dd,{x:uu,y,z:pos,c:t}):box(dd,h,w,{x:pos,y,z:uu,c:t}));b1(.06,o[3]-o[2],o[0]+.0,(o[2]+o[3])/2);b1(.06,o[3]-o[2],o[1],(o[2]+o[3])/2);b1(L+.12,.07,mid,o[3]+.02);if(o[2]>.05){b1(L+.2,.05,mid,o[2],WT+.16);const n=Math.max(1,Math.round(L/1.1));for(let i=1;i<n;i++)b1(.035,o[3]-o[2],lerp(o[0],o[1],i/n),(o[2]+o[3])/2,.04);b1(L,.03,mid,lerp(o[2],o[3],.62),.035);}}
  seg(u,b,0,HH);solid(su,b);
  // a cap where the cutaway slices through
  const cap=ax==='x'?box(b-a,.004,WT-.01,{x:(a+b)/2,y:.3,z:pos,c:'#fbf5ea'}):box(WT-.01,.004,b-a,{x:pos,y:.3,z:(a+b)/2,c:'#fbf5ea'});
  const capParts=[];{let c0=a;for(const o of ops.filter(o=>o[2]<.3)){if(o[0]>c0)capParts.push([c0,o[0]]);c0=o[1];}capParts.push([c0,b]);}
  const cg=merge(capParts.map(([u0,u1])=>ax==='x'?box(u1-u0,.004,WT-.01,{x:(u0+u1)/2,y:.298,z:pos,c:'#fffaf0'}):box(WT-.01,.004,u1-u0,{x:pos,y:.298,z:(u0+u1)/2,c:'#fffaf0'})));
  const m=HM.wall(),me=hadd(merge(P),m);hadd(cg,HM.obj,{cast:false});H.cuts.push({ax,pos,a,b,m,u:m.userData.cut,ext,me,kids:[]});return H.cuts[H.cuts.length-1];}
function curtain(ax,pos,u,w,y0,y1,c,dir){const g=new T.PlaneGeometry(w,y1-y0,Math.round(w*60),6),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sin(x*42)*.028*(1-.25*(y/(y1-y0)+.5))+Math.sin(x*17+1)*.012);}g.computeVertexNormals();return geo(g,{x:ax==='x'?u:pos+dir*.13,z:ax==='x'?pos+dir*.13:u,y:(y0+y1)/2,ry:ax==='x'?0:PI/2,c});}
function houseplant(h,n,seed,c1='#3f7a42',c2='#79a84e',pot='#b9603c',wide=.06){const r=rng(seed),L=[];for(let i=0;i<n;i++){const a=i*2.4+r()*.5,len=h*(.55+r()*.5),out=.16+r()*.24,g=new T.PlaneGeometry(wide*(.7+r()*.6),len,2,7),p=g.attributes.position;for(let k=0;k<p.count;k++){const t=p.getY(k)/len+.5,x=p.getX(k)*Math.sin(Math.min(1,t*1.02+.06)*PI)*1.25,w=Math.abs(p.getX(k));p.setXYZ(k,x,t*len*(1-t*.25*out*2),t*t*len*out*1.5-w*.5);}g.computeVertexNormals();L.push(geo(g,{ry:a,y:.26,c:col(c1).lerp(col(c2),r())}));}
  return[merge([cyl(.15,.11,.26,18,{y:.13,c:pot}),cyl(.165,.16,.05,18,{y:.25,c:pot}),cyl(.135,.135,.02,16,{y:.265,c:'#3a281c'})]),merge(L)];}
function books(x,y,z,w,seed,ry=0){const r=rng(seed),P=[];let u=-w/2;while(u<w/2-.02){const t=.022+r()*.03,h=.17+r()*.09;if(u+t>w/2)break;P.push(box(t-.003,h,.13+r()*.03,{x:u+t/2,y:h/2,c:pick(r,['#8c3b2c','#d9a441','#2f5160','#e8dcc2','#5d7c52','#7a4a66','#c96a3a','#3b3f52'])}));u+=t;if(r()<.08)u+=.05;}return P.map(g=>g.applyMatrix4(MX(x,y,z,ry)));}
async function buildHome(step){
  clearWorld();homeMats();const map=W.map=Object.assign({},MAPS.home);W.home=1;W.id='home';W.group=new T.Group();scene.add(W.group);
  for(const k of['spots','sprinklers','porches','lampPos','fenceTops','yardTrees','trees','benches','birdSpots','bins','houses'])W[k]=[];W.pond=null;W.nearSpr=false;
  maskN=8;maskMin=-20;maskS=40;mR=new Float32Array(64).fill(12);mP=mR.slice();mS=mR.slice();mT=new Float32Array(64).fill(.5);U.uPond.value.set(0,0,0,0);
  {const t=new T.DataTexture(new Uint16Array(64*4).fill(T.DataUtils.toHalfFloat(12)),8,8,T.RGBAFormat,T.HalfFloatType);t.needsUpdate=true;U.uMask.value=t;U.uBox.value.set(-20,-20,40,1/40);}
  W.halo=new T.Points(new T.BufferGeometry(),new T.ShaderMaterial({uniforms:{h:{value:1}}}));
  H={plats:[],cuts:[],soft:[],mv:[],kn:[],wob:[],lamps:[],t:0,dig:{on:0,t:0,tot:0,k:''},chaos:0,puz:null,props:[],auto:null,vx:0,vz:0,hum:null,gate:[],say:0};
  const P_=[],F_=[],add=g=>P_.push(g),fab=g=>F_.push(g),WD='#8a5a34',WD2='#a87444',DK='#4a3222';
  await step(.15,'Raising the walls');
  hwall('z',-HW,-HD,HD,[[-4.7,-2.5,1.15,2.1],[1.1,4.7,.62,2.15]],[-1,0]);hwall('z',HW,-HD,HD,[[-4.7,-2.1,.75,2.1],[.9,5.1,.34,2.2]],[1,0]);
  hwall('x',-HD,-HW,HW,[[-6.5,-4.3,1.15,2.1],[-.5,.5,0,2.12],[3,4.2,.9,2.05]],[0,-1]);hwall('x',HD,-HW,HW,[[-4.7,-1.0,.95,2.15],[1.9,4.3,.34,2.2],[4.7,7.1,.34,2.2]],[0,1]);
  hwall('x',0,-HW,HW,[[-6.6,-4.4,0,2.15],[-1.1,.7,0,2.12],[4,5.4,0,2.1]]);hwall('z',-1.5,-HD,0,[[-3.4,-2,0,2.1]]);hwall('z',1.5,-HD,0,[[-3.4,-2.2,0,2.1]]);hwall('z',1,0,HD,[[2.2,3.8,0,2.12]]);
  {const g=new T.PlaneGeometry(2*HW+.5,2*HD+.5).rotateX(PI/2),m=new T.MeshLambertMaterial({color:'#f4eddf',side:T.FrontSide,shadowSide:T.DoubleSide});const c=new T.Mesh(g,m);c.position.y=HH;c.castShadow=true;c.userData.own=1;W.group.add(c);}
  // front door
  const fd=hadd(merge([rb(.98,2.08,.06,.012,{y:1.04,c:'#b0452a'}),rb(.34,.72,.03,.01,{x:-.22,y:1.5,z:.03,c:'#c65a3a'}),rb(.34,.72,.03,.01,{x:.22,y:1.5,z:.03,c:'#c65a3a'}),rb(.34,.62,.03,.01,{x:-.22,y:.5,z:.03,c:'#c65a3a'}),rb(.34,.62,.03,.01,{x:.22,y:.5,z:.03,c:'#c65a3a'}),sph(.035,{x:.38,y:1.02,z:.07,c:'#e0b050'})]),HM.obj,{p:[0,0,-HD]});hplat({x:0,z:-HD,hw:.5,hd:.06,k:'door'});H.door=fd;
  const shade=[],fur=(x,z,hw,hd,h,k,o={})=>{shade.push([x,z,hw,hd,o.b||.24]);return hplat(Object.assign({x,z,hw,hd,h,k},o));};
  await step(.3,'Fluffing the cushions');
  /* ---- living room ---- */
  const CX=-2.8,CZ=3.45,CC='#d5cdbd',CC2='#cbc2b0';
  for(const[sx,sz]of[[-1.15,-.42],[1.15,-.42],[-1.15,.42],[1.15,.42]])add(cyl(.03,.022,.14,10,{x:CX+sx,y:.07,z:CZ+sz,c:DK}));
  fab(rb(2.5,.2,1.0,.05,{x:CX,y:.24,z:CZ,c:CC2}));fab(rb(2.5,.52,.24,.09,{x:CX,y:.56,z:CZ+.42,c:CC2}));for(const s of[-1,1])fab(rb(.24,.46,.98,.09,{x:CX+s*1.19,y:.40,z:CZ,c:CC}));
  const couch=fur(CX,CZ-.1,1.07,.42,.44,'couch',{surf:'soft'});fur(CX,CZ+.42,1.3,.12,.82,'couchback',{surf:'soft',b:.1});for(const s of[-1,1])fur(CX+s*1.19,CZ-.06,.12,.42,.63,'couch',{surf:'soft',b:.1});
  H.seat=[-1,0,1].map(i=>new Soft({name:'seat'+(i+1),k:'couch',x:CX+i*.705,z:CZ-.15,w:.71,d:.80,h:.455,nx:22,nz:24,edge:.10,drop:.11,amp:.088,crown:.03,relax:.55,mat:HM.soft(CC)}));H.soft.push(...H.seat);
  for(const i of[-1,0,1]){const m=hadd(rb(.70,.46,.20,.085,{y:.21,rx:.14,c:CC}),HM.fab,{p:[CX+i*.705,.48,CZ+.235]});H.wob.push({m,k:'couchback',x:m.position.x,z:m.position.z,a:0,v:0});}
  H.throwM=throwTex('#e7e2d6','#9db0b3','#6f8a90');const bl=rng(8);{const a=[...Array(7)].map(()=>[bl()*6,bl()*8+5,bl()*8+5,.010+bl()*.016]);H.soft.push(H.blanket=new Soft({name:'blanket',k:'couch',x:CX+.72,z:CZ-.20,w:.66,d:.62,h:.487,nx:30,nz:28,edge:.03,drop:.02,amp:.07,crown:0,relax:.05,ry0:.0,mat:HM.soft(null,H.throwM),rest0:(x,z)=>a.reduce((s,v)=>s+Math.abs(Math.sin(x*v[1]+z*v[2]+v[0]))*v[3],.005)}));}
  H.soft.push(H.rug=new Soft({name:'rug',k:'rug',x:CX,z:1.78,w:2.5,d:1.66,h:.016,nx:64,nz:44,edge:.02,drop:.012,amp:.075,crown:0,relax:.06,mat:HM.soft(null,rugTex('living',5))}));
  H.table=hmove('table',CX,1.72,.46,.27,.37,merge([rb(.96,.045,.56,.02,{y:.35,c:WD2}),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([a,b])=>cyl(.022,.016,.34,10,{x:a*.41,y:.17,z:b*.21,c:WD})),box(.84,.02,.44,{y:.13,c:WD}),box(.2,.02,.14,{x:-.2,y:.383,c:'#c96a3a',ry:.3}),box(.19,.018,.13,{x:-.2,y:.402,c:'#2f5160',ry:.1}),cyl(.034,.028,.075,16,{x:.22,y:.41,c:'#f2e9d8'})]));
  add(rb(1.9,.40,.38,.02,{x:-2.75,y:.27,z:.30,c:WD}));add(box(1.8,.30,.01,{x:-2.75,y:.27,z:.496,c:DK}));for(const s of[-.45,0,.45])add(rb(.56,.28,.015,.006,{x:-2.75+s*1.32,y:.27,z:.50,c:WD2}));fur(-2.75,.30,.95,.19,.47,'console');
  {const tm=HM.tall(),te=hadd(merge([rb(1.12,.64,.045,.012,{x:-2.75,y:.86,z:.26,c:'#15171a'}),box(1.06,.58,.004,{x:-2.75,y:.86,z:.285,c:'#26303a'}),rb(.4,.03,.2,.01,{x:-2.75,y:.49,z:.26,c:'#15171a'})]),tm);H.cuts.push({box:[-2.75,.26,.6,.1],u:tm.userData.cut,me:te});}hplat({x:-2.75,z:.24,hw:.56,hd:.07,h:1.2,k:'tv'});
  const AX=-6.85,AZ=3.9;fab(rb(.86,.24,.84,.07,{x:AX,y:.28,z:AZ,c:'#7f9a86'}));fab(rb(.22,.84,.84,.09,{x:AX-.38,y:.56,z:AZ,c:'#7f9a86'}));for(const s of[-1,1])fab(rb(.8,.36,.17,.075,{x:AX+.04,y:.46,z:AZ+s*.40,c:'#748f7b'}));for(const[a,b]of[[-.34,-.33],[.34,-.33],[-.34,.33],[.34,.33]])add(cyl(.026,.02,.16,10,{x:AX+a,y:.08,z:AZ+b,c:DK}));
  fur(AX+.05,AZ,.40,.44,.40,'armchair',{surf:'soft'});fur(AX-.38,AZ,.11,.42,.95,'armchair',{b:.1});H.soft.push(new Soft({name:'chair',k:'armchair',x:AX+.08,z:AZ,w:.68,d:.64,h:.43,nx:18,nz:18,edge:.1,drop:.09,amp:.05,relax:.6,mat:HM.soft('#87a28e')}));
  // floor lamp behind the armchair
  add(cyl(.15,.16,.025,22,{x:-7.4,y:.0125,z:5.2,c:'#2c2622'}));add(cyl(.013,.013,1.5,10,{x:-7.4,y:.76,z:5.2,c:'#2c2622'}));hadd(geo(new T.CylinderGeometry(.14,.22,.26,26,1,true),{x:-7.4,y:1.56,z:5.2,c:'#f6ddb0'}),HM.shade);H.lamps.push([-7.3,1.62,5.1]);fur(-7.4,5.2,.12,.12,9,'lamp',{b:.15});
  // dog bed: a soft pad in a bolster
  H.bed={x:-7.05,z:1.05};fab(geo(new T.TorusGeometry(.40,.105,14,40),{rx:PI/2,x:H.bed.x,y:.10,z:H.bed.z,sy:1,c:'#a5573a'}));H.soft.push(H.pad=new Soft({name:'dog bed',k:'dogbed',round:1,x:H.bed.x,z:H.bed.z,w:.84,d:.84,h:.075,nx:24,nz:24,edge:.05,drop:.05,amp:.05,relax:.25,mat:HM.soft('#f0e2c8')}));
  {const s=H.pad;for(let i=0;i<s.n;i++){const d=hyp(s.bx[i],s.bz[i]);if(d>.40){const k=.40/d;s.bx[i]*=k;s.bz[i]*=k;}s.b0[i]=-.02*smooth(.2,.4,Math.min(d,.4));}s.step(0,true);}
  shade.push([H.bed.x,H.bed.z,.36,.36,.3]);hplat({x:H.bed.x,z:H.bed.z,hw:.42,hd:.42,h:.085,k:'dogbed',surf:'soft'});
  // bookshelf against the sunroom wall
  add(rb(.34,1.5,1.5,.012,{x:.74,y:.75,z:1.05,c:WD}));for(let i=0;i<4;i++){add(box(.30,.33,1.38,{x:.715,y:.22+i*.355,z:1.05,c:'#3a2618'}));books(0,0,0,1.3,20+i,0).forEach(g=>add(g.applyMatrix4(MX(.585,.06+i*.355,1.05,-PI/2))));}fur(.74,1.05,.17,.75,1.5,'shelf');
  const pl=(x,z,h,n,s,...a)=>{const[p,l]=houseplant(h,n,s,...a);hadd(p,HM.obj,{p:[x,0,z]});const m=hadd(l,HM.leaf,{p:[x,0,z]});fur(x,z,.13,.13,.55,'plant',{b:.2});H.wob.push({m,k:'plant',x,z,a:0,v:0,leaf:1});};
  pl(.5,5.45,1.35,15,3,'#2f6a3c','#6c9f4a','#d8c8ae',.11);pl(-7.55,-.42,.8,12,6,'#3f7a42','#9abb5a','#c96a3a',.07);
  /* ---- kitchen ---- */
  {const CT='#e9e4da',CB='#4f6f6a';const run=(x0,x1)=>{const c=(x0+x1)/2,w=x1-x0;add(box(w,.08,.52,{x:c,y:.04,z:-5.62,c:'#2c2622'}));add(rb(w,.78,.58,.012,{x:c,y:.47,z:-5.63,c:CB}));add(rb(w+.03,.04,.64,.012,{x:c,y:.88,z:-5.60,c:CT}));const n=Math.round(w/.55);for(let i=0;i<n;i++){const u=x0+(i+.5)*w/n;add(rb(w/n-.03,.52,.02,.008,{x:u,y:.40,z:-5.335,c:'#5d7f79'}));add(rb(w/n-.03,.16,.02,.008,{x:u,y:.765,z:-5.335,c:'#5d7f79'}));add(cyl(.006,.006,.12,8,{x:u,y:.79,z:-5.315,rz:PI/2,c:'#d9b45a'}));}fur(c,-5.63,w/2,.31,.90,'counter');};
    run(-7.9,-3.25);add(rb(.62,.02,.42,.02,{x:-5.4,y:.902,z:-5.62,c:'#9aa3a6'}));add(rb(.54,.01,.34,.02,{x:-5.4,y:.905,z:-5.62,c:'#4a5154'}));add(geo(new T.TorusGeometry(.09,.012,8,18,PI),{x:-5.4,y:1.05,z:-5.80,ry:PI/2,c:'#c9ced0'}));add(cyl(.012,.014,.15,10,{x:-5.4,y:.97,z:-5.89,c:'#c9ced0'}));
    add(rb(.56,.012,.5,.008,{x:-3.9,y:.903,z:-5.6,c:'#1c1e20'}));for(const[a,b]of[[-.14,-.12],[.14,-.12],[-.14,.12],[.14,.12]])add(geo(new T.TorusGeometry(.065,.006,6,20),{rx:PI/2,x:-3.9+a,y:.912,z:-5.6+b,c:'#54585c'}));
    add(cyl(.10,.09,.13,18,{x:-3.76,y:.98,z:-5.72,c:'#c0452e'}));add(rb(.24,.18,.15,.03,{x:-7.5,y:.99,z:-5.7,c:'#d8d3c8'}));for(const[i,c]of[[0,'#d8823a'],[1,'#b9472e'],[2,'#7f9a4a']])add(sph(.042,{x:-6.9+i*.07,y:.94,z:-5.7+(i&1)*.05,c}));add(cyl(.12,.07,.05,18,{x:-6.83,y:.915,z:-5.68,c:'#f2e9d8'}));
    add(rb(1.5,.03,.24,.01,{x:-7.0,y:1.62,z:-5.8,c:WD2}));for(let i=0;i<5;i++)add(cyl(.045,.045,.1+.03*(i%3),14,{x:-7.5+i*.24,y:1.69+.015*(i%3),z:-5.8,c:['#e8dcc2','#c96a3a','#2f5160','#d9a441','#e8dcc2'][i]}));
    // fridge: tall, so it gets the cutaway treatment
    const fg=merge([rb(.8,1.78,.72,.04,{x:-2.35,y:.90,z:-5.55,c:'#dfe6e3'}),box(.78,.012,.01,{x:-2.35,y:1.18,z:-5.185,c:'#8d9a98'}),rb(.03,.4,.03,.01,{x:-2.66,y:.92,z:-5.17,c:'#a8b2b0'}),rb(.03,.3,.03,.01,{x:-2.66,y:1.42,z:-5.17,c:'#a8b2b0'}),box(.11,.14,.006,{x:-2.3,y:1.42,z:-5.186,rz:.06,c:'#f6d98a'}),box(.1,.1,.006,{x:-2.12,y:1.33,z:-5.186,rz:-.08,c:'#f3b7a5'}),box(.14,.1,.006,{x:-2.2,y:.95,z:-5.186,c:'#bcd6e2'})]);const fm=HM.tall(),fe=hadd(fg,fm);H.cuts.push({box:[-2.35,-5.55,.45,.42],u:fm.userData.cut,me:fe});fur(-2.35,-5.55,.40,.37,1.8,'fridge');
    add(rb(1.25,.045,.76,.02,{x:-3.15,y:.72,z:-.72,c:WD2}));for(const[a,b]of[[-.54,-.3],[.54,-.3],[-.54,.3],[.54,.3]])add(box(.05,.7,.05,{x:-3.15+a,y:.35,z:-.72+b,c:WD}));fur(-3.15,-.72,.62,.37,.745,'ktable',{b:.35});add(cyl(.13,.08,.07,20,{x:-3.15,y:.78,z:-.74,c:'#3e6e84'}));for(let i=0;i<4;i++)add(sph(.045,{x:-3.15+Math.cos(i*1.7)*.055,y:.82+(i===3?.04:0),z:-.74+Math.sin(i*1.7)*.055,c:i%2?'#e0902f':'#d9b23a'}));
    H.chair=hmove('chair',-3.15,-2.0,.21,.21,.455,merge([rb(.42,.04,.42,.015,{y:.435,c:'#c98b4e'}),...[[-1,-1],[1,-1]].map(([a,b])=>box(.035,.42,.035,{x:a*.18,y:.21,z:b*.18,c:'#a86f38'})),...[-1,1].map(a=>box(.035,.9,.035,{x:a*.18,y:.45,z:.18,c:'#a86f38'})),rb(.38,.07,.025,.01,{y:.84,z:.18,c:'#c98b4e'}),rb(.38,.06,.025,.01,{y:.66,z:.18,c:'#c98b4e'})]),{back:.95});
    add(rb(.56,.012,.34,.005,{x:-7.5,y:.006,z:-1.35,c:'#5e8c8a'}));for(const[a,c,l]of[[-.13,'#d9592e','#7c4a28'],[.13,'#e9dcc0','#8fb8c8']]){add(cyl(.095,.11,.055,24,{x:-7.5,y:.035,z:-1.35+a,c}));add(cyl(.078,.078,.01,22,{x:-7.5,y:.058,z:-1.35+a,c:l}));}
    add(cyl(.12,.10,.34,18,{x:-7.6,y:.17,z:-3.6,c:'#b7c0bd'}));fur(-7.6,-3.6,.11,.11,.36,'bin',{b:.15});}
  /* ---- hall ---- */
  add(rb(.36,.03,.9,.01,{x:-1.2,y:.16,z:-4.7,c:WD2}));add(rb(.36,.03,.9,.01,{x:-1.2,y:.36,z:-4.7,c:WD2}));for(const b of[-.43,.43])add(box(.36,.38,.03,{x:-1.2,y:.19,z:-4.7+b,c:WD}));fur(-1.2,-4.7,.18,.46,.385,'rack');for(const[i,c]of[[0,'#3a5c7c'],[1,'#e8e2d4'],[2,'#7a3b2a']])for(const s of[-1,1])add(rb(.24,.07,.085,.03,{x:-1.18,y:.21+(i===2?.20:0),z:-4.98+i*.27+s*.05,c}));
  add(rb(.05,.09,.9,.015,{x:1.40,y:1.15,z:-4.9,c:WD}));for(let i=0;i<4;i++)add(cyl(.011,.011,.08,8,{x:1.35,y:1.14,z:-5.24+i*.23,rz:PI/2,c:'#d9b45a'}));fab(rb(.10,.72,.34,.05,{x:1.33,y:.80,z:-4.56,c:'#d0a23a'}));
  H.leashOn=hadd(leashGeo(),M.cloth,{p:[1.33,1.10,-5.24]});
  H.soft.push(H.runner=new Soft({name:'runner',k:'rug',x:0,z:-4.15,w:.86,d:2.1,h:.014,nx:26,nz:58,edge:.02,drop:.01,amp:.07,relax:.06,mat:HM.soft(null,rugTex('runner',9))}));
  /* ---- bedroom ---- */
  const BX=5.9,BZ=-4.35;add(rb(1.75,1.05,.08,.03,{x:BX,y:.55,z:-5.86,c:WD}));add(rb(1.66,.2,2.04,.03,{x:BX,y:.22,z:BZ-.35,c:WD2}));fab(rb(1.6,.2,2.0,.08,{x:BX,y:.41,z:BZ-.35,c:'#f4efe4'}));for(const[a,b]of[[-.76,.62],[.76,.62]])add(box(.07,.14,.07,{x:BX+a,y:.07,z:BZ+b,c:WD}));
  fur(BX,BZ-.35,.84,1.04,.54,'bed',{surf:'soft'});for(const s of[-1,1]){const m=hadd(rb(.66,.15,.42,.07,{c:'#fbf7ee'}),HM.fab,{p:[BX+s*.38,.60,-5.50]});m.rotation.x=.14;H.wob.push({m,k:'bed',x:BX+s*.38,z:-5.5,a:0,v:0});}
  const fold=rng(61);{const a=[...Array(6)].map(()=>[fold()*6,fold()*4+2,fold()*4+2,.004+fold()*.008]);H.soft.push(H.duvet=new Soft({name:'duvet',k:'bed',x:BX,z:BZ-.02,w:1.84,d:1.52,h:.575,nx:58,nz:48,edge:.13,drop:.30,amp:.085,crown:.035,relax:.10,mat:HM.soft(null,throwTex('#5f7f95','#a9bfcc','#e9e1cf')),rest0:(x,z)=>a.reduce((s,v)=>s+Math.abs(Math.sin(x*v[1]+z*v[2]+v[0]))*v[3],0)}));}
  for(const s of[-1,1]){add(rb(.42,.44,.38,.02,{x:BX+s*1.13,y:.22,z:-5.62,c:WD2}));fur(BX+s*1.13,-5.62,.21,.19,.45,'stand');}hadd(geo(new T.CylinderGeometry(.08,.13,.16,22,1,true),{x:BX+1.13,y:.74,z:-5.64,c:'#f6ddb0'}),HM.shade);add(cyl(.045,.06,.2,14,{x:BX+1.13,y:.55,z:-5.64,c:'#3e6e84'}));add(box(.10,.07,.05,{x:BX-1.13,y:.48,z:-5.6,c:'#2c2622'}));H.lamps.push([BX+1.0,1.05,-5.3]);
  {const wg=merge([rb(.56,1.95,1.25,.02,{x:1.90,y:.98,z:-5.2,c:'#d9c9ae'}),box(.01,1.8,.012,{x:2.185,y:.98,z:-5.2,c:'#8d7b60'}),cyl(.008,.008,.2,8,{x:2.2,y:1.0,z:-5.28,c:'#b08a3a'}),cyl(.008,.008,.2,8,{x:2.2,y:1.0,z:-5.12,c:'#b08a3a'})]),wm=HM.tall(),we=hadd(wg,wm);H.cuts.push({box:[1.9,-5.2,.34,.7],u:wm.userData.cut,me:we});fur(1.9,-5.2,.28,.63,1.96,'wardrobe');}
  add(geo(new T.CylinderGeometry(.27,.23,.34,26,1,true),{x:7.35,y:.17,z:-1.1,c:'#cda873'}));add(geo(new T.TorusGeometry(.27,.018,8,30),{rx:PI/2,x:7.35,y:.34,z:-1.1,c:'#b08a55'}));fur(7.35,-1.1,.25,.25,.30,'hamper',{surf:'soft'});
  {const cs=['#e57a5a','#f2e6cc','#5f86a8','#e0b04a','#7fa07a'];const t=canvasTex(128,128,(g,w,h)=>{const r=rng(12);for(let i=0;i<26;i++){g.fillStyle=cs[i%5];g.save();g.translate(r()*w,r()*h);g.rotate(r()*3);g.fillRect(-26,-20,52,40);g.fillStyle='rgba(0,0,0,.10)';g.fillRect(-26,16,52,4);g.restore();}});H.soft.push(H.laundry=new Soft({name:'laundry',k:'hamper',round:1,x:7.35,z:-1.1,w:.5,d:.5,h:.33,nx:20,nz:20,edge:.05,drop:.05,amp:.07,relax:.05,mat:HM.soft(null,t),rest0:(x,z)=>.05*Math.abs(Math.sin(x*19+1)*Math.cos(z*16))+.03}));const s=H.laundry;for(let i=0;i<s.n;i++){const d=hyp(s.bx[i],s.bz[i]);if(d>.245){const k=.245/d;s.bx[i]*=k;s.bz[i]*=k;}}s.step(0,true);}
  H.soft.push(new Soft({name:'bedroom rug',k:'rug',x:4.0,z:-1.7,w:2.1,d:1.4,h:.016,nx:48,nz:34,edge:.02,drop:.012,amp:.07,relax:.06,mat:HM.soft(null,rugTex('bed',11))}));
  /* ---- sunroom ---- */
  H.sunG=new T.Group();W.group.add(H.sunG);{const p0=P_.length;fab(rb(.72,.2,.7,.06,{x:6.9,y:.3,z:4.9,c:'#f0e0c0'}));add(geo(new T.TorusGeometry(.42,.03,8,30,PI),{x:6.9,y:.38,z:5.2,c:'#b98a52'}));const parts=P_.splice(p0),f=F_.splice(-1);hadd(merge(parts),HM.obj,{to:H.sunG});hadd(f[0],HM.fab,{to:H.sunG});H.sunPl=[hplat({x:6.9,z:4.95,hw:.38,hd:.34,h:.40,k:'wicker',surf:'soft'})];{const bq=new T.Mesh(G.blob,M.blob);bq.position.set(6.9,.008,4.95);bq.scale.set(1.25,1,1.15);H.sunG.add(bq);}
    for(const[x,z,h,n,s,...a]of[[7.5,1.0,1.2,14,31,'#2f6a3c','#88b455','#b9603c',.10],[1.5,5.5,1.0,13,32,'#4a7d3c','#a9c466','#e6d6b8',.06],[4.5,5.55,.55,16,33,'#3f8a5a','#8cc07a','#5e8c8a',.05],[7.55,3.2,.7,12,34,'#5f8a3a','#c3cf6a','#d98a3a',.07]]){const[p,l]=houseplant(h,n,s,...a);hadd(p,HM.obj,{p:[x,0,z],to:H.sunG});const m=hadd(l,HM.leaf,{p:[x,0,z],to:H.sunG});H.sunPl.push(hplat({x,z,hw:.13,hd:.13,h:.55,k:'plant'}));const bq=new T.Mesh(G.blob,M.blob);bq.position.set(x,.008,z);bq.scale.set(.62,1,.62);H.sunG.add(bq);H.wob.push({m,k:'plant',x,z,a:0,v:0,leaf:1});}
    H.soft.push(H.mat=new Soft({name:'yoga mat',k:'rug',x:3.6,z:3.3,w:1.7,d:.62,h:.014,nx:46,nz:18,edge:.015,drop:.01,amp:.06,relax:.05,mat:HM.soft('#8a7fb0')}));}
  /* ---- curtains, pictures ---- */
  {const C=[['x',HD,-4.95,.5,.5,2.28,'#c9785a',-1],['x',HD,-.75,.5,.5,2.28,'#c9785a',-1],['z',-HW,.85,.45,.35,2.28,'#c9785a',1],['z',-HW,4.95,.45,.35,2.28,'#c9785a',1],['z',HW,-4.9,.4,.4,2.24,'#eadfc8',-1],['z',HW,-1.9,.4,.4,2.24,'#eadfc8',-1]];for(const c of C){const w=H.cuts.find(k=>k.ax===c[0]&&k.pos===c[1]),m=HM.tall();m.userData.cut=w.u;const b=m.onBeforeCompile;m.onBeforeCompile=s=>{b(s);s.uniforms.uCut=w.u;};hadd(curtain(...c),m);}
    const art=(k,x,y,z,ry,s=1)=>{const w=H.cuts.find(c=>c.ax&&(c.ax==='x'?Math.abs(c.pos-z)<.3&&x>c.a&&x<c.b:Math.abs(c.pos-x)<.3&&z>c.a&&z<c.b)),g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;W.group.add(g);hadd(merge([box(.56*s,.03,.03,{y:.35*s,c:DK}),box(.56*s,.03,.03,{y:-.35*s,c:DK}),box(.03,.73*s,.03,{x:-.28*s,c:DK}),box(.03,.73*s,.03,{x:.28*s,c:DK})]),HM.obj,{to:g});const m=new T.Mesh(new T.PlaneGeometry(.53*s,.67*s),mat({map:artTex(k)},{}));m.userData.own=1;g.add(m);if(w)w.kids.push(g);};
    art(0,-3.75,1.62,.09,0);art(2,-1.75,1.62,.09,0,.8);art(1,-1.40,1.55,-1.0,PI/2,.9);art(3,1.60,1.55,-1.1,PI/2,1);art(0,5.9,1.7,-5.91,0,1.1);}
  await step(.5,'Waxing the floor');
  for(const c of H.cuts)if(c.ax){const ops=H.plats.filter(p=>p.k==='wall'&&(c.ax==='x'?p.z===c.pos&&p.hd<.1:p.x===c.pos&&p.hw<.1));for(const p of ops)shade.push([p.x,p.z,p.hw,p.hd,.34]);}
  {const g=new T.PlaneGeometry(2*HW,2*HD).rotateX(-PI/2),m=mat({map:floorTex(shade)},{post:`{ vec3 v=normalize(vFV),n=normalize(normal); float f=pow(1.-abs(dot(v,n)),3.); outgoingLight+=uSkyCol*f*.16; outgoingLight+=uSunCol*uSunI*pow(max(dot(reflect(v,n),uSunV),0.),40.)*.5; }`});const f=new T.Mesh(g,m);f.receiveShadow=true;f.userData.own=1;W.group.add(f);}
  hadd(merge(P_),HM.obj);hadd(merge(F_),HM.fab);for(const s of H.soft)W.group.add(s.m);
  /* ---- the yard you can see through the windows ---- */
  {const g=new T.PlaneGeometry(160,160,1,1).rotateX(-PI/2),m=new T.Mesh(g,mat({color:'#6f9a45'},{frag:'diffuseColor.rgb*=.62+.5*texture2D(uDet,vWP.xz*.11).a+.28*texture2D(uDet,vWP.xz*1.3).r;'}));m.position.y=-.16;m.receiveShadow=true;m.userData.own=1;W.group.add(m);const r=rng(17),L=[];for(let i=0;i<46;i++){const a=i/46*TAU,d=15+r()*5,x=Math.cos(a)*d*1.15,z=Math.sin(a)*d,s=.9+r()*1.3,c=col('#3f6a34').lerp(col('#7d9a48'),r());for(let k=0;k<4;k++)L.push(sph(s*(.5+r()*.35),{x:x+(r()-.5)*s*1.5,y:s*(.3+r()*.5),z:z+(r()-.5)*s*1.5,c},9,7));}
    for(let i=0;i<9;i++){const a=i*.7+.3,d=24+r()*12,x=Math.cos(a)*d,z=Math.sin(a)*d;L.push(cyl(.18,.28,3,8,{x,y:1.5,z,c:'#5a4230'}));for(let k=0;k<5;k++)L.push(sph(1.5+r(),{x:x+(r()-.5)*2.6,y:3.6+r()*1.8,z:z+(r()-.5)*2.6,c:col('#3a6a36').lerp(col('#88a24c'),r())},10,8));}
    const gg=new T.Mesh(merge(L),mat({vertexColors:true},{frag:'diffuseColor.rgb*=.6+.7*texture2D(uDet,(vWP.xz+vWP.y)*.35).r;'}));gg.userData.own=1;W.group.add(gg);hadd(merge([rb(2.2,.12,1.5,.03,{x:0,y:-.10,z:-6.9,c:'#b9b2a4'}),rb(.9,.02,.5,.008,{x:0,y:-.03,z:-6.5,c:'#8a5a34'})]),HM.obj);}
  /* ---- the human, the vacuum, the loose things ---- */
  await step(.65,'Finding the human');
  const hg=makeHuman(4);W.group.add(hg);H.hum={g:hg,x:AX,z:AZ,ph:0,st:'read',t:0,talk:6,mood:0};H.book=hadd(merge([box(.15,.20,.008,{x:-.076,rz:0,ry:.16,c:'#a34a34'}),box(.15,.20,.008,{x:.076,ry:-.16,c:'#a34a34'}),box(.14,.185,.012,{x:-.072,z:.009,ry:.16,c:'#f4ecd8'}),box(.14,.185,.012,{x:.072,z:.009,ry:-.16,c:'#f4ecd8'})]),HM.obj);hplat({x:AX+.55,z:AZ,hw:.14,hd:.16,h:.9,k:'legs'});
  H.vac={x:-.4,z:5.1,yaw:-2,sp:.34,t:0,g:new T.Group(),on:1,flee:0};H.vac.g.add(hadd(merge([cyl(.17,.175,.07,36,{y:.05,c:'#2b2f34'}),cyl(.15,.15,.008,36,{y:.088,c:'#454c54'}),cyl(.045,.045,.02,20,{y:.098,c:'#1c1f23'}),box(.03,.006,.10,{y:.094,z:.10,c:'#ff8a3a'}),sph(.010,{x:.035,y:.095,z:.135,c:'#7dffb0'}),sph(.010,{x:-.035,y:.095,z:.135,c:'#7dffb0'})]),gloss(),{to:H.vac.g}));W.group.add(H.vac.g);H.vac.pl=hplat({x:0,z:0,hw:.14,hd:.14,h:.10,k:'vac',dyn:1});
  H.dock={x:.72,z:5.0};
  const kn=(k,x,y,z,g,r0=.09,m=HM.obj)=>{const e=hadd(g,m,{p:[x,y,z]});H.kn.push({k,m:e,x,y,z,x0:x,y0:y,z0:z,vx:0,vy:0,vz:0,r:r0,wx:0,wy:0,c:0,ry:0,rx:0,base:y});};
  const pil=c=>rb(.34,.34,.12,.055,{c});kn('cushion',CX-.86,.66,CZ+.06,pil('#c9543a').rotateX(.25),.15,HM.fab);kn('cushion',CX-.52,.66,CZ+.04,pil('#33606b').rotateX(.25),.15,HM.fab);
  for(const[x,z,a]of[[-6.05,3.45,.4],[-6.0,3.62,.2]])kn('slipper',x,.035,z,merge([rb(.095,.03,.24,.012,{c:'#8f4a36'}),rb(.1,.06,.12,.028,{y:.02,z:.05,c:'#b0604a'})]).rotateY(a),.07);
  kn('ball',-4.1,.035,.9,sph(.036,{c:'#c8e03a'},16,12),.036);kn('paper',-7.0,.03,-3.1,sph(.05,{c:'#f4f0e6',sy:.8},7,5),.05);kn('paper',-7.2,.03,-3.3,sph(.045,{c:'#eae4d6',sy:.9},6,5),.05);
  kn('book',-4.95,.03,4.9,rb(.16,.035,.22,.006,{c:'#2f5160'}),.10);kn('book',-4.95,.065,4.9,rb(.15,.035,.21,.006,{c:'#d9a441'}).rotateY(.3),.10);kn('bottle',-6.2,.1,-4.95,merge([cyl(.035,.035,.14,14,{c:'#7fb8c8'}),cyl(.014,.022,.05,10,{y:.09,c:'#e8e2d4'})]),.05);kn('sock',5.2,.02,-.7,rb(.07,.03,.2,.014,{c:'#e57a5a'}),.07);kn('tissue',2.6,.05,-.45,rb(.2,.1,.11,.01,{c:'#9cc0c6'}),.10);
  H.blobs=new T.InstancedMesh(G.blob,M.blob,24);H.blobs.frustumCulled=false;H.blobs.renderOrder=1;W.group.add(H.blobs);
  W.rx=1e9;await step(.85,'Hiding the good snacks');
}
function leashGeo(){const c=new T.CatmullRomCurve3([V(0,0,0),V(-.02,-.25,.05),V(-.02,-.42,0),V(-.02,-.25,-.05),V(0,0,0)]);return merge([geo(new T.TubeGeometry(c,30,.008,6),{c:'#b3202a'}),geo(new T.TorusGeometry(.016,.004,6,12),{y:-.43,c:'#d8d8dc'})]);}
function hmove(k,x,z,hw,hd,h,g,o={}){const m=hadd(g,HM.obj,{p:[x,0,z]}),pl=hplat(Object.assign({x,z,hw,hd,h,k,mv:1,m,x0:x,z0:z},o));pl.sync=()=>{m.position.set(pl.x,0,pl.z);};H.mv.push(pl);return pl;}
/* ---------- where paws can go ---------- */
const hSolid=o=>!o.off;
function hSupport(x,z,y){let h=0,p=null;for(const o of H.plats)if(hSolid(o)&&o.h<=y&&o.h>h&&Math.abs(x-o.x)<o.hw+.03&&Math.abs(z-o.z)<o.hd+.03){h=o.h;p=o;}return{h,p};}
function hCollide(p,rad,y,skip){let hit=null;for(let it=0;it<2;it++)for(const o of H.plats){if(!hSolid(o)||o.h<=y||o===skip)continue;const dx=p.x-o.x,dz=p.z-o.z,cx=clamp(dx,-o.hw,o.hw),cz=clamp(dz,-o.hd,o.hd),ex=dx-cx,ez=dz-cz,d=hyp(ex,ez);if(d>=rad)continue;
    let nx,nz,push;if(d>1e-4){nx=ex/d;nz=ez/d;push=rad-d;}else{const px=o.hw-Math.abs(dx),pz=o.hd-Math.abs(dz);if(px<pz){nx=dx<0?-1:1;nz=0;push=px+rad;}else{nx=0;nz=dz<0?-1:1;push=pz+rad;}}p.x+=nx*push;p.z+=nz*push;if(!hit||push>hit.push)hit={o,nx,nz,push};}return hit;}
function hFree(o,x,z){for(const a of H.plats)if(a!==o&&hSolid(a)&&!a.dyn&&a.h>.13&&Math.abs(a.x-x)<a.hw+o.hw-.005&&Math.abs(a.z-z)<a.hd+o.hd-.005)return false;return Math.abs(x)<HW-.1&&Math.abs(z)<HD-.1;}
function homeSurface(x,z,base=0){const s=hSupport(x,z,base+.02);if(s.p)return s.p.surf||'wood';for(const o of H.soft)if(o.k==='rug'&&!o.off&&o.hit(x,z))return'rug';const r=roomAt(x,z);return r&&r[0]==='kitchen'?'tile':r&&r[0]==='bedroom'?'rug':'wood';}
const softAt=(x,z,base)=>{let b=null;for(const s of H.soft)if(!s.off&&s.hit(x,z,.02)&&Math.abs(s.h-base)<.16&&(!b||s.h>b.h))b=s;return b;};

/* ---------- playing in the house ---------- */
const hInput=()=>{let x=inp.m?inp.x*inp.m:0,y=inp.m?inp.y*inp.m:0;if(keys.w||keys.arrowup)y=-1;if(keys.s||keys.arrowdown)y=1;if(keys.a||keys.arrowleft)x=-1;if(keys.d||keys.arrowright)x=1;let m=Math.min(1,hyp(x,y));if(keys.shift&&m)m=.45;return{x,y,m};};
const LOOPS=[[[-.9,2.35],[-2.2,3.2],[-3.5,3.2],[-4.9,2.5],[-5.4,.7],[-5.3,-2.6],[-2.9,-3.0],[-.6,-2.7],[0,-1.2],[-.2,.5]],[[.2,2.6],[2.0,3.0],[4.2,2.2],[4.7,.3],[4.6,-1.0],[3.4,-2.5],[1.4,-2.8],[.1,-2.3],[-.2,-.4]]];
function homePlayer(dt){const h=H,zoom=G2.zoomT>0;if(h.grid){gridTick(dt);return;}
  const I=hInput(),m=I.m,d0=h.dig,wake=m>.25;let busy=P.act&&P.act!=='sit';
  if(busy&&wake&&(P.act==='lie'||P.act==='groll'&&P.actT<1.6||P.act==='pan'&&P.actT<.6)){if(P.act==='lie'){h.nap=0;toast('Good nap.');}P.do('',0);busy=false;}
  if(m>0&&P.act==='sit')P.act='';if(h.spinL>0)busy=true;runT=m>.97?runT+dt:Math.max(0,runT-dt*2);
  let want=busy?0:m<.05?0:m<.55?lerp(.5,1.35,(m-.05)/.5):lerp(1.35,2.5,(m-.55)/.45),ang=null;if(runT>.9&&!busy)want=lerp(2.5,3.5,smooth(.9,1.8,runT));
  if(m>.05&&!busy){ang=camYaw+Math.atan2(-I.x,-I.y);h.auto=null;if(zoom)want=lerp(3.8,5.1,m);}
  else if(zoom&&!busy){ // nobody is steering: she runs the circuit by herself
    if(!h.auto){let b=null,bd=1e9;LOOPS.forEach((L,l)=>L.forEach((p,i)=>{const d=hyp(p[0]-P.x,p[1]-P.z);if(d<bd&&!h.plats.some(o=>o.h>.13&&segBox(P.x,P.z,p[0],p[1],o,.16))){bd=d;b=[l,i];}}));h.auto=b?{l:b[0],i:b[1],n:0,t:0}:null;}
    const a=h.auto;if(a){const L=LOOPS[a.l],p=L[a.i];a.t+=dt;if(hyp(p[0]-P.x,p[1]-P.z)<.62||a.t>2.2){a.t=0;a.i++;a.n++;if(a.i>=L.length){a.i=0;a.l=a.l?0:1;}}ang=Math.atan2(p[0]-P.x,p[1]-P.z);want=5.0;}}
  let turn=0;if(ang!=null){const d=angD(P.yaw,ang);turn=clamp(d,-1.2,1.2);want*=1-(zoom?.42:.55)*smooth(.7,2.4,Math.abs(d));P.yaw+=clamp(d*9,-(zoom?10:6.5),zoom?10:6.5)*dt;idle=0;}else idle+=dt;
  P.turn=damp(P.turn,turn,7,dt);P.lean=damp(P.lean,-turn*P.speed*(zoom?.05:.026),6,dt);P.speed=damp(P.speed,want,want>P.speed?(zoom?7:5):(zoom?3:8),dt);
  // wood is slippery when you have four fluffy paws and no plan
  const slick=surf==='wood'||surf==='tile',ik=1-Math.exp(-(P.air?2.2:slick?(zoom?4.2:P.speed>2.6?8:16):zoom?9:18)*dt),tx=Math.sin(P.yaw)*(P.speed+(P.air?h.leap||0:0)),tz=Math.cos(P.yaw)*(P.speed+(P.air?h.leap||0:0));h.vx+=(tx-h.vx)*ik;h.vz+=(tz-h.vz)*ik;
  const abs=P.base+P.y,p={x:P.x+h.vx*dt,z:P.z+h.vz*dt},ox=P.x,oz=P.z;
  // shove the furniture
  if(!busy&&P.speed>.25)for(const o of h.mv){if(o.off||o.h<=abs+.13)continue;const dx=p.x-o.x,dz=p.z-o.z,ex=Math.max(0,Math.abs(dx)-o.hw),ez=Math.max(0,Math.abs(dz)-o.hd);if(hyp(ex,ez)>.215)continue;const ax=Math.abs(dx)/o.hw>Math.abs(dz)/o.hd,s=ax?-Math.sign(dx):-Math.sign(dz),v=ax?h.vx:h.vz;if(v*s<.15)continue;const st=Math.min(v*s,1.5)*dt*.85,nx=o.x+(ax?s*st:0),nz=o.z+(ax?0:s*st);if(hFree(o,nx,nz)){o.x=nx;o.z=nz;o.sync();if((h.dragT=(h.dragT||0)-dt)<0){h.dragT=.22;sfx.drag();}o.moved=1;}}
  const hit=hCollide(p,.19,abs+(P.air?.03:.13));P.x=p.x;P.z=p.z;const mv=hyp(P.x-ox,P.z-oz);
  if(hit){const into=-(h.vx*hit.nx+h.vz*hit.nz);if(into>0){h.vx+=hit.nx*into;h.vz+=hit.nz*into;}
    if(into>1.6&&hit.o.k){bonkInto(hit.o,into);}
    // at full tilt the couch is not an obstacle, it is a launch pad
    if(!P.air&&(zoom||runT>.9)&&into>1.1&&hit.o.h-P.base<=.64&&hit.o.h-P.base>.13&&!hit.o.mv)homeHop(hit.o,true);if(into>.6&&!P.air)P.speed*=.8;}
  const s=hSupport(P.x,P.z,P.base+P.y+(P.air?.03:.13));if(Math.abs(s.h-P.base)>1e-4){if(s.h>P.base&&!P.air)P.base=s.h;else if(P.air){P.y+=P.base-s.h;P.base=s.h;}else if(P.base-s.h>.05){P.y=P.base-s.h;P.base=s.h;P.air=1;P.vy=zoom?.9:.15;h.leap=zoom?.8:.25;}else P.base=s.h;}
  h.on=s.p;surf=homeSurface(P.x,P.z,P.base);
  if(!P.air){const so=softAt(P.x,P.z,P.base);if(so&&so.k!=='rug'&&mv>.004&&Math.random()<dt*14)so.press(P.x+(Math.random()-.5)*.16,P.z+(Math.random()-.5)*.2,.13,.012);}
  if(s.p===h.vac.pl&&!P.air&&!busy){P.x+=h.vac.dx||0;P.z+=h.vac.dz||0;if(!h.rode&&(h.rideT=(h.rideT||0)+dt)>1.2){h.rode=1;award('Riding Gerald',60);card('🤖','Gerald has a passenger','He does not seem to mind. He does not seem to anything.');}}
  // left alone she looks around, then sits
  if(idle>5&&!P.act&&!P.air&&!d0.on&&!zoom){P.act='sit';P.actT=1e9;P.sitT=0;}if(P.act==='sit'){P.sitT=(P.sitT||0)+dt;P.tilt=Math.sin(U.uTime.value*.5)>.55?.32:0;}else if(!(G2.tiltT>0))P.tilt=0;
  P.pant=damp(P.pant,P.speed>2.4||h.grin>0||zoom?1:0,h.grin>0?8:1.4,dt);h.grin=Math.max(0,(h.grin||0)-dt);P.happyEyes=h.grin>.25||P.act==='lie';
  P.look=null;if(h.grin>0)P.look={x:camera.position.x,z:camera.position.z,y:1.1};else{const v=h.vac;if(hyp(v.x-P.x,v.z-P.z)<1.6&&h.on!==v.pl)P.look={x:v.x,z:v.z,y:.08};else if(hyp(h.hum.x-P.x,h.hum.z-P.z)<2)P.look={x:h.hum.x,z:h.hum.z,y:1.1};}
  digTick(dt);if(h.spinL>0){const d=Math.min(h.spinL,dt*5.6);h.spinL-=d;P.yaw+=d;P.speed=.55;P.turn=.8;if(h.spinL<=0){P.speed=0;P.do('lie',1e9);h.nap=.01;h.napT=0;P.lie2=1;}}
  if(P.act==='lie'&&h.nap){h.napT+=dt;if((h.zz=(h.zz||0)-dt)<0){h.zz=1.15;floatText('z','');sfx.snore();}if(h.napT>2.6&&!h.napped){h.napped=1;ev('hnap');award('Power Nap',25);puzEv('nap');}}else if(P.act!=='lie'){h.nap=0;h.napped=0;}
  if(P.act==='groll'){h.gr=(h.gr||0)-dt;if(h.gr<0){h.gr=.62+Math.random()*.25;sfx.growl(.9+Math.random()*.35);buzz([14,20,14,20,14]);P.growl=1;}const so=softAt(P.x,P.z,P.base);if(so&&Math.random()<dt*16)so.dig(P.x+(Math.random()-.5)*.3,P.z+(Math.random()-.5)*.3,Math.sin(h.t*3),Math.cos(h.t*3),.28,.22);if(Math.random()<dt*9)burst('dust',P.x+(Math.random()-.5)*.4,P.base+.03,P.z+(Math.random()-.5)*.4,1,{a:.07});}P.growl=damp(P.growl||0,0,2.4,dt);
  P.update(dt);barkCD-=dt;
  save.dist+=mv*.25;}
function segBox(ax,az,bx,bz,o,r){const hw=o.hw+r,hd=o.hd+r;let t0=0,t1=1;for(const[a,d,c,h]of[[ax,bx-ax,o.x,hw],[az,bz-az,o.z,hd]]){if(Math.abs(d)<1e-6){if(Math.abs(a-c)>h)return false;continue;}let u=(c-h-a)/d,v=(c+h-a)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)return false;}return true;}
function bonkInto(o,v){if(H.bonkT>0)return;H.bonkT=.5;sfx.thump();buzz(18);for(const w of H.wob)if(hyp(w.x-P.x,w.z-P.z)<.7)w.v+=v*2.2;if(G2.zoomT>0)award('Ricochet!',12);}
function homeHop(tgt,launch){const f=[Math.sin(P.yaw),Math.cos(P.yaw)];let best=tgt||null;if(!best){let bs=1.3;for(const o of H.plats){const rise=o.h-P.base;if(!hSolid(o)||o.h>2||rise<.06||rise>.66)continue;const cx=clamp(P.x,o.x-o.hw,o.x+o.hw)-P.x,cz=clamp(P.z,o.z-o.hd,o.z+o.hd)-P.z,d=hyp(cx,cz);if(d<1e-3||d>1.15)continue;const al=(cx*f[0]+cz*f[1])/d;if(al<.45)continue;const sc=d+(1-al)*.6+(o.dyn?.6:0);if(sc<bs){bs=sc;best=o;}}}
  let v=2.25,leap=P.speed>.6?.5:0;if(best){const rise=best.h-P.base;v=Math.sqrt(2*9.4*(rise+.17));const a=Math.atan2(clamp(P.x,best.x-best.hw+.12,best.x+best.hw-.12)-P.x,clamp(P.z,best.z-best.hd+.12,best.z+best.hd-.12)-P.z);P.yaw+=angD(P.yaw,a)*.8;const g0=clamp(Math.abs(P.x-best.x)-best.hw,0,9),g1=clamp(Math.abs(P.z-best.z)-best.hd,0,9),tA=(v+Math.sqrt(Math.max(.01,v*v-2*9.4*rise)))/9.4,sp=clamp((hyp(g0,g1)+Math.min(.22,Math.min(best.hw,best.hd)*.9))/(tA*.95),1.3,3.6);leap=Math.max(0,sp-P.speed);P.yaw=P.yaw+angD(P.yaw,a);H.vx=Math.sin(P.yaw)*sp;H.vz=Math.cos(P.yaw)*sp;}
  P.act='';if(!P.hop(v))return false;H.leap=leap;H.air0=[P.x,P.z,P.base];if(launch){H.launch=1;sfx.whoosh();}sfx.hop();buzz(10);return true;}
function homeLand(){const h=H;if(!(G2.zoomT>0)&&h.leap>0){h.vx*=.12;h.vz*=.12;}h.leap=0;sfx.land(surf==='soft'||surf==='rug'?'snow':'x');const so=softAt(P.x,P.z,P.base);if(so){so.press(P.x,P.z,.3,.045);if(so.k!=='rug')for(let i=0;i<3;i++)burst('fluff',P.x,P.base+.05,P.z,1);}for(const w of h.wob)if(!w.leaf&&hyp(w.x-P.x,w.z-P.z)<.9)w.v+=3;
  const o=h.on;if(h.launch&&o&&/couch|bed|armchair/.test(o.k)){award('Couch Launch!',30);ev('hlaunch');}h.launch=0;if(o&&o.k==='counter'&&!h.onC){h.onC=1;award('Counter Shiba',50);humSay('“You are not allowed up there. How did you get up there.”');puzEv('counter');}if(o&&o.k==='couchback'&&!h.onB){h.onB=1;award('Top of the Couch',20);}
  if(P.landDove){P.do('bonk',.5);award('Couch Pounce',15);}}

/* ---------- the dig ---------- */
const DIGN={couch:'Couch Excavation',couchback:'Backrest Justice',bed:'Bed Remodel',dogbed:'Nest Fluffing',rug:'Rug Renovation',hamper:'Laundry Stirring',armchair:'Armchair Inquiry',door:'Door Petition',wood:'Floor Archaeology',tile:'Tile Inspection',wall:'Wall Negotiation',wicker:'Chair Inquiry'};
function digTarget(){const f=[Math.sin(P.yaw),Math.cos(P.yaw)],x=P.x+f[0]*.34,z=P.z+f[1]*.34;let wall=null,wd=.58;for(const o of H.plats){if(!hSolid(o)||o.h-P.base<.2||!/couch|bed|armchair|door|hamper/.test(o.k))continue;const cx=clamp(P.x,o.x-o.hw,o.x+o.hw)-P.x,cz=clamp(P.z,o.z-o.hd,o.z+o.hd)-P.z,d=hyp(cx,cz);if(d<1e-3||d>wd||(cx*f[0]+cz*f[1])/d<.72)continue;if(P.base<.1&&o.k!=='door')continue;wd=d;wall=o;}
  if(wall)return{w:1,o:wall,k:wall.k};const s=softAt(x,z,P.base)||softAt(P.x,P.z,P.base);if(s)return{s,k:s.k};return{k:surf==='tile'?'tile':surf==='soft'?'wicker':'wood'};}
function digStart(){if(state!=='play'||!H||H.grid||H.dig.on)return;if(P.air||P.act&&P.act!=='sit'&&!/^(lie|pan)$/.test(P.act))return;audioInit();const d=H.dig;Object.assign(d,{on:1,held:1,t:0,tot:0,ph:0,rest:0,sn:0,mode:'dig',tg:digTarget()});P.speed=0;H.nap=0;H.spinL=0;G2.zoomT=Math.min(G2.zoomT,0);P.dgA=1;if(d.tg.w){const o=d.tg.o,a=Math.atan2(clamp(P.x,o.x-o.hw,o.x+o.hw)-P.x,clamp(P.z,o.z-o.hd,o.z+o.hd)-P.z);P.yaw+=angD(P.yaw,a);}}
function digStop(){if(H)H.dig.held=0;}
function digTick(dt){const d=H.dig;if(!d.on)return;if(P.air){d.on=0;P.do('',0);return;}const tg=d.tg,w=tg.w,f=[Math.sin(P.yaw),Math.cos(P.yaw)];d.t+=dt;
  if(!d.held&&d.tot>.75&&d.mode==='dig'){d.on=0;P.do('',0);if(d.tot>1){H.grin=1.7;P.mood=1;if(Math.random()<.5)later(260,()=>sfx.huff());}puzEv('digend',tg);return;}
  // the real thing comes in bursts: dig dig dig dig, jam the face in, glare at it, dig again
  const I=hInput();if(I.m>.2)P.yaw-=I.x*dt*1.9;
  if(d.mode==='dig'){P.act=w?'wdig':'hdig';P.actT=.15;d.tot+=dt;const hz=w?5.4:7.2,p0=Math.floor(d.ph);d.ph+=dt*hz*2;P.dgP=d.ph*PI;const n=Math.floor(d.ph);
    if(n!==p0){const e=n&1?1:-1,px=P.x+f[0]*(w?.40:.30)+f[1]*.055*e,pz=P.z+f[1]*(w?.40:.30)-f[0]*.055*e;const k=tg.k,so=tg.s;sfx.paw(w&&k==='door'?'door':k==='wood'||k==='tile'||k==='wicker'?k:k==='rug'?'rug':'soft',e);if(n%4===0)buzz(7);
      if(so)so.dig(px,pz,f[0],f[1],1);if(w)for(const b of H.wob)if(b.k===tg.k&&hyp(b.x-px,b.z-pz)<.5)b.v+=(Math.random()*.6+.5)*1.9;
      if(Math.random()<.34)burst(so||w&&k!=='door'?'fluff':'dust',px,P.base+(w?.26:.05),pz,1,so||w?{vx:-f[0]*1.1+(Math.random()-.5)*.6,vz:-f[1]*1.1+(Math.random()-.5)*.6}:{a:.08,vx:-f[0]*.7,vz:-f[1]*.7});
      for(const q0 of H.kn)if(hyp(q0.x-px,q0.z-pz)<.34&&Math.abs(q0.y-P.base)<.4){q0.vx-=f[0]*(.5+Math.random());q0.vz-=f[1]*(.5+Math.random());q0.vy=.9;q0.wx=5;}
      if(!so&&!w&&d.tot>.5){P.x-=f[0]*.004;P.z-=f[1]*.004;}}
    if(d.t>(w?1.25:1.45)){d.t=0;d.mode=w||!tg.s?'stare':'snoot';const nm=DIGN[tg.k]||'Turbo Dig';award(nm,18);G2.digs=(G2.digs||0)+1;ev('hdig');const key='s:'+tg.k;if(!G2.cool[key]){G2.cool[key]=1e9;ev('hdigs');}puzEv('dig',tg);if(!(H.say>0)&&Math.random()<.4)humSay(pick(Math.random,tg.k==='couch'||tg.k==='couchback'?['“That is a good couch. That was a good couch.”','“What is down there? What do you know?”','“It requires five minutes of digging first, apparently.”']:tg.k==='door'?['“We just came in.”']:['“Nothing is under there, buddy.”','“And what did the floor do to you?”','“Very thorough. Thank you.”']));}}
  else{P.act=d.mode==='snoot'?'snoot':'sniff';P.sniffH=w?.75:.1;P.actT=.15;if(d.mode==='snoot'&&tg.s&&Math.random()<dt*22)tg.s.dig(P.x+f[0]*.42,P.z+f[1]*.42,-f[0]*.5,-f[1]*.5,.5,.16);if(d.mode==='snoot'&&(d.sn-=dt)<0){d.sn=.3;sfx.snuf();}
    if(d.t>(d.mode==='snoot'?.72:.5)){d.t=0;if(d.held)d.mode='dig';else{d.on=0;P.do('',0);H.grin=1.8;P.mood=1;puzEv('digend',tg);}}}}

/* ---------- the other buttons, indoors ---------- */
function homeRoll(){if(P.air||P.act&&!/^(sit|groll|pan|lie)$/.test(P.act)||H.dig.on)return;audioInit();P.speed=0;H.nap=0;H.spinL=0;const was=P.act==='groll';P.do('groll',3.1);if(!was){sfx.flop();H.gr=.35;award('Growly Roll',28);ev('hroll');later(1500,()=>{if(P.act==='groll'){const a=hyp(H.hum.x-P.x,H.hum.z-P.z);if(a<7&&!(H.say>0))humSay(pick(Math.random,['“Who is she growling at?”','“The demon is back.”','“Scary. Very scary.”']));}});later(2950,()=>{H.grin=1.4;});}else award('Still Growling',8);}
function homeZoom(){if(G2.zoomT>0){G2.zoomT=0;H.auto=null;return;}if(P.act&&P.act!=='sit'&&P.act!=='lie')return;audioInit();P.do('',0);H.nap=0;H.dig.on=0;P.act='bow';P.actT=.42;sfx.bark(1.25,.28);buzz(40);G2.zDist=0;G2.tAcc=0;H.chaos=0;for(const k of H.kn)k.c=0;later(430,()=>{G2.zoomT=11;H.auto=null;H.laps={};sfx.scrabble();P.speed=1.5;});ev('zoomies');toast('💨 INDOOR ZOOMIES');}
function homeCute(){if(!free())return;audioInit();P.act='';G2.tiltT=1.15;P.speed=0;P.do('tilt',1.1);sfx.cute();buzz(10);const d=hyp(H.hum.x-P.x,H.hum.z-P.z);if(puzEv('cute'))return;if(!(G2.cool.cute>0)){G2.cool.cute=1.4;award('Head Tilt',10);ev('htilt');}if(d<4.5&&H.hum.st==='read'&&!(H.hum.ph2>0)){H.hum.ph2=6;H.hum.snap=1.5;later(500,()=>{award('Photo!',50);sfx.click();emit({x:H.hum.x+.3,y:1.2,z:H.hum.z,l:.14,s:.4,r:3,gg:3,b:3.3,a:1,cell:0});});}}
function homeScream(){if(P.air||P.act&&P.act!=='sit')return;audioInit();buzz([20,30,60]);P.act='';P.bark=.95;P.do('scream',1.05);sfx.scream(1);H.hum.jump=.9;if(puzEv('scream'))return;if(!(G2.cool.scream>0)){G2.cool.scream=3;award('Shiba Scream',12);humSay(pick(Math.random,['“Nobody is even touching you.”','“The neighbors are going to call somebody.”']));}}
function homeBark(){if(barkCD>0)return;audioInit();barkCD=.3;P.bark=1;sfx.bark(.95+Math.random()*.14);buzz(18);ev('bark');const v=H.vac,d=hyp(v.x-P.x,v.z-P.z);if(d<2.8&&!v.home){v.yaw=Math.atan2(v.x-P.x,v.z-P.z);v.flee=1.7;v.t=0;sfx.vac();if(!(G2.cool.vac>0)){G2.cool.vac=4;award('Gerald fled',15);}}puzEv('bark');}
function humSay(t){if(H.say>0)return;H.say=7;toast('🧑 '+t);}

/* ---------- the big round button: whatever is right in front of her ---------- */
function homeNear(){const g=H.grid;let a=['👃','Sniff'],act={k:'sniff'};const f=[Math.sin(P.yaw),Math.cos(P.yaw)],hx=P.x+f[0]*.35,hz=P.z+f[1]*.35;
  const pr=puzNear(hx,hz);if(pr){a=[pr.i,pr.n];act=pr;}
  else if(hyp(P.x,P.z+5.6)<.75&&P.base<.1){a=['🚪','Go out'];act={k:'door'};}
  else if(H.hum.st==='read'&&hyp(H.hum.x+.4-P.x,H.hum.z-P.z)<.95){a=['🤚','Pets'];act={k:'pets'};}
  else if(!carried&&H.kn.some(k=>k.k==='ball'&&!k.off&&hyp(k.x-hx,k.z-hz)<.38&&Math.abs(k.y-P.base)<.3)){a=['🎾','Grab'];act={k:'ball'};}
  else if(carried&&H.ballIn){a=['🎾','Drop'];act={k:'drop'};}
  else if(P.act==='lie'){a=['☀️','Wake up'];act={k:'wake'};}
  else if(surf==='soft'&&P.speed<.5){a=['💤','Nap'];act={k:'nap'};}
  H.act=act;const k=a.join();if(k!==actK){actK=k;$('#act').innerHTML='<i>'+a[0]+'</i><b>'+a[1]+'</b>';$('#act').classList.toggle('hot',act.k!=='sniff');}}
function homeAct(){if(state!=='play'||H.dig.on||H.spinL>0)return;const a=H.act||{k:'sniff'};if(a.k==='wake'){P.do('',0);H.nap=0;return;}if(P.act&&P.act!=='sit')return;audioInit();buzz(12);P.act='';
  if(a.f)return a.f();
  if(a.k==='door')return doorSheet();
  if(a.k==='pets'){P.speed=0;P.do('sit',2.4);H.grin=2.2;P.mood=1;H.hum.pet=2.2;burst('heart',P.x,P.base+.5,P.z,12);sfx.chime(0);award('Head Pats',20);return;}
  if(a.k==='ball'){const b=H.kn.find(k=>k.k==='ball');b.off=1;b.m.visible=false;carry('ball');H.ballIn=1;sfx.pop();return;}
  if(a.k==='drop'){const b=H.kn.find(k=>k.k==='ball');b.off=0;b.m.visible=true;const f=[Math.sin(P.yaw),Math.cos(P.yaw)];Object.assign(b,{x:P.x+f[0]*.35,z:P.z+f[1]*.35,y:P.base+.2,vx:f[0]*1.4,vz:f[1]*1.4,vy:1});drop();H.ballIn=0;sfx.pop();return;}
  if(a.k==='nap'){P.speed=0;H.spinL=TAU*3;toast('🌀 Once around. Twice. One more to be sure.');return;}
  P.speed=0;P.sniffH=.05;P.do('sniff',1.0);sfx.sniff();if(!puzSniff())scentTo(null);}
function scentTo(t,c='#a478ff'){if(!t)return;const k=col(c),d=hyp(t[0]-P.x,t[2]-P.z);for(let i=0;i<16;i++){const u=i/16;emit({x:lerp(P.x,t[0],Math.min(1,2.6/d)*u),y:lerp(P.base+.25,t[1]+.25,Math.min(1,2.6/d)*u)+Math.sin(u*PI)*.15,z:lerp(P.z,t[2],Math.min(1,2.6/d)*u),vy:.04,l:.8+u,s:.075,cell:0,r:k.r*1.7,gg:k.g*1.7,b:k.b*1.7,a:.85});}}
function doorSheet(){state='pause';inp.m=0;inp.id=null;$('#stick').classList.remove('on');sheetBack=()=>{if(state==='pause')resume();};const L=['a','b','park','snow'].filter(k=>MAPS[k==='snow'?'park':k]);
  sheet(`<h2>Walkies?</h2><p class="sub">${esc(save.name)} is doing the little front-paw tippy taps.</p>${L.map(k=>`<button data-g="${k}">${PLACES[k].icon} ${PLACES[k].name}</button>`).join('')}<button class="go" id="r">Stay in</button>`,'pause');on('#r',()=>closeSheet());on('[data-g]',e=>goTo(e.dataset.g));}
async function goTo(k){sheetBack=null;SH.hidden=true;timers.length=0;cards=[];if(W.home)homeLeave();else{endQuest();drop();tag=null;N.fris=null;}place=k;save.place=k;persist();document.body.className='';await loadPlace();startWalk();}

/* ---------- everything in the house that moves by itself ---------- */
function homeTick(dt){const h=H,t=h.t+=dt,g=G2;h.say-=dt;h.bonkT=(h.bonkT||0)-dt;for(const k in g.cool)g.cool[k]-=dt;if(g.comboT>0){g.comboT-=dt;if(g.comboT<=0){g.combo=0;drawScore();}}$('#combo').style.setProperty('--c',clamp(g.comboT/3.6));if(g.tiltT>0){g.tiltT-=dt;P.tilt=.55*Math.sin(clamp(1-g.tiltT/1.15)*PI);}
  // zoomies: laps, near misses, and a running total of the damage
  if(g.zoomT>0){g.zoomT-=dt;g.zDist+=P.speed*dt;if(g.zDist>4){g.zDist=0;award('Zoom!',6);if(Math.random()<.5)sfx.scrabble();}const r0=roomAt(P.x,P.z);if(r0){h.laps[r0[0]]=1;if(Object.keys(h.laps).length>=5){h.laps={};award('Whole House Loop!',80);ev('hlap');burst('heart',P.x,.6,P.z,12);}}if((surf==='wood'||surf==='tile')&&!P.air&&Math.random()<dt*20)burst('dust',P.x,P.base+.02,P.z,1,{a:.07});if(!(h.say>0)&&Math.random()<dt*.22)humSay(pick(Math.random,['“And there she goes.”','“Mind the lamp. MIND THE LAMP.”','“I felt the breeze from that one.”']));
    if(g.zoomT<=0){h.auto=null;const c=h.kn.filter(k=>k.c).length;toast(c===1?'Phew. One thing is not where it used to be.':c?'Phew. '+c+' things are not where they used to be.':'Phew.');if(c>=5)award('Chaos ×'+c,c*12);P.speed*=.5;h.grin=2;drawScore();}drawScore();}
  for(const s of h.soft)s.step(dt);
  for(const w of h.wob){if(Math.abs(w.v)+Math.abs(w.a)<.0005&&!w.leaf)continue;if(w.leaf&&hyp(w.x-P.x,w.z-P.z)<.42)w.v+=P.speed*dt*5;w.v+=(-w.a*190-w.v*9)*dt;w.a+=w.v*dt;if(w.leaf){w.m.rotation.z=w.a*1.1;w.m.rotation.x=Math.sin(t*.9+w.x)*.012;}else{w.m.scale.set(1+w.a*.5,1-w.a*.7,1+w.a*.9);w.m.rotation.z=w.a*.35;}}
  // loose things: bump, tumble, settle
  for(const k of h.kn){if(k.off)continue;const dx=k.x-P.x,dz=k.z-P.z,d=hyp(dx,dz);if(d<k.r+.17&&k.y<P.base+P.y+.42&&k.y>P.base+P.y-.12&&P.speed>.3){const sp=Math.max(.6,P.speed)*(k.k==='ball'?1.5:1.05),nx=dx/(d||1),nz=dz/(d||1);k.vx=nx*sp*.7+Math.sin(P.yaw)*sp*.5;k.vz=nz*sp*.7+Math.cos(P.yaw)*sp*.5;k.vy=Math.max(k.vy,P.speed>3?1.9:k.k==='ball'?.5:.35);k.wx=3+P.speed*3;k.wy=(Math.random()-.5)*14;if(!k.c&&hyp(k.x-k.x0,k.z-k.z0)<1)sfx.tap();k.c=1;}
    const mv=hyp(k.vx,k.vz)+Math.abs(k.vy);const s=hSupport(k.x,k.z,k.y+.05),fl=s.h+k.r*(k.k==='cushion'?.45:k.k==='ball'||k.k==='paper'?1:.35);if(mv>.01||k.y>fl+.004){k.vy-=9.4*dt;k.y+=k.vy*dt;const p={x:k.x+k.vx*dt,z:k.z+k.vz*dt},ht=hCollide(p,k.r*.8,k.y+.02);if(ht){const q0=k.vx*ht.nx+k.vz*ht.nz;if(q0<0){k.vx-=1.55*q0*ht.nx;k.vz-=1.55*q0*ht.nz;}}k.x=clamp(p.x,-HW+.12+k.r,HW-.12-k.r);k.z=clamp(p.z,-HD+.12+k.r,HD-.12-k.r);if(k.x!==p.x)k.vx*=-.4;if(k.z!==p.z)k.vz*=-.4;if(k.y<fl){if(k.vy<-1.2&&k.k!=='cushion'&&k.k!=='sock'&&k.k!=='paper')sfx.tap();k.y=fl;k.vy=k.vy<-.6&&k.k==='ball'?-k.vy*.55:0;const e=Math.exp(-(k.k==='ball'?.9:5)*dt);k.vx*=e;k.vz*=e;k.wx*=e;k.wy*=Math.exp(-4*dt);if(hyp(k.vx,k.vz)<.04)k.vx=k.vz=0;if(k.k!=='ball')k.rx=damp(k.rx,Math.round(k.rx/PI)*PI,10,dt);}
      k.ry+=k.wy*dt;k.rx+=k.k==='ball'?hyp(k.vx,k.vz)/k.r*dt:k.y>fl+.01?k.wx*dt:0;k.m.position.set(k.x,k.y,k.z);k.m.rotation.set(k.rx,k.ry,0);}}
  vacTick(dt);humTick(dt);puzTick(dt);homeBlobs();homeCut(dt);}
function vacTick(dt){const v=H.vac,ox=v.x,oz=v.z;if(v.home||v.hide||H.grid){v.dx=v.dz=0;v.g.visible=!v.hide&&!(H.grid);if(v.home){v.x=damp(v.x,H.dock.x-.12,3,dt);v.z=damp(v.z,H.dock.z,3,dt);v.yaw+=angD(v.yaw,-PI/2)*Math.min(1,dt*4);}v.pl.x=v.x;v.pl.z=v.z;v.g.position.set(v.x,0,v.z);v.g.rotation.y=v.yaw;return;}
  v.t+=dt;v.flee-=dt;const sp=v.turn>0?0:v.flee>0?1.15:v.sp;if(v.turn>0){const d=Math.min(v.turn,dt*3);v.turn-=d;v.yaw+=d*v.td;}const p={x:v.x+Math.sin(v.yaw)*sp*dt,z:v.z+Math.cos(v.yaw)*sp*dt},hit=hCollide(p,.17,.02,v.pl);const dP=hyp(P.x-p.x,P.z-p.z);
  if(hit||dP<.33&&P.base<.05&&!P.air){if(hit){v.x=p.x;v.z=p.z;}if(!(v.turn>0)){v.turn=1.1+((Math.sin(v.t*12.9+v.x*7)+1)*.9);v.td=Math.sin(v.x*3+v.z*5)>0?1:-1;if(!hit&&!(H.boop>0)){H.boop=6;sfx.vac();}}}else{v.x=p.x;v.z=p.z;}H.boop=(H.boop||0)-dt;
  v.dx=v.x-ox;v.dz=v.z-oz;v.pl.x=v.x;v.pl.z=v.z;v.g.position.set(v.x,hSoftY(v.x,v.z),v.z);v.g.rotation.y=v.yaw;v.g.visible=true;
  if(A.ctx&&!v.snd){const c=A.ctx,o=c.createOscillator(),n=c.createBufferSource(),f=c.createBiquadFilter(),gn=c.createGain(),og=c.createGain();o.type='sawtooth';o.frequency.value=118;n.buffer=A.noise;n.loop=true;f.type='bandpass';f.frequency.value=900;f.Q.value=.7;gn.gain.value=0;og.gain.value=.10;o.connect(og);og.connect(gn);n.connect(f);f.connect(gn);gn.connect(A.master);o.start();n.start();v.snd=gn;v.stop=()=>{try{o.stop();n.stop();}catch(e){}};}
  if(v.snd)v.snd.gain.setTargetAtTime(state==='play'&&!v.home?.022*smooth(7,.5,dP):0,A.ctx.currentTime,.1);}
const hSoftY=(x,z)=>{for(const s of H.soft)if(s.k==='rug'&&!s.off&&s.hit(x,z))return .012;return 0;};
function humTick(dt){const u=H.hum,b=u.g.userData.bn,a=u.g.userData.arm,t=U.uTime.value;u.jump=Math.max(0,(u.jump||0)-dt);u.pet=(u.pet||0)-dt;u.snap=(u.snap||0)-dt;u.ph2=(u.ph2||0)-dt;u.g.userData.phone.visible=u.snap>0;
  if(u.st==='read'){const s=.005*Math.sin(t*1.7),d=hyp(P.x-u.x,P.z-u.z),near=d<2.6||u.jump>0;u.g.position.set(u.x-.07,-.20+s+u.jump*.05,u.z);u.ly=damp(u.ly||0,near?clamp(angD(PI/2,Math.atan2(P.x-u.x,P.z-u.z)),-.7,.7):0,4,dt);u.g.rotation.set(0,PI/2+u.ly*.35,0);for(const i of[1,2])b[i].rotation.x=-1.48;for(const i of[3,4])b[i].rotation.x=1.45;b[1].rotation.z=.06;b[2].rotation.z=-.06;const r=u.jump>0?-2.4:u.pet>0?-1.0+Math.sin(t*9)*.16:u.snap>0?-1.45:-.92;u.rx=damp(u.rx||-.9,r,9,dt);a.rotation.set(u.rx,0,u.jump>0?.5:-.22);b[5].rotation.set(u.jump>0?-2.4:-.92,0,u.jump>0?-.5:.22);
    H.book.visible=u.snap<=0&&u.pet<=0;const y0=PI/2+u.ly*.35;H.book.position.set(u.x+.34,.92+s-(u.jump>0?.3:0),u.z);H.book.rotation.set(-.75,y0,0,'YXZ');}
  else if(u.st==='sleep'){u.g.position.set(5.52,.60+Math.sin(t*1.1)*.008,-3.62);u.g.rotation.set(-PI/2,0,0);u.g.rotation.order='YXZ';for(const i of[1,2,3,4])b[i].rotation.x=0;a.rotation.set(0,0,-.05);b[5].rotation.set(0,0,.05);H.book.visible=false;if((u.zz=(u.zz||0)-dt)<0&&state==='play'){u.zz=2.6;if(hyp(P.x-u.x,P.z-u.z)<4)sfx.snore();}}
  else if(u.st==='up'){u.g.position.set(u.x,0,u.z);u.g.rotation.set(0,Math.atan2(P.x-u.x,P.z-u.z),0);for(const i of[1,2,3,4])b[i].rotation.x=0;a.rotation.set(0,0,2.6+Math.sin(t*9)*.25);b[5].rotation.set(0,0,-.1);H.book.visible=false;}}
function homeBlobs(){const B0=H.blobs;let n=0;const put=(x,y,z,w,d)=>{if(n<24)B0.setMatrixAt(n++,MX(x,y+.006,z,0,w,1,d));};for(const o of H.mv)if(!o.off)put(o.x,hSoftY(o.x,o.z)+.004,o.z,o.hw*2.9,o.hd*3.1);for(const k of H.kn)if(!k.off){const s=hSupport(k.x,k.z,k.y+.05).h;if(k.y-s<.5)put(k.x,Math.max(s,hSoftY(k.x,k.z))+(s>.1?.035:.002),k.z,k.r*3,k.r*3);}if(H.vac.g.visible)put(H.vac.x,hSoftY(H.vac.x,H.vac.z),H.vac.z,.5,.5);for(const p of H.props)if(p.bl&&p.m.visible)put(p.m.position.x,p.by||0,p.m.position.z,p.bl,p.bl);B0.count=n;B0.instanceMatrix.needsUpdate=true;}
/* walls that stand between the camera and the dog fold down to ankle height */
function homeCut(dt,snap){const c=camera.position,px=P.x,pz=P.z;for(const w of H.cuts){let want=0;if(w.ax){const a=w.ax==='x',cp=a?c.z:c.x,dp=a?pz:px,cu=a?c.x:c.z,du=a?px:pz;
        if(c.y>1.3||H.grid||state!=='play'){if((cp-w.pos)*(dp-w.pos)<0){const t=(w.pos-cp)/(dp-cp),u=lerp(cu,du,t);if(u>w.a-1.9&&u<w.b+1.9)want=1;}else if(Math.abs(cp-w.pos)<.35&&cu>w.a-.5&&cu<w.b+.5)want=1;}}
      else{const[bx,bz,hw,hd]=w.box;if(segBox(c.x,c.z,px,pz,{x:bx,z:bz,hw,hd},.28)&&!(H.on&&0))want=1;}
      if(H.grid&&w.ax)want=w===H.cuts[6]||1;w.u.value=snap?want:damp(w.u.value,want,9,dt);if(w.u.value<.01&&!want)w.u.value=0;if(w.u.value>.985&&want)w.u.value=1;if(w.kids)for(const k of w.kids)k.visible=w.u.value<.5;}}
/* indoor light: bounce from the walls by day, lamps by night */
function homeLight(){const n=U.uNight.value;hemi.color.lerp(C1.set('#ffeeda'),.62);hemi.groundColor.set('#c49a72');hemi.intensity=lerp(1.72,.95,n);if(H.grid)hemi.intensity+=.25;expo=R.toneMappingExposure=lerp(expo,1.36,.55);sun.intensity*=1.0;
  for(let i=0;i<lampL.length;i++){let b=H.lamps[0],bd=1e9;for(const l of H.lamps){const d=hyp(l[0]-P.x,l[2]-P.z);if(d<bd){bd=d;b=l;}}const l=lampL[i];l.userData.p=null;if(l.userData.h!==b&&l.intensity>.3){l.intensity*=.8;}else{l.userData.h=b;l.position.set(b[0],b[1]+.3,b[2]);l.intensity=damp(l.intensity,n*9,4,.016);}}if(!lampL.length)hemi.intensity+=n*.75;}
function homeCam(dt,snap){dragT+=dt;const port=vw<vh;if(H.grid)return gridCam(dt,snap);
  if(P.speed>.3&&dragT>1.1&&!(G2.zoomT>0&&H.auto))camYaw+=angD(camYaw,P.yaw)*Math.min(1,dt*(.3+P.speed*.34)*(Math.abs(angD(camYaw,P.yaw))>2.4?.25:1));if(G2.zoomT>0&&H.auto&&dragT>1.1)camYaw+=angD(camYaw,P.yaw)*Math.min(1,dt*.9);if((H.dig.on||P.act==='groll')&&dragT>.8){if(!H.sd){const a=angD(P.yaw,camYaw);H.sd=Math.abs(a)>.25?Math.sign(a):1;}camYaw+=angD(camYaw,P.yaw+H.sd*(P.act==='groll'?.75:1.12))*(1-Math.exp(-2.1*dt));}else H.sd=0;if(dragT>3)camP=damp(camP,0,.8,dt);
  const mode=save.cam,z=smooth(2.5,5,P.speed),dg=H.digZ=damp(H.digZ||0,H.dig.on||P.act==='groll'||P.act==='lie'?1:0,2.6,dt);let D,Y,tY=.34,F;if(mode===1){D=port?5.2:5.6;Y=port?9.6:7.4;F=port?50:40;tY=0;}else if(mode===2){D=1.5;Y=.66;F=port?66:52;}else{D=(port?2.75:2.9)+z*.5-dg*.75;Y=(port?2.15:1.85)+z*.3-dg*.55;F=(port?60:46)+z*5;}
  const el=Math.atan2(Y-tY,D)+camP,L=hyp(D,Y-tY),ca=clamp(el,.05,1.4);let d=Math.cos(ca)*L,hh=Math.sin(ca)*L;
  if(mode===2){let best=d;for(let r=.4;r<=d;r+=.12){const x=P.x-Math.sin(camYaw)*r,z0=P.z-Math.cos(camYaw)*r;if(H.plats.some(o=>o.h>P.base+.7&&Math.abs(x-o.x)<o.hw+.15&&Math.abs(z0-o.z)<o.hd+.15)){best=Math.max(.5,r-.14);break;}}camD=damp(camD,best/d,best/d<camD?14:2.5,dt);d*=camD;}else camD=1;
  const k=snap?1:1-Math.exp(-8*dt);cam.tx+=(P.x+Math.sin(P.yaw)*.2-cam.tx)*k;cam.tz+=(P.z+Math.cos(P.yaw)*.2-cam.tz)*k;cam.ty=damp(cam.ty,tY+(mode===1?0:P.base+P.y*.35),snap?99:5,dt);cam.yaw=cam.yaw==null||snap?camYaw:cam.yaw+angD(cam.yaw,camYaw)*(1-Math.exp(-10*dt));H.cd=snap||H.cd==null?d:damp(H.cd,d,6,dt);
  camera.position.set(cam.tx-Math.sin(cam.yaw)*H.cd,cam.y=damp(cam.y,cam.ty+hh,snap?99:7,dt),cam.tz-Math.cos(cam.yaw)*H.cd);const j=H.dig.on&&H.dig.mode==='dig'?.006:0;camera.lookAt(cam.tx+Math.sin(H.t*71)*j,cam.ty+(mode===0?(port?-.18:0):0)+Math.sin(H.t*83)*j,cam.tz);if(Math.abs(camera.fov-F)>.05){camera.fov=damp(camera.fov,F,snap?99:4,dt);camera.updateProjectionMatrix();}}
function homeTitle(dt){const port=vw<vh;titleT+=dt;const dr=state==='dress',a=P.yaw+(dr?.5:.34+Math.sin(titleT*.09)*.2),D=dr?2.5:2.5;camera.position.set(P.x+Math.sin(a)*D,P.base+.80,P.z+Math.cos(a)*D);const off=port?(dr?-.5:-.20):-.12,rx=port?0:(dr?.55:.62);camera.lookAt(P.x+Math.cos(a)*rx,P.base+.38+off,P.z-Math.sin(a)*rx);camera.fov=port?52:36;camera.updateProjectionMatrix();camYaw=P.yaw;cam.x=camera.position.x;cam.y=1.6;cam.tx=P.x;cam.tz=P.z;}
function homeLeave(){if(W.group)W.group.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton)o.skeleton.dispose();});if(H&&H.vac&&H.vac.stop)H.vac.stop();if(H&&H.grid)H.grid=null;drop();W.home=0;if(P){P.base=undefined;P.gyS=0;P.lie2=0;}document.body.classList.remove('home','grid');H=null;const s=q===Q.high?30:22;shadowBox(s);for(const l of lampL){l.intensity=0;l.userData.h=null;}}
function shadowBox(s){Object.assign(sun.shadow.camera,{left:-s,right:s,top:s,bottom:-s});sun.shadow.camera.updateProjectionMatrix();sun.userData.s=s;}
/* ---------- puzzles: six little stories and two sets of floor puzzles ---------- */
const hs_=()=>save.home||(save.home={done:{},wax:{},box:{},hint:{},cur:'duck'});
function prop(g,m,x,y,z,o={}){const e=hadd(g,m,{p:[x,y,z]});const p=Object.assign({m:e,by:y},o);H.props.push(p);return p;}
function hCarry(g,m=HM.fab){drop();carried=new T.Mesh(g,m);carried.userData.own=1;P.mouth.add(carried);P.holding=true;H.ballIn=0;sfx.pop();buzz(12);}
function resetThings(){for(const o of H.mv){o.x=o.x0;o.z=o.z0;o.sync();}for(const p of H.props){p.m.parent&&p.m.parent.remove(p.m);p.m.geometry.dispose();}H.props=[];H.rug.m.position.z=1.78;H.hum.st='read';H.hum.x=-6.85;H.hum.z=3.9;const l=H.plats.find(p=>p.k==='legs');l.off=0;H.vac.hide=0;H.vac.home=0;H.leashOn.visible=true;if(carried){drop();H.ballIn=0;}const b=H.kn.find(k=>k.k==='ball');if(b.off){b.off=0;b.m.visible=true;b.x=b.x0;b.z=b.z0;b.y=b.y0;b.vy=.1;}}
const geoSock=c=>merge([rb(.05,.10,.05,.022,{y:.03,c}),rb(.05,.05,.11,.022,{y:-.03,z:.03,c}),rb(.053,.02,.053,.008,{y:.08,c:'#f4efe2'})]);
const geoBear=()=>merge([sph(.055,{sy:1.1,c:'#b07a48'},14,10),sph(.042,{y:.082,c:'#b07a48'},14,10),...[1,-1].flatMap(e=>[sph(.016,{x:e*.032,y:.115,c:'#8f5f34'}),sph(.024,{x:e*.05,y:.02,z:.02,c:'#a06c3e'}),sph(.027,{x:e*.03,y:-.045,z:.035,c:'#a06c3e'}),sph(.006,{x:e*.016,y:.09,z:.038,c:'#1c120c'},8,6)]),sph(.018,{y:.074,z:.036,c:'#e4c79a'})]);
const geoDuck=()=>merge([sph(.050,{sz:1.3,sy:.9,c:'#ffd23f'},16,12),sph(.033,{y:.05,z:.04,c:'#ffd23f'},14,10),geo(new T.ConeGeometry(.014,.032,10),{y:.046,z:.08,rx:PI/2,sy:1,sx:1.4,c:'#ff8a2a'}),...[1,-1].map(e=>sph(.0055,{x:e*.016,y:.062,z:.066,c:'#16100a'},8,6)),geo(new T.ConeGeometry(.02,.04,8),{y:.02,z:-.065,rx:-2.2,c:'#ffd23f'})]);
const CUSH=()=>[...H.seat,H.pad,H.soft.find(s=>s.name==='chair')];
const STORY=[
 {id:'duck',i:'🦆',n:'The Missing Squeak',clue:'Somebody sat down and something squeaked. The duck is inside one of the soft seats in the living room.',hints:['Sniff near the couch, the dog bed and the armchair. Your nose says cold, warm or hot.','When it is hot and it squeaks, you are standing right on it. Hold Dig.','One good long dig on the right cushion brings it up.'],
  set(z){z.at=CUSH()[Math.random()*5|0];if(z.at.k==='armchair'&&Math.random()<.6)z.at=H.seat[2];},goal:z=>z.hot?'It squeaked! Hold Dig right here':'Sniff the soft seats',
  sniff(z){const a=z.at.m.position,d=hyp(a.x-P.x,a.z-P.z);z.hot=0;if(d<.52){z.hot=1;toast('🔥 Hot! Something in there says “eep”.');later(500,()=>sfx.squeak());}else toast(d<1.3?'🌤️ Warm. Very ducky.':d<3?'🌥️ Cool. A hint of rubber.':'❄️ Cold. Just regular house.');return true;},
  ev(z,k,tg){if(k==='dig'){if(tg.s===z.at){const a=z.at.m.position;burst('fluff',a.x,z.at.h+.1,a.z,16);sfx.squeak();hCarry(geoDuck(),gloss());solved(z,'The duck has been located. Nobody will be told how it got there.');return 1;}else if(tg.s)toast(pick(Math.random,['Crumbs. Eleven of them.','A coin! Not a duck, though.','One sock of unknown origin. No duck.','Just cushion. Excellent cushion.']));}}},
 {id:'ball',i:'🎾',n:'Under the Couch',clue:'Your ball rolled under the couch. Paws are one paw too short, but the rug goes under there too.',hints:['The ball is sitting on the far edge of the rug.','You could pull that rug out, if nothing heavy were standing on it. Walk into the coffee table to shove it.','With the table off the rug, face the couch and hold Dig. Three good digs drag the rug toward you.'],
  set(z){z.n=0;H.rug.m.position.z=2.36;H.rug.flat();z.p=prop(sph(.036,{c:'#c8e03a'},16,12),HM.obj,-2.55,.05,3.05,{bl:.1});const b=H.kn.find(k=>k.k==='ball');b.off=1;b.m.visible=false;},heavy:()=>Math.abs(H.table.x+2.8)<1.5&&Math.abs(H.table.z-H.rug.m.position.z)<.92,goal:z=>z.out?'Grab the ball!':z.def.heavy()?'Something heavy is on the rug':'Dig the rug toward you',
  near(z,x,y){if(z.out&&hyp(z.p.m.position.x-x,z.p.m.position.z-y)<.45)return{i:'🎾',n:'Grab',f:()=>{z.p.m.visible=false;carry('ball');H.ballIn=1;const b=H.kn.find(k=>k.k==='ball');b.off=1;solved(z,'Rug, table, physics. You are basically an engineer.');}};if(!z.out&&hyp(z.p.m.position.x-x,3.0-y)<.5&&P.base<.1)return{i:'🐾',n:'Reach',f:()=>{P.do('bow',1.1);sfx.huff();toast('So close. One paw too short.');}};},
  ev(z,k,tg){if(k==='dig'&&tg.s===H.rug&&!z.out){if(z.def.heavy()){toast('The rug bunches up. The coffee table is holding it down.');sfx.thump();}else if(Math.cos(P.yaw)<.35)toast('The rug slides the wrong way. Face the couch and pull.');else{z.n++;z.slide=.30;sfx.drag();if(z.n>=3){z.out=1;toast('🎾 Here it comes!');}}}},
  tick(z,dt){if(z.slide>0){const d=Math.min(z.slide,dt*.9);z.slide-=d;H.rug.m.position.z-=d;z.p.m.position.z-=d;z.p.m.rotation.x-=d*20;if(hSupport(P.x,P.z,.2).h<.05)P.z-=d*.5;}if(z.out&&!(z.slide>0)&&z.p.m.position.z>1.9){z.p.m.position.z-=dt*.7;z.p.m.rotation.x-=dt*16;}}},
 {id:'nest',i:'🧸',n:'Best Nest',clue:'The dog bed is fine. It could be perfect. Bring four soft things, dig them into shape, then nap.',hints:['Soft things live in high places: on the bed, the shoe rack, along the top of the couch, and on the kitchen table.','The kitchen table is too high from the floor. Push the chair next to it, or climb it where it stands.','Carry each one to the dog bed. Then hold Dig on the bed, and tap Nap.'],
  set(z){z.c=0;z.h=null;z.L=[['bear',geoBear,5.55,.66,-3.9],['sock',()=>geoSock('#e57a5a'),-1.2,.43,-4.32],['mitten',()=>geoSock('#3f7f8c'),-3.38,.80,-.62],['beanie',()=>merge([geo(new T.SphereGeometry(.08,18,10,0,TAU,0,PI*.52),{sy:.9,c:'#d9a441'}),geo(new T.TorusGeometry(.078,.016,8,24),{rx:PI/2,c:'#f4efe2'}),sph(.022,{y:.075,c:'#f4efe2'})]),-3.35,.84,3.87]].map(([k,g,x,y,w])=>({k,g,p:prop(g(),HM.fab,x,y,w,{bl:.16}),x,z:w,y}));},
  goal:z=>z.c<4?z.h?'Take it to the dog bed':'Soft things: '+z.c+' of 4':z.fl?'Get on the bed and nap':'Dig the nest into shape',
  near(z,x,y){if(!z.h)for(const a of z.L)if(!a.got&&Math.min(hyp(a.x-x,a.z-y),hyp(a.x-P.x,a.z-P.z))<.50&&Math.abs(a.y-P.base)<.36)return{i:'👄',n:'Grab',f:()=>{a.got=1;a.p.m.visible=false;hCarry(a.g().translate(0,-.02,.03));z.h=a;puzDraw();}};if(z.h&&hyp(H.bed.x-P.x,H.bed.z-P.z)<.85)return{i:'🛏️',n:'Tuck in',f:()=>{const a=z.h,i=z.c++,an=i*PI/2+.6;z.h=null;drop();a.p.m.visible=true;a.p.bl=0;a.p.m.position.set(H.bed.x+Math.cos(an)*.27,.15,H.bed.z+Math.sin(an)*.27);a.p.m.rotation.y=an;P.do('bow',.5);sfx.flop();award('Nest +1',20);H.pad.press(a.p.m.position.x,a.p.m.position.z,.2,.03);if(z.c===4)toast('Now it needs a proper dig.');puzDraw();}};},
  sniff(z){const a=z.h?null:z.L.filter(a=>!a.got).sort((a,b)=>hyp(a.x-P.x,a.z-P.z)-hyp(b.x-P.x,b.z-P.z))[0];if(a){scentTo([a.x,a.y,a.z],'#46d8b4');return true;}},
  ev(z,k,tg){if(k==='dig'&&z.c===4&&tg.k==='dogbed'){z.fl=1;for(const a of z.L){a.p.m.rotation.y+=1;a.p.m.position.y=.13+Math.random()*.05;}toast('Fluffed to professional standards.');puzDraw();}if(k==='nap'&&z.fl&&hyp(H.bed.x-P.x,H.bed.z-P.z)<.5){solved(z,'Five stars. Would circle three times again.');return 1;}}},
 {id:'vac',i:'🤖',n:'Bring Gerald Home',clue:'Gerald the robot vacuum is lost in the kitchen and his battery is low. Herd him to the glowing dock in the living room.',hints:['Gerald runs directly away from a bark. Stand behind him, line up, and bark.','Take him through the wide archway into the living room first.','The dock is in the far corner by the sunroom door, near the big plant.'],
  set(z){const v=H.vac;Object.assign(v,{x:-6.2,z:-4.1,yaw:1,home:0,flee:0,turn:0});z.p=prop(merge([rb(.10,.12,.30,.02,{x:.05,y:.06,c:'#2b2f34'}),box(.34,.008,.32,{x:-.10,y:.006,c:'#3a4148'}),box(.012,.03,.16,{x:-.005,y:.08,c:'#7dffb0'})]),gloss(),H.dock.x+.12,0,H.dock.z);z.ring=prop(geo(new T.RingGeometry(.30,.37,40),{rx:-PI/2,c:'#7dffb0'}),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.8,depthWrite:false}),H.dock.x-.12,.022,H.dock.z);z.ring.m.castShadow=false;},
  goal:()=>'Bark him to the dock: '+hyp(H.vac.x-H.dock.x,H.vac.z-H.dock.z).toFixed(1)+' m',live:1,sniff(z){scentTo([H.vac.x,.1,H.vac.z],'#7dffb0');toast('Gerald smells like dust and determination.');return true;},
  tick(z,dt){const s=1+.12*Math.sin(H.t*4);z.ring.m.scale.set(s,1,s);z.ring.m.position.x=H.dock.x-.12;const d=hyp(H.vac.x-H.dock.x+.12,H.vac.z-H.dock.z);if(d<.58&&!H.vac.home){H.vac.home=1;H.vac.flee=0;solved(z,'Battery: 2%. Gratitude: 100%. Probably.');}else if((z.b=(z.b||3)-dt)<0){z.b=6;if(hyp(H.vac.x-P.x,H.vac.z-P.z)<5)sfx.vac(1);}}},
 {id:'jar',i:'🍪',n:'Counter Intelligence',clue:'The biscuit jar lives on the kitchen counter. The counter is high. The kitchen chair has legs, and so do you.',hints:['Nobody can hop from the floor to the counter. Something has to stand in between.','Get behind the chair and walk into it. It slides. Park it against the counter.','Hop on the chair, hop on the counter, walk to the jar and tap Boop.'],
  set(z){z.p=prop(merge([cyl(.085,.08,.17,24,{y:.085,c:'#e9dcc0'}),cyl(.087,.087,.05,24,{y:.085,c:'#d9592e'}),sph(.0,{y:0})]),gloss(),-5.0+Math.random()*.9,.90,-5.60,{bl:.24});z.lid=prop(merge([cyl(.09,.09,.022,24,{y:.18,c:'#b0452a'}),sph(.02,{y:.20,c:'#b0452a'})]),gloss(),z.p.m.position.x,.90,-5.60);z.b=[];},
  goal:z=>z.st===2?'Biscuits: '+(5-z.b.length)+' of 5':P.base>.85?'Find the jar. Boop it':P.base>.4&&H.on===H.chair?'Now hop to the counter':'Get up on the counter',
  near(z,x,y){if(!z.st&&P.base>.85&&hyp(z.p.m.position.x-x,z.p.m.position.z-y)<.42)return{i:'🐾',n:'Boop',f:()=>{z.st=1;z.v=.6;z.y=.9;P.do('wave',.5);sfx.tap();}};},sniff(z){const a=z.st===2&&z.b[0]?z.b[0].m.position:z.p.m.position;scentTo([a.x,a.y,a.z],'#ffb52e');return true;},
  tick(z,dt){if(z.st===1){const m=z.p.m,l=z.lid.m;m.position.z+=dt*(m.position.z<-5.2?.9:.5);if(m.position.z>-5.27){z.v-=9.4*dt;z.y+=z.v*dt;m.rotation.x+=dt*5;}m.position.y=Math.max(.0,z.y);l.position.copy(m.position);l.rotation.copy(m.rotation);if(z.y<=.05){z.st=2;m.position.y=.085;m.rotation.set(PI/2,0,.4);l.position.set(m.position.x+.35,-.16,m.position.z+.2);l.rotation.set(0,0,0);sfx.crash();buzz(40);humSay('“What was that.” (A long pause.) “WHAT WAS THAT.”');for(let i=0;i<5;i++){const a=i*1.26+.3;z.b.push(prop(merge([cyl(.012,.012,.05,8,{rz:PI/2,c:'#c98b4e'}),...[1,-1].flatMap(e=>[sph(.015,{x:e*.027,z:.010,c:'#c98b4e'},8,6),sph(.015,{x:e*.027,z:-.010,c:'#c98b4e'},8,6)])]),HM.obj,m.position.x+Math.cos(a)*.42,.02,m.position.z+.35+Math.sin(a)*.30,{bl:.09}));}puzDraw();}}
    if(z.st===2){const h=P.headPos(_t1);for(let i=z.b.length-1;i>=0;i--){const b=z.b[i].m;if(hyp(b.position.x-h.x,b.position.z-h.z)<.24&&P.base<.1){b.visible=false;z.b.splice(i,1);sfx.crunch();award('Biscuit',15);P.jaw=.4;puzDraw();if(!z.b.length)solved(z,'You were seen by no one. The chair tells a different story.');}}}}},
 {id:'wake',i:'⏰',n:'Five More Minutes',clue:'The human is asleep, which is ridiculous, because it is walkies time. Find a polite way to say so.',hints:['Barking will not do it. Screaming really will not do it.','Nothing says walkies like the leash. It hangs on the hooks by the front door.','With the leash in your mouth, get up on the bed next to the pillow and tap Cute.'],
  set(z){const u=H.hum;u.st='sleep';u.x=5.5;u.z=-4.6;H.plats.find(p=>p.k==='legs').off=1;z.tr=0;z.lump=prop(rb(.5,.16,1.25,.08,{c:'#5f7f95'}),HM.soft(null,H.throwM),5.52,.60,-4.05);z.lump.m.visible=false;const s=H.duvet;for(let i=0;i<s.n;i++){const x=s.bx[i]+.38,zz=s.bz[i];s.ry[i]=(s.ry00=s.ry00||s.ry.slice())[i]+.13*Math.exp(-(x*x)/.055)*smooth(.78,.5,zz)*smooth(-.9,-.6,zz);}s.awake=1;},end(){const s=H.duvet;if(s.ry00)s.ry.set(s.ry00);s.awake=1;},
  goal:z=>z.l?(P.base>.4&&H.on&&H.on.k==='bed'?'Now look Cute':'Show him the leash, up close'):'Wake him up. Nicely',
  near(z,x,y){if(!z.l&&hyp(1.3-x,-5.24-y)<.62&&P.base<.1)return{i:'🦮',n:'Leash',f:()=>{P.hop(2.6);sfx.hop();later(260,()=>{z.l=1;H.leashOn.visible=false;hCarry(leashGeo().scale(.6,.35,.6).rotateZ(PI/2).translate(.05,0,.02),M.cloth);sfx.jingle(.06);puzDraw();});}};},
  ev(z,k,tg){const nb=hyp(H.hum.x-P.x,H.hum.z-P.z)<1.9,up=P.base>.4&&H.on&&H.on.k==='bed';if(!nb)return;if(k==='bark'){if(!(H.say>0))humSay('“Mmf. Five more minutes.”');}else if(k==='scream'){humSay('He puts the other pillow over his head. He has done this before.');return 1;}else if(k==='dig'&&tg.k==='bed')humSay('“That is my leg.”');
    else if(k==='cute'){if(!up){toast('He cannot see the face from down here.');return 1;}if(!z.l){humSay('He opens one eye. “Cute. No.” He closes it.');return 1;}P.do('tilt',1.3);G2.tiltT=1.15;sfx.cute();H.hum.st='up';H.hum.x=4.55;H.hum.z=-4.3;z.def.end();later(900,()=>{solved(z,'“Okay. OKAY. Who could say no to that.” Shoes are being located.',1);later(3200,()=>{if(state==='play')doorSheet();});});return 1;}}}];
function puzSet(id,quiet){const h=hs_();if(H.puz&&H.puz.def.end)H.puz.def.end();resetThings();const def=STORY.find(s=>s.id===id);if(!def){H.puz=null;h.cur='';persist();puzDraw();return;}h.cur=id;persist();H.puz={def,id,t:0};def.set(H.puz);puzDraw();if(!quiet)card(def.i,def.n,def.clue);}
function solved(z,msg,walk){const h=hs_(),first=!h.done[z.id];h.done[z.id]=1;const d=z.def;H.puz=null;persist();P.mood=1;H.grin=2;burst('spark',P.x,P.base+.5,P.z,24);burst('heart',P.x,P.base+.5,P.z,14);sfx.chime(2);buzz([20,40,40]);award(d.n,first?200:60,{trick:false});ev('hpuz');card(d.i,'Solved: '+d.n,msg);puzDraw();
  if(!walk){const nx=STORY.find(s=>!h.done[s.id]);later(7000,()=>{if(H&&!H.puz&&!H.grid&&nx){puzSet(nx.id);}else if(H&&!nx&&first)card('🏆','House fully understood','All six house puzzles solved. Waxed Floor and Delivery Day are in the puzzle list.');});}}
const puzEv=(k,a)=>{const z=H.puz;if(z&&z.def.ev){const r=z.def.ev(z,k,a);puzDraw();return r;}};
const puzNear=(x,z)=>{const p=H.puz;return p&&p.def.near?p.def.near(p,x,z):null;};
const puzSniff=()=>{const z=H.puz;return!!(z&&z.def.sniff&&(z.def.sniff(z),puzDraw(),true));};
function puzTick(dt){const z=H.puz;if(z){if(z.def.tick)z.def.tick(z,dt);if((H.pd=(H.pd||0)-dt)<0){H.pd=.25;puzDraw();}}}
function puzDraw(){const e=$('#puz');if(!H||!e)return;if(H.grid){const g=H.grid;H.ps=0;e.innerHTML=`<i>${g.k==='wax'?'🧴':'📦'}</i><div><span>${g.k==='wax'?'Waxed Floor':'Delivery Day'} ${g.i+1}</span><b>${g.n} ${g.n===1?'move':'moves'} · best ${g.par}</b></div>`;return;}const z=H.puz,s=z?`<i>${z.def.i}</i><div><span>${z.def.n}</span><b>${z.def.goal(z)}</b></div>`:`<i>🧩</i><div><span>Puzzles</span><b>Pick one</b></div>`;if(s!==H.ps){H.ps=s;e.innerHTML=s;}}
function puzSheet(){if(state==='play'){state='pause';inp.m=0;inp.id=null;$('#stick').classList.remove('on');}sheetBack=()=>{if(state==='pause')resume();};const h=hs_(),z=H.puz,g=H.grid,hn=z?h.hint[z.id]||0:0;const lv=(k,L)=>`<div class="lv">${L.map((_,i)=>`<button data-l="${k}:${i}" class="${h[k][i]!=null?'got':''} ${g&&g.k===k&&g.i===i?'cur':''}">${i+1}${h[k][i]!=null?'<small>'+(h[k][i]<=+L[i].split(':')[1]?'★':'✓')+'</small>':''}</button>`).join('')}</div>`;
  sheet(`<h2>Puzzles</h2>${z?`<div class="pz"><b>${z.def.i} ${z.def.n}</b><p>${z.def.clue}</p>${z.def.hints.slice(0,hn).map((t,i)=>`<p class="h">Hint ${i+1}: ${t}</p>`).join('')}<div class="seg">${hn<3?'<button id="ph">Give me a hint</button>':''}<button id="pr">Start over</button></div></div>`:''}<h3>Around the house <em>${STORY.filter(s=>h.done[s.id]).length}/6</em></h3>${STORY.map(s=>`<button class="ps ${z&&z.id===s.id?'cur':''}" data-s="${s.id}"><i>${s.i}</i>${s.n}<em>${h.done[s.id]?'✓':''}</em></button>`).join('')}<button class="ps" data-s=""><i>🛋️</i>No puzzle, just vibes<em></em></button><h3>Waxed Floor <em>${Object.keys(h.wax).length}/12</em></h3><p class="sub">Somebody waxed the sunroom. Once she moves, she slides until something stops her. Eat the biscuits, stop on the dog bed.</p>${lv('wax',WAXED)}<h3>Delivery Day <em>${Object.keys(h.box).length}/12</em></h3><p class="sub">Push every box onto a taped square. You can push one at a time, and never pull.</p>${lv('box',BOXES)}<button class="go" id="ok">Back to the house</button>`,'page');
  on('#ok',()=>closeSheet());on('#ph',()=>{h.hint[z.id]=hn+1;persist();puzSheet();});on('#pr',()=>{closeSheet();puzSet(z.id,1);toast('Everything back where it was.');});on('[data-s]',e=>{closeSheet();if(H.grid)gridEnd();puzSet(e.dataset.s);});on('[data-l]',e=>{const[k,i]=e.dataset.l.split(':');closeSheet();gridStart(k,+i);});}

/* ---------- floor puzzles on a 6 x 8 grid in the sunroom ---------- */
const GS=.82,GC=6,GR=8,GD=[[0,-1],[1,0],[0,1],[-1,0]],gPos=i=>[4.5+(3.5-(i/GC|0))*GS,3.0+(i%GC-2.5)*GS];
function gridStart(k,i){const L=(k==='wax'?WAXED:BOXES)[i].split(':'),G_=[...L[0]];if(H.grid)gridEnd(1);else{if(H.puz&&H.puz.def.end)H.puz.def.end();resetThings();H.puz=null;}hs_().cur='';for(const p of H.sunPl)p.off=1;H.sunG.visible=false;H.mat.off=1;H.mat.m.visible=false;for(const k2 of H.kn)if(k2.x>1&&k2.z>0){Object.assign(k2,{x:k2.x0,z:k2.z0,y:k2.y0});k2.m.position.set(k2.x,k2.y,k2.z);}for(const w of H.wob)if(w.leaf&&w.x>1&&w.z>0)w.v=w.a=0;
  const g=H.grid={k,i,par:+L[1],n:0,g:G_,s:G_.indexOf('S'),b:[],mk:[],bis:[],hist:[],q:0,grp:new T.Group(),mv:null,won:0,wait:.3};W.group.add(g.grp);G_.forEach((c,j)=>{if(c==='S')G_[j]='.';if(c==='B'){g.b.push(j);G_[j]='.';}if(c==='x'){g.mk.push(j);G_[j]='.';}if(c==='b'){g.bis.push(j);G_[j]='.';}if(c==='G')g.goal=j;});g.mask=0;
  const st=[],lf=[],r=rng(i*31+(k==='wax'?7:99)),add=(ge,p,y=0)=>st.push(ge.applyMatrix4(MX(p[0],y,p[1],r()*6)));
  {const w=GR*GS,d=GC*GS,tx=canvasTex(1024,768,(c,W2,H2)=>{const u=W2/GR;for(let a=0;a<GR;a++)for(let b=0;b<GC;b++){const dk=(a+b)&1;c.fillStyle=k==='wax'?(dk?'rgba(214,232,238,.60)':'rgba(240,248,250,.60)'):(dk?'rgba(255,246,226,.34)':'rgba(120,80,40,.20)');c.fillRect(a*u,b*u,u,u);if(k==='wax'){c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.beginPath();c.moveTo(a*u+u*.2,b*u+u*.36);c.lineTo(a*u+u*.36,b*u+u*.2);c.stroke();}}c.strokeStyle=k==='wax'?'rgba(90,130,150,.9)':'rgba(110,64,24,.85)';c.lineWidth=8;c.strokeRect(4,4,W2-8,H2-8);
      const at=j=>[(GR-1-(j/GC|0))*u,(j%GC)*u];for(const j of g.mk){const[x,y]=at(j);c.fillStyle='rgba(255,196,40,.42)';c.fillRect(x+u*.08,y+u*.08,u*.84,u*.84);c.strokeStyle='#e8541e';c.lineWidth=10;c.setLineDash([22,12]);c.strokeRect(x+u*.11,y+u*.11,u*.78,u*.78);c.setLineDash([]);c.beginPath();c.moveTo(x+u*.3,y+u*.3);c.lineTo(x+u*.7,y+u*.7);c.moveTo(x+u*.7,y+u*.3);c.lineTo(x+u*.3,y+u*.7);c.stroke();}});
    const m=new T.Mesh(new T.PlaneGeometry(w,d).rotateX(-PI/2),mat({map:tx,transparent:true,depthWrite:false},{}));m.position.set(4.5,.012,3.0);m.receiveShadow=true;m.userData.own=1;g.grp.add(m);}
  G_.forEach((c,j)=>{const p=gPos(j);if(c==='#'){const v=r();if(v<.42){const[pt,l]=houseplant(.42+r()*.15,11,j+i*50,'#3a7a40','#9cc45e',pick(r,['#c96a3a','#5e8c8a','#e6d6b8']),.06);pt.scale(1.55,1.4,1.55);l.scale(1.25,1,1.25);add(pt,p);lf.push(l.applyMatrix4(MX(p[0],.1,p[1],r()*6)));}else if(v<.72)add(merge([cyl(.30,.30,.07,28,{y:.38,c:'#d9a050'}),...[0,1,2].map(q0=>cyl(.022,.022,.38,8,{x:Math.cos(q0*2.1)*.2,y:.19,z:Math.sin(q0*2.1)*.2,c:'#8a5a34'}))]),p);else add(merge([rb(.56,.34,.56,.11,{y:.17,c:pick(r,['#a5573a','#3f6b78','#7f8f5a'])}),sph(.03,{y:.345,c:'#f0e2c8'})]),p);}
    if(c==='r')add(merge([cyl(.33,.34,.02,36,{y:.02,c:'#d9744a'}),cyl(.25,.25,.022,36,{y:.021,c:'#f3e3c4'}),cyl(.16,.16,.024,36,{y:.022,c:'#d9744a'})]),p);
    if(c==='G')add(merge([geo(new T.TorusGeometry(.27,.075,12,32),{rx:PI/2,y:.07,c:'#a5573a'}),cyl(.26,.26,.05,28,{y:.03,c:'#f0e2c8'})]),p);});
  for(const[x,z,ry]of[[1,3,PI/2],[4.7,0,0]])for(let u=-.72;u<=.73;u+=.12)st.push(box(.022,.5,.022,{x:x+(ry?0:u),y:.27,z:z+(ry?u:0),c:'#f7f1e4'})),u<-.7&&[.04,.52].forEach(y=>st.push(box(ry?.03:1.5,.03,ry?1.5:.03,{x,y,z,c:'#f7f1e4'})));
  if(st.length){const m=new T.Mesh(merge(st),HM.obj);m.castShadow=m.receiveShadow=true;m.userData.own=1;g.grp.add(m);}if(lf.length){const m=new T.Mesh(merge(lf),HM.leaf);m.castShadow=m.receiveShadow=true;m.userData.own=1;g.grp.add(m);}
  const bxg=()=>merge([rb(.62,.50,.62,.015,{y:.25,c:'#c89a62'}),box(.63,.004,.10,{y:.501,c:'#e6cfa0'}),box(.632,.14,.10,{y:.43,c:'#e6cfa0'}),box(.17,.005,.12,{x:.16,y:.502,z:.18,c:'#fbf7ec'}),box(.10,.006,.014,{x:.16,y:.503,z:.16,c:'#2b2420'}),box(.07,.006,.014,{x:.145,y:.503,z:.20,c:'#2b2420'})]);
  g.bm=g.b.map(j=>{const m=new T.Mesh(bxg(),mat({vertexColors:true},{frag:'diffuseColor.rgb*=.86+.28*texture2D(uDet,vOP.xz*1.1+vOP.y).b;'}));m.castShadow=m.receiveShadow=true;m.userData.own=1;const p=gPos(j);m.position.set(p[0],0,p[1]);g.grp.add(m);return m;});
  g.im=g.bis.map(j=>{const m=new T.Mesh(merge([cyl(.030,.030,.15,10,{rz:PI/2,c:'#c98b4e'}),...[1,-1].flatMap(e=>[sph(.042,{x:e*.075,z:.030,c:'#c98b4e'},10,8),sph(.042,{x:e*.075,z:-.030,c:'#c98b4e'},10,8)])]),HM.obj);m.castShadow=true;m.userData.own=1;const p=gPos(j);m.position.set(p[0],.12,p[1]);g.grp.add(m);return m;});
  const p=gPos(g.s);Object.assign(P,{x:p[0],z:p[1],base:0,y:0,air:0,vy:0,speed:0,yaw:PI/2,act:'',actT:0});H.dig.on=0;H.nap=0;H.spinL=0;G2.zoomT=0;document.body.classList.add('grid');cam.yaw=null;puzDraw();gridSync();toast(k==='wax'?'🧴 Flick to slide. She stops when something stops her.':'📦 Walk into a box to push it.');}
function gridEnd(stay){const g=H.grid;if(!g)return;g.grp.traverse(o=>{if(o.isMesh)o.geometry.dispose();});W.group.remove(g.grp);H.grid=null;if(stay)return;for(const p of H.sunPl)p.off=0;H.sunG.visible=true;H.mat.off=0;H.mat.m.visible=true;document.body.classList.remove('grid');Object.assign(P,{x:3,z:3,yaw:-PI/2,act:'',speed:0,base:0,y:0});H.vx=H.vz=0;camYaw=P.yaw;cam.yaw=null;H.cd=null;cam.y=2;H.vac.x=-2;H.vac.z=.95;puzDraw();}
const gWall=(g,x,y)=>x<0||y<0||x>=GC||y>=GR||g.g[y*GC+x]==='#';
function gSlide(g,s,mask,d){let x=s%GC,y=s/GC|0;for(;;){const a=x+GD[d][0],b=y+GD[d][1];if(gWall(g,a,b))break;x=a;y=b;const k=b*GC+a,i=g.bis.indexOf(k);if(i>=0)mask|=1<<i;if(g.g[k]==='r'||g.g[k]==='G')break;}return[y*GC+x,mask];}
const gWon=g=>g.k==='wax'?g.g[g.s]==='G'&&g.mask===(1<<g.bis.length)-1:g.b.every(j=>g.mk.includes(j));
function gridMove(d){const g=H.grid;if(!g||g.mv||g.won)return false;const x=g.s%GC,y=g.s/GC|0;const save0={s:g.s,b:g.b.slice(),mask:g.mask,n:g.n};let to,pb=-1,T_;
  if(g.k==='wax'){const[a,m]=gSlide(g,g.s,g.mask,d);if(a===g.s){if(!(g.nope>0)){g.nope=.35;P.yaw=gYaw(d);P.do('bonk',.25);sfx.thump();}return false;}to=a;const n=Math.abs(a%GC-x)+Math.abs((a/GC|0)-y);T_=.16+n*GS/4.4;g.mask2=m;sfx.scrabble();}
  else{const a=x+GD[d][0],b=y+GD[d][1];P.yaw=gYaw(d);if(gWall(g,a,b))return false;to=b*GC+a;pb=g.b.indexOf(to);if(pb>=0){const e=a+GD[d][0],f=b+GD[d][1];if(gWall(g,e,f)||g.b.includes(f*GC+e)){if(!(g.nope>0)){g.nope=.5;sfx.thump();toast('That one will not budge.');}return false;}}T_=pb>=0?.36:.25;if(pb>=0)sfx.drag();}
  g.hist.push(save0);g.n++;g.mv={d,from:g.s,to,t:0,T:T_,pb};P.yaw=gYaw(d);puzDraw();return true;}
const gYaw=d=>Math.atan2(-GD[d][1],GD[d][0]);
function gridTick(dt){const g=H.grid;g.nope=(g.nope||0)-dt;g.wait-=dt;const I=hInput();if(!g.mv&&!g.won&&g.wait<0&&I.m>.45){const s=Math.abs(I.x)>Math.abs(I.y)?(I.x>0?1:3):(I.y>0?2:0);gridMove(vw<vh?s:[3,0,1,2][s]);}
  const v=g.mv;P.turn=0;P.lean=0;if(v){v.t+=dt;const k=clamp(v.t/v.T),e=g.k==='wax'?1-Math.pow(1-k,1.35):k,a=gPos(v.from),b=gPos(v.to);P.x=lerp(a[0],b[0],e);P.z=lerp(a[1],b[1],e);if(g.k==='wax'){P.speed=k<.25?4:0;if(k>=.25){P.act='brake';P.actT=.1;}if(Math.random()<dt*24)burst('dust',P.x,.02,P.z,1,{r:.8,gg:.9,b:1,a:.12});for(let i=0;i<g.bis.length;i++)if(!(g.mask>>i&1)&&g.mask2>>i&1){const q0=gPos(g.bis[i]);if(hyp(q0[0]-P.x,q0[1]-P.z)<.34){g.mask|=1<<i;sfx.crunch();burst('spark',q0[0],.2,q0[1],6);gridSync();}}}
    else{P.speed=GS/v.T*.9;if(v.pb>=0){const q0=gPos(v.to+(v.to-v.from));const m=g.bm[v.pb],p0=gPos(v.to);m.position.set(lerp(p0[0],q0[0],e),0,lerp(p0[1],q0[1],e));}}
    if(k>=1){g.s=v.to;if(v.pb>=0){g.b[v.pb]=v.to+(v.to-v.from);if(g.mk.includes(g.b[v.pb])){sfx.chime(0);burst('spark',g.bm[v.pb].position.x,.55,g.bm[v.pb].position.z,8);}}if(g.k==='wax')g.mask=g.mask2;g.mv=null;g.wait=g.k==='wax'?.07:0;if(g.k==='wax'){P.act='';sfx.land('x');}gridSync();if(gWon(g))gridWin();}}
  else{P.speed=0;const p=gPos(g.s);P.x=p[0];P.z=p[1];}
  for(let i=0;i<g.im.length;i++){g.im[i].rotation.y+=dt*1.5;g.im[i].position.y=.12+Math.sin(H.t*3+i)*.025;}P.base=0;P.look=null;P.pant=damp(P.pant,g.won?1:0,4,dt);P.happyEyes=!!g.won;P.update(dt);barkCD-=dt;}
function gridSync(){const g=H.grid;g.b.forEach((j,i)=>{const p=gPos(j);g.bm[i].position.set(p[0],0,p[1]);});g.im.forEach((m,i)=>m.visible=!(g.mask>>i&1));puzDraw();}
function gridUndo(){const g=H.grid;if(!g||g.mv||g.won||!g.hist.length)return;Object.assign(g,g.hist.pop());g.b=g.b.slice();P.act='';sfx.pop();gridSync();}
function gridReset(){const g=H.grid;if(!g||g.won)return;gridStart(g.k,g.i);}
function gridSolve(g,cap=420000){ // shortest way home from here, or null
  const seen=new Map(),back=k=>{const o=[];while(seen.get(k)){const[p,d]=seen.get(k);o.push(d);k=p;}return o.reverse();};if(g.k==='wax'){const full=(1<<g.bis.length)-1;let q0=[[g.s,g.mask]];seen.set(g.s*16+g.mask,null);while(q0.length){const nx=[];for(const[s,m]of q0){if(g.g[s]==='G'&&m===full)return back(s*16+m);for(let d=0;d<4;d++){const[a,b]=gSlide(g,s,m,d),k=a*16+b;if(!seen.has(k)){seen.set(k,[s*16+m,d]);nx.push([a,b]);}}}q0=nx;}return null;}
  const key=(p,b)=>b.reduce((a,v)=>a*49+v+1,p),goal=new Set(g.mk),b0=g.b.slice().sort((a,b)=>a-b);let q0=[[g.s,b0]];seen.set(key(g.s,b0),null);while(q0.length&&seen.size<cap){const nx=[];for(const[p,b]of q0){const kk=key(p,b);if(b.every(v=>goal.has(v)))return back(kk);const x=p%GC,y=p/GC|0;for(let d=0;d<4;d++){const a=x+GD[d][0],c=y+GD[d][1];if(gWall(g,a,c))continue;const t=c*GC+a;let nb=b;const i=b.indexOf(t);if(i>=0){const e=a+GD[d][0],f=c+GD[d][1];if(gWall(g,e,f))continue;const z=f*GC+e;if(b.includes(z)||!goal.has(z)&&(gWall(g,e-1,f)||gWall(g,e+1,f))&&(gWall(g,e,f-1)||gWall(g,e,f+1)))continue;nb=b.slice();nb[i]=z;nb.sort((m,n)=>m-n);}const k=key(t,nb);if(!seen.has(k)){seen.set(k,[kk,d]);nx.push([t,nb]);}}}q0=nx;}return null;}
function gridHint(){const g=H.grid;if(!g||g.mv||g.won)return;const s=gridSolve(g);if(!s){toast('🧩 No way out from here. Undo a few moves.');return;}if(!s.length)return;const d=s[0],sc=vw<vh?d:[1,2,3,0][d],p=gPos(g.s);toast('🧩 Try '+['up ⬆️','right ➡️','down ⬇️','left ⬅️'][sc]+' · '+s.length+(s.length===1?' move':' moves')+' to go');for(let i=1;i<6;i++)emit({x:p[0]-GD[d][1]*i*.14,y:.25,z:p[1]+GD[d][0]*i*.14,l:1+i*.12,s:.12,cell:2,r:2.4,gg:1.6,b:.5,a:.9});}
function gridWin(){const g=H.grid,h=hs_(),o=h[g.k][g.i];g.won=1;h[g.k][g.i]=o==null?g.n:Math.min(o,g.n);persist();const star=g.n<=g.par;P.act='';P.hop(2.3);P.mood=1;sfx.chime(2);buzz([20,40,30]);burst('heart',P.x,.5,P.z,14);burst('spark',P.x,.5,P.z,20);award(star?'Perfect!':'Solved!',star?120:80,{trick:false});ev('hpuz');const L=g.k==='wax'?WAXED:BOXES;
  later(1500,()=>{if(!H||H.grid!==g||state!=='play')return;state='pause';sheetBack=()=>{resume();gridEnd();};sheet(`<h2>${star?'★ Perfect':'Solved'}</h2><p class="ctr">${g.n} moves. ${star?'Nobody could do it in fewer.':'It can be done in '+g.par+'.'}</p>${g.i<L.length-1?'<button class="go" id="n">Next one</button>':'<p class="ctr"><b>That was the last one. Good dog.</b></p>'}<button id="a">Again</button><button id="l">Puzzle list</button><button id="e">Leave the sunroom</button>`,'pause');on('#n',()=>{resume();gridStart(g.k,g.i+1);});on('#a',()=>{resume();gridStart(g.k,g.i);});on('#l',()=>{resume();gridEnd();puzSheet();});on('#e',()=>closeSheet());});}
function gridCam(dt,snap){const port=vw<vh,F=40,tn=Math.tan(F*PI/360),as=vw/vh,lg=GR*GS+.5,sh=GC*GS+.5;const D=port?Math.max(sh/(2*tn*as),lg/(2*tn*.72)):Math.max(sh/(2*tn*.80),lg/(2*tn*as*.74)),tl=.16,ux=port?1:0,uz=port?0:-1,off=port?-D*tn*.10:0,ox=port?0:D*tn*as*.0;const cx=4.5+ux*off+ox,cz=3+uz*off;camera.up.set(ux,0,uz);camera.position.set(cx-ux*D*tl,D*Math.cos(tl),cz-uz*D*tl);camera.lookAt(cx,0,cz);camera.up.set(0,1,0);if(camera.fov!==F){camera.fov=F;camera.updateProjectionMatrix();}cam.yaw=null;cam.tx=P.x;cam.tz=P.z;cam.y=3;}

/* ---------- coming in, settling down ---------- */
Object.assign(TASKS,{hdigs:['Dig on 4 different things',4],hroll:['Roll around and growl 2 times',2],hlap:['Zoom through all five rooms',1],hnap:['Circle, flop and nap',1],hpuz:['Solve a puzzle',1],hlaunch:['Launch off the couch mid-zoom',1],htilt:['Tilt your head at the human',1]});
function homePose(){Object.assign(P,{x:-4.9,z:1.05,yaw:-PI*.16,base:0,y:0,air:0,vy:0,speed:0,act:'sit',actT:1e9});P.w.sit=1;P.gyS=0;cam.yaw=null;camYaw=P.yaw;if(H){H.dig.on=0;H.nap=0;H.spinL=0;H.auto=null;H.vx=H.vz=0;}if(save.tod==='flow')todCur=1.97;}
async function homeReady(step,L){if(!P)makePlayer();prints.im.count=0;N.squirrels.forEach(s=>s.m.visible=false);clearExtras();resetWalk();if(trails)trails.reset();trailM.visible=false;wisps.count=0;precip.visible=false;snowP.visible=false;tufts.visible=false;if(glowF)glowF.visible=false;M.pool.visible=false;shadowBox(10.5);for(const l of lampL)l.intensity=0;spots=[];quest=null;near=null;tasks=dailyTasks();homePose();const h=hs_();if(h.cur&&STORY.some(s=>s.id===h.cur))puzSet(h.cur,1);else puzSet('',1);setTod(true);setWeather();cameraTick(.016,true);homeCut(0,true);await step(1,'Ready');L.hidden=true;last=performance.now();}
function homeStart(){state='play';document.body.className='play home';$('#title').hidden=true;$('#hud').hidden=false;joyV=Math.max(12,Math.min(60,joyV));joy(0);P.act='';P.w.sit=.6;idle=0;P.hop(2.0);sfx.jingle(.05);camYaw=P.yaw;cam.yaw=null;H.cd=null;cam.y=2;actK='';drawTasks();drawJoy();puzDraw();H.pz=null;
  if(!save.homeSeen){save.homeSeen=1;persist();later(500,()=>card('🏠','Home','Hold Dig on the couch, the rug, the bed, anything. Roll makes her growl on her back. Zoom is free indoors.'));later(5600,()=>card('💨','Zoomies','Let go of the stick and she runs the circuit by herself. Run at the couch and she launches off it.'));if(H.puz){const d=H.puz.def;later(11000,()=>{if(H&&H.puz)card(d.i,d.n,d.clue+' Tap the puzzle tag for hints.');});}}
  else if(H.puz)later(700,()=>{if(H&&H.puz)card(H.puz.def.i,H.puz.def.n,H.puz.def.clue);});else toast('🏠 Home sweet home');}

/* ---------- setup ---------- */
function makePlayer(){const old=P;const n=new Dog({size:1.12,me:1,eyeC:{black:'#6a3514',sesame:'#4a240e'}[save.coat],shape:{leg:.262,head:1.2,girth:1.1,len:.98,neck:1,snout:.92,legT:1.12,fluff:1.06,shiba:1},paint:shibaPaint(save.coat),dens:q===Q.high?285:230},{h:q===Q.high?.0088:.0115,fh:q===Q.high?.0152:.0170,fur:q.fur});if(old){Object.assign(n,{x:old.x,z:old.z,yaw:old.yaw,act:old.act,actT:old.actT,mood:old.mood,base:old.base,gyS:old.gyS});scene.remove(old.root);old.geo.dispose();}P=n;scene.add(P.root);P.stepCb=stepFx;P.landCb=()=>{if(state==='play')onLand();};dressUp();return P;}
function resetDog(){if(W.home)return homePose();const s=W.map.start;P.x=s[0];P.z=s[1];const g=PLACES[place].goal;const facing=place==='a'?0:place==='b'?s[2]:g?Math.atan2(g[0]-s[0],g[1]-s[1]):s[2];P.yaw=facing;P.speed=0;P.y=0;P.air=0;const p={x:P.x,z:P.z};collide(p,.4);P.x=p.x;P.z=p.z;
  // stand on the sidewalk, not in a yard
  if(!W.map.park){let b=null,bd=1e9;for(let a=0;a<48;a++)for(let r=0;r<10;r+=.5){const x=s[0]+Math.cos(a/48*TAU)*r,z=s[1]+Math.sin(a/48*TAU)*r;if(Math.abs(dRoad(x,z)-1.9)<.3&&!blocked(x,z,.5)&&r<bd){bd=r;b=[x,z];}}if(b){P.x=b[0];P.z=b[1];}W.map.start=[P.x,P.z,place==='b'?s[2]:facing];}
  P.act='sit';P.actT=1e9;P.w.sit=1;idle=9;P.root.position.set(P.x,0,P.z);}
function sunlit(x,z){const az=-58*PI/180,tn=Math.tan(11.5*PI/180),sx=Math.sin(az),sz=Math.cos(az);for(let d=1;d<34;d+=.7){const a=x+sx*d,b=z+sz*d,h=d*tn+.3;if(h<5&&hitWall(a,b,.5))return false;}for(const t of W.trees){const dx=t.x-x,dz=t.z-z,al=dx*sx+dz*sz;if(al<-3||al>26)continue;if(Math.abs(dx*sz-dz*sx)<(al<6?2.7:1.6)&&(al<4||al*tn+.9>(t.ch||2)-.6))return false;}return true;}
function titlePose(){if(W.home)return homePose();const s=W.map.start;let b=null,bs=1e9;for(let r=0;r<70;r+=1.5)for(let a=0;a<36;a++){const x=s[0]+Math.cos(a/36*TAU)*r,z=s[1]+Math.sin(a/36*TAU)*r;if(r>bs)break;const su=surface(x,z);if(su==='road'||(!W.map.park&&su!=='path')||blocked(x,z,.7)||(!W.map.park&&(dRoad(x,z)<1.4||dRoad(x,z)>2.5)))continue;if(!sunlit(x,z)||!sunlit(x+.5,z+.4))continue;const y0=-58*PI/180+.62;let ok=true;for(const o of[.2,.55,.9])for(const D of[1.3,2,2.7]){const cx=x+Math.sin(y0+o)*D,cz=z+Math.cos(y0+o)*D;if(blocked(cx,cz,.45)||W.trees.some(t=>hyp(t.x-cx,t.z-cz)<1)||W.spots.some(q=>q.kind==='bush'&&hyp(q.x-cx,q.z-cz)<1.1))ok=false;}if(!ok)continue;b=[x,z];bs=r;}
  if(b){P.x=b[0];P.z=b[1];}P.yaw=-58*PI/180+.62;P.act='sit';P.actT=1e9;P.w.sit=1;cam.yaw=null;refreshFields(P.x,P.z,true);if(save.tod==='flow')todCur=1.97;}
async function loadPlace(){state='loading';if(H)homeLeave();const L=$('#load');L.hidden=false;$('#title').hidden=true;$('#fact').textContent=FACTS[Math.random()*FACTS.length|0];cards=[];$('#toasts').innerHTML='';$('#card').classList.remove('on');timers.length=0;const step=async(f,t)=>{$('#bar').style.transform=`scaleX(${f})`;$('#lt').textContent=t;await new Promise(r=>{let d=0;const go=()=>{if(!d){d=1;r();}};requestAnimationFrame(()=>setTimeout(go,0));setTimeout(go,60);});};
  await step(.04,'Finding the leash');const bin=g=>{if(!g)return;scene.remove(g);g.traverse(o=>{if(o.isSkinnedMesh&&o.skeleton)o.skeleton.dispose();if(o.isMesh&&o.geometry!==G.blob)o.geometry.dispose();});};for(const k of['dogs','cats','night','people']){for(const d of N[k])bin(d.root||d.g);N[k]=[];}for(const k of['walkers','kids'])for(const h of N[k]||[])bin(h.g);N.birds=[];N.flies=[];for(const s of N.squirrels){s.st='hide';s.t=2;s.m.visible=false;}
  await buildWorld(place,step);if(W.home){U.uSnow.value=0;await homeReady(step,L);return;}M.pool.visible=true;U.uSnow.value=W.map.snow?1:0;prints.im.count=0;prints.i=0;setWeather();wxTick(1,true);buildNav();navFences();if(!P)makePlayer();resetDog();if(place==='b'){let b=null,bd=0;for(const rd of W.map.roads)if(rd.sw)for(const p of rd.p)if(Math.abs(p[0])<105&&Math.abs(p[1])<105){const d=hyp(p[0]-P.x,p[1]-P.z);if(d>bd&&d<130&&path(P.x,P.z,p[0],p[1])){bd=d;b=p;}}PLACES.b.goal=b;const tr=path(P.x,P.z,b[0],b[1]),k=tr.p[Math.min(5,tr.p.length-1)];P.yaw=Math.atan2(k[0]-P.x,k[1]-P.z);W.map.start[2]=P.yaw;}
  await step(.8,'Waking up the neighbors');const r=rng(hashStr(dayKey()+place+'dogs')),ids=HOODDOGS[place==='snow'?'park':place],hs=W.map.half-15;let i=0;
  for(const id of ids){const sp=specOf(FRIENDS[id].b,null,id);const d=new Dog(sp,{h:.0185,fur:q===Q.high?7:0});if(FRIENDS[id].b==='poodle'&&d.fur)d.fur.material=furMat(0,95);d.dress(['#3a6fa8','#4a8a4a','#c04a3a','#d0a030','#7a4a9a','#2a8a8a'][i%6],null);d.id=id;let p=null;for(let k=0;k<400&&!p;k++){const dist=i===0?lerp(16,30,r()):lerp(28,i<4?100:170,r()),a=r()*TAU;const x=P.x+Math.cos(a)*dist,z=P.z+Math.sin(a)*dist;if(Math.abs(x)>hs||Math.abs(z)>hs||blocked(x,z,.6)||W.spots.some(o=>o.kind==='bush'&&hyp(o.x-x,o.z-z)<1.7)||N.dogs.some(o=>hyp(o.x-x,o.z-z)<22))continue;const s=dRoad(x,z);if(W.map.park?(s>3&&dPath(x,z)<4&&!(W.pond&&((x-W.pond.x)/W.pond.rx)**2+((z-W.pond.z)/W.pond.ry)**2<1.15)):(s>1.3&&s<6))p=[x,z];}p=p||[P.x+4+i,P.z+4];d.x=d.hx=p[0];d.z=d.hz=p[1];d.yaw=r()*6;d.mood=.4;scene.add(d.root);d.root.visible=false;N.dogs.push(d);i++;await step(.8+i*.02,'Waking up the neighbors');}
  if(!W.map.park){for(const b of['cat','cat2']){const c=new Dog(specOf(b),{h:.019,fur:0});c.x=1e4;c.st='gone';c.re=1;c.root.visible=false;scene.add(c.root);N.cats.push(c);}}
  for(const b of['raccoon','possum']){const c=new Dog(specOf(b),{h:.02,fur:0});c.x=1e4;c.st='gone';c.re=1;c.root.visible=false;scene.add(c.root);N.night.push(c);}
  await step(.96,'Tying shoelaces');const ps=W.porches.filter(p=>Math.abs(p[0])<hs&&Math.abs(p[1])<hs).map(p=>[r(),p]).sort((a,b)=>a[0]-b[0]).slice(0,9);const add=(x,z,y,up)=>{const g=makeHuman(N.people.length+1);scene.add(g);N.people.push({g,x,z,y:up||0,yaw:y});};for(const[,p]of ps){const rr=W.houses.find(h=>hyp(h.door[0]-p[0],h.door[1]-p[1])<1.5);add(p[0],p[1],rr?rr.ry:0,.16);}if(W.map.park)for(const b of W.benches.slice(0,5))add(b.x+1.2,b.z+.6,r()*6);for(const h of N.people)addCol({x:h.x,z:h.z,r:.22});
  setupExtras();setupSpots();tasks=dailyTasks();setTod(true);refreshFields(P.x,P.z,true);cameraTick(.016,true);await step(1,'Ready');L.hidden=true;last=performance.now();}
function startWalk(){if(W.home)return homeStart();resetDog();state='play';document.body.className='play';$('#title').hidden=true;$('#hud').hidden=false;goalHit=!!save.done[pk('goal')];left=false;joyV=Math.max(12,Math.min(60,joyV));joy(0);P.act='';P.w.sit=.6;idle=0;P.hop(2.2);sfx.jingle(.05);camYaw=P.yaw;cam.yaw=null;leash.init=0;cam.y=1.4;drawTasks();drawGoal();drawJoy();
  if(!save.seenHelp){save.seenHelp=1;persist();setTimeout(()=>card('🐾','Hello!','Slide your thumb anywhere low on the screen to walk. Push further to trot, hold it there to run.'),600);setTimeout(()=>card('✨','Tricks!','Hop, then hop again in the air to dive. Roll, Cute and Scream build combos. In snow, chain your hops.'),1800);setTimeout(()=>card('👃','Follow your nose','Curls of scent mark good sniffs: amber is a pee-mail, violet starts a trail, green means dig.'),1200);}else toast(PLACES[place].icon+' '+PLACES[place].name);}

/* ---------- main loop ---------- */
let saveT=10,bad=0,last=0,ft=[],slow=0,goalT=0,fps=60;
function tick(dt){
  U.uTime.value+=dt;if(state==='pause'){return;}
  todTick(dt);wxTick(dt);
  if(W.home){homeLight();if(state==='play'){timersTick(dt);homePlayer(dt);if(!H)return;if(H.grid){H.t+=dt;for(const k in G2.cool)G2.cool[k]-=dt;G2.comboT-=dt;if(G2.comboT<=0&&G2.combo){G2.combo=0;drawScore();}vacTick(dt);homeCut(dt);}else{homeTick(dt);homeNear();}if((saveT-=dt)<0){saveT=10;persist();}}else{H.t+=dt;P.turn=0;P.speed=0;P.pant=.9;P.tilt=Math.sin(U.uTime.value*.6)>.4?.3:0;P.mood=.7;P.look=null;P.update(dt);humTick(dt);homeCut(dt);homeBlobs();}cameraTick(dt);return;}
  if(state==='play'){timersTick(dt);playerTick(dt);featuresTick(dt);findNear();drawWisps();if((goalT-=dt)<0){goalT=.12;goalTick();}if((saveT-=dt)<0){saveT=10;persist();}}
  else{P.turn=0;P.speed=0;P.pant=.9;P.tilt=Math.sin(U.uTime.value*.6)>.4?.3:0;P.mood=.7;P.look=null;P.update(dt);wisps.count=0;}
  crittersTick(dt);dogsTick(dt);peopleTick(dt);
  cameraTick(dt);leashTick(dt);
}
function draw(){{const d=camera.position.distanceTo(P.root.position);P.shells(state!=='play'||d<2.35?q.fur:d>2.6?Math.round(q.fur*.66):P.nSh||q.fur);}
  const sn=!!(W.map&&W.map.snow),st=snowP.userData.st;if(!W.home)trails.update(P.x,P.z,state==='pause'?0:lastDt,sn);snowP.visible=sn;tufts.visible=!sn&&!W.home;if(sn){const cx=Math.round((P.x+(camera.position.x-P.x)*.35)/st)*st,cz=Math.round((P.z+(camera.position.z-P.z)*.35)/st)*st;snowP.position.set(cx,0,cz);U.uSnC.value.set(cx,0,cz);}
  camera.updateMatrixWorld();const ox=camera.position.x*.35+P.x*.65,oz=camera.position.z*.35+P.z*.65;const s=sun.userData.s*.45;_fw.set(0,0,0);camera.getWorldDirection(_fw);if(W.home)updateSun(0,0);else updateSun(ox+_fw.x*s,oz+_fw.z*s);U.uDog.value.set(P.x,0,P.z);U.uCen.value.set(camera.position.x+_fw.x*(U.uRange.value*.36),0,camera.position.z+_fw.z*(U.uRange.value*.36));U.uCen2.value.set(camera.position.x+_fw.x*4.2,0,camera.position.z+_fw.z*4.2);refreshFields(P.x,P.z);fxTick(state==='pause'?0:lastDt);renderFrame();}
let lastDt=.016;
function frame(now){requestAnimationFrame(frame);if(state==='boot'||state==='loading'||!P)return;const raw=now-last;last=now;const dt=lastDt=clamp(raw/1000,.001,.05);tick(dt);draw();audioTick(dt);
  // adaptive resolution: hold the frame rate, give up pixels first
  if(raw<250){ft.push(raw);if(ft.length>=75){ft.sort((a,b)=>a-b);const med=ft[37];fps=1000/med;ft=[];if(med>18.6&&resScale>.56){resScale=Math.max(.55,resScale-(med>26?.14:.07));tufts.geometry.instanceCount=q.grass*(.35+.65*resScale)|0;resize();slow=0;bad=0;}else if(med>21&&resScale<=.56&&q===Q.high&&++bad===4){save.quality='balanced';persist();toast('Balanced graphics will load next time, for a smoother walk');}else if(med<17.2&&resScale<1&&++slow>14){slow=0;resScale=Math.min(1,resScale+.05);resize();}}}}
async function boot(){
  try{if(save.place&&PLACES[save.place])place=save.place;if(!save.homeSeen)place='home';if(!MAPS[place==='snow'?'park':place])place='park';initRenderer();makeTextures();makeGeos();makeMats();buildSky();buildFX();buildTufts();buildCritters();leash=new Leash();leash.m.visible=false;WX.over=0;bindInput();await loadPlace();showTitle();if(!/[?&]test/.test(location.search))requestAnimationFrame(frame);window.SB={cy(){return camYaw;},get H(){return H;},homeTick,homePlayer,homeNear,homeAct,homeHop,digStart,digStop,puzSet,puzSheet,gridStart,gridMove,gridEnd,gridSolve,gridUndo,gridHint,goTo,doBark,homeCut,homeTitle,hs_,STORY,WAXED,BOXES,homePose,doorSheet,get trails(){return trails;},get snowP(){return snowP;},press,G,M,T,save,get G2(){return G2;},doRoll,doCute,doScream,doZoom,award,results,setupExtras,onIce,puddleAt,ev,get tasks(){return tasks;},get P(){return P;},W,N,U,WX,tick,draw,frame,sceneInfo,startWalk,loadPlace,showTitle,set place(v){place=v;},get place(){return place;},set tod(v){todCur=v;save.tod='x';todTarget=v;},set state(v){state=v;},get state(){return state;},set camYaw(v){camYaw=v;cam.yaw=v;},setWeather,wxTick,doAct,doHop,startQuest,questArrive,get quest(){return quest;},get spots(){return spots;},cameraTick,path,camera,R,inp,scene,get fps(){return fps;},emit,burst,nav,get near(){return near;},set q(v){quest=v;},showDress,showJournal,showSettings,pause,resize,setRes(v){resScale=v;resize();}};window.READY=1;}
  catch(e){console.error(e);window.ERR=e.stack;$('#load').hidden=false;$('#lt').textContent='This device could not start the 3D view: '+e.message;}
}
boot();
})();
