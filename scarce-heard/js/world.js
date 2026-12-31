// The ground, the poppies, and the giants' litter lying in between.
import { THREE, U, mat, partMat, part, merge, curveTube, canvasTex, rng, clamp, lerp, smooth } from './gfx.js';
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const W = 132, L = 184, CELL = .8, NX = Math.round(W / CELL) + 1, NZ = Math.round(L / CELL) + 1, TZ = 60;

// ---- wind: roots stay put, heads travel; shell blasts push outward ----
const SWAY = /* glsl */`
attribute vec4 aRoot; attribute vec2 aVar; varying vec2 vVar; varying float vHt; uniform float uTime,uGust; uniform vec2 uWind; uniform vec4 uBlast[3];
vec3 swayF(vec3 root,float hh,float ph){ float k=pow(max(hh,0.)/12.,1.6);
  float g=.45+.4*sin(uTime*.85+root.x*.06+root.z*.045)+.25*sin(uTime*2.1+ph*6.3+root.x*.2); vec2 o=uWind*g*uGust*1.1+vec2(sin(uTime*1.7+ph*20.),cos(uTime*1.3+ph*17.))*.13;
  for(int i=0;i<3;i++){ vec2 d=root.xz-uBlast[i].xy; float L=length(d)+.01; o+=d/L*uBlast[i].w*exp(-L*.07)*sin(clamp(uBlast[i].z*5.-L*.09,0.,9.))*exp(-uBlast[i].z*1.6)*5.; }
  o*=k; return vec3(o.x,-dot(o,o)*.035,o.y); }`;
function sway(s, head) {
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n#define SWAY\nvec3 swayOff;\n' + SWAY)
    .replace('#include <begin_vertex>', `#include <begin_vertex>\nvVar=aVar; vec4 iw=instanceMatrix*vec4(${head ? '0.,0.,0.' : 'position'},1.); vHt=iw.y-aRoot.y; swayOff=swayF(aRoot.xyz,vHt,aRoot.w);`)
    .replace('#include <project_vertex>', 'vec4 mvPosition=instanceMatrix*vec4(transformed,1.); mvPosition.xyz+=swayOff; mvPosition=viewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;')
    .replace('#include <worldpos_vertex>', 'vec4 worldPosition=instanceMatrix*vec4(transformed,1.); worldPosition.xyz+=swayOff;');
}
const TRANS = k => `{ vec3 Lv=normalize((viewMatrix*vec4(uSunDir,0.)).xyz); float bk=max(dot(-normal,Lv),0.); float up=.5-.5*dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz);
  outgoingLight+=diffuseColor.rgb*(uSunCol*uTrans*(bk*${k}+.05)+(uZen*1.4+uHor*.55)*up*.85); }\n#include <opaque_fragment>`;
const FRAG_U = 'varying vec2 vVar; varying float vHt; uniform float uTrans;\n';

function flowerGeo(nu, nv, centre) {
  const pos = [], uv = [], col = [], idx = [];
  const petal = (a0, wid, R, y0, cup, seed) => {
    const b = pos.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu * 2 - 1, v = j / nv, a = a0 + u * wid * (.42 + .58 * Math.sqrt(v)), e = 1 - .16 * Math.pow(Math.abs(u), 2.6);
      const cr = v * v * (Math.sin(u * 11 + seed) * .07 + Math.sin(u * 23 + seed * 3) * .035), r = R * (.06 + Math.pow(v, .85) * e) * (1 + cr * .4);
      const y = y0 + cup * Math.pow(v, 1.35) * (1 - .28 * v) + cr * R * .55 - .1 * u * u * v;
      pos.push(Math.cos(a) * r, y, Math.sin(a) * r); uv.push(u, v); col.push(1, 1, 1);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const k = b + j * (nu + 1) + i, m = k + nu + 1; idx.push(k, m, k + 1, k + 1, m, m + 1); }
  };
  petal(.2, 1.05, 2.5, -.12, 1.15, 1); petal(.2 + Math.PI, 1.05, 2.45, -.12, 1.05, 2.2); petal(.2 + Math.PI / 2, 1, 2.3, 0, 1.3, 3.1); petal(.2 - Math.PI / 2, 1, 2.35, 0, 1.25, 4.7);
  const add = (g, c) => { if (g.index) g = g.toNonIndexed(); const b = pos.length / 3, p = g.attributes.position; for (let i = 0; i < p.count; i++) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); uv.push(5, 0); col.push(...c); idx.push(b + i); } };
  if (centre) {
    add(new THREE.LatheGeometry([[0, -.2], [.2, -.15], [.3, .1], [.27, .32], [.36, .36], [0, .42]].map(p => new THREE.Vector2(...p)), 8), [.12, .16, .05]);
    for (let i = 0; i < 18; i++) { const a = i * 2.4, r = .42 + (i % 3) * .14; add(new THREE.OctahedronGeometry(.075, 0).translate(Math.cos(a) * r, .34 + (i % 4) * .07, Math.sin(a) * r), [.02, .015, .02]); }
  }
  const g = new THREE.BufferGeometry(); g.setIndex(idx); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}
