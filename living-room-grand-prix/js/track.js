// Track geometry. Everything the physics and the scenery need comes from one list of evenly spaced samples.
import { DATA } from './trackdata.js';
export const GAP = 1.5, HALF = 3;             // lane offset from the middle, half the track width
const hyp = Math.hypot, clamp = (x, a, b) => x < a ? a : x > b ? b : x, sm = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const rad = d => d * Math.PI / 180;

/* ---------- toy track pieces ----------
   One letter each, so a whole layout is a word you can text to a friend. */
export const PIECES = {
  S: { n: 'Straight', len: 12 }, H: { n: 'Half straight', len: 6 }, Q: { n: 'Quarter straight', len: 3 },
  L: { n: 'Curve left', r: 14, a: 45 }, R: { n: 'Curve right', r: 14, a: -45 },
  l: { n: 'Tight left', r: 8.5, a: 45 }, r: { n: 'Tight right', r: 8.5, a: -45 },
  B: { n: 'Banked left', r: 14, a: 45, bank: 32 }, b: { n: 'Banked right', r: 14, a: -45, bank: 32 },
  X: { n: 'Crossover', len: 12, x: 1 }, N: { n: 'Squeeze', len: 12, q: 1 }, O: { n: 'Loop', len: 18, loop: 1 },
  u: { n: 'Ramp up', len: 12, dz: 3.6 }, d: { n: 'Ramp down', len: 12, dz: -3.6 },
};
const LOOP_R = 6.4, LOOP_W = 6.8;
export function layPieces(code, { finish = false } = {}) {
  let x = 0, y = 0, h = 0, z = 0; const raw = [], joints = [], spans = [], X = [], N = [], loops = []; let len = 0;
  const push = (px, py, pz, up, bank = 0) => { const p = raw[raw.length - 1]; if (p) len += hyp(px - p.x, py - p.y, pz - p.z); raw.push({ x: px, y: py, z: pz, up, bank, s: len }); };
  push(0, 0, 0);
  const straight = (L, dz = 0) => { const n = Math.max(1, Math.round(L / .5)), x0 = x, y0 = y, z0 = z; for (let i = 1; i <= n; i++) { const t = i / n; push(x0 + Math.cos(h) * L * t, y0 + Math.sin(h) * L * t, Math.max(0, z0 + dz * sm(t))); } x = x0 + Math.cos(h) * L; y = y0 + Math.sin(h) * L; z = Math.max(0, z0 + dz); };
  const arc = (r, a, bank = 0) => { const s = Math.sign(a), A = rad(Math.abs(a)), n = Math.max(2, Math.round(A * r / .5)), cx = x - Math.sin(h) * r * s, cy = y + Math.cos(h) * r * s, h0 = h; for (let i = 1; i <= n; i++) { const q = h0 + s * A * i / n; push(cx + Math.sin(q) * r * s, cy - Math.cos(q) * r * s, z, 0, bank); } h = h0 + s * A; x = cx + Math.sin(h) * r * s; y = cy - Math.cos(h) * r * s; };
  const loop = () => { const x0 = x, y0 = y, z0 = z, c = Math.cos(h), s = Math.sin(h), at = (f, l, v, up) => push(x0 + c * f - s * l, y0 + s * f + c * l, z0 + v, up); const w = LOOP_W / 2, a = 9;
    for (let i = 1; i <= 18; i++) { const t = i / 18; at(a * t, -w * sm(t), 0); } const s0 = len;
    for (let i = 1; i <= 90; i++) { const q = i / 90 * Math.PI * 2; at(a + Math.sin(q) * LOOP_R, -w + 2 * w * (i / 90), (1 - Math.cos(q)) * LOOP_R, [-Math.sin(q) * c, -Math.sin(q) * s, Math.cos(q)]); } loops.push([s0, len]);
    for (let i = 1; i <= 18; i++) { const t = i / 18; at(a + a * t, w * (1 - sm(t)), 0); } x = x0 + c * 18; y = y0 + s * 18; };
  for (const ch of code) { const p = PIECES[ch]; if (!p) continue; const s0 = len; joints.push(len);
    if (p.loop) loop(); else if (p.r) arc(p.r, p.a, p.bank); else straight(p.len, p.dz); if (p.x) X.push([s0 + 1, len - 1]); if (p.q) N.push([s0, len]); spans.push([s0, len]); }
  const end = { x, y, h, z }; let fin = null;
  const dh = Math.atan2(Math.sin(h), Math.cos(h)), snug = code.length > 3 && hyp(x, y) < 4.5 && Math.abs(dh) < .12 && Math.abs(z) < 1;
  if (!snug && finish && code.length) {
    fin = closer({ x, y, h }, raw); joints.push(len);
    if (fin) { const z0 = z, i0 = raw.length, l0 = len; for (const [k, r] of fin.seg) { joints.push(len); k === 'S' ? straight(r) : arc(fin.r, (k === 'L' ? 1 : -1) * r); } const L = len - l0; for (let i = i0; i < raw.length; i++) raw[i].z = z0 * (1 - sm((raw[i].s - l0) / L)); z = 0; }
  }
  const closed = snug || !!fin;
  if (closed) { const e = { x, y, z, a: Math.atan2(Math.sin(h), Math.cos(h)) }, L = len; // spread the last little gap around the lap, like flexing the joints
    for (const p of raw) { const t = p.s / L; p.x -= e.x * t; p.y -= e.y * t; p.z -= e.z * t; if (p.z < 0) p.z = 0; } raw.pop(); }
  return { raw, joints, spans, X, N, loops, len, end, closed, snug, fin };
}
// a curve, a straight and a curve that bring the track home
function closer(a, raw) {
  const T = 2 * Math.PI, m = q => ((q % T) + T) % T, b = { x: 0, y: 0, h: 0 }; let best = null;
  for (const r of [14, 8.5, 20, 28]) for (const w of ['LSL', 'RSR', 'LSR', 'RSL']) {
    const s1 = w[0] === 'L' ? 1 : -1, s2 = w[2] === 'L' ? 1 : -1, c1 = [a.x - Math.sin(a.h) * r * s1, a.y + Math.cos(a.h) * r * s1], c2 = [b.x - Math.sin(b.h) * r * s2, b.y + Math.cos(b.h) * r * s2];
    const dx = c2[0] - c1[0], dy = c2[1] - c1[1], D = hyp(dx, dy); let th, S;
    if (s1 === s2) { th = Math.atan2(dy, dx); S = D; } else { if (D < 2 * r) continue; S = Math.sqrt(D * D - 4 * r * r); th = Math.atan2(dy, dx) + s1 * Math.atan2(2 * r, S); }
    let a1 = m(s1 * (th - a.h)), a2 = m(s2 * (b.h - th)); if (a1 > T - .02) a1 = 0; if (a2 > T - .02) a2 = 0;
    const seg = []; if (a1 > .02) seg.push([w[0], a1 * 180 / Math.PI]); if (S > .5) seg.push(['S', S]); if (a2 > .02) seg.push([w[2], a2 * 180 / Math.PI]);
    let cost = (a1 + a2) * r + S, x = a.x, y = a.y, h = a.h, hit = 0; // stay off the track that is already down
    for (const [k, v] of seg) { const L = k === 'S' ? v : v * Math.PI / 180 * r, n = Math.ceil(L / 3); for (let i = 0; i < n; i++) { const d = L / n; if (k !== 'S') h += (k === 'L' ? 1 : -1) * d / r; x += Math.cos(h) * d; y += Math.sin(h) * d; for (let j = 24; j < raw.length - 24; j += 6) if (hyp(raw[j].x - x, raw[j].y - y) < 6.6) { hit++; break; } } }
    cost += hit * 26; if (!best || cost < best.cost) best = { cost, seg, r, hit };
  } return best;
}

