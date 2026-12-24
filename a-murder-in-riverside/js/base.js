// Geometry builder and map index for the ProxyDriver 9000 Riverside data.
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

};

// ---------- cars ----------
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

