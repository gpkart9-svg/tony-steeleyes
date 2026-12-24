// ===== roster
const ROST={
 tiger:{name:'Hong Tie',style:'Tiger Claw',sub:'Hung Gar kung fu',home:'Foshan',ch:'虎',c:'#e06a1c',pow:5,spd:2,rch:3,walk:1.75,jump:5.9,quote:'The claw does not ask the deer for permission.'},
 crane:{name:'Bai Lian',style:'White Crane',sub:'Fujian kung fu',home:'Fuzhou',ch:'鹤',c:'#e8344a',pow:3,spd:4,rch:4,walk:2.15,jump:6.5,quote:'You swung at me. I was already leaving.'},
 drunk:{name:'Old Jiu',style:'Drunken Fist',sub:'Zui Quan kung fu',home:'Nobody is sure',ch:'醉',c:'#c9a04a',pow:4,spd:3,rch:3,walk:1.8,jump:6,quote:'Hic. Which one of you did I beat?'},
 jkd:{name:'Kai Mercer',style:'Jeet Kune Do',sub:'Intercepting fist',home:'Oakland',ch:'截',c:'#d8323c',pow:4,spd:5,rch:3,walk:2.35,jump:6.1,quote:'No form. No wasted motion. No rematch needed.'},
 boxer:{name:'Duke Calloway',style:'Boxing',sub:'Heavyweight',home:'Detroit',ch:'拳',c:'#3f6ee8',pow:5,spd:3,rch:4,walk:2.0,jump:5.6,quote:'Two hands. That is the whole secret.'},
 thai:{name:'Mali Suwan',style:'Muay Thai',sub:'Art of eight limbs',home:'Chiang Mai',ch:'泰',c:'#e2a92e',pow:4,spd:4,rch:3,walk:2.1,jump:6,quote:'Eight weapons. You blocked three. Not bad.'},
 tkd:{name:'Seo Yuna',style:'Taekwondo',sub:'Black belt, fifth dan',home:'Busan',ch:'跆',c:'#4f8fe6',pow:3,spd:5,rch:5,walk:2.3,jump:6.4,quote:'My foot was in your face before the bow ended.'},
 capo:{name:'Zeca Moreno',style:'Capoeira',sub:'Dance of the roda',home:'Salvador',ch:'舞',c:'#2fae62',pow:3,spd:4,rch:4,walk:2.15,jump:6.2,quote:'You fight. I dance. Look who is standing.'}};
const IDS=Object.keys(ROST);
const STG={
 temple:{n:'Jade Peak Temple',key:[-3.4,4.6,3.6],kc:0xffd2a4,ki:3.5,sky:0xb09cc8,gnd:0x7a4a34,hi:1.15,r1:[1.3,.62,.28],r2:[.5,.42,.85],am:'leaf',dust:'#c9a583',root:0,bpm:104,shadow:.5},
 bamboo:{n:'Moonlit Bamboo Gate',key:[3.2,5.2,3.4],kc:0xd2e0ff,ki:4.1,sky:0x8fb4e0,gnd:0x4a5648,hi:2.1,r1:[1.15,.62,.25],r2:[.35,.75,1.2],am:'fly',dust:'#5c6a58',root:-2,bpm:92,shadow:.55},
 market:{n:'Night Market, Canton Road',key:[2.4,4.8,4],kc:0xffe2cc,ki:3.6,sky:0xa394e0,gnd:0x6a4460,hi:1.9,r1:[1.4,.25,.45],r2:[.2,.85,1.25],am:'rain',dust:'#8a86a0',root:3,bpm:116,shadow:.45},
 snow:{n:'Plum Blossom Court',key:[3.4,4.8,3.8],kc:0xfff0dc,ki:2.7,sky:0xbccbee,gnd:0x8a8fa8,hi:1.45,r1:[1.0,.7,.55],r2:[.55,.75,1.2],am:'snow',dust:'#e6ecf6',root:5,bpm:98,shadow:.32}};
const SIDS=Object.keys(STG);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// ===== save
let SAVE={diff:3,snd:1,mus:1,best:0};try{Object.assign(SAVE,JSON.parse(localStorage.getItem('eightroads')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('eightroads',JSON.stringify(SAVE))}catch(e){}};
// ===== sound
const SND={ctx:null,init(){if(this.ctx){this.ctx.resume();return}try{const A=window.AudioContext||window.webkitAudioContext,c=this.ctx=new A();const cp=c.createDynamicsCompressor();cp.connect(c.destination);this.fx=c.createGain();this.fx.gain.value=.8;this.fx.connect(cp);this.mu=c.createGain();this.mu.connect(cp);this.setv();const n=c.sampleRate*1.5,b=this.nb=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
   const rv=this.rv=c.createConvolver(),L=c.sampleRate*1.6,rb=c.createBuffer(2,L,c.sampleRate);for(let k=0;k<2;k++){const e=rb.getChannelData(k);for(let i=0;i<L;i++)e[i]=(Math.random()*2-1)*Math.pow(1-i/L,3)}rv.buffer=rb;const rg=c.createGain();rg.gain.value=.22;rv.connect(rg);rg.connect(cp)}catch(e){this.ctx=null}},
 setv(){if(this.ctx){this.fx.gain.value=SAVE.snd?.8:0;this.mu.gain.value=SAVE.mus?.34:0}},
 noise(t,d,f,q,g,type='bandpass',f2,out){const c=this.ctx,s=c.createBufferSource(),b=c.createBiquadFilter(),v=c.createGain();s.buffer=this.nb;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+d);b.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b);b.connect(v);v.connect(out||this.fx);s.start(t,Math.random());s.stop(t+d)},
 tone(t,d,f,f2,g,type='sine',out,wet){const c=this.ctx,o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v);v.connect(out||this.fx);if(wet)v.connect(this.rv);o.start(t);o.stop(t+d)},
 p(n,a=1){const c=this.ctx;if(!c||!SAVE.snd)return;const t=c.currentTime,r=.9+Math.random()*.2;
  if(n=='whoosh')this.noise(t,.16,900*r,1.2,.34*a,'bandpass',2600*r);
  else if(n=='bigwhoosh')this.noise(t,.28,420*r,1.1,.6*a,'bandpass',2100*r);
  else if(n=='light'){this.noise(t,.07,2400*r,.8,.8,'bandpass',700);this.tone(t,.1,240*r,90,.55)}
  else if(n=='heavy'){this.noise(t,.13,1900*r,.6,1.1,'lowpass',300);this.tone(t,.24,170*r,42,1.1);this.noise(t,.05,4200,1,.5,'highpass')}
  else if(n=='super'){this.noise(t,.4,1500,.5,1.2,'lowpass',120);this.tone(t,.6,130,28,1.3)}
  else if(n=='block'){this.noise(t,.06,1200*r,2,.6);this.tone(t,.09,420*r,260,.3,'triangle')}
  else if(n=='gong'){for(const[f,g]of[[92,.5],[139,.3],[187,.26],[251,.16],[346,.1],[463,.07]])this.tone(t,3.2,f*1.02,f,g,'sine',null,1);this.noise(t,.5,900,.4,.18,'lowpass')}
  else if(n=='flash'){this.tone(t,.7,180,1400,.22,'sawtooth',null,1);this.noise(t,.7,500,.8,.5,'bandpass',5200);for(const f of[523,784,1046])this.tone(t+.05,.9,f,f*1.005,.12,'triangle',null,1)}
  else if(n=='fire'){this.noise(t,.55,700,.5,.8,'lowpass',2400)}else if(n=='wind')this.noise(t,.5,600,1.5,.6,'bandpass',2800);
  else if(n=='jump')this.noise(t,.12,500,1,.22,'bandpass',1100);else if(n=='land'){this.tone(t,.09,110,50,.4);this.noise(t,.07,500,.6,.25,'lowpass')}
  else if(n=='fall'){this.tone(t,.25,90,34,1);this.noise(t,.2,420,.5,.6,'lowpass')}else if(n=='glug'){for(let i=0;i<4;i++)this.tone(t+i*.09,.07,260+i*40,420+i*40,.25)}
  else if(n=='tick')this.tone(t,.05,900,700,.14,'square');else if(n=='ok'){this.tone(t,.12,520,780,.2,'triangle',null,1);this.noise(t,.08,2200,2,.25)}
  else if(n=='kiai'){/*breath*/this.noise(t,.18,1100*a,4,.5,'bandpass',620*a);this.tone(t,.16,210*a,150*a,.12,'sawtooth')}},
 // plucked string
 pl(t,f,g,d=1.1){const c=this.ctx,k='p'+Math.round(f*4);let b=(this.pc=this.pc||{})[k];if(!b){const N=Math.round(c.sampleRate/f),n=Math.floor(c.sampleRate*1.4);b=c.createBuffer(1,n,c.sampleRate);const x=b.getChannelData(0),l=new Float32Array(N);for(let i=0;i<N;i++)l[i]=(Math.random()*2-1)*(i<N*.5?1:.6);let q=0;for(let i=0;i<n;i++){const j=i%N,o=l[j],m=l[(j+1)%N];x[i]=o;l[j]=(o*.52+m*.48)*.9965}this.pc[k]=b}
  const s=c.createBufferSource(),v=c.createGain();s.buffer=b;s.playbackRate.setValueAtTime(1.012,t);s.playbackRate.linearRampToValueAtTime(1,t+.05);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(v);v.connect(this.mu);v.connect(this.rv);s.start(t);s.stop(t+d)},
 taiko(t,g,f=78){this.tone(t,.42,f*1.7,f*.62,g,'sine',this.mu,1);this.noise(t,.05,700,.6,g*.5,'lowpass',null,this.mu)},
 play(root,bpm,menu){this.stop();if(!this.ctx)return;this.m={root,bpm,menu,s:0,t:this.ctx.currentTime+.1,ph:[],v:0};this.mk();this.iv=setInterval(()=>this.tick(),60)},stop(){clearInterval(this.iv);this.m=null},
 mk(){const m=this.m,r=()=>Math.random();let n=5+Math.floor(r()*4);const ph=[];for(let i=0;i<32;i++){if(i%16==0||r()<(i%4==0?.8:i%2==0?.5:.22)){n+=Math.floor(r()*5)-2;n=clamp(n,2,12);ph.push(n)}else ph.push(null)}m.ph=ph},
 tick(){const m=this.m,c=this.ctx;if(!m||!SAVE.mus)return;const SC=[0,2,4,7,9],nt=k=>146.8*Math.pow(2,(m.root+SC[((k%5)+5)%5]+12*Math.floor(k/5))/12);while(m.t<c.currentTime+.18){const s=m.s%64,b=s%16,t=m.t,q=60/m.bpm/4,hot=m.hot?1:0;
   if(!m.menu){if([0,6,10].includes(b))this.taiko(t,.85);if(b==4||b==12)this.taiko(t,.6,118);if(b%2==1&&(s>=32||hot))this.taiko(t,.22,190);if(b%4==2)this.noise(t,.03,5200,1,.2,'highpass',null,this.mu);if(b==14)this.noise(t,.04,1500,8,.5,'bandpass',null,this.mu)}
   else if(b==0)this.taiko(t,.5);
   if(b%8==0){const f=nt([0,0,3,1][Math.floor(s/16)])/2;this.tone(t,q*7,f,f,.26,'triangle',this.mu);this.tone(t,q*7,f/2,f/2,.2,'sine',this.mu)}
   const n=m.ph[s%32];if(n!=null&&(s<48||!m.menu)){this.pl(t,nt(n)*(m.menu?1:1),.42);if(hot&&b%4==0)this.pl(t+q*.5,nt(n+2),.25)}
   if(s==0&&m.s%128==0&&!m.menu)this.tone(t,2.4,98,96,.2,'sine',this.mu,1);
   m.t+=q;m.s++;if(m.s%64==0&&Math.random()<.6)this.mk()}}};
