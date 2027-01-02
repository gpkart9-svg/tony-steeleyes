// Rendering core: renderer, photographic post chain, procedural textures, materials, mesh helpers.
'use strict';

const V3=(x,y,z)=>new THREE.Vector3(x,y,z), COL=c=>new THREE.Color(c);
const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, sst=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x);};
const damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
let _seed=7; const rnd=(a=1,b)=>{_seed=(_seed*16807)%2147483647;const r=(_seed-1)/2147483646;return b===undefined?r*a:a+r*(b-a);};

const R={};
R.quality='high';
R.Q={ultra:{dpr:2,ms:4,sh:2048,fur:22,ao:1,dof:1},high:{dpr:1.6,ms:4,sh:1024,fur:16,ao:1,dof:1},balanced:{dpr:1.15,ms:2,sh:1024,fur:10,ao:0,dof:1}};

R.init=function(canvas,q){
  R.quality=R.Q[q]?q:'high'; R.q=R.Q[R.quality];
  const r=R.r=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false,depth:false});
  r.shadowMap.enabled=true; r.shadowMap.type=THREE.PCFSoftShadowMap;
  r.toneMapping=THREE.NoToneMapping; r.outputColorSpace=THREE.LinearSRGBColorSpace; r.info.autoReset=false;
  R.scene=new THREE.Scene(); R.scene.background=COL('#1a100b');
  R.cam=new THREE.PerspectiveCamera(56,.46,.05,30);
  R.env(); R.post(); R.size();
};

// A small softbox studio, so chrome has something worth reflecting.
R.env=function(){
  const s=new THREE.Scene(), g=new THREE.BoxGeometry(1,1,1);
  const b=(x,y,z,sx,sy,sz,c,i)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:COL(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);m.scale.set(sx,sy,sz);s.add(m);};
  b(0,0,0,12,7,12,'#8a6a50',.8); b(0,-3.4,0,12,.1,12,'#8a5a34',.6); b(0,3.4,0,12,.1,12,'#2a1c15',.6);
  b(-2.4,3.2,1.2,1.1,.1,4.5,'#fff2dc',16); b(2.6,3.2,1.6,1.1,.1,4.5,'#ffe7c4',13);
  b(5.8,.9,2.5,.1,2.2,1.6,'#dcebff',3.4); b(-5.8,.4,1,.1,2.4,1.2,'#ffc98a',5);
  b(0,1.4,5.8,3.5,1.2,.1,'#ffe0bd',1.1); b(-2.3,-.2,5.7,.7,4.4,.1,'#fff0da',5); b(2.5,-.2,5.7,.9,4.4,.1,'#ffe6c6',4); b(.2,-1.6,5.6,2.2,2.4,.1,'#20120b',1);b(5.8,-.2,-2,.1,4,.8,'#ffe6c6',4);b(-5.8,-.2,-2,.1,4,.8,'#ffe6c6',4);
  const p=new THREE.PMREMGenerator(R.r); R.scene.environment=p.fromScene(s,.02,.1,40).texture; R.scene.environmentIntensity=.62; p.dispose();
};

