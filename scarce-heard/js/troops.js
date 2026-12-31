// The two armies: how they are built, how they walk, how they fight, how they stop.
import { THREE, U, part, merge, curveTube, clamp, lerp, smooth, damp, rnd, pick, angDiff } from './gfx.js';
import { GK } from './world.js';
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), PI = Math.PI;
const lathe = (p, n = 16) => new THREE.LatheGeometry(p.map(q => new THREE.Vector2(...q)), n), sph = (a = 12, b = 9) => new THREE.SphereGeometry(1, a, b), box = (x, y, z) => new THREE.BoxGeometry(x, y, z), cyl = (a, b, h, n = 8) => new THREE.CylinderGeometry(a, b, h, n);
const shrink = (list, s, m = new THREE.Matrix4()) => list.map(g => g.clone().applyMatrix4(new THREE.Matrix4().makeScale(s, s, s)).applyMatrix4(m));

const ANT = '#2c1710', ANT2 = '#3f2114', KHAKI = '#6e6243', KHAKI2 = '#58502f', WIG = '#5c280f', WIG2 = '#7d4019', FELD = '#4d5549', LEATHER = '#2a1a10', WOOD = '#6a4322', STEEL = '#33322f';
function limb(col, r0, r1, spine) { const o = [part(lathe([[0, 0], [r0, .04], [r0 * 1.15, .3], [r1 * 1.1, .8], [r1, 1], [0, 1.01]], 7), col, .26, .05)]; if (spine) for (let i = 0; i < 4; i++) o.push(part(new THREE.ConeGeometry(.007, .07, 3), col, .4, 0, [.02 * (i % 2 ? 1 : -1), .35 + i * .16, .015], [.7, 0, i % 2 ? -1.1 : 1.1])); return merge(o); }
function abdomen(col, col2, len, r, n, taper) { const p = [[0, 0]]; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, f = t => r * Math.pow(Math.sin(PI * Math.pow(clamp(t * .93 + .05), taper)), .62); p.push([f(a) * .9, a * len + .002], [f(lerp(a, b, .45)), lerp(a, b, .45) * len], [f(b) * 1.02, b * len - .004]); } p.push([0, len + .02]); return part(lathe(p, 26).rotateX(-PI / 2), col, .2, .06, [0, 0, 0], [0, 0, 0], [1, .92, 1], 5); }
const eye = (x, y, z, r = .075) => part(sph(), '#050506', .04, .1, [x, y, z], [0, 0, 0], [r * .8, r, r * .85], .01);