// ===== renderer
let R,SCN,CAM,key,hemi,shPlane,stage=null,DPR=1;const canvas=$('#c');
function initR(){R=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.08;SCN=new THREE.Scene();CAM=new THREE.PerspectiveCamera(22,2,.5,120);
 key=new THREE.DirectionalLight(0xffffff,3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);const c=key.shadow.camera;c.left=-3.6;c.right=3.6;c.top=3.2;c.bottom=-2.4;c.near=.5;c.far=16;key.shadow.bias=-.0008;key.shadow.normalBias=.014;SCN.add(key,key.target);hemi=new THREE.HemisphereLight(0xffffff,0x444444,1);SCN.add(hemi);
 shPlane=new THREE.Mesh(new THREE.PlaneGeometry(40,14),new THREE.ShadowMaterial({opacity:.45,transparent:true,depthWrite:false}));shPlane.rotation.x=-Math.PI/2;shPlane.position.y=.004;shPlane.receiveShadow=true;shPlane.renderOrder=1;SCN.add(shPlane)}
let VW=1280,VH=600,ROT=false;const app=$('#app');
function resize(){const w=innerWidth,h=innerHeight;ROT=h>w*1.02;VW=ROT?h:w;VH=ROT?w:h;app.style.width=VW+'px';app.style.height=VH+'px';app.style.transform=ROT?`translate(${w}px,0) rotate(90deg)`:'none';app.style.setProperty('--u',Math.min(VW/100,VH/46)+'px');if(R){R.setPixelRatio(DPR);R.setSize(VW,VH,false);CAM.aspect=VW/VH;CAM.updateProjectionMatrix()}}
addEventListener('resize',resize);
const loader=new THREE.TextureLoader(),TC={};
const tex=(u,srgb=1)=>TC[u]||(TC[u]=loader.loadAsync(u).then(t=>{t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.anisotropy=4;t.generateMipmaps=true;return t}));
async function loadStage(id){const [m,b,f]=await Promise.all(['mid','back','floor'].map(k=>tex(`img/${id}_${k}.webp`)));const g=new THREE.Group();
 const bm=(t,o={})=>new THREE.MeshBasicMaterial({map:t,toneMapped:false,...o});const add=(w,h,x,y,z,mt,ro)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mt);q.position.set(x,y,z);q.renderOrder=ro;g.add(q);return q};
 add(62,27,0,10.5,-40,bm(b,{depthWrite:false}),-10);const mid=add(29,8.6,0,4.3,-8,bm(m,{transparent:true,depthWrite:false}),-8);
 if(id=='market'){const z=.83;mid.scale.set(z,z,1);mid.position.y=4.3*z;const rf=add(29*z,8.6*z,0,-4.3*z,-8,bm(await tex('img/market_refl.webp'),{depthWrite:false}),-9);rf.scale.y=-1;rf.material.side=THREE.DoubleSide}
 const fl=add(30,13,0,0,-1.5,bm(f,id=='market'?{transparent:true,opacity:.6,depthWrite:false}:{depthWrite:false}),-7);fl.rotation.x=-Math.PI/2;
 // env
 const cv=document.createElement('canvas');cv.width=256;cv.height=128;const x=cv.getContext('2d');x.filter='blur(3px)';for(const o of[0,128]){x.drawImage(b.image,o,-10,128,84);x.drawImage(m.image,o,14,128,50)}const q=x.createLinearGradient(0,64,0,128);const s=STG[id];q.addColorStop(0,'#'+new THREE.Color(s.gnd).getHexString());q.addColorStop(1,'#0a0808');x.fillStyle=q;x.fillRect(0,64,256,64);x.filter='none';x.fillStyle='rgba(255,250,240,.9)';x.fillRect(40,14,30,16);x.fillRect(170,16,24,14);
 const t=new THREE.CanvasTexture(cv);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;const pm=new THREE.PMREMGenerator(R),env=pm.fromEquirectangular(t).texture;pm.dispose();
 return{id,g,env,s}}
