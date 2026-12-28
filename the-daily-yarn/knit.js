/* Everything knitted: stitches, letters, pictures and the projects. */
(function (root) {
  'use strict';
  /* ---------- one stitch ---------- */
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const tint = (h, k) => { const c = rgb(h), t = k > 0 ? 255 : 0, a = Math.abs(k); return 'rgb(' + c.map(v => Math.round(v + (t - v) * a)).join(',') + ')'; };
  const tiles = {};
  function tile(col, s) { // a V of two soft legs, drawn once per colour and size
    const k = col + s; if (tiles[k]) return tiles[k];
    const c = document.createElement('canvas'), w = Math.ceil(s), h = Math.ceil(s * 1.32); c.width = w + 2; c.height = h + 2;
    const g = c.getContext('2d'); g.translate(1, 1); g.lineCap = 'round';
    for (const z of [-1, 1]) {
      const x0 = s / 2 + z * s * .33, y0 = s * .20, x1 = s / 2 + z * s * .13, y1 = s * 1.06;
      const leg = (lw, st, dx, dy) => { g.lineWidth = lw; g.strokeStyle = st; g.beginPath(); g.moveTo(x0 + dx, y0 + dy); g.quadraticCurveTo(x0 + dx - z * s * .02, y0 + dy + s * .42, x1 + dx, y1 + dy); g.stroke(); };
      leg(s * .42, tint(col, -.34), 0, s * .03); leg(s * .35, col, 0, 0); if (s > 5) leg(s * .12, tint(col, .26), -s * .06, -s * .02);
    }
    return tiles[k] = c;
  }
  const RISE = .80; // rows sit closer than stitches
  // at(x,y) gives a colour or null; rows run top to bottom
  function draw(g, cols, rows, s, at, ox, oy) { ox = ox || 0; oy = oy || 0; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const c = at(x, y); if (c) g.drawImage(tile(c, s), Math.round(ox + x * s) - 1, Math.round(oy + y * s * RISE) - 1); } }

  /* ---------- letters, five wide and seven tall ---------- */
  const F = { A: '01110100011000111111100011000110001', D: '11110100011000110001100011000111110', E: '11111100001000011110100001000011111', H: '10001100011000111111100011000110001', I: '11111001000010000100001000010011111', L: '10000100001000010000100001000011111', N: '10001110011010110011100011000110001', R: '11110100011000111110101001001010001', T: '11111001000010000100001000010000100', Y: '10001100010101000100001000010000100' };
  const letter = (ch, x, y) => F[ch] && x >= 0 && x < 5 && y >= 0 && y < 7 && F[ch][y * 5 + x] === '1';

  /* ---------- small pictures ---------- */
  const ART = {
    heart: '..##...##..|.####.####.|###########|###########|###########|.#########.|..#######..|...#####...|....###....|.....#.....',
    star: '.....#.....|.....#.....|....###....|...#####...|###########|.#########.|..#######..|..#######..|.####.####.|.##.....##.|#.........#',
    snow: '.....#.....|..#..#..#..|...#.#.#...|.#..###..#.|..#######..|###.###.###|..#######..|.#..###..#.|...#.#.#...|..#..#..#..|.....#.....',
    tree: '.....#.....|....###....|...#####...|....###....|...#####...|..#######..|...#####...|..#######..|.#########.|###########|.....#.....|.....#.....',
    fish: '...####....|..######..#|.########.#|##.########|###########|##########.|.########.#|..######..#|...####....',
    clam: '....###....|..#######..|.##.#.#.##.|##.##.##.##|#.##.#.##.#|#.##.#.##.#|##.#.#.#.##|.##.###.##.|..#######..|....###....',
    purl: '..#.#.#....|...###.....|..#####....|.#######...|.#.###.#...|.#######.#.|.##...####.|.#######.#.|.#######...|.#######...|..#####....|.##...##...',
    house: '.....#.....|....###.##.|...######..|..#######..|.#########.|###########|.##..#..##.|.##..#..##.|.#########.|.###...###.|.###...###.|.###...###.',
    light: '....###....|...#####...|.#..#.#..#.|#...###...#|.#..#.#..#.|...#####...|....###....|....###....|...#####...|...#####...|...#####...|..#######..|###########',
    cup: '..#..#..#..|...#..#....|..#..#..#..|...........|########...|#########..|#######..#.|########.#.|#######.#..|########...|.######....|..####.....',
    boat: '.....#.....|.....##....|.....###...|...#.####..|..##.#####.|.###.######|####.......|.....#.....|###########|.#########.|..#######..',
    anchor: '....###....|....#.#....|....###....|..#######..|.....#.....|.....#.....|#....#....#|##...#...##|.#...#...#.|.##..#..##.|..#######..|....###....',
    goat: '##.........|.#.##......|.####......|####.....#.|.###.....#.|..#########|...########|...########|...########|...##...##.|...#.....#.|...#.....#.',
    sock: '..#####....|..#####....|...........|..#####....|..#####....|..#####....|..######...|..########.|...########|....#######|.....#####.',
    cat: '#...#......|##.##......|#####......|#.#.#.....#|#####.....#|.####.....#|..#######.#|..#########|..########.|..########.|..##...##..|..##...##..',
    whale: '...#.#.....|....#....#.|....#...###|..####...#.|.######..#.|########.#.|#.#########|###########|.#########.|..######...',
    key: '.####......|######.....|##..##.....|##..#######|##..#######|######..#.#|.####...#.#',
    moon: '...####....|..####.....|.####......|####...#...|####..###..|####...#...|####.......|.####.....#|..####..##.|...######..',
    sun: '.....#.....|.#...#...#.|..#.###.#..|...#####...|..#######..|#.#######.#|..#######..|...#####...|..#.###.#..|.#...#...#.|.....#.....',
    flower: '...##.##...|..#######..|.##.###.##.|.####.####.|.##.###.##.|..#######..|...##.##...|.....#.....|.##..#..##.|..##.#.##..|....###....',
    shroom: '...#####...|.###.#####.|.#####.###.|####.######|###########|###########|...#####...|....###....|....###....|...#####...',
    bird: '...###.....|..#.###....|########...|..######...|...#######.|...########|...#######.|....#####..|.....#.#...|.....#.#...',
    crown: '#....#....#|##..###..##|###.###.###|###########|###########|##.##.##.##|###########|...........|###########',
    mail: '###########|##.......##|#.#.....#.#|#..#...#..#|#...#.#...#|#....#....#|#.........#|#.........#|###########',
    bee: '..##...##..|.####.####.|..###.###..|...#####...|..#.###.#..|.#########.|..#######..|.#########.|..#######..|...#####...|.....#.....',
    spool: '.#########.|.#########.|...#####...|..#######..|...#####...|..#######..|...#####...|..#######..|...#####...|.#########.|.#########.' };
  Object.keys(ART).forEach(k => { ART[k] = ART[k].split('|'); });
  const art = (k, x, y) => { const a = ART[k]; return a[y] && a[y][x] === '#'; };
  // a picture on its own patch
  function patch(k, ink, bg, s, edge) {
    const a = ART[k], C = 15, R = a.length + 6, c = document.createElement('canvas'); c.width = Math.ceil(C * s) + 2; c.height = Math.ceil(R * s * RISE + s * .5);
    draw(c.getContext('2d'), C, R, s, (x, y) => (x === 0 || y === 0 || x === C - 1 || y === R - 1) ? (edge || ink) : art(k, x - 2, y - 3) ? ink : bg); return c;
  }

  /* ---------- masthead ---------- */
  const COLS = 62, ROWS = 37;
  function masthead(pal, w) {
    const [bg, fg, a, b] = pal, s = w / COLS, c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(ROWS * s * RISE + s * .5);
    const L1 = 'THE DAILY', L2 = 'YARN', at = (x, y) => {
      if (y < 5) return y === 1 ? (x % 4 === 1 ? a : bg) : y === 2 ? (x % 4 === 1 ? bg : a) : y === 3 ? (x % 4 === 1 ? a : bg) : bg;
      if (y > 30) { const q = (x + 2) % 8, r = y - 31, d = Math.abs(q - 3.5) + Math.abs(r - 2.5); return r > 5 ? bg : d < 1.6 ? b : d < 3.2 ? a : bg; }
      const x1 = x - 3, y1 = y - 6; if (y1 >= 0 && y1 < 7 && letter(L1[Math.floor(x1 / 6)], x1 % 6, y1)) return a === bg ? fg : fg;
      const x2 = x - 3, y2 = y - 15, i = Math.floor(x2 / 11); if (x2 >= 0 && y2 >= 0 && y2 < 14 && i < 4 && letter(L2[i], Math.floor((x2 - i * 11) / 2), y2 >> 1)) return fg;
      return bg;
    };
    const g = c.getContext('2d'); g.fillStyle = tint(bg, -.35); g.fillRect(0, 0, c.width, c.height); draw(g, COLS, ROWS, s, at); return c;
  }
  // letter colour, accent, second accent, for each month
  const MONTHS = [['#27517a', '#f4f8fb', '#8fc3e0', '#e0604f'], ['#a92a52', '#fff6f8', '#f5a9bd', '#6b1d45'], ['#2a7448', '#f7fbef', '#b9dc82', '#f2c230'], ['#5f5cab', '#faf7ff', '#f2b9da', '#8fd3bd'], ['#c9506f', '#fff8f6', '#f9d3a0', '#7fbf6a'], ['#1b7f88', '#f2fbfa', '#8fdccb', '#f6b63c'],
    ['#22407e', '#ffffff', '#e5484d', '#9cc3f0'], ['#cc6f14', '#fffaf0', '#ffd46b', '#2f6f7a'], ['#6b4526', '#fdf6ea', '#e0a04a', '#7fa05a'], ['#3f2b57', '#fff5e8', '#f08a24', '#a98bd0'], ['#8f3b1b', '#fff6ea', '#eab04a', '#5e7442'], ['#a01c36', '#fbf8f4', '#2f8f6b', '#f0c04a']];
  const MOTIF = ['snow', 'heart', 'bird', 'flower', 'bee', 'boat', 'star', 'sun', 'key', 'moon', 'house', 'tree'];

  /* ---------- the projects ---------- */
  const el = (x, y, cx, cy, rx, ry) => (x - cx) * (x - cx) / (rx * rx) + (y - cy) * (y - cy) / (ry * ry) <= 1;
  // every shape: columns, rows, where there is wool, where the picture goes, and which rows are ribbed edging
  const SHAPES = {
    square: { c: 25, r: 26, in: () => true, art: [7, 8], rib: y => y < 2 || y > 23 },
    mug: { c: 27, r: 20, in: (x, y) => x < 22 || (el(x, y, 21, 9, 5.6, 5.6) && !el(x, y, 21, 9, 3, 3)), art: [5, 4], rib: y => y < 2 || y > 17 },
    scarf: { c: 17, r: 52, in: (x, y) => (y > 2 && y < 49) || x % 2 === 0, art: [3, 8], again: 22, rib: y => y < 5 || y > 46 },
    hat: { c: 27, r: 30, in: (x, y) => el(x, y, 13, 3, 3.4, 3.2) || (y > 5 && y < 23 && el(x, y, 13, 22, 12.4, 16.6)) || (y >= 23), art: [8, 10], rib: y => y > 23 || y < 6 },
    mitten: { c: 27, r: 34, in: (x, y) => (x < 19 && y > 0 && (y < 10 ? el(x, y, 9, 10, 9.4, 10) : true) && (y > 26 ? x > 1 && x < 17 : true)) || (y > 10 && y < 26 && el(x, y - (x - 20) * -.8, 20, 19, 5.4, 6.4)), art: [4, 7], rib: y => y > 26 },
    sock: { c: 30, r: 36, in: (x, y) => (x < 17 && y < 26) || (y >= 19 && y < 36 && (el(x, y, 21, 27, 8.6, 8.4) || (x < 21 && x > 0 && y < 35))), art: [3, 8], rib: y => y < 5 },
    sweater: { c: 41, r: 36, in: (x, y) => { if (y < 3 && el(x, y, 20, 0, 6, 3.4)) return false; if (x > 9 && x < 31) return true; const k = x < 20 ? 9 - x : x - 31; return y > k * .9 && y < 27 + k * .3; }, art: [15, 12], rib: (y, x) => y > 32 || (y > 24 && (x < 10 || x > 30)) },
    cozy: { c: 31, r: 28, in: (x, y) => el(x, y, 15, 2, 3, 2.6) || (y > 3 && el(x, y, 15, 28, 15.4, 24.4)), art: [10, 12], rib: y => y > 24 || y < 5 },
    pennant: { c: 29, r: 34, in: (x, y) => y < 6 || Math.abs(x - 14) < (34 - y) * .52, art: [9, 7], rib: y => y < 4 },
    pillow: { c: 31, r: 32, in: (x, y) => { const a = Math.abs(x - 15) / 15, b = Math.abs(y - 15.5) / 15.5; return a <= 1 && b <= 1 && !(a > .93 && b > .74) && !(a > .8 && b > .93); }, art: [10, 10], rib: (y, x) => y < 2 || y > 29 || x < 2 || x > 28 },
    blanket: { c: 41, r: 48, in: () => true, art: [4, 5], tile: [22, 20], rib: (y, x) => y < 3 || y > 44 || x < 2 || x > 38 } };
  const PROJECTS = [['A Test Square', 'square', 'heart', 'Everybody starts here. Purl still has hers. It is a coaster now.'], ['Mug Sweater', 'mug', 'cup', 'Your coffee was cold and you did nothing. No longer.'], ['Left Mitten', 'mitten', 'snow', 'A strong start. The right one is a separate commitment.'], ['Night Desk Cap', 'hat', 'moon', 'Keeps ideas in after ten o’clock.'],
    ['Right Mitten', 'mitten', 'tree', 'You came back for it. Do you know how rare that is?'], ['The Lighthouse Pennant', 'pennant', 'light', 'Little Skein has one landmark and it is very proud of it.'], ['Teapot Cozy', 'cozy', 'flower', 'The kettle was not real. The teapot is.'], ['Captain Hank’s Scarf', 'scarf', 'anchor', 'He fell asleep wearing it. He is still wearing it.'],
    ['Goat-Proof Pillow', 'pillow', 'goat', 'It was not goat-proof.'], ['One Odd Sock', 'sock', 'sock', 'A sock with a sock on it. The Dropped Anchor crowd is furious.'], ['Mrs. Gusset’s Cat’s Bed', 'square', 'cat', 'He has inspected it. He will sleep on the box it came in.'], ['Pelican’s Sunday Hat', 'hat', 'fish', 'He tried to eat it twice, so he likes it.'],
    ['The Other Odd Sock', 'sock', 'clam', 'Together at last. They do not match and they do not care.'], ['Editor’s Sweater', 'sweater', 'purl', 'Purl knit herself on it. She says it is about branding.'], ['Beekeeper’s Mitts', 'mitten', 'bee', 'Thick. Very thick. Thank you for making them so thick.'], ['Whale-Watching Scarf', 'scarf', 'whale', 'Long enough for two people, or for one person on the pier.'],
    ['Post Office Pennant', 'pennant', 'mail', 'They still have no stamps with boats, but morale is up.'], ['Mushroom Hat', 'hat', 'shroom', 'Makes the wearer approximately four percent more magical.'], ['Harvest Pillow', 'pillow', 'sun', 'Sit back. The zucchini will be there tomorrow. So much zucchini.'], ['Inga’s Tea Cozy', 'cozy', 'house', 'Sent by rowboat, without a card, exactly the way she likes it.'],
    ['Regatta Sweater', 'sweater', 'boat', 'Third Coziest Town, First Coziest Crew.'], ['The Key to the City', 'square', 'key', 'The city is one street. The key is wool. The honor is real.'], ['Sterling’s Apology Scarf', 'scarf', 'crown', 'He asked for golf clubs on it. He got a crown. It is a compromise.'], ['The Second Big Blanket', 'blanket', 'star', 'For the whole pier, on a cold night, with cocoa. Nobody is allowed to give a speech.']];
  const LATER = ['A Scarf for Nobody in Particular', 'Another Hat, Because Winter', 'Pillow Number Several', 'Charity Mitten', 'A Cozy for the Backup Teapot', 'Socks for the Lighthouse', 'A Sweater With Opinions', 'Pennant for a Small Victory'];
  const LSH = ['scarf', 'hat', 'pillow', 'mitten', 'cozy', 'sock', 'sweater', 'pennant'];
  function project(i) {
    if (i < PROJECTS.length) { const p = PROJECTS[i]; return { name: p[0], shape: p[1], art: p[2], note: p[3], rows: SHAPES[p[1]].r }; }
    const k = i - PROJECTS.length, keys = Object.keys(ART); return { name: LATER[k % 8], shape: LSH[k % 8], art: keys[(k * 7 + 3) % keys.length], note: 'From the endless basket. Somebody out there has cold something, and now they don’t.', rows: SHAPES[LSH[k % 8]].r };
  }
  const BASE = { hay: '#d08a0c', patch: '#2b3f86', ball: '#cf3558', tangle: '#2c8c67', chain: '#7a49a6', slip: '#dd6a2c', unravel: '#2a86ad', gold: '#efcd4a' };
  // wool: one ball per row, bottom row first
  function piece(p, wool, s, ghost) {
    const S = SHAPES[p.shape], c = document.createElement('canvas'), done = wool.length; c.width = Math.ceil(S.c * s) + 2; c.height = Math.ceil(S.r * s * RISE + s * .55);
    const g = c.getContext('2d'), pic = (x, y) => { let [ax, ay] = S.art; if (S.tile) { const [tx, ty] = S.tile; return art(p.art, ((x - ax) % tx + tx) % tx, ((y - ay) % ty + ty) % ty) && x >= ax; } return art(p.art, x - ax, y - ay) || (S.again && art(p.art, x - ax, y - ay - S.again)); };
    draw(g, S.c, S.r, s, (x, y) => {
      if (!S.in(x, y)) return null; const r = S.r - 1 - y;
      if (r >= done) { if (!ghost) return null; return pic(x, y) ? '#c3ccd4' : '#e2e7eb'; }
      const col = BASE[wool[r]] || BASE.gold; if (S.rib(y, x)) return x % 2 ? col : mix(col); return pic(x, y) ? '#fbfaf6' : col;
    }); return c;
  }
  const mixed = {}; const mix = h => mixed[h] || (mixed[h] = '#' + rgb(h).map(v => Math.round(v * .78).toString(16).padStart(2, '0')).join(''));
  root.Knit = { draw, tile, RISE, masthead, MONTHS, MOTIF, ART, art, patch, project, piece, PROJECTS, SHAPES, BASE, tint, COLS, ROWS };
})(window);