// ---- Post: MSAA HDR scene -> AO -> blur chain -> focus, bloom, film curve
R.post=function(){
  const tri=new THREE.BufferGeometry(); tri.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));
  tri.setAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,2,0,0,2]),2));
  const cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1), sc=new THREE.Scene(), mesh=new THREE.Mesh(tri); mesh.frustumCulled=false; sc.add(mesh);
  const vs='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const mk=(fs,u)=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:'varying vec2 v;\n'+fs,uniforms:u,depthTest:false,depthWrite:false});
  const U=x=>({value:x});
  const DEPTH='uniform sampler2D tD;uniform float N,F;float lz(vec2 p){float d=texture2D(tD,p).r;return N*F/(F-d*(F-N));}';
  R.pm={
    down:mk('uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,v).rgb*.25;c+=texture2D(t,v+px*vec2(1.3,1.3)).rgb*.1875;c+=texture2D(t,v+px*vec2(-1.3,1.3)).rgb*.1875;c+=texture2D(t,v+px*vec2(1.3,-1.3)).rgb*.1875;c+=texture2D(t,v+px*vec2(-1.3,-1.3)).rgb*.1875;c=min(c,vec3(24.));if(th>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.2,l);}gl_FragColor=vec4(c,1.);}',{t:U(null),px:U(new THREE.Vector2()),th:U(0)}),
    blur:mk('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+px*1.385).rgb+texture2D(t,v-px*1.385).rgb)*.316;c+=(texture2D(t,v+px*3.231).rgb+texture2D(t,v-px*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:U(null),px:U(new THREE.Vector2())}),
    // Depth of field: a 22-tap disc on a half-res copy, weighted so sharp things don't bleed.
    dof:mk(DEPTH+`uniform sampler2D t;uniform vec2 px;uniform float foc,rng,amt;
      float coc(float z){return clamp((z-foc)/(z)*amt*(z>foc?1.:.62)-sign(z-foc)*rng,-1.,1.)*step(rng,abs((z-foc)/z*amt));}
      void main(){float z=lz(v),c0=coc(z);vec3 s=texture2D(t,v).rgb;float w=1.;float mx=abs(c0);
      for(int i=0;i<22;i++){float f=float(i)+.5,r=sqrt(f/22.),a=f*2.39996;vec2 o=vec2(cos(a),sin(a))*r;vec2 p=v+o*px*9.;float zc=lz(p),c=coc(zc);
      float k=zc>z?min(abs(c),abs(c0)+.02):abs(c);float g=smoothstep(r-.25,r+.05,k);s+=texture2D(t,p).rgb*g;w+=g;mx=max(mx,zc<z?g*abs(c):0.);}
      gl_FragColor=vec4(s/w,max(abs(c0),mx*.85));}`,{t:U(null),tD:U(null),px:U(new THREE.Vector2()),N:U(.05),F:U(30),foc:U(1.4),rng:U(.1),amt:U(1)}),
    ao:mk(DEPTH+`uniform vec2 px;uniform vec2 tn;uniform float fr;vec3 pos(vec2 p){float z=lz(p);return vec3((p*2.-1.)*tn*z,-z);}
      void main(){vec3 P=pos(v);vec3 n=normalize(cross(dFdx(P),dFdy(P)));float a=0.,rad=.085/-P.z;float j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283;
      for(int i=0;i<12;i++){float f=(float(i)+.6)/12.,an=j+float(i)*2.4;vec2 o=vec2(cos(an),sin(an))*f*rad/tn*.5;vec3 d=pos(v+o)-P;float l=length(d);a+=max(0.,dot(d/l,n)-.12)*smoothstep(.13,.02,l);}
      gl_FragColor=vec4(vec3(clamp(1.-a/12.*2.1,0.,1.)),1.);}`,{tD:U(null),px:U(new THREE.Vector2()),tn:U(new THREE.Vector2()),N:U(.05),F:U(30),fr:U(0)}),
    fin:mk(`uniform sampler2D t,b1,b2,d,ao;uniform float useD,useA,tm,fade,exp;
      vec3 aces(vec3 x){mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);return clamp(b*x,0.,1.);}
      float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23))+tm)*43758.5);}
      void main(){vec3 c=texture2D(t,v).rgb;if(useD>.5){vec4 q=texture2D(d,v);c=mix(c,q.rgb,smoothstep(.06,.34,q.a));}
      if(useA>.5){float a=texture2D(ao,v).r;c*=mix(vec3(.42,.3,.26),vec3(1.),a);}
      c+=texture2D(b1,v).rgb*.34+texture2D(b2,v).rgb*.42;c*=exp;vec2 q=v-.5;c*=1.-dot(q,q)*.62;c=aces(c*1.5);
      c=mix(c,c*c*(3.-2.*c),.18);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy)-.5)*.014;gl_FragColor=vec4(c*fade,1.);}`,
      {t:U(null),b1:U(null),b2:U(null),d:U(null),ao:U(null),useD:U(1),useA:U(1),tm:U(0),fade:U(1),exp:U(1)}),
  };
  R.pass=(m,to)=>{mesh.material=m;R.r.setRenderTarget(to);R.r.render(sc,cam);};
};
R.scale=1;
R.size=function(){
  const c=R.r.domElement,w=c.clientWidth||innerWidth,h=c.clientHeight||innerHeight,d=Math.min(devicePixelRatio||1,R.q.dpr)*R.scale;
  R.w=w;R.h=h; R.r.setPixelRatio(d); R.r.setSize(w,h,false); R.cam.aspect=w/h; R.cam.updateProjectionMatrix();
  const W=Math.round(w*d),H=Math.round(h*d); for(const k in R.rt||{})R.rt[k].dispose();
  const o=(w,h,x)=>new THREE.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),Object.assign({type:THREE.HalfFloatType,depthBuffer:false},x));
  R.rt={s:o(W,H,{depthBuffer:true,samples:R.q.ms}),h:o(W/2,H/2),d:o(W/2,H/2),a:o(W/2,H/2,{type:THREE.UnsignedByteType}),a2:o(W/2,H/2,{type:THREE.UnsignedByteType}),q:o(W/4,H/4),q2:o(W/4,H/4),e:o(W/10,H/10),e2:o(W/10,H/10)};
  R.rt.s.depthTexture=new THREE.DepthTexture(W,H,THREE.UnsignedIntType); R.px=[W,H];
  // A wide screen gets a wider lens so the counter still fills it.
  R.land=w/h>1; R.shift=9;
};
R.focus=1.4; R.dofAmt=1; R.fade=1; R.exp=1;
R.render=function(t){
  const r=R.r,p=R.pm,T_=R.rt,[W,H]=R.px,c=R.cam; r.info.reset();
  r.setRenderTarget(T_.s); r.clear(); r.render(R.scene,c);
  const set=(m,t,x,y)=>{m.uniforms.t.value=t.texture;m.uniforms.px.value.set(x,y);return m;};
  p.down.uniforms.th.value=0; R.pass(set(p.down,T_.s,1/W,1/H),T_.h);
  if(R.q.dof){const u=p.dof.uniforms;u.tD.value=T_.s.depthTexture;u.foc.value=R.focus;u.amt.value=1.15*R.dofAmt;u.N.value=c.near;u.F.value=c.far;u.rng.value=.13;R.pass(set(p.dof,T_.h,2/W*(H/1450),2/H*(H/1450)),T_.d);}
  if(R.q.ao){const u=p.ao.uniforms,tn=Math.tan(c.fov*Math.PI/360);u.tD.value=T_.s.depthTexture;u.tn.value.set(tn*c.aspect,tn);u.N.value=c.near;u.F.value=c.far;R.pass(p.ao,T_.a);R.pass(set(p.blur,T_.a,3/W,0),T_.a2);R.pass(set(p.blur,T_.a2,0,3/H),T_.a);}
  p.down.uniforms.th.value=1.4; R.pass(set(p.down,T_.h,2/W,2/H),T_.q);
  R.pass(set(p.blur,T_.q,4/W,0),T_.q2); R.pass(set(p.blur,T_.q2,0,4/H),T_.q);
  p.down.uniforms.th.value=0; R.pass(set(p.down,T_.q,4/W,4/H),T_.e); for(let i=0;i<2;i++){R.pass(set(p.blur,T_.e,10/W*(1+i),0),T_.e2);R.pass(set(p.blur,T_.e2,0,10/H*(1+i)),T_.e);}
  const f=p.fin.uniforms; f.t.value=T_.s.texture;f.b1.value=T_.q.texture;f.b2.value=T_.e.texture;f.d.value=T_.d.texture;f.ao.value=T_.a.texture;f.useD.value=R.q.dof;f.useA.value=R.q.ao;f.tm.value=t%10;f.fade.value=R.fade;f.exp.value=R.exp;
  R.pass(p.fin,null);
};