function setStage(st){if(stage){SCN.remove(stage.g);stage.env.dispose()}stage=st;SCN.add(st.g);SCN.environment=st.env;const s=st.s;key.color.set(s.kc);key.intensity=s.ki;hemi.color.set(s.sky);hemi.groundColor.set(s.gnd);hemi.intensity=s.hi;GLOB.uRimC.value.setRGB(...s.r1);GLOB.uRim2.value.setRGB(...s.r2);GLOB.uKeyC.value.set(s.kc).multiplyScalar(s.ki/3);shPlane.material.opacity=s.shadow;ambient(s.am)}
// ===== ambient particles + fx
function dot(draw,s=128){const c=document.createElement('canvas');c.width=c.height=s;draw(c.getContext('2d'),s);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
const TX={glow:dot((x,s)=>{const g=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s,s)}),
 star:dot((x,s)=>{x.translate(s/2,s/2);const g=x.createRadialGradient(0,0,0,0,0,s/2);g.addColorStop(0,'#fff');g.addColorStop(.3,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;for(let i=0;i<14;i++){const a=i/14*TAU+(i%3)*.1,r=s*(.28+.22*((i*7)%5)/4);x.beginPath();x.moveTo(Math.cos(a-.09)*s*.07,Math.sin(a-.09)*s*.07);x.lineTo(Math.cos(a)*r,Math.sin(a)*r);x.lineTo(Math.cos(a+.09)*s*.07,Math.sin(a+.09)*s*.07);x.fill()}x.beginPath();x.arc(0,0,s*.13,0,7);x.fill()},256),
 ring:dot((x,s)=>{const g=x.createRadialGradient(s/2,s/2,s*.3,s/2,s/2,s*.5);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.72,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s,s)},256),
 claw:dot((x,s)=>{x.lineCap='round';for(let i=0;i<4;i++){const o=(i-1.5)*s*.16;const g=x.createLinearGradient(s*.8,0,s*.2,s);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.moveTo(s*.82+o*.7,s*.06);x.quadraticCurveTo(s*.5+o-6,s*.45,s*.2+o*.7,s*.95);x.quadraticCurveTo(s*.5+o+s*.07,s*.5,s*.82+o*.7,s*.06);x.fill()}},256),
 feather:dot((x,s)=>{x.translate(s/2,s/2);x.rotate(.7);x.fillStyle='#fff';x.beginPath();x.moveTo(0,-s*.45);x.bezierCurveTo(s*.2,-s*.2,s*.14,s*.2,0,s*.32);x.bezierCurveTo(-s*.14,s*.2,-s*.2,-s*.2,0,-s*.45);x.fill();x.strokeStyle='rgba(200,60,70,.9)';x.lineWidth=2;x.beginPath();x.moveTo(0,-s*.4);x.lineTo(0,s*.46);x.stroke()}),
 leaf:dot((x,s)=>{x.translate(s/2,s/2);x.fillStyle='#fff';x.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=s*.22*(1+.75*Math.pow(Math.abs(Math.cos(a*2.5)),2.2));x.lineTo(Math.sin(a)*r,-Math.cos(a)*r)}x.fill()},64),
 smoke:dot((x,s)=>{for(let i=0;i<26;i++){const a=i*2.4,r=s*.27*Math.sqrt(i/26),g=x.createRadialGradient(s/2+Math.cos(a)*r,s/2+Math.sin(a)*r,0,s/2+Math.cos(a)*r,s/2+Math.sin(a)*r,s*.2);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,s,s)}}),
 streak:dot((x,s)=>{const g=x.createLinearGradient(0,0,s,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.beginPath();x.ellipse(s/2,s/2,s/2,s*.05,0,0,7);x.fill()})};
const POOL=[],LIVE=[];function sprite(t,o){let s=POOL.pop();if(!s){s=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide}));}const m=s.material;m.map=TX[t];m.needsUpdate=!m._i;m._i=1;m.blending=o.nb?THREE.NormalBlending:THREE.AdditiveBlending;m.depthTest=!o.top;m.color.set(o.c||'#fff');s.renderOrder=o.top?30:20;
 s.position.set(o.x,o.y,o.z??.25);s.rotation.set(o.rx||0,0,o.r||0);s.o={vx:0,vy:0,vz:0,g:0,life:20,s0:1,s1:1,a:1,vr:0,ay:1,...o,t:0};s.scale.set(o.s0||1,(o.s0||1)*(o.ay||1),1);SCN.add(s);LIVE.push(s);return s}
function fxStep(){for(let i=LIVE.length-1;i>=0;i--){const s=LIVE[i],o=s.o;o.t++;const k=o.t/o.life;if(k>=1||o.dead){SCN.remove(s);LIVE.splice(i,1);POOL.push(s);continue}s.position.x+=o.vx/60;s.position.y+=o.vy/60;s.position.z+=o.vz/60;o.vy-=o.g/60;o.vx*=o.dr||1;o.vy*=o.dr||1;s.rotation.z+=o.vr;const e=1-Math.pow(1-k,o.e||2),z=lerp(o.s0,o.s1,e);s.scale.set(z*(o.ax||1),z*o.ay,1);s.material.opacity=o.a*(o.hold&&k<o.hold?1:1-(o.hold?(k-o.hold)/(1-o.hold):k))}}
const rnd=(a,b)=>a+Math.random()*(b-a);
function spark(x,y,c,big,d=1){sprite('star',{x,y,z:.5,s0:big?.3:.2,s1:big?1.05:.6,life:big?15:10,r:rnd(0,6),c:'#fff',top:1,hold:.25});sprite('star',{x,y,z:.48,s0:big?.4:.25,s1:big?1.55:.85,life:big?18:12,r:rnd(0,6),c,top:1});if(big){sprite('ring',{x,y,z:.45,s0:.2,s1:2.1,life:16,c,a:.8,top:1})}
 for(let i=0;i<(big?14:7);i++){const a=rnd(-1.2,1.2)+(d<0?Math.PI:0),v=rnd(2,big?8:5);sprite('streak',{x,y,z:.5,vx:Math.cos(a)*v,vy:Math.sin(a)*v+1,g:9,r:a,s0:rnd(.2,.45),s1:.05,life:rnd(10,22),c,top:1})}}
function dust(x,n=5,d=0){const c=stage?stage.s.dust:'#ccc';for(let i=0;i<n;i++)sprite('smoke',{x:x+rnd(-.2,.2),y:.08,z:rnd(-.1,.5),vx:rnd(-1.2,1.2)+d,vy:rnd(.1,.7),dr:.94,s0:.2,s1:rnd(.6,1.1),life:rnd(18,34),c,nb:1,a:.42,vr:rnd(-.02,.02)})}
let amb=null;function ambient(k){if(amb){SCN.remove(amb.m);amb=null}const n={leaf:46,fly:40,rain:150,snow:170}[k];const mt=new THREE.MeshBasicMaterial({map:TX[{leaf:'leaf',fly:'glow',rain:'streak',snow:'glow'}[k]],transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,color:{leaf:'#e2571c',fly:'#ffd76a',rain:'#9fb4e8',snow:'#fff'}[k],blending:k=='fly'||k=='rain'?THREE.AdditiveBlending:THREE.NormalBlending,opacity:k=='rain'?.35:.9});const m=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),mt,n);m.frustumCulled=false;m.renderOrder=5;const p=[];for(let i=0;i<n;i++)p.push({x:rnd(-9,9),y:rnd(0,5),z:rnd(-6,2.6),a:rnd(0,6),s:rnd(.6,1.3)});SCN.add(m);amb={m,p,k,o:new THREE.Object3D()};ambStep(0)}
function ambStep(t){if(!amb)return;const{m,p,k,o}=amb;p.forEach((q,i)=>{if(k=='leaf'){q.x+=.012+.008*Math.sin(t+q.a);q.y-=.011*q.s;o.rotation.set(t*1.3+q.a,t+q.a*2,t*.7);o.scale.setScalar(.11*q.s)}else if(k=='snow'){q.x+=.004*Math.sin(t*.8+q.a);q.y-=.013*q.s;o.rotation.set(0,0,0);o.scale.setScalar(.05*q.s)}else if(k=='rain'){q.y-=.24;q.x-=.02;o.rotation.set(0,0,1.49);o.scale.set(.5,.22,1)}else{q.x+=.006*Math.sin(t*.6+q.a*3);q.y+=.004*Math.sin(t*.9+q.a);o.rotation.set(0,0,0);o.scale.setScalar(.1*q.s*(.35+.65*Math.pow(Math.max(0,Math.sin(t*1.7+q.a*4)),2)))}
 if(q.y<0){q.y=5;q.x=rnd(-9,9)}if(q.x>9)q.x=-9;if(q.x<-9.1)q.x=9;o.position.set(q.x+(CAM.position.x||0)*.6,k=='fly'?clamp(q.y,.3,3.4):q.y,q.z);o.updateMatrix();m.setMatrixAt(i,o.matrix)});m.instanceMatrix.needsUpdate=true}
// limb trails
class Trail{constructor(c){this.n=14;const g=this.g=new THREE.BufferGeometry();this.P=new Float32Array(this.n*6);this.C=new Float32Array(this.n*8);g.setAttribute('position',new THREE.BufferAttribute(this.P,3));g.setAttribute('color',new THREE.BufferAttribute(this.C,4));const ix=[];for(let i=0;i<this.n-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(ix);this.m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));this.m.frustumCulled=false;this.m.renderOrder=15;this.c=new THREE.Color(c);this.q=[];SCN.add(this.m)}
 push(a,b,on){this.q.unshift(on?[a,b,1]:this.q[0]?[a,b,0]:[a,b,0]);if(this.q.length>this.n)this.q.pop();for(let i=0;i<this.n;i++){const e=this.q[Math.min(i,this.q.length-1)];this.P.set(e[0],i*6);this.P.set(e[1],i*6+3);const al=e[2]*Math.pow(1-i/this.n,1.6)*.75;for(const[k,z]of[[0,1],[1,.05]])this.C.set([this.c.r,this.c.g,this.c.b,al*z],i*8+k*4)}this.g.attributes.position.needsUpdate=this.g.attributes.color.needsUpdate=true}
 kill(){SCN.remove(this.m);this.g.dispose()}}
