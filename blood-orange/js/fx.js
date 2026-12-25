// Look of the picture: fog, film colour, glow, puddles and soft contact shadows.
// Medium and High draw the scene once into a wide-range picture and finish it in one pass, with the glow worked
// out on tiny copies of it. Low draws straight to the screen and only gets the parts that cost next to nothing.
'use strict';
const FX = {
  post: false, ripples: 0, blobs: null,
  // shared by every material, so one write reaches all of them
  u: {
    uFogC: { value: new THREE.Color() }, uFogS: { value: new THREE.Color() }, uFogP: { value: new THREE.Vector4(0, 0, .1, 0) }, uSunD: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color() },
    uTop: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uBeam: { value: new THREE.Vector4(0, 0, -1, 0) }, uRim: { value: new THREE.Vector4(1, 1, 1, .3) }, uRain: { value: 0 }, uTime: { value: 0 }, uWet: { value: 0 }, uEye: { value: .2 },
  },
  grade: { value: new THREE.Vector4(1, 1, 0, 0) }, // saturation, contrast, night, rain

  // Runs before any material is made. low: skip the ground mist sum.
  chunks(low) {
    const C = THREE.ShaderChunk;
    C.fog_pars_vertex = '#ifdef USE_FOG\n varying vec3 vFogV;\n#endif';
    C.fog_vertex = '#ifdef USE_FOG\n vFogV = mvPosition.xyz * mat3(viewMatrix);\n#endif';
    C.fog_pars_fragment = `#ifdef USE_FOG
      uniform vec3 fogColor; uniform float fogDensity; uniform vec3 uFogC, uFogS, uSunD; uniform vec4 uFogP, uBeam; varying vec3 vFogV;
      vec3 boFog(vec3 c) {
        float d = length(vFogV); vec3 v = vFogV / max(d, .001); float f = fogDensity * d; f *= f;
        ${low ? '' : 'float q = v.y * d * uFogP.y; f += uFogP.x * d * (abs(q) > .001 ? (1. - exp(-q)) / q : 1.);'}
        float s = max(dot(v, uSunD), 0.); s *= s; vec3 fc = uFogC + uFogS * s * s;
        ${low ? '' : 'if (uBeam.w > 0.) fc += vec3(1., .93, .78) * uBeam.w * smoothstep(.86, .99, dot(v, uBeam.xyz)) * exp(-d * .035);'}
        return mix(c, fc, 1. - exp(-f)); }
    #endif`;
    C.fog_fragment = '';
    // fog goes in before the film curve, so far hills and the sky meet at the same colour
    C.opaque_fragment = C.opaque_fragment + '\n#ifdef USE_FOG\n gl_FragColor.rgb = boFog(gl_FragColor.rgb);\n#endif';
    C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', this.film);
    // lamps, flares and muzzle flash no longer burn out what is right next to them
    C.lights_pars_begin = C.lights_pars_begin.replace('pow( lightDistance, decayExponent )', 'pow( sqrt( lightDistance * lightDistance + 5. ), decayExponent )');
  },
  film: `vec3 CustomToneMapping( vec3 color ) {
    color = ACESFilmicToneMapping( color ); float l = dot( color, vec3( .25, .65, .1 ) );
    color = mix( color * vec3( .93, 1.0, 1.07 ), color * vec3( 1.045, 1.0, .93 ), smoothstep( .02, .45, l ) );
    color = mix( vec3( l ), color, 1.07 ); return clamp( color * ( .93 + .14 * smoothstep( 0., .5, l ) ), 0., 1. ); }`,
  patch(m, f) { m.onBeforeCompile = (s, r) => { Object.assign(s.uniforms, this.u); f && f(s, r); }; return m; },

  init(r, q) {
    this.r = r; this.want = q.post && !!r.getContext().getExtension('EXT_color_buffer_float'); this.q = q; this.mk();
  },
  mk() {
    const T = THREE, tri = new T.BufferGeometry(); tri.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.scene = new T.Scene(); this.quad = new T.Mesh(tri); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const mat = (u, fs) => new T.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, blending: T.NoBlending, vertexShader: 'varying vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }', fragmentShader: 'varying vec2 v;\n' + fs });
    const V2 = () => ({ value: new T.Vector2(1, 1) }), tex = () => ({ value: null });
    // first step down keeps only what is brighter than paper white
    this.mPre = mat({ t: tex(), k: V2(), px: V2(), ex: { value: 1 } }, 'uniform sampler2D t; uniform vec2 k, px; uniform float ex; vec3 g(vec2 o){ return min(texture2D(t, (v + o * px) * k).rgb * ex, vec3(9.)); } void main(){ vec3 c = (g(vec2(-1.)) + g(vec2(1., -1.)) + g(vec2(-1., 1.)) + g(vec2(1.))) * .25; float m = max(c.r, max(c.g, c.b)), s = clamp(m - .85, 0., 1.); gl_FragColor = vec4(c * max(m - 1.35, s * s * .25) / max(m, .001), 1.); }');
    this.mDn = mat({ t: tex(), px: V2() }, 'uniform sampler2D t; uniform vec2 px; void main(){ gl_FragColor = vec4((texture2D(t, v).rgb * 4. + texture2D(t, v - px).rgb + texture2D(t, v + px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v + vec2(-px.x, px.y)).rgb) * .125, 1.); }');
    this.mUp = mat({ t: tex(), px: V2(), g: { value: 1 } }, 'uniform sampler2D t; uniform vec2 px; uniform float g; void main(){ vec3 c = texture2D(t, v + vec2(-px.x, 0.) * 2.).rgb + texture2D(t, v + vec2(px.x, 0.) * 2.).rgb + texture2D(t, v + vec2(0., px.y) * 2.).rgb + texture2D(t, v - vec2(0., px.y) * 2.).rgb; c += 2. * (texture2D(t, v + px).rgb + texture2D(t, v - px).rgb + texture2D(t, v + vec2(px.x, -px.y)).rgb + texture2D(t, v + vec2(-px.x, px.y)).rgb); gl_FragColor = vec4(c / 12. * g, 1.); }'); this.mUp.blending = T.AdditiveBlending; this.mUp.transparent = true;
    this.mEnd = mat({ t: tex(), b: tex(), k: V2(), toneMappingExposure: { value: 1 }, bl: { value: .9 }, G: this.grade, s: { value: 0 }, hurt: { value: 0 } }, `uniform sampler2D t, b; uniform vec2 k; uniform float bl, s, hurt; uniform vec4 G;
      ${THREE.ShaderChunk.tonemapping_pars_fragment}
      void main(){ vec2 q = v - .5; vec3 c = texture2D(t, v * k).rgb + texture2D(b, v).rgb * bl / toneMappingExposure;
        c = CustomToneMapping(c); float l = dot(c, vec3(.25, .65, .1)); c = mix(vec3(l), c, G.x); c = mix(c, c * c * (3. - 2. * c), G.y);
        c *= 1. - dot(q, q) * (.55 + G.z * .35); c = mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1. / 2.4)) - .055, step(.0031308, c));
        float n = fract(sin(dot(gl_FragCoord.xy + s, vec2(12.9898, 78.233))) * 43758.5453) - .5; gl_FragColor = vec4(c + n * (.016 + G.z * .01) * (1. - l * .6), 1.); }`);
  },
  size(w, h) { // full drawing size; the live scale only changes how much of it is used
    this.w = w; this.h = h; if (!this.want || this.rt && this.rw === w && this.rh === h) return; this.free(); this.rw = w; this.rh = h; const T = THREE, o = { format: T.RGBFormat, type: T.UnsignedInt101111Type, generateMipmaps: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter };
    this.rt = new T.WebGLRenderTarget(w, h, Object.assign({ samples: this.q.msaa, depthBuffer: true }, o)); this.b = []; for (let i = 0, a = w >> 2, c = h >> 2; i < 4; i++, a >>= 1, c >>= 1) this.b.push(new T.WebGLRenderTarget(Math.max(2, a), Math.max(2, c), Object.assign({ depthBuffer: false }, o)));
  },
  free() { if (this.rt) { this.rt.dispose(); this.b.forEach(b => b.dispose()); this.rt = null; } },
  pass(m, out) { this.quad.material = m; this.r.setRenderTarget(out); this.r.render(this.scene, this.cam); },
  draw(scene, cam, scale) {
    const r = this.r; if (!(this.on = this.want && opt.glow)) { r.setRenderTarget(null); r.clear(); r.render(scene, cam); return; }
    const w = Math.max(2, Math.round(this.w * scale)), h = Math.max(2, Math.round(this.h * scale)); this.rt.viewport.set(0, 0, w, h); this.rt.scissor.set(0, 0, w, h); this.rt.scissorTest = true;
    r.setRenderTarget(this.rt); r.clear(); r.render(scene, cam); const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; const kx = w / this.w, ky = h / this.h, B = this.b;
    let u = this.mPre.uniforms; u.t.value = this.rt.texture; u.k.value.set(kx, ky); u.px.value.set(.5 / B[0].width, .5 / B[0].height); u.ex.value = r.toneMappingExposure; this.pass(this.mPre, B[0]);
    u = this.mDn.uniforms; for (let i = 1; i < 4; i++) { u.t.value = B[i - 1].texture; u.px.value.set(1 / B[i - 1].width, 1 / B[i - 1].height); this.pass(this.mDn, B[i]); }
    u = this.mUp.uniforms; for (let i = 3; i > 0; i--) { u.t.value = B[i].texture; u.px.value.set(.5 / B[i].width, .5 / B[i].height); u.g.value = 1; this.pass(this.mUp, B[i - 1]); }
    u = this.mEnd.uniforms; u.t.value = this.rt.texture; u.b.value = B[0].texture; u.k.value.set(kx, ky); u.toneMappingExposure.value = r.toneMappingExposure; u.s.value = (T * 61) % 97; this.pass(this.mEnd, null); r.shadowMap.autoUpdate = sh;
  },

  // ---------- soft contact shadows, blood pools and splashes: one instanced quad ----------
  B: { n: 0, cap: 260, splat: [] },
  initBlobs(scene) {
    const T = THREE, B = this.B, g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, 0, 1, 1, 0, 1, 1, 0, -1, -1, 0, -1]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
    B.a = new T.InstancedBufferAttribute(new Float32Array(B.cap * 4), 4).setUsage(T.DynamicDrawUsage); B.b = new T.InstancedBufferAttribute(new Float32Array(B.cap * 4), 4).setUsage(T.DynamicDrawUsage); g.setAttribute('a', B.a); g.setAttribute('b', B.b);
    const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -40, uniforms: { uFogP: this.u.uFogP, den: { value: 0 }, lum: { value: 1 } },
      vertexShader: 'attribute vec4 a, b; varying vec2 v; varying float k, al, d; void main(){ v = position.xz; k = b.w; al = b.z; float c = cos(a.w), s = sin(a.w); vec2 p = position.xz * abs(b.xy); vec4 m = viewMatrix * vec4(a.x + p.x * c + p.y * s, a.y, a.z - p.x * s + p.y * c, 1.); d = length(m.xyz); gl_Position = projectionMatrix * m; }',
      fragmentShader: `varying vec2 v; varying float k, al, d; uniform float den, lum; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y); }
        void main(){ float r = length(v), A; vec3 c = vec3(0.); if (k < .5) { A = 1. - smoothstep(.05, 1., r); A *= A; } else { float e = n(v * 2.6 + k) * .5 + n(v * 7. - k) * .3; A = 1. - smoothstep(.5, .56, r * (.6 + e)); c = vec3(.085, .006, .005) * lum * (.75 + .5 * n(v * 5. + k)); }
        A *= al * exp(-den * den * d * d); if (A < .004) discard; gl_FragColor = vec4(c, A);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}` });
    B.m = new T.Mesh(g, m); B.m.frustumCulled = false; B.m.renderOrder = 2; scene.add(B.m);
  },
  blob(x, y, z, rx, rz, rot, al, kind = 0) { const B = this.B, i = B.n; if (i >= B.cap) return; B.n++; B.a.array.set([x, y + .075, z, rot], i * 4); B.b.array.set([rx, rz, al, kind], i * 4); },
  splat(x, z, r) { const s = this.B.splat; if (s.length > 46) s.shift(); s.push([x, z, r, Math.random() * 6.28, 1 + Math.random() * 40, 0]); },
  blobTick(dt) { const B = this.B; for (let i = B.splat.length - 1; i >= 0; i--) { const s = B.splat[i]; s[5] += dt; if (s[5] > 60) { B.splat.splice(i, 1); continue; } const d = Math.hypot(s[0] - cam.position.x, s[1] - cam.position.z); if (d < 40) this.blob(s[0], City.ground(s[0], s[1], P.y), s[1], s[2], s[2], s[3], .85 * Math.min(1, (60 - s[5]) / 8), s[4]); }
    B.m.geometry.instanceCount = B.n; B.a.clearUpdateRanges(); B.b.clearUpdateRanges(); B.a.addUpdateRange(0, B.n * 4); B.b.addUpdateRange(0, B.n * 4); B.a.needsUpdate = B.b.needsUpdate = true; B.m.visible = B.n > 0; const u = B.m.material.uniforms; u.den.value = scene.fog.density; u.lum.value = clamp(hemi.intensity * .4 + sun.intensity * .3, .12, 1.4); B.n = 0; },
  // still things (cars, barriers, trees, buildings) get theirs baked into their city block
  soft() {
    const p = [], a = [], i = []; return {
      rect(x, y, z, rot, x0, x1, z0, z1, w, al, inside) { const c = Math.cos(rot), s = Math.sin(rot), o = p.length / 3, v = (u, q, k) => { p.push(x + u * c + q * s, y, z - u * s + q * c); a.push(k); }; const d = inside ? -w : w;
        v(x0, z0, al); v(x1, z0, al); v(x1, z1, al); v(x0, z1, al); v(x0 - d, z0 - d, 0); v(x1 + d, z0 - d, 0); v(x1 + d, z1 + d, 0); v(x0 - d, z1 + d, 0); for (let k = 0; k < 4; k++) { const n = (k + 1) % 4; i.push(o + k, o + 4 + k, o + 4 + n, o + k, o + 4 + n, o + n); } if (!inside && al > .5) i.push(o, o + 1, o + 2, o, o + 2, o + 3); },
      disc(x, y, z, r, al) { const o = p.length / 3; p.push(x, y, z); a.push(al); for (let k = 0; k < 9; k++) { const q = k / 9 * 6.2832; p.push(x + Math.cos(q) * r, y, z + Math.sin(q) * r); a.push(0); i.push(o, o + 1 + k, o + 1 + (k + 1) % 9); } },
      build() { if (!i.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('al', new THREE.Float32BufferAttribute(a, 1)); g.setIndex(p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(i, 1) : new THREE.Uint16BufferAttribute(i, 1)); g.computeBoundingSphere(); return new THREE.Mesh(g, FX.softMat()); } };
  },
  softMat() { return this.sm ||= new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -30, vertexShader: 'attribute float al; varying float k; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.); k = al * smoothstep(75., 45., length(m.xyz)); gl_Position = projectionMatrix * m; }', fragmentShader: 'varying float k; void main(){ if (k < .004) discard; gl_FragColor = vec4(0., 0., 0., k * k * (3. - 2. * k)); }' }); },
};
