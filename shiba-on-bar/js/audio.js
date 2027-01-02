// Every sound is synthesised here. No audio files.
'use strict';
const A={on:true,music:true,loops:{}};
A.init=()=>{if(A.c){if(A.c.state==='suspended')A.c.resume().catch(()=>{});return;}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{const c=A.c=new C();A.out=c.createGain();A.out.gain.value=A.on?.8:0;const k=c.createDynamicsCompressor();A.out.connect(k);k.connect(c.destination);A.mg=c.createGain();A.mg.gain.value=A.music?.16:0;A.mg.connect(A.out);
  const n=A.nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;A.beat=c.currentTime+.2;A.bar=0;}catch(e){A.c=null;}};
A.set=()=>{if(!A.c)return;A.out.gain.setTargetAtTime(A.on?.8:0,A.c.currentTime,.05);A.mg.gain.setTargetAtTime(A.music?.16:0,A.c.currentTime,.2);};
A.tone=(f,d=.1,v=.2,type='sine',f2,at=0,to)=>{if(!A.c)return;const t=A.c.currentTime+at,o=A.c.createOscillator(),g=A.c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(to||A.out);o.start(t);o.stop(t+d+.05);};
A.noise=(d=.1,v=.2,f=2000,q=1,type='bandpass',at=0,to)=>{if(!A.c)return;const t=A.c.currentTime+at,s=A.c.createBufferSource(),b=A.c.createBiquadFilter(),g=A.c.createGain();s.buffer=A.nb;b.type=type;b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(g);g.connect(to||A.out);s.start(t,Math.random());s.stop(t+d+.05);};
// Continuous sounds: start once, then steer volume and pitch every frame.
A.loop=(id,v,f,q=1,type='bandpass',osc)=>{if(!A.c)return;let l=A.loops[id];if(!l){if(v<=0)return;const g=A.c.createGain(),b=A.c.createBiquadFilter();let s;if(osc){s=A.c.createOscillator();s.type='sawtooth';s.frequency.value=osc;}else{s=A.c.createBufferSource();s.buffer=A.nb;s.loop=true;}b.type=type;g.gain.value=0;s.connect(b);b.connect(g);g.connect(A.out);s.start();l=A.loops[id]={s,g,b};}
  const t=A.c.currentTime;l.g.gain.setTargetAtTime(v,t,.04);if(f)l.b.frequency.setTargetAtTime(f,t,.05);l.b.Q.value=q;if(osc)l.s.frequency.setTargetAtTime(osc,t,.05);};
A.hush=()=>{for(const k in A.loops)A.loops[k].g.gain.setTargetAtTime(0,A.c.currentTime,.04);};
const FX={
  click:()=>A.noise(.03,.16,3200,2),tap:()=>{A.noise(.05,.3,700,1.4);A.tone(180,.06,.15);},pump:()=>{A.noise(.14,.22,900,1.2);A.tone(150,.08,.2,'sine',90,.07);},
  clink:()=>{A.tone(2400,.18,.07);A.tone(3650,.12,.045);},knock:()=>{A.noise(.09,.6,260,1);A.tone(110,.14,.5,'sine',60);A.noise(.07,.4,300,1,'bandpass',.16);A.tone(100,.12,.35,'sine',60,.16);},
  ice:()=>{for(let i=0;i<9;i++)A.noise(.04,.22,2600+Math.random()*3200,7,'bandpass',i*.028+Math.random()*.02);},shake:()=>{A.noise(.09,.32,3800,1.6);A.noise(.06,.2,1300,1,'bandpass',.03);},
  whip:()=>A.noise(.4,.18,4200,.6),paper:()=>A.noise(.16,.14,2600,.7),lid:()=>{A.noise(.03,.3,1900,3);A.tone(520,.05,.12,'square',300,.03);},step:()=>A.noise(.045,.07,520,1.2),
  good:()=>{A.tone(660,.16,.11,'triangle');A.tone(990,.22,.1,'triangle',0,.08);},hmm:()=>{A.tone(330,.18,.1,'triangle',260);},
  bell:()=>{for(const [f,v] of [[2093,.24],[4190,.11],[5800,.06],[3140,.05]])A.tone(f,1.7,v);},
  woof:()=>{A.tone(520,.11,.28,'sawtooth',230);A.noise(.09,.16,900,1.2);A.tone(470,.1,.24,'sawtooth',210,.2);A.noise(.08,.14,900,1.2,'bandpass',.2);},
  whine:()=>A.tone(820,.34,.1,'triangle',560),purge:()=>A.noise(.55,.28,5200,.5,'highpass'),win:()=>[523,659,784,1046].forEach((f,i)=>A.tone(f,.35,.13,'triangle',0,i*.09)),
};
// A slow four-chord loop with brushed drums, like the radio on the shelf.
A.tick=()=>{if(!A.c||!A.music||!A.on)return;const c=A.c,B=.78;while(A.beat<c.currentTime+.25){const at=Math.max(0,A.beat-c.currentTime),b=A.bar,ch=[[220,261.6,329.6,392],[146.8,220,261.6,349.2],[196,246.9,293.7,349.2],[130.8,196,246.9,329.6]][Math.floor(b/4)%4];
  if(b%4===0)ch.forEach((f,i)=>A.tone(f,2.6,.17,'triangle',0,at+i*.025,A.mg));if(b%4===2)ch.slice(1).forEach((f,i)=>A.tone(f,1.1,.09,'triangle',0,at+.1+i*.02,A.mg));
  A.tone(ch[0]/2,.5,.34,'sine',0,at,A.mg);A.noise(.07,b%2?.22:.05,b%2?2400:120,.8,'bandpass',at,A.mg);A.noise(.03,.07,7000,.6,'highpass',at+B/2,A.mg);
  if((b*7)%5<2){const s=[523.3,587.3,659.3,784,880][(b*13)%5];A.tone(s,.6,.1,'sine',0,at+((b%3)?B/2:0),A.mg);}A.beat+=B;A.bar++;}};
const buzz=(ms)=>{if(typeof save!=='undefined'&&!save.haptics)return;try{navigator.vibrate&&navigator.vibrate(ms);}catch(e){}};