// ===== fighter logic
const LIM=6.2,GRAV=16;let FR=0,P1=null,P2=null,hitstop=0,shake=0,superT=0,superBy=null,slow=0,projs=[],zoomT=0;
const ease=t=>1-Math.pow(1-t,2.6),smo=t=>t*t*(3-2*t);
class Fighter{constructor(id,model,side){this.id=id;this.d=ROST[id];this.F=F[id];this.C=this.F.C;this.B=BASE[id];this.v=new FighterView(model,id);this.side=side;SCN.add(this.v.g);this.cur=Float32Array.from(this.B);this.from=new Float32Array(PN);this.tgt=new Float32Array(PN);this.tr=[new Trail(this.d.c),new Trail(this.d.c)];this.wins=0;this.meter=0;this.reset()}
 reset(){this.x=this.side?1.35:-1.35;this.y=0;this.vx=this.vy=0;this.face=this.side?-1:1;this.hp=this.hpv=1000;this.st='idle';this.t=0;this.mv=null;this.cr=false;this.ph=0;this.stun=0;this.combo=0;this.scale=1;this.flash=0;this.inp={x:0,y:0};this.buf=[];this.hist=[];this.inv=0;this.jug=0;this.kx=0;this.cur.set(this.B);this.air=false;this.blk=0;this.held=null;if(this.v.tails)this.v.tails.c.forEach(c=>c.p=null)}
 kill(){SCN.remove(this.v.g);this.tr.forEach(t=>t.kill())}
 get opp(){return this.side?P1:P2}
 get act(){return this.st=='idle'||this.st=='walk'||this.st=='crouch'}
 press(b){this.buf.push({b,t:9,x:this.inp.x*this.face,y:this.inp.y})}
 // --- moves
 start(name,mv){this.st='move';this.mn=name;this.mv=mv.s||mv;this.info=mv;this.i=-1;this.hitc=0;this.can=0;this.next()}
 next(){this.i++;const s=this.mv[this.i];if(!s){this.end();return}this.t=0;this.from.set(this.cur);this.seg=s;this.hitDone=false;this.fxd=false;if(s.inv)this.inv=Math.max(this.inv,s.inv);if(s.v){this.vx=s.v[0]*this.face;this.vy=s.v[1];this.air=!s.glide;this.fly=s.fly;if(s.v[1]>1)this.y=Math.max(this.y,.01);this.glide=s.glide}
  if(s.h&&!s.h.grab){SND.p(s.h.big?'bigwhoosh':'whoosh');if(s.h.big)SND.p('kiai',{crane:1.7,thai:1.5,tkd:1.8}[this.id]||1)}if(s.r==0){this.cur.set(s.p);this.from.set(s.p)}}
 end(){if(this.held)this.held=null;this.fly=0;if(this.air||this.y>0.02){this.st='jump';this.jatk=1;this.t=0;this.air=true}else{this.st=this.inp.y>0?'crouch':'idle';this.vx=0}this.mv=null;this.t=0}
 doFx(s){const f=s.fx;if(!f)return;const x=this.x,d=this.face;
  if(f=='super'){superT=46;superBy=this;SND.p('flash');sprite('ring',{x,y:1.1,s0:.2,s1:5,life:34,c:this.d.c,top:1});sprite('star',{x,y:1.2,s0:.5,s1:4,life:30,c:this.d.c,top:1,vr:.05});UI.superCard(this)}
  else if(f.startsWith('proj:'))shoot(this,f.slice(5));
  else if(f=='charge'){SND.p('wind',.5);const h=this.lw('handR');for(let i=0;i<10;i++){const a=rnd(0,6.28);sprite('streak',{x:h[0]+Math.cos(a)*.6,y:h[1]+Math.sin(a)*.6,vx:-Math.cos(a)*3,vy:-Math.sin(a)*3,r:a,s0:.35,s1:.1,life:12,c:this.d.c,top:1})}}
  else if(f=='fire'){SND.p('fire');for(let i=0;i<10;i++)sprite('smoke',{x:x+d*rnd(0,.5),y:.3+i*.14,vx:rnd(-.6,.6),vy:rnd(1.5,3.5),s0:.3,s1:.9,life:rnd(14,26),c:i%2?'#ff7a1c':'#ffd257',a:.8})}
  else if(f=='wind'||f=='arc'){SND.p('wind');sprite('ring',{x:x+d*.3,y:.9,s0:.5,s1:2.6,life:18,c:this.d.c,a:.6,ay:.35})}
  else if(f=='shock'){SND.p('super',.6);sprite('ring',{x:x+d*.8,y:1.05,s0:.2,s1:2.6,life:18,c:'#fff',top:1});sprite('ring',{x:x+d*.8,y:.02,rx:-1.57,s0:.3,s1:4,life:24,c:this.d.c,a:.7});shake=Math.max(shake,8);dust(x+d*.6,6)}
  else if(f=='tigerburst'){for(let i=0;i<3;i++)sprite('claw',{x:x+d*(.8+i*.25),y:1.1+(i-1)*.25,s0:1,s1:2.4,life:22,c:i==1?'#fff':'#ff7a1c',top:1,r:rnd(-.4,.4),ax:d});SND.p('fire');shake=12}
  else if(f=='featherburst'){for(let i=0;i<34;i++)sprite('feather',{x:x+d*.4,y:1+rnd(-.5,.8),vx:rnd(-3,3)+d*2,vy:rnd(-.5,4.5),g:4,dr:.965,s0:.3,s1:.24,life:rnd(36,70),nb:1,vr:rnd(-.1,.1),r:rnd(0,6),top:1});SND.p('wind')}
  else if(f=='fireblast'){SND.p('fire');SND.p('super');const h=this.head();for(let i=0;i<46;i++)sprite(i%3?'smoke':'glow',{x:h[0]+d*.15,y:h[1]-.05,vx:d*rnd(3,9),vy:rnd(-1.6,1.4),dr:.95,s0:.15,s1:rnd(.8,1.7),life:rnd(18,40),c:['#ff5a12','#ffae2e','#fff0a8'][i%3],a:.85,top:1});shake=14}
  else if(f=='swig')SND.p('glug');else if(f=='dust')dust(x,6,-d*1.4)}
 lw(b){const p=b.startsWith('hand')||b.startsWith('toe')?this.v.rig.end(b):this.v.rig.at(b);return[this.x+p[0]*this.face,this.y+p[1],p[2]]}
 head(){const p=this.v.rig.at('head',[0,.05,.1]);return[this.x+p[0]*this.face,this.y+p[1],p[2]]}
 hurt(){const y=this.y;if(!GAME.live||this.st=='fall'&&this.jug>=4&&!(this.opp.mn=='sup'&&this.opp.st=='move')||this.st=='down'||this.inv>0||this.st=='held'||this.st=='ko')return null;const cr=this.cr||this.st=='crouch'||(this.st=='move'&&this.cur[OFF.h+1]<.6);const lo=this.air?y+.15:0,hi=this.air?y+1.65:cr?1.16:1.72;const cx=this.x+this.cur[OFF.h]*this.face*.6;return[cx-.27,lo,cx+.27,hi]}
 hitbox(h){const rg=this.v.rig;let best,bn;if(h.b){best=rg.at(h.b);bn=h.b}else for(const b of['handL','handR','toeL','toeR']){const p=rg.end(b);if(!best||p[0]+(b[0]=='t'?.03:0)>best[0]||h.aa&&p[1]>best[1]+.2&&p[0]>.15){best=p;bn=b}}this.hb=bn;const rch=(h.rng||best[0]+.1);const y=best[1]+this.y;const a=this.x-.05*this.face,b=this.x+rch*this.face;return{r:[Math.min(a,b),h.l=='l'?0:h.aa?.45:Math.min(y-.42,1.35),Math.max(a,b),y+.2],p:[this.x+Math.min(rch,Math.abs(this.opp.x-this.x)+.05)*this.face,clamp(y,.15,2)]}}
 canBlock(l,fx){const o=this.opp,back=this.inp.x*(this.x<fx?1:-1)<0||this.x>fx&&this.inp.x>0;const away=(this.x<fx?-1:1);const hold=this.inp.x*away>0;if(!(hold||this.autoB)||this.air)return false;if(!(this.act||this.st=='block'))return false;const c=this.inp.y>0;if(this.autoB)return true;return l=='l'?c:l=='o'?!c:true}
 take(h,from,px,py){const o=from,big=h.big,dir=o.x<=this.x?1:-1;
  if(this.canBlock(h.l,o.x)){this.st='block';this.t=0;this.stun=big?18:12;this.cr=this.autoB?h.l=='l':this.inp.y>0;this.kx=dir*(big?2.8:1.8);if(o.st=='move'&&h.sp)this.hp=Math.max(1,this.hp-h.d*.08);SND.p('block');sprite('ring',{x:px,y:py,s0:.2,s1:.9,life:12,c:'#9fd0ff',top:1});sprite('glow',{x:px,y:py,s0:.5,s1:.2,life:9,c:'#bfe0ff',top:1});this.meter=Math.min(100,this.meter+2);o.meter=Math.min(100,o.meter+2);hitstop=Math.max(hitstop,5);if(Math.abs(this.x)>LIM-.3)o.kx=-dir*2.4;return false}
  // combo
  const inC=this.st=='hit'||this.st=='fall';if(!inC){this.combo=0;this.scale=1;this.jug=0}this.combo++;const counter=this.st=='move'&&!inC;const dm=h.d*(h.proj?1:[0,.92,.96,1,1.04,1.1][o.d.pow])*this.scale*(counter?1.15:1)*(o.dmg||1);this.scale=Math.max(h.sup?.55:.35,this.scale*(h.sup?.95:.86));this.hp=Math.max(0,this.hp-dm);o.meter=Math.min(100,o.meter+(h.sup?0:big?9:5));this.meter=Math.min(100,this.meter+(big?6:3));
  if(this.held)this.held=null;this.flash=1;this.v.u.uFlash.value.set(big?'#fff':'#ffe2c0');const c=o.d.c;spark(px,py,c,big,dir);if(h.fx=='claw')sprite('claw',{x:px,y:py,s0:.8,s1:1.3,life:14,c:'#ffb060',top:1,r:rnd(-.5,.5),ax:o.face});if(h.fx=='feather')for(let i=0;i<6;i++)sprite('feather',{x:px,y:py,vx:rnd(-2,2)+dir,vy:rnd(0,3),g:4,dr:.96,s0:.22,s1:.18,life:rnd(26,50),nb:1,vr:rnd(-.1,.1),r:rnd(0,6),top:1});
  SND.p(h.sup&&big?'super':big?'heavy':'light');hitstop=Math.max(hitstop,h.sup&&big?16:big?11:6);shake=Math.max(shake,h.sup&&big?16:big?8:3);this.kdn=0;
  const low=py<(this.y+1.05),wasAir=this.air||this.y>.05;
  if(this.hp<=0||h.t=='launch'||h.t=='sweep'||wasAir){this.st='fall';this.air=true;this.t=0;this.jug++;const ko=this.hp<=0;this.vy=ko?3.7:h.t=='launch'?(5.4-this.jug*.7):h.t=='sweep'?2.4:3.0-this.jug*.2;this.vx=dir*(ko?3.4:h.t=='launch'?1.35:h.t=='sweep'?1.9:1.5);this.y=Math.max(this.y,.02);if(this.vy<1.8)this.vy=1.8}
  else{this.st='hit';this.t=0;this.stun=big?24:16;this.cr=this.inp.y>0&&this.cr;this.hk=this.cr?'hitC':low?'hitL':'hitH';this.kx=dir*(h.push?4.2:big?3.6:2.1);if(Math.abs(this.x)>LIM-.3)o.kx=-dir*(big?3:1.8)}
  this.face=-dir;this.cur.set(mixPose(this.cur,this.C[this.hk&&this.st=='hit'?this.hk:'hitH'],.55,this.tgt));UI.combo(o,this);if(this.hp<=0)GAME.ko(o,this);return true}
 // --- commands
 tryAct(){if(!this.buf.length)return;for(const b of this.buf)b.t--;this.buf=this.buf.filter(b=>b.t>0);const b=this.buf[0];if(!b)return;
  const canc=this.st=='move'&&this.hitc>0&&!this.info.i&&this.info.s==null&&!this.air;const sp=b.b=='SP'||b.b=='SU';const mot=this.motion();let mv=null,nm;
  if(b.b=='SU'||(b.b=='SP'&&this.meter>=100&&b.y>0&&b.x<0&&0)){if(this.meter>=100)mv=this.F.sup,nm='sup'}
  else if(b.b=='SP'){nm=b.y>0?'sp2':b.x<0?'sp3':'sp1';mv=this.F[nm]}
  else if(mot&&b.b!='GR'){const k=b.b[1]=='K';nm=mot=='dp'?'sp2':mot=='qcb'?'sp3':'sp1';mv=this.F[nm]}
  if(mv){if((this.act||canc)&&!this.air&&!projs.some(p=>p.o==this&&nm=='sp1'&&/proj/.test(JSON.stringify(mv.s.map(q=>q.fx))))){if(nm=='sup'){this.meter=0}else UI.move(this,mv.n);if(this.act)this.turn();this.start(nm,mv);this.buf=[];this.hist=[]}return}
  if(b.b=='SU'||b.b=='SP')return;
  if(this.st=='jump'){if(!this.jatk){this.jatk=1;this.start('j',b.b[1]=='K'?this.F.jk:this.F.jp);this.buf=[]}return}
  // light -> heavy chain
  const chain=this.st=='move'&&this.hitc>0&&!this.air&&(this.mn=='lp'||this.mn=='clp'||this.mn=='lk'||this.mn=='clk')&&(b.b[0]=='H')&&!this.info.s;
  if(!this.act&&!chain)return;if(b.b=='GR'){this.start('grab',this.F.grab);this.buf=[];return}
  if(this.act)this.turn();nm=(b.y>0?'c':'')+b.b.toLowerCase();this.start(nm,this.F[nm]);this.buf=[]}
 motion(){const h=this.hist.slice(-26).map(q=>q);const seq=[];for(const q of h)if(seq[seq.length-1]!=q)seq.push(q);const s=seq.join('');if(/6[25]?.?3$|6523?$|623$|6236?$/.test(s))return'dp';if(/2.?3?6$|236$|26$/.test(s))return'qcf';if(/214$|24$|2.?1?4$/.test(s))return'qcb';return null}
 turn(){const o=this.opp;if(o&&Math.abs(o.x-this.x)>.05)this.face=o.x>this.x?1:-1}
 step(){const o=this.opp,dt=1/60;const ix=this.inp.x,fx=ix*this.face;this.hist.push((this.inp.y>0?(fx>0?3:fx<0?1:2):this.inp.y<0?8:(fx>0?6:fx<0?4:5)));if(this.hist.length>40)this.hist.shift();if(this.inv>0)this.inv--;this.flash*=.78;
  if(GAME.live||this.dummy)this.tryAct();
  if(this.kx){this.x+=this.kx*dt;this.kx*=.86;if(Math.abs(this.kx)<.05)this.kx=0}
  const T=this.tgt;let k=.28;this.t++;
  switch(this.st){
   case'idle':case'walk':case'crouch':{this.turn();this.cr=this.inp.y>0;if(this.inp.y<0&&GAME.live){this.st='jump';this.jatk=0;this.t=0;this.pre=4;this.jx=ix;SND.p('jump');dust(this.x,3);break}
     if(this.cr){this.st='crouch';T.set(this.C.crouch);T[OFF.h+1]+=Math.sin(FR*.07)*.006;k=.34;break}
     const thr=o.st=='move'&&fx<0&&Math.abs(o.x-this.x)<1.9||fx<0&&projs.some(p=>p.o!=this&&Math.abs(p.x-this.x)<2);
     if(ix&&GAME.live&&!thr){this.st='walk';const v=this.d.walk*(fx>0?1:.8);this.x+=ix*v*dt;this.walkPose(T,fx>0?1:-1,v);k=.4}
     else if(thr){this.st='idle';T.set(this.C.block);k=.35}
     else{this.st='idle';this.idlePose(T);k=.2}break}
   case'jump':if(this.pre>0){this.pre--;mixPose(this.C.crouch,this.B,.35,T);k=.5;if(this.pre==0){this.vy=this.d.jump;this.vx=this.jx*2.75;this.air=true;this.y=.01}}else{T.set(this.vy>-.5?this.C.jumpU:this.C.jumpD);if(this.id=='capo'&&this.jx||this.id=='tkd'&&this.jx||this.id=='crane'&&this.jx){}k=.2}break;
   case'move':{const s=this.seg;let u=s.r?Math.min(1,this.t/s.r):1;const e=s.lin?u:s.h?ease(u):smo(u);mixPose(this.from,s.p,e,this.cur);if(s.x&&this.t<=Math.max(1,s.r))this.x+=s.x/Math.max(1,s.r)*this.face;
     if(!this.fxd&&(this.t>=(s.fx=='super'||s.fx=='swig'?1:s.r*.7))){this.fxd=true;this.doFx(s)}
     if(s.land){if(this.y<=0&&!this.air){this.vx=0;SND.p('land');dust(this.x,3);this.fly=0;this.next()}return}
     if(this.t>=s.r+s.o){this.next()}return}
   case'hit':T.set(this.C[this.hk]);k=this.t<4?.6:.1;if(this.t>this.stun*.6){this.idlePose(T);if(this.cr)T.set(this.C.crouch);k=.16}if(this.t>=this.stun){this.st=this.cr?'crouch':'idle';this.combo=0}break;
   case'block':T.set(this.cr?this.C.cblock:this.C.block);k=.5;if(this.t>=this.stun)this.st=this.cr?'crouch':'idle';break;
   case'fall':T.set(this.vy>0?this.C.fall1:this.C.fall2);k=.22;break;
   case'down':T.set(this.C.lie);k=.35;if(this.t>(this.hp<=0?1e9:26)){this.st='rise';this.t=0;this.inv=26}break;
   case'rise':T.set(this.C.getup);k=.17;if(this.t>13){this.idlePose(T);k=.2}if(this.t>22){this.st='idle';this.combo=0}break;
   case'held':{T.set(this.C.hitH);k=.3;break}
   case'ko':T.set(this.C.lie);k=.3;break;
   case'dizzy':T.set(this.C.dizzy);T[OFF.cr+2]+=Math.sin(FR*.06)*14;T[OFF.h]+=Math.sin(FR*.05)*.05;k=.12;break;
   case'pose':T.set(this.B);k=.1}
  mixPose(this.cur,T,k,this.cur)}
 idlePose(T){const B=this.B,t=FR+(this.side?37:0);T.set(B);const s=Math.sin(t*.075),h=OFF.h;const add=(k,i,v)=>T[OFF[k]+i]+=v;
  if(this.id=='capo'){const u=smo(.5+.5*Math.sin(t*.058)),A=GA;mixPose(B,A,u,T);add('h',1,.05*Math.abs(Math.cos(t*.058)));return}
  if(this.id=='drunk'){const q=Math.sin(t*.045),r=Math.sin(t*.031+1);add('h',0,q*.07);add('h',1,-.02*Math.abs(q));add('cr',1,q*9);add('cr',2,r*8);add('nr',2,-q*10);add('nr',1,r*6);add('L',1,r*.07);add('R',1,-q*.06);add('L',0,q*.05);return}
  if(this.id=='jkd'||this.id=='boxer'||this.id=='tkd'){const b=Math.abs(Math.sin(t*.105));add('h',1,b*.035);add('h',0,Math.sin(t*.105)*.025);add('la',1,b*12);add('ra',1,b*8);add('L',1,-b*.02);add('R',1,b*.015);if(this.id=='boxer'){add('cr',2,Math.sin(t*.105)*3);add('L',0,Math.sin(t*.21)*.03);add('R',0,-Math.sin(t*.21)*.03)}return}
  if(this.id=='thai'){const q=Math.max(0,Math.sin(t*.085));T[OFF.lf+1]+=q*.07;add('h',1,s*.012);add('L',1,s*.02);add('R',1,-s*.02);return}
  add('h',1,s*.014);add('cr',1,s*1.5);add('L',1,s*.022);add('R',1,Math.cos(t*.075)*.022);if(this.id=='crane'){add('R',1,s*.05);add('L',1,Math.cos(t*.06)*.045);add('dr',1,s*.2)}if(this.id=='tiger'){add('L',0,s*.02);add('R',0,-s*.03)}}
 walkPose(T,d,v){T.set(this.B);const TT=this.id=='boxer'||this.id=='jkd'||this.id=='tkd'?22:30;this.ph=(this.ph+d/TT+1)%1;const A=v*(TT/60)*.62*.5/this.v.rig.r.kl;const ft=(p,k,b)=>{p=((p%1)+1)%1;let x,y=0;if(p<.62)x=A*(1-2*p/.62);else{const q=(p-.62)/.38;x=-A+2*A*smo(q);y=Math.sin(q*Math.PI)*.075}T[OFF[k]]=this.B[OFF[k]]*.72+x;T[OFF[k]+1]+=y;T[OFF[b]+1]+=y*160*(d>0?1:.4)};ft(this.ph,'lf','la');ft(this.ph+.5,'rf','ra');T[OFF.h+1]+=-.02+.022*Math.cos(this.ph*TAU*2);T[OFF.h]+=.02*d;const w=Math.sin(this.ph*TAU);T[OFF.cr]+=w*6;T[OFF.L]+=w*.02;T[OFF.R]-=w*.02;if(this.id=='drunk'){T[OFF.cr+2]+=w*14;T[OFF.cr+1]+=Math.cos(this.ph*TAU)*7;T[OFF.h+2]+=w*.06;T[OFF.nr+2]-=w*10}if(this.id=='capo'){T[OFF.cr]+=w*22;T[OFF.L+1]+=w*.1;T[OFF.R+1]-=w*.1}}
 phys(){const dt=1/60;if(this.air||this.glide){this.x+=this.vx*dt;if(!this.glide){this.y+=this.vy*dt;this.vy-=GRAV*(this.fly&&this.vy<0?this.fly*.45:this.st=='fall'?.82:1)*dt;if(this.y<=0&&this.vy<0){this.y=0;this.air=false;this.fly=0;
    if(this.st=='fall'){SND.p('fall');dust(this.x,8);shake=Math.max(shake,6);if(!this.kdn&&(this.hp<=0||Math.abs(this.vy)>5)){this.kdn=1;this.vy=2;this.vx*=.5;this.air=true;this.y=.02}else{this.st='down';this.t=0;this.vx=0}}
    else if(this.st=='jump'||this.st=='move'&&this.mn=='j'){this.st='idle';this.mv=null;this.vx=0;SND.p('land');dust(this.x,2)}}}
   if(this.glide&&!(this.st=='move'&&this.seg&&this.seg.glide)){this.glide=0;this.vx=0}}
  this.x=clamp(this.x,-LIM,LIM)}
 attack(){if(this.st!='move')return;const s=this.seg,h=s&&s.h;if(!h||this.hitDone)return;if(!(this.t>=s.r*(s.lin?.55:.6)||s.r<2))return;const o=this.opp,q=o.hurt();if(!q)return;
  if(h.grab){if(Math.abs(o.x-this.x)<.98&&!o.air&&(o.act||o.st=='move'||o.st=='block')){this.hitDone=true;this.start('toss',this.F.toss);o.st='held';o.mv=null;o.t=0;this.held=o;this.ht=0;SND.p('light')}return}
  const b=this.hitbox(h),r=b.r;if(r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]){this.hitDone=true;const hh=this.info.i||this.info.s?{...h,sp:1}:h;o.take(hh,this,b.p[0],b.p[1]);this.hitc++}}
 toss(){if(!this.held)return;const o=this.held;this.ht++;if(this.mn!='toss'||o.st!='held'){this.held=null;return}if(this.i==0){o.x+=(this.x+this.face*.62-o.x)*.3;o.face=-this.face}else if(this.i==1){const u=clamp(this.t/8,0,1);o.x=this.x+this.face*lerp(.62,-.4,u);o.y=Math.sin(u*Math.PI*.7)*1.1;o.cur[OFF.g]=lerp(0,-150,u);if(u>=1){this.held=null;o.st='idle';o.autoB=0;const f=this.face;o.y=.6;o.air=true;o.take({d:135,l:'h',t:'sweep',big:1},this,o.x,1);o.vx=-f*2.6;o.vy=2.2;o.x=this.x-f*.45}}}
 render(dt){const v=this.v,g=v.g;v.rig.solve(this.cur);g.position.set(this.x,this.y,this.side?-.06:.0);if(this.st=='held')g.position.z=.1;g.scale.set(this.face,1,1);v.u.uFlashA.value=this.flash*.2;if(v.tails)for(let i=Math.min(3,Math.max(1,Math.round(dt*60)));i--;)v.tails.update(this.x*this.face,this.y,1/60);
  const s=this.st=='move'&&this.seg&&this.seg.h&&this.seg.h.big&&this.t<=this.seg.r+2;const a=['handR','toeR'],l=['foreR','shinR'],L=['handL','toeL'],lL=['foreL','shinL'];let bn=this.hb||'handR';if(s){let bx=-9;for(const b of[...a,...L]){const e=v.rig.end(b);if(e[0]+e[1]*.3>bx){bx=e[0]+e[1]*.3;bn=b}}this.hb=bn}const sd=bn.slice(-1),foot=bn[0]=='t';const e=this.lw(bn),m=this.lw((foot?'shin':'fore')+sd);this.tr[0].push(e,V.mix(e,m,.55),s)}}
