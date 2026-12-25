// Procedural surface textures. Every surface in the game samples one texture array:
// RGB is a tint multiplier, alpha is height (used for bump lighting).
'use strict';
const TEX = { N: 512, L: {
  plain: 0, stucco: 1, brick: 2, siding: 3, shingle: 4, clay: 5, asphalt: 6, concrete: 7, grass: 8, dirt: 9,
  wood: 10, tile: 11, planks: 12, metal: 13, window: 14, boarded: 15, wall: 16, cloth: 17, rock: 18, bark: 19,
  sign0: 20, sign1: 21, sign2: 22, sign3: 23, shopglass: 24, rust: 25, grunge: 26 } };
// metres covered by one repeat of each layer
TEX.size = []; Object.assign(TEX.size, { 0: 1, 1: 3, 2: 2, 3: 2, 4: 3, 5: 2.6, 6: 6, 7: 4, 8: 5, 9: 6, 10: 2.4, 11: 2, 12: 1.6, 13: 2, 16: 3, 17: .5, 18: 7, 19: 1.4, 25: 2, 26: 1 });
TEX.signs = ['Taqueria Las Palmas', 'Mission Noodle House', 'Citrus Grove Diner', 'Orange Street Pizza', 'Raincross Coffee', 'Big Nine Burgers',
  'Navel Orange Cafe', 'Magnolia Thai', 'Arlington BBQ Pit', 'Flight Line Grill', 'Victoria Bakery', 'Wood Streets Deli', 'Rubidoux Hardware', 'Inland Pawn', 'Arroyo Market', 'Sunrise Liquor'];

function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };

TEX.build = function () {
  const N = TEX.N, M = N - 1, count = 27, data = new Uint8Array(N * N * 4 * count);
  // tileable value noise tables at several scales
  const R = rng(9);
  const table = (cells) => {
    const g = new Float32Array(cells * cells); for (let i = 0; i < g.length; i++) g[i] = R();
    const o = new Float32Array(N * N), s = cells / N;
    for (let y = 0; y < N; y++) { const fy = y * s, y0 = fy | 0, ty = fy - y0, sy = ty * ty * (3 - 2 * ty), y1 = (y0 + 1) % cells;
      for (let x = 0; x < N; x++) { const fx = x * s, x0 = fx | 0, tx = fx - x0, sx = tx * tx * (3 - 2 * tx), x1 = (x0 + 1) % cells;
        o[y * N + x] = lerp(lerp(g[y0 * cells + x0], g[y0 * cells + x1], sx), lerp(g[y1 * cells + x0], g[y1 * cells + x1], sx), sy); } }
    return o; };
  const n4 = table(4), n8 = table(8), n16 = table(16), n32 = table(32), n64 = table(64), n128 = table(128), n256 = table(256);
  const fb = new Float32Array(N * N), fine = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) { fb[i] = n4[i] * .4 + n8[i] * .25 + n16[i] * .17 + n32[i] * .1 + n64[i] * .08; fine[i] = n64[i] * .3 + n128[i] * .35 + n256[i] * .35; }
  const at = (t, x, y) => t[(y & M) * N + (x & M)];
  const layer = (L, f) => { let o = L * N * N * 4, i = 0; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, i++, o += 4) { const c = f(x, y, i); data[o] = clamp(c[0], 0, 1) * 255; data[o + 1] = clamp(c[1], 0, 1) * 255; data[o + 2] = clamp(c[2], 0, 1) * 255; data[o + 3] = clamp(c[3], 0, 1) * 255; } };
  const g = (v, h) => [v, v, v, h], L = TEX.L, hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

  layer(L.plain, (x, y, i) => g(.93 + fine[i] * .07, .5));
  layer(L.stucco, (x, y, i) => { const st = smooth(.62, .85, fb[i]) * .1, dr = at(n64, x, y >> 4) * smooth(.4, .7, n8[i]) * .1; return [.98 - st - dr, .97 - st * 1.05 - dr * 1.05, .95 - st * 1.15 - dr * 1.1, fine[i]]; });
  layer(L.brick, (x, y, i) => { const row = y / 32 | 0, bx = (x + (row & 1) * 32) & M, col = bx / 64 | 0, u = bx % 64, v = y % 32, m = u < 4 || v < 4; const h = hash(row, col), f = fine[i];
    return m ? [.72 + f * .15, .68 + f * .15, .62 + f * .15, .2] : [.74 + h * .26 - f * .16, .72 + h * .22 - f * .16, .7 + h * .2 - f * .14, .75 + f * .2]; });
  layer(L.siding, (x, y, i) => { const v = y % 64, e = v < 5 ? .45 : 1, w = at(n128, x >> 3, y) * .1, st = smooth(.6, .8, fb[i]) * .25; return [e * (.97 - w) - st, e * (.97 - w) - st * 1.05, e * (.95 - w) - st * 1.15, v / 64]; });
  layer(L.shingle, (x, y, i) => { const row = y >> 5, bx = (x + (row & 1) * 21) & M, col = bx / 43 | 0, u = bx % 43, v = y % 32, h = hash(row + 7, col), e = (v < 3 || u < 2) ? .5 : 1; const k = e * (.62 + h * .3 + fine[i] * .2); return g(k, v / 32 * .8 + .1); });
  layer(L.clay, (x, y, i) => { const u = (x % 64) / 64, r = Math.sin(u * Math.PI), v = y % 85, e = v < 6 ? .55 : 1, h = hash(x >> 6, y / 85 | 0); return [e * (.5 + r * .42 + h * .1 - fine[i] * .1), e * (.48 + r * .4 + h * .1 - fine[i] * .1), e * (.46 + r * .4 + h * .08 - fine[i] * .08), r]; });
  layer(L.asphalt, (x, y, i) => { const cr = Math.abs(fb[i] - .5) < .0035 && n8[(i * 3) % (N * N)] > .35 ? .6 : 1, oil = smooth(.6, .95, n8[i]) * .07, f = n256[i] * .24 + n128[i] * .1; return g((.74 + f - oil) * cr, cr < 1 ? 0 : .5 + n256[i] * .5); });
  layer(L.concrete, (x, y, i) => { const j = x % 256 < 4 || y % 256 < 4, cr = Math.abs(fb[i] - .52) < .003 ? .65 : 1, f = fine[i] * .12, st = smooth(.55, .8, n8[i]) * .15; return g((j ? .58 : .9 - f - st) * cr, j ? .1 : .6 + f); });
  layer(L.grass, (x, y, i) => { const s = at(n256, x, y >> 2) * .5 + at(n128, x, y >> 1) * .3 + n16[i] * .2; return [.55 + s * .55, .53 + s * .52, .42 + s * .4, s]; });
  layer(L.dirt, (x, y, i) => { const p = smooth(.72, .8, n64[i]) * .22, f = fb[i] * .3 + fine[i] * .3; return [.6 + f + p, .57 + f + p, .52 + f + p, .3 + p * 2 + fine[i] * .3]; });
  layer(L.wood, (x, y, i) => { const b = x / 64 | 0, oy = hash(b, 3) * N | 0, j = x % 64 < 2 || (y + oy & M) < 3, gr = at(n128, x * 2, (y + oy) >> 4) * .28 + at(n32, x * 3, (y + oy) >> 5) * .2, h = hash(b, 1) * .16; return g(j ? .3 : .62 + gr + h, j ? 0 : .7); });
  layer(L.tile, (x, y, i) => { const j = x % 128 < 5 || y % 128 < 5, h = hash(x >> 7, y >> 7) * .08, d = smooth(.5, .85, fb[i]) * .3; return g((j ? .55 : .94 - h) - d, j ? .1 : .7); });
  layer(L.planks, (x, y, i) => { const b = y / 85 | 0, j = y % 85 < 6, gr = at(n128, x >> 4, y * 2) * .35, nail = ((x & 255) - 20) ** 2 + (y % 85 - 42) ** 2 < 20; return g(j ? .16 : nail ? .3 : .58 + gr + hash(b, 5) * .18, j ? 0 : .7); });
  layer(L.metal, (x, y, i) => { const w = Math.sin(x / 32 * Math.PI * 2) * .5 + .5, r = smooth(.55, .75, fb[i]) * smooth(.3, .7, at(n64, x, y >> 3)); return [lerp(.62 + w * .3, .55, r), lerp(.62 + w * .3, .34, r), lerp(.63 + w * .3, .22, r), w]; });
  layer(L.rust, (x, y, i) => { const r = smooth(.35, .68, fb[i] * .7 + n32[i] * .3); return [lerp(.9, .5 + fine[i] * .2, r), lerp(.9, .29 + fine[i] * .15, r), lerp(.9, .17 + fine[i] * .1, r), .5 + r * .3]; });
  const glass = (x, y, i) => { const s = smooth(-.2, .25, Math.sin((x * .7 + y) / 95 + n8[i])) * .13, d = fb[i] * .1; return [.1 + s + d, .14 + s * 1.15 + d, .17 + s * 1.3 + d, .4]; };
  layer(L.window, (x, y, i) => { const f = x < 26 || x > 485 || y < 26 || y > 485 || Math.abs(x - 256) < 9 || Math.abs(y - 256) < 9; if (f) return g(.86 - fine[i] * .2, .9);
    const a = Math.atan2(y - 130, x - 370), d = Math.hypot(y - 130, x - 370), hole = d < 62 + 34 * Math.abs(Math.sin(a * 3.5)), cr = d < 190 && Math.abs(Math.sin(a * 4.5 + .4)) < .015 * 60 / Math.max(d, 60); return hole ? g(.015, .1) : cr ? g(.6, .5) : glass(x, y, i); });
  layer(L.shopglass, (x, y, i) => { const f = x < 14 || x > 497 || y < 14 || y > 497 || Math.abs(x - 256) < 6; return f ? g(.35, .9) : glass(x, y, i); });
  layer(L.boarded, (x, y, i) => { const yy = y + (x - 256) * .06, b = yy / 102 | 0, v = ((yy % 102) + 102) % 102, gap = v > 86, e = v < 5 || v > 80, gr = at(n128, x >> 4, y * 2) * .3; if (gap) return g(.03, 0); return [(.6 + gr + hash(b, 9) * .15) * (e ? .7 : 1), (.47 + gr * .9 + hash(b, 9) * .12) * (e ? .7 : 1), (.33 + gr * .7 + hash(b, 9) * .1) * (e ? .7 : 1), .8]; });
  layer(L.wall, (x, y, i) => { const st = smooth(.56, .85, fb[i]) * .17, sp = smooth(.86, .9, n32[i] * .6 + n8[i] * .4) * .2; return [.95 - st * .8 - sp, .93 - st - sp, .88 - st * 1.2 - sp, .6 + fine[i] * .15]; });
  layer(L.cloth, (x, y, i) => { const w = ((x >> 3) + (y >> 3) & 1) * .06, d = fb[i] * .35; return g(.98 - w - d, .5); });
  layer(L.rock, (x, y, i) => { const r = Math.abs(fb[i] - .5) * 3, f = fine[i] * .3; return [.55 + r * .4 + f, .52 + r * .38 + f, .48 + r * .36 + f, r + f]; });
  layer(L.bark, (x, y, i) => { const r = at(n64, x, y >> 3) * .5 + at(n128, x, y >> 2) * .3; return g(.35 + r * .75, r * 1.4); });

  // four plain noises in one layer: big blotches, spots, grain, weave (rips, blood, puddles, skin)
  layer(L.grunge, (x, y, i) => [(fb[i] - .5) * 2.5 + .5, (n16[i] * .3 + n32[i] * .4 + n64[i] * .3 - .5) * 1.7 + .5, fine[i], (Math.sin(x * Math.PI / 4) * Math.sin(y * Math.PI / 4) * .5 + .5) * .6 + n256[i] * .4]);

  // shop signs: four per layer
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d', { willReadFrequently: true });
  const pal = [['#8f2a1c', '#f6e3bd'], ['#1d4b46', '#f2d58a'], ['#e9dcc0', '#7c2415'], ['#28324f', '#efe6cf']];
  for (let k = 0; k < 4; k++) {
    for (let j = 0; j < 4; j++) { const [bg, fg] = pal[(j + k) % 4], y = j * 128; c.fillStyle = bg; c.fillRect(0, y, N, 128); c.strokeStyle = fg; c.lineWidth = 5; c.strokeRect(10, y + 10, N - 20, 108); c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle';
      const t = TEX.signs[k * 4 + j]; let s = 60; do { c.font = `800 ${s}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`; s -= 2; } while (c.measureText(t).width > N - 60); c.fillText(t, N / 2, y + 67); }
    const px = c.getImageData(0, 0, N, N).data; layer(L.sign0 + k, (x, y, i) => { const o = ((N - 1 - y) * N + x) * 4, d = 1 - smooth(.5, .8, fb[i]) * .5 - fine[i] * .12; return [px[o] / 255 * d, px[o + 1] / 255 * d, px[o + 2] / 255 * d, .5]; });
  }
  { const e = [], o0 = L.grunge * N * N * 4; for (let i = 0; i < 256; i++) { const v = i / 255; e.push(Math.round((v <= .0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - .055) * 255)); } for (let i = o0; i < data.length; i += 4) { data[i] = e[data[i]]; data[i + 1] = e[data[i + 1]]; data[i + 2] = e[data[i + 2]]; } } // read back as plain numbers
  const t = new THREE.DataArrayTexture(data, N, N, count); t.format = THREE.RGBAFormat; t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
};