/* ---------- samples ---------- */
function bridge(raw, loops) { // where the track crosses itself, the later pass goes over the top
  const n = raw.length, L = raw[n - 1].s, st = 3, out = []; const inLoop = s => loops.some(l => s > l[0] - 8 && s < l[1] + 8);
  const pts = []; for (let i = 0; i < n; i += st) pts.push(i);
  for (let a = 0; a < pts.length - 1; a++) for (let b = a + 5; b < pts.length - 1; b++) { const A = raw[pts[a]], B = raw[pts[a + 1]], C = raw[pts[b]], D = raw[pts[b + 1]];
    if (Math.abs(A.x - C.x) > 4 || Math.abs(A.y - C.y) > 4) continue; const o = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
    if (o(A, B, C) * o(A, B, D) < 0 && o(C, D, A) * o(C, D, B) < 0 && !inLoop(A.s) && !inLoop(C.s) && Math.abs(A.z - C.z) < 4.2) out.push([A.s, C.s, A.z]); }
  for (const [s1, s2, z1] of out) { const gap = Math.min(s2 - s1, L - s2 + s1), W = clamp(gap * .46, 16, 40); for (const p of raw) { let d = Math.abs(p.s - s2); d = Math.min(d, L - d); if (d < W) { const t = sm((W - d) / (W - 5)); p.z = Math.max(p.z, p.z * (1 - t) + (z1 + 4.4) * t); } } }
  return out;
}
function ease(raw, loops, closed) { // round off the tops and bottoms of ramps so cars stay planted
  const n = raw.length, w = 13, inL = raw.map(p => loops.some(l => p.s > l[0] - 9 && p.s < l[1] + 9)); if (!raw.some((p, i) => p.z > .1 && !inL[i])) return;
  for (let k = 0; k < 3; k++) { const z = raw.map(p => p.z); for (let i = 0; i < n; i++) { if (inL[i]) continue; let a = 0, c = 0; for (let o = -w; o <= w; o++) { let j = i + o; if (closed) j = (j + n) % n; else j = clamp(j, 0, n - 1); if (inL[j]) continue; a += z[j]; c++; } raw[i].z = a / c; } } }
