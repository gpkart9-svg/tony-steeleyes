// All sound is made on the spot with WebAudio: engines, tires, wind, crowd and bumps.
const SOUND = (() => {
let A,master,me,rv=[],squeal,wind,crowd,on=true,noiseBuf;
function start(){ if(A){ if(A.state==='suspended') A.resume().catch(()=>{}); return; } const C=self.AudioContext||self.webkitAudioContext; if(!C) return; try{ A=new C(); }catch(e){ return; }
  master=A.createGain(); master.gain.value=on?.8:0; const cp=A.createDynamicsCompressor(); master.connect(cp); cp.connect(A.destination);
  noiseBuf=A.createBuffer(1,A.sampleRate*2,A.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  const re=new Float32Array(24), im=new Float32Array(24), h=[0,.55,1,.42,.75,.3,.5,.22,.38,.16,.26,.12,.2,.1,.14,.08,.1,.06,.07,.05,.05,.04,.03,.02]; h.forEach((v,i)=>{ im[i]=v*Math.cos(i*1.7); re[i]=v*Math.sin(i*1.7); }); const pw=A.createPeriodicWave(re,im);
  const sh=new Float32Array(257); for(let i=0;i<257;i++){ const x=i/128-1; sh[i]=Math.tanh(x*2.6); }
  const eng=()=>{ const o1=A.createOscillator(), o2=A.createOscillator(), g0=A.createGain(), ws=A.createWaveShaper(), f=A.createBiquadFilter(), g=A.createGain(), p=A.createStereoPanner?A.createStereoPanner():A.createGain(); o1.setPeriodicWave(pw); o2.setPeriodicWave(pw); o2.detune.value=9; g0.gain.value=.5; ws.curve=sh; f.type='lowpass'; f.frequency.value=900; f.Q.value=.8; g.gain.value=0; o1.connect(g0); o2.connect(g0); g0.connect(ws); ws.connect(f); f.connect(g); g.connect(p); p.connect(master); o1.start(); o2.start(); return {o1,o2,g0,f,g,p}; };
  me=eng(); rv=[eng(),eng(),eng()];
  const nz=(type,fr,q)=>{ const s=A.createBufferSource(), f=A.createBiquadFilter(), g=A.createGain(); s.buffer=noiseBuf; s.loop=true; f.type=type; f.frequency.value=fr; f.Q.value=q; g.gain.value=0; s.connect(f); f.connect(g); g.connect(master); s.start(); return {f,g}; };
  squeal=nz('bandpass',1150,5); wind=nz('highpass',1500,.4); crowd=nz('bandpass',620,.6); }
const set=(p,v,t=.05)=>p.setTargetAtTime(v,A.currentTime,t);
return {start,
 hold(h){ if(A) (h?A.suspend():A.resume()).catch(()=>{}); },
 mute(m){ on=!m; if(A) set(master.gain,on?.8:0,.03); }, get on(){return on;},
 update(o){ if(!A) return; const q=o.quiet?0:1; const fr=52+o.rpm*265; set(me.o1.frequency,fr,.03); set(me.o2.frequency,fr*.5,.03); set(me.f.frequency,500+o.th*2600+o.rpm*1500,.06); set(me.g.gain,q*o.me*(.13+.17*o.th+.05*o.rpm),.05);
  rv.forEach((e,i)=>{ const r=o.near[i]; if(!r){ set(e.g.gain,0,.1); return; } const f=(50+r.rpm*262+i*2)*(1+r.dop); set(e.o1.frequency,f,.05); set(e.o2.frequency,f*.5,.05); set(e.f.frequency,350+r.th*1500+2600/(1+r.dist*.12),.08); set(e.g.gain,q*.3*(.5+.5*r.th)/(1+r.dist*r.dist*.006+r.dist*.06),.08); if(e.p.pan) set(e.p.pan,r.pan,.08); });
  set(squeal.g.gain,q*Math.min(.16,Math.max(0,o.slip-.075)*.9),.05); set(squeal.f.frequency,900+o.slip*900+o.rpm*300,.05); set(wind.g.gain,q*o.wind*.05,.1); set(crowd.g.gain,q*o.crowd*.11,.4); },
 bump(k){ if(!A) return; const s=A.createBufferSource(), f=A.createBiquadFilter(), g=A.createGain(); s.buffer=noiseBuf; f.type='lowpass'; f.frequency.value=260+k*90; g.gain.setValueAtTime(Math.min(.9,.15+k*.1),A.currentTime); g.gain.exponentialRampToValueAtTime(.001,A.currentTime+.28); s.connect(f); f.connect(g); g.connect(master); s.start(0,Math.random()); s.stop(A.currentTime+.3); },
 beep(f=660,t=.14,v=.12){ if(!A) return; const o=A.createOscillator(), g=A.createGain(); o.type='triangle'; o.frequency.value=f; g.gain.setValueAtTime(v,A.currentTime); g.gain.exponentialRampToValueAtTime(.001,A.currentTime+t); o.connect(g); g.connect(master); o.start(); o.stop(A.currentTime+t); } };
})();
