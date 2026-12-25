// The city: turns the ProxyDriver 9000 map data into streamed 3D chunks with collision, interiors and loot spots.
// World units are metres. +x is east, +z is south, y is up.
'use strict';
const L = TEX.L;
const hex = (h) => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255].map(v => Math.pow(v, 2.2));
const hash2 = (a, b) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const vnoise = (x, z) => { const a = Math.floor(x), b = Math.floor(z); let u = x - a, v = z - b; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return lerp(lerp(hash2(a, b), hash2(a + 1, b), u), lerp(hash2(a, b + 1), hash2(a + 1, b + 1), u), v); };

// ---------- geometry builder ----------
class Geo {
  constructor() { this.p = []; this.n = []; this.t = []; this.c = []; this.i = []; this.amb = 1; this.at(0, 0, 0, 0); }
  at(x, y, z, rot) { this.ox = x; this.oy = y; this.oz = z; this.cs = Math.cos(rot); this.sn = Math.sin(rot); this.rot = rot; return this; }
  vert(x, y, z, nx, ny, nz, u, v, col, l) { this.p.push(this.ox + x * this.cs + z * this.sn, this.oy + y, this.oz - x * this.sn + z * this.cs); this.n.push(nx * this.cs + nz * this.sn, ny, -nx * this.sn + nz * this.cs); this.t.push(u, v, l, this.amb); this.c.push(col[0], col[1], col[2]); }
  // a,b,c,d counter-clockwise seen from outside; a->b is u, a->d is v
  quad(a, b, c, d, col, l, uv) {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const m = Math.hypot(nx, ny, nz) || 1; nx /= m; ny /= m; nz /= m;
    let U0 = 0, V0 = 0, U1, V1; if (uv) [U0, V0, U1, V1] = uv; else { const s = TEX.size[l] || 1; U1 = Math.hypot(ux, uy, uz) / s; V1 = Math.hypot(vx, vy, vz) / s; }
    const o = this.p.length / 3; this.vert(...a, nx, ny, nz, U0, V0, col, l); this.vert(...b, nx, ny, nz, U1, V0, col, l); this.vert(...c, nx, ny, nz, U1, V1, col, l); this.vert(...d, nx, ny, nz, U0, V1, col, l);
    this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); return this;
  }
  tri(a, b, c, col, l) { const s = TEX.size[l] || 1, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const m = Math.hypot(nx, ny, nz) || 1; nx /= m; ny /= m; nz /= m;
    const o = this.p.length / 3; for (const q of [a, b, c]) this.vert(...q, nx, ny, nz, (Math.abs(nx) > .7 ? q[2] : q[0]) / s, (Math.abs(ny) > .7 ? q[2] : q[1]) / s, col, l); this.i.push(o, o + 1, o + 2); return this; }
  // skip: string of faces to leave out: t b f k l r (top bottom front(+z) back left right)
  box(x0, x1, y0, y1, z0, z1, col, l, skip = '', uv) {
    if (!skip.includes('f')) this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], col, l, uv);
    if (!skip.includes('k')) this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], col, l, uv);
    if (!skip.includes('r')) this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], col, l, uv);
    if (!skip.includes('l')) this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], col, l, uv);
    if (!skip.includes('t')) this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], col, l, uv);
    if (!skip.includes('b')) this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], col, l, uv);
    return this;
  }
  // round shape through [radius, y] rings around local (cx, cz)
  lathe(cx, cz, rings, seg, col, l, sz = 1) {
    const o = this.p.length / 3, s = TEX.size[l] || 1, cols = Array.isArray(col[0]) ? col : null;
    rings.forEach(([r, y], k) => { const a = rings[Math.max(0, k - 1)], b = rings[Math.min(rings.length - 1, k + 1)], dy = b[1] - a[1], dr = b[0] - a[0], m = Math.hypot(dy, dr) || 1;
      for (let j = 0; j <= seg; j++) { const t = j / seg * Math.PI * 2, c = Math.cos(t), q = Math.sin(t); this.vert(cx + c * r, y, cz + q * r * sz, c * dy / m, -dr / m, q * dy / m, t * Math.max(r, .05) / s, y / s, cols ? cols[k] : col, l); } });
    for (let k = 0; k < rings.length - 1; k++) for (let j = 0; j < seg; j++) { const a = o + k * (seg + 1) + j, b = a + seg + 1; this.i.push(a, b, a + 1, b, b + 1, a + 1); }
    return this;
  }
  // tube between two points
  rod(a, b, r, seg, col, l, r2 = r) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), len = d.length(); d.normalize(); const u = new THREE.Vector3(Math.abs(d.y) > .9 ? 1 : 0, Math.abs(d.y) > .9 ? 0 : 1, 0).cross(d).normalize(), v = d.clone().cross(u), o = this.p.length / 3, s = TEX.size[l] || 1;
    for (let k = 0; k < 2; k++) for (let j = 0; j <= seg; j++) { const t = j / seg * Math.PI * 2, c = Math.cos(t), q = Math.sin(t), n = [u.x * c + v.x * q, u.y * c + v.y * q, u.z * c + v.z * q], P = k ? b : a, R = k ? r2 : r; this.vert(P[0] + n[0] * R, P[1] + n[1] * R, P[2] + n[2] * R, ...n, j / seg * R * 6 / s, k * len / s, col, l); }
    for (let j = 0; j < seg; j++) { const q = o + j, w = q + seg + 1; this.i.push(q, q + 1, w, q + 1, w + 1, w); }
    for (let k = 0; k < 2; k++) { const P = k ? b : a, R = k ? r2 : r, m = k ? 1 : -1, e = this.p.length / 3; this.vert(...P, d.x * m, d.y * m, d.z * m, 0, 0, col, l); for (let j = 0; j <= seg; j++) { const t = j / seg * Math.PI * 2, c = Math.cos(t), q = Math.sin(t); this.vert(P[0] + (u.x * c + v.x * q) * R, P[1] + (u.y * c + v.y * q) * R, P[2] + (u.z * c + v.z * q) * R, d.x * m, d.y * m, d.z * m, c * R / s, q * R / s, col, l); } for (let j = 0; j < seg; j++) k ? this.i.push(e, e + 1 + j, e + 2 + j) : this.i.push(e, e + 2 + j, e + 1 + j); }
    return this;
  }
  build() {
    if (!this.i.length) return null; const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uvl', new THREE.Float32BufferAttribute(this.t, 4)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setIndex(new THREE.BufferAttribute(this.p.length / 3 > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), 1)); g.computeBoundingSphere(); return g;
  }
}

// ---------- materials ----------
// rings where rain lands on standing water
const RIPPLE = ` vec3 boRing(vec2 p, float o) { vec2 i = floor(p), f = fract(p) - .5; float h = fract(sin(dot(i + o, vec2(127.1, 311.7))) * 43758.5), t = fract(uTime * 1.35 + h), d; f += (vec2(h, fract(h * 57.)) - .5) * .5; d = length(f); float w = sin((d - t * .42) * 62.) * smoothstep(.09, 0., abs(d - t * .42)) * (1. - t); return vec3(f.x, 0., f.y) / max(d, .01) * w; }
  vec3 boRipple(vec2 p) { return boRing(p * 2.3, 0.) * .5 + boRing(p * 3.7 + 9., 4.) * .4; }\n`;
const Mats = {};
function makeMats(tex, bump) {
  const make = (ground, off, o = {}) => { if (!FX.ripples) o.wet = 0; // o.wet: streets that puddle, o.base: walls that darken where they meet the ground
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .93, metalness: 0, polygonOffset: !!off, polygonOffsetFactor: -off, polygonOffsetUnits: -off * 4 });
    FX.patch(m, (s) => {
      s.uniforms.tArr = { value: tex };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 uvl; varying vec4 vT; varying vec3 vWN, vWP;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvT = uvl; vWN = normal; vWP = position;');
      if (o.hand) { s.uniforms.uHandP = Hands.P; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 uHandP;').replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position = uHandP * mvPosition; gl_Position.z = gl_Position.z * .02 - gl_Position.w * .98;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uRim;').replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * uRim.rgb * uRim.w * .9 * vT.w;\n#include <opaque_fragment>').replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('( NUM_SPOT_LIGHTS > 0 )', '( 0 )')); } // your own torch doesn't light the hand that holds it
      let f = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2DArray tArr; uniform float uWet, uRain, uTime; uniform vec3 uTop, uHor, uSunC; varying vec4 vT; varying vec3 vWN, vWP; float gH, gP;' + (o.wet && FX.ripples ? RIPPLE : ''));
      const G = ground ? `
        vec4 g0 = texture(tArr, vec3(vT.xy / 5., ${L.grass}.)), g1 = texture(tArr, vec3(vT.xy / 6., ${L.dirt}.)), g2 = texture(tArr, vec3(vT.xy / 9., ${L.rock}.));
        float mac = texture(tArr, vec3(vT.xy / 71., ${L.dirt}.)).r, mac2 = texture(tArr, vec3(vT.yx / 23., ${L.stucco}.)).r;
        float w1 = smoothstep(.35, .65, vT.z + (mac - .85) * 1.6 + (g1.a - g0.a) * .35), w2 = smoothstep(1.3, 1.7, vT.z + (g2.a - .5) * .5);
        vec4 tx = mix(mix(vec4(g0.rgb * vec3(.92, .84, .56), g0.a), vec4(g1.rgb * vec3(.66, .54, .40), g1.a), w1), vec4(g2.rgb * vec3(.68, .57, .45), g2.a), w2);
        tx.rgb *= .55 + .55 * mac * mac2;` : `
        float lay = floor(vT.z + .5); vec4 tx = texture(tArr, vec3(vT.xy, lay));`;
      const pud = o.wet ? `gP = 0.; if (uWet > .01) { float pn = texture(tArr, vec3(vWP.xz / 23., ${L.grunge}.)).r * .7 + texture(tArr, vec3(vWP.zx / 7., ${L.grunge}.)).g * .3; gP = smoothstep(.7, .8, pn + uWet * .4 - gH * .1 - .04) * step(.9, vT.w); diffuseColor.rgb *= 1. - .6 * gP; }` : 'gP = 0.;';
      f = f.replace('#include <map_fragment>', G + ' gH = tx.a; diffuseColor.rgb *= tx.rgb * mix(1., .62, uWet * smoothstep(.2, .9, vWN.y) * step(.9, vT.w));' + pud);
      f = f.replace('#include <roughnessmap_fragment>', `float roughnessFactor = roughness; ${ground ? '' : `if (lay == ${L.window}. || lay == ${L.shopglass}.) roughnessFactor = .22; if (lay == ${L.metal}. || lay == ${L.rust}.) roughnessFactor = .55;`} roughnessFactor = mix(roughnessFactor, .34, uWet * smoothstep(.6, 1., vWN.y) * step(.9, vT.w) * ${ground ? '.3' : '1.'}); roughnessFactor = mix(roughnessFactor, .09, gP);`);
      if (bump) f = f.replace('#include <normal_fragment_maps>', `{ vec3 sx = dFdx(vViewPosition), sy = dFdy(vViewPosition); vec3 R1 = cross(sy, normal), R2 = cross(normal, sx); float det = dot(sx, R1) * faceDirection;
        float k = ${ground ? '.03' : '.02'} * smoothstep(45., 8., length(vViewPosition)); vec3 gr = sign(det) * (dFdx(gH) * R1 + dFdy(gH) * R2) * k * (1. - gP); normal = normalize(abs(det) * normal + gr); ${o.wet && FX.ripples ? 'if (uRain > .05 && uWet > .2) { float rl = length(vViewPosition); if (rl < 16.) normal = normalize(normal + mat3(viewMatrix) * boRipple(vWP.xz) * uRain * (.25 + .75 * gP) * (1. - rl / 16.)); }' : ''} }`);
      f = f.replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vT.w;' + (o.base ? '{ float b = mix(.58, 1., smoothstep(-.05, .85, vWP.y)); b = abs(vWN.y) < .5 && vWP.y > -.3 ? b : 1.; reflectedLight.indirectDiffuse *= b; reflectedLight.directDiffuse *= .35 + .65 * b; }' : ''));
      // wet streets mirror the sky, with a dark band where the roofs and trees would be
      if (o.wet) f = f.replace('#include <opaque_fragment>', `if (uWet > .01) { vec3 V = normalize(vViewPosition); float nv = clamp(dot(normal, V), 0., 1.), F = .07 + .93 * pow(1. - nv, 3.6); vec3 R = reflect(-V, normal) * mat3(viewMatrix); float y = max(R.y, 0.); vec3 sk = mix(uHor, uTop, pow(1. - exp(-y * 3.6), .9)); sk *= mix(.4, 1., smoothstep(.02, .075, y + .05 * sin(atan(R.x, R.z) * 23.) * sin(atan(R.x, R.z) * 9.)));
        outgoingLight = mix(outgoingLight, sk, F * mix(.38 * uWet * step(.9, vT.w), .97, gP)); }\n#include <opaque_fragment>`);
      s.fragmentShader = f;
    }); m.customProgramCacheKey = () => (ground ? 'g' : 'w') + (bump ? 1 : 0) + (o.wet ? 'r' + FX.ripples : '') + (o.base ? 'b' : '') + (o.hand ? 'h' : ''); return m;
  };
  Mats.tex = tex; Mats.wet = FX.u.uWet; const wet = { wet: 1 }; Mats.world = make(false, 0); Mats.solid = make(false, 0, { base: 1 }); Mats.hand = make(false, 0, { hand: 1 }); Mats.ground = make(true, 0); Mats.lot = make(false, 1, wet); Mats.walk = make(false, 2, wet); Mats.road = make(false, 3, wet); Mats.mark = make(false, 4, wet);
  Mats.leafTex = TEX.foliage();
  const leaf = () => { const m = new THREE.MeshLambertMaterial({ map: Mats.leafTex, alphaTest: .42, side: THREE.DoubleSide, vertexColors: true });
    FX.patch(m, (s) => { s.uniforms.uT = Mats.time; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat ph = instanceMatrix[3].x * .3 + instanceMatrix[3].z * .2; transformed.xz += vec2(sin(uT * 1.3 + ph), cos(uT * 1.1 + ph)) * .012 * max(0., position.y);\n#endif');
      s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize(vNormal);').replace('#include <common>', '#include <common>\nuniform vec3 uSunC;')
      // low sun shines through the leaves
      .replace('#include <opaque_fragment>', '{ float b = max(dot(normalize(vFogV), uSunD), 0.); b *= b; outgoingLight += diffuseColor.rgb * uSunC * (b * b * .42 + .03); }\n#include <opaque_fragment>'); }); return m; };
  Mats.time = FX.u.uTime; Mats.leaf = leaf(); Mats.grass = leaf(); Mats.grass.alphaTest = .3;
  Mats.water = FX.patch(new THREE.MeshStandardMaterial({ color: 0x3f4a3c, roughness: .12, metalness: .35, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8 }));
}