const GA=mk(BASE.capo,{hr:[80,8,0],cr:[78,16,0],nr:[22,-4,0],lf:[-.42,0,-.2],rf:[.3,0,.18],la:[35,45,0,0],ra:[10,0,0,0],L:[-.02,-.2,-.34],R:[.3,.06,.16],pl:[0,-1,0],pr:[1,0,-.3],er:[-.2,.1,1],el:[0,0,0]});
// ===== projectiles
function shoot(o,k){const g=new THREE.Group();const y={tiger:1.12,crane:1.15,wine:1.5}[k];const p={o,k,x:o.x+o.face*(k=='wine'?.35:.75),y,d:o.face,t:0,g,v:{tiger:4.6,crane:3.7,wine:2.7}[k],life:{tiger:150,crane:170,wine:46}[k],dmg:{tiger:112,crane:104,wine:122}[k]};
 const add=(t,c,s,b=1)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:TX[t],color:c,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide,blending:b?THREE.AdditiveBlending:THREE.NormalBlending}));m.scale.setScalar(s);m.renderOrder=22;g.add(m);return m};
 if(k=='tiger'){add('glow','#ff6a10',1.5);p.a=add('claw','#ffd9a0',1.05);p.b=add('claw','#ff7a1c',1.35);add('glow','#fff2c0',.5)}else if(k=='crane'){add('glow','#ff5a78',1.3);p.a=add('ring','#ffffff',.9);p.b=add('ring','#ff8aa0',1.2);p.f=[];for(let i=0;i<8;i++)p.f.push(add('feather','#fff',.34,0))}else{add('glow','#ff8a20',1)}
 SND.p(k=='crane'?'wind':'fire');SCN.add(g);projs.push(p);sprite('ring',{x:p.x,y,s0:.2,s1:1.4,life:14,c:o.d.c,top:1})}
