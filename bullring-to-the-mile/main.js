// Runs the game: menus, input, cameras, drawing and the championship.
{
const $=id=>document.getElementById(id), {clamp,lerp,smooth,TRACKS}=SIM, V3=THREE.Vector3, KEY='bullring-mile-v1';
const DEF={track:'irp',fun:1,assist:1,level:1,field:11,start:.5,dist:1,steer:0,cam:0,num:'9',col:0,trim:1,style:0,balance:0,gear:0,mute:0,best:{},champ:null};
let S=Object.assign({},DEF); try{ S=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}')); }catch(e){}
if(!TRACKS.some(t=>t.id===S.track)) S.track='irp';
const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(S)); }catch(e){} };
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'), ftime=t=>t>=60?Math.floor(t/60)+':'+(t%60).toFixed(3).padStart(6,'0'):t.toFixed(3), ord=n=>n+(['th','st','nd','rd'][(n%100>10&&n%100<14)?0:Math.min(n%10,4)%4]||'th');

// --- renderer
const R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap; R.toneMapping=THREE.ACESFilmicToneMapping; R.outputColorSpace=THREE.SRGBColorSpace;
let pr=Math.min(self.devicePixelRatio||1,2); const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(62,1,.08,3200);
const size=()=>{ const w=innerWidth,h=innerHeight; R.setPixelRatio(pr); R.setSize(w,h,false); cam.aspect=w/h; cam.updateProjectionMatrix(); }; addEventListener('resize',size); size();

// --- tracks and world
const TK={}, track=id=>TK[id]||(TK[id]=SIM.buildTrack(TRACKS.find(t=>t.id===id)));
let T,W,race,models=[],mode='menu',play='race',acc=0,champRun=false;
function setWorld(id){ if(T&&T.id===id&&W) return; if(W) W.dispose(); T=track(id); W=WORLD.build(T,R); scene.add(W.group); scene.fog=W.fog; scene.environment=W.env; R.toneMappingExposure=W.look.exp; mapPath=null; }

// --- smoke, sparks and skid marks
const NP=140, sp={i:0,p:new Float32Array(NP*3),a:new Float32Array(NP),z:new Float32Array(NP),c:new Float32Array(NP*3),v:Array.from({length:NP},()=>[0,0,0,0,1])};
const sG=new THREE.BufferGeometry(); sG.setAttribute('position',new THREE.BufferAttribute(sp.p,3)); sG.setAttribute('al',new THREE.BufferAttribute(sp.a,1)); sG.setAttribute('sz',new THREE.BufferAttribute(sp.z,1)); sG.setAttribute('co',new THREE.BufferAttribute(sp.c,3));
const sM=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{h:{value:600}},vertexShader:'attribute float al,sz;attribute vec3 co;varying float a;varying vec3 k;uniform float h;void main(){a=al;k=co;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=sz*h/max(.3,-p.z);}',fragmentShader:'varying float a;varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k,a*smoothstep(1.,.1,d));}'});
const smoke=new THREE.Points(sG,sM); smoke.frustumCulled=false; scene.add(smoke);
const puff=(p,v,sz,life,al,c,grow=1)=>{ const i=sp.i=(sp.i+1)%NP; sp.p.set([p.x,p.y,p.z],i*3); sp.v[i]=[v.x,v.y,v.z,life,life,al,sz,grow]; sp.c.set(c,i*3); };
const SK=700, kP=new Float32Array(SK*12), kG=new THREE.BufferGeometry(); kG.setAttribute('position',new THREE.BufferAttribute(kP,3)); { const ix=[]; for(let i=0;i<SK;i++) ix.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2); kG.setIndex(ix); }
const skid=new THREE.Mesh(kG,new THREE.MeshBasicMaterial({color:'#0c0b0d',transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4})); skid.frustumCulled=false; scene.add(skid); let ki=0; const lastSk=[null,null];

