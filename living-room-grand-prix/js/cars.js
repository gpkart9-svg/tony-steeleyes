// Car models. Every car is a lofted body shell plus small parts, painted through one canvas atlas.
import * as THREE from 'three';
import { mergeGeometries } from '../lib/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from '../lib/RoundedBoxGeometry.js';

export const CAR_SCALE = 1;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a, b) => Math.min(b, Math.max(a, x));

// smooth curve through [z, value] points that never overshoots
export function curve(pts) {
  if (typeof pts === 'number') return () => pts;
  const n = pts.length, X = pts.map(p => p[0]), Y = pts.map(p => p[1]), d = [], m = [];
  for (let i = 0; i < n - 1; i++) d[i] = (Y[i + 1] - Y[i]) / (X[i + 1] - X[i]);
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  return z => {
    if (z <= X[0]) return Y[0]; if (z >= X[n - 1]) return Y[n - 1];
    let i = 0; while (z > X[i + 1]) i++;
    const h = X[i + 1] - X[i], t = (z - X[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * Y[i] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * Y[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

/* ---------- part collector ---------- */
export class Kit {
  constructor() { this.b = {}; }
  add(mat, g, pos, rot, scl) {
    if (rot || pos || scl) {
      const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(rot || [0, 0, 0])));
      g.applyMatrix4(new THREE.Matrix4().compose(V(...(pos || [0, 0, 0])), q, V(...(scl || [1, 1, 1]))));
    }
    if (g.index) g = g.toNonIndexed();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    (this.b[mat] ||= []).push(g); return this;
  }
  box(mat, w, h, l, pos, r = .03, rot) { return this.add(mat, new RoundedBoxGeometry(w, h, l, 2, Math.min(r, w / 2.01, h / 2.01, l / 2.01)), pos, rot); }
  boxes(mat, w, h, l, [x, y, z], r, rot) { this.box(mat, w, h, l, [x, y, z], r, rot); return this.box(mat, w, h, l, [-x, y, z], r, rot && [rot[0], -rot[1], -rot[2]]); }
  cyl(mat, r1, r2, h, pos, rot, seg = 20) { return this.add(mat, new THREE.CylinderGeometry(r1, r2, h, seg), pos, rot); }
  ball(mat, r, pos, scl, rot) { return this.add(mat, new THREE.SphereGeometry(r, 22, 16), pos, rot, scl); }
  tube(mat, pts, r, closed = false, tension = .5, seg) { return this.add(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => V(...p)), closed, 'catmullrom', tension), seg || pts.length * 5, r, 8, closed)); }
  bar(mat, a, b, r) { const A = V(...a), B = V(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), 10);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.clone().normalize())); const c = A.add(B).multiplyScalar(.5); g.translate(c.x, c.y, c.z); return this.add(mat, g); }
  lathe(mat, pts, pos, rot, seg = 28) { return this.add(mat, new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), seg), pos, rot); }
  shape(mat, pts, depth, pos, rot, bev = .015) { const s = new THREE.Shape(pts.map(p => new THREE.Vector2(...p)));
    return this.add(mat, new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: 2 }), pos, rot); }
  // round lamp facing +z (dir 1) or -z (dir -1), mirrored left and right
  lamp(kind, x, y, z, r, dir = 1, both = true) {
    for (const s of both ? [1, -1] : [1]) {
      this.lathe('chrome', [[r * .98, 0], [r * 1.18, .0], [r * 1.2, .05], [r * 1.02, .075], [r * .98, .03]], [x * s, y, z - .03 * dir], [Math.PI / 2 * dir, 0, 0], 24);
      this.ball(kind, r, [x * s, y, z + .015 * dir], [1, 1, .38]);
    } return this;
  }
  // chrome bar bumper following a gentle plan curve
  bumper(z, y, hw, dir, h = .07, mat = 'chrome', wrap = .22) {
    const pts = []; for (let i = -8; i <= 8; i++) { const t = i / 8; pts.push([t * hw, y, z - dir * wrap * Math.pow(Math.abs(t), 4)]); }
    const c = new THREE.CatmullRomCurve3(pts.map(p => V(...p))), g = new THREE.TubeGeometry(c, 34, h, 10);
    const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, y + (p.getY(i) - y) * 1.25);
    this.add(mat, g); return this.ball(mat, h, [hw, y, z - dir * wrap], [1, 1.25, 1]).ball(mat, h, [-hw, y, z - dir * wrap], [1, 1.25, 1]);
  }
  seat(x, y, z, mat = 'seat') { this.box(mat, .46, .14, .46, [x, y, z], .06); return this.box(mat, .46, .56, .14, [x, y + .26, z - .25], .06, [-.18, 0, 0]); }
  wheelAt(x, y, z, tilt = -.5) { this.add('dark', new THREE.TorusGeometry(.15, .02, 8, 22), [x, y, z], [tilt, 0, 0]); return this.bar('metal', [x, y, z], [x, y - .1, z + .22], .015).box('metal', .27, .02, .02, [x, y, z], .008); }
  driver(x, y, z) { this.ball('acc', .155, [x, y + .42, z], [1, 1.02, 1.08]); this.box('glass', .22, .085, .1, [x, y + .43, z + .115], .035); return this.box('suit', .36, .4, .26, [x, y + .12, z], .1).box('suit', .1, .1, .36, [x + .16, y + .14, z + .2], .04, [.3, .25, 0]).box('suit', .1, .1, .36, [x - .16, y + .14, z + .2], .04, [.3, -.25, 0]); }
}

/* ---------- body shell ---------- */
// atlas: side(+x), side(-x), top, then front cap, rear cap, swatches
function makeAtlas(sp, px) {
  const L = sp.z1 - sp.z0 + .1, W = sp.W || 2.2, H = sp.H, p = px / L, cw = W * p, hh = H * p;
  return { p, w: px, h: Math.ceil(hh * 3 + cw + 8), hh, cw, z0: sp.z0 - .05, z1: sp.z1 + .05, W,
    side: (s, z, y) => [s > 0 ? (sp.z1 + .05 - z) * p : (z - sp.z0 + .05) * p, (s > 0 ? hh : 2 * hh) - y * p],
    top: (z, x) => [(z - sp.z0 + .05) * p, 2 * hh + (W / 2 - x) * p],
    cap: (f, x, y) => [(f ? 0 : cw + 4) + (f ? x + W / 2 : W / 2 - x) * p, 3 * hh + cw + 4 - y * p],
    sw: i => [cw * 2 + 30 + i * 40, 2 * hh + cw + hh / 2] };
}
const TOPROW = 14, UP = 7, LOW = 6;
function loft(kit, at, o) {
  // o: zs[], sect(z) -> {hw, yb, yw, yt, n, tuck, ys, tum}, capF, capR
  const R = LOW + UP * 2 + TOPROW * 2 + LOW, rows = R + 1, grid = [];
  for (const z of o.zs) {
    const s = o.sect(z), row = [];
    for (let j = 0; j <= R; j++) {
      const m = j <= R / 2 ? j : R - j, sg = j <= R / 2 ? 1 : -1; let x, y;
      if (m < LOW) { y = lerp(s.yb, s.yw, m / LOW); x = s.hw * (1 - s.tuck * Math.pow(clamp((s.yw - y) / Math.max(.05, s.yw - s.ys), 0, 1), 1.8)); }
      else { const q = m - LOW, a = q <= UP ? q / UP * Math.PI / 4 : Math.PI / 4 + (q - UP) / TOPROW * Math.PI / 4;
        const e = 2 / s.n; x = s.hw * Math.pow(Math.max(0, Math.cos(a)), e); if (q === TOPROW + UP) x = 0; y = s.yw + (s.yt - s.yw) * Math.pow(Math.sin(a), e); }
      if (s.tum) x *= 1 - s.tum * Math.max(0, y - s.yw);
      if (o.bump) y += o.bump(x, z, m >= LOW + UP) || 0;
      row.push(V(x * sg, y, z));
    } grid.push(row);
  }
  const nz = grid.length, N = grid.map((r, i) => r.map((p, j) => {
    const a = grid[Math.min(nz - 1, i + 1)][j], b = grid[Math.max(0, i - 1)][j], c = r[Math.min(R, j + 1)], d = r[Math.max(0, j - 1)];
    const n = a.clone().sub(b).cross(c.clone().sub(d)); return n.lengthSq() < 1e-12 ? V(0, 1, 0) : n.normalize().negate(); }));
  // orientation check
  const mid = N[nz >> 1][R >> 1]; if (mid.y < 0) N.forEach(r => r.forEach(n => n.negate()));
  const P = [], Q = [], U = [], strips = [[0, LOW + UP, 1], [LOW + UP, R - LOW - UP, 0], [R - LOW - UP, R, -1]];
  const uvOf = (k, v) => { const c = k ? at.side(k, v.z, v.y) : at.top(v.z, v.x); return [c[0] / at.w, 1 - c[1] / at.h]; };
  for (const [a, b, k] of strips) for (let i = 0; i < nz - 1; i++) for (let j = a; j < b; j++) {
    const q = [[i, j], [i, j + 1], [i + 1, j + 1], [i, j], [i + 1, j + 1], [i + 1, j]];
    for (const [u, v] of q) { const p = grid[u][v], n = N[u][v]; P.push(p.x, p.y, p.z); Q.push(n.x, n.y, n.z); U.push(...uvOf(k, p)); }
  }
  for (const f of [1, 0]) if (f ? o.capF : o.capR) {
    const r = grid[f ? nz - 1 : 0], c = V(0, (r[0].y + r[R >> 1].y) / 2, r[0].z), nn = f ? 1 : -1, put = v => { P.push(v.x, v.y, v.z); Q.push(0, 0, nn); const c = at.cap(f, v.x, v.y); U.push(c[0] / at.w, 1 - c[1] / at.h); };
    for (let j = 0; j <= R; j++) { const A = r[j], B = r[(j + 1) % (R + 1)]; f ? (put(c), put(A), put(B)) : (put(c), put(B), put(A)); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  // fix winding to match normals
  const p = g.attributes.position, nn = g.attributes.normal, u = g.attributes.uv, a = V(), b = V(), c = V(), m = V();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); m.fromBufferAttribute(nn, i);
    if (b.clone().sub(a).cross(c.clone().sub(a)).dot(m) < 0) for (const at of [p, nn, u]) { const k = at.itemSize, A = at.array; for (let q = 0; q < k; q++) { const t = A[(i + 1) * k + q]; A[(i + 1) * k + q] = A[(i + 2) * k + q]; A[(i + 2) * k + q] = t; } }
  }
  kit.add('paint', g); return grid;
}

function buildShell(kit, at, sp) {
  const HW = curve(sp.hw), BELT = curve(sp.belt), TOP = curve(sp.top), SILL = curve(sp.sill), n = curve(sp.n || 4), re = sp.round ?? .14, reR = sp.roundR ?? re;
  const arches = sp.noArch ? [] : sp.wz.map((z, i) => ({ z, y: sp.wr[i] + (sp.ay || 0), r: sp.wr[i] + (sp.gap ?? .07) }));
  const zs = new Set(), add = z => zs.add(+clamp(z, sp.z0, sp.z1).toFixed(4));
  for (let i = 0; i <= 52; i++) add(lerp(sp.z0, sp.z1, i / 52));
  for (let i = 0; i <= 6; i++) { const c = 1 - Math.cos(i / 6 * Math.PI / 2); add(sp.z1 - re * c); add(sp.z0 + reR * c); }
  for (const a of arches) { const s = Math.asin(clamp((SILL(a.z) - a.y) / a.r, -1, 1)); a.s = s; for (let i = 0; i <= 20; i++) add(a.z + a.r * Math.cos(lerp(s, Math.PI - s, i / 20))); }
  const Z = [...zs].sort((a, b) => a - b).filter((z, i, A) => !i || z - A[i - 1] > .002);
  const bottom = z => { let y = SILL(z); for (const a of arches) { const d = Math.abs(z - a.z); if (d < a.r * Math.cos(a.s) + 1e-4) y = Math.max(y, a.y + Math.sqrt(Math.max(0, a.r * a.r - d * d))); } return y; };
  const sect = z => {
    const dF = sp.z1 - z, dR = z - sp.z0; let i = 0;
    if (dF < re) i = re * (1 - Math.sqrt(Math.max(0, 1 - ((re - dF) / re) ** 2))); if (dR < reR) i = Math.max(i, reR * (1 - Math.sqrt(Math.max(0, 1 - ((reR - dR) / reR) ** 2))));
    const yb = bottom(z) + i * .6, yt = TOP(z) - i * .8, yw = clamp(BELT(z), yb + .03, yt - .03);
    return { hw: HW(z) - i, yb, yw, yt, n: n(z), tuck: sp.tuck ?? .09, ys: SILL(z) };
  };
  loft(kit, at, { zs: Z, sect, capF: 1, capR: 1, bump: sp.bump });
  // underside and wheel wells in one dark strip
  const P = []; for (let i = 0; i < Z.length - 1; i++) { const q = [Z[i], Z[i + 1]].map(z => { const s = sect(z), x = s.hw * (1 - s.tuck * Math.pow(clamp((s.yw - s.yb) / Math.max(.05, s.yw - s.ys), 0, 1), 1.8)); return [x - .004, s.yb, z]; });
    const [a, b] = q; P.push(a[0], a[1], a[2], -a[0], a[1], a[2], -b[0], b[1], b[2], a[0], a[1], a[2], -b[0], b[1], b[2], b[0], b[1], b[2]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); kit.add('under', g);
  // arch lips
  if (sp.lip !== 0) for (const a of arches) for (const s of [1, -1]) { const pts = []; for (let i = 0; i <= 14; i++) { const t = lerp(a.s + .03, Math.PI - a.s - .03, i / 14), z = a.z + a.r * Math.cos(t), S = sect(clamp(z, sp.z0, sp.z1)); pts.push([s * (S.hw * (1 - S.tuck * Math.pow(clamp((S.yw - S.yb) / Math.max(.05, S.yw - S.ys), 0, 1), 1.8)) + (sp.lipOut || 0)), a.y + a.r * Math.sin(t), z]); }
    kit.tube(sp.lipMat || 'body', pts, sp.lip || .026); }
  // cabin
  if (sp.cab) {
    const c = sp.cab, RF = curve(c.roof), CW = curve(c.hw), za = c.roof[0][0], zb = c.roof[c.roof.length - 1][0], cn = c.n || 5, zz = []; for (let i = 0; i <= 46; i++) zz.push(lerp(za, zb, i / 46));
    loft(kit, at, { zs: zz, sect: z => ({ hw: CW(z), yb: c.y0 - .01, yw: c.y0, yt: Math.max(c.y0 + .02, RF(z)), n: cn, tuck: 0, ys: c.y0 - .1, tum: c.tum ?? .16 }) });
  }
  // chassis
  if (!sp.noPan) kit.box('metal', sp.pan || 1.0, .16, (sp.z1 - sp.z0) * .86, [0, (sp.panY ?? SILL(0)) + .02, (sp.z0 + sp.z1) / 2], .04);
  sp._s = { sect, HW, TOP, SILL, bottom, arches };
}

/* ---------- wheels ---------- */
const wheelCache = {};
export const WHEELS = [['five', 'Five spoke'], ['dish', 'Deep dish'], ['wire', 'Wire'], ['turbine', 'Turbine'], ['steel', 'Steelie'], ['moon', 'Moon disc'], ['split', 'Ten spoke'], ['gear', 'Gear']];
function wheelGeo(kind, R, w) {
  const key = kind + R + w; if (wheelCache[key]) return wheelCache[key];
  const t = new Kit(), m = new Kit(), rr = R * .66, h = w / 2, g = .018, prof = [[rr, -h * .86], [rr + .03, -h], [R * .9, -h], [R * .975, -h * .86], [R, -h * .66]];
  for (const k of [-.4, 0, .4]) prof.push([R, h * k - .03], [R - g, h * k - .022], [R - g, h * k + .022], [R, h * k + .03]);
  prof.push([R, h * .66], [R * .975, h * .86], [R * .9, h], [rr + .03, h], [rr, h * .86]);
  t.lathe('t', prof, 0, [0, 0, -Math.PI / 2], 40);
  // axis along x; outer face at +x
  const X = [0, 0, -Math.PI / 2];
  m.lathe('m', [[rr * .94, -h * .8], [rr * .9, -h * .2], [rr * .86, h * .1], [rr * .9, h * .7], [rr * 1.0, h * .96], [rr * 1.04, h * .9]], 0, X, 36);
  const spoke = (n, wd, rt = 1, tw = 0, d = .05, x = h * .45) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, L = rr * .9, G = new RoundedBoxGeometry(d, L, wd, 1, Math.min(d, wd) * .4); const p = G.attributes.position; for (let k = 0; k < p.count; k++) { const f = (p.getY(k) + L / 2) / L; p.setZ(k, p.getZ(k) * lerp(1, rt, f)); p.setX(k, p.getX(k) - f * f * .02); } G.rotateY(tw); G.translate(0, L / 2, 0); G.rotateX(a); G.translate(x, 0, 0); G.computeVertexNormals(); m.add('m', G); } };
  const hub = (r, d, x = h * .5) => m.lathe('m', [[0, d], [r * .5, d * .96], [r * .9, d * .6], [r, 0], [r, -.06]], [x, 0, 0], X, 24);
  const back = (x = 0) => t.cyl('t', rr * .99, rr * .99, .02, [x - h * .15, 0, 0], X, 28);
  if (kind === 'five') { back(); spoke(5, rr * .42, .62, 0, .07); hub(rr * .28, .07); for (let i = 0; i < 5; i++) { const a = (i + .5) / 5 * 6.283; m.ball('m', .016, [h * .52, Math.cos(a) * rr * .2, Math.sin(a) * rr * .2]); } }
  if (kind === 'dish') { m.lathe('m', [[0, h * .15], [rr * .5, h * .12], [rr * .62, h * .02], [rr * .86, -h * .05], [rr * .92, h * .8]], 0, X, 36); hub(rr * .22, .06, h * .15); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; t.cyl('t', .03, .03, .01, [h * .13, Math.cos(a) * rr * .56, Math.sin(a) * rr * .56], X, 10); } }
  if (kind === 'wire') { back(-h * .1); for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283, b = a + (i % 2 ? .35 : -.35); m.bar('m', [h * (i % 4 < 2 ? .6 : .2), Math.cos(a) * rr * .16, Math.sin(a) * rr * .16], [h * .35, Math.cos(b) * rr * .92, Math.sin(b) * rr * .92], .008); } hub(rr * .2, .1); for (let i = 0; i < 3; i++) { const G = new RoundedBoxGeometry(.03, .1, .035, 1, .01); G.translate(0, .06, 0); G.rotateX(i * 2.094); G.translate(h * .5 + .07, 0, 0); m.add('m', G); } }
  if (kind === 'turbine') { back(); spoke(14, rr * .2, 1.5, .55, .025, h * .5); hub(rr * .34, .05); }
  if (kind === 'steel') { m.lathe('m', [[0, h * .3], [rr * .4, h * .34], [rr * .6, h * .22], [rr * .88, h * .1]], 0, X, 30); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283; t.cyl('t', .034, .034, .012, [h * .2, Math.cos(a) * rr * .7, Math.sin(a) * rr * .7], X, 10); } m.lathe('m', [[0, .1], [rr * .2, .09], [rr * .36, .03], [rr * .4, 0]], [h * .32, 0, 0], X); }
  if (kind === 'moon') m.lathe('m', [[0, h * .98], [rr * .5, h * .92], [rr * .9, h * .74], [rr * .98, h * .62]], 0, X, 36);
  if (kind === 'split') { back(); spoke(10, rr * .15, .8, 0, .05); hub(rr * .24, .05); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; m.ball('m', .013, [h * .86, Math.cos(a) * rr * .93, Math.sin(a) * rr * .93]); } }
  if (kind === 'gear') { back(); spoke(6, rr * .3, 1.35, 0, .06); m.lathe('m', [[rr * .5, 0], [rr * .52, .05], [rr * .66, .05], [rr * .68, 0]], [h * .4, 0, 0], X, 30); hub(rr * .3, .06); }
  const one = k => mergeGeometries(k.b[Object.keys(k.b)[0]]);
  const letters = new THREE.RingGeometry(rr * 1.06, R * .93, 44, 1); letters.rotateY(Math.PI / 2); letters.translate(h + .003, 0, 0);
  return wheelCache[key] = { tire: one(t), rim: one(m), letters };
}
let sideTex = {};
function sidewall(kind) {
  if (sideTex[kind]) return sideTex[kind];
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.translate(128, 128);
  if (kind === 'white') { g.strokeStyle = '#f3efe4'; g.lineWidth = 17; g.beginPath(); g.arc(0, 0, 106, 0, 7); g.stroke(); }
  if (kind === 'red') { g.strokeStyle = '#d3252b'; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, 108, 0, 7); g.stroke(); }
  if (kind === 'letters') { g.fillStyle = '#f3efe4'; g.font = '900 23px Arial Black, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (const o of [0, Math.PI]) [...'BLUE GROOVE'].forEach((ch, i) => { g.save(); g.rotate(o + (i - 5) * .185); g.fillText(ch, 0, -108); g.restore(); }); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return sideTex[kind] = t;
}