// ---- Procedural textures
const TX={};
TX.cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c;};
TX.tex=(c,rx=1,ry=1,srgb=1)=>{const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t;};
TX.wood=(base,dark,light,n=900)=>TX.cv(1024,512,(g,w,h)=>{
  g.fillStyle=base;g.fillRect(0,0,w,h);
  const L=4; for(let p=0;p<L;p++){const y0=p*h/L;g.save();g.beginPath();g.rect(0,y0,w,h/L);g.clip();g.globalAlpha=.16;g.fillStyle=rnd()>.5?dark:light;g.fillRect(0,y0,w,h/L);
    const cy=y0+rnd(h/L),wob=rnd(4,16),fr=(1+Math.floor(rnd(2)))*Math.PI*2/w,ph=rnd(6);
    for(let i=0;i<n/L;i++){const y=y0+rnd(h/L);g.globalAlpha=rnd(.03,.2);g.strokeStyle=rnd()>.38?dark:light;g.lineWidth=rnd(.4,2.2);g.beginPath();for(let x=0;x<=w;x+=32){const k=Math.exp(-Math.abs(y-cy)/40);g.lineTo(x,y+Math.sin(x*fr+ph)*wob*k+Math.sin(x*fr*2+y*.05)*2);}g.stroke();}
    g.restore();g.globalAlpha=.5;g.fillStyle=dark;g.fillRect(0,y0,w,1.6);}
});
TX.tile=(cols,rows,pal,grout,bump)=>TX.cv(1024,1024,(g,w,h)=>{
  g.fillStyle=bump?'#000':grout;g.fillRect(0,0,w,h);const tw=w/cols,th=h/rows,gp=3.2;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=i*tw+gp,y=j*th+gp,a=tw-gp*2,b=th-gp*2;
    if(bump){const gr=g.createLinearGradient(x,y,x+a*rnd(-1,1),y+b);gr.addColorStop(0,'#bbb');gr.addColorStop(1,'#fff');g.fillStyle=gr;}else g.fillStyle=pal[Math.floor(rnd(pal.length))];
    g.beginPath();g.roundRect(x,y,a,b,4);g.fill();
    if(!bump){g.globalAlpha=.1;g.fillStyle=rnd()>.5?'#fff':'#000';g.fillRect(x,y,a,b*rnd(.2,.8));g.globalAlpha=1;}}
});
TX.label=(txt,bg,fg,sub)=>{const c=TX.cv(512,256,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  const words=txt.split(' ');const ls=words.length>1?[words.slice(0,Math.ceil(words.length/2)).join(' '),words.slice(Math.ceil(words.length/2)).join(' ')]:[txt];
  let fs=ls.length>1?74:84;g.font=fs+'px "Dela Gothic One",sans-serif';while(Math.max(...ls.map(l=>g.measureText(l).width))>w*.5){fs-=4;g.font=fs+'px "Dela Gothic One",sans-serif';}
  ls.forEach((l,i)=>g.fillText(l,w/2,h/2+(i-(ls.length-1)/2)*fs*1.08));if(sub){g.globalAlpha=.9;g.fillRect(0,0,w,12);g.fillRect(0,h-12,w,12);}});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;};