// ---------- map index ----------
const inPoly = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if (a[1] > z !== b[1] > z && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const shape = (pts, extra) => { const xs = pts.map(q => q[0]), zs = pts.map(q => q[1]); return Object.assign({ pts, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) }, extra); };
const hits = (list, x, z) => list.find(s => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1 && inPoly(s.pts, x, z));
const segD = (ax, az, bx, bz, x, z) => { const dx = bx - ax, dz = bz - az, t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1); return Math.hypot(x - ax - dx * t, z - az - dz * t); };

const City = {
  C: 256, edges: [], nodes: [], blds: [], chunks: new Map(), queue: [], obs: new Map(), trees: new Map(),
  init(seed) {
    const M = MAP; this.seed = seed; this.b = M.bounds;
    for (let i = 0; i < M.nodes.length; i += 2) this.nodes.push({ x: M.nodes[i], z: M.nodes[i + 1], e: [], hw: 0 });
    this.eg = new Map(); this.ec = new Map(); this.nc = new Map();
    const push = (m, k, v) => { const a = m.get(k); a ? a.push(v) : m.set(k, [v]); }; this.push = push;
    for (const [a, b, n, lanes, one, lim, med, art] of M.edges) { const A = this.nodes[a], B = this.nodes[b], len = Math.hypot(B.x - A.x, B.z - A.z); if (len < .5) continue;
      const e = { id: this.edges.length, a: A, b: B, name: M.names[n], lanes, one, med, art, len, dx: (B.x - A.x) / len, dz: (B.z - A.z) / len, hw: (one ? lanes * 1.8 + .6 : lanes * 3.3 + med / 2) + (art ? 1 : 1.1) };
      this.edges.push(e); A.e.push(e); B.e.push(e); A.hw = Math.max(A.hw, e.hw); B.hw = Math.max(B.hw, e.hw);
      const s = Math.ceil(len / 24), seen = new Set(); for (let i = 0; i <= s; i++) for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) { const k = (Math.floor((A.x + e.dx * len * i / s) / 48) + u) + ',' + (Math.floor((A.z + e.dz * len * i / s) / 48) + v); if (!seen.has(k)) { seen.add(k); push(this.eg, k, e); } }
      push(this.ec, this.ck((A.x + B.x) / 2, (A.z + B.z) / 2), e); }
    this.nodes.forEach((n, i) => { n.id = i; if (n.e.length) push(this.nc, this.ck(n.x, n.z), n); });
    this.parks = M.parks.map(p => shape(p.pts, { name: p.name })); this.water = M.water.map(p => shape(p)); this.campus = M.campus.map(p => shape(p)); this.parking = M.parking.map(p => shape(p));
    this.apron = M.aero.apron.map(p => shape(p)); this.strips = []; for (const r of [...M.aero.runway, ...M.aero.taxi]) for (let i = 0; i < r.pts.length - 1; i++) this.strips.push({ a: r.pts[i], b: r.pts[i + 1], w: r.w / 2, run: r.w > 20 });
    this.riv = []; for (const r of M.rivers) for (let i = 0; i < r.pts.length - 1; i++) this.riv.push([...r.pts[i], ...r.pts[i + 1]]);
    // buildings
    this.bg = new Map(); this.bc = new Map(); this.named = {};
    M.buildings.forEach((q, i) => { let [x, z, a, l, c, fl, st, kd, role, name] = q; const near = this.road(x, z, 120), S = [Math.cos(c), Math.sin(c)], P = [-Math.sin(c), Math.cos(c)]; let nx = 0, nz = 1; if (near) { nx = near.px - x; nz = near.pz - z; }
      let f, W, D; if (Math.abs(S[0] * nx + S[1] * nz) > Math.abs(P[0] * nx + P[1] * nz)) { f = S; D = a; W = l; } else { f = P; D = l; W = a; } if (f[0] * nx + f[1] * nz < 0) f = [-f[0], -f[1]];
      if ((st === 8 || st === 11) && fl > 2) fl = 2; const B = { i, x, z, W, D, F: fl, st: M.styles[st], kd: M.kinds[kd], role, name, rot: Math.atan2(f[0], f[1]) };
      for (let t = 0; t < 6 && this.onRoadBox(B); t++) { B.W *= .88; B.D *= .88; } if (this.onRoadBox(B) && !role || B.W < 2.5 || B.D < 2.5) return;
      const area = B.W * B.D, r = hash2(i, 77); B.enter = !!role || (B.W > 5.5 && B.D > 5.5 && area < 3600 && r < (B.st === 'house' ? .42 : .62));
      this.blds.push(B); push(this.bc, this.ck(x, z), B); const R = Math.hypot(B.W, B.D) / 2; B.r = R; for (let u = Math.floor((x - R) / 48); u <= Math.floor((x + R) / 48); u++) for (let v = Math.floor((z - R) / 48); v <= Math.floor((z + R) / 48); v++) push(this.bg, u + ',' + v, B); if (role) (this.named[role] ||= []).push(B); });
    // terrain cache
    this.hx0 = -4640; this.hz0 = -3136; this.hw = 1160; this.hh = 784; this.hg = new Float32Array(this.hw * this.hh).fill(NaN);
  },
  ck(x, z) { return Math.floor(x / 256) + ',' + Math.floor(z / 256); },
  road(x, z, max = 40) { let best = null, bd = max; const list = this.eg.get(Math.floor(x / 48) + ',' + Math.floor(z / 48)); if (!list) { if (max < 60) return null; for (const e of this.edges) { const d = segD(e.a.x, e.a.z, e.b.x, e.b.z, x, z); if (d < bd) { bd = d; best = e; } } } else for (const e of list) { const d = segD(e.a.x, e.a.z, e.b.x, e.b.z, x, z); if (d < bd) { bd = d; best = e; } }
    if (!best) return null; const t = clamp((x - best.a.x) * best.dx + (z - best.a.z) * best.dz, 0, best.len); return { e: best, d: bd, t, px: best.a.x + best.dx * t, pz: best.a.z + best.dz * t }; },
  paved(x, z, m = 0) { const l = this.eg.get(Math.floor(x / 48) + ',' + Math.floor(z / 48)); if (!l) return false; for (const e of l) if (segD(e.a.x, e.a.z, e.b.x, e.b.z, x, z) < e.hw + m) return true; return false; },
  onRoadBox(B) { const f = Math.sin(B.rot), g = Math.cos(B.rot); for (const [u, v] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5], [0, .5], [0, -.5], [.5, 0], [-.5, 0], [0, 0]]) { const lx = u * B.W, lz = v * B.D; if (this.paved(B.x + lx * g + lz * f, B.z - lx * f + lz * g, .3)) return true; } return false; },
  bldDist(x, z) { let d = 99; for (let u = -1; u <= 1; u++) for (let v = -1; v <= 1; v++) for (const B of this.bg.get((Math.floor(x / 48) + u) + ',' + (Math.floor(z / 48) + v)) || []) { const c = Math.cos(B.rot), s = Math.sin(B.rot), dx = x - B.x, dz = z - B.z, lx = Math.abs(dx * c - dz * s) - B.W / 2, lz = Math.abs(dx * s + dz * c) - B.D / 2; d = Math.min(d, Math.hypot(Math.max(lx, 0), Math.max(lz, 0)) + Math.min(0, Math.max(lx, lz))); } return d; },
  onStrip(x, z, m = 0) { for (const s of this.strips) if (Math.abs(x - s.a[0]) < 1400 && segD(...s.a, ...s.b, x, z) < s.w + m) return true; return !!hits(this.apron, x, z); },
  rivD(x, z) { let d = 1e9; for (const r of this.riv) d = Math.min(d, segD(...r, x, z)); return d; },
  rawH(x, z) {
    let h = 0; const m = MAP.mount, d = Math.hypot(x - m.x, z - m.z);
    if (d < m.r * 1.25) { const bd = this.bldDist(x, z), rd = this.road(x, z, 47), k = smooth(8, 34, bd) * (rd ? smooth(rd.e.hw + 4, rd.e.hw + 34, rd.d) : 1), u = clamp(d / (m.r * (1.02 + .2 * vnoise(x * .012, z * .012))), 0, 1); h += k * ((Math.cos(u * Math.PI) + 1) / 2 * m.h * (.93 + .14 * vnoise(x * .03, z * .03)) + (1 - u) * 5 * vnoise(x * .09, z * .09)); if (d < 14) h = lerp(m.h, h, smooth(8, 14, d)); }
    const rd = this.rivD(x, z); if (rd < 60) h -= 3.4 * (1 - smooth(20, 46, rd)) * smooth(4, 16, this.bldDist(x, z));
    const o = Math.max(this.b[0] - x, x - this.b[1], this.b[2] - z, z - this.b[3]) - 40; if (o > 0 && rd > 60) h += Math.min(70, o * o * .0016) * (.6 + .8 * vnoise(x * .01, z * .01)) * smooth(60, 160, rd);
    return h; },
  gv(i, j) { i = clamp(i, 0, this.hw - 1); j = clamp(j, 0, this.hh - 1); const k = j * this.hw + i; let h = this.hg[k]; if (h !== h) h = this.hg[k] = this.rawH(this.hx0 + i * 8, this.hz0 + j * 8); return h; },
  terr(x, z) { const fx = (x - this.hx0) / 8, fz = (z - this.hz0) / 8, i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, a = this.gv(i, j), b = this.gv(i + 1, j), c = this.gv(i, j + 1), d = this.gv(i + 1, j + 1); return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v); },
  // walkable height, ignoring props; fromY lets you pass under bridges
  ground(x, z, fromY = 0) { const t = this.terr(x, z); return t < -.05 && fromY > -1.4 && this.paved(x, z, 2.2) ? 0 : t; },
  where(x, z) { let n = null, bd = 900; for (const [t, a, b] of MAP.labels) { const d = Math.hypot(x - a, z - b); if (d < bd) { bd = d; n = t; } } const p = hits(this.parks, x, z); return p && p.name || n || (this.rivD(x, z) < 90 ? 'Santa Ana River' : 'Riverside'); },
  corner(x, z) { const r = this.road(x, z, 45); if (!r) return null; let c = null, bd = 70; for (const n of [r.e.a, r.e.b]) for (const e of n.e) if (e.name !== r.e.name && e.name) { const d = Math.hypot(n.x - x, n.z - z); if (d < bd) { bd = d; c = e.name; } } return c ? r.e.name + ' at ' + c : r.e.name; },
  isWater(x, z) { return this.terr(x, z) < -1.6 || !!hits(this.water, x, z); },
  danger(x, z) { const d = MAP.downtown; let v = x > d[0] && x < d[1] && z > d[2] && z < d[3] ? 1 : hits(this.campus, x, z) ? .8 : .5; if (!this.road(x, z, 47)) v *= .45; for (const s of Sites.list) if (Math.hypot(x - s.x, z - s.z) < 90) v = Math.max(v, 1.1); return v; },

  // ---------- collision ----------
  addOb(o) { o.keys = []; const R = o.r; for (let u = Math.floor((o.x - R) / 32); u <= Math.floor((o.x + R) / 32); u++) for (let v = Math.floor((o.z - R) / 32); v <= Math.floor((o.z + R) / 32); v++) { const k = u + ',' + v; o.keys.push(k); this.push(this.obs, k, o); } return o; },
  delOb(o) { for (const k of o.keys || []) { const a = this.obs.get(k); if (a) { const i = a.indexOf(o); if (i >= 0) a.splice(i, 1); if (!a.length) this.obs.delete(k); } } },
  mkOb(x, z, rot, boxes, extra) { let r = 0; for (const b of boxes) r = Math.max(r, Math.hypot(Math.max(Math.abs(b[0]), Math.abs(b[1])), Math.max(Math.abs(b[2]), Math.abs(b[3])))); return Object.assign({ x, z, cs: Math.cos(rot), sn: Math.sin(rot), rot, boxes, r }, extra); },
  // push circle out of boxes; returns true when something was touched
  collide(p, rad, y0, y1, ignore) {
    let hit = false; for (let pass = 0; pass < 2; pass++) for (const o of this.obs.get(Math.floor(p.x / 32) + ',' + Math.floor(p.z / 32)) || []) { if (o === ignore) continue; const dx = p.x - o.x, dz = p.z - o.z; if (dx * dx + dz * dz > (o.r + rad) ** 2) continue; let lx = dx * o.cs - dz * o.sn, lz = dx * o.sn + dz * o.cs, m = false; const by = o.y || 0;
      for (const b of o.boxes) { if (b[4] + by >= y1 || b[5] + by <= y0) continue; const cx = clamp(lx, b[0], b[1]), cz = clamp(lz, b[2], b[3]), ex = lx - cx, ez = lz - cz, d2 = ex * ex + ez * ez; if (d2 >= rad * rad) continue; m = hit = true;
        if (d2 > 1e-8) { const d = Math.sqrt(d2); lx = cx + ex / d * rad; lz = cz + ez / d * rad; } else { const a = lx - b[0], c = b[1] - lx, e = lz - b[2], f = b[3] - lz, q = Math.min(a, c, e, f); if (q === a) lx = b[0] - rad; else if (q === c) lx = b[1] + rad; else if (q === e) lz = b[2] - rad; else lz = b[3] + rad; } }
      if (m) { p.x = o.x + lx * o.cs + lz * o.sn; p.z = o.z - lx * o.sn + lz * o.cs; p.hit = o; } }
    return hit; },
  support(x, z, y, step = .45) { let h = -99; for (const o of this.obs.get(Math.floor(x / 32) + ',' + Math.floor(z / 32)) || []) { const dx = x - o.x, dz = z - o.z; if (dx * dx + dz * dz > o.r * o.r) continue; const lx = dx * o.cs - dz * o.sn, lz = dx * o.sn + dz * o.cs, by = o.y || 0; for (const b of o.boxes) if (lx > b[0] - .15 && lx < b[1] + .15 && lz > b[2] - .15 && lz < b[3] + .15 && b[5] + by <= y + step && b[5] + by > h) h = b[5] + by; } return h; },
  // distance along a ray to the first solid thing
  ray(ox, oy, oz, dx, dy, dz, max) {
    let best = max; const seen = new Set(), step = 14, hl = Math.hypot(dx, dz);
    for (let t = 0; t <= max * hl + step && t <= best * hl + step; t += step) { const px = ox + dx / (hl || 1) * t, pz = oz + dz / (hl || 1) * t; for (const [u, v] of [[0, 0], [7, 7], [-7, 7], [7, -7], [-7, -7]]) for (const o of this.obs.get(Math.floor((px + u) / 32) + ',' + Math.floor((pz + v) / 32)) || []) { if (seen.has(o)) continue; seen.add(o);
      const X = ox - o.x, Z = oz - o.z, lx = X * o.cs - Z * o.sn, lz = X * o.sn + Z * o.cs, rx = dx * o.cs - dz * o.sn, rz = dx * o.sn + dz * o.cs, by = o.y || 0; const tc = -(lx * rx + lz * rz) / (hl * hl || 1); if ((lx + rx * Math.max(tc, 0)) ** 2 + (lz + rz * Math.max(tc, 0)) ** 2 > o.r * o.r + .1) continue;
      for (const b of o.boxes) { let t0 = 0, t1 = best; const ax = (a, d, lo, hi) => { if (Math.abs(d) < 1e-7) { if (a < lo || a > hi) t1 = -1; } else { let p = (lo - a) / d, q = (hi - a) / d; if (p > q) [p, q] = [q, p]; if (p > t0) t0 = p; if (q < t1) t1 = q; } }; ax(lx, rx, b[0], b[1]); ax(lz, rz, b[2], b[3]); ax(oy, dy, b[4] + by, b[5] + by); if (t0 < t1 && t0 > .001 && t0 < best) best = t0; } } }
    for (let t = 2; t < best; t += 3) { const g = this.ground(ox + dx * t, oz + dz * t, 0); if (oy + dy * t < g) { best = t; break; } } return best; },
  indoors(x, z) { for (const B of this.bg.get(Math.floor(x / 48) + ',' + Math.floor(z / 48)) || []) if (B.enter) { const c = Math.cos(B.rot), s = Math.sin(B.rot), dx = x - B.x, dz = z - B.z; if (Math.abs(dx * c - dz * s) < B.W / 2 && Math.abs(dx * s + dz * c) < B.D / 2) return B; } return null; },

  // ---------- streaming ----------
  stream(x, z, rings, budget) {
    const cx = Math.floor(x / 256), cz = Math.floor(z / 256), key = cx + ',' + cz + ',' + rings; let changed = false;
    if (key !== this.last) { this.last = key; this.queue = []; for (let i = -rings; i <= rings; i++) for (let j = -rings; j <= rings; j++) { const k = (cx + i) + ',' + (cz + j); if (!this.chunks.has(k) && Math.hypot(i, j) < rings + .6) this.queue.push([i * i + j * j, cx + i, cz + j]); } this.queue.sort((a, b) => a[0] - b[0]);
      for (const [k, c] of this.chunks) if (Math.max(Math.abs(c.i - cx), Math.abs(c.j - cz)) > rings + 1) { this.dropChunk(k, c); changed = true; } }
    while (budget-- > 0 && this.queue.length) { const [, i, j] = this.queue.shift(); this.chunk(i, j); changed = true; }
    for (const c of this.chunks.values()) if (c.inside) c.inside.visible = Math.abs(c.i * 256 + 128 - x) < 290 && Math.abs(c.j * 256 + 128 - z) < 290; for (const c of this.chunks.values()) if (c.softM) c.softM.visible = Math.abs(c.i * 256 + 128 - x) < Q.soft && Math.abs(c.j * 256 + 128 - z) < Q.soft;
    return changed; },
  dropChunk(k, c) { c.group.traverse(o => o.geometry && o.geometry.dispose()); this.scene.remove(c.group); c.obs.forEach(o => this.delOb(o)); this.trees.delete(k); this.chunks.delete(k); },

  chunk(ci, cj) {
    const k = ci + ',' + cj, X = ci * 256, Z = cj * 256, c = { i: ci, j: cj, group: new THREE.Group(), obs: [], enter: [] }, R = rng(hash2(ci + 500, cj + 900) * 4e9);
    const solid = new Geo(), inside = new Geo(), lot = new Geo(), walk = new Geo(), road = new Geo(), mark = new Geo(), soft = FX.soft(), trees = []; c.soft = soft;
    const addOb = (...a) => { const o = this.addOb(this.mkOb(...a)); c.obs.push(o); return o; };
    // terrain
    { const g = new Geo(), S = 32, white = [1, 1, 1]; let minY = 9; for (let j = 0; j <= S; j++) for (let i = 0; i <= S; i++) { const x = X + i * 8, z = Z + j * 8, gi = (x - this.hx0) / 8, gj = (z - this.hz0) / 8, h = this.gv(gi, gj), nx = this.gv(gi - 1, gj) - this.gv(gi + 1, gj), nz = this.gv(gi, gj - 1) - this.gv(gi, gj + 1), m = Math.hypot(nx, 16, nz); minY = Math.min(minY, h);
        const slope = 1 - 16 / m, park = hits(this.parks, x, z), camp = hits(this.campus, x, z), nr = this.road(x, z, 47); let w = park ? .1 : camp ? .15 : nr ? .42 + vnoise(x * .02, z * .02) * .25 : .62; if (h > 6) w = .7 + slope * 7 + vnoise(x * .05, z * .05) * .5; if (h < -.6) w = .95; const col = park || camp ? [.78, .95, .7] : white; g.vert(x, h - .06, z, nx / m, 16 / m, nz / m, x, z, col, Math.min(w, 2)); }
      for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const a = j * (S + 1) + i, b = a + 1, d = a + S + 1, e = d + 1; g.i.push(a, d, b, b, d, e); } const m = new THREE.Mesh(g.build(), Mats.ground); m.ord = 6; m.at = c; m.receiveShadow = true; c.group.add(m);
      if (minY < -1.9) { const w = new THREE.Mesh(new THREE.PlaneGeometry(256, 256).rotateX(-Math.PI / 2), Mats.water); w.position.set(X + 128, -2.35, Z + 128); c.group.add(w); } }
    // flat ground polygons, owned by the chunk that holds their centre
    const flat = (g, s, col, l, y) => { if (Math.floor((s.x0 + s.x1) / 512) !== ci || Math.floor((s.z0 + s.z1) / 512) !== cj) return; const p = s.pts.map(q => new THREE.Vector2(q[0], q[1])), o = g.p.length / 3, sz = TEX.size[l]; for (const q of s.pts) g.vert(q[0], y, q[1], 0, 1, 0, q[0] / sz, q[1] / sz, col, l); for (const t of THREE.ShapeUtils.triangulateShape(p, [])) { const [a, b, d] = t.map(i => s.pts[i]), cw = (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]) > 0; g.i.push(o + t[0], o + t[cw ? 2 : 1], o + t[cw ? 1 : 2]); } };
    lot.at(0, 0, 0, 0); for (const s of this.parking) flat(lot, s, [.4, .39, .385], L.asphalt, .02); for (const s of this.apron) flat(lot, s, [.95, .92, .86], L.concrete, .02);
    for (const s of this.water) { const g = new Geo(); flat(g, s, [1, 1, 1], 0, .04); const q = g.build(); if (q) { const m = new THREE.Mesh(q, Mats.water); c.group.add(m); } }
    const strip = (g, ax, az, bx, bz, w, col, l, y, uv) => { const len = Math.hypot(bx - ax, bz - az) || 1, nx = -(bz - az) / len * w, nz = (bx - ax) / len * w; g.quad([ax + nx, y, az + nz], [bx + nx, y, bz + nz], [bx - nx, y, bz - nz], [ax - nx, y, az - nz], col, l, uv); };
    const disc = (g, x, z, r, col, l, y) => { const o = g.p.length / 3, s = TEX.size[l]; g.vert(x, y, z, 0, 1, 0, 0, 0, col, l); for (let i = 0; i <= 14; i++) { const a = -i / 14 * 6.2832; g.vert(x + Math.cos(a) * r, y, z + Math.sin(a) * r, 0, 1, 0, Math.cos(a) * r / s, Math.sin(a) * r / s, col, l); if (i) g.i.push(o, o + i, o + i + 1); } };
    for (const s of this.strips) if (this.ck((s.a[0] + s.b[0]) / 2, (s.a[1] + s.b[1]) / 2) === k) { strip(walk, ...s.a, ...s.b, s.w, s.run ? [.6, .59, .57] : [.72, .71, .68], L.asphalt, .03); disc(walk, ...s.a, s.w, [.6, .59, .57], L.asphalt, .03);
      const len = Math.hypot(s.b[0] - s.a[0], s.b[1] - s.a[1]), dx = (s.b[0] - s.a[0]) / len, dz = (s.b[1] - s.a[1]) / len; if (s.run) for (let t = 10; t < len - 20; t += 45) strip(mark, s.a[0] + dx * t, s.a[1] + dz * t, s.a[0] + dx * (t + 24), s.a[1] + dz * (t + 24), .5, [.8, .8, .76], L.concrete, .05); else strip(mark, ...s.a, ...s.b, .09, [.85, .6, .08], L.concrete, .05); }
    // streets
    const kerb = [.86, .83, .78], tar = [.27, .27, .28];
    for (const n of this.nc.get(k) || []) { disc(walk, n.x, n.z, n.hw + 2.2, kerb, L.concrete, .03); disc(road, n.x, n.z, n.hw, tar, L.asphalt, .045); }
    for (const e of this.ec.get(k) || []) { const { a, b, dx, dz, hw, len } = e; strip(walk, a.x, a.z, b.x, b.z, hw + 2.2, kerb, L.concrete, .03); strip(road, a.x, a.z, b.x, b.z, hw, tar, L.asphalt, .045);
      const ta = a.e.length > 2 ? a.hw + 2.5 : 0, tb = b.e.length > 2 ? b.hw + 2.5 : 0, P = (t, o) => [a.x + dx * t - dz * o, a.z + dz * t + dx * o]; const line = (t0, t1, o, w, col) => t1 > t0 + .5 && strip(mark, ...P(t0, o), ...P(t1, o), w, col, L.concrete, .055), Y = [.62, .42, .05], Wh = [.62, .62, .58];
      if (!e.one && (e.art || e.lanes > 1)) { line(ta, len - tb, .16 + e.med / 2, .06, Y); line(ta, len - tb, -.16 - e.med / 2, .06, Y); }
      if (e.lanes > 1) for (let l = 1; l < e.lanes; l++) for (let t = ta; t < len - tb - 3; t += 9) { if (e.one) line(t, t + 3, -e.lanes * 1.8 + l * 3.6, .06, Wh); else { line(t, t + 3, e.med / 2 + l * 3.3, .06, Wh); line(t, t + 3, -e.med / 2 - l * 3.3, .06, Wh); } }
      if (e.art) { if (ta) for (let o = -hw + .8; o < hw - .5; o += 1.1) line(ta - 2.2, ta - .4, o, .28, Wh); if (tb) for (let o = -hw + .8; o < hw - .5; o += 1.1) line(len - tb + .4, len - tb + 2.2, o, .28, Wh); }
      // bridge sides where the river cuts under
      for (let t = 0; t < len; t += 8) { const q = P(Math.min(t + 4, len), 0); if (this.terr(...q) < -.5 || this.terr(...P(t, hw + 2)) < -.5) { const l = Math.min(8, len - t); solid.at(...((p) => [p[0], 0, p[1]])(P(t + l / 2, 0)), Math.atan2(dx, dz)); for (const s of [-1, 1]) { const o = s * (hw + 2.3); solid.box(o - .15, o + .15, -1.2, .95, -l / 2, l / 2, [.7, .68, .62], L.concrete); } if (t % 24 === 0) solid.box(-hw, hw, -5, -.4, -.5, .5, [.6, .58, .54], L.concrete); solid.box(-hw - 2.2, hw + 2.2, -.7, -.02, -l / 2, l / 2, [.5, .49, .46], L.concrete, 't'); addOb(...((p) => [p[0], p[1]])(P(t + l / 2, 0)), Math.atan2(dx, dz), [[-hw - 2.45, -hw - 2.15, -l / 2, l / 2, -1, .95], [hw + 2.15, hw + 2.45, -l / 2, l / 2, -1, .95]]); } }
      const dt = MAP.downtown, busy = a.x > dt[0] && a.x < dt[1] && a.z > dt[2] && a.z < dt[3];
      // palms and street lights
      if (e.art) for (let t = 9, i = 0; t < len - 8; t += 17, i++) for (const s of [-1, 1]) { const q = P(t, s * (hw + 1.4)); if (this.paved(...q, .4) || this.bldDist(...q) < 1 || this.terr(...q) < -.3) continue;
        if (i % 3 === 1) { solid.at(q[0], 0, q[1], Math.atan2(dz * s, -dx * s)); const st = [.42, .43, .42]; solid.rod([0, 0, 0], [0, 7.6, 0], .09, 6, st, L.metal, .06); solid.rod([0, 7.4, 0], [0, 8, 1.9], .05, 5, st, L.metal); solid.box(-.16, .16, 7.88, 8.04, 1.5, 2.3, [.5, .5, .48], L.plain); addOb(q[0], q[1], 0, [[-.12, .12, -.12, .12, 0, 8]]); } else if (R() < .8) trees.push(['palm', q[0], q[1], .85 + R() * .5, R() * 6]); }
      // wrecks and roadblocks
      for (let t = 12; t < len - 8; t += 14) if (R() < (busy ? .3 : e.art ? .13 : .1)) { const o = (R() < .5 ? -1 : 1) * (R() < .6 ? hw - 1.2 : hw * R() * .7), q = P(t, o), rot = Math.atan2(dx, dz) + (R() < .5 ? Math.PI : 0) + (R() < .65 ? (R() - .5) * .12 : (R() - .5) * 2.4), ty = R() < .2 ? 2 : R() < .4 ? 1 : 0; if (this.terr(...q) < -.3) continue; soft.rect(q[0], .1, q[1], rot, -.62, .62, -CARDIM[ty][1] * .4, CARDIM[ty][1] * .4, .75, .85); carGeo(solid.at(q[0], .03, q[1], rot), ty, WRECK[R() * WRECK.length | 0], true, R); const [w, l, h] = CARDIM[ty]; addOb(q[0], q[1], rot, [[-w / 2, w / 2, -l / 2, l / 2, 0, h * .55], [-w * .42, w * .42, -l * .22, l * .3, h * .55, h]], { car: 1 }); if (R() < .28) c.enter.push({ spots: [[q[0] + Math.cos(rot) * 1.6, .06, q[1] - Math.sin(rot) * 1.6]], x: q[0], z: q[1], r: 3, id: 'c' + e.id + '_' + t, tab: 'car' }); }
      if (busy && e.art && R() < .16 && len > 40) { const t = len * .5; for (let o = -hw + 1.4; o < hw - 2; o += 2.15) { if (R() < .3) continue; const q = P(t + (R() - .5) * 2, o), rot = Math.atan2(dx, dz) + (R() - .5) * .4; barrier(solid.at(q[0], .03, q[1], rot)); soft.rect(q[0], .1, q[1], rot, -.95, .95, -.22, .22, .5, .7); addOb(q[0], q[1], rot, [[-1, 1, -.3, .3, 0, .95]]); } }
      // litter
      for (let i = 0; i < len / 22; i++) { const q = P(R() * len, (R() - .5) * 2 * (hw + 1.5)); if (this.terr(...q) < -.2) continue; walk.at(q[0], 0, q[1], R() * 6); const s = .12 + R() * .25; mark.at(q[0], 0, q[1], R() * 6); mark.quad([-s, .07, s], [s, .07, s * .8], [s, .07, -s], [-s, .07, -s * .7], [[.7, .68, .6], [.45, .34, .2], [.3, .32, .34]][R() * 3 | 0], L.cloth); mark.at(0, 0, 0, 0); walk.at(0, 0, 0, 0); } }
    // buildings
    for (const B of this.bc.get(k) || []) building(this, B, solid, inside, addOb, c);
    // trees and brush
    for (let i = 0; i < 230; i++) { const x = X + R() * 256, z = Z + R() * 256, park = hits(this.parks, x, z), h = this.terr(x, z), rv = h < -.4; if (R() > (park ? .5 : rv ? .55 : h > 3 ? .16 : .42)) continue; if (h < -2 || this.paved(x, z, 3) || this.bldDist(x, z) < 2.4 || hits(this.parking, x, z) || hits(this.water, x, z) || this.onStrip(x, z, 25)) continue; const r = R(); trees.push([r < (park || rv ? .1 : .34) ? 'orange' : r < .48 && !rv ? 'palm' : 'oak', x, z, (r < .34 ? .85 : .8) + R() * .55, R() * 6]); }
    for (const s of Sites.list) if (this.ck(s.x, s.z) === k) Sites.build(s, solid, addOb, c);
    for (const t of trees) { t.y = this.terr(t[1], t[2]) - .05; if (t[0] !== 'orange' || 1) { const w = t[0] === 'palm' ? .2 : .24 * t[3]; addOb(t[1], t[2], 0, [[-w, w, -w, w, -4, t.y + 5]], { tree: t }); if (Math.abs(this.terr(t[1] + 1, t[2]) - t.y) < .12 && Math.abs(this.terr(t[1], t[2] + 1) - t.y) < .12) soft.disc(t[1], t.y + .1, t[2], t[0] === 'oak' ? 1.7 * t[3] : t[0] === 'orange' ? 1.5 * t[3] : .75, t[0] === 'palm' ? .55 : .62); } }
    this.trees.set(k, trees);
    const add = (g, mat, cast, ord) => { const q = g.build(); if (!q) return null; const m = new THREE.Mesh(q, mat); m.ord = ord; m.at = c; m.receiveShadow = true; m.castShadow = cast; c.group.add(m); return m; };
    add(lot, Mats.lot, false, 5); add(walk, Mats.walk, false, 4); add(road, Mats.road, false, 3); add(mark, Mats.mark, false, 2); add(solid, Mats.solid, true, 0); { const m = soft.build(); if (m) { m.renderOrder = 1; c.group.add(m); c.softM = m; } } c.inside = add(inside, Mats.world, false, 1);
    c.group.traverse(o => { o.matrixAutoUpdate = false; o.updateMatrix(); }); this.scene.add(c.group); this.chunks.set(k, c); return c;
  },
};

