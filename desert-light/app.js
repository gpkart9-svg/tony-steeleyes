(()=>{function Xu(s){return s=s^61^s>>>16,s=Math.imul(s,9),s^=s>>>4,s=Math.imul(s,668265261),s^=s>>>15,(s>>>0)/4294967296}function ir(s,t,e){return Xu(Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041)|0)}function sr(s,t,e){let n=Math.floor(s),i=Math.floor(t),r=s-n,a=t-i,o=r*r*(3-2*r),l=a*a*(3-2*a),h=ir(n,i,e),c=ir(n+1,i,e),u=ir(n,i+1,e),f=ir(n+1,i+1,e);return h+(c-h)*o+(u-h)*l+(h-c-u+f)*o*l}function rr(s){let t=s>>>0||1;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Ni=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)},Ga=class{constructor(t,e){this.seed=t,this.ch=e;let n=rr(t*7+3);this.a=[18+n()*10,9+n()*6,4+n()*3],this.p=[n()*6,n()*6,n()*6],this.duneAmp=e.id==="shore"?2.2:e.id==="mountain"?5.5:4.2,this.rollAmp=e.id==="mountain"?6:e.id==="shore"?1.5:3.5,this.segs=new Map}cx(t){let e=this.a,n=this.p;return Ni(0,60,t)*(e[0]*Math.sin(t/190+n[0])+e[1]*Math.sin(t/83+n[1])+e[2]*Math.sin(t/37+n[2]))}dcx(t){return(this.cx(t+1)-this.cx(t-1))/2}roll(t){return this.rollAmp*(Math.sin(t/97+this.p[1])*.6+Math.sin(t/41+this.p[2])*.4)*Ni(0,80,t)}dunes(t,e){let n=this.seed;return(sr(t/26,e/26,n)*.65+sr(t/11,e/11,n+9)*.25+sr(t/4,e/4,n+17)*.1)*this.duneAmp*2-this.duneAmp*.7}feat(t,e){let n=this.seg(Math.floor(e/100)),i=0;for(let r of n.feats){let a=e-r.z;if(r.kind==="jump"){if(a<-r.L||a>6)continue;let o=1-Ni(6,12,Math.abs(t-this.cx(r.z))),l=a<=0?Math.pow((a+r.L)/r.L,1.6):Math.max(0,1-a/6)*(1-a/6);i+=r.H*l*o}else if(r.kind==="whoops"){if(a<0||a>r.L)continue;let o=1-Ni(6,11,Math.abs(t-this.cx(r.z)));i+=Math.max(0,Math.sin(a/r.L*Math.PI*r.n))*r.H*o}else if(r.kind==="wash"){if(a<-10||a>10)continue;i-=r.H*(1-Ni(0,10,Math.abs(a)))}}return i}h(t,e){let n=Math.abs(t-this.cx(e)),i=Ni(6,16,n),r=this.roll(e),a=sr(t/3,e/3,this.seed+31)*.25;return r+(this.feat(t,e)+a)*(1-i)+(this.dunes(t,e)+a*2)*i+Math.max(0,n-40)*.12}onTrack(t,e){return Math.abs(t-this.cx(e))<7+.5}seg(t){let e=this.segs.get(t);if(e)return e;let n=rr(this.seed*1e3+t*7919+1);e={i:t,feats:[],props:[],orbs:[],weeds:[],rigs:[],storms:[],arch:null},this.segs.set(t,e);let i=t*100;if(t>=1){let l=n();l<.55?e.feats.push({kind:"jump",z:i+45+n()*30,L:14+n()*8,H:2.4+n()*1.8}):l<.75?e.feats.push({kind:"whoops",z:i+20+n()*30,L:30+n()*15,n:5+Math.floor(n()*3),H:.55+n()*.35}):l<.88&&e.feats.push({kind:"wash",z:i+30+n()*40,H:1.2+n()*.8})}let r=this.ch.drive.props,a=26+Math.floor(n()*10);for(let l=0;l<a;l++){let h=i+n()*100,c=n()<.5?-1:1,u=10+Math.pow(n(),1.4)*70,f=r[Math.floor(Math.pow(n(),1.3)*r.length)],d=this.cx(h)+c*u;(f==="turbine"||f==="mesa")&&u<30||e.props.push({kind:f,x:d,z:h,rot:n()*6.28,sc:.75+n()*.6,solid:ec[f]||0})}if(t>=2&&n()<.45){let l=i+10+n()*80,h=n()<.5?-1:1;e.props.push({kind:"rock",x:this.cx(l)+h*(2+n()*4),z:l,rot:n()*6,sc:.8+n()*.3,solid:ec.rock})}if(t>=1){let l=Math.floor(n()*3),h=i+5+n()*40,c=(n()-.5)*(7*1.4);for(let u=0;u<7;u++){let f=h+u*5;e.orbs.push({x:this.cx(f)+c+Math.sin(u*.7)*1.5,z:f,y:1.3,c:l,got:!1})}for(let u of e.feats)if(u.kind==="jump"){let f=this.cx(u.z);for(let d=0;d<6;d++){let g=u.z+6+d*5;e.orbs.push({x:f+(n()-.5)*3,z:g,y:u.H+3.2+Math.sin((d+.5)/6*Math.PI)*4-d*.6,air:!0,c:d%3,got:!1})}}}let o=this.ch.drive.storms;return t>=2&&n()<.18+o*.07&&e.weeds.push({z:i+20+n()*60,x0:this.cx(i+50),ph:n()*6.28,sp:.7+n()*.6,amp:10,alive:!0,x:0,y:0}),t>=3&&n()<.12+o*.05&&e.rigs.push({z:i+n()*60,lane:(n()-.5)*6,v:9+n()*6,alive:!0,x:0,y:0,yaw:0,hit:0}),t>=3&&n()<.06+o*.05&&e.storms.push({z:i+n()*50,L:40+n()*30}),t>0&&t%4===0&&(e.arch={z:i,passed:!1}),e}trim(t){let e=Math.floor(t/100)-3;for(let n of this.segs.keys())n<e&&this.segs.delete(n)}},ec={rock:1.5,granite:2.6,barrel:.5,palm:.5,pine:.6,turbine:2,mesa:9,salt:0,creosote:0,ocotillo:0},Es=class{constructor(t){this.ch=t.chapter,this.endless=!!t.endless,this.len=this.endless?1/0:this.ch.drive.len,this.par=this.ch.drive.par,this.T=new Ga(t.seed??this.ch.n*101+7,this.ch);let e=t.up||{};this.vmax=31*(1+(e.engine||0)*.06),this.accel=15*(1+(e.engine||0)*.06),this.grip=5.2*(1+(e.tires||0)*.1),this.shock=1+(e.shocks||0)*.12;let n=6,i=this.T.cx(n);this.car={x:i,z:n,y:this.T.h(i,n),yaw:Math.atan(this.T.dcx(n)),vx:0,vz:0,vy:0,air:!1,airT:0,pitch:0,roll:0,susp:0,suspV:0,steer:0,boost:0,boosting:!1,shake:0,spin:0},this.t=0,this.done=!1,this.started=!1,this.countdown=2.4,this.light=[0,0,0],this.got=0,this.airTotal=0,this.bestAir=0,this.rigsPopped=0,this.hits=0,this.dist=0,this.score=0,this.events=[],this.checkT=[],this.lastArchZ=0,this.input={steer:0,gas:0,brake:0,boost:!1}}get speed(){return Math.hypot(this.car.vx,this.car.vz)}get fwdSpeed(){let t=this.car;return t.vx*Math.sin(t.yaw)+t.vz*Math.cos(t.yaw)}stars(){return!this.done||this.endless?0:this.t<=this.par?3:this.t<=this.par*1.25?2:1}step(t){let e=this.car,n=this.T,i=this.input;if(this.events.length=0,this.countdown>0){let C=Math.ceil(this.countdown);this.countdown-=t,Math.ceil(this.countdown)!==C&&this.events.push({type:"count",n:Math.max(0,Math.ceil(this.countdown))}),this.countdown<=0&&(this.started=!0,this.events.push({type:"go"}))}let r=this.started&&!this.done;r&&(this.t+=t);let a=Math.sin(e.yaw),o=Math.cos(e.yaw),l=o,h=-a,c=e.vx*a+e.vz*o,u=e.vx*l+e.vz*h,f=n.onTrack(e.x,e.z),d=this.stormAt(e.z),g=r?i.steer:0;e.steer+=(g-e.steer)*Math.min(1,t*9),e.boosting=r&&i.boost&&e.boost>.02,e.boosting&&(e.boost=Math.max(0,e.boost-t*.33));let v=this.vmax*(e.boosting?1.35:1)*(f?1:.8)*(d?.75:1);if(e.air)e.yaw+=e.steer*.7*t,e.airT+=t;else{let C=r?i.gas:0,U=r?i.brake:0;C>0&&(c+=this.accel*C*Math.max(0,1-c/v)*(e.boosting?1.8:1)*t),c>v&&(c-=(c-v)*Math.min(1,t*1.5)),U>0&&(c>.5?c-=26*U*t:c-=8*U*t),c=Math.max(-8,c),c-=c*(f?.05:.25)*t+(C===0&&U===0?Math.sign(c)*Math.min(Math.abs(c),2.5*t):0);let x=n.h(e.x+a*1.5,e.z+o*1.5),E=n.h(e.x-a*1.5,e.z-o*1.5);c-=22*.45*((x-E)/3)*t;let N=e.steer*1.9*Math.min(1,Math.abs(c)/7)*(1-.4*Math.min(1,Math.abs(c)/35))*Math.sign(c||1);e.yaw+=N*t;let H=this.grip*(f?1:.7);u*=Math.exp(-H*t),u+=-N*c*.06*t*10*.1}let m=Math.sin(e.yaw),p=Math.cos(e.yaw),M=p,y=-m;e.vx=m*c+M*u,e.vz=p*c+y*u;let _=e.x,w=e.z;e.x+=e.vx*t,e.z+=e.vz*t;let T=n.h(e.x,e.z);if(e.air){if(e.vy-=22*t,e.y+=e.vy*t,e.pitch+=(Math.max(-.5,Math.min(.5,-e.vy*.03))-e.pitch)*Math.min(1,t*2),e.y<=T){let C=-e.vy,U=(T-n.h(_,w))/t,x=Math.max(0,C+U);e.y=T,e.air=!1,e.vy=0;let E=e.airT;if(e.airT=0,r&&E>.35){this.airTotal+=E,this.bestAir=Math.max(this.bestAir,E);let N=x>15*this.shock,H=Math.round(E*100)*(N?1:2);this.score+=H,e.boost=Math.min(1,e.boost+E*.28),this.events.push({type:"land",air:E,hard:N,pts:H})}else this.events.push({type:"touch",impact:x});if(e.suspV-=Math.min(x,22)*.12/this.shock,x>15*this.shock){let N=1-Math.min(.3,(x-15*this.shock)*.02);e.vx*=N,e.vz*=N,e.shake=Math.max(e.shake,.5)}}}else{let C=e.y,U=(T-C)/t;e.vy*t-.5*22*t*t>T-C+.02&&e.vy>1.5?(e.air=!0,e.y=C+e.vy*t,e.airT=0,this.events.push({type:"launch",vy:e.vy})):(e.y=T,e.vy=U*.9+e.vy*.1);let x=1.6,E=1.1,N=n.h(e.x+m*x,e.z+p*x),H=n.h(e.x-m*x,e.z-p*x),P=n.h(e.x+M*E,e.z+y*E),G=n.h(e.x-M*E,e.z-y*E),B=Math.atan2(N-H,2*x),Z=Math.atan2(P-G,2*E);e.pitch+=(B-e.pitch)*Math.min(1,t*10),e.roll+=(Z-e.roll)*Math.min(1,t*10),e.roll+=(-e.steer*Math.min(1,Math.abs(c)/20)*.06-0)*t*3}e.suspV+=(-e.susp*120-e.suspV*9)*t,e.susp+=e.suspV*t,e.susp=Math.max(-.35,Math.min(.25,e.susp)),e.shake=Math.max(0,e.shake-t*1.5),this.dist=Math.max(this.dist,e.z);let S=Math.floor(e.z/100);for(let C=S-1;C<=S+2;C++){if(C<0)continue;let U=n.seg(C);for(let x of U.orbs)x.got||(x.gy=x.air?x.y+0:n.h(x.x,x.z)+x.y,Math.abs(x.z-e.z)<2.6&&Math.abs(x.x-e.x)<2.4&&Math.abs(x.gy-(e.y+1))<2.6&&(x.got=!0,this.light[x.c]+=x.air?3:1,this.got+=x.air?3:1,this.score+=x.air?30:10,e.boost=Math.min(1,e.boost+(x.air?.05:.02)),this.events.push({type:"orb",c:x.c,air:!!x.air,x:x.x,y:x.gy,z:x.z})));for(let x of U.props){if(!x.solid)continue;let E=x.solid*x.sc+1.1,N=e.x-x.x,H=e.z-x.z;if(N*N+H*H<E*E&&e.y<n.h(x.x,x.z)+x.solid*1.6*x.sc){let P=Math.hypot(N,H)||1,G=N/P,B=H/P;e.x=x.x+G*E,e.z=x.z+B*E;let Z=e.vx*G+e.vz*B;if(Z<0){e.vx-=Z*G*1.4,e.vz-=Z*B*1.4;let $=this.speed;e.vx*=.55,e.vz*=.55,r&&$>6&&(this.hits++,e.shake=.7,this.events.push({type:"crash",x:e.x,z:e.z,sp:$}))}}}for(let x of U.weeds)if(x.alive&&(x.x=x.x0+Math.sin(this.t*x.sp+x.ph)*x.amp,x.y=n.h(x.x,x.z)+.9+Math.abs(Math.sin(this.t*4+x.ph))*.8,r&&Math.abs(x.x-e.x)<2&&Math.abs(x.z-e.z)<2.4&&Math.abs(x.y-e.y-1)<2.4)){x.alive=!1,e.shake=.4;let E=this.loseLight(4);this.events.push({type:"fuzz",x:x.x,y:x.y,z:x.z,lost:E})}for(let x of U.rigs){if(!x.alive)continue;r&&(x.z+=x.v*t),x.x=n.cx(x.z)+x.lane,x.y=n.h(x.x,x.z),x.yaw=Math.atan(n.dcx(x.z));let E=e.x-x.x,N=e.z-x.z;if(Math.abs(E)<2.4&&Math.abs(N)<4.6&&Math.abs(e.y-x.y)<2.5)if(e.vz-x.v>5||e.air){x.alive=!1,this.rigsPopped++,this.score+=150,e.boost=Math.min(1,e.boost+.25);for(let P=0;P<3;P++)this.light[P]+=2;this.got+=6,this.events.push({type:"rig",x:x.x,y:x.y,z:x.z})}else e.vz=x.v-2,e.x+=Math.sign(E||1)*.3,e.shake=.3}U.arch&&!U.arch.passed&&e.z>U.arch.z&&(U.arch.passed=!0,this.checkT.push(this.t),r&&this.events.push({type:"arch",t:this.t,z:U.arch.z}))}n.trim(e.z),r&&e.z>=this.len&&(this.done=!0,this.score+=Math.max(0,Math.round((this.par*1.3-this.t)*20)),this.events.push({type:"finish",stars:this.stars()})),Math.abs(e.x-n.cx(e.z))>60&&(e.x=n.cx(e.z),e.vx*=.3,e.yaw=Math.atan(n.dcx(e.z)),e.y=n.h(e.x,e.z),this.events.push({type:"reset"}))}loseLight(t){let e=0;for(let n=0;n<t;n++){let i=[0,1,2].sort((r,a)=>this.light[a]-this.light[r]);this.light[i[0]]>0&&(this.light[i[0]]--,this.got--,e++)}return e}stormAt(t){let e=this.T.seg(Math.floor(t/100));for(let n of e.storms)if(t>n.z&&t<n.z+n.L)return!0;return!1}autopilot(){let t=this.car,e=this.T,n=t.z+10+this.speed*.6,i=e.cx(n),r=e.seg(Math.floor(n/100));for(let l of r.orbs)if(!l.got&&!l.air&&l.z>t.z+4&&l.z<t.z+30){i=l.x;break}for(let l of[...r.props,...e.seg(Math.floor(t.z/100)).props])l.solid&&l.z>t.z&&l.z<t.z+25&&Math.abs(l.x-i)<l.solid*l.sc+2.5&&(i+=(i>l.x?1:-1)*(l.solid*l.sc+3));let o=Math.atan2(i-t.x,n-t.z)-t.yaw;for(;o>Math.PI;)o-=2*Math.PI;for(;o<-Math.PI;)o+=2*Math.PI;this.input.steer=Math.max(-1,Math.min(1,o*2.8)),this.input.gas=1,this.input.brake=0,this.input.boost=t.boost>.6}};var zi={name:"Tony Steeleyes",shirt:2845872,ribbons:[16765503,15087942,16777215,2792847],pants:3095378,boots:4861723,hat:2826520,band:13214247,hair:1446157,skin:11564624,shades:14147043},hn={battle:{words:"Hoooka Heii!",english:"Good day to die",lang:"Cahuilla"},defeat:{words:"Tama Ooh",english:"soon is coming",lang:"Cahuilla"}},St=[{id:0,name:"Red",hex:16726862,css:"#ff3b4e"},{id:1,name:"Green",hex:3932026,css:"#3bff7a"},{id:2,name:"Blue",hex:3902719,css:"#3b8cff"}],ar=[{id:"white",name:"Desert White",hex:15329250},{id:"black",name:"Midnight Black",hex:1842465},{id:"blue",name:"Lightning Blue",hex:2056137},{id:"orange",name:"Mesa Orange",hex:14705183},{id:"gray",name:"Granite Gray",hex:7041143},{id:"red",name:"Ember Red",hex:10688031},{id:"green",name:"Sage Green",hex:5595978},{id:"tan",name:"Dune Tan",hex:12756087}],Wn={fuzz:{name:"Fuzz",hp:12,spd:4.3,dmg:5,r:.38,ai:"melee",reach:.8,pts:2},walker:{name:"Gray Walker",hp:36,spd:2.5,dmg:9,r:.55,ai:"melee",reach:1,pts:4},rusher:{name:"Rusher",hp:22,spd:5.4,dmg:7,r:.45,ai:"melee",reach:.9,pts:3},zapper:{name:"Zapper",hp:28,spd:2.2,dmg:8,r:.5,ai:"ranged",reach:10,pts:5},lug:{name:"Lug",hp:170,spd:1.9,dmg:22,r:1,ai:"slam",reach:3,pts:18}},nc={turbine:{name:"The Gray Turbine",hp:1300,r:1.8},grader:{name:"The Grader",hp:1400,r:1.9},hornet:{name:"The Hum Hornet",hp:1350,r:1.6},hauler:{name:"The Salt Hauler",hp:1600,r:2},mast:{name:"The Static Mast",hp:2800,r:2}},ze=[{id:"pass",n:1,name:"The Pass",where:"north of the mountain",blurb:"Wind turbines line the pass under San Jacinto. The Static is humming through their blades.",pal:{sand:13482394,rough:11442812,rock:9402978,skyTop:2366026,skyLow:16747100,fog:13208184,sun:16757370},drive:{len:1500,par:68,props:["creosote","rock","turbine","ocotillo"],storms:1},stand:{waves:[["fuzz",14,"walker",8],["walker",12,"rusher",8,"zapper",3],["fuzz",16,"rusher",8,"zapper",4,"lug",1]],boss:"turbine",cores:.25},music:{root:110,scale:[0,3,5,7,10,12,15],beat:.16}},{id:"canyon",n:2,name:"Palm Canyon",where:"the desert side, to the east",blurb:"Fan palms crowd a canyon spring. The Static has the water running gray.",pal:{sand:13811612,rough:12099454,rock:10186578,skyTop:2040918,skyLow:16753244,fog:13933178,sun:16761466},drive:{len:1700,par:82,props:["palm","rock","creosote","barrel"],storms:2},stand:{waves:[["rusher",12,"walker",10,"zapper",3],["fuzz",20,"zapper",6,"lug",1],["walker",14,"rusher",12,"lug",2]],boss:"grader",cores:.35},music:{root:123.5,scale:[0,2,3,7,9,12,14],beat:.15}},{id:"mountain",n:3,name:"The Mountain",where:"up the south and west slopes",blurb:"Pines and granite on the high slopes. Gray snow, gray sky, and something buzzing in the trees.",pal:{sand:12102028,rough:9407086,rock:10263186,skyTop:1450574,skyLow:16750192,fog:11049640,sun:16765088},drive:{len:1800,par:86,props:["pine","granite","rock","creosote"],storms:2},stand:{waves:[["walker",14,"zapper",6,"rusher",8],["fuzz",22,"lug",2,"zapper",5],["rusher",16,"walker",12,"zapper",6]],boss:"hornet",cores:.45},music:{root:98,scale:[0,2,5,7,9,12,14],beat:.17}},{id:"shore",n:4,name:"Salton Shore",where:"down to the low sea",blurb:"Salt flats shine along the low sea. A gray rig is hauling the Static from shore to shore.",pal:{sand:14537662,rough:12892320,rock:10128506,skyTop:2759762,skyLow:16743034,fog:14195354,sun:16752800},drive:{len:1900,par:80,props:["salt","palm","rock","creosote"],storms:3},stand:{waves:[["rusher",14,"zapper",6,"walker",10],["lug",3,"fuzz",22,"zapper",6],["walker",16,"rusher",14,"lug",2,"zapper",6]],boss:"hauler",cores:.55},music:{root:104,scale:[0,3,5,6,7,10,12],beat:.14}},{id:"badlands",n:5,name:"The Badlands",where:"under the Santa Rosa Mountains",blurb:"Folded clay hills and dry washes. The Static Mast stands here, humming gray across the whole land.",pal:{sand:12887690,rough:10913386,rock:9658954,skyTop:1708608,skyLow:16738890,fog:12089962,sun:16751210},drive:{len:2100,par:89,props:["mesa","rock","ocotillo","barrel"],storms:4},stand:{waves:[["walker",14,"rusher",10,"zapper",6],["lug",3,"zapper",8,"fuzz",18],["rusher",16,"lug",2,"walker",10]],boss:"mast",cores:.6},music:{root:92.5,scale:[0,1,5,7,8,12,13],beat:.15}}],or=[{id:"engine",group:"Truck",name:"Engine",text:s=>`+${s*6}% top speed and pull`},{id:"tires",group:"Truck",name:"Tires",text:s=>`+${s*10}% grip in sand`},{id:"shocks",group:"Truck",name:"Shocks",text:s=>`${s*12}% softer landings, more air`},{id:"bow",group:"Tony",name:"Bow",text:s=>`+${s*10}% arrow power`},{id:"bola",group:"Tony",name:"Bola",text:s=>`+${s*12}% bola size, faster throws`},{id:"grit",group:"Tony",name:"Grit",text:s=>`+${s*10}% health`}],Va=6,ic=s=>Math.round(120*Math.pow(1.55,s)),sc=["Around the San Jacinto Mountains the land has always been bright: red rock, green palms, blue sky over the pass.","Then the Static came. It is a gray hum that drains the colour out of everything it touches, spreading out from a mast somewhere in the badlands.","Tony Steeleyes loads his bow in the truck and heads out. Five places to light back up, one desert run at a time."],Wa={text:"The Cahuilla lived around this area from time immemorial.",who:"Katherine Siva Saubel, 1990"};var jt=19,Ts=Math.PI*2,Fi=(s,t,e)=>{let n=Math.hypot(s,t);return n>e?[s/n*e,t/n*e]:[s,t]},lr=class{constructor(t){this.ch=t.chapter,this.endless=!!t.endless,this.r=rr(t.seed||this.ch.n*31+5);let e=this.up=t.up||{};this.easy=t.easy?.7:1;let n=Math.round(120*(1+(e.grit||0)*.1));this.p={x:0,z:4,hp:n,hpMax:n,aimX:0,aimZ:-1,face:Math.PI,fireT:0,inv:0,col:0,moving:0,shootT:0,bolaCd:0,truckCd:4,hurtT:0,walk:0},this.bolaCdMax=6.5*(1-(e.bola||0)*.05),this.truckCdMax=12;let i=t.light||[0,0,0];this.burst=Math.min(1,(i[0]+i[1]+i[2])/90),this.help=!!t.help,this.foes=[],this.shots=[],this.bolts=[],this.bolas=[],this.fx=[],this.pickups=[],this.boss=null,this.truck=null,this.waveI=-1,this.queue=[],this.spawnT=0,this.gates=[],this.t=0,this.events=[],this.state="intro",this.introT=2.6,this.kills=0,this.score=0,this.over=!1,this.won=!1,this.waves=this.endless?null:this.ch.stand.waves,this.total=this.endless?1:this.waves.reduce((r,a)=>r+a.reduce((o,l,h)=>o+(h%2?l:0),0),0)+1,this.endlessN=0,this.input={mx:0,mz:0,ax:0,az:0,aiming:!1,fire:!1,bola:!1,truck:!1,burst:!1,col:-1},this.colour=.3}startWave(t){this.waveI=t,this.queue=[];let e;if(this.endless){let i=++this.endlessN,r=1+i*.22;i%5===0?(this.spawnBoss(["turbine","grader","hornet","hauler","mast"][(i/5-1)%5],.5+i*.08),e=["fuzz",Math.round(6*r)]):e=["fuzz",Math.round(6*r),"walker",Math.round(5*r),"rusher",Math.round(3*r),"zapper",Math.round(1+i*.5),"lug",Math.floor(i/3)]}else e=this.waves[t];for(let i=0;i<e.length;i+=2)for(let r=0;r<e[i+1];r++)this.queue.push(e[i]);for(let i=this.queue.length-1;i>0;i--){let r=Math.floor(this.r()*(i+1));[this.queue[i],this.queue[r]]=[this.queue[r],this.queue[i]]}this.queue.sort((i,r)=>(i==="lug")-(r==="lug"));let n=3+Math.min(3,t);this.gates=[];for(let i=0;i<n;i++){let r=-Math.PI/2+(i/n-.5)*Ts*.9+(this.r()-.5)*.4;this.gates.push({x:Math.cos(r)*(jt+.5),z:Math.sin(r)*(jt+.5),a:r})}this.spawnT=.6,this.events.push({type:"wave",n:t+1,of:this.endless?0:this.waves.length+1})}spawnFoe(t,e,n){let i=Wn[t],r=(this.endless?1+this.endlessN*.06:1+(this.ch.n-1)*.12)*this.easy,a=this.r()<this.ch.stand.cores?Math.floor(this.r()*3):-1,o={type:t,x:e,z:n,vx:0,vz:0,hp:i.hp*r,hpMax:i.hp*r,r:i.r,spd:i.spd*(.9+this.r()*.2),core:a,tied:0,hitT:0,atkT:0,wind:0,face:0,age:0,dead:!1,id:this.r()};return this.foes.push(o),o}spawnBoss(t,e=1){let n=nc[t],i=n.hp*e*(1+(this.up.bow||0)*.08)*this.easy;this.boss={kind:t,name:n.name,x:0,z:-10,y:0,r:n.r,hp:i,hpMax:i,core:0,coreT:6,t:0,phase:1,state:"enter",st:1.6,face:Math.PI/2,vx:0,vz:0,stun:0,slow:0,hitT:0,ang:0,spin:0,beam:null,tele:null},t==="hauler"&&(this.boss.ang=-Math.PI/2,this.boss.x=0,this.boss.z=-jt),t==="hornet"&&(this.boss.y=4),this.events.push({type:"boss",kind:t,name:n.name})}step(t){this.events.length=0,this.t+=t;let e=this.p,n=this.input;if(this.state==="intro"&&(this.introT-=t,this.introT<=0&&(this.state="fight",this.startWave(0))),this.over){this.tickFx(t);return}let i=this.state==="fight",r=n.mx,a=n.mz,o=Math.hypot(r,a);o>1&&(r/=o,a/=o);let l=6.3;e.x+=r*l*t,e.z+=a*l*t,[e.x,e.z]=Fi(e.x,e.z,jt-.6),e.moving=Math.min(1,o),e.walk+=o*t*9,e.inv=Math.max(0,e.inv-t),e.hurtT=Math.max(0,e.hurtT-t),n.col>=0&&(n.col!==e.col&&this.events.push({type:"colour",c:n.col}),e.col=n.col,n.col=-1);let h=null;if(n.aiming&&Math.hypot(n.ax,n.az)>.25)e.aimX=n.ax,e.aimZ=n.az,h=this.alongAim();else if(h=this.nearest(e.x,e.z,16),h){let f=h.x-e.x,d=h.z-e.z,g=Math.hypot(f,d)||1;e.aimX=f/g,e.aimZ=d/g}this.help&&h&&h.core>=0&&h.core!==e.col&&(e.col=h.core,this.events.push({type:"colour",c:e.col,auto:!0}));let c=i&&(n.fire||n.aiming&&Math.hypot(n.ax,n.az)>.25);if(e.face=Math.atan2(e.aimX,e.aimZ),!c&&o>.1&&(e.face=Math.atan2(r,a)),e.fireT-=t,e.shootT=Math.max(0,e.shootT-t),c&&e.fireT<=0){e.fireT=1/2.9,e.shootT=.18;let f=20*(1+(this.up.bow||0)*.1);this.shots.push({x:e.x+e.aimX*.6,z:e.z+e.aimZ*.6,vx:e.aimX*27,vz:e.aimZ*27,life:.8,dmg:f,col:e.col,pierce:2,hit:new Set}),this.events.push({type:"shoot",c:e.col})}if(e.bolaCd=Math.max(0,e.bolaCd-t),e.truckCd=Math.max(0,e.truckCd-t),n.bola&&i&&e.bolaCd<=0){let f=h||{x:e.x+e.aimX*7,z:e.z+e.aimZ*7},[d,g]=Fi(f.x-e.x,f.z-e.z,10);d+=e.x,g+=e.z;let v=Math.hypot(d-e.x,g-e.z),m=Math.max(.25,v/18);this.bolas.push({x0:e.x,z0:e.z,x1:d,z1:g,t:0,T:m,x:e.x,z:e.z,y:1.5}),e.bolaCd=this.bolaCdMax,this.events.push({type:"bolaThrow"})}n.truck&&i&&e.truckCd<=0&&this.callTruck(),n.burst&&i&&this.burst>=1&&this.doBurst(),n.bola=n.truck=n.burst=!1,(this.state==="fight"||this.state==="break")&&this.spawning(t),this.tickFoes(t),this.boss&&this.tickBoss(t),this.tickShots(t),this.tickTruck(t),this.tickFx(t);for(let f of this.pickups){f.t+=t;let d=e.x-f.x,g=e.z-f.z,v=Math.hypot(d,g);v<3&&(f.x+=d/v*t*10,f.z+=g/v*t*10),v<.9&&(f.dead=!0,e.hp=Math.min(e.hpMax,e.hp+10),this.events.push({type:"heal"})),f.t>14&&(f.dead=!0)}this.pickups=this.pickups.filter(f=>!f.dead);let u=this.won?1:this.endless?Math.min(.85,.3+this.endlessN*.06):.3+.5*Math.min(1,this.kills/this.total);this.colour+=(u-this.colour)*Math.min(1,t*(this.won?.9:2)),e.hp<=0&&!this.over&&(e.hp=0,this.over=!0,this.state="lost",this.events.push({type:"lost"}))}spawning(t){if(this.queue.length){this.spawnT-=t;let e=this.foes.length;if(this.spawnT<=0&&e<26){let n=this.gates[Math.floor(this.r()*this.gates.length)],i=this.queue.shift();this.spawnFoe(i,n.x+(this.r()-.5)*1.5,n.z+(this.r()-.5)*1.5),this.spawnT=.28+this.r()*.3}}else!this.foes.length&&!this.boss&&this.state==="fight"&&(this.endless?(this.state="break",this.breakT=2.2,this.p.hp=Math.min(this.p.hpMax,this.p.hp+this.p.hpMax*.2),this.events.push({type:"waveClear"})):this.waveI<this.waves.length-1?(this.state="break",this.breakT=2.2,this.p.hp=Math.min(this.p.hpMax,this.p.hp+this.p.hpMax*.3),this.events.push({type:"waveClear"})):this.waveI===this.waves.length-1&&(this.waveI++,this.p.hp=Math.min(this.p.hpMax,this.p.hp+this.p.hpMax*.35),this.spawnBoss(this.ch.stand.boss)));this.state==="break"&&(this.breakT-=t,this.breakT<=0&&(this.state="fight",this.startWave(this.waveI+1)))}get fighting(){return this.state==="fight"||this.state==="break"}nearest(t,e,n){let i=null,r=n*n;for(let a of this.foes){if(a.dead||a.age<.3)continue;let o=(a.x-t)**2+(a.z-e)**2;o<r&&(r=o,i=a)}if(this.boss&&this.boss.state!=="enter"){let a=this.boss;(a.x-t)**2+(a.z-e)**2-a.r*a.r<r&&(i=a)}return i}alongAim(){let t=this.p,e=null,n=1e9;for(let i of[...this.foes,...this.boss?[this.boss]:[]]){let r=i.x-t.x,a=i.z-t.z,o=r*t.aimX+a*t.aimZ;o<0||o>18||Math.abs(r*t.aimZ-a*t.aimX)>2+(i.r||0)||o<n&&(n=o,e=i)}return e}hurtPlayer(t,e){let n=this.p;n.inv>0||this.over||this.won||(n.hp-=t*(this.endless?1:.85+this.ch.n*.05)*this.easy,n.inv=.45,n.hurtT=.3,this.events.push({type:"hurt",dmg:t,src:e}))}hitFoe(t,e,n,i="arrow"){let r=1;t.core>=0&&n!==void 0&&n>=0?n===t.core?(r=2.6,t.core=-1,this.events.push({type:"coreBreak",x:t.x,z:t.z,c:n}),this.score+=15):r=.3:t.core>=0&&(r=i==="burst"||i==="truck"?1:.5),t.hp-=e*r,t.hitT=.12,this.events.push({type:"hit",x:t.x,z:t.z,k:r,kind:i,c:n}),t.hp<=0&&!t.dead&&(t.dead=!0,this.kills++,this.score+=Wn[t.type].pts*10,this.burst=Math.min(1,this.burst+.018),this.fx.push({type:"pop",x:t.x,z:t.z,t:0,T:.6,big:t.type==="lug"}),this.r()<(t.type==="lug"?1:.09)&&this.pickups.push({x:t.x,z:t.z,t:0}),this.events.push({type:"kill",x:t.x,z:t.z,foe:t.type}))}hitBoss(t,e,n="arrow"){let i=this.boss;if(!i||i.state==="enter"||i.state==="dead")return;let r=1;(n==="arrow"||n==="bola")&&(r=e===i.core?1.15:.3),i.stun>0&&(r*=1.5),i.hp-=t*r,i.hitT=.1,this.events.push({type:"bossHit",k:r,match:e===i.core,kind:n});let a=i.hp/i.hpMax;if(i.kind==="mast"&&i.phase<3&&a<(i.phase===1?.66:.33)&&(i.phase++,i.state="shift",i.st=1.4,this.events.push({type:"phase",n:i.phase}),this.clearSmall()),i.hp<=0){i.hp=0,i.state="dead",this.kills++,this.score+=2e3;for(let o of this.foes)o.dead||(o.dead=!0,this.fx.push({type:"pop",x:o.x,z:o.z,t:0,T:.6}));this.bolts.length=0,this.events.push({type:"bossDown",kind:i.kind}),this.endless?this.boss=null:(this.won=!0,this.state="won",this.wonT=0,this.events.push({type:"won"}))}}clearSmall(){this.bolts.length=0}tickFoes(t){let e=this.p;for(let n of this.foes){if(n.dead)continue;if(n.age+=t,n.hitT=Math.max(0,n.hitT-t),n.tied>0){n.tied-=t,n.vx*=.8,n.vz*=.8;continue}let i=Wn[n.type],r=e.x-n.x,a=e.z-n.z,o=Math.hypot(r,a)||1;n.face=Math.atan2(r,a);let l=1;i.ai==="ranged"?(l=o>8?1:o<5.5?-.6:0,n.atkT-=t,n.atkT<=0&&o<13&&n.age>1&&(n.atkT=2.2+this.r()*1.2,n.wind=.45),n.wind>0&&(n.wind-=t,l=0,n.wind<=0&&(this.bolts.push({x:n.x,z:n.z,vx:r/o*11,vz:a/o*11,life:2,dmg:i.dmg,r:.35}),this.events.push({type:"zap"})))):i.ai==="slam"?n.wind>0?(n.wind-=t,l=0,n.wind<=0&&(this.fx.push({type:"slam",x:n.x,z:n.z,t:0,T:.5,r:i.reach}),this.events.push({type:"slam",x:n.x,z:n.z}),o<i.reach+.5&&this.hurtPlayer(i.dmg,"slam"),n.atkT=1.6)):(n.atkT-=t,o<i.reach&&n.atkT<=0&&(n.wind=.85)):(n.atkT-=t,o<i.reach+n.r+.4&&(l=0,n.atkT<=0&&(n.atkT=.9,this.hurtPlayer(i.dmg,n.type))));let h=n.spd*(n.wind>0?0:1),c=0,u=0;for(let g of this.foes){if(g===n||g.dead)continue;let v=n.x-g.x,m=n.z-g.z,p=v*v+m*m,M=(n.r+g.r)*1.1;if(p<M*M&&p>1e-4){let y=(M-Math.sqrt(p))/M;c+=v*y*4,u+=m*y*4}}let f=r/o*h*l+c,d=a/o*h*l+u;n.vx+=(f-n.vx)*Math.min(1,t*6),n.vz+=(d-n.vz)*Math.min(1,t*6),n.x+=n.vx*t,n.z+=n.vz*t,n.age>1.2&&([n.x,n.z]=Fi(n.x,n.z,jt+.3))}this.foes=this.foes.filter(n=>!n.dead);for(let n of this.bolts)n.x+=n.vx*t,n.z+=n.vz*t,n.life-=t,Math.hypot(n.x-e.x,n.z-e.z)<(n.r||.35)+.45&&(n.life=0,this.hurtPlayer(n.dmg,"bolt"));this.bolts=this.bolts.filter(n=>n.life>0&&Math.hypot(n.x,n.z)<jt+6)}tickBoss(t){let e=this.boss,n=this.p;if(e.state==="dead")return;if(e.t+=t,e.hitT=Math.max(0,e.hitT-t),e.stun=Math.max(0,e.stun-t),e.slow=Math.max(0,e.slow-t),e.coreT-=t,e.coreT<=0&&(e.coreT=e.kind==="mast"?5-e.phase:6,e.core=(e.core+1)%3,this.events.push({type:"bossCore",c:e.core})),e.state==="enter"){e.st-=t,e.kind!=="hauler"&&(e.z+=(-8-e.z)*t*2),e.st<=0&&(e.state="idle",e.st=1.2,this.events.push({type:"bossGo"}));return}if(e.state==="shift"){e.st-=t,e.st<=0&&(e.state="idle",e.st=.8);return}if(e.stun>0)return;let i=e.slow>0?.5:1,r=n.x-e.x,a=n.z-e.z,o=Math.hypot(r,a)||1,l=(c,u,f=0,d=-1)=>{for(let g=0;g<c;g++){if(d>=0&&Math.abs(g-d)<2)continue;let v=f+g/c*Ts;this.bolts.push({x:e.x,z:e.z,vx:Math.cos(v)*u,vz:Math.sin(v)*u,life:4,dmg:11,r:.4})}this.events.push({type:"ring"})},h=(c,u="fuzz")=>{for(let f=0;f<c;f++){let d=this.r()*Ts;this.spawnFoe(u,e.x+Math.cos(d)*3,e.z+Math.sin(d)*3)}};if(e.kind==="turbine")e.spin+=t*(2+(1-e.hp/e.hpMax)*3),e.st-=t*i,e.st<=0&&(e.step=(e.step||0)+1,e.step%4===0?(h(4+Math.floor((1-e.hp/e.hpMax)*4)),e.st=2):(l(22,7.5,e.t,Math.floor(this.r()*22)),e.st=2.4-(1-e.hp/e.hpMax)*.9)),o<e.r+.6&&this.hurtPlayer(10,"boss");else if(e.kind==="grader"){if(e.state==="idle"){e.face=Math.atan2(r,a);let c=2.4*i;e.x+=r/o*c*t,e.z+=a/o*c*t,e.st-=t,e.st<=0&&(e.state="aim",e.st=.9,e.tele={x:e.x,z:e.z,ax:r/o,az:a/o},this.events.push({type:"tele"}))}else if(e.state==="aim")e.st-=t,e.st<=0&&(e.state="charge",e.st=2,e.vx=e.tele.ax*21,e.vz=e.tele.az*21,this.events.push({type:"charge"}));else if(e.state==="charge"){e.x+=e.vx*t*i,e.z+=e.vz*t*i,e.st-=t,o<e.r+.6&&this.hurtPlayer(20,"boss");for(let c of this.foes)Math.hypot(c.x-e.x,c.z-e.z)<e.r+c.r&&this.hitFoe(c,999,-1,"truck");(Math.hypot(e.x,e.z)>jt-1||e.st<=0)&&([e.x,e.z]=Fi(e.x,e.z,jt-1.2),e.state="idle",e.st=2.3,e.stun=1.8,e.tele=null,this.events.push({type:"thud",x:e.x,z:e.z}),e.hp<e.hpMax*.6&&h(3))}e.state==="idle"&&o<e.r+.6&&this.hurtPlayer(12,"boss")}else if(e.kind==="hornet"){e.ang+=t*.55*i;let c=11+Math.sin(e.t*.4)*3;if(e.state==="idle"){let u=Math.cos(e.ang)*c,f=Math.sin(e.ang)*c*.8-2;e.x+=(u-e.x)*t*1.5,e.z+=(f-e.z)*t*1.5,e.y=4+Math.sin(e.t*3)*.3,e.face=Math.atan2(r,a),e.st-=t,e.st<=0&&(e.step=(e.step||0)+1,e.step%3===0?(h(5,e.hp<e.hpMax/2?"rusher":"fuzz"),e.st=1.5):(e.state="dive",e.st=1.1,e.tele={x:n.x,z:n.z,r:3.2},this.events.push({type:"tele"})))}else e.state==="dive"?(e.x+=(e.tele.x-e.x)*t*2.2,e.z+=(e.tele.z-e.z)*t*2.2,e.y=Math.max(1.2,e.y-t*3),e.st-=t,e.st<=0&&(this.fx.push({type:"slam",x:e.tele.x,z:e.tele.z,t:0,T:.5,r:e.tele.r}),this.events.push({type:"slam",x:e.tele.x,z:e.tele.z}),Math.hypot(n.x-e.tele.x,n.z-e.tele.z)<e.tele.r&&this.hurtPlayer(18,"boss"),e.hp<e.hpMax*.5&&l(12,6,e.t),e.tele=null,e.state="rise",e.st=1.3)):e.state==="rise"&&(e.y+=t*3,e.st-=t,e.st<=0&&(e.state="idle",e.st=1.6))}else if(e.kind==="hauler"){if(e.state==="idle"){e.ang+=t*.75*i;let c=jt-1.5,u=Math.cos(e.ang)*c,f=Math.sin(e.ang)*c;e.vx=(u-e.x)/t,e.vz=(f-e.z)/t,e.x=u,e.z=f,e.face=Math.atan2(-Math.sin(e.ang),Math.cos(e.ang)),e.st-=t,e.dropT=(e.dropT||0)-t,e.dropT<=0&&(e.dropT=.9,this.bolts.push({x:e.x,z:e.z,vx:-e.x/c*5,vz:-e.z/c*5,life:3,dmg:9,r:.45})),e.st<=0&&(e.state="aim",e.st=.8,e.tele={x:e.x,z:e.z,ax:r/o,az:a/o},this.events.push({type:"tele"}))}else if(e.state==="aim")e.st-=t,e.face=Math.atan2(e.tele.ax,e.tele.az),e.st<=0&&(e.state="charge",e.st=3,this.events.push({type:"charge"}));else if(e.state==="charge"){e.x+=e.tele.ax*19*t*i,e.z+=e.tele.az*19*t*i,e.st-=t,o<e.r+.6&&this.hurtPlayer(20,"boss");for(let c of this.foes)Math.hypot(c.x-e.x,c.z-e.z)<e.r+c.r&&this.hitFoe(c,999,-1,"truck");(Math.hypot(e.x,e.z)>jt-1.4&&e.st<2.6||e.st<=0)&&([e.x,e.z]=Fi(e.x,e.z,jt-1.5),e.ang=Math.atan2(e.z,e.x),e.state="idle",e.st=3.2,e.stun=1.2,e.tele=null,this.events.push({type:"thud",x:e.x,z:e.z}),e.hp<e.hpMax*.6&&h(4,"walker"))}}else if(e.kind==="mast"){if(e.spin+=t*(1+e.phase*.6),e.st-=t*i,e.st<=0){e.step=(e.step||0)+1;let c=e.step%4;c===0?(h(3+e.phase*2,["fuzz","rusher","walker"][e.phase-1]),e.phase===3&&h(1,"lug"),e.st=2.2):c===2&&e.phase>=2?(e.beam={a:Math.atan2(a,r)+Math.PI*.6,dir:this.r()<.5?1:-1,t:0,T:4.5,warm:1},e.st=5,this.events.push({type:"beam"})):(l(18+e.phase*4,6+e.phase,e.t,Math.floor(this.r()*(18+e.phase*4))),e.st=2.6-e.phase*.4)}if(e.beam){let c=e.beam;if(c.t+=t*i,c.t>c.warm&&(c.a+=c.dir*t*i*(.55+e.phase*.12)),c.t>c.warm){let f=Math.atan2(n.z-e.z,n.x-e.x)-c.a;for(;f>Math.PI;)f-=Ts;for(;f<-Math.PI;)f+=Ts;let d=Math.abs(Math.sin(f))*o;Math.abs(f)<Math.PI/2&&d<.9&&o<jt+2&&this.hurtPlayer(14,"beam")}c.t>c.T&&(e.beam=null)}o<e.r+.6&&this.hurtPlayer(10,"boss")}e.kind!=="turbine"&&e.kind!=="mast"&&([e.x,e.z]=Fi(e.x,e.z,jt-1))}tickShots(t){for(let e of this.shots){e.x+=e.vx*t,e.z+=e.vz*t,e.life-=t;for(let i of this.foes)if(!(i.dead||e.hit.has(i)||i.age<.2)&&(i.x-e.x)**2+(i.z-e.z)**2<(i.r+.3)**2&&(e.hit.add(i),this.hitFoe(i,e.dmg,e.col),--e.pierce<=0)){e.life=0;break}let n=this.boss;e.life>0&&n&&n.state!=="enter"&&n.state!=="dead"&&!e.hit.has(n)&&(n.x-e.x)**2+(n.z-e.z)**2<(n.r+.3)**2&&(e.hit.add(n),this.hitBoss(e.dmg,e.col),e.life=0)}this.shots=this.shots.filter(e=>e.life>0);for(let e of this.bolas){e.t+=t;let n=Math.min(1,e.t/e.T);if(e.x=e.x0+(e.x1-e.x0)*n,e.z=e.z0+(e.z1-e.z0)*n,e.y=1.4+Math.sin(n*Math.PI)*2.2-n*1.2,n>=1&&!e.done){e.done=!0;let i=3.3*(1+(this.up.bola||0)*.12);this.fx.push({type:"bind",x:e.x1,z:e.z1,t:0,T:.7,r:i});let r=0;for(let o of this.foes)Math.hypot(o.x-e.x1,o.z-e.z1)<i+o.r&&(o.tied=3.2,o.wind=0,this.hitFoe(o,12,-1,"bola"),r++);let a=this.boss;a&&Math.hypot(a.x-e.x1,a.z-e.z1)<i+a.r&&(a.slow=2.5,this.hitBoss(30,a.core,"bola"),r++),this.events.push({type:"bind",n:r,x:e.x1,z:e.z1})}}this.bolas=this.bolas.filter(e=>!e.done)}callTruck(){let t=this.p,e=t.aimX,n=t.aimZ,i=jt+8;this.truck={x:t.x-e*i,z:t.z-n*i,ax:e,az:n,t:0,T:2*i/34,sp:34,hit:new Set},t.truckCd=this.truckCdMax,this.events.push({type:"truck"})}tickTruck(t){let e=this.truck;if(!e)return;e.t+=t,e.x+=e.ax*e.sp*t,e.z+=e.az*e.sp*t;for(let i of this.foes){if(i.dead||e.hit.has(i))continue;let r=i.x-e.x,a=i.z-e.z,o=r*e.ax+a*e.az,l=Math.abs(r*e.az-a*e.ax);Math.abs(o)<3.2&&l<1.5+i.r&&(e.hit.add(i),this.hitFoe(i,140,-1,"truck"),i.vx+=e.ax*12,i.vz+=e.az*12)}let n=this.boss;if(n&&!e.hit.has(n)&&n.state!=="dead"){let i=n.x-e.x,r=n.z-e.z,a=i*e.ax+r*e.az,o=Math.abs(i*e.az-r*e.ax);Math.abs(a)<3.5&&o<1.5+n.r&&(e.hit.add(n),this.hitBoss(160,-1,"truck"),n.stun=Math.max(n.stun,1.6),this.events.push({type:"truckHit"}))}e.t>e.T&&(this.truck=null)}doBurst(){let t=this.p;this.burst=0,this.fx.push({type:"burst",x:t.x,z:t.z,t:0,T:1.1,r:13});for(let n of this.foes)Math.hypot(n.x-t.x,n.z-t.z)<13&&(n.core=-1,this.hitFoe(n,70,-1,"burst"),n.tied=Math.max(n.tied,1));this.bolts.length=0;let e=this.boss;e&&e.state!=="dead"&&e.state!=="enter"&&(this.hitBoss(e.hpMax*.08,-1,"burst"),e.stun=Math.max(e.stun,2)),t.inv=1,this.events.push({type:"burst"})}tickFx(t){for(let e of this.fx)e.t+=t;this.fx=this.fx.filter(e=>e.t<e.T),this.won&&(this.wonT+=t)}bot(){let t=this.p,e=this.input,n=0,i=0,r=[];for(let c of this.foes)r.push(c);for(let c of r){let u=t.x-c.x,f=t.z-c.z,d=Math.hypot(u,f)||1,g=Math.max(0,7-d)/7;n+=u/d*g*2,i+=f/d*g*2}for(let c of this.bolts){let u=t.x-c.x,f=t.z-c.z;(Math.hypot(u,f)||1)<4&&(n+=-c.vz/10*Math.sign(u*c.vz-f*c.vx||1)*1.5,i+=c.vx/10*Math.sign(u*c.vz-f*c.vx||1)*1.5)}let a=this.boss;if(a&&a.state!=="dead"){let c=t.x-a.x,u=t.z-a.z,f=Math.hypot(c,u)||1,d=a.kind==="hornet"?6:8;if(f<d&&(n+=c/f*2,i+=u/f*2),a.tele&&a.tele.r){let g=t.x-a.tele.x,v=t.z-a.tele.z,m=Math.hypot(g,v)||1;m<a.tele.r+1&&(n+=g/m*3,i+=v/m*3)}if(a.tele&&a.tele.ax!==void 0&&(n+=-a.tele.az*3,i+=a.tele.ax*3),a.beam){let g=a.beam.a+a.beam.dir*.8;n+=Math.cos(g)*.5,i+=Math.sin(g)*.5}}let o=Math.hypot(t.x,t.z);o>jt-5&&(n-=t.x/o*1.5,i-=t.z/o*1.5),n+=Math.sin(this.t*.7)*.4,i+=Math.cos(this.t*.5)*.4;let l=Math.hypot(n,i);e.mx=l>.1?n/Math.max(1,l):0,e.mz=l>.1?i/Math.max(1,l):0,e.aiming=!1,e.fire=!0;let h=this.nearest(t.x,t.z,16);h&&h.core>=0&&h.core!==t.col&&(e.col=h.core),this.foes.length>5&&t.bolaCd<=0&&(e.bola=!0),t.truckCd<=0&&(this.foes.length>6||a)&&(e.truck=!0),this.burst>=1&&(this.foes.length>8||a&&a.hp<a.hpMax*.5)&&(e.burst=!0)}};var qu=0,rc=1,Yu=2;var Fh=1,wl=2,Dn=3,ni=0,ke=1,pn=2,wn=0,Qn=1,Sn=2,ac=3,oc=4,Zu=5,Mi=100,$u=101,Ju=102,lc=103,cc=104,Ku=200,ju=201,Qu=202,tf=203,Co=204,Po=205,ef=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,hf=214,uf=0,ff=1,df=2,Nr=3,pf=4,mf=5,gf=6,xf=7,Sl=0,vf=1,_f=2,ti=0,El=1,Tl=2,Al=3,Zs=4,yf=5,Rl=6,Cl=7;var Oh=300,as=301,os=302,Io=303,Lo=304,fa=306,Uo=1e3,mn=1001,Do=1002,Ue=1003,hc=1004;var As=1005;var qe=1006,Xa=1007;var wi=1008;var ei=1009,Mf=1010,bf=1011,Pl=1012,Bh=1013,jn=1014,bn=1015,xn=1016,kh=1017,Hh=1018,Si=1020,wf=1021,gn=1023,Sf=1024,Ef=1025,Ei=1026,ls=1027,Gh=1028,Vh=1029,Tf=1030,Wh=1031,Xh=1033,qa=33776,Ya=33777,Za=33778,$a=33779,uc=35840,fc=35841,dc=35842,pc=35843,qh=36196,mc=37492,gc=37496,xc=37808,vc=37809,_c=37810,yc=37811,Mc=37812,bc=37813,wc=37814,Sc=37815,Ec=37816,Tc=37817,Ac=37818,Rc=37819,Cc=37820,Pc=37821,Ja=36492,Ic=36494,Lc=36495,Af=36283,Uc=36284,Dc=36285,Nc=36286;var zr=2300,Fr=2301,Ka=2302,zc=2400,Fc=2401,Oc=2402;var Rf=3200,Cf=3201,Il=0,Pf=1,Kn="",rn="srgb",ai="srgb-linear",Ll="display-p3",da="display-p3-linear",Or="linear",ie="srgb",Br="rec709",kr="p3";var Oi=7680;var Bc=519,If=512,Lf=513,Uf=514,Yh=515,Df=516,Nf=517,zf=518,Ff=519,kc=35044,pa=35048;var Hc="300 es",No=1035,zn=2e3,Hr=2001,ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ja=Math.PI/180,zo=180/Math.PI;function $s(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function De(s,t,e){return Math.max(t,Math.min(e,s))}function Of(s,t){return(s%t+t)%t}function Qa(s,t,e){return(1-e)*s+e*t}function Gc(s){return(s&s-1)===0&&s!==0}function Fo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Rs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Xe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var st=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class s{constructor(t,e,n,i,r,a,o,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h)}set(t,e,n,i,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=i[0],m=i[3],p=i[6],M=i[1],y=i[4],_=i[7],w=i[2],T=i[5],S=i[8];return r[0]=a*v+o*M+l*w,r[3]=a*m+o*y+l*T,r[6]=a*p+o*_+l*S,r[1]=h*v+c*M+u*w,r[4]=h*m+c*y+u*T,r[7]=h*p+c*_+u*S,r[2]=f*v+d*M+g*w,r[5]=f*m+d*y+g*T,r[8]=f*p+d*_+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+i*r*h-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,f=o*l-c*r,d=h*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(i*h-c*n)*v,t[2]=(o*n-i*a)*v,t[3]=f*v,t[4]=(c*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=d*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-i*h,i*l,-i*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(to.makeScale(t,e)),this}rotate(t){return this.premultiply(to.makeRotation(-t)),this}translate(t,e){return this.premultiply(to.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},to=new Ht;function Zh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Gr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bf(){let s=Gr("canvas");return s.style.display="block",s}var Vc={};function kf(s){s in Vc||(Vc[s]=!0,console.warn(s))}var Wc=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Xc=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),cr={[ai]:{transfer:Or,primaries:Br,toReference:s=>s,fromReference:s=>s},[rn]:{transfer:ie,primaries:Br,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[da]:{transfer:Or,primaries:kr,toReference:s=>s.applyMatrix3(Xc),fromReference:s=>s.applyMatrix3(Wc)},[Ll]:{transfer:ie,primaries:kr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Xc),fromReference:s=>s.applyMatrix3(Wc).convertLinearToSRGB()}},Hf=new Set([ai,da]),Qt={enabled:!0,_workingColorSpace:ai,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Hf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=cr[t].toReference,i=cr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return cr[s].primaries},getTransfer:function(s){return s===Kn?Or:cr[s].transfer}};function ss(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function eo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Bi,Vr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Bi===void 0&&(Bi=Gr("canvas")),Bi.width=t.width,Bi.height=t.height;let n=Bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gf=0,Wr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(no(i[a].image)):r.push(no(i[a]))}else r=no(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function no(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Vr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vf=0,Ye=class s extends ii{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=mn,i=mn,r=qe,a=wi,o=gn,l=ei,h=s.DEFAULT_ANISOTROPY,c=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=$s(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uo:t.x=t.x-Math.floor(t.x);break;case mn:t.x=t.x<0?0:1;break;case Do:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uo:t.y=t.y-Math.floor(t.y);break;case mn:t.y=t.y<0?0:1;break;case Do:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=Oh;Ye.DEFAULT_ANISOTROPY=1;var Ce=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,_=(d+1)/2,w=(p+1)/2,T=(c+f)/4,S=(u+v)/4,C=(g+m)/4;return y>_&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=T/n,r=S/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=T/i,r=C/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=S/r,i=C/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-c)*(f-c));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(f-c)/M,this.w=Math.acos((h+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends ii{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Ye(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Wr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=class extends Ye{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var je=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],h=n[i+1],c=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||h!==d||c!==g){let m=1-o,p=l*f+h*d+c*g+u*v,M=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),T=Math.atan2(w,p*M);m=Math.sin(m*T)/w,o=Math.sin(o*T)/w}let _=o*M;if(l=l*m+f*_,h=h*m+d*_,c=c*m+g*_,u=u*m+v*_,m===1-o){let w=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=w,h*=w,c*=w,u*=w}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],h=n[i+2],c=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+c*u+l*d-h*f,t[e+1]=l*g+c*f+h*u-o*d,t[e+2]=h*g+c*d+o*f-l*u,t[e+3]=c*g-o*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"YXZ":this._x=f*c*u+h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"ZXY":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u-f*d*g;break;case"ZYX":this._x=f*c*u-h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u+f*d*g;break;case"YZX":this._x=f*c*u+h*d*g,this._y=h*d*u+f*c*g,this._z=h*c*g-f*d*u,this._w=h*c*u-f*d*g;break;case"XZY":this._x=f*c*u-h*d*g,this._y=h*d*u-f*c*g,this._z=h*c*g+f*d*u,this._w=h*c*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+i*h-r*l,this._y=i*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-i*o,this._w=a*c-n*o-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*i-o*n),c=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=i+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(De(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},io=new I,qc=new je,Fn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),ur.subVectors(this.max,Cs),ki.subVectors(t.a,Cs),Hi.subVectors(t.b,Cs),Gi.subVectors(t.c,Cs),Xn.subVectors(Hi,ki),qn.subVectors(Gi,Hi),pi.subVectors(ki,Gi);let e=[0,-Xn.z,Xn.y,0,-qn.z,qn.y,0,-pi.z,pi.y,Xn.z,0,-Xn.x,qn.z,0,-qn.x,pi.z,0,-pi.x,-Xn.y,Xn.x,0,-qn.y,qn.x,0,-pi.y,pi.x,0];return!so(e,ki,Hi,Gi,ur)||(e=[1,0,0,0,1,0,0,0,1],!so(e,ki,Hi,Gi,ur))?!1:(fr.crossVectors(Xn,qn),e=[fr.x,fr.y,fr.z],so(e,ki,Hi,Gi,ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cn=[new I,new I,new I,new I,new I,new I,new I,new I],un=new I,hr=new Fn,ki=new I,Hi=new I,Gi=new I,Xn=new I,qn=new I,pi=new I,Cs=new I,ur=new I,fr=new I,mi=new I;function so(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){mi.fromArray(s,r);let o=i.x*Math.abs(mi.x)+i.y*Math.abs(mi.y)+i.z*Math.abs(mi.z),l=t.dot(mi),h=e.dot(mi),c=n.dot(mi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Wf=new Fn,Ps=new I,ro=new I,si=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ro.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(ro)),this.expandByPoint(Ps.copy(t.center).sub(ro))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new I,ao=new I,dr=new I,Yn=new I,oo=new I,pr=new I,lo=new I,qr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ao.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),Yn.copy(this.origin).sub(ao);let r=t.distanceTo(e)*.5,a=-this.direction.dot(dr),o=Yn.dot(this.direction),l=-Yn.dot(dr),h=Yn.lengthSq(),c=Math.abs(1-a*a),u,f,d,g;if(c>0)if(u=a*l-o,f=a*o-l,g=r*c,u>=0)if(f>=-g)if(f<=g){let v=1/c;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ao).addScaledVector(dr,f),d}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),i=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,i=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,i=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,i,r){oo.subVectors(e,t),pr.subVectors(n,t),lo.crossVectors(oo,pr);let a=this.direction.dot(lo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Yn.subVectors(this.origin,t);let l=o*this.direction.dot(pr.crossVectors(Yn,pr));if(l<0)return null;let h=o*this.direction.dot(oo.cross(Yn));if(h<0||l+h>a)return null;let c=-o*Yn.dot(lo);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},se=class s{constructor(t,e,n,i,r,a,o,l,h,c,u,f,d,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,h,c,u,f,d,g,v,m)}set(t,e,n,i,r,a,o,l,h,c,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Vi.setFromMatrixColumn(t,0).length(),r=1/Vi.setFromMatrixColumn(t,1).length(),a=1/Vi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*c,d=a*u,g=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+g*h,e[5]=f-v*h,e[9]=-o*l,e[2]=v-f*h,e[6]=g+d*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,g=h*c,v=h*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,g=h*c,v=h*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*c,e[9]=v-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,d=a*u,g=o*c,v=o*u;e[0]=l*c,e[4]=g*h-d,e[8]=f*h+v,e[1]=l*u,e[5]=v*h+f,e[9]=d*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+v,e[5]=a*c,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*c,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,qf)}lookAt(t,e,n){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),Zn.crossVectors(n,Je),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),Zn.crossVectors(n,Je)),Zn.normalize(),mr.crossVectors(Je,Zn),i[0]=Zn.x,i[4]=mr.x,i[8]=Je.x,i[1]=Zn.y,i[5]=mr.y,i[9]=Je.y,i[2]=Zn.z,i[6]=mr.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],M=n[3],y=n[7],_=n[11],w=n[15],T=i[0],S=i[4],C=i[8],U=i[12],x=i[1],E=i[5],N=i[9],H=i[13],P=i[2],G=i[6],B=i[10],Z=i[14],$=i[3],J=i[7],nt=i[11],ot=i[15];return r[0]=a*T+o*x+l*P+h*$,r[4]=a*S+o*E+l*G+h*J,r[8]=a*C+o*N+l*B+h*nt,r[12]=a*U+o*H+l*Z+h*ot,r[1]=c*T+u*x+f*P+d*$,r[5]=c*S+u*E+f*G+d*J,r[9]=c*C+u*N+f*B+d*nt,r[13]=c*U+u*H+f*Z+d*ot,r[2]=g*T+v*x+m*P+p*$,r[6]=g*S+v*E+m*G+p*J,r[10]=g*C+v*N+m*B+p*nt,r[14]=g*U+v*H+m*Z+p*ot,r[3]=M*T+y*x+_*P+w*$,r[7]=M*S+y*E+_*G+w*J,r[11]=M*C+y*N+_*B+w*nt,r[15]=M*U+y*H+_*Z+w*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*h*u-r*o*f+n*h*f+i*o*d-n*l*d)+v*(+e*l*d-e*h*f+r*a*f-i*a*d+i*h*c-r*l*c)+m*(+e*h*u-e*o*d-r*a*u+n*a*d+r*o*c-n*h*c)+p*(-i*o*c-e*l*u+e*o*f+i*a*u-n*a*f+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*h-v*f*h+v*l*d-o*m*d-u*l*p+o*f*p,y=g*f*h-c*m*h-g*l*d+a*m*d+c*l*p-a*f*p,_=c*v*h-g*u*h+g*o*d-a*v*d-c*o*p+a*u*p,w=g*u*l-c*v*l-g*o*f+a*v*f+c*o*m-a*u*m,T=e*M+n*y+i*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/T;return t[0]=M*S,t[1]=(v*f*r-u*m*r-v*i*d+n*m*d+u*i*p-n*f*p)*S,t[2]=(o*m*r-v*l*r+v*i*h-n*m*h-o*i*p+n*l*p)*S,t[3]=(u*l*r-o*f*r-u*i*h+n*f*h+o*i*d-n*l*d)*S,t[4]=y*S,t[5]=(c*m*r-g*f*r+g*i*d-e*m*d-c*i*p+e*f*p)*S,t[6]=(g*l*r-a*m*r-g*i*h+e*m*h+a*i*p-e*l*p)*S,t[7]=(a*f*r-c*l*r+c*i*h-e*f*h-a*i*d+e*l*d)*S,t[8]=_*S,t[9]=(g*u*r-c*v*r-g*n*d+e*v*d+c*n*p-e*u*p)*S,t[10]=(a*v*r-g*o*r+g*n*h-e*v*h-a*n*p+e*o*p)*S,t[11]=(c*o*r-a*u*r-c*n*h+e*u*h+a*n*d-e*o*d)*S,t[12]=w*S,t[13]=(c*v*i-g*u*i+g*n*f-e*v*f-c*n*m+e*u*m)*S,t[14]=(g*o*i-a*v*i-g*n*l+e*v*l+a*n*m-e*o*m)*S,t[15]=(a*u*i-c*o*i+c*n*l-e*u*l-a*n*f+e*o*f)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-i*l,h*l+i*o,0,h*o+i*l,c*o+n,c*l-i*a,0,h*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,f=r*h,d=r*c,g=r*u,v=a*c,m=a*u,p=o*u,M=l*h,y=l*c,_=l*u,w=n.x,T=n.y,S=n.z;return i[0]=(1-(v+p))*w,i[1]=(d+_)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(d-_)*T,i[5]=(1-(f+p))*T,i[6]=(m+M)*T,i[7]=0,i[8]=(g+y)*S,i[9]=(m-M)*S,i[10]=(1-(f+v))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Vi.set(i[0],i[1],i[2]).length(),a=Vi.set(i[4],i[5],i[6]).length(),o=Vi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);let h=1/r,c=1/a,u=1/o;return fn.elements[0]*=h,fn.elements[1]*=h,fn.elements[2]*=h,fn.elements[4]*=c,fn.elements[5]*=c,fn.elements[6]*=c,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,e.setFromRotationMatrix(fn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=zn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(o===zn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Hr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=zn){let l=this.elements,h=1/(e-t),c=1/(n-i),u=1/(a-r),f=(e+t)*h,d=(n+i)*c,g,v;if(o===zn)g=(a+r)*u,v=-2*u;else if(o===Hr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vi=new I,fn=new se,Xf=new I(0,0,0),qf=new I(1,1,1),Zn=new I,mr=new I,Je=new I,Yc=new se,Zc=new je,He=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],h=i[5],c=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-De(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zc.setFromEuler(this),this.setFromQuaternion(Zc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var Yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yf=0,$c=new I,Wi=new je,In=new se,gr=new I,Is=new I,Zf=new I,$f=new je,Jc=new I(1,0,0),Kc=new I(0,1,0),jc=new I(0,0,1),Jf={type:"added"},Kf={type:"removed"},co={type:"childadded",child:null},ho={type:"childremoved",child:null},Pe=class s extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new He,n=new je,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new se},normalMatrix:{value:new Ht}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(jc,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Is,gr,this.up):In.lookAt(gr,Is,this.up),this.quaternion.setFromRotationMatrix(In),i&&(In.extractRotation(i.matrixWorld),Wi.setFromRotationMatrix(In),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),co.child=t,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),ho.child=t,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Is,$f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Pe.DEFAULT_UP=new I(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new I,Ln=new I,uo=new I,Un=new I,Xi=new I,qi=new I,Qc=new I,fo=new I,po=new I,mo=new I,es=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),dn.subVectors(t,e),i.cross(dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){dn.subVectors(i,e),Ln.subVectors(n,e),uo.subVectors(t,e);let a=dn.dot(dn),o=dn.dot(Ln),l=dn.dot(uo),h=Ln.dot(Ln),c=Ln.dot(uo),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-o*c)*f,g=(a*c-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static isFrontFacing(t,e,n,i){return dn.subVectors(n,e),Ln.subVectors(t,e),dn.cross(Ln).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),dn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Xi.subVectors(i,n),qi.subVectors(r,n),fo.subVectors(t,n);let l=Xi.dot(fo),h=qi.dot(fo);if(l<=0&&h<=0)return e.copy(n);po.subVectors(t,i);let c=Xi.dot(po),u=qi.dot(po);if(c>=0&&u<=c)return e.copy(i);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Xi,a);mo.subVectors(t,r);let d=Xi.dot(mo),g=qi.dot(mo);if(g>=0&&d<=g)return e.copy(r);let v=d*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(qi,o);let m=c*g-d*u;if(m<=0&&u-c>=0&&d-g>=0)return Qc.subVectors(r,i),o=(u-c)/(u-c+(d-g)),e.copy(i).addScaledVector(Qc,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},xr={h:0,s:0,l:0};function go(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=Of(t,1),e=De(e,0,1),n=De(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=go(a,r,t+1/3),this.g=go(a,r,t),this.b=go(a,r,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=$h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return Qt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(De(Oe.r*255,0,255))*65536+Math.round(De(Oe.g*255,0,255))*256+Math.round(De(Oe.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,i=Oe.g,r=Oe.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=rn){Qt.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,i=Oe.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(xr);let n=Qa($n.h,xr.h,e),i=Qa($n.s,xr.s,e),r=Qa($n.l,xr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new et;et.NAMES=$h;var jf=0,On=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=Qn,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Po,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qn&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qe=class extends On{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ye=new I,vr=new st,le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return kf("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix3(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyMatrix4(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.applyNormalMatrix(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ye.fromBufferAttribute(this,e),ye.transformDirection(t),this.setXYZ(e,ye.x,ye.y,ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),i=Xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),i=Xe(i,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}};var Zr=class extends le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends le{constructor(t,e,n){super(new Float32Array(t),e,n)}},Qf=0,sn=new se,xo=new Pe,Yi=new I,Ke=new Fn,Ls=new Fn,Re=new I,me=class s extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zh(t)?$r:Zr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Dt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(Ke.min,Ls.min),Ke.expandByPoint(Re),Re.addVectors(Ke.max,Ls.max),Ke.expandByPoint(Re)):(Ke.expandByPoint(Ls.min),Ke.expandByPoint(Ls.max))}Ke.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Re.fromBufferAttribute(o,h),l&&(Yi.fromBufferAttribute(t,h),Re.add(Yi)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new le(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new I,l[C]=new I;let h=new I,c=new I,u=new I,f=new st,d=new st,g=new st,v=new I,m=new I;function p(C,U,x){h.fromBufferAttribute(n,C),c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,x),c.sub(h),u.sub(h),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(E),m.copy(u).multiplyScalar(d.x).addScaledVector(c,-g.x).multiplyScalar(E),o[C].add(v),o[U].add(v),o[x].add(v),l[C].add(m),l[U].add(m),l[x].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,U=M.length;C<U;++C){let x=M[C],E=x.start,N=x.count;for(let H=E,P=E+N;H<P;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let y=new I,_=new I,w=new I,T=new I;function S(C){w.fromBufferAttribute(i,C),T.copy(w);let U=o[C];y.copy(U),y.sub(w.multiplyScalar(w.dot(U))).normalize(),_.crossVectors(T,U);let E=_.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,E)}for(let C=0,U=M.length;C<U;++C){let x=M[C],E=x.start,N=x.count;for(let H=E,P=E+N;H<P;H+=3)S(t.getX(H+0)),S(t.getX(H+1)),S(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new I,r=new I,a=new I,o=new I,l=new I,h=new I,c=new I,u=new I;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(i,r),c.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(i,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*c;for(let p=0;p<c;p++)f[g++]=h[d++]}return new le(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},th=new se,gi=new qr,_r=new si,eh=new I,Zi=new I,$i=new I,Ji=new I,vo=new I,yr=new I,Mr=new st,br=new st,wr=new st,nh=new I,ih=new I,sh=new I,Sr=new I,Er=new I,dt=class extends Pe{constructor(t=new me,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){yr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(vo.fromBufferAttribute(u,t),a?yr.addScaledVector(vo,c):yr.addScaledVector(vo.sub(e),c))}e.add(yr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(r),gi.copy(t.ray).recast(t.near),!(_r.containsPoint(gi.origin)===!1&&(gi.intersectSphere(_r,eh)===null||gi.origin.distanceToSquared(eh)>(t.far-t.near)**2))&&(th.copy(r).invert(),gi.copy(t.ray).applyMatrix4(th),!(n.boundingBox!==null&&gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,gi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,w=y;_<w;_+=3){let T=o.getX(_),S=o.getX(_+1),C=o.getX(_+2);i=Tr(this,p,t,n,h,c,u,T,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let M=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);i=Tr(this,a,t,n,h,c,u,M,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,w=y;_<w;_+=3){let T=_,S=_+1,C=_+2;i=Tr(this,p,t,n,h,c,u,T,S,C),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let M=m,y=m+1,_=m+2;i=Tr(this,a,t,n,h,c,u,M,y,_),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function td(s,t,e,n,i,r,a,o){let l;if(t.side===ke?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ni,o),l===null)return null;Er.copy(o),Er.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Er);return h<e.near||h>e.far?null:{distance:h,point:Er.clone(),object:s}}function Tr(s,t,e,n,i,r,a,o,l,h){s.getVertexPosition(o,Zi),s.getVertexPosition(l,$i),s.getVertexPosition(h,Ji);let c=td(s,t,e,n,Zi,$i,Ji,Sr);if(c){i&&(Mr.fromBufferAttribute(i,o),br.fromBufferAttribute(i,l),wr.fromBufferAttribute(i,h),c.uv=es.getInterpolation(Sr,Zi,$i,Ji,Mr,br,wr,new st)),r&&(Mr.fromBufferAttribute(r,o),br.fromBufferAttribute(r,l),wr.fromBufferAttribute(r,h),c.uv1=es.getInterpolation(Sr,Zi,$i,Ji,Mr,br,wr,new st)),a&&(nh.fromBufferAttribute(a,o),ih.fromBufferAttribute(a,l),sh.fromBufferAttribute(a,h),c.normal=es.getInterpolation(Sr,Zi,$i,Ji,nh,ih,sh,new I),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new I,materialIndex:0};es.getNormal(Zi,$i,Ji,u.normal),c.face=u}return c}var Bn=class s extends me{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Dt(h,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(u,2));function g(v,m,p,M,y,_,w,T,S,C,U){let x=_/S,E=w/C,N=_/2,H=w/2,P=T/2,G=S+1,B=C+1,Z=0,$=0,J=new I;for(let nt=0;nt<B;nt++){let ot=nt*E-H;for(let mt=0;mt<G;mt++){let zt=mt*x-N;J[v]=zt*M,J[m]=ot*y,J[p]=P,h.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[p]=T>0?1:-1,c.push(J.x,J.y,J.z),u.push(mt/S),u.push(1-nt/C),Z+=1}}for(let nt=0;nt<C;nt++)for(let ot=0;ot<S;ot++){let mt=f+ot+G*nt,zt=f+ot+G*(nt+1),q=f+(ot+1)+G*(nt+1),Q=f+(ot+1)+G*nt;l.push(mt,zt,Q),l.push(zt,q,Q),$+=6}o.addGroup(d,$,U),d+=$,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){let t={};for(let e=0;e<s.length;e++){let n=cs(s[e]);for(let i in n)t[i]=n[i]}return t}function ed(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jh(s){return s.getRenderTarget()===null?s.outputColorSpace:Qt.workingColorSpace}var oi={clone:cs,merge:Ve},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends On{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jr=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new I,rh=new st,ah=new st,Be=class extends Jr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ja*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,rh,ah),e.subVectors(ah,rh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ja*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/h,i*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ki=-90,ji=1,ko=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Be(Ki,ji,t,e);i.layers=this.layers,this.add(i);let r=new Be(Ki,ji,t,e);r.layers=this.layers,this.add(r);let a=new Be(Ki,ji,t,e);a.layers=this.layers,this.add(a);let o=new Be(Ki,ji,t,e);o.layers=this.layers,this.add(o);let l=new Be(Ki,ji,t,e);l.layers=this.layers,this.add(l);let h=new Be(Ki,ji,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kr=class extends Ye{constructor(t,e,n,i,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,n,i,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ho=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Kr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bn(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:wn});r.uniforms.tEquirect.value=e;let a=new dt(i,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=qe),new ko(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},_o=new I,sd=new I,rd=new Ht,Nn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=_o.subVectors(n,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(_o),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||rd.getNormalMatrix(t),i=this.coplanarPoint(_o).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xi=new si,Ar=new I,Os=class{constructor(t=new Nn,e=new Nn,n=new Nn,i=new Nn,r=new Nn,a=new Nn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],h=i[4],c=i[5],u=i[6],f=i[7],d=i[8],g=i[9],v=i[10],m=i[11],p=i[12],M=i[13],y=i[14],_=i[15];if(n[0].setComponents(l-r,f-h,m-d,_-p).normalize(),n[1].setComponents(l+r,f+h,m+d,_+p).normalize(),n[2].setComponents(l+a,f+c,m+g,_+M).normalize(),n[3].setComponents(l-a,f-c,m-g,_-M).normalize(),n[4].setComponents(l-o,f-u,m-v,_-y).normalize(),e===zn)n[5].setComponents(l+o,f+u,m+v,_+y).normalize();else if(e===Hr)n[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ar.x=i.normal.x>0?t.max.x:t.min.x,Ar.y=i.normal.y>0?t.max.y:t.min.y,Ar.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Kh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ad(s,t){let e=t.isWebGL2,n=new WeakMap;function i(h,c){let u=h.array,f=h.usage,d=u.byteLength,g=s.createBuffer();s.bindBuffer(c,g),s.bufferData(c,u,f),h.onUploadCallback();let v;if(u instanceof Float32Array)v=s.FLOAT;else if(u instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=s.SHORT;else if(u instanceof Uint32Array)v=s.UNSIGNED_INT;else if(u instanceof Int32Array)v=s.INT;else if(u instanceof Int8Array)v=s.BYTE;else if(u instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:h.version,size:d}}function r(h,c,u){let f=c.array,d=c._updateRange,g=c.updateRanges;if(s.bindBuffer(u,h),d.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let v=0,m=g.length;v<m;v++){let p=g[v];e?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}c.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),c.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let c=n.get(h);c&&(s.deleteBuffer(c.buffer),n.delete(h))}function l(h,c){if(h.isGLBufferAttribute){let f=n.get(h);(!f||f.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let u=n.get(h);if(u===void 0)n.set(h,i(h,c));else if(u.version<h.version){if(u.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,h,c),u.version=h.version}}return{get:a,remove:o,update:l}}var ge=class s extends me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),h=o+1,c=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<c;p++){let M=p*f-a;for(let y=0;y<h;y++){let _=y*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let y=M+h*p,_=M+h*(p+1),w=M+1+h*(p+1),T=M+1+h*p;d.push(y,_,T),d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},od=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Pd=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ld=`vec3 transformedNormal = objectNormal;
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
#endif`,Ud=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Od=`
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
}`,Bd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Gd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,$d=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Jd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rp=`PhysicalMaterial material;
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
#endif`,ap=`struct PhysicalMaterial {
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
}`,op=`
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bp=`#ifdef USE_MORPHNORMALS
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
#endif`,wp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qp=`float getShadowMask() {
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
}`,Yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,$p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,wm=`#define LAMBERT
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
}`,Sm=`#define LAMBERT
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define PHONG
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
}`,Im=`#define STANDARD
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
}`,Lm=`#define STANDARD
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
}`,Um=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:od,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:fd,aomap_fragment:dd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:xd,beginnormal_vertex:vd,bsdfs:_d,iridescence_fragment:yd,bumpmap_pars_fragment:Md,clipping_planes_fragment:bd,clipping_planes_pars_fragment:wd,clipping_planes_pars_vertex:Sd,clipping_planes_vertex:Ed,color_fragment:Td,color_pars_fragment:Ad,color_pars_vertex:Rd,color_vertex:Cd,common:Pd,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ld,displacementmap_pars_vertex:Ud,displacementmap_vertex:Dd,emissivemap_fragment:Nd,emissivemap_pars_fragment:zd,colorspace_fragment:Fd,colorspace_pars_fragment:Od,envmap_fragment:Bd,envmap_common_pars_fragment:kd,envmap_pars_fragment:Hd,envmap_pars_vertex:Gd,envmap_physical_pars_fragment:tp,envmap_vertex:Vd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:qd,fog_pars_fragment:Yd,gradientmap_pars_fragment:Zd,lightmap_fragment:$d,lightmap_pars_fragment:Jd,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:jd,lights_pars_begin:Qd,lights_toon_fragment:ep,lights_toon_pars_fragment:np,lights_phong_fragment:ip,lights_phong_pars_fragment:sp,lights_physical_fragment:rp,lights_physical_pars_fragment:ap,lights_fragment_begin:op,lights_fragment_maps:lp,lights_fragment_end:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:dp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:_p,morphinstance_vertex:yp,morphcolor_vertex:Mp,morphnormal_vertex:bp,morphtarget_pars_vertex:wp,morphtarget_vertex:Sp,normal_fragment_begin:Ep,normal_fragment_maps:Tp,normal_pars_fragment:Ap,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Dp,opaque_fragment:Np,packing:zp,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:kp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:qp,skinbase_vertex:Yp,skinning_pars_vertex:Zp,skinning_vertex:$p,skinnormal_vertex:Jp,specularmap_fragment:Kp,specularmap_pars_fragment:jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:am,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:fm,depth_vert:dm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:xm,equirect_frag:vm,linedashed_vert:_m,linedashed_frag:ym,meshbasic_vert:Mm,meshbasic_frag:bm,meshlambert_vert:wm,meshlambert_frag:Sm,meshmatcap_vert:Em,meshmatcap_frag:Tm,meshnormal_vert:Am,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Pm,meshphysical_vert:Im,meshphysical_frag:Lm,meshtoon_vert:Um,meshtoon_frag:Dm,points_vert:Nm,points_frag:zm,shadow_vert:Fm,shadow_frag:Om,sprite_vert:Bm,sprite_frag:km},at={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Mn={basic:{uniforms:Ve([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Ve([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new et(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Ve([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Ve([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Ve([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new et(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Ve([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Ve([at.points,at.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Ve([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Ve([at.common,at.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Ve([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Ve([at.sprite,at.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:Ve([at.common,at.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:Ve([at.lights,at.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Mn.physical={uniforms:Ve([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Rr={r:0,b:0,g:0},vi=new He,Hm=new se;function Gm(s,t,e,n,i,r,a){let o=new et(0),l=r===!0?0:1,h,c,u=null,f=0,d=null;function g(m,p){let M=!1,y=p.isScene===!0?p.background:null;y&&y.isTexture&&(y=(p.backgroundBlurriness>0?e:t).get(y)),y===null?v(o,l):y&&y.isColor&&(v(y,1),M=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===fa)?(c===void 0&&(c=new dt(new Bn(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:cs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,T,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),vi.copy(p.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(vi)),c.material.toneMapped=Qt.getTransfer(y.colorSpace)!==ie,(u!==y||f!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new dt(new ge(2,2),new de({name:"BackgroundMaterial",uniforms:cs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(y.colorSpace)!==ie,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null))}function v(m,p){m.getRGB(Rr,Jh(s)),n.buffers.color.setClear(Rr.r,Rr.g,Rr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(o,l)},render:g}}function Vm(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),h=l,c=!1;function u(P,G,B,Z,$){let J=!1;if(a){let nt=v(Z,B,G);h!==nt&&(h=nt,d(h.object)),J=p(P,Z,B,$),J&&M(P,Z,B,$)}else{let nt=G.wireframe===!0;(h.geometry!==Z.id||h.program!==B.id||h.wireframe!==nt)&&(h.geometry=Z.id,h.program=B.id,h.wireframe=nt,J=!0)}$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(J||c)&&(c=!1,C(P,G,B,Z),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(P){return n.isWebGL2?s.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?s.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function v(P,G,B){let Z=B.wireframe===!0,$=o[P.id];$===void 0&&($={},o[P.id]=$);let J=$[G.id];J===void 0&&(J={},$[G.id]=J);let nt=J[Z];return nt===void 0&&(nt=m(f()),J[Z]=nt),nt}function m(P){let G=[],B=[],Z=[];for(let $=0;$<i;$++)G[$]=0,B[$]=0,Z[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:Z,object:P,attributes:{},index:null}}function p(P,G,B,Z){let $=h.attributes,J=G.attributes,nt=0,ot=B.getAttributes();for(let mt in ot)if(ot[mt].location>=0){let q=$[mt],Q=J[mt];if(Q===void 0&&(mt==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),mt==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;nt++}return h.attributesNum!==nt||h.index!==Z}function M(P,G,B,Z){let $={},J=G.attributes,nt=0,ot=B.getAttributes();for(let mt in ot)if(ot[mt].location>=0){let q=J[mt];q===void 0&&(mt==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),mt==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),$[mt]=Q,nt++}h.attributes=$,h.attributesNum=nt,h.index=Z}function y(){let P=h.newAttributes;for(let G=0,B=P.length;G<B;G++)P[G]=0}function _(P){w(P,0)}function w(P,G){let B=h.newAttributes,Z=h.enabledAttributes,$=h.attributeDivisors;B[P]=1,Z[P]===0&&(s.enableVertexAttribArray(P),Z[P]=1),$[P]!==G&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,G),$[P]=G)}function T(){let P=h.newAttributes,G=h.enabledAttributes;for(let B=0,Z=G.length;B<Z;B++)G[B]!==P[B]&&(s.disableVertexAttribArray(B),G[B]=0)}function S(P,G,B,Z,$,J,nt){nt===!0?s.vertexAttribIPointer(P,G,B,$,J):s.vertexAttribPointer(P,G,B,Z,$,J)}function C(P,G,B,Z){if(n.isWebGL2===!1&&(P.isInstancedMesh||Z.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let $=Z.attributes,J=B.getAttributes(),nt=G.defaultAttributeValues;for(let ot in J){let mt=J[ot];if(mt.location>=0){let zt=$[ot];if(zt===void 0&&(ot==="instanceMatrix"&&P.instanceMatrix&&(zt=P.instanceMatrix),ot==="instanceColor"&&P.instanceColor&&(zt=P.instanceColor)),zt!==void 0){let q=zt.normalized,Q=zt.itemSize,pt=e.get(zt);if(pt===void 0)continue;let Ct=pt.buffer,yt=pt.type,gt=pt.bytesPerElement,ee=n.isWebGL2===!0&&(yt===s.INT||yt===s.UNSIGNED_INT||zt.gpuType===Bh);if(zt.isInterleavedBufferAttribute){let Pt=zt.data,F=Pt.stride,Ie=zt.offset;if(Pt.isInstancedInterleavedBuffer){for(let bt=0;bt<mt.locationSize;bt++)w(mt.location+bt,Pt.meshPerAttribute);P.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let bt=0;bt<mt.locationSize;bt++)_(mt.location+bt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let bt=0;bt<mt.locationSize;bt++)S(mt.location+bt,Q/mt.locationSize,yt,q,F*gt,(Ie+Q/mt.locationSize*bt)*gt,ee)}else{if(zt.isInstancedBufferAttribute){for(let Pt=0;Pt<mt.locationSize;Pt++)w(mt.location+Pt,zt.meshPerAttribute);P.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let Pt=0;Pt<mt.locationSize;Pt++)_(mt.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let Pt=0;Pt<mt.locationSize;Pt++)S(mt.location+Pt,Q/mt.locationSize,yt,q,Q*gt,Q/mt.locationSize*Pt*gt,ee)}}else if(nt!==void 0){let q=nt[ot];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(mt.location,q);break;case 3:s.vertexAttrib3fv(mt.location,q);break;case 4:s.vertexAttrib4fv(mt.location,q);break;default:s.vertexAttrib1fv(mt.location,q)}}}}T()}function U(){N();for(let P in o){let G=o[P];for(let B in G){let Z=G[B];for(let $ in Z)g(Z[$].object),delete Z[$];delete G[B]}delete o[P]}}function x(P){if(o[P.id]===void 0)return;let G=o[P.id];for(let B in G){let Z=G[B];for(let $ in Z)g(Z[$].object),delete Z[$];delete G[B]}delete o[P.id]}function E(P){for(let G in o){let B=o[G];if(B[P.id]===void 0)continue;let Z=B[P.id];for(let $ in Z)g(Z[$].object),delete Z[$];delete B[P.id]}}function N(){H(),c=!0,h!==l&&(h=l,d(h.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:N,resetDefaultState:H,dispose:U,releaseStatesOfGeometry:x,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:_,disableUnusedAttributes:T}}function Wm(s,t,e,n){let i=n.isWebGL2,r;function a(c){r=c}function o(c,u){s.drawArrays(r,c,u),e.update(u,r,1)}function l(c,u,f){if(f===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,c,u,f),e.update(u,r,f)}function h(c,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(c[g],u[g]);else{d.multiDrawArraysWEBGL(r,c,0,u,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function Xm(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||t.has("WEBGL_draw_buffers"),c=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),y=f>0,_=a||t.has("OES_texture_float"),w=y&&_,T=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:y,floatFragmentTextures:_,floatVertexTextures:w,maxSamples:T}}function qm(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Nn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?c(null):h();else{let M=r?0:n,y=M*4,_=p.clippingState||null;l.value=_,_=c(g,f,y,d);for(let w=0;w!==y;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==v;++y,_+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Ym(s){let t=new WeakMap;function e(a,o){return o===Io?a.mapping=as:o===Lo&&(a.mapping=os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Io||o===Lo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Ho(l.height);return h.fromEquirectangularTexture(s,a),t.set(a,h),a.addEventListener("dispose",i),e(h.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var hs=class extends Jr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ns=4,oh=[.125,.215,.35,.446,.526,.582],bi=20,yo=new hs,lh=new et,Mo=null,bo=0,wo=0,yi=(1+Math.sqrt(5))/2,Qi=1/yi,ch=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,yi,Qi),new I(0,yi,-Qi),new I(Qi,0,yi),new I(-Qi,0,yi),new I(yi,Qi,0),new I(-yi,Qi,0)],jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mo,bo,wo),t.scissorTest=!1,Cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),wo=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:xn,format:gn,colorSpace:ai,depthBuffer:!1},i=hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zm(r)),this._blurMaterial=$m(r,t,e)}return i}_compileMaterial(t){let e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,n,i){let o=new Be(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(lh),c.toneMapping=ti,c.autoClear=!1;let d=new Qe({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),g=new dt(new Bn,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(lh),v=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let y=this._cubeSize;Cr(i,M*y,p>2?y:0,y,y),c.setRenderTarget(i),v&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===as||t.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new dt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Cr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,yo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=ch[(i-1)%ch.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new dt(this._lodPlanes[i],h),f=h.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*bi-1),v=r/g,m=isFinite(r)?1+Math.floor(c*v):bi;m>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);let p=[],M=0;for(let S=0;S<bi;++S){let C=S/v,U=Math.exp(-C*C/2);p.push(U),S===0?M+=U:S<m&&(M+=2*U)}for(let S=0;S<p.length;S++)p[S]=p[S]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[i],w=3*_*(i>y-ns?i-y+ns:0),T=4*(this._cubeSize-_);Cr(e,w,T,3*_,2*_),l.setRenderTarget(e),l.render(u,yo)}};function Zm(s){let t=[],e=[],n=[],i=s,r=s-ns+1+oh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-ns?l=oh[a-s+ns-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let S=T%3*2/3-1,C=T>2?0:-1,U=[S,C,0,S+2/3,C,0,S+2/3,C+1,0,S,C,0,S+2/3,C+1,0,S,C+1,0];M.set(U,v*g*T),y.set(f,m*g*T);let x=[T,T,T,T,T,T];_.set(x,p*g*T)}let w=new me;w.setAttribute("position",new le(M,v)),w.setAttribute("uv",new le(y,m)),w.setAttribute("faceIndex",new le(_,p)),t.push(w),i>ns&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hh(s,t,e){let n=new We(s,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function $m(s,t,e){let n=new Float32Array(bi),i=new I(0,1,0);return new de({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function uh(){return new de({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:wn,depthTest:!1,depthWrite:!1})}function fh(){return new de({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wn,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function Jm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Io||l===Lo,c=l===as||l===os;if(h||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new jr(s)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(h&&u&&u.height>0||c&&u&&i(u)){e===null&&(e=new jr(s));let f=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function i(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Km(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jm(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],s.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let M=d.array;v=d.version;for(let y=0,_=M.length;y<_;y+=3){let w=M[y+0],T=M[y+1],S=M[y+2];f.push(w,T,T,S,S,w)}}else if(g!==void 0){let M=g.array;v=g.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let w=y+0,T=y+1,S=y+2;f.push(w,T,T,S,S,w)}}else return;let m=new(Zh(f)?$r:Zr)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function c(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Qm(s,t,e,n){let i=n.isWebGL2,r;function a(d){r=d}let o,l;function h(d){o=d.type,l=d.bytesPerElement}function c(d,g){s.drawElements(r,g,o,d*l),e.update(g,r,1)}function u(d,g,v){if(v===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,d*l,v),e.update(g,r,v)}function f(d,g,v){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(d[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,d,0,v);let p=0;for(let M=0;M<v;M++)p+=g[M];e.update(p,r,1)}}this.setMode=a,this.setIndex=h,this.render=c,this.renderInstances=u,this.renderMultiDraw=f}function t0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function e0(s,t){return s[0]-t[0]}function n0(s,t){return Math.abs(t[1])-Math.abs(s[1])}function i0(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new Ce,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,c,u){let f=h.morphTargetInfluences;if(t.isWebGL2===!0){let d=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,g=d!==void 0?d.length:0,v=r.get(c);if(v===void 0||v.count!==g){let N=function(){x.dispose(),r.delete(c),c.removeEventListener("dispose",N)};v!==void 0&&v.texture.dispose();let m=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,M=c.morphAttributes.color!==void 0,y=c.morphAttributes.position||[],_=c.morphAttributes.normal||[],w=c.morphAttributes.color||[],T=0;m===!0&&(T=1),p===!0&&(T=2),M===!0&&(T=3);let S=c.attributes.position.count*T,C=1;S>t.maxTextureSize&&(C=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let U=new Float32Array(S*C*4*g),x=new Xr(U,S,C,g);x.type=bn,x.needsUpdate=!0;let E=T*4;for(let H=0;H<g;H++){let P=y[H],G=_[H],B=w[H],Z=S*C*4*H;for(let $=0;$<P.count;$++){let J=$*E;m===!0&&(a.fromBufferAttribute(P,$),U[Z+J+0]=a.x,U[Z+J+1]=a.y,U[Z+J+2]=a.z,U[Z+J+3]=0),p===!0&&(a.fromBufferAttribute(G,$),U[Z+J+4]=a.x,U[Z+J+5]=a.y,U[Z+J+6]=a.z,U[Z+J+7]=0),M===!0&&(a.fromBufferAttribute(B,$),U[Z+J+8]=a.x,U[Z+J+9]=a.y,U[Z+J+10]=a.z,U[Z+J+11]=B.itemSize===4?a.w:1)}}v={count:g,texture:x,size:new st(S,C)},r.set(c,v),c.addEventListener("dispose",N)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",h.morphTexture,e);else{let m=0;for(let M=0;M<f.length;M++)m+=f[M];let p=c.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f)}u.getUniforms().setValue(s,"morphTargetsTexture",v.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let d=f===void 0?0:f.length,g=n[c.id];if(g===void 0||g.length!==d){g=[];for(let y=0;y<d;y++)g[y]=[y,0];n[c.id]=g}for(let y=0;y<d;y++){let _=g[y];_[0]=y,_[1]=f[y]}g.sort(n0);for(let y=0;y<8;y++)y<d&&g[y][1]?(o[y][0]=g[y][0],o[y][1]=g[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(e0);let v=c.morphAttributes.position,m=c.morphAttributes.normal,p=0;for(let y=0;y<8;y++){let _=o[y],w=_[0],T=_[1];w!==Number.MAX_SAFE_INTEGER&&T?(v&&c.getAttribute("morphTarget"+y)!==v[w]&&c.setAttribute("morphTarget"+y,v[w]),m&&c.getAttribute("morphNormal"+y)!==m[w]&&c.setAttribute("morphNormal"+y,m[w]),i[y]=T,p+=T):(v&&c.hasAttribute("morphTarget"+y)===!0&&c.deleteAttribute("morphTarget"+y),m&&c.hasAttribute("morphNormal"+y)===!0&&c.deleteAttribute("morphNormal"+y),i[y]=0)}let M=c.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",M),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function s0(s,t,e,n){let i=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(i.get(u)!==h&&(t.update(u),i.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==h&&(f.update(),i.set(f,h))}return u}function a(){i=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Qr=class extends Ye{constructor(t,e,n,i,r,a,o,l,h,c){if(c=c!==void 0?c:Ei,c!==Ei&&c!==ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Ei&&(n=jn),n===void 0&&c===ls&&(n=Si),super(null,i,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ue,this.minFilter=l!==void 0?l:Ue,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},jh=new Ye,Qh=new Qr(1,1);Qh.compareFunction=Yh;var tu=new Xr,eu=new Bo,nu=new Kr,dh=[],ph=[],mh=new Float32Array(16),gh=new Float32Array(9),xh=new Float32Array(4);function ps(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=dh[i];if(r===void 0&&(r=new Float32Array(i),dh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Se(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ee(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ma(s,t){let e=ph[t];e===void 0&&(e=new Int32Array(t),ph[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function r0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function a0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2fv(this.addr,t),Ee(e,t)}}function o0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;s.uniform3fv(this.addr,t),Ee(e,t)}}function l0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4fv(this.addr,t),Ee(e,t)}}function c0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;xh.set(n),s.uniformMatrix2fv(this.addr,!1,xh),Ee(e,n)}}function h0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;gh.set(n),s.uniformMatrix3fv(this.addr,!1,gh),Ee(e,n)}}function u0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ee(e,t)}else{if(Se(e,n))return;mh.set(n),s.uniformMatrix4fv(this.addr,!1,mh),Ee(e,n)}}function f0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function d0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2iv(this.addr,t),Ee(e,t)}}function p0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3iv(this.addr,t),Ee(e,t)}}function m0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4iv(this.addr,t),Ee(e,t)}}function g0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function x0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;s.uniform2uiv(this.addr,t),Ee(e,t)}}function v0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;s.uniform3uiv(this.addr,t),Ee(e,t)}}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;s.uniform4uiv(this.addr,t),Ee(e,t)}}function y0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Qh:jh;e.setTexture2D(t||r,i)}function M0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||eu,i)}function b0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||nu,i)}function w0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||tu,i)}function S0(s){switch(s){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return d0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return v0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return y0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return w0}}function E0(s,t){s.uniform1fv(this.addr,t)}function T0(s,t){let e=ps(t,this.size,2);s.uniform2fv(this.addr,e)}function A0(s,t){let e=ps(t,this.size,3);s.uniform3fv(this.addr,e)}function R0(s,t){let e=ps(t,this.size,4);s.uniform4fv(this.addr,e)}function C0(s,t){let e=ps(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function P0(s,t){let e=ps(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function I0(s,t){let e=ps(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function L0(s,t){s.uniform1iv(this.addr,t)}function U0(s,t){s.uniform2iv(this.addr,t)}function D0(s,t){s.uniform3iv(this.addr,t)}function N0(s,t){s.uniform4iv(this.addr,t)}function z0(s,t){s.uniform1uiv(this.addr,t)}function F0(s,t){s.uniform2uiv(this.addr,t)}function O0(s,t){s.uniform3uiv(this.addr,t)}function B0(s,t){s.uniform4uiv(this.addr,t)}function k0(s,t,e){let n=this.cache,i=t.length,r=ma(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||jh,r[a])}function H0(s,t,e){let n=this.cache,i=t.length,r=ma(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||eu,r[a])}function G0(s,t,e){let n=this.cache,i=t.length,r=ma(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||nu,r[a])}function V0(s,t,e){let n=this.cache,i=t.length,r=ma(e,i);Se(n,r)||(s.uniform1iv(this.addr,r),Ee(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||tu,r[a])}function W0(s){switch(s){case 5126:return E0;case 35664:return T0;case 35665:return A0;case 35666:return R0;case 35674:return C0;case 35675:return P0;case 35676:return I0;case 5124:case 35670:return L0;case 35667:case 35671:return U0;case 35668:case 35672:return D0;case 35669:case 35673:return N0;case 5125:return z0;case 36294:return F0;case 36295:return O0;case 36296:return B0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return V0}}var Go=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S0(e.type)}},Vo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}},Wo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},So=/(\w+)(\])?(\[|\.)?/g;function vh(s,t){s.seq.push(t),s.map[t.id]=t}function X0(s,t,e){let n=s.name,i=n.length;for(So.lastIndex=0;;){let r=So.exec(n),a=So.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===i){vh(e,h===void 0?new Go(o,s,t):new Vo(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Wo(o),vh(e,u)),e=u}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);X0(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function _h(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var q0=37297,Y0=0;function Z0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function $0(s){let t=Qt.getPrimaries(Qt.workingColorSpace),e=Qt.getPrimaries(s),n;switch(t===e?n="":t===kr&&e===Br?n="LinearDisplayP3ToLinearSRGB":t===Br&&e===kr&&(n="LinearSRGBToLinearDisplayP3"),s){case ai:case da:return[n,"LinearTransferOETF"];case rn:case Ll:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function yh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Z0(s.getShaderSource(t),a)}else return i}function J0(s,t){let e=$0(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function K0(s,t){let e;switch(t){case El:e="Linear";break;case Tl:e="Reinhard";break;case Al:e="OptimizedCineon";break;case Zs:e="ACESFilmic";break;case Rl:e="AgX";break;case Cl:e="Neutral";break;case yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function j0(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(is).join(`
`)}function Q0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(is).join(`
`)}function tg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function eg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function is(s){return s!==""}function Mh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(s){return s.replace(ng,sg)}var ig=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function sg(s,t){let e=kt[t];if(e===void 0){let n=ig.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xo(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wh(s){return s.replace(rg,ag)}function ag(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Sh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	`;return s.isWebGL2&&(t+=`precision ${s.precision} sampler3D;
		precision ${s.precision} sampler2DArray;
		precision ${s.precision} sampler2DShadow;
		precision ${s.precision} samplerCubeShadow;
		precision ${s.precision} sampler2DArrayShadow;
		precision ${s.precision} isampler2D;
		precision ${s.precision} isampler3D;
		precision ${s.precision} isamplerCube;
		precision ${s.precision} isampler2DArray;
		precision ${s.precision} usampler2D;
		precision ${s.precision} usampler3D;
		precision ${s.precision} usamplerCube;
		precision ${s.precision} usampler2DArray;
		`),s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function og(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Dn&&(t="SHADOWMAP_TYPE_VSM"),t}function lg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case as:case os:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===os&&(t="ENVMAP_MODE_REFRACTION"),t}function hg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Sl:t="ENVMAP_BLENDING_MULTIPLY";break;case vf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function ug(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function fg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=og(e),h=lg(e),c=cg(e),u=hg(e),f=ug(e),d=e.isWebGL2?"":j0(e),g=Q0(e),v=tg(r),m=i.createProgram(),p,M,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(is).join(`
`),p.length>0&&(p+=`
`),M=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(is).join(`
`),M.length>0&&(M+=`
`)):(p=[Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(is).join(`
`),M=[d,Sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?kt.tonemapping_pars_fragment:"",e.toneMapping!==ti?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,J0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(is).join(`
`)),a=Xo(a),a=Mh(a,e),a=bh(a,e),o=Xo(o),o=Mh(o,e),o=bh(o,e),a=wh(a),o=wh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let _=y+p+a,w=y+M+o,T=_h(i,i.VERTEX_SHADER,_),S=_h(i,i.FRAGMENT_SHADER,w);i.attachShader(m,T),i.attachShader(m,S),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function C(N){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(m).trim(),P=i.getShaderInfoLog(T).trim(),G=i.getShaderInfoLog(S).trim(),B=!0,Z=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,S);else{let $=yh(i,T,"vertex"),J=yh(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+$+`
`+J)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(P===""||G==="")&&(Z=!1);Z&&(N.diagnostics={runnable:B,programLog:H,vertexShader:{log:P,prefix:p},fragmentShader:{log:G,prefix:M}})}i.deleteShader(T),i.deleteShader(S),U=new rs(i,m),x=eg(i,m)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let x;this.getAttributes=function(){return x===void 0&&C(this),x};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(m,q0)),E},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=S,this}var dg=0,qo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yo(t),e.set(t,n)),n}},Yo=class{constructor(t){this.id=dg++,this.code=t,this.usedTimes=0}};function pg(s,t,e,n,i,r,a){let o=new Yr,l=new qo,h=new Set,c=[],u=i.isWebGL2,f=i.logarithmicDepthBuffer,d=i.vertexTextures,g=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return h.add(x),x===0?"uv":`uv${x}`}function p(x,E,N,H,P){let G=H.fog,B=P.geometry,Z=x.isMeshStandardMaterial?H.environment:null,$=(x.isMeshStandardMaterial?e:t).get(x.envMap||Z),J=$&&$.mapping===fa?$.image.height:null,nt=v[x.type];x.precision!==null&&(g=i.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let ot=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,mt=ot!==void 0?ot.length:0,zt=0;B.morphAttributes.position!==void 0&&(zt=1),B.morphAttributes.normal!==void 0&&(zt=2),B.morphAttributes.color!==void 0&&(zt=3);let q,Q,pt,Ct;if(nt){let ae=Mn[nt];q=ae.vertexShader,Q=ae.fragmentShader}else q=x.vertexShader,Q=x.fragmentShader,l.update(x),pt=l.getVertexShaderID(x),Ct=l.getFragmentShaderID(x);let yt=s.getRenderTarget(),gt=P.isInstancedMesh===!0,ee=P.isBatchedMesh===!0,Pt=!!x.map,F=!!x.matcap,Ie=!!$,bt=!!x.aoMap,Wt=!!x.lightMap,Et=!!x.bumpMap,$t=!!x.normalMap,Gt=!!x.displacementMap,Xt=!!x.emissiveMap,xe=!!x.metalnessMap,R=!!x.roughnessMap,b=x.anisotropy>0,Y=x.clearcoat>0,K=x.iridescence>0,tt=x.sheen>0,j=x.transmission>0,Ft=b&&!!x.anisotropyMap,At=Y&&!!x.clearcoatMap,lt=Y&&!!x.clearcoatNormalMap,ht=Y&&!!x.clearcoatRoughnessMap,Ot=K&&!!x.iridescenceMap,it=K&&!!x.iridescenceThicknessMap,_e=tt&&!!x.sheenColorMap,qt=tt&&!!x.sheenRoughnessMap,Mt=!!x.specularMap,xt=!!x.specularColorMap,vt=!!x.specularIntensityMap,Jt=j&&!!x.transmissionMap,Lt=j&&!!x.thicknessMap,ce=!!x.gradientMap,L=!!x.alphaMap,ct=x.alphaTest>0,V=!!x.alphaHash,rt=!!x.extensions,ut=ti;x.toneMapped&&(yt===null||yt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let Zt={isWebGL2:u,shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:Q,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:ee,instancing:gt,instancingColor:gt&&P.instanceColor!==null,instancingMorph:gt&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:yt===null?s.outputColorSpace:yt.isXRRenderTarget===!0?yt.texture.colorSpace:ai,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:F,envMap:Ie,envMapMode:Ie&&$.mapping,envMapCubeUVHeight:J,aoMap:bt,lightMap:Wt,bumpMap:Et,normalMap:$t,displacementMap:d&&Gt,emissiveMap:Xt,normalMapObjectSpace:$t&&x.normalMapType===Pf,normalMapTangentSpace:$t&&x.normalMapType===Il,metalnessMap:xe,roughnessMap:R,anisotropy:b,anisotropyMap:Ft,clearcoat:Y,clearcoatMap:At,clearcoatNormalMap:lt,clearcoatRoughnessMap:ht,iridescence:K,iridescenceMap:Ot,iridescenceThicknessMap:it,sheen:tt,sheenColorMap:_e,sheenRoughnessMap:qt,specularMap:Mt,specularColorMap:xt,specularIntensityMap:vt,transmission:j,transmissionMap:Jt,thicknessMap:Lt,gradientMap:ce,opaque:x.transparent===!1&&x.blending===Qn&&x.alphaToCoverage===!1,alphaMap:L,alphaTest:ct,alphaHash:V,combine:x.combine,mapUv:Pt&&m(x.map.channel),aoMapUv:bt&&m(x.aoMap.channel),lightMapUv:Wt&&m(x.lightMap.channel),bumpMapUv:Et&&m(x.bumpMap.channel),normalMapUv:$t&&m(x.normalMap.channel),displacementMapUv:Gt&&m(x.displacementMap.channel),emissiveMapUv:Xt&&m(x.emissiveMap.channel),metalnessMapUv:xe&&m(x.metalnessMap.channel),roughnessMapUv:R&&m(x.roughnessMap.channel),anisotropyMapUv:Ft&&m(x.anisotropyMap.channel),clearcoatMapUv:At&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:lt&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:it&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:qt&&m(x.sheenRoughnessMap.channel),specularMapUv:Mt&&m(x.specularMap.channel),specularColorMapUv:xt&&m(x.specularColorMap.channel),specularIntensityMapUv:vt&&m(x.specularIntensityMap.channel),transmissionMapUv:Jt&&m(x.transmissionMap.channel),thicknessMapUv:Lt&&m(x.thicknessMap.channel),alphaMapUv:L&&m(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&($t||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(Pt||L),fog:!!G,useFog:x.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:P.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:zt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:rt&&x.extensions.derivatives===!0,extensionFragDepth:rt&&x.extensions.fragDepth===!0,extensionDrawBuffers:rt&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:rt&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:rt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:rt&&x.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Zt.vertexUv1s=h.has(1),Zt.vertexUv2s=h.has(2),Zt.vertexUv3s=h.has(3),h.clear(),Zt}function M(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)E.push(N),E.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(y(E,x),_(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function y(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function _(x,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.instancingMorph&&o.enable(4),E.matcap&&o.enable(5),E.envMap&&o.enable(6),E.normalMapObjectSpace&&o.enable(7),E.normalMapTangentSpace&&o.enable(8),E.clearcoat&&o.enable(9),E.iridescence&&o.enable(10),E.alphaTest&&o.enable(11),E.vertexColors&&o.enable(12),E.vertexAlphas&&o.enable(13),E.vertexUv1s&&o.enable(14),E.vertexUv2s&&o.enable(15),E.vertexUv3s&&o.enable(16),E.vertexTangents&&o.enable(17),E.anisotropy&&o.enable(18),E.alphaHash&&o.enable(19),E.batching&&o.enable(20),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.alphaToCoverage&&o.enable(20),x.push(o.mask)}function w(x){let E=v[x.type],N;if(E){let H=Mn[E];N=oi.clone(H.uniforms)}else N=x.uniforms;return N}function T(x,E){let N;for(let H=0,P=c.length;H<P;H++){let G=c[H];if(G.cacheKey===E){N=G,++N.usedTimes;break}}return N===void 0&&(N=new fg(s,E,x,r),c.push(N)),N}function S(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),x.destroy()}}function C(x){l.remove(x)}function U(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:w,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:U}}function mg(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function gg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Th(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function h(u,f){e.length>1&&e.sort(u||gg),n.length>1&&n.sort(f||Eh),i.length>1&&i.sort(f||Eh)}function c(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:c,sort:h}}function xg(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Th,s.set(n,[a])):i>=r.length?(a=new Th,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function vg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new et};break;case"SpotLight":e={position:new I,direction:new I,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new et,groundColor:new et};break;case"RectAreaLight":e={color:new et,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function _g(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var yg=0;function Mg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function bg(s,t){let e=new vg,n=_g(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let r=new I,a=new se,o=new se;function l(c,u){let f=0,d=0,g=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let v=0,m=0,p=0,M=0,y=0,_=0,w=0,T=0,S=0,C=0,U=0;c.sort(Mg);let x=u===!0?Math.PI:1;for(let N=0,H=c.length;N<H;N++){let P=c[N],G=P.color,B=P.intensity,Z=P.distance,$=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=G.r*B*x,d+=G.g*B*x,g+=G.b*B*x;else if(P.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(P.sh.coefficients[J],B);U++}else if(P.isDirectionalLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity*x),P.castShadow){let nt=P.shadow,ot=n.get(P);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.directionalShadow[v]=ot,i.directionalShadowMap[v]=$,i.directionalShadowMatrix[v]=P.shadow.matrix,_++}i.directional[v]=J,v++}else if(P.isSpotLight){let J=e.get(P);J.position.setFromMatrixPosition(P.matrixWorld),J.color.copy(G).multiplyScalar(B*x),J.distance=Z,J.coneCos=Math.cos(P.angle),J.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),J.decay=P.decay,i.spot[p]=J;let nt=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,nt.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[p]=nt.matrix,P.castShadow){let ot=n.get(P);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.spotShadow[p]=ot,i.spotShadowMap[p]=$,T++}p++}else if(P.isRectAreaLight){let J=e.get(P);J.color.copy(G).multiplyScalar(B),J.halfWidth.set(P.width*.5,0,0),J.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=J,M++}else if(P.isPointLight){let J=e.get(P);if(J.color.copy(P.color).multiplyScalar(P.intensity*x),J.distance=P.distance,J.decay=P.decay,P.castShadow){let nt=P.shadow,ot=n.get(P);ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,ot.shadowCameraNear=nt.camera.near,ot.shadowCameraFar=nt.camera.far,i.pointShadow[m]=ot,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=J,m++}else if(P.isHemisphereLight){let J=e.get(P);J.skyColor.copy(P.color).multiplyScalar(B*x),J.groundColor.copy(P.groundColor).multiplyScalar(B*x),i.hemi[y]=J,y++}}M>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=at.LTC_FLOAT_1,i.rectAreaLTC2=at.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=at.LTC_HALF_1,i.rectAreaLTC2=at.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let E=i.hash;(E.directionalLength!==v||E.pointLength!==m||E.spotLength!==p||E.rectAreaLength!==M||E.hemiLength!==y||E.numDirectionalShadows!==_||E.numPointShadows!==w||E.numSpotShadows!==T||E.numSpotMaps!==S||E.numLightProbes!==U)&&(i.directional.length=v,i.spot.length=p,i.rectArea.length=M,i.point.length=m,i.hemi.length=y,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=T+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=U,E.directionalLength=v,E.pointLength=m,E.spotLength=p,E.rectAreaLength=M,E.hemiLength=y,E.numDirectionalShadows=_,E.numPointShadows=w,E.numSpotShadows=T,E.numSpotMaps=S,E.numLightProbes=U,i.version=yg++)}function h(c,u){let f=0,d=0,g=0,v=0,m=0,p=u.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let _=c[M];if(_.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),f++}else if(_.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),o.identity(),a.copy(_.matrixWorld),a.premultiply(p),o.extractRotation(a),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),d++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:l,setupView:h,state:i}}function Ah(s,t){let e=new bg(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function h(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function wg(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Ah(s,t),e.set(r,[l])):a>=o.length?(l=new Ah(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var Zo=class extends On{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$o=class extends On{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Eg=`uniform sampler2D shadow_pass;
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
}`;function Tg(s,t,e){let n=new Os,i=new st,r=new st,a=new Ce,o=new Zo({depthPacking:Cf}),l=new $o,h={},c=e.maxTextureSize,u={[ni]:ke,[ke]:ni,[pn]:pn},f=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Sg,fragmentShader:Eg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new me;g.setAttribute("position",new le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new dt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fh;let p=this.type;this.render=function(T,S,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let U=s.getRenderTarget(),x=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),N=s.state;N.setBlending(wn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==Dn&&this.type===Dn,P=p===Dn&&this.type!==Dn;for(let G=0,B=T.length;G<B;G++){let Z=T[G],$=Z.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let J=$.getFrameExtents();if(i.multiply(J),r.copy($.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/J.x),i.x=r.x*J.x,$.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/J.y),i.y=r.y*J.y,$.mapSize.y=r.y)),$.map===null||H===!0||P===!0){let ot=this.type!==Dn?{minFilter:Ue,magFilter:Ue}:{};$.map!==null&&$.map.dispose(),$.map=new We(i.x,i.y,ot),$.map.texture.name=Z.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();let nt=$.getViewportCount();for(let ot=0;ot<nt;ot++){let mt=$.getViewport(ot);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),N.viewport(a),$.updateMatrices(Z,ot),n=$.getFrustum(),_(S,C,$.camera,Z,this.type)}$.isPointLightShadow!==!0&&this.type===Dn&&M($,C),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(U,x,E)};function M(T,S){let C=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new We(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(S,null,C,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(S,null,C,d,v,null)}function y(T,S,C,U){let x=null,E=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)x=E;else if(x=C.isPointLight===!0?l:o,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let N=x.uuid,H=S.uuid,P=h[N];P===void 0&&(P={},h[N]=P);let G=P[H];G===void 0&&(G=x.clone(),P[H]=G,S.addEventListener("dispose",w)),x=G}if(x.visible=S.visible,x.wireframe=S.wireframe,U===Dn?x.side=S.shadowSide!==null?S.shadowSide:S.side:x.side=S.shadowSide!==null?S.shadowSide:u[S.side],x.alphaMap=S.alphaMap,x.alphaTest=S.alphaTest,x.map=S.map,x.clipShadows=S.clipShadows,x.clippingPlanes=S.clippingPlanes,x.clipIntersection=S.clipIntersection,x.displacementMap=S.displacementMap,x.displacementScale=S.displacementScale,x.displacementBias=S.displacementBias,x.wireframeLinewidth=S.wireframeLinewidth,x.linewidth=S.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let N=s.properties.get(x);N.light=C}return x}function _(T,S,C,U,x){if(T.visible===!1)return;if(T.layers.test(S.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Dn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let H=t.update(T),P=T.material;if(Array.isArray(P)){let G=H.groups;for(let B=0,Z=G.length;B<Z;B++){let $=G[B],J=P[$.materialIndex];if(J&&J.visible){let nt=y(T,J,U,x);T.onBeforeShadow(s,T,S,C,H,nt,$),s.renderBufferDirect(C,null,H,nt,T,$),T.onAfterShadow(s,T,S,C,H,nt,$)}}}else if(P.visible){let G=y(T,P,U,x);T.onBeforeShadow(s,T,S,C,H,G,null),s.renderBufferDirect(C,null,H,G,T,null),T.onAfterShadow(s,T,S,C,H,G,null)}}let N=T.children;for(let H=0,P=N.length;H<P;H++)_(N[H],S,C,U,x)}function w(T){T.target.removeEventListener("dispose",w);for(let C in h){let U=h[C],x=T.target.uuid;x in U&&(U[x].dispose(),delete U[x])}}}function Ag(s,t,e){let n=e.isWebGL2;function i(){let L=!1,ct=new Ce,V=null,rt=new Ce(0,0,0,0);return{setMask:function(ut){V!==ut&&!L&&(s.colorMask(ut,ut,ut,ut),V=ut)},setLocked:function(ut){L=ut},setClear:function(ut,Zt,ae,Le,en){en===!0&&(ut*=Le,Zt*=Le,ae*=Le),ct.set(ut,Zt,ae,Le),rt.equals(ct)===!1&&(s.clearColor(ut,Zt,ae,Le),rt.copy(ct))},reset:function(){L=!1,V=null,rt.set(-1,0,0,0)}}}function r(){let L=!1,ct=null,V=null,rt=null;return{setTest:function(ut){ut?gt(s.DEPTH_TEST):ee(s.DEPTH_TEST)},setMask:function(ut){ct!==ut&&!L&&(s.depthMask(ut),ct=ut)},setFunc:function(ut){if(V!==ut){switch(ut){case uf:s.depthFunc(s.NEVER);break;case ff:s.depthFunc(s.ALWAYS);break;case df:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case pf:s.depthFunc(s.EQUAL);break;case mf:s.depthFunc(s.GEQUAL);break;case gf:s.depthFunc(s.GREATER);break;case xf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}V=ut}},setLocked:function(ut){L=ut},setClear:function(ut){rt!==ut&&(s.clearDepth(ut),rt=ut)},reset:function(){L=!1,ct=null,V=null,rt=null}}}function a(){let L=!1,ct=null,V=null,rt=null,ut=null,Zt=null,ae=null,Le=null,en=null;return{setTest:function(oe){L||(oe?gt(s.STENCIL_TEST):ee(s.STENCIL_TEST))},setMask:function(oe){ct!==oe&&!L&&(s.stencilMask(oe),ct=oe)},setFunc:function(oe,Ge,yn){(V!==oe||rt!==Ge||ut!==yn)&&(s.stencilFunc(oe,Ge,yn),V=oe,rt=Ge,ut=yn)},setOp:function(oe,Ge,yn){(Zt!==oe||ae!==Ge||Le!==yn)&&(s.stencilOp(oe,Ge,yn),Zt=oe,ae=Ge,Le=yn)},setLocked:function(oe){L=oe},setClear:function(oe){en!==oe&&(s.clearStencil(oe),en=oe)},reset:function(){L=!1,ct=null,V=null,rt=null,ut=null,Zt=null,ae=null,Le=null,en=null}}}let o=new i,l=new r,h=new a,c=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,v=[],m=null,p=!1,M=null,y=null,_=null,w=null,T=null,S=null,C=null,U=new et(0,0,0),x=0,E=!1,N=null,H=null,P=null,G=null,B=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,J=0,nt=s.getParameter(s.VERSION);nt.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(nt)[1]),$=J>=1):nt.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),$=J>=2);let ot=null,mt={},zt=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),Q=new Ce().fromArray(zt),pt=new Ce().fromArray(q);function Ct(L,ct,V,rt){let ut=new Uint8Array(4),Zt=s.createTexture();s.bindTexture(L,Zt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ae=0;ae<V;ae++)n&&(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)?s.texImage3D(ct,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(ct+ae,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return Zt}let yt={};yt[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(yt[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),gt(s.DEPTH_TEST),l.setFunc(Nr),Gt(!1),Xt(rc),gt(s.CULL_FACE),Et(wn);function gt(L){f[L]!==!0&&(s.enable(L),f[L]=!0)}function ee(L){f[L]!==!1&&(s.disable(L),f[L]=!1)}function Pt(L,ct){return d[L]!==ct?(s.bindFramebuffer(L,ct),d[L]=ct,n&&(L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ct),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ct)),!0):!1}function F(L,ct){let V=v,rt=!1;if(L){V=g.get(ct),V===void 0&&(V=[],g.set(ct,V));let ut=L.textures;if(V.length!==ut.length||V[0]!==s.COLOR_ATTACHMENT0){for(let Zt=0,ae=ut.length;Zt<ae;Zt++)V[Zt]=s.COLOR_ATTACHMENT0+Zt;V.length=ut.length,rt=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,rt=!0);if(rt)if(e.isWebGL2)s.drawBuffers(V);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(V);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Ie(L){return m!==L?(s.useProgram(L),m=L,!0):!1}let bt={[Mi]:s.FUNC_ADD,[$u]:s.FUNC_SUBTRACT,[Ju]:s.FUNC_REVERSE_SUBTRACT};if(n)bt[lc]=s.MIN,bt[cc]=s.MAX;else{let L=t.get("EXT_blend_minmax");L!==null&&(bt[lc]=L.MIN_EXT,bt[cc]=L.MAX_EXT)}let Wt={[Ku]:s.ZERO,[ju]:s.ONE,[Qu]:s.SRC_COLOR,[Co]:s.SRC_ALPHA,[af]:s.SRC_ALPHA_SATURATE,[sf]:s.DST_COLOR,[ef]:s.DST_ALPHA,[tf]:s.ONE_MINUS_SRC_COLOR,[Po]:s.ONE_MINUS_SRC_ALPHA,[rf]:s.ONE_MINUS_DST_COLOR,[nf]:s.ONE_MINUS_DST_ALPHA,[of]:s.CONSTANT_COLOR,[lf]:s.ONE_MINUS_CONSTANT_COLOR,[cf]:s.CONSTANT_ALPHA,[hf]:s.ONE_MINUS_CONSTANT_ALPHA};function Et(L,ct,V,rt,ut,Zt,ae,Le,en,oe){if(L===wn){p===!0&&(ee(s.BLEND),p=!1);return}if(p===!1&&(gt(s.BLEND),p=!0),L!==Zu){if(L!==M||oe!==E){if((y!==Mi||T!==Mi)&&(s.blendEquation(s.FUNC_ADD),y=Mi,T=Mi),oe)switch(L){case Qn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sn:s.blendFunc(s.ONE,s.ONE);break;case ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Qn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Sn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ac:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case oc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,w=null,S=null,C=null,U.set(0,0,0),x=0,M=L,E=oe}return}ut=ut||ct,Zt=Zt||V,ae=ae||rt,(ct!==y||ut!==T)&&(s.blendEquationSeparate(bt[ct],bt[ut]),y=ct,T=ut),(V!==_||rt!==w||Zt!==S||ae!==C)&&(s.blendFuncSeparate(Wt[V],Wt[rt],Wt[Zt],Wt[ae]),_=V,w=rt,S=Zt,C=ae),(Le.equals(U)===!1||en!==x)&&(s.blendColor(Le.r,Le.g,Le.b,en),U.copy(Le),x=en),M=L,E=!1}function $t(L,ct){L.side===pn?ee(s.CULL_FACE):gt(s.CULL_FACE);let V=L.side===ke;ct&&(V=!V),Gt(V),L.blending===Qn&&L.transparent===!1?Et(wn):Et(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),o.setMask(L.colorWrite);let rt=L.stencilWrite;h.setTest(rt),rt&&(h.setMask(L.stencilWriteMask),h.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),h.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),R(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?gt(s.SAMPLE_ALPHA_TO_COVERAGE):ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(L){N!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),N=L)}function Xt(L){L!==qu?(gt(s.CULL_FACE),L!==H&&(L===rc?s.cullFace(s.BACK):L===Yu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ee(s.CULL_FACE),H=L}function xe(L){L!==P&&($&&s.lineWidth(L),P=L)}function R(L,ct,V){L?(gt(s.POLYGON_OFFSET_FILL),(G!==ct||B!==V)&&(s.polygonOffset(ct,V),G=ct,B=V)):ee(s.POLYGON_OFFSET_FILL)}function b(L){L?gt(s.SCISSOR_TEST):ee(s.SCISSOR_TEST)}function Y(L){L===void 0&&(L=s.TEXTURE0+Z-1),ot!==L&&(s.activeTexture(L),ot=L)}function K(L,ct,V){V===void 0&&(ot===null?V=s.TEXTURE0+Z-1:V=ot);let rt=mt[V];rt===void 0&&(rt={type:void 0,texture:void 0},mt[V]=rt),(rt.type!==L||rt.texture!==ct)&&(ot!==V&&(s.activeTexture(V),ot=V),s.bindTexture(L,ct||yt[L]),rt.type=L,rt.texture=ct)}function tt(){let L=mt[ot];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ft(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function lt(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ot(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function it(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function qt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(L){Q.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Q.copy(L))}function vt(L){pt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),pt.copy(L))}function Jt(L,ct){let V=u.get(ct);V===void 0&&(V=new WeakMap,u.set(ct,V));let rt=V.get(L);rt===void 0&&(rt=s.getUniformBlockIndex(ct,L.name),V.set(L,rt))}function Lt(L,ct){let rt=u.get(ct).get(L);c.get(ct)!==rt&&(s.uniformBlockBinding(ct,rt,L.__bindingPointIndex),c.set(ct,rt))}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},ot=null,mt={},d={},g=new WeakMap,v=[],m=null,p=!1,M=null,y=null,_=null,w=null,T=null,S=null,C=null,U=new et(0,0,0),x=0,E=!1,N=null,H=null,P=null,G=null,B=null,Q.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:gt,disable:ee,bindFramebuffer:Pt,drawBuffers:F,useProgram:Ie,setBlending:Et,setMaterial:$t,setFlipSided:Gt,setCullFace:Xt,setLineWidth:xe,setPolygonOffset:R,setScissorTest:b,activeTexture:Y,bindTexture:K,unbindTexture:tt,compressedTexImage2D:j,compressedTexImage3D:Ft,texImage2D:qt,texImage3D:Mt,updateUBOMapping:Jt,uniformBlockBinding:Lt,texStorage2D:it,texStorage3D:_e,texSubImage2D:At,texSubImage3D:lt,compressedTexSubImage2D:ht,compressedTexSubImage3D:Ot,scissor:xt,viewport:vt,reset:ce}}function Rg(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap,f,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,b){return g?new OffscreenCanvas(R,b):Gr("canvas")}function m(R,b,Y,K){let tt=1,j=xe(R);if((j.width>K||j.height>K)&&(tt=K/Math.max(j.width,j.height)),tt<1||b===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ft=b?Fo:Math.floor,At=Ft(tt*j.width),lt=Ft(tt*j.height);f===void 0&&(f=v(At,lt));let ht=Y?v(At,lt):f;return ht.width=At,ht.height=lt,ht.getContext("2d").drawImage(R,0,0,At,lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+At+"x"+lt+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function p(R){let b=xe(R);return Gc(b.width)&&Gc(b.height)}function M(R){return o?!1:R.wrapS!==mn||R.wrapT!==mn||R.minFilter!==Ue&&R.minFilter!==qe}function y(R,b){return R.generateMipmaps&&b&&R.minFilter!==Ue&&R.minFilter!==qe}function _(R){s.generateMipmap(R)}function w(R,b,Y,K,tt=!1){if(o===!1)return b;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let j=b;if(b===s.RED&&(Y===s.FLOAT&&(j=s.R32F),Y===s.HALF_FLOAT&&(j=s.R16F),Y===s.UNSIGNED_BYTE&&(j=s.R8)),b===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.R8UI),Y===s.UNSIGNED_SHORT&&(j=s.R16UI),Y===s.UNSIGNED_INT&&(j=s.R32UI),Y===s.BYTE&&(j=s.R8I),Y===s.SHORT&&(j=s.R16I),Y===s.INT&&(j=s.R32I)),b===s.RG&&(Y===s.FLOAT&&(j=s.RG32F),Y===s.HALF_FLOAT&&(j=s.RG16F),Y===s.UNSIGNED_BYTE&&(j=s.RG8)),b===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(j=s.RG8UI),Y===s.UNSIGNED_SHORT&&(j=s.RG16UI),Y===s.UNSIGNED_INT&&(j=s.RG32UI),Y===s.BYTE&&(j=s.RG8I),Y===s.SHORT&&(j=s.RG16I),Y===s.INT&&(j=s.RG32I)),b===s.RGBA){let Ft=tt?Or:Qt.getTransfer(K);Y===s.FLOAT&&(j=s.RGBA32F),Y===s.HALF_FLOAT&&(j=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(j=Ft===ie?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function T(R,b,Y){return y(R,Y)===!0||R.isFramebufferTexture&&R.minFilter!==Ue&&R.minFilter!==qe?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function S(R){return R===Ue||R===hc||R===As?s.NEAREST:s.LINEAR}function C(R){let b=R.target;b.removeEventListener("dispose",C),x(b),b.isVideoTexture&&u.delete(b)}function U(R){let b=R.target;b.removeEventListener("dispose",U),N(b)}function x(R){let b=n.get(R);if(b.__webglInit===void 0)return;let Y=R.source,K=d.get(Y);if(K){let tt=K[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&E(R),Object.keys(K).length===0&&d.delete(Y)}n.remove(R)}function E(R){let b=n.get(R);s.deleteTexture(b.__webglTexture);let Y=R.source,K=d.get(Y);delete K[b.__cacheKey],a.memory.textures--}function N(R){let b=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let tt=0;tt<b.__webglFramebuffer[K].length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[K][tt]);else s.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)s.deleteFramebuffer(b.__webglFramebuffer[K]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Y=R.textures;for(let K=0,tt=Y.length;K<tt;K++){let j=n.get(Y[K]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),a.memory.textures--),n.remove(Y[K])}n.remove(R)}let H=0;function P(){H=0}function G(){let R=H;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),H+=1,R}function B(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Z(R,b){let Y=n.get(R);if(R.isVideoTexture&&Gt(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pt(Y,R,b);return}}e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+b)}function $(R,b){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){pt(Y,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+b)}function J(R,b){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){pt(Y,R,b);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+b)}function nt(R,b){let Y=n.get(R);if(R.version>0&&Y.__version!==R.version){Ct(Y,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+b)}let ot={[Uo]:s.REPEAT,[mn]:s.CLAMP_TO_EDGE,[Do]:s.MIRRORED_REPEAT},mt={[Ue]:s.NEAREST,[hc]:s.NEAREST_MIPMAP_NEAREST,[As]:s.NEAREST_MIPMAP_LINEAR,[qe]:s.LINEAR,[Xa]:s.LINEAR_MIPMAP_NEAREST,[wi]:s.LINEAR_MIPMAP_LINEAR},zt={[If]:s.NEVER,[Ff]:s.ALWAYS,[Lf]:s.LESS,[Yh]:s.LEQUAL,[Uf]:s.EQUAL,[zf]:s.GEQUAL,[Df]:s.GREATER,[Nf]:s.NOTEQUAL};function q(R,b,Y){if(b.type===bn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===qe||b.magFilter===Xa||b.magFilter===As||b.magFilter===wi||b.minFilter===qe||b.minFilter===Xa||b.minFilter===As||b.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Y?(s.texParameteri(R,s.TEXTURE_WRAP_S,ot[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,ot[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,ot[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,mt[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,mt[b.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==mn||b.wrapT!==mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,S(b.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,S(b.minFilter)),b.minFilter!==Ue&&b.minFilter!==qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,zt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ue||b.minFilter!==As&&b.minFilter!==wi||b.type===bn&&t.has("OES_texture_float_linear")===!1||o===!1&&b.type===xn&&t.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Q(R,b){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",C));let K=b.source,tt=d.get(K);tt===void 0&&(tt={},d.set(K,tt));let j=B(b);if(j!==R.__cacheKey){tt[j]===void 0&&(tt[j]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),tt[j].usedTimes++;let Ft=tt[R.__cacheKey];Ft!==void 0&&(tt[R.__cacheKey].usedTimes--,Ft.usedTimes===0&&E(b)),R.__cacheKey=j,R.__webglTexture=tt[j].texture}return Y}function pt(R,b,Y){let K=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=s.TEXTURE_3D);let tt=Q(R,b),j=b.source;e.bindTexture(K,R.__webglTexture,s.TEXTURE0+Y);let Ft=n.get(j);if(j.version!==Ft.__version||tt===!0){e.activeTexture(s.TEXTURE0+Y);let At=Qt.getPrimaries(Qt.workingColorSpace),lt=b.colorSpace===Kn?null:Qt.getPrimaries(b.colorSpace),ht=b.colorSpace===Kn||At===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Ot=M(b)&&p(b.image)===!1,it=m(b.image,Ot,!1,i.maxTextureSize);it=Xt(b,it);let _e=p(it)||o,qt=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),xt=w(b.internalFormat,qt,Mt,b.colorSpace,b.isVideoTexture);q(K,b,_e);let vt,Jt=b.mipmaps,Lt=o&&b.isVideoTexture!==!0&&xt!==qh,ce=Ft.__version===void 0||tt===!0,L=j.dataReady,ct=T(b,it,_e);if(b.isDepthTexture)xt=s.DEPTH_COMPONENT,o?b.type===bn?xt=s.DEPTH_COMPONENT32F:b.type===jn?xt=s.DEPTH_COMPONENT24:b.type===Si?xt=s.DEPTH24_STENCIL8:xt=s.DEPTH_COMPONENT16:b.type===bn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Ei&&xt===s.DEPTH_COMPONENT&&b.type!==Pl&&b.type!==jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=jn,Mt=r.convert(b.type)),b.format===ls&&xt===s.DEPTH_COMPONENT&&(xt=s.DEPTH_STENCIL,b.type!==Si&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Si,Mt=r.convert(b.type))),ce&&(Lt?e.texStorage2D(s.TEXTURE_2D,1,xt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,xt,it.width,it.height,0,qt,Mt,null));else if(b.isDataTexture)if(Jt.length>0&&_e){Lt&&ce&&e.texStorage2D(s.TEXTURE_2D,ct,xt,Jt[0].width,Jt[0].height);for(let V=0,rt=Jt.length;V<rt;V++)vt=Jt[V],Lt?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,vt.width,vt.height,qt,Mt,vt.data):e.texImage2D(s.TEXTURE_2D,V,xt,vt.width,vt.height,0,qt,Mt,vt.data);b.generateMipmaps=!1}else Lt?(ce&&e.texStorage2D(s.TEXTURE_2D,ct,xt,it.width,it.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,qt,Mt,it.data)):e.texImage2D(s.TEXTURE_2D,0,xt,it.width,it.height,0,qt,Mt,it.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Lt&&ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,xt,Jt[0].width,Jt[0].height,it.depth);for(let V=0,rt=Jt.length;V<rt;V++)vt=Jt[V],b.format!==gn?qt!==null?Lt?L&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,vt.width,vt.height,it.depth,qt,vt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,xt,vt.width,vt.height,it.depth,0,vt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,vt.width,vt.height,it.depth,qt,Mt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,xt,vt.width,vt.height,it.depth,0,qt,Mt,vt.data)}else{Lt&&ce&&e.texStorage2D(s.TEXTURE_2D,ct,xt,Jt[0].width,Jt[0].height);for(let V=0,rt=Jt.length;V<rt;V++)vt=Jt[V],b.format!==gn?qt!==null?Lt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,vt.width,vt.height,qt,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,xt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,vt.width,vt.height,qt,Mt,vt.data):e.texImage2D(s.TEXTURE_2D,V,xt,vt.width,vt.height,0,qt,Mt,vt.data)}else if(b.isDataArrayTexture)Lt?(ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,xt,it.width,it.height,it.depth),L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,qt,Mt,it.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,xt,it.width,it.height,it.depth,0,qt,Mt,it.data);else if(b.isData3DTexture)Lt?(ce&&e.texStorage3D(s.TEXTURE_3D,ct,xt,it.width,it.height,it.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,qt,Mt,it.data)):e.texImage3D(s.TEXTURE_3D,0,xt,it.width,it.height,it.depth,0,qt,Mt,it.data);else if(b.isFramebufferTexture){if(ce)if(Lt)e.texStorage2D(s.TEXTURE_2D,ct,xt,it.width,it.height);else{let V=it.width,rt=it.height;for(let ut=0;ut<ct;ut++)e.texImage2D(s.TEXTURE_2D,ut,xt,V,rt,0,qt,Mt,null),V>>=1,rt>>=1}}else if(Jt.length>0&&_e){if(Lt&&ce){let V=xe(Jt[0]);e.texStorage2D(s.TEXTURE_2D,ct,xt,V.width,V.height)}for(let V=0,rt=Jt.length;V<rt;V++)vt=Jt[V],Lt?L&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,qt,Mt,vt):e.texImage2D(s.TEXTURE_2D,V,xt,qt,Mt,vt);b.generateMipmaps=!1}else if(Lt){if(ce){let V=xe(it);e.texStorage2D(s.TEXTURE_2D,ct,xt,V.width,V.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,qt,Mt,it)}else e.texImage2D(s.TEXTURE_2D,0,xt,qt,Mt,it);y(b,_e)&&_(K),Ft.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Ct(R,b,Y){if(b.image.length!==6)return;let K=Q(R,b),tt=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+Y);let j=n.get(tt);if(tt.version!==j.__version||K===!0){e.activeTexture(s.TEXTURE0+Y);let Ft=Qt.getPrimaries(Qt.workingColorSpace),At=b.colorSpace===Kn?null:Qt.getPrimaries(b.colorSpace),lt=b.colorSpace===Kn||Ft===At?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let ht=b.isCompressedTexture||b.image[0].isCompressedTexture,Ot=b.image[0]&&b.image[0].isDataTexture,it=[];for(let V=0;V<6;V++)!ht&&!Ot?it[V]=m(b.image[V],!1,!0,i.maxCubemapSize):it[V]=Ot?b.image[V].image:b.image[V],it[V]=Xt(b,it[V]);let _e=it[0],qt=p(_e)||o,Mt=r.convert(b.format,b.colorSpace),xt=r.convert(b.type),vt=w(b.internalFormat,Mt,xt,b.colorSpace),Jt=o&&b.isVideoTexture!==!0,Lt=j.__version===void 0||K===!0,ce=tt.dataReady,L=T(b,_e,qt);q(s.TEXTURE_CUBE_MAP,b,qt);let ct;if(ht){Jt&&Lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,L,vt,_e.width,_e.height);for(let V=0;V<6;V++){ct=it[V].mipmaps;for(let rt=0;rt<ct.length;rt++){let ut=ct[rt];b.format!==gn?Mt!==null?Jt?ce&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt,0,0,ut.width,ut.height,Mt,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt,vt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt,0,0,ut.width,ut.height,Mt,xt,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt,vt,ut.width,ut.height,0,Mt,xt,ut.data)}}}else{if(ct=b.mipmaps,Jt&&Lt){ct.length>0&&L++;let V=xe(it[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,L,vt,V.width,V.height)}for(let V=0;V<6;V++)if(Ot){Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,it[V].width,it[V].height,Mt,xt,it[V].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,vt,it[V].width,it[V].height,0,Mt,xt,it[V].data);for(let rt=0;rt<ct.length;rt++){let Zt=ct[rt].image[V].image;Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt+1,0,0,Zt.width,Zt.height,Mt,xt,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt+1,vt,Zt.width,Zt.height,0,Mt,xt,Zt.data)}}else{Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,0,0,Mt,xt,it[V]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,0,vt,Mt,xt,it[V]);for(let rt=0;rt<ct.length;rt++){let ut=ct[rt];Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt+1,0,0,Mt,xt,ut.image[V]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+V,rt+1,vt,Mt,xt,ut.image[V])}}}y(b,qt)&&_(s.TEXTURE_CUBE_MAP),j.__version=tt.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function yt(R,b,Y,K,tt,j){let Ft=r.convert(Y.format,Y.colorSpace),At=r.convert(Y.type),lt=w(Y.internalFormat,Ft,At,Y.colorSpace);if(!n.get(b).__hasExternalTextures){let Ot=Math.max(1,b.width>>j),it=Math.max(1,b.height>>j);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,j,lt,Ot,it,b.depth,0,Ft,At,null):e.texImage2D(tt,j,lt,Ot,it,0,Ft,At,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),$t(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,tt,n.get(Y).__webglTexture,0,Et(b)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,tt,n.get(Y).__webglTexture,j),e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(R,b,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer&&!b.stencilBuffer){let K=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(Y||$t(b)){let tt=b.depthTexture;tt&&tt.isDepthTexture&&(tt.type===bn?K=s.DEPTH_COMPONENT32F:tt.type===jn&&(K=s.DEPTH_COMPONENT24));let j=Et(b);$t(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,j,K,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,j,K,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(b.depthBuffer&&b.stencilBuffer){let K=Et(b);Y&&$t(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,K,s.DEPTH24_STENCIL8,b.width,b.height):$t(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{let K=b.textures;for(let tt=0;tt<K.length;tt++){let j=K[tt],Ft=r.convert(j.format,j.colorSpace),At=r.convert(j.type),lt=w(j.internalFormat,Ft,At,j.colorSpace),ht=Et(b);Y&&$t(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,lt,b.width,b.height):$t(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,lt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,lt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ee(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Z(b.depthTexture,0);let K=n.get(b.depthTexture).__webglTexture,tt=Et(b);if(b.depthTexture.format===Ei)$t(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(b.depthTexture.format===ls)$t(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Pt(R){let b=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ee(b.__webglFramebuffer,R)}else if(Y){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]=s.createRenderbuffer(),gt(b.__webglDepthbuffer[K],R,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),gt(b.__webglDepthbuffer,R,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function F(R,b,Y){let K=n.get(R);b!==void 0&&yt(K.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Pt(R)}function Ie(R){let b=R.texture,Y=n.get(R),K=n.get(b);R.addEventListener("dispose",U);let tt=R.textures,j=R.isWebGLCubeRenderTarget===!0,Ft=tt.length>1,At=p(R)||o;if(Ft||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=b.version,a.memory.textures++),j){Y.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(o&&b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[lt]=[];for(let ht=0;ht<b.mipmaps.length;ht++)Y.__webglFramebuffer[lt][ht]=s.createFramebuffer()}else Y.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)Y.__webglFramebuffer[lt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ft)if(i.drawBuffers)for(let lt=0,ht=tt.length;lt<ht;lt++){let Ot=n.get(tt[lt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=s.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&$t(R)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let ht=tt[lt];Y.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[lt]);let Ot=r.convert(ht.format,ht.colorSpace),it=r.convert(ht.type),_e=w(ht.internalFormat,Ot,it,ht.colorSpace,R.isXRRenderTarget===!0),qt=Et(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,_e,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),gt(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),q(s.TEXTURE_CUBE_MAP,b,At);for(let lt=0;lt<6;lt++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)yt(Y.__webglFramebuffer[lt][ht],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ht);else yt(Y.__webglFramebuffer[lt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);y(b,At)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let lt=0,ht=tt.length;lt<ht;lt++){let Ot=tt[lt],it=n.get(Ot);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),q(s.TEXTURE_2D,Ot,At),yt(Y.__webglFramebuffer,R,Ot,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),y(Ot,At)&&_(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?lt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(lt,K.__webglTexture),q(lt,b,At),o&&b.mipmaps&&b.mipmaps.length>0)for(let ht=0;ht<b.mipmaps.length;ht++)yt(Y.__webglFramebuffer[ht],R,b,s.COLOR_ATTACHMENT0,lt,ht);else yt(Y.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,lt,0);y(b,At)&&_(lt),e.unbindTexture()}R.depthBuffer&&Pt(R)}function bt(R){let b=p(R)||o,Y=R.textures;for(let K=0,tt=Y.length;K<tt;K++){let j=Y[K];if(y(j,b)){let Ft=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,At=n.get(j).__webglTexture;e.bindTexture(Ft,At),_(Ft),e.unbindTexture()}}}function Wt(R){if(o&&R.samples>0&&$t(R)===!1){let b=R.textures,Y=R.width,K=R.height,tt=s.COLOR_BUFFER_BIT,j=[],Ft=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,At=n.get(R),lt=b.length>1;if(lt)for(let ht=0;ht<b.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let ht=0;ht<b.length;ht++){j.push(s.COLOR_ATTACHMENT0+ht),R.depthBuffer&&j.push(Ft);let Ot=At.__ignoreDepthValues!==void 0?At.__ignoreDepthValues:!1;if(Ot===!1&&(R.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),lt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,At.__webglColorRenderbuffer[ht]),Ot===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Ft]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Ft])),lt){let it=n.get(b[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,Y,K,0,0,Y,K,tt,s.NEAREST),h&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,j)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let ht=0;ht<b.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,At.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,At.__webglColorRenderbuffer[ht]);let Ot=n.get(b[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,At.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}}function Et(R){return Math.min(i.maxSamples,R.samples)}function $t(R){let b=n.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Gt(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Xt(R,b){let Y=R.colorSpace,K=R.format,tt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===No||Y!==ai&&Y!==Kn&&(Qt.getTransfer(Y)===ie?o===!1?t.has("EXT_sRGB")===!0&&K===gn?(R.format=No,R.minFilter=qe,R.generateMipmaps=!1):b=Vr.sRGBToLinear(b):(K!==gn||tt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),b}function xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=P,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=nt,this.rebindTextures=F,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=$t}function Cg(s,t,e){let n=e.isWebGL2;function i(r,a=Kn){let o,l=Qt.getTransfer(a);if(r===ei)return s.UNSIGNED_BYTE;if(r===kh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Hh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Mf)return s.BYTE;if(r===bf)return s.SHORT;if(r===Pl)return s.UNSIGNED_SHORT;if(r===Bh)return s.INT;if(r===jn)return s.UNSIGNED_INT;if(r===bn)return s.FLOAT;if(r===xn)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===wf)return s.ALPHA;if(r===gn)return s.RGBA;if(r===Sf)return s.LUMINANCE;if(r===Ef)return s.LUMINANCE_ALPHA;if(r===Ei)return s.DEPTH_COMPONENT;if(r===ls)return s.DEPTH_STENCIL;if(r===No)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Gh)return s.RED;if(r===Vh)return s.RED_INTEGER;if(r===Tf)return s.RG;if(r===Wh)return s.RG_INTEGER;if(r===Xh)return s.RGBA_INTEGER;if(r===qa||r===Ya||r===Za||r===$a)if(l===ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===qa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Za)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===$a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===qa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ya)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Za)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===$a)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===uc||r===fc||r===dc||r===pc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===uc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===fc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===dc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===pc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===qh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===mc||r===gc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===mc)return l===ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===gc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===xc||r===vc||r===_c||r===yc||r===Mc||r===bc||r===wc||r===Sc||r===Ec||r===Tc||r===Ac||r===Rc||r===Cc||r===Pc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===xc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===vc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===_c)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===yc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Mc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Sc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ec)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Tc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ac)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Cc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Pc)return l===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ja||r===Ic||r===Lc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Ja)return l===ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ic)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Lc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Af||r===Uc||r===Dc||r===Nc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ja)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Uc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Dc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Nc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Si?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Jo=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},fe=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pg={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ig=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`,Ko=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ye,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new de({extensions:{fragDepth:!0},vertexShader:Ig,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new dt(new ge(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},jo=class extends ii{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,g=null,v=new Ko,m=e.getContextAttributes(),p=null,M=null,y=[],_=[],w=new st,T=null,S=new Be;S.layers.enable(1),S.viewport=new Ce;let C=new Be;C.layers.enable(2),C.viewport=new Ce;let U=[S,C],x=new Jo;x.layers.enable(1),x.layers.enable(2);let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=y[q];return Q===void 0&&(Q=new Ns,y[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=y[q];return Q===void 0&&(Q=new Ns,y[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=y[q];return Q===void 0&&(Q=new Ns,y[q]=Q),Q.getHandSpace()};function H(q){let Q=_.indexOf(q.inputSource);if(Q===-1)return;let pt=y[Q];pt!==void 0&&(pt.update(q.inputSource,q.frame,h||a),pt.dispatchEvent({type:q.type,data:q.inputSource}))}function P(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",G);for(let q=0;q<y.length;q++){let Q=_[q];Q!==null&&(_[q]=null,y[q].disconnect(Q))}E=null,N=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,M=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",P),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Q={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,Q),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new We(d.framebufferWidth,d.framebufferHeight,{format:gn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,pt=null,Ct=null;m.depth&&(Ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?ls:Ei,pt=m.stencil?Si:jn);let yt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(yt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new We(f.textureWidth,f.textureHeight,{format:gn,type:ei,depthTexture:new Qr(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let gt=t.properties.get(M);gt.__ignoreDepthValues=f.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await i.requestReferenceSpace(o),zt.setContext(i),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function G(q){for(let Q=0;Q<q.removed.length;Q++){let pt=q.removed[Q],Ct=_.indexOf(pt);Ct>=0&&(_[Ct]=null,y[Ct].disconnect(pt))}for(let Q=0;Q<q.added.length;Q++){let pt=q.added[Q],Ct=_.indexOf(pt);if(Ct===-1){for(let gt=0;gt<y.length;gt++)if(gt>=_.length){_.push(pt),Ct=gt;break}else if(_[gt]===null){_[gt]=pt,Ct=gt;break}if(Ct===-1)break}let yt=y[Ct];yt&&yt.connect(pt)}}let B=new I,Z=new I;function $(q,Q,pt){B.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(pt.matrixWorld);let Ct=B.distanceTo(Z),yt=Q.projectionMatrix.elements,gt=pt.projectionMatrix.elements,ee=yt[14]/(yt[10]-1),Pt=yt[14]/(yt[10]+1),F=(yt[9]+1)/yt[5],Ie=(yt[9]-1)/yt[5],bt=(yt[8]-1)/yt[0],Wt=(gt[8]+1)/gt[0],Et=ee*bt,$t=ee*Wt,Gt=Ct/(-bt+Wt),Xt=Gt*-bt;Q.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Xt),q.translateZ(Gt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let xe=ee+Gt,R=Pt+Gt,b=Et-Xt,Y=$t+(Ct-Xt),K=F*Pt/R*xe,tt=Ie*Pt/R*xe;q.projectionMatrix.makePerspective(b,Y,K,tt,xe,R),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function J(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;v.texture!==null&&(q.near=v.depthNear,q.far=v.depthFar),x.near=C.near=S.near=q.near,x.far=C.far=S.far=q.far,(E!==x.near||N!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,N=x.far,S.near=E,S.far=N,C.near=E,C.far=N,S.updateProjectionMatrix(),C.updateProjectionMatrix(),q.updateProjectionMatrix());let Q=q.parent,pt=x.cameras;J(x,Q);for(let Ct=0;Ct<pt.length;Ct++)J(pt[Ct],Q);pt.length===2?$(x,S,C):x.projectionMatrix.copy(S.projectionMatrix),nt(q,x,Q)};function nt(q,Q,pt){pt===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(pt.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=zo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null};let ot=null;function mt(q,Q){if(c=Q.getViewerPose(h||a),g=Q,c!==null){let pt=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ct=!1;pt.length!==x.cameras.length&&(x.cameras.length=0,Ct=!0);for(let gt=0;gt<pt.length;gt++){let ee=pt[gt],Pt=null;if(d!==null)Pt=d.getViewport(ee);else{let Ie=u.getViewSubImage(f,ee);Pt=Ie.viewport,gt===0&&(t.setRenderTargetTextures(M,Ie.colorTexture,f.ignoreDepthValues?void 0:Ie.depthStencilTexture),t.setRenderTarget(M))}let F=U[gt];F===void 0&&(F=new Be,F.layers.enable(gt),F.viewport=new Ce,U[gt]=F),F.matrix.fromArray(ee.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(ee.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),gt===0&&(x.matrix.copy(F.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Ct===!0&&x.cameras.push(F)}let yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let gt=u.getDepthInformation(pt[0]);gt&&gt.isValid&&gt.texture&&v.init(t,gt,i.renderState)}}for(let pt=0;pt<y.length;pt++){let Ct=_[pt],yt=y[pt];Ct!==null&&yt!==void 0&&yt.update(Ct,Q,h||a)}v.render(t,x),ot&&ot(q,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let zt=new Kh;zt.setAnimationLoop(mt),this.setAnimationLoop=function(q){ot=q},this.dispose=function(){}}},_i=new He,Ug=new se;function Dg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Jh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,y):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),y=M.envMap,_=M.envMapRotation;if(y&&(m.envMap.value=y,_i.copy(_),_i.x*=-1,_i.y*=-1,_i.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(_i)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let w=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*w,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Ng(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,y){let _=y.program;n.uniformBlockBinding(M,_)}function h(M,y){let _=i[M.id];_===void 0&&(g(M),_=c(M),i[M.id]=_,M.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(M,w);let T=t.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function c(M){let y=u();M.__bindingPointIndex=y;let _=s.createBuffer(),w=M.__size,T=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,w,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let y=i[M.id],_=M.uniforms,w=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let T=0,S=_.length;T<S;T++){let C=Array.isArray(_[T])?_[T]:[_[T]];for(let U=0,x=C.length;U<x;U++){let E=C[U];if(d(E,T,U,w)===!0){let N=E.__offset,H=Array.isArray(E.value)?E.value:[E.value],P=0;for(let G=0;G<H.length;G++){let B=H[G],Z=v(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,N+P,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,P),P+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,E.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,y,_,w){let T=M.value,S=y+"_"+_;if(w[S]===void 0)return typeof T=="number"||typeof T=="boolean"?w[S]=T:w[S]=T.clone(),!0;{let C=w[S];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return w[S]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(M){let y=M.uniforms,_=0,w=16;for(let S=0,C=y.length;S<C;S++){let U=Array.isArray(y[S])?y[S]:[y[S]];for(let x=0,E=U.length;x<E;x++){let N=U[x],H=Array.isArray(N.value)?N.value:[N.value];for(let P=0,G=H.length;P<G;P++){let B=H[P],Z=v(B),$=_%w;$!==0&&w-$<Z.boundary&&(_+=w-$),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=Z.storage}}}let T=_%w;return T>0&&(_+=w-T),M.__size=_,M.__cache={},this}function v(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function m(M){let y=M.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:h,dispose:p}}var us=class{constructor(t={}){let{canvas:e=Bf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this._useLegacyLights=!1,this.toneMapping=ti,this.toneMappingExposure=1;let y=this,_=!1,w=0,T=0,S=null,C=-1,U=null,x=new Ce,E=new Ce,N=null,H=new et(0),P=0,G=e.width,B=e.height,Z=1,$=null,J=null,nt=new Ce(0,0,G,B),ot=new Ce(0,0,G,B),mt=!1,zt=new Os,q=!1,Q=!1,pt=null,Ct=new se,yt=new st,gt=new I,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return S===null?Z:1}let F=n;function Ie(A,D){for(let W=0;W<A.length;W++){let X=A[W],k=e.getContext(X,D);if(k!==null)return k}return null}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",L,!1),e.addEventListener("webglcontextcreationerror",ct,!1),F===null){let D=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&D.shift(),F=Ie(D,A),F===null)throw Ie(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&F instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let bt,Wt,Et,$t,Gt,Xt,xe,R,b,Y,K,tt,j,Ft,At,lt,ht,Ot,it,_e,qt,Mt,xt,vt;function Jt(){bt=new Km(F),Wt=new Xm(F,bt,t),bt.init(Wt),Mt=new Cg(F,bt,Wt),Et=new Ag(F,bt,Wt),$t=new t0(F),Gt=new mg,Xt=new Rg(F,bt,Et,Gt,Wt,Mt,$t),xe=new Ym(y),R=new Jm(y),b=new ad(F,Wt),xt=new Vm(F,bt,b,Wt),Y=new jm(F,b,$t,xt),K=new s0(F,Y,b,$t),it=new i0(F,Wt,Xt),lt=new qm(Gt),tt=new pg(y,xe,R,bt,Wt,xt,lt),j=new Dg(y,Gt),Ft=new xg,At=new wg(bt,Wt),Ot=new Gm(y,xe,R,Et,K,f,l),ht=new Tg(y,K,Wt),vt=new Ng(F,$t,Wt,Et),_e=new Wm(F,bt,$t,Wt),qt=new Qm(F,bt,$t,Wt),$t.programs=tt.programs,y.capabilities=Wt,y.extensions=bt,y.properties=Gt,y.renderLists=Ft,y.shadowMap=ht,y.state=Et,y.info=$t}Jt();let Lt=new jo(y,F);this.xr=Lt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(G,B,!1))},this.getSize=function(A){return A.set(G,B)},this.setSize=function(A,D,W=!0){if(Lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,B=D,e.width=Math.floor(A*Z),e.height=Math.floor(D*Z),W===!0&&(e.style.width=A+"px",e.style.height=D+"px"),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(G*Z,B*Z).floor()},this.setDrawingBufferSize=function(A,D,W){G=A,B=D,Z=W,e.width=Math.floor(A*W),e.height=Math.floor(D*W),this.setViewport(0,0,A,D)},this.getCurrentViewport=function(A){return A.copy(x)},this.getViewport=function(A){return A.copy(nt)},this.setViewport=function(A,D,W,X){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,D,W,X),Et.viewport(x.copy(nt).multiplyScalar(Z).round())},this.getScissor=function(A){return A.copy(ot)},this.setScissor=function(A,D,W,X){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,D,W,X),Et.scissor(E.copy(ot).multiplyScalar(Z).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(A){Et.setScissorTest(mt=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(A=!0,D=!0,W=!0){let X=0;if(A){let k=!1;if(S!==null){let ft=S.texture.format;k=ft===Xh||ft===Wh||ft===Vh}if(k){let ft=S.texture.type,_t=ft===ei||ft===jn||ft===Pl||ft===Si||ft===kh||ft===Hh,wt=Ot.getClearColor(),Rt=Ot.getClearAlpha(),Vt=wt.r,It=wt.g,Ut=wt.b;_t?(d[0]=Vt,d[1]=It,d[2]=Ut,d[3]=Rt,F.clearBufferuiv(F.COLOR,0,d)):(g[0]=Vt,g[1]=It,g[2]=Ut,g[3]=Rt,F.clearBufferiv(F.COLOR,0,g))}else X|=F.COLOR_BUFFER_BIT}D&&(X|=F.DEPTH_BUFFER_BIT),W&&(X|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",L,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Ft.dispose(),At.dispose(),Gt.dispose(),xe.dispose(),R.dispose(),K.dispose(),xt.dispose(),vt.dispose(),tt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",en),Lt.removeEventListener("sessionend",oe),pt&&(pt.dispose(),pt=null),Ge.stop()};function ce(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let A=$t.autoReset,D=ht.enabled,W=ht.autoUpdate,X=ht.needsUpdate,k=ht.type;Jt(),$t.autoReset=A,ht.enabled=D,ht.autoUpdate=W,ht.needsUpdate=X,ht.type=k}function ct(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function V(A){let D=A.target;D.removeEventListener("dispose",V),rt(D)}function rt(A){ut(A),Gt.remove(A)}function ut(A){let D=Gt.get(A).programs;D!==void 0&&(D.forEach(function(W){tt.releaseProgram(W)}),A.isShaderMaterial&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,W,X,k,ft){D===null&&(D=ee);let _t=k.isMesh&&k.matrixWorld.determinant()<0,wt=Hu(A,D,W,X,k);Et.setMaterial(X,_t);let Rt=W.index,Vt=1;if(X.wireframe===!0){if(Rt=Y.getWireframeAttribute(W),Rt===void 0)return;Vt=2}let It=W.drawRange,Ut=W.attributes.position,ve=It.start*Vt,$e=(It.start+It.count)*Vt;ft!==null&&(ve=Math.max(ve,ft.start*Vt),$e=Math.min($e,(ft.start+ft.count)*Vt)),Rt!==null?(ve=Math.max(ve,0),$e=Math.min($e,Rt.count)):Ut!=null&&(ve=Math.max(ve,0),$e=Math.min($e,Ut.count));let Ae=$e-ve;if(Ae<0||Ae===1/0)return;xt.setup(k,X,wt,W,Rt);let Rn,pe=_e;if(Rt!==null&&(Rn=b.get(Rt),pe=qt,pe.setIndex(Rn)),k.isMesh)X.wireframe===!0?(Et.setLineWidth(X.wireframeLinewidth*Pt()),pe.setMode(F.LINES)):pe.setMode(F.TRIANGLES);else if(k.isLine){let Bt=X.linewidth;Bt===void 0&&(Bt=1),Et.setLineWidth(Bt*Pt()),k.isLineSegments?pe.setMode(F.LINES):k.isLineLoop?pe.setMode(F.LINE_LOOP):pe.setMode(F.LINE_STRIP)}else k.isPoints?pe.setMode(F.POINTS):k.isSprite&&pe.setMode(F.TRIANGLES);if(k.isBatchedMesh)pe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)pe.renderInstances(ve,Ae,k.count);else if(W.isInstancedBufferGeometry){let Bt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Oa=Math.min(W.instanceCount,Bt);pe.renderInstances(ve,Ae,Oa)}else pe.render(ve,Ae)};function Zt(A,D,W){A.transparent===!0&&A.side===pn&&A.forceSinglePass===!1?(A.side=ke,A.needsUpdate=!0,nr(A,D,W),A.side=ni,A.needsUpdate=!0,nr(A,D,W),A.side=pn):nr(A,D,W)}this.compile=function(A,D,W=null){W===null&&(W=A),m=At.get(W),m.init(),M.push(m),W.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),A!==W&&A.traverseVisible(function(k){k.isLight&&k.layers.test(D.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights(y._useLegacyLights);let X=new Set;return A.traverse(function(k){let ft=k.material;if(ft)if(Array.isArray(ft))for(let _t=0;_t<ft.length;_t++){let wt=ft[_t];Zt(wt,W,k),X.add(wt)}else Zt(ft,W,k),X.add(ft)}),M.pop(),m=null,X},this.compileAsync=function(A,D,W=null){let X=this.compile(A,D,W);return new Promise(k=>{function ft(){if(X.forEach(function(_t){Gt.get(_t).currentProgram.isReady()&&X.delete(_t)}),X.size===0){k(A);return}setTimeout(ft,10)}bt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ae=null;function Le(A){ae&&ae(A)}function en(){Ge.stop()}function oe(){Ge.start()}let Ge=new Kh;Ge.setAnimationLoop(Le),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(A){ae=A,Lt.setAnimationLoop(A),A===null?Ge.stop():Ge.start()},Lt.addEventListener("sessionstart",en),Lt.addEventListener("sessionend",oe),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(D),D=Lt.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,D,S),m=At.get(A,M.length),m.init(),M.push(m),Ct.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),zt.setFromProjectionMatrix(Ct),Q=this.localClippingEnabled,q=lt.init(this.clippingPlanes,Q),v=Ft.get(A,p.length),v.init(),p.push(v),yn(A,D,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort($,J),this.info.render.frame++,q===!0&&lt.beginShadows();let W=m.state.shadowsArray;if(ht.render(W,A,D),q===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1)&&Ot.render(v,A),m.setupLights(y._useLegacyLights),D.isArrayCamera){let X=D.cameras;for(let k=0,ft=X.length;k<ft;k++){let _t=X[k];$l(v,A,_t,_t.viewport)}}else $l(v,A,D);S!==null&&(Xt.updateMultisampleRenderTarget(S),Xt.updateRenderTargetMipmap(S)),A.isScene===!0&&A.onAfterRender(y,A,D),xt.resetDefaultState(),C=-1,U=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function yn(A,D,W,X){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||zt.intersectsSprite(A)){X&&gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ct);let _t=K.update(A),wt=A.material;wt.visible&&v.push(A,_t,wt,W,gt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||zt.intersectsObject(A))){let _t=K.update(A),wt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),gt.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),gt.copy(_t.boundingSphere.center)),gt.applyMatrix4(A.matrixWorld).applyMatrix4(Ct)),Array.isArray(wt)){let Rt=_t.groups;for(let Vt=0,It=Rt.length;Vt<It;Vt++){let Ut=Rt[Vt],ve=wt[Ut.materialIndex];ve&&ve.visible&&v.push(A,_t,ve,W,gt.z,Ut)}}else wt.visible&&v.push(A,_t,wt,W,gt.z,null)}}let ft=A.children;for(let _t=0,wt=ft.length;_t<wt;_t++)yn(ft[_t],D,W,X)}function $l(A,D,W,X){let k=A.opaque,ft=A.transmissive,_t=A.transparent;m.setupLightsView(W),q===!0&&lt.setGlobalState(y.clippingPlanes,W),ft.length>0&&ku(k,ft,D,W),X&&Et.viewport(x.copy(X)),k.length>0&&er(k,D,W),ft.length>0&&er(ft,D,W),_t.length>0&&er(_t,D,W),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function ku(A,D,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let ft=Wt.isWebGL2;pt===null&&(pt=new We(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")?xn:ei,minFilter:wi,samples:ft?4:0})),y.getDrawingBufferSize(yt),ft?pt.setSize(yt.x,yt.y):pt.setSize(Fo(yt.x),Fo(yt.y));let _t=y.getRenderTarget();y.setRenderTarget(pt),y.getClearColor(H),P=y.getClearAlpha(),P<1&&y.setClearColor(16777215,.5),y.clear();let wt=y.toneMapping;y.toneMapping=ti,er(A,W,X),Xt.updateMultisampleRenderTarget(pt),Xt.updateRenderTargetMipmap(pt);let Rt=!1;for(let Vt=0,It=D.length;Vt<It;Vt++){let Ut=D[Vt],ve=Ut.object,$e=Ut.geometry,Ae=Ut.material,Rn=Ut.group;if(Ae.side===pn&&ve.layers.test(X.layers)){let pe=Ae.side;Ae.side=ke,Ae.needsUpdate=!0,Jl(ve,W,X,$e,Ae,Rn),Ae.side=pe,Ae.needsUpdate=!0,Rt=!0}}Rt===!0&&(Xt.updateMultisampleRenderTarget(pt),Xt.updateRenderTargetMipmap(pt)),y.setRenderTarget(_t),y.setClearColor(H,P),y.toneMapping=wt}function er(A,D,W){let X=D.isScene===!0?D.overrideMaterial:null;for(let k=0,ft=A.length;k<ft;k++){let _t=A[k],wt=_t.object,Rt=_t.geometry,Vt=X===null?_t.material:X,It=_t.group;wt.layers.test(W.layers)&&Jl(wt,D,W,Rt,Vt,It)}}function Jl(A,D,W,X,k,ft){A.onBeforeRender(y,D,W,X,k,ft),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(y,D,W,X,A,ft),k.transparent===!0&&k.side===pn&&k.forceSinglePass===!1?(k.side=ke,k.needsUpdate=!0,y.renderBufferDirect(W,D,X,k,A,ft),k.side=ni,k.needsUpdate=!0,y.renderBufferDirect(W,D,X,k,A,ft),k.side=pn):y.renderBufferDirect(W,D,X,k,A,ft),A.onAfterRender(y,D,W,X,k,ft)}function nr(A,D,W){D.isScene!==!0&&(D=ee);let X=Gt.get(A),k=m.state.lights,ft=m.state.shadowsArray,_t=k.state.version,wt=tt.getParameters(A,k.state,ft,D,W),Rt=tt.getProgramCacheKey(wt),Vt=X.programs;X.environment=A.isMeshStandardMaterial?D.environment:null,X.fog=D.fog,X.envMap=(A.isMeshStandardMaterial?R:xe).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",V),Vt=new Map,X.programs=Vt);let It=Vt.get(Rt);if(It!==void 0){if(X.currentProgram===It&&X.lightsStateVersion===_t)return jl(A,wt),It}else wt.uniforms=tt.getUniforms(A),A.onBuild(W,wt,y),A.onBeforeCompile(wt,y),It=tt.acquireProgram(wt,Rt),Vt.set(Rt,It),X.uniforms=wt.uniforms;let Ut=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ut.clippingPlanes=lt.uniform),jl(A,wt),X.needsLights=Vu(A),X.lightsStateVersion=_t,X.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=It,X.uniformsList=null,It}function Kl(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=rs.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function jl(A,D){let W=Gt.get(A);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Hu(A,D,W,X,k){D.isScene!==!0&&(D=ee),Xt.resetTextureUnits();let ft=D.fog,_t=X.isMeshStandardMaterial?D.environment:null,wt=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ai,Rt=(X.isMeshStandardMaterial?R:xe).get(X.envMap||_t),Vt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,It=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!W.morphAttributes.position,ve=!!W.morphAttributes.normal,$e=!!W.morphAttributes.color,Ae=ti;X.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Ae=y.toneMapping);let Rn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=Rn!==void 0?Rn.length:0,Bt=Gt.get(X),Oa=m.state.lights;if(q===!0&&(Q===!0||A!==U)){let nn=A===U&&X.id===C;lt.setState(X,A,nn)}let he=!1;X.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Oa.state.version||Bt.outputColorSpace!==wt||k.isBatchedMesh&&Bt.batching===!1||!k.isBatchedMesh&&Bt.batching===!0||k.isInstancedMesh&&Bt.instancing===!1||!k.isInstancedMesh&&Bt.instancing===!0||k.isSkinnedMesh&&Bt.skinning===!1||!k.isSkinnedMesh&&Bt.skinning===!0||k.isInstancedMesh&&Bt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Bt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Bt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Bt.instancingMorph===!1&&k.morphTexture!==null||Bt.envMap!==Rt||X.fog===!0&&Bt.fog!==ft||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==lt.numPlanes||Bt.numIntersection!==lt.numIntersection)||Bt.vertexAlphas!==Vt||Bt.vertexTangents!==It||Bt.morphTargets!==Ut||Bt.morphNormals!==ve||Bt.morphColors!==$e||Bt.toneMapping!==Ae||Wt.isWebGL2===!0&&Bt.morphTargetsCount!==pe)&&(he=!0):(he=!0,Bt.__version=X.version);let fi=Bt.currentProgram;he===!0&&(fi=nr(X,D,k));let Ql=!1,Ss=!1,Ba=!1,Ne=fi.getUniforms(),di=Bt.uniforms;if(Et.useProgram(fi.program)&&(Ql=!0,Ss=!0,Ba=!0),X.id!==C&&(C=X.id,Ss=!0),Ql||U!==A){Ne.setValue(F,"projectionMatrix",A.projectionMatrix),Ne.setValue(F,"viewMatrix",A.matrixWorldInverse);let nn=Ne.map.cameraPosition;nn!==void 0&&nn.setValue(F,gt.setFromMatrixPosition(A.matrixWorld)),Wt.logarithmicDepthBuffer&&Ne.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ne.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),U!==A&&(U=A,Ss=!0,Ba=!0)}if(k.isSkinnedMesh){Ne.setOptional(F,k,"bindMatrix"),Ne.setOptional(F,k,"bindMatrixInverse");let nn=k.skeleton;nn&&(Wt.floatVertexTextures?(nn.boneTexture===null&&nn.computeBoneTexture(),Ne.setValue(F,"boneTexture",nn.boneTexture,Xt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(Ne.setOptional(F,k,"batchingTexture"),Ne.setValue(F,"batchingTexture",k._matricesTexture,Xt));let ka=W.morphAttributes;if((ka.position!==void 0||ka.normal!==void 0||ka.color!==void 0&&Wt.isWebGL2===!0)&&it.update(k,W,fi),(Ss||Bt.receiveShadow!==k.receiveShadow)&&(Bt.receiveShadow=k.receiveShadow,Ne.setValue(F,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(di.envMap.value=Rt,di.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),Ss&&(Ne.setValue(F,"toneMappingExposure",y.toneMappingExposure),Bt.needsLights&&Gu(di,Ba),ft&&X.fog===!0&&j.refreshFogUniforms(di,ft),j.refreshMaterialUniforms(di,X,Z,B,pt),rs.upload(F,Kl(Bt),di,Xt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rs.upload(F,Kl(Bt),di,Xt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ne.setValue(F,"center",k.center),Ne.setValue(F,"modelViewMatrix",k.modelViewMatrix),Ne.setValue(F,"normalMatrix",k.normalMatrix),Ne.setValue(F,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let nn=X.uniformsGroups;for(let Ha=0,Wu=nn.length;Ha<Wu;Ha++)if(Wt.isWebGL2){let tc=nn[Ha];vt.update(tc,fi),vt.bind(tc,fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fi}function Gu(A,D){A.ambientLightColor.needsUpdate=D,A.lightProbe.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function Vu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(A,D,W){Gt.get(A.texture).__webglTexture=D,Gt.get(A.depthTexture).__webglTexture=W;let X=Gt.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,D){let W=Gt.get(A);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(A,D=0,W=0){S=A,w=D,T=W;let X=!0,k=null,ft=!1,_t=!1;if(A){let Rt=Gt.get(A);Rt.__useDefaultFramebuffer!==void 0?(Et.bindFramebuffer(F.FRAMEBUFFER,null),X=!1):Rt.__webglFramebuffer===void 0?Xt.setupRenderTarget(A):Rt.__hasExternalTextures&&Xt.rebindTextures(A,Gt.get(A.texture).__webglTexture,Gt.get(A.depthTexture).__webglTexture);let Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(_t=!0);let It=Gt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(It[D])?k=It[D][W]:k=It[D],ft=!0):Wt.isWebGL2&&A.samples>0&&Xt.useMultisampledRTT(A)===!1?k=Gt.get(A).__webglMultisampledFramebuffer:Array.isArray(It)?k=It[W]:k=It,x.copy(A.viewport),E.copy(A.scissor),N=A.scissorTest}else x.copy(nt).multiplyScalar(Z).floor(),E.copy(ot).multiplyScalar(Z).floor(),N=mt;if(Et.bindFramebuffer(F.FRAMEBUFFER,k)&&Wt.drawBuffers&&X&&Et.drawBuffers(A,k),Et.viewport(x),Et.scissor(E),Et.setScissorTest(N),ft){let Rt=Gt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,Rt.__webglTexture,W)}else if(_t){let Rt=Gt.get(A.texture),Vt=D||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,W||0,Vt)}C=-1},this.readRenderTargetPixels=function(A,D,W,X,k,ft,_t){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Gt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){Et.bindFramebuffer(F.FRAMEBUFFER,wt);try{let Rt=A.texture,Vt=Rt.format,It=Rt.type;if(Vt!==gn&&Mt.convert(Vt)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ut=It===xn&&(bt.has("EXT_color_buffer_half_float")||Wt.isWebGL2&&bt.has("EXT_color_buffer_float"));if(It!==ei&&Mt.convert(It)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(It===bn&&(Wt.isWebGL2||bt.has("OES_texture_float")||bt.has("WEBGL_color_buffer_float")))&&!Ut){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-X&&W>=0&&W<=A.height-k&&F.readPixels(D,W,X,k,Mt.convert(Vt),Mt.convert(It),ft)}finally{let Rt=S!==null?Gt.get(S).__webglFramebuffer:null;Et.bindFramebuffer(F.FRAMEBUFFER,Rt)}}},this.copyFramebufferToTexture=function(A,D,W=0){let X=Math.pow(2,-W),k=Math.floor(D.image.width*X),ft=Math.floor(D.image.height*X);Xt.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,W,0,0,A.x,A.y,k,ft),Et.unbindTexture()},this.copyTextureToTexture=function(A,D,W,X=0){let k=D.image.width,ft=D.image.height,_t=Mt.convert(W.format),wt=Mt.convert(W.type);Xt.setTexture2D(W,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment),D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,X,A.x,A.y,k,ft,_t,wt,D.image.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,X,A.x,A.y,D.mipmaps[0].width,D.mipmaps[0].height,_t,D.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,X,A.x,A.y,_t,wt,D.image),X===0&&W.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),Et.unbindTexture()},this.copyTextureToTexture3D=function(A,D,W,X,k=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ft=Math.round(A.max.x-A.min.x),_t=Math.round(A.max.y-A.min.y),wt=A.max.z-A.min.z+1,Rt=Mt.convert(X.format),Vt=Mt.convert(X.type),It;if(X.isData3DTexture)Xt.setTexture3D(X,0),It=F.TEXTURE_3D;else if(X.isDataArrayTexture||X.isCompressedArrayTexture)Xt.setTexture2DArray(X,0),It=F.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let Ut=F.getParameter(F.UNPACK_ROW_LENGTH),ve=F.getParameter(F.UNPACK_IMAGE_HEIGHT),$e=F.getParameter(F.UNPACK_SKIP_PIXELS),Ae=F.getParameter(F.UNPACK_SKIP_ROWS),Rn=F.getParameter(F.UNPACK_SKIP_IMAGES),pe=W.isCompressedTexture?W.mipmaps[k]:W.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,pe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,A.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,A.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,A.min.z),W.isDataTexture||W.isData3DTexture?F.texSubImage3D(It,k,D.x,D.y,D.z,ft,_t,wt,Rt,Vt,pe.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(It,k,D.x,D.y,D.z,ft,_t,wt,Rt,pe.data):F.texSubImage3D(It,k,D.x,D.y,D.z,ft,_t,wt,Rt,Vt,pe),F.pixelStorei(F.UNPACK_ROW_LENGTH,Ut),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ve),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ae),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Rn),k===0&&X.generateMipmaps&&F.generateMipmap(It),Et.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?Xt.setTextureCube(A,0):A.isData3DTexture?Xt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Xt.setTexture2DArray(A,0):Xt.setTexture2D(A,0),Et.unbindTexture()},this.resetState=function(){w=0,T=0,S=null,Et.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ll?"display-p3":"srgb",e.unpackColorSpace=Qt.workingColorSpace===da?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Qo=class extends us{};Qo.prototype.isWebGL1Renderer=!0;var Bs=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ks=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var tl=class extends Ye{constructor(t=null,e=1,n=1,i,r,a,o,l,h=Ue,c=Ue,u,f){super(null,a,o,l,h,c,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=class extends le{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ts=new se,Rh=new se,Pr=[],Ch=new Fn,zg=new se,Us=new dt,Ds=new si,an=class extends dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Ch.copy(t.boundingBox).applyMatrix4(ts),this.boundingBox.union(Ch)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ts),Ds.copy(t.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(Ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),t.ray.intersectsSphere(Ds)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ts),Rh.multiplyMatrices(n,ts),Us.matrixWorld=Rh,Us.raycast(t,Pr);for(let a=0,o=Pr.length;a<o;a++){let l=Pr[a];l.instanceId=r,l.object=this,e.push(l)}Pr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tl(new Float32Array(i*this.count),i,this.count,Gh,bn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var el=class extends On{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ph=new se,nl=new qr,Ir=new si,Lr=new I,ta=class extends Pe{constructor(t=new me,e=new el){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(i),Ir.radius+=r,t.ray.intersectsSphere(Ir)===!1)return;Ph.copy(i).invert(),nl.copy(t.ray).applyMatrix4(Ph);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,v=d;g<v;g++){let m=h.getX(g);Lr.fromBufferAttribute(u,m),Ih(Lr,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)Lr.fromBufferAttribute(u,g),Ih(Lr,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ih(s,t,e,n,i,r,a){let o=nl.distanceSqToPoint(s);if(o<e){let l=new I;nl.closestPointToPoint(s,l),l.applyMatrix4(n);let h=i.ray.origin.distanceTo(l);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var Gs=class extends Ye{constructor(t,e,n,i,r,a,o,l,h){super(t,e,n,i,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),h=n[i]-a,h<0)o=i+1;else if(h>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let c=n[i],f=n[i+1]-c,d=(a-c)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new st:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,i=[],r=[],a=[],o=new I,l=new se;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let h=Number.MAX_VALUE,c=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(De(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(De(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vs=class extends on{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},il=class extends Vs{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dl(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){i(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,d*=c,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Ur=new I,Eo=new Dl,To=new Dl,Ao=new Dl,sl=class extends on{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=i[(o-1)%r]:(Ur.subVectors(i[0],i[1]).add(i[0]),h=Ur);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?c=i[(o+2)%r]:(Ur.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Ur),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(c),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Eo.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,g,v,m),To.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,g,v,m),Ao.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,g,v,m)}else this.curveType==="catmullrom"&&(Eo.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),To.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),Ao.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return n.set(Eo.calc(l),To.calc(l),Ao.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lh(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Fg(s,t){let e=1-s;return e*e*t}function Og(s,t){return 2*(1-s)*s*t}function Bg(s,t){return s*s*t}function zs(s,t,e,n){return Fg(s,t)+Og(s,e)+Bg(s,n)}function kg(s,t){let e=1-s;return e*e*e*t}function Hg(s,t){let e=1-s;return 3*e*e*s*t}function Gg(s,t){return 3*(1-s)*s*s*t}function Vg(s,t){return s*s*s*t}function Fs(s,t,e,n,i){return kg(s,t)+Hg(s,e)+Gg(s,n)+Vg(s,i)}var ea=class extends on{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,i.x,r.x,a.x,o.x),Fs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends on{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,i.x,r.x,a.x,o.x),Fs(t,i.y,r.y,a.y,o.y),Fs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},na=class extends on{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends on{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ia=class extends on{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(zs(t,i.x,r.x,a.x),zs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends on{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(zs(t,i.x,r.x,a.x),zs(t,i.y,r.y,a.y),zs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sa=class extends on{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],h=i[a],c=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Lh(o,l.x,h.x,c.x,u.x),Lh(o,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},Uh=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:sl,CubicBezierCurve:ea,CubicBezierCurve3:rl,EllipseCurve:Vs,LineCurve:na,LineCurve3:al,QuadraticBezierCurve:ia,QuadraticBezierCurve3:ol,SplineCurve:sa}),ll=class extends on{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Uh[i.type]().fromJSON(i))}return this}},cl=class extends ll{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new na(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ia(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new ea(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let h=new Vs(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},hl=class s extends me{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=De(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,u=new I,f=new st,d=new I,g=new I,v=new I,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let M=0;M<=e;M++){let y=n+M*c*i,_=Math.sin(y),w=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*_,u.y=t[T].y,u.z=t[T].x*w,a.push(u.x,u.y,u.z),f.x=M/e,f.y=T/(t.length-1),o.push(f.x,f.y);let S=l[3*T+0]*_,C=l[3*T+1],U=l[3*T+0]*w;h.push(S,C,U)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let _=y+M*t.length,w=_,T=_+t.length,S=_+t.length+1,C=_+1;r.push(w,T,C),r.push(S,C,T)}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("uv",new Dt(o,2)),this.setAttribute("normal",new Dt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ws=class s extends hl{constructor(t=1,e=1,n=4,i=8){let r=new cl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Xs=class s extends me{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new I,c=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ri=class s extends me{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;i=Math.floor(i),r=Math.floor(r);let c=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function M(){let _=new I,w=new I,T=0,S=(e-t)/n;for(let C=0;C<=r;C++){let U=[],x=C/r,E=x*(e-t)+t;for(let N=0;N<=i;N++){let H=N/i,P=H*l+o,G=Math.sin(P),B=Math.cos(P);w.x=E*G,w.y=-x*n+m,w.z=E*B,u.push(w.x,w.y,w.z),_.set(G,S,B).normalize(),f.push(_.x,_.y,_.z),d.push(H,1-x),U.push(g++)}v.push(U)}for(let C=0;C<i;C++)for(let U=0;U<r;U++){let x=v[U][C],E=v[U+1][C],N=v[U+1][C+1],H=v[U][C+1];c.push(x,E,H),c.push(E,N,H),T+=6}h.addGroup(p,T,0),p+=T}function y(_){let w=g,T=new st,S=new I,C=0,U=_===!0?t:e,x=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;let E=g;for(let N=0;N<=i;N++){let P=N/i*l+o,G=Math.cos(P),B=Math.sin(P);S.x=U*B,S.y=m*x,S.z=U*G,u.push(S.x,S.y,S.z),f.push(0,x,0),T.x=G*.5+.5,T.y=B*.5*x+.5,d.push(T.x,T.y),g++}for(let N=0;N<i;N++){let H=w+N,P=E+N;_===!0?c.push(P,P+1,H):c.push(P+1,P,H),C+=3}h.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class s extends ri{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},aa=class s extends me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),h(n),c(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let y=new I,_=new I,w=new I;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],_),d(e[T+2],w),l(y,_,w,M)}function l(M,y,_,w){let T=w+1,S=[];for(let C=0;C<=T;C++){S[C]=[];let U=M.clone().lerp(_,C/T),x=y.clone().lerp(_,C/T),E=T-C;for(let N=0;N<=E;N++)N===0&&C===T?S[C][N]=U:S[C][N]=U.clone().lerp(x,N/E)}for(let C=0;C<T;C++)for(let U=0;U<2*(T-C)-1;U++){let x=Math.floor(U/2);U%2===0?(f(S[C][x+1]),f(S[C+1][x]),f(S[C][x])):(f(S[C][x+1]),f(S[C+1][x+1]),f(S[C+1][x]))}}function h(M){let y=new I;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function c(){let M=new I;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let _=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(_,1-w)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){let y=a[M+0],_=a[M+2],w=a[M+4],T=Math.max(y,_,w),S=Math.min(y,_,w);T>.9&&S<.1&&(y<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,y){let _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let M=new I,y=new I,_=new I,w=new I,T=new st,S=new st,C=new st;for(let U=0,x=0;U<r.length;U+=9,x+=6){M.set(r[U+0],r[U+1],r[U+2]),y.set(r[U+3],r[U+4],r[U+5]),_.set(r[U+6],r[U+7],r[U+8]),T.set(a[x+0],a[x+1]),S.set(a[x+2],a[x+3]),C.set(a[x+4],a[x+5]),w.copy(M).add(y).add(_).divideScalar(3);let E=m(w);v(T,x+0,M,E),v(S,x+2,y,E),v(C,x+4,_,E)}}function v(M,y,_,w){w<0&&M.x===1&&(a[y]=M.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var En=class s extends aa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},oa=class s extends aa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Tn=class s extends me{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],h=[],c=[],u=t,f=(e-t)/i,d=new I,g=new st;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),h.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,c.push(g.x,g.y)}u+=f}for(let v=0;v<i;v++){let m=v*(n+1);for(let p=0;p<n;p++){let M=p+m,y=M,_=M+n+1,w=M+n+2,T=M+1;o.push(y,_,T),o.push(_,w,T)}}this.setIndex(o),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var kn=class s extends me{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new I,f=new I,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let M=[],y=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let T=w/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(T+_,1-y),M.push(h++)}c.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let y=c[p][M+1],_=c[p][M],w=c[p+1][M],T=c[p+1][M+1];(p!==0||a>0)&&d.push(y,_,T),(p!==n-1||l<Math.PI)&&d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ti=class s extends me{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],h=[],c=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let v=g/i*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),c.x=t*Math.cos(v),c.y=t*Math.sin(v),f.subVectors(u,c).normalize(),l.push(f.x,f.y,f.z),h.push(g/i),h.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let v=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,M=(i+1)*d+g;a.push(v,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var la=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fs=class extends On{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ca=class extends On{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Il,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Dr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var ds=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ul=class extends ds{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,o=2*e-n;break;case Oc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,l=2*n-e;break;case Oc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,M=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*v+.5*g,_=d*m-d*v;for(let w=0;w!==o;++w)r[w]=p*a[c+w]+M*a[h+w]+y*a[l+w]+_*a[u+w];return r}},fl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(i-e),u=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[l+f]*c;return r}},dl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Fr:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Fr;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Wg(i))for(let o=0,l=i.length;o!==l;++o){let h=i[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Fr;var Ai=class extends vn{};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=zr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends vn{};pl.prototype.ValueTypeName="color";var ml=class extends vn{};ml.prototype.ValueTypeName="number";var gl=class extends ds{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),h=t*o;for(let c=h+o;h!==c;h+=4)je.slerpFlat(r,0,a,h-o,a,h,l);return r}},qs=class extends vn{InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};qs.prototype.ValueTypeName="quaternion";qs.prototype.DefaultInterpolation=Fr;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends vn{};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=zr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends vn{};xl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],g=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null}}},Xg=new vl,_l=class{constructor(t){this.manager=t!==void 0?t:Xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Ys=class extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ro=new se,Dh=new I,Nh=new I,yl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),Ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ml=class extends yl{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ci=class extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new Ml}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ua=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=zh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function zh(){return(typeof performance>"u"?Date:performance).now()}var Nl="\\[\\]\\.:\\/",qg=new RegExp("["+Nl+"]","g"),zl="[^"+Nl+"]",Yg="[^"+Nl.replace("\\.","")+"]",Zg=/((?:WC+[\/:])*)/.source.replace("WC",zl),$g=/(WCOD+)?/.source.replace("WCOD",Yg),Jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),jg=new RegExp("^"+Zg+$g+Jg+Kg+"$"),Qg=["material","materials","bones","map"],bl=class{constructor(t,e,n){let i=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(t){let e=jg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[i];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=bl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Lx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var ga={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var tn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},tx=new hs(-1,1,1,-1,0,1),Fl=class extends me{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},ex=new Fl,li=class{constructor(t){this._mesh=new dt(ex,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,tx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var xa=class extends tn{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof de?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=oi.clone(t.uniforms),this.material=new de({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new li(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Js=class extends tn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},va=class extends tn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var _a=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xa(ga),this.copyPass.material.blending=wn,this.clock=new ua}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Js!==void 0&&(a instanceof Js?n=!0:a instanceof va&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ya=class extends tn{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new et}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var su={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var ms=class s extends tn{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new et(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new We(r,a,{type:xn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new We(r,a,{type:xn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new We(r,a,{type:xn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=su;this.highPassUniforms=oi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new de({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let c=ga;this.copyUniforms=oi.clone(c.uniforms),this.blendMaterial=new de({uniforms:this.copyUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new et,this.oldClearAlpha=1,this.basic=new Qe,this.fsQuad=new li(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new de({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new de({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};ms.BlurDirectionX=new st(1,0);ms.BlurDirectionY=new st(0,1);var ru={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Ma=class extends tn{constructor(){super();let t=ru;this.uniforms=oi.clone(t.uniforms),this.material=new la({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new li(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Qt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===El?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Tl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Al?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Rl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Cl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function ou(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new me,h=0;for(let c=0;c<s.length;++c){let u=s[c],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+c);c+=s[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=au(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[c].length;++v)d.push(a[c][v][f]);let g=au(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function au(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=c.gpuType),i!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new le(a,e,n),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=c.count;f<d;f++)for(let g=0;g<e;g++){let v=c.getComponent(f,g);o.setComponent(f+u,g,v)}}else a.set(c.array,l);l+=c.count*e}return i!==void 0&&(o.gpuType=i),o}var lu=new se,cu=new je,hu=new He,uu=new I,fu=new I,ba=new et,Hn=Math.PI*2,be=class{constructor(t=!1){this.list=[],this.emis=0,this.hi=t}add(t,e,n=0,i=0,r=0,a=0,o=0,l=0,h=1,c=1,u=1){t.index!==null&&(t=t.toNonIndexed()),hu.set(a,o,l),cu.setFromEuler(hu),uu.set(h,c,u),fu.set(n,i,r),lu.compose(fu,cu,uu),t.applyMatrix4(lu);let f=t.attributes.position.count;ba.set(e);let d=new Float32Array(f*3),g=new Float32Array(f);for(let v=0;v<f;v++)d[v*3]=ba.r,d[v*3+1]=ba.g,d[v*3+2]=ba.b,g[v]=this.emis;return t.setAttribute("color",new le(d,3)),t.setAttribute("aEmis",new le(g,1)),t.attributes.uv||t.setAttribute("uv",new le(new Float32Array(f*2),2)),this.list.push(t),this}box(t,e,n,i,...r){return this.add(new Bn(t,e,n),i,...r)}cyl(t,e,n,i,r,...a){return this.add(new ri(t,e,n,i),r,...a)}sph(t,e,...n){return this.add(this.hi?new kn(t,14,10):new kn(t,9,6),e,...n)}lowsph(t,e,...n){return this.add(new En(t,0),e,...n)}ico(t,e,...n){return this.add(new En(t,1),e,...n)}cap(t,e,n,...i){return this.add(this.hi?new Ws(t,e,4,10):new Ws(t,e,2,7),n,...i)}cone(t,e,n,i,...r){return this.add(new ra(t,e,n),i,...r)}tor(t,e,n,i,...r){return this.add(new Ti(t,e,this.hi?6:5,this.hi?18:12,i??Hn),n,...r)}dome(t,e,n,...i){return this.add(new kn(t,n||12,7,0,Hn,0,Math.PI/2),e,...i)}glow(t,e){let n=this.emis;return this.emis=t,e(),this.emis=n,this}geo(){let t=ou(this.list,!1);for(let e of this.list)e.dispose();return this.list=[],t.computeBoundingSphere(),t}},Gn={value:1};function nx(s){return s?"":"{ float l = dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11)); gl_FragColor.rgb = mix(vec3(l) * vec3(0.92, 0.94, 1.0), gl_FragColor.rgb, uSat); }"}function Pi(s={}){let t=new fs({vertexColors:!0,roughness:s.roughness??.72,metalness:s.metalness??.04,flatShading:!!s.flat}),e=!!s.keep;return t.onBeforeCompile=n=>{n.uniforms.uSat=Gn,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aEmis;
varying float vEmis;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEmis = aEmis;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying float vEmis;
uniform float uSat;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vEmis * 2.4;`).replace("#include <dithering_fragment>",nx(e)+`
#include <dithering_fragment>`)},t.customProgramCacheKey=()=>"dl-"+(e?"k":"s")+(s.flat?"f":""),t}function re(s,t=1){return new Qe({color:s,transparent:!0,opacity:t,blending:Sn,depthWrite:!1,toneMapped:!1})}function Ol(s,t,e=0,n=0,i=0){let r=new fe;r.position.set(e,n,i);let a=new dt(s.geo(),t);return a.castShadow=!0,r.add(a),r}function du(s){let t=new fe,e=new fe;t.add(e);let n=zi,i=new be(!0);i.cap(.22,.36,n.shirt,0,1.17,0,0,0,0,.85,1,1.05),i.glow(.35,()=>n.ribbons.forEach((o,l)=>i.cyl(.215,.215,.035,14,o,0,1.38-l*.045,0,0,0,0,.88,1,1.07))),i.glow(.25,()=>{for(let o=0;o<7;o++){let l=-.9+o*.3;i.box(.02,.3,.04,n.ribbons[o%4],Math.cos(l)*.19,1.15,Math.sin(l)*.22,0,-l,0)}for(let o=0;o<6;o++){let l=Math.PI-.75+o*.3;i.box(.02,.32,.04,n.ribbons[(o+1)%4],Math.cos(l)*.19,1.14,Math.sin(l)*.22,0,-l,0)}}),i.cyl(.2,.2,.07,14,3877406,0,.92,0),i.box(.04,.06,.08,n.band,.2,.92,0),i.cyl(.08,.09,.12,10,n.skin,0,1.47,0),i.sph(.205,n.skin,.01,1.66,0,0,0,0,1,1.06,.98),i.box(.1,.06,.12,n.skin,.19,1.6,0),i.glow(.5,()=>{i.box(.05,.07,.15,n.shades,.2,1.7,.08),i.box(.05,.07,.15,n.shades,.2,1.7,-.08),i.box(.04,.02,.36,n.shades,.18,1.72,0)}),i.box(.04,.015,.08,7027498,.2,1.57,0),i.sph(.215,n.hair,-.03,1.7,0,0,0,0,1,.9,1.04),i.box(.12,.6,.3,n.hair,-.16,1.42,0),i.box(.06,.44,.08,n.hair,-.02,1.48,.2),i.box(.06,.44,.08,n.hair,-.02,1.48,-.2),i.cyl(.4,.4,.03,20,n.hat,0,1.84,0),i.cyl(.19,.22,.22,14,n.hat,0,1.96,0),i.glow(.3,()=>i.cyl(.225,.225,.05,14,n.band,0,1.88,0)),i.cyl(.07,.07,.56,10,7029795,-.23,1.22,.1,.35,0,.3),i.glow(.6,()=>{i.sph(.06,16726862,-.33,1.52,.02,0,0,0,1,.6,1),i.sph(.06,3932026,-.3,1.52,.09,0,0,0,1,.6,1),i.sph(.06,3902719,-.27,1.52,.16,0,0,0,1,.6,1)}),e.add(Ol(i,s));let r=[];for(let o of[1,-1]){let l=new be(!0);l.cap(.095,.36,n.pants,0,-.24,0),l.cap(.085,.3,n.pants,0,-.6,0),l.box(.28,.16,.15,n.boots,.04,-.82,0),l.box(.06,.02,.152,n.band,.12,-.75,0);let h=Ol(l,s,0,.88,o*.12);e.add(h),r.push(h)}let a=[];for(let o of[1,-1]){let l=new be(!0);if(l.cap(.075,.26,n.shirt,0,-.18,0),l.cap(.065,.22,n.shirt,0,-.46,0),l.glow(.3,()=>l.cyl(.08,.08,.04,8,n.ribbons[1],0,-.36,0)),l.sph(.07,n.skin,0,-.63,0),o===-1){let u=Math.PI*.75;l.tor(.6,.028,9067051,u,0,-.63+.6,0,0,0,-Math.PI/2-u/2),l.glow(1,()=>l.cyl(.008,.008,2*.6*Math.sin(u/2),4,16777215,0,-.63+.6-.6*Math.cos(u/2),0,0,0,Math.PI/2)),l.box(.12,.05,.06,n.ribbons[0],0,-.63,0),l.glow(.4,()=>{for(let f=0;f<3;f++)l.box(.02,.16,.03,n.ribbons[f+1],.05*(f-1),-.72,.03)})}let h=Ol(l,s,0,1.4,o*.28);e.add(h),a.push(h)}return{root:t,body:e,legs:r,arms:a,height:2.05}}function Ea(s,t=15329250,e={}){let n=new fe,i=new fe;n.add(i);let r=t,a=1579292,o=2763825,l=1054756,h=3816772,c=new be(!0);c.box(1.5,.3,5.2,a,0,.62,0),c.box(1.7,.12,.9,h,0,.58,2.55),c.box(2.08,.68,5.5,r,0,1.08,0),c.box(2.1,.08,5.52,o,0,.76,0);for(let p of[1.78,-1.62])for(let M of[1,-1])c.box(.28,.3,1.5,a,M*1.1,1.2,p),c.box(.24,.12,1.6,a,M*1.12,1.02,p,0,0,0);c.box(2,.22,1.55,r,0,1.48,2,.06,0,0),c.box(1,.1,1.2,r,0,1.62,1.95,.06,0,0);for(let p of[1,-1])c.box(.12,.04,.4,a,p*.62,1.61,2.2,.06,0,0);c.box(1.96,.78,2.35,r,0,1.86,.15),c.box(1.82,.12,2.2,r,0,2.31,.08),c.box(1.86,.62,.08,l,0,1.94,1.36,-.42,0,0),c.box(1.86,.48,.06,l,0,1.92,-1.04);for(let p of[1,-1])c.box(.05,.48,.95,l,p*.99,1.96,.65),c.box(.05,.48,.95,l,p*.99,1.96,-.45),c.box(.06,.52,.08,r,p*.99,1.96,.1);for(let p of[1,-1])c.box(.2,.14,.24,a,p*1.1,1.86,1.2);for(let p of[1,-1])for(let M of[.55,-.55])c.box(.04,.05,.22,o,p*1,1.66,M);for(let p of[1,-1])c.box(.12,.42,1.9,r,p*.98,1.62,-1.95);c.box(1.96,.42,.12,r,0,1.62,-2.86),c.box(1.84,.05,1.86,a,0,1.42,-1.95),c.box(1.98,.06,.1,o,0,1.84,-2.87),c.box(1.78,.6,.1,a,0,1.25,2.79),c.box(1.7,.12,.12,o,0,1.36,2.83);for(let p=0;p<5;p++)c.box(1.6,.03,.05,855568,0,1.08+p*.1,2.84);c.box(2,.26,.22,h,0,.84,2.86);for(let p of[1,-1])c.box(.08,.14,.12,14240570,p*.55,.84,2.99);c.box(2,.24,.2,h,0,.86,-2.9),c.glow(1.4,()=>{for(let p of[1,-1])c.box(.34,.14,.06,16054527,p*.74,1.38,2.83),c.box(.08,.36,.06,16054527,p*.93,1.24,2.82);for(let p=-1;p<=1;p++)c.box(.07,.05,.05,16753178,p*.16,1.5,2.86);for(let p=-1;p<=1;p++)c.box(.08,.04,.08,16753178,p*.2,2.39,1.15);for(let p of[1,-1])c.box(.08,.36,.05,16719920,p*.94,1.55,-2.9);c.box(1.5,.08,.1,16777215,0,2.43,.95)}),c.box(1.6,.06,.16,a,0,2.39,.95),e.driver!==!1&&(c.sph(.17,zi.skin,.42,1.98,.5),c.cyl(.32,.32,.03,14,zi.hat,.42,2.16,.5),c.cyl(.15,.17,.16,10,zi.hat,.42,2.25,.5),c.glow(.6,()=>c.box(.3,.05,.05,zi.shades,.42,2.01,.66)));let u=new dt(c.geo(),s);u.castShadow=!0,i.add(u);let f=[],d=new be(!0);d.cyl(.56,.56,.46,18,1776413,0,0,0,0,0,Math.PI/2);for(let p=0;p<14;p++){let M=p/14*Hn;d.box(.5,.1,.16,2302758,0,Math.cos(M)*.56,Math.sin(M)*.56,M,0,0)}d.cyl(.33,.33,.48,12,3026997,0,0,0,0,0,Math.PI/2),d.cyl(.36,.36,.06,14,5593183,.22,0,0,0,0,Math.PI/2),d.cyl(.36,.36,.06,14,5593183,-.22,0,0,0,0,Math.PI/2);for(let p=0;p<6;p++){let M=p/6*Hn;d.box(.5,.05,.05,986897,0,Math.cos(M)*.2,Math.sin(M)*.2,M,0,0)}let g=d.geo();for(let[p,M]of[[.98,1.78],[-.98,1.78],[.98,-1.62],[-.98,-1.62]]){let y=new fe;y.position.set(p,.56,M);let _=new dt(g,s);_.castShadow=!0,y.add(_),n.add(y),f.push({g:y,m:_,x:p,z:M,front:M>0,base:.56})}let v=new dt(new ge(3.6,6.8),new Qe({color:16726862,transparent:!0,opacity:.85,blending:Sn,depthWrite:!1,toneMapped:!1,map:_n()}));v.rotation.x=-Math.PI/2,v.position.y=.08,n.add(v);let m=new dt(new ge(4.5,14),new Qe({color:16773590,transparent:!0,opacity:.18,blending:Sn,depthWrite:!1,toneMapped:!1,map:ix()}));return m.rotation.x=-Math.PI/2,m.position.set(0,.1,9.5),n.add(m),{root:n,body:i,wheels:f,underglow:v,beam:m}}function pu(s){let t=Ea(s,6119526,{driver:!1}),e=new be;return e.glow(1.5,()=>{e.box(.4,.12,.06,14214399,.6,1.38,2.86),e.box(.4,.12,.06,14214399,-.6,1.38,2.86)}),t.body.add(new dt(e.geo(),s)),t.underglow.material.color.setHex(9410214),t.underglow.material.opacity=.5,t.beam.visible=!1,t}var Me=[9080470,10199208,7567232,6317164];function Bl(s,t){let e=new be,n=(o,l,h,c=.06)=>e.glow(1.6,()=>{e.sph(c,15397631,o,l,h+.09),e.sph(c,15397631,o,l,h-.09)}),i=1,r=1.6;if(s==="fuzz"){e.ico(.38,Me[1],0,.45,0);for(let o=0;o<14;o++){let l=o*2.4,h=o/14*2-1,c=Math.sqrt(1-h*h);e.cone(.07,.3,4,Me[o%4],Math.cos(l)*c*.42,.45+h*.42,Math.sin(l)*c*.42,Math.atan2(c,h)*(Math.sin(l)>0?1:-1),0,-Math.cos(l)*1.2)}n(.33,.55,0,.07),i=.45,r=.9}else if(s==="walker"){e.box(.5,.7,.62,Me[0],0,1.05,0),e.box(.44,.38,.5,Me[1],.02,1.62,0),e.glow(.25,()=>e.box(.05,.26,.38,12107984,.24,1.62,0)),n(.26,1.66,0),e.cyl(.015,.015,.4,4,Me[3],-.05,2,.12,.3,0,0),e.glow(1.4,()=>e.sph(.04,15397631,-.05,2.2,.18));for(let o of[1,-1])e.box(.16,.7,.16,Me[2],0,.35,o*.18),e.box(.14,.62,.14,Me[3],.02,1.1,o*.4);i=1.1}else if(s==="rusher"){e.box(.9,.34,.4,Me[1],0,.95,0,0,0,.18),e.box(.36,.28,.32,Me[0],.5,1.1,0),n(.66,1.14,0,.05);for(let o of[1,-1])e.box(.12,.8,.12,Me[2],.3,.45,o*.16,0,0,.3),e.box(.12,.8,.12,Me[3],-.3,.45,o*.16,0,0,-.3);e.cone(.08,.6,4,Me[2],-.6,1.05,0,0,0,Math.PI/2+.3),i=.95,r=1.3}else if(s==="zapper")e.box(.6,.5,.6,Me[0],0,1.5,0),e.cyl(.3,.05,.4,6,Me[2],0,1.05,0),e.cyl(.32,.12,.1,12,Me[1],.2,1.95,0,0,0,-.9),e.glow(1.5,()=>e.sph(.07,11061503,.32,2.05,0)),n(.31,1.55,0),i=1.5,r=2.1;else if(s==="lug"){e.box(1.3,1.4,1.6,Me[0],0,1.6,0),e.box(.9,.6,1,Me[1],.2,2.55,0),n(.66,2.6,0,.1);for(let o of[1,-1])e.box(.5,1.5,.5,Me[2],.25,1.1,o*1.05),e.box(.6,.5,.6,Me[3],.4,.4,o*1.05),e.box(.42,.9,.42,Me[3],-.1,.45,o*.42);i=1.7,r=3}let a=new dt(e.geo(),t);return a.castShadow=!0,{mesh:a,coreY:i,h:r}}function mu(s,t){let e=new fe,n=[],i=2,r=4,a=new be(!0),o=(l,h,c,u)=>a.glow(1.6,()=>{a.sph(u,15397631,l,h,c+u*1.6),a.sph(u,15397631,l,h,c-u*1.6)});if(s==="turbine"){a.cyl(.55,1,9,10,10133672,0,4.5,0),a.cyl(1.6,1.8,.6,12,6317164,0,.3,0),a.box(1.2,1,2.4,11054774,0,9.3,0),o(.62,9.35,0,.12),e.add(new dt(a.geo(),t));let l=new be(!0);l.cyl(.35,.35,.5,10,9080470,0,0,0,0,0,Math.PI/2);for(let c=0;c<3;c++){let u=c/3*Hn;l.box(.12,4.6,.5,12107462,0,Math.cos(u)*2.4,Math.sin(u)*2.4,u,0,0)}let h=new fe;h.position.set(.9,9.3,0),h.add(new dt(l.geo(),t)),e.add(h),n.push(h),i=4.5,r=12}else if(s==="grader"){a.box(4.4,1.6,2.6,8159368,0,1.6,0),a.box(1.8,1.4,2.2,9409692,-.8,3,0),a.glow(.3,()=>a.box(.06,.9,1.8,10400976,.12,3,0)),o(.15,3.1,0,.14),a.box(.3,1.5,3.8,6119526,2.7,1,0,0,0,-.2);for(let l of[1,-1]){a.box(4.6,.9,.6,3421755,0,.45,l*1.35);for(let h=0;h<9;h++)a.box(.18,.95,.66,2369066,-2+h*.5,.45,l*1.35)}a.cyl(.12,.12,1.2,6,4869460,-1.6,3.2,.7),a.glow(1,()=>a.sph(.16,13161727,-1.6,3.85,.7)),e.add(new dt(a.geo(),t)),i=2.4,r=4.2}else if(s==="hornet"){a.ico(.9,9409692,0,0,0),a.cap(.6,1.4,8159368,-1.4,-.1,0,0,0,Math.PI/2),a.cone(.25,.9,6,6119526,-2.6,-.2,0,0,0,Math.PI/2),o(.78,.2,0,.13);for(let[l,h]of[[.6,1.4],[.6,-1.4],[-1.2,1.4],[-1.2,-1.4]])a.box(.15,.15,1.2,6119526,l,.2,h*.6);e.add(new dt(a.geo(),t));for(let[l,h]of[[.6,1.4],[.6,-1.4],[-1.2,1.4],[-1.2,-1.4]]){let c=new be;c.box(1.6,.04,.18,11581118,0,0,0),c.box(.18,.04,1.6,11581118,0,0,0),c.cyl(.12,.12,.2,8,4869460,0,-.1,0);let u=new fe;u.position.set(l,.35,h),u.add(new dt(c.geo(),t)),e.add(u),n.push(u)}i=0,r=2}else if(s==="hauler"){a.box(2,2.6,2.6,8159368,2.6,1.9,0),a.box(.08,1,2.2,1844272,3.62,2.5,0),o(3.62,1.4,0,.16),a.box(6,.5,2,3421755,-1,.7,0),a.cap(1.2,4,10133672,-1.6,2.1,0,0,0,Math.PI/2);for(let l of[2.8,.2,-1.6,-3.4])for(let h of[1,-1])a.cyl(.6,.6,.5,14,1776413,l,.6,h*1.15,Math.PI/2,0,0);a.box(.3,1.8,.3,4869460,1.5,3.4,.9),a.glow(1,()=>a.sph(.18,13161727,1.5,4.4,.9)),e.add(new dt(a.geo(),t)),i=3.4,r=4.4}else if(s==="mast"){for(let[l,h]of[[.9,.9],[.9,-.9],[-.9,.9],[-.9,-.9]])a.cyl(.08,.12,14,5,9080470,l*.6,7,h*.6,l*.03,0,-h*.03);for(let l=0;l<12;l++){let h=1+l*1.1,c=1.25-l*.04;a.box(c,.06,.06,10133672,0,h,c/2),a.box(c,.06,.06,10133672,0,h,-c/2),a.box(.06,.06,c,10133672,c/2,h,0),a.box(.06,.06,c,10133672,-c/2,h,0)}a.cyl(2.2,2.6,.8,10,6119526,0,.4,0),a.cyl(.9,.2,.3,14,11581118,.6,8.5,0,0,0,-1.2),a.cyl(.7,.15,.3,14,11581118,-.5,10.5,.3,.6,0,1.1),a.glow(1.4,()=>{for(let l=0;l<3;l++)a.sph(.14,15397631,0,14.2+l*.4,0)}),e.add(new dt(a.geo(),t));for(let l of[4,8,12]){let h=new be;h.glow(.8,()=>h.tor(1.3,.05,13161727,Hn*.7,0,0,0,Math.PI/2,0,0));let c=new fe;c.position.y=l,c.add(new dt(h.geo(),t)),e.add(c),n.push(c)}i=6,r=15}return e.traverse(l=>{l.isMesh&&(l.castShadow=!0)}),{root:e,spin:n,coreY:i,h:r}}function kl(s,t){let e=new be,n=t.rock;if(s==="creosote")for(let i=0;i<9;i++){let r=i*2.2;e.lowsph(.45+i%3*.12,i%2?6187836:7305795,Math.cos(r)*.45,.55+i%4*.18,Math.sin(r)*.45,r,r,0,1,.8,1)}else if(s==="rock")e.lowsph(1.3,n,0,.6,0,.3,.2,0,1.2,.8,1),e.lowsph(.8,new et(n).multiplyScalar(.85).getHex(),.9,.3,.5,1,.5,0);else if(s==="granite")e.lowsph(2.2,11117979,0,1.4,0,.4,.1,.2,1,.75,1),e.lowsph(1.4,10065291,1.6,.9,.8,.2,.7,0),e.lowsph(1.1,11775909,-1.2,2.6,-.2,0,.3,.6);else if(s==="ocotillo")for(let i=0;i<9;i++){let r=i/9*Hn,a=2.6+i%3*.5;e.cyl(.04,.07,a,4,5921338,Math.cos(r)*.35,a/2,Math.sin(r)*.35,Math.sin(r)*.25,0,-Math.cos(r)*.25),e.glow(.4,()=>e.cone(.09,.3,5,15221550,Math.cos(r)*.68,a+.05,Math.sin(r)*.68))}else if(s==="barrel")e.cyl(.42,.48,.9,10,5208634,0,.45,0),e.dome(.42,5933634,10,0,.9,0),e.glow(.4,()=>{for(let i=0;i<4;i++)e.sph(.08,16765503,Math.cos(i*1.6)*.2,1.3,Math.sin(i*1.6)*.2)});else if(s==="palm"){e.cyl(.32,.42,9,8,8021072,0,4.5,0),e.cyl(.75,.5,2.6,9,11046750,0,7.6,0);for(let i=0;i<11;i++){let r=i/11*Hn;e.box(.08,.06,2.2,i%2?5209146:6261316,Math.cos(r)*1,9.2+Math.sin(i)*.2,Math.sin(r)*1,-.35*Math.sin(r),-r+Math.PI/2,.35,1,1,1),e.cone(.75,.3,6,5933634,Math.cos(r)*2.1,9.1,Math.sin(r)*2.1,0,0,Math.PI/2+.3)}}else if(s==="pine"){e.cyl(.25,.35,3,6,5914672,0,1.5,0);for(let i=0;i<4;i++)e.cone(2.2-i*.45,2.6,8,i%2?3103290:3499588,0,3+i*1.5,0)}else if(s==="turbine"){e.cyl(.4,.75,22,8,15263978,0,11,0),e.box(1,.9,2.2,15790322,0,22.2,.3),e.glow(2,()=>e.sph(.18,16719920,0,22.8,.3));for(let i=0;i<3;i++){let r=i/3*Hn+.4;e.box(.5,10,.12,16053494,Math.cos(r+Math.PI/2)*5,22.2+Math.sin(r+Math.PI/2)*5,1.5,0,0,r)}}else if(s==="mesa")e.cyl(9,12,7,9,11564122,0,3.5,0),e.cyl(8.6,9,1,9,13208168,0,7.4,0),e.cyl(11.6,12.2,1.2,9,10117192,0,1.6,0);else if(s==="salt")for(let i=0;i<5;i++)e.lowsph(.5+i*.1,16052714,Math.cos(i*2)*.8,.1,Math.sin(i*2)*.8,0,0,0,1.4,.25,1);return e.geo()}function gu(){let s=new be,t=[10257493,9073736,11046750];s.dome(2.4,t[0],14,0,0,0,0,0,0,1,.82,1);for(let e=0;e<5;e++){let n=.25+e*.36,i=2.42*Math.cos(Math.asin(Math.min(.98,n/(2.4*.82))));s.tor(i,.06,t[1],void 0,0,n,0,Math.PI/2,0,0)}return s.cone(.7,.5,8,t[2],0,2.05,0),s.box(.9,1.3,.5,2760212,0,.65,2.15),s.geo()}function xu(){let s=new be;for(let[t,e]of[[1.6,1.2],[1.6,-1.2],[-1.6,1.2],[-1.6,-1.2]])s.cyl(.1,.12,2.4,6,7033400,t,1.2,e);return s.box(3.8,.3,3,10257493,0,2.5,0),s.box(3.9,.12,3.1,9073736,0,2.38,0),s.geo()}var wa=null,Sa=null;function _n(){if(wa||typeof document>"u")return wa;let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");if(!t)return null;let e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.95)"),e.addColorStop(.5,"rgba(255,255,255,0.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),wa=new Gs(s),wa}function ix(){if(Sa||typeof document>"u")return Sa;let s=document.createElement("canvas");s.width=64,s.height=128;let t=s.getContext("2d");if(!t)return null;for(let e=0;e<128;e++){let n=e/128,i=10+n*50,r=Math.pow(n,.6)*(1-Math.pow(n,6)),a=t.createLinearGradient(32-i/2,0,32+i/2,0);a.addColorStop(0,"rgba(255,255,255,0)"),a.addColorStop(.5,`rgba(255,255,255,${r})`),a.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=a,t.fillRect(0,e,64,1)}return Sa=new Gs(s),Sa}var hi=Math.PI*2,Ta={low:{px:1,shadow:0,bloom:!1},medium:{px:1.5,shadow:1024,bloom:!0},high:{px:2,shadow:2048,bloom:!0}},ci=new et,Nt=new Pe,Ca=new I;function yu(s,t){let e;try{e=new us({canvas:s,antialias:t.quality!=="low",powerPreference:"high-performance"})}catch{e=new us({canvas:s,antialias:!1})}e.toneMapping=Zs,e.toneMappingExposure=1,e.outputColorSpace=rn;let n={renderer:e,composer:null,bloom:null,q:Ta[t.quality]||Ta.high,settings:t,w:1,h:1};return e.shadowMap.enabled=n.q.shadow>0,e.shadowMap.type=wl,n.setQuality=i=>{n.q=Ta[i.quality]||Ta.high,n.settings=i,e.shadowMap.enabled=n.q.shadow>0,e.shadowMap.needsUpdate=!0,n.resize(n.w,n.h)},n.resize=(i,r)=>{n.w=i,n.h=r;let a=Math.min(n.q.px,typeof window<"u"&&window.devicePixelRatio||1);e.setPixelRatio(a),e.setSize(i,r,!1),n.composer&&(n.composer.setPixelRatio(a),n.composer.setSize(i,r))},n.render=(i,r)=>{let a=n.q.bloom&&n.settings.bloom!==!1;if(a&&!n.composer&&!n.bloomFailed)try{n.composer=new _a(e),n.renderPass=new ya(i,r),n.composer.addPass(n.renderPass),n.bloom=new ms(new st(n.w,n.h),.7,.5,.8),n.composer.addPass(n.bloom),n.composer.addPass(new Ma),n.resize(n.w,n.h)}catch{n.bloomFailed=!0,n.composer=null}if(a&&n.composer){n.renderPass.scene=i,n.renderPass.camera=r;try{if(!n.bloomChecked){n.bloomChecked=!0;let o=e.getContext(),l=new Uint8Array(4),h=[[.5,.5],[.3,.4],[.7,.6],[.5,.25],[.5,.75]],c=()=>{let d=0;for(let[g,v]of h)o.readPixels(Math.floor(o.drawingBufferWidth*g),Math.floor(o.drawingBufferHeight*v),1,1,o.RGBA,o.UNSIGNED_BYTE,l),d+=l[0]+l[1]+l[2];return d};e.render(i,r);let u=c();n.composer.render();let f=c();u>30&&f<u*.25&&(n.bloomFailed=!0,n.composer=null,e.render(i,r));return}n.composer.render();return}catch{n.bloomFailed=!0,n.composer=null}}e.render(i,r)},n}var rx=`attribute float size; attribute vec4 pcol; varying vec4 vC; uniform float uScale;
void main(){ vC = pcol; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,ax=`varying vec4 vC; uniform float uSoft; uniform float uA;
void main(){ float d = length(gl_PointCoord - 0.5); float a = uSoft > 0.5 ? smoothstep(0.5, 0.0, d) : smoothstep(0.5, 0.3, d); if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb, vC.a * a * uA); }`,gs=class{constructor(t,e,n,i=1){this.n=t,this.i=0,this.floor=.02,this.d=new Float32Array(t*14);let r=new me;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),r.setAttribute("position",new le(this.pos,3).setUsage(pa)),r.setAttribute("pcol",new le(this.col,4).setUsage(pa)),r.setAttribute("size",new le(this.size,1).setUsage(pa)),this.mat=new de({vertexShader:rx,fragmentShader:ax,transparent:!0,depthWrite:!1,blending:e?Sn:Qn,uniforms:{uScale:{value:400},uSoft:{value:e||n?1:0},uA:{value:i}}}),this.points=new ta(r,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geo=r}emit(t,e,n,i,r,a,o,l,h,c=0,u=0){let f=this.i*14;this.i=(this.i+1)%this.n;let d=typeof o=="number"?ci.setHex(o):o,g=this.d;g[f]=t,g[f+1]=e,g[f+2]=n,g[f+3]=i,g[f+4]=r,g[f+5]=a,g[f+6]=d.r,g[f+7]=d.g,g[f+8]=d.b,g[f+9]=l,g[f+10]=h,g[f+11]=h,g[f+12]=c,g[f+13]=u}burst(t,e,n,i,r,a,o,l,h={}){for(let c=0;c<i;c++){let u=Math.random()*hi,f=h.flat?.15+Math.random()*.4:Math.random()*2-1,d=a*(.4+Math.random()*.6),g=Math.sqrt(1-f*f);this.emit(t+(Math.random()-.5)*(h.spread||0),e,n+(Math.random()-.5)*(h.spread||0),Math.cos(u)*g*d+(h.vx||0),Math.abs(f)*d*(h.up??1)+(h.lift||0),Math.sin(u)*g*d+(h.vz||0),Array.isArray(r)?r[Math.random()*r.length|0]:r,o*(.6+Math.random()*.8),l*(.6+Math.random()*.6),h.grav??6,h.drag??2)}}update(t){let e=this.d,n=this.pos,i=this.col,r=this.size,a=this.floor;for(let o=0;o<this.n;o++){let l=o*14;if(e[l+10]<=0){r[o]=0;continue}e[l+10]-=t;let h=Math.max(0,1-e[l+13]*t);e[l+3]*=h,e[l+5]*=h,e[l+4]=e[l+4]*h-e[l+12]*t,e[l]+=e[l+3]*t,e[l+1]+=e[l+4]*t,e[l+2]+=e[l+5]*t,e[l+1]<a&&e[l+12]>0&&(e[l+1]=a,e[l+4]*=-.3);let c=Math.max(0,e[l+10]/e[l+11]);n[o*3]=e[l],n[o*3+1]=e[l+1],n[o*3+2]=e[l+2],i[o*4]=e[l+6],i[o*4+1]=e[l+7],i[o*4+2]=e[l+8],i[o*4+3]=Math.min(1,c*1.6),r[o]=e[l+9]*(.35+.65*c)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.pcol.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0}clear(){for(let t=0;t<this.n;t++)this.d[t*14+10]=0}},Ze=class{constructor(t,e){this.parent=t,this.make=e,this.live=new Map,this.free=[]}get(t){let e=this.live.get(t);return e?e.fresh=!1:(e=this.free.pop()||this.make(),e.obj.visible=!0,e.obj.parent||this.parent.add(e.obj),e.fresh=!0,this.live.set(t,e)),e.seen=!0,e}sweep(){for(let[t,e]of this.live)e.seen?e.seen=!1:(e.obj.visible=!1,this.live.delete(t),this.free.push(e))}},ox="varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",lx=`uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uSun; uniform vec3 uSunCol; uniform float uSat; uniform float uT; varying vec3 vP;
float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898, 78.233, 45.164))) * 43758.5453); }
void main(){
  float y = clamp(vP.y, -0.2, 1.0);
  vec3 c = mix(uLow, uTop, smoothstep(-0.02, 0.45, y));
  float sd = max(0.0, dot(vP, normalize(uSun)));
  c += uSunCol * (pow(sd, 400.0) * 3.0 + pow(sd, 16.0) * 0.45 + pow(sd, 3.0) * 0.12);
  // stars on the high sky
  vec3 q = floor(vP * 240.0); float s = h(q); float tw = 0.6 + 0.4 * sin(uT * 2.0 + s * 40.0);
  c += vec3(step(0.9965, s) * smoothstep(0.15, 0.6, y) * tw * 0.9);
  float l = dot(c, vec3(0.3, 0.59, 0.11)); c = mix(vec3(l) * vec3(0.9, 0.92, 1.0), c, uSat);
  gl_FragColor = vec4(c, 1.0);
}`;function Mu(s){let t=new de({vertexShader:ox,fragmentShader:lx,side:ke,depthWrite:!1,fog:!1,uniforms:{uTop:{value:new et(s.skyTop)},uLow:{value:new et(s.skyLow)},uSun:{value:new I(-.3,.06,-1)},uSunCol:{value:new et(s.sun)},uSat:Gn,uT:{value:0}}}),e=new dt(new kn(900,32,16),t);return e.renderOrder=-10,e.frustumCulled=!1,e}function bu(s,t,e=1){let i=[],r=[],a=[],o=new et(2761800),l=new et(4865372),h=new et(15263474),c=g=>{let v=Math.pow(Math.max(0,Math.cos(g- -Math.PI/2)),2),m=20+v*110*e;return m+=(Math.sin(g*7+t)*.5+Math.sin(g*17+t*2)*.3+Math.sin(g*41+t*3)*.2)*(18+v*45),Math.max(8,m)};for(let g=0;g<180;g++){let v=g/180*hi,m=(g+1)/180*hi,p=c(v),M=c(m),y=(w,T)=>[Math.cos(w)*s,T,Math.sin(w)*s],_=[[v,-30],[m,-30],[m,M],[v,-30],[m,M],[v,p]];for(let[w,T]of _){i.push(...y(w,T));let S=T<0?0:T,C=S>95?h:S>50?l.clone().lerp(h,(S-50)/90):o.clone().lerp(l,S/50);r.push(C.r,C.g,C.b),a.push(0)}}let u=new me;u.setAttribute("position",new Dt(i,3)),u.setAttribute("color",new Dt(r,3)),u.setAttribute("aEmis",new Dt(a,1)),u.computeVertexNormals();let f=new Qe({vertexColors:!0,fog:!1,side:pn});f.onBeforeCompile=g=>{g.uniforms.uSat=Gn,g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSat;`).replace("#include <dithering_fragment>",`{ float l = dot(gl_FragColor.rgb, vec3(0.3,0.59,0.11)); gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uSat); }
#include <dithering_fragment>`)},f.customProgramCacheKey=()=>"ridge";let d=new dt(u,f);return d.frustumCulled=!1,d}function Ii(s,t){return t.setHSL((s%1+1)%1,1,.55)}var Aa=40,vu=200,Ra=2,_u=2,Li=class{constructor(t,e,n,i,r={}){this.R=t,this.run=e,this.S=n,this.opts=r;let a=e.ch.pal;this.pal=a;let o=this.scene=new ks;o.fog=new Bs(a.fog,.0042),this.camera=new Be(62,1,.3,1500),this.sky=Mu(a),o.add(this.sky),this.ridge=bu(780,e.T.seed,e.ch.id==="mountain"?1.3:1),o.add(this.ridge),o.add(new Ys(new et(a.skyLow).lerp(new et(16777215),.65),new et(a.sand).multiplyScalar(.45),1));let l=this.sun=new Ci(new et(a.sun).lerp(new et(16777215),.55),1.5);l.position.set(-30,40,-60),o.add(l),o.add(l.target),this.fill=new Ci(15001855,1),o.add(this.fill),o.add(this.fill.target);let h=t.q.shadow;if(h){l.castShadow=!0,l.shadow.mapSize.set(h,h);let u=l.shadow.camera;u.left=-22,u.right=22,u.top=22,u.bottom=-22,u.near=1,u.far=160,l.shadow.bias=-5e-4,l.shadow.normalBias=.08}this.worldMat=Pi({roughness:.95}),this.groundMat=Pi({roughness:1}),this.keepMat=Pi({keep:!0,roughness:.45,metalness:.25});let c=new dt(new Xs(1400,32),new ca({color:new et(a.sand).multiplyScalar(.75)}));c.rotation.x=-Math.PI/2,c.position.y=-6,o.add(c),this.skirt=c,this.chunks=new Map,this.freeChunks=[],this.truck=Ea(this.keepMat,i),o.add(this.truck.root),this.props={};for(let u of e.ch.drive.props){let f=new an(kl(u,a),this.worldMat,320);f.count=0,f.castShadow=u!=="mesa"&&u!=="salt",f.receiveShadow=!1,f.frustumCulled=!1,o.add(f),this.props[u]=f}{let u=new be;u.cyl(.07,.09,1.3,6,2763825,0,.65,0),this.stakePost=new an(u.geo(),this.worldMat,120),this.stakePost.frustumCulled=!1,o.add(this.stakePost),this.stakeTop=St.map(f=>{let d=new an(new Bn(.16,.42,.16),re(f.hex),60);return d.frustumCulled=!1,o.add(d),d}),this.stakeHalo=St.map(f=>{let d=new an(new ge(1.4,1.4),re(f.hex,.7),60);return d.material.map=_n(),d.frustumCulled=!1,o.add(d),d})}this.orbs=St.map(u=>{let f=new an(new En(.42,1),re(new et(u.hex).lerp(new et(16777215),.35)),200),d=new an(new ge(2.8,2.8),Object.assign(re(u.hex,.9),{}),200);return d.material.map=_n(),d.material.needsUpdate=!0,f.count=d.count=0,f.frustumCulled=d.frustumCulled=!1,o.add(f,d),{core:f,halo:d}}),this.arches=new Ze(o,()=>{let u=new fe,f=3;for(let d=0;d<f;d++){let g=new dt(new Ti(7+1.5,.28,8,24,Math.PI/f),re(St[d].hex));g.rotation.z=d*Math.PI/f,u.add(g)}for(let d of[1,-1]){let g=new dt(new ri(.35,.5,2,8),this.worldMat);g.position.set(d*(7+1.5),0,0),u.add(g)}return{obj:u}}),this.weeds=new Ze(o,()=>{let u=Bl("fuzz",this.worldMat);u.mesh.scale.setScalar(2.2);let f=new fe;u.mesh.position.y=-1,f.add(u.mesh);let d=new dt(new ge(4,4),re(12109024,.5));return d.material.map=_n(),f.add(d),{obj:f,halo:d}}),this.rigs=new Ze(o,()=>{let u=pu(this.worldMat);return{obj:u.root,t:u}}),this.glow=new gs(t.q.shadow?2600:1400,!0),this.dust=new gs(t.q.shadow?2200:1200,!1,!0,.4),this.glow.floor=this.dust.floor=-1e9,o.add(this.glow.points,this.dust.points),this.camPos=new I,this.camLook=new I,this.camInit=!1,this.t=0,this.flash=0,this.fov=62,Gn.value=r.title?1:.32}resize(t,e){this.camera.aspect=t/e;let n=e>t;this.fov=n?66:52,this.camera.fov=this.fov,this.camera.updateProjectionMatrix(),this.portrait=n,this.glow.mat.uniforms.uScale.value=this.dust.mat.uniforms.uScale.value=e*.55}chunk(t){let e=this.chunks.get(t);if(e)return e;let n=this.run.T,i=this.pal,r=t*Aa,a=r+Aa/2,o=Math.round((n.cx(a)-vu/2)/Ra)*Ra,l=vu/Ra+1,h=Aa/_u+1,c;if(this.freeChunks.length)e=this.freeChunks.pop(),c=e.mesh.geometry;else{c=new ge(1,1,l-1,h-1),c.deleteAttribute("uv"),c.setAttribute("color",new le(new Float32Array(l*h*3),3)),c.setAttribute("aEmis",new le(new Float32Array(l*h),1));let M=new dt(c,this.groundMat);M.receiveShadow=!0,M.frustumCulled=!1,e={mesh:M},this.scene.add(M)}let u=c.attributes.position.array,f=c.attributes.color.array,d=new et(i.sand),g=new et(i.rough),v=new et(i.rough).lerp(new et(i.rock),.35),m=new et(i.sand).lerp(new et(16777215),.25),p=new et;for(let M=0;M<h;M++){let y=r+(h-1-M)*_u,_=n.cx(y);for(let w=0;w<l;w++){let T=o+w*Ra,S=M*l+w,C=n.h(T,y);u[S*3]=T,u[S*3+1]=C,u[S*3+2]=-y;let U=Math.abs(T-_),x=Math.sin(T*.37+y*.11)*.5+Math.sin(T*.13-y*.29)*.5;if(p.copy(d).lerp(g,.25+x*.2),U<9){let E=1-Math.max(0,(U-7+1.5)/3.5);p.lerp(v,.55*E),Math.min(Math.abs(U-1.6),Math.abs(U-3.8))<.5&&p.multiplyScalar(.85);let H=n.feat(T,y);H>.6&&p.lerp(m,Math.min(.6,H*.15))}p.multiplyScalar(.92+Math.min(.14,Math.max(-.12,(C-n.roll(y))*.03))),f[S*3]=p.r,f[S*3+1]=p.g,f[S*3+2]=p.b}}return c.attributes.position.needsUpdate=!0,c.attributes.color.needsUpdate=!0,c.computeVertexNormals(),c.computeBoundingSphere(),e.mesh.visible=!0,e.ci=t,this.chunks.set(t,e),e}updateChunks(){let t=Math.floor(this.run.car.z/Aa),e=0;for(let n=t-1;n<=t+8;n++)if(!(n<0||this.chunks.has(n))){if(e>=(this.camInit?1:20)&&n>t+3)break;this.chunk(n),e++}for(let[n,i]of this.chunks)(n<t-1||n>t+9)&&(i.mesh.visible=!1,this.chunks.delete(n),this.freeChunks.push(i))}frame(t){let e=this.run,n=e.car,i=e.T,r=this.t+=t;this.updateChunks();let a=this.truck;a.root.position.set(n.x,n.y+(n.air,0),-n.z),a.root.rotation.order="YXZ",a.root.rotation.set(-n.pitch,Math.PI-n.yaw,-n.roll),a.body.position.y=n.susp*.6+.05+Math.sin(r*30)*Math.min(.02,e.speed*.001)*(e.T.onTrack(n.x,n.z)?.5:2);let o=e.fwdSpeed/.56;for(let w of a.wheels)w.m.rotation.x+=o*t,w.g.position.y=w.base+(n.air?-.25:Math.max(-.2,Math.min(.15,n.susp*.8))),w.front&&(w.g.rotation.y=-n.steer*.42);Ii(r*.12,a.underglow.material.color),a.underglow.material.opacity=n.boosting?1:.75;let l=e.speed;if(!n.air&&l>3){let w=e.T.onTrack(n.x,n.z)?.5:1.4,T=Math.min(4,l*.06*w*(this.R.q.shadow?1:.5)),S=n.x-Math.sin(n.yaw)*2.3,C=n.z-Math.cos(n.yaw)*2.3;for(let U=0;U<T;U++){let x=Math.random()<.5?1:-1,E=S+Math.cos(n.yaw)*x;this.dust.emit(E,n.y+.3,-C,(Math.random()-.5)*3-n.vx*.15,1+Math.random()*2,n.vz*.15+(Math.random()-.5)*2,new et(this.pal.sand).multiplyScalar(.9+Math.random()*.15),1.4+Math.random()*1.6,1.1,-1.5,1.6)}}if(n.boosting)for(let w=0;w<2;w++)this.glow.emit(n.x-Math.sin(n.yaw)*3,n.y+.8,-(n.z-Math.cos(n.yaw)*3),(Math.random()-.5)*2,Math.random(),(Math.random()-.5)*2,Ii(r*.12+Math.random()*.2,ci),1,.5,0,1);let h=Math.floor(n.z/100),c={};for(let w in this.props)c[w]=0;let u=[0,0,0],f=this.camera.quaternion;for(let w=h-1;w<=h+4;w++){if(w<0)continue;let T=i.seg(w);for(let S of T.props){let C=this.props[S.kind];!C||c[S.kind]>=320||(Nt.position.set(S.x,i.h(S.x,S.z)-.15,-S.z),Nt.rotation.set(0,S.rot,0),Nt.scale.setScalar(S.sc),Nt.updateMatrix(),C.setMatrixAt(c[S.kind]++,Nt.matrix))}for(let S of T.orbs){if(S.got||u[S.c]>=200)continue;let C=(S.air?S.y:i.h(S.x,S.z)+S.y)+Math.sin(r*3+S.z)*.15;Nt.position.set(S.x,C,-S.z),Nt.quaternion.identity(),Nt.rotation.set(r*1.5,r*2+S.z,0),Nt.scale.setScalar(S.air?1.25:1),Nt.updateMatrix(),this.orbs[S.c].core.setMatrixAt(u[S.c],Nt.matrix),Nt.quaternion.copy(f),Nt.scale.setScalar((S.air?1.4:1)*(1+Math.sin(r*5+S.x)*.1)),Nt.updateMatrix(),this.orbs[S.c].halo.setMatrixAt(u[S.c]++,Nt.matrix)}if(T.arch){let S=this.arches.get("a"+w),C=T.arch.z,U=i.cx(C);S.obj.position.set(U,i.roll(C)+.6,-C),S.obj.rotation.y=Math.atan(i.dcx(C)),S.obj.children.forEach((x,E)=>{E<3&&(x.material.opacity=T.arch.passed?.35:.8+Math.sin(r*6+E)*.2)})}for(let S of T.weeds){if(!S.alive||!S.y)continue;let C=this.weeds.get(S);C.obj.position.set(S.x,S.y,-S.z),C.obj.children[0].rotation.set(r*4,r*3,r*5),C.halo.quaternion.copy(f),C.halo.material.opacity=.3+Math.random()*.3,Math.random()<.3&&this.glow.emit(S.x+(Math.random()-.5)*2,S.y+(Math.random()-.5)*2,-S.z,0,0,0,13161727,.6,.2)}for(let S of T.rigs){if(!S.alive||!S.y)continue;let C=this.rigs.get(S);C.obj.position.set(S.x,S.y,-S.z),C.obj.rotation.set(0,Math.PI-S.yaw,0);for(let U of C.t.wheels)U.m.rotation.x+=S.v/.56*t;Math.random()<.4&&this.dust.emit(S.x+(Math.random()-.5)*2,S.y+.3,-S.z+2.5,(Math.random()-.5)*2,1.5,3,10132642,1.6,.9,-1,1.5)}for(let S of T.storms)if(Math.random()<.9){let C=S.z+Math.random()*S.L,U=i.cx(C)+(Math.random()-.5)*50;this.dust.emit(U,i.h(U,C)+Math.random()*4,-C,6+Math.random()*4,.2,(Math.random()-.5)*2,new et(11843780).multiplyScalar(.85+Math.random()*.2),5+Math.random()*5,2.2,0,.2)}}{let w=0,T=[0,0,0],S=Math.floor((n.z-20)/16)*16;for(let C=S;C<n.z+300&&w<120;C+=16){if(C<8)continue;let U=i.cx(C),x=Math.floor(C/16)%3;for(let E of[-1,1]){let N=U+E*(7+1.6),H=i.h(N,C);Nt.position.set(N,H,-C),Nt.rotation.set(0,0,0),Nt.scale.setScalar(1),Nt.updateMatrix(),this.stakePost.setMatrixAt(w++,Nt.matrix),T[x]<60&&(Nt.position.y=H+1.45,Nt.updateMatrix(),this.stakeTop[x].setMatrixAt(T[x],Nt.matrix),Nt.quaternion.copy(f),Nt.updateMatrix(),this.stakeHalo[x].setMatrixAt(T[x]++,Nt.matrix))}}this.stakePost.count=w,this.stakePost.instanceMatrix.needsUpdate=!0;for(let C=0;C<3;C++)this.stakeTop[C].count=this.stakeHalo[C].count=T[C],this.stakeTop[C].instanceMatrix.needsUpdate=this.stakeHalo[C].instanceMatrix.needsUpdate=!0}this.arches.sweep(),this.weeds.sweep(),this.rigs.sweep();for(let w in this.props)this.props[w].count=c[w],this.props[w].instanceMatrix.needsUpdate=!0;for(let w=0;w<3;w++){let T=this.orbs[w];T.core.count=T.halo.count=u[w],T.core.instanceMatrix.needsUpdate=T.halo.instanceMatrix.needsUpdate=!0}for(let w of e.events)if(w.type==="orb")this.glow.burst(w.x,w.y,-w.z,w.air?26:14,[St[w.c].hex,16777215],w.air?9:6,1.1,.6,{grav:0,drag:3});else if(w.type==="land")this.dust.burst(n.x,n.y+.3,-n.z,w.hard?40:26,[this.pal.sand,this.pal.rough],9,3,1.2,{flat:!0,grav:-1,drag:2}),w.hard||this.glow.burst(n.x,n.y+.5,-n.z,24,[St[0].hex,St[1].hex,St[2].hex],8,1,.6,{flat:!0,grav:0,drag:2.5});else if(w.type==="crash")this.dust.burst(n.x,n.y+.6,-n.z,30,[this.pal.rock,this.pal.sand],8,2.4,1,{grav:4}),this.glow.burst(n.x,n.y+1,-n.z,16,16765066,10,.6,.4,{grav:8});else if(w.type==="rig")this.glow.burst(w.x,w.y+1.5,-w.z,70,[St[0].hex,St[1].hex,St[2].hex,16777215],14,1.6,1,{grav:3,drag:1.5}),this.dust.burst(w.x,w.y+1,-w.z,30,10132642,8,3,1.2,{grav:-1}),this.flash=.4;else if(w.type==="fuzz")this.glow.burst(w.x,w.y,-w.z,40,[13161727,9080470,16777215],10,1,.6,{grav:0});else if(w.type==="arch"){let T=w.z,S=i.cx(T);this.glow.burst(S,i.roll(T)+5,-T,60,[St[0].hex,St[1].hex,St[2].hex],12,1.2,.9,{grav:2,spread:10})}else w.type==="finish"&&(this.glow.burst(n.x,n.y+3,-n.z-10,120,[St[0].hex,St[1].hex,St[2].hex,16777215],18,1.6,1.6,{grav:3,spread:6}),this.flash=.6);if(this.glow.update(t),this.dust.update(t),!this.opts.title){let w=Math.min(1,.32+e.got/140*.6+(e.done?.5:0));Gn.value+=(w-Gn.value)*Math.min(1,t*1.5)}let d=Math.sin(n.yaw),g=Math.cos(n.yaw),v=this.portrait?10.5:9,m=this.portrait?5:4.2,p=(this.opts.title,0);Ca.set(n.x-d*v,Math.max(n.y+m,i.h(n.x-d*v,n.z-g*v)+2.2),-(n.z-g*v));let M=new I(n.x+d*14,n.y+1.2+p,-(n.z+g*14));this.camInit||(this.camPos.copy(Ca),this.camLook.copy(M),this.camInit=!0),this.camPos.lerp(Ca,Math.min(1,t*6)),this.camLook.lerp(M,Math.min(1,t*8));let y=n.shake*.35;this.camera.position.copy(this.camPos).add(new I((Math.random()-.5)*y,(Math.random()-.5)*y,0)),this.camera.lookAt(this.camLook);let _=this.fov+Math.min(10,l*.18)+(n.boosting?6:0);this.camera.fov+=(_-this.camera.fov)*Math.min(1,t*3),this.camera.updateProjectionMatrix(),this.sun.position.set(n.x-40,n.y+60,-n.z-60),this.sun.target.position.set(n.x,n.y,-n.z-8),this.fill.position.set(n.x+20,n.y+30,-n.z+40),this.fill.target.position.set(n.x,n.y,-n.z),this.sky.position.copy(this.camera.position),this.ridge.position.set(n.x,-10+i.roll(n.z)*.3,-n.z),this.skirt.position.set(n.x,i.roll(n.z)-7,-n.z),this.sky.material.uniforms.uT.value=r,this.R.bloom&&(this.R.bloom.strength=.65+this.flash*1.2),this.flash=Math.max(0,this.flash-t*1.5),this.R.render(this.scene,this.camera)}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose()})}},wu="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";function cx(s){return new de({transparent:!0,depthWrite:!1,uniforms:{uP:{value:0},uCol:{value:new et(s)},uA:{value:1}},vertexShader:wu,fragmentShader:`uniform float uP; uniform vec3 uCol; uniform float uA; varying vec2 vUv;
void main(){ float d = length(vUv - 0.5) * 2.0; if (d > 1.0) discard;
  float rim = smoothstep(0.88, 0.96, d) * (1.0 - smoothstep(0.98, 1.0, d));
  float fill = step(d, uP) * 0.3;
  gl_FragColor = vec4(uCol * 1.5, (rim * 0.95 + fill + 0.08) * uA); }`})}function hx(s){return new de({transparent:!0,depthWrite:!1,uniforms:{uP:{value:0},uCol:{value:new et(s)},uA:{value:1}},vertexShader:wu,fragmentShader:`uniform float uP; uniform vec3 uCol; uniform float uA; varying vec2 vUv;
void main(){ float e = smoothstep(0.0, 0.06, vUv.y) * smoothstep(1.0, 0.94, vUv.y);
  float edge = 1.0 - smoothstep(0.03, 0.09, min(vUv.y, 1.0 - vUv.y));
  float fill = step(vUv.x, uP) * 0.3;
  gl_FragColor = vec4(uCol * 1.5, (edge * 0.9 + fill + 0.08) * e * uA); }`})}var Pa=class{constructor(t,e,n,i){this.R=t,this.st=e,this.S=n;let r=this.pal=e.ch.pal,a=this.scene=new ks;a.fog=new Bs(r.fog,.006),this.camera=new Be(50,1,.5,1500),this.sky=Mu(r),a.add(this.sky),a.add(bu(700,e.ch.n*13,e.ch.id==="mountain"?1.3:1)),a.add(new Ys(new et(r.skyLow).lerp(new et(16777215),.65),new et(r.sand).multiplyScalar(.45),1));let o=this.sun=new Ci(new et(r.sun).lerp(new et(16777215),.55),1.5);o.position.set(-18,30,-26),a.add(o),a.add(o.target);let l=t.q.shadow;if(l){o.castShadow=!0,o.shadow.mapSize.set(l,l);let c=o.shadow.camera;c.left=-30,c.right=30,c.top=30,c.bottom=-30,c.near=1,c.far=120,o.shadow.bias=-5e-4,o.shadow.normalBias=.06}let h=new Ci(15001855,.55);h.position.set(10,25,30),a.add(h),this.worldMat=Pi({roughness:.95}),this.keepMat=Pi({keep:!0,roughness:.5}),this.foeMat=Pi({roughness:.55,metalness:.3}),this.buildField(),this.tony=du(this.keepMat),a.add(this.tony.root),this.ring=new dt(new Tn(.62,.8,40),re(16777215,.6)),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.06,a.add(this.ring),this.aimLine=new dt(new ge(1,.14),re(16777215,.35)),this.aimLine.rotation.x=-Math.PI/2,this.aimLine.position.y=.07,a.add(this.aimLine),this.truck=Ea(this.keepMat,i),a.add(this.truck.root),this.parked={x:jt+5,z:-6,yaw:-Math.PI/2-.4},this.foePools={};for(let c of Object.keys(Wn))this.foePools[c]=new Ze(a,()=>{let u=Bl(c,this.foeMat),f=new fe;f.add(u.mesh);let d=new dt(new En(c==="lug"?.4:.22,1),re(16777215));d.position.set(c==="rusher"?0:.2,u.coreY,0),f.add(d);let g=new dt(new ge(1.6,1.6),re(16777215,.8));g.material.map=_n(),g.position.copy(d.position),f.add(g);let v=new dt(new Tn(.55,.75,28),re(16777215,.7));return v.rotation.x=-Math.PI/2,v.position.y=.05,v.scale.setScalar(Wn[c].r/.5),f.add(v),{obj:f,mesh:u.mesh,core:d,halo:g,pad:v,h:u.h}});this.arrows=new Ze(a,()=>{let c=new fe,u=new dt(new ri(.04,.04,1.1,5),new Qe({color:14201978}));u.rotation.x=Math.PI/2,c.add(u);let f=new dt(new kn(.17,10,8),re(16777215));f.position.z=.6,f.scale.set(1,1,.6),c.add(f);let d=new dt(new ge(1.4,1.4),re(16777215,.8));return d.material.map=_n(),d.position.z=.55,c.add(d),{obj:c,head:f,glow:d}}),this.boltPool=new Ze(a,()=>{let c=new fe,u=new dt(new En(.32,0),re(14082303));c.add(u);let f=new dt(new ge(1.6,1.6),re(10466559,.7));return f.material.map=_n(),c.add(f),{obj:c,m:u,h:f}}),this.bolaPool=new Ze(a,()=>{let c=new be;return c.glow(.8,()=>{c.sph(.14,16765503,.3,0,0),c.sph(.14,15087942,-.15,0,.26),c.sph(.14,2792847,-.15,0,-.26)}),c.cyl(.015,.015,.6,4,16777215,0,0,0,0,0,Math.PI/2),{obj:new dt(c.geo(),this.keepMat)}}),this.pickPool=new Ze(a,()=>{let c=new fe,u=new dt(new oa(.3,0),re(16773808));c.add(u);let f=new dt(new ge(1.6,1.6),re(16767104,.7));return f.material.map=_n(),c.add(f),{obj:c,m:u,h:f}}),this.gatePool=new Ze(a,()=>({obj:new dt(new Ti(1.4,.12,8,32),re(12109024,.8))})),this.circles=new Ze(a,()=>{let c=new dt(new ge(2,2),cx(16730682));return c.rotation.x=-Math.PI/2,c.position.y=.08,{obj:c}}),this.lines=new Ze(a,()=>{let c=new dt(new ge(1,1),hx(16730682));return c.rotation.x=-Math.PI/2,c.position.y=.08,{obj:c}}),this.rings=new Ze(a,()=>{let c=new dt(new Tn(.9,1,64),re(16777215,.8));return c.rotation.x=-Math.PI/2,c.position.y=.1,{obj:c}}),this.beam=new dt(new ge(1,1.4),re(14082303,.9)),this.beam.rotation.x=-Math.PI/2,this.beam.visible=!1,a.add(this.beam),this.bossObj=null,this.glow=new gs(t.q.shadow?3200:1600,!0),this.dust=new gs(1200,!1,!0,.55),a.add(this.glow.points,this.dust.points),this.t=0,this.shake=0,this.flash=0,this.camInit=!1,this.camPos=new I,this.camLook=new I,Gn.value=e.colour}buildField(){let t=this.pal,e=this.scene,n=this.st.ch;new Xs(120,96,0,hi).dispose();let r=60,a=96,o=[],l=[],h=[],c=[],u=new et(t.sand),f=new et(t.rough),d=new et(t.rough).lerp(new et(t.rock),.3),g=new et,v=E=>E===0?0:Math.pow(E/r,1.7)*140,m=n.id==="shore"?.2:1,p=(E,N)=>{let H=Math.hypot(E,N);if(H<jt+1)return 0;let P=Math.min(1,(H-jt-1)/10);return m*(Math.min(14,Math.pow((H-jt-1)/30,1.4)*5)+(Math.sin(E*.21)*Math.cos(N*.17)+Math.sin(E*.07+N*.09))*P*1.6)};this.hAt=p;for(let E=0;E<=r;E++)for(let N=0;N<a;N++){let H=N/a*hi,P=v(E),G=Math.cos(H)*P,B=Math.sin(H)*P;o.push(G,p(G,B),B);let Z=Math.sin(G*.37+B*.11)*.5+Math.sin(G*.13-B*.29)*.5;g.copy(u).lerp(f,.25+Z*.2),P<jt&&(g.lerp(d,.42+Math.sin(P*1.3)*.05),Math.abs((P+2)%5-2.5)<.35&&P>3&&g.multiplyScalar(.9),P<3&&g.lerp(new et(t.rough),.4)),l.push(g.r,g.g,g.b),h.push(0)}for(let E=0;E<r;E++)for(let N=0;N<a;N++){let H=E*a+N,P=E*a+(N+1)%a,G=(E+1)*a+N,B=(E+1)*a+(N+1)%a;c.push(H,P,G,P,B,G)}let M=new me;M.setAttribute("position",new Dt(o,3)),M.setAttribute("color",new Dt(l,3)),M.setAttribute("aEmis",new Dt(h,1)),M.setIndex(c),M.computeVertexNormals();let y=new dt(M,this.worldMat);y.receiveShadow=!0,e.add(y),this.rim=new dt(new Tn(jt-.05,jt+.35,128),re(16777215,.85)),this.rim.rotation.x=-Math.PI/2,this.rim.position.y=.05,e.add(this.rim);{let E=new an(new be().lowsph(.32,16777215).geo(),this.worldMat,400),N=new et(t.rock).lerp(new et(14208180),.5),H=0,P=7,G=()=>(P=P*16807%2147483647,P/2147483647);for(let B=0;B<400;B++){let Z=G()*hi,$=B<90?jt+1.1+G()*.5:2+G()*(jt-3);if(B>=90&&G()<.7)continue;Nt.position.set(Math.cos(Z)*$,.02,Math.sin(Z)*$),Nt.rotation.set(G()*3,G()*3,0);let J=B<90?.9+G()*.7:.25+G()*.35;Nt.scale.set(J,J*.55,J),Nt.updateMatrix(),E.setMatrixAt(H,Nt.matrix),E.setColorAt(H++,N.clone().multiplyScalar(.75+G()*.35))}E.count=H,E.receiveShadow=!0,e.add(E)}this.rim2=new dt(new Tn(jt+.6,jt+.75,128),re(16777215,.4)),this.rim2.rotation.x=-Math.PI/2,this.rim2.position.y=.05,e.add(this.rim2);let _=n.drive.props,w=n.n*77,T=()=>(w=w*16807%2147483647,w/2147483647);for(let E of _){let N=E==="turbine"||E==="mesa",H=N?6:E==="salt"?30:22,P=new an(kl(E,t),this.worldMat,H);P.castShadow=!N;let G=0;for(let B=0;B<H;B++){let Z=T()*hi,$=N?70+T()*50:jt+4+T()*40;if(!N&&Math.sin(Z)<-.5&&$<44&&Math.abs(Math.cos(Z))<.6||!N&&Math.cos(Z)>.6&&Math.sin(Z)<0&&$<jt+12)continue;let J=Math.cos(Z)*$,nt=Math.sin(Z)*$;Nt.position.set(J,p(J,nt)-.1,nt),Nt.rotation.set(0,T()*hi,0),Nt.scale.setScalar(.7+T()*.6),Nt.updateMatrix(),P.setMatrixAt(G++,Nt.matrix)}P.count=G,e.add(P)}if(n.id==="shore"){let E=new dt(new Tn(jt+9,420,64,1,-Math.PI*.62,Math.PI*.75),new fs({color:5933724,roughness:.12,metalness:.5}));E.rotation.x=-Math.PI/2,E.position.y=.9,e.add(E)}let S=gu(),C=new an(S,this.worldMat,5);[[-9,-31,1,.3],[-2,-35,1.15,0],[6,-32,.95,-.3],[13,-36,.85,-.5],[-15,-36,.8,.5]].forEach(([E,N,H,P],G)=>{Nt.position.set(E,p(E,N)-.1,N),Nt.rotation.set(0,P,0),Nt.scale.setScalar(H),Nt.updateMatrix(),C.setMatrixAt(G,Nt.matrix)}),C.castShadow=!0,e.add(C);let x=new dt(xu(),this.worldMat);x.position.set(2,p(2,-27),-27),x.castShadow=!0,e.add(x),this.fires=[];for(let[E,N]of[[2,-27],[-9,-28.5],[6,-29.5]]){let H=new dt(new ge(3,3),re(16751162,0));H.material.map=_n(),H.position.set(E,p(E,N)+1,N),e.add(H),this.fires.push(H)}}resize(t,e){this.camera.aspect=t/e,this.portrait=e>t,this.camera.fov=this.portrait?54:44,this.camera.updateProjectionMatrix(),this.glow.mat.uniforms.uScale.value=this.dust.mat.uniforms.uScale.value=e*.5}foeColour(t){return t.core>=0?St[t.core].hex:12109024}frame(t){let e=this.st,n=e.p,i=this.t+=t,r=this.camera.quaternion,a=this.tony;a.root.position.set(n.x,0,n.z),a.root.rotation.y=n.face-Math.PI/2;let o=n.walk,l=n.moving;a.legs[0].rotation.z=Math.sin(o)*.6*l,a.legs[1].rotation.z=-Math.sin(o)*.6*l,a.arms[0].rotation.z=-Math.sin(o)*.4*l,a.body.position.y=Math.abs(Math.sin(o))*.06*l,a.arms[1].rotation.z=n.shootT>0||e.input.fire?Math.PI/2-.05:Math.sin(o)*.4*l,a.arms[1].rotation.x=0,a.root.visible=!(n.inv>0&&n.hurtT>0&&Math.floor(i*30)%2);let h=St[n.col].hex;this.ring.position.set(n.x,.06,n.z),this.ring.material.color.setHex(h),this.aimLine.position.set(n.x+n.aimX*2.2,.07,n.z+n.aimZ*2.2),this.aimLine.scale.set(3.2,1,1),this.aimLine.rotation.z=-Math.atan2(n.aimZ,n.aimX),this.aimLine.material.color.setHex(h),this.rim.material.color.copy(Ii(i*.05,ci)),this.rim2.material.color.copy(Ii(i*.05+.33,ci));let c=this.truck,u=e.truck;if(u){c.root.position.set(u.x,0,u.z),c.root.rotation.set(0,Math.atan2(u.ax,u.az),0);for(let _ of c.wheels)_.m.rotation.x+=u.sp/.56*t;Math.random()<.9&&this.dust.emit(u.x-u.ax*3,.4,u.z-u.az*3,(Math.random()-.5)*4,2,(Math.random()-.5)*4,this.pal.sand,2.5,1,-1,1.5),this.glow.emit(u.x-u.ax*2.5,.6,u.z-u.az*2.5,0,.5,0,Ii(i*.5,ci),1.4,.5,0,1)}else c.root.position.set(this.parked.x,this.hAt(this.parked.x,this.parked.z),this.parked.z),c.root.rotation.set(0,this.parked.yaw,0);Ii(i*.12,c.underglow.material.color);for(let _ of e.foes){let w=this.foePools[_.type].get(_),T=Math.min(1,_.age/.4);w.obj.position.set(_.x,(1-T)*-1.5+(_.type==="fuzz"?Math.abs(Math.sin(i*8+_.id*9))*.35:0)+(_.type==="zapper"?Math.sin(i*3+_.id*5)*.15:0),_.z),w.obj.rotation.y=_.face-Math.PI/2;let S=_.tied>0;w.mesh.rotation.z=_.wind>0?-.25:S?Math.sin(i*20)*.05:Math.sin(i*10+_.id*7)*.08,w.mesh.rotation.x=_.type==="fuzz"?i*6:0;let C=_.hitT>0?1.12:1;if(w.mesh.scale.setScalar(C),w.core.visible=w.halo.visible=_.core>=0,_.core>=0){let U=St[_.core].hex;w.core.material.color.setHex(U),w.halo.material.color.setHex(U),w.halo.quaternion.copy(r),w.halo.quaternion.premultiply(new je().setFromEuler(new He(0,-(_.face-Math.PI/2),0))),w.halo.material.opacity=.6+Math.sin(i*8)*.2}w.pad.material.color.setHex(S?16765503:this.foeColour(_)),w.pad.material.opacity=S?.9:_.core>=0?.75:.35,Math.random()<.06&&this.glow.emit(_.x+(Math.random()-.5),.5+Math.random()*w.h,_.z+(Math.random()-.5),0,.5,0,13161727,.5,.25)}for(let _ in this.foePools)this.foePools[_].sweep();this.drawBoss(t);for(let _ of e.shots){let w=this.arrows.get(_);w.obj.position.set(_.x,1.25,_.z),w.obj.rotation.set(0,Math.atan2(_.vx,_.vz),0);let T=St[_.col].hex;w.head.material.color.setHex(T),w.glow.material.color.setHex(T),w.glow.quaternion.copy(r),w.glow.quaternion.premultiply(new je().setFromEuler(new He(0,-Math.atan2(_.vx,_.vz),0))),Math.random()<.7&&this.glow.emit(_.x,1.25,_.z,0,0,0,T,.6,.18)}this.arrows.sweep();for(let _ of e.bolts){let w=this.boltPool.get(_);w.obj.position.set(_.x,1.1,_.z),w.m.rotation.set(i*9,i*7,0),w.h.quaternion.copy(r),w.h.material.opacity=.5+Math.random()*.4}this.boltPool.sweep();for(let _ of e.bolas){let w=this.bolaPool.get(_);w.obj.position.set(_.x,_.y,_.z),w.obj.rotation.y=i*18}this.bolaPool.sweep();for(let _ of e.pickups){let w=this.pickPool.get(_);w.obj.position.set(_.x,.8+Math.sin(i*4+_.x)*.15,_.z),w.m.rotation.y=i*3,w.h.quaternion.copy(r)}if(this.pickPool.sweep(),e.queue.length&&e.state==="fight")for(let _ of e.gates){let w=this.gatePool.get(_);w.obj.position.set(_.x,1.4,_.z),w.obj.rotation.set(0,-_.a+Math.PI/2,0),w.obj.material.opacity=.5+Math.random()*.4,Math.random()<.3&&this.glow.emit(_.x+(Math.random()-.5)*2.4,.3+Math.random()*2.6,_.z,0,.6,0,13161727,.7,.4)}this.gatePool.sweep();for(let _ of e.fx){let w=_.t/_.T;if(_.type==="bind"||_.type==="slam"||_.type==="burst"){let T=this.rings.get(_);T.obj.position.set(_.x,.1,_.z);let S=_.type==="burst"?_.r*w:_.r*(.6+w*.4);T.obj.scale.setScalar(Math.max(.01,S)),T.obj.material.color.copy(_.type==="bind"?ci.setHex(16765503):_.type==="slam"?ci.setHex(13161727):Ii(w*1.5,ci)),T.obj.material.opacity=(1-w)*.9}}this.rings.sweep();let f=e.boss;if(f&&f.tele&&f.state!=="dead")if(f.tele.r){let _=this.circles.get("c");_.obj.position.set(f.tele.x,.08,f.tele.z),_.obj.scale.setScalar(f.tele.r),_.obj.material.uniforms.uP.value=1-f.st/1.1}else{let _=this.lines.get("l"),w=jt*2;_.obj.position.set(f.tele.x+f.tele.ax*w/2,.08,f.tele.z+f.tele.az*w/2),_.obj.scale.set(w,f.r*2,1),_.obj.rotation.z=-Math.atan2(f.tele.az,f.tele.ax),_.obj.material.uniforms.uP.value=1-f.st/.9}for(let _ of e.foes)if(_.type==="lug"&&_.wind>0){let w=this.circles.get(_);w.obj.position.set(_.x,.08,_.z),w.obj.scale.setScalar(Wn.lug.reach),w.obj.material.uniforms.uP.value=1-_.wind/.85}if(this.circles.sweep(),this.lines.sweep(),f&&f.beam&&f.state!=="dead"){let _=f.beam,w=jt*2.2;if(this.beam.visible=!0,this.beam.position.set(f.x+Math.cos(_.a)*w/2,1,f.z+Math.sin(_.a)*w/2),this.beam.scale.set(w,_.t<_.warm?.4:1.3,1),this.beam.rotation.z=-_.a,this.beam.material.opacity=_.t<_.warm?.3+Math.random()*.2:.8+Math.random()*.2,_.t>_.warm)for(let T=0;T<3;T++){let S=Math.random()*w;this.glow.emit(f.x+Math.cos(_.a)*S,1,f.z+Math.sin(_.a)*S,0,2,0,14082303,.8,.3)}}else this.beam.visible=!1;for(let _ of e.events)if(_.type==="kill"){let w=[St[0].hex,St[1].hex,St[2].hex,16777215];this.glow.burst(_.x,1,_.z,_.foe==="lug"?60:24,w,_.foe==="lug"?10:7,1,.7,{grav:4}),this.dust.burst(_.x,.5,_.z,6,10132642,3,1.5,.7,{grav:-1})}else _.type==="coreBreak"?this.glow.burst(_.x,1.2,_.z,30,[St[_.c].hex,16777215],9,1.2,.5,{grav:0,drag:3}):_.type==="hit"&&_.k>1.5?this.glow.burst(_.x,1.2,_.z,8,St[_.c]?St[_.c].hex:16777215,5,.8,.3):_.type==="hurt"?(this.shake=Math.max(this.shake,.35),this.glow.burst(n.x,1.2,n.z,10,16738906,5,.8,.3)):_.type==="slam"||_.type==="thud"?(this.shake=Math.max(this.shake,.5),this.dust.burst(_.x,.3,_.z,26,[this.pal.sand,this.pal.rough],8,2.6,1,{flat:!0,grav:-.5})):_.type==="burst"?(this.flash=1,this.shake=.5,this.glow.burst(n.x,1,n.z,160,[St[0].hex,St[1].hex,St[2].hex,16777215],22,1.6,1,{flat:!0,grav:0,drag:1.5})):_.type==="bind"?this.glow.burst(_.x,.6,_.z,26,[16765503,15087942,2792847],6,.9,.6,{flat:!0,grav:0}):_.type==="heal"?this.glow.burst(n.x,1.2,n.z,14,16773808,4,.8,.6,{grav:-2}):_.type==="truckHit"?(this.shake=.6,this.flash=.4):_.type==="bossDown"?(this.flash=1.2,this.shake=1,f&&this.glow.burst(f.x,3,f.z,300,[St[0].hex,St[1].hex,St[2].hex,16777215],20,2,1.8,{grav:3,spread:3})):_.type;Gn.value=e.colour;let d=e.won?Math.min(1,e.wonT/2):0;for(let _ of this.fires)_.material.opacity=d*(.7+Math.sin(i*9+_.position.x)*.2),_.quaternion.copy(r),d>0&&Math.random()<.3&&this.glow.emit(_.position.x+(Math.random()-.5),_.position.y,_.position.z,(Math.random()-.5)*.4,1.5,0,16752704,.6,1.2,-.5,.5);this.glow.update(t),this.dust.update(t);let g=this.portrait,v=n.x*.7,m=n.z*.66-(g?2.2:.5),p=new I(v,g?29:19,m+(g?17:13.5)),M=new I(v,0,m-(g?1.5:0));if(e.won){let _=Math.min(1,e.wonT/3);p.lerp(new I(0,11,8),_),M.lerp(new I(0,2,-30),_)}this.camInit||(this.camPos.copy(p),this.camLook.copy(M),this.camInit=!0),this.camPos.lerp(p,Math.min(1,t*(e.won?1.5:5))),this.camLook.lerp(M,Math.min(1,t*(e.won?1.5:6)));let y=this.shake*.4;this.camera.position.copy(this.camPos).add(Ca.set((Math.random()-.5)*y,(Math.random()-.5)*y,0)),this.camera.lookAt(this.camLook),this.shake=Math.max(0,this.shake-t*1.6),this.sky.position.copy(this.camera.position),this.sky.material.uniforms.uT.value=i,this.sun.target.position.set(n.x,0,n.z),this.sun.position.set(n.x-18,30,n.z-26),this.R.bloom&&(this.R.bloom.strength=.7+this.flash*1.1),this.flash=Math.max(0,this.flash-t*1.5),this.R.render(this.scene,this.camera)}drawBoss(t){let e=this.st.boss,n=this.t;if(!e){this.bossObj&&(this.scene.remove(this.bossObj.root),this.bossObj=null);return}if(!this.bossObj||this.bossObj.kind!==e.kind){this.bossObj&&this.scene.remove(this.bossObj.root);let l=mu(e.kind,this.foeMat);l.kind=e.kind;let h=new dt(new En(.75,1),re(16777215));h.position.set(e.kind==="hornet"?.2:e.kind==="mast"?0:.6,l.coreY,0),e.kind==="turbine"&&h.position.set(.75,l.coreY,0),e.kind==="hauler"&&h.position.set(1.5,l.coreY,.9),e.kind==="grader"&&h.position.set(-1.6,3.9,.7);let c=new dt(new ge(4,4),re(16777215,.8));c.material.map=_n(),c.position.copy(h.position),l.root.add(h,c),l.core=h,l.halo=c;let u=new dt(new Tn(e.r,e.r+.3,48),re(16777215,.8));u.rotation.x=-Math.PI/2,u.position.y=.06,this.scene.add(u),l.pad=u,this.scene.add(l.root),this.bossObj=l}let i=this.bossObj,r=e.state==="enter"?Math.max(0,e.st/1.6):0;i.root.position.set(e.x,(e.y||0)-r*(e.kind==="turbine"||e.kind==="mast"?12:0),e.z),(e.kind==="hauler"||e.kind==="grader"||e.kind==="hornet")&&(i.root.rotation.y=e.face-Math.PI/2);for(let l of i.spin)e.kind==="turbine"?l.rotation.x=e.spin:e.kind==="hornet"?l.rotation.y=n*30:l.rotation.y=e.spin*(l.position.y%8===0?1:-1);let a=St[e.core].hex;i.core.material.color.setHex(a),i.halo.material.color.setHex(a),i.halo.lookAt(this.camera.position),i.halo.material.opacity=.7+Math.sin(n*6)*.2,i.pad.position.set(e.x,.06,e.z),i.pad.material.color.setHex(e.stun>0?16765503:a),i.pad.material.opacity=e.state==="dead"?0:.8;let o=e.state==="dead";i.root.visible=!o||Math.floor(n*12)%2===0,o&&(i.root.position.y-=Math.min(1,(this.st.wonT||0)/2)*20),i.root.scale.setScalar(e.hitT>0?1.04:1),e.stun>0&&Math.random()<.4&&this.glow.emit(e.x+(Math.random()-.5)*2,2+Math.random()*2,e.z,0,1,0,16765503,.8,.4),Math.random()<.3&&this.glow.emit(e.x+(Math.random()-.5)*e.r*2,(e.y||0)+Math.random()*4,e.z+(Math.random()-.5)*e.r*2,0,.6,0,13161727,.7,.3)}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose()})}};var Vn=Math.PI*2,Ui=s=>{s=Math.max(0,s);let t=Math.floor(s/60),e=s-t*60;return`${t}:${e<10?"0":""}${e.toFixed(1)}`};var Ia=class{constructor(t,e){this.cv=t,this.x=t.getContext("2d"),this.input=e,this.W=1,this.H=1,this.dpr=1,this.pops=[],this.banner=null,this.safe={t:0,b:0,l:0,r:0},this.t=0}resize(t,e,n){this.W=t,this.H=e,this.dpr=n,this.cv.width=Math.round(t*n),this.cv.height=Math.round(e*n),this.cv.style.width=t+"px",this.cv.style.height=e+"px"}clear(){let t=this.x;t.setTransform(this.dpr,0,0,this.dpr,0,0),t.clearRect(0,0,this.W,this.H)}reset(){this.pops=[],this.banner=null,this.clear()}pop(t,e="#fff",n=!1,i=.36){this.pops.push({text:t,color:e,big:n,t:0,y:i}),this.pops.length>4&&this.pops.shift()}show(t,e="",n=2.2,i="#fff",r=""){this.banner={main:t,sub:e,T:n,t:0,color:i,small:r}}txt(t,e,n,i,r="#fff",a="center",o=800,l=!0){let h=this.x;h.font=`${o} ${i}px system-ui, -apple-system, Roboto, sans-serif`,h.textAlign=a,h.textBaseline="middle",l&&(h.fillStyle="rgba(8,6,20,0.65)",h.fillText(t,e+1.5,n+2)),h.fillStyle=r,h.fillText(t,e,n)}rr(t,e,n,i,r){let a=this.x;a.beginPath(),a.moveTo(t+r,e),a.arcTo(t+n,e,t+n,e+i,r),a.arcTo(t+n,e+i,t,e+i,r),a.arcTo(t,e+i,t,e,r),a.arcTo(t,e,t+n,e,r),a.closePath()}circleBtn(t,e,n={}){if(!t)return;let i=this.x,r=t.down||n.lit;i.save(),n.glow&&(i.shadowColor=n.glow,i.shadowBlur=18),i.beginPath(),i.arc(t.x,t.y,t.r,0,Vn),i.fillStyle=n.fill||(r?"rgba(255,255,255,0.32)":"rgba(20,16,40,0.42)"),i.fill(),i.lineWidth=2.5,i.strokeStyle=n.ring||"rgba(255,255,255,0.55)",i.stroke(),i.restore(),n.cd!==void 0&&n.cd>0&&(i.beginPath(),i.moveTo(t.x,t.y),i.arc(t.x,t.y,t.r,-Math.PI/2,-Math.PI/2+Vn*n.cd),i.closePath(),i.fillStyle="rgba(10,8,25,0.55)",i.fill()),n.meter!==void 0&&(i.beginPath(),i.arc(t.x,t.y,t.r+4,-Math.PI/2,-Math.PI/2+Vn*n.meter),i.lineWidth=5,i.strokeStyle=n.meterCol||"#ffd23f",i.lineCap="round",i.stroke(),i.lineCap="butt"),e&&this.txt(e,t.x,t.y+1,Math.max(11,Math.min(16,t.r*.42)),n.text||"#fff"),n.sub&&this.txt(n.sub,t.x,t.y+t.r*.5,11,"rgba(255,255,255,0.8)","center",700,!1)}stickDraw(t,e,n="rgba(255,255,255,0.5)"){let i=this.x,r=this.input.R;i.beginPath(),i.arc(t.bx,t.by,r,0,Vn),i.fillStyle="rgba(20,16,40,0.22)",i.fill(),i.lineWidth=2,i.strokeStyle="rgba(255,255,255,0.28)",i.stroke(),i.beginPath(),i.arc(t.on?t.x:t.bx,t.on?t.y:t.by,r*.42,0,Vn),i.fillStyle=t.on?n:"rgba(255,255,255,0.25)",i.fill(),e&&this.txt(e,t.hx,t.hy+r+14,11,"rgba(255,255,255,0.65)","center",700,!1)}popsAndBanner(t){let e=this.W,n=this.H;for(let r of this.pops){r.t+=t;let a=Math.max(0,Math.min(1,(1.6-r.t)*2));this.x.globalAlpha=a,this.txt(r.text,e/2,n*r.y-r.t*24-this.pops.indexOf(r)*0,r.big?26:19,r.color),this.x.globalAlpha=1}this.pops=this.pops.filter(r=>r.t<1.6);let i=this.banner;if(i){i.t+=t;let r=Math.min(1,i.t*4,(i.T-i.t)*3);if(r<=0&&i.t>.3){this.banner=null;return}let a=this.x;a.globalAlpha=Math.max(0,r);let o=Math.min(54,e*.12);a.save(),a.shadowColor=i.color,a.shadowBlur=24,this.txt(i.main,e/2,n*.3,o,i.color,"center",900),a.restore(),i.sub&&this.txt(i.sub,e/2,n*.3+o*.85,18,"#fff","center",700),i.small&&this.txt(i.small,e/2,n*.3+o*.85+24,13,"rgba(255,255,255,0.8)","center",600),a.globalAlpha=1}}sayBattle(t=2.6){let e=hn.battle;this.show(e.words,e.english,t,"#ffd23f",`${e.lang}, in Tony's own words`)}drawDrive(t,e,n){this.t+=e,this.clear();let i=this.x,r=this.W,a=this.H,o=this.safe,l=this.input,h=t.car,c=o.t+12;if(this.txt(t.endless?"Free Drive":t.ch.name,o.l+16,c+12,16,"#fff","left",900),t.endless)this.txt(Math.round(h.z)+" m",r/2,c+14,24,"#fff","center",900),this.txt("score "+t.score,r/2,c+38,13,"#ffd23f","center",700);else{this.txt(Ui(t.t),r/2,c+14,26,t.t>t.par?"#ffb0a0":"#fff","center",900),this.txt("gold "+Ui(t.par),r/2,c+38,12,"#ffd23f","center",700);let d=Math.min(r-40,360),g=(r-d)/2,v=c+54,m=Math.min(1,h.z/t.len);this.rr(g,v,d,7,4),i.fillStyle="rgba(10,8,25,0.45)",i.fill();let p=i.createLinearGradient(g,0,g+d,0);p.addColorStop(0,St[0].css),p.addColorStop(.5,St[1].css),p.addColorStop(1,St[2].css),this.rr(g,v,Math.max(7,d*m),7,4),i.fillStyle=p,i.fill();for(let M=400;M<t.len;M+=400)i.fillStyle="rgba(255,255,255,0.7)",i.fillRect(g+d*M/t.len-1,v-2,2,11)}let u=c+84;St.forEach((d,g)=>{let v=r/2+(g-1)*64;i.save(),i.shadowColor=d.css,i.shadowBlur=12,i.beginPath(),i.arc(v-14,u,7,0,Vn),i.fillStyle=d.css,i.fill(),i.restore(),this.txt(String(t.light[g]),v+6,u+1,16,"#fff","left",800)});let f=Math.round(t.speed*2.237);if(this.txt(f+"",r/2,a-o.b-46,30,"#fff","center",900),this.txt("mph",r/2,a-o.b-24,11,"rgba(255,255,255,0.7)","center",700),h.air&&this.txt("AIR "+h.airT.toFixed(1)+"s",r/2,a*.52,20,"#ffe08a"),n.showControls!==!1){let d=l.wheel,g=l.R;if(!(n.tilt&&l.tiltOk)||d.on){let m=d.on?d.bx:d.hx,p=d.on?d.by:d.hy;this.rr(m-g*1.2,p-10,g*2.4,20,10),i.fillStyle="rgba(20,16,40,0.35)",i.fill(),i.strokeStyle="rgba(255,255,255,0.3)",i.lineWidth=2,i.stroke();let M=d.on?Math.max(m-g*1.15,Math.min(m+g*1.15,d.x)):m;i.beginPath(),i.arc(M,p,g*.38,0,Vn),i.fillStyle=d.on?"rgba(255,255,255,0.6)":"rgba(255,255,255,0.3)",i.fill(),this.txt("\u25C0  steer  \u25B6",d.hx,d.hy+g*.62,11,"rgba(255,255,255,0.6)","center",700,!1)}else this.txt("tilt to steer",d.hx,d.hy,12,"rgba(255,255,255,0.6)","center",700,!1);this.circleBtn(l.btn.gas,"GAS",{fill:l.btn.gas&&l.btn.gas.down?"rgba(80,255,140,0.4)":"rgba(20,60,30,0.45)",ring:"rgba(120,255,160,0.8)"}),this.circleBtn(l.btn.brake,"BRAKE",{fill:l.btn.brake.down?"rgba(255,80,90,0.45)":"rgba(70,16,24,0.45)",ring:"rgba(255,120,130,0.8)"});let v=h.boost>.98;this.circleBtn(l.btn.boost,"BOOST",{meter:h.boost,meterCol:`hsl(${this.t*60%360},100%,60%)`,glow:v?`hsl(${this.t*60%360},100%,60%)`:null,lit:h.boosting})}if(this.circleBtn(l.btn.pause,"II",{fill:"rgba(20,16,40,0.4)"}),t.countdown>0){let d=Math.ceil(t.countdown);this.txt(d>2?"Ready":String(d),r/2,a*.38,64,"#fff","center",900)}this.popsAndBanner(e)}drawStand(t,e,n){this.t+=e,this.clear();let i=this.x,r=this.W,a=this.H,o=this.safe,l=this.input,h=t.p,c=o.t+12,u=Math.min(220,r*.5),f=o.l+14;this.txt("Tony Steeleyes",f,c+10,14,"#fff","left",900),this.rr(f,c+22,u,12,6),i.fillStyle="rgba(10,8,25,0.5)",i.fill();let d=Math.max(0,h.hp/h.hpMax);this.rr(f,c+22,Math.max(12,u*d),12,6),i.fillStyle=d>.35?"#5ef07a":"#ff6a5a",i.fill();let g=t.endless?`Wave ${t.endlessN}`:t.boss?"Boss":t.waveI>=0?`Wave ${Math.min(t.waveI+1,t.waves.length)} of ${t.waves.length}`:"";g&&this.txt(g,f,c+50,12,"rgba(255,255,255,0.8)","left",700);let v=t.boss;if(v&&v.state!=="dead"){let m=Math.min(r-40,420),p=(r-m)/2,M=c+78;this.txt(v.name,r/2,M-10,15,"#fff","center",900),this.rr(p,M,m,12,6),i.fillStyle="rgba(10,8,25,0.55)",i.fill(),this.rr(p,M,Math.max(12,m*v.hp/v.hpMax),12,6),i.fillStyle=St[v.core].css,i.fill(),this.txt(`hit it with ${St[v.core].name.toLowerCase()}`,r/2,M+24,12,St[v.core].css,"center",800)}if(n.showControls!==!1){this.stickDraw(l.move,"move"),this.stickDraw(l.aim,"aim + shoot",St[h.col].css);for(let p=0;p<3;p++){let M=l.btn["c"+p];if(!M)continue;let y=h.col===p;i.save(),y&&(i.shadowColor=St[p].css,i.shadowBlur=20),i.beginPath(),i.arc(M.x,M.y,M.r*(y?1.12:.9),0,Vn),i.fillStyle=St[p].css,i.globalAlpha=y?1:.5,i.fill(),i.restore(),i.globalAlpha=1,y&&(i.beginPath(),i.arc(M.x,M.y,M.r*1.12+4,0,Vn),i.strokeStyle="#fff",i.lineWidth=3,i.stroke())}this.circleBtn(l.btn.bola,"BOLA",{cd:h.bolaCd/t.bolaCdMax}),this.circleBtn(l.btn.truck,"TRUCK",{cd:h.truckCd/t.truckCdMax});let m=t.burst>=1;this.circleBtn(l.btn.burst,"BURST",{meter:t.burst,meterCol:`hsl(${this.t*80%360},100%,60%)`,glow:m?`hsl(${this.t*80%360},100%,60%)`:null,fill:m?"rgba(255,255,255,0.22)":"rgba(20,16,40,0.35)",text:m?"#fff":"rgba(255,255,255,0.5)"})}this.circleBtn(l.btn.pause,"II",{fill:"rgba(20,16,40,0.4)"}),this.popsAndBanner(e)}};var Su={small:54,medium:66,large:82},Hl=()=>({id:-1,bx:0,by:0,x:0,y:0,hx:0,hy:0,on:!1}),La=class{constructor(t){this.el=t,this.mode="none",this.active=!1,this.S={},this.move=Hl(),this.aim=Hl(),this.wheel=Hl(),this.btn={},this.W=1,this.H=1,this.R=64,this.keys=new Set,this.pulse={},this.held=new Map,this.tilt=0,this.tiltOk=!1,this.pad=null,this.padPrev={},this.bind()}setMode(t){this.mode=t,this.releaseAll(),this.pulse={},this.layout(this.W,this.H,this.S,this.safe)}layout(t,e,n,i={t:0,b:0,l:0,r:0}){this.W=t,this.H=e,this.S=n||{},this.safe=i;let r=e>t,a=Math.min(t,e),o=this.R=(Su[this.S.stickSize]||Su.medium)*(a<420?.92:1),l=(h,c,u,f)=>({x:h,y:c,r:u,label:f,id:-1,down:!1});if(this.btn={pause:l(t-i.r-30,i.t+30,24,"II")},this.mode==="drive"){let h=e-i.b-o*1.25;this.wheel.hx=i.l+o*1.9,this.wheel.hy=h,this.wheel.on||(this.wheel.bx=this.wheel.hx,this.wheel.by=h,this.wheel.x=this.wheel.hx,this.wheel.y=h);let c=t-i.r-o*.95;this.btn.gas=l(c,h-o*.15,o*.78,"GAS"),this.btn.brake=l(c-o*1.75,h+o*.35,o*.56,"BRAKE"),this.btn.boost=l(c-o*.25,h-o*1.85,o*.6,"BOOST"),this.S.autoGas&&(this.btn.brake.x=c,this.btn.brake.y=h,this.btn.brake.r=o*.72,delete this.btn.gas,this.btn.boost.x=c-o*.4,this.btn.boost.y=h-o*1.6)}else if(this.mode==="stand"){let h=this.S.swap?this.aim:this.move,c=this.S.swap?this.move:this.aim,u=o*1.55,f=e-i.b-o*(r?1.75:1.45);h.hx=i.l+u,h.hy=f,c.hx=t-i.r-u,c.hy=f;for(let M of[h,c])M.on||(M.bx=M.hx,M.by=M.hy,M.x=M.bx,M.y=M.by);let d=c.hx,g=f,v=this.S.swap?1:-1,m=Math.max(28,o*.5),p=Math.max(20,o*.36);if(r){this.btn.bola=l(d+v*o*1.85,g+o*.35,m,"BOLA"),this.btn.truck=l(d+v*o*1.6,g-o*1.05,m,"TRUCK"),this.btn.burst=l(d+v*o*.45,g-o*1.95,m*.95,"BURST");let M=this.S.swap?i.l+p+10:t-i.r-p-10;for(let y=0;y<3;y++)this.btn["c"+y]=l(M,g-o*1.85-(2-y)*p*2.5,p,"")}else{this.btn.bola=l(d+v*o*1.95,g-o*.45,m,"BOLA"),this.btn.truck=l(d+v*o*1.1,g-o*1.7,m,"TRUCK"),this.btn.burst=l(d+v*o*2.35,g-o*1.95,m*.95,"BURST");for(let M=0;M<3;M++)this.btn["c"+M]=l(d+(M-1)*p*2.4,g-o*2.75,p,"")}this.S.swap&&(this.btn.pause.x=i.l+30)}}bind(){let t=this.el,e=i=>{let r=t.getBoundingClientRect();return{x:i.clientX-r.left,y:i.clientY-r.top}};t.addEventListener("pointerdown",i=>{if(!this.active)return;let r=e(i);try{t.setPointerCapture(i.pointerId)}catch{}this.down(i.pointerId,r.x,r.y),i.preventDefault()},{passive:!1}),t.addEventListener("pointermove",i=>{if(!this.active)return;let r=e(i);this.moveEv(i.pointerId,r.x,r.y),i.preventDefault()},{passive:!1});let n=i=>this.up(i.pointerId);t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n),t.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("keydown",i=>{if(i.target&&/INPUT|SELECT|TEXTAREA/.test(i.target.tagName))return;let r=i.code||i.key;this.keys.has(r)||this.onKeyPress(r,i),this.keys.add(r),this.active&&/Arrow|Space|Tab/.test(r)&&i.preventDefault()}),window.addEventListener("keyup",i=>this.keys.delete(i.code||i.key)),window.addEventListener("blur",()=>{this.keys.clear(),this.releaseAll()}),typeof window<"u"&&window.addEventListener("deviceorientation",i=>{if(i.gamma==null)return;this.tiltOk=!0;let r=this.H>this.W,a=screen.orientation&&screen.orientation.angle||window.orientation||0,o=r?i.gamma:a===90?i.beta:-i.beta;this.tilt=Math.max(-1,Math.min(1,(o||0)/24))}),this.onKey=null}onKeyPress(t,e){this.onKey&&this.onKey(t,e)||this.active&&((t==="Escape"||t==="KeyP")&&(this.pulse.pause=!0),this.mode==="stand"&&(t==="Digit1"&&(this.pulse.col=0),t==="Digit2"&&(this.pulse.col=1),t==="Digit3"&&(this.pulse.col=2),t==="Tab"&&(this.pulse.cycle=!0),t==="KeyQ"&&(this.pulse.bola=!0),t==="KeyE"&&(this.pulse.truck=!0),t==="KeyR"&&(this.pulse.burst=!0)))}hitBtn(t,e,n){for(let[i,r]of Object.entries(this.btn))if(Math.hypot(t-r.x,e-r.y)<r.r*1.3)return r.id=n,r.down=!0,this.held.set(n,i),i==="pause"?this.pulse.pause=!0:i[0]==="c"&&i.length===2?this.pulse.col=+i[1]:(i==="bola"||i==="truck"||i==="burst")&&(this.pulse[i]=!0),!0;return!1}down(t,e,n){if(!this.hitBtn(e,n,t)){if(this.mode==="drive"){let i=this.wheel;e<this.W*.55&&!i.on&&(i.on=!0,i.id=t,i.bx=e,i.by=n,i.x=e,i.y=n);return}if(this.mode==="stand"){let i=e<this.W/2,r=i!==!!this.S.swap?this.move:this.aim;if(r.on)return;r.on=!0,r.id=t,r.bx=e,r.by=n,r.x=e,r.y=n}}}moveEv(t,e,n){for(let i of[this.move,this.aim,this.wheel])if(i.on&&i.id===t){i.x=e,i.y=n;let r=e-i.bx,a=n-i.by,o=Math.hypot(r,a),l=this.R*1.3;i!==this.wheel&&o>l&&(i.bx=e-r/o*l,i.by=n-a/o*l),i===this.wheel&&Math.abs(r)>l&&(i.bx=e-Math.sign(r)*l)}}up(t){for(let n of[this.move,this.aim,this.wheel])n.on&&n.id===t&&(n.on=!1,n.id=-1,n.bx=n.hx,n.by=n.hy,n.x=n.bx,n.y=n.by);let e=this.held.get(t);e&&this.btn[e]&&(this.btn[e].down=!1,this.btn[e].id=-1),this.held.delete(t)}releaseAll(){for(let t of[this.move,this.aim,this.wheel])t.on=!1,t.id=-1;for(let t of Object.values(this.btn))t.down=!1,t.id=-1;this.held.clear()}held_(t){let e=this.btn[t];return!!(e&&e.down)}readPad(){let t=typeof navigator<"u"&&navigator.getGamepads?navigator.getGamepads():[];for(let e of t||[])if(e&&e.connected)return e;return null}driveInput(){let t=this.keys,e=this.wheel,n=this.R,i=0;e.on?i=Math.max(-1,Math.min(1,(e.x-e.bx)/(n*1.15))):this.S.tilt&&this.tiltOk&&(i=Math.abs(this.tilt)<.06?0:this.tilt),(t.has("ArrowLeft")||t.has("KeyA"))&&(i=-1),(t.has("ArrowRight")||t.has("KeyD"))&&(i=1);let r=this.S.autoGas||this.held_("gas")?1:0,a=this.held_("brake")?1:0;(t.has("ArrowUp")||t.has("KeyW"))&&(r=1),(t.has("ArrowDown")||t.has("KeyS"))&&(a=1),a&&(r=0);let o=this.held_("boost")||t.has("Space")||t.has("ShiftLeft")||t.has("ShiftRight"),l=this.readPad();if(l){let h=l.axes[0]||0;Math.abs(h)>.12&&(i=h);let c=l.buttons[7]?l.buttons[7].value:0,u=l.buttons[6]?l.buttons[6].value:0;(c>.05||l.buttons[0]&&l.buttons[0].pressed)&&(r=Math.max(r,c||1)),(u>.05||l.buttons[1]&&l.buttons[1].pressed)&&(a=Math.max(u,1),r=0),(l.buttons[2]&&l.buttons[2].pressed||l.buttons[5]&&l.buttons[5].pressed)&&(o=!0),l.buttons[9]&&l.buttons[9].pressed&&!this.padPrev.start&&(this.pulse.pause=!0),this.padPrev.start=!!(l.buttons[9]&&l.buttons[9].pressed)}return{steer:i,gas:r,brake:a,boost:o}}standInput(t){let e=this.keys,n=this.R,i=this.move,r=this.aim,a=0,o=0;if(i.on&&(a=(i.x-i.bx)/n,o=(i.y-i.by)/n),e.has("KeyA")&&(a-=1),e.has("KeyD")&&(a+=1),e.has("KeyW")&&(o-=1),e.has("KeyS")&&(o+=1),t.mx=a,t.mz=o,t.aiming=!1,t.fire=!1,r.on){let u=(r.x-r.bx)/n,f=(r.y-r.by)/n;Math.hypot(u,f)>.2?(t.aiming=!0,t.ax=u,t.az=f):t.fire=!0}let l=0,h=0;e.has("ArrowLeft")&&(l-=1),e.has("ArrowRight")&&(l+=1),e.has("ArrowUp")&&(h-=1),e.has("ArrowDown")&&(h+=1),(l||h)&&(t.aiming=!0,t.ax=l,t.az=h),e.has("Space")&&(t.fire=!0);let c=this.readPad();if(c){let u=c.axes[0]||0,f=c.axes[1]||0,d=c.axes[2]||0,g=c.axes[3]||0;Math.hypot(u,f)>.15&&(t.mx=u,t.mz=f),Math.hypot(d,g)>.3&&(t.aiming=!0,t.ax=d,t.az=g);let v=p=>c.buttons[p]&&c.buttons[p].pressed,m=p=>this.padPrev["b"+p];(v(7)||v(0))&&(t.fire=!0),v(4)&&!m(4)&&(this.pulse.bola=!0),v(5)&&!m(5)&&(this.pulse.truck=!0),v(3)&&!m(3)&&(this.pulse.burst=!0),v(1)&&!m(1)&&(this.pulse.cycle=!0),v(2)&&!m(2)&&(this.pulse.col=2),v(9)&&!m(9)&&(this.pulse.pause=!0);for(let p of[0,1,2,3,4,5,9])this.padPrev["b"+p]=v(p)}this.pulse.bola&&(t.bola=!0),this.pulse.truck&&(t.truck=!0),this.pulse.burst&&(t.burst=!0),this.pulse.col!==void 0&&(t.col=this.pulse.col),this.pulse.cycle&&(t.col=-2),this.pulse.bola=this.pulse.truck=this.pulse.burst=this.pulse.cycle=!1,delete this.pulse.col}takePause(){let t=!!this.pulse.pause;return this.pulse.pause=!1,t}};var Ua=(s,t)=>s*Math.pow(2,t/12),ux={root:116.5,scale:[0,2,4,7,9,12,14],beat:.18},Eu=[[0,7,12],[4,11,16],[7,14,19]],Da=class{constructor(){this.ac=null,this.sfx=.8,this.musicVol=.5,this.cool={},this.mode="title",this.land="title",this.intensity=0,this.nextBeat=0,this.step=0,this.bar=0,this.hoofT=0}kick(){try{let t=this.ac,e=t.createBufferSource();e.buffer=t.createBuffer(1,1,22050),e.connect(t.destination),e.start(0),t.state!=="running"&&t.resume()}catch{}}unlock(){if(this.ac){if(this.ac.state!=="running"){try{this.ac.resume()}catch{}this.kick()}return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.ac=new t;this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=4,this.comp.connect(e.destination),this.out=e.createGain(),this.out.gain.value=this.sfx,this.out.connect(this.comp),this.mus=e.createGain(),this.mus.gain.value=this.musicVol*.55,this.mus.connect(this.comp);let n=e.sampleRate,i=e.createBuffer(1,n,n),r=i.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;this.noise=i,this.nextBeat=e.currentTime+.1,this.kick()}catch{this.ac=null}}setVolumes(t,e){this.sfx=t,this.musicVol=e,this.out&&(this.out.gain.value=t),this.mus&&(this.mus.gain.value=e*.55)}pause(){this.ac&&this.ac.state==="running"&&this.ac.suspend()}resume(){this.ac&&this.ac.state==="suspended"&&this.ac.resume()}setScene(t,e){t!==this.land&&(this.land=t,this.step=0,this.bar=0),this.mode=e}tone(t,e,n,i,r=.3,a=0,o){if(!this.ac)return;let l=this.ac.currentTime+Math.max(0,a),h=this.ac.createOscillator(),c=this.ac.createGain();h.type=t,h.frequency.setValueAtTime(e,l),h.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+i),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),l+Math.min(.012,i*.2)),c.gain.exponentialRampToValueAtTime(1e-4,l+i),h.connect(c),c.connect(o||this.out),h.start(l),h.stop(l+i+.03)}hiss(t,e,n=2e3,i="bandpass",r=0,a,o=1.2){if(!this.ac)return;let l=this.ac.currentTime+Math.max(0,r),h=this.ac.createBufferSource(),c=this.ac.createBiquadFilter(),u=this.ac.createGain();h.buffer=this.noise,c.type=i,c.frequency.value=n,c.Q.value=o,u.gain.setValueAtTime(e,l),u.gain.exponentialRampToValueAtTime(1e-4,l+t),h.connect(c),c.connect(u),u.connect(a||this.out),h.start(l,Math.random()*.5),h.stop(l+t+.03)}pad(t,e,n,i,r,a){if(!this.ac)return;let o=r,l=this.ac.createOscillator(),h=this.ac.createOscillator(),c=this.ac.createBiquadFilter(),u=this.ac.createGain();l.type=t,h.type=t,l.frequency.value=e,h.frequency.value=e*1.006,c.type="lowpass",c.frequency.value=a,c.Q.value=.7,u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(i,o+n*.3),u.gain.linearRampToValueAtTime(1e-4,o+n),l.connect(c),h.connect(c),c.connect(u),u.connect(this.mus),l.start(o),h.start(o),l.stop(o+n+.05),h.stop(o+n+.05)}ok(t,e){if(!this.ac)return!1;let n=this.ac.currentTime;return(this.cool[t]||0)>n?!1:(this.cool[t]=n+e,!0)}event(t){if(!(!this.ac||this.sfx<=0))switch(t.type){case"count":this.tone("square",440,440,.12,.08);break;case"go":this.tone("square",880,880,.3,.1),this.tone("sawtooth",70,180,.8,.12);break;case"orb":this.ok("orb",.03)&&Eu[t.c].forEach((n,i)=>{let r=Ua(t.air?1046:784,n);this.tone("sine",r,r,.18,t.air?.07:.05,i*.03)});break;case"launch":this.hiss(.4,.08,900,"bandpass");break;case"land":this.tone("sine",90,40,.25,t.hard?.4:.25),this.hiss(.3,t.hard?.25:.14,500,"lowpass"),!t.hard&&t.air>.6&&[784,988,1175].forEach((e,n)=>this.tone("triangle",e,e,.1,.06,n*.05));break;case"touch":t.impact>6&&this.ok("touch",.15)&&this.tone("sine",80,50,.12,.12);break;case"crash":this.ok("crash",.2)&&(this.hiss(.4,.3,600,"lowpass"),this.tone("square",140,60,.18,.12));break;case"rig":this.tone("sawtooth",120,40,.5,.18),this.hiss(.5,.25,1200,"bandpass"),[523,659,784,1046].forEach((e,n)=>this.tone("triangle",e,e,.12,.08,.1+n*.05));break;case"fuzz":this.hiss(.4,.25,3e3,"highpass"),this.tone("sawtooth",300,80,.3,.08);break;case"arch":[659,880,1318].forEach((e,n)=>this.tone("triangle",e,e,.16,.09,n*.06));break;case"finish":[523,659,784,1046,784,1046,1318].forEach((e,n)=>this.tone("triangle",e,e,.2,.12,n*.1));break;case"boostOn":this.tone("sawtooth",120,600,.5,.1),this.hiss(.6,.12,1500,"bandpass");break;case"shoot":this.ok("bow",.09)&&(this.tone("triangle",240,140,.12,.16),this.hiss(.08,.05,2600));break;case"colour":{Eu[t.c].forEach((n,i)=>{let r=Ua(523,n);this.tone("sine",r,r,.1,.05,i*.02)});break}case"hit":this.ok("hit",.035)&&(this.tone("sine",260,130,.07,t.k>1.5?.2:t.k<.5?.05:.11),t.k<.5&&this.ok("dull",.2)&&this.tone("square",120,110,.06,.04));break;case"coreBreak":[1046,1568].forEach((e,n)=>this.tone("sine",e,e*1.2,.14,.12,n*.04)),this.hiss(.15,.1,5e3,"highpass");break;case"kill":if(this.ok("kill",.04)){let e=520+Math.random()*300;this.tone("sine",e,e*1.5,.16,.07),this.hiss(.12,.05,4e3,"highpass")}break;case"hurt":this.ok("hurt",.12)&&(this.tone("sawtooth",220,90,.14,.14),this.hiss(.08,.1,600,"lowpass"));break;case"zap":this.ok("zap",.08)&&(this.tone("square",1800,300,.12,.04),this.hiss(.12,.06,3500,"highpass"));break;case"slam":case"thud":this.tone("sine",90,35,.4,.4),this.hiss(.3,.2,300,"lowpass");break;case"bolaThrow":this.hiss(.18,.08,1100);break;case"bind":for(let e=0;e<4;e++)this.hiss(.08,.15,700+e*120,"bandpass",e*.07);this.tone("sawtooth",300,110,.3,.08);break;case"truck":this.tone("sawtooth",60,220,1,.16),this.tone("square",45,160,1,.07),this.hiss(1,.12,400,"lowpass"),this.tone("square",392,392,.2,.06,.1),this.tone("square",523,523,.3,.06,.3);break;case"truckHit":this.tone("sine",70,30,.5,.4),this.hiss(.4,.3,500,"lowpass");break;case"burst":this.tone("sine",200,1400,.5,.16),[523,659,784,1046,1318].forEach((e,n)=>this.tone("triangle",e,e,.3,.08,n*.05)),this.hiss(.8,.12,6e3,"highpass");break;case"heal":[523,784].forEach((e,n)=>this.tone("sine",e,e,.14,.1,n*.07));break;case"ring":this.ok("ring",.3)&&(this.tone("square",300,600,.3,.05),this.hiss(.4,.08,2500,"bandpass"));break;case"tele":this.tone("sawtooth",200,260,.4,.06);break;case"charge":this.tone("sawtooth",80,160,.9,.14),this.hiss(.9,.15,400,"lowpass");break;case"beam":this.tone("sawtooth",100,400,1.2,.1),this.hiss(1.5,.1,2500,"bandpass");break;case"wave":[392,523].forEach((e,n)=>this.tone("triangle",e,e,.15,.09,n*.12));break;case"waveClear":[523,659,784].forEach((e,n)=>this.tone("triangle",e,e,.15,.1,n*.08));break;case"boss":[131,131,196,165,131].forEach((e,n)=>this.tone("sawtooth",e,e,.3,.1,n*.25)),this.tone("sine",55,40,1.4,.3);break;case"bossCore":this.tone("sine",400,800,.2,.06);break;case"phase":this.tone("sawtooth",200,80,.7,.14),this.hiss(.7,.12,400,"lowpass");break;case"bossDown":[262,330,392,523,659,784,1046].forEach((e,n)=>this.tone("triangle",e,e,.22,.13,n*.08)),this.tone("sine",70,30,1.2,.4);break;case"won":[523,659,784,1046,784,1046,1318].forEach((e,n)=>this.tone("triangle",e,e,.25,.12,.6+n*.12)),this.hiss(1.5,.06,7e3,"highpass",.6);break;case"lost":[392,330,262,196].forEach((e,n)=>this.tone("triangle",e,e*.98,.4,.14,n*.3));break;case"cry":this.tone("sawtooth",300,520,.35,.06),this.tone("sawtooth",520,640,.45,.06,.35);break;case"ui":this.tone("triangle",880,990,.05,.06);break;case"buy":[784,1046,1318].forEach((e,n)=>this.tone("square",e,e,.08,.05,n*.05));break;default:break}}engine(t,e,n,i,r){if(!this.ac)return;let a=this.ac,o=a.currentTime;if(t&&!this.eng&&this.sfx>0){let p=a.createOscillator(),M=a.createOscillator(),y=a.createBiquadFilter(),_=a.createGain(),w=a.createGain();p.type="sawtooth",M.type="square",y.type="lowpass",y.frequency.value=600,_.gain.value=1e-4,p.connect(y),M.connect(y),y.connect(_),_.connect(this.out);let T=a.createBufferSource();T.buffer=this.noise,T.loop=!0;let S=a.createBiquadFilter();S.type="bandpass",S.frequency.value=700,S.Q.value=.6,w.gain.value=1e-4,T.connect(S),S.connect(w),w.connect(this.out),p.start(),M.start(),T.start(),this.eng={o1:p,o2:M,f:y,g:_,wg:w,ws:T,gear:0}}if(!this.eng)return;let l=this.eng;if(!t){if(l.g.gain.setTargetAtTime(1e-4,o,.1),l.wg.gain.setTargetAtTime(1e-4,o,.1),l.stopT||(l.stopT=o+.6),o>l.stopT){try{l.o1.stop(),l.o2.stop(),l.ws.stop()}catch{}this.eng=null}return}l.stopT=0;let h=Math.max(0,e),c=[0,7,14,21,28,99],u=0;for(;u<4&&h>c[u+1];)u++;let f=c[u],d=Math.min(c[u+1],40),g=Math.min(1,(h-f)/Math.max(1,d-f)),v=i?1:.25+g*.75*(.6+n*.4),m=38+v*70+(r?18:0);l.o1.frequency.setTargetAtTime(m,o,.05),l.o2.frequency.setTargetAtTime(m*.5*1.01,o,.05),l.f.frequency.setTargetAtTime(300+v*900+n*500+(r?600:0),o,.05),l.g.gain.setTargetAtTime(.05+n*.05+(r?.03:0),o,.08),l.wg.gain.setTargetAtTime(Math.min(.12,h*.0035),o,.1)}tick(t,e=.3){if(!this.ac||this.ac.state!=="running"||this.musicVol<=0)return;this.intensity+=(e-this.intensity)*Math.min(1,t*1.5);let n=ze.find(l=>l.id===this.land),r={lead:"triangle",bass:"triangle",pad:"sawtooth",bright:1700,...n?n.music:ux},a=this.ac,o=r.beat*(e>.9?.9:1);for(this.nextBeat<a.currentTime-.5&&(this.nextBeat=a.currentTime+.05);this.nextBeat<a.currentTime+.2;){let l=this.nextBeat,h=l-a.currentTime,c=this.step%16,u=this.intensity,f=this.mus,d=[0,5,3,6][this.bar%4],g=Ua(r.root,r.scale[d%r.scale.length]-(d>3?12:0));c===0&&(this.pad(r.pad,g*2,o*16,.035+u*.01,l,r.bright),this.pad(r.pad,g*3,o*16,.02,l,r.bright)),(c%4===0||u>.6&&c%4===3)&&this.tone(r.bass,g,g*.98,o*1.8,.16+u*.06,h,f),u>.4&&(c%4===0&&this.tone("sine",120,45,.16,.32*u,h,f),(c===4||c===12)&&this.hiss(.12,.12*u,1800,"bandpass",h,f,.8),c%2===1&&this.hiss(.03,.04*u,8e3,"highpass",h,f),u>.85&&(c===7||c===15)&&this.tone("sine",140,60,.12,.2,h,f));let m=[0,-1,2,-1,4,-1,2,3,0,-1,5,-1,4,2,1,-1][(c+this.bar*3)%16];if(m>=0&&(u>.25||c%4===0)){let p=Ua(r.root*4,r.scale[(d+m)%r.scale.length]);this.tone(r.lead,p,p,o*1.4,.035+u*.02,h,f)}this.nextBeat+=o,this.step++,this.step%16===0&&this.bar++}}};var js=typeof window<"u"&&!!window.DesertNative,Tu="desertlight.save.v1",Au="desertlight.settings.v1";function Ru(s){try{return js?window.DesertNative.load(s):window.localStorage.getItem(s)}catch{return null}}function Cu(s,t){try{js?window.DesertNative.save(s,t):window.localStorage.setItem(s,t)}catch{}}var fx={autoGas:!0,tilt:!1,stickSize:"medium",swap:!1,autoColour:!1,easy:!1,quality:"auto",bloom:!0,shake:!0,showControls:!0,sfx:.8,music:.5,vibrate:!0};function xs(){let s={v:1,light:0,paint:"white",up:{},ch:{},seenStory:!1,freeBest:0,standBest:0,stats:{runs:0,stands:0,rigs:0,air:0}};for(let t of or)s.up[t.id]=0;for(let t of ze)s.ch[t.id]={driveStars:0,driveBest:0,cleared:!1,standBest:0};return s}function Pu(){let s=Ru(Tu);if(!s)return xs();try{let t=JSON.parse(s);if(!t||t.v!==1)return xs();let e=xs();for(let n of Object.keys(e))t[n]===void 0&&(t[n]=e[n]);for(let n of Object.keys(e.up))t.up[n]===void 0&&(t.up[n]=0);for(let n of Object.keys(e.ch))t.ch[n]=Object.assign({},e.ch[n],t.ch[n]||{});return t}catch{return xs()}}function Iu(s){Cu(Tu,JSON.stringify(s))}function Lu(){let s=Ru(Au),t=Object.assign({},fx);if(s)try{Object.assign(t,JSON.parse(s))}catch{}return t}function Gl(s){Cu(Au,JSON.stringify(s))}var Na=document.getElementById("ui"),px=document.getElementById("scene"),zu=document.getElementById("hud"),Tt=Pu(),ne=Lu(),Di=ne.quality==="auto"?"high":ne.quality,bs=()=>Object.assign({},ne,{quality:Di}),Te=yu(px,bs()),we=new La(zu),Kt=new Ia(zu,we),te=new Da;te.setVolumes(ne.sfx,ne.music);var vs=[],Vl=(s,t)=>vs.push({t:s,fn:t}),z={state:"title",view:null,run:null,stand:null,paused:!1,chapter:null,mode:null,fps:[],heat:.3,acc:0,after:null,light:[0,0,0]};window.__desert={app:z,get save(){return Tt},get S(){return ne},R:Te,input:we,hud:Kt,sound:te};var Wl=()=>(ar.find(s=>s.id===Tt.paint)||ar[0]).hex,Xl=s=>s===0||Tt.ch[ze[s-1].id].cleared,An=()=>Iu(Tt);function mx(){let s=document.createElement("div");s.style.cssText="position:fixed;top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);left:env(safe-area-inset-left);right:env(safe-area-inset-right);pointer-events:none;visibility:hidden",document.body.appendChild(s);let t=s.getBoundingClientRect(),e=window.innerWidth,n=window.innerHeight;return s.remove(),{t:t.top||0,l:t.left||0,b:Math.max(0,n-(t.bottom||n)),r:Math.max(0,e-(t.right||e))}}function ql(){let s=window.innerWidth,t=window.innerHeight,e=Math.min(2,window.devicePixelRatio||1);Te.resize(s,t),Kt.resize(s,t,e),Kt.safe=mx(),we.layout(s,t,ne,Kt.safe),z.view&&z.view.resize(s,t),document.body.classList.toggle("landscape",s>t)}window.addEventListener("resize",ql);window.addEventListener("orientationchange",()=>setTimeout(ql,120));var O=(s,t={},...e)=>{let n=document.createElement(s);for(let[i,r]of Object.entries(t))if(i==="on")for(let[a,o]of Object.entries(r))n.addEventListener(a,l=>{te.unlock(),o(l)});else i==="class"?n.className=r:i==="html"?n.innerHTML=r:i==="style"?n.style.cssText=r:r===!0?n.setAttribute(i,""):r!==!1&&r!=null&&n.setAttribute(i,r);for(let i of e.flat())i!=null&&i!==!1&&n.append(i.nodeType?i:document.createTextNode(String(i)));return n},Yt=(s,t,e="",n=!1)=>O("button",{class:e,disabled:n,on:{click:()=>{te.event({type:"ui"}),t()}}},s);function ln(s,...t){Na.innerHTML="";let e=O("div",{class:"screen "+s},...t);return Na.append(e),e}function Fa(){Na.innerHTML=""}function _s(s){if(ne.vibrate)try{js&&window.DesertNative.vibrate?window.DesertNative.vibrate(s):navigator.vibrate&&navigator.vibrate(s)}catch{}}var Fu=(s,t=3)=>"\u2605".repeat(s)+"\u2606".repeat(t-s),ys=s=>O("span",{class:"light y"},`${s} light`);function Yl(){z.view&&z.view.dispose(),z.view=null,z.run=null,z.stand=null}function za(s){let t=s??Math.max(0,ze.findIndex(i=>!Tt.ch[i.id].cleared)),e=ze[t<0?4:t];if(z.view&&z.mode==="backdrop"&&z.backCh===e.id&&z.backPaint===Tt.paint)return;Yl();let n=new Es({chapter:e,endless:!0,seed:900+e.n});n.countdown=0,n.started=!0,z.run=n,z.view=new Li(Te,n,bs(),Wl(),{title:!0}),z.view.resize(Te.w,Te.h),z.mode="backdrop",z.backCh=e.id,z.backPaint=Tt.paint,we.active=!1,we.setMode("none"),Kt.reset(),te.setScene("title","menu")}function cn(){z.state="title",za();let s=ze.some(t=>Tt.ch[t.id].driveStars>0);ln("fade",O("div",{class:"pre"},"Tony Steeleyes"),O("div",{class:"logo"},"DESERT",O("br"),"LIGHT"),O("div",{class:"tag"},"Bring the colour back"),O("div",{class:"menu"},Yt(s?"Continue the story":"Start the story",()=>{Tt.seenStory?ui():gx()},"main"),Yt("Free Drive",()=>Uu("free")),Yt("Endless Stand",()=>Uu("stand")),O("div",{class:"row",style:"gap:8px"},O("div",{style:"flex:1;display:flex"},Yt("Garage",Ms,"small",!1)),O("div",{style:"flex:1;display:flex"},Yt("Settings",()=>Zl(cn),"small"))),Yt("The Land of the Cahuilla",wx,"small"),O("div",{class:"muted",style:"text-align:center;margin-top:4px"},`A game made for Tony Steeleyes \xB7 ${"1.0"}`)));for(let t of Na.querySelectorAll(".row button"))t.style.flex="1"}function gx(){z.state="story",ln("dim",O("div",{class:"story"},O("div",{class:"big"},"Desert Light"),...sc.map(s=>O("p",{},s)),O("p",{class:"muted"},"Drive the Desert Run to gather red, green and blue light. Then make your Stand and break the Static's hold."),Yt("Let's ride",()=>{Tt.seenStory=!0,An(),ui()},"main")))}function Ou(){let s={pass:[150,62],canyon:[262,120],mountain:[170,150],shore:[330,205],badlands:[235,222]},t=[];t.push('<rect x="0" y="0" width="420" height="260" rx="14" fill="#2a1e3e"/>'),t.push('<path d="M20 70 Q120 40 210 60 T400 50" stroke="#4a3d5c" stroke-width="20" fill="none" stroke-linecap="round" opacity="0.6"/>'),t.push('<path d="M120 120 L160 95 L178 112 L196 84 L222 118 L250 150 L205 180 L150 175 Z" fill="#5a4d70"/><path d="M178 112 L196 84 L206 100 L190 104 Z" fill="#e8e6f2"/>'),t.push('<text x="168" y="196" fill="#cbbfe8" font-size="11" font-weight="700" text-anchor="middle">San Jacinto Mtns</text>'),t.push('<path d="M200 205 L230 186 L262 200 L290 230 L230 246 Z" fill="#4d3a52"/><text x="200" y="250" fill="#cbbfe8" font-size="10" text-anchor="middle">Santa Rosa Mtns</text>'),t.push('<ellipse cx="350" cy="200" rx="28" ry="44" transform="rotate(-25 350 200)" fill="#3e6a86"/><text x="350" y="252" fill="#9fd0ea" font-size="10" text-anchor="middle">Salton Sea</text>'),t.push('<text x="70" y="40" fill="#cbbfe8" font-size="10">San Bernardino Mtns</text>');let e=ze.map(n=>n.id);for(let n=1;n<e.length;n++){let[i,r]=s[e[n-1]],[a,o]=s[e[n]];t.push(`<line x1="${i}" y1="${r}" x2="${a}" y2="${o}" stroke="#ffd23f" stroke-dasharray="4 5" stroke-width="2" opacity="0.6"/>`)}return ze.forEach((n,i)=>{let[r,a]=s[n.id],o=Tt.ch[n.id].cleared,l=Xl(i),h=o?["#ff3b4e","#3bff7a","#3b8cff","#ffb03b","#a46bff"][i]:l?"#ffffff":"#6a6080";t.push(`<circle cx="${r}" cy="${a}" r="${o?9:7}" fill="${h}" ${o?'style="filter:drop-shadow(0 0 6px '+h+')"':""}/><text x="${r}" y="${a-13}" fill="${l?"#fff":"#8a80a0"}" font-size="11" font-weight="800" text-anchor="middle">${n.n}. ${n.name}</text>`)}),`<svg class="map" viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg">${t.join("")}</svg>`}function ui(){z.state="map",za();let s=ze.map((t,e)=>{let n=Tt.ch[t.id],i=Xl(e);return O("div",{class:"ch"+(i?"":" locked")+(n.cleared?" done":"")},O("div",{class:"row between"},O("div",{class:"name"},`${t.n}. ${t.name}`),n.cleared?O("span",{class:"badge",style:"background:rgba(59,255,122,0.25)"},"Colour back"):i?O("span",{class:"badge"},t.where):O("span",{class:"badge"},"Locked")),O("div",{class:"muted"},t.blurb),O("div",{class:"row between"},O("span",{},"Desert Run ",O("span",{class:"stars"},Fu(n.driveStars)),n.driveBest?O("span",{class:"muted"},"  best "+Ui(n.driveBest)):""),O("div",{class:"row"},i?Yt(n.driveStars?"Drive again":"Drive",()=>ws(t,"story"),"small"+(n.cleared?"":" main")):"",i&&n.driveStars?Yt("Stand",()=>Qs(t,"story",[10,10,10]),"small"):"")))});ln("dim",O("div",{class:"panel"},O("div",{class:"row between"},O("h1",{},"The land around the mountain"),Yt("Back",cn,"small")),O("div",{html:Ou()}),O("div",{class:"row between",style:"margin:4px 0 10px"},O("span",{},"You have ",ys(Tt.light)),Yt("Garage",Ms,"small")),O("div",{class:"chs"},s)))}function Uu(s){let t=ze.filter((e,n)=>Xl(n)||Tt.ch[e.id].driveStars>0);ln("dim",O("div",{class:"panel"},O("div",{class:"row between"},O("h1",{},s==="free"?"Free Drive":"Endless Stand"),Yt("Back",cn,"small")),O("p",{class:"muted"},s==="free"?"An endless run with no clock: chase light, take every jump, pop the gray rigs. Pause and quit whenever you like."+(Tt.freeBest?` Best score ${Tt.freeBest}.`:""):"Wave after wave of the Static, with a boss every fifth wave. How long can Tony hold the field?"+(Tt.standBest?` Best: wave ${Tt.standBest}.`:"")),O("div",{class:"chs"},t.map(e=>O("div",{class:"ch"},O("div",{class:"row between"},O("div",{class:"name"},e.name),Yt("Go",()=>s==="free"?ws(e,"free"):Qs(e,"endless",[20,20,20]),"small main"))))),t.length<ze.length?O("p",{class:"muted"},"More places open up as you bring the colour back in the story."):""))}function ws(s,t){Yl(),Fa(),z.chapter=s,z.mode=t==="free"?"free":"drive";let e=new Es({chapter:s,endless:t==="free",up:Tt.up,seed:t==="free"?Date.now()%1e5:void 0});z.run=e,z.view=new Li(Te,e,bs(),Wl()),z.view.resize(Te.w,Te.h),z.state="play",z.paused=!1,z.acc=0,z.fps=[],we.setMode("drive"),we.layout(Te.w,Te.h,ne,Kt.safe),we.active=!0,Kt.reset(),te.setScene(s.id,"drive"),z.heat=.5,Kt.show(s.name,t==="free"?"Free Drive":"Desert Run",2.2,"#ffd23f"),Tt.stats.runs++,An()}function xx(s){for(let t of s.events)te.event(t),t.type==="land"&&t.air>.6&&Kt.pop((t.hard?"Hard landing ":t.air>1.2?"BIG AIR ":"Air ")+t.air.toFixed(1)+"s  +"+t.pts,t.hard?"#ffb0a0":"#ffe08a",t.air>1.2),t.type==="land"&&t.hard&&_s(40),t.type==="crash"&&_s(60),t.type==="rig"&&(Kt.pop("Gray rig popped!  +150","#ffffff",!0),_s(50),Tt.stats.rigs++),t.type==="fuzz"&&Kt.pop(t.lost?`Static! lost ${t.lost} light`:"Static!","#c8d4ff"),t.type==="arch"&&Kt.pop("Checkpoint "+Ui(t.t),"#a8ffb8"),t.type==="reset"&&Kt.pop("Back on the track","#fff"),t.type==="go"&&Kt.show("GO!","",.9,"#3bff7a"),t.type==="finish"&&vx(s);s.input.boost&&s.car.boosting&&!z.wasBoost&&te.event({type:"boostOn"}),z.wasBoost=s.car.boosting}function vx(s){let t=z.chapter,e=Tt.ch[t.id],n=s.stars(),i=s.got+Math.round(s.airTotal*4)+s.rigsPopped*10;Tt.light+=i,Tt.stats.air+=s.airTotal;let r=n>e.driveStars||!e.driveBest||s.t<e.driveBest;e.driveStars=Math.max(e.driveStars,n),e.driveBest=e.driveBest?Math.min(e.driveBest,s.t):s.t,An(),z.light=s.light.slice(),Vl(1.6,()=>{z.run===s&&(z.state="result",we.active=!1,ln("dim",O("div",{class:"panel",style:"margin:auto;max-width:460px"},O("div",{class:"big",style:"margin-top:4px"},t.name),O("div",{style:"text-align:center"},O("span",{class:"stars",style:"font-size:34px"},Fu(n))),O("div",{class:"stats"},O("div",{},"Time ",O("b",{},Ui(s.t))),O("div",{},"Gold time ",O("b",{class:"y"},Ui(s.par))),O("div",{},"Light ",O("b",{class:"r"},s.light[0])," ",O("b",{class:"g"},s.light[1])," ",O("b",{class:"b"},s.light[2])),O("div",{},"Best air ",O("b",{},s.bestAir.toFixed(1)+"s")),O("div",{},"Gray rigs popped ",O("b",{},s.rigsPopped)),O("div",{},"Earned ",ys(i))),r?O("p",{class:"muted",style:"text-align:center"},"A new best for this run."):"",O("p",{class:"muted",style:"text-align:center"},"Your light charges RGB Burst for the Stand."),O("div",{class:"menu",style:"margin:8px auto 0"},Yt("On to the Stand",()=>Qs(t,"story",z.light),"main"),Yt("Drive it again",()=>ws(t,"story")),Yt("Map",ui,"small")))))})}function _x(s){Tt.freeBest=Math.max(Tt.freeBest,s.score);let t=s.got+Math.round(s.airTotal*4)+s.rigsPopped*10;Tt.light+=t,An(),z.state="result",we.active=!1,ln("dim",O("div",{class:"panel",style:"margin:auto;max-width:440px"},O("div",{class:"big"},"Free Drive"),O("div",{class:"stats"},O("div",{},"Distance ",O("b",{},Math.round(s.car.z)+" m")),O("div",{},"Score ",O("b",{},s.score)),O("div",{},"Best air ",O("b",{},s.bestAir.toFixed(1)+"s")),O("div",{},"Rigs ",O("b",{},s.rigsPopped)),O("div",{},"Earned ",ys(t)),O("div",{},"Best score ",O("b",{},Tt.freeBest))),O("div",{class:"menu",style:"margin:8px auto 0"},Yt("Drive again",()=>ws(z.chapter,"free"),"main"),Yt("Title",cn,"small"))))}function Qs(s,t,e){Yl(),Fa(),z.chapter=s,z.mode=t==="endless"?"endless":"stand";let n=new lr({chapter:s,up:Tt.up,light:e,endless:t==="endless",help:ne.autoColour,easy:ne.easy,seed:Date.now()%9973});z.stand=n,z.view=new Pa(Te,n,bs(),Wl()),z.view.resize(Te.w,Te.h),z.state="play",z.paused=!1,z.acc=0,z.fps=[],we.setMode("stand"),we.layout(Te.w,Te.h,ne,Kt.safe),we.active=!0,Kt.reset(),te.setScene(s.id,"stand"),z.heat=.6,Kt.sayBattle(2.8),te.event({type:"cry"}),Tt.stats.stands++,An()}function yx(s){for(let t of s.events)te.event(t),t.type==="wave"&&t.n>1&&Kt.show(s.endless?`Wave ${s.endlessN}`:`Wave ${t.n}`,s.endless&&s.endlessN%5===0?"Boss wave":"",1.4,"#fff"),t.type==="boss"&&(Kt.show(t.name,`${hn.battle.words}  (${hn.battle.english})`,2.6,"#ff8a6a"),te.event({type:"cry"}),z.heat=1),t.type==="coreBreak"&&Kt.pop("Core broken!",St[t.c].css),t.type==="hurt"&&_s(30),t.type==="bind"&&t.n>2&&Kt.pop(`Tied up ${t.n}!`,"#ffd23f"),t.type==="burst"&&(Kt.pop("RGB BURST!","#ffffff",!0),_s(80)),t.type==="waveClear"&&Kt.pop("Wave cleared","#a8ffb8"),t.type==="phase"&&Kt.show("The Mast hums louder","",1.6,"#c8d4ff"),t.type==="won"&&Mx(s),t.type==="lost"&&bx(s),t.type==="bossDown"&&s.endless&&(Kt.pop("Boss down!","#ffd23f",!0),z.heat=.6);s.boss&&s.boss.state!=="dead"&&(z.heat=1)}function Mx(s){let t=z.chapter,e=Tt.ch[t.id],n=!e.cleared,i=80+s.kills*2+(n?150:0);e.cleared=!0,Tt.light+=i,An(),Kt.show(`${t.name}`,"has its colour back",4,"#3bff7a"),Vl(4.2,()=>{if(z.stand!==s)return;z.state="result",we.active=!1;let r=ze[ze.indexOf(t)+1],a=!r;ln("fade",O("div",{class:"panel",style:"margin:auto auto 3vh;max-width:460px"},O("div",{class:"big",style:"margin-top:2px"},a?"The whole land is bright again":`${t.name} is bright again`),a?O("p",{style:"text-align:center"},"The Static Mast has fallen. From the pass to the low sea, the colour is back, and the lights are on in every village."):O("p",{class:"muted",style:"text-align:center"},"The village lights are back on. Next: "+r.name+"."),O("div",{class:"stats"},O("div",{},"Static cleared ",O("b",{},s.kills)),O("div",{},"Health left ",O("b",{},Math.round(s.p.hp))),O("div",{},"Earned ",ys(i)),O("div",{},"Total ",ys(Tt.light))),O("div",{class:"menu",style:"margin:8px auto 0"},r?Yt(`Drive to ${r.name}`,()=>ws(r,"story"),"main"):Yt("Back to the title",cn,"main"),Yt("Garage",Ms),Yt("Map",ui,"small"))))})}function bx(s){_s(120),Vl(1.8,()=>{if(z.stand!==s)return;z.state="result",we.active=!1,s.endless&&(Tt.standBest=Math.max(Tt.standBest,s.endlessN),Tt.light+=s.kills*2,An());let t=hn.defeat;ln("dim",O("div",{class:"panel",style:"margin:auto;max-width:440px;text-align:center"},O("div",{class:"cry",style:"margin-top:6px"},t.words),O("div",{style:"font-size:18px;margin-bottom:2px"},t.english),O("div",{class:"muted"},`${t.lang}, in Tony's own words`),s.endless?O("p",{},`You held the field to wave ${s.endlessN}. Best: wave ${Tt.standBest}.`):O("p",{class:"muted"},"Tip: match your arrow colour to the glowing cores, throw the bola into crowds, and call the truck when the boss lines up."),O("div",{class:"menu",style:"margin:8px auto 0"},Yt("Try again",()=>Qs(z.chapter,s.endless?"endless":"story",s.endless?[20,20,20]:z.light),"main"),Yt("Garage",Ms),Yt(s.endless?"Title":"Map",s.endless?cn:ui,"small"))))})}function Ms(){z.state!=="garage"&&(z.backTo=z.state==="title"?"title":"map"),z.state="garage",za();let s=O("div",{class:"paints"},ar.map(e=>{let n=Yt("",()=>{Tt.paint=e.id,An(),za(),Ms()},Tt.paint===e.id?"sel":"");return n.append(O("span",{class:"sw",style:`background:#${e.hex.toString(16).padStart(6,"0")}`}),O("span",{},e.name)),n})),t=O("div",{class:"ups"},or.map(e=>{let n=Tt.up[e.id]||0,i=ic(n),r=n>=Va;return O("div",{class:"upr"},O("div",{},O("div",{style:"font-weight:800"},`${e.group}: ${e.name}`),O("div",{class:"muted"},n?e.text(n):e.text(1).replace("+","next: +")),O("div",{class:"pips"},"\u25CF".repeat(n)+"\u25CB".repeat(Va-n))),Yt(r?"Max":`${i}`,()=>{Tt.light>=i&&!r&&(Tt.light-=i,Tt.up[e.id]=n+1,An(),te.event({type:"buy"}),Ms())},"small"+(!r&&Tt.light>=i?" gold":""),r||Tt.light<i))}));ln("fade",O("div",{class:"panel",style:"margin-top:auto"},O("div",{class:"row between"},O("h1",{},"Garage"),Yt("Done",()=>z.backTo==="map"?ui():cn(),"small")),O("div",{},"You have ",ys(Tt.light),O("span",{class:"muted"},"  (gather light on the Desert Runs and in the Stands)")),O("h2",{},"Truck paint"),s,O("h2",{},"Upgrades"),t))}function wx(){z.state="land",ln("dim",O("div",{class:"panel"},O("div",{class:"row between"},O("h1",{},"The Land of the Cahuilla"),Yt("Back",cn,"small")),O("div",{html:Ou()}),O("p",{},"Desert Light is set in the land around the San Jacinto Mountains, from the pass in the north to the low desert, the high slopes, the Salton Sea and the Santa Rosa Mountains. It is the homeland of the Cahuilla."),O("p",{},'Tony is Morongo, with Cahuilla heritage. He shared a museum display, "The Land of the Cahuilla," and this game takes its places from it: the mountain at the centre of everything, the Pass to the north, the Desert to the east, and the Mountain country to the south and west. Its brush houses inspired the villages you see beyond each Stand.'),O("div",{class:"quote"},`"${Wa.text}"`),O("div",{class:"who"},`${Wa.who}, from the display Tony shared`),O("h2",{},"Tony's words"),O("p",{},O("b",{class:"y"},hn.battle.words),` (${hn.battle.english}) is his cry at the start of every Stand. `,O("b",{class:"y"},hn.defeat.words),` (${hn.defeat.english}) is what he says when a Stand is lost. Both are ${hn.battle.lang}, in Tony's own words. The game uses no other Cahuilla words.`),O("p",{class:"muted"},"The Static, the gray rigs and every place name inside the game's story are made up. The pictures and words here are our own; nothing from the display is copied.")))}function Zl(s){let t=z.state;z.state="settings";let e=(r,a)=>O("div",{class:"seg"},a.map(([o,l])=>Yt(l,()=>{if(ne[r]=o,Gl(ne),Sx(),r==="tilt"&&o&&typeof DeviceOrientationEvent<"u"&&DeviceOrientationEvent.requestPermission)try{DeviceOrientationEvent.requestPermission().catch(()=>{})}catch{}Zl(s)},"small"+(ne[r]===o?" sel":"")))),n=r=>e(r,[[!0,"On"],[!1,"Off"]]),i=r=>{let a=O("input",{type:"range",min:0,max:1,step:.05,value:ne[r]});return a.addEventListener("input",()=>{ne[r]=+a.value,Gl(ne),te.setVolumes(ne.sfx,ne.music)}),a};ln("dim",O("div",{class:"panel"},O("div",{class:"row between"},O("h1",{},"Settings"),Yt("Done",()=>{z.state=t,s()},"small")),O("h2",{},"Driving"),O("div",{class:"set"},O("span",{},"Gas"),e("autoGas",[[!0,"Auto"],[!1,"Hold pedal"]]),O("span",{},"Tilt the phone to steer"),n("tilt")),O("h2",{},"The Stand"),O("div",{class:"set"},O("span",{},"Stick size"),e("stickSize",[["small","S"],["medium","M"],["large","L"]]),O("span",{},"Swap sticks (aim on the left)"),n("swap"),O("span",{},"Auto colour (arrows match the target)"),n("autoColour"),O("span",{},"Easier Stands"),n("easy")),O("h2",{},"Picture and sound"),O("div",{class:"set"},O("span",{},"Graphics"),e("quality",[["auto","Auto"],["low","Low"],["medium","Med"],["high","High"]]),O("span",{},"Glow"),n("bloom"),O("span",{},"Show touch controls"),n("showControls"),O("span",{},"Sound"),i("sfx"),O("span",{},"Music"),i("music"),O("span",{},"Vibration"),n("vibrate")),O("h2",{},"Save"),O("div",{class:"row"},Yt("Start over",()=>{window.confirm("Start over? This clears every chapter, your light and your upgrades.")&&(Tt=xs(),An(),cn())},"small"))))}function Sx(){Di=ne.quality==="auto"?Di:ne.quality,Te.setQuality(bs()),we.layout(Te.w,Te.h,ne,Kt.safe),z.stand&&(z.stand.help=ne.autoColour)}function tr(){if(z.state!=="play"||z.paused)return;z.paused=!0,we.releaseAll(),te.engine(!1),te.pause();let s=()=>{z.paused=!1,te.resume(),z.mode==="free"?_x(z.run):z.mode==="endless"?cn():ui()};ln("dim",O("div",{class:"big",style:"margin-top:12vh"},"Paused"),O("div",{class:"menu",style:"margin-top:4vh"},Yt("Resume",()=>{Fa(),z.paused=!1,te.resume()},"main"),z.mode==="drive"?Yt("Restart the run",()=>{te.resume(),ws(z.chapter,"story")}):"",z.mode==="stand"?Yt("Restart the Stand",()=>{te.resume(),Qs(z.chapter,"story",z.light)}):"",Yt("Settings",()=>Zl(()=>{z.state="play",Ex()}),"small"),Yt(z.mode==="free"?"End the drive":"Quit",s,"small")))}function Ex(){z.paused=!1,tr()}document.addEventListener("visibilitychange",()=>{document.hidden?(tr(),te.pause()):z.paused||te.resume()});var Du=performance.now();function Bu(s){requestAnimationFrame(Bu);let t=Math.min(.1,(s-Du)/1e3);if(Du=s,!z.paused){for(let e=vs.length-1;e>=0;e--)if(vs[e].t-=t,vs[e].t<=0){let n=vs[e].fn;vs.splice(e,1),n()}}if(z.view&&z.state==="play"&&!z.paused){we.takePause()&&tr(),z.acc+=t;let e=0;for(;z.acc>=1/60&&e<6;)if(z.acc-=1/60,e++,z.run&&(z.mode==="drive"||z.mode==="free")){let n=we.driveInput();Object.assign(z.run.input,n),z.run.step(1/60),xx(z.run)}else if(z.stand){let n=z.stand.input;we.standInput(n),n.col===-2&&(n.col=(z.stand.p.col+1)%3),z.stand.step(1/60),yx(z.stand)}z.acc>.5&&(z.acc=0),z.view.frame(t),z.run&&z.view instanceof Li?(Kt.drawDrive(z.run,t,ne),te.engine(!0,z.run.speed,z.run.input.gas,z.run.car.air,z.run.car.boosting)):z.stand&&Kt.drawStand(z.stand,t,ne),Tx(t)}else if(z.view&&!z.paused){if(z.run){z.run.autopilot(),z.acc+=t;let e=0;for(;z.acc>=1/60&&e<4;)z.acc-=1/60,e++,z.run.step(1/60);z.run.events.length=0}z.stand&&z.state==="result"&&z.stand.step(t),z.view.frame(t),z.state==="result"&&z.run&&z.view instanceof Li?Kt.drawDrive(z.run,t,Object.assign({},ne,{showControls:!1})):z.state==="result"&&z.stand?Kt.drawStand(z.stand,t,Object.assign({},ne,{showControls:!1})):Kt.clear(),te.engine((z.state==="result"&&z.mode==="drive",!1))}(!z.view||z.state!=="play")&&te.engine(!1),te.tick(t,z.state==="play"?z.heat:.3)}function Tx(s){if(ne.quality!=="auto"||(z.fps.push(s),z.fps.length<150))return;let t=z.fps.reduce((e,n)=>e+n,0)/z.fps.length;z.fps=[],t>1/40&&Di!=="low"&&(Di=Di==="high"?"medium":"low",Te.setQuality(bs()),Kt.pop(`Graphics set to ${Di} to keep it smooth`,"rgba(255,255,255,0.8)",!1,.6))}window.__desertPause=()=>{tr(),te.pause()};window.__desertResume=()=>{z.paused||te.resume()};window.__desertBack=()=>z.state==="play"?(z.paused?(Fa(),z.paused=!1,te.resume()):tr(),!0):z.state==="title"?!1:z.state==="settings"||z.state==="garage"||z.state==="land"||z.state==="story"||z.state==="map"?(cn(),!0):(ui(),!0);document.addEventListener("gesturestart",s=>s.preventDefault());!js&&location.protocol==="https:"&&"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));document.addEventListener("pointerdown",()=>te.unlock(),{capture:!0});ql();cn();requestAnimationFrame(Bu);var Nu=document.getElementById("loading");Nu&&Nu.remove();})();
