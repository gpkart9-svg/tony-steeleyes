/* Off the Hook: the rules, with nothing to look at.
   Walk to make, pull to undo. Purl's work is one strand, so the last stitch always comes out first.
   A level: { w, h, map: [chars], start, ball, pieces: [{ c: [cells], tall }], btn: [cells], baby: [cells], start2? }
   map chars: '#' sand, '.' open water, 'R' rock, 'H' home, 'a'-'c' ring in open water, 'A'-'C' gate on sand, 'K' knotty water, 'X' the snipping crab */
(function (root) {
  'use strict';
  function dice(s) { s = s >>> 0; const f = () => { s = (s + 0x6D2B79F5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; f.int = n => Math.floor(f() * n); f.pick = a => a[Math.floor(f() * a.length)]; f.mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }; return f; }
  const nearC = {}; function near(L, c) { const k = L.w * 100 + L.h, t = nearC[k] || (nearC[k] = Array.from({ length: L.w * L.h }, (_, i) => { const x = i % L.w, y = (i / L.w) | 0, o = []; if (y > 0) o.push(i - L.w); if (x < L.w - 1) o.push(i + 1); if (y < L.h - 1) o.push(i + L.w); if (x > 0) o.push(i - 1); return o; })); return t[c]; }
  const isWater = m => m === '.' || m === 'K' || m === 'X' || m >= 'a' && m <= 'c', isGate = m => m >= 'A' && m <= 'C';
  const start = L => ({ pos: L.start2 == null ? [L.start] : [L.start, L.start2], ball: L.ball, own: [], pieces: L.pieces.map(p => ({ c: p.c.slice(), tall: p.tall ? 1 : 0, src: p.src })), btn: L.btn.map(() => 0), baby: L.baby.map(() => 0), made: 0, won: false });
  const copy = S => ({ pos: S.pos.slice(), ball: S.ball, own: S.own.slice(), pieces: S.pieces.map(p => ({ c: p.c.slice(), tall: p.tall, src: p.src })), btn: S.btn.slice(), baby: S.baby.slice(), made: S.made, won: S.won });
  // 0 open water, 1 a flat stitch, 2 a tall one
  function cloth(L, S) { const g = new Uint8Array(L.w * L.h); S.own.forEach(c => { g[c] = 1; }); S.pieces.forEach(p => p.c.forEach(c => { g[c] = p.tall ? 2 : 1; })); return g; }
  function openGates(L, g) { const o = {}; for (const k of 'abc') { let any = false, all = true; for (let c = 0; c < L.map.length; c++) if (L.map[c] === k) { any = true; if (!g[c]) all = false; } o[k.toUpperCase()] = any && all; } return o; }
  // can somebody stand here without making anything? 1 yes, 0 only by stitching, -1 no
  function floor(L, g, gates, c) { const m = L.map[c]; if (g[c] === 2 || m === 'R') return -1; if (g[c] === 1 || m === '#' || m === 'H') return 1; if (isGate(m)) return gates[m] ? 1 : -1; return isWater(m) ? 0 : -1; }
  function region(L, g, gates, from, stop) { const sn = new Uint8Array(L.w * L.h), st = [from]; sn[from] = 1; while (st.length) { const c = st.pop(); for (const q of near(L, c)) if (!sn[q] && q !== stop && floor(L, g, gates, q) === 1) { sn[q] = 1; st.push(q); } } return sn; }
  const homeOf = L => L.home != null ? L.home : (L.home = L.map.indexOf('H'));
  function settle(L, S, ev) { // buttons, babies who can walk home, and winning
    const g = cloth(L, S), gates = openGates(L, g); S.pos.forEach(p => L.btn.forEach((c, i) => { if (c === p && !S.btn[i]) { S.btn[i] = 1; if (ev) ev.push({ e: 'button', i, c }); } }));
    if (L.baby.length && S.baby.some(b => !b)) { const r = region(L, g, gates, homeOf(L)); L.baby.forEach((c, i) => { if (!S.baby[i] && r[c]) { S.baby[i] = 1; if (ev) ev.push({ e: 'baby', i, c }); } }); }
    if (S.pos.every(p => p === homeOf(L)) && S.btn.every(Boolean) && S.baby.every(Boolean)) { S.won = true; if (ev) ev.push({ e: 'win' }); } return S;
  }
  // one step for walker k. Returns what happened, or { no: why }
  function step(L, S, c, k) {
    k = k || 0; const from = S.pos[k]; if (!near(L, from).includes(c)) return { no: 'far' }; const g = cloth(L, S), gates = openGates(L, g), f = floor(L, g, gates, c), m = L.map[c]; 
    if (f < 0) return { no: g[c] === 2 ? 'tall' : isGate(m) ? 'gate' : 'rock' }; const ev = [{ e: 'walk', from, to: c, k }]; if (f === 0) { if (S.ball < 1) return { no: 'yarn' }; S.ball--; S.made++; S.own.push(c); ev.push({ e: 'stitch', c }); if (m === 'K') ev.push({ e: 'knot', c }); if (m === 'X') { S.pieces.push({ c: S.own, tall: 0, src: 'mine' }); S.own = []; ev.push({ e: 'snip', c }); } }
    S.pos[k] = c; settle(L, S, ev); return { ev };
  }
  function shutsOn(L, S, c) { const m = L.map[c]; if (!(m >= 'a' && m <= 'c')) return false; const G = m.toUpperCase(); return S.pos.some(p => L.map[p] === G); }
  function pull(L, S) { // rip out the newest stitch, from anywhere
    const c = S.own[S.own.length - 1]; if (c == null) return { no: 'none' }; if (S.pos.includes(c)) return { no: 'standing' }; if (L.map[c] === 'K') return { no: 'knot' }; if (shutsOn(L, S, c)) return { no: 'doorway' }; S.own.pop(); S.ball++; const ev = [{ e: 'rip', c }]; settle(L, S, ev); return { ev };
  }
  const endOf = p => p.c[p.c.length - 1];
  function hook(L, S, i, k) { // take one stitch off something of Granny's, from right beside its loose end
    const p = S.pieces[i]; if (!p || !p.c.length) return { no: 'none' }; const c = endOf(p); if (!near(L, S.pos[k || 0]).includes(c)) return { no: 'reach' }; if (S.pos.includes(c)) return { no: 'standing' }; if (L.map[c] === 'K') return { no: 'knot' }; if (shutsOn(L, S, c)) return { no: 'doorway' }; p.c.pop(); S.ball++; if (!p.c.length) S.pieces.splice(i, 1); const ev = [{ e: 'unhook', c, i, tall: p.tall, last: !p.c.length }]; settle(L, S, ev); return { ev };
  }
  /* ---------- the solver: everywhere a walker can stroll for free counts as one place ---------- */
  const CH = String.fromCharCode;
  function solve(L, from, cap, full) {
    const N0 = L.w * L.h, map = L.map, home = homeOf(L), nb = Array.from({ length: N0 }, (_, c) => near(L, c)), wet = map.map(isWater), kind = map.map(m => m === '#' || m === 'H' ? 1 : isGate(m) ? 2 + m.charCodeAt(0) - 65 : 0), rings = [0, 1, 2].map(k => map.map((m, c) => m === 'abc'[k] ? c : -1).filter(c => c >= 0)), ring = map.map(m => m >= 'a' && m <= 'c'), stack = new Int32Array(N0 * 4), allB = (1 << L.btn.length) - 1, allY = (1 << L.baby.length) - 1;
    const gatesOf = g => { let o = 0; for (let k = 0; k < 3; k++) if (rings[k].length && rings[k].every(c => g[c])) o |= 1 << k; return o; }, ok = (g, gt, c) => g[c] === 1 || g[c] === 0 && (kind[c] === 1 || kind[c] > 1 && (gt >> (kind[c] - 2) & 1) === 1);
    const flood = (g, gt, a) => { const r = new Uint8Array(N0); let n = 0; r[a] = 1; stack[n++] = a; while (n) { const l = nb[stack[--n]]; for (let i = 0; i < l.length; i++) { const q = l[i]; if (!r[q] && ok(g, gt, q)) { r[q] = 1; stack[n++] = q; } } } return r; };
    const make = (g, gt, own, pcs, ball, btn, baby, seeds, up, act, d) => { const reg = [], M = { g, gt, own, pcs, ball, btn, baby, reg, up, act, d, done: 0, to: null, key: '' }; let k = ''; for (let i = 0; i < seeds.length; i++) { const r = i && reg[0][seeds[i]] ? reg[0] : flood(g, gt, seeds[i]); reg.push(r); for (let b = 0; b < L.btn.length; b++) if (r[L.btn[b]]) M.btn |= 1 << b; let m = 0; while (!r[m]) m++; k += CH(m + 1); } if (M.baby !== allY) { const r = flood(g, gt, home); for (let b = 0; b < L.baby.length; b++) if (r[L.baby[b]]) M.baby |= 1 << b; } M.key = k + '|' + own + '|' + (pcs.length > 1 ? pcs.slice().sort().join('!') : pcs.join('')) + '|' + M.btn + ',' + M.baby; return M; };
    const S = from || start(L), pc = S.pieces.filter(p => p.c.length).map(p => CH(p.tall ? 201 : 200) + p.c.map(c => CH(c + 1)).join('')), g0 = cloth(L, S), gt0 = gatesOf(g0), mask = a => a.reduce((m, v, i) => m | (v ? 1 << i : 0), 0);
    const first = make(g0, gt0, S.own.map(c => CH(c + 1)).join(''), pc, S.ball, mask(S.btn), mask(S.baby), S.pos, null, null, 0), Q = [[first]], best = new Map([[first.key, 0]]), all = full ? [] : null, goal = N => N.btn === allB && N.baby === allY && N.reg.every(r => r[home]), two = S.pos.length > 1; let n = 0, win = null;
    const push = (N, M, e) => { M.d = e; if (full) (N.to = N.to || []).push(M.key); const b = best.get(M.key); if (b != null && b <= e) return; best.set(M.key, e); (Q[e] = Q[e] || []).push(M); };
    const lift = (N, c, act, touch, own, pcs) => { const g = N.g.slice(); g[c] = 0; const gt = ring[c] ? gatesOf(g) : N.gt, opts = N.reg.map((R, k) => { const o = [], sn = new Uint8Array(N0); if (touch === k) { for (const q of nb[c]) if (R[q] && !sn[q] && ok(g, gt, q)) { const z = flood(g, gt, q); for (let x = 0; x < N0; x++) sn[x] |= z[x]; o.push(q); } return o; } const l = nb[c].filter(q => R[q]); for (const q of gt === N.gt ? (R[c] && l.length ? l : [R.indexOf(1)]) : R.keys()) if (R[q] && q !== c && !sn[q] && ok(g, gt, q)) { const z = flood(g, gt, q); for (let x = 0; x < N0; x++) sn[x] |= z[x]; o.push(q); } return o; });
      for (const a of opts[0]) for (const b of two ? opts[1] : [null]) { const at = two ? [a, b] : [a]; push(N, make(g, gt, own, pcs, N.ball + 1, N.btn, N.baby, at, N, Object.assign({ c, at }, act), 0), N.d); } };
    for (let d = 0; d < Q.length; d++) { const b = Q[d] || []; for (let i = 0; i < b.length; i++) {
      const N = b[i]; if (N.done || best.get(N.key) < d) continue; N.done = 1; n++; if (all) all.push(N); if (goal(N)) { if (!win) win = N; if (!full) return pack(win, n); N.goal = 1; continue; } if (n > (cap || 40000)) return win ? pack(win, n) : undefined;
      if (N.ball > 0) for (let k = 0; k < N.reg.length; k++) { if (k && N.reg[1] === N.reg[0]) break; const R = N.reg[k]; for (let c = 0; c < N0; c++) { if (R[c] || N.g[c] || !wet[c]) continue; let f = false; for (const q of nb[c]) if (R[q]) { f = true; break; } if (!f) continue; for (let w = 0; w < (two && N.reg[1] === N.reg[0] ? 2 : 1); w++) { const kk = two && N.reg[1] === N.reg[0] ? w : k, g = N.g.slice(); g[c] = 1; const cut = map[c] === 'X', own = N.own + CH(c + 1), seeds = N.reg.map((r, x) => x === kk ? c : r.indexOf(1)); push(N, make(g, ring[c] ? gatesOf(g) : N.gt, cut ? '' : own, cut ? N.pcs.concat(CH(202) + own) : N.pcs, N.ball - 1, N.btn, N.baby, seeds, N, { a: 'step', c, k: kk }, 0), d + 1); if (two && N.reg[1] === N.reg[0]) break; } } }
      if (N.own) { const c = N.own.charCodeAt(N.own.length - 1) - 1; if (map[c] !== 'K') lift(N, c, { a: 'pull' }, -1, N.own.slice(0, -1), N.pcs); }
      for (let p = 0; p < N.pcs.length; p++) { const s = N.pcs[p], c = s.charCodeAt(s.length - 1) - 1; if (map[c] === 'K') continue; for (let k = 0; k < N.reg.length; k++) { if (k && N.reg[1] === N.reg[0]) break; if (!nb[c].some(q => N.reg[k][q])) continue; const l = N.pcs.slice(); if (s.length === 2) l.splice(p, 1); else l[p] = s.slice(0, -1); lift(N, c, { a: 'hook', k }, k, N.own, l); } }
    } }
    if (!win) return null; const o = pack(win, n), by = new Map(all ? all.map(N => [N.key, N]) : []), back = new Map(); if (!full) return o; // how many of the places you can get into are dead ends?
    all.forEach(N => (N.to || []).forEach(k => { if (!back.has(k)) back.set(k, []); back.get(k).push(N); })); const live = new Set(), st = all.filter(N => N.goal); st.forEach(N => live.add(N)); while (st.length) { const N = st.pop(); (back.get(N.key) || []).forEach(M => { if (!live.has(M)) { live.add(M); st.push(M); } }); } o.dead = 1 - live.size / all.length; o.states = all.length; return o;
  }
  function pack(N, n) { const a = [], w = N.d; while (N.up) { a.push(N.act); N = N.up; } return { acts: a.reverse(), made: w, seen: n }; }
  root.Hook = { dice, near, isWater, isGate, start, copy, cloth, openGates, floor, region, homeOf, settle, step, pull, hook, endOf, solve };
})(typeof window !== 'undefined' ? window : globalThis);
