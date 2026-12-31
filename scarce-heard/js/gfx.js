// Renderer, shared lighting uniforms, fog/sky, and the film-like post chain.
import * as THREE from '../vendor/three.module.min.js';
export { THREE };

export const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
export function rng(seed) { let s = seed >>> 0 || 1; return (a = 1, b) => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; const u = ((t ^ t >>> 14) >>> 0) / 4294967296; return b === undefined ? u * a : a + u * (b - a); }; }

// ---- uniforms every material shares ----
const V3 = (x, y, z) => new THREE.Vector3(x, y, z), C = h => new THREE.Color(h);
export const U = {
  uTime: { value: 0 }, uWind: { value: new THREE.Vector2(1, .35) }, uGust: { value: 1 },
  uSunDir: { value: V3(0, .5, -1).normalize() }, uSunCol: { value: C('#ffb070') }, uHor: { value: C('#6a5f58') }, uZen: { value: C('#22262c') },
  uInsc: { value: .6 }, uFogD: { value: .018 }, uFogH: { value: .12 }, uCloud: { value: .6 }, uStars: { value: 0 },
  uFlash: { value: new THREE.Vector4(0, .08, -1, 0) }, uTrans: { value: 1 }, uWet: { value: .3 },
  uBlast: { value: [0, 1, 2].map(() => new THREE.Vector4(0, 0, 0, 0)) },
};
const SKY = /* glsl */`
uniform vec3 uSunDir,uSunCol,uHor,uZen; uniform float uInsc; uniform vec4 uFlash;
vec3 skyBase(vec3 rd){
  float h=max(rd.y,0.); vec3 c=mix(uHor,uZen,pow(h,.55));
  float s=max(dot(rd,uSunDir),0.);
  c+=uSunCol*uInsc*(pow(s,4.)*.22+pow(s,18.)*.5)*exp(-h*1.2);
  float f=max(dot(normalize(rd*vec3(1.,.55,1.)),normalize(uFlash.xyz)),0.);
  c+=vec3(1.,.62,.34)*uFlash.w*pow(f,14.)*exp(-h*5.);
  return c; }`;
const FOG_PARS = /* glsl */`
#ifdef USE_FOG
varying vec3 vFogW; uniform float uFogD,uFogH;
${SKY}
vec3 fogIt(vec3 col){ vec3 d=vFogW-cameraPosition; float L=length(d); vec3 rd=d/max(L,.001);
  float hh=exp(-max(vFogW.y,0.)*uFogH); float o=L*uFogD*(.45+.75*hh); float f=1.-exp(-o*o*.6-o*.35);
  return mix(col,skyBase(vec3(rd.x,max(rd.y*.6,0.02),rd.z)),clamp(f,0.,1.)); }
#endif`;
THREE.ShaderChunk.fog_pars_vertex = '#ifdef USE_FOG\nvarying vec3 vFogW;\n#endif';
THREE.ShaderChunk.fog_vertex = `#ifdef USE_FOG
 vec4 fw=vec4(transformed,1.);
 #ifdef USE_INSTANCING
  fw=instanceMatrix*fw;
 #endif
 fw=modelMatrix*fw;
 #ifdef SWAY
  fw.xyz+=swayOff;
 #endif
 vFogW=fw.xyz;
#endif`;
THREE.ShaderChunk.fog_pars_fragment = FOG_PARS;
THREE.ShaderChunk.fog_fragment = '#ifdef USE_FOG\n gl_FragColor.rgb=fogIt(gl_FragColor.rgb);\n#endif';

