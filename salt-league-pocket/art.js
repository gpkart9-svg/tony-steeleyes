/* Salt League Pocket: pixels. Dresses the sprites, paints the six ballparks and writes the lettering. */
const Art = (() => {
  'use strict';
  const C = Core, { clamp, lerp } = C, cv = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); return c; };
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)], css = c => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`, mix = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t), mul = (a, k) => a.map((v, i) => clamp(v * (k.length ? k[i] : k), 0, 255));
  let A = {}, SPR = {}, D = {}; const H = { on: 0, K: 1 }; // H.on: the smooth look from hd.js is in charge
  const img = s => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => j(new Error(s)); i.src = (window.PICS && PICS[s.split('?')[0]]) || s; });
  const pixels = i => { const c = cv(i.width, i.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); return x.getImageData(0, 0, i.width, i.height); };
  async function load() {
    A = window.ATLAS; SPR = window.SPRITES; const n = ['far', 'near', 'act', 'logos', 'font_s', 'font_m', 'font_l', 'things']; const L = await Promise.all(n.map(k => img(window.IMGS ? window.IMGS[k] : k + '.png'))); n.forEach((k, i) => D[k] = L[i]); for (const k of ['far', 'near', 'act']) SPR[k].px = pixels(D[k]);
  }
  /* ---------- lettering ---------- */
  const fonts = {};
  function fontIn(f, col) { const k = f + col; if (fonts[k]) return fonts[k]; const i = D['font_' + f], c = cv(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); return fonts[k] = c; }
  const width = (f, s) => { let w = 0; s = String(s); for (const ch of s) w += (A[f].g[ch] || A[f].g['?'])[2]; return w; };
  function text(x, f, s, X, Y, col, o = {}) { // Y is the top of a capital letter
    s = String(s); const F = A[f], w = width(f, s); if (o.a === 'c') X -= w >> 1; else if (o.a === 'r') X -= w; X |= 0; Y = (Y | 0) - F.cap[0]; const put = (c, dx, dy) => { const im = fontIn(f, c); let p = X + dx; for (const ch of s) { const g = F.g[ch] || F.g['?']; x.drawImage(im, g[0], 0, g[1], F.h, p - 3, Y + dy, g[1], F.h); p += g[2]; } };
    if (o.out) for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [-1, 1], [1, -1]]) put(o.out, a, b); if (o.sh) put(o.sh, 0, o.out ? 2 : 1); put(col, 0, 0); return w;
  }
  const wrap = (f, s, w) => { const L = []; let c = ''; for (const q of String(s).split(' ')) { const t = c ? c + ' ' + q : q; if (width(f, t) > w && c) { L.push(c); c = q; } else c = t; } if (c) L.push(c); return L; };
  function logo(x, t, X, Y, z = 0) { const s = A.sizes[z]; let y = 0; for (let i = 0; i < z; i++) y += A.sizes[i] + 1; x.drawImage(D.logos, A.logo[t] * 90, y, s, s, X | 0, Y | 0, s, s); }
  function thing(x, n, X, Y) { const q = A.things[n]; x.drawImage(D.things, q[0], q[1], q[2], q[3], X | 0, Y | 0, q[2], q[3]); return q; }

  /* ---------- players ---------- */
  const TINT = { day: [1, 1, 1], sunset: [1.0, .90, .84], night: [.88, .92, 1.02] }, cache = new Map(); let time = 'day';
  const BIG = new Set(['barney', 'buster', 'gus2', 'rod', 'barry', 'adam', 'walter', 'moe', 'colm', 'chuck', 'geo', 'lou', 'calc', 'cora', 'brian', 'polly', 'ursula', 'stag']);
  const ramp = (h, k) => { const c = hex(h), d = mix(mul(c, .62), [26, 22, 66], .22), l = mix(c, [255, 255, 250], .34); return [d, c, l].map(q => mul(q, k)); };
  function kit(p, home, o = {}) {
    const c = TEAMS[p.tm].c, main = p.tm === 'CBC' ? '#ff5f6b' : c.main, jersey = home ? c.jersey : main, slv = home ? main : (p.tm === 'PSM' ? c.dark : c.hi), glow = p.tm === 'SOS', k = glow ? [1, 1, 1] : TINT[time], ink = glow ? (o.hd ? '#2a4212' : '#3f6a10') : '#121630';
    const cap = !home && p.tm === 'SOS' ? c.hi : c.cap, brim = !home && p.tm === 'SOS' ? c.main : c.brim;
    const R = [[hex(ink), hex(ink), hex(ink)], ramp(cap, k), ramp(brim, k), ramp(p.skin, k), ramp(jersey, k), ramp(slv, k), ramp(home ? c.pants : p.tm === 'SOS' ? '#e9f7b0' : '#e9eaee', k), ramp(c.sock, k), ramp('#23242e', k), ramp('#96562a', k), ramp(p.r && p.r[1] > 60 ? '#b4562a' : '#e6b06a', k), ramp(p.hair, k), ramp(home ? c.text : (p.tm === 'NPT' ? c.hi : c.trim), k), ramp('#1a1c2a', k), ramp('#ffffff', [1, 1, 1]), ramp(c.dark, k)];
    return R;
  }
  const UMP = { tm: '_', skin: '#d9a47c', hair: '#3a2a20' }, umpKit = () => { const k = TINT[time], n = '#2b3140'; return [[hex('#10131f'), hex('#10131f'), hex('#10131f')], ramp(n, k), ramp(n, k), ramp('#d9a47c', k), ramp('#4a5468', k), ramp('#4a5468', k), ramp('#8a8f9a', k), ramp(n, k), ramp(n, k), ramp(n, k), ramp(n, k), ramp('#3a2a20', k), ramp('#4a5468', k), ramp(n, k), ramp('#fff', k), ramp(n, k)]; };
  function sprite(sheet, name, p, home, flip) {
    const S = SPR[sheet], key = sheet + name + (p.id || 'ump') + (home ? 1 : 0) + (flip ? 1 : 0) + time; let c = cache.get(key); if (c) return c; if (cache.size > 3200) cache.clear();
    const i = S.f[name]; if (i == null) throw new Error('no sprite ' + sheet + ' ' + name); const X = i % S.cols * S.w, Y = (i / S.cols | 0) * S.h, src = S.px, R = p.tm === '_' ? umpKit() : kit(p, home); c = cv(S.w, S.h); const x = c.getContext('2d'), o = x.createImageData(S.w, S.h);
    const ids = new Int8Array(S.w * S.h).fill(-1); for (let y = 0; y < S.h; y++) for (let q = 0; q < S.w; q++) { const a = ((Y + y) * src.width + X + q) * 4; if (src.data[a + 3]) ids[y * S.w + q] = src.data[a] >> 4; } tidy(ids, S.w, S.h);
    for (let y = 0; y < S.h; y++) for (let q = 0; q < S.w; q++) { const a = ((Y + y) * src.width + X + q) * 4; if (!src.data[a + 3]) continue; const id = ids[y * S.w + q], sh = src.data[a + 1] / 80 | 0, col = R[id][Math.min(2, sh)], b = (y * S.w + (flip ? S.w - 1 - q : q)) * 4; o.data[b] = col[0]; o.data[b + 1] = col[1]; o.data[b + 2] = col[2]; o.data[b + 3] = 255; }
    x.putImageData(o, 0, 0); cache.set(key, c); return c;
  }
  /* lone pixels that belong to nothing around them only look like dirt */
  function tidy(id, w, h) { const seen = new Uint8Array(w * h); for (let s = 0; s < w * h; s++) { if (seen[s] || id[s] <= 0) continue; const k = id[s], q = [s], c = [s], n = {}; seen[s] = 1; while (q.length) { const i = q.pop(), x = i % w; for (const [j, ok] of [[i - 1, x > 0], [i + 1, x < w - 1], [i - w, i >= w], [i + w, i < w * h - w]]) { if (!ok || id[j] < 0) continue; if (id[j] !== k) { if (id[j] > 0) n[id[j]] = (n[id[j]] || 0) + 1; } else if (!seen[j]) { seen[j] = 1; q.push(j); c.push(j); } } } if (c.length > (k === 12 ? 11 : k === 14 ? 0 : 2)) continue; const b = Object.keys(n).sort((a, b) => n[b] - n[a])[0]; if (b) for (const i of c) id[i] = +b; } }
  const build = p => BIG.has(p.id) ? 'b' : 'n';
  /* the Sponges light themselves: clean rings of light, the way a neon sign does it */
  const halos = {}; function halo(r, col, soft) { const k = r + col + soft; if (halos[k]) return halos[k]; const c = cv(r * 2, r * 2), x = c.getContext('2d'), h = hex(col).join(','); for (const [q, a] of [[1, .16], [.74, .22], [.5, .30]]) { const R = r * q; x.fillStyle = `rgba(${h},${a * soft})`; for (let y = -Math.floor(R); y < R; y++) { const w = Math.round(Math.sqrt(Math.max(0, R * R - (y + .5) * (y + .5)))); x.fillRect(r - w, r + y, w * 2, 1); } } return halos[k] = c; }
  const auras = new WeakMap(); function aura(c) { let o = auras.get(c); if (o) return o; const w = c.width + 6, h = c.height + 6, s = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, q = cv(w, h), x = q.getContext('2d'), im = x.createImageData(w, h); for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { let b = 99; for (let v = -3; v <= 3; v++) for (let u = -3; u <= 3; u++) { const X = i - 3 + u, Y = y - 3 + v; if (X < 0 || Y < 0 || X >= c.width || Y >= c.height || !s[(Y * c.width + X) * 4 + 3]) continue; b = Math.min(b, u * u + v * v); } if (b > 9 || !b) continue; const k = (y * w + i) * 4; im.data[k] = 205; im.data[k + 1] = 255; im.data[k + 2] = 70; im.data[k + 3] = b <= 2 ? 215 : b <= 5 ? 105 : 45; } x.putImageData(im, 0, 0); auras.set(c, q); return q; }
  /* dir8: which way someone faces, from a heading in the field (0 is toward centre field, clockwise) */
  const dir8 = a => ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8, FLIP = [0, 7, 6, 5, 4, 3, 2, 1];
  function man(x, sheet, p, home, fr, dir, X, Y, o = {}) {
    const S = SPR[sheet], left = o.flip !== undefined ? o.flip : p.t === 'L', d = dir == null ? '' : left ? FLIP[dir] : dir, glow = p.tm === 'SOS', t = o.t || 0, g = glow && (t * 2.2 + (p.n || 0) * .37) % 1 < .5; X = Math.round(X); Y = Math.round(Y);
    if (!o.nosh) { x.fillStyle = 'rgba(8,12,34,.30)'; const w = sheet === 'far' ? 5 : 10, h = sheet === 'far' ? 2 : 3; x.fillRect(X - w, Y - h + 1, w * 2, h * 2 - 1); x.fillRect(X - w + 1, Y - h, w * 2 - 2, h * 2 + 1); }
    const c = sprite(sheet, (p.tm === '_' ? '' : build(p)) + fr + d, p, home, left), ax = left ? S.w - S.ax : S.ax; if (glow) { x.globalAlpha = g ? 1 : .72; x.drawImage(aura(c), X - ax - 3, Y - S.ay - 3); x.globalAlpha = 1; } x.drawImage(c, X - ax, Y - S.ay);
  }

  /* ---------- ballparks ---------- */
  const rnd = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const nz = (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(rnd(i, j), rnd(i + 1, j), u), lerp(rnd(i, j + 1), rnd(i + 1, j + 1), u), v); };
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const LOOK = {
    MBM: { g: ['#3f8a52', '#36794a'], pat: 'rad', dirt: '#b98a5c', wall: '#27406b', cap: '#ff9d3c', seat: '#41557c', out: 'sea' },
    PSM: { g: ['#5a9e4a', '#4c8c42'], pat: 'stripe', dirt: '#cf9a62', wall: '#8f2430', cap: '#ffc861', seat: '#6a3a40', out: 'dune' },
    LOM: { g: ['#4c9650', '#418548'], pat: 'check', dirt: '#b87f58', wall: '#1b2a4a', cap: '#e8542a', seat: '#3a4664', out: 'pad' },
    NPT: { g: ['#3f9a5a', '#358a50'], pat: 'wave', dirt: '#c08a58', wall: '#0c4a4e', cap: '#b4e04c', seat: '#2c6266', out: 'bay' },
    SOS: { g: ['#55a03c', '#4a9036'], pat: 'atom', dirt: '#a88a62', wall: '#2b2350', cap: '#c8ff2e', seat: '#463c70', out: 'dome' },
    CBC: { g: ['#4fa262', '#439256'], pat: 'diag', dirt: '#cc8a62', wall: '#0f7f86', cap: '#ff8f96', seat: '#a8505c', out: 'flower' }
  };
  const FANS = ['#f4f1e6', '#e8c9a0', '#c98d62', '#8d5b3b', '#d8483c', '#3a6ab0', '#f2c43c', '#5a5f78'];
  const grade = { day: c => c, sunset: c => mul(mix(c, [255, 138, 84], .16), [1.02, .93, .92]), night: c => mul(mix(c, [30, 40, 100], .20), [.80, .85, .98]) };
  const inside = (pk, x, y) => { const r = Math.hypot(x, y), a = Math.atan2(x, y) / (Math.PI / 180); if (Math.abs(a) <= 45) return r < C.fenceAt(pk, a).d; if (y > 0) return Math.abs(x) - y < 62 && r < C.fenceAt(pk, clamp(a, -45, 45)).d + 4; return r < 60; };
  /* paints one view of a park. px per foot S; the world window is x0..x1, y0..y1 */
  function park(t, tm, S, x0, x1, y0, y1, big) {
    const pk = C.PARKS[t], K = LOOK[t], W = Math.ceil((x1 - x0) * S), H = Math.ceil((y1 - y0) * S), c = cv(W, H), x = c.getContext('2d'), im = x.createImageData(W, H), d = im.data, G = grade[tm], fans = [], cl = TEAMS[t].c;
    const g0 = hex(K.g[0]), g1 = hex(K.g[1]), g2 = mul(g0, 1.09), dirt = hex(K.dirt), dirtD = mul(dirt, .88), dirtL = mix(dirt, [255, 236, 200], .22), wall = hex(K.wall), cap = hex(K.cap), white = [246, 246, 240], seat = hex(K.seat), track = mix(dirt, [120, 80, 50], .18);
    const ads = [mul(wall, 1.0), mix(wall, cap, .5), mul(wall, 1.25), hex(cl.main), mix(wall, [255, 255, 255], .14), hex(cl.dark)];
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const X = x0 + (i + .5) / S, Y = y1 - (j + .5) / S, r = Math.hypot(X, Y), a = Math.atan2(X, Y) * 57.2958, fa = clamp(a, -45, 45), F = C.fenceAt(pk, fa), b = BAY[(j & 3) * 4 + (i & 3)] / 16; let q;
      if (inside(pk, X, Y)) {
        const dm = Math.hypot(X, Y - 60.5), sq = Math.abs(X) + Math.abs(Y - 63.6), fair = Math.abs(X) < Y + .5; let base = 99; for (let k = 0; k < 4; k++) base = Math.min(base, Math.hypot(X - C.BASE[k][0], Y - C.BASE[k][1]));
        const isDirt = (dm < 95 && Math.abs(X) < Y + 9 && sq > 58) || base < 13 || dm < 9 || (sq < 71 && sq > 58 && Y < 66), trk = F.d - r < 15 && Y > 0 || (Y > 0 && Math.abs(X) - Y > 50) || (Y <= 0 && r > 46);
        if (isDirt) { const n = nz(X * .35, Y * .35) + (b - .5) * .35; q = n > .66 ? dirtL : n < .33 ? dirtD : dirt; if (dm < 9 && dm > 7.6) q = dirtD; }
        else if (trk) { const n = nz(X * .2, Y * .2) + (b - .5) * .4; q = n > .55 ? track : mul(track, .93); }
        else {
          let s; switch (K.pat) { case 'stripe': s = Math.floor((X + 500) / 22) & 1; break; case 'check': s = (Math.floor((X + Y + 900) / 26) + Math.floor((X - Y + 900) / 26)) & 1; break; case 'rad': s = Math.floor((a + 180) / 7.5) & 1; break; case 'wave': s = Math.floor((Y + 500 + 7 * Math.sin(X / 17)) / 20) & 1; break; case 'atom': { const cx = Math.hypot(X, Y - 200); s = Math.floor(cx / 21) & 1; break; } default: s = Math.floor((X + Y + 900) / 25) & 1; }
          const n = nz(X * .5, Y * .5) + (b - .5) * .5; q = s ? g0 : g1; if (n > .86) q = s ? g2 : g0; else if (n < .12) q = s ? g1 : mul(g1, .95); if (big && rnd(i, j) > .985) q = mul(q, .9);
          if (dm > 95 && dm < 95 + 1.2 / S && Math.abs(X) < Y) q = mul(g1, .9);
        }
        const L = .75 / S; if (Y > 1 && Math.abs(Math.abs(X) - Y) < Math.max(.42, L) && r > (big ? 9 : 7)) q = white;
        if (big) { const bx = Math.abs(X), by = Math.abs(Y); /* the plate and the boxes are drawn larger than life so you can read the pitch */ if (0) q = white; }
      } else {
        const hW = F.h * .95, inF = Y > 0 && inside(pk, X, Y - hW);
        if (inF) { const p = (r > 0 ? Math.floor((a + 90) * 1.05 * (F.d / 330)) : 0), up = !inside(pk, X, Y - hW + 1.6 / S); if (up) q = cap; else { q = ads[((p / 9 | 0) * 7 + 3) % 6]; const m = p % 9; if (m === 0) q = mul(q, .75); else if (m > 1 && m < 8 && inside(pk, X, Y - hW * .62) && !inside(pk, X, Y - hW * .36) && rnd(p, 7) > .35) q = mix(q, white, .72); } }
        else if (Y > 0 && Math.abs(a) < 45) { q = beyond(K.out, X, Y, r - F.d, a, i, j, b, tm); if (Array.isArray(q) && q.fan) fans.push([i, j]); }
        else { // stands
          const e = Y > 0 ? Math.abs(X) - Y - 62 : r - 60, row = Math.floor(e * S / 3), sx = Math.floor((Y > 0 ? (X > 0 ? X + Y : X - Y) * .72 : Math.atan2(X, -Y) * 62) * S / 3 + 900); const low = e * S < 3; if (low) q = e * S < 1.5 ? mul(wall, 1.2) : wall; else if (sx % 17 === 0) q = mul(seat, 1.25); else { const v = rnd(sx, row); q = v < .70 ? mix(hex(FANS[(v * 97 | 0) % 8]), seat, .30) : seat; if ((i + j) % 3 === 0) q = mul(q, .8); if (v < .70 && rnd(i, j) > .7) fans.push([i, j]); }
        }
      }
      q = G(q); if (tm === 'night') { const pool = inside(pk, X, Y) ? 1.12 : .72; q = mul(q, pool); } const o = (j * W + i) * 4; d[o] = q[0]; d[o + 1] = q[1]; d[o + 2] = q[2]; d[o + 3] = 255;
    }
    x.putImageData(im, 0, 0); const P = (X, Y) => [(X - x0) * S, (y1 - Y) * S];
    for (const k of [1, 2, 3]) { const [a, b] = P(C.BASE[k][0], C.BASE[k][1]); bag(x, a | 0, b | 0, big ? 5 : 2); } { const [a, b] = P(0, 60.5); x.fillStyle = '#f6f6f0'; x.fillRect(a - (big ? 5 : 1) | 0, b | 0, big ? 10 : 3, big ? 3 : 1); }
    if (big) plate(x, ...P(0, 0)); else { const [a, b] = P(0, 0); x.fillStyle = '#f6f6f0'; x.fillRect((a | 0) - 1, (b | 0) - 1, 3, 2); x.fillRect(a | 0, (b | 0) + 1, 1, 1); features(x, t, tm, P, S, pk); }
    return { c, x0, y1, S, fans, W, H };
  }
  function bag(x, a, b, r) { x.fillStyle = '#c9c4b4'; for (let i = -r; i <= r; i++) { const w = r - Math.abs(i); x.fillRect(a - w, b + i + 1, w * 2 + 1, 1); } x.fillStyle = '#fbfaf2'; for (let i = -r; i <= r; i++) { const w = r - Math.abs(i); x.fillRect(a - w, b + i, w * 2 + 1, 1); } }
  function plate(x, a, b) { a |= 0; b |= 0; x.strokeStyle = '#f2f0e6'; x.fillStyle = '#f2f0e6'; for (const s of [-1, 1]) { const l = s < 0 ? a - 39 : a + 13, w = 26; x.fillRect(l, b - 26, w, 2); x.fillRect(l, b + 18, w, 2); x.fillRect(l, b - 26, 2, 46); x.fillRect(l + w - 2, b - 26, 2, 46); } x.fillStyle = '#a8a496'; for (let i = 0; i < 7; i++) x.fillRect(a - 9 + i + (i > 0 ? 2 : 0), b + 6 + i, 18 - 2 * i - (i > 0 ? 4 : 0), 1); x.fillStyle = '#ffffff'; x.fillRect(a - 9, b - 5, 18, 9); for (let i = 0; i < 9; i++) x.fillRect(a - 9 + i, b + 4 + i, 18 - 2 * i, 1); }
  /* what is over the wall */
  function beyond(k, X, Y, e, a, i, j, b, tm) {
    const n = nz(X * .06, Y * .06), sea = (c1, c2, f) => { const w = Math.sin(Y * .42 + Math.sin(X * .07) * 1.6 + n * 9), m = nz(X * .09 + 40, Y * .3); return w > .90 && m > .52 ? f : w + (b - .5) * .5 > .1 ? c1 : c2; };
    if (k !== 'pad' && k !== 'flower' && e < 26 && Math.abs(Math.abs(a) - 30) < 11) { const row = Math.floor(e / 4.4), sx = Math.floor((a + 90) * 3.1), v = rnd(sx, row); if (row === 0) return [70, 74, 92]; const q = v < .72 ? hex(FANS[(v * 97 | 0) % 8]) : [96, 100, 118]; if ((i + j) % 3 === 0) return mul(q, .8); if (v < .72) q.fan = rnd(i, j) > .6; return q; }
    switch (k) {
      case 'sea': return e < 9 ? (n > .5 ? [186, 170, 138] : [170, 154, 122]) : sea([70, 122, 156], [58, 106, 142], [206, 224, 230]);
      case 'dune': { if (e > 46 + n * 10) return sea([64, 142, 176], [52, 126, 164], [226, 240, 240]); const s = Math.sin(X * .10 + n * 9 + Y * .03); return s > .55 + b * .3 ? [246, 222, 170] : s > -.3 ? [232, 202, 146] : [212, 178, 122]; }
      case 'bay': return e < 8 ? (Math.floor(X / 5) & 1 ? [168, 124, 82] : [150, 108, 70]) : sea([44, 132, 160], [36, 116, 148], [190, 232, 230]);
      case 'dome': return e < 12 ? [206, 190, 150] : e < 17 ? [232, 214, 172] : sea([60, 134, 150], [50, 118, 138], [200, 246, 190]);
      case 'pad': { if (a > 8) { const g = Math.abs(((X + 1000) % 26) - 13) < 1 || Math.abs(((Y + 1000) % 26) - 13) < 1; return g ? [120, 126, 140] : n > .5 ? [156, 160, 170] : [146, 150, 162]; } const f = Math.floor((X * .5 + Y) / 7) % 4; return [[142, 92, 190], [104, 148, 72], [186, 120, 210], [104, 148, 72]][(f + 4) % 4].map(v => v * (.92 + b * .14)); }
      default: { const f = Math.floor((X * .22 + Y) / 6.5); const q = [[255, 92, 108], [92, 160, 84], [255, 196, 64], [92, 160, 84], [255, 138, 72], [92, 160, 84], [250, 244, 236], [92, 160, 84], [226, 92, 178], [92, 160, 84]][((f % 10) + 10) % 10]; return q.map(v => v * (.9 + b * .16)); }
    }
  }
  const disc = (x, X, Y, r, c, ky = 1) => { x.fillStyle = c; if (H.on) { x.beginPath(); x.ellipse(X + .5, Y + .5, r + .4, (r + .4) * ky, 0, 0, 7); x.fill(); return; } for (let j = -r; j <= r; j++) { const w = Math.round(Math.sqrt(Math.max(0, r * r - j * j))); x.fillRect(X - w | 0, Y + j * ky | 0, w * 2 + 1, 1); } };
  const poly = (x, pts, c) => { if (H.on) { x.fillStyle = c; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.closePath(); x.fill(); x.strokeStyle = c; x.lineWidth = .5; x.lineJoin = 'round'; x.stroke(); return; } let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } x.fillStyle = c; for (let y = Math.ceil(y0); y <= y1; y++) { const X = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= y) !== (b[1] <= y)) X.push(a[0] + (y - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); } X.sort((a, b) => a - b); for (let i = 0; i + 1 < X.length; i += 2) x.fillRect(Math.round(X[i]), y, Math.max(1, Math.round(X[i + 1]) - Math.round(X[i])), 1); } };
  function features(x, t, tm, P, S, pk) {
    const g = c => css(grade[tm](hex(c))), at = (a, e) => { const r = C.fenceAt(pk, clamp(a, -45, 45)).d + e; return P(Math.sin(a * Math.PI / 180) * r, Math.cos(a * Math.PI / 180) * r); };
    const palm = (a, e) => { const [X, Y] = at(a, e); if (H.on) { x.lineCap = 'round'; x.strokeStyle = g('#6d4f32'); x.lineWidth = 1.8; x.beginPath(); x.moveTo(X, Y + 1); x.quadraticCurveTo(X + 1.5, Y - 7, X + .5, Y - 13); x.stroke(); for (let k = 0; k < 9; k++) { const t = k / 8, q = -Math.PI * (.02 + .96 * t), L = 8.5 + (k % 2) * 1.5, ex = X + .5 + Math.cos(q) * L, ey = Y - 13 + Math.sin(q) * L * .55 + 3.2; for (const [c, w] of [['#256a3e', 2.6], ['#4aa862', 1.1]]) { x.strokeStyle = g(c); x.lineWidth = w; x.beginPath(); x.moveTo(X + .5, Y - 13); x.quadraticCurveTo(X + .5 + Math.cos(q) * L * .6, Y - 14 + Math.sin(q) * L * .75 - 1.5, ex, ey); x.stroke(); } } return; } x.fillStyle = g('#7a5a3a'); x.fillRect(X, Y - 11, 2, 12); for (const [dx, dy, w] of [[-7, -12, 8], [1, -12, 8], [-5, -15, 6], [2, -15, 6], [-2, -16, 5]]) { x.fillStyle = g('#2f7a48'); x.fillRect(X + dx, Y + dy, w, 2); x.fillStyle = g('#4aa060'); x.fillRect(X + dx + 1, Y + dy, w - 3, 1); } };
    if (t === 'MBM') { // the rock itself, in dead centre
      const [X, Y0] = at(-4, 16), Y = Y0 + 3; poly(x, [[X - 44, Y], [X - 40, Y - 12], [X - 30, Y - 19], [X - 23, Y - 32], [X - 12, Y - 40], [X - 2, Y - 45], [X + 10, Y - 42], [X + 18, Y - 33], [X + 30, Y - 22], [X + 38, Y - 10], [X + 45, Y]], g('#7f8798')); poly(x, [[X + 2, Y], [X + 6, Y - 20], [X + 2, Y - 44], [X + 10, Y - 42], [X + 18, Y - 33], [X + 30, Y - 22], [X + 38, Y - 10], [X + 45, Y]], g('#5d667c')); poly(x, [[X - 30, Y - 18], [X - 23, Y - 32], [X - 12, Y - 40], [X - 16, Y - 28], [X - 24, Y - 14]], g('#a3abba')); for (const [a, b, w] of [[-20, -20, 7], [-8, -30, 5], [-32, -9, 8], [-12, -10, 9], [14, -26, 6], [22, -12, 9], [6, -8, 7]]) { x.fillStyle = g('#4f586e'); x.fillRect(X + a, Y + b, w, 1); x.fillRect(X + a + 2, Y + b + 1, 1, 4); } x.fillStyle = g('#e9eef2'); for (let i = 0; i < 22; i++) x.fillRect(X - 44 + i * 4 + (i & 1), Y - (i % 3), 3, 1); for (const [a, b] of [[-8, -47], [14, -42], [30, -26], [-28, -36]]) { x.fillStyle = g('#ffffff'); x.fillRect(X + a, Y + b, 3, 1); x.fillRect(X + a - 1, Y + b - 1, 1, 1); x.fillRect(X + a + 3, Y + b - 1, 1, 1); }
      for (const [a, e] of [[20, 34], [-24, 40], [12, 48]]) { const [u, v] = at(a, e); x.fillStyle = g('#6a4a32'); x.fillRect(u, v, 6, 2); x.fillStyle = g('#c9a884'); x.fillRect(u + 5, v - 1, 3, 2); } }
    if (t === 'PSM') { for (const a of [-13, 12, -42, 41]) palm(a, 12 + Math.abs(a) * .2); const [X, Y] = at(0, 16); // a giant, unfriendly chowder bowl
      disc(x, X, Y - 9, 17, g('#f2ead6'), .38); disc(x, X, Y - 10, 14, g('#f7dfa6'), .36); poly(x, [[X - 17, Y - 9], [X + 17, Y - 9], [X + 11, Y + 1], [X - 11, Y + 1]], g('#e4d8bc')); poly(x, [[X + 4, Y - 6], [X + 16, Y - 8], [X + 11, Y + 1], [X + 5, Y + 1]], g('#c9b894')); x.fillStyle = g('#c07a3a'); x.fillRect(X - 6, Y - 12, 4, 2); x.fillRect(X + 3, Y - 10, 4, 2); x.fillStyle = g('#5a9a4a'); x.fillRect(X - 1, Y - 13, 2, 1); x.fillStyle = 'rgba(255,255,255,.45)'; for (const [a, b] of [[-7, -20], [-6, -23], [0, -19], [1, -23], [7, -21], [6, -25]]) x.fillRect(X + a, Y + b, 1, 3); }
    if (t === 'NPT') { for (const a of [-14, 13]) palm(a, 7); for (const [a, e, c] of [[-5, 26, '#e8483c'], [6, 34, '#f2c43c'], [-10, 44, '#4a90d0'], [17, 40, '#f4f1e6']]) { const [X, Y] = at(a, e); poly(x, [[X - 7, Y - 2], [X + 8, Y - 2], [X + 5, Y + 3], [X - 5, Y + 3]], g('#f4f1e6')); x.fillStyle = g('#6a4a32'); x.fillRect(X, Y - 15, 1, 13); poly(x, [[X + 1, Y - 15], [X + 8, Y - 4], [X + 1, Y - 4]], g(c)); poly(x, [[X - 1, Y - 13], [X - 1, Y - 4], [X - 5, Y - 4]], g('#ffffff')); } }
    if (t === 'SOS') { for (const s of [-1, 1]) { const [X, Y] = at(s * 7 - 1, 14), r = 15; x.fillStyle = g('#c9cdd2'); x.fillRect(X - r, Y - 9, r * 2 + 1, 12); if (H.on) { const q = x.createLinearGradient(X - r, 0, X + r, 0); q.addColorStop(0, g('#f2f5f6')); q.addColorStop(.35, g('#ffffff')); q.addColorStop(1, g('#8f98a8')); x.fillStyle = q; x.beginPath(); x.arc(X + .5, Y - 9, r + .5, Math.PI, 0); x.fill(); } else for (let j = -r; j <= 0; j++) { const w = Math.round(Math.sqrt(r * r - j * j)); x.fillStyle = g('#dfe3e6'); x.fillRect(X - w, Y - 9 + j, w * 2 + 1, 1); x.fillStyle = g('#b2b8c2'); x.fillRect(X + (w * .35 | 0), Y - 9 + j, w - (w * .35 | 0) + 1, 1); x.fillStyle = g('#ffffff'); x.fillRect(X - (w * .7 | 0), Y - 9 + j, Math.max(1, w * .22 | 0), 1); } x.fillStyle = g('#b2b8c2'); x.fillRect(X + 5, Y - 9, r - 4, 12); x.fillStyle = '#c8ff2e'; x.fillRect(X - 1, Y - 26, 3, 2); x.fillStyle = '#c8ff2e'; x.fillRect(X - r, Y - 9, r * 2 + 1, 1); if (tm !== 'day') { const h = halo(26, '#c8ff2e', .6); x.drawImage(h, X - 26, Y - 42); } } }
    if (t === 'LOM') { const [X, Y] = at(24, 26); x.fillStyle = g('#5a6070'); x.fillRect(X - 14, Y, 30, 4); x.fillStyle = g('#c0443a'); for (let i = 0; i < 9; i++) { x.fillRect(X + 9, Y - 36 + i * 4, 6, 1); x.fillRect(X + 9 + (i & 1) * 3, Y - 36 + i * 4, 1, 4); } x.fillRect(X + 9, Y - 36, 1, 36); x.fillRect(X + 14, Y - 36, 1, 36); features.pad = [X, Y]; for (const a of [-12, -28, -38]) { const [u, v] = at(a, 8); x.fillStyle = g('#7a5a3a'); x.fillRect(u, v - 4, 1, 5); disc(x, u, v - 7, 4, g('#3f7a48')); } }
    if (t === 'CBC') { for (const a of [-34, -15, 14, 33]) { const [X, Y] = at(a, 10); disc(x, X, Y - 5, 5, g('#ff8f96')); disc(x, X, Y - 5, 3, g('#ffd0c4')); disc(x, X, Y - 5, 1, g('#f2c43c')); x.fillStyle = g('#3f8a52'); x.fillRect(X, Y, 1, 4); } const [X, Y] = at(1, 24); x.fillStyle = g('#f4f1e6'); x.fillRect(X - 1, Y - 14, 3, 18); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) poly(x, [[X, Y - 14], [X + a * 13, Y - 14 + b * 10], [X + a * 9, Y - 14 + b * 14]], g('#ffffff')); disc(x, X, Y - 14, 2, g('#ff5f6b')); }
  }
  function setTime(t) { if (t !== time) { time = t; } }
  return { load, text, width, wrap, logo, thing, man, park, halo, disc, poly, dir8, setTime, cv, hex, mix, mul, css, sprite, kit, umpKit, build, H, LOOK, get time() { return time; }, features, get D() { return D; }, get SPR() { return SPR; } };
})();