// ---------- buildings ----------
const PAL = {
  house: [0xd9c7a3, 0xc9b48f, 0xe3d8c0, 0xb9c0a8, 0xa9b4b8, 0xd8b99a, 0xcfa98a, 0xe8e0cf, 0x9fae9f], stucco: [0xd8bd93, 0xe0caa4, 0xc99f76, 0xe5d6b8], apt: [0xcdb592, 0xbfae97, 0xd9c8ac, 0xb79a7c], shop: [0xd4bd98, 0xb8a58a, 0xc7b8a2, 0x9f8f7c],
  office: [0xb8b4a8, 0xa39f94, 0xc7c0b0], brick: [0x9a5138, 0x8a4531, 0xa8664a], mission: [0xe8d9b8, 0xe3cda0, 0xefe3c8], campus: [0xb27a55, 0xc49a76, 0xd6c3a0], warehouse: [0xa9aaa3, 0x8f979a, 0xb0a48e, 0x8c9a8a], hospital: [0xdfdcd2, 0xd3d2c9], clinic: [0xd8d4c6, 0xc7cfcb], hangar: [0xb3b6b2, 0xa0a8aa] };
const WALLTEX = { house: [L.siding, L.stucco, L.stucco], brick: [L.brick], campus: [L.brick, L.stucco], office: [L.concrete, L.stucco], warehouse: [L.metal, L.concrete], hangar: [L.metal], shop: [L.stucco, L.brick, L.stucco] };
const FURN = { // w, d, h, builder(g), loot spots [x, y, z]
  shelf: [1.7, .45, 1.95, g => { const c = hex(0x8d8f8c); for (const y of [.12, .62, 1.12, 1.62]) g.box(-.85, .85, y, y + .04, -.22, .22, c, L.rust); for (const x of [-.83, .8]) for (const z of [-.21, .18]) g.box(x, x + .04, 0, 1.95, z, z + .04, c, L.rust); }, [[-.5, .66, 0], [.4, 1.16, 0], [.1, .16, 0]]],
  table: [1.6, .95, .76, g => { const c = hex(0x9a7049); g.box(-.8, .8, .7, .76, -.47, .47, c, L.wood); for (const x of [-.74, .66]) for (const z of [-.41, .33]) g.box(x, x + .08, 0, .7, z, z + .08, c, L.wood); }, [[-.3, .77, 0], [.45, .77, .15]]],
  counter: [2.2, .65, .95, g => { g.box(-1.1, 1.1, 0, .9, -.32, .3, hex(0xc9bda6), L.wood); g.box(-1.12, 1.12, .9, .95, -.34, .34, hex(0x6b6a66), L.concrete); for (let i = 0; i < 4; i++) g.box(-1.05 + i * .53, -.57 + i * .53, .12, .84, .3, .315, hex(0xb3a58c), L.wood); }, [[-.6, .96, 0], [.5, .96, 0]]],
  fridge: [.8, .75, 1.85, g => { g.box(-.4, .4, 0, 1.85, -.37, .34, hex(0xd6d6d0), L.rust); g.box(-.4, .4, .02, 1.2, .34, .39, hex(0xe0e0da), L.rust); g.box(.28, .33, .5, 1.05, .39, .43, hex(0x555555), L.plain); }, [[.7, .06, .5]]],
  sofa: [2.05, .9, .85, g => { const c = hex([0x6b4a3a, 0x59636b, 0x7a6a4a][Math.abs(g.ox * 7 | 0) % 3]); g.box(-1.02, 1.02, .08, .42, -.45, .45, c, L.cloth); g.box(-1.02, 1.02, .42, .85, -.45, -.2, c, L.cloth); g.box(-1.02, -.8, .42, .62, -.2, .45, c, L.cloth); g.box(.8, 1.02, .42, .62, -.2, .45, c, L.cloth); }, [[.2, .45, .1]]],
  bed: [1.45, 2.05, .55, g => { g.box(-.72, .72, 0, .3, -1.02, 1.02, hex(0x7a5a3c), L.wood); g.box(-.7, .7, .3, .52, -1, 1, hex(0xc8c2b4), L.cloth); g.box(-.71, .71, .34, .55, -.3, 1.01, hex([0x5d6f86, 0x86604f, 0x69785a][Math.abs(g.oz * 5 | 0) % 3]), L.cloth); g.box(-.35, .35, .52, .62, -.92, -.5, hex(0xe6e2d6), L.cloth); g.box(-.74, .74, 0, .95, -1.08, -1.02, hex(0x7a5a3c), L.wood); }, [[.3, .56, .3]]],
  locker: [1.05, .5, 1.9, g => { for (let i = 0; i < 2; i++) { g.box(-.52 + i * .52, i * .52 - .01, 0, 1.9, -.25, .22, hex(0x5f7469), L.rust); g.box(-.49 + i * .52, -.04 + i * .52, .06, 1.84, .22, .24, hex(0x6c8276), L.rust); } }, [[-.2, .06, .6], [.4, .06, .55]]],
  crate: [1, 1, .9, g => g.box(-.5, .5, 0, .9, -.5, .5, hex(0xb08a5a), L.planks), [[0, .91, 0]]],
  desk: [1.5, .75, .76, g => { const c = hex(0x86694c); g.box(-.75, .75, .7, .76, -.37, .37, c, L.wood); g.box(-.75, -.3, 0, .7, -.35, .35, c, L.wood); g.box(.68, .75, 0, .7, -.35, .35, c, L.wood); g.box(-.05, .45, .8, 1.15, -.2, -.14, hex(0x1b1c1e), L.plain); }, [[-.4, .77, .1]]],
  gurney: [.8, 2, .85, g => { g.box(-.38, .38, .7, .85, -1, 1, hex(0xcfd4d2), L.cloth); g.box(-.36, .36, .2, .26, -.9, .9, hex(0x8a8f90), L.metal); for (const x of [-.34, .3]) for (const z of [-.85, .81]) g.box(x, x + .04, 0, .7, z, z + .04, hex(0x8a8f90), L.metal); }, [[0, .86, .2]]],
};
const ROOMS = { house: ['sofa', 'table', 'bed', 'counter', 'fridge', 'shelf', 'bed', 'crate'], store: ['shelf', 'shelf', 'counter', 'shelf', 'fridge', 'shelf', 'table', 'crate'], office: ['desk', 'desk', 'locker', 'shelf', 'table', 'desk', 'sofa'], med: ['gurney', 'shelf', 'desk', 'gurney', 'locker', 'counter', 'shelf'], ind: ['crate', 'shelf', 'crate', 'locker', 'shelf', 'crate', 'table'], cop: ['locker', 'desk', 'locker', 'shelf', 'desk', 'locker', 'crate'] };
const lootKind = (B) => B.role === 'police' ? 'cop' : B.role === 'hospital' || B.role === 'clinic' || B.role === 'lab' || B.st === 'hospital' || B.st === 'clinic' ? 'med' : B.st === 'hangar' || B.role === 'terminal' ? 'air' : B.kd === 'industrial' || B.st === 'warehouse' || B.role === 'depot' ? 'ind' : B.st === 'office' || B.kd === 'campus' || B.role === 'cityhall' ? 'office' : B.kd === 'strip' || B.kd === 'downtown' && B.st !== 'house' && B.st !== 'apt' || B.st === 'shop' ? 'store' : 'house';

