// The infected and the raiders. One skinned body per detail level, drawn in a single instanced call each.
// Every person's bones, colours, clothes and wounds live in one row of a small float texture.
'use strict';
const BN = { HIP: 0, SPI: 1, HEA: 2, JAW: 3, AU: [4, 7], AF: [5, 8], AH: [6, 9], LU: [10, 13], LL: [11, 14], FT: [12, 15] };
const JOINT = [[0, .94, 0], [0, 1.03, .01], [0, 1.5, .005], [0, 1.61, -.005], [-.185, 1.405, 0], [-.2, 1.13, .005], [-.205, .875, -.005], [.185, 1.405, 0], [.2, 1.13, .005], [.205, .875, -.005], [-.092, .9, 0], [-.095, .49, -.006], [-.095, .085, .012], [.092, .9, 0], [.095, .49, -.006], [.095, .085, .012]];
const PARENT = [-1, 0, 1, 2, 1, 4, 5, 1, 7, 8, 0, 10, 11, 0, 13, 14];
const ZN = { skin: 0, torso: 1, pants: 2, shoe: 3, hair: 4, eye: 5, mouth: 6, teeth: 7, gear: 8, metal: 9, jacket: 10, arm: 11, hem: 12, iris: 13 };
const PT = { hem: 1, jacket: 2, shorthair: 3, longhair: 4, cap: 5, helmet: 6, hood: 7, vest: 8, pack: 9, skirt: 10, mask: 11, gun: 12, sleeve: 13, beard: 14 };

class Body {
  constructor(lod) { this.lod = lod; this.p = []; this.b = []; this.z = []; this.c = []; this.i = []; this.part = 0; }
  // bones: [a, b, weight of a]; m: [fuller, belly, chest]
  v(x, y, z, bones, zone, ao = 1, m) { this.p.push(x, y, z); this.b.push(bones[0], bones[1], bones[2], this.part); this.z.push(zone, ao, m ? m[0] : 0, m ? m[1] : 0); this.c.push(m && m[2] || 0); return this.p.length / 3 - 1; }
  // skin a grid of points: f(i, j) -> vertex arguments, rows by columns
  grid(rows, cols, f, wrap) { const id = []; for (let i = 0; i < rows; i++) { const r = []; for (let j = 0; j < cols; j++) r.push(this.v(...f(i, j))); id.push(r); } for (let i = 0; i < rows - 1; i++) for (let j = 0; j < (wrap ? cols : cols - 1); j++) { const k = (j + 1) % cols, a = id[i][j], b = id[i][k], c = id[i + 1][k], d = id[i + 1][j]; this.i.push(a, c, b, a, d, c); } return id; }
  // tube down a list of keys {y, rx, rz, cx, cz}; angle 0 is the front (-z), going round by the right (+x)
  loft(keys, seg, opt) { const { zone, bones, morph, ao, shape, arc } = opt, n = arc ? seg + 1 : seg; return this.grid(keys.length, n, (i, j) => { const k = keys[i], t = arc ? lerp(arc[0], arc[1], j / seg) : j / seg * Math.PI * 2; let x = Math.sin(t) * k.rx, z = -Math.cos(t) * k.rz, y = k.y; if (shape) [x, y, z] = shape(x, y, z, t, i, j); return [(k.cx || 0) + x, y, (k.cz || 0) + z, bones(y, x, i), zone, ao ? ao(y, t, i) : 1, morph && morph(y, t, x)]; }, !arc); }
  box(x0, x1, y0, y1, z0, z1, bones, zone, ao = 1) { for (const [a, b, c, d] of [[[x0, y0, z0], [x0, y1, z0], [x1, y1, z0], [x1, y0, z0]], [[x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [x0, y0, z1]], [[x0, y0, z1], [x0, y1, z1], [x0, y1, z0], [x0, y0, z0]], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]], [[x0, y0, z1], [x0, y0, z0], [x1, y0, z0], [x1, y0, z1]]]) { const o = this.p.length / 3; for (const q of [a, b, c, d]) this.v(...q, bones, zone, ao); this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); } }
  build() {
    const n = this.p.length / 3, N = new Float32Array(n * 3), p = this.p, key = new Map(), rep = new Int32Array(n);
    for (let i = 0; i < n; i++) { const k = Math.round(p[i * 3] * 4000) + ',' + Math.round(p[i * 3 + 1] * 4000) + ',' + Math.round(p[i * 3 + 2] * 4000) + ',' + this.b[i * 4 + 3] + ',' + (this.z[i * 4] === ZN.gear || this.z[i * 4] === ZN.metal ? i : 0); if (!key.has(k)) key.set(k, i); rep[i] = key.get(k); }
    for (let t = 0; t < this.i.length; t += 3) { const [a, b, c] = [this.i[t], this.i[t + 1], this.i[t + 2]], A = a * 3, B = b * 3, C = c * 3, ux = p[B] - p[A], uy = p[B + 1] - p[A + 1], uz = p[B + 2] - p[A + 2], vx = p[C] - p[A], vy = p[C + 1] - p[A + 1], vz = p[C + 2] - p[A + 2], nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; for (const q of [a, b, c]) { const r = rep[q] * 3; N[r] += nx; N[r + 1] += ny; N[r + 2] += nz; } }
    const O = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const r = rep[i] * 3, m = Math.hypot(N[r], N[r + 1], N[r + 2]) || 1; O[i * 3] = N[r] / m; O[i * 3 + 1] = N[r + 1] / m; O[i * 3 + 2] = N[r + 2] / m; }
    const g = new THREE.InstancedBufferGeometry(), F = (a, k) => new THREE.Float32BufferAttribute(a, k); g.setAttribute('position', F(p, 3)); g.setAttribute('normal', F(O, 3)); g.setAttribute('aB', F(this.b, 4)); g.setAttribute('aZ', F(this.z, 4)); g.setAttribute('aC', F(this.c, 1)); g.setIndex(new THREE.Uint16BufferAttribute(this.i, 1)); g.instanceCount = 0; return g;
  }
}
// smooth curve through hand-placed rings, resampled to n rows
const spline = (keys, n) => { if (!n || n >= keys.length * 3) n = keys.length; if (n === keys.length) return keys; const out = [], K = Object.keys(keys[0]); for (let i = 0; i < n; i++) { const t = i / (n - 1) * (keys.length - 1), a = Math.min(keys.length - 2, t | 0), u = t - a, q = {}; for (const k of K) { const p0 = keys[Math.max(0, a - 1)][k] || 0, p1 = keys[a][k] || 0, p2 = keys[a + 1][k] || 0, p3 = keys[Math.min(keys.length - 1, a + 2)][k] || 0; q[k] = .5 * (2 * p1 + (p2 - p0) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (3 * p1 - p0 - 3 * p2 + p3) * u * u * u); } out.push(q); } return out; };
const ring = (y, rx, rz, cx = 0, cz = 0) => ({ y, rx, rz, cx, cz });
const gau = (x, y, cx, cy, sx, sy = sx) => Math.exp(-((x - cx) ** 2 / (2 * sx * sx) + (y - cy) ** 2 / (2 * sy * sy)));

// skull with brow, sockets, cheekbones and jaw; returns a point for an angle round the head and a height
const HEAD = spline([[1.792, .002, .002, .012], [1.783, .034, .042, .012], [1.762, .058, .074, .01], [1.73, .072, .092, .006], [1.7, .077, .098, .004], [1.672, .077, .097, .002], [1.645, .074, .093, 0], [1.62, .07, .088, -.004], [1.597, .065, .083, -.008], [1.572, .057, .075, -.012], [1.55, .046, .062, -.018], [1.533, .03, .044, -.02], [1.527, .008, .014, -.02]].map(([y, rx, rz, cz]) => ({ y, rx, rz, cz })));
function skull(t, y, off = 0) {
  let i = 0; while (i < HEAD.length - 2 && HEAD[i + 1].y > y) i++; const a = HEAD[i], b = HEAD[i + 1], u = clamp((a.y - y) / (a.y - b.y || 1), 0, 1), rx = lerp(a.rx, b.rx, u) + off, rz = lerp(a.rz, b.rz, u) + off, cz = lerp(a.cz, b.cz, u); let x = Math.sin(t) * rx, z = -Math.cos(t) * rz;
  if (Math.cos(t) > 0) { const ax = Math.abs(x); let d = 0; d += .021 * gau(ax, y, 0, 1.648, .0095, .013) + .012 * gau(ax, y, 0, 1.668, .008, .018); d += .009 * gau(ax, y, .026, 1.698, .024, .008); d -= .02 * gau(ax, y, .032, 1.676, .0135, .011); d += .008 * gau(ax, y, .05, 1.65, .016, .012); d -= .012 * gau(ax, y, .046, 1.61, .015, .018); d += .01 * gau(ax, y, 0, 1.546, .02, .013); d += .005 * gau(ax, y, 0, 1.606, .018, .008); z -= d * Math.cos(t); x += Math.sign(x) * (.006 * gau(ax, y, .058, 1.648, .014, .012) - .007 * gau(ax, y, .055, 1.605, .016, .016)); }
  return [x, y, z + cz];
}
const jag = (j, s, k = 1) => (hash2(j * 7 + s, s * 13) - .5) * k + ((j & 1) ? k * .4 : -k * .4);