// --- cars
const BASE=['#d21f26','#f36b16','#f7c62b','#1a7f5a','#0b8fb0','#2257b8','#4a2a86','#e64a86','#f4f0e6','#131216'], TRIM=['#fff4dc','#f7c62b','#f36b16','#d21f26','#1c54c4','#12a08f','#17161a'];
const myLivery=()=>{ const b=BASE[S.col],t=TRIM[S.trim],l=CARS.lum(b)>.4; return {base:b,trim:t,accent:CARS.lum(t)>.4?'#17161a':'#fff4dc',style:S.style,num:S.num,name:'',spon:'Riverside Special',numC:l?'#141416':'#fff',numL:l?'#fff':'#141416',helmet:t,cage:CARS.lum(t)>.75?b:t,suit:b,rim:'#c9ccd2'}; };
function setCars(){ models.forEach(m=>m.dispose()); models=race.cars.map(c=>{ const m=CARS.build(c.isP?myLivery():CARS.livery(c.id),c.isP); scene.add(m.root); m.c=c; return m; }); lastSk[0]=lastSk[1]=null; }
const q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),e1=new THREE.Euler(),o1={},UP=new V3(0,1,0),X=new V3(1,0,0);
function place(m,dt){ const c=m.c, o=T.pos(c.p,c.d,o1), v=c.isP?c.vx:c.v; m.root.position.set(o.x,o.y+.004,o.z);
  // slope along the track, for the banking transitions
  const a=T.pos(c.p+1,c.d), dy=a.y-T.pos(c.p-1,c.d).y; m.root.quaternion.setFromAxisAngle(UP,o.h).multiply(q1.setFromAxisAngle(new V3(0,0,1),Math.atan2(dy,2))).multiply(q1.setFromAxisAngle(X,-o.b)).multiply(q2.setFromAxisAngle(UP,c.psi));
  const lat=c.isP?c.ay-9.81*Math.sin(o.b):v*v*T.at(T.K,c.p)-9.81*Math.sin(o.b), lon=c.isP?c.ax:(c.v-(m.pv??c.v))/Math.max(dt,.001); m.pv=c.v; const k=Math.min(1,dt*7); m.roll+=(clamp(lat*.0042,-.09,.09)-m.roll)*k; m.pitch+=(clamp(lon*.0035,-.045,.045)-m.pitch)*k;
  const jit=Math.min(1,v/40)*.004; m.body.rotation.set(m.roll+(Math.random()-.5)*jit,0,m.pitch+(Math.random()-.5)*jit*.7); m.body.position.y=(Math.random()-.5)*jit*1.2;
  for(const w of m.wh){ const spin=v+(w.f?0:(c.isP&&c.spin>1?c.spin*4:0)); w.m.rotation.z-=spin/w.r*dt; if(w.f) w.s.rotation.y=clamp(c.steer||0,-.55,.55)*1.35; }
  m.v=v; m.o=o; }

// --- input
const inp={steer:0,th:0,br:0}, keys={}, tk={}; let steerT=0, kst=0, touchOn=matchMedia('(pointer:coarse)').matches, pad=null;
addEventListener('keydown',e=>{ if(e.target.tagName==='INPUT') return; const k=e.code; keys[k]=1; if(mode==='race'){ touchOn=false; $('touch').hidden=true; if(/Arrow|Space/.test(k)) e.preventDefault(); } if(e.repeat) return; if(k==='KeyC') act('cam'); if(k==='KeyR'&&mode==='race') act('reset'); if(k==='KeyP'||k==='Escape') act(mode==='pause'?'resume':'pause'); if(mode==='menu'&&$('garage').hidden&&(k==='ArrowLeft'||k==='ArrowRight')){ const i=TRACKS.findIndex(t=>t.id===S.track); pick(TRACKS[(i+(k==='ArrowLeft'?-1:1)+TRACKS.length)%TRACKS.length].id); } });
addEventListener('keyup',e=>{ keys[e.code]=0; }); addEventListener('blur',()=>{ for(const k in keys) keys[k]=0; for(const k in tk) tk[k]=0; if(mode==='race') act('pause'); }); document.addEventListener('visibilitychange',()=>{ SOUND.hold(document.hidden); if(document.hidden&&mode==='race') act('pause'); });
{ const z=$('zone'); let id=null,x0=0; const mv=e=>{ if(e.pointerId!==id) return; steerT=clamp((x0-e.clientX)/74,-1,1); $('knob').style.transform=`translateX(${-steerT*74}px)`; }, end=e=>{ if(e.pointerId!==id) return; id=null; steerT=0; $('knob').style.transform=''; };
  z.addEventListener('pointerdown',e=>{ if(S.steer) return; id=e.pointerId; x0=e.clientX; try{z.setPointerCapture(id);}catch(_){} e.preventDefault(); }); z.addEventListener('pointermove',mv); z.addEventListener('pointerup',end); z.addEventListener('pointercancel',end); }
document.querySelectorAll('#touch [data-k]').forEach(b=>{ const k=b.dataset.k, set=(e,v)=>{ tk[k]=v; b.classList.toggle('dn',!!v); if(v) try{b.setPointerCapture(e.pointerId);}catch(_){} e.preventDefault(); }; b.addEventListener('pointerdown',e=>set(e,1)); for(const t of ['pointerup','pointercancel','lostpointercapture']) b.addEventListener(t,e=>set(e,0)); });
addEventListener('pointerdown',e=>{ SOUND.start(); if(e.pointerType==='touch'){ touchOn=true; if(mode==='race') $('touch').hidden=false; } },true); addEventListener('contextmenu',e=>e.preventDefault());
let padB={};
function readInput(dt){ const L=keys.ArrowLeft||keys.KeyA||tk.L, Rr=keys.ArrowRight||keys.KeyD||tk.R, want=(L?1:0)-(Rr?1:0); const rate=want===0||want*kst<0?6.5:S.fun?4.2:2.6; kst+=clamp(want-kst,-rate*dt,rate*dt);
  let st=kst||0, th=keys.ArrowUp||keys.KeyW||tk.G?1:0, br=keys.ArrowDown||keys.KeyS||keys.Space||tk.B?1:0; if(!want&&steerT) st=Math.sign(steerT)*Math.pow(Math.abs(steerT),1.25);
  const g=[...(navigator.getGamepads?.()||[])].find(p=>p&&p.connected); if(g){ const a=g.axes[0]||0; if(Math.abs(a)>.09) st=-Math.sign(a)*Math.pow((Math.abs(a)-.09)/.91,1.4); th=Math.max(th,g.buttons[7]?.value||0,g.buttons[0]?.value||0); br=Math.max(br,g.buttons[6]?.value||0,g.buttons[2]?.value||0); const hit=(i,f)=>{ const d=g.buttons[i]?.pressed; if(d&&!padB[i]) f(); padB[i]=d; }; hit(3,()=>act('cam')); hit(9,()=>act(mode==='pause'?'resume':'pause')); hit(8,()=>act('reset')); }
  inp.steer=st; inp.th=th; inp.br=br; }