// Leaf cards for trees, palms and grass (alpha-tested)
TEX.foliage = function () {
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d'), R = rng(4);
  const cell = (cx, cy, f) => { c.save(); c.beginPath(); c.rect(cx * 512, cy * 512, 512, 512); c.clip(); c.translate(cx * 512, cy * 512); f(); c.restore(); };
  const leaf = (x, y, a, l, w, col) => { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(l * .5, -w, l, 0); c.quadraticCurveTo(l * .5, w, 0, 0); c.fill(); c.restore(); };
  const cluster = (hue, sat, l0, orange) => () => {
    for (let i = 0; i < 26; i++) { const a = R() * 6.28, r = 110 + R() * 90; c.strokeStyle = '#3a2c1c'; c.lineWidth = 3; c.beginPath(); c.moveTo(256, 256); c.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r); c.stroke(); }
    for (let i = 0; i < 620; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * 215, d = i / 620; leaf(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, R() * 6.28, 26 + R() * 18, 8 + R() * 5, `hsl(${hue + R() * 16 - 8},${sat}%,${l0 + d * 17 + R() * 8}%)`); }
    if (orange) for (let i = 0; i < 9; i++) { const a = R() * 6.28, r = 40 + R() * 140, x = 256 + Math.cos(a) * r, y = 256 + Math.sin(a) * r, gr = c.createRadialGradient(x - 6, y - 7, 2, x, y, 21); gr.addColorStop(0, '#ffb35c'); gr.addColorStop(.6, '#e8731a'); gr.addColorStop(1, '#9c430c'); c.fillStyle = gr; c.beginPath(); c.arc(x, y, 20, 0, 7); c.fill(); }
  };
  cell(0, 0, cluster(78, 26, 16, false));
  cell(1, 0, cluster(104, 38, 14, true));
  cell(0, 1, () => { // palm frond, stem along the bottom to the top
    c.strokeStyle = '#6d6a35'; c.lineWidth = 9; c.beginPath(); c.moveTo(256, 512); c.lineTo(256, 40); c.stroke();
    for (let i = 0; i < 74; i++) { const y = 470 - i * 5.9, l = 60 + 175 * Math.sin((i + 6) / 80 * 3.1), s = i & 1 ? 1 : -1; leaf(256, y, s > 0 ? -.55 - i * .004 : Math.PI + .55 + i * .004, l, 7, `hsl(${64 + R() * 18},${30 + R() * 10}%,${22 + R() * 15}%)`); } });
  cell(1, 1, () => { for (let i = 0; i < 95; i++) { const q = (R() + R() + R()) / 1.5 - 1, x = 256 + q * 190, h = (150 + R() * 330) * (1.1 - Math.abs(q) * .75), b = q * 120 + (R() - .5) * 90; c.strokeStyle = `hsl(${42 + R() * 14},${34 + R() * 16}%,${36 + R() * 26}%)`; c.lineWidth = 3 + R() * 4; c.beginPath(); c.moveTo(x, 514); c.quadraticCurveTo(x, 512 - h * .6, x + b, 512 - h); c.stroke(); if (R() < .4) leaf(x + b, 516 - h, -1.6 + b * .004, 44, 7, 'hsl(44,46%,62%)'); } });
  // bleed colour under transparent pixels so edges don't go dark
  const im = c.getImageData(0, 0, 1024, 1024), p = im.data, fill = [[70, 74, 40], [52, 74, 36], [92, 90, 46], [168, 148, 92]];
  for (let y = 0; y < 1024; y++) for (let x = 0; x < 1024; x++) { const o = (y * 1024 + x) * 4; if (p[o + 3] < 8) { const f = fill[(y >> 9) * 2 + (x >> 9)]; p[o] = f[0]; p[o + 1] = f[1]; p[o + 2] = f[2]; } }
  const t = new THREE.DataTexture(new Uint8Array(p.buffer), 1024, 1024, THREE.RGBAFormat); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t;
};
