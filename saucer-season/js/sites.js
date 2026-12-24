// The battlegrounds. Each one is found on the real map near a wanted point, then dressed with cover, vending machines and patrol cars.
'use strict';
const SITES = [
  { id: 'home', name: 'Home', sub: 'Your street', x: 2811, z: 957, r: 5, ship: .62, on: 'road', clear: 9 },
  { id: 'plaza', name: 'Riverside Plaza', sub: 'Magnolia Center', x: 1640, z: 1660, r: 90, ship: 1, clear: 24, cover: 12, pad: 46 },
  { id: 'flabob', name: 'Flabob Airport', sub: 'North of the river', x: -100, z: -2064, r: 0, ship: 1, clear: 26, cover: 9, planes: 7 },
  { id: 'kral', name: 'Municipal Airport', sub: 'KRAL, runway 9/27', x: -3226, z: 1977, r: 0, ship: 1.15, clear: 30, cover: 10, planes: 8 },
  { id: 'park', name: 'Fairmount Park', sub: 'By the lake', x: 2880, z: -2560, r: 120, ship: 1, clear: 24, cover: 9 },
  { id: 'rubidoux', name: 'Mt. Rubidoux', sub: 'The summit cross', x: 1475, z: -1577, r: 0, ship: .85, clear: 20, cover: 8, peak: true },
  { id: 'downtown', name: 'Downtown', sub: 'Festival of Lights', x: 3230, z: -1390, r: 90, ship: 1.05, clear: 22, cover: 13, pad: 40 },
  { id: 'navel', name: 'Parent Navel Orange Tree', sub: 'Magnolia and Arlington', x: 630, z: 2659, r: 70, ship: 1.35, clear: 22, cover: 12 },
];
const Site = {}; for (const s of SITES) Site[s.id] = s;
const HOME = { x: 2784.2, z: 956.8 }; // an apartment block picked for the public copy
const LIGHTS = []; // Festival of Lights bulbs

function findSpot(x, z, r, clear, ok) { let best = null, bs = -1e9; if (!r) return { x, z, b: 30 }; for (let i = 0; i < 700; i++) { const a = i * 2.39996, d = Math.sqrt(i / 700) * r, X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d; if (City.isWater(X, Z) || ok && !ok(X, Z)) continue; const b = City.bldDist(X, Z), s = Math.min(b, clear) * 3 - d * .06 - Math.abs(City.terr(X, Z)) * .6; if (s > bs) { bs = s; best = { x: X, z: Z, b }; } } return best; }
const open = (x, z, m) => !City.isWater(x, z) && City.bldDist(x, z) > m && City.terr(x, z) > -1;

function initSites() {
  for (const s of SITES) {
    if (s.on === 'road') { const r = City.road(HOME.x, HOME.z, 60); s.x = r.px; s.z = r.pz - 33; const q = City.road(s.x, s.z, 40); s.x = q.px; s.z = q.pz; }
    else if (s.peak) { s.x += 24; s.z -= 6; }
    else { const q = findSpot(s.x, s.z, s.r, s.clear); s.x = q.x; s.z = q.z; s.open = q.b; }
    s.y = Math.max(0, City.terr(s.x, s.z)); s.R = 13 * s.ship; Keep.push([s.x, s.z, s.R + (s.id === 'home' ? 0 : 5)]);
  }
  Keep.push([MAP.mount.x, MAP.mount.z, 14]); Keep.push([630, 2659, 8]); Planted.push(['orange', 630, 2659, 1.7]);
  // your house, driveway and truck
  const r = City.road(HOME.x, HOME.z, 60), dx = r.px - HOME.x, dz = r.pz - HOME.z, l = Math.hypot(dx, dz); HOME.ux = dx / l; HOME.uz = dz / l; HOME.road = l; HOME.hw = r.e.hw;
  HOME.B = City.blds.reduce((b, q) => Math.hypot(q.x - HOME.x, q.z - HOME.z) < Math.hypot(b.x - HOME.x, b.z - HOME.z) ? q : b, City.blds[0]);
  HOME.px = HOME.x + HOME.ux * (l - r.e.hw - 3.4); HOME.pz = HOME.z + HOME.uz * (l - r.e.hw - 3.4); // where you stand
  HOME.tx = r.px - HOME.ux * (r.e.hw - 1.5); HOME.tz = r.pz + 9; HOME.trot = 0; Keep.push([HOME.tx, HOME.tz, 7], [HOME.px, HOME.pz, 4]);
  for (const s of SITES) dress(s);
}