// --- cameras
const CAMS=['Chase','Close','Cockpit','Television','Blimp']; const cp=new V3(), cl=new V3(), tmp=new V3(), tmp2=new V3(); let camInit=false, tvS=-1, shake=0, camUp=new V3(0,1,0), hdg=0, attractT=0, attractC=0;
function camera(dt,m,kind){ const c=m.c, o=m.o, v=Math.abs(m.v), bk=o.b, kx=cam.aspect<1?1.35:1; let fov=62; const f=new V3(1,0,0).applyQuaternion(m.root.quaternion), u=new V3(0,1,0).applyQuaternion(m.root.quaternion);
  if(m.head) m.head.visible=kind!==2; let up=UP, k=1;
  if(kind<=1){ // behind the car, looking into the corner
    const lookH=o.h+T.at(T.K,c.p)*(kind?4:7)+c.psi*.35; hdg=camInit?hdg+Math.atan2(Math.sin(lookH-hdg),Math.cos(lookH-hdg))*Math.min(1,dt*6.5):lookH; const D=(kind?3.7:5.6)*kx, H=kind?1.25:1.95; const n=tmp2.set(0,1,0).lerp(u,.42).normalize(); const fw=new V3(Math.cos(hdg),0,-Math.sin(hdg)); fw.addScaledVector(n,-fw.dot(n)).normalize();
    cp.copy(m.root.position).addScaledVector(fw,-D-v*.012).addScaledVector(n,H); cl.copy(m.root.position).addScaledVector(fw,7).addScaledVector(n,kind?.75:.85); up=n; fov=58+v*.2;
    // keep the camera inside the wall
    const near=T.pos(c.p-D,-T.hw+.5); const ow=new V3(Math.sin(near.h),0,Math.cos(near.h)), od=(cp.x-near.x)*ow.x+(cp.z-near.z)*ow.z; if(od>0) cp.addScaledVector(ow,-od); if(cp.y<.7) cp.y=.7;
  } else if(kind===2){ cp.set(-.46,1.09,0).applyQuaternion(m.root.quaternion).add(m.root.position); cl.set(6,.72,-T.at(T.K,c.p)*38).applyQuaternion(m.root.quaternion).add(m.root.position); up=u; fov=70; }
  else if(kind===3){ const N=T.len<450?3:5, s=((c.p%T.len)+T.len)%T.len, seg=Math.floor(s/T.len*N+.5)%N; if(seg!==tvS||!camInit){ tvS=seg; camInit=false; } cp.copy(seg%2?W.P(seg/N*T.len,T.hw+(T.len<450?7:11),1.7):W.out(seg/N*T.len,4.2,undefined).setY(T.pos(seg/N*T.len,-T.hw).y+5.6)); cl.copy(m.root.position).setY(m.root.position.y+.6); const d=cp.distanceTo(cl); fov=clamp(1100/d,9,58); }
  else { cp.copy(W.center).lerp(m.root.position,.55).setY(T.len<450?48:T.len*.075+38); cp.z+=20; cl.copy(m.root.position); fov=clamp(3000/cp.distanceTo(cl),16,46); }
  if(!camInit) { cam.position.copy(cp); camInit=true; camUp.copy(up); } else cam.position.copy(cp);
  camUp.lerp(up,Math.min(1,dt*8)).normalize(); cam.up.copy(kind===2?up:camUp); if(shake>.01&&kind<3) cam.position.add(tmp.set((Math.random()-.5),(Math.random()-.5),(Math.random()-.5)).multiplyScalar(shake*.12)); shake*=Math.exp(-dt*7);
  cam.lookAt(cl); const ff=cam.aspect<1?Math.min(88,fov*1.25):fov; if(Math.abs(cam.fov-ff)>.05){ cam.fov=kind>=3?ff:cam.fov+(ff-cam.fov)*Math.min(1,dt*5); cam.updateProjectionMatrix(); } }