function building(city, B, g, inn, addOb, chunk) {
  const R = rng(B.i * 7919 + 13), W = B.W, D = B.D, w2 = W / 2, d2 = D / 2, fh = B.st === 'warehouse' || B.st === 'hangar' ? 5 : B.kd === 'residential' ? 2.9 : 3.5, H = B.F * fh, pal = PAL[B.st] || PAL.house, col = hex(pal[R() * pal.length | 0]), wl = WALLTEX[B.st] || [L.stucco], wt = wl[R() * wl.length | 0], y = 0;
  const kind = lootKind(B), house = kind === 'house' && B.F < 3, trim = col.map(v => v * .55 + .25), tint = col.map(v => Math.min(1, v * (wt === L.brick ? 1.5 : 1.12)));
  g.at(B.x, y, B.z, B.rot); inn.at(B.x, y, B.z, B.rot); g.amb = 1; const S = { front: [w2, 1], back: [w2, 1], left: [d2, 1], right: [d2, 1] };
  // side -> local point: s along the wall (left to right seen from outside), o outward offset
  const at = (side, s, h, o) => side === 'front' ? [s, h, d2 + o] : side === 'back' ? [-s, h, -d2 - o] : side === 'right' ? [w2 + o, h, -s] : [-w2 - o, h, s];
  const panel = (side, s0, s1, y0, y1, o, c, l, uv) => g.quad(at(side, s0, y0, o), at(side, s1, y0, o), at(side, s1, y1, o), at(side, s0, y1, o), c, l, uv);
  const dw = B.st === 'warehouse' || B.st === 'hangar' ? 3.4 : kind === 'store' || B.role ? 2 : 1.25, dh = dw > 3 ? 3.4 : 2.25, doorAt = clamp((R() - .5) * W * .5, -w2 + dw, w2 - dw), back = B.enter && D > 8;
  chunk.soft.rect(B.x, .1, B.z, B.rot, -w2, w2, -d2, d2, .85, .5); if (B.enter) chunk.soft.rect(B.x, .085, B.z, B.rot, -w2 + .18, w2 - .18, -d2 + .18, d2 - .18, .55, .5, true);
  const boxes = [], slots = {}; // window centres per wall
  for (const side in S) { const n = Math.max(0, Math.floor((S[side][0] * 2 - 1.2) / (house ? 3.4 : 3.1))), a = []; for (let i = 0; i < Math.min(n, 26); i++) a.push(((i + .5) / Math.min(n, 26) - .5) * (S[side][0] * 2 - .8)); slots[side] = a; }
  const isDoor = (side, s, ww) => side === 'front' && Math.abs(s - doorAt) < dw / 2 + ww / 2 + .25 || side === 'back' && back && Math.abs(s) < 1.25 / 2 + ww / 2 + .25;
  const store = kind === 'store', winW = store ? 2 : 1.2, winY = store ? .55 : .95, winT = store ? 2.6 : 2.15, wall = (inG, side, holes) => {
    const len = S[side][0], T = .18, seg = (s0, s1, y0, y1) => { if (s1 - s0 < .02) return; panel(side, s0, s1, y0, y1, 0, tint, wt);
      inn.amb = .72; const q = (s, h) => at(side, s, h, -T), ic = inCol; inn.quad(q(s1, y0), q(s0, y0), q(s0, y1), q(s1, y1), ic, L.wall); inn.amb = 1;
      const p = at(side, s0, 0, 0), r = at(side, s1, 0, -T); boxes.push([Math.min(p[0], r[0]), Math.max(p[0], r[0]), Math.min(p[2], r[2]), Math.max(p[2], r[2]), y0, y1 >= fh ? H : y1]); };
    const rev = (s, y0, y1, dir) => { const a = at(side, s, y0, 0), b = at(side, s, y0, -T), c = at(side, s, y1, -T), d = at(side, s, y1, 0); dir > 0 ? g.quad(a, b, c, d, trim, L.plain) : g.quad(b, a, d, c, trim, L.plain); };
    holes.sort((a, b) => a[0] - b[0]); let s = -len; for (const [h0, h1, y0, y1] of holes) { seg(s, h0, 0, fh); if (y0 > 0) { seg(h0, h1, 0, y0); g.quad(at(side, h0, y0, 0), at(side, h1, y0, 0), at(side, h1, y0, -T), at(side, h0, y0, -T), trim, L.plain); } seg(h0, h1, y1, fh); g.quad(at(side, h0, y1, -T), at(side, h1, y1, -T), at(side, h1, y1, 0), at(side, h0, y1, 0), trim, L.plain); rev(h0, y0, y1, 1); rev(h1, y0, y1, -1);
      if (y0 > 0) { const m = (h0 + h1) / 2; panel(side, m - .03, m + .03, y0, y1, -.08, trim, L.plain); panel(side, h0 - .08, h1 + .08, y0 - .1, y0, .04, trim, L.plain); } s = h1; } seg(s, len, 0, fh); };
  const inCol = [[.86, .8, .68], [.72, .78, .74], [.85, .72, .6], [.8, .8, .78]][R() * 4 | 0];
  if (B.enter) {
    for (const side in S) { const holes = []; if (side === 'front') holes.push([doorAt - dw / 2, doorAt + dw / 2, 0, dh]); if (side === 'back' && back) holes.push([-.62, .62, 0, 2.2]);
      for (const s of slots[side]) if (!isDoor(side, s, winW) && Math.abs(s) + winW / 2 < S[side][0] - .3) { if (R() < (wt === L.metal ? .15 : .6)) holes.push([s - winW / 2, s + winW / 2, winY, winT]); else panel(side, s - winW / 2, s + winW / 2, winY, winT, .05, [1, 1, 1], R() < .5 ? L.boarded : store ? L.shopglass : L.window, [0, 0, 1, 1]); } wall(inn, side, holes); }
    // open door leaves
    if (dw < 3) { const a = 1.25 + R() * .5, lf = (x, z, dir, r2) => { const c = Math.cos(a) * dir, s = Math.sin(a) * r2, wd = 1.15; g.quad([x, .02, z], [x + c * wd, .02, z + s * wd], [x + c * wd, 2.16, z + s * wd], [x, 2.16, z], hex(0x7c5a3c), L.wood); g.quad([x + c * wd, .02, z + s * wd], [x, .02, z], [x, 2.16, z], [x + c * wd, 2.16, z + s * wd], hex(0x7c5a3c), L.wood); }; lf(doorAt - dw / 2, d2, 1, 1); if (back) lf(.62, -d2, -1, -1); }
    // floor, ceiling
    const fl = kind === 'house' ? L.wood : kind === 'ind' || kind === 'air' ? L.concrete : L.tile, fc = kind === 'house' ? [.62, .45, .3] : kind === 'ind' || kind === 'air' ? [.55, .54, .5] : [.75, .74, .7];
    g.quad([-w2, .05, d2], [w2, .05, d2], [w2, .05, -d2], [-w2, .05, -d2], [.3, .3, .3], L.concrete); inn.at(B.x, y, B.z, B.rot); inn.amb = .8;
    inn.quad([-w2 + .1, .065, d2 - .1], [w2 - .1, .065, d2 - .1], [w2 - .1, .065, -d2 + .1], [-w2 + .1, .065, -d2 + .1], fc, fl); g.amb = .6; g.quad([-w2, fh - .02, -d2], [w2, fh - .02, -d2], [w2, fh - .02, d2], [-w2, fh - .02, d2], [.7, .69, .65], L.wall); g.amb = 1; inn.amb = .72;
    if (B.F > 1) for (const side in S) panel(side, -S[side][0], S[side][0], fh, H, 0, tint, wt, null);
    // partitions
    const part = (x0, x1, z0, z1) => { inn.box(x0, x1, .06, fh - .02, z0, z1, inCol, L.wall, 'tb'); boxes.push([x0, x1, z0, z1, 0, fh]); }; const small = W < 26 && D < 26 && wt !== L.metal; const zones = [[doorAt, d2 - .8], [0, -d2 + .8]];
    if (small && D > 7.5 && W > 6) { const zc = (R() - .5) * D * .2, gx = clamp((R() - .5) * W * .7, -w2 + 1.2, w2 - 1.2); part(-w2, gx - .65, zc - .07, zc + .07); part(gx + .65, w2, zc - .07, zc + .07); zones.push([gx, zc]); if (W > 10) { const xc = gx > 0 ? -w2 * .3 : w2 * .3, back2 = xc; part(back2 - .07, back2 + .07, -d2, zc - 1.7); zones.push([back2, zc - .9]); if (back) zones.push([0, -d2 + 1.4]); } }
    // furniture
    const list = ROOMS[kind === 'air' ? 'ind' : kind] || ROOMS.house, area = W * D, n = clamp(Math.round(area / (kind === 'house' ? 11 : 16)), 4, 26); B.spots = []; B.beds = [];
    const inW = w2 - .22, inD = d2 - .22, big = !small && area > 500;
    for (let t = 0, made = 0; t < n * 5 && made < n; t++) { const name = made < list.length ? list[made] : list[R() * list.length | 0], F = FURN[name]; let rot, x, z; const q = R() * 4 | 0;
      if (big && R() < .7) { rot = R() < .5 ? 0 : Math.PI; x = Math.round((R() - .5) * W * .8 / 3) * 3; z = Math.round((R() - .5) * D * .75 / 3.2) * 3.2; } else { rot = q * Math.PI / 2; const hd = F[1] / 2, hw = F[0] / 2; if (q === 0) { z = -inD + hd; x = (R() - .5) * 2 * (inW - hw); } else if (q === 2) { z = inD - hd; x = (R() - .5) * 2 * (inW - hw); } else if (q === 1) { x = -inW + hd; z = (R() - .5) * 2 * (inD - hw); } else { x = inW - hd; z = (R() - .5) * 2 * (inD - hw); } }
      const sw = Math.abs(Math.sin(rot)) > .5, hx = (sw ? F[1] : F[0]) / 2, hz = (sw ? F[0] : F[1]) / 2; if (Math.abs(x) + hx > inW + .05 || Math.abs(z) + hz > inD + .05) continue; if (zones.some(v => Math.abs(v[0] - x) < hx + 1 && Math.abs(v[1] - z) < hz + 1.1)) continue; if (boxes.some(b => b[4] < F[2] && x + hx > b[0] + .01 && x - hx < b[1] - .01 && z + hz > b[2] + .01 && z - hz < b[3] - .01 && !(b[5] < .1))) continue; if (F[2] > 1.2 && slots.front && z + hz > inD - .1) { if (R() < .5) continue; }
      boxes.push([x - hx, x + hx, z - hz, z + hz, 0, F[2]]); chunk.soft.rect(B.x + x * g.cs + z * g.sn, .088, B.z - x * g.sn + z * g.cs, B.rot, -hx + .05, hx - .05, -hz + .05, hz - .05, .38, .5); made++; const wx = B.x + x * g.cs + z * g.sn, wz = B.z - x * g.sn + z * g.cs, wr = B.rot + rot; inn.at(wx, .06, wz, wr); inn.amb = .85; F[3](inn); const c = Math.cos(wr), s = Math.sin(wr); for (const p of F[4]) B.spots.push([wx + p[0] * c + p[2] * s, .06 + p[1], wz - p[0] * s + p[2] * c]); if (name === 'bed') B.beds.push([wx, wz]); inn.at(B.x, y, B.z, B.rot); }
    for (let i = 0; i < 2; i++) { const x = (R() - .5) * W * .6, z = (R() - .5) * D * .6; if (!boxes.some(b => x > b[0] - .2 && x < b[1] + .2 && z > b[2] - .2 && z < b[3] + .2)) B.spots.push([B.x + x * g.cs + z * g.sn, .08, B.z - x * g.sn + z * g.cs]); }
    const wp = (x, z) => [B.x + x * g.cs + z * g.sn, B.z - x * g.sn + z * g.cs]; B.doors = [[wp(doorAt, d2 + .9), wp(doorAt, d2 - 1)]]; if (back) B.doors.push([wp(0, -d2 - .9), wp(0, -d2 + 1)]);
    chunk.enter.push({ spots: B.spots, x: B.x, z: B.z, r: B.r, id: 'b' + B.i, tab: kind, B, beds: B.beds }); inn.amb = 1;
    if (B.F > 1) boxes.push([-w2, w2, -d2, d2, fh, H]);
  } else {
    for (const side in S) panel(side, -S[side][0], S[side][0], 0, H, 0, tint, wt); boxes.push([-w2, w2, -d2, d2, 0, H]);
    if (wt === L.metal && W > 9) panel('front', doorAt - 1.9, doorAt + 1.9, 0, 3.6, .05, [.5, .52, .52], L.metal); else panel('front', doorAt - .6, doorAt + .6, 0, 2.2, .05, [.62, .5, .38], R() < .5 ? L.boarded : L.wood, R() < .5 ? [0, 0, 1, 1.6] : null);
    if (Math.min(W, D) > 4.5 && wt !== L.metal) for (const side in S) for (const s of slots[side]) if (!isDoor(side, s, winW) && Math.abs(s) + winW / 2 < S[side][0]) panel(side, s - winW / 2, s + winW / 2, winY, winT, .05, [1, 1, 1], R() < .42 ? L.boarded : store ? L.shopglass : L.window, [0, 0, 1, 1]);
  }
  // upper windows
  if (wt !== L.metal) for (let f = 1; f < B.F; f++) for (const side in S) for (const s of slots[side]) if (Math.abs(s) + .6 < S[side][0]) panel(side, s - .62, s + .62, f * fh + .9, f * fh + 2.2, .05, [1, 1, 1], R() < .12 ? L.boarded : L.window, [0, 0, 1, 1]);
  if (B.F > 2) for (const side in S) for (let f = 1; f <= B.F; f++) panel(side, -S[side][0] - .06, S[side][0] + .06, f * fh - .16, f * fh + .06, .07, trim, L.concrete);
  // roof
  const pitched = B.F <= 2 && Math.min(W, D) < 24 && !store && kind !== 'ind' && kind !== 'air' && B.st !== 'office' || B.st === 'mission' && Math.min(W, D) < 30, clay = B.st === 'mission' || B.st === 'stucco' || R() < .28;
  if (pitched) { const e = Math.min(W, D) > 5 ? .5 : .2, rl = clay ? L.clay : L.shingle, rc = clay ? hex([0xb5623c, 0xa85a38, 0xc07048][R() * 3 | 0]) : hex([0x6d655c, 0x574f49, 0x7a6d5e, 0x5a6066][R() * 4 | 0]), sw = D > W, a = (sw ? D : W) / 2 + e, b = (sw ? W : D) / 2 + e, rh = b * (clay ? .36 : .46), Pp = (u, h, v) => sw ? [v, h, -u] : [u, h, v], y0 = H - .02, wing = (R() < .5);
    const hip = wing ? Math.min(b * .8, a * .7) : 0; g.quad(Pp(-a, y0, b), Pp(a, y0, b), Pp(a - hip, y0 + rh, 0), Pp(-a + hip, y0 + rh, 0), rc, rl); g.quad(Pp(a, y0, -b), Pp(-a, y0, -b), Pp(-a + hip, y0 + rh, 0), Pp(a - hip, y0 + rh, 0), rc, rl);
    if (hip) { g.tri(Pp(a, y0, b), Pp(a, y0, -b), Pp(a - hip, y0 + rh, 0), rc, rl); g.tri(Pp(-a, y0, -b), Pp(-a, y0, b), Pp(-a + hip, y0 + rh, 0), rc, rl); } else { g.tri(Pp(a - e, y0, b - e), Pp(a - e, y0, -b + e), Pp(a - e, y0 + rh * .97, 0), tint, wt); g.tri(Pp(-a + e, y0, -b + e), Pp(-a + e, y0, b - e), Pp(-a + e, y0 + rh * .97, 0), tint, wt); }
    const E = trim; g.quad(Pp(-a, y0 - .16, b), Pp(a, y0 - .16, b), Pp(a, y0 + .01, b), Pp(-a, y0 + .01, b), E, L.plain); g.quad(Pp(a, y0 - .16, -b), Pp(-a, y0 - .16, -b), Pp(-a, y0 + .01, -b), Pp(a, y0 + .01, -b), E, L.plain); g.quad(Pp(-a, y0 - .01, -b), Pp(a, y0 - .01, -b), Pp(a, y0 - .01, b), Pp(-a, y0 - .01, b), E, L.plain);
    if (house && R() < .4 && W > 7) { const cx = (R() - .5) * W * .5, cz = -D * .18; g.box(cx - .4, cx + .4, H, H + rh + .9, cz - .3, cz + .3, hex(0x96563c).map(v => v * 1.4), L.brick, 'b'); }
    if (house && W > 7 && R() < .55) { const pw = 1.7; g.quad([doorAt - pw, 2.75, d2 + 1.9], [doorAt + pw, 2.75, d2 + 1.9], [doorAt + pw, 2.95, d2 - .02], [doorAt - pw, 2.95, d2 - .02], rc, rl); g.quad([doorAt - pw, 2.7, d2], [doorAt + pw, 2.7, d2], [doorAt + pw, 2.68, d2 + 1.9], [doorAt - pw, 2.68, d2 + 1.9], E, L.plain); for (const x of [-pw + .1, pw - .1]) { g.box(doorAt + x - .07, doorAt + x + .07, 0, 2.72, d2 + 1.7, d2 + 1.84, E, L.plain, 'tb'); boxes.push([doorAt + x - .07, doorAt + x + .07, d2 + 1.7, d2 + 1.84, 0, 2.7]); } g.box(doorAt - pw, doorAt + pw, 0, .07, d2, d2 + 1.9, [.7, .68, .64], L.concrete, 'bk'); }
  } else { const pr = .7; g.quad([-w2, H, d2], [w2, H, d2], [w2, H, -d2], [-w2, H, -d2], [.42, .41, .4], L.concrete); for (const side in S) { const q = S[side][0]; panel(side, -q, q, H - .01, H + pr, .04, tint, wt); g.quad(at(side, q, H - .01, -.2), at(side, -q, H - .01, -.2), at(side, -q, H + pr, -.2), at(side, q, H + pr, -.2), tint, wt); g.quad(at(side, -q, H + pr, .08), at(side, q, H + pr, .08), at(side, q, H + pr, -.22), at(side, -q, H + pr, -.22), trim, L.concrete); }
    if (W > 9 && D > 9) for (let i = 0; i < Math.min(5, W * D / 260 + 1); i++) { const x = (R() - .5) * W * .6, z = (R() - .5) * D * .6; g.box(x - .8, x + .8, H, H + 1.1, z - .6, z + .6, [.5, .51, .5], L.rust, 'b'); }
    if (store) { const aw = Math.min(W - .6, 14), ac = hex([0x8f2f22, 0x2f5a4d, 0xb0702a, 0x34456a][R() * 4 | 0]), x = clamp(doorAt, -w2 + aw / 2 + .3, w2 - aw / 2 - .3); g.quad([x - aw / 2, 2.75, d2 + 1.4], [x + aw / 2, 2.75, d2 + 1.4], [x + aw / 2, 3.15, d2 + .02], [x - aw / 2, 3.15, d2 + .02], ac, L.cloth); g.quad([x + aw / 2, 2.74, d2 + 1.4], [x - aw / 2, 2.74, d2 + 1.4], [x - aw / 2, 3.14, d2 + .02], [x + aw / 2, 3.14, d2 + .02], ac, L.cloth);
      if (W > 6) { const s = R() * 16 | 0, j = s & 3, sw = Math.min(W * .7, 5.6), sh = sw / 4, sy = Math.min(H - sh * .35, H + pr + .15 - sh * .5); const xx = clamp(doorAt, -w2 + sw / 2, w2 - sw / 2); g.quad([xx - sw / 2, sy, d2 + .12], [xx + sw / 2, sy, d2 + .12], [xx + sw / 2, sy + sh, d2 + .12], [xx - sw / 2, sy + sh, d2 + .12], [1, 1, 1], L.sign0 + (s >> 2), [0, 1 - (j + 1) / 4, 1, 1 - j / 4]); g.box(xx - sw / 2 - .05, xx + sw / 2 + .05, sy - .05, sy + sh + .05, d2 + .03, d2 + .11, [.2, .2, .2], L.metal, 'k'); } } }
  if (B.name === 'Old Mission Hotel') missionInn(g, w2, d2, H, boxes);
  addOb(B.x, B.z, B.rot, boxes, { B });
}
function missionInn(g, w, d, H) { // bell tower, domes and an arcade
  const c = hex(0xe8d9b8), r = hex(0xb5623c); for (const [x, z, s, h] of [[-w * .72, d * .7, 3.4, 13], [w * .68, d * .62, 2.6, 8], [w * .1, -d * .3, 3, 9]]) { g.box(x - s, x + s, H, H + h, z - s, z + s, c, L.stucco, 'b'); for (const q of [-s * .5, s * .5]) g.box(x + q - .6, x + q + .6, H + h - 3.4, H + h - .8, z - s - .05, z + s + .05, [.03, .03, .03], L.plain, 'tb'); g.lathe(x, z, [[s * 1.15, H + h], [s * 1.1, H + h + .8], [s * .95, H + h + 1.9], [s * .6, H + h + 2.9], [s * .2, H + h + 3.5], [.08, H + h + 3.6], [.06, H + h + 5]], 14, r, L.clay); }
  for (let x = -w + 2; x < w - 2; x += 4) { g.box(x - .35, x + .35, 0, 4.2, d + 2.4, d + 3, c, L.stucco, 'b'); } g.box(-w, w, 4.2, 5, d - .1, d + 3.1, c, L.stucco); }

