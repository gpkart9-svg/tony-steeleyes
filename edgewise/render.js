// Edgewise renderer: Stillblade's lighting, stone and bloom, plus a camera that can fold from the angled view to dead side-on.
(() => {
const T3 = THREE, V3 = T3.Vector3, lerp = (a, b, t) => a + (b - a) * t;
const YAW = .62, PITCH = .66;
const SH = window.SH = { uTime: { value: 0 }, tDet: { value: null }, uPull: { value: 0 }, uPy: { value: 0 }, uFade: { value: 1 }, uGlow: { value: new T3.Color(0) }, uGy: { value: -8 }, uK: { value: 0 } };
const PULL = 'gl_Position.z-=uPull*.55*gl_Position.w;';
const add = m => { m.transparent = true; m.depthWrite = false; m.blending = T3.AdditiveBlending; return m; };
window.addMat = (vs, fs, u, o = {}) => add(new T3.ShaderMaterial({ uniforms: { t: SH.uTime, uPull: SH.uPull, ...u }, vertexShader: 'uniform float uPull,t;' + vs, fragmentShader: 'uniform float t;' + fs, ...o }));

// carved stone: detail normals, damp patches, dark falling away below
window.stoneMat = (map, o = {}) => {
  const m = new T3.MeshStandardMaterial({ map, roughness: .86, metalness: 0, color: o.color ?? 0xffffff });
  const u = m.userData.u = { uPl: { value: o.pull ? 1 : 0 }, uDim: { value: o.dim ?? 1 }, uFl: { value: o.fall ?? 17 } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u, { tDet: SH.tDet, uPull: SH.uPull, uPy: SH.uPy, uGlow: SH.uGlow, uGy: SH.uGy, uFade: SH.uFade });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform float uPull,uPl;').replace('#include <project_vertex>', `#include <project_vertex>
      {vec4 w=vec4(transformed,1.);vec3 n=objectNormal;
      #ifdef USE_INSTANCING
      w=instanceMatrix*w;n=mat3(instanceMatrix)*n;
      #endif
      vWP=(modelMatrix*w).xyz;vWN=normalize(mat3(modelMatrix)*n);} gl_Position.z-=uPull*uPl*.55*gl_Position.w;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform sampler2D tDet;uniform float uPy,uGy,uFade,uDim,uFl;uniform vec3 uGlow;vec3 gDet;vec3 gAx;float gS;float gWet;')
      .replace('#include <map_fragment>', `#include <map_fragment>
      gAx=abs(vWN);vec2 duv=gAx.y>gAx.x&&gAx.y>gAx.z?vWP.xz:(gAx.x>gAx.z?vWP.zy:vWP.xy);
      gDet=texture2D(tDet,duv*.23).xyz;vec3 d2=texture2D(tDet,duv*.071+.37).xyz;gDet=mix(gDet,d2,.4);
      float mx=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),mn=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
      gS=mix(1.,.35,smoothstep(.12,.45,(mx-mn)/(mx+.001)));diffuseColor.rgb*=mix(1.,.35+1.3*gDet.b,gS);
      gWet=smoothstep(.50,.62,texture2D(tDet,vWP.xz*.021).b)*step(.6,vWN.y);diffuseColor.rgb*=1.-.38*gWet;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor*(.75+.4*gDet.b),.22,gWet);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      {vec2 nn=(gDet.xy*2.-1.)*gS*1.15*(1.-.75*gWet);vec3 wn=gAx.y>gAx.x&&gAx.y>gAx.z?vec3(nn.x,0.,nn.y):(gAx.x>gAx.z?vec3(0.,nn.y,nn.x):vec3(nn.x,nn.y,0.));
      normal=normalize(normal+(viewMatrix*vec4(wn,0.)).xyz);}`)
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
      gl_FragColor.rgb+=uGlow*diffuseColor.rgb*exp(-max(0.,vWP.y-uGy)*.2)*(1.-.6*max(vWN.y,0.));
      gl_FragColor.rgb*=uDim*mix(1.,smoothstep(uPy-uFl,uPy-uFl*.28,vWP.y),uFade);`);
  }; m.customProgramCacheKey = () => 'stone' + (map ? 1 : 0); return m; };

window.charMat = (map, o = {}) => {
  const m = new T3.MeshStandardMaterial({ map, roughness: .62, metalness: 0, color: o.tint ?? 0xffffff });
  const u = m.userData.u = { uFlash: { value: 0 }, uFC: { value: new T3.Color(1, 1, 1) }, uRim: { value: new T3.Color(o.rim ?? 0x6fa8ff) }, uRimP: { value: o.rimP ?? .8 }, uDis: { value: 0 } };
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u, { tDet: SH.tDet, uPull: SH.uPull });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP;uniform float uPull;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLP=position;').replace('#include <project_vertex>', '#include <project_vertex>\n' + PULL);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLP;uniform float uFlash,uRimP,uDis;uniform vec3 uFC,uRim;uniform sampler2D tDet;')
      .replace('#include <map_fragment>', `#include <map_fragment>
      vec3 cd=texture2D(tDet,vLP.xy*.6+vLP.zy*.35).xyz;diffuseColor.rgb*=.72+.56*cd.b;
      float dn=cd.b*.6+texture2D(tDet,vLP.xy*.17).b*.4;float dd=dn-uDis*1.15+.02;if(uDis>0.&&dd<0.)discard;`)
      .replace('#include <opaque_fragment>', `float fr=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),2.6)*(.45+.55*clamp(normal.y,0.,1.));
      outgoingLight+=uRim*fr*uRimP;outgoingLight=mix(outgoingLight,uFC*1.25,uFlash);if(uDis>0.)outgoingLight+=vec3(2.6,1.1,.25)*smoothstep(.1,0.,dd);
      #include <opaque_fragment>`); }; m.customProgramCacheKey = () => 'char'; return m; };

window.Engine = class {
  constructor(cv) {
    const r = this.r = new T3.WebGLRenderer({ canvas: cv, antialias: false, alpha: false, powerPreference: 'high-performance' }); r.shadowMap.enabled = true; r.shadowMap.type = T3.PCFShadowMap; r.toneMapping = T3.NoToneMapping;
    this.scene = new T3.Scene(); this.cam = new T3.OrthographicCamera(-1, 1, 1, -1, 1, 220); this.tgt = new V3(); this.vh = 17; this.k = 0; this.q = 0; this.shake = 0; this.yawAdd = 0;
    this.tri = new T3.Mesh(new T3.BufferGeometry().setAttribute('position', new T3.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))); this.tri.frustumCulled = false; this.qs = new T3.Scene(); this.qs.add(this.tri); this.qc = new T3.Camera();
    const vs = 'varying vec2 vUv;void main(){vUv=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', M = (f, u) => new T3.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 vUv;' + f, uniforms: u, depthTest: false, depthWrite: false }), px = () => ({ value: new T3.Vector2() }), tx = () => ({ value: null });
    this.mBright = M('uniform sampler2D t;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i%2==0?-1.:1.,i<2?-1.:1.);vec3 s=min(texture2D(t,vUv+o*px).rgb,vec3(12.));float l=max(s.r,max(s.g,s.b));c+=s*smoothstep(.85,1.9,l);}gl_FragColor=vec4(c*.25,1.);}', { t: tx(), px: px() });
    this.mDown = M('uniform sampler2D t;uniform vec2 px;void main(){vec3 s=texture2D(t,vUv).rgb*4.;s+=texture2D(t,vUv-px).rgb;s+=texture2D(t,vUv+px).rgb;s+=texture2D(t,vUv+vec2(px.x,-px.y)).rgb;s+=texture2D(t,vUv-vec2(px.x,-px.y)).rgb;gl_FragColor=vec4(s/8.,1.);}', { t: tx(), px: px() });
    this.mUp = M('uniform sampler2D t;uniform sampler2D b;uniform vec2 px;uniform float k;void main(){vec3 s=texture2D(t,vUv+vec2(-px.x*2.,0.)).rgb+texture2D(t,vUv+vec2(px.x*2.,0.)).rgb+texture2D(t,vUv+vec2(0.,px.y*2.)).rgb+texture2D(t,vUv-vec2(0.,px.y*2.)).rgb;s+=2.*(texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(s/12.*k+texture2D(b,vUv).rgb,1.);}', { t: tx(), b: tx(), px: px(), k: { value: .9 } });
    this.fx = { uWave: { value: 9 }, uC: { value: new T3.Vector2(.5, .5) }, uPulse: { value: 0 }, uHurt: { value: 0 }, uBlack: { value: 0 }, uAsp: { value: 2 }, uT: SH.uTime, uTint: { value: new T3.Color(1, 1, 1) }, uFlat: { value: 0 }, uDead: { value: 0 }, uFlip: { value: 0 } };
    this.mComp = M(`uniform sampler2D t;uniform sampler2D b;uniform float uWave,uPulse,uHurt,uBlack,uAsp,uT,uFlat,uDead,uFlip;uniform vec2 uC;uniform vec3 uTint;
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){vec2 fv=vUv;float off=0.;if(uFlip>.0005){float a=uFlip*3.14159265,sc=cos(a),ss=sin(a);vec2 q=vUv-.5;float D=sc-q.y*ss*.8;if(abs(D)<.012)D=D<0.?-.012:.012;float y=q.y/D;float w=1.+y*ss*.8;fv=vec2(q.x*w,y)+.5;vec2 o=max(-fv,fv-1.);off=max(o.x,o.y);if(w<=0.)off=1.;fv=clamp(fv,0.,1.);}vec2 d=(vUv-uC)*vec2(uAsp,1.);float r=length(d);vec2 n=d/(r+1e-4)/vec2(uAsp,1.);float ring=exp(-pow((r-uWave)*9.,2.));vec2 uv=fv-n*ring*.026;float ca=uPulse*.007+ring*.005+dot(vUv-.5,vUv-.5)*.0016;vec2 cd=(vUv-.5)*ca*2.;
      vec3 c=vec3(texture2D(t,uv+cd).r,texture2D(t,uv).g,texture2D(t,uv-cd).b);vec3 bl=texture2D(b,uv).rgb;c*=uTint;c*=mix(vec3(1.),vec3(1.1,1.03,.95),uFlat);
      c+=bl*.42;c+=ring*mix(vec3(.25,.5,.8),vec3(.95,.62,.2),uFlat)*.55;c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(.8,.5,.5),uDead*.8);c=aces(c*1.16);if(off>0.)c=mix(vec3(1.,.72,.3)*smoothstep(.02,.0,off)*.8,vec3(.035,.03,.06),smoothstep(0.,.02,off));
      float v=dot(vUv-.5,vUv-.5);c*=1.-v*1.05;c=mix(c,vec3(.55,.03,.02),uHurt*smoothstep(.08,.45,v));c=pow(c,vec3(1./2.2));c+=(hs(vUv*913.+fract(uT))-.5)*.02;gl_FragColor=vec4(c*(1.-uBlack),1.);}`, { t: tx(), b: tx(), ...this.fx });
    this.Q = { scale: 1, samples: 4, max: 1440, shadow: 2048 }; this.dyn = 1; this.dir = new V3();
    const S = this.scene; this.hemi = new T3.HemisphereLight(0x35507a, 0x1a1210, 1.15); S.add(this.hemi); const c = this.sun = new T3.DirectionalLight(0x8fb4ff, 1.65); c.castShadow = true; c.shadow.mapSize.set(2048, 2048); Object.assign(c.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, near: 5, far: 110 }); c.shadow.bias = -6e-4; c.shadow.normalBias = .05; S.add(c, c.target);
    this.lamp = new T3.PointLight(0xffc890, 15, 15, 1.4); S.add(this.lamp); this.torches = []; for (let i = 0; i < 5; i++) { const g = new T3.PointLight(0xff8b3a, 0, 14, 1.5); g.u = null; this.torches.push(g); S.add(g); } this.lan = new T3.PointLight(0xffc46a, 0, 26, 1.3); S.add(this.lan); this.flash = new T3.PointLight(0xffffff, 0, 16, 1.6); S.add(this.flash);
  }
  quality(q) { this.Q = { high: { scale: 1, samples: 4, shadow: 2048, max: 1440 }, balanced: { scale: .8, samples: 4, shadow: 1536, max: 1000 }, battery: { scale: .6, samples: 2, shadow: 1024, max: 760 } }[q] || this.Q; this.sun.shadow.mapSize.set(this.Q.shadow, this.Q.shadow); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; this.resize(); }
  resize() { const w = innerWidth || 800, h = innerHeight || 400; this.w = w; this.h = h; let s = (devicePixelRatio || 1) * this.Q.scale * this.dyn; s = Math.min(s, this.Q.max / Math.min(w, h)); const W = Math.round(w * s), H = Math.round(h * s); this.r.setPixelRatio(1); this.r.setSize(W, H, false); this.rt?.dispose(); const HF = T3.HalfFloatType; this.rt = new T3.WebGLRenderTarget(W, H, { type: HF, samples: this.Q.samples }); this.bl?.forEach(c => c.dispose()); this.up?.forEach(c => c.dispose()); this.bl = []; this.up = []; let o = W >> 1, l = H >> 1; for (let c = 0; c < 5; c++) { this.bl.push(new T3.WebGLRenderTarget(o, l, { type: HF, depthBuffer: false })); if (c < 4) this.up.push(new T3.WebGLRenderTarget(o, l, { type: HF, depthBuffer: false })); o = Math.max(2, o >> 1); l = Math.max(2, l >> 1); } this.fx.uAsp.value = w / h; }
  updCam(dt) { const a = this.w / this.h, n = Math.max(this.vh, 21 / a) / 2, c = this.cam, k = this.k; c.left = -n * a; c.right = n * a; c.top = n; c.bottom = -n; c.updateProjectionMatrix();
    const q = this.q, yw = YAW * (1 - k) * (1 - q) + this.yawAdd, pt = PITCH * (1 - k) * (1 - q) + 1.5698 * q; this.dir.set(-Math.sin(yw) * Math.cos(pt), Math.sin(pt), Math.cos(yw) * Math.cos(pt)); this.shake = Math.max(0, this.shake - dt * 2.6); const s = this.shake * this.shake * .5, t = performance.now() * .05, X = this.tgt.x + Math.sin(t * 1.3) * s, Y = this.tgt.y + Math.sin(t * 1.9) * s, Z = this.tgt.z;
    c.position.set(X, Y, Z).addScaledVector(this.dir, 100); c.lookAt(X, Y, Z); c.updateMatrixWorld(); this.view = n; }
  pass(m, t) { this.tri.material = m; this.r.setRenderTarget(t); this.r.render(this.qs, this.qc); }
  render() { const e = this.r; e.setRenderTarget(this.rt); e.setClearColor(0x010103, 1); e.clear(); e.shadowMap.autoUpdate = true; e.render(this.scene, this.cam); e.shadowMap.autoUpdate = false; let u = this.mBright.uniforms; u.t.value = this.rt.texture; u.px.value.set(1 / this.rt.width, 1 / this.rt.height); this.pass(this.mBright, this.bl[0]);
    for (let s = 1; s < 5; s++) { u = this.mDown.uniforms; u.t.value = this.bl[s - 1].texture; u.px.value.set(1 / this.bl[s - 1].width, 1 / this.bl[s - 1].height); this.pass(this.mDown, this.bl[s]); } let i = this.bl[4]; for (let s = 3; s >= 0; s--) { u = this.mUp.uniforms; u.t.value = i.texture; u.b.value = this.bl[s].texture; u.px.value.set(.5 / i.width, .5 / i.height); this.pass(this.mUp, this.up[s]); i = this.up[s]; }
    this.mComp.uniforms.t.value = this.rt.texture; this.mComp.uniforms.b.value = i.texture; this.pass(this.mComp, null); }
  toScreen(x, y, z) { const s = new V3(x, y, z).project(this.cam); return { x: (s.x * .5 + .5) * this.w, y: (-s.y * .5 + .5) * this.h }; }
};