// --- heads-up display
let msgT=0,hudT=0,mapPath=null; const msg=(a,b='',t=2.4)=>{ const m=$('msg'); m.textContent=a; if(b){ const s=document.createElement('small'); s.textContent=b; m.append(s); } m.classList.add('on'); msgT=t; };
function drawMap(){ const c=$('map'), g=c.getContext('2d'); if(!mapPath){ let a=1e9,b=-1e9,d=1e9,e=-1e9; for(let i=0;i<T.n;i++){ a=Math.min(a,T.X[i]);b=Math.max(b,T.X[i]);d=Math.min(d,T.Z[i]);e=Math.max(e,T.Z[i]); } const k=Math.min(236/(b-a),140/(e-d)); mapPath={k,x:132-(a+b)/2*k,z:84-(d+e)/2*k}; } const {k,x,z}=mapPath; g.clearRect(0,0,264,168); g.lineJoin='round'; for(const [w,col] of [[15,'#18161bbb'],[9,'#fff1d6cc']]){ g.lineWidth=w; g.strokeStyle=col; g.beginPath(); for(let i=0;i<=T.n;i+=4) g.lineTo(T.X[i%T.n]*k+x,T.Z[i%T.n]*k+z); g.closePath(); g.stroke(); }
  for(const m of [...models].sort((a,b)=>(a.c.isP?1:0)-(b.c.isP?1:0))){ g.beginPath(); g.arc(m.root.position.x*k+x,m.root.position.z*k+z,m.c.isP?8.5:6,0,7); g.fillStyle=m.c.isP?'#e2331c':'#18161b'; g.fill(); g.lineWidth=2; g.strokeStyle=m.c.isP?'#fff':m.l.base; g.stroke(); } }
function hud(dt){ if(msgT>0&&(msgT-=dt)<=0) $('msg').classList.remove('on'); const P=race.pl; $('mph').textContent=Math.round(Math.abs(P.vx)*2.237); $('rev').firstChild.style.transform=`scaleX(${clamp(P.vx/(T.vred*(P.opt.gear||1)),.04,1)})`;
  let l=0,r=0; if(race.phase!=='pace') for(const c of race.cars) if(!c.isP&&Math.abs(race.gap(P,c)+.6)<3.4&&Math.abs(c.d-P.d)<5) c.d>P.d?l=1:r=1; $('sL').classList.toggle('on',!!l); $('sR').classList.toggle('on',!!r);
  if((hudT-=dt)>0) return; hudT=.1; drawMap(); const i=race.rank.indexOf(P), n=race.cars.length, solo=race.o.solo; $('pP').innerHTML=solo?'':`${i+1}<small> of ${n}</small>`; const lap=clamp(P.lap,1,race.laps); $('pL').textContent=race.phase==='pace'?'Pace lap':solo?`Lap ${Math.max(1,P.lap)}`:`Lap ${lap} of ${race.laps}`;
  const bk=T.id+(S.fun?'f':'s'); $('pT').textContent=P.last?`Last ${ftime(P.last)}, best ${ftime(P.best)}`:S.best[bk]?`Your record ${ftime(S.best[bk])}`:''; const gp=o=>Math.abs(o.p-P.p)/Math.max(12,P.vx); const A=race.rank[i-1],B=race.rank[i+1]; $('pG').textContent=race.phase==='pace'||solo?'':[A&&`#${A.num} ahead ${gp(A).toFixed(1)}s`,B&&`#${B.num} behind ${gp(B).toFixed(1)}s`].filter(Boolean).join(', ');
  const w=$('tire').querySelector('b'); w.style.width=100-P.wear*100+'%'; w.style.background=P.wear<.45?'#4fd18b':P.wear<.75?'#ffc531':'#e2331c';
  $('rst').hidden=!(P.stuck>1.6&&!P.done); W.board('LAP '+Math.max(1,Math.min(race.laps,race.lead1().lap)),race.rank.map(c=>c.num)); }

