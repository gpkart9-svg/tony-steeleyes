/* A small bossa nova trio and a bar full of noises, all made on the spot. */
(function () {
  'use strict';
  let ac = null, out, sfx, mus, noise, on = true, next = 0, step = 0;
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  function wake() {
    if (!on) return;
    if (!ac) {
      const X = window.AudioContext || window.webkitAudioContext; if (!X) return; ac = new X();
      out = ac.createDynamicsCompressor(); out.threshold.value = -14; out.ratio.value = 4; out.connect(ac.destination);
      sfx = ac.createGain(); sfx.gain.value = .75; sfx.connect(out); mus = ac.createGain(); mus.gain.value = .30; mus.connect(out);
      const d = ac.createDelay(1), f = ac.createGain(); d.delayTime.value = .23; f.gain.value = .22; mus.connect(d); d.connect(f); f.connect(d); f.connect(out);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const b = noise.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1;
      next = ac.currentTime + .3; setInterval(band, 110);
    }
    if (ac.state === 'suspended') ac.resume().catch(() => { });
  }
  function tone(a, b, t, len, v, type, bus) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(a, t); if (a !== b) o.frequency.exponentialRampToValueAtTime(b, t + len); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .007); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g); g.connect(bus || sfx); o.start(t); o.stop(t + len + .03); }
  function hiss(t, len, v, a, q, b, bus) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(a, t); f.frequency.linearRampToValueAtTime(b || a, t + len); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.02, len * .3)); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f); f.connect(g); g.connect(bus || sfx); s.start(t, Math.random() * .6); s.stop(t + len + .02); }
  const vibe = (n, t, v) => { tone(hz(n), hz(n), t, 1.1, v, 'sine', mus); tone(hz(n + 24), hz(n + 24), t, .16, v * .18, 'sine', mus); };
  const nylon = (n, t, v) => { tone(hz(n), hz(n), t, .42, v, 'triangle', mus); };
  // eight bars, eight steps each: bass root, bass fifth, chord, melody (step: note)
  const TUNE = [[41, 48, [57, 60, 64, 67], { 0: 72, 3: 71, 6: 69 }], [40, 45, [55, 59, 62, 66], { 2: 67, 5: 66 }], [38, 45, [53, 57, 60, 64], { 0: 69, 3: 67, 6: 65 }], [43, 50, [53, 57, 59, 64], { 2: 64, 5: 62, 7: 64 }], [36, 43, [52, 55, 59, 62], { 0: 67, 4: 71, 6: 74 }], [45, 40, [55, 59, 61, 65], { 1: 73, 4: 70, 7: 69 }], [38, 45, [53, 57, 60, 64], { 0: 72, 3: 69, 6: 65 }], [43, 38, [53, 56, 59, 63], { 2: 63, 4: 62 }]];
  function band() {
    if (!ac || !on || ac.state !== 'running') return; if (next < ac.currentTime - .5) next = ac.currentTime + .05;
    while (next < ac.currentTime + .35) {
      const s8 = 60 / 124 / 2, b = TUNE[(step / 8 | 0) % 8], k = step % 8, chorus = (step / 64 | 0) % 3, t = next + (k % 2 ? .012 : 0);
      if (k === 0 || k === 3) tone(hz(b[0]), hz(b[0]), t, .42, .62, 'triangle', mus); if (k === 4 || k === 7) tone(hz(b[1]), hz(b[1]), t, .34, .5, 'triangle', mus);
      if ([1, 3, 6].includes(k)) b[2].forEach((n, i) => nylon(n, t + i * .006, .11)); hiss(t, .05, k % 2 ? .05 : .09, 6500, 1.2, 7200, mus); if (k === 2 || k === 5) tone(1750, 1700, t, .03, .07, 'square', mus);
      const m = b[3][k]; if (m && chorus !== 1) vibe(m + (chorus === 2 ? 12 : 0), t, .34); if (chorus === 1 && [0, 3, 5].includes(k)) vibe(b[2][(step * 7) % 4] + 12, t, .24);
      step++; next += s8;
    }
  }
  const PENTA = [60, 62, 65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 91], S = {
    pick: (t, i) => { const n = PENTA[Math.min(13, i)]; tone(hz(n), hz(n), t, .22, .34, 'triangle'); tone(hz(n + 12), hz(n + 12), t, .10, .10); }, unpick: t => tone(520, 380, t, .07, .15, 'triangle'),
    glug: (t, i) => { tone(240 + i * 26, 420 + i * 40, t, .09, .32); hiss(t, .06, .10, 900 + i * 90, 1.4); }, clink: (t, i) => { tone(2100 + i * 160, 2090 + i * 160, t, .16, .11); tone(3270 + i * 200, 3260 + i * 200, t, .10, .06); },
    cash: t => { hiss(t, .05, .22, 3200, 2); tone(hz(88), hz(88), t + .05, .5, .22); tone(hz(93), hz(93), t + .12, .6, .24); }, big: t => [72, 76, 79, 84, 88].forEach((n, i) => { tone(hz(n), hz(n), t + i * .07, .5, .26, 'triangle'); }),
    door: t => { tone(hz(84), hz(84), t, .4, .10); tone(hz(79), hz(79), t + .12, .5, .10); }, sad: t => { tone(330, 294, t, .2, .22, 'triangle'); tone(262, 220, t + .2, .34, .22, 'triangle'); }, no: t => tone(200, 150, t, .1, .2, 'triangle'), tap: t => tone(520, 640, t, .06, .18, 'triangle'),
    stir: t => { for (let i = 0; i < 9; i++) hiss(t + i * .07, .05, .30, 2600 + (i % 2) * 1500, 2.2); }, pop: t => { hiss(t, .08, .6, 1400, .7, 400); tone(180, 900, t, .07, .4); hiss(t + .08, .7, .14, 5200, .8, 7800); }, drop: (t, i) => tone(300 - i * 16, 210, t, .05, .09, 'triangle'),
    shaker: t => { tone(1300, 1900, t, .10, .16); tone(1900, 2500, t + .09, .16, .14); }, whale: t => { tone(110, 190, t, 1.1, .3); tone(190, 80, t + 1.1, 1.5, .3); tone(222, 164, t + 1.0, 1.4, .1); }, odd: t => [69, 73, 76, 81, 80].forEach((n, i) => tone(hz(n), hz(n), t + i * .1, .45, .2, 'triangle')), buzz: t => { for (let i = 0; i < 6; i++) tone(118, 118, t + i * .07, .03, .16, 'sawtooth'); },
    lose: t => [67, 63, 60, 55].forEach((n, i) => tone(hz(n), hz(n), t + i * .2, .5, .24, 'triangle')) };
  window.Sound = { wake, get on() { return on; }, set(v) { on = v; if (v) wake(); else if (ac) ac.suspend(); }, play(n, k, late) { if (on && ac && ac.state === 'running') S[n](ac.currentTime + .004 + (late || 0), k || 0); } };
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (on) ac.resume().catch(() => { }); });
})();