function buildParts(sp) {
  const A = sp === 'ant', c = A ? ANT : WIG, c2 = A ? ANT2 : WIG2, P = {};
  const kit = A ? KHAKI : FELD;
  const body = [
    part(sph(), c, .22, .05, [0, .06, -.04], [.1, 0, 0], [.16, .14, .25]), part(sph(), c2, .22, .05, [0, .33, .1], [.38, 0, 0], [.155, .27, .165]), part(cyl(.05, .07, .14), c, .3, 0, [0, .57, .2], [.4, 0, 0]),
    part(new THREE.TorusGeometry(.165, .026, 6, 18), A ? KHAKI2 : LEATHER, .85, 0, [0, .17, .03], [PI / 2 + .3, 0, 0], [1, 1.05, 1.3], 9),
    part(box(.05, .07, .02), '#8d7a45', .3, .9, [0, .15, .22], [.1, 0, 0]),
  ];
  if (A) { // webbing, pouches, haversack, respirator satchel
    for (const s of [-1, 1]) { body.push(part(new THREE.TorusGeometry(.2, .018, 5, 14, 3.6), KHAKI, .9, 0, [s * .07, .37, .09], [.2, PI / 2 + s * .1, 1.2], [1.1, 1.1, 1], 9)); for (const k of [0, 1]) body.push(part(box(.075, .1, .05), KHAKI, .9, 0, [s * (.075 + k * .06), .235, .2 - k * .05], [.2, s * (.3 + k * .4), 0], 1, 9)); }
    body.push(part(box(.17, .14, .07), KHAKI2, .92, 0, [0, .42, .27], [.25, 0, 0], 1, 9), part(box(.28, .25, .13), KHAKI, .92, 0, [0, .4, -.1], [.3, 0, 0], 1, 8), part(box(.3, .06, .14), KHAKI2, .92, 0, [0, .51, -.1], [.3, 0, 0], 1, 8), part(cyl(.055, .055, .13, 10), '#5a6a4a', .5, .4, [.2, .13, -.1]), part(box(.03, .25, .06), WOOD, .7, 0, [-.2, .12, -.12], [.5, 0, 0]));
  } else { // tunic front, belt pouches, mask canister, blanket roll
    body.push(part(sph(), FELD, .92, 0, [0, .29, .085], [.38, 0, 0], [.168, .2, .178], 9), part(new THREE.TorusGeometry(.09, .024, 5, 12), '#3d443b', .92, 0, [0, .53, .185], [PI / 2 + .4, 0, 0], 1, 9));
    for (let i = 0; i < 4; i++) body.push(part(sph(6, 4), '#9a8a52', .3, .9, [0, .22 + i * .075, .245 + i * .008], [0, 0, 0], .011)); for (const s of [-1, 1]) for (const k of [0, 1, 2]) body.push(part(box(.052, .075, .045), LEATHER, .55, 0, [s * (.055 + k * .05), .195, .215 - k * .035], [.2, s * (.2 + k * .35), 0], 1, 8));
    body.push(part(cyl(.06, .06, .2, 12), '#4b5247', .5, .5, [.17, .16, -.12], [.4, 0, .2]), part(new THREE.TorusGeometry(.17, .045, 7, 16, 4.6), '#5b5f55', .95, 0, [0, .4, -.05], [.35, 0, -.75], 1, 9), part(box(.24, .2, .1), '#5d4a34', .9, 0, [0, .38, -.09], [.3, 0, 0], 1, 8));
  }
  P.body = merge(body);
  if (A) { P.abd = merge([part(sph(8, 6), c, .25, 0, [0, .03, -.06], [0, 0, 0], [.05, .085, .045]), abdomen(c, c2, .78, .225, 5, .8).translate(0, -.01, -.1)]); }
  else {
    P.abd = merge([abdomen(c, c2, .62, .2, 4, .42)]);
    const f = [abdomen(c, c2, .42, .185, 3, 1.05)]; for (const s of [-1, 1]) f.push(part(curveTube([[s * .05, 0, -.38], [s * .15, 0, -.5], [s * .16, .02, -.68], [s * .08, .04, -.84], [s * .005, .05, -.9]], .038, .009, 10, 7), '#7a4418', .22, .1)); P.abd2 = merge(f);
  }
  const head = A ? [part(sph(14, 11), c, .2, .05, [0, .1, .05], [.25, 0, 0], [.19, .185, .19]), part(sph(), c, .2, .05, [0, .03, .15], [0, 0, 0], [.13, .11, .1]), eye(.155, .13, .13, .072), eye(-.155, .13, .13, .072)] : [part(sph(14, 11), c2, .22, .05, [0, .09, .05], [.1, 0, 0], [.175, .14, .19]), part(sph(), c, .22, .05, [0, .03, .17], [0, 0, 0], [.105, .085, .085]), eye(.142, .12, .13, .068), eye(-.142, .12, .13, .068)];
  for (const s of [-1, 1]) head.push(part(curveTube([[s * .08, .0, .2], [s * .11, -.03, .28], [s * .03, -.05, .34]], .03, .008, 6, 5), A ? '#3a1c0e' : '#7a4418', .25, 0)); head.push(part(new THREE.TorusGeometry(.17, .008, 4, 20, PI), LEATHER, .7, 0, [0, .14, .07], [.15, 0, PI], [1, 1.05, 1]));
  P.head = merge(head);
  P.helm = merge(A ? shrink(GK.brodie(), .064, new THREE.Matrix4().compose(V3(0, .235, .03), new THREE.Quaternion().setFromEuler(new THREE.Euler(-.42, 0, -.1)), V3(1, 1, 1))) : shrink(GK.stahl(), .059, new THREE.Matrix4().compose(V3(0, .165, .02), new THREE.Quaternion().setFromEuler(new THREE.Euler(.24, PI, .16)), V3(1, 1, 1))));
  P.anten = merge(A ? [part(curveTube([[0, 0, 0], [.04, .08, .09], [.06, .13, .19]], .014, .013, 5, 5), c, .3), part(curveTube([[.06, .13, .19], [.09, .1, .3], [.1, .02, .42]], .013, .019, 6, 5), c2, .3)] : Array.from({ length: 11 }, (_, i) => { const t = i / 11; return part(sph(6, 5), t > .8 ? '#c9a878' : c2, .35, 0, [.03 + t * .2, .04 + Math.sin(t * 2.6) * .2, t * .62], [-.35 + t * .9, .25, 0], [.013, .013, .036]); }));
  { const g = P.anten.clone(); for (const k of ['position', 'normal']) { const a = g.attributes[k]; for (let i = 0; i < a.count; i++) a.setX(i, -a.getX(i)); } for (const k in g.attributes) { const a = g.attributes[k], n = a.itemSize; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < n; j++) { const p = (i + 1) * n + j, q = (i + 2) * n + j, v = a.array[p]; a.array[p] = a.array[q]; a.array[q] = v; } } P.antenL = g; }
  P.femur = limb(A ? c : '#8a5a24', .05, .03); P.tibia = limb(A ? c2 : '#9a6a2e', .034, .012, true);
  // rifles
  const R = A ? [part(box(.05, .075, .82), WOOD, .5, 0, [0, -.01, .3], [0, 0, 0], 1, 5), part(box(.048, .13, .3), WOOD, .5, 0, [0, -.06, -.24], [-.18, 0, 0], 1, 5), part(box(.052, .07, .05), '#a5853f', .35, .9, [0, .0, .7]), part(cyl(.013, .013, .14, 8), STEEL, .3, .9, [0, .012, .77], [PI / 2, 0, 0]), part(box(.036, .04, .22), STEEL, .3, .9, [0, .036, .0]), part(box(.036, .09, .09), STEEL, .35, .9, [0, -.08, .06]), part(box(.008, .02, .36), '#aaa79c', .22, .95, [0, -.015, .95])]
    : [part(box(.046, .066, .86), '#5d391b', .5, 0, [0, -.01, .32], [0, 0, 0], 1, 5), part(box(.046, .13, .32), '#5d391b', .5, 0, [0, -.065, -.25], [-.2, 0, 0], 1, 5), part(cyl(.013, .012, .3, 8), STEEL, .3, .9, [0, .012, .88], [PI / 2, 0, 0]), part(box(.034, .036, .22), STEEL, .3, .9, [0, .034, .0]), part(cyl(.055, .055, .02, 12), STEEL, .4, .9, [.02, -.09, -.25], [0, 0, PI / 2]), part(box(.03, .03, .03), STEEL, .3, .9, [0, .045, .98])];
  P.rifle = merge(R); P.bolt = merge([part(cyl(.012, .012, .1, 6), '#8d8a80', .25, .95, [0, 0, -.03], [PI / 2, 0, 0]), part(cyl(.009, .009, .08, 6), '#8d8a80', .25, .95, A ? [.035, -.03, -.02] : [.045, 0, -.02], [0, 0, A ? .9 : PI / 2]), part(sph(8, 6), '#8d8a80', .22, .95, A ? [.065, -.055, -.02] : [.085, 0, -.02], [0, 0, 0], .017)]);
  P.mg = merge(A ? [part(cyl(.062, .062, .62, 14), '#43423c', .5, .75, [0, .02, .38], [PI / 2, 0, 0], 1, 3), part(cyl(.03, .045, .1, 10), '#2c2b28', .5, .8, [0, .02, .73], [PI / 2, 0, 0]), part(cyl(.15, .15, .05, 22), '#3b3a35', .45, .8, [0, .115, .03]), part(cyl(.05, .05, .03, 10), '#5a574c', .4, .8, [0, .15, .03]), part(box(.06, .1, .28), STEEL, .4, .85, [0, .02, -.02]), part(box(.05, .12, .26), WOOD, .5, 0, [0, -.03, -.27], [-.12, 0, 0]), ...[-1, 1].map(s => part(cyl(.01, .01, .34, 5), STEEL, .4, .9, [s * .1, -.12, .55], [0, 0, s * .6]))]
    : [part(cyl(.062, .062, .5, 14), '#4a4d44', .5, .7, [0, .03, .42], [PI / 2, 0, 0], 1, 3), part(cyl(.022, .03, .12, 8), '#2c2b28', .5, .8, [0, .03, .72], [PI / 2, 0, 0]), part(box(.09, .15, .36), '#454840', .45, .75, [0, .02, .0]), part(cyl(.105, .105, .09, 18), '#3f4239', .5, .7, [.1, .01, .04], [0, 0, PI / 2]), part(box(.05, .13, .22), '#5d391b', .5, 0, [0, -.03, -.27], [-.15, 0, 0]), ...[-1, 1].map(s => part(cyl(.011, .011, .32, 5), STEEL, .4, .9, [s * .1, -.12, .42], [0, 0, s * .6]))]);
  P.mask = merge([part(sph(12, 9), A ? '#5c5236' : '#4d5146', .75, 0, [0, .06, .1], [.15, 0, 0], [.175, .165, .175], 8), ...[-1, 1].map(s => part(cyl(.062, .062, .03, 14), '#7d6f45', .3, .8, [s * .085, .115, .255], [PI / 2 - .1, 0, -s * .32])), ...[-1, 1].map(s => part(cyl(.05, .05, .034, 14), '#c8d2b8', .05, .3, [s * .086, .115, .258], [PI / 2 - .1, 0, -s * .32], 1, .01)), ...(A ? [part(curveTube([[0, 0, .25], [0, -.08, .33], [0, -.22, .3], [0, -.33, .2]], .03, .032, 10, 7), '#3b3527', .7), part(box(.06, .05, .06), '#3a3a34', .4, .7, [0, .0, .26])] : [part(cyl(.055, .06, .1, 12), '#3f463c', .5, .6, [0, -.01, .32], [PI / 2 + .35, 0, 0])])]);
  P.bomb = merge(A ? [part(sph(10, 8), '#3a3f2c', .5, .6, [0, 0, 0], [0, 0, 0], [.055, .068, .055], 14)] : [part(cyl(.05, .05, .11, 12), '#4b4f47', .5, .5, [0, .13, 0]), part(cyl(.017, .02, .22, 7), WOOD, .6, 0, [0, -.02, 0])]);
  P.cargo = merge([part(sph(14, 10), '#9fb6ba', .03, 0, [0, 0, 0], [0, 0, 0], .13, .01), part(new THREE.TorusGeometry(.132, .008, 4, 20), KHAKI2, .9, 0, [0, 0, 0], [PI / 2, 0, 0])]);
  P.note = merge([part(cyl(.035, .035, .2, 9), '#c8bb95', .9, 0, [0, 0, 0], [0, 0, 1.2]), part(new THREE.TorusGeometry(.037, .008, 4, 12), '#7a2418', .5, 0, [0, 0, 0], [0, PI / 2, .35])]);
  return P;
}