function dress(s) {
  const R = rng(s.x * 7 + s.z | 0), items = [], placed = [], put = (kind, rad, r0, r1, n, o = {}) => { for (let k = 0, t = 0; k < n && t < 900; t++) { const a = R() * TAU, d = r0 + R() * (r1 - r0), x = s.x + Math.cos(a) * d, z = s.z + Math.sin(a) * d; if (!open(x, z, rad + .8) || placed.some(p => Math.hypot(p[0] - x, p[1] - z) < p[2] + rad + 2.2) || Math.hypot(x - 630, z - 2659) < 7 || Math.hypot(x - MAP.mount.x, z - MAP.mount.z) < 5 || Math.hypot(x - HOME.px, z - HOME.pz) < 4 || Math.hypot(x - HOME.tx, z - HOME.tz) < 6 || o.noRoad && City.paved(x, z, 1)) continue; placed.push([x, z, rad]); items.push({ kind, x, z, rot: o.rot ? o.rot(a) : R() * TAU, n: k }); k++; } };
  const e = s.R + 6; put('police', 3, e, e + 26, s.id === 'home' ? 2 : 3); put('vend', 1.2, e + 1, e + 24, s.id === 'home' ? 2 : 3);
  if (s.planes) put('plane', 6.5, e + 6, e + 50, s.planes, { rot: () => R() * TAU });
  put('barrier', 1.6, e - 1, e + 20, s.cover || 3, { rot: (a) => -a + Math.PI / 2 }); put('bags', 1.6, e, e + 24, Math.round((s.cover || 2) * .6), { rot: (a) => -a + Math.PI / 2 }); put('tank', 1, e, e + 26, s.id === 'home' ? 2 : 6);
  if (s.id === 'home') items.push({ kind: 'mail', x: HOME.px + 1.6, z: HOME.pz + 3, rot: 0 });
  s.items = items; const byChunk = new Map(); for (const it of items) { const k = City.ck(it.x, it.z); (byChunk.get(k) || byChunk.set(k, []).get(k)).push(it); }
  for (const [k, list] of byChunk) { const [i, j] = k.split(',').map(Number); Sites.push({ x: i * 256 + 128, z: j * 256 + 128, build(g, ob, c) { for (const q of list) placeItem(s, q, g, ob, c); } }); }
  if (s.peak) Sites.push({ x: MAP.mount.x, z: MAP.mount.z, build: summit });
  if (s.id === 'navel') Sites.push({ x: 630, z: 2659, build: navelFence });
  if (s.id === 'downtown') festival();
}
const TANKS = new Map();
function placeItem(s, q, g, ob, c) {
  const y = City.ground(q.x, q.z), id = s.id + q.kind + q.n;
  if (q.kind === 'police') policeCar(c, g, ob, q.x, q.z, q.rot, id).site = s.id;
  else if (q.kind === 'vend') vending(c, g, ob, q.x, q.z, q.rot, id).site = s.id;
  else if (q.kind === 'plane') { g.at(q.x, y, q.z, q.rot); plane(g, hex([0xb8321e, 0x1f4f8a, 0xe0a020, 0x2b6a52][q.n % 4]), hex([0xf0e2c0, 0xe0a020, 0x1c2430, 0xf0e2c0][q.n % 4])); ob(q.x, q.z, q.rot, [[-.6, .6, -3.9, 3.8, y, y + 1.9], [-5.2, 5.2, -1.9, -.4, y + 1.9, y + 2.1]]); }
  else if (q.kind === 'barrier') { barrier(g.at(q.x, y, q.z, q.rot)); ob(q.x, q.z, q.rot, [[-1, 1, -.3, .3, y, y + .95]]); }
  else if (q.kind === 'bags') { g.at(q.x, y, q.z, q.rot); const t = hex(0xb19c70); for (let h = 0; h < 4; h++) for (let k = -2; k <= 2; k++) { const o = k * .56 + (h & 1) * .2 - .1; g.box(o - .28, o + .27, h * .24, h * .24 + .23, -.22, .22, t.map(v => v * (.8 + .3 * hash2(k, h))), L.cloth); } ob(q.x, q.z, q.rot, [[-1.4, 1.4, -.24, .24, y, y + .96]]); }
  else if (q.kind === 'mail') { g.at(q.x, y, q.z, 0); g.box(-.05, .05, 0, 1, -.05, .05, hex(0x7a5434), L.wood); g.box(-.14, .14, 1, 1.3, -.28, .28, hex(0xa8281e), L.plain); ob(q.x, q.z, 0, [[-.1, .1, -.1, .1, y, y + 1]]); }
  else if (q.kind === 'tank') TANKS.set(id, { id, x: q.x, z: q.z, y, site: s.id });
}
function summit(g, ob) { const m = MAP.mount, y = City.terr(m.x, m.z), q = hex(0xd8caa8), w = [.95, .93, .88]; g.at(m.x, y, m.z, 0); g.box(-1.5, 1.5, -1, .7, -1.5, 1.5, q, L.rock, 'b'); g.box(-.3, .3, .7, 9, -.3, .3, w, L.concrete); g.box(-2, 2, 6, 6.6, -.3, .3, w, L.concrete); ob(m.x, m.z, 0, [[-1.5, 1.5, -1.5, 1.5, y - 1, y + 9]]);
  const tx = m.x - 20, tz = m.z + 14, ty = City.terr(tx, tz); g.at(tx, ty, tz, 0); g.box(-2.2, 2.2, -2, 7, -2.2, 2.2, q, L.rock, 'b'); g.lathe(0, 0, [[2.6, 7], [2.3, 8], [1.2, 9.2], [.1, 9.7]], 12, hex(0xb5623c), L.clay); ob(tx, tz, 0, [[-2.2, 2.2, -2.2, 2.2, ty - 2, ty + 9]]);
  const R = rng(77); for (let i = 0; i < 26; i++) { const a = R() * TAU, d = 9 + R() * 34, x = m.x + Math.cos(a) * d, z = m.z + Math.sin(a) * d; if (Math.hypot(x - Site.rubidoux.x, z - Site.rubidoux.z) < Site.rubidoux.R + 3) continue; const k = .5 + R() * 1.2, h = City.terr(x, z); g.at(x, h, z, R() * 6); g.lathe(0, 0, [[k, -.5], [k * .95, k * .5], [k * .5, k * .95], [.01, k * 1.05]], 7, hex(0xb09a7c), L.rock, .8); ob(x, z, 0, [[-k * .8, k * .8, -k * .7, k * .7, h - 1, h + k]]); } }