// --- effects
function effects(dt){ for(const m of models){ const c=m.c, s=c.isP?c.slip:c.slip>.3?c.slip:0, off=c.d>T.hw+.4, near=m.root.position.distanceToSquared(cam.position)<9000; if(!near) continue; const v=Math.abs(m.v);
    if((s>.13&&v>9||c.isP&&c.spin>1.15||off&&v>6)&&Math.random()<dt*(off?40:46)){ const w=m.wh[Math.random()<.65?3:2]; w.s.getWorldPosition(tmp); tmp.y-=w.r*.7; const g=off?[.52,.42,.28]:W.look.lights?[.72,.71,.76]:[.86,.85,.86]; puff(tmp,{x:(Math.random()-.5)*1.4,y:.5+Math.random()*.7,z:(Math.random()-.5)*1.4},.45,.75+Math.random()*.5,off?.4:clamp(s*1.1,.12,.42),g,3.6); }
    if(c.isP){ for(let i=0;i<2;i++){ const w=m.wh[2+i]; if((c.slip>.17||c.br>.6&&v>12)&&!off&&v>5){ w.s.getWorldPosition(tmp); const n=UP.clone().applyQuaternion(m.root.quaternion); tmp.addScaledVector(n,-w.r+.022); const z=new V3(0,0,i?.15:.11).applyQuaternion(m.root.quaternion), a=[tmp.x-z.x,tmp.y-z.y,tmp.z-z.z,tmp.x+z.x,tmp.y+z.y,tmp.z+z.z], L=lastSk[i]; if(L&&Math.hypot(L[0]-a[0],L[2]-a[2])<4){ kP.set(L,ki*12); kP.set(a,ki*12+6); ki=(ki+1)%SK; kG.attributes.position.needsUpdate=true; } lastSk[i]=a; } else lastSk[i]=null; }
      if(c.hit>0||c.rub){ if(c.hit>.8){ SOUND.bump(c.hit); shake=Math.max(shake,Math.min(1.6,c.hit*.2)); } if(c.rub&&v>8) for(let i=0;i<(c.hit>2?14:2);i++){ const p=T.pos(c.p+(Math.random()-.3)*1.6,-T.hw+.06); puff({x:p.x,y:p.y+.25+Math.random()*.4,z:p.z},{x:Math.cos(p.h)*v*.7+(Math.random()-.5)*4,y:1+Math.random()*3.5,z:-Math.sin(p.h)*v*.7+(Math.random()-.5)*4},.05,.3+Math.random()*.3,1,[3,1.7,.5],1); } c.hit=0; c.rub=0; }
      if(c.bump>0){ if(c.bump>.6){ SOUND.bump(c.bump*.8); shake=Math.max(shake,Math.min(1,c.bump*.16)); } c.bump=0; } } }
  for(let i=0;i<NP;i++){ const v=sp.v[i]; if(v[3]>0){ v[3]-=dt; const k=Math.max(0,v[3]/v[4]); sp.p[i*3]+=v[0]*dt; sp.p[i*3+1]+=v[1]*dt; sp.p[i*3+2]+=v[2]*dt; if(v[7]===1) v[1]-=9*dt; sp.a[i]=v[5]*k; sp.z[i]=v[6]*(1+(1-k)*(v[7]-1)*1.4); } else sp.a[i]=0; } for(const k of ['position','al','sz','co']) sG.attributes[k].needsUpdate=true; sM.uniforms.h.value=R.domElement.height/(2*Math.tan(cam.fov*Math.PI/360)); }
let cheer=0;
function audio(){ const P=race.pl, quiet=mode!=='race'; const right=new V3(1,0,0).applyQuaternion(cam.quaternion); const near=quiet?[]:models.filter(m=>!m.c.isP).map(m=>{ tmp.copy(m.root.position).sub(cam.position); const d=tmp.length(); return {dist:d,pan:clamp(tmp.dot(right)/Math.max(4,d),-1,1)*.8,rpm:clamp(m.v/T.vred,0,1.1),th:m.c.th,dop:clamp(((P?P.vx:0)-m.v)*.004*(race.gap(P||m.c,m.c)>0?1:-1),-.1,.1)}; }).sort((a,b)=>a.dist-b.dist); cheer*=.996; SOUND.update({quiet,me:P?1:0,rpm:P?clamp(P.vx/T.vred+(P.spin>1?.05:0),.06,1.06):0,th:P?P.th:0,slip:P?Math.max(P.slip,P.fslip*.8)*(P.d>T.hw?.2:1):0,wind:P?clamp(P.vx/60,0,1.2):0,crowd:.25+cheer,near}); }

// --- starting and ending races
const ui=m=>{ mode=m; $('menu').hidden=m!=='menu'; $('hud').hidden=m!=='race'; $('touch').hidden=!(m==='race'&&touchOn); $('pause').hidden=m!=='pause'; $('res').hidden=m!=='res'; $('zone').hidden=$('rail').hidden=!!S.steer; $('lr').hidden=!S.steer; };
const laps=()=>Math.max(3,Math.round(TRACKS.find(t=>t.id===S.track).laps*[.5,1,2][S.dist]));
function begin(kind){ play=kind; champRun=kind==='champ'; if(champRun){ if(!S.champ||S.champ.round>=TRACKS.length) S.champ={round:0,pts:{}}; S.track=TRACKS[S.champ.round].id; } save(); setWorld(S.track);
  const order=champRun&&S.champ.round?rankPts():null, st=order?1-order.findIndex(x=>x.me)/(order.length-1):S.start; // points leaders start at the back
  race=new SIM.Race(T,{laps:laps(),field:S.field,start:champRun?(order?st:.5):S.start,level:S.level,solo:kind==='hot',num:S.num,car:{fun:!!S.fun,assist:!!S.assist,balance:S.balance,gear:1-S.gear*.045,wearRate:S.fun?4e-8:9e-8}});
  setCars(); camInit=false; acc=0; ended=0; cheer=.5; kst=0; W.setFlag('none'); for(let i=0;i<kP.length;i++) kP[i]=0; kG.attributes.position.needsUpdate=true; $('garage').hidden=true; ui('race'); drawStrip(); msg(T.short,kind==='hot'?'Out you go. Laps count from the line.':champRun?`Round ${S.champ.round+1} of ${TRACKS.length}. Starting ${ord(race.grid.indexOf(race.pl)+1)}.`:`Rolling start. You line up ${ord(race.grid.indexOf(race.pl)+1)}.`,3); }