const M={};
M.std=(c,r,m,x)=>new THREE.MeshStandardMaterial(Object.assign({color:COL(c),roughness:r,metalness:m||0},x));
M.phy=(c,r,m,x)=>new THREE.MeshPhysicalMaterial(Object.assign({color:COL(c),roughness:r,metalness:m||0},x));
M.build=function(){
  M.red=M.phy('#c0141f',.34,.12,{clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.75});
  M.chrome=M.std('#eceae6',.07,1,{envMapIntensity:1.35}); M.steel=M.std('#c6c4c0',.3,1,{envMapIntensity:1.1});
  const br=TX.cv(256,256,(g,w,h)=>{g.fillStyle='#888';g.fillRect(0,0,w,h);for(let i=0;i<1400;i++){g.globalAlpha=.16;g.fillStyle=rnd()>.5?'#fff':'#000';g.fillRect(0,rnd(h),w,1);}});
  M.brushed=M.std('#cfccc6',.42,1,{roughnessMap:TX.tex(br,1,1,0),envMapIntensity:1.15});
  M.black=M.std('#16130f',.42,.1); M.rubber=M.std('#1b1815',.85); M.gold=M.std('#c89a4b',.22,1,{envMapIntensity:1.2});
  M.white=M.phy('#e6dfd1',.28,0,{clearcoat:.6,clearcoatRoughness:.15}); M.cream=M.std('#efe3cb',.6); M.paper=M.std('#e8dfcd',.78);
  const cw=TX.wood('#a8692f','#5b2f12','#d79a58'); M.counter=M.phy('#ffffff',.42,0,{map:TX.tex(cw),bumpMap:TX.tex(cw,1,1,0),bumpScale:.6,clearcoat:.55,clearcoatRoughness:.22});
  const wn=TX.wood('#4a2a19','#1f0f08','#7a4a2c'); M.walnut=M.std('#ffffff',.5,0,{map:TX.tex(wn),bumpMap:TX.tex(wn,1,1,0),bumpScale:.5});
  M.walnutD=M.std('#8a8078',.62,0,{map:TX.tex(wn)});
  const tl=(pal,g)=>{_seed=91;const a=TX.tile(8,8,pal,g);_seed=91;const b=TX.tile(8,8,pal,g,1);return M.phy('#ffffff',.22,0,{map:TX.tex(a),bumpMap:TX.tex(b,1,1,0),bumpScale:1.6,clearcoat:.5,clearcoatRoughness:.1,envMapIntensity:.8});};
  M.tileA=tl(['#f0e6d2','#eadfc8','#f5ecda','#e6d9bf','#f2e8d6'],'#bba98c'); M.tileB=tl(['#2f6a78','#37788a','#2a5f6c','#3f8394','#2c6471'],'#16343c');
  M.glass=M.phy('#ffffff',.04,0,{transparent:true,opacity:.1,envMapIntensity:3,side:THREE.DoubleSide,depthWrite:false,clearcoat:1});
  M.glassD=M.phy('#3a2a20',.05,0,{transparent:true,opacity:.34,envMapIntensity:2,side:THREE.DoubleSide,depthWrite:false});
  M.grate=M.std('#ffffff',.3,1,{map:TX.tex(TX.cv(256,256,(g,w,h)=>{g.fillStyle='#b9b6b0';g.fillRect(0,0,w,h);g.fillStyle='#14110e';for(let j=0;j<8;j++)for(let i=0;i<8;i++){g.beginPath();g.ellipse(i*32+16+(j%2)*16,j*32+16,11,7,0,0,7);g.fill();}}),10,4)});
  M.leaf=M.std('#3f6b35',.55,0,{side:THREE.DoubleSide}); M.terra=M.std('#b0603a',.8); M.beans=M.std('#3a1d10',.34);
  M.bulb=new THREE.MeshBasicMaterial({color:COL('#ffd9a0').multiplyScalar(5)}); M.led=new THREE.MeshBasicMaterial({color:COL('#ff5a4a').multiplyScalar(2.2)});
  M.ice=M.phy('#eef8fc',.08,0,{transparent:true,opacity:.42,envMapIntensity:2,clearcoat:1}); M.water=M.phy('#dfeef2',.05,0,{transparent:true,opacity:.5,envMapIntensity:1.6});
  M.leather=M.std('#3d2316',.55); M.floor=M.std('#3a2a20',.7);
};

