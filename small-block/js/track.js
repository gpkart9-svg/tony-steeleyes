// Track: a chain of plastic pieces turned into evenly spaced samples, plus the on-track physics.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const G = 40;                       // table-top gravity, slowed so falls look big
const DS = .4, D2R = Math.PI / 180;
const ease = f => { const e = Math.min(f, 1 - f) * 4; return e >= 1 ? 1 : e * e * (3 - 2 * e); };

// Pieces: S straight, P pitch bend, T turn, D drop, H hill, L loop, B booster, G gap, C corkscrew
export function buildTrack(pieces, start = {}, opt = {}) {
  const S = []; let p = new THREE.Vector3(start.x || 0, start.y || 0, start.z || 0), h = (start.h || 0) * D2R, pt = (start.p || 0) * D2R, seg = 0, s = 0, loops = 0;
  const marks = [];
  const put = (o = {}) => {
    const b = o.b || 0, t = new THREE.Vector3(Math.sin(h) * Math.cos(pt), Math.sin(pt), Math.cos(h) * Math.cos(pt)), l0 = new THREE.Vector3(Math.cos(h), 0, -Math.sin(h)), u0 = t.clone().cross(l0);
    const l = l0.clone().multiplyScalar(Math.cos(b)).addScaledVector(u0, -Math.sin(b)), u = u0.clone().multiplyScalar(Math.cos(b)).addScaledVector(l0, Math.sin(b));
    S.push({ p: p.clone(), t, l, u, s, seg, boost: o.boost || 0, loop: o.loop || 0, bank: b, piece: o.i });
  };
  const go = (len, fn, o = {}) => { const n = Math.max(1, Math.round(len / DS)), ds = len / n;
    for (let i = 0; i < n; i++) { const f = (i + .5) / n; fn(f, ds / 2); const st = Math.cos(pt); p.x += Math.sin(h) * st * ds; p.y += Math.sin(pt) * ds; p.z += Math.cos(h) * st * ds; if (o.shift) { const k = o.shift * ds / len; p.x += Math.cos(h) * k; p.z -= Math.sin(h) * k; } s += ds; fn(f, ds / 2); put({ ...o, b: o.bank ? o.bank(f + .5 / n) : 0 }); } };
  const bend = (a, r, o) => { const A = a * D2R; go(Math.abs(A) * r, (f, d) => { pt += A * d / (Math.abs(A) * r); }, o); };
  const straight = (l, o) => l > .05 && go(l, () => { }, o);
  put({ i: 0 });
  pieces.forEach((q, i) => {
    const o = { i }; marks.push({ s, k: q.k });
    if (q.k === 'S') straight(q.l, o);
    if (q.k === 'B') straight(q.l || 5, { ...o, boost: q.v || 60 });
    if (q.k === 'P') bend(q.a, q.r || 14, o);
    if (q.k === 'D') { const a = q.a || 40, r = q.r || 10, c = 2 * r * (1 - Math.cos(a * D2R)); bend(-a, r, o); straight((q.h - c) / Math.sin(a * D2R), o); bend(a, r, o); }
    if (q.k === 'H') { const a = q.a || 28, r = q.r || 11, c = 2 * r * (1 - Math.cos(a * D2R)), m = Math.max(0, (q.h - c) / Math.sin(a * D2R)), pad = q.fit ? Math.max(0, (q.fit - 4 * r * Math.sin(a * D2R) - 2 * m * Math.cos(a * D2R)) / 2) : 0; straight(pad, o); bend(a, r, o); straight(m, o); bend(-2 * a, r, o); straight(m, o); bend(a, r, o); straight(pad, o); }
    if (q.k === 'T') { const A = q.a * D2R, len = Math.abs(A) * q.r, bk = (q.b ?? 18) * D2R * Math.sign(q.a), pm = q.d ? Math.asin(q.d / (len * .75)) : 0, p0 = pt;
      go(len, (f, d) => { h += A * d / len; pt = p0 + pm * ease(f); }, { ...o, bank: f => bk * ease(f), turn: 1 }); pt = p0; }
    if (q.k === 'L') { loops++; const r = q.r || 6, n = Math.round(2 * Math.PI * r / DS), sh = q.w ?? 4.2; let a = 0; for (let k = 0; k < n; k++) { const da = 2 * Math.PI / n; a += da / 2; pt += da / 2; const ds = r * (1 + .32 * Math.cos(a)) * da, c = Math.cos(pt); p.x += Math.sin(h) * c * ds + Math.cos(h) * sh / n; p.y += Math.sin(pt) * ds; p.z += Math.cos(h) * c * ds - Math.sin(h) * sh / n; s += ds; a += da / 2; pt += da / 2; put({ ...o, loop: loops }); } pt -= 2 * Math.PI; }
    if (q.k === 'G') { seg++; p.x += Math.sin(h) * q.l; p.z += Math.cos(h) * q.l; p.y += q.h || 0; pt = (q.p ?? -16) * D2R; put(o); }
    if (q.k === 'F') pt = (q.a || 0) * D2R;
  });
  const N = S.length;
  if (opt.closed) { const e = S[N - 1].p.clone().sub(S[0].p); S.forEach((q, i) => q.p.addScaledVector(e, -i / (N - 1))); }
  for (let i = 0; i < N; i++) { const c = opt.closed, a = S[c ? (i - 1 + N - 1) % (N - 1) : Math.max(0, i - 1)], b = S[c ? (i + 1) % (N - 1) : Math.min(N - 1, i + 1)], q = S[i]; const same = a.seg === q.seg ? a : q, sb = b.seg === q.seg ? b : q; let d = sb.s - same.s; if (d < 0) d += s; const k = d > .01 ? sb.t.clone().sub(same.t).multiplyScalar(1 / d) : new THREE.Vector3(); q.kv = k.dot(q.u); q.kl = k.dot(q.l); }
  // smooth curvature so the ride has no spikes
  for (let pass = 0; pass < 2; pass++) { const kv = S.map(q => q.kv), kl = S.map(q => q.kl); for (let i = 1; i < N - 1; i++) if (S[i - 1].seg === S[i].seg && S[i + 1].seg === S[i].seg) { S[i].kv = (kv[i - 1] + kv[i] * 2 + kv[i + 1]) / 4; S[i].kl = (kl[i - 1] + kl[i] * 2 + kl[i + 1]) / 4; } }
  const segs = []; S.forEach((q, i) => { (segs[q.seg] ||= [i, i])[1] = i; });
  return { S, len: s, closed: !!opt.closed, w: opt.w || 3.1, segs, loops, marks, end: { p, h, pt }, find(x) { let a = 0, b = N - 1; while (a < b) { const m = (a + b + 1) >> 1; S[m].s <= x ? a = m : b = m - 1; } return a; } };
}
const _q = { p: new THREE.Vector3(), t: new THREE.Vector3(), l: new THREE.Vector3(), u: new THREE.Vector3() };
export function at(tr, s, out = _q) {
  if (tr.closed) s = ((s % tr.len) + tr.len) % tr.len;
  const i = Math.min(tr.find(s), tr.S.length - 2), a = tr.S[i], b = tr.S[i + 1], f = b.seg !== a.seg || b.s <= a.s ? 0 : Math.min(1, Math.max(0, (s - a.s) / (b.s - a.s)));
  for (const k of ['p', 't', 'l', 'u']) out[k].lerpVectors(a[k], b[k], f);
  out.t.normalize(); out.u.addScaledVector(out.t, -out.u.dot(out.t)).normalize(); out.l.crossVectors(out.u, out.t); out.kv = a.kv + (b.kv - a.kv) * f; out.kl = a.kl + (b.kl - a.kl) * f; out.boost = a.boost; out.loop = a.loop; out.seg = a.seg; out.bank = a.bank; return out;
}
// Bench settings: b ballast 0 to 4, w weight bias -2 (tail) to 2 (nose), ax axles 0 dry 1 oil 2 graphite, tr tires 0 hard 1 standard 2 soft
export const STOCK = { b: 0, w: 0, ax: 0, tr: 1 };
export const tune = (st, tn) => { const t = stats(st), q = { ...STOCK, ...tn }, mf = 1 + .16 * q.b, rl = [1, .74, .56 * (1 + .055 * q.b * q.b)][q.ax] * [.75, 1, 1.35][q.tr]; t.mass *= mf; t.drag *= (1.18 - .07 * st[1]) * (q.w < 0 ? 1 - .1 * q.w : 1 - .045 * q.w) / mf; t.roll *= rl * (1 + .045 * q.b * q.b); t.acc *= 1 - .045 * q.b; t.vtop *= 1 + (1 - rl) * .05 - .008 * q.b; t.lim *= [1.03, 1, .94][q.ax] * [.9, 1, 1.12][q.tr] * (1 - .03 * q.b) * (1 - .03 * Math.abs(q.w)); t.air *= 1 - .07 * q.b; t.lift = -q.w * 1.3; t.pitch = -q.w * .11; t.v0 = 5 - q.w * .5; return t; };
const stats = st => { const f = i => (st[i] - 1) / 4, m = (a, b, t) => a + (b - a) * t; return { vtop: m(47, 62, f(0)), acc: m(27, 37, f(0)), drag: m(.0022, .0007, f(0)), roll: m(.03, .012, f(0)), mass: m(2.2, 8, f(1)), lim: m(78, 128, f(2)), air: m(.5, 1.6, f(3)) }; };

