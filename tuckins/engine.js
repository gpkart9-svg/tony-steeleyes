/* Tuckins rules engine. Used by the game and by the level maker.

   A level is a string: "row/row/row|par".
     .  quilt        #  toy block (solid)     o  pillow (stops a slide)
     n  stool (only sizes 1 and 2 fit under)  @  laundry chute (pair)
     ~  tickle feather (a full Tuckin stops, its guest pops out and slides on)
     G  bed          1-5  a Tuckin of that size, standing on plain quilt

   State: pos[i] = cell of the Tuckin with size sizes[i]. Two Tuckins on the same
   cell are nested. A pocket holds one guest (who may hold a guest of their own). */
(function (root) {
  'use strict';
  const FLOOR = 0, BLOCK = 1, PILLOW = 2, STOOL = 3, CHUTE = 4, FEATHER = 5;
  const CODE = { '.': 0, '#': 1, 'o': 2, 'n': 3, '@': 4, '~': 5 };
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0]; // up right down left

  function parse(str) {
    const [grid, par] = str.split('|');
    const rows = grid.split('/');
    const w = rows[0].length, h = rows.length;
    const cells = new Uint8Array(w * h), found = [], chutes = [];
    let goal = -1;
    rows.forEach((r, y) => [...r].forEach((c, x) => {
      const p = y * w + x;
      if (c === 'G') goal = p;
      else if (c >= '1' && c <= '5') found.push([+c, p]);
      else { cells[p] = CODE[c]; if (c === '@') chutes.push(p); }
    }));
    found.sort((a, b) => a[0] - b[0]);
    return { w, h, cells, goal, chutes, par: +par || 0, sizes: found.map(f => f[0]), start: found.map(f => f[1]) };
  }

  const step = (L, p, d) => {
    const x = p % L.w + DX[d], y = (p / L.w | 0) + DY[d];
    return x < 0 || y < 0 || x >= L.w || y >= L.h ? -1 : y * L.w + x;
  };
  // index of the outermost Tuckin on cell p, ignoring indexes >= lim that belong to the mover's old shell
  const topAt = (pos, p, skip) => { for (let i = pos.length - 1; i >= 0; i--) if (pos[i] === p && !(skip >> i & 1)) return i; return -1; };

  /* Slide the Tuckin at index m (must be outermost on its cell, or a guest being popped out).
     Changes pos in place. Returns true if anything moved. ev, if given, collects animation events. */
  function slide(L, pos, m, d, ev, shell) {
    const from = pos[m];
    let mask = 0, n = 0;
    for (let i = 0; i <= m; i++) if (pos[i] === from) { mask |= 1 << i; n++; }
    const size = L.sizes[m], all = pos.length;
    let cur = from, moved = false;
    const skip = mask | (shell || 0);
    const path = ev ? [from] : null;
    const put = p => { for (let i = 0; i <= m; i++) if (mask >> i & 1) pos[i] = p; };
    for (;;) {
      let nx = step(L, cur, d);
      if (nx < 0) break;
      const c = L.cells[nx];
      if (c === BLOCK || (c === STOOL && size > 2)) break;
      let t = topAt(pos, nx, cur === from ? skip : mask);
      let jump = -1;
      if (t < 0 && c === CHUTE) {
        const out = L.chutes[0] === nx ? L.chutes[1] : L.chutes[0];
        const u = topAt(pos, out, cur === from ? skip : mask);
        if (u < 0) jump = out;
        else {
          let k = 0; for (const q of pos) if (q === out) k++;
          if (L.sizes[u] > size ? k === 1 : n === 1) { jump = out; t = u; }
        }
      }
      if (t >= 0) {
        const at = jump >= 0 ? jump : nx;
        let k = 0; for (let i = 0; i < all; i++) if (pos[i] === at) k++;
        const ok = L.sizes[t] > size ? k === 1 : n === 1;
        if (!ok) break;
        if (ev) { if (jump >= 0) path.push(nx, -1); path.push(at); ev.push({ t: 'slide', m, path }); ev.push({ t: 'tuck', big: Math.max(t, m), small: Math.min(t, m), at }); }
        put(at);
        return true;
      }
      if (path) { path.push(nx); if (jump >= 0) path.push(-1, jump); } // -1 marks a hop through the chute
      cur = jump >= 0 ? jump : nx;
      moved = true;
      if (n === all && cur === L.goal) break;
      const here = L.cells[cur];
      if (here === PILLOW) break;
      if (here === FEATHER && n > 1) {
        put(cur);
        if (ev) ev.push({ t: 'slide', m, path });
        let g = m - 1; while (!(mask >> g & 1)) g--;
        const at = ev ? ev.push({ t: 'pop', big: m, small: g, at: cur }) - 1 : 0;
        if (!slide(L, pos, g, d, ev, 1 << m) && ev) ev.splice(at, 1);
        return true;
      }
    }
    if (!moved) return false;
    put(cur);
    if (ev) ev.push({ t: 'slide', m, path });
    return true;
  }

  const outer = (pos, i) => { for (let j = i + 1; j < pos.length; j++) if (pos[j] === pos[i]) return false; return true; };
  const won = (L, pos) => { for (const p of pos) if (p !== L.goal) return false; return true; };

  // Breadth-first search. Returns {par, path:[[index,dir]...], states, optimal} or null when no way home exists.
  let seen = null;
  function solve(L, from, opt) {
    opt = opt || {};
    const n = L.sizes.length, N = L.w * L.h, cap = opt.cap || 400000;
    const mul = []; let K = 1; for (let i = 0; i < n; i++) { mul.push(K); K *= N; }
    const start = from || L.start;
    if (won(L, start)) return { par: 0, path: [], states: 1 };
    const map = new Map(), key = p => { let k = 0; for (let i = 0; i < n; i++) k += p[i] * mul[i]; return k; };
    const Q = [key(start)], prev = [-1], how = [0], dist = [0], ways = [1];
    map.set(Q[0], 0);
    const pos = new Array(n), base = new Array(n);
    let best = -1, optimal = 0, end = -1;
    for (let q = 0; q < Q.length; q++) {
      if (best >= 0 && dist[q] >= best && !opt.full) break;
      let k = Q[q]; for (let i = 0; i < n; i++) { base[i] = k % N; k = Math.floor(k / N); }
      if (won(L, base)) continue;
      for (let m = 0; m < n; m++) {
        if (!outer(base, m)) continue;
        for (let d = 0; d < 4; d++) {
          for (let i = 0; i < n; i++) pos[i] = base[i];
          if (!slide(L, pos, m, d)) continue;
          const kk = key(pos);
          const old = map.get(kk);
          if (old !== undefined) { if (dist[old] === dist[q] + 1) ways[old] += ways[q]; continue; }
          const id = Q.length;
          map.set(kk, id); Q.push(kk); prev.push(q); how.push(m * 4 + d); dist.push(dist[q] + 1); ways.push(ways[q]);
          if (best < 0 && won(L, pos)) { best = dist[id]; end = id; }
          if (id > cap) return { par: best, capped: true, states: id };
        }
      }
    }
    if (best < 0) return null;
    const path = []; for (let q = end; prev[q] >= 0; q = prev[q]) path.unshift([how[q] >> 2, how[q] & 3]);
    return { par: best, path, states: Q.length, optimal: ways[end] };
  }

  root.Engine = { FLOOR, BLOCK, PILLOW, STOOL, CHUTE, FEATHER, DX, DY, parse, slide, outer, won, solve };
})(typeof window !== 'undefined' ? window : globalThis);
