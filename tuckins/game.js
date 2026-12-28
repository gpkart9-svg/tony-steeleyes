(function () {
  'use strict';
  const T = THREE, E = Engine, $ = id => document.getElementById(id), V3 = (x, y, z) => new T.Vector3(x, y, z);
  const { WORLDS, DAILY } = Board, { CAST, FINISHES } = Toys;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const PER = 12, COST = 6, TILT = -.24;

  /* ---------- saved progress ---------- */
  const KEY = 'tuckins-1', App = window.Native || null; // App: the Android shell, when there is one
  const fresh = { score: {}, best: {}, buttons: 0, own: { '1plush': 1, '2plush': 1, '3plush': 1, '4plush': 1, '5plush': 1 }, equip: { 1: 'plush', 2: 'plush', 3: 'plush', 4: 'plush', 5: 'plush' }, nights: {}, sound: true, knit: { best: 0, panels: 0 } };
  let S = JSON.parse(JSON.stringify(fresh));
  const readSave = () => { let a = null, b = null; try { a = App && JSON.parse(App.load() || 'null'); } catch (e) { } try { b = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } return a || b; };
  { const o = readSave(); if (o) S = Object.assign(S, o); }
  const keep = () => { const j = JSON.stringify(S); try { App && App.save(j); } catch (e) { } try { localStorage.setItem(KEY, j); } catch (e) { } purse(); };
  const purse = () => document.querySelectorAll('[data-purse]').forEach(e => e.textContent = S.buttons);
  const doneCount = () => Object.keys(S.score).length;
  const nextLevel = () => { for (let i = 0; i < LEVELS.length; i++) if (!S.score[i]) return i; return -1; };
  const isOpen = i => { if (S.score[i]) return true; let gaps = 0; for (let k = 0; k < i; k++) if (!S.score[k]) gaps++; return gaps < 3; }; // up to three unsolved levels stay open, so nobody gets walled in
  const tonight = () => { const d = new Date(); return Math.max(1, Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(2026, 11, 24)) / 864e5) + 1); };

  /* ---------- stage ---------- */
  const canvas = $('c');
  let R;
  try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { $('say').textContent = 'Tuckins needs 3D graphics (WebGL), and this browser has it switched off. Try another browser or turn on hardware acceleration.'; return; }
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.LinearToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setClearColor(0, 0);
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, .5, 80);
  scene.environment = Toys.studio(R);
  const sun = new T.DirectionalLight('#fff2e2', 1.15), sky = new T.HemisphereLight('#ffffff', '#ffc9b5', .22), lamp = new T.PointLight('#ffd977', 0, 7, 1.6);
  sun.position.set(-3.4, 8, 3.4); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -4.4, right: 4.4, top: 4.4, bottom: -4.4, near: 1, far: 20 });
  scene.add(sun, sky, lamp);
  const floor = new T.Mesh(new T.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new T.ShadowMaterial({ opacity: .17, color: '#2b1630' })); floor.receiveShadow = true; scene.add(floor);
  const root = new T.Group(); scene.add(root); // whatever is on stage now

  let W = 1, H = 1, dpr = 1, quality = Math.min(devicePixelRatio || 1, 2), shot = null, view = null;
  function size() {
    W = innerWidth || 1; H = innerHeight || 1; dpr = quality;
    R.setPixelRatio(dpr); R.setSize(W, H, false); cam.aspect = W / H;
    if (shot) aim(shot, 0);
  }
  /* Point the camera so a box of the world fills the free part of the screen, whatever the screen's shape. */
  function solveView(s) {
    const pts = [], b = s.box; for (const x of [b[0], b[3]]) for (const y of [b[1], b[4]]) for (const z of [b[2], b[5]]) pts.push(V3(x, y, z));
    const mid = V3((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2), el = s.el, d = V3(0, Math.sin(el), Math.cos(el));
    const free = [W - 2 * (s.pad == null ? 14 : s.pad), H - s.top - s.bot], c = new T.PerspectiveCamera(cam.fov, W / H, .5, 80);
    let lo = 2, hi = 70, box;
    for (let i = 0; i < 26; i++) {
      const D = (lo + hi) / 2; c.position.copy(mid).addScaledVector(d, D); c.lookAt(mid); c.updateMatrixWorld(); c.updateProjectionMatrix();
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      for (const p of pts) { const q = p.clone().project(c), x = (q.x + 1) / 2 * W, y = (1 - q.y) / 2 * H; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      box = [x0, x1, y0, y1]; if (x1 - x0 > free[0] || y1 - y0 > free[1]) lo = D; else hi = D;
    }
    return { mid, d, D: hi, oy: (box[2] + box[3]) / 2 - (s.top + free[1] / 2) };
  }
  function setView(v) { view = v; cam.position.copy(v.mid).addScaledVector(v.d, v.D); cam.lookAt(v.mid); cam.setViewOffset(W, H, 0, v.oy, W, H); cam.updateMatrixWorld(); }
  function aim(s, ms) {
    shot = s; const b = solveView(s), a = view; if (!ms || !a) return setView(b);
    tween(ms, k => setView({ mid: a.mid.clone().lerp(b.mid, k), d: a.d.clone().lerp(b.d, k).normalize(), D: mix(a.D, b.D, k), oy: mix(a.oy, b.oy, k) }), ease.inOut);
  }
  const toScreen = v => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H]; };

  /* ---------- tweens ---------- */
  let anims = [], now = 0, epoch = 0;
  const ease = { lin: t => t, out: t => 1 - (1 - t) ** 3, in: t => t * t, inOut: t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2, slide: t => t < .25 ? t * t * 2.4 : .15 + .85 * (1 - (1 - (t - .25) / .75) ** 1.7), back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, spring: t => 1 - Math.cos(t * 9.5) * Math.exp(-t * 4.6) };
  const tween = (ms, f, e) => new Promise(done => anims.push({ t: 0, ms, f, e: e || ease.out, done }));
  const wait = ms => tween(ms, () => { }, ease.lin);
  function clearStage() { epoch++; anims = []; root.clear(); props = null; parts = []; figs = []; stageFig = null; hideHand(); lamp.intensity = 0; floor.position.y = 0; }

  /* ---------- look and night ---------- */
  let dark = 0;
  function dress(Wd) { const r = document.documentElement.style; r.setProperty('--sky', Wd.sky); r.setProperty('--pipe', Wd.pipe); world = Wd; night(false, true); }
  function night(on, fast) {
    document.body.classList.toggle('night', on); document.body.style.backgroundColor = on ? world.night : ''; Sound.night(on);
    const a = dark, b = on ? 1 : 0, set = k => { dark = k; R.toneMappingExposure = mix(1, .50, k); sun.intensity = mix(1.15, .55, k); sun.color.set('#fff2e2').lerp(new T.Color('#9fb4ff'), k); lamp.intensity = k * 3.4; };
    if (fast) set(b); else tween(900, k => set(mix(a, b, k)), ease.inOut);
  }

  /* ---------- figures ---------- */
  let figs = [], world = WORLDS[0], stageFig = null, parts = [], props = null;
  const figure = (sz, fin) => { const f = Toys.build(sz, fin || S.equip[sz]); f.root.scale.setScalar(f.width); f.inner.rotation.x = TILT; f.sq = 0; return f; };
  function free(f, v) { f.root.scale.setScalar(f.width); f.root.rotation.set(0, 0, 0); f.inner.rotation.set(TILT, 0, 0); f.inner.scale.setScalar(1); f.inner.position.set(0, 0, 0); if (v) f.root.position.copy(v); root.add(f.root); f.home = v ? v.clone() : f.root.position.clone(); }
  function squash(f, k) { f.inner.scale.set(1 + k * .5, 1 - k, 1 + k * .5); }
  const boing = (f, k, ms) => tween(ms || 480, t => squash(f, k * Math.cos(t * 13) * (1 - t) ** 1.6), ease.lin).then(() => squash(f, 0));
  const pocketAt = f => f.root.position.clone().add(V3(0, .30 * f.width, .46 * f.width));

  async function tuckIn(big, small, to) { // the small one hops into the big one's belly and the zipper closes
    const a = small.root.position.clone(), b0 = big.root.position.clone(), s0 = small.width;
    tween(170, k => { big.root.position.lerpVectors(b0, to, k); squash(big, -.12 * Math.sin(k * Math.PI)); });
    Sound.play('pop');
    await tween(270, k => { const b = pocketAt(big); small.root.position.lerpVectors(a, b, k); small.root.position.y += Math.sin(k * Math.PI) * .75; small.root.scale.setScalar(mix(s0, big.width * .40, k * k)); small.inner.rotation.x = TILT - k * .5; small.inner.rotation.z = Math.sin(k * Math.PI) * .5; }, ease.lin);
    root.remove(small.root); big.setGuest(small); big.root.position.copy(to); big.home = to.clone();
    Sound.play('zip', big.size); buzz(18);
    const pz = big.pull.position.x; tween(240, k => { big.pull.position.x = mix(-pz, pz, k); });
    puff(pocketAt(big), 7);
    boing(big, .22, 560); await wait(170);
  }
  function popOut(big) { const g = big.guest; big.setGuest(null); free(g, big.root.position.clone()); return g; }

  /* little cloth puffs, confetti and Zs */
  const dotG = new T.SphereGeometry(1, 8, 6), dotM = {};
  const spark = (v, c, vel, r, life, grav) => { if (calm && parts.length > 10) return; const m = new T.Mesh(dotG, dotM[c] || (dotM[c] = new T.MeshBasicMaterial({ color: c }))); m.position.copy(v); m.scale.setScalar(r); root.add(m); parts.push({ m, vel, life, t: 0, r, grav }); };
  const puff = (v, n) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28; spark(v, '#ffffff', V3(Math.cos(a) * 1.5, .7 + Math.random(), Math.sin(a) * 1.5), .05, .38, 2); } };
  const confetti = (v, n) => { const c = ['#ff4f7b', '#ffd23f', '#38b6ff', '#ffffff', '#45cf7a', '#9170ee']; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, q = 1 + Math.random() * 2.6; spark(v, c[i % 6], V3(Math.cos(a) * q, 3 + Math.random() * 3.6, Math.sin(a) * q), .035 + Math.random() * .035, 1.7, 7.5); } };
  const zTex = Toys.canvasTex(96, 96, (g, w) => { g.font = '800 88px "Baloo 2",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText('z', w / 2, w / 2 - 6); }, true);
  function zed(v) { const s = new T.Sprite(new T.SpriteMaterial({ map: zTex, transparent: true, depthTest: false, toneMapped: false })); root.add(s); const e = epoch, dx = .25 + Math.random() * .25; tween(2200, k => { if (e !== epoch) return; s.position.set(v.x + dx * k + Math.sin(k * 7) * .08, v.y + k * 1.0, v.z); s.scale.setScalar(.18 + k * .42); s.material.opacity = Math.min(1, k * 6) * (1 - k) * 1.3; }, ease.lin).then(() => { root.remove(s); s.material.dispose(); }); }
  const buzz = ms => { try { if (!S.sound) return; if (App) App.buzz(Array.isArray(ms) ? ms.reduce((a, b) => a + b, 0) : ms); else navigator.vibrate && navigator.vibrate(ms); } catch (e) { } };

  /* ---------- the trail that shows where a slide will end ---------- */
  const trailN = 44, trail = new T.InstancedMesh(new T.CylinderGeometry(1, 1, .03, 20), new T.MeshBasicMaterial({ color: '#2b1630', transparent: true, opacity: .42, depthWrite: false }), trailN), ring = [];
  const ringM = new T.MeshBasicMaterial({ color: '#2b1630', transparent: true, opacity: .55, depthWrite: false }), ringG = new T.TorusGeometry(.36, .035, 8, 40).rotateX(Math.PI / 2);
  for (let i = 0; i < 4; i++) { const r = new T.Mesh(ringG, ringM); r.visible = false; ring.push(r); scene.add(r); }
  trail.count = 0; trail.frustumCulled = false; scene.add(trail);
  const halo = new T.Mesh(new T.TorusGeometry(.5, .045, 10, 48).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffffff' })); halo.visible = false; scene.add(halo);
  function showTrail(m, dirs) {
    const o = new T.Object3D(); let n = 0; ring.forEach(r => r.visible = false);
    dirs.forEach((d, q) => {
      const p = pos.slice(), ev = []; if (!E.slide(L, p, m, d, ev)) return;
      const path = ev[0].path; let last = props.at(path[0]);
      for (let i = 1; i < path.length; i++) {
        if (path[i] < 0) { last = props.at(path[++i]); continue; }
        const v = props.at(path[i]); for (const k of [0, .5]) { if (i === 1 && !k) continue; if (n < trailN) { o.position.lerpVectors(last, v, k); o.position.y = .17; o.scale.set(.055, 1, .055); o.updateMatrix(); trail.setMatrixAt(n++, o.matrix); } } last = v;
      }
      ring[q].position.copy(last); ring[q].position.y = .17; ring[q].visible = true;
    });
    trail.count = n; trail.instanceMatrix.needsUpdate = true;
  }
  const hideTrail = () => { trail.count = 0; ring.forEach(r => r.visible = false); };

  /* a hand that demonstrates a swipe */
  let handJob = null;
  function pointHand(m, d) {
    const f = figs[m]; if (!f) return; const p = pos.slice(), ev = []; if (!E.slide(L, p, m, d, ev)) return;
    handJob = { m, d, f, t: 0 }; showTrail(m, [d]); halo.visible = true;
  }
  function hideHand() { handJob = null; $('hand').style.opacity = 0; hideTrail(); }

  /* ---------- playing a level ---------- */
  let L = null, pos = [], hist = [], log = [], busy = false, queued = null, sel = -1, over = false, helped = false, cur = null, scr = 'home', stuck = false;
  function arrange() { // put every figure where the rules say it is
    figs.forEach(f => { f.setGuest(null); root.remove(f.root); });
    for (let i = 0; i < pos.length; i++) {
      let up = -1; for (let j = i + 1; j < pos.length; j++) if (pos[j] === pos[i]) { up = j; break; }
      if (up >= 0) figs[up].setGuest(figs[i]);
    }
    for (let i = 0; i < pos.length; i++) if (E.outer(pos, i)) free(figs[i], props.at(pos[i]));
  }
  const place = () => ({ box: [-L.w / 2 - .17, -.1, -L.h / 2 - .17, L.w / 2 + .17, .1, L.h / 2 + .2], el: 1.06, top: $('coach').getBoundingClientRect().top + 54, bot: H - $('tools').getBoundingClientRect().top + 14, pad: 10 });
  function open(what, resume) { // what: {lv:n} or {night:n}
    const daily = what.night != null; clearStage(); cur = what;
    dress(daily ? DAILY : WORLDS[what.lv / PER | 0]);
    L = E.parse(daily ? NIGHTS[(what.night - 1) % NIGHTS.length] : LEVELS[what.lv]);
    pos = L.start.slice(); hist = []; log = []; over = false; helped = false; busy = false; queued = null; stuck = false;
    if (resume && resume.pos && resume.pos.length === pos.length) { pos = resume.pos; hist = resume.hist || []; log = resume.log || []; helped = !!resume.helped; }
    props = Board.make(L, world); root.add(props.group); floor.position.y = -.47;
    figs = L.sizes.map(s => figure(s)); arrange(); sel = pos.length - 1; while (!E.outer(pos, sel)) sel--;
    lamp.position.copy(props.at(L.goal)).add(V3(0, 1.5, .5));
    go('play'); aim(place(), 0); $('win').classList.remove('on');
    $('lvName').textContent = daily ? 'Night ' + what.night : world.name + ' ' + (what.lv % PER + 1);
    figs.forEach((f, i) => { if (!f.root.parent || calm) return; const y = f.root.position.y; f.root.position.y = y + 5; wait(90 * i).then(() => tween(420, k => { f.root.position.y = y + 5 * (1 - k); }, ease.in)).then(() => { Sound.play('bump'); return boing(f, .26); }); });
    status(); teach();
  }
  function status() {
    $('lvMoves').textContent = `${log.length} ${log.length === 1 ? 'move' : 'moves'}, best is ${L.par}`;
    $('undo').classList.toggle('call', stuck);
  }
  const say = t => { $('coach').textContent = t; };
  function teach() {
    say('');
    if (cur.night != null) { if (!log.length) say('One puzzle a night. Get everyone into one pile, in bed.'); return; }
    if (cur.lv === 0) { say(log.length ? 'Now slide the pair into bed.' : 'Swipe Blink into Nod.'); showHow(); }
    else if (cur.lv === 1 && !log.length) { say('Everybody fits inside somebody. Smallest first.'); }
    else if (cur.lv === 2 && !log.length) say('One guest per pocket. A full pile still fits in someone bigger.');
    else if (cur.lv === 3 && !log.length) say('Hold a Tuckin to see where it will stop.');
    else if (cur.lv % PER === 0 && !log.length) say(world.rule);
  }
  function showHow() { const r = E.solve(L, pos, { cap: 60000 }); if (r && r.path) pointHand(r.path[0][0], r.path[0][1]); }

  async function move(m, d) {
    if (over || !L) return;
    if (busy) { queued = [m, d]; return; }
    hideHand(); halo.visible = false; sel = m;
    const p = pos.slice(), ev = [];
    if (!E.slide(L, p, m, d, ev)) { // nowhere to go: a polite wobble
      const f = figs[m], h = f.home; Sound.play('no'); buzz(8);
      tween(200, k => { const q = Math.sin(k * Math.PI) * .10; f.root.position.set(h.x + E.DX[d] * q, h.y, h.z + E.DY[d] * q); }, ease.lin); return;
    }
    hist.push(pos.slice()); log.push(L.sizes[m]); pos = p; busy = true; stuck = false; say(''); status();
    const e0 = epoch;
    for (let i = 0; i < ev.length; i++) { await act(ev[i], ev[i + 1], d); if (e0 !== epoch) return; }
    busy = false; while (!E.outer(pos, sel)) sel++;
    if (E.won(L, pos)) return win();
    snap(); teach();
    if (ev.some(e => e.t !== 'slide')) wait(60).then(() => { if (e0 === epoch && !busy && !over) checkStuck(); });
    if (queued) { const q = queued; queued = null; if (E.outer(pos, q[0])) move(q[0], q[1]); }
  }
  function checkStuck() {
    const r = E.solve(L, pos, { cap: 90000 }); if (r) return;
    stuck = true; status(); say('Somebody can’t get in from here. Undo a step.');
  }
  async function act(e, nx, d) {
    if (e.t === 'slide') {
      const f = figs[e.m]; let path = e.path; const tuck = nx && nx.t === 'tuck';
      let cut = 0; if (tuck) { if (e.m === nx.small) path = path[path.length - 2] < 0 ? path.slice(0, -2) : path.slice(0, -1); else if (path[path.length - 2] >= 0) cut = .5; }
      const legs = [[]]; path.forEach(p => p < 0 ? legs.push([]) : legs[legs.length - 1].push(p));
      const sinkLast = tuck && e.m === nx.small && e.path[e.path.length - 2] < 0;
      for (let i = 0; i < legs.length; i++) {
        const pts = legs[i].map(props.at), len = pts.length - 1 - (i === legs.length - 1 ? cut : 0), base = f.width;
        if (i > 0) { f.root.position.copy(pts[0]); Sound.play('out'); puff(pts[0], 6); await tween(110, k => f.root.scale.setScalar(base * k), ease.back); }
        if (len > 0) {
          Sound.play('slide');
          await tween(90 + len * 62, k => {
            const s = k * len, j = Math.min(pts.length - 2, s | 0), q = s - j; f.root.position.lerpVectors(pts[j], pts[j + 1], q);
            const sp = Math.sin(k * Math.PI); f.root.position.y += Math.abs(Math.sin(s * Math.PI)) * .05;
            f.inner.rotation.z = -E.DX[d] * sp * .22; f.inner.rotation.x = TILT + E.DY[d] * sp * .20; f.inner.scale.set(1 + Math.abs(E.DX[d]) * sp * .10, 1 - sp * .07, 1 + Math.abs(E.DY[d]) * sp * .10);
          }, ease.slide);
        }
        if (i < legs.length - 1 || sinkLast) { Sound.play('chute'); await tween(120, k => { f.root.scale.setScalar(base * (1 - k) + .001); f.root.rotation.y = k * 3; }, ease.in); f.root.rotation.y = 0; }
      }
      f.inner.rotation.set(TILT, 0, 0); f.home = f.root.position.clone();
      if (!tuck) { const soft = L.cells[path[path.length - 1]] === E.PILLOW; Sound.play(soft ? 'flop' : 'bump'); buzz(10); boing(f, soft ? .34 : .20, 420); await wait(40); }
    } else if (e.t === 'tuck') {
      const s = figs[e.small]; if (s.root.scale.x < .1) { s.root.position.copy(props.at(e.at)); }
      await tuckIn(figs[e.big], s, props.at(e.at));
    } else if (e.t === 'pop') {
      const b = figs[e.big]; Sound.play('giggle', b.size); say('');
      await tween(430, k => { b.inner.rotation.z = Math.sin(k * 34) * .16 * (1 - k * .4); squash(b, Math.sin(k * 30) * .06); }, ease.lin); b.inner.rotation.set(TILT, 0, 0);
      popOut(b); Sound.play('pop'); puff(pocketAt(b), 8); boing(b, -.2); buzz(20);
    }
  }
  function undo() {
    if (over || busy || !hist.length) return; hideHand(); pos = hist.pop(); log.pop(); stuck = false; arrange(); Sound.play('undo');
    figs.forEach((f, i) => E.outer(pos, i) && boing(f, .10, 300)); if (!E.outer(pos, sel)) while (!E.outer(pos, sel)) sel++; status(); teach(); snap();
  }
  function restart() { if (busy && !over) return; if (!over && !log.length) return; open(cur); Sound.play('undo'); snap(); }
  function hint() {
    if (over || busy) return; const r = E.solve(L, pos, { cap: 400000 });
    if (!r) { stuck = true; status(); return say('No way to bed from here. Undo a step, then ask again.'); }
    if (!r.path) return say('That one’s a head-scratcher. Undo a step and ask again.');
    helped = true; say(r.par === 1 ? 'One move to go.' : `${r.par} moves from bed. A hint caps this round at 2 buttons.`); sel = r.path[0][0]; pointHand(r.path[0][0], r.path[0][1]); Sound.play('tap');
  }

  /* ---------- lights out ---------- */
  async function win() {
    over = true; halo.visible = false; const e = epoch, f = figs[figs.length - 1], n = log.length;
    const got = Math.min(helped ? 2 : 3, n <= L.par ? 3 : n <= L.par + 3 ? 2 : 1); let gain = 0;
    if (cur.night != null) { const o = S.nights[cur.night] || { s: 0 }; gain = Math.max(0, got - o.s); if (!o.s || n < o.m) S.nights[cur.night] = { s: Math.max(got, o.s), m: n, log: log.join('') }; else o.s = Math.max(o.s, got); }
    else { const i = cur.lv; gain = Math.max(0, got - (S.score[i] || 0)); S.score[i] = Math.max(got, S.score[i] || 0); S.best[i] = Math.min(n, S.best[i] || 99); }
    S.buttons += gain; keep(); snap();
    Sound.play('flop'); figs.forEach(x => x.sleep(true)); boing(f, .30, 700); night(true); say('');
    await wait(480); if (e !== epoch) return; Sound.play('snore');
    fillWin(got, n);
    $('win').classList.add('on'); aim(Object.assign(place(), { top: 84, bot: $('win').offsetHeight + 6 }), 700);
    for (let i = 0; i < got; i++) { await wait(i ? 230 : 380); if (e !== epoch) return; $('sews').children[i].classList.add('on'); Sound.play('star', i); buzz(12); }
    while (e === epoch) { zed(f.root.position.clone().add(V3(.15, f.width * .95, 0))); await wait(calm ? 2600 : 850); }
  }
  function fillWin(got, n) {
    const daily = cur.night != null; $('winT').textContent = n < L.par ? 'New record' : got === 3 ? 'Perfect tuck' : 'All tucked in';
    $('winP').textContent = n <= L.par ? `${n} ${n === 1 ? 'move' : 'moves'}. It can’t be done in fewer.` : `${n} moves. It can be done in ${L.par}.`;
    $('sews').innerHTML = '<svg><use href="#sew"/></svg>'.repeat(3);
    const B = []; const b = (t, f, main) => { const x = document.createElement('button'); x.className = 'big' + (main ? ' main' : ''); x.textContent = t; x.onclick = () => { Sound.play('tap'); f(x); }; B.push(x); };
    const cap = S.buttons >= COST && lockedToys().length;
    if (got < 3 || daily) b('Again', () => open(cur));
    if (cap) b('Open a capsule', () => { showShelf(); capsule(); });
    if (daily) b(App ? 'Share result' : 'Copy result', x => copyNight(x), !cap);
    else { const k = nextLevel(), nx = cur.lv + 1 < LEVELS.length ? cur.lv + 1 : k; if (nx >= 0 && nx < LEVELS.length) b('Next', () => { open({ lv: nx }); snap(); }, true); else b('All levels', showLevels, true); }
    $('winB').replaceChildren(...B);
  }
  function copyNight(x) {
    const o = S.nights[cur.night], face = ['', '🐤', '🐰', '🐸', '🐲', '🐻'];
    const t = `Tuckins, night ${cur.night}\n${o.m} moves (best is ${L.par})\n${[...(o.log || '')].map(c => face[c]).join('')}`;
    if (App) { App.share(t); return; }
    const ok = () => { x.textContent = 'Copied'; }, no = () => { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); let r = false; try { r = document.execCommand('copy'); } catch (e) { } a.remove(); x.textContent = r ? 'Copied' : 'Couldn’t copy'; };
    try { navigator.clipboard.writeText(t).then(ok, no); } catch (e) { no(); }
  }

  /* ---------- screens ---------- */
  function go(s) { scr = s; if (s !== 'knit') Knit.stop(); for (const k of ['home', 'play', 'levels', 'shelf', 'capsule', 'knit']) $(k).hidden = k !== s; halo.visible = false; hideTrail(); purse(); }
  const homeSpots = [V3(.36, 0, 1.36), V3(-.32, 0, 1.28), V3(.62, 0, .52), V3(-.60, 0, .40), V3(.04, 0, -.42)];
  function showHome() {
    clearStage(); dress(WORLDS[0]); go('home'); figs = [1, 2, 3, 4, 5].map(s => figure(s)); figs.forEach((f, i) => free(f, homeSpots[i]));
    const n = nextLevel(); $('go').textContent = n < 0 ? 'Play' : n === 0 ? 'Play' : `Play ${WORLDS[n / PER | 0].name} ${n % PER + 1}`; $('go').style.fontSize = n > 0 ? '22px' : '';
    $('tonight').textContent = S.nights[tonight()] ? 'Tonight, solved' : 'Tonight’s puzzle';
    aim({ box: [-1.06, 0, -.75, 1.06, 1.16, 1.65], el: .46, top: Math.round($('say').getBoundingClientRect().bottom) + 4, bot: H - $('go').getBoundingClientRect().top + 14, pad: 10 }, 0); snap(); if (!calm) parade();
  }
  async function parade() { // the toy pitch, on a loop: everybody in, everybody out
    const e = epoch, ok = () => e === epoch; await wait(2200);
    while (ok()) {
      for (let i = 0; i < 4 && ok(); i++) { await tuckIn(figs[i + 1], figs[i], figs[i + 1].home); if (ok()) await wait(330); }
      if (!ok()) return; figs.forEach(f => f.sleep(true)); Sound.play('snore'); for (let i = 0; i < 3 && ok(); i++) { zed(figs[4].root.position.clone().add(V3(.2, 1.0, 0))); await wait(800); }
      if (!ok()) return; figs.forEach(f => f.sleep(false));
      for (let i = 4; i > 0 && ok(); i--) { const b = figs[i], g = popOut(b), a = g.root.position.clone(), to = homeSpots[i - 1]; Sound.play('pop'); boing(b, -.18); await tween(380, k => { g.root.position.lerpVectors(a, to, k); g.root.position.y = Math.sin(k * Math.PI) * 1.1; g.inner.rotation.y = k * 6.283; }, ease.lin); if (!ok()) return; g.inner.rotation.y = 0; g.home = to.clone(); boing(g, .24); Sound.play('bump'); await wait(120); }
      await wait(5200);
    }
  }
  function showLevels() {
    clearStage(); dress(WORLDS[0]); go('levels'); const el = $('levels'); el.replaceChildren();
    const bar = document.createElement('div'); bar.className = 'bar'; const b = $('back').cloneNode(true); b.id = 'lvBack'; b.onclick = () => { Sound.play('tap'); showHome(); }; const pz = $('home').querySelector('.purse').cloneNode(true); bar.append(b, 'All levels', pz); el.append(bar); purse(); let focus = null;
    WORLDS.forEach((w, i) => {
      const s = document.createElement('div'); s.className = 'band'; s.style.cssText = `background:${w.sky};--p:${w.pipe}`; s.innerHTML = `<h2>${w.name}</h2><p>${w.rule}</p><div class="grid"></div>`;
      for (let k = 0; k < PER; k++) { const n = i * PER + k, q = document.createElement('button'), sc = S.score[n] || 0; q.disabled = !isOpen(n); q.innerHTML = `${k + 1}<span class="dots">${[1, 2, 3].map(j => `<i class="${j <= sc ? 'on' : ''}"></i>`).join('')}</span>`; q.setAttribute('aria-label', `${w.name} ${k + 1}, ${sc} of 3 buttons`); q.onclick = () => { Sound.play('tap'); open({ lv: n }); snap(); }; if (n === nextLevel()) focus = s; s.lastChild.append(q); }
      el.append(s);
    });
    el.scrollTop = 0; if (focus) el.scrollTop = Math.max(0, focus.offsetTop - bar.offsetHeight); snap();
  }

  function knit() { Knit.start({ S, root, clearStage, dress, go, aim, keep, spark, confetti, boing, buzz, sound: (n, k) => Sound.play(n, k), scr: () => scr, setFig: f => { figs = [f]; } }); snap(); }

  /* ---------- toy shelf ---------- */
  let pick = [5, 'plush'], spin = 0, spinV = 0, thumbs = {}, thumbQ = [];
  const lockedToys = () => { const o = []; for (const f of FINISHES) for (let s = 1; s < 6; s++) if (!S.own[s + f.id]) o.push([s, f.id]); return o; };
  function podium() { const g = new T.Group(); Toys.add(g, new T.CylinderGeometry(.74, .80, .16, 64), Board.paint('#ffffff'), V3(0, -.08, 0)).receiveShadow = true; Toys.add(g, new T.TorusGeometry(.74, .04, 12, 64).rotateX(Math.PI / 2), Board.paint(world.pipe), V3(0, 0, 0), null, false); root.add(g); floor.position.y = -.16; }
  function showShelf() {
    clearStage(); dress(WORLDS[4]); go('shelf'); podium(); rack(); choose(pick[0], pick[1], true); snap();
    aim(shelfView(), 0);
  }
  const shelfView = () => ({ box: [-.85, -.22, -.6, .85, 1.18, .82], el: .30, top: $('shelf').querySelector('.top').getBoundingClientRect().bottom + 6, bot: H - $('toyN').getBoundingClientRect().top + 14, pad: 20 });
  function choose(s, fin, quiet) {
    pick = [s, fin]; const own = S.own[s + fin], c = CAST[s], f = FINISHES.find(x => x.id === fin) || { name: 'Discontinued', note: '' }, flop = s === 6; if (stageFig) root.remove(stageFig.root);
    stageFig = null; if (own) { stageFig = Toys.build(s, fin); stageFig.root.scale.setScalar(.8 + s * .04); root.add(stageFig.root); spin = -.35; spinV = 0; if (!quiet) { Sound.play('pick', s); } boing(stageFig, .18); }
    else { stageFig = shadowToy(s); root.add(stageFig.root); }
    $('toyN').textContent = own ? c.name : 'Still in a capsule'; $('toyL').textContent = own ? `${f.name} ${c.animal}. ${fin === 'plush' ? c.line : f.note + '.'}` : `${c.name} the ${c.animal}, in ${f.name.toLowerCase()}`;
    if (flop) { $('toyN').textContent = own ? 'Purl' : 'Discontinued'; $('toyL').textContent = own ? 'Discontinued sea cucumber. ' + c.line : 'Finish one picture in the bonus game to get this one'; }
    const using = S.equip[s] === fin; $('equip').hidden = !own && !flop; $('equip').textContent = using ? 'In play' : flop ? 'Knit with me' : 'Play with me'; $('equip').disabled = using; $('equip').style.opacity = using ? .7 : 1;
    const left = lockedToys().length; $('buy').hidden = !left; $('buy').innerHTML = S.buttons >= COST ? `Open capsule <svg class="sew"><use href="#sew"/></svg>${COST}` : `Capsule needs ${COST - S.buttons} more`; $('buy').disabled = S.buttons < COST; $('buy').style.opacity = S.buttons < COST ? .55 : 1;
    $('count').textContent = `${30 - left + (S.own['6flop'] ? 1 : 0)} of 31`; for (const b of $('rack').querySelectorAll('button')) { const [q, z] = b.dataset.k.split('|'); b.classList.toggle('sel', +q === s && z === fin); b.classList.toggle('use', S.equip[q] === z); }
  }
  const shadowMat = new T.MeshStandardMaterial({ color: '#8f2f5a', roughness: 1, envMapIntensity: .3 });
  function shadowToy(s) { const f = Toys.build(s, 'sprinkle'); if (s === 6) f.wink(false); f.root.traverse(o => { if (o.isMesh) o.material = shadowMat; }); f.root.scale.setScalar(.8 + s * .04); return f; }
  function rack() {
    const el = $('rack'); if (el.children.length) { for (const c of el.querySelectorAll('canvas')) { const [s, f] = c.parentNode.dataset.k.split('|'); if (c.dataset.own === '0' && S.own[s + f]) thumbQ.push([+s, f, c]); } return; }
    for (const f of [...FINISHES, { id: 'flop', name: 'Discontinued' }]) { const h = document.createElement('h3'); h.textContent = f.name; el.append(h); for (let s = f.id === 'flop' ? 6 : 1; s < (f.id === 'flop' ? 7 : 6); s++) { const b = document.createElement('button'), c = document.createElement('canvas'); c.width = c.height = 148; b.dataset.k = s + '|' + f.id; b.setAttribute('aria-label', `${CAST[s].name}, ${f.name}`); b.append(c); b.onclick = () => choose(s, f.id); el.append(b); thumbQ.push([s, f.id, c]); } }
  }
  const booth = new T.Scene(); booth.environment = scene.environment; { const k = sun.clone(); k.castShadow = false; booth.add(k, sky.clone()); }
  function drawThumb() { // photograph one toy in a corner of the canvas, before the real frame covers it
    const [s, fin, c] = thumbQ.shift(), f = Toys.build(s, fin); f.inner.rotation.set(-.1, -.3, 0); booth.add(f.root);
    const k = new T.PerspectiveCamera(20, 1, .1, 20), n = 148 / dpr; k.position.set(0, 1.5, 3.9); k.lookAt(0, s === 2 ? .60 : s === 1 ? .50 : .54, 0); if (s === 2 || s === 5) k.fov = 22.5; k.updateProjectionMatrix();
    R.setViewport(0, 0, n, n); R.setScissor(0, 0, n, n); R.setScissorTest(true); R.clear(); R.render(booth, k); const g = c.getContext('2d'), own = S.own[s + fin]; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, 148, 148); g.drawImage(canvas, 0, canvas.height - 148, 148, 148, 0, 0, 148, 148); if (!own) { g.globalCompositeOperation = 'source-in'; g.fillStyle = '#e4cfca'; g.fillRect(0, 0, 148, 148); } c.dataset.own = own ? 1 : 0;
    R.setScissorTest(false); R.setViewport(0, 0, W, H); booth.remove(f.root);
  }

  /* ---------- capsule machine ---------- */
  let capStage = 0, capNew = null, capG = null;
  function capsule() {
    const pool = lockedToys(); if (S.buttons < COST || !pool.length) return;
    const wt = pool.map(p => p[1] === 'gold' ? .35 : 1); let r = Math.random() * wt.reduce((a, b) => a + b, 0), i = 0; while ((r -= wt[i]) > 0 && i < pool.length - 1) i++;
    capNew = pool[i]; S.buttons -= COST; S.own[capNew[0] + capNew[1]] = 1; keep(); snap(); // paid and owned before the show starts
    clearStage(); go('capsule'); podium(); $('capT').textContent = ''; $('capP').textContent = 'Tap the capsule'; $('capB').hidden = true;
    const g = new T.Group(), tint = [0, '#ffc02e', '#ff6f98', '#43b85c', '#9170ee', '#2f6fdc'][1 + Math.random() * 5 | 0], half = new T.SphereGeometry(.62, 48, 20, 0, 6.2832, 0, Math.PI / 2);
    const lo = Toys.add(g, half, Board.paint(tint)); lo.rotation.x = Math.PI; lo.material.side = T.DoubleSide;
    const hi = Toys.add(g, half, new T.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .42, roughness: .05, clearcoat: 1, side: T.DoubleSide, depthWrite: false }));
    const bd = Toys.add(g, new T.TorusGeometry(.62, .035, 12, 64).rotateX(Math.PI / 2), Board.paint('#ffffff')), sh = shadowToy(capNew[0]); sh.root.scale.setScalar(.78); sh.root.position.y = -.42; g.add(sh.root);
    capG = { g, lo, hi, bd, sh }; root.add(g); capStage = -1; g.position.y = 6;
    aim({ box: [-1, -.12, -.7, 1, 1.5, .7], el: .28, top: 70, bot: 190, pad: 20 }, 0);
    tween(620, k => { g.position.y = .66 + 5.4 * (1 - k); g.rotation.z = (1 - k) * 2; }, ease.in).then(() => { Sound.play('bump'); buzz(25); capStage = 0; return tween(620, k => { g.position.y = .66 + Math.abs(Math.sin(k * 7.5)) * .5 * (1 - k); g.rotation.z = Math.sin(k * 12) * .12 * (1 - k); }, ease.lin); });
  }
  async function tapCap() {
    if (scr !== 'capsule' || capStage < 0 || capStage > 2) return; const { g, lo, hi, bd, sh } = capG, n = ++capStage, e = epoch; Sound.wake();
    if (n < 3) { Sound.play('rattle'); buzz([15, 30, 15]); $('capP').textContent = n === 1 ? 'Something’s snoring in there' : 'Once more'; await tween(380, k => { g.rotation.z = Math.sin(k * 26) * .22 * (1 - k); g.position.y = .66 + Math.sin(k * Math.PI) * .16 * n; }, ease.lin); return; }
    $('capP').textContent = ''; Sound.play('crack'); buzz(60); g.remove(sh.root); const f = stageFig = Toys.build(capNew[0], capNew[1]), sc = .8 + capNew[0] * .04; root.add(f.root); spin = -7; spinV = 0; confetti(V3(0, .8, 0), calm ? 10 : 70);
    tween(700, k => { hi.position.set(k * 1.7, k * 1.9 - k * k * 2.2, -k); hi.rotation.z = -k * 4; lo.position.set(-k * 1.8, k * .9 - k * k * 2.4, -k * .5); lo.rotation.z = k * 4; bd.scale.setScalar(1 + k * 1.6); bd.material.transparent = true; bd.material.opacity = 1 - k; }, ease.out).then(() => { if (e === epoch) root.remove(g); });
    tween(1500, k => { spin = mix(-7, -.3, k); }, ease.out);
    await tween(620, k => f.root.scale.setScalar(Math.max(.01, sc * k)), ease.back); if (e !== epoch) return;
    pick = capNew.slice(); const c = CAST[capNew[0]], q = FINISHES.find(x => x.id === capNew[1]); $('capT').textContent = c.name; $('capP').textContent = `${q.name} ${c.animal}. ${q.note}.`; $('capB').hidden = false; capStage = 9;
  }

  /* ---------- touch and keys ---------- */
  const ray = new T.Raycaster(), plane = new T.Plane(V3(0, 1, 0), -.28), hitP = V3();
  const cast = (x, y) => { ray.setFromCamera(new T.Vector2(x / W * 2 - 1, 1 - y / H * 2), cam); return ray.ray.intersectPlane(plane, hitP); };
  function nearest(x, y) { let b = -1, bd = 58 * 58; const v = V3(); for (let i = 0; i < figs.length; i++) { if (!E.outer(pos, i) || !figs[i].root.parent) continue; v.copy(props.at(pos[i])); v.y += figs[i].width * .42; const s = toScreen(v), d = (s[0] - x) ** 2 + (s[1] - y) ** 2 - (figs[i].width * 14) ** 2; if (d < bd) { bd = d; b = i; } } return b; }
  let drag = null;
  canvas.addEventListener('pointerdown', e => {
    Sound.wake(); if (drag) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, m: -1, fired: false, sx: spin, held: 0 }; try { canvas.setPointerCapture(e.pointerId); } catch (q) { }
    if (scr === 'play' && L && !over) { const m = nearest(e.clientX, e.clientY); drag.m = m >= 0 ? m : sel; if (m >= 0) { sel = m; if (!busy) { hideHand(); Sound.play('pick', L.sizes[m]); boing(figs[m], .10, 260); showTrail(m, [0, 1, 2, 3]); halo.visible = true; } } }
    if (scr === 'home') { let b = null, bd = 1e9; for (const f of figs) if (f.root.parent === root) { const s = toScreen(f.root.position.clone().add(V3(0, f.width * .5, 0))), d = Math.hypot(s[0] - e.clientX, s[1] - e.clientY) / f.width; if (d < bd) { bd = d; b = f; } } if (b && bd < 90) { Sound.play('giggle', b.size); boing(b, .3); } }
  });
  canvas.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (scr === 'shelf' || scr === 'capsule') { const s = drag.sx + dx * .011; spinV = (s - spin) * 12; spin = s; return; }
    if (scr !== 'play' || drag.fired || drag.m < 0) return; if (Math.max(Math.abs(dx), Math.abs(dy)) < 16) return;
    drag.fired = true; hideTrail(); move(drag.m, Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0));
  });
  const up = e => { if (drag && e.pointerId === drag.id) { drag = null; if (!handJob) { hideTrail(); halo.visible = false; if (scr === 'play' && cur && cur.lv === 0 && !busy && !over) showHow(); } } };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  addEventListener('keydown', e => {
    const k = e.key; if (scr === 'capsule' && (k === 'Enter' || k === ' ') && e.target.id !== 'capB') { e.preventDefault(); return tapCap(); }
    if (k === 'Escape' && scr !== 'home') return scr === 'play' ? leave() : showHome();
    if (scr === 'knit') { if ((k === 'ArrowLeft' || k === 'ArrowRight') && !e.repeat) { e.preventDefault(); Sound.wake(); Knit.stitch(k === 'ArrowLeft' ? 0 : 1); } return; }
    if (scr !== 'play' || over || !L) return; const d = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[k];
    if (d != null) { e.preventDefault(); Sound.wake(); move(sel, d); }
    else if ((k === 'Tab' && document.activeElement === document.body) || k === 'q') { e.preventDefault(); do sel = (sel + 1) % pos.length; while (!E.outer(pos, sel)); hideHand(); halo.visible = true; showTrail(sel, [0, 1, 2, 3]); }
    else if (k >= '1' && k <= '5') { const i = L.sizes.indexOf(+k); if (i >= 0 && E.outer(pos, i)) { sel = i; hideHand(); halo.visible = true; showTrail(sel, [0, 1, 2, 3]); } }
    else if (k === 'z' || k === 'u') undo(); else if (k === 'r') restart(); else if (k === 'h') hint();
  });
  const leave = () => cur && cur.night != null ? showHome() : showLevels();
  const goBack = () => { if (scr === 'home') return false; if (scr === 'capsule') { if (capStage === 9 || capStage < 0) showShelf(); else tapCap(); } else if (scr === 'play') leave(); else showHome(); return true; };
  const tap = (id, f) => { $(id).onclick = () => { Sound.wake(); Sound.play('tap'); f(); }; };
  tap('go', () => { const n = nextLevel(); n < 0 ? showLevels() : open({ lv: n }); snap(); }); tap('tonight', () => { open({ night: tonight() }); snap(); }); tap('toShelf', showShelf); tap('toLevels', showLevels); tap('toKnit', knit); tap('kback', showHome); tap('khome', showHome); tap('kagain', knit); tap('kshelf', () => { pick = [6, 'flop']; showShelf(); });
  for (const [id, y] of [['kw', 0], ['kr', 1]]) { $(id).addEventListener('pointerdown', e => { e.preventDefault(); Sound.wake(); Knit.stitch(y); }); $(id).addEventListener('click', e => { if (e.detail === 0) Knit.stitch(y); }); } tap('back', leave); tap('shelfBack', showHome);
  $('undo').onclick = undo; $('hint').onclick = hint; $('again').onclick = restart; $('cap').onclick = e => { if (e.target.id !== 'capB') tapCap(); }; tap('capB', showShelf); tap('buy', capsule);
  tap('equip', () => { if (pick[0] === 6) return knit(); S.equip[pick[0]] = pick[1]; keep(); choose(pick[0], pick[1], true); });
  const icon = () => { const h = `<svg viewBox="0 0 32 32"><path d="M5 12.500v7h5l7 6v-19l-7 6Z"/>${S.sound ? '<path d="M22 12a6 6 0 0 1 0 8M25.500 8a11 11 0 0 1 0 16"/>' : '<path d="m22 13 6 6M28 13l-6 6"/>'}</svg>`; for (const i of ['snd', 'snd2', 'snd3']) { $(i).innerHTML = h; $(i).setAttribute('aria-label', S.sound ? 'Turn sound off' : 'Turn sound on'); } };
  for (const i of ['snd', 'snd2', 'snd3']) $(i).onclick = () => { S.sound = !S.sound; Sound.set(S.sound); if (S.sound) Sound.play('tap'); keep(); icon(); };

  /* ---------- keep your place if the page reloads ---------- */
  const where = () => ({ scr: scr === 'capsule' ? 'shelf' : scr, cur, over, pos, hist: hist.slice(-200), log, helped });
  const snap = () => { try { window.claude && claude.hot && claude.hot.snapshot(where); } catch (e) { } };

  /* ---------- frame ---------- */
  let last = 0, slow = 0, frames = 0;
  function life(f, t, dt) { // breathing, blinking, ear wags
    const br = calm ? 0 : Math.sin(t * 2.1 + f.phase) * .012; f.inner.position.y = 0; if (f.root.parent) f.inner.children[0] && (f.root.scale.y = f.root.scale.x * (1 + br));
    f.blinkAt -= dt; if (f.blinkAt < 0) { f.wink(true); if (f.blinkAt < -.13) { f.wink(false); f.blinkAt = 1.6 + Math.random() * 4; } }
    if (!calm) for (let i = 0; i < f.wag.length; i++) { const w = f.wag[i]; if (w.userData.z == null) w.userData.z = w.rotation.z; w.rotation.z = w.userData.z + Math.sin(t * 2.6 + i * 1.7 + f.phase) * .07; }
    f.pull.rotation.z = Math.sin(t * 3 + f.phase) * .12;
  }
  function frame(ms) {
    requestAnimationFrame(frame); const dt = Math.min(.05, (ms - last) / 1000 || 0), raw = ms - last; last = ms; now += dt;
    if (scr === 'levels') return;
    const list = anims; anims = []; for (const a of list) { a.t += dt * 1000; const k = Math.min(1, a.t / a.ms); a.f(a.e(k), k); if (k < 1) anims.push(a); else a.done(); }
    figs.forEach(f => life(f, now, dt));
    if (stageFig) { life(stageFig, now, dt); if (!drag) { spin += (spinV + (calm || scr === 'capsule' ? 0 : .35)) * dt; spinV *= Math.exp(-dt * 2.5); } stageFig.root.rotation.y = spin; }
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; p.vel.y -= p.grav * dt; p.m.position.addScaledVector(p.vel, dt); p.m.scale.setScalar(p.r * Math.max(.01, 1 - p.t / p.life)); if (p.t > p.life) { root.remove(p.m); parts.splice(i, 1); } }
    if (scr === 'play' && props) {
      for (const k in props.things) {
        const o = props.things[k], u = o.userData; if (u.spin) u.spin.rotation.y -= dt * 1.6; if (u.wave) u.wave.rotation.z = Math.sin(now * 3 + +k) * .10; if (u.glow) u.glow.emissiveIntensity = mix(.32 + Math.sin(now * 2.4) * .12, 1.5, dark);
        if (u.fade) { let near = false; for (const f of figs) if (f.root.parent === root && Math.hypot(f.root.position.x - o.position.x, f.root.position.z - o.position.z) < .6) near = true; const q = u.fade[0].opacity + ((near ? .30 : 1) - u.fade[0].opacity) * Math.min(1, dt * 12); u.fade.forEach(m => m.opacity = q); }
      }
      const f = figs[sel]; if (halo.visible && f) { halo.position.copy(f.root.position); halo.position.y = .16; halo.scale.setScalar(f.width * 1.12 + Math.sin(now * 7) * .02); }
      if (handJob) { const j = handJob; j.t = (j.t + dt) % 1.5; const k = clamp((j.t - .25) / .7, 0, 1), a = toScreen(j.f.root.position.clone().add(V3(0, .25, 0))), q = ease.inOut(k) * 74; const h = $('hand'); h.style.transform = `translate(${a[0] - 20 + E.DX[j.d] * q}px,${a[1] - 4 + E.DY[j.d] * q}px)`; h.style.opacity = j.t > 1.15 ? 0 : Math.min(1, j.t * 6); }
    }
    if (scr === 'knit') Knit.tick(dt);
    if (window.__skipDraw) return;
    if (thumbQ.length && scr === 'shelf') drawThumb();
    R.render(scene, cam);
    if (raw < 200 && ++frames > 40) { slow = slow * .95 + raw * .05; if (frames > 130 && slow > 25 && quality > 1) { quality = Math.max(1, quality - .35); frames = 0; slow = 16; size(); } } // trade sharpness for smoothness on slow phones
  }

  addEventListener('resize', () => { size(); if (scr === 'play' && L && !over) aim(place(), 0); if (scr === 'shelf') aim(shelfView(), 0); if (scr === 'home') { const p = shot; aim(Object.assign({}, p, { top: Math.round($('say').getBoundingClientRect().bottom) + 4, bot: H - $('go').getBoundingClientRect().top + 14 }), 0); } });
  /* phones drop 3D memory when an app sits in the background: come back to the same spot */
  canvas.addEventListener('webglcontextlost', e => e.preventDefault());
  canvas.addEventListener('webglcontextrestored', () => { try { sessionStorage.setItem('tuckins-back', JSON.stringify(where())); } catch (e) { } location.reload(); });
  function start(d) {
    if (!d || !d.scr) try { d = JSON.parse(sessionStorage.getItem('tuckins-back')) || d; setTimeout(() => { try { sessionStorage.removeItem('tuckins-back'); } catch (e) { } }, 5000); } catch (e) { }
    icon(); purse(); Sound.set(S.sound); size(); d = d || {};
    if (d.scr === 'play' && d.cur && !d.over) open(d.cur, d); else if (d.scr === 'levels' || d.scr === 'play') showLevels(); else if (d.scr === 'shelf') showShelf(); else if (d.scr === 'knit') knit(); else showHome();
    requestAnimationFrame(frame);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (scr === 'home') dispatchEvent(new Event('resize')); });
  }
  window.TUCKINS = { get s() { return { scr, pos, log, busy, over, sel, S, L, cur, stuck, calls: R.info.render }; }, open, move, showShelf, showHome, showLevels, knit, capsule, tapCap, choose, toScreen, props: () => props, undo, hint, restart, back: goBack };
  const hot = window.claude && claude.hot; if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
