// Edgewise rules: movement, folding, foes, hazards, the boss. No drawing in here, so it can also run without a screen.
(() => {
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, hyp = Math.hypot, TAU = Math.PI * 2;
const HEROES = {
  knight: { name: 'Knight', perk: 'Six hearts instead of five.', hp: 6, spd: 8.6, jumps: 2, dmg: 1 },
  barbarian: { name: 'Barbarian', perk: 'Hits twice as hard.', hp: 5, spd: 8.3, jumps: 2, dmg: 2 },
  rogue: { name: 'Rogue', perk: 'Faster, with a third jump.', hp: 5, spd: 9.4, jumps: 3, dmg: 1 },
  mage: { name: 'Mage', perk: 'Hold jump to float down.', hp: 5, spd: 8.6, jumps: 2, dmg: 1, glide: 1 } };
const FOE = { minion: { hp: 2, spd: 3.6, r: .55, reach: 1.9, wind: .5, rec: .7 }, warrior: { hp: 4, spd: 2.6, r: .7, reach: 2.4, wind: .62, rec: 1 }, shade: { hp: 2, spd: 5, r: .55, reach: 2.1, wind: .45, rec: .75 }, mage: { hp: 2, spd: 0, r: .55, reach: 0, wind: .8, rec: 1.5 } };
const R = .42, FT = .3, HT = 1.9, GR = 42, FOLD = .62;

class Sim {
  constructor(L, hero = 'knight', up = {}) {
    this.L = L; const h0 = HEROES[hero]; this.H = { ...h0, hp: h0.hp + (up.heart || 0), rch: (up.blade || 0) * .45, mag: up.magnet ? 3.4 : 0, coy: up.boots ? .2 : .1 }; this.top = false; this.t = 0; this.time = 0; this.ev = []; this.flat = false; this.inv = false; this.turning = 0; this.pokes = []; if (L.und) this.und = { ...L.und, max: L.und.hp, s: 'sleep', st: 0, n: 0, took: 0, u: false, y: L.und.top, z: 0, fx: -1, fz: 0, cd: 1.5 }; this.folding = 0; this.fk = 0; this.done = false; this.dead = false; this.fast = 0;
    this.boxes = L.boxes.map((b, i) => ({ ...b, i, x0: b.x, x1: b.x + b.w, z0: b.z, z1: b.z + b.d, y1: b.top, y0: b.top - b.h, dx: 0, dy: 0, dz: 0, on: true, st: 0, ct: 0, ox: 0, oy: 0, oz: 0 }));
    this.lamps = L.lamps.map(l => ({ ...l, hx: l.x, hz: l.z, bx: l.x, bz: l.z, lit: l.kind !== 'timed', left: 0, dim: 0 })); this.casts = L.casts.map(c => ({ ...c, X: c.x, Y: c.top })); this.carry = null;
    for (const l of this.lamps) for (const c of this.casts) if (c.sc === l.sc) this.boxes.push({ sh: true, thin: 1, l, c, i: this.boxes.length, x0: 0, x1: 0, z0: -999, z1: 999, y0: 0, y1: -99, h: 1, dx: 0, dy: 0, dz: 0, on: false, vis: false });
    if (L.carto) this.car = { ...L.carto, max: L.carto.hp, s: 'sleep', st: 0, n: 0, took: 0, x: L.carto.spots[0][0], y: L.carto.spots[0][1], z: L.carto.spots[0][2], fx: -1, fz: 0, cd: 2, tear: 12, ax: 0 }; this.beams = []; this.nine = L.nine ? { x: L.nine[0], y: L.nine[1], z: L.nine[2], on: true } : null;
    if (L.lam) this.lam = { ...L.lam, max: L.lam.hp, s: 'sleep', st: 0, n: 0, took: 0, x: L.lam.spots[0][0], y: L.lam.spots[0][1], fx: -1, fz: .5, cd: 2, snuff: 9 };
    this.rails = L.king ? [] : this.boxes.filter(b => !b.thin && !b.open && b.d >= 14 && b.w >= 14); // rooms with a real back wall
    this.foes = L.foes.map(f => ({ ...f, ...FOE[f.k], max: FOE[f.k].hp, hx: f.x, hz: f.z, fx: -1, fz: 0, s: f.a ? 'wait' : 'idle', st: 0, cd: 1, kx: 0, kz: 0 }));
    for (const f of this.foes) f.box = this.boxes.find(b => f.x > b.x0 && f.x < b.x1 && f.z > b.z0 && f.z < b.z1 && Math.abs((f.u ? b.y0 : b.y1) - f.y) < .1);
    this.coins = L.coins.map(c => ({ x: c[0], y: c[1], z: c[2], on: true })); this.shards = L.shards.map(c => ({ x: c[0], y: c[1], z: c[2], on: true }));
    this.hearts = L.hearts.map(c => ({ x: c[0], y: c[1], z: c[2], on: true })); this.kegs = L.kegs.map(c => ({ x: c[0], y: c[1], z: c[2], on: true }));
    this.checks = L.checks.map(c => ({ x: c[0], y: c[1], z: c[2], lit: false })); this.arenas = L.arenas.map(a => ({ ...a, s: 0 }));
    this.pends = L.pends.map(p => ({ ...p, a: 0, tx: p.x, ty: p.y - p.L, tz: p.z })); this.shots = []; this.waves = []; this.rocks = [];
    this.bl = L.boulder ? { ...L.boulder, s: 0, X: L.boulder.x, y: 0 } : null; this.got = 0; this.gems = 0; this.falls = 0; this.hits = 0; this.kills = 0;
    const [x, y, z] = L.start;
    this.p = { x, y, z, vx: 0, vy: 0, vz: 0, fx: 1, fz: 0, g: null, hp: this.H.hp, inv: 0, jl: this.H.jumps, coy: 0, buf: 0, at: 0, an: 0, acd: 0, hitset: null, flip: 0, glide: false, sq: 0 };
    this.safe = { x, y, z, flat: false }; this.cp = { ...this.safe };
    if (L.king) { const k = L.king; this.king = { ...k, vx: 0, vz: 0, fx: -1, fz: 0, hp: 18, max: 18, s: 'sleep', st: 0, n: 0, took: 0, lift: 0 }; }
    this.move(0);
  }
  e(t, o = {}) { this.ev.push({ t, ...o }); }
  // does the player's body at (x,y,z) sit inside anything solid, in the given view?
  stuck(x, y, z, flat) { for (const b of this.boxes) { if (!b.on || b.thin) continue; if (x + R * .8 > b.x0 && x - R * .8 < b.x1 && y + .36 < b.y1 && y + HT > b.y0 && (flat || (z + R * .8 > b.z0 && z - R * .8 < b.z1))) return b; } return null; }
  // highest walkable top at or below y
  below(x, y, z, flat, foot = FT, real) { let best = null; for (const b of this.boxes) { if (!b.on || real && b.sh || b.y1 > y + .05) continue; if (x + foot > b.x0 && x - foot < b.x1 && (flat || (z + foot > b.z0 && z - foot < b.z1))) if (!best || b.y1 > best.y1 + .01 || (Math.abs(b.y1 - best.y1) <= .01 && this.zd(b, z) < this.zd(best, z))) best = b; } return best; }
  zd(b, z) { return z < b.z0 ? b.z0 - z : z > b.z1 ? z - b.z1 : 0; }
  // the topmost thing at (x,z): on the map, that is what you stand on
  roofAt(x, z, foot = FT) { let best = null; for (const b of this.boxes) { if (!b.on || b.bar || b.sh) continue; if (x + foot > b.x0 && x - foot < b.x1 && z + foot > b.z0 && z - foot < b.z1 && (!best || b.y1 > best.y1)) best = b; } return best; }
  lockAt(x) { return this.L.locks.find(l => x > l.x0 && x < l.x1); }
  tryFold(force, down) {
    if (this.folding > 0) return false; const p = this.p;
    if (this.inv) { const b = p.g; if (!force && this.lockAt(p.x)) { this.e('locked'); return false; } if (!b || this.stuck(p.x, b.y1 + .02, p.z, true)) { if (!force) { this.e('nofold', { b }); return false; } } if (b) p.y = b.y1; this.inv = false; p.vy = 0; }
    if (down && !this.flat && !this.top || this.top) return this.foldMap(force);
    const to = !this.flat;
    if (to) this.drop(); if (!force && (this.king || this.lockAt(p.x))) { this.e('locked'); return false; }
    if (to) { const b = this.stuck(p.x, p.y, p.z, true); if (b) { if (b.y1 - p.y < 1.3 && !this.boxes.some(q => q !== b && q.on && !q.thin && p.x + R > q.x0 && p.x - R < q.x1 && b.y1 + .4 < q.y1 && b.y1 + HT > q.y0)) { p.y = b.y1 + .02; p.vy = Math.max(0, p.vy); } else if (!force) { this.e('nofold', { b }); return false; } } }
    else {
      const b = p.g && p.g.on && !p.g.sh ? p.g : this.below(p.x, p.y, p.z, true, FT, true); let z = p.z; if (!b && p.g) { this.e('nofold', {}); return false; }
      if (b) { const lo = b.z0 + .8, hi = b.z1 - .8, c = clamp(p.z, lo, hi); z = null;
        for (let d = 0; d <= b.d && z == null; d += .5) for (const q of [c + d, c - d]) if (q >= lo - .01 && q <= hi + .01 && !this.stuck(p.x, p.y, q, false)) { z = q; break; }
        if (z == null) { this.e('nofold', { b }); return false; } }
      p.z = z;
    }
    this.folding = FOLD; this.toFlat = to; this.toTop = false; this.e('fold', { flat: to }); return true;
  }
  tryTurn() { // the third fold: turn the page over, through the floor to its other face
    if (this.folding > 0 || !this.flat) return false; const p = this.p, b = p.g; if (!b || !b.on) { this.e('nofold', {}); return false; }
    const y = this.inv ? b.y1 : b.y0, lo = this.inv ? y : y - HT; for (const q of this.boxes) if (q !== b && q.on && !q.thin && p.x + R * .8 > q.x0 && p.x - R * .8 < q.x1 && lo + .1 < q.y1 && lo + HT - .1 > q.y0) { this.e('nofold', { b: q }); return false; }
    this.folding = FOLD; this.turning = 1; this.toFlat = true; this.toTop = false; this.toInv = !this.inv; this.tb = b; p.vy = 0; this.e('turn', { inv: this.toInv }); return true; }
  invMove(dt) { // the underside: the same body, falling up
    const p = this.p; p.x += p.vx * dt; for (let n = 0; n < 2; n++) for (const b of this.boxes) if (b.on && !b.thin && !b.sh && p.x + R > b.x0 + .001 && p.x - R < b.x1 - .001 && p.y - .36 > b.y0 && p.y - HT < b.y1 - .02) { const l = p.x + R - b.x0, r = b.x1 - p.x + R; if (Math.min(l, r) > .7) continue; if (l < r) { p.x = b.x0 - R; p.vx = Math.min(0, p.vx); } else { p.x = b.x1 + R; p.vx = Math.max(0, p.vx); } }
    for (const a of this.arenas) if (a.s === 1) p.x = clamp(p.x, a.x0 + .5, a.x1 - .5); if (this.und && this.und.s !== 'sleep') p.x = clamp(p.x, this.und.x0 + .5, this.und.x1 - .5); p.x = Math.max(p.x, this.L.boxes[0].x + .5);
    const oy = p.y, was = p.g; p.y -= p.vy * dt; p.g = null;
    if (p.vy <= 0) { let best = null; for (const b of this.boxes) if (b.on && !b.sh && p.x + FT > b.x0 && p.x - FT < b.x1 && oy <= b.y0 + .42 + Math.abs(b.dy) && p.y >= b.y0 - (was === b ? .02 : 0) && (!best || b.y0 < best.y0)) best = b; if (best) { if (!was) { this.e('land', { v: -p.vy }); p.sq = .16; } p.y = best.y0; p.vy = 0; p.g = best; p.z = clamp(p.z, best.z0 + .8, best.z1 - .8); } }
    else for (const b of this.boxes) if (b.on && !b.thin && oy - HT >= b.y1 - .1 && p.y - HT < b.y1 && p.x + R > b.x0 && p.x - R < b.x1) { p.y = b.y1 + HT; p.vy = 0; }
    const g = p.g; if (g && !g.mv && !g.cr && p.x > g.x0 + 1 && p.x < g.x1 - 1 && !this.spiked(p, 1)) this.safe = { x: p.x, y: p.y, z: p.z, flat: true, inv: true, top: false };
    if (p.y > this.safe.y + 26) { this.e('fall', { x: p.x, y: p.y, z: p.z }); this.hurt(1, 0, 0, true); if (!this.dead) this.respawn(this.safe); return true; } return false; }
  foldMap(force) { // the second fold: straight down
    const p = this.p; if (!this.L.down && !this.top) return false; if (!force && (this.king || this.lockAt(p.x))) { this.e('locked'); return false; }
    if (!this.top) {
      if (this.boxes.some(b => b.on && !b.sh && b.y0 > p.y + .5 && p.x + FT > b.x0 && p.x - FT < b.x1 && p.z + FT > b.z0 && p.z - FT < b.z1)) { if (!force) { this.e('nofold', { roof: 1 }); return false; } }
      if (p.g) p.base = p.y; else { const b = this.roofAt(p.x, p.z); p.base = b && p.y - b.y1 < 6 ? b.y1 : p.y - 2; p.vy = Math.min(p.vy, 9); }
    } else { const b = this.roofAt(p.x, p.z); if (b) p.y = b.y1 + (p.g ? 0 : Math.max(.05, p.y - p.base)); }
    this.folding = FOLD; this.toFlat = false; this.toTop = !this.top; this.e('fold', { flat: this.toTop, map: 1 }); return true;
  }
  topMove(dt) { // walking on the map: x and z only, everything is floor except bars and empty sky
    const p = this.p, was = p.g; p.x += p.vx * dt; p.z += p.vz * dt;
    for (const b of this.boxes) if (b.on && b.bar) { const l = p.x + R - b.x0, r = b.x1 - p.x + R, k = p.z + R - b.z0, f = b.z1 - p.z + R, m = Math.min(l, r, k, f); if (m <= 0) continue; if (m === l) p.x = b.x0 - R; else if (m === r) p.x = b.x1 + R; else if (m === k) p.z = b.z0 - R; else p.z = b.z1 + R; }
    for (const a of this.arenas) if (a.s === 1) p.x = clamp(p.x, a.x0 + .5, a.x1 - .5); p.x = Math.max(p.x, this.L.boxes[0].x + .5); if (this.car && this.car.s !== 'sleep') { p.x = clamp(p.x, this.car.x0 + .5, this.car.x1 - .5); p.z = clamp(p.z, this.car.z0 + .5, this.car.z1 - .5); }
    const b = this.roofAt(p.x, p.z);
    if (was) { if (b) { p.g = b; p.y = b.y1; p.vy = 0; } else { p.g = null; p.base = p.y; p.vy = 0; } }
    else { p.y += p.vy * dt; if (p.vy <= 0 && p.y <= p.base && p.y > p.base - 1.3 && b) { p.g = b; this.e('land', { v: -p.vy }); p.sq = .16; p.y = b.y1; p.vy = 0; } }
    const g = p.g; if (g && !g.mv && !g.cr && !g.roof && p.x > g.x0 + 1 && p.x < g.x1 - 1 && p.z > g.z0 + .8 && p.z < g.z1 - .8 && !this.spiked(p, 1)) this.safe = { x: p.x, y: p.y, z: p.z, flat: false, top: true };
    if (!g && p.y < p.base - 7) { this.e('fall', { x: p.x, y: p.y, z: p.z }); this.hurt(1, 0, 0, true); if (!this.dead) this.respawn(this.bl && this.bl.s === 1 ? { ...this.cp } : this.safe); return true; }
    return false;
  }
  move(dt) { // moving slabs, crumbling slabs, blades
    for (const b of this.boxes) {
      if (b.sh) continue;
      if (b.mv) { const m = b.mv, o = m.a * Math.sin(TAU * (this.t / m.p + (m.ph || 0))), k = 'o' + m.ax, d = o - b[k]; b[k] = o; b.dx = b.dy = b.dz = 0; b['d' + m.ax] = dt ? d : 0; }
      if (b.cr) { if (b.st === 1 && (b.ct += dt) > .7) { b.st = 2; b.ct = 0; b.on = false; this.e('crumble', { b }); } else if (b.st === 2 && (b.ct += dt) > 2.6) { b.st = 0; b.ct = 0; b.on = true; } }
      b.x0 = b.x + b.ox; b.x1 = b.x0 + b.w; b.z0 = b.z + b.oz; b.z1 = b.z0 + b.d; b.y1 = b.top + b.oy; b.y0 = b.y1 - b.h;
    }
    this.light(dt);
    for (const q of this.pends) { q.a = 1.05 * Math.sin(TAU * (this.t / q.p + q.ph)); q.ty = q.y - q.L * Math.cos(q.a); q.tz = q.z + q.L * Math.sin(q.a); }
  }
  // lamps and the shadows they throw (true projection from the lamp, past each cast, onto the wall)
  light(dt) {
    const p = this.p;
    for (const l of this.lamps) {
      if (l.kind === 'swing') { const o = l.a * Math.sin(TAU * this.t / l.p); if (l.ax === 'x') l.x = l.bx + o; else l.z = l.bz + o; }
      if (l.kind === 'timed' && l.lit && (l.left -= dt) <= 0) { l.lit = false; this.e('lampout', l); }
      if (l.dim > 0) l.dim -= dt;
      if (this.carry === l) { const a = l.area; l.x = clamp(p.x, a[0], a[1]); l.z = clamp(p.z, a[2], a[3]); if (hyp(l.x - p.x, l.z - p.z) > 1.6) this.drop(); }
    }
    for (const c of this.casts) if (c.mv) { const o = c.mv.a * Math.sin(TAU * (this.t / c.mv.p + (c.mv.ph || 0))); if (c.mv.ax === 'x') c.X = c.x + o; else c.Y = c.top + o; }
    for (const b of this.boxes) if (b.sh) {
      const l = b.l, c = b.c, w = this.L.screens[l.sc], was = b.on, ox = (b.x0 + b.x1) / 2, oy = b.y1; b.vis = false; b.dx = b.dy = 0;
      if (l.lit && l.dim <= 0 && l.z > c.z + .5) { const s = (w.z - l.z) / (c.z - l.z); b.s = s; b.x0 = Math.max(w.x0, l.x + (c.X - c.w / 2 - l.x) * s); b.x1 = Math.min(w.x1, l.x + (c.X + c.w / 2 - l.x) * s); b.y1 = l.y + (c.Y - l.y) * s; b.y0 = l.y + (c.Y - c.h - l.y) * s; b.vis = b.x1 - b.x0 > .7 && b.y1 < w.y1 && b.y1 > w.y0 + .4; }
      b.on = b.vis && this.flat; if (b.on && was) { b.dx = (b.x0 + b.x1) / 2 - ox; b.dy = b.y1 - oy; }
    }
  }
  drop(home) { const l = this.carry; if (!l) return; this.carry = null; if (home) { l.x = l.hx; l.z = l.hz; } this.e('setdown', l); }
  nearLamp() { if (this.flat || this.carry) return this.carry; const p = this.p; return this.lamps.find(l => l.kind === 'carry' && Math.abs(l.y - 1.2 - p.y) < 1.5 && hyp(l.x - p.x, l.z - p.z) < 1.8); }
  hurt(n = 1, kx = 0, kz = 0, force) {
    const p = this.p; if ((p.inv > 0 && !force) || this.dead || this.done) return false;
    this.drop(); p.hp -= n; p.inv = 1.3; this.hits++; if (!force) { p.vx = kx * 9; p.vz = this.flat ? 0 : kz * 9; p.vy = 8; p.g = null; p.stun = .22; }
    this.e('hurt', { x: p.x, y: p.y, z: p.z }); if (p.hp <= 0) { this.dead = true; this.e('dead'); } return true;
  }
  respawn(s) { const p = this.p; this.drop(true); Object.assign(p, { x: s.x, y: s.y + .1, z: s.z, vx: 0, vy: 0, vz: 0, g: null, inv: 1.5, at: 0, stun: 0, flip: 0 }); this.flat = s.flat; this.top = !!s.top; this.inv = !!s.inv; this.turning = 0; if (s.inv) p.y = s.y; p.base = s.y; this.folding = 0; if (this.bl && this.bl.s === 1) { this.bl.s = 0; this.bl.X = this.bl.x; } this.e('respawn'); }
  revive() { this.dead = false; this.p.hp = this.H.hp; this.falls++; if (this.king && this.king.s !== 'sleep') { const k = this.king; k.s = 'taunt'; k.st = 0; k.hp = Math.min(k.max, k.hp + 3); this.cp = { x: -11, y: 0, z: 0, flat: false }; this.pil(true); this.waves = []; this.rocks = []; k.x = 9; k.z = 0; k.y = 0; } if (this.lam && this.lam.s !== 'sleep') { const k = this.lam; k.hp = Math.min(k.max, k.hp + 2); k.took = 0; k.cd = 2.5; k.snuff = 9; if (k.s !== 'dead') k.s = 'cast'; this.cp = { x: -12, y: 0, z: 3, flat: false }; this.foes = this.foes.filter(f => !f.add || f.s === 'dead'); } if (this.car && this.car.s !== 'sleep') { const k = this.car; k.hp = Math.min(k.max, k.hp + 2); k.took = 0; k.cd = 2.5; k.tear = 12; if (k.s !== 'dead') k.s = 'cast'; this.beams = []; this.cp = { x: -15, y: 0, z: 0, flat: false, top: false }; this.foes = this.foes.filter(f => !f.add || f.s === 'dead'); } if (this.und && this.und.s !== 'sleep') { const k = this.und; if (k.s !== 'dead') { k.hp = Math.min(k.max, k.hp + 2); k.took = 0; k.s = 'walk'; k.st = 0; k.cd = 2; k.u = false; k.x = 9; } this.waves = []; this.pokes = []; this.cp = { x: -13, y: 0, z: 0, flat: true, top: false }; this.foes = this.foes.filter(f => !f.add || f.s === 'dead'); } this.respawn(this.cp); for (const a of this.arenas) if (a.s === 1) { a.s = 0; for (const f of this.foes) if (f.a === a.id) { f.s = 'wait'; f.hp = f.max; f.x = f.hx; f.z = f.hz; } } this.shots = []; }
  step(dt, inp) { // inp: mx,my in [-1,1]; jump,atk,fold = pressed this step; hold = jump held
    this.t += dt; if (this.done) return; const p = this.p;
    if (this.folding > 0) { const was = this.folding; this.folding -= dt; if (was > FOLD / 2 && this.folding <= FOLD / 2) { if (this.turning) { this.inv = this.toInv; p.y = this.inv ? this.tb.y0 : this.tb.y1; this.turning = 0; } else { this.flat = this.toFlat; this.top = !!this.toTop; } } if (inp.jump) p.buf = .16; this.t -= dt; return; }
    if (this.dead) return; this.time += dt; this.move(dt);
    if (inp.fold) { if (this.tryFold()) return; } if (inp.down && this.L.turn) { if (this.flat ? this.tryTurn() : this.tryFold()) return; } else if (inp.down && (this.L.down || this.flat)) { if (this.tryFold(false, true)) return; }
    const lk = !this.king && this.lockAt(p.x); const md = this.flat ? 'flat' : this.top ? 'top' : 'deep'; if (lk && p.g && lk.m !== md) { if (this.tryFold(true, md === 'deep' && lk.m === 'top')) { this.e('lockon', { m: lk.m }); return; } }
    this.player(dt, inp); this.world(dt); this.foesStep(dt); if (this.king) this.kingStep(dt); if (this.lam) this.lamStep(dt); if (this.car) this.carStep(dt); if (this.und) this.undStep(dt);
  }
  player(dt, inp) {
    const p = this.p, H = this.H, flat = this.flat; for (const k of ['inv', 'coy', 'buf', 'acd', 'stun', 'flip', 'sq']) if (p[k] > 0) p[k] -= dt;
    if (p.g) { const b = p.g; if (b.on) { p.x += b.dx; p.y = this.inv ? b.y0 : b.y1; if (!flat) p.z += b.dz; } if (b.cr && b.st === 0) { b.st = 1; b.ct = 0; this.e('crack', { b }); } }
    let mx = inp.mx, mz = flat ? 0 : -inp.my; const l = hyp(mx, mz); if (l > 1) { mx /= l; mz /= l; }
    const slow = p.at > 0 && p.g ? .55 : 1, acc = p.g ? 95 : 58;
    if (!(p.stun > 0)) { const tx = mx * H.spd * slow, tz = mz * H.spd * slow, dx = tx - p.vx, dz = tz - p.vz, d = hyp(dx, dz), m = acc * dt; if (d <= m) { p.vx = tx; p.vz = tz; } else { p.vx += dx / d * m; p.vz += dz / d * m; } }
    if (flat) { p.vz = 0; if (p.fz) { p.fx = p.fx >= 0 ? 1 : -1; p.fz = 0; } }
    if (l > .15) { const n = hyp(mx, mz) || 1; p.fx = mx / n; p.fz = mz / n; }
    if (inp.jump) p.buf = .14;
    if (p.g) { p.coy = H.coy; p.jl = H.jumps; p.base = p.y; }
    if (p.buf > 0 && !(p.stun > 0)) { if (p.coy > 0) { p.vy = 15.5; p.jl = H.jumps - 1; p.coy = 0; p.buf = 0; p.g = null; p.cut = true; this.e('jump', { n: 1 }); } else if (inp.jump && p.jl > 0) { if (p.jl === H.jumps) p.jl--; if (p.jl > 0) { p.jl--; p.vy = 13.6; p.buf = 0; p.cut = true; p.flip = .42; this.e('jump', { n: 2 }); } } }
    if (p.cut && !inp.hold && p.vy > 6) { p.vy = 6; p.cut = false; }
    p.glide = !!(H.glide && inp.hold && p.vy < 0 && !p.g); p.vy = Math.max(p.glide ? -3.2 : -30, p.vy - GR * dt);
    if (this.inv) { if (this.invMove(dt)) return; } else if (this.top) { if (this.topMove(dt)) return; } else {
    // sideways
    const pz = p.z; p.x += p.vx * dt; if (!flat) p.z += p.vz * dt;
    for (let n = 0; n < 2; n++) for (const b of this.boxes) if (this.side(b, p, flat)) { // always leave by the nearest face, never through the block
      const l = p.x + R - b.x0, r = b.x1 - p.x + R, k = flat ? 99 : p.z + R - b.z0, f = flat ? 99 : b.z1 - p.z + R, m = Math.min(l, r, k, f); if (m > .7) continue;
      if (m === l) { p.x = b.x0 - R; p.vx = Math.min(0, p.vx); } else if (m === r) { p.x = b.x1 + R; p.vx = Math.max(0, p.vx); } else if (m === k) { p.z = b.z0 - R; p.vz = Math.min(0, p.vz); } else { p.z = b.z1 + R; p.vz = Math.max(0, p.vz); } }
    if (!flat) for (const b of this.rails) if (pz >= b.z0 && p.z < b.z0 + R && p.x > b.x0 - .2 && p.x < b.x1 + .2 && p.y > b.y1 - .5 && p.y < b.y1 + 12) { p.z = b.z0 + R; p.vz = Math.max(0, p.vz); }
    for (const a of this.arenas) if (a.s === 1) p.x = clamp(p.x, a.x0 + .5, a.x1 - .5); if ((this.king && this.king.s !== 'sleep') || (this.lam && this.lam.s !== 'sleep')) p.x = Math.max(p.x, -15.3); if (this.car && this.car.s !== 'sleep') { p.x = clamp(p.x, this.car.x0 + .5, this.car.x1 - .5); p.z = this.flat ? p.z : clamp(p.z, this.car.z0 + .5, this.car.z1 - .5); } if (this.lam) p.x = Math.min(p.x, 17.6); if (this.und && this.und.s !== 'sleep') p.x = clamp(p.x, this.und.x0 + .5, this.und.x1 - .5); p.x = Math.max(p.x, this.L.boxes[0].x + .5);
    // up and down
    const oy = p.y, was = p.g; p.y += p.vy * dt; p.g = null;
    if (p.vy <= 0) { let best = null; for (const b of this.boxes) { if (!b.on) continue; if (!(p.x + FT > b.x0 && p.x - FT < b.x1 && (flat || (p.z + FT > b.z0 && p.z - FT < b.z1)))) continue; if (oy >= b.y1 - .06 - Math.max(0, b.dy) - .36 && p.y <= b.y1 + (was === b ? .02 : 0)) if (!best || b.y1 > best.y1 + .01 || (Math.abs(b.y1 - best.y1) <= .01 && (b === was || (best !== was && this.zd(b, p.z) < this.zd(best, p.z))))) best = b; }
      if (best) { if (!was) { this.e('land', { v: -p.vy }); p.sq = .16; } p.y = best.y1; p.vy = 0; p.g = best; if (flat) p.z = clamp(p.z, best.z0 + .8, best.z1 - .8); } }
    else for (const b of this.boxes) if (b.on && !b.thin && oy + HT <= b.y0 + .1 && p.y + HT > b.y0 && p.x + R > b.x0 && p.x - R < b.x1 && (flat || (p.z + R > b.z0 && p.z - R < b.z1))) { p.y = b.y0 - HT; p.vy = 0; }
    const g = p.g; if (g && !g.sh && !g.mv && !g.cr && !g.pil && p.x > g.x0 + 1 && p.x < g.x1 - 1 && (flat || (p.z > g.z0 + .8 && p.z < g.z1 - .8)) && !this.spiked(p, 1)) this.safe = { x: p.x, y: p.y, z: p.z, flat, top: false };
    if (p.y < Math.max(this.safe.y - 15, (this.L.lava ?? -99) - .5)) { this.e(this.L.lava != null ? 'burn' : 'fall', { x: p.x, y: p.y, z: p.z }); this.hurt(1, 0, 0, true); if (!this.dead) this.respawn(this.bl && this.bl.s === 1 ? { ...this.cp } : this.safe); return; }
    }
    // sword
    if (p.at > 0) { p.at -= dt; if (p.at <= 0) p.hitset = null; }
    if (inp.atk && p.acd <= 0 && p.g) { const l = this.nearLamp(); if (l) { p.acd = .25; if (this.carry) this.drop(); else { this.carry = l; this.e('pickup', l); } return; } }
    if (inp.atk && p.acd <= 0) { p.at = .3; p.acd = .3; p.an = p.lastA > this.time - .75 ? (p.an + 1) % 3 : 0; p.lastA = this.time; p.hitset = new Set(); this.e('swing', { n: p.an, air: !p.g }); if (p.g) { p.vx += p.fx * 3; p.vz += flat ? 0 : p.fz * 3; } }
    if (p.at > 0 && p.at < .25 && p.hitset) this.strike();
  }
  side(b, p, flat) { return b.on && !b.thin && p.x + R > b.x0 + .001 && p.x - R < b.x1 - .001 && p.y + .36 < b.y1 && p.y + HT > b.y0 + .02 && (flat || (p.z + R > b.z0 + .001 && p.z - R < b.z1 - .001)); }
  reach(o, r, air) { const p = this.p, dx = o.x - p.x, dz = this.flat ? 0 : o.z - p.z, dy = this.top ? 0 : (o.y || 0) - p.y, d = hyp(dx, dz); r += this.H.rch; if (Math.abs(dy) > 2.4 || d > r) return false; return air || d < .9 || (dx * p.fx + dz * p.fz) / d > .1; }
  strike() {
    const p = this.p, air = !p.g, hs = p.hitset, r = this.H.dmg > 1 ? 3.1 : 2.7;
    for (const f of this.foes) if (!hs.has(f) && f.s !== 'dead' && f.s !== 'wait' && (f.k !== 'shade' || this.flat) && this.reach(f, r + f.r, air)) { hs.add(f); this.hitFoe(f, this.H.dmg * (p.an === 2 ? 2 : 1)); }
    for (const k of this.kegs) if (k.on && !hs.has(k) && this.reach(k, r + .4, air)) { k.on = false; this.e('keg', k); for (let i = 0; i < 5; i++) this.coins.push({ x: k.x + (i - 2) * .5, y: k.y + 1.2, z: k.z + 1, on: true, vy: 5 + i % 3, fy: k.y + .8, fresh: 1 }); }
    for (const s of this.shots) if (!s.mine && this.reach({ x: s.x, y: s.y - 1, z: s.z }, r + .6, air)) { s.mine = true; const o = s.o; const dx = o.x - s.x, dy = o.y + 1 - s.y, dz = o.z - s.z, d = hyp(dx, dy, dz) || 1; s.vx = dx / d * 20; s.vy = dy / d * 20; s.vz = dz / d * 20; s.l = 3; this.e('parry', s); }
    for (const l of this.lamps) if (l.kind === 'timed' && !hs.has(l) && this.reach({ x: l.x, y: l.y - 1.2, z: l.z }, r + .5, air)) { hs.add(l); l.lit = true; l.left = l.t; this.e('lampon', l); }
    const w = this.car; if (w && !hs.has(w) && w.s !== 'sleep' && w.s !== 'dead' && w.s !== 'flee' && this.reach({ x: w.x, y: w.y, z: w.z }, r + 1.1, air)) { hs.add(w); const n = Math.min(this.H.dmg * (p.an === 2 ? 2 : 1), 3 - w.took); w.took += n; w.hp -= n; this.e('hit', { x: w.x, y: w.y + 2, z: w.z, n, k: 'car', big: 1 }); if (w.hp <= 0) { w.s = 'dead'; w.st = 0; this.beams = []; this.shots = []; for (const f of this.foes) if (f.add && f.s !== 'dead') { f.s = 'dead'; f.st = 0; } this.e('kingdead', { x: w.x, y: w.y, z: w.z }); } else if (w.took >= 3) { w.s = 'flee'; w.st = 0; this.e('flee', { x: w.x, y: w.y, z: w.z }); } }
    const q = this.und; if (q && !hs.has(q) && q.s !== 'sleep' && q.s !== 'dead' && q.s !== 'turn' && q.u === this.inv && this.reach({ x: q.x, y: q.y, z: p.z }, r + 1.2, air)) { hs.add(q); if (q.s === 'stuck' && q.took < 3) { const n = Math.min(this.H.dmg * (p.an === 2 ? 2 : 1), 3 - q.took); q.took += n; q.hp -= n; this.e('hit', { x: q.x, y: q.y + (q.u ? -2 : 2), z: p.z, n, k: 'king', big: 1 }); if (q.hp <= 0) { q.s = 'dead'; q.st = 0; this.waves = []; this.pokes = []; for (const f of this.foes) if (f.add && f.s !== 'dead') { f.s = 'dead'; f.st = 0; } this.e('kingdead', { x: q.x, y: q.y, z: p.z }); } } else this.e('block', { x: q.x, y: q.y + (q.u ? -2 : 2), z: p.z }); }
    const m = this.lam; if (m && this.flat && !hs.has(m) && m.s !== 'sleep' && m.s !== 'dead' && m.s !== 'flee' && this.reach({ x: m.x, y: m.y, z: 0 }, r + 1.1, air)) { hs.add(m); const n = Math.min(this.H.dmg * (p.an === 2 ? 2 : 1), 3 - m.took); m.took += n; m.hp -= n; this.e('hit', { x: m.x, y: m.y + 2, z: m.z, n, k: 'lam', big: 1 }); if (m.hp <= 0) { m.s = 'dead'; m.st = 0; this.shots = []; for (const f of this.foes) if (f.add && f.s !== 'dead') { f.s = 'dead'; f.st = 0; } this.e('kingdead', { x: m.x, y: m.y, z: m.z }); } else if (m.took >= 3) { m.s = 'flee'; m.st = 0; this.e('flee', { x: m.x, y: m.y, z: m.z }); } }
    const k = this.king; if (k && !hs.has(k) && k.s !== 'sleep' && k.s !== 'dead' && this.reach({ x: k.x, y: k.y, z: k.z }, r + 1.5, air)) { hs.add(k); if (k.s === 'stun' && k.took < 6) { const n = Math.min(this.H.dmg * (p.an === 2 ? 2 : 1), 6 - k.took); k.took += n; k.hp -= n; this.e('hit', { x: k.x, y: k.y + 2, z: k.z, n, k: 'king', big: 1 }); if (k.hp <= 0) { k.s = 'dead'; k.st = 0; this.waves = []; this.rocks = []; this.kills++; this.e('kingdead', { x: k.x, y: k.y, z: k.z }); } } else this.e('block', { x: k.x, y: k.y + 2, z: k.z }); }
  }
  hitFoe(f, n, stomp) {
    const p = this.p, dx = f.x - p.x, dz = this.flat ? 0 : f.z - p.z, d = hyp(dx, dz) || 1;
    if (f.k === 'warrior' && !stomp && (f.s === 'chase' || f.s === 'idle') && !this.flat && (f.fx * -dx + f.fz * -dz) / d > .35) { f.cd = Math.min(f.cd, .1); this.e('block', { x: f.x, y: f.y + 1.2, z: f.z }); return; }
    f.hp -= n; f.kx = dx / d * 7; f.kz = dz / d * 7; this.e('hit', { x: f.x, y: f.y + 1.1, z: f.z, n, k: f.k });
    if (f.hp <= 0) { f.s = 'dead'; f.st = 0; this.kills++; this.e('kill', f); if (f.u) for (let i = 0; i < 3; i++) this.coins.push({ x: f.x + (i - 1) * .8, y: f.y - 1, z: f.z, on: true }); else for (let i = 0; i < 3; i++) this.coins.push({ x: f.x + (i - 1) * .7, y: f.y + 1, z: f.z, on: true, vy: 6 + i, fy: f.y + .8, fresh: 1 }); } else { f.s = 'hurt'; f.st = 0; }
  }
  spiked(p, m = 0) { if (this.inv) return this.L.under.some(s => p.x > s[0] - m - .15 && p.x < s[0] + s[1] + m + .15 && Math.abs(p.y - s[2]) < .6); return this.L.spikes.some(s => p.x > s[0] - m - .15 && p.x < s[0] + s[2] + m + .15 && (this.top || p.y < s[4] + .5 && p.y > s[4] - 1) && (this.flat || (p.z > s[1] - m - .15 && p.z < s[1] + s[3] + m + .15))); }
  near(o, r, ry = 1.6) { const p = this.p; return Math.abs(o.x - p.x) < r && (this.top || Math.abs(o.y - p.y - (this.inv ? -.9 : .9)) < ry) && (this.flat || Math.abs(o.z - p.z) < r); }
  world(dt) {
    const p = this.p;
    for (const c of this.coins) { if (!c.on) continue; if (c.fresh) { c.fresh -= dt * 2.5; c.vy -= 26 * dt; c.y += c.vy * dt; if (c.y < c.fy) { c.y = c.fy; c.vy = 0; } if (c.fresh > 0) continue; c.fresh = c.y > c.fy ? .001 : 0; } if (this.near(c, 1.05)) { c.on = false; this.got++; this.e('coin', c); } }
    if (this.H.mag) for (const c of this.coins) if (c.on && !(c.fresh > 0) && this.near(c, this.H.mag, this.H.mag)) { const k = Math.min(1, dt * 9); c.x += (p.x - c.x) * k; c.y += (p.y + .9 - c.y) * k; if (!this.flat) c.z += (p.z - c.z) * k; }
    if (this.nine && this.nine.on && this.near(this.nine, 1.4)) { this.nine.on = false; this.e('nine', this.nine); }
    for (const c of this.shards) if (c.on && this.near(c, 1.3)) { c.on = false; this.gems++; this.e('shard', c); }
    for (const c of this.hearts) if (c.on && p.hp < this.H.hp && this.near(c, 1.2)) { c.on = false; p.hp++; this.e('heart', c); }
    for (const c of this.checks) if (!c.lit && !this.inv && Math.abs(c.x - p.x) < 2.4 && Math.abs(c.y - p.y) < 3 && p.g) { c.lit = true; const b = p.g; this.cp = { x: p.x, y: p.y, z: p.z, flat: this.flat, top: this.top }; if (b.mv || b.cr) this.cp = this.safe; this.e('check', c); }
    if (this.spiked(p) && p.g) this.hurt(1, p.x < 0 ? 0 : -Math.sign(p.vx || p.fx) * .7, -Math.sign(p.vz) * .7);
    for (const q of this.pends) if (hyp(q.x - p.x, this.top ? 0 : q.ty - p.y - 1, this.flat ? 0 : q.tz - p.z) < 1.35) this.hurt(1, Math.sign(p.x - q.x) || -1, Math.sign(p.z - q.tz));
    for (const s of this.shots) { s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt; s.l -= dt; if (s.mine && this.lam && s.o === this.lam && hyp(s.x - s.o.x, s.y - s.o.y - 1.5) < 1.8) { s.l = 0; s.o.daze = 3.5; this.e('daze', s.o); } if (s.mine) { for (const f of this.foes) if (f.s !== 'dead' && f.s !== 'wait' && hyp(f.x - s.x, this.top ? 0 : f.y + 1 - s.y, this.flat ? 0 : f.z - s.z) < 1.2) { s.l = 0; this.hitFoe(f, 2, true); } } else if (this.near({ x: s.x, y: s.y, z: s.z }, .7, 1)) { s.l = 0; const d = hyp(s.vx, s.vz) || 1; this.hurt(1, s.vx / d, s.vz / d); } if (s.l <= 0) this.e('pop', s); }
    this.shots = this.shots.filter(s => s.l > 0);
    for (const a of this.arenas) { if (a.s === 0 && p.x > a.x0 + 1.2 && p.x < a.x1 && p.g && !this.inv) { a.s = 1; a.st = 0; this.cp = { x: p.x, y: p.y, z: p.z, flat: this.flat, top: this.top }; this.e('arena', a); let i = 0; for (const f of this.foes) if (f.a === a.id) { f.s = 'rise'; f.st = -.25 * i++; f.box = f.box; } } else if (a.s === 1 && this.foes.every(f => f.a !== a.id || f.s === 'dead')) { a.s = 2; this.e('clear', a); } }
    const b = this.bl; if (b) { if (b.s === 0 && p.x > b.at && p.x < b.end - 10 && (b.top ? this.top : this.flat)) { b.s = 1; b.X = b.x; b.y = 3 + b.r; this.cp = { ...b.cp }; this.e('boulder'); }
      if (b.s === 1) { const lead = p.x - b.X; b.X += (b.v + clamp((lead - 13) * .5, 0, 5)) * dt; const g = b.top ? this.roofAt(b.X, 0, 5) : this.below(b.X, 99, 0, true, 1.2); const y = (g && !g.thin ? g.y1 : g && g.thin ? 5 : -30) + b.r; b.y += (y - b.y) * Math.min(1, dt * (y > b.y ? 14 : 5)); if (b.top ? p.x - b.X < b.r * .8 : hyp(b.X - p.x, b.y - p.y - .9) < b.r + .2) { this.e('smash'); this.hurt(1, 0, 0, true); if (!this.dead) this.respawn(this.cp); } if (b.X > b.end) { b.s = 2; this.e('crash', { x: b.X, y: 0, z: 0 }); } } }
    const ex = this.L.exit; if (ex && Math.abs(p.x - ex[0]) < 1.3 && Math.abs(p.y - ex[1]) < 2.5 && !this.inv && (this.flat || Math.abs(p.z - ex[2]) < 2)) { this.done = true; this.e('win'); }
  }
  foesStep(dt) {
    const p = this.p, flat = this.flat;
    for (const f of this.foes) {
      f.st += dt; if (f.s === 'dead' || f.s === 'wait') continue; if (f.k === 'shade' && !flat && f.s !== 'rise') { f.st -= dt; continue; } if (f.s !== 'rise' && !!f.u !== this.inv) { f.st -= dt; if (f.s !== 'hurt') f.s = 'idle'; continue; } f.cd -= dt;
      const dx = p.x - f.x, dz = flat ? 0 : p.z - f.z, dy = this.top ? 0 : (p.y - f.y) * (this.inv ? -1 : 1), d = hyp(dx, dz) || .001, nx = dx / d, nz = dz / d; f.mv = 0;
      if (Math.abs(f.kx) + Math.abs(f.kz) > .1) { f.x += f.kx * dt; f.z += f.kz * dt; f.kx *= 1 - 7 * dt; f.kz *= 1 - 7 * dt; }
      if (f.s === 'rise') { if (f.st > 1.1) { f.s = 'chase'; f.cd = .6; } continue; }
      if (!this.top && p.vy < -2 && !p.g && dy > .9 && dy < 2.2 && d < 1.15) { this.hitFoe(f, 1, true); p.vy = 13; p.jl = this.H.jumps - 1; p.cut = false; p.inv = Math.max(p.inv, .25); this.e('stomp', f); continue; }
      if (f.s === 'hurt') { if (f.st > .32) { f.s = 'chase'; f.cd = Math.max(f.cd, .35); } }
      else if (f.s === 'idle') { if (d < (f.k === 'mage' ? 17 : 9) && Math.abs(dy) < (f.k === 'mage' ? 6 : 2.5)) { f.s = 'chase'; f.cd = .5; this.e('seen', f); } }
      else if (f.s === 'chase') { f.fx = nx; f.fz = nz; if (f.k === 'mage') { if (d > 20) f.s = 'idle'; else if (f.cd <= 0) { f.s = 'wind'; f.st = 0; this.e('wind', f); } } else { const same = Math.abs(dy) < 1.2; if (d > 14 || Math.abs(dy) > 5) f.s = 'idle'; else if (d < f.reach && same) { if (f.cd <= 0) { f.s = 'wind'; f.st = 0; this.e('wind', f); } } else if (same || d > 1.5) { f.x += nx * f.spd * dt; f.z += nz * f.spd * dt; f.mv = 1; } } }
      else if (f.s === 'wind') { if (f.k === 'mage') { f.fx = nx; f.fz = nz; } if (f.st > f.wind) { f.s = 'rec'; f.st = 0; if (f.k === 'mage') { const tx = p.x - f.x, ty = this.top ? 0 : p.y - f.y, tz = flat ? 0 : p.z - f.z, l = hyp(tx, ty, tz) || 1; this.shots.push({ x: f.x + nx, y: f.y + 1.3, z: f.z + nz, vx: tx / l * 9.5, vy: ty / l * 9.5, vz: tz / l * 9.5, l: 3.4, o: f }); this.e('cast', f); } else { this.e('chop', f); if (d < f.reach + .5 && Math.abs(dy) < 1.5 && (dx * f.fx + dz * f.fz) / d > .2) this.hurt(1, nx, nz); } } }
      else if (f.s === 'rec') { if (f.st > f.rec) { f.s = 'chase'; f.cd = .3; } }
      if (f.box) { f.x = clamp(f.x, f.box.x0 + .7, f.box.x1 - .7); f.z = clamp(f.z, f.box.z0 + .7, f.box.z1 - .7); } if (f.a) { const a = this.arenas.find(q => q.id === f.a); f.x = clamp(f.x, a.x0 + 1, a.x1 - 1); }
      for (const b of this.boxes) if (!b.thin && b !== f.box && b.y1 > f.y + .5 && b.y0 < f.y + 1 && f.x + f.r > b.x0 && f.x - f.r < b.x1 && f.z + f.r > b.z0 && f.z - f.r < b.z1) { const a = [f.x + f.r - b.x0, b.x1 - f.x + f.r, f.z + f.r - b.z0, b.z1 - f.z + f.r], m = Math.min(...a), i = a.indexOf(m); if (i === 0) f.x -= m; else if (i === 1) f.x += m; else if (i === 2) f.z -= m; else f.z += m; }
      for (const g of this.foes) if (g !== f && g.s !== 'dead' && g.s !== 'wait' && f.box === g.box) { const ax = f.x - g.x, az = f.z - g.z, q = hyp(ax, az) || .01; if (q < 1.3) { f.x += ax / q * (1.3 - q) * .5; f.z += az / q * (1.3 - q) * .5; } }
    }
  }
  carStep(dt) { // the Cartographer: stands on tower tops only the map can reach, and rules burning lines across it
    const k = this.car, p = this.p; k.st += dt; const dx = p.x - k.x, dz = this.flat ? 0 : p.z - k.z, d = hyp(dx, dz) || 1; k.fx = dx / d; k.fz = dz / d;
    for (const b of this.beams) { b.t += dt; if (b.t > .95 && b.t < 1.45 && !(this.flat && b.ax === 'x')) { const hit = Math.abs(b.ax === 'x' ? p.z - b.c : p.x - b.c) < .95; if (hit && (this.top || p.y < 2.2)) this.hurt(1, b.ax === 'x' ? 0 : Math.sign(p.x - b.c) || 1, b.ax === 'x' ? Math.sign(p.z - b.c) || 1 : 0); } if (b.t > .95 && !b.f) { b.f = 1; this.e('beam', b); } } this.beams = this.beams.filter(b => b.t < 1.6);
    if (k.s === 'dead') { if (k.st > 3.4) { this.done = true; this.e('win'); } return; }
    if (k.s === 'sleep') { if (p.x > -15.5) { k.s = 'cast'; k.st = 0; this.e('carstart', k); } return; }
    if (k.s === 'flee') { if (k.st > .9) { k.n++; k.took = 0; const q = k.spots[k.n % k.spots.length]; k.x = q[0]; k.y = q[1]; k.z = q[2]; k.s = 'cast'; k.st = 0; k.cd = 1.6; this.e('lamback', k); const kinds = [['minion', 'minion'], ['minion', 'warrior'], ['minion', 'minion', 'minion'], ['warrior', 'minion']][Math.min(3, k.n - 1)]; kinds.forEach((q, i) => { if (this.foes.filter(f => f.add && f.s !== 'dead').length < 3) { const x = p.x > 1 ? -5 + i * 2 : 2 + i * 2, f = { k: q, x, y: 0, z: i * 3 - 2, ...FOE[q], add: 1, hx: x, hz: 0, max: FOE[q].hp, fx: -1, fz: 0, s: 'rise', st: -.2 * i, cd: 1, kx: 0, kz: 0, box: this.boxes[1] }; this.foes.push(f); this.e('spawn', f); } }); } return; }
    k.cd -= dt; if (k.cd <= 0) { k.cd = 3.3 - k.n * .35; k.ax = 1 - k.ax; const n = 1 + Math.min(2, k.n); for (let i = 0; i < n; i++) this.beams.push({ ax: (k.ax + i) % 2 ? 'x' : 'z', c: (k.ax + i) % 2 ? p.z + (i ? (i - 1.5) * 7 : 0) : p.x + (i ? (i - 1.5) * 7 : 0), t: -i * .25 }); this.e('rule', k); }
    if (k.n >= 2) { k.tear -= dt; if (k.tear < 1.1 && !k.warn) { k.warn = 1; if (this.top) this.e('tearwarn', k); } if (k.tear <= 0) { k.warn = 0; k.tear = 13; if (this.top) { this.tryFold(true); this.e('tear', k); } } }
  }
  undStep(dt) { // the Underking: whichever face of the floor you are on, he would rather be on the other
    const k = this.und, p = this.p, sg = k.u ? -1 : 1, go = s => { k.s = s; k.st = 0; }; k.st += dt; k.z = p.z; const dx = p.x - k.x, d = Math.abs(dx), same = k.u === this.inv; k.y = k.u ? k.bot : k.top; k.mv = 0;
    for (const w of this.waves) { w.x += w.v * dt; const h = w.u ? k.bot - p.y : p.y - k.top; if (w.u === this.inv && Math.abs(w.x - p.x) < .75 && h < .95 && h > -.5) this.hurt(1, Math.sign(w.v), 0); } this.waves = this.waves.filter(w => w.x > k.x0 && w.x < k.x1);
    for (const q of this.pokes) { q.t += dt; if (q.t > .85 && !q.f) { q.f = 1; this.e('poke', q); } const h = q.u ? k.bot - p.y : p.y - k.top; if (q.t > .85 && q.t < 1.15 && q.u === this.inv && Math.abs(q.x - p.x) < 1.15 && h < 1.7) this.hurt(1, Math.sign(p.x - q.x) || 1, 0); } this.pokes = this.pokes.filter(q => q.t < 1.4);
    if (k.s === 'dead') { if (k.st > 3.4) { this.done = true; this.e('win'); } return; }
    if (k.s === 'sleep') { if (p.x > -15 && this.flat && this.folding <= 0) { go('roar'); this.e('undstart', k); } return; }
    if (k.s === 'roar') { if (k.st > 1.2) go('walk'); return; }
    if (k.s === 'walk') { k.cd -= dt; k.fx = dx > 0 ? 1 : -1; if (same) { if (d > 2.6) { k.x += k.fx * (3.6 + k.n * .5) * dt; k.mv = 1; } if (k.cd <= 0 && d < 6.5) { go('wind'); this.e('wind', k); } } else if (k.cd <= 0) { k.cd = 1.7 - k.n * .15; this.pokes.push({ x: p.x + p.vx * .25, t: 0, u: !k.u }); if (k.n >= 2) this.pokes.push({ x: p.x + p.vx * .25 + (k.n % 2 ? 3 : -3), t: -.25, u: !k.u }); this.e('pound', k); } }
    else if (k.s === 'wind') { if (k.st > .85 - k.n * .07) { for (const v of [-1, 1]) this.waves.push({ x: k.x + v * 1.4, v: v * (9.5 + k.n), u: k.u, y: k.y + sg * 1.25 }); if (d < 2.4 && same && Math.abs(p.y - k.y) < 2) this.hurt(1, Math.sign(dx) || 1, 0); this.e('uslam', k); if (k.n >= 3 && !k.two) { k.two = 1; k.st = .3; } else { k.two = 0; go('stuck'); this.e('stuck', k); } } }
    else if (k.s === 'stuck') { if (k.took >= 3) { go('turn'); this.e('uturn', k); } else if (k.st > 2.1 - k.n * .12) { k.took = 0; k.cd = .5; go('walk'); } }
    else if (k.s === 'turn') { if (k.st > .55 && !k.fl) { k.fl = 1; k.u = !k.u; k.n++; k.took = 0; k.x = clamp(-p.x * .7, k.x0 + 4, k.x1 - 4); const f = { k: k.n > 2 ? 'warrior' : 'minion' }; if (this.foes.filter(f => f.add && f.s !== 'dead').length < 2) { const u = !k.u, x = clamp(p.x + (p.x > 0 ? -7 : 7), k.x0 + 2, k.x1 - 2), o = { ...f, x, y: u ? k.bot : k.top, z: 0, ...FOE[f.k], add: 1, u: u ? 1 : 0, hx: x, hz: 0, max: FOE[f.k].hp, fx: -1, fz: 0, s: 'rise', st: 0, cd: 1, kx: 0, kz: 0, box: this.boxes[1] }; this.foes.push(o); this.e('spawn', o); } } if (k.st > 1.1) { k.fl = 0; k.cd = 1.4; go('walk'); } } }
  lamStep(dt) { // the Lamplighter: keeps to high perches, throws bolts, and puts out the light
    const k = this.lam, p = this.p, L = this.lamps[0]; k.st += dt; k.fx = p.x > k.x ? 1 : -1; k.fz = 1; if (k.daze > 0) k.daze -= dt;
    if (k.s === 'dead') { if (k.st > 3.4) { this.done = true; this.e('win'); } return; }
    if (k.s === 'sleep') { if (p.x > -13.5) { k.s = 'cast'; k.st = 0; this.e('lamstart', k); } return; }
    if (k.s === 'flee') { if (k.st > 1) { k.n++; k.took = 0; const q = k.spots[k.n % k.spots.length]; k.x = q[0]; k.y = q[1]; k.s = 'cast'; k.st = 0; k.cd = 2.2; k.snuff = 7; if (this.flat) this.tryFold(true); this.drop(); L.hx = k.homes[k.n % 4]; L.x = L.hx; L.z = L.hz; this.e('lamback', k); const kinds = [['minion', 'minion'], ['shade', 'minion'], ['shade', 'shade'], ['shade', 'warrior']][Math.min(3, k.n - 1)]; kinds.forEach((q, i) => { if (this.foes.filter(f => f.add && f.s !== 'dead').length < 3) { const x = p.x > 1 ? -8 + i * 3 : 6 + i * 3; const f = { k: q, x, y: 0, z: 0, ...FOE[q], add: 1, hx: x, hz: 0, max: FOE[q].hp, fx: -1, fz: 0, s: 'rise', st: -.2 * i, cd: 1, kx: 0, kz: 0, box: this.boxes[1] }; this.foes.push(f); this.e('spawn', f); } }); } return; }
    if (k.daze > 0) return;
    if (k.n > 0) { k.snuff -= dt; if (k.snuff < .9 && !k.warn) { k.warn = 1; this.e('snuffwarn', k); } if (k.snuff <= 0) { k.warn = 0; k.snuff = 10 - k.n; L.dim = 1.9; this.e('snuff', L); } }
    k.cd -= dt; if (k.cd < .7 && k.s === 'cast') { k.s = 'wind'; k.st = 0; this.e('wind', k); } if (k.s === 'wind' && k.cd <= 0) { k.s = 'cast'; k.cd = 3 - k.n * .3; const f = this.flat, x = p.x - k.x, y = p.y + .9 - k.y - 1.8, z = f ? 0 : p.z - k.z, l = hyp(x, y, z) || 1; this.shots.push({ x: k.x, y: k.y + 1.8, z: f ? p.z : k.z, vx: x / l * 10, vy: y / l * 10, vz: z / l * 10, l: 3.6, o: k }); this.e('cast', { x: k.x, y: k.y + 1, z: k.z, fx: 0, fz: 0 }); }
  }
  pil(up) { for (const b of this.boxes) if (b.pil) { b.on = up; b.brk = false; } this.e('pillars', { up }); }
  kingStep(dt) {
    const k = this.king, p = this.p, go = s => { k.s = s; k.st = 0; }; k.st += dt; const dx = p.x - k.x, dz = p.z - k.z, d = hyp(dx, this.flat ? 0 : dz) || .01;
    if (k.s === 'dead') { if (k.st > 3.4) { this.done = true; this.e('win'); } return; }
    if (k.s === 'sleep') { if (p.x > -12) { go('taunt'); this.e('king'); } return; }
    if (k.s === 'taunt') { k.fx = dx / d; k.fz = this.flat ? 0 : dz / d; if (k.st > 1.3) go('aim'); }
    else if (k.s === 'aim') { if (k.st < .75) { k.fx = dx / d; k.fz = dz / d; } if (k.st > 1.05 - k.n * .06) { go('charge'); this.e('charge', k); } }
    else if (k.s === 'charge') { const sp = 17 + k.n; k.x += k.fx * sp * dt; k.z += k.fz * sp * dt; if (d < 1.9 && p.y < k.y + 2.6) this.hurt(1, k.fx, k.fz);
      const b = this.boxes.find(b => b.pil && b.on && k.x + 1 > b.x0 && k.x - 1 < b.x1 && k.z + 1 > b.z0 && k.z - 1 < b.z1);
      if (b) { b.on = false; b.brk = true; k.x -= k.fx * 1; k.z -= k.fz * 1; k.took = 0; k.from = 'deep'; go('stun'); this.e('pillar', { x: b.x + 1, y: 2, z: b.z + 1 }); }
      else if (k.x < k.x0 + 1.5 || k.x > k.x1 - 1.5 || k.z < k.z0 + 1.2 || k.z > k.z1 - 1.2) { k.x = clamp(k.x, k.x0 + 1.5, k.x1 - 1.5); k.z = clamp(k.z, k.z0 + 1.2, k.z1 - 1.2); go('rest'); this.e('skid', k); } }
    else if (k.s === 'rest') { if (k.st > .7) { if (!this.boxes.some(b => b.pil && b.on)) this.pil(true); go('aim'); } }
    else if (k.s === 'stun') { if (k.st > 3.3 || k.took >= 6) { if (k.from === 'deep') { go('leap'); k.side = p.x < k.x ? 1 : -1; k.lx = k.x; k.lz = k.z; this.pil(false); this.e('leap', k); } else { k.n++; go('back'); this.tryFold(true); this.e('leap', k); } } }
    else if (k.s === 'leap') { const t = Math.min(1, k.st / .9); k.x = k.lx + (k.side * 12 - k.lx) * t; k.z = k.lz * (1 - t); k.y = 9 * 4 * t * (1 - t) * .5; k.fx = -k.side; k.fz = 0; if (t >= 1) { k.y = 0; k.sl = 0; go('slam'); this.e('slam', k); if (!this.flat) this.tryFold(true); } }
    else if (k.s === 'slam') { const n = 3 + Math.min(2, k.n), gap = 1.25 - k.n * .1; if (k.st > .55 + k.sl * gap && k.sl < n) { k.sl++; this.waves.push({ x: k.x - k.side * 1.6, v: -k.side * (10 + k.n * 1.2 + (k.sl % 2) * 1.5) }); this.e('wave', k); if (k.sl % 2 === 0) this.rocks.push({ x: p.x, y: 15, z: 0, vy: 0, w: .7 }); } if (k.st > .8 + n * gap) { k.took = 0; k.from = 'flat'; go('stun'); this.e('stuck', k); } if (d < 1.8 && p.y < 2.4) this.hurt(1, -k.side, 0); }
    else if (k.s === 'back') { if (k.st > .5) { if (!this.boxes.some(b => b.pil && b.on)) this.pil(true); go('taunt'); if (this.stuck(p.x, p.y, p.z, false)) { p.z = 0; } } }
    for (const w of this.waves) { w.x += w.v * dt; if (Math.abs(w.x - p.x) < .75 && p.y < .95) this.hurt(1, Math.sign(w.v), 0); } this.waves = this.waves.filter(w => Math.abs(w.x) < 16 && this.flat);
    for (const r of this.rocks) { if (r.w > 0) r.w -= dt; else { r.vy -= 34 * dt; r.y += r.vy * dt; if (r.y > p.y - .2 && r.y < p.y + 2.2 && Math.abs(r.x - p.x) < 1.15) { this.hurt(1, Math.sign(p.x - r.x) || 1, 0); } if (r.y < .5) { r.d = 1; this.e('rock', { x: r.x, y: .4, z: r.z }); } } } this.rocks = this.rocks.filter(r => !r.d);
  }
}
window.Sim = Sim; window.HEROES = HEROES; window.FOLD_T = FOLD;
})();
