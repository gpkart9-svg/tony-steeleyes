// All sound is synthesised, so there is nothing to download.
let ac, out, roll, rollG, rollF, noiseBuf, on = true, eng, engG;
export function wake() {
  if (ac) { if (ac.state !== 'running') ac.resume().catch(() => { }); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  try { ac = new C(); } catch { return; }
  out = ac.createDynamicsCompressor(); const m = ac.createGain(); m.gain.value = .8; out.connect(m); m.connect(ac.destination);
  noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  roll = ac.createBufferSource(); roll.buffer = noiseBuf; roll.loop = true; rollF = ac.createBiquadFilter(); rollF.type = 'bandpass'; rollF.Q.value = 1.1; rollG = ac.createGain(); rollG.gain.value = 0; roll.connect(rollF); rollF.connect(rollG); rollG.connect(out); roll.start();
  eng = ac.createOscillator(); eng.type = 'sawtooth'; const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; engG = ac.createGain(); engG.gain.value = 0; eng.connect(f); f.connect(engG); engG.connect(out); eng.start(); ac.resume().catch(() => { });
}
export const setOn = v => { on = v; if (!v && ac) { rollG.gain.value = 0; engG.gain.value = 0; } };
export function rolling(v, grounded) { if (!ac || !on) return; const t = ac.currentTime; rollG.gain.setTargetAtTime(grounded ? Math.min(.16, v / 330) : 0, t, .04); rollF.frequency.setTargetAtTime(260 + v * 34, t, .05); }
export function motor(v, th) { if (!ac || !on) return; const t = ac.currentTime; engG.gain.setTargetAtTime(v < 0 ? 0 : .012 + th * .022, t, .05); eng.frequency.setTargetAtTime(60 + Math.max(0, v) * 7, t, .05); }
function hit(freq, dur, vol, type = 'bandpass', q = 1.5, when = 0) { const t = ac.currentTime + when, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random() * .6); s.stop(t + dur); }
function tone(f0, f1, dur, vol, type = 'sine', when = 0) { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur); }
const J = () => .9 + Math.random() * .2;
const S = {
  card: v => hit(3400 * J(), .05, v * .35, 'highpass', .7), wood: v => { tone(620 * J(), 430, .07, v * .5, 'triangle'); hit(1500 * J(), .03, v * .3); }, can: v => { tone(1250 * J(), 1180, .16, v * .16, 'square'); tone(2310 * J(), 2200, .1, v * .1); hit(3000, .05, v * .3); },
  pin: v => { tone(940 * J(), 760, .1, v * .5, 'triangle'); hit(2100, .03, v * .3); }, pot: v => { tone(500 * J(), 470, .16, v * .5, 'triangle'); hit(2600, .06, v * .3); }, duck: v => { tone(720 * J(), 1500, .09, .22, 'square'); tone(1500, 760, .13, .2, 'square', .09); },
  thud: v => { tone(150 * J(), 60, .16, v * .9); hit(420, .08, v * .5, 'lowpass'); }, click: () => { hit(2400, .02, .16); }, joint: v => hit(1100 * J(), .02, v * .22), boost: () => { tone(180, 900, .35, .14, 'sawtooth'); hit(1600, .35, .16); }, nitro: () => { hit(900, .7, .4, 'lowpass', .5); tone(120, 520, .6, .16, 'sawtooth'); }, horn: () => { for (const f of [349, 440]) { tone(f, f, .22, .16, 'square'); tone(f, f, .42, .16, 'square', .26); } }, slam: () => tone(700, 70, .35, .35, 'triangle'), glide: () => hit(700, .9, .2, 'bandpass', .6), hop: () => tone(240, 720, .18, .3, 'sine'), spin: () => { for (let i = 0; i < 5; i++) hit(700 + i * 260, .1, .24, 'bandpass', 2, i * .07); }, squeal: v => tone(1100 * J(), 1000, .08, v * .05, 'sawtooth'),
  win: () => [523, 659, 784, 1047].forEach((f, i) => { tone(f, f, .28, .2, 'triangle', i * .11); tone(f * 2, f * 2, .2, .05, 'square', i * .11); }), lose: () => [392, 330, 262].forEach((f, i) => tone(f, f * .97, .26, .2, 'triangle', i * .16)), star: () => { tone(1320, 1320, .12, .2, 'triangle'); tone(1760, 1760, .3, .2, 'triangle', .09); }, unlock: () => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, f, .3, .16, 'triangle', i * .08)), lamp: () => tone(440, 440, .16, .26, 'square'), go: () => tone(880, 880, .45, .26, 'square'), tick: () => tone(900, 900, .03, .1, 'square'),
};
export function play(k, v = 1) { if (!ac || !on || ac.state !== 'running') return; try { S[k](Math.min(1, v)); } catch { } }
