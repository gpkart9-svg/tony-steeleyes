(()=>{var Ye=[{id:"docks",name:"Saltmarsh Docks",sub:"Area 1",time:"Midnight",boss:"bulwark",blurb:"The Syndicate unloads stolen grid cores under the cranes. Get in quietly. That lasted four seconds.",sky:["#05070f","#10203a","#27324a"],fog:1186346,fogNear:18,fogFar:95,hemi:[7046840,1709072,.75],sun:[12044543,.85,[-.4,1,.35]],enemies:[["grunt",6],["hotshot",2],["brute",1.2],["rusher",1],["lobber",1],["courier",.5]]},{id:"train",name:"The Night Freight",sub:"Area 2",time:"Dusk",boss:"kestrel",blurb:"The cores are rolling east on a Syndicate freight. You jump the last car at sixty miles an hour.",sky:["#1b0f22","#7a3a3a","#f09a4e"],fog:6962490,fogNear:25,fogFar:140,hemi:[16761498,3809816,.85],sun:[16756848,1.15,[-.9,.35,-.6]],enemies:[["grunt",5],["hotshot",2.2],["brute",1],["rusher",1.4],["lobber",1.2],["drone",1.2],["courier",.5]]},{id:"tower",name:"Ossory Tower",sub:"Area 3",time:"3 AM",boss:"silk",blurb:"Madame Ossory runs the whole racket from the forty-fourth floor. Take the stairs. Every floor.",sky:["#06060d","#141a33","#2a2550"],fog:1381930,fogNear:14,fogFar:70,hemi:[14209791,2234918,.8],sun:[16773336,.7,[.3,1,.5]],enemies:[["grunt",5],["hotshot",2.4],["brute",1.2],["shield",1.3],["rusher",1],["sniper",.8],["courier",.5]]},{id:"roof",name:"Skyline Rooftops",sub:"Area 4",time:"Storm",boss:"spider",blurb:"Ossory is up top with the last core and a walking machine. It is raining. Of course it is raining.",sky:["#04050a","#14122a","#3a1d48"],fog:1709104,fogNear:16,fogFar:90,hemi:[10135295,2101802,.7],sun:[13154559,.7,[.5,1,.2]],enemies:[["grunt",4],["hotshot",2.6],["brute",1.3],["shield",1.1],["lobber",1],["drone",1.4],["sniper",1.1],["rusher",1],["courier",.5]]}],Ql={grunt:{name:"Grunt",hp:1,aim:1.25,acc:.42,burst:2,rof:.32,score:100,suit:3886174,trim:9085108,visor:8380671,speed:3.2},hotshot:{name:"Hotshot",hp:1,aim:.62,acc:.95,burst:1,rof:.25,score:150,suit:11739178,trim:16747114,visor:16765770,speed:4.2},brute:{name:"Brute",hp:4,aim:1.05,acc:.6,burst:1,rof:.5,score:300,suit:4864554,trim:14197322,visor:16738858,speed:2.2,big:1.18},rusher:{name:"Rusher",hp:1,aim:.55,acc:1,burst:1,rof:.6,score:150,suit:2894900,trim:9240410,visor:9240410,speed:6.2},lobber:{name:"Lobber",hp:1,aim:.9,acc:0,burst:1,rof:.5,score:150,suit:5921322,trim:14737520,visor:16777215,speed:3},shield:{name:"Shield",hp:2,aim:1.1,acc:.6,burst:1,rof:.4,score:250,suit:2304058,trim:6978216,visor:10138879,speed:1.6,shield:7},sniper:{name:"Sniper",hp:1,aim:1.55,acc:1,burst:1,rof:1,score:200,suit:1845794,trim:5614182,visor:16722474,speed:3},drone:{name:"Drone",hp:2,aim:1,acc:.55,burst:3,rof:.12,score:200,suit:3159100,trim:16726618,visor:16726618,speed:4,air:!0},courier:{name:"Courier",hp:1,aim:99,acc:0,burst:0,rof:1,score:250,suit:1993290,trim:5963674,visor:5963674,speed:5.5}},Tn={pistol:{name:"Pistol",mag:6,rof:.16,holdRof:.3,dmg:1,spread:0,pellets:1,auto:!1,color:"#ffe7a8"},smg:{name:"Stinger SMG",mag:30,total:90,rof:.085,holdRof:.085,dmg:1,spread:.012,pellets:1,auto:!0,color:"#7fe0ff"},shotgun:{name:"Breacher",mag:6,total:18,rof:.42,holdRof:.5,dmg:1,spread:.055,pellets:7,auto:!1,color:"#ffb36a"},magnum:{name:"Ninety Nine",mag:6,total:18,rof:.32,holdRof:.45,dmg:4,spread:0,pellets:1,auto:!1,pierce:!0,color:"#ff7aa8"}},Ba={bulwark:{name:"BULWARK",title:"Dock Foreman",hp:70},kestrel:{name:"KESTREL",title:"Syndicate Gunship",hp:80},silk:{name:"SILK",title:"Ossory's Blade",hp:55},spider:{name:"THE SPIDER",title:"Madame Ossory, piloting",hp:110}},yi={easy:{name:"Easy",aim:1.35,acc:.7,lives:7,time:1.25},normal:{name:"Normal",aim:1,acc:1,lives:5,time:1},hard:{name:"Hard",aim:.78,acc:1.15,lives:4,time:.85}},tc={control:"hold",holdFire:!0,aimAssist:"normal",sound:.9,music:.55,vibration:!0,quality:"high",difficulty:"normal",leftHanded:!1},ar=5;function or(s){let t=s>>>0||1,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:e,range:(i,r)=>i+(r-i)*e(),int:(i,r)=>i+Math.floor(e()*(r-i+1)),pick:i=>i[Math.floor(e()*i.length)],chance:i=>e()<i,sign:()=>e()<.5?-1:1,shuffle(i){for(let r=i.length-1;r>0;r--){let a=Math.floor(e()*(r+1));[i[r],i[a]]=[i[a],i[r]]}return i},weighted(i){let r=0;for(let o of i)r+=o[1];let a=e()*r;for(let o of i)if(a-=o[1],a<=0)return o[0];return i[i.length-1][0]}}}var An=(s,t)=>[s[0]+t[0],s[1]+t[1],s[2]+t[2]],Yn=(s,t)=>[s[0]-t[0],s[1]-t[1],s[2]-t[2]],pn=(s,t)=>[s[0]*t,s[1]*t,s[2]*t],Hi=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],Ha=(s,t)=>[s[1]*t[2]-s[2]*t[1],s[2]*t[0]-s[0]*t[2],s[0]*t[1]-s[1]*t[0]],ec=s=>Math.hypot(s[0],s[1],s[2]),vi=s=>{let t=ec(s)||1;return[s[0]/t,s[1]/t,s[2]/t]},ee=(s,t,e)=>s+(t-s)*e,ws=(s,t,e)=>[ee(s[0],t[0],e),ee(s[1],t[1],e),ee(s[2],t[2],e)],en=(s,t,e)=>s<t?t:s>e?e:s,ze=s=>s*s*(3-2*s),$n=(s,t)=>ec(Yn(s,t));function nc(s,t,e,n){let i=Yn(s,e),r=Hi(i,t),a=Hi(i,i)-n*n,o=r*r-a;if(o<0)return-1;let l=Math.sqrt(o),c=-r-l;return c<0&&(c=-r+l),c>=0?c:-1}function lr(s,t,e){let n=0,i=1e9;for(let[r,a,o,l]of[[s[0],t[0],e.x0,e.x1],[s[1],t[1],e.y0,e.y1],[s[2],t[2],e.z0,e.z1]]){if(Math.abs(a)<1e-9){if(r<o||r>l)return-1;continue}let c=(o-r)/a,h=(l-r)/a;if(c>h){let u=c;c=h,h=u}if(c>n&&(n=c),h<i&&(i=h),n>i)return-1}return n}function ic(s,t){let e=s.length-1,n=en(t,0,1)*e,i=Math.min(e-1,Math.floor(n)),r=n-i,a=s[Math.max(0,i-1)],o=s[i],l=s[i+1],c=s[Math.min(e,i+2)],h=r*r,u=h*r;return[0,1,2].map(f=>.5*(2*o[f]+(-a[f]+l[f])*r+(2*a[f]-5*o[f]+4*l[f]-c[f])*h+(-a[f]+3*o[f]-3*l[f]+c[f])*u))}var Ae=34,Va=1.62,Pu=.88;function Ga(s){let t=s.rot?s.d:s.w,e=s.rot?s.w:s.d;return{x0:s.x-t/2,x1:s.x+t/2,y0:s.y,y1:s.y+s.h,z0:s.z-e/2,z1:s.z+e/2}}function Iu(s,t,e=0){return s.x0-e<t.x1&&s.x1+e>t.x0&&s.z0-e<t.z1&&s.z1+e>t.z0&&s.y0<t.y1&&s.y1>t.y0}function Lu(s,t,e,n,i,r=.35){let a=0,o=1,l=e-s,c=n-t;for(let[h,u,f,d]of[[s,l,i.x0-r,i.x1+r],[t,c,i.z0-r,i.z1+r]]){if(Math.abs(u)<1e-9){if(h<f||h>d)return!1;continue}let g=(f-h)/u,x=(d-h)/u;if(g>x&&([g,x]=[x,g]),a=Math.max(a,g),o=Math.min(o,x),a>o)return!1}return!0}var Xa=class{constructor(t,e,n,i,r,a,o){this.zone=t,this.rng=e,this.z0=n,this.zNext=a,this.laneA=i,this.laneB=r,this.lookX=o??i,this.props=[],this.spots=[],this.solids=[],this.barrels=[],this.decor=[]}cone(t){let e=Math.max(0,this.z0-t);return{c:this.laneA+(this.lookX-this.laneA)*e/16,half:.33*e+.25}}rx(t,e=1){let n=this.cone(t);return n.c+this.rng.range(-1,1)*n.half*e}inCone(t,e,n=1){let i=this.cone(e);return Math.abs(t-i.c)<=i.half*n}laneX(t){let e=(this.z0-t)/(this.z0-this.zNext);return this.laneA+(this.laneB-this.laneA)*Math.max(0,Math.min(1,e))}fits(t,e=1.25){let n=Ga(t);for(let i of[n.z0,(n.z0+n.z1)/2,n.z1]){let r=this.laneX(i);if(n.x0<r+e&&n.x1>r-e)return!1}for(let i of this.solids)if(Iu(n,i,.6))return!1;return!(this.waterSide&&(this.waterSide>0?n.x1>this.waterSide*4.6:n.x0<this.waterSide*4.6))}add(t,{solid:e=!0,lanePad:n,force:i=!1}={}){if(!i&&e&&!this.fits(t,n))return null;if(this.props.push(t),e){let r=Ga(t);r.kind=t.k,this.solids.push(r),t.box=r}return t}decorProp(t){return this.props.push(t),t}spotsFor(t,{side:e=!0,rise:n=!0,y:i=0}={}){let r=t.box||Ga(t),a=(r.x0+r.x1)/2,o=r.z0-.55,c=r.y1-(t.y||0);if(n&&c>.7&&c<1.45&&this.spots.push({type:"rise",hide:[a+this.rng.range(-.3,.3),i||t.y,o],show:null,crouch:!0}),e&&c>=1.45)for(let h of[-1,1]){let u=h<0?r.x0-.5:r.x1+.5;this.spots.push({type:"side",hide:[h<0?r.x0+.45:r.x1-.45,i||t.y,o],show:[u,i||t.y,o+.15],crouch:!1})}}runSpot(t,e,n,i){let r=i*12,a=n-this.rng.range(0,3);for(let o of this.solids)if(o.y0<e+1&&o.y1>e+.2&&Lu(r,a,t,n,o))return!1;return this.spots.push({type:"run",from:[r,e,a],show:[t,e,n]}),!0}},Es={containers:[12075566,3043256,3967570,14191146,8010378,9080726,2067082]};function qa(s){let t=s.rng;for(let e of[-1,1])for(let n=s.z0+2;n>s.z0-Ae-2;n-=6.4){let i=t.int(1,3);for(let r=0;r<i;r++)s.decorProp({k:"container",x:e*t.range(11.5,12.5),y:r*2.6,z:n-t.range(0,.6),w:2.44,h:2.6,d:6.1,color:t.pick(Es.containers),doors:t.chance(.3)})}}function hr(s,t,e=0,n="lamp"){for(let i=0;i<t;i++){let r=s.z0-s.rng.range(6,30),a=s.rng.sign(),o=s.laneX(r)+a*s.rng.range(3.2,8);s.decorProp({k:n,x:o,y:e,z:r,h:7.5,s:a})}}function Jn(s,t,e=[7,27],n=8.5){let i=s.rng;for(let r=0;r<t*6&&t>0;r++){let a=s.z0-i.range(e[0],e[1]),o=n<5?s.laneX(a)+i.range(-n,n):s.rx(a,1.1),c=i.chance(.45)?{k:"crates",x:o,y:0,z:a,w:i.range(1.8,2.6),h:i.chance(.5)?1.15:2.1,d:1.3}:{k:"crate",x:o,y:0,z:a,w:1.15,h:1.15,d:1.15};s.add(c)&&(s.spotsFor(c),t--)}}function Kn(s,t){let e=s.rng;for(let n=0;n<t*8&&t>0;n++){let i=s.z0-e.range(8,26),r=s.rx(i,.95),a={k:"barrel",x:r,y:0,z:i,w:.62,h:.95,d:.62};s.add(a,{lanePad:1})&&(s.barrels.push({x:r,y:.5,z:i,r:.45,alive:!0,id:s.barrels.length}),t--)}}function Zn(s,t,e=0){let n=s.rng;for(let i=0;i<t*6&&t>0;i++){let r=s.z0-n.range(10,24),a=s.rx(r,.85),o=a<s.laneX(r)?-1:1;s.runSpot(a,e,r,n.chance(.75)?o:-o)&&t--}}function sc(s,t,e,n=[38,52]){for(let i=0;i<t;i++){let r=s.z0-s.rng.range(n[0],n[1]),a=s.laneX(s.z0-20)+s.rng.range(-6,6);s.spots.push({type:"far",show:[a,e,r],hide:[a,e-1.2,r]})}}function cr(s,t){for(let e=0;e<t;e++){let n=s.z0-s.rng.range(9,20);s.spots.push({type:"air",show:[s.rx(n,.8),s.rng.range(3,6),n],hide:[s.rng.sign()*14,7,n-6]})}}function Wa(s,t,e,n,i,r,a={}){let o={k:a.kind||"catwalk",x:t,y:n-.25,z:e,w:i,h:.25,d:r,legs:!0,theme:s.zone.id};s.add(o,{lanePad:.8,force:a.force});let l={k:"rail",x:t,y:n,z:e+r/2-.08,w:i,h:1.05,d:.12};s.add(l,{force:!0,lanePad:0});let c=Math.max(1,Math.floor(i/2.4));for(let h=0;h<c;h++)s.spots.push({type:"rise",hide:[t-i/2+(h+.5)*(i/c),n,e+r/2-.6],crouch:!0,high:!0});return o}var rc={docks:{yard(s){let t=s.rng;qa(s);for(let e=0;e<4;e++){let n=s.z0-t.range(9,26),i=s.rx(n,1.15),r=t.chance(.6)?1:0,a={k:"container",x:i,y:0,z:n,w:2.44,h:2.6,d:6.1,rot:r,color:t.pick(Es.containers)};if(s.add(a))if(s.spotsFor(a),t.chance(.4)){let o={k:"container",x:i,y:2.6,z:n,w:2.44,h:2.6,d:6.1,rot:r,color:t.pick(Es.containers)};s.add(o,{force:!0})}else{let o=a.box;s.spots.push({type:"rise",hide:[(o.x0+o.x1)/2,2.6,o.z1-.6],crouch:!0,high:!0,roof:!0})}}Jn(s,3),Kn(s,t.int(1,2)),Zn(s,2),hr(s,2),s.decorProp({k:"crane",x:t.sign()*t.range(6,9),y:0,z:s.z0-t.range(30,38),h:22})},warehouse(s){let t=s.rng;qa(s);let e=s.z0-t.range(25,28);s.decorProp({k:"warehouse",x:0,y:0,z:e-3,w:26,h:9,d:6,doorX:s.laneX(e)+t.range(-3,3)}),s.spots.push({type:"stand",show:[s.laneX(e)+t.range(-1.5,1.5),0,e-.4],hide:[s.laneX(e),0,e-5],door:!0}),Wa(s,s.laneX(e)+t.range(-3,3),e-.2,4.2,9,1.6,{force:!0}),Jn(s,4,[8,22]),Kn(s,2),Zn(s,2);let n=s.z0-t.range(11,20),i={k:"forklift",x:s.rx(n),y:0,z:n,w:1.3,h:2.1,d:2.6};s.add(i)&&s.spotsFor(i),hr(s,2)},pier(s){let t=s.rng,e=t.sign();s.waterSide=e,s.decorProp({k:"water",x:e*20.4,y:-1.2,z:s.z0-Ae/2,w:30,h:0,d:Ae+10}),s.decorProp({k:"pieredge",x:e*5.4,y:0,z:s.z0-Ae/2,w:1,h:.4,d:Ae+4});let n=s.z0-t.range(18,24);s.decorProp({k:"ship",x:e*11.4,y:-1.2,z:n,w:9,h:5.5,d:26});for(let i=0;i<3;i++)s.spots.push({type:"rise",hide:[e*7.5,4.3,n+t.range(-8,5)],crouch:!0,high:!0,faceX:!0});for(let i=s.z0-4;i>s.z0-Ae;i-=t.range(5,8))s.decorProp({k:"bollard",x:e*5.1,y:0,z:i,w:.4,h:.6,d:.4});for(let i=s.z0+2;i>s.z0-Ae-2;i-=6.4)for(let r=0;r<t.int(1,3);r++)s.decorProp({k:"container",x:-e*10.5,y:r*2.6,z:i,w:2.44,h:2.6,d:6.1,color:t.pick(Es.containers)});Jn(s,4),Kn(s,2),Zn(s,2),hr(s,3)}},train:{flatcars(s){let t=s.rng;for(let e=0;e<4;e++){let n=s.z0-5-e*7.5,i=-2.6,r=t.pick(["gondola","gondola","boxcar","flat"]),a={k:"railcar",kind:r,x:i,y:0,z:n,w:3,h:r==="boxcar"?3.4:r==="gondola"?1.25:.1,d:7,color:t.pick([6958110,3820122,5921330,8018474])};if(s.add(a,{force:!0}),r==="gondola")for(let o=0;o<2;o++)s.spots.push({type:"rise",hide:[i+t.range(-.6,.6),0,n+t.range(-2.5,2.5)],crouch:!0});else r==="boxcar"?(s.spots.push({type:"rise",hide:[i,3.4,n+t.range(-2.5,2.5)],crouch:!0,high:!0,roof:!0}),s.spots.push({type:"side",hide:[i+.2,0,n-3.7],show:[i+1.95,0,n-3.9]})):Du(s,i,n,2)}Jn(s,3,[8,26],3.5),Kn(s,1);for(let e=0;e<2;e++){let n=s.z0-t.range(12,24);s.spots.push({type:"run",from:[s.laneX(n)+t.range(-1,1),0,n-12],show:[s.laneX(n)+t.range(-1.5,1.5),0,n]})}cr(s,3)},boxcars(s){let t=s.rng;for(let e=0;e<4;e++){let n=s.z0-5-e*7.5;for(let i of[-2.6,5.8]){let r=t.pick(["boxcar","tanker","gondola"]);s.add({k:"railcar",kind:r,x:i,y:0,z:n,w:3,h:r==="boxcar"?3.4:r==="tanker"?3:1.25,d:7,color:t.pick([6958110,3820122,5921330,2771514])},{force:!0}),r==="gondola"?s.spots.push({type:"rise",hide:[i,0,n+t.range(-2,2)],crouch:!0}):s.spots.push({type:"rise",hide:[i,r==="tanker"?3:3.4,n+t.range(-2,2)],crouch:!0,high:!0,roof:!0})}}Jn(s,4,[8,26],3.6),Kn(s,1),cr(s,3);for(let e=0;e<2;e++){let n=s.z0-t.range(12,24);s.spots.push({type:"run",from:[s.laneX(n),0,n-14],show:[s.laneX(n)+t.range(-1.2,1.2),0,n]})}}},tower:{office(s){let t=s.rng;ur(s);for(let e=0;e<9;e++){let n=s.z0-t.range(7,27),i=s.rx(n,1.1),r=t.chance(.7)?{k:"desk",x:i,y:0,z:n,w:t.range(1.8,2.6),h:1.05,d:.95}:{k:"cubicle",x:i,y:0,z:n,w:2.4,h:1.55,d:.2};s.add(r)&&s.spotsFor(r)}for(let e=0;e<4;e++){let n={k:"pillar",x:t.sign()*t.range(3,7.5),y:0,z:s.z0-t.range(9,27),w:1,h:4.2,d:1};s.add(n)&&s.spotsFor(n)}Zn(s,2),Kn(s,t.int(0,1))},atrium(s){let t=s.rng;ur(s,!0);let e=s.z0-t.range(19,24);Wa(s,0,e,4.2,15,2.2,{force:!0,kind:"balcony"});for(let i=0;i<5;i++){let r=s.z0-t.range(7,17),a=s.rx(r,1.1),o=t.chance(.5)?{k:"planter",x:a,y:0,z:r,w:2.2,h:1,d:1}:{k:"sofa",x:a,y:0,z:r,w:2.2,h:.95,d:.95};s.add(o)&&s.spotsFor(o)}let n={k:"reception",x:s.laneX(e+4)+t.sign()*t.range(3,4.5),y:0,z:e+3,w:4,h:1.2,d:1.2};s.add(n)&&s.spotsFor(n),Zn(s,2),s.spots.push({type:"stand",show:[s.laneX(e)+t.range(-2,2),0,e-2.5],hide:[s.laneX(e),0,e-6],door:!0})},servers(s){let t=s.rng;ur(s);for(let e=0;e<3;e++){let n=s.z0-9-e*6;for(let i of[-1,1]){let a={k:"servers",x:s.laneX(n)+i*t.range(3,4.5)+i*1.2,y:0,z:n,w:3.6,h:2.2,d:.9};s.add(a)&&s.spotsFor(a)}}Jn(s,2,[8,26],7),Zn(s,3)}},roof:{rooftop(s){let t=s.rng;Ya(s);for(let n=0;n<5;n++){let i=s.z0-t.range(8,27),r=s.rx(i,1.1),a=t.chance(.6)?{k:"ac",x:r,y:0,z:i,w:t.range(1.8,2.8),h:t.chance(.5)?1.2:1.9,d:1.6}:{k:"vent",x:r,y:0,z:i,w:1.4,h:1.1,d:1.4};s.add(a)&&s.spotsFor(a)}let e={k:"watertower",x:t.sign()*t.range(5,8),y:0,z:s.z0-t.range(20,26),w:3.2,h:5,d:3.2};s.add(e,{lanePad:2})&&s.spots.push({type:"rise",hide:[e.x,5,e.z+1.1],crouch:!0,high:!0}),Zn(s,2),Kn(s,1),sc(s,2,9),cr(s,2)},neon(s){let t=s.rng;Ya(s);let e=s.z0-t.range(21,25);s.decorProp({k:"neonsign",x:s.laneX(e),y:3.6,z:e-1.4,w:12,h:3.2,d:.4,text:t.pick(["NOODLE KING","HOTEL ARGENT","LUCKY 9","CINEMA","BLUE MOON"])}),Wa(s,s.laneX(e),e,3.6,12,1.4,{force:!0});let n={k:"stairhut",x:s.laneX(e-3)+t.sign()*5,y:0,z:e+4,w:3,h:3,d:3};s.add(n)&&s.spotsFor(n),Jn(s,2);for(let i=0;i<3;i++){let r=s.z0-t.range(8,17),a={k:"ac",x:s.rx(r,1.1),y:0,z:r,w:2.2,h:1.2,d:1.5};s.add(a)&&s.spotsFor(a)}Zn(s,2),sc(s,2,10),cr(s,2)}}};function Du(s,t,e,n){for(let i=0;i<n;i++){let r={k:"crate",x:t+s.rng.range(-.8,.8),y:0,z:e+s.rng.range(-2.5,2.5),w:1.15,h:1.15,d:1.15};s.add(r,{lanePad:.5})&&s.spotsFor(r)}}function ur(s,t){let e=t?9:4.4;s.decorProp({k:"office",x:0,y:0,z:s.z0-Ae/2,w:22,h:e,d:Ae+.02,tall:!!t})}function Ya(s){s.decorProp({k:"roofdeck",x:0,y:0,z:s.z0-Ae/2,w:24,h:0,d:Ae+.02});for(let t of[-1,1])s.decorProp({k:"parapet",x:t*11.6,y:0,z:s.z0-Ae/2,w:.5,h:1.1,d:Ae+.02})}var Uu={docks:"barrier",train:"crate",tower:"desk",roof:"ac"},Nu={bulwark(s){qa(s);for(let t of[-6,0,6])s.add({k:"container",x:t,y:0,z:s.z0-24,w:2.44,h:2.6,d:6.1,rot:1,color:Es.containers[t/6+1|0]},{force:!0});hr(s,3),Kn(s,3),s.decorProp({k:"crane",x:-7,y:0,z:s.z0-36,h:22})},kestrel(s){for(let t=0;t<4;t++)s.add({k:"railcar",kind:"flat",x:-2.6,y:0,z:s.z0-5-t*7.5,w:3,h:.1,d:7,color:3820122},{force:!0});Jn(s,2,[8,20],3)},silk(s){ur(s,!0);for(let t of[-5,5]){let e={k:"pillar",x:t,y:0,z:s.z0-14,w:1.1,h:9,d:1.1};s.add(e,{force:!0})}},spider(s){Ya(s),s.decorProp({k:"helipad",x:0,y:.02,z:s.z0-22,w:12,h:0,d:12});for(let t of[-7,7])s.add({k:"ac",x:t,y:0,z:s.z0-12,w:2.2,h:1.2,d:1.5},{force:!0})}};function ac(s,t){switch(s){case"rusher":case"courier":return t.type==="run";case"sniper":return t.type==="far"||t.high&&t.type==="rise";case"drone":return t.type==="air";case"shield":return t.type==="run"||t.type==="stand";case"lobber":return t.type==="rise"||t.type==="side";default:return t.type!=="air"&&t.type!=="far"}}function ku(s,t,e,n,i){let r=n<1.4?2:s.int(2,3),a=[],o=new Set,l=0;for(let c=0;c<r;c++){let h=Math.min(7,Math.round(2+n*1.2+s.range(0,1.6)+c*.5)),u=[];for(let f=0;f<h;f++){let d=s.weighted(t.enemies);d==="courier"&&(c===0||s.chance(.5))&&(d="grunt"),(d==="brute"||d==="shield")&&n<1&&(d="grunt");let g=e.map((m,p)=>p).filter(m=>ac(d,e[m])&&!o.has(m+":"+c));if(g.length||(d="grunt",g=e.map((m,p)=>p).filter(m=>ac("grunt",e[m])&&!o.has(m+":"+c))),!g.length)continue;let x=s.pick(g);o.add(x+":"+c),u.push({type:d,spot:x,delay:f*s.range(.35,.9)+(f===0?.2:0)}),l++}a.push(u)}return{waves:a,count:l}}function oc(s,t,e){let n=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],i=Math.hypot(...n),r=n.map(a=>a/i);for(let a of e){let o=lr(s,r,a);if(o>=0&&o<i-.25)return!1}return!0}function lc(s,t,{difficulty:e="normal",loop:n=0}={}){let i=Ye[s%Ye.length],r=or(t*7919+s*131+17),a=yi[e]||yi.normal,o=Object.keys(rc[i.id]),l=[],c=[];for(let d=0;d<ar;d++){c.length||(c=r.shuffle(o.slice()));let g=c.pop();g===l[d-1]&&c.length&&(c.unshift(g),g=c.pop()),l.push(g)}let h=ar+1,u=[];for(let d=0;d<=h;d++)u.push(i.id==="train"?1.7:d===0?0:r.range(-2.4,2.4));let f=[];for(let d=0;d<h;d++){let g=d===h-1?i.boss:null,x=-d*Ae,m=i.id==="train"?u[d]-1.6:u[d]*.6+(u[d+1]-u[d])*.25,p=new Xa(i,r,x,u[d],u[d+1],x-Ae,m),M={k:"cover",kind:Uu[i.id],x:u[d],y:0,z:x-.95,w:2.1,h:1.12,d:.9};p.add(M,{force:!0}),g?Nu[g](p):rc[i.id][l[d]](p),p.spots=p.spots.filter(E=>{if(E.type==="air")return!0;let D=E.type==="rise"?E.hide:E.show;return D&&p.inCone(D[0],D[2],.92)&&p.z0-D[2]>4.5&&oc([u[d],Va,x],[D[0],D[1]+1.62,D[2]],p.solids)&&oc([u[d],Va,x],[D[0],D[1]+1.3,D[2]],p.solids)});let _=Math.min(3.2,.55+s*.45+d*.2+n*.9),{waves:T,count:C}=g?{waves:[],count:0}:ku(r,i,p.spots,_,a),A=i.id==="train"?1.8:2.2;f.push({i:d,zone:i.id,template:g?"boss":l[d],boss:g,Z:x,laneX:u[d],nextLaneX:u[d+1],eye:[u[d],Va,x],duck:[u[d],Pu,x+.15],look:[m,A,x-16],props:p.props,solids:p.solids,spots:p.spots,barrels:p.barrels,waves:T,enemyCount:C,time:Math.round((g?90:18+C*3.2)*a.time),level:_})}return{zone:i,index:s,stops:f,seed:t,loop:n}}var Vi=class{constructor(t,e,n){this.type=t,this.g=e,this.stop=n;let i=Ba[t],r=(e.diffKey==="hard"?1.2:e.diffKey==="easy"?.8:1)*(1+.35*e.loop);this.name=i.name,this.title=i.title,this.maxHp=Math.round(i.hp*r),this.hp=this.maxHp,this.dead=!1,this.deadT=0,this.t=0,this.st=0,this.state="idle",this.flash=0,this.stagger=0,this.tele=null,this.dmgInState=0,this.phase2=!1,this.anim=0,this.Z=n.Z,this.lane=n.laneX}get rng(){return this.g.rng}set(t){this.state=t,this.st=0,this.dmgInState=0}telegraph(t,e,n){this.tele={left:t,total:t,kind:e,pos:n},this.g.emit("aim",{boss:!0,kind:e})}threats(){return this.tele&&this.tele.left>0?[{pos:this.tele.pos||this.center(),left:this.tele.left,total:this.tele.total,kind:this.tele.kind}]:[]}hit(t,e,n){this.dead||this.state==="intro"||(t.part==="armor"?(this.g.emit("impact",{pos:n,metal:!0,n:[0,0,1]}),this.hp-=e*.25):this.hp-=e,this.flash=.1,this.dmgInState+=e,this.g.emit("bossHit",{pos:n,weak:(t.mult||1)>1.5}),!this.phase2&&this.hp<this.maxHp*.5&&(this.phase2=!0,this.g.emit("bossPhase"),this.onPhase2&&this.onPhase2()),this.hp<=0&&(this.hp=0,this.dead=!0,this.deadT=0,this.tele=null,this.g.emit("bossDown",{pos:this.center()}),this.g.addScore(5e3,this.center())))}baseUpdate(t,e){return this.t+=t,this.st+=t,this.anim+=t,this.flash>0&&(this.flash-=t),this.dead?(this.deadT+=t,this.deadT<2.4&&Math.random()<t*6&&this.g.emit("explode",{pos:this.center().map((n,i)=>n+(Math.random()-.5)*(i===1?1.5:2.5)),big:!1}),!0):(this.tele&&(this.tele.left-=t,this.tele.pos===void 0&&(this.tele.pos=this.center())),e?(this.state="intro",!0):(this.state==="intro"&&this.set("idle"),!1))}strike(t){this.tele=null,this.g.hurtPlayer(t,this.center())}checkStagger(t){return this.dmgInState>=t?(this.tele=null,this.g.emit("bossStagger",{pos:this.center()}),this.set("stagger"),!0):!1}},$a=class extends Vi{constructor(...t){super(...t),this.x=this.lane,this.y=0,this.z=this.Z-20,this.tx=this.x,this.spin=0,this.yaw=0}center(){return[this.x,this.y+2.2,this.z]}parts(){return[{c:[this.x,2.78,this.z+.05],r:.28,part:"head",mult:2},{c:[this.x-.1,2.05,this.z+.52],r:.22,part:"core",mult:3},{c:[this.x,1.85,this.z],r:.72,part:"body",mult:1},{c:[this.x,.85,this.z],r:.55,part:"legs",mult:.7},{c:[this.x+.9,1.5,this.z+.6],r:.42,part:"armor",mult:.25}].map(e=>({...e,r:e.r*(1.7/1.7)}))}update(t,e){if(this.baseUpdate(t,e)){e&&(this.z=ee(this.Z-30,this.Z-20,ze(en(this.t/2.2,0,1))));return}let n=this.g,i=this.phase2?1.35:1;this.spin*=Math.exp(-2*t);let r=(a,o,l)=>{let c=a-this.x,h=o-this.z,u=Math.hypot(c,h);return this.walking=u>.05,u<l*t?(this.x=a,this.z=o,!0):(this.x+=c/u*l*t,this.z+=h/u*l*t,!1)};switch(this.state){case"idle":this.st>.6/i&&this.choose();break;case"walk":r(this.tx,this.tz,2.6*i)&&this.choose(!0);break;case"spin":if(this.spin=Math.min(1,this.spin+t*2),this.checkStagger(7))break;this.st>=this.wind&&(this.strike("shot"),this.set("spray"));break;case"spray":this.spin=1,Math.random()<t*22&&n.emit("miss",{from:[this.x+.9,1.6,this.z+.8],to:[n.cam.pos[0]+(Math.random()-.5)*2.4,n.cam.pos[1]-Math.random()*.8,n.cam.pos[2]-1]}),this.st>1.3&&this.set("idle");break;case"grenade":this.st>.5&&!this.thrown1&&(this.thrown1=!0,this.lob()),this.st>1.1&&!this.thrown2&&(this.thrown2=!0,this.phase2&&this.lob()),this.st>1.6&&this.set("idle");break;case"charge":r(this.lane+.6,this.Z-4,5.2)&&(this.set("slam"),this.telegraph(.85,"melee",[this.x,2,this.z]));break;case"slam":if(this.checkStagger(8))break;this.st>=.85&&(this.strike("melee"),n.cam.shake=1,this.set("backoff"));break;case"backoff":r(this.lane+this.rng.range(-4,4),this.Z-20,3.4)&&this.set("idle");break;case"stagger":this.st>1.1&&this.set("idle");break}}choose(t){let e=this.rng;if(!t&&e.chance(.45)){this.tx=this.lane+e.range(-4.5,4.5),this.tz=this.Z-e.range(18,22),this.set("walk");return}let n=e.weighted([["spin",5],["grenade",2.2],["charge",this.phase2?1.6:0]]);n==="spin"?(this.wind=(this.phase2?1.05:1.35)*this.g.diff.aim,this.set("spin"),this.telegraph(this.wind,"shot",[this.x+.9,1.6,this.z+.8])):n==="grenade"?(this.thrown1=this.thrown2=!1,this.set("grenade")):this.set("charge")}lob(){let t=this.g,e=[this.x-.6,3.1,this.z],n=[t.cam.pos[0]+this.rng.range(-.6,.6),this.stop.eye[1]-.45,t.cam.pos[2]-1.1];t.projectiles.push({kind:"grenade",from:e,to:n,pos:e.slice(),t:0,T:1.6,arc:4,hp:1,shootable:!0,lethal:!0,hitR:.5}),t.emit("throw",{from:e})}},Za=class extends Vi{constructor(...t){super(...t),this.ph=0,this.x=this.lane-14,this.y=8,this.z=this.Z-24,this.yaw=0,this.bank=0,this.dropped=0}center(){return[this.x,this.y,this.z]}parts(){let t=[Math.sin(this.yaw),0,Math.cos(this.yaw)];return[{c:[this.x+t[0]*1.6,this.y-.2,this.z+t[2]*1.6],r:.95,part:"cockpit",mult:2},{c:[this.x,this.y+.1,this.z],r:1.35,part:"body",mult:1},{c:[this.x,this.y+1.15,this.z],r:.55,part:"rotor",mult:1.6},{c:[this.x-t[0]*3.2,this.y+.3,this.z-t[2]*3.2],r:.7,part:"tail",mult:1.2}]}update(t,e){if(this.baseUpdate(t,e)){if(e){let c=ze(en(this.t/2.4,0,1));this.x=ee(this.lane-18,this.lane-2,c),this.y=ee(4,8,c)}else this.dead&&(this.y-=t*(1+this.deadT*3),this.yaw+=t*3);this.aimYaw();return}let n=this.g,i=this.phase2?1.3:1;this.ph+=t*.38*i;let r=this.lane-1+Math.sin(this.ph)*6.5,a=7.5+Math.sin(this.ph*1.9)*1.3,o=this.Z-22+Math.cos(this.ph*.8)*3.5,l=1-Math.exp(-1.6*t);switch(this.bank=ee(this.bank,(r-this.x)*.25,l),this.x=ee(this.x,r,l),this.y=ee(this.y,a,l),this.z=ee(this.z,o,l),this.aimYaw(),this.state){case"idle":this.st>1.1/i&&this.choose();break;case"gun":if(this.checkStagger(9))break;this.st>=this.wind&&(this.strike("shot"),this.set("spray"));break;case"spray":Math.random()<t*24&&n.emit("miss",{from:this.center(),to:[n.cam.pos[0]+(Math.random()-.5)*3,n.cam.pos[1]-Math.random(),n.cam.pos[2]-1.2]}),this.st>1.2&&this.set("idle");break;case"rockets":{let c=this.phase2?4:3,h=Math.floor(this.st/.42);for(;this.fired<Math.min(c,h+1)&&this.st>.4;)this.fired++,this.rocket();this.st>c*.42+.6&&this.set("idle");break}case"drop":this.st>.8&&!this.didDrop&&(this.didDrop=!0,this.dropTroops()),this.st>1.6&&this.set("idle");break;case"stagger":this.st>1&&this.set("idle");break}}aimYaw(){let t=this.g.cam.pos;this.yaw=Math.atan2(t[0]-this.x,t[2]-this.z)}choose(){let t=this.rng,e=this.g.enemies.filter(i=>i.state!=="dead").length,n=t.weighted([["gun",4],["rockets",3],["drop",e<2&&this.dropped<4?1.6:0]]);n==="gun"?(this.wind=(this.phase2?1:1.3)*this.g.diff.aim,this.set("gun"),this.telegraph(this.wind,"shot")):n==="rockets"?(this.fired=0,this.set("rockets")):(this.didDrop=!1,this.set("drop"))}rocket(){let t=this.g,e=[this.x+(this.fired%2?1:-1)*1.2,this.y-.5,this.z],n=[t.cam.pos[0]+this.rng.range(-.4,.4),this.stop.eye[1]-.2,t.cam.pos[2]-1.2];t.projectiles.push({kind:"rocket",from:e,to:n,pos:e.slice(),t:0,T:1.9*this.g.diff.aim,arc:.6,ease:!0,hp:1,shootable:!0,lethal:!0,hitR:.5}),t.emit("rocketLaunch",{from:e})}dropTroops(){let t=this.g;for(let e=0;e<2;e++){let n=this.Z-9-e*7.5+this.rng.range(-1.5,1.5),i={type:"rise",hide:[-2.6+this.rng.range(-.6,.6),0,n],crouch:!0};t.stop.spots.push(i),t.spawn({type:e?"grunt":"hotshot",spot:t.stop.spots.length-1,wave:9}),this.dropped++}t.emit("drop",{pos:this.center()})}},Ja=class extends Vi{constructor(...t){super(...t),this.x=this.lane,this.y=0,this.z=this.Z-18,this.size=1.05,this.crouch=0,this.lean=0,this.pose="stand",this.jump=0}center(){return[this.x,this.y+1.2,this.z]}parts(){let t=this.size,e=this.crouch;return[{c:[this.x+this.lean,this.y+(1.65-.6*e)*t,this.z],r:.19,part:"head",mult:2},{c:[this.x+this.lean*.7,this.y+(1.28-.5*e)*t,this.z],r:.3,part:"body",mult:1},{c:[this.x,this.y+(.8-.35*e)*t,this.z],r:.3,part:"legs",mult:.8}]}update(t,e){if(this.baseUpdate(t,e)){e&&(this.pose="pose"),this.dead&&(this.pose="down");return}let n=this.g,i=this.phase2?1.3:1;switch(this.lean=ee(this.lean,0,1-Math.exp(-8*t)),this.state){case"idle":this.pose="stand",this.st>.5/i&&this.choose();break;case"dash":{let r=en(this.st/this.dashT,0,1),a=ze(r);this.x=ee(this.from[0],this.to[0],a),this.z=ee(this.from[2],this.to[2],a),this.y=Math.sin(r*Math.PI)*(this.flip?1.6:.2),this.pose=this.flip?"flip":"dash",this.crouch=.3,r>=1&&(this.y=0,this.crouch=0,this.set(this.after||"idle"),this.after=null);break}case"windup":if(this.pose="throw",this.checkStagger(5))break;this.st>this.wind&&(this.throwKnives(),this.set("recover"));break;case"recover":this.st>.5&&this.set("idle");break;case"slash":if(this.pose="slash",this.checkStagger(5))break;this.st>this.wind&&(this.strike("melee"),this.dashTo([this.lane+this.rng.sign()*5,0,this.Z-15],.55,!0));break;case"stagger":this.pose="stagger",this.st>.9&&this.set("idle");break}}dashTo(t,e,n,i){this.from=[this.x,0,this.z],this.to=t,this.dashT=e,this.flip=n,this.after=i,this.set("dash"),this.g.emit("dash",{pos:this.center()})}choose(){let t=this.rng,e=t.weighted([["move",3],["throw",4],["slash",this.phase2?2:.8]]);if(e==="move"){let n=[[this.lane-5,this.Z-13.6],[this.lane+5,this.Z-13.6],[this.lane,this.Z-19],[this.lane+t.range(-3,3),this.Z-10]],i=t.pick(n);this.dashTo([i[0],0,i[1]],.45,t.chance(.35),"idle")}else e==="throw"?(this.wind=this.phase2?.55:.75,this.set("windup")):(this.wind=.7*this.g.diff.aim,this.dashTo([this.lane+t.range(-.6,.6),0,this.Z-3.2],.5,!1,"slashStart"))}set(t){if(t==="slashStart"){super.set("slash"),this.telegraph(this.wind,"melee",[this.x,1.3,this.z]);return}super.set(t)}throwKnives(){let t=this.g,e=this.phase2?4:3;for(let n=0;n<e;n++){let i=[this.x+.3,this.y+1.45,this.z],r=[t.cam.pos[0]+(n-(e-1)/2)*.35,this.stop.eye[1]-.15,t.cam.pos[2]-.9];t.projectiles.push({kind:"knife",from:i,to:r,pos:i.slice(),t:-n*.16,T:(1.05+n*.16)*t.diff.aim,arc:.4,hp:1,shootable:!0,lethal:n===0,hitR:.36})}t.emit("knives",{from:this.center()})}},Ka=class extends Vi{constructor(...t){super(...t),this.x=this.lane,this.y=3.1,this.z=this.Z-24,this.vent=0,this.walkPh=0,this.yaw=0,this.laser=0,this.droneCalls=0}center(){return[this.x,this.y,this.z]}parts(){let t=[{c:[this.x,this.y+.95,this.z+1.3],r:.62,part:"cockpit",mult:1.2},{c:[this.x,this.y,this.z],r:1.9,part:"armor",mult:.25},{c:[this.x-1.5,this.y+.2,this.z+1.2],r:.36,part:"pod",mult:1.5},{c:[this.x+1.5,this.y+.2,this.z+1.2],r:.36,part:"pod",mult:1.5}];return this.vent>.5&&t.unshift({c:[this.x,this.y-.7,this.z+1.75],r:.55,part:"core",mult:3}),t}update(t,e){if(this.baseUpdate(t,e)){e&&(this.y=ee(9,3.1,ze(en(this.t/2.2,0,1)))),this.dead&&(this.y=Math.max(.9,this.y-t*1.5));return}let n=this.g,i=this.phase2?1.25:1,r=(a,o,l)=>{let c=a-this.x,h=o-this.z,u=Math.hypot(c,h);return u<l*t?(this.x=a,this.z=o,!0):(this.x+=c/u*l*t,this.z+=h/u*l*t,this.walkPh+=l*t*1.4,!1)};switch(this.vent=ee(this.vent,this.state==="vent"?1:0,1-Math.exp(-8*t)),this.laser=this.state==="laser"?Math.min(1,this.st/this.wind):0,this.state){case"idle":this.st>.7/i&&this.choose();break;case"walk":r(this.tx,this.tz,2.4*i)&&this.set("idle");break;case"missiles":{let a=this.phase2?5:4,o=Math.floor(this.st/.32);for(;this.fired<Math.min(a,o+1)&&this.st>.3;)this.fired++,this.missile();this.st>a*.32+.5&&this.set("vent");break}case"vent":this.st>2.6&&this.set("idle");break;case"laser":if(this.checkStagger(9))break;this.st>=this.wind&&(this.strike("laser"),this.set("idle"));break;case"stomp":r(this.lane,this.Z-9,4)&&(this.set("stompHit"),this.telegraph(.9*n.diff.aim,"melee",[this.x,this.y,this.z+1]));break;case"stompHit":if(this.checkStagger(9))break;this.st>.9*n.diff.aim&&(this.strike("melee"),n.cam.shake=1.2,this.tx=this.lane+this.rng.range(-4,4),this.tz=this.Z-24,this.set("walk"));break;case"stagger":this.st>1.2&&this.set("idle");break}}onPhase2(){let t=this.g;for(let e=0;e<2;e++)t.stop.spots.push({type:"air",hide:[(e?1:-1)*14,7,this.Z-16],show:[this.lane+(e?2.5:-2.5),4.5,this.Z-12]}),t.spawn({type:"drone",spot:t.stop.spots.length-1,wave:9})}choose(){let t=this.rng,e=t.weighted([["walk",2],["missiles",3.2],["laser",2.6],["stomp",this.phase2?1.4:0]]);e==="walk"?(this.tx=this.lane+t.range(-5,5),this.tz=this.Z-t.range(21,26),this.set("walk")):e==="missiles"?(this.fired=0,this.set("missiles")):e==="laser"?(this.wind=(this.phase2?1.25:1.6)*this.g.diff.aim,this.set("laser"),this.telegraph(this.wind,"laser",[this.x,this.y+.95,this.z+1.3])):this.set("stomp")}missile(){let t=this.g,e=this.fired%2?1:-1,n=[this.x+e*1.5,this.y+.6,this.z+1],i=[t.cam.pos[0]+this.rng.range(-.5,.5),this.stop.eye[1]-.3,t.cam.pos[2]-1.1];t.projectiles.push({kind:"missile",from:n,to:i,pos:n.slice(),t:0,T:2.1*t.diff.aim,arc:3.2,hp:1,shootable:!0,lethal:!0,hitR:.5}),t.emit("rocketLaunch",{from:n})}},Ou={bulwark:$a,kestrel:Za,silk:Ja,spider:Ka};function cc(s,t,e){return new Ou[s](s,t,e)}var Fu=9,zu=8,Bu=.2,Hu=.32,hc=1.35,Vu=8.5,Ts=class{constructor({settings:t,seed:e=Math.random()*1e9|0,mode:n="mission",area:i=0,aspect:r=.46}={}){this.settings=t,this.seed=e,this.mode=n,this.startArea=i,this.diffKey=t.difficulty||"normal",this.diff=yi[this.diffKey],this.rng=or(e^1540483477),this.events=[],this.t=0,this.score=0,this.combo=0,this.comboBest=0,this.shots=0,this.hits=0,this.kills=0,this.heads=0,this.continues=0,this.over=!1,this.won=!1,this.paused=!1,this.p={up:0,want:!1,lives:this.diff.lives,maxLives:this.diff.lives,inv:0,weapon:"pistol",ammo:Tn.pistol.mag,reserve:0,downT:0,reloadT:0,fireCd:0,hurt:0,kick:0,dryT:0,tookHitThisStop:!1},this.cam={pos:[0,1.62,8],look:[0,1.8,-10],shake:0,roll:0,bob:0,vfov:70,aspect:r},this.setAspect(r),this.loop=0,this.areaN=0,this.enterArea(i)}setAspect(t){this.cam.aspect=t,this.cam.vfov=en(2*Math.atan(Math.tan(22*Math.PI/180)/t)*180/Math.PI,56,80)}emit(t,e={}){this.events.push({k:t,...e})}enterArea(t){this.areaIndex=t,this.area=lc(t%Ye.length,this.seed+this.areaN*101,{difficulty:this.diffKey,loop:this.loop}),this.zone=this.area.zone,this.stopIdx=-1,this.enemies=[],this.projectiles=[],this.boss=null,this.phase="intro",this.phaseT=0;let e=this.area.stops[0];this.path=this.makePath([e.laneX,e.eye[1],10],e.eye,null),this.pathT=0,this.pathLen=13,this.cam.pos=this.path(0),this.cam.look=[e.look[0],e.look[1],e.look[2]],this.emit("area",{index:t})}get stop(){return this.area.stops[Math.max(0,this.stopIdx)]}get nextStop(){return this.area.stops[this.stopIdx+1]}liveSolids(){let t=[],e=this.area.stops;for(let n=Math.max(0,this.stopIdx-1);n<=Math.min(e.length-1,this.stopIdx+1);n++)for(let i of e[n].solids)t.push(i);return t}liveBarrels(){let t=[],e=this.area.stops;for(let n=Math.max(0,this.stopIdx);n<=Math.min(e.length-1,this.stopIdx+1);n++)for(let i of e[n].barrels)i.alive&&t.push(i);return t}makePath(t,e,n){let i=[t],r=Math.abs(e[2]-t[2]);n!=null&&(i.push([t[0],t[1]+.1,n+.6]),i.push([t[0],t[1]+.55,n-.2]),i.push([t[0]+(e[0]-t[0])*.1,t[1],n-1.6]));for(let a=1;a<4;a++){let o=a/4;i.push([ee(t[0],e[0],ze(o)),t[1],ee(n!=null?n-2:t[2],e[2]+1.8,o)])}return i.push([e[0],e[1],e[2]+.6]),i.push(e.slice()),this.pathLen=r+2,a=>ic(i,a)}arriveAtStop(t){this.stopIdx=t;let e=this.stop;this.phase=e.boss?"bossIntro":"fight",this.phaseT=0,this.timer=e.time,this.wave=0,this.waveT=0,this.spawnQ=[],this.waveSpawned=!1,this.p.tookHitThisStop=!1,this.clearT=0,this.stopKills=0,e.boss?(this.boss=cc(e.boss,this,e),this.emit("bossIntro",{boss:e.boss})):this.queueWave(0),this.emit("arrive",{i:t,boss:!!e.boss})}queueWave(t){let e=this.stop;if(!(t>=e.waves.length)){this.wave=t,this.waveT=0;for(let n of e.waves[t])this.spawnQ.push({...n,at:this.phaseT+n.delay+(t===0?.9:.2),wave:t})}}startMove(){let t=this.stop,e=this.nextStop;if(!e){this.areaCleared();return}this.phase="move",this.phaseT=0,this.pathT=0,this.path=this.makePath(t.eye,e.eye,t.Z-.95+0),this.enemies=this.enemies.filter(n=>n.state==="dead"&&n.deadT<2.5),this.emit("move",{to:this.stopIdx+1})}areaCleared(){this.phase="areaClear",this.phaseT=0,this.boss=null,this.emit("areaClear",{index:this.areaIndex})}nextArea(){if(this.areaN++,this.mode==="area"){this.won=!0,this.phase="win",this.emit("win");return}if(this.mode==="mission"&&this.areaIndex===Ye.length-1){this.won=!0,this.phase="win",this.emit("win");return}let t=this.areaIndex+1;t>=Ye.length&&(t=0,this.loop++),this.p.lives=Math.min(this.p.maxLives,this.p.lives+1),this.enterArea(t)}continueGame(){this.continues++,this.score=0,this.combo=0,this.over=!1,this.p.lives=this.p.maxLives,this.p.inv=2,this.phase=this.boss?"boss":"fight",this.timer<20&&(this.timer=20),this.emit("continue")}basis(){let t=this.cam,e=vi(Yn(t.look,t.pos)),n=vi(Ha(e,[0,1,0])),i=Ha(n,e),r=Math.tan(t.vfov*Math.PI/360),a=r*t.aspect;return{f:e,r:n,u:i,tx:a,ty:r,o:t.pos}}ray(t,e,n=this.basis()){return{o:n.o,d:vi(An(n.f,An(pn(n.r,t*n.tx),pn(n.u,e*n.ty))))}}project(t,e=this.basis()){let n=Yn(t,e.o),i=Hi(n,e.f);return i<=.05?null:{x:Hi(n,e.r)/(i*e.tx),y:Hi(n,e.u)/(i*e.ty),z:i}}enemyParts(t){let e=t.size,n=t.crouch,i=t.lean;return t.def.air?[{c:[t.x,t.y,t.z],r:.5,part:"body",mult:1}]:[{c:[t.x+i,t.y+(1.63-.62*n)*e,t.z],r:.17*e,part:"head",mult:2},{c:[t.x+i*.75,t.y+(1.27-.52*n)*e,t.z],r:.28*e,part:"chest",mult:1},{c:[t.x+i*.35,t.y+(.92-.42*n)*e,t.z],r:.25*e,part:"hips",mult:1},{c:[t.x+i*.1,t.y+.45*e*(1-.45*n),t.z],r:.22*e,part:"legs",mult:1}]}targets(){let t=[];for(let e of this.enemies)if(!(e.state==="dead"||!e.hittable)){if(e.shieldHp>0){let n=vi(Yn(this.cam.pos,[e.x,e.y+1,e.z])),i=An([e.x+e.lean*.6,e.y+1*e.size,e.z],pn(n,.42));t.push({kind:"shield",ref:e,c:i,r:.52})}for(let n of this.enemyParts(e))t.push({kind:"enemy",ref:e,...n})}for(let e of this.projectiles)e.shootable&&!e.dead&&t.push({kind:"proj",ref:e,c:e.pos,r:e.hitR||.4});for(let e of this.liveBarrels())t.push({kind:"barrel",ref:e,c:[e.x,e.y,e.z],r:e.r});if(this.boss&&!this.boss.dead)for(let e of this.boss.parts())t.push({kind:"boss",ref:this.boss,...e});return t}castRay(t,e,n=1){let i=1e9;for(let l of this.liveSolids()){let c=lr(t,e,l);c>=0&&c<i&&(i=c)}if(e[1]<-1e-4){let l=(this.floorY()-t[1])/e[1];l>0&&l<i&&(i=l)}let r=[];for(let l of this.targets()){let c=nc(t,e,l.c,l.r);c>=0&&c<i&&r.push({...l,t:c})}r.sort((l,c)=>l.t-c.t);let a=[],o=new Set;for(let l of r)if(!o.has(l.ref)&&(o.add(l.ref),a.push(l),l.kind==="shield"||a.length>=n))break;return{hits:a,wall:i<1e8?i:-1}}floorY(){return 0}canShoot(){return this.p.up>.72&&(this.phase==="fight"||this.phase==="boss"||this.phase==="bossIntro")}fireAt(t,e,n=!1){let i=this.p,r=Tn[i.weapon];if(!this.canShoot()||i.fireCd>0)return!1;if(i.ammo<=0)return i.dryT<=0&&(this.emit("dry"),i.dryT=.35),!1;i.ammo--,i.fireCd=n?r.holdRof:r.rof,i.kick=1,this.shots++;let a=this.basis(),o=!1,l=r.pellets,c={off:0,normal:.09,strong:.15}[this.settings.aimAssist||"normal"]??.06;for(let h=0;h<l;h++){let u=t,f=e;if(r.spread){let p=this.rng.range(0,Math.PI*2),M=Math.sqrt(this.rng.next())*r.spread*(l>1,1)/a.tx;u+=Math.cos(p)*M*2.2,f+=Math.sin(p)*M*2.2*a.tx/a.ty}let{o:d,d:g}=this.ray(u,f,a),x=this.castRay(d,g,r.pierce?3:1);if(!x.hits.length&&c>0&&h===0){let p=this.assistTarget(u,f,c,a);if(p){let M=vi(Yn(p.c,d)),_=this.castRay(d,M,r.pierce?3:1);_.hits.length&&_.hits[0].ref===p.ref&&(x=_)}}let m=x.hits.length?An(d,pn(g,x.hits[0].t)):x.wall>0?An(d,pn(g,x.wall)):An(d,pn(g,60));if(h===0&&this.emit("fire",{weapon:i.weapon,nx:u,ny:f,to:m}),!x.hits.length){x.wall>0&&this.emit("impact",{pos:An(d,pn(g,x.wall-.02)),n:pn(g,-1)});continue}for(let p of x.hits)o=!0,this.applyHit(p,r.dmg,An(d,pn(g,p.t)),g)}return o?(this.hits++,this.combo++,this.comboBest=Math.max(this.comboBest,this.combo)):this.combo>0&&(this.combo>=4&&this.emit("comboLost",{n:this.combo}),this.combo=0),i.ammo===0&&i.weapon!=="pistol"&&i.reserve<=0&&this.dropSpecial(),!0}assistTarget(t,e,n,i){let r=null,a=n;for(let o of this.targets()){if(o.kind==="shield"||o.kind==="barrel"||o.kind==="enemy"&&o.part==="legs")continue;let l=this.project(o.c,i);if(!l)continue;let c=(l.x-t)*i.tx/i.ty,h=l.y-e,u=Math.hypot(c,h)-o.r/(l.z*i.ty);u<a&&(a=u,r=o)}return r}mult(){return Math.min(5,1+Math.floor(this.combo/4))}addScore(t,e){let n=Math.round(t*this.mult());this.score+=n,e&&this.emit("score",{pos:e,n})}applyHit(t,e,n,i){let r=t.ref;if(t.kind==="shield"){r.shieldHp-=e,this.emit("shieldHit",{pos:n,broke:r.shieldHp<=0}),r.shieldHp<=0&&(this.addScore(100,n),r.stagger=.6);return}if(t.kind==="proj"){r.hp-=e,r.hp<=0?(r.dead=!0,this.addScore(200,n),this.emit("projKill",{pos:r.pos.slice(),kind:r.kind}),(r.kind==="grenade"||r.kind==="missile"||r.kind==="rocket")&&this.blast(r.pos,2.4,!1)):this.emit("impact",{pos:n,n:pn(i,-1),metal:!0});return}if(t.kind==="barrel"){r.alive=!1,this.addScore(150,n),this.emit("barrel",{pos:[r.x,r.y,r.z],id:r.id}),this.blast([r.x,r.y,r.z],3.6,!0);return}if(t.kind==="boss"){r.hit(t,e*(t.mult||1),n),this.addScore(t.mult>1?60:30,n);return}let a=r,o=e*(t.part==="head"?2:1);a.hp-=o,a.flash=.12,a.stagger=.25,this.emit("hit",{pos:n,part:t.part,kill:a.hp<=0,type:a.type,id:a.id}),a.hp<=0?this.killEnemy(a,t.part==="head",i):(a.hurtLean=this.rng.sign()*.3,a.state==="aim"&&a.lethal&&a.type!=="brute"&&(a.state="flinch",a.st=0,this.releaseLethal(a)))}killEnemy(t,e,n){t.state="dead",t.deadT=0,t.hittable=!1,this.releaseLethal(t),t.fall=n?[n[0],n[2]]:[0,-1],this.kills++,this.stopKills++,e&&this.heads++;let i=t.def;this.addScore(i.score+(e?100:0),[t.x,t.y+1.7*t.size,t.z]),this.emit("kill",{type:t.type,head:e,id:t.id,pos:[t.x,t.y+1.2,t.z]}),t.type==="courier"&&this.givePickup([t.x,t.y+1,t.z])}givePickup(t){let e=this.rng.weighted([["smg",4],["shotgun",3],["magnum",2]]),n=Tn[e],i=this.p;i.weapon=e,i.ammo=n.mag,i.reserve=n.total-n.mag,this.emit("pickup",{weapon:e,pos:t})}dropSpecial(){let t=this.p;t.weapon="pistol",t.ammo=0,t.reserve=0,this.emit("special-out")}blast(t,e,n){this.emit("explode",{pos:t,big:n});for(let i of this.enemies){if(i.state==="dead")continue;let r=$n(t,[i.x,i.y+1,i.z]);r<e&&(i.hp-=r<e*.6?9:2,i.hp<=0&&(i.blown=!0,this.killEnemy(i,!1,vi(Yn([i.x,0,i.z],[t[0],0,t[2]])))))}for(let i of this.liveBarrels())if($n(t,[i.x,i.y,i.z])<e*.9&&$n(t,[i.x,i.y,i.z])>.05){i.alive=!1;let r=[i.x,i.y,i.z];Gu(()=>{this.emit("barrel",{pos:r,id:i.id}),this.blast(r,3.6,!0)},this)}if(this.boss&&!this.boss.dead&&n){let i=this.boss.center();i&&$n(t,i)<e+2.5&&this.boss.hit({part:"blast",mult:1},6,t)}}spawn(t){let n=this.stop.spots[t.spot],i=Ql[t.type],r={id:this.nextId=(this.nextId||0)+1,type:t.type,def:i,spot:n,hp:i.hp+(t.type==="brute"&&this.loop?2:0),size:i.big||1,x:0,y:0,z:0,crouch:0,lean:0,state:"hidden",st:0,hittable:!1,flash:0,stagger:0,shieldHp:i.shield||0,lethal:!1,dur:this.rng.range(.25,.9),fired:0,aimT:0,wave:t.wave,anim:this.rng.range(0,10),hurtLean:0,walk:0,facing:0},a=n.hide||n.from;if(n.type==="run"?(r.x=n.from[0],r.y=n.from[1],r.z=n.from[2],r.state="run",r.target=n.show,r.hittable=!0):n.type==="air"?(r.x=n.hide[0],r.y=n.hide[1],r.z=n.hide[2],r.state="fly",r.target=n.show,r.hittable=!0):n.type==="stand"?(r.x=n.hide[0],r.y=n.hide[1],r.z=n.hide[2],r.state="run",r.target=n.show,r.hittable=!0):(r.x=a[0],r.y=a[1],r.z=a[2],r.crouch=n.crouch?1:0),t.type==="rusher"){let o=this.stop.eye,l=this.rng.range(-.35,.35),c=this.rng.range(16,22);r.x=o[0]+Math.sin(l)*c,r.z=o[2]-Math.cos(l)*c,r.y=0,r.state="charge",r.hittable=!0,r.crouch=0}t.type==="courier"&&(r.exitX=-Math.sign(n.from[0])*13),t.type==="shield"&&n.type==="stand"&&(r.target=n.show),this.enemies.push(r),this.emit("spawn",{id:r.id,type:r.type})}lethalCount(){let t=0;for(let e of this.enemies)e.lethal&&e.state==="aim"&&t++;for(let e of this.projectiles)!e.dead&&e.lethal&&t++;return t}releaseLethal(t){t.lethal=!1}startAim(t){let e=this.stop.level||1,n=t.def;t.state="aim",t.st=0,t.aimT=n.aim*this.diff.aim*this.rng.range(.92,1.18)/(1+.07*e)+(this.p.inv>0?.3:0);let i=Math.min(3,1+Math.floor(e*.8));t.lethal=this.rng.next()<n.acc*this.diff.acc*(.75+.12*e)&&this.lethalCount()<i,t.type==="lobber"&&(t.lethal=!1),t.lethal&&this.emit("aim",{id:t.id,type:t.type})}updateEnemy(t,e){t.st+=e,t.anim+=e,t.flash>0&&(t.flash-=e),t.stagger>0&&(t.stagger-=e),t.hurtLean*=Math.exp(-6*e);let n=t.def,i=t.spot,r=this.cam.pos;t.facing=Math.atan2(r[0]-t.x,r[2]-t.z);let a=(o,l)=>{let c=o[0]-t.x,h=o[2]-t.z,u=o[1]-t.y,f=Math.hypot(c,h,u),d=l*e;return t.walk+=d,f<=d?(t.x=o[0],t.y=o[1],t.z=o[2],!0):(t.x+=c/f*d,t.y+=u/f*d,t.z+=h/f*d,t.moveDir=Math.atan2(c,h),!1)};switch(t.state){case"dead":t.deadT+=e;return;case"hidden":{t.hittable=!1,t.crouch=ee(t.crouch,i&&i.crouch?1:0,1-Math.exp(-10*e)),t.lean=ee(t.lean,0,1-Math.exp(-12*e)),t.st>t.dur&&(t.state="out",t.st=0);break}case"out":{let l=en(t.st/.32,0,1);if(t.hittable=l>.3,i.type==="side"){let c=ze(l);t.x=ee(i.hide[0],i.show[0],c),t.z=ee(i.hide[2],i.show[2],c),t.lean=Math.sign(i.show[0]-i.hide[0])*.12*Math.sin(l*Math.PI)}(i.type==="rise"||i.type==="far")&&(t.crouch=1-ze(l)),i.type==="far"&&(t.y=ee(i.hide[1],i.show[1],ze(l))),l>=1&&this.startAimOrThrow(t);break}case"run":{t.hittable=!0,t.crouch=0;let o=n.speed*(t.type==="shield",1);if(t.type==="courier"){a([t.exitX,t.y,t.z],o)&&(t.state="dead",t.deadT=9,t.escaped=!0,this.emit("escape"));break}a(t.target,o)&&(t.base=[t.x,t.y,t.z],this.startAimOrThrow(t));break}case"fly":{t.hittable=!0,a(t.target,n.speed)&&(t.base=[t.x,t.y,t.z],this.startAimOrThrow(t));break}case"charge":{let o=[r[0]+(t.x>r[0]?.7:-.7),0,r[2]-2.3];a(o,n.speed*(t.stagger>0?.3:1))&&(t.state="aim",t.st=0,t.aimT=n.aim*this.diff.aim,t.lethal=!0,t.melee=!0,this.emit("aim",{id:t.id,type:t.type,melee:!0}));break}case"flinch":t.st>.35&&this.startAimOrThrow(t);break;case"aim":{t.type==="drone"&&this.hover(t,e),t.st>=t.aimT&&(t.state="fire",t.st=0,t.fired=0);break}case"fire":{t.type==="drone"&&this.hover(t,e);let o=Math.max(1,n.burst);if(t.st>=t.fired*n.rof&&t.fired<o){t.fired++;let l=t.lethal&&t.fired===1;this.enemyShot(t,l)}t.fired>=o&&t.st>o*n.rof+.15&&(t.lethal=!1,this.afterFire(t));break}case"throw":{t.st>.55&&!t.thrown&&(t.thrown=!0,this.throwGrenade(t)),t.st>.9&&(t.thrown=!1,this.afterFire(t));break}case"back":{let l=en(t.st/.3,0,1);if(t.hittable=l<.6,i.type==="side"){let c=1-ze(l);t.x=ee(i.hide[0],i.show[0],c),t.z=ee(i.hide[2],i.show[2],c)}(i.type==="rise"||i.type==="far")&&(t.crouch=ze(l)),l>=1&&(t.state="hidden",t.st=0,t.dur=this.rng.range(.7,1.9));break}case"strafe":{a(t.strafeTo,n.speed*.55)&&this.startAimOrThrow(t);break}case"retreat":{a(t.retreatTo,4)&&(t.state="charge",t.st=0);break}}}hover(t,e){t.base&&(t.x=t.base[0]+Math.sin(t.anim*1.3)*.8,t.y=t.base[1]+Math.sin(t.anim*2.1)*.35)}startAimOrThrow(t){if(t.type==="courier"){t.state="run";return}if(t.type==="lobber"&&this.rng.chance(.75)){t.state="throw",t.st=0,t.thrown=!1;return}this.startAim(t)}afterFire(t){let e=t.spot;if(t.st=0,t.melee){let n=this.cam.pos;t.state="retreat",t.retreatTo=[t.x+this.rng.range(-1.2,1.2),0,n[2]-4.5],t.melee=!1;return}if(e&&(e.type==="side"||e.type==="rise"||e.type==="far")&&this.rng.chance(.72)){t.state="back";return}if(t.type==="drone"){let n=t.base[2]+this.rng.range(-2,2);t.state="fly",t.target=[this.stop.laneX+this.rng.range(-3.5,3.5),this.rng.range(3,6),en(n,this.stop.Z-22,this.stop.Z-8)];return}if(t.type==="shield"&&$n([t.x,0,t.z],[this.cam.pos[0],0,this.cam.pos[2]])>7.5){t.state="strafe",t.strafeTo=[t.x+(this.cam.pos[0]-t.x)*.15,t.y,t.z+2.2];return}if(e&&(e.type==="run"||e.type==="stand")&&this.rng.chance(.5)){let i=[t.x+this.rng.range(-1.6,1.6),t.y,t.z];if(!this.blockedAt(i)){t.state="strafe",t.strafeTo=i;return}}this.startAimOrThrow(t)}blockedAt(t){for(let e of this.liveSolids())if(t[0]>e.x0-.4&&t[0]<e.x1+.4&&t[2]>e.z0-.4&&t[2]<e.z1+.4&&t[1]<e.y1&&t[1]+1>e.y0)return!0;return!1}enemyShot(t,e){let n=t.def.air?[t.x,t.y,t.z]:[t.x+t.lean+.2,t.y+(1.35-.5*t.crouch)*t.size,t.z];this.emit("enemyFire",{id:t.id,from:n,lethal:e,melee:t.melee,type:t.type}),e?this.hurtPlayer(t.melee?"melee":"shot",n):this.emit("miss",{from:n,to:An(this.cam.pos,[this.rng.range(-1.2,1.2),this.rng.range(-.9,.5),-this.rng.range(.6,1.4)])})}throwGrenade(t){let e=[t.x+t.lean,t.y+1.7*t.size,t.z],n=this.cam.pos,i=[n[0]+this.rng.range(-.5,.5),this.stop.eye[1]-.45,n[2]-1.1],r=1.25+$n(e,i)*.02;this.projectiles.push({kind:"grenade",from:e,to:i,pos:e.slice(),t:0,T:r,arc:2.2+$n(e,i)*.12,hp:1,shootable:!0,lethal:!0,hitR:.45}),this.emit("throw",{from:e})}hurtPlayer(t,e){let n=this.p;return n.up<.45||n.inv>0||this.over?(this.emit("blocked",{from:e}),!1):(n.lives--,n.inv=hc,n.hurt=1,n.tookHitThisStop=!0,this.cam.shake=.6,this.combo>=4&&this.emit("comboLost",{n:this.combo}),this.combo=0,this.emit("hurt",{how:t,from:e,lives:n.lives}),n.forceDown=.55,n.lives<=0&&(this.over=!0,this.phase="over",this.emit("over")),!0)}updateProjectiles(t){for(let e of this.projectiles){if(e.dead)continue;e.t+=t;let n=en(e.t/e.T,0,1);if(e.kind==="knife"||e.kind==="rocket"||e.kind==="missile"){let i=ws(e.from,e.to,e.ease?ze(n):n);i[1]+=Math.sin(n*Math.PI)*(e.arc||0),e.pos=i}else{let i=ws(e.from,e.to,n);i[1]+=Math.sin(n*Math.PI)*e.arc,e.pos=i}e.spin=(e.spin||0)+t*14,n>=1&&(e.dead=!0,(e.kind==="grenade"||e.kind==="missile"||e.kind==="rocket")&&this.emit("explode",{pos:e.pos.slice(),near:!0}),this.hurtPlayer(e.kind,e.from))}this.projectiles=this.projectiles.filter(e=>!e.dead)}applyInput(t,e){let n=this.p;n.forceDown>0?(n.forceDown-=e,n.want=!1):n.want=!!t.up;let i=n.want?1:0;if(n.up=i>n.up?Math.min(1,n.up+Fu*e):Math.max(0,n.up-zu*e),n.up<=0){n.downT+=e;let r=Tn[n.weapon];if(n.ammo<r.mag&&n.downT>Bu&&(n.reloadT+=e,n.reloadT>=Hu)){if(n.weapon==="pistol")n.ammo=r.mag;else{let a=r.mag-n.ammo,o=Math.min(a,n.reserve);n.ammo+=o,n.reserve-=o,n.ammo===0&&this.dropSpecial()}n.reloadT=0,this.emit("reload")}}else n.downT=0,n.reloadT=0;if(n.fireCd>0&&(n.fireCd-=e),n.dryT>0&&(n.dryT-=e),n.kick*=Math.exp(-14*e),n.hurt=Math.max(0,n.hurt-e*1.6),n.inv>0&&(n.inv-=e),t.shots)for(let r of t.shots)this.fireAt(r[0],r[1],!1);t.hold&&Tn[n.weapon].auto!==void 0&&(Tn[n.weapon].auto||this.settings.holdFire)&&n.fireCd<=0&&this.fireAt(t.hold[0],t.hold[1],!0)}update(t,e={}){if(this.paused)return;t=Math.min(t,1/20),this.t+=t,this.phaseT+=t;let n=this.cam;switch(n.shake*=Math.exp(-5*t),this.phase){case"intro":case"move":{this.p.up=Math.min(1,this.p.up+t*4),this.p.want=!0;let i=this.phase==="intro"?6:Vu;this.pathT=Math.min(1,this.pathT+t*i/this.pathLen);let r=this.pathT,a=this.path(ze(r)*.15+r*.85),o=Math.sin(this.phaseT*11)*.05*Math.sin(r*Math.PI);n.pos=[a[0],a[1]+o,a[2]];let l=this.stopIdx+1<this.area.stops.length?this.area.stops[this.stopIdx+1]:this.stop,c=this.path(Math.min(1,r+.12)),h=[c[0],1.7,c[2]-8],u=ze(en((r-.55)/.45,0,1));n.look=ws(h,l.look,u),n.roll=Math.sin(this.phaseT*5.5)*.008*Math.sin(r*Math.PI),r>=1&&this.arriveAtStop(this.stopIdx+1),this.updateDeadOnly(t);break}case"fight":case"bossIntro":case"boss":{this.applyInput(e,t);let i=this.stop,r=ze(this.p.up),a=ws(i.duck,i.eye,r),o=n.shake*.08;if(n.pos=[a[0]+(this.rng.next()-.5)*o,a[1]+(this.rng.next()-.5)*o,a[2]],n.look=[i.look[0],ee(i.look[1]-.9,i.look[1],r),i.look[2]],n.roll=(1-r)*.02,this.phase==="bossIntro"){this.phaseT>2.6&&(this.phase="boss",this.phaseT=0),this.boss.update(t,!0);break}if(this.phase==="boss"){this.boss.update(t,!1),this.timer-=t,this.timer<=0&&this.timeOut();for(let h of this.enemies)this.updateEnemy(h,t);this.updateProjectiles(t),this.boss.dead&&this.boss.deadT>2.8&&this.stopCleared(!0);break}this.timer-=t,this.timer<=0&&this.timeOut();for(let h of this.spawnQ)!h.done&&this.phaseT>=h.at&&(h.done=!0,this.spawn(h));for(let h of this.enemies)this.updateEnemy(h,t);this.updateProjectiles(t);let l=this.enemies.filter(h=>h.state!=="dead"),c=this.spawnQ.some(h=>!h.done);this.waveT+=t,!c&&this.wave+1<i.waves.length?(l.filter(u=>u.wave===this.wave).length<=(this.wave===0,1)||this.waveT>14)&&this.queueWave(this.wave+1):!c&&l.length===0&&this.projectiles.length===0&&this.stopCleared(!1);break}case"clear":{this.applyInput({up:!0},t),this.updateDeadOnly(t),this.phaseT>1.5&&this.startMove();break}case"over":this.updateDeadOnly(t);break;default:break}}updateDeadOnly(t){for(let e of this.enemies)e.state==="dead"&&(e.deadT+=t)}timeOut(){this.emit("timeout"),this.timer=15;let t=this.p;t.lives--,t.hurt=1,t.inv=hc,t.tookHitThisStop=!0,t.lives<=0&&(this.over=!0,this.phase="over",this.emit("over"))}stopCleared(t){let e=Math.max(0,Math.floor(this.timer))*50,n=this.p.tookHitThisStop?0:1e3+(t?4e3:0);this.score+=e+n+(t?1e4:0),this.phase="clear",this.phaseT=0,this.projectiles=[],this.emit("clear",{timeBonus:e,noDamage:n,boss:t}),t&&(this.boss=null,this.areaCleared())}threats(){let t=[];for(let e of this.enemies)e.state==="aim"&&e.lethal&&t.push({pos:[e.x+e.lean,e.y+1.25*e.size-.5*e.crouch,e.z],left:e.aimT-e.st,total:e.aimT,kind:e.melee?"melee":e.type==="sniper"?"sniper":"shot",ref:e});for(let e of this.projectiles)!e.dead&&e.lethal&&t.push({pos:e.pos,left:e.T-e.t,total:e.T,kind:e.kind,ref:e});if(this.boss&&this.boss.threats)for(let e of this.boss.threats())t.push(e);return t}};function Gu(s,t){if((t._later||(t._later=[])).push(s),!t._laterHooked){t._laterHooked=!0;let e=t.update.bind(t);t.update=(n,i)=>{let r=t._later;t._later=[];for(let a of r)a();e(n,i)}}}var Wu=0,uc=1,Xu=2;var Yh=1,qu=2,zn=3,ui=0,Ge=1,_n=2,ai=0,oi=1,Pn=2,fc=3,dc=4,Yu=5,Ri=100,$u=101,Zu=102,pc=103,mc=104,Ju=200,Ku=201,ju=202,Qu=203,zo=204,Bo=205,tf=206,ef=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,hf=0,uf=1,ff=2,Hr=3,df=4,pf=5,mf=6,gf=7,ba=0,xf=1,_f=2,li=0,yf=1,vf=2,Mf=3,Ul=4,bf=5,Sf=6,wf=7;var $h=300,ds=301,ps=302,Ho=303,Vo=304,Sa=306,zs=1e3,yn=1001,Go=1002,Je=1003,gc=1004;var As=1005;var Qe=1006,ja=1007;var Pi=1008;var ci=1009,Ef=1010,Tf=1011,Nl=1012,Zh=1013,ri=1014,Hn=1015,Bs=1016,Jh=1017,Kh=1018,Li=1020,Af=1021,vn=1023,Rf=1024,Cf=1025,Di=1026,ms=1027,Pf=1028,jh=1029,If=1030,Qh=1031,tu=1033,Qa=33776,to=33777,eo=33778,no=33779,xc=35840,_c=35841,yc=35842,vc=35843,eu=36196,Mc=37492,bc=37496,Sc=37808,wc=37809,Ec=37810,Tc=37811,Ac=37812,Rc=37813,Cc=37814,Pc=37815,Ic=37816,Lc=37817,Dc=37818,Uc=37819,Nc=37820,kc=37821,io=36492,Oc=36494,Fc=36495,Lf=36283,zc=36284,Bc=36285,Hc=36286;var Vr=2300,Gr=2301,so=2302,Vc=2400,Gc=2401,Wc=2402;var Df=3200,Uf=3201,kl=0,Nf=1,si="",hn="srgb",mi="srgb-linear",Ol="display-p3",wa="display-p3-linear",Wr="linear",ae="srgb",Xr="rec709",qr="p3";var Gi=7680;var Xc=519,kf=512,Of=513,Ff=514,nu=515,zf=516,Bf=517,Hf=518,Vf=519,Wo=35044;var qc="300 es",Xo=1035,Vn=2e3,Yr=2001,fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ro=Math.PI/180,qo=180/Math.PI;function hi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ne(s,t,e){return Math.max(t,Math.min(e,s))}function Gf(s,t){return(s%t+t)%t}function ao(s,t,e){return(1-e)*s+e*t}function Yc(s){return(s&s-1)===0&&s!==0}function Yo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Cn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qt(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var lt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],M=i[1],_=i[4],T=i[7],C=i[2],A=i[5],E=i[8];return r[0]=a*x+o*M+l*C,r[3]=a*m+o*_+l*A,r[6]=a*p+o*T+l*E,r[1]=c*x+h*M+u*C,r[4]=c*m+h*_+u*A,r[7]=c*p+h*T+u*E,r[2]=f*x+d*M+g*C,r[5]=f*m+d*_+g*A,r[8]=f*p+d*T+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(oo.makeScale(t,e)),this}rotate(t){return this.premultiply(oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oo=new zt;function iu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function $r(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Wf(){let s=$r("canvas");return s.style.display="block",s}var $c={};function su(s){s in $c||($c[s]=!0,console.warn(s))}var Zc=new zt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Jc=new zt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),fr={[mi]:{transfer:Wr,primaries:Xr,toReference:s=>s,fromReference:s=>s},[hn]:{transfer:ae,primaries:Xr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[wa]:{transfer:Wr,primaries:qr,toReference:s=>s.applyMatrix3(Jc),fromReference:s=>s.applyMatrix3(Zc)},[Ol]:{transfer:ae,primaries:qr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Jc),fromReference:s=>s.applyMatrix3(Zc).convertLinearToSRGB()}},Xf=new Set([mi,wa]),te={enabled:!0,_workingColorSpace:mi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Xf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=fr[t].toReference,i=fr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return fr[s].primaries},getTransfer:function(s){return s===si?Wr:fr[s].transfer}};function us(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function lo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Wi,Zr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=$r("canvas")),Wi.width=t.width,Wi.height=t.height;let n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=us(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qf=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(co(i[a].image)):r.push(co(i[a]))}else r=co(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function co(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yf=0,rn=class s extends fi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=yn,i=yn,r=Qe,a=Pi,o=vn,l=ci,c=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=hi(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case yn:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case yn:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=$h;rn.DEFAULT_ANISOTROPY=1;var fe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,T=(d+1)/2,C=(p+1)/2,A=(h+f)/4,E=(u+x)/4,D=(g+m)/4;return _>T&&_>C?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=A/n,r=E/n):T>C?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=A/i,r=D/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=E/r,i=D/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new rn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends $o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zo=class extends rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let C=Math.sqrt(_),A=Math.atan2(C,p*M);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}let T=o*M;if(l=l*m+f*T,c=c*m+d*T,h=h*m+g*T,u=u*m+x*T,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ho.copy(this).projectOnVector(t),this.sub(ho)}reflect(t){return this.sub(ho.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ho=new R,Kc=new di,Ui=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),pr.subVectors(this.max,Rs),Xi.subVectors(t.a,Rs),qi.subVectors(t.b,Rs),Yi.subVectors(t.c,Rs),jn.subVectors(qi,Xi),Qn.subVectors(Yi,qi),Mi.subVectors(Xi,Yi);let e=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-Mi.z,Mi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,Mi.z,0,-Mi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-Mi.y,Mi.x,0];return!uo(e,Xi,qi,Yi,pr)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,Xi,qi,Yi,pr))?!1:(mr.crossVectors(jn,Qn),e=[mr.x,mr.y,mr.z],uo(e,Xi,qi,Yi,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Un=[new R,new R,new R,new R,new R,new R,new R,new R],mn=new R,dr=new Ui,Xi=new R,qi=new R,Yi=new R,jn=new R,Qn=new R,Mi=new R,Rs=new R,pr=new R,mr=new R,bi=new R;function uo(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){bi.fromArray(s,r);let o=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),l=t.dot(bi),c=e.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $f=new Ui,Cs=new R,fo=new R,Ni=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):$f.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cs.subVectors(t,this.center);let e=Cs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Cs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cs.copy(t.center).add(fo)),this.expandByPoint(Cs.copy(t.center).sub(fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Nn=new R,po=new R,gr=new R,ti=new R,mo=new R,xr=new R,go=new R,Hs=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){po.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(po);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gr),o=ti.dot(this.direction),l=-ti.dot(gr),c=ti.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(po).addScaledVector(gr,f),d}intersectSphere(t,e){Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,i,r){mo.subVectors(e,t),xr.subVectors(n,t),go.crossVectors(mo,xr);let a=this.direction.dot(go),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ti.subVectors(this.origin,t);let l=o*this.direction.dot(xr.crossVectors(ti,xr));if(l<0)return null;let c=o*this.direction.dot(mo.cross(ti));if(c<0||l+c>a)return null;let h=-o*ti.dot(go);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oe=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),a=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zf,t,Jf)}lookAt(t,e,n){let i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ei.crossVectors(n,nn),ei.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ei.crossVectors(n,nn)),ei.normalize(),_r.crossVectors(nn,ei),i[0]=ei.x,i[4]=_r.x,i[8]=nn.x,i[1]=ei.y,i[5]=_r.y,i[9]=nn.y,i[2]=ei.z,i[6]=_r.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],_=n[7],T=n[11],C=n[15],A=i[0],E=i[4],D=i[8],Z=i[12],v=i[1],b=i[5],V=i[9],q=i[13],P=i[2],W=i[6],B=i[10],J=i[14],Y=i[3],K=i[7],it=i[11],at=i[15];return r[0]=a*A+o*v+l*P+c*Y,r[4]=a*E+o*b+l*W+c*K,r[8]=a*D+o*V+l*B+c*it,r[12]=a*Z+o*q+l*J+c*at,r[1]=h*A+u*v+f*P+d*Y,r[5]=h*E+u*b+f*W+d*K,r[9]=h*D+u*V+f*B+d*it,r[13]=h*Z+u*q+f*J+d*at,r[2]=g*A+x*v+m*P+p*Y,r[6]=g*E+x*b+m*W+p*K,r[10]=g*D+x*V+m*B+p*it,r[14]=g*Z+x*q+m*J+p*at,r[3]=M*A+_*v+T*P+C*Y,r[7]=M*E+_*b+T*W+C*K,r[11]=M*D+_*V+T*B+C*it,r[15]=M*Z+_*q+T*J+C*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,_=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,T=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,C=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,A=e*M+n*_+i*T+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return t[0]=M*E,t[1]=(x*f*r-u*m*r-x*i*d+n*m*d+u*i*p-n*f*p)*E,t[2]=(o*m*r-x*l*r+x*i*c-n*m*c-o*i*p+n*l*p)*E,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*E,t[4]=_*E,t[5]=(h*m*r-g*f*r+g*i*d-e*m*d-h*i*p+e*f*p)*E,t[6]=(g*l*r-a*m*r-g*i*c+e*m*c+a*i*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*E,t[8]=T*E,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*E,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=C*E,t[13]=(h*x*i-g*u*i+g*n*f-e*x*f-h*n*m+e*u*m)*E,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*E,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,M=l*c,_=l*h,T=l*u,C=n.x,A=n.y,E=n.z;return i[0]=(1-(x+p))*C,i[1]=(d+T)*C,i[2]=(g-_)*C,i[3]=0,i[4]=(d-T)*A,i[5]=(1-(f+p))*A,i[6]=(m+M)*A,i[7]=0,i[8]=(g+_)*E,i[9]=(m-M)*E,i[10]=(1-(f+x))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=$i.set(i[0],i[1],i[2]).length(),a=$i.set(i[4],i[5],i[6]).length(),o=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],gn.copy(this);let c=1/r,h=1/a,u=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Vn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),d,g;if(o===Vn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Yr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Vn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*c,d=(n+i)*h,g,x;if(o===Vn)g=(a+r)*u,x=-2*u;else if(o===Yr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new R,gn=new oe,Zf=new R(0,0,0),Jf=new R(1,1,1),ei=new R,_r=new R,nn=new R,jc=new oe,Qc=new di,Mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kf=0,th=new R,Zi=new di,kn=new oe,yr=new R,Ps=new R,jf=new R,Qf=new di,eh=new R(1,0,0),nh=new R(0,1,0),ih=new R(0,0,1),td={type:"added"},ed={type:"removed"},xo={type:"childadded",child:null},_o={type:"childremoved",child:null},de=class s extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new Mn,n=new di,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new zt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ps,yr,this.up):kn.lookAt(yr,Ps,this.up),this.quaternion.setFromRotationMatrix(kn),i&&(kn.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(kn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(td),xo.child=t,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ed),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};de.DEFAULT_UP=new R(0,1,0);de.DEFAULT_MATRIX_AUTO_UPDATE=!0;de.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=new R,On=new R,yo=new R,Fn=new R,Ji=new R,Ki=new R,sh=new R,vo=new R,Mo=new R,bo=new R,Ii=class s{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),xn.subVectors(t,e),i.cross(xn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){xn.subVectors(i,e),On.subVectors(n,e),yo.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(On),l=xn.dot(yo),c=On.dot(On),h=On.dot(yo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static isFrontFacing(t,e,n,i){return xn.subVectors(n,e),On.subVectors(t,e),xn.cross(On).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),xn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ji.subVectors(i,n),Ki.subVectors(r,n),vo.subVectors(t,n);let l=Ji.dot(vo),c=Ki.dot(vo);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,i);let h=Ji.dot(Mo),u=Ki.dot(Mo);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ji,a);bo.subVectors(t,r);let d=Ji.dot(bo),g=Ki.dot(bo);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ki,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return sh.subVectors(r,i),o=(u-h)/(u-h+(d-g)),e.copy(i).addScaledVector(sh,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(Ji,a).addScaledVector(Ki,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ru={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},vr={h:0,s:0,l:0};function So(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=Gf(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=So(a,r,t+1/3),this.g=So(a,r,t),this.b=So(a,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hn){let n=ru[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=lo(t.r),this.g=lo(t.g),this.b=lo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hn){return te.fromWorkingColorSpace(He.copy(this),t),Math.round(Ne(He.r*255,0,255))*65536+Math.round(Ne(He.g*255,0,255))*256+Math.round(Ne(He.b*255,0,255))}getHexString(t=hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(He.copy(this),e);let n=He.r,i=He.g,r=He.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=hn){te.fromWorkingColorSpace(He.copy(this),t);let e=He.r,n=He.g,i=He.b;return t!==hn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(vr);let n=ao(ni.h,vr.h,e),i=ao(ni.s,vr.s,e),r=ao(ni.l,vr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new wt;wt.NAMES=ru;var nd=0,bn=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=oi,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Bo,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oi&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Bo&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ke=class extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ve=new R,Mr=new lt,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return su("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wo&&(t.usage=this.usage),t}};var Qr=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},id=0,cn=new oe,wo=new de,ji=new R,sn=new Ui,Is=new Ui,Re=new R,Ce=class s extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?ta:Qr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new re(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(sn.min,Is.min),sn.expandByPoint(Re),Re.addVectors(sn.max,Is.max),sn.expandByPoint(Re)):(sn.expandByPoint(Is.min),sn.expandByPoint(Is.max))}sn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Re.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(t,c),Re.add(ji)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new R,l[D]=new R;let c=new R,h=new R,u=new R,f=new lt,d=new lt,g=new lt,x=new R,m=new R;function p(D,Z,v){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,Z),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let b=1/(d.x*g.y-g.x*d.y);isFinite(b)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(b),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(b),o[D].add(x),o[Z].add(x),o[v].add(x),l[D].add(m),l[Z].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,Z=M.length;D<Z;++D){let v=M[D],b=v.start,V=v.count;for(let q=b,P=b+V;q<P;q+=3)p(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let _=new R,T=new R,C=new R,A=new R;function E(D){C.fromBufferAttribute(i,D),A.copy(C);let Z=o[D];_.copy(Z),_.sub(C.multiplyScalar(C.dot(Z))).normalize(),T.crossVectors(A,Z);let b=T.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,b)}for(let D=0,Z=M.length;D<Z;++D){let v=M[D],b=v.start,V=v.count;for(let q=b,P=b+V;q<P;q+=3)E(t.getX(q+0)),E(t.getX(q+1)),E(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Me(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new oe,Si=new Hs,br=new Ni,ah=new R,Qi=new R,ts=new R,es=new R,Eo=new R,Sr=new R,wr=new lt,Er=new lt,Tr=new lt,oh=new R,lh=new R,ch=new R,Ar=new R,Rr=new R,ne=class extends de{constructor(t=new Ce,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Sr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Eo.fromBufferAttribute(u,t),a?Sr.addScaledVector(Eo,h):Sr.addScaledVector(Eo.sub(e),h))}e.add(Sr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(br.containsPoint(Si.origin)===!1&&(Si.intersectSphere(br,ah)===null||Si.origin.distanceToSquared(ah)>(t.far-t.near)**2))&&(rh.copy(r).invert(),Si.copy(t.ray).applyMatrix4(rh),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let T=M,C=_;T<C;T+=3){let A=o.getX(T),E=o.getX(T+1),D=o.getX(T+2);i=Cr(this,p,t,n,c,h,u,A,E,D),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=o.getX(m),_=o.getX(m+1),T=o.getX(m+2);i=Cr(this,a,t,n,c,h,u,M,_,T),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let T=M,C=_;T<C;T+=3){let A=T,E=T+1,D=T+2;i=Cr(this,p,t,n,c,h,u,A,E,D),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let M=m,_=m+1,T=m+2;i=Cr(this,a,t,n,c,h,u,M,_,T),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function sd(s,t,e,n,i,r,a,o){let l;if(t.side===Ge?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===ui,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Rr);return c<e.near||c>e.far?null:{distance:c,point:Rr.clone(),object:s}}function Cr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Qi),s.getVertexPosition(l,ts),s.getVertexPosition(c,es);let h=sd(s,t,e,n,Qi,ts,es,Ar);if(h){i&&(wr.fromBufferAttribute(i,o),Er.fromBufferAttribute(i,l),Tr.fromBufferAttribute(i,c),h.uv=Ii.getInterpolation(Ar,Qi,ts,es,wr,Er,Tr,new lt)),r&&(wr.fromBufferAttribute(r,o),Er.fromBufferAttribute(r,l),Tr.fromBufferAttribute(r,c),h.uv1=Ii.getInterpolation(Ar,Qi,ts,es,wr,Er,Tr,new lt)),a&&(oh.fromBufferAttribute(a,o),lh.fromBufferAttribute(a,l),ch.fromBufferAttribute(a,c),h.normal=Ii.getInterpolation(Ar,Qi,ts,es,oh,lh,ch,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new R,materialIndex:0};Ii.getNormal(Qi,ts,es,u.normal),h.face=u}return h}var Wn=class s extends Ce{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new re(c,3)),this.setAttribute("normal",new re(h,3)),this.setAttribute("uv",new re(u,2));function g(x,m,p,M,_,T,C,A,E,D,Z){let v=T/E,b=C/D,V=T/2,q=C/2,P=A/2,W=E+1,B=D+1,J=0,Y=0,K=new R;for(let it=0;it<B;it++){let at=it*b-q;for(let pt=0;pt<W;pt++){let Ut=pt*v-V;K[x]=Ut*M,K[m]=at*_,K[p]=P,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[p]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(pt/E),u.push(1-it/D),J+=1}}for(let it=0;it<D;it++)for(let at=0;at<E;at++){let pt=f+at+W*it,Ut=f+at+W*(it+1),G=f+(at+1)+W*(it+1),tt=f+(at+1)+W*it;l.push(pt,Ut,tt),l.push(Ut,G,tt),Y+=6}o.addGroup(d,Y,Z),d+=Y,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){let t={};for(let e=0;e<s.length;e++){let n=gs(s[e]);for(let i in n)t[i]=n[i]}return t}function rd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function au(s){return s.getRenderTarget()===null?s.outputColorSpace:te.workingColorSpace}var ad={clone:gs,merge:Ze},od=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=od,this.fragmentShader=ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ea=class extends de{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new R,hh=new lt,uh=new lt,Ve=class extends ea{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,hh,uh),e.subVectors(uh,hh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ro*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,Jo=class extends de{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(ns,is,t,e);i.layers=this.layers,this.add(i);let r=new Ve(ns,is,t,e);r.layers=this.layers,this.add(r);let a=new Ve(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new Ve(ns,is,t,e);o.layers=this.layers,this.add(o);let l=new Ve(ns,is,t,e);l.layers=this.layers,this.add(l);let c=new Ve(ns,is,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},na=class extends rn{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ko=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new na(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wn(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:ai});r.uniforms.tEquirect.value=e;let a=new ne(i,r),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Qe),new Jo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},To=new R,cd=new R,hd=new zt,Bn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=To.subVectors(n,e).cross(cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(To),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||hd.getNormalMatrix(t),i=this.coplanarPoint(To).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new Ni,Pr=new R,Vs=class{constructor(t=new Bn,e=new Bn,n=new Bn,i=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],x=i[10],m=i[11],p=i[12],M=i[13],_=i[14],T=i[15];if(n[0].setComponents(l-r,f-c,m-d,T-p).normalize(),n[1].setComponents(l+r,f+c,m+d,T+p).normalize(),n[2].setComponents(l+a,f+h,m+g,T+M).normalize(),n[3].setComponents(l-a,f-h,m-g,T-M).normalize(),n[4].setComponents(l-o,f-u,m-x,T-_).normalize(),e===Vn)n[5].setComponents(l+o,f+u,m+x,T+_).normalize();else if(e===Yr)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Pr.x=i.normal.x>0?t.max.x:t.min.x,Pr.y=i.normal.y>0?t.max.y:t.min.y,Pr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ou(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ud(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=s.SHORT;else if(u instanceof Uint32Array)x=s.UNSIGNED_INT;else if(u instanceof Int32Array)x=s.INT;else if(u instanceof Int8Array)x=s.BYTE;else if(u instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),d.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(e?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var an=class s extends Ce{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*f-a;for(let _=0;_<c;_++){let T=_*u-r;g.push(T,-M,0),x.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let _=M+c*p,T=M+c*(p+1),C=M+1+c*(p+1),A=M+1+c*p;d.push(_,T,A),d.push(T,C,A)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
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
#endif`,yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`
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
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,tp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,_p=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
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
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kp=`float getShadowMask() {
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
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,im=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#ifdef USE_TRANSMISSION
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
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
}`,ym=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,Mm=`#define DISTANCE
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Tm=`#include <common>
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
}`,Am=`uniform vec3 diffuse;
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define LAMBERT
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define MATCAP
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define NORMAL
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
}`,Um=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Om=`#define STANDARD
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
}`,Fm=`#define TOON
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
}`,zm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 color;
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
}`,Wm=`uniform float rotation;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,Ft={alphahash_fragment:fd,alphahash_pars_fragment:dd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:xd,aomap_fragment:_d,aomap_pars_fragment:yd,batching_pars_vertex:vd,batching_vertex:Md,begin_vertex:bd,beginnormal_vertex:Sd,bsdfs:wd,iridescence_fragment:Ed,bumpmap_pars_fragment:Td,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Pd,color_fragment:Id,color_pars_fragment:Ld,color_pars_vertex:Dd,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:kd,defaultnormal_vertex:Od,displacementmap_pars_vertex:Fd,displacementmap_vertex:zd,emissivemap_fragment:Bd,emissivemap_pars_fragment:Hd,colorspace_fragment:Vd,colorspace_pars_fragment:Gd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:qd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:rp,envmap_vertex:$d,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:Kd,fog_pars_fragment:jd,gradientmap_pars_fragment:Qd,lightmap_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:dp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:_p,map_fragment:yp,map_pars_fragment:vp,map_particle_fragment:Mp,map_particle_pars_fragment:bp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Ep,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Up,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Fp,iridescence_pars_fragment:zp,opaque_fragment:Bp,packing:Hp,premultiplied_alpha_fragment:Vp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:Zp,shadowmap_vertex:Jp,shadowmask_pars_fragment:Kp,skinbase_vertex:jp,skinning_pars_vertex:Qp,skinning_vertex:tm,skinnormal_vertex:em,specularmap_fragment:nm,specularmap_pars_fragment:im,tonemapping_fragment:sm,tonemapping_pars_fragment:rm,transmission_fragment:am,transmission_pars_fragment:om,uv_pars_fragment:lm,uv_pars_vertex:cm,uv_vertex:hm,worldpos_vertex:um,background_vert:fm,background_frag:dm,backgroundCube_vert:pm,backgroundCube_frag:mm,cube_vert:gm,cube_frag:xm,depth_vert:_m,depth_frag:ym,distanceRGBA_vert:vm,distanceRGBA_frag:Mm,equirect_vert:bm,equirect_frag:Sm,linedashed_vert:wm,linedashed_frag:Em,meshbasic_vert:Tm,meshbasic_frag:Am,meshlambert_vert:Rm,meshlambert_frag:Cm,meshmatcap_vert:Pm,meshmatcap_frag:Im,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:Um,meshphong_frag:Nm,meshphysical_vert:km,meshphysical_frag:Om,meshtoon_vert:Fm,meshtoon_frag:zm,points_vert:Bm,points_frag:Hm,shadow_vert:Vm,shadow_frag:Gm,sprite_vert:Wm,sprite_frag:Xm},rt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Rn={basic:{uniforms:Ze([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ft.meshbasic_vert,fragmentShader:Ft.meshbasic_frag},lambert:{uniforms:Ze([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Ft.meshlambert_vert,fragmentShader:Ft.meshlambert_frag},phong:{uniforms:Ze([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30}}]),vertexShader:Ft.meshphong_vert,fragmentShader:Ft.meshphong_frag},standard:{uniforms:Ze([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag},toon:{uniforms:Ze([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Ft.meshtoon_vert,fragmentShader:Ft.meshtoon_frag},matcap:{uniforms:Ze([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ft.meshmatcap_vert,fragmentShader:Ft.meshmatcap_frag},points:{uniforms:Ze([rt.points,rt.fog]),vertexShader:Ft.points_vert,fragmentShader:Ft.points_frag},dashed:{uniforms:Ze([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ft.linedashed_vert,fragmentShader:Ft.linedashed_frag},depth:{uniforms:Ze([rt.common,rt.displacementmap]),vertexShader:Ft.depth_vert,fragmentShader:Ft.depth_frag},normal:{uniforms:Ze([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ft.meshnormal_vert,fragmentShader:Ft.meshnormal_frag},sprite:{uniforms:Ze([rt.sprite,rt.fog]),vertexShader:Ft.sprite_vert,fragmentShader:Ft.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ft.background_vert,fragmentShader:Ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ft.backgroundCube_vert,fragmentShader:Ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ft.cube_vert,fragmentShader:Ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ft.equirect_vert,fragmentShader:Ft.equirect_frag},distanceRGBA:{uniforms:Ze([rt.common,rt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ft.distanceRGBA_vert,fragmentShader:Ft.distanceRGBA_frag},shadow:{uniforms:Ze([rt.lights,rt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Ft.shadow_vert,fragmentShader:Ft.shadow_frag}};Rn.physical={uniforms:Ze([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ft.meshphysical_vert,fragmentShader:Ft.meshphysical_frag};var Ir={r:0,b:0,g:0},Ei=new Mn,qm=new oe;function Ym(s,t,e,n,i,r,a){let o=new wt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(m,p){let M=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(o,l):_&&_.isColor&&(x(_,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||M)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===Sa)?(h===void 0&&(h=new ne(new Wn(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:gs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(p.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Ei)),h.material.toneMapped=te.getTransfer(_.colorSpace)!==ae,(u!==_||f!==_.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ne(new an(2,2),new un({name:"BackgroundMaterial",uniforms:gs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=te.getTransfer(_.colorSpace)!==ae,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(Ir,au(s)),n.buffers.color.setClear(Ir.r,Ir.g,Ir.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function $m(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(P,W,B,J,Y){let K=!1;if(a){let it=x(J,B,W);c!==it&&(c=it,d(c.object)),K=p(P,J,B,Y),K&&M(P,J,B,Y)}else{let it=W.wireframe===!0;(c.geometry!==J.id||c.program!==B.id||c.wireframe!==it)&&(c.geometry=J.id,c.program=B.id,c.wireframe=it,K=!0)}Y!==null&&e.update(Y,s.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,D(P,W,B,J),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(P){return n.isWebGL2?s.bindVertexArray(P):r.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?s.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,W,B){let J=B.wireframe===!0,Y=o[P.id];Y===void 0&&(Y={},o[P.id]=Y);let K=Y[W.id];K===void 0&&(K={},Y[W.id]=K);let it=K[J];return it===void 0&&(it=m(f()),K[J]=it),it}function m(P){let W=[],B=[],J=[];for(let Y=0;Y<i;Y++)W[Y]=0,B[Y]=0,J[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:B,attributeDivisors:J,object:P,attributes:{},index:null}}function p(P,W,B,J){let Y=c.attributes,K=W.attributes,it=0,at=B.getAttributes();for(let pt in at)if(at[pt].location>=0){let G=Y[pt],tt=K[pt];if(tt===void 0&&(pt==="instanceMatrix"&&P.instanceMatrix&&(tt=P.instanceMatrix),pt==="instanceColor"&&P.instanceColor&&(tt=P.instanceColor)),G===void 0||G.attribute!==tt||tt&&G.data!==tt.data)return!0;it++}return c.attributesNum!==it||c.index!==J}function M(P,W,B,J){let Y={},K=W.attributes,it=0,at=B.getAttributes();for(let pt in at)if(at[pt].location>=0){let G=K[pt];G===void 0&&(pt==="instanceMatrix"&&P.instanceMatrix&&(G=P.instanceMatrix),pt==="instanceColor"&&P.instanceColor&&(G=P.instanceColor));let tt={};tt.attribute=G,G&&G.data&&(tt.data=G.data),Y[pt]=tt,it++}c.attributes=Y,c.attributesNum=it,c.index=J}function _(){let P=c.newAttributes;for(let W=0,B=P.length;W<B;W++)P[W]=0}function T(P){C(P,0)}function C(P,W){let B=c.newAttributes,J=c.enabledAttributes,Y=c.attributeDivisors;B[P]=1,J[P]===0&&(s.enableVertexAttribArray(P),J[P]=1),Y[P]!==W&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,W),Y[P]=W)}function A(){let P=c.newAttributes,W=c.enabledAttributes;for(let B=0,J=W.length;B<J;B++)W[B]!==P[B]&&(s.disableVertexAttribArray(B),W[B]=0)}function E(P,W,B,J,Y,K,it){it===!0?s.vertexAttribIPointer(P,W,B,Y,K):s.vertexAttribPointer(P,W,B,J,Y,K)}function D(P,W,B,J){if(n.isWebGL2===!1&&(P.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let Y=J.attributes,K=B.getAttributes(),it=W.defaultAttributeValues;for(let at in K){let pt=K[at];if(pt.location>=0){let Ut=Y[at];if(Ut===void 0&&(at==="instanceMatrix"&&P.instanceMatrix&&(Ut=P.instanceMatrix),at==="instanceColor"&&P.instanceColor&&(Ut=P.instanceColor)),Ut!==void 0){let G=Ut.normalized,tt=Ut.itemSize,dt=e.get(Ut);if(dt===void 0)continue;let Ct=dt.buffer,vt=dt.type,mt=dt.bytesPerElement,jt=n.isWebGL2===!0&&(vt===s.INT||vt===s.UNSIGNED_INT||Ut.gpuType===Zh);if(Ut.isInterleavedBufferAttribute){let Pt=Ut.data,N=Pt.stride,De=Ut.offset;if(Pt.isInstancedInterleavedBuffer){for(let bt=0;bt<pt.locationSize;bt++)C(pt.location+bt,Pt.meshPerAttribute);P.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let bt=0;bt<pt.locationSize;bt++)T(pt.location+bt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let bt=0;bt<pt.locationSize;bt++)E(pt.location+bt,tt/pt.locationSize,vt,G,N*mt,(De+tt/pt.locationSize*bt)*mt,jt)}else{if(Ut.isInstancedBufferAttribute){for(let Pt=0;Pt<pt.locationSize;Pt++)C(pt.location+Pt,Ut.meshPerAttribute);P.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Pt=0;Pt<pt.locationSize;Pt++)T(pt.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Ct);for(let Pt=0;Pt<pt.locationSize;Pt++)E(pt.location+Pt,tt/pt.locationSize,vt,G,tt*mt,tt/pt.locationSize*Pt*mt,jt)}}else if(it!==void 0){let G=it[at];if(G!==void 0)switch(G.length){case 2:s.vertexAttrib2fv(pt.location,G);break;case 3:s.vertexAttrib3fv(pt.location,G);break;case 4:s.vertexAttrib4fv(pt.location,G);break;default:s.vertexAttrib1fv(pt.location,G)}}}}A()}function Z(){V();for(let P in o){let W=o[P];for(let B in W){let J=W[B];for(let Y in J)g(J[Y].object),delete J[Y];delete W[B]}delete o[P]}}function v(P){if(o[P.id]===void 0)return;let W=o[P.id];for(let B in W){let J=W[B];for(let Y in J)g(J[Y].object),delete J[Y];delete W[B]}delete o[P.id]}function b(P){for(let W in o){let B=o[W];if(B[P.id]===void 0)continue;let J=B[P.id];for(let Y in J)g(J[Y].object),delete J[Y];delete B[P.id]}}function V(){q(),h=!0,c!==l&&(c=l,d(c.object))}function q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:V,resetDefaultState:q,dispose:Z,releaseStatesOfGeometry:v,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:T,disableUnusedAttributes:A}}function Zm(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),e.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Jm(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=f>0,T=a||t.has("OES_texture_float"),C=_&&T,A=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:M,vertexTextures:_,floatFragmentTextures:T,floatVertexTextures:C,maxSamples:A}}function Km(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Bn,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,_=M*4,T=p.clippingState||null;l.value=T,T=h(g,f,_,d);for(let C=0;C!==_;++C)T[C]=e[C];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,T=d;_!==x;++_,T+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function jm(s){let t=new WeakMap;function e(a,o){return o===Ho?a.mapping=ds:o===Vo&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ho||o===Vo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ko(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ia=class extends ea{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,fh=[.125,.215,.35,.446,.526,.582],Ci=20,Ao=new ia,dh=new wt,Ro=null,Co=0,Po=0,Ai=(1+Math.sqrt(5))/2,ss=1/Ai,ph=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,Ai,ss),new R(0,Ai,-ss),new R(ss,0,Ai),new R(-ss,0,Ai),new R(Ai,ss,0),new R(-Ai,ss,0)],sa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ro,Co,Po),t.scissorTest=!1,Lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ro=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:Bs,format:vn,colorSpace:mi,depthBuffer:!1},i=mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qm(r)),this._blurMaterial=t0(r,t,e)}return i}_compileMaterial(t){let e=new ne(this._lodPlanes[0],t);this._renderer.compile(e,Ao)}_sceneToCubeUV(t,e,n,i){let o=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(dh),h.toneMapping=li,h.autoClear=!1;let d=new ke({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),g=new ne(new Wn,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(dh),x=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Lr(i,M*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ds||t.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ao)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=ph[(i-1)%ph.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ne(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ci-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let p=[],M=0;for(let E=0;E<Ci;++E){let D=E/x,Z=Math.exp(-D*D/2);p.push(Z),E===0?M+=Z:E<m&&(M+=2*Z)}for(let E=0;E<p.length;E++)p[E]=p[E]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let T=this._sizeLods[i],C=3*T*(i>_-cs?i-_+cs:0),A=4*(this._cubeSize-T);Lr(e,C,A,3*T,2*T),l.setRenderTarget(e),l.render(u,Ao)}};function Qm(s){let t=[],e=[],n=[],i=s,r=s-cs+1+fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-cs?l=fh[a-s+cs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*d),_=new Float32Array(m*g*d),T=new Float32Array(p*g*d);for(let A=0;A<d;A++){let E=A%3*2/3-1,D=A>2?0:-1,Z=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];M.set(Z,x*g*A),_.set(f,m*g*A);let v=[A,A,A,A,A,A];T.set(v,p*g*A)}let C=new Ce;C.setAttribute("position",new Me(M,x)),C.setAttribute("uv",new Me(_,m)),C.setAttribute("faceIndex",new Me(T,p)),t.push(C),i>cs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mh(s,t,e){let n=new Gn(s,t,e);return n.texture.mapping=Sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function t0(s,t,e){let n=new Float32Array(Ci),i=new R(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function gh(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function xh(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function e0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ho||l===Vo,h=l===ds||l===ps;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new sa(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new sa(s));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function n0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function i0(s,t,e,n){let i={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete i[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let _=0,T=M.length;_<T;_+=3){let C=M[_+0],A=M[_+1],E=M[_+2];f.push(C,A,A,E,E,C)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,T=M.length/3-1;_<T;_+=3){let C=_+0,A=_+1,E=_+2;f.push(C,A,A,E,E,C)}}else return;let m=new(iu(f)?ta:Qr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function s0(s,t,e,n){let i=n.isWebGL2,r;function a(d){r=d}let o,l;function c(d){o=d.type,l=d.bytesPerElement}function h(d,g){s.drawElements(r,g,o,d*l),e.update(g,r,1)}function u(d,g,x){if(x===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,d*l,x),e.update(g,r,x)}function f(d,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(d[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,d,0,x);let p=0;for(let M=0;M<x;M++)p+=g[M];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function r0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function a0(s,t){return s[0]-t[0]}function o0(s,t){return Math.abs(t[1])-Math.abs(s[1])}function l0(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new fe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,x=r.get(h);if(x===void 0||x.count!==g){let V=function(){v.dispose(),r.delete(h),h.removeEventListener("dispose",V)};x!==void 0&&x.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],A=0;m===!0&&(A=1),p===!0&&(A=2),M===!0&&(A=3);let E=h.attributes.position.count*A,D=1;E>t.maxTextureSize&&(D=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let Z=new Float32Array(E*D*4*g),v=new Kr(Z,E,D,g);v.type=Hn,v.needsUpdate=!0;let b=A*4;for(let q=0;q<g;q++){let P=_[q],W=T[q],B=C[q],J=E*D*4*q;for(let Y=0;Y<P.count;Y++){let K=Y*b;m===!0&&(a.fromBufferAttribute(P,Y),Z[J+K+0]=a.x,Z[J+K+1]=a.y,Z[J+K+2]=a.z,Z[J+K+3]=0),p===!0&&(a.fromBufferAttribute(W,Y),Z[J+K+4]=a.x,Z[J+K+5]=a.y,Z[J+K+6]=a.z,Z[J+K+7]=0),M===!0&&(a.fromBufferAttribute(B,Y),Z[J+K+8]=a.x,Z[J+K+9]=a.y,Z[J+K+10]=a.z,Z[J+K+11]=B.itemSize===4?a.w:1)}}x={count:g,texture:v,size:new lt(E,D)},r.set(h,x),h.addEventListener("dispose",V)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let m=0;for(let M=0;M<f.length;M++)m+=f[M];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f)}u.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let _=0;_<d;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<d;_++){let T=g[_];T[0]=_,T[1]=f[_]}g.sort(o0);for(let _=0;_<8;_++)_<d&&g[_][1]?(o[_][0]=g[_][0],o[_][1]=g[_][1]):(o[_][0]=Number.MAX_SAFE_INTEGER,o[_][1]=0);o.sort(a0);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let T=o[_],C=T[0],A=T[1];C!==Number.MAX_SAFE_INTEGER&&A?(x&&h.getAttribute("morphTarget"+_)!==x[C]&&h.setAttribute("morphTarget"+_,x[C]),m&&h.getAttribute("morphNormal"+_)!==m[C]&&h.setAttribute("morphNormal"+_,m[C]),i[_]=A,p+=A):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}let M=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",M),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function c0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ra=class extends rn{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:Di,h!==Di&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Di&&(n=ri),n===void 0&&h===ms&&(n=Li),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lu=new rn,cu=new ra(1,1);cu.compareFunction=nu;var hu=new Kr,uu=new Zo,fu=new na,_h=[],yh=[],vh=new Float32Array(16),Mh=new Float32Array(9),bh=new Float32Array(4);function ys(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=_h[i];if(r===void 0&&(r=new Float32Array(i),_h[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Se(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ea(s,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function h0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function u0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),Se(e,t)}}function f0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),Se(e,t)}}function d0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),Se(e,t)}}function p0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;bh.set(n),s.uniformMatrix2fv(this.addr,!1,bh),Se(e,n)}}function m0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Mh.set(n),s.uniformMatrix3fv(this.addr,!1,Mh),Se(e,n)}}function g0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;vh.set(n),s.uniformMatrix4fv(this.addr,!1,vh),Se(e,n)}}function x0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function _0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),Se(e,t)}}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),Se(e,t)}}function v0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),Se(e,t)}}function M0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function b0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),Se(e,t)}}function S0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),Se(e,t)}}function w0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),Se(e,t)}}function E0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?cu:lu;e.setTexture2D(t||r,i)}function T0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||uu,i)}function A0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||fu,i)}function R0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hu,i)}function C0(s){switch(s){case 5126:return h0;case 35664:return u0;case 35665:return f0;case 35666:return d0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return x0;case 35667:case 35671:return _0;case 35668:case 35672:return y0;case 35669:case 35673:return v0;case 5125:return M0;case 36294:return b0;case 36295:return S0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return R0}}function P0(s,t){s.uniform1fv(this.addr,t)}function I0(s,t){let e=ys(t,this.size,2);s.uniform2fv(this.addr,e)}function L0(s,t){let e=ys(t,this.size,3);s.uniform3fv(this.addr,e)}function D0(s,t){let e=ys(t,this.size,4);s.uniform4fv(this.addr,e)}function U0(s,t){let e=ys(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function N0(s,t){let e=ys(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function k0(s,t){let e=ys(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function O0(s,t){s.uniform1iv(this.addr,t)}function F0(s,t){s.uniform2iv(this.addr,t)}function z0(s,t){s.uniform3iv(this.addr,t)}function B0(s,t){s.uniform4iv(this.addr,t)}function H0(s,t){s.uniform1uiv(this.addr,t)}function V0(s,t){s.uniform2uiv(this.addr,t)}function G0(s,t){s.uniform3uiv(this.addr,t)}function W0(s,t){s.uniform4uiv(this.addr,t)}function X0(s,t,e){let n=this.cache,i=t.length,r=Ea(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||lu,r[a])}function q0(s,t,e){let n=this.cache,i=t.length,r=Ea(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||uu,r[a])}function Y0(s,t,e){let n=this.cache,i=t.length,r=Ea(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||fu,r[a])}function $0(s,t,e){let n=this.cache,i=t.length,r=Ea(e,i);be(n,r)||(s.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||hu,r[a])}function Z0(s){switch(s){case 5126:return P0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return U0;case 35675:return N0;case 35676:return k0;case 5124:case 35670:return O0;case 35667:case 35671:return F0;case 35668:case 35672:return z0;case 35669:case 35673:return B0;case 5125:return H0;case 36294:return V0;case 36295:return G0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return q0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return $0}}var jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C0(e.type)}},Qo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z0(e.type)}},tl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Io=/(\w+)(\])?(\[|\.)?/g;function Sh(s,t){s.seq.push(t),s.map[t.id]=t}function J0(s,t,e){let n=s.name,i=n.length;for(Io.lastIndex=0;;){let r=Io.exec(n),a=Io.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Sh(e,c===void 0?new jo(o,s,t):new Qo(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new tl(o),Sh(e,u)),e=u}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);J0(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function wh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var K0=37297,j0=0;function Q0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function tg(s){let t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(s),n;switch(t===e?n="":t===qr&&e===Xr?n="LinearDisplayP3ToLinearSRGB":t===Xr&&e===qr&&(n="LinearSRGBToLinearDisplayP3"),s){case mi:case wa:return[n,"LinearTransferOETF"];case hn:case Ol:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Eh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Q0(s.getShaderSource(t),a)}else return i}function eg(s,t){let e=tg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ng(s,t){let e;switch(t){case yf:e="Linear";break;case vf:e="Reinhard";break;case Mf:e="OptimizedCineon";break;case Ul:e="ACESFilmic";break;case Sf:e="AgX";break;case wf:e="Neutral";break;case bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function ig(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hs).join(`
`)}function sg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function rg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function hs(s){return s!==""}function Th(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(s){return s.replace(og,cg)}var lg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function cg(s,t){let e=Ft[t];if(e===void 0){let n=lg.get(t);if(n!==void 0)e=Ft[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return el(e)}var hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(s){return s.replace(hg,ug)}function ug(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ch(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function fg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function dg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function pg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ps&&(t="ENVMAP_MODE_REFRACTION"),t}function mg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ba:t="ENVMAP_BLENDING_MULTIPLY";break;case xf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function gg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=fg(e),c=dg(e),h=pg(e),u=mg(e),f=gg(e),d=e.isWebGL2?"":ig(e),g=sg(e),x=rg(r),m=i.createProgram(),p,M,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(hs).join(`
`),p.length>0&&(p+=`
`),M=[d,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(hs).join(`
`),M.length>0&&(M+=`
`)):(p=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),M=[d,Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Ft.tonemapping_pars_fragment:"",e.toneMapping!==li?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ft.colorspace_pars_fragment,eg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),a=el(a),a=Th(a,e),a=Ah(a,e),o=el(o),o=Th(o,e),o=Ah(o,e),a=Rh(a),o=Rh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,M=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let T=_+p+a,C=_+M+o,A=wh(i,i.VERTEX_SHADER,T),E=wh(i,i.FRAGMENT_SHADER,C);i.attachShader(m,A),i.attachShader(m,E),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function D(V){if(s.debug.checkShaderErrors){let q=i.getProgramInfoLog(m).trim(),P=i.getShaderInfoLog(A).trim(),W=i.getShaderInfoLog(E).trim(),B=!0,J=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,A,E);else{let Y=Eh(i,A,"vertex"),K=Eh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+q+`
`+Y+`
`+K)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(P===""||W==="")&&(J=!1);J&&(V.diagnostics={runnable:B,programLog:q,vertexShader:{log:P,prefix:p},fragmentShader:{log:W,prefix:M}})}i.deleteShader(A),i.deleteShader(E),Z=new fs(i,m),v=ag(i,m)}let Z;this.getUniforms=function(){return Z===void 0&&D(this),Z};let v;this.getAttributes=function(){return v===void 0&&D(this),v};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(m,K0)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=j0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=E,this}var _g=0,nl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new il(t),e.set(t,n)),n}},il=class{constructor(t){this.id=_g++,this.code=t,this.usedTimes=0}};function yg(s,t,e,n,i,r,a){let o=new jr,l=new nl,c=new Set,h=[],u=i.isWebGL2,f=i.logarithmicDepthBuffer,d=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,b,V,q,P){let W=q.fog,B=P.geometry,J=v.isMeshStandardMaterial?q.environment:null,Y=(v.isMeshStandardMaterial?e:t).get(v.envMap||J),K=Y&&Y.mapping===Sa?Y.image.height:null,it=x[v.type];v.precision!==null&&(g=i.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));let at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pt=at!==void 0?at.length:0,Ut=0;B.morphAttributes.position!==void 0&&(Ut=1),B.morphAttributes.normal!==void 0&&(Ut=2),B.morphAttributes.color!==void 0&&(Ut=3);let G,tt,dt,Ct;if(it){let ie=Rn[it];G=ie.vertexShader,tt=ie.fragmentShader}else G=v.vertexShader,tt=v.fragmentShader,l.update(v),dt=l.getVertexShaderID(v),Ct=l.getFragmentShaderID(v);let vt=s.getRenderTarget(),mt=P.isInstancedMesh===!0,jt=P.isBatchedMesh===!0,Pt=!!v.map,N=!!v.matcap,De=!!Y,bt=!!v.aoMap,Xt=!!v.lightMap,Et=!!v.bumpMap,Zt=!!v.normalMap,Vt=!!v.displacementMap,qt=!!v.emissiveMap,ge=!!v.metalnessMap,w=!!v.roughnessMap,y=v.anisotropy>0,X=v.clearcoat>0,j=v.iridescence>0,et=v.sheen>0,Q=v.transmission>0,Nt=y&&!!v.anisotropyMap,Tt=X&&!!v.clearcoatMap,ot=X&&!!v.clearcoatNormalMap,ht=X&&!!v.clearcoatRoughnessMap,kt=j&&!!v.iridescenceMap,nt=j&&!!v.iridescenceThicknessMap,ye=et&&!!v.sheenColorMap,Yt=et&&!!v.sheenRoughnessMap,Mt=!!v.specularMap,gt=!!v.specularColorMap,_t=!!v.specularIntensityMap,Jt=Q&&!!v.transmissionMap,Lt=Q&&!!v.thicknessMap,ce=!!v.gradientMap,I=!!v.alphaMap,ct=v.alphaTest>0,F=!!v.alphaHash,st=!!v.extensions,ut=li;v.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let $t={isWebGL2:u,shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:tt,defines:v.defines,customVertexShaderID:dt,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:jt,instancing:mt,instancingColor:mt&&P.instanceColor!==null,instancingMorph:mt&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:vt===null?s.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:mi,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:N,envMap:De,envMapMode:De&&Y.mapping,envMapCubeUVHeight:K,aoMap:bt,lightMap:Xt,bumpMap:Et,normalMap:Zt,displacementMap:d&&Vt,emissiveMap:qt,normalMapObjectSpace:Zt&&v.normalMapType===Nf,normalMapTangentSpace:Zt&&v.normalMapType===kl,metalnessMap:ge,roughnessMap:w,anisotropy:y,anisotropyMap:Nt,clearcoat:X,clearcoatMap:Tt,clearcoatNormalMap:ot,clearcoatRoughnessMap:ht,iridescence:j,iridescenceMap:kt,iridescenceThicknessMap:nt,sheen:et,sheenColorMap:ye,sheenRoughnessMap:Yt,specularMap:Mt,specularColorMap:gt,specularIntensityMap:_t,transmission:Q,transmissionMap:Jt,thicknessMap:Lt,gradientMap:ce,opaque:v.transparent===!1&&v.blending===oi&&v.alphaToCoverage===!1,alphaMap:I,alphaTest:ct,alphaHash:F,combine:v.combine,mapUv:Pt&&m(v.map.channel),aoMapUv:bt&&m(v.aoMap.channel),lightMapUv:Xt&&m(v.lightMap.channel),bumpMapUv:Et&&m(v.bumpMap.channel),normalMapUv:Zt&&m(v.normalMap.channel),displacementMapUv:Vt&&m(v.displacementMap.channel),emissiveMapUv:qt&&m(v.emissiveMap.channel),metalnessMapUv:ge&&m(v.metalnessMap.channel),roughnessMapUv:w&&m(v.roughnessMap.channel),anisotropyMapUv:Nt&&m(v.anisotropyMap.channel),clearcoatMapUv:Tt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:ot&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&m(v.sheenRoughnessMap.channel),specularMapUv:Mt&&m(v.specularMap.channel),specularColorMapUv:gt&&m(v.specularColorMap.channel),specularIntensityMapUv:_t&&m(v.specularIntensityMap.channel),transmissionMapUv:Jt&&m(v.transmissionMap.channel),thicknessMapUv:Lt&&m(v.thicknessMap.channel),alphaMapUv:I&&m(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Zt||y),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!B.attributes.uv&&(Pt||I),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:P.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&V.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&te.getTransfer(v.map.colorSpace)===ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_n,flipSided:v.side===Ge,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:st&&v.extensions.derivatives===!0,extensionFragDepth:st&&v.extensions.fragDepth===!0,extensionDrawBuffers:st&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:st&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:st&&v.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function M(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let V in v.defines)b.push(V),b.push(v.defines[V]);return v.isRawShaderMaterial===!1&&(_(b,v),T(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function _(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function T(v,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.instancingMorph&&o.enable(4),b.matcap&&o.enable(5),b.envMap&&o.enable(6),b.normalMapObjectSpace&&o.enable(7),b.normalMapTangentSpace&&o.enable(8),b.clearcoat&&o.enable(9),b.iridescence&&o.enable(10),b.alphaTest&&o.enable(11),b.vertexColors&&o.enable(12),b.vertexAlphas&&o.enable(13),b.vertexUv1s&&o.enable(14),b.vertexUv2s&&o.enable(15),b.vertexUv3s&&o.enable(16),b.vertexTangents&&o.enable(17),b.anisotropy&&o.enable(18),b.alphaHash&&o.enable(19),b.batching&&o.enable(20),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.alphaToCoverage&&o.enable(20),v.push(o.mask)}function C(v){let b=x[v.type],V;if(b){let q=Rn[b];V=ad.clone(q.uniforms)}else V=v.uniforms;return V}function A(v,b){let V;for(let q=0,P=h.length;q<P;q++){let W=h[q];if(W.cacheKey===b){V=W,++V.usedTimes;break}}return V===void 0&&(V=new xg(s,b,v,r),h.push(V)),V}function E(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function D(v){l.remove(v)}function Z(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:C,acquireProgram:A,releaseProgram:E,releaseShaderCache:D,programs:h,dispose:Z}}function vg(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Mg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ph(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ih(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Mg),n.length>1&&n.sort(f||Ph),i.length>1&&i.sort(f||Ph)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function bg(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Ih,s.set(n,[a])):i>=r.length?(a=new Ih,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Sg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new wt};break;case"SpotLight":e={position:new R,direction:new R,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function wg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Eg=0;function Tg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ag(s,t){let e=new Sg,n=wg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new R);let r=new R,a=new oe,o=new oe;function l(h,u){let f=0,d=0,g=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let x=0,m=0,p=0,M=0,_=0,T=0,C=0,A=0,E=0,D=0,Z=0;h.sort(Tg);let v=u===!0?Math.PI:1;for(let V=0,q=h.length;V<q;V++){let P=h[V],W=P.color,B=P.intensity,J=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=W.r*B*v,d+=W.g*B*v,g+=W.b*B*v;else if(P.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(P.sh.coefficients[K],B);Z++}else if(P.isDirectionalLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity*v),P.castShadow){let it=P.shadow,at=n.get(P);at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,i.directionalShadow[x]=at,i.directionalShadowMap[x]=Y,i.directionalShadowMatrix[x]=P.shadow.matrix,T++}i.directional[x]=K,x++}else if(P.isSpotLight){let K=e.get(P);K.position.setFromMatrixPosition(P.matrixWorld),K.color.copy(W).multiplyScalar(B*v),K.distance=J,K.coneCos=Math.cos(P.angle),K.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),K.decay=P.decay,i.spot[p]=K;let it=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,it.updateMatrices(P),P.castShadow&&D++),i.spotLightMatrix[p]=it.matrix,P.castShadow){let at=n.get(P);at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,i.spotShadow[p]=at,i.spotShadowMap[p]=Y,A++}p++}else if(P.isRectAreaLight){let K=e.get(P);K.color.copy(W).multiplyScalar(B),K.halfWidth.set(P.width*.5,0,0),K.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=K,M++}else if(P.isPointLight){let K=e.get(P);if(K.color.copy(P.color).multiplyScalar(P.intensity*v),K.distance=P.distance,K.decay=P.decay,P.castShadow){let it=P.shadow,at=n.get(P);at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,i.pointShadow[m]=at,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=P.shadow.matrix,C++}i.point[m]=K,m++}else if(P.isHemisphereLight){let K=e.get(P);K.skyColor.copy(P.color).multiplyScalar(B*v),K.groundColor.copy(P.groundColor).multiplyScalar(B*v),i.hemi[_]=K,_++}}M>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let b=i.hash;(b.directionalLength!==x||b.pointLength!==m||b.spotLength!==p||b.rectAreaLength!==M||b.hemiLength!==_||b.numDirectionalShadows!==T||b.numPointShadows!==C||b.numSpotShadows!==A||b.numSpotMaps!==E||b.numLightProbes!==Z)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=M,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.pointShadow.length=C,i.pointShadowMap.length=C,i.spotShadow.length=A,i.spotShadowMap.length=A,i.directionalShadowMatrix.length=T,i.pointShadowMatrix.length=C,i.spotLightMatrix.length=A+E-D,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=Z,b.directionalLength=x,b.pointLength=m,b.spotLength=p,b.rectAreaLength=M,b.hemiLength=_,b.numDirectionalShadows=T,b.numPointShadows=C,b.numSpotShadows=A,b.numSpotMaps=E,b.numLightProbes=Z,i.version=Eg++)}function c(h,u){let f=0,d=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let M=0,_=h.length;M<_;M++){let T=h[M];if(T.isDirectionalLight){let C=i.directional[f];C.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),f++}else if(T.isSpotLight){let C=i.spot[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let C=i.rectArea[x];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),o.identity(),a.copy(T.matrixWorld),a.premultiply(p),o.extractRotation(a),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let C=i.point[d];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),d++}else if(T.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function Lh(s,t){let e=new Ag(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Rg(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Lh(s,t),e.set(r,[l])):a>=o.length?(l=new Lh(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var sl=class extends bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Cg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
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
}`;function Ig(s,t,e){let n=new Vs,i=new lt,r=new lt,a=new fe,o=new sl({depthPacking:Uf}),l=new rl,c={},h=e.maxTextureSize,u={[ui]:Ge,[Ge]:ui,[_n]:_n},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Cg,fragmentShader:Pg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ne(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let p=this.type;this.render=function(A,E,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let Z=s.getRenderTarget(),v=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),V=s.state;V.setBlending(ai),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let q=p!==zn&&this.type===zn,P=p===zn&&this.type!==zn;for(let W=0,B=A.length;W<B;W++){let J=A[W],Y=J.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let K=Y.getFrameExtents();if(i.multiply(K),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,Y.mapSize.y=r.y)),Y.map===null||q===!0||P===!0){let at=this.type!==zn?{minFilter:Je,magFilter:Je}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Gn(i.x,i.y,at),Y.map.texture.name=J.name+".shadowMap",Y.camera.updateProjectionMatrix()}s.setRenderTarget(Y.map),s.clear();let it=Y.getViewportCount();for(let at=0;at<it;at++){let pt=Y.getViewport(at);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),V.viewport(a),Y.updateMatrices(J,at),n=Y.getFrustum(),T(E,D,Y.camera,J,this.type)}Y.isPointLightShadow!==!0&&this.type===zn&&M(Y,D),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(Z,v,b)};function M(A,E){let D=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Gn(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,D,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,D,d,x,null)}function _(A,E,D,Z){let v=null,b=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(b!==void 0)v=b;else if(v=D.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let V=v.uuid,q=E.uuid,P=c[V];P===void 0&&(P={},c[V]=P);let W=P[q];W===void 0&&(W=v.clone(),P[q]=W,E.addEventListener("dispose",C)),v=W}if(v.visible=E.visible,v.wireframe=E.wireframe,Z===zn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let V=s.properties.get(v);V.light=D}return v}function T(A,E,D,Z,v){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===zn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let q=t.update(A),P=A.material;if(Array.isArray(P)){let W=q.groups;for(let B=0,J=W.length;B<J;B++){let Y=W[B],K=P[Y.materialIndex];if(K&&K.visible){let it=_(A,K,Z,v);A.onBeforeShadow(s,A,E,D,q,it,Y),s.renderBufferDirect(D,null,q,it,A,Y),A.onAfterShadow(s,A,E,D,q,it,Y)}}}else if(P.visible){let W=_(A,P,Z,v);A.onBeforeShadow(s,A,E,D,q,W,null),s.renderBufferDirect(D,null,q,W,A,null),A.onAfterShadow(s,A,E,D,q,W,null)}}let V=A.children;for(let q=0,P=V.length;q<P;q++)T(V[q],E,D,Z,v)}function C(A){A.target.removeEventListener("dispose",C);for(let D in c){let Z=c[D],v=A.target.uuid;v in Z&&(Z[v].dispose(),delete Z[v])}}}function Lg(s,t,e){let n=e.isWebGL2;function i(){let I=!1,ct=new fe,F=null,st=new fe(0,0,0,0);return{setMask:function(ut){F!==ut&&!I&&(s.colorMask(ut,ut,ut,ut),F=ut)},setLocked:function(ut){I=ut},setClear:function(ut,$t,ie,Ue,on){on===!0&&(ut*=Ue,$t*=Ue,ie*=Ue),ct.set(ut,$t,ie,Ue),st.equals(ct)===!1&&(s.clearColor(ut,$t,ie,Ue),st.copy(ct))},reset:function(){I=!1,F=null,st.set(-1,0,0,0)}}}function r(){let I=!1,ct=null,F=null,st=null;return{setTest:function(ut){ut?mt(s.DEPTH_TEST):jt(s.DEPTH_TEST)},setMask:function(ut){ct!==ut&&!I&&(s.depthMask(ut),ct=ut)},setFunc:function(ut){if(F!==ut){switch(ut){case hf:s.depthFunc(s.NEVER);break;case uf:s.depthFunc(s.ALWAYS);break;case ff:s.depthFunc(s.LESS);break;case Hr:s.depthFunc(s.LEQUAL);break;case df:s.depthFunc(s.EQUAL);break;case pf:s.depthFunc(s.GEQUAL);break;case mf:s.depthFunc(s.GREATER);break;case gf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}F=ut}},setLocked:function(ut){I=ut},setClear:function(ut){st!==ut&&(s.clearDepth(ut),st=ut)},reset:function(){I=!1,ct=null,F=null,st=null}}}function a(){let I=!1,ct=null,F=null,st=null,ut=null,$t=null,ie=null,Ue=null,on=null;return{setTest:function(se){I||(se?mt(s.STENCIL_TEST):jt(s.STENCIL_TEST))},setMask:function(se){ct!==se&&!I&&(s.stencilMask(se),ct=se)},setFunc:function(se,qe,En){(F!==se||st!==qe||ut!==En)&&(s.stencilFunc(se,qe,En),F=se,st=qe,ut=En)},setOp:function(se,qe,En){($t!==se||ie!==qe||Ue!==En)&&(s.stencilOp(se,qe,En),$t=se,ie=qe,Ue=En)},setLocked:function(se){I=se},setClear:function(se){on!==se&&(s.clearStencil(se),on=se)},reset:function(){I=!1,ct=null,F=null,st=null,ut=null,$t=null,ie=null,Ue=null,on=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,x=[],m=null,p=!1,M=null,_=null,T=null,C=null,A=null,E=null,D=null,Z=new wt(0,0,0),v=0,b=!1,V=null,q=null,P=null,W=null,B=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,K=0,it=s.getParameter(s.VERSION);it.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(it)[1]),Y=K>=1):it.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),Y=K>=2);let at=null,pt={},Ut=s.getParameter(s.SCISSOR_BOX),G=s.getParameter(s.VIEWPORT),tt=new fe().fromArray(Ut),dt=new fe().fromArray(G);function Ct(I,ct,F,st){let ut=new Uint8Array(4),$t=s.createTexture();s.bindTexture(I,$t),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ie=0;ie<F;ie++)n&&(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)?s.texImage3D(ct,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(ct+ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return $t}let vt={};vt[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(vt[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),mt(s.DEPTH_TEST),l.setFunc(Hr),Vt(!1),qt(uc),mt(s.CULL_FACE),Et(ai);function mt(I){f[I]!==!0&&(s.enable(I),f[I]=!0)}function jt(I){f[I]!==!1&&(s.disable(I),f[I]=!1)}function Pt(I,ct){return d[I]!==ct?(s.bindFramebuffer(I,ct),d[I]=ct,n&&(I===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ct),I===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ct)),!0):!1}function N(I,ct){let F=x,st=!1;if(I){F=g.get(ct),F===void 0&&(F=[],g.set(ct,F));let ut=I.textures;if(F.length!==ut.length||F[0]!==s.COLOR_ATTACHMENT0){for(let $t=0,ie=ut.length;$t<ie;$t++)F[$t]=s.COLOR_ATTACHMENT0+$t;F.length=ut.length,st=!0}}else F[0]!==s.BACK&&(F[0]=s.BACK,st=!0);if(st)if(e.isWebGL2)s.drawBuffers(F);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(F);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function De(I){return m!==I?(s.useProgram(I),m=I,!0):!1}let bt={[Ri]:s.FUNC_ADD,[$u]:s.FUNC_SUBTRACT,[Zu]:s.FUNC_REVERSE_SUBTRACT};if(n)bt[pc]=s.MIN,bt[mc]=s.MAX;else{let I=t.get("EXT_blend_minmax");I!==null&&(bt[pc]=I.MIN_EXT,bt[mc]=I.MAX_EXT)}let Xt={[Ju]:s.ZERO,[Ku]:s.ONE,[ju]:s.SRC_COLOR,[zo]:s.SRC_ALPHA,[rf]:s.SRC_ALPHA_SATURATE,[nf]:s.DST_COLOR,[tf]:s.DST_ALPHA,[Qu]:s.ONE_MINUS_SRC_COLOR,[Bo]:s.ONE_MINUS_SRC_ALPHA,[sf]:s.ONE_MINUS_DST_COLOR,[ef]:s.ONE_MINUS_DST_ALPHA,[af]:s.CONSTANT_COLOR,[of]:s.ONE_MINUS_CONSTANT_COLOR,[lf]:s.CONSTANT_ALPHA,[cf]:s.ONE_MINUS_CONSTANT_ALPHA};function Et(I,ct,F,st,ut,$t,ie,Ue,on,se){if(I===ai){p===!0&&(jt(s.BLEND),p=!1);return}if(p===!1&&(mt(s.BLEND),p=!0),I!==Yu){if(I!==M||se!==b){if((_!==Ri||A!==Ri)&&(s.blendEquation(s.FUNC_ADD),_=Ri,A=Ri),se)switch(I){case oi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pn:s.blendFunc(s.ONE,s.ONE);break;case fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case oi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pn:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case fc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,C=null,E=null,D=null,Z.set(0,0,0),v=0,M=I,b=se}return}ut=ut||ct,$t=$t||F,ie=ie||st,(ct!==_||ut!==A)&&(s.blendEquationSeparate(bt[ct],bt[ut]),_=ct,A=ut),(F!==T||st!==C||$t!==E||ie!==D)&&(s.blendFuncSeparate(Xt[F],Xt[st],Xt[$t],Xt[ie]),T=F,C=st,E=$t,D=ie),(Ue.equals(Z)===!1||on!==v)&&(s.blendColor(Ue.r,Ue.g,Ue.b,on),Z.copy(Ue),v=on),M=I,b=!1}function Zt(I,ct){I.side===_n?jt(s.CULL_FACE):mt(s.CULL_FACE);let F=I.side===Ge;ct&&(F=!F),Vt(F),I.blending===oi&&I.transparent===!1?Et(ai):Et(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);let st=I.stencilWrite;c.setTest(st),st&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),w(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?mt(s.SAMPLE_ALPHA_TO_COVERAGE):jt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){V!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),V=I)}function qt(I){I!==Wu?(mt(s.CULL_FACE),I!==q&&(I===uc?s.cullFace(s.BACK):I===Xu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):jt(s.CULL_FACE),q=I}function ge(I){I!==P&&(Y&&s.lineWidth(I),P=I)}function w(I,ct,F){I?(mt(s.POLYGON_OFFSET_FILL),(W!==ct||B!==F)&&(s.polygonOffset(ct,F),W=ct,B=F)):jt(s.POLYGON_OFFSET_FILL)}function y(I){I?mt(s.SCISSOR_TEST):jt(s.SCISSOR_TEST)}function X(I){I===void 0&&(I=s.TEXTURE0+J-1),at!==I&&(s.activeTexture(I),at=I)}function j(I,ct,F){F===void 0&&(at===null?F=s.TEXTURE0+J-1:F=at);let st=pt[F];st===void 0&&(st={type:void 0,texture:void 0},pt[F]=st),(st.type!==I||st.texture!==ct)&&(at!==F&&(s.activeTexture(F),at=F),s.bindTexture(I,ct||vt[I]),st.type=I,st.texture=ct)}function et(){let I=pt[at];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Tt(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function kt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Yt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Mt(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(I){tt.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function _t(I){dt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),dt.copy(I))}function Jt(I,ct){let F=u.get(ct);F===void 0&&(F=new WeakMap,u.set(ct,F));let st=F.get(I);st===void 0&&(st=s.getUniformBlockIndex(ct,I.name),F.set(I,st))}function Lt(I,ct){let st=u.get(ct).get(I);h.get(ct)!==st&&(s.uniformBlockBinding(ct,st,I.__bindingPointIndex),h.set(ct,st))}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},at=null,pt={},d={},g=new WeakMap,x=[],m=null,p=!1,M=null,_=null,T=null,C=null,A=null,E=null,D=null,Z=new wt(0,0,0),v=0,b=!1,V=null,q=null,P=null,W=null,B=null,tt.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:mt,disable:jt,bindFramebuffer:Pt,drawBuffers:N,useProgram:De,setBlending:Et,setMaterial:Zt,setFlipSided:Vt,setCullFace:qt,setLineWidth:ge,setPolygonOffset:w,setScissorTest:y,activeTexture:X,bindTexture:j,unbindTexture:et,compressedTexImage2D:Q,compressedTexImage3D:Nt,texImage2D:Yt,texImage3D:Mt,updateUBOMapping:Jt,uniformBlockBinding:Lt,texStorage2D:nt,texStorage3D:ye,texSubImage2D:Tt,texSubImage3D:ot,compressedTexSubImage2D:ht,compressedTexSubImage3D:kt,scissor:gt,viewport:_t,reset:ce}}function Dg(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new lt,u=new WeakMap,f,d=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,y){return g?new OffscreenCanvas(w,y):$r("canvas")}function m(w,y,X,j){let et=1,Q=ge(w);if((Q.width>j||Q.height>j)&&(et=j/Math.max(Q.width,Q.height)),et<1||y===!0)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Nt=y?Yo:Math.floor,Tt=Nt(et*Q.width),ot=Nt(et*Q.height);f===void 0&&(f=x(Tt,ot));let ht=X?x(Tt,ot):f;return ht.width=Tt,ht.height=ot,ht.getContext("2d").drawImage(w,0,0,Tt,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Tt+"x"+ot+")."),ht}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),w;return w}function p(w){let y=ge(w);return Yc(y.width)&&Yc(y.height)}function M(w){return o?!1:w.wrapS!==yn||w.wrapT!==yn||w.minFilter!==Je&&w.minFilter!==Qe}function _(w,y){return w.generateMipmaps&&y&&w.minFilter!==Je&&w.minFilter!==Qe}function T(w){s.generateMipmap(w)}function C(w,y,X,j,et=!1){if(o===!1)return y;if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=y;if(y===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8)),y===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),y===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8)),y===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),y===s.RGBA){let Nt=et?Wr:te.getTransfer(j);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=Nt===ae?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function A(w,y,X){return _(w,X)===!0||w.isFramebufferTexture&&w.minFilter!==Je&&w.minFilter!==Qe?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function E(w){return w===Je||w===gc||w===As?s.NEAREST:s.LINEAR}function D(w){let y=w.target;y.removeEventListener("dispose",D),v(y),y.isVideoTexture&&u.delete(y)}function Z(w){let y=w.target;y.removeEventListener("dispose",Z),V(y)}function v(w){let y=n.get(w);if(y.__webglInit===void 0)return;let X=w.source,j=d.get(X);if(j){let et=j[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(w),Object.keys(j).length===0&&d.delete(X)}n.remove(w)}function b(w){let y=n.get(w);s.deleteTexture(y.__webglTexture);let X=w.source,j=d.get(X);delete j[y.__cacheKey],a.memory.textures--}function V(w){let y=n.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let et=0;et<y.__webglFramebuffer[j].length;et++)s.deleteFramebuffer(y.__webglFramebuffer[j][et]);else s.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)s.deleteFramebuffer(y.__webglFramebuffer[j]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let X=w.textures;for(let j=0,et=X.length;j<et;j++){let Q=n.get(X[j]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(X[j])}n.remove(w)}let q=0;function P(){q=0}function W(){let w=q;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),q+=1,w}function B(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function J(w,y){let X=n.get(w);if(w.isVideoTexture&&Vt(w),w.isRenderTargetTexture===!1&&w.version>0&&X.__version!==w.version){let j=w.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{dt(X,w,y);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+y)}function Y(w,y){let X=n.get(w);if(w.version>0&&X.__version!==w.version){dt(X,w,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+y)}function K(w,y){let X=n.get(w);if(w.version>0&&X.__version!==w.version){dt(X,w,y);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+y)}function it(w,y){let X=n.get(w);if(w.version>0&&X.__version!==w.version){Ct(X,w,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+y)}let at={[zs]:s.REPEAT,[yn]:s.CLAMP_TO_EDGE,[Go]:s.MIRRORED_REPEAT},pt={[Je]:s.NEAREST,[gc]:s.NEAREST_MIPMAP_NEAREST,[As]:s.NEAREST_MIPMAP_LINEAR,[Qe]:s.LINEAR,[ja]:s.LINEAR_MIPMAP_NEAREST,[Pi]:s.LINEAR_MIPMAP_LINEAR},Ut={[kf]:s.NEVER,[Vf]:s.ALWAYS,[Of]:s.LESS,[nu]:s.LEQUAL,[Ff]:s.EQUAL,[Hf]:s.GEQUAL,[zf]:s.GREATER,[Bf]:s.NOTEQUAL};function G(w,y,X){if(y.type===Hn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Qe||y.magFilter===ja||y.magFilter===As||y.magFilter===Pi||y.minFilter===Qe||y.minFilter===ja||y.minFilter===As||y.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),X?(s.texParameteri(w,s.TEXTURE_WRAP_S,at[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,at[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,at[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,pt[y.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,pt[y.minFilter])):(s.texParameteri(w,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(w,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(y.wrapS!==yn||y.wrapT!==yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(w,s.TEXTURE_MAG_FILTER,E(y.magFilter)),s.texParameteri(w,s.TEXTURE_MIN_FILTER,E(y.minFilter)),y.minFilter!==Je&&y.minFilter!==Qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Ut[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Je||y.minFilter!==As&&y.minFilter!==Pi||y.type===Hn&&t.has("OES_texture_float_linear")===!1||o===!1&&y.type===Bs&&t.has("OES_texture_half_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function tt(w,y){let X=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",D));let j=y.source,et=d.get(j);et===void 0&&(et={},d.set(j,et));let Q=B(y);if(Q!==w.__cacheKey){et[Q]===void 0&&(et[Q]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),et[Q].usedTimes++;let Nt=et[w.__cacheKey];Nt!==void 0&&(et[w.__cacheKey].usedTimes--,Nt.usedTimes===0&&b(y)),w.__cacheKey=Q,w.__webglTexture=et[Q].texture}return X}function dt(w,y,X){let j=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=s.TEXTURE_3D);let et=tt(w,y),Q=y.source;e.bindTexture(j,w.__webglTexture,s.TEXTURE0+X);let Nt=n.get(Q);if(Q.version!==Nt.__version||et===!0){e.activeTexture(s.TEXTURE0+X);let Tt=te.getPrimaries(te.workingColorSpace),ot=y.colorSpace===si?null:te.getPrimaries(y.colorSpace),ht=y.colorSpace===si||Tt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let kt=M(y)&&p(y.image)===!1,nt=m(y.image,kt,!1,i.maxTextureSize);nt=qt(y,nt);let ye=p(nt)||o,Yt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),gt=C(y.internalFormat,Yt,Mt,y.colorSpace,y.isVideoTexture);G(j,y,ye);let _t,Jt=y.mipmaps,Lt=o&&y.isVideoTexture!==!0&&gt!==eu,ce=Nt.__version===void 0||et===!0,I=Q.dataReady,ct=A(y,nt,ye);if(y.isDepthTexture)gt=s.DEPTH_COMPONENT,o?y.type===Hn?gt=s.DEPTH_COMPONENT32F:y.type===ri?gt=s.DEPTH_COMPONENT24:y.type===Li?gt=s.DEPTH24_STENCIL8:gt=s.DEPTH_COMPONENT16:y.type===Hn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Di&&gt===s.DEPTH_COMPONENT&&y.type!==Nl&&y.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=ri,Mt=r.convert(y.type)),y.format===ms&&gt===s.DEPTH_COMPONENT&&(gt=s.DEPTH_STENCIL,y.type!==Li&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Li,Mt=r.convert(y.type))),ce&&(Lt?e.texStorage2D(s.TEXTURE_2D,1,gt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,gt,nt.width,nt.height,0,Yt,Mt,null));else if(y.isDataTexture)if(Jt.length>0&&ye){Lt&&ce&&e.texStorage2D(s.TEXTURE_2D,ct,gt,Jt[0].width,Jt[0].height);for(let F=0,st=Jt.length;F<st;F++)_t=Jt[F],Lt?I&&e.texSubImage2D(s.TEXTURE_2D,F,0,0,_t.width,_t.height,Yt,Mt,_t.data):e.texImage2D(s.TEXTURE_2D,F,gt,_t.width,_t.height,0,Yt,Mt,_t.data);y.generateMipmaps=!1}else Lt?(ce&&e.texStorage2D(s.TEXTURE_2D,ct,gt,nt.width,nt.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,Yt,Mt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,gt,nt.width,nt.height,0,Yt,Mt,nt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Lt&&ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,gt,Jt[0].width,Jt[0].height,nt.depth);for(let F=0,st=Jt.length;F<st;F++)_t=Jt[F],y.format!==vn?Yt!==null?Lt?I&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,F,0,0,0,_t.width,_t.height,nt.depth,Yt,_t.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,F,gt,_t.width,_t.height,nt.depth,0,_t.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,F,0,0,0,_t.width,_t.height,nt.depth,Yt,Mt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,F,gt,_t.width,_t.height,nt.depth,0,Yt,Mt,_t.data)}else{Lt&&ce&&e.texStorage2D(s.TEXTURE_2D,ct,gt,Jt[0].width,Jt[0].height);for(let F=0,st=Jt.length;F<st;F++)_t=Jt[F],y.format!==vn?Yt!==null?Lt?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,F,0,0,_t.width,_t.height,Yt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,F,gt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?I&&e.texSubImage2D(s.TEXTURE_2D,F,0,0,_t.width,_t.height,Yt,Mt,_t.data):e.texImage2D(s.TEXTURE_2D,F,gt,_t.width,_t.height,0,Yt,Mt,_t.data)}else if(y.isDataArrayTexture)Lt?(ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,gt,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Yt,Mt,nt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,gt,nt.width,nt.height,nt.depth,0,Yt,Mt,nt.data);else if(y.isData3DTexture)Lt?(ce&&e.texStorage3D(s.TEXTURE_3D,ct,gt,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Yt,Mt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,gt,nt.width,nt.height,nt.depth,0,Yt,Mt,nt.data);else if(y.isFramebufferTexture){if(ce)if(Lt)e.texStorage2D(s.TEXTURE_2D,ct,gt,nt.width,nt.height);else{let F=nt.width,st=nt.height;for(let ut=0;ut<ct;ut++)e.texImage2D(s.TEXTURE_2D,ut,gt,F,st,0,Yt,Mt,null),F>>=1,st>>=1}}else if(Jt.length>0&&ye){if(Lt&&ce){let F=ge(Jt[0]);e.texStorage2D(s.TEXTURE_2D,ct,gt,F.width,F.height)}for(let F=0,st=Jt.length;F<st;F++)_t=Jt[F],Lt?I&&e.texSubImage2D(s.TEXTURE_2D,F,0,0,Yt,Mt,_t):e.texImage2D(s.TEXTURE_2D,F,gt,Yt,Mt,_t);y.generateMipmaps=!1}else if(Lt){if(ce){let F=ge(nt);e.texStorage2D(s.TEXTURE_2D,ct,gt,F.width,F.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Yt,Mt,nt)}else e.texImage2D(s.TEXTURE_2D,0,gt,Yt,Mt,nt);_(y,ye)&&T(j),Nt.__version=Q.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Ct(w,y,X){if(y.image.length!==6)return;let j=tt(w,y),et=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+X);let Q=n.get(et);if(et.version!==Q.__version||j===!0){e.activeTexture(s.TEXTURE0+X);let Nt=te.getPrimaries(te.workingColorSpace),Tt=y.colorSpace===si?null:te.getPrimaries(y.colorSpace),ot=y.colorSpace===si||Nt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let ht=y.isCompressedTexture||y.image[0].isCompressedTexture,kt=y.image[0]&&y.image[0].isDataTexture,nt=[];for(let F=0;F<6;F++)!ht&&!kt?nt[F]=m(y.image[F],!1,!0,i.maxCubemapSize):nt[F]=kt?y.image[F].image:y.image[F],nt[F]=qt(y,nt[F]);let ye=nt[0],Yt=p(ye)||o,Mt=r.convert(y.format,y.colorSpace),gt=r.convert(y.type),_t=C(y.internalFormat,Mt,gt,y.colorSpace),Jt=o&&y.isVideoTexture!==!0,Lt=Q.__version===void 0||j===!0,ce=et.dataReady,I=A(y,ye,Yt);G(s.TEXTURE_CUBE_MAP,y,Yt);let ct;if(ht){Jt&&Lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,I,_t,ye.width,ye.height);for(let F=0;F<6;F++){ct=nt[F].mipmaps;for(let st=0;st<ct.length;st++){let ut=ct[st];y.format!==vn?Mt!==null?Jt?ce&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,st,0,0,ut.width,ut.height,Mt,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,st,_t,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,st,0,0,ut.width,ut.height,Mt,gt,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,st,_t,ut.width,ut.height,0,Mt,gt,ut.data)}}}else{if(ct=y.mipmaps,Jt&&Lt){ct.length>0&&I++;let F=ge(nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,I,_t,F.width,F.height)}for(let F=0;F<6;F++)if(kt){Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,nt[F].width,nt[F].height,Mt,gt,nt[F].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,_t,nt[F].width,nt[F].height,0,Mt,gt,nt[F].data);for(let st=0;st<ct.length;st++){let $t=ct[st].image[F].image;Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,st+1,0,0,$t.width,$t.height,Mt,gt,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,st+1,_t,$t.width,$t.height,0,Mt,gt,$t.data)}}else{Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Mt,gt,nt[F]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,_t,Mt,gt,nt[F]);for(let st=0;st<ct.length;st++){let ut=ct[st];Jt?ce&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,st+1,0,0,Mt,gt,ut.image[F]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+F,st+1,_t,Mt,gt,ut.image[F])}}}_(y,Yt)&&T(s.TEXTURE_CUBE_MAP),Q.__version=et.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function vt(w,y,X,j,et,Q){let Nt=r.convert(X.format,X.colorSpace),Tt=r.convert(X.type),ot=C(X.internalFormat,Nt,Tt,X.colorSpace);if(!n.get(y).__hasExternalTextures){let kt=Math.max(1,y.width>>Q),nt=Math.max(1,y.height>>Q);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,ot,kt,nt,y.depth,0,Nt,Tt,null):e.texImage2D(et,Q,ot,kt,nt,0,Nt,Tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),Zt(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,et,n.get(X).__webglTexture,0,Et(y)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,et,n.get(X).__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(w,y,X){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer&&!y.stencilBuffer){let j=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||Zt(y)){let et=y.depthTexture;et&&et.isDepthTexture&&(et.type===Hn?j=s.DEPTH_COMPONENT32F:et.type===ri&&(j=s.DEPTH_COMPONENT24));let Q=Et(y);Zt(y)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,j,y.width,y.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,j,y.width,y.height)}else s.renderbufferStorage(s.RENDERBUFFER,j,y.width,y.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,w)}else if(y.depthBuffer&&y.stencilBuffer){let j=Et(y);X&&Zt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,j,s.DEPTH24_STENCIL8,y.width,y.height):Zt(y)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,j,s.DEPTH24_STENCIL8,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,w)}else{let j=y.textures;for(let et=0;et<j.length;et++){let Q=j[et],Nt=r.convert(Q.format,Q.colorSpace),Tt=r.convert(Q.type),ot=C(Q.internalFormat,Nt,Tt,Q.colorSpace),ht=Et(y);X&&Zt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,ot,y.width,y.height):Zt(y)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,ot,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ot,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function jt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),J(y.depthTexture,0);let j=n.get(y.depthTexture).__webglTexture,et=Et(y);if(y.depthTexture.format===Di)Zt(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(y.depthTexture.format===ms)Zt(y)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Pt(w){let y=n.get(w),X=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");jt(y.__webglFramebuffer,w)}else if(X){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]=s.createRenderbuffer(),mt(y.__webglDepthbuffer[j],w,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=s.createRenderbuffer(),mt(y.__webglDepthbuffer,w,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function N(w,y,X){let j=n.get(w);y!==void 0&&vt(j.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&Pt(w)}function De(w){let y=w.texture,X=n.get(w),j=n.get(y);w.addEventListener("dispose",Z);let et=w.textures,Q=w.isWebGLCubeRenderTarget===!0,Nt=et.length>1,Tt=p(w)||o;if(Nt||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=y.version,a.memory.textures++),Q){X.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(o&&y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer[ot]=[];for(let ht=0;ht<y.mipmaps.length;ht++)X.__webglFramebuffer[ot][ht]=s.createFramebuffer()}else X.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(o&&y.mipmaps&&y.mipmaps.length>0){X.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)X.__webglFramebuffer[ot]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Nt)if(i.drawBuffers)for(let ot=0,ht=et.length;ot<ht;ot++){let kt=n.get(et[ot]);kt.__webglTexture===void 0&&(kt.__webglTexture=s.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&w.samples>0&&Zt(w)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ot=0;ot<et.length;ot++){let ht=et[ot];X.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[ot]);let kt=r.convert(ht.format,ht.colorSpace),nt=r.convert(ht.type),ye=C(ht.internalFormat,kt,nt,ht.colorSpace,w.isXRRenderTarget===!0),Yt=Et(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,ye,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,X.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),mt(X.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),G(s.TEXTURE_CUBE_MAP,y,Tt);for(let ot=0;ot<6;ot++)if(o&&y.mipmaps&&y.mipmaps.length>0)for(let ht=0;ht<y.mipmaps.length;ht++)vt(X.__webglFramebuffer[ot][ht],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else vt(X.__webglFramebuffer[ot],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);_(y,Tt)&&T(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let ot=0,ht=et.length;ot<ht;ot++){let kt=et[ot],nt=n.get(kt);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),G(s.TEXTURE_2D,kt,Tt),vt(X.__webglFramebuffer,w,kt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),_(kt,Tt)&&T(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(o?ot=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ot,j.__webglTexture),G(ot,y,Tt),o&&y.mipmaps&&y.mipmaps.length>0)for(let ht=0;ht<y.mipmaps.length;ht++)vt(X.__webglFramebuffer[ht],w,y,s.COLOR_ATTACHMENT0,ot,ht);else vt(X.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,ot,0);_(y,Tt)&&T(ot),e.unbindTexture()}w.depthBuffer&&Pt(w)}function bt(w){let y=p(w)||o,X=w.textures;for(let j=0,et=X.length;j<et;j++){let Q=X[j];if(_(Q,y)){let Nt=w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Tt=n.get(Q).__webglTexture;e.bindTexture(Nt,Tt),T(Nt),e.unbindTexture()}}}function Xt(w){if(o&&w.samples>0&&Zt(w)===!1){let y=w.textures,X=w.width,j=w.height,et=s.COLOR_BUFFER_BIT,Q=[],Nt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(w),ot=y.length>1;if(ot)for(let ht=0;ht<y.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let ht=0;ht<y.length;ht++){Q.push(s.COLOR_ATTACHMENT0+ht),w.depthBuffer&&Q.push(Nt);let kt=Tt.__ignoreDepthValues!==void 0?Tt.__ignoreDepthValues:!1;if(kt===!1&&(w.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ot&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[ht]),kt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Nt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Nt])),ot){let nt=n.get(y[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,X,j,0,0,X,j,et,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let ht=0;ht<y.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[ht]);let kt=n.get(y[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}}function Et(w){return Math.min(i.maxSamples,w.samples)}function Zt(w){let y=n.get(w);return o&&w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Vt(w){let y=a.render.frame;u.get(w)!==y&&(u.set(w,y),w.update())}function qt(w,y){let X=w.colorSpace,j=w.format,et=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||w.format===Xo||X!==mi&&X!==si&&(te.getTransfer(X)===ae?o===!1?t.has("EXT_sRGB")===!0&&j===vn?(w.format=Xo,w.minFilter=Qe,w.generateMipmaps=!1):y=Zr.sRGBToLinear(y):(j!==vn||et!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),y}function ge(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=P,this.setTexture2D=J,this.setTexture2DArray=Y,this.setTexture3D=K,this.setTextureCube=it,this.rebindTextures=N,this.setupRenderTarget=De,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Zt}function Ug(s,t,e){let n=e.isWebGL2;function i(r,a=si){let o,l=te.getTransfer(a);if(r===ci)return s.UNSIGNED_BYTE;if(r===Jh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Kh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Ef)return s.BYTE;if(r===Tf)return s.SHORT;if(r===Nl)return s.UNSIGNED_SHORT;if(r===Zh)return s.INT;if(r===ri)return s.UNSIGNED_INT;if(r===Hn)return s.FLOAT;if(r===Bs)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Af)return s.ALPHA;if(r===vn)return s.RGBA;if(r===Rf)return s.LUMINANCE;if(r===Cf)return s.LUMINANCE_ALPHA;if(r===Di)return s.DEPTH_COMPONENT;if(r===ms)return s.DEPTH_STENCIL;if(r===Xo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Pf)return s.RED;if(r===jh)return s.RED_INTEGER;if(r===If)return s.RG;if(r===Qh)return s.RG_INTEGER;if(r===tu)return s.RGBA_INTEGER;if(r===Qa||r===to||r===eo||r===no)if(l===ae)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Qa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===to)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===no)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Qa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===to)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===eo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===no)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xc||r===_c||r===yc||r===vc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===xc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_c)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===vc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===eu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Mc||r===bc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Mc)return l===ae?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===bc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Sc||r===wc||r===Ec||r===Tc||r===Ac||r===Rc||r===Cc||r===Pc||r===Ic||r===Lc||r===Dc||r===Uc||r===Nc||r===kc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Sc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===wc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ec)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Tc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ac)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Cc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Pc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ic)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Lc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Dc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Uc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Nc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===kc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===io||r===Oc||r===Fc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===io)return l===ae?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Oc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Fc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Lf||r===zc||r===Bc||r===Hc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===io)return o.COMPRESSED_RED_RGTC1_EXT;if(r===zc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Bc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Li?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var al=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Wt=class extends de{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`,ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new rn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new un({extensions:{fragDepth:!0},vertexShader:kg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ne(new an(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},ll=class extends fi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new ol,m=e.getContextAttributes(),p=null,M=null,_=[],T=[],C=new lt,A=null,E=new Ve;E.layers.enable(1),E.viewport=new fe;let D=new Ve;D.layers.enable(2),D.viewport=new fe;let Z=[E,D],v=new al;v.layers.enable(1),v.layers.enable(2);let b=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let tt=_[G];return tt===void 0&&(tt=new ks,_[G]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(G){let tt=_[G];return tt===void 0&&(tt=new ks,_[G]=tt),tt.getGripSpace()},this.getHand=function(G){let tt=_[G];return tt===void 0&&(tt=new ks,_[G]=tt),tt.getHandSpace()};function q(G){let tt=T.indexOf(G.inputSource);if(tt===-1)return;let dt=_[tt];dt!==void 0&&(dt.update(G.inputSource,G.frame,c||a),dt.dispatchEvent({type:G.type,data:G.inputSource}))}function P(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",W);for(let G=0;G<_.length;G++){let tt=T[G];tt!==null&&(T[G]=null,_[G].disconnect(tt))}b=null,V=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,M=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",P),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let tt={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,tt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Gn(d.framebufferWidth,d.framebufferHeight,{format:vn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,dt=null,Ct=null;m.depth&&(Ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?ms:Di,dt=m.stencil?Li:ri);let vt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(vt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Gn(f.textureWidth,f.textureHeight,{format:vn,type:ci,depthTexture:new ra(f.textureWidth,f.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let mt=t.properties.get(M);mt.__ignoreDepthValues=f.ignoreDepthValues}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function W(G){for(let tt=0;tt<G.removed.length;tt++){let dt=G.removed[tt],Ct=T.indexOf(dt);Ct>=0&&(T[Ct]=null,_[Ct].disconnect(dt))}for(let tt=0;tt<G.added.length;tt++){let dt=G.added[tt],Ct=T.indexOf(dt);if(Ct===-1){for(let mt=0;mt<_.length;mt++)if(mt>=T.length){T.push(dt),Ct=mt;break}else if(T[mt]===null){T[mt]=dt,Ct=mt;break}if(Ct===-1)break}let vt=_[Ct];vt&&vt.connect(dt)}}let B=new R,J=new R;function Y(G,tt,dt){B.setFromMatrixPosition(tt.matrixWorld),J.setFromMatrixPosition(dt.matrixWorld);let Ct=B.distanceTo(J),vt=tt.projectionMatrix.elements,mt=dt.projectionMatrix.elements,jt=vt[14]/(vt[10]-1),Pt=vt[14]/(vt[10]+1),N=(vt[9]+1)/vt[5],De=(vt[9]-1)/vt[5],bt=(vt[8]-1)/vt[0],Xt=(mt[8]+1)/mt[0],Et=jt*bt,Zt=jt*Xt,Vt=Ct/(-bt+Xt),qt=Vt*-bt;tt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(qt),G.translateZ(Vt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let ge=jt+Vt,w=Pt+Vt,y=Et-qt,X=Zt+(Ct-qt),j=N*Pt/w*ge,et=De*Pt/w*ge;G.projectionMatrix.makePerspective(y,X,j,et,ge,w),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function K(G,tt){tt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(tt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;x.texture!==null&&(G.near=x.depthNear,G.far=x.depthFar),v.near=D.near=E.near=G.near,v.far=D.far=E.far=G.far,(b!==v.near||V!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,V=v.far,E.near=b,E.far=V,D.near=b,D.far=V,E.updateProjectionMatrix(),D.updateProjectionMatrix(),G.updateProjectionMatrix());let tt=G.parent,dt=v.cameras;K(v,tt);for(let Ct=0;Ct<dt.length;Ct++)K(dt[Ct],tt);dt.length===2?Y(v,E,D):v.projectionMatrix.copy(E.projectionMatrix),it(G,v,tt)};function it(G,tt,dt){dt===null?G.matrix.copy(tt.matrixWorld):(G.matrix.copy(dt.matrixWorld),G.matrix.invert(),G.matrix.multiply(tt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(tt.projectionMatrix),G.projectionMatrixInverse.copy(tt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=qo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null};let at=null;function pt(G,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){let dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Ct=!1;dt.length!==v.cameras.length&&(v.cameras.length=0,Ct=!0);for(let mt=0;mt<dt.length;mt++){let jt=dt[mt],Pt=null;if(d!==null)Pt=d.getViewport(jt);else{let De=u.getViewSubImage(f,jt);Pt=De.viewport,mt===0&&(t.setRenderTargetTextures(M,De.colorTexture,f.ignoreDepthValues?void 0:De.depthStencilTexture),t.setRenderTarget(M))}let N=Z[mt];N===void 0&&(N=new Ve,N.layers.enable(mt),N.viewport=new fe,Z[mt]=N),N.matrix.fromArray(jt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(jt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),mt===0&&(v.matrix.copy(N.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Ct===!0&&v.cameras.push(N)}let vt=i.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let mt=u.getDepthInformation(dt[0]);mt&&mt.isValid&&mt.texture&&x.init(t,mt,i.renderState)}}for(let dt=0;dt<_.length;dt++){let Ct=T[dt],vt=_[dt];Ct!==null&&vt!==void 0&&vt.update(Ct,tt,c||a)}x.render(t,v),at&&at(G,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Ut=new ou;Ut.setAnimationLoop(pt),this.setAnimationLoop=function(G){at=G},this.dispose=function(){}}},Ti=new Mn,Fg=new oe;function zg(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,au(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,_,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ge&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ge&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),_=M.envMap,T=M.envMapRotation;if(_&&(m.envMap.value=_,Ti.copy(T),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(Ti)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let C=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*C,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ge&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Bg(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(M,_){let T=_.program;n.uniformBlockBinding(M,T)}function c(M,_){let T=i[M.id];T===void 0&&(g(M),T=h(M),i[M.id]=T,M.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(M,C);let A=t.render.frame;r[M.id]!==A&&(f(M),r[M.id]=A)}function h(M){let _=u();M.__bindingPointIndex=_;let T=s.createBuffer(),C=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,C,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,T),T}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=i[M.id],T=M.uniforms,C=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let A=0,E=T.length;A<E;A++){let D=Array.isArray(T[A])?T[A]:[T[A]];for(let Z=0,v=D.length;Z<v;Z++){let b=D[Z];if(d(b,A,Z,C)===!0){let V=b.__offset,q=Array.isArray(b.value)?b.value:[b.value],P=0;for(let W=0;W<q.length;W++){let B=q[W],J=x(B);typeof B=="number"||typeof B=="boolean"?(b.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,V+P,b.__data)):B.isMatrix3?(b.__data[0]=B.elements[0],b.__data[1]=B.elements[1],b.__data[2]=B.elements[2],b.__data[3]=0,b.__data[4]=B.elements[3],b.__data[5]=B.elements[4],b.__data[6]=B.elements[5],b.__data[7]=0,b.__data[8]=B.elements[6],b.__data[9]=B.elements[7],b.__data[10]=B.elements[8],b.__data[11]=0):(B.toArray(b.__data,P),P+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,_,T,C){let A=M.value,E=_+"_"+T;if(C[E]===void 0)return typeof A=="number"||typeof A=="boolean"?C[E]=A:C[E]=A.clone(),!0;{let D=C[E];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return C[E]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(M){let _=M.uniforms,T=0,C=16;for(let E=0,D=_.length;E<D;E++){let Z=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,b=Z.length;v<b;v++){let V=Z[v],q=Array.isArray(V.value)?V.value:[V.value];for(let P=0,W=q.length;P<W;P++){let B=q[P],J=x(B),Y=T%C;Y!==0&&C-Y<J.boundary&&(T+=C-Y),V.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=T,T+=J.storage}}}let A=T%C;return A>0&&(T+=C-A),M.__size=T,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let T=a.indexOf(_.__bindingPointIndex);a.splice(T,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Gs=class{constructor(t={}){let{canvas:e=Wf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=a;let d=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this._useLegacyLights=!1,this.toneMapping=li,this.toneMappingExposure=1;let _=this,T=!1,C=0,A=0,E=null,D=-1,Z=null,v=new fe,b=new fe,V=null,q=new wt(0),P=0,W=e.width,B=e.height,J=1,Y=null,K=null,it=new fe(0,0,W,B),at=new fe(0,0,W,B),pt=!1,Ut=new Vs,G=!1,tt=!1,dt=null,Ct=new oe,vt=new lt,mt=new R,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return E===null?J:1}let N=n;function De(S,U){for(let z=0;z<S.length;z++){let H=S[z],O=e.getContext(H,U);if(O!==null)return O}return null}try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",ct,!1),N===null){let U=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&U.shift(),N=De(U,S),N===null)throw De(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let bt,Xt,Et,Zt,Vt,qt,ge,w,y,X,j,et,Q,Nt,Tt,ot,ht,kt,nt,ye,Yt,Mt,gt,_t;function Jt(){bt=new n0(N),Xt=new Jm(N,bt,t),bt.init(Xt),Mt=new Ug(N,bt,Xt),Et=new Lg(N,bt,Xt),Zt=new r0(N),Vt=new vg,qt=new Dg(N,bt,Et,Vt,Xt,Mt,Zt),ge=new jm(_),w=new e0(_),y=new ud(N,Xt),gt=new $m(N,bt,y,Xt),X=new i0(N,y,Zt,gt),j=new c0(N,X,y,Zt),nt=new l0(N,Xt,qt),ot=new Km(Vt),et=new yg(_,ge,w,bt,Xt,gt,ot),Q=new zg(_,Vt),Nt=new bg,Tt=new Rg(bt,Xt),kt=new Ym(_,ge,w,Et,j,f,l),ht=new Ig(_,j,Xt),_t=new Bg(N,Zt,Xt,Et),ye=new Zm(N,bt,Zt,Xt),Yt=new s0(N,bt,Zt,Xt),Zt.programs=et.programs,_.capabilities=Xt,_.extensions=bt,_.properties=Vt,_.renderLists=Nt,_.shadowMap=ht,_.state=Et,_.info=Zt}Jt();let Lt=new ll(_,N);this.xr=Lt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=bt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=bt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(W,B,!1))},this.getSize=function(S){return S.set(W,B)},this.setSize=function(S,U,z=!0){if(Lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,B=U,e.width=Math.floor(S*J),e.height=Math.floor(U*J),z===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(W*J,B*J).floor()},this.setDrawingBufferSize=function(S,U,z){W=S,B=U,J=z,e.width=Math.floor(S*z),e.height=Math.floor(U*z),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(v)},this.getViewport=function(S){return S.copy(it)},this.setViewport=function(S,U,z,H){S.isVector4?it.set(S.x,S.y,S.z,S.w):it.set(S,U,z,H),Et.viewport(v.copy(it).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(at)},this.setScissor=function(S,U,z,H){S.isVector4?at.set(S.x,S.y,S.z,S.w):at.set(S,U,z,H),Et.scissor(b.copy(at).multiplyScalar(J).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(S){Et.setScissorTest(pt=S)},this.setOpaqueSort=function(S){Y=S},this.setTransparentSort=function(S){K=S},this.getClearColor=function(S){return S.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(S=!0,U=!0,z=!0){let H=0;if(S){let O=!1;if(E!==null){let ft=E.texture.format;O=ft===tu||ft===Qh||ft===jh}if(O){let ft=E.texture.type,yt=ft===ci||ft===ri||ft===Nl||ft===Li||ft===Jh||ft===Kh,St=kt.getClearColor(),At=kt.getClearAlpha(),Gt=St.r,It=St.g,Dt=St.b;yt?(d[0]=Gt,d[1]=It,d[2]=Dt,d[3]=At,N.clearBufferuiv(N.COLOR,0,d)):(g[0]=Gt,g[1]=It,g[2]=Dt,g[3]=At,N.clearBufferiv(N.COLOR,0,g))}else H|=N.COLOR_BUFFER_BIT}U&&(H|=N.DEPTH_BUFFER_BIT),z&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),Nt.dispose(),Tt.dispose(),Vt.dispose(),ge.dispose(),w.dispose(),j.dispose(),gt.dispose(),_t.dispose(),et.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",on),Lt.removeEventListener("sessionend",se),dt&&(dt.dispose(),dt=null),qe.stop()};function ce(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=Zt.autoReset,U=ht.enabled,z=ht.autoUpdate,H=ht.needsUpdate,O=ht.type;Jt(),Zt.autoReset=S,ht.enabled=U,ht.autoUpdate=z,ht.needsUpdate=H,ht.type=O}function ct(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function F(S){let U=S.target;U.removeEventListener("dispose",F),st(U)}function st(S){ut(S),Vt.remove(S)}function ut(S){let U=Vt.get(S).programs;U!==void 0&&(U.forEach(function(z){et.releaseProgram(z)}),S.isShaderMaterial&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,z,H,O,ft){U===null&&(U=jt);let yt=O.isMesh&&O.matrixWorld.determinant()<0,St=Tu(S,U,z,H,O);Et.setMaterial(H,yt);let At=z.index,Gt=1;if(H.wireframe===!0){if(At=X.getWireframeAttribute(z),At===void 0)return;Gt=2}let It=z.drawRange,Dt=z.attributes.position,xe=It.start*Gt,tn=(It.start+It.count)*Gt;ft!==null&&(xe=Math.max(xe,ft.start*Gt),tn=Math.min(tn,(ft.start+ft.count)*Gt)),At!==null?(xe=Math.max(xe,0),tn=Math.min(tn,At.count)):Dt!=null&&(xe=Math.max(xe,0),tn=Math.min(tn,Dt.count));let Te=tn-xe;if(Te<0||Te===1/0)return;gt.setup(O,H,St,z,At);let Dn,pe=ye;if(At!==null&&(Dn=y.get(At),pe=Yt,pe.setIndex(Dn)),O.isMesh)H.wireframe===!0?(Et.setLineWidth(H.wireframeLinewidth*Pt()),pe.setMode(N.LINES)):pe.setMode(N.TRIANGLES);else if(O.isLine){let Ot=H.linewidth;Ot===void 0&&(Ot=1),Et.setLineWidth(Ot*Pt()),O.isLineSegments?pe.setMode(N.LINES):O.isLineLoop?pe.setMode(N.LINE_LOOP):pe.setMode(N.LINE_STRIP)}else O.isPoints?pe.setMode(N.POINTS):O.isSprite&&pe.setMode(N.TRIANGLES);if(O.isBatchedMesh)pe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)pe.renderInstances(xe,Te,O.count);else if(z.isInstancedBufferGeometry){let Ot=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ka=Math.min(z.instanceCount,Ot);pe.renderInstances(xe,Te,ka)}else pe.render(xe,Te)};function $t(S,U,z){S.transparent===!0&&S.side===_n&&S.forceSinglePass===!1?(S.side=Ge,S.needsUpdate=!0,rr(S,U,z),S.side=ui,S.needsUpdate=!0,rr(S,U,z),S.side=_n):rr(S,U,z)}this.compile=function(S,U,z=null){z===null&&(z=S),m=Tt.get(z),m.init(),M.push(m),z.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),S!==z&&S.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights(_._useLegacyLights);let H=new Set;return S.traverse(function(O){let ft=O.material;if(ft)if(Array.isArray(ft))for(let yt=0;yt<ft.length;yt++){let St=ft[yt];$t(St,z,O),H.add(St)}else $t(ft,z,O),H.add(ft)}),M.pop(),m=null,H},this.compileAsync=function(S,U,z=null){let H=this.compile(S,U,z);return new Promise(O=>{function ft(){if(H.forEach(function(yt){Vt.get(yt).currentProgram.isReady()&&H.delete(yt)}),H.size===0){O(S);return}setTimeout(ft,10)}bt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let ie=null;function Ue(S){ie&&ie(S)}function on(){qe.stop()}function se(){qe.start()}let qe=new ou;qe.setAnimationLoop(Ue),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(S){ie=S,Lt.setAnimationLoop(S),S===null?qe.stop():qe.start()},Lt.addEventListener("sessionstart",on),Lt.addEventListener("sessionend",se),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(U),U=Lt.getCamera()),S.isScene===!0&&S.onBeforeRender(_,S,U,E),m=Tt.get(S,M.length),m.init(),M.push(m),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ut.setFromProjectionMatrix(Ct),tt=this.localClippingEnabled,G=ot.init(this.clippingPlanes,tt),x=Nt.get(S,p.length),x.init(),p.push(x),En(S,U,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(Y,K),this.info.render.frame++,G===!0&&ot.beginShadows();let z=m.state.shadowsArray;if(ht.render(z,S,U),G===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1)&&kt.render(x,S),m.setupLights(_._useLegacyLights),U.isArrayCamera){let H=U.cameras;for(let O=0,ft=H.length;O<ft;O++){let yt=H[O];Yl(x,S,yt,yt.viewport)}}else Yl(x,S,U);E!==null&&(qt.updateMultisampleRenderTarget(E),qt.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(_,S,U),gt.resetDefaultState(),D=-1,Z=null,M.pop(),M.length>0?m=M[M.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function En(S,U,z,H){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Ut.intersectsSprite(S)){H&&mt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ct);let yt=j.update(S),St=S.material;St.visible&&x.push(S,yt,St,z,mt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Ut.intersectsObject(S))){let yt=j.update(S),St=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),mt.copy(S.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),mt.copy(yt.boundingSphere.center)),mt.applyMatrix4(S.matrixWorld).applyMatrix4(Ct)),Array.isArray(St)){let At=yt.groups;for(let Gt=0,It=At.length;Gt<It;Gt++){let Dt=At[Gt],xe=St[Dt.materialIndex];xe&&xe.visible&&x.push(S,yt,xe,z,mt.z,Dt)}}else St.visible&&x.push(S,yt,St,z,mt.z,null)}}let ft=S.children;for(let yt=0,St=ft.length;yt<St;yt++)En(ft[yt],U,z,H)}function Yl(S,U,z,H){let O=S.opaque,ft=S.transmissive,yt=S.transparent;m.setupLightsView(z),G===!0&&ot.setGlobalState(_.clippingPlanes,z),ft.length>0&&Eu(O,ft,U,z),H&&Et.viewport(v.copy(H)),O.length>0&&sr(O,U,z),ft.length>0&&sr(ft,U,z),yt.length>0&&sr(yt,U,z),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function Eu(S,U,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;let ft=Xt.isWebGL2;dt===null&&(dt=new Gn(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")?Bs:ci,minFilter:Pi,samples:ft?4:0})),_.getDrawingBufferSize(vt),ft?dt.setSize(vt.x,vt.y):dt.setSize(Yo(vt.x),Yo(vt.y));let yt=_.getRenderTarget();_.setRenderTarget(dt),_.getClearColor(q),P=_.getClearAlpha(),P<1&&_.setClearColor(16777215,.5),_.clear();let St=_.toneMapping;_.toneMapping=li,sr(S,z,H),qt.updateMultisampleRenderTarget(dt),qt.updateRenderTargetMipmap(dt);let At=!1;for(let Gt=0,It=U.length;Gt<It;Gt++){let Dt=U[Gt],xe=Dt.object,tn=Dt.geometry,Te=Dt.material,Dn=Dt.group;if(Te.side===_n&&xe.layers.test(H.layers)){let pe=Te.side;Te.side=Ge,Te.needsUpdate=!0,$l(xe,z,H,tn,Te,Dn),Te.side=pe,Te.needsUpdate=!0,At=!0}}At===!0&&(qt.updateMultisampleRenderTarget(dt),qt.updateRenderTargetMipmap(dt)),_.setRenderTarget(yt),_.setClearColor(q,P),_.toneMapping=St}function sr(S,U,z){let H=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ft=S.length;O<ft;O++){let yt=S[O],St=yt.object,At=yt.geometry,Gt=H===null?yt.material:H,It=yt.group;St.layers.test(z.layers)&&$l(St,U,z,At,Gt,It)}}function $l(S,U,z,H,O,ft){S.onBeforeRender(_,U,z,H,O,ft),S.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,U,z,H,S,ft),O.transparent===!0&&O.side===_n&&O.forceSinglePass===!1?(O.side=Ge,O.needsUpdate=!0,_.renderBufferDirect(z,U,H,O,S,ft),O.side=ui,O.needsUpdate=!0,_.renderBufferDirect(z,U,H,O,S,ft),O.side=_n):_.renderBufferDirect(z,U,H,O,S,ft),S.onAfterRender(_,U,z,H,O,ft)}function rr(S,U,z){U.isScene!==!0&&(U=jt);let H=Vt.get(S),O=m.state.lights,ft=m.state.shadowsArray,yt=O.state.version,St=et.getParameters(S,O.state,ft,U,z),At=et.getProgramCacheKey(St),Gt=H.programs;H.environment=S.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(S.isMeshStandardMaterial?w:ge).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Gt===void 0&&(S.addEventListener("dispose",F),Gt=new Map,H.programs=Gt);let It=Gt.get(At);if(It!==void 0){if(H.currentProgram===It&&H.lightsStateVersion===yt)return Jl(S,St),It}else St.uniforms=et.getUniforms(S),S.onBuild(z,St,_),S.onBeforeCompile(St,_),It=et.acquireProgram(St,At),Gt.set(At,It),H.uniforms=St.uniforms;let Dt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Dt.clippingPlanes=ot.uniform),Jl(S,St),H.needsLights=Ru(S),H.lightsStateVersion=yt,H.needsLights&&(Dt.ambientLightColor.value=O.state.ambient,Dt.lightProbe.value=O.state.probe,Dt.directionalLights.value=O.state.directional,Dt.directionalLightShadows.value=O.state.directionalShadow,Dt.spotLights.value=O.state.spot,Dt.spotLightShadows.value=O.state.spotShadow,Dt.rectAreaLights.value=O.state.rectArea,Dt.ltc_1.value=O.state.rectAreaLTC1,Dt.ltc_2.value=O.state.rectAreaLTC2,Dt.pointLights.value=O.state.point,Dt.pointLightShadows.value=O.state.pointShadow,Dt.hemisphereLights.value=O.state.hemi,Dt.directionalShadowMap.value=O.state.directionalShadowMap,Dt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Dt.spotShadowMap.value=O.state.spotShadowMap,Dt.spotLightMatrix.value=O.state.spotLightMatrix,Dt.spotLightMap.value=O.state.spotLightMap,Dt.pointShadowMap.value=O.state.pointShadowMap,Dt.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=It,H.uniformsList=null,It}function Zl(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=fs.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Jl(S,U){let z=Vt.get(S);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Tu(S,U,z,H,O){U.isScene!==!0&&(U=jt),qt.resetTextureUnits();let ft=U.fog,yt=H.isMeshStandardMaterial?U.environment:null,St=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:mi,At=(H.isMeshStandardMaterial?w:ge).get(H.envMap||yt),Gt=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,It=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Dt=!!z.morphAttributes.position,xe=!!z.morphAttributes.normal,tn=!!z.morphAttributes.color,Te=li;H.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Te=_.toneMapping);let Dn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,pe=Dn!==void 0?Dn.length:0,Ot=Vt.get(H),ka=m.state.lights;if(G===!0&&(tt===!0||S!==Z)){let ln=S===Z&&H.id===D;ot.setState(H,S,ln)}let he=!1;H.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==ka.state.version||Ot.outputColorSpace!==St||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==At||H.fog===!0&&Ot.fog!==ft||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ot.numPlanes||Ot.numIntersection!==ot.numIntersection)||Ot.vertexAlphas!==Gt||Ot.vertexTangents!==It||Ot.morphTargets!==Dt||Ot.morphNormals!==xe||Ot.morphColors!==tn||Ot.toneMapping!==Te||Xt.isWebGL2===!0&&Ot.morphTargetsCount!==pe)&&(he=!0):(he=!0,Ot.__version=H.version);let xi=Ot.currentProgram;he===!0&&(xi=rr(H,U,O));let Kl=!1,Ss=!1,Oa=!1,Fe=xi.getUniforms(),_i=Ot.uniforms;if(Et.useProgram(xi.program)&&(Kl=!0,Ss=!0,Oa=!0),H.id!==D&&(D=H.id,Ss=!0),Kl||Z!==S){Fe.setValue(N,"projectionMatrix",S.projectionMatrix),Fe.setValue(N,"viewMatrix",S.matrixWorldInverse);let ln=Fe.map.cameraPosition;ln!==void 0&&ln.setValue(N,mt.setFromMatrixPosition(S.matrixWorld)),Xt.logarithmicDepthBuffer&&Fe.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Fe.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),Z!==S&&(Z=S,Ss=!0,Oa=!0)}if(O.isSkinnedMesh){Fe.setOptional(N,O,"bindMatrix"),Fe.setOptional(N,O,"bindMatrixInverse");let ln=O.skeleton;ln&&(Xt.floatVertexTextures?(ln.boneTexture===null&&ln.computeBoneTexture(),Fe.setValue(N,"boneTexture",ln.boneTexture,qt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}O.isBatchedMesh&&(Fe.setOptional(N,O,"batchingTexture"),Fe.setValue(N,"batchingTexture",O._matricesTexture,qt));let Fa=z.morphAttributes;if((Fa.position!==void 0||Fa.normal!==void 0||Fa.color!==void 0&&Xt.isWebGL2===!0)&&nt.update(O,z,xi),(Ss||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,Fe.setValue(N,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(_i.envMap.value=At,_i.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Ss&&(Fe.setValue(N,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Au(_i,Oa),ft&&H.fog===!0&&Q.refreshFogUniforms(_i,ft),Q.refreshMaterialUniforms(_i,H,J,B,dt),fs.upload(N,Zl(Ot),_i,qt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fs.upload(N,Zl(Ot),_i,qt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Fe.setValue(N,"center",O.center),Fe.setValue(N,"modelViewMatrix",O.modelViewMatrix),Fe.setValue(N,"normalMatrix",O.normalMatrix),Fe.setValue(N,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let ln=H.uniformsGroups;for(let za=0,Cu=ln.length;za<Cu;za++)if(Xt.isWebGL2){let jl=ln[za];_t.update(jl,xi),_t.bind(jl,xi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return xi}function Au(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Ru(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,U,z){Vt.get(S.texture).__webglTexture=U,Vt.get(S.depthTexture).__webglTexture=z;let H=Vt.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let z=Vt.get(S);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,z=0){E=S,C=U,A=z;let H=!0,O=null,ft=!1,yt=!1;if(S){let At=Vt.get(S);At.__useDefaultFramebuffer!==void 0?(Et.bindFramebuffer(N.FRAMEBUFFER,null),H=!1):At.__webglFramebuffer===void 0?qt.setupRenderTarget(S):At.__hasExternalTextures&&qt.rebindTextures(S,Vt.get(S.texture).__webglTexture,Vt.get(S.depthTexture).__webglTexture);let Gt=S.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(yt=!0);let It=Vt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[U])?O=It[U][z]:O=It[U],ft=!0):Xt.isWebGL2&&S.samples>0&&qt.useMultisampledRTT(S)===!1?O=Vt.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?O=It[z]:O=It,v.copy(S.viewport),b.copy(S.scissor),V=S.scissorTest}else v.copy(it).multiplyScalar(J).floor(),b.copy(at).multiplyScalar(J).floor(),V=pt;if(Et.bindFramebuffer(N.FRAMEBUFFER,O)&&Xt.drawBuffers&&H&&Et.drawBuffers(S,O),Et.viewport(v),Et.scissor(b),Et.setScissorTest(V),ft){let At=Vt.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,At.__webglTexture,z)}else if(yt){let At=Vt.get(S.texture),Gt=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,z||0,Gt)}D=-1},this.readRenderTargetPixels=function(S,U,z,H,O,ft,yt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Vt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&yt!==void 0&&(St=St[yt]),St){Et.bindFramebuffer(N.FRAMEBUFFER,St);try{let At=S.texture,Gt=At.format,It=At.type;if(Gt!==vn&&Mt.convert(Gt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Dt=It===Bs&&(bt.has("EXT_color_buffer_half_float")||Xt.isWebGL2&&bt.has("EXT_color_buffer_float"));if(It!==ci&&Mt.convert(It)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(It===Hn&&(Xt.isWebGL2||bt.has("OES_texture_float")||bt.has("WEBGL_color_buffer_float")))&&!Dt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-H&&z>=0&&z<=S.height-O&&N.readPixels(U,z,H,O,Mt.convert(Gt),Mt.convert(It),ft)}finally{let At=E!==null?Vt.get(E).__webglFramebuffer:null;Et.bindFramebuffer(N.FRAMEBUFFER,At)}}},this.copyFramebufferToTexture=function(S,U,z=0){let H=Math.pow(2,-z),O=Math.floor(U.image.width*H),ft=Math.floor(U.image.height*H);qt.setTexture2D(U,0),N.copyTexSubImage2D(N.TEXTURE_2D,z,0,0,S.x,S.y,O,ft),Et.unbindTexture()},this.copyTextureToTexture=function(S,U,z,H=0){let O=U.image.width,ft=U.image.height,yt=Mt.convert(z.format),St=Mt.convert(z.type);qt.setTexture2D(z,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment),U.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,S.x,S.y,O,ft,yt,St,U.image.data):U.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,S.x,S.y,U.mipmaps[0].width,U.mipmaps[0].height,yt,U.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,H,S.x,S.y,yt,St,U.image),H===0&&z.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),Et.unbindTexture()},this.copyTextureToTexture3D=function(S,U,z,H,O=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ft=Math.round(S.max.x-S.min.x),yt=Math.round(S.max.y-S.min.y),St=S.max.z-S.min.z+1,At=Mt.convert(H.format),Gt=Mt.convert(H.type),It;if(H.isData3DTexture)qt.setTexture3D(H,0),It=N.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)qt.setTexture2DArray(H,0),It=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let Dt=N.getParameter(N.UNPACK_ROW_LENGTH),xe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),tn=N.getParameter(N.UNPACK_SKIP_PIXELS),Te=N.getParameter(N.UNPACK_SKIP_ROWS),Dn=N.getParameter(N.UNPACK_SKIP_IMAGES),pe=z.isCompressedTexture?z.mipmaps[O]:z.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,pe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,S.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,S.min.z),z.isDataTexture||z.isData3DTexture?N.texSubImage3D(It,O,U.x,U.y,U.z,ft,yt,St,At,Gt,pe.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(It,O,U.x,U.y,U.z,ft,yt,St,At,pe.data):N.texSubImage3D(It,O,U.x,U.y,U.z,ft,yt,St,At,Gt,pe),N.pixelStorei(N.UNPACK_ROW_LENGTH,Dt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,tn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Te),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Dn),O===0&&H.generateMipmaps&&N.generateMipmap(It),Et.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),Et.unbindTexture()},this.resetState=function(){C=0,A=0,E=null,Et.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ol?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===wa?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},cl=class extends Gs{};cl.prototype.isWebGL1Renderer=!0;var aa=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new wt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oa=class extends de{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},hl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wo,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return su("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},$e=new R,la=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Qt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Qt(e,this.array),n=Qt(n,this.array),i=Qt(i,this.array),r=Qt(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ws=class extends bn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rs,Ls=new R,as=new R,os=new R,ls=new lt,Ds=new lt,du=new oe,Dr=new R,Us=new R,Ur=new R,Dh=new lt,Lo=new lt,Uh=new lt,ca=class extends de{constructor(t=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new Ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hl(e,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new la(n,3,0,!1)),rs.setAttribute("uv",new la(n,2,3,!1))}this.geometry=rs,this.material=t,this.center=new lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),du.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Nr(Dr.set(-.5,-.5,0),os,a,as,i,r),Nr(Us.set(.5,-.5,0),os,a,as,i,r),Nr(Ur.set(.5,.5,0),os,a,as,i,r),Dh.set(0,0),Lo.set(1,0),Uh.set(1,1);let o=t.ray.intersectTriangle(Dr,Us,Ur,!1,Ls);if(o===null&&(Nr(Us.set(-.5,.5,0),os,a,as,i,r),Lo.set(0,1),o=t.ray.intersectTriangle(Dr,Ur,Us,!1,Ls),o===null))return;let l=t.ray.origin.distanceTo(Ls);l<t.near||l>t.far||e.push({distance:l,point:Ls.clone(),uv:Ii.getInterpolation(Ls,Dr,Us,Ur,Dh,Lo,Uh,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Nr(s,t,e,n,i,r){ls.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ds.x=r*ls.x-i*ls.y,Ds.y=i*ls.x+r*ls.y):Ds.copy(ls),s.copy(t),s.x+=Ds.x,s.y+=Ds.y,s.applyMatrix4(du)}var Xs=class extends bn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Nh=new R,kh=new R,Oh=new oe,Do=new Hs,kr=new Ni,ul=class extends de{constructor(t=new Ce,e=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Nh.fromBufferAttribute(e,i-1),kh.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Nh.distanceTo(kh);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(i),kr.radius+=r,t.ray.intersectsSphere(kr)===!1)return;Oh.copy(i).invert(),Do.copy(t.ray).applyMatrix4(Oh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=new R,h=new R,u=new R,f=new R,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,a.start),M=Math.min(g.count,a.start+a.count);for(let _=p,T=M-1;_<T;_+=d){let C=g.getX(_),A=g.getX(_+1);if(c.fromBufferAttribute(m,C),h.fromBufferAttribute(m,A),Do.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let D=t.ray.origin.distanceTo(f);D<t.near||D>t.far||e.push({distance:D,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),M=Math.min(m.count,a.start+a.count);for(let _=p,T=M-1;_<T;_+=d){if(c.fromBufferAttribute(m,_),h.fromBufferAttribute(m,_+1),Do.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let A=t.ray.origin.distanceTo(f);A<t.near||A>t.far||e.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:_,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Fh=new R,zh=new R,ha=class extends ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Fh.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fh.distanceTo(zh);t.setAttribute("lineDistance",new re(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fl=class extends bn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bh=new oe,dl=new Hs,Or=new Ni,Fr=new R,ua=class extends de{constructor(t=new Ce,e=new fl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(i),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;Bh.copy(i).invert(),dl.copy(t.ray).applyMatrix4(Bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);Fr.fromBufferAttribute(u,m),Hh(Fr,m,l,i,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)Fr.fromBufferAttribute(u,g),Hh(Fr,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hh(s,t,e,n,i,r,a){let o=dl.distanceSqToPoint(s);if(o<e){let l=new R;dl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var fa=class extends rn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new lt:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,i=[],r=[],a=[],o=new R,l=new oe;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ne(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Ne(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},qs=class extends fn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new lt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},pl=class extends qs{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zl(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var zr=new R,Uo=new zl,No=new zl,ko=new zl,ml=class extends fn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(zr.subVectors(i[0],i[1]).add(i[0]),c=zr);let u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(zr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Uo.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),No.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),ko.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Uo.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),No.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ko.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Uo.calc(l),No.calc(l),ko.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vh(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Hg(s,t){let e=1-s;return e*e*t}function Vg(s,t){return 2*(1-s)*s*t}function Gg(s,t){return s*s*t}function Os(s,t,e,n){return Hg(s,t)+Vg(s,e)+Gg(s,n)}function Wg(s,t){let e=1-s;return e*e*e*t}function Xg(s,t){let e=1-s;return 3*e*e*s*t}function qg(s,t){return 3*(1-s)*s*s*t}function Yg(s,t){return s*s*s*t}function Fs(s,t,e,n,i){return Wg(s,t)+Xg(s,e)+qg(s,n)+Yg(s,i)}var da=class extends fn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,i.x,r.x,a.x,o.x),Fs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gl=class extends fn{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fs(t,i.x,r.x,a.x,o.x),Fs(t,i.y,r.y,a.y,o.y),Fs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pa=class extends fn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends fn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends fn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Os(t,i.x,r.x,a.x),Os(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends fn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Os(t,i.x,r.x,a.x),Os(t,i.y,r.y,a.y),Os(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Vh(o,l.x,c.x,h.x,u.x),Vh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}},Gh=Object.freeze({__proto__:null,ArcCurve:pl,CatmullRomCurve3:ml,CubicBezierCurve:da,CubicBezierCurve3:gl,EllipseCurve:qs,LineCurve:pa,LineCurve3:xl,QuadraticBezierCurve:ma,QuadraticBezierCurve3:_l,SplineCurve:ga}),yl=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Gh[i.type]().fromJSON(i))}return this}},vl=class extends yl{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new pa(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ma(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new da(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new qs(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ml=class s extends Ce{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ne(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,f=new lt,d=new R,g=new R,x=new R,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(g)}for(let M=0;M<=e;M++){let _=n+M*h*i,T=Math.sin(_),C=Math.cos(_);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*T,u.y=t[A].y,u.z=t[A].x*C,a.push(u.x,u.y,u.z),f.x=M/e,f.y=A/(t.length-1),o.push(f.x,f.y);let E=l[3*A+0]*T,D=l[3*A+1],Z=l[3*A+0]*C;c.push(E,D,Z)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let T=_+M*t.length,C=T,A=T+t.length,E=T+t.length+1,D=T+1;r.push(C,A,D),r.push(E,D,A)}this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("uv",new re(o,2)),this.setAttribute("normal",new re(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},xa=class s extends Ml{constructor(t=1,e=1,n=4,i=8){let r=new vl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},Ys=class s extends Ce{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new R,h=new lt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new re(a,3)),this.setAttribute("normal",new re(o,3)),this.setAttribute("uv",new re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pi=class s extends Ce{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new re(u,3)),this.setAttribute("normal",new re(f,3)),this.setAttribute("uv",new re(d,2));function M(){let T=new R,C=new R,A=0,E=(e-t)/n;for(let D=0;D<=r;D++){let Z=[],v=D/r,b=v*(e-t)+t;for(let V=0;V<=i;V++){let q=V/i,P=q*l+o,W=Math.sin(P),B=Math.cos(P);C.x=b*W,C.y=-v*n+m,C.z=b*B,u.push(C.x,C.y,C.z),T.set(W,E,B).normalize(),f.push(T.x,T.y,T.z),d.push(q,1-v),Z.push(g++)}x.push(Z)}for(let D=0;D<i;D++)for(let Z=0;Z<r;Z++){let v=x[Z][D],b=x[Z+1][D],V=x[Z+1][D+1],q=x[Z][D+1];h.push(v,b,q),h.push(b,V,q),A+=6}c.addGroup(p,A,0),p+=A}function _(T){let C=g,A=new lt,E=new R,D=0,Z=T===!0?t:e,v=T===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let b=g;for(let V=0;V<=i;V++){let P=V/i*l+o,W=Math.cos(P),B=Math.sin(P);E.x=Z*B,E.y=m*v,E.z=Z*W,u.push(E.x,E.y,E.z),f.push(0,v,0),A.x=W*.5+.5,A.y=B*.5*v+.5,d.push(A.x,A.y),g++}for(let V=0;V<i;V++){let q=C+V,P=b+V;T===!0?h.push(P,P+1,q):h.push(P+1,P,q),D+=3}c.addGroup(p,D,T===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _a=class s extends Ce{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/i,d=new R,g=new lt;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let M=p+m,_=M,T=M+n+1,C=M+n+2,A=M+1;o.push(_,T,A),o.push(T,C,A)}}this.setIndex(o),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(c,3)),this.setAttribute("uv",new re(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var xs=class s extends Ce{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,f=new R,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],_=p/n,T=0;p===0&&a===0?T=.5/e:p===n&&l===Math.PI&&(T=-.5/e);for(let C=0;C<=e;C++){let A=C/e;u.x=-t*Math.cos(i+A*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+A*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(A+T,1-_),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let _=h[p][M+1],T=h[p][M],C=h[p+1][M],A=h[p+1][M+1];(p!==0||a>0)&&d.push(_,T,A),(p!==n-1||l<Math.PI)&&d.push(T,C,A)}this.setIndex(d),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(x,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var we=class extends bn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new wt(16777215),this.specular=new wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kt=class extends bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=ba,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Br(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function $g(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var _s=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bl=class extends _s{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,o=2*e-n;break;case Wc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gc:a=t,l=2*n-e;break;case Wc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,M=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,T=d*m-d*x;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+M*a[c+C]+_*a[l+C]+T*a[u+C];return r}},Sl=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},wl=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Sn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Gr:e=this.InterpolantFactoryMethodLinear;break;case so:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Gr;case this.InterpolantFactoryMethodSmooth:return so}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&$g(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===so,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=Gr;var ki=class extends Sn{};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Vr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends Sn{};El.prototype.ValueTypeName="color";var Tl=class extends Sn{};Tl.prototype.ValueTypeName="number";var Al=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)di.slerpFlat(r,0,a,c-o,a,c,l);return r}},$s=class extends Sn{InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.DefaultInterpolation=Gr;$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Sn{};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Vr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Sn{};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Zg=new Cl,Pl=class{constructor(t){this.manager=t!==void 0?t:Zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=class extends de{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ya=class extends Zs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oo=new oe,Wh=new R,Xh=new R,va=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),Oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qh=new oe,Ns=new R,Fo=new R,Il=class extends va{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ns),Fo.copy(n.position),Fo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Fo),n.updateMatrixWorld(),i.makeTranslation(-Ns.x,-Ns.y,-Ns.z),qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qh)}},Js=class extends Zs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Il}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ll=class extends va{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends Zs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(de.DEFAULT_UP),this.updateMatrix(),this.target=new de,this.shadow=new Ll}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bl="\\[\\]\\.:\\/",Jg=new RegExp("["+Bl+"]","g"),Hl="[^"+Bl+"]",Kg="[^"+Bl.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Qg=/(WCOD+)?/.source.replace("WCOD",Kg),tx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),ex=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),nx=new RegExp("^"+jg+Qg+tx+ex+"$"),ix=["material","materials","bones","map"],Dl=class{constructor(t,e,n){let i=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(t){let e=nx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Dl;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ox=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Vl=new Map;function sx(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function Xn(s,t,e,n,i=1){let r=i,a=()=>(r=r*16807%2147483647,r/2147483647);for(let o=0;o<t*e*n;o++){let l=a();s.fillStyle=l<.5?`rgba(0,0,0,${.08*a()})`:`rgba(255,255,255,${.06*a()})`,s.fillRect(a()*t,a()*e,1+a()*2,1+a()*2)}}function Pe(s,t,e,n,{repeat:i=!0,srgb:r=!0}={}){if(Vl.has(s))return Vl.get(s);let a=sx(t,e),o=a.getContext("2d");n(o,t,e);let l=new fa(a);return i&&(l.wrapS=l.wrapT=zs),r&&(l.colorSpace=hn),l.anisotropy=4,Vl.set(s,l),l}var Bt={corrugated:()=>Pe("corr",128,128,(s,t,e)=>{s.fillStyle="#fff",s.fillRect(0,0,t,e);for(let n=0;n<t;n+=8){let i=s.createLinearGradient(n,0,n+8,0);i.addColorStop(0,"#9a9a9a"),i.addColorStop(.45,"#ffffff"),i.addColorStop(1,"#7a7a7a"),s.fillStyle=i,s.fillRect(n,0,8,e)}s.fillStyle="rgba(80,50,30,0.18)";for(let n=0;n<30;n++)s.fillRect(Math.random()*t,Math.random()*e,2+Math.random()*10,2+Math.random()*30);Xn(s,t,e,.4,3)}),crate:()=>Pe("crate",128,128,(s,t,e)=>{s.fillStyle="#a8773e",s.fillRect(0,0,t,e);for(let n=0;n<6;n++)s.fillStyle=n%2?"#b98445":"#9c6b35",s.fillRect(0,n*e/6,t,e/6-2);s.strokeStyle="#5a3a1a",s.lineWidth=10,s.strokeRect(5,5,t-10,e-10),s.lineWidth=9,s.beginPath(),s.moveTo(8,8),s.lineTo(t-8,e-8),s.stroke(),s.fillStyle="rgba(30,20,10,0.6)",s.font="bold 18px sans-serif",s.fillText("FRAGILE",26,70),Xn(s,t,e,.5,5)}),concrete:()=>Pe("conc",256,256,(s,t,e)=>{s.fillStyle="#8a8a88",s.fillRect(0,0,t,e),Xn(s,t,e,2.2,7),s.strokeStyle="rgba(0,0,0,0.25)",s.lineWidth=2,s.strokeRect(0,0,t,e)}),asphalt:()=>Pe("asph",256,256,(s,t,e)=>{s.fillStyle="#3a3c40",s.fillRect(0,0,t,e),Xn(s,t,e,3,9),s.fillStyle="rgba(230,190,60,0.75)",s.fillRect(t/2-3,0,6,e*.45),s.fillStyle="rgba(20,20,25,0.35)";for(let n=0;n<6;n++)s.beginPath(),s.ellipse(Math.random()*t,Math.random()*e,20+Math.random()*40,8+Math.random()*20,Math.random()*3,0,7),s.fill()}),carpet:()=>Pe("carpet",128,128,(s,t,e)=>{s.fillStyle="#3a3448",s.fillRect(0,0,t,e),Xn(s,t,e,4,11),s.strokeStyle="rgba(255,255,255,0.05)";for(let n=0;n<t;n+=32)s.beginPath(),s.moveTo(n,0),s.lineTo(n,e),s.moveTo(0,n),s.lineTo(t,n),s.stroke()}),ceiling:()=>Pe("ceil",128,128,(s,t,e)=>{s.fillStyle="#c9c9d0",s.fillRect(0,0,t,e),s.strokeStyle="#8a8a94",s.lineWidth=2,s.strokeRect(1,1,t-2,e-2),s.strokeRect(1,1,t/2-2,e/2-2),s.strokeRect(t/2,e/2,t/2-2,e/2-2),s.fillStyle="#fffbe8",s.fillRect(12,12,40,40)}),gravel:()=>Pe("grav",256,256,(s,t,e)=>{s.fillStyle="#2e2c34",s.fillRect(0,0,t,e),Xn(s,t,e,6,13),s.fillStyle="rgba(120,140,200,0.10)";for(let n=0;n<10;n++)s.beginPath(),s.ellipse(Math.random()*t,Math.random()*e,30,14,0,0,7),s.fill()}),desert:()=>Pe("desert",256,256,(s,t,e)=>{s.fillStyle="#b8794a",s.fillRect(0,0,t,e),Xn(s,t,e,4,17),s.fillStyle="rgba(80,50,30,0.25)";for(let n=0;n<40;n++)s.fillRect(Math.random()*t,Math.random()*e,3+Math.random()*6,2);s.fillStyle="rgba(70,90,40,0.45)";for(let n=0;n<14;n++)s.beginPath(),s.arc(Math.random()*t,Math.random()*e,2+Math.random()*4,0,7),s.fill()}),ties:()=>Pe("ties",64,128,(s,t,e)=>{s.fillStyle="#5a4a3e",s.fillRect(0,0,t,e),Xn(s,t,e,4,19);for(let n=0;n<e;n+=21)s.fillStyle="#3a2a1e",s.fillRect(4,n,t-8,9);s.fillStyle="#9aa0a8",s.fillRect(14,0,4,e),s.fillRect(t-18,0,4,e)}),hazard:()=>Pe("haz",64,64,(s,t,e)=>{s.fillStyle="#e8b020",s.fillRect(0,0,t,e),s.fillStyle="#1a1a1a";for(let n=-t;n<t*2;n+=22)s.beginPath(),s.moveTo(n,0),s.lineTo(n+11,0),s.lineTo(n+11+e,e),s.lineTo(n+e,e),s.fill()}),windows:(s=.35,t="warm",e=1)=>Pe("win"+s+t+e,128,256,(n,i,r)=>{n.fillStyle="#0c0e16",n.fillRect(0,0,i,r);let a=e*9301,o=()=>(a=a*16807%2147483647,a/2147483647);for(let l=6;l<r;l+=14)for(let c=5;c<i;c+=12)if(o()<s){let h=t==="warm"?["#ffd88a","#ffe9b8","#ffb86a","#c8e0ff"]:["#9ad8ff","#c8b8ff","#ff9ad0","#fff0c8"];n.fillStyle=h[o()*h.length|0],n.globalAlpha=.55+o()*.45,n.fillRect(c,l,7,9),n.globalAlpha=1}else n.fillStyle="#161a26",n.fillRect(c,l,7,9)}),glow:()=>Pe("glow",64,64,(s,t,e)=>{let n=s.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=n,s.fillRect(0,0,t,e)},{repeat:!1}),blob:()=>Pe("blob",64,64,(s,t,e)=>{let n=s.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,"rgba(0,0,0,0.55)"),n.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=n,s.fillRect(0,0,t,e)},{repeat:!1}),flash:()=>Pe("flash",128,128,(s,t,e)=>{s.translate(64,64);let n=s.createRadialGradient(0,0,0,0,0,60);n.addColorStop(0,"rgba(255,255,240,1)"),n.addColorStop(.2,"rgba(255,220,120,0.9)"),n.addColorStop(.6,"rgba(255,140,40,0.35)"),n.addColorStop(1,"rgba(255,100,0,0)"),s.fillStyle=n;for(let i=0;i<6;i++)s.rotate(Math.PI/3),s.beginPath(),s.moveTo(0,-8),s.lineTo(62,0),s.lineTo(0,8),s.fill();s.beginPath(),s.arc(0,0,26,0,7),s.fill()},{repeat:!1}),sign:(s,t)=>Pe("sign"+s+t,512,128,(e,n,i)=>{e.fillStyle="rgba(10,6,20,0.85)",e.fillRect(0,0,n,i),e.font='bold 74px "Arial Black", Impact, sans-serif',e.textAlign="center",e.textBaseline="middle",e.shadowColor=t,e.shadowBlur=26,e.fillStyle=t,e.fillText(s,n/2,i/2+4),e.shadowBlur=8,e.fillStyle="#fff",e.globalAlpha=.65,e.fillText(s,n/2,i/2+4)},{repeat:!1}),sky:s=>Pe("sky"+s.join(),8,256,(t,e,n)=>{let i=t.createLinearGradient(0,0,0,n);i.addColorStop(0,s[0]),i.addColorStop(.55,s[1]),i.addColorStop(1,s[2]),t.fillStyle=i,t.fillRect(0,0,e,n)},{repeat:!1}),mesa:()=>Pe("mesa",128,128,(s,t,e)=>{s.fillStyle="#8a4a32",s.fillRect(0,0,t,e);for(let n=0;n<e;n+=10)s.fillStyle=n%20?"rgba(255,190,120,0.15)":"rgba(60,20,10,0.2)",s.fillRect(0,n,t,5);Xn(s,t,e,2,23)}),server:()=>Pe("serv",64,128,(s,t,e)=>{s.fillStyle="#15171d",s.fillRect(0,0,t,e);for(let n=4;n<e;n+=10){s.fillStyle="#23262e",s.fillRect(3,n,t-6,7);for(let i=0;i<4;i++)s.fillStyle=Math.random()<.5?"#3aff8a":Math.random()<.5?"#ffb030":"#2a2a2a",s.fillRect(6+i*6,n+2,3,3)}})};var We={},k=(s,t,e)=>{let n="b"+s+","+t+","+e;return We[n]||(We[n]=new Wn(s,t,e))},le=(s,t,e,n=12)=>{let i="c"+s+","+t+","+e+","+n;return We[i]||(We[i]=new pi(s,t,e,n))},Ee=(s,t=14)=>{let e="s"+s+","+t;return We[e]||(We[e]=new xs(s,t,Math.max(8,t*.7|0)))},pu=(s,t)=>{let e="p"+s+","+t;return We[e]||(We[e]=new xa(s,t,4,10))},Gl={};function $(s,t={}){let e=s+"|"+Object.keys(t).sort().map(i=>i+"="+(t[i]&&t[i].isTexture?t[i].uuid:t[i])).join(",");if(Gl[e])return Gl[e];let n=t.phong?new we({color:s,shininess:t.shininess??40,specular:t.specular??3355443}):t.basic?new ke({color:s}):new Kt({color:s});return t.map&&(n.map=t.map),t.emissive!=null&&(n.emissive=new wt(t.emissive),n.emissiveIntensity=t.ei??1,t.emap&&(n.emissiveMap=t.emap)),t.transparent&&(n.transparent=!0,n.opacity=t.opacity??.5,n.depthWrite=!1),t.side&&(n.side=t.side),t.additive&&(n.transparent=!0,n.blending=Pn,n.depthWrite=!1),Gl[e]=n,n}function L(s,t,e=0,n=0,i=0,r){let a=new ne(s,t);return a.position.set(e,n,i),r&&r.add(a),a}function me(s,t,e=.9){let n=new ca(new Ws({map:Bt.glow(),color:s,transparent:!0,opacity:e,blending:Pn,depthWrite:!1,fog:!1}));return n.scale.set(t,t,1),n}function vs(s,t){let e=new ne(k(1,.001,1).clone(),$(0,{map:Bt.blob(),transparent:!0,opacity:.85}));return e.geometry=We.blob||(We.blob=new an(1,1).rotateX(-Math.PI/2)),e.scale.set(s,1,t),e.renderOrder=-1,e}function mu(s,t){let e=new Wt,n=s.w,i=s.h,r=s.d;switch(e.position.set(s.x,s.y,s.z),s.rot&&(e.rotation.y=Math.PI/2),s.k){case"container":{let a=$(s.color,{map:Bt.corrugated()}),o=L(k(n,i,r),a,0,i/2,0,e),l=$(new wt(s.color).multiplyScalar(.55).getHex());for(let c of[-1,1])L(k(n+.04,.12,.12),l,0,c>0?i-.06:.06,c*r/2,e);for(let c of[-1,1])for(let h of[-1,1])L(k(.12,i,.12),l,c*n/2,i/2,h*r/2,e);s.doors&&L(k(.06,i*.9,.08),l,0,i/2,r/2+.03,e);break}case"crate":L(k(n,i,r),$(16777215,{map:Bt.crate()}),0,i/2,0,e);break;case"crates":{let a=$(16777215,{map:Bt.crate()}),o=Math.max(1,Math.round(n/1.1)),l=n/o;for(let c=0;c<o;c++){let h=i>1.5&&c%2===0?i:Math.min(i,1.1),u=L(k(l*.96,h,r),a,-n/2+l*(c+.5),h/2,0,e);u.rotation.y=(c%3-1)*.04}break}case"barrel":{L(le(.31,.31,.95,16),$(12855834,{phong:!0,shininess:60}),0,.475,0,e);for(let a of[.2,.75])L(le(.325,.325,.05,16),$(8002064),0,a,0,e);L(k(.26,.26,.02),$(16769088,{emissive:4206592}),0,.5,.315,e);break}case"cover":{if(s.kind==="crate")L(k(n,i,r),$(16777215,{map:Bt.crate()}),0,i/2,0,e);else if(s.kind==="desk"){L(k(n,.08,r),$(6965810),0,i-.04,0,e),L(k(n,i-.08,.06),$(9077880,{map:Bt.corrugated()}),0,(i-.08)/2,r/2-.04,e),L(k(n,.05,.08),$(2763826),0,i-.1,r/2-.02,e);for(let a of[-1,1])L(k(.06,i-.08,r),$(3811868),a*(n/2-.03),(i-.08)/2,0,e)}else if(s.kind==="ac")L(k(n,i,r),$(10133672,{map:Bt.corrugated()}),0,i/2,0,e),L(le(.38,.38,.06,18),$(2764340),-n/4,i+.03,0,e);else{let a=$(16777215,{map:Bt.concrete()});L(k(n,i*.7,r*.45),a,0,i*.65,0,e),L(k(n,i*.32,r),a,0,i*.16,0,e),L(k(n*.98,.08,r*.47),$(15249440,{map:Bt.hazard()}),0,i*.97,0,e)}break}case"lamp":{let a=$(2764342);L(le(.08,.12,i,8),a,0,i/2,0,e);let o=L(k(1.6,.1,.1),a,-s.s*.7,i,0,e);L(k(.6,.12,.3),$(16767120,{emissive:16765056,ei:1}),-s.s*1.35,i-.1,0,e);let l=me(16760944,3.2,.7);l.position.set(-s.s*1.35,i-.3,0),e.add(l);let c=vs(5,5);c.material=$(16760944,{map:Bt.glow(),additive:!0}),c.material.opacity=.25,c.position.set(-s.s*1.35,.03,0),e.add(c);break}case"crane":{let a=$(14196768,{phong:!0}),o=$(3815994);for(let c of[-2.5,2.5])for(let h of[-2,2])L(k(.5,i,.5),a,c,i/2,h,e);for(let c=3;c<i;c+=4)L(k(5.5,.3,.3),a,0,c,-2,e),L(k(5.5,.3,.3),a,0,c,2,e);L(k(4,2.5,4.5),a,0,i+1.2,0,e),L(k(2.2,1.6,2),$(2241348,{emissive:3364215,ei:.6}),1.2,i+.6,2.2,e),L(k(1,1,26),a,0,i+3,-6,e),L(k(.08,14,.08),o,0,i-4,-16,e);let l=me(16719904,1.6,.9);l.position.set(0,i+3.8,-18.5),e.add(l),e.userData.blink=l;break}case"warehouse":{let a=$(6975096,{map:Bt.corrugated()}),o=s.doorX-s.x,l=5,c=n/2+o-l/2,h=n/2-o-l/2;L(k(c,i,.5),a,-n/2+c/2,i/2,r/2,e),L(k(h,i,.5),a,n/2-h/2,i/2,r/2,e),L(k(l,i-4.5,.5),a,o,i-(i-4.5)/2,r/2,e),L(k(l-.2,4.3,.2),$(657932),o,2.2,r/2-1.2,e);let u=me(16773312,2.5,.6);u.position.set(o,4.9,r/2+.4),e.add(u),L(k(n,.4,r),$(4869720),0,i,0,e),L(k(4,1,.1),$(16777215,{map:Bt.sign("DOCK 9","#ffb040"),emissive:16777215,emap:Bt.sign("DOCK 9","#ffb040"),ei:.8}),o,i-1.5,r/2+.3,e);break}case"catwalk":case"balcony":{let a=s.k==="balcony"?$(14210252):$(4870232,{phong:!0});if(L(k(n,i,r),a,0,i/2,0,e),s.legs)for(let o of[-1,1])for(let l=-n/2+.3;l<=n/2;l+=Math.max(2,n/4))L(k(.14,s.y+.01,.14),$(2764342),l,-s.y/2,o*(r/2-.1),e);break}case"rail":{let a=$(9080984,{phong:!0});L(k(n,.06,.06),a,0,i,0,e),L(k(n,.05,.05),a,0,i*.5,0,e);for(let o=-n/2;o<=n/2+.01;o+=1.2)L(k(.05,i,.05),a,o,i/2,0,e);L(k(n,.5,.03),$(15249440,{map:Bt.hazard()}),0,.25,.02,e);break}case"forklift":{L(k(n,1.1,r*.75),$(15245344,{phong:!0}),0,.75,.2,e),L(k(n*.9,.08,r*.6),$(2763306),0,2.1,.3,e);for(let a of[-1,1])L(k(.08,1.4,.08),$(2763306),a*n*.42,1.6,.55,e);L(k(.1,2.2,.1),$(3355443),-.4,1.1,-r/2+.2,e),L(k(.1,2.2,.1),$(3355443),.4,1.1,-r/2+.2,e);for(let a of[-1,1])for(let o of[-.8,.9]){let l=L(le(.3,.3,.25,12),$(1381653),a*n/2,.3,o,e);l.rotation.z=Math.PI/2}break}case"water":{let a=L(We.water||(We.water=new an(1,1).rotateX(-Math.PI/2)),$(662058,{phong:!0,shininess:90,specular:6719658}),0,0,0,e);a.scale.set(n,1,r),e.userData.water=a;break}case"pieredge":L(k(n,1.6,r),$(16777215,{map:Bt.concrete()}),0,-.6,0,e),L(k(.25,.25,r),$(15249440,{map:Bt.hazard()}),0,.12,0,e);break;case"bollard":L(le(.16,.2,i,10),$(1710622,{phong:!0}),0,i/2,0,e),L(Ee(.22,10),$(1710622),0,i,0,e);break;case"ship":{let a=$(2306879,{phong:!0}),o=$(8006178);L(k(n,i,r),a,0,i/2-1.5,0,e),L(k(n+.02,1.2,r+.02),o,0,.1,0,e),L(k(n-.6,.15,r-.6),$(5917242),0,i-1.4,0,e),L(k(n*.6,4,5),$(14211280),0,i+.6,-r/2+4,e),L(k(n*.62,.9,5.05),$(1714746,{emissive:5929642,ei:.4}),0,i+1.8,-r/2+4,e);for(let c=-1;c<=1;c++)L(k(2.4,2.6,6),$([12075566,3043256,3967570][c+1],{map:Bt.corrugated()}),c%2*1.4,i-.1,c*7+2,e);let l=$(13421772);L(k(.05,.05,r-1),l,-Math.sign(s.x)*(n/2-.2),i-.4,0,e);break}case"railcar":{let a=$(s.color,{map:Bt.corrugated()}),o=$(1973794);L(k(n,.35,r),o,0,-.17,0,e);for(let l of[-r/2+1.2,r/2-1.2])for(let c of[-1,1]){let h=L(le(.42,.42,.15,12),$(1118481),c*.75,-.75,l,e);h.rotation.z=Math.PI/2,e.userData.wheels=(e.userData.wheels||[]).concat([h])}if(s.kind==="boxcar")L(k(n,i,r),a,0,i/2,0,e),L(k(1.6,i*.85,.06),$(new wt(s.color).multiplyScalar(.6).getHex()),0,i*.45,0,e).position.x=n/2+.03;else if(s.kind==="gondola")for(let l of[-1,1])L(k(.1,i,r),a,l*(n/2-.05),i/2,0,e),L(k(n,i,.1),a,0,i/2,l*(r/2-.05),e);else if(s.kind==="tanker"){let l=L(le(1.3,1.3,r-.6,18),$(3817028,{phong:!0,shininess:70}),0,1.5,0,e);l.rotation.x=Math.PI/2,L(k(.8,.4,.8),$(2763306),0,2.9,0,e)}else L(k(n,.12,r),$(5917242),0,.06,0,e);break}case"desk":{L(k(n,.06,r),$(15262940),0,i-.03,0,e),L(k(n,i-.06,.05),$(8027268),0,(i-.06)/2,r/2-.05,e);for(let o of[-1,1])L(k(.05,i-.06,r),$(5921892),o*(n/2-.03),(i-.06)/2,0,e);let a=L(k(.55,.36,.04),$(1052696,{emissive:4881151,ei:.35}),(Math.random()-.5)*n*.5,i+.22,.1,e);a.rotation.y=Math.PI;break}case"cubicle":L(k(n,i,r),$(6975624),0,i/2,0,e),L(k(n,.05,r+.04),$(3817034),0,i,0,e);break;case"pillar":L(k(n,i,r),$(16777215,{map:Bt.concrete()}),0,i/2,0,e),L(k(n+.06,.3,r+.06),$(2763318),0,.15,0,e);break;case"planter":L(k(n,i*.7,r),$(2763312),0,i*.35,0,e);for(let a=0;a<5;a++)L(Ee(.35+Math.random()*.2,8),$(2779706),(a-2)*n/5,i*.8+Math.random()*.3,(Math.random()-.5)*.4,e);break;case"sofa":L(k(n,i*.5,r),$(8006202),0,i*.25,0,e),L(k(n,i,.25),$(6955570),0,i/2,-r/2+.12,e);for(let a of[-1,1])L(k(.25,i*.7,r),$(6955570),a*(n/2-.12),i*.35,0,e);break;case"reception":L(k(n,i,r),$(15261904),0,i/2,0,e),L(k(n+.1,.08,r+.2),$(2236968,{phong:!0}),0,i,0,e),L(k(n*.8,.2,.03),$(16765040,{emissive:16756800,ei:.8}),0,i*.6,r/2+.01,e);break;case"servers":{let a=Bt.server(),o=$(16777215,{map:a,emissive:16777215,emap:a,ei:.55});L(k(n,i,r),o,0,i/2,0,e);break}case"ac":L(k(n,i,r),$(11054774,{map:Bt.corrugated()}),0,i/2,0,e);{let a=L(le(Math.min(n,r)*.3,Math.min(n,r)*.3,.05,18),$(2303532),0,i+.03,0,e);e.userData.fan=a}break;case"vent":L(k(n,i,r),$(8028296,{phong:!0}),0,i/2,0,e),L(k(n+.2,.08,r+.2),$(5922920),0,i+.2,0,e);break;case"watertower":{let a=$(6965810);for(let l of[-1,1])for(let c of[-1,1])L(k(.18,5,.18),$(2763310),l*1.2,2.5,c*1.2,e);L(k(3.2,.15,3.2),$(2763310),0,5,0,e),L(le(1.5,1.5,3.2,16),a,0,6.7,0,e);let o=L(le(.05,1.7,1,16),$(3815998),0,8.8,0,e);break}case"stairhut":L(k(n,i,r),$(9077880),0,i/2,0,e),L(k(1.1,2.1,.05),$(3811874),.4,1.05,r/2+.02,e);{let a=me(12574975,1.4,.8);a.position.set(.4,2.4,r/2+.2),e.add(a)}break;case"neonsign":{let a=["#ff3aa8","#3ae8ff","#ffd23a","#9a6aff"],o=a[s.text.length%a.length],l=Bt.sign(s.text,o);L(k(n,i,.2),$(16777215,{map:l,emissive:16777215,emap:l,ei:1.1,basic:!1}),0,i/2+.4,0,e);for(let h of[-1,1])L(k(.15,i+.4,.15),$(2236968),h*n*.45,(i+.4)/2,-.2,e);let c=me(new wt(o).getHex(),n*.9,.35);c.position.set(0,i/2+.4,.4),e.add(c),e.userData.neon=c;break}case"parapet":L(k(n,i,r),$(6973040),0,i/2,0,e),L(k(n+.1,.1,r),$(9078416),0,i,0,e);break;case"helipad":{let a=document.createElement("canvas");L(le(n/2,n/2,.04,32),$(2763314),0,.02,0,e);let o=L(We.ring||(We.ring=new _a(n*.38,n*.42,40).rotateX(-Math.PI/2)),$(16764992,{emissive:8413200}),0,.05,0,e);L(k(.5,.02,3),$(16764992),-1,.06,0,e),L(k(.5,.02,3),$(16764992),1,.06,0,e),L(k(2,.02,.5),$(16764992),0,.06,0,e);break}default:L(k(n||1,i||1,r||1),$(8947848),0,(i||1)/2,0,e)}if(s.box&&!["water","catwalk","balcony","rail","lamp","crane"].includes(s.k)&&s.y<.05){let a=vs((s.rot?r:n)+1.2,(s.rot?n:r)+1.2);a.position.y=.02,s.rot&&(a.rotation.y=Math.PI/2),e.add(a)}return e}function Aa(s,t={}){let e=new Wt,n=new Wt;e.add(n);let i=new Kt({color:s.suit}),r=new Kt({color:s.trim}),a=new Kt({color:1711136}),o=new Kt({color:1118481,emissive:s.visor,emissiveIntensity:.9}),l=new we({color:1842466,shininess:60}),c=[i,r,a,l],h={},u=new Wt;u.position.y=.95,n.add(u),h.hips=u;let f=new Wt;f.position.y=.05,u.add(f),h.spine=f,L(pu(.2,.42),i,0,.35,0,f).scale.set(1.12,1,.78),L(k(.46,.42,.3),t.vest||r,0,.38,.02,f).scale.set(1,1,1),L(k(.34,.14,.24),i,0,-.02,0,u);let g=new Wt;g.position.y=.74,f.add(g),h.neck=g,L(Ee(.15,14),t.headMat||a,0,.12,0,g).scale.set(1,1.12,1.02),t.noVisor||L(k(.25,.065,.1),o,0,.15,.11,g),t.helmet!==!1&&L(Ee(.165,14),t.helmetMat||i,0,.18,-.01,g).scale.set(1.05,.72,1.08);let m=(C,A,E,D,Z,v)=>{let b=new Wt;b.position.set(A,E,0),C.add(b);let V=L(pu(Z,D),v,0,-D/2-Z*.2,0,b);return b};for(let C of[-1,1]){let A=m(u,C*.12,-.05,.36,.085,i),E=m(A,0,-.44,.34,.075,i);L(k(.13,.08,.26),a,0,-.42,.05,E),h[C<0?"thighL":"thighR"]=A,h[C<0?"shinL":"shinR"]=E}for(let C of[-1,1]){let A=m(f,C*.27,.6,.26,.07,i),E=m(A,0,-.32,.24,.062,i);L(Ee(.065,8),a,0,-.33,0,E),h[C<0?"armL":"armR"]=A,h[C<0?"foreL":"foreR"]=E}let p=new Wt;h.foreR.add(p),p.position.set(0,-.33,.02),h.gun=p;let M=t.weapon||"rifle";if(M==="rifle"?(L(k(.06,.09,.62),l,0,0,.18,p),L(k(.05,.14,.06),l,0,-.08,.05,p),L(k(.04,.05,.3),l,0,.02,.6,p)):M==="shotgun"?(L(k(.07,.1,.72),l,0,0,.22,p),L(k(.08,.08,.2),r,0,-.06,.32,p)):M==="sniper"?(L(k(.05,.08,1),l,0,0,.35,p),L(le(.035,.035,.26,8),l,0,.08,.2,p).rotation.x=Math.PI/2):M==="baton"?L(le(.03,.03,.62,8),new Kt({color:2236962,emissive:s.trim,emissiveIntensity:.6}),0,0,.28,p).rotation.x=Math.PI/2:M==="grenade"&&L(Ee(.07,8),r,0,0,.05,p),h.muzzle=new de,h.muzzle.position.set(0,.02,M==="sniper"?.86:.75),p.add(h.muzzle),t.shield){let C=new Wt;h.foreL.add(C),C.position.set(.05,-.2,.18),L(k(.62,1.05,.05),new we({color:2240580,shininess:80,specular:7838139}),0,0,0,C),L(k(.34,.1,.06),new Kt({color:10146047,emissive:3828394,emissiveIntensity:.6}),0,.33,.005,C),h.shield=C}if(t.pack){let C=L(k(.34,.4,.2),new Kt({color:1063466,emissive:s.trim,emissiveIntensity:.65}),0,.4,-.22,f);h.pack=C}let _=vs(.9,.9);_.position.y=.03,e.add(_),h.shadow=_,e.userData={J:h,mats:c,visor:o,flashMats:[i,r]};let T=s.big||1;return n.scale.setScalar(T),e}function gu(s){let t=new Wt,e=new Wt;t.add(e);let n=new we({color:s.suit,shininess:70}),i=new Kt({color:1118481,emissive:s.visor,emissiveIntensity:1});L(k(.55,.18,.55),n,0,0,0,e),L(Ee(.16,12),n,0,-.08,.15,e),L(Ee(.08,10),i,0,-.1,.28,e);let r=[];for(let l of[-1,1])for(let c of[-1,1]){L(k(.42,.05,.05),n,l*.3,.03,c*.3,e).rotation.y=l*c*Math.PI/4;let h=new ne(We.rotorDisc||(We.rotorDisc=new Ys(.2,16).rotateX(-Math.PI/2)),new ke({color:11184810,transparent:!0,opacity:.35,depthWrite:!1}));h.position.set(l*.48,.08,c*.48),e.add(h),r.push(h)}let a=me(s.visor,.6,.8);a.position.set(0,-.1,.3),e.add(a);let o=vs(.8,.8);return t.add(o),t.userData={J:{body:e,shadow:o},mats:[n],flashMats:[n],rotors:r},t}function xu(s){let t=new Wt,e={type:s};if(s==="bulwark"){let i=Aa({suit:3813926,trim:14196768,visor:16742944},{weapon:"none",vest:$(16777215,{map:Bt.hazard()})});i.children[0].scale.setScalar(1.7),t.add(i),Object.assign(e,i.userData);let r=i.userData.J,a=new we({color:5591114,shininess:50});for(let f of[-1,1])L(k(.34,.2,.36),a,f*.3,.7,0,r.spine);L(k(.5,.3,.12),a,0,.5,.18,r.spine);let o=L(Ee(.09,12),new ke({color:16752704}),-.06,.48,.26,r.spine);e.core=o;let l=me(16747040,.7,.9);l.position.copy(o.position),r.spine.add(l),e.coreGlow=l;let c=new Wt;r.foreR.add(c),c.position.set(0,-.32,.18),L(le(.13,.13,.3,12),a,0,0,0,c).rotation.x=Math.PI/2;let h=new Wt;h.position.z=.35,c.add(h);for(let f=0;f<6;f++){let d=f/6*Math.PI*2;L(le(.025,.025,.6,6),new we({color:2236962}),Math.cos(d)*.07,Math.sin(d)*.07,0,h).rotation.x=Math.PI/2}e.barrels=h;let u=new de;u.position.z=.7,c.add(u),r.muzzle=u,e.flashMats=i.userData.flashMats.concat([a])}else if(s==="kestrel"){let n=new we({color:2764854,shininess:60,specular:5596791}),i=new we({color:659992,emissive:1718858,shininess:120,specular:16777215}),r=new Wt;t.add(r),e.body=r,L(Ee(1.3,18),n,0,0,0,r).scale.set(1,.85,1.7),L(Ee(.95,16),i,0,-.05,1.45,r).scale.set(.95,.75,.9);let a=L(le(.22,.45,4.2,10),n,0,.25,-3.2,r);a.rotation.x=Math.PI/2,L(k(.1,1.3,.9),n,0,.75,-5.1,r),L(k(1.6,.08,.6),n,0,.3,-4.6,r);for(let d of[-1,1]){L(k(.08,.08,2.6),$(1118481),d*.9,-1.25,.2,r),L(k(.06,.4,.06),$(1118481),d*.9,-1.05,.9,r),L(k(.06,.4,.06),$(1118481),d*.9,-1.05,-.5,r);let g=L(le(.18,.18,.9,10),$(3820090),d*1.45,-.35,.4,r);g.rotation.x=Math.PI/2,L(k(.7,.06,.3),n,d*1.1,-.2,.4,r)}let o=new Wt;o.position.y=1.2,r.add(o),L(le(.12,.12,.4,8),n,0,-.1,0,o);for(let d=0;d<4;d++)L(k(9,.04,.28),$(1382428),0,0,0,o).rotation.y=d*Math.PI/4+(d%2?Math.PI/2:0);let l=new ne(new Ys(4.5,32).rotateX(-Math.PI/2),new ke({color:8949913,transparent:!0,opacity:.12,depthWrite:!1}));o.add(l),e.rotor=o;let c=new Wt;c.position.set(.12,.8,-5.2),r.add(c),L(k(.03,1.4,.1),$(1382428),0,0,0,c),e.tailRotor=c;let h=me(16774352,2.2,.9);h.position.set(0,-.9,1.6),r.add(h);let u=me(16719904,.9,.9);u.position.set(0,1,-5.6),r.add(u),e.blink=u;let f=new de;f.position.set(0,-.9,2.2),r.add(f),e.muzzle=f,e.flashMats=[n]}else if(s==="silk"){let i=Aa({suit:15262958,trim:13639744,visor:16730746},{weapon:"none",helmet:!1,noVisor:!0,headMat:new Kt({color:14203040})});t.add(i),Object.assign(e,i.userData);let r=i.userData.J;L(Ee(.165,12),new Kt({color:1118488}),0,.17,-.03,r.neck).scale.set(1.06,.95,1.1),L(k(.06,.32,.08),new Kt({color:1118488}),0,.02,-.15,r.neck),L(k(.24,.05,.08),new Kt({color:1118481,emissive:16722522,emissiveIntensity:.9}),0,.14,.12,r.neck);let o=L(le(.24,.42,.85,12,1,!0),new Kt({color:15921398,side:_n}),0,-.28,0,r.hips);e.coat=o;let l=L(k(.08,.5,.04),new Kt({color:13639744}),.1,.55,-.16,r.spine);e.scarf=l;for(let c of[r.foreL,r.foreR])for(let h=0;h<2;h++){let u=L(k(.02,.02,.22),new we({color:14542591,emissive:3820138,shininess:120}),(h-.5)*.04,-.34,.1,c)}e.flashMats=i.userData.flashMats}else if(s==="spider"){let n=new we({color:3814466,shininess:60,specular:6969978}),i=new Kt({color:9054826,emissive:3803690}),r=new Wt;t.add(r),e.body=r,L(Ee(1.6,18),n,0,0,0,r).scale.set(1.3,.62,1.2),L(k(3.4,.25,2.2),i,0,-.35,0,r);let a=L(Ee(.62,16),new we({color:1707554,emissive:4856410,shininess:140,specular:16777215,transparent:!0,opacity:.85}),0,.85,1.25,r),o=L(Ee(.2,10),new Kt({color:13146232}),0,.85,1.25,r);L(k(.42,.12,.28),new Kt({color:8002122}),0,.98,1.22,r);for(let f of[-1,1]){let d=L(k(.7,.6,1.1),n,f*1.55,.2,.8,r);for(let g=0;g<4;g++)L(le(.08,.08,.05,8),new ke({color:16728128}),f*1.55+(g%2-.5)*.28,.2+((g/2|0)-.5)*.25,1.36,r).rotation.x=Math.PI/2}for(let f of[-1,1]){let d=me(16722538,.6,1);d.position.set(f*.45,.3,1.85),r.add(d)}let l=L(Ee(.45,14),new ke({color:7008511}),0,-.7,1.5,r);e.core=l;let c=me(7008511,2.2,.8);c.position.copy(l.position),r.add(c),e.coreGlow=c,e.vents=[-1,1].map(f=>{let d=new Wt;return d.position.set(f*.5,-.62,1.7),r.add(d),L(k(.55,.65,.08),n,-f*.27,0,0,d),d}),e.legs=[];for(let[f,d]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let g=new Wt;g.position.set(f*1.5,-.1,d*.9),r.add(g);let x=new Wt;g.add(x),L(k(.3,.3,2.4),n,0,0,1.2,x);let m=new Wt;m.position.z=2.4,x.add(m),L(k(.24,.24,3.2),i,0,0,1.6,m),L(Ee(.2,8),n,0,0,3.2,m),g.rotation.y=Math.atan2(f,d),e.legs.push({hip:g,up:x,knee:m,sx:f,sz:d})}let h=new ne(new pi(.03,.03,1,6).translate(0,.5,0).rotateX(Math.PI/2),new ke({color:16722522,transparent:!0,opacity:.8,blending:Pn,depthWrite:!1}));h.position.set(0,.85,1.6),r.add(h),h.visible=!1,e.laser=h,e.flashMats=[n];let u=vs(7,7);t.add(u),e.shadow=u}return t.userData=e,t}var rx={grunt:"rifle",hotshot:"rifle",brute:"shotgun",rusher:"baton",lobber:"grenade",shield:"rifle",sniper:"sniper",courier:"none"},Ra=class{constructor(t,e){this.n=t,this.i=0,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.life=new Float32Array(t),this.max=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.grow=new Float32Array(t),this.a0=new Float32Array(t);let n=new Ce;n.setAttribute("position",new Me(this.pos,3)),n.setAttribute("color",new Me(this.col,3)),n.setAttribute("size",new Me(this.size,1)),n.setAttribute("alpha",new Me(this.alpha,1));let i=new un({uniforms:{map:{value:Bt.glow()},scale:{value:400}},vertexShader:"attribute float size; attribute float alpha; attribute vec3 color; varying vec3 vC; varying float vA; uniform float scale; void main(){ vC=color; vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_PointSize=size*scale/max(0.1,-mv.z); gl_Position=projectionMatrix*mv; }",fragmentShader:"uniform sampler2D map; varying vec3 vC; varying float vA; void main(){ vec4 t=texture2D(map, gl_PointCoord); gl_FragColor=vec4(vC, t.a*vA); }",transparent:!0,depthWrite:!1,blending:e?Pn:oi});this.points=new ua(n,i),this.points.frustumCulled=!1,this.geo=n}emit(t,e,n,i,r,{grav:a=0,drag:o=0,grow:l=0,alpha:c=1}={}){let h=this.i;this.i=(this.i+1)%this.n,this.pos.set(t,h*3),this.vel.set(e,h*3),this.col[h*3]=n.r,this.col[h*3+1]=n.g,this.col[h*3+2]=n.b,this.size[h]=i,this.life[h]=r,this.max[h]=r,this.grav[h]=a,this.drag[h]=o,this.grow[h]=l,this.a0[h]=c,this.alpha[h]=c}update(t){for(let e=0;e<this.n;e++){if(this.life[e]<=0){this.alpha[e]=0;continue}this.life[e]-=t;let n=Math.max(0,this.life[e]/this.max[e]),i=Math.exp(-this.drag[e]*t);this.vel[e*3]*=i,this.vel[e*3+1]=this.vel[e*3+1]*i-this.grav[e]*t,this.vel[e*3+2]*=i,this.pos[e*3]+=this.vel[e*3]*t,this.pos[e*3+1]+=this.vel[e*3+1]*t,this.pos[e*3+2]+=this.vel[e*3+2]*t,this.size[e]+=this.grow[e]*t,this.alpha[e]=this.a0[e]*n}for(let e of["position","color","size","alpha"])this.geo.attributes[e].needsUpdate=!0}},Ks=s=>new wt(s),Ht=(s,t)=>s+Math.random()*(t-s),Ca=class{constructor(t,e){this.settings=e;let n=e.quality;this.renderer=new Gs({canvas:t,antialias:n!=="low",powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,n==="high"?2:n==="medium"?1.5:1.1)),this.renderer.toneMapping=Ul,this.renderer.toneMappingExposure=1.05,this.scene=new oa,this.camera=new Ve(70,.46,.05,600),this.scene.add(this.camera),this.hemi=new ya(16777215,2236962,.8),this.scene.add(this.hemi),this.sun=new Ma(16777215,.8),this.scene.add(this.sun),this.scene.add(this.sun.target),this.fill=new Js(13161710,.7,1.6,1),this.camera.add(this.fill),this.fill.position.set(-.2,.25,.1),this.flashLight=new Js(16760944,0,9,2),this.camera.add(this.flashLight),this.flashLight.position.set(.15,-.1,-.8),this.addP=new Ra(700,!0),this.smokeP=new Ra(260,!1),this.scene.add(this.addP.points),this.scene.add(this.smokeP.points),this.world=new Wt,this.scene.add(this.world),this.stopGroups=new Map,this.enemyViews=new Map,this.projViews=new Map,this.tracers=[],this.flashes=[],this.shake=0,this.time=0,this.aimDir=new R(0,0,-1),this.buildGun("pistol")}resize(t,e){this.W=t,this.H=e,this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.addP.points.material.uniforms.scale.value=e*.6,this.smokeP.points.material.uniforms.scale.value=e*.6}setGame(t){this.g=t,this.areaRef=null}buildArea(){let t=this.g,e=t.zone;this.areaRef=t.area;for(let l of this.world.children.slice())this.world.remove(l);this.stopGroups.clear();for(let l of this.enemyViews.values())this.scene.remove(l.root);this.enemyViews.clear();for(let l of this.projViews.values())this.scene.remove(l);this.projViews.clear(),this.bossView&&(this.scene.remove(this.bossView),this.bossView=null),this.scene.fog=new aa(e.fog,e.fogNear,e.fogFar),this.renderer.setClearColor(e.fog),this.hemi.color.set(e.hemi[0]),this.hemi.groundColor.set(e.hemi[1]),this.hemi.intensity=e.hemi[2]*1.6,this.sun.color.set(e.sun[0]),this.sun.intensity=e.sun[1]*1.6;let n=e.sun[2];this.sunDir=new R(n[0],n[1],n[2]).normalize();let i=(t.area.stops.length+1)*Ae+60,r=new ne(new xs(420,24,16),new ke({map:Bt.sky(e.sky),side:Ge,fog:!1,depthWrite:!1}));r.renderOrder=-10,this.sky=r,this.world.add(r);let a=new Wt;this.world.add(a),this.env=a,this.extras={};let o=(l,c,h,u,f,d)=>{let g=l.clone();g.needsUpdate=!0,g.repeat.set(h/f,i/f);let x=new ne(new an(h,i).rotateX(-Math.PI/2),d?new we({color:c,map:g,shininess:30,specular:2238515}):new Kt({color:c,map:g}));return x.position.set(0,u,20-i/2),a.add(x),x};if(e.id==="docks")o(Bt.asphalt(),16777215,60,0,8,!0),this.moon(a,[-80,120,-260],14214399,60),this.skyline(a,i,{minX:40,maxX:120,minH:15,maxH:70,y:-2,lit:.3,tint:"warm",n:50});else if(e.id==="train"){let l=o(Bt.desert(),16777215,300,-1.45,14,!1);this.extras.desert=l;for(let g of[1.7,-2.6,5.8]){let x=Bt.ties().clone();x.needsUpdate=!0,x.repeat.set(1,i/3);let m=new ne(new an(2.6,i).rotateX(-Math.PI/2),new Kt({map:x}));m.position.set(g,-1.42,20-i/2),a.add(m),(this.extras.ties||(this.extras.ties=[])).push(m)}let c=$(5916214);for(let g=16;g>-i+30;g-=8.2){L(k(3,.14,7.8),c,1.7,-.07,g,a),L(k(3.1,.4,7.9),$(1973794),1.7,-.36,g,a);for(let x of[-1,1])L(k(.08,.5,7.8),$(6965802),1.7+x*1.5,.18,g,a)}let h=me(16756848,90,.9);h.position.set(-160,40,-300),h.material.fog=!1,a.add(h);let u=new Wt;a.add(u);for(let g=0;g<26;g++){let x=Ht(14,46),m=Ht(12,30),p=new ne(new pi(m*.75,m,x,7),new Kt({map:Bt.mesa(),color:13142634}));p.position.set((Math.random()<.5?-1:1)*Ht(70,220),x/2-2,Ht(-i,60)),u.add(p)}this.extras.mesas=u;let f=new Wt;a.add(f),this.extras.poles=f;for(let g=0;g<14;g++){let x=new Wt;L(k(.25,9,.25),$(3811870),0,3.5,0,x),L(k(2.6,.18,.18),$(3811870),0,7.6,0,x),x.position.set(10.5,-1.4,20-g*18),f.add(x)}let d=L(k(.03,.03,i),$(1118481),10.5,6.2,20-i/2,a)}else e.id==="tower"?(this.skyline(a,i,{minX:30,maxX:110,minH:40,maxH:150,y:-120,lit:.45,tint:"cool",n:60}),this.moon(a,[70,90,-280],15788287,40)):e.id==="roof"&&(this.skyline(a,i,{minX:16,maxX:110,minH:20,maxH:130,y:-90,lit:.4,tint:"cool",n:70,roof:!0}),this.rain(a))}moon(t,e,n,i){let r=me(n,i,.95);r.material.fog=!1,r.position.set(...e),t.add(r);let a=me(16777215,i*.3,1);a.material.fog=!1,a.position.set(...e),t.add(a)}skyline(t,e,n){let i=new Wt;t.add(i);for(let r=0;r<n.n;r++){let o=(Math.random()<.5?-1:1)*Ht(n.minX,n.maxX),l=Ht(10,26),c=Ht(10,26),h=Ht(n.minH,n.maxH),u=Bt.windows(n.lit,n.tint,r%6+1).clone();u.needsUpdate=!0,u.repeat.set(Math.max(1,l/10),Math.max(1,h/18));let f=new ne(k(1,1,1),new Kt({color:1184796,emissive:16777215,emissiveMap:u,emissiveIntensity:.9}));if(f.scale.set(l,h,c),f.position.set(o,n.y+h/2,Ht(-e-40,60)),i.add(f),Math.random()<.25){let d=me(16719920,2.5,.8);d.position.set(o,n.y+h+1,f.position.z),i.add(d)}}}rain(t){let n=new Float32Array(4200),i=new Ce;i.setAttribute("position",new Me(n,3));let r=new ha(i,new Xs({color:10135768,transparent:!0,opacity:.35,depthWrite:!1}));r.frustumCulled=!1,t.add(r),this.extras.rain={l:r,pos:n,n:700,seeds:Array.from({length:700},()=>[Ht(-12,12),Ht(0,14),Ht(-30,3)])}}buildStop(t){let e=this.g.area.stops[t],n=new Wt;n.userData.anim=[];for(let i of e.props){if(i.k==="office"){this.office(n,i);continue}if(i.k==="roofdeck"){let a=Bt.gravel().clone();a.needsUpdate=!0,a.repeat.set(i.w/6,i.d/6);let o=new ne(new an(i.w,i.d).rotateX(-Math.PI/2),new we({map:a,shininess:60,specular:3359846}));o.position.set(i.x,0,i.z),n.add(o);continue}let r=mu(i,e.zone);if(n.add(r),(r.userData.blink||r.userData.fan||r.userData.water||r.userData.neon)&&n.userData.anim.push(r),i.k==="barrel"){let a=e.barrels.find(o=>Math.abs(o.x-i.x)<.01&&Math.abs(o.z-i.z)<.01);a&&(r.userData.barrel=a,n.userData.anim.push(r))}}this.world.add(n),this.stopGroups.set(t,n)}office(t,e){let n=e.w,i=e.h,r=e.d,a=e.z,o=Bt.carpet().clone();o.needsUpdate=!0,o.repeat.set(n/3,r/3),L(Wl.plane(n,r),new Kt({map:o}),0,0,a,t);let l=Bt.ceiling().clone();l.needsUpdate=!0,l.repeat.set(n/2.4,r/2.4);let c=L(Wl.plane(n,r,!0),new Kt({map:l,emissive:16777215,emissiveMap:l,emissiveIntensity:.35}),0,i,a,t);for(let h of[-1,1]){let u=Bt.windows(.45,"cool",h>0?3:5).clone();u.needsUpdate=!0,u.repeat.set(r/30,1);let f=new ne(new an(r,i),new ke({map:u,color:8952268,fog:!0}));f.rotation.y=-h*Math.PI/2,f.position.set(h*n/2,i/2,a),t.add(f);for(let d=-r/2;d<=r/2;d+=3.4)L(k(.25,i,.3),$(2763316),h*(n/2-.1),i/2,a+d,t);L(k(.3,.5,r),$(3816006),h*(n/2-.15),.25,a,t)}for(let h=-r/2+3;h<r/2;h+=6)for(let u of[-5,0,5]){let f=L(k(1.4,.04,.5),$(16777215,{emissive:16774368,ei:1}),u,i-.03,a+h,t)}}syncStops(){let t=this.g,e=new Set;for(let n=Math.max(0,t.stopIdx-1);n<=Math.min(t.area.stops.length-1,t.stopIdx+2);n++)e.add(n),this.stopGroups.has(n)||this.buildStop(n);for(let[n,i]of this.stopGroups)e.has(n)||(this.world.remove(i),this.stopGroups.delete(n))}buildGun(t){this.gun&&this.camera.remove(this.gun);let e=new Wt;this.gunKind=t;let n=new we({color:4211790,shininess:90,specular:11189196}),i=new Kt({color:1381914}),r=new Kt({color:2763312}),a=new Kt({color:1976890}),o=new Kt({color:{pistol:12099696,smg:2799840,shotgun:13137962,magnum:14174858}[t],emissive:{pistol:0,smg:670282,shotgun:2756608,magnum:3803674}[t]}),l=(u,f,d,g,x)=>L(u,f,d,g,x,e);if(t==="pistol")l(k(.05,.055,.2),n,0,.04,-.06),l(k(.044,.035,.17),i,0,0,-.05),l(k(.042,.11,.055),i,0,-.06,.02).rotation.x=-.22,l(k(.052,.008,.16),o,0,.069,-.06),l(k(.012,.02,.012),o,0,.075,-.15);else if(t==="smg")l(k(.06,.08,.36),n,0,.03,-.1),l(k(.035,.16,.05),o,0,-.08,-.07),l(k(.04,.11,.05),i,0,-.04,.05).rotation.x=-.25,l(k(.03,.03,.14),i,0,.02,-.33);else if(t==="shotgun")l(k(.06,.07,.6),n,0,.04,-.2),l(k(.07,.06,.2),o,0,-.01,-.25),l(k(.05,.12,.2),i,0,-.02,.12).rotation.x=-.3;else{l(k(.045,.07,.12),n,0,.035,0);let u=l(le(.04,.04,.07,10),o,0,.03,-.05);u.rotation.x=Math.PI/2,l(le(.017,.017,.22,8),n,0,.05,-.17).rotation.x=Math.PI/2,l(k(.04,.12,.06),i,0,-.04,.05).rotation.x=-.25}l(k(.07,.09,.1),r,0,-.055,.035),l(k(.025,.025,.07),r,-.035,0,-.01),l(k(.085,.085,.22),a,.01,-.09,.17),t!=="pistol"&&t!=="magnum"&&l(k(.07,.07,.1),r,-.01,-.02,-.22);let c=new de;c.position.set(0,.04,{pistol:-.19,smg:-.42,shotgun:-.52,magnum:-.3}[t]),e.add(c);let h=me(16769184,.28,0);h.material.map=Bt.flash(),h.position.copy(c.position),h.position.z-=.06,e.add(h),e.userData={muzzle:c,fl:h},e.traverse(u=>{u.material&&(u.material=u.material.clone(),u.material.fog=!1,u.material.depthTest=!0),u.renderOrder=10}),e.scale.setScalar(.72),this.gun=e,this.camera.add(e)}enemyView(t){let e=this.enemyViews.get(t.id);if(!e){let n=t.type==="drone"?gu(t.def):Aa(t.def,{weapon:rx[t.type],shield:t.type==="shield",pack:t.type==="courier"});if(e={root:n,J:n.userData.J,e:t},this.scene.add(n),this.enemyViews.set(t.id,e),t.type==="sniper"){let i=new ne(new pi(.012,.012,1,5).translate(0,.5,0).rotateX(Math.PI/2),new ke({color:16719904,transparent:!0,opacity:.85,blending:Pn,depthWrite:!1}));i.visible=!1,this.scene.add(i),e.laser=i}if(t.def.aim<50&&t.type!=="drone"){let i=me(16722474,.5,0);e.aimGlow=i,this.scene.add(i)}}return e}poseEnemy(t,e){let n=t.e,i=t.J,r=t.root;r.position.set(n.x,n.y,n.z);let a=n.state==="run"||n.state==="charge"||n.state==="strafe"||n.state==="retreat",o=n.facing;a&&n.moveDir!=null&&n.state!=="strafe"&&n.state!=="retreat"&&(o=n.moveDir),r.rotation.y=o;let l=n.flash>0?1:0;for(let m of r.userData.flashMats)m.emissive.setRGB(l,l,l);if(n.type==="drone"){i.body.rotation.z=Math.sin(n.anim*2)*.15,i.body.rotation.x=.2,n.state==="dead"&&(r.position.y=Math.max(.2,n.y-n.deadT*n.deadT*6),i.body.rotation.z+=n.deadT*9,t.smoked||(t.smoked=!0),Math.random()<.5&&this.smoke([r.position.x,r.position.y,r.position.z],.6)),i.shadow.position.y=.05-r.position.y,i.shadow.material.opacity=.5;for(let m of r.userData.rotors)m.rotation.y+=e*40;r.visible=!(n.state==="dead"&&n.deadT>2.5);return}let c=n.crouch,h=a?Math.sin(n.walk*2.4):0;i.hips.position.y=.95-.42*c,i.thighL.rotation.x=-1.45*c+h*.85,i.thighR.rotation.x=-1.45*c-h*.85,i.shinL.rotation.x=2*c+Math.max(0,-h)*1.1+(a?.25:0),i.shinR.rotation.x=2*c+Math.max(0,h)*1.1+(a?.25:0),i.spine.rotation.x=.35*c+(a?.18:0),i.spine.rotation.z=n.lean*.9+n.hurtLean,i.thighL.rotation.z=.05,i.thighR.rotation.z=-.05;let u=-1.45,f=-.1,d=-1.3,g=.45,x=-.35;if(a&&(u=-.7+h*.15,f=-1.1,d=-.6,g=.3,x=-1.2),n.state==="hidden"&&(u=-.9,f=-1.2,d=-.8,x=-1.2),n.type==="lobber"&&n.state==="throw"){let m=Math.min(1,n.st/.6);u=m<.7?-2.9+m*.3:-2.9+(m-.7)/.3*2.2,f=-.2}if(n.type==="rusher"&&(n.state==="aim"||n.state==="fire")){let m=n.state==="aim"?Math.min(1,n.st/n.aimT):1;u=n.state==="fire"?-.6:-1.2-m*1.8,f=-.4}if(n.type==="courier"&&(u=a?-.3+h*.6:0,f=-.5,d=a?-.3-h*.6:0,g=.1),n.type==="shield"&&(d=n.state==="aim"||n.state==="fire"?-.9:-1.45,g=.15,x=-.6,i.shield&&(i.shield.visible=n.shieldHp>0)),n.state==="fire"){let m=Math.max(0,1-n.st%n.def.rof/.08);u-=m*.12}if(i.armR.rotation.x=u,i.foreR.rotation.x=f,i.armL.rotation.x=d,i.armL.rotation.z=g,i.foreL.rotation.x=x,i.armR.rotation.z=-.1,i.neck.rotation.x=-.25*c,n.state==="dead"){let m=Math.min(1,n.deadT/(n.blown?.7:.5)),p=m*m;r.rotation.x=-p*1.5;let M=n.blown?1.6:.35;r.position.x+=(n.fall?-n.fall[0]:0)*0,r.position.y=n.y+(n.blown?Math.sin(m*Math.PI)*.8:0)-Math.max(0,n.deadT-2.2)*.8,r.position.z=n.z+(n.fall?n.fall[1]:-1)*M*p*0,i.armL.rotation.x=-2.4*p,i.armR.rotation.x=-2.2*p,i.thighL.rotation.x=-.3*p,r.visible=n.deadT<3.4}else r.rotation.x=0;if(i.shadow.visible=n.state!=="dead"||n.deadT<.6,t.aimGlow){let m=n.state==="aim"&&n.lethal;t.aimGlow.material.opacity=m?.6+.4*Math.sin(this.time*30):0,m&&i.muzzle.getWorldPosition(t.aimGlow.position)}if(t.laser){let m=n.state==="aim"||n.state==="fire"&&n.st<.1;if(t.laser.visible=m&&n.state!=="dead",m){let p=new R;i.muzzle.getWorldPosition(p);let M=this.camera.position.clone().add(new R(.3*Math.sin(this.time*3),-.25,-.4));t.laser.position.copy(p),t.laser.lookAt(M),t.laser.scale.z=p.distanceTo(M),t.laser.material.opacity=n.lethal?.85:.35}}}syncEnemies(t){let e=new Set;for(let n of this.g.enemies){if(n.escaped)continue;let i=this.enemyView(n);e.add(n.id),this.poseEnemy(i,t)}for(let[n,i]of this.enemyViews)e.has(n)||(this.scene.remove(i.root),i.laser&&this.scene.remove(i.laser),i.aimGlow&&this.scene.remove(i.aimGlow),this.enemyViews.delete(n))}syncBoss(t){let e=this.g.boss;if(!e){this.bossView&&!(this.lastBoss&&this.lastBoss.dead&&this.bossFade<3)&&(this.scene.remove(this.bossView),this.bossView=null),this.bossView&&(this.bossFade+=t,this.bossFade>=3&&(this.scene.remove(this.bossView),this.bossView=null));return}(!this.bossView||this.lastBoss!==e)&&(this.bossView&&this.scene.remove(this.bossView),this.bossView=xu(e.type),this.scene.add(this.bossView),this.lastBoss=e,this.bossFade=0);let n=this.bossView,i=n.userData,r=e.flash>0?1:0;for(let a of i.flashMats||[])a.emissive&&a.emissive.setRGB(r*.9,r*.9,r*.9);if(e.type==="bulwark"||e.type==="silk"){n.position.set(e.x,e.y,e.z);let a=this.camera.position;n.rotation.y=Math.atan2(a.x-e.x,a.z-e.z);let o=i.J,l=e.walking||e.state==="dash",c=this.time*(e.type==="silk"?14:6),h=l?Math.sin(c):0;if(o.thighL.rotation.x=h*.7,o.thighR.rotation.x=-h*.7,o.shinL.rotation.x=Math.max(0,-h)*.9,o.shinR.rotation.x=Math.max(0,h)*.9,o.hips.position.y=.95,o.spine.rotation.x=0,o.spine.rotation.z=0,n.rotation.x=0,n.rotation.z=0,e.type==="bulwark"){i.barrels.rotation.z+=t*(2+e.spin*40),o.armR.rotation.x=-1.4,o.foreR.rotation.x=-.1,o.armL.rotation.x=e.state==="grenade"?-2.8+Math.min(1,e.st/.6)*2:-.5,o.armL.rotation.z=.3;let u=.6+.4*Math.sin(this.time*6);if(i.coreGlow.material.opacity=u,i.coreGlow.scale.setScalar(.5+u*.4),e.state==="stagger"&&(o.spine.rotation.x=-.3),e.state==="slam"&&(o.armR.rotation.x=-2.8,o.armL.rotation.x=-2.8),e.dead){let f=Math.min(1,e.deadT/1.2);n.rotation.x=-f*f*1.5}}else{let u=e.pose;if(o.armR.rotation.set(-.3,0,-.2),o.armL.rotation.set(-.3,0,.2),o.foreR.rotation.x=-.4,o.foreL.rotation.x=-.4,u==="pose"&&(o.armR.rotation.set(-1.6,0,.4),o.foreR.rotation.x=-1.4,o.armL.rotation.set(-.2,0,.6)),u==="throw"){let f=Math.min(1,e.st/e.wind);o.armR.rotation.set(-2.6+f*.4,0,-.5),o.armL.rotation.set(-2.6+f*.4,0,.5),o.spine.rotation.x=-.25*f}if(u==="dash"&&(o.spine.rotation.x=.5,o.armR.rotation.x=.8,o.armL.rotation.x=.8),u==="flip"&&(n.rotation.x=-Math.min(1,e.st/e.dashT)*Math.PI*2,o.hips.position.y=.75,o.thighL.rotation.x=o.thighR.rotation.x=-1.6,o.shinL.rotation.x=o.shinR.rotation.x=2),u==="slash"){let f=Math.min(1,e.st/e.wind);o.armR.rotation.set(-1.4,0,-1.2+f*.5),o.armL.rotation.set(-1.4,0,1.2-f*.5),o.hips.position.y=.8,o.thighL.rotation.x=-.8,o.shinL.rotation.x=1}if(u==="stagger"&&(o.spine.rotation.x=-.4,o.neck.rotation.x=.3),u==="down"){let f=Math.min(1,e.deadT/.9);o.hips.position.y=.95-.6*f,o.thighL.rotation.x=o.thighR.rotation.x=-1.6*f,o.shinL.rotation.x=o.shinR.rotation.x=2.2*f,o.spine.rotation.x=.6*f}i.coat.rotation.x=o.spine.rotation.x*.5+(l?.25:0),i.scarf.rotation.x=.4+Math.sin(this.time*9)*.15+(l?.7:0)}i.J.shadow&&(i.J.shadow.position.y=.03-e.y)}else if(e.type==="kestrel")n.position.set(e.x,e.y+Math.sin(this.time*2)*.12,e.z),i.body.rotation.y=e.yaw,i.body.rotation.z=-e.bank*.35,i.body.rotation.x=.08,i.rotor.rotation.y+=t*28,i.tailRotor.rotation.x+=t*40,i.blink.material.opacity=this.time%1<.15?1:.1,e.phase2&&Math.random()<.4&&this.smoke([e.x-Math.sin(e.yaw)*2,e.y+.5,e.z-Math.cos(e.yaw)*2],.9,2763306),e.dead&&(i.body.rotation.z+=t*4,Math.random()<.8&&this.smoke([e.x,e.y,e.z],1.4,1710618));else if(e.type==="spider"){n.position.set(e.x,0,e.z),i.body.position.y=e.y+Math.sin(e.walkPh*2)*.08;let a=this.camera.position;i.body.rotation.y=Math.atan2(a.x-e.x,a.z-e.z)*.6;for(let l=0;l<4;l++){let c=i.legs[l],h=e.walkPh+(l%3===0?0:Math.PI);c.up.rotation.x=.55+Math.max(0,Math.sin(h))*.25,c.knee.rotation.x=1.45-Math.max(0,Math.sin(h))*.3+(e.y-3.1)*.15,c.hip.rotation.y=Math.atan2(c.sx,c.sz)+Math.cos(h)*.12}i.vents[0].rotation.y=-e.vent*1.4,i.vents[1].rotation.y=e.vent*1.4;let o=.6+.4*Math.sin(this.time*(e.vent>.5?12:4));if(i.coreGlow.material.opacity=.3+e.vent*.7*o,i.coreGlow.scale.setScalar(1.2+e.vent*1.4*o),i.laser.visible=e.laser>0&&!e.dead,i.laser.visible){let l=new R;i.laser.getWorldPosition(l);let c=this.camera.position.clone().add(new R(Math.sin(this.time*2)*(1-e.laser)*3,-.3,-.5));i.laser.lookAt(c);let h=1+e.laser*2;i.laser.scale.set(h,h,l.distanceTo(c)),i.laser.material.opacity=.35+e.laser*.6}i.shadow.position.y=.03,e.dead&&(i.body.rotation.z=Math.min(.35,e.deadT*.2),Math.random()<.6&&this.smoke([e.x,e.y+1,e.z],1.5,1710618))}}syncProjectiles(t){let e=new Set;for(let n of this.g.projectiles){let i=this.projViews.get(n);if(!i){if(i=new Wt,n.kind==="grenade"){L(Ee(.11,10),$(2767402,{phong:!0}),0,0,0,i);let a=me(16724016,.5,.9);i.add(a),i.userData.gl=a}else if(n.kind==="knife"){L(k(.05,.02,.4),new we({color:15266047,emissive:4872826,shininess:140}),0,0,0,i);let a=me(13164799,.6,.7);i.add(a)}else{let a=L(le(.08,.1,.6,8),$(6974042),0,0,0,i);a.rotation.x=Math.PI/2;let o=me(16752704,.9,1);o.position.z=-.4,i.add(o),i.userData.flame=o}this.scene.add(i),this.projViews.set(n,i)}e.add(n);let r=i.position.clone();i.position.set(...n.pos),n.kind==="knife"?(i.lookAt(this.camera.position),i.rotateY(Math.PI/2),i.rotateZ(n.spin)):n.kind==="grenade"?(i.rotation.x+=t*9,i.userData.gl.material.opacity=this.time*6%1<.5?1:.2):(r.distanceToSquared(i.position)>1e-6&&i.lookAt(i.position.clone().add(i.position.clone().sub(r))),this.smoke(n.pos,.35,9079434,.8),Math.random()<.7&&this.addP.emit(n.pos,[Ht(-.5,.5),Ht(-.5,.5),Ht(-.5,.5)],Ks(16752704),.4,.15))}for(let[n,i]of this.projViews)e.has(n)||(this.scene.remove(i),this.projViews.delete(n))}sparks(t,e,n=16765056,i=6,r=.12){let a=Ks(n);for(let o=0;o<e;o++)this.addP.emit(t,[Ht(-1,1)*i,Ht(-.3,1.2)*i,Ht(-1,1)*i],a,r*Ht(.6,1.3),Ht(.15,.45),{grav:9,drag:2})}smoke(t,e=.8,n=5592405,i=1.6){this.smokeP.emit([t[0]+Ht(-.1,.1),t[1],t[2]+Ht(-.1,.1)],[Ht(-.3,.3),Ht(.4,1.2),Ht(-.3,.3)],Ks(n),e,i,{drag:1,grow:e*1.2,alpha:.55})}explosion(t,e){let n=e?1:.6,i=me(16756816,6*n,1);i.material.map=Bt.flash(),i.position.set(...t),this.scene.add(i),this.flashes.push({s:i,t:0,T:.35,s0:3*n,s1:9*n});for(let a=0;a<40*n;a++)this.addP.emit(t,[Ht(-1,1)*9,Ht(0,1.4)*8,Ht(-1,1)*9],Ks(Math.random()<.5?16760928:16738848),Ht(.2,.6),Ht(.3,.9),{grav:6,drag:1.5});for(let a=0;a<18*n;a++)this.smokeP.emit([t[0]+Ht(-1,1),t[1]+Ht(0,1),t[2]+Ht(-1,1)],[Ht(-1,1),Ht(1,3),Ht(-1,1)],Ks(2762274),Ht(1.4,2.4),Ht(1.5,2.6),{drag:1.2,grow:1.6,alpha:.7});let r=this.camera.position.distanceTo(new R(...t));this.shake=Math.max(this.shake,Math.min(1,(e?9:5)/(r+1)))}tracer(t,e,n=16769184,i=.02,r=.07){let o=new R(e[0]-t[0],e[1]-t[1],e[2]-t[2]).length();if(o<.1)return;let l=new ne(Wl.tracer(),new ke({color:n,transparent:!0,opacity:.9,blending:Pn,depthWrite:!1}));l.position.set(...t),l.lookAt(e[0],e[1],e[2]),l.scale.set(i,i,o),this.scene.add(l),this.tracers.push({m:l,t:0,T:r})}onEvent(t){let e=this.g;switch(t.k){case"fire":{let n=new R;this.gun.userData.muzzle.getWorldPosition(n),this.tracer([n.x,n.y,n.z],t.to,t.weapon==="smg"?10152191:16769184,t.weapon==="shotgun"?.03:.02),this.gunKick=1,this.flashT=.06,this.aimNdc=[t.nx,t.ny];break}case"impact":this.sparks(t.pos,t.metal?8:5,t.metal?12574975:16765056,4),this.smoke(t.pos,.25,9077880,.7);break;case"hit":this.sparks(t.pos,t.part==="head"?14:8,t.part==="head"?16777215:16756832,4.5,.14),this.smoke(t.pos,.3,3813424,.6);break;case"shieldHit":this.sparks(t.pos,t.broke?30:8,10146047,t.broke?7:4);break;case"explode":this.explosion(t.pos,t.big);break;case"projKill":this.sparks(t.pos,16,16773312,6);break;case"bossHit":this.sparks(t.pos,t.weak?14:6,t.weak?16777215:16760960,5);break;case"bossDown":this.explosion(t.pos,!0);break;case"pickup":this.sparks(t.pos,30,5963674,5,.18),this.buildGun(t.weapon);break;case"special-out":this.buildGun("pistol");break;case"enemyFire":{let n=this.enemyViews.get(t.id),i=new R(...t.from);n&&n.J.muzzle&&n.J.muzzle.getWorldPosition(i);let r=me(16765056,.9,1);r.material.map=Bt.flash(),r.position.copy(i),this.scene.add(r),this.flashes.push({s:r,t:0,T:.06,s0:.7,s1:1.1}),t.lethal&&this.tracer([i.x,i.y,i.z],[this.camera.position.x,this.camera.position.y-.3,this.camera.position.z-.3],16747114,.03,.08);break}case"miss":this.tracer(t.from,t.to,16760960,.02,.06),this.sparks(t.to,4,16765056,3,.08);break;case"hurt":this.shake=1;break;case"area":break}}render(t){let e=this.g;if(!e)return;this.time+=t,this.areaRef!==e.area&&this.buildArea(),this.syncStops();let n=e.p.weapon;n!==this.gunKind&&this.buildGun(n);let i=e.cam;this.camera.fov=i.vfov,this.camera.updateProjectionMatrix(),this.shake*=Math.exp(-6*t);let r=(this.shake+i.shake*.6)*.06,a=0;e.zone.id==="train"&&(a=Math.sin(this.time*7.3)*.012+Math.sin(this.time*13.1)*.006),this.camera.position.set(i.pos[0]+Ht(-r,r),i.pos[1]+Ht(-r,r)+a,i.pos[2]),this.camera.up.set(Math.sin(i.roll+a*.4),Math.cos(i.roll+a*.4),0),this.camera.lookAt(i.look[0],i.look[1],i.look[2]),this.sky.position.copy(this.camera.position),this.sun.position.copy(this.camera.position).add(this.sunDir.clone().multiplyScalar(50)),this.sun.target.position.copy(this.camera.position);let o=this.extras;if(o.desert){let M=22*t;o.desert.material.map.offset.y+=M/14;for(let _ of o.ties)_.material.map.offset.y+=M/3;for(let _ of o.poles.children)_.position.z+=M,_.position.z>this.camera.position.z+20&&(_.position.z-=252)}if(o.rain){let M=o.rain,_=this.camera.position;for(let T=0;T<M.n;T++){let C=M.seeds[T];C[1]-=t*22,C[1]<-2&&(C[1]+=16);let A=_.x+C[0],E=C[1],D=_.z+C[2];M.pos.set([A,E,D,A-.05,E+.7,D],T*6)}M.l.geometry.attributes.position.needsUpdate=!0,Math.random()<t*.12&&(this.lightning=.35),this.lightning=Math.max(0,(this.lightning||0)-t*1.5),this.hemi.intensity=e.zone.hemi[2]*1.6+this.lightning*4}for(let M of this.stopGroups.values())for(let _ of M.userData.anim)_.userData.blink&&(_.userData.blink.material.opacity=this.time%1.4<.2?1:.1),_.userData.fan&&(_.userData.fan.rotation.y+=t*6),_.userData.neon&&(_.userData.neon.material.opacity=.3+(Math.random()<.02?-.25:.05*Math.sin(this.time*20))),_.userData.barrel&&(_.visible=_.userData.barrel.alive);this.syncEnemies(t),this.syncBoss(t),this.syncProjectiles(t);let l=e.p,c=this.gun,h=l.up,u=this.settings.leftHanded?-1:1;this.gunKick=(this.gunKick||0)*Math.exp(-18*t);let f=this.aimNdc||[0,.08],d=l.up<=0&&l.reloadT>0?Math.sin(Math.min(1,l.reloadT/.32)*Math.PI):0,g=e.phase==="move"||e.phase==="intro",x=new R(.15*u,-.2-(1-h)*.2-(g?.05:0),-.44);c.position.copy(x),c.position.z+=this.gunKick*.06,c.position.y+=g?Math.abs(Math.sin(this.time*11))*.015:0;let m=Math.tan(i.vfov*Math.PI/360),p=new R(f[0]*m*this.camera.aspect*12,f[1]*m*12,-12);c.lookAt(g?new R(x.x*.4,x.y+.5,-10):p),c.rotateX(this.gunKick*.35+d*.9),c.rotateZ(d*.5*u),c.visible=e.phase!=="areaClear"&&!this.demo,this.flashT=Math.max(0,(this.flashT||0)-t),c.userData.fl.material.opacity=this.flashT>0?1:0,c.userData.fl.material.rotation=Math.random()*6,this.flashLight.intensity=this.flashT>0?2.2:0;for(let M of this.tracers)M.t+=t,M.m.material.opacity=.9*(1-M.t/M.T),M.t>=M.T&&(this.scene.remove(M.m),M.m.material.dispose());this.tracers=this.tracers.filter(M=>M.t<M.T);for(let M of this.flashes){M.t+=t;let _=M.t/M.T;M.s.scale.setScalar(M.s0+(M.s1-M.s0)*_),M.s.material.opacity=1-_,_>=1&&(this.scene.remove(M.s),M.s.material.dispose())}this.flashes=this.flashes.filter(M=>M.t<M.T),this.addP.update(t),this.smokeP.update(t),this.renderer.render(this.scene,this.camera)}toScreen(t){let e=new R(t[0],t[1],t[2]).project(this.camera);return e.z>1?null:{x:(e.x+1)/2*this.W,y:(1-e.y)/2*this.H,behind:!1}}},Wl={plane(s,t,e){return new an(s,t).rotateX(e?Math.PI/2:-Math.PI/2)},tracer(){return this._t||(this._t=new Wn(1,1,1).translate(0,0,.5))}};var _e=(s,t=900)=>`italic ${t} ${s}px "Roboto Condensed", "Arial Narrow", sans-serif`,js=Math.PI*2,Pa=class{constructor(t,e,n){this.cv=t,this.ctx=t.getContext("2d"),this.view=e,this.settings=n,this.pops=[],this.marks=[],this.banners=[],this.vig=0,this.flashMsg=null,this.t=0,this.reloadBlink=0,this.v3=new R}resize(t,e,n){this.W=t,this.H=e,this.dpr=n,this.cv.width=Math.round(t*n),this.cv.height=Math.round(e*n),this.u=Math.min(t,e*.6)/100}setGame(t){this.g=t,this.pops=[],this.marks=[],this.banners=[],this.vig=0,this.bossShown=0}banner(t,e,n=1.6,i="#ffd34a"){this.banners.push({text:t,sub:e,t:0,T:n,color:i})}screen(t){let e=this.view.camera,n=this.v3.set(t[0],t[1],t[2]).applyMatrix4(e.matrixWorldInverse),i=n.z>-.05;n.applyMatrix4(e.projectionMatrix);let r=n.x,a=n.y;i&&(r=-r*1e3,a=-1);let o=!i&&Math.abs(r)<.92&&Math.abs(a)<.86;return{x:(r+1)/2*this.W,y:(1-a)/2*this.H,on:o,nx:r,ny:a}}onEvent(t){let e=this.g,n=this.u;switch(t.k){case"score":{let i=this.screen(t.pos);i.on&&this.pops.push({x:i.x,y:i.y,text:"+"+t.n,t:0,T:.9,c:e.mult()>1?"#7af0ff":"#ffffff",size:4.2});break}case"hit":if(t.part==="head"&&t.kill){let i=this.screen(t.pos);i.on&&this.pops.push({x:i.x,y:i.y-n*11,text:"HEADSHOT",t:0,T:.9,c:"#ffd34a",size:4.6})}this.markHit(t.kill);break;case"bossHit":this.markHit(!1,t.weak);break;case"shieldHit":this.markHit(!1,!1,!0);break;case"projKill":{let i=this.screen(t.pos);i.on&&this.pops.push({x:i.x,y:i.y,text:"SHOT DOWN",t:0,T:.8,c:"#9affc8",size:4}),this.markHit(!1);break}case"pickup":this.banner(Tn[t.weapon].name.toUpperCase(),"picked up",1.4,"#5aff9a");break;case"special-out":this.flash("BACK TO PISTOL","#bbbbbb");break;case"escape":this.flash("COURIER GOT AWAY","#ff9a5a");break;case"hurt":this.vig=1;break;case"timeout":this.vig=1,this.banner("TIME UP","-1 life, +15 seconds",1.6,"#ff5a4a");break;case"comboLost":this.flash("COMBO x"+t.n+" LOST","#ff9a5a");break;case"dry":this.reloadBlink=1.2;break;case"arrive":t.boss||this.banner("ACTION!",null,.9,"#ffffff");break;case"clear":this.banner(t.boss?"BOSS DOWN":"CLEAR","time bonus "+t.timeBonus+(t.noDamage?"   no damage "+t.noDamage:""),1.5,"#5aff9a");break;case"area":{let i=Ye[t.index];this.banner(i.name.toUpperCase(),(e.mode==="endless"?"LOOP "+(e.loop+1)+" \xB7 ":"AREA "+(t.index+1)+" \xB7 ")+i.time.toUpperCase(),2.6,"#ffd34a");break}case"bossIntro":this.bossShown=.001;break;case"continue":this.vig=0;break}}flash(t,e){this.flashMsg={text:t,color:e,t:0}}markHit(t,e,n){let i=this.lastTap;i&&this.marks.push({x:i[0],y:i[1],t:0,kill:t,weak:e,shield:n})}tap(t,e){this.lastTap=[t,e]}draw(t){let e=this.g,n=this.ctx,i=this.u,r=this.W,a=this.H;if(this.t+=t,n.setTransform(this.dpr,0,0,this.dpr,0,0),n.clearRect(0,0,r,a),!e)return;let o=e.p,l=this.settings.leftHanded,c=e.phase!=="areaClear"&&e.phase!=="win",h=1-o.up;if(h>.05&&c){let b=n.createLinearGradient(0,a*.55,0,a);b.addColorStop(0,"rgba(0,0,0,0)"),b.addColorStop(1,`rgba(0,10,20,${.55*h})`),n.fillStyle=b,n.fillRect(0,0,r,a)}this.vig=Math.max(0,this.vig-t*1.4);let u=o.lives===1?.25+.15*Math.sin(this.t*5):0,f=Math.max(this.vig,u);if(f>0){let b=n.createRadialGradient(r/2,a/2,Math.min(r,a)*.3,r/2,a/2,Math.max(r,a)*.75);b.addColorStop(0,"rgba(200,0,0,0)"),b.addColorStop(1,`rgba(200,0,0,${.75*f})`),n.fillStyle=b,n.fillRect(0,0,r,a)}if(!c){this.drawBanners(t);return}for(let b of e.threats())this.threat(b);for(let b of this.marks){b.t+=t;let V=1-b.t/.25;if(V<=0)continue;n.strokeStyle=b.shield?`rgba(150,210,255,${V})`:b.kill?`rgba(255,70,60,${V})`:b.weak?`rgba(255,230,90,${V})`:`rgba(255,255,255,${V})`,n.lineWidth=i*(b.kill?.9:.6);let q=i*1.6,P=i*(b.kill?4.4:3.4);n.beginPath();for(let[W,B]of[[1,1],[1,-1],[-1,1],[-1,-1]])n.moveTo(b.x+W*q,b.y+B*q),n.lineTo(b.x+W*P,b.y+B*P);n.stroke()}this.marks=this.marks.filter(b=>b.t<.25);for(let b of this.pops){b.t+=t;let V=b.t/b.T;n.globalAlpha=Math.min(1,(1-V)*2),n.font=_e(i*b.size),n.textAlign="center",this.outline(b.text,b.x,b.y-V*i*8,b.c)}n.globalAlpha=1,this.pops=this.pops.filter(b=>b.t<b.T);let d=Math.max(i*3,(this.safeTop||0)+i*2);n.textAlign="left",n.font=_e(i*3.2,700),this.outline("SCORE",i*3,d+i*2.6,"#ffd34a"),n.font=_e(i*5.6),this.outline(String(e.score).padStart(7,"0"),i*3,d+i*8,"#ffffff");let g=e.mult();g>1&&(n.font=_e(i*4.4),this.outline("x"+g,i*3,d+i*13.5,"#7af0ff"),n.font=_e(i*2.6,700),this.outline(e.combo+" hit combo",i*11,d+i*13.2,"#7af0ff"));let x=e.phase==="fight"||e.phase==="boss"||e.phase==="clear"||e.phase==="bossIntro"||e.phase==="over";if(x){let b=Math.max(0,e.timer),V=b<6&&e.phase!=="clear";n.textAlign="center",n.font=_e(i*3,700),this.outline("TIME",r/2,d+i*2.6,V?"#ff5a4a":"#ffd34a");let q=V?1+.12*Math.max(0,Math.sin(this.t*12)):1;n.font=_e(i*9*q),this.outline(b.toFixed(b<10?1:0),r/2,d+i*11,V?"#ff5a4a":"#ffffff")}n.textAlign="right",n.font=_e(i*3.2,700),this.outline("LIFE",r-i*3,d+i*2.6,"#ffd34a");for(let b=0;b<o.maxLives;b++){let V=r-i*4.6-b%5*i*5,q=d+i*6.4+Math.floor(b/5)*i*5;this.badge(V,q,i*1.9,b<o.lives,o.inv>0&&b===o.lives)}if(e.area){let b=e.area.stops.length,V=i*3.2,q=i*1.2,P=r/2-(b*V+(b-1)*q)/2,W=d+(x?i*14.5:i*4);for(let B=0;B<b;B++){let J=B<e.stopIdx||B===e.stopIdx&&(e.phase==="clear"||e.phase==="move"),Y=B===e.stopIdx;n.fillStyle=J?"#ffd34a":Y?"#ffffff":"rgba(255,255,255,0.25)",e.area.stops[B].boss?(n.beginPath(),n.arc(P+B*(V+q)+V/2,W+i*.5,i*1.05,0,js),n.fill()):n.fillRect(P+B*(V+q),W,V,i*1)}}let m=e.boss;if(m&&(e.phase==="boss"||e.phase==="bossIntro"||e.phase==="over")){let b=r-i*12,V=i*6,q=d+i*19;n.fillStyle="rgba(0,0,0,0.55)",n.fillRect(V-i*.5,q-i*.5,b+i,i*3);let P=Math.max(0,m.hp/m.maxHp),W=n.createLinearGradient(V,0,V+b,0);W.addColorStop(0,"#ff2a4a"),W.addColorStop(1,"#ff9a3a"),n.fillStyle=W,n.fillRect(V,q,b*P,i*2),n.fillStyle="rgba(255,255,255,0.5)",n.fillRect(V+b*.5-i*.15,q,i*.3,i*2),n.textAlign="left",n.font=_e(i*3,900),this.outline(m.name,V,q+i*5.6,"#ffffff")}let p=Tn[o.weapon],M=a-Math.max(i*4,(this.safeBottom||0)+i*3),_=l?i*4:r-i*4,T=l?1:-1,C=p.mag>12?15:p.mag,A=Math.ceil(p.mag/C),E=p.mag>12?i*1.25:i*2.2,D=p.mag>12?i*3.6:i*5.6;for(let b=0;b<p.mag;b++){let V=Math.floor(b/C),q=b%C,P=_+T*q*(E+i*.5)-(l?0:E),W=M-D-V*(D+i);n.fillStyle=b<o.ammo?o.weapon==="pistol"?"#ffd34a":o.weapon==="smg"?"#5ad8ff":o.weapon==="shotgun"?"#ff9a3a":"#ff5aa8":"rgba(255,255,255,0.18)",n.beginPath(),n.roundRect?n.roundRect(P,W,E,D,E/2):n.rect(P,W,E,D),n.fill()}n.textAlign=l?"left":"right",n.font=_e(i*3.4,900);let Z=p.name.toUpperCase()+(o.weapon!=="pistol"?"  +"+o.reserve:"");this.outline(Z,_,M-D-(A-1)*(D+i)-i*1.6,"#ffffff"),this.reloadBlink=Math.max(0,this.reloadBlink-t);let v=e.phase==="fight"||e.phase==="boss";if(n.textAlign="center",v&&o.ammo===0&&o.up>.5?Math.sin(this.t*14)>-.2&&(n.font=_e(i*8),this.outline("RELOAD!",r/2,a*.62,"#ff5a4a"),n.font=_e(i*3.4,700),this.outline(this.settings.control==="hold"?"lift your finger to duck":"swipe down to duck",r/2,a*.62+i*5,"#ffffff")):v&&h>.7&&(n.font=_e(i*5),this.outline(o.reloadT>0?"RELOADING":"IN COVER",r/2,M-i*2,o.reloadT>0?"#ffd34a":"#9ad0ff"),o.reloadT>0&&(n.fillStyle="rgba(255,255,255,0.2)",n.fillRect(r/2-i*12,M+i*.5,i*24,i*1),n.fillStyle="#ffd34a",n.fillRect(r/2-i*12,M+i*.5,i*24*Math.min(1,o.reloadT/.32),i*1))),this.flashMsg){let b=this.flashMsg;b.t+=t,n.globalAlpha=Math.max(0,Math.min(1,(1.3-b.t)*3)),n.font=_e(i*4.2),this.outline(b.text,r/2,a*.36,b.color),n.globalAlpha=1,b.t>1.3&&(this.flashMsg=null)}if(this.bossShown&&m){this.bossShown+=t;let b=this.bossShown;b>2.8&&(this.bossShown=0);let V=Math.min(1,b*3,(2.8-b)*3);n.globalAlpha=V,n.fillStyle="rgba(10,0,6,0.7)",n.fillRect(0,a*.4,r,i*20),n.fillStyle="#ff2a4a",n.fillRect(0,a*.4,r,i*.6),n.fillRect(0,a*.4+i*19.4,r,i*.6),n.font=_e(i*3.2,700),this.outline("WARNING",r/2,a*.4+i*5,"#ff5a4a"),n.font=_e(i*9+(1-Math.min(1,b*2))*i*4),this.outline(m.name,r/2,a*.4+i*13.5,"#ffffff"),n.font=_e(i*3,700),this.outline(m.title,r/2,a*.4+i*17.5,"#ffd34a"),n.globalAlpha=1}this.drawBanners(t)}drawBanners(t){let e=this.ctx,n=this.u,i=this.W,r=this.H,a=this.banners[0];if(!a)return;a.t+=t;let o=Math.min(1,a.t*5,(a.T-a.t)*4);e.globalAlpha=Math.max(0,o);let l=1+Math.max(0,.25-a.t)*1.6;e.textAlign="center",e.font=_e(n*9*l),this.outline(a.text,i/2,r*.3,a.color),a.sub&&(e.font=_e(n*3.4,700),this.outline(a.sub,i/2,r*.3+n*5.5,"#ffffff")),e.globalAlpha=1,a.t>=a.T&&this.banners.shift()}threat(t){let e=this.ctx,n=this.u,i=this.screen(t.pos),r=Math.max(0,Math.min(1,t.left/t.total)),a=t.left<.35,o=t.kind==="melee"?"255,150,40":"255,40,40";if(i.on){let l=n*(3+9*r);e.lineWidth=n*(a?1.1:.7),e.strokeStyle=`rgba(${o},${a?.6+.4*Math.sin(this.t*40):.95})`,e.beginPath(),e.arc(i.x,i.y,l,0,js),e.stroke(),e.lineWidth=n*.45,e.beginPath(),e.arc(i.x,i.y,n*2.4,-Math.PI/2,-Math.PI/2+js*r),e.stroke(),t.kind==="grenade"||t.kind==="rocket"||t.kind==="knife"||t.kind==="missile"?(e.font=_e(n*2.6,900),e.textAlign="center",this.outline("SHOOT",i.x,i.y-l-n,`rgb(${o})`)):t.kind==="melee"||t.kind==="laser"?(e.font=_e(n*2.6,900),e.textAlign="center",this.outline("DUCK",i.x,i.y-l-n,`rgb(${o})`)):(e.fillStyle=`rgba(${o},0.9)`,e.beginPath(),e.arc(i.x,i.y,n*.6,0,js),e.fill())}else{let l=i.nx,c=i.ny,h=Math.max(Math.abs(l)/.88,Math.abs(c)/.8,1e-6);l/=h,c/=h;let u=(l+1)/2*this.W,f=(1-c)/2*this.H,d=Math.atan2(-c,l);e.save(),e.translate(u,f),e.rotate(d),e.fillStyle=`rgba(${o},${.6+.4*Math.sin(this.t*20)})`,e.beginPath(),e.moveTo(n*3.4,0),e.lineTo(-n*2,-n*2.6),e.lineTo(-n*2,n*2.6),e.closePath(),e.fill(),e.restore()}}badge(t,e,n,i,r){let a=this.ctx;a.beginPath();for(let o=0;o<6;o++){let l=o/6*js+Math.PI/6;a.lineTo(t+Math.cos(l)*n,e+Math.sin(l)*n)}a.closePath(),a.fillStyle=i?"#ffd34a":r&&Math.sin(this.t*20)>0?"#ff5a4a":"rgba(255,255,255,0.15)",a.fill(),a.lineWidth=n*.25,a.strokeStyle="rgba(0,0,0,0.7)",a.stroke()}outline(t,e,n,i){let r=this.ctx;r.lineJoin="round",r.lineWidth=this.u*.9,r.strokeStyle="rgba(0,0,0,0.85)",r.strokeText(t,e,n),r.fillStyle=i,r.fillText(t,e,n)}};var Ia=class{constructor(t,e,{onTap:n}={}){this.el=t,this.settings=e,this.onTap=n,this.ptrs=new Map,this.pending=[],this.swipeDown=!1,this.duckBtn=!1,this.enabled=!0;let i={passive:!1};t.addEventListener("pointerdown",r=>this.down(r),i),t.addEventListener("pointermove",r=>this.move(r),i);for(let r of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(r,a=>this.up(a),i);t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("keydown",r=>{r.code==="Space"&&(this.duckBtn=!0)}),window.addEventListener("keyup",r=>{r.code==="Space"&&(this.duckBtn=!1)})}ndc(t){let e=this.el.getBoundingClientRect();return[(t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height*2-1),t.clientX-e.left,t.clientY-e.top]}down(t){if(t.preventDefault(),!this.enabled)return;try{this.el.setPointerCapture(t.pointerId)}catch{}let e=this.ndc(t);this.ptrs.set(t.pointerId,{x:e[0],y:e[1],px:e[2],py:e[3],sx:e[3],t:performance.now(),id:t.pointerId}),this.swipeDown=!1,this.pending.push({x:e[0],y:e[1],px:e[2],py:e[3],age:0,id:t.pointerId})}move(t){let e=this.ptrs.get(t.pointerId);if(!e)return;t.preventDefault();let n=this.ndc(t);e.x=n[0],e.y=n[1],e.px=n[2],e.py=n[3];let i=n[3]-e.sx,r=this.el.clientHeight||800;this.settings.control==="tap"&&i>r*.07&&performance.now()-e.t<450&&(this.swipeDown=!0,this.pending=this.pending.filter(a=>a.id!==t.pointerId),this.ptrs.delete(t.pointerId))}up(t){this.ptrs.delete(t.pointerId)}clear(){this.ptrs.clear(),this.pending=[],this.swipeDown=!1,this.duckBtn=!1}read(t,e){let n=this.settings.control!=="tap",i;n?i=this.ptrs.size>0&&!this.duckBtn:i=!this.swipeDown&&!this.duckBtn;let r=[];for(let o of this.pending)o.age+=t;if(e){for(let o of this.pending)r.push([o.x,o.y]),this.onTap&&this.onTap(o.px,o.py);this.pending=[]}else this.pending=this.pending.filter(o=>o.age<.4);let a=null;if(this.ptrs.size){let o=[...this.ptrs.values()].pop();a=[o.x,o.y],this.onTap&&r.length===0&&e&&this.onTap(o.px,o.py,!0)}return{up:i,shots:r,hold:a}}};var La=class{constructor(t){this.settings=t,this.ctx=null,this.musicOn=!1,this.zone=0,this.last={}}unlock(){if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t;let e=this.ctx;this.master=e.createGain(),this.master.connect(e.destination),this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=4,this.comp.connect(this.master),this.sfx=e.createGain(),this.sfx.connect(this.comp),this.mus=e.createGain(),this.mus.connect(this.comp),this.verb=e.createConvolver(),this.verb.buffer=this.impulse(1.1,2.6),this.verbGain=e.createGain(),this.verbGain.gain.value=.22,this.verb.connect(this.verbGain),this.verbGain.connect(this.sfx);let n=e.sampleRate*1.5,i=e.createBuffer(1,n,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;this.noise=i,this.setVolumes()}this.ctx.state==="suspended"&&this.ctx.resume()}impulse(t,e){let n=this.ctx,i=Math.floor(n.sampleRate*t),r=n.createBuffer(2,i,n.sampleRate);for(let a=0;a<2;a++){let o=r.getChannelData(a);for(let l=0;l<i;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/i,e)}return r}setVolumes(){this.ctx&&(this.sfx.gain.value=this.settings.sound,this.mus.gain.value=this.settings.music*.5)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}nz(t,e,{f:n=2e3,q:i=.8,type:r="lowpass",g:a=.5,a:o=.002,f2:l,verb:c=0,out:h}={}){let u=this.ctx,f=u.createBufferSource();f.buffer=this.noise,f.playbackRate.value=.7+Math.random()*.6;let d=u.createBiquadFilter();d.type=r,d.frequency.setValueAtTime(n,t),l&&d.frequency.exponentialRampToValueAtTime(l,t+e),d.Q.value=i;let g=u.createGain();if(g.gain.setValueAtTime(1e-4,t),g.gain.exponentialRampToValueAtTime(a,t+o),g.gain.exponentialRampToValueAtTime(1e-4,t+e),f.connect(d),d.connect(g),g.connect(h||this.sfx),c){let x=u.createGain();x.gain.value=c,g.connect(x),x.connect(this.verb)}f.start(t,Math.random()*.5,e+.05)}tone(t,e,{f:n=440,f2:i,type:r="sine",g:a=.3,a:o=.004,out:l,verb:c=0}={}){let h=this.ctx,u=h.createOscillator();u.type=r,u.frequency.setValueAtTime(n,t),i&&u.frequency.exponentialRampToValueAtTime(i,t+e);let f=h.createGain();if(f.gain.setValueAtTime(1e-4,t),f.gain.exponentialRampToValueAtTime(a,t+o),f.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(f),f.connect(l||this.sfx),c){let d=this.ctx.createGain();d.gain.value=c,f.connect(d),d.connect(this.verb)}u.start(t),u.stop(t+e+.05)}play(t,e={}){if(!this.ctx||this.ctx.state!=="running")return;let n=this.ctx.currentTime,i={enemyFire:.03,impact:.03,hit:.02,miss:.05,score:.05}[t]||0;if(i&&this.last[t]&&n-this.last[t]<i)return;this.last[t]=n;let r=n+.005;switch(t){case"pistol":this.nz(r,.18,{f:3800,f2:500,g:.9,verb:1}),this.tone(r,.12,{f:160,f2:45,type:"triangle",g:.9}),this.nz(r,.03,{f:7e3,type:"highpass",g:.5});break;case"smg":this.nz(r,.09,{f:4200,f2:700,g:.65,verb:.5}),this.tone(r,.07,{f:190,f2:60,type:"triangle",g:.55});break;case"shotgun":this.nz(r,.42,{f:2600,f2:220,g:1,verb:1.2}),this.tone(r,.25,{f:110,f2:32,type:"triangle",g:1}),this.nz(r+.32,.06,{f:1800,type:"bandpass",q:4,g:.35}),this.nz(r+.42,.06,{f:1400,type:"bandpass",q:4,g:.35});break;case"magnum":this.nz(r,.5,{f:3200,f2:260,g:1,verb:1.6}),this.tone(r,.3,{f:120,f2:30,type:"sawtooth",g:.6}),this.tone(r,.2,{f:2400,f2:1800,type:"sine",g:.08});break;case"dry":this.nz(r,.03,{f:3e3,type:"bandpass",q:6,g:.5}),this.tone(r,.04,{f:1200,type:"square",g:.06});break;case"reload":this.nz(r,.05,{f:2500,type:"bandpass",q:5,g:.5}),this.nz(r+.12,.06,{f:1600,type:"bandpass",q:5,g:.6}),this.tone(r+.12,.05,{f:600,type:"square",g:.05});break;case"duck":this.nz(r,.12,{f:900,f2:300,type:"bandpass",q:1,g:.18});break;case"enemyFire":{let a=e.dist||15,o=Math.min(.5,5/(a+4));this.nz(r,.16,{f:1600,f2:300,g:o,verb:.8}),this.tone(r,.08,{f:120,f2:50,type:"triangle",g:o*.6});break}case"lethalShot":this.nz(r,.2,{f:2600,f2:400,g:.8,verb:1}),this.tone(r,.1,{f:140,f2:50,type:"triangle",g:.7});break;case"aim":this.tone(r,.09,{f:1760,type:"square",g:.09}),this.tone(r+.1,.09,{f:1760,type:"square",g:.09});break;case"miss":this.nz(r,.08,{f:3500,f2:1200,type:"bandpass",q:3,g:.22});break;case"impact":this.nz(r,.06,{f:e.metal?5200:2200,type:"bandpass",q:e.metal?6:2,g:.25}),e.metal&&this.tone(r,.12,{f:2800+Math.random()*1200,type:"sine",g:.05});break;case"hit":this.nz(r,.08,{f:900,f2:200,g:.55}),this.tone(r,.07,{f:220,f2:90,type:"sine",g:.35});break;case"head":this.tone(r,.18,{f:1900,f2:2400,type:"triangle",g:.18}),this.nz(r,.08,{f:1200,f2:300,g:.5});break;case"kill":this.tone(r,.25,{f:180,f2:60,type:"sine",g:.4});break;case"shield":this.nz(r,.1,{f:4e3,type:"bandpass",q:8,g:.35}),this.tone(r,.2,{f:900,f2:700,type:"triangle",g:.12});break;case"shieldBreak":this.nz(r,.5,{f:6e3,f2:1500,type:"highpass",g:.5,verb:.6});break;case"explode":this.nz(r,1.3,{f:900,f2:60,g:1,a:.005,verb:1.4}),this.tone(r,.7,{f:70,f2:25,type:"sine",g:1}),this.nz(r,.2,{f:4e3,f2:800,g:.5});break;case"throw":this.nz(r,.25,{f:600,f2:1800,type:"bandpass",q:2,g:.2});break;case"rocket":this.nz(r,.9,{f:1500,f2:3500,type:"bandpass",q:1.2,g:.45,verb:.5}),this.tone(r,.6,{f:220,f2:660,type:"sawtooth",g:.05});break;case"knives":for(let a=0;a<4;a++)this.nz(r+a*.04,.18,{f:5e3,f2:2e3,type:"bandpass",q:6,g:.25});break;case"dash":this.nz(r,.3,{f:400,f2:3e3,type:"bandpass",q:1.5,g:.35});break;case"hurt":this.tone(r,.35,{f:160,f2:50,type:"sawtooth",g:.5}),this.nz(r,.25,{f:1200,f2:100,g:.9}),this.tone(r,.6,{f:3200,f2:3e3,type:"sine",g:.05});break;case"pickup":[523,659,784,1047].forEach((a,o)=>this.tone(r+o*.06,.18,{f:a,type:"square",g:.08}));break;case"combo":this.tone(r,.08,{f:880+(e.n||0)*110,type:"triangle",g:.1});break;case"clear":[392,523,659,784].forEach((a,o)=>this.tone(r+o*.09,.3,{f:a,type:"square",g:.07,verb:.3}));break;case"timeout":this.tone(r,.5,{f:220,type:"square",g:.15}),this.tone(r+.25,.6,{f:165,type:"square",g:.15});break;case"action":this.tone(r,.12,{f:660,type:"square",g:.08}),this.tone(r+.12,.25,{f:990,type:"square",g:.08});break;case"warning":for(let a=0;a<3;a++)this.tone(r+a*.5,.35,{f:440,f2:660,type:"sawtooth",g:.12});this.tone(r,1.6,{f:55,type:"sawtooth",g:.2});break;case"bossDown":this.nz(r,2.2,{f:700,f2:40,g:1,verb:2}),this.tone(r,1.4,{f:60,f2:20,type:"sine",g:1});break;case"stagger":this.tone(r,.3,{f:300,f2:120,type:"square",g:.12});break;case"click":this.tone(r,.04,{f:1400,type:"square",g:.05});break;case"win":[523,659,784,1047,784,1047,1319].forEach((a,o)=>this.tone(r+o*.13,.4,{f:a,type:"square",g:.07,verb:.4}));break;case"over":[392,330,262,196].forEach((a,o)=>this.tone(r+o*.22,.5,{f:a,type:"triangle",g:.15}));break}}startMusic(t){if(!this.ctx||(this.zone=t,this.musicOn))return;this.musicOn=!0,this.step=0,this.nextT=this.ctx.currentTime+.1;let e=()=>{this.musicOn&&(this.schedule(),this.timer=setTimeout(e,50))};e()}stopMusic(){this.musicOn=!1,clearTimeout(this.timer)}schedule(){let t=this.ctx;if(t.state!=="running"){this.nextT=t.currentTime+.05;return}let e=_u[this.zone%_u.length],n=60/e.bpm/4,i=this.mus;for(;this.nextT<t.currentTime+.15;){let r=this.step%64,a=Math.floor(r/16),o=this.nextT,l=e.prog[a];e.kick[r%16]==="x"&&this.tone(o,.25,{f:140,f2:40,type:"sine",g:.9,out:i}),e.snare[r%16]==="x"&&(this.nz(o,.18,{f:2600,f2:900,g:.45,out:i}),this.tone(o,.08,{f:220,f2:150,type:"triangle",g:.25,out:i})),e.hat[r%16]==="x"&&this.nz(o,.04,{f:8e3,type:"highpass",g:.15,out:i});let c=e.bass[r%16];if(c!=="."){let u=55*Math.pow(2,(l+(c==="o"?12:0))/12);this.tone(o,n*1.8,{f:u,type:"sawtooth",g:.22,out:i}),this.tone(o,n*1.8,{f:u/2,type:"square",g:.12,out:i})}let h=e.arp[r%16];if(h!=="."){let u=[0,3,7,10,12][+h],f=220*Math.pow(2,(l+u)/12);this.tone(o,n*1.4,{f,type:"square",g:.035,out:i})}this.step++,this.nextT+=n}}},_u=[{bpm:128,prog:[0,0,8,10],kick:"x...x...x...x...",snare:"....x.......x...",hat:"..x...x...x...xx",bass:"x.xox.x.x.xox.xo",arp:"0.2.3.2.0.2.4.2."},{bpm:140,prog:[0,5,3,7],kick:"x..x..x.x..x..x.",snare:"....x.......x..x",hat:"xxxxxxxxxxxxxxxx",bass:"xx.xx.x.xx.xx.xo",arp:"0..2..3.4..3..2."},{bpm:122,prog:[0,8,5,7],kick:"x.......x.......",snare:"....x.......x...",hat:"..x...x...x...x.",bass:"x...o...x..xo...",arp:"0.3.2.3.0.3.4.3."},{bpm:150,prog:[0,10,8,7],kick:"x...x...x...x.x.",snare:"....x.......x...",hat:"x.xxx.xxx.xxx.xx",bass:"xoxoxoxoxoxoxoxo",arp:"0234023402340432"}];var gi=typeof window<"u"?window.HardCoverNative:null,ir={get(s){try{let t=gi?gi.load(s):localStorage.getItem("hardcover."+s);return t?JSON.parse(t):null}catch{return null}},set(s,t){try{let e=JSON.stringify(t);gi?gi.save(s,e):localStorage.setItem("hardcover."+s,e)}catch{}}},Xe=Object.assign({},tc,ir.get("settings")||{}),Ke=Object.assign({mission:0,endless:0,area:[0,0,0,0],cleared:[!1,!1,!1,!1],missionWon:!1},ir.get("best")||{}),Fi=s=>{if(Xe.vibration)try{gi&&gi.vibrate?gi.vibrate(s):navigator.vibrate&&navigator.vibrate(s)}catch{}},Ln=s=>document.querySelector(s),ox=Ln("#gl"),lx=Ln("#hud"),cx=Ln("#touch"),ql=Ln("#ui"),wn=new Ca(ox,Xe),In=new Pa(lx,wn,Xe),Rt=new La(Xe),je=new Ia(cx,Xe,{onTap:(s,t)=>In.tap(s,t)}),xt=null,Ie="title",bs=!1,Bi=0,Qs=0,Oe=null,zi=0;function hx(){let s=Ln("#safe"),t=getComputedStyle(s);return{top:parseFloat(t.paddingTop)||0,bottom:parseFloat(t.paddingBottom)||0}}function vu(){let s=window.innerWidth,t=window.innerHeight,e=Math.min(window.devicePixelRatio||1,2);wn.resize(s,t),In.resize(s,t,e);let n=hx();In.safeTop=n.top,In.safeBottom=n.bottom,xt&&xt.setAspect(s/t),Oe&&Oe.setAspect(s/t)}window.addEventListener("resize",vu);var Le=(s,t,e="")=>`<button class="btn ${e}" data-a="${s}">${t}</button>`;function dn(s,t){Ie=s,ql.innerHTML=t?`<div class="panel ${s}">${t}</div>`:"",ql.style.pointerEvents=t?"auto":"none",document.body.classList.toggle("playing",s==="play"),Ln("#pauseBtn").style.display=s==="play"?"block":"none",Ln("#duckBtn").style.display=s==="play"&&Xe.control==="tap"?"block":"none",document.body.classList.toggle("lefty",!!Xe.leftHanded)}ql.addEventListener("click",s=>{let t=s.target.closest("[data-a]");t&&(Rt.unlock(),Rt.play("click"),Na(t.dataset.a,t))});function er(){bs=!1,xt=null,je.enabled=!1,mx();let s=Ke.mission?`<div class="best">Best mission <b>${Ke.mission.toLocaleString()}</b></div>`:"",t=Ke.endless?`<div class="best">Best endless <b>${Ke.endless.toLocaleString()}</b></div>`:"";dn("title",`<div class="logo"><span>HARD</span><span>COVER</span></div>
    <div class="tag">Agent Rook vs the Velvet Syndicate</div>
    ${Le("mission","Mission","big gold")}${Le("areas","Pick an Area")}${Le("endless","Endless")}
    <div class="row">${Le("how","How to Play","small")}${Le("settings","Settings","small")}</div>
    ${s}${t}<div class="ver">v${"1.0"} \xB7 ${yi[Xe.difficulty]?Xe.difficulty:"normal"} difficulty</div>`)}function ux(){dn("areas","<h2>Pick an Area</h2>"+Ye.map((s,t)=>`<button class="area" data-a="area:${t}" style="--c1:${s.sky[0]};--c2:${s.sky[s.sky.length-1]}">
    <div class="an">AREA ${t+1} \xB7 ${s.time.toUpperCase()}</div><div class="am">${s.name}</div><div class="ab">${s.blurb}</div>
    <div class="as">${Ke.cleared[t]?"Cleared \xB7 ":""}Best ${Ke.area[t].toLocaleString()}</div></button>`).join("")+Le("title","Back","small"))}function yu(){let s=Xe.control==="hold";dn("how",`<h2>How to Play</h2><div class="howto">
    <p><b>Shoot:</b> tap an enemy. ${s?"Keep your finger down to stay up, and holding fires again.":"Tap anywhere to pop up and shoot."}</p>
    <p><b>Duck:</b> ${s?"lift your finger. You hide behind cover.":"swipe down, or hold the Duck button."} Nothing can hit you while you hide.</p>
    <p><b>Reload:</b> duck. Your gun reloads by itself behind cover.</p>
    <p><b class="red">Red rings</b> mean that shot will hit you. Shoot the enemy first or duck before the ring closes. Grenades, rockets and knives can be shot out of the air.</p>
    <p><b>Timer:</b> clear each stop before the clock runs out, or you lose a life.</p>
    <p><b class="green">Green couriers</b> run past carrying a better gun. Shoot one to grab it.</p>
    <p><b>Combo:</b> hits in a row raise your score multiplier up to x5. A miss resets it. Barrels explode.</p>
    <p>Each area has 5 stops and a boss. Stops and enemy waves are shuffled every run.</p></div>`+Le("back","Got it","gold"))}var qn=(s,t,e)=>`<div class="opt"><span>${t}</span><div class="seg">${e.map(([n,i])=>`<button data-a="set:${s}:${n}" class="${String(Xe[s])===String(n)?"on":""}">${i}</button>`).join("")}</div></div>`;function Xl(){dn("settings",`<h2>Settings</h2>
    ${qn("control","Controls",[["hold","Hold to stand"],["tap","Tap + swipe"]])}
    ${qn("difficulty","Difficulty",[["easy","Easy"],["normal","Normal"],["hard","Hard"]])}
    ${qn("aimAssist","Aim help",[["off","Off"],["normal","Some"],["strong","Lots"]])}
    ${qn("holdFire","Hold fires pistol",[["true","On"],["false","Off"]])}
    ${qn("sound","Sound",[["0","Off"],["0.5","Low"],["0.9","High"]])}
    ${qn("music","Music",[["0","Off"],["0.3","Low"],["0.55","High"]])}
    ${qn("vibration","Vibration",[["true","On"],["false","Off"]])}
    ${qn("quality","Graphics",[["low","Fast"],["medium","Medium"],["high","Sharp"]])}
    ${qn("leftHanded","Left handed",[["false","No"],["true","Yes"]])}
    <div class="note">Graphics changes apply the next time the game starts.</div>`+Le("back","Done","gold"))}var Ms="title";function nr(){!xt||Ie!=="play"||(bs=!0,je.clear(),Rt.suspend(),dn("pause",`<h2>Paused</h2><div class="sub">${Ye[xt.areaIndex].name} \xB7 stop ${Math.min(xt.stopIdx+1,xt.area.stops.length)} of ${xt.area.stops.length}</div>
    ${Le("resume","Resume","big gold")}${Le("psettings","Settings")}${Le("how2","How to Play")}${Le("quit","Quit to Title","small")}`))}function Mu(){bs=!1,Rt.resume(),dn("play"),je.enabled=!0,Bi=performance.now()}function tr(s,t=0){gx(),Rt.unlock(),xt=new Ts({settings:Xe,mode:s,area:t,aspect:window.innerWidth/window.innerHeight}),wn.setGame(xt),wn.demo=!1,In.setGame(xt),bs=!1,je.clear(),je.enabled=!0,dn("play"),Rt.startMusic(t),Bi=performance.now()}function fx(){je.enabled=!1,Qs=10,Ua(),dn("over",`<h2 class="red">You're Down</h2><div class="big-num">${xt.score.toLocaleString()}</div>
    <div class="sub">Continue? Your score starts again from zero.</div><div class="count" id="count">10</div>
    ${Le("continue","Continue","big gold")}${Le("quit","Quit","small")}`)}function bu(s){let t=Math.round(s.hits/Math.max(1,s.shots)*100);return`<div class="stats"><div><span>Score</span><b>${s.score.toLocaleString()}</b></div><div><span>Accuracy</span><b>${t}%</b></div>
    <div><span>Takedowns</span><b>${s.kills}</b></div><div><span>Headshots</span><b>${s.heads}</b></div><div><span>Best combo</span><b>${s.comboBest}</b></div><div><span>Continues</span><b>${s.continues}</b></div></div>`}function dx(){je.enabled=!1;let s=xt.areaIndex;Ke.cleared[s]=!0,Ua();let t=xt.mode==="area"||xt.mode==="mission"&&s===Ye.length-1;dn("clear",`<div class="kicker">AREA ${s+1} CLEAR</div><h2 class="gold">${Ye[s].name}</h2>${bu(xt)}
    ${Le("next",t?"Finish":"Next Area","big gold")}${Le("quit","Quit to Title","small")}`)}function Su(){je.enabled=!1;let s=Ua();Rt.stopMusic(),Rt.play("win");let t=xt.mode==="mission"?"Madame Ossory's Syndicate is finished. Agent Rook walks away in the rain.":"Area complete.";dn("win",`<div class="kicker">${xt.mode==="mission"?"MISSION COMPLETE":"WELL DONE"}</div><h2 class="gold">${s?"New best!":"Nice shooting"}</h2>
    <p class="story">${t}</p>${bu(xt)}${Le("again","Play Again","big gold")}${Le("quit","Title","small")}`)}function Ua(){if(!xt)return!1;let s=!1,t=xt.score;return xt.mode==="mission"&&t>Ke.mission&&(Ke.mission=t,s=!0),xt.mode==="endless"&&t>Ke.endless&&(Ke.endless=t,s=!0),xt.mode==="area"&&t>Ke.area[xt.startArea]&&(Ke.area[xt.startArea]=t,s=!0),xt.mode==="mission"&&xt.won&&(Ke.missionWon=!0),ir.set("best",Ke),s}function Na(s){if(s==="mission")tr("mission",0);else if(s==="endless")tr("endless",0);else if(s==="areas")ux();else if(s.startsWith("area:"))tr("area",+s.slice(5));else if(s==="how")Ms="title",yu();else if(s==="how2")Ms="pause",yu();else if(s==="settings")Ms="title",Xl();else if(s==="psettings")Ms="pause",Xl();else if(s==="back")Ms==="pause"?nr():er();else if(s==="title")er();else if(s.startsWith("set:")){let[,t,e]=s.split(":");Xe[t]=e==="true"?!0:e==="false"?!1:isNaN(+e)?e:+e,ir.set("settings",Xe),Rt.setVolumes(),Xl()}else s==="resume"?Mu():s==="quit"?(Ua(),Rt.stopMusic(),Rt.resume(),er()):s==="continue"?(xt.continueGame(),je.clear(),je.enabled=!0,dn("play"),Bi=performance.now()):s==="next"?(xt.nextArea(),xt.events.length=0,xt.won?Su():(je.clear(),je.enabled=!0,dn("play"),Rt.stopMusic(),Rt.startMusic(xt.areaIndex))):s==="again"&&tr(xt.mode,xt.startArea)}Ln("#pauseBtn").addEventListener("pointerdown",s=>{s.stopPropagation(),s.preventDefault(),Rt.play("click"),nr()});var Da=Ln("#duckBtn");Da.addEventListener("pointerdown",s=>{s.stopPropagation(),s.preventDefault(),je.duckBtn=!0,Da.classList.add("on")});for(let s of["pointerup","pointercancel","pointerleave"])Da.addEventListener(s,t=>{t.stopPropagation(),je.duckBtn=!1,Da.classList.remove("on")});function px(s){wn.onEvent(s),In.onEvent(s);let t=xt.cam.pos,e=s.from?Math.hypot(s.from[0]-t[0],s.from[2]-t[2]):12;switch(s.k){case"fire":Rt.play(s.weapon),Fi(s.weapon==="shotgun"||s.weapon==="magnum"?28:10);break;case"dry":Rt.play("dry");break;case"reload":Rt.play("reload");break;case"impact":Rt.play("impact",{metal:s.metal});break;case"hit":Rt.play(s.part==="head"?"head":"hit"),s.kill&&Rt.play("kill");break;case"shieldHit":Rt.play(s.broke?"shieldBreak":"shield");break;case"bossHit":Rt.play(s.weak?"head":"hit");break;case"projKill":Rt.play("head");break;case"explode":Rt.play("explode"),Fi(s.near?120:45);break;case"enemyFire":Rt.play(s.lethal?"lethalShot":"enemyFire",{dist:e});break;case"miss":Rt.play("miss");break;case"aim":Rt.play("aim");break;case"throw":Rt.play("throw");break;case"rocketLaunch":Rt.play("rocket");break;case"knives":Rt.play("knives");break;case"dash":Rt.play("dash");break;case"hurt":Rt.play("hurt"),Fi(160);break;case"pickup":Rt.play("pickup"),Fi(30);break;case"clear":Rt.play("clear");break;case"timeout":Rt.play("timeout"),Fi(200);break;case"arrive":s.boss||Rt.play("action");break;case"bossIntro":Rt.play("warning"),Fi(80);break;case"bossDown":Rt.play("bossDown"),Fi(300);break;case"bossStagger":Rt.play("stagger");break;case"score":xt.combo>0&&xt.combo%4===0&&Rt.play("combo",{n:xt.mult()});break;case"over":Rt.play("over"),setTimeout(()=>{xt&&xt.over&&fx()},900);break;case"areaClear":setTimeout(()=>{xt&&xt.phase==="areaClear"&&dx()},1200);break;case"win":Su();break}}function mx(){if(Oe)return;let s=Math.floor(Math.random()*Ye.length);Oe=new Ts({settings:{...Xe,difficulty:"easy"},mode:"area",area:s,aspect:window.innerWidth/window.innerHeight}),Oe.update=(t=>function(e){this.t+=e})(Oe.update),zi=0,wn.setGame(Oe),wn.demo=!0,In.setGame(null)}function gx(){Oe=null}function xx(s){zi+=s;let t=Oe.area.stops,e=zi*.05%1,n=Math.min(t.length-1,Math.floor(e*t.length)),i=e*t.length%1,r=t[n],a=t[Math.min(t.length-1,n+1)];Oe.stopIdx=n,Oe.cam.pos=[r.laneX+(a.laneX-r.laneX)*i+Math.sin(zi*.3)*.6,2.4+Math.sin(zi*.4)*.3,0],Oe.cam.pos[2]=r.Z+6+(a.Z-r.Z)*i,Oe.cam.look=[Oe.cam.pos[0]+Math.sin(zi*.2)*3,1.8,Oe.cam.pos[2]-18],Oe.cam.roll=Math.sin(zi*.25)*.03}function wu(s){requestAnimationFrame(wu);let t=Math.min(.05,Math.max(0,(s-Bi)/1e3));if(Bi=s,Ie==="over"&&Qs>0){Qs-=t;let e=Ln("#count");e&&(e.textContent=Math.max(0,Math.ceil(Qs))),Qs<=0&&Na("quit")}if(Oe&&!xt){xx(t),wn.render(t),In.draw(t);return}if(xt){if(!bs&&Ie==="play"){let e=je.read(t,xt.canShoot()),n=xt.p.up>.5;xt.update(t,e),n&&xt.p.up<=.5&&(xt.phase==="fight"||xt.phase==="boss")&&Rt.play("duck");let i=xt.events.splice(0);for(let r of i)px(r)}else if(Ie==="clear"||Ie==="over"||Ie==="win"){xt.update(t*.3,{up:!1,shots:[]});for(let e of xt.events.splice(0))wn.onEvent(e)}bs&&(t=0),wn.render(t),In.draw(t)}}window.onNativeBack=()=>Ie==="play"?(nr(),!0):Ie==="pause"?(Mu(),!0):Ie!=="title"?(Ms==="pause"&&(Ie==="settings"||Ie==="how")?nr():xt&&(Ie==="over"||Ie==="clear"||Ie==="win")?Na("quit"):er(),!0):!1;window.onNativePause=()=>{Ie==="play"&&nr(),ir.set("settings",Xe),Rt.suspend()};window.onNativeResume=()=>{Ie!=="pause"&&Rt.resume(),Bi=performance.now()};document.addEventListener("visibilitychange",()=>{document.hidden?window.onNativePause():window.onNativeResume()});window.addEventListener("pointerdown",()=>Rt.unlock(),{once:!1,passive:!0});vu();er();Bi=performance.now();requestAnimationFrame(wu);window.__hc={get game(){return xt},view:wn,hud:In,start:tr,act:Na,get screen(){return Ie}};!gi&&typeof location<"u"&&location.protocol==="https:"&&"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
