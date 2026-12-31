/* The Tuckins themselves: five plush figures in six finishes, built from code.
   Every figure is one unit wide, stands on y = 0 and faces +z. */
(function () {
  'use strict';
  const T = THREE;
  if ('enabled' in T.ColorManagement) T.ColorManagement.enabled = true; else T.ColorManagement.legacyMode = false;

  const CAST = [null,
    { name: 'Blink', animal: 'chick', line: 'Not tired. Has never been tired.', body: '#ffbe1f', belly: '#ffeaa0', trim: '#ff8a3c', dark: '#d98a12', width: .52 },
    { name: 'Nod', animal: 'bunny', line: 'Just resting one ear.', body: '#ff7598', belly: '#ffd3de', trim: '#ffc2d1', dark: '#d65177', width: .62 },
    { name: 'Doze', animal: 'frog', line: 'Halfway through a yawn since Tuesday.', body: '#43b85c', belly: '#d3f2b4', trim: '#ffd84f', dark: '#2f8f49', width: .74 },
    { name: 'Snooze', animal: 'dragon', line: 'Breathes fire. Mostly snores smoke.', body: '#9170ee', belly: '#ddcdfd', trim: '#ffb45c', dark: '#6f4fc4', width: .86 },
    { name: 'Slumber', animal: 'bear', line: 'Asleep before the story starts.', body: '#2f6fdc', belly: '#bdd9ff', trim: '#ff5d5d', dark: '#2453a8', width: 1.0 },
    { name: 'Purl', animal: 'sea cucumber', line: 'Our biggest flop. Our favorite.', body: '#c43d86', belly: '#ffd0e4', trim: '#ffb02e', dark: '#8f2260', width: 1 }];

  const FINISHES = [
    { id: 'plush', name: 'Plush', note: 'The one that gets hugged' },
    { id: 'pajama', name: 'Pajama', note: 'Striped flannel, buttoned wrong' },
    { id: 'ginger', name: 'Gingerbread', note: 'Do not dunk' },
    { id: 'sprinkle', name: 'Sprinkle', note: 'Glazed vinyl, zero calories' },
    { id: 'galaxy', name: 'Galaxy', note: 'Up way past bedtime' },
    { id: 'gold', name: 'Golden', note: 'The rare one. Heavier than it looks' }];

  /* ---------- textures ---------- */
  function canvasTex(w, h, draw, srgb) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    const t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4;
    if (srgb) t.encoding = T.sRGBEncoding;
    return t;
  }
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const once = {};
  const tex = (k, f) => once[k] || (once[k] = f());
  const furTex = () => tex('fur', () => canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const v = 90 + rnd() * 165 | 0, x = rnd() * w, y = rnd() * h, r = 2.2 + rnd() * 1.8;
      const q = g.createRadialGradient(x, y, 0, x, y, r);
      q.addColorStop(0, `rgba(${v},${v},${v},1)`); q.addColorStop(1, `rgba(${v},${v},${v},0)`);
      g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
  }));
  const wovenTex = () => tex('woven', () => canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { const v = 90 + rnd() * 90 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(rnd() * w, rnd() * h, 2, 1.5); }
  }));
  const skinTex = (fin, a, b, c) => tex(fin + a + b, () => canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = a; g.fillRect(0, 0, w, h);
    const spot = (n, f) => { for (let i = 0; i < n; i++) { const v = Math.acos(1 - 2 * rnd()) / Math.PI, sx = 1 / Math.max(.18, Math.sin(v * Math.PI)); g.save(); g.translate(rnd() * w, v * h); g.scale(sx, 1); f(i); g.restore(); } };
    if (fin === 'pajama') {
      for (let i = 0; i < 16; i++) { g.fillStyle = b; g.fillRect(i * 64, 0, 26, h); g.fillStyle = c; g.fillRect(i * 64 + 42, 0, 5, h); }
    } else if (fin === 'sprinkle') {
      const cols = ['#ff4f7b', '#ffd23f', '#38b6ff', '#ffffff', '#45cf7a', '#ff8b3d'];
      spot(240, i => { g.rotate(rnd() * 6.3); g.strokeStyle = cols[i % 6]; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.stroke(); });
    } else if (fin === 'galaxy') {
      spot(26, i => { const r = 60 + rnd() * 90, q = g.createRadialGradient(0, 0, 0, 0, 0, r); q.addColorStop(0, i % 2 ? b : c); q.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = .55; g.fillStyle = q; g.fillRect(-r, -r, 2 * r, 2 * r); });
      spot(420, () => { g.fillStyle = '#fff'; g.globalAlpha = .4 + rnd() * .6; g.beginPath(); g.arc(0, 0, .8 + rnd() * 2.4, 0, 7); g.fill(); });
    } else if (fin === 'ginger') {
      for (let i = 0; i < 2600; i++) { g.fillStyle = rnd() < .5 ? 'rgba(90,40,10,.12)' : 'rgba(255,210,150,.10)'; g.beginPath(); g.arc(rnd() * w, rnd() * h, 1 + rnd() * 4, 0, 7); g.fill(); }
    }
  }, true));

  /* ---------- materials ---------- */
  const shade = (hex, k) => { const c = new T.Color(hex); return k > 0 ? c.lerp(new T.Color('#fff'), k) : c.lerp(new T.Color('#000'), -k); };
  function palette(size, fin) {
    const c = Object.assign({}, CAST[size]);
    if (fin === 'ginger') { c.body = '#b8692f'; c.belly = '#fff6ea'; c.trim = '#fff6ea'; c.dark = '#7d421a'; }
    if (fin === 'gold') { c.body = '#ffc23d'; c.belly = '#ffe7a6'; c.trim = '#ffdf8a'; c.dark = '#c98412'; }
    if (fin === 'galaxy') { c.glow = c.body; c.belly = shade(c.body, .25).getStyle(); c.body = '#231a52'; c.dark = '#140f36'; c.trim = shade(c.glow, .15).getStyle(); }
    return c;
  }
  function material(fin, color, role, P) {
    const col = new T.Color(color), body = role === 'body';
    const m = new T.MeshPhysicalMaterial({ color: col, roughness: .9, envMapIntensity: .55 });
    if (fin === 'plush') { m.sheen = .6; m.sheenRoughness = .5; m.sheenColor = shade(color, .4); m.bumpMap = wovenTex(); m.bumpScale = .004; }
    if (fin === 'pajama') { m.bumpMap = wovenTex(); m.bumpScale = .004; if (body) { m.color.set('#fff'); m.map = skinTex(fin, P.body, '#fffaf0', P.dark); } }
    if (fin === 'ginger') { m.roughness = .75; m.bumpMap = wovenTex(); m.bumpScale = .008; if (body) { m.color.set('#fff'); m.map = skinTex(fin, P.body, '', ''); } }
    if (fin === 'sprinkle') { m.roughness = .22; m.clearcoat = 1; m.clearcoatRoughness = .08; m.envMapIntensity = .8; if (body) { m.color.set('#fff'); m.map = skinTex(fin, P.body, '', ''); } }
    if (fin === 'galaxy') { m.roughness = .25; m.clearcoat = 1; m.clearcoatRoughness = .05; m.envMapIntensity = .8; if (body) { m.color.set('#fff'); m.map = skinTex(fin, P.body, P.glow, '#4b5df0'); m.emissive = new T.Color('#fff'); m.emissiveMap = m.map; m.emissiveIntensity = .35; } }
    if (fin === 'gold') { m.metalness = 1; m.roughness = role === 'belly' ? .42 : .2; m.envMapIntensity = 1.7; }
    return m;
  }
  const inkMat = new T.MeshPhysicalMaterial({ color: '#1d1420', roughness: .12, clearcoat: 1, envMapIntensity: .9 });
  const whiteMat = new T.MeshBasicMaterial({ color: '#fff' });
  const brassMat = new T.MeshStandardMaterial({ color: '#ffc93f', metalness: .45, roughness: .3, envMapIntensity: .9 });
  const tapeMat = new T.MeshStandardMaterial({ color: '#3a2236', roughness: .9 });

  /* ---------- the bean every Tuckin is sewn from ---------- */
  const bean = (x, y, z, out) => { // point on the unit sphere -> point on the body, pushed out
    const k = .5 + (out || 0), wide = 1 - .13 * y - .05 * y * y;
    return [x * k * wide, Math.max(.012, y * (k - .02) + .47), z * k * wide];
  };
  const dir = (az, el) => [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)];
  const on = (az, el, out) => new T.Vector3(...bean(...dir(az, el), out));
  function beanGeo(out, a, b) {
    const g = new T.SphereGeometry(1, a || 40, b || 28), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, ...bean(p.getX(i), p.getY(i), p.getZ(i), out));
    g.computeVertexNormals();
    // weld the seam so no line shows down the back
    const n = g.attributes.normal, w = (a || 40) + 1;
    for (let r = 0; r <= (b || 28); r++) { const i = r * w, j = i + w - 1, v = new T.Vector3(n.getX(i) + n.getX(j), n.getY(i) + n.getY(j), n.getZ(i) + n.getZ(j)).normalize(); n.setXYZ(i, v.x, v.y, v.z); n.setXYZ(j, v.x, v.y, v.z); }
    return g;
  }
  const FUR = 9, geo = {};
  const G = (k, f) => geo[k] || (geo[k] = f());
  const ball = () => G('ball', () => new T.SphereGeometry(1, 22, 16));
  function patchGeo(caz, cel, raz, rel, out) { // a rounded patch lying on the body
    const rings = 8, seg = 36, v = [], idx = [];
    for (let r = 0; r <= rings; r++) for (let s = 0; s < seg; s++) {
      const a = s / seg * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), k = r / rings;
      const sq = Math.pow(Math.pow(Math.abs(c), 2.6) + Math.pow(Math.abs(q), 2.6), -1 / 2.6);
      const o = on(caz + c * raz * k * sq, cel + q * rel * k * sq, (out || .012) * (1 - Math.pow(k, 6)));
      v.push(o.x, o.y, o.z);
    }
    for (let r = 0; r < rings; r++) for (let s = 0; s < seg; s++) { const a = r * seg + s, b = r * seg + (s + 1) % seg; idx.push(a, a + seg, b, b, a + seg, b + seg); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const crescent = () => G('moon', () => {
    const s = new T.Shape(); s.absarc(0, 0, 1, .75, 5.53, false); s.absarc(.52, 0, .74, 5.0, 1.28, true);
    const g = new T.ExtrudeGeometry(s, { depth: .22, bevelEnabled: true, bevelSize: .09, bevelThickness: .09, bevelSegments: 2, curveSegments: 20 }); g.center(); return g;
  });
  const zipCurve = () => new T.CatmullRomCurve3([-1, -.6, -.2, .2, .6, 1].map(t => on(t * .62, .02 + t * t * .13, .018)));

  function add(parent, g, m, pos, scale, cast) {
    const o = new T.Mesh(g, m);
    if (pos) o.position.copy(pos);
    if (scale) typeof scale === 'number' ? o.scale.setScalar(scale) : o.scale.set(...scale);
    o.castShadow = cast !== false; parent.add(o); return o;
  }
  const face = (o, az, el) => { const d = dir(az, el); o.lookAt(o.position.x + d[0], o.position.y + d[1], o.position.z + d[2]); return o; };

  /* ---------- the sixth toy: Purl, from the game nobody bought ---------- */
  function buildPurl() {
    const P = CAST[6], root = new T.Group(), inner = new T.Group(), wag = []; root.add(inner);
    const m = (c, r) => material('plush', c, r || 'plain', P), M = { body: m(P.body), belly: m(P.belly), trim: m(P.trim), dark: m(P.dark), pale: m('#ff8fc0') };
    const at = (a, y, out) => { const v = y * 2 - 1, r = (.315 + (out || 0)) * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(v), 2.7)), .5) * (1 - .06 * v), bend = .07 * Math.sin(y * 3.1); return V(Math.sin(a) * r + bend - .03, y * .96, Math.cos(a) * r); }, V = (x, y, z) => new T.Vector3(x, y, z);
    add(inner, G('cuke', () => { const g = new T.SphereGeometry(1, 40, 36), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const o = at(Math.atan2(p.getX(i), p.getZ(i)), (p.getY(i) + 1) / 2); p.setXYZ(i, o.x, o.y, o.z); } g.computeVertexNormals(); return g; }), M.body);
    for (let r = 0; r < 6; r++) for (let i = 0; i < 9; i++) { const a = (i + (r % 2) / 2) / 9 * 6.283, y = .14 + r * .135; if (Math.cos(a) > .62 && y > .10) continue; add(inner, ball(), (r + i) % 3 ? M.pale : M.trim, at(a, y, .008), .034 + (i % 2) * .010); }
    add(inner, ball(), M.belly, at(0, .27, -.075), [.19, .20, .10]);
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, b = new T.Group(); b.position.set(Math.sin(a) * .085 - .02, .905, Math.cos(a) * .085); b.rotation.set(Math.cos(a) * .62, 0, -Math.sin(a) * .62); inner.add(b); wag.push(b);
      add(b, ball(), M.trim, V(0, .075, 0), [.026, .10, .026]); for (const k of [-1, 0, 1]) add(b, ball(), i % 2 ? M.trim : M.pale, V(k * .035, .165 - Math.abs(k) * .02, 0), .031); }
    const open = [], shut = [];
    for (const k of [-1, 1]) { const g = new T.Group(); g.position.copy(at(k * .42, .67, -.005)); g.rotation.y = k * .35; inner.add(g); const o = new T.Group(); g.add(o); add(o, ball(), inkMat, null, [.052, .062, .034], false); add(o, ball(), whiteMat, V(-.015, .024, .028), .015, false); add(o, ball(), whiteMat, V(.016, -.018, .030), .007, false);
      const c = add(g, G('shut', () => new T.TorusGeometry(1, .17, 8, 20, Math.PI)), inkMat, V(0, .01, .02), [.048, .042, .042], false); c.rotation.z = Math.PI; c.visible = false; open.push(o); shut.push(c);
      const b = add(inner, ball(), G('blP', () => new T.MeshStandardMaterial({ color: '#ff9db5', roughness: 1 })), at(k * .80, .575, -.004), [.042, .028, .02], false); b.rotation.y = k * .8; }
    add(inner, G('smile', () => new T.TorusGeometry(1, .16, 8, 24, Math.PI * .8).rotateZ(Math.PI * 1.1)), inkMat, at(0, .615, .002), [.045, .036, .045], false);
    for (const k of [-1, 1]) add(inner, ball(), M.pale, at(k * .5, .06, .02), [.085, .05, .10]);
    const needles = [-1, 1].map(k => { const g = new T.Group(); g.position.copy(at(k * 1.05, .42, .03)); inner.add(g); add(g, ball(), M.body, null, [.07, .06, .085]); const n = new T.Group(); n.position.set(0, .01, .06); n.rotation.set(-.35, 0, -k * .5); g.add(n);
      const st = add(n, G('needle', () => new T.CylinderGeometry(.013, .013, .50, 10)), G('needM', () => new T.MeshPhysicalMaterial({ color: '#ffe9c4', roughness: .35, clearcoat: .6 })), V(0, .06, 0)); st.castShadow = true; add(n, ball(), M.trim, V(0, .32, 0), .034); return n; });
    const api = { root, inner, size: 6, fin: 'flop', wag, needles, pull: new T.Group(), guest: null, width: 1, blinkAt: 2, phase: 1, sleep() { }, setGuest() { }, wink(c) { open.forEach(e => e.visible = !c); shut.forEach(s => s.visible = c); } };
    return api;
  }

  /* ---------- a whole figure ---------- */
  function build(size, fin) {
    if (size === 6) return buildPurl();
    fin = fin || 'plush';
    const P = palette(size, fin), root = new T.Group(), inner = new T.Group();
    root.add(inner);
    const M = { body: material(fin, P.body, 'body', P), belly: material(fin, P.belly, 'belly', P), trim: material(fin, P.trim, 'trim', P), dark: material(fin, P.dark, 'dark', P), plain: material(fin, P.body, 'plain', P), lid: material(fin, shade(P.body, -.16).getStyle(), 'lid', P) };

    add(inner, G('bean', () => beanGeo(0)), M.body);
    if (fin === 'plush') for (let i = 1; i <= FUR; i++) {
      const k = i / FUR, f = tex('fm' + size + '_' + i, () => { const t = furTex(); t.repeat.set(3, 1.6);
        return new T.MeshStandardMaterial({ color: shade(P.body, -.16 + k * .30), alphaMap: t, alphaTest: .22 + k * .5, roughness: 1, envMapIntensity: .5 }); });
      add(inner, G('fur' + i, () => beanGeo(k * .034, 34, 24)), f, null, null, false).receiveShadow = false;
    }
    // belly pocket, zipper, moon pull
    add(inner, G('belly', () => patchGeo(0, -.26, .60, .34, .040)), M.belly, null, null, false);
    add(inner, G('zipTape', () => new T.TubeGeometry(zipCurve(), 36, .021, 8)), tapeMat, null, null, false);
    const teeth = new T.InstancedMesh(G('tooth', () => new T.BoxGeometry(.017, .034, .02)), brassMat, 25), d0 = new T.Object3D(), zc = zipCurve();
    for (let i = 0; i < 25; i++) { const p = zc.getPointAt((i + .5) / 25), a = Math.atan2(p.x, p.z); d0.position.copy(p).add(new T.Vector3(Math.sin(a) * .017, .002, Math.cos(a) * .017)); d0.rotation.set(0, a, 0); d0.updateMatrix(); teeth.setMatrixAt(i, d0.matrix); }
    inner.add(teeth);
    const pull = new T.Group(); pull.position.copy(on(.60, .06, .045)); inner.add(pull);
    const moon = add(pull, crescent(), brassMat, new T.Vector3(.014, -.07, .02), .062, false); moon.rotation.set(-.1, .6, -.5);

    // guest pocket: a soft pouch that only shows when somebody is napping inside
    const pouch = add(inner, ball(), M.belly, on(0, -.30, -.035), [.27, .165, .17]); pouch.visible = false;
    const seat = new T.Group(); seat.position.copy(on(0, -.02, -.02)).add(new T.Vector3(0, -.15, 0)); seat.rotation.x = .30; inner.add(seat);

    // face
    const eyes = [], shut = [];
    const eye = (az, el, r, lid, onto) => {
      const g = new T.Group(); g.position.copy(onto || on(az, el, .012)); face(g, az * .75, el * .8); inner.add(g);
      const open = new T.Group(); g.add(open);
      add(open, ball(), inkMat, null, [r, r * 1.12, r * .62], false);
      add(open, ball(), whiteMat, new T.Vector3(-r * .30, r * .42, r * .50), r * .27, false);
      add(open, ball(), whiteMat, new T.Vector3(r * .30, -r * .30, r * .52), r * .12, false);
      if (lid != null) { const l = add(open, G('lid', () => new T.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2)), M.lid, null, [r * 1.16, r * 1.26, r * .84], false); l.rotation.x = lid; }
      const c = add(g, G('shut', () => new T.TorusGeometry(1, .17, 8, 20, Math.PI)), inkMat, new T.Vector3(0, r * .25, r * .35), [r * .95, r * .8, r * .8], false); c.rotation.z = Math.PI; c.visible = false;
      eyes.push(open); shut.push(c);
    };
    const smile = (az, el, w, out) => { const s = add(inner, G('smile', () => new T.TorusGeometry(1, .16, 8, 24, Math.PI * .8).rotateZ(Math.PI * 1.1)), inkMat, on(az, el, out == null ? .03 : out), [w, w * .8, w], false); face(s, az, el); return s; };
    const blush = (az, el, r) => { const b = add(inner, ball(), G('bl' + fin, () => new T.MeshStandardMaterial({ color: fin === 'gold' ? '#ff9c3a' : '#ff6f7d', roughness: 1, transparent: true, opacity: .62 })), on(az, el, .024), [r, r * .7, .016], false); face(b, az, el); };
    const soft = (m, az, el, out, s, rot) => { const o = add(inner, ball(), m, on(az, el, out), s); face(o, az, el); if (rot) o.rotateZ(rot); return o; };
    const foot = (m, s) => { for (const k of [-1, 1]) add(inner, ball(), m, new T.Vector3(k * .22, .06, .36), s || [.12, .075, .15]); };
    const hand = (m, s) => { for (const k of [-1, 1]) { const o = add(inner, ball(), m, on(k * 1.18, .02, .0), s || [.075, .15, .10]); o.rotation.z = k * .55; } };
    const wag = [];

    if (size === 1) { // chick
      eye(-.36, .46, .074); eye(.36, .46, .074); blush(-.66, .27, .062); blush(.66, .27, .062);
      const bk = add(inner, G('beak', () => new T.ConeGeometry(1, 1.7, 18)), M.trim, on(0, .31, .055), [.085, .085, .058]); bk.rotation.x = 1.45;
      for (const k of [-1, 0, 1]) { const f = add(inner, ball(), M.trim, new T.Vector3(k * .065, 1.0 - Math.abs(k) * .02, 0), [.036, .11, .036]); f.rotation.z = -k * .55; wag.push(f); }
      hand(M.plain, [.07, .16, .13]); foot(M.trim, [.11, .05, .13]);
    }
    if (size === 2) { // bunny
      eye(-.36, .44, .068); eye(.36, .44, .068); blush(-.66, .26, .066); blush(.66, .26, .066);
      soft(M.belly, -.09, .26, .012, [.07, .055, .035]); soft(M.belly, .09, .26, .012, [.07, .055, .035]);
      soft(M.dark, 0, .345, .042, [.034, .024, .022]);
      for (const k of [-1, 1]) { // one ear up, one ear done for the day
        const e = new T.Group(); e.position.set(k * .17, .86, -.03); inner.add(e);
        add(e, ball(), M.plain, new T.Vector3(0, .21, 0), [.098, .27, .062]); add(e, ball(), M.trim, new T.Vector3(0, .21, .032), [.058, .2, .042], false);
        if (k > 0) { e.rotation.set(.35, 0, -1.25); } else e.rotation.set(-.12, 0, .16); wag.push(e);
      }
      hand(M.plain); foot(M.belly); add(inner, ball(), M.belly, new T.Vector3(0, .22, -.5), .11);
    }
    if (size === 3) { // frog
      for (const k of [-1, 1]) { const b = new T.Vector3(k * .23, .90, .13); add(inner, ball(), M.plain, b, .152); eye(k * .22, .42, .094, .06, new T.Vector3(k * .235, .925, .235)); }
      const s = smile(0, .44, .2, .012); s.scale.set(.20, .085, .11);
      blush(-.62, .32, .06); blush(.62, .32, .06); soft(M.dark, -.07, .60, .008, [.014, .01, .01]); soft(M.dark, .07, .60, .008, [.014, .01, .01]);
      hand(M.plain, [.075, .16, .1]); foot(M.plain, [.15, .055, .17]);
    }
    if (size === 4) { // dragon
      eye(-.42, .50, .068, .36); eye(.42, .50, .068, .36); blush(-.70, .32, .055); blush(.70, .32, .055);
      const sn = add(inner, ball(), M.belly, on(0, .33, -.005), [.175, .11, .11]); sn.rotation.x = -.2;
      for (const k of [-1, 1]) {
        add(inner, ball(), M.dark, new T.Vector3(k * .058, .735, .545), [.016, .02, .014], false);
        const h = add(inner, G('horn', () => new T.ConeGeometry(1, 3, 14)), M.trim, new T.Vector3(k * .20, .97, -.02), [.062, .068, .062]); h.rotation.z = -k * .38;
        const ear = add(inner, G('horn'), M.plain, new T.Vector3(k * .40, .80, -.02), [.075, .062, .035]); ear.rotation.z = -k * 1.1;
        const w = new T.Group(); w.position.set(k * .40, .56, -.26); w.rotation.set(0, k * -.5, -k * .35); inner.add(w); wag.push(w);
        for (let i = 0; i < 3; i++) { const f = add(w, ball(), i % 2 ? M.dark : M.trim, new T.Vector3(k * (.10 + i * .03), .13 - i * .095, 0), [.15 - i * .02, .06, .03]); f.rotation.z = k * (.65 - i * .4); }
      }
      for (let i = 0; i < 4; i++) { const a = .1 + i * .42, sp = add(inner, G('horn'), M.trim, new T.Vector3(0, .47 + Math.cos(a) * .52, -Math.sin(a) * .50), [.05, .035, .06]); sp.rotation.x = -a; }
      hand(M.plain); foot(M.plain); const tl = add(inner, ball(), M.plain, new T.Vector3(.28, .10, -.44), [.12, .09, .2]); tl.rotation.y = -.7;
    }
    if (size === 5) { // bear
      eye(-.34, .44, .055); eye(.34, .44, .055); blush(-.60, .26, .06); blush(.60, .26, .06);
      add(inner, ball(), M.belly, on(0, .29, -.03), [.15, .11, .105]); add(inner, ball(), M.dark, on(0, .385, .058), [.046, .032, .03], false);
      for (const k of [-1, 1]) { add(inner, ball(), M.plain, new T.Vector3(k * .33, .85, -.02), [.135, .135, .085]); add(inner, ball(), M.belly, new T.Vector3(k * .335, .85, .045), [.08, .08, .045], false); }
      const cap = new T.Group(); cap.position.set(.03, .90, -.04); cap.rotation.set(-.12, 0, -.14); inner.add(cap);
      const band = add(cap, G('band', () => new T.TorusGeometry(.205, .052, 12, 32)), M.belly, new T.Vector3(0, .015, 0)); band.rotation.x = Math.PI / 2;
      const pts = [[0, .02, .2], [.01, .13, .175], [.07, .23, .13], [.17, .275, .095], [.29, .24, .065], [.36, .13, .04]];
      pts.forEach((p, i) => { if (i) { const q = pts[i - 1], n = 5; for (let j = 0; j < n; j++) { const t = (j + 1) / n, r = q[2] + (p[2] - q[2]) * t; const s = add(cap, ball(), (i * n + j) % 6 < 3 ? M.trim : M.belly, new T.Vector3(q[0] + (p[0] - q[0]) * t, q[1] + (p[1] - q[1]) * t, 0), [r, r * .8, r]); s.rotation.z = -i * .35; } } });
      wag.push(add(cap, ball(), M.belly, new T.Vector3(.37, .08, 0), .068));
      hand(M.plain, [.085, .16, .11]); foot(M.plain, [.13, .085, .15]);
      for (const k of [-1, 1]) add(inner, ball(), M.belly, new T.Vector3(k * .22, .075, .475), [.07, .045, .04], false);
    }

    const api = {
      root, inner, size, fin, seat, pouch, pull, wag, guest: null,
      width: CAST[size].width, blinkAt: 1 + Math.random() * 4, phase: Math.random() * 6,
      sleep(v) { this.asleep = v; const c = v || size === 5; eyes.forEach(e => e.visible = !c); shut.forEach(s => s.visible = c); },
      wink(c) { if (this.asleep || size === 5) return; eyes.forEach(e => e.visible = !c); shut.forEach(s => s.visible = c); },
      setGuest(b) { // b: another figure, now riding in the pocket
        if (this.guest) seat.remove(this.guest.root);
        this.guest = b; pouch.visible = !!b;
        if (b) { b.root.position.set(0, 0, 0); b.root.rotation.set(0, 0, 0); b.root.scale.setScalar(.40); b.inner.rotation.set(0, 0, 0); b.inner.scale.setScalar(1); b.inner.position.set(0, 0, 0); seat.add(b.root); }
      }
    };
    api.sleep(false);
    return api;
  }

  /* ---------- soft studio light for reflections ---------- */
  function studio(renderer) {
    const s = new T.Scene(), box = new T.BoxGeometry(1, 1, 1);
    const lamp = (c, k, p, z) => { const m = new T.Mesh(box, new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(k) })); m.position.set(...p); m.scale.set(...z); s.add(m); };
    s.add(new T.Mesh(new T.SphereGeometry(20, 20, 12), new T.MeshBasicMaterial({ color: '#9a94a8', side: T.BackSide })));
    lamp('#ffffff', 7, [0, 9, 1], [7, .2, 5]); lamp('#fff1dd', 5, [-8, 4, 4], [.2, 5, 4]); lamp('#dfeaff', 3, [8, 3, 2], [.2, 5, 4]); lamp('#5a4a58', 1, [0, -6, 0], [30, .2, 30]);
    const p = new T.PMREMGenerator(renderer), t = p.fromScene(s, .03).texture; p.dispose(); return t;
  }
  window.Toys = { CAST, FINISHES, build, studio, crescent, canvasTex, add, ball, brassMat, wovenTex, shade, rnd };
})();