// ---------- vehicles & street props ----------
const CARDIM = [[1.85, 4.6, 1.45], [1.95, 5.4, 1.85], [2.05, 5, 1.95]]; // sedan, pickup, van
const WRECK = [0x7d2a1f, 0x3b5568, 0x8d8a80, 0x51564a, 0xa3977c, 0x2c2e30, 0x6d6f6c, 0x7a5a2c].map(hex);
function carGeo(g, type, col, wreck, R) {
  const [w, l, h] = CARDIM[type], x = w / 2, z = l / 2, bl = wreck ? L.rust : L.plain, gl = [1, 1, 1], prof = [[[-z, .45], [-z + .05, .82], [-z * .72, .92], [-z * .42, .96], [-z * .16, h], [z * .42, h], [z * .74, .98], [z - .04, .92], [z, .5]], [[-z, .5], [-z + .05, 1], [-z * .72, 1.1], [-z * .42, 1.14], [-z * .2, h], [z * .16, h], [z * .22, 1.14], [z, 1.12], [z, .55]], [[-z, .5], [-z + .04, .95], [-z * .82, 1.08], [-z * .72, 1.12], [-z * .46, h], [z * .94, h], [z - .02, 1.1], [z, 1], [z, .5]]][type];
  const base = .3, n = prof.length, inset = (y) => y > 1.16 ? .16 : y > .9 ? .05 : 0; // front of the car faces -z
  for (let i = 0; i < n - 1; i++) { const [z0, y0] = prof[i], [z1, y1] = prof[i + 1], a = x - inset(y0), b = x - inset(y1); g.quad([a, y0, z0], [-a, y0, z0], [-b, y1, z1], [b, y1, z1], col, bl); }
  g.quad([-x, base, -z], [-x, prof[0][1], -z], [x, prof[0][1], -z], [x, base, -z], col, bl); g.quad([x, base, z], [x, prof[n - 1][1], z], [-x, prof[n - 1][1], z], [-x, base, z], col, bl);
  for (const s of [1, -1]) for (let i = 0; i < n - 1; i++) { const [z0, y0] = prof[i], [z1, y1] = prof[i + 1], a = s * (x - inset(y0)), b = s * (x - inset(y1)), m = s * x; const low = .62; // side: lower skirt then upper body
    const q = (p1, p2, p3, p4) => s > 0 ? g.quad(p2, p1, p4, p3, col, bl) : g.quad(p1, p2, p3, p4, col, bl); if (Math.abs(z1 - z0) < .02) continue; q([m, base, z0], [m, base, z1], [m, Math.min(low, y1), z1], [m, Math.min(low, y0), z0]); if (y0 > low || y1 > low) q([m, low, z0], [m, low, z1], [b, Math.max(low, y1), z1], [a, Math.max(low, y0), z0]); }
  // glass
  const G = L.shopglass, top = h - .1, bot = type === 0 ? 1.0 : 1.18, pz = prof[3][0], tz = prof[4][0], rz = prof[5][0], ez = prof[6][0], gx = x - .11; const ws = (z0, y0, z1, y1, dir) => { const a = x - .22, o = .025 * dir; dir < 0 ? g.quad([a, y0, z0 + o], [-a, y0, z0 + o], [-a, y1, z1 + o], [a, y1, z1 + o], gl, G, [.05, .05, .45, .95]) : g.quad([-a, y0, z0 + o], [a, y0, z0 + o], [a, y1, z1 + o], [-a, y1, z1 + o], gl, G, [.05, .05, .45, .95]); }; if (!(wreck && R && R() < .4)) ws(pz + .06, bot, tz - .03, top, -1); if (type !== 1) ws(lerp(ez, rz, .12) + .012, bot, rz + .03, top, 1); else ws(ez + .01, bot, rz + .02, top, 1);
  const sideG = (z0, z1, z2, z3) => { for (const s of [1, -1]) { const p = [[s * (x - .02), bot, z0], [s * (x - .02), bot, z3], [s * gx * .945, top, z2], [s * gx * .945, top, z1]]; s > 0 ? g.quad(p[1], p[0], p[3], p[2], gl, G, [.05, .05, .45, .95]) : g.quad(p[0], p[1], p[2], p[3], gl, G, [.05, .05, .45, .95]); } }; const mid = type === 0 ? .2 : type === 1 ? rz - .05 : -.35; sideG(pz + .35, tz + .1, mid - .06, mid - .06); if (type === 0) sideG(mid + .06, mid + .06, rz - .1, ez - .3); if (type === 2) { sideG(.05, .05, 1.1, 1.1); }
  // lights, bumpers, bed
  const lamp = wreck ? [.35, .34, .3] : [.95, .93, .85]; for (const s of [-1, 1]) { g.box(s * x * .72 - .2, s * x * .72 + .2, prof[0][1] - .02 + .06, prof[0][1] + .2, -z - .0, -z + .1, lamp, L.plain, 'kb'.slice(1)); g.box(s * x * .8 - .14, s * x * .8 + .14, .72, .92, z - .08, z + .02, [.45, .04, .03], L.plain); } g.box(-x + .05, x - .05, .34, .52, -z - .07, -z + .05, [.12, .12, .12], L.plain); g.box(-x + .05, x - .05, .34, .52, z - .05, z + .07, [.12, .12, .12], L.plain); g.box(-x * .5, x * .5, .56, .7, -z - .02, -z + .02, [.06, .06, .06], L.metal);
  if (type === 1) { g.box(-x + .1, x - .1, 1.1, 1.13, z * .27, z - .08, [.04, .04, .04], L.metal); }
  for (const s of [-1, 1]) for (const q of [-z * .62, z * .6]) { const flat = wreck && R && R() < .45, wy = flat ? .24 : .33; g.rod([s * (x - .22), wy, q], [s * (x + .015), wy, q], .46, 12, [.012, .012, .012], L.plain); if (!wreck) continue; g.rod([s * (x - .2), wy, q], [s * (x + .03), wy, q], .34, 12, [.03, .03, .03], L.plain); g.rod([s * (x - .1), wy, q], [s * (x + .045), wy, q], .19, 9, [.4, .39, .37], L.rust); }
}
function barrier(g) { const c = [.75, .73, .68]; g.box(-1, 1, 0, .28, -.3, .3, c, L.concrete, 'tb'); g.quad([-1, .28, .3], [1, .28, .3], [1, .95, .1], [-1, .95, .1], c, L.concrete); g.quad([1, .28, -.3], [-1, .28, -.3], [-1, .95, -.1], [1, .95, -.1], c, L.concrete); g.quad([-1, .95, .1], [1, .95, .1], [1, .95, -.1], [-1, .95, -.1], c, L.concrete); for (const s of [-1, 1]) g.box(s - .001, s + .001, .28, .95, -.15, .15, c, L.concrete); }