function navelFence(g, ob) { const f = [.05, .05, .05]; for (let i = 0; i < 4; i++) { g.at(630, City.terr(630, 2659), 2659, i * Math.PI / 2); g.box(-4, 4, 1.3, 1.36, 3.97, 4.03, f, L.metal); g.box(-4, 4, .1, .16, 3.97, 4.03, f, L.metal); for (let x = -4; x <= 4; x += .4) g.box(x - .015, x + .015, 0, 1.5, 3.985, 4.015, f, L.metal, 'tb'); ob(630, 2659, i * Math.PI / 2, [[-4, 4, 3.95, 4.05, 0, 1.4]]); } g.at(632.6, 0, 2664.6, 0); g.box(-.4, .4, 0, .7, -.1, .1, hex(0x9a9284), L.rock); }
// Strings of bulbs on the old hotel and across the downtown streets.
function festival() {
  const cols = [[2.2, .3, .15], [.3, 1.6, .35], [2, 1.2, .25], [.35, .6, 2.2], [1.9, 1.7, 1.3]], R = rng(24), s = Site.downtown;
  for (const B of City.blds) { if (Math.hypot(B.x - s.x, B.z - s.z) > 190) continue; const sp = spec(B), H = sp.H + (sp.pitch ? .05 : .8), hot = B.name === 'Old Mission Hotel'; if (!hot && B.F < 2 && R() < .4) continue; const cs = Math.cos(B.rot), sn = Math.sin(B.rot), c0 = R() * 5 | 0; for (const [ax, az, bx, bz] of [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]]) { const len = ax !== bx ? B.W : B.D, n = Math.floor(len / (hot ? .9 : 1.5)); for (let i = 0; i < n; i++) { const t = i / n, lx = (ax + (bx - ax) * t) * (B.W / 2 + .12), lz = (az + (bz - az) * t) * (B.D / 2 + .12); for (const h of hot ? [H, H * .66, 4.6] : [H]) LIGHTS.push([B.x + lx * cs + lz * sn, h - .15 * Math.sin(t * n * .8) ** 2, B.z - lx * sn + lz * cs, hot ? cols[(i + (h * 3 | 0)) % 5] : cols[(c0 + (i & 1) * 2) % 5]]); } } }
  for (let k = 0; k < 14; k++) { const a = k / 14 * TAU, c = Math.cos(a), n = Math.sin(a); for (let i = 0; i <= 18; i++) { const u = i / 18, r = 19 + u * 23; LIGHTS.push([s.x + c * r, 5.2 - 1.3 * Math.sin(u * Math.PI), s.z + n * r, cols[(i + k) % 5]]); } }
  for (const e of City.edges) { const mx = (e.a.x + e.b.x) / 2, mz = (e.a.z + e.b.z) / 2; if (Math.hypot(mx - s.x, mz - s.z) > 170 || e.len < 24) continue; for (let t = 12; t < e.len - 8; t += 16) for (let i = 0; i <= 14; i++) { const u = i / 14, o = (u - .5) * 2 * (e.hw + 2), k = e.id + (t | 0); LIGHTS.push([e.a.x + e.dx * t - e.dz * o, 6.4 - 1.5 * Math.sin(u * Math.PI), e.a.z + e.dz * t + e.dx * o, cols[(i + k) % 5]]); } }
}