let ended=0;
const PTS=[50,44,40,37,34,31,28,25,22,19,16,13], rankPts=()=>{ const l=SIM.NAMES.slice(0,S.field).map((n,i)=>({n,num:SIM.NUMS[i],p:S.champ.pts[i]||0})); l.push({n:'You',num:S.num,p:S.champ.pts.me||0,me:1}); return l.sort((a,b)=>b.p-a.p||(a.me?-1:1)); };
function finish(){ const P=race.pl; for(let i=0;i<60*45&&!race.cars.every(c=>c.done||c===P);i++) race.step(inp,STEP); race.ev.length=0; race.rank.sort((a,b)=>(a.fin||99)-(b.fin||99)||b.p-a.p); const pos=race.rank.indexOf(P)+1, w=race.rank[0]; $('rH').textContent=pos===1?'Winner':`You finished ${ord(pos)}`; const bk=T.id+(S.fun?'f':'s'), b=P.best;
  $('rP').textContent=`${T.name}, ${race.laps} laps. ${b?`Your best lap: ${ftime(b)}, ${(T.len/b*2.23694).toFixed(1)} mph.`:''}`;
  const rows=race.rank.map((c,i)=>{ const g=i===0?(c.total?ftime(c.total):''):c.down>0||!c.total?(c.down>0?`${c.down} lap${c.down>1?'s':''} down`:'running'):'+'+(c.total-w.total).toFixed(2); return `<tr class="${c.isP?'me':''}"><td>${i+1}</td><td class="n">${esc(c.num)}</td><td>${esc(c.name)}</td><td>${g}</td><td class="o">${c.best?ftime(c.best):''}</td></tr>`; }).join('');
  let head='<tr><th>Place</th><th>Car</th><th>Driver</th><th>Gap</th><th class="o">Best lap</th></tr>', B='';
  if(champRun){ race.rank.forEach((c,i)=>{ const k=c.isP?'me':c.id; S.champ.pts[k]=(S.champ.pts[k]||0)+(PTS[i]||10); }); S.champ.round++; const st=rankPts(), done=S.champ.round>=TRACKS.length, me=st.findIndex(x=>x.me)+1; $('rP').textContent+=done?` The season is over, and you are ${me===1?'the champion':ord(me)+' in points'}.`:` You are ${ord(me)} in points.`; $('rT').innerHTML=head+rows+`<tr><th colspan="5" style="padding-top:20px">Championship points</th></tr>`+st.map((x,i)=>`<tr class="${x.me?'me':''}"><td>${i+1}</td><td class="n">${esc(x.num)}</td><td>${esc(x.n)}</td><td>${x.p}</td><td class="o"></td></tr>`).join(''); B=(done?'':`<button class="btn main" data-act="next">On to ${TRACKS[S.champ.round].short}</button>`)+'<button class="btn" data-act="quit">Menu</button>'; if(done&&me===1) $('rH').textContent='Champion'; }
  else { $('rT').innerHTML=head+rows; B='<button class="btn main" data-act="restart">Race again</button><button class="btn" data-act="quit">Menu</button>'; }
  $('rB').innerHTML=B; save(); ui('res'); }
function attract(){ setWorld(S.track); race=new SIM.Race(T,{laps:999,field:Math.min(S.field,9),level:1,watch:1,car:{fun:true}}); setCars(); camInit=false; W.setFlag('none'); }