function projStep(){for(let i=projs.length-1;i>=0;i--){const p=projs[i];p.t++;p.x+=p.d*p.v/60;p.g.position.set(p.x,p.y+(p.k=='crane'?Math.sin(p.t*.12)*.05:0),.2);p.g.scale.x=p.d;
  if(p.k=='tiger'){p.a.rotation.z=Math.sin(p.t*.4)*.2;p.b.scale.setScalar(1.3+.15*Math.sin(p.t*.5));if(p.t%2==0)sprite('smoke',{x:p.x-p.d*.2,y:p.y+rnd(-.3,.3),vx:-p.d*.5,vy:rnd(-.2,.8),s0:.4,s1:.1,life:18,c:rnd(0,1)<.5?'#ff5a10':'#ffb340',a:.8})}
  else if(p.k=='crane'){p.f.forEach((f,j)=>{const a=p.t*.16+j*TAU/8;f.position.set(Math.cos(a)*.4,Math.sin(a)*.42,Math.sin(a)*.1);f.rotation.z=a});p.b.rotation.z+=.1;if(p.t%5==0)sprite('feather',{x:p.x,y:p.y+rnd(-.3,.3),vx:-p.d*rnd(0,1),vy:rnd(-.3,.6),g:1.2,s0:.2,s1:.16,life:36,nb:1,vr:.05,r:rnd(0,6)})}
  else{for(let j=0;j<3;j++)sprite(j?'smoke':'glow',{x:p.x+rnd(-.1,.1),y:p.y-.12+rnd(-.1,.1)*(1+p.t*.06),vx:p.d*rnd(1,3),vy:rnd(-.4,1),s0:.2+p.t*.012,s1:.5+p.t*.024,life:rnd(12,22),c:['#ff5510','#ffa52a','#ffe28a'][j],a:.75,top:1});p.y-=.004}
  const o=p.o.opp,q=o.hurt(),w=p.k=='wine'?.3+p.t*.006:.26;let dead=p.t>p.life||Math.abs(p.x)>LIM+2.5;if(q&&p.x+w>q[0]&&p.x-w<q[2]&&p.y+w>q[1]&&p.y-w<q[3]){o.take({d:p.dmg,l:'h',t:'sweep',big:1,sp:1,proj:1,fx:p.k=='tiger'?'claw':p.k=='crane'?'feather':0},{...{},x:p.x-p.d,face:p.d,st:'move',d:p.o.d,dmg:p.o.dmg,get meter(){return p.o.meter},set meter(v){p.o.meter=v},side:p.o.side},p.x+p.d*.1,p.y);dead=true}
  for(const r of projs)if(r!=p&&r.o!=p.o&&Math.abs(r.x-p.x)<.5&&!r.dead){r.dead=1;dead=true;spark(p.x,p.y,'#fff',1);SND.p('heavy')}
  if(dead||p.dead){SCN.remove(p.g);projs.splice(i,1)}}}