function stemGeo() { const g = new THREE.CylinderGeometry(.085, .15, 1, 5, 6, true).translate(0, .5, 0); return g; }
function podGeo() { return merge([part(new THREE.LatheGeometry([[0, -.3], [.12, -.25], [.42, .1], [.44, .5], [.34, .72], [.55, .78], [.5, .86], [0, .92]].map(p => new THREE.Vector2(...p)), 9), '#6b6a48', .8)]).deleteAttribute('aMR'); }
function bladeGeo() { const p = [], ix = [], n = 5; for (let i = 0; i <= n; i++) { const v = i / n, w = .5 * (1 - v * v * .96), x = v * v * .22; p.push(-w, v, x, w, v, x); if (i < n) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const g = new THREE.BufferGeometry(); g.setIndex(ix); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g; }

function mudTextures() {
  const N = 256, r = rng(5), perm = Array.from({ length: 4096 }, () => r()), h = new Float32Array(N * N);
  const vn = (x, y, p) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), H = (u, v) => perm[(((u % p) + p) % p * 57 + ((v % p) + p) % p * 131 + p * 7) & 4095]; return lerp(lerp(H(i, j), H(i + 1, j), a), lerp(H(i, j + 1), H(i + 1, j + 1), a), b); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let s = 0, a = .5; for (let o = 0, p = 6; o < 5; o++, p *= 2) { let n = vn(x / N * p, y / N * p, p); if (o < 3) n = 1 - Math.abs(n * 2 - 1); s += a * n; a *= .52; } h[y * N + x] = s; }
  const d = new Uint8Array(N * N * 4), at = (x, y) => h[((y + N) % N) * N + (x + N) % N];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = (at(x - 1, y) - at(x + 1, y)) * 5.5, dy = (at(x, y - 1) - at(x, y + 1)) * 5.5, l = 1 / Math.hypot(dx, dy, 1), k = (y * N + x) * 4; d[k] = (dx * l * .5 + .5) * 255; d[k + 1] = (dy * l * .5 + .5) * 255; d[k + 2] = clamp(at(x, y) * 1.15 - .1) * 255; d[k + 3] = 255; }
  const t = new THREE.DataTexture(d, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

export const LOOKS = {
  dawn: { sun: [-.34, .2, -1], sunCol: '#ff9a52', sunI: 3.7, hor: '#8d6a55', zen: '#2b3340', hemi: ['#74809a', '#2e2118', 1.15], insc: 1.05, fog: .0165, fogH: .1, cloud: .55, expo: 1.18, sat: .66, ray: 1.25, bloom: .5, tint: '#fff6ea', lift: '#030203', trans: 1.5, wet: .35, gust: .6 },
  day: { sun: [.42, .5, -1], sunCol: '#ffdca8', sunI: 3.8, hor: '#8a857a', zen: '#4a5258', hemi: ['#a9b0b4', '#3a2e22', 1.15], insc: .5, fog: .019, fogH: .09, cloud: .95, expo: 1.0, sat: .5, ray: .9, bloom: .42, tint: '#fbf8ee', lift: '#030303', trans: 1.35, wet: .4, gust: .9 },
  dusk: { sun: [.5, .13, -1], sunCol: '#ff6e3a', sunI: 3.6, hor: '#6e4238', zen: '#1c2030', hemi: ['#5d6480', '#2a1c16', 1.05], insc: 1.1, fog: .019, fogH: .1, cloud: .7, expo: 1.2, sat: .62, ray: 1.2, bloom: .55, tint: '#fff2ea', lift: '#030204', trans: 1.4, wet: .4, gust: .7 },
  night: { sun: [-.5, .55, -.8], sunCol: '#9db4da', sunI: 1.9, hor: '#26303d', zen: '#0c111a', hemi: ['#56688a', '#1c1914', 1.5], insc: .42, fog: .021, fogH: .1, cloud: .5, stars: 1, expo: 1.5, sat: .5, ray: .6, bloom: .7, tint: '#eef3ff', lift: '#020304', trans: 1.1, wet: .6, gust: .8 },
  storm: { sun: [.3, .7, -.7], sunCol: '#aab6bd', sunI: 1.1, hor: '#3a4144', zen: '#1b2023', hemi: ['#7d8b92', '#26211b', 1.7], insc: .22, fog: .026, fogH: .06, cloud: 1.25, expo: 1.3, sat: .42, ray: .4, bloom: .5, tint: '#f1f6f5', lift: '#030404', trans: 1, wet: 1, gust: 1.7 },
  hole: { sun: [-.25, .4, -1], sunCol: '#9aabc8', sunI: 2.1, hor: '#28313b', zen: '#10151d', hemi: ['#6a7c9a', '#241f18', 2.3], insc: .34, fog: .024, fogH: .05, cloud: 1.05, expo: 1.75, sat: .46, ray: .8, bloom: .7, tint: '#eff3fb', lift: '#020303', trans: 1, wet: 1, gust: 1 },
  spring: { sun: [-.42, .34, -1], sunCol: '#ffcf8a', sunI: 5, hor: '#c9b59a', zen: '#5b83ad', hemi: ['#b9d0e6', '#4a4a2a', 1.35], insc: .55, fog: .0078, fogH: .1, cloud: .3, expo: .9, sat: 1.0, ray: 1.1, bloom: .4, tint: '#fffaf0', lift: '#000000', trans: 1.7, wet: .1, gust: .55 },
};

export class World {
  constructor(gfx) {
    this.g = gfx; const S = this.scene = gfx.scene; this.H = new Float32Array(NX * NZ); this.M = new Float32Array(NX * NZ); // M: how churned the ground is
    this.colliders = []; this.t = 0;
    const sun = this.sun = new THREE.DirectionalLight('#fff', 3); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); const c = sun.shadow.camera; c.left = c.bottom = -24; c.right = c.top = 24; c.near = 1; c.far = 150; sun.shadow.bias = -.0006; sun.shadow.normalBias = .05; S.add(sun, sun.target);
    this.hemi = new THREE.HemisphereLight(); S.add(this.hemi); this.fill = new THREE.DirectionalLight('#8fa0c0', .6); S.add(this.fill, this.fill.target); // cool light from behind you, so faces are never pure black
    this.pmrem = new THREE.PMREMGenerator(gfx.r); this.envScene = new THREE.Scene(); this.envSky = new THREE.Mesh(new THREE.SphereGeometry(10, 24, 16), gfx.sky.material.clone()); this.envSky.material.uniforms = U; this.envScene.add(this.envSky);
    this.envScene.add(new THREE.Mesh(new THREE.CircleGeometry(9.5, 24).rotateX(-Math.PI / 2).translate(0, -1, 0), new THREE.MeshBasicMaterial({ color: '#120d09' })));
    this.makeTerrain(); this.makePlants(); this.partMat = partMat(); this.props = new THREE.Mesh(new THREE.BufferGeometry(), this.partMat); this.props.castShadow = this.props.receiveShadow = true; this.props.frustumCulled = false; S.add(this.props);
    this.far = new THREE.Mesh(new THREE.BufferGeometry(), mat(new THREE.MeshLambertMaterial({ vertexColors: true }), null, 'far')); this.far.frustumCulled = false; S.add(this.far);
    this.paper = new THREE.Group(); S.add(this.paper);
  }
  makeTerrain() {
    const g = this.tg = new THREE.BufferGeometry(), p = new Float32Array(NX * NZ * 3), ix = [];
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const k = (j * NX + i) * 3; p[k] = i * CELL - W / 2; p[k + 2] = j * CELL - L / 2; if (i < NX - 1 && j < NZ - 1) { const a = j * NX + i; ix.push(a, a + NX, a + 1, a + 1, a + NX, a + NX + 1); } }
    g.setIndex(ix); g.setAttribute('position', new THREE.BufferAttribute(p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(NX * NZ * 3), 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aM', new THREE.BufferAttribute(this.M, 1).setUsage(THREE.DynamicDrawUsage));
    const tex = this.mud = mudTextures(); this.uGreen = { value: .4 }; this.uWL = { value: -9 };
    const m = mat(new THREE.MeshStandardMaterial({ color: '#fff', roughness: 1 }), s => {
      s.uniforms.mudT = { value: tex }; s.uniforms.uGreen = this.uGreen; s.uniforms.uWL = this.uWL;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aM; varying float vM; varying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvM=aM; vWp=position;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vM; varying vec3 vWp; uniform sampler2D mudT; uniform float uGreen,uWet,uWL,uTime; vec3 mA,mB,mC; float wetK;')
        .replace('#include <color_fragment>', `
          mA=texture2D(mudT,vWp.xz*.31).xyz; mB=texture2D(mudT,vWp.zx*.083+.37).xyz; mC=texture2D(mudT,vWp.xz*.021+.11).xyz; float steep=1.-vNormal.y;
          float big=mC.z*.6+mB.z*.4; float n=mA.z;
          vec3 mud=mix(vec3(.05,.034,.022),vec3(.17,.122,.078),n*.7+big*.35); vec3 clay=vec3(.2,.165,.125)*(.55+n*.6);
          vec3 moss=mix(vec3(.035,.05,.014),vec3(.12,.135,.035),n); moss*=mix(vec3(1.),vec3(.86,1.22,.8),smoothstep(.8,1.3,uGreen));
          float g=smoothstep(.36,.62,big+(uGreen-.5)*.9+n*.14)*(1.-vM)*uGreen*1.3; vec3 c=mix(mud,clay,smoothstep(.45,.8,vM*.8+n*.35-.1)); c=mix(c,moss,clamp(g,0.,.92));
          float shore=smoothstep(.55,.0,vWp.y-uWL); wetK=clamp(uWet*(.35+.9*smoothstep(.62,.3,n*.55+big*.45))+shore,0.,1.); c*=1.-wetK*.52; diffuseColor.rgb=c;`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.95,.2,wetK*smoothstep(.75,.25,n));')
        .replace('#include <normal_fragment_maps>', `{ vec2 nn=(mA.xy*2.-1.)*1.05+(mB.xy*2.-1.)*.85; nn*=mix(1.,.45,wetK); vec3 wn=normalize(vec3(nn.x,0.,nn.y)+inverseTransformDirection(normal,viewMatrix)); normal=normalize((viewMatrix*vec4(wn,0.)).xyz); }`);
    }, 'terrain');
    this.ground = new THREE.Mesh(g, m); this.ground.receiveShadow = true; this.ground.frustumCulled = false; this.scene.add(this.ground);
    const wm = mat(new THREE.MeshStandardMaterial({ color: '#0d0d0a', roughness: .07, metalness: 0, transparent: true, opacity: .93, envMapIntensity: 1.6 }), s => {
      s.uniforms.mudT = { value: tex }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vWp; uniform sampler2D mudT; uniform float uTime,uWet;
        float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5); }
        vec2 drops(vec2 p){ vec2 o=vec2(0.); for(int k=0;k<2;k++){ vec2 q=p*(k==0?.8:1.3)+float(k)*7.3; vec2 c=floor(q); vec2 f=fract(q)-.5; float s=h2(c+float(k)); float t=fract(uTime*.9+s); vec2 off=(vec2(h2(c+3.1+floor(uTime*.9+s)),h2(c+8.7+floor(uTime*.9+s)))-.5)*.5; vec2 d=f-off; float r=length(d); float w=sin((r-t*.45)*42.)*exp(-abs(r-t*.45)*16.)*(1.-t); o+=d/(r+.01)*w; } return o; }`)
        .replace('#include <normal_fragment_maps>', '{ vec2 a=texture2D(mudT,vWp.xz*.09+uTime*.008).xy-.5, b=texture2D(mudT,vWp.zx*.13-uTime*.011).xy-.5; vec2 nn=(a+b)*.16+drops(vWp.xz)*.34*smoothstep(.55,1.,uWet); normal=normalize((viewMatrix*vec4(normalize(vec3(nn.x,1.,nn.y)),0.)).xyz); }');
    }, 'water');
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(W + 60, L + 60).rotateX(-Math.PI / 2), wm); this.water.receiveShadow = true; this.scene.add(this.water);
  }
  makePlants() {
    const S = this.scene, dep = head => { const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); d.onBeforeCompile = s => { Object.assign(s.uniforms, U); sway(s, head); }; d.customProgramCacheKey = () => 'dep' + head; return d; };
    const inst = (g, m, n, head, shadow) => {
      const o = new THREE.InstancedMesh(g, m, n); g.setAttribute('aRoot', new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('aVar', new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2).setUsage(THREE.DynamicDrawUsage));
      o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); o.frustumCulled = false; o.count = 0; o.receiveShadow = true; o.castShadow = shadow; if (shadow) o.customDepthMaterial = dep(head); S.add(o); return o;
    };
    const petalM = mat(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .62, side: THREE.DoubleSide, envMapIntensity: .7 }), s => {
      sway(s, true); s.vertexShader = s.vertexShader.replace('varying vec2 vVar;', 'varying vec2 vVar; varying vec2 vP;').replace('vVar=aVar;', 'vVar=aVar; vP=uv;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_U + 'varying vec2 vP;')
        .replace('#include <color_fragment>', `#include <color_fragment>\n if(vP.x<2.){ vec3 red=mix(vec3(.60,.05,.022),vec3(.40,.018,.022),vVar.x); float ve=.5+.5*sin(vP.x*44.+sin(vP.y*7.)*1.6); float v2=.5+.5*sin(vP.x*17.+vP.y*5.+vVar.x*9.); red*=.5+.34*pow(ve,1.6)*vP.y+.22*v2*vP.y+.32*vP.y*vP.y; red.gb+=.016*vP.y*vP.y*ve; float bl=1.-smoothstep(.16,.36,vP.y+abs(vP.x)*.12); red=mix(red,vec3(.012,.004,.01),bl*.93); red=mix(red,vec3(.16,.05,.03),vVar.y*.75); diffuseColor.rgb=red; }`)
        .replace('#include <opaque_fragment>', TRANS('1.25'));
    }, 'petal');
    const greenM = mat(new THREE.MeshStandardMaterial({ roughness: .75, side: THREE.DoubleSide }), s => {
      sway(s, false); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_U).replace('#include <color_fragment>', 'vec3 gc=mix(vec3(.075,.105,.026),vec3(.2,.165,.075),vVar.x); gc=mix(gc,vec3(.035,.028,.02),vVar.y); diffuseColor.rgb=gc*(.28+.72*smoothstep(0.,4.5,vHt));').replace('#include <opaque_fragment>', TRANS('.75'));
    }, 'green');
    const podM = mat(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), s => { sway(s, true); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FRAG_U); }, 'pod');
    this.fHi = inst(flowerGeo(8, 6, true), petalM, 120, true, true); this.fLo = inst(flowerGeo(4, 3, false), petalM, 1500, true, true); this.stem = inst(stemGeo(), greenM, 1700, false, true); this.pod = inst(podGeo(), podM, 700, true, true); this.blade = inst(bladeGeo(), greenM, 2400, false, false);
    const pm = mat(new THREE.MeshStandardMaterial({ roughness: .6, side: THREE.DoubleSide }), s => { s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTrans;').replace('#include <opaque_fragment>', TRANS('.3')); }, 'loose'), pg = new THREE.PlaneGeometry(2, 2, 6, 6).rotateX(-Math.PI / 2), a = pg.attributes.position;
    for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); const X = x * Math.sqrt(1 - z * z / 2) * (.82 + .2 * z), Z = z * Math.sqrt(1 - x * x / 2) * .82; a.setXYZ(i, X, .26 * X * X + .14 * Z * Z + .035 * Math.sin(X * 11 + z) - .04, Z); } pg.computeVertexNormals(); this.petalGeo = pg; this.looseMat = pm;
    this.fallen = new THREE.InstancedMesh(pg, pm, 900); this.fallen.receiveShadow = true; this.fallen.frustumCulled = false; this.fallenN = 0; S.add(this.fallen);
    this.clod = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), mat(new THREE.MeshStandardMaterial({ color: '#3a2a1c', roughness: .85, flatShading: true }), null, 'clod'), 700); this.clod.castShadow = this.clod.receiveShadow = true; this.clod.frustumCulled = false; S.add(this.clod);
  }
  // ---- height field ----
  h(x, z) { const u = clamp((x + W / 2) / CELL, 0, NX - 1.001), v = clamp((z + L / 2) / CELL, 0, NZ - 1.001), i = u | 0, j = v | 0, f = u - i, g = v - j, k = j * NX + i, H = this.H; return lerp(lerp(H[k], H[k + 1], f), lerp(H[k + NX], H[k + NX + 1], f), g); }
  slope(x, z) { return V3((this.h(x - .5, z) - this.h(x + .5, z)), 1, (this.h(x, z - .5) - this.h(x, z + .5))); }
  tz(x, home = 1) { return home * (TZ + 2.1 * Math.sin(x * .15 + (home > 0 ? 0 : 2))); }
  sync(i0 = 0, i1 = NX - 1, j0 = 0, j1 = NZ - 1) {
    const p = this.tg.attributes.position, n = this.tg.attributes.normal, H = this.H; i0 = Math.max(0, i0); j0 = Math.max(0, j0); i1 = Math.min(NX - 1, i1); j1 = Math.min(NZ - 1, j1);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const k = j * NX + i, l = H[i ? k - 1 : k], r = H[i < NX - 1 ? k + 1 : k], u = H[j ? k - NX : k], d = H[j < NZ - 1 ? k + NX : k], a = l - r, b = u - d, q = 1 / Math.hypot(a, 2 * CELL, b);
      p.array[k * 3 + 1] = H[k]; n.array[k * 3] = a * q; n.array[k * 3 + 1] = 2 * CELL * q; n.array[k * 3 + 2] = b * q;
    }
    for (const at of [p, n]) { at.clearUpdateRanges(); if (j0 || j1 < NZ - 1) at.addUpdateRange(j0 * NX * 3, (j1 - j0 + 1) * NX * 3); at.needsUpdate = true; } const m = this.tg.attributes.aM; m.needsUpdate = true;
  }
  dig(x, z, r, dp, live) {
    const i0 = Math.floor((x - r * 1.8 + W / 2) / CELL), i1 = Math.ceil((x + r * 1.8 + W / 2) / CELL), j0 = Math.floor((z - r * 1.8 + L / 2) / CELL), j1 = Math.ceil((z + r * 1.8 + L / 2) / CELL);
    for (let j = Math.max(0, j0); j <= Math.min(NZ - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(NX - 1, i1); i++) {
      const dx = i * CELL - W / 2 - x, dz = j * CELL - L / 2 - z, a = Math.atan2(dz, dx), d = Math.hypot(dx, dz) / (r * (1 + .09 * Math.sin(a * 3 + x) + .06 * Math.sin(a * 7 + z))), k = j * NX + i; if (d > 1.8) continue;
      const bowl = d < 1 ? -(1 - Math.pow(d, 2.2)) : 0, rim = Math.exp(-Math.pow((d - 1.1) / .28, 2)) * .27; this.H[k] = Math.max(this.H[k] + (bowl + rim) * dp, -5.5); this.M[k] = Math.max(this.M[k], smooth(1.75, .9, d));
    }
    if (live) this.sync(i0, i1, j0, j1);
  }
  // ---- build one place ----
  build(o) {
    const r = this.r = rng(o.seed || 1), H = this.H; this.o = o; this.colliders.length = 0; this.spots = []; this.lanterns = [];
    const pr = Array.from({ length: 1024 }, () => r()), vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, a = f * f * (3 - 2 * f), b = g * g * (3 - 2 * g), q = (u, v) => pr[(u * 73 + v * 179 + 5000) & 1023]; return lerp(lerp(q(i, j), q(i + 1, j), a), lerp(q(i, j + 1), q(i + 1, j + 1), a), b); }; this.vn = vn;
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { const x = i * CELL, z = j * CELL; H[j * NX + i] = (vn(x * .045, z * .045) - .5) * 3 + (vn(x * .13, z * .13) - .5) * 1.1 + (vn(x * .4, z * .4) - .5) * .3; this.M[j * NX + i] = .12 * vn(x * .1, z * .1); }
    const cr = this.craters = [];
    if (o.hole) { cr.push({ x: 0, z: 0, r: 15 }); this.dig(0, 0, 15, 7.5); }
    for (let n = 0; n < (o.craters ?? 40); n++) { let x, z, R, t = 0; do { x = r(-58, 58); z = r(-46, 46); R = r(3, 5) + Math.pow(r(), 2.4) * 8; } while (t++ < 12 && (cr.some(c => Math.hypot(c.x - x, c.z - z) < (c.r + R) * .8) || (o.hole && Math.hypot(x, z) < 26 + R))); cr.push({ x, z, r: R }); this.dig(x, z, R, R * .36); }
    if (!o.noTrench) for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
      const x = i * CELL - W / 2, z = j * CELL - L / 2, s = z > 0 ? 1 : -1; if (Math.abs(z) < 48) continue; const f = (this.tz(x, s) - z) * s, k = j * NX + i, b = lerp(H[k], .02 + .08 * Math.sin(x * .3), smooth(9, 4, Math.abs(f)));
      let y = b; if (f > -1.9 && f < 2) y = f > .75 ? -.36 : -1.38; else if (f >= 2 && f < 4.2) y = b + .16 * Math.sin((f - 2) / 2.2 * Math.PI) + .05; else if (f <= -1.9 && f > -4) y = b + .3 * Math.sin((-1.9 - f) / 2.1 * Math.PI);
      H[k] = y; if (Math.abs(f) < 5) this.M[k] = Math.max(this.M[k], smooth(5, 2.5, Math.abs(f)));
    }
    if (o.spring) for (let i = 0; i < this.M.length; i++) this.M[i] *= .12;
    this.sync(); this.setWater(o.water ?? -1.75); this.uGreen.value = o.green ?? .45; this.look(o.look || 'dawn'); this.plant(o); this.litter(o); this.horizon(o); this.lastV = null; this.refresh(this.g.cam, true);
  }
  setWater(y) { this.wl = y; this.water.position.y = y; this.uWL.value = y; }
  look(name, blend) {
    const K = typeof name === 'string' ? LOOKS[name] : name, P = this.g.P; this.K = K; this.sunBase = V3(...K.sun).normalize(); U.uSunDir.value.copy(this.sunBase); U.uSunCol.value.set(K.sunCol); this.sun.color.set(K.sunCol); this.sun.intensity = this.sunI = K.sunI;
    U.uHor.value.set(K.hor); U.uZen.value.set(K.zen); this.hemi.color.set(K.hemi[0]); this.hemi.groundColor.set(K.hemi[1]); this.hemi.intensity = K.hemi[2]; this.fill.color.set(K.hemi[0]); this.fill.intensity = K.fill ?? .9; U.uInsc.value = K.insc; U.uFogD.value = K.fog; U.uFogH.value = K.fogH; U.uCloud.value = K.cloud; U.uStars.value = K.stars || 0; U.uTrans.value = K.trans; U.uWet.value = K.wet; U.uGust.value = this.gust = K.gust;
    P.expo.value = this.expo = K.expo; P.sat.value = K.sat; P.ray.value = K.ray; P.bloom.value = K.bloom; P.tint.value.set(K.tint); P.lift.value.set(K.lift);
    if (!blend) { this.envRT?.dispose(); this.envRT = this.pmrem.fromScene(this.envScene, .02, .1, 50); this.scene.environment = this.envRT.texture; } this.scene.environmentIntensity = .75; this.flareOn = false;
  }
  plant(o) {
    const r = this.r, P = this.poppies = [], n = o.poppies ?? 1100, bloom = o.bloom ?? 1, clear = (x, z, m = 0) => { if (!o.noTrench && Math.abs(Math.abs(z) - TZ - 0) < 7 + m && Math.abs((this.tz(x, Math.sign(z)) - z)) < 4.6 + m) return false; for (const c of this.craters) if (Math.hypot(c.x - x, c.z - z) < c.r * (o.spring ? .22 : .86 + m * .02)) return false; return true; };
    for (let i = 0, t = 0; i < n && t < n * 9; t++) {
      const x = r(-W / 2 + 2, W / 2 - 2), z = r(-L / 2 + 2, L / 2 - 2), d = this.vn(x * .07 + 40, z * .07 + 9); if (r() > smooth(.22, .62, d) + .12 || !clear(x, z)) continue; i++;
      const q = r(), has = r() < bloom, h = r(8.5, 15.5) * (o.tall || 1), a = r(6.283), lean = Math.pow(r(), 2) * .34 + .03; P.push({ x, z, y: this.h(x, z) - .15, h, lx: Math.cos(a) * lean, lz: Math.sin(a) * lean, ph: r(), hue: r(), wi: (1 - bloom) * r() * .8, kind: has ? (q < .07 ? 2 : 0) : 1, s: r(.78, 1.22), ty: r(6.283), tilt: r(.1, .55), fall: 0, fx: 0, fz: 0, d: 0 });
    }
    const B = this.blades = [], nb = o.blades ?? 4200;
    for (let i = 0, t = 0; i < nb && t < nb * 6; t++) { const x = r(-W / 2 + 1, W / 2 - 1), z = r(-L / 2 + 1, L / 2 - 1), d = this.vn(x * .11 + 3, z * .11 + 70); if (r() > smooth(.35, .7, d) || !clear(x, z, .5)) continue; const m = 2 + (r(5) | 0); for (let k = 0; k < m; k++, i++) { const X = x + r(-.9, .9), Z = z + r(-.9, .9); B.push({ x: X, z: Z, y: this.h(X, Z) - .1, h: r(1.6, 5.4) * (o.tall || 1), w: r(.1, .24), a: r(6.283), t: r(.05, .5), ph: r(), hue: r(), wi: r() * (o.dead ?? .4), d: 0 }); } }
    const q = new THREE.Quaternion(), e = new THREE.Euler(), m = new THREE.Matrix4(), v = V3(), sc = V3(); this.fallenN = 0;
    const nf = Math.floor((o.fallen ?? 320)); for (let i = 0; i < nf; i++) { const p = P.length ? P[(r() * P.length) | 0] : { x: 0, z: 0 }; this.dropPetal(p.x + r(-7, 7), p.z + r(-7, 7), r); }
    for (let i = 0; i < 700; i++) { const x = r(-W / 2, W / 2), z = r(-L / 2, L / 2), s = Math.pow(r(), 3) * .42 + .06; m.compose(v.set(x, this.h(x, z) + s * .2, z), q.setFromEuler(e.set(r(6), r(6), r(6))), sc.set(s, s * r(.6, 1), s * r(.7, 1.2))); this.clod.setMatrixAt(i, m); } this.clod.instanceMatrix.needsUpdate = true;
  }
  dropPetal(x, z, r = Math.random) {
    const m = new THREE.Matrix4(), i = this.fallenN % 900, rr = (a, b) => a + (b - a) * r(), h = this.h(x, z), y = Math.max(h, this.wl) + .07, s = rr(.5, 1.05); if (r === Math.random) r = () => Math.random();
    const n = h > this.wl ? this.slope(x, z).normalize() : V3(0, 1, 0), q = new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), n).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(rr(-.2, .2), rr(0, 6.28), rr(-.2, .2))));
    this.fallen.setMatrixAt(i, m.compose(V3(x, y, z), q, V3(s, s, s))); this.fallen.setColorAt(i, new THREE.Color().setRGB(rr(.22, .46), rr(.012, .035), rr(.01, .022))); this.fallenN++; this.fallen.count = Math.min(900, this.fallenN); this.fallen.instanceMatrix.needsUpdate = true; this.fallen.instanceColor.needsUpdate = true;
  }
  // Poppies nearest the eye get the full flower; everything past the smoke is skipped.
  refresh(cam, force) {
    const c = cam.position, f = cam.getWorldDirection(this._f || (this._f = V3())), lv = this.lastV; if (!force && lv && Math.hypot(lv[0] - c.x, lv[1] - c.z) < 1.6 && lv[2] * f.x + lv[3] * f.z > .985 && !this.dirty) return;
    this.lastV = [c.x, c.z, f.x, f.z]; this.dirty = false; const far = this.viewDist || 78, m = _m, q = _q, q2 = _q2, v = _v, s = _s, up = _up, low = this.g.quality === 0;
    const fl = Math.hypot(f.x, f.z) || 1, fx = f.x / fl, fz = f.z / fl, vis = []; for (const p of this.poppies) { const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz); p.d = d; if (d < far && (d < 17 || dx * fx + dz * fz > d * .28 - 3)) vis.push(p); } vis.sort((a, b) => a.d - b.d);
    const N = { hi: 0, lo: 0, st: 0, po: 0, bl: 0 }, put = (o, i, mt, p) => { o.setMatrixAt(i, mt); o.geometry.attributes.aRoot.array.set([p.x, p.y, p.z, p.ph], i * 4); o.geometry.attributes.aVar.array.set([p.hue, p.wi], i * 2); };
    for (const p of vis) {
      const k = 1 - p.fall, lx = p.lx + p.fall * p.fx, lz = p.lz + p.fall * p.fz, ln = V_.set(lx * p.h, p.h * (1 - p.fall * .93), lz * p.h), len = ln.length(); q.setFromUnitVectors(up, v.copy(ln).normalize());
      if (N.st < 1700) put(this.stem, N.st++, m.compose(v.set(p.x, p.y, p.z), q, s.set(1, len, 1)), p);
      if (p.lost) continue; v.set(p.x + ln.x, p.y + ln.y, p.z + ln.z); q2.setFromEuler(_e.set(p.tilt * Math.cos(p.ty), p.ty, p.tilt * Math.sin(p.ty))); q.multiply(q2);
      if (p.kind === 0) { const S = p.s * lerp(1, .8, p.fall); m.compose(v, q, s.set(S, S * (p.ph * .5 + .75), S)); if (p.d < (low ? 11 : 19) && N.hi < 120) put(this.fHi, N.hi++, m, p); else if (N.lo < 1500) put(this.fLo, N.lo++, m, p); }
      else if (N.po < 700) { const S = p.kind === 2 ? .8 : 1; put(this.pod, N.po++, m.compose(v, q, s.set(S, S * 1.1, S)), p); }
    }
    const gd = low ? 24 : 38; for (const b of this.blades) { const dx = b.x - c.x, dz = b.z - c.z, d = Math.hypot(dx, dz); if (d > gd || b.lost || (d > 6 && dx * fx + dz * fz < 0)) continue; if (N.bl >= 2400) break; q.setFromEuler(_e.set(b.t, b.a, 0, 'YXZ')); put(this.blade, N.bl++, m.compose(v.set(b.x, b.y, b.z), q, s.set(b.w, b.h, b.h)), b); }
    for (const [o, n] of [[this.fHi, N.hi], [this.fLo, N.lo], [this.stem, N.st], [this.pod, N.po], [this.blade, N.bl]]) { o.count = n; for (const a of [o.instanceMatrix, o.geometry.attributes.aRoot, o.geometry.attributes.aVar]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } } this.counts = N;
  }
  flatten(x, z, r) { let n = 0; for (const p of this.poppies) { const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz); if (d > r * 2.1 || p.fall > .6) continue; const a = 1 / (d + .1), ff = d < r * 1.25 ? 1 : .25 + .5 * (1 - (d - r * 1.25) / (r * .85)); p.fx = dx * a; p.fz = dz * a; p.fallTo = ff; if (d < r * .9) p.lost = true; n++; } for (const b of this.blades) if (Math.hypot(b.x - x, b.z - z) < r * 1.1) b.lost = true; this.falling = 1; return n; }
  covered(x, z, r = 3) { for (const p of this.poppies) if (p.fall < .3 && !p.lost && Math.abs(p.x - x) < r && Math.abs(p.z - z) < r) return true; return false; }
  tick(dt, focus) {
    this.t += dt; for (const b of U.uBlast.value) if (b.w) { b.z += dt; if (b.z > 4) b.w = 0; }
    if (this.falling) { this.falling = 0; for (const p of this.poppies) if (p.fallTo && p.fall < p.fallTo) { p.fall = Math.min(p.fallTo, p.fall + dt * (1.2 + p.fall * 4)); this.falling = 1; } this.dirty = true; }
    const s = this.sun, D = U.uSunDir.value, q = 48 / 1536; s.target.position.set(Math.round(focus.x / q) * q, focus.y, Math.round(focus.z / q) * q); s.position.copy(s.target.position).addScaledVector(D, 75); this.fill.target.position.copy(focus); this.fill.position.set(focus.x - D.x * 30 + 12, focus.y + 22, focus.z - D.z * 30);
  }
  // ---- the giants' things ----
  litter(o) {
    const G = [], r = this.r, col = this.colliders, side = o.side, Y = Math.PI, at = (x, z) => this.h(x, z);
    const place = (list, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { const m = new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), V3(s, s, s)); for (const g of list) G.push(g.clone().applyMatrix4(m)); };
    const spot = (z0, z1, R, tries = 30) => { for (let i = 0; i < tries; i++) { const x = r(-52, 52), z = r(z0, z1); if (this.craters.every(c => Math.hypot(c.x - x, c.z - z) > c.r + R * .4) && col.every(c => Math.hypot(c.x - x, c.z - z) > c.r + R + 3)) return [x, z]; } return [r(-52, 52), r(z0, z1)]; };
    const solid = (x, z, R, h) => col.push({ x, z, r: R, top: at(x, z) + h });
    if (!o.noTrench) this.trenchKit(place, solid, side, o);
    if (o.spring) { this.springKit(place, o); }
    if (!o.hole && !o.spring) {
      const wireZ = [-27, 27];
      if (!o.noWire) for (const wz of wireZ) for (let row = 0; row < 2; row++) { let pv = null; for (let x = -60; x <= 60; x += r(11, 15)) { const z = wz + row * 5 + r(-1.6, 1.6), y = at(x, z), tl = r(-.12, .12), h = r(6.5, 8.5), gap = Math.abs(x) < 7; if (gap) { pv = null; continue; }
        place(GK.picket(h), x, y - .3, z, tl, r(6), tl); solid(x, z, .35, h); if (pv && r() > .12) for (const k of [.32, .62, .93]) { const a = [pv[0], pv[1] + pv[3] * k, pv[2]], b = [x, y + h * k, z], sag = r(.5, 2.2), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - sag, (a[2] + b[2]) / 2 + r(-1, 1)]; G.push(...GK.wire([a, mid, b], r)); } pv = [x, y, z, h]; } }
      for (let i = 0; i < 13; i++) { const [x, z] = spot(-44, 44, 3), a = r(Y * 2); place(GK.cartridge(), x, at(x, z) + .5, z, 0, a, Y / 2 + r(-.08, .08)); for (const k of [-1.7, 0, 1.7]) solid(x - Math.sin(a + Y / 2) * 0 + Math.cos(a) * k, z - Math.sin(a) * k, .85, 1.15); }
      for (const [k, R, h, z0, z1] of [['brodie', 5, 3.2, 5, 40], ['stahl', 5, 3.6, -40, -5], ['boot', 4, 6, -30, 30], ['watch', 3, 1.4, -22, 22], ['dud', 3.2, 3.4, -36, 36], ['mug', 2.6, 4, -30, 30]]) { const [x, z] = spot(z0, z1, R); place(GK[k](), x, at(x, z), z, r(-.12, .12), r(Y * 2), r(-.12, .12)); if (k === 'boot' || k === 'dud') { const a = 0; solid(x, z, R * .6, h); } else solid(x, z, R * .92, h); this.spots.push({ k, x, z }); }
      // one rifle, bayonet down, helmet on top. Nobody has come back for it.
      const [mx, mz] = [r(-14, 14), r(-6, 6)]; place(GK.marker(side), mx, at(mx, mz) - .5, mz, .05, r(Y * 2), .06); solid(mx, mz, .7, 20); this.marker = { x: mx, z: mz };
    }
    const m = merge(G); this.props.geometry.dispose(); this.props.geometry = m;
    // paper: a letter and a photograph
    this.paper.clear(); if (!o.hole && !o.spring) { const [x, z] = spot(-20, 38, 3); const p = new THREE.Mesh(GK.sheet(), GK.letterMat()); p.position.set(x, at(x, z) + .22, z); p.quaternion.setFromUnitVectors(V3(0, 1, 0), this.slope(x, z).normalize()); p.rotateY(r(6)); p.receiveShadow = p.castShadow = true; this.paper.add(p); }
  }
  trenchKit(place, solid, side, o) {
    const r = this.r;
    for (const s of [1, -1]) {
      for (let x = -62; x <= 62; x += .98) { const z = this.tz(x, s), y = .42 + this.h(x, z - 3 * s) * .4; for (let k = 0; k < 2; k++) if (r() > .04 + k * .84) place(GK.bag(r), x + r(-.1, .1) + k * .5, this.h(x, z - 2.9 * s) + .16 + k * .36, z - (2.75 + r(-.12, .12)) * s, r(-.12, .12), r(-.2, .2), r(-.1, .1)); }
      for (let x = -61; x <= 61; x += 2.6) { const z = this.tz(x, s); place(GK.match(1.9, r), x, -1.45, z - 1.98 * s, r(-.05, .05), 0, r(-.06, .06)); place(GK.match(1.9, r), x + 1, -1.45, z + 1.9 * s, r(-.05, .05), 0, r(-.06, .06)); for (let k = 0; k < 3; k++) place([part(new THREE.BoxGeometry(2.62, .16, .07), k % 2 ? '#5a4630' : '#4a3a29', .85, 0, [0, 0, 0], [0, 0, 0], 1, 5)], x + 1.3, -1.15 + k * .3, z - 1.9 * s, 0, Math.atan2(-(this.tz(x + 2.6, s) - z), 2.6), r(-.03, .03)); }
      for (let x = -60; x <= 60; x += .62) if (r() > .08) { const z = this.tz(x, s) + .45 * s; place([part(new THREE.BoxGeometry(.5, .07, 1.7), '#584731', .8, 0, [0, 0, 0], [0, 0, 0], 1, 5)], x, -1.3, z, r(-.03, .03), r(-.05, .05), r(-.05, .05)); }
    }
    for (const x of [-34, -17, 1.5, 19, 36]) { const z = this.tz(x) + 1.55; place(GK.lantern(), x, -.3, z, 0, 0, 0); this.lanterns.push(V3(x, -.05, z)); }
    const px = 9, pz = this.tz(px) + 1.1; place(GK.crate(side), px, -1.32, pz, 0, .1, 0); this.crate = V3(px, -.7, pz); solid(px, pz + .2, .55, -.4);
    const tx = -24, tz = this.tz(tx) + 5.4; place(GK.tin(side), tx, this.h(tx, tz) - .4, tz, 0, .06, 0); for (const k of [-3, 0, 3]) solid(tx + k, tz, 2.4, 3.4);
    const gx = -6, gz = this.tz(gx) - 2.35; this.mgPos = V3(gx, this.h(gx, gz) + .28, gz); this.h0 = this.h(gx, gz);
  }
  springKit(place) { const r = this.r; for (let i = 0; i < 9; i++) { const a = r(6.28), d = r(24, 55); place(GK.cartridge(), Math.cos(a) * d, this.h(Math.cos(a) * d, Math.sin(a) * d) + .3, Math.sin(a) * d, 0, r(6), Math.PI / 2 + .1); } }
  horizon(o) {
    const G = [], r = this.r, B = '#17130f';
    const add = (g, p, ro = [0, 0, 0], s = 1) => G.push(part(g, B, 1, 0, p, ro, s));
    if (!o.spring) {
      for (let i = 0; i < 64; i++) { const a = r(6.283), d = r(92, 150), x = Math.cos(a) * d, z = Math.sin(a) * d * 1.15, h = r(14, 52), t = r(-.1, .1); add(new THREE.CylinderGeometry(r(.3, 1.1), r(1.4, 2.8), h, 6, 1), [x, h / 2 - 3, z], [t, 0, r(-.12, .12)]); for (let k = 0; k < r(4); k++) { const y = h * r(.45, .95), l = r(4, 14), b = r(6.28); add(new THREE.CylinderGeometry(.12, .5, l, 4), [x + Math.cos(b) * l * .4, y + l * .3, z + Math.sin(b) * l * .4], [Math.sin(b) * .9, 0, -Math.cos(b) * .9]); } }
      const c = (x, z, s, t) => { add(new THREE.BoxGeometry(1.5, 30, 1), [x, 12 * s, z], [0, 0, t], s); add(new THREE.BoxGeometry(12, 1.6, 1), [x - Math.sin(t) * 7 * s, 20 * s, z], [0, 0, t], s); };
      for (let k = 0; k < 3; k++) for (let i = -4; i <= 4; i++) c(i * 17 + (k % 2) * 8, 84 + k * 15, .8, r(-.07, .07));
      // a tank, drowned to the sponsons
      const T = new THREE.Shape(); [[-30, 0], [-34, 8], [-26, 19], [22, 21], [34, 17], [30, 2], [20, -4], [-22, -4]].forEach((p, i) => i ? T.lineTo(...p) : T.moveTo(...p)); const tk = new THREE.ExtrudeGeometry(T, { depth: 20, bevelEnabled: false }), tx = r() > .5 ? 62 : -62; add(tk, [tx, -3, -96], [.12, .7, .09], .8); add(new THREE.BoxGeometry(18, 9, 12), [tx + 4, 16, -90], [.12, .7, .09], .8); add(new THREE.CylinderGeometry(1.1, 1.1, 16, 6), [tx, 7, -76], [1.3, .7, 0], .8);
    } else for (let i = 0; i < 40; i++) { const a = r(6.283), d = r(90, 140), h = r(20, 50); add(new THREE.CylinderGeometry(.8, 2.6, h, 6), [Math.cos(a) * d, h / 2 - 3, Math.sin(a) * d], [r(-.1, .1), 0, r(-.1, .1)]); for (let k = 0; k < 3; k++) add(new THREE.IcosahedronGeometry(r(4, 7), 1), [Math.cos(a) * d + r(-6, 6), h * .8 + r(-6, 6), Math.sin(a) * d + r(-6, 6)]); }
    this.far.geometry.dispose(); this.far.geometry = merge(G);
  }
}
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = V3(), V_ = V3(), _s = V3(), _up = V3(0, 1, 0), _e = new THREE.Euler();

