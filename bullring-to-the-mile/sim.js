// Track geometry, car physics, rival drivers and race control. No drawing in here.
const SIM = (() => {
const G = 9.81, MI = 1609.344, D2R = Math.PI/180;
const clamp = (x,a,b) => x<a?a:x>b?b:x, lerp = (a,b,t) => a+(b-a)*t, sgn = Math.sign;
const smooth = t => { t = clamp(t,0,1); return t*t*(3-2*t); };

/* R = corner radius on the centre line, bank/flat in degrees, w = width in metres.
   Lengths and banking are the published figures; radii and widths are fitted to them. */
const TRACKS = [
 {id:'speedrome',name:'Indianapolis Speedrome',short:'Speedrome',place:'Indianapolis, Indiana',mi:.2,size:'1/5 mile',R:32,bank:4,flat:1.5,w:12.5,laps:15,sky:'dusk',land:'town',note:'A flat little bullring. You never stop turning, and somebody is always beside you.'},
 {id:'anderson',name:'Anderson Speedway',short:'Anderson',place:'Anderson, Indiana',mi:.25,size:'1/4 mile',R:39,bank:17,flat:5,w:13,laps:15,sky:'night',land:'trees',note:'Seventeen degrees of bank on a quarter mile. Laps go by in a blink.'},
 {id:'irwindale',name:'Irwindale Speedway',short:'Irwindale',place:'Irwindale, California',mi:.5,size:'1/2 mile',R:80,bank:9,prog:.34,flat:3,w:18,laps:15,sky:'night',land:'mountains',note:'The bank goes 6, 9, 12 degrees as you climb, so the high side works. Turkey Night lived here.'},
 {id:'winchester',name:'Winchester Speedway',short:'Winchester',place:'Winchester, Indiana',mi:.5,size:'1/2 mile',R:76,bank:37,flat:12,w:15.5,laps:12,sky:'day',land:'trees',note:'Thirty-seven degrees. The wall is right there and your foot hardly lifts.'},
 {id:'irp',name:'Indianapolis Raceway Park',short:'Raceway Park',place:'Brownsburg, Indiana',mi:.686,size:'.686 mile',R:108,bank:12,flat:4,w:18,laps:12,sky:'night',land:'trees',note:'Home of the Night Before the 500. Long, sweeping and wide enough to race three across.'},
 {id:'milwaukee',name:'The Milwaukee Mile',short:'Milwaukee',place:'West Allis, Wisconsin',mi:1.015,size:'1 mile',R:134,bank:9.25,flat:2.5,w:20,laps:8,sky:'day',land:'town',note:'Long straights, flat corners. Lift early, turn in, and be patient with the gas.'},
 {id:'phoenix',name:'Phoenix, the old dogleg mile',short:'Phoenix',place:'Avondale, Arizona',mi:1,size:'1 mile',dog:1,R:118,R2:140,bank:11,bank2:9,flat:3,w:18,laps:8,sky:'sunset',land:'desert',note:'Copper World country. The real pole record here is 26.049 seconds, a 138 mph lap.'},
];

function buildTrack(t){
  const len = t.mi*MI, segs = [], pi = Math.PI;
  const run = (sg,T,n) => { // integrate the smoothed curvature, return arrays
    const tot = sg.reduce((a,x)=>a+x[0],0), ds = tot/n;
    const th = s => { let w = Math.floor(s/tot); s -= w*tot; let a = w*2*pi; for(const [l,k] of sg){ if(s<=l) return a+s*k; s-=l; a+=l*k; } return a; };
    const K = new Float64Array(n), H = new Float64Array(n), X = new Float64Array(n), Z = new Float64Array(n);
    let h = 0, x = 0, z = 0;
    for(let i=0;i<n;i++){ const s=i*ds, k=(th(s+ds/2+T/2)-th(s+ds/2-T/2))/T; K[i]=k; H[i]=h; X[i]=x; Z[i]=z; const m=h+k*ds/2; x+=Math.cos(m)*ds; z-=Math.sin(m)*ds; h+=k*ds; }
    return {K,H,X,Z,ds,n,tot,ex:x,ez:z,eh:h};
  };
  const n = Math.max(320, Math.round(len/1.5));
  let r;
  if(!t.dog){
    const arc = pi*t.R, st = len/2-arc, T = Math.min(st*.9, t.R*.62);
    // start/finish sits in the middle of the front straight
    r = run([[st/2,0],[arc,1/t.R],[st,0],[arc,1/t.R],[st/2,0]],T,n);
  } else {
    const dg = 24*D2R, A1 = 168*D2R, A2 = 2*pi-A1-dg, Rd = 430;
    const mk = (L,a,b) => [[L*.5,0],[t.R*A1,1/t.R],[a,0],[Rd*dg,1/Rd],[b,0],[t.R2*A2,1/t.R2],[L*.5,0]];
    let L=350,a=120,b=230; const T=70;
    for(let it=0;it<30;it++){ // close the loop, then hit the length
      const f = (L,a) => { const q=run(mk(L,a,b),T,4000); return [q.ex,q.ez,q.tot]; };
      const o=f(L,a), e=4, p1=f(L+e,a), p2=f(L,a+e);
      const m11=(p1[0]-o[0])/e, m12=(p2[0]-o[0])/e, m21=(p1[1]-o[1])/e, m22=(p2[1]-o[1])/e, det=m11*m22-m12*m21;
      L -= (o[0]*m22-o[1]*m12)/det; a -= (m11*o[1]-m21*o[0])/det;
      b += (len-f(L,a)[2])*.25;
    }
    r = run(mk(L,a,b),T,n);
  }
  const Tk = Object.assign({},t,{len:r.tot,n,ds:r.ds,K:r.K,H:r.H,X:r.X,Z:r.Z,hw:t.w/2});
  // take out the tiny closing error
  for(let i=0;i<n;i++){ Tk.X[i]-=r.ex*i/n; Tk.Z[i]-=r.ez*i/n; Tk.H[i]-=(r.eh-2*pi)*i/n; }
  let kmax=0; for(const k of Tk.K) kmax=Math.max(kmax,k); Tk.kmax=kmax;
  const B = Tk.B = new Float64Array(n);
  for(let i=0;i<n;i++){ const c=smooth(Tk.K[i]/(1/t.R2||kmax)); const bk = t.bank2 && i>n*.62 ? t.bank2 : t.bank; B[i]=lerp(t.flat,bk,t.dog&&i>n*.38&&i<n*.6?smooth(Tk.K[i]*430)*.8:c)*D2R; }
  // how much of a corner we are in, widened, for the racing line
  const C = new Float64Array(n), win = Math.round((t.dog?130:Math.PI*t.R*.42)/r.ds);
  for(let i=0;i<n;i++){ let a=0; for(let j=-win;j<=win;j++) a+=Math.min(1,Tk.K[(i+j+n)%n]*t.R); C[i]=a/(2*win+1); }
  let c0=9,c1=0; for(const c of C){ c0=Math.min(c0,c); c1=Math.max(c1,c); }
  const dIn=Tk.hw-1.25, dOut=-Tk.hw+1.7;
  const lanes = [0,1,2,3].map(()=>new Float64Array(n));
  for(let i=0;i<n;i++){ const c=(C[i]-c0)/(c1-c0); lanes[0][i]=lerp(dOut,dIn,smooth(Math.pow(c,.8))); lanes[1][i]=dIn-.3; lanes[2][i]=dOut-.1; lanes[3][i]=Math.min(.2+Tk.hw*.08,dIn-2); }
  Tk.lanes=lanes;
  Tk.at = (arr,s) => { s=((s%Tk.len)+Tk.len)%Tk.len/Tk.ds; const i=Math.floor(s), f=s-i; return arr[i%n]*(1-f)+arr[(i+1)%n]*f; };
  Tk.head = s => { s=((s%Tk.len)+Tk.len)%Tk.len/Tk.ds; const i=Math.floor(s), f=s-i, a=Tk.H[i%n], b=i+1>=n?2*pi:Tk.H[i+1]; return a+(b-a)*f; };
  Tk.bankAt = (s,d) => { const b=Tk.at(Tk.B,s); return t.prog ? b*(1-t.prog*clamp(d/Tk.hw,-1,1)) : b; };
  Tk.pos = (s,d,o={}) => { // world position on the surface
    const x=Tk.at(Tk.X,s), z=Tk.at(Tk.Z,s), h=Tk.head(s), dd=Math.min(d,Tk.hw), rise=Math.max(0,Tk.hw-d);
    const b=Tk.bankAt(s,(Tk.hw+dd)/2), hor=d>Tk.hw?d:Tk.hw-rise*Math.cos(b);
    o.x=x-Math.sin(h)*hor; o.z=z-Math.cos(h)*hor; o.y=rise*Math.sin(b); o.h=h; o.b=d>Tk.hw?0:Tk.bankAt(s,d); return o; };
  // gear the car for the place, as a crew would, then work out the pace of each lane
  Tk.vred=78;
  for(let k=0;k<3;k++){ const v=profile(Tk,lanes[0]); Tk.vred=Math.max(...v)*1.035; }
  Tk.pace=lanes.map(l=>profile(Tk,l));
  for(let j=1;j<4;j++) for(let i=0;i<n;i++) Tk.pace[j][i]=Math.max(Tk.pace[j][i],Tk.pace[0][i]*.968);
  Tk.vmax=Math.max(...Tk.pace[0]); Tk.ref=lapOf(Tk,Tk.pace[0]);
  return Tk;
}
const lapOf=(T,v)=>{let a=0;for(let i=0;i<T.n;i++)a+=T.ds/v[i];return a;};

const CAR = {m:485,Iz:330,a:1.05,b:.79,h:.3,mu:1.8,ls:.17,P:276e3,cda:.92};
const muOf = N => CAR.mu*clamp(1-CAR.ls*(N/(CAR.m*G)-1),.42,1.06);
function engine(v,vred){ const x=v/vred; let p=x*(1.75-.77*x); if(x>.99) p*=clamp(1-(x-.99)/.05,0,1); return CAR.P*p/Math.max(v,1.5); }
function profile(T,lane){
  const n=T.n, v=new Float64Array(n), px=[], pz=[], alat=[];
  for(let i=0;i<n;i++){ const p=T.pos(i*T.ds,lane[i]); px.push(p.x); pz.push(p.z); }
  const w=Math.max(3,Math.round(9/T.ds));
  for(let i=0;i<n;i++){
    const a=(i-w+n)%n,b=(i+w)%n, ux=px[i]-px[a],uz=pz[i]-pz[a],vx=px[b]-px[i],vz=pz[b]-pz[i];
    const ang=Math.atan2(-(ux*vz-uz*vx),ux*vx+uz*vz), k=Math.max(1e-5,ang/((Math.hypot(ux,uz)+Math.hypot(vx,vz))/2));
    const b0=T.bankAt(i*T.ds,lane[i]), cb=Math.cos(b0), sb=Math.sin(b0);
    let lo=5,hi=95; for(let q=0;q<26;q++){ const V=(lo+hi)/2, A=V*V*k, N=G*cb+A*sb; (A*cb-G*sb<=muOf(N*CAR.m)*N*.915)?lo=V:hi=V; }
    v[i]=lo; alat.push(k);
  }
  const lim=v.slice();
  for(let r=0;r<2;r++){
    for(let i=n-1;i>=0;i--){ const j=(i+1)%n, u=Math.min(1,v[j]/lim[j]), g=Math.sqrt(Math.max(0,1-u**4)); v[i]=Math.min(v[i],Math.sqrt(v[j]**2+2*T.ds*(1.2+10*g))); }
    for(let i=0;i<n;i++){ const j=(i+1)%n, u=Math.min(1,v[i]/lim[i]), g=Math.sqrt(Math.max(0,1-u**4)); const ac=Math.min(engine(v[i],T.vred)/CAR.m,1.72*G*.72*Math.max(g,.18))-.6*CAR.cda*v[i]**2/CAR.m-.25-.05*Math.min(v[i]*v[i]*alat[i],16); v[j]=Math.min(v[j],Math.sqrt(Math.max(9,v[i]**2+2*T.ds*ac))); }
  }
  return v;
}

const steerReach = V => clamp(6.2/V+.02,.09,.3);
/* The player's car: a two-axle slip-angle model solved in track coordinates.
   p = distance run, d = offset (+ is toward the infield), psi = angle to the track. */
class Player {
  constructor(T,opt){ this.T=T; this.opt=opt; this.isP=true; this.p=0; this.d=0; this.psi=0; this.vx=0; this.vy=0; this.r=0; this.wear=0; this.steer=0; this.slip=0; this.fslip=0; this.th=0; this.br=0; this.ax=0; this.ay=0; this.stuck=0; this.hit=0; this.bump=0; }
  get v(){ return this.vs??this.vx; }
  step(inp,dt,tow=0){
    const T=this.T,o=this.opt,C=CAR,L=C.a+C.b, fun=o.fun, K=T.at(T.K,this.p), off=this.d>T.hw+.3;
    const beta=T.bankAt(this.p,this.d), cb=Math.cos(beta), sb=Math.sin(beta), kg=K*cb;
    const V=Math.max(4,Math.hypot(this.vx,this.vy)), side=this.vx>3?Math.atan2(this.vy,this.vx):0;
    let th=inp.th, br=inp.br;
    // braking help: slow for the corner about when a good driver would
    if(o.assist && this.d<=T.hw+1){
      const ah=this.p+this.vx*(fun?.12:.2), lane=T.pace[0], lim=Math.min(T.at(lane,ah),T.at(lane,this.p))*(fun?.99:.995)*(1-.05*clamp(Math.abs(this.d-T.at(T.lanes[0],this.p))/6,0,1))*(1-.03*this.wear), ov=this.vx-lim;
      if(ov>0){ th=Math.min(th,clamp(1-ov*.7,0,1)); if(ov>1.2) br=Math.max(br,clamp((ov-1.2)*.22,0,fun?.7:.45)); }
    }
    this.th+=(th-this.th)*Math.min(1,dt*14); this.br+=(br-this.br)*Math.min(1,dt*18);
    // steering
    // The wheel asks for a cornering force; the tires decide whether you get it.
    const course=this.psi+side, vs0=this.vs||0, Ng=G*cb+vs0*vs0*K*sb, cap=muOf(Ng*C.m)*Ng*(off?.5:1)*.95, gs=G*sb;
    let ay, ky;
    if(fun){ const want=inp.steer*steerReach(V)-.03*clamp(T.at(T.K,this.p)/T.kmax,0,1); ay=V*V*T.at(T.K,this.p+V*.05)*cb+V*(want-course)*3.1; ay=clamp(ay,-cap+gs,cap+gs); ky=.16; }
    else { ay=inp.steer*(cap*1.07+gs)+ (Math.abs(inp.steer)<.02?gs*.9:0); ky=.09; }
    const over=Math.abs(side)>.075?side-.075*sgn(side):0;
    let del=L*ay/(V*V)+ky*(ay/V-this.r)*clamp(V/12,.2,1)+over*(fun?1:.75);
    del=clamp(del,-.5,.5); this.steer+=(del-this.steer)*Math.min(1,dt*(fun?16:20));
    const vs=this.vs||0, N0=C.m*(G*cb+vs*vs*K*sb), sh=C.m*this.ax*C.h/L;
    const Nf=Math.max(150,N0*C.b/L-sh), Nr=Math.max(150,N0*C.a/L+sh), bal=o.balance||0;
    let mu=muOf(N0)*(off?.5:1)*(fun?1.05:1);
    const mf=mu*(1-.03*this.wear)*(1+.02*bal), mr=mu*((fun?1.05:1.075)-.075*this.wear)*(1-.03*bal);
    const u=Math.max(Math.abs(this.vx),3), af=Math.atan2(this.vy+C.a*this.r,u)-this.steer*sgn(this.vx||1), ar=Math.atan2(this.vy-C.b*this.r,u);
    const curve=x=>Math.sin(1.42*Math.atan(18*x));
    let Fd=this.th*engine(Math.max(this.vx,0),T.vred*(o.gear||1)); const Fmax=mr*Nr;
    if(fun) Fd=Math.min(Fd,Fmax*Math.max(.3,1-Math.abs(ar)*5));
    const brk=this.br*mu*N0*.92; let Fxr=clamp(Fd,-Fmax,Fmax), rev=0;
    if(this.vx>.5) Fxr-=brk*.36; else if(inp.br>.5&&this.vx>-5) rev=-1800;
    const Fxf=this.vx>.5?-brk*.64:0;
    this.spin=Fd>Fmax*.98?Fd/Fmax:0;
    const kr=Math.sqrt(Math.max(.2,1-(Fxr/Fmax)**2)), kf=Math.sqrt(Math.max(.25,1-(Fxf/(mf*Nf))**2));
    const Fyf=-mf*Nf*curve(af)*kf, Fyr=-mr*Nr*curve(ar)*kr, cd=Math.cos(this.steer), sd=Math.sin(this.steer);
    const drag=.6*C.cda*(1-tow*.28)*this.vx*Math.abs(this.vx)+ (off?900:110)*sgn(this.vx)*Math.min(1,Math.abs(this.vx));
    const gx=G*sb*Math.sin(this.psi), gy=G*sb*Math.cos(this.psi);
    const axT=(Fxr+rev+Fxf*cd-Fyf*sd-drag)/C.m+gx, ayT=(Fyr+Fyf*cd+Fxf*sd)/C.m+gy;
    let Mz=C.a*(Fyf*cd+Fxf*sd)-C.b*Fyr;
    if(fun&&this.vx>8){ const rT=kg*vs+ (inp.steer*.1-course)*1.6; Mz+=C.Iz*(clamp((rT-this.r)*4.5,-9,9)*smooth((Math.abs(side)-.05)/.14)); }
    else Mz-=C.Iz*(this.r-kg*vs)*2.6;
    this.vx+=(axT+this.vy*this.r)*dt; this.vy+=(ayT-this.vx*this.r)*dt; this.r+=Mz/C.Iz*dt;
    if(Math.abs(this.vx)<2){ this.vy*=1-3*dt; this.r*=1-3*dt; if(sb>.05&&Math.abs(this.vx)<.8&&!inp.th) this.vx*=1-4*dt; }
    this.ax+=(axT-this.ax)*Math.min(1,dt*12); this.ay+=(ayT-this.ay)*Math.min(1,dt*12);
    this.slip=Math.abs(ar)*clamp(V/14,0,1); this.fslip=Math.abs(af)*clamp(V/14,0,1); this.rside=ar;
    this.wear=Math.min(1,this.wear+(o.wearRate||0)*(Math.abs(Fyr*ar)*V*1.4+Math.max(0,Fxr)*V*.012)*dt);
    this.move(dt,kg); this.walls();
    this.stuck = Math.abs(this.vx)<4 ? this.stuck+dt : 0;
  }
  move(dt,kg){ const c=Math.cos(this.psi), s=Math.sin(this.psi); this.vs=(this.vx*c-this.vy*s)/(1-kg*this.d); this.vd=this.vx*s+this.vy*c; this.p+=this.vs*dt; this.d+=this.vd*dt; this.psi+=(this.r-kg*this.vs)*dt; if(this.psi>Math.PI) this.psi-=2*Math.PI; if(this.psi<-Math.PI) this.psi+=2*Math.PI; }
  setTrackVel(vs,vd){ const c=Math.cos(this.psi), s=Math.sin(this.psi); const w=vs*(1-this.T.at(this.T.K,this.p)*this.d); this.vx=w*c+vd*s; this.vy=-w*s+vd*c; this.vs=vs; this.vd=vd; }
  walls(){ const T=this.T, e=.86*Math.abs(Math.cos(this.psi))+1.6*Math.abs(Math.sin(this.psi));
    if(this.d-e<-T.hw){ this.d=-T.hw+e; if(this.vd<0){ const k=-this.vd; const scr=clamp(k*.03,.007,.3); this.setTrackVel(this.vs*(1-scr),k*.22); const nose=Math.abs(this.psi)<Math.PI/2?1:-1; this.r+=(-this.psi*nose*2.2)*Math.min(1,k*.35); if(k>.8) this.hit=Math.max(this.hit,k); this.rub=1; } }
    if(this.d>T.hw+9){ this.d=T.hw+9; if(this.vd>0) this.setTrackVel(this.vs*.7,-this.vd*.3); }
  }
  reset(){ this.d=0; this.psi=0; this.r=0; this.vy=0; this.vx=this.T.vmax*.35; this.vs=this.vx; this.stuck=0; }
}
// drives the physics car: used on pace laps, cool-down and for testing
function autopilot(c,k=1,lane=0,vcap=99){ const T=c.T, la=.32, tgt=T.at(T.lanes[lane],c.p+c.vx*la), side=c.vx>3?Math.atan2(c.vy,c.vx):0, V=Math.max(5,c.vx);
  const vd=(tgt-c.d)/la*.62, want=Math.atan2(vd,V), lim=Math.min(vcap,T.at(T.pace[lane],c.p+V*.03)*k), ov=c.vx-lim; let steer;
  if(c.opt.fun) steer=want/steerReach(V);
  else { const K=T.at(T.K,c.p+V*.05), b=T.bankAt(c.p,c.d), Ng=G*Math.cos(b)+V*V*K*Math.sin(b), gs=G*Math.sin(b); steer=(V*V*K*Math.cos(b)+V*(want-c.psi-side)*3)/(muOf(Ng*CAR.m)*Ng*.95*1.07+gs); }
  return {steer:clamp(steer,-1,1),th:ov>.8?0:clamp(1-ov*.9,0,1),br:ov>1.2?clamp((ov-1.2)*.3,0,1):0}; }

const NAMES=['Rusty Kessler','Dale Whitcomb','Hank Orvis','Cody Marsh','Tito Barragan','Lefty Dunmore','Marcy Holt','Boone Tackett','Ray Pellegrino','Skeeter Lund','Jo Vandermeer','Wes Aldine','Gus Fairlie'];
const NUMS=['14','71','4','55','22','88','5','31','17','2','63','40','11'];
class Rival {
  constructor(T,i,skill){ this.T=T; this.id=i; this.name=NAMES[i]; this.num=NUMS[i]; this.skill=skill; this.p=0; this.d=0; this.v=0; this.vd=0; this.lane=0; this.psi=0; this.spinT=0; this.spinA=0; this.think=Math.random()*.3; this.wob=Math.random()*9; this.form=1; this.steer=0; this.th=1; this.slip=0; this.aim=0; this.vd=0; }
  step(dt,race){ const T=this.T; this.think-=dt; this.wob+=dt;
    if(this.spinT>0){ this.spinT-=dt; this.v=Math.max(0,this.v-(this.spinT>1.4?11:0)*dt); this.vd+=((this.spinDir)*2.4-this.vd)*dt*2; if(this.spinT<1.4){ this.vd*=1-3*dt; this.v+=5*dt; }
      this.psi+=this.spinA*dt; this.spinA*=1-1.1*dt; if(this.spinT<1.2){ this.psi=Math.atan2(Math.sin(this.psi),Math.cos(this.psi)); this.psi*=1-5*dt; } this.slip=this.spinT>1.2?.5:0;
      this.d=clamp(this.d+this.vd*dt,-T.hw+1.2,T.hw+4); this.p+=this.v*dt; if(this.spinT<=0){this.psi=0;} return; }
    const lapN=Math.floor(this.p/T.len); if(lapN!==this.lapN){ this.lapN=lapN; this.form=1+(Math.random()-.5)*.012; }
    if(this.think<=0){ this.think=.18+Math.random()*.14; this.choose(race); }
    let tgt=T.at(T.lanes[this.lane],this.p+this.v*.28), cap=99;
    if(race.phase==='pace'){ tgt=this.gridD*1; }
    let lo=-T.hw+1.15, hi=T.hw-1.0;
    for(const c of race.cars){ if(c===this) continue; const g=race.gap(this,c);
      if(Math.abs(g)<4.1){ const dd=c.d-this.d; if(dd>=0) hi=Math.min(hi,c.d-1.98); else lo=Math.max(lo,c.d+1.98); }
      else if(g>0&&g<4+Math.max(3,this.v*.55)&&Math.abs(c.d-this.d)<1.9){ const cv=c.v, room=g-4.1; cap=Math.min(cap,cv+room*1.15); } }
    if(lo>hi) tgt=(lo+hi)/2; else tgt=clamp(tgt,lo,hi);
    const a=(tgt-this.d)*9-this.vd*6.2, vl=Math.max(2,Math.min(6.5,this.v*.22)); this.vd=clamp(this.vd+a*dt,-vl,vl); this.d+=this.vd*dt;
    if(this.d<-T.hw+1.05){this.d=-T.hw+1.05;this.vd=Math.max(0,this.vd);} 
    let want=race.phase==='pace'?race.paceV:Math.min(cap,T.at(T.pace[this.lane],this.p+this.v*.04)*this.skill*this.form*race.help(this));
    if(race.phase==='pace'){ const lead=race.lead; if(lead!==this) want+=clamp((lead.p-this.gridBack-this.p)*1.2,-4,4); }
    if(this.done) want=Math.min(want,T.vmax*.5);
    const x=want-this.v, acc=Math.min(engine(this.v,T.vred)/CAR.m,1.72*G*.72)-.6*CAR.cda*(1-.25*(this.tow||0))*this.v**2/CAR.m;
    this.th=x>.1?1:x<-1?0:.45; this.v+=clamp(x*6,-10.5,Math.max(.5,acc))*dt;
    const K=T.at(T.K,this.p), lat=this.v*this.v*K;
    const att=Math.atan2(this.vd,Math.max(6,this.v))+clamp(lat*.0032,0,.1)+Math.sin(this.wob*2.3+this.id)*.008*clamp(this.v/20,0,1);
    this.psi+=(att-this.psi)*Math.min(1,dt*9); this.slip=clamp(lat*.0032,0,.1); this.steer=(CAR.a+CAR.b)*K-this.slip*.5+this.vd*.01;
    this.p+=this.v/(1-K*Math.cos(T.at(T.B,this.p))*this.d)*dt; }
  choose(race){ const T=this.T; let best=-1e9,b=this.lane; 
    for(let l=0;l<4;l++){ const td=T.at(T.lanes[l],this.p+this.v*.5); let val=T.at(T.pace[l],this.p+this.v*.4)*this.skill+(l===0?.9:0)+(l===this.lane?.7:0)-(l===2?.5:0);
      for(const c of race.cars){ if(c===this) continue; const g=race.gap(this,c); if(g>1&&g<this.v*.9+9&&Math.abs(c.d-td)<2){ val=Math.min(val,c.v-.4+g*.05); }
        if(Math.abs(g)<5.2&&(c.d-this.d)*(td-this.d)>0&&Math.abs(c.d-this.d)<Math.abs(td-this.d)+1.9) val-=5; }
      if(val>best){best=val;b=l;} }
    if(b!==this.lane){ this.lane=b; } }
  spinOut(dir){ if(this.spinT>0) return; this.spinT=4.2; this.spinA=(dir||1)*(5+Math.random()*3); this.spinDir=1; }
}

class Race {
  constructor(T,o){ // o: laps, field, start (0 front..1 back), level, player options, solo, watch
    this.T=T; this.o=o; this.laps=o.laps; this.cars=[]; this.ev=[]; this.t=0; this.phase='pace'; this.order=[]; this.finN=0;
    const base=[.925,.972,1.012][o.level??1], n=o.solo?0:o.field;
    for(let i=0;i<n;i++) this.cars.push(new Rival(T,i,base+ (n>1?(.014-.03*i/(n-1)):0)));
    if(!o.watch){ this.pl=new Player(T,o.car); this.pl.name=o.name||'You'; this.pl.num=o.num||'9'; }
    // grid: quickest near the front, with a little shuffle
    const g=this.cars.slice().sort((a,b)=>b.skill-a.skill+(Math.random()-.5)*.02);
    if(this.pl){ g.splice(clamp(Math.round((o.start??.5)*g.length),0,g.length),0,this.pl); this.cars.push(this.pl); }
    const roll=o.solo?Math.min(T.len*.3,240):Math.min(T.len*.42,260); this.paceV=clamp(T.vmax*.5,15,30);
    g.forEach((c,i)=>{ const row=i>>1; c.gridBack=row*6.6+(i%2)*.8; c.gridD=(i%2?-1:1)*1.55+(T.hw>7?.6:.2); c.p=-roll-c.gridBack; c.d=c.gridD; c.lapT=0; c.lap=0; c.best=0; c.times=[]; if(c.isP){c.vx=c.vs=this.paceV;} else c.v=this.paceV; });
    this.lead=g[0]; this.grid=g; this.rank=g.slice();
    if(o.watch) { this.cars.forEach((c,i)=>{c.p=-i*9;c.d=T.at(T.lanes[0],c.p);c.v=T.at(T.pace[0],c.p)*.8;}); this.phase='green'; }
  }
  gap(a,b){ const L=this.T.len; let g=(b.p-a.p)%L; if(g>L/2) g-=L; if(g<-L/2) g+=L; return g; }
  help(c){ if(!this.pl||!this.o.car.fun||this.o.solo) return 1; return 1+clamp((this.pl.p-c.p)/this.T.len*.05,-.022,.018); }
  step(inp,dt){
    this.t+=dt; const T=this.T, P=this.pl;
    if(this.phase==='pace'){
      if(this.lead.p>-Math.min(24,T.len*.05)){ this.phase='green'; this.t=0; this.ev.push(['green']); }
    }
    for(const c of this.cars){ c.tow=0; for(const e of this.cars){ if(e===c) continue; const g=this.gap(c,e); if(g>3&&g<26&&Math.abs(e.d-c.d)<1.6) c.tow=Math.max(c.tow,1-(g-3)/23); } }
    for(const c of this.cars) if(!c.isP) c.step(dt,this);
    if(P){
      let u=inp;
      if(this.phase==='pace'){ // hold formation, let the driver find the controls
        P.p+=this.paceV*dt; if(P!==this.lead) P.p+=clamp((this.lead.p-P.gridBack-P.p)*1.2,-4,4)*dt; P.d=P.gridD; P.psi=0; P.vx=P.vs=this.paceV; P.vy=0; P.r=this.paceV*T.at(T.K,P.p); P.steer=T.at(T.K,P.p)*1.84; P.th=.3;
      } else { if(P.done) u=autopilot(P,.6,3); const n=4; for(let i=0;i<n;i++) P.step(u,dt/n,P.tow); this.contacts(P); }
    }
    // rivals that still touch
    for(let i=0;i<this.cars.length;i++) for(let j=i+1;j<this.cars.length;j++){ const a=this.cars[i],b=this.cars[j]; if(a.isP||b.isP) continue; const g=this.gap(a,b), dd=b.d-a.d; if(Math.abs(g)<3.4&&Math.abs(dd)<1.8){ const ov=(1.8-Math.abs(dd))*.5*Math.min(1,dt*10), s=dd>=0?1:-1; if(a.spinT>0||b.spinT>0){ if(Math.abs(a.v-b.v)>14&&Math.random()<.5){ (a.spinT>0?b:a).spinOut(s); } } a.d-=s*ov; b.d+=s*ov; } }
    if(this.phase!=='pace') for(const c of this.cars) this.timing(c,dt);
    this.rank.sort((a,b)=>(a.fin||99)-(b.fin||99)||b.p-a.p);
  }
  contacts(P){ for(const c of this.cars){ if(c===P) continue; const g=this.gap(P,c); if(Math.abs(g)>=3.3) continue; const dd=c.d-P.d, W=1.72; if(Math.abs(dd)>=W) continue;
    const os=3.3-Math.abs(g), od=W-Math.abs(dd), s=dd>=0?1:-1, fwd=g>=0?1:-1;
    if(od<os*1.15){ const rel=(P.vd-c.vd)*s; P.d-=s*od*.5; c.d+=s*od*.5; if(rel>0){ const j=rel*.6; P.setTrackVel(P.vs*.999,P.vd-s*j); c.vd+=s*j; P.r-=s*fwd*j*.09; if(rel>1) P.bump=Math.max(P.bump,rel); if(rel>(this.o.car.fun?7.5:5)) c.spinOut(-s*fwd); } }
    else { const rel=(P.vs-c.v)*fwd; P.p-=fwd*os*.5; if(c.p!==undefined) c.p+=fwd*os*.5; if(rel>0){ const j=rel*.62; P.setTrackVel(P.vs-fwd*j,P.vd); c.v+=fwd*j; P.bump=Math.max(P.bump,rel); if(rel>9&&fwd>0) c.spinOut(s); P.r+=s*Math.min(rel,8)*.02*fwd; } } } }
  timing(c,dt){ const L=this.T.len; c.lapT+=dt; const lap=Math.floor(c.p/L)+1;
    if(lap>c.lap){ const ex=(c.p%L)/Math.max(5,c.v), t=c.lapT-ex; if(c.lap>0&&!c.done){ c.times.push(t); c.last=t; if(!c.best||t<c.best){ c.best=t; if(c.isP) this.ev.push(['best',t]); } } c.lapT=ex; c.lap=lap;
      if(!this.o.solo&&!this.o.watch&&!c.done){ if(lap>this.laps&&(this.flagOut||c===this.lead1())){ if(!this.flagOut){ this.flagOut=true; this.ev.push(['checkered']); } c.done=true; c.fin=++this.finN; c.total=this.t-ex; if(c.isP) this.ev.push(['finish',c.fin]); }
        else if(this.flagOut){ c.done=true; c.fin=++this.finN; c.down=this.laps-lap+1; c.total=this.t; if(c.isP) this.ev.push(['finish',c.fin]); }
        else if(lap===this.laps&&c===this.lead1()) this.ev.push(['white']);
        else if(c.isP&&c.lap>1) this.ev.push(['lap',t]); }
      else if(c.isP&&c.lap>1) this.ev.push(['lap',t]); } }
  lead1(){ let b=this.cars[0]; for(const c of this.cars) if(!c.done&&c.p>b.p||b.done) b=c; return b; }
}
return {TRACKS,buildTrack,Player,Rival,Race,autopilot,NAMES,NUMS,CAR,clamp,lerp,smooth,MI};
})();
if(typeof globalThis!=='undefined') globalThis.SIM=SIM;