// One step along the rail. Returns null, or why the car left it.
export function railStep(c, tr, dt, throttle = 0) {
  const q = at(tr, c.s), v = c.v, T = c.T, sg = Math.sign(v) || 1;
  const N = v * v * q.kv + G * q.u.y, F = v * v * q.kl + G * q.l.y, lim = T.lim * (1 + Math.abs(Math.sin(q.bank)) * .9);
  c.load = Math.abs(F) / lim; c.N = N;
  let a = -G * q.t.y;
  if (c.motor) a += throttle * T.acc - (throttle ? 0 : 7) * sg * Math.min(1, Math.abs(v)) - T.acc / (T.vtop * T.vtop) * v * Math.abs(v); else a -= sg * Math.min(Math.abs(v) * 4, T.roll * Math.abs(N)) + T.drag * v * Math.abs(v);
  if (q.boost && v < q.boost && v >= -1) { a += 190; c.boosting = .15; } if (c.nitro > 0) { a += 85; }
  c.v = v + a * dt; c.s += c.v * dt; c.loopN = q.loop;
  if (N < 0 && q.u.y < .3) return 'loop';
  if (c.load > 1) { c.over = (c.over || 0) + dt; if (c.over > .05) return 'curve'; } else c.over = 0;
  if (tr.closed) return null;
  const sg0 = tr.S[tr.segs[q.seg][1]].s; if (c.s >= sg0 - 1e-3 && tr.segs[q.seg + 1]) { c.s = sg0; return 'gap'; }
  if (c.s >= tr.len) { c.s = tr.len; return 'end'; } if (c.s < 0) { c.s = 0; if (c.v < 0) c.v = 0; }
  return null;
}
// Driver that knows the limits, used by rivals and to set star times.
export function plan(tr, T, skill = 1) {
  const n = tr.S.length, vm = tr.S.map(q => { const lim = T.lim * (1 + Math.abs(Math.sin(q.bank)) * .9), k = Math.abs(q.kl); let v = k > .004 ? Math.sqrt(Math.max(4, (lim * .9 * skill * skill - G * Math.abs(q.l.y) * -1) / k)) : 200; return Math.min(v, T.vtop); });
  for (let pass = 0; pass < (tr.closed ? 2 : 1); pass++) for (let i = n - 2; i >= 0; i--) { const j = i + 1, d = Math.max(.01, tr.S[j].s - tr.S[i].s), dec = 7 + T.acc / (T.vtop * T.vtop) * vm[i] * vm[i] * .8 + G * tr.S[i].t.y; vm[i] = Math.min(vm[i], Math.sqrt(vm[j] * vm[j] + 2 * Math.max(2, dec) * d)); if (i === 0 && tr.closed) vm[n - 1] = Math.min(vm[n - 1], vm[0]); }
  return s => { const L = tr.len; if (tr.closed) s = ((s % L) + L) % L; return vm[Math.min(n - 1, tr.find(s) + 1)]; };
}

