// Edgewise levels. Units are metres: x runs along the level, z is depth (minus is further away), top is the walking height.
// G = thick stone (solid from every side), T = thin slab (you can jump up through it).
(() => {
const GG0 = (L, GG, G) => (...a) => L.world === 4 ? G(...a.slice(0, 5), { h: 4, open: 1, ...a[5] }) : (L.world === 3 ? GG : G)(...a);
const make = f => { const L = { boxes: [], foes: [], coins: [], shards: [], hearts: [], kegs: [], spikes: [], pends: [], checks: [], tips: [], sigils: [], locks: [], under: [], turns: [], arenas: [], screens: [], lamps: [], casts: [] };
  const G = (x, z, w, d, top, o = {}) => { const b = { x, z, w, d, top, h: 12, ...o }; L.boxes.push(b); return b; };
  const T = (x, z, w, d, top, o = {}) => G(x, z, w, d, top, { h: 1, thin: 1, ...o });
  const row = (x0, x1, y, z, n) => { for (let i = 0; i < n; i++) L.coins.push([x0 + (x1 - x0) * i / Math.max(1, n - 1), y, z]); };
  const arc = (x0, x1, y, h, z, n) => { for (let i = 0; i < n; i++) { const t = i / (n - 1); L.coins.push([x0 + (x1 - x0) * t, y + h * 4 * t * (1 - t), z]); } };
  const foe = (k, x, z, y, o = {}) => L.foes.push({ k, x, y, z, ...o });
  // world 2: a screen is a wall that catches light; lamps throw the shadow of each cast onto it; folded, those shadows are solid
  const SC = (x0, x1, y0, y1, z) => L.screens.push({ x0, x1, y0, y1, z }) - 1;
  const LP = (kind, sc, x, y, z, o = {}) => L.lamps.push({ kind, sc, x, y, z, ...o });
  const CA = (sc, x, top, z, w, o = {}) => L.casts.push({ sc, x, top, z, w, h: .7, ...o });
  // world 3: towers rise out of the clouds; bars are spiked walls you cannot cross on the map
  const GG = (x, z, w, d, top, o = {}) => G(x, z, w, d, top, { h: top + 14, open: 1, ...o });
  const BAR = (x, z, w, d, base) => G(x, z, w, d, base + 2.6, { h: 2.6, bar: 1, open: 1 });
  f(L, GG0(L, GG, G), T, row, arc, foe, SC, LP, CA, BAR); return L; };

window.LEVELS = [
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Long Hall', theme: 0, start: [-4, 0, 0], par: 100 });
  G(-10, -4, 22, 8, 0); row(0, 8, 1, 0, 5);
  L.tips.push([-10, 'move'], [7, 'jump']);
  T(4, 9, 4, 4, 0); L.shards.push([6, 1.3, 11]);
  arc(11, 15, 1.2, 1.6, 0, 4);
  G(14, -4, 10, 8, 0); L.kegs.push([20, 0, -2.6], [21.6, 0, -2.6]); foe('minion', 21, 1, 0); L.tips.push([14, 'hit']);
  G(26, -4, 8, 8, 2); L.checks.push([28, 2, -2.8]); L.sigils.push([31.5, 2, 0]); L.tips.push([27, 'fold']);
  G(36, -28, 12, 8, 2); arc(33, 38, 3.4, 1.5, -24, 5); row(40, 46, 3, -24, 4);
  G(50, -30, 20, 14, 2); L.checks.push([51.5, 2, -28.6]); L.tips.push([52, 'wall']);
  G(58, -30, 2, 9, 13); L.sigils.push([55, 2, -20]); L.shards.push([61.5, 3.3, -28.4]);
  row(57, 63, 3, -18.4, 4); foe('minion', 64, -22, 2); foe('minion', 67, -26, 2);
  L.sigils.push([68.4, 2, -23]); L.tips.push([65, 'steps']);
  T(72, -24, 4, 4, 4); T(78, -4, 4, 4, 6); T(84, -34, 4, 4, 8);
  L.coins.push([74, 5.2, -22], [76.5, 7.4, -12], [80, 7.2, -2], [82.5, 9.4, -20], [86, 9.2, -32]);
  G(90, -10, 32, 16, 8); L.checks.push([92, 8, -8.4]); T(93, -32, 4, 4, 12); T(100, -34, 4, 4, 16); L.nine = [102, 17.6, -32]; L.shards.push([95, 13.3, -30]); L.tips.push([91, 'depth']);
  L.arenas.push({ x0: 100, x1: 116, id: 1 });
  foe('minion', 106, -6, 8, { a: 1 }); foe('minion', 111, 3, 8, { a: 1 }); foe('minion', 113, -5, 8, { a: 1 }); foe('warrior', 113, -1, 8, { a: 1 });
  L.kegs.push([102, 8, -8.6], [104, 8, -8.6], [118.6, 8, -8.4]); L.hearts.push([98.5, 9, -2]);
  L.exit = [119, 8, -1];
}),
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Ember Vaults', theme: 1, start: [-4, 0, 0], par: 120, lava: -8 });
  G(-10, -4, 18, 8, 0); row(-1, 6, 1, 0, 4); L.tips.push([-10, 'movers']); L.sigils.push([6, 0, 0]);
  T(11, -2, 4, 4, 0, { mv: { ax: 'z', a: 9, p: 5 } }); T(17, -2, 4, 4, 0, { mv: { ax: 'z', a: 9, p: 5, ph: .5 } });
  arc(9, 23, 1.4, 1.4, 0, 6);
  G(24, -4, 14, 8, 0); L.checks.push([25.5, 0, -2.8]); foe('minion', 34, 0, 0); G(30, -24, 6, 6, 2); foe('mage', 33, -21, 2); L.tips.push([26, 'mage']);
  T(34, 9, 4, 4, 0); L.shards.push([36, 1.3, 11]); L.hearts.push([33, 3, -22.6]);
  G(40, -10, 18, 16, 0); L.spikes.push([44, -10, 2, 9, 0], [48, -3, 2, 9, 0], [52, -10, 2, 9, 0]); L.tips.push([40, 'spikes']);
  row(45, 45, 1, 3, 1); row(49, 49, 1, -7, 1); row(53, 53, 1, 3, 1); foe('minion', 55.5, -5, 0); L.checks.push([56.6, 0, 4.6]); L.sigils.push([56.4, 0, 0]);
  T(60, -4, 4, 6, 1, { cr: 1 }); T(65, -24, 4, 6, 2, { cr: 1 }); T(70, 4, 4, 6, 3, { cr: 1 }); L.tips.push([56, 'crumble']);
  L.coins.push([62, 2.2, -1], [67, 3.2, -21], [72, 4.2, 7]);
  G(76, -6, 24, 10, 3); L.checks.push([78, 3, -4.6]); L.hearts.push([80, 4, -1]);
  L.locks.push({ x0: 85, x1: 151, m: 'flat' }); L.boulder = { at: 91, x: 76, v: 8.1, end: 152, r: 3.1, cp: { x: 88, y: 3, z: 0, flat: true } }; L.tips.push([84, 'boulder']);
  G(102, -4, 12, 8, 3); G(116, -4, 10, 8, 5); G(128, -4, 6, 8, 3); G(136, -4, 14, 8, 3);
  arc(99, 103, 4.2, 1.6, 0, 4); arc(113, 117, 5, 2, 0, 4); row(119, 124, 6, 0, 4); arc(125.5, 129, 6, 1.4, 0, 3); arc(133.5, 137, 4.2, 1.6, 0, 4); row(139, 147, 4, 0, 5);
  T(119, -3, 4, 4, 9); L.shards.push([121, 10.3, -1]);
  G(154, -10, 30, 16, 3); L.checks.push([156, 3, -8.4]); G(162, -10, 2, 8, 13); L.shards.push([165.4, 4.3, -8.4]);
  L.arenas.push({ x0: 160, x1: 178, id: 1 }); foe('warrior', 170, 0, 3, { a: 1 }); foe('minion', 168, 3, 3, { a: 1 }); foe('minion', 174, -6, 3, { a: 1 }); foe('mage', 176, 3, 3, { a: 1 });
  L.kegs.push([158, 3, -8.6], [180, 3, -8.6]); L.hearts.push([157.5, 4, 3]);
  L.exit = [181.4, 3, -1];
}),
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Hanging Stair', theme: 0, start: [-5, 0, 0], par: 110 });
  G(-10, -6, 32, 12, 0); foe('minion', 4, 2, 0); row(-1, 6, 1, 0, 4); L.sigils.push([8, 0, 0]); L.tips.push([-10, 'climb']);
  T(11, -20, 5, 4, 3); T(17, 9, 5, 4, 6); T(23, -28, 5, 4, 9); T(17, -9, 5, 4, 12); T(10, 7, 5, 4, 15);
  L.coins.push([13.5, 4.2, -18], [19.5, 7.2, 11], [25.5, 10.2, -26], [19.5, 13.2, -7], [12.5, 16.2, 9]); T(30, -28, 4, 4, 13); L.shards.push([32, 14.3, -26]);
  G(-8, -12, 14, 14, 18); L.checks.push([4.6, 18, -10.8]); G(-3, -12, 2, 8, 30, { h: 13 }); foe('minion', -5.5, -8, 18); L.shards.push([-6.4, 19.3, -10.4]); L.hearts.push([-6, 19, -3]); L.sigils.push([4.6, 18, -4]);
  T(9, -2, 4, 4, 20, { mv: { ax: 'y', a: 1.5, p: 4 } }); T(15, -26, 4, 4, 23.5); L.coins.push([11, 23.6, 0], [17, 24.8, -24]);
  G(21, -12, 14, 16, 26); L.checks.push([23, 26, -10.6]); foe('warrior', 31, -4, 26); foe('minion', 28, 0, 26); L.sigils.push([32, 26, -4]);
  T(35, -3, 16, 3, 26); L.tips.push([32, 'beam']); L.pends.push({ x: 40, y: 36, z: -1.5, L: 8.4, p: 2.8, ph: 0 }, { x: 46, y: 36, z: -1.5, L: 8.4, p: 2.8, ph: .5 }); row(43, 43, 27, -1.5, 1); row(49, 49, 27, -1.5, 1);
  G(51, -10, 32, 16, 26); L.checks.push([53, 26, -8.4]); T(60, 10, 4, 4, 28); L.shards.push([62, 29.3, 12]);
  L.arenas.push({ x0: 58, x1: 75, id: 1 }); foe('minion', 64, -6, 26, { a: 1 }); foe('minion', 70, 3, 26, { a: 1 }); foe('mage', 73, -7, 26, { a: 1 }); foe('warrior', 71, -2, 26, { a: 1 });
  L.kegs.push([77.5, 26, -8.6], [79, 26, -8.6]); L.exit = [80, 26, -1];
}),
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Furnace Road', theme: 1, start: [-5, 0, 0], par: 120, lava: -8 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); T(14, -3, 5, 6, 0, { mv: { ax: 'x', a: 6, p: 6 } }); row(12, 22, 1.2, 0, 4); G(14, -26, 6, 6, 3); foe('mage', 17, -23, 3); L.shards.push([18.6, 4.3, -24.6]);
  G(28, -14, 22, 20, 0); L.checks.push([29.6, 0, -2]); G(36, -14, 2, 14, 11); G(43, -8, 2, 14, 11); L.tips.push([28, 'maze']); foe('minion', 40, -8, 0); foe('minion', 40.6, 3, 0); foe('minion', 47, -4, 0);
  row(40.5, 40.5, 1, -3, 1); row(47.5, 47.5, 1, 3.6, 1); L.shards.push([47.6, 1.3, 4.6]); L.hearts.push([34, 1, -12]); L.kegs.push([39, 0, -12.6], [41.6, 0, 4.6]); L.checks.push([48.6, 0, -12.6]); L.sigils.push([48.4, 0, -4]);
  T(52, -22, 4, 5, 2, { cr: 1 }); T(58, 6, 4, 5, 4, { cr: 1 }); T(64, -30, 4, 5, 6, { cr: 1 }); T(70, 8, 4, 5, 8, { cr: 1 }); L.coins.push([54, 3.2, -19.5], [60, 5.2, 8.5], [66, 7.2, -27.5], [72, 9.2, 10.5]);
  G(76, -10, 12, 16, 10); L.checks.push([77.6, 10, -8.6]); foe('warrior', 84, -4, 10); L.hearts.push([86.4, 11, 4.4]); T(80, -24, 4, 4, 14); L.shards.push([82, 15.3, -22]);
  T(88, -3, 16, 3, 10); L.pends.push({ x: 92, y: 20, z: -1.5, L: 8.4, p: 2.4, ph: 0 }, { x: 96, y: 20, z: -1.5, L: 8.4, p: 2.4, ph: .25 }, { x: 100, y: 20, z: -1.5, L: 8.4, p: 2.4, ph: .5 });
  G(104, -10, 32, 16, 10); L.checks.push([105.4, 10, -8.4]); L.spikes.push([108, -10, 2, 10, 10]); L.arenas.push({ x0: 112, x1: 130, id: 1 }); L.hearts.push([110.8, 11, 4]);
  foe('warrior', 122, -5, 10, { a: 1 }); foe('warrior', 122, 3, 10, { a: 1 }); foe('mage', 128, -8, 10, { a: 1 }); foe('minion', 118, 0, 10, { a: 1 }); foe('minion', 126, 1, 10, { a: 1 });
  L.exit = [133, 10, -1];
}),
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Hour Sanctum', theme: 2, start: [-5, 0, 0], par: 130 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); L.sigils.push([4.4, 0, 0]);
  T(8, -28, 12, 11, 2); G(14, -28, 2, 7, 14, { h: 13 }); L.sigils.push([12, 2, -19]); row(9, 12, 3, -19, 3); row(15, 18, 3, -18.6, 3); L.shards.push([17.6, 3.3, -26.6]);
  G(22, -22, 22, 6, 2); L.checks.push([23.4, 2, -20.9]); L.tips.push([20, 'blades']);
  L.pends.push({ x: 28, y: 12, z: -19, L: 8.4, p: 2.6, ph: 0 }, { x: 33, y: 12, z: -19, L: 8.4, p: 2.6, ph: .33 }, { x: 38, y: 12, z: -19, L: 8.4, p: 2.6, ph: .66 });
  row(30.5, 30.5, 3, -19, 1); row(35.5, 35.5, 3, -19, 1); L.checks.push([42.6, 2, -20.9]); L.sigils.push([42, 2, -18.6]);
  T(46, 0, 4, 4, 4, { mv: { ax: 'y', a: 1.6, p: 4 } }); T(52, -30, 4, 4, 7, { mv: { ax: 'y', a: 1.6, p: 4, ph: .5 } });
  L.coins.push([48, 6.8, 2], [54, 9.8, -28]);
  G(58, -10, 12, 10, 9); L.checks.push([59.4, 9, -8.6]); foe('mage', 64, -7, 9); foe('minion', 66, -3, 9); L.hearts.push([60.6, 10, -3]);
  G(70, -14, 2, 14, 21); T(68, 1, 12, 3, 9); L.tips.push([64, 'beam']); row(70, 78, 10, 2.5, 5); L.sigils.push([78.4, 9, 2.5]);
  L.pends.push({ x: 74.5, y: 19, z: 2.5, L: 8.4, p: 3, ph: .2 });
  T(82, -28, 6, 6, 10); foe('minion', 86, -25, 10); T(83, 12, 4, 4, 13); L.shards.push([85, 14.3, 14]);
  T(92, -28, 4, 6, 10, { mv: { ax: 'x', a: 3, p: 5 } }); T(101, 4, 4, 6, 10, { cr: 1 }); T(107, -20, 4, 6, 11, { cr: 1 }); L.sigils.push([84, 10, -25]);
  L.coins.push([94, 11.4, -25], [99, 12.6, -10], [103, 11.4, 7], [109, 12.4, -17]);
  G(113, -10, 34, 16, 11); L.checks.push([115, 11, -8.4]); L.shards.push([145, 12.3, -8.6]); L.hearts.push([117, 12, 3]);
  L.arenas.push({ x0: 120, x1: 139, id: 1 }); foe('warrior', 130, -5, 11, { a: 1 }); foe('warrior', 130, 3, 11, { a: 1 }); foe('mage', 137, -8, 11, { a: 1 }); foe('mage', 137, 4, 11, { a: 1 }); foe('minion', 126, 0, 11, { a: 1 });
  L.kegs.push([141, 11, -8.6], [142.6, 11, -8.6]); L.exit = [144, 11, -1];
}),
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Hour King', theme: 2, start: [-20, 0, 0], par: 120 });
  G(-26, -4, 10, 8, 0); G(-16, -10, 32, 20, 0); L.checks.push([-18, 0, -2.8]); L.tips.push([-26, 'king']);
  L.hearts.push([-22, 1, 2.6]); L.locks.push({ x0: -999, x1: 999, m: 'deep' });
  L.king = { x: 9, z: 0, y: 0, x0: -15, x1: 15, z0: -9, z1: 9 };
  for (const [x, z] of [[-8, -7], [6, -7], [-8, 5], [6, 5]]) G(x, z, 2, 2, 5, { h: 5, pil: 1 });
}),
make((L, G, T, row, arc, foe, SC, LP, CA) => {
  Object.assign(L, { name: 'The Gallery of Shades', theme: 3, world: 2, start: [-5, 0, 0], par: 130 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); G(8, -10, 22, 16, 0, { nb: 1 }); L.checks.push([9.6, 0, -8.4]); L.tips.push([8, 'lamp']);
  const a = SC(8, 30, 0, 17, -10); LP('carry', a, 25, 1.2, 3.5, { area: [9, 29, -2.6, 5], hint: [13.6, 2.6], now: 1 }); CA(a, 22, 2.7, -4, 4); row(26, 28.5, 5.6, -3, 3); L.shards.push([10, 7.4, -9]);
  G(32, -10, 12, 16, 8); L.checks.push([33.6, 8, -8.4]); foe('shade', 40, -2, 8); L.tips.push([33, 'shade']); L.hearts.push([42.4, 9, 4]);
  G(46, -10, 26, 16, 8, { nb: 1 }); const b = SC(46, 72, 8, 32, -10); LP('carry', b, 66, 9.2, 2, { area: [47, 71, -2.4, 5], hint: [50, 2.6] }); CA(b, 57, 10.7, -4, 4); CA(b, 62, 12.8, -4, 4); L.checks.push([47.6, 8, -8.4]); L.shards.push([49, 19.4, -9]); L.tips.push([46, 'lampx']);
  L.coins.push([59, 14, -3], [61, 14, -3], [66, 17.6, -3], [68, 17.6, -3]);
  G(74, -10, 34, 16, 20); L.checks.push([75.6, 20, -8.4]); L.arenas.push({ x0: 81, x1: 98, id: 1 }); foe('shade', 88, -3, 20, { a: 1 }); foe('shade', 95, 2, 20, { a: 1 }); foe('minion', 92, -6, 20, { a: 1 }); foe('warrior', 94, 0, 20, { a: 1 });
  G(100.5, -10, 2, 9, 31, { h: 13 }); L.shards.push([104, 21.3, -8.4]); L.hearts.push([79, 21, 4]); L.kegs.push([77.6, 20, -8.6]); L.exit = [105, 20, 1];
}),
make((L, G, T, row, arc, foe, SC, LP, CA) => {
  Object.assign(L, { name: 'The Swinging Lamps', theme: 3, world: 2, start: [-5, 0, 0], par: 130 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); L.sigils.push([4.4, 0, 0]); L.tips.push([-10, 'swing']);
  const a = SC(6, 40, -8, 12, -12); LP('swing', a, 23, 3, 4, { ax: 'x', a: 5, p: 6 }); CA(a, 17, 1.7, -5, 3); CA(a, 23, 2.1, -5, 3); CA(a, 29, 2.6, -5, 3); L.coins.push([12, 2.4, 0], [23, 3, 0], [34, 4, 0]); L.shards.push([23, 7.6, -11]);
  G(40, -4, 14, 8, 2); L.checks.push([41.6, 2, -2.8]); foe('shade', 48, 0, 2); L.sigils.push([52.4, 2, 0]);
  const b = SC(54.5, 72, -4, 20, -12); LP('swing', b, 62.5, 3.2, 1.5, { ax: 'z', a: 3.4, p: 5 }); CA(b, 62.5, 4.8, -5, 4.5); L.tips.push([44, 'grow']); row(60, 65, 9.6, 0, 3);
  G(72, -10, 32, 16, 12, { nb: 1 }); L.checks.push([73.6, 12, -8.4]); L.hearts.push([75, 13, 4]); L.arenas.push({ x0: 78, x1: 97, id: 1 }); foe('shade', 86, 0, 12, { a: 1 }); foe('mage', 95, -7, 12, { a: 1 }); foe('minion', 90, 3, 12, { a: 1 }); foe('shade', 94, 1, 12, { a: 1 });
  const c = SC(80, 104, 12, 30, -10); LP('carry', c, 100, 13.2, -2, { area: [79, 103, -2.4, 5], hint: [83, 3.1] }); CA(c, 95, 14.7, -4, 4); L.checks.push([98.6, 12, 4.6]); L.shards.push([82, 19.4, -9]);
  G(106, -10, 16, 16, 20); T(108, 12, 4, 4, 20); L.shards.push([110, 21.3, 14]); T(114, 17, 4, 4, 24); L.nine = [116, 25.6, 19]; L.kegs.push([108, 20, -8.6]); L.exit = [118, 20, -1];
}),
make((L, G, T, row, arc, foe, SC, LP, CA) => {
  Object.assign(L, { name: 'The Unlit Stair', theme: 3, world: 2, start: [-5, 0, 0], par: 140 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); G(8, -10, 20, 16, 0, { nb: 1 }); L.checks.push([9.6, 0, -8.4]); L.tips.push([7, 'timed']);
  const a = SC(8, 28, 0, 17, -10); LP('timed', a, 14, 1.2, 3, { t: 9 }); CA(a, 20.5, 2.7, -4, 4); L.shards.push([10, 1.3, -6]);
  G(30, -10, 10, 16, 8); L.checks.push([31.6, 8, -8.4]); foe('minion', 36, -2, 8);
  const b = SC(40, 62, 0, 22, -10); LP('timed', b, 37.6, 9.2, 3, { t: 11 }); CA(b, 41.2, 9.2, -4, 1.9); CA(b, 45, 9.6, -4, 1.9); CA(b, 48.8, 9.2, -4, 1.9); L.coins.push([44, 10.4, 0], [51, 11.2, 0], [58, 10.4, 0]); L.shards.push([51, 14.2, 0]);
  G(62, -10, 32, 16, 8, { nb: 1 }); L.checks.push([63.6, 8, -8.4]); L.hearts.push([65, 9, 4]); L.arenas.push({ x0: 68, x1: 84, id: 1 }); foe('shade', 74, 0, 8, { a: 1 }); foe('shade', 80, 3, 8, { a: 1 }); foe('warrior', 78, -4, 8, { a: 1 });
  const c = SC(68, 94, 8, 32, -10); LP('timed', c, 76, 9.2, 3, { t: 13 }); CA(c, 78.8, 10.7, -4, 4); CA(c, 83.4, 12.8, -4, 4, { mv: { ax: 'x', a: 1.1, p: 5 } }); L.checks.push([86, 8, 4.6]);
  G(96, -10, 18, 16, 20); T(99, 13, 4, 4, 24); L.shards.push([101, 25.3, 15]); foe('mage', 108, -6, 20); L.hearts.push([98, 21, -8]); L.exit = [111, 20, -1];
}),
make((L, G, T, row, arc, foe, SC, LP, CA) => {
  Object.assign(L, { name: 'The Puppet Hall', theme: 3, world: 2, start: [-5, 0, 0], par: 150 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); L.sigils.push([4.4, 0, 0]); L.tips.push([-10, 'puppet']);
  const a = SC(6, 30, -8, 12, -12); LP('fixed', a, 18, 3, 4); CA(a, 18, 1.9, -5, 3, { mv: { ax: 'x', a: 3.8, p: 6 } }); row(12, 24, 3, 0, 4); L.shards.push([18, 7, 0]);
  G(30, -10, 26, 16, 1, { nb: 1 }); L.checks.push([31.6, 1, -8.4]); foe('shade', 42, 0, 1); foe('shade', 50, 2, 1); const b = SC(30, 56, 1, 24, -10); LP('carry', b, 53, 2.2, 1, { area: [31, 55, -2.4, 5], hint: [35.6, 3.1] }); CA(b, 47, 3.7, -4, 4); CA(b, 39, 6.2, -4, 2.4); L.shards.push([33, 14.6, 0]); L.spikes.push([34, -10, 2, 11, 1]);
  G(58, -10, 14, 16, 9); L.checks.push([59.6, 9, -8.4]); foe('mage', 69, -6, 9); L.hearts.push([61, 10, 4]); L.sigils.push([70, 9, 0]);
  const c = SC(72, 94, 0, 26, -12); LP('fixed', c, 82, 12, 4); CA(c, 79, 11.4, -5, 2.6, { mv: { ax: 'y', a: 1, p: 4 } }); CA(c, 85, 12.6, -5, 2.6, { mv: { ax: 'y', a: 1, p: 4, ph: .5 } }); L.coins.push([76, 13.6, 0], [87.6, 15.8, 0]);
  G(94, -10, 38, 16, 13); L.checks.push([95.6, 13, -8.4]); L.arenas.push({ x0: 102, x1: 122, id: 1 }); foe('shade', 108, 0, 13, { a: 1 }); foe('shade', 114, 3, 13, { a: 1 }); foe('shade', 119, -4, 13, { a: 1 }); foe('warrior', 117, 0, 13, { a: 1 }); foe('mage', 120, -8, 13, { a: 1 });
  L.hearts.push([99, 14, 4]); L.shards.push([129.6, 14.3, -8.4]); G(124.5, -10, 2, 9, 24, { h: 13 }); L.kegs.push([98, 13, -8.6]); L.exit = [129, 13, 1];
}),
make((L, G, T, row, arc, foe, SC, LP, CA) => {
  Object.assign(L, { name: 'The Lamplighter', theme: 3, world: 2, start: [-21, 0, 0], par: 150 });
  G(-26, -4, 8, 8, 0); G(-16, -10, 34, 16, 0, { nb: 1 }); L.checks.push([-19.4, 0, -2.8]); L.hearts.push([-23, 1, 2.6]); L.tips.push([-26, 'lighter']);
  const a = SC(-16, 18, 0, 25, -10); LP('carry', a, 1, 1.2, -2.4, { area: [-14, 16, -2.6, 5] }); CA(a, -4.2, 2.7, -4, 4); CA(a, 6.2, 2.7, -4, 4); CA(a, 1, 4.8, -4, 3.4);
  T(-15, -10, 5, 2.4, 8.5); T(12, -10, 5, 2.4, 8.5); T(-1.5, -10, 5, 2.4, 12.2);
  L.lam = { spots: [[14.5, 8.5], [-12.5, 8.5], [1, 12.2], [-12.5, 8.5]], homes: [1, 13, -11, 14], z: -8.8, hp: 12 };
}),
make((L, G, T, row, arc, foe, SC, LP, CA, BAR) => {
  Object.assign(L, { name: 'The Spires', theme: 4, world: 3, down: 1, cloud: -9, start: [-5, 0, 0], par: 110 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); L.tips.push([-10, 'down']); L.marks = [[4, 0, 0]];
  G(8, -4, 10, 8, 14); L.checks.push([9.6, 14, -2.8]); L.tips.push([9, 'roof']); row(12, 16, 15, 0, 3);
  G(21, -4, 12, 8, 14); foe('minion', 29, 0, 14); G(24, 7, 5, 5, 24); L.shards.push([26.5, 25.3, 9.5]); L.sigils.push([31.4, 14, 0]);
  G(36, -28, 12, 10, 14); L.checks.push([37.6, 14, -26.6]); L.marks.push([46, 14, -23]); T(39, -27, 5, 5, 20); L.shards.push([41.5, 21.3, -24.6]);
  G(50, -28, 10, 10, 30); foe('minion', 57, -23, 30); L.sigils.push([58.4, 30, -21]); row(53, 57, 31, -21, 3);
  G(62, -6, 14, 12, 30); L.checks.push([63.6, 30, -4.6]); BAR(69, -6, 2, 12, 30); L.tips.push([62, 'bar']);
  G(78, -10, 32, 18, 19); L.checks.push([79.6, 19, -8.4]); L.arenas.push({ x0: 85, x1: 102, id: 1 }); foe('minion', 92, 0, 19, { a: 1 }); foe('minion', 97, -5, 19, { a: 1 }); foe('warrior', 98, 2, 19, { a: 1 }); foe('mage', 100, -7, 19, { a: 1 });
  G(104, 10, 5, 5, 34); L.shards.push([106.5, 35.3, 12.5]); L.hearts.push([83, 20, 4]); L.kegs.push([81.6, 19, -8.6]); L.exit = [107, 19, -1];
}),
make((L, G, T, row, arc, foe, SC, LP, CA, BAR) => {
  Object.assign(L, { name: 'The Weathervanes', theme: 4, world: 3, down: 1, cloud: -9, start: [-5, 0, 0], par: 130 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); L.marks = [[4, 0, 0]]; L.tips.push([-10, 'vane']);
  T(9, -2, 4, 4, 11, { mv: { ax: 'z', a: 7, p: 6 } }); T(16, -2, 4, 4, 5, { mv: { ax: 'z', a: 7, p: 6, ph: .5 } });
  G(23, -4, 10, 8, 20); L.checks.push([24.6, 20, -2.8]); row(27, 31, 21, 0, 3);
  G(35, -10, 20, 16, 20); T(35, -10, 20, 16, 27, { roof: 1 }); L.tips.push([34, 'indoors']); foe('minion', 44, -4, 20); foe('warrior', 50, 1, 20); L.shards.push([37, 21.3, -8.4]); L.hearts.push([53, 21, -8]); L.kegs.push([52, 20, 4.6], [53.4, 20, 4.6]);
  G(57, -8, 9, 12, 20); L.checks.push([58.6, 20, -6.6]); L.marks.push([64, 20, -2]);
  T(69, -8, 4, 5, 6, { cr: 1 }); T(75, -2, 4, 5, 33, { cr: 1 }); T(81, -9, 4, 5, 12, { cr: 1 }); T(87, -3, 4, 5, 27, { cr: 1 }); L.coins.push([71, 7.2, -5.5], [77, 34.2, .5], [83, 13.2, -6.5], [89, 28.2, -.5]); T(76, 7, 4, 4, 18); L.shards.push([78, 19.3, 9]);
  G(94, -8, 12, 12, 8); L.checks.push([95.6, 8, -6.6]); foe('mage', 103, -5, 8); L.marks.push([104, 8, -2]);
  G(108, -16, 30, 26, 30); BAR(113, -16, 2, 19, 30); BAR(120, -9, 2, 19, 30); BAR(127, -16, 2, 19, 30); G(142, 4, 5, 5, 6); L.nine = [144.5, 7.6, 6.5]; foe('minion', 117, -4, 30); foe('minion', 124, 0, 30); foe('minion', 131, 4, 30); foe('warrior', 124, -12, 30); L.checks.push([109.6, 30, 8]); L.shards.push([118, 31.3, 7.6]); L.hearts.push([116.4, 31, -14]); row(131, 135, 31, -6, 3); L.exit = [135, 30, -12];
}),
make((L, G, T, row, arc, foe, SC, LP, CA, BAR) => {
  Object.assign(L, { name: 'The Rooftop Run', theme: 4, world: 3, down: 1, cloud: -9, start: [-5, 0, 0], par: 100 });
  G(-10, -6, 24, 12, 0); L.checks.push([4, 0, -4.6]); row(-1, 8, 1, 0, 5); L.tips.push([-10, 'below']); foe('minion', 1, 2, 0); L.locks.push({ x0: 11, x1: 131, m: 'top' });
  L.boulder = { at: 18, x: 5, v: 7.3, end: 133, r: 5.4, top: 1, cp: { x: 14.6, y: 18, z: 0, flat: false, top: true } };
  G(14, -6, 16, 12, 18); G(32, -6, 14, 12, 6); BAR(38, -6, 2, 7, 6); G(49, -6, 12, 12, 26); BAR(55, -1, 2, 7, 26); G(64, -6, 6, 7, 12); G(72, -1, 6, 7, 32); G(81, -6, 16, 12, 10); BAR(86, -6, 2, 7, 10); BAR(92, -1, 2, 7, 10); G(100, -6, 6, 6, 22); G(108, 0, 6, 6, 4); G(116, -6, 15, 12, 28); BAR(122, -6, 2, 7, 28);
  row(18, 28, 19, 0, 5); row(33, 36, 7, 3.4, 3); row(41, 45, 7, 3.4, 3); row(50, 53, 27, -3.6, 3); row(65, 69, 13, -2.6, 3); row(73, 77, 33, 2.6, 3); row(82, 85, 11, 3.6, 3); row(88.6, 91, 11, -3.6, 2); row(117, 121, 29, 3.6, 3);
  L.shards.push([58.6, 27.3, 4.6], [95, 11.3, 4.6]);
  G(136, -10, 30, 18, 16); L.checks.push([138, 16, -8.4]); L.arenas.push({ x0: 142, x1: 158, id: 1 }); foe('warrior', 151, -4, 16, { a: 1 }); foe('warrior', 151, 4, 16, { a: 1 }); foe('mage', 156, -7, 16, { a: 1 }); foe('minion', 148, 0, 16, { a: 1 }); L.hearts.push([140, 17, 4]); G(160, 10, 5, 5, 36); L.shards.push([162.5, 37.3, 12.5]); L.marks = [[162, 16, 5.6]]; L.exit = [163, 16, -1];
}),
make((L, G, T, row, arc, foe, SC, LP, CA, BAR) => {
  Object.assign(L, { name: 'The Paper Keep', theme: 4, world: 3, down: 1, cloud: -9, start: [-5, 0, 0], par: 150 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); L.sigils.push([4.2, 0, 0]); L.tips.push([-10, 'both']);
  G(8, -24, 10, 8, 0); L.marks = [[16, 0, -20]]; G(20, -24, 10, 8, 18); L.checks.push([21.6, 18, -22.6]); L.sigils.push([28.4, 18, -18]); foe('minion', 27, -20, 18);
  G(32, 2, 12, 9, 18); L.marks.push([42, 18, 4]); L.checks.push([33.6, 18, 3.4]); G(35, 13, 5, 5, 30); L.shards.push([37.5, 31.3, 15.5]);
  G(46, 0, 10, 10, 36); L.sigils.push([54.4, 36, 6]); foe('mage', 53, 3, 36);
  T(59, -18, 14, 3, 36); L.pends.push({ x: 63, y: 46, z: -16.5, L: 8.4, p: 2.8, ph: 0 }, { x: 69, y: 46, z: -16.5, L: 8.4, p: 2.8, ph: .5 }); L.tips.push([57, 'beam']);
  G(75, -22, 12, 12, 36); L.checks.push([76.6, 36, -20.6]); L.hearts.push([84, 37, -12]); L.spikes.push([80, -22, 2, 8, 36]); L.shards.push([85.6, 37.3, -20.6]);
  T(90, -18, 5, 5, 10, { mv: { ax: 'x', a: 3, p: 6 } }); L.marks.push([85.4, 36, -15]); G(101, -20, 10, 10, 24); L.sigils.push([109.4, 24, -13]); foe('warrior', 107, -15, 24); L.coins.push([92.5, 11.2, -15.5], [95.5, 11.2, -15.5]);
  T(114, 6, 5, 5, 24, { cr: 1 }); T(122, -30, 5, 5, 26, { cr: 1 }); T(130, 0, 5, 5, 28, { cr: 1 }); L.coins.push([116.5, 25.2, 8.5], [124.5, 27.2, -27.5], [132.5, 29.2, 2.5]);
  G(138, -10, 32, 18, 28); L.checks.push([139.6, 28, -8.4]); L.arenas.push({ x0: 145, x1: 162, id: 1 }); foe('warrior', 154, -4, 28, { a: 1 }); foe('warrior', 154, 3, 28, { a: 1 }); foe('mage', 160, -8, 28, { a: 1 }); foe('mage', 160, 5, 28, { a: 1 }); foe('minion', 150, 0, 28, { a: 1 }); L.hearts.push([143, 29, 5]);
  G(152, -20, 5, 5, 42); L.shards.push([154.5, 43.3, -17.5]); L.kegs.push([141.6, 28, -8.6]); L.exit = [167, 28, -1];
}),
make((L, G, T, row, arc, foe, SC, LP, CA, BAR) => {
  Object.assign(L, { name: 'The Cartographer', theme: 4, world: 3, down: 1, cloud: -9, start: [-23, 0, 0], par: 150 });
  G(-28, -4, 8, 8, 0); G(-18, -15, 38, 30, 0); L.checks.push([-21.4, 0, -2.8]); L.hearts.push([-25, 1, 2.6]); L.tips.push([-28, 'mapper']);
  const K = [[8, -10], [-10, 4], [8, 4], [-10, -10]]; for (const [x, z] of K) G(x, z, 6, 6, 13, { h: 13, open: 1 });
  BAR(5.4, -11, 1.4, 8, 0); BAR(9, 1.2, 5, 1.4, 0); BAR(-3, 3, 1.4, 8, 0); BAR(-9.6, -3.4, 5, 1.4, 0);
  L.carto = { spots: K.map(([x, z]) => [x + 3, 13, z + 3]), hp: 12, x0: -18, x1: 20, z0: -15, z1: 15 };
}),
// world 4: the page turns over. Flat, you can walk on the underside of any floor, and off its edge you fall up
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Underside', theme: 5, world: 4, turn: 1, cloud: -40, start: [-5, 0, 0], par: 90 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); L.sigils.push([4.2, 0, 0]);
  G(9, -4, 28, 8, 0); L.checks.push([10.6, 0, -2.8]); L.turns.push([15, 0, 0]); L.tips.push([8, 'turn']); G(20, -10, 3, 20, 14, { h: 14 }); row(18, 26, -5, 0, 5); L.shards.push([31, -5.3, 0]);
  L.coins.push([38.4, -2, 0], [39.4, 2, 0], [40.4, 6, 0]); L.tips.push([26, 'fallup']);
  G(41, -4, 14, 8, 14); L.checks.push([42.6, 14, -2.8]); foe('minion', 50, 0, 14); L.turns.push([52.6, 14, 0]); L.tips.push([41, 'topside']);
  T(59, -2, 4, 4, 13); T(65, -8, 4, 4, 11.5); T(71, 3, 4, 4, 13.5); L.spikes.push([59, -2, 4, 4, 13], [65, -8, 4, 4, 11.5], [71, 3, 4, 4, 13.5]); L.coins.push([61, 11, 0], [67, 9.5, -6], [73, 11.5, 5]); L.shards.push([67, 7.4, -6]);
  G(78, -10, 34, 16, 14); L.checks.push([79.6, 14, -8.4]); L.arenas.push({ x0: 85, x1: 102, id: 1 }); foe('minion', 92, 0, 14, { a: 1 }); foe('minion', 97, -5, 14, { a: 1 }); foe('warrior', 98, 2, 14, { a: 1 }); L.kegs.push([81.6, 14, -8.6]); L.hearts.push([83, 15, 4]);
  T(80, 10, 4, 4, 18.4); L.shards.push([82, 19.7, 12]); L.exit = [108, 14, -1];
}),
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Hanging Watch', theme: 5, world: 4, turn: 1, cloud: -40, start: [-5, 0, 0], par: 110 });
  G(-10, -4, 18, 8, 0); row(-1, 6, 1, 0, 5); L.tips.push([-10, 'hang']);
  G(12, -8, 28, 14, 0); L.checks.push([13.6, 0, -6.6]); L.turns.push([15.4, 0, 0]); G(23, -14, 3, 24, 14, { h: 14 }); L.under.push([18.4, 2.2, -4]); foe('minion', 33, 0, -4, { u: 1 }); row(27, 31, -5, 0, 3);
  L.coins.push([41.4, -1, 0], [42.4, 4, 0], [43.2, 7.4, 0]); G(43.6, -4, 8, 8, 14); L.coins.push([53, 13, 0], [54, 18, 0], [54.8, 21.4, 0]); G(55, -4, 9, 8, 28); foe('minion', 60, 0, 24, { u: 1 }); L.checks.push([56.6, 28, -2.8]); L.shards.push([66.5, 24, 0]);
  G(70, -10, 30, 16, 20); L.checks.push([71.6, 20, -8.4]); L.arenas.push({ x0: 76, x1: 93, id: 1 }); foe('warrior', 86, 0, 20, { a: 1 }); foe('mage', 91, -7, 20, { a: 1 }); foe('minion', 88, 3, 20, { a: 1 }); foe('minion', 83, -5, 20, { a: 1 }); L.hearts.push([74, 21, 4]); T(74, 9, 4, 4, 24.4); L.shards.push([76, 25.7, 11]);
  L.checks.push([96.4, 20, -8.4]); L.turns.push([97.6, 20, 0]); T(104, -2, 4, 4, 20, { cr: 1 }); T(110, -9, 4, 4, 21.5, { cr: 1 }); T(116, 2, 4, 4, 19.5, { cr: 1 }); L.spikes.push([104, -2, 4, 4, 20], [110, -9, 4, 4, 21.5], [116, 2, 4, 4, 19.5]); L.coins.push([106, 18, 0], [112, 19.5, -7], [118, 17.5, 4]); L.tips.push([95, 'undercrack']);
  G(123, -10, 16, 16, 20); L.checks.push([124.6, 20, -8.4]); L.shards.push([131, 14.6, 0]); L.kegs.push([127, 20, -8.6]); L.exit = [136, 20, -1];
}),
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Long Fall Up', theme: 5, world: 4, turn: 1, cloud: -40, start: [-5, 0, 0], par: 110 });
  G(-10, -4, 16, 8, 0); row(-1, 3, 1, 0, 3); L.turns.push([4, 0, 0]); L.tips.push([-10, 'long']);
  L.coins.push([7.4, 0, 0], [8.4, 5, 0]); G(9, -4, 8, 8, 12); T(1, -2, 4, 4, 27); L.coins.push([6.6, 13, 0], [5, 17, 0], [3.6, 21, 0]); L.nine = [3, 24.4, 0];
  L.coins.push([18.4, 12, 0], [19.4, 17, 0]); G(20, -4, 8, 8, 25); L.checks.push([24, 25, -2.8]); L.under.push([25.2, 1.6, 21]); L.coins.push([18.6, 25, 0], [17.6, 30, 0]); T(31, -2, 4, 4, 34); L.shards.push([33, 31.6, 0]);
  G(8, -4, 9, 8, 39); foe('minion', 11, 0, 35, { u: 1 }); L.checks.push([12, 39, -2.8]); L.coins.push([18.6, 39, 0], [19.6, 44, 0]);
  G(20, -4, 9, 8, 53); L.checks.push([24, 53, -2.8]); L.hearts.push([22, 54, 2]); T(32, 8, 4, 4, 55); L.shards.push([34, 56.3, 10]);
  G(33, -10, 28, 16, 50); L.checks.push([34.6, 50, -8.4]); L.arenas.push({ x0: 39, x1: 54, id: 1 }); foe('warrior', 47, -4, 50, { a: 1 }); foe('warrior', 49, 3, 50, { a: 1 }); foe('mage', 52, -8, 50, { a: 1 }); L.checks.push([56.6, 50, -8.4]); L.turns.push([58.4, 50, 0]);
  T(66, -2, 5, 4, 50, { mv: { ax: 'x', a: 2.6, p: 5 } }); L.spikes.push([63.4, -2, 10.2, 4, 50]); T(77, -2, 5, 4, 50, { mv: { ax: 'y', a: 2, p: 5 } }); L.coins.push([68.5, 47.6, 0], [79.5, 46, 0]);
  G(86, -10, 18, 16, 50); L.checks.push([87.6, 50, -8.4]); L.shards.push([95, 44.6, 0]); L.kegs.push([90, 50, -8.6]); L.exit = [100, 50, -1];
}),
make((L, G, T, row, arc, foe) => {
  Object.assign(L, { name: 'The Two-Faced Keep', theme: 5, world: 4, turn: 1, cloud: -44, start: [-5, 0, 0], par: 130 });
  G(-10, -4, 16, 8, 0); row(-1, 4, 1, 0, 4); L.sigils.push([4.2, 0, 0]); L.tips.push([-10, 'faces']);
  G(9, -6, 66, 12, 0); L.checks.push([10.6, 0, -4.6]); L.turns.push([15, 0, 0]);
  for (const x of [21, 43, 65]) G(x, -13, 3, 24, 14, { h: 14 }); for (const x of [32, 54]) G(x, -13, 3, 24, -4, { h: 14 });
  foe('minion', 28, 0, -4, { u: 1 }); row(25, 30, -5, 0, 3); foe('minion', 38, 0, 0); L.checks.push([27, 0, -4.6], [37, 0, -4.6]); L.shards.push([28.6, 4.4, 0]); row(36, 41, 1, 0, 3);
  foe('minion', 50, 0, -4, { u: 1 }); foe('minion', 47.6, 0, -4, { u: 1 }); L.under.push([39.4, 1.8, -4]); L.checks.push([49, 0, -4.6], [60, 0, -4.6]); foe('warrior', 60, 1, 0); L.spikes.push([51.4, -6, 1.8, 12, 0]); L.hearts.push([57.6, 1, 3]); L.under.push([62, 1.8, -4]); row(66, 72, -5, 0, 4); L.shards.push([71, 1.3, -4]);
  L.coins.push([76.4, -1, 0], [77.4, 4, 0], [78.4, 8, 0]); G(79, -10, 36, 16, 16); L.checks.push([80.6, 16, -8.4]); L.arenas.push({ x0: 87, x1: 106, id: 1 }); foe('warrior', 97, -4, 16, { a: 1 }); foe('warrior', 98, 3, 16, { a: 1 }); foe('mage', 104, -8, 16, { a: 1 }); foe('mage', 104, 4, 16, { a: 1 }); foe('minion', 94, 0, 16, { a: 1 }); L.hearts.push([83, 17, 4]);
  T(82, 10, 4, 4, 20.4); L.shards.push([84, 21.7, 12]); L.kegs.push([82.6, 16, -8.6]); L.exit = [111, 16, -1];
}),
make((L, G) => {
  Object.assign(L, { name: 'The Underking', theme: 5, world: 4, turn: 1, cloud: -40, start: [-24, 0, 0], par: 130 });
  G(-28, -4, 9, 8, 0); G(-18, -6, 36, 12, 0); L.checks.push([-21, 0, -2.8]); L.hearts.push([-25, 1, 2.6]); L.tips.push([-28, 'underking']); L.locks.push({ x0: -16.6, x1: 999, m: 'flat' });
  L.und = { x: 8, top: 0, bot: -4, x0: -18, x1: 18, hp: 18 };
})];
})();
