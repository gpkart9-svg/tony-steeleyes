// The physics. No drawing in here, so the same code runs the game, Claude's laps and the tests.
import { at, laneOff, wrap } from './track.js';
export const G = 150, STEP = 1 / 240;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, hyp = Math.hypot, fr = {}, f2 = {};
export function rng(seed) { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// stats 1 to 5: top speed, punch, grip, forgiveness
export function spec(stats, opt = {}) {
  const [sp, pu, gr, fo] = stats, mg = opt.magnets ?? 1; // magnets: 0 none, 1 stock, 2 strong
  return { Vm: 96 + 4.5 * sp, A: 128 + 13 * pu, B0: 34, B: 190 + 12 * gr, mu: .98 + .035 * gr, mag: [0, 62, 120][mg], damp: 5.4 + .9 * fo, len: 4.6, max: 1.06 + .05 * fo };
}
export function newCar(T, side, sp, i) { return { i, side, side0: side, sp, s: T.L - 7, lap: -1, dist: -7, v: 0, th: 0, w: 0, trig: 0, trigM: 0, mode: 'run', t: 0, offs: 0, laps: [], lapT: 0, best: 0, vmax: 0, load: 0, wheel: 0, d: 0, psi: 0, phi: 0, steer: 0, ev: [], done: false, slip: 0 }; }

const capAt = (sp, f, v, mag = 1) => { const N = G * f.uy + sp.mag * mag + v * v * f.kv; return { N, cap: sp.mu * Math.max(0, N) }; };
export function motor(sp, v, tr) { const r = v / sp.Vm; if (tr >= r) return sp.A * (tr - r) * 1.55; const lift = r - tr; return -(sp.B * lift + sp.B0 * clamp(lift * 5, 0, 1)); }

/* ---------- corner help ----------
   0 off. 1 safety catch: does nothing until you are truly too fast, then brakes hard and costs you time. 2 full: eases every corner for you. */
export const SAVE = { hold: .45, to: .42, at: 1.2, th: .58 };
// too slow for the loop ahead, or already inside one: keep your foot in
const loopRun = (T, c) => { const k = T.wide ? 1.5 : 1; return c.v < (T.wide ? 72 : 54) && T.loops.some(l => c.s > l[0] - 24 * k && c.s < l[1]); };
export function assist(T, c, dt) {
  const G = c.guard; if (!G || !c.aid || c.mode !== 'run') { c.save = false; return c.trig; } const V = G[c.side > 0 || T.free ? 0 : 1], i = wrap(c.s + c.v * .03, T.L) / T.ds | 0, vt = V[Math.min(i, T.n - 1)];
  if (loopRun(T, c)) { c.save = false; return Math.max(c.trig, .7); } // never lift on the way into a loop
  if (c.aid === 2) { c.save = c.v > vt * .80; return c.save ? 0 : Math.min(c.trig, c.v > vt * .76 ? c.v / c.sp.Vm : 1); }
c.saveT = (c.saveT || 0) + dt; if (!c.save && (c.v > vt * SAVE.at || Math.abs(c.th) > SAVE.th)) { c.save = true; c.saveT = 0; c.saves = (c.saves || 0) + 1; } else if (c.save && c.saveT > SAVE.hold && c.v < vt * SAVE.to && Math.abs(c.th) < .3) c.save = false; return c.save ? 0 : c.trig;
}
/* ---------- slot mode ---------- */
export function stepSlot(T, c, dt, grip = 1) {
  if (c.mode !== 'run') return stepOff(T, c, dt);
  const f = at(T, c.s, fr), sp = c.sp, o = laneOff(f, c.side), q = 1 - f.k * o, k = f.k / Math.max(.2, q);
  const tail = clamp(Math.abs(c.th) / .55, 0, 1), { N, cap: C0 } = capAt(sp, f, c.v, 1 - tail * tail * .8), cap = C0 * grip;
  c.trigM += (assist(T, c, dt) - c.trigM) * Math.min(1, dt * 40);
  let a = motor(sp, c.v, c.trigM); const tract = cap * .95; a = clamp(a, -tract, tract);
  const D = c.v * c.v * k - G * f.ly, aD = Math.abs(D), lat = Math.sqrt(Math.max(cap * cap * .12, cap * cap - (a * .45) ** 2));
  c.load = aD / Math.max(1, lat); c.D = D;
  // the guide pin holds the nose, the tail does what it likes
  const sg = Math.sign(D) || 1; let al;
  if (aD < lat) { const goal = sg * .085 * (aD / lat) ** 2; al = -150 * (c.th - goal) - 17 * c.w; }
  else al = sg * (aD - lat * .97) * .23 - sp.damp * c.w - 9 * c.th;
  c.w += al * dt; c.th += c.w * dt; c.slip = clamp((Math.abs(c.th) - .1) * 2.4, 0, 1);
  a -= G * f.ty; a -= c.slip * 135 * (c.v / 60); if (c.v < 1 && c.trigM < .04 && Math.abs(G * f.ty) < 30) { a = 0; c.v = 0; }
  c.v = Math.max(c.v < 3 && c.trigM > .05 ? 0 : -6, c.v + a * dt); const ds = c.v * dt / Math.max(.35, q); advance(T, c, ds, dt);
  if (N < -8) return deslot(T, c, 'fell'); if (Math.abs(c.th) > sp.max || aD > cap * 2.9) return deslot(T, c, 'spun');
}
function advance(T, c, ds, dt) {
  c.s += ds; c.dist += ds; c.wheel += c.v * dt; c.vmax = Math.max(c.vmax, c.v); c.lapT += dt;
  if (c.s >= T.L) { c.s -= T.L; if (T.flip && !T.free) c.side = -c.side; const over = c.s / Math.max(10, c.v); c.lap++; if (c.lap > 0) { const t = c.lapT - over; c.laps.push(t); c.new = !c.best || t < c.best; if (c.new) c.best = t; c.last = t; } c.lapT = over; c.ev.push('lap'); }
  else if (c.s < 0) { c.s += T.L; c.lap--; if (T.flip && !T.free) c.side = -c.side; }
}
export function deslot(T, c, why) {
  const f = at(T, c.s, f2), o = T.free ? c.d : laneOff(f, c.side), sg = Math.sign(c.D || f.k) || 1; c.mode = 'off'; c.t = 0; c.offs++; c.why = why; c.ev.push('off');
  const up = why === 'fell' ? -10 : 10 + c.v * .12; c.o = { x: f.px + f.lx * o, y: f.py + f.ly * o + .1, z: f.pz + f.lz * o, vx: f.tx * c.v * .82 + f.ux * up, vy: f.ty * c.v * .82 + f.uy * up, vz: f.tz * c.v * .82 + f.uz * up,
    yaw: Math.atan2(f.tx, f.tz) + c.th, wy: sg * (4 + Math.min(9, c.v * .09)), roll: 0, wr: why === 'fell' ? 5 : c.v > 74 ? sg * (c.v - 60) * .16 : 0, pitch: 0, hits: 0 };
}
function stepOff(T, c, dt) {
  const o = c.o; c.t += dt; c.v = Math.max(0, c.v - 160 * dt); c.lapT += dt; c.trigM = 0; c.load = 0; c.slip = 0;
  if (c.mode === 'off') {
    o.vy -= G * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.yaw += o.wy * dt; o.roll += o.wr * dt; const g = T.ground ? T.ground(o.x, o.z) : 0;
    if (o.y < g) { o.y = g; if (o.vy < -14) { o.hits++; c.ev.push('hit' + Math.min(9, -o.vy / 12 | 0)); o.vy *= -.32; o.wr *= .55; } else o.vy = 0; const q = Math.exp(-dt * 5.5); o.vx *= q; o.vz *= q; o.wy *= Math.exp(-dt * 4); }
    if (o.vy === 0 || c.t > .8) { const r = Math.round(o.roll / Math.PI) * Math.PI; o.wr *= Math.exp(-dt * 9); o.roll += (r - o.roll) * Math.min(1, dt * 9); }
    if (c.t > (T.quick ? 1 : 1.5)) { c.mode = 'hand'; c.t = 0; o.x0 = o.x; o.y0 = o.y; o.z0 = o.z; o.r0 = o.roll; o.yaw0 = o.yaw; }
  } else { // back in the slot: picked up, carried over, set down
    const f = at(T, c.s, f2), D = T.quick ? .7 : 1.1, t = clamp(c.t / D, 0, 1), e = t * t * (3 - 2 * t), l = T.free ? 0 : laneOff(f, c.side); if (T.loopAt && T.loopAt(c.s) != null) c.s = T.loopAt(c.s);
    o.x = o.x0 + (f.px + f.lx * l - o.x0) * e; o.z = o.z0 + (f.pz + f.lz * l - o.z0) * e; o.y = o.y0 + (f.py + f.ly * l - o.y0) * e + Math.sin(Math.PI * t) * 7; o.roll = o.r0 * (1 - e); let yw = Math.atan2(f.tx, f.tz) - o.yaw0; yw = Math.atan2(Math.sin(yw), Math.cos(yw)); o.yaw = o.yaw0 + yw * e;
    if (t >= 1) { c.mode = 'run'; c.v = 0; c.th = c.w = 0; c.d = 0; c.psi = c.phi = 0; c.ev.push('back'); }
  }
}
// two cars, one track: tails swat, crossovers bite
export function touch(T, a, b) {
  if (a.mode !== 'run' || b.mode !== 'run') return; let g = a.s - b.s; if (g > T.L / 2) g -= T.L; if (g < -T.L / 2) g += T.L; if (Math.abs(g) > 5) return;
  if (T.free) { const dd = a.d - b.d; if (Math.abs(dd) < 2.1 && Math.abs(g) < 4.4) { const px = 4.4 - Math.abs(g), pz = 2.1 - Math.abs(dd); if (pz * 2 < px) { const s = (Math.sign(dd) || 1) * pz * .5; a.d += s; b.d -= s; a.phi += s * .03; b.phi -= s * .03; } else { const s = Math.sign(g) || 1, dv = (a.v - b.v) * s; if (dv < 0) { const m = (a.v + b.v) / 2; a.v = m + s * 3; b.v = m - s * 3; } a.s = wrap(a.s + s * px * .25, T.L); b.s = wrap(b.s - s * px * .25, T.L); } hitEv(a, b, 3); } return; }
  const fa = at(T, a.s, fr), fb = at(T, b.s, f2), oa = laneOff(fa, a.side), ob = laneOff(fb, b.side), gap = Math.abs(oa - ob);
  if (gap < 2.15 && Math.abs(g) < 4.3) { // squeezed together: the one behind runs into the one in front
    const [f, r] = g > 0 ? [a, b] : [b, a], dv = r.v - f.v; if (gap < 1.7 || dv > 14) { if (dv > 0) { const m = (f.v + r.v) / 2; f.v = m + 3; r.v = Math.max(0, m - 8); if (Math.abs(g) < 3.6 && dv > 4) { const k = clamp(dv * .05, 0, 2.6) * (oa > ob ? 1 : -1); a.w += k; b.w -= k; } } if (!T.nudge) { r.s = wrap(r.s - .12, T.L); r.dist -= .12; } hitEv(a, b, clamp(dv / 10, 1, 9)); } return; }
  for (const [p, q, o1, o2, gg] of [[a, b, oa, ob, g], [b, a, ob, oa, -g]]) { // p's tail swings out into q
    const reach = 2.9 * Math.sin(Math.abs(p.th)), out = Math.sign(p.th) === Math.sign(o1 - o2); if (out && reach + 2 > gap && gg > .5 && gg < 4.8 && Math.abs(p.th) > .2) { q.w += Math.sign(p.th) * Math.abs(p.w) * .012; p.w *= .985; q.v *= .999; hitEv(a, b, 2); } }
}
const hitEv = (a, b, k) => { if (!(a.hitT > 0)) { a.ev.push('hit' + Math.round(k)); a.hitT = .25; } };

/* ---------- no-slot mode: steering, walls, the lot ---------- */
export function stepFree(T, c, dt, grip = 1) {
  if (c.mode !== 'run') return stepOff(T, c, dt);
  const f = at(T, c.s, fr), sp = c.sp, W = T.half - 1.15, q = Math.max(.25, 1 - f.k * c.d), loop = T.loop[f.i]; const { N, cap: C0 } = capAt(sp, f, c.v), cap = C0 * grip * 1.02;
  c.trigM += (assist(T, c, dt) - c.trigM) * Math.min(1, dt * 40); let a = motor(sp, c.v, c.trigM); if (c.brake) a = -sp.B * 1.15; a = clamp(a, -cap * .95, cap * .95) - G * f.ty;
  // steering: help follows the road for you, your thumb places the car
  const help = loop ? 1 : c.help ?? 1, vv = Math.max(c.v, 1), kMax = Math.min(1 / 6.2, cap * 1.12 / (vv * vv)); let kw;
  if (help > 0) { const tgt = -c.d * (loop ? .05 : 0) + c.steer * .62 * Math.min(1, 34 / vv + .22); kw = f.k / q * help + (tgt - c.psi) * (5.5 / Math.max(14, vv)) * 1.6 + c.steer * kMax * .25; } else kw = c.steer * kMax * 1.05;
  kw = clamp(kw, -kMax * 1.15, kMax * 1.15); const r = kw * vv; c.yr = (c.yr || 0) + (r - (c.yr || 0)) * Math.min(1, dt * 14);
  c.psi += (c.yr - f.k * c.v / q) * dt; let e = c.psi - c.phi; const need = e * 13, lim = cap / vv, turn = clamp(need, -lim, lim); c.load = Math.abs(c.v * c.yr) / Math.max(1, cap); c.phi += (turn - f.k * c.v / q) * dt; e = c.psi - c.phi; if (Math.abs(e) > .75) { c.psi = c.phi + Math.sign(e) * .75; c.yr *= .9; }
  c.slip = clamp((Math.abs(e) - .09) * 3, 0, 1); a -= c.slip * 58 * c.v / 60; c.th = e; c.D = c.v * c.v * f.k;
  c.v = Math.max(0, c.v + a * dt); c.d += c.v * Math.sin(c.phi) * dt;
  if (Math.abs(c.d) > W) { const s = Math.sign(c.d), hit = c.v * Math.sin(c.phi) * s; c.d = W * s; if (hit > 0) { c.phi *= -.18; c.psi = c.phi + (c.psi - c.phi) * .3; c.yr *= .4; c.v *= 1 - clamp(hit / 90, .004, .5); if (hit > 5 && !(c.hitT > 0)) { c.ev.push('hit' + Math.min(9, hit / 8 | 0)); c.hitT = .2; } } c.scrape = 1; } else c.scrape = 0;
  advance(T, c, c.v * Math.cos(c.phi) * dt / q, dt); if (N < -8) deslot(T, c, 'fell');
}

/* ---------- Claude ---------- */
// how fast can this car take each foot of its lane? Same grip sums the physics uses, then braking worked backwards.
export function plan(T, sp, side, m, line) {
  const n = T.n, V = new Float32Array(n), ds = T.ds; for (let i = 0; i < n; i++) { let k; if (line) k = line.k[i]; else { const o = side * T.c[i] * T.gap[i]; k = T.k[i] / Math.max(.2, 1 - T.k[i] * o); }
    const a = Math.abs(k), mu = sp.mu * m, bh = G * T.ly[i] * Math.sign(k), den = a - mu * T.kv[i]; const num = mu * (G * T.uy[i] + sp.mag) + bh; V[i] = den < 1e-4 ? sp.Vm : Math.min(sp.Vm, Math.sqrt(Math.max(0, num) / den)); if (T.kv[i] < 0) V[i] = Math.min(V[i], Math.sqrt((G * Math.max(.05, T.uy[i]) + sp.mag) * .82 / -T.kv[i])); }
  for (let q = 0; q < 2 * n; q++) { const i = 2 * n - 1 - q, a = i % n, b = (i + 1) % n, dec = Math.min(sp.B * V[b] / sp.Vm + sp.B0, sp.mu * (G + sp.mag) * .9) * .86 + G * T.ty[a]; V[a] = Math.min(V[a], Math.sqrt(V[b] * V[b] + 2 * Math.max(20, dec) * ds)); }
  return V;
}
export function raceLine(T) { // no-slot racing line: straighten the road as far as the walls allow
  const n = T.n, W = T.half - 1.9, d = new Float32Array(n), st = 3, w = i => (i % n + n) % n; for (let it = 0; it < 420; it++) for (let i = it % st; i < n; i += 1) { const a = w(i - st), b = w(i + st), c = w(i); if (T.loop[c]) { d[c] *= .8; continue; }
    const mx = (T.px[a] + T.lx[a] * d[a] + T.px[b] + T.lx[b] * d[b]) / 2, mz = (T.pz[a] + T.lz[a] * d[a] + T.pz[b] + T.lz[b] * d[b]) / 2, e = (mx - T.px[c]) * T.lx[c] + (mz - T.pz[c]) * T.lz[c]; d[c] = clamp(d[c] + (e - d[c]) * .6, -W, W); }
  const k = new Float32Array(n); for (let i = 0; i < n; i++) { const p = o => { const j = w(i + o); return [T.px[j] + T.lx[j] * d[j], T.pz[j] + T.lz[j] * d[j]]; }, a = p(-4), b = p(0), c = p(4), x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = c[0] - b[0], y2 = c[1] - b[1]; k[i] = T.loop[i] ? T.k[i] : -Math.atan2(x1 * y2 - y1 * x2, x1 * x2 + y1 * y2) / ((hyp(x1, y1) + hyp(x2, y2)) / 2); } return { d, k };
}
export const LEVELS = [{ id: 0, n: 'Sunday', m: .42, e: .05 }, { id: 1, n: 'Club', m: .52, e: .05 }, { id: 2, n: 'Race', m: .70, e: .05 }, { id: 3, n: 'No mercy', m: 1.02, e: .075 }, { id: 4, n: 'Match me', m: .55, e: .045, adapt: 1 }];
export class Driver {
  constructor(T, car, level, seed = 1) { this.T = T; this.c = car; this.lv = LEVELS[level]; this.m = this.lv.m; this.r = rng(seed); this.er = 0; this.erT = 0; this.t = 0; this.line = T.free ? raceLine(T) : null; this.re(); }
  re() { this.pm = this.m; this.V = T => 0; this.V = [1, -1].map(s => plan(this.T, this.c.sp, s, this.m, this.line)); }
  step(dt, other) { const c = this.c, T = this.T; this.t += dt; if (c.mode !== 'run') { c.trig = 0; return; } this.erT -= dt; if (this.erT < 0) { this.erT = .5 + this.r() * 1.1; this.goal = (this.r() + this.r() + this.r() - 1.5) * this.lv.e * 1.5; if (this.r() < .02 + .02 * this.lv.id) this.goal += .05; if (this.r() < .012) this.goal += .5; } this.er += (this.goal - this.er) * dt * 5;
    if (this.lv.adapt && other) { const gap = c.dist - other.dist; this.m = clamp(this.m - clamp((gap + 6) / 130, -1.6, 1) * dt * .05, .22, 1.0); if (Math.abs(this.m - this.pm) > .015) this.re(); }
    const V = this.V[c.side > 0 ? 0 : 1], q = wrap(c.s + c.v * .035, T.L) / T.ds | 0, vt = V[Math.min(q, T.n - 1)] * (1 + this.er); let tr = clamp(vt / c.sp.Vm + (vt - c.v) * .14, 0, 1); if (Math.abs(c.th) > .42) tr = Math.min(tr, .25); if (loopRun(T, c)) tr = 1; c.trig += (tr - c.trig) * Math.min(1, dt * 22);
    if (T.free) { const i = wrap(c.s + 5 + c.v * .1, T.L) / T.ds | 0; let g = this.line.d[Math.min(i, T.n - 1)]; if (other && other.mode === 'run') { let u = other.s - c.s; if (u > T.L / 2) u -= T.L; if (u < -T.L / 2) u += T.L; if (u > 0 && u < 14 && Math.abs(other.d - c.d) < 2.6) g = other.d > 0 ? other.d - 3 : other.d + 3; } const W = T.half - 1.6; g = clamp(g, -W, W); c.help = 1; c.steer = clamp((g - c.d) * .3 - c.phi * 1.6, -1, 1); } }
}

/* ---------- a race ---------- */
export class Race {
  constructor(T, { laps = 5, cars, human = [true, false], level = 1, free = false, solo = false, seed = 3, grip = 1 }) { this.T = T; T.free = free; this.laps = laps; this.grip = grip; this.cars = cars.slice(0, solo ? 1 : 2).map((sp, i) => newCar(T, i ? -1 : 1, sp, i)); if (free) this.cars.forEach((c, i) => { c.d = i ? -2.4 : 2.4; }); this.ai = this.cars.map((c, i) => human[i] ? null : new Driver(T, c, level, seed + i)); this.time = 0; this.live = false; this.acc = 0; this.over = false; this.loops();
  }
  help(i, aid) { const c = this.cars[i], T = this.T; if (aid != null) c.aid = aid; const line = T.free ? raceLine(T) : null; c.line = line; c.guard = line ? [plan(T, c.sp, 1, .94, line)] : [1, -1].map(q => plan(T, c.sp, q, 1.0)); }
  loops() { const T = this.T; T.loopAt = s => { for (const [a, b] of T.loops) if (s > a - 6 && s < b + 1) return wrap(a - 26 * (T.wide ? 1.7 : 1), T.L); return null; }; }
  step(dt) { this.acc += Math.min(dt, .1); const st = this.T.free ? stepFree : stepSlot; while (this.acc >= STEP) { this.acc -= STEP; if (this.live) this.time += STEP; for (const c of this.cars) { if (c.hitT > 0) c.hitT -= STEP; const d = this.ai[c.i]; if (this.live && !c.done) d && d.step(STEP, this.cars[1 - c.i]); else if (this.live) { c.trig = Math.min(.45, c.v / c.sp.Vm + .1) * (this.over ? .8 : 1); } if (!this.live) { continue; } st(this.T, c, STEP, this.grip);
        if (this.laps && !c.done && c.lap >= this.laps) { c.done = true; c.fin = this.time - c.s / Math.max(10, c.v); c.ev.push('fin'); if (!this.win) this.win = c; } } if (this.cars[1]) touch(this.T, this.cars[0], this.cars[1]); if (this.win && !this.over && (this.cars.every(c => c.done) || this.time - this.win.fin > 9)) this.over = true; } }
}