/* ---------- plastic ---------- */
function ribbon(tr, prof, a, b, step = 1) {
  const P = [], I = [], m = prof.length, idx = []; for (let i = a; i < b; i += step) idx.push(i); idx.push(b);
  const v = new THREE.Vector3(); for (const i of idx) { const q = tr.S[i]; for (const [x, y] of prof) { v.copy(q.p).addScaledVector(q.l, x).addScaledVector(q.u, y); P.push(v.x, v.y, v.z); } }
  for (let i = 0; i < idx.length - 1; i++) for (let j = 0; j < m - 1; j++) { const k = i * m + j; I.push(k, k + 1, k + m, k + 1, k + m + 1, k + m); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return g;
}
let chev;
function chevTex() { if (chev) return chev; const c = document.createElement('canvas'); c.width = 64; c.height = 64; const g = c.getContext('2d'); g.fillStyle = '#15213a'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#fff'; g.lineWidth = 13; g.beginPath(); g.moveTo(4, 48); g.lineTo(32, 18); g.lineTo(60, 48); g.stroke(); chev = new THREE.CanvasTexture(c); chev.wrapS = chev.wrapT = THREE.RepeatWrapping; chev.colorSpace = THREE.SRGBColorSpace; return chev; }
export function trackMesh(tr, color = '#ffc91a', floorAt = () => 0, lanes = 1) {
  const g = new THREE.Group(), W = tr.w / 2, bed = new THREE.MeshPhysicalMaterial({ color, roughness: .34, clearcoat: .4, clearcoatRoughness: .3, side: THREE.DoubleSide }), rail = new THREE.MeshStandardMaterial({ color: '#fffdf6', roughness: .4, side: THREE.DoubleSide }), dark = new THREE.MeshStandardMaterial({ color: '#2b3a5c', roughness: .5 });
  const dis = [bed, rail, dark]; g.userData.pads = [];
  const add = (geo, m) => { geo.computeVertexNormals(); const me = new THREE.Mesh(geo, m); me.castShadow = me.receiveShadow = true; g.add(me); dis.push(geo); return me; };
  const lip = .42, th = .2, prof = [[-W - .22, lip], [-W - .22, -th], [W + .22, -th], [W + .22, lip], [W + .04, lip], [W, 0], [-W, 0], [-W - .04, lip], [-W - .22, lip]].reverse();
  const legs = [], joints = [];
  for (const [a, b] of tr.segs) {
    add(mergeGeometries(prof.slice(1).map((q, j) => ribbon(tr, [prof[j], q], a, b))), bed);
    for (const s of [1, -1]) add(ribbon(tr, s > 0 ? [[W + .24, lip + .02], [W + .02, lip + .02], [W + .02, lip - .1]] : [[-W - .02, lip - .1], [-W - .02, lip + .02], [-W - .24, lip + .02]], a, b), rail);
    for (let k = 1; k < lanes; k++) { const x = -W + k * tr.w / lanes; add(ribbon(tr, [[x + .06, .03], [x - .06, .03]], a, b), rail); }
    let last = -9; for (let i = a; i <= b; i++) { const q = tr.S[i]; if (q.s - last < 9 && i !== b && i !== a) continue; joints.push(q); if (q.u.y > .55 && q.s - last > 5 || i === a || i === b) { const f = floorAt(q.p.x, q.p.z, q.p.y); if (q.p.y - f > .9 && q.u.y > .3) legs.push([q, f]); } last = q.s; }
    for (let i = a; i < b; i++) if (tr.S[i + 1].boost) { let j = i + 1; while (j < b && tr.S[j + 1].boost) j++; const rb = ribbon(tr, [[W - .15, .05], [-W + .15, .05]], i, j), uv = [], n = j - i; for (let k = 0; k <= n; k++) uv.push(0, k / n * Math.max(1, Math.round((tr.S[j].s - tr.S[i].s) / 2.2)), 1, k / n * Math.max(1, Math.round((tr.S[j].s - tr.S[i].s) / 2.2))); rb.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); const t = chevTex().clone(), m = new THREE.MeshStandardMaterial({ map: t, emissiveMap: t, emissive: '#ff3b30', emissiveIntensity: 1.1, roughness: .4 }); add(rb, m); g.userData.pads.push(t); dis.push(t, m); i = j; }
  }
  const M = new THREE.Matrix4(), put = (geo, m, list) => { if (!list.length) return; const im = new THREE.InstancedMesh(geo, m, list.length); list.forEach((x, i) => im.setMatrixAt(i, x)); im.castShadow = im.receiveShadow = true; g.add(im); dis.push(geo, im); };
  put(new THREE.BoxGeometry(tr.w + .62, .16, 1.0), dark, joints.map(q => new THREE.Matrix4().makeBasis(q.l, q.u, q.t).setPosition(q.p.clone().addScaledVector(q.u, -th - .06))));
  const post = [], foot = []; for (const [q, f] of legs) for (const s of [1, -1]) { const x = q.p.x + q.l.x * s * (W + .05), z = q.p.z + q.l.z * s * (W + .05), y = q.p.y + q.l.y * s * W - .3, H = y - f; if (H < .3) continue; post.push(new THREE.Matrix4().compose(new THREE.Vector3(x, f + H / 2, z), new THREE.Quaternion(), new THREE.Vector3(1, H, 1))); foot.push(new THREE.Matrix4().makeTranslation(x, f + .1, z)); }
  put(new THREE.CylinderGeometry(.2, .24, 1, 10), rail, post); put(new THREE.CylinderGeometry(.55, .7, .2, 16), dark, foot);
  g.userData.dispose = () => dis.forEach(d => d.dispose()); return g;
}
export function trackTri(tr) { // collision surface: bed and both lips
  const W = tr.w / 2, out = []; for (const [a, b] of tr.segs) { const g = ribbon(tr, [[W + .2, -.2], [W + .2, .42], [W, .42], [W, 0], [-W, 0], [-W, .42], [-W - .2, .42], [-W - .2, -.2], [W + .2, -.2]], a, b, 2); out.push([new Float32Array(g.attributes.position.array), new Uint32Array(g.index.array)]); g.dispose(); } return out;
}