const _b = new THREE.Matrix4(), _bd = new THREE.Matrix4(), _hd = new THREE.Matrix4(), _rf = new THREE.Matrix4(), _t = new THREE.Matrix4(), _q = new THREE.Quaternion(), _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion(), _e = new THREE.Euler(), _p = V3(), _s1 = V3(1, 1, 1), _s = V3(), _up = V3(0, 1, 0);
const tr = (m, x, y, z, rx = 0, ry = 0, rz = 0, o = 'YXZ') => m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, o)), _s1);
const H_ = V3(), F_ = V3(), K_ = V3(), D_ = V3(), B_ = V3(), T_ = V3(), T2 = V3();

export class Kit {
  constructor(sp, scene, m, cap = 56) {
    this.sp = sp; this.o = {}; const mult = { femur: 6, tibia: 6 }, P = buildParts(sp);
    for (const k in P) { const o = this.o[k] = new THREE.InstancedMesh(P[k], m, cap * (mult[k] || 1)); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.count = 0; o.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(o); }
  }
  begin() { for (const k in this.o) this.o[k].count = 0; }
  put(k, m) { const o = this.o[k]; if (o.count < o.instanceMatrix.count) o.setMatrixAt(o.count++, m); }
  end() { for (const k in this.o) { const a = this.o[k].instanceMatrix; a.clearUpdateRanges(); a.addUpdateRange(0, this.o[k].count * 16); a.needsUpdate = true; } }
  bone(k, a, b, r = 1) { D_.copy(b).sub(a); const l = D_.length(); this.put(k, _t.compose(a, _q.setFromUnitVectors(_up, D_.multiplyScalar(1 / (l || 1))), _s.set(r, l, r))); }
  limb(h, f, l1, l2, bend) {
    D_.copy(f).sub(h); let d = D_.length(); if (d > l1 + l2 - .002) { D_.multiplyScalar((l1 + l2 - .002) / d); f.copy(h).add(D_); d = l1 + l2 - .002; } d = Math.max(d, Math.abs(l1 - l2) + .01); D_.normalize(); const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), x = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    B_.copy(bend).addScaledVector(D_, -bend.dot(D_)).normalize(); K_.copy(h).addScaledVector(D_, a).addScaledVector(B_, x); this.bone('femur', h, K_); this.bone('tibia', K_, f);
  }
  // Pose one soldier. Everything is computed from a few numbers: where, how fast, how low, how alive.
  pose(s, world, t) {
    const A = this.sp === 'ant', dead = s.dead || 0, dz = smooth(0, 1, dead), cr = Math.max(s.cr || 0, dz * .8, s.wound ? .85 : 0), sp = s.sp || 0, ph = s.ph || 0, run = clamp(sp / 4), id = s.seed || 0, br = Math.sin(t * 2.1 + id * 9) * .008;
    const hip = lerp(.54, .31, cr) - dz * .12 + Math.abs(Math.sin(ph)) * .035 * run + br * (1 - dz) - (s.sit || 0) * .17, tw = dead && dead < 1 ? Math.sin(dead * 9) * .1 : 0;
    const gx = s.nx || 0, gz = s.nz || 0; tr(_b, s.x, s.y - (s.sink || 0), s.z, 0, s.yaw, 0); if (dz) _b.multiply(tr(_t, 0, .12 * dz, 0, tw, 0, dz * 1.75 * (s.roll || 1)));
    const lean = .1 * run + cr * .28 - (s.rec || 0) * .12 + (s.stun || 0) * .3 + (s.sit || 0) * .1; _bd.copy(_b).multiply(tr(_t, 0, hip, 0, lean, (s.twist || 0) + Math.sin(ph) * .05 * run, Math.sin(ph) * .035 * run)); this.put('body', _bd);
    const aw = Math.sin(t * 1.6 + id * 5) * .05 + Math.sin(ph) * .06 * run;
    if (A) this.put('abd', _rf.copy(_bd).multiply(tr(_t, 0, .05, -.22, .22 - lean * .7 + br * 4 + dz * .7, aw, 0)));
    else { _rf.copy(_bd).multiply(tr(_t, 0, .08, -.16, .08 - lean * .8 + dz * .5, aw, 0)); this.put('abd', _rf); _rf.multiply(tr(_t, 0, 0, -.55, .3 + br * 6 + dz * .5, aw * 2.2, 0)); this.put('abd2', _rf); }
    const aim = s.aim || 0, pit = s.pitch || 0; _hd.copy(_bd).multiply(tr(_t, 0, .6, .2, -lean * .85 - pit * .75 + dz * .6 + (s.nod || 0), (1 - aim) * Math.sin(t * .5 + id * 7) * .3 * (1 - dz) + (s.look || 0), dz * .4 + Math.sin(t * .7 + id * 3) * .04)); this.put('head', _hd); if (s.mask) this.put('mask', _hd); if (!s.bare) this.put('helm', _hd);
    const aq = Math.sin(t * 3.1 + id * 11), as = (s.alert || 0); for (const k of [1, -1]) { _rf.copy(_hd).multiply(tr(_t, k * .07, A ? .1 : .08, .21, -.1 + aq * .08 * k - as * .2 + dz * .9, k * (.35 + Math.sin(t * 2.3 + k + id) * .16), 0)); this.put(k > 0 ? 'anten' : 'antenL', _rf); }
    // legs
    const L1 = .36, L2 = .53; for (let i = 0; i < 4; i++) {
      const sx = i % 2 ? -1 : 1, fr = i < 2 ? 1 : -1, pp = ph + ((i === 0 || i === 3) ? 0 : PI), lift = Math.max(0, Math.sin(pp)) * .15 * run, st = Math.cos(pp) * .27 * run;
      H_.set(sx * .12, .04, fr * .13 - .02).applyMatrix4(_bd); const w = lerp(.44, .55, cr) - (s.sit || 0) * .06, fx = sx * w, fz = fr * (.33 + cr * .06) + st * (s.back ? -1 : 1) + (s.sit || 0) * .18;
      F_.set(fx, 0, fz).applyMatrix4(_b); F_.y = (s.near ? world.h(F_.x, F_.z) : s.y) + lift + .01 - (s.sink || 0);
      if (dz) { T_.set(sx * (.12 + .05 * Math.sin(i + id * 9)), hip - .3 + .06 * i * .5, fr * .12 + .05).applyMatrix4(_b); F_.lerp(T_, dz); }
      B_.set(sx * .55, 1, fr * .3).applyQuaternion(_qa.setFromRotationMatrix(_b)); T2.copy(B_); this.limb(H_, F_, L1, L2, T2);
    }
    // weapon and arms
    const g = s.gun || 0; let has = s.gun !== 0 && dead < .5; const bolt = s.bolt || 0, bk = bolt > 0 ? Math.sin(clamp(bolt) * PI) : 0;
    const hold = (sx, x, y, z) => { H_.set(sx * .14, .47, .16).applyMatrix4(_bd); F_.set(x, y, z); T2.set(sx * .9, -1, -.25).applyQuaternion(_qa.setFromRotationMatrix(_bd)); this.limb(H_, F_, .3, .32, T2); };
    if (has) {
      const rc = s.rec || 0, rl = s.rl ? Math.sin(clamp(s.rl) * PI) : 0; _qa.setFromEuler(_e.set(-.65, .95, .25, 'YXZ')); _qb.setFromEuler(_e.set(-pit - lean + rl * .45, rl * .35, -rl * .4, 'YXZ')); _qa.slerp(_qb, aim);
      _rf.copy(_bd).multiply(_t.compose(_p.set(lerp(.17, .1, aim), lerp(.3, .52, aim), lerp(.18, .27, aim) - rc * .09), _qa, _s1)); this.put(g === 2 ? 'mg' : 'rifle', _rf); if (g === 1) { _bd2.copy(_rf).multiply(tr(_t, 0, .046, .02 - bk * .1)); this.put('bolt', _bd2); }
      s.muzzle = (s.muzzle || V3()).set(0, .02, g === 2 ? .8 : .95).applyMatrix4(_rf);
      T_.set(bk * .07, -.05 + bk * .07, -.1 - bk * .06).applyMatrix4(_rf); hold(-1 * -1, T_.x, T_.y, T_.z); T_.set(-.02, -.05 - rl * .1, .36 - rl * .26).applyMatrix4(_rf); hold(-1, T_.x, T_.y, T_.z);
    } else {
      const c = s.carry, th = s.throw || 0; for (const k of [1, -1]) {
        if (dz > .01) T_.set(k * .1, .22, .3); else if (c === 'body') T_.set(k * .3, .34, -.12); else if (c) T_.set(k * .08, .34, .36); else if (s.hands) T_.set(k * .3, .95 * s.hands + .2, .3); else T_.set(k * .2, .12 + Math.sin(ph + k) * .05 * run, .3 + Math.sin(ph * 1 + (k > 0 ? 0 : PI)) * .12 * run);
        if (th && k > 0) T_.set(.25, .5 + Math.sin(th * PI) * .5, -.35 + th * .9); T_.applyMatrix4(_bd); hold(k, T_.x, T_.y, T_.z);
        if (c && c !== 'body' && k > 0) { _rf.copy(_bd).multiply(tr(_t, 0, .36, .4, 0, t * .2, 0)); this.put(c === 'water' ? 'cargo' : 'note', _rf); }
      }
      if (s.slung) { _rf.copy(_bd).multiply(tr(_t, -.05, .42, -.2, -1.25, 0, .35)); this.put('rifle', _rf); }
    }
    s.top = hip + .85; s.headY = hip + .72;
  }
}
const _bd2 = new THREE.Matrix4();