export function makeTrack(def, { wide = false } = {}) {
  let raw, joints = [], cross = [], narrow = [], loops = [], spans = [], over = [], openAt = 0; const K = wide ? 1.5 : 1;
  if (def.code != null) { const q = layPieces(def.code, { finish: def.finish ?? true }); raw = q.raw; joints = q.joints; if (!q.closed) { const e = raw[raw.length - 1], a = raw[0], d = hyp(e.x - a.x, e.y - a.y, e.z - a.z), m = Math.max(2, d / .5 | 0); openAt = e.s; for (let i = 1; i < m; i++) { const t = i / m; raw.push({ x: e.x + (a.x - e.x) * t, y: e.y + (a.y - e.y) * t, z: e.z + (a.z - e.z) * t, s: e.s + d * t }); } } cross = q.X; narrow = q.N; loops = q.loops; ease(raw, loops, q.closed); over = bridge(raw, loops); spans = q.spans; }
  else { const D = DATA[def.data], n = D.d.length / 3, k = []; let x = 0, y = 0, z = 0; for (let i = 0; i < n; i++) { x += D.d[i * 3]; y += D.d[i * 3 + 1]; z += D.d[i * 3 + 2]; k.push([x / 20, y / 20, z / 20, D.b ? Math.abs(D.b[i]) : 0]); }
    raw = []; for (let i = 0; i < n; i++) { const p = [k[(i + n - 1) % n], k[i], k[(i + 1) % n], k[(i + 2) % n]]; for (let j = 0; j < 8; j++) { const t = j / 8, a = (1 - t) ** 3 / 6, b = (3 * t ** 3 - 6 * t * t + 4) / 6, c = (-3 * t ** 3 + 3 * t * t + 3 * t + 1) / 6, d = t ** 3 / 6, v = m => p[0][m] * a + p[1][m] * b + p[2][m] * c + p[3][m] * d; raw.push({ x: v(0), y: v(1), z: v(2), bank: v(3) }); } }
    if (def.bank) raw.forEach((p, i) => { const f = i / raw.length; for (const [a, b, g] of def.bank) if (f > a && f < b) p.bank = g; });
  }
  // rebuild at one sample per unit
  const m = raw.length, cum = [0]; for (let i = 1; i <= m; i++) { const a = raw[i - 1], b = raw[i % m]; cum.push(cum[i - 1] + hyp(a.x - b.x, a.y - b.y, a.z - b.z)); }
  const L0 = cum[m], n = Math.round(L0 * K), ds = L0 * K / n; const F = () => new Float32Array(n);
  const T = { def, n, ds, L: L0 * K, wide, half: wide ? 5.6 : HALF, px: F(), py: F(), pz: F(), tx: F(), ty: F(), tz: F(), ux: F(), uy: F(), uz: F(), lx: F(), ly: F(), lz: F(), k: F(), kv: F(), c: F(), dc: F(), gap: F(), loop: new Uint8Array(n), joints: joints.map(s => s * K), loops: loops.map(l => l.map(s => s * K)), over: over.map(o => [o[0] * K, o[1] * K]) };
  const bk = F(); let j = 0; for (let i = 0; i < n; i++) { const s = i * L0 / n; while (j < m - 1 && cum[j + 1] < s) j++; const f = (s - cum[j]) / (cum[j + 1] - cum[j] || 1), a = raw[j], b = raw[(j + 1) % m]; T.px[i] = (a.x + (b.x - a.x) * f) * K; T.pz[i] = -(a.y + (b.y - a.y) * f) * K; T.py[i] = (a.z + (b.z - a.z) * f) * K; bk[i] = a.bank || 0;
    const u = a.up || b.up; if (u) { T.ux[i] = u[0]; T.uy[i] = u[2]; T.uz[i] = -u[1]; T.loop[i] = 1; } else T.uy[i] = 1; }
  const blur = (A, w, r) => { for (let q = 0; q < r; q++) { const B = A.slice(); for (let i = 0; i < n; i++) { let s = 0; for (let o = -w; o <= w; o++) s += B[(i + o + n) % n]; A[i] = s / (2 * w + 1); } } };
  blur(bk, 4, 2); const mod = i => (i % n + n) % n;
  if (def.code != null) for (const A of [T.px, T.py, T.pz]) { const B = A.slice(); for (let i = 0; i < n; i++) A[i] = B[i] * .5 + (B[mod(i - 1)] + B[mod(i + 1)]) * .25; }
  for (let i = 0; i < n; i++) { const a = mod(i - 1), b = mod(i + 1); let x = T.px[b] - T.px[a], y = T.py[b] - T.py[a], z = T.pz[b] - T.pz[a]; const l = hyp(x, y, z); T.tx[i] = x / l; T.ty[i] = y / l; T.tz[i] = z / l; }
  const ortho = i => { let d = T.ux[i] * T.tx[i] + T.uy[i] * T.ty[i] + T.uz[i] * T.tz[i], x = T.ux[i] - d * T.tx[i], y = T.uy[i] - d * T.ty[i], z = T.uz[i] - d * T.tz[i], l = hyp(x, y, z) || 1; T.ux[i] = x /= l; T.uy[i] = y /= l; T.uz[i] = z /= l; T.lx[i] = y * T.tz[i] - z * T.ty[i]; T.ly[i] = z * T.tx[i] - x * T.tz[i]; T.lz[i] = x * T.ty[i] - y * T.tx[i]; };
  for (let i = 0; i < n; i++) ortho(i);
  const curv = () => { const w = def.code != null ? 1 : 2; for (let i = 0; i < n; i++) { const a = mod(i - w), b = mod(i + w), q = 1 / (2 * w * ds), x = (T.tx[b] - T.tx[a]) * q, y = (T.ty[b] - T.ty[a]) * q, z = (T.tz[b] - T.tz[a]) * q; T.k[i] = x * T.lx[i] + y * T.ly[i] + z * T.lz[i]; T.kv[i] = x * T.ux[i] + y * T.uy[i] + z * T.uz[i]; } };
  curv(); blur(T.k, 1, 2); const ks = T.k.slice(); { const S = F(); S.set(ks); for (let q = 0; q < 6; q++) { const B = S.slice(); for (let i = 0; i < n; i++) S[i] = (B[mod(i - 2)] + B[i] + B[mod(i + 2)]) / 3; } T.ks = S; }
  let any = 0; for (let i = 0; i < n; i++) if (bk[i] > .3 && !T.loop[i]) { const a = rad(bk[i]) * clamp(T.ks[i] * 30, -1, 1); T.ux[i] = T.ux[i] * Math.cos(a) + T.lx[i] * Math.sin(a); T.uy[i] = T.uy[i] * Math.cos(a) + T.ly[i] * Math.sin(a); T.uz[i] = T.uz[i] * Math.cos(a) + T.lz[i] * Math.sin(a); T.py[i] += Math.abs(Math.sin(a)) * T.half; any = 1; }
  if (any) { blur(T.py, 2, 2); for (let i = 0; i < n; i++) ortho(i); const k = T.k.slice(); curv(); blur(T.k, 1, 2); }
  blur(T.kv, 2, 2);
  // lanes: which side each slot is on, and where they trade places
  if (def.code == null && !def.noX) { // put one crossover on the longest quiet stretch away from the line
    let run = 0, bi = 0, bl = 0; for (let i = 24; i < n - 24; i++) { if (Math.abs(T.ks[i]) < .012 && Math.abs(T.kv[i]) < .004) { run++; if (run > bl) { bl = run; bi = i; } } else run = 0; } if (bl > 16) { const mid = (bi - bl * .5) * ds; cross = [[(mid - 9) / K, (mid + 9) / K]]; } }
  T.cross = cross.map(q => q.map(s => s * K)).sort((a, b) => a[0] - b[0]); T.flip = T.cross.length & 1;
  for (let i = 0; i < n; i++) { const s = i * ds; let c = 1; for (const [a, b] of T.cross) c *= 1 - 2 * sm((s - a) / (b - a)); T.c[i] = c; let g = GAP; for (const [a, b] of narrow) { const t = clamp((s / K - a) / (b - a), 0, 1); g -= .95 * sm(Math.min(t, 1 - t) * 3.2); } T.gap[i] = g; }
  for (let i = 0; i < n; i++) { const a = mod(i - 1), b = mod(i + 1), w = i === 0 || i === n - 1; T.dc[i] = w ? 0 : (T.c[b] * T.gap[b] - T.c[a] * T.gap[a]) / (2 * ds); }
  T.spans = spans; T.narrow = narrow.map(q => q.map(s => s * K));
  if (openAt) T.vis = Math.min(n - 1, Math.round(openAt / ds));
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, yM = 0; for (let i = 0; i < n; i++) { x0 = Math.min(x0, T.px[i]); x1 = Math.max(x1, T.px[i]); z0 = Math.min(z0, T.pz[i]); z1 = Math.max(z1, T.pz[i]); yM = Math.max(yM, T.py[i]); } T.box = { x0, x1, z0, z1, yM };
  return T;
}
const KEY = ['px', 'py', 'pz', 'tx', 'ty', 'tz', 'ux', 'uy', 'uz', 'lx', 'ly', 'lz', 'k', 'kv', 'c', 'dc', 'gap', 'ks'];
export function at(T, s, o = {}) { const n = T.n; let q = s / T.ds; q -= Math.floor(q / n) * n; let i = Math.floor(q); if (i >= n) i = 0; const f = q - i, j = i + 1 === n ? 0 : i + 1; for (const k of KEY) o[k] = T[k][i] + (T[k][j] - T[k][i]) * f; if (j === 0) { o.c = T.c[i]; o.dc = 0; } o.i = i; return o; }
export const laneOff = (f, side) => side * f.gap * f.c;
export const wrap = (d, L) => { d %= L; return d < 0 ? d + L : d; };