// ===== AI
class AI{constructor(f,lv){this.f=f;this.lv=lv;this.w=0;this.hx=0;this.hy=0;this.ht=0;this.bd=0}
 step(){const f=this.f,o=f.opp,lv=this.lv,D=Math.abs(o.x-f.x),dir=o.x>f.x?1:-1,r=Math.random;f.inp.x=f.inp.y=0;if(!GAME.live)return;const sk=clamp(.12+lv*.115,0,.96);
  // defend
  const thr=(o.st=='move'&&o.seg&&(o.seg.h||o.mv.slice(o.i,o.i+2).some(s=>s.h))&&D<1.55)||projs.some(p=>p.o==o&&Math.abs(p.x-f.x)<1.5);
  if(thr&&!this.pt){this.pt=1;this.bd=r()<sk*.82?26:0;const c=o.mv&&o.mv.slice(o.i,o.i+2).find(s=>s.h);this.bl=c&&c.h.l=='l'?1:c&&c.h.l=='o'?0:r()<.4?1:0;if(this.bd&&r()>sk)this.bl=1-this.bl;if(projs.some(p=>p.o==o)&&r()<sk*.45&&D>2){this.bd=0;this.ht=6;this.hx=dir;this.hy=-1}}if(!thr)this.pt=0;
  if(this.bd>0){this.bd--;f.inp.x=-dir;f.inp.y=this.bl;if(o.st=='move'&&!o.seg.h&&o.i>=o.mv.length-1&&D<1.2&&r()<sk*.25){this.bd=0;f.press(r()<.5?'HP':'LK')}return}
  // anti air
  if(o.st=='jump'&&o.air&&D<1.35&&o.vy<1&&f.act&&r()<sk*.16){f.inp.y=1;f.press(r()<.6?'SP':'HP');return}
  // confirm into special
  if(f.st=='move'&&f.hitc>0&&f.info.s==null&&!f.air&&r()<sk*.22){if(f.meter>=100&&r()<.6)f.press('SU');else{f.inp.y=r()<.45?1:0;f.inp.x=f.inp.y?0:r()<.3?-dir:0;f.press(r()<.5?'SP':'HP')}return}
  if(this.ht>0){this.ht--;f.inp.x=this.hx;f.inp.y=this.hy;return}
  if(!f.act)return;if(this.w-->0){f.inp.x=this.mx||0;return}
  this.w=Math.max(3,Math.round((22-lv*2.2)*(.5+r())));this.mx=0;const down=o.st=='down'||o.st=='rise';
  if(D>2.6){const q=r();if(q<.22&&(f.id=='tiger'||f.id=='crane'))f.press('SP');else if(q<.3){f.inp.x=-dir;f.press('SP')}else if(q<.42){this.hx=dir;this.hy=-1;this.ht=3}else this.mx=dir;}
  else if(D>1.35){const q=r();if(down){this.mx=q<.5?0:-dir*.0}else if(q<.13*sk+.03){f.press('SP')}else if(q<.24*sk){f.inp.x=-dir;f.press('SP')}else if(q<.36){this.hx=dir;this.hy=-1;this.ht=3;this.ja=1}else if(q<.78){this.mx=dir;this.w=8+r()*8}else if(q<.9){this.mx=-dir}else f.press('HK')}
  else{const q=r();if(down){this.mx=-dir;return}if(f.meter>=100&&q<.3*sk){f.press('SU');return}if(q<.2)f.press('LP');else if(q<.32)f.press('LK');else if(q<.46){f.inp.y=1;f.press(r()<.55?'LK':'HK')}else if(q<.6)f.press('HP');else if(q<.71)f.press('HK');else if(q<.71+.1*sk&&D<.95)f.press('GR');else if(q<.88){f.inp.y=r()<.3?1:0;f.press(r()<sk?'SP':'LP')}else{this.mx=-dir;this.w=10}}
  }}