// ------------------------------------------------------------------ behaviour
export class Troops {
  constructor(game) { this.G = game; this.kits = { ant: new Kit('ant', game.gfx.scene, game.world.partMat), wig: new Kit('wig', game.gfx.scene, game.world.partMat) }; this.list = []; this.hats = []; }
  clear() { this.list.length = 0; this.hats.length = 0; }
  add(o) { const s = Object.assign({ x: 0, z: 0, y: 0, yaw: 0, hp: 80, seed: Math.random(), ph: rnd(6), sp: 0, cr: 0, aim: 0, pitch: 0, rec: 0, gun: 1, team: 'foe', kind: 'foe', st: 'idle', tm: 0, cool: rnd(1, 3), rounds: 5, acc: 1, roll: Math.random() < .5 ? 1 : -1, dead: 0, alive: true }, o); s.y = this.G.world.h(s.x, s.z); this.list.push(s); return s; }
  living(team) { return this.list.filter(s => s.alive && s.team === team && !s.wound); }
  los(ax, ay, az, bx, by, bz) { const w = this.G.world, d = Math.hypot(bx - ax, bz - az), n = Math.max(3, Math.ceil(d / 1.6)); for (let i = 1; i < n; i++) { const t = i / n, x = lerp(ax, bx, t), z = lerp(az, bz, t), y = lerp(ay, by, t); if (w.h(x, z) > y) return false; } for (const c of w.colliders) { const t = clamp(((c.x - ax) * (bx - ax) + (c.z - az) * (bz - az)) / (d * d || 1)), x = lerp(ax, bx, t) - c.x, z = lerp(az, bz, t) - c.z; if (x * x + z * z < c.r * c.r && lerp(ay, by, t) < c.top && t > .02 && t < .97) return false; } return true; }
  hurt(s, dmg, from, head) {
    if (!s.alive) return; s.hp -= dmg; s.stun = 1; this.G.fx.hit(s.x, s.y + (head ? 1.1 : .6), s.z); if (s.hp > 0) { if (s.team === 'foe' && s.hp < 34 && !s.wound && Math.random() < .55) this.wound(s); return; }
    if (s.team === 'foe' && !head && !s.wound && dmg < 100 && Math.random() < .3) { s.hp = 12; this.wound(s); return; } this.kill(s, from);
  }
  wound(s) { s.wound = true; s.st = 'crawl'; s.tm = 0; this.hat(s); this.G.audio.play('chirr_die', { x: s.x, z: s.z, vol: .5, rate: rnd(.9, 1.15) }); }
  hat(s, vx = 0, vz = 0) { if (s.bare) return; s.bare = true; this.hats.push({ sp: s.sp0 || s.kit, x: s.x, y: s.y + 1.1, z: s.z, vx: vx + rnd(-1.4, 1.4), vy: rnd(2.5, 4), vz: vz + rnd(-1.4, 1.4), a: rnd(6), b: 0, w: rnd(5, 11), rest: 0 }); if (this.hats.length > 60) this.hats.shift(); }
  kill(s, from) { if (!s.alive) return; s.alive = false; s.st = 'dead'; s.dead = .001; s.sp = 0; if (Math.random() < .75) this.hat(s); this.G.audio.play('chirr_die', { x: s.x, z: s.z, vol: .55, rate: rnd(.85, 1.2) }); this.G.fallen(s, from); }
  shoot(s, T) { // T: target soldier or the player
    const G = this.G, d = Math.hypot(T.x - s.x, T.z - s.z), P = T.isPlayer; s.rec = 1; s.bolt = .001; s.rounds--; const m = s.muzzle || V3(s.x, s.y + 1, s.z); G.fx.muzzle(m, Math.sin(s.yaw), Math.cos(s.yaw), 1);
    G.audio.play(s.kit === 'ant' ? 'rifle_ant' : 'rifle_wig', { x: s.x, z: s.z, vol: d > 40 ? .5 : .75, rate: rnd(.94, 1.05) });
    let p = clamp(.62 - d * .0085, .06, .6) * s.acc * lerp(1, .42, T.cr || 0) * ((T.sp || 0) > 3 ? .62 : 1); if (P) p *= G.incoming(s); const tx = T.x, ty = T.y + lerp(.75, .45, T.cr || 0), tz = T.z;
    if (Math.random() < p) { G.fx.tracer(m, V3(tx, ty, tz)); if (P) G.hurtPlayer(rnd(20, 34), s); else this.hurt(T, rnd(30, 60), s); }
    else { const k = 1.12, a = rnd(6.28), o = rnd(.5, 1.8), x = lerp(s.x, tx, k) + Math.cos(a) * o, z = lerp(s.z, tz, k) + Math.sin(a) * o, y = G.world.h(x, z); G.fx.tracer(m, V3(x, Math.max(y, ty + rnd(-.4, .8)), z)); G.fx.dirt(x, y, z, 5, .5); if (P) G.nearMiss(); }
  }
  tick(dt, t) {
    const G = this.G, W = G.world, c = G.gfx.cam.position; this.kits.ant.begin(); this.kits.wig.begin();
    for (let i = this.list.length - 1; i >= 0; i--) {
      const s = this.list[i]; s.rec = damp(s.rec, 0, 9, dt); s.stun = damp(s.stun || 0, 0, 5, dt); if (s.bolt) { s.bolt += dt / .8; if (s.bolt >= 1) s.bolt = 0; } if (s.rl) { s.rl += dt / 2; if (s.rl >= 1) { s.rl = 0; s.rounds = s.kit === 'ant' ? 10 : 5; } }
      const x0 = s.x, z0 = s.z; if (s.alive) this.think(s, dt, t); else { s.dead = Math.min(1, s.dead + dt * 1.6); s.age = (s.age || 0) + dt; if (s.age > 40) s.sink = Math.min(.5, (s.sink || 0) + dt * .02); if (s.age > 75 || (s.age > 14 && this.list.length > 46)) { this.list.splice(i, 1); continue; } }
      if (s.gone) { this.list.splice(i, 1); continue; } const mv = Math.hypot(s.x - x0, s.z - z0) / (dt || 1); if (s.kind !== 'script') s.sp = damp(s.sp, mv, 10, dt); s.ph += s.sp * dt * 5.2;
      const gy = W.h(s.x, s.z); s.y = damp(s.y, Math.max(gy, W.wl - .35), 12, dt); const d = Math.hypot(s.x - c.x, s.z - c.z); s.near = d < 26; if (d < 74) this.kits[s.kit].pose(s, W, t);
    }
    if (G.player?.show) this.kits[G.player.kit].pose(G.player, W, t);
    for (const h of this.hats) { if (!h.rest) { h.vy -= 13 * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.z += h.vz * dt; h.b += h.w * dt; const g = W.h(h.x, h.z) + .06; if (h.y < g) { h.y = g; if (h.vy < -2.2) { h.vy *= -.35; h.vx *= .5; h.vz *= .5; h.w *= .5; G.audio.play('ping', { x: h.x, z: h.z, vol: .14, rate: rnd(1, 1.3) }); } else { h.rest = 1; h.b = Math.round(h.b / PI) * PI + rnd(-.2, .2); } } } const up = Math.cos(h.b) > 0; _rf.compose(_p.set(h.x, h.y + (up ? 0 : .06), h.z), _q.setFromEuler(_e.set(h.b, h.a, 0, 'YXZ')), _s1); _rf.multiply(tr(_t, 0, up ? -.2 : -.38, 0)); this.kits[h.sp].put('helm', _rf); }
    G.extraPose?.(this.kits, _t, tr); this.kits.ant.end(); this.kits.wig.end();
  }
  go(s, x, z, v, dt) { const dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz); if (d < .25) return true; s.yaw += angDiff(s.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 7); const k = Math.min(d, v * dt * (this.G.world.h(s.x, s.z) < this.G.world.wl ? .55 : 1)) / d; s.x += dx * k; s.z += dz * k; this.G.push(s, .35); return false; }
  face(s, x, z, dt, k = 6) { const a = angDiff(s.yaw, Math.atan2(x - s.x, z - s.z)); s.yaw += a * Math.min(1, dt * k); return Math.abs(a); }
  target(s, range = 60) { // whoever is closest and can be seen
    const G = this.G; let best = null, bd = range; const try_ = o => { const d = Math.hypot(o.x - s.x, o.z - s.z) * (o.isPlayer ? .95 : 1); if (d < bd && this.los(s.x, s.y + 1.05, s.z, o.x, o.y + lerp(.95, .42, o.cr || 0), o.z)) { bd = d; best = o; } };
    if (s.team === 'foe') { const P = G.player; if (P.alive && P.show && G.visible(s)) try_(P); } for (const o of this.list) if (o.alive && !o.wound && o.team !== s.team && o.kind !== 'bearer' && o.kind !== 'script' && s.kind !== 'bearer') try_(o); return best;
  }
  fight(s, dt, range) { s.cool -= dt; if (s.rl) { s.aim = damp(s.aim, 1, 4, dt); return true; } s.look2 = (s.look2 || 0) - dt; if (s.look2 <= 0) { s.look2 = rnd(.35, .7); s.tg = this.target(s, range); } const T = s.tg; if (!T || !(T.isPlayer ? T.alive : T.alive && !T.wound)) { s.aim = damp(s.aim, .25, 3, dt); return false; } const a = this.face(s, T.x, T.z, dt); s.aim = damp(s.aim, 1, 6, dt); const d = Math.hypot(T.x - s.x, T.z - s.z); s.pitch = damp(s.pitch, Math.atan2(T.y + .7 - (s.y + 1.05), d), 6, dt); if (s.cool <= 0 && a < .15 && s.aim > .85) { this.shoot(s, T); s.cool = rnd(1.7, 3.4) * (s.slow || 1); if (s.rounds <= 0) { s.rl = .001; this.G.audio.play('reload', { x: s.x, z: s.z, vol: .25 }); } } return true; }
  think(s, dt, t) {
    const G = this.G, W = G.world; s.tm += dt; if (G.scare(s)) { s.cr = damp(s.cr, 1, 8, dt); s.aim = damp(s.aim, 0, 5, dt); return; }
    if (s.wound) { if (s.team === 'foe') { s.cr = 1; s.bare = true; s.gun = 0; this.go(s, s.x + Math.sin(s.seed * 9 + t * .3) * 2, s.z - 8, .85, dt); if (s.z < -44 || s.tm > 46) { G.letGo(s); s.gone = true; } } return; }
    if (s.kind === 'script') return; // moved by the chapter itself
    if (s.kind === 'home') { // our side: keep to the fire step
      const z = W.tz(s.x) - 1.35, busy = this.fight(s, dt, 52); s.cr = damp(s.cr, s.rl || (s.cool > 1.2 && busy && s.seed > .4) ? .9 : 0, 5, dt); if (Math.abs(s.z - z) > .4) this.go(s, s.x, z, 2.5, dt); else if (!busy) this.face(s, s.x + Math.sin(t * .2 + s.seed * 20) * 4, z - 10, dt, 2); return;
    }
    if (s.kind === 'foe') {
      if (s.st === 'back') { s.aim = damp(s.aim, 0, 5, dt); s.cr = damp(s.cr, .2, 3, dt); this.go(s, s.x + Math.sin(s.seed * 30) * 3, s.z - 10, 3.7, dt); if (s.z < -46 || Math.hypot(s.x - G.player.x, s.z - G.player.z) > 68) { G.letGo(s); s.gone = true; } return; }
      const tz = W.tz(s.x); if (s.st === 'idle') { s.st = 'adv'; s.wx = s.x; s.wz = s.z + 6; }
      if (s.st === 'adv') { s.aim = damp(s.aim, 0, 4, dt); s.cr = damp(s.cr, .3, 4, dt); if (this.go(s, s.wx, s.wz, s.v || 3.1, dt) || s.tm > 7) { s.st = 'cover'; s.tm = 0; s.hold = rnd(1.6, 4.4); } }
      else if (s.st === 'cover') { const busy = this.fight(s, dt, 58); s.cr = damp(s.cr, s.cool < .9 && busy ? .15 : .95, 5, dt); if (s.tm > s.hold && !s.rl) { s.tm = 0; if (tz - s.z < 13) { s.st = 'storm'; } else { s.st = 'adv'; const n = this.cover(s, tz); s.wx = n[0]; s.wz = n[1]; } } }
      else if (s.st === 'storm') { // into the ditch
        const T = this.nearest(s), d = T ? Math.hypot(T.x - s.x, T.z - s.z) : 99; s.cr = damp(s.cr, 0, 5, dt); s.aim = damp(s.aim, 1, 4, dt); if (T && d > 1.25) this.go(s, T.x, T.z, 4.1, dt); else if (T) { this.face(s, T.x, T.z, dt, 10); s.jab = (s.jab || 0) - dt; if (s.jab <= 0) { s.jab = 1.15; s.rec = 1; G.audio.play('hit', { x: s.x, z: s.z, vol: .7 }); if (T.isPlayer) G.hurtPlayer(26, s); else this.hurt(T, 45, s); } } else if (s.tm > 5) s.st = 'back';
      } return;
    }
    if (s.kind === 'patrol') { const see = G.visible(s) && Math.hypot(G.player.x - s.x, G.player.z - s.z) < G.sight; if (see || s.tg) { const busy = this.fight(s, dt, 34); s.cr = damp(s.cr, .3, 4, dt); s.alert = 1; if (!busy) { s.lost = (s.lost || 0) + dt; if (s.lost > 5) { s.tg = null; s.lost = 0; s.alert = 0; } } else s.lost = 0; return; } s.aim = damp(s.aim, .1, 3, dt); s.cr = damp(s.cr, G.flareUp ? 1 : .25, 4, dt); if (G.flareUp) return; if (!s.wx || this.go(s, s.wx, s.wz, 1.5, dt) || s.tm > 14) { s.tm = 0; s.wx = clamp(s.hx + rnd(-14, 14), -54, 54); s.wz = clamp(s.hz + rnd(-9, 9), -44, 44); } return; }
    if (s.kind === 'bearer') { s.cr = damp(s.cr, .15, 4, dt); const P = G.player, near = Math.hypot(P.x - s.x, P.z - s.z) < 7; if (near && !s.met) { s.met = 1; s.pause = 2.6; G.metBearer(s); } if (s.pause > 0) { s.pause -= dt; this.face(s, P.x, P.z, dt, 3); s.nod = s.pause < 1.3 ? Math.sin((1.3 - s.pause) / 1.3 * PI) * .45 : 0; return; } s.nod = 0; if (this.go(s, s.wx, s.wz, s.carry ? 1.25 : 2, dt) || s.tm > 40) { s.tm = 0; if (s.carry) { s.carry = null; s.wx = rnd(-40, 40); s.wz = rnd(-20, 14); } else { s.carry = 'body'; s.wx = rnd(-30, 30); s.wz = -42; } } }
  }
  nearest(s) { const G = this.G; let b = G.player.alive && G.player.show ? G.player : null, bd = b ? Math.hypot(b.x - s.x, b.z - s.z) : 99; for (const o of this.list) if (o.alive && !o.wound && o.team !== s.team && o.kind === 'home') { const d = Math.hypot(o.x - s.x, o.z - s.z); if (d < bd) { bd = d; b = o; } } return b; }
  cover(s, tz) { const w = this.G.world, nz = Math.min(s.z + rnd(7, 14), tz - 9); let b = [clamp(s.x + rnd(-8, 8), -56, 56), nz], bs = -9; for (const c of [...w.colliders, ...w.craters]) { if (c.z < s.z + 3 || c.z > tz - 8 || Math.abs(c.x - s.x) > 13) continue; const q = 6 - Math.abs(c.z - nz) * .4 - Math.abs(c.x - s.x) * .3 + rnd(3); if (q > bs) { bs = q; b = [c.x + rnd(-1, 1), c.z - Math.min(c.r * .7, 2.4) - .6]; } } return b; }
}