/* ---------- paint ---------- */
export const FINISHES = [['gloss', 'Gloss', 0], ['metallic', 'Metal flake', 0], ['matte', 'Matte', 4], ['zamac', 'Bare metal', 8], ['pearl', 'Pearl', 14], ['candy', 'Candy', 20], ['chrome', 'Chrome', 30], ['shift', 'Color shift', 42], ['glow', 'Glow', 56]];
export const LIVERIES = [['none', 'Plain'], ['stripes', 'Twin stripes'], ['twotone', 'Two tone'], ['sweep', 'Side sweep'], ['flames', 'Flames'], ['bolt', 'Lightning'], ['check', 'Checkers'], ['pin', 'Pinstripe'], ['splat', 'Splatter'], ['stars', 'Stars'], ['scallop', 'Scallops'], ['circuit', 'Race team']];
const F = 'Archivo, "Arial Narrow", Arial, sans-serif';
export const shade = (hex, k) => { const c = new THREE.Color(hex), h = {}; c.getHSL(h); return '#' + new THREE.Color().setHSL(h.h, h.s, clamp(h.l * k, 0, 1)).getHexString(); };
export const inkOn = hex => { const c = parseInt(hex.slice(1), 16), l = .3 * (c >> 16) + .59 * (c >> 8 & 255) + .11 * (c & 255); return l > 150 ? '#1b1c22' : '#fffdf6'; };
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function paint(sp, at, st, orm) {
  const c = document.createElement('canvas'); c.width = at.w; c.height = at.h; const g = c.getContext('2d'), p = at.p, s = sp._s;
  const paintC = orm || st.c1, two = orm || st.c2, H = at.hh; // orm: flat colour pass for roughness and metalness
  g.fillStyle = paintC; g.fillRect(0, 0, c.width, c.height);
  const clip = (y, h, fn) => { g.save(); g.beginPath(); g.rect(0, y, at.w, h); g.clip(); fn(); g.restore(); };
  const path = (map, pts) => { g.beginPath(); pts.forEach((q, i) => { const a = map(...q); i ? g.lineTo(...a) : g.moveTo(...a); }); g.closePath(); };
  const zM = sp.z1, zm = sp.z0, L = zM - zm, yb = sp.sideY ?? .62;
  const sides = fn => { for (const sd of [1, -1]) clip(sd > 0 ? 0 : H, H, () => fn((z, y) => at.side(sd, z, y), sd)); };
  const topp = fn => clip(2 * H, at.cw, () => fn((z, x) => at.top(z, x)));
  if (!orm && st.finish === 'metallic') { const r = rnd(7); for (let i = 0; i < 9000; i++) { g.fillStyle = r() > .5 ? 'rgba(255,255,255,.2)' : 'rgba(0,0,0,.16)'; g.fillRect(r() * c.width, r() * c.height, 1.6, 1.6); } }
  const lv = st.livery; g.fillStyle = two; g.strokeStyle = two;
  if (lv === 'stripes') { topp(m => { for (const x of [-.24, .24]) { const [a, b] = m(zm - .1, x + .13); g.fillRect(a, b, (L + .3) * p, .26 * p); } }); for (const f of [0, 1]) for (const x of [-.24, .24]) { const [a, b] = at.cap(f, x, sp.H); g.fillRect(a - .13 * p, b, .26 * p, H); } }
  if (lv === 'twotone') { sides(m => { const [, y] = m(0, yb + .04); const y0 = m(0, 0)[1]; g.fillRect(0, y, at.w, y0 - y); }); for (const f of [0, 1]) { const [a, b] = at.cap(f, f ? -sp.W / 2 : sp.W / 2, yb + .04); g.fillRect(a, b, at.cw, H); } }
  if (lv === 'sweep') sides(m => { path(m, [[zM, yb + .16], [zM, yb + .04], [0, yb - .1], [zm, yb - .22], [zm, yb + .2], [zm + L * .3, yb + .08]]); g.fill(); });
  if (lv === 'pin') { g.lineWidth = .022 * p; sides(m => { for (const o of [.1, .16]) { g.beginPath(); g.moveTo(...m(zM, yb + o)); g.bezierCurveTo(...m(zM * .5, yb + o + .05), ...m(zm * .5, yb + o - .05), ...m(zm, yb + o + .02)); g.stroke(); } }); topp(m => { for (const x of [-.5, -.45, .45, .5]) { g.beginPath(); g.moveTo(...m(zM, x * .8)); g.lineTo(...m(zM - L * .36, x)); g.stroke(); } g.beginPath(); for (const k of [1, -1]) { g.moveTo(...m(zM - .3, 0)); g.bezierCurveTo(...m(zM - .6, k * .3), ...m(zM - .9, k * .02), ...m(zM - 1.15, k * .16)); } g.stroke(); }); }
  if (lv === 'flames') {
    const lick = (m, z, y0, y1, n, len) => { g.beginPath(); g.moveTo(...m(z + .4, y0)); g.lineTo(...m(z, y0)); const dy = (y1 - y0) / n; for (let i = 0; i < n; i++) { const a = y0 + dy * i, l = len * (.6 + .4 * Math.sin(i * 2.4 + 1)); g.bezierCurveTo(...m(z - l * .5, a - dy * .1), ...m(z - l * .55, a + dy * .1), ...m(z - l, a + dy * .75)); g.bezierCurveTo(...m(z - l * .5, a + dy * .6), ...m(z - l * .22, a + dy * .5), ...m(z - l * .24, a + dy)); } g.lineTo(...m(z + .4, y1)); g.closePath(); };
    for (const [col, k] of [[two, 1], [orm || shade(two, 1.45), .68]]) { g.fillStyle = col; sides(m => { lick(m, zM, .22, yb + .42, 5, L * .5 * k); g.fill(); }); topp(m => { lick(m, zM, -.95, .95, 7, L * .32 * k); g.fill(); }); }
    g.fillStyle = two; for (const f of [1]) { const [a, b] = at.cap(f, -sp.W / 2, sp.H); g.fillRect(a, b, at.cw, H); }
  }
  if (lv === 'bolt') { sides(m => { path(m, [[zM - .1, yb + .26], [.35, yb + .16], [.5, yb + .02], [-.55, yb + .1], [-.4, yb - .08], [zm + .1, yb + .06], [-.62, yb + .26], [-.75, yb + .14], [.2, yb + .3], [.08, yb + .42]]); g.fill(); }); topp(m => { path(m, [[zM - .15, .28], [zM - .75, -.05], [zM - .72, .16], [zM - 1.45, -.3], [zM - .85, .02], [zM - .86, -.18]].map(([z, x]) => [z, x])); g.fill(); }); }
  if (lv === 'check') { const q = .16; sides(m => { for (let i = 0; i < 40; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) { const [a, b] = m(zm + i * q, yb - .16 + (j + 1) * q); g.fillRect(a - (0), b, q * p, q * p); } }); topp(m => { for (let i = 0; i < 40; i++) for (let j = -2; j < 2; j++) if ((i + j) & 1) { const [a, b] = m(zm + i * q, j * q); g.fillRect(a, b, q * p, q * p); } }); }
  if (lv === 'splat') { const r = rnd(sp.id.length * 77 + 5), cols = orm ? [orm] : [two, shade(two, 1.4), inkOn(st.c1)]; for (let i = 0; i < 70; i++) { g.fillStyle = cols[i % cols.length]; const x = r() * at.w, y = r() * (2 * H + at.cw), R = (r() ** 2 * .15 + .02) * p; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); for (let k = 0; k < 7; k++) { const a = r() * 6.3, d = R * (1 + r() * 1.1); g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, R * (.08 + r() * .22), 0, 7); g.fill(); } } }
  const star = (x, y, r) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, k = i % 2 ? r * .42 : r; g.lineTo(x + Math.cos(a) * k, y + Math.sin(a) * k); } g.closePath(); g.fill(); };
  if (lv === 'stars') { const r = rnd(31); sides(m => { for (let i = 0; i < 16; i++) star(...m(zm + .2 + (L - .4) * i / 15, yb + .02 + (i % 2) * .22), (.07 + r() * .05) * p); }); topp(m => { for (let i = 0; i < 22; i++) star(...m(zm + r() * L, (r() - .5) * 1.7), (.06 + r() * .07) * p); }); }
  if (lv === 'scallop') { sides(m => { for (let i = 0; i < 3; i++) { path(m, [[zM + .1, yb + .32 - i * .17], [zM + .1, yb + .2 - i * .17], [zM - L * (.62 - i * .12), yb + .22 - i * .13]]); g.fill(); } }); topp(m => { for (let i = -2; i <= 2; i++) { path(m, [[zM + .1, i * .36 - .13], [zM + .1, i * .36 + .13], [zM - L * (i % 2 ? .3 : .42), i * .3]]); g.fill(); } }); g.fillStyle = two; const [a, b] = at.cap(1, -sp.W / 2, sp.H); }
  if (lv === 'circuit') { sides(m => { path(m, [[zM, 0], [zM, yb + .3], [zM * .3, yb + .12], [zM * .05, 0]]); g.fill(); path(m, [[zM * .3 - .12, yb + .08], [zM * .3 - .22, yb + .05], [zM * .02 - .2, 0], [zM * .02 - .1, 0]]); g.fill(); if (!orm) { g.fillStyle = inkOn(st.c1); g.font = `800 italic ${.12 * p}px ${F}`; g.textAlign = 'center'; for (const [t, z] of [['MARBLE OIL', -.35], ['ZIP TAPE', -1.35]]) g.fillText(t, ...m(z, Math.max(.3, sp.sill0 ?? .3))); g.fillStyle = two; } }); topp(m => { path(m, [[zM + .1, -1.2], [zM + .1, 1.2], [zM - .5, 0]]); g.fill(); }); const [a, b] = at.cap(1, -sp.W / 2, sp.H); g.fillRect(a, b, at.cw, H); }
  if (lv === 'leaf') { // chase edition: gold leaf striping
    sides(m => { for (const [y, w] of [[.2, .035], [.13, .014], [-.2, .035]]) { g.lineWidth = w * p; g.beginPath(); g.moveTo(...m(zM + .1, yb + y)); g.bezierCurveTo(...m(zM * .4, yb + y + .05), ...m(zm * .4, yb + y - .04), ...m(zm - .1, yb + y + .03)); g.stroke(); } if (!orm) { g.fillStyle = two; g.font = `900 italic ${.13 * p}px ${F}`; g.textAlign = 'center'; g.fillText('CHASE', ...m(zm + .42, yb - .02)); } });
    topp(m => { for (const x of [-.5, .5]) { g.lineWidth = .03 * p; g.beginPath(); g.moveTo(...m(zM + .1, x * .8)); g.lineTo(...m(zm - .1, x)); g.stroke(); } g.lineWidth = .022 * p; for (const k of [1, -1]) for (let i = 0; i < 7; i++) { const a = .5 + i * .36, q = m(zM - .75 - Math.cos(a) * .3, k * Math.sin(a) * .3); g.save(); g.translate(...q); g.rotate(k * -a); g.fillStyle = two; g.beginPath(); g.ellipse(0, 0, .075 * p, .028 * p, 0, 0, 7); g.fill(); g.restore(); } star(...m(zM - .75, 0), .11 * p); }); }
  if (sp.art && lv !== 'leaf') sp.art({ g, at, p, H, sides, topp, path, st, orm, paintC, two, star, c, F });
  // lower body shade
  if (!orm) sides((m, sd) => { const y0 = m(0, .16)[1], y1 = m(0, .5)[1], gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, 'rgba(0,0,0,.34)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, y1, at.w, y0 - y1 + 60); });
  // number roundels
  if (st.num !== '' && st.num != null && sp.num !== 0) {
    const nm = sp.num || [-.12, yb + .06, .25];
    sides(m => { const [x, y] = m(nm[0], nm[1]), r = nm[2] * p; g.fillStyle = orm || '#fffdf6'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); if (!orm) { g.lineWidth = r * .09; g.strokeStyle = '#1b1c22'; g.stroke(); g.fillStyle = '#1b1c22'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${r * (String(st.num).length > 1 ? 1.12 : 1.5)}px ${F}`; g.fillText(st.num, x, y + r * .07); } });
    const nt = sp.numTop; if (nt) topp(m => { const [x, y] = m(nt[0], nt[1]), r = nt[2] * p; g.save(); g.translate(x, y); g.rotate(Math.PI / 2 * (nt[3] ?? 1)); g.fillStyle = orm || '#fffdf6'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill(); if (!orm) { g.fillStyle = '#1b1c22'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${r * (String(st.num).length > 1 ? 1.12 : 1.5)}px ${F}`; g.fillText(st.num, 0, r * .07); } g.restore(); });
  }
  // panel seams
  if (!orm) {
    const seam = (fn) => { g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = .012 * p; g.save(); g.translate(.012 * p, .012 * p); fn(); g.stroke(); g.restore(); g.strokeStyle = 'rgba(8,8,14,.72)'; g.lineWidth = .016 * p; fn(); g.stroke(); };
    sides(m => { for (const d of sp.doors || []) seam(() => { g.beginPath(); d.forEach((q, i) => i ? g.lineTo(...m(...q)) : g.moveTo(...m(...q))); }); });
    topp(m => { for (const d of sp.seams || []) for (const k of [1, -1]) seam(() => { g.beginPath(); d.forEach((q, i) => i ? g.lineTo(...m(q[0], q[1] * k)) : g.moveTo(...m(q[0], q[1] * k))); }); });
    if (sp.fuel) sides((m, sd) => { if (sd < 0) return; seam(() => { g.beginPath(); g.arc(...m(...sp.fuel), .075 * p, 0, 7); }); });
  }
  // glass
  const glass = orm ? orm && 'rgb(0,12,0)' : null, fillGlass = (pts, map) => { path(map, pts); if (orm) { g.fillStyle = glass; g.fill(); return; }
    const ys = pts.map(q => map(...q)), x0 = Math.min(...ys.map(q => q[0])), x1 = Math.max(...ys.map(q => q[0])), y0 = Math.min(...ys.map(q => q[1])), y1 = Math.max(...ys.map(q => q[1]));
    const t = st.tint || '#24323d', gr = g.createLinearGradient(x0, y0, x0 + (y1 - y0) * .6, y1); gr.addColorStop(0, shade(t, 1.5)); gr.addColorStop(.5, t); gr.addColorStop(1, shade(t, .45)); g.fillStyle = gr; g.fill();
    g.lineWidth = .035 * p; g.strokeStyle = sp.trim === 0 ? '#14151a' : '#c9ccd1'; g.stroke(); g.lineWidth = .014 * p; g.strokeStyle = '#0c0d10'; g.stroke();
    g.save(); path(map, pts); g.clip(); g.fillStyle = 'rgba(255,255,255,.1)'; const w = (x1 - x0); g.beginPath(); g.moveTo(x0 + w * .25, y0); g.lineTo(x0 + w * .42, y0); g.lineTo(x0 + w * .22, y1); g.lineTo(x0 + w * .05, y1); g.fill(); g.restore(); };
  if (sp.cab && sp.cab.win) {
    const cb = sp.cab, RF = curve(cb.roof), CW = curve(cb.hw), w = cb.win, pw = cb.pw ?? .1;
    sides(m => { for (const [a, b] of w.side) { const top = [], y0 = w.y0 ?? cb.y0 + .1; for (let i = 0; i <= 14; i++) { const z = lerp(a, b, i / 14); top.push([z, Math.max(y0 + .01, RF(z) - pw)]); } const pts = [[a, y0], ...top, [b, y0]]; fillGlass(pts, m); } });
    topp(m => { for (const [a, b, k = .8] of [w.front, w.rear].filter(Boolean)) { const xa = CW(a) * k, xb = CW(b) * k * .93; const A = Math.abs(a) > Math.abs(b) ? [xa, xb] : [xa, xb]; fillGlass([[a, -A[0]], [b, -A[1]], [b, A[1]], [a, A[0]]], m); } });
  }
  if (sp.glassArt) sp.glassArt({ sides, topp, fillGlass, at, g, p, orm });
  // cap art and swatches
  const [sx, sy] = at.sw(0); g.fillStyle = orm || st.c1; g.fillRect(sx - 16, sy - 30, 34, 60); const [tx, ty] = at.sw(1); g.fillStyle = orm || st.c2; g.fillRect(tx - 16, ty - 30, 34, 60);
  return c;
}
const FIN = { gloss: [0, .32], metallic: [.55, .36], matte: [0, .82], zamac: [1, .42], pearl: [.25, .28], candy: [.88, .3], chrome: [1, .06], shift: [.72, .24], glow: [0, .5], spectra: [.62, .2] };

