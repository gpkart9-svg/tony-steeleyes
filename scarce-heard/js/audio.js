// All sound: distance, direction, ringing ears, the score and the readings.
import { clamp, lerp } from './gfx.js';
const SFX = 'rifle_ant rifle_wig rifle_far mg_ant mg_wig bolt reload empty boom1 boom2 boom_far1 boom_far2 whistle flare step1 step2 step3 splash rain wind guns gas mask plane lark crow trenchwhistle hit ping paper pin heart boot chirr_die chirr_call chirr_help slug bell snap'.split(' ');
export class AudioSys {
  constructor() { this.buf = {}; this.ear = { x: 0, z: 0, yaw: 0 }; this.loops = {}; this.vol = { music: .7, sfx: .9, voice: 1 }; this.live = 0; this.muted = false; }
  get(n) { return this.buf[n] || (this.buf[n] = fetch(`audio/${n}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); })); }
  preload(tick) { let k = 0; return Promise.all(SFX.map(n => this.get(n).catch(() => null).then(() => tick(++k / SFX.length)))); }
  start() { // needs a tap first
    if (this.c) { if (this.c.state !== 'running') this.c.resume?.(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C({ latencyHint: 'interactive' }), g = v => { const n = c.createGain(); n.gain.value = v; return n; };
    this.master = g(1); const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 7; lim.attack.value = .002; lim.release.value = .22; this.master.connect(lim).connect(c.destination);
    this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 19000; this.sfx = g(this.vol.sfx); this.sfx.connect(this.lp).connect(this.master); this.mus = g(this.vol.music); this.mus.connect(this.master); this.voi = g(this.vol.voice); this.voi.connect(this.master); this.decoded = {}; c.resume?.();
    for (const n of SFX) this.dec(n);
    document.addEventListener('visibilitychange', () => { if (document.hidden) c.suspend(); else c.resume(); });
  }
  dec(n) { return this.decoded[n] || (this.decoded[n] = this.get(n).then(b => this.c.decodeAudioData(b.slice(0))).then(b => (this.decoded[n].b = b)).catch(() => null)); }
  setVol(k, v) { this.vol[k] = v; if (this.c) ({ music: this.mus, sfx: this.sfx, voice: this.voi })[k].gain.value = v; }
  spat(x, z) { const e = this.ear, dx = x - e.x, dz = z - e.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, dz) - e.yaw; return { d, pan: -Math.sin(a) * clamp(d / 5) * .85 }; }
  play(n, o = {}) {
    if (!this.c || this.live > 34) return; const b = this.decoded[n]?.b; if (!b) return; const c = this.c; let v = o.vol ?? 1, pan = o.pan || 0, lp = 0;
    if (o.x !== undefined) { const s = this.spat(o.x, o.z); v *= 1 / (1 + Math.max(0, s.d - 3) * (o.fall ?? .055)); pan = s.pan; lp = lerp(16000, 1100, clamp(s.d / 85)); } if (v < .012) return;
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = o.rate || 1; g.gain.value = v; let n1 = s; if (lp && lp < 14000) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; n1.connect(f); n1 = f; } n1.connect(g); let out = g; if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); out = p; } out.connect(this.sfx);
    this.live++; s.onended = () => { this.live--; out.disconnect(); }; s.start(c.currentTime + (o.delay || 0), o.at || 0); return s;
  }
  loop(n, v, rate = 1, pan = 0) { // call every frame with the level you want
    if (!this.c) return; let l = this.loops[n]; if (!l) { if (v < .004) return; const b = this.decoded[n]?.b; if (!b) return; const s = this.c.createBufferSource(); s.buffer = b; s.loop = true; s.loopStart = .03; s.loopEnd = b.duration - .03; const g = this.c.createGain(); g.gain.value = 0; const p = this.c.createStereoPanner?.(); if (p) s.connect(g).connect(p).connect(this.sfx); else s.connect(g).connect(this.sfx); s.start(); l = this.loops[n] = { s, g, p }; }
    l.g.gain.setTargetAtTime(v, this.c.currentTime, .12); if (l.p) l.p.pan.setTargetAtTime(clamp(pan, -1, 1), this.c.currentTime, .1); l.s.playbackRate.setTargetAtTime(rate, this.c.currentTime, .1);
    if (v < .002) { l.q = (l.q || 0) + 1; if (l.q > 90) { l.s.stop(); l.g.disconnect(); delete this.loops[n]; } } else l.q = 0;
  }
  stopLoops() { for (const n in this.loops) { this.loops[n].s.stop(); this.loops[n].g.disconnect(); } this.loops = {}; }
  dull(k) { if (this.c) this.lp.frequency.setTargetAtTime(k > .02 ? lerp(5200, 330, clamp(k)) : 19000, this.c.currentTime, .06); }
  async music(n, vol = 1, loop = true, fade = 2.5) {
    if (!this.c || this.mn === n) return; this.mn = n; const old = this.me; if (old) { old.g.gain.setTargetAtTime(0, this.c.currentTime, fade / 3); setTimeout(() => { old.a.pause(); old.g.disconnect(); URL.revokeObjectURL(old.u); }, fade * 1600); this.me = null; } if (!n) return;
    try { const r = await fetch(`audio/m_${n}.mp3`), u = URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'audio/mpeg' })); if (this.mn !== n) return URL.revokeObjectURL(u); const a = new Audio(u); a.loop = loop; const g = this.c.createGain(); g.gain.value = .0001; this.c.createMediaElementSource(a).connect(g).connect(this.mus); this.me = { a, g, u }; await a.play(); g.gain.setTargetAtTime(vol, this.c.currentTime, fade / 3); } catch { }
  }
  duck(v) { if (this.c) this.mus.gain.setTargetAtTime(this.vol.music * v, this.c.currentTime, .5); }
  async say(n) { this.hush(); if (!this.c) return 0; const tk = this.tk = {}; try { const b = await this.c.decodeAudioData(await (await fetch(`audio/v_${n}.mp3`)).arrayBuffer()); if (this.tk !== tk) return -1; const s = this.vs = this.c.createBufferSource(); s.buffer = b; s.connect(this.voi); s.start(); this.duck(.55); s.onended = () => { if (this.vs === s) this.duck(1); }; return this.c.currentTime; } catch { return 0; } }
  hush() { this.tk = null; if (this.vs) { try { this.vs.stop(); } catch { } this.vs = null; this.duck?.(1); } }
}