function makeBody(lod) {
  const B = new Body(lod), L0 = lod === 0, L2 = lod === 2, sg = (a, b, c) => [a, b, c][lod], one = (b) => () => [b, b, 1], H = [BN.HEA, BN.HEA, 1];
  // torso and neck
  const tw = (y) => y > 1.45 ? [BN.HEA, BN.SPI, smooth(1.47, 1.55, y)] : [BN.SPI, BN.HIP, smooth(.93, 1.1, y)];
  const tm = (y, t) => { const f = Math.max(0, Math.cos(t)); return [y < 1.44 ? .02 * smooth(1.46, 1.3, y) : 0, .085 * f * f * gau(0, y, 0, 1.08, 1, .085) + .02 * gau(0, y, 0, 1.05, 1, .09), .05 * gau(Math.abs(Math.sin(t)), y, .5, 1.29, .24, .045) * (Math.cos(t) > 0 ? 1 : 0)]; };
  B.loft(spline([ring(1.56, .048, .05, 0, .012), ring(1.5, .054, .055, 0, .012), ring(1.465, .072, .066, 0, .012), ring(1.442, .118, .082, 0, .012), ring(1.415, .176, .1, 0, .01), ring(1.32, .184, .118, 0, .005), ring(1.2, .166, .112, 0, .002), ring(1.09, .15, .104, 0, 0), ring(1.0, .16, .11, 0, .002), ring(.93, .172, .121, 0, .008), ring(.86, .158, .112, 0, .01), ring(.8, .07, .06, 0, .008)], sg(17, 10, 6)), sg(20, 12, 7), { zone: ZN.torso, bones: tw, morph: tm, ao: (y, t) => y > 1.47 && y < 1.54 ? .75 : y < .86 ? .6 : 1 });
  // head
  if (!L2) {
    const ys = L0 ? [1.792, 1.783, 1.765, 1.742, 1.718, 1.702, 1.69, 1.679, 1.668, 1.656, 1.644, 1.632, 1.618, 1.6055, 1.5935, 1.58, 1.562, 1.545, 1.533, 1.527] : [1.792, 1.77, 1.735, 1.7, 1.677, 1.65, 1.622, 1.6055, 1.5935, 1.56, 1.535, 1.527], S = L0 ? 26 : 14, th = (j) => { const u = (j / S) * 2; const s = u <= 1 ? 1 : -1, a = u <= 1 ? u : 2 - u; return s * Math.PI * (L0 ? Math.pow(a, 1.55) : Math.pow(a, 1.35)); };
    const jw = (y, t) => { if (y > 1.6) return H; const k = smooth(1.75, 1.0, Math.abs(t)) * (y < 1.54 ? .8 : 1); return [BN.JAW, BN.HEA, k]; };
    B.grid(ys.length, S, (i, j) => { const t = th(j), q = skull(t, ys[i]), ax = Math.abs(q[0]), f = Math.cos(t) > 0; const ao = 1 - (f ? .62 * gau(ax, ys[i], .032, 1.674, .016, .012) + .3 * gau(ax, ys[i], .046, 1.606, .016, .02) + .25 * gau(ax, ys[i], .013, 1.637, .008, .005) : 0) - (ys[i] < 1.54 ? .4 : 0); return [...q, jw(ys[i], t), ZN.skin, ao]; }, true);
    // mouth: a dark patch that stretches as the jaw drops, with teeth on both sides
    const mz = (x, y, o) => { const t = Math.asin(clamp(x / .066, -1, 1)), q = skull(t, y); return [x, y, q[2] - o]; }, mc = L0 ? 7 : 5; B.grid(2, mc, (i, j) => { const x = lerp(-.027, .027, j / (mc - 1)), e = 1 - Math.abs(x) / .034; return [...mz(x, i ? 1.596 - .006 * e : 1.602 + .005 * e, .0025), i ? [BN.JAW, BN.HEA, .97 * smooth(.0, .3, e)] : H, ZN.mouth, 1]; });
    const tn = L0 ? 9 : 5; for (const s of [0, 1]) B.grid(2, tn, (i, j) => { const x = lerp(-.02, .02, j / (tn - 1)), up = !s; const y = up ? (i ? 1.5945 + (j & 1 ? .003 : 0) : 1.6065) : (i ? 1.584 : 1.594 + (j & 1 ? .003 : 0)); return [...mz(x, y, .0065), up ? H : [BN.JAW, BN.JAW, 1], ZN.teeth, 1]; });
    for (const s of [-1, 1]) { const ex = .0315 * s, sz = skull(Math.asin(ex / .077), 1.676)[2]; if (L0) { B.grid(5, 8, (i, j) => { const a = i / 4 * Math.PI, t = j / 8 * 6.2832, r = .0135; return [ex + Math.sin(a) * Math.sin(t) * r, 1.676 + Math.cos(a) * r, sz + .0085 - Math.sin(a) * Math.cos(t) * r, H, ZN.eye, 1]; }, true); const o = B.v(ex, 1.676, sz + .0085 - .0146, H, ZN.iris); for (let k = 0; k < 7; k++) { const a = k / 7 * 6.2832; B.v(ex + Math.sin(a) * .0052, 1.676 + Math.cos(a) * .0052, sz + .0085 - .0137, H, ZN.iris); } for (let k = 0; k < 7; k++) B.i.push(o, o + 1 + k, o + 1 + (k + 1) % 7);
        B.loft([ring(1.695, .004, .012, .076 * s, .008), ring(1.69, .012, .017, .079 * s, .009), ring(1.665, .011, .013, .079 * s, .006), ring(1.645, .004, .006, .076 * s, .0)], 6, { zone: ZN.skin, bones: () => H, ao: () => .85 }); }
      else B.grid(2, 3, (i, j) => [ex + (j - 1) * .013, 1.684 - i * .016, sz - .002 + (j !== 1 ? .003 : 0), H, ZN.eye, 1]); }
  } else B.loft([ring(1.79, .02, .025, 0, .01), ring(1.745, .068, .088, 0, .008), ring(1.66, .077, .098), ring(1.58, .06, .08, 0, -.01), ring(1.53, .03, .04, 0, -.015)], 7, { zone: ZN.skin, bones: () => H });
  // arms and hands
  for (const s of [0, 1]) { const q = s ? 1 : -1, U = BN.AU[s], F = BN.AF[s], A = BN.AH[s], aw = (y) => y > 1.36 ? [U, BN.SPI, smooth(1.47, 1.37, y)] : y > 1.0 ? [U, F, smooth(1.09, 1.17, y)] : [F, A, smooth(.86, .9, y)], am = (y) => [y > .9 ? .012 : .003, 0, 0];
    B.loft(spline([ring(1.444, .006, .01, .15 * q, .006), ring(1.436, .034, .04, .155 * q, .005), ring(1.404, .052, .058, .172 * q, .004), ring(1.345, .052, .057, .188 * q, .003), ring(1.25, .045, .05, .196 * q, .004), ring(1.14, .04, .042, .2 * q, .005), ring(1.08, .041, .045, .201 * q, .003), ring(.98, .034, .038, .203 * q, 0), ring(.9, .025, .03, .205 * q, -.004), ring(.872, .023, .029, .205 * q, -.005)], sg(14, 8, 5)), sg(12, 8, 5), { zone: ZN.arm, bones: aw, morph: am });
    if (L2) B.loft([ring(.88, .022, .03, .205 * q, -.005), ring(.78, .016, .04, .203 * q, -.008), ring(.7, .006, .02, .195 * q, -.01)], 5, { zone: ZN.skin, bones: one(A) });
    else { B.loft([ring(.878, .022, .028, .205 * q, -.005), ring(.85, .02, .036, .205 * q, -.007), ring(.81, .019, .042, .204 * q, -.008), ring(.788, .015, .039, .203 * q, -.008), ring(.782, .003, .02, .203 * q, -.008)], sg(9, 7, 5), { zone: ZN.skin, bones: one(A) });
      const fin = (z, y, r, l, sx, sz) => { let c = [.203 * q, y, z], d = [-.12 * q + sx, -1, sz]; const rows = [], n = L0 ? 4 : 3; for (let k = 0; k < n; k++) { rows.push([c.slice(), d.slice(), r * (1 - k * .16) * (k === n - 1 ? .5 : 1)]); const m = Math.hypot(...d), st = l / (n - 1); c = [c[0] + d[0] / m * st, c[1] + d[1] / m * st, c[2] + d[2] / m * st]; d = [d[0] - .42 * q, d[1] + .12, d[2]]; } B.grid(n, 4, (i, j) => { const t = j / 4 * 6.2832 + .785, [e, , R] = rows[i]; return [e[0] + Math.sin(t) * R, e[1], e[2] - Math.cos(t) * R, [A, A, 1], ZN.skin, i === n - 1 ? .7 : 1]; }, true); };
      if (L0) for (let k = 0; k < 4; k++) fin(-.04 + k * .0205, .79 - (k === 3 ? .006 : 0), .0095 - (k === 3 ? .0015 : 0), [.082, .092, .086, .066][k], 0, (k - 1.5) * -.09); else { fin(-.03, .79, .0145, .085, 0, 0); fin(.012, .79, .0145, .08, 0, 0); } fin(-.038, .842, .011, .062, -.1 * q, -.75); }
  }
  // legs and shoes
  for (const s of [0, 1]) { const q = s ? 1 : -1, U = BN.LU[s], K = BN.LL[s], A = BN.FT[s], lw = (y) => y > .8 ? [U, BN.HIP, smooth(.96, .84, y)] : y > .3 ? [U, K, smooth(.43, .55, y)] : [K, A, smooth(.05, .12, y)];
    B.loft(spline([ring(.935, .07, .092, .085 * q, .006), ring(.87, .086, .1, .09 * q, .006), ring(.76, .08, .089, .094 * q, .003), ring(.62, .068, .074, .095 * q, 0), ring(.5, .06, .063, .095 * q, -.003), ring(.42, .058, .064, .095 * q, .006), ring(.32, .057, .064, .095 * q, .01), ring(.2, .054, .06, .095 * q, .008), ring(.11, .06, .068, .095 * q, .006), ring(.07, .058, .068, .095 * q, .006)], sg(15, 8, 5)), sg(14, 9, 5), { zone: ZN.pants, bones: lw, morph: (y) => [y > .5 ? .018 : .008, 0, 0], ao: (y) => y > .84 ? .7 : 1, shape: (x, y, z, t, i, j) => [x, y < .08 ? y + jag(j, 3 + s, .016) : y, z] });
    const zs = [.078, .068, .03, -.02, -.07, -.12, -.155, -.17], wd = [.02, .034, .037, .037, .045, .047, .036, .014], ht = [.05, .085, .1, .098, .075, .055, .046, .03]; const sel = L2 ? [0, 2, 5, 7] : zs.map((_, i) => i); B.grid(sel.length, sg(9, 7, 5), (i, j) => { const k = sel[i], t = j / sg(9, 7, 5) * 6.2832, c = Math.cos(t), y = c > 0 ? c * ht[k] : c * .012; return [.095 * q - Math.sin(t) * wd[k], .014 + y, zs[k], [A, A, 1], ZN.shoe, 1]; }, true); }
  // hem of the shirt
  B.part = PT.hem; B.loft([ring(1.06, .156, .11, 0, .001), ring(.97, .176, .126, 0, .004), ring(.9, .19, .14, 0, .008), ring(.845, .195, .146, 0, .01)], sg(18, 11, 7), { zone: ZN.hem, bones: (y) => [BN.SPI, BN.HIP, smooth(.8, 1.12, y)], morph: tm, shape: (x, y, z, t, i, j) => [x, i === 3 ? y + jag(j, 5, .05) : y, z] });
  // open jacket: starts and ends either side of the front
  B.part = PT.jacket; const js = sg(18, 11, 7); B.loft(spline([ring(1.462, .092, .082, 0, .014), ring(1.43, .152, .102, 0, .014), ring(1.38, .194, .122, 0, .012), ring(1.28, .2, .134, 0, .008), ring(1.12, .182, .13, 0, .006), ring(.97, .2, .146, 0, .01), ring(.84, .214, .16, 0, .014)], sg(9, 6, 5)), js, { arc: [.42, 5.86], zone: ZN.jacket, bones: (y) => y > 1.45 ? [BN.SPI, BN.SPI, 1] : [BN.SPI, BN.HIP, smooth(.78, 1.12, y)], morph: tm, shape: (x, y, z, t, i, j) => { const e = Math.min(j, js - j), fl = e === 0 ? 1 : 0; return [x * (1 + fl * .06), y < .86 ? y + jag(j, 11, .045) : y, z - fl * .012]; } });
  // hair and headgear
  const capRows = (yf, off, zone, part, extra) => { B.part = part; const S = sg(16, 10, 7), R = sg(7, 5, 4); B.grid(R, S, (i, j) => { const t = j / S * 6.2832, f = (Math.cos(t) + 1) / 2, low = yf(f, t) + (i === R - 1 ? jag(j, part, extra.jag || 0) : 0), y = lerp(1.79, low, Math.pow(i / (R - 1), .8)); const p = L2 ? [Math.sin(t) * .084 * Math.sqrt(clamp((1.8 - y) / .06, .05, 1)), y, .006 - Math.cos(t) * .106 * Math.sqrt(clamp((1.8 - y) / .06, .05, 1))] : skull(t, y, off); if (!i) { p[0] = 0; p[2] = .012; } return [p[0], p[1] + off * (1 - i / (R - 1)) + (extra.top || 0) * (1 - i / (R - 1)), p[2], H, zone, 1 - .25 * i / (R - 1)]; }, true); };
  capRows((f) => lerp(1.61, 1.728, smooth(.25, .85, f)), .011, ZN.hair, PT.shorthair, { jag: .016, top: .004 });
  B.part = PT.longhair; { const S = sg(18, 11, 7); capRows((f) => lerp(1.6, 1.735, smooth(.45, .92, f)), .015, ZN.hair, PT.longhair, { jag: 0, top: .006 }); B.part = PT.longhair; B.grid(sg(5, 4, 3), S + 1, (i, j) => { const t = lerp(.95, 5.33, j / S), u = i / (sg(5, 4, 3) - 1), y = lerp(1.7, 1.4, u) + (u === 1 ? jag(j, 21, .09) : 0), w = lerp(.088, .1, u) + (j & 1 ? .007 : 0); return [Math.sin(t) * w, y, .006 - Math.cos(t) * (w + .012) + u * .012, u > .6 ? [BN.HEA, BN.SPI, 1 - (u - .6) * 1.1] : H, ZN.hair, 1 - .3 * u]; }); }
  capRows((f) => lerp(1.655, 1.715, smooth(.3, .9, f)), .016, ZN.jacket, PT.cap, { top: .012 }); B.part = PT.cap; B.grid(2, 7, (i, j) => { const t = lerp(-.95, .95, j / 6), p = skull(t, 1.716, .014); return [p[0] * (i ? 1.02 : 1), 1.716 - i * .016 - (j === 0 || j === 6 ? .003 : 0), p[2] - i * .075 * Math.cos(t), H, ZN.jacket, .8]; });
  capRows((f) => lerp(1.62, 1.715, smooth(.35, .8, f)), .028, ZN.gear, PT.helmet, { top: .012 });
  B.part = PT.hood; B.grid(sg(8, 6, 4), sg(17, 11, 7), (i, j) => { const S = sg(17, 11, 7) - 1, u = i / (sg(8, 6, 4) - 1), t = lerp(.72, 5.56, j / S), y = lerp(1.822, 1.45, Math.pow(u, .85)), r = Math.sqrt(clamp((1.83 - y) / .075, .01, 1)), w = lerp(1, 1.3, smooth(1.56, 1.45, y)); return [Math.sin(t) * .101 * r * w * (i ? 1 : 0), y, .012 - Math.cos(t) * .122 * r * w * (i ? 1 : 0) - (j === 0 || j === S ? .012 : 0), y < 1.55 ? [BN.HEA, BN.SPI, .45] : H, ZN.jacket, 1 - (j === 0 || j === S ? .3 : 0)]; });
  B.part = PT.mask; B.grid(sg(6, 4, 3), sg(14, 9, 6), (i, j) => { const R = sg(6, 4, 3) - 1, S = sg(14, 9, 6) - 1, t = lerp(-2, 2, j / S), y = lerp(1.655, 1.5, i / R) - (i === R ? .03 * Math.cos(t) : 0); const p = skull(t, Math.max(y, 1.56), .009 + (y < 1.56 ? .012 : 0)); return [p[0], y, p[2], H, ZN.jacket, 1]; });
  B.part = PT.beard; if (!L2) B.grid(sg(5, 3, 3), sg(11, 7, 5), (i, j) => { const R = sg(5, 3, 3) - 1, S = sg(11, 7, 5) - 1, t = lerp(-1.35, 1.35, j / S), y = lerp(1.592, 1.53, i / R) + (i === R ? jag(j, 31, .02) - .012 : 0), p = skull(t, Math.max(y, 1.545), .008); return [p[0], y, p[2], [BN.JAW, BN.HEA, smooth(1.6, .9, Math.abs(t))], ZN.hair, .9]; });
  // plate vest, pack, skirt, short sleeves
  const sq = (x, y, z, t) => { const c = Math.cos(t), s = Math.sin(t), k = 1 / Math.pow(c ** 4 + s ** 4, .25); return [x * k * .93, y, z * k * .93]; };
  B.part = PT.vest; B.loft([ring(1.425, .1, .098, 0, .01), ring(1.4, .15, .132, 0, .006), ring(1.3, .188, .15, 0, .004), ring(1.15, .178, .146, 0, .002), ring(1.05, .17, .138, 0, .002), ring(1.04, .15, .11, 0, .002)], sg(16, 10, 6), { zone: ZN.gear, bones: (y) => [BN.SPI, BN.HIP, smooth(.85, 1.1, y)], shape: sq, morph: (y, t) => [.012, .05 * Math.max(0, Math.cos(t)), 0] }); if (!L2) for (let k = 0; k < 3; k++) B.box(-.125 + k * .087, -.05 + k * .087, 1.08, 1.2, -.176, -.13, [BN.SPI, BN.HIP, .9], ZN.gear, .85);
  B.part = PT.pack; B.loft([ring(1.47, .06, .03, 0, .17), ring(1.45, .13, .07, 0, .175), ring(1.3, .15, .088, 0, .185), ring(1.1, .155, .095, 0, .19), ring(1.02, .13, .075, 0, .18), ring(1.0, .05, .03, 0, .175)], sg(12, 8, 5), { zone: ZN.gear, bones: one(BN.SPI), shape: sq }); if (!L2) for (const s of [-1, 1]) B.box(s * .105 - .018, s * .105 + .018, 1.12, 1.45, -.128, -.118, [BN.SPI, BN.SPI, 1], ZN.gear, .8);
  B.part = PT.skirt; B.loft([ring(1.0, .166, .118, 0, .003), ring(.92, .188, .138, 0, .008), ring(.78, .206, .152, 0, .006), ring(.64, .222, .164, 0, .002), ring(.54, .232, .172, 0, 0)], sg(18, 11, 7), { zone: ZN.hem, bones: (y, x) => y > .9 ? [BN.HIP, BN.HIP, 1] : [x < 0 ? BN.LU[0] : BN.LU[1], BN.HIP, .62 * smooth(.93, .6, y) * clamp(Math.abs(x) * 14, .45, 1)], shape: (x, y, z, t, i, j) => [x * (1 + (j & 1 ? .03 : -.02) * i), i === 4 ? y + jag(j, 41, .06) : y, z * (1 + (j & 1 ? .03 : -.02) * i)] });
  B.part = PT.sleeve; for (const s of [0, 1]) { const q = s ? 1 : -1; B.loft([ring(1.425, .046, .053, .164 * q, .004), ring(1.37, .062, .068, .184 * q, .003), ring(1.26, .061, .068, .197 * q, .004)], sg(11, 8, 5), { zone: ZN.hem, bones: (y) => [BN.AU[s], BN.SPI, smooth(1.48, 1.38, y)], shape: (x, y, z, t, i, j) => [x, i === 2 ? y + jag(j, 51 + s, .03) : y, z] }); }
  // carbine in the right hand: barrel runs down the forearm line
  B.part = PT.gun; { const b = [BN.AH[1], BN.AH[1], 1], g = (x0, x1, y0, y1, z0, z1) => B.box(.2 + x0, .2 + x1, .8 + z0, .8 + z1, -.01 - y1, -.01 - y0, b, ZN.metal); g(-.019, .019, .005, .07, -.14, .1); g(-.024, .024, .018, .066, -.42, -.14); g(-.009, .009, .036, .054, -.66, -.42); g(-.013, .013, -.16, .01, -.1, -.035); g(-.017, .017, -.055, .062, .22, .36); g(-.012, .012, .03, .058, .1, .22); if (L0) { g(-.02, .02, .09, .13, -.02, .05); g(-.004, .004, .066, .11, -.4, -.385); } }
  B.part = 0; return B.build();
}