// ---------- route finding on the street graph ----------
const Route = {
  near(x, z) { let b = null, bd = 1e9; for (const n of City.nodes) if (n.e.length) { const d = (n.x - x) ** 2 + (n.z - z) ** 2; if (d < bd && this.main.has(n.id)) { bd = d; b = n; } } return b; },
  init() { const seen = new Set(); let best = new Set(); for (const n of City.nodes) { if (seen.has(n.id) || !n.e.length) continue; const set = new Set([n.id]), st = [n]; while (st.length) { const q = st.pop(); for (const e of q.e) { const o = e.a === q ? e.b : e.a; if (!set.has(o.id)) { set.add(o.id); st.push(o); } } } for (const i of set) seen.add(i); if (set.size > best.size) best = set; } this.main = best; },
  // the street corner to leave the road from: closest one with a clear run to the goal
  door(x, z) { const k = Math.round(x) + ',' + Math.round(z), c = this.dc ||= new Map(); if (c.has(k)) return c.get(k); const l = City.nodes.filter(n => this.main.has(n.id) && Math.hypot(n.x - x, n.z - z) < 1000).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)); const ok = l.find(n => { const d = Math.hypot(n.x - x, n.z - z), m = Math.ceil(d / 5); for (let i = 1; i < m; i++) { const X = lerp(n.x, x, i / m), Z = lerp(n.z, z, i / m); if (City.bldDist(X, Z) < 2.4 || City.isWater(X, Z)) return false; } return true; }) || this.near(x, z); c.set(k, ok); return ok; },
  find(x0, z0, x1, z1) { const a = this.near(x0, z0), b = this.door(x1, z1); if (!a || !b) return []; const N = City.nodes.length, D = new Float64Array(N).fill(1e9), F = new Int32Array(N).fill(-1), done = new Uint8Array(N), h = [[0, a.id]], up = (v) => { h.push(v); let i = h.length - 1; while (i) { const p = i - 1 >> 1; if (h[p][0] <= h[i][0]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } }, pop = () => { const t = h[0], l = h.pop(); if (h.length) { h[0] = l; let i = 0; for (; ;) { let m = i, c = 2 * i + 1; if (c < h.length && h[c][0] < h[m][0]) m = c; if (c + 1 < h.length && h[c + 1][0] < h[m][0]) m = c + 1; if (m === i) break; [h[m], h[i]] = [h[i], h[m]]; i = m; } } return t; }; D[a.id] = 0;
    while (h.length) { const [, i] = pop(); if (done[i]) continue; done[i] = 1; if (i === b.id) break; const n = City.nodes[i]; for (const e of n.e) { const o = e.a === n ? e.b : e.a, d = D[i] + e.len * (e.art ? 1 : 1.35); if (d < D[o.id]) { D[o.id] = d; F[o.id] = i; up([d + Math.hypot(o.x - b.x, o.z - b.z), o.id]); } } }
    const out = [[x1, z1]]; for (let i = b.id; i >= 0; i = F[i]) out.push([City.nodes[i].x, City.nodes[i].z]); return out.reverse(); },
};
