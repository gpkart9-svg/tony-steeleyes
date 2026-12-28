/* Knitting with Sea Cucumbers. The game that nearly ended us, back as a bonus.
   Match the next stitch with the red or the white yarn. A picture appears row by row.
   Purl's nerves fray all the while; good stitches calm her, wrong ones do not. */
(function () {
  'use strict';
  const T = THREE, V3 = (x, y, z) => new T.Vector3(x, y, z), $ = id => document.getElementById(id);
  const SEA = { name: 'Knitting with Sea Cucumbers', sky: '#18a7c9', night: '#0d3a5c', quilt: ['#ffffff', '#ffffff'], pipe: '#0b6f92', toys: ['#ff6f7d', '#ffc02e', '#38b56a'], rule: '' };
  const COLS = 9, ROWS = 10, SX = .205, SZ = .165, KEEP = 30, YARN = ['#fff3e2', '#ee2f3c'];
  // charts read top to bottom, X is red yarn; Purl knits them from the bottom up
  const PANELS = [
    ['a heart', '.........|.XX...XX.|XXXX.XXXX|XXXXXXXXX|XXXXXXXXX|.XXXXXXX.|..XXXXX..|...XXX...|....X....|.........', 'It’s a heart. She meant it.'],
    ['a fish', '.........|....XX...|..XXXXX.X|.XXXXXXXX|XX.XXXXXX|XXXXXXXXX|.XXXXXXXX|..XXXXX.X|....XX...|.........', 'A fish. Purl knows several.'],
    ['a star', '....X....|....X....|...XXX...|XXXXXXXXX|.XXXXXXX.|..XXXXX..|..XXXXX..|.XXX.XXX.|.X.....X.|.........', 'One star. Same as our reviews.'],
    ['a moon', '...XXXX..|..XXX....|.XXX.....|.XX......|.XX......|.XX......|.XXX.....|..XXX...X|...XXXXX.|.........', 'A moon. She heard the other game is doing well.'],
    ['a bunny', '..X...X..|..X...X..|..XX.XX..|..XXXXX..|.XXXXXXX.|.X.XXX.X.|.XXXXXXX.|.XXX.XXX.|..XXXXX..|.........', 'That’s Nod. They’ve been talking.'],
    ['Purl', '..X.X.X..|...XXX...|..XXXXX..|..X.X.X..|..XXXXX..|..X...X..|..XXXXX..|..XXXXX..|...XXX...|.........', 'A self-portrait. No notes.']];
  let K = null, api = null;

  function scenery(root) {
    const g = new T.Group(), sand = new T.MeshStandardMaterial({ color: '#dcae5f', roughness: 1, envMapIntensity: .3 });
    const m = Toys.add(g, new T.SphereGeometry(1, 48, 20), sand, V3(0, -.72, -1.75), [2.3, .80, 1.35]); m.receiveShadow = true;
    const kelp = [], leaf = [new T.MeshStandardMaterial({ color: '#1f8f5a', roughness: .8 }), new T.MeshStandardMaterial({ color: '#36b06d', roughness: .8 })];
    [[-1.35, -2.3, 7], [-1.02, -2.6, 9], [1.12, -2.55, 9], [1.42, -2.2, 6]].forEach(([x, z, n], i) => {
      let at = new T.Group(); at.position.set(x, -.1, z); g.add(at);
      for (let j = 0; j < n; j++) { const l = Toys.add(at, Toys.ball(), leaf[(i + j) % 2], V3((j % 2 ? .05 : -.05), .12, 0), [.085, .17, .03]); l.rotation.z = j % 2 ? -.4 : .4; const nx = new T.Group(); nx.position.y = .2; at.add(nx); kelp.push(at); at = nx; }
    });
    [['#ff8f5a', -.95, -1.35, .12], ['#ffd23f', .98, -1.4, .14], ['#ff6f98', 1.2, -1.65, .10]].forEach(([c, x, z, r]) => { for (let i = 0; i < 6; i++) { const a = i * 1.05; Toys.add(g, Toys.ball(), new T.MeshStandardMaterial({ color: c, roughness: .7 }), V3(x + Math.cos(a) * r, .02 + (i % 3) * .05, z + Math.sin(a) * r), r * .75); } });
    root.add(g); return kelp;
  }

  function start(a) {
    api = a; a.clearStage(); a.dress(SEA); a.go('knit'); const root = a.root, kelp = scenery(root);
    const purl = Toys.build(6, 'flop'); purl.root.position.set(0, .06, -1.55); purl.root.scale.setScalar(1.12); purl.inner.rotation.x = -.12; root.add(purl.root); a.setFig(purl);
    const leg = new T.CapsuleGeometry(.052, .088, 5, 10), mat = new T.MeshPhysicalMaterial({ color: '#d8d8d8', roughness: .95, bumpMap: Toys.wovenTex(), bumpScale: .006, sheen: .3, envMapIntensity: .4 });
    const legs = [-1, 1].map(s => { const im = new T.InstancedMesh(leg, mat, COLS * KEEP); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; im.setColorAt(0, new T.Color('#fff')); im.count = 0; root.add(im); return im; });
    const balls = [-1, 1].map((s, i) => { const b = new T.Group(); b.position.set(s * .86, .20, -1.22); Toys.add(b, Toys.ball(), new T.MeshStandardMaterial({ color: YARN[i ? 1 : 0], roughness: .95 }), null, .17); for (let j = 0; j < 6; j++) { const t = Toys.add(b, new T.TorusGeometry(.165, .018, 6, 28), new T.MeshStandardMaterial({ color: i ? '#c41f2e' : '#e2d3bf', roughness: 1 }), null, null, false); t.rotation.set(j * .7, j * 1.1, 0); } root.add(b); return b; });
    K = { purl, kelp, legs, balls, rows: [], panel: 0, row: 0, col: 0, n: 0, streak: 0, calm: 1, live: false, over: false, slide: 0, t: 0, flash: 0, gain: 0, met: false };
    K.rows.push([]); $('kend').classList.remove('on'); $('kmeter').firstChild.style.width = '100%';
    a.aim({ box: [-1.12, 0, -1.8, 1.12, 1.12, .95], el: .80, top: 122, bot: 268, pad: 12 }, 0);
    $('ksay').textContent = 'Tap the yarn that matches the next stitch.'; queue(); score(); draw();
  }
  const chart = p => PANELS[p % PANELS.length][1].split('|');
  function need(k) { // the k-th stitch from now
    let i = K.row * COLS + K.col + k, p = K.panel; while (i >= ROWS * COLS) { i -= ROWS * COLS; p++; }
    const r = i / COLS | 0, c = i % COLS; return chart(p)[ROWS - 1 - r][r % 2 ? COLS - 1 - c : c] === 'X' ? 1 : 0;
  }
  function queue() { const el = $('kq'); if (!el.children.length) el.innerHTML = '<i></i>'.repeat(7); for (let i = 0; i < 7; i++) el.children[i].className = need(i) ? 'r' : 'w'; }
  const score = () => { $('kscore').textContent = `${K.n} ${K.n === 1 ? 'stitch' : 'stitches'}, best is ${Math.max(K.n, api.S.knit.best)}`; };
  const d0 = new T.Object3D(), col = new T.Color();
  function draw() {
    let n = 0; const total = K.rows.length;
    for (let r = Math.max(0, total - KEEP); r < total; r++) {
      const back = total - 1 - r, z = -.78 + (back - K.slide) * SZ, y = .055 + Math.max(0, .16 - (z + .78) * .30);
      for (const s of K.rows[r]) {
        const x = (s.c - (COLS - 1) / 2) * SX, pop = s.t < 1 ? 1 + Math.sin(s.t * Math.PI) * .7 : 1;
        for (const k of [0, 1]) { d0.position.set(x + (k ? .046 : -.046), y + (pop - 1) * .16, z); d0.rotation.set(-Math.PI / 2, 0, k ? -.42 : .42, 'YXZ'); d0.scale.setScalar(pop); d0.updateMatrix(); K.legs[k].setMatrixAt(n, d0.matrix); K.legs[k].setColorAt(n, col.set(YARN[s.y])); }
        n++;
      }
    }
    for (const l of K.legs) { l.count = n; l.instanceMatrix.needsUpdate = true; if (l.instanceColor) l.instanceColor.needsUpdate = true; }
  }
  function stitch(y) {
    if (!K || K.over) return; const want = need(0), ok = y === want; if (!K.live) { K.live = true; $('ksay').textContent = ''; }
    const c = K.row % 2 ? COLS - 1 - K.col : K.col; K.rows[K.rows.length - 1].push({ c, y, t: 0 }); K.n++;
    K.jab = 1; K.side = y; K.balls[y].userData.v = 9;
    if (ok) { K.streak++; K.calm = Math.min(1, K.calm + .034 + Math.min(.02, K.streak * .0006)); api.sound('knit', K.streak); }
    else { K.streak = 0; K.calm -= .16; K.flash = 1; api.sound('no'); api.buzz(30); $('ksay').textContent = ['Wrong yarn. It stays in the scarf.', 'Purl saw that.', 'That’s one for the seconds bin.'][K.n % 3]; K.sayT = 1.4; }
    if (++K.col === COLS) { K.col = 0; K.rows.push([]); K.slide = 1; if (++K.row === ROWS) { K.row = 0; finish(); } }
    queue(); score();
  }
  function finish() {
    const p = PANELS[K.panel % PANELS.length], S = api.S; K.calm = Math.min(1, K.calm + .5); $('ksay').textContent = p[2]; K.sayT = 4;
    if (K.panel >= S.knit.panels) { S.knit.panels = K.panel + 1; if (K.panel < PANELS.length) { S.buttons += 2; K.gain += 2; } }
    if (!S.own['6flop']) { S.own['6flop'] = 1; K.met = true; }
    K.panel++; api.keep(); api.sound('star', 0); setTimeout(() => api.sound('star', 1), 130); setTimeout(() => api.sound('star', 2), 260); api.confetti(V3(0, .6, -1.0), 34); api.boing(K.purl, .22);
  }
  function lose() { // under stress a real sea cucumber throws its insides at you; ours throws yarn
    K.over = true; K.live = false; const S = api.S, best = K.n > S.knit.best; S.knit.best = Math.max(S.knit.best, K.n); api.keep(); const me = K;
    api.sound('crack'); api.buzz(80); for (let i = 0; i < 46; i++) { const q = Math.random() * 6.28, v = .6 + Math.random() * 2.2; api.spark(V3(0, .9, -1.4), YARN[i % 2], V3(Math.cos(q) * v, 2.6 + Math.random() * 3, Math.sin(q) * v + 1.2), .05 + Math.random() * .06, 2.1, 6.5); }
    K.purl.wink(true); api.boing(K.purl, .4, 900);
    $('kendT').textContent = best && K.n > 1 ? 'New best scarf' : 'Purl lost her yarn'; $('kendP').textContent = `${K.n} stitches${K.gain ? ` and ${K.gain} buttons` : ''}. ` + (K.met ? 'Purl is on your toy shelf now. She insisted.' : 'Some real sea cucumbers fling out their own insides when they panic. Purl only throws yarn.');
    $('kshelf').hidden = !K.met; setTimeout(() => { if (K === me && api.scr() === 'knit') $('kend').classList.add('on'); }, 1000);
  }
  function tick(dt) {
    if (!K) return; K.t += dt; let dirty = false;
    if (K.live) { K.calm -= dt * Math.min(.17, .055 + K.panel * .018); if (K.calm <= 0) { K.calm = 0; lose(); } }
    if (K.slide > 0) { K.slide = Math.max(0, K.slide - dt * 7); dirty = true; }
    for (const r of K.rows.slice(-2)) for (const s of r) if (s.t < 1) { s.t = Math.min(1, s.t + dt * 7); dirty = true; }
    if (dirty) draw();
    const bar = $('kmeter').firstChild; bar.style.width = K.calm * 100 + '%'; bar.className = K.calm < .3 ? 'low' : '';
    K.jab = Math.max(0, (K.jab || 0) - dt * 7); const p = K.purl, j = Math.sin(K.jab * Math.PI), worry = K.live ? Math.max(0, .45 - K.calm) : 0;
    p.needles.forEach((q, i) => { const on = K.side === i; q.rotation.x = -.35 - (on ? j * .5 : 0); q.rotation.z = (i ? -1 : 1) * (.50 + (on ? j * .25 : 0) + Math.sin(K.t * 2 + i) * .03); });
    p.inner.rotation.z = Math.sin(K.t * 1.7) * .04 + Math.sin(K.t * 46) * worry * .10;
    K.balls.forEach((b, i) => { b.userData.v = (b.userData.v || 0) * Math.exp(-dt * 3); b.rotation.x += b.userData.v * dt; });
    K.kelp.forEach((k, i) => k.rotation.z = Math.sin(K.t * 1.1 + i * .35) * .06);
    if (K.sayT) { K.sayT -= dt; if (K.sayT <= 0) { K.sayT = 0; if (!K.over) $('ksay').textContent = ''; } }
    if (Math.random() < dt * 1.1) api.spark(V3((Math.random() - .5) * 2.6, 0, -2 + Math.random() * .8), '#d9f6ff', V3((Math.random() - .5) * .2, .7 + Math.random() * .5, 0), .02 + Math.random() * .035, 2.4, 0);
  }
  window.Knit = { start, stitch, tick, stop() { K = null; }, get k() { return K; }, need: k => need(k || 0), PANELS };
})();