// an animated character: one shared skeleton rig, one material
window.Actor = class {
  constructor(proto, clips, o = {}) {
    this.g = new T3.Group(); this.c = cloneSkinned(proto.scene); this.g.add(this.c); this.c.scale.setScalar(o.scale || 1); this.clips = clips; const hide = o.hide || []; let map; proto.scene.traverse(m => { if (m.isMesh && m.material.map) map = map || m.material.map; });
    this.mat = charMat(map, o); this.u = this.mat.userData.u; this.eye = new T3.MeshBasicMaterial({ color: new T3.Color(o.eye ?? 0xffc060).multiplyScalar(5) }); const ms = [];
    this.c.traverse(m => { if (m.isMesh) ms.push(m); }); for (const m of ms) { if (hide.includes(m.name)) { m.visible = false; continue; } m.frustumCulled = false; const gl = /glow/i.test(m.material.name) || /Eyes/.test(m.name); m.material = gl ? this.eye : this.mat; m.castShadow = !gl; m.receiveShadow = !gl; }
    for (const [geo, mat, slot] of o.hold || []) { const n = this.c.getObjectByName(slot); if (n) { const w = new T3.Mesh(geo, this.mat); w.castShadow = true; w.frustumCulled = false; n.add(w); this.wmap = mat; } }
    this.mx = new T3.AnimationMixer(this.c); this.a = {}; this.cur = null; this.name = '';
  }
  ghost(col) { const gm = new T3.MeshBasicMaterial({ color: col, opacity: .34, depthFunc: T3.GreaterDepth, depthWrite: false, blending: T3.AdditiveBlending }); const l = []; this.c.traverse(m => { if (m.isMesh && m.visible) l.push(m); }); for (const m of l) { let n; if (m.isSkinnedMesh) { n = new T3.SkinnedMesh(m.geometry, gm); n.bind(m.skeleton, m.bindMatrix); m.parent.add(n); n.position.copy(m.position); n.quaternion.copy(m.quaternion); n.scale.copy(m.scale); } else { n = new T3.Mesh(m.geometry, gm); m.add(n); } n.frustumCulled = false; n.renderOrder = 1; m.renderOrder = 2; } this.gm = gm; }
  play(e, { speed = 1, fade = .12, once = false, at = 0, force = false } = {}) { if (this.name === e && !force) { this.cur.timeScale = speed; return this.cur; } const cl = this.clips[e]; if (!cl) return; const a = this.a[e] || (this.a[e] = this.mx.clipAction(cl)), l = this.cur; a.reset(); a.setLoop(once ? T3.LoopOnce : T3.LoopRepeat, Infinity); a.clampWhenFinished = true; a.timeScale = speed; a.time = at; a.enabled = true; a.setEffectiveWeight(1); a.play(); if (l && l !== a) l.crossFadeTo(a, fade, false); this.cur = a; this.name = e; return a; }
};