// ---------- skinning shared by the drawn bodies and their shadows ----------
const SKIN_PARS = `#include <common>
  attribute vec4 aB, aZ; attribute float aC, aRow; uniform highp sampler2D tP;
  #define PX(i) texelFetch(tP, ivec2(i, int(aRow + .5)), 0)
  mat3 bR; vec3 bT; vec3 bP; bool bOn;
  void boSkin(vec3 p, vec3 n) { float mask = PX(48).w; bOn = aB.w < .5 || mod(floor(mask / exp2(aB.w)), 2.) > .5; vec4 mo = PX(52); bP = p;
    p += n * (aZ.z * mo.x) + vec3(n.x * .45, 0., n.z) * (aZ.w * mo.y); p.z -= aC * mo.z; int a = int(aB.x + .5) * 3, b = int(aB.y + .5) * 3; float w = aB.z;
    vec4 r0 = mix(PX(b), PX(a), w), r1 = mix(PX(b + 1), PX(a + 1), w), r2 = mix(PX(b + 2), PX(a + 2), w); bR = transpose(mat3(r0.xyz, r1.xyz, r2.xyz)); bT = vec3(dot(r0, vec4(p, 1.)), dot(r1, vec4(p, 1.)), dot(r2, vec4(p, 1.))); if (!bOn) bT = PX(0).www * 0. + vec3(PX(0).w, -50., PX(2).w); }`;

