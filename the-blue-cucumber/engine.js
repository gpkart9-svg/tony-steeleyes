/* The Blue Cucumber: rules. No drawing here. The whole state is plain JSON, so it can be saved, copied and simulated.
   Board: 36 cells, row 0 at the top. 0 cherry, 1 lime, 2 orange, 3 ice, 4 violet, 5 shaker (wild), 6 champagne (pops a 3 by 3). */
(function (root) {
  'use strict';
  const N = 6, KINDS = ['cherry', 'lime', 'orange', 'ice', 'violet'], WILD = 5, FIZZ = 6;
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const RENT = [35, 60, 85, 110, 135, 160, 190];
  const TIERS = [{ name: 'House pour', k: .85, note: 'A gentle week' }, { name: 'Top shelf', k: 1, note: 'Rent goes up' }, { name: 'Last call', k: 1.15, note: 'Rent goes up again. Bring a plan' }];

  const REGULARS = {
    dot: { name: 'Dot', bio: 'Retired trapeze artist', trait: 'Pays $6 more if a pour of 6 or more finishes her drink' },
    walt: { name: 'Walt', bio: 'Does the crossword in pen', trait: 'In no hurry. Waits 3 extra pours' },
    birdie: { name: 'Birdie', bio: 'Sings here on Fridays', trait: 'Buys you a moment: 1 extra pour when served' },
    gus: { name: 'Captain Gus', bio: 'Tugboat, forty years', trait: 'Big thirst, big tip' },
    inez: { name: 'Inez', bio: 'Banned from three casinos', trait: 'Pays double if served on her very last pour' },
    prof: { name: 'Professor Okafor', bio: 'Marine biology, tenured', trait: 'Leaves a shaker on the bar when served' },
    ray: { name: 'Ray', bio: 'Loan officer', trait: 'Pre-approved. Pays $6 even if he walks out' },
    fontaine: { name: 'Madame Fontaine', bio: 'Will not say how old', trait: 'Pays $8 more if the last pour spills nothing' },
    kiko: { name: 'Kiko', bio: 'Surfs before breakfast', trait: 'Only ever wants one ingredient' },
    thurian: { name: 'Hollis Thurian', bio: 'Trench coat. Damp', trait: 'Pays in pearls, worth $25. Asks no questions' },
    critic: { name: 'The Critic', bio: 'From the Sunday paper', trait: 'Pays $30 more. Hard to please' }
  };
  // price, short name, what it does
  const SPECIALS = {
    cherry: [25, 'Cherry cordial', 'Every cherry pour pays $4', 0], lime: [25, 'Lime cordial', 'Every lime pour pays $4', 1], orange: [25, 'Orange bitters', 'Every orange pour pays $4', 2], ice: [25, 'Crystal ice', 'Every ice pour pays $4', 3], violet: [25, 'Violet liqueur', 'Every violet pour pays $4', 4],
    jigger: [25, 'Brass jigger', 'A pour that spills nothing pays $4'], spoon: [30, 'Long spoon', 'Pours of 5 leave a shaker, not just 6'], bigice: [25, 'Heavy shaker', 'Shakers count as 4, not 2'],
    stools: [30, 'Velvet stools', 'Guests wait 2 more pours'], shift: [35, 'Second shift', '2 more pours every night'], tray: [25, 'Drip tray', 'Each spilled ingredient pays $1'],
    quick: [25, 'Quick hands', 'Serve a guest within 3 pours for $6 more'], short: [35, 'Short pour', 'You may pour just 2'], tab: [15, 'Open tab', 'Guests who walk out still leave $5'],
    cat: [25, 'House cat', 'Every night starts with 2 shakers'], jar: [25, 'Savings jar', 'At closing, $1 for every $8 you hold, up to $12'], neon: [30, 'New neon', 'Tips are doubled for the first 3 pours'],
    piano: [30, 'Upright piano', 'Pour a different ingredient each time: $1 more per step, up to $5'], record: [25, 'Broken record', 'Pour the same ingredient twice running for $6'], bell: [30, 'Last call bell', 'Tips are doubled for the last 3 pours'],
    round: [35, 'Round of applause', 'Finish 2 guests with one pour and tips triple, not double'], pearl: [0, 'A damp pearl', 'One extra stir every night. It hums a little']
  };
  const TWISTS = {
    none: ['', ''], marshal: ['Fire marshal', 'Two stools tonight. Rent is a fifth lower'], convention: ['Convention in town', 'Bigger orders, tips half again as big'], heat: ['Heat wave', 'Ice counts double. Guests wait 1 pour less'],
    jazz: ['Jazz night', 'Pours of 5 or more pay $3'], inspector: ['Health inspector', 'Each spilled ingredient costs $1. Tips are up $4'], blackout: ['Power cut', 'You can’t see what falls next. 1 extra pour'], critic: ['The critic is in', 'Serve the critic for $30 more']
  };

  function rnd(S) { S.rng = (S.rng + 0x6D2B79F5) | 0; let t = Math.imul(S.rng ^ S.rng >>> 15, 1 | S.rng); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
  const ri = (S, n) => rnd(S) * n | 0, has = (S, r) => S.specials.includes(r), clone = S => JSON.parse(JSON.stringify(S));
  const near = (a, b) => a !== b && Math.abs(a % N - b % N) < 2 && Math.abs((a / N | 0) - (b / N | 0)) < 2;
  const rentOf = (night, tier, twist) => Math.round(RENT[night] * TIERS[tier].k * (twist === 'marshal' ? .8 : 1));

  function newWeek(seed, tier) { const S = { v: 1, mode: 'week', tier: tier || 0, seed, rng: seed | 0, night: 0, cash: 0, specials: [], favor: 1, owed: 0, stats: { served: 0, walked: 0, best: 0, pours: 0 }, odd: 0 }; openNight(S); return S; }
  function newNightly(seed) { const S = { v: 1, mode: 'nightly', tier: 0, seed, rng: seed | 0, night: 3, cash: 0, specials: [], stats: { served: 0, walked: 0, best: 0, pours: 0 }, odd: 0 }; const pool = Object.keys(SPECIALS).filter(k => k !== 'pearl' && k !== 'jar'); while (S.specials.length < 2) { const k = pool[ri(S, pool.length)]; if (!has(S, k)) S.specials.push(k); } openNight(S); return S; }

  function openNight(S) {
    const week = S.mode === 'week'; S.twist = 'none';
    if (week && S.night === 6) S.twist = 'critic'; else if (week && S.night >= 2) { const t = ['marshal', 'convention', 'heat', 'jazz', 'inspector', 'blackout'].filter(x => !(S.seen || []).includes(x)); S.twist = t[ri(S, t.length)]; S.seen = (S.seen || []).concat(S.twist); }
    S.rent = week ? rentOf(S.night, S.tier, S.twist) + (S.owed || 0) : 0; S.owed = 0; S.pours = (week ? 14 : 20) + (has(S, 'shift') ? 2 : 0) + (S.twist === 'blackout' ? 1 : 0); S.poured = 0; S.start = S.cash; S.stirs = 1 + (has(S, 'pearl') ? 1 : 0); S.last = -1; S.run = 0; S.first = -1; S.over = false; S.lately = [];
    S.board = []; for (let i = 0; i < 36; i++) S.board.push(ri(S, 5)); S.next = []; for (let i = 0; i < N; i++) S.next.push(ri(S, 5));
    if (has(S, 'cat')) for (let i = 0; i < 2; i++) S.board[6 + ri(S, 24)] = WILD;
    S.guests = [null, null, null]; seat(S, null); settle(S);
  }
  function guest(S, slot) {
    const T = S.twist, n = S.night; let id;
    if (T === 'critic' && !S.critic) { id = 'critic'; S.critic = 1; }
    else if (S.odd === 0 && S.stats.served >= 7 && rnd(S) < .16) { id = 'thurian'; S.odd = 1; }
    else { const pool = Object.keys(REGULARS).slice(0, 9).filter(k => !S.lately.includes(k)); id = pool[ri(S, pool.length)]; }
    S.lately = S.lately.concat(id).slice(-5);
    let size = 5.5 + n * .55 + rnd(S) * 3.5; if (id === 'gus') size += 4; if (id === 'critic') size += 5; if (T === 'convention') size += 3; size = Math.round(size);
    const parts = id === 'kiko' ? 1 : id === 'critic' ? 3 : id === 'thurian' ? 2 : size < 8 ? 1 + ri(S, 2) : size > 11 ? 3 : 2; if (id === 'kiko') size = Math.min(9, Math.max(5, size - 2));
    const kinds = [0, 1, 2, 3, 4]; if (id === 'thurian') { kinds.splice(3, 1); } const need = []; let left = size;
    for (let i = 0; i < parts; i++) { let k = kinds[ri(S, kinds.length)]; const wanted = S.guests.flatMap(g => g ? g.need.filter(d => d[1] > 0).map(d => d[0]) : []).filter(q => kinds.includes(q)); if (wanted.length && rnd(S) < .2) k = wanted[ri(S, wanted.length)]; kinds.splice(kinds.indexOf(k), 1); const c = i === parts - 1 ? left : Math.max(2, Math.round(left / (parts - i) + (rnd(S) - .5) * 2)); need.push([k, c, c]); left -= c; }
    if (id === 'thurian') need.push([3, 2, 2]);
    let wait = 4 + Math.ceil(size / 3) + (n < 2 ? 1 : 0) + ri(S, 2); if (id === 'walt') wait += 3; if (id === 'critic') wait += 3; if (has(S, 'stools')) wait += 2; if (T === 'heat') wait -= 1;
    return { id, need, wait, total: size, sat: 0, slot };
  }
  function seat(S, ev) { const m = S.twist === 'marshal' ? 2 : 3; for (let i = 0; i < m; i++) if (!S.guests[i]) { S.guests[i] = guest(S, i); if (ev) ev.sit.push(i); } }

  const minLen = S => has(S, 'short') ? 2 : 3;
  function check(S, path) { // the ingredient being poured, or -1 when this is not a pour
    if (!path.length) return -1; if (S.board[path[0]] === FIZZ) return path.length === 1 ? FIZZ : -1; let k = -1;
    for (let i = 0; i < path.length; i++) { const c = S.board[path[i]]; if (c === FIZZ || path.indexOf(path[i]) !== i || (i && !near(path[i], path[i - 1]))) return -1; if (c !== WILD) { if (k < 0) k = c; else if (k !== c) return -1; } }
    return k < 0 || path.length < minLen(S) ? -1 : k;
  }
  /* Pour along a path. Changes S and returns everything that happened, in order, for the screen to act out. */
  function pour(S, path) {
    const k = check(S, path); if (k < 0 || S.over) return null;
    const ev = { kind: k, path: path.slice(), fills: [], served: [], extra: [], left: [], sit: [], spill: 0, units: 0, made: null, drops: [], cash: 0, stir: false }, B = S.board;
    const units = [0, 0, 0, 0, 0], from = [[], [], [], [], []]; let cells = path; const add = (c, u) => { units[B[c]] += u; from[B[c]].push(c); };
    if (k === FIZZ) { const x = path[0] % N, y = path[0] / N | 0; cells = []; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) if (x + i >= 0 && x + i < N && y + j >= 0 && y + j < N) { const c = (y + j) * N + x + i; cells.push(c); if (B[c] < 5) add(c, S.twist === 'heat' && B[c] === 3 ? 2 : 1); } }
    else for (const c of path) { const u = B[c] === WILD ? (has(S, 'bigice') ? 4 : 2) : S.twist === 'heat' && k === 3 ? 2 : 1; units[k] += u; from[k].push(c); }
    ev.cells = cells; ev.units = units.reduce((a, b) => a + b, 0);
    const order = [0, 1, 2].filter(i => S.guests[i]); if (S.first >= 0 && S.guests[S.first]) { order.splice(order.indexOf(S.first), 1); order.unshift(S.first); }
    for (let q = 0; q < 5; q++) { let u = units[q]; for (const g of order) for (const nd of S.guests[g].need) if (nd[0] === q && nd[1] > 0 && u > 0) { const t = Math.min(u, nd[1]); nd[1] -= t; u -= t; ev.fills.push([g, q, t]); } ev.spill += u; }
    const done = order.filter(i => S.guests[i].need.every(n => n[1] === 0)), pay = (why, n) => { if (n) { ev.extra.push([why, n]); ev.cash += n; } };
    const times = done.length < 2 ? 1 : has(S, 'round') ? 3 : done.length, bright = (has(S, 'neon') && S.poured < 3) || (has(S, 'bell') && S.pours <= 3) ? 2 : 1, len = path.length;
    for (const i of done) {
      const g = S.guests[i]; let t = 3 + g.total + Math.min(4, g.wait); if (g.id === 'gus') t += 4; if (S.twist === 'convention') t = Math.round(t * 1.5); if (S.twist === 'inspector') t += 4; if (g.id === 'dot' && len >= 6) t += 6; if (g.id === 'fontaine' && !ev.spill) t += 8; if (g.id === 'critic') t += 30; if (g.id === 'thurian') t += 25; if (has(S, 'quick') && g.sat < 3) t += 6; if (g.id === 'inez' && g.wait === 1) t *= 2;
      t *= times * bright; ev.served.push([i, g.id, t]); ev.cash += t; S.stats.served++; if (g.id === 'birdie') { S.pours++; ev.bonus = true; }
    }
    ev.times = times; if (k < 5 && has(S, KINDS[k])) pay(KINDS[k], 4); if (!ev.spill && has(S, 'jigger')) pay('jigger', 4); if (has(S, 'tray')) pay('tray', ev.spill); if (S.twist === 'inspector') pay('inspector', -ev.spill); if (S.twist === 'jazz' && len >= 5) pay('jazz', 3);
    if (k < 5) { if (S.last === k) { S.run = 0; if (has(S, 'record')) pay('record', 6); } else S.run++; if (has(S, 'piano') && S.run > 1) pay('piano', Math.min(5, S.run - 1)); S.last = k; }
    S.cash = Math.max(0, S.cash + ev.cash); S.stats.best = Math.max(S.stats.best, len); S.stats.pours++; S.poured++; S.pours--;
    // clear, leave a prize, let things fall
    for (const c of cells) B[c] = -1; const end = path[path.length - 1];
    if (k < 5) { const mk = len >= 8 ? FIZZ : len >= (has(S, 'spoon') ? 5 : 6) ? WILD : -1; if (mk > 0) { B[end] = mk; ev.made = [end, mk]; } }
    if (ev.served.some(s => s[1] === 'prof')) ev.prof = true;
    fall(S, ev); if (ev.prof) { const o = []; B.forEach((c, i) => c < 5 && o.push(i)); const c = o[ri(S, o.length)]; B[c] = WILD; ev.prof = c; }
    // the room
    for (let i = 0; i < 3; i++) { const g = S.guests[i]; if (!g) continue; if (done.includes(i)) { S.guests[i] = null; continue; } g.wait--; g.sat++; if (g.wait <= 0) { const n = (g.id === 'ray' ? 6 : 0) + (has(S, 'tab') ? 5 : 0); S.cash += n; ev.left.push([i, g.id, n]); S.guests[i] = null; S.stats.walked++; } }
    if (S.first >= 0 && !S.guests[S.first]) S.first = -1;
    if (S.pours > 0) { seat(S, ev); settle(S, ev); } else { S.over = true; }
    return ev;
  }
  function fall(S, ev) { const B = S.board; for (let x = 0; x < N; x++) { let w = N - 1; for (let y = N - 1; y >= 0; y--) { const c = B[y * N + x]; if (c >= 0) { if (w !== y) { B[w * N + x] = c; B[y * N + x] = -1; ev && ev.drops.push([y * N + x, w * N + x, c]); } w--; } } let k = 0; for (; w >= 0; w--) { const c = S.next[x]; S.next[x] = ri(S, 5); B[w * N + x] = c; k++; ev && ev.drops.push([-k * N + x, w * N + x, c]); } } }
  function anyMove(S) { const B = S.board, m = minLen(S); if (B.includes(FIZZ)) return true; for (let k = 0; k < 5; k++) for (let c = 0; c < 36; c++) if (B[c] === k || B[c] === WILD) { let d = 0, real = B[c] === k; for (let e = 0; e < 36; e++) if (near(c, e) && (B[e] === k || B[e] === WILD)) { d++; if (B[e] === k) real = true; } if (d >= m - 1 && real) return true; } return false; }
  function mixUp(S) { const B = S.board; for (let i = 35; i > 0; i--) { const j = ri(S, i + 1), t = B[i]; B[i] = B[j]; B[j] = t; } }
  function settle(S, ev) { let g = 0; while (!anyMove(S) && g++ < 60) { mixUp(S); if (ev) ev.stir = true; } }
  function stir(S) { if (S.over || S.stirs < 1) return false; S.stirs--; mixUp(S); settle(S); return true; }

  // closing time: pay the rent out of the till
  function close(S) { const o = { made: S.cash - S.start, rent: S.rent, jar: 0 }; if (has(S, 'jar') && S.mode === 'week') { o.jar = Math.min(12, S.cash / 8 | 0); S.cash += o.jar; } o.ok = S.cash >= S.rent; if (o.ok) S.cash -= S.rent; o.last = S.night === 6; o.short = o.ok ? 0 : S.rent - S.cash;
    if (!o.ok && S.favor && !o.last) { S.favor = 0; S.owed = o.short + 10; S.cash = 0; o.ok = o.favor = true; } // the landlord lets it slide once a week, for $10
    o.left = S.cash; return o; }
  function stock(S) { const p = Object.keys(SPECIALS).filter(k => k !== 'pearl' && !has(S, k)), o = []; while (o.length < 3 && p.length) o.push(p.splice(ri(S, p.length), 1)[0]); S.shop = o; S.fresh = 3; return o; }
  const sellFor = k => SPECIALS[k][0] >> 1;
  function nextNight(S) { S.night++; S.shop = null; openNight(S); }

  /* Longest-looking chains from every cell, for hints and for the robot bartender. */
  function chains(S, limit) {
    const B = S.board, out = []; const cap = limit || 220;
    for (let c = 0; c < 36; c++) { if (B[c] === FIZZ) { out.push([c]); continue; } if (B[c] === WILD) continue; const k = B[c]; let n = 0; const path = [c], used = new Set(path);
      const go = a => { if (n > cap) return; if (path.length >= minLen(S)) { out.push(path.slice()); n++; } if (path.length > 13) return; const o = []; for (let e = 0; e < 36; e++) if (near(a, e) && !used.has(e) && (B[e] === k || B[e] === WILD)) { let d = 0; for (let f = 0; f < 36; f++) if (near(e, f) && !used.has(f) && (B[f] === k || B[f] === WILD)) d++; o.push([d, e]); } o.sort((p, q) => p[0] - q[0]); for (const [, e] of o) { used.add(e); path.push(e); go(e); path.pop(); used.delete(e); } }; go(c); }
    return out;
  }
  function value(S, path) { // how good a pour looks right now
    const T = clone(S), e = pour(T, path); if (!e) return -1; let v = e.cash; for (const [g, , n] of e.fills) { const q = S.guests[g]; v += n * (3 + q.total + 4) / q.total * .85 * (q.wait <= 2 ? .75 : 1); } if (e.made) v += e.made[1] === FIZZ ? 7 : 4; v -= path.filter(c => S.board[c] === WILD).length * 2.5; for (const l of e.left) v -= 3; return v;
  }
  function best(S, limit) { const seen = new Map(); let b = null, bv = -1e9; for (const p of chains(S, limit || 60)) { const k = S.board[p[0]] + ':' + p.length + ':' + p.filter(c => S.board[c] === WILD).length + (S.board[p[0]] === FIZZ ? p[0] : ''); if (seen.has(k)) continue; seen.set(k, 1); const v = value(S, p); if (v > bv) { bv = v; b = p; } } return b; }

  root.Bar = { N, KINDS, WILD, FIZZ, DAYS, RENT, TIERS, REGULARS, SPECIALS, TWISTS, newWeek, newNightly, pour, check, stir, close, stock, nextNight, sellFor, has, clone, best, near, minLen, rentOf };
})(typeof window !== 'undefined' ? window : globalThis);