// --- menu
const FACT={speedrome:'nearly flat',anderson:'17 degrees',irwindale:'6 to 12 degrees',winchester:'37 degrees',irp:'about 12 degrees',milwaukee:'9.25 degrees',phoenix:'9 to 11 degrees'};
function drawStrip(){ const k=.2; $('strip').innerHTML=TRACKS.map(t=>{ const q=track(t.id); let a=1e9,b=-1e9,c=1e9,d=-1e9; for(let i=0;i<q.n;i++){ a=Math.min(a,q.X[i]);b=Math.max(b,q.X[i]);c=Math.min(c,q.Z[i]);d=Math.max(d,q.Z[i]); } let p=''; for(let i=0;i<q.n;i+=5) p+=(p?'L':'M')+((q.X[i]-a)*k).toFixed(1)+' '+((q.Z[i]-c)*k).toFixed(1); return `<button data-t="${t.id}" class="${t.id===S.track?'on':''}" aria-pressed="${t.id===S.track}"><svg width="${((b-a)*k).toFixed(0)}" height="${((d-c)*k).toFixed(0)}" aria-hidden="true"><path d="${p}Z"/></svg><span><b>${t.short}</b><small>${t.size}</small></span></button>`; }).join(''); info(); }
function info(){ const t=TRACKS.find(t=>t.id===S.track), b=S.best[t.id+(S.fun?'f':'s')]; $('iN').textContent=t.name; $('iF').textContent=`${t.place}. ${t.size}, ${t.id==='speedrome'?'':'banked '}${FACT[t.id]}.${b?` Your record ${ftime(b)}.`:''}`; $('iT').textContent=t.note; $('bChamp').textContent=S.champ&&S.champ.round>0&&S.champ.round<TRACKS.length?`Championship, round ${S.champ.round+1}`:'Championship'; }
let pickT=0; function pick(id){ if(id===S.track&&T&&T.id===id) return; S.track=id; save(); document.querySelectorAll('#strip button').forEach(b=>{ const on=b.dataset.t===id; b.classList.toggle('on',on); b.setAttribute('aria-pressed',on); if(on) b.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'}); }); info(); clearTimeout(pickT); pickT=setTimeout(()=>{ if(mode==='menu') attract(); },160); }
$('strip').addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) pick(b.dataset.t); });
const OPT=[['fun','Handling',[['Fun',1],['Sim',0]],'Fun helps hold the car in the corner. Sim leaves the slides to you.'],['assist','Braking help',[['On',1],['Off',0]],'Slows you for the corners if you stay on the gas too long.'],['level','Rivals',[['Easy',0],['Quick',1],['Tough',2]]],['field','Cars to race',[['5',5],['8',8],['11',11]]],['start','Starting spot',[['Front',0],['Middle',.5],['Back',1]],'For single races. In the championship, points leaders start at the back.'],['dist','Race length',[['Short',0],['Feature',1],['Long',2]]],['steer','Touch steering',[['Slide',0],['Buttons',1]]],['balance','Chassis',[['Tight',-1],['Neutral',0],['Loose',1]],'Tight is steady. Loose turns better and steps out sooner.'],['gear','Gearing',[['Tall',-1],['Matched',0],['Short',1]],'Short pulls harder off the corner and runs out sooner.'],['style','Paint scheme',[['Sweep',0],['Nose',1],['Flame',2],['Band',3]]]];
function drawOpts(){ $('opts').innerHTML=OPT.map(([k,n,v,h])=>`<div class="opt"><span>${n}</span><div class="seg">${v.map(([l,x])=>`<button data-o="${k}" data-v="${x}" class="${S[k]===x?'on':''}" aria-pressed="${S[k]===x}">${l}</button>`).join('')}</div>${h?`<small>${h}</small>`:''}</div>`).join('')+`<div class="opt"><span>Car number</span><input id="num" maxlength="2" autocomplete="off" aria-label="Car number" value="${esc(S.num)}"></div>`+[['col','Body color',BASE],['trim','Trim color',TRIM]].map(([k,n,c])=>`<div class="opt"><span>${n}</span><div class="sw">${c.map((x,i)=>`<button data-o="${k}" data-v="${i}" class="${S[k]===i?'on':''}" style="background:${x}" aria-label="${n} ${i+1}"></button>`).join('')}</div></div>`).join('');
  $('num').addEventListener('input',e=>{ const v=e.target.value.replace(/[^0-9A-Za-z]/g,'').toUpperCase(); e.target.value=v; if(v){ S.num=v; save(); look(); } }); }
const look=()=>{ const m=models.find(m=>m.c.isP); if(m){ m.repaint(myLivery()); m.c.num=S.num; } };
$('opts').addEventListener('click',e=>{ const b=e.target.closest('[data-o]'); if(!b) return; S[b.dataset.o]=+b.dataset.v; save(); b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b)); if(/col|trim|style/.test(b.dataset.o)) look(); const P=race&&race.pl; if(P){ P.opt.fun=!!S.fun; P.opt.assist=!!S.assist; P.opt.balance=S.balance; P.opt.gear=1-S.gear*.045; } });
const sndIcon=()=>document.querySelectorAll('[data-act=sound]').forEach(b=>b.innerHTML=`<svg viewBox="0 0 24 24"><path d="M4 9.5v5h4l5 4v-13l-5 4z"/>${S.mute?'<path d="M17 9.5l5 5M22 9.5l-5 5"/>':'<path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>'}</svg>`);
function act(a){ if(a==='sound'){ S.mute=S.mute?0:1; SOUND.mute(S.mute); sndIcon(); save(); }
  else if(a==='full'){ const d=document; if(d.fullscreenElement) d.exitFullscreen().catch(()=>{}); else d.documentElement.requestFullscreen?.().then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{}); }
  else if(a==='cam'&&mode==='race'){ S.cam=(S.cam+1)%CAMS.length; camInit=false; save(); msg('',CAMS[S.cam]+' camera',1.1); }
  else if(a==='pause'&&mode==='race'){ ui('pause'); } else if(a==='resume'&&mode==='pause'&&$('garage').hidden){ ui('race'); last=0; }
  else if(a==='restart') begin(play); else if(a==='next') begin('champ'); else if(a==='reset'&&race.pl&&mode==='race'&&race.phase!=='pace'&&!race.pl.done&&Math.abs(race.pl.vx)<14){ race.pl.reset(); camInit=false; }
  else if(a==='quit'){ ui('menu'); drawStrip(); attract(); } else if(a==='garage'){ drawOpts(); $('garage').hidden=false; } else if(a==='closeg'){ $('garage').hidden=true; info(); ui(mode); } }
