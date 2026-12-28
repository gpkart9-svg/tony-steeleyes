/* Sound made on the spot: needle clicks, plucked strings and an original waltz for a quiet page. */
(function () {
  'use strict';
  let ac = null, sfx, mus, noise, on = true, music = false, timer = 0, next = 0, beat = 0;
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  function wake() {
    if (!on && !music) return;
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ac = new C(); const out = ac.createGain(); out.gain.value = .85; out.connect(ac.destination);
      sfx = ac.createGain(); sfx.gain.value = .7; sfx.connect(out);
      mus = ac.createGain(); mus.gain.value = .16; mus.connect(out);
      const e = ac.createDelay(1), f = ac.createGain(); e.delayTime.value = .33; f.gain.value = .24; mus.connect(e); e.connect(f); f.connect(e); f.connect(out);
      noise = ac.createBuffer(1, ac.sampleRate / 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
    if (music && !timer) { next = ac.currentTime + .3; timer = setInterval(tick, 150); }
  }
  function tone(n, t, len, vol, type, bus, slide) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'triangle'; o.frequency.setValueAtTime(hz(n), t); if (slide) o.frequency.exponentialRampToValueAtTime(hz(n + slide), t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); g.connect(bus || sfx); o.start(t); o.stop(t + len + .03);
  }
  function tap(t, vol, freq, len) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = 3;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f); f.connect(g); g.connect(sfx); s.start(t, Math.random() * .3); s.stop(t + len + .02);
  }
  // sixteen bars in three: bass note, then the tune
  const BARS = [[48, [64, 67, 72]], [45, [71, 69, 64]], [41, [65, 69, 72]], [43, [71, 67, 62]], [48, [64, 72, 76]], [40, [74, 71, 67]], [41, [69, 72, 77]], [43, [76, 74, 71]], [45, [72, 76, 81]], [40, [79, 76, 71]], [41, [77, 72, 69]], [48, [76, 72, 67]], [38, [74, 69, 65]], [43, [71, 74, 77]], [48, [76, 0, 72]], [43, [67, 0, 0]]];
  function tick() {
    if (!ac || !music || ac.state !== 'running') return; if (next < ac.currentTime - .5) next = ac.currentTime + .1;
    while (next < ac.currentTime + .5) {
      const b = BARS[(beat / 3 | 0) % 16], k = beat % 3, round = (beat / 48 | 0) % 3;
      if (k === 0) tone(b[0], next, 1.3, .5, 'triangle', mus); else tone(b[0] + (k === 1 ? 12 : 16), next, .7, .16, 'triangle', mus);
      const m = b[1][k]; if (m && !(round === 1 && k === 1)) { tone(m, next + .008, 1.2, .34, 'triangle', mus); tone(m + 12, next + .008, .4, .06, 'sine', mus); }
      beat++; next += .44;
    }
  }
  const play = f => { if (!on) return; wake(); if (ac && ac.state !== 'closed') f(ac.currentTime + .005); };
  window.Sound = {
    set(a, m) { on = a; music = m; if (!m && timer) { clearInterval(timer); timer = 0; } if (ac && (a || m)) wake(); }, wake, sleep() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    key() { play(t => tap(t, .22, 2300, .035)); }, back() { play(t => tap(t, .2, 1300, .045)); }, pick(i) { play(t => tone(67 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26][Math.min(11, i || 0)], t, .22, .16)); },
    knit() { play(t => { tap(t, .5, 3100, .03); tap(t + .055, .35, 2500, .035); }); }, no() { play(t => { tone(52, t, .16, .22, 'triangle'); tone(49, t + .09, .2, .2, 'triangle'); }); },
    good() { play(t => { tone(72, t, .3, .18); tone(79, t + .08, .4, .18); }); }, link() { play(t => { tone(64, t, .25, .16); tone(71, t + .06, .3, .16); tone(76, t + .12, .4, .14); }); },
    ball(i) { play(t => { tone(72 + [0, 4, 7, 12][Math.min(3, i)], t, .5, .22); tone(84 + [0, 4, 7, 12][Math.min(3, i)], t, .25, .07, 'sine'); }); },
    win() { play(t => [60, 64, 67, 72, 76].forEach((n, i) => tone(n, t + i * .075, .7, .17))); }, big() { play(t => [60, 67, 72, 76, 79, 84].forEach((n, i) => { tone(n, t + i * .1, .9, .17); tone(n - 12, t + i * .1, .9, .08); })); }, page() { play(t => tap(t, .16, 900, .12)); }
  };
})();