// Attach shared uniforms (and an optional shader edit) to a material.
export function mat(m, edit, key = '') {
  m.fog = true;
  m.onBeforeCompile = s => { Object.assign(s.uniforms, U); if (edit) edit(s); };
  m.customProgramCacheKey = () => key + (m.defines ? Object.keys(m.defines).join() : '');
  return m;
}
// Standard material whose roughness/metalness come from a per-vertex attribute: one draw state for everything made of parts.
export function partMat(extra = {}) {
  return mat(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, ...extra }), s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aMR; varying vec3 vMR; varying vec3 vObj;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMR=aMR; vObj=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vMR; varying vec3 vObj; uniform float uWet;
      float h31(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      float gr=vn(vObj*vMR.z)*.6+vn(vObj*vMR.z*2.7)*.4; float mudy=smoothstep(.52,.78,gr); diffuseColor.rgb*=.72+.5*gr; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.055,.038),mudy*.7);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(mix(vMR.x,.85,mudy*.8)*(1.-uWet*.45),.06,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vMR.y*(1.-mudy);');
  }, 'part' + JSON.stringify(Object.keys(extra)));
}
// ---- geometry kit: coloured parts merged into one buffer ----
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
export function part(g, color, rough = .7, metal = 0, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], grain = 6) {
  g = g.index ? g.toNonIndexed() : g.clone(); if (typeof s === 'number') s = [s, s, s];
  _m.compose(V3(...p), _q.setFromEuler(_e.set(...r)), V3(...s)); g.applyMatrix4(_m);
  const n = g.attributes.position.count, c = C(color), col = new Float32Array(n * 3), mr = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col.set([c.r, c.g, c.b], i * 3); mr.set([rough, metal, grain], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('aMR', new THREE.BufferAttribute(mr, 3)); g.deleteAttribute('uv');
  return g;
}
export function merge(list) {
  if (!list.length) list = [part(new THREE.BoxGeometry(.01, .01, .01), '#000', 1, 0, [0, -40, 0])];
  const out = new THREE.BufferGeometry(), n = list.reduce((a, g) => a + g.attributes.position.count, 0);
  for (const k of Object.keys(list[0].attributes)) {
    const z = list[0].attributes[k].itemSize, a = new Float32Array(n * z); let o = 0;
    for (const g of list) { a.set(g.attributes[k].array, o); o += g.attributes[k].array.length; }
    out.setAttribute(k, new THREE.BufferAttribute(a, z));
  }
  out.computeBoundingSphere(); return out;
}
export function curveTube(pts, r0, r1, seg = 8, rad = 5) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), g = new THREE.TubeGeometry(c, seg, 1, rad, false), a = g.attributes.position, v = V3(0, 0, 0);
  for (let i = 0; i <= seg; i++) { const o = c.getPointAt(i / seg), r = lerp(r0, r1, i / seg); for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; v.fromBufferAttribute(a, k).sub(o).multiplyScalar(r).add(o); a.setXYZ(k, v.x, v.y, v.z); } }
  return g;
}
export function canvasTex(w, h, draw, srgb = true) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

// ---- sky dome ----
export function makeSky() {
  const m = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }',
    fragmentShader: `varying vec3 vD; uniform float uTime,uCloud,uStars; ${SKY}
    float h2(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
    float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
    float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
    void main(){ vec3 rd=normalize(vD); vec3 c=skyBase(rd); float s=max(dot(rd,uSunDir),0.);
      if(rd.y>.0){ vec2 p=rd.xz/(rd.y+.16); float d=fb(p*1.1+uTime*.006); float d2=fb(p*1.1+uTime*.006+uSunDir.xz*.18);
        float k=smoothstep(.62-uCloud*.42,.95-uCloud*.25,d); float lit=clamp((d-d2)*3.2+.35,0.,1.);
        vec3 cl=mix(uZen*.5+uHor*.12,uHor*.85+uSunCol*uInsc*(.12+pow(s,5.)*1.4),lit);
        c=mix(c,cl,k*smoothstep(.0,.22,rd.y)*.92);
        vec2 q=floor(rd.xz/(rd.y+.3)*140.); vec2 sf=fract(rd.xz/(rd.y+.3)*140.)-.5; float st=step(.9955,h2(q))*smoothstep(.34,.05,length(sf))*uStars*(1.-k)*smoothstep(.1,.5,rd.y); c+=vec3(.7,.78,1.)*st*(.4+.6*h2(q+3.)); }
      c+=uSunCol*uInsc*smoothstep(.9988,.9995,s)*6.*(1.-uCloud*.55)*step(0.,rd.y+.02);
      gl_FragColor=vec4(c,1.); }`,
  });
  const o = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), m); o.frustumCulled = false; o.renderOrder = -10; return o;
}