const People = {
  cap: 64, W: 60, lods: [], n: 0,
  init(scene, tex) {
    this.data = new Float32Array(this.W * this.cap * 4); this.tex = new THREE.DataTexture(this.data, this.W, this.cap, THREE.RGBAFormat, THREE.FloatType); this.tex.minFilter = this.tex.magFilter = THREE.NearestFilter; this.tex.needsUpdate = true;
    const mat = this.material(tex), dep = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide }); dep.onBeforeCompile = (s) => { s.uniforms.tP = { value: this.tex }; s.vertexShader = s.vertexShader.replace('#include <common>', SKIN_PARS).replace('#include <begin_vertex>', 'boSkin(position, normal); vec3 transformed = bT;'); };
    for (let l = 0; l < 3; l++) { const g = makeBody(l); g.setAttribute('aRow', new THREE.InstancedBufferAttribute(new Float32Array(this.cap), 1).setUsage(THREE.DynamicDrawUsage)); const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.receiveShadow = true; scene.add(m); this.lods.push(m); }
    // shadows use the middle body for everyone, and draw nothing in the main picture
    const sg = this.lods[1].geometry.clone(); sg.setAttribute('aRow', new THREE.InstancedBufferAttribute(new Float32Array(this.cap), 1).setUsage(THREE.DynamicDrawUsage)); const sm = this.sh = new THREE.Mesh(sg, mat); sm.customDepthMaterial = dep; sm.castShadow = true; sm.frustumCulled = false; sm.k = 0; sm.onBeforeShadow = () => { sg.instanceCount = sm.k; }; sm.onAfterShadow = () => { sg.instanceCount = 0; }; scene.add(sm);
    this.M = Array.from({ length: 16 }, () => new Float32Array(12)); this.R0 = new Float32Array(12);
  },
  material(tex) {
    const m = new THREE.MeshStandardMaterial({ roughness: .9, metalness: 0, side: THREE.DoubleSide }); m.customProgramCacheKey = () => 'people' + Q.bump;
    return FX.patch(m, (s) => {
      s.uniforms.tP = { value: this.tex }; s.uniforms.tArr = { value: tex };
      s.vertexShader = s.vertexShader.replace('#include <common>', SKIN_PARS + '\nvarying vec3 vB, vBN; varying vec2 vZ; flat varying vec4 fS, fP, fK, fH, fJ; flat varying float fR;').replace('#include <beginnormal_vertex>', 'boSkin(position, normal); vec3 objectNormal = normalize(bR * normal); vB = bP; vBN = normal; vZ = aZ.xy; fS = PX(48); fP = PX(49); fK = PX(50); fH = PX(51); fJ = PX(56); fR = aRow;').replace('#include <begin_vertex>', 'vec3 transformed = bT;');
      let f = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2DArray tArr; uniform float uWet, uEye; uniform vec4 uRim; uniform vec3 uHor; varying vec3 vB, vBN; varying vec2 vZ; flat varying vec4 fS, fP, fK, fH, fJ; flat varying float fR; uniform highp sampler2D tP; float gH, gR; vec3 gE;
        vec4 gx(vec2 p) { return texture(tArr, vec3(p, ${L.grunge}.)); }
        vec3 cloth(vec3 c, vec2 q, float pat) { if (pat < 1.) return c; if (pat < 2.) return c * mix(1., .55, step(.5, fract(q.y * 11.))); if (pat < 3.) { float a = step(.62, fract(q.x * 9.)), b = step(.62, fract(q.y * 9.)); return c * (1. - .3 * a - .3 * b) + vec3(.05, .01, 0.) * a * b; } if (pat < 4.) return q.y > 1.3 ? c * .55 : c; return c * mix(1., .72, step(.8, fract(q.x * 16.))); }`);
      f = f.replace('#include <map_fragment>', `
        int zn = int(vZ.x + .5), row = int(fR + .5); vec4 fM = texelFetch(tP, ivec2(52, row), 0), fA = texelFetch(tP, ivec2(53, row), 0), fC = texelFetch(tP, ivec2(54, row), 0), fL = texelFetch(tP, ivec2(55, row), 0); float sd = fM.w, front = step(0., -vBN.z); vec2 q = abs(vBN.x) > .75 ? vec2(vB.z + .3, vB.y) : vB.xy; vec4 g = gx(q * 1.35 + sd * vec2(3.7, 1.9)), g2 = gx(q * 4.1 + sd * 7.3); float weave = g2.a;
        vec3 c = vec3(.5), skin = fK.rgb * (.74 + .34 * g.r + .14 * g2.b), flesh = vec3(.3, .035, .022); gH = .5; gR = .9; gE = vec3(0.); float rag = (g2.r - .5) * .11 + (g.b - .5) * .05; bool isCloth = false, bare = zn == 0; int mask = int(fS.w + .5); bool jk = (mask & 4) != 0;
        skin = mix(skin, vec3(dot(skin, vec3(.3, .55, .15))), .28); skin = mix(skin, skin * vec3(.72, .62, .78), smoothstep(.05, .0, abs(g.r - .5)) * .55); skin = mix(skin, vec3(dot(skin, vec3(.33))) * vec3(.7, .66, .62), smoothstep(.55, .8, g2.r) * .4);
        vec3 shirt = cloth(fS.rgb, q, fJ.w); shirt = mix(shirt, vec3(dot(shirt, vec3(.3, .55, .15))) * vec3(1.02, .97, .86), .38) * (.78 + .3 * g.r); vec3 pants = fP.rgb * (.82 + .3 * g2.b) * (1. + .22 * smoothstep(.12, 0., abs(vB.y - .5)) * front);
        if (zn == 1) { isCloth = true; c = shirt; if (vB.y < .985) { c = vB.y > .952 ? vec3(.045, .03, .022) : pants; if (vB.y > .952 && abs(vB.x) < .024 && front > .5) { c = vec3(.35, .3, .2); gR = .5; } } else if (vB.y > 1.45 + front * -(.045 - abs(vB.x) * .7) + rag * .15) { bare = true; } }
        else if (zn == 11) { isCloth = true; c = jk ? fJ.rgb : shirt; if (vB.y < fP.w + rag) bare = true; }
        else if (zn == 12) { isCloth = true; c = shirt; } else if (zn == 10) { isCloth = true; c = fJ.rgb * (gl_FrontFacing ? 1. : .5); }
        else if (zn == 2) { isCloth = true; c = pants; if (vB.y < (vB.x < 0. ? fL.x : fL.y) + rag * 1.3) bare = true; }
        else if (zn == 3) { c = mix(vec3(.05, .04, .034), vec3(.2, .18, .15), step(.6, fract(sd * 5.))); if (vB.y < .022) c = vec3(.09); gR = .7; }
        else if (zn == 4) { float st = gx(vec2(atan(vB.x, vB.z) * .8, vB.y * .1) + sd).b; c = fH.rgb * (.35 + 1.1 * st); gH = st * 1.4; gR = .6; }
        else if (zn == 8) { c = fP.rgb * .62 * (.8 + .4 * g2.b); c *= 1. - .35 * step(.86, fract(vB.y * 18.)); gH = weave; } else if (zn == 9) { c = vec3(.03, .031, .034); gR = .42; }
        // holes and rips show grazed skin
        float tear = 0.; if (isCloth && !bare) { float lim = 1.02 - fH.w * .46; tear = smoothstep(lim, lim + .015, g.r + (g2.r - .5) * .3); gH = .55 + weave * .3; c *= .86 + .2 * g.b; float edge = smoothstep(lim - .06, lim, g.r + (g2.r - .5) * .3); c *= 1. - .45 * edge * (1. - tear); if (tear > .5) { bare = true; } }
        if (bare) { c = skin; gH = .1 + g2.b * .12; gR = .68; if (tear > .5) c = mix(c, flesh, smoothstep(.35, .75, g2.r) * .8); }
        if (zn == 0 && vB.y > 1.52) { float lip = smoothstep(.012, .004, abs(vB.y - 1.6)) * smoothstep(.034, .022, abs(vB.x)) * front; c = mix(c, c * vec3(.62, .4, .38), lip); float ey = exp(-(pow(abs(vB.x) - .032, 2.) + pow(vB.y - 1.673, 2.)) * 2600.) * front; c = mix(c, c * vec3(.26, .17, .19), min(1., ey * 1.5)); c *= 1. - .3 * smoothstep(.028, .05, abs(vB.x)) * smoothstep(1.64, 1.6, vB.y) * front; }
        // dried blood: from the mouth down the front, over the hands, and in patches
        float bl = 0.; if (fK.w > .01) { float dr = smoothstep(.06, .0, abs(vB.x) - .012 - .05 * smoothstep(1.6, 1.25, vB.y) * g2.r) * smoothstep(1.02 + .3 * (1. - fK.w), 1.45, vB.y) * step(vB.y, 1.603) * front; bl = smoothstep(.56, .7, dr * (.42 + g2.r * .75) * (.6 + .5 * fK.w)); if (zn == 11 || zn == 0 && vB.y < 1.) bl = max(bl, smoothstep(1.18, .84, vB.y + (g.r - .5) * .5) * smoothstep(.45, .75, g2.r) * step(.45, fK.w)); bl = max(bl, smoothstep(.0, .04, g.r - 1.04 + fK.w * .25 - step(1.5, vB.y) * .16) * step(.2, vB.y)); }
        for (int k = 0; k < 2; k++) { vec4 w = k == 0 ? fA : fC; if (w.w > .001) { float d = length((vB - w.xyz) * vec3(1., .8, 1.)) / w.w * (.62 + g2.r * .8); if (d < 1.) { bl = max(bl, smoothstep(1., .8, d)); if (d < .45) { c = mix(flesh, vec3(.02, .004, .004), smoothstep(.3, .1, d)); bl *= .15; gR = .3; } } } }
        if (zn != 5 && zn != 13 && zn != 7) { c = mix(c, vec3(.075, .0075, .005) * (.6 + g2.b * .8), bl * .88); gR = mix(gR, .42, bl); }
        c = mix(c, vec3(.27, .2, .13) * (.6 + .6 * g.b), smoothstep(.62, .0, vB.y) * .5 * smoothstep(.25, .65, g.b)); // street dust up the legs
        if (zn == 5) { c = vec3(.46, .43, .35); gR = .25; gE = vec3(.62, .55, .34) * uEye * fL.z; } else if (zn == 13) { c = fL.z > .1 ? vec3(.12, .12, .1) : vec3(.05, .03, .02); gR = .2; gE = vec3(.2, .18, .1) * uEye * fL.z; } else if (zn == 6) { c = vec3(.05, .006, .006); gR = .4; } else if (zn == 7) { c = vec3(.5, .44, .3) * (.6 + g2.b * .5); gR = .4; }
        if (uWet > .01) { c *= 1. - .3 * uWet; gR = mix(gR, .38, uWet * .75); }
        diffuseColor.rgb = c;`);
      f = f.replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gR;');
      if (Q.bump) f = f.replace('#include <normal_fragment_maps>', '{ vec3 sx = dFdx(vViewPosition), sy = dFdy(vViewPosition), R1 = cross(sy, normal), R2 = cross(normal, sx); float det = dot(sx, R1) * faceDirection, k = .011 * smoothstep(12., 4., length(vViewPosition)); normal = normalize(abs(det) * normal + sign(det) * (dFdx(gH) * R1 + dFdy(gH) * R2) * k); }');
      f = f.replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse *= vZ.y; reflectedLight.directDiffuse *= .4 + .6 * vZ.y;');
      // a thin edge of sky light keeps them readable against a low sun
      f = f.replace('#include <opaque_fragment>', '{ float e = 1. - abs(dot(normal, normalize(vViewPosition))); outgoingLight += (diffuseColor.rgb * .75 + .035) * uRim.rgb * (uRim.w + e * e * e * 1.25) * vZ.y + gE; }\n#include <opaque_fragment>');
      s.fragmentShader = f;
    });
  },
  begin() { this.n = 0; this.cn = [0, 0, 0]; this.sh.k = 0; const d = dir(); this.fx = d.x; this.fz = d.z; },
  // rotation YXZ about a joint, chained to its parent
  joint(b, rx, ry, rz) {
    const o = this.M[b], p = PARENT[b] < 0 ? this.R0 : this.M[PARENT[b]], J = JOINT[b], K = PARENT[b] < 0 ? [0, 0, 0] : JOINT[PARENT[b]], x = J[0] - K[0], y = J[1] - K[1], z = J[2] - K[2], a = Math.cos(rx), s = Math.sin(rx), c = Math.cos(ry), d = Math.sin(ry), e = Math.cos(rz), f = Math.sin(rz);
    const m0 = c * e + d * f * s, m1 = d * e * s - c * f, m2 = a * d, m4 = a * f, m5 = a * e, m6 = -s, m8 = c * f * s - d * e, m9 = d * f + c * e * s, m10 = a * c;
    for (let r = 0; r < 12; r += 4) { const A = p[r], B = p[r + 1], C = p[r + 2]; o[r] = A * m0 + B * m4 + C * m8; o[r + 1] = A * m1 + B * m5 + C * m9; o[r + 2] = A * m2 + B * m6 + C * m10; o[r + 3] = b ? A * x + B * y + C * z + p[r + 3] : p[r + 3]; }
  },
  add(z, d, seen = true) {
    const row = this.n; if (row >= this.cap) return; this.n++; const p = z.p, R = this.R0, s = z.s, D = this.data, o = row * this.W * 4, cy = Math.cos(z.yaw), sy = Math.sin(z.yaw), cp = Math.cos(p.pitch), sp = Math.sin(p.pitch);
    // root sits at the hips; the whole body tips about its feet when it falls
    const L = p.hip, back = sp * L * .93, hx = z.x + sy * back + cy * (p.side || 0), hz = z.z + cy * back - sy * (p.side || 0);
    R[0] = cy * s; R[1] = sy * sp * s; R[2] = sy * cp * s; R[3] = hx; R[4] = 0; R[5] = cp * s; R[6] = -sp * s; R[7] = z.y + Math.max(.105, L * cp) * s + (p.up || 0); R[8] = -sy * s; R[9] = cy * sp * s; R[10] = cy * cp * s; R[11] = hz;
    this.joint(0, p.hx, p.hy, p.hz + (p.roll || 0)); this.joint(1, p.sx, p.sy, p.sz); this.joint(2, p.nx, p.ny, p.nz); this.joint(3, -p.jaw, 0, 0);
    for (const k of [0, 1]) { const q = k ? 1 : -1; this.joint(BN.AU[k], p.ax[k], p.ay[k] * q, p.az[k] * q); this.joint(BN.AF[k], p.fx[k], 0, 0); this.joint(BN.AH[k], p.wx[k], 0, 0); this.joint(BN.LU[k], p.lx[k], 0, p.lz[k] * q); this.joint(BN.LL[k], p.kx[k], 0, 0); this.joint(BN.FT[k], p.tx[k], p.ty[k] * -q, 0); }
    for (let b = 0; b < 16; b++) { const m = this.M[b], J = JOINT[b]; for (let r = 0; r < 3; r++) { const i = o + (b * 3 + r) * 4, a = m[r * 4], c = m[r * 4 + 1], e = m[r * 4 + 2]; D[i] = a; D[i + 1] = c; D[i + 2] = e; D[i + 3] = m[r * 4 + 3] - a * J[0] - c * J[1] - e * J[2]; } }
    D.set(z.look, o + 48 * 4); const hm = this.M[2]; z.hp3 ||= [0, 0, 0]; for (let r = 0; r < 3; r++) z.hp3[r] = hm[r * 4 + 1] * .16 - hm[r * 4 + 2] * .02 + hm[r * 4 + 3]; const sm = this.M[1]; z.cp3 ||= [0, 0, 0]; for (let r = 0; r < 3; r++) z.cp3[r] = sm[r * 4 + 1] * .27 + sm[r * 4 + 3];
    const dx = z.x - cam.position.x, dz = z.z - cam.position.z, l = d < Q.lod[0] ? 0 : d < Q.lod[1] ? 1 : 2; if (seen && (d < 3 || (dx * this.fx + dz * this.fz) > d * .1 - 2 || P.car)) this.lods[l].geometry.attributes.aRow.array[this.cn[l]++] = row; if (d < Q.shp) this.sh.geometry.attributes.aRow.array[this.sh.k++] = row;
    if (d < 45) { const k = Math.max(.105, L * cp) / .94; if (z.dead) { FX.blob(hx, z.y, hz, .42, .95, z.yaw, .55 * Math.min(1, z.dt * 1.4)); if (z.dt > .6 && d < 40) { const r = Math.min(.75, (z.dt - .6) * .11) * (z.bleedR || 1); FX.blob(z.cp3[0], z.y, z.cp3[2], r, r * .85, z.ph0 * 9, .9, 1 + z.ph0 * 5); } } else FX.blob(hx, z.y, hz, .52, .46, z.yaw, .62); }
  },
  end() { for (let l = 0; l < 3; l++) { const g = this.lods[l].geometry; g.instanceCount = this.cn[l]; g.attributes.aRow.needsUpdate = true; this.lods[l].visible = this.cn[l] > 0; } this.sh.geometry.attributes.aRow.needsUpdate = true; this.sh.visible = this.sh.k > 0; if (this.n) this.tex.needsUpdate = true; },
};

// ---------- who they were ----------
const SHIRT = [0x7f9099, 0xa8634c, 0x8d9470, 0xb5ae9a, 0x5a6384, 0xc08f50, 0x77726c, 0xa3b3ae, 0x8c4038, 0x4f7272, 0xc7b48a, 0x6d5a74], PANT = [0x44546a, 0x5a5044, 0x686a58, 0x3c4048, 0x7c705c, 0x54606e], SKIN = [0xa7b08c, 0xb8ad90, 0x98a488, 0xb09c88, 0x8a8068, 0x7d8a78, 0xb4a49c], HAIR = [0x1c1713, 0x3b2a1c, 0x6b5238, 0x8a857c, 0x2a2220], JACK = [0x5a4636, 0x3f4a56, 0x6e6a4c, 0x7a3a2c, 0x47433e, 0x35503f];
const pick = (a) => a[Math.random() * a.length | 0], rgb = (h, v = 1) => { const c = hex(h); return [c[0] * v, c[1] * v, c[2] * v]; };
const pose = () => ({ pitch: 0, hip: .94, side: 0, up: 0, roll: 0, hx: 0, hy: 0, hz: 0, sx: 0, sy: 0, sz: 0, nx: 0, ny: 0, nz: 0, jaw: 0, ax: [0, 0], ay: [0, 0], az: [.1, .1], fx: [.2, .2], wx: [0, 0], lx: [0, 0], lz: [.03, .03], kx: [0, 0], tx: [0, 0], ty: [.12, .12] });
function dress(z) {
  const R = Math.random, tab = z.tab, mil = tab === 'mil', cop = tab === 'cop', med = tab === 'med', live = z.raider, k = new Float32Array(48), put = (i, a, w) => { k.set(a, i * 4); k[i * 4 + 3] = w; }; let m = 0; const on = (...p) => { for (const q of p) m |= 1 << q; }, woman = !mil && !live && R() < .42, sleeve = R() < .5 ? .885 : 1.27 + R() * .05;
  let shirt = rgb(pick(SHIRT), .95 + R() * .25), pants = rgb(pick(PANT), .9 + R() * .3), sl = sleeve, pat = R() < .5 ? 0 : 1 + (R() * 4 | 0), py = [0, 0], torn = .08 + R() * R() * .52, blood = .25 + R() * .7, skin = rgb(pick(SKIN), .85 + R() * .25), jacket = rgb(pick(JACK), 1 + R() * .3), hair = rgb(pick(HAIR));
  if (live) { shirt = rgb(pick([0x4c4a42, 0x5d5140, 0x3c4a46])); pants = rgb(pick([0x3f3d36, 0x4a4334])); skin = rgb(pick([0xc89a78, 0x9a6b4c, 0x6f4a35])); torn = .12; blood = 0; sl = .885; pat = 0; on(PT.gun, PT.pack, PT.mask); if (R() < .5) on(PT.vest); else on(PT.jacket); on(R() < .5 ? PT.cap : PT.hood); if (R() < .5) jacket = rgb(0x7a2c20); }
  else if (mil) { shirt = rgb(0x767a58, 1.1); pants = rgb(0x666a4e); on(PT.vest); if (R() < .6) on(PT.helmet); else on(PT.shorthair); if (R() < .3) on(PT.pack); sl = .885; pat = 0; }
  else if (cop) { shirt = rgb(0x34466c, 1.1); pants = rgb(0x2b3348); jacket = rgb(0x222c44); if (R() < .6) on(PT.vest); on(R() < .4 ? PT.cap : PT.shorthair); pat = 0; sl = R() < .5 ? .885 : 1.27; }
  else if (med) { shirt = pants = rgb(pick([0x7fb0ac, 0x86a4c4, 0xb9c4c0])); if (R() < .45) { on(PT.skirt); py = [.96, .96]; } pat = 0; sl = 1.27; on(woman ? PT.longhair : PT.shorthair); }
  else { if (R() < .3) on(PT.jacket); const h = R(); if (woman) on(h < .75 ? PT.longhair : PT.shorthair); else if (h < .16 && m & 1 << PT.jacket) on(PT.hood); else if (h < .3) on(PT.cap); else if (h < .82) on(PT.shorthair); if (!woman && R() < .28) on(PT.beard); if (woman && R() < .3) { on(PT.skirt); py = [.96, .96]; } else { const r = R(); if (r < .16) py = [.5, .5]; else if (r < .42) py[R() * 2 | 0] = .28 + R() * .3; } }
  if (!(m & 1 << PT.skirt) && !(m & 1 << PT.vest) && R() < .72) on(PT.hem); if (sl > 1.2 && !(m & 1 << PT.jacket)) on(PT.sleeve);
  const big = !mil && !live && R() < .26, g = big ? .9 + R() * 1.1 : R() * .75 - .1;
  put(0, shirt, m); put(1, pants, sl); put(2, skin, blood); put(3, hair, torn); k.set([g, big ? .55 + R() * .6 : R() * .15, woman ? .5 + R() * .4 : 0, R() * 10], 16); k.set([py[0], py[1], live ? 0 : .6 + R() * .5, 0], 28); put(8, jacket, pat); z.look = k; z.wn = 0;
  // how this one moves
  const G = R(); z.g = { kind: live ? 9 : z.run ? 5 : G < .24 ? 0 : G < .44 ? 1 : G < .64 ? 2 : G < .82 ? 3 : 4, leg: R() < .5 ? 0 : 1, hunch: .1 + R() * .3, tilt: (R() - .5) * .7, arm: R() * 5 | 0, wide: .02 + R() * .2, tempo: .9 + R() * .2, jit: R() * 9, turn: (R() - .5) * .5 };
  z.f = [0, 0, 0, 0, 0, 0, 0, 0]; z.ph0 = R() + .01;
}

// ---------- movement ----------
const TH = .41, SH = .405;
function stand(p, crouch = 0) { let h = 0; for (const s of [0, 1]) { const a = p.lx[s] + p.hx, b = a + p.kx[s]; h = Math.max(h, TH * Math.cos(a) + SH * Math.cos(b)); } p.hip = h + .085 + .035 - crouch; for (const s of [0, 1]) { const b = p.lx[s] + p.kx[s] + p.hx; p.tx[s] = clamp(-b, -.75, .6); } }
function animate(z, dt) {
  const p = z.p, g = z.g, ph = z.ph + g.jit, ch = z.am, v = z.spd, k = Math.min(1, v / (z.run ? 2 : 1.1)), fast = z.run ? smooth(2.2, 4, v) : 0, F = z.f;
  // springs that take up hits: pitch, roll and twist of the chest, then the head
  for (let i = 0; i < 8; i += 2) { const K = i < 6 ? 95 : 150, C = i < 6 ? 11 : 13; F[i + 1] += (-K * F[i] - C * F[i + 1]) * dt; F[i] = clamp(F[i] + F[i + 1] * dt, -1.2, 1.2); } z.buck = Math.max(0, (z.buck || 0) - dt * 1.5);
  // steps are matched to ground speed, so feet plant instead of skating
  const A0 = lerp(g.kind === 3 ? .3 : .36, .8, fast) * k, w = z.walk, bad = g.leg; let s, c;
  for (const i of [0, 1]) { const q = w + (i ? Math.PI : 0); s = Math.sin(q); c = Math.cos(q); let A = A0, kn = lerp(.75, 1.7, fast) * Math.max(0, c) * k + .07 + .12 * ch; let hip = s * A + .05 + kn * .25, out = .04;
    if (i === bad && !fast) { if (g.kind === 0) { hip = s * A * .7 - .06; kn = .03; out = .1 + .1 * Math.max(0, c) * k; } else if (g.kind === 2) { kn += .3; hip += .12; } } if (z.buck && i === z.bl) { kn += z.buck * 1.3; hip += z.buck * .65; } p.lx[i] = hip; p.kx[i] = -kn; p.lz[i] = out; }
  s = Math.sin(w); c = Math.cos(w); const slow = 1 - fast, idle = 1 - k, br = Math.sin(ph * 1.5) * .02, lurch = Math.sin(ph * .7), low = z.asleep ? 1 : 0;
  p.hx = -.05 - fast * .1; p.hy = s * .12 * k; p.hz = (g.kind === 0 ? (bad ? -1 : 1) * .07 * (.5 + c * .5) * k : 0) + s * .03 * k; p.side = (g.kind === 2 ? .07 : .03) * Math.sin(w) * k * slow + lurch * .015 * idle;
  p.sx = -(g.hunch * (.7 + low * .7) + .1 + ch * .14 + fast * .06) + br; p.sy = -s * (.16 + fast * .12) * k + g.turn * .35 * slow; p.sz = (g.kind === 0 ? (bad ? 1 : -1) * .12 * c * k : g.kind === 2 ? .16 * Math.sin(w + .8) * k : .05 * s * k) + lurch * .05 * slow;
  p.nx = -p.sx * .75 - p.hx * .6 - .06 + ch * .16 - low * .75 + Math.sin(ph * .9) * .08 * (1 - ch * .5); p.ny = Math.sin(ph * .37) * .45 * (1 - ch) - p.sy * .6; p.nz = g.tilt * (1 - ch * .35) + Math.sin(ph * .53) * .12;
  if (g.kind === 4 || g.kind === 5) { const t = Math.sin(ph * 5.1) * Math.sin(ph * 1.7) * Math.sin(ph * .9); if (Math.abs(t) > .55) { p.nz += t * .5; p.sy += t * .15; } }
  p.jaw = .12 + .1 * Math.max(0, Math.sin(ph * 1.1)) + ch * .16 + z.mouth; z.mouth = Math.max(0, (z.mouth || 0) - dt * .9);
  // arms: dangling when calm, each reaching in its own way when it has seen you
  const sw = z.swing > 0 ? Math.sin((1 - z.swing / .45) * Math.PI) : 0, wn = z.swing > .25 ? smooth(.45, .3, z.swing) : 0;
  for (const i of [0, 1]) { const q = i ? 1 : -1, sg = i ? -s : s, st = g.arm, lead = i === g.leg; let ax = -.05 + sg * (.22 + fast * .5) * k + br * 2 - p.sx * .8, fx = .22 + (lead ? .25 : 0), az = .05 + g.wide * .3, wx = .1, ay = 0; let rx = 1.18, rf = .35, rz = g.wide, ry = 0;
    if (st === 1 && !lead) { rx = .25; rf = .3; } else if (st === 2) { rx = .9; rf = .95; rz = g.wide + .15; } else if (st === 3) { rx = lead ? 1.45 : .75; rf = lead ? .15 : .9; } else if (st === 4) { rx = .55; rf = .7; rz = .55; } if (fast) { rx = lerp(rx, .7 + sg * .75, .6); rf = lerp(rf, 1.1, .5); }
    ax = lerp(ax, rx - p.sx * .5 + Math.sin(ph * 2.3 + i * 2) * .09, ch); fx = lerp(fx, rf + Math.sin(ph * 1.9 + i) * .07, ch); az = lerp(az, rz, ch); wx = lerp(wx, .25, ch); ax += sw * .55 - wn * .3; fx = lerp(fx, .12, sw) + wn * .5; az += wn * .25 - sw * .08; ay = -sw * .25; p.ax[i] = ax + F[0] * .6; p.fx[i] = fx; p.az[i] = az + Math.abs(F[2]) * .35; p.ay[i] = ay; p.wx[i] = wx; }
  p.sx -= sw * .3; p.nx += sw * .2 - (z.swing > 0 ? .05 : 0); p.jaw += sw * .3; p.sx += F[0]; p.sz += F[2]; p.sy += F[4]; p.nx += F[6] + F[0] * .4; p.nz += F[2] * .5; p.jaw = clamp(p.jaw, 0, .55); p.ty[bad] = g.kind === 0 ? .5 : .15;
  p.pitch = 0; p.up = fast * Math.abs(c) * .05; stand(p, z.buck * .05 + low * .0);
}
const PK = ['hip', 'side', 'up', 'hx', 'hy', 'hz', 'sx', 'sy', 'sz', 'nx', 'ny', 'nz', 'jaw'], PA = ['ax', 'ay', 'az', 'fx', 'wx', 'lx', 'lz', 'kx', 'tx', 'ty'];
// falling: knees go, or straight over, or the run carries them down
function collapse(z, dt) {
  const p = z.p, t = z.dt; if (!z.p0) { z.p0 = JSON.parse(JSON.stringify(p)); z.die = z.headshot ? (Math.random() < .5 ? 0 : 1) : z.spd > 3 ? 2 : Math.random() < .55 ? 1 : 0; const R = Math.random; z.end = { ax: [R() * 1.4 - .3, R() * 1.4 - .3], az: [.35 + R() * .9, .35 + R() * .9], fx: [.2 + R() * 1, .2 + R() * 1], lz: [.08 + R() * .3, .08 + R() * .25], kx: [R() < .4 ? -.9 - R() * .5 : -.12, -.1 - R() * .3], roll: (R() - .5) * .35, ny: (R() - .5) * 1.5, sz: (R() - .5) * .35 }; z.sl = z.spd; }
  const o = z.p0, e = z.end, bk = z.dir > 0 ? 1 : -1, crumple = z.die === 1, T0 = crumple ? .34 : 0, T1 = crumple ? .92 : z.die === 2 ? .5 : .68; if (t > T1 + 1) return;
  const f = clamp((t - T0) / (T1 - T0), 0, 1), fall = f * f * (z.die === 2 ? 1.4 - .4 * f : 1), kn = crumple ? smooth(0, T0 + .08, t) : smooth(0, .3, t) * .35, lie = smooth(.45, 1, f), b = t > T1 ? Math.exp(-(t - T1) * 9) * Math.sin((t - T1) * 26) * .05 : 0, bl = smooth(0, .25, t);
  const tg = { hip: 0, side: 0, up: Math.abs(b) * .5, hx: 0, hy: 0, hz: 0, sx: -bk * (1 - lie) * .35 * (crumple ? -1 : 1) + bk * .02, sy: 0, sz: e.sz * lie, nx: (1 - lie) * (bk > 0 ? -.5 : .4) + b, ny: e.ny * lie, nz: e.sz, jaw: .32 }; for (const k of PK) if (k !== 'hip') p[k] = lerp(o[k], tg[k], bl); p.roll = e.roll * lie; p.pitch = bk * (1.5 * fall + b); 
  for (const i of [0, 1]) { const up = Math.sin(f * Math.PI) * .9; p.ax[i] = lerp(o.ax[i], lerp(bk > 0 ? up * 1.4 : up, bk > 0 ? -.06 : e.ax[i] * .1 - .04, lie), bl); p.az[i] = lerp(o.az[i], e.az[i], Math.max(lie, bl * .4)); p.fx[i] = lerp(o.fx[i], bk > 0 ? e.fx[i] * .25 : .1, bl); p.wx[i] = lerp(o.wx[i], .2, bl); p.ay[i] = 0; const K = kn * (1 - lie); p.kx[i] = lerp(o.kx[i], lerp(-1.75 * K - .1, bk > 0 ? e.kx[i] * .6 : -.1, lie), bl); p.lx[i] = lerp(o.lx[i], lerp(.75 * K, bk > 0 ? -e.kx[i] * .38 : 0, lie), bl); p.lz[i] = lerp(o.lz[i], e.lz[i], lie); p.tx[i] = lerp(o.tx[i], lerp(.4 * K, bk > 0 ? -.3 : -1.0, lie), bl); p.ty[i] = lerp(o.ty[i], .5, lie); }
  let h = 0; for (const s of [0, 1]) h = Math.max(h, TH * Math.cos(p.lx[s]) + SH * Math.cos(p.lx[s] + p.kx[s])); p.hip = lerp(o.hip, h + .12, bl);
  if (z.sl > .1) { z.sl *= Math.exp(-dt * 5); const s = { x: z.x - Math.sin(z.yaw) * z.sl * dt, z: z.z - Math.cos(z.yaw) * z.sl * dt }; if (!City.collide(s, .3, z.y + .4, z.y + 1)) { z.x = s.x; z.z = s.z; } }
}
// a hit knocks the part that was struck, in the direction of the blow, and leaves a mark
function flinch(z, dmg, hx, hz, head, leg) {
  const m = clamp(dmg / 60, .35, 1.8), a = Math.atan2(-hx, -hz) - z.yaw, fw = Math.cos(a), sd = Math.sin(a), F = z.f; F[1] -= fw * m * 5.5; F[3] += sd * m * 5; F[5] += (Math.random() - .5) * m * 9; z.mouth = .35; if (head) F[7] -= fw * m * 13; if (leg) { z.buck = 1; z.bl = Math.random() < .5 ? 0 : 1; }
  const front = fw < 0 ? -1 : 1, i = (z.wn++ % 2 ? 24 : 20), w = head ? [(Math.random() - .5) * .07, 1.62 + Math.random() * .09, front * .09, .05 + m * .02] : leg ? [z.bl ? .095 : -.095, .35 + Math.random() * .35, front * .06, .07] : [(Math.random() - .5) * .2, 1.14 + Math.random() * .24, front * .11, .06 + m * .03]; z.look.set(w, i);
}
function aimPose(z, dt, v, st, py, d) { const p = z.p, w = z.walk, k = Math.min(1, v / 2.2), F = z.f; for (let i = 0; i < 8; i += 2) { F[i + 1] += (-110 * F[i] - 13 * F[i + 1]) * dt; F[i] = clamp(F[i] + F[i + 1] * dt, -1, 1); } for (const i of [0, 1]) { const q = w + (i ? Math.PI : 0), s = Math.sin(q), c = Math.cos(q); p.lx[i] = s * .5 * k + .16 + (i ? -.12 : .1) * (1 - k); p.kx[i] = -(Math.max(0, c) * 1.1 * k + .28); p.lz[i] = .08 + .06 * (1 - k); p.ty[i] = .2; }
  const a = clamp(Math.atan2(py - z.y - 1.35, Math.max(d, 1)), -.6, .6) * (z.aware > 0 ? 1 : 0), rd = z.aware > 0 ? 0 : .55; p.hx = -.08; p.hy = -.35; p.hz = 0; p.side = 0; p.sx = -.12 + F[0] + a * .5; p.sy = .1 + F[4]; p.sz = F[2]; p.nx = .1 + a * .4 + F[6]; p.ny = .25; p.nz = -.12; p.jaw = .02; const kick = (z.kick = Math.max(0, (z.kick || 0) - dt * 7)) * .12;
  p.ax = [1.02 - rd * .5 + a * .5, .38 - rd * .3 + a * .5 - kick]; p.ay = [.45, .1]; p.az = [-.28, .3]; p.fx = [.62, 1.12 + kick]; p.wx[0] = .1; p.wx[1] = 1.5708 - (p.ax[1] + p.fx[1] + p.sx + p.hx) + a - rd * .7; p.pitch = 0; p.up = 0; stand(p); }