let mats;
function shared() {
  if (mats) return mats; const S = (o) => new THREE.MeshStandardMaterial(o);
  return mats = {
    chrome: S({ color: '#f1f3f6', metalness: 1, roughness: .1 }), metal: S({ color: '#8e9299', metalness: .9, roughness: .42 }), dark: S({ color: '#15161a', roughness: .62 }), under: S({ color: '#0d0e11', roughness: .9, side: THREE.DoubleSide }),
    tire: S({ color: '#1a1b1e', roughness: .78 }), seat: S({ color: '#7b3b26', roughness: .6 }), seat2: S({ color: '#e9e2d2', roughness: .6 }), suit: S({ color: '#f2efe6', roughness: .8 }), wood: S({ color: '#a86a35', roughness: .45 }), white: S({ color: '#fbf7ee', roughness: .4 }), pink: S({ color: '#f58fb0', roughness: .4 }), gold: S({ color: '#e9b64a', metalness: 1, roughness: .22 }), orange: S({ color: '#f08a24', roughness: .4 }),
    head: S({ color: '#fffbe9', emissive: '#fff1c4', emissiveIntensity: .55, roughness: .15 }), tail: S({ color: '#c4121c', emissive: '#d3101a', emissiveIntensity: .35, roughness: .2 }), amber: S({ color: '#ffa31a', emissive: '#ff8c00', emissiveIntensity: .3, roughness: .25 }), blue: S({ color: '#3fa7ff', emissive: '#1d7dff', emissiveIntensity: .5, roughness: .2 }),
    glass: new THREE.MeshStandardMaterial({ color: '#9fc4d4', transparent: true, opacity: .34, roughness: .05, metalness: .1, side: THREE.DoubleSide, depthWrite: false }),
  };
}
let plateCache = {};
function plateTex(txt) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 96; const g = c.getContext('2d'); g.fillStyle = '#1f3f8f'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#f6c945'; g.textAlign = 'center'; g.font = `800 20px ${F}`; g.fillText('RIVERSIDE', 128, 24); let s = 58; g.font = `900 ${s}px ${F}`; txt = txt.toUpperCase(); while (g.measureText(txt).width > 232 && s > 18) g.font = `900 ${--s}px ${F}`; g.fillText(txt, 128, 80); g.strokeStyle = '#f6c945'; g.lineWidth = 5; g.strokeRect(4, 4, 248, 88);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function buildCar(id, style, hi = false) {
  const sp = CARS[id], st = { ...sp.style, ...style }, kit = new Kit(), at = makeAtlas(sp, hi ? 2048 : 1024), S = shared();
  sp.id = id; if (!sp.noBody) buildShell(kit, at, sp); sp.parts(kit, sp._s, st);
  const G = new THREE.Group(), body = new THREE.Group(); G.add(body); body.scale.setScalar(CAR_SCALE); G.userData = { wheels: [], front: [], dispose: [] };
  const tex = new THREE.CanvasTexture(paint(sp, at, st)); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const [m, r] = FIN[st.finish] || FIN.gloss, orm = new THREE.CanvasTexture(paint(sp, { ...at }, { ...st, num: st.num }, `rgb(0,${Math.round(r * 255)},${Math.round(m * 255)})`)); 
  const pm = new THREE.MeshPhysicalMaterial({ map: tex, metalnessMap: orm, roughnessMap: orm, metalness: 1, roughness: 1, clearcoat: st.finish === 'matte' ? 0 : st.finish === 'zamac' ? .15 : 1, clearcoatRoughness: .04 });
  if (st.finish === 'pearl') { pm.iridescence = .7; pm.iridescenceIOR = 1.6; pm.iridescenceThicknessRange = [200, 420]; pm.sheen = .5; pm.sheenColor = new THREE.Color('#ffe9f4'); }
  if (st.finish === 'shift') { pm.iridescence = 1; pm.iridescenceIOR = 2.1; pm.iridescenceThicknessRange = [320, 520]; }
  if (st.finish === 'spectra') { pm.iridescence = .45; pm.iridescenceIOR = 1.5; pm.iridescenceThicknessRange = [180, 380]; }
  if (st.finish === 'glow') { pm.emissiveMap = tex; pm.emissive = new THREE.Color('#ffffff'); pm.emissiveIntensity = .55; }
  G.userData.dispose.push(tex, orm, pm);
  const sw = (list, i) => { const [x, y] = at.sw(i); list.forEach(g => { const u = new Float32Array(g.attributes.position.count * 2); for (let k = 0; k < u.length; k += 2) { u[k] = x / at.w; u[k + 1] = 1 - y / at.h; } g.setAttribute('uv', new THREE.BufferAttribute(u, 2)); }); return list; };
  const P = [...(kit.b.paint || []), ...sw(kit.b.body || [], 0), ...sw(kit.b.acc || [], 1)]; delete kit.b.paint; delete kit.b.body; delete kit.b.acc;
  const mesh = (list, mt) => { const g = mergeGeometries(list, false), me = new THREE.Mesh(g, mt); me.castShadow = !mt.transparent; me.receiveShadow = false; body.add(me); G.userData.dispose.push(g); return me; };
  if (P.length) mesh(P, pm);
  for (const k in kit.b) mesh(kit.b[k], S[k]);
  // plates
  const pt = new THREE.MeshStandardMaterial({ map: plateTex(st.name || sp.name), roughness: .4, metalness: .3 }); G.userData.dispose.push(pt, pt.map);
  for (const [x, y, z, f] of sp.plates || []) { const q = new THREE.Mesh(new THREE.PlaneGeometry(.44, .165), pt); q.position.set(x, y, z); if (f < 0) q.rotation.y = Math.PI; body.add(q); }
  // wheels
  const rim = new THREE.MeshStandardMaterial({ color: st.rim || '#e9ecef', metalness: st.rim && !/^#(e9ecef|d9b25a)/.test(st.rim) ? .35 : 1, roughness: .22, side: THREE.DoubleSide }); G.userData.dispose.push(rim);
  const lm = st.tire && st.tire !== 'plain' ? new THREE.MeshStandardMaterial({ map: sidewall(st.tire), transparent: true, roughness: .7 }) : null;
  sp.wz.forEach((z, i) => { for (const s of [1, -1]) {
    const w = wheelGeo(sp.wheelLock || st.wheel || 'five', sp.wr[i], sp.ww[i]), W = new THREE.Group(), pivot = new THREE.Group();
    const t = new THREE.Mesh(w.tire, S.tire), r = new THREE.Mesh(w.rim, rim); t.castShadow = true; W.add(t, r); if (lm) W.add(new THREE.Mesh(w.letters, lm));
    if (s < 0) W.rotation.y = Math.PI; pivot.add(W); pivot.position.set(sp.wx[i] * s, sp.wr[i], z); body.add(pivot); G.userData.wheels.push({ m: W, s, r: sp.wr[i] * CAR_SCALE }); if (i === 0) G.userData.front.push(pivot);
  } });
  G.userData.body = body; G.userData.len = (sp.z1 - sp.z0) * CAR_SCALE; G.userData.spec = sp;
  return G;
}
export function spinWheels(car, dist) { for (const w of car.userData.wheels) w.m.rotation.x += dist / w.r * w.s; }
export function disposeCar(car) { car.parent?.remove(car); car.userData.dispose.forEach(d => d.dispose()); }

/* ---------- shared detail builders ---------- */
const grille = (k, w, h, y, z, n = 6, mat = 'chrome', vert = false) => { k.box('dark', w, h, .05, [0, y, z - .01], .02); for (let i = 0; i < n; i++) vert ? k.box(mat, .018, h * .92, .03, [lerp(-w / 2 + .04, w / 2 - .04, i / (n - 1)), y, z + .02], .008) : k.box(mat, w * .97, .016, .03, [0, lerp(y - h / 2 + .025, y + h / 2 - .025, i / (n - 1)), z + .02], .007); };
const mirrors = (k, x, y, z, mat = 'chrome') => { for (const s of [1, -1]) { k.bar('chrome', [(x - .08) * s, y - .06, z], [(x + .08) * s, y + .03, z], .016); k.ball(mat, .07, [(x + .1) * s, y + .04, z], [1, .75, .5]); } };
const handles = (k, x, y, zs) => { for (const z of zs) k.boxes('chrome', .025, .03, .15, [x, y, z], .01); };
const pipes = (k, x, y, z, r = .045) => { for (const s of [1, -1]) k.lathe('chrome', [[r * .8, 0], [r, 0], [r, .26], [r * .8, .26], [r * .8, .05]], [x * s, y, z + .2], [-Math.PI / 2, 0, 0], 14); };
const blower = (k, z, y) => { k.box('metal', .42, .2, .58, [0, y, z], .04); for (let i = 0; i < 7; i++) k.box('metal', .45, .02, .03, [0, y + .1, z - .24 + i * .08], .006); k.box('chrome', .36, .14, .46, [0, y + .2, z], .05); for (const q of [-.13, .13]) { k.lathe('chrome', [[.09, 0], [.1, .02], [.105, .16], [.14, .22], [.12, .22], [.09, .16]], [0, y + .26, z + q], 0, 18); } k.cyl('dark', .12, .12, .05, [0, y - .02, z + .34], [Math.PI / 2, 0, 0], 20).cyl('chrome', .08, .08, .06, [0, y + .16, z + .34], [Math.PI / 2, 0, 0], 18); };
const headers = (k, x, y, z, n = 4) => { for (const s of [1, -1]) for (let i = 0; i < n; i++) k.tube('chrome', [[x * .5 * s, y + .06, z + i * .13], [x * .85 * s, y + .08, z + i * .13], [x * s, y - .06, z - .05 + i * .1], [(x + .02) * s, y - .16, z - .25 + i * .06]], .032); };
const DOOR = (a, b, y0, y1) => [[[a, y1], [a + .02, y0 + .06], [a - .06, y0], [b + .1, y0], [b, y0 + .1], [b, y1]]];

/* ---------- the garage ---------- */
// powers: nitro, slam, glide, hop, horn, spin.  stats 1 to 5: speed, weight, grip, air
export const CARS = {
  brickyard: { name: 'Brickyard', kind: 'Muscle coupe', power: 'nitro', stats: [3, 3, 3, 3], blurb: 'Long hood, short temper. The one that started the collection.',
    style: { c1: '#c8202f', c2: '#fff6e6', finish: 'gloss', livery: 'stripes', wheel: 'five', rim: '#e9ecef', tire: 'letters', num: '9' },
    z0: -2.3, z1: 2.4, H: 1.6, W: 2.2, wz: [1.45, -1.32], wr: [.36, .39], ww: [.27, .34], wx: [.82, .81], sideY: .64,
    hw: [[-2.3, .87], [-1.3, .985], [-.35, .92], [1.4, .96], [2.4, .88]], belt: [[-2.3, .76], [-1.3, .86], [0, .74], [1.5, .82], [2.4, .74]], top: [[-2.3, .96], [-1.4, 1.04], [-.4, .97], [1, .97], [2.4, .88]], sill: [[-2.3, .34], [-1.9, .27], [2, .24], [2.4, .3]], n: 4.6, lip: .028,
    bump: (x, z, t) => t && z > .75 && z < 2.1 ? .055 * Math.exp(-((x / .3) ** 4)) * Math.min(1, (z - .75) * 4, (2.1 - z) * 4) : 0,
    cab: { y0: .92, n: 5, tum: .3, pw: .09, roof: [[-1.75, .98], [-1.2, 1.18], [-.72, 1.4], [-.35, 1.45], [.02, 1.43], [.36, 1.22], [.72, .95]], hw: [[-1.75, .8], [-.6, .84], [.72, .86]], win: { side: [[-.36, .3], [-.78, -.42]], front: [.64, .12], rear: [-1.55, -.86, .74] } },
    doors: DOOR(.62, -.55, .3, .96), seams: [[[.8, 0], [.8, .72], [2.2, .74], [2.25, 0]], [[-1.72, .74], [-2.2, .72], [-2.2, 0]]], fuel: [-1.75, .9], num: [-.02, .64, .23], numTop: [-.3, 0, .3], plates: [[0, .5, -2.345, -1]],
    parts(k) { grille(k, 1.5, .2, .7, 2.4, 6); k.lamp('head', .62, .7, 2.41, .095).lamp('head', .4, .7, 2.41, .08); k.bumper(2.46, .47, .86, 1).bumper(-2.36, .52, .86, -1);
      for (const s of [1, -1]) for (let i = 0; i < 3; i++) k.box('tail', .15, .13, .05, [s * (.32 + i * .18), .76, -2.31], .02); k.box('chrome', 1.6, .02, .03, [0, .86, -2.31], .008);
      k.box('body', .38, .13, .46, [0, 1.06, 1.35], .05).box('dark', .3, .07, .03, [0, 1.07, 1.585], .01); k.box('body', 1.62, .05, .24, [0, 1.12, -2.12], .02, [-.14, 0, 0]).boxes('body', .05, .12, .16, [.62, 1.05, -2.1]);
      mirrors(k, .9, 1.02, .42); handles(k, .935, .87, [-.4]); pipes(k, .55, .32, -2.4); k.boxes('chrome', .02, .03, 1.7, [.93, .3, .05], .008); k.boxes('amber', .02, .05, .12, [.945, .6, 2.05], .008);
      for (const x of [.32, -.32]) k.bar('dark', [x, 1.02, .78], [x * .3, 1.22, .42], .012); k.bar('chrome', [.8, 1, -1.6], [.84, 1.55, -1.72], .007); } },

  tinker: { name: 'Tinker', kind: 'Bubble microcar', power: 'hop', stats: [2, 1, 4, 3], blurb: 'Weighs about as much as a sandwich. Bounces like one, too.',
    style: { c1: '#7fd0c4', c2: '#fff6e6', finish: 'gloss', livery: 'twotone', wheel: 'moon', rim: '#e9ecef', tire: 'white', num: '' },
    z0: -1.5, z1: 1.55, H: 1.7, W: 1.9, wz: [.98, -.95], wr: [.3, .3], ww: [.2, .2], wx: [.64, .62], sideY: .68, round: .42, roundR: .45, tuck: .16,
    hw: [[-1.5, .72], [-.9, .8], [.2, .83], [1.55, .74]], belt: [[-1.5, .62], [0, .68], [1.55, .6]], top: [[-1.5, .82], [-.8, .98], [.6, .98], [1.2, .9], [1.55, .74]], sill: .22, n: 2.9,
    cab: { y0: .84, n: 3.3, tum: .16, pw: .11, roof: [[-1.22, .86], [-.95, 1.2], [-.45, 1.5], [.05, 1.55], [.5, 1.42], [.85, 1.08], [1.02, .86]], hw: [[-1.22, .52], [-.7, .7], [.1, .75], [.7, .7], [1.02, .55]], win: { side: [[-.05, .62], [-.72, -.13]], front: [.95, .42, .78], rear: [-1.12, -.72, .74], y0: 1.02 } },
    doors: DOOR(.6, -.12, .3, .98), seams: [[[1.42, 0], [1.38, .4], [1.05, .56]]], num: [.24, .6, .2], plates: [[0, .36, -1.53, -1]],
    parts(k) { k.lamp('head', .5, .72, 1.42, .135); k.bumper(1.56, .34, .62, 1, .04).bumper(-1.52, .34, .62, -1, .04); k.lamp('tail', .5, .56, -1.44, .06, -1); k.box('chrome', .5, .03, .03, [0, .62, 1.56], .01).box('chrome', .03, .2, .03, [0, .62, 1.56], .01);
      for (let i = 0; i < 5; i++) k.box('dark', .4, .02, .03, [0, .62 + i * .05, -1.49 + i * .012], .008); handles(k, .83, .86, [-.02]); mirrors(k, .74, .98, .72); k.boxes('chrome', .02, .03, 1.1, [.815, .66, 0], .008);
      k.box('wood', .7, .03, .9, [0, 1.63, -.2], .01); for (const z of [-.5, .1]) k.box('chrome', 1.0, .02, .03, [0, 1.6, z], .008); k.box('seat', .5, .22, .36, [-.05, 1.75, -.36], .05).box('gold', .1, .03, .02, [-.05, 1.77, -.17], .008).box('wood', .36, .16, .28, [.04, 1.72, .02], .04); } },

  hayride: { name: 'Hayride', kind: 'Surf wagon', power: 'glide', stats: [2, 4, 3, 4], blurb: 'Real wood sides. Real wood splinters. Catches air like a kite.',
    style: { c1: '#2f7f6d', c2: '#f3dfb2', finish: 'gloss', livery: 'none', wheel: 'steel', rim: '#f3dfb2', tire: 'white', num: '' },
    z0: -2.25, z1: 2.25, H: 1.8, W: 2.1, wz: [1.38, -1.3], wr: [.35, .35], ww: [.24, .24], wx: [.76, .76], sideY: .62, round: .2, roundR: .08,
    hw: [[-2.25, .84], [-1.2, .9], [.4, .88], [1.4, .9], [2.25, .72]], belt: [[-2.25, .82], [.5, .84], [2.25, .74]], top: [[-2.25, 1.02], [.6, 1.02], [1.3, 1.04], [2.25, .94]], sill: [[-2.25, .32], [2.25, .27]], n: 3.6, lip: .04,
    cab: { y0: .96, n: 6, tum: .14, pw: .11, roof: [[-2.22, .98], [-2.14, 1.5], [-1.95, 1.62], [0, 1.66], [.42, 1.6], [.66, 1.32], [.92, 1.0]], hw: [[-2.22, .8], [0, .82], [.92, .76]], win: { side: [[-.05, .48], [-.98, -.13], [-1.98, -1.07]], front: [.86, .52], rear: [-2.2, -2.13, .85] } },
    doors: [...DOOR(.62, -.1, .34, 1), ...DOOR(-.1, -.92, .34, 1)], seams: [[[.95, 0], [.95, .5], [2.1, .4]]], num: [.26, .6, .2], plates: [[0, .5, -2.3, -1]],
    art({ g, p, sides, st, orm, at }) { const wood = (m, a, b, y0, y1) => { const [x0, Y0] = m(a, y1), [x1, Y1] = m(b, y0), x = Math.min(x0, x1), w = Math.abs(x1 - x0), h = Y1 - Y0; g.fillStyle = orm ? 'rgb(0,120,0)' : '#8a4b22'; g.fillRect(x, Y0, w, h); if (orm) return; for (let i = 0; i < 26; i++) { g.strokeStyle = i % 2 ? 'rgba(60,26,8,.35)' : 'rgba(214,146,84,.35)'; g.lineWidth = p * .008; g.beginPath(); const y = Y0 + h * i / 26; g.moveTo(x, y); g.bezierCurveTo(x + w * .3, y + 5 * Math.sin(i), x + w * .7, y - 5 * Math.cos(i * 2), x + w, y); g.stroke(); } g.strokeStyle = '#e2b273'; g.lineWidth = .055 * p; g.strokeRect(x, Y0, w, h); g.strokeStyle = 'rgba(70,34,12,.6)'; g.lineWidth = .01 * p; g.strokeRect(x - .028 * p, Y0 - .028 * p, w + .056 * p, h + .056 * p); };
      sides(m => { wood(m, .6, -.08, .44, .93); wood(m, -.12, -.9, .44, .93); wood(m, -1.76, -2.2, .5, .93); wood(m, -.94, -1.72, .8, .93); }); if (orm) return; },
    parts(k) { grille(k, .7, .34, .72, 2.25, 9, 'chrome', true); k.lamp('head', .56, .82, 2.19, .13); k.bumper(2.34, .42, .8, 1).bumper(-2.36, .44, .84, -1); k.lamp('tail', .7, .74, -2.25, .07, -1); k.ball('chrome', .05, [0, 1.02, 2.12], [1, 1, 2.4]); mirrors(k, .84, 1.06, .6); handles(k, .9, .98, [-.02, -.84]);
      for (const z of [-1.7, -.9, -.1]) { k.box('chrome', 1.3, .03, .05, [0, 1.76, z], .01).boxes('chrome', .03, .12, .05, [.64, 1.71, z], .01); }
      const board = (x, y, m1, m2, l) => { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20 * Math.PI; pts.push([Math.sin(t) ** .8 * .22 * (1 - .15 * Math.cos(t)), -Math.cos(t) * l / 2]); } const a = pts.concat(pts.slice(1, -1).reverse().map(q => [-q[0], q[1]])); k.shape(m1, a, .035, [x, y, -.85], [Math.PI / 2, 0, 0], .018); k.box(m2, .035, .02, l * .9, [x, y + .02, -.85], .005); k.shape('dark', [[0, 0], [.16, 0], [.02, .14]], .012, [x, y + .02, -.85 - l * .43], [0, -Math.PI / 2, 0], .003); };
      board(-.3, 1.84, 'acc', 'tail', 2.5); board(.26, 1.84, 'white', 'blue', 2.3); } },

  nickel: { name: 'Nickel Plate', kind: 'Hot rod', power: 'nitro', stats: [5, 2, 2, 3], blurb: 'All engine, no fenders, zero cup holders.',
    style: { c1: '#3b1f66', c2: '#ff8a1f', finish: 'metallic', livery: 'flames', wheel: 'dish', rim: '#e9ecef', tire: 'plain', num: '' },
    z0: -1.75, z1: 1.15, H: 1.7, W: 2.2, wz: [1.75, -1.2], wr: [.33, .47], ww: [.2, .44], wx: [.72, .86], sideY: .74, noArch: true, round: .05, roundR: .3, tuck: .05,
    hw: [[-1.75, .5], [-1.2, .6], [-.4, .62], [.3, .52], [1.15, .36]], belt: [[-1.75, .78], [1.15, .8]], top: [[-1.75, .98], [-1.3, 1.1], [-.4, 1.1], [.3, 1.06], [1.15, 1.0]], sill: .4, n: 5.5, pan: .5, panY: .3,
    cab: { y0: 1.0, n: 6, tum: .1, pw: .08, roof: [[-1.42, 1.02], [-1.34, 1.38], [-1.15, 1.47], [-.2, 1.49], [.04, 1.44], [.14, 1.08]], hw: [[-1.42, .53], [-.6, .58], [.14, .5]], win: { side: [[-.72, -.04]], front: [.13, .06, .86], rear: [-1.41, -1.35, .55], y0: 1.12 } },
    doors: DOOR(.2, -.75, .46, 1.08), num: [-.3, .74, .2], plates: [[0, .52, -1.8, -1]],
    parts(k) { k.boxes('metal', .09, .12, 3.5, [.3, .34, .1], .03); k.box('chrome', .5, .56, .08, [0, .82, 1.62], .05); k.box('dark', .42, .48, .06, [0, .82, 1.65], .03); for (let i = 0; i < 9; i++) k.box('chrome', .014, .46, .03, [-.18 + i * .045, .82, 1.685], .005); k.ball('chrome', .05, [0, 1.13, 1.62]);
      k.box('acc', .44, .34, .7, [0, .72, .78], .05); k.boxes('chrome', .14, .1, .66, [.24, .9, .78], .03); blower(k, .78, 1.0); headers(k, .56, .72, .52);
      k.bar('chrome', [-.72, .33, 1.75], [.72, .33, 1.75], .045); k.bar('chrome', [.3, .34, .9], [.6, .33, 1.72], .022); k.bar('chrome', [-.3, .34, .9], [-.6, .33, 1.72], .022); for (const s of [1, -1]) { k.bar('chrome', [.24 * s, .56, 1.62], [.42 * s, .7, 1.66], .018); } k.lamp('head', .46, .76, 1.68, .11);
      k.bar('metal', [-.8, .47, -1.2], [.8, .47, -1.2], .07).ball('metal', .17, [0, .47, -1.2]); k.lamp('tail', .4, .74, -1.76, .055, -1); pipes(k, .34, .36, -1.95, .05); handles(k, .63, .98, [-.6]); k.lathe('chrome', [[0, .12], [.11, .1], [.14, 0], [.14, -.6], [.11, -.7], [0, -.72]], [0, .66, -1.9], [Math.PI / 2, 0, Math.PI / 2]); k.ball('chrome', .15, [.36, .66, -1.9], [.4, 1, 1]).ball('chrome', .15, [-.36, .66, -1.9], [.4, 1, 1]); } },

  nightshift: { name: 'Night Shift', kind: 'Panel van', power: 'slam', stats: [2, 5, 2, 1], blurb: 'Shag carpet inside. Wrecking ball outside.',
    style: { c1: '#20305f', c2: '#f4b73f', finish: 'metallic', livery: 'sweep', wheel: 'split', rim: '#d9b25a', tire: 'letters', num: '' },
    z0: -2.2, z1: 2.2, H: 2.05, W: 2.2, wz: [1.35, -1.3], wr: [.36, .38], ww: [.28, .34], wx: [.8, .79], sideY: .8, round: .2, roundR: .1,
    hw: [[-2.2, .92], [0, .95], [1.6, .93], [2.2, .86]], belt: [[-2.2, 1.0], [2.2, .92]], top: [[-2.2, 1.84], [-1.6, 1.9], [.9, 1.9], [1.3, 1.8], [1.72, 1.35], [1.95, 1.12], [2.2, 1.0]], sill: .27, n: [[-2.2, 7], [.9, 7], [1.8, 5], [2.2, 5]], lip: .035,
    glassArt({ sides, topp, fillGlass, g, p, orm }) { sides(m => { fillGlass([[.42, 1.2], [.42, 1.68], [1.12, 1.68], [1.52, 1.2]], m); const [x, y] = m(-.9, 1.42); g.beginPath(); g.ellipse(x, y, .34 * p, .2 * p, 0, 0, 7); if (orm) { g.fillStyle = 'rgb(0,12,0)'; g.fill(); } else { const gr = g.createLinearGradient(x, y - .2 * p, x, y + .2 * p); gr.addColorStop(0, '#54707f'); gr.addColorStop(1, '#0d1318'); g.fillStyle = gr; g.fill(); g.lineWidth = .035 * p; g.strokeStyle = '#c9ccd1'; g.stroke(); } }); topp(m => fillGlass([[1.8, -.74], [1.28, -.7], [1.28, .7], [1.8, .74]], m)); },
    doors: [...DOOR(1.35, .32, .34, 1.14), [[.2, .34], [.2, 1.8]], [[-.35, .34], [-.35, 1.78]]], num: [.8, .72, .22], numTop: [-.6, 0, .4], plates: [[0, .52, -2.24, -1]],
    parts(k) { grille(k, 1.1, .24, .76, 2.21, 5); k.lamp('head', .68, .78, 2.21, .13); k.bumper(2.28, .45, .9, 1).bumper(-2.27, .45, .92, -1); k.boxes('tail', .12, .3, .05, [.8, .95, -2.2], .02); for (const s of [1, -1]) k.box('glass', .6, .42, .02, [s * .38, 1.42, -2.205], .01), k.box('dark', .62, .44, .02, [s * .38, 1.42, -2.196], .01); k.box('dark', .014, 1.4, .02, [0, 1.1, -2.206], .003);
      mirrors(k, .95, 1.25, 1.35); handles(k, .955, 1.06, [.45, -.24]); for (const s of [1, -1]) { k.tube('chrome', [[.98 * s, .3, 1.0 - .1], [1.02 * s, .28, .4], [1.02 * s, .28, -.6], [1.04 * s, .28, -.86]], .045); }
      k.boxes('chrome', .04, .05, 3.2, [.8, 1.93, -.4], .015); k.bar('chrome', [-.45, 1.9, -1.9], [-.5, 2.1, -2.0], .008); k.box('dark', .5, .06, .6, [0, 1.93, -.1], .03); k.boxes('amber', .05, .04, .1, [.5, 1.9, 1.05], .015); for (const s of [1, -1]) k.bar('dark', [.35 * s, 1.24, 1.8], [.1 * s, 1.6, 1.5], .012); } },

  switchback: { name: 'Switchback', kind: 'Rally hatch', power: 'hop', stats: [4, 2, 5, 3], blurb: 'Mud flaps, four big lamps, and no fear of furniture.',
    style: { c1: '#f3f1ea', c2: '#1d6fd1', finish: 'gloss', livery: 'circuit', wheel: 'split', rim: '#ffffff', tire: 'letters', num: '9' },
    z0: -1.95, z1: 1.95, H: 1.75, W: 2.2, wz: [1.22, -1.2], wr: [.36, .36], ww: [.27, .27], wx: [.86, .86], sideY: .62, round: .13, roundR: .08,
    hw: [[-1.95, .88], [-1.2, .97], [0, .9], [1.2, .97], [1.95, .84]], belt: [[-1.95, .8], [0, .8], [1.95, .74]], top: [[-1.95, 1.0], [.7, 1.0], [1.95, .84]], sill: .24, n: 6, lip: .055, sill0: .33,
    cab: { y0: .96, n: 7, tum: .24, pw: .1, roof: [[-1.92, .98], [-1.7, 1.28], [-1.42, 1.5], [-.9, 1.54], [.1, 1.52], [.32, 1.42], [.92, .99]], hw: [[-1.92, .84], [0, .86], [.92, .82]], win: { side: [[-.5, .42], [-1.36, -.58]], front: [.86, .28], rear: [-1.88, -1.5, .8] } },
    doors: DOOR(.7, -.58, .3, .99), seams: [[[1.0, 0], [1.0, .72], [1.85, .7]]], fuel: [-1.5, .9], num: [.08, .62, .25], numTop: [-.6, 0, .32], plates: [[0, .42, -2.0, -1]], trim: 0,
    parts(k) { k.box('dark', 1.5, .2, .06, [0, .7, 1.95], .03); k.boxes('head', .34, .16, .05, [.6, .7, 1.965], .03); k.box('dark', 1.72, .2, .16, [0, .42, 1.96], .06); for (const x of [.54, .18]) k.lamp('head', x, .92, 1.98, .15); k.bar('dark', [-.7, .78, 1.98], [.7, .78, 1.98], .025); k.box('dark', 1.76, .2, .14, [0, .42, -1.96], .06); k.boxes('tail', .16, .28, .05, [.74, .78, -1.95], .02);
      k.box('acc', 1.56, .05, .36, [0, 1.6, -1.62], .02, [.1, 0, 0]); k.box('body', .44, .1, .36, [0, 1.56, -.05], .04).box('dark', .36, .05, .02, [0, 1.565, .14], .008); for (const s of [1, -1]) { k.box('tail', .03, .3, .36, [.86 * s, .2, -1.66], .01); k.box('tail', .03, .24, .3, [.86 * s, .2, .78], .01); } mirrors(k, .88, 1.05, .66, 'body'); k.boxes('dark', .03, .05, .14, [.92, .88, -.44], .01); k.boxes('dark', .24, .02, .3, [.42, 1.0, 1.35], .008, [.1, 0, 0]); k.bar('dark', [0, 1.54, -.9], [0, 1.95, -1.15], .01); pipes(k, .5, .3, -2.05, .05); } },

  slinger: { name: 'Clay Slinger', kind: 'Dirt midget', power: 'spin', stats: [4, 2, 3, 2], blurb: 'Goes left. Goes left again. Goes everywhere else by accident.',
    style: { c1: '#f2b705', c2: '#c8202f', finish: 'gloss', livery: 'scallop', wheel: 'dish', rim: '#e9ecef', tire: 'plain', num: '9' },
    z0: -1.35, z1: 1.5, H: 1.6, W: 2.2, wz: [1.25, -1.0], wr: [.36, .46], ww: [.24, .46], wx: [.84, .86], sideY: .62, noArch: true, round: .16, roundR: .35, tuck: .25,
    hw: [[-1.35, .3], [-.8, .4], [-.3, .42], [.5, .34], [1.5, .22]], belt: [[-1.35, .66], [1.5, .56]], top: [[-1.35, 1.0], [-.95, 1.08], [-.72, .96], [-.6, .84], [.1, .86], [.3, .92], [1.5, .74]], sill: .3, n: 3.4, pan: .4, panY: .24,
    seams: [[[.36, 0], [.36, .3]]], num: [-1.02, .76, .2], doors: [],
    parts(k) { k.box('dark', .56, .06, .62, [0, .855, -.28], .05); k.driver(0, .66, -.36); k.wheelAt(0, .98, .02, -.6); for (const s of [1, -1]) { k.tube('acc', [[.36 * s, .5, .34], [.33 * s, 1.0, .3], [.27 * s, 1.4, .02], [.26 * s, 1.44, -.36], [.3 * s, 1.36, -.66], [.34 * s, .6, -.95]], .03); k.tube('acc', [[.38 * s, .66, .34], [.42 * s, .74, -.2], [.36 * s, .8, -.8]], .026); k.bar('acc', [.27 * s, 1.41, -.52], [.33 * s, .84, .26], .02); }
      for (const [y, z] of [[1.405, .02], [1.44, -.36], [1.0, .3]]) k.bar('acc', [-.27, y, z], [.27, y, z], .026); k.box('dark', .5, .36, .05, [0, 1.12, -.72], .03, [-.12, 0, 0]);
      k.bar('chrome', [-.84, .36, 1.25], [.84, .36, 1.25], .04).bar('metal', [-.86, .46, -1.0], [.86, .46, -1.0], .06); for (const s of [1, -1]) { k.bar('chrome', [.2 * s, .5, .5], [.7 * s, .38, 1.22], .02); k.bar('chrome', [.3 * s, .5, -.3], [.6 * s, .47, -.98], .02); k.bar('gold', [.16 * s, .78, 1.12], [.56 * s, .38, 1.24], .035); }
      headers(k, .46, .62, .55); k.tube('chrome', [[.48, .46, .4], [.54, .42, -.1], [.56, .44, -.6], [.6, .5, -1.05]], .05); k.tube('chrome', [[-.3, .5, 1.62], [0, .46, 1.74], [.3, .5, 1.62], [.3, .42, 1.45]], .028); k.tube('chrome', [[-.42, .6, -1.45], [-.4, .5, -1.66], [.4, .5, -1.66], [.42, .6, -1.45]], .028); k.box('metal', .3, .14, .5, [0, .92, .85], .04); for (const z of [.7, .85, 1]) for (const x of [.08, -.08]) k.lathe('chrome', [[.03, 0], [.03, .14], [.05, .19], [.036, .19]], [x, .97, z], 0, 12); } },

  starlighter: { name: 'Starlighter', kind: 'Finned cruiser', power: 'glide', stats: [3, 4, 2, 5], blurb: 'Those are not decorations. Those are wings.',
    style: { c1: '#e4583f', c2: '#fff3df', finish: 'gloss', livery: 'sweep', wheel: 'moon', rim: '#e9ecef', tire: 'white', num: '' },
    z0: -2.65, z1: 2.5, H: 1.7, W: 2.2, wz: [1.6, -1.45], wr: [.35, .35], ww: [.25, .25], wx: [.8, .78], sideY: .62, gap: .05,
    hw: [[-2.65, .86], [-1.4, .97], [0, .94], [1.6, .96], [2.5, .88]], belt: [[-2.65, .74], [0, .78], [2.5, .74]], top: [[-2.65, .9], [-1.5, .96], [-1.2, .95], [-1.0, .8], [.4, .8], [.62, .95], [1.4, .97], [2.5, .9]], sill: [[-2.65, .34], [-2, .26], [2.5, .28]], n: 5.5, lip: .024,
    doors: DOOR(.62, -.42, .3, .95), seams: [[[.8, 0], [.8, .74], [2.3, .74]], [[-1.4, .7], [-2.45, .66], [-2.5, 0]]], num: [.1, .6, .2], plates: [[0, .5, -2.7, -1]],
    parts(k, s) { k.box('seat2', 1.6, .1, 1.7, [0, .8, -.28], .04); for (const z of [.02, -.86]) { k.box('seat2', 1.5, .18, .46, [0, .88, z], .08).box('seat', 1.5, .42, .15, [0, 1.06, z - .26], .07, [-.16, 0, 0]); for (let i = -3; i <= 3; i++) k.box('seat2', .02, .34, .02, [i * .2, 1.08, z - .17], .006, [-.16, 0, 0]); } k.box('body', 1.64, .16, .18, [0, .94, .54], .06); k.wheelAt(-.4, 1.08, .34);
      const ws = new THREE.CylinderGeometry(1.5, 1.62, .4, 24, 1, true, -.56, 1.12); k.add('glass', ws, [0, 1.13, -.86], 0, [1, 1, 1]); k.tube('chrome', [[-.82, .94, .5], [-.76, 1.33, .4], [-.4, 1.34, .57], [0, 1.34, .63], [.4, 1.34, .57], [.76, 1.33, .4], [.82, .94, .5]], .022);
      for (const d of [1, -1]) { k.shape('body', [[0, 0], [1.75, .0], [1.9, .02], [1.35, .1], [.5, .3], [.02, .5], [-.12, .5]], .09, [.83 * d - .045, .84, -2.6], [0, -Math.PI / 2, 0].map((a, i) => i === 1 ? -Math.PI / 2 : a), .02); k.ball('tail', .06, [.79 * d, 1.14, -2.66], [1, 1, 2]).ball('tail', .06, [.79 * d, 1.0, -2.68], [1, 1, 2]); k.lathe('chrome', [[0, .1], [.09, .06], [.13, -.06], [.13, -.12]], [.62 * d, .62, -2.66], [-Math.PI / 2, 0, 0]); k.ball('tail', .075, [.62 * d, .62, -2.74]); }
      grille(k, 1.5, .2, .64, 2.5, 5); for (let i = 0; i < 13; i++) k.box('chrome', .02, .18, .04, [-.72 + i * .12, .64, 2.53], .008); k.lamp('head', .72, .82, 2.49, .09).lamp('head', .52, .82, 2.49, .09); k.bumper(2.6, .42, .88, 1, .08).bumper(-2.72, .42, .86, -1, .08); for (const d of [1, -1]) k.ball('chrome', .11, [.45 * d, .5, 2.68], [1, 1, 1.5]); k.boxes('chrome', .02, .03, 3.6, [.945, .72, .1], .008); mirrors(k, .92, 1.0, .66); k.ball('chrome', .05, [0, .98, 2.3], [.7, .7, 3]); k.box('white', 1.56, .09, .5, [0, .98, -1.28], .05); } },

  wedge: { name: 'Doorstop', kind: 'Wedge supercar', power: 'glide', stats: [5, 2, 4, 5], blurb: 'Shaped like cheese. Cuts air like cheese wire.',
    style: { c1: '#b7d331', c2: '#17181c', finish: 'pearl', livery: 'none', wheel: 'turbine', rim: '#d9b25a', tire: 'plain', num: '' },
    z0: -2.1, z1: 2.3, H: 1.4, W: 2.3, wz: [1.35, -1.3], wr: [.34, .39], ww: [.27, .4], wx: [.86, .84], sideY: .52, round: .07, roundR: .06, tuck: .1,
    hw: [[-2.1, .95], [-1.3, 1.02], [-.2, .94], [1.4, .97], [2.3, .84]], belt: [[-2.1, .7], [-1.2, .74], [1, .6], [2.3, .36]], top: [[-2.1, 1.0], [-1.2, 1.02], [-.2, .9], [.9, .82], [1.4, .8], [2.3, .44]], sill: [[-2.1, .3], [2.3, .2]], n: 8, lip: .02, gap: .05,
    cab: { y0: .74, n: 7, tum: .55, pw: .08, roof: [[-1.95, .98], [-1.2, 1.1], [-.55, 1.2], [-.15, 1.21], [.2, 1.14], [1.05, .76]], hw: [[-1.95, .82], [-.4, .88], [1.05, .82]], win: { side: [[-.62, .42]], front: [.98, .1, .84], y0: .9 } },
    doors: [[[.55, .8], [.35, .34], [-.62, .34], [-.8, .9]]], seams: [[[1.15, 0], [1.15, .7], [2.15, .6]], [[-.75, 0], [-.75, .5], [-1.9, .5]]], num: [-.1, .56, .2], numTop: [1.6, 0, .24], plates: [[0, .5, -2.15, -1]], trim: 0,
    parts(k) { k.box('dark', 1.6, .1, .05, [0, .33, 2.3], .02); k.boxes('amber', .24, .05, .04, [.58, .33, 2.325], .015); k.boxes('body', .42, .07, .3, [.52, .79, 1.58], .03, [-.1, 0, 0]).boxes('head', .36, .1, .03, [.52, .8, 1.73], .01); k.box('dark', 1.7, .26, .04, [0, .78, -2.1], .02); k.boxes('tail', .46, .12, .03, [.56, .8, -2.125], .015); for (let i = 0; i < 6; i++) k.box('dark', 1.05, .035, .1, [0, 1.12 - i * .03, -.86 - i * .17], .01, [.28, 0, 0]);
      k.boxes('dark', .06, .2, .4, [.93, .8, -.85], .03); k.box('body', 1.9, .05, .34, [0, 1.34, -2.0], .02, [-.08, 0, 0]).boxes('dark', .04, .34, .24, [.7, 1.17, -1.95], .015); k.boxes('body', .03, .1, .36, [.95, 1.34, -2.0], .015); k.box('dark', 1.7, .08, .3, [0, .28, -2.05], .03); for (const x of [.12, .36]) for (const s of [1, -1]) k.lathe('chrome', [[.04, 0], [.055, 0], [.055, .16], [.04, .16], [.04, .04]], [x * s, .4, -2.0], [-Math.PI / 2, 0, 0], 14); mirrors(k, .84, .98, .52, 'body'); k.box('dark', 1.5, .02, .06, [0, .8, 1.1], .008); } },

  longtom: { name: 'Long Tom', kind: 'Cigar grand prix', power: 'spin', stats: [5, 1, 4, 3], blurb: 'A rocket with a steering wheel. Goggles sold separately.',
    style: { c1: '#264a73', c2: '#f3efe2', finish: 'gloss', livery: 'stripes', wheel: 'wire', rim: '#e9ecef', tire: 'plain', num: '9' },
    z0: -1.75, z1: 2.2, H: 1.4, W: 2.2, wz: [1.4, -1.25], wr: [.36, .4], ww: [.25, .36], wx: [.86, .84], sideY: .56, noArch: true, round: .3, roundR: .3, tuck: .5,
    hw: [[-1.75, .24], [-1.0, .4], [-.1, .43], [1.2, .34], [2.2, .2]], belt: [[-1.75, .58], [2.2, .5]], top: [[-1.75, .78], [-.95, .9], [-.62, .84], [.1, .82], [.32, .9], [1.2, .82], [2.2, .62]], sill: [[-1.75, .36], [0, .26], [2.2, .34]], n: 2.4, noPan: true,
    seams: [[[.4, 0], [.4, .36]], [[1.7, 0], [1.7, .3]]], num: [.72, .56, .19], numTop: [1.1, 0, .2], doors: [],
    parts(k) { k.box('dark', .58, .06, .7, [0, .82, -.26], .06); k.driver(0, .56, -.32); k.wheelAt(0, .9, .06, -.4); const ws = new THREE.CylinderGeometry(.3, .37, .2, 20, 1, true, -1.1, 2.2); k.add('glass', ws, [0, .96, .08]); k.ball('body', .2, [0, .9, -.82], [.7, 1, 1.9]); k.lathe('dark', [[.13, 0], [.16, .02], [.16, .06]], [0, .5, 2.17], [Math.PI / 2, 0, 0], 20).lathe('chrome', [[.15, 0], [.175, .03], [.15, .06]], [0, .5, 2.18], [Math.PI / 2, 0, 0], 24);
      for (const s of [1, -1]) { for (const [z, y] of [[1.4, .36], [-1.25, .4]]) { k.bar('chrome', [.2 * s, .62, z - .2], [.76 * s, y + .06, z], .018).bar('chrome', [.2 * s, .62, z + .2], [.76 * s, y + .06, z], .018).bar('chrome', [.26 * s, .4, z - .2], [.76 * s, y - .08, z], .018).bar('chrome', [.26 * s, .4, z + .2], [.76 * s, y - .08, z], .018); } k.tube('chrome', [[.34 * s, .62, -.9], [.44 * s, .5, -1.1], [.4 * s, .44, -1.6], [.38 * s, .46, -2.15]], .045); for (let i = 0; i < 4; i++) k.lathe('chrome', [[.03, 0], [.03, .12], [.055, .17], [.04, .17]], [.12 * s, .84, -.98 - i * .14], 0, 12); mirrors(k, .3, .84, .22); break; }
      for (const s of [-1]) { for (const [z, y] of [[1.4, .36], [-1.25, .4]]) { k.bar('chrome', [.2 * s, .62, z - .2], [.76 * s, y + .06, z], .018).bar('chrome', [.2 * s, .62, z + .2], [.76 * s, y + .06, z], .018).bar('chrome', [.26 * s, .4, z - .2], [.76 * s, y - .08, z], .018).bar('chrome', [.26 * s, .4, z + .2], [.76 * s, y - .08, z], .018); } k.tube('chrome', [[.34 * s, .62, -.9], [.44 * s, .5, -1.1], [.4 * s, .44, -1.6], [.38 * s, .46, -2.15]], .045); for (let i = 0; i < 4; i++) k.lathe('chrome', [[.03, 0], [.03, .12], [.055, .17], [.04, .17]], [.12 * s, .84, -.98 - i * .14], 0, 12); }
      k.tube('chrome', [[.18, .82, -.66], [.16, 1.12, -.68], [-.16, 1.12, -.68], [-.18, .82, -.66]], .022); k.box('metal', .3, .16, .36, [0, .5, -1.75], .05); } },

  scoop: { name: 'Double Scoop', kind: 'Ice cream truck', power: 'horn', stats: [1, 5, 3, 1], blurb: 'The jingle you can hear three rooms away. So can the blocks.',
    style: { c1: '#fffaf0', c2: '#ff9ab8', finish: 'gloss', livery: 'none', wheel: 'steel', rim: '#ff9ab8', tire: 'white', num: '' },
    z0: -2.1, z1: 2.1, H: 2.3, W: 2.2, wz: [1.3, -1.25], wr: [.35, .35], ww: [.26, .26], wx: [.8, .8], sideY: .66, round: .24, roundR: .12,
    hw: [[-2.1, .94], [.9, .94], [1.5, .9], [2.1, .8]], belt: [[-2.1, 1.0], [2.1, .86]], top: [[-2.1, 2.05], [-1.7, 2.12], [.7, 2.12], [1.1, 2.0], [1.36, 1.4], [1.5, 1.14], [2.1, .98]], sill: .27, n: [[-2.1, 8], [.8, 8], [1.5, 4], [2.1, 3.6]], lip: .035,
    art({ g, p, sides, at, orm, two, path, F }) { g.fillStyle = two; sides((m, sd) => { const [, y] = m(0, .52); g.fillRect(0, y, at.w, .5 * p); g.beginPath(); for (let i = 0; i < 40; i++) { const [x, yy] = m(-2.2 + i * .28, .52); g.moveTo(x, yy); g.arc(x, yy, .14 * p, Math.PI, 0); } g.fill(); const [wx, wy] = m(-.55, 1.74); g.fillStyle = orm ? 'rgb(0,30,0)' : '#2b2320'; g.fillRect(wx - .78 * p, wy, 1.56 * p, .62 * p); if (!orm) { g.fillStyle = '#ffd9a0'; g.fillRect(wx - .74 * p, wy + .03 * p, 1.48 * p, .5 * p); const cs = ['#ff9ab8', '#8a5a3a', '#b8e6c8', '#fff1c9', '#c9a7eb']; for (let i = 0; i < 5; i++) { const x = wx + (-.56 + i * .28) * p; g.fillStyle = '#d99a4e'; g.beginPath(); g.moveTo(x - .08 * p, wy + .3 * p); g.lineTo(x + .08 * p, wy + .3 * p); g.lineTo(x, wy + .52 * p); g.fill(); g.fillStyle = cs[i]; g.beginPath(); g.arc(x, wy + .24 * p, .1 * p, 0, 7); g.fill(); } g.fillStyle = '#d23b63'; g.textAlign = 'center'; g.font = `900 italic ${.19 * p}px ${F}`; g.fillText('DOUBLE SCOOP', wx, m(0, .66)[1]); } }); },
    glassArt({ sides, topp, fillGlass }) { sides(m => fillGlass([[.52, 1.16], [.52, 1.76], [1.06, 1.76], [1.3, 1.16]], m)); topp(m => fillGlass([[1.46, -.72], [1.1, -.68], [1.1, .68], [1.46, .72]], m)); },
    doors: [...DOOR(1.3, .42, .34, 1.12)], num: [.86, .9, .18], plates: [[0, .5, -2.14, -1]],
    parts(k) { grille(k, .8, .22, .72, 2.1, 5); k.lamp('head', .6, .76, 2.07, .13); k.bumper(2.2, .42, .82, 1).bumper(-2.18, .42, .92, -1); k.boxes('tail', .1, .22, .05, [.82, .9, -2.1], .02); k.box('metal', .9, 1.1, .03, [0, 1.35, -2.1], .02);
      for (const s of [1, -1]) { for (let i = 0; i < 8; i++) k.box(i % 2 ? 'white' : 'acc', .34, .02, .205, [1.08 * s, 1.84, -1.27 + i * .205], .004, [0, 0, -.42 * s]); k.box('chrome', .16, .03, 1.6, [1.0 * s, 1.1, -.55], .01); } mirrors(k, .92, 1.25, 1.2);
      k.lathe('orange', [[.0, 0], [.1, .02], [.26, .5], [.28, .56], [.22, .56]], [0, 2.1, -.5], 0, 20); for (let i = 0; i < 3; i++) k.add('wood', new THREE.TorusGeometry(.14 + i * .055, .008, 6, 24), [0, 2.24 + i * .13, -.5], [Math.PI / 2, 0, 0]); k.ball('pink', .3, [0, 2.78, -.5]).ball('white', .25, [0, 3.08, -.5]).ball('tail', .07, [0, 3.35, -.5]); k.add('pink', new THREE.TorusGeometry(.26, .06, 8, 20), [0, 2.66, -.5], [Math.PI / 2, 0, 0]);
      k.lathe('chrome', [[.03, 0], [.05, .1], [.1, .2], [.17, .26], [.15, .26]], [.5, 2.2, .5], [Math.PI / 2, 0, 0], 20).lathe('chrome', [[.03, 0], [.05, .1], [.1, .2], [.17, .26], [.15, .26]], [-.5, 2.2, .5], [Math.PI / 2, 0, 0], 20); k.boxes('amber', .1, .08, .1, [.7, 2.15, .55], .03); } },

  haymaker: { name: 'Haymaker', kind: 'Monster pickup', power: 'slam', stats: [2, 5, 4, 1], blurb: 'Parks wherever it wants. On whatever it wants.',
    style: { c1: '#ff6a13', c2: '#17181c', finish: 'metallic', livery: 'bolt', wheel: 'gear', rim: '#e9ecef', tire: 'letters', num: '' },
    z0: -2.2, z1: 2.2, H: 2.5, W: 2.5, wz: [1.4, -1.35], wr: [.62, .62], ww: [.5, .5], wx: [1.0, 1.0], sideY: 1.2, ay: .28, gap: -.02,
    hw: [[-2.2, .88], [0, .92], [2.2, .86]], belt: [[-2.2, 1.46], [2.2, 1.4]], top: [[-2.2, 1.6], [-.5, 1.6], [.9, 1.62], [2.2, 1.52]], sill: .88, n: 6, lip: .07, lipOut: .03, lipMat: 'dark', pan: .6, panY: .74,
    cab: { y0: 1.54, n: 6.5, tum: .2, pw: .1, roof: [[-.62, 1.58], [-.54, 2.06], [-.36, 2.18], [.36, 2.18], [.56, 2.06], [.95, 1.58]], hw: [[-.62, .84], [.95, .82]], win: { side: [[-.36, .56]], front: [.9, .58], rear: [-.61, -.55, .8] } },
    doors: DOOR(.78, -.4, .96, 1.58), seams: [[[1.05, 0], [1.05, .72], [2.1, .7]], [[-.66, 0], [-.66, .74], [-2.12, .74]]], fuel: [-.75, 1.36], num: [.2, 1.24, .24], numTop: [0, 0, .28], plates: [[0, 1.08, -2.25, -1]], 
    parts(k) { k.box('dark', 1.44, .04, 1.36, [0, 1.6, -1.4], .02); for (let i = -4; i <= 4; i++) k.box('metal', .03, .02, 1.3, [i * .15, 1.625, -1.4], .006); grille(k, 1.1, .3, 1.24, 2.2, 5); k.boxes('head', .26, .24, .05, [.7, 1.24, 2.2], .04); k.box('chrome', 1.7, .16, .16, [0, .98, 2.26], .05).box('chrome', 1.7, .16, .14, [0, .98, -2.24], .05); k.boxes('tail', .12, .32, .05, [.78, 1.32, -2.2], .02);
      k.tube('chrome', [[-.72, 1.6, -.82], [-.66, 2.32, -.8], [.66, 2.32, -.8], [.72, 1.6, -.82]], .04).bar('chrome', [.6, 2.28, -.8], [.72, 1.62, -1.7], .035).bar('chrome', [-.6, 2.28, -.8], [-.72, 1.62, -1.7], .035); for (const x of [.48, .16]) k.lamp('head', x, 2.44, -.72, .11);
      k.bar('metal', [-.9, .62, 1.4], [.9, .62, 1.4], .1).bar('metal', [-.9, .62, -1.35], [.9, .62, -1.35], .1).ball('metal', .2, [0, .62, 1.4]).ball('metal', .2, [0, .62, -1.35]); k.boxes('metal', .1, .16, 4.0, [.36, .84, 0], .03); for (const z of [1.4, -1.35]) for (const s of [1, -1]) for (const o of [.18, -.18]) { k.bar('acc', [.55 * s, .64, z + o], [.42 * s, 1.1, z + o * 1.5], .05).bar('chrome', [.5 * s, .8, z + o * 1.2], [.42 * s, 1.14, z + o * 1.5], .03); }
      k.box('body', .5, .14, .5, [0, 1.66, 1.45], .05).box('dark', .4, .08, .03, [0, 1.67, 1.71], .01); mirrors(k, .9, 1.72, .7); handles(k, .925, 1.46, [-.26]); for (const s of [1, -1]) k.lathe('chrome', [[.05, 0], [.06, 0], [.06, .95], [.05, .95]], [.62 * s, 1.55, -.7], 0, 14); } },

  saltflat: { name: 'Salt Flat', kind: 'Streamliner', power: 'nitro', stats: [5, 3, 1, 4], blurb: 'Built to go very fast in exactly one direction.',
    style: { c1: '#d7dbe0', c2: '#c8202f', finish: 'zamac', livery: 'pin', wheel: 'moon', rim: '#e9ecef', tire: 'plain', num: '9' },
    z0: -2.7, z1: 2.7, H: 1.4, W: 2.0, wz: [1.35, -1.25], wr: [.31, .33], ww: [.22, .22], wx: [.58, .6], sideY: .56, round: .5, roundR: .5, tuck: .3, gap: .035,
    hw: [[-2.7, .22], [-1.9, .5], [-1.0, .76], [.6, .78], [1.6, .68], [2.7, .34]], belt: [[-2.7, .58], [0, .74], [2.7, .46]], top: [[-2.7, .8], [-1.2, .92], [.8, .88], [2.0, .74], [2.7, .56]], sill: [[-2.7, .4], [-1.8, .2], [2, .17], [2.7, .26]], n: 2.5, lip: .014,
    cab: { y0: .8, n: 2.4, tum: .05, pw: .06, roof: [[-1.3, .84], [-.7, 1.1], [-.25, 1.2], [.12, 1.12], [.62, .84]], hw: [[-1.3, .12], [-.4, .32], [.2, .32], [.62, .16]], win: { side: [[-.42, .42]], front: [.56, -.3, .92], y0: .86 } },
    seams: [[[.8, 0], [.8, .5], [2.2, .36]], [[-1.2, .12], [-1.2, .55]]], num: [-.1, .54, .22], numTop: [1.5, 0, .22], plates: [], trim: 0,
    parts(k) { k.shape('body', [[0, 0], [1.1, 0], [.32, .56], [0, .6]], .05, [.025, .74, -2.6], [0, -Math.PI / 2, 0], .02); k.lathe('dark', [[.16, 0], [.2, .06], [.2, .2]], [0, .58, -2.74], [Math.PI / 2, 0, 0]).lathe('chrome', [[.15, .02], [.2, 0], [.22, .08], [.21, .3]], [0, .58, -2.78], [Math.PI / 2, 0, 0], 30); k.boxes('acc', .03, .16, 1.0, [.26, .72, -2.15], .012); for (const s of [1, -1]) for (let i = 0; i < 6; i++) k.box('chrome', .05, .04, .12, [.7 * s, .74, -.7 - i * .1], .015, [0, .3 * s, 0]); k.boxes('dark', .16, .05, .3, [.4, .9, .62], .02, [.03, 0, 0]); k.bar('chrome', [0, .4, 2.6], [0, .4, 3.0], .012); k.box('dark', .5, .06, .08, [0, .4, 2.66], .02); k.lamp('tail', .14, .92, -2.45, .035, -1); } },

  drafter: { name: 'Hot Lap', kind: 'Winged stock car', power: 'nitro', stats: [5, 4, 3, 2], blurb: 'Pointy end first. Trades paint, keeps the change.',
    style: { c1: '#f6f1e4', c2: '#1f7a4d', finish: 'gloss', livery: 'circuit', wheel: 'steel', rim: '#1f7a4d', tire: 'letters', num: '9' },
    z0: -2.4, z1: 2.85, H: 1.6, W: 2.2, wz: [1.5, -1.38], wr: [.38, .38], ww: [.32, .34], wx: [.82, .82], sideY: .64, round: .08,
    hw: [[-2.4, .86], [-1.4, .97], [0, .94], [1.6, .96], [2.3, .84], [2.85, .62]], belt: [[-2.4, .78], [1.5, .82], [2.3, .64], [2.85, .4]], top: [[-2.4, 1.0], [-1, 1.02], [1.1, .98], [1.9, .9], [2.85, .46]], sill: [[-2.4, .3], [2.2, .22], [2.85, .24]], n: 5, lip: .03,
    cab: { y0: .94, n: 5.5, tum: .3, pw: .1, roof: [[-2.0, 1.0], [-.85, 1.38], [-.5, 1.46], [.05, 1.44], [.36, 1.26], [.8, .97]], hw: [[-2.0, .72], [-.6, .82], [.8, .84]], win: { side: [[-.42, .32], [-.86, -.5]], front: [.72, .16], rear: [-1.7, -.95, .7] } },
    doors: [], seams: [[[.92, 0], [.92, .7], [2.0, .66], [2.1, 0]], [[-2.0, .7], [-2.3, .7]]], num: [-.05, .66, .33], numTop: [-.25, 0, .38], plates: [],
    parts(k) { for (const s of [1, -1]) k.shape('acc', [[0, 0], [.6, 0], [.4, .56], [.08, .56]], .05, [.8 * s + .025, 1.0, -2.36], [0, -Math.PI / 2, 0], .015); k.box('acc', 1.72, .06, .42, [0, 1.58, -2.1], .025, [-.1, 0, 0]); k.box('dark', .9, .08, .05, [0, .36, 2.83], .02); k.boxes('tail', .5, .1, .04, [.5, .8, -2.4], .02); k.box('body', 1.6, .16, .1, [0, .48, -2.4], .04); k.boxes('dark', .3, .02, .2, [.5, .86, 2.05], .008, [.42, 0, 0]);
      k.bar('dark', [.72, 1.08, .28], [.7, 1.08, -.38], .012); for (const s of [1, -1]) { for (let i = 0; i < 4; i++) k.bar('dark', [.83 * s, 1.08 + i * .07, .1], [.83 * s, 1.08 + i * .07, -.38], .008); k.tube('chrome', [[.97 * s, .28, .6], [1.0 * s, .26, 0], [1.02 * s, .26, -.6]], .045); } k.boxes('metal', .04, .02, .08, [.55, 1.02, 1.85], .005); k.box('metal', .06, .02, 1.0, [.2, 1.475, -.3], .005); k.box('dark', 1.2, .05, .2, [0, .24, 2.62], .02); } },

  boomer: { name: 'Overtime', kind: 'Tow truck', power: 'horn', stats: [2, 5, 3, 1], blurb: 'Shows up last. Drags everybody home.',
    style: { c1: '#f3efe2', c2: '#1d5c9e', finish: 'gloss', livery: 'twotone', wheel: 'steel', rim: '#c8202f', tire: 'white', num: '' },
    z0: -2.25, z1: 2.3, H: 2.0, W: 2.2, wz: [1.5, -1.25], wr: [.37, .37], ww: [.26, .36], wx: [.78, .8], sideY: .66, round: .26, roundR: .08,
    hw: [[-2.25, .88], [-.6, .92], [.5, .84], [1.5, .88], [2.3, .6]], belt: [[-2.25, .84], [1.5, .84], [2.3, .72]], top: [[-2.25, 1.0], [-.4, 1.0], [.8, 1.12], [1.6, 1.08], [2.3, .96]], sill: .28, n: [[-2.25, 6], [.4, 5], [2.3, 2.8]], lip: .06,
    cab: { y0: 1.0, n: 4.2, tum: .14, pw: .13, roof: [[-.36, 1.02], [-.28, 1.52], [-.06, 1.68], [.4, 1.7], [.66, 1.6], [.98, 1.1]], hw: [[-.36, .72], [.3, .78], [.98, .7]], win: { side: [[-.04, .62]], front: [.92, .64, .78], rear: [-.35, -.29, .6], y0: 1.16 } },
    doors: DOOR(.8, -.2, .36, 1.06), seams: [[[1.1, 0], [1.1, .5], [2.1, .3]]], num: [.3, .72, .2], plates: [[0, .5, -2.3, -1]],
    parts(k) { grille(k, .62, .46, .72, 2.29, 8, 'chrome', true); k.lamp('head', .62, .92, 2.02, .13); k.bumper(2.42, .42, .84, 1, .08).bumper(-2.32, .42, .88, -1, .08); k.lamp('tail', .72, .72, -2.25, .07, -1); k.box('metal', 1.6, .05, 1.7, [0, 1.02, -1.35], .02); for (const s of [1, -1]) { k.bar('acc', [.44 * s, 1.0, -.62], [.1 * s, 2.0, -2.0], .055).bar('acc', [.44 * s, 1.0, -1.7], [.16 * s, 1.78, -1.7], .05); k.box('acc', .2, .3, 1.4, [.74 * s, 1.16, -1.35], .04); }
      k.cyl('chrome', .1, .1, .2, [0, 1.98, -2.02], [0, 0, Math.PI / 2]); k.bar('metal', [0, 1.94, -2.12], [0, 1.42, -2.14], .012); k.tube('chrome', [[0, 1.42, -2.14], [.03, 1.32, -2.14], [.0, 1.24, -2.2], [-.08, 1.27, -2.16]], .025); k.cyl('metal', .16, .16, .4, [0, 1.18, -.9], [0, 0, Math.PI / 2]).cyl('chrome', .22, .22, .03, [.21, 1.18, -.9], [0, 0, Math.PI / 2]).cyl('chrome', .22, .22, .03, [-.21, 1.18, -.9], [0, 0, Math.PI / 2]);
      k.box('metal', .9, .05, .12, [0, 1.76, .24], .02); k.lathe('amber', [[0, .18], [.07, .16], [.09, .04], [.09, 0]], [.0, 1.78, .24], 0, 18).lathe('blue', [[0, .14], [.06, .12], [.07, 0]], [.32, 1.78, .24], 0, 16).lathe('tail', [[0, .14], [.06, .12], [.07, 0]], [-.32, 1.78, .24], 0, 16); mirrors(k, .82, 1.2, .86); handles(k, .86, 1.0, [-.08]); k.boxes('chrome', .18, .05, 1.0, [.88, .32, .3], .015); } },

  duck: { name: 'Sitting Duck', kind: 'Bath toy', power: 'horn', stats: [3, 4, 4, 5], blurb: 'They all laughed. Then it honked.',
    style: { c1: '#ffd21f', c2: '#ff7a1a', finish: 'gloss', livery: 'none', wheel: 'gear', rim: '#ff7a1a', tire: 'white', num: '' },
    z0: -1.75, z1: 1.75, H: 2.2, W: 2.2, wz: [1.1, -1.05], wr: [.36, .36], ww: [.26, .26], wx: [.82, .82], sideY: .7, round: .34, roundR: .5, tuck: .3, n: 2.3,
    hw: [[-1.75, .5], [-.9, .92], [.4, .98], [1.75, .8]], belt: [[-1.75, 1.0], [0, .84], [1.75, .8]], top: [[-1.75, 1.42], [-1.2, 1.26], [0, 1.3], [1.75, 1.2]], sill: .26, num: [-.1, .8, .24], doors: [],
    parts(k) { k.ball('body', .66, [0, 1.86, .72], [1, .98, 1]); k.ball('acc', .34, [0, 1.74, 1.36], [1, .3, 1]).ball('acc', .26, [0, 1.62, 1.3], [.9, .28, 1]); for (const s of [1, -1]) { k.ball('white', .15, [.3 * s, 2.06, 1.22]).ball('dark', .085, [.33 * s, 2.08, 1.33]).ball('white', .028, [.36 * s, 2.12, 1.405]); k.ball('body', .5, [.9 * s, .98, -.3], [.3, .62, 1.2], [.2, 0, 0]); } k.ball('body', .3, [0, 1.48, -1.62], [.8, .9, 1.1], [.6, 0, 0]); k.tube('body', [[0, 2.48, .74], [.05, 2.66, .66], [-.06, 2.76, .5]], .05); k.bumper(1.8, .4, .7, 1, .05).bumper(-1.75, .4, .6, -1, .05); k.boxes('glass', .02, .02, .02, [.1, 1, 0]); } },

  /* built for the slot */
  mulholland: { name: 'Mulholland', kind: '1960s GT coupe', blurb: 'All hips and headlights. Holds a slide like it means it.',
    style: { c1: '#9fc7dd', c2: '#f07a1c', finish: 'gloss', livery: 'stripes', wheel: 'wire', rim: '#e9ecef', tire: 'plain', num: '9' },
    z0: -2.2, z1: 2.35, H: 1.35, W: 2.3, wz: [1.38, -1.28], wr: [.36, .39], ww: [.3, .38], wx: [.84, .84], sideY: .54, round: .2, roundR: .08, tuck: .16,
    hw: [[-2.2, .9], [-1.3, 1.04], [-.3, .9], [1.3, 1.0], [2.0, .86], [2.35, .66]], belt: [[-2.2, .74], [-1.28, .84], [-.2, .62], [1.35, .74], [2.35, .42]], top: [[-2.2, .92], [-1.3, .98], [-.2, .84], [1.3, .84], [2.35, .52]], sill: [[-2.2, .3], [2.35, .2]], n: 3.4, lip: .024,
    bump: (x, z, t) => t ? .1 * Math.exp(-(((Math.abs(x) - .72) / .24) ** 2)) * (Math.exp(-(((z - 1.38) / .6) ** 2)) + Math.exp(-(((z + 1.28) / .62) ** 2))) : 0,
    cab: { y0: .78, n: 3.6, tum: .34, pw: .09, roof: [[-2.0, .92], [-1.1, 1.14], [-.45, 1.26], [-.1, 1.27], [.2, 1.18], [.78, .82]], hw: [[-2.0, .6], [-.4, .78], [.78, .78]], win: { side: [[-.5, .34], [-.95, -.6]], front: [.7, .06, .84], rear: [-1.6, -.86, .62], y0: .9 } },
    doors: DOOR(.5, -.5, .26, .82), seams: [[[.95, 0], [.95, .78], [2.2, .5]], [[-.62, 0], [-.62, .8], [-2.1, .7]]], num: [-.02, .52, .22], numTop: [1.55, 0, .26], plates: [], trim: 0,
    parts(k) { k.lamp('head', .62, .62, 2.05, .13); k.lamp('head', .34, .5, 2.28, .08); k.box('dark', .7, .1, .05, [0, .36, 2.33], .03); k.boxes('dark', .26, .03, .3, [.3, .82, 1.62], .01, [.18, 0, 0]); k.lamp('tail', .62, .74, -2.2, .07, -1).lamp('tail', .42, .74, -2.2, .06, -1); k.box('dark', 1.3, .2, .04, [0, .5, -2.2], .03);
      for (const s of [1, -1]) k.tube('chrome', [[.12 * s, .5, -2.0], [.14 * s, .42, -2.3], [.14 * s, .42, -2.46]], .05); k.box('body', 1.7, .05, .2, [0, .97, -2.14], .02, [-.35, 0, 0]); for (let i = 0; i < 5; i++) k.box('dark', .9, .03, .07, [0, 1.12 - i * .035, -1.0 - i * .13], .01, [.24, 0, 0]); mirrors(k, .76, .92, .5); k.boxes('dark', .04, .14, .3, [.97, .66, -.72], .02); k.box('chrome', .1, .1, .02, [.6, .86, .92], .04); } },

  banger: { name: 'Big Banger', kind: 'Unlimited sports racer', blurb: 'No rules, no roof, too much engine. The wing is a suggestion.',
    style: { c1: '#ff7a14', c2: '#17181c', finish: 'gloss', livery: 'none', wheel: 'turbine', rim: '#d9b25a', tire: 'letters', num: '9' },
    z0: -2.15, z1: 2.3, H: 1.4, W: 2.4, wz: [1.35, -1.25], wr: [.36, .42], ww: [.34, .5], wx: [.86, .82], sideY: .5, round: .1, roundR: .06, tuck: .08,
    hw: [[-2.15, 1.02], [-1.2, 1.1], [0, 1.0], [1.3, 1.06], [2.3, .92]], belt: [[-2.15, .72], [-1.25, .8], [0, .56], [1.35, .68], [2.3, .28]], top: [[-2.15, .86], [-1.4, .94], [-.7, .8], [0, .66], [.7, .68], [1.35, .8], [2.3, .34]], sill: [[-2.15, .26], [2.3, .16]], n: 7, lip: .02,
    seams: [[[.8, 0], [.8, .62], [2.1, .34]], [[-.6, 0], [-.6, .7], [-2.0, .7]]], num: [.05, .44, .2], numTop: [1.5, 0, .3], plates: [], doors: [],
    parts(k) { k.box('dark', .86, .06, .9, [0, .7, -.05], .05); k.driver(-.2, .42, -.2); k.wheelAt(-.2, .76, .2, -.5); const ws = new THREE.CylinderGeometry(.62, .72, .2, 24, 1, true, -1.2, 2.4); k.add('glass', ws, [0, .78, -.02]); k.tube('chrome', [[-.36, .7, -.52], [-.34, 1.22, -.56], [.02, 1.22, -.56], [.04, .7, -.52]], .03);
      k.box('metal', .56, .3, .8, [0, .88, -1.1], .05); for (const s of [1, -1]) for (let i = 0; i < 4; i++) k.lathe('chrome', [[.04, 0], [.04, .2], [.075, .28], [.055, .28]], [.13 * s, 1.0, -.82 - i * .17], 0, 12); for (const s of [1, -1]) { k.tube('chrome', [[.3 * s, .84, -.8], [.42 * s, .8, -1.2], [.4 * s, .7, -1.8], [.38 * s, .66, -2.35]], .06); k.bar('metal', [.7 * s, .84, -1.7], [.7 * s, 1.52, -1.86], .03); k.box('acc', .04, .22, .56, [.98 * s, 1.56, -1.86], .015); }
      k.box('body', 1.94, .05, .5, [0, 1.56, -1.86], .02, [-.14, 0, 0]); k.boxes('head', .2, .12, .04, [.68, .5, 2.06], .03, [-.5, 0, 0]); k.box('dark', 1.5, .03, .22, [0, .18, 2.32], .01); k.boxes('dark', .04, .2, .34, [1.04, .62, -.4], .02); k.boxes('tail', .16, .1, .04, [.8, .7, -2.17], .02); mirrors(k, .7, .82, .42, 'body'); k.boxes('dark', .4, .02, .5, [.5, .74, 1.3], .008); } },

  longnight: { name: 'Long Night', kind: 'Endurance prototype', blurb: 'Twenty-four hours, two headlights, one very tired driver.',
    style: { c1: '#f4f4f2', c2: '#1d3fbf', finish: 'gloss', livery: 'sweep', wheel: 'moon', rim: '#d9b25a', tire: 'plain', num: '24' },
    z0: -2.45, z1: 2.4, H: 1.35, W: 2.4, wz: [1.45, -1.3], wr: [.34, .37], ww: [.34, .42], wx: [.86, .85], sideY: .46, round: .16, roundR: .05, tuck: .05, gap: .05,
    hw: [[-2.45, 1.0], [-1.2, 1.06], [.2, 1.02], [1.5, 1.05], [2.1, .94], [2.4, .7]], belt: [[-2.45, .62], [-1.3, .76], [0, .56], [1.45, .7], [2.4, .26]], top: [[-2.45, .7], [-1.4, .82], [-.6, .78], [.5, .66], [1.45, .76], [2.4, .32]], sill: [[-2.45, .3], [-1.9, .18], [2.4, .15]], n: 6, lip: .016,
    cab: { y0: .64, n: 3.4, tum: .32, pw: .08, roof: [[-1.8, .74], [-1.0, .98], [-.3, 1.16], [.05, 1.17], [.4, 1.06], [1.05, .68]], hw: [[-1.8, .3], [-.8, .56], [.1, .66], [1.05, .6]], win: { side: [[-.42, .52]], front: [.98, .16, .9], y0: .8 } },
    doors: [[[.55, .8], [.5, .3], [-.5, .3], [-.55, .82]]], seams: [[[1.0, 0], [1.0, .62], [2.2, .3]], [[-.8, 0], [-.8, .7], [-2.4, .62]]], num: [-.05, .42, .2], numTop: [1.55, 0, .3], plates: [], trim: 0,
    parts(k) { k.boxes('head', .34, .16, .05, [.66, .52, 2.02], .04, [-.55, .2, 0]).boxes('dark', .42, .22, .03, [.66, .5, 2.0], .05, [-.55, .2, 0]); for (const s of [1, -1]) { k.box('body', .05, .5, .5, [.92 * s, 1.0, -2.36], .02); k.box('dark', .05, .3, .3, [.4 * s, .86, -2.3], .01); } k.box('acc', 1.9, .05, .44, [0, 1.12, -2.36], .02, [-.12, 0, 0]); k.box('dark', 1.9, .24, .06, [0, .44, -2.45], .02); k.boxes('tail', .3, .08, .04, [.7, .6, -2.47], .02); for (let i = -3; i <= 3; i++) k.box('dark', .02, .2, .5, [i * .24, .24, -2.4], .006);
      k.box('dark', .36, .12, .3, [0, 1.12, -.55], .05); k.box('dark', 1.7, .03, .2, [0, .16, 2.4], .01); for (const s of [1, -1]) { k.box('dark', .02, .1, .5, [1.03 * s, .34, -.5], .01); for (let i = 0; i < 5; i++) k.box('dark', .3, .02, .05, [.72 * s, .8, 1.64 - i * .09], .006); } mirrors(k, .66, .84, .74, 'body'); k.bar('dark', [0, .72, .94], [-.2, 1.02, .5], .012); k.bar('dark', [.2, 1.12, -.7], [.2, 1.42, -.85], .008); } },

  boost: { name: 'Boost Knob', kind: '1980s turbo grand prix', blurb: 'Turn it to eleven and hold on. It will not go back down.',
    style: { c1: '#111214', c2: '#e9b64a', finish: 'gloss', livery: 'pin', wheel: 'dish', rim: '#d9b25a', tire: 'letters', num: '9' },
    z0: -1.75, z1: 2.35, H: 1.35, W: 2.4, wz: [1.35, -1.32], wr: [.36, .43], ww: [.36, .54], wx: [.88, .84], sideY: .48, noArch: true, round: .12, roundR: .2, tuck: .1,
    hw: [[-1.75, .26], [-1.0, .4], [-.2, .42], [.8, .34], [2.35, .12]], belt: [[-1.75, .6], [0, .56], [2.35, .3]], top: [[-1.75, .72], [-1.0, .92], [-.72, 1.0], [-.55, .74], [.1, .7], [.4, .74], [1.2, .6], [2.35, .36]], sill: [[-1.75, .2], [1.2, .18], [2.35, .24]], n: 4, noPan: true,
    seams: [[[.6, 0], [.6, .5]]], num: [.9, .44, .14], numTop: [1.35, 0, .15], plates: [], doors: [],
    parts(k) { k.box('dark', .5, .05, .6, [0, .71, -.16], .05); k.driver(0, .44, -.22); k.wheelAt(0, .76, .08, -.4); k.boxes('body', .5, .36, 1.5, [.64, .36, -.32], .1).boxes('dark', .42, .26, .04, [.64, .38, .44], .03); for (const s of [1, -1]) for (let i = 0; i < 5; i++) k.box('dark', .3, .02, .07, [.64 * s, .545, -.2 - i * .13], .006, [.3, 0, 0]);
      k.box('dark', 1.5, .04, 2.6, [0, .15, -.2], .015); k.box('acc', 1.9, .04, .34, [0, .22, 2.2], .015, [-.08, 0, 0]).box('acc', 1.9, .035, .16, [0, .3, 2.02], .012, [-.3, 0, 0]); k.boxes('body', .035, .24, .52, [.95, .26, 2.14], .012); for (const s of [1, -1]) k.box('body', .035, .56, .62, [.72 * s, 1.0, -1.98], .015); k.box('acc', 1.42, .05, .34, [0, 1.12, -1.96], .02, [-.16, 0, 0]).box('acc', 1.42, .04, .2, [0, 1.24, -2.18], .015, [-.5, 0, 0]); k.box('metal', .12, .5, .14, [0, .8, -1.9], .03); k.box('metal', .4, .26, .7, [0, .42, -1.55], .06); k.ball('tail', .06, [0, .56, -2.05]);
      for (const s of [1, -1]) for (const [z, y] of [[1.35, .36], [-1.32, .43]]) { k.bar('dark', [.2 * s, y + .12, z - .2], [.76 * s, y + .1, z], .018).bar('dark', [.2 * s, y + .12, z + .2], [.76 * s, y + .1, z], .018).bar('dark', [.2 * s, y - .12, z - .2], [.76 * s, y - .1, z], .018).bar('dark', [.2 * s, y - .12, z + .2], [.76 * s, y - .1, z], .018); } k.tube('chrome', [[.36, .5, -1.0], [.44, .62, -1.3], [.3, .66, -1.7], [.26, .64, -1.95]], .055); mirrors(k, .42, .76, .34, 'body'); } },

  halo: { name: 'Halo Effect', kind: 'Modern grand prix', blurb: 'More wings than an airport. Costs less than a tire warmer.',
    style: { c1: '#c8102e', c2: '#f6f1e4', finish: 'matte', livery: 'none', wheel: 'moon', rim: '#17181c', tire: 'red', num: '9' },
    z0: -2.0, z1: 2.55, H: 1.4, W: 2.4, wz: [1.55, -1.5], wr: [.4, .42], ww: [.32, .44], wx: [.9, .86], sideY: .48, noArch: true, round: .1, roundR: .2, tuck: .2,
    hw: [[-2.0, .12], [-1.1, .3], [-.2, .36], [.8, .28], [2.55, .1]], belt: [[-2.0, .56], [0, .56], [2.55, .3]], top: [[-2.0, .66], [-1.2, .92], [-.62, 1.14], [-.5, .76], [.1, .72], [.5, .72], [1.4, .58], [2.55, .34]], sill: [[-2.0, .2], [1.4, .24], [2.55, .22]], n: 3.4, noPan: true,
    seams: [], num: [1.1, .44, .12], numTop: [1.5, 0, .13], plates: [], doors: [],
    parts(k) { k.box('dark', .46, .05, .62, [0, .72, -.12], .05); k.driver(0, .42, -.2); k.wheelAt(0, .74, .12, -.4); k.tube('dark', [[0, .72, .56], [0, .98, .3], [.0, 1.02, .2]], .032).tube('dark', [[-.3, .86, -.5], [-.27, 1.0, -.16], [-.12, 1.03, .16], [.12, 1.03, .16], [.27, 1.0, -.16], [.3, .86, -.5]], .034);
      for (const s of [1, -1]) { k.shape('body', [[.5, 0], [.55, .3], [-.3, .34], [-1.15, .12], [-1.2, 0]], .3, [.36 * s + (s < 0 ? -.3 : 0), .22, -.1], [0, -Math.PI / 2, 0].map((a, i) => i === 1 ? -Math.PI / 2 : a), .05); k.box('body', .44, .32, 1.15, [.56 * s, .38, -.2], .12).box('dark', .38, .18, .04, [.56 * s, .42, .39], .03); k.box('dark', .03, .5, .66, [.72 * s, .98, -2.12], .012); k.box('dark', .02, .24, .5, [.98 * s, .26, 2.44], .01); }
      k.box('dark', 1.7, .035, 3.2, [0, .14, -.2], .015); for (const [y, z, a, w] of [[.18, 2.5, -.05, 2.0], [.24, 2.36, -.18, 1.96], [.31, 2.24, -.34, 1.92]]) k.box(y < .2 ? 'acc' : 'body', w, .03, .17, [0, y, z], .012, [a, 0, 0]); k.box('acc', 1.42, .045, .3, [0, 1.06, -2.08], .02, [-.12, 0, 0]).box('body', 1.42, .035, .2, [0, 1.2, -2.26], .015, [-.55, 0, 0]); k.box('dark', .06, .5, .14, [0, .78, -2.0], .02); k.box('tail', .08, .14, .04, [0, .42, -2.22], .02); k.box('dark', .05, .1, .16, [0, 1.2, -.62], .02); k.shape('acc', [[0, 0], [1.3, 0], [.1, .34]], .02, [.01, .82, -1.9], [0, -Math.PI / 2, 0], .004);
      for (const s of [1, -1]) for (const [z, y] of [[1.55, .4], [-1.5, .42]]) { k.bar('dark', [.18 * s, y + .12, z - .24], [.78 * s, y + .12, z], .016).bar('dark', [.18 * s, y + .12, z + .2], [.78 * s, y + .12, z], .016).bar('dark', [.18 * s, y - .12, z - .24], [.78 * s, y - .1, z], .016).bar('dark', [.18 * s, y - .1, z + .2], [.78 * s, y - .1, z], .016); } mirrors(k, .44, .76, .42, 'body'); } },

  shifter: { name: 'Number Nine', kind: 'Shifter kart', blurb: 'Six gears, no seat belts, twenty years of blisters.',
    style: { c1: '#ee4f8d', c2: '#f7f4ee', finish: 'gloss', livery: 'none', wheel: 'five', rim: '#e9b64a', tire: 'plain', num: '9' },
    z0: -.3, z1: 1.55, H: 1.2, W: 2.2, wz: [1.2, -1.15], wr: [.27, .3], ww: [.32, .46], wx: [.84, .84], sideY: .4, noArch: true, round: .3, roundR: .06, tuck: .1, noPan: true,
    hw: [[-.3, .2], [.6, .24], [1.55, .2]], belt: [[-.3, .3], [1.55, .3]], top: [[-.3, .34], [.6, .34], [.95, .6], [1.25, .62], [1.55, .36]], sill: .18, n: 4, seams: [], num: [9, 0, .1], plates: [], doors: [],
    parts(k, s, st) { for (const q of [1, -1]) { k.tube('acc', [[.3 * q, .2, 1.5], [.34 * q, .2, .6], [.42 * q, .2, -.4], [.4 * q, .2, -1.4]], .035); k.box('body', .34, .3, 1.24, [.8 * q, .32, .02], .1).box('acc', .02, .22, .5, [.975 * q, .33, .1], .01); k.bar('chrome', [.34 * q, .24, 1.2], [.7 * q, .27, 1.2], .025); } k.bar('chrome', [-.8, .3, -1.15], [.8, .3, -1.15], .035); k.box('body', 1.5, .22, .3, [0, .26, 1.78], .1).box('acc', .7, .12, .04, [0, .28, 1.935], .02); k.box('dark', .62, .03, 1.7, [0, .17, .45], .01); k.box('dark', 1.7, .14, .14, [0, .3, -1.66], .06);
      k.box('white', .34, .34, .03, [0, .74, .98], .02, [-.5, 0, 0]); k.box('dark', .54, .12, .56, [-.06, .3, -.36], .06).box('dark', .54, .6, .12, [-.06, .56, -.66], .06, [-.24, 0, 0]); k.driver(-.06, .5, -.4); k.wheelAt(-.06, .84, .06, -.7); for (const q of [1, -1]) { k.box('suit', .14, .14, .56, [-.06 + .16 * q, .44, .2], .06, [.1, .1 * q, 0]).box('dark', .12, .2, .2, [-.06 + .2 * q, .36, .6], .05); }
      k.box('metal', .4, .44, .5, [.52, .46, -.62], .05); for (let i = 0; i < 5; i++) k.box('metal', .42, .03, .34, [.52, .72 + i * .05, -.58], .01); k.cyl('dark', .1, .1, .22, [.52, .5, -.98], [Math.PI / 2, 0, 0]); k.tube('chrome', [[.52, .6, -.34], [.62, .5, -.1], [.78, .5, -.5], [.66, .5, -1.2], [.5, .48, -1.62]], .09).tube('chrome', [[.5, .48, -1.62], [.2, .46, -1.72], [-.2, .46, -1.72]], .05); k.box('metal', .3, .42, .1, [-.6, .5, -.5], .03, [-.3, 0, 0]); } },

  goldie: { name: 'Goldie', kind: 'Robot taxi', blurb: 'Nobody is driving. Nobody is sorry. Very shiny.',
    style: { c1: '#f2bf4b', c2: '#17181c', finish: 'chrome', livery: 'none', wheel: 'turbine', rim: '#e9b64a', tire: 'plain', num: '' },
    z0: -2.3, z1: 2.4, H: 1.5, W: 2.3, wz: [1.5, -1.42], wr: [.38, .39], ww: [.27, .3], wx: [.84, .84], sideY: .6, round: .26, roundR: .18, tuck: .14, gap: .04,
    hw: [[-2.3, .8], [-1.4, 1.0], [0, .95], [1.5, .99], [2.4, .7]], belt: [[-2.3, .82], [-1.3, .84], [0, .7], [1.5, .76], [2.4, .5]], top: [[-2.3, 1.0], [-1.4, 1.02], [0, .94], [1.5, .88], [2.4, .58]], sill: [[-2.3, .34], [2.4, .22]], n: 3.4, lip: .016,
    cab: { y0: .86, n: 3.2, tum: .3, pw: .07, roof: [[-2.15, .98], [-1.3, 1.26], [-.5, 1.44], [.1, 1.44], [.8, 1.22], [1.6, .88]], hw: [[-2.15, .56], [-.4, .82], [.6, .82], [1.6, .7]], win: { side: [[-1.2, .95]], front: [1.5, .3, .9], rear: [-1.95, -1.1, .8], y0: .96 } },
    doors: [[[.6, .95], [.6, .3], [-.8, .3], [-.86, .96]]], seams: [], num: [9, 0, .1], plates: [[0, .52, -2.34, -1]], trim: 0,
    parts(k) { k.box('head', 1.3, .035, .04, [0, .64, 2.3], .015); k.box('tail', 1.4, .04, .04, [0, .86, -2.26], .015); k.box('dark', 1.2, .1, .06, [0, .36, 2.38], .03).box('dark', 1.4, .14, .05, [0, .4, -2.3], .03); k.lathe('dark', [[0, .12], [.14, .11], [.17, .04], [.17, 0]], [0, 1.44, -.2], 0, 24); k.boxes('dark', .03, .05, .2, [.96, .74, 1.1], .01); k.box('amber', .5, .1, .12, [0, 1.47, -.6], .03); } },
};
export const CAR_IDS = Object.keys(CARS);

