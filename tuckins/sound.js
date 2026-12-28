/* All sound is made on the spot: zips, boops, giggles, a snore and an original music-box lullaby. */
(function () {
  'use strict';
  let ac = null, out, sfx, mus, noise, on = true, timer = 0, next = 0, beat = 0, night = false;
  function wake() {
    if (!on) return;
    if (!ac) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      ac = new C(); out = ac.createGain(); out.gain.value = .9; out.connect(ac.destination);
      sfx = ac.createGain(); sfx.gain.value = .8; sfx.connect(out);
      mus = ac.createGain(); mus.gain.value = .22; mus.connect(out);
      const e = ac.createDelay(1), f = ac.createGain(); e.delayTime.value = .31; f.gain.value = .28; mus.connect(e); e.connect(f); f.connect(e); f.connect(out);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      next = ac.currentTime + .4; timer = setInterval(tick, 120);
    }
    if (ac.state === 'suspended') ac.resume().catch(() => {});
  }
  function tone(f0, f1, t, len, vol, type, bus) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'sine';
    o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g); g.connect(bus || sfx); o.start(t); o.stop(t + len + .03);
  }
  function hiss(t, len, vol, freq, q, freq2) {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; s.loop = true;
    f.type = 'bandpass'; f.Q.value = q || 1; f.frequency.setValueAtTime(freq, t); f.frequency.linearRampToValueAtTime(freq2 || freq, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(vol, t + len * .3); g.gain.linearRampToValueAtTime(.0001, t + len);
    s.connect(f); f.connect(g); g.connect(sfx); s.start(t, Math.random() * .5); s.stop(t + len + .02);
  }
  const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  const bell = (n, t, v) => { tone(hz(n), hz(n), t, 1.5, v, 'sine', mus); tone(hz(n) * 3.01, hz(n) * 3.01, t, .35, v * .22, 'sine', mus); };
  // lullaby in three-four time, eight bars: chord root, then melody notes per beat
  const BARS = [[53, [72, 69, 65]], [50, [74, 72, 69]], [46, [70, 74, 77]], [48, [76, 72, 67]], [53, [69, 72, 77]], [57, [76, 72, 69]], [46, [74, 70, 65]], [48, [67, 70, 64]]];
  function tick() {
    if (!ac || !on || ac.state !== 'running') return;
    if (next < ac.currentTime - .5) next = ac.currentTime + .1;
    while (next < ac.currentTime + .4) {
      const spb = night ? .62 : .46, b = BARS[(beat / 3 | 0) % 8], k = beat % 3, turn = (beat / 24 | 0) % 3;
      if (k === 0) bell(b[0], next, .5); else bell(b[0] + (k === 1 ? 7 : 12), next, .22);
      if (!(turn === 2 && k === 1)) bell(b[1][k] + (turn === 1 && k === 2 ? 12 : 0), next + (k ? .012 : 0), .42);
      beat++; next += spb;
    }
  }
  const S = {
    slide: t => hiss(t, .20, .22, 700, .8, 1500),
    bump: t => { tone(170, 70, t, .13, .5); hiss(t, .05, .12, 400, 1); },
    no: t => { tone(210, 150, t, .10, .22, 'triangle'); },
    pick: (t, k) => tone(620 - k * 80, 880 - k * 90, t, .09, .20, 'triangle'),
    zip: (t, k) => { for (let i = 0; i < 15; i++) { tone(700 - k * 60 + i * 85, 900 + i * 85, t + i * .017, .018, .13, 'square'); } hiss(t, .27, .24, 2200, 2, 5200); tone(330, 660, t + .26, .16, .3); },
    pop: t => { tone(260, 980, t, .13, .42); tone(980, 700, t + .12, .08, .14); },
    giggle: (t, k) => { for (let i = 0; i < 6; i++) tone(980 - k * 90 + (i % 2) * 190, 1220 - k * 90, t + i * .07, .055, .2, 'triangle'); },
    chute: t => { tone(900, 180, t, .20, .28, 'sine'); },
    out: t => { tone(180, 820, t, .16, .28, 'sine'); },
    flop: t => { hiss(t, .3, .4, 300, .7, 160); tone(110, 55, t, .26, .5); },
    undo: t => tone(640, 380, t, .10, .2, 'triangle'),
    tap: t => tone(520, 640, t, .06, .18, 'triangle'),
    knit: (t, k) => { const n = [65, 67, 69, 72, 74, 77, 79, 81, 84][Math.min(8, k / 5 | 0)] + (k % 2 ? 0 : 5); tone(1900, 1500, t, .02, .16, 'square'); tone(hz(n), hz(n), t + .01, .16, .22, 'triangle'); },
    star: (t, k) => { tone(hz(77 + [0, 4, 7][k]), hz(77 + [0, 4, 7][k]), t, .7, .34); tone(hz(89 + [0, 4, 7][k]), hz(89 + [0, 4, 7][k]), t, .3, .1); },
    snore: t => { hiss(t, 1.0, .28, 170, 3, 260); hiss(t + 1.15, .9, .12, 900, 4, 500); },
    rattle: t => { for (let i = 0; i < 5; i++) { hiss(t + i * .055, .04, .35, 1400 + i * 260, 3); tone(260 + i * 30, 180, t + i * .055, .04, .18, 'square'); } },
    crack: t => { hiss(t, .10, .7, 2500, .6); tone(200, 1200, t, .22, .4); [0, 4, 7, 12].forEach((n, i) => tone(hz(72 + n), hz(72 + n), t + .14 + i * .08, .6, .26)); }
  };
  window.Sound = {
    wake, get on() { return on; },
    set(v) { on = v; if (v) wake(); else if (ac) ac.suspend(); },
    night(v) { night = v; },
    play(n, k) { if (on && ac && ac.state === 'running') S[n](ac.currentTime + .005, k || 0); }
  };
  document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) ac.suspend(); else if (on) ac.resume().catch(() => {}); });
})();
