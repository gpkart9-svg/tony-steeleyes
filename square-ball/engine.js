/* Square Ball: rules and physics. Units: the table is 10 wide and 16 long, x across, z down the table.
   Side 0 is near (z > 0), side 1 is far (z < 0). Everything moves in fixed steps of 1/240 second. */
(function (root) {
  'use strict';
  const W = 5, L = 8, R = .28, DT = 1 / 240, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), hyp = Math.hypot;

  // pace: how fast the paddle can move. look: seconds between looks at the ball. miss: how far off its guess can be. nerve: how often it goes for corners.
  const RIVALS = [
    { id: 'norm', name: 'Norm', line: 'Fixes radios. Plays the same way.', w: 2.3, pace: 6.6, look: 0.36, miss: 1.5, nerve: .15, spin: 0, push: 0, table: 'plain' },
    { id: 'peaches', name: 'Peaches', line: 'All corners. No mercy.', w: 2.0, pace: 7.8, look: 0.31, miss: 1.05, nerve: .8, spin: .1, push: .1, table: 'posts' },
    { id: 'lou', name: 'Big Lou', line: 'Slow. Wide. Guards a small goal.', w: 2.5, pace: 6.2, look: 0.3, miss: 0.98, nerve: .3, spin: 0, push: .5, table: 'goals' },
    { id: 'twins', name: 'The Twins', line: 'There are two of them. They don’t talk.', w: 1.45, pace: 6.8, look: 0.32, miss: 1.3, nerve: .4, spin: .1, push: .1, table: 'island', twin: true },
    { id: 'dizzy', name: 'Dizzy', line: 'Puts spin on everything. Even breakfast.', w: 2.1, pace: 9.0, look: 0.28, miss: 1.25, nerve: .5, spin: 1, push: .2, table: 'record' },
    { id: 'slick', name: 'Slick', line: 'Soft hands. Mean drop shots.', w: 2.1, pace: 13, look: 0.2, miss: 0.62, nerve: .7, spin: .3, push: -.3, table: 'belts' },
    { id: 'lefty', name: 'Lefty', line: 'Loves the left. Knows you know.', w: 2.1, pace: 12.5, look: 0.19, miss: 0.7, nerve: .9, spin: .4, push: .4, table: 'gates', lean: -1 },
    { id: 'wall', name: 'The Wall', line: 'Has not missed since August.', w: 2.5, pace: 10.8, look: 0.2, miss: 0.98, nerve: .4, spin: .2, push: .1, table: 'double' },
    { id: 'nine', name: 'Number Nine', line: 'The champion. Drives home after.', w: 2.1, pace: 20, look: 0.12, miss: 0.5, nerve: .9, spin: .7, push: .7, table: 'speedway' }];
  const TABLES = {
    plain: { name: 'The classic', note: 'Nothing in the way' }, posts: { name: 'Two posts', note: 'Bumpers at midcourt' }, goals: { name: 'Short goals', note: 'Corners are closed off' }, island: { name: 'The island', note: 'One big bumper in the middle' },
    record: { name: 'The record', note: 'The turntable bends the ball' }, belts: { name: 'The belts', note: 'Two belts drag the ball sideways' }, gates: { name: 'Sliding gates', note: 'Time your shot' }, double: { name: 'Double trouble', note: 'A second ball joins long rallies' }, speedway: { name: 'The speedway', note: 'Faster from the first serve' } };

  function rng(s) { let a = s | 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* o: {table, rival (index or -1 for a person), to, seed, wall} */
  function match(o) {
    const rv = o.rival >= 0 ? RIVALS[o.rival] : null, m = { o, t: 0, rnd: rng(o.seed || 1), balls: [], score: [0, 0], rally: 0, best: 0, serve: 0, wait: 1.1, over: false, ev: [], posts: [], gates: [], belts: [], disc: null, goal: 99, table: o.table, to: o.to || 7, start: o.table === 'speedway' ? 13 : 10.4, top: o.table === 'speedway' ? 34 : 31, hits: 0 };
    m.pads = [{ side: 0, x: 0, z: 6.9, w: 2.2, tx: 0, tz: 6.9, vx: 0, vz: 0, px: 0, pz: 6.9 }]; if (o.wall) m.wall = true; else if (rv && rv.twin) m.pads.push(pad(1, -2.4, rv.w), pad(1, 2.4, rv.w)); else m.pads.push(pad(1, 0, rv ? rv.w : 2.2));
    const T = o.table; if (T === 'posts') m.posts = [{ x: -2.1, z: 0, r: .55 }, { x: 2.1, z: 0, r: .55 }]; if (T === 'island') m.posts = [{ x: 0, z: 0, r: 1.05 }]; if (T === 'goals') m.goal = 3.6; if (T === 'record') m.disc = { x: 0, z: 0, r: 2.7, a: 0 }; if (T === 'belts') m.belts = [{ z: -1.7, h: .75, v: 5 }, { z: 1.7, h: .75, v: -5 }]; if (T === 'gates') m.gates = [{ x: -2, z: 0, w: 1.7, h: .26, a: 0 }, { x: 2, z: 0, w: 1.7, h: .26, a: 1 }];
    m.rv = rv; m.mind = { next: 0, x: 0, z: -6.9, aim: 0 }; return m;
  }
  const pad = (side, x, w) => ({ side, x, z: -6.9, w, tx: x, tz: -6.9, vx: 0, vz: 0, px: x, pz: -6.9, home: x });
  function launch(m, extra) { const d = extra ? (m.rnd() < .5 ? 1 : -1) : m.serve === 0 ? -1 : 1, a = (m.rnd() - .5) * .9, v = m.start * (extra ? .85 : 1); const s = m.table === 'island' || m.table === 'record' ? (m.rnd() < .5 ? -2.6 : 2.6) : 0; m.balls.push({ x: s, z: 0, vx: Math.sin(a) * v, vz: d * Math.cos(a) * v, spin: 0, v, last: -1, hits: 0 }); if (m.wall) m.balls[0].vz = -Math.abs(m.balls[0].vz); m.ev.push({ t: 'serve' }); }

  /* The rival looks at the ball now and then, guesses where it will be, and walks there at its own pace.
     It sees only what you see: position and direction. The longer the trip and the more the spin, the worse the guess. */
  function think(m, dt) {
    const r = m.rv, k = m.mind; if (!r) return; k.next -= dt; const mine = m.pads.filter(p => p.side === 1);
    if (k.next <= 0) {
      k.next = r.look * (.8 + m.rnd() * .5); let b = null, bt = 1e9; for (const q of m.balls) if (q.vz < 0) { const t = (q.z + 6.6) / -q.vz; if (t > 0 && t < bt) { bt = t; b = q; } }
      if (b) { const g = { x: b.x, vx: b.vx }; let t = bt; let x = b.x + b.vx * t; for (let i = 0; i < 8 && Math.abs(x) > W - R; i++) x = x > 0 ? 2 * (W - R) - x : -2 * (W - R) - x; x += b.spin * bt * bt * .6 * .5; const e = r.miss * (.35 + bt * .9 + Math.abs(b.spin) * .10 + b.v * b.v / 700); x += (m.rnd() + m.rnd() - 1) * e; k.x = clamp(x, -W, W); k.hot = true;
        if (b !== k.b || b.hits !== k.h) { k.b = b; k.h = b.hits; const you = m.pads[0].x, side = r.lean && m.rnd() < .6 ? r.lean : you > .3 ? -1 : you < -.3 ? 1 : m.rnd() < .5 ? -1 : 1; k.aim = m.rnd() < r.nerve ? side * (.45 + m.rnd() * .4) : (m.rnd() - .5) * .5; k.flick = m.rnd() < Math.abs(r.spin) ? (m.rnd() < .5 ? -1 : 1) : 0; }
        k.time = bt; } else { k.hot = false; k.x = 0; }
    }
    if (k.time != null) k.time -= dt; let busy = mine[0]; if (mine.length > 1 && k.hot) busy = Math.abs(mine[0].x - k.x) < Math.abs(mine[1].x - k.x) ? mine[0] : mine[1];
    for (const p of mine) { const go = p === busy && k.hot; let tx = go ? k.x - k.aim * p.w * .5 : (p.home || 0) * .9, tz = -6.9, pace = r.pace * (go ? 1 : .55); if (go && k.flick) tx += k.flick * (k.time < .16 ? .4 : -.4); if (go && k.time < .16 && r.push) tz = -6.9 + r.push * 1.1; const dx = tx - p.x, dz = tz - p.z; p.tx = p.x + clamp(dx, -pace * dt, pace * dt); p.tz = p.z + clamp(dz, -9 * dt, 9 * dt); }
  }

  function step(m) {
    const dt = DT; m.t += dt; if (m.over) return; think(m, dt);
    for (const p of m.pads) { // paddles follow their target; a flung thumb is fast but not infinite
      p.px = p.x; p.pz = p.z; const lim = W - p.w / 2 + .15, mx = 42 * dt; const tx = clamp(p.tx, -lim, lim), tz = p.side === 0 ? clamp(p.tz, 4.0, 7.35) : clamp(p.tz, -7.35, -4.0); p.x += clamp(tx - p.x, -mx, mx); p.z += clamp(tz - p.z, -mx * .7, mx * .7); const a = .10; p.vx += ((p.x - p.px) / dt - p.vx) * a; p.vz += ((p.z - p.pz) / dt - p.vz) * a;
    }
    const tws = m.pads.filter(p => p.side === 1); if (tws.length > 1 && tws[1].x - tws[0].x < (tws[0].w + tws[1].w) / 2) { const c = (tws[0].x + tws[1].x) / 2, h = (tws[0].w + tws[1].w) / 4; tws[0].x = c - h; tws[1].x = c + h; }
    if (m.disc) m.disc.a += dt * 3.5; for (const g of m.gates) { g.px = g.x; g.x = (g.a ? 1 : -1) * 2.35 + Math.sin(m.t * 1.35 + g.a * 1.1) * 1.75; }
    if (!m.balls.length) { m.wait -= dt; if (m.wait <= 0) launch(m); return; }
    for (const b of m.balls) {
      b.vx += b.spin * dt * 1.0; b.spin *= 1 - .55 * dt; if (m.disc && hyp(b.x - m.disc.x, b.z - m.disc.z) < m.disc.r) { const s = 1.9 * dt, c = Math.cos(s), n = Math.sin(s), x = b.vx * c - b.vz * n; b.vz = b.vx * n + b.vz * c; b.vx = x; }
      for (const q of m.belts) if (Math.abs(b.z - q.z) < q.h) b.vx += q.v * dt * 3.2;
      { const s = hyp(b.vx, b.vz), f = b.v / s; b.vx *= f; b.vz *= f; const flat = b.v * .30; if (Math.abs(b.vz) < flat) { b.vz = (b.vz < 0 ? -1 : 1) * flat; b.vx = Math.sign(b.vx) * Math.sqrt(b.v * b.v - b.vz * b.vz); } }
      b.x += b.vx * dt; b.z += b.vz * dt;
      if (Math.abs(b.x) > W - R) { b.x = Math.sign(b.x) * (W - R); b.vx = -Math.sign(b.x) * Math.abs(b.vx); b.spin *= -.45; m.ev.push({ t: 'rail', x: b.x, z: b.z, v: b.v }); }
      for (const p of m.posts) { const dx = b.x - p.x, dz = b.z - p.z, d = hyp(dx, dz), r = p.r + R; if (d < r) { const nx = dx / d, nz = dz / d, k = b.vx * nx + b.vz * nz; if (k < 0) { b.vx -= 2 * k * nx; b.vz -= 2 * k * nz; b.v = Math.min(m.top, b.v * 1.05); m.ev.push({ t: 'post', x: b.x, z: b.z, p }); } b.x = p.x + nx * r; b.z = p.z + nz * r; } }
      for (const g of m.gates) box(m, b, g.x, g.z, g.w / 2, g.h / 2, 'gate');
      for (const p of m.pads) { const hw = p.w / 2 + R, hd = .21 + R, dir = p.side === 0 ? -1 : 1; if (Math.abs(b.x - p.x) < hw && Math.abs(b.z - p.z) < hd && (b.vz * dir < 0 || (p.vz * dir > 0 && b.last !== p.side))) {
        const off = clamp((b.x - p.x) / (p.w / 2), -1, 1), drive = clamp(p.vz * dir, -9, 14); b.hits++; m.hits++; m.rally++; m.best = Math.max(m.best, m.rally); const base = Math.min(m.top, m.start * (1 + .075 * b.hits)); b.v = clamp(base * (1 + (drive > 0 ? drive * .032 : drive * .042)), 6.2, m.top * 1.12); const a = off * 1.0; b.vx = Math.sin(a) * b.v; b.vz = dir * Math.cos(a) * b.v; b.spin = clamp(p.vx * .62, -13, 13); b.z = p.z + dir * (hd + .002); b.last = p.side; m.ev.push({ t: 'hit', side: p.side, x: b.x, z: b.z, v: b.v, spin: b.spin, off, smash: drive > 5 });
        if (m.table === 'double' && m.balls.length < 2 && m.rally === 8) m.more = true; } }
      if (m.wall && b.z < -L + R) { b.z = -L + R; b.vz = Math.abs(b.vz); b.vx += (m.rnd() - .5) * 5; m.ev.push({ t: 'rail', x: b.x, z: b.z, v: b.v }); }
      if (Math.abs(b.z) > L - R && Math.abs(b.x) > m.goal && !b.out) { b.z = Math.sign(b.z) * (L - R); b.vz = -Math.sign(b.z) * Math.abs(b.vz); m.ev.push({ t: 'rail', x: b.x, z: b.z, v: b.v }); } else if (Math.abs(b.z) > L - R) b.out = true;
      if (Math.abs(b.z) > L + 1.1) b.dead = true;
    }
    if (m.more) { m.more = false; launch(m, true); }
    for (const b of m.balls) if (b.dead) { const won = b.z > 0 ? 1 : 0; m.score[won]++; m.ev.push({ t: 'point', won, x: b.x, z: b.z, rally: m.rally, left: m.balls.length - 1 }); m.serve = won; if (m.score[won] >= m.to || (m.wall && won === 1)) { m.over = true; m.winner = won; m.balls = []; m.ev.push({ t: 'over', won }); return; } }
    m.balls = m.balls.filter(b => !b.dead); if (!m.balls.length) { m.wait = 1.0; m.rally = 0; }
  }
  function box(m, b, x, z, hw, hd, t) { const dx = b.x - x, dz = b.z - z, ox = hw + R - Math.abs(dx), oz = hd + R - Math.abs(dz); if (ox > 0 && oz > 0) { if (ox < oz) { b.x += Math.sign(dx) * ox; b.vx = Math.sign(dx) * Math.abs(b.vx); } else { b.z += Math.sign(dz) * oz; b.vz = Math.sign(dz) * Math.abs(b.vz); } m.ev.push({ t: 'gate', x: b.x, z: b.z }); } }
  root.Sq = { W, L, R, DT, RIVALS, TABLES, match, step, clamp };
})(typeof window !== 'undefined' ? window : globalThis);