// slot-track numbers, 1 to 5: top speed, punch, grip, forgiveness
export const SLOT = { mulholland: [4, 3, 4, 4], banger: [5, 5, 3, 1], longnight: [5, 3, 4, 2], boost: [5, 5, 4, 1], halo: [4, 4, 5, 2], shifter: [3, 5, 5, 2], goldie: [4, 4, 3, 5], brickyard: [4, 4, 2, 3], tinker: [2, 3, 4, 5], hayride: [2, 3, 3, 5], nickel: [4, 5, 2, 2], nightshift: [3, 2, 3, 4], switchback: [3, 4, 4, 4], slinger: [3, 5, 3, 4], starlighter: [4, 2, 2, 5], wedge: [5, 3, 3, 2], longtom: [4, 3, 3, 4], scoop: [2, 2, 3, 5], haymaker: [2, 4, 4, 3], saltflat: [5, 4, 1, 2], drafter: [5, 3, 3, 3], boomer: [2, 3, 3, 4], duck: [3, 3, 3, 5] };
export const ORDER = ['mulholland', 'brickyard', 'switchback', 'longtom', 'tinker', 'drafter', 'shifter', 'wedge', 'hayride', 'banger', 'slinger', 'nightshift', 'longnight', 'nickel', 'starlighter', 'boost', 'boomer', 'saltflat', 'halo', 'haymaker', 'scoop', 'goldie', 'duck'];
