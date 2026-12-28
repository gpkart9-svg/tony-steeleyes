(function () {
  'use strict';
  const T = THREE, B = Bar, A = Art, V = A.V, $ = id => document.getElementById(id), N = 6, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, KEY = 'cucumber-1', App = window.Native || null, MAX = 5;

  /* ---------- saved things ---------- */
  let P = { run: null, shift: null, shiftNo: 0, best: 0, wins: [0, 0, 0], tier: 0, eggs: {}, nights: {}, met: {}, taught: 0, sound: true, served: 0 };
  { let a = null, b = null; try { a = App && JSON.parse(App.load() || 'null'); } catch (e) { } try { b = JSON.parse(localStorage.getItem(KEY)); } catch (e) { } Object.assign(P, a || b || {}); }
  const keep = () => { const j = JSON.stringify(P); try { App && App.save(j); } catch (e) { } try { localStorage.setItem(KEY, j); } catch (e) { } };
  const buzz = ms => { try { if (!P.sound) return; App ? App.buzz(ms) : navigator.vibrate && navigator.vibrate(ms); } catch (e) { } };
  const today = () => { const d = new Date(); return Math.max(1, Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(2026, 11, 24)) / 864e5) + 1); };
  const EGGS = { purl: ['Purl, retired', 'Knits a little. Mostly naps. Do not ask about her old job.', 'Someone in the tank would like a word. Or three.'], damp: ['The damp gentleman', 'Hollis Thurian. Say it out loud. Slowly.', 'One regular pays in pearls and drips on the stool.'], sign: ['The other sign', 'The neon flickers. The Sea Cucumber. Nobody else seems to notice.', 'Neon is touchy. Keep touching it.'], chest: ['A memo in a chest', '“Sea cucumber sales are at record levels. Act natural. The Board.”', 'Something on the sand is not locked.'], whale: ['Something large', 'It went past behind the kelp. The tank is only four feet deep.', 'Pour 9 or more at once and watch the glass.'], snorkel: ['Blink on holiday', 'A chick in a snorkel. Wrong game entirely. Having a lovely time.', 'Survive a whole week and a visitor drops in.'] };

  /* ---------- renderer: the lounge on top, the bar top over it ---------- */
  const canvas = $('c'); let R;
  try { R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { $('title').innerHTML = '<h1>Closed</h1><p class="btn" style="margin-top:40px;border-radius:20px">The bar needs 3D graphics (WebGL), and this browser has it switched off. Try another browser or turn on hardware acceleration.</p>'; return; }
  R.outputEncoding = T.sRGBEncoding; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.autoClear = false; R.setClearColor('#f7cfc6', 1);
  const env = Toys.studio(R), room = new T.Scene(), top = new T.Scene(); room.environment = top.environment = env;
  const lens = new T.PerspectiveCamera(26, 1, .5, 60), flat = new T.OrthographicCamera(0, 1, 0, -1, .1, 60); flat.position.z = 20;
  const vinyl = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .46, clearcoat: .3, envMapIntensity: .6 }), candy = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .2, clearcoat: 1, clearcoatRoughness: .1, envMapIntensity: .75 }), metal = new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .2, metalness: .8, envMapIntensity: 1.5 }), sea = new T.MeshStandardMaterial({ vertexColors: true, roughness: .55, envMapIntensity: .6 });
  const sun = (s, i, box, size) => { const l = new T.DirectionalLight('#fff0df', i); l.castShadow = true; l.shadow.mapSize.set(size, size); l.shadow.bias = -.0008; l.shadow.normalBias = .02; l.shadow.radius = 5; Object.assign(l.shadow.camera, box); s.add(l, l.target); return l; };
  const sunR = sun(room, 1.0, { left: -4, right: 4, top: 4, bottom: -2, near: 1, far: 20 }, 1024); sunR.position.set(-2.5, 6, 6.5); room.add(new T.HemisphereLight('#ffffff', '#ff9c8c', .25));
  const sunT = sun(top, .95, { left: -6, right: 6, top: 8, bottom: -8, near: 1, far: 40 }, 2048); top.add(new T.HemisphereLight('#ffffff', '#ffc4b5', .25));

  /* lounge set */
  const add = (g, m, p, s, r) => { const o = new T.Mesh(g, m); if (p) o.position.set(...p); if (s != null) typeof s === 'number' ? o.scale.setScalar(s) : o.scale.set(...s); if (r) o.rotation.set(...r); room.add(o); return o; };
  const std = (c, o) => new T.MeshStandardMaterial(Object.assign({ color: c, roughness: .6, envMapIntensity: .6 }, o)), brass = std('#f0bb4e', { metalness: .7, roughness: .28, envMapIntensity: 1.2 });
  add(new T.PlaneGeometry(60, 19), new T.MeshBasicMaterial({ map: A.water() }), [0, 6.4, -5.2]);
  add(new T.SphereGeometry(1, 40, 16), std('#e6c07c', { roughness: 1, envMapIntensity: .35 }), [0, -.95, -3.2], [30, 1.12, 1.9]);
  add(new T.BoxGeometry(60, .16, .16), brass, [0, .03, -1.35]); add(new T.BoxGeometry(60, 1.2, .1), std('#8d3f38', { roughness: .45 }), [0, -.62, -1.35]);
  const bar = add(new T.BoxGeometry(52, .16, 8.4), new T.MeshPhysicalMaterial({ map: (() => { const t = A.terrazzo().clone(); t.repeat.set(18, 3); t.needsUpdate = true; return t; })(), roughness: .3, clearcoat: .5, envMapIntensity: .35, color: '#e2d6d3' }), [0, -.08, 4.35]); bar.receiveShadow = true;
  const weeds = [], bubbles = [];
  { const g1 = A.small(), ms = [std('#1d8a55'), std('#35ad6b'), std('#d8486a')]; [[-3.1, -3.0, 13, 0], [-2.3, -3.6, 17, 1], [2.45, -3.4, 16, 0], [3.2, -2.9, 12, 1], [-1.42, -3.9, 8, 2], [1.75, -3.9, 9, 2], [4.4, -3.4, 14, 0], [-4.5, -3.3, 15, 1]].forEach(([x, z, n, c]) => { let at = new T.Group(); at.position.set(x, .1, z); room.add(at); for (let i = 0; i < n; i++) { const l = new T.Mesh(g1, ms[c]); l.position.set(i % 2 ? .07 : -.07, .13, 0); l.scale.set(.11, .2, .03); l.rotation.z = i % 2 ? -.45 : .45; at.add(l); const nx = new T.Group(); nx.position.y = .22; at.add(nx); weeds.push(at); at = nx; } });
    const bm = new T.MeshBasicMaterial({ color: '#d8fff8', transparent: true, opacity: .55 }); for (let i = 0; i < 26; i++) { const b = add(g1, bm, [(Math.random() - .5) * 7, Math.random() * 8, -2.4 - Math.random() * 2], .015 + Math.random() * .035); b.userData.v = .3 + Math.random() * .5; bubbles.push(b); } }
  const fish = []; for (let i = 0; i < 13; i++) { const f = add(A.G('fish' + i % 4, A.FISH[i % 4]), sea, [0, 0, 0], .8 + (i % 3) * .18); f.userData = { k: i % 4, r: 2.4 + (i * 37 % 10) * .16, y: 1.5 + (i * 53 % 17) * .36, s: (.10 + (i * 29 % 7) * .018) * (i % 2 ? 1 : -1), p: i * 1.7, z: -2.6 - (i * 7 % 5) * .42 }; fish.push(f); }
  const purl = Toys.build(6, 'flop'); purl.root.position.set(.72, .13, -2.05); purl.root.scale.setScalar(.62); purl.root.rotation.y = -.1; room.add(purl.root);
  const [cb, cl] = A.chest(), chest = add(cb, vinyl, [-.72, .12, -2.1], 1.05, [0, .35, 0]), lid = new T.Mesh(cl, vinyl); lid.position.set(0, .26, -.16); chest.add(lid);
  const whale = add(A.whale(), new T.MeshBasicMaterial({ color: '#0c6472', transparent: true, opacity: .55 }), [-12, 3, -4.9], 1.5); whale.visible = false;
  const diver = Toys.build(1, 'plush'); diver.root.scale.setScalar(.6); diver.root.visible = false; room.add(diver.root); { const g = new T.Mesh(A.tor(.17, .045), std('#ff5d6e')); g.position.set(0, .74, .42); g.scale.set(1.7, .85, 1); g.rotation.x = -.45; diver.inner.add(g); const s = new T.Mesh(A.tube([[.30, .70, .40], [.44, .74, .34], [.46, 1.0, .25], [.46, 1.28, .22]], .04, 16), std('#ffd23f')); diver.inner.add(s); }
  let signs = null; const sign = new T.Mesh(new T.PlaneGeometry(3.7, .925), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false })); sign.position.z = -1.5; sign.rotation.z = .05; room.add(sign);
  const makeSigns = () => { signs = [A.neon('The Blue Cucumber', '#ff3f62'), A.neon('The Sea Cucumber', '#28e0d0')]; sign.material.map = signs[0]; sign.material.needsUpdate = true; };

  /* guests and their glasses */
  const bowl = A.lathe('coupe', [[0, 0], [.17, 0], [.17, .018], [.03, .035], [.02, .22], [.05, .26], [.22, .34], [.255, .43], [.25, .46]], 36), wine = A.lathe('wine', [[0, .275], [.05, .275], [.20, .345], [.235, .425], [0, .428]], 32);
  const crystal = new T.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .34, roughness: .03, clearcoat: 1, envMapIntensity: 1.8, side: T.DoubleSide, depthWrite: false });
  const seats = [-1, 0, 1].map((x, i) => { const g = new T.Group(); g.position.set(x * 1.42, 0, .98); room.add(g); const a = new T.Mesh(bowl, crystal), w = new T.Mesh(wine, std('#ffffff', { roughness: .15, emissive: '#000000' })); w.scale.set(.001, .001, .001); g.add(w, a); g.visible = false; return { x: x * 1.42, glass: g, wine: w, fig: null, full: 0, show: 0, need: null, id: null, bob: i * 2, cheer: 0 }; });

  /* ---------- bar top: everything here is measured in hundreds of pixels ---------- */
  const slab = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshPhysicalMaterial({ map: A.terrazzo(), roughness: .34, clearcoat: .4, envMapIntensity: .3, color: '#e6dcd9' })); slab.receiveShadow = true; top.add(slab);
  const strip = new T.Mesh(new T.BoxGeometry(1, 1, 1), brass); top.add(strip); const dish = new T.InstancedMesh(new T.CircleGeometry(.47, 40), new T.MeshBasicMaterial({ color: '#fff3ee', transparent: true, opacity: .42, depthWrite: false }), 36); top.add(dish);
  const CAP = 110, bags = [0, 1, 2, 3, 4, 5, 6].map(k => { const m = new T.InstancedMesh(A.itemGeo(k), k === 5 ? metal : candy, CAP); m.castShadow = true; m.frustumCulled = false; m.setColorAt(0, new T.Color('#fff')); m.count = 0; top.add(m); return m; });
  const liquid = new T.InstancedMesh(new T.CapsuleGeometry(.5, 1, 4, 14).rotateZ(Math.PI / 2), new T.MeshPhysicalMaterial({ roughness: .1, clearcoat: 1, envMapIntensity: .9 }), 80); liquid.frustumCulled = false; liquid.setColorAt(0, new T.Color('#fff')); liquid.count = 0; liquid.receiveShadow = true; top.add(liquid);
  let cells = [], nexts = [], loose = []; const piece = (k, x, y, s) => ({ k, x, y, z: .25, s: s == null ? 1 : s, r: 0, lift: 0, dim: 1, big: 1 });

  /* ---------- layout ---------- */
  let W = 1, H = 1, dpr = Math.min(devicePixelRatio || 1, 2), cell = 60, bx = 0, by = 0, roomH = 300, roomW = 1, wide = false, mode = 'title', camY = 1;
  const at = i => [bx + (i % N + .5) * cell, by + ((i / N | 0) + .5) * cell], up = x => [bx + (x + .5) * cell, by - .30 * cell];
  function layout() {
    W = innerWidth || 1; H = innerHeight || 1; R.setPixelRatio(dpr); R.setSize(W, H, false);
    wide = mode === 'play' && W > H * 1.15 && W > 700; roomW = W; let under = 0; const place = (id, css) => Object.assign($(id).style, css);
    if (mode === 'title') roomH = Math.round(H * .70);
    else if (wide) { // sideways tablet: lounge on the left, bar top on the right
      cell = Math.min((H - 92) / 6.72, W * .52 / 6.3); const bw = cell * 6 + 36; roomW = Math.round(W - bw); roomH = H; bx = roomW + 18; by = 12 + cell * .72;
      place('head', { right: bw + 'px' }); place('cards', { right: bw + 'px', top: H - 126 + 'px' }); place('foot', { left: roomW + 'px' }); place('say', { left: roomW + 10 + 'px' }); under = 138;
    } else {
      place('head', { right: 0 }); place('cards', { right: 0 }); place('foot', { left: 0 }); place('say', { left: '10px' });
      const hd = $('till').getBoundingClientRect().bottom, ft = $('foot').offsetHeight, cd = 108, span = Math.min(W, 640); cell = Math.min((span - 14) / 6, (H - hd - ft - cd - clamp(H * .14, 74, 118)) / 6.72); const bh = cell * 6.72; bx = (W - cell * 6) / 2; by = H - ft - 8 - cell * 6; const ct = by - .72 * cell - cd - 4; $('cards').style.top = ct + 'px'; roomH = Math.round(ct + 34);
    }
    if (mode === 'play') {
      const d = new T.Object3D(); for (let i = 0; i < 36; i++) { const [x, y] = at(i); d.position.set(x / 100, -y / 100, .012); d.scale.setScalar(cell / 100); d.updateMatrix(); dish.setMatrixAt(i, d.matrix); } dish.instanceMatrix.needsUpdate = true;
      cells.forEach((p, i) => { if (p) [p.x, p.y] = at(i); }); nexts.forEach((p, i) => { if (p) [p.x, p.y] = up(i); });
    }
    dish.visible = mode === 'play'; flat.left = 0; flat.right = W / 100; flat.top = 0; flat.bottom = -H / 100; flat.updateProjectionMatrix();
    const sl = wide ? roomW : 0, st = wide ? 0 : roomH; slab.scale.set((W - sl) / 100, (H - st) / 100, 1); slab.position.set((W + sl) / 200, -(st + H) / 200, 0); const uv = slab.geometry.attributes.uv; [[0, 1], [1, 1], [0, 0], [1, 0]].forEach(([u, v], i) => uv.setXY(i, u * (W - sl) / 520, v * (H - st) / 520)); uv.needsUpdate = true;
    wide ? strip.scale.set(.055, H / 100, .12) : strip.scale.set(W / 100, .055, .12); strip.position.set(wide ? roomW / 100 : W / 200, wide ? -H / 200 : -roomH / 100, .06); sunT.position.set(W / 200 - 5, -H / 200 + 7, 14); sunT.target.position.set(W / 200, -H / 200, 0);
    const asp = roomW / roomH, title = mode === 'title', hw = Math.max(title ? 2.25 : 2.12, (title ? 2.2 : 1.36) * asp), vh = hw / asp; camY = (title ? -.62 : -.50) + vh - 2 * vh * under / roomH; lens.fov = 26; lens.aspect = asp; const D = vh / Math.tan(13 * Math.PI / 180); lens.position.set(0, camY, D + .4); lens.lookAt(0, camY, 0); lens.updateProjectionMatrix(); lens.updateMatrixWorld();
    sign.visible = !title; const hb = title ? 0 : $('till').getBoundingClientRect().bottom, k = (D + .4 + 1.5) / D; sign.position.y = wide ? 2.75 : camY + vh * k * (1 - 2 * (hb + 4) / roomH) - .42; sign.scale.setScalar(clamp(hw * k * 2 / 4.1, .6, 1.25));
  }
  const px = v => { const p = v.clone().project(lens); return [(p.x + 1) / 2 * roomW, (1 - p.y) / 2 * roomH]; };

  /* ---------- motion ---------- */
  let anims = [], now = 0, epoch = 0; const ease = { lin: t => t, out: t => 1 - (1 - t) ** 3, in: t => t * t, io: t => t * t * (3 - 2 * t), back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, bounce: t => t < .72 ? (t / .72) ** 2 : 1 - .10 * Math.sin((t - .72) / .28 * Math.PI) };
  const tween = (ms, f, e, wait) => new Promise(done => anims.push({ t: -(wait || 0), ms, f, e: e || ease.out, done })), pause = ms => tween(ms, () => { }, ease.lin);
  function float(x, y, text, cls, ms) { const d = document.createElement('div'); d.className = 'fl ' + (cls || ''); d.textContent = text; document.body.append(d); const w = d.offsetWidth, h = d.offsetHeight; x = clamp(x - w / 2, 6, W - w - 6); tween(ms || 1300, k => { d.style.transform = `translate(${x}px,${y - h / 2 - ease.out(k) * 46}px) scale(${Math.min(1, .5 + k * 5)})`; d.style.opacity = k > .75 ? (1 - k) * 4 : 1; }, ease.lin).then(() => d.remove()); }
  let sayT = 0; const say = (html, sec) => { const s = $('say'); s.innerHTML = `<span>${html}</span>`; s.classList.add('on'); sayT = sec || 4; };

  /* ---------- drawing the till, cards and glasses ---------- */
  let S = null, busy = false, path = [], shown = 0, icons = []; const cards = [...document.querySelectorAll('.card')];
  const day = () => S.mode === 'week' ? B.DAYS[S.night] : 'Tonight’s shift';
  function till() { $('cash').textContent = '$' + Math.round(shown); $('rent').textContent = S.mode === 'week' ? 'Rent $' + S.rent : 'No rent tonight'; $('bar').firstChild.style.width = (S.mode === 'week' ? clamp(shown / S.rent, 0, 1) : 1) * 100 + '%'; const p = Math.max(0, S.pours); $('left').innerHTML = `<b>${p}</b><span>${p === 1 ? 'pour' : 'pours'}</span>`; $('left').classList.toggle('low', p <= 3); $('stir').textContent = S.stirs ? S.stirs > 1 ? `Stir, ${S.stirs}` : 'Stir' : 'Stirred'; $('stir').disabled = !S.stirs; $('spec').textContent = S.specials.length ? `Specials, ${S.specials.length}` : 'Specials'; }
  function card(i, pre) {
    const c = cards[i], q = seats[i]; if (!q.need) { c.className = 'card gone'; return; } const nm = B.REGULARS[q.id].name.replace('Professor ', 'Prof. ').replace('Madame ', 'Mme ').replace('Captain ', 'Capt. ');
    const f = pre && pre.fills.filter(x => x[0] === i), w = pre && pre.served.find(x => x[0] === i);
    c.className = 'card' + (S.first === i ? ' first' : '') + (w ? ' win' : ''); c.innerHTML = `<span class="nm">${nm}</span><span class="nd">${q.need.map(n => { const h = f ? f.filter(x => x[1] === n[0]).reduce((a, x) => a + x[2], 0) : 0, v = n[1] - h; return `<div class="${v ? h ? 'hit' : '' : 'ok'}"><img src="${icons[n[0]]}" alt="${B.KINDS[n[0]]}"><b>${v || '✓'}</b></div>`; }).join('')}</span><span class="wt${q.wait <= 2 ? ' low' : ''}">${q.wait === 1 ? 'Last pour' : 'Waits ' + q.wait}</span>${w ? `<span class="tip">$${w[2]}</span>` : ''}`;
    c.setAttribute('aria-label', `${nm} wants ${q.need.map(n => n[1] + ' ' + B.KINDS[n[0]]).join(', ')}. Waits ${q.wait} pours. Tap to serve first.`);
  }
  const col = new T.Color(); function drink(q) { const t = q.need ? q.need.reduce((a, n) => a + n[2], 0) : 1, d = q.need ? t - q.need.reduce((a, n) => a + n[1], 0) : 0; q.full = d / t; if (q.need && d) { const c = new T.Color(0, 0, 0); q.need.forEach(n => c.add(col.set(A.TINT[n[0]]).multiplyScalar((n[2] - n[1]) / d))); q.wine.material.color.copy(c); q.wine.material.emissive.copy(c).multiplyScalar(.25); } }
  function sit(i, quiet) {
    const g = S.guests[i], q = seats[i]; if (q.fig) { room.remove(q.fig); q.fig = null; } q.need = g ? g.need.map(n => n.slice()) : null; q.id = g && g.id; q.wait = g && g.wait; q.cheer = 0; q.glass.visible = !!g; drink(q); if (!g) return card(i);
    const f = q.fig = new T.Mesh(A.G('p' + g.id, () => A.person(g.id)), vinyl); f.castShadow = true; f.position.set(q.x, 0, -.22); f.rotation.y = -q.x * .10; room.add(f); card(i);
    if (!quiet) { f.position.y = -2.2; q.glass.scale.setScalar(.01); const e = epoch; tween(520, k => { if (e === epoch) f.position.y = -2.2 * (1 - k); }, ease.back); tween(300, k => q.glass.scale.setScalar(Math.max(.01, k)), ease.back, 260); Sound.play('door'); if (!P.met[g.id]) { P.met[g.id] = 1; const r = B.REGULARS[g.id]; if (P.taught >= 3) say(`<b>${r.name}</b>. ${r.trait}.`, 6); } }
  }
  function setBoard(quiet) { cells = S.board.map((k, i) => { const [x, y] = at(i), p = piece(k, x, y); if (!quiet && !calm) { p.y = y - H * .8 - (35 - i) * 6; tween(420 + (5 - (i / 6 | 0)) * 30, t => p.y = mix(y - H * .8 - (35 - i) * 6, at(i)[1], t), ease.bounce, (5 - (i / 6 | 0)) * 55 + i % 6 * 22); } return p; }); nexts = S.next.map((k, x) => piece(k, ...up(x), .46)); }

  /* ---------- pouring ---------- */
  let ptr = null; const hitCell = (x, y, r) => { const cx = (x - bx) / cell, cy = (y - by) / cell, i = Math.floor(cx), j = Math.floor(cy); if (i < 0 || j < 0 || i >= N || j >= N) return -1; return Math.hypot(cx - i - .5, cy - j - .5) < r ? j * N + i : -1; };
  const kindOf = p => { for (const c of p) if (S.board[c] < 5) return S.board[c]; return -1; };
  function extend(c) {
    if (c < 0 || !path.length || c === path[path.length - 1]) return; const b = path.indexOf(c); if (b === path.length - 2 && b >= 0) { path.pop(); Sound.play('unpick'); return look(); } if (b >= 0) return;
    const k = kindOf(path), q = S.board[c]; if (S.board[path[0]] === B.FIZZ || q === B.FIZZ || !B.near(c, path[path.length - 1]) || !(q === B.WILD || k < 0 || q === k)) return; path.push(c); Sound.play('pick', path.length - 1); buzz(8); look();
  }
  function look() { // what this pour would do, before you let go
    const k = path.length ? kindOf(path) : -1, fz = path.length && S.board[path[0]] === B.FIZZ; cells.forEach((p, i) => { const inp = path.includes(i); p.want = !path.length ? 1 : inp || fz ? 1 : S.board[i] === k || S.board[i] === B.WILD ? 1 : .40; p.up = inp ? 1 : 0; });
    const bub = $('bub'); let pre = null; if (path.length && B.check(S, path) >= 0) { const c = B.clone(S); pre = B.pour(c, path); }
    for (let i = 0; i < 3; i++) card(i, pre); if (!path.length) { bub.style.opacity = 0; return; }
    const tip = pre ? pre.served.reduce((a, s) => a + s[2], 0) : 0, m = B.minLen(S), t = !pre ? (path.length < m ? `${m - path.length} more` : '') : tip ? `$${tip} in tips${pre.times > 1 ? ', doubled up' : ''}` : pre.made ? pre.made[1] === B.FIZZ ? 'leaves champagne' : 'leaves a shaker' : pre.spill === pre.units ? 'nobody wants this' : pre.spill ? `spills ${pre.spill}` : 'no spill';
    bub.innerHTML = `<b>${fz ? 'Pop!' : pre ? pre.units : path.length}</b><span>${t}</span>`; const [x, y] = at(path[path.length - 1]), w = bub.offsetWidth; bub.style.transform = `translate(${clamp(x - w / 2, 6, W - w - 6)}px,${Math.max(70, y - cell * 1.05 - 64)}px)`; bub.style.opacity = 1;
  }
  canvas.addEventListener('pointerdown', e => {
    Sound.wake(); if (ptr != null) return; const x = e.clientX, y = e.clientY; if (mode === 'title' || (wide ? x < roomW : y < roomH)) return poke(x, y); if (!S || busy || S.over) return; const c = hitCell(x, y, .72); if (c < 0) return; ptr = e.pointerId; try { canvas.setPointerCapture(ptr); } catch (q) { } glow = null; path = [c]; Sound.play('pick', 0); buzz(8); look(); lx = x; ly = y;
  });
  let lx = 0, ly = 0, glow = null;
  canvas.addEventListener('pointermove', e => { if (e.pointerId !== ptr) return; const x = e.clientX, y = e.clientY, n = Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / (cell * .18))); for (let i = 1; i <= n; i++) extend(hitCell(mix(lx, x, i / n), mix(ly, y, i / n), .44)); lx = x; ly = y; });
  const drop = (e, no) => { if (e.pointerId !== ptr) return; ptr = null; const p = path; path = []; const ok = !no && B.check(S, p) >= 0; look(); if (ok) act(p); else if (p.length > 1) Sound.play('no'); };
  canvas.addEventListener('pointerup', e => drop(e)); canvas.addEventListener('pointercancel', e => drop(e, true));

  async function act(p) {
    busy = true; const e0 = epoch, dead = () => e0 !== epoch, first = S.first, before = shown, ev = B.pour(S, p); if (!ev) { busy = false; return; } save(); glow = null;
    // who gets which piece
    const queue = []; ev.fills.forEach(([g, k, n]) => { for (let i = 0; i < n; i++) queue.push([g, k]); }); const fly = ev.cells.map(c => cells[c]), order = ev.kind === B.FIZZ ? ev.cells : p, share = {};
    if (ev.kind === B.FIZZ) { Sound.play('pop'); buzz(40); } order.forEach((c, i) => { const q = cells[c]; if (!q) return; cells[c] = null; loose.push(q); q.want = 1; q.up = 0; let k = q.k < 5 ? q.k : ev.kind, j = queue.findIndex(a => a[1] === k); const g = j < 0 ? -1 : queue.splice(j, 1)[0][0]; const x0 = q.x, y0 = q.y, r0 = Math.random() * 6 - 3, wait = i * 42;
      if (g < 0) { const s = Math.random() < .5 ? -1 : 1; tween(520, t => { q.x = x0 + s * t * 60; q.y = y0 - Math.sin(t * 2.6) * 40 + t * t * 160; q.s = 1 - t; q.r = r0 * t; q.z = 1; }, ease.lin, wait).then(() => loose.splice(loose.indexOf(q), 1)); return; }
      const [tx, ty] = px(V(seats[g].x, .55, .98)); tween(400, t => { q.x = mix(x0, tx, t); q.y = mix(y0, ty, t) - Math.sin(t * Math.PI) * 60; q.s = mix(1, .42, t); q.r = r0 * t; q.z = 2; }, ease.io, wait).then(() => { loose.splice(loose.indexOf(q), 1); if (dead()) return; share[g] = (share[g] || 0) + 1; const todo = ev.fills.filter(f => f[0] === g), tot = order.filter(z => 1).length; todo.forEach(f => { const n = seats[g].need && seats[g].need.find(m => m[0] === f[1]); if (n && !f[3]) { const step = Math.min(f[2] - (f[4] || 0), Math.ceil(f[2] / Math.max(1, Math.min(tot, f[2])))); f[4] = (f[4] || 0) + step; n[1] = Math.max(0, n[1] - step); if (f[4] >= f[2]) f[3] = 1; } }); drink(seats[g]); card(g); Sound.play('glug', share[g]); }); });
    if (ev.made) { const [c, k] = ev.made, q = cells[c] = piece(k, ...at(c), 0); tween(360, t => q.s = t, ease.back, order.length * 42 + 60); Sound.play('shaker', 0, order.length * .042); }
    await pause(order.length * 42 + 430); if (dead()) return;
    ev.fills.forEach(f => { const n = seats[f[0]].need && seats[f[0]].need.find(m => m[0] === f[1]); if (n && !f[3]) n[1] = Math.max(0, n[1] - (f[2] - (f[4] || 0))); }); seats.forEach((q, i) => { drink(q); card(i); });
    if (p.length >= 9) { odd('whale'); whale.visible = true; Sound.play('whale'); tween(7000, k => { whale.position.x = mix(-9, 9, k); whale.position.y = 2.9 + Math.sin(k * 6) * .3; }, ease.lin).then(() => whale.visible = false); }
    // money
    if (ev.cash) tween(700, k => { shown = mix(before, Math.max(0, before + ev.cash), k); till(); }, ease.out); S.pours; till();
    ev.extra.forEach(([w, n], i) => tween(1, () => { }, ease.lin, i * 170).then(() => { if (!dead()) float(bx + cell * 3, by + cell * (1.4 + i * .75), `${n < 0 ? '−' : '+'}$${Math.abs(n)} ${w === 'inspector' ? 'inspector' : w === 'jazz' ? 'jazz night' : B.SPECIALS[w][1]}`, 's', 1500); }));
    if (ev.times > 1) { float(roomW / 2, roomH * (wide ? .3 : .52), ev.times > 2 ? 'Tips tripled!' : 'Double round!', 'b', 1900); Sound.play('big'); buzz(60); }
    for (const [i, id, t] of ev.served) { const q = seats[i]; q.cheer = 1; const [x, y] = px(V(q.x, 1.5, .2)); float(x, y, `+$${t}`, '', 1500); Sound.play('cash'); P.served++; if (id === 'thurian') { odd('damp'); if (!B.has(S, 'pearl') && S.mode === 'week') { S.specials.push('pearl'); S.stirs++; } } await pause(190); if (dead()) return; }
    if (ev.bonus) float(roomW - 60, 90, '+1 pour', 's', 1500);
    // things fall
    const old = cells.slice(); for (const [a, b] of ev.drops) if (a >= 0) cells[a] = null; const newest = [0, 0, 0, 0, 0, 0];
    ev.drops.forEach(([a, b, k]) => { const x = (b % N); let q; if (a >= 0) q = old[a]; else { const n = newest[x]++; if (n === 0 && nexts[x]) { q = nexts[x]; nexts[x] = null; } else { q = piece(k, up(x)[0], up(x)[1] - n * cell * .9, .46); q.hide = 1; } } if (!q) q = piece(k, up(x)[0], up(x)[1]); cells[b] = q; const y0 = q.y, s0 = q.s, d = Math.max(1, Math.abs(b - a) / N), n0 = a >= 0 ? 0 : -a / N | 0; tween(170 + d * 48, t => { q.y = mix(y0, at(b)[1], t); q.x = at(b)[0]; q.s = Math.min(1, mix(s0, 1, t * 2)); q.hide = 0; }, ease.bounce, n0 * 34).then(() => Sound.play('drop', b / N | 0)); });
    S.next.forEach((k, x) => { if (!nexts[x]) { const q = nexts[x] = piece(k, ...up(x), 0); tween(220, t => q.s = .46 * t, ease.back, 330); } });
    await pause(ev.drops.length ? 430 : 60); if (dead()) return;
    // the room
    ev.left.forEach(([i, id, n]) => { const q = seats[i], f = q.fig, [x, y] = px(V(q.x, 1.4, .2)); float(x, y, n ? `Left $${n}` : 'Walked out', 's', 1500); Sound.play('sad'); if (f) { q.fig = null; tween(460, k => { f.position.y = -2.3 * k; f.rotation.z = k * .3; }, ease.in).then(() => room.remove(f)); if (n) { shown += n; till(); } } });
    ev.served.forEach(([i]) => { const q = seats[i], f = q.fig; if (!f) return; q.fig = null; tween(420, k => { f.position.y = -2.3 * k; }, ease.in).then(() => room.remove(f)); });
    for (let i = 0; i < 3; i++) { const g = S.guests[i], q = seats[i]; if (g && !ev.sit.includes(i)) { q.wait = g.wait; card(i); } else if (!g) { q.need = null; q.glass.visible = false; card(i); } }
    if (ev.left.length || ev.served.length) await pause(300); if (dead()) return; ev.sit.forEach(i => sit(i));
    if (ev.prof !== undefined && ev.prof !== false && ev.prof !== true) { const c = ev.prof, q = cells[c]; if (S.board[c] === B.WILD && q) { q.k = 5; tween(400, t => { q.big = 1 + Math.sin(t * Math.PI) * .6; }, ease.lin); Sound.play('shaker'); } }
    if (ev.stir) { say('No matches left, so the bar stirred itself.', 3); await shuffle(); if (dead()) return; } sync(); shown = S.cash; till(); if (first !== S.first) cards.forEach((c, i) => card(i)); save();
    if (S.over) { await pause(500); if (!dead()) closing(); return; } busy = false; teach();
  }
  const sync = () => { S.board.forEach((k, i) => { if (!cells[i] || cells[i].k !== k) cells[i] = piece(k, ...at(i)); [cells[i].x, cells[i].y] = at(i); cells[i].s = 1; }); };
  async function shuffle() { Sound.play('stir'); buzz(40); const mid = [W / 2, by + cell * 3]; const from = cells.map(q => [q.x, q.y]); await tween(330, k => cells.forEach((q, i) => { const a = k * 5; const dx = from[i][0] - mid[0], dy = from[i][1] - mid[1], m = 1 - k * .75; q.x = mid[0] + (dx * Math.cos(a) - dy * Math.sin(a)) * m; q.y = mid[1] + (dx * Math.sin(a) + dy * Math.cos(a)) * m; q.r = k * 4; }), ease.in); cells.forEach((q, i) => { q.k = S.board[i]; }); const b = cells.map(q => [q.x, q.y]); await tween(380, k => cells.forEach((q, i) => { const [x, y] = at(i); q.x = mix(b[i][0], x, k); q.y = mix(b[i][1], y, k); q.r = 4 * (1 - k); }), ease.back); cells.forEach(q => q.r = 0); }

  /* ---------- teaching ---------- */
  function teach() {
    if (S.mode !== 'week' || P.taught >= 5) return; const L = ['Drag a line through <b>3 or more</b> of the same ingredient. Diagonals count.', 'Cards show what each guest wants. <b>Finish a card</b> and they pay.', '<b>Waits 5</b> means they leave after 5 more pours. Tap a card to serve that guest first.', 'A pour of <b>6 or more</b> leaves a shaker, which matches anything.', 'The small row shows <b>what falls next</b>. Finish two guests with one pour and tips double.'];
    say(L[P.taught], P.taught ? 7 : 60); if (P.taught === 0) glow = B.best(S, 60); P.taught++; keep();
  }
  /* ---------- sheets ---------- */
  let onShade = null; function sheet(html, acts, shade) { const s = $('sheet'); s.innerHTML = html; const r = document.createElement('div'); r.className = 'row' + (acts.length === 2 && acts[0][0].length < 15 && acts[1][0].length < 15 ? ' two' : ''); acts.forEach(([t, f, main]) => { const b = document.createElement('button'); b.className = 'btn' + (main ? ' main' : ''); b.textContent = t; b.onclick = () => { Sound.wake(); Sound.play('tap'); f(b); }; r.append(b); }); s.append(r); s.scrollTop = 0; $('shade').classList.add('on'); onShade = shade === undefined ? null : shade; }
  const shut = () => { $('shade').classList.remove('on'); onShade = null; }; $('shade').addEventListener('click', e => { if (e.target === $('shade') && onShade) onShade(); });
  const held = (s, sell) => s.length ? s.map(k => { const q = B.SPECIALS[k]; return `<${sell ? 'button' : 'div'} class="it held" data-sell="${k}"><b>${q[1]}</b><span>${q[2]}</span>${sell && k !== 'pearl' ? `<em>Sell $${B.sellFor(k)}</em>` : ''}</${sell ? 'button' : 'div'}>`; }).join('') : '<p>Nothing on the shelf yet. You can buy specials after closing.</p>';
  const HOW = () => `<h2>How to pour</h2><div class="how"><div><img src="${icons[0]}" alt=""><p><b>Drag through 3 or more</b> matching ingredients, in any direction. Lift to pour. Slide back to undo.</p></div><div><img src="${icons[3]}" alt=""><p><b>Fill the cards.</b> A finished card pays: bigger orders and shorter waits pay more.</p></div><div><img src="${icons[5]}" alt=""><p><b>6 or more</b> leaves a shaker. It matches anything and counts as 2.</p></div><div><img src="${icons[6]}" alt=""><p><b>8 or more</b> leaves champagne. Tap it to pour everything around it.</p></div><div><img src="${icons[4]}" alt=""><p><b>Finish two guests at once</b> and their tips double. Three at once, triple.</p></div><div><img src="${icons[2]}" alt=""><p><b>Make rent every night</b> for a week. Between nights, spend what’s left on specials. The landlord lets you off once a week.</p></div></div>`;
  function oddSheet(back) { const n = Object.keys(P.eggs).length; sheet(`<h2>Odd sea life</h2><p>${n === 6 ? 'You’ve seen all six. The Board asks that you tell no one.' : `${n} of 6 spotted. The Board has no comment.`}</p>` + Object.keys(EGGS).map(k => P.eggs[k] ? `<div class="it"><b>${EGGS[k][0]}</b><span>${EGGS[k][1]}</span></div>` : `<div class="it un"><b>Not seen yet</b><span>${EGGS[k][2]}</span></div>`).join(''), [['Back', back, true]], back); }
  function odd(k) { if (P.eggs[k]) return false; P.eggs[k] = 1; keep(); Sound.play('odd'); buzz(50); say(`Odd sea life, ${Object.keys(P.eggs).length} of 6. <b>${EGGS[k][0]}.</b> ${EGGS[k][1]}`, 7); if (mode === 'title') { float(W / 2, H * .45, EGGS[k][0], 's', 2400); } return true; }

  /* tapping things in the lounge */
  let pTap = 0, sTap = 0;
  function poke(x, y) {
    const near = (v, r) => { const [a, b] = px(v); return Math.hypot(a - x, b - y) < r; }, big = roomH / 300;
    if (diver.root.visible && near(diver.root.position.clone().add(V(0, .3, 0)), 34 * Math.sqrt(big))) { Sound.play('odd'); odd('snorkel'); return; }
    if (mode === 'play' || mode === 'title') for (let i = 0; i < 3; i++) if (seats[i].fig && near(V(seats[i].x, 1.0, 0), mode === 'title' ? 48 : 44)) { const r = B.REGULARS[seats[i].id]; seats[i].cheer = Math.max(seats[i].cheer, .6); Sound.play('clink', i); if (mode === 'play') say(`<b>${r.name}</b>. ${r.bio}. ${r.trait}.`, 6); else float(x, y - 40, r.name, 's', 1500); return; }
    if (near(V(.72, .42, -2.05), 32)) { purl.hop = 1; Sound.play('glug', pTap); if (++pTap >= 3) { pTap = 0; if (!odd('purl')) say('<b>Purl</b> waves a needle at you.', 3); } return; }
    if (near(V(-.72, .32, -2.1), 32)) { chestOpen = 3.2; Sound.play('clink', 2); if (!odd('chest')) say('“Act natural. <b>The Board.</b>”', 3); return; }
    if (mode === 'play' && Math.abs(y - px(sign.position)[1]) < 34) { Sound.play('buzz'); flick = .5; if (++sTap >= 5) { sTap = 0; seaT = 5; odd('sign'); } }
  }
  let chestOpen = 0, flick = 0, seaT = 0;

  /* ---------- a night, a week ---------- */
  function save() { if (S.mode === 'week') P.run = S; else P.shift = S; keep(); try { window.claude && claude.hot && claude.hot.snapshot(() => ({ play: mode === 'play' ? S && S.mode : null })); } catch (e) { } }
  function show(m) { mode = m; $('title').hidden = m !== 'title'; $('play').hidden = m !== 'play'; $('say').classList.remove('on'); $('bub').style.opacity = 0; path = []; ptr = null; glow = null; layout(); }
  function reset() { epoch++; anims = anims.filter(() => false); document.querySelectorAll('.fl').forEach(e => e.remove()); loose = []; cells = []; nexts = []; whale.visible = false; seats.forEach(q => { if (q.fig) room.remove(q.fig); q.fig = null; q.need = null; q.id = null; q.glass.visible = false; q.glass.scale.setScalar(1); q.full = q.show = 0; q.cheer = 0; }); cards.forEach(c => c.className = 'card gone'); busy = false; }
  function play(run, fresh) {
    S = run; reset(); shut(); show('play'); shown = S.cash; till(); if (S.over) { setBoard(true); return S.shop ? shop() : closing(); }
    setBoard(!fresh); busy = true; const e = epoch; const go = () => { if (e !== epoch) return; busy = false; for (let i = 0; i < 3; i++) if (S.guests[i]) tween(1, () => { }, ease.lin, i * 260).then(() => e === epoch && sit(i, false)); setTimeout(() => { if (e === epoch) { if (S.poured === 0) teach(); } }, 900); };
    const tw = B.TWISTS[S.twist]; if (fresh && S.mode === 'nightly') sheet(`<h2>Tonight’s shift</h2><p>20 pours, no rent. Everyone in the world gets the same bar tonight, with these specials on the shelf.</p>${held(S.specials)}`, [['Start pouring', () => { shut(); go(); }, true]]); else if (fresh && tw[0]) sheet(`<h2>${B.DAYS[S.night]}</h2><div class="it"><b>${tw[0]}</b><span>${tw[1]}.</span></div><p>Rent is $${S.rent} tonight. You hold $${S.cash}.</p>`, [['Open the doors', () => { shut(); go(); }, true]]); else { if (fresh) say(`<b>${day()}.</b> Rent is $${S.rent}. You have ${S.pours} pours.`, 3.5); pause(fresh && !calm ? 700 : 50).then(go); }
    save();
  }
  function closing() {
    busy = true; if (S.mode === 'nightly') { const n = P.shiftNo, o = P.nights[n], best = !o || S.cash > o.cash; if (best) P.nights[n] = { cash: S.cash, served: S.stats.served, best: S.stats.best }; P.shift = null; keep(); Sound.play('big'); const line = `The Blue Cucumber, shift ${n}\n$${S.cash} in tips, ${S.stats.served} served, longest pour ${S.stats.best}`;
      return sheet(`<h2>Last call</h2><div class="sum"><div><span>Guests served</span><span>${S.stats.served}</span></div><div><span>Longest pour</span><span>${S.stats.best}</span></div><div><span>Tips</span><span>$${S.cash}</span></div></div><p>${best ? 'Your best try at tonight’s shift.' : `Your best tonight is $${P.nights[n].cash}.`} A new bar opens tomorrow.</p>`, [[App ? 'Share result' : 'Copy result', b => { if (App) return App.share(line); const ok = () => b.textContent = 'Copied', no = () => b.textContent = 'Couldn’t copy'; try { navigator.clipboard.writeText(line).then(ok, no); } catch (e) { no(); } }, true], ['Try again', () => nightly(true)], ['Home', home]]); }
    const made = S.cash - S.start, o = B.close(S); S.settled = o; P.best = Math.max(P.best, S.cash + o.rent);
    const sum = `<div class="sum"><div><span>Taken tonight</span><span>$${made}</span></div>${o.jar ? `<div><span>Savings jar</span><span>+$${o.jar}</span></div>` : ''}<div><span>Rent</span><span>−$${o.rent}</span></div><div><span>${o.ok ? 'Yours to keep' : 'Short by'}</span><span>$${o.ok ? o.left : o.short}</span></div></div>`;
    if (!o.ok) { P.run = null; keep(); Sound.play('lose'); return sheet(`<h2>Closed for good</h2>${sum}<p>You lasted until ${B.DAYS[S.night]} and served ${S.stats.served} guests. The fish will miss you.</p>`, [['Start a new week', () => newWeek(S.tier), true], ['Home', home]]); }
    if (o.last) { P.run = null; P.wins[S.tier]++; const nx = B.TIERS[S.tier + 1]; keep(); Sound.play('big'); buzz(80); confetti(); return sheet(`<h2>The week is yours</h2>${sum}<p>Seven nights, ${S.stats.served} guests served, longest pour ${S.stats.best}. The critic is writing something nice.${nx ? ` <b>${nx.name}</b> is open to you now.` : ''} Also, there’s someone new in the tank.</p>`, [[nx ? `Try ${nx.name}` : 'Another week', () => newWeek(Math.min(2, S.tier + 1)), true], ['Home', home]]); }
    B.stock(S); save(); Sound.play('cash'); sheet(`<h2>${B.DAYS[S.night]} is done</h2>${sum}${o.favor ? `<p>You came up short. The landlord lets it slide <b>once</b>, and adds $${S.owed} to tomorrow’s rent.</p>` : ''}`, [['See what’s for sale', shop, true]]);
  }
  function shop() {
    shown = S.cash; $('cash').textContent = '$' + S.cash; const n = S.night + 1, rent = B.rentOf(n, S.tier, 'none') + (S.owed || 0), full = S.specials.filter(k => k !== 'pearl').length >= MAX;
    sheet(`<h2>After hours</h2><p>You hold <b>$${S.cash}</b>. ${B.DAYS[n]}’s rent is <b>$${rent}</b>, and savings count toward it.</p>${S.shop.length ? S.shop.map(k => { const q = B.SPECIALS[k]; return `<button class="it${S.cash < q[0] || full ? ' no' : ''}" data-buy="${k}"><b>${q[1]}</b><span>${q[2]}</span><em>$${q[0]}</em></button>`; }).join('') : '<p>Shelf’s empty.</p>'}${S.specials.length ? `<h3>On your shelf${full ? ', and it’s full' : ''}</h3>` + held(S.specials, true) : ''}`, [[`Restock, $${S.fresh}`, () => { if (S.cash < S.fresh) return Sound.play('no'); const f = S.fresh; S.cash -= f; B.stock(S); S.fresh = f + 3; Sound.play('stir'); save(); shop(); }], [`Open ${B.DAYS[n]}`, () => { B.nextNight(S); play(S, true); }, true]]);
    $('sheet').querySelectorAll('[data-buy]').forEach(b => b.onclick = () => { const k = b.dataset.buy, c = B.SPECIALS[k][0]; if (S.cash < c || full) return Sound.play('no'); S.cash -= c; S.specials.push(k); S.shop.splice(S.shop.indexOf(k), 1); Sound.play('cash'); buzz(20); save(); shop(); });
    $('sheet').querySelectorAll('button[data-sell]').forEach(b => b.onclick = () => { const k = b.dataset.sell; if (k === 'pearl') return Sound.play('no'); if (!b.dataset.sure) { b.dataset.sure = 1; b.querySelector('em').textContent = 'Sure?'; return Sound.play('tap'); } S.cash += B.sellFor(k); S.specials.splice(S.specials.indexOf(k), 1); Sound.play('cash'); save(); shop(); });
  }
  const seed = () => (Math.random() * 2147483647) | 0;
  function newWeek(t) { const s = B.newWeek(seed(), t); if (P.eggs.damp && Math.random() < .5) s.odd = 0; P.tier = t; play(s, true); }
  function pickWeek() { const most = P.wins[1] ? 2 : P.wins[0] ? 1 : 0; const go = t => P.run ? sheet('<h2>New week?</h2><p>This closes the week you have open.</p>', [['Keep it', shut], ['New week', () => newWeek(t), true]], shut) : newWeek(t); if (!most) return go(0); sheet('<h2>How strong?</h2>' + B.TIERS.map((q, i) => `<button class="it${i > most ? ' un' : ''}" data-t="${i}" ${i > most ? 'disabled' : ''}><b>${q.name}</b><span>${i > most ? `Finish a ${B.TIERS[i - 1].name} week to unlock` : q.note + (P.wins[i] ? `. Won ${P.wins[i]}` : '')}</span></button>`).join(''), [['Back', shut]], shut); $('sheet').querySelectorAll('[data-t]').forEach(b => b.onclick = () => { Sound.play('tap'); go(+b.dataset.t); }); }
  function nightly(again) { const n = today(); if (P.shift && P.shiftNo === n && !again) return play(P.shift, false); P.shiftNo = n; play(B.newNightly(n * 7919 + 11), true); }
  function home() {
    S = null; reset(); shut(); show('title'); const ids = Object.keys(B.REGULARS).slice(0, 9).sort(() => Math.random() - .5).slice(0, 3); if (Math.random() < .22) ids[2] = 'thurian';
    ids.forEach((id, i) => { const q = seats[i]; q.id = id; const f = q.fig = new T.Mesh(A.G('p' + id, () => A.person(id)), vinyl); f.castShadow = true; f.position.set(q.x, 0, -.22); f.rotation.y = -q.x * .1; room.add(f); q.glass.visible = true; q.full = .9; q.wine.material.color.set(A.TINT[i * 2]); q.wine.material.emissive.set(A.TINT[i * 2]).multiplyScalar(.25); });
    $('tGo').textContent = P.run ? `Back to ${B.DAYS[P.run.night]}` : 'Open the bar'; $('tNew').hidden = !P.run && !P.wins[0]; $('tOdd').style.gridColumn = $('tNew').hidden ? '1/-1' : ''; const t = P.nights[today()]; $('tNight').textContent = t ? `Tonight, $${t.cash}` : 'Tonight’s shift';
  }
  const goBack = () => { if ($('shade').classList.contains('on')) { if (onShade) { onShade(); return true; } if (mode === 'title') { shut(); return true; } home(); return true; } if (mode === 'play') { home(); return true; } return false; };
  function menu() { sheet(`<h2>${day()}</h2><p>${S.mode === 'week' ? B.TIERS[S.tier].name + '. ' : ''}Your bar is saved. Leave whenever you like.</p>`, [['Keep pouring', shut, true], ['How to pour', () => sheet(HOW(), [['Got it', shut, true]], shut)], ['Odd sea life', () => oddSheet(shut)], [P.sound ? 'Turn sound off' : 'Turn sound on', b => { sound(); b.textContent = P.sound ? 'Turn sound off' : 'Turn sound on'; }], ['Go home', home]], shut); }
  const paper = []; function confetti() { for (let i = 0; i < 60; i++) { const q = piece(i % 5, W * Math.random(), -40 - Math.random() * 300, .35 + Math.random() * .3); q.z = 3; q.up = 0; loose.push(q); const x = q.x, y = q.y, r = Math.random() * 8 - 4; tween(2600 + Math.random() * 1400, k => { q.y = y + k * (H + 380); q.x = x + Math.sin(k * 7 + r) * 30; q.r = r * k * 2; }, ease.lin).then(() => loose.splice(loose.indexOf(q), 1)); } }
  const sound = () => { P.sound = !P.sound; Sound.set(P.sound); keep(); face(); }, face = () => document.querySelectorAll('[data-snd]').forEach(b => { b.innerHTML = `<svg viewBox="0 0 32 32"><path d="M5 12.500v7h5l7 6v-19l-7 6Z"/>${P.sound ? '<path d="M22 12a6 6 0 0 1 0 8M25.500 8a11 11 0 0 1 0 16"/>' : '<path d="m22 13 6 6M28 13l-6 6"/>'}</svg>`; b.setAttribute('aria-label', P.sound ? 'Turn sound off' : 'Turn sound on'); });
  const tap = (el, f) => el.onclick = () => { Sound.wake(); Sound.play('tap'); f(); };
  document.querySelectorAll('[data-snd]').forEach(b => b.onclick = sound); tap($('tGo'), () => P.run ? play(P.run, false) : pickWeek()); tap($('tNight'), () => nightly(!!P.nights[today()] && !P.shift)); tap($('tHow'), () => sheet(HOW(), [['Got it', shut, true]], shut)); tap($('tOdd'), () => oddSheet(shut)); tap($('tNew'), pickWeek); tap($('menu'), () => { if (!busy) menu(); });
  tap($('spec'), () => sheet(`<h2>House specials</h2>${held(S.specials)}`, [['Back to the bar', shut, true]], shut)); $('hint').onclick = () => { if (busy || S.over) return; Sound.play('tap'); glow = B.best(S, 90); say('This pour looks good. You can probably do better.', 3); };
  $('stir').onclick = async () => { if (busy || S.over || !S.stirs) return; busy = true; const e = epoch; B.stir(S); save(); till(); glow = null; await shuffle(); if (e === epoch) { sync(); busy = false; } };
  cards.forEach((c, i) => c.onclick = () => { if (busy || !seats[i].need) return; S.first = S.first === i ? -1 : i; Sound.play('clink', i); save(); cards.forEach((_, j) => card(j)); say(S.first === i ? `<b>${B.REGULARS[S.guests[i].id].name}</b> gets served first.` : 'Serving left to right.', 2.2); });

  /* ---------- frame ---------- */
  const o3 = new T.Object3D(), c3 = new T.Color(), cnt = new Array(7); let last = 0, slow = 16, frames = 0;
  function drawTop(dt) {
    cnt.fill(0); const u = cell / 100, put = q => { const k = q.k, n = cnt[k]; if (n >= CAP || q.hide) return; q.lift = mix(q.lift, q.up || 0, Math.min(1, dt * 18)); q.dim = mix(q.dim, q.want == null ? 1 : q.want, Math.min(1, dt * 14)); const g = glow && cells[glow[0]] && glow.some(c => cells[c] === q) ? .5 + .5 * Math.sin(now * 6) : 0, s = q.s * u * (1 + q.lift * .16 + g * .13) * q.big; o3.position.set(q.x / 100, -q.y / 100 + q.lift * .03, .20 + (q.z - .25) * .3 + q.lift * .30); o3.rotation.set(0, 0, q.r + (q.lift ? Math.sin(now * 9 + q.x) * .07 * q.lift : 0)); o3.scale.setScalar(Math.max(.0001, s)); o3.updateMatrix(); bags[k].setMatrixAt(n, o3.matrix); bags[k].setColorAt(n, c3.setScalar(q.dim)); cnt[k]++; };
    if (mode === 'play') { cells.forEach(q => q && put(q)); if (S && S.twist !== 'blackout') nexts.forEach(q => q && put(q)); } loose.forEach(put); bags.forEach((b, k) => { b.count = cnt[k]; b.instanceMatrix.needsUpdate = true; b.instanceColor.needsUpdate = true; });
    let n = 0; const line = path.length > 1 ? path : glow; if (line && mode === 'play') { c3.set(A.TINT[Math.max(0, S.board[line[0]] < 5 ? S.board[line[0]] : kindOf(line))]); if (path.length < 2) c3.lerp(new T.Color('#fff'), .45); for (let i = 1; i < line.length; i++) { const [a, b] = at(line[i - 1]), [c, d] = at(line[i]), l = Math.hypot(c - a, d - b) / 100; o3.position.set((a + c) / 200, -(b + d) / 200, .04); o3.rotation.set(0, 0, -Math.atan2(d - b, c - a)); o3.scale.set(l * .62, .17 * u / .6 * .75, .05); o3.updateMatrix(); liquid.setMatrixAt(n, o3.matrix); liquid.setColorAt(n++, c3); } } liquid.count = n; liquid.instanceMatrix.needsUpdate = true; liquid.instanceColor.needsUpdate = true;
  }
  function drawRoom(dt) {
    weeds.forEach((w, i) => w.rotation.z = Math.sin(now * .9 + i * .3) * .05); bubbles.forEach(b => { b.position.y += b.userData.v * dt; if (b.position.y > 9) { b.position.y = .2; b.position.x = (Math.random() - .5) * 7; } });
    fish.forEach(f => { const d = f.userData, a = now * d.s + d.p, x = Math.sin(a) * d.r * 1.25, v = Math.cos(a) * d.s; f.position.set(x, d.y + Math.sin(now * .8 + d.p) * .10 + (d.k === 3 ? Math.sin(now * 1.6 + d.p) * .10 : 0), d.z + Math.cos(a) * .35); if (d.k !== 3) { f.rotation.y = mix(f.rotation.y, v > 0 ? 0 : Math.PI, Math.min(1, dt * 4)); f.rotation.z = Math.sin(now * 5 + d.p) * .05; } });
    purl.hop = Math.max(0, (purl.hop || 0) - dt * 2); purl.root.position.y = .13 + Math.sin(purl.hop * Math.PI) * .22; purl.inner.rotation.z = Math.sin(now * 1.3) * .05; purl.needles.forEach((q, i) => q.rotation.x = -.35 - Math.max(0, Math.sin(now * 3 + i * 3.1)) * .3); purl.wink(now % 4.2 < .14);
    chestOpen = Math.max(0, chestOpen - dt); lid.rotation.x = mix(lid.rotation.x, chestOpen ? -1.1 : -.06 - Math.max(0, Math.sin(now * .7)) * .12, Math.min(1, dt * 8));
    if (P.wins[0] + P.wins[1] + P.wins[2]) { diver.root.visible = true; const a = now * .22; diver.root.position.set(Math.sin(a) * 1.9, 1.9 + (mode === 'title' ? 1.6 : 0) + Math.sin(now * 1.1) * .12, -2.0); diver.root.rotation.y = Math.cos(a) > 0 ? .7 : -.7; diver.root.rotation.z = Math.cos(a) > 0 ? -.3 : .3; }
    flick = Math.max(0, flick - dt); seaT = Math.max(0, seaT - dt); if (signs) { const m = signs[seaT ? 1 : 0]; if (sign.material.map !== m) sign.material.map = m; sign.material.opacity = flick && Math.sin(now * 60) > 0 ? .25 : .97; }
    seats.forEach(q => { q.show = mix(q.show, q.full, Math.min(1, dt * 7)); const l = q.show; q.wine.visible = l > .02; const w = .45 + .55 * l; q.wine.scale.set(w, 1, w); q.wine.position.y = -.0; q.wine.scale.y = Math.max(.01, 1); q.wine.position.y = -(1 - l) * .012; q.cheer = Math.max(0, q.cheer - dt * 1.1); const f = q.fig; if (f) { const h = calm ? 0 : Math.sin(now * 1.8 + q.bob) * .012, c = Math.abs(Math.sin(q.cheer * 9)) * q.cheer * .16; f.scale.set(1 - h * .4, 1 + h + c, 1); f.rotation.z = Math.sin(now * .9 + q.bob) * .02 + (q.need && q.wait <= 1 ? Math.sin(now * 13) * .015 : 0); } q.glass.position.y = Math.sin(clamp(q.cheer, 0, 1) * Math.PI) * .22; });
  }
  function frame(ms) {
    requestAnimationFrame(frame); const dt = Math.min(.05, (ms - last) / 1000 || 0), raw = ms - last; last = ms; now += dt; const a = anims; anims = []; for (const q of a) { q.t += dt * 1000; if (q.t < 0) { anims.push(q); continue; } const k = Math.min(1, q.t / q.ms); q.f(q.e(k), k); if (k < 1) anims.push(q); else q.done(); }
    if (sayT > 0) { sayT -= dt; if (sayT <= 0) $('say').classList.remove('on'); } drawRoom(dt); drawTop(dt); if (window.__skipDraw) return;
    R.setScissorTest(false); R.setViewport(0, 0, W, H); R.clear(); R.setViewport(0, H - roomH, roomW, roomH); R.setScissor(0, H - roomH, roomW, roomH); R.setScissorTest(true); R.render(room, lens); R.setScissorTest(false); R.setViewport(0, 0, W, H); R.clearDepth(); R.render(top, flat);
    if (raw < 200 && ++frames > 40) { slow = slow * .95 + raw * .05; if (frames > 130 && slow > 25 && dpr > 1) { dpr = Math.max(1, dpr - .35); frames = 0; slow = 16; layout(); } }
  }
  function photos() { // little portraits of the ingredients for the cards
    const n = 112, s = new T.Scene(), c = new T.OrthographicCamera(-.56, .56, .56, -.56, .1, 10); c.position.z = 4; s.environment = env; const l = new T.DirectionalLight('#fff0df', 1.05); l.position.set(-2, 3, 5); s.add(l); R.setPixelRatio(1); R.setSize(n, n, false); R.setClearColor(0, 0);
    icons = [0, 1, 2, 3, 4, 5, 6].map(k => { const m = new T.Mesh(A.itemGeo(k), k === 5 ? metal : candy); s.add(m); R.setViewport(0, 0, n, n); R.clear(); R.render(s, c); s.remove(m); const v = document.createElement('canvas'); v.width = v.height = n; v.getContext('2d').drawImage(canvas, 0, 0); return v.toDataURL(); }); R.setClearColor('#f7cfc6', 1);
  }
  canvas.addEventListener('webglcontextlost', e => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => { try { sessionStorage.setItem('cucumber-back', mode === 'play' && S ? S.mode : ''); } catch (e) { } location.reload(); });
  addEventListener('resize', layout); addEventListener('keydown', e => { if (e.key === 'Escape') goBack(); });
  function start(d) {
    let back = d && d.play; if (!back) try { back = sessionStorage.getItem('cucumber-back'); setTimeout(() => { try { sessionStorage.removeItem('cucumber-back'); } catch (e) { } }, 5000); } catch (e) { }
    photos(); face(); Sound.set(P.sound); makeSigns(); if (back === 'week' && P.run) play(P.run, false); else if (back === 'nightly' && P.shift && P.shiftNo === today()) play(P.shift, false); else home(); requestAnimationFrame(frame);
    if (document.fonts && document.fonts.load) document.fonts.load('150px Yellowtail').then(() => { makeSigns(); layout(); }).catch(() => { });
  }
  window.CUCUMBER = { get s() { return { S, P, mode, busy, path, cell, roomH, calls: R.info.render }; }, act, best: () => B.best(S, 60), at, play, newWeek, nightly, home, shop, menu, poke, px, seats, odd, back: goBack, cells: () => cells };
  const hot = window.claude && claude.hot; if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
