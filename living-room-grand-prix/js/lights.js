// Lights in the lane ahead: green keep going, yellow ease off, red lift.
import * as THREE from 'three';
import { at, laneOff, wrap } from './track.js';
const N = 40, STEP = 1.7, f = {};
export class Lights {
  constructor(W, T, c) { this.T = T; this.c = c; const g = this.g = new THREE.BufferGeometry(), I = []; this.P = new Float32Array(N * 6); this.C = new Float32Array(N * 8); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.C, 4)); for (let i = 0; i < N - 1; i += 2) I.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); g.setIndex(I); const m = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -7, polygonOffsetUnits: -7 }); this.m = new THREE.Mesh(g, m); this.m.frustumCulled = false; this.m.renderOrder = 3; W.group.add(this.m); W.own(g, m); this.cols = [[.1, 1.5, .4, .62], [2.2, 1.3, .05, .92], [3, .1, .05, 1]]; }
  step(on) { const { T, c } = this; this.m.visible = !!on && c.mode === 'run' && !c.done && !!c.guard; if (!this.m.visible) return; const w = T.free ? .85 : .72;
    for (let i = 0; i < N; i++) { const s0 = (Math.floor(c.s / (2 * STEP)) + 1) * 2 * STEP + i * STEP - (i & 1 ? .7 : 0), lapped = s0 >= T.L, s = wrap(s0, T.L); at(T, s, f); const side = lapped && T.flip ? -c.side : c.side, o = T.free ? c.line.d[f.i] : laneOff(f, side), V = c.guard[T.free || side > 0 ? 0 : 1], q = V[(wrap(s + c.v * .10, T.L) / T.ds | 0) % T.n], r = c.v / q, k = this.cols[r < .94 ? 0 : r < 1.06 ? 1 : 2], fade = Math.min(1, (N - i) / 14, (i + 2) / 5);
      for (let e = 0; e < 2; e++) { const x = o + (e ? -w : w), p = (i * 2 + e) * 3, a = (i * 2 + e) * 4; this.P[p] = f.px + f.lx * x + f.ux * .03; this.P[p + 1] = f.py + f.ly * x + f.uy * .03; this.P[p + 2] = f.pz + f.lz * x + f.uz * .03; this.C[a] = k[0]; this.C[a + 1] = k[1]; this.C[a + 2] = k[2]; this.C[a + 3] = k[3] * fade; } }
    this.g.attributes.position.needsUpdate = this.g.attributes.color.needsUpdate = true; }
}
