/* Salt League Pocket: the rules, the physics and the brains. No drawing in here, so whole seasons can be played in a blink.
   Feet, seconds, degrees. Home plate is 0,0; +y is centre field; +x is the first-base side. */
(function (root) {
  'use strict';
  const { max, min, abs, hypot, sqrt, sin, cos, atan2, PI, exp, log, floor, round, sign } = Math, D2R = PI / 180;
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
  let R = Math.random;
  const seed = s => { let a = s >>> 0; R = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const gauss = () => { let u = 0; while (!u) u = R(); return sqrt(-2 * log(u)) * cos(2 * PI * R()); };
  const r5 = (v, k) => (v - 50) * k;

  /* pitches: how they move late (zone units), how hard they are to hit, how hard they are to place, how the ball comes off the bat */
  const PT = {
    FF: { n: 'Fastball', s: 'FAST', bx: .05, by: .14, wh: 0, cmd: 1, la: 4, max: .16, c: '#ff5a4a' },
    SI: { n: 'Sinker', s: 'SINK', bx: .24, by: -.26, wh: -.045, cmd: 1.05, la: -9, max: .26, c: '#ff9a3c' },
    FC: { n: 'Cutter', s: 'CUT', bx: -.26, by: .02, wh: .02, cmd: 1.05, la: 0, max: .24, c: '#ffd23f' },
    SL: { n: 'Slider', s: 'SLIDE', bx: -.52, by: -.20, wh: .10, cmd: 1.16, la: 2, max: .40, c: '#7ee0ff' },
    CU: { n: 'Curve', s: 'CURVE', bx: -.26, by: -.72, wh: .08, cmd: 1.24, la: -2, max: .44, c: '#8fa8ff' },
    CH: { n: 'Change', s: 'CHANGE', bx: .26, by: -.34, wh: .085, cmd: 1.12, la: -3, max: .28, c: '#8ff0a0' },
    KN: { n: 'Knuckler', s: 'KNUCK', bx: 0, by: -.10, wh: .09, cmd: 1.5, la: 1, max: .55, c: '#f0b0ff' },
    EP: { n: 'Damp One', s: 'DAMP', bx: .06, by: -.95, wh: .10, cmd: 1.3, la: 3, max: .40, c: '#e07ab0' }
  };
  const POS = ['P', 'C', '1B', '2B', '3B', 'SS', 'LF', 'CF', 'RF'], SPOT = [[0, 60], [0, -5], [62, 92], [36, 143], [-60, 96], [-37, 143], [-133, 256], [0, 315], [131, 254]];
  const BASE = [[0, 0], [63.6, 63.6], [0, 127.3], [-63.6, 63.6], [0, 0]];
  /* six parks: fence distance at -45, -22, 0, 22, 45 degrees, and its height at the same places */
  const PARKS = {
    MBM: { n: 'The Rock', d: [328, 372, 418, 372, 322], h: [10, 9, 12, 9, 10], hr: 1.0 }, PSM: { n: 'Chowder Field', d: [336, 376, 396, 370, 330], h: [8, 8, 8, 8, 8], hr: 1 },
    LOM: { n: 'The Launch Pad', d: [332, 378, 405, 380, 318], h: [8, 8, 8, 14, 20], hr: 1 }, NPT: { n: 'Low Tide Park', d: [330, 374, 402, 378, 334], h: [8, 8, 9, 8, 8], hr: 1 },
    SOS: { n: 'Half-Life Field', d: [325, 368, 400, 368, 325], h: [9, 9, 9, 9, 9], hr: 1 }, CBC: { n: 'Flower Field', d: [316, 366, 404, 382, 338], h: [16, 10, 8, 8, 8], hr: 1 }
  };
  const fenceAt = (pk, a) => { const k = clamp((a + 45) / 22.5, 0, 4), i = min(3, floor(k)), f = k - i, s = f * f * (3 - 2 * f); return { d: lerp(pk.d[i], pk.d[i + 1], s), h: lerp(pk.h[i], pk.h[i + 1], f) }; };

  /* ---------- the flight of a batted ball ---------- */
  const DT = 1 / 60;
  function flight(ev, la, sp, pk) {
    const v = ev * 1.4667, K = .00174, spin = la < 8 ? -.45 : la < 30 ? lerp(-.45, 1, (la - 8) / 22) : lerp(1, .5, min(1, (la - 30) / 35)), L = .00074 * spin, curve = sp / 45 * .00026;
    let x = sin(sp * D2R) * 1.5, y = cos(sp * D2R) * 1.5, z = 2.9, vx = v * cos(la * D2R) * sin(sp * D2R), vy = v * cos(la * D2R) * cos(sp * D2R), vz = v * sin(la * D2R);
    const P = [[x, y, z]]; let i1 = -1, wall = -1, hr = false, foul = null, roll = false, apex = z, hop = 0, gr = false, dist = 0;
    for (let i = 1; i < 60 * 11; i++) {
      if (!roll) {
        const s = hypot(vx, vy, vz), h = hypot(vx, vy) || 1; let ax = -K * s * vx, ay = -K * s * vy, az = -32.2 - K * s * vz;
        ax += -L * s * vz * vx / h; ay += -L * s * vz * vy / h; az += L * s * h; ax += curve * s * vy; ay += -curve * s * vx;
        vx += ax * DT; vy += ay * DT; vz += az * DT;
      } else { const s = hypot(vx, vy), q = max(0, s - (hypot(x, y) > 150 ? 15 : 12) * DT); vx *= q / (s || 1); vy *= q / (s || 1); }
      const ox = x, oy = y; x += vx * DT; y += vy * DT; z = roll ? 0 : z + vz * DT; apex = max(apex, z);
      const a = atan2(x, y) / D2R, r = hypot(x, y), fair = abs(a) <= 45;
      if (fair && !hr && r > 250) { const f = fenceAt(pk, a); if (r >= f.d - .6) { if (z > f.h) { if (i1 < 0) { hr = true; } else { gr = true; P.push([x, y, z]); break; } } else { if (wall < 0) wall = i; const nx = -sin(a * D2R), ny = -cos(a * D2R), vn = vx * nx + vy * ny; if (vn < 0) { vx -= 1.42 * vn * nx; vy -= 1.42 * vn * ny; vx *= .8; vy *= .8; } x = ox; y = oy; } } }
      else if (!fair && y > 0 && r > 90 && abs(x) - y > 62) { vx *= .2; vy *= .2; x = ox; y = oy; }
      if (z <= 0 && !roll) {
        z = 0; if (hr) { dist = r; P.push([x, y, 0]); if (i1 < 0) i1 = i; break; }
        if (i1 < 0) { i1 = i; dist = r; if (r > 92) foul = !fair; }
        const h = hypot(vx, vy), st = clamp(-vz / (h + 1), 0, 2); vz = -vz * .40; const keep = lerp(.86, .55, min(1, st)); vx *= keep; vy *= keep; hop++; if (vz < 5) { vz = 0; roll = true; }
      }
      if (foul === null && i1 >= 0 && r >= 92) foul = !fair;
      P.push([x, y, z]); if (roll && hypot(vx, vy) < .6) break;
    }
    if (hr) { foul = false; }
    if (foul === null) foul = abs(atan2(x, y) / D2R) > 45;
    if (i1 < 0) i1 = P.length - 1;
    return { P, i1, wall, hr, foul, gr, apex, dist, ev, la, sp, gb: la < 8 };
  }

  /* ---------- a game ---------- */
  const byId = {}; let TE = {};
  const setup = T => { TE = T; for (const t in T) for (const p of T[t].p) { byId[p.id] = p; p.tm = t; } };
  const sideOf = (bat, pit) => bat.b === 'S' ? (pit.t === 'R' ? 'L' : 'R') : bat.b;
  function defLineup(t, starter) {
    const P = TE[t].p, f = x => P.find(p => p.pos === x), bat = ['CF', '2B', '3B', '1B', 'DH', 'RF', 'LF', 'C', 'SS'].map(q => f(q)), sc = p => p.r[0] * .9 + p.r[2] * .7 + p.r[1] * .8;
    const lead = bat.slice().sort((a, b) => (b.r[2] + b.r[3] * .7 + b.r[0] * .6) - (a.r[2] + a.r[3] * .7 + a.r[0] * .6))[0], rest = bat.filter(p => p !== lead), pw = rest.slice().sort((a, b) => b.r[1] - a.r[1]).slice(0, 3), o = rest.filter(p => !pw.includes(p)).sort((a, b) => sc(b) - sc(a));
    const lu = [lead, o[0], ...pw.sort((a, b) => sc(b) - sc(a)), ...o.slice(1)].map(p => p.id);
    const fld = {}; for (const q of POS) if (q !== 'P') fld[q] = f(q).id; const sps = P.filter(p => p.pos === 'SP');
    return { lu, fld, dh: f('DH').id, p: sps[(starter || 0) % 3].id, bench: P.filter(p => p.pos === 'OF' || p.pos === 'IF').map(p => p.id), pen: P.filter(p => p.pos === 'RP').map(p => p.id) };
  }
  const zb = () => ({ PA: 0, AB: 0, H: 0, D: 0, T: 0, HR: 0, R: 0, RBI: 0, BB: 0, HBP: 0, SO: 0, SB: 0, CS: 0, SF: 0, E: 0 }), zp = () => ({ O: 0, H: 0, R: 0, ER: 0, BB: 0, SO: 0, HR: 0, NP: 0, BF: 0, W: 0, L: 0, SV: 0, G: 0, GS: 0 });
  function newGame(away, home, o = {}) {
    const g = { away, home, inns: o.inns || 9, inn: 1, top: true, outs: 0, balls: 0, strikes: 0, bases: [null, null, null], score: { [away]: 0, [home]: 0 }, hits: { [away]: 0, [home]: 0 }, err: { [away]: 0, [home]: 0 }, line: { [away]: [], [home]: [] }, T: { [away]: defLineup(away, o.sa), [home]: defLineup(home, o.sh) }, at: { [away]: 0, [home]: 0 }, b: {}, pi: {}, fat: {}, rec: {}, over: false, park: home, last: null, night: !!o.night, runInn: 0, resp: {}, lob: 0, seen: {} };
    for (const t of [away, home]) { const s = g.T[t].p; g.rec[t] = { p: s, lead: false }; pst(g, s).G++; pst(g, s).GS++; for (const id of g.T[t].lu) bst(g, id); }
    g.line[away].push(0); return g;
  }
  const bst = (g, id) => g.b[id] || (g.b[id] = zb()), pst = (g, id) => g.pi[id] || (g.pi[id] = zp());
  const bt = g => g.top ? g.away : g.home, ft = g => g.top ? g.home : g.away;
  const batter = g => byId[g.T[bt(g)].lu[g.at[bt(g)]]], pitcher = g => byId[g.T[ft(g)].p];
  const tired = (g, id) => { const p = byId[id], n = pst(g, id).NP, st = p.pit ? (p.pit[3] >= 40 ? 42 + p.pit[3] * .75 : 12 + p.pit[3] * .75) * max(.42, g.inns / 9) : 12; return clamp((n / st - .62) / .5, 0, 1.4); };
  const velo = (g, id, t) => { const p = byId[id], m = p.mix.find(q => q[0] === t); return m[1] - tired(g, id) * 3; };

  /* how far a pitch usually misses its spot, in halves of the plate. The same number drives the percentage on the box. */
  function sigma(g, id, t, ax, ay, soft) {
    const p = byId[id], d = max(abs(ax), abs(ay)); let s = .40 * (1 - r5(p.pit[2], .0105)) * PT[t].cmd * (1 + .40 * max(0, d - .35)) * (1 + tired(g, id) * .55);
    return s * (soft || 1);
  }
  const spotOdds = (g, id, t, ax, ay, soft) => { const s = sigma(g, id, t, ax, ay, soft), q = .50; return 1 - exp(-q * q / (2 * s * s)); };
  function makePitch(g, t, ax, ay, o = {}) {
    const id = g.T[ft(g)].p, p = byId[id], s = sigma(g, id, t, ax, ay, o.soft), arm = p.t === 'R' ? -1 : 1; // arm side, seen from the catcher
    let x = ax + gauss() * s, y = ay + gauss() * s; if (t === 'KN') { x += gauss() * .16; y += gauss() * .16; }
    const st = p.pit[1], v = velo(g, id, t) + gauss() * .8, k = .75 + st / 200;
    pst(g, id).NP++;
    return { t, v, x, y, ax, ay, bx: PT[t].bx * arm * k * -1, by: PT[t].by * k, stuff: st - tired(g, id) * 14, bend: 0, bmax: PT[t].max * (.6 + st / 125), side: sideOf(batter(g), p) };
  }
  const zoneOf = (x, y) => (y > .333 ? 0 : y > -.333 ? 1 : 2) * 3 + (x < -.333 ? 0 : x < .333 ? 1 : 2);
  const heat = (b, x, y) => { if (!b.r || max(abs(x), abs(y)) > 1.35) return 0; const z = zoneOf(x, y); return b.hot.includes(z) ? 1 : b.cold.includes(z) ? -1 : 0; };
  const inZone = p => max(abs(p.x) , abs(p.y)) <= 1.0;

  /* the pitcher's mind: hunts cold zones, wastes pitches when ahead, comes in when behind */
  function cpuPitch(g) {
    const p = pitcher(g), b = batter(g), B = g.balls, S = g.strikes, side = sideOf(b, p);
    const w = p.mix.map(([t, , k]) => { let q = k; if (S === 2 && PT[t].wh > .05) q *= 1.7; if (B >= 3 && PT[t].wh > .05) q *= .45; if (g.lastPT === t) q *= .8; return [t, q]; }); let r = R() * w.reduce((a, c) => a + c[1], 0), t = w[0][0]; for (const [k, q] of w) { r -= q; if (r <= 0) { t = k; break; } }
    let ax, ay; const waste = S === 2 && B < 3 ? .54 : S > B ? .32 : B >= 3 ? .06 : B > S ? .13 : .20;
    if (R() < waste) { const away = side === 'R' ? 1 : -1; if (PT[t].by < -.15) { ax = away * R() * .8; ay = -1.25 - R() * .25; } else if (R() < .5) { ax = away * (1.25 + R() * .25); ay = (R() - .5) * 1.4; } else { ax = (R() - .5) * 1.2; ay = 1.3 + R() * .2; } }
    else { const c = []; for (let z = 0; z < 9; z++) { const h = b.hot && b.hot.includes(z) ? .45 : b.cold && b.cold.includes(z) ? 2.1 : 1; c.push(h * (z === 4 ? .5 : 1)); } let q = R() * c.reduce((a, v) => a + v, 0), z = 0; for (; z < 8; z++) { q -= c[z]; if (q <= 0) break; } const e = B >= 3 ? .54 : .78; ax = (z % 3 - 1) * e; ay = (1 - floor(z / 3)) * e; }
    return { t, ax, ay };
  }
  /* the hitter's mind and hands, as real averages: swing rates, whiffs, fouls */
  function cpuSwing(g, P) {
    const b = batter(g), B = g.balls, S = g.strikes, [con, pow, eye] = b.r, blur = .30 - r5(eye, .0045) + r5(P.stuff, .0016) + P.bend * .35, px = P.x + gauss() * blur * .8, py = P.y + gauss() * blur * .8, d = max(abs(px), abs(py));
    const pz = 1 / (1 + exp((d - 1.13) * 5.6)); let hi = .815, lo = .085 - r5(eye, .0009); if (S === 2) { hi = .955; lo += .085; } else if (B === 3 && S === 0) { hi = .14; lo = .01; } else if (B === 0 && S === 0) hi = .56; else if (B > S) hi = .77;
    hi += heat(b, P.x, P.y) * .04; if (R() > lo + (hi - lo) * pz) return { swing: false };
    const ad = max(abs(P.x), abs(P.y)); let c = .946 + r5(con, .0062) - r5(P.stuff, .0036) - (P.v - 90) * .0045 - PT[P.t].wh * 1.05 - max(0, ad - .55) * .33 - P.bend * .16 + heat(b, P.x, P.y) * .035 - (g.lastV ? min(.05, abs(P.v - g.lastV) * .004) : 0) + (g.lastPT === P.t && !g.lastSwung ? .015 : 0) + (S === 2 ? .025 : 0);
    if (g.easyBat) c -= g.easyBat; c = clamp(c, .12, .97); if (R() > c) return { swing: true, miss: true };
    if (R() < .465 + max(0, ad - .8) * .16 + (S === 2 ? .035 : 0)) return { swing: true, foul: true };
    return { swing: true, bip: contact(b, P, {}) };
  }
  /* where and how hard. Humans pass what they meant to do and how well they timed it. */
  function contact(b, P, o) {
    const [con, pow] = b.r, h = heat(b, P.x, P.y), ad = max(abs(P.x), abs(P.y)), pull = P.side === 'R' ? -1 : 1;
    let la, sp, ev = 92.9 + r5(pow, .155) + h * 2.2 - max(0, ad - .45) * 6.5 - r5(P.stuff, .05) - P.bend * 3;
    if (o.aim) {
      const q = o.q; // 0 to 1, how well struck
      const spread = lerp(1.35, .5, q) * (1 - r5(con, .004)), loft = 1 + r5(pow, .004);
      la = lerp(12, o.aim[1] > 0 ? 12 + o.aim[1] * 21 * loft : 12 + o.aim[1] * 21, .95) + P.y * 3.5 + PT[P.t].la * .5 + gauss() * 17 * spread; sp = o.aim[0] * 34 + o.early * 17 * pull + P.x * 5 + gauss() * 9 * spread;
      ev = ev + lerp(-22, 7.5, q) + gauss() * lerp(9, 4.5, q); if (abs(sp) > 45 && !o.keep) return { ev, la, sp, foul: true };
    } else {
      la = 12.5 + P.y * 9 + PT[P.t].la + r5(pow, .09) + gauss() * (24 - r5(con, .16)); ev += gauss() * 12.4 + r5(con, .10);
      let n = 0; do { sp = pull * (la < 8 ? 13 : 6) + P.x * 11 + gauss() * 23.5; } while (abs(sp) > (la > 34 ? 51 : 45) && n++ < 20); sp = clamp(sp, -51, 51);
    }
    ev -= max(0, abs(la - 14) - 11) * (la > 14 ? .52 : .22); if (la < -8) ev -= (-8 - la) * .18; return { ev: clamp(ev, 30, 118), la: clamp(la, -60, 80), sp };
  }

  /* ---------- a ball in play ---------- */
  const T1 = (d, s) => d / s; // running time at full speed
  class Play {
    constructor(g, o) {
      this.g = g; this.o = o; this.t = 0; this.ev = []; this.outs = 0; this.runs = []; this.done = false; this.err = null; this.caught = false; this.kind = o.kind || 'hit'; this.path = o.path || null; this.touch = 0; this.endT = 0; this.gbForce = false; this.lastOut = null; this.fc = false; this.idle = 0; this.auto = o.auto; this.userF = !!o.userField; this.cmd = 0; this.tried = {}; this.want = -1; this.freeze = 0;
      const T = g.T[ft(g)]; this.F = POS.map((q, i) => { const p = byId[q === 'P' ? T.p : T.fld[q]], r = p.r || [20, 20, 30, 40, 52, 48]; const s = (g.shift && g.shift[i]) || SPOT[i]; return { i, q, p, x: s[0], y: s[1], sp: (i > 5 ? 26.7 : 24.3) + r5(r[3], .085), arm: (i > 5 ? 120 : i === 1 ? 121 : i === 2 || i === 3 ? 112 : 120) + r5(r[4], i > 5 ? .72 : .5), glv: r[5], rt: .39 + R() * .16 + (i > 5 ? .34 : 0) - r5(r[5], .003), vx: 0, vy: 0, face: 0, st: '', stT: 0 }; });
      if (o.path && !g.shift) { const s = o.side === 'L' ? 1 : -1; for (const [i, k] of [[2, 3], [3, 9], [4, -2], [5, 9], [6, 5], [7, 10], [8, 5]]) this.F[i].x += s * (i === 4 && s > 0 ? 8 : i === 2 && s < 0 ? -8 : k); }
      if (g.infIn) for (const i of [2, 3, 4, 5]) { this.F[i].y -= i === 2 || i === 4 ? 22 : 44; this.F[i].x *= i === 3 || i === 5 ? .95 : 1; }
      this.R = []; g.bases.forEach((id, i) => { if (id) this.R.push(this.mk(id, i + 1)); });
      if (this.kind !== 'steal') { const b = batter(g), side = o.side; const r = this.mk(b.id, 0); r.bat = true; r.s = 0; r.wait = (o.bunt ? .12 : side === 'L' ? .34 : .44); r.go = 1; this.R.push(r); }
      this.R.sort((a, b) => b.o - a.o); if (this.kind === 'hit') for (const r of this.R) if (!r.bat) { r.s = r.lead * 1.35; }
      this.b = { x: 0, y: 0, z: 3, st: 'hit', i: 0 };
      if (this.kind === 'steal') { const c = this.F[1]; this.b = { x: c.x, y: c.y, z: 4, st: 'held', f: c, t: 0 }; c.rel = .70 - r5(c.glv, .002); for (const r of this.R) if (o.steal.includes(r.o)) { r.s = o.jump[r.o]; r.go = 1; r.stl = true; r.wait = 0; r.v = r.sp; } this.act = c; for (const r of this.R) if (!r.stl) r.go = 0; }
      else { this.plan(); }
      this.held0 = null;
    }
    mk(id, o) { const p = byId[id], s = p.r ? p.r[3] : 30; return { id, p, o, s: 0, go: 0, at: o, sp: 26.6 + r5(s, .085), v: 0, wait: 0, out: false, home: false, lead: o === 1 ? 13 : o === 2 ? 19 : 10 }; }
    /* s is feet past the base the runner started from (o); at is the base last touched */
    pos(r) { const tot = r.o * 90 + r.s, k = clamp(floor(tot / 90), 0, 3), f = clamp(tot / 90 - k, 0, 1), a = BASE[k], b = BASE[k + 1]; let x = lerp(a[0], b[0], f), y = lerp(a[1], b[1], f); return [x, y]; }
    baseNow(r) { return r.o + r.s / 90; }
    say(k, d) { this.ev.push(Object.assign({ k, t: this.t }, d)); }
    /* who can get to it first */
    reachT(f, P, from, i1) {
      const n = P.length, i0 = max(from, 0); let best = null;
      for (let i = i0; i < n; i += 2) { const q = P[i]; if (q[2] > 8.2) continue; const d = max(0, hypot(q[0] - f.x, q[1] - f.y) - 1.8), tt = (i - from) * DT - max(0, f.rt - this.t), need = d / f.sp + (d > 1 ? (f.vx || f.vy ? .06 : min(.42, .16 + d * .012)) : 0); if (tt >= need) { best = { t: this.t + (i - from) * DT, x: q[0], y: q[1], air: i <= i1, i }; break; } }
      if (!best) { const q = P[n - 1]; best = { t: this.t + max((n - from) * DT, max(0, f.rt - this.t) + hypot(q[0] - f.x, q[1] - f.y) / f.sp + .2), x: q[0], y: q[1], air: false, i: n - 1 }; } return best;
    }
    plan() {
      const P = this.path.P, from = this.b.i || 0; let bf = null, bi = null, s2 = null;
      for (const f of this.F) { if (f.st === 'down' && f.stT > 0) continue; let r = this.reachT(f, P, from, this.path.i1), v = r.t; if (f.i === 1 && hypot(r.x, r.y) > 45) v += .9; if (f.i === 0 && r.air) v += .5; if (f.i > 5 && r.air) v -= .12; if (r.air) v -= .15; f.ic = r; if (!bi || v < s2) { bi = r; bf = f; s2 = v; } }
      if (this.act && bf !== this.act && this.act.ic && this.act.st !== 'down' && s2 > this.act.ic.t - .28 && this.act.ic.t < 90) return; // no dithering between two players
      if (bf !== this.act) { this.act = bf; this.sw = this.t; this.say('switch', { f: bf }); }
    }
    cover(b) {
      const a = this.b.st === 'held' ? this.b.f : this.b.st === 'throw' ? this.b.to : this.act, F = this.F, right = this.path ? (this.path.sp > -2) : true; const free = f => f !== a;
      if (b === 1) return free(F[2]) ? F[2] : F[0]; if (b === 2) return right ? (free(F[5]) ? F[5] : F[3]) : (free(F[3]) ? F[3] : F[5]); if (b === 3) return free(F[4]) ? F[4] : free(F[5]) ? F[5] : F[0]; return free(F[1]) ? F[1] : F[0];
    }
    forced(r, b) { if (r.out || r.home) return false; if (r.retouch) return b === r.o; if (this.airOut) return false; if (r.bat) return b === 1 && r.at < 1; if (b !== r.o + 1 || r.at >= b) return false; for (let k = 0; k < r.o; k++) { const q = this.R.find(z => z.o === k); if (!q || q.out) return false; } return true; }
    out(r, how, b) { if (r.out || r.home) return; r.out = true; this.outs++; const force = this.forcedFlag; this.say('out', { r, how, b, n: this.g.outs + this.outs }); this.lastOut = { t: this.t, force: how === 'force' || (r.bat && r.at < 1) || how === 'fly' }; if (this.g.outs + this.outs >= 3) { this.finishT = this.t + .55; this.three = true; } if (!r.bat && how !== 'fly') this.other = true; }
    move(f, tx, ty, dt, k = 1) { const dx = tx - f.x, dy = ty - f.y, d = hypot(dx, dy), v = f.sp * k; if (d < .3) { f.vx = f.vy = 0; return true; } const s = min(d, v * dt * (f.acc = min(1, (f.acc || .45) + dt * 3))); f.x += dx / d * s; f.y += dy / d * s; f.vx = dx / d * v; f.vy = dy / d * v; f.face = atan2(dx, dy); return d < 1.2; }
    clampF(f) { const r = hypot(f.x, f.y), a = clamp(atan2(f.x, f.y) / D2R, -45, 45), w = fenceAt(PARKS[this.g.park], a).d - 2.5; if (f.y > 20 && r > w) { f.x *= w / r; f.y *= w / r; } if (abs(f.x) - f.y > 58) { const e = (abs(f.x) - f.y - 58) / 2; f.x -= sign(f.x) * e; f.y += e; } }
    get ballT() { return this.b; }
    /* ---- tick ---- */
    step(dt, c = {}) {
      if (this.done) return; this.t += dt; const b = this.b, g = this.g;
      for (const f of this.F) if (f.stT > 0) { f.stT -= dt; if (f.stT <= 0) f.st = ''; }
      if (c.go) this.cmd = c.go;
      if (c.throwTo >= 0 && c.throwTo != null) { this.want = c.throwTo; this.wantT = this.t; } if (this.want >= 0 && this.t - this.wantT > 2.4 && b.st !== 'held') this.want = -1;
      if (b.st === 'hit') { b.i = min(this.path.P.length - 1, b.i + round(dt / DT)); const p = this.path.P[b.i]; b.x = p[0]; b.y = p[1]; b.z = p[2]; if (this.path.hr || this.path.gr) return this.trot(dt); this.landed = b.i >= this.path.i1; if (this.path.foul && this.landed) { this.res = 'foul'; this.done = true; return; } this.chase(dt, c); }
      else if (b.st === 'held') this.hold(dt, c);
      else if (b.st === 'throw') this.fly(dt, c);
      if (this.done) return; this.others(dt); this.run(dt); this.judge(dt);
    }
    trot(dt) { const hr = this.path.hr; if (hr && !this.hrSaid) { this.hrSaid = true; this.say('hr', {}); } for (const f of this.F) if (f === this.act && this.t < 3) { this.move(f, f.ic.x, f.ic.y, dt, .8); this.clampF(f); } this.trT = (this.trT || 0) + dt; for (const r of this.R) { const n = hr ? 4 - r.o : 2; r.wait -= dt; if (r.wait > 0) continue; const lim = (hr ? 4 - r.o : min(4 - r.o, 2)) * 90; r.s = min(lim, r.s + r.sp * dt * (hr ? 1.35 : 1.0)); r.at = max(r.at, floor(r.o + r.s / 90 + .001)); if (r.s >= lim) { if (r.o + lim / 90 >= 4 && !r.home) { r.home = true; r.at = 4; this.runs.push({ r, t: this.t }); this.say('run', { r }); } } } const P = this.path.P; if (this.R.every(r => r.home || r.s >= (hr ? 4 - r.o : min(4 - r.o, 2)) * 90) && this.b.i >= P.length - 1) this.end(); if (this.t > 22) this.end(); }
    chase(dt, c) {
      const b = this.b, f = this.act; this.pl = (this.pl || 0) + dt; if (this.pl > .12) { this.pl = 0; this.plan(); }
      const a = this.act, user = this.userF && (a.i > 5 || !this.o.assist || c.stick), rdy = this.t > a.rt * (user ? .5 : 1);
      if (a.st !== 'down') { if (user && c.stick) { const m = hypot(c.stick[0], c.stick[1]); if (m > .15) { const k = min(1, m), nx = c.stick[0] / m, ny = c.stick[1] / m; this.move(a, a.x + nx * 40, a.y + ny * 40, dt, k * 1.06); } else { a.vx = a.vy = 0; } } else if (user) { a.vx = a.vy = 0; } else if (rdy) this.move(a, a.ic.x, a.ic.y, dt); this.clampF(a); }
      for (const q of this.F) { if (q !== a && !(hypot(q.x - b.x, q.y - b.y) < 2.6 && this.t > .45)) continue; if (q.st === 'down' || b.z > 9.4) continue; const d = hypot(q.x - b.x, q.y - b.y), air = !this.landed; const man = this.userF && q === a && user;
        const magnet = man ? 5.0 : 3.2; if (d < magnet && b.z < (air ? 8.6 : 7.5)) { if (this.tried[q.i] && this.t - this.tried[q.i] < .6) continue; this.tried[q.i] = this.t; if (this.field(q, d, false)) return; }
        else if (q === a) { const n = this.path.P[min(this.path.P.length - 1, b.i + 5)], d2 = hypot(q.x + q.vx * 5 * DT - n[0], q.y + q.vy * 5 * DT - n[1]), last = air ? (this.path.i1 - b.i) * DT < .28 : d2 > d && d < 9; const lim = (man ? 10.5 : 8.2) + r5(q.glv, .04); if (d < lim && b.z < 6.5 && (man ? c.dive : last && (this.o.auto || !this.userF || !user))) { if (this.tried['d' + q.i]) continue; this.tried['d' + q.i] = 1; q.st = 'dive'; q.stT = .5; q.face = atan2(b.x - q.x, b.y - q.y); if (this.field(q, d, true)) return; q.st = 'down'; q.stT = man ? .8 : 1.1; } else if (man && c.dive && !this.tried['d' + q.i]) { this.tried['d' + q.i] = 1; q.st = 'dive'; q.stT = .4; const k = 7 / max(.1, hypot(q.vx, q.vy)); q.x += q.vx * k; q.y += q.vy * k; this.clampF(q); setTimeoutish(q); } } }
    }
    field(q, d, dive) {
      const b = this.b, P = this.path.P, i = b.i, a = P[max(0, i - 3)], air = !this.landed, v = hypot(b.x - a[0], b.y - a[1], b.z - a[2]) / (3 * DT) || 0, run = hypot(q.vx, q.vy) / q.sp; let p;
      if (air) p = dive ? .60 + r5(q.glv, .009) : .995 - (v > 95 ? (v - 95) * .004 : 0) - (run > .8 ? .02 : 0) + r5(q.glv, .0006); else p = dive ? .56 + r5(q.glv, .009) - max(0, v - 90) * .003 : .988 - max(0, v - 70) * .00130 + r5(q.glv, .0009) - (d > 2.2 ? .02 : 0);
      if (this.o.kid) p = min(1, p + .02); if (R() < p) { b.st = 'held'; b.f = q; b.t = 0; b.z = 4; this.act = q; q.rel = (q.i > 5 ? (air ? .85 : 1.0) : q.i === 1 ? .62 : .62) + (dive ? .75 : 0) + R() * .12 - r5(q.glv, .002); this.first = this.first || { q, t: this.t }; this.say(air ? 'catch' : 'field', { f: q, dive }); if (air) { this.airOut = true; this.caught = true; this.fly1 = { q, x: b.x, y: b.y }; const bat = this.R.find(r => r.bat); this.out(bat, 'fly', 0); for (const r of this.R) if (!r.bat && !r.out && !r.home) { r.retouch = true; r.go = 0; } } return true; }
      if (!dive) { if (!air || true) { this.err = this.err || q; this.say('error', { f: q }); } const k = air ? .16 : .22; const vx = (b.x - a[0]) / (3 * DT) * k + gauss() * 5, vy = (b.y - a[1]) / (3 * DT) * k + gauss() * 5; this.loose(b.x, b.y, vx, vy); q.st = 'down'; q.stT = .55; }
      else this.say('miss', { f: q }); return false;
    }
    loose(x, y, vx, vy) { const P = []; for (let i = 0; i < 240; i++) { const s = hypot(vx, vy), k = max(0, s - 16 * DT) / (s || 1); vx *= k; vy *= k; x += vx * DT; y += vy * DT; const r = hypot(x, y), a = clamp(atan2(x, y) / D2R, -45, 45), w = fenceAt(PARKS[this.g.park], a).d - 1; if (y > 20 && r > w) { x *= w / r; y *= w / r; vx = vy = 0; } if (abs(x) - y > 60) { vx = vy = 0; } P.push([x, y, 0]); if (s < .5) break; } this.path = { P, i1: 0, sp: this.path ? this.path.sp : 10, gb: this.path ? this.path.gb : true, loose: true }; this.b = { x, y, z: 0, st: 'hit', i: 0 }; this.landed = true; this.tried = {}; this.act = null; this.plan(); }
    /* time for the ball to be at base b, as the runners judge it */
    ballTo(k, held) {
      const b = this.b, q = BASE[k]; let x, y, w, arm, i; if (b.st === 'held') { x = b.f.x; y = b.f.y; w = max(.15, (b.f.rel || .6) - b.t); arm = b.f.arm; i = b.f.i; } else if (b.st === 'throw') { if (b.base === k) return b.T - b.t; const c = BASE[b.base]; x = c[0]; y = c[1]; w = b.T - b.t + .62; arm = 116; i = 3; } else { const f = this.act; x = f.ic.x; y = f.ic.y; w = max(0, f.ic.t - this.t) + (f.i > 5 ? 1.05 : .68); arm = f.arm; i = f.i; }
      const d = hypot(q[0] - x, q[1] - y); return w + d / (arm * (d > 230 ? .84 : .95)) + (d > 230 ? .25 : 0) + .10;
    }
    willCatch() { return this.b.st === 'hit' && !this.path.loose && this.act && this.act.ic && this.act.ic.air && !this.landed; }
    run(dt) {
      const g = this.g, two = g.outs + this.outs >= 2 && !(this.airOut), air = this.willCatch(), P = this.path;
      for (const r of this.R) {
        if (r.out || r.home) continue; if (r.wait > 0) { r.wait -= dt; continue; }
        const now = r.o + r.s / 90, spd = r.sp; let tgt; // target in feet
        if (r.retouch) { tgt = 0; if (r.s <= .5) { r.s = 0; r.retouch = false; r.tag = true; r.go = 0; r.v = 0; } }
        else {
          if (this.kind !== 'steal' && !this.airOut && this.forced(r, r.o + 1) && !air) r.go = max(r.go, 1);
          if (r.bat) r.go = max(r.go, 1);
          let want = r.go; const base = r.o + want;
          if (air && !two && !r.bat && !r.sent) { // is it going to be caught?
            const deep = hypot(P.P[P.i1][0], P.P[P.i1][1]); tgt = r.o === 3 || (r.o === 2 && deep > 270) ? 0 : min(deep > 200 ? 30 : 14, 34); r.go = 0; if (P.la < 14) tgt = 6;
          } else {
            const at = r.s >= want * 90 - 24, nx = base + 1; // near the base he is running to: think about the next one
            if (!this.three && nx <= 4 && at) { const need = ((want + 1) * 90 - r.s) / spd - (nx === 4 && r.o === 1 ? .35 : 0) + (want === 0 || r.s <= want * 90 && r.v < 5 ? .38 : 0), tb = this.ballTo(nx === 4 ? 0 : nx), ahead = this.R.find(q => !q.out && !q.home && q !== r && q.o > r.o && (q.o + q.go) <= nx && !(q.go && q.o + q.s / 90 > nx - .12 && q.o + q.go > nx));
              let m = (r.bat && want === 1 ? .30 : nx === 4 ? (two ? -.85 : -.52) : nx === 3 ? (r.bat ? .42 : two ? .05 : -.30) : .0) + (this.b.st === 'held' && this.b.f.i < 6 ? .35 : 0) + (this.auto ? 0 : 0); const cd = this.userR ? this.cmd : 0; if (cd > 0) m -= .75; if (cd < 0) m += 9; if (this.kind === 'steal') m += .5;
              if (r.tag && want === 0) m += .02; const cover = this.b.st === 'throw' && this.b.base === (nx % 4); if (!ahead && !cover && need + m < tb) { r.go++; if (cd > 0 && this.cmdN) { this.cmdN--; } } }
            if (this.userR && this.cmd < 0 && !this.forced(r, r.o + 1) && !(r.bat && r.go === 1) && r.go > 0 && r.s < r.go * 90 - 45) { r.go--; }
            tgt = r.go * 90; if (this.kind !== 'steal' && r.go === 0 && !r.tag && !this.airOut && !r.bat) { tgt = this.b.st === 'hit' ? 12 : 0; } }
        }
        const d = tgt - r.s; if (abs(d) > .2) { r.v = min(spd, r.v + 62 * dt); const s = min(abs(d), r.v * dt); r.s += sign(d) * s; r.dir = sign(d); } else { r.s = tgt; r.v = 0; }
        const k = floor(r.o + r.s / 90 + .004); if (k > r.at) { r.at = k; this.say('base', { r, b: k }); } if (r.at >= 4) { r.home = true; this.runs.push({ r, t: this.t }); this.say('run', { r }); }
      }
      if (this.cmd && this.t - (this.cmdT || 0) > .1) { this.cmd = this.cmdHold || 0; }
    }
    others(dt) {
      const b = this.b, h = b.st === 'held' ? b.f : b.st === 'throw' ? b.to : this.act, taken = new Set([h]);
      const go = (f, x, y, k) => { if (f.st === 'down' || taken.has(f)) return; taken.add(f); if (this.t > f.rt + .1) this.move(f, x, y, dt, k); };
      for (const k of [1, 2, 3, 4]) { const f = this.cover(k); const q = BASE[k]; if (f) go(f, q[0], q[1], .97); }
      if (b.st === 'hit' && this.act && this.act.ic) { const c = this.act.ic; for (const f of this.F) if (f.i > 5) { const bx = c.x * 1.09 + (f.x - c.x) * .12, by = c.y * 1.09 + (f.y - c.y) * .12; go(f, bx, by, .85); this.clampF(f); } }
      for (const f of this.F) if (!taken.has(f)) { f.vx *= .8; f.vy *= .8; if (abs(f.vx) + abs(f.vy) < 1) f.vx = f.vy = 0; }
    }
    atBase(f, r = 3.2) { for (let k = 1; k <= 4; k++) if (hypot(f.x - BASE[k][0], f.y - BASE[k][1]) < r) return k; return 0; }
    hold(dt, c) {
      const b = this.b, f = b.f; b.t += dt; b.x = f.x; b.y = f.y; b.z = 4; const user = this.userF && !this.o.auto;
      const wantB = user ? this.want : (b.t >= max(.12, f.rel - .3) || b.dec == null ? this.decide(f) : b.dec); if (!user) b.dec = wantB;
      if (user && c.stick && f.st !== 'dive') { const m = hypot(c.stick[0], c.stick[1]); if (m > .2) { this.move(f, f.x + c.stick[0] / m * 30, f.y + c.stick[1] / m * 30, dt, .92); this.clampF(f); } else f.vx = f.vy = 0; }
      if (wantB >= 1) {
        const q = BASE[wantB], d = hypot(q[0] - f.x, q[1] - f.y); if (d < 3.4) { this.want = -1; return; }
        const cv = this.cover(wantB), run = d < 15 || (d < (user ? 34 : 60) && d / f.sp < max(max(0, f.rel - b.t) + d / f.arm, cv ? max(0, hypot(cv.x - q[0], cv.y - q[1]) - 3) / cv.sp : 9) + .1); if (run) { this.move(f, q[0], q[1], dt); return; }
        if (b.t >= f.rel * (user ? .62 : 1)) this.toss(f, wantB);
      } else if (!user && wantB === 0) { f.vx = f.vy = 0; }
    }
    /* the defense picks a base: outs it can get, the most useful first */
    decide(f) {
      if (this.three) return 0; const g = this.g, o = g.outs + this.outs, L = []; const w = max(0, (f.rel || .6) - this.b.t);
      for (const r of this.R) { if (r.out || r.home) continue; let k, fo; if (r.retouch) { k = r.o; fo = true; } else if (r.go > 0 && r.s < r.go * 90 - .5) { k = min(4, floor(r.o + r.s / 90 + .02) + 1); fo = this.forced(r, k); } else continue; if (k < 1) continue; const kk = k === 4 ? 4 : k, q = BASE[kk], d = hypot(q[0] - f.x, q[1] - f.y), cv0 = this.cover(kk), lt = cv0 ? max(0, hypot(cv0.x - q[0], cv0.y - q[1]) - 3) / cv0.sp : 9, own = d < 15 || d < 60 && d / f.sp < max(w + d / f.arm, lt) + .1, tb = own ? d / f.sp : w + d / (f.arm * (d > 230 ? .84 : .95)) + (d > 230 ? .25 : 0) + (fo ? .06 : .20), cv = this.cover(kk), tc = own || !cv ? 0 : max(0, hypot(cv.x - q[0], cv.y - q[1]) - 3) / cv.sp, tr = (r.retouch ? abs(r.s) / r.sp + (r.dir > 0 ? .2 : 0) : ((kk - r.o) * 90 - r.s) / r.sp + (r.v < 10 ? .25 : 0)); L.push({ k: kk, m: tr - max(tb, tc), fo, r }); }
      if (!L.length) return this.F.indexOf(f) > 5 || hypot(f.x, f.y) > 175 ? this.cut(f) : 0;
      const val = e => { let v = e.m > .12 ? 1 : e.m > -.02 ? .55 : e.m > -.15 ? .2 : 0; if (!v) return 0; let k = 1 + (e.k === 4 ? .9 : e.k === 3 ? .35 : e.k === 2 ? .30 : 0); if (o >= 2) k = e.k === 1 || e.fo ? 1.4 : 1; if (o < 2 && e.k === 2 && e.fo && this.path && this.path.gb && e.m > .1) k += .7; return v * k; };
      L.sort((a, b) => val(b) - val(a)); if (val(L[0]) > 0) return L[0].k; if (f.i > 5 || hypot(f.x, f.y) > 175) return this.cut(f); const e = L.sort((a, b) => b.m - a.m)[0]; return e.m > -.5 && e.k === 1 && R() < .02 ? 1 : 0;
    }
    cut(f) { let k = 2; for (const r of this.R) if (!r.out && !r.home) { const n = min(4, r.o + r.go + (r.s >= r.go * 90 - .5 ? 1 : 0)); if (r.go > 0 && r.s < r.go * 90 - 1 && n > k) k = n; } return k; }
    toss(f, k) {
      const q = BASE[k], to = this.cover(k) === f ? this.F.find(z => z !== f && z.i < 6) : this.cover(k), d = hypot(q[0] - f.x, q[1] - f.y), sp = f.arm * (d > 230 ? .84 : .95); let T = d / sp + (d > 230 ? .25 : 0); const tc = max(0, hypot(to.x - q[0], to.y - q[1]) - 2.5) / to.sp; if (d > 170 && R() < .45 - r5(f.arm > 130 ? 80 : 50, .003)) T += .25 + R() * .65; T = max(T, min(tc, T + .8)); f.st = 'throw'; f.stT = .32; f.face = atan2(q[0] - f.x, q[1] - f.y);
      const wild = R() < .0098 + max(0, d - 90) * .00006 - r5(f.glv, .0002) + (f.rush ? .02 : 0); this.b = { x: f.x, y: f.y, z: 5, st: 'throw', x0: f.x, y0: f.y, base: k % 4, bk: k, to, t: 0, T, h: clamp(d * .045, 1.5, 15), wild, from: f }; this.act = to; this.want = -1; this.say('throw', { f, b: k, wild });
    }
    fly(dt, c) {
      const b = this.b, q = BASE[b.bk], u = min(1, (b.t += dt) / b.T); b.x = lerp(b.x0, q[0], u); b.y = lerp(b.y0, q[1], u); b.z = 5 + 4 * b.h * u * (1 - u) * .6 - u * 1.2; this.move(b.to, q[0], q[1], dt);
      if (u >= 1) { if (b.wild) { this.err = this.err || b.from; this.thrE = true; this.say('error', { f: b.from, thr: true }); const dx = q[0] - b.x0, dy = q[1] - b.y0, d = hypot(dx, dy) || 1; this.loose(q[0], q[1], dx / d * 46, dy / d * 46); return; }
        const f = b.to; if (hypot(f.x - q[0], f.y - q[1]) > 7) { b.T += dt; b.t = b.T - .001; if (++b.w > 60 || !(b.w >= 0)) b.w = (b.w || 0) + 1; if (b.w < 45) return; }
        this.b = { x: f.x, y: f.y, z: 4, st: 'held', f, t: 0 }; f.rel = f.i === 3 || f.i === 5 ? .62 : .64; f.st = 'catch'; f.stT = .22; this.act = f; this.say('recv', { f, b: b.bk }); }
    }
    judge(dt) {
      const b = this.b; if (b.st === 'held') { const f = b.f, k = this.atBase(f); for (const r of this.R) { if (r.out || r.home) continue; if (k && this.forced(r, k === 4 ? 4 : k)) { this.out(r, r.retouch ? 'doubled' : 'force', k); continue; } const p = this.pos(r), nb = r.s / 90, on = abs(nb - round(nb)) * 90 < 1.2 && !(r.go > round(nb)) && !(r.bat && r.at < 1), d = hypot(p[0] - f.x, p[1] - f.y); const safe = on || (r.at === round(r.o + nb) && abs(nb - round(nb)) * 90 < 1.2); if (d < (k ? 4.0 : 3.2) && !safe && b.t > (this.kind === 'steal' ? .05 : .20)) this.out(r, 'tag', k); }
        // walk a slow grounder to the bag
      }
      if (this.three) { if (this.t > this.finishT) this.end(); return; }
      const still = this.R.every(r => r.out || r.home || (!r.retouch && abs(r.s - r.go * 90) < 1 && r.v < 1)); if (still && b.st === 'held') { this.idle += dt; const inn = b.f.i < 6 && hypot(b.x, b.y) < 175; if (this.idle > (this.userF && !this.o.auto ? (inn ? .55 : 1.6) : inn ? .25 : .9)) this.end(); } else this.idle = 0; if (this.t > 26) this.end();
    }
    /* the third-base coach: everybody up one, or back to the bag */
    send() { let n = 0; for (const r of this.R) { if (r.out || r.home || r.retouch) continue; const nx = r.o + r.go + 1; if (nx > 4) continue; if (r.go > 0 && r.s < r.go * 90 - 62) continue; if (this.R.some(q => q !== r && !q.out && !q.home && q.o > r.o && q.o + q.go < nx + (0) && !(q.o + q.go > nx - 1 && q.go))) continue; r.go++; r.sent = true; n++; } return n; }
    back() { let n = 0; for (const r of this.R) { if (r.out || r.home || r.go < 1) continue; if (this.forced(r, r.o + 1) && r.go === 1 || (r.bat && r.go === 1)) continue; if (r.s > (r.go - 1) * 90 - 1 && r.s < r.go * 90 - 6) { r.go--; r.sent = false; n++; } } return n; }
    end() { if (this.done) return; this.done = true; this.res = 'play'; }
  }
  const setTimeoutish = q => { q.st = 'down'; q.stT = .75; };

  /* ---------- bookkeeping ---------- */
  const next = g => { const t = bt(g); g.at[t] = (g.at[t] + 1) % 9; g.balls = g.strikes = 0; g.lastPT = null; g.lastV = 0; };
  function score(g, id, un) { const t = bt(g), f = ft(g); const was = g.score[t] - g.score[f]; g.score[t]++; g.line[t][g.line[t].length - 1]++; bst(g, id).R++; const rp = g.resp[id] || g.T[f].p; pst(g, rp).R++; if (!un) pst(g, rp).ER++; if (was === 0) { g.rec.w = g.T[t].p; g.rec.l = rp; } else if (was === -1) { g.rec.w = null; g.rec.l = null; } }
  function outs(g, n) { g.outs += n; pst(g, g.T[ft(g)].p).O += n; }
  function sideOver(g) {
    if (g.over) return true; const h = g.home, a = g.away; if (!g.top && g.inn >= g.inns && g.score[h] > g.score[a]) return finish(g); if (g.outs < 3) return false;
    g.lob += g.bases.filter(Boolean).length; if (g.top) { if (g.inn >= g.inns && g.score[h] > g.score[a]) return finish(g); g.top = false; g.line[h].push(0); } else { if (g.inn >= g.inns && g.score[h] !== g.score[a]) return finish(g); g.top = true; g.inn++; g.line[a].push(0); }
    g.outs = 0; g.bases = [null, null, null]; g.balls = g.strikes = 0; g.resp = {}; g.half = true; g.unE = false; if (g.inn > g.inns) { const t = bt(g); g.bases[1] = g.T[t].lu[(g.at[t] + 8) % 9]; g.ghost = g.bases[1]; } return true;
  }
  function finish(g) { g.over = true; const w = g.score[g.home] > g.score[g.away] ? g.home : g.away, l = w === g.home ? g.away : g.home; g.win = w; g.lose = l; const wp = g.rec.w && byId[g.rec.w].tm === w ? g.rec.w : g.T[w].p, lp = g.rec.l && byId[g.rec.l].tm === l ? g.rec.l : g.T[l].p; pst(g, wp).W++; pst(g, lp).L++; const c = g.T[w].p; if (c !== wp && g.score[w] - g.score[l] <= 3) { pst(g, c).SV++; g.sv = c; } g.wp = wp; g.lp = lp; g.star = star(g); return true; }
  const woba = s => (.69 * s.BB + .72 * s.HBP + .88 * (s.H - s.D - s.T - s.HR) + 1.25 * s.D + 1.58 * s.T + 2.05 * s.HR) - .30 * s.PA + s.SB * .15 + s.RBI * .12 + s.R * .08;
  function star(g) { let b = null, v = -9; for (const id in g.b) { const q = woba(g.b[id]) + (byId[id].tm === g.win ? .5 : 0); if (q > v) { v = q; b = id; } } for (const id in g.pi) { const s = g.pi[id], q = s.O * .16 - s.ER * .75 - s.H * .12 - s.BB * .12 + s.SO * .13 + (byId[id].tm === g.win ? .3 : 0); if (q > v) { v = q; b = id; } } return b; }
  function walk(g, hbp) { const b = batter(g), s = bst(g, b.id), p = pst(g, g.T[ft(g)].p); s.PA++; p.BF++; if (hbp) s.HBP++; else { s.BB++; p.BB++; } let rbi = 0; if (g.bases[0]) { if (g.bases[1]) { if (g.bases[2]) { score(g, g.bases[2]); rbi++; } g.bases[2] = g.bases[1]; } g.bases[1] = g.bases[0]; } g.bases[0] = b.id; g.resp[b.id] = g.T[ft(g)].p; s.RBI += rbi; g.last = { k: hbp ? 'HBP' : 'BB', b: b.id, rbi }; next(g); sideOver(g); return g.last; }
  function strikeout(g, look) { const b = batter(g), s = bst(g, b.id), p = pst(g, g.T[ft(g)].p); s.PA++; s.AB++; s.SO++; p.SO++; p.BF++; outs(g, 1); g.last = { k: 'K', look, b: b.id }; next(g); return g.last; }
  /* the count. Returns what happened, or null if the at-bat goes on */
  function call(g, kind, P) {
    if (P) { g.lastPT = P.t; g.lastV = P.v; g.lastSwung = kind !== 'ball' && kind !== 'look'; }
    if (kind === 'ball') { if (++g.balls >= 4) return walk(g); } else if (kind === 'hbp') return walk(g, true); else if (kind === 'foul') { if (g.strikes < 2) g.strikes++; } else { if (++g.strikes >= 3) return strikeout(g, kind === 'look'); } return null;
  }
  function settle(g, pl) {
    const b = batter(g), bs = bst(g, b.id), p = pst(g, g.T[ft(g)].p), steal = pl.kind === 'steal', T = ft(g); let outN = min(3 - g.outs, pl.outs);
    const bat = pl.R.find(r => r.bat), last = pl.lastOut, third = g.outs + pl.outs >= 3; let runs = pl.runs; if (third && last) runs = last.force ? [] : runs.filter(r => r.t < last.t);
    if (pl.err) { g.err[T]++; bst(g, pl.err.p.id).E++; }
    const res = { outs: outN, runs: runs.length, b: b.id, path: pl.o.path, ev: pl.o.ev };
    if (steal) { for (const r of pl.R) if (r.stl) { if (r.out) { bst(g, r.id).CS++; res.k = 'CS'; } else { bst(g, r.id).SB++; res.k = res.k || 'SB'; } res.r = r.id; } }
    else {
      bs.PA++; p.BF++; const hr = pl.path && pl.path.hr, reach = bat && !bat.out ? min(4, bat.at) : 0; let k;
      if (hr) { k = 'HR'; bs.HR++; p.HR++; } else if (pl.caught) k = pl.fly1.q.i > 5 || pl.o.path.apex > 22 ? (pl.o.path.apex > 60 && hypot(pl.fly1.x, pl.fly1.y) < 170 ? 'PO' : 'FO') : 'LO'; else if (bat.out && bat.at < 1) k = 'GO'; else if (pl.err && !(pl.thrE && (pl.firstHit || reach > 1))) k = 'E'; else if (pl.other && pl.R.some(r => r.out && !r.bat && r.at <= r.o) ) k = 'FC'; else k = reach >= 3 ? '3B' : reach === 2 ? '2B' : '1B';
      if (!hr && !pl.caught && bat.out && bat.at >= 1) k = bat.at === 1 ? '1B' : '2B'; if (pl.o.path && pl.o.path.gr) k = '2B';
      const hit = { '1B': 1, '2B': 1, '3B': 1, HR: 1 }[k]; if (hit) { bs.H++; p.H++; g.hits[bt(g)]++; if (k === '2B') bs.D++; if (k === '3B') bs.T++; }
      const sf = pl.caught && runs.length && g.outs + pl.outs < 3; const sac = pl.o.bunt && !hit && runs.length + pl.R.filter(r => !r.bat && !r.out && r.at > r.o).length > 0; if (sf) bs.SF++; if (!sf && !sac) bs.AB++; res.sac = sac; res.k = sf ? 'SF' : k; res.dp = pl.outs >= 2 && k !== 'E'; if (res.dp && k === 'GO') g.dp = (g.dp || 0) + 1; if (k !== 'E' && !(res.dp && pl.o.path.gb)) { bs.RBI += runs.length; res.rbi = runs.length; } res.f = pl.first && pl.first.q.q; res.fl = pl.fly1 && pl.fly1.q.q; res.far = hr ? pl.path.dist : 0; g.resp[b.id] = g.T[T].p;
    }
    const nb = [null, null, null]; for (const r of pl.R) if (!r.out && !r.home && r.at >= 1 && r.at <= 3) { let k = r.at - 1; while (nb[k] && k > 0) k--; nb[k] = r.id; } g.bases = nb;
    for (const r of runs) { const un = (pl.err && !(pl.path && pl.path.hr)) || r.r.id === g.ghost || (g.unE && false); score(g, r.r.id, un); } outs(g, outN); g.last = res; if (!steal) next(g); return res;
  }

  /* ---------- the dugout ---------- */
  function change(g, t, id) { const T = g.T[t]; T.used = T.used || []; T.used.push(T.p); T.pen = T.pen.filter(x => x !== id); T.p = id; pst(g, id).G++; g.lastPT = null; }
  function pinch(g, t, id) { const T = g.T[t], o = T.lu[g.at[t]]; T.lu[g.at[t]] = id; T.bench = T.bench.filter(x => x !== id); for (const q in T.fld) if (T.fld[q] === o) T.fld[q] = id; if (T.dh === o) T.dh = id; bst(g, id); return o; }
  function cpuManage(g) { const t = ft(g), T = g.T[t], w = tired(g, T.p), s = pst(g, T.p), close = abs(g.score[g.home] - g.score[g.away]) <= 4; if (T.pen.length && (w > .85 || (w > .45 && g.bases.filter(Boolean).length >= 2) || (s.R >= 6 && w > .2) || (g.inn >= g.inns && close && w > .30 && g.score[t] > g.score[bt(g)] && byId[T.p].pos === 'SP' && !g.outs && !g.bases.some(Boolean)))) { const id = T.pen[g.inn >= g.inns ? T.pen.length - 1 : 0]; change(g, t, id); return id; } return null; }
  function cpuPinch(g) { const t = bt(g), T = g.T[t], b = batter(g); if (g.inn < g.inns || !T.bench.length || g.score[t] >= g.score[ft(g)] || !g.bases.some(Boolean)) return null; const v = p => p.r[0] + p.r[1], c = byId[T.bench.slice().sort((x, y) => v(byId[y]) - v(byId[x]))[0]]; if (v(c) > v(b) + 8) { pinch(g, t, c.id); return c.id; } return null; }
  function wantSteal(g) { if (g.outs > 2 || g.balls === 3 && g.strikes < 2) return null; const a = g.bases, t = bt(g); if (g.score[ft(g)] - g.score[t] > 4) return null; if (a[0] && !a[1]) { const s = byId[a[0]].r[3], c = byId[g.T[ft(g)].fld.C].r[4]; if (R() < clamp((s - 40) * .0052 - (c - 55) * .0014, .0012, .22)) return [1]; } if (a[1] && !a[2] && g.outs < 2) { const s = byId[a[1]].r[3]; if (R() < clamp((s - 66) * .0022, 0, .03)) return [2]; } return null; }
  /* how far a runner gets while the pitch is on its way */
  const jump = (g, o, extra = 0) => { const p = byId[g.bases[o - 1]]; return (o === 2 ? 16 : 11.5) + (26.6 + r5(p.r ? p.r[3] : 30, .085)) * (1.32 - .56 + gauss() * .09 + extra) + r5(p.r ? p.r[3] : 30, .05); };
  function wantBunt(g) { const b = batter(g), t = bt(g), d = g.score[t] - g.score[ft(g)]; if (g.outs === 0 && g.bases[0] && !g.bases[2] && b.r[1] < 42 && abs(d) <= 1 && g.inn >= g.inns - 2 && g.strikes < 2) return R() < .35; return b.r[3] > 72 && !g.bases[0] && g.strikes < 1 && R() < .02; }
  function buntBall(g, P, aim) { const b = batter(g), c = clamp(.80 + r5(b.r[0], .004) - (max(abs(P.x), abs(P.y)) > 1 ? .18 : 0), .3, .95), r = R(); if (r > c) return { miss: true }; if (R() < .30) return { foul: true }; const pop = R() < .06; return { bip: { ev: pop ? 32 : 26 + R() * 14, la: pop ? 55 : -28 + R() * 14, sp: clamp((aim == null ? (R() < .5 ? -1 : 1) * 30 : aim * 36) + gauss() * 9, -44, 44) } }; }

  /* ---------- one pitch, start to finish, with nobody holding the phone ---------- */
  const D = { n: 0, z: 0, sw: 0, zs: 0, os: 0, miss: 0, zm: 0, foul: 0 };
  function autoPlay(g, o) { const pl = new Play(g, Object.assign({ auto: true }, o)); let n = 0; while (!pl.done && n++ < 60 * 28) pl.step(DT, {}); return pl; }
  function autoPitch(g) {
    if (!g.balls && !g.strikes) { cpuManage(g); cpuPinch(g); } const st = wantSteal(g), bu = !st && wantBunt(g), a = cpuPitch(g), P = makePitch(g, a.t, a.ax, a.ay); P.bend = R() < .3 ? R() * P.bmax * .4 : 0; const inside = P.side === 'R' ? -1 : 1; if (P.x * inside > 1.95 && abs(P.y) < 1.8 && R() < .56) { call(g, 'hbp', P); return; }
    let s; D.n++; const iz = inZone(P); if (iz) D.z++; if (bu) { if (inZone(P) || R() < .4) { const q = buntBall(g, P); s = { swing: true, bunt: true, miss: q.miss, foul: q.foul, bip: q.bip }; } else s = { swing: false }; } else s = cpuSwing(g, P);
    if (s.swing) { D.sw++; iz ? D.zs++ : D.os++; if (s.miss) { D.miss++; if (iz) D.zm++; } if (s.foul) D.foul++; }
    const steal = () => { if (!st || g.over || g.outs >= 3) return; const J = {}; st.forEach(k => J[k] = jump(g, k)); const pl = autoPlay(g, { kind: 'steal', steal: st, jump: J }); settle(g, pl); sideOver(g); };
    if (!s.swing) { const r = call(g, inZone(P) ? 'look' : 'ball', P); if (r && r.k === 'BB') return; if (g.outs < 3) { if (st && g.bases[st[0] - 1]) steal(); } sideOver(g); return; }
    if (s.miss) { call(g, 'miss', P); if (g.outs < 3 && st) steal(); sideOver(g); return; }
    if (s.foul) { if (s.bunt && g.strikes === 2) call(g, 'miss', P); else call(g, 'foul', P); sideOver(g); return; }
    const c = s.bip, path = flight(c.ev, c.la, c.sp, PARKS[g.park]); if (path.foul && path.i1 > 0 && path.apex < 25) { call(g, 'foul', P); return; }
    const pl = autoPlay(g, { path, side: P.side, bunt: s.bunt, ev: c.ev }); if (pl.res === 'foul') { call(g, 'foul', P); return; } settle(g, pl); sideOver(g);
  }
  function simGame(a, h, o) { const g = newGame(a, h, o); let n = 0; while (!g.over && n++ < 3000) autoPitch(g); return g; }

  root.Core = { D, setup, seed, rnd: () => R(), gauss, PT, POS, SPOT, BASE, PARKS, fenceAt, flight, newGame, byId, batter, pitcher, bt, ft, sideOf, tired, velo, sigma, spotOdds, makePitch, zoneOf, heat, inZone, cpuPitch, cpuSwing, contact, Play, call, settle, sideOver, change, pinch, cpuManage, cpuPinch, wantSteal, wantBunt, buntBall, jump, autoPitch, simGame, bst, pst, zb, zp, clamp, lerp, DT, defLineup };
  if (typeof module !== 'undefined') module.exports = root.Core;
})(typeof globalThis !== 'undefined' ? globalThis : window);
