(()=>{var yt=.016666666666666666,Re=30,ff=40,Tn=100,Hi=6,jn=[[[-20,-16],[20,-16],[20,0],[-20,0]],[[20,-16],[34,-16],[34,10],[26,10],[20,0]],[[-20,-16],[-20,0],[-26,10],[-34,10],[-34,-16]]],dr=[-.8575,.5145],rn=[{id:"front",name:"Front doors",x:0,z:0,nx:0,nz:1,w:4.4},{id:"east",name:"East doors",x:23,z:5,nx:dr[0],nz:dr[1],w:3.4},{id:"west",name:"West doors",x:-23,z:5,nx:-dr[0],nz:dr[1],w:3.4}],Se={hx:17,hz:10},un=[];for(let n of[-5.5,-.5,4.5])for(let t of[-11,-3.7,3.7,11])un.push({x:t,z:n,hx:2.5,hz:.7});var Kn={easy:{name:"Sunrise",blurb:"Gentle waves. Good for learning the ropes.",speed:.85,count:.7,dmg:.65,hp:.85,mult:1,slip:1.5},normal:{name:"High Noon",blurb:"The real deal. Waves build fast.",speed:1,count:1,dmg:1,hp:1,mult:1.5,slip:1},hard:{name:"Thunderhead",blurb:"Fast, crowded and relentless.",speed:1.12,count:1.35,dmg:1.3,hp:1.15,mult:2.2,slip:.8}},ge={hand:{name:"Ranch hand",r:.55,hp:1,sp:3.3,dps:.3,pts:100,slip:4},roper:{name:"Roper",r:.55,hp:2,sp:3.1,dps:.3,pts:150,slip:4.5},cop:{name:"Highway patrol",r:.8,hp:2,sp:8.5,dps:0,pts:200},tonic:{name:"Tonic peddler",r:.55,hp:2,sp:3.4,dps:.4,pts:150,slip:4},cav:{name:"Cavalry trooper",r:.85,hp:3,sp:6,dps:.6,pts:250,slip:3},baron:{name:"Cattle Baron Bigbucks",r:1.7,hp:34,sp:2.6,dps:1.5,pts:2500,boss:!0},doc:{name:"Doc Snakewell",r:1.8,hp:40,sp:2.5,dps:1.5,pts:2500,boss:!0},colonel:{name:"Colonel Brassbutton",r:1.6,hp:44,sp:3.6,dps:1.5,pts:2500,boss:!0},sarge:{name:"Sergeant Siren",r:1.6,hp:48,sp:7.5,dps:0,pts:2500,boss:!0},haze:{name:"Haze rider",r:.6,hp:1,sp:4.4,dps:.35,pts:200,slip:3.5,myst:!0},dust:{name:"Dust devil",r:.7,hp:2,sp:3.8,dps:.3,pts:200,slip:4.5,myst:!0},mirage:{name:"The Mirage Maker",r:1.7,hp:46,sp:2.8,dps:1.5,pts:3e3,boss:!0,myst:!0}},cc=["baron","mirage","doc","colonel","sarge"],Ls={bola:{name:"Bola",note:"+1 bola"},triple:{name:"Triple shot",note:"Three plungers at once"},rapid:{name:"Quick draw",note:"Faster plungers"},shoe:{name:"Golden horseshoe",note:"Faster horse"}};function df(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var Bi=(n,t,e)=>n<t?t:n>e?e:n,It=(n,t)=>Math.hypot(n,t),pf=jn.map(n=>{let t=n.reduce((i,s)=>i+s[0],0)/n.length,e=n.reduce((i,s)=>i+s[1],0)/n.length;return n.map((i,s)=>{let r=n[(s+1)%n.length],o=r[1]-i[1],a=-(r[0]-i[0]),l=It(o,a);return o/=l,a/=l,(i[0]+r[0])/2*o-t*o+((i[1]+r[1])/2-e)*a<0&&(o=-o,a=-a),{ax:i[0],az:i[1],nx:o,nz:a}})});function pc(n,t){let e={d:1e9,nx:0,nz:1};for(let i of pf){let s=-1e9,r=null;for(let o of i){let a=(n-o.ax)*o.nx+(t-o.az)*o.nz;a>s&&(s=a,r=o)}s<e.d&&(e={d:s,nx:r.nx,nz:r.nz})}return e}function ki(n,t){let e=null;for(let i=0;i<2;i++){let s=pc(n.x,n.z);if(s.d>=t)break;n.x+=s.nx*(t-s.d),n.z+=s.nz*(t-s.d),e=s}return e}function Is(n,t,e=0){for(let i of un)if(Math.abs(n-i.x)<i.hx+e&&Math.abs(t-i.z)<i.hz+e)return i;return null}function gr(n,t){let e=null;n.x=Bi(n.x,-Se.hx+t,Se.hx-t),n.z=Bi(n.z,-Se.hz+t,Se.hz-t);for(let i of un){let s=n.x-i.x,r=n.z-i.z,o=i.hx+t-Math.abs(s),a=i.hz+t-Math.abs(r);o>0&&a>0&&(o<a?n.x+=Math.sign(s||1)*o:n.z+=Math.sign(r||1)*a,e=i)}return e}function hc(n,t,e,i,s){let r=null,o=2;for(let a of un){let l=0,c=1;for(let[h,u,p,f]of[[n,e-n,a.x-a.hx-s,a.x+a.hx+s],[t,i-t,a.z-a.hz-s,a.z+a.hz+s]]){if(Math.abs(u)<1e-9){if(h<p||h>f){l=2;break}continue}let m=(p-h)/u,x=(f-h)/u;l=Math.max(l,Math.min(m,x)),c=Math.min(c,Math.max(m,x))}l<=c&&l<o&&(o=l,r=a)}return r}var En=.5,le=Math.round(34/En),Nn=Math.round(20/En),Un=new Uint8Array(le*Nn);for(let n=0;n<Nn;n++)for(let t=0;t<le;t++){let e=-17+(t+.5)*En,i=-10+(n+.5)*En;Un[n*le+t]=Is(e,i,.65)||Math.abs(e)>17-.6||Math.abs(i)>10-.6?1:0}var mc=(n,t)=>Bi(Math.floor((t+10)/En),0,Nn-1)*le+Bi(Math.floor((n+17)/En),0,le-1),pr=new Map;function mf(n,t){let e=mc(n,t);if(Un[e]){let a=e,l=1e9,c=e%le,h=e/le|0;for(let u=-3;u<=3;u++)for(let p=-3;p<=3;p++){let f=c+p,m=h+u;f<0||m<0||f>=le||m>=Nn||Un[m*le+f]||p*p+u*u<l&&(l=p*p+u*u,a=m*le+f)}e=a}let i=pr.get(e);if(i)return i;i=new Float32Array(le*Nn).fill(1e9),i[e]=0;let s=new Int32Array(le*Nn),r=0,o=0;for(s[o++]=e;r<o;){let a=s[r++],l=a%le,c=a/le|0;for(let[h,u]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=l+h,f=c+u;if(p<0||f<0||p>=le||f>=Nn)continue;let m=f*le+p;Un[m]||i[m]<1e9||(i[m]=i[a]+1,s[o++]=m)}}return pr.size>120&&pr.clear(),pr.set(e,i),i}function gc(n,t,e,i,s){if(!hc(n,t,e,i,s+.1))return[e,i];let r=mf(e,i),o=mc(n,t),a=o%le,l=o/le|0,c=null,h=Un[o]?1e9:r[o];for(let f=-1;f<=1;f++)for(let m=-1;m<=1;m++){if(!m&&!f)continue;let x=a+m,d=l+f;if(x<0||d<0||x>=le||d>=Nn)continue;let g=d*le+x;if(Un[g]||m&&f&&(Un[l*le+x]||Un[d*le+a]))continue;let b=r[g]+(m&&f?.4:0);b<h&&(h=b,c=[x,d])}if(!c)return[e,i];let[u,p]=c;for(let f=0;f<3;f++){let m=null,x=r[p*le+u];for(let[b,_]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=u+b,A=p+_;if(M<0||A<0||M>=le||A>=Nn)continue;let S=A*le+M;!Un[S]&&r[S]<x&&(x=r[S],m=[M,A])}if(!m)break;let d=-17+(m[0]+.5)*En,g=-10+(m[1]+.5)*En;if(hc(n,t,d,g,s))break;[u,p]=m}return[-17+(u+.5)*En,-10+(p+.5)*En]}var _r=[{k:"cactus",x:-12,z:14,r:.7},{k:"rock",x:13,z:19,r:1.6},{k:"cactus",x:4,z:24,r:.7},{k:"rock",x:-21,z:19,r:1.4},{k:"cactus",x:21,z:13,r:.7}];function Qa({tier:n="normal",seed:t=1,startWave:e=1,snap:i=null}={}){let s={tier:n,T:Kn[n]||Kn.normal,seed:t,R:df(t),t:0,mode:"out",wave:0,phase:"intro",phaseT:0,score:0,combo:0,comboT:0,best:0,casino:Tn,casinoHitT:0,doorHit:{front:0,east:0,west:0},inside:[],jam:new Set,roomLeft:0,tony:{x:0,z:8,vx:0,vz:0,face:-Math.PI/2,aimX:0,aimZ:1,aiming:!1,fireCd:0,carry:0,slowT:0,slowK:1,stopT:0,why:"",bola:2,meter:0,triple:0,rapid:0,shoe:0,gallop:0,speed:0,sayT:0,say:null,onFoot:!1},foes:[],arrows:[],bolas:[],drops:[],shots:[],clouds:[],herd:null,cones:[],spawnQ:[],spawnT:0,nextId:1,ev:[],over:!1,stats:{pops:0,chips:0,delivered:0,bolas:0,stampedes:0,slipped:0,saves:0}};return i?(s.score=i.score,s.casino=i.casino,s.tony.bola=i.bola,s.tony.meter=i.meter,s.wave=i.wave-1,s.stats={...s.stats,...i.stats||{}}):e>1&&(s.wave=e-1),s.phaseT=1.6,s}function xc(n){return{tier:n.tier,wave:n.wave,score:n.score,casino:Math.round(n.casino*10)/10,bola:n.tony.bola,meter:n.tony.meter,seed:n.seed,stats:n.stats}}function to(n,t){let e=Kn[t]||Kn.normal,i=n%5===0?cc[(n/5-1)%cc.length]:null,s=Math.floor((n-1)/20),r=["hand"];n>=2&&r.push("roper"),n>=3&&r.push("cop"),n>=4&&r.push("tonic"),n>=6&&r.push("cav"),n>=8&&r.push("dust"),n>=9&&r.push("haze"),i==="mirage"&&(r.length=0,r.push("haze","dust","haze","hand"));let o=Math.round((6+n*3)*e.count*(i?.6:1)),a=[],l={2:"roper",3:"cop",4:"tonic",6:"cav",8:"dust",9:"haze"}[n];if(l){let u=Math.min(o,l==="cav"?4:3);a.push({kind:l,n:u}),o-=u}let c=0;for(;o>0;){let u=r[(c*7+n*3)%r.length],p=u==="cav"?Math.min(o,3+(n>12?2:0)):u==="cop"?Math.min(o,2):Math.min(o,3+(c+n)%3);a.push({kind:u,n:p}),o-=p,c++}let h=i?ge[i].name:uc[(n-1)%uc.length];return{n,boss:i,cycle:s,groups:a,name:h,speed:e.speed*(1+Math.min(.3,(n-1)*.013))*(1+s*.06),gap:Math.max(.8,2.5-n*.06),pair:n>=4?Math.min(.55,.2+n*.02):0}}var uc=["Dust on the Horizon","Rope Trouble","Sirens in the Pass","Miracle Tonic Tuesday","Big Hat, Bigger Trouble","Bugles at Dawn","Tumbleweed Rush","Speed Trap","Snake Oil Sunset","Ten-Gallon Trouble","Wind in the Pass","All Hands on Deck","Thunder Over the Mesa","Fizzy Business","Brass and Bluster","Full Moon Roundup","Long Road Home","Wild Wild Wager","Last Call","Siren Song"];function gf(n){n.wave++;let t=n.spec=to(n.wave,n.tier);n.spawnQ=t.groups.map(e=>({...e})),t.boss&&n.spawnQ.splice(Math.min(1,n.spawnQ.length),0,{kind:t.boss,n:1}),n.spawnT=.4,n.phase="fight",n.phaseT=0,n.ev.push({t:"wave",n:n.wave,name:t.name,boss:t.boss}),(n.wave===1||t.boss)&&eo(n,"battle")}function eo(n,t){n.tony.sayT=2.6,n.tony.say=t,n.ev.push({t:"cry",when:t})}function fc(n,t){let e=n.R,i=Math.PI*(.2+e()*.6);for(let s=0;s<t.n;s++){let r=i+(s-(t.n-1)/2)*.06,o=ff+(t.kind==="cav"?s*1.6:e()*3);t.kind==="cav"&&(r=i+(s%2?.03:-.03)),xr(n,t.kind,Math.cos(r)*o,Math.sin(r)*o)}}function xr(n,t,e,i,s=!1){let r=ge[t],o=n.spec||to(Math.max(1,n.wave),n.tier),a=s?1/r.hp:r.boss?n.T.hp*(1+(o.cycle||0)*.5):1+Math.floor((o.cycle||0)*.5),l={id:n.nextId++,kind:t,x:e,z:i,vx:0,vz:0,face:Math.atan2(-i,-e),hp:Math.ceil(r.hp*a),maxHp:Math.ceil(r.hp*a),state:"go",st:0,plungers:[],tx:0,tz:0,cd:1+n.R()*2,chaseT:0,wob:n.R()*6,summonCd:4,hitT:0,dmgAcc:0,ticketT:2,seed:n.R(),r:r.r,door:null,pre:!0,breakT:0,role:"jam",bumpCd:0,decoy:s,fade:0};return n.mode==="out"?_c(n,l):vc(n,l),n.foes.push(l),l}function _c(n,t){let e=n.R,i=ge[t.kind],s;if(i.boss)s=rn[0];else{let l=rn.slice().sort((c,h)=>It(c.x-t.x,c.z-t.z)-It(h.x-t.x,h.z-t.z));s=e()<.7?l[0]:l[1]}t.door=s.id;let r=-s.nz,o=s.nx,a=(e()-.5)*(s.w-.8);t.tx=s.x+s.nx*(t.r+.35)+r*a,t.tz=s.z+s.nz*(t.r+.35)+o*a,t.px=s.x+s.nx*7+r*a*1.5,t.pz=s.z+s.nz*7+o*a*1.5,t.pre=It(t.x-t.tx,t.z-t.tz)>9}var xi=n=>rn.find(t=>t.id===n)||rn[0];function vc(n,t){let e=n.R;if(t.role=t.kind==="cop"||t.kind==="cav"||e()<.5?"chase":"jam",t.role==="jam"){let i=un[Math.floor(e()*un.length)],s=e()<.5?-1:1;t.bank=un.indexOf(i),t.tx=i.x+(e()-.5)*(i.hx*2-1),t.tz=i.z+s*(i.hz+t.r+.15)}}function vr(n,t){if(n.over)return;n.t+=yt;let e=n.tony;if(n.phase==="intro"||n.phase==="break"?(n.phaseT-=yt,n.phaseT<=0&&gf(n)):n.phase==="toinside"?(n.phaseT-=yt,n.phaseT<=0&&_f(n)):n.phase==="tooutside"?(n.phaseT-=yt,n.phaseT<=0&&vf(n)):n.phase==="inside-intro"&&(n.phaseT-=yt,n.phaseT<=0&&(n.phase="inside")),yf(n,t),n.phase==="fight")n.spawnQ.length?(n.spawnT-=yt,n.spawnT<=0&&(fc(n,n.spawnQ.shift()),n.spawnQ.length&&n.R()<n.spec.pair&&fc(n,n.spawnQ.shift()),n.spawnT=n.spec.gap*(.8+n.R()*.4))):n.foes.some(i=>i.state!=="pop"&&i.state!=="gone")||xf(n);else if(n.phase==="inside"&&!n.foes.some(i=>i.state!=="pop"&&i.state!=="gone")){let s=400*n.wave*n.T.mult;n.casino=Math.min(Tn,n.casino+12),n.score+=Math.round(s),n.stats.saves++,n.phase="tooutside",n.phaseT=2.6,n.ev.push({t:"saved",bonus:Math.round(s),heal:12})}n.mode==="out"&&n.inside.length&&n.phase==="fight"&&(n.casino-=n.inside.length*.06*n.T.dmg*yt),Mf(n,t),bf(n),Sf(n),wf(n),Ef(n),Tf(n),Af(n),Rf(n),n.comboT>0&&(n.comboT-=yt,n.comboT<=0&&(n.combo=0)),e.sayT>0&&(e.sayT-=yt),n.casinoHitT>0&&(n.casinoHitT-=yt);for(let i in n.doorHit)n.doorHit[i]>0&&(n.doorHit[i]-=yt);n.foes=n.foes.filter(i=>i.state!=="gone"),n.casino<=0&&(n.casino=0,n.over=!0,n.phase="over",eo(n,"defeat"),n.ev.push({t:"gameover",score:n.score,wave:n.wave}))}function xf(n){let t=Math.round(n.casino)*10*n.wave;n.score+=t,n.casino=Math.min(Tn,n.casino+5),n.ev.push({t:"clear",n:n.wave,bonus:t,inside:n.inside.length}),n.tony.bola<2&&n.tony.bola++,n.inside.length?(n.phase="toinside",n.phaseT=2.4,n.ev.push({t:"goinside",n:n.inside.length})):(n.phase="break",n.phaseT=3.5)}function yc(n){n.foes=[],n.arrows=[],n.bolas=[],n.shots=[],n.clouds=[],n.cones=[],n.herd=null,n.drops=[],n.jam=new Set}function _f(n){let t=n.R,e=n.tony;yc(n),n.mode="in",n.phase="inside-intro",n.phaseT=1.4,e.x=0,e.z=Se.hz-1.4,e.vx=e.vz=0,e.face=-Math.PI/2,e.aimX=0,e.aimZ=-1,e.onFoot=!0,e.slowT=0,e.stopT=0;let i=Math.min(36,4+n.inside.length*3+Math.floor(n.wave/3)),s=n.inside.length?n.inside:["hand"];for(let r=0;r<i;r++){let o=r<s.length*2?s[r%s.length]:t()<.75?"hand":s[Math.floor(t()*s.length)],a=0,l=0;for(let h=0;h<30&&(a=(t()*2-1)*(Se.hx-1.2),l=-Se.hz+1.2+t()*(Se.hz*2-2.4),!(!Is(a,l,.8)&&It(a-e.x,l-e.z)>10));h++);let c=xr(n,o,a,l);c.spawnT=.6+t()*.6}n.roomLeft=i,n.ev.push({t:"inside",n:i})}function vf(n){let t=n.tony;yc(n),n.mode="out",n.inside=[],n.phase="break",n.phaseT=3.2,t.x=0,t.z=3.5,t.vx=0,t.vz=0,t.face=Math.PI/2,t.onFoot=!1,n.ev.push({t:"outside"})}function yf(n,t){let e=n.tony,i=n.mode==="in";e.slowT>0&&(e.slowT-=yt,e.slowT<=0&&(e.slowK=1,e.why="")),e.stopT>0&&(e.stopT-=yt);for(let M of["triple","rapid","shoe"])e[M]>0&&(e[M]=Math.max(0,e[M]-yt));let s=!1;for(let M of n.clouds)It(e.x-M.x,e.z-M.z)<M.r&&(s=!0);let r=n.phase==="toinside"||n.phase==="tooutside",a=(i?8.6:10.5)*(e.shoe>0?1.25:1)*(e.slowT>0?e.slowK:1)*(s?.55:1)*(e.stopT>0||r?0:1),l=t.mx||0,c=t.mz||0,h=It(l,c);h>1&&(l/=h,c/=h);let u=l*a,p=c*a,f=i?40:h>.05?30:20,m=u-e.vx,x=p-e.vz,d=It(m,x),g=f*yt;if(d<=g?(e.vx=u,e.vz=p):(e.vx+=m/d*g,e.vz+=x/d*g),e.x+=e.vx*yt,e.z+=e.vz*yt,e.speed=It(e.vx,e.vz),e.speed>.4){let A=Math.atan2(e.vz,e.vx)-e.face;A=Math.atan2(Math.sin(A),Math.cos(A)),e.face+=A*Math.min(1,yt*(i?16:10))}if(e.gallop+=e.speed*yt*.9,i){gr(e,.6);return}let b=It(e.x,e.z);if(b>Re){e.x*=Re/b,e.z*=Re/b;let M=(e.vx*e.x+e.vz*e.z)/Re;M>0&&(e.vx-=M*e.x/Re,e.vz-=M*e.z/Re)}let _=ki(e,1);if(_){let M=e.vx*_.nx+e.vz*_.nz;M<0&&(e.vx-=M*_.nx,e.vz-=M*_.nz)}if(e.carry>0){for(let M of rn)if(It(e.x-M.x,e.z-M.z)<M.w/2+2.2){let A=e.carry*4;n.casino=Math.min(Tn,n.casino+A),n.score+=e.carry*50,n.stats.delivered+=e.carry,n.ev.push({t:"deliver",n:e.carry,heal:A,x:e.x,z:e.z,door:M.id}),e.carry=0;break}}for(let M of _r){let A=e.x-M.x,S=e.z-M.z,w=It(A,S),I=M.r+.9;w<I&&w>1e-6&&(e.x=M.x+A/w*I,e.z=M.z+S/w*I)}for(let M of n.cones){let A=e.x-M.x,S=e.z-M.z;It(A,S)<1&&(M.hit=!0,e.slowT=Math.max(e.slowT,.6),e.slowK=.5,e.why="cone")}n.cones=n.cones.filter(M=>(M.t-=yt,!M.hit&&M.t>0))}function Mf(n,t){let e=n.tony;e.fireCd-=yt;let i=It(t.ax||0,t.az||0);e.aiming=!!t.aim&&i>.01,e.aiming?(e.aimX=t.ax/i,e.aimZ=t.az/i):e.speed>.5&&(e.aimX=Math.cos(e.face),e.aimZ=Math.sin(e.face));let s=n.phase!=="over"&&n.phase!=="toinside"&&n.phase!=="tooutside";if(e.aiming&&e.fireCd<=0&&s){e.fireCd=e.rapid>0?.12:.2;let r=Math.atan2(e.aimZ,e.aimX),o=e.triple>0?[-.2,0,.2]:[0];for(let a of o){let l=r+a,c=30;n.arrows.push({x:e.x+Math.cos(l)*.9,z:e.z+Math.sin(l)*.9,vx:Math.cos(l)*c+e.vx*.3,vz:Math.sin(l)*c+e.vz*.3,life:.72})}n.ev.push({t:"fire",n:o.length})}if(t.bola&&e.bola>0&&s){e.bola--,n.stats.bolas++;let r=Math.atan2(e.aimZ,e.aimX);n.bolas.push({x:e.x,z:e.z,vx:Math.cos(r)*18,vz:Math.sin(r)*18,life:.8,spin:0}),n.ev.push({t:"bola"})}if(t.stampede&&e.meter>=1&&!n.herd&&s){e.meter=0,n.stats.stampedes++;let r=Math.atan2(e.aimZ,e.aimX),o=Math.cos(r),a=Math.sin(r),l=[];for(let c=0;c<12;c++){let h=(c%6-2.5)*2.4+(n.R()-.5),u=Math.floor(c/6)*3+n.R()*2;l.push({side:h,back:u,x:0,z:0,ph:n.R()*6})}n.herd={ox:e.x-o*46,oz:e.z-a*46,ux:o,uz:a,d:0,buffalo:l,hit:new Set},eo(n,"battle"),n.ev.push({t:"stampede"})}}function no(n,t,e,i,s=0,r=0){if(t.state==="pop"||t.state==="gone"||t.state==="tangled"||t.state==="bounce")return!1;if(t.hp-=e,t.hitT=.18,i==="plunger"){let o=ge[t.kind].boss?8:3;t.plungers.length<o&&t.plungers.push({a:Math.atan2(r,s)+Math.PI-t.face,h:.3+n.R()*.6})}return t.hp<=0?(ja(n,t,i),!0):(n.ev.push({t:"hit",id:t.id,x:t.x,z:t.z,boss:!!ge[t.kind].boss}),!1)}function ja(n,t,e){let i=ge[t.kind];if(t.state="pop",t.st=0,t.how=e,t.decoy){n.score+=50,n.ev.push({t:"puff",id:t.id,x:t.x,z:t.z});return}if(t.kind==="mirage")for(let a of n.foes)a.decoy&&a.state!=="pop"&&(a.state="pop",a.st=0,n.ev.push({t:"puff",id:a.id,x:a.x,z:a.z}));t.bank!=null&&n.jam.delete(t.bank),n.combo=n.comboT>0?n.combo+1:1,n.comboT=2.2;let s=Math.min(5,1+Math.floor(n.combo/4)*.5),r=Math.round(i.pts*n.T.mult*s);n.score+=r,n.stats.pops++,n.tony.meter=Math.min(1,n.tony.meter+(i.boss?.5:.04)),n.ev.push({t:"pop",id:t.id,kind:t.kind,x:t.x,z:t.z,pts:r,combo:n.combo,how:e,boss:!!i.boss});let o=n.R;if(i.boss){for(let a=0;a<6;a++)mr(n,"chips",t.x+Math.cos(a)*2,t.z+Math.sin(a)*2);mr(n,"bola",t.x,t.z+1.5)}else if(o()<(n.mode==="in"?.45:.3))mr(n,"chips",t.x,t.z);else if(o()<.08){let a=o();mr(n,a<.45?"bola":a<.65?"triple":a<.82?"rapid":"shoe",t.x,t.z)}}function mr(n,t,e,i){let s={x:e,z:i};if(n.mode==="in")gr(s,.6);else{let r=It(s.x,s.z);r>Re-1&&(s.x*=(Re-1)/r,s.z*=(Re-1)/r),ki(s,1.2)}n.drops.push({id:n.nextId++,kind:t,x:s.x,z:s.z,t:14})}function bf(n){let t=n.mode==="in";for(let e of n.arrows){if(e.x+=e.vx*yt,e.z+=e.vz*yt,e.life-=yt,e.life<=0){e.dead=!0,n.ev.push({t:"miss",x:e.x,z:e.z});continue}if(t?Math.abs(e.x)>Se.hx||Math.abs(e.z)>Se.hz||Is(e.x,e.z):pc(e.x,e.z).d<0){e.dead=!0,n.ev.push({t:"thunk",x:e.x,z:e.z});continue}for(let i of n.foes)if(!(i.state==="pop"||i.state==="tangled"||i.state==="bounce"||i.spawnT>0||i.fade>.6)&&It(e.x-i.x,e.z-i.z)<i.r+.4){no(n,i,1,"plunger",e.vx,e.vz),e.dead=!0,n.ev.push({t:"thwop",x:e.x,z:e.z});break}}n.arrows=n.arrows.filter(e=>!e.dead)}var dc=n=>n.state==="go"||n.state==="mischief"||n.state==="chase";function Sf(n){for(let t of n.bolas){t.x+=t.vx*yt,t.z+=t.vz*yt,t.life-=yt,t.spin+=yt*18;let e=t.life<=0;if(!e){for(let r of n.foes)if(dc(r)&&It(t.x-r.x,t.z-r.z)<r.r+.7){e=!0;break}}if(!e)continue;t.dead=!0;let i=0,s=n.foes.filter(dc).map(r=>({f:r,d:It(r.x-t.x,r.z-t.z)})).filter(r=>r.d<4.4+r.f.r).sort((r,o)=>r.d-o.d);for(let{f:r}of s){if(i>=10)break;ge[r.kind].boss?(r.stunT=2.2,no(n,r,6,"bola")):(r.state="tangled",r.st=0,r.bank!=null&&n.jam.delete(r.bank)),i++}n.ev.push({t:"tangle",x:t.x,z:t.z,n:i})}n.bolas=n.bolas.filter(t=>!t.dead)}function wf(n){let t=n.tony,e=n.spec||to(1,n.tier),i=n.T.dmg*(1+Math.min(1.2,(n.wave-1)*.05)),s=n.R,r=n.mode==="in",o=n.phase==="inside-intro"||n.phase==="tooutside"||n.phase==="toinside";for(let a of n.foes){let l=ge[a.kind];if(a.st+=yt,a.hitT>0&&(a.hitT-=yt),a.bumpCd>0&&(a.bumpCd-=yt),a.spawnT>0){a.spawnT-=yt;continue}if(a.state==="pop"){a.st>.55&&(a.state="gone");continue}if(a.state==="tangled"){a.st>1.3&&ja(n,a,"bola");continue}if(a.state==="bounce"){a.y=Math.max(0,9*a.st-7*a.st*a.st),a.st>1.1&&ja(n,a,"stampede");continue}if(a.stunT>0){a.stunT-=yt;continue}if(o){a.vx*=.9,a.vz*=.9;continue}let c=l.sp*e.speed*(r?.85:1),h=It(t.x-a.x,t.z-a.z);!r&&a.state==="go"&&(It(a.x,a.z)>Re+3?a.farT=(a.farT||0)+yt:a.farT=0,a.farT>5&&(a.pre=!1,c*=1.6));let u=a.tx,p=a.tz;if(r?(a.role==="chase"&&(u=t.x,p=t.z,a.bumpCd>0&&(u=a.x-(t.x-a.x),p=a.z-(t.z-a.z))),a.kind==="tonic"&&h<7&&(u=a.x-(t.x-a.x),p=a.z-(t.z-a.z))):a.pre&&a.state==="go"&&(u=a.px,p=a.pz,It(a.x-a.px,a.z-a.pz)<2.5&&(a.pre=!1)),a.kind==="cop"||a.kind==="sarge"){if(a.state==="chase")u=t.x,p=t.z,a.chaseT-=yt,c*=1.05,h<a.r+.9&&(a.state="go",a.chaseT=0,a.cd=5,t.stopT=Math.max(t.stopT,.7),t.slowT=1.6,t.slowK=.6,t.why="ticket",n.ev.push({t:"pulled",x:t.x,z:t.z}),a.vx=-a.vx,a.vz=-a.vz,r&&(n.casino-=1.5*i,n.casinoHitT=.3)),a.chaseT<=0&&(a.state="go");else if(a.state==="ride")u=a.rx,p=a.rz,It(a.x-a.rx,a.z-a.rz)<2&&(a.state="go",_c(n,a));else if(r)a.cd-=yt,a.cd<=0&&t.stopT<=0&&h<9&&(a.state="chase",a.chaseT=2.2,a.cd=4,n.ev.push({t:"siren",id:a.id}));else{let S=Math.sin(a.t2=(a.t2||0)+yt*2.2)*5,w=u-a.x,I=p-a.z,k=It(w,I)||1;k>6&&(u+=-I/k*S,p+=w/k*S),a.cd-=yt,h<6&&a.cd<=0&&t.stopT<=0&&(a.state="chase",a.chaseT=2.6,n.ev.push({t:"siren",id:a.id}))}a.kind==="sarge"&&(a.summonCd-=yt,a.summonCd<=0&&(a.summonCd=2.2,n.cones.push({x:a.x,z:a.z,t:14}),n.cones.length>24&&n.cones.shift()))}if((a.kind==="roper"||a.kind==="colonel")&&a.state!=="mischief"&&(a.cd-=yt,a.cd<=0&&h<8.5&&h>1.5&&(a.cd=3.2+s()*1.5,n.shots.push({k:"lasso",x:a.x,z:a.z,sx:a.x,sz:a.z,tx:t.x+t.vx*.35,tz:t.z+t.vz*.35,t:0,dur:.6,by:a.id}),n.ev.push({t:"throw",k:"lasso"}))),(a.kind==="tonic"||a.kind==="doc")&&(a.cd-=yt,a.cd<=0&&h<(a.kind==="doc"?14:10))){a.cd=a.kind==="doc"?2.4:3.6+s()*1.5;let S=a.kind==="doc"?3:1;for(let w=0;w<S;w++){let I=(w-(S-1)/2)*2.2;n.shots.push({k:"bottle",x:a.x,z:a.z,sx:a.x,sz:a.z,tx:t.x+t.vx*.8+I,tz:t.z+t.vz*.8-I*.4,t:0,dur:.9})}n.ev.push({t:"throw",k:"bottle"})}if(l.boss&&a.kind!=="sarge"&&!a.decoy&&(a.summonCd-=yt,a.summonCd<=0)){a.summonCd=a.kind==="colonel"?7:6;let S=a.kind==="baron"?"hand":a.kind==="doc"?"tonic":a.kind==="mirage"?"haze":"cav",w=a.kind==="colonel"?3:2;if(n.foes.filter(I=>I.state!=="pop").length<50){for(let I=0;I<w;I++){let k=Math.atan2(Math.max(.5,a.z),a.x)+(I-1)*.08,T=a.state==="mischief"?{x:Math.cos(k+(I-1)*.25)*28,z:Math.max(6,Math.sin(k+(I-1)*.25)*28)}:{x:a.x+Math.cos(k)*2.5,z:a.z+Math.sin(k)*2.5};ki(T,1),xr(n,S,T.x,T.z)}n.ev.push({t:"summon",kind:a.kind})}}if(a.kind==="haze"){let S=(n.t*.42+a.seed)%1;a.fade=S>.62?Math.min(1,(S-.62)*8)*(S>.9?(1-S)*10:1):0}if(a.kind==="dust"&&h<2.6&&t.slowT<.3&&(t.slowT=.8,t.slowK=.55,t.why="dust",n.ev.push({t:"whirl",x:t.x,z:t.z})),a.kind==="mirage"&&!a.decoy&&a.state!=="mischief"&&(a.cd-=yt,a.cd<=0&&(a.cd=7,!n.foes.some(S=>S.decoy&&S.state!=="pop")))){for(let S of[-1,1]){let w={x:a.x+S*4,z:a.z+1.5};n.mode==="in"?gr(w,1.5):ki(w,1.5);let I=xr(n,"mirage",w.x,w.z,!0);I.door=a.door,I.tx=a.tx+S*1.6,I.tz=a.tz,I.px=a.px+S*3,I.pz=a.pz,I.pre=a.pre}n.ev.push({t:"split",x:a.x,z:a.z})}if(a.state==="mischief"){if(a.kind==="cop"||a.kind==="sarge"){if(a.ticketT-=yt,a.ticketT<=0){let S=(a.kind==="sarge"?7:3)*i;n.casino-=S,n.casinoHitT=.4,n.doorHit[a.door]=.6,n.ev.push({t:"ticket",x:a.x,z:a.z,dmg:S});let w=Math.PI*(.22+s()*.56);a.state="ride",a.rx=Math.cos(w)*34,a.rz=Math.sin(w)*34,a.ticketT=2.2}}else if(a.decoy)a.st=0;else{let S=l.dps*i*yt*(r?1.3:1);if(n.casino-=S,a.dmgAcc+=S,r||(n.doorHit[a.door]=Math.max(n.doorHit[a.door],.3)),a.dmgAcc>1&&(a.dmgAcc=0,n.casinoHitT=.25,n.ev.push({t:"mischief",id:a.id,kind:a.kind,door:a.door})),!r&&l.slip){let w=xi(a.door);if(It(a.x-w.x,a.z-w.z)<w.w/2+a.r+1.2&&(a.breakT+=yt),a.breakT>=l.slip*n.T.slip){a.state="gone",n.inside.push(a.kind),n.stats.slipped++,n.casino-=1.5*i,n.casinoHitT=.4,n.doorHit[a.door]=1,n.ev.push({t:"slip",id:a.id,kind:a.kind,door:a.door,x:a.x,z:a.z,n:n.inside.length});continue}}}a.vx*=.8,a.vz*=.8;continue}r&&([u,p]=gc(a.x,a.z,u,p,a.r));let f=u-a.x,m=p-a.z,x=It(f,m),d=!r&&a.state==="go"&&!a.pre&&(x<.6||It(a.x-xi(a.door).x,a.z-xi(a.door).z)<xi(a.door).w/2+a.r+.6),g=r&&a.role==="jam"&&a.state==="go"&&It(a.x-a.tx,a.z-a.tz)<.7;if(d||g){if(a.state="mischief",a.st=0,a.breakT=0,g)n.jam.add(a.bank),a.face=Math.atan2(un[a.bank].z-a.z,0);else{let S=xi(a.door);a.face=Math.atan2(-S.nz,-S.nx)}n.ev.push({t:"arrive",id:a.id,kind:a.kind,door:a.door});continue}let b=x>0?f/x*c:0,_=x>0?m/x*c:0;x<2&&!(r&&a.role==="chase")&&(b*=Math.max(.4,x/2),_*=Math.max(.4,x/2));for(let S of n.foes){if(S===a||S.state==="pop")continue;let w=a.x-S.x,I=a.z-S.z,k=It(w,I),v=a.r+S.r;if(k<v&&k>1e-4){let T=(v-k)/v*3;b+=w/k*T,_+=I/k*T}}let M=a.kind==="cop"||a.kind==="sarge"?4:7;a.vx+=(b-a.vx)*Math.min(1,yt*M),a.vz+=(_-a.vz)*Math.min(1,yt*M),a.x+=a.vx*yt,a.z+=a.vz*yt,r?gr(a,a.r*.8):ki(a,a.r*.8);let A=It(u-a.x,p-a.z);if(a.wx0==null&&(a.wd=0,a.wx0=a.x,a.wz0=a.z,a.wg0=A),a.wg0==null&&(a.wg0=A),a.wd+=yt,a.wd>2.5){let S=It(a.x-a.wx0,a.z-a.wz0),w=a.wg0-A;if(S<1.5&&w<1&&a.state==="go"&&A>1.2)if(r)a.role==="jam"?vc(n,a):(a.tx=(n.R()*2-1)*12,a.tz=(n.R()*2-1)*7);else if(It(a.x,a.z)<20){let I=Math.atan2(Math.max(.3,a.z),a.x)+(n.R()-.5)*.6,k=12+n.R()*6;a.pre=!0,a.px=Math.cos(I)*k,a.pz=Math.max(7,Math.sin(I)*k)}else a.pre=!1;a.wd=0,a.wx0=a.x,a.wz0=a.z,a.wg0=null}if(r&&a.role==="chase"&&a.bumpCd<=0&&a.kind!=="cop"&&h<a.r+.75){a.bumpCd=1.4,t.stopT=Math.max(t.stopT,.35),t.slowT=.9,t.slowK=.6,t.why="bump",n.casino-=1.2*i,n.casinoHitT=.3;let S=(a.x-t.x)/(h||1),w=(a.z-t.z)/(h||1);a.vx=S*7,a.vz=w*7,n.ev.push({t:"bump",x:t.x,z:t.z})}if(It(a.vx,a.vz)>.3){let w=Math.atan2(a.vz,a.vx)-a.face;w=Math.atan2(Math.sin(w),Math.cos(w)),a.face+=w*Math.min(1,yt*8)}}}function Ef(n){let t=n.tony;for(let e of n.shots){e.t+=yt;let i=Math.min(1,e.t/e.dur);if(e.x=e.sx+(e.tx-e.sx)*i,e.z=e.sz+(e.tz-e.sz)*i,e.y=Math.sin(i*Math.PI)*(e.k==="bottle"?3:1.2)+1,e.k==="lasso"&&It(e.x-t.x,e.z-t.z)<1.25&&t.slowT<.5){e.dead=!0,t.slowT=1.4,t.slowK=.45,t.why="lasso",n.ev.push({t:"lassoed",x:t.x,z:t.z});continue}i>=1&&(e.dead=!0,e.k==="bottle"&&(n.clouds.push({x:e.tx,z:e.tz,r:2.3,t:4}),n.ev.push({t:"fizz",x:e.tx,z:e.tz})))}n.shots=n.shots.filter(e=>!e.dead)}function Tf(n){for(let t of n.clouds)t.t-=yt;n.clouds=n.clouds.filter(t=>t.t>0)}function Af(n){let t=n.herd;if(!t)return;t.d+=26*yt;let e=-t.uz,i=t.ux;for(let s of t.buffalo){let r=t.d-s.back;if(s.x=t.ox+t.ux*r+e*s.side,s.z=t.oz+t.uz*r+i*s.side,s.on=r>0&&r<92,!!s.on)for(let o of n.foes)t.hit.has(o.id)||o.state==="pop"||o.state==="bounce"||o.state==="tangled"||o.spawnT>0||It(o.x-s.x,o.z-s.z)<1.6+o.r&&(t.hit.add(o.id),ge[o.kind].boss?(no(n,o,12,"stampede"),o.stunT=1.5):(o.state="bounce",o.st=0,o.bank!=null&&n.jam.delete(o.bank),n.ev.push({t:"bounce",id:o.id,x:o.x,z:o.z})))}t.d>100&&(n.herd=null)}function Rf(n){let t=n.tony,e=n.mode==="in";for(let i of n.drops)if(i.t-=yt,It(i.x-t.x,i.z-t.z)<1.5){if(i.kind==="chips"){if(e)n.casino=Math.min(Tn,n.casino+1.5),n.score+=50,n.stats.delivered++,n.ev.push({t:"deliver",n:1,heal:1.5,x:t.x,z:t.z});else{if(t.carry>=Hi)continue;t.carry++}n.stats.chips++}else i.kind==="bola"?t.bola=Math.min(5,t.bola+1):i.kind==="triple"?t.triple=10:i.kind==="rapid"?t.rapid=10:i.kind==="shoe"&&(t.shoe=10);i.dead=!0,n.ev.push({t:"pick",kind:i.kind,x:i.x,z:i.z})}n.drops=n.drops.filter(i=>!i.dead&&i.t>0)}function Mc(n=1){let t=0,e=null,i=0;return s=>{let r=s.tony,o=s.mode==="in",a=s.foes.filter(S=>(S.state==="go"||S.state==="mischief"||S.state==="chase"||S.state==="ride")&&!(S.spawnT>0)),l=null,c=1e9;for(let S of a){let w=It(S.x-r.x,S.z-r.z),I;if(o)I=w-(S.state==="mischief"?4:0)-(S.role==="chase"&&w<5?6:0);else{let k=xi(S.door);I=It(S.x-k.x,S.z-k.z)*1+w*.6-(S.state==="mischief"?8+S.breakT*2:0)-(ge[S.kind].boss?3:0)}I<c&&(c=I,l=S)}n<1&&(i-=yt,e&&(e.state==="pop"||e.state==="gone"||e.state==="tangled"||e.state==="bounce")&&(e=null),(!e||i<=0)&&(e=l,i=.4+(1-n)*1.6),l=e);let h=0,u=o?6:9,p=s.drops;if(!o&&(r.carry>=3||r.carry>0&&s.casino<70)){let S=1e9;for(let w of rn){let I=It(w.x-r.x,w.z-r.z);I<S&&(S=I,h=w.x+w.nx*1.5,u=w.z+w.nz*1.5)}}else{let S=null,w=8*n;for(let I of p){let k=It(I.x-r.x,I.z-r.z);k<w&&(I.kind!=="chips"||o||r.carry<Hi)&&(w=k,S=I)}if(S)h=S.x,u=S.z;else if(l){let I=o?l.state==="mischief"?1.7:5:7,k=r.x-l.x,v=r.z-l.z,T=It(k,v)||1;if(k/=T,v/=T,o&&l.state==="mischief"&&l.bank!=null&&(k=0,v=Math.sign(l.z-un[l.bank].z)||1),!o){let U=xi(l.door);k=k*.4+U.nx*.6,v=v*.4+U.nz*.6;let H=It(k,v)||1;k/=H,v/=H}if(h=l.x+k*I,u=l.z+v*I,o)h=Bi(h,-Se.hx+1,Se.hx-1),u=Bi(u,-Se.hz+1,Se.hz-1),Is(h,u,1)&&(u+=u>Is(h,u,1).z?1.8:-1.8);else{let U=It(h,u);U>Re-1&&(h*=(Re-1)/U,u*=(Re-1)/U);let H={x:h,z:u};ki(H,2),h=H.x,u=H.z}}else t+=yt*.3,h=Math.cos(t)*(o?6:10),u=o?6:12+Math.sin(t)*5}o&&([h,u]=gc(r.x,r.z,h,u,.6));let f=h-r.x,m=u-r.z;for(let S of s.clouds){let w=r.x-S.x,I=r.z-S.z,k=It(w,I);k<S.r+1.5&&(f+=w/(k||1)*6,m+=I/(k||1)*6)}if(!o)for(let S of _r){let w=r.x-S.x,I=r.z-S.z,k=It(w,I);if(k<S.r+1.8){let v=Math.sign(w*m-I*f)||1;f+=w/k*3-I/k*3*v,m+=I/k*3+w/k*3*v}}if(o)for(let S of a){let w=r.x-S.x,I=r.z-S.z,k=It(w,I);S.role==="chase"&&k<3&&(f+=w/(k||1)*5*n,m+=I/(k||1)*5*n)}let x=It(f,m);x>1?(f/=x,m/=x):x<.3&&(f=0,m=0);let d=0,g=0,b=!1;if(l){let S=l.x+l.vx*.2-r.x,w=l.z+l.vz*.2-r.z,I=It(S,w);if(I<19&&(d=S/I,g=w/I,b=!0,n<1)){let k=(1-n)*.5*Math.sin(s.t*3.1),v=Math.atan2(g,d)+k;d=Math.cos(v),g=Math.sin(v)}}let _=0;if(l)for(let S of a)It(S.x-l.x,S.z-l.z)<4&&_++;let M=b&&_>=3&&r.bola>0&&It(l.x-r.x,l.z-r.z)<12,A=r.meter>=1&&a.length>=5;return{mx:f,mz:m,ax:d,az:g,aim:b,bola:M,stampede:A}}}var Cf=0,bc=1,Pf=2;var tu=1,Nl=2,Hn=3,ui=0,Xe=1,mn=2,oi=0,li=1,Jr=2,Sc=3,wc=4,If=5,Ei=100,Lf=101,Df=102,Ec=103,Tc=104,Uf=200,Nf=201,zf=202,Of=203,Vo=204,Wo=205,Ff=206,kf=207,Bf=208,Hf=209,Vf=210,Wf=211,Gf=212,Xf=213,qf=214,Yf=0,$f=1,Zf=2,Kr=3,Jf=4,Kf=5,jf=6,Qf=7,zl=0,td=1,ed=2,ci=0,nd=1,id=2,sd=3,Ol=4,rd=5,ad=6,od=7;var eu=300,ds=301,ps=302,Go=303,Xo=304,Da=306,qn=1e3,gn=1001,qo=1002,Ve=1003,Ac=1004;var Ds=1005;var Ge=1006,io=1007;var Ai=1008;var hi=1009,ld=1010,cd=1011,Fl=1012,nu=1013,ai=1014,Wn=1015,Xs=1016,iu=1017,su=1018,Ci=1020,hd=1021,xn=1023,ud=1024,fd=1025,Pi=1026,ms=1027,dd=1028,ru=1029,pd=1030,au=1031,ou=1033,so=33776,ro=33777,ao=33778,oo=33779,Rc=35840,Cc=35841,Pc=35842,Ic=35843,lu=36196,Lc=37492,Dc=37496,Uc=37808,Nc=37809,zc=37810,Oc=37811,Fc=37812,kc=37813,Bc=37814,Hc=37815,Vc=37816,Wc=37817,Gc=37818,Xc=37819,qc=37820,Yc=37821,lo=36492,$c=36494,Zc=36495,md=36283,Jc=36284,Kc=36285,jc=36286;var jr=2300,Qr=2301,co=2302,Qc=2400,th=2401,eh=2402;var gd=3200,xd=3201,cu=0,_d=1,ri="",on="srgb",di="srgb-linear",kl="display-p3",Ua="display-p3-linear",ta="linear",ce="srgb",ea="rec709",na="p3";var Vi=7680;var nh=519,vd=512,yd=513,Md=514,hu=515,bd=516,Sd=517,wd=518,Ed=519,Yo=35044;var ih="300 es",$o=1035,Gn=2e3,ia=2001,fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ho=Math.PI/180,Zo=180/Math.PI;function Xn(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]).toLowerCase()}function Oe(n,t,e){return Math.max(t,Math.min(e,n))}function Td(n,t){return(n%t+t)%t}function uo(n,t,e){return(1-e)*n+e*t}function sh(n){return(n&n-1)===0&&n!==0}function Jo(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Rn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var st=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],p=i[2],f=i[5],m=i[8],x=s[0],d=s[3],g=s[6],b=s[1],_=s[4],M=s[7],A=s[2],S=s[5],w=s[8];return r[0]=o*x+a*b+l*A,r[3]=o*d+a*_+l*S,r[6]=o*g+a*M+l*w,r[1]=c*x+h*b+u*A,r[4]=c*d+h*_+u*S,r[7]=c*g+h*M+u*w,r[2]=p*x+f*b+m*A,r[5]=p*d+f*_+m*S,r[8]=p*g+f*M+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,m=e*u+i*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fo.makeScale(t,e)),this}rotate(t){return this.premultiply(fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fo=new Xt;function uu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function sa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ad(){let n=sa("canvas");return n.style.display="block",n}var rh={};function fu(n){n in rh||(rh[n]=!0,console.warn(n))}var ah=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),oh=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),yr={[di]:{transfer:ta,primaries:ea,toReference:n=>n,fromReference:n=>n},[on]:{transfer:ce,primaries:ea,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ua]:{transfer:ta,primaries:na,toReference:n=>n.applyMatrix3(oh),fromReference:n=>n.applyMatrix3(ah)},[kl]:{transfer:ce,primaries:na,toReference:n=>n.convertSRGBToLinear().applyMatrix3(oh),fromReference:n=>n.applyMatrix3(ah).convertLinearToSRGB()}},Rd=new Set([di,Ua]),ne={enabled:!0,_workingColorSpace:di,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Rd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=yr[t].toReference,s=yr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return yr[n].primaries},getTransfer:function(n){return n===ri?ta:yr[n].transfer}};function us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wi,ra=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=sa("canvas")),Wi.width=t.width,Wi.height=t.height;let i=Wi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=sa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(us(e[i]/255)*255):e[i]=us(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cd=0,aa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mo(s[o].image)):r.push(mo(s[o]))}else r=mo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function mo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ra.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pd=0,Qe=class n extends fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=gn,s=gn,r=Ge,o=Ai,a=xn,l=hi,c=n.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=Xn(),this.name="",this.source=new aa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=eu;Qe.DEFAULT_ANISOTROPY=1;var Pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],m=l[9],x=l[2],d=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(m+d)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,M=(f+1)/2,A=(g+1)/2,S=(h+p)/4,w=(u+x)/4,I=(m+d)/4;return _>M&&_>A?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=w/i):M>A?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=S/s,r=I/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=w/r,s=I/r),this.set(i,s,r,e),this}let b=Math.sqrt((d-m)*(d-m)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(d-m)/b,this.y=(u-x)/b,this.z=(p-h)/b,this.w=Math.acos((c+f+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends fi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new Qe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new aa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Ko{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},oa=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jo=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],p=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==p||c!==f||h!==m){let d=1-a,g=l*p+c*f+h*m+u*x,b=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let A=Math.sqrt(_),S=Math.atan2(A,g*b);d=Math.sin(d*S)/A,a=Math.sin(a*S)/A}let M=a*b;if(l=l*d+p*M,c=c*d+f*M,h=h*d+m*M,u=u*d+x*M,d===1-a){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],p=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*p,t[e+1]=l*m+h*p+c*u-a*f,t[e+2]=c*m+h*f+a*p-l*u,t[e+3]=h*m-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),p=l(i/2),f=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"YXZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"ZXY":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"ZYX":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"YZX":this._x=p*h*u+c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u-p*f*m;break;case"XZY":this._x=p*h*u-c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=i+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=i*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return go.copy(this).projectOnVector(t),this.sub(go)}reflect(t){return this.sub(go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},go=new z,lh=new ln,Ii=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fn):fn.fromBufferAttribute(r,o),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mr.copy(i.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),br.subVectors(this.max,Us),Gi.subVectors(t.a,Us),Xi.subVectors(t.b,Us),qi.subVectors(t.c,Us),Qn.subVectors(Xi,Gi),ti.subVectors(qi,Xi),_i.subVectors(Gi,qi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-_i.z,_i.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,_i.z,0,-_i.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-_i.y,_i.x,0];return!xo(e,Gi,Xi,qi,br)||(e=[1,0,0,0,1,0,0,0,1],!xo(e,Gi,Xi,qi,br))?!1:(Sr.crossVectors(Qn,ti),e=[Sr.x,Sr.y,Sr.z],xo(e,Gi,Xi,qi,br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},zn=[new z,new z,new z,new z,new z,new z,new z,new z],fn=new z,Mr=new Ii,Gi=new z,Xi=new z,qi=new z,Qn=new z,ti=new z,_i=new z,Us=new z,br=new z,Sr=new z,vi=new z;function xo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){vi.fromArray(n,r);let a=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),l=t.dot(vi),c=e.dot(vi),h=i.dot(vi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Id=new Ii,Ns=new z,_o=new z,gs=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Id.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ns,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(_o)),this.expandByPoint(Ns.copy(t.center).sub(_o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},On=new z,vo=new z,wr=new z,ei=new z,yo=new z,Er=new z,Mo=new z,la=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vo.copy(t).add(e).multiplyScalar(.5),wr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(vo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wr),a=ei.dot(this.direction),l=-ei.dot(wr),c=ei.lengthSq(),h=Math.abs(1-o*o),u,p,f,m;if(h>0)if(u=o*l-a,p=o*a-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let x=1/h;u*=x,p*=x,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(vo).addScaledVector(wr,p),f}intersectSphere(t,e){On.subVectors(t.center,this.origin);let i=On.dot(this.direction),s=On.dot(On)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,i,s,r){yo.subVectors(e,t),Er.subVectors(i,t),Mo.crossVectors(yo,Er);let o=this.direction.dot(Mo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ei.subVectors(this.origin,t);let l=a*this.direction.dot(Er.crossVectors(ei,Er));if(l<0)return null;let c=a*this.direction.dot(yo.cross(ei));if(c<0||l+c>o)return null;let h=-a*ei.dot(Mo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,p,f,m,x,d){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,p,f,m,x,d)}set(t,e,i,s,r,o,a,l,c,h,u,p,f,m,x,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=f,g[7]=m,g[11]=x,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Yi.setFromMatrixColumn(t,0).length(),r=1/Yi.setFromMatrixColumn(t,1).length(),o=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,m=c*h,x=c*u;e[0]=p+x*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,m=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,f=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ld,t,Dd)}lookAt(t,e,i){let s=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),ni.crossVectors(i,Ke),ni.lengthSq()===0&&(Math.abs(i.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),ni.crossVectors(i,Ke)),ni.normalize(),Tr.crossVectors(Ke,ni),s[0]=ni.x,s[4]=Tr.x,s[8]=Ke.x,s[1]=ni.y,s[5]=Tr.y,s[9]=Ke.y,s[2]=ni.z,s[6]=Tr.z,s[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],p=i[9],f=i[13],m=i[2],x=i[6],d=i[10],g=i[14],b=i[3],_=i[7],M=i[11],A=i[15],S=s[0],w=s[4],I=s[8],k=s[12],v=s[1],T=s[5],U=s[9],H=s[13],P=s[2],D=s[6],C=s[10],N=s[14],O=s[3],V=s[7],j=s[11],Q=s[15];return r[0]=o*S+a*v+l*P+c*O,r[4]=o*w+a*T+l*D+c*V,r[8]=o*I+a*U+l*C+c*j,r[12]=o*k+a*H+l*N+c*Q,r[1]=h*S+u*v+p*P+f*O,r[5]=h*w+u*T+p*D+f*V,r[9]=h*I+u*U+p*C+f*j,r[13]=h*k+u*H+p*N+f*Q,r[2]=m*S+x*v+d*P+g*O,r[6]=m*w+x*T+d*D+g*V,r[10]=m*I+x*U+d*C+g*j,r[14]=m*k+x*H+d*N+g*Q,r[3]=b*S+_*v+M*P+A*O,r[7]=b*w+_*T+M*D+A*V,r[11]=b*I+_*U+M*C+A*j,r[15]=b*k+_*H+M*N+A*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],m=t[3],x=t[7],d=t[11],g=t[15];return m*(+r*l*u-s*c*u-r*a*p+i*c*p+s*a*f-i*l*f)+x*(+e*l*f-e*c*p+r*o*p-s*o*f+s*c*h-r*l*h)+d*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+g*(-s*a*h-e*l*u+e*a*p+s*o*u-i*o*p+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],m=t[12],x=t[13],d=t[14],g=t[15],b=u*d*c-x*p*c+x*l*f-a*d*f-u*l*g+a*p*g,_=m*p*c-h*d*c-m*l*f+o*d*f+h*l*g-o*p*g,M=h*x*c-m*u*c+m*a*f-o*x*f-h*a*g+o*u*g,A=m*u*l-h*x*l-m*a*p+o*x*p+h*a*d-o*u*d,S=e*b+i*_+s*M+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/S;return t[0]=b*w,t[1]=(x*p*r-u*d*r-x*s*f+i*d*f+u*s*g-i*p*g)*w,t[2]=(a*d*r-x*l*r+x*s*c-i*d*c-a*s*g+i*l*g)*w,t[3]=(u*l*r-a*p*r-u*s*c+i*p*c+a*s*f-i*l*f)*w,t[4]=_*w,t[5]=(h*d*r-m*p*r+m*s*f-e*d*f-h*s*g+e*p*g)*w,t[6]=(m*l*r-o*d*r-m*s*c+e*d*c+o*s*g-e*l*g)*w,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*f+e*l*f)*w,t[8]=M*w,t[9]=(m*u*r-h*x*r-m*i*f+e*x*f+h*i*g-e*u*g)*w,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*g+e*a*g)*w,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*w,t[12]=A*w,t[13]=(h*x*s-m*u*s+m*i*p-e*x*p-h*i*d+e*u*d)*w,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*d-e*a*d)*w,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*p+e*a*p)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,m=r*u,x=o*h,d=o*u,g=a*u,b=l*c,_=l*h,M=l*u,A=i.x,S=i.y,w=i.z;return s[0]=(1-(x+g))*A,s[1]=(f+M)*A,s[2]=(m-_)*A,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(p+g))*S,s[6]=(d+b)*S,s[7]=0,s[8]=(m+_)*w,s[9]=(d-b)*w,s[10]=(1-(p+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Yi.set(s[0],s[1],s[2]).length(),o=Yi.set(s[4],s[5],s[6]).length(),a=Yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);let c=1/r,h=1/o,u=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Gn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),f,m;if(a===Gn)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ia)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Gn){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),p=(e+t)*c,f=(i+s)*h,m,x;if(a===Gn)m=(o+r)*u,x=-2*u;else if(a===ia)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Yi=new z,dn=new se,Ld=new z(0,0,0),Dd=new z(1,1,1),ni=new z,Tr=new z,Ke=new z,ch=new se,hh=new ln,qe=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ch,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hh.setFromEuler(this),this.setFromQuaternion(hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ud=0,uh=new z,$i=new ln,Fn=new se,Ar=new z,zs=new z,Nd=new z,zd=new ln,fh=new z(1,0,0),dh=new z(0,1,0),ph=new z(0,0,1),Od={type:"added"},Fd={type:"removed"},bo={type:"childadded",child:null},So={type:"childremoved",child:null},De=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new qe,i=new ln,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new Xt}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(ph,t)}translateOnAxis(t,e){return uh.copy(t).applyQuaternion(this.quaternion),this.position.add(uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(ph,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ar.copy(t):Ar.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(zs,Ar,this.up):Fn.lookAt(Ar,zs,this.up),this.quaternion.setFromRotationMatrix(Fn),s&&(Fn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Fn),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Od),bo.child=t,this.dispatchEvent(bo),bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fd),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Nd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};De.DEFAULT_UP=new z(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new z,kn=new z,wo=new z,Bn=new z,Zi=new z,Ji=new z,mh=new z,Eo=new z,To=new z,Ao=new z,Ri=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){pn.subVectors(s,e),kn.subVectors(i,e),wo.subVectors(t,e);let o=pn.dot(pn),a=pn.dot(kn),l=pn.dot(wo),c=kn.dot(kn),h=kn.dot(wo),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,m=(o*h-a*l)*p;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(o,Bn.y),l.addScaledVector(a,Bn.z),l)}static isFrontFacing(t,e,i,s){return pn.subVectors(i,e),kn.subVectors(t,e),pn.cross(kn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),pn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Zi.subVectors(s,i),Ji.subVectors(r,i),Eo.subVectors(t,i);let l=Zi.dot(Eo),c=Ji.dot(Eo);if(l<=0&&c<=0)return e.copy(i);To.subVectors(t,s);let h=Zi.dot(To),u=Ji.dot(To);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Zi,o);Ao.subVectors(t,r);let f=Zi.dot(Ao),m=Ji.dot(Ao);if(m>=0&&f<=m)return e.copy(r);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Ji,a);let d=h*m-f*u;if(d<=0&&u-h>=0&&f-m>=0)return mh.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(mh,a);let g=1/(d+x+p);return o=x*g,a=p*g,e.copy(i).addScaledVector(Zi,o).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Ro(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ut=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Td(t,1),e=Oe(e,0,1),i=Oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ro(o,r,t+1/3),this.g=Ro(o,r,t),this.b=Ro(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let i=du[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=po(t.r),this.g=po(t.g),this.b=po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return ne.fromWorkingColorSpace(ze.copy(this),t),Math.round(Oe(ze.r*255,0,255))*65536+Math.round(Oe(ze.g*255,0,255))*256+Math.round(Oe(ze.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(ze.copy(this),e);let i=ze.r,s=ze.g,r=ze.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=on){ne.fromWorkingColorSpace(ze.copy(this),t);let e=ze.r,i=ze.g,s=ze.b;return t!==on?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Rr);let i=uo(ii.h,Rr.h,e),s=uo(ii.s,Rr.s,e),r=uo(ii.l,Rr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ze=new Ut;Ut.NAMES=du;var kd=0,$n=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=li,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Wo,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==li&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vo&&(i.blendSrc=this.blendSrc),this.blendDst!==Wo&&(i.blendDst=this.blendDst),this.blendEquation!==Ei&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ye=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new z,Cr=new st,ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Yo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return fu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yo&&(t.usage=this.usage),t}};var ha=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ua=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var re=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},Bd=0,an=new se,Co=new De,Ki=new z,je=new Ii,Os=new Ii,Ce=new z,we=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?ua:ha)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Xt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,i){return an.makeTranslation(t,e,i),this.applyMatrix4(an),this}scale(t,e,i){return an.makeScale(t,e,i),this.applyMatrix4(an),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new re(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(je.min,Os.min),je.expandByPoint(Ce),Ce.addVectors(je.max,Os.max),je.expandByPoint(Ce)):(je.expandByPoint(Os.min),je.expandByPoint(Os.max))}je.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ce.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(t,c),Ce.add(Ki)),s=Math.max(s,i.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;let c=new z,h=new z,u=new z,p=new st,f=new st,m=new st,x=new z,d=new z;function g(I,k,v){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,k),u.fromBufferAttribute(i,v),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(p),m.sub(p);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),d.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),a[I].add(x),a[k].add(x),a[v].add(x),l[I].add(d),l[k].add(d),l[v].add(d))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,k=b.length;I<k;++I){let v=b[I],T=v.start,U=v.count;for(let H=T,P=T+U;H<P;H+=3)g(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new z,M=new z,A=new z,S=new z;function w(I){A.fromBufferAttribute(s,I),S.copy(A);let k=a[I];_.copy(k),_.sub(A.multiplyScalar(A.dot(k))).normalize(),M.crossVectors(S,k);let T=M.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,T)}for(let I=0,k=b.length;I<k;++I){let v=b[I],T=v.start,U=v.count;for(let H=T,P=T+U;H<P;H+=3)w(t.getX(H+0)),w(t.getX(H+1)),w(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let p=0,f=t.count;p<f;p+=3){let m=t.getX(p+0),x=t.getX(p+1),d=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,d),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,m=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)p[m++]=c[f++]}return new ve(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gh=new se,yi=new la,Pr=new gs,xh=new z,ji=new z,Qi=new z,ts=new z,Po=new z,Ir=new z,Lr=new st,Dr=new st,Ur=new st,_h=new z,vh=new z,yh=new z,Nr=new z,zr=new z,kt=class extends De{constructor(t=new we,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ir.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Po.fromBufferAttribute(u,t),o?Ir.addScaledVector(Po,h):Ir.addScaledVector(Po.sub(e),h))}e.add(Ir)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pr.copy(i.boundingSphere),Pr.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(Pr.containsPoint(yi.origin)===!1&&(yi.intersectSphere(Pr,xh)===null||yi.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),yi.copy(t.ray).applyMatrix4(gh),!(i.boundingBox!==null&&yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=p.length;m<x;m++){let d=p[m],g=o[d.materialIndex],b=Math.max(d.start,f.start),_=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let M=b,A=_;M<A;M+=3){let S=a.getX(M),w=a.getX(M+1),I=a.getX(M+2);s=Or(this,g,t,i,c,h,u,S,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let d=m,g=x;d<g;d+=3){let b=a.getX(d),_=a.getX(d+1),M=a.getX(d+2);s=Or(this,o,t,i,c,h,u,b,_,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=p.length;m<x;m++){let d=p[m],g=o[d.materialIndex],b=Math.max(d.start,f.start),_=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let M=b,A=_;M<A;M+=3){let S=M,w=M+1,I=M+2;s=Or(this,g,t,i,c,h,u,S,w,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let d=m,g=x;d<g;d+=3){let b=d,_=d+1,M=d+2;s=Or(this,o,t,i,c,h,u,b,_,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Hd(n,t,e,i,s,r,o,a){let l;if(t.side===Xe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ui,a),l===null)return null;zr.copy(a),zr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(zr);return c<e.near||c>e.far?null:{distance:c,point:zr.clone(),object:n}}function Or(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ji),n.getVertexPosition(l,Qi),n.getVertexPosition(c,ts);let h=Hd(n,t,e,i,ji,Qi,ts,Nr);if(h){s&&(Lr.fromBufferAttribute(s,a),Dr.fromBufferAttribute(s,l),Ur.fromBufferAttribute(s,c),h.uv=Ri.getInterpolation(Nr,ji,Qi,ts,Lr,Dr,Ur,new st)),r&&(Lr.fromBufferAttribute(r,a),Dr.fromBufferAttribute(r,l),Ur.fromBufferAttribute(r,c),h.uv1=Ri.getInterpolation(Nr,ji,Qi,ts,Lr,Dr,Ur,new st)),o&&(_h.fromBufferAttribute(o,a),vh.fromBufferAttribute(o,l),yh.fromBufferAttribute(o,c),h.normal=Ri.getInterpolation(Nr,ji,Qi,ts,_h,vh,yh,new z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new z,materialIndex:0};Ri.getNormal(ji,Qi,ts,u.normal),h.face=u}return h}var _n=class n extends we{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function m(x,d,g,b,_,M,A,S,w,I,k){let v=M/w,T=A/I,U=M/2,H=A/2,P=S/2,D=w+1,C=I+1,N=0,O=0,V=new z;for(let j=0;j<C;j++){let Q=j*T-H;for(let rt=0;rt<D;rt++){let Ct=rt*v-U;V[x]=Ct*b,V[d]=Q*_,V[g]=P,c.push(V.x,V.y,V.z),V[x]=0,V[d]=0,V[g]=S>0?1:-1,h.push(V.x,V.y,V.z),u.push(rt/w),u.push(1-j/I),N+=1}}for(let j=0;j<I;j++)for(let Q=0;Q<w;Q++){let rt=p+Q+D*j,Ct=p+Q+D*(j+1),G=p+(Q+1)+D*(j+1),nt=p+(Q+1)+D*j;l.push(rt,Ct,nt),l.push(Ct,G,nt),O+=6}a.addGroup(f,O,k),f+=O,p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function He(n){let t={};for(let e=0;e<n.length;e++){let i=xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Vd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pu(n){return n.getRenderTarget()===null?n.outputColorSpace:ne.workingColorSpace}var Wd={clone:xs,merge:He},Gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cn=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},fa=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new z,Mh=new st,bh=new st,We=class extends fa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Mh,bh),e.subVectors(bh,Mh)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ho*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},es=-90,ns=1,Qo=class extends De{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(es,ns,t,e);s.layers=this.layers,this.add(s);let r=new We(es,ns,t,e);r.layers=this.layers,this.add(r);let o=new We(es,ns,t,e);o.layers=this.layers,this.add(o);let a=new We(es,ns,t,e);a.layers=this.layers,this.add(a);let l=new We(es,ns,t,e);l.layers=this.layers,this.add(l);let c=new We(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},da=class extends Qe{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tl=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new da(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new _n(5,5,5),r=new Cn({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xe,blending:oi});r.uniforms.tEquirect.value=e;let o=new kt(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Ge),new Qo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Io=new z,qd=new z,Yd=new Xt,Vn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Io.subVectors(i,e).cross(qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Io),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Yd.getNormalMatrix(t),s=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new gs,Fr=new z,qs=class{constructor(t=new Vn,e=new Vn,i=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gn){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],p=s[7],f=s[8],m=s[9],x=s[10],d=s[11],g=s[12],b=s[13],_=s[14],M=s[15];if(i[0].setComponents(l-r,p-c,d-f,M-g).normalize(),i[1].setComponents(l+r,p+c,d+f,M+g).normalize(),i[2].setComponents(l+o,p+h,d+m,M+b).normalize(),i[3].setComponents(l-o,p-h,d-m,M-b).normalize(),i[4].setComponents(l-a,p-u,d-x,M-_).normalize(),e===Gn)i[5].setComponents(l+a,p+u,d+x,M+_).normalize();else if(e===ia)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Fr.x=s.normal.x>0?t.max.x:t.min.x,Fr.y=s.normal.y>0?t.max.y:t.min.y,Fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $d(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,p=c.usage,f=u.byteLength,m=n.createBuffer();n.bindBuffer(h,m),n.bufferData(h,u,p),c.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let p=h.array,f=h._updateRange,m=h.updateRanges;if(n.bindBuffer(u,c),f.count===-1&&m.length===0&&n.bufferSubData(u,0,p),m.length!==0){for(let x=0,d=m.length;x<d;x++){let g=m[x];e?n.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count):n.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(u,f.offset*p.BYTES_PER_ELEMENT,p,f.offset,f.count):n.bufferSubData(u,f.offset*p.BYTES_PER_ELEMENT,p.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let p=i.get(c);(!p||p.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var Ye=class n extends we{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],m=[],x=[],d=[];for(let g=0;g<h;g++){let b=g*p-o;for(let _=0;_<c;_++){let M=_*u-r;m.push(M,-b,0),x.push(0,0,1),d.push(_/a),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let _=b+c*g,M=b+c*(g+1),A=b+1+c*(g+1),S=b+1+c*g;f.push(_,M,S),f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Kd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ep=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,lp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,_p=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,vp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Op=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Fp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,$p=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,rm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,um=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
			uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		#endif
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,$m=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,i0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,s0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,h0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,x0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,w0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,A0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:Kd,alphamap_pars_fragment:jd,alphatest_fragment:Qd,alphatest_pars_fragment:tp,aomap_fragment:ep,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:ap,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:fp,clipping_planes_vertex:dp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:xp,common:_p,cube_uv_reflection_fragment:vp,defaultnormal_vertex:yp,displacementmap_pars_vertex:Mp,displacementmap_vertex:bp,emissivemap_fragment:Sp,emissivemap_pars_fragment:wp,colorspace_fragment:Ep,colorspace_pars_fragment:Tp,envmap_fragment:Ap,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Cp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Vp,envmap_vertex:Ip,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Up,fog_pars_fragment:Np,gradientmap_pars_fragment:zp,lightmap_fragment:Op,lightmap_pars_fragment:Fp,lights_lambert_fragment:kp,lights_lambert_pars_fragment:Bp,lights_pars_begin:Hp,lights_toon_fragment:Wp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:$p,lights_fragment_begin:Zp,lights_fragment_maps:Jp,lights_fragment_end:Kp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:tm,logdepthbuf_vertex:em,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:hm,morphtarget_pars_vertex:um,morphtarget_vertex:fm,normal_fragment_begin:dm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:xm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:vm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:bm,opaque_fragment:Sm,packing:wm,premultiplied_alpha_fragment:Em,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Lm,shadowmap_vertex:Dm,shadowmask_pars_fragment:Um,skinbase_vertex:Nm,skinning_pars_vertex:zm,skinning_vertex:Om,skinnormal_vertex:Fm,specularmap_fragment:km,specularmap_pars_fragment:Bm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Vm,transmission_fragment:Wm,transmission_pars_fragment:Gm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:Ym,worldpos_vertex:$m,background_vert:Zm,background_frag:Jm,backgroundCube_vert:Km,backgroundCube_frag:jm,cube_vert:Qm,cube_frag:t0,depth_vert:e0,depth_frag:n0,distanceRGBA_vert:i0,distanceRGBA_frag:s0,equirect_vert:r0,equirect_frag:a0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:h0,meshlambert_vert:u0,meshlambert_frag:f0,meshmatcap_vert:d0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:x0,meshphong_frag:_0,meshphysical_vert:v0,meshphysical_frag:y0,meshtoon_vert:M0,meshtoon_frag:b0,points_vert:S0,points_frag:w0,shadow_vert:E0,shadow_frag:T0,sprite_vert:A0,sprite_frag:R0},ut={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},An={basic:{uniforms:He([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:He([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:He([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:He([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:He([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:He([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:He([ut.points,ut.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:He([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:He([ut.common,ut.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:He([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:He([ut.sprite,ut.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:He([ut.common,ut.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:He([ut.lights,ut.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};An.physical={uniforms:He([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var kr={r:0,b:0,g:0},bi=new qe,C0=new se;function P0(n,t,e,i,s,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function m(d,g){let b=!1,_=g.isScene===!0?g.background:null;_&&_.isTexture&&(_=(g.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,l):_&&_.isColor&&(x(_,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Da)?(h===void 0&&(h=new kt(new _n(1,1,1),new Cn({name:"BackgroundCubeMaterial",uniforms:xs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(g.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(bi)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==ce,(u!==_||p!==_.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,p=_.version,f=n.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new kt(new Ye(2,2),new Cn({name:"BackgroundMaterial",uniforms:xs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==ce,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||p!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,p=_.version,f=n.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function x(d,g){d.getRGB(kr,pu(n)),i.buffers.color.setClear(kr.r,kr.g,kr.b,g,o)}return{getClearColor:function(){return a},setClearColor:function(d,g=1){a.set(d),l=g,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,x(a,l)},render:m}}function I0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=d(null),c=l,h=!1;function u(P,D,C,N,O){let V=!1;if(o){let j=x(N,C,D);c!==j&&(c=j,f(c.object)),V=g(P,N,C,O),V&&b(P,N,C,O)}else{let j=D.wireframe===!0;(c.geometry!==N.id||c.program!==C.id||c.wireframe!==j)&&(c.geometry=N.id,c.program=C.id,c.wireframe=j,V=!0)}O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(V||h)&&(h=!1,I(P,D,C,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function p(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(P){return i.isWebGL2?n.bindVertexArray(P):r.bindVertexArrayOES(P)}function m(P){return i.isWebGL2?n.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,D,C){let N=C.wireframe===!0,O=a[P.id];O===void 0&&(O={},a[P.id]=O);let V=O[D.id];V===void 0&&(V={},O[D.id]=V);let j=V[N];return j===void 0&&(j=d(p()),V[N]=j),j}function d(P){let D=[],C=[],N=[];for(let O=0;O<s;O++)D[O]=0,C[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:C,attributeDivisors:N,object:P,attributes:{},index:null}}function g(P,D,C,N){let O=c.attributes,V=D.attributes,j=0,Q=C.getAttributes();for(let rt in Q)if(Q[rt].location>=0){let G=O[rt],nt=V[rt];if(nt===void 0&&(rt==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),rt==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor)),G===void 0||G.attribute!==nt||nt&&G.data!==nt.data)return!0;j++}return c.attributesNum!==j||c.index!==N}function b(P,D,C,N){let O={},V=D.attributes,j=0,Q=C.getAttributes();for(let rt in Q)if(Q[rt].location>=0){let G=V[rt];G===void 0&&(rt==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),rt==="instanceColor"&&P.instanceColor&&(G=P.instanceColor));let nt={};nt.attribute=G,G&&G.data&&(nt.data=G.data),O[rt]=nt,j++}c.attributes=O,c.attributesNum=j,c.index=N}function _(){let P=c.newAttributes;for(let D=0,C=P.length;D<C;D++)P[D]=0}function M(P){A(P,0)}function A(P,D){let C=c.newAttributes,N=c.enabledAttributes,O=c.attributeDivisors;C[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),O[P]!==D&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,D),O[P]=D)}function S(){let P=c.newAttributes,D=c.enabledAttributes;for(let C=0,N=D.length;C<N;C++)D[C]!==P[C]&&(n.disableVertexAttribArray(C),D[C]=0)}function w(P,D,C,N,O,V,j){j===!0?n.vertexAttribIPointer(P,D,C,O,V):n.vertexAttribPointer(P,D,C,N,O,V)}function I(P,D,C,N){if(i.isWebGL2===!1&&(P.isInstancedMesh||N.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let O=N.attributes,V=C.getAttributes(),j=D.defaultAttributeValues;for(let Q in V){let rt=V[Q];if(rt.location>=0){let Ct=O[Q];if(Ct===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(Ct=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(Ct=P.instanceColor)),Ct!==void 0){let G=Ct.normalized,nt=Ct.itemSize,mt=e.get(Ct);if(mt===void 0)continue;let St=mt.buffer,Mt=mt.type,_t=mt.bytesPerElement,qt=i.isWebGL2===!0&&(Mt===n.INT||Mt===n.UNSIGNED_INT||Ct.gpuType===nu);if(Ct.isInterleavedBufferAttribute){let Rt=Ct.data,L=Rt.stride,lt=Ct.offset;if(Rt.isInstancedInterleavedBuffer){for(let K=0;K<rt.locationSize;K++)A(rt.location+K,Rt.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let K=0;K<rt.locationSize;K++)M(rt.location+K);n.bindBuffer(n.ARRAY_BUFFER,St);for(let K=0;K<rt.locationSize;K++)w(rt.location+K,nt/rt.locationSize,Mt,G,L*_t,(lt+nt/rt.locationSize*K)*_t,qt)}else{if(Ct.isInstancedBufferAttribute){for(let Rt=0;Rt<rt.locationSize;Rt++)A(rt.location+Rt,Ct.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Rt=0;Rt<rt.locationSize;Rt++)M(rt.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let Rt=0;Rt<rt.locationSize;Rt++)w(rt.location+Rt,nt/rt.locationSize,Mt,G,nt*_t,nt/rt.locationSize*Rt*_t,qt)}}else if(j!==void 0){let G=j[Q];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(rt.location,G);break;case 3:n.vertexAttrib3fv(rt.location,G);break;case 4:n.vertexAttrib4fv(rt.location,G);break;default:n.vertexAttrib1fv(rt.location,G)}}}}S()}function k(){U();for(let P in a){let D=a[P];for(let C in D){let N=D[C];for(let O in N)m(N[O].object),delete N[O];delete D[C]}delete a[P]}}function v(P){if(a[P.id]===void 0)return;let D=a[P.id];for(let C in D){let N=D[C];for(let O in N)m(N[O].object),delete N[O];delete D[C]}delete a[P.id]}function T(P){for(let D in a){let C=a[D];if(C[P.id]===void 0)continue;let N=C[P.id];for(let O in N)m(N[O].object),delete N[O];delete C[P.id]}}function U(){H(),h=!0,c!==l&&(c=l,f(c.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:U,resetDefaultState:H,dispose:k,releaseStatesOfGeometry:v,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:M,disableUnusedAttributes:S}}function L0(n,t,e,i){let s=i.isWebGL2,r;function o(h){r=h}function a(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,p){if(p===0)return;let f,m;if(s)f=n,m="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[m](r,h,u,p),e.update(u,r,p)}function c(h,u,p){if(p===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<p;m++)this.render(h[m],u[m]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,p);let m=0;for(let x=0;x<p;x++)m+=u[x];e.update(m,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function D0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),g=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=p>0,M=o||t.has("OES_texture_float"),A=_&&M,S=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:f,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:d,maxVaryings:g,maxFragmentUniforms:b,vertexTextures:_,floatFragmentTextures:M,floatVertexTextures:A,maxSamples:S}}function U0(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Vn,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||i!==0||s;return s=p,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,g=n.get(u);if(!s||m===null||m.length===0||r&&!d)r?h(null):c();else{let b=r?0:i,_=b*4,M=g.clippingState||null;l.value=M,M=h(m,p,_,f);for(let A=0;A!==_;++A)M[A]=e[A];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,p,f,m){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=l.value,m!==!0||d===null){let g=f+x*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(d===null||d.length<g)&&(d=new Float32Array(g));for(let _=0,M=f;_!==x;++_,M+=4)o.copy(u[_]).applyMatrix4(b,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}function N0(n){let t=new WeakMap;function e(o,a){return a===Go?o.mapping=ds:a===Xo&&(o.mapping=ps),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Go||a===Xo)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new tl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var pa=class extends fa{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ls=4,Sh=[.125,.215,.35,.446,.526,.582],Ti=20,Lo=new pa,wh=new Ut,Do=null,Uo=0,No=0,wi=(1+Math.sqrt(5))/2,is=1/wi,Eh=[new z(1,1,1),new z(-1,1,1),new z(1,1,-1),new z(-1,1,-1),new z(0,wi,is),new z(0,wi,-is),new z(is,0,wi),new z(-is,0,wi),new z(wi,is,0),new z(-wi,is,0)],ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Do,Uo,No),t.scissorTest=!1,Br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Do=this._renderer.getRenderTarget(),Uo=this._renderer.getActiveCubeFace(),No=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Xs,format:xn,colorSpace:di,depthBuffer:!1},s=Th(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z0(r)),this._blurMaterial=O0(r,t,e)}return s}_compileMaterial(t){let e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,Lo)}_sceneToCubeUV(t,e,i,s){let a=new We(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(wh),h.toneMapping=ci,h.autoClear=!1;let f=new ye({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),m=new kt(new _n,f),x=!1,d=t.background;d?d.isColor&&(f.color.copy(d),t.background=null,x=!0):(f.color.copy(wh),x=!0);for(let g=0;g<6;g++){let b=g%3;b===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):b===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));let _=this._cubeSize;Br(s,b*_,g>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=d}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Br(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Lo)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Eh[(s-1)%Eh.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new kt(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ti-1),x=r/m,d=isFinite(r)?1+Math.floor(h*x):Ti;d>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ti}`);let g=[],b=0;for(let w=0;w<Ti;++w){let I=w/x,k=Math.exp(-I*I/2);g.push(k),w===0?b+=k:w<d&&(b+=2*k)}for(let w=0;w<g.length;w++)g[w]=g[w]/b;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=g,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=m,p.mipInt.value=_-i;let M=this._sizeLods[s],A=3*M*(s>_-ls?s-_+ls:0),S=4*(this._cubeSize-M);Br(e,A,S,3*M,2*M),l.setRenderTarget(e),l.render(u,Lo)}};function z0(n){let t=[],e=[],i=[],s=n,r=n-ls+1+Sh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ls?l=Sh[o-n+ls-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,d=2,g=1,b=new Float32Array(x*m*f),_=new Float32Array(d*m*f),M=new Float32Array(g*m*f);for(let S=0;S<f;S++){let w=S%3*2/3-1,I=S>2?0:-1,k=[w,I,0,w+2/3,I,0,w+2/3,I+1,0,w,I,0,w+2/3,I+1,0,w,I+1,0];b.set(k,x*m*S),_.set(p,d*m*S);let v=[S,S,S,S,S,S];M.set(v,g*m*S)}let A=new we;A.setAttribute("position",new ve(b,x)),A.setAttribute("uv",new ve(_,d)),A.setAttribute("faceIndex",new ve(M,g)),t.push(A),s>ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Th(n,t,e){let i=new Yn(n,t,e);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Br(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function O0(n,t,e){let i=new Float32Array(Ti),s=new z(0,1,0);return new Cn({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ah(){return new Cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Rh(){return new Cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Bl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function F0(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Go||l===Xo,h=l===ds||l===ps;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=t.get(a);return e===null&&(e=new ma(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),t.set(a,u),u.texture}else{if(t.has(a))return t.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new ma(n));let p=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,p),a.addEventListener("dispose",r),p.texture}else return null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function k0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function B0(n,t,e,i){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);for(let m in p.morphAttributes){let x=p.morphAttributes[m];for(let d=0,g=x.length;d<g;d++)t.remove(x[d])}p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let m in p)t.update(p[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let x=f[m];for(let d=0,g=x.length;d<g;d++)t.update(x[d],n.ARRAY_BUFFER)}}function c(u){let p=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let _=0,M=b.length;_<M;_+=3){let A=b[_+0],S=b[_+1],w=b[_+2];p.push(A,S,S,w,w,A)}}else if(m!==void 0){let b=m.array;x=m.version;for(let _=0,M=b.length/3-1;_<M;_+=3){let A=_+0,S=_+1,w=_+2;p.push(A,S,S,w,w,A)}}else return;let d=new(uu(p)?ua:ha)(p,1);d.version=x;let g=r.get(u);g&&t.remove(g),r.set(u,d)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function H0(n,t,e,i){let s=i.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function h(f,m){n.drawElements(r,m,a,f*l),e.update(m,r,1)}function u(f,m,x){if(x===0)return;let d,g;if(s)d=n,g="drawElementsInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,m,a,f*l,x),e.update(m,r,x)}function p(f,m,x){if(x===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<x;g++)this.render(f[g]/l,m[g]);else{d.multiDrawElementsWEBGL(r,m,0,a,f,0,x);let g=0;for(let b=0;b<x;b++)g+=m[b];e.update(g,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function V0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function W0(n,t){return n[0]-t[0]}function G0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function X0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,o=new Pe,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let p=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==m){let U=function(){v.dispose(),r.delete(h),h.removeEventListener("dispose",U)};x!==void 0&&x.texture.dispose();let d=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),b===!0&&(S=3);let w=h.attributes.position.count*S,I=1;w>t.maxTextureSize&&(I=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let k=new Float32Array(w*I*4*m),v=new oa(k,w,I,m);v.type=Wn,v.needsUpdate=!0;let T=S*4;for(let H=0;H<m;H++){let P=_[H],D=M[H],C=A[H],N=w*I*4*H;for(let O=0;O<P.count;O++){let V=O*T;d===!0&&(o.fromBufferAttribute(P,O),k[N+V+0]=o.x,k[N+V+1]=o.y,k[N+V+2]=o.z,k[N+V+3]=0),g===!0&&(o.fromBufferAttribute(D,O),k[N+V+4]=o.x,k[N+V+5]=o.y,k[N+V+6]=o.z,k[N+V+7]=0),b===!0&&(o.fromBufferAttribute(C,O),k[N+V+8]=o.x,k[N+V+9]=o.y,k[N+V+10]=o.z,k[N+V+11]=C.itemSize===4?o.w:1)}}x={count:m,texture:v,size:new st(w,I)},r.set(h,x),h.addEventListener("dispose",U)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let d=0;for(let b=0;b<p.length;b++)d+=p[b];let g=h.morphTargetsRelative?1:1-d;u.getUniforms().setValue(n,"morphTargetBaseInfluence",g),u.getUniforms().setValue(n,"morphTargetInfluences",p)}u.getUniforms().setValue(n,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",x.size)}else{let f=p===void 0?0:p.length,m=i[h.id];if(m===void 0||m.length!==f){m=[];for(let _=0;_<f;_++)m[_]=[_,0];i[h.id]=m}for(let _=0;_<f;_++){let M=m[_];M[0]=_,M[1]=p[_]}m.sort(G0);for(let _=0;_<8;_++)_<f&&m[_][1]?(a[_][0]=m[_][0],a[_][1]=m[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(W0);let x=h.morphAttributes.position,d=h.morphAttributes.normal,g=0;for(let _=0;_<8;_++){let M=a[_],A=M[0],S=M[1];A!==Number.MAX_SAFE_INTEGER&&S?(x&&h.getAttribute("morphTarget"+_)!==x[A]&&h.setAttribute("morphTarget"+_,x[A]),d&&h.getAttribute("morphNormal"+_)!==d[A]&&h.setAttribute("morphNormal"+_,d[A]),s[_]=S,g+=S):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),d&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),s[_]=0)}let b=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(n,"morphTargetBaseInfluence",b),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function q0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var ga=class extends Qe{constructor(t,e,i,s,r,o,a,l,c,h){if(h=h!==void 0?h:Pi,h!==Pi&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Pi&&(i=ai),i===void 0&&h===ms&&(i=Ci),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gu=new Qe,xu=new ga(1,1);xu.compareFunction=hu;var _u=new oa,vu=new jo,yu=new da,Ch=[],Ph=[],Ih=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function ys(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ee(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Te(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Na(n,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Y0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2fv(this.addr,t),Te(e,t)}}function Z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;n.uniform3fv(this.addr,t),Te(e,t)}}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4fv(this.addr,t),Te(e,t)}}function K0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;Dh.set(i),n.uniformMatrix2fv(this.addr,!1,Dh),Te(e,i)}}function j0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;Lh.set(i),n.uniformMatrix3fv(this.addr,!1,Lh),Te(e,i)}}function Q0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,i))return;Ih.set(i),n.uniformMatrix4fv(this.addr,!1,Ih),Te(e,i)}}function tg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2iv(this.addr,t),Te(e,t)}}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;n.uniform3iv(this.addr,t),Te(e,t)}}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4iv(this.addr,t),Te(e,t)}}function sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2uiv(this.addr,t),Te(e,t)}}function ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;n.uniform3uiv(this.addr,t),Te(e,t)}}function og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4uiv(this.addr,t),Te(e,t)}}function lg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?xu:gu;e.setTexture2D(t||r,s)}function cg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vu,s)}function hg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||yu,s)}function ug(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_u,s)}function fg(n){switch(n){case 5126:return Y0;case 35664:return $0;case 35665:return Z0;case 35666:return J0;case 35674:return K0;case 35675:return j0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function dg(n,t){n.uniform1fv(this.addr,t)}function pg(n,t){let e=ys(t,this.size,2);n.uniform2fv(this.addr,e)}function mg(n,t){let e=ys(t,this.size,3);n.uniform3fv(this.addr,e)}function gg(n,t){let e=ys(t,this.size,4);n.uniform4fv(this.addr,e)}function xg(n,t){let e=ys(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function _g(n,t){let e=ys(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function vg(n,t){let e=ys(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function yg(n,t){n.uniform1iv(this.addr,t)}function Mg(n,t){n.uniform2iv(this.addr,t)}function bg(n,t){n.uniform3iv(this.addr,t)}function Sg(n,t){n.uniform4iv(this.addr,t)}function wg(n,t){n.uniform1uiv(this.addr,t)}function Eg(n,t){n.uniform2uiv(this.addr,t)}function Tg(n,t){n.uniform3uiv(this.addr,t)}function Ag(n,t){n.uniform4uiv(this.addr,t)}function Rg(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||gu,r[o])}function Cg(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vu,r[o])}function Pg(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||yu,r[o])}function Ig(n,t,e){let i=this.cache,s=t.length,r=Na(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),Te(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||_u,r[o])}function Lg(n){switch(n){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return xg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return Mg;case 35668:case 35672:return bg;case 35669:case 35673:return Sg;case 5125:return wg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}var el=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=fg(e.type)}},nl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}},il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},zo=/(\w+)(\])?(\[|\.)?/g;function Uh(n,t){n.seq.push(t),n.map[t.id]=t}function Dg(n,t,e){let i=n.name,s=i.length;for(zo.lastIndex=0;;){let r=zo.exec(i),o=zo.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Uh(e,c===void 0?new el(a,n,t):new nl(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new il(a),Uh(e,u)),e=u}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dg(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Nh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ug=37297,Ng=0;function zg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Og(n){let t=ne.getPrimaries(ne.workingColorSpace),e=ne.getPrimaries(n),i;switch(t===e?i="":t===na&&e===ea?i="LinearDisplayP3ToLinearSRGB":t===ea&&e===na&&(i="LinearSRGBToLinearDisplayP3"),n){case di:case Ua:return[i,"LinearTransferOETF"];case on:case kl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function zh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+zg(n.getShaderSource(t),o)}else return s}function Fg(n,t){let e=Og(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function kg(n,t){let e;switch(t){case nd:e="Linear";break;case id:e="Reinhard";break;case sd:e="OptimizedCineon";break;case Ol:e="ACESFilmic";break;case ad:e="AgX";break;case od:e="Neutral";break;case rd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Bg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cs).join(`
`)}function Hg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function Vg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function cs(n){return n!==""}function Oh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(n){return n.replace(Gg,qg)}var Xg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function qg(n,t){let e=Gt[t];if(e===void 0){let i=Xg.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return sl(e)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(n){return n.replace(Yg,$g)}function $g(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(t+=`precision ${n.precision} sampler3D;
		precision ${n.precision} sampler2DArray;
		precision ${n.precision} sampler2DShadow;
		precision ${n.precision} samplerCubeShadow;
		precision ${n.precision} sampler2DArrayShadow;
		precision ${n.precision} isampler2D;
		precision ${n.precision} isampler3D;
		precision ${n.precision} isamplerCube;
		precision ${n.precision} isampler2DArray;
		precision ${n.precision} usampler2D;
		precision ${n.precision} usampler3D;
		precision ${n.precision} usamplerCube;
		precision ${n.precision} usampler2DArray;
		`),n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Zg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(t="SHADOWMAP_TYPE_VSM"),t}function Jg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kg(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function jg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zl:t="ENVMAP_BLENDING_MULTIPLY";break;case td:t="ENVMAP_BLENDING_MIX";break;case ed:t="ENVMAP_BLENDING_ADD";break}return t}function Qg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function tx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Zg(e),c=Jg(e),h=Kg(e),u=jg(e),p=Qg(e),f=e.isWebGL2?"":Bg(e),m=Hg(e),x=Vg(r),d=s.createProgram(),g,b,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cs).join(`
`),g.length>0&&(g+=`
`),b=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cs).join(`
`),b.length>0&&(b+=`
`)):(g=[Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),b=[f,Bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Gt.tonemapping_pars_fragment:"",e.toneMapping!==ci?kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),o=sl(o),o=Oh(o,e),o=Fh(o,e),a=sl(a),a=Oh(a,e),a=Fh(a,e),o=kh(o),a=kh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[m,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,b=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let M=_+g+o,A=_+b+a,S=Nh(s,s.VERTEX_SHADER,M),w=Nh(s,s.FRAGMENT_SHADER,A);s.attachShader(d,S),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function I(U){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(d).trim(),P=s.getShaderInfoLog(S).trim(),D=s.getShaderInfoLog(w).trim(),C=!0,N=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,S,w);else{let O=zh(s,S,"vertex"),V=zh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+H+`
`+O+`
`+V)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(P===""||D==="")&&(N=!1);N&&(U.diagnostics={runnable:C,programLog:H,vertexShader:{log:P,prefix:g},fragmentShader:{log:D,prefix:b}})}s.deleteShader(S),s.deleteShader(w),k=new fs(s,d),v=Wg(s,d)}let k;this.getUniforms=function(){return k===void 0&&I(this),k};let v;this.getAttributes=function(){return v===void 0&&I(this),v};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(d,Ug)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ng++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=w,this}var ex=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new al(t),e.set(t,i)),i}},al=class{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}};function nx(n,t,e,i,s,r,o){let a=new ca,l=new rl,c=new Set,h=[],u=s.isWebGL2,p=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,T,U,H,P){let D=H.fog,C=P.geometry,N=v.isMeshStandardMaterial?H.environment:null,O=(v.isMeshStandardMaterial?e:t).get(v.envMap||N),V=O&&O.mapping===Da?O.image.height:null,j=x[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,rt=Q!==void 0?Q.length:0,Ct=0;C.morphAttributes.position!==void 0&&(Ct=1),C.morphAttributes.normal!==void 0&&(Ct=2),C.morphAttributes.color!==void 0&&(Ct=3);let G,nt,mt,St;if(j){let ae=An[j];G=ae.vertexShader,nt=ae.fragmentShader}else G=v.vertexShader,nt=v.fragmentShader,l.update(v),mt=l.getVertexShaderID(v),St=l.getFragmentShaderID(v);let Mt=n.getRenderTarget(),_t=P.isInstancedMesh===!0,qt=P.isBatchedMesh===!0,Rt=!!v.map,L=!!v.matcap,lt=!!O,K=!!v.aoMap,at=!!v.lightMap,tt=!!v.bumpMap,vt=!!v.normalMap,gt=!!v.displacementMap,bt=!!v.emissiveMap,$t=!!v.metalnessMap,R=!!v.roughnessMap,y=v.anisotropy>0,Z=v.clearcoat>0,J=v.iridescence>0,it=v.sheen>0,et=v.transmission>0,zt=y&&!!v.anisotropyMap,Lt=Z&&!!v.clearcoatMap,ht=Z&&!!v.clearcoatNormalMap,ft=Z&&!!v.clearcoatRoughnessMap,Ot=J&&!!v.iridescenceMap,ot=J&&!!v.iridescenceThicknessMap,Me=it&&!!v.sheenColorMap,Zt=it&&!!v.sheenRoughnessMap,Pt=!!v.specularMap,wt=!!v.specularColorMap,Et=!!v.specularIntensityMap,jt=et&&!!v.transmissionMap,Bt=et&&!!v.thicknessMap,he=!!v.gradientMap,F=!!v.alphaMap,dt=v.alphaTest>0,q=!!v.alphaHash,ct=!!v.extensions,pt=ci;v.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(pt=n.toneMapping);let Jt={isWebGL2:u,shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:nt,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:St,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:qt,instancing:_t,instancingColor:_t&&P.instanceColor!==null,instancingMorph:_t&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:di,alphaToCoverage:!!v.alphaToCoverage,map:Rt,matcap:L,envMap:lt,envMapMode:lt&&O.mapping,envMapCubeUVHeight:V,aoMap:K,lightMap:at,bumpMap:tt,normalMap:vt,displacementMap:f&&gt,emissiveMap:bt,normalMapObjectSpace:vt&&v.normalMapType===_d,normalMapTangentSpace:vt&&v.normalMapType===cu,metalnessMap:$t,roughnessMap:R,anisotropy:y,anisotropyMap:zt,clearcoat:Z,clearcoatMap:Lt,clearcoatNormalMap:ht,clearcoatRoughnessMap:ft,iridescence:J,iridescenceMap:Ot,iridescenceThicknessMap:ot,sheen:it,sheenColorMap:Me,sheenRoughnessMap:Zt,specularMap:Pt,specularColorMap:wt,specularIntensityMap:Et,transmission:et,transmissionMap:jt,thicknessMap:Bt,gradientMap:he,opaque:v.transparent===!1&&v.blending===li&&v.alphaToCoverage===!1,alphaMap:F,alphaTest:dt,alphaHash:q,combine:v.combine,mapUv:Rt&&d(v.map.channel),aoMapUv:K&&d(v.aoMap.channel),lightMapUv:at&&d(v.lightMap.channel),bumpMapUv:tt&&d(v.bumpMap.channel),normalMapUv:vt&&d(v.normalMap.channel),displacementMapUv:gt&&d(v.displacementMap.channel),emissiveMapUv:bt&&d(v.emissiveMap.channel),metalnessMapUv:$t&&d(v.metalnessMap.channel),roughnessMapUv:R&&d(v.roughnessMap.channel),anisotropyMapUv:zt&&d(v.anisotropyMap.channel),clearcoatMapUv:Lt&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:ht&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&d(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&d(v.sheenRoughnessMap.channel),specularMapUv:Pt&&d(v.specularMap.channel),specularColorMapUv:wt&&d(v.specularColorMap.channel),specularIntensityMapUv:Et&&d(v.specularIntensityMap.channel),transmissionMapUv:jt&&d(v.transmissionMap.channel),thicknessMapUv:Bt&&d(v.thicknessMap.channel),alphaMapUv:F&&d(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(vt||y),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(Rt||F),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:P.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Ct,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:pt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Rt&&v.map.isVideoTexture===!0&&ne.getTransfer(v.map.colorSpace)===ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===mn,flipSided:v.side===Xe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:ct&&v.extensions.derivatives===!0,extensionFragDepth:ct&&v.extensions.fragDepth===!0,extensionDrawBuffers:ct&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ct&&v.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function b(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)T.push(U),T.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(_(T,v),M(T,v),T.push(n.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function _(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapCubeUVHeight),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.morphAttributeCount),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function M(v,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.instancingMorph&&a.enable(4),T.matcap&&a.enable(5),T.envMap&&a.enable(6),T.normalMapObjectSpace&&a.enable(7),T.normalMapTangentSpace&&a.enable(8),T.clearcoat&&a.enable(9),T.iridescence&&a.enable(10),T.alphaTest&&a.enable(11),T.vertexColors&&a.enable(12),T.vertexAlphas&&a.enable(13),T.vertexUv1s&&a.enable(14),T.vertexUv2s&&a.enable(15),T.vertexUv3s&&a.enable(16),T.vertexTangents&&a.enable(17),T.anisotropy&&a.enable(18),T.alphaHash&&a.enable(19),T.batching&&a.enable(20),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.alphaToCoverage&&a.enable(20),v.push(a.mask)}function A(v){let T=x[v.type],U;if(T){let H=An[T];U=Wd.clone(H.uniforms)}else U=v.uniforms;return U}function S(v,T){let U;for(let H=0,P=h.length;H<P;H++){let D=h[H];if(D.cacheKey===T){U=D,++U.usedTimes;break}}return U===void 0&&(U=new tx(n,T,v,r),h.push(U)),U}function w(v){if(--v.usedTimes===0){let T=h.indexOf(v);h[T]=h[h.length-1],h.pop(),v.destroy()}}function I(v){l.remove(v)}function k(){l.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:A,acquireProgram:S,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:k}}function ix(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function sx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,p,f,m,x,d){let g=n[t];return g===void 0?(g={id:u.id,object:u,geometry:p,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:d},n[t]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=f,g.groupOrder=m,g.renderOrder=u.renderOrder,g.z=x,g.group=d),t++,g}function a(u,p,f,m,x,d){let g=o(u,p,f,m,x,d);f.transmission>0?i.push(g):f.transparent===!0?s.push(g):e.push(g)}function l(u,p,f,m,x,d){let g=o(u,p,f,m,x,d);f.transmission>0?i.unshift(g):f.transparent===!0?s.unshift(g):e.unshift(g)}function c(u,p){e.length>1&&e.sort(u||sx),i.length>1&&i.sort(p||Hh),s.length>1&&s.sort(p||Hh)}function h(){for(let u=t,p=n.length;u<p;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function rx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Vh,n.set(i,[o])):s>=r.length?(o=new Vh,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ax(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ut};break;case"SpotLight":e={position:new z,direction:new z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function ox(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var lx=0;function cx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function hx(n,t){let e=new ax,i=ox(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new z);let r=new z,o=new se,a=new se;function l(h,u){let p=0,f=0,m=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let x=0,d=0,g=0,b=0,_=0,M=0,A=0,S=0,w=0,I=0,k=0;h.sort(cx);let v=u===!0?Math.PI:1;for(let U=0,H=h.length;U<H;U++){let P=h[U],D=P.color,C=P.intensity,N=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)p+=D.r*C*v,f+=D.g*C*v,m+=D.b*C*v;else if(P.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(P.sh.coefficients[V],C);k++}else if(P.isDirectionalLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*v),P.castShadow){let j=P.shadow,Q=i.get(P);Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,s.directionalShadow[x]=Q,s.directionalShadowMap[x]=O,s.directionalShadowMatrix[x]=P.shadow.matrix,M++}s.directional[x]=V,x++}else if(P.isSpotLight){let V=e.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(D).multiplyScalar(C*v),V.distance=N,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,s.spot[g]=V;let j=P.shadow;if(P.map&&(s.spotLightMap[w]=P.map,w++,j.updateMatrices(P),P.castShadow&&I++),s.spotLightMatrix[g]=j.matrix,P.castShadow){let Q=i.get(P);Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,s.spotShadow[g]=Q,s.spotShadowMap[g]=O,S++}g++}else if(P.isRectAreaLight){let V=e.get(P);V.color.copy(D).multiplyScalar(C),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),s.rectArea[b]=V,b++}else if(P.isPointLight){let V=e.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity*v),V.distance=P.distance,V.decay=P.decay,P.castShadow){let j=P.shadow,Q=i.get(P);Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,Q.shadowCameraNear=j.camera.near,Q.shadowCameraFar=j.camera.far,s.pointShadow[d]=Q,s.pointShadowMap[d]=O,s.pointShadowMatrix[d]=P.shadow.matrix,A++}s.point[d]=V,d++}else if(P.isHemisphereLight){let V=e.get(P);V.skyColor.copy(P.color).multiplyScalar(C*v),V.groundColor.copy(P.groundColor).multiplyScalar(C*v),s.hemi[_]=V,_++}}b>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_FLOAT_1,s.rectAreaLTC2=ut.LTC_FLOAT_2):(s.rectAreaLTC1=ut.LTC_HALF_1,s.rectAreaLTC2=ut.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_FLOAT_1,s.rectAreaLTC2=ut.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ut.LTC_HALF_1,s.rectAreaLTC2=ut.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=p,s.ambient[1]=f,s.ambient[2]=m;let T=s.hash;(T.directionalLength!==x||T.pointLength!==d||T.spotLength!==g||T.rectAreaLength!==b||T.hemiLength!==_||T.numDirectionalShadows!==M||T.numPointShadows!==A||T.numSpotShadows!==S||T.numSpotMaps!==w||T.numLightProbes!==k)&&(s.directional.length=x,s.spot.length=g,s.rectArea.length=b,s.point.length=d,s.hemi.length=_,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=A,s.pointShadowMap.length=A,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=A,s.spotLightMatrix.length=S+w-I,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=k,T.directionalLength=x,T.pointLength=d,T.spotLength=g,T.rectAreaLength=b,T.hemiLength=_,T.numDirectionalShadows=M,T.numPointShadows=A,T.numSpotShadows=S,T.numSpotMaps=w,T.numLightProbes=k,s.version=lx++)}function c(h,u){let p=0,f=0,m=0,x=0,d=0,g=u.matrixWorldInverse;for(let b=0,_=h.length;b<_;b++){let M=h[b];if(M.isDirectionalLight){let A=s.directional[p];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),p++}else if(M.isSpotLight){let A=s.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let A=s.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),o.copy(M.matrixWorld),o.premultiply(g),a.extractRotation(o),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let A=s.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=s.hemi[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}}}return{setup:l,setupView:c,state:s}}function Wh(n,t){let e=new hx(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(u){i.push(u)}function a(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ux(n,t){let e=new WeakMap;function i(r,o=0){let a=e.get(r),l;return a===void 0?(l=new Wh(n,t),e.set(r,[l])):o>=a.length?(l=new Wh(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var ol=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function px(n,t,e){let i=new qs,s=new st,r=new st,o=new Pe,a=new ol({depthPacking:xd}),l=new ll,c={},h=e.maxTextureSize,u={[ui]:Xe,[Xe]:ui,[mn]:mn},p=new Cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:fx,fragmentShader:dx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new we;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new kt(m,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let g=this.type;this.render=function(S,w,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||S.length===0)return;let k=n.getRenderTarget(),v=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),U=n.state;U.setBlending(oi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let H=g!==Hn&&this.type===Hn,P=g===Hn&&this.type!==Hn;for(let D=0,C=S.length;D<C;D++){let N=S[D],O=N.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let V=O.getFrameExtents();if(s.multiply(V),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,O.mapSize.y=r.y)),O.map===null||H===!0||P===!0){let Q=this.type!==Hn?{minFilter:Ve,magFilter:Ve}:{};O.map!==null&&O.map.dispose(),O.map=new Yn(s.x,s.y,Q),O.map.texture.name=N.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let j=O.getViewportCount();for(let Q=0;Q<j;Q++){let rt=O.getViewport(Q);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),U.viewport(o),O.updateMatrices(N,Q),i=O.getFrustum(),M(w,I,O.camera,N,this.type)}O.isPointLightShadow!==!0&&this.type===Hn&&b(O,I),O.needsUpdate=!1}g=this.type,d.needsUpdate=!1,n.setRenderTarget(k,v,T)};function b(S,w){let I=t.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Yn(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(w,null,I,p,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(w,null,I,f,x,null)}function _(S,w,I,k){let v=null,T=I.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(T!==void 0)v=T;else if(v=I.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=v.uuid,H=w.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let D=P[H];D===void 0&&(D=v.clone(),P[H]=D,w.addEventListener("dispose",A)),v=D}if(v.visible=w.visible,v.wireframe=w.wireframe,k===Hn?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=n.properties.get(v);U.light=I}return v}function M(S,w,I,k,v){if(S.visible===!1)return;if(S.layers.test(w.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Hn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,S.matrixWorld);let H=t.update(S),P=S.material;if(Array.isArray(P)){let D=H.groups;for(let C=0,N=D.length;C<N;C++){let O=D[C],V=P[O.materialIndex];if(V&&V.visible){let j=_(S,V,k,v);S.onBeforeShadow(n,S,w,I,H,j,O),n.renderBufferDirect(I,null,H,j,S,O),S.onAfterShadow(n,S,w,I,H,j,O)}}}else if(P.visible){let D=_(S,P,k,v);S.onBeforeShadow(n,S,w,I,H,D,null),n.renderBufferDirect(I,null,H,D,S,null),S.onAfterShadow(n,S,w,I,H,D,null)}}let U=S.children;for(let H=0,P=U.length;H<P;H++)M(U[H],w,I,k,v)}function A(S){S.target.removeEventListener("dispose",A);for(let I in c){let k=c[I],v=S.target.uuid;v in k&&(k[v].dispose(),delete k[v])}}}function mx(n,t,e){let i=e.isWebGL2;function s(){let F=!1,dt=new Pe,q=null,ct=new Pe(0,0,0,0);return{setMask:function(pt){q!==pt&&!F&&(n.colorMask(pt,pt,pt,pt),q=pt)},setLocked:function(pt){F=pt},setClear:function(pt,Jt,ae,Le,nn){nn===!0&&(pt*=Le,Jt*=Le,ae*=Le),dt.set(pt,Jt,ae,Le),ct.equals(dt)===!1&&(n.clearColor(pt,Jt,ae,Le),ct.copy(dt))},reset:function(){F=!1,q=null,ct.set(-1,0,0,0)}}}function r(){let F=!1,dt=null,q=null,ct=null;return{setTest:function(pt){pt?_t(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(pt){dt!==pt&&!F&&(n.depthMask(pt),dt=pt)},setFunc:function(pt){if(q!==pt){switch(pt){case Yf:n.depthFunc(n.NEVER);break;case $f:n.depthFunc(n.ALWAYS);break;case Zf:n.depthFunc(n.LESS);break;case Kr:n.depthFunc(n.LEQUAL);break;case Jf:n.depthFunc(n.EQUAL);break;case Kf:n.depthFunc(n.GEQUAL);break;case jf:n.depthFunc(n.GREATER);break;case Qf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}q=pt}},setLocked:function(pt){F=pt},setClear:function(pt){ct!==pt&&(n.clearDepth(pt),ct=pt)},reset:function(){F=!1,dt=null,q=null,ct=null}}}function o(){let F=!1,dt=null,q=null,ct=null,pt=null,Jt=null,ae=null,Le=null,nn=null;return{setTest:function(oe){F||(oe?_t(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(oe){dt!==oe&&!F&&(n.stencilMask(oe),dt=oe)},setFunc:function(oe,ke,wn){(q!==oe||ct!==ke||pt!==wn)&&(n.stencilFunc(oe,ke,wn),q=oe,ct=ke,pt=wn)},setOp:function(oe,ke,wn){(Jt!==oe||ae!==ke||Le!==wn)&&(n.stencilOp(oe,ke,wn),Jt=oe,ae=ke,Le=wn)},setLocked:function(oe){F=oe},setClear:function(oe){nn!==oe&&(n.clearStencil(oe),nn=oe)},reset:function(){F=!1,dt=null,q=null,ct=null,pt=null,Jt=null,ae=null,Le=null,nn=null}}}let a=new s,l=new r,c=new o,h=new WeakMap,u=new WeakMap,p={},f={},m=new WeakMap,x=[],d=null,g=!1,b=null,_=null,M=null,A=null,S=null,w=null,I=null,k=new Ut(0,0,0),v=0,T=!1,U=null,H=null,P=null,D=null,C=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(j)[1]),O=V>=1):j.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),O=V>=2);let Q=null,rt={},Ct=n.getParameter(n.SCISSOR_BOX),G=n.getParameter(n.VIEWPORT),nt=new Pe().fromArray(Ct),mt=new Pe().fromArray(G);function St(F,dt,q,ct){let pt=new Uint8Array(4),Jt=n.createTexture();n.bindTexture(F,Jt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<q;ae++)i&&(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)?n.texImage3D(dt,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(dt+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return Jt}let Mt={};Mt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Mt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),_t(n.DEPTH_TEST),l.setFunc(Kr),gt(!1),bt(bc),_t(n.CULL_FACE),tt(oi);function _t(F){p[F]!==!0&&(n.enable(F),p[F]=!0)}function qt(F){p[F]!==!1&&(n.disable(F),p[F]=!1)}function Rt(F,dt){return f[F]!==dt?(n.bindFramebuffer(F,dt),f[F]=dt,i&&(F===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=dt),F===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=dt)),!0):!1}function L(F,dt){let q=x,ct=!1;if(F){q=m.get(dt),q===void 0&&(q=[],m.set(dt,q));let pt=F.textures;if(q.length!==pt.length||q[0]!==n.COLOR_ATTACHMENT0){for(let Jt=0,ae=pt.length;Jt<ae;Jt++)q[Jt]=n.COLOR_ATTACHMENT0+Jt;q.length=pt.length,ct=!0}}else q[0]!==n.BACK&&(q[0]=n.BACK,ct=!0);if(ct)if(e.isWebGL2)n.drawBuffers(q);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(q);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function lt(F){return d!==F?(n.useProgram(F),d=F,!0):!1}let K={[Ei]:n.FUNC_ADD,[Lf]:n.FUNC_SUBTRACT,[Df]:n.FUNC_REVERSE_SUBTRACT};if(i)K[Ec]=n.MIN,K[Tc]=n.MAX;else{let F=t.get("EXT_blend_minmax");F!==null&&(K[Ec]=F.MIN_EXT,K[Tc]=F.MAX_EXT)}let at={[Uf]:n.ZERO,[Nf]:n.ONE,[zf]:n.SRC_COLOR,[Vo]:n.SRC_ALPHA,[Vf]:n.SRC_ALPHA_SATURATE,[Bf]:n.DST_COLOR,[Ff]:n.DST_ALPHA,[Of]:n.ONE_MINUS_SRC_COLOR,[Wo]:n.ONE_MINUS_SRC_ALPHA,[Hf]:n.ONE_MINUS_DST_COLOR,[kf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[Gf]:n.ONE_MINUS_CONSTANT_COLOR,[Xf]:n.CONSTANT_ALPHA,[qf]:n.ONE_MINUS_CONSTANT_ALPHA};function tt(F,dt,q,ct,pt,Jt,ae,Le,nn,oe){if(F===oi){g===!0&&(qt(n.BLEND),g=!1);return}if(g===!1&&(_t(n.BLEND),g=!0),F!==If){if(F!==b||oe!==T){if((_!==Ei||S!==Ei)&&(n.blendEquation(n.FUNC_ADD),_=Ei,S=Ei),oe)switch(F){case li:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jr:n.blendFunc(n.ONE,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case li:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,A=null,w=null,I=null,k.set(0,0,0),v=0,b=F,T=oe}return}pt=pt||dt,Jt=Jt||q,ae=ae||ct,(dt!==_||pt!==S)&&(n.blendEquationSeparate(K[dt],K[pt]),_=dt,S=pt),(q!==M||ct!==A||Jt!==w||ae!==I)&&(n.blendFuncSeparate(at[q],at[ct],at[Jt],at[ae]),M=q,A=ct,w=Jt,I=ae),(Le.equals(k)===!1||nn!==v)&&(n.blendColor(Le.r,Le.g,Le.b,nn),k.copy(Le),v=nn),b=F,T=!1}function vt(F,dt){F.side===mn?qt(n.CULL_FACE):_t(n.CULL_FACE);let q=F.side===Xe;dt&&(q=!q),gt(q),F.blending===li&&F.transparent===!1?tt(oi):tt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),l.setFunc(F.depthFunc),l.setTest(F.depthTest),l.setMask(F.depthWrite),a.setMask(F.colorWrite);let ct=F.stencilWrite;c.setTest(ct),ct&&(c.setMask(F.stencilWriteMask),c.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),c.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),R(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(F){U!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),U=F)}function bt(F){F!==Cf?(_t(n.CULL_FACE),F!==H&&(F===bc?n.cullFace(n.BACK):F===Pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),H=F}function $t(F){F!==P&&(O&&n.lineWidth(F),P=F)}function R(F,dt,q){F?(_t(n.POLYGON_OFFSET_FILL),(D!==dt||C!==q)&&(n.polygonOffset(dt,q),D=dt,C=q)):qt(n.POLYGON_OFFSET_FILL)}function y(F){F?_t(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function Z(F){F===void 0&&(F=n.TEXTURE0+N-1),Q!==F&&(n.activeTexture(F),Q=F)}function J(F,dt,q){q===void 0&&(Q===null?q=n.TEXTURE0+N-1:q=Q);let ct=rt[q];ct===void 0&&(ct={type:void 0,texture:void 0},rt[q]=ct),(ct.type!==F||ct.texture!==dt)&&(Q!==q&&(n.activeTexture(q),Q=q),n.bindTexture(F,dt||Mt[F]),ct.type=F,ct.texture=dt)}function it(){let F=rt[Q];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function et(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function zt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ht(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function wt(F){nt.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),nt.copy(F))}function Et(F){mt.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),mt.copy(F))}function jt(F,dt){let q=u.get(dt);q===void 0&&(q=new WeakMap,u.set(dt,q));let ct=q.get(F);ct===void 0&&(ct=n.getUniformBlockIndex(dt,F.name),q.set(F,ct))}function Bt(F,dt){let ct=u.get(dt).get(F);h.get(dt)!==ct&&(n.uniformBlockBinding(dt,ct,F.__bindingPointIndex),h.set(dt,ct))}function he(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),p={},Q=null,rt={},f={},m=new WeakMap,x=[],d=null,g=!1,b=null,_=null,M=null,A=null,S=null,w=null,I=null,k=new Ut(0,0,0),v=0,T=!1,U=null,H=null,P=null,D=null,C=null,nt.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:_t,disable:qt,bindFramebuffer:Rt,drawBuffers:L,useProgram:lt,setBlending:tt,setMaterial:vt,setFlipSided:gt,setCullFace:bt,setLineWidth:$t,setPolygonOffset:R,setScissorTest:y,activeTexture:Z,bindTexture:J,unbindTexture:it,compressedTexImage2D:et,compressedTexImage3D:zt,texImage2D:Zt,texImage3D:Pt,updateUBOMapping:jt,uniformBlockBinding:Bt,texStorage2D:ot,texStorage3D:Me,texSubImage2D:Lt,texSubImage3D:ht,compressedTexSubImage2D:ft,compressedTexSubImage3D:Ot,scissor:wt,viewport:Et,reset:he}}function gx(n,t,e,i,s,r,o){let a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new st,u=new WeakMap,p,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,y){return m?new OffscreenCanvas(R,y):sa("canvas")}function d(R,y,Z,J){let it=1,et=$t(R);if((et.width>J||et.height>J)&&(it=J/Math.max(et.width,et.height)),it<1||y===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let zt=y?Jo:Math.floor,Lt=zt(it*et.width),ht=zt(it*et.height);p===void 0&&(p=x(Lt,ht));let ft=Z?x(Lt,ht):p;return ft.width=Lt,ft.height=ht,ft.getContext("2d").drawImage(R,0,0,Lt,ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Lt+"x"+ht+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function g(R){let y=$t(R);return sh(y.width)&&sh(y.height)}function b(R){return a?!1:R.wrapS!==gn||R.wrapT!==gn||R.minFilter!==Ve&&R.minFilter!==Ge}function _(R,y){return R.generateMipmaps&&y&&R.minFilter!==Ve&&R.minFilter!==Ge}function M(R){n.generateMipmap(R)}function A(R,y,Z,J,it=!1){if(a===!1)return y;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let et=y;if(y===n.RED&&(Z===n.FLOAT&&(et=n.R32F),Z===n.HALF_FLOAT&&(et=n.R16F),Z===n.UNSIGNED_BYTE&&(et=n.R8)),y===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(et=n.R8UI),Z===n.UNSIGNED_SHORT&&(et=n.R16UI),Z===n.UNSIGNED_INT&&(et=n.R32UI),Z===n.BYTE&&(et=n.R8I),Z===n.SHORT&&(et=n.R16I),Z===n.INT&&(et=n.R32I)),y===n.RG&&(Z===n.FLOAT&&(et=n.RG32F),Z===n.HALF_FLOAT&&(et=n.RG16F),Z===n.UNSIGNED_BYTE&&(et=n.RG8)),y===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(et=n.RG8UI),Z===n.UNSIGNED_SHORT&&(et=n.RG16UI),Z===n.UNSIGNED_INT&&(et=n.RG32UI),Z===n.BYTE&&(et=n.RG8I),Z===n.SHORT&&(et=n.RG16I),Z===n.INT&&(et=n.RG32I)),y===n.RGBA){let zt=it?ta:ne.getTransfer(J);Z===n.FLOAT&&(et=n.RGBA32F),Z===n.HALF_FLOAT&&(et=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(et=zt===ce?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function S(R,y,Z){return _(R,Z)===!0||R.isFramebufferTexture&&R.minFilter!==Ve&&R.minFilter!==Ge?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function w(R){return R===Ve||R===Ac||R===Ds?n.NEAREST:n.LINEAR}function I(R){let y=R.target;y.removeEventListener("dispose",I),v(y),y.isVideoTexture&&u.delete(y)}function k(R){let y=R.target;y.removeEventListener("dispose",k),U(y)}function v(R){let y=i.get(R);if(y.__webglInit===void 0)return;let Z=R.source,J=f.get(Z);if(J){let it=J[y.__cacheKey];it.usedTimes--,it.usedTimes===0&&T(R),Object.keys(J).length===0&&f.delete(Z)}i.remove(R)}function T(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let Z=R.source,J=f.get(Z);delete J[y.__cacheKey],o.memory.textures--}function U(R){let y=i.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let it=0;it<y.__webglFramebuffer[J].length;it++)n.deleteFramebuffer(y.__webglFramebuffer[J][it]);else n.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)n.deleteFramebuffer(y.__webglFramebuffer[J]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=R.textures;for(let J=0,it=Z.length;J<it;J++){let et=i.get(Z[J]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),o.memory.textures--),i.remove(Z[J])}i.remove(R)}let H=0;function P(){H=0}function D(){let R=H;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),H+=1,R}function C(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function N(R,y){let Z=i.get(R);if(R.isVideoTexture&&gt(R),R.isRenderTargetTexture===!1&&R.version>0&&Z.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Z,R,y);return}}e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+y)}function O(R,y){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){mt(Z,R,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+y)}function V(R,y){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){mt(Z,R,y);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+y)}function j(R,y){let Z=i.get(R);if(R.version>0&&Z.__version!==R.version){St(Z,R,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+y)}let Q={[qn]:n.REPEAT,[gn]:n.CLAMP_TO_EDGE,[qo]:n.MIRRORED_REPEAT},rt={[Ve]:n.NEAREST,[Ac]:n.NEAREST_MIPMAP_NEAREST,[Ds]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[io]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},Ct={[vd]:n.NEVER,[Ed]:n.ALWAYS,[yd]:n.LESS,[hu]:n.LEQUAL,[Md]:n.EQUAL,[wd]:n.GEQUAL,[bd]:n.GREATER,[Sd]:n.NOTEQUAL};function G(R,y,Z){if(y.type===Wn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Ge||y.magFilter===io||y.magFilter===Ds||y.magFilter===Ai||y.minFilter===Ge||y.minFilter===io||y.minFilter===Ds||y.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Z?(n.texParameteri(R,n.TEXTURE_WRAP_S,Q[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,rt[y.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,rt[y.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(y.wrapS!==gn||y.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,w(y.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,w(y.minFilter)),y.minFilter!==Ve&&y.minFilter!==Ge&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ve||y.minFilter!==Ds&&y.minFilter!==Ai||y.type===Wn&&t.has("OES_texture_float_linear")===!1||a===!1&&y.type===Xs&&t.has("OES_texture_half_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function nt(R,y){let Z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",I));let J=y.source,it=f.get(J);it===void 0&&(it={},f.set(J,it));let et=C(y);if(et!==R.__cacheKey){it[et]===void 0&&(it[et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),it[et].usedTimes++;let zt=it[R.__cacheKey];zt!==void 0&&(it[R.__cacheKey].usedTimes--,zt.usedTimes===0&&T(y)),R.__cacheKey=et,R.__webglTexture=it[et].texture}return Z}function mt(R,y,Z){let J=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=n.TEXTURE_3D);let it=nt(R,y),et=y.source;e.bindTexture(J,R.__webglTexture,n.TEXTURE0+Z);let zt=i.get(et);if(et.version!==zt.__version||it===!0){e.activeTexture(n.TEXTURE0+Z);let Lt=ne.getPrimaries(ne.workingColorSpace),ht=y.colorSpace===ri?null:ne.getPrimaries(y.colorSpace),ft=y.colorSpace===ri||Lt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Ot=b(y)&&g(y.image)===!1,ot=d(y.image,Ot,!1,s.maxTextureSize);ot=bt(y,ot);let Me=g(ot)||a,Zt=r.convert(y.format,y.colorSpace),Pt=r.convert(y.type),wt=A(y.internalFormat,Zt,Pt,y.colorSpace,y.isVideoTexture);G(J,y,Me);let Et,jt=y.mipmaps,Bt=a&&y.isVideoTexture!==!0&&wt!==lu,he=zt.__version===void 0||it===!0,F=et.dataReady,dt=S(y,ot,Me);if(y.isDepthTexture)wt=n.DEPTH_COMPONENT,a?y.type===Wn?wt=n.DEPTH_COMPONENT32F:y.type===ai?wt=n.DEPTH_COMPONENT24:y.type===Ci?wt=n.DEPTH24_STENCIL8:wt=n.DEPTH_COMPONENT16:y.type===Wn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Pi&&wt===n.DEPTH_COMPONENT&&y.type!==Fl&&y.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=ai,Pt=r.convert(y.type)),y.format===ms&&wt===n.DEPTH_COMPONENT&&(wt=n.DEPTH_STENCIL,y.type!==Ci&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Ci,Pt=r.convert(y.type))),he&&(Bt?e.texStorage2D(n.TEXTURE_2D,1,wt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,wt,ot.width,ot.height,0,Zt,Pt,null));else if(y.isDataTexture)if(jt.length>0&&Me){Bt&&he&&e.texStorage2D(n.TEXTURE_2D,dt,wt,jt[0].width,jt[0].height);for(let q=0,ct=jt.length;q<ct;q++)Et=jt[q],Bt?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Et.width,Et.height,Zt,Pt,Et.data):e.texImage2D(n.TEXTURE_2D,q,wt,Et.width,Et.height,0,Zt,Pt,Et.data);y.generateMipmaps=!1}else Bt?(he&&e.texStorage2D(n.TEXTURE_2D,dt,wt,ot.width,ot.height),F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Zt,Pt,ot.data)):e.texImage2D(n.TEXTURE_2D,0,wt,ot.width,ot.height,0,Zt,Pt,ot.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Bt&&he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,wt,jt[0].width,jt[0].height,ot.depth);for(let q=0,ct=jt.length;q<ct;q++)Et=jt[q],y.format!==xn?Zt!==null?Bt?F&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Et.width,Et.height,ot.depth,Zt,Et.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,wt,Et.width,Et.height,ot.depth,0,Et.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,Et.width,Et.height,ot.depth,Zt,Pt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,q,wt,Et.width,Et.height,ot.depth,0,Zt,Pt,Et.data)}else{Bt&&he&&e.texStorage2D(n.TEXTURE_2D,dt,wt,jt[0].width,jt[0].height);for(let q=0,ct=jt.length;q<ct;q++)Et=jt[q],y.format!==xn?Zt!==null?Bt?F&&e.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,Et.width,Et.height,Zt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,q,wt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Et.width,Et.height,Zt,Pt,Et.data):e.texImage2D(n.TEXTURE_2D,q,wt,Et.width,Et.height,0,Zt,Pt,Et.data)}else if(y.isDataArrayTexture)Bt?(he&&e.texStorage3D(n.TEXTURE_2D_ARRAY,dt,wt,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Zt,Pt,ot.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,ot.width,ot.height,ot.depth,0,Zt,Pt,ot.data);else if(y.isData3DTexture)Bt?(he&&e.texStorage3D(n.TEXTURE_3D,dt,wt,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Zt,Pt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,wt,ot.width,ot.height,ot.depth,0,Zt,Pt,ot.data);else if(y.isFramebufferTexture){if(he)if(Bt)e.texStorage2D(n.TEXTURE_2D,dt,wt,ot.width,ot.height);else{let q=ot.width,ct=ot.height;for(let pt=0;pt<dt;pt++)e.texImage2D(n.TEXTURE_2D,pt,wt,q,ct,0,Zt,Pt,null),q>>=1,ct>>=1}}else if(jt.length>0&&Me){if(Bt&&he){let q=$t(jt[0]);e.texStorage2D(n.TEXTURE_2D,dt,wt,q.width,q.height)}for(let q=0,ct=jt.length;q<ct;q++)Et=jt[q],Bt?F&&e.texSubImage2D(n.TEXTURE_2D,q,0,0,Zt,Pt,Et):e.texImage2D(n.TEXTURE_2D,q,wt,Zt,Pt,Et);y.generateMipmaps=!1}else if(Bt){if(he){let q=$t(ot);e.texStorage2D(n.TEXTURE_2D,dt,wt,q.width,q.height)}F&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Zt,Pt,ot)}else e.texImage2D(n.TEXTURE_2D,0,wt,Zt,Pt,ot);_(y,Me)&&M(J),zt.__version=et.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function St(R,y,Z){if(y.image.length!==6)return;let J=nt(R,y),it=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Z);let et=i.get(it);if(it.version!==et.__version||J===!0){e.activeTexture(n.TEXTURE0+Z);let zt=ne.getPrimaries(ne.workingColorSpace),Lt=y.colorSpace===ri?null:ne.getPrimaries(y.colorSpace),ht=y.colorSpace===ri||zt===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let ft=y.isCompressedTexture||y.image[0].isCompressedTexture,Ot=y.image[0]&&y.image[0].isDataTexture,ot=[];for(let q=0;q<6;q++)!ft&&!Ot?ot[q]=d(y.image[q],!1,!0,s.maxCubemapSize):ot[q]=Ot?y.image[q].image:y.image[q],ot[q]=bt(y,ot[q]);let Me=ot[0],Zt=g(Me)||a,Pt=r.convert(y.format,y.colorSpace),wt=r.convert(y.type),Et=A(y.internalFormat,Pt,wt,y.colorSpace),jt=a&&y.isVideoTexture!==!0,Bt=et.__version===void 0||J===!0,he=it.dataReady,F=S(y,Me,Zt);G(n.TEXTURE_CUBE_MAP,y,Zt);let dt;if(ft){jt&&Bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,F,Et,Me.width,Me.height);for(let q=0;q<6;q++){dt=ot[q].mipmaps;for(let ct=0;ct<dt.length;ct++){let pt=dt[ct];y.format!==xn?Pt!==null?jt?he&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct,0,0,pt.width,pt.height,Pt,pt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct,Et,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?he&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct,0,0,pt.width,pt.height,Pt,wt,pt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct,Et,pt.width,pt.height,0,Pt,wt,pt.data)}}}else{if(dt=y.mipmaps,jt&&Bt){dt.length>0&&F++;let q=$t(ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,F,Et,q.width,q.height)}for(let q=0;q<6;q++)if(Ot){jt?he&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,ot[q].width,ot[q].height,Pt,wt,ot[q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Et,ot[q].width,ot[q].height,0,Pt,wt,ot[q].data);for(let ct=0;ct<dt.length;ct++){let Jt=dt[ct].image[q].image;jt?he&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct+1,0,0,Jt.width,Jt.height,Pt,wt,Jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct+1,Et,Jt.width,Jt.height,0,Pt,wt,Jt.data)}}else{jt?he&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Pt,wt,ot[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Et,Pt,wt,ot[q]);for(let ct=0;ct<dt.length;ct++){let pt=dt[ct];jt?he&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct+1,0,0,Pt,wt,pt.image[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,ct+1,Et,Pt,wt,pt.image[q])}}}_(y,Zt)&&M(n.TEXTURE_CUBE_MAP),et.__version=it.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Mt(R,y,Z,J,it,et){let zt=r.convert(Z.format,Z.colorSpace),Lt=r.convert(Z.type),ht=A(Z.internalFormat,zt,Lt,Z.colorSpace);if(!i.get(y).__hasExternalTextures){let Ot=Math.max(1,y.width>>et),ot=Math.max(1,y.height>>et);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,et,ht,Ot,ot,y.depth,0,zt,Lt,null):e.texImage2D(it,et,ht,Ot,ot,0,zt,Lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),vt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,it,i.get(Z).__webglTexture,0,tt(y)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,it,i.get(Z).__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(R,y,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer&&!y.stencilBuffer){let J=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Z||vt(y)){let it=y.depthTexture;it&&it.isDepthTexture&&(it.type===Wn?J=n.DEPTH_COMPONENT32F:it.type===ai&&(J=n.DEPTH_COMPONENT24));let et=tt(y);vt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,J,y.width,y.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,et,J,y.width,y.height)}else n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(y.depthBuffer&&y.stencilBuffer){let J=tt(y);Z&&vt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,J,n.DEPTH24_STENCIL8,y.width,y.height):vt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,J,n.DEPTH24_STENCIL8,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let J=y.textures;for(let it=0;it<J.length;it++){let et=J[it],zt=r.convert(et.format,et.colorSpace),Lt=r.convert(et.type),ht=A(et.internalFormat,zt,Lt,et.colorSpace),ft=tt(y);Z&&vt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,ht,y.width,y.height):vt(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,ht,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ht,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(R,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),N(y.depthTexture,0);let J=i.get(y.depthTexture).__webglTexture,it=tt(y);if(y.depthTexture.format===Pi)vt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(y.depthTexture.format===ms)vt(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Rt(R){let y=i.get(R),Z=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!y.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");qt(y.__webglFramebuffer,R)}else if(Z){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]=n.createRenderbuffer(),_t(y.__webglDepthbuffer[J],R,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=n.createRenderbuffer(),_t(y.__webglDepthbuffer,R,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function L(R,y,Z){let J=i.get(R);y!==void 0&&Mt(J.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&Rt(R)}function lt(R){let y=R.texture,Z=i.get(R),J=i.get(y);R.addEventListener("dispose",k);let it=R.textures,et=R.isWebGLCubeRenderTarget===!0,zt=it.length>1,Lt=g(R)||a;if(zt||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=y.version,o.memory.textures++),et){Z.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(a&&y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer[ht]=[];for(let ft=0;ft<y.mipmaps.length;ft++)Z.__webglFramebuffer[ht][ft]=n.createFramebuffer()}else Z.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(a&&y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)Z.__webglFramebuffer[ht]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(zt)if(s.drawBuffers)for(let ht=0,ft=it.length;ht<ft;ht++){let Ot=i.get(it[ht]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&R.samples>0&&vt(R)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ht=0;ht<it.length;ht++){let ft=it[ht];Z.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ht]);let Ot=r.convert(ft.format,ft.colorSpace),ot=r.convert(ft.type),Me=A(ft.internalFormat,Ot,ot,ft.colorSpace,R.isXRRenderTarget===!0),Zt=tt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt,Me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),_t(Z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),G(n.TEXTURE_CUBE_MAP,y,Lt);for(let ht=0;ht<6;ht++)if(a&&y.mipmaps&&y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)Mt(Z.__webglFramebuffer[ht][ft],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ft);else Mt(Z.__webglFramebuffer[ht],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);_(y,Lt)&&M(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let ht=0,ft=it.length;ht<ft;ht++){let Ot=it[ht],ot=i.get(Ot);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),G(n.TEXTURE_2D,Ot,Lt),Mt(Z.__webglFramebuffer,R,Ot,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),_(Ot,Lt)&&M(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(a?ht=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ht,J.__webglTexture),G(ht,y,Lt),a&&y.mipmaps&&y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)Mt(Z.__webglFramebuffer[ft],R,y,n.COLOR_ATTACHMENT0,ht,ft);else Mt(Z.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,ht,0);_(y,Lt)&&M(ht),e.unbindTexture()}R.depthBuffer&&Rt(R)}function K(R){let y=g(R)||a,Z=R.textures;for(let J=0,it=Z.length;J<it;J++){let et=Z[J];if(_(et,y)){let zt=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Lt=i.get(et).__webglTexture;e.bindTexture(zt,Lt),M(zt),e.unbindTexture()}}}function at(R){if(a&&R.samples>0&&vt(R)===!1){let y=R.textures,Z=R.width,J=R.height,it=n.COLOR_BUFFER_BIT,et=[],zt=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(R),ht=y.length>1;if(ht)for(let ft=0;ft<y.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let ft=0;ft<y.length;ft++){et.push(n.COLOR_ATTACHMENT0+ft),R.depthBuffer&&et.push(zt);let Ot=Lt.__ignoreDepthValues!==void 0?Lt.__ignoreDepthValues:!1;if(Ot===!1&&(R.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),ht&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[ft]),Ot===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[zt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[zt])),ht){let ot=i.get(y[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,Z,J,0,0,Z,J,it,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,et)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let ft=0;ft<y.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[ft]);let Ot=i.get(y[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,Ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}}function tt(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let y=i.get(R);return a&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function gt(R){let y=o.render.frame;u.get(R)!==y&&(u.set(R,y),R.update())}function bt(R,y){let Z=R.colorSpace,J=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===$o||Z!==di&&Z!==ri&&(ne.getTransfer(Z)===ce?a===!1?t.has("EXT_sRGB")===!0&&J===xn?(R.format=$o,R.minFilter=Ge,R.generateMipmaps=!1):y=ra.sRGBToLinear(y):(J!==xn||it!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),y}function $t(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=j,this.rebindTextures=L,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=vt}function xx(n,t,e){let i=e.isWebGL2;function s(r,o=ri){let a,l=ne.getTransfer(o);if(r===hi)return n.UNSIGNED_BYTE;if(r===iu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===su)return n.UNSIGNED_SHORT_5_5_5_1;if(r===ld)return n.BYTE;if(r===cd)return n.SHORT;if(r===Fl)return n.UNSIGNED_SHORT;if(r===nu)return n.INT;if(r===ai)return n.UNSIGNED_INT;if(r===Wn)return n.FLOAT;if(r===Xs)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===hd)return n.ALPHA;if(r===xn)return n.RGBA;if(r===ud)return n.LUMINANCE;if(r===fd)return n.LUMINANCE_ALPHA;if(r===Pi)return n.DEPTH_COMPONENT;if(r===ms)return n.DEPTH_STENCIL;if(r===$o)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===dd)return n.RED;if(r===ru)return n.RED_INTEGER;if(r===pd)return n.RG;if(r===au)return n.RG_INTEGER;if(r===ou)return n.RGBA_INTEGER;if(r===so||r===ro||r===ao||r===oo)if(l===ce)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===so)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ro)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ao)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===oo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===so)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ro)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ao)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===oo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rc||r===Cc||r===Pc||r===Ic)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Rc)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Cc)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Pc)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ic)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===lu)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Lc||r===Dc)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Lc)return l===ce?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Dc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Uc||r===Nc||r===zc||r===Oc||r===Fc||r===kc||r===Bc||r===Hc||r===Vc||r===Wc||r===Gc||r===Xc||r===qc||r===Yc)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Uc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Oc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Fc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Bc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Hc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Yc)return l===ce?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===lo||r===$c||r===Zc)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===lo)return l===ce?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$c)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Zc)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===md||r===Jc||r===Kc||r===jc)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===lo)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Jc)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===jc)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ci?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var cl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ie=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,i),g=this._getHandJoint(c,x);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new Cn({extensions:{fragDepth:!0},vertexShader:vx,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new kt(new Ye(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},ul=class extends fi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,m=null,x=new hl,d=e.getContextAttributes(),g=null,b=null,_=[],M=[],A=new st,S=null,w=new We;w.layers.enable(1),w.viewport=new Pe;let I=new We;I.layers.enable(2),I.viewport=new Pe;let k=[w,I],v=new cl;v.layers.enable(1),v.layers.enable(2);let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let nt=_[G];return nt===void 0&&(nt=new Hs,_[G]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(G){let nt=_[G];return nt===void 0&&(nt=new Hs,_[G]=nt),nt.getGripSpace()},this.getHand=function(G){let nt=_[G];return nt===void 0&&(nt=new Hs,_[G]=nt),nt.getHandSpace()};function H(G){let nt=M.indexOf(G.inputSource);if(nt===-1)return;let mt=_[nt];mt!==void 0&&(mt.update(G.inputSource,G.frame,c||o),mt.dispatchEvent({type:G.type,data:G.inputSource}))}function P(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",D);for(let G=0;G<_.length;G++){let nt=M[G];nt!==null&&(M[G]=null,_[G].disconnect(nt))}T=null,U=null,x.reset(),t.setRenderTarget(g),f=null,p=null,u=null,s=null,b=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",P),s.addEventListener("inputsourceschange",D),d.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let nt={antialias:s.renderState.layers===void 0?d.antialias:!0,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Yn(f.framebufferWidth,f.framebufferHeight,{format:xn,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let nt=null,mt=null,St=null;d.depth&&(St=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=d.stencil?ms:Pi,mt=d.stencil?Ci:ai);let Mt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(Mt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new Yn(p.textureWidth,p.textureHeight,{format:xn,type:hi,depthTexture:new ga(p.textureWidth,p.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0});let _t=t.properties.get(b);_t.__ignoreDepthValues=p.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(G){for(let nt=0;nt<G.removed.length;nt++){let mt=G.removed[nt],St=M.indexOf(mt);St>=0&&(M[St]=null,_[St].disconnect(mt))}for(let nt=0;nt<G.added.length;nt++){let mt=G.added[nt],St=M.indexOf(mt);if(St===-1){for(let _t=0;_t<_.length;_t++)if(_t>=M.length){M.push(mt),St=_t;break}else if(M[_t]===null){M[_t]=mt,St=_t;break}if(St===-1)break}let Mt=_[St];Mt&&Mt.connect(mt)}}let C=new z,N=new z;function O(G,nt,mt){C.setFromMatrixPosition(nt.matrixWorld),N.setFromMatrixPosition(mt.matrixWorld);let St=C.distanceTo(N),Mt=nt.projectionMatrix.elements,_t=mt.projectionMatrix.elements,qt=Mt[14]/(Mt[10]-1),Rt=Mt[14]/(Mt[10]+1),L=(Mt[9]+1)/Mt[5],lt=(Mt[9]-1)/Mt[5],K=(Mt[8]-1)/Mt[0],at=(_t[8]+1)/_t[0],tt=qt*K,vt=qt*at,gt=St/(-K+at),bt=gt*-K;nt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(bt),G.translateZ(gt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let $t=qt+gt,R=Rt+gt,y=tt-bt,Z=vt+(St-bt),J=L*Rt/R*$t,it=lt*Rt/R*$t;G.projectionMatrix.makePerspective(y,Z,J,it,$t,R),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function V(G,nt){nt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(nt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;x.texture!==null&&(G.near=x.depthNear,G.far=x.depthFar),v.near=I.near=w.near=G.near,v.far=I.far=w.far=G.far,(T!==v.near||U!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,U=v.far,w.near=T,w.far=U,I.near=T,I.far=U,w.updateProjectionMatrix(),I.updateProjectionMatrix(),G.updateProjectionMatrix());let nt=G.parent,mt=v.cameras;V(v,nt);for(let St=0;St<mt.length;St++)V(mt[St],nt);mt.length===2?O(v,w,I):v.projectionMatrix.copy(w.projectionMatrix),j(G,v,nt)};function j(G,nt,mt){mt===null?G.matrix.copy(nt.matrixWorld):(G.matrix.copy(mt.matrixWorld),G.matrix.invert(),G.matrix.multiply(nt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(nt.projectionMatrix),G.projectionMatrixInverse.copy(nt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Zo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(G){l=G,p!==null&&(p.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null};let Q=null;function rt(G,nt){if(h=nt.getViewerPose(c||o),m=nt,h!==null){let mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let St=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,St=!0);for(let _t=0;_t<mt.length;_t++){let qt=mt[_t],Rt=null;if(f!==null)Rt=f.getViewport(qt);else{let lt=u.getViewSubImage(p,qt);Rt=lt.viewport,_t===0&&(t.setRenderTargetTextures(b,lt.colorTexture,p.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(b))}let L=k[_t];L===void 0&&(L=new We,L.layers.enable(_t),L.viewport=new Pe,k[_t]=L),L.matrix.fromArray(qt.transform.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale),L.projectionMatrix.fromArray(qt.projectionMatrix),L.projectionMatrixInverse.copy(L.projectionMatrix).invert(),L.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),_t===0&&(v.matrix.copy(L.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),St===!0&&v.cameras.push(L)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let _t=u.getDepthInformation(mt[0]);_t&&_t.isValid&&_t.texture&&x.init(t,_t,s.renderState)}}for(let mt=0;mt<_.length;mt++){let St=M[mt],Mt=_[mt];St!==null&&Mt!==void 0&&Mt.update(St,nt,c||o)}x.render(t,v),Q&&Q(G,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),m=null}let Ct=new mu;Ct.setAnimationLoop(rt),this.setAnimationLoop=function(G){Q=G},this.dispose=function(){}}},Si=new qe,Mx=new se;function bx(n,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function i(d,g){g.color.getRGB(d.fogColor.value,pu(n)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,b,_,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(d,g):g.isMeshToonMaterial?(r(d,g),u(d,g)):g.isMeshPhongMaterial?(r(d,g),h(d,g)):g.isMeshStandardMaterial?(r(d,g),p(d,g),g.isMeshPhysicalMaterial&&f(d,g,M)):g.isMeshMatcapMaterial?(r(d,g),m(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),x(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(o(d,g),g.isLineDashedMaterial&&a(d,g)):g.isPointsMaterial?l(d,g,b,_):g.isSpriteMaterial?c(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===Xe&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===Xe&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let b=t.get(g),_=b.envMap,M=b.envMapRotation;if(_&&(d.envMap.value=_,Si.copy(M),Si.x*=-1,Si.y*=-1,Si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),d.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(Si)),d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap){d.lightMap.value=g.lightMap;let A=n._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=g.lightMapIntensity*A,e(g.lightMap,d.lightMapTransform)}g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function o(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function a(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,b,_){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*b,d.scale.value=_*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function h(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function u(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function p(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),t.get(g).envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function f(d,g,b){d.ior.value=g.ior,g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xe&&d.clearcoatNormalScale.value.negate())),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=b.texture,d.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,g){g.matcap&&(d.matcap.value=g.matcap)}function x(d,g){let b=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(b.matrixWorld),d.nearDistance.value=b.shadow.camera.near,d.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Sx(n,t,e,i){let s={},r={},o=[],a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,_){let M=_.program;i.uniformBlockBinding(b,M)}function c(b,_){let M=s[b.id];M===void 0&&(m(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",d));let A=_.program;i.updateUBOMapping(b,A);let S=t.render.frame;r[b.id]!==S&&(p(b),r[b.id]=S)}function h(b){let _=u();b.__bindingPointIndex=_;let M=n.createBuffer(),A=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,M),M}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let _=s[b.id],M=b.uniforms,A=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,w=M.length;S<w;S++){let I=Array.isArray(M[S])?M[S]:[M[S]];for(let k=0,v=I.length;k<v;k++){let T=I[k];if(f(T,S,k,A)===!0){let U=T.__offset,H=Array.isArray(T.value)?T.value:[T.value],P=0;for(let D=0;D<H.length;D++){let C=H[D],N=x(C);typeof C=="number"||typeof C=="boolean"?(T.__data[0]=C,n.bufferSubData(n.UNIFORM_BUFFER,U+P,T.__data)):C.isMatrix3?(T.__data[0]=C.elements[0],T.__data[1]=C.elements[1],T.__data[2]=C.elements[2],T.__data[3]=0,T.__data[4]=C.elements[3],T.__data[5]=C.elements[4],T.__data[6]=C.elements[5],T.__data[7]=0,T.__data[8]=C.elements[6],T.__data[9]=C.elements[7],T.__data[10]=C.elements[8],T.__data[11]=0):(C.toArray(T.__data,P),P+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,_,M,A){let S=b.value,w=_+"_"+M;if(A[w]===void 0)return typeof S=="number"||typeof S=="boolean"?A[w]=S:A[w]=S.clone(),!0;{let I=A[w];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return A[w]=S,!0}else if(I.equals(S)===!1)return I.copy(S),!0}return!1}function m(b){let _=b.uniforms,M=0,A=16;for(let w=0,I=_.length;w<I;w++){let k=Array.isArray(_[w])?_[w]:[_[w]];for(let v=0,T=k.length;v<T;v++){let U=k[v],H=Array.isArray(U.value)?U.value:[U.value];for(let P=0,D=H.length;P<D;P++){let C=H[P],N=x(C),O=M%A;O!==0&&A-O<N.boundary&&(M+=A-O),U.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=M,M+=N.storage}}}let S=M%A;return S>0&&(M+=A-S),b.__size=M,b.__cache={},this}function x(b){let _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function d(b){let _=b.target;_.removeEventListener("dispose",d);let M=o.indexOf(_.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Ys=class{constructor(t={}){let{canvas:e=Ad(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let p;i!==null?p=i.getContextAttributes().alpha:p=o;let f=new Uint32Array(4),m=new Int32Array(4),x=null,d=null,g=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=ci,this.toneMappingExposure=1;let _=this,M=!1,A=0,S=0,w=null,I=-1,k=null,v=new Pe,T=new Pe,U=null,H=new Ut(0),P=0,D=e.width,C=e.height,N=1,O=null,V=null,j=new Pe(0,0,D,C),Q=new Pe(0,0,D,C),rt=!1,Ct=new qs,G=!1,nt=!1,mt=null,St=new se,Mt=new st,_t=new z,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Rt(){return w===null?N:1}let L=i;function lt(E,B){for(let Y=0;Y<E.length;Y++){let $=E[Y],W=e.getContext($,B);if(W!==null)return W}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",F,!1),e.addEventListener("webglcontextcreationerror",dt,!1),L===null){let B=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&B.shift(),L=lt(B,E),L===null)throw lt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&L instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),L.getShaderPrecisionFormat===void 0&&(L.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let K,at,tt,vt,gt,bt,$t,R,y,Z,J,it,et,zt,Lt,ht,ft,Ot,ot,Me,Zt,Pt,wt,Et;function jt(){K=new k0(L),at=new D0(L,K,t),K.init(at),Pt=new xx(L,K,at),tt=new mx(L,K,at),vt=new V0(L),gt=new ix,bt=new gx(L,K,tt,gt,at,Pt,vt),$t=new N0(_),R=new F0(_),y=new $d(L,at),wt=new I0(L,K,y,at),Z=new B0(L,y,vt,wt),J=new q0(L,Z,y,vt),ot=new X0(L,at,bt),ht=new U0(gt),it=new nx(_,$t,R,K,at,wt,ht),et=new bx(_,gt),zt=new rx,Lt=new ux(K,at),Ot=new P0(_,$t,R,tt,J,p,l),ft=new px(_,J,at),Et=new Sx(L,vt,at,tt),Me=new L0(L,K,vt,at),Zt=new H0(L,K,vt,at),vt.programs=it.programs,_.capabilities=at,_.extensions=K,_.properties=gt,_.renderLists=zt,_.shadowMap=ft,_.state=tt,_.info=vt}jt();let Bt=new ul(_,L);this.xr=Bt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=K.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=K.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(E){E!==void 0&&(N=E,this.setSize(D,C,!1))},this.getSize=function(E){return E.set(D,C)},this.setSize=function(E,B,Y=!0){if(Bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=E,C=B,e.width=Math.floor(E*N),e.height=Math.floor(B*N),Y===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(D*N,C*N).floor()},this.setDrawingBufferSize=function(E,B,Y){D=E,C=B,N=Y,e.width=Math.floor(E*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(v)},this.getViewport=function(E){return E.copy(j)},this.setViewport=function(E,B,Y,$){E.isVector4?j.set(E.x,E.y,E.z,E.w):j.set(E,B,Y,$),tt.viewport(v.copy(j).multiplyScalar(N).round())},this.getScissor=function(E){return E.copy(Q)},this.setScissor=function(E,B,Y,$){E.isVector4?Q.set(E.x,E.y,E.z,E.w):Q.set(E,B,Y,$),tt.scissor(T.copy(Q).multiplyScalar(N).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(E){tt.setScissorTest(rt=E)},this.setOpaqueSort=function(E){O=E},this.setTransparentSort=function(E){V=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(E=!0,B=!0,Y=!0){let $=0;if(E){let W=!1;if(w!==null){let xt=w.texture.format;W=xt===ou||xt===au||xt===ru}if(W){let xt=w.texture.type,Tt=xt===hi||xt===ai||xt===Fl||xt===Ci||xt===iu||xt===su,Dt=Ot.getClearColor(),Nt=Ot.getClearAlpha(),Yt=Dt.r,Ft=Dt.g,Ht=Dt.b;Tt?(f[0]=Yt,f[1]=Ft,f[2]=Ht,f[3]=Nt,L.clearBufferuiv(L.COLOR,0,f)):(m[0]=Yt,m[1]=Ft,m[2]=Ht,m[3]=Nt,L.clearBufferiv(L.COLOR,0,m))}else $|=L.COLOR_BUFFER_BIT}B&&($|=L.DEPTH_BUFFER_BIT),Y&&($|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",F,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),zt.dispose(),Lt.dispose(),gt.dispose(),$t.dispose(),R.dispose(),J.dispose(),wt.dispose(),Et.dispose(),it.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",nn),Bt.removeEventListener("sessionend",oe),mt&&(mt.dispose(),mt=null),ke.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=vt.autoReset,B=ft.enabled,Y=ft.autoUpdate,$=ft.needsUpdate,W=ft.type;jt(),vt.autoReset=E,ft.enabled=B,ft.autoUpdate=Y,ft.needsUpdate=$,ft.type=W}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function q(E){let B=E.target;B.removeEventListener("dispose",q),ct(B)}function ct(E){pt(E),gt.remove(E)}function pt(E){let B=gt.get(E).programs;B!==void 0&&(B.forEach(function(Y){it.releaseProgram(Y)}),E.isShaderMaterial&&it.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Y,$,W,xt){B===null&&(B=qt);let Tt=W.isMesh&&W.matrixWorld.determinant()<0,Dt=lf(E,B,Y,$,W);tt.setMaterial($,Tt);let Nt=Y.index,Yt=1;if($.wireframe===!0){if(Nt=Z.getWireframeAttribute(Y),Nt===void 0)return;Yt=2}let Ft=Y.drawRange,Ht=Y.attributes.position,_e=Ft.start*Yt,Je=(Ft.start+Ft.count)*Yt;xt!==null&&(_e=Math.max(_e,xt.start*Yt),Je=Math.min(Je,(xt.start+xt.count)*Yt)),Nt!==null?(_e=Math.max(_e,0),Je=Math.min(Je,Nt.count)):Ht!=null&&(_e=Math.max(_e,0),Je=Math.min(Je,Ht.count));let Ae=Je-_e;if(Ae<0||Ae===1/0)return;wt.setup(W,$,Dt,Y,Nt);let Dn,me=Me;if(Nt!==null&&(Dn=y.get(Nt),me=Zt,me.setIndex(Dn)),W.isMesh)$.wireframe===!0?(tt.setLineWidth($.wireframeLinewidth*Rt()),me.setMode(L.LINES)):me.setMode(L.TRIANGLES);else if(W.isLine){let Wt=$.linewidth;Wt===void 0&&(Wt=1),tt.setLineWidth(Wt*Rt()),W.isLineSegments?me.setMode(L.LINES):W.isLineLoop?me.setMode(L.LINE_LOOP):me.setMode(L.LINE_STRIP)}else W.isPoints?me.setMode(L.POINTS):W.isSprite&&me.setMode(L.TRIANGLES);if(W.isBatchedMesh)me.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)me.renderInstances(_e,Ae,W.count);else if(Y.isInstancedBufferGeometry){let Wt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,$a=Math.min(Y.instanceCount,Wt);me.renderInstances(_e,Ae,$a)}else me.render(_e,Ae)};function Jt(E,B,Y){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=Xe,E.needsUpdate=!0,fr(E,B,Y),E.side=ui,E.needsUpdate=!0,fr(E,B,Y),E.side=mn):fr(E,B,Y)}this.compile=function(E,B,Y=null){Y===null&&(Y=E),d=Lt.get(Y),d.init(),b.push(d),Y.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),E!==Y&&E.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights(_._useLegacyLights);let $=new Set;return E.traverse(function(W){let xt=W.material;if(xt)if(Array.isArray(xt))for(let Tt=0;Tt<xt.length;Tt++){let Dt=xt[Tt];Jt(Dt,Y,W),$.add(Dt)}else Jt(xt,Y,W),$.add(xt)}),b.pop(),d=null,$},this.compileAsync=function(E,B,Y=null){let $=this.compile(E,B,Y);return new Promise(W=>{function xt(){if($.forEach(function(Tt){gt.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){W(E);return}setTimeout(xt,10)}K.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ae=null;function Le(E){ae&&ae(E)}function nn(){ke.stop()}function oe(){ke.start()}let ke=new mu;ke.setAnimationLoop(Le),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(E){ae=E,Bt.setAnimationLoop(E),E===null?ke.stop():ke.start()},Bt.addEventListener("sessionstart",nn),Bt.addEventListener("sessionend",oe),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(B),B=Bt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,w),d=Lt.get(E,b.length),d.init(),b.push(d),St.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Ct.setFromProjectionMatrix(St),nt=this.localClippingEnabled,G=ht.init(this.clippingPlanes,nt),x=zt.get(E,g.length),x.init(),g.push(x),wn(E,B,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(O,V),this.info.render.frame++,G===!0&&ht.beginShadows();let Y=d.state.shadowsArray;if(ft.render(Y,E,B),G===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1)&&Ot.render(x,E),d.setupLights(_._useLegacyLights),B.isArrayCamera){let $=B.cameras;for(let W=0,xt=$.length;W<xt;W++){let Tt=$[W];ic(x,E,Tt,Tt.viewport)}}else ic(x,E,B);w!==null&&(bt.updateMultisampleRenderTarget(w),bt.updateRenderTargetMipmap(w)),E.isScene===!0&&E.onAfterRender(_,E,B),wt.resetDefaultState(),I=-1,k=null,b.pop(),b.length>0?d=b[b.length-1]:d=null,g.pop(),g.length>0?x=g[g.length-1]:x=null};function wn(E,B,Y,$){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ct.intersectsSprite(E)){$&&_t.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);let Tt=J.update(E),Dt=E.material;Dt.visible&&x.push(E,Tt,Dt,Y,_t.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ct.intersectsObject(E))){let Tt=J.update(E),Dt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),_t.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),_t.copy(Tt.boundingSphere.center)),_t.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Dt)){let Nt=Tt.groups;for(let Yt=0,Ft=Nt.length;Yt<Ft;Yt++){let Ht=Nt[Yt],_e=Dt[Ht.materialIndex];_e&&_e.visible&&x.push(E,Tt,_e,Y,_t.z,Ht)}}else Dt.visible&&x.push(E,Tt,Dt,Y,_t.z,null)}}let xt=E.children;for(let Tt=0,Dt=xt.length;Tt<Dt;Tt++)wn(xt[Tt],B,Y,$)}function ic(E,B,Y,$){let W=E.opaque,xt=E.transmissive,Tt=E.transparent;d.setupLightsView(Y),G===!0&&ht.setGlobalState(_.clippingPlanes,Y),xt.length>0&&of(W,xt,B,Y),$&&tt.viewport(v.copy($)),W.length>0&&ur(W,B,Y),xt.length>0&&ur(xt,B,Y),Tt.length>0&&ur(Tt,B,Y),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function of(E,B,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let xt=at.isWebGL2;mt===null&&(mt=new Yn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")?Xs:hi,minFilter:Ai,samples:xt?4:0})),_.getDrawingBufferSize(Mt),xt?mt.setSize(Mt.x,Mt.y):mt.setSize(Jo(Mt.x),Jo(Mt.y));let Tt=_.getRenderTarget();_.setRenderTarget(mt),_.getClearColor(H),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let Dt=_.toneMapping;_.toneMapping=ci,ur(E,Y,$),bt.updateMultisampleRenderTarget(mt),bt.updateRenderTargetMipmap(mt);let Nt=!1;for(let Yt=0,Ft=B.length;Yt<Ft;Yt++){let Ht=B[Yt],_e=Ht.object,Je=Ht.geometry,Ae=Ht.material,Dn=Ht.group;if(Ae.side===mn&&_e.layers.test($.layers)){let me=Ae.side;Ae.side=Xe,Ae.needsUpdate=!0,sc(_e,Y,$,Je,Ae,Dn),Ae.side=me,Ae.needsUpdate=!0,Nt=!0}}Nt===!0&&(bt.updateMultisampleRenderTarget(mt),bt.updateRenderTargetMipmap(mt)),_.setRenderTarget(Tt),_.setClearColor(H,P),_.toneMapping=Dt}function ur(E,B,Y){let $=B.isScene===!0?B.overrideMaterial:null;for(let W=0,xt=E.length;W<xt;W++){let Tt=E[W],Dt=Tt.object,Nt=Tt.geometry,Yt=$===null?Tt.material:$,Ft=Tt.group;Dt.layers.test(Y.layers)&&sc(Dt,B,Y,Nt,Yt,Ft)}}function sc(E,B,Y,$,W,xt){E.onBeforeRender(_,B,Y,$,W,xt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(_,B,Y,$,E,xt),W.transparent===!0&&W.side===mn&&W.forceSinglePass===!1?(W.side=Xe,W.needsUpdate=!0,_.renderBufferDirect(Y,B,$,W,E,xt),W.side=ui,W.needsUpdate=!0,_.renderBufferDirect(Y,B,$,W,E,xt),W.side=mn):_.renderBufferDirect(Y,B,$,W,E,xt),E.onAfterRender(_,B,Y,$,W,xt)}function fr(E,B,Y){B.isScene!==!0&&(B=qt);let $=gt.get(E),W=d.state.lights,xt=d.state.shadowsArray,Tt=W.state.version,Dt=it.getParameters(E,W.state,xt,B,Y),Nt=it.getProgramCacheKey(Dt),Yt=$.programs;$.environment=E.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(E.isMeshStandardMaterial?R:$t).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Yt===void 0&&(E.addEventListener("dispose",q),Yt=new Map,$.programs=Yt);let Ft=Yt.get(Nt);if(Ft!==void 0){if($.currentProgram===Ft&&$.lightsStateVersion===Tt)return ac(E,Dt),Ft}else Dt.uniforms=it.getUniforms(E),E.onBuild(Y,Dt,_),E.onBeforeCompile(Dt,_),Ft=it.acquireProgram(Dt,Nt),Yt.set(Nt,Ft),$.uniforms=Dt.uniforms;let Ht=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=ht.uniform),ac(E,Dt),$.needsLights=hf(E),$.lightsStateVersion=Tt,$.needsLights&&(Ht.ambientLightColor.value=W.state.ambient,Ht.lightProbe.value=W.state.probe,Ht.directionalLights.value=W.state.directional,Ht.directionalLightShadows.value=W.state.directionalShadow,Ht.spotLights.value=W.state.spot,Ht.spotLightShadows.value=W.state.spotShadow,Ht.rectAreaLights.value=W.state.rectArea,Ht.ltc_1.value=W.state.rectAreaLTC1,Ht.ltc_2.value=W.state.rectAreaLTC2,Ht.pointLights.value=W.state.point,Ht.pointLightShadows.value=W.state.pointShadow,Ht.hemisphereLights.value=W.state.hemi,Ht.directionalShadowMap.value=W.state.directionalShadowMap,Ht.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ht.spotShadowMap.value=W.state.spotShadowMap,Ht.spotLightMatrix.value=W.state.spotLightMatrix,Ht.spotLightMap.value=W.state.spotLightMap,Ht.pointShadowMap.value=W.state.pointShadowMap,Ht.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Ft,$.uniformsList=null,Ft}function rc(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=fs.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function ac(E,B){let Y=gt.get(E);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function lf(E,B,Y,$,W){B.isScene!==!0&&(B=qt),bt.resetTextureUnits();let xt=B.fog,Tt=$.isMeshStandardMaterial?B.environment:null,Dt=w===null?_.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:di,Nt=($.isMeshStandardMaterial?R:$t).get($.envMap||Tt),Yt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ft=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ht=!!Y.morphAttributes.position,_e=!!Y.morphAttributes.normal,Je=!!Y.morphAttributes.color,Ae=ci;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Ae=_.toneMapping);let Dn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,me=Dn!==void 0?Dn.length:0,Wt=gt.get($),$a=d.state.lights;if(G===!0&&(nt===!0||E!==k)){let sn=E===k&&$.id===I;ht.setState($,E,sn)}let ue=!1;$.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==$a.state.version||Wt.outputColorSpace!==Dt||W.isBatchedMesh&&Wt.batching===!1||!W.isBatchedMesh&&Wt.batching===!0||W.isInstancedMesh&&Wt.instancing===!1||!W.isInstancedMesh&&Wt.instancing===!0||W.isSkinnedMesh&&Wt.skinning===!1||!W.isSkinnedMesh&&Wt.skinning===!0||W.isInstancedMesh&&Wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Wt.instancingMorph===!1&&W.morphTexture!==null||Wt.envMap!==Nt||$.fog===!0&&Wt.fog!==xt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ht.numPlanes||Wt.numIntersection!==ht.numIntersection)||Wt.vertexAlphas!==Yt||Wt.vertexTangents!==Ft||Wt.morphTargets!==Ht||Wt.morphNormals!==_e||Wt.morphColors!==Je||Wt.toneMapping!==Ae||at.isWebGL2===!0&&Wt.morphTargetsCount!==me)&&(ue=!0):(ue=!0,Wt.__version=$.version);let mi=Wt.currentProgram;ue===!0&&(mi=fr($,B,W));let oc=!1,Ps=!1,Za=!1,Ue=mi.getUniforms(),gi=Wt.uniforms;if(tt.useProgram(mi.program)&&(oc=!0,Ps=!0,Za=!0),$.id!==I&&(I=$.id,Ps=!0),oc||k!==E){Ue.setValue(L,"projectionMatrix",E.projectionMatrix),Ue.setValue(L,"viewMatrix",E.matrixWorldInverse);let sn=Ue.map.cameraPosition;sn!==void 0&&sn.setValue(L,_t.setFromMatrixPosition(E.matrixWorld)),at.logarithmicDepthBuffer&&Ue.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ue.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),k!==E&&(k=E,Ps=!0,Za=!0)}if(W.isSkinnedMesh){Ue.setOptional(L,W,"bindMatrix"),Ue.setOptional(L,W,"bindMatrixInverse");let sn=W.skeleton;sn&&(at.floatVertexTextures?(sn.boneTexture===null&&sn.computeBoneTexture(),Ue.setValue(L,"boneTexture",sn.boneTexture,bt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(Ue.setOptional(L,W,"batchingTexture"),Ue.setValue(L,"batchingTexture",W._matricesTexture,bt));let Ja=Y.morphAttributes;if((Ja.position!==void 0||Ja.normal!==void 0||Ja.color!==void 0&&at.isWebGL2===!0)&&ot.update(W,Y,mi),(Ps||Wt.receiveShadow!==W.receiveShadow)&&(Wt.receiveShadow=W.receiveShadow,Ue.setValue(L,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(gi.envMap.value=Nt,gi.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),Ps&&(Ue.setValue(L,"toneMappingExposure",_.toneMappingExposure),Wt.needsLights&&cf(gi,Za),xt&&$.fog===!0&&et.refreshFogUniforms(gi,xt),et.refreshMaterialUniforms(gi,$,N,C,mt),fs.upload(L,rc(Wt),gi,bt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(fs.upload(L,rc(Wt),gi,bt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ue.setValue(L,"center",W.center),Ue.setValue(L,"modelViewMatrix",W.modelViewMatrix),Ue.setValue(L,"normalMatrix",W.normalMatrix),Ue.setValue(L,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let sn=$.uniformsGroups;for(let Ka=0,uf=sn.length;Ka<uf;Ka++)if(at.isWebGL2){let lc=sn[Ka];Et.update(lc,mi),Et.bind(lc,mi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return mi}function cf(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function hf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(E,B,Y){gt.get(E.texture).__webglTexture=B,gt.get(E.depthTexture).__webglTexture=Y;let $=gt.get(E);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||K.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let Y=gt.get(E);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Y=0){w=E,A=B,S=Y;let $=!0,W=null,xt=!1,Tt=!1;if(E){let Nt=gt.get(E);Nt.__useDefaultFramebuffer!==void 0?(tt.bindFramebuffer(L.FRAMEBUFFER,null),$=!1):Nt.__webglFramebuffer===void 0?bt.setupRenderTarget(E):Nt.__hasExternalTextures&&bt.rebindTextures(E,gt.get(E.texture).__webglTexture,gt.get(E.depthTexture).__webglTexture);let Yt=E.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Tt=!0);let Ft=gt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ft[B])?W=Ft[B][Y]:W=Ft[B],xt=!0):at.isWebGL2&&E.samples>0&&bt.useMultisampledRTT(E)===!1?W=gt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ft)?W=Ft[Y]:W=Ft,v.copy(E.viewport),T.copy(E.scissor),U=E.scissorTest}else v.copy(j).multiplyScalar(N).floor(),T.copy(Q).multiplyScalar(N).floor(),U=rt;if(tt.bindFramebuffer(L.FRAMEBUFFER,W)&&at.drawBuffers&&$&&tt.drawBuffers(E,W),tt.viewport(v),tt.scissor(T),tt.setScissorTest(U),xt){let Nt=gt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,Nt.__webglTexture,Y)}else if(Tt){let Nt=gt.get(E.texture),Yt=B||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Nt.__webglTexture,Y||0,Yt)}I=-1},this.readRenderTargetPixels=function(E,B,Y,$,W,xt,Tt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=gt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Tt!==void 0&&(Dt=Dt[Tt]),Dt){tt.bindFramebuffer(L.FRAMEBUFFER,Dt);try{let Nt=E.texture,Yt=Nt.format,Ft=Nt.type;if(Yt!==xn&&Pt.convert(Yt)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ht=Ft===Xs&&(K.has("EXT_color_buffer_half_float")||at.isWebGL2&&K.has("EXT_color_buffer_float"));if(Ft!==hi&&Pt.convert(Ft)!==L.getParameter(L.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ft===Wn&&(at.isWebGL2||K.has("OES_texture_float")||K.has("WEBGL_color_buffer_float")))&&!Ht){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-$&&Y>=0&&Y<=E.height-W&&L.readPixels(B,Y,$,W,Pt.convert(Yt),Pt.convert(Ft),xt)}finally{let Nt=w!==null?gt.get(w).__webglFramebuffer:null;tt.bindFramebuffer(L.FRAMEBUFFER,Nt)}}},this.copyFramebufferToTexture=function(E,B,Y=0){let $=Math.pow(2,-Y),W=Math.floor(B.image.width*$),xt=Math.floor(B.image.height*$);bt.setTexture2D(B,0),L.copyTexSubImage2D(L.TEXTURE_2D,Y,0,0,E.x,E.y,W,xt),tt.unbindTexture()},this.copyTextureToTexture=function(E,B,Y,$=0){let W=B.image.width,xt=B.image.height,Tt=Pt.convert(Y.format),Dt=Pt.convert(Y.type);bt.setTexture2D(Y,0),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,Y.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,Y.unpackAlignment),B.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,$,E.x,E.y,W,xt,Tt,Dt,B.image.data):B.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,$,E.x,E.y,B.mipmaps[0].width,B.mipmaps[0].height,Tt,B.mipmaps[0].data):L.texSubImage2D(L.TEXTURE_2D,$,E.x,E.y,Tt,Dt,B.image),$===0&&Y.generateMipmaps&&L.generateMipmap(L.TEXTURE_2D),tt.unbindTexture()},this.copyTextureToTexture3D=function(E,B,Y,$,W=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xt=Math.round(E.max.x-E.min.x),Tt=Math.round(E.max.y-E.min.y),Dt=E.max.z-E.min.z+1,Nt=Pt.convert($.format),Yt=Pt.convert($.type),Ft;if($.isData3DTexture)bt.setTexture3D($,0),Ft=L.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)bt.setTexture2DArray($,0),Ft=L.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,$.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,$.unpackAlignment);let Ht=L.getParameter(L.UNPACK_ROW_LENGTH),_e=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Je=L.getParameter(L.UNPACK_SKIP_PIXELS),Ae=L.getParameter(L.UNPACK_SKIP_ROWS),Dn=L.getParameter(L.UNPACK_SKIP_IMAGES),me=Y.isCompressedTexture?Y.mipmaps[W]:Y.image;L.pixelStorei(L.UNPACK_ROW_LENGTH,me.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,me.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,E.min.x),L.pixelStorei(L.UNPACK_SKIP_ROWS,E.min.y),L.pixelStorei(L.UNPACK_SKIP_IMAGES,E.min.z),Y.isDataTexture||Y.isData3DTexture?L.texSubImage3D(Ft,W,B.x,B.y,B.z,xt,Tt,Dt,Nt,Yt,me.data):$.isCompressedArrayTexture?L.compressedTexSubImage3D(Ft,W,B.x,B.y,B.z,xt,Tt,Dt,Nt,me.data):L.texSubImage3D(Ft,W,B.x,B.y,B.z,xt,Tt,Dt,Nt,Yt,me),L.pixelStorei(L.UNPACK_ROW_LENGTH,Ht),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Je),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ae),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Dn),W===0&&$.generateMipmaps&&L.generateMipmap(Ft),tt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?bt.setTextureCube(E,0):E.isData3DTexture?bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?bt.setTexture2DArray(E,0):bt.setTexture2D(E,0),tt.unbindTexture()},this.resetState=function(){A=0,S=0,w=null,tt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===kl?"display-p3":"srgb",e.unpackColorSpace=ne.workingColorSpace===Ua?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},fl=class extends Ys{};fl.prototype.isWebGL1Renderer=!0;var xa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},_a=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},va=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return fu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Be=new z,$s=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Rn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Rn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Rn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Rn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Rn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),i=ee(i,this.array),s=ee(s,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zs=class extends $n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ss,Fs=new z,rs=new z,as=new z,os=new st,ks=new st,Mu=new se,Hr=new z,Bs=new z,Vr=new z,Gh=new st,Oo=new st,Xh=new st,ya=class extends De{constructor(t=new Zs){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new va(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new $s(i,3,0,!1)),ss.setAttribute("uv",new $s(i,2,3,!1))}this.geometry=ss,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),Mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Wr(Hr.set(-.5,-.5,0),as,o,rs,s,r),Wr(Bs.set(.5,-.5,0),as,o,rs,s,r),Wr(Vr.set(.5,.5,0),as,o,rs,s,r),Gh.set(0,0),Oo.set(1,0),Xh.set(1,1);let a=t.ray.intersectTriangle(Hr,Bs,Vr,!1,Fs);if(a===null&&(Wr(Bs.set(-.5,.5,0),as,o,rs,s,r),Oo.set(0,1),a=t.ray.intersectTriangle(Hr,Vr,Bs,!1,Fs),a===null))return;let l=t.ray.origin.distanceTo(Fs);l<t.near||l>t.far||e.push({distance:l,point:Fs.clone(),uv:Ri.getInterpolation(Fs,Hr,Bs,Vr,Gh,Oo,Xh,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Wr(n,t,e,i,s,r){os.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ks.x=r*os.x-s*os.y,ks.y=s*os.x+r*os.y):ks.copy(os),n.copy(t),n.x+=ks.x,n.y+=ks.y,n.applyMatrix4(Mu)}var Js=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qh=new se,dl=new la,Gr=new gs,Xr=new z,Ma=class extends De{constructor(t=new we,e=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(s),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;qh.copy(s).invert(),dl.copy(t.ray).applyMatrix4(qh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=p,x=f;m<x;m++){let d=c.getX(m);Xr.fromBufferAttribute(u,d),Yh(Xr,d,l,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=p,x=f;m<x;m++)Xr.fromBufferAttribute(u,m),Yh(Xr,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yh(n,t,e,i,s,r,o){let a=dl.distanceSqToPoint(n);if(a<e){let l=new z;dl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,object:o})}}var ba=class extends Qe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new st:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new z,s=[],r=[],o=[],a=new z,l=new se;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ks=class extends cn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pl=class extends Ks{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var qr=new z,Fo=new Hl,ko=new Hl,Bo=new Hl,ml=class extends cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qr.subVectors(s[0],s[1]).add(s[0]),c=qr);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),d<1e-4&&(d=x),Fo.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,x,d),ko.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,x,d),Bo.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,x,d)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),ko.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Bo.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return i.set(Fo.calc(l),ko.calc(l),Bo.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $h(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function wx(n,t){let e=1-n;return e*e*t}function Ex(n,t){return 2*(1-n)*n*t}function Tx(n,t){return n*n*t}function Vs(n,t,e,i){return wx(n,t)+Ex(n,e)+Tx(n,i)}function Ax(n,t){let e=1-n;return e*e*e*t}function Rx(n,t){let e=1-n;return 3*e*e*n*t}function Cx(n,t){return 3*(1-n)*n*n*t}function Px(n,t){return n*n*n*t}function Ws(n,t,e,i,s){return Ax(n,t)+Rx(n,e)+Cx(n,i)+Px(n,s)}var Sa=class extends cn{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ws(t,s.x,r.x,o.x,a.x),Ws(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gl=class extends cn{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ws(t,s.x,r.x,o.x,a.x),Ws(t,s.y,r.y,o.y,a.y),Ws(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends cn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends cn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends cn{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends cn{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Vs(t,s.x,r.x,o.x),Vs(t,s.y,r.y,o.y),Vs(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set($h(a,l.x,c.x,h.x,u.x),$h(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},vl=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:ml,CubicBezierCurve:Sa,CubicBezierCurve3:gl,EllipseCurve:Ks,LineCurve:wa,LineCurve3:xl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:_l,SplineCurve:Ta}),yl=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new vl[s.type]().fromJSON(s))}return this}},Aa=class extends yl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wa(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ea(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Sa(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ta(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ks(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var _s=class n extends we{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new z,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(a,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Li=class n extends we{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],m=0,x=[],d=i/2,g=0;b(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(p,3)),this.setAttribute("uv",new re(f,2));function b(){let M=new z,A=new z,S=0,w=(e-t)/i;for(let I=0;I<=r;I++){let k=[],v=I/r,T=v*(e-t)+t;for(let U=0;U<=s;U++){let H=U/s,P=H*l+a,D=Math.sin(P),C=Math.cos(P);A.x=T*D,A.y=-v*i+d,A.z=T*C,u.push(A.x,A.y,A.z),M.set(D,w,C).normalize(),p.push(M.x,M.y,M.z),f.push(H,1-v),k.push(m++)}x.push(k)}for(let I=0;I<s;I++)for(let k=0;k<r;k++){let v=x[k][I],T=x[k+1][I],U=x[k+1][I+1],H=x[k][I+1];h.push(v,T,H),h.push(T,U,H),S+=6}c.addGroup(g,S,0),g+=S}function _(M){let A=m,S=new st,w=new z,I=0,k=M===!0?t:e,v=M===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,d*v,0),p.push(0,v,0),f.push(.5,.5),m++;let T=m;for(let U=0;U<=s;U++){let P=U/s*l+a,D=Math.cos(P),C=Math.sin(P);w.x=k*C,w.y=d*v,w.z=k*D,u.push(w.x,w.y,w.z),p.push(0,v,0),S.x=D*.5+.5,S.y=C*.5*v+.5,f.push(S.x,S.y),m++}for(let U=0;U<s;U++){let H=A+U,P=T+U;M===!0?h.push(P,P+1,H):h.push(P+1,P,H),I+=3}c.addGroup(g,I,M===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ra=class n extends Li{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var js=class extends Aa{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Aa().fromJSON(s))}return this}},Ix={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=bu(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,p,f;if(i&&(r=zx(n,t,r,e)),n.length>80*e){a=c=n[0],l=h=n[1];for(let m=e;m<s;m+=e)u=n[m],p=n[m+1],u<a&&(a=u),p<l&&(l=p),u>c&&(c=u),p>h&&(h=p);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Qs(r,o,e,a,l,f,0),o}};function bu(n,t,e,i,s){let r,o;if(s===Yx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Zh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Zh(r,n[r],n[r+1],o);return o&&za(o,o.next)&&(er(o),o=o.next),o}function Di(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(za(e,e.next)||xe(e.prev,e,e.next)===0)){if(er(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Qs(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Hx(n,i,s,r);let a=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Dx(n,i,s,r):Lx(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(c.i/e|0),er(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Ux(Di(n),t,e),Qs(n,t,e,i,s,r,2)):o===2&&Nx(n,t,e,i,s,r):Qs(Di(n),t,e,i,s,r,1);break}}}function Lx(n){let t=n.prev,e=n,i=n.next;if(xe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,p=s>r?s>o?s:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=f&&hs(s,a,r,l,o,c,m.x,m.y)&&xe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Dx(n,t,e,i){let s=n.prev,r=n,o=n.next;if(xe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,f=a<l?a<c?a:c:l<c?l:c,m=h<u?h<p?h:p:u<p?u:p,x=a>l?a>c?a:c:l>c?l:c,d=h>u?h>p?h:p:u>p?u:p,g=Ml(f,m,t,e,i),b=Ml(x,d,t,e,i),_=n.prevZ,M=n.nextZ;for(;_&&_.z>=g&&M&&M.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=d&&_!==s&&_!==o&&hs(a,h,l,u,c,p,_.x,_.y)&&xe(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=x&&M.y>=m&&M.y<=d&&M!==s&&M!==o&&hs(a,h,l,u,c,p,M.x,M.y)&&xe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=d&&_!==s&&_!==o&&hs(a,h,l,u,c,p,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=x&&M.y>=m&&M.y<=d&&M!==s&&M!==o&&hs(a,h,l,u,c,p,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Ux(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!za(s,r)&&Su(s,i,i.next,r)&&tr(s,r)&&tr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),er(i),er(i.next),i=n=r),i=i.next}while(i!==n);return Di(i)}function Nx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gx(o,a)){let l=wu(o,a);o=Di(o,o.next),l=Di(l,l.next),Qs(o,t,e,i,s,r,0),Qs(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function zx(n,t,e,i){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=bu(n,a,l,i,!1),c===c.next&&(c.steiner=!0),s.push(Wx(c));for(s.sort(Ox),r=0;r<s.length;r++)e=Fx(s[r],e);return e}function Ox(n,t){return n.x-t.x}function Fx(n,t){let e=kx(n,t);if(!e)return t;let i=wu(e,n);return Di(i,i.next),Di(e,e.next)}function kx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let p=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=r&&p>i&&(i=p,s=e.x<e.next.x?e:e.next,p===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&hs(o<c?r:i,o,l,c,o<c?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),tr(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Bx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Bx(n,t){return xe(n.prev,n,t.prev)<0&&xe(t.next,n,n.next)<0}function Hx(n,t,e,i){let s=n;do s.z===0&&(s.z=Ml(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Vx(s)}function Vx(n){let t,e,i,s,r,o,a,l,c=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<c&&(a++,i=i.nextZ,!!i);t++);for(l=c;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,c*=2}while(o>1);return n}function Ml(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Wx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function hs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Gx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Xx(n,t)&&(tr(n,t)&&tr(t,n)&&qx(n,t)&&(xe(n.prev,n,t.prev)||xe(n,t.prev,t))||za(n,t)&&xe(n.prev,n,n.next)>0&&xe(t.prev,t,t.next)>0)}function xe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function za(n,t){return n.x===t.x&&n.y===t.y}function Su(n,t,e,i){let s=$r(xe(n,t,e)),r=$r(xe(n,t,i)),o=$r(xe(e,i,n)),a=$r(xe(e,i,t));return!!(s!==r&&o!==a||s===0&&Yr(n,e,t)||r===0&&Yr(n,i,t)||o===0&&Yr(e,n,i)||a===0&&Yr(e,t,i))}function Yr(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $r(n){return n>0?1:n<0?-1:0}function Xx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Su(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function tr(n,t){return xe(n.prev,n,n.next)<0?xe(n,t,n.next)>=0&&xe(n,n.prev,t)>=0:xe(n,t,n.prev)<0||xe(n,n.next,t)<0}function qx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function wu(n,t){let e=new bl(n.i,n.x,n.y),i=new bl(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Zh(n,t,e,i){let s=new bl(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function er(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function bl(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Yx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Gs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Jh(t),Kh(i,t);let o=t.length;e.forEach(Jh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Kh(i,e[l]);let a=Ix.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ca=class n extends we{constructor(t=new js([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new re(s,3)),this.setAttribute("uv",new re(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:$x,_,M=!1,A,S,w,I;g&&(_=g.getSpacedPoints(h),M=!0,p=!1,A=g.computeFrenetFrames(h,!1),S=new z,w=new z,I=new z),p||(d=0,f=0,m=0,x=0);let k=a.extractPoints(c),v=k.shape,T=k.holes;if(!Gs.isClockWise(v)){v=v.reverse();for(let L=0,lt=T.length;L<lt;L++){let K=T[L];Gs.isClockWise(K)&&(T[L]=K.reverse())}}let H=Gs.triangulateShape(v,T),P=v;for(let L=0,lt=T.length;L<lt;L++){let K=T[L];v=v.concat(K)}function D(L,lt,K){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),L.clone().addScaledVector(lt,K)}let C=v.length,N=H.length;function O(L,lt,K){let at,tt,vt,gt=L.x-lt.x,bt=L.y-lt.y,$t=K.x-L.x,R=K.y-L.y,y=gt*gt+bt*bt,Z=gt*R-bt*$t;if(Math.abs(Z)>Number.EPSILON){let J=Math.sqrt(y),it=Math.sqrt($t*$t+R*R),et=lt.x-bt/J,zt=lt.y+gt/J,Lt=K.x-R/it,ht=K.y+$t/it,ft=((Lt-et)*R-(ht-zt)*$t)/(gt*R-bt*$t);at=et+gt*ft-L.x,tt=zt+bt*ft-L.y;let Ot=at*at+tt*tt;if(Ot<=2)return new st(at,tt);vt=Math.sqrt(Ot/2)}else{let J=!1;gt>Number.EPSILON?$t>Number.EPSILON&&(J=!0):gt<-Number.EPSILON?$t<-Number.EPSILON&&(J=!0):Math.sign(bt)===Math.sign(R)&&(J=!0),J?(at=-bt,tt=gt,vt=Math.sqrt(y)):(at=gt,tt=bt,vt=Math.sqrt(y/2))}return new st(at/vt,tt/vt)}let V=[];for(let L=0,lt=P.length,K=lt-1,at=L+1;L<lt;L++,K++,at++)K===lt&&(K=0),at===lt&&(at=0),V[L]=O(P[L],P[K],P[at]);let j=[],Q,rt=V.concat();for(let L=0,lt=T.length;L<lt;L++){let K=T[L];Q=[];for(let at=0,tt=K.length,vt=tt-1,gt=at+1;at<tt;at++,vt++,gt++)vt===tt&&(vt=0),gt===tt&&(gt=0),Q[at]=O(K[at],K[vt],K[gt]);j.push(Q),rt=rt.concat(Q)}for(let L=0;L<d;L++){let lt=L/d,K=f*Math.cos(lt*Math.PI/2),at=m*Math.sin(lt*Math.PI/2)+x;for(let tt=0,vt=P.length;tt<vt;tt++){let gt=D(P[tt],V[tt],at);St(gt.x,gt.y,-K)}for(let tt=0,vt=T.length;tt<vt;tt++){let gt=T[tt];Q=j[tt];for(let bt=0,$t=gt.length;bt<$t;bt++){let R=D(gt[bt],Q[bt],at);St(R.x,R.y,-K)}}}let Ct=m+x;for(let L=0;L<C;L++){let lt=p?D(v[L],rt[L],Ct):v[L];M?(w.copy(A.normals[0]).multiplyScalar(lt.x),S.copy(A.binormals[0]).multiplyScalar(lt.y),I.copy(_[0]).add(w).add(S),St(I.x,I.y,I.z)):St(lt.x,lt.y,0)}for(let L=1;L<=h;L++)for(let lt=0;lt<C;lt++){let K=p?D(v[lt],rt[lt],Ct):v[lt];M?(w.copy(A.normals[L]).multiplyScalar(K.x),S.copy(A.binormals[L]).multiplyScalar(K.y),I.copy(_[L]).add(w).add(S),St(I.x,I.y,I.z)):St(K.x,K.y,u/h*L)}for(let L=d-1;L>=0;L--){let lt=L/d,K=f*Math.cos(lt*Math.PI/2),at=m*Math.sin(lt*Math.PI/2)+x;for(let tt=0,vt=P.length;tt<vt;tt++){let gt=D(P[tt],V[tt],at);St(gt.x,gt.y,u+K)}for(let tt=0,vt=T.length;tt<vt;tt++){let gt=T[tt];Q=j[tt];for(let bt=0,$t=gt.length;bt<$t;bt++){let R=D(gt[bt],Q[bt],at);M?St(R.x,R.y+_[h-1].y,_[h-1].x+K):St(R.x,R.y,u+K)}}}G(),nt();function G(){let L=s.length/3;if(p){let lt=0,K=C*lt;for(let at=0;at<N;at++){let tt=H[at];Mt(tt[2]+K,tt[1]+K,tt[0]+K)}lt=h+d*2,K=C*lt;for(let at=0;at<N;at++){let tt=H[at];Mt(tt[0]+K,tt[1]+K,tt[2]+K)}}else{for(let lt=0;lt<N;lt++){let K=H[lt];Mt(K[2],K[1],K[0])}for(let lt=0;lt<N;lt++){let K=H[lt];Mt(K[0]+C*h,K[1]+C*h,K[2]+C*h)}}i.addGroup(L,s.length/3-L,0)}function nt(){let L=s.length/3,lt=0;mt(P,lt),lt+=P.length;for(let K=0,at=T.length;K<at;K++){let tt=T[K];mt(tt,lt),lt+=tt.length}i.addGroup(L,s.length/3-L,1)}function mt(L,lt){let K=L.length;for(;--K>=0;){let at=K,tt=K-1;tt<0&&(tt=L.length-1);for(let vt=0,gt=h+d*2;vt<gt;vt++){let bt=C*vt,$t=C*(vt+1),R=lt+at+bt,y=lt+tt+bt,Z=lt+tt+$t,J=lt+at+$t;_t(R,y,Z,J)}}}function St(L,lt,K){l.push(L),l.push(lt),l.push(K)}function Mt(L,lt,K){qt(L),qt(lt),qt(K);let at=s.length/3,tt=b.generateTopUV(i,s,at-3,at-2,at-1);Rt(tt[0]),Rt(tt[1]),Rt(tt[2])}function _t(L,lt,K,at){qt(L),qt(lt),qt(at),qt(lt),qt(K),qt(at);let tt=s.length/3,vt=b.generateSideWallUV(i,s,tt-6,tt-3,tt-2,tt-1);Rt(vt[0]),Rt(vt[1]),Rt(vt[3]),Rt(vt[1]),Rt(vt[2]),Rt(vt[3])}function qt(L){s.push(l[L*3+0]),s.push(l[L*3+1]),s.push(l[L*3+2])}function Rt(L){r.push(L.x),r.push(L.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Zx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vl[s.type]().fromJSON(s)),new n(i,t.options)}},$x={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],p=t[s*3],f=t[s*3+1],m=t[s*3+2],x=t[r*3],d=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-u),new st(p,1-m),new st(x,1-g)]:[new st(a,1-l),new st(h,1-u),new st(f,1-m),new st(d,1-g)]}};function Zx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class n extends we{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/s,f=new z,m=new st;for(let x=0;x<=s;x++){for(let d=0;d<=i;d++){let g=r+d/i*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/e+1)/2,m.y=(f.y/e+1)/2,h.push(m.x,m.y)}u+=p}for(let x=0;x<s;x++){let d=x*(i+1);for(let g=0;g<i;g++){let b=g+d,_=b,M=b+i+1,A=b+i+2,S=b+1;a.push(_,M,S),a.push(M,A,S)}}this.setIndex(a),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Zn=class n extends we{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,p=new z,f=[],m=[],x=[],d=[];for(let g=0;g<=i;g++){let b=[],_=g/i,M=0;g===0&&o===0?M=.5/e:g===i&&l===Math.PI&&(M=-.5/e);for(let A=0;A<=e;A++){let S=A/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),d.push(S+M,1-_),b.push(c++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<e;b++){let _=h[g][b+1],M=h[g][b],A=h[g+1][b],S=h[g+1][b+1];(g!==0||o>0)&&f.push(_,M,S),(g!==i-1||l<Math.PI)&&f.push(M,A,S)}this.setIndex(f),this.setAttribute("position",new re(m,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pa=class n extends we{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,u=new z,p=new z;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let x=m/s*r,d=f/i*Math.PI*2;u.x=(t+e*Math.cos(d))*Math.cos(x),u.y=(t+e*Math.cos(d))*Math.sin(x),u.z=e*Math.sin(d),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,d=(s+1)*(f-1)+m-1,g=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(x,d,b),o.push(d,g,b)}this.setIndex(o),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(l,3)),this.setAttribute("uv",new re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $e=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Zr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:r=t,a=2*e-i;break;case eh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case th:o=t,l=2*i-e;break;case eh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),x=m*m,d=x*m,g=-p*d+2*p*x-p*m,b=(1+p)*d+(-1.5-2*p)*x+(-.5+p)*m+1,_=(-1-f)*d+(1.5+f)*x+.5*m,M=f*d-f*x;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+b*o[c+A]+_*o[l+A]+M*o[u+A];return r}},wl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},El=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Qr:e=this.InterpolantFactoryMethodLinear;break;case co:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Qr;case this.InterpolantFactoryMethodSmooth:return co}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Jx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===co,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,p=u-i,f=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[p+m]||x!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,p=o*i;for(let f=0;f!==i;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Qr;var Ui=class extends vn{};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=jr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends vn{};Tl.prototype.ValueTypeName="color";var Al=class extends vn{};Al.prototype.ValueTypeName="number";var Rl=class extends vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ln.slerpFlat(r,0,o,c-a,o,c,l);return r}},ir=class extends vn{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.DefaultInterpolation=Qr;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends vn{};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=jr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends vn{};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},Kx=new Pl,Il=class{constructor(t){this.manager=t!==void 0?t:Kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ia=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},La=class extends Ia{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ho=new se,jh=new z,Qh=new z,Ll=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qs,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Dl=class extends Ll{constructor(){super(new pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Ia{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new Dl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vl="\\[\\]\\.:\\/",jx=new RegExp("["+Vl+"]","g"),Wl="[^"+Vl+"]",Qx="[^"+Vl.replace("\\.","")+"]",t_=/((?:WC+[\/:])*)/.source.replace("WC",Wl),e_=/(WCOD+)?/.source.replace("WCOD",Qx),n_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wl),i_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wl),s_=new RegExp("^"+t_+e_+n_+i_+"$"),r_=["material","materials","bones","map"],Ul=class{constructor(t,e,i){let s=i||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jx,"")}static parseTrackName(t){let e=s_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);r_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Ul;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Ze={name:"Painted Pass",sub:"CASINO",tagline:"Defender of the Painted Pass"},de={name:"Tony Steeleyes",shirt:2845872,ribbons:[16765503,15087942,16777215,2792847],pants:3095378,boots:4861723,hat:2826520,hatBand:13214247,hair:1446157,skin:11564624,shades:!0,horse:{coat:16052198,patches:8014378,mane:2759184},horseName:"Paint"},rr=[{when:"battle",words:"Hoooka Heii!",english:"Good day to die",lang:"Cahuilla"},{when:"defeat",words:"Tama Ooh",english:"soon is coming",lang:"Cahuilla"}],Tu=n=>rr.filter(t=>t.when===n);function ar(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new we,c=0;for(let h=0;h<n.length;++h){let u=n[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let p=0;p<n.length;++p){let f=n[p].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Au(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][p]);let m=Au(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function Au(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ve(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let m=0;m<e;m++){let x=h.getComponent(p,m);a.setComponent(p+u,m,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var ws=new $e({vertexColors:!0}),Ru=new se,Cu=new ln,Pu=new qe,Iu=new z,Lu=new z,Oa=new Ut;function Uu(n,t){return Es(n,t)}function Es(n,t){Oa.set(t);let e=n.attributes.position.count,i=new Float32Array(e*3);for(let s=0;s<e;s++)i[s*3]=Oa.r,i[s*3+1]=Oa.g,i[s*3+2]=Oa.b;return n.setAttribute("color",new ve(i,3)),n}function or(n,t=0,e=0,i=0,s=0,r=0,o=0,a=1,l=1,c=1){return Pu.set(s,r,o),Cu.setFromEuler(Pu),Iu.set(a,l,c),Lu.set(t,e,i),Ru.compose(Lu,Cu,Iu),n.applyMatrix4(Ru),n}var X=(n,t,e,i,...s)=>or(Es(new _n(n,t,e),i),...s),At=(n,t,e,i,s,...r)=>or(Es(new Li(n,t,e,i),s),...r),Qt=(n,t,...e)=>or(Es(new Zn(n,10,7),t),...e),Mn=(n,t,e,i,...s)=>or(Es(new Pa(n,t,5,14,i??Math.PI*2),e),...s),bs=(n,t,e,i,...s)=>or(Es(new Ra(n,t,e),i),...s);function Vt(n){let t=ar(n.filter(Boolean),!1);for(let e of n)e&&e.dispose();return new kt(t,ws)}function Ss(n,t,e,i){let s=new ie;s.position.set(t,e,i);let r=Vt(n);return s.add(r),s}function a_(n,t,e,i){switch(n){case"flat":return[At(.36,.36,.03,16,t,0,i,0),At(.17,.2,.2,12,t,0,i+.11,0),At(.205,.205,.05,12,e,0,i+.05,0)];case"cowboy":return[At(.4,.4,.03,16,t,0,i,0,0,0,0,1,1,.8),X(.5,.06,.08,t,0,i+.04,.27),X(.5,.06,.08,t,0,i+.04,-.27),At(.15,.2,.24,10,t,0,i+.13,0),At(.2,.2,.04,10,e,0,i+.04,0)];case"big":return[At(.62,.62,.04,18,t,0,i,0,0,0,0,1,1,.85),X(.8,.1,.1,t,0,i+.06,.45),X(.8,.1,.1,t,0,i+.06,-.45),At(.22,.27,.5,12,t,0,i+.26,0),At(.275,.275,.06,12,e,0,i+.06,0)];case"kepi":return[At(.17,.2,.2,12,t,0,i+.1,0,0,0,-.15),X(.16,.03,.3,1118481,.2,i+.02,0),At(.205,.205,.04,12,e,0,i+.02,0)];case"helmet":return[Qt(.24,t,0,i+.02,0,0,0,0,1,.85,1),X(.06,.04,.3,2236962,.2,i-.02,0)];case"bowler":return[At(.28,.28,.03,14,t,0,i,0),Qt(.19,t,0,i+.08,0,0,0,0,1,.9,1),At(.195,.195,.04,12,e,0,i+.03,0)];case"top":return[At(.32,.32,.03,14,t,0,i,0),At(.18,.18,.5,12,t,0,i+.25,0),At(.185,.185,.07,12,e,0,i+.06,0)];default:return[]}}function yn(n){let t=new ie,e=n.skin??14262906,i=n.shirt,s=n.pants??3426654,r=n.seated?0:.78,o=[X(.3,.55,.46,i,0,.3,0),n.coat?X(.34,.4,.5,n.coat,-.01,.12,0):null,X(.14,.12,.2,e,0,.62,0),Qt(.21,e,0,.82,0),X(.12,.42,.12,n.sleeve??i,.04,.36,.3,0,0,-.5),X(.12,.42,.12,n.sleeve??i,.04,.36,-.3,0,0,-.5),Qt(.07,e,.2,.18,.3),Qt(.07,e,.2,.18,-.3),X(.04,.04,.22,1118481,.2,.86,0),...a_(n.hat,n.hatC??7029795,n.band??2824718,.98),...n.extras||[]],a=Ss(o,0,r,0);t.add(a);let l=[];for(let c of[-1,1]){let h=n.seated?[X(.42,.15,.15,s,.18,-.02,0),X(.14,.45,.14,s,.36,-.28,0),X(.2,.1,.14,n.boots??3876373,.42,-.52,0)]:[X(.15,.72,.15,s,0,-.36,0),X(.24,.1,.15,n.boots??3876373,.05,-.74,0)],u=Ss(h,0,r,c*(n.seated?.3:.12));t.add(u),l.push(u)}return n.scale&&t.scale.setScalar(n.scale),{root:t,upper:a,legs:l}}function Ms(n={}){let t=n.coat??9132587,e=n.mane??2759184,i=new ie,s=!!n.longhorn,r=n.scale??1,o=[X(1.6,.62,.6,t,0,1.15,0),X(.5,.75,.36,t,.8,1.55,0,0,0,s?-1.2:-.55),X(.62,.3,.3,t,s?1.18:1.15,s?1.35:1.9,0,0,0,s?0:-.25),X(.12,.6,.1,e,.68,1.7,0,0,0,-.55),X(.12,.5,.12,e,-.85,1.1,0,0,0,.35),Qt(.035,1118481,1.28,s?1.42:2,.15),Qt(.035,1118481,1.28,s?1.42:2,-.15)];s||o.push(X(.08,.16,.06,t,.95,2.1,.08),X(.08,.16,.06,t,.95,2.1,-.08)),s&&o.push(X(.12,.12,1.9,15985362,1.12,1.5,0),bs(.06,.35,6,15985362,1.12,1.62,1,0,0,0),bs(.06,.35,6,15985362,1.12,1.62,-1,0,0,0));for(let c of n.patchList||[])o.push(X(c[3],c[4],.62,n.patches??8014378,c[0],c[1],c[2]));n.saddle&&o.push(X(.55,.12,.66,n.saddle,.05,1.5,0),X(.5,.06,.7,n.blanket??12597547,.05,1.45,0));let a=Vt(o);i.add(a);let l=[];for(let[c,h]of[[.62,.2],[.62,-.2],[-.62,.2],[-.62,-.2]]){let u=Ss([X(.16,.9,.16,t,0,-.45,0),X(.18,.12,.18,n.hoof??2829099,0,-.88,0)],c,.95,h);i.add(u),l.push(u)}return i.scale.setScalar(r),{root:i,body:a,legs:l}}var o_=[[.3,1.2,0,.5,.5],[-.45,1.05,0,.45,.42],[.82,1.45,0,.3,.4]];function Du(){let n=de.ribbons,t=[];n.forEach((e,i)=>t.push(X(.32,.04,.48,e,0,.5-i*.05,0)));for(let e=0;e<6;e++)t.push(X(.31,.26,.03,n[e%n.length],.005,.32,-.2+e*.08));return t.push(X(.12,.5,.14,de.hair,-.17,.62,0)),de.shades&&t.push(X(.06,.07,.34,14147043,.18,.86,0)),t.push(Mn(.42,.025,9067051,Math.PI*.9,.42,.42,.33,0,0,Math.PI*.55),X(.01,.8,.01,15658734,.2,.44,.33)),t}function Nu(){let n=new ie,t=Ms({coat:de.horse.coat,mane:de.horse.mane,patches:de.horse.patches,patchList:o_,saddle:5978654,blanket:de.ribbons[1]??12597547});n.add(t.root);let e=yn({seated:!0,shirt:de.shirt,pants:de.pants,skin:de.skin,boots:de.boots,hat:"flat",hatC:de.hat,band:de.hatBand,extras:Du()});e.root.position.set(0,1.55,0),n.add(e.root);let i=yn({shirt:de.shirt,pants:de.pants,skin:de.skin,boots:de.boots,hat:"flat",hatC:de.hat,band:de.hatBand,extras:Du()});return i.root.visible=!1,n.add(i.root),{root:n,horse:t,rider:e,walk:i}}function zu(n){let t=new ie,e=null,i=null,s={};switch(n){case"hand":i=yn({shirt:12597547,pants:4153231,hat:"cowboy",hatC:9132587,extras:[X(.32,.1,.48,8330525,0,.42,0),X(.32,.1,.48,8330525,0,.22,0),X(.06,.12,.3,15844367,.17,.58,0),Mn(.15,.03,13148517,null,0,0,.32,Math.PI/2)]});break;case"roper":{i=yn({shirt:3050327,pants:4153231,hat:"cowboy",hatC:14270604,band:5978654,extras:[X(.32,.1,.48,1989690,0,.42,0),X(.06,.12,.3,15105570,.17,.58,0)]});let r=Vt([Mn(.55,.03,13148517,null,0,0,0,Math.PI/2),X(.02,.5,.02,13148517,0,-.25,.3)]);r.position.set(0,2.3,0),t.add(r),s.loop=r;break}case"tonic":i=yn({shirt:7091331,coat:4858714,pants:2899536,hat:"bowler",hatC:1842204,band:2600544,extras:[X(.32,.05,.47,2600544,0,.45,0),X(.32,.05,.47,2600544,0,.3,0),At(.07,.07,.22,8,3066993,.25,.25,.3),At(.025,.025,.08,6,9132587,.25,.4,.3)]});break;case"cav":case"colonel":{let r=n==="colonel";e=Ms({coat:r?15658734:8079908,mane:r?12303291:1905163,saddle:3876373,blanket:2046611});let o=[X(.32,.06,.48,15844367,0,.1,0),X(.02,.55,.06,15844367,.16,.3,0),Mn(.09,.025,15844367,null,.25,.4,-.3,0,Math.PI/2,0)];r&&o.push(X(.16,.06,.6,15844367,0,.55,0),X(.05,.06,.4,15658734,.21,.74,0),Qt(.06,15844367,.16,.45,.08),Qt(.06,15844367,.16,.3,.08)),i=yn({seated:!0,shirt:2046611,pants:6126264,hat:"kepi",hatC:2046611,band:15844367,boots:1118481,extras:o}),i.root.position.set(0,1.55,0),e.root.add(i.root);let a=Vt([X(.03,1.6,.03,9132587,-.3,2.3,-.38),X(.4,.3,.02,r?15844367:12597547,-.1,2.95,-.38)]);e.root.add(a),r&&e.root.scale.setScalar(1.35),i={...i,mounted:!0};break}case"cop":case"sarge":{let r=n==="sarge",o=new ie,a=[X(1.3,.35,.36,16119285,0,.62,0),X(.45,.32,.5,1842204,.45,.82,0),X(.05,.4,.5,12575743,.7,1.15,0,0,0,-.3),X(.4,.12,.4,1842204,-.25,.85,0),At(.06,.06,.7,8,10066329,.62,.9,0,Math.PI/2,0,0),X(.25,.08,.1,15158332,-.5,1.05,.13),X(.25,.08,.1,3447003,-.5,1.05,-.13)];r&&a.push(X(1.2,.5,.7,16119285,-.1,.55,.85),At(.28,.28,.12,12,1842204,-.1,.3,1.25,Math.PI/2,0,0),X(.4,.3,.3,16763904,-.1,.95,.85)),o.add(Vt(a));let l=[];for(let h of[.62,-.6]){let u=Ss([At(.32,.32,.14,14,1842204,0,0,0,Math.PI/2,0,0),At(.14,.14,.15,8,11184810,0,0,0,Math.PI/2,0,0)],h,.32,0);o.add(u),l.push(u)}t.add(o),i=yn({seated:!0,shirt:13148517,pants:5982766,hat:"helmet",hatC:16777215,boots:1118481,extras:[X(.06,.07,.34,14147043,.18,.86,0),X(.32,.05,.47,3876373,0,.05,0),Qt(.05,15844367,.16,.42,.1)]}),i.root.position.set(-.15,.8,0),o.add(i.root);let c=[new kt(new _n(.12,.12,.12),new ye({color:16719904})),new kt(new _n(.12,.12,.12),new ye({color:2121983}))];c[0].position.set(-.5,1.15,.13),c[1].position.set(-.5,1.15,-.13),o.add(...c),r&&o.scale.setScalar(1.45),s={bike:o,wheels:l,lights:c},i={...i,mounted:!0};break}case"baron":{e=Ms({coat:10246700,mane:4860432,longhorn:!0,saddle:2824718,blanket:15844367}),i=yn({seated:!0,shirt:16119280,coat:16777215,pants:15790312,hat:"big",hatC:16448250,band:9132587,boots:9132587,extras:[X(.05,.08,.4,5978654,.21,.74,0),X(.06,.18,.12,12597547,.17,.52,0),Qt(.05,15844367,.17,.25,0)]}),i.root.scale.setScalar(1.25),i.root.position.set(0,1.55,0),e.root.add(i.root),e.root.scale.setScalar(1.45),i={...i,mounted:!0};break}case"haze":{e=Ms({coat:15260927,mane:12166911,saddle:10849520,blanket:8381439,hoof:13615871}),i=yn({seated:!0,shirt:14208255,coat:12561141,pants:13221111,skin:15985407,hat:"cowboy",hatC:16183551,band:8381439,boots:11772654,extras:[X(.32,.05,.48,8381439,0,.42,0),X(.06,.06,.34,8381439,.18,.86,0)]}),i.root.position.set(0,1.55,0),e.root.add(i.root),i={...i,mounted:!0};break}case"dust":{let r=new ie,o=[];for(let a=0;a<6;a++)o.push(Mn(.28+a*.13,.07+a*.012,a%2?14200954:12883806,null,Math.sin(a*1.7)*.08,.25+a*.34,Math.cos(a*1.7)*.08,Math.PI/2,0,0));o.push(bs(.3,.5,8,12883806,0,.2,0,Math.PI,0,0)),r.add(Vt(o)),t.add(r),t.add(Vt([Qt(.13,16777215,.62,1.55,.17),Qt(.13,16777215,.62,1.55,-.17),Qt(.06,1842204,.72,1.55,.17),Qt(.06,1842204,.72,1.55,-.17)])),s={spin:r};break}case"mirage":{e=Ms({coat:15980939,mane:16777215,saddle:5974662,blanket:8381439,hoof:14268490}),i=yn({seated:!0,shirt:16774084,coat:6963125,pants:4860550,skin:15985407,hat:"big",hatC:5974662,band:14674160,boots:2824768,extras:[X(.36,.55,.52,6963125,-.04,.1,0),X(.33,.06,.5,16765503,0,.36,0),X(.06,.08,.36,14674160,.2,.86,0),At(.16,.16,.03,14,14674160,.42,.62,.38,0,0,Math.PI/2),At(.18,.18,.02,14,16765503,.41,.62,.38,0,0,Math.PI/2),X(.04,.25,.04,16765503,.4,.42,.38)]}),i.root.scale.setScalar(1.25),i.root.position.set(0,1.55,0),e.root.add(i.root),e.root.scale.setScalar(1.45),i={...i,mounted:!0};break}case"doc":{let r=new ie;r.add(Vt([X(2.8,1.4,1.6,7091331,-.4,1.3,0),X(2.9,.12,1.7,15844367,-.4,2.05,0),X(2.9,.12,1.7,15844367,-.4,.62,0),X(2,.6,.02,16774084,-.4,1.35,.81),X(2,.6,.02,16774084,-.4,1.35,-.81),X(1.6,.18,.04,2600544,-.4,1.5,.83),X(1.2,.12,.04,12597547,-.4,1.25,.83),X(1.6,.18,.04,2600544,-.4,1.5,-.83),X(1.2,.12,.04,12597547,-.4,1.25,-.83),X(.8,.12,1.2,5978654,1.2,.95,0),X(.05,.05,2,5978654,1.9,.8,0),At(.07,.07,.3,8,3066993,-1.2,2.25,.4),At(.07,.07,.3,8,15105570,-.9,2.25,-.3),At(.07,.07,.3,8,10181046,-.5,2.25,.2)]));let o=[];for(let[l,c]of[[.5,.85],[.5,-.85],[-1.3,.85],[-1.3,-.85]]){let h=Ss([At(.5,.5,.1,12,12597547,0,0,0,Math.PI/2,0,0),At(.12,.12,.12,8,15844367,0,0,0,Math.PI/2,0,0)],l,.5,c);r.add(h),o.push(h)}let a=Ms({coat:9276813,mane:4473924,scale:.85});a.root.position.set(2.4,0,0),r.add(a.root),i=yn({seated:!0,shirt:3066993,coat:7091331,pants:2899536,hat:"top",hatC:1842204,band:7091331,extras:[X(.05,.08,.36,1842204,.21,.74,0),At(.08,.08,.24,8,3066993,.3,.45,.3)]}),i.root.scale.setScalar(1.2),i.root.position.set(1,1.1,0),r.add(i.root),t.add(r),e=a,s={wheels:o},i={...i,mounted:!0};break}}return e&&!e.root.parent&&t.add(e.root),i&&!i.mounted&&t.add(i.root),{root:t,horse:e,person:i,...s}}function Ou(){let n=new ie,t=4861468,e=2824720,i=Vt([X(1.8,1,1,t,-.2,1.3,0),X(1,1.25,1.2,e,.55,1.5,0),X(.6,.7,.75,e,1.2,1.15,0),X(.3,.3,.55,e,1.4,.8,0),bs(.08,.35,6,15656656,1.3,1.55,.45,Math.PI/2.3,0,0),bs(.08,.35,6,15656656,1.3,1.55,-.45,-Math.PI/2.3,0,0),X(.1,.4,.1,e,-1.1,1.3,0,0,0,.6)]);n.add(i);let s=[];for(let[r,o]of[[.6,.3],[.6,-.3],[-.8,.3],[-.8,-.3]]){let a=Ss([X(.22,.85,.22,e,0,-.42,0)],r,.85,o);n.add(a),s.push(a)}return{root:n,legs:s}}function Fu(){return Vt([X(1.3,.1,.1,16769162,0,0,0),At(.2,.08,.2,10,16723245,.72,0,0,0,0,-Math.PI/2),X(.26,.04,.34,16777215,-.55,0,0),X(.26,.34,.04,16777215,-.55,0,0)])}function Gl(){return Vt([At(.12,.05,.13,8,13840175,0,0,0,0,0,Math.PI/2),X(.55,.04,.04,14268286,.33,0,0)])}function Xl(){return Vt([Qt(.13,9132587,.55,0,0),Qt(.13,9132587,-.55*.5,0,.55*.87),Qt(.13,9132587,-.55*.5,0,-.55*.87),X(.55,.02,.02,14729344,.55/2,0,0),X(.55,.02,.02,14729344,-.55/4,0,.55*.43,0,-Math.PI/3*2,0),X(.55,.02,.02,14729344,-.55/4,0,-.55*.43,0,Math.PI/3*2,0)])}function ku(){return Vt([Mn(.55,.04,14729344,null,0,.6,0,Math.PI/2),Mn(.5,.04,14729344,null,0,1,0,Math.PI/2.2),Mn(.45,.04,14729344,null,0,1.35,0,Math.PI/1.8)])}function Bu(){return Vt([Mn(.55,.035,13148517,null,0,0,0,Math.PI/2)])}function Hu(){return Vt([At(.1,.1,.28,8,3066993,0,0,0),At(.04,.05,.12,6,2600544,0,.2,0),At(.04,.04,.05,6,9132587,0,.28,0)])}function Vu(){return Vt([bs(.28,.7,10,16744192,0,.35,0),At(.2,.22,.12,10,16777215,0,.32,0),X(.6,.05,.6,16744192,0,.025,0)])}function Wu(n){switch(n){case"chips":{let t=[],e=[13840175,1991625,2829099,13840175,1991625];for(let i=0;i<5;i++)t.push(At(.3,.3,.09,14,e[i],i%2*.05,.05+i*.1,0),At(.31,.31,.03,14,16777215,i%2*.05,.05+i*.1,0));return Vt(t)}case"bola":{let t=Xl();t.scale.setScalar(.9);let e=new ie;return t.position.y=.5,t.rotation.x=.6,e.add(t),e}case"triple":return Vt([X(.9,.06,.06,14268286,0,.5,0,0,.35,0),X(.9,.06,.06,14268286,0,.5,0),X(.9,.06,.06,14268286,0,.5,0,0,-.35,0),Qt(.12,13840175,.42,.5,.17),Qt(.12,13840175,.47,.5,0),Qt(.12,13840175,.42,.5,-.17)]);case"rapid":return Vt([X(.18,.7,.12,16765503,.08,.75,0,0,0,.4),X(.18,.7,.12,16765503,-.08,.35,0,0,0,.4),X(.4,.12,.12,16765503,0,.55,0)]);case"shoe":return Vt([Mn(.32,.08,16761095,Math.PI*1.4,0,.55,0,0,0,-Math.PI*.2)]);default:return Vt([Qt(.3,16777215,0,.4,0)])}}function Gu(n=1){return Vt([At(.22,.26,2.2,8,4160826,0,1.1,0),At(.15,.15,.8,7,4160826,.42,1.3,0),At(.15,.15,.6,7,4160826,.55,1.75,0),At(.14,.14,.7,7,4160826,-.4,1,0),At(.14,.14,.5,7,4160826,-.5,1.4,0),Qt(.22,4160826,0,2.2,0)].map(t=>n!==1?t.scale(n,n,n):t))}function Xu(n=7){let t=[At(.32,.45,n,8,9071176,0,n/2,0),At(.55,.42,1.6,8,12165754,0,n-1.2,0)];for(let e=0;e<11;e++){let i=e/11*Math.PI*2;t.push(X(2.4,.06,.55,e%2?6130234:5208624,Math.cos(i)*1.1,n+.1-e%3*.12,Math.sin(i)*1.1,0,-i,-.35))}return Vt(t)}function qu(n=1){let t=[Qt(2.2,11832149,0,0,0,0,0,0,1,.75,1)];for(let i=0;i<5;i++)t.push(Mn(2.2-i*.38,.07,i%2?10253376:12819298,null,0,.25+i*.32,0,Math.PI/2,0,0,1,1,.75+i*.02));t.push(X(.9,1.1,.6,3876373,1.95,.55,0),X(1.1,.12,.8,10253376,1.95,1.15,0));let e=Vt(t);return e.geometry.translate(0,0,0),e.scale.setScalar(n),e}function Yu(){let n=[];for(let[t,e]of[[-1.8,-1.2],[1.8,-1.2],[-1.8,1.2],[1.8,1.2]])n.push(At(.1,.12,2.4,6,9071176,t,1.2,e));return n.push(X(4.4,.35,3.2,11832149,0,2.5,0),X(4.2,.12,3,10253376,0,2.3,0),X(1.4,.6,.9,8018488,.6,.3,0)),Vt(n)}function $u(n=1){return Vt([At(.12,.18,1.4,6,7031342,0,.7,0,0,0,.2),Qt(1.1,7309884,.2,1.8,0,0,0,0,1.3,.6,1),Qt(.8,8429640,-.5,1.6,.4,0,0,0,1.2,.6,1)].map(t=>n!==1?t.scale(n,n,n):t))}function Zu(){return Vt([At(.18,.34,10,8,16053492,0,5,0),X(1.1,.55,.55,16053492,0,10.1,0)])}function Ju(){return Vt([0,1,2].map(n=>X(.12,4.4,.4,16777215,0,2.2,0).rotateX(n*Math.PI*2/3)).concat([Qt(.26,16777215,0,0,0)]))}var ql={near:{w:48,k:.8},normal:{w:68,k:.3},far:{w:84,k:.12}},c_={low:1,medium:1.5,high:2},Ku=40,h_=33*Math.PI/180,u_=54*Math.PI/180,Fa={top:"#2d2f6b",mid:"#b45a7a",low:"#ff9a5c",horizon:"#ffd39a"},f_=15907210;function bn(n,t,e,i){let s=n(t,e),r=s.getContext("2d");i(r,t,e);let o=new ba(s);return o.colorSpace=on,o.anisotropy=4,o}function $l(n,t,e,i,s){n.save(),n.translate(t,e),n.scale(i,i),n.fillStyle=s,n.beginPath(),n.moveTo(-.95,.05),n.quadraticCurveTo(-1,-.35,-.6,-.42),n.quadraticCurveTo(-.1,-.5,.15,-.75),n.quadraticCurveTo(.45,-.95,.62,-.62),n.quadraticCurveTo(.8,-.45,.95,-.25),n.lineTo(1,0),n.quadraticCurveTo(.92,.15,.78,.1),n.lineTo(.62,.22),n.lineTo(.55,.62),n.lineTo(.45,.62),n.lineTo(.42,.25),n.lineTo(.1,.25),n.lineTo(.05,.62),n.lineTo(-.05,.62),n.lineTo(-.08,.22),n.lineTo(-.55,.2),n.lineTo(-.62,.62),n.lineTo(-.72,.62),n.lineTo(-.75,.15),n.quadraticCurveTo(-.95,.2,-1.05,-.05),n.closePath(),n.fill(),n.beginPath(),n.moveTo(.7,-.62),n.quadraticCurveTo(.82,-.82,.68,-.9),n.lineTo(.66,-.8),n.quadraticCurveTo(.72,-.75,.64,-.62),n.fill(),n.restore()}function zi(n,t){let e=Math.sin(n*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function Yl(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,o=s*s*(3-2*s),a=r*r*(3-2*r);return(zi(e,i)*(1-o)+zi(e+1,i)*o)*(1-a)+(zi(e,i+1)*(1-o)+zi(e+1,i+1)*o)*a}var ju=(n,t)=>Yl(n,t)*.55+Yl(n*2.1,t*2.1)*.28+Yl(n*4.3,t*4.3)*.17,ka=class{constructor(t,e){this.canvas=t,this.makeCanvas=e,this.gl=new Ys({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=Ol,this.gl.toneMappingExposure=1.05,this.gl.shadowMap.type=Nl,this.scene=new _a,this.scene.fog=new xa(f_,90,260),this.cam=new We(Ku,2,1,900),this.camT=new z(0,0,11),this.camC=this.camT.clone(),this.camD=44,this.camDC=44,this.zoom=ql.normal,this.mode="out",this.cinematic=!1,this.shadows=null,this.W=1,this.H=1,this.foeObj=new Map,this.dropObj=new Map,this.time=0,this.v=new z,this.build()}setSize(t,e,i,s){this.W=t,this.H=e;let r=Math.min(i||1,c_[s.quality]||1.5);this.gl.setPixelRatio(r),this.gl.setSize(t,e,!0),this.zoom=ql[s.zoom]||ql.normal,this.points.material.size=4.5*r;let o=s.quality==="low"?0:s.quality==="medium"?1024:2048;if(o!==this.shadows){this.shadows=o,this.gl.shadowMap.enabled=o>0,this.sun.castShadow=o>0,o&&(this.sun.shadow.mapSize.set(o,o),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null));for(let a of this.blobs)a.visible=!o;this.scene.traverse(a=>{a.material&&(a.material.needsUpdate=!0)})}this.updateCam(0,!0)}build(){let t=this.scene,e=this.makeCanvas;this.blobs=[],t.background=bn(e,4,512,(a,l,c)=>{let h=a.createLinearGradient(0,0,0,c);h.addColorStop(0,Fa.top),h.addColorStop(.45,Fa.mid),h.addColorStop(.75,Fa.low),h.addColorStop(1,Fa.horizon),a.fillStyle=h,a.fillRect(0,0,l,c)}),this.hemi=new La(16769732,9067066,1.25),t.add(this.hemi);let i=this.sun=new sr(16761994,2.6);i.shadow.camera.left=-60,i.shadow.camera.right=60,i.shadow.camera.top=45,i.shadow.camera.bottom=-45,i.shadow.camera.near=10,i.shadow.camera.far=220,i.shadow.bias=-5e-4,i.shadow.normalBias=.04,t.add(i,i.target);let s=new sr(10335487,.45);s.position.set(30,25,60),t.add(s),this.out=new ie,t.add(this.out),this.inside=new ie,this.inside.visible=!1,t.add(this.inside),this.buildLand(),this.buildCasino(),this.buildVillage(),this.buildRoom(),this.tony=Nu(),t.add(this.tony.root),this.castAll(this.tony.root),this.tony.root.scale.setScalar(1.2),this.tonyShadow=this.blob(1.3),t.add(this.tonyShadow),this.carried=new ie,this.tony.root.add(this.carried);for(let a=0;a<6;a++){let l=Vt([At(.2,.2,.08,12,a%2?1991625:13840175,0,0,0),At(.21,.21,.02,12,16777215,0,0,0)]);l.position.set(-.6,1.66+a*.09,0),this.carried.add(l)}this.arrowPool=this.pool(()=>Fu(),60),this.bolaPool=this.pool(()=>Xl(),6),this.lassoPool=this.pool(()=>Bu(),12),this.bottlePool=this.pool(()=>Hu(),18),this.conePool=this.pool(()=>Vu(),24),this.cloudPool=this.pool(()=>new kt(new Zn(1,14,8),new $e({color:8257434,transparent:!0,opacity:.45,depthWrite:!1})),14),this.stuckPool=this.pool(()=>Gl(),60),this.stuckList=[],this.herd=[];for(let a=0;a<12;a++){let l=Ou();l.root.visible=!1,l.root.scale.setScalar(1.15),this.castAll(l.root),t.add(l.root),this.herd.push(l)}this.ringMat=new ye({color:16777215,transparent:!0,opacity:.6,depthWrite:!1}),this.aim=new kt(new Ye(1,.14),new ye({color:16777215,transparent:!0,opacity:.35,depthWrite:!1})),this.aim.rotation.x=-Math.PI/2,this.aim.position.y=.06,t.add(this.aim);let r=this.NP=1400,o=new we;this.pp=new Float32Array(r*3),this.pc=new Float32Array(r*3),this.pv=new Float32Array(r*3),this.pl=new Float32Array(r);for(let a=0;a<r;a++)this.pp[a*3+1]=-100;o.setAttribute("position",new ve(this.pp,3)),o.setAttribute("color",new ve(this.pc,3)),this.points=new Ma(o,new Js({size:6,vertexColors:!0,sizeAttenuation:!1,toneMapped:!1})),this.points.frustumCulled=!1,t.add(this.points),this.pi=0,this.flying=[]}castAll(t,e=!0,i=!1){t.traverse(s=>{s.isMesh&&(s.castShadow=e,s.receiveShadow=i)})}blob(t){this.shadowTex||(this.shadowTex=bn(this.makeCanvas,64,64,i=>{let s=i.createRadialGradient(32,32,2,32,32,31);s.addColorStop(0,"rgba(60,30,10,0.55)"),s.addColorStop(1,"rgba(60,30,10,0)"),i.fillStyle=s,i.fillRect(0,0,64,64)})),this.shadowMat||(this.shadowMat=new ye({map:this.shadowTex,transparent:!0,depthWrite:!1}));let e=new kt(new Ye(t*2,t*2),this.shadowMat);return e.rotation.x=-Math.PI/2,e.position.y=.04,e.renderOrder=1,e.visible=!this.shadows,this.blobs.push(e),e}glow(t,e){this.glowTex||(this.glowTex=bn(this.makeCanvas,64,64,s=>{let r=s.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.25,"rgba(255,255,255,0.55)"),r.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=r,s.fillRect(0,0,64,64)}));let i=new ya(new Zs({map:this.glowTex,color:t,transparent:!0,blending:Jr,depthWrite:!1,toneMapped:!1,fog:!1}));return i.scale.setScalar(e),i}pool(t,e){let i=[];for(let r=0;r<e;r++){let o=t();o.visible=!1,this.castAll(o),this.scene.add(o),i.push(o)}let s=0;return{begin(){s=0},get(){let r=i[s++];return r&&(r.visible=!0),r},end(){for(let r=s;r<i.length;r++)i[r].visible=!1},list:i}}buildLand(){let t=this.out,e=this.makeCanvas,i=bn(e,512,512,(D,C,N)=>{D.fillStyle="#e2b47a",D.fillRect(0,0,C,N);for(let O=0;O<3200;O++){let V=Math.random();D.fillStyle=V<.5?"rgba(176,124,74,0.16)":V<.8?"rgba(255,232,196,0.2)":"rgba(130,92,56,0.18)",D.fillRect(Math.random()*C,Math.random()*N,2+Math.random()*6,1+Math.random()*3)}});i.wrapS=i.wrapT=qn,i.repeat.set(36,36);let s=new kt(new Ye(420,420),new $e({map:i}));s.rotation.x=-Math.PI/2,s.position.z=60,s.receiveShadow=!0,t.add(s);let r=bn(e,256,256,(D,C,N)=>{D.fillStyle="#c99462",D.fillRect(0,0,C,N);for(let O=0;O<1400;O++)D.fillStyle=Math.random()<.5?"rgba(120,80,48,0.16)":"rgba(240,200,150,0.16)",D.beginPath(),D.arc(Math.random()*C,Math.random()*N,1+Math.random()*3,0,7),D.fill()});r.wrapS=r.wrapT=qn,r.repeat.set(9,9);let o=new kt(new _s(Re+1,72,Math.PI,Math.PI),new $e({map:r,transparent:!0,opacity:.85}));o.rotation.x=-Math.PI/2,o.position.y=.02,o.receiveShadow=!0,t.add(o);let a=[];for(let D=0;D<=70;D++){let C=Math.PI*D/70,N=Re+1.1;a.push(Qt(.35+zi(D,3)*.2,D%3?11569764:10122579,Math.cos(C)*N,.1,Math.sin(C)*N,0,D,0,1.3,.55,1))}let l=Vt(a);l.receiveShadow=!0,l.castShadow=!0,t.add(l);let c=bn(e,128,128,(D,C,N)=>{D.fillStyle="#d9c3a0",D.fillRect(0,0,C,N),D.strokeStyle="#b89a72",D.lineWidth=3;for(let O=0;O<=4;O++)D.beginPath(),D.moveTo(O*32,0),D.lineTo(O*32,N),D.stroke(),D.beginPath(),D.moveTo(0,O*32),D.lineTo(C,O*32),D.stroke();D.fillStyle="#2a9d8f",D.fillRect(56,56,16,16)});c.wrapS=c.wrapT=qn,c.repeat.set(4,4);for(let D of rn){let C=D.id==="front"?7.5:5,N=new _s(C,40,0,Math.PI);N.rotateX(-Math.PI/2),N.rotateY(Math.atan2(-D.nx,-D.nz));let O=new kt(N,new $e({map:c}));O.position.set(D.x,.035,D.z),O.receiveShadow=!0,t.add(O)}let h=[],u=(D,C,N,O=0,V=1)=>{let j=D.geometry.clone();j.applyMatrix4(new se().compose(new z(C,0,N),new ln().setFromEuler(new qe(0,O,0)),new z(V,V,V))),h.push(j)},p=Gu(1),f=Vt([X(1.6,.9,1.3,11895642,0,.4,0,.1,.4,.1),X(1,.7,.9,10251079,.5,.9,.2,.2,.9,0)]),m=Vt([Qt(.5,9082192,0,.35,0,0,0,0,1,.7,1),Qt(.35,10464870,.35,.3,.2,0,0,0,1,.7,1)]);for(let D of _r)u(D.k==="cactus"?p:f,D.x,D.z,D.x*.7,D.k==="rock"?D.r/1.2:1);let x=7,d=()=>(x=x*16807%2147483647,x/2147483647);for(let D=0;D<170;D++){let C=d()*Math.PI,N=D<30?6+d()*(Re-8):Re+3+d()*50,O=Math.cos(C)*N*(D<30?1:1.4),V=Math.sin(C)*N;if(D<30){if(V<4||Math.hypot(O,V)<8)continue;u(m,O,V,d()*6,.6+d()*.5)}else u(d()<.3?p:d()<.5?f:m,O,V,d()*6,.8+d()*.9)}let g=Vt(h);g.castShadow=!0,g.receiveShadow=!0,t.add(g);let b=new Ye(520,220,130,55);b.rotateX(-Math.PI/2),b.translate(0,0,-132);let _=b.attributes.position,M=new Float32Array(_.count*3),A=new Ut,S=new Ut(12159582),w=new Ut(9267806),I=new Ut(7300736),k=new Ut(16052735);for(let D=0;D<_.count;D++){let C=_.getX(D),N=_.getZ(D),O=Math.max(0,-N-24),V=Math.min(1,O/120),j=ju(C*.018,N*.02),Q=ju(C*.06+9,N*.06),rt=Math.pow(V,.85)*(60+70*j)+Q*6*Math.min(1,O/10);rt*=Math.min(1,O/6)*.55,Math.abs(C)>60&&O<30&&(rt+=(Math.abs(C)-60)*.12*(1-O/30)*j),_.setY(D,rt);let Ct=rt/60;A.copy(S).lerp(w,Math.min(1,Ct*2.5)).lerp(I,Math.max(0,Math.min(1,Ct*2-.4))),rt>44+Q*6&&A.lerp(k,.85),M[D*3]=A.r,M[D*3+1]=A.g,M[D*3+2]=A.b}b.setAttribute("color",new ve(M,3)),b.computeVertexNormals();let v=new kt(b,new $e({vertexColors:!0}));v.receiveShadow=!0,t.add(v);let T=this.glow(16769184,60);T.position.set(-150,52,-300),T.material.fog=!1,t.add(T);let U=new kt(new _s(9,32),new ye({color:16773576,fog:!1,toneMapped:!1}));U.position.set(-150,52,-301),U.lookAt(0,52,0),t.add(U),this.turbines=[];let H=Zu();for(let D=0;D<11;D++){let C=46+D%4*9+zi(D,1)*4,N=-30+Math.floor(D/4)*16+zi(D,2)*6,O=new ie;O.position.set(C,0,N);let V=new kt(H.geometry,ws);V.castShadow=!0,O.add(V);let j=Ju();j.position.set(0,10.1,.5),j.rotation.y=Math.PI/2;let Q=new ie;Q.add(j),O.add(Q),j.castShadow=!0,O.rotation.y=.2,t.add(O),this.turbines.push(j)}let P=Xu(7.5);for(let[D,C,N]of[[-7,3.5,1],[7,3.5,1.05],[-11.5,2.2,.9],[11.5,2.2,.95],[-19,9.5,.9],[19,9.5,.95],[-29.5,12,1],[29.5,12,1]]){let O=new kt(P.geometry,ws);O.position.set(D,0,C),O.scale.setScalar(N),O.rotation.y=D,O.castShadow=!0,t.add(O)}}buildCasino(){let t=this.out,e=this.makeCanvas,i=this.casino=new ie;t.add(i);let s=15518882,r=14859664,o=11883311,a=2792847,l=12884588,c=[],h=(U,H,P,D)=>{let C=new js(U.map(([O,V])=>new st(O,-V))),N=new Ca(C,{depth:P-H,bevelEnabled:!1});N.rotateX(-Math.PI/2),N.translate(0,H,0),Uu(N,D),c.push(N)};h(jn[0],0,9,s),h(jn[1],0,6.5,r),h(jn[2],0,6.5,r),h([[-15,-16],[15,-16],[15,-4],[-15,-4]],9,13,r),h([[-8,-16],[8,-16],[8,-9],[-8,-9]],13,21,s);let u=(U,H,P,D,C)=>{let N=U.reduce((O,V)=>[O[0]+V[0]/U.length,O[1]+V[1]/U.length],[0,0]);h(U.map(([O,V])=>{let j=O-N[0],Q=V-N[1],rt=Math.hypot(j,Q)||1;return[O+j/rt*D,V+Q/rt*D]}),H,H+P,C)};for(let U of jn)u(U,0,.6,.12,l),u(U,U===jn[0]?8.6:6.1,.55,.25,o),u(U,U===jn[0]?7.2:4.9,.4,.06,a);u([[-15,-16],[15,-16],[15,-4],[-15,-4]],12.6,.5,.25,o),u([[-8,-16],[8,-16],[8,-9],[-8,-9]],20.6,.6,.3,o);let p=new kt(d_(c),ws);p.castShadow=!0,p.receiveShadow=!0,i.add(p);let f=[];for(let U=-19;U<=19;U+=2.2)Math.abs(U)>5.5&&f.push(X(.5,.5,.2,o,U,7.4,.12,0,0,Math.PI/4));for(let U of[-5,-2.6,2.6,5])f.push(At(.32,.38,6.2,10,15983560,U,3.1,2.6),X(.9,.3,.9,l,U,.15,2.6));f.push(X(11.6,.9,3.6,o,0,6.55,1.6),X(11.8,.25,3.8,a,0,6.05,1.6),X(9,1.6,.4,s,0,7.6,3.2));for(let U=0;U<7;U++)f.push(X(9-U*1.2,.25,.42,U%2?o:a,0,8.5+U*.25,3.2));f.push(At(.08,.08,4.5,6,14540253,0,23.25,-12.5),Qt(.16,16765503,0,25.6,-12.5));let m=Vt(f);m.castShadow=!0,m.receiveShadow=!0,i.add(m);let x=[],d=(U,H,P,D,C,N,O)=>{for(let V=U;V<=H+1e-6;V+=C)x.push(X(N,O,.1,16764794,V,P,D))};d(-18,-7,3,.03,2.75,1.5,1.6),d(7,18,3,.03,2.75,1.5,1.6),d(-18,-7,5.6,.03,2.75,1.4,1.1),d(7,18,5.6,.03,2.75,1.4,1.1),d(-13.5,13.5,10.9,-3.97,2.25,1.2,1.3);for(let U=14.5;U<20;U+=2.1)d(-6.5,6.5,U,-8.97,1.85,1.1,1.2);for(let U of[-1,1])for(let H of[.17,.83])for(let P of[2.4,4.4]){let D=-U*.857,C=.514,N=X(1.2,1.2,.1,16764794,0,0,0);N.rotateY(Math.atan2(D,C)),N.translate(U*(20+6*H)+D*.06,P,10*H+C*.06),x.push(N)}this.winMat=new ye({vertexColors:!0,toneMapped:!1});let g=new kt(Qu(x),this.winMat);i.add(g),this.doors={};for(let U of rn){let H=new ie;H.position.set(U.x,0,U.z),H.rotation.y=Math.atan2(U.nx,U.nz);let P=U.w,D=U.id==="front"?3.6:3,C=Vt([X(P+.6,D+.4,.35,13214247,0,(D+.4)/2,.05),X(P,D,.4,1915733,0,D/2,.08),X(.08,D,.45,16765503,0,D/2,.08),X(P*.45,.08,.45,13214247,-P*.25,D*.5,.08),X(P*.45,.08,.45,13214247,P*.25,D*.5,.08)]);C.receiveShadow=!0,H.add(C);let N=new ye({color:16766826,toneMapped:!1}),O=new kt(new _n(P+.8,.28,.3),N);O.position.set(0,D+.6,.18),H.add(O);let V=this.glow(16760944,P+3);V.position.set(0,D+.6,.6),H.add(V);for(let j of[-1,1]){let Q=new kt(new Zn(.22,10,8),N);Q.position.set(j*(P/2+.7),2.3,.35),H.add(Q)}i.add(H),this.doors[U.id]={mat:N,glow:V}}let b=bn(e,1024,256,(U,H,P)=>{U.fillStyle="#5b1f14",U.fillRect(0,0,H,P),U.fillStyle="#2a9d8f",U.fillRect(10,10,H-20,P-20),U.fillStyle="#1b2f3d",U.fillRect(24,24,H-48,P-48),U.textAlign="center",U.textBaseline="middle";let D=120;for(U.font=`900 ${D}px sans-serif`;U.measureText(Ze.name.toUpperCase()).width>H-120&&D>40;)D-=4,U.font=`900 ${D}px sans-serif`;U.shadowColor="#ffb000",U.shadowBlur=18,U.fillStyle="#ffd23f",U.fillText(Ze.name.toUpperCase(),H/2,P*.42),U.shadowBlur=0,U.fillStyle="#ffffff",U.font="800 50px sans-serif",U.fillText(Ze.sub.split("").join(" ")+"  \xB7  RESORT",H/2,P*.8)});this.signMat=new ye({map:b,toneMapped:!1});let _=new kt(new Ye(14,3.5),this.signMat);_.position.set(0,10.6,3.45),i.add(_);let M=Vt([X(14.6,4.1,.5,5971732,0,10.6,3.15),X(.5,2.2,.5,5971732,-5,8.6,3.15),X(.5,2.2,.5,5971732,5,8.6,3.15)]);M.castShadow=!0,i.add(M),this.bulbs=[];let A=new ye({color:16774048,toneMapped:!1}),S=new ye({color:9071162});this.bulbMats=[A,S];let w=new Zn(.12,6,4);for(let U=0;U<40;U++){let H=new kt(w,A),P=U/39;H.position.set(-7.2+P*14.4,12.55,3.5),i.add(H),this.bulbs.push(H)}for(let U=0;U<40;U++){let H=new kt(w,A),P=U/39;H.position.set(-7.2+P*14.4,8.65,3.5),i.add(H),this.bulbs.push(H)}for(let U=0;U<46;U++){let H=new kt(w,A),P=U/45;H.position.set(-5.6+P*11.2,6,3.45),i.add(H),this.bulbs.push(H)}let I=this.glow(16758880,20);I.position.set(0,10.6,5),I.material.opacity=.55,i.add(I);let k=bn(e,256,160,(U,H,P)=>{U.fillStyle="#2a9d8f",U.fillRect(0,0,H,P),U.fillStyle="#c0603a",U.fillRect(0,P*.78,H,P*.22),U.fillStyle="#ffd23f",U.fillRect(0,P*.74,H,P*.05),U.fillStyle="#ffd23f",U.beginPath(),U.arc(H*.72,P*.3,22,0,Math.PI*2),U.fill(),$l(U,H*.47,P*.47,62,"#2b1a10")}),v=new Ye(4.2,2.6,16,4);v.translate(2.1,0,0),this.flagGeo=v,this.flagBase=Float32Array.from(v.attributes.position.array);let T=new kt(v,new $e({map:k,side:mn}));T.position.set(.08,24.2,-12.5),T.rotation.y=.35,T.castShadow=!0,i.add(T),this.flag=T}buildVillage(){let t=this.out,e=new ie;e.position.set(-50,0,-6),t.add(e);let i=new kt(new Zn(16,28,12,0,Math.PI*2,0,Math.PI/2),new $e({color:13212264}));i.scale.set(1,.16,.8),i.receiveShadow=!0,e.add(i);let s=(a,l)=>16*.16*Math.sqrt(Math.max(0,1-a*a/256-l*l/(256*.64))),r=[];for(let[a,l,c,h]of[[-3,-2,1,.6],[2.5,-4,.85,1.2],[5,1.5,.95,2.2],[-6.5,3,.8,.2],[.5,4.5,.9,1.6]]){let u=qu(c);u.position.set(a,s(a,l)-.2,l),u.rotation.y=h,r.push(u)}let o=Yu();o.position.set(-1,s(-1,1)-.1,1),o.rotation.y=.4,r.push(o);for(let[a,l,c]of[[8.5,-3,1],[-9,-1,.9],[9,5,.8],[-3,8,1.1],[3,-8,.9]]){let h=$u(c);h.position.set(a,s(a,l)-.1,l),r.push(h)}for(let a of r)a.castShadow=!0,a.receiveShadow=!0,e.add(a);this.smoke=[];for(let a=0;a<6;a++){let l=this.glow(14209224,1.6);l.material.blending=li,l.material.opacity=.35,l.material.fog=!0,e.add(l),this.smoke.push(l)}this.smokeAt=new z(-1,s(-1,1)+.5,1)}buildRoom(){let t=this.inside,e=this.makeCanvas,i=Se.hx,s=Se.hz,r=bn(e,256,256,(d,g,b)=>{d.fillStyle="#d9bf93",d.fillRect(0,0,g,b),d.globalAlpha=.18,d.fillStyle="#b98f5e";for(let A=0;A<6;A++)d.beginPath(),d.ellipse(g/2,b/2+(A-2.5)*44,g*.7,9,0,0,Math.PI*2),d.fill();d.globalAlpha=1;let _=["#b5734f","#8fa58a","#6fa8a0","#c99566"];for(let A=0;A<4;A++)d.strokeStyle=_[A],d.lineWidth=4,d.beginPath(),d.arc(A%2*g/2+g/4,Math.floor(A/2)*b/2+b/4,38,A*1.3,A*1.3+4.4),d.stroke(),d.lineWidth=2.5,d.beginPath(),d.arc(A%2*g/2+g/4,Math.floor(A/2)*b/2+b/4,22,A*2,A*2+3.6),d.stroke();let M=(A,S,w,I)=>{d.fillStyle=I,d.beginPath();for(let k=0;k<10;k++){let v=k*Math.PI/5-Math.PI/2,T=k%2?w*.45:w;d.lineTo(A+Math.cos(v)*T,S+Math.sin(v)*T)}d.fill()};M(0,0,15,"#c98f5a"),M(g,0,15,"#c98f5a"),M(0,b,15,"#c98f5a"),M(g,b,15,"#c98f5a"),M(g/2,b/2,13,"#7fae9f");for(let[A,S]of[[g/2,8],[g/2,b-8],[8,b/2],[g-8,b/2]])d.fillStyle="#b5734f",d.beginPath(),d.moveTo(A,S-12),d.lineTo(A+8,S),d.lineTo(A,S+12),d.lineTo(A-8,S),d.fill()});r.wrapS=r.wrapT=qn,r.repeat.set(7,4);let o=new kt(new Ye(i*2+6,s*2+6),new $e({map:r}));o.rotation.x=-Math.PI/2,o.receiveShadow=!0,t.add(o);let a=7023162,l=13214247,c=Vt([X(i*2+2,5,1,a,0,2.5,-s-.5),X(i*2+2,.3,1.1,l,0,5.1,-s-.5),X(1,5,s*2,a,-i-.5,2.5,0),X(1,5,s*2,a,i+.5,2.5,0),X(1.1,.3,s*2,l,-i-.5,5.1,0),X(1.1,.3,s*2,l,i+.5,5.1,0),X(i*2+2,.7,.3,l,0,.35,s+.4),X(7,3,.6,3876373,0,1.5,-s+.3),X(6.6,1.4,.1,16771496,0,2.2,-s+.62)]);c.receiveShadow=!0,c.castShadow=!0,t.add(c);let h=bn(e,1024,128,(d,g,b)=>{d.clearRect(0,0,g,b),d.textAlign="center",d.textBaseline="middle",d.font="900 84px sans-serif",d.shadowColor="#ff3bd0",d.shadowBlur=24,d.fillStyle="#ffd1f4",d.fillText(`${Ze.name.toUpperCase()}  \xB7  SAVE THE CASINO`,g/2,b/2)}),u=new kt(new Ye(26,3.25),new ye({map:h,transparent:!0,toneMapped:!1}));u.position.set(0,4.1,-s+.05),t.add(u);let p=bn(e,128,128,(d,g,b)=>{d.fillStyle="#ffffff",d.fillRect(0,0,g,b);let _=["7","\u2605","\u2666","7","\u2663","\u2605"];for(let M=0;M<3;M++)for(let A=0;A<3;A++)d.fillStyle=["#e83f6f","#ffb000","#2e86de","#2ec4b6"][(M+A*2)%4],d.font="900 34px sans-serif",d.textAlign="center",d.textBaseline="middle",d.fillText(_[(M*3+A)%6],22+M*42,22+A*42);d.strokeStyle="#1b1b1b",d.lineWidth=3;for(let M=1;M<3;M++)d.beginPath(),d.moveTo(M*42.6,0),d.lineTo(M*42.6,b),d.stroke()});p.wrapT=qn,this.reels=p;let f=[],m=[];this.bankLights=[],un.forEach((d,g)=>{f.push(X(d.hx*2,.5,d.hz*2,2824768,d.x,.25,d.z),X(d.hx*2-.2,.3,.3,13214247,d.x,2.15,d.z));for(let A of[-1,1])for(let S=0;S<4;S++){let w=d.x-d.hx+.65+S*((d.hx*2-1.3)/3),I=d.z+A*.35,k=[12597547,9323693,3049182,1482885][(S+g)%4];f.push(X(1.05,1.9,.62,k,w,1.2,I),X(1.07,.12,.64,16765503,w,2.2,I),X(.9,.1,.3,1842204,w,.98,I+A*.35));let v=new Ye(.78,.62);v.rotateY(A>0?0:Math.PI),v.translate(w,1.55,I+A*.32),m.push(v)}let b=new ye({color:16774048,toneMapped:!1}),_=new kt(new Li(.16,.16,.36,10),b);_.position.set(d.x,2.5,d.z),t.add(_);let M=this.glow(16765040,2.6);M.position.set(d.x,2.6,d.z),t.add(M),this.bankLights.push({mat:b,glow:M})});let x=Vt(f);x.castShadow=!0,x.receiveShadow=!0,t.add(x),t.add(new kt(Qu(m),new ye({map:p,toneMapped:!1})));for(let d of[-8,0,8])for(let g of[-3,2]){let b=this.glow(16769184,4.2);b.position.set(d,4.6,g),b.material.opacity=.7,t.add(b)}}updateCam(t,e){let i=this.W/this.H,s=Math.tan(Ku*Math.PI/360),r=h_,o=this.cinematic&&this.mode==="out";if(o?r=.03:this.mode==="in"?(r=u_,this.camD=Math.max((Se.hx*2+3)/(2*s*i),(Se.hz*2*Math.sin(r)+6)/(2*s))*1.02):this.camD=Math.min(80,Math.max(24,this.zoom.w/(2*s*i))),this.cam.aspect=i,this.cam.updateProjectionMatrix(),e||!this.camC)this.camC=this.camT.clone(),this.camDC=this.camD,this.pitchC=r;else{let u=Math.min(1,t*(o?1.5:3.5));this.camC.lerp(this.camT,u),this.camDC+=(this.camD-this.camDC)*u,this.pitchC+=(r-this.pitchC)*u}let a=this.camDC,l=this.pitchC;this.cam.position.set(this.camC.x,this.camC.y+a*Math.sin(l),this.camC.z+a*Math.cos(l)),this.cam.lookAt(this.camC);let c=this.camC.x,h=this.mode==="in"?0:Math.min(10,this.camC.z);this.sun.position.set(c-55,70,h-70),this.sun.target.position.set(c,0,h+4),this.sun.target.updateMatrixWorld()}toScreen(t,e,i){return this.v.set(t,e,i).project(this.cam),{x:(this.v.x+1)/2*this.W,y:(1-this.v.y)/2*this.H,on:Math.abs(this.v.x)<1&&Math.abs(this.v.y)<1&&this.v.z<1}}burst(t,e,i,s,r,o=4,a=4,l=1.2){let c=new Ut;for(let h=0;h<s;h++){let u=this.pi;this.pi=(this.pi+1)%this.NP,this.pp[u*3]=t,this.pp[u*3+1]=e,this.pp[u*3+2]=i;let p=Math.random()*Math.PI*2,f=o*(.3+Math.random()*.7);this.pv[u*3]=Math.cos(p)*f,this.pv[u*3+1]=a*(.4+Math.random()*.8),this.pv[u*3+2]=Math.sin(p)*f,c.set(r[Math.random()*r.length|0]),this.pc[u*3]=c.r,this.pc[u*3+1]=c.g,this.pc[u*3+2]=c.b,this.pl[u]=l*(.6+Math.random()*.6)}}onEvent(t){let e=[16726891,16765503,3065014,5999871,16777215,16747586,10906879],i=[15260927,12166911,8381439,16777215];switch(t.t){case"pop":{let s=ge[t.kind]&&ge[t.kind].myst;this.burst(t.x,1.8,t.z,t.boss?180:38,s?i.concat(e.slice(0,2)):e,t.boss?9:4.5,t.boss?9:5,1.4);let r=this.foeObj.get(t.id);if(r&&t.kind!=="dust"){let o=Vt([At(.36,.36,.04,12,s?16183551:9132587,0,0,0),At(.17,.2,.22,10,s?16183551:9132587,0,.12,0)]);if((t.kind==="cop"||t.kind==="sarge")&&(o.geometry=Qt(.24,16777215,0,0,0)),(t.kind==="baron"||t.kind==="mirage")&&o.scale.setScalar(1.8),o.position.set(t.x,3,t.z),this.scene.add(o),this.flying.push({m:o,vx:(Math.random()-.5)*3,vy:6,vz:(Math.random()-.5)*3,t:0,life:1.6}),t.how==="stampede"){let a=Vt([Qt(.5,e[Math.random()*7|0],0,3.2,0,0,0,0,1,1.2,1),X(.02,1.6,.02,16777215,0,2,0),X(.3,.5,.3,12597547,0,1,0)]);a.position.set(t.x,r.y||0,t.z),this.scene.add(a),this.flying.push({m:a,vx:.3,vy:3.5,vz:-.3,t:0,life:2.2,balloon:!0})}}break}case"thwop":this.burst(t.x,1.6,t.z,6,[13840175,16777215],2,2,.4);break;case"thunk":this.burst(t.x,1.5,t.z,4,[16777215,14729344],1.5,1.5,.3);break;case"miss":this.stuckList.push({x:t.x,z:t.z,a:Math.random()*6,t:4}),this.stuckList.length>50&&this.stuckList.shift();break;case"tangle":this.burst(t.x,1,t.z,22,[14729344,16777215],3,2,.7);break;case"fizz":this.burst(t.x,.5,t.z,30,[8257434,12058568,3066993],3,4,1);break;case"deliver":this.burst(t.x,2,t.z,30,[16765503,13840175,1991625,16777215],4,6,1);break;case"pick":this.burst(t.x,.8,t.z,12,[16777215,16765503],2.5,3,.6);break;case"ticket":this.burst(t.x,1.5,t.z,14,[16777215,16774084],3,4,1);break;case"bounce":this.burst(t.x,.3,t.z,18,[13148266,14923640],4,2,.8);break;case"slip":this.burst(t.x,1.6,t.z,26,[16732754,16765503,16777215],3,4,.9);break;case"puff":this.burst(t.x,1.8,t.z,40,i,3.5,4,1);break;case"split":this.burst(t.x,2.2,t.z,50,i,6,3,.9);break;case"whirl":this.burst(t.x,.8,t.z,16,[14200954,12883806,16777215],3,2,.7);break;case"saved":this.burst(0,3,0,200,e,10,10,2);break}}setMode(t){t!==this.mode&&(this.mode=t,this.reset(),this.out.visible=t==="out",this.inside.visible=t==="in",this.scene.fog.near=t==="in"?400:90,this.scene.fog.far=t==="in"?900:260,this.hemi.intensity=t==="in"?1.6:1.25,this.updateCam(0,!0))}draw(t,e,i){this.time+=e;let s=this.time,r=t.tony;if(this.setMode(t.mode),this.mode==="out"){let m=this.cinematic;this.scene.fog.near=m?170:90,this.scene.fog.far=m?600:260}if(this.cinematic&&this.mode==="out"){let m=Math.sin(s*.06)*14;this.camT.set(m,17,-12),this.camD=88}else if(this.mode==="in")this.camT.set(0,0,.8);else{let m=this.zoom.k,x=10;this.camT.set(Math.max(-24,Math.min(24,r.x*m)),0,x+(r.z-x)*m)}if(this.updateCam(e),this.mode==="out"){for(let b of this.turbines)b.rotation.x+=e*1.1;let m=this.flagGeo.attributes.position,x=this.flagBase;for(let b=0;b<m.count;b++){let _=x[b*3];m.array[b*3+2]=Math.sin(_*1.5-s*5)*.22*(_/4.2)}m.needsUpdate=!0;let d=t.casino/Tn,g=d>.25?1:.5;this.bulbs.forEach((b,_)=>{b.material=(_+Math.floor(s*8))%3!==0&&_*7%10/10<g?this.bulbMats[0]:this.bulbMats[1]});for(let b of rn){let _=this.doors[b.id],M=t.doorHit[b.id]>0,A=Math.sin(s*22)>0;_.mat.color.setHex(M?A?16722474:16769184:16766826),_.glow.material.color.setHex(M?16724016:16760944),_.glow.scale.setScalar((b.w+3)*(M?1.5:1))}this.signMat.color.setScalar(d<.5&&Math.sin(s*23)>.6?.5:1),this.smoke.forEach((b,_)=>{let M=(s*.25+_/6)%1;b.position.set(this.smokeAt.x+Math.sin(M*5+_)*.6*M,this.smokeAt.y+M*7,this.smokeAt.z-M*2),b.scale.setScalar(1+M*3),b.material.opacity=.35*(1-M)})}else this.reels.offset.y=s*1.7%1,this.bankLights.forEach((m,x)=>{let d=t.jam.has(x);m.mat.color.setHex(d?Math.sin(s*20)>0?16719904:16777215:(Math.floor(s*3)+x)%3?16774048:16751164),m.glow.material.color.setHex(d?16724016:16765040),m.glow.scale.setScalar(d?4:2.6)});let o=this.tony,a=!!r.onFoot;o.root.position.set(r.x,0,r.z),o.root.rotation.y=-r.face,o.horse.root.visible=!a,o.rider.root.visible=!a,o.walk.root.visible=a;let l=r.gallop*(a?3.2:2.2),c=Math.min(1,r.speed/(a?4:6)),h=Math.atan2(r.aimZ,r.aimX)-r.face;if(h=Math.atan2(Math.sin(h),Math.cos(h)),a?(o.walk.legs.forEach((m,x)=>{m.rotation.z=Math.sin(l+x*Math.PI)*.7*c}),o.walk.upper.position.y=.78+Math.abs(Math.sin(l))*.06*c,o.walk.upper.rotation.y=-Math.max(-1.6,Math.min(1.6,h))):(o.horse.legs.forEach((m,x)=>{m.rotation.z=Math.sin(l+(x<2?0:Math.PI)+x%2*.6)*.7*c}),o.horse.body.position.y=Math.abs(Math.sin(l))*.12*c,o.rider.root.position.y=1.55+Math.abs(Math.sin(l))*.14*c,o.rider.upper.rotation.y=-Math.max(-1.6,Math.min(1.6,h))),this.carried.visible=!a,this.tonyShadow.position.set(r.x,.04,r.z),this.carried.children.forEach((m,x)=>{m.visible=x<r.carry}),o.root.scale.setScalar(1.2*(r.shoe>0?1.06:1)),this.aim.visible=r.aiming&&i.aimLine!==!1,this.aim.visible){let m=Math.atan2(r.aimZ,r.aimX),x=a?10:16;this.aim.scale.x=x,this.aim.position.set(r.x+r.aimX*(x/2+1),.07,r.z+r.aimZ*(x/2+1)),this.aim.rotation.z=-m}this.drawFoes(t,e);let u=a?1.25:1.85;this.arrowPool.begin();for(let m of t.arrows){let x=this.arrowPool.get();if(!x)break;x.position.set(m.x,u,m.z),x.rotation.set(0,-Math.atan2(m.vz,m.vx),0)}this.arrowPool.end(),this.stuckPool.begin();for(let m of this.stuckList){if(m.t-=e,m.t<=0)continue;let x=this.stuckPool.get();if(!x)break;x.position.set(m.x,.15,m.z),x.rotation.set(0,m.a,Math.PI/2-.3)}this.stuckList=this.stuckList.filter(m=>m.t>0),this.stuckPool.end(),this.bolaPool.begin();for(let m of t.bolas){let x=this.bolaPool.get();if(!x)break;x.position.set(m.x,1.6,m.z),x.rotation.set(0,m.spin,0)}this.bolaPool.end(),this.lassoPool.begin(),this.bottlePool.begin();for(let m of t.shots){let x=m.k==="lasso"?this.lassoPool.get():this.bottlePool.get();x&&(x.position.set(m.x,m.y,m.z),x.rotation.set(m.k==="lasso"?0:s*9,m.k==="lasso"?s*12:0,0))}this.lassoPool.end(),this.bottlePool.end(),this.cloudPool.begin();for(let m of t.clouds){let x=this.cloudPool.get();if(!x)break;let d=Math.min(1,(4-m.t)*4)*Math.min(1,m.t);x.position.set(m.x,.2,m.z),x.scale.set(m.r*d,m.r*.45*d+Math.sin(s*6)*.05,m.r*d)}this.cloudPool.end(),this.conePool.begin();for(let m of t.cones){let x=this.conePool.get();if(!x)break;x.position.set(m.x,0,m.z)}this.conePool.end();let p=t.herd;this.herd.forEach((m,x)=>{let d=p&&p.buffalo[x];m.root.visible=!!(d&&d.on),m.root.visible&&(m.root.position.set(d.x,Math.abs(Math.sin(s*9+d.ph))*.25,d.z),m.root.rotation.y=-Math.atan2(p.uz,p.ux),m.legs.forEach((g,b)=>{g.rotation.z=Math.sin(s*14+d.ph+(b<2?0:Math.PI))*.8}),Math.random()<.4&&this.burst(d.x-p.ux,.3,d.z-p.uz,1,[13148266,14923640],1.5,1.5,.7))});let f=new Set;for(let m of t.drops){f.add(m.id);let x=this.dropObj.get(m.id);if(!x){let d=Wu(m.kind);d.scale.setScalar(1.2),this.castAll(d);let g=new kt(new nr(.65,.82,24),this.ringMat);g.rotation.x=-Math.PI/2,g.position.y=.05;let b=new ie;b.add(d,g),this.scene.add(b),x={g:b,m:d},this.dropObj.set(m.id,x)}x.g.position.set(m.x,0,m.z),x.m.rotation.y=s*2,x.m.position.y=.15+Math.sin(s*4+m.id)*.12,x.g.visible=m.t>3||Math.sin(s*20)>0}for(let[m,x]of this.dropObj)f.has(m)||(this.scene.remove(x.g),this.dropObj.delete(m));for(let m=0;m<this.NP;m++)if(!(this.pl[m]<=0)){if(this.pl[m]-=e,this.pl[m]<=0){this.pp[m*3+1]=-100;continue}this.pv[m*3+1]-=9*e,this.pp[m*3]+=this.pv[m*3]*e,this.pp[m*3+1]=Math.max(.05,this.pp[m*3+1]+this.pv[m*3+1]*e),this.pp[m*3+2]+=this.pv[m*3+2]*e,this.pv[m*3]*=.98,this.pv[m*3+2]*=.98}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0;for(let m of this.flying)m.t+=e,m.vy-=(m.balloon?-.5:12)*e,m.m.position.x+=m.vx*e,m.m.position.y+=m.vy*e,m.m.position.z+=m.vz*e,m.balloon||(m.m.rotation.x+=e*8,m.m.rotation.z+=e*5,m.m.position.y<.05&&(m.m.position.y=.05,m.vy=0,m.vx*=.8,m.vz*=.8)),m.t>m.life&&(this.scene.remove(m.m),m.m.geometry.dispose(),m.done=!0);this.flying=this.flying.filter(m=>!m.done),this.gl.render(this.scene,this.cam)}drawFoes(t,e){let i=this.time,s=new Set;for(let r of t.foes){s.add(r.id);let o=this.foeObj.get(r.id),a=ge[r.kind];o||(o=zu(r.kind),o.shadow=this.blob(r.r+.6),this.scene.add(o.root,o.shadow),this.foeRingMat||(this.foeRingMat=new ye({color:16722474,transparent:!0,opacity:.85,depthWrite:!1,toneMapped:!1})),o.ring=new kt(new nr(r.r+.35,r.r+.6,28),this.foeRingMat),o.ring.rotation.x=-Math.PI/2,o.ring.renderOrder=2,this.scene.add(o.ring),o.plungers=[],o.wrap=null,this.foeObj.set(r.id,o),o.base=a.boss?1.1:1.2,(a.myst||r.decoy)&&(o.mat=new $e({vertexColors:!0,transparent:!0,opacity:.8,emissive:3811936}),o.root.traverse(p=>{p.isMesh&&p.material===ws&&(p.material=o.mat)})),this.castAll(o.root,!r.decoy),r.decoy&&(o.shadow.visible=!1)),o.y=r.y||0,o.root.position.set(r.x,o.y,r.z),o.root.rotation.set(0,-r.face,0),o.shadow.position.set(r.x,.04,r.z),o.ring.position.set(r.x,.06,r.z);let l=Math.hypot(r.vx,r.vz)>.3&&r.state!=="mischief",c=i*(r.kind==="cav"||r.kind==="colonel"||r.kind==="haze"?12:9)+r.seed*10;if(o.horse&&o.horse.legs.forEach((p,f)=>{p.rotation.z=l?Math.sin(c+(f<2?0:Math.PI)+f%2*.6)*.7:0}),o.person&&!o.person.mounted&&(o.person.legs.forEach((p,f)=>{p.rotation.z=l?Math.sin(c+f*Math.PI)*.6:0}),o.person.upper.position.y=.78+(l?Math.abs(Math.sin(c))*.06:0),r.state==="mischief"&&(o.person.upper.rotation.z=Math.sin(i*10+r.seed*9)*.25)),o.wheels&&o.wheels.forEach(p=>{p.rotation.z-=Math.hypot(r.vx,r.vz)*e/.35}),o.lights){let p=Math.floor(i*6+r.seed*4)%2;o.lights[0].visible=!!p,o.lights[1].visible=!p}if(o.loop&&(o.loop.rotation.y+=e*10),o.spin&&(o.spin.rotation.y+=e*14,o.spin.position.x=Math.sin(i*7+r.seed*5)*.06),o.mat){let p=.06*Math.sin(i*9+r.seed*20);o.mat.opacity=r.kind==="haze"?Math.max(.12,.82-r.fade*.72)+p:r.decoy?.62+p*2:r.kind==="dust"?.9:.92+p}for(;o.plungers.length<r.plungers.length;){let p=r.plungers[o.plungers.length],f=Gl(),m=a.boss?1:.3,x=(o.horse||o.wheels?1.9:1.1)+p.h*.6;f.position.set(Math.cos(p.a)*m,x,Math.sin(p.a)*m),f.rotation.set(0,-p.a,.15),a.boss&&f.scale.setScalar(1.5),o.root.add(f),o.plungers.push(f)}let h=r.hitT>0?1+r.hitT*.8:1,u=o.base;if(r.spawnT>0&&(u*=Math.max(.05,1-r.spawnT/1.2)),r.state==="pop"){let p=Math.min(1,r.st/.25);u=p<1?o.base*(1+p*.6):0}o.root.scale.set(u*h,u/h,u*h),o.root.visible=u>0,o.shadow.visible=u>0&&!this.shadows&&!r.decoy,o.ring.visible=u>0&&this.mode==="in"&&!r.decoy&&r.state!=="tangled"&&r.state!=="pop",o.ring.visible&&o.ring.scale.setScalar(1+.08*Math.sin(i*6+r.seed*10)),r.state==="tangled"?(o.wrap||(o.wrap=ku(),o.root.add(o.wrap),(o.horse||o.wheels)&&(o.wrap.position.y=1)),o.root.rotation.x=Math.min(1.35,r.st*4)*(r.seed>.5?1:-1)):r.state==="bounce"?o.root.rotation.z=r.st*9:r.stunT>0&&(o.root.rotation.z=Math.sin(i*12)*.12)}for(let[r,o]of this.foeObj)s.has(r)||this.dropFoe(r,o)}dropFoe(t,e){this.scene.remove(e.root,e.shadow,e.ring),e.ring&&e.ring.geometry.dispose(),e.root.traverse(s=>{s.geometry&&s.geometry.dispose()}),e.mat&&e.mat.dispose();let i=this.blobs.indexOf(e.shadow);i>=0&&this.blobs.splice(i,1),this.foeObj.delete(t)}reset(){for(let[t,e]of this.foeObj)this.dropFoe(t,e);for(let[,t]of this.dropObj)this.scene.remove(t.g);this.dropObj.clear();for(let t of this.flying)this.scene.remove(t.m);this.flying=[],this.stuckList=[],this.pl.fill(0);for(let t=0;t<this.NP;t++)this.pp[t*3+1]=-100}};function d_(n){let t=n.map(e=>e.index?e.toNonIndexed():e);for(let e of t){for(let i of Object.keys(e.attributes))["position","normal","color"].includes(i)||e.deleteAttribute(i);e.clearGroups()}return ar(t,!1)}function Qu(n){return ar(n,!1)}var pe='"Segoe UI", Roboto, "Helvetica Neue", sans-serif',Ba=class{constructor(t){this.c=t,this.x=t.getContext("2d"),this.floats=[],this.banner=null,this.fadeIn=0,this.W=1,this.H=1,this.dpr=1}setSize(t,e,i){this.W=t,this.H=e,this.dpr=Math.min(i||1,2.5),this.c.width=Math.round(t*this.dpr),this.c.height=Math.round(e*this.dpr),this.c.style.width=t+"px",this.c.style.height=e+"px"}float(t,e,i,s,r,o=22,a=1){this.floats.push({text:t,wx:e,wy:i,wz:s,color:r,size:o,t:0,life:a}),this.floats.length>40&&this.floats.shift()}setBanner(t,e,i,s=2.4,r){this.banner={title:t,sub:e,color:i,t:0,dur:s,small:r}}onEvent(t,e){let i=e.tony;switch(t.t){case"pop":this.float(t.boss?"BIG POP!":"POP!",t.x,2.8,t.z,"#fff",t.boss?40:24,.9),this.float("+"+t.pts,t.x,2,t.z,"#ffd23f",18,1.1),t.combo>=4&&t.combo%4===0&&this.float(`${t.combo} in a row!`,i.x,4,i.z,"#7dffb0",22,1.2);break;case"ticket":this.float(`TICKET! -${Math.round(t.dmg)}`,t.x,2.8,t.z,"#ff8080",22,1.3);break;case"pulled":this.float("Pulled over!",t.x,3.4,t.z,"#9cc8ff",24,1.3);break;case"lassoed":this.float("Lassoed!",t.x,3.4,t.z,"#ffd9a0",24,1.2);break;case"deliver":this.float(`+${t.heal} casino`,t.x,3.6,t.z,"#7dffb0",26,1.4);break;case"pick":this.float(t.kind==="chips"?i.carry>=Hi?"Saddlebags full!":"Chips!":Ls[t.kind].name+"!",t.x,2.6,t.z,t.kind==="chips"?"#fff":"#ffd23f",20,1);break;case"tangle":t.n&&this.float(t.n>1?`Bola! x${t.n}`:"Bola!",t.x,3,t.z,"#ffe2a8",26,1.1);break;case"stampede":this.float("STAMPEDE!",i.x,1,i.z,"#ffd23f",40,1.4);break;case"summon":this.float("Reinforcements!",t.x||0,3,t.z||0,"#ffb0b0",20,1.2);break;case"wave":this.setBanner(t.boss?"BOSS WAVE "+t.n:"WAVE "+t.n,t.name,t.boss?"#ff9b6b":"#fff3c4",2.6);break;case"clear":t.inside||this.setBanner("WAVE CLEAR",`+${t.bonus} casino bonus`,"#7dffb0",2.2);break;case"slip":this.float(`Slipped in the ${(rn.find(s=>s.id===t.door)||{name:"doors"}).name.toLowerCase()}!`,t.x,3.4,t.z,"#ff8a80",22,1.5);break;case"goinside":this.setBanner(t.n>1?`${t.n} GOT INSIDE!`:"ONE GOT INSIDE!","Follow them in and save the casino","#ff9b6b",2.4,!0);break;case"inside":this.fadeIn=.7,this.setBanner("SAVE THE CASINO","Clear the gaming floor","#ffd23f",2.4);break;case"saved":this.setBanner("CASINO SAVED!",`+${t.bonus.toLocaleString("en-US")} points, +${Math.round(t.heal)} casino`,"#7dffb0",2.4);break;case"outside":this.fadeIn=.7;break;case"bump":this.float("Bumped!",t.x,3.2,t.z,"#ffd9a0",20,.9);break;case"split":this.float("Which one is real?",t.x,4.4,t.z,"#d9b8ff",22,1.5);break;case"whirl":this.float("Whirled!",t.x,3.2,t.z,"#e8d2a8",20,.9);break}}draw(t,e,i,s,r,o){let a=this.x,l=this.W,c=this.H,h=this.dpr;if(a.setTransform(h,0,0,h,0,0),a.clearRect(0,0,l,c),!t)return;let u=t.tony,p=t.mode==="in",f=Math.min(l,c*1.9)/900;a.textAlign="center",a.textBaseline="middle";for(let C of this.floats){C.t+=r;let N=e.toScreen(C.wx,C.wy+C.t*1.4,C.wz),O=Math.max(0,1-C.t/C.life);a.globalAlpha=O,a.font=`900 ${Math.round(C.size*f*1.15)}px ${pe}`,a.lineWidth=4*f,a.strokeStyle="rgba(40,20,10,0.85)",a.strokeText(C.text,N.x,N.y),a.fillStyle=C.color,a.fillText(C.text,N.x,N.y)}if(a.globalAlpha=1,this.floats=this.floats.filter(C=>C.t<C.life),u.sayT>0&&u.say){let C=rr.find(N=>N.when===u.say);if(C){let N=e.toScreen(u.x,4.6,u.z),O=Math.min(1,u.sayT*2);a.globalAlpha=O,a.font=`900 ${Math.round(30*f)}px ${pe}`;let V=a.measureText(C.words).width;a.font=`italic 600 ${Math.round(15*f)}px ${pe}`;let j=a.measureText(`"${C.english}"`).width,Q=Math.max(V,j)+28*f,rt=62*f,Ct=N.x-Q/2,G=N.y-rt-12*f;a.fillStyle="rgba(255,250,235,0.95)",a.strokeStyle="#7a2e1c",a.lineWidth=3*f,lr(a,Ct,G,Q,rt,14*f),a.fill(),a.stroke(),a.beginPath(),a.moveTo(N.x-9*f,G+rt-1),a.lineTo(N.x,G+rt+12*f),a.lineTo(N.x+9*f,G+rt-1),a.fill(),a.fillStyle="#7a2e1c",a.font=`900 ${Math.round(30*f)}px ${pe}`,a.fillText(C.words,N.x,G+24*f),a.fillStyle="#5a4a3a",a.font=`italic 600 ${Math.round(15*f)}px ${pe}`,a.fillText(`"${C.english}"`,N.x,G+48*f),a.globalAlpha=1}}let m=(C,N,O,V,j=1)=>{let Q=e.toScreen(C,1,N);if(Q.on)return;let rt=l/2,Ct=c/2,G=Q.x-rt,nt=Q.y-Ct,mt=Math.min((l/2-34*f)/Math.abs(G||1e-6),(c/2-34*f)/Math.abs(nt||1e-6)),St=rt+G*mt,Mt=Ct+nt*mt,_t=Math.atan2(nt,G);a.save(),a.translate(St,Mt),a.rotate(_t),a.scale(j,j),a.fillStyle=O,a.strokeStyle="rgba(40,20,10,0.8)",a.lineWidth=2*f,a.beginPath(),a.moveTo(16*f,0),a.lineTo(-10*f,-12*f),a.lineTo(-5*f,0),a.lineTo(-10*f,12*f),a.closePath(),a.fill(),a.stroke(),a.restore(),V&&(a.font=`800 ${Math.round(13*f)}px ${pe}`,a.fillStyle="#fff",a.fillText(V,St-Math.cos(_t)*26*f,Mt-Math.sin(_t)*22*f))},x=0;for(let C of t.foes)!p&&C.state!=="mischief"&&C.state!=="pop"&&C.state!=="gone"&&m(C.x,C.z,"#ffb74d",null,ge[C.kind].boss?.9:.6);for(let C of t.foes)if(C.state==="mischief"){x++,m(C.x,C.z,"#ff5252");let N=e.toScreen(C.x,ge[C.kind].boss?4.2:3,C.z);if(N.on){let O=(9+Math.sin(e.time*10+C.id)*1.5)*f;a.fillStyle="#ff3b3b",a.strokeStyle="#fff",a.lineWidth=2*f,a.beginPath(),a.arc(N.x,N.y,O,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#fff",a.font=`900 ${Math.round(13*f)}px ${pe}`,a.fillText("!",N.x,N.y+1*f)}}p||m(0,0,"#ffd23f","Casino");let d=Math.min(l*.42,420*f),g=(l-d)/2,b=12*f,_=18*f,M=t.casino/Tn;a.font=`900 ${Math.round(14*f)}px ${pe}`,a.fillStyle="#fff3c4",a.strokeStyle="rgba(40,20,10,0.9)",a.lineWidth=3*f;let A=`${Ze.name.toUpperCase()} ${Ze.sub}`;a.strokeText(A,l/2,b+6*f),a.fillText(A,l/2,b+6*f),lr(a,g,b+16*f,d,_,_/2),a.fillStyle="rgba(30,15,8,0.7)",a.fill();let S=t.casinoHitT>0&&Math.sin(e.time*40)>0;if(lr(a,g+3*f,b+19*f,Math.max(0,(d-6*f)*M),_-6*f,(_-6*f)/2),a.fillStyle=S?"#ffffff":M>.5?"#3ddc84":M>.25?"#ffc93c":"#ff5252",a.fill(),a.font=`800 ${Math.round(12*f)}px ${pe}`,a.fillStyle="#fff",a.fillText(`${Math.ceil(t.casino)} / ${Tn}`,l/2,b+16*f+_/2),x){a.font=`800 ${Math.round(13*f)}px ${pe}`,a.fillStyle="#ff8a80",a.strokeStyle="rgba(40,20,10,0.85)",a.lineWidth=3*f;let C=p?`${x} jamming the slot machines!`:`${x} making mischief at the doors!`,N=b+(t.foes.some(O=>ge[O.kind].boss&&!O.decoy&&O.state!=="pop")?84:50)*f;a.strokeText(C,l/2,N),a.fillText(C,l/2,N)}let w=t.foes.find(C=>ge[C.kind].boss&&!C.decoy&&C.state!=="pop");if(w){let C=Math.min(l*.36,360*f),N=b+58*f;a.font=`900 ${Math.round(14*f)}px ${pe}`,a.fillStyle="#ffb38a",a.strokeStyle="rgba(40,20,10,0.9)",a.lineWidth=3*f,a.strokeText(ge[w.kind].name,l/2,N-14*f),a.fillText(ge[w.kind].name,l/2,N-14*f),lr(a,(l-C)/2,N,C,12*f,6*f),a.fillStyle="rgba(30,15,8,0.7)",a.fill(),lr(a,(l-C)/2+2*f,N+2*f,(C-4*f)*Math.max(0,w.hp/w.maxHp),8*f,4*f),a.fillStyle="#ff9b6b",a.fill()}let I=s.swap?l-12*f:64*f,k=s.swap?"right":"left";a.textAlign=k,a.font=`900 ${Math.round(17*f)}px ${pe}`,a.fillStyle="#fff",a.strokeStyle="rgba(40,20,10,0.85)",a.lineWidth=3*f;let v=`Wave ${Math.max(1,t.wave)}`;a.strokeText(v,I,20*f),a.fillText(v,I,20*f),a.font=`800 ${Math.round(15*f)}px ${pe}`,a.fillStyle="#ffd23f";let T=t.score.toLocaleString("en-US");a.strokeText(T,I,42*f),a.fillText(T,I,42*f);let U=s.swap?64*f:l-12*f,H=s.swap?"left":"right";a.textAlign=H;let P=20*f;if(u.carry>0){a.font=`900 ${Math.round(15*f)}px ${pe}`,a.fillStyle=u.carry>=Hi?"#7dffb0":"#fff";let C=`Chips ${u.carry}/${Hi}`;a.strokeText(C,U,P),a.fillText(C,U,P),P+=18*f,a.font=`700 ${Math.round(11*f)}px ${pe}`,a.fillStyle="#fff3c4";let N=p?"Return them outside":"Ride them to the casino";a.strokeText(N,U,P),a.fillText(N,U,P),P+=20*f}for(let C of["triple","rapid","shoe"])if(u[C]>0){a.font=`800 ${Math.round(13*f)}px ${pe}`,a.fillStyle="#ffd23f";let N=`${Ls[C].name} ${Math.ceil(u[C])}s`;a.strokeText(N,U,P),a.fillText(N,U,P),P+=18*f}if(u.slowT>0&&u.why){a.font=`800 ${Math.round(13*f)}px ${pe}`,a.fillStyle="#ffb0b0";let C=u.why==="lasso"?"Lassoed: slow!":u.why==="ticket"?"Getting a ticket...":u.why==="dust"?"Caught in a dust devil!":u.why==="bump"?"Bumped!":"Traffic cone!";a.strokeText(C,U,P),a.fillText(C,U,P)}if(a.textAlign="center",this.banner){let C=this.banner;C.t+=r;let N=Math.min(1,C.t*4,(C.dur-C.t)*3);if(N>0){a.globalAlpha=N;let O=Math.max(78*f,c*.21);a.font=`900 italic ${Math.round((C.small?40:46)*f)}px ${pe}`,a.lineWidth=6*f,a.strokeStyle="rgba(60,25,10,0.9)",a.strokeText(C.title,l/2,O),a.fillStyle=C.color,a.fillText(C.title,l/2,O),C.sub&&(a.font=`800 ${Math.round(19*f)}px ${pe}`,a.lineWidth=4*f,a.strokeText(C.sub,l/2,O+38*f),a.fillStyle="#fff",a.fillText(C.sub,l/2,O+38*f)),a.globalAlpha=1}C.t>C.dur&&(this.banner=null)}if(t.phase==="break"&&!this.banner){a.font=`800 ${Math.round(16*f)}px ${pe}`,a.fillStyle="#fff3c4",a.strokeStyle="rgba(40,20,10,0.85)",a.lineWidth=3*f;let C=`Next wave in ${Math.ceil(t.phaseT)}`;a.strokeText(C,l/2,c*.21),a.fillText(C,l/2,c*.21)}if(p&&t.phase==="inside"){a.font=`800 ${Math.round(14*f)}px ${pe}`,a.fillStyle="#fff3c4",a.strokeStyle="rgba(40,20,10,0.85)",a.lineWidth=3*f;let N=`${t.foes.filter(V=>V.state!=="pop"&&V.state!=="gone"&&!V.decoy).length} left on the floor`,O=b+50*f+(x?20*f:0);a.strokeText(N,l/2,O),a.fillText(N,l/2,O)}let D=0;(t.phase==="toinside"||t.phase==="tooutside")&&(D=Math.max(0,Math.min(1,1-t.phaseT/.8))),this.fadeIn>0&&(D=Math.max(D,Math.min(1,this.fadeIn/.7)),this.fadeIn-=r),D>0&&(a.globalAlpha=D,a.fillStyle="#120806",a.fillRect(0,0,l,c),a.globalAlpha=1),!o&&this.drawControls(a,t,i,s,f)}drawControls(t,e,i,s,r){let o=e.tony,a=i.R;for(let[f,m]of[[i.move,"RIDE"],[i.aim,"AIM"]]){if(!(s.showSticks==="always"||f.on)){t.globalAlpha=.28,t.strokeStyle="#fff",t.lineWidth=2*r,t.beginPath(),t.arc(f.hx,f.hy,a*.55,0,Math.PI*2),t.stroke(),t.font=`800 ${Math.round(11*r)}px ${pe}`,t.fillStyle="#fff",t.fillText(m,f.hx,f.hy),t.globalAlpha=1;continue}t.globalAlpha=.42,t.fillStyle="rgba(30,15,8,0.6)",t.beginPath(),t.arc(f.bx,f.by,a,0,Math.PI*2),t.fill(),t.strokeStyle="#fff3c4",t.lineWidth=2.5*r,t.stroke();let d=f.x-f.bx,g=f.y-f.by,b=Math.hypot(d,g),_=b>a?a/b:1;t.globalAlpha=.8,t.fillStyle=f===i.aim?"#ff6b6b":"#fff3c4",t.beginPath(),t.arc(f.bx+d*_,f.by+g*_,a*.42,0,Math.PI*2),t.fill(),t.globalAlpha=1}let l=i.btn.bola,c=o.bola>0;t.globalAlpha=c?.95:.45,t.fillStyle=l.id>=0?"#ffd23f":"rgba(60,30,15,0.75)",t.beginPath(),t.arc(l.x,l.y,l.r,0,Math.PI*2),t.fill(),t.strokeStyle="#ffe2a8",t.lineWidth=3*r,t.stroke(),t.fillStyle="#c8a165";for(let f=0;f<3;f++){let m=f*2.09+(a&&0)-1.57;t.beginPath(),t.arc(l.x+Math.cos(m)*l.r*.38,l.y-4*r+Math.sin(m)*l.r*.38,l.r*.16,0,Math.PI*2),t.fill()}t.strokeStyle="#ffe2a8",t.lineWidth=1.5*r,t.beginPath();for(let f=0;f<3;f++){let m=f*2.09-1.57;t.moveTo(l.x,l.y-4*r),t.lineTo(l.x+Math.cos(m)*l.r*.38,l.y-4*r+Math.sin(m)*l.r*.38)}t.stroke(),t.font=`900 ${Math.round(12*r)}px ${pe}`,t.fillStyle="#fff",t.fillText(`BOLA ${o.bola}`,l.x,l.y+l.r*.62);let h=i.btn.stampede,u=o.meter>=1;t.globalAlpha=u?1:.7,t.fillStyle=u?Math.sin(performance.now()/120)>0?"#ffd23f":"#ff9b3d":"rgba(60,30,15,0.75)",t.beginPath(),t.arc(h.x,h.y,h.r,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(255,255,255,0.25)",t.lineWidth=5*r,t.beginPath(),t.arc(h.x,h.y,h.r-3*r,0,Math.PI*2),t.stroke(),t.strokeStyle="#ffd23f",t.beginPath(),t.arc(h.x,h.y,h.r-3*r,-Math.PI/2,-Math.PI/2+Math.PI*2*o.meter),t.stroke(),$l(t,h.x,h.y-3*r,h.r*.42,u?"#3a1f0e":"#e8c9a0"),t.font=`900 ${Math.round(10*r)}px ${pe}`,t.fillStyle="#fff",t.fillText(u?"STAMPEDE!":`${Math.floor(o.meter*100)}%`,h.x,h.y+h.r*.66),t.globalAlpha=1;let p=i.btn.pause;t.globalAlpha=.75,t.fillStyle="rgba(30,15,8,0.6)",t.beginPath(),t.arc(p.x,p.y,p.r,0,Math.PI*2),t.fill(),t.fillStyle="#fff",t.fillRect(p.x-7*r,p.y-8*r,5*r,16*r),t.fillRect(p.x+2*r,p.y-8*r,5*r,16*r),t.globalAlpha=1}};function lr(n,t,e,i,s,r){n.beginPath(),n.roundRect?n.roundRect(t,e,Math.max(0,i),s,Math.min(r,i/2,s/2)):n.rect(t,e,Math.max(0,i),s)}var tf={small:52,medium:64,large:78};function ef(){return{id:-1,bx:0,by:0,x:0,y:0,hx:0,hy:0,on:!1}}var Ha=class{constructor(){this.move=ef(),this.aim=ef(),this.btn={bola:{x:0,y:0,r:30,id:-1},stampede:{x:0,y:0,r:30,id:-1},pause:{x:0,y:0,r:22,id:-1}},this.taps=[],this.W=1,this.H=1,this.S={}}layout(t,e,i){this.W=t,this.H=e,this.S=i;let s=this.R=tf[i.stickSize]||tf.medium,r=i.swap?this.aim:this.move,o=i.swap?this.move:this.aim,a=s*1.5,l=e-s*1.4;r.hx=a,r.hy=l,o.hx=t-a,o.hy=l;for(let p of[r,o])p.on||(p.bx=p.hx,p.by=p.hy,p.x=p.bx,p.y=p.by);let c=!i.swap,h=Math.max(28,s*.52),u=c?t-h*1.4:h*1.4;this.btn.bola.r=h,this.btn.stampede.r=h*1.08,this.btn.bola.x=u,this.btn.bola.y=Math.min(e-s*2.9-h,e*.5),this.btn.stampede.x=u+(c?-1:1)*h*2.5,this.btn.stampede.y=this.btn.bola.y-h*.9,this.btn.pause.x=c?30:t-30,this.btn.pause.y=28}sideOf(t){return t<this.W/2!==!!this.S.swap?this.move:this.aim}down(t,e,i){for(let[r,o]of Object.entries(this.btn))if(Math.hypot(e-o.x,i-o.y)<o.r*1.3){o.id=t,this.taps.push(r);return}let s=this.sideOf(e);if(!s.on){if(s.id=t,s.on=!0,this.S.sticks==="fixed")s.bx=s.hx,s.by=s.hy;else{let r=this.R;s.bx=Math.max(r*.9,Math.min(this.W-r*.9,e)),s.by=Math.max(r*.9,Math.min(this.H-r*.9,i))}this.moveTo(s,e,i)}}moveTo(t,e,i){let s=this.R,r=e-t.bx,o=i-t.by,a=Math.hypot(r,o);if(a>s&&this.S.sticks!=="fixed"){let l=(a-s)/a;t.bx+=r*l,t.by+=o*l}t.x=e,t.y=i}moveEv(t,e,i){for(let s of[this.move,this.aim])s.on&&s.id===t&&this.moveTo(s,e,i)}up(t){for(let e of Object.values(this.btn))e.id===t&&(e.id=-1);for(let e of[this.move,this.aim])e.on&&e.id===t&&(e.on=!1,e.id=-1,e.bx=e.hx,e.by=e.hy,e.x=e.bx,e.y=e.by)}releaseAll(){for(let t of[this.move,this.aim])t.on=!1,t.id=-1,t.bx=t.hx,t.by=t.hy,t.x=t.bx,t.y=t.by;for(let t of Object.values(this.btn))t.id=-1;this.taps.length=0}raw(t){return t.on?{x:(t.x-t.bx)/this.R,y:(t.y-t.by)/this.R}:{x:0,y:0}}moveVec(){let t=this.raw(this.move),e=Math.hypot(t.x,t.y),i=.14;if(e<i)return{x:0,y:0};let s=Math.atan2(t.y,t.x),r=Math.min(1,(e-i)/(.8-i));return r=Math.pow(r,1.2),{x:Math.cos(s)*r,y:Math.sin(s)*r}}aimVec(){let t=this.raw(this.aim),e=Math.hypot(t.x,t.y);return!this.aim.on||e<.2?null:{x:t.x/e,y:t.y/e}}};function Zl(n,t){return{x:n,z:t}}var Va=class{constructor(){this.ac=null,this.vol=.8,this.music=!0,this.beatT=0,this.step=0,this.hoofT=0}unlock(){if(this.ac){this.ac.state==="suspended"&&this.ac.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{this.ac=new t,this.out=this.ac.createGain(),this.out.gain.value=this.vol,this.out.connect(this.ac.destination);let e=this.ac.sampleRate,i=this.ac.createBuffer(1,e,e),s=i.getChannelData(0);for(let r=0;r<e;r++)s[r]=Math.random()*2-1;this.noise=i}catch{this.ac=null}}setVolume(t){this.vol=t,this.out&&(this.out.gain.value=t)}pause(){this.ac&&this.ac.state==="running"&&this.ac.suspend()}resume(){this.ac&&this.ac.state==="suspended"&&this.ac.resume()}tone(t,e,i,s,r=.3,o=0){if(!this.ac||this.vol<=0)return;let a=this.ac.currentTime+o,l=this.ac.createOscillator(),c=this.ac.createGain();l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(Math.max(20,i),a+s),c.gain.setValueAtTime(r,a),c.gain.exponentialRampToValueAtTime(.001,a+s),l.connect(c),c.connect(this.out),l.start(a),l.stop(a+s+.02)}hiss(t,e,i=2e3,s="bandpass",r=0){if(!this.ac||this.vol<=0)return;let o=this.ac.currentTime+r,a=this.ac.createBufferSource(),l=this.ac.createBiquadFilter(),c=this.ac.createGain();a.buffer=this.noise,l.type=s,l.frequency.value=i,l.Q.value=1.2,c.gain.setValueAtTime(e,o),c.gain.exponentialRampToValueAtTime(.001,o+t),a.connect(l),l.connect(c),c.connect(this.out),a.start(o,Math.random()*.5),a.stop(o+t+.02)}event(t){switch(t.t){case"fire":this.tone("triangle",520,260,.09,.12),this.hiss(.05,.05,3e3);break;case"thwop":this.tone("sine",180,520,.12,.3);break;case"hit":this.tone("sine",220,600,.1,t.boss?.3:.2);break;case"pop":this.hiss(.12,t.boss?.7:.4,1800,"highpass"),this.tone("square",900,120,.08,.12),t.combo>=4&&this.tone("triangle",660+Math.min(12,t.combo)*40,990,.15,.08,.05);break;case"bola":for(let e=0;e<4;e++)this.hiss(.08,.15,700+e*100,"bandpass",e*.09);break;case"tangle":this.tone("sawtooth",300,90,.35,.12);break;case"stampede":for(let e=0;e<14;e++)this.tone("sine",70,40,.2,.35,e*.11),this.hiss(.15,.12,300,"lowpass",e*.11);break;case"pick":this.tone("triangle",880,1320,.1,.15),this.tone("triangle",1320,1760,.1,.12,.07);break;case"deliver":[523,659,784,1046].forEach((e,i)=>this.tone("square",e,e,.12,.08,i*.07)),this.hiss(.4,.08,6e3,"highpass",.1);break;case"siren":for(let e=0;e<3;e++)this.tone("sawtooth",700,1100,.25,.06,e*.5),this.tone("sawtooth",1100,700,.25,.06,e*.5+.25);break;case"pulled":this.tone("square",1200,1200,.08,.1),this.tone("square",900,900,.12,.1,.1);break;case"ticket":this.hiss(.2,.15,4e3),this.tone("triangle",400,300,.15,.1);break;case"lassoed":this.tone("sawtooth",200,400,.2,.1),this.hiss(.2,.12,900);break;case"throw":this.hiss(.1,.06,1200);break;case"fizz":this.hiss(.6,.15,5e3,"highpass");break;case"mischief":this.tone("square",150,130,.06,.05);break;case"summon":[392,523,659].forEach((e,i)=>this.tone("square",e,e,.14,.08,i*.12));break;case"wave":t.boss?[262,262,392,330].forEach((e,i)=>this.tone("sawtooth",e,e,.2,.1,i*.2)):[392,523].forEach((e,i)=>this.tone("triangle",e,e,.18,.12,i*.15));break;case"clear":[523,659,784,659,1046].forEach((e,i)=>this.tone("triangle",e,e,.16,.12,i*.1));break;case"cry":t.when==="battle"&&(this.tone("sawtooth",300,520,.35,.08),this.tone("sawtooth",520,640,.45,.08,.35));break;case"slip":this.tone("square",660,220,.3,.1),this.hiss(.25,.1,1500);break;case"goinside":[330,294,262].forEach((e,i)=>this.tone("sawtooth",e,e,.18,.09,i*.16));break;case"inside":[262,330,392,523].forEach((e,i)=>this.tone("square",e,e,.1,.07,i*.08));break;case"saved":[523,659,784,1046,784,1046,1318].forEach((e,i)=>this.tone("triangle",e,e,.16,.12,i*.09)),this.hiss(.6,.08,7e3,"highpass",.3);break;case"bump":this.tone("sine",160,90,.12,.2);break;case"split":this.tone("sine",900,1800,.3,.08),this.tone("sine",1800,900,.3,.08,.15);break;case"puff":this.hiss(.18,.2,3500,"highpass"),this.tone("sine",1200,400,.12,.06);break;case"whirl":this.hiss(.5,.12,600,"bandpass");break;case"gameover":[392,330,262,196].forEach((e,i)=>this.tone("triangle",e,e*.98,.35,.14,i*.3));break}}tick(t,e){if(!this.ac||this.vol<=0||!e)return;let i=e.tony.speed;if(i>1&&(this.hoofT-=t*(i/3.2),this.hoofT<=0&&(this.hoofT=.33,this.tone("sine",140,70,.05,.12),this.tone("sine",120,60,.05,.1,.08))),!(!this.music||e.over)&&(this.beatT-=t,this.beatT<=0)){let s=e.spec&&e.spec.boss?.2:.25;this.beatT+=s;let r=this.step++%16;r%4===0&&this.tone("sine",110,50,.18,.2),r%4===2&&this.tone("sine",150,80,.1,.09),(r===6||r===14)&&this.hiss(.06,.04,6e3,"highpass");let o=[55,55,65.4,73.4][Math.floor(this.step/16)%4];(r===0||r===10)&&this.tone("triangle",o*2,o*2,.22,.06)}}};var nf="2.0.1",Jn=window.TonyNative,Fi={get(n){try{let t=Jn?Jn.load(n):localStorage.getItem("ts_"+n);return t==null?null:JSON.parse(t)}catch{return null}},set(n,t){try{let e=JSON.stringify(t);Jn?Jn.save(n,e):localStorage.setItem("ts_"+n,e)}catch{}}},p_={sticks:"floating",stickSize:"medium",swap:!1,showSticks:"touched",aimAssist:"light",aimLine:!0,zoom:"normal",quality:"high",sfx:.8,music:!0,vibrate:!0},en={...p_,...Fi.get("settings")||{}},Ts=Fi.get("scores")||{},Ln=Fi.get("save"),As=document.getElementById("scene"),m_=document.getElementById("hud"),Xa=document.getElementById("ui"),g_=window.__tsMakeCanvas||((n,t)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e}),pi=new ka(As,g_),Rs=new Ba(m_),hn=new Ha,Fe=new Va;Fe.setVolume(en.sfx);Fe.music=en.music;var te=null,tn=null,x_=Mc(.8),Wa=null,Kt="title",Cs=!1,In=0,qa=0,Kl=0,jl=!1,Ql=!1,ec=new Set;function hr(){let n=window.innerWidth,t=window.innerHeight,e=window.devicePixelRatio||1;pi.setSize(n,t,e,en),Rs.setSize(n,t,e),hn.layout(n,t,en)}window.addEventListener("resize",hr);function Pn(n){if(en.vibrate)try{Jn&&Jn.vibrate?Jn.vibrate(n):navigator.vibrate&&navigator.vibrate(n)}catch{}}function __(){Fi.set("settings",en)}var nc=n=>({x:n.clientX,y:n.clientY,id:n.pointerId==null?1:n.pointerId});As.addEventListener("pointerdown",n=>{if(Fe.unlock(),Kt!=="play"||Cs)return;let t=nc(n);try{As.setPointerCapture&&As.setPointerCapture(t.id)}catch{}hn.down(t.id,t.x,t.y),n.preventDefault()});As.addEventListener("pointermove",n=>{if(Kt==="play"){let t=nc(n);hn.moveEv(t.id,t.x,t.y)}});for(let n of["pointerup","pointercancel","lostpointercapture"])As.addEventListener(n,t=>hn.up(nc(t).id));Xa.addEventListener("pointerdown",()=>Fe.unlock());window.addEventListener("keydown",n=>{ec.add(n.key.toLowerCase()),(n.key==="Escape"||n.key==="p")&&Ya(),Kt==="play"&&((n.key==="q"||n.key===" ")&&(jl=!0),n.key==="e"&&(Ql=!0))});window.addEventListener("keyup",n=>ec.delete(n.key.toLowerCase()));document.addEventListener("contextmenu",n=>n.preventDefault());function v_(){let n=hn.moveVec(),t=hn.aimVec(),e=n.x,i=n.y,s=t?t.x:0,r=t?t.y:0,o=!!t,a=_=>ec.has(_)?1:0,l=a("d")-a("a"),c=a("s")-a("w");if(l||c){let _=Math.hypot(l,c);e=l/_,i=c/_}let h=a("arrowright")-a("arrowleft"),u=a("arrowdown")-a("arrowup");if(h||u){let _=Math.hypot(h,u);s=h/_,r=u/_,o=!0}let p=Zl(e,i),f=Zl(s,r),m=f.x,x=f.z;if(o&&en.aimAssist!=="off"&&te){let _=te.tony,M=en.aimAssist==="strong"?.32:.17,A=null,S=1e9,w=Math.atan2(x,m);for(let I of te.foes){if(I.state==="pop"||I.state==="tangled"||I.state==="bounce")continue;let k=I.x-_.x,v=I.z-_.z,T=Math.hypot(k,v);if(T>16)continue;let U=Math.atan2(v,k)-w;U=Math.atan2(Math.sin(U),Math.cos(U)),Math.abs(U)<M&&T+Math.abs(U)*20<S&&(S=T+Math.abs(U)*20,A={dx:k+I.vx*T/25,dz:v+I.vz*T/25})}if(A){let I=Math.hypot(A.dx,A.dz);m=A.dx/I,x=A.dz/I}}let d=hn.taps.splice(0),g=jl,b=Ql;jl=Ql=!1;for(let _ of d)_==="bola"?g=!0:_==="stampede"?b=!0:_==="pause"&&cr();return{mx:p.x,mz:p.z,ax:m,az:x,aim:o,bola:g,stampede:b}}function Jl(n,t){for(let e of n.ev)if(pi.onEvent(e),!!t)switch(Rs.onEvent(e,n),Fe.event(e),e.t){case"pop":Pn(e.boss?300:12);break;case"tangle":Pn(40);break;case"stampede":Pn(220);break;case"deliver":Pn(30);break;case"lassoed":case"pulled":Pn(60);break;case"ticket":Pn(90);break;case"slip":Pn(120);break;case"goinside":Pn(160);break;case"saved":Pn(220);break;case"bump":Pn(45);break;case"wave":Ln={...xc(n),wave:e.n},Fi.set("save",Ln);break;case"gameover":b_();break}n.ev.length=0}function sf(n){requestAnimationFrame(sf);let t=Math.min(.05,Math.max(0,(n-qa)/1e3||0));qa=n;let e=tn;if((Kt==="play"||Kt==="over"||Kt==="pause"&&te)&&(e=te),Kt==="play"&&te&&!Cs){In+=t;let i=0;for(;In>=yt&&i<8;){let s=v_();if(vr(te,s),Jl(te,!0),In-=yt,i++,Kt!=="play")break}i>=8&&(In=0),Fe.tick(t,te)}else if(Kt==="over"&&te){if(Kl+=t,vr(te,{mx:0,mz:0}),Jl(te,!1),Wa&&Kl>1.4){let i=Wa;Wa=null,i()}}else if(e===tn&&tn){In+=t;let i=0;for(;In>=yt&&i<4;)vr(tn,x_(tn)),Jl(tn,!1),In-=yt,i++;i>=4&&(In=0),(tn.over||tn.wave>8)&&rf()}pi.cinematic=e===tn,e&&pi.draw(e,t,en),Rs.draw(Kt==="play"||Kt==="pause"?te:null,pi,hn,en,t,Kt!=="play")}function rf(){pi.reset(),tn=Qa({tier:"easy",seed:Math.random()*1e9|0}),tn.phaseT=.5}function Sn(n,t=""){Xa.className=t,Xa.innerHTML=n}function y_(n){let t=Ts[n]||[];return t.length?t[0].score:0}function Ie(n){return String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t])}function Oi(){Kt="title",Cs=!1,tn||rf();let n=Ln&&Ln.wave>1?`<button data-act="continue" class="big">Continue<small>${Ie(Kn[Ln.tier]?.name||"")}, wave ${Ln.wave}</small></button>`:"";Sn(`<div class="panel title">
    <div class="logo">TONY<br>STEELEYES<small>${Ie(Ze.tagline.toUpperCase())}</small></div>
    <div class="tag">Plungers up. Nobody gets hurt.</div>
    <div class="menu">
      <button data-act="play" class="go big">Play</button>${n}
      <div class="row"><button data-act="help">How to play</button><button data-act="scores">Scores</button></div>
      <div class="row"><button data-act="settings">Settings</button><button data-act="words">Tony's words</button></div>
      <div class="row"><button data-act="land">Land of the Cahuilla</button></div>
    </div></div>
    <div class="ver">v${nf}</div><div class="credit">Starring ${Ie(de.name)}</div>`)}function M_(){Kt="tiers",Sn(`<div class="panel wide"><div class="head"><h2>Pick your trail</h2><button data-act="back">Back</button></div>
    <div class="tiers">${Object.entries(Kn).map(([n,t])=>`<button data-tier="${n}" class="big"><b>${t.name}</b><small>${t.blurb}</small><small>Best: ${y_(n).toLocaleString("en-US")}</small></button>`).join("")}</div>
    <p class="dim" style="text-align:center">Every 5th wave brings a boss. Waves keep coming until the casino falls.</p></div>`)}function Ga(n,t){Fe.unlock(),pi.reset(),hn.releaseAll(),te=Qa({tier:n,seed:Math.random()*1e9|0,snap:t}),Kt="play",Cs=!1,In=0,Rs.floats=[],Rs.banner=null,Sn("","play"),hr()}function cr(){Kt==="play"&&(Cs=!0,Kt="pause",hn.releaseAll(),Fe.pause(),Sn(`<div class="panel"><h2>Paused</h2><p>Wave ${te.wave}, score ${te.score.toLocaleString("en-US")}</p>
    <div class="menu"><button data-act="resume" class="go big">Resume</button><button data-act="settings">Settings</button><button data-act="quit">Quit to title</button></div></div>`,"dim"))}function af(){Cs=!1,Kt="play",Fe.resume(),Sn("","play"),qa=performance.now(),In=0}function b_(){Kt="over",Kl=0,hn.releaseAll();let n=Ts[te.tier]=Ts[te.tier]||[],t={score:te.score,wave:te.wave,date:new Date().toISOString().slice(0,10)};n.push(t),n.sort((r,o)=>o.score-r.score),Ts[te.tier]=n.slice(0,5),Fi.set("scores",Ts),Ln=null,Fi.set("save",null);let e=n[0]===t,i=Tu("defeat")[0],s=i?`<div class="words">${Ie(i.words)}</div><div class="eng">"${Ie(i.english)}"</div><div class="who">Tony's words${i.lang?", "+Ie(i.lang):""}</div>`:"";Wa=()=>{Sn(`<div class="panel">${s}
      <div class="big2">The ${Ie(Ze.name)} fell on wave ${te.wave}</div>
      <p style="text-align:center">Score <span class="key">${te.score.toLocaleString("en-US")}</span>${e?" &nbsp;New best!":""} &nbsp;\xB7&nbsp; ${te.stats.pops} popped &nbsp;\xB7&nbsp; ${te.stats.delivered} chips returned</p>
      <div class="row"><button data-act="again" class="go big">Ride again</button><button data-act="title">Title</button></div></div>`,"dim")}}function S_(){Kt="help";let n=t=>Ie(ge[t].name);Sn(`<div class="panel wide"><div class="head"><h2>How to play</h2><button data-act="back">Back</button></div><div class="scroll">
    <p>Marauders ride in from the desert to make mischief at the doors of the ${Ie(Ze.name)} ${Ie(Ze.sub.toLowerCase())}. The casino sits behind you, and the fight happens on the open half circle in front of it. Every second they spend at a door costs the casino health. If the bar runs out, the game is over.</p>
    <h3>Controls</h3>
    <p><span class="key">Left thumb</span> rides. <span class="key">Right thumb</span> aims, and Tony keeps firing plunger arrows while you hold it. (Settings can swap the sides.)</p>
    <p><span class="key">Bola</span> wraps up a whole bunch at once. You start with 2, get one back after each wave, and some marauders drop more.</p>
    <p><span class="key">Stampede</span> fills as you pop marauders. When it's full, tap it and a buffalo herd thunders through where Tony is aiming.</p>
    <h3>Three doors</h3>
    <p>The casino has front doors and a door on each side wing. The light strip over a door flashes red while marauders work at it. Leave someone at a door too long and they slip inside.</p>
    <h3>Save the casino</h3>
    <p>If anyone got inside, the wave ends with a round on the gaming floor. Tony goes in on foot, among the slot machines and the loud carpet. Some marauders chase him and bump him around, others jam the slot machines. Pop them all to save the casino and win a big bonus.</p>
    <h3>Chips</h3>
    <p>Some marauders drop stacks of casino chips. Ride over them to load the saddlebags (up to 6), then ride up to any door to return them. Each stack heals the casino. On the gaming floor, chips heal it the moment you pick them up.</p>
    <h3>Who's coming</h3>
    <p><span class="key">${n("hand")}s</span> walk in and tie up the doors. <span class="key">${n("roper")}s</span> throw lassos that slow Tony. <span class="key">${n("cop")}</span> riders weave in, write the casino a ticket and pull Tony over if he gets close. <span class="key">${n("tonic")}s</span> lob fizzy tonic that turns the sand sticky. <span class="key">${n("cav")}s</span> charge in fast.</p>
    <p>Later a strange bunch drifts in at sundown. <span class="key">${n("haze")}s</span> fade in and out, and plungers pass right through them while they're faded. <span class="key">${n("dust")}s</span> spin up and whirl Tony around if he rides too close.</p>
    <p>Every 5th wave a boss shows up: ${n("baron")}, ${n("mirage")}, ${n("doc")}, ${n("colonel")} and ${n("sarge")}. ${n("mirage")} keeps splitting into copies that pop with a puff. Find the real one.</p>
    <h3>Power-ups</h3>
    <p>${Object.values(Ls).map(t=>`<span class="key">${Ie(t.name)}</span>: ${Ie(t.note)}`).join(". ")}.</p>
    <h3>Nobody gets hurt</h3>
    <p>Plungers stick, bolas tangle, buffalo bounce folks into the air, and everyone who's beaten pops like a balloon.</p>
  </div></div>`)}function w_(){Kt="land",Sn(`<div class="panel wide"><div class="head"><h2>Land of the Cahuilla</h2><button data-act="back">Back</button></div><div class="scroll">
    <canvas id="landArt" width="900" height="300" style="width:100%;border-radius:12px;display:block"></canvas>
    <p>The ${Ie(Ze.name)} in this game is made up, but the country around it isn't. The desert, the mountains behind the casino and the palm oases are drawn from the homeland of the Cahuilla people, which reaches from the San Jacinto and Santa Rosa mountains down through the Coachella Valley.</p>
    <p>The little village on the hill, with its round brush-covered homes and shade ramada, is a nod to the way Cahuilla families built along springs and canyons, and it stays well away from the fight.</p>
    <blockquote style="margin:1em 0;padding:.4em 1em;border-left:4px solid #ffd23f;font-style:italic">"The Cahuilla lived around this area from time immemorial."<br><small style="font-style:normal">Katherine Siva Saubel, 1990</small></blockquote>
    <p class="dim">That line comes from a "Land of the Cahuilla" display that ${Ie(de.name.split(" ")[0])} shared with us. Katherine Siva Saubel was a Cahuilla elder, scholar and teacher who spent her life keeping the Cahuilla language and history alive.</p>
  </div></div>`);let n=document.getElementById("landArt");n&&n.getContext&&E_(n)}function E_(n){let t=n.getContext("2d");if(!t)return;let e=n.width,i=n.height,s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#3b2a5a"),s.addColorStop(.45,"#e9826a"),s.addColorStop(.75,"#f6c47e"),s.addColorStop(1,"#f2d9a6"),t.fillStyle=s,t.fillRect(0,0,e,i),t.fillStyle="#fff1c9",t.beginPath(),t.arc(e*.72,i*.58,34,0,Math.PI*2),t.fill();let r=(a,l)=>{t.fillStyle=l,t.beginPath(),t.moveTo(0,i);for(let[c,h]of a)t.lineTo(c*e,h*i);t.lineTo(e,i),t.closePath(),t.fill()};r([[0,.55],[.12,.32],[.2,.2],[.27,.26],[.35,.14],[.44,.3],[.55,.38],[.66,.5],[.8,.44],[.9,.52],[1,.5]],"#7d5d7a"),t.fillStyle="rgba(255,255,255,.75)",t.beginPath(),t.moveTo(.31*e,.2*i),t.lineTo(.35*e,.14*i),t.lineTo(.39*e,.22*i),t.closePath(),t.fill(),r([[0,.7],[.15,.58],[.3,.66],[.5,.62],[.7,.7],[.85,.64],[1,.7]],"#a8746a"),r([[0,.82],[.4,.78],[.7,.84],[1,.8]],"#d9a874");let o=(a,l)=>{t.strokeStyle="#4a3020",t.lineWidth=6,t.beginPath(),t.moveTo(a,i*.86),t.quadraticCurveTo(a+8,i*.86-l/2,a+4,i*.86-l),t.stroke(),t.strokeStyle="#3d5a2a",t.lineWidth=5;for(let c=0;c<7;c++){let h=-Math.PI+c*Math.PI/6;t.beginPath(),t.moveTo(a+4,i*.86-l),t.quadraticCurveTo(a+4+Math.cos(h)*26,i*.86-l-14,a+4+Math.cos(h)*40,i*.86-l+12+Math.abs(Math.sin(h))*-6),t.stroke()}};o(e*.12,110),o(e*.18,90),o(e*.86,120),t.fillStyle="#8a6a3e",t.beginPath(),t.ellipse(e*.45,i*.86,60,48,0,Math.PI,0),t.fill(),t.strokeStyle="#6b4f2a",t.lineWidth=2;for(let a=-4;a<=4;a++)t.beginPath(),t.moveTo(e*.45+a*12,i*.86),t.lineTo(e*.45+a*4,i*.86-46),t.stroke();t.fillStyle="#3a2614",t.beginPath(),t.ellipse(e*.45,i*.86,12,18,0,Math.PI,0),t.fill(),t.fillStyle="#7a5a32",t.fillRect(e*.56,i*.7,110,9),t.fillStyle="#5a3f22";for(let a of[4,50,100])t.fillRect(e*.56+a,i*.72,5,i*.14);t.fillStyle="#c99a62",t.fillRect(0,i*.86,e,i*.14)}function T_(){Kt="words",Sn(`<div class="panel wide"><div class="head"><h2>Tony's words</h2><button data-act="back">Back</button></div><div class="scroll">
    <p>These are ${Ie(de.name)}'s own words, given in his spelling with his English. He shouts them in the game.</p>
    ${rr.map(n=>`<div class="words" style="font-size:5.4vh">${Ie(n.words)}</div><div class="eng">"${Ie(n.english)}"</div><div class="who">${Ie(n.lang||"")}${n.when==="battle"?" \xB7 battle cry":n.when==="defeat"?" \xB7 when the casino falls":""}</div>`).join("")}
  </div></div>`)}function A_(){Kt="scores",Sn(`<div class="panel wide"><div class="head"><h2>Scores</h2><button data-act="back">Back</button></div><div class="cols">
    ${Object.entries(Kn).map(([n,t])=>`<div><h3>${t.name}</h3><table>${(Ts[n]||[]).map((e,i)=>`<tr><td>${i+1}</td><td class="n">${e.score.toLocaleString("en-US")}</td><td>wave ${e.wave}</td></tr>`).join("")||"<tr><td>No rides yet</td></tr>"}</table></div>`).join("")}
  </div></div>`)}var R_=[["sticks","Sticks","Floating sticks start where your thumb lands",[["floating","Floating"],["fixed","Fixed"]]],["stickSize","Stick size","",[["small","Small"],["medium","Medium"],["large","Large"]]],["swap","Sides","Which thumb rides",[[!1,"Ride left"],[!0,"Ride right"]]],["showSticks","Show sticks","",[["touched","When touched"],["always","Always"]]],["aimAssist","Aim help","Nudges plungers toward a marauder near your aim",[["off","Off"],["light","Light"],["strong","Strong"]]],["aimLine","Aim line","",[[!0,"On"],[!1,"Off"]]],["zoom","Camera","",[["near","Close"],["normal","Normal"],["far","Wide"]]],["quality","Graphics","Lower it if the game stutters",[["low","Low"],["medium","Medium"],["high","High"]]],["sfx","Sound","",[[0,"Off"],[.4,"Low"],[.8,"Normal"],[1,"Loud"]]],["music","Drums","",[[!0,"On"],[!1,"Off"]]],...Jn||navigator.vibrate?[["vibrate","Vibration","",[[!0,"On"],[!1,"Off"]]]]:[]],tc="title";function C_(){tc=Kt,Kt="settings",Sn(`<div class="panel wide"><div class="head"><h2>Settings</h2><button data-act="back">Done</button></div><div class="scroll">
    ${R_.map(([n,t,e,i])=>`<div class="set"><label>${t}${e?`<small>${e}</small>`:""}</label><div class="seg" data-k="${n}">${i.map(([s,r])=>`<button data-v='${JSON.stringify(s)}' class="${en[n]===s?"on":""}">${r}</button>`).join("")}</div></div>`).join("")}
  </div></div>`,tc==="pause"?"dim":"")}function Ya(){return Kt==="play"?(cr(),!0):Kt==="pause"?(af(),!0):Kt==="settings"?(tc==="pause"?(Kt="play",cr()):Oi(),!0):Kt==="over"||Kt!=="title"?(Oi(),!0):!1}window.onNativeBack=Ya;window.onNativePause=()=>{Kt==="play"&&cr(),Fe.pause()};window.onNativeResume=()=>{Kt!=="pause"&&Fe.resume(),qa=performance.now()};Xa.addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset.act;if(t.dataset.tier){Ga(t.dataset.tier);return}let i=t.closest(".seg");if(i){let s=i.dataset.k,r=JSON.parse(t.dataset.v);en[s]=r,__();for(let o of i.querySelectorAll("button"))o.classList.toggle("on",o===t);s==="sfx"&&(Fe.setVolume(r),Fe.unlock(),Fe.event({t:"pick"})),s==="music"&&(Fe.music=r),hr();return}switch(e){case"play":M_();break;case"continue":Ln&&Ga(Ln.tier,Ln);break;case"help":S_();break;case"scores":A_();break;case"settings":C_();break;case"words":T_();break;case"land":w_();break;case"back":Ya();break;case"resume":af();break;case"quit":te=null,Oi();break;case"again":Ga(te.tier);break;case"title":te=null,Oi();break}});if(!Jn){for(let e of["touchend","click"])window.addEventListener(e,()=>Fe.unlock(),{passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden?window.onNativePause():window.onNativeResume()});for(let e of["gesturestart","gesturechange"])document.addEventListener(e,i=>i.preventDefault());let n=()=>window.innerHeight>window.innerWidth*1.05,t=()=>{document.body.classList.toggle("tall",n()),n()&&Kt==="play"&&cr()};window.addEventListener("resize",t),window.addEventListener("orientationchange",()=>setTimeout(()=>{hr(),t()},300)),setTimeout(t,0)}window.__tony={get screen(){return Kt},get G(){return te},get demo(){return tn},S:en,R:pi,sticks:hn,hud:Rs,startGame:Ga,showTitle:Oi,onBack:Ya,version:nf};hr();Oi();requestAnimationFrame(sf);})();