// ---- renderer + post ----
const FS_V = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }';
export class Gfx {
  constructor(canvas) {
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false });
    r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.info.autoReset = false;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.FogExp2(0x000000, .01);
    this.cam = new THREE.PerspectiveCamera(62, 1, .06, 420);
    this.sky = makeSky(); this.scene.add(this.sky);
    this.scale = 1; this.maxScale = 1; this.quality = 2; this.acc = []; this.fpsCap = 60;
    const type = r.capabilities.isWebGL2 && r.extensions.has('EXT_color_buffer_float') || r.extensions.has('EXT_color_buffer_half_float') ? THREE.HalfFloatType : THREE.UnsignedByteType;
    const o = { type, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    this.rt = new THREE.WebGLRenderTarget(4, 4, { ...o, depthBuffer: true, samples: 4 });
    this.b = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(4, 4, o)); this.ray = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, o));
    this.fsc = new THREE.Scene(); this.fcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.fsc.add(this.quad);
    const sm = (f, u) => new THREE.ShaderMaterial({ vertexShader: FS_V, fragmentShader: 'varying vec2 vUv;' + f, uniforms: u, depthTest: false, depthWrite: false });
    this.mBright = sm(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2){ vec3 s=min(texture2D(t,vUv+vec2(i,j)*px).rgb,vec3(12.)); float l=max(s.r,max(s.g,s.b)); c+=s*smoothstep(.55,1.6,l)/(1.+l*.25);} gl_FragColor=vec4(c*.25,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.mDown = sm(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=texture2D(t,vUv).rgb*4.; c+=texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+vec2(px.x,-px.y)).rgb+texture2D(t,vUv+vec2(-px.x,px.y)).rgb; gl_FragColor=vec4(c/8.,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.mUp = sm(`uniform sampler2D t; uniform vec2 px; void main(){ vec3 c=vec3(0.); c+=texture2D(t,vUv+px*vec2(-2,0)).rgb+texture2D(t,vUv+px*vec2(2,0)).rgb+texture2D(t,vUv+px*vec2(0,2)).rgb+texture2D(t,vUv+px*vec2(0,-2)).rgb; c+=2.*(texture2D(t,vUv+px).rgb+texture2D(t,vUv-px).rgb+texture2D(t,vUv+px*vec2(1,-1)).rgb+texture2D(t,vUv+px*vec2(-1,1)).rgb); gl_FragColor=vec4(c/12.,1.); }`, { t: { value: null }, px: { value: new THREE.Vector2() } });
    this.mUp.blending = THREE.AdditiveBlending; this.mUp.transparent = true;
    this.mRay = sm(`uniform sampler2D t; uniform vec2 sun; uniform float str,first,asp; void main(){ vec2 d=(sun-vUv); vec3 c=vec3(0.); float w=1.4,tw=0.; vec2 st=d*(first>.5?.045:.011); vec2 p=vUv; for(int i=0;i<18;i++){ vec3 s=min(texture2D(t,p).rgb,vec3(first>.5?1.9:99.)); if(first>.5){ float l=dot(s,vec3(.3,.5,.2)); vec2 q=(p-sun)*vec2(asp,1.); s*=smoothstep(.25,1.1,l)*exp(-dot(q,q)*13.); } c+=s*w; tw+=w; w*=.94; p+=st; } gl_FragColor=vec4(c/tw,1.); }`, { t: { value: null }, sun: { value: new THREE.Vector2() }, str: { value: 1 }, first: { value: 1 }, asp: { value: 1 } });
    this.P = { t: { value: null }, tb: { value: null }, tr: { value: null }, time: U.uTime, expo: { value: 1 }, ray: { value: .8 }, bloom: { value: .5 }, sat: { value: .62 }, tint: { value: C('#ffffff') }, lift: { value: C('#000000') }, hurt: { value: 0 }, gas: { value: 0 }, mask: { value: 0 }, fade: { value: 0 }, white: { value: 0 }, deaf: { value: 0 }, asp: { value: 1 }, res: { value: new THREE.Vector2() }, ads: { value: 0 } };
    this.mOut = sm(`uniform sampler2D t,tb,tr; uniform float time,expo,ray,bloom,sat,hurt,gas,mask,fade,white,deaf,asp,ads; uniform vec3 tint,lift; uniform vec2 res;
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec2 uv=vUv; vec2 q=(uv-.5)*vec2(asp,1.); float r=dot(q,q);
        float ab=.0006+hurt*.006+deaf*.004; vec2 dir=(uv-.5)*ab*(1.+r*4.);
        if(mask>.01){ uv+=vec2(sin(uv.y*31.+time*.7),cos(uv.x*27.))*.0009*mask; }
        vec3 c; c.r=texture2D(t,uv+dir).r; c.g=texture2D(t,uv).g; c.b=texture2D(t,uv-dir).b;
        if(deaf>.01){ vec3 bl=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.785; bl+=texture2D(t,uv+vec2(cos(a)/asp,sin(a))*.007*deaf).rgb; } c=mix(c,bl/8.,min(1.,deaf)); }
        c+=texture2D(tb,uv).rgb*bloom+texture2D(tr,uv).rgb*ray; c*=expo;
        c=mix(c,vec3(dot(c,vec3(.35,.5,.15)))*vec3(1.05,1.12,.42)+vec3(.05,.06,.008),gas*.72);
        c=aces(c*tint+lift);
        float l=dot(c,vec3(.27,.6,.13)); float red=smoothstep(.06,.4,(c.r-max(c.g,c.b))/(c.r+.06)); // the poppies keep their colour
        c=mix(vec3(l),c,mix(sat,1.0,red)); 
        c=mix(c,vec3(l*.62,l*.1,l*.08),clamp(hurt*(r*2.4+.12),0.,.85));
        c*=1.-smoothstep(.18,1.25,r)*.62;
        if(mask>.01){ vec2 e=vec2(q.x/(asp*.54),(q.y+.02)/(asp<1.?.40:.52)); float g=pow(pow(abs(e.x),3.)+pow(abs(e.y),3.),.3333)-1.; c*=mix(1.,1.-smoothstep(-.1,.05,g)*.97,mask); c+=vec3(.045,.055,.04)*mask*smoothstep(-.4,-.08,g)*(1.-smoothstep(-.08,.0,g)); }
        c=mix(c,vec3(1.,.97,.9),white);
        c*=1.-fade; c=pow(max(c,0.),vec3(1./2.2)); c+=(h(uv*res+fract(time)*91.)-.5)*.034*(1.-l*.6); gl_FragColor=vec4(c,1.); }`, this.P);
    this.sunS = V3(0, 0, 0);
    addEventListener('resize', () => this.resize()); this.resize();
  }
  setQuality(q) { this.quality = q; this.maxScale = [.62, .82, 1][q]; this.scale = Math.min(this.scale, this.maxScale); if (q === 2) this.scale = 1; this.rt.samples = q ? 4 : 0; this.rt.dispose(); this.resize(); }
  resize() {
    const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio || 1, 2), base = Math.min(dpr, Math.sqrt(2.6e6 / (w * h))), pr = base * this.scale;
    this.r.setPixelRatio(pr); this.r.setSize(w, h, false); const W = Math.max(2, Math.floor(w * pr)), H = Math.max(2, Math.floor(h * pr));
    this.rt.setSize(W, H); this.b.forEach((t, i) => t.setSize(Math.max(2, W >> (i + 2)), Math.max(2, H >> (i + 2)))); this.ray.forEach(t => t.setSize(Math.max(2, W >> 3), Math.max(2, H >> 3)));
    this.asp = w / h; this.cam.aspect = this.asp; this.cam.updateProjectionMatrix(); this.P.asp.value = this.asp; this.P.res.value.set(W, H);
  }
  adapt(ms) { // step the resolution down if frames run long, back up if there is room
    this.acc.push(ms); if (this.acc.length < 45) return; const a = this.acc.sort((x, y) => x - y)[30]; this.acc = [];
    const goal = 1000 / Math.min(this.fpsCap, 60); let s = this.scale;
    if (a > goal * 1.22) s *= .88; else if (a < goal * 1.06 && s < this.maxScale) s *= 1.06;
    s = clamp(s, .42, this.maxScale); if (Math.abs(s - this.scale) > .02) { this.scale = s; this.resize(); }
  }
  pass(m, target, clear = true) { this.quad.material = m; this.r.setRenderTarget(target); this.r.autoClear = clear; this.r.render(this.fsc, this.fcam); this.r.autoClear = true; }
  render() {
    const { r, rt, b } = this; r.info.reset(); r.setRenderTarget(rt); r.render(this.scene, this.cam);
    this.mBright.uniforms.t.value = rt.texture; this.mBright.uniforms.px.value.set(1 / rt.width, 1 / rt.height); this.pass(this.mBright, b[0]);
    for (let i = 1; i < 4; i++) { this.mDown.uniforms.t.value = b[i - 1].texture; this.mDown.uniforms.px.value.set(1 / b[i - 1].width, 1 / b[i - 1].height); this.pass(this.mDown, b[i]); }
    for (let i = 3; i > 0; i--) { this.mUp.uniforms.t.value = b[i].texture; this.mUp.uniforms.px.value.set(.7 / b[i].width, .7 / b[i].height); this.pass(this.mUp, b[i - 1], false); }
    const s = this.sunS.copy(U.uSunDir.value).multiplyScalar(100).add(this.cam.position).project(this.cam), front = this.cam.getWorldDirection(_dir).dot(U.uSunDir.value);
    const vis = smooth(0, .35, front), R = this.mRay.uniforms;
    if (vis > .01) {
      R.asp.value = this.asp; R.sun.value.set(s.x * .5 + .5, s.y * .5 + .5); R.t.value = rt.texture; R.first.value = 1; this.pass(this.mRay, this.ray[0]);
      R.t.value = this.ray[0].texture; R.first.value = 0; this.pass(this.mRay, this.ray[1]);
    }
    const rv = this.P.ray.value; this.P.ray.value = rv * vis; this.P.t.value = rt.texture; this.P.tb.value = b[0].texture; this.P.tr.value = this.ray[1].texture; this.pass(this.mOut, null); this.P.ray.value = rv;
  }
}
const _dir = V3(0, 0, 0);
