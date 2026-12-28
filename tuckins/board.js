/* The quilt and everything on it: patches, toy blocks, pillows, stools, chutes, feathers and the bed. */
(function () {
  'use strict';
  const T = THREE, { canvasTex, add, ball, crescent, brassMat, wovenTex } = Toys;

  const WORLDS = [
    { name: 'The Bedroom', sky: '#ff7d5c', night: '#47203f', quilt: ['#fff6ec', '#ffc4a8'], pipe: '#e5452e', toys: ['#2f9de0', '#ffc02e', '#38b56a'], rule: 'Slide. Tuck the small ones into the big ones.' },
    { name: 'Pillow Fort', sky: '#19b8b0', night: '#103f58', quilt: ['#f2fffb', '#9fe0d2'], pipe: '#0b7d86', toys: ['#ff6f7d', '#ffc02e', '#8b6cf0'], rule: 'Pillows stop anyone who slides onto them.' },
    { name: 'Footstool Hall', sky: '#ffbf2b', night: '#55284a', quilt: ['#fffbe6', '#ffd970'], pipe: '#ee7a1c', toys: ['#ff6a4f', '#2f9de0', '#38b56a'], rule: 'Only Blink and Nod fit under a stool.' },
    { name: 'Laundry Day', sky: '#4babff', night: '#1b2d70', quilt: ['#f4faff', '#a9d2ff'], pipe: '#1c5fd0', toys: ['#ff6f7d', '#ffc02e', '#38b56a'], rule: 'In one laundry chute, out the other.' },
    { name: 'The Giggles', sky: '#ff78aa', night: '#4a1f5c', quilt: ['#fff4f9', '#ffb4d0'], pipe: '#d42c72', toys: ['#2f9de0', '#ffc02e', '#8b6cf0'], rule: 'Tickle a full Tuckin and its guest shoots out.' }];
  const DAILY = { name: 'Tonight', sky: '#5b6cf0', night: '#1d1f5e', quilt: ['#f5f6ff', '#b9c1ff'], pipe: '#3240bd', toys: ['#ff6f7d', '#ffc02e', '#38b56a'], rule: '' };

  const memo = {}, G = (k, f) => memo[k] || (memo[k] = f());
  const roundRect = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const slab = (w, h, r, d, b) => new T.ExtrudeGeometry(roundRect(w - 2 * b, h - 2 * b, r), { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4, curveSegments: 10 }).rotateX(-Math.PI / 2).translate(0, b, 0);
  const cloth = (c, o) => new T.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .92, bumpMap: wovenTex(), bumpScale: .004, sheen: .4, sheenRoughness: .6, sheenColor: new T.Color('#ffffff').multiplyScalar(.5), envMapIntensity: .55 }, o));
  const paint = c => new T.MeshPhysicalMaterial({ color: c, roughness: .38, clearcoat: .5, clearcoatRoughness: .3, envMapIntensity: .6 });

  const patch = () => G('patch', () => { // one puffy quilt square
    const g = new T.PlaneGeometry(1, 1, 14, 14), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = Math.abs(p.getX(i) * 2), y = Math.abs(p.getY(i) * 2); p.setZ(i, .12 * Math.sqrt(Math.max(0, (1 - Math.pow(x, 5)) * (1 - Math.pow(y, 5))))); }
    g.rotateX(-Math.PI / 2); g.computeVertexNormals(); return g;
  });
  const print = (kind, ink) => G('print' + kind + ink, () => canvasTex(256, 256, (g, w) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, w, w); g.strokeStyle = g.fillStyle = ink;
    g.globalAlpha = .55; g.lineWidth = 4; g.setLineDash([13, 9]); g.strokeRect(21, 21, w - 42, w - 42); g.setLineDash([]);
    g.globalAlpha = .26;
    if (kind === 1) for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { g.beginPath(); g.arc(48 + x * 40, 48 + y * 40, y % 2 === x % 2 ? 9 : 4, 0, 7); g.fill(); }
    if (kind === 2) for (let i = 0; i < 5; i++) g.fillRect(46 + i * 36, 36, 15, w - 72);
    if (kind === 3) { g.translate(w / 2, w / 2); g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 34 : 74, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); }
  }, true));
  const decal = (k, ink) => G('decal' + k + ink, () => canvasTex(128, 128, (g, w) => {
    g.clearRect(0, 0, w, w); g.fillStyle = g.strokeStyle = '#fff'; g.translate(64, 64); g.lineWidth = 7; g.lineJoin = 'round';
    g.beginPath(); g.roundRect ? g.roundRect(-54, -54, 108, 108, 18) : g.rect(-54, -54, 108, 108); g.stroke();
    g.beginPath();
    if (k === 0) { g.arc(0, 0, 30, .7, 5.6); g.arc(16, 0, 22, 5.0, 1.3, true); g.fill(); }
    if (k === 1) { for (let i = 0; i < 10; i++) { const r = i % 2 ? 15 : 36, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); }
    if (k === 2) { g.arc(-16, 6, 16, 0, 7); g.arc(4, -6, 20, 0, 7); g.arc(20, 8, 13, 0, 7); g.fill(); }
  }, true));

  const props = {
    block(W, i) {
      const g = new T.Group(), c = W.toys[i % 3];
      add(g, G('block', () => slab(.86, .86, .10, .56, .07)), G('pb' + c, () => paint(c))).receiveShadow = true;
      const m = G('dm' + i % 3 + c, () => new T.MeshStandardMaterial({ map: decal((i * 7) % 3), transparent: true, roughness: .5, depthWrite: false }));
      const d = add(g, G('dg', () => new T.PlaneGeometry(.68, .68).rotateX(-Math.PI / 2)), m, new T.Vector3(0, .563, 0), null, false); d.receiveShadow = true;
      return g;
    },
    pillow(W) {
      const g = new T.Group(), geo = G('pillow', () => {
        const q = new T.SphereGeometry(1, 40, 20), p = q.attributes.position;
        for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const r = Math.hypot(x, z) || 1, a = Math.atan2(z, x), k = Math.pow(Math.pow(Math.abs(Math.cos(a)), 5) + Math.pow(Math.abs(Math.sin(a)), 5), -1 / 5) * (1 + .05 * Math.pow(Math.abs(Math.sin(2 * a)), 6)); p.setXYZ(i, x * k * .42, y * .13 * (1 - .55 * Math.exp(-r * r * 22)) + .12, z * k * .42); }
        q.computeVertexNormals(); return q;
      });
      add(g, geo, G('pil' + W.pipe, () => cloth(Toys.shade(W.toys[0], -.22), { envMapIntensity: .25, sheen: .1 }))).receiveShadow = true;
      add(g, ball(), paint('#ffffff'), new T.Vector3(0, .188, 0), [.075, .026, .075], false);
      return g;
    },
    stool(W) {
      const g = new T.Group(), m = paint(W.toys[1] === '#ffc02e' ? '#ffffff' : W.toys[1]), seat = cloth(W.toys[0], { transparent: true });
      m.transparent = true;
      for (const x of [-1, 1]) for (const z of [-1, 1]) { const l = add(g, G('leg', () => new T.CylinderGeometry(.045, .035, .70, 12)), G('legm', () => paint('#ffffff')), new T.Vector3(x * .38, .35, z * .38)); l.rotation.set(z * .05, 0, -x * .05); }
      const top = new T.Group(); top.position.y = .70; g.add(top);
      add(top, G('seat', () => slab(.94, .94, .16, .10, .045)), seat).receiveShadow = true;
      const dm = new T.MeshBasicMaterial({ map: G('two', () => canvasTex(256, 256, (c, w) => {
        c.clearRect(0, 0, w, w); c.fillStyle = '#fff';
        c.beginPath(); c.arc(82, 156, 38, 0, 7); c.fill(); for (const k of [-1, 0, 1]) { c.save(); c.translate(82, 120); c.rotate(k * .5); c.beginPath(); c.ellipse(0, -10, 6, 14, 0, 0, 7); c.fill(); c.restore(); }
        c.beginPath(); c.arc(172, 146, 48, 0, 7); c.fill(); c.beginPath(); c.ellipse(152, 80, 13, 38, -.15, 0, 7); c.fill(); c.beginPath(); c.ellipse(194, 80, 13, 38, .2, 0, 7); c.fill();
      }, true)), transparent: true, depthWrite: false });
      add(top, G('dg2', () => new T.PlaneGeometry(.66, .66).rotateX(-Math.PI / 2)), dm, new T.Vector3(0, .104, 0), null, false);
      g.userData.fade = [seat, dm]; return g;
    },
    chute(W) {
      const g = new T.Group();
      add(g, G('hole', () => new T.CircleGeometry(.36, 40).rotateX(-Math.PI / 2)), G('holem', () => new T.MeshBasicMaterial({ map: canvasTex(256, 256, (c, w) => {
        const q = c.createRadialGradient(128, 128, 10, 128, 128, 128); q.addColorStop(0, '#120a26'); q.addColorStop(.7, '#2a1c4d'); q.addColorStop(1, '#4b3a86'); c.fillStyle = q; c.fillRect(0, 0, w, w);
        c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); for (let a = 0; a < 15; a += .1) c.lineTo(128 + Math.cos(a) * a * 7.2, 128 + Math.sin(a) * a * 7.2); c.stroke();
      }, true) })), new T.Vector3(0, .10, 0), null, false);
      for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; const s = add(g, G('sock', () => new T.TorusGeometry(.375, .075, 12, 6, Math.PI / 8).rotateX(Math.PI / 2)), i % 2 ? G('sockw', () => cloth('#ffffff')) : G('sockc' + W.toys[0], () => cloth(W.toys[0])), new T.Vector3(0, .09, 0)); s.rotation.y = a; s.receiveShadow = true; }
      g.userData.spin = g.children[0]; return g;
    },
    feather() {
      const g = new T.Group(), geo = G('feather', () => {
        const s = new T.Shape(); s.moveTo(0, -.40); s.bezierCurveTo(.10, -.34, .22, -.12, .20, .08); s.lineTo(.135, .10); s.lineTo(.185, .17); s.bezierCurveTo(.16, .32, .08, .40, 0, .44); s.bezierCurveTo(-.10, .38, -.18, .26, -.19, .12); s.lineTo(-.12, .06); s.lineTo(-.195, .02); s.bezierCurveTo(-.20, -.14, -.10, -.32, 0, -.40);
        const q = new T.ExtrudeGeometry(s, { depth: .015, bevelEnabled: true, bevelSize: .014, bevelThickness: .012, bevelSegments: 2, curveSegments: 16 }).rotateX(-Math.PI / 2), p = q.attributes.position;
        for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, p.getY(i) + .10 + z * z * .9 - Math.abs(x) * .16); }
        q.computeVertexNormals(); return q;
      });
      const w = new T.Group(); w.rotation.y = -.6; g.add(w);
      add(w, geo, G('fm', () => cloth('#ff4f8b', { side: T.DoubleSide })));
      const c = new T.CatmullRomCurve3([-.46, -.2, .05, .3, .5].map(z => new T.Vector3(0, .125 + z * z * .9, z)));
      add(w, G('quill', () => new T.TubeGeometry(c, 20, .016, 8)), G('qm', () => paint('#ffffff')));
      g.userData.wave = w; return g;
    },
    bed() {
      const g = new T.Group();
      add(g, G('rim', () => new T.TorusGeometry(.395, .10, 16, 48).rotateX(Math.PI / 2)), G('rimm', () => cloth('#2f3fae')), new T.Vector3(0, .10, 0)).receiveShadow = true;
      add(g, ball(), G('cush', () => cloth('#5168e8')), new T.Vector3(0, .09, 0), [.36, .065, .36]).receiveShadow = true;
      const mm = new T.MeshStandardMaterial({ color: '#ffd23f', emissive: '#ffb300', emissiveIntensity: .35, roughness: .5 });
      const m = add(g, crescent(), mm, new T.Vector3(0, .155, 0), [.2, .2, .1], false); m.rotation.set(-Math.PI / 2, 0, .5); m.receiveShadow = true;
      g.userData.glow = mm; return g;
    }
  };

  function make(L, W) {
    const g = new T.Group(), at = p => new T.Vector3(p % L.w - (L.w - 1) / 2, 0, (p / L.w | 0) - (L.h - 1) / 2);
    const mat = add(g, slab(L.w + .44, L.h + .44, .30, .50, .13), cloth(W.pipe), new T.Vector3(0, -.47, 0)); mat.receiveShadow = true;
    const top = add(g, slab(L.w + .16, L.h + .16, .2, .12, .05), cloth(W.quilt[1]), new T.Vector3(0, -.10, 0), null, false); top.receiveShadow = true;
    const kinds = [[], [], [], []];
    for (let p = 0; p < L.w * L.h; p++) kinds[[0, 1, 0, 2, 0, 3, 1, 0, 2][(p * 5 + (p / L.w | 0) * 2) % 9]].push(p);
    kinds.forEach((list, k) => {
      if (!list.length) return;
      const im = new T.InstancedMesh(patch(), G('pm' + k + W.pipe, () => cloth('#d9d9d9', { map: print(k, W.pipe), envMapIntensity: .34, sheen: .15 })), list.length), o = new T.Object3D();
      list.forEach((p, i) => { o.position.copy(at(p)); o.position.y = .012; o.rotation.y = (p * 7 % 4) * Math.PI / 2; o.updateMatrix(); im.setMatrixAt(i, o.matrix); im.setColorAt(i, new T.Color(W.quilt[(p % L.w + (p / L.w | 0)) % 2])); });
      im.receiveShadow = true; g.add(im);
    });
    const things = {}; let n = 0;
    L.cells.forEach((c, p) => {
      const make = [null, props.block, props.pillow, props.stool, props.chute, props.feather][c]; if (!make) return;
      const o = make(W, c === 1 ? (p * 5 + n++) : 0); o.position.copy(at(p)); o.position.y = .05; g.add(o); things[p] = o;
    });
    const bed = props.bed(); bed.position.copy(at(L.goal)); bed.position.y = .06; g.add(bed); things[L.goal] = bed;
    const lift = p => p === L.goal ? .20 : L.cells[p] === 2 ? .235 : L.cells[p] === 4 ? .15 : .115;
    return { group: g, at: (p) => { const v = at(p); v.y = lift(p); return v; }, things, bed };
  }
  window.Board = { WORLDS, DAILY, make, slab, paint, cloth };
})();