// ---------- military camps, crash sites, landmarks ----------
const Sites = {
  list: [],
  init(seed) {
    const R = rng(seed + 5), camp = (x, z, rot, name) => this.list.push({ t: 'camp', x, z, rot, name });
    camp(-3010, 2280, .2, 'Municipal Airport camp'); camp(-330, -2060, 1.3, 'Flabob camp'); camp(2310, -330, .6, 'City College camp'); camp(2940, -2560, 0, 'Fairmount camp'); camp(1420, 1150, .8, 'Magnolia Center camp');
    for (const s of this.list) { let best = [s.x, s.z], bd = -1; for (let i = 0; i < 260; i++) { const a = i * 2.4, r = Math.sqrt(i) * 9, x = s.x + Math.cos(a) * r, z = s.z + Math.sin(a) * r; if (City.isWater(x, z)) continue; const d = Math.min(City.bldDist(x, z), 26, City.paved(x, z, 14) ? 0 : 99) - r * .04 - (City.strips.some(q => q.run && segD(...q.a, ...q.b, x, z) < 36) ? 40 : 0); if (d > bd) { bd = d; best = [x, z]; } } [s.x, s.z] = best; }
    for (let i = 0; i < 4; i++) for (let t = 0; t < 400; t++) { const x = lerp(City.b[0] + 300, City.b[1] - 300, R()), z = lerp(City.b[2] + 300, City.b[3] - 300, R()); if (City.bldDist(x, z) > 16 && !City.paved(x, z, 9) && !City.isWater(x, z) && Math.abs(City.terr(x, z)) < 1 && City.road(x, z, 200)) { this.list.push({ t: 'heli', x, z, rot: R() * 6, name: 'Crash site' }); break; } }
    const m = MAP.mount; this.list.push({ t: 'peak', x: m.x, z: m.z, rot: 0, name: 'Mt. Rubidoux summit' }); this.list.push({ t: 'navel', x: 630, z: 2659, rot: 0, name: 'Parent Navel Orange Tree' });
  },
  build(s, g, addOb, c) {
    const R = rng(s.x * 13 + s.z), P = (x, z) => [s.x + x * Math.cos(s.rot) + z * Math.sin(s.rot), s.z - x * Math.sin(s.rot) + z * Math.cos(s.rot)], Y = (x, z) => City.terr(...P(x, z)), at = (x, z, r = 0) => { const q = P(x, z); return g.at(q[0], City.terr(...q), q[1], s.rot + r); }, ob = (x, z, r, b) => { const q = P(x, z); addOb(q[0], q[1], s.rot + r, b.map(v => [...v.slice(0, 4), v[4] + City.terr(...q), v[5] + City.terr(...q)])); }, spots = [], spot = (x, y, z) => { const q = P(x, z); spots.push([q[0], City.terr(...q) + y, q[1]]); };
    if (s.t === 'camp') { const od = hex(0x6d6b4c), tan = hex(0xb19c70);
      for (const [x, z, r] of [[-7, -5, 0], [7, -5, 0], [0, 7, Math.PI / 2]]) { at(x, z, r); const w = 2.6, l = 4, h = 2.9; g.quad([w, 0, l], [w, 0, -l], [w * .9, 1.7, -l], [w * .9, 1.7, l], od, L.cloth); g.quad([-w, 0, -l], [-w, 0, l], [-w * .9, 1.7, l], [-w * .9, 1.7, -l], od, L.cloth); g.quad([w, 1.65, l], [w, 1.65, -l], [0, h, -l], [0, h, l], od, L.cloth); g.quad([-w, 1.65, -l], [-w, 1.65, l], [0, h, l], [0, h, -l], od, L.cloth); g.amb = .4; g.quad([w * .88, 0, -l], [w * .88, 0, l], [w * .85, 1.7, l], [w * .85, 1.7, -l], od, L.cloth); g.quad([-w * .88, 0, l], [-w * .88, 0, -l], [-w * .85, 1.7, -l], [-w * .85, 1.7, l], od, L.cloth); g.quad([0, h - .05, l], [0, h - .05, -l], [w, 1.6, -l], [w, 1.6, l], od, L.cloth); g.quad([0, h - .05, -l], [0, h - .05, l], [-w, 1.6, l], [-w, 1.6, -l], od, L.cloth); g.amb = 1; g.quad([w, 0, -l], [-w, 0, -l], [-w * .9, 1.7, -l], [w * .9, 1.7, -l], od, L.cloth); g.tri([w * .95, 1.65, -l], [-w * .95, 1.65, -l], [0, h, -l], od, L.cloth);
        FURN.crate[3](g); const q = P(x, z); g.at(q[0] + Math.sin(s.rot + r) * -2.6, Y(x, z), q[1] - Math.cos(s.rot + r) * 2.6, s.rot + r); FURN.locker[3](g); ob(x, z, r, [[-w, -w * .86, -l, l, 0, 1.8], [w * .86, w, -l, l, 0, 1.8], [-w, w, -l - .1, -l, 0, 2], [-.5, .5, -.5, .5, 0, .9]]); const cr = Math.cos(r), sr = Math.sin(r), sp = (lx, y, lz) => spot(x + lx * cr + lz * sr, y, z - lx * sr + lz * cr); sp(0, .93, 0); sp(-1.4, .05, -2); sp(1.4, .05, 1.5); sp(1.2, .05, -2.6); }
      for (let i = 0; i < 26; i++) { if (i % 7 === 3) continue; const a = i / 26 * 6.283, x = Math.cos(a) * 15.5, z = Math.sin(a) * 14; if (i % 2) { at(x, z, -a + Math.PI / 2); barrier(g); ob(x, z, -a + Math.PI / 2, [[-1, 1, -.3, .3, 0, .95]]); } else { at(x, z, -a + Math.PI / 2); for (let y = 0; y < 3; y++) for (let k = -1; k <= 1; k++) g.box(k * .62 - .3 + (y & 1) * .12, k * .62 + .3 + (y & 1) * .12, y * .27, y * .27 + .26, -.2, .2, tan, L.cloth); ob(x, z, -a + Math.PI / 2, [[-1, 1, -.22, .22, 0, .85]]); } }
      at(0, -13, 1.2); carGeo(g, 2, hex(0x666a4b), true, R); ob(0, -13, 1.2, [[-1, 1, -2.5, 2.5, 0, 1.95]]); at(0, 0); g.rod([0, 0, 0], [0, 8, 0], .06, 6, [.4, .4, .4], L.metal); g.box(.05, 1.8, 6.7, 7.8, -.01, .01, hex(0x9c2c20), L.cloth); spot(3, .06, 1); c.enter.push({ spots, x: s.x, z: s.z, r: 14, id: 's' + (s.x | 0), tab: 'mil' });
    } else if (s.t === 'heli') { const od = hex(0x3f4433); at(0, 0); g.lathe(0, 0, [[.3, .1], [1.5, .5], [1.75, 1.2], [1.5, 2.1], [.8, 2.5], [.1, 2.6]], 12, od, L.rust, 1.9); g.box(-.5, .5, 1.4, 2.1, 2.5, 7.5, od, L.rust); g.box(-.08, .08, 1.7, 3.4, 6.9, 7.8, od, L.rust); g.box(-6, 5, 2.68, 2.74, -.2, .2, [.05, .05, .05], L.metal); g.box(-.18, .18, .3, .36, -5, 4, [.05, .05, .05], L.metal); g.box(1.4, 1.8, .8, 1.9, -1, 1, [.02, .02, .02], L.plain); g.quad([-1.2, 1.3, -3], [1.2, 1.3, -3], [.9, 2.2, -1.9], [-.9, 2.2, -1.9], [1, 1, 1], L.shopglass, [0, 0, 1, 1]); for (let i = 0; i < 9; i++) { const x = (R() - .5) * 14, z = (R() - .5) * 14; at(x, z, R() * 6); g.box(-.4, .5, 0, .1 + R() * .25, -.3, .25, od, L.rust); } ob(0, 0, 0, [[-1.6, 1.6, -3, 3, 0, 2.5], [-.5, .5, 2.5, 7.5, 0, 2.1]]); for (const p of [[2.8, 1], [-2.7, -1.5], [3.2, -2.4], [-3, 2.6], [1, -4.6]]) spot(p[0], .08, p[1]); c.enter.push({ spots, x: s.x, z: s.z, r: 8, id: 's' + (s.x | 0), tab: 'mil' }); }
    else if (s.t === 'peak') { const st = hex(0xcdbf9d); at(0, 0); g.box(-1.5, 1.5, -1, .7, -1.5, 1.5, st, L.rock, 'b'); g.box(-.3, .3, .7, 9, -.3, .3, [.85, .83, .78], L.concrete); g.box(-2, 2, 6, 6.6, -.3, .3, [.85, .83, .78], L.concrete); ob(0, 0, 0, [[-1.5, 1.5, -1.5, 1.5, -1, .7], [-.3, .3, -.3, .3, .7, 9]]);
      at(-16, 16); g.box(-2.2, 2.2, -2, 8, -2.2, 2.2, st, L.rock, 'b'); for (const [r] of [[0], [1.57], [3.14], [4.71]]) { at(-16, 16, r); g.box(-.7, .7, 4.4, 6.8, 2.2, 2.26, [.03, .03, .03], L.plain, 'k'); } at(-16, 16); g.lathe(0, 0, [[2.6, 8], [2.3, 9], [1.2, 10.2], [.1, 10.7]], 12, hex(0xb5623c), L.clay); ob(-16, 16, 0, [[-2.2, 2.2, -2.2, 2.2, -2, 9]]); at(5, 3); FURN.crate[3](g); ob(5, 3, 0, [[-.5, .5, -.5, .5, 0, .9]]); spot(5, .95, 3); spot(3, .05, 4); spot(-13, .05, 13); c.enter.push({ spots, x: s.x, z: s.z, r: 8, id: 's' + (s.x | 0), tab: 'camp' }); }
    else if (s.t === 'navel') { const f = [.08, .08, .08]; for (let i = 0; i < 4; i++) { at(0, 0, i * Math.PI / 2); g.box(-4, 4, .1, .16, 3.97, 4.03, f, L.metal); g.box(-4, 4, 1.3, 1.36, 3.97, 4.03, f, L.metal); if (i !== 1) for (let x = -4; x <= 4; x += .4) g.box(x - .015, x + .015, 0, 1.5, 3.985, 4.015, f, L.metal, 'tb'); else for (let x = -4; x <= 4; x += .4) if (Math.abs(x) > 1) g.box(x - .015, x + .015, 0, 1.5, 3.985, 4.015, f, L.metal, 'tb'); if (i !== 1) ob(0, 0, i * Math.PI / 2, [[-4, 4, 3.95, 4.05, 0, 1.4]]); } City.trees.get(c.i + ',' + c.j); c.navel = [s.x, s.z]; }
  },
};