// Builders for the objects. Each returns a list of coloured parts at the origin.
const memo = {}, once = (k, f) => memo[k] || (memo[k] = f()), cyl = (a, b, h, n = 12, o = false) => new THREE.CylinderGeometry(a, b, h, n, 1, o), lathe = (p, n = 24) => new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), n);
export const GK = {
  picket: h => once('pk' + h.toFixed(1), () => { const p = []; for (let i = 0; i <= 26; i++) { const t = i / 26, coil = (t > .28 && t < .36) || (t > .58 && t < .66) || t > .92 ? .42 : .04; p.push([Math.cos(t * 60) * coil, t * h, Math.sin(t * 60) * coil]); } return [part(curveTube(p, .15, .13, 60, 5), '#4a3226', .75, .55, [0, 0, 0], [0, 0, 0], 1, 3)]; }),
  wire: (pts, r) => { const c = new THREE.CatmullRomCurve3(pts.map(p => V3(...p))), n = Math.max(6, Math.round(c.getLength() / 1.6)), out = [part(new THREE.TubeGeometry(c, n, .065, 4), '#47352b', .6, .7, [0, 0, 0], [0, 0, 0], 1, 3)]; for (let i = 1; i < n; i += 1.7) { const p = c.getPointAt(i / n), a = r(3); for (const k of [0, 1.7]) out.push(part(new THREE.CylinderGeometry(.008, .045, .75, 3), '#5a4a40', .5, .8, [p.x, p.y, p.z], [a + k, a, k * .6 + a])); } return out; },
  cartridge: () => once('ct', () => [part(lathe([[0, 0], [.86, 0], [.86, .16], [.7, .2], [.7, .34], [.82, .42], [.78, 4.2], [.56, 4.7], [.55, 5.4], [.48, 5.4], [.48, 1], [0, 1]], 18), '#b07a32', .28, .95, [0, -2.7, 0], [0, 0, 0], 1, 2)]),
  brodie: () => once('br', () => [part(lathe([[0, 3.5], [1.4, 3.4], [2.8, 2.8], [3.5, 1.6], [3.75, .5], [5.4, -.1], [5.5, 0], [3.9, .66], [3.6, 1.75], [2.8, 2.95], [1.4, 3.55], [0, 3.65]], 30), '#4c4a33', .72, .5, [0, -.4, 0], [.35, 0, .1], 1, 1.6)]),
  stahl: () => once('sh', () => { const g = lathe([[0, 4.3], [1.5, 4.15], [2.9, 3.4], [3.7, 1.8], [3.9, .4], [4.5, -.8], [4.6, -.7], [4.1, .5], [3.85, 1.9], [3, 3.55], [1.5, 4.3], [0, 4.45]], 30), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const z = a.getZ(i), y = a.getY(i); if (y < .6) a.setY(i, y + (z > 0 ? z * .16 : -Math.abs(z) * .12)); a.setZ(i, z * 1.14); } g.computeVertexNormals(); return [part(g, '#4b4f47', .7, .5, [0, -.3, 0], [-.3, 0, .16], 1, 1.6), part(cyl(.25, .25, .7), '#3a3d38', .6, .6, [3.8, 2, 0], [0, 0, 1.57]), part(cyl(.25, .25, .7), '#3a3d38', .6, .6, [-3.8, 2.4, 0], [0, 0, 1.57])]; }),
  boot: () => once('bt', () => { const s = new THREE.Shape(); [[-3.4, 0], [-3.5, 1.4], [-3.2, 3.4], [-3.3, 7.4], [.5, 7.6], [.7, 4.6], [2.4, 3.3], [5.2, 2.6], [6.2, 1.5], [6, .1]].forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); const g = new THREE.ExtrudeGeometry(s, { depth: 1.9, bevelEnabled: true, bevelThickness: .8, bevelSize: .6, bevelSegments: 4 }); return [part(g, '#2b1d13', .55, .05, [0, .3, -1], [0, 0, 0], 1, 2), part(new THREE.BoxGeometry(9.6, .5, 3.7), '#191009', .8, 0, [1.3, -.15, 0]), part(new THREE.BoxGeometry(2.8, .8, 3.5), '#191009', .8, 0, [-2.1, -.5, 0]), part(cyl(1.55, 1.7, .2, 16), '#060403', 1, 0, [-1.4, 8.15, 0], [0, 0, -.05]), ...[0, 1, 2, 3, 4].map(i => part(cyl(.09, .09, 2.6, 5), '#0d0806', .8, 0, [1.1 + (4 - i) * .55, 4.6 + i * .55 - 1.2, 0], [1.57, .3 * (i % 2 ? 1 : -1), 0]))]; }),
  watch: () => once('wt', () => { const o = [part(lathe([[0, -.35], [2.6, -.35], [3, 0], [2.9, .42], [2.5, .5], [2.5, .4], [0, .4]], 32), '#a8843e', .3, .95), part(new THREE.CircleGeometry(2.45, 32).rotateX(-Math.PI / 2), '#cfc7ae', .4, 0, [0, .42, 0]), part(new THREE.TorusGeometry(.6, .13, 6, 16), '#a8843e', .3, .95, [0, .05, -3.7], [1.57, 0, 0]), part(cyl(.28, .28, .5), '#a8843e', .3, .95, [0, .05, -3.1], [1.57, 0, 0])]; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; o.push(part(new THREE.BoxGeometry(.12, .02, i % 3 ? .3 : .6), '#17120d', .6, 0, [Math.sin(a) * 2.05, .44, -Math.cos(a) * 2.05], [0, -a, 0])); } for (const [h, l, w] of [[3.833 / 12, 1.15, .16], [50 / 60, 1.8, .1]]) { const a = h * Math.PI * 2; o.push(part(new THREE.BoxGeometry(w, .03, l), '#0b0806', .5, .3, [Math.sin(a) * l * .45, .47, -Math.cos(a) * l * .45], [0, -a, 0])); } return o; }), // ten to four: zero hour
  dud: () => once('dd', () => [part(lathe([[0, -6], [2, -6], [2.1, -5.4], [2.25, -5.3], [2.25, -4.6], [2.1, -4.5], [2.1, 1], [1.9, 3], [1.2, 5], [.55, 6], [.5, 6.6], [0, 6.8]], 24), '#4d4438', .5, .75, [0, 1.6, 0], [1.9, 0, .1], 1, 1.8)]),
  mug: () => once('mg', () => [part(lathe([[0, .1], [2.2, 0], [2.3, .2], [2.3, 4], [2.45, 4.1], [2.3, 4.2], [2.15, 4], [2.15, .3], [0, .3]], 26), '#8c8874', .35, .3, [0, .9, 0], [1.2, 0, .3], 1, 1.4), part(new THREE.TorusGeometry(1.1, .2, 7, 16, 3.4), '#8c8874', .35, .3, [2.4, 1.8, 1.9], [1.2, 0, -1.3])]),
  bag: r => { const k = (r() * 4) | 0, c = ['#5b4e38', '#4e432f', '#63553d', '#483d2b'][k]; return once('bg' + k, () => { const g = new THREE.SphereGeometry(.5, 9, 6), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const f = v => Math.sign(v) * Math.pow(Math.abs(v) * 2, .55) * .5; a.setXYZ(i, f(a.getX(i)) * 1.12, f(a.getY(i)) * .46, f(a.getZ(i)) * .72); } g.computeVertexNormals(); return [part(g, c, .95, 0, [0, 0, 0], [0, 0, 0], 1, 7)]; }); },
  match: (h, r) => { const b = r() < .25, k = b ? 1 : 0; return once('mt' + k + h, () => [part(new THREE.BoxGeometry(.17, h, .17), '#8a7350', .8, 0, [0, h / 2, 0], [0, 0, 0], 1, 5), part(new THREE.SphereGeometry(.17, 8, 6), b ? '#1a1412' : '#6a1f16', .85, 0, [0, h + .03, 0], [0, 0, 0], [1, 1.35, 1])]); },
  lantern: () => once('ln', () => [part(cyl(.17, .2, .06), '#6b5a38', .4, .8, [0, -.18, 0]), part(cyl(.05, .18, .1), '#6b5a38', .4, .8, [0, .2, 0]), part(new THREE.TorusGeometry(.12, .015, 4, 12), '#6b5a38', .4, .8, [0, .3, 0]), part(new THREE.CapsuleGeometry(.055, .14, 4, 8), '#2a2413', .5, 0, [0, -.04, 0], [0, 0, 1.2]), part(new THREE.BoxGeometry(.05, 1, .05), '#4a3a29', .8, 0, [0, -.6, .12])]),
  crate: () => once('cr', () => { const o = [part(new THREE.BoxGeometry(1.3, .55, .8), '#7a6442', .85, 0, [0, .27, 0], [0, 0, 0], 1, 4)]; for (let i = 0; i < 7; i++) o.push(part(cyl(.035, .045, .3, 7), '#b07a32', .3, .95, [-.5 + i * .16, .62, (i % 3) * .13 - .12], [.1 * i, 0, 1.5 - i * .1])); for (const x of [-.3, .3]) o.push(part(new THREE.SphereGeometry(.1, 8, 6), '#353c2a', .5, .5, [x, .62, .24])); return o; }),
  tin: side => once('tn' + side, () => { const s = new THREE.Shape(), w = 5.4, d = 2.3; s.moveTo(-w + 1, -d); s.lineTo(w - 1, -d); s.quadraticCurveTo(w, -d, w, -d + 1); s.lineTo(w, d - 1); s.quadraticCurveTo(w, d, w - 1, d); s.lineTo(-w + 1, d); s.quadraticCurveTo(-w, d, -w, d - 1); s.lineTo(-w, -d + 1); s.quadraticCurveTo(-w, -d, -w + 1, -d); const e = (h, b) => new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2 }).rotateX(-Math.PI / 2), c = side === 'ant' ? '#4e5a3a' : '#6b2f24'; return [part(e(2.7, .1), c, .45, .6, [0, 0, 0], [0, 0, 0], 1, 1.3), part(e(.5, .14), c, .4, .65, [0, 2.85, 0], [0, 0, 0], 1, 1.3), part(new THREE.BoxGeometry(6.4, .06, 2.4), '#c9b98d', .5, .4, [0, 3.52, 0], [0, 0, 0], 1, 1.2), part(new THREE.BoxGeometry(1.3, 1.7, .2), '#070504', 1, 0, [2, .85, -2.42])]; }),
  marker: side => { const b = side === 'ant', o = [part(new THREE.CylinderGeometry(.12, .06, 4, 6), '#8d8a80', .35, .9, [0, 1.5, 0]), part(cyl(.3, .3, 8), '#3b3934', .4, .85, [0, 7, 0]), part(new THREE.BoxGeometry(.95, 11, 1.1), '#5a3a20', .55, 0, [0, 10.4, .15], [0, 0, 0], 1, 1.5), part(new THREE.BoxGeometry(1, 4.6, 2.1), '#5a3a20', .55, 0, [0, 17, .5], [.16, 0, 0], 1, 1.5), part(new THREE.SphereGeometry(.28, 8, 6), '#3b3934', .3, .9, [.9, 14.2, 0]), part(cyl(.1, .1, .9, 6), '#3b3934', .3, .9, [.5, 14.2, 0], [0, 0, 1.57])]; for (const g of GK[b ? 'brodie' : 'stahl']()) o.push(g.clone().applyMatrix4(new THREE.Matrix4().compose(V3(0, 18.6, .6), new THREE.Quaternion().setFromEuler(new THREE.Euler(-.2, 0, -.2)), V3(.72, .72, .72)))); return o; },
  sheet: () => once('st', () => { const g = new THREE.PlaneGeometry(9, 6.4, 14, 10).rotateX(-Math.PI / 2), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), z = a.getZ(i); a.setY(i, .16 * Math.sin(x * .9 + z * .4) + .3 * Math.pow(Math.max(0, x / 4.5), 4) + (Math.abs(x) < .4 ? -.12 : 0)); } g.computeVertexNormals(); return g; }),
  letterMat: () => once('lm', () => mat(new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .9, map: canvasTex(512, 364, (c, w, h) => { c.fillStyle = '#b9ab8a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(60,42,24,${Math.random() * .12})`; c.beginPath(); c.ellipse(Math.random() * w, Math.random() * h, Math.random() * 40, Math.random() * 22, Math.random() * 3, 0, 7); c.fill(); } c.fillStyle = '#2b2620'; c.font = 'italic 25px "Old Standard TT", serif'; ['My dearest,', 'I am quite well and you are not', 'to worry. The food is good. There', 'are poppies here, would you believe,', 'hundreds of them. I will bring you', 'one if they let us'].forEach((l, i) => c.fillText(l, 34, 58 + i * 46)); }) }), null, 'letter')),
};