document.addEventListener('click',e=>{ const b=e.target.closest('[data-act]'); if(b) act(b.dataset.act); });
self.BACK=()=>{ if(!$('garage').hidden) act('closeg'); else if(mode==='race') act('pause'); else if(mode==='menu') return 'exit'; else act('quit'); return ''; };
$('bRace').onclick=()=>begin('race'); $('bHot').onclick=()=>begin('hot'); $('bChamp').onclick=()=>begin('champ'); $('bGar').onclick=()=>act('garage');

// --- the loop
let last=0, slow=0, fastN=0, fcount=0; const STEP=1/60;
function events(){ for(const e of race.ev){ const P=race.pl; if(e[0]==='green'){ W.setFlag('green'); if(P){ msg(race.o.solo?'Go':'Green flag'); SOUND.beep(880,.4); } cheer=.7; setTimeout(()=>{ if(race.t<9) W.setFlag('none'); },6000); } else if(e[0]==='white'){ W.setFlag('white'); msg('White flag','One lap to go'); SOUND.beep(740,.25); cheer=.6; } else if(e[0]==='checkered'){ W.setFlag('checkered'); cheer=1.1; } else if(e[0]==='finish'){ msg(e[1]===1?'You win!':ord(e[1])+' place','',4); SOUND.beep(990,.5); cheer=1.2; } else if(e[0]==='best'){ const k=T.id+(S.fun?'f':'s'), rec=!S.best[k]||e[1]<S.best[k]; if(rec){ S.best[k]=e[1]; save(); } if(race.o.solo) msg(ftime(e[1]),rec?'New track record for you':'Best lap this run',2); else if(rec&&P.lap>3) msg('',`Fastest you have been here: ${ftime(e[1])}`,1.6); } else if(e[0]==='lap'&&race.o.solo) msg('',`${ftime(e[1])}`,1.6); } race.ev.length=0; }
function tick(dt){ // game time
  if(mode==='race'||mode==='menu'||mode==='res'){ if(mode==='race') readInput(dt); acc=Math.min(acc+dt,.12); while(acc>=STEP){ race.step(inp,STEP); acc-=STEP; } events(); }
  if(!models.length) return; const live=mode!=='pause'; for(const m of models) place(m,live?dt:1e-4); const me=models.find(m=>m.c.isP); let m=me, kind=S.cam;
  if(!me||mode==='res'){ attractT-=dt; if(attractT<=0){ attractT=9; attractC=(attractC+1)%3; const l=race.rank; m0=models.find(x=>x.c===l[Math.min(l.length-1,1+(Math.random()*4|0))])||models[0]; camInit=false; } m=models.includes(m0)?m0:(m0=models[0]); kind=[3,1,3][attractC]; }
  camera(dt,m,kind); if(live) effects(dt); W.tick(dt,m.root.position,cam.position); if(mode==='race') hud(dt); audio();
  if(mode==='race'&&!race.o.solo){ if(race.pl.done||race.flagOut) ended+=dt; if(race.pl.done?ended>5||race.cars.every(c=>c.done):ended>24) finish(); } }
let m0=null;
function frame(t){ requestAnimationFrame(frame); const raw=last?(t-last)/1000:.016; last=t; const dt=clamp(raw,.001,.05); tick(dt); R.render(scene,cam);
  // trade sharpness for smoothness on slower devices
  if(mode==='race'&&raw<.2){ fcount++; slow=slow*.97+raw*.03; if(fcount>90&&slow>.0235&&pr>.8){ pr=Math.max(.8,pr*.82); fcount=0; size(); } } }
self.GAME={get race(){return race},get S(){return S},begin,tick,act,render:()=>R.render(scene,cam),info:()=>R.info.render,SIM,get mode(){return mode},cam};
async function boot(){ const step=(k,s)=>{ $('lb').style.width=k*100+'%'; $('lt').textContent=s; return new Promise(r=>setTimeout(r,16)); };
  try{ await Promise.race([Promise.all([document.fonts.load('20px "Bowlby One"'),document.fonts.load('800 20px "Barlow Semi Condensed"')]),new Promise(r=>setTimeout(r,2500))]); }catch(e){}
  for(let i=0;i<TRACKS.length;i++){ await step(.1+.7*i/7,'Paving '+TRACKS[i].short); track(TRACKS[i].id); }
  await step(.85,'Filling the grandstands'); SOUND.mute(S.mute); sndIcon(); attract(); drawStrip(); ui('menu'); await step(1,'Ready'); $('load').hidden=true; self.READY=1; if(!/test/.test(location.hash)) requestAnimationFrame(frame); const on=document.querySelector('#strip .on'); on&&on.scrollIntoView({inline:'center',block:'nearest'}); }
boot();
}
