/* Knitting with Sea Cucumbers 2: the rules. Levels, loops, fights and shows. No drawing in here, so node can test it. */
(function (root) {
  'use strict';
  function dice(a) { a = a >>> 0; const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; r.int = n => Math.floor(r() * n); r.pick = l => l[r.int(l.length)]; r.mix = l => { const o = l.slice(); for (let i = o.length - 1; i > 0; i--) { const j = r.int(i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; }; return r; }
  // what lies on the sea floor
  const KIND = ['shell', 'star', 'button', 'sprig', 'crystal'], PEARL = 5, COIN = 6;

  /* ---------- zones: each brings one new idea ---------- */
  const ZONES = [
    { name: 'Tide Pool', idea: '', boss: 'Baron Von Snag' }, { name: 'Urchin Alley', idea: 'urchin', boss: 'Prickles the Unpleasant' }, { name: 'Boulder Bay', idea: 'rock', boss: 'Sir Loin of Reef' }, { name: 'Pearl Lagoon', idea: 'pearl', boss: 'Madame Clamorous' },
    { name: 'Crab Court', idea: 'crab', boss: 'Judge Pinchy' }, { name: 'Bestie Reef', idea: 'pair', boss: 'The Two-Headed Tangle' }, { name: 'Kelp Heights', idea: 'picky', boss: 'Kelpzilla' }, { name: 'Midnight Mile', idea: 'dark', boss: 'Gloria Glare' },
    { name: 'Gift Wrap Gulch', idea: 'gift', boss: 'The Unwrapper' }, { name: 'Frosty Shelf', idea: 'ice', boss: 'Brrrnard' }, { name: 'Treasure Trench', idea: 'coin', boss: 'Captain Cashmere' }, { name: 'The Deep End', idea: 'all', boss: 'The Great Unraveler' }];
  const IDEAS = ['urchin', 'rock', 'pearl', 'crab', 'pair', 'picky', 'dark', 'gift', 'ice', 'coin'];
  const zoneOf = n => Math.floor((n - 1) / 10), isBoss = n => n % 10 === 0;

  /* ---------- geometry ---------- */
  const near = (w, h, c) => { const x = c % w, y = (c / w) | 0, o = []; if (x) o.push(c - 1); if (x < w - 1) o.push(c + 1); if (y) o.push(c - w); if (y < h - 1) o.push(c + w); return o; };
  const edge = (w, h, set) => { let p = 0; set.forEach(c => { p += 4 - near(w, h, c).filter(q => set.has(q)).length; }); return p; };
  function inside(poly, x, y) { let k = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) k = !k; } return k; }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function length(p, closed) { let s = 0; for (let i = 1; i < p.length; i++) s += dist(p[i - 1], p[i]); if (closed && p.length > 1) s += dist(p[p.length - 1], p[0]); return s; }
  const area = p => { let s = 0; for (let i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return s / 2; };
  function resample(p, n, closed) { const q = closed ? p.concat([p[0]]) : p, L = length(q), o = []; let i = 1, at = 0; for (let k = 0; k < n; k++) { const want = L * k / (closed ? n : n - 1); while (i < q.length - 1 && at + dist(q[i - 1], q[i]) < want) { at += dist(q[i - 1], q[i]); i++; } const d = dist(q[i - 1], q[i]) || 1, t = Math.min(1, (want - at) / d); o.push([q[i - 1][0] + (q[i][0] - q[i - 1][0]) * t, q[i - 1][1] + (q[i][1] - q[i - 1][1]) * t]); } return o; }
  const soften = (p, n) => { for (let k = 0; k < n; k++) p = p.map((a, i) => { const b = p[(i + p.length - 1) % p.length], c = p[(i + 1) % p.length]; return [(a[0] * 2 + b[0] + c[0]) / 4, (a[1] * 2 + b[1] + c[1]) / 4]; }); return p; };
  // a loop round a set of grid cells, pulled in a little from their edges
  function outline(w, h, set, pull) {
    const E = {}; set.forEach(c => { const x = c % w, y = (c / w) | 0, a = x - .5, b = y - .5; const go = (x0, y0, x1, y1, q) => { if (!set.has(q)) (E[x0 + ',' + y0] = E[x0 + ',' + y0] || []).push([x1, y1]); }; go(a, b, a + 1, b, y ? c - w : -1); go(a + 1, b, a + 1, b + 1, x < w - 1 ? c + 1 : -1); go(a + 1, b + 1, a, b + 1, y < h - 1 ? c + w : -1); go(a, b + 1, a, b, x ? c - 1 : -1); });
    let best = []; const keys = Object.keys(E); while (keys.some(k => E[k].length)) { const s = keys.find(k => E[k].length), l = []; let at = s; let dir = null; do { const [x, y] = at.split(',').map(Number), o = E[at]; let i = 0; if (o.length > 1 && dir) { // at a pinch, turn right so the loop stays one piece round its own cells
          i = o.findIndex(q => { const dx = q[0] - x, dy = q[1] - y; return dir[0] * dy - dir[1] * dx > 0; }); if (i < 0) i = 0; } const q = o.splice(i, 1)[0]; dir = [q[0] - x, q[1] - y]; l.push([x, y]); at = q[0] + ',' + q[1]; } while (at !== s); if (Math.abs(area(l)) > Math.abs(area(best))) best = l; }
    const n = best.length, d = pull == null ? .12 : pull; return best.map((p, i) => { const a = best[(i + n - 1) % n], b = best[(i + 1) % n], u = [p[0] - a[0], p[1] - a[1]], v = [b[0] - p[0], b[1] - p[1]]; const nx = -(u[1] + v[1]), ny = u[0] + v[0], k = (u[0] === v[0] && u[1] === v[1]) ? .5 : 1; return [p[0] + nx * d * k, p[1] + ny * d * k]; });
  }

  /* ---------- what an egg wants, and whether a loop is right ---------- */
  // want: {k:[count per kind]} | {any:n} | {any:n, not:kind} | {sum:n}
  const total = w => w.k ? w.k.reduce((a, b) => a + b, 0) : w.any || 0;
  const join = (a, b) => a.k && b.k ? { k: a.k.map((v, i) => v + b.k[i]) } : null;
  function wantOf(L, eggs) { let w = eggs[0].want; for (let i = 1; i < eggs.length; i++) w = join(w, eggs[i].want); return w; }
  function judge(L, S, ids) { // ids: things inside the loop. Answers {ok, why, eggs, items}
    const t = ids.map(i => L.things[i]), eggs = t.filter(q => q.t === 'egg'), items = t.filter(q => q.t === 'item'), r = { ok: false, eggs, items, why: '' }, lk = t.find(q => q.lock && !S.open[q.id]);
    if (t.some(q => q.t === 'urchin')) { r.why = 'urchin'; return r; } if (t.some(q => q.t === 'crab')) { r.why = 'crab'; return r; }
    if (lk) { r.why = lk.lock; return r; } if (!eggs.length) { r.why = items.length ? 'noegg' : 'empty'; return r; } if (eggs.some(e => S.ice[e.id])) { r.why = 'ice'; return r; }
    const mate = eggs[0].mate; if (eggs.length > 1 && !(eggs.length === 2 && mate === eggs[1].id)) { r.why = 'eggs'; return r; } if (mate != null && eggs.length === 1) { r.why = 'mate'; return r; }
    const w = wantOf(L, eggs), c = [0, 0, 0, 0, 0, 0]; let sum = 0, coins = 0; items.forEach(i => { if (i.k === COIN) { sum += i.v; coins++; } else c[i.k]++; });
    if (w.sum) { if (items.length > coins) r.why = 'extra'; else if (sum < w.sum) r.why = 'few'; else if (sum > w.sum) r.why = 'extra'; else r.ok = true; r.sum = sum; return r; }
    if (coins) { r.why = 'extra'; return r; } if (w.any) { if (w.not != null && c[w.not]) r.why = 'picky'; else if (items.length < w.any) r.why = 'few'; else if (items.length > w.any) r.why = 'extra'; else r.ok = true; return r; }
    let gap = 0, over = 0; w.k.forEach((v, i) => { gap += Math.max(0, v - c[i]); over += Math.max(0, c[i] - v); }); if (over || c[PEARL] > gap) r.why = 'extra'; else if (c[PEARL] < gap) r.why = 'few'; else r.ok = true; return r;
  }

  /* ---------- making a level ---------- */
  const SEED = 90210;
  function plan(n, r) { // how big and which ideas
    const z = zoneOf(n), i = (n - 1) % 10, deep = n > 120, wave = deep ? .55 + .45 * Math.abs(Math.sin(n * .7)) : 0, t = deep ? wave : Math.min(1, n / 110);
    if (n === 1) return { w: 3, h: 3, eggs: 1, lo: 2, hi: 2, kinds: 1, fill: 0, ideas: [] }; if (n === 2) return { w: 4, h: 4, eggs: 2, lo: 2, hi: 2, kinds: 2, fill: 0, ideas: [] }; if (n === 3) return { w: 4, h: 5, eggs: 2, lo: 2, hi: 3, kinds: 2, fill: 0, ideas: [] };
    const ideas = []; if (deep || z === 11) { const k = 2 + r.int(3); r.mix(IDEAS).slice(0, k).forEach(q => ideas.push(q)); } else if (z > 0) { ideas.push(ZONES[z].idea); if (i > 3 && z > 1) ideas.push(r.pick(IDEAS.slice(0, z - 1))); if (i > 6 && z > 3) ideas.push(r.pick(IDEAS.slice(0, z - 1))); }
    const w = t > .5 ? 6 : 5, h = Math.min(w === 6 ? 8 : 7, Math.round(5 + t * 2.6 + (i > 5 ? .6 : 0))), first = !deep && z > 0 && i === 0;
    return { w: first ? 5 : w, h: first ? 5 : h, eggs: first ? 3 : Math.max(2, Math.min(7, Math.round(2.3 + t * 3.4 + i * .12))), lo: 2, hi: Math.min(5, 3 + Math.round(t * 1.9 + (i > 5 ? .4 : 0))), kinds: Math.min(5, Math.round(2.4 + t * 2.4 + i * .08)), fill: .5, ideas: ideas.filter((q, j) => ideas.indexOf(q) === j) };
  }
  function planB(n, r) { // brainy: fewer kinds, more eggs, packed tight, so there are many tempting wrong grabs
    const z = zoneOf(n), i = (n - 1) % 10, deep = n > 120, t = deep ? .6 + .4 * Math.abs(Math.sin(n * .7)) : Math.min(1, n / 100);
    if (n === 1) return { w: 4, h: 4, eggs: 2, lo: 2, hi: 2, kinds: 2, ideas: [] };
    const ideas = []; if (deep || z === 11) r.mix(IDEAS).slice(0, 2 + r.int(3)).forEach(q => ideas.push(q)); else { if (z > 0) ideas.push(ZONES[z].idea); if (n > 4 && r() < .6) ideas.push('pearl'); if (n > 7 && r() < .35) ideas.push('picky'); if (z > 1 && r() < .5) ideas.push(r.pick(IDEAS.slice(0, z - 1))); }
    const eggs = n === 2 ? 3 : Math.min(7, Math.round(3.3 + t * 3 + i * .1)), hi = t > .45 ? 4 : 3, need = eggs * (2.9 + (hi - 2) * .5) + (ideas.includes('urchin') ? 2 : 0) + (ideas.includes('rock') ? 2 : 0) + (ideas.includes('crab') ? 4 : 0), w = need > 27 ? 6 : need < 15 ? 4 : 5;
    return { brain: 1, w, h: Math.max(4, Math.min(w === 6 ? 8 : 7, Math.ceil(need * 1.12 / w))), eggs, lo: 2, hi, kinds: Math.min(4, n < 9 ? 2 : 2 + Math.round(t * 1.3 + r() * .7)), ideas: ideas.filter((q, j) => ideas.indexOf(q) === j) };
  }
  const goal = n => n < 2 ? 1 : Math.max(.05, .42 * Math.pow(.955, n - 2)); // how many careless players should get through
  const BASE = 500, anyDive = s => { let m = 101 + dice(s).int(BASE - 101); if (isBoss(m)) m++; return m; };
  function level(n, seed, brain) { // past the rated dives, and for dailies: a rated dive, remixed
    const s = seed != null ? seed : n > BASE ? n * 977 + 13 : null; if (s != null) { const L = remix(level(anyDive(s), null, brain), s ^ 0x3c6e); L.n = n; return L; }
    const js = jobsAt(n, brain); if (js) { const k = PICKJ[brain ? 1 : 0][n], L = k >= 0 ? tryJ(n, k, brain, js) : null; if (L) { L.n = n; L.pick = k; return L; } }
    return plain(n, brain);
  }
  function plain(n, brain, seed) {
    if (brain) return levelB(n, seed);
    for (let t = 0; t < 400; t++) { const L = attempt(n, dice((seed == null ? SEED + n * 7919 : seed) + t * 104729)); if (L) { L.n = n; return L; } } throw new Error('no level ' + n);
  }
  function attempt(n, r, brain, js) {
    const Q = js && lay(n, r, brain, js); if (js && !Q) return null; const P = Q ? Q.P : brain ? planB(n, r) : plan(n, r), { w, h } = P, N = w * h, own = Q ? Q.own : new Array(N).fill(-1), has = q => P.ideas.includes(q), regs = Q ? Q.regs : [], locks = Q ? Q.locks : {};
    let count = Q ? 0 : P.eggs; const pairs = has('pair') ? Math.max(1, Math.round(count / 4)) : 0;
    for (let e = 0; e < count; e++) { // grow one patch of cells for each egg
      const free = own.map((v, i) => i).filter(i => own[i] < 0); if (!free.length) return null; let size = 1 + P.lo + r.int(P.hi - P.lo + 1); const two = e < pairs; if (two) size += 2; if (r() < .3 && n > 6) size++;
      let best = null; for (let k = 0; k < 14; k++) { const s = r.pick(free), set = new Set([s]), hop = new Set(); while (set.size < size) { const o = []; set.forEach(c => near(w, h, c).forEach(q => { if (own[q] < 0 && !set.has(q)) o.push(q); })); if (!o.length || P.brain && e && hop.size < 2 && r() < .16) { const b = []; set.forEach(c => near(w, h, c).forEach(q => { if (own[q] >= 0 && !hop.has(q)) b.push(q); })); if (b.length) { const q = r.pick(b); hop.add(q); near(w, h, q).forEach(x => { if (own[x] < 0 && !set.has(x)) o.push(x); }); } } if (!o.length) break; set.add(r.pick(o)); } if (set.size < size) continue; [...hop].forEach(q => { if (near(w, h, q).filter(x => set.has(x)).length < 2) hop.delete(q); }); { const all = new Set([...set, ...hop]), st = [[...set][0]], sn = new Set(st); while (st.length) near(w, h, st.pop()).forEach(x => { if (all.has(x) && !sn.has(x)) { sn.add(x); st.push(x); } }); if ([...set].some(c => !sn.has(c))) continue; } const wall = [...set].reduce((a, c) => a + 4 - near(w, h, c).filter(q => own[q] < 0 && !set.has(q)).length, 0); if (!best || wall > best.wall) best = { set, wall, hop }; }
      if (!best) { if (e < 2 && n > 1) return null; count = e; break; } best.set.forEach(c => { own[c] = e; }); regs.push({ set: best.set, two, hop: best.hop });
    }
    if (n > 3 && regs.length < 2) return null;
    const things = [], at = new Array(N).fill(null), J = n < 4 ? .04 : .11, put = (c, o) => { o.id = things.length; o.c = c; o.x = c % w + (r() - .5) * 2 * J; o.y = ((c / w) | 0) + (r() - .5) * 2 * J; things.push(o); at[c] = o; return o; };
    const kinds = r.mix([0, 1, 2, 3, 4]).slice(0, P.kinds), plan2 = [];
    regs.forEach((g, e) => {
      const cells = r.mix([...g.set]); if (Q) cells.sort((a, b) => (locks[b] ? 1 : 0) - (locks[a] ? 1 : 0)); g.eggs = []; const mode = g.two || Q && its0(g, locks) ? 'k' : has('coin') && r() < .5 ? 'sum' : has('picky') && r() < .5 ? 'not' : has('pearl') && r() < .28 ? 'any' : 'k';
      const eg = () => { const q = put(cells.pop(), { t: 'egg', want: null, mate: null, reg: e }); g.eggs.push(q); return q; }; const a = eg(), b = g.two ? eg() : null; if (b) { a.mate = b.id; b.mate = a.id; }
      const lim = g.two ? 6 : 5; let its = cells.slice(0, Math.min(cells.length, lim)); if (Q ? g.key && its.length > 1 && r() < (brain ? .42 : .12) && !locks[its[its.length - 1]] : its.length > 2 && r() < .3 && n > 6) its = its.slice(0, -1); g.items = [];
      if (mode === 'sum') { let s = 0; its = its.slice(0, 4); its.forEach(c => { const v = 1 + r.int(5); s += v; g.items.push(put(c, { t: 'item', k: COIN, v })); }); a.want = { sum: s }; }
      else {
        const pal = r.mix(kinds).slice(0, Math.min(kinds.length, mode === 'k' ? 1 + r.int(3) : 3)), no = mode === 'not' ? r.pick(kinds) : null, set = pal.filter(k => k !== no); if (!set.length) set.push(kinds.find(k => k !== no) || 0);
        const ks = its.map(() => r.pick(set)); if (mode === 'k') { const mk = q => { const k = [0, 0, 0, 0, 0]; q.forEach(v => k[v]++); return { k }; }; if (b) { const cut = Math.max(1, Math.ceil(ks.length / 2)); a.want = mk(ks.slice(0, cut)); b.want = mk(ks.slice(cut)); if (ks.length - cut < 1) return; } else a.want = mk(ks); } else { a.want = { any: ks.length }; if (no != null) a.want.not = no; }
        its.forEach((c, i) => { const pearl = locks[c] === 'clam' || mode === 'k' && has('pearl') && r() < .22; g.items.push(put(c, { t: 'item', k: pearl ? PEARL : ks[i] })); });
      } g.items.forEach(q => { if (locks[q.c]) q.lock = locks[q.c]; }); g.ids = g.eggs.concat(g.items).map(q => q.id); g.need = edge(w, h, new Set([...g.set, ...g.hop])) * .8; });
    if (regs.some(g => !g.ids || g.eggs.some(e => !e.want || (e.want.k && !total(e.want))))) return null;
    // leftovers: prickles, rocks and crabs only ever sit outside every egg's own patch
    let spare = r.mix(own.map((v, i) => i).filter(i => own[i] === -1)); const crabs = [];
    if (has('crab')) { for (let k = 0; k < 2; k++) { const s = spare.find(c => near(w, h, c).some(q => spare.includes(q))); if (s == null) break; const path = [s]; while (path.length < 4) { const q = near(w, h, path[path.length - 1]).filter(x => spare.includes(x) && !path.includes(x)); if (!q.length) break; path.push(r.pick(q)); } spare = spare.filter(c => !path.includes(c)); const c = put(s, { t: 'crab', path }); at[s] = null; crabs.push(c); } if (!crabs.length) return null; }
    const share = (q, f) => { if (!has(q)) return 0; const k = Math.min(spare.length, Math.max(1, Math.round(N * f))); for (let i = 0; i < k; i++) put(spare.pop(), { t: q }); return k; };
    if (has('rock') && !spare.length) return null; share('rock', .09); if (has('urchin') && !spare.length) return null; share('urchin', .10);
    const ice = {}; if (has('ice')) { const E = things.filter(q => q.t === 'egg' && q.mate == null), ok = r.mix(E).slice(0, Math.ceil(E.length / 2)); E.forEach(e => { if (!ok.includes(e) && ok.some(q => Math.hypot(q.x - e.x, q.y - e.y) <= 2.6)) ice[e.id] = 1; }); if (!Object.keys(ice).length) return null; }
    if (has('gift')) { let k = 0; things.forEach(q => { if (q.t === 'item' && !q.lock && r() < .4) { q.gift = 1; k++; } }); if (!k) return null; }
    if (has('coin') && !things.some(q => q.k === COIN) || has('picky') && !things.some(q => q.t === 'egg' && q.want.not != null) || has('pearl') && !things.some(q => q.k === PEARL || (q.want && q.want.any))) return null;
    const par = regs.reduce((a, g) => a + g.need, 0), sp = Q ? (brain ? 1.6 : 2) : P.brain ? (n < 4 ? 2 : 1.55) : n < 4 ? 4 : n < 30 ? 2.05 : 1.85;
    return { w, h, things, regs: regs.map(g => ({ ids: g.ids, set: [...g.set, ...g.hop] })), brain: P.brain ? 1 : 0, ice, dark: has('dark'), ideas: P.ideas, jobs: js || null, deep: Q && Q.deep.length ? Q.deep : null, par, yarn: Math.round(par * sp * 10) / 10 };
  }
  const start = L => ({ gone: {}, ice: Object.assign({}, L.ice), turn: 0, used: 0, seen: {}, hatched: [], open: {}, br: {} });
  function where(L, S, q) { if (q.t !== 'crab') return [q.x, q.y]; const p = q.path, m = p.length < 2 ? 0 : S.turn % (2 * p.length - 2), c = p[m < p.length ? m : 2 * p.length - 2 - m]; return [c % L.w, (c / L.w) | 0]; } // crabs walk up and down
  const caught = (L, S, poly) => L.things.filter(q => !S.gone[q.id] && q.t !== 'rock' && inside(poly, ...where(L, S, q))).map(q => q.id);
  function hatch(L, S, res, len, cells) { const jobs = L.jobs && cells ? work(L, S, cells) : []; res.eggs.concat(res.items).forEach(q => { S.gone[q.id] = 1; }); S.turn++; S.used += len; S.hatched.push(res.eggs.map(e => e.id)); const thaw = []; Object.keys(S.ice).forEach(i => { const e = L.things[i]; if (S.ice[i] && res.eggs.some(q => Math.hypot(q.x - e.x, q.y - e.y) <= 2.6)) { delete S.ice[i]; thaw.push(+i); } }); doJobs(S, jobs); thaw.jobs = jobs; return thaw; }
  const left = (L, S) => L.things.filter(q => q.t === 'egg' && !S.gone[q.id]).length;
  const MARK = L => L.brain ? [1.2, 1.38] : [1.2, 1.48];
  const stars = (L, S) => S.used <= L.par * MARK(L)[0] ? 3 : S.used <= L.par * MARK(L)[1] ? 2 : 1;
  // the next loop from the maker's own answer, if it is still there
  function hint(L, S) { const at = grid(L, S), g = L.regs.find(g => g.ids.every(i => !S.gone[i]) && !g.ids.some(i => S.ice[i]) && (!(L.brain || L.jobs) || g.set.every(c => !at[c] || at[c].t !== 'lock' && g.ids.includes(at[c].id)))); const broken = L.regs.some(g => { const k = g.ids.filter(i => S.gone[i]).length; return k && k < g.ids.length; }); return broken ? null : g || null; }

  /* ---------- jobs: a Knitwit fixes the trouble it is born beside, if it has the right shape ---------- */
  const JOB = { deep: 'noodle', whirl: 'chonk', guard: 'zigzag', clam: 'nugget' }, JOBS = ['deep', 'whirl', 'guard', 'clam'], FIRST = { deep: 5, whirl: 8, guard: 12, clam: 16 };
  function shape(w, set) { // the cells decide, never the wobble of the line
    const c = [...set], x = c.map(q => q % w), y = c.map(q => (q / w) | 0), n = c.length, a = Math.max(...x) - Math.min(...x) + 1, b = Math.max(...y) - Math.min(...y) + 1; if (n < 2) return 'lump'; if (n === 2) return 'nugget'; if (a === 1 || b === 1) return 'noodle'; if (n === a * b) return 'chonk'; const s = new Set(c); return c.some(q => q % w < w - 1 && s.has(q + 1) && s.has(q + w) && s.has(q + w + 1)) ? 'lump' : 'zigzag';
  }
  function work(L, S, cells) { // what a creature born on these cells would fix
    const k = shape(L.w, cells), o = [], s = new Set(cells); if (L.off === 'all') return o;
    L.things.forEach(q => { if (q.lock && !S.gone[q.id] && !S.open[q.id] && JOB[q.lock] === k && L.off !== q.lock && near(L.w, L.h, q.c).some(c => s.has(c))) o.push({ job: q.lock, id: q.id }); });
    if (L.deep && k === 'noodle' && L.off !== 'deep') { const l = [...s].sort((a, b) => a - b), d = l[1] - l[0], ok = c => d === 1 ? ((c / L.w) | 0) === ((l[0] / L.w) | 0) && c >= 0 : c >= 0 && c < L.w * L.h; [[l[0], -d], [l[l.length - 1], d]].forEach(([e, q]) => { const f = []; let c = e + q; while (ok(c) && L.deep.includes(c) && !S.br[c]) { f.push(c); c += q; } if (f.length && f.length <= l.length - 2 && ok(c)) o.push({ job: 'deep', cells: f, dir: q }); }); }
    return o;
  }
  const doJobs = (S, l) => l.forEach(j => { if (j.job === 'deep') j.cells.forEach(c => { S.br[c] = 1; }); else S.open[j.id] = 1; });
  const its0 = (g, locks) => [...g.set].some(c => locks[c] === 'clam');
  function jobsAt(n, brain) { // which jobs a dive has
    if (isBoss(n) || n < 5) return null; const hit = JOBS.find(j => FIRST[j] === n); if (hit) return [hit]; const r = dice(n * 733 + (brain ? 1 : 2)), a = JOBS.filter(j => FIRST[j] < n); if (r() > (brain ? .62 : .36)) return null; let k = 1; if (n > 20 && r() < .55) k++; if (n > 60 && r() < .5) k++; if (n > 130 && r() < .35) k++; if (!brain) k = Math.min(k, 2); return r.mix(a).slice(0, k);
  }
  function lay(n, r, brain, js) { // builds the answer first: helpers, what they free, and who uses it
    const t = Math.min(1, n / 150), deepJ = js.includes('deep'), E = brain ? Math.max(3, Math.min(6, Math.round(2.7 + t * 2 + js.length * .55 + (r() - .5)))) : Math.min(5, 2 + js.length + (n > 50 && r() < .5 ? 1 : 0)), w = E > 4 || E > 3 && r() < .4 ? 6 : 5, wide = deepJ && n > 45 && r() < .28 ? 2 : 1, h = Math.max(deepJ ? 6 : 5, Math.min(8, Math.ceil((E * 4 + (deepJ ? w * wide : 0) + 3) / w)));
    const z = zoneOf(n) % 12, can = ['urchin', 'rock', 'pearl', 'picky', 'dark', 'gift', 'ice', 'coin'], ideas = []; if (z > 0 && z < 11 && can.includes(ZONES[z].idea) && r() < .6) ideas.push(ZONES[z].idea); if (z === 11 || n > 120) r.mix(can).slice(0, 1 + r.int(2)).forEach(q => { if (!ideas.includes(q)) ideas.push(q); });
    const P = { w, h, brain: brain ? 1 : 0, kinds: Math.min(4, 2 + Math.round(t * 1.2 + r() * .8)), ideas }, N = w * h, own = new Array(N).fill(-1), deep = [], locks = {}, regs = [], must = Array.from({ length: E }, () => []), X = c => c % w, Y = c => (c / w) | 0;
    let flat = true; if (deepJ) { flat = w < 6 || r() < .6; const len = flat ? h : w, s = []; for (let i = 1; i + wide <= len - 1; i++) if (Math.max(i, len - i - wide) >= wide + 2) s.push(i); if (!s.length) return null; const i = r.pick(s); for (let c = 0; c < N; c++) { const v = flat ? Y(c) : X(c); if (v >= i && v < i + wide) { deep.push(c); own[c] = -2; } } }
    const keys = r.mix(Array.from({ length: E - 1 }, (_, i) => i)).slice(0, js.length), job = {}; if (keys.length < js.length) return null; js.forEach((j, i) => { job[keys[i]] = { j, to: keys[i] + 1 + r.int(E - 1 - keys[i]) }; });
    const bridged = new Set(), free = (c, e) => own[c] === -1 || own[c] === e;
    for (let e = 0; e < E; e++) {
      const M = must[e], k = job[e]; let got = null, hop = new Set();
      if (k) for (let q = 0; q < 90 && !got; q++) { // a helper: exactly the right shape in exactly the right place
        const pool = own.map((v, c) => c).filter(c => free(c, e)); if (!pool.length) return null; const s = M.length ? M[0] : r.pick(pool), cells = []; let ok = true, br = null;
        if (k.j === 'deep') { const d = flat ? w : 1, sg = r() < .5 ? 1 : -1, len = wide + 2 + (r() < .3 ? 1 : 0), D = r.pick(deep), a = []; let c = D; while (c >= 0 && c < N && deep.includes(c)) c -= sg * d; for (let i = 0; i < len; i++, c -= sg * d) { if (c < 0 || c >= N || !flat && Y(c) !== Y(D)) { ok = false; break; } cells.push(c); } if (!ok) continue; c = cells[0] + sg * d; while (deep.includes(c) && c >= 0 && c < N) { a.push(c); c += sg * d; } if (a.length !== wide || c < 0 || c >= N) continue; br = a; if (own[c] >= 0 && own[c] < e) { } }
        else if (k.j === 'whirl') { const a = r() < .75 ? [2, 2] : r() < .5 ? [2, 3] : [3, 2], x = X(s) - r.int(a[0]), y = Y(s) - r.int(a[1]); if (x < 0 || y < 0 || x + a[0] > w || y + a[1] > h) continue; for (let i = 0; i < a[0]; i++) for (let j = 0; j < a[1]; j++) cells.push((y + j) * w + x + i); }
        else { const n2 = k.j === 'clam' ? 2 : 3 + r.int(3); cells.push(s); while (cells.length < n2) { const o = []; cells.forEach(c => near(w, h, c).forEach(x => { if (free(x, e) && !cells.includes(x)) o.push(x); })); if (!o.length) break; cells.push(r.pick(o)); } if (cells.length < n2) continue; }
        if (cells.some(c => !free(c, e)) || M.some(c => !cells.includes(c)) || shape(w, cells) !== JOB[k.j] || M.length >= cells.length) continue; const set = new Set(cells);
        if (k.j === 'deep') { const sides = [cells[0], br[br.length - 1] + (cells[0] === br[0] - (flat ? w : 1) ? 1 : -1) * (flat ? w : 1)]; const spots = [[], []], a = flat ? Y : X, lo = a(deep[0]); own.forEach((v, c) => { if (v !== -1 || set.has(c)) return; const d = Math.abs(X(c) - X(br[0])) + Math.abs(Y(c) - Y(br[0])); if (d <= 3 + wide) spots[a(c) < lo ? 0 : 1].push(c); }); if (!spots[0].length || !spots[1].length) continue; const u = r.pick(spots[0]), v = r.pick(spots[1]); own[u] = own[v] = k.to; must[k.to].push(u, v); br.forEach(c => bridged.add(c)); }
        else { const o = []; set.forEach(c => near(w, h, c).forEach(x => { if (own[x] === -1 && !set.has(x)) o.push(x); })); if (!o.length) continue; const x = r.pick(o); own[x] = k.to; locks[x] = k.j; must[k.to].push(x); }
        got = set;
      } else for (let q = 0; q < 30 && !got; q++) { // everybody else: any joined patch that holds what it must
        const size = Math.max(M.length + 1, 3 + r.int(brain || n > 40 ? 3 : 2)); if (size > 6) return null; const pool = own.map((v, c) => c).filter(c => own[c] === -1); if (!pool.length && M.length < 2) return null; const set = new Set(M), go = c => own[c] === -1 || own[c] === e || own[c] >= 0 && own[c] < e || bridged.has(c), H = new Set(); if (!set.size) set.add(r.pick(pool)); const s = [...set][0]; let ok = true;
        for (const m of M.slice(1)) { const from = {}, st = [s]; from[s] = s; while (st.length && from[m] == null) { const c = st.shift(); r.mix(near(w, h, c)).forEach(x => { if (from[x] == null && go(x)) { from[x] = c; st.push(x); } }); } if (from[m] == null) { ok = false; break; } let c = from[m]; while (c !== s) { if (own[c] === -1 || own[c] === e) set.add(c); else H.add(c); c = from[c]; } }
        if (!ok || [...H].filter(c => !bridged.has(c)).length > 2 || set.size > 6) continue; let g = 0; while (set.size < size && g++ < 20) { const o = []; set.forEach(c => near(w, h, c).forEach(x => { if (own[x] === -1 && !set.has(x)) o.push(x); })); H.forEach(c => near(w, h, c).forEach(x => { if (own[x] === -1 && !set.has(x)) o.push(x); })); if (!o.length) break; set.add(r.pick(o)); } if (set.size < 2 || set.size <= M.length && M.every(c => locks[c]) || set.size > 6) continue; got = set; hop = H;
      }
      if (!got) return null; got.forEach(c => { own[c] = e; }); regs.push({ set: got, hop, two: false, key: !!k });
    }
    return { P, own, deep, locks, regs };
  }
  // the same dive seen in a mirror, with other things lying about. Just as hard, never the same twice
  function remix(L, seed) {
    const r = dice(seed), fx = r() < .5, fy = !L.deep && r() < .5 || L.deep && r() < .5, p = r.mix([0, 1, 2, 3, 4]), C = c => { const x = c % L.w, y = (c / L.w) | 0; return (fy ? L.h - 1 - y : y) * L.w + (fx ? L.w - 1 - x : x); }, K = k => k < 5 ? p[k] : k;
    const o = Object.assign({}, L); o.things = L.things.map(q => { const n = Object.assign({}, q, { c: C(q.c), x: fx ? L.w - 1 - q.x : q.x, y: fy ? L.h - 1 - q.y : q.y }); if (q.path) n.path = q.path.map(C); if (q.k != null) n.k = K(q.k); if (q.want) { n.want = Object.assign({}, q.want); if (q.want.k) { n.want.k = [0, 0, 0, 0, 0]; q.want.k.forEach((v, i) => { n.want.k[p[i]] = v; }); } if (q.want.not != null) n.want.not = p[q.want.not]; } return n; });
    o.regs = L.regs.map(g => ({ ids: g.ids, set: g.set.map(C) })); if (L.deep) o.deep = L.deep.map(C); return o;
  }

  /* ---------- training: one tiny board for each job ---------- */
  const TRAIN = { deep: [['. . . .', '. 1 1 .', '~ ~ ~ ~', '. 0 B .', '. 0 . .', '. A . .'], '00', '11'], whirl: [['. B 3 .', '1 1 W3 .', '1 A . .', '. . . .'], '111', '33'], guard: [['. . . .', 'A 2 . .', '. 2 G4 B', '. . 4 .'], '22', '44'], clam: [['. . . .', 'A 3 C .', '. . 0 .', '. . B .'], '3', '00'] };
  function lesson(job) {
    const [rows, wa, wb] = TRAIN[job], w = 4, h = rows.length, things = [], deep = [], id = {}, want = t => { const k = [0, 0, 0, 0, 0]; [...t].forEach(c => { k[+c]++; }); return { k }; }, put = (c, o) => { o.id = things.length; o.c = c; o.x = c % w; o.y = (c / w) | 0; things.push(o); return o.id; };
    rows.forEach((l, y) => l.split(' ').forEach((t, x) => { const c = y * w + x; if (t === '.') return; if (t === '~') return deep.push(c); if (t === 'A' || t === 'B') { id[t] = put(c, { t: 'egg', want: want(t === 'A' ? wa : wb), mate: null, reg: t === 'A' ? 0 : 5 }); return; } const q = { t: 'item', k: +t.slice(-1) }; if (t[0] === 'W') q.lock = 'whirl'; if (t[0] === 'G') q.lock = 'guard'; if (t === 'C') { q.lock = 'clam'; q.k = PEARL; } put(c, q); }));
    const L = { w, h, things, regs: [], brain: 0, ice: {}, dark: false, ideas: [], jobs: [job], deep: deep.length ? deep : null, par: 16, yarn: 70, n: 0 }; const S = start(L), way = solve(L, S, 900); L.regs = way.map(q => ({ ids: q.ids, set: q.cells })); L.par = way.reduce((a, q) => a + edge(w, h, new Set(q.cells)) * .8, 0); L.yarn = L.par * 2.4; return L;
  }

  /* ---------- how much of a puzzle is it? ---------- */
  function grid(L, S) { const g = new Array(L.w * L.h).fill(null); L.things.forEach(q => { if (S.gone[q.id]) return; if (q.t === 'crab') { const [x, y] = where(L, S, q); g[y * L.w + x] = q; } else g[q.c] = q.lock && !S.open[q.id] ? { t: 'lock', id: q.id } : q; }); if (L.deep) L.deep.forEach(c => { if (!S.br[c]) g[c] = { t: 'deep', id: -1 }; }); return g; }
  // every sensible loop for one egg: joined-up cells holding exactly what it wants, crossing at most two empty ones
  function catches(L, S, egg, cap) {
    const g = grid(L, S), eggs = egg.mate != null ? [egg, L.things[egg.mate]] : [egg]; if (eggs.some(e => S.ice[e.id])) return []; const w = wantOf(L, eggs), out = [], seen = new Set(), n = w.sum ? 9 : total(w), key = s => s.slice().sort((a, b) => a - b).join();
    const go = (cells, c, items, sum, gaps, eg) => { // c: count per kind
      if (out.length >= (L.jobs ? 260 : cap || 160) || seen.size > (L.jobs ? 5200 : 2600)) return; const full = w.sum ? sum === w.sum : items.length === n; if (full && eg === eggs.length) { const fx = L.jobs ? work(L, S, cells).map(j => j.job + (j.id == null ? j.cells : j.id)).join() : '', k = key(items) + '/' + fx, old = out.find(o => o.k === k); if (!old) out.push({ k, fx, ids: eggs.map(e => e.id).concat(items), cells: cells.slice(), size: cells.length }); else if (cells.length < old.size) { old.cells = cells.slice(); old.size = cells.length; } if (!L.jobs) return; }
      const next = new Set(); cells.forEach(q => near(L.w, L.h, q).forEach(x => { if (!cells.includes(x)) next.add(x); }));
      next.forEach(x => { const q = g[x]; let c2 = c, it = items, s2 = sum, g2 = gaps, e2 = eg; if (!q) { if (!S.br[x]) { if (gaps >= 2) return; g2++; } } else if (q.t === 'egg') { if (!eggs.includes(q)) return; e2++; } else if (q.t !== 'item' || full) return; else if (w.sum) { if (q.k !== COIN || sum + q.v > w.sum) return; s2 += q.v; it = items.concat(q.id); } else { if (q.k === COIN) return; if (w.any) { if (w.not != null && q.k === w.not) return; } else { c2 = c.slice(); c2[q.k]++; let gap = 0; for (let i = 0; i < 5; i++) { if (c2[i] > w.k[i]) return; gap += w.k[i] - c2[i]; } if (c2[5] > gap) return; } it = items.concat(q.id); } const nc = cells.concat(x), k = key(nc); if (seen.has(k)) return; seen.add(k); go(nc, c2, it, s2, g2, e2); }); };
    go([egg.c], [0, 0, 0, 0, 0, 0], [], 0, 0, 1); return out;
  }
  const after = (L, S, o) => { const N = { gone: Object.assign({}, S.gone), ice: Object.assign({}, S.ice), turn: S.turn + 1, used: S.used, seen: S.seen, hatched: S.hatched, open: Object.assign({}, S.open), br: Object.assign({}, S.br) }; o.ids.forEach(i => { N.gone[i] = 1; }); const e = o.ids.map(i => L.things[i]).filter(q => q.t === 'egg'); Object.keys(N.ice).forEach(i => { const q = L.things[i]; if (e.some(a => Math.hypot(a.x - q.x, a.y - q.y) <= 2.6)) delete N.ice[i]; }); if (L.jobs && o.cells) doJobs(N, work(L, S, o.cells)); return N; };
  const waiting = (L, S) => L.things.filter(q => q.t === 'egg' && !S.gone[q.id] && !(q.mate != null && q.mate < q.id));
  // a careless player takes something nearby that works and never looks ahead
  function careless(L, r) { let S = start(L); for (let k = 0; k < 12; k++) { const E = waiting(L, S); if (!E.length) return true; const o = r.mix(E); let got = null; for (const e of o) { const c = catches(L, S, e, 60); if (!c.length) continue; const m = Math.min(...c.map(q => q.size)); const f = L.jobs && r() < .5 ? c.filter(q => q.fx) : []; got = r.pick(f.length ? f : c.filter(q => q.size <= m + (r() < .25 ? 1 : 0))); break; } if (!got) return false; S = after(L, S, got); } return false; }
  function rate(L, plays, seed) { const r = dice(seed || 5); let k = 0; for (let i = 0; i < plays; i++) if (careless(L, r)) k++; return k / plays; }
  // the way out from here, if there is one: the next loop to draw
  function solve(L, S, most) { const dead = new Set(); let n = 0; const go = S => { const E = waiting(L, S); if (!E.length) return []; const k = Object.keys(S.gone).join() + '/' + S.turn % 6 + '/' + Object.keys(S.open) + '/' + Object.keys(S.br); if (dead.has(k) || n++ > (most || 700)) return null; const o = E.map(e => catches(L, S, e, 60)).filter(c => c.length).sort((a, b) => a.length - b.length); for (const c of o) for (const q of c.sort((a, b) => (b.fx ? 1 : 0) - (a.fx ? 1 : 0) || a.size - b.size)) { const w = go(after(L, S, q)); if (w) return [q].concat(w); } dead.add(k); return null; }; const a = go(S); return a ? a : n > (most || 700) ? undefined : null; }
  // brainy loops must run side to side through what they catch and open floor, never squeeze past a corner
  function holds(L, S, ids, poly) { // the cells inside a loop, or null when it is not one piece
    const g = grid(L, S), mine = g.map(q => !!q && ids.includes(q.id)), at = []; mine.forEach((m, c) => { if (m) at.push(c); }); if (!at.length) return null;
    const flood = on => { const sn = new Set([at[0]]), st = [at[0]]; while (st.length) near(L.w, L.h, st.pop()).forEach(c => { if (on.has(c) && !sn.has(c)) { sn.add(c); st.push(c); } }); return at.every(c => sn.has(c)) ? sn : null; };
    const on = new Set(at); g.forEach((q, c) => { if (!q && inside(poly, c % L.w, (c / L.w) | 0)) on.add(c); }); let f = flood(on); if (f) return f;
    const extra = []; g.forEach((q, c) => { if (q || on.has(c)) return; const x = c % L.w, y = (c / L.w) | 0; for (let i = 0; i < poly.length; i++) { const a = poly[i], b = poly[(i + 1) % poly.length], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(a[0] + dx * t - x, a[1] + dy * t - y) < .4) { extra.push(c); on.add(c); return; } } });
    f = flood(on); if (!f) return null; extra.forEach(c => { if (!f.has(c)) return; const t = new Set(f); t.delete(c); const q = flood(t); if (q) f = q; }); return f;
  }
  const joined = (L, S, ids, poly) => !!holds(L, S, ids, poly), overDeep = (L, S, poly) => !!L.deep && L.deep.some(c => !S.br[c] && inside(poly, c % L.w, (c / L.w) | 0));
  // certain dead end: no waiting egg can reach enough of what it wants, however long the loop
  function sealed(L, S) { const g = grid(L, S), E = waiting(L, S); return E.length > 0 && E.every(e => { const eggs = e.mate != null ? [e, L.things[e.mate]] : [e]; if (eggs.some(q => S.ice[q.id])) return true; const w = wantOf(L, eggs), sn = new Set([e.c]), st = [e.c], k = [0, 0, 0, 0, 0, 0]; let n = 0, sum = 0, met = 1; while (st.length) near(L.w, L.h, st.pop()).forEach(c => { if (sn.has(c)) return; const q = g[c]; if (q && q.t !== 'crab') { if (q.t === 'egg') { if (!eggs.includes(q)) return; met++; } else if (q.t !== 'item') return; else if (w.sum ? q.k !== COIN : q.k === COIN || (w.any ? w.not != null && q.k === w.not : q.k < 5 && !w.k[q.k])) return; else { n++; if (q.k === COIN) sum += q.v; else k[q.k]++; } } sn.add(c); st.push(c); }); if (met < eggs.length) return true; if (w.sum) return sum < w.sum; if (w.any) return n < w.any; let gap = 0; for (let i = 0; i < 5; i++) gap += Math.max(0, w.k[i] - k[i]); return gap > k[5]; }); }
  // the next loop to draw: the maker's plan while it still holds, or another way out. null: none found, undefined: too deep to tell
  function way(L, S) { const g = hint(L, S); if (g) return new Set(g.set); const w = solve(L, S, 500); return w && w.length ? new Set(w[0].cells) : w === undefined ? w : null; }
  function playable(L) { let S = start(L); for (let k = 0; k < 14; k++) { if (!waiting(L, S).length) return true; const w = way(L, S); if (!w) return false; S = after(L, S, { cells: [...w], ids: L.things.filter(q => !S.gone[q.id] && q.t !== 'crab' && w.has(q.c)).map(q => q.id) }); } return false; }
  const stuck = (L, S) => { const E = waiting(L, S); return E.length > 0 && E.every(e => !catches(L, S, e, 1).length); };
  const PICKS = ',1,2e,1z,s,b,1i,x,7,16,,5,q,a,1d,y,13,4,6,1,,2f,1g,z,1h,p,1,7,1i,10,,h,c,1,d,a,a,c,g,m,,8,2,h,n,l,m,k,n,2,,0,d,7,9,3,f,7,0,5,,6,e,9,1,5,0,d,8,7,,b,2,1,9,0,0,1,7,a,,8,1,5,2,4,1,1,1,1,,f,5,1,g,3,4,1,0,1,,6,l,i,l,i,6,1,0,a,,e,l,2,4,3,1,4,0,o,,e,4,h,a,9,3,3,0,f,,g,4,h,6,a,b,1,5,a,,7,0,9,4,n,d,5,3,9,,0,9,1,4,a,g,0,0,b,,0,9,9,4,0,s,2,0,4,,m,l,7,6,4,7,3,6,3,,c,1,2,l,n,8,o,c,m,,3,l,b,4,g,i,8,c,0,,7,4,a,e,3,1,a,1,2,,o,3,d,c,9,n,0,4,1,,5,2,5,q,0,m,2,5,0,,3,1,0,5,3,3,3,3,2,,2,9,2,d,4,n,4,1,7,,h,k,4,2,c,k,c,5,b,,4,6,k,8,i,7,a,3,6,,1,7,6,8,0,m,8,f,1,,7,0,b,4,7,0,3,6,1,,o,n,7,6,3,d,9,d,4,,0,o,n,3,2,i,2,9,2,,6,4,h,1,c,8,4,0,5,,8,8,0,g,2,6,5,5,8,,7,4,c,1,0,0,n,9,1,,6,e,1,m,h,3,0,k,a,,m,h,c,j,7,4,a,3,g,,2,2,9,p,k,5,f,e,6,,7,h,5,i,8,g,0,4,0,,2,4,4,8,o,3,m,5,1,,2,7,m,h,7,0,9,0,l,,1,a,a,3,3,4,h,4,3,,4,3,g,p,4,0,h,d,0,,7,7,i,3,3,7,6,3,3,,f,f,i,0,k,2,0,6,0,,4,8,j,0,3,1,2,e,j,,0,8,3,h,2,4,0,d,1,,9,8,7,3,1,5,0,6,1,,9,0,8,2,1,p,4,4,9,,2,6,e,h,8,5,2,5,5,,c,3,e,3,4,6,0,k,a,'.split(',').map(q => parseInt(q, 36));
  const PICKJ = [',,,,,18,,4,i,1a,,m,v,,,,b,,q,,,18,,,c,,,,,,,,,,,,,,,,,3,h,3,,,,,,4,,,,,,,b,,,t,,29,,,,2f,,,,,,,,,14,s,,e,,i,,,,1j,,,,,b,h,,,,,,3,,,,,,,,,,p,,b,,,,h,,,14,,,,3,8,,1h,,23,,9,c,,8,,,,,,,,,,,,,,1m,,,,e,25,,7,,,1n,,y,0,i,,,,,,,,k,,1b,,1k,d,,,5,,9,14,,1s,c,,,,,,,,,p,z,,,g,,,,,1,,1w,,,,,,25,2,,,,,,5,j,,t,p,m,1p,m,,,1g,u,m,12,,,3,0,,,,5,,,,w,,,,,,1w,,,,,,,,,,i,34,,5,,15,,,,,,3,n,,23,8,,m,,,1z,,,,1k,,,,,e,,,1f,2,9,,9,,,,1f,,,,,,,2,,b,q,,o,,,,16,d,,,,,,,g,,h,,,,,,,,,,,,,g,4,27,1h,,,c,,,,1m,,,,,,c,19,,,9,9,4,,4,,a,,,,,,,,,,,,7,,,5,9,9,,,,,c,,,,3,g,,,8,2,,,,5,,1f,,,,,,,15,,k,,9,f,3,,,,1,,4,3,6,,e,,n,,,,,9,,,,g,,,,,,,,2,3,,,,,,,,,,1,1b,,,f,,o,,t,,e,,,,,q,,,,,,8,15,,,,,,,,7,,,,g,1s,,,,16,,1t,,,,,,r,4,,,,,', ',,,,,h,,1,2,1n,,7,3,,x,o,1j,h,18,8,,,13,,,8,m,n,7,,,h,,,1o,v,,1m,,7,,8,,o,,,9,2,n,f,,f,,,,1,,,0,i,,9,9,2,8,p,,,,e,,28,5,1g,22,g,1a,,,9,,3,i,7,,e,,p,1c,a,,,,1r,l,,9,3p,40,h,,1a,,,k,9,,5e,1a,4o,,,5,,5,,7r,4m,,4v,,8,j,d,n,i,s,g,,1p,,,0,,,1c,,n,5e,0,,v,,,,,6p,e,3,,,p,,3,,14,5,1,3g,,,,,q,,b,,1,,2g,,a,1c,2w,,2,7t,28,,,,8,4,,8,8l,cq,61,9,31,,,4e,0,3b,17,c,,4o,3a,,,0,8,7,j,,,,,,f,,7,f,2z,,,e,0,,3m,o,dt,1q,2k,,8,2p,,,z,l,,60,4,q,2v,,43,,3,5x,,0,1n,4f,,c,e,,,,,6,x,f,,1i,,,p,,,l,cs,,30,o,11,,36,,,,,b,1,p,,,,m,9,6,19,s,,v,1c,,,6,,,2,,,,6,,b,,42,,15,,,4o,,,0,x,2,1v,,j,3m,,7,,aa,x,g,,2,,5a,,g,,23,2h,1z,n,3m,,,e,,,,a,,p,,a,1y,d,,,3,,46,,,9,,,6,,5,a,,v,,58,1j,2e,,,,8,l,,,m,3k,18,8,,r,b,9,5,,,h,u,,,1,8,,d,3g,,,2,,,2,2,k,,4,1h,41,,8,,l,48,f,,,7,,,u,,2c,,,p,,y,1w,8,,,2v,e,6,21,u,,,,n,,3u,,1j,1o,,,p,,10,,f,,n,l,,g,e,5,1v,,n,q,f,,,3i,,,7,,,1q,g,,,7,8,,16,,a,7,,24,0,l,3,,,,,,1n,,1g,d,,,,'].map(q => q.split(',').map(q => parseInt(q, 36))), tryJ = (n, k, brain, js) => attempt(n, dice(SEED + n * 4409 + (brain ? 77 : 0) + k * 60493), brain, js || jobsAt(n, brain));
  const tryB = (n, k, seed) => attempt(n, dice((seed == null ? SEED + n * 6151 : seed) + k * 92821), 1);
  function levelB(n, seed) { const fin = (L, k) => { L.n = n; L.pick = k; return L; }; if (seed == null && PICKS[n] >= 0) { const L = tryB(n, PICKS[n]); if (L) return fin(L, PICKS[n]); } let best = null, got = 0; const want = goal(Math.min(n, 60)); for (let k = 0; k < 900 && got < 7; k++) { const L = tryB(n, k, seed); if (!L) continue; got++; const p = rate(L, 12); if ((!best || Math.abs(p - want) < Math.abs(best.p - want)) && playable(L)) best = { L, p, k }; if (best && best.k === k && p <= want && p > 0) break; } if (!best) return plain(n, 0, seed); return fin(best.L, best.k); }

  /* ---------- creatures ---------- */
  const CLASS = { noodle: { name: 'Noodle', skill: 'Extra yarn', say: 'Next loop gets 60% more yarn', cost: 7 }, chonk: { name: 'Chonk', skill: 'Belly flop', say: 'Flops on the Snag for a big hit', cost: 9 }, nugget: { name: 'Nugget', skill: 'Tidy up', say: 'Turns every urchin into something nice', cost: 6 }, zigzag: { name: 'Zigzag', skill: 'Static shock', say: 'Next loop hits twice as hard', cost: 8 }, lump: { name: 'Lump', skill: 'Snack break', say: 'Gives back one heart', cost: 10 } };
  function shapeOf(p) { const A = Math.abs(area(p)), L = length(p, true), circ = 4 * Math.PI * A / (L * L); let mx = 0, my = 0; p.forEach(q => { mx += q[0] / p.length; my += q[1] / p.length; }); let a = 0, b = 0, c = 0; p.forEach(q => { const x = q[0] - mx, y = q[1] - my; a += x * x; b += x * y; c += y * y; }); const t = Math.sqrt((a - c) * (a - c) + 4 * b * b), asp = Math.sqrt((a + c + t) / Math.max(1e-6, a + c - t)); return { A, L, circ, asp }; }
  function classOf(p) { const s = shapeOf(p); return s.asp > 2.0 && s.circ > .25 ? 'noodle' : s.circ < .58 ? 'zigzag' : s.A >= 4.2 ? 'chonk' : s.A < 3.02 ? 'nugget' : 'lump'; }
  const FORE = 'Bort Wobbles Crunch Lint Sprocket Biscuit Zorp Pickles Mango Turbo Noodle Gizmo Waffles Bubbles Tater Doodle Fizz Gravy Pudge Skipper Bonk Muffin Rocket Squeak Tofu Nacho Pebble Zigzag Goober Blorp Dumpling Widget Sprout Thud Chomp Fuzz Pixel Bean Momo Dizzy Clunk Peaches Snack Ziti Boop Smudge Ruffles Grumble Yodel Tank Glitter Jinx Marbles Spud Comet Twix-Not Hiccup Kazoo Bandit Wiggles'.split(' ').filter(s => !s.includes('-'));
  const TITLE = ['Sir', 'Lady', 'Captain', 'Princess', 'Big', 'Lil', 'DJ', 'Doctor', 'King', 'Queen', 'Agent', 'Coach', 'Baron', 'Major', 'Professor', 'Ninja'], TAIL = ['the Brave', 'the Fluffy', 'von Fuzz', 'Jr.', 'the Loud', 'the Third', 'of the Deep', 'the Unwashed', 'McSparkle', 'the Hungry', 'Thunderpants', 'the Mild', 'the Dramatic', 'of Accounting', 'the Snuggly', 'Destroyer of Snacks'];
  function nameOf(seed) { const r = dice(seed), k = r(); return (k < .42 ? r.pick(TITLE) + ' ' : '') + r.pick(FORE) + (k > .62 ? ' ' + r.pick(TAIL) : ''); }
  // one creature, small enough to keep hundreds: outline in 28 points, what is inside it, a seed
  function creature(poly, items, seed, hue) { const cx = poly.reduce((a, p) => a + p[0], 0) / poly.length, cy = poly.reduce((a, p) => a + p[1], 0) / poly.length, q = resample(poly, 28, true), k = [0, 0, 0, 0, 0, 0]; items.forEach(i => { k[i.k === COIN ? PEARL : i.k]++; }); const r = dice(seed ^ 0x5bd1e995), f = r(); return { p: q.map(a => [Math.round((a[0] - cx) * 20), Math.round((a[1] - cy) * 20)]), k, s: seed >>> 0, h: hue, r: f < .02 ? 2 : f < .10 ? 1 : 0, c: classOf(poly) }; }
  const polyOf = c => c.p.map(a => [a[0] / 20, a[1] / 20]);

  /* ---------- fights: loop as many of one thing as you can ---------- */
  const FW = 5, FH = 6;
  function fight(n, seed) { // n: how many Snags down
    const r = dice(seed == null ? 4242 + n * 31337 : seed), F = { n, r, hp: 0, max: 0, hearts: 4, turn: 0, yarn: 10.5, boost: 1, twice: 1, wind: 3, every: n < 3 ? 4 : n < 13 ? 3 : 2, grid: [], id: 1, kinds: Math.min(5, n < 3 ? 3 : n < 14 ? 4 : 5), charge: [0, 0, 0], moves: ['toss', 'bite', 'steal', 'shuffle', 'bite'].slice(0, Math.min(5, 2 + Math.floor(n / 2))) };
    F.wind = F.every; F.max = F.hp = Math.round((320 + 74 * Math.pow(n, .93)) / 10) * 10; for (let i = 0; i < FW * FH; i++) F.grid.push(piece(F)); return F;
  }
  const piece = F => ({ id: F.id++, k: F.r.int(F.kinds) });
  const URCHIN = 9;
  function strike(F, cells) { // cells: grid places inside the loop
    const c = [0, 0, 0, 0, 0], bad = cells.filter(i => F.grid[i].k === URCHIN).length; cells.forEach(i => { if (F.grid[i].k < 5) c[F.grid[i].k]++; }); const top = Math.max(...c), k = c.indexOf(top), mixed = cells.length - bad - top;
    if (bad) return { ok: false, why: 'urchin' }; if (top < 3) return { ok: false, why: 'three' }; if (mixed > 1) return { ok: false, why: 'mixed' };
    const pure = !mixed; return { ok: true, k, top, pure, dmg: Math.round((8 * Math.pow(top, 1.45) * (pure ? 1.35 : 1)) * F.twice) };
  }
  function land(F, cells, res, crew) { // take the pieces, drop new ones, then the Snag may move
    F.hp = Math.max(0, F.hp - res.dmg); F.twice = 1; F.boost = 1; crew.forEach((c, i) => { if (c) F.charge[i] = Math.min(CLASS[c].cost, F.charge[i] + res.top); });
    drop(F, cells); F.turn++; if (F.hp <= 0) return null; if (--F.wind > 0) return null; F.wind = F.every; return attack(F);
  }
  function drop(F, cells) { const out = new Set(cells); for (let x = 0; x < FW; x++) { const col = []; for (let y = FH - 1; y >= 0; y--) { const i = y * FW + x; if (!out.has(i)) col.push(F.grid[i]); } for (let y = FH - 1; y >= 0; y--) { const i = y * FW + x, q = col.shift(); F.grid[i] = q || Object.assign(piece(F), { fresh: 1 }); } } }
  function attack(F) { const m = F.r.pick(F.moves), a = { move: m, at: [] }; if (m === 'toss') { a.at = F.r.mix(F.grid.map((q, i) => i).filter(i => F.grid[i].k !== URCHIN)).slice(0, 2 + (F.n > 8 ? 1 : 0)); a.at.forEach(i => { F.grid[i].k = URCHIN; }); } if (m === 'bite') F.hearts--; else if (F.n > 24 && F.r() < .4) { F.hearts--; a.also = 1; } if (m === 'steal') F.boost = .72; if (m === 'shuffle') { const k = F.r.mix(F.grid.map(q => q.k)); F.grid.forEach((q, i) => { q.k = k[i]; }); } if (F.grid.filter(q => q.k === URCHIN).length > 8) F.grid.filter(q => q.k === URCHIN).slice(0, 4).forEach(q => { q.k = F.r.int(F.kinds); }); return a; }
  function skill(F, i, cls) { F.charge[i] = 0; if (cls === 'noodle') F.boost = 1.6; if (cls === 'zigzag') F.twice = 2; if (cls === 'lump') F.hearts = Math.min(4, F.hearts + 1); if (cls === 'chonk') { const d = Math.round(F.max * .14); F.hp = Math.max(0, F.hp - d); return d; } if (cls === 'nugget') F.grid.forEach(q => { if (q.k === URCHIN) q.k = F.r.int(F.kinds); }); return 0; }
  // is there any loop worth drawing? looks for joined patches of three
  function moves(F) { let best = 0; const seen = new Set(); F.grid.forEach((q, i) => { if (seen.has(i) || q.k > 4) return; const st = [i], g = []; seen.add(i); while (st.length) { const c = st.pop(); g.push(c); near(FW, FH, c).forEach(x => { if (!seen.has(x) && F.grid[x].k === q.k) { seen.add(x); st.push(x); } }); } best = Math.max(best, g.length); }); return best; }

  /* ---------- the Big Show ---------- */
  const TAGS = ['fancy', 'spooky', 'sporty', 'cozy', 'wild', 'shiny', 'goofy', 'heroic', 'brainy', 'loud'];
  const SHOW_A = { fancy: ['Royal', 'Red-Carpet', 'Black-Tie'], spooky: ['Haunted', 'Midnight', 'Creepy'], sporty: ['Championship', 'Extreme', 'Halftime'], cozy: ['Sleepover', 'Snow Day', 'Hot Cocoa'], wild: ['Jungle', 'Monster', 'Untamed'], shiny: ['Disco', 'Treasure', 'Glow-in-the-Dark'], goofy: ['Clown', 'Backwards', 'Pajama'], heroic: ['Superhero', 'Dragon-Slaying', 'Rescue'], brainy: ['Mad Science', 'Spelling Bee', 'Robot'], loud: ['Rock Concert', 'Marching Band', 'Garage Band'] }, SHOW_B = { fancy: 'Gala', spooky: 'Séance', sporty: 'Games', cozy: 'Camp-Out', wild: 'Safari', shiny: 'Party', goofy: 'Parade', heroic: 'Quest', brainy: 'Fair', loud: 'Jam' };
  function show(n) { const r = dice(777 + n * 9973), t = r.mix(TAGS).slice(0, n < 2 ? 2 : n < 12 ? 2 + (r() < .5 ? 1 : 0) : 3), cls = Object.keys(CLASS)[r.int(5)]; return { n, tags: t, title: 'The ' + r.pick(SHOW_A[t[0]]) + ' ' + SHOW_B[t[1]], cls }; }
  // tags: every tag worn. One point for each match, two for the right plus-one, one for wearing something in every place
  function score(sh, worn, cls) { let m = 0; worn.forEach(w => w.forEach(t => { if (sh.tags.includes(t)) m++; })); const cover = sh.tags.every(t => worn.some(w => w.includes(t))), p = m + (cls === sh.cls ? 2 : 0) + (cover ? 1 : 0); return { p, m, cover, plus: cls === sh.cls, stars: p >= 6 ? 3 : p >= 4 ? 2 : p >= 2 ? 1 : 0 }; }

  root.Loop = { dice, KIND, PEARL, COIN, URCHIN, ZONES, IDEAS, zoneOf, isBoss, near, edge, inside, dist, length, area, resample, soften, outline, MARK, goal, catches, careless, rate, solve, stuck, joined, holds, overDeep, sealed, way, playable, JOB, JOBS, FIRST, shape, work, doJobs, jobsAt, lesson, tryJ, remix, plain, grid, after, waiting, tryB, judge, wantOf, total, level, start, where, caught, hatch, left, stars, hint, CLASS, shapeOf, classOf, nameOf, creature, polyOf, FW, FH, fight, strike, land, attack, skill, moves, drop, TAGS, show, score };
})(typeof window !== 'undefined' ? window : globalThis);