const _aj=f=>{if(f.st=='jump'&&f.air&&!f.jatk&&f.vy<1.2&&Math.abs(f.opp.x-f.x)<1.5&&Math.random()<.12)f.press(Math.random()<.5?'HK':'HP')};
// ===== game flow
const GAME={live:false,mode:'arcade',round:1,time:99,phase:'menu',pt:0,
 async begin(a,b,st,opt={}){this.phase='load';UI.vs(a,b,st);const t0=performance.now();const pr=x=>UI.load(x);let n=0;const tick=p=>p.then(r=>{pr(++n/5);return r});const[ma,mb,s]=await Promise.all([tick(getModel(a)),tick(getModel(b)),tick(loadStage(st))]);
  if(P1){P1.kill();P2.kill()}for(const p of projs)SCN.remove(p.g);projs=[];setStage(s);P1=new Fighter(a,ma,0);P2=new Fighter(b,a==b?{...mb}:mb,1);if(a==b){P2.v.u.uFlash.value.set('#fff')}this.opt=opt;this.ai=opt.dummy?null:new AI(P2,opt.lv||SAVE.diff);P2.dmg=opt.dummy?0:.72+.06*(opt.lv||SAVE.diff);P1.dmg=1;P2.dummy=!!opt.dummy;P2.autoB=0;pr(4/5);R.compile(SCN,CAM);P1.render(.016);P2.render(.016);camStep(1);R.render(SCN,CAM);pr(1);await new Promise(r=>setTimeout(r,Math.max(200,2200-(performance.now()-t0))));this.round=1;UI.fight(a,b);SND.play(STG[st].root,STG[st].bpm);this.startRound()},
 startRound(){P1.reset();P2.reset();for(const p of projs)SCN.remove(p.g);projs=[];this.time=99*60;this.live=false;this.phase='intro';this.pt=0;slow=0;hitstop=0;superT=0;this.result=null;UI.pips();this.loser=null},
 ko(w,l){if(this.phase!='fight')return;if(this.opt.dummy){return}this.live=false;this.phase='ko';this.pt=0;this.winner=w.side!=null&&w instanceof Fighter?w:l.opp;this.loser=l;slow=70;SND.p('gong');UI.big(this.winner.hp>=1000?'PERFECT K.O.':'K.O.',1);shake=18},
 step(){FR++;this.pt++;
  if(this.phase=='intro'){if(this.pt==20){UI.big(this.opt.dummy?'TRAINING':P1.wins+P2.wins==2?'FINAL ROUND':'ROUND '+this.round);SND.p('gong')}if(this.pt==95){UI.big('FIGHT!',1);SND.p('heavy');this.live=true;this.phase='fight'}}
  else if(this.phase=='fight'){if(!this.opt.dummy){if(superT<=0)this.time--;if(this.time<=0){this.live=false;this.phase='ko';this.pt=30;this.winner=P1.hp==P2.hp?null:P1.hp>P2.hp?P1:P2;this.loser=this.winner&&this.winner.opp;UI.big('TIME UP');SND.p('gong')}}else{for(const f of[P1,P2])if(f.act&&f.hp<1000)f.hp=Math.min(1000,f.hp+6);if(P2.hp<=0){P2.hp=300}P1.meter=100}}
  else if(this.phase=='ko'){if(this.pt==150){const w=this.winner;if(w){w.wins++;if(w.st!='move'){w.st='idle'}w.vx=0;w.start('win',w.F.win);UI.big(w.d.name+' wins');}else{P1.wins++;P2.wins++;UI.big('DRAW')}UI.pips()}if(this.pt>300){const mw=P1.wins>=2||P2.wins>=2;if(mw){this.phase='over';UI.result(P1.wins>P2.wins||(P1.wins==P2.wins&&P1.hp>P2.hp))}else{this.round++;this.startRound()}}}
  if(superT>0){superT--;for(const f of[P1,P2])if(f==superBy){f.t++;const s=f.seg;if(s)mixPose(f.from,s.p,smo(Math.min(1,f.t/Math.max(1,s.r))),f.cur)}fxStep();return}
  if(hitstop>0){hitstop--;P1.flash*=.8;P2.flash*=.8;fxStep();return}
  if(this.ai){this.ai.step();_aj(P2)}else{P2.inp.x=P2.inp.y=0}
  P1.step();P2.step();P1.phys();P2.phys();P1.toss();P2.toss();
  // push apart
  const dx=P2.x-P1.x,mn=.62;if(Math.abs(dx)<mn&&Math.abs(P1.y-P2.y)<1.25&&![P1.st,P2.st].some(s=>s=='held'||s=='down')){const s=dx>=0?1:-1,ov=(mn-Math.abs(dx))/2;P1.x-=s*ov;P2.x+=s*ov;for(const f of[P1,P2]){if(Math.abs(f.x)>LIM){const e=f.x-Math.sign(f.x)*LIM;f.x-=e;f.opp.x-=e}}}
  const mxs=5.4;if(Math.abs(P2.x-P1.x)>mxs){const c=(P1.x+P2.x)/2;for(const f of[P1,P2])f.x=c+Math.sign(f.x-c)*mxs/2}
  P1.v.rig.solve(P1.cur);P2.v.rig.solve(P2.cur);P1.attack();P2.attack();projStep();fxStep()}};
let camX=0,camD=8,camY=1.1;const camT=new THREE.Vector3();
function camStep(k=.12){const mx=(P1.x+P2.x)/2,sep=Math.abs(P1.x-P2.x),asp=VW/VH;let d=clamp((sep+2.7)/(2*Math.tan(11*DEG)*asp),6.9,9.9),x=clamp(mx,-4.4,4.4),top=Math.max(P1.y,P2.y),y=1.02+top*.72+(d-6.9)*.06;d+=Math.max(0,top-.3)*1.1;
 if(superT>0&&superBy){d=4.3;x=superBy.x+superBy.face*.35;y=1.2;k=.2}else if(GAME.phase=='ko'&&GAME.pt<140){d=5.6;k=.05}else if(GAME.phase=='ko'&&GAME.winner||GAME.phase=='over'&&GAME.winner){d=4.9;x=GAME.winner.x-(GAME.phase=='over'?.85:0);k=.05}else if(GAME.phase=='intro'){d=6.9+Math.max(0,1-GAME.pt/90)*2.2}
 camX+=(x-camX)*k;camD+=(d-camD)*k;camY+=(y-camY)*Math.max(k,.2);const s=shake>0?shake*.0042:0;if(shake>0)shake-=.7;CAM.position.set(camX+rnd(-s,s),camY+.12+rnd(-s,s),camD);camT.set(camX,camY-.2-(superT>0?-.1:0),0);CAM.lookAt(camT);key.position.set(camX+stage.s.key[0],stage.s.key[1],stage.s.key[2]);key.target.position.set(camX,.8,0);CAM.updateMatrixWorld();CAM.matrixWorldInverse.copy(CAM.matrixWorld).invert();GLOB.uKey.value.set(...stage.s.key).normalize().transformDirection(CAM.matrixWorldInverse)}
const MC={};function getModel(id){return MC[id]||(MC[id]=(async()=>{const[j,t]=await Promise.all([fetch(`models/${id}.json`).then(r=>{if(!r.ok)throw Error(id+' '+r.status);return r.json()}),loader.loadAsync(`models/${id}.webp`)]);const m=decodeModel(j);m.tex=t;return m})().catch(e=>{delete MC[id];throw e}))}
let last=0,acc=0,slowA=0,ft=16,nF=0,paused=false;
function loop(t){requestAnimationFrame(loop);if(!last)last=t;let dt=Math.min(100,t-last);last=t;pads();if(GAME.phase=='menu'||GAME.phase=='load'||!P1||paused)return;
 ft=ft*.95+dt*.05;if(++nF>90){nF=0;if(ft>21&&DPR>.85){DPR=Math.max(.8,DPR*.85);resize()}else if(ft<15&&0){}}
 if(slow>0)dt*=.32;acc+=dt;let n=0;while(acc>=1000/60&&n<5){acc-=1000/60;GAME.step();if(slow>0)slow--;camStep();n++}if(n>=5)acc=0;if(!n)return;GLOB.uTime.value=FR/60;const h=n/60;P1.render(h);P2.render(h);ambStep(FR/60);dim();R.render(SCN,CAM);UI.tick()}
let dimV=0,dimM=null;function dim(){if(!dimM){dimM=new THREE.Mesh(new THREE.PlaneGeometry(80,40),new THREE.MeshBasicMaterial({color:0x07040a,transparent:true,opacity:0,depthWrite:false,toneMapped:false}));dimM.position.set(0,5,-3);dimM.renderOrder=-1;SCN.add(dimM)}dimV+=((superT>0||(superBy&&superBy.st=='move'&&superBy.mn=='sup')?.72:GAME.phase=='ko'&&GAME.pt<70?.45:0)-dimV)*.14;dimM.material.opacity=dimV;dimM.visible=dimV>.01;dimM.position.x=camX}