// ---- Static mesh batching: everything that never moves is merged per station and material.
class Batch{
  constructor(x){this.x=x;this.m=new Map();this.g=new THREE.Group();R.scene.add(this.g);}
  add(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,uv){let g=geo.index?geo.toNonIndexed():geo.clone();for(const k of Object.keys(g.attributes))if(!/^(position|normal|uv)$/.test(k))g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().compose(V3(x+this.x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V3(1,1,1)));
    if(uv){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i));if(ay>.6)u.setXY(i,p.getX(i)*uv,p.getZ(i)*uv*2);else if(ax>.6)u.setXY(i,p.getZ(i)*uv,p.getY(i)*uv*2);else u.setXY(i,p.getX(i)*uv,p.getY(i)*uv*2);}}
    if(!this.m.has(mat))this.m.set(mat,[]);this.m.get(mat).push(g);return this;}
  done(){for(const [mat,gs] of this.m){const o=new THREE.Mesh(THREE.mergeGeometries(gs),mat);o.castShadow=!mat.transparent&&!mat.isMeshBasicMaterial;o.receiveShadow=true;this.g.add(o);gs.forEach(g=>g.dispose());}this.m.clear();}
}
const G={
  box:(w,h,d,r=.008,s=3)=>new THREE.RoundedBoxGeometry(w,h,d,s,Math.min(r,w/2.01,h/2.01,d/2.01)),
  cyl:(a,b,h,s=28,o)=>new THREE.CylinderGeometry(a,b,h,s,1,!!o), sph:(r,a=24,b=16)=>new THREE.SphereGeometry(r,a,b),
  lathe:(pts,s=36)=>new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),s),
  tube:(pts,r,n=32,s=12)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>V3(...p))),n,r,s,false),
  tor:(r,t,a=Math.PI*2,s=14,n=36)=>new THREE.TorusGeometry(r,t,s,n,a),
};
const mesh=(g,m,x=0,y=0,z=0,p)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=!m.transparent;o.receiveShadow=true;if(p)p.add(o);return o;};
const grp=(x,y,z,p)=>{const g=new THREE.Group();g.position.set(x,y,z);(p||R.scene).add(g);return g;};
