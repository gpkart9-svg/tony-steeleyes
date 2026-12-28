/* The Daily Yarn: seeded puzzle makers. No drawing in here, so node can test it. */
(function (root) {
  'use strict';
  const C = root.Content, W = root.WORDS;

  /* ---------- dice ---------- */
  const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  function dice(seed) {
    let a = typeof seed === 'string' ? hash(seed) : seed >>> 0;
    const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    r.int = n => Math.floor(r() * n); r.pick = l => l[r.int(l.length)];
    r.shuffle = l => { const o = l.slice(); for (let i = o.length - 1; i > 0; i--) { const j = r.int(i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; };
    return r;
  }
  // walk through a whole list before anything comes round again
  const mixed = {};
  function turn(list, n, key) { const N = list.length, c = Math.floor(n / N), k = key + '/' + c; if (!mixed[k]) mixed[k] = dice(k).shuffle(list); return mixed[k][((n % N) + N) % N]; }

  /* ---------- words ---------- */
  const ALL = {}, COMMON = {}; // word -> true
  for (let n = 3; n < 10; n++) {
    let p = ''; ALL[n] = []; COMMON[n] = [];
    const re = /(\d)([A-Za-z]+)/g; let m;
    while ((m = re.exec(W[n]))) { const w = p.slice(0, +m[1]) + m[2].toLowerCase(); ALL[n].push(w); if (m[2][0] < 'a') COMMON[n].push(w); p = w; }
  }
  const valid = new Set(), common = new Set();
  for (let n = 3; n < 10; n++) { ALL[n].forEach(w => valid.add(w)); COMMON[n].forEach(w => common.add(w)); }
  C.CLUES.forEach(c => { valid.add(c[0]); }); C.THEMES.forEach(t => t[1].forEach(w => valid.add(w)));
  const chop = (s, n) => s.match(new RegExp('.{' + n + '}', 'g'));
  const HAY = chop(W.hay, 5), NINE = chop(W.nine, 9);

  /* ---------- calendar: edition 0 is Tuesday, December 1, 2026 ---------- */
  const T0 = Date.UTC(2026, 11, 1), DAY = 864e5;
  const dayOf = d => Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - T0) / DAY);
  const dateOf = n => { const u = new Date(T0 + n * DAY); return { y: u.getUTCFullYear(), m: u.getUTCMonth(), d: u.getUTCDate(), w: (u.getUTCDay() + 6) % 7 }; }; // w: Monday is 0
  const RAMP = [0, 0, 1, 1, 2, 3, 2];
  const levelOf = n => RAMP[dateOf(n).w];

  /* ---------- 1. Haystack: a hidden word, narrowed by the alphabet ---------- */
  function haystack(n, lv, key) { return { t: 'hay', lv, word: turn(HAY, n, 'hay' + key), tries: 7 }; }
  // -1: the hidden letter comes earlier, 1: later, 0: that's it
  const compare = (guess, word) => guess.split('').map((c, i) => c === word[i] ? 0 : word[i] < c ? -1 : 1);

  /* ---------- 2. Chain Stitch: seven words, each joined to the next ---------- */
  const SCRAP = new Set('ment comber feit decker ling do ass dom ade backer dle ato ful er ative ty wich or lode cade up some stead throb bound stopper'.split(' '));
  const LINK = {}, BACK = {};
  Object.keys(C.LINKS).forEach(a => { const l = C.LINKS[a].filter((b, i, s) => !SCRAP.has(b) && s.indexOf(b) === i && b !== a); if (l.length && !SCRAP.has(a)) LINK[a] = l; });
  Object.keys(LINK).forEach(a => LINK[a].forEach(b => (BACK[b] = BACK[b] || []).push(a)));
  const HEADS = Object.keys(LINK);
  function chain(n, lv, key) {
    const r = dice('chain' + key + n), start = turn(HEADS, n, 'chain' + key), N = 7;
    for (let t = 0; t < 400; t++) {
      const w = [t < 200 ? start : r.pick(HEADS)];
      while (w.length < N) {
        const last = w.length === N - 1;
        const o = (LINK[w[w.length - 1]] || []).filter(x => !w.includes(x) && (last || LINK[x]) && x.length < 9 && x.length > 1);
        if (!o.length) break; w.push(r.pick(o));
      }
      if (w.length === N) return { t: 'chain', lv, words: w, ends: lv < 3, first: lv < 2 };
    }
  }
  const linked = (a, b) => !!(LINK[a] && LINK[a].includes(b));

  /* ---------- 3. Tangle: words on one theme, shuffled together like cards ---------- */
  function tangle(n, lv, key) {
    const r = dice('tangle' + key + n), th = turn(C.THEMES, n, 'tangle' + key), k = [3, 4, 4, 5][lv], cap = [19, 25, 28, 34][lv];
    let pick;
    for (let t = 0; t < 300; t++) { pick = r.shuffle(th[1]).slice(0, k); const L = pick.join('').length; if (L <= cap && !pick.some(a => pick.some(b => a !== b && a.includes(b)))) break; }
    const at = pick.map(() => 0), out = [], own = []; let prev = -1;
    while (at.some((a, i) => a < pick[i].length)) {
      const o = []; pick.forEach((w, i) => { const left = w.length - at[i]; if (left) for (let z = 0; z < left * (i === prev ? 1 : 3); z++) o.push(i); });
      const i = r.pick(o); out.push(pick[i][at[i]++]); own.push(i); prev = i;
    }
    return { t: 'tangle', lv, theme: th[0], words: pick, letters: out.join(''), own, blind: lv === 3 };
  }

  /* ---------- 4. Slip Stitch: one letter at a time ---------- */
  const NEXT = {};
  (function () { const b = {}; COMMON[4].concat(C.CLUES.map(c => c[0]).filter(w => w.length === 4 && !common.has(w))).forEach(w => { for (let i = 0; i < 4; i++) { const k = w.slice(0, i) + '_' + w.slice(i + 1); (b[k] = b[k] || []).push(w); } }); Object.keys(b).forEach(k => b[k].forEach(w => { NEXT[w] = (NEXT[w] || []).concat(b[k].filter(x => x !== w)); })); })();
  function away(from) { const d = { [from]: 0 }, q = [from]; for (let i = 0; i < q.length; i++) (NEXT[q[i]] || []).forEach(x => { if (!(x in d)) { d[x] = d[q[i]] + 1; q.push(x); } }); return d; }
  const ENDS = C.CLUES.map(c => c[0]).filter(w => w.length === 4 && NEXT[w]);
  function slip(n, lv, key) {
    const r = dice('slip' + key + n), par = [3, 4, 5, 6][lv];
    for (let t = 0; ; t++) {
      const a = t < 3 ? turn(ENDS, n, 'slip' + key) : r.pick(ENDS), d = away(a), o = ENDS.filter(w => d[w] === par);
      if (o.length) return { t: 'slip', lv, from: a, to: r.pick(o), par };
    }
  }
  const oneOff = (a, b) => a.length === b.length && a.split('').filter((c, i) => c !== b[i]).length === 1;
  function stepToward(w, to) { const d = away(to); if (!(w in d)) { for (let i = 0; i < 4; i++) for (const x of NEXT_ALL(w, i)) if (x in d) return x; return null; } return NEXT[w].reduce((m, x) => d[x] < d[m] ? x : m, NEXT[w][0]); }
  function NEXT_ALL(w, i) { const o = []; for (let c = 97; c < 123; c++) { const x = w.slice(0, i) + String.fromCharCode(c) + w.slice(i + 1); if (x !== w && valid.has(x)) o.push(x); } return o; }

  /* ---------- 5. Ball of Yarn: nine letters round a wheel ---------- */
  const count = w => { const c = {}; for (const x of w) c[x] = (c[x] || 0) + 1; return c; };
  const fits = (w, bag) => { const c = {}; for (const x of w) { c[x] = (c[x] || 0) + 1; if (c[x] > (bag[x] || 0)) return false; } return true; };
  const worth = w => w.length === 9 ? 14 : w.length - 3;
  const RUDE = /^(spics?|retards?|dagos?|chinks?|wops?|kikes?|fags?|gypsy|squaws?|honky)$/, kind = w => !RUDE.test(w);
  function ball(n, lv, key) {
    const r = dice('ball' + key + n);
    for (let t = 0; ; t++) {
      const nine = t ? r.pick(NINE) : turn(NINE, n, 'ball' + key), bag = count(nine), all = [];
      for (let k = 4; k < 10; k++) for (const w of ALL[k]) if (fits(w, bag)) all.push(w);
      const goal = [44, 36, 30, 24][lv], opts = Object.keys(bag).map(c => { const l = all.filter(w => w.includes(c)), m = l.filter(w => common.has(w)); return { c, l, m }; }).filter(o => o.m.length >= 15 && o.m.length <= 85);
      if (!opts.length) continue;
      opts.sort((a, b) => Math.abs(a.m.length - goal) - Math.abs(b.m.length - goal));
      const o = opts[0], total = o.m.reduce((s, w) => s + worth(w), 0), rest = nine.split(''); rest.splice(rest.indexOf(o.c), 1);
      let ring; do ring = r.shuffle(rest).join(''); while ((o.c + ring) === nine || nine.includes(ring.slice(0, 4)));
      return { t: 'ball', lv, nine, center: o.c, ring, words: o.l.filter(kind), known: o.m.filter(kind), nines: o.l.filter(w => w.length === 9), goals: [.22, .42, .65].map(f => Math.max(3, Math.round(total * f))), total };
    }
  }

  /* ---------- 6. Unravel: a saying in code ---------- */
  const LINES = C.PROVERBS.map(s => [s, 0]).concat(C.SAYINGS.map(s => [s, 1]));
  function unravel(n, lv, key) {
    const r = dice('unravel' + key + n), [text, own] = turn(LINES, n, 'unravel' + key), A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    let sh; do sh = r.shuffle(A); while (sh.some((c, i) => c === A[i]));
    const up = text.toUpperCase(), code = up.replace(/[A-Z]/g, c => sh[c.charCodeAt(0) - 65]), f = count(up.replace(/[^A-Z]/g, ''));
    const by = r.shuffle(Object.keys(f)).sort((a, b) => f[b] - f[a]), k = [4, 3, 2, 1][lv];
    const free = [by[1], by[Math.floor(by.length * .5)], by[3], by[Math.floor(by.length * .75)], by[2], by[by.length - 1]].filter((c, i, l) => l.indexOf(c) === i).slice(0, k).map(c => sh[c.charCodeAt(0) - 65]);
    return { t: 'unravel', lv, text: up, code, own, free };
  }

  /* ---------- 7. Patchwork: a small crossword ---------- */
  function patchwork(n, lv, key) {
    const r = dice('patch' + key + n), size = [9, 9, 10, 11][lv], want = [10, 12, 14, 16][lv], per = [28, 30, 34, 38][lv], from = [0, 28, 56, 86, 116, 150, 188];
    const B = C.CLUES.length, at = dateOf(n).w, start = key ? n * 38 : Math.floor((n + 1) / 7) * 222 + from[at], pool = []; for (let i = 0; i < per; i++) pool.push(turn(C.CLUES, start + i, 'patch' + key)); // everything is used once before it comes back
    const bank = pool.filter((p, i) => p[0].length <= size && pool.findIndex(q => q[0] === p[0]) === i); let best = null;
    for (let t = 0; t < 24; t++) {
      const g = {}, put = [], way = {}, cell = (x, y) => g[x + ',' + y], order = r.shuffle(bank).sort((a, b) => b[0].length - a[0].length + (r() - .5) * 5);
      let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
      const lay = (w, clue, x, y, dn) => { for (let i = 0; i < w.length; i++) { const k = (x + (dn ? 0 : i)) + ',' + (y + (dn ? i : 0)); g[k] = w[i]; way[k] = (way[k] || 0) | (dn ? 2 : 1); } put.push({ w, clue, x, y, dn }); const ex = x + (dn ? 0 : w.length - 1), ey = y + (dn ? w.length - 1 : 0); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, ex); y1 = Math.max(y1, ey); };
      const s = order.find(o => o[0].length >= Math.min(6, size) && o[0].length <= size) || order[0]; x1 = s[0].length - 1; lay(s[0], s[1], 0, 0, 0); const used = new Set([s[0]]);
      while (put.length < want) {
        let top = null;
        for (const [w, clue] of order) {
          if (used.has(w)) continue;
          for (const k in g) { // cross every laid letter
            const c = g[k], [kx, ky] = k.split(',').map(Number);
            for (let i = w.indexOf(c); i >= 0; i = w.indexOf(c, i + 1)) for (let dn = 0; dn < 2; dn++) {
              const x = kx - (dn ? 0 : i), y = ky - (dn ? i : 0), ex = x + (dn ? 0 : w.length - 1), ey = y + (dn ? w.length - 1 : 0);
              const nx0 = Math.min(x0, x), nx1 = Math.max(x1, ex), ny0 = Math.min(y0, y), ny1 = Math.max(y1, ey); if (nx1 - nx0 >= size || ny1 - ny0 >= size) continue;
              if (cell(x - (dn ? 0 : 1), y - (dn ? 1 : 0)) || cell(ex + (dn ? 0 : 1), ey + (dn ? 1 : 0))) continue;
              let ok = true, cross = 0;
              for (let j = 0; j < w.length && ok; j++) { const cx = x + (dn ? 0 : j), cy = y + (dn ? j : 0), h = cell(cx, cy); if (h) { if (h !== w[j] || way[cx + ',' + cy] & (dn ? 2 : 1)) ok = false; else cross++; } else if (dn ? cell(cx - 1, cy) || cell(cx + 1, cy) : cell(cx, cy - 1) || cell(cx, cy + 1)) ok = false; }
              if (!ok || cross === w.length) continue;
              const v = cross * 9 - ((nx1 - nx0) + (ny1 - ny0)) * .9 + w.length * .3 + r() * 1.5;
              if (!top || v > top.v) top = { v, w, clue, x, y, dn };
            }
          }
        }
        if (!top) break; used.add(top.w); lay(top.w, top.clue, top.x, top.y, top.dn);
      }
      const letters = put.reduce((a, p) => a + p.w.length, 0), cross = letters - Object.keys(g).length, v = put.length * 5 + cross * 3 - Math.abs((x1 - x0) - (y1 - y0));
      if (!best || v > best.v) best = { v, put, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1, cross };
    }
    const cells = {}, words = best.put.map(p => ({ w: p.w, clue: p.clue, x: p.x - best.x0, y: p.y - best.y0, dn: p.dn })); let num = 0; const no = {};
    words.forEach(p => { for (let i = 0; i < p.w.length; i++) cells[(p.x + (p.dn ? 0 : i)) + ',' + (p.y + (p.dn ? i : 0))] = p.w[i]; });
    words.slice().sort((a, b) => a.y - b.y || a.x - b.x).forEach(p => { const k = p.x + ',' + p.y; if (!no[k]) no[k] = ++num; p.no = no[k]; });
    words.sort((a, b) => a.dn - b.dn || a.no - b.no);
    return { t: 'patch', lv, w: best.w, h: best.h, cells, no, words, cross: best.cross };
  }

  /* ---------- the edition ---------- */
  const MAKE = { hay: haystack, patch: patchwork, ball, tangle, chain, slip, unravel };
  const TYPES = ['hay', 'patch', 'ball', 'tangle', 'chain', 'slip', 'unravel'];
  const daily = (t, n) => MAKE[t](n, levelOf(n), '');
  const extra = (t, n, lv) => MAKE[t](n, lv, 'x');
  // one letter a day, Monday to Sunday, for the Sunday word
  const SEVEN = C.CLUES.filter(c => c[0].length === 7);
  const weekOf = n => Math.floor((n + 1) / 7); // week 0 starts Monday, November 30
  function week(k) { const [w, clue] = turn(SEVEN, k, 'week'), r = dice('week' + k); let l; do l = r.shuffle(w.split('')).join(''); while (l === w); return { word: w, clue, letters: l, first: k * 7 - 1 }; }

  root.Yarn = { dice, turn, valid, common, compare, linked, LINK, BACK, oneOff, stepToward, away, worth, count, fits, daily, extra, TYPES, dayOf, dateOf, levelOf, week, weekOf, HAY, NINE, LINES };
})(typeof window !== 'undefined' ? window : globalThis);