// sparks, chips of stone, sword arcs, rings
const N = 1300;
window.Fx = class {
  constructor(sc) { const g = new T3.BufferGeometry(); this.pp = new Float32Array(N * 3); this.pc = new Float32Array(N * 4); this.ps = new Float32Array(N); const at = (n, a, k) => g.setAttribute(n, new T3.BufferAttribute(a, k).setUsage(T3.DynamicDrawUsage)); at('position', this.pp, 3); at('aC', this.pc, 4); at('aS', this.ps, 1); this.geo = g; this.uPx = { value: 60 };
    this.pts = new T3.Points(g, addMat(`attribute vec4 aC;attribute float aS;varying vec4 c;uniform float uPx;void main(){c=aC;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aS*uPx;${PULL}}`, 'varying vec4 c;void main(){float r=length(gl_PointCoord*2.-1.);float a=pow(max(0.,1.-r),1.8);gl_FragColor=vec4(c.rgb*a*c.a,1.);}', { uPx: this.uPx })); this.pts.frustumCulled = false; this.pts.renderOrder = 9; sc.add(this.pts); this.P = Array.from({ length: N }, () => ({ l: 0 })); this.pi = 0;
    this.dn = 90; this.dm = new T3.InstancedMesh(new T3.TetrahedronGeometry(.17, 1), new T3.MeshStandardMaterial({ roughness: .8, flatShading: true }), this.dn); this.dm.frustumCulled = false; this.dm.castShadow = true; sc.add(this.dm); this.D = Array.from({ length: this.dn }, () => ({ l: 0, x: 0, y: -99, z: 0, r: 0 })); this.D.forEach((d, i) => this.dm.setColorAt(i, new T3.Color(1, 1, 1))); this.di = 0;
    const rg = new T3.RingGeometry(.35, 1, 56, 1); rg.rotateX(-Math.PI / 2); this.sl = Array.from({ length: 10 }, () => { const m = addMat(`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);${PULL}}`, 'varying vec3 p;uniform float k,arc,fl;uniform vec3 c;void main(){float r=length(p.xz);float a=atan(p.x,p.z)*fl;float h=-arc+k*3.4*arc;float q=(h-a)/(arc*1.5);if(a>arc||a<-arc)discard;float s=q<0.?0.:exp(-q*2.6);float e=smoothstep(.36,.95,r)*smoothstep(1.,.965,r);float o=smoothstep(.80,.95,r)*smoothstep(1.,.97,r);s*=smoothstep(1.,.62,k)*smoothstep(arc,arc*.8,abs(a));gl_FragColor=vec4((c*e*e*1.1+mix(c,vec3(1.,.95,.85),.6)*o*1.5)*s,1.);}', { k: { value: 0 }, c: { value: new T3.Color() }, arc: { value: 2 }, fl: { value: 1 } }, { side: T3.DoubleSide }); const o = new T3.Mesh(rg, m); o.visible = false; o.frustumCulled = false; o.renderOrder = 8; sc.add(o); return { o, m, l: 0, d: 1 }; }); this.si = 0;
    const pl = new T3.PlaneGeometry(2, 2).rotateX(-Math.PI / 2); this.ri = Array.from({ length: 10 }, () => { const m = addMat(`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);${PULL}}`, 'varying vec2 v;uniform float k;uniform vec3 c;void main(){float r=length(v);float R=1.-pow(1.-k,3.);float e=exp(-pow((r-R*.92)*13.*(1.-.4*k),2.))+.35*smoothstep(R,0.,r)*(1.-k);e*=(1.-k)*step(r,1.);gl_FragColor=vec4(c*e*2.4,1.);}', { k: { value: 0 }, c: { value: new T3.Color() } }, { side: T3.DoubleSide }); const o = new T3.Mesh(pl, m); o.visible = false; o.renderOrder = 5; sc.add(o); return { o, m, l: 0, d: 1 }; }); this.rii = 0; this.d = new T3.Object3D(); this.c = new T3.Color(); }
  spark(x, y, z, n, col, o = {}) { this.c.set(col); for (let i = 0; i < n; i++) { const p = this.P[this.pi = (this.pi + 1) % N], a = Math.random() * 6.28, s = (o.v || 6) * (.3 + Math.random() * .8), up = o.up ?? 4; p.x = x + (Math.random() - .5) * (o.r || .3); p.y = y + (Math.random() - .5) * (o.r || .3); p.z = z + (Math.random() - .5) * (o.r || .3); p.vx = Math.cos(a) * s; p.vz = Math.sin(a) * s; p.vy = (Math.random() - .25) * up * 2; p.g = o.g ?? 14; p.l = p.m = (o.l || .5) * (.5 + Math.random()); p.s = (o.s || .3) * (.5 + Math.random()); p.r = this.c.r * 2.4; p.gn = this.c.g * 2.4; p.b = this.c.b * 2.4; p.dr = o.dr ?? 1.5; } }
  chips(x, y, z, n, col, v = 6) { for (let i = 0; i < n; i++) { this.di = (this.di + 1) % this.dn; const d = this.D[this.di], a = Math.random() * 6.28; Object.assign(d, { x, y, z, vx: Math.cos(a) * v * Math.random(), vz: Math.sin(a) * v * Math.random(), vy: 3 + Math.random() * v, l: 1.1, r: Math.random() * 6, f: y - 1.2, s: .6 + Math.random() * 1.4 }); this.dm.setColorAt(this.di, this.c.set(col)); } this.dm.instanceColor.needsUpdate = true; }
  slash(x, y, z, ang, r, col, flat, dir, arc = 1.4, d = .26) { const s = this.sl[this.si = (this.si + 1) % this.sl.length]; s.o.position.set(x, y, z); if (flat) s.o.quaternion.setFromAxisAngle(new V3(1, 0, 0), Math.PI / 2).multiply(new T3.Quaternion().setFromAxisAngle(new V3(0, 1, 0), flat > 0 ? Math.PI / 2 : -Math.PI / 2)); else { s.o.rotation.order = 'YXZ'; s.o.rotation.set((Math.random() - .5) * .3, ang, (Math.random() - .5) * .4); } s.o.scale.setScalar(r); s.m.uniforms.c.value.set(col); s.m.uniforms.arc.value = arc; s.m.uniforms.fl.value = dir; s.l = s.d = d; s.o.visible = true; }
  ring(x, y, z, r, col, d = .5, up) { const s = this.ri[this.rii = (this.rii + 1) % this.ri.length]; s.o.position.set(x, y + .06, z); s.o.rotation.x = up ? Math.PI / 2 : 0; s.o.scale.setScalar(r); s.m.uniforms.c.value.set(col); s.l = s.d = d; s.o.visible = true; }
  update(dt, k, px) { this.uPx.value = px; const { pp, pc, ps } = this; for (let i = 0; i < N; i++) { const p = this.P[i]; if (p.l <= 0) { ps[i] = 0; pc[i * 4 + 3] = 0; continue; } p.l -= dt; const f = Math.max(0, 1 - p.dr * dt); p.vx *= f; p.vz *= f; p.vy = p.vy * f - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const q = Math.max(0, p.l / p.m); pp[i * 3] = p.x; pp[i * 3 + 1] = p.y; pp[i * 3 + 2] = p.z; pc[i * 4] = p.r; pc[i * 4 + 1] = p.gn; pc[i * 4 + 2] = p.b; pc[i * 4 + 3] = q; ps[i] = p.s * (.4 + .6 * q); } for (const n of ['position', 'aC', 'aS']) this.geo.attributes[n].needsUpdate = true;
    this.D.forEach((d, i) => { if (d.l > 0) { d.l -= dt; d.vy -= 26 * dt; d.x += d.vx * dt; d.y += d.vy * dt; d.z += d.vz * dt; if (d.y < d.f) { d.y = d.f; d.vy *= -.35; d.vx *= .6; d.vz *= .6; } d.r += dt * 6 * Math.min(1, Math.abs(d.vy)); } const s = d.l > 0 ? d.s * Math.min(1, d.l * 3) : 0; this.d.position.set(d.x, d.y, d.z); this.d.rotation.set(d.r, d.r * 1.3, 0); this.d.scale.setScalar(s); this.d.updateMatrix(); this.dm.setMatrixAt(i, this.d.matrix); }); this.dm.instanceMatrix.needsUpdate = true;
    for (const s of this.sl) if (s.o.visible) { s.l -= dt; s.m.uniforms.k.value = 1 - Math.max(0, s.l) / s.d; if (s.l <= 0) s.o.visible = false; } for (const s of this.ri) if (s.o.visible) { s.l -= dt; s.m.uniforms.k.value = 1 - Math.max(0, s.l) / s.d; if (s.l <= 0) s.o.visible = false; } }
};
})();
