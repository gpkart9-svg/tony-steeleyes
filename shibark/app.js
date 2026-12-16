(()=>{var Ln=Math.round(280),Yt={GRASS:0,WALK:1,BIKE:2,PED:3,PLAZA:4,POND:5},ue={x:-6,z:0,r:9},Jt={x:28,z:38,rx:12,rz:8},se={x0:-46,x1:-16,z0:-46,z1:-18,gates:[[-31,-18],[-16,-32]]},Xa={x:-6,z:69};function _n(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function ef(s,t,e,n,i){let r=[],o=[[e-i,t+i,-Math.PI/2],[e-i,n-i,0],[s+i,n-i,Math.PI/2],[s+i,t+i,Math.PI]];for(let[c,l,h]of o)for(let u=0;u<=6;u++){let m=h+u/6*Math.PI/2;r.push([c+Math.cos(m)*i,l+Math.sin(m)*i])}return r}function nf(s,t,e,n,i=28){let r=[];for(let a=0;a<i;a++){let o=a/i*Math.PI*2;r.push([s+Math.cos(o)*e,t+Math.sin(o)*n])}return r}var fn=[{id:"loop",type:Yt.WALK,w:3.2,closed:!0,pts:ef(-50,-50,50,50,14),name:"walking loop"},{id:"bike",type:Yt.BIKE,w:3.6,pts:[[-72,24],[-50,23],[-30,22],[-6,20],[14,16],[32,10],[50,3],[72,-4]],name:"bike path"},{id:"prom",type:Yt.PED,w:5.2,pts:[[-6,-72],[-6,-9],[-6,9],[-6,72]],name:"promenade"},{id:"sw",type:Yt.WALK,w:2.4,pts:[[-12,6],[-24,18],[-34,30],[-41,41]],name:"side path"},{id:"ne",type:Yt.WALK,w:2.4,pts:[[0,-6],[14,-18],[28,-30],[41,-41]],name:"side path"},{id:"pond",type:Yt.WALK,w:2.2,closed:!0,pts:nf(Jt.x,Jt.z,Jt.rx+4.2,Jt.rz+4.2),name:"pond path"},{id:"meadow",type:Yt.WALK,w:2.2,pts:[[-31,-18],[-31,-12],[-24,-6],[-15,-3]],name:"meadow path"}];for(let s of fn){let t=s.closed?[...s.pts,s.pts[0]]:s.pts;s.seg=[];let e=0;for(let n=0;n<t.length-1;n++){let[i,r]=t[n],[a,o]=t[n+1],c=Math.hypot(a-i,o-r);s.seg.push({ax:i,az:r,bx:a,bz:o,l:c,s:e}),e+=c}s.len=e}function vr(s,t){t=s.closed?(t%s.len+s.len)%s.len:Math.max(0,Math.min(s.len,t));for(let n of s.seg)if(t<=n.s+n.l){let i=n.l?(t-n.s)/n.l:0;return{x:n.ax+(n.bx-n.ax)*i,z:n.az+(n.bz-n.az)*i,dx:(n.bx-n.ax)/(n.l||1),dz:(n.bz-n.az)/(n.l||1)}}let e=s.seg[s.seg.length-1];return{x:e.bx,z:e.bz,dx:(e.bx-e.ax)/e.l,dz:(e.bz-e.az)/e.l}}function sf(s,t,e){let n=e.bx-e.ax,i=e.bz-e.az,r=n*n+i*i,a=r?((s-e.ax)*n+(t-e.az)*i)/r:0;return a=Math.max(0,Math.min(1,a)),Math.hypot(s-(e.ax+n*a),t-(e.az+i*a))}var gr=new Uint8Array(Ln*Ln),xr=new Float32Array(Ln*Ln);(function(){for(let t=0;t<Ln;t++)for(let e=0;e<Ln;e++){let n=-70+(e+.5)*.5,i=-70+(t+.5)*.5,r=t*Ln+e,a=((n-Jt.x)/Jt.rx)**2+((i-Jt.z)/Jt.rz)**2;if(a<1){gr[r]=Yt.POND,xr[r]=0;continue}let c=Math.hypot(n-ue.x,i-ue.z)-ue.r,l=Yt.PLAZA;for(let u of fn)for(let m of u.seg){let f=sf(n,i,m)-u.w/2;f<c&&(c=f,l=u.type)}let h=(Math.sqrt(a)-1)*Math.min(Jt.rx,Jt.rz);c<=0?(gr[r]=l,xr[r]=0):(gr[r]=Yt.GRASS,xr[r]=Math.min(c,h))}})();function rl(s,t){let e=Math.floor((s+70)/.5),n=Math.floor((t+70)/.5);return e<0||n<0||e>=Ln||n>=Ln?-1:n*Ln+e}function Fn(s,t){let e=rl(s,t);return e<0?Yt.GRASS:gr[e]}function Ai(s,t){let e=rl(s,t);return e<0?5:xr[e]}function ni(s,t){let e=Ai(s,t);if(e<=0)return 0;let n=.07*Math.sin(s*.31+Math.sin(t*.17)*2)+.05*Math.sin(t*.43-s*.12);return Math.max(0,Math.min(.42,e*.42)+(e>1?n:0))}function _r(s,t,e=0){return s>se.x0-e&&s<se.x1+e&&t>se.z0-e&&t<se.z1+e}var At={trees:[],benches:[],lamps:[],bins:[],fence:[],bushes:[],beds:[]};(function(){let t=_n(424242),e=(h,u,m)=>!(Math.abs(h)>68||Math.abs(u)>68||Ai(h,u)<m||Fn(h,u)!==Yt.GRASS||((h-Jt.x)/(Jt.rx+2))**2+((u-Jt.z)/(Jt.rz+2))**2<1),n=(h,u,m,f)=>h.some(d=>Math.hypot(d.x-u,d.z-m)<f);for(let h=0;h<2600&&At.trees.length<150;h++){let u=(t()*2-1)*67,m=(t()*2-1)*67,f=Math.abs(u)>54||Math.abs(m)>54;!f&&t()<.55||_r(u,m,-4)&&t()<.85||!e(u,m,2.6)||n(At.trees,u,m,f?4.2:7.5)||At.trees.push({x:u,z:m,r:.55,kind:t()<.45?"pine":"round",s:.8+t()*.6,rot:t()*6.28})}for(let h of fn){if(h.id==="bike"||h.id==="meadow")continue;let u=h.id==="prom"?14:19;for(let m=6;m<h.len-4;m+=u){let f=vr(h,m),d=-f.dz,_=f.dx,p=Math.floor(m/u)%2?1:-1,g=h.w/2+1,v=f.x+d*g*p,x=f.z+_*g*p;e(v,x,.4)&&!n(At.trees,v,x,2)&&!n(At.benches,v,x,6)&&At.benches.push({x:v,z:x,r:.9,rot:Math.atan2(-d*p,-_*p)});let M=f.x-d*g*p,R=f.z-_*g*p;e(M,R,.3)&&!n(At.trees,M,R,1.6)&&!n(At.lamps,M,R,9)&&At.lamps.push({x:M,z:R,r:.25})}}for(let h of At.benches)if(t()<.35){let u=h.x+Math.cos(h.rot)*1.6,m=h.z-Math.sin(h.rot)*1.6;e(u,m,.2)&&At.bins.push({x:u,z:m,r:.35})}let{x0:i,x1:r,z0:a,z1:o,gates:c}=se,l=[[i,a,r,a],[r,a,r,o],[r,o,i,o],[i,o,i,a]];for(let[h,u,m,f]of l){let d=Math.hypot(m-h,f-u),_=Math.round(d/1.5);for(let p=0;p<=_;p++){let g=h+(m-h)*p/_,v=u+(f-u)*p/_;c.some(([x,M])=>Math.hypot(x-g,M-v)<2.2)||At.fence.push({x:g,z:v,r:.35,a:Math.atan2(m-h,f-u)})}}for(let h=0;h<900&&At.bushes.length<40;h++){let u=(t()*2-1)*66,m=(t()*2-1)*66;!e(u,m,1.4)||n(At.trees,u,m,3)||n(At.bushes,u,m,6)||_r(u,m,1)||At.bushes.push({x:u,z:m,r:.8,s:.7+t()*.5})}for(let h=0;h<6;h++){let u=h/6*Math.PI*2+.5,m=ue.x+Math.cos(u)*(ue.r+2.6),f=ue.z+Math.sin(u)*(ue.r+2.6);Fn(m,f)===Yt.GRASS&&At.beds.push({x:m,z:f,r:1.1,a:u})}})();var al=[...At.trees,...At.benches,...At.lamps,...At.bins,...At.fence,...At.bushes.map(s=>({x:s.x,z:s.z,r:.7*s.s}))],Xe={x:ue.x,z:ue.z,r:2.4};al.push(Xe);var Ti=8,ei=Math.ceil(140/Ti),ol=Array.from({length:ei*ei},()=>[]);for(let s of al){let t=Math.floor((s.x-s.r+70)/Ti),e=Math.floor((s.x+s.r+70)/Ti),n=Math.floor((s.z-s.r+70)/Ti),i=Math.floor((s.z+s.r+70)/Ti);for(let r=Math.max(0,n);r<=Math.min(ei-1,i);r++)for(let a=Math.max(0,t);a<=Math.min(ei-1,e);a++)ol[r*ei+a].push(s)}function cl(s,t){let e=Math.floor((s+70)/Ti),n=Math.floor((t+70)/Ti);return e<0||n<0||e>=ei||n>=ei?[]:ol[n*ei+e]}function qa(s,t,e,n){for(let r of cl(s,t)){let a=s-r.x,o=t-r.z,c=Math.hypot(a,o),l=r.r+e;c<l&&c>1e-4&&(s=r.x+a/c*l,t=r.z+o/c*l)}if(n)for(let r of n){if(!r.solid)continue;let a=s-r.x,o=t-r.z,c=Math.hypot(a,o),l=r.r+e;c<l&&c>1e-4&&(s=r.x+a/c*l,t=r.z+o/c*l)}let i=70-1.5;return s=Math.max(-i,Math.min(i,s)),t=Math.max(-i,Math.min(i,t)),{x:s,z:t}}function qi(s,t=2,e=[]){for(let n=0;n<400;n++){let i=(s()*2-1)*60,r=(s()*2-1)*60;if(!(Fn(i,r)!==Yt.GRASS||Ai(i,r)<t)&&!cl(i,r).some(a=>Math.hypot(a.x-i,a.z-r)<a.r+1.5)&&!e.some(a=>Math.hypot(a.x-i,a.z-r)<(a.r||4)))return{x:i,z:r}}return{x:20,z:-20}}var Bn={red:{name:"Standard Red",desc:"Bright fox orange with cream urajiro.",base:13658668,dark:11752991,saddle:null,white:16182491,tan:null,ear:15782845,brow:16182491,nose:1905938},dirty:{name:"Dirty Red",desc:"Deep red with sooty dark tips on the back, head and tail.",base:11031338,dark:9192224,saddle:4860442,white:15655631,tan:null,ear:14466211,brow:15259327,nose:1380365},bt:{name:"Black and Tan",desc:"Inky black with tan points, eyebrow dots and white urajiro.",base:2301211,dark:1512210,saddle:null,white:15985369,tan:12876604,ear:13215114,brow:13666888,nose:854537}},hl=["red","dirty","bt"],ii=[{id:"collar",slot:"neck",name:"Red Collar",cost:0,col:14166074},{id:"scarf",slot:"neck",name:"Knit Scarf",cost:60,col:3108816,col2:16777215},{id:"bandana",slot:"neck",name:"Sky Bandana",cost:150,col:5223400},{id:"flowers",slot:"neck",name:"Flower Collar",cost:650,col:16748472,col2:16769899},{id:"beanie",slot:"head",name:"Bobble Beanie",cost:100,col:15221564,col2:16777215},{id:"straw",slot:"head",name:"Straw Hat",cost:420,col:15255146,col2:12729147},{id:"crown",slot:"head",name:"Park Royalty Crown",cost:1600,col:16764730},{id:"shades",slot:"face",name:"Sunglasses",cost:260,col:1381914},{id:"jacket",slot:"back",name:"Puffy Jacket",cost:320,col:16756782},{id:"pack",slot:"back",name:"Tiny Backpack",cost:850,col:3841386},{id:"booties",slot:"feet",name:"Snow Booties",cost:200,col:14166074}],ul=["neck","head","face","back","feet"],si=[{id:"biscuit",name:"Biscuit",breed:"corgi",likes:["sniff","cute"],mood:"polite",note:"Polite. Likes a proper sniff hello, then a play bow.",shape:{len:1.15,leg:.22,size:.95,ears:"prick",tail:"stub",snout:.32,fluff:0},col:14256954,col2:16248802,owner:"loop"},{id:"duke",name:"Duke",breed:"golden",likes:["cute","cute"],mood:"playful",note:"All play. Two play bows and he is yours.",shape:{len:1.2,leg:.55,size:1.25,ears:"flop",tail:"plume",snout:.42,fluff:.5},col:14853452,col2:15779960,owner:"loop"},{id:"noodle",name:"Noodle",breed:"dachshund",likes:["roll","sniff"],mood:"shy",note:"Shy. Show your belly first so she feels safe.",shape:{len:1.45,leg:.16,size:.8,ears:"flop",tail:"whip",snout:.42,fluff:0},col:8011294,col2:11823674,owner:"prom"},{id:"pepper",name:"Pepper",breed:"poodle",likes:["cute","roll"],mood:"fancy",note:"Fancy. A bow, then a graceful belly roll.",shape:{len:.95,leg:.55,size:1,ears:"flop",tail:"pom",snout:.38,fluff:1},col:1776159,col2:2894387,owner:"pond"},{id:"tank",name:"Tank",breed:"bulldog",likes:["sniff","sniff"],mood:"grumpy",note:"Grumpy. Keep it cool: sniff, and sniff again. No screaming.",shape:{len:1,leg:.3,size:1.1,ears:"half",tail:"stub",snout:.18,fluff:0,wide:1.35},col:15920356,col2:10251082,owner:"prom"},{id:"ziggy",name:"Ziggy",breed:"husky",likes:["scream","scream"],mood:"loud",note:"Loud. Loves a scream-off. Scream twice.",shape:{len:1.15,leg:.5,size:1.15,ears:"prick",tail:"curl",snout:.4,fluff:.4},col:7304316,col2:15921906,owner:"loop",eyes:7325951},{id:"lulu",name:"Lulu",breed:"pomeranian",likes:["jump","jump","cute"],mood:"bouncy",note:"Bouncy. Hop, hop, then a play bow.",shape:{len:.7,leg:.2,size:.65,ears:"prick",tail:"curl",snout:.18,fluff:1.2},col:15976842,col2:16508610,owner:null},{id:"rocket",name:"Rocket",breed:"collie",likes:["jump","roll"],mood:"herder",note:"Busy. A bounce to get his attention, then a roll.",shape:{len:1.15,leg:.5,size:1.05,ears:"half",tail:"plume",snout:.4,fluff:.4},col:1644570,col2:16118766,owner:null},{id:"hana",name:"Hana",breed:"shiba",likes:["scream","sniff"],mood:"shiba",note:"A fellow Shiba. A quick scream, then a sniff. She gets it.",shape:{len:1,leg:.4,size:.95,ears:"prick",tail:"curl",snout:.3,fluff:.2},col:13607787,col2:16182491,owner:null,shiba:"sesame"},{id:"bruno",name:"Bruno",breed:"dane",likes:["roll","cute"],mood:"gentle",note:"A gentle giant. Roll over, then a play bow.",shape:{len:1.3,leg:.95,size:1.55,ears:"flop",tail:"whip",snout:.48,fluff:0},col:8226449,col2:9410723,owner:"loop"}],yr={sniff:"\u{1F443}",cute:"\u{1F647}",roll:"\u{1F504}",jump:"\u2B06\uFE0F",scream:"\u{1F631}"},Mr={sniff:"Sniff",cute:"Cute",roll:"Roll",jump:"Jump",scream:"Scream"},Yi=[{id:"potato",icon:"\u{1F360}",name:"Roasted Sweet Potato",pts:120,w:3},{id:"ball",icon:"\u{1F3BE}",name:"Lost Tennis Ball",pts:60,w:5},{id:"stick",icon:"\u{1FAB5}",name:"The Perfect Stick",pts:45,w:5},{id:"mitten",icon:"\u{1F9E4}",name:"Somebody's Mitten",pts:55,w:4},{id:"squeak",icon:"\u{1F9F8}",name:"Squeaky Toy",pts:80,w:3},{id:"acorn",icon:"\u{1F330}",name:"Golden Acorn",pts:300,w:1}],zs=[{id:"w_dive3",mode:"winter",text:"Snoot Dive into the snow 3 times",stat:"dive",goal:3,reward:40},{id:"w_boing10",mode:"winter",text:"Snow Boing 10 times",stat:"boing",goal:10,reward:40},{id:"w_photo3",mode:"winter",text:"Get your photo taken 3 times",stat:"photo",goal:3,reward:50},{id:"w_dig2",mode:"winter",text:"Dig up 2 buried treasures",stat:"dig",goal:2,reward:50},{id:"w_catch2",mode:"winter",text:"Catch 2 snowballs in the air",stat:"catch",goal:2,reward:60},{id:"w_wiggle5",mode:"winter",text:"Do 5 Snow Wiggles",stat:"wiggle",goal:5,reward:40},{id:"w_combo6",mode:"winter",text:"Reach a 6 trick combo",stat:"maxCombo",goal:6,reward:60},{id:"w_smoosh",mode:"winter",text:"Zoomie through a snowman",stat:"smoosh",goal:1,reward:60},{id:"w_potato",mode:"winter",text:"Find a roasted sweet potato",stat:"potato",goal:1,reward:80},{id:"w_glide",mode:"winter",text:"Glide on the frozen pond 6 times",stat:"glide",goal:6,reward:50},{id:"w_loop",mode:"winter",text:"Do a Zoomie Loop",stat:"loop",goal:1,reward:60},{id:"w_score",mode:"winter",text:"Score 2,500 in one snow day",stat:"score",goal:2500,reward:80},{id:"w_brake",mode:"winter",text:"Refuse to go home (Shiba Brake)",stat:"brake",goal:1,reward:40},{id:"w_combo10",mode:"winter",text:"Reach a 10 trick combo",stat:"maxCombo",goal:10,reward:100},{id:"w_score2",mode:"winter",text:"Score 6,000 in one snow day",stat:"score",goal:6e3,reward:150},{id:"s_pal2",mode:"summer",text:"Become best pals with 2 dogs",stat:"bestPal",goal:2,reward:60},{id:"s_tree",mode:"summer",text:"Chase a squirrel up a tree",stat:"treed",goal:1,reward:40},{id:"s_pigeon",mode:"summer",text:"Scatter 12 pigeons",stat:"pigeon",goal:12,reward:40},{id:"s_sprink",mode:"summer",text:"Zoom through a sprinkler 5 times",stat:"sprinkler",goal:5,reward:40},{id:"s_shake",mode:"summer",text:"Do a Big Shake when you are wet",stat:"shake",goal:1,reward:40},{id:"s_frisbee",mode:"summer",text:"Catch a frisbee",stat:"frisbee",goal:1,reward:60},{id:"s_photo4",mode:"summer",text:"Get your photo taken 4 times",stat:"photo",goal:4,reward:50},{id:"s_chase",mode:"summer",text:"Play chase with a best pal",stat:"chase",goal:1,reward:50},{id:"s_scream",mode:"summer",text:"Win a scream-off",stat:"screamoff",goal:1,reward:60},{id:"s_pal4",mode:"summer",text:"Become best pals with 4 dogs",stat:"bestPal",goal:4,reward:120},{id:"s_score",mode:"summer",text:"Score 2,500 in one summer walk",stat:"score",goal:2500,reward:80},{id:"s_combo6",mode:"summer",text:"Reach a 6 trick combo",stat:"maxCombo",goal:6,reward:60},{id:"s_treed3",mode:"summer",text:"Tree 3 squirrels in one walk",stat:"treed",goal:3,reward:80},{id:"s_score2",mode:"summer",text:"Score 6,000 in one summer walk",stat:"score",goal:6e3,reward:150}],$i=["The Shiba Inu is one of the oldest dog breeds in Japan, an ancient spitz type bred to hunt in thick mountain brush.",'"Shiba" may come from the word for brushwood, the scrub they hunted in, or from an old word for small.',"Shibas nearly vanished after World War II. Breeders rebuilt them from a few surviving lines from the Shinshu, Mino and San'in regions.","Japan named the Shiba a Natural Monument in 1936.","The cream markings on a Shiba's cheeks, chest, belly and legs are called urajiro.",'The famous "Shiba scream" is a loud, dramatic yell some Shibas let out when they are upset, excited, or asked to have their nails trimmed.',"Shibas groom themselves a lot, like cats, and many hate getting wet.","Shibas blow their thick double coat about twice a year. Expect tumbleweeds of fluff.","Recognized Shiba colors are red, black and tan, and sesame (red with black tips). Cream exists too.","Many Shibas will plant all four feet and refuse to walk when they do not want to go somewhere.","A Shiba's tail curls over its back, either in a full curl or a sickle shape.","Shibas are known for being independent, alert and a little bit stubborn, with a big personality in a small body.","Shibas often love snow. Their double coat keeps them warm while they pounce and roll.","The pounce where a Shiba leaps and dives nose first into the snow is a hunting move, the same one foxes use to catch mice under snow."];var ll=[[0,"Good Pup"],[2e3,"Very Good Pup"],[4500,"Park Celebrity"],[8e3,"Park Legend"],[13e3,"Certified Floof"],[2e4,"Supreme Shiba"]];function fl(s){let t=ll[0][1];for(let[e,n]of ll)s>=e&&(t=n);return t}var rn=Math.PI*2,dl=22,pl=(s,t,e)=>Math.max(t,Math.min(e,s)),ze=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),In=(s,t)=>{let e=(t-s)%rn;return e>Math.PI&&(e-=rn),e<-Math.PI&&(e+=rn),e},$a={short:120,normal:180,long:300,endless:0},Ya=2,Ds=Math.ceil(140/Ya),Ns=class{constructor(t,e={}){this.mode=t,this.winter=t==="winter",this.r=_n(e.seed||(Date.now()&16777215)+7),this.walkLen=e.walkLen!=null?e.walkLen:180,this.endless=this.walkLen===0,this.timeLeft=this.endless?0:this.walkLen,this.attract=!!e.attract,this.pals=e.pals||{},this.t=0,this.score=0,this.combo=0,this.comboT=0,this.maxCombo=0,this.zoom=0,this.phase="walk",this.phaseT=0,this.brakes=0,this.over=!1,this.events=[],this.stats={},this.found=[],this.newPals=[],this.watchers=0,this.revealT=0,this.hintTarget=null,this.fresh=new Uint8Array(Ds*Ds);let n={x:-6,z:58};this.shiba={x:n.x,z:n.z,y:0,vy:0,vx:0,vz:0,yaw:Math.PI,speed:0,state:"move",st:0,air:!1,dove:!1,wet:0,zoomT:0,hopChain:0,landT:9,cool:{},turnAcc:0,turnT:0,zoomDist:0,glideT:0,sprT:0,pull:0,carried:!1,ground:Yt.PED,depth:0,lastPrint:0,side:0,interact:null},this.human={x:n.x,z:n.z+3.5,yaw:Math.PI,speed:0,trail:[],act:"walk",actT:0,wave:0},this.people=[],this.dogs=[],this.squirrels=[],this.pigeons=[],this.snowballs=[],this.treasures=[],this.snowmen=[],this.sprinklers=[],this.frisbee=null,this.kids=[],this.spawnPeople(),this.winter?this.spawnWinter():this.spawnSummer()}spawnPeople(){let t=this.r,e=this.winter,n=[["loop",6],["prom",5],["pond",2],["sw",1],["ne",1]],i=0;for(let[o,c]of n){let l=fn.find(h=>h.id===o);for(let h=0;h<c;h++)this.people.push(this.person(i++,l,t()*l.len,t()<.5?1:-1,1.6+t()*.6,"walker"))}let r=fn.find(o=>o.id==="loop"),a=fn.find(o=>o.id==="bike");for(let o=0;o<(e?2:3);o++)this.people.push(this.person(i++,r,t()*r.len,1,4.2+t(),"jogger"));for(let o=0;o<(e?2:4);o++)this.people.push(this.person(i++,a,t()*a.len,t()<.5?1:-1,8+t()*2,"cyclist"))}person(t,e,n,i,r,a){let o=vr(e,n),c=this.r,l=a==="cyclist"?i*.8:(c()*2-1)*e.w*.28;return{id:t,path:e,s:n,dir:i,speed:r,base:r,kind:a,x:o.x,z:o.z,yaw:0,lane:l,watchT:0,coolT:c()*4,photoT:0,react:0,reactKind:"",stopT:0,walkPh:c()*rn,seed:c(),dog:null,moving:!0,kid:!1}}spawnWinter(){let t=this.r,e=[{x:-6,z:58,r:8}];for(let i=0;i<5;i++){let r=qi(t,3,e);e.push({...r,r:10}),this.snowmen.push({x:r.x,z:r.z,r:.85,solid:!0,smashT:0,yaw:t()*rn,hat:i%3})}for(let i=0;i<10;i++)this.treasures.push(this.newTreasure());[{x:18,z:-14},{x:-30,z:-32},{x:22,z:60}].forEach((i,r)=>{let a=qi(_n(91+r),3,[]),o=Ai(i.x,i.z)>2?i:a;this.kids.push({id:100+r,x:o.x,z:o.z,home:{...o},yaw:0,throwT:3+r*2.5,windT:0,kind:"kid",kid:!0,watchT:0,photoT:0,react:0,reactKind:"",walkPh:r,seed:.3*r,moving:!1,coolT:0})})}newTreasure(){let t=this.r,e=Yi.reduce((a,o)=>a+o.w,0),n=t()*e,i=Yi[0];for(let a of Yi)if(n-=a.w,n<=0){i=a;break}let r=qi(t,2.5,[{x:this.shiba?this.shiba.x:-6,z:this.shiba?this.shiba.z:58,r:10},...this.treasures.map(a=>({x:a.x,z:a.z,r:9}))]);return{x:r.x,z:r.z,kind:i,found:!1}}spawnSummer(){let t=this.r;for(let a of si){let o={def:a,id:a.id,x:0,z:0,yaw:t()*rn,speed:0,state:"walk",st:0,step:0,misses:0,coolT:0,hearts:0,best:!!(this.pals[a.id]&&this.pals[a.id].best),met:!!(this.pals[a.id]&&this.pals[a.id].met),owner:null,target:null,chaseT:0,wag:0,bark:0,hintT:0,walkPh:t()*rn,y:0,vy:0,tx:0,tz:0};if(a.owner){let c=fn.find(h=>h.id===a.owner),l=this.person(this.people.length+200,c,t()*c.len,t()<.5?1:-1,1.5+t()*.3,"owner");l.dog=o,o.owner=l,this.people.push(l),o.x=l.x+1,o.z=l.z}else o.x=se.x0+4+t()*(se.x1-se.x0-8),o.z=se.z0+4+t()*(se.z1-se.z0-8),o.tx=o.x,o.tz=o.z;this.dogs.push(o)}let e=At.trees.filter(a=>Math.abs(a.x)<48&&Math.abs(a.z)<48&&!_r(a.x,a.z,2));for(let a=0;a<6;a++){let o=e[Math.floor(t()*e.length)]||At.trees[a];this.squirrels.push({x:o.x+3,z:o.z+2,y:0,yaw:0,tree:o,state:"forage",st:t()*3,tx:o.x+3,tz:o.z+2,awarded:!1,hop:0})}let n=[{x:ue.x+4,z:ue.z-4},{x:ue.x-5,z:ue.z+3},...At.benches.slice(0,32).filter((a,o)=>o%6===0).map(a=>({x:a.x,z:a.z}))];for(let a of n)for(let o=0;o<6;o++){let c=t()*rn,l=.5+t()*2;this.pigeons.push({hx:a.x+Math.cos(c)*l,hz:a.z+Math.sin(c)*l,x:a.x+Math.cos(c)*l,z:a.z+Math.sin(c)*l,y:0,yaw:t()*rn,state:"peck",st:t()*2,vx:0,vz:0,vy:0})}let i=[{x:14,z:34},{x:22,z:-8},{x:-24,z:40},{x:34,z:-24}];for(let a of i){let o=Ai(a.x,a.z)>3?a:qi(t,4,[]);this.sprinklers.push({x:o.x,z:o.z,ang:t()*rn,on:!0,t:t()*10})}let r=Ai(24,-4)>2?{x:24,z:-4}:qi(t,3,[]);this.thrower={id:300,x:r.x,z:r.z,home:{...r},yaw:0,kind:"thrower",throwT:8,watchT:0,photoT:0,react:0,reactKind:"",walkPh:0,seed:.7,moving:!1,coolT:0}}ev(t,e={}){this.events.push(Object.assign({type:t},e))}stat(t,e=1){this.stats[t]=(this.stats[t]||0)+e}get audience(){return this.watchers}freshAt(t,e){let n=Math.floor((t+70)/Ya),i=Math.floor((e+70)/Ya);return n<0||i<0||n>=Ds||i>=Ds?-1:i*Ds+n}award(t,e,n={}){if(this.attract)return 0;let i=this.shiba,r=n.x!=null?n.x:i.x,a=n.z!=null?n.z:i.z,o=1,c=n.stat||t;n.trick!==!1&&(c===this.lastKind?this.rep=(this.rep||0)+1:this.rep=0,this.lastKind=c,e=Math.max(e*.35,e*(1-.15*Math.max(0,this.rep-1)))),n.trick!==!1&&(this.combo++,this.comboT=3.2,this.maxCombo=Math.max(this.maxCombo,this.combo),this.stats.maxCombo=this.maxCombo);let l=1+Math.min(this.combo-1,12)*.25,h=Math.min(this.watchers,4)*.5;o=Math.max(1,l)+h;let u=!1;if(n.fresh&&this.winter){let f=this.freshAt(r,a);f>=0&&this.fresh[f]<2&&(u=!0,o*=1.5,this.fresh[f]=2)}let m=Math.round(e*o);return this.score+=m,this.stats.score=this.score,this.attract||(this.zoom=Math.min(1,this.zoom+e/360)),n.stat&&this.stat(n.stat),this.ev("score",{name:t,pts:m,x:r,z:a,fresh:u,combo:this.combo,mult:+o.toFixed(2),big:e>=60}),m}step(t,e={}){if(this.over)return;this.t+=t;let n=this.shiba;this.phase==="walk"&&!this.endless&&!this.attract?(this.timeLeft-=t,this.timeLeft<=0&&(this.timeLeft=0,this.phase="home",this.phaseT=6,this.ev("homeTime",{brakes:this.brakes}))):this.phase==="home"?(this.phaseT-=t,this.phaseT<=0&&this.goHome()):this.phase==="carried"&&(this.phaseT-=t,this.phaseT<=0&&(this.over=!0,this.ev("over"))),e.home&&this.phase!=="carried"&&this.goHome(),this.comboT>0&&(this.comboT-=t,this.comboT<=0&&(this.combo>=3&&this.ev("comboEnd",{combo:this.combo}),this.combo=0)),this.updateShiba(t,e),this.updateHuman(t),this.updatePeople(t),this.winter?this.updateWinter(t):this.updateSummer(t)}goHome(){if(this.phase==="carried")return;this.phase="carried",this.phaseT=2.6;let t=this.shiba;t.state="carried",t.st=0,t.carried=!0,t.zoomT=0,this.ev("pickup")}updateShiba(t,e){let n=this.shiba,i=this.winter;n.st+=t,n.landT+=t;for(let y in n.cool)n.cool[y]-=t;if(n.wet>0&&(n.wet-=t),n.state==="carried"){let y=this.human;n.x=y.x+Math.sin(y.yaw)*.5,n.z=y.z+Math.cos(y.yaw)*.5,n.y=1,n.yaw=y.yaw+1.4,n.speed=0;return}let r=Fn(n.x,n.z),a=i&&r===Yt.POND,o=i&&r===Yt.GRASS?ni(n.x,n.z):0;n.ground=r,n.depth=o,n.onIce=a;let c=o>.12;n.inSnow=c;let l=e.mx||0,h=e.mz||0,u=Math.min(1,Math.hypot(l,h)),m=["roll","pancake","tilt","sniff","dig","scream","shake","buried","bonk","brake","flop"].includes(n.state);m&&(l=0,h=0),this.phase==="home"&&(l*=.25,h*=.25);let f=n.zoomT>0,d=i?c?4.6:6.2:r===Yt.GRASS?6:6.4;f&&(d*=1.75),n.wet>0&&!i&&(d*=1.05);let _=l*d,p=h*d,g=a?1.4:n.air?3:14,v=1-Math.exp(-g*t);!a||u>.05?(n.vx+=(_-n.vx)*v,n.vz+=(p-n.vz)*v):(n.vx*=Math.exp(-.35*t),n.vz*=Math.exp(-.35*t)),m&&!a&&(n.vx*=Math.exp(-10*t),n.vz*=Math.exp(-10*t)),n.state==="bonk"&&(n.vx*=Math.exp(-3*t),n.vz*=Math.exp(-3*t));let x=n.x+n.vx*t,M=n.z+n.vz*t;!i&&Fn(x,M)===Yt.POND&&(x=n.x,M=n.z,n.vx*=-.2,n.vz*=-.2);let R=qa(x,M,.45,this.snowmen);if(Math.abs(R.x-x)+Math.abs(R.z-M)>.001){let y=Math.hypot(n.vx,n.vz);f&&y>6&&this.ev("bump",{x:R.x,z:R.z})}if(n.x=R.x,n.z=R.z,n.speed=Math.hypot(n.vx,n.vz),n.speed>.4&&!m){let y=Math.atan2(n.vx,n.vz),w=In(n.yaw,y),H=pl(w,-t*11,t*11);n.yaw+=H,f&&(n.turnAcc+=H,n.turnT+=t)}if(e.jump){if(!n.air&&!m&&this.phase!=="carried")n.air=!0,n.dove=!1,n.vy=c?8.2:7.2,n.state="air",n.st=0,n.chainOk=n.landT<.55,this.ev("jump",{x:n.x,z:n.z,snow:c}),this.interact("jump");else if(n.air&&!n.dove){n.dove=!0,n.state="dive",n.st=0,n.vy=Math.max(n.vy,3.5);let y=3.2;n.vx+=Math.sin(n.yaw)*y,n.vz+=Math.cos(n.yaw)*y,this.ev("dive",{x:n.x,z:n.z})}}if(n.air){n.vy-=dl*t,n.y+=n.vy*t;let y=i?o*.55:0;n.y<=y&&(n.y=y,n.air=!1,this.land(c,a,o))}else{let y=i?o*.55:0;n.y+=(y-n.y)*Math.min(1,t*10)}let T={roll:1.25,pancake:1.1,tilt:1,sniff:.8,dig:1,scream:1,shake:.9,buried:.95,bonk:.55,brake:1.7,flop:1.4};T[n.state]&&n.st>=T[n.state]&&(n.state==="dig"&&this.finishDig(),n.state="move",n.st=0);let E=n.state==="move"&&!n.air&&this.phase!=="carried";if(e.scream&&this.phase==="home"&&this.brakes<3&&(n.brakeQ=!0),n.brakeQ&&(this.phase!=="home"||this.brakes>=3)&&(n.brakeQ=!1),n.brakeQ&&!n.air?(n.brakeQ=!1,this.brake()):n.brakeQ||(E&&e.roll?this.doRoll(c,a):E&&e.cute?this.doCute():E&&e.sniff?this.doSniff():E&&e.scream&&this.doScream()),e.zoom&&this.zoom>=1&&n.zoomT<=0&&this.phase==="walk"&&(n.zoomT=7,this.zoom=0,n.turnAcc=0,n.turnT=0,n.zoomDist=0,this.ev("zoomies"),this.stat("zoomies")),n.zoomT>0){if(n.zoomT-=t,n.zoomDist+=n.speed*t,n.zoomDist>4.5){n.zoomDist=0;let y=i&&c?"Snow Zoom!":"Zoom!";this.award(y,i&&c?9:6,{fresh:c})}Math.abs(n.turnAcc)>=rn&&(n.turnAcc=0,n.turnT=0,this.award("Zoomie Loop!",60,{stat:"loop"}),this.ev("loop",{x:n.x,z:n.z})),n.turnT>3.5&&(n.turnAcc*=.5,n.turnT=1.5),n.zoomT<=0&&this.ev("zoomEnd")}if(a&&!n.air&&n.speed>3.5?(n.glideT+=t,n.glideT>.6&&(n.glideT=0,this.award("Ice Glide",12,{stat:"glide"}))):n.glideT=0,i&&!n.air&&n.speed>.6&&c){n.lastPrint+=n.speed*t,n.lastPrint>.55&&(n.lastPrint=0,n.side^=1,this.ev("print",{x:n.x+Math.cos(n.yaw)*(n.side?.12:-.12),z:n.z-Math.sin(n.yaw)*(n.side?.12:-.12),yaw:n.yaw,y:o,zoom:f}));let y=this.freshAt(n.x,n.z);y>=0&&this.fresh[y]===0&&(this.fresh[y]=1)}let P=this.human.trail,N=P[P.length-1];(!N||Math.hypot(N.x-n.x,N.z-n.z)>.7)&&(P.push({x:n.x,z:n.z}),P.length>80&&P.splice(0,P.length-80))}land(t,e,n){let i=this.shiba;if(this.ev("land",{x:i.x,z:i.z,snow:t,ice:e,dive:i.dove,y:n}),this.winter){if(i.dove)t?(i.state="buried",i.st=0,i.vx*=.1,i.vz*=.1,this.award("Snoot Dive!",40,{fresh:!0,stat:"dive"}),this.ev("print",{x:i.x+Math.sin(i.yaw)*.5,z:i.z+Math.cos(i.yaw)*.5,yaw:i.yaw,y:n,big:!0})):e?(i.state="flop",i.st=0,this.award("Belly Slide!",30,{}),i.vx+=Math.sin(i.yaw)*3,i.vz+=Math.cos(i.yaw)*3):(i.state="bonk",i.st=0,this.award("Faceplant",10,{}));else if(t){i.hopChain=i.chainOk?i.hopChain+1:1;let r=i.hopChain;this.award(r>1?`Snow Boing x${r}`:"Snow Boing",10+Math.min(r-1,6)*5,{fresh:!0,stat:"boing"}),this.ev("print",{x:i.x,z:i.z,yaw:i.yaw,y:n,big:!0,hop:!0})}else e?(i.state="flop",i.st=0,i.hopChain=0,this.award("Ice Spin",20,{})):(i.state="move",i.hopChain=0);(i.state==="air"||i.state==="dive")&&(i.state="move")}else i.dove?(i.state="flop",i.st=0,this.award(Fn(i.x,i.z)===Yt.GRASS?"Grass Pounce":"Faceplant",Fn(i.x,i.z)===Yt.GRASS?25:10,{})):(i.state="move",i.hopChain=i.chainOk?i.hopChain+1:1,i.hopChain>=3&&this.award(`Bouncy x${i.hopChain}`,8+i.hopChain*2,{}));i.landT=0}doRoll(t,e){let n=this.shiba;if(n.wet>0&&!this.winter){n.state="shake",n.st=0,n.wet=0,this.award("Big Shake!",40,{stat:"shake"}),this.ev("shake",{x:n.x,z:n.z});for(let i of this.allPeople())ze(i,n)<4.5&&(i.react=1.6,i.reactKind="splash",this.award("Splash!",25,{x:i.x,z:i.z}));return}if(n.speed<1.2&&!t&&(n.ground!==Yt.GRASS||this.winter)){n.state="pancake",n.st=0,this.award("Shiba Pancake",15,{stat:"pancake"}),this.ev("pancake",{x:n.x,z:n.z}),this.interact("roll");return}n.state="roll",n.st=0,t?(this.award("Snow Wiggle",30,{fresh:!0,stat:"wiggle"}),this.ev("print",{x:n.x,z:n.z,yaw:n.yaw+1.57,y:n.depth,big:!0,angel:!0})):!this.winter&&n.ground===Yt.GRASS?this.award("Grass Roll",20,{stat:"wiggle"}):this.award("Roll Over",12,{}),this.ev("roll",{x:n.x,z:n.z,snow:t}),this.interact("roll")}doCute(){let t=this.shiba;t.state="tilt",t.st=0;let e=this.nearDog();if(this.ev("cute",{x:t.x,z:t.z,bow:!!e}),!this.interact("cute")){(!t.cool.cute||t.cool.cute<=0)&&(this.award("Head Tilt",10,{stat:"tilt"}),t.cool.cute=1.2);for(let n of this.allPeople())n.watchT>0&&n.photoT<=0&&ze(n,t)<10&&(n.photoT=7,n.react=1.2,n.reactKind="photo",this.award("Photo!",50,{x:n.x,z:n.z,stat:"photo"}),this.ev("photo",{x:n.x,z:n.z,id:n.id}))}}doSniff(){let t=this.shiba;if(this.interact("sniff")){t.state="sniff",t.st=0,this.ev("sniff",{x:t.x,z:t.z});return}if(this.winter){let e=this.treasures.find(r=>!r.found&&ze(r,t)<1.6);if(e){t.state="dig",t.st=0,t.digging=e,t.yaw=Math.atan2(e.x-t.x,e.z-t.z),this.ev("dig",{x:e.x,z:e.z});return}t.state="sniff",t.st=0,this.revealT=8,this.ev("sniff",{x:t.x,z:t.z,reveal:!0});let n=null,i=30;for(let r of this.treasures)if(!r.found){let a=ze(r,t);a<i&&(i=a,n=r)}this.hintTarget=n,(!t.cool.sniff||t.cool.sniff<=0)&&(this.award("Sniff Sniff",5,{trick:!1}),t.cool.sniff=4)}else t.state="sniff",t.st=0,this.ev("sniff",{x:t.x,z:t.z}),At.beds.find(n=>ze(n,t)<2.6)&&(!t.cool.sniff||t.cool.sniff<=0)?(this.award("Smell the Flowers",15,{}),t.cool.sniff=5):(!t.cool.sniff||t.cool.sniff<=0)&&(this.award("Sniff Sniff",5,{trick:!1}),t.cool.sniff=4)}finishDig(){let t=this.shiba,e=t.digging;if(t.digging=null,!e||e.found)return;e.found=!0,this.found.push(e.kind.id),this.award(e.kind.name+"!",e.kind.pts,{stat:"dig",x:e.x,z:e.z}),e.kind.id==="potato"&&this.stat("potato"),this.ev("found",{x:e.x,z:e.z,kind:e.kind.id,name:e.kind.name});let n=this.treasures.indexOf(e);this.treasures[n]=this.newTreasure()}doScream(){let t=this.shiba;t.state="scream",t.st=0,this.ev("scream",{x:t.x,z:t.z});for(let n of this.pigeons)n.state==="peck"&&Math.hypot(n.x-t.x,n.z-t.z)<9&&this.flyPigeon(n,!0);for(let n of this.squirrels)n.state==="forage"&&Math.hypot(n.x-t.x,n.z-t.z)<10&&(n.state="flee",n.st=0);for(let n of this.allPeople())ze(n,t)<11&&n.kind!=="cyclist"&&(n.watchT=Math.max(n.watchT,3.5),n.react=1,n.reactKind="shock");let e=this.squirrels.find(n=>(n.state==="up"||n.state==="climb")&&Math.hypot(n.tree.x-t.x,n.tree.z-t.z)<3);if(!this.interact("scream")){if(e){this.award("Tree Yell!",25,{});return}(!t.cool.scream||t.cool.scream<=0)&&(this.award("Shiba Scream",12,{stat:"scream"}),t.cool.scream=3)}}brake(){let t=this.shiba;this.brakes++,t.state="brake",t.st=0,t.vx=0,t.vz=0,this.phase="walk",this.timeLeft+=20,this.award(this.brakes===1?"Shiba Brake!":this.brakes===2?"Double Brake!":"Ultimate Brake!",50+this.brakes*25,{stat:"brake",trick:!1}),this.ev("brake",{n:this.brakes,x:t.x,z:t.z}),this.human.act="sigh",this.human.actT=1.6}updateHuman(t){let e=this.human,n=this.shiba;if(e.actT>0&&(e.actT-=t),this.phase==="carried"){let m=Xa.x,f=Xa.z,d=Math.hypot(m-e.x,f-e.z);d>.5&&(e.x+=(m-e.x)/d*2.4*t,e.z+=(f-e.z)/d*2.4*t,e.yaw=Math.atan2(m-e.x,f-e.z)),e.speed=2.4,e.act="carry";return}let i=ze(e,n);this.phase==="home"&&(e.act="call",e.actT=.2);let r=i<3?0:i<6?2.8:i<8.5?5:8;e.actT>0&&e.act==="sigh"&&(r=0);let a=e.trail;for(;a.length>1&&Math.hypot(a[0].x-e.x,a[0].z-e.z)<.8;)a.shift();let o=n.x,c=n.z;a.length>1&&(o=a[0].x,c=a[0].z);let l=Math.hypot(o-e.x,c-e.z);if(r>0&&l>.05){let m=Math.min(l,r*t);e.x+=(o-e.x)/l*m,e.z+=(c-e.z)/l*m,e.yaw+=In(e.yaw,Math.atan2(o-e.x,c-e.z))*Math.min(1,t*8)}else i>.5&&(e.yaw+=In(e.yaw,Math.atan2(n.x-e.x,n.z-e.z))*Math.min(1,t*4));e.speed=r>0?Math.min(r,l/Math.max(t,.001)):0;let h=9,u=ze(e,n);if(n.pull=Math.max(0,u-h+1.5)/1.5,u>h){let m=(n.x-e.x)/u,f=(n.z-e.z)/u,d=u-h;n.x-=m*d*.7,n.z-=f*d*.7,e.x+=m*d*.3,e.z+=f*d*.3;let _=n.vx*m+n.vz*f;_>0&&(n.vx-=m*_*.6,n.vz-=f*_*.6),(!n.cool.pull||n.cool.pull<=0)&&(n.cool.pull=6,n.speed>3&&this.award("Stubborn Pull",8,{trick:!1}))}e.act=r>0?"walk":e.actT>0?e.act:"stand"}allPeople(){return this.kids.length||this.thrower?[...this.people,...this.kids,...this.thrower?[this.thrower]:[]]:this.people}updatePeople(t){let e=this.shiba,n=0,i=e.state!=="move"||e.air||e.zoomT>0;for(let r of this.people){r.coolT-=t,r.photoT-=t,r.react>0&&(r.react-=t);let a=ze(r,e);if(r.kind==="cyclist")if(r.stopT>0)r.stopT-=t,r.moving=!1;else{r.moving=!0;let m=Math.sin(r.yaw),f=Math.cos(r.yaw),d=e.x-r.x,_=e.z-r.z,p=d*m+_*f,g=Math.abs(d*f-_*m),v=r.base;if(p>0&&p<7&&g<1.6&&!e.air&&(v=r.base*.45,r.coolT<=0&&(r.coolT=3,this.ev("bell",{x:r.x,z:r.z}))),a<1.1&&!e.air&&e.state!=="carried"){r.stopT=1.2,this.ev("bell",{x:r.x,z:r.z,hit:!0}),this.combo>0&&(this.combo=0,this.comboT=0,this.ev("comboBreak")),e.state="bonk",e.st=0;let x=6/Math.max(a,.3);e.vx=d*x,e.vz=_*x}r.s+=r.dir*v*t}else r.kind==="owner"&&r.dog&&(r.dog.state==="meet"||r.dog.state==="chase"||r.dog.state==="happy")?(r.moving=!1,r.dog.state==="chase"&&(r.yaw+=In(r.yaw,Math.atan2(r.dog.x-r.x,r.dog.z-r.z))*Math.min(1,t*4))):r.watchT>0?(r.watchT-=t,r.moving=!1,r.yaw+=In(r.yaw,Math.atan2(e.x-r.x,e.z-r.z))*Math.min(1,t*5)):(r.moving=!0,i&&a<7.5&&r.coolT<=0&&r.kind!=="jogger"&&(r.watchT=4+r.seed*3,r.coolT=14),r.s+=r.dir*r.speed*t);r.watchT>0&&a<10&&n++,!r.path.closed&&(r.s<=0||r.s>=r.path.len)&&(r.dir*=-1,r.s=pl(r.s,0,r.path.len),r.kind==="cyclist"&&(r.lane=r.dir*.8));let o=vr(r.path,r.s),c=-o.dz,l=o.dx,h=o.x+c*r.lane,u=o.z+l*r.lane;r.moving&&(r.yaw+=In(r.yaw,Math.atan2(o.dx*r.dir,o.dz*r.dir))*Math.min(1,t*8),r.walkPh+=t*(r.kind==="cyclist"?r.base*1.1:r.kind==="jogger"?9:6.5)),r.x+=(h-r.x)*Math.min(1,t*6),r.z+=(u-r.z)*Math.min(1,t*6)}for(let r of this.kids)r.watchT>0&&(r.watchT-=t,n+=ze(r,e)<10?1:0),r.react>0&&(r.react-=t),r.photoT-=t;if(this.thrower){let r=this.thrower;r.watchT>0&&(r.watchT-=t,n+=ze(r,e)<10?1:0),r.react>0&&(r.react-=t),r.photoT-=t}this.watchers=n}updateWinter(t){let e=this.shiba;this.revealT>0&&(this.revealT-=t);for(let n of this.snowmen){if(n.smashT>0){n.smashT-=t,n.smashT<=0&&(n.solid=!0,this.ev("rebuilt",{x:n.x,z:n.z}));continue}e.zoomT>0&&e.speed>5&&Math.hypot(n.x-e.x,n.z-e.z)<1.5&&(n.solid=!1,n.smashT=25,this.award("Snowman Smoosh!",45,{stat:"smoosh",x:n.x,z:n.z}),this.ev("smoosh",{x:n.x,z:n.z}))}for(let n of this.kids){let i=ze(n,e);if(n.yaw+=In(n.yaw,Math.atan2(e.x-n.x,e.z-n.z))*Math.min(1,t*3),n.windT>0){n.windT-=t,n.windT<=0&&this.throwBall(n);continue}n.throwT-=t,n.throwT<=0&&i<15&&i>3&&this.phase==="walk"&&!this.attract?(n.windT=.5,n.throwT=5+this.r()*4,this.ev("windup",{x:n.x,z:n.z})):n.throwT<=0&&(n.throwT=1),i<9&&(e.state!=="move"||e.air)&&(n.watchT=Math.max(n.watchT,2))}for(let n of this.snowballs){n.t+=t;let i=Math.min(1,n.t/n.T);if(n.x=n.x0+(n.x1-n.x0)*i,n.z=n.z0+(n.z1-n.z0)*i,n.y=1.3+(.6-1.3)*i+4*n.h*i*(1-i),i>=1){n.done=!0;let r=Math.hypot(e.x-n.x,e.z-n.z);r<1.5&&e.y>.45&&e.air?(this.award("Snowball Catch!",60,{stat:"catch"}),this.ev("catch",{x:e.x,z:e.z})):r<1&&e.state!=="carried"?(e.state==="move"&&(e.state="bonk",e.st=.25),this.award("Bonk! (still cute)",6,{trick:!1}),this.ev("splat",{x:n.x,z:n.z,y:.6,hit:!0})):this.ev("splat",{x:n.x,z:n.z,y:ni(n.x,n.z)*.6})}}this.snowballs=this.snowballs.filter(n=>!n.done)}throwBall(t){let e=this.shiba,n=ze(t,e),i=.75+n*.035,r=e.x+e.vx*i*.8+(this.r()-.5)*1.2,a=e.z+e.vz*i*.8+(this.r()-.5)*1.2;this.snowballs.push({x0:t.x,z0:t.z,x1:r,z1:a,x:t.x,z:t.z,y:1.3,t:0,T:i,h:.8+n*.06,done:!1}),this.ev("throw",{x:t.x,z:t.z})}nearDog(){let t=this.shiba,e=null,n=3.4;for(let i of this.dogs){let r=ze(i,t);r<n&&i.state!=="sulk"&&(n=r,e=i)}return e}interact(t){if(this.winter)return!1;let e=this.nearDog();if(!e)return!1;let n=this.shiba;if(e.coolT>0&&e.state!=="meet")return!1;if(e.state!=="meet"&&(e.state="meet",e.st=0,e.step=0,e.misses=0),e.st=0,e.met||(e.met=!0,this.newPals.push({id:e.id,met:!0}),this.ev("met",{id:e.id,name:e.def.name})),e.best)return this.award(`${e.def.name} is happy!`,20,{}),this.ev("heart",{x:e.x,z:e.z,id:e.id}),this.startChase(e),!0;let i=e.def.likes[e.step];return t===i?(e.step++,e.hearts=e.step,e.wag=1.5,this.ev("heart",{x:e.x,z:e.z,id:e.id,n:e.step}),t==="scream"&&e.def.mood==="loud"&&this.ev("howl",{x:e.x,z:e.z}),e.step>=e.def.likes.length?(e.best=!0,this.stat("bestPal"),e.def.mood==="loud"&&this.stat("screamoff"),this.newPals.push({id:e.id,best:!0}),this.award(`Best Pals with ${e.def.name}!`,150,{x:e.x,z:e.z}),this.ev("bestPal",{id:e.id,name:e.def.name,x:e.x,z:e.z}),this.startChase(e)):this.award(`${e.def.name} likes that`,30,{x:e.x,z:e.z,stat:"pal"})):(e.misses++,e.step=0,e.hearts=0,e.hintT=6,this.ev("meh",{x:e.x,z:e.z,id:e.id,name:e.def.name,want:i}),e.misses>=3&&(e.state="sulk",e.st=0,e.coolT=20,this.ev("sulk",{id:e.id,name:e.def.name,x:e.x,z:e.z}))),!0}startChase(t){t.state="chase",t.st=0,t.chaseT=8,t.chaseAcc=0,this.ev("chase",{id:t.id,name:t.def.name})}updateSummer(t){let e=this.shiba,n=this.r;for(let a of this.dogs){a.st+=t,a.coolT>0&&(a.coolT-=t),a.wag>0&&(a.wag-=t),a.hintT>0&&(a.hintT-=t),a.bark>0&&(a.bark-=t);let o=ze(a,e),c=a.def.shape.size,l=a.x,h=a.z,u=0;if(a.state==="chase"?(a.chaseT-=t,l=e.x,h=e.z,u=Math.max(4.5,Math.min(e.speed*.92,9)),o<1&&(u=0),o<6&&(a.chaseAcc+=t,a.chaseAcc>=1&&(a.chaseAcc=0,this.award("Chase!",15,{x:a.x,z:a.z}))),a.chaseT<=0&&(a.state="happy",a.st=0,this.stat("chase"),this.award("What a game!",40,{x:a.x,z:a.z}))):a.state==="happy"?a.st>1.5&&(a.state="walk",a.coolT=12):a.state==="meet"?(a.yaw+=In(a.yaw,Math.atan2(e.x-a.x,e.z-a.z))*Math.min(1,t*6),(o>6||a.st>9)&&(a.state="walk",a.coolT=2)):a.state==="sulk"?(a.st>2.5&&(a.state="walk"),a.owner||(l=a.x+(a.x-e.x),h=a.z+(a.z-e.z),u=2)):o<3.2&&a.coolT<=0&&e.state!=="carried"&&(a.state="meet",a.st=0,a.step=0,this.ev("dogNotice",{id:a.id,name:a.def.name,x:a.x,z:a.z,best:a.best})),a.owner&&a.state!=="chase"){let f=a.owner,d=1.6+c*.6,_=f.x-Math.sin(f.yaw)*d+Math.cos(f.yaw)*.9,p=f.z-Math.cos(f.yaw)*d-Math.sin(f.yaw)*.9;if(a.state==="meet")Math.hypot(e.x-f.x,e.z-f.z)<3.8&&(l=a.x+(e.x-a.x)*.2,h=a.z+(e.z-a.z)*.2,u=o>1.8?2:0);else{l=_,h=p;let g=Math.hypot(l-a.x,h-a.z);u=g>.3?Math.min(6,g*3):0}}else!a.owner&&(a.state==="walk"||a.state==="sulk")?((Math.hypot(a.tx-a.x,a.tz-a.z)<.6||a.st>7)&&(a.st=0,a.tx=se.x0+3+n()*(se.x1-se.x0-6),a.tz=se.z0+3+n()*(se.z1-se.z0-6)),a.state==="walk"&&(l=a.tx,h=a.tz,u=n()<.002?0:2.4)):a.state==="meet"&&!a.owner&&(l=e.x,h=e.z,u=o>1.8?2.5:0);let m=Math.hypot(l-a.x,h-a.z);if(u>0&&m>.05){let f=Math.min(m,u*t),d=a.x+(l-a.x)/m*f,_=a.z+(h-a.z)/m*f,p=qa(d,_,.35*c);Fn(p.x,p.z)!==Yt.POND&&(a.x=p.x,a.z=p.z),a.state!=="meet"&&(a.yaw+=In(a.yaw,Math.atan2(l-a.x,h-a.z))*Math.min(1,t*8)),a.speed=u,a.walkPh+=t*u*2.6/Math.max(.5,a.def.shape.leg+.3)}else a.speed=0;if((a.state==="happy"||a.wag>1.2)&&a.y<=0&&(a.vy=3.5),(a.y>0||a.vy>0)&&(a.vy-=dl*t,a.y+=a.vy*t,a.y<0&&(a.y=0,a.vy=0)),o<.8+.3*c&&o>.001){let f=(.8+.3*c-o)*.5;a.x+=(a.x-e.x)/o*f,a.z+=(a.z-e.z)/o*f}}for(let a of this.squirrels){a.st+=t;let o=Math.hypot(a.x-e.x,a.z-e.z);if(a.state==="forage")if(o<6.5&&e.speed>2.5)a.state="flee",a.st=0,this.ev("squeak",{x:a.x,z:a.z});else{if(a.st>1.5+n()*2){a.st=0;let c=n()*rn,l=2+n()*4;a.tx=a.tree.x+Math.cos(c)*l,a.tz=a.tree.z+Math.sin(c)*l}this.moveCritter(a,a.tx,a.tz,2.2,t)}else a.state==="flee"?this.moveCritter(a,a.tree.x,a.tree.z,8.5,t,.6)&&(a.state="climb",a.st=0):a.state==="climb"?(a.y=Math.min(3.2,a.y+t*5),!a.awarded&&Math.hypot(a.tree.x-e.x,a.tree.z-e.z)<2.6&&(a.awarded=!0,this.award("Treed it!",40,{stat:"treed",x:a.tree.x,z:a.tree.z})),a.y>=3.2&&(a.state="up",a.st=0)):a.state==="up"?(!a.awarded&&Math.hypot(a.tree.x-e.x,a.tree.z-e.z)<2.4&&(a.awarded=!0,this.award("Treed it!",40,{stat:"treed",x:a.tree.x,z:a.tree.z})),a.st>9&&Math.hypot(a.tree.x-e.x,a.tree.z-e.z)>7&&(a.state="down",a.st=0)):a.state==="down"&&(a.y=Math.max(0,a.y-t*3),a.y<=0&&(a.state="forage",a.st=0,a.awarded=!1,a.x=a.tree.x+.8,a.z=a.tree.z+.6,a.tx=a.x+2,a.tz=a.z));a.hop+=t*12}for(let a of this.pigeons)if(a.st+=t,a.state==="peck")Math.hypot(a.x-e.x,a.z-e.z)<2.6&&e.speed>2?this.flyPigeon(a,!1):a.st>1+n()*3&&(a.st=0,a.yaw=n()*rn);else if(a.state==="fly")a.x+=a.vx*t,a.z+=a.vz*t,a.y+=a.vy*t,a.vy=Math.max(1.5,a.vy-t*2),a.st>3&&(a.state="away",a.st=0);else if(a.state==="away")a.st>14&&Math.hypot(a.hx-e.x,a.hz-e.z)>8&&(a.state="land",a.st=0,a.x=a.hx+(n()-.5)*10,a.z=a.hz-6,a.y=8);else if(a.state==="land"){let o=Math.hypot(a.hx-a.x,a.hz-a.z),c=Math.min(1,t*1.5);a.x+=(a.hx-a.x)*c,a.z+=(a.hz-a.z)*c,a.y+=(0-a.y)*c,a.yaw=Math.atan2(a.hx-a.x,a.hz-a.z),o<.2&&a.y<.1&&(a.state="peck",a.y=0,a.st=0)}for(let a of this.sprinklers)a.t+=t,a.ang+=t*1.6,Math.hypot(a.x-e.x,a.z-e.z)<4.2&&!e.carried&&(e.wet<=0&&this.ev("wet"),e.wet=12,e.speed>4&&(e.sprT+=t,e.sprT>.6&&(e.sprT=0,this.award("Sprinkler Zoom!",14,{stat:"sprinkler"}))));let i=this.thrower;if(i){i.yaw+=In(i.yaw,Math.atan2(e.x-i.x,e.z-i.z))*Math.min(1,t*3);let a=ze(i,e);this.frisbee||(i.throwT-=t,i.throwT<=0&&a<20&&a>5&&!this.attract&&this.phase==="walk"?(this.throwFrisbee(i),i.throwT=12):i.throwT<=0&&(i.throwT=2)),a<9&&(e.state!=="move"||e.air)&&(i.watchT=Math.max(i.watchT,2))}let r=this.frisbee;if(r)if(r.t+=t,r.state==="fly"){let a=Math.min(1,r.t/r.T);r.x=r.x0+(r.x1-r.x0)*a,r.z=r.z0+(r.z1-r.z0)*a,r.y=1.5+2.2*Math.sin(a*Math.PI)*(1-a*.4)-a*.6,r.spin+=t*20;let o=Math.hypot(e.x-r.x,e.z-r.z);a>.55&&o<1.5&&e.air&&Math.abs(e.y+.7-r.y)<1.1?(r.state="held",r.t=0,this.award("Frisbee Catch!",80,{stat:"frisbee"}),this.ev("frisbeeCatch",{x:e.x,z:e.z})):a>=1&&(r.state="ground",r.t=0,r.y=.05,this.ev("frisbeeLand",{x:r.x,z:r.z}))}else r.state==="held"?(r.x=e.x+Math.sin(e.yaw)*.7,r.z=e.z+Math.cos(e.yaw)*.7,r.y=e.y+.55,i&&ze(e,i)<2.5?(this.award("Good Return!",40,{}),i.react=1.2,i.reactKind="cheer",this.frisbee=null):r.t>10&&(this.frisbee=null)):r.state==="ground"&&r.t>4&&(this.frisbee=null)}moveCritter(t,e,n,i,r,a=.2){let o=Math.hypot(e-t.x,n-t.z);if(o<a)return!0;let c=Math.min(o,i*r);return t.x+=(e-t.x)/o*c,t.z+=(n-t.z)/o*c,t.yaw=Math.atan2(e-t.x,n-t.z),!1}flyPigeon(t,e){t.state="fly",t.st=0;let n=this.shiba,i=Math.atan2(t.x-n.x,t.z-n.z)+(this.r()-.5)*1.2;t.vx=Math.sin(i)*6,t.vz=Math.cos(i)*6,t.vy=4,t.yaw=i,this.ev("flap",{x:t.x,z:t.z}),this.award(e?"Pigeon Panic":"Pigeon Scatter",5,{stat:"pigeon",x:t.x,z:t.z})}throwFrisbee(t){let e=this.shiba,n=ze(t,e),i=1.3+n*.04,r=e.x+e.vx*i*.6,a=e.z+e.vz*i*.6;this.frisbee={state:"fly",x0:t.x,z0:t.z,x1:r,z1:a,x:t.x,z:t.z,y:1.5,t:0,T:i,spin:0},t.react=.8,t.reactKind="throw",this.ev("frisbeeThrow",{x:t.x,z:t.z})}results(){let t=Math.floor(this.score/20);return{score:this.score,treats:t,stats:{...this.stats},found:[...this.found],newPals:[...this.newPals],maxCombo:this.maxCombo,brakes:this.brakes,mode:this.mode,time:this.t}}};var rf=0,ml=1,af=2;var Xh=1,Tc=2,qn=3,xi=0,en=1,bn=2,di=0,pi=1,$r=2,gl=3,xl=4,of=5,Ni=100,cf=101,lf=102,_l=103,vl=104,hf=200,uf=201,ff=202,df=203,zo=204,Do=205,pf=206,mf=207,gf=208,xf=209,_f=210,vf=211,yf=212,Mf=213,bf=214,Sf=0,wf=1,Ef=2,Zr=3,Tf=4,Af=5,Rf=6,Cf=7,Ac=0,Pf=1,Lf=2,mi=0,If=1,zf=2,Df=3,Rc=4,Nf=5,Uf=6,Of=7;var qh=300,xs=301,_s=302,No=303,Uo=304,Ea=306,Oo=1e3,Sn=1001,ko=1002,Be=1003,yl=1004;var Us=1005;var tn=1006,Za=1007;var $n=1008;var gi=1009,kf=1010,Ff=1011,Cc=1012,Yh=1013,fi=1014,Dn=1015,Ys=1016,$h=1017,Zh=1018,Oi=1020,Bf=1021,wn=1023,Hf=1024,Vf=1025,ki=1026,vs=1027,Jh=1028,Kh=1029,Gf=1030,jh=1031,Qh=1033,Ja=33776,Ka=33777,ja=33778,Qa=33779,Ml=35840,bl=35841,Sl=35842,wl=35843,tu=36196,El=37492,Tl=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Ll=37812,Il=37813,zl=37814,Dl=37815,Nl=37816,Ul=37817,Ol=37818,kl=37819,Fl=37820,Bl=37821,to=36492,Hl=36494,Vl=36495,Wf=36283,Gl=36284,Wl=36285,Xl=36286;var Jr=2300,Kr=2301,eo=2302,ql=2400,Yl=2401,$l=2402;var Xf=3200,qf=3201,eu=0,Yf=1,ui="",cn="srgb",bi="srgb-linear",Pc="display-p3",Ta="display-p3-linear",jr="linear",re="srgb",Qr="rec709",ta="p3";var Zi=7680;var Zl=519,$f=512,Zf=513,Jf=514,nu=515,Kf=516,jf=517,Qf=518,td=519,Jl=35044;var Kl="300 es",Fo=1035,Zn=2e3,ea=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var no=Math.PI/180,Bo=180/Math.PI;function rr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function He(s,t,e){return Math.max(t,Math.min(e,s))}function ed(s,t){return(s%t+t)%t}function io(s,t,e){return(1-e)*s+e*t}function jl(s){return(s&s-1)===0&&s!==0}function Ho(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Os(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var lt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class s{constructor(t,e,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],m=n[2],f=n[5],d=n[8],_=i[0],p=i[3],g=i[6],v=i[1],x=i[4],M=i[7],R=i[2],T=i[5],E=i[8];return r[0]=a*_+o*v+c*R,r[3]=a*p+o*x+c*T,r[6]=a*g+o*M+c*E,r[1]=l*_+h*v+u*R,r[4]=l*p+h*x+u*T,r[7]=l*g+h*M+u*E,r[2]=m*_+f*v+d*R,r[5]=m*p+f*x+d*T,r[8]=m*g+f*M+d*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,m=o*c-h*r,f=l*r-a*c,d=e*u+n*m+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(i*l-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=m*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},so=new Ut;function iu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function na(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nd(){let s=na("canvas");return s.style.display="block",s}var Ql={};function id(s){s in Ql||(Ql[s]=!0,console.warn(s))}var th=new Ut().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),eh=new Ut().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),br={[bi]:{transfer:jr,primaries:Qr,toReference:s=>s,fromReference:s=>s},[cn]:{transfer:re,primaries:Qr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ta]:{transfer:jr,primaries:ta,toReference:s=>s.applyMatrix3(eh),fromReference:s=>s.applyMatrix3(th)},[Pc]:{transfer:re,primaries:ta,toReference:s=>s.convertSRGBToLinear().applyMatrix3(eh),fromReference:s=>s.applyMatrix3(th).convertLinearToSRGB()}},sd=new Set([bi,Ta]),te={enabled:!0,_workingColorSpace:bi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!sd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=br[t].toReference,i=br[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return br[s].primaries},getTransfer:function(s){return s===ui?jr:br[s].transfer}};function ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ro(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ji,ia=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=na("canvas")),Ji.width=t.width,Ji.height=t.height;let n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rd=0,sa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ao(i[a].image)):r.push(ao(i[a]))}else r=ao(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ao(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ia.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ad=0,nn=class s extends _i{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Sn,i=Sn,r=tn,a=$n,o=wn,c=gi,l=s.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=rr(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oo:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case ko:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oo:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case ko:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=qh;nn.DEFAULT_ANISOTROPY=1;var Ue=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],m=c[1],f=c[5],d=c[9],_=c[2],p=c[6],g=c[10];if(Math.abs(h-m)<.01&&Math.abs(u-_)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+_)<.1&&Math.abs(d+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,M=(f+1)/2,R=(g+1)/2,T=(h+m)/4,E=(u+_)/4,P=(d+p)/4;return x>M&&x>R?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=E/n):M>R?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=P/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=P/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-d)*(p-d)+(u-_)*(u-_)+(m-h)*(m-h));return Math.abs(v)<.001&&(v=1),this.x=(p-d)/v,this.y=(u-_)/v,this.z=(m-h)/v,this.w=Math.acos((l+f+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends _i{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new nn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new sa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Vo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Go=class extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Be,this.minFilter=Be,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],m=r[a+0],f=r[a+1],d=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=m,t[e+1]=f,t[e+2]=d,t[e+3]=_;return}if(u!==_||c!==m||l!==f||h!==d){let p=1-o,g=c*m+l*f+h*d+u*_,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let R=Math.sqrt(x),T=Math.atan2(R,g*v);p=Math.sin(p*T)/R,o=Math.sin(o*T)/R}let M=o*v;if(c=c*p+m*M,l=l*p+f*M,h=h*p+d*M,u=u*p+_*M,p===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=R,l*=R,h*=R,u*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],m=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+h*u+c*f-l*m,t[e+1]=c*d+h*m+l*u-o*f,t[e+2]=l*d+h*f+o*m-c*u,t[e+3]=h*d-o*u-c*m-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),m=c(n/2),f=c(i/2),d=c(r/2);switch(a){case"XYZ":this._x=m*h*u+l*f*d,this._y=l*f*u-m*h*d,this._z=l*h*d+m*f*u,this._w=l*h*u-m*f*d;break;case"YXZ":this._x=m*h*u+l*f*d,this._y=l*f*u-m*h*d,this._z=l*h*d-m*f*u,this._w=l*h*u+m*f*d;break;case"ZXY":this._x=m*h*u-l*f*d,this._y=l*f*u+m*h*d,this._z=l*h*d+m*f*u,this._w=l*h*u-m*f*d;break;case"ZYX":this._x=m*h*u-l*f*d,this._y=l*f*u+m*h*d,this._z=l*h*d-m*f*u,this._w=l*h*u+m*f*d;break;case"YZX":this._x=m*h*u+l*f*d,this._y=l*f*u+m*h*d,this._z=l*h*d-m*f*u,this._w=l*h*u-m*f*d;break;case"XZY":this._x=m*h*u-l*f*d,this._y=l*f*u-m*h*d,this._z=l*h*d+m*f*u,this._w=l*h*u+m*f*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],m=n+o+u;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,m=Math.sin(e*h)/l;return this._w=a*u+this._w*m,this._x=n*u+this._x*m,this._y=i*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oo.copy(this).projectOnVector(t),this.sub(oo)}reflect(t){return this.sub(oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oo=new C,nh=new Nn,Kn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sr.copy(n.boundingBox)),Sr.applyMatrix4(t.matrixWorld),this.union(Sr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),wr.subVectors(this.max,ks),Ki.subVectors(t.a,ks),ji.subVectors(t.b,ks),Qi.subVectors(t.c,ks),ri.subVectors(ji,Ki),ai.subVectors(Qi,ji),Ri.subVectors(Ki,Qi);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Ri.z,Ri.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Ri.z,0,-Ri.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Ri.y,Ri.x,0];return!co(e,Ki,ji,Qi,wr)||(e=[1,0,0,0,1,0,0,0,1],!co(e,Ki,ji,Qi,wr))?!1:(Er.crossVectors(ri,ai),e=[Er.x,Er.y,Er.z],co(e,Ki,ji,Qi,wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Hn=[new C,new C,new C,new C,new C,new C,new C,new C],vn=new C,Sr=new Kn,Ki=new C,ji=new C,Qi=new C,ri=new C,ai=new C,Ri=new C,ks=new C,wr=new C,Er=new C,Ci=new C;function co(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ci.fromArray(s,r);let o=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var od=new Kn,Fs=new C,lo=new C,vi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):od.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(lo)),this.expandByPoint(Fs.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Vn=new C,ho=new C,Tr=new C,oi=new C,uo=new C,Ar=new C,fo=new C,aa=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ho.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),oi.copy(this.origin).sub(ho);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Tr),o=oi.dot(this.direction),c=-oi.dot(Tr),l=oi.lengthSq(),h=Math.abs(1-a*a),u,m,f,d;if(h>0)if(u=a*c-o,m=a*o-c,d=r*h,u>=0)if(m>=-d)if(m<=d){let _=1/h;u*=_,m*=_,f=u*(u+a*m+2*o)+m*(a*u+m+2*c)+l}else m=r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*c)+l;else m=-r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*c)+l;else m<=-d?(u=Math.max(0,-(-a*r+o)),m=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+m*(m+2*c)+l):m<=d?(u=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+l):(u=Math.max(0,-(a*r+o)),m=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+m*(m+2*c)+l);else m=a>0?-r:r,u=Math.max(0,-(a*m+o)),f=-u*u+m*(m+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ho).addScaledVector(Tr,m),f}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);let n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return l>=0?(n=(t.min.x-m.x)*l,i=(t.max.x-m.x)*l):(n=(t.max.x-m.x)*l,i=(t.min.x-m.x)*l),h>=0?(r=(t.min.y-m.y)*h,a=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,a=(t.min.y-m.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-m.z)*u,c=(t.max.z-m.z)*u):(o=(t.max.z-m.z)*u,c=(t.min.z-m.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,i,r){uo.subVectors(e,t),Ar.subVectors(n,t),fo.crossVectors(uo,Ar);let a=this.direction.dot(fo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,t);let c=o*this.direction.dot(Ar.crossVectors(oi,Ar));if(c<0)return null;let l=o*this.direction.dot(uo.cross(oi));if(l<0||c+l>a)return null;let h=-o*oi.dot(fo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class s{constructor(t,e,n,i,r,a,o,c,l,h,u,m,f,d,_,p){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,m,f,d,_,p)}set(t,e,n,i,r,a,o,c,l,h,u,m,f,d,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=m,g[3]=f,g[7]=d,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ts.setFromMatrixColumn(t,0).length(),r=1/ts.setFromMatrixColumn(t,1).length(),a=1/ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=a*h,f=a*u,d=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+d*l,e[5]=m-_*l,e[9]=-o*c,e[2]=_-m*l,e[6]=d+f*l,e[10]=a*c}else if(t.order==="YXZ"){let m=c*h,f=c*u,d=l*h,_=l*u;e[0]=m+_*o,e[4]=d*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-d,e[6]=_+m*o,e[10]=a*c}else if(t.order==="ZXY"){let m=c*h,f=c*u,d=l*h,_=l*u;e[0]=m-_*o,e[4]=-a*u,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*h,e[9]=_-m*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let m=a*h,f=a*u,d=o*h,_=o*u;e[0]=c*h,e[4]=d*l-f,e[8]=m*l+_,e[1]=c*u,e[5]=_*l+m,e[9]=f*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let m=a*c,f=a*l,d=o*c,_=o*l;e[0]=c*h,e[4]=_-m*u,e[8]=d*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+d,e[10]=m-_*u}else if(t.order==="XZY"){let m=a*c,f=a*l,d=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=m*u+_,e[5]=a*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=o*h,e[10]=_*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,ld)}lookAt(t,e,n){let i=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ci.crossVectors(n,an),ci.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ci.crossVectors(n,an)),ci.normalize(),Rr.crossVectors(an,ci),i[0]=ci.x,i[4]=Rr.x,i[8]=an.x,i[1]=ci.y,i[5]=Rr.y,i[9]=an.y,i[2]=ci.z,i[6]=Rr.z,i[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],m=n[9],f=n[13],d=n[2],_=n[6],p=n[10],g=n[14],v=n[3],x=n[7],M=n[11],R=n[15],T=i[0],E=i[4],P=i[8],N=i[12],y=i[1],w=i[5],H=i[9],Y=i[13],L=i[2],W=i[6],G=i[10],J=i[14],q=i[3],$=i[7],et=i[11],st=i[15];return r[0]=a*T+o*y+c*L+l*q,r[4]=a*E+o*w+c*W+l*$,r[8]=a*P+o*H+c*G+l*et,r[12]=a*N+o*Y+c*J+l*st,r[1]=h*T+u*y+m*L+f*q,r[5]=h*E+u*w+m*W+f*$,r[9]=h*P+u*H+m*G+f*et,r[13]=h*N+u*Y+m*J+f*st,r[2]=d*T+_*y+p*L+g*q,r[6]=d*E+_*w+p*W+g*$,r[10]=d*P+_*H+p*G+g*et,r[14]=d*N+_*Y+p*J+g*st,r[3]=v*T+x*y+M*L+R*q,r[7]=v*E+x*w+M*W+R*$,r[11]=v*P+x*H+M*G+R*et,r[15]=v*N+x*Y+M*J+R*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],m=t[10],f=t[14],d=t[3],_=t[7],p=t[11],g=t[15];return d*(+r*c*u-i*l*u-r*o*m+n*l*m+i*o*f-n*c*f)+_*(+e*c*f-e*l*m+r*a*m-i*a*f+i*l*h-r*c*h)+p*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+g*(-i*o*h-e*c*u+e*o*m+i*a*u-n*a*m+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],m=t[10],f=t[11],d=t[12],_=t[13],p=t[14],g=t[15],v=u*p*l-_*m*l+_*c*f-o*p*f-u*c*g+o*m*g,x=d*m*l-h*p*l-d*c*f+a*p*f+h*c*g-a*m*g,M=h*_*l-d*u*l+d*o*f-a*_*f-h*o*g+a*u*g,R=d*u*c-h*_*c-d*o*m+a*_*m+h*o*p-a*u*p,T=e*v+n*x+i*M+r*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=v*E,t[1]=(_*m*r-u*p*r-_*i*f+n*p*f+u*i*g-n*m*g)*E,t[2]=(o*p*r-_*c*r+_*i*l-n*p*l-o*i*g+n*c*g)*E,t[3]=(u*c*r-o*m*r-u*i*l+n*m*l+o*i*f-n*c*f)*E,t[4]=x*E,t[5]=(h*p*r-d*m*r+d*i*f-e*p*f-h*i*g+e*m*g)*E,t[6]=(d*c*r-a*p*r-d*i*l+e*p*l+a*i*g-e*c*g)*E,t[7]=(a*m*r-h*c*r+h*i*l-e*m*l-a*i*f+e*c*f)*E,t[8]=M*E,t[9]=(d*u*r-h*_*r-d*n*f+e*_*f+h*n*g-e*u*g)*E,t[10]=(a*_*r-d*o*r+d*n*l-e*_*l-a*n*g+e*o*g)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*E,t[12]=R*E,t[13]=(h*_*i-d*u*i+d*n*m-e*_*m-h*n*p+e*u*p)*E,t[14]=(d*o*i-a*_*i-d*n*c+e*_*c+a*n*p-e*o*p)*E,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*m+e*o*m)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,m=r*l,f=r*h,d=r*u,_=a*h,p=a*u,g=o*u,v=c*l,x=c*h,M=c*u,R=n.x,T=n.y,E=n.z;return i[0]=(1-(_+g))*R,i[1]=(f+M)*R,i[2]=(d-x)*R,i[3]=0,i[4]=(f-M)*T,i[5]=(1-(m+g))*T,i[6]=(p+v)*T,i[7]=0,i[8]=(d+x)*E,i[9]=(p-v)*E,i[10]=(1-(m+_))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ts.set(i[0],i[1],i[2]).length(),a=ts.set(i[4],i[5],i[6]).length(),o=ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],yn.copy(this);let l=1/r,h=1/a,u=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,e.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=Zn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),m=(n+i)/(n-i),f,d;if(o===Zn)f=-(a+r)/(a-r),d=-2*a*r/(a-r);else if(o===ea)f=-a/(a-r),d=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Zn){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),m=(e+t)*l,f=(n+i)*h,d,_;if(o===Zn)d=(a+r)*u,_=-2*u;else if(o===ea)d=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ts=new C,yn=new ae,cd=new C(0,0,0),ld=new C(1,1,1),ci=new C,Rr=new C,an=new C,ih=new ae,sh=new Nn,Un=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],m=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var oa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hd=0,rh=new C,es=new Nn,Gn=new ae,Cr=new C,Bs=new C,ud=new C,fd=new Nn,ah=new C(1,0,0),oh=new C(0,1,0),ch=new C(0,0,1),dd={type:"added"},pd={type:"removed"},po={type:"childadded",child:null},mo={type:"childremoved",child:null},Te=class s extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Un,n=new Nn,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new Ut}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.multiply(es),this}rotateOnWorldAxis(t,e){return es.setFromAxisAngle(t,e),this.quaternion.premultiply(es),this}rotateX(t){return this.rotateOnAxis(ah,t)}rotateY(t){return this.rotateOnAxis(oh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ah,t)}translateY(t){return this.translateOnAxis(oh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cr.copy(t):Cr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Bs,Cr,this.up):Gn.lookAt(Cr,Bs,this.up),this.quaternion.setFromRotationMatrix(Gn),i&&(Gn.extractRotation(i.matrixWorld),es.setFromRotationMatrix(Gn),this.quaternion.premultiply(es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(dd),po.child=t,this.dispatchEvent(po),po.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),mo.child=t,this.dispatchEvent(mo),mo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,ud),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,fd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),m=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Te.DEFAULT_UP=new C(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new C,Wn=new C,go=new C,Xn=new C,ns=new C,is=new C,lh=new C,xo=new C,_o=new C,vo=new C,fs=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mn.subVectors(t,e),i.cross(Mn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Mn.subVectors(i,e),Wn.subVectors(n,e),go.subVectors(t,e);let a=Mn.dot(Mn),o=Mn.dot(Wn),c=Mn.dot(go),l=Wn.dot(Wn),h=Wn.dot(go),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let m=1/u,f=(l*c-o*h)*m,d=(a*h-o*c)*m;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(a,Xn.y),c.addScaledVector(o,Xn.z),c)}static isFrontFacing(t,e,n,i){return Mn.subVectors(n,e),Wn.subVectors(t,e),Mn.cross(Wn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Mn.cross(Wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ns.subVectors(i,n),is.subVectors(r,n),xo.subVectors(t,n);let c=ns.dot(xo),l=is.dot(xo);if(c<=0&&l<=0)return e.copy(n);_o.subVectors(t,i);let h=ns.dot(_o),u=is.dot(_o);if(h>=0&&u<=h)return e.copy(i);let m=c*u-h*l;if(m<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ns,a);vo.subVectors(t,r);let f=ns.dot(vo),d=is.dot(vo);if(d>=0&&f<=d)return e.copy(r);let _=f*l-c*d;if(_<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(is,o);let p=h*d-f*u;if(p<=0&&u-h>=0&&f-d>=0)return lh.subVectors(r,i),o=(u-h)/(u-h+(f-d)),e.copy(i).addScaledVector(lh,o);let g=1/(p+_+m);return a=_*g,o=m*g,e.copy(n).addScaledVector(ns,a).addScaledVector(is,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function yo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=te.workingColorSpace){if(t=ed(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yo(a,r,t+1/3),this.g=yo(a,r,t),this.b=yo(a,r,t-1/3)}return te.toWorkingColorSpace(this,i),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=ro(t.r),this.g=ro(t.g),this.b=ro(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return te.fromWorkingColorSpace(Ye.copy(this),t),Math.round(He(Ye.r*255,0,255))*65536+Math.round(He(Ye.g*255,0,255))*256+Math.round(He(Ye.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Ye.copy(this),e);let n=Ye.r,i=Ye.g,r=Ye.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=cn){te.fromWorkingColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,i=Ye.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(Pr);let n=io(li.h,Pr.h,e),i=io(li.s,Pr.s,e),r=io(li.l,Pr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Rt;Rt.NAMES=su;var md=0,yi=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=pi,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zo,this.blendDst=Do,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Do&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ys=class extends yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new C,Lr=new lt,Ee=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return id("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Os(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jl&&(t.usage=this.usage),t}};var ca=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var la=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},gd=0,dn=new ae,Mo=new Te,ss=new C,on=new Kn,Hs=new Kn,Ne=new C,Oe=class s extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(iu(t)?la:ca)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Mo.lookAt(t),Mo.updateMatrix(),this.applyMatrix4(Mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Kt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];on.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Hs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(on.min,Hs.min),on.expandByPoint(Ne),Ne.addVectors(on.max,Hs.max),on.expandByPoint(Ne)):(on.expandByPoint(Hs.min),on.expandByPoint(Hs.max))}on.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ne.fromBufferAttribute(o,l),c&&(ss.fromBufferAttribute(t,l),Ne.add(ss)),i=Math.max(i,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ee(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let P=0;P<n.count;P++)o[P]=new C,c[P]=new C;let l=new C,h=new C,u=new C,m=new lt,f=new lt,d=new lt,_=new C,p=new C;function g(P,N,y){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,y),m.fromBufferAttribute(r,P),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(m),d.sub(m);let w=1/(f.x*d.y-d.x*f.y);isFinite(w)&&(_.copy(h).multiplyScalar(d.y).addScaledVector(u,-f.y).multiplyScalar(w),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-d.x).multiplyScalar(w),o[P].add(_),o[N].add(_),o[y].add(_),c[P].add(p),c[N].add(p),c[y].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,N=v.length;P<N;++P){let y=v[P],w=y.start,H=y.count;for(let Y=w,L=w+H;Y<L;Y+=3)g(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let x=new C,M=new C,R=new C,T=new C;function E(P){R.fromBufferAttribute(i,P),T.copy(R);let N=o[P];x.copy(N),x.sub(R.multiplyScalar(R.dot(N))).normalize(),M.crossVectors(T,N);let w=M.dot(c[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,w)}for(let P=0,N=v.length;P<N;++P){let y=v[P],w=y.start,H=y.count;for(let Y=w,L=w+H;Y<L;Y+=3)E(t.getX(Y+0)),E(t.getX(Y+1)),E(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let i=new C,r=new C,a=new C,o=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let m=0,f=t.count;m<f;m+=3){let d=t.getX(m+0),_=t.getX(m+1),p=t.getX(m+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let m=0,f=e.count;m<f;m+=3)i.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,m=new l.constructor(c.length*h),f=0,d=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let g=0;g<h;g++)m[d++]=l[f++]}return new Ee(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let m=l[h],f=t(m,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,m=l.length;u<m;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let m=0,f=u.length;m<f;m++)h.push(u[m].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hh=new ae,Pi=new aa,Ir=new vi,uh=new C,rs=new C,as=new C,os=new C,bo=new C,zr=new C,Dr=new lt,Nr=new lt,Ur=new lt,fh=new C,dh=new C,ph=new C,Or=new C,kr=new C,$t=class extends Te{constructor(t=new Oe,e=new ys){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){zr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(bo.fromBufferAttribute(u,t),a?zr.addScaledVector(bo,h):zr.addScaledVector(bo.sub(e),h))}e.add(zr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Ir.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Ir,uh)===null||Pi.origin.distanceToSquared(uh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=m.length;d<_;d++){let p=m[d],g=a[p.materialIndex],v=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,R=x;M<R;M+=3){let T=o.getX(M),E=o.getX(M+1),P=o.getX(M+2);i=Fr(this,g,t,n,l,h,u,T,E,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=d,g=_;p<g;p+=3){let v=o.getX(p),x=o.getX(p+1),M=o.getX(p+2);i=Fr(this,a,t,n,l,h,u,v,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,_=m.length;d<_;d++){let p=m[d],g=a[p.materialIndex],v=Math.max(p.start,f.start),x=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,R=x;M<R;M+=3){let T=M,E=M+1,P=M+2;i=Fr(this,g,t,n,l,h,u,T,E,P),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let p=d,g=_;p<g;p+=3){let v=p,x=p+1,M=p+2;i=Fr(this,a,t,n,l,h,u,v,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function xd(s,t,e,n,i,r,a,o){let c;if(t.side===en?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===xi,o),c===null)return null;kr.copy(o),kr.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(kr);return l<e.near||l>e.far?null:{distance:l,point:kr.clone(),object:s}}function Fr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,rs),s.getVertexPosition(c,as),s.getVertexPosition(l,os);let h=xd(s,t,e,n,rs,as,os,Or);if(h){i&&(Dr.fromBufferAttribute(i,o),Nr.fromBufferAttribute(i,c),Ur.fromBufferAttribute(i,l),h.uv=fs.getInterpolation(Or,rs,as,os,Dr,Nr,Ur,new lt)),r&&(Dr.fromBufferAttribute(r,o),Nr.fromBufferAttribute(r,c),Ur.fromBufferAttribute(r,l),h.uv1=fs.getInterpolation(Or,rs,as,os,Dr,Nr,Ur,new lt)),a&&(fh.fromBufferAttribute(a,o),dh.fromBufferAttribute(a,c),ph.fromBufferAttribute(a,l),h.normal=fs.getInterpolation(Or,rs,as,os,fh,dh,ph,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new C,materialIndex:0};fs.getNormal(rs,as,os,u.normal),h.face=u}return h}var Fi=class s extends Oe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],m=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(u,2));function d(_,p,g,v,x,M,R,T,E,P,N){let y=M/E,w=R/P,H=M/2,Y=R/2,L=T/2,W=E+1,G=P+1,J=0,q=0,$=new C;for(let et=0;et<G;et++){let st=et*w-Y;for(let ft=0;ft<W;ft++){let Lt=ft*y-H;$[_]=Lt*v,$[p]=st*x,$[g]=L,l.push($.x,$.y,$.z),$[_]=0,$[p]=0,$[g]=T>0?1:-1,h.push($.x,$.y,$.z),u.push(ft/E),u.push(1-et/P),J+=1}}for(let et=0;et<P;et++)for(let st=0;st<E;st++){let ft=m+st+W*et,Lt=m+st+W*(et+1),B=m+(st+1)+W*(et+1),j=m+(st+1)+W*et;c.push(ft,Lt,j),c.push(Lt,B,j),q+=6}o.addGroup(f,q,N),f+=q,m+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ke(s){let t={};for(let e=0;e<s.length;e++){let n=Ms(s[e]);for(let i in n)t[i]=n[i]}return t}function _d(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ru(s){return s.getRenderTarget()===null?s.outputColorSpace:te.workingColorSpace}var vd={clone:Ms,merge:Ke},yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=_d(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ha=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new C,mh=new lt,gh=new lt,je=class extends ha{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Bo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(no*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(no*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(no*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},cs=-90,ls=1,Wo=class extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new je(cs,ls,t,e);i.layers=this.layers,this.add(i);let r=new je(cs,ls,t,e);r.layers=this.layers,this.add(r);let a=new je(cs,ls,t,e);a.layers=this.layers,this.add(a);let o=new je(cs,ls,t,e);o.layers=this.layers,this.add(o);let c=new je(cs,ls,t,e);c.layers=this.layers,this.add(c);let l=new je(cs,ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,m,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ua=class extends nn{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:xs,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xo=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ua(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fi(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:di});r.uniforms.tEquirect.value=e;let a=new $t(i,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=tn),new Wo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},So=new C,bd=new C,Sd=new Ut,Yn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=So.subVectors(n,e).cross(bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(So),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Sd.getNormalMatrix(t),i=this.coplanarPoint(So).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new vi,Br=new C,$s=class{constructor(t=new Yn,e=new Yn,n=new Yn,i=new Yn,r=new Yn,a=new Yn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],m=i[7],f=i[8],d=i[9],_=i[10],p=i[11],g=i[12],v=i[13],x=i[14],M=i[15];if(n[0].setComponents(c-r,m-l,p-f,M-g).normalize(),n[1].setComponents(c+r,m+l,p+f,M+g).normalize(),n[2].setComponents(c+a,m+h,p+d,M+v).normalize(),n[3].setComponents(c-a,m-h,p-d,M-v).normalize(),n[4].setComponents(c-o,m-u,p-_,M-x).normalize(),e===Zn)n[5].setComponents(c+o,m+u,p+_,M+x).normalize();else if(e===ea)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Br.x=i.normal.x>0?t.max.x:t.min.x,Br.y=i.normal.y>0?t.max.y:t.min.y,Br.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Br)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function au(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function wd(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let u=l.array,m=l.usage,f=u.byteLength,d=s.createBuffer();s.bindBuffer(h,d),s.bufferData(h,u,m),l.onUploadCallback();let _;if(u instanceof Float32Array)_=s.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=s.SHORT;else if(u instanceof Uint32Array)_=s.UNSIGNED_INT;else if(u instanceof Int32Array)_=s.INT;else if(u instanceof Int8Array)_=s.BYTE;else if(u instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let m=h.array,f=h._updateRange,d=h.updateRanges;if(s.bindBuffer(u,l),f.count===-1&&d.length===0&&s.bufferSubData(u,0,m),d.length!==0){for(let _=0,p=d.length;_<p;_++){let g=d[_];e?s.bufferSubData(u,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count):s.bufferSubData(u,g.start*m.BYTES_PER_ELEMENT,m.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(u,f.offset*m.BYTES_PER_ELEMENT,m,f.offset,f.count):s.bufferSubData(u,f.offset*m.BYTES_PER_ELEMENT,m.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let m=n.get(l);(!m||m.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,i(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Mi=class s extends Oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,m=e/c,f=[],d=[],_=[],p=[];for(let g=0;g<h;g++){let v=g*m-a;for(let x=0;x<l;x++){let M=x*u-r;d.push(M,-v,0),_.push(0,0,1),p.push(x/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let x=v+l*g,M=v+l*(g+1),R=v+1+l*(g+1),T=v+1+l*g;f.push(x,M,T),f.push(M,R,T)}this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Td=`#ifdef USE_ALPHAHASH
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
#endif`,Ad=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Id=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,Dd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ud=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Fd=`#ifdef USE_BUMPMAP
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
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,$d=`#define PI 3.141592653589793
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
} // validated`,Zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`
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
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,dp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sp=`PhysicalMaterial material;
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
#endif`,wp=`struct PhysicalMaterial {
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
}`,Ep=`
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ap=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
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
#endif`,Hp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$p=`#ifdef USE_NORMALMAP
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
#endif`,Zp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,im=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tm=`uniform sampler2D t2D;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
}`,zm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Hm=`#define LAMBERT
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define PHONG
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
}`,$m=`#define PHONG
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,jm=`#define TOON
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
}`,Qm=`uniform float size;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 color;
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
}`,i0=`uniform float rotation;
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
}`,s0=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Ed,alphahash_pars_fragment:Td,alphamap_fragment:Ad,alphamap_pars_fragment:Rd,alphatest_fragment:Cd,alphatest_pars_fragment:Pd,aomap_fragment:Ld,aomap_pars_fragment:Id,batching_pars_vertex:zd,batching_vertex:Dd,begin_vertex:Nd,beginnormal_vertex:Ud,bsdfs:Od,iridescence_fragment:kd,bumpmap_pars_fragment:Fd,clipping_planes_fragment:Bd,clipping_planes_pars_fragment:Hd,clipping_planes_pars_vertex:Vd,clipping_planes_vertex:Gd,color_fragment:Wd,color_pars_fragment:Xd,color_pars_vertex:qd,color_vertex:Yd,common:$d,cube_uv_reflection_fragment:Zd,defaultnormal_vertex:Jd,displacementmap_pars_vertex:Kd,displacementmap_vertex:jd,emissivemap_fragment:Qd,emissivemap_pars_fragment:tp,colorspace_fragment:ep,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:sp,envmap_pars_fragment:rp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:_p,envmap_vertex:op,fog_vertex:cp,fog_pars_vertex:lp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_fragment:dp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:gp,lights_pars_begin:xp,lights_toon_fragment:vp,lights_toon_pars_fragment:yp,lights_phong_fragment:Mp,lights_phong_pars_fragment:bp,lights_physical_fragment:Sp,lights_physical_pars_fragment:wp,lights_fragment_begin:Ep,lights_fragment_maps:Tp,lights_fragment_end:Ap,logdepthbuf_fragment:Rp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Pp,logdepthbuf_vertex:Lp,map_fragment:Ip,map_pars_fragment:zp,map_particle_fragment:Dp,map_particle_pars_fragment:Np,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Op,morphinstance_vertex:kp,morphcolor_vertex:Fp,morphnormal_vertex:Bp,morphtarget_pars_vertex:Hp,morphtarget_vertex:Vp,normal_fragment_begin:Gp,normal_fragment_maps:Wp,normal_pars_fragment:Xp,normal_pars_vertex:qp,normal_vertex:Yp,normalmap_pars_fragment:$p,clearcoat_normal_fragment_begin:Zp,clearcoat_normal_fragment_maps:Jp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:jp,opaque_fragment:Qp,packing:tm,premultiplied_alpha_fragment:em,project_vertex:nm,dithering_fragment:im,dithering_pars_fragment:sm,roughnessmap_fragment:rm,roughnessmap_pars_fragment:am,shadowmap_pars_fragment:om,shadowmap_pars_vertex:cm,shadowmap_vertex:lm,shadowmask_pars_fragment:hm,skinbase_vertex:um,skinning_pars_vertex:fm,skinning_vertex:dm,skinnormal_vertex:pm,specularmap_fragment:mm,specularmap_pars_fragment:gm,tonemapping_fragment:xm,tonemapping_pars_fragment:_m,transmission_fragment:vm,transmission_pars_fragment:ym,uv_pars_fragment:Mm,uv_pars_vertex:bm,uv_vertex:Sm,worldpos_vertex:wm,background_vert:Em,background_frag:Tm,backgroundCube_vert:Am,backgroundCube_frag:Rm,cube_vert:Cm,cube_frag:Pm,depth_vert:Lm,depth_frag:Im,distanceRGBA_vert:zm,distanceRGBA_frag:Dm,equirect_vert:Nm,equirect_frag:Um,linedashed_vert:Om,linedashed_frag:km,meshbasic_vert:Fm,meshbasic_frag:Bm,meshlambert_vert:Hm,meshlambert_frag:Vm,meshmatcap_vert:Gm,meshmatcap_frag:Wm,meshnormal_vert:Xm,meshnormal_frag:qm,meshphong_vert:Ym,meshphong_frag:$m,meshphysical_vert:Zm,meshphysical_frag:Jm,meshtoon_vert:Km,meshtoon_frag:jm,points_vert:Qm,points_frag:t0,shadow_vert:e0,shadow_frag:n0,sprite_vert:i0,sprite_frag:s0},it={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},zn={basic:{uniforms:Ke([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Ke([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Ke([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Ke([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Ke([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Ke([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Ke([it.points,it.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Ke([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Ke([it.common,it.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Ke([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Ke([it.sprite,it.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Ke([it.common,it.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Ke([it.lights,it.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};zn.physical={uniforms:Ke([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Hr={r:0,b:0,g:0},Ii=new Un,r0=new ae;function a0(s,t,e,n,i,r,a){let o=new Rt(0),c=r===!0?0:1,l,h,u=null,m=0,f=null;function d(p,g){let v=!1,x=g.isScene===!0?g.background:null;x&&x.isTexture&&(x=(g.backgroundBlurriness>0?e:t).get(x)),x===null?_(o,c):x&&x.isColor&&(_(x,1),v=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ea)?(h===void 0&&(h=new $t(new Fi(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Ms(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ii.copy(g.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(Ii)),h.material.toneMapped=te.getTransfer(x.colorSpace)!==re,(u!==x||m!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,m=x.version,f=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new $t(new Mi(2,2),new pn({name:"BackgroundMaterial",uniforms:Ms(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||m!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,m=x.version,f=s.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function _(p,g){p.getRGB(Hr,ru(s)),n.buffers.color.setClear(Hr.r,Hr.g,Hr.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(p,g=1){o.set(p),c=g,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,_(o,c)},render:d}}function o0(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=p(null),l=c,h=!1;function u(L,W,G,J,q){let $=!1;if(a){let et=_(J,G,W);l!==et&&(l=et,f(l.object)),$=g(L,J,G,q),$&&v(L,J,G,q)}else{let et=W.wireframe===!0;(l.geometry!==J.id||l.program!==G.id||l.wireframe!==et)&&(l.geometry=J.id,l.program=G.id,l.wireframe=et,$=!0)}q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,P(L,W,G,J),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function m(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function d(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,W,G){let J=G.wireframe===!0,q=o[L.id];q===void 0&&(q={},o[L.id]=q);let $=q[W.id];$===void 0&&($={},q[W.id]=$);let et=$[J];return et===void 0&&(et=p(m()),$[J]=et),et}function p(L){let W=[],G=[],J=[];for(let q=0;q<i;q++)W[q]=0,G[q]=0,J[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:G,attributeDivisors:J,object:L,attributes:{},index:null}}function g(L,W,G,J){let q=l.attributes,$=W.attributes,et=0,st=G.getAttributes();for(let ft in st)if(st[ft].location>=0){let B=q[ft],j=$[ft];if(j===void 0&&(ft==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),ft==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),B===void 0||B.attribute!==j||j&&B.data!==j.data)return!0;et++}return l.attributesNum!==et||l.index!==J}function v(L,W,G,J){let q={},$=W.attributes,et=0,st=G.getAttributes();for(let ft in st)if(st[ft].location>=0){let B=$[ft];B===void 0&&(ft==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),ft==="instanceColor"&&L.instanceColor&&(B=L.instanceColor));let j={};j.attribute=B,B&&B.data&&(j.data=B.data),q[ft]=j,et++}l.attributes=q,l.attributesNum=et,l.index=J}function x(){let L=l.newAttributes;for(let W=0,G=L.length;W<G;W++)L[W]=0}function M(L){R(L,0)}function R(L,W){let G=l.newAttributes,J=l.enabledAttributes,q=l.attributeDivisors;G[L]=1,J[L]===0&&(s.enableVertexAttribArray(L),J[L]=1),q[L]!==W&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,W),q[L]=W)}function T(){let L=l.newAttributes,W=l.enabledAttributes;for(let G=0,J=W.length;G<J;G++)W[G]!==L[G]&&(s.disableVertexAttribArray(G),W[G]=0)}function E(L,W,G,J,q,$,et){et===!0?s.vertexAttribIPointer(L,W,G,q,$):s.vertexAttribPointer(L,W,G,J,q,$)}function P(L,W,G,J){if(n.isWebGL2===!1&&(L.isInstancedMesh||J.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let q=J.attributes,$=G.getAttributes(),et=W.defaultAttributeValues;for(let st in $){let ft=$[st];if(ft.location>=0){let Lt=q[st];if(Lt===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(Lt=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(Lt=L.instanceColor)),Lt!==void 0){let B=Lt.normalized,j=Lt.itemSize,ut=e.get(Lt);if(ut===void 0)continue;let wt=ut.buffer,xt=ut.type,dt=ut.bytesPerElement,jt=n.isWebGL2===!0&&(xt===s.INT||xt===s.UNSIGNED_INT||Lt.gpuType===Yh);if(Lt.isInterleavedBufferAttribute){let Et=Lt.data,D=Et.stride,ke=Lt.offset;if(Et.isInstancedInterleavedBuffer){for(let vt=0;vt<ft.locationSize;vt++)R(ft.location+vt,Et.meshPerAttribute);L.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let vt=0;vt<ft.locationSize;vt++)M(ft.location+vt);s.bindBuffer(s.ARRAY_BUFFER,wt);for(let vt=0;vt<ft.locationSize;vt++)E(ft.location+vt,j/ft.locationSize,xt,B,D*dt,(ke+j/ft.locationSize*vt)*dt,jt)}else{if(Lt.isInstancedBufferAttribute){for(let Et=0;Et<ft.locationSize;Et++)R(ft.location+Et,Lt.meshPerAttribute);L.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let Et=0;Et<ft.locationSize;Et++)M(ft.location+Et);s.bindBuffer(s.ARRAY_BUFFER,wt);for(let Et=0;Et<ft.locationSize;Et++)E(ft.location+Et,j/ft.locationSize,xt,B,j*dt,j/ft.locationSize*Et*dt,jt)}}else if(et!==void 0){let B=et[st];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(ft.location,B);break;case 3:s.vertexAttrib3fv(ft.location,B);break;case 4:s.vertexAttrib4fv(ft.location,B);break;default:s.vertexAttrib1fv(ft.location,B)}}}}T()}function N(){H();for(let L in o){let W=o[L];for(let G in W){let J=W[G];for(let q in J)d(J[q].object),delete J[q];delete W[G]}delete o[L]}}function y(L){if(o[L.id]===void 0)return;let W=o[L.id];for(let G in W){let J=W[G];for(let q in J)d(J[q].object),delete J[q];delete W[G]}delete o[L.id]}function w(L){for(let W in o){let G=o[W];if(G[L.id]===void 0)continue;let J=G[L.id];for(let q in J)d(J[q].object),delete J[q];delete G[L.id]}}function H(){Y(),h=!0,l!==c&&(l=c,f(l.object))}function Y(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:H,resetDefaultState:Y,dispose:N,releaseStatesOfGeometry:y,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:M,disableUnusedAttributes:T}}function c0(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,m){if(m===0)return;let f,d;if(i)f=s,d="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[d](r,h,u,m),e.update(u,r,m)}function l(h,u,m){if(m===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<m;d++)this.render(h[d],u[d]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,m);let d=0;for(let _=0;_<m;_++)d+=u[_];e.update(d,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function l0(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,M=a||t.has("OES_texture_float"),R=x&&M,T=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:m,maxTextureSize:f,maxCubemapSize:d,maxAttributes:_,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:v,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:R,maxSamples:T}}function h0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Yn,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let f=u.length!==0||m||n!==0||i;return i=m,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,f){let d=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!p)r?h(null):l();else{let v=r?0:n,x=v*4,M=g.clippingState||null;c.value=M,M=h(d,m,x,f);for(let R=0;R!==x;++R)M[R]=e[R];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,m,f,d){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=c.value,d!==!0||p===null){let g=f+_*4,v=m.matrixWorldInverse;o.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,M=f;x!==_;++x,M+=4)a.copy(u[x]).applyMatrix4(v,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function u0(s){let t=new WeakMap;function e(a,o){return o===No?a.mapping=xs:o===Uo&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===No||o===Uo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Xo(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var bs=class extends ha{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ds=4,xh=[.125,.215,.35,.446,.526,.582],Ui=20,wo=new bs,_h=new Rt,Eo=null,To=0,Ao=0,Di=(1+Math.sqrt(5))/2,hs=1/Di,vh=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Di,hs),new C(0,Di,-hs),new C(hs,0,Di),new C(-hs,0,Di),new C(Di,hs,0),new C(-Di,hs,0)],fa=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Eo,To,Ao),t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Eo=this._renderer.getRenderTarget(),To=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Ys,format:wn,colorSpace:bi,depthBuffer:!1},i=yh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f0(r)),this._blurMaterial=d0(r,t,e)}return i}_compileMaterial(t){let e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,wo)}_sceneToCubeUV(t,e,n,i){let o=new je(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,m=h.toneMapping;h.getClearColor(_h),h.toneMapping=mi,h.autoClear=!1;let f=new ys({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),d=new $t(new Fi,f),_=!1,p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,_=!0):(f.color.copy(_h),_=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(o.up.set(0,c[g],0),o.lookAt(l[g],0,0)):v===1?(o.up.set(0,0,c[g]),o.lookAt(0,l[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,l[g]));let x=this._cubeSize;Vr(i,v*x,g>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(d,o),h.render(t,o)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=m,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===xs||t.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,wo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=vh[(i-1)%vh.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new $t(this._lodPlanes[i],l),m=l.uniforms,f=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ui-1),_=r/d,p=isFinite(r)?1+Math.floor(h*_):Ui;p>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ui}`);let g=[],v=0;for(let E=0;E<Ui;++E){let P=E/_,N=Math.exp(-P*P/2);g.push(N),E===0?v+=N:E<p&&(v+=2*N)}for(let E=0;E<g.length;E++)g[E]=g[E]/v;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=g,m.latitudinal.value=a==="latitudinal",o&&(m.poleAxis.value=o);let{_lodMax:x}=this;m.dTheta.value=d,m.mipInt.value=x-n;let M=this._sizeLods[i],R=3*M*(i>x-ds?i-x+ds:0),T=4*(this._cubeSize-M);Vr(e,R,T,3*M,2*M),c.setRenderTarget(e),c.render(u,wo)}};function f0(s){let t=[],e=[],n=[],i=s,r=s-ds+1+xh.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-ds?c=xh[a-s+ds-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,m=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,d=6,_=3,p=2,g=1,v=new Float32Array(_*d*f),x=new Float32Array(p*d*f),M=new Float32Array(g*d*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,P=T>2?0:-1,N=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];v.set(N,_*d*T),x.set(m,p*d*T);let y=[T,T,T,T,T,T];M.set(y,g*d*T)}let R=new Oe;R.setAttribute("position",new Ee(v,_)),R.setAttribute("uv",new Ee(x,p)),R.setAttribute("faceIndex",new Ee(M,g)),t.push(R),i>ds&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yh(s,t,e){let n=new Jn(s,t,e);return n.texture.mapping=Ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function d0(s,t,e){let n=new Float32Array(Ui),i=new C(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function Mh(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function bh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function p0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===No||c===Uo,h=c===xs||c===_s;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new fa(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new fa(s));let m=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,m),o.addEventListener("dispose",r),m.texture}else return null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function m0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function g0(s,t,e,n){let i={},r=new WeakMap;function a(u){let m=u.target;m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);for(let d in m.morphAttributes){let _=m.morphAttributes[d];for(let p=0,g=_.length;p<g;p++)t.remove(_[p])}m.removeEventListener("dispose",a),delete i[m.id];let f=r.get(m);f&&(t.remove(f),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function o(u,m){return i[m.id]===!0||(m.addEventListener("dispose",a),i[m.id]=!0,e.memory.geometries++),m}function c(u){let m=u.attributes;for(let d in m)t.update(m[d],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let d in f){let _=f[d];for(let p=0,g=_.length;p<g;p++)t.update(_[p],s.ARRAY_BUFFER)}}function l(u){let m=[],f=u.index,d=u.attributes.position,_=0;if(f!==null){let v=f.array;_=f.version;for(let x=0,M=v.length;x<M;x+=3){let R=v[x+0],T=v[x+1],E=v[x+2];m.push(R,T,T,E,E,R)}}else if(d!==void 0){let v=d.array;_=d.version;for(let x=0,M=v.length/3-1;x<M;x+=3){let R=x+0,T=x+1,E=x+2;m.push(R,T,T,E,E,R)}}else return;let p=new(iu(m)?la:ca)(m,1);p.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,p)}function h(u){let m=r.get(u);if(m){let f=u.index;f!==null&&m.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function x0(s,t,e,n){let i=n.isWebGL2,r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,d){s.drawElements(r,d,o,f*c),e.update(d,r,1)}function u(f,d,_){if(_===0)return;let p,g;if(i)p=s,g="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[g](r,d,o,f*c,_),e.update(d,r,_)}function m(f,d,_){if(_===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<_;g++)this.render(f[g]/c,d[g]);else{p.multiDrawElementsWEBGL(r,d,0,o,f,0,_);let g=0;for(let v=0;v<_;v++)g+=d[v];e.update(g,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=m}function _0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function v0(s,t){return s[0]-t[0]}function y0(s,t){return Math.abs(t[1])-Math.abs(s[1])}function M0(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new Ue,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let m=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,d=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==d){let H=function(){y.dispose(),r.delete(h),h.removeEventListener("dispose",H)};_!==void 0&&_.texture.dispose();let p=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),v===!0&&(T=3);let E=h.attributes.position.count*T,P=1;E>t.maxTextureSize&&(P=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let N=new Float32Array(E*P*4*d),y=new ra(N,E,P,d);y.type=Dn,y.needsUpdate=!0;let w=T*4;for(let Y=0;Y<d;Y++){let L=x[Y],W=M[Y],G=R[Y],J=E*P*4*Y;for(let q=0;q<L.count;q++){let $=q*w;p===!0&&(a.fromBufferAttribute(L,q),N[J+$+0]=a.x,N[J+$+1]=a.y,N[J+$+2]=a.z,N[J+$+3]=0),g===!0&&(a.fromBufferAttribute(W,q),N[J+$+4]=a.x,N[J+$+5]=a.y,N[J+$+6]=a.z,N[J+$+7]=0),v===!0&&(a.fromBufferAttribute(G,q),N[J+$+8]=a.x,N[J+$+9]=a.y,N[J+$+10]=a.z,N[J+$+11]=G.itemSize===4?a.w:1)}}_={count:d,texture:y,size:new lt(E,P)},r.set(h,_),h.addEventListener("dispose",H)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let p=0;for(let v=0;v<m.length;v++)p+=m[v];let g=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",g),u.getUniforms().setValue(s,"morphTargetInfluences",m)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{let f=m===void 0?0:m.length,d=n[h.id];if(d===void 0||d.length!==f){d=[];for(let x=0;x<f;x++)d[x]=[x,0];n[h.id]=d}for(let x=0;x<f;x++){let M=d[x];M[0]=x,M[1]=m[x]}d.sort(y0);for(let x=0;x<8;x++)x<f&&d[x][1]?(o[x][0]=d[x][0],o[x][1]=d[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(v0);let _=h.morphAttributes.position,p=h.morphAttributes.normal,g=0;for(let x=0;x<8;x++){let M=o[x],R=M[0],T=M[1];R!==Number.MAX_SAFE_INTEGER&&T?(_&&h.getAttribute("morphTarget"+x)!==_[R]&&h.setAttribute("morphTarget"+x,_[R]),p&&h.getAttribute("morphNormal"+x)!==p[R]&&h.setAttribute("morphNormal"+x,p[R]),i[x]=T,g+=T):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),p&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let v=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",v),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function b0(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let m=c.skeleton;i.get(m)!==l&&(m.update(),i.set(m,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var da=class extends nn{constructor(t,e,n,i,r,a,o,c,l,h){if(h=h!==void 0?h:ki,h!==ki&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ki&&(n=fi),n===void 0&&h===vs&&(n=Oi),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Be,this.minFilter=c!==void 0?c:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ou=new nn,cu=new da(1,1);cu.compareFunction=nu;var lu=new ra,hu=new Go,uu=new ua,Sh=[],wh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function Ts(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Sh[i];if(r===void 0&&(r=new Float32Array(i),Sh[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Aa(s,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function S0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function w0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function E0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function T0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function A0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Ah.set(n),s.uniformMatrix2fv(this.addr,!1,Ah),Re(e,n)}}function R0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Th.set(n),s.uniformMatrix3fv(this.addr,!1,Th),Re(e,n)}}function C0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ae(e,n))return;Eh.set(n),s.uniformMatrix4fv(this.addr,!1,Eh),Re(e,n)}}function P0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function L0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function I0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function D0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function N0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function U0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function O0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function k0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?cu:ou;e.setTexture2D(t||r,i)}function F0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hu,i)}function B0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||uu,i)}function H0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||lu,i)}function V0(s){switch(s){case 5126:return S0;case 35664:return w0;case 35665:return E0;case 35666:return T0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return I0;case 35669:case 35673:return z0;case 5125:return D0;case 36294:return N0;case 36295:return U0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return F0;case 35680:case 36300:case 36308:case 36293:return B0;case 36289:case 36303:case 36311:case 36292:return H0}}function G0(s,t){s.uniform1fv(this.addr,t)}function W0(s,t){let e=Ts(t,this.size,2);s.uniform2fv(this.addr,e)}function X0(s,t){let e=Ts(t,this.size,3);s.uniform3fv(this.addr,e)}function q0(s,t){let e=Ts(t,this.size,4);s.uniform4fv(this.addr,e)}function Y0(s,t){let e=Ts(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $0(s,t){let e=Ts(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Z0(s,t){let e=Ts(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function J0(s,t){s.uniform1iv(this.addr,t)}function K0(s,t){s.uniform2iv(this.addr,t)}function j0(s,t){s.uniform3iv(this.addr,t)}function Q0(s,t){s.uniform4iv(this.addr,t)}function tg(s,t){s.uniform1uiv(this.addr,t)}function eg(s,t){s.uniform2uiv(this.addr,t)}function ng(s,t){s.uniform3uiv(this.addr,t)}function ig(s,t){s.uniform4uiv(this.addr,t)}function sg(s,t,e){let n=this.cache,i=t.length,r=Aa(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||ou,r[a])}function rg(s,t,e){let n=this.cache,i=t.length,r=Aa(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||hu,r[a])}function ag(s,t,e){let n=this.cache,i=t.length,r=Aa(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||uu,r[a])}function og(s,t,e){let n=this.cache,i=t.length,r=Aa(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||lu,r[a])}function cg(s){switch(s){case 5126:return G0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return $0;case 35676:return Z0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Q0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var qo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=V0(e.type)}},Yo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cg(e.type)}},$o=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Ro=/(\w+)(\])?(\[|\.)?/g;function Rh(s,t){s.seq.push(t),s.map[t.id]=t}function lg(s,t,e){let n=s.name,i=n.length;for(Ro.lastIndex=0;;){let r=Ro.exec(n),a=Ro.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Rh(e,l===void 0?new qo(o,s,t):new Yo(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new $o(o),Rh(e,u)),e=u}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);lg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ch(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var hg=37297,ug=0;function fg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function dg(s){let t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(s),n;switch(t===e?n="":t===ta&&e===Qr?n="LinearDisplayP3ToLinearSRGB":t===Qr&&e===ta&&(n="LinearSRGBToLinearDisplayP3"),s){case bi:case Ta:return[n,"LinearTransferOETF"];case cn:case Pc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Ph(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+fg(s.getShaderSource(t),a)}else return i}function pg(s,t){let e=dg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function mg(s,t){let e;switch(t){case If:e="Linear";break;case zf:e="Reinhard";break;case Df:e="OptimizedCineon";break;case Rc:e="ACESFilmic";break;case Uf:e="AgX";break;case Of:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function gg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ps).join(`
`)}function xg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function _g(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ps(s){return s!==""}function Lh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ih(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zo(s){return s.replace(yg,bg)}var Mg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function bg(s,t){let e=Nt[t];if(e===void 0){let n=Mg.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Zo(e)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(s){return s.replace(Sg,wg)}function wg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Dh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case xs:case _s:t="ENVMAP_TYPE_CUBE";break;case Ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ag(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Rg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ac:t="ENVMAP_BLENDING_MULTIPLY";break;case Pf:t="ENVMAP_BLENDING_MIX";break;case Lf:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Pg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Eg(e),l=Tg(e),h=Ag(e),u=Rg(e),m=Cg(e),f=e.isWebGL2?"":gg(e),d=xg(e),_=_g(r),p=i.createProgram(),g,v,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ps).join(`
`),g.length>0&&(g+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ps).join(`
`),v.length>0&&(v+=`
`)):(g=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),v=[f,Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Nt.tonemapping_pars_fragment:"",e.toneMapping!==mi?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,pg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=Zo(a),a=Lh(a,e),a=Ih(a,e),o=Zo(o),o=Lh(o,e),o=Ih(o,e),a=zh(a),o=zh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=x+g+a,R=x+v+o,T=Ch(i,i.VERTEX_SHADER,M),E=Ch(i,i.FRAGMENT_SHADER,R);i.attachShader(p,T),i.attachShader(p,E),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function P(H){if(s.debug.checkShaderErrors){let Y=i.getProgramInfoLog(p).trim(),L=i.getShaderInfoLog(T).trim(),W=i.getShaderInfoLog(E).trim(),G=!0,J=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,T,E);else{let q=Ph(i,T,"vertex"),$=Ph(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+Y+`
`+q+`
`+$)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(L===""||W==="")&&(J=!1);J&&(H.diagnostics={runnable:G,programLog:Y,vertexShader:{log:L,prefix:g},fragmentShader:{log:W,prefix:v}})}i.deleteShader(T),i.deleteShader(E),N=new gs(i,p),y=vg(i,p)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=i.getProgramParameter(p,hg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ug++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=E,this}var Lg=0,Jo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ko(t),e.set(t,n)),n}},Ko=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Ig(s,t,e,n,i,r,a){let o=new oa,c=new Jo,l=new Set,h=[],u=i.isWebGL2,m=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,w,H,Y,L){let W=Y.fog,G=L.geometry,J=y.isMeshStandardMaterial?Y.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||J),$=q&&q.mapping===Ea?q.image.height:null,et=_[y.type];y.precision!==null&&(d=i.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let st=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=st!==void 0?st.length:0,Lt=0;G.morphAttributes.position!==void 0&&(Lt=1),G.morphAttributes.normal!==void 0&&(Lt=2),G.morphAttributes.color!==void 0&&(Lt=3);let B,j,ut,wt;if(et){let ne=zn[et];B=ne.vertexShader,j=ne.fragmentShader}else B=y.vertexShader,j=y.fragmentShader,c.update(y),ut=c.getVertexShaderID(y),wt=c.getFragmentShaderID(y);let xt=s.getRenderTarget(),dt=L.isInstancedMesh===!0,jt=L.isBatchedMesh===!0,Et=!!y.map,D=!!y.matcap,ke=!!q,vt=!!y.aoMap,Bt=!!y.lightMap,Mt=!!y.bumpMap,Wt=!!y.normalMap,Ot=!!y.displacementMap,Ht=!!y.emissiveMap,ge=!!y.metalnessMap,A=!!y.roughnessMap,b=y.anisotropy>0,V=y.clearcoat>0,Z=y.iridescence>0,Q=y.sheen>0,K=y.transmission>0,It=b&&!!y.anisotropyMap,bt=V&&!!y.clearcoatMap,rt=V&&!!y.clearcoatNormalMap,ot=V&&!!y.clearcoatRoughnessMap,zt=Z&&!!y.iridescenceMap,tt=Z&&!!y.iridescenceThicknessMap,ye=Q&&!!y.sheenColorMap,Vt=Q&&!!y.sheenRoughnessMap,_t=!!y.specularMap,pt=!!y.specularColorMap,mt=!!y.specularIntensityMap,Xt=K&&!!y.transmissionMap,Ct=K&&!!y.thicknessMap,le=!!y.gradientMap,I=!!y.alphaMap,at=y.alphaTest>0,O=!!y.alphaHash,nt=!!y.extensions,ct=mi;y.toneMapped&&(xt===null||xt.isXRRenderTarget===!0)&&(ct=s.toneMapping);let Gt={isWebGL2:u,shaderID:et,shaderType:y.type,shaderName:y.name,vertexShader:B,fragmentShader:j,defines:y.defines,customVertexShaderID:ut,customFragmentShaderID:wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:jt,instancing:dt,instancingColor:dt&&L.instanceColor!==null,instancingMorph:dt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:xt===null?s.outputColorSpace:xt.isXRRenderTarget===!0?xt.texture.colorSpace:bi,alphaToCoverage:!!y.alphaToCoverage,map:Et,matcap:D,envMap:ke,envMapMode:ke&&q.mapping,envMapCubeUVHeight:$,aoMap:vt,lightMap:Bt,bumpMap:Mt,normalMap:Wt,displacementMap:f&&Ot,emissiveMap:Ht,normalMapObjectSpace:Wt&&y.normalMapType===Yf,normalMapTangentSpace:Wt&&y.normalMapType===eu,metalnessMap:ge,roughnessMap:A,anisotropy:b,anisotropyMap:It,clearcoat:V,clearcoatMap:bt,clearcoatNormalMap:rt,clearcoatRoughnessMap:ot,iridescence:Z,iridescenceMap:zt,iridescenceThicknessMap:tt,sheen:Q,sheenColorMap:ye,sheenRoughnessMap:Vt,specularMap:_t,specularColorMap:pt,specularIntensityMap:mt,transmission:K,transmissionMap:Xt,thicknessMap:Ct,gradientMap:le,opaque:y.transparent===!1&&y.blending===pi&&y.alphaToCoverage===!1,alphaMap:I,alphaTest:at,alphaHash:O,combine:y.combine,mapUv:Et&&p(y.map.channel),aoMapUv:vt&&p(y.aoMap.channel),lightMapUv:Bt&&p(y.lightMap.channel),bumpMapUv:Mt&&p(y.bumpMap.channel),normalMapUv:Wt&&p(y.normalMap.channel),displacementMapUv:Ot&&p(y.displacementMap.channel),emissiveMapUv:Ht&&p(y.emissiveMap.channel),metalnessMapUv:ge&&p(y.metalnessMap.channel),roughnessMapUv:A&&p(y.roughnessMap.channel),anisotropyMapUv:It&&p(y.anisotropyMap.channel),clearcoatMapUv:bt&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:rt&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&p(y.clearcoatRoughnessMap.channel),iridescenceMapUv:zt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&p(y.sheenRoughnessMap.channel),specularMapUv:_t&&p(y.specularMap.channel),specularColorMapUv:pt&&p(y.specularColorMap.channel),specularIntensityMapUv:mt&&p(y.specularIntensityMap.channel),transmissionMapUv:Xt&&p(y.transmissionMap.channel),thicknessMapUv:Ct&&p(y.thicknessMap.channel),alphaMapUv:I&&p(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Wt||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Et||I),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Lt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Et&&y.map.isVideoTexture===!0&&te.getTransfer(y.map.colorSpace)===re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bn,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:nt&&y.extensions.derivatives===!0,extensionFragDepth:nt&&y.extensions.fragDepth===!0,extensionDrawBuffers:nt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:nt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:nt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:nt&&y.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function v(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let H in y.defines)w.push(H),w.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(x(w,y),M(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function x(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function M(y,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.instancingMorph&&o.enable(4),w.matcap&&o.enable(5),w.envMap&&o.enable(6),w.normalMapObjectSpace&&o.enable(7),w.normalMapTangentSpace&&o.enable(8),w.clearcoat&&o.enable(9),w.iridescence&&o.enable(10),w.alphaTest&&o.enable(11),w.vertexColors&&o.enable(12),w.vertexAlphas&&o.enable(13),w.vertexUv1s&&o.enable(14),w.vertexUv2s&&o.enable(15),w.vertexUv3s&&o.enable(16),w.vertexTangents&&o.enable(17),w.anisotropy&&o.enable(18),w.alphaHash&&o.enable(19),w.batching&&o.enable(20),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.alphaToCoverage&&o.enable(20),y.push(o.mask)}function R(y){let w=_[y.type],H;if(w){let Y=zn[w];H=vd.clone(Y.uniforms)}else H=y.uniforms;return H}function T(y,w){let H;for(let Y=0,L=h.length;Y<L;Y++){let W=h[Y];if(W.cacheKey===w){H=W,++H.usedTimes;break}}return H===void 0&&(H=new Pg(s,w,y,r),h.push(H)),H}function E(y){if(--y.usedTimes===0){let w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function P(y){c.remove(y)}function N(){c.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:R,acquireProgram:T,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:N}}function zg(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Dg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Nh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Uh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,m,f,d,_,p){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:m,material:f,groupOrder:d,renderOrder:u.renderOrder,z:_,group:p},s[t]=g):(g.id=u.id,g.object=u,g.geometry=m,g.material=f,g.groupOrder=d,g.renderOrder=u.renderOrder,g.z=_,g.group=p),t++,g}function o(u,m,f,d,_,p){let g=a(u,m,f,d,_,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function c(u,m,f,d,_,p){let g=a(u,m,f,d,_,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function l(u,m){e.length>1&&e.sort(u||Dg),n.length>1&&n.sort(m||Nh),i.length>1&&i.sort(m||Nh)}function h(){for(let u=t,m=s.length;u<m;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function Ng(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Uh,s.set(n,[a])):i>=r.length?(a=new Uh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ug(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Rt};break;case"SpotLight":e={position:new C,direction:new C,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function Og(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var kg=0;function Fg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Bg(s,t){let e=new Ug,n=Og(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let r=new C,a=new ae,o=new ae;function c(h,u){let m=0,f=0,d=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let _=0,p=0,g=0,v=0,x=0,M=0,R=0,T=0,E=0,P=0,N=0;h.sort(Fg);let y=u===!0?Math.PI:1;for(let H=0,Y=h.length;H<Y;H++){let L=h[H],W=L.color,G=L.intensity,J=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)m+=W.r*G*y,f+=W.g*G*y,d+=W.b*G*y;else if(L.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(L.sh.coefficients[$],G);N++}else if(L.isDirectionalLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*y),L.castShadow){let et=L.shadow,st=n.get(L);st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,i.directionalShadow[_]=st,i.directionalShadowMap[_]=q,i.directionalShadowMatrix[_]=L.shadow.matrix,M++}i.directional[_]=$,_++}else if(L.isSpotLight){let $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(W).multiplyScalar(G*y),$.distance=J,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[g]=$;let et=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,et.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[g]=et.matrix,L.castShadow){let st=n.get(L);st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,i.spotShadow[g]=st,i.spotShadowMap[g]=q,T++}g++}else if(L.isRectAreaLight){let $=e.get(L);$.color.copy(W).multiplyScalar(G),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=$,v++}else if(L.isPointLight){let $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity*y),$.distance=L.distance,$.decay=L.decay,L.castShadow){let et=L.shadow,st=n.get(L);st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,i.pointShadow[p]=st,i.pointShadowMap[p]=q,i.pointShadowMatrix[p]=L.shadow.matrix,R++}i.point[p]=$,p++}else if(L.isHemisphereLight){let $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(G*y),$.groundColor.copy(L.groundColor).multiplyScalar(G*y),i.hemi[x]=$,x++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=m,i.ambient[1]=f,i.ambient[2]=d;let w=i.hash;(w.directionalLength!==_||w.pointLength!==p||w.spotLength!==g||w.rectAreaLength!==v||w.hemiLength!==x||w.numDirectionalShadows!==M||w.numPointShadows!==R||w.numSpotShadows!==T||w.numSpotMaps!==E||w.numLightProbes!==N)&&(i.directional.length=_,i.spot.length=g,i.rectArea.length=v,i.point.length=p,i.hemi.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=T+E-P,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=N,w.directionalLength=_,w.pointLength=p,w.spotLength=g,w.rectAreaLength=v,w.hemiLength=x,w.numDirectionalShadows=M,w.numPointShadows=R,w.numSpotShadows=T,w.numSpotMaps=E,w.numLightProbes=N,i.version=kg++)}function l(h,u){let m=0,f=0,d=0,_=0,p=0,g=u.matrixWorldInverse;for(let v=0,x=h.length;v<x;v++){let M=h[v];if(M.isDirectionalLight){let R=i.directional[m];R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),m++}else if(M.isSpotLight){let R=i.spot[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(g),d++}else if(M.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),o.identity(),a.copy(M.matrixWorld),a.premultiply(g),o.extractRotation(a),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:c,setupView:l,state:i}}function Oh(s,t){let e=new Bg(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Hg(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Oh(s,t),e.set(r,[c])):a>=o.length?(c=new Oh(s,t),o.push(c)):c=o[a],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var jo=class extends yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qo=class extends yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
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
}`;function Wg(s,t,e){let n=new $s,i=new lt,r=new lt,a=new Ue,o=new jo({depthPacking:qf}),c=new Qo,l={},h=e.maxTextureSize,u={[xi]:en,[en]:xi,[bn]:bn},m=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Vg,fragmentShader:Gg}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let d=new Oe;d.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(d,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let g=this.type;this.render=function(T,E,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let N=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),H=s.state;H.setBlending(di),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let Y=g!==qn&&this.type===qn,L=g===qn&&this.type!==qn;for(let W=0,G=T.length;W<G;W++){let J=T[W],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let $=q.getFrameExtents();if(i.multiply($),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,q.mapSize.y=r.y)),q.map===null||Y===!0||L===!0){let st=this.type!==qn?{minFilter:Be,magFilter:Be}:{};q.map!==null&&q.map.dispose(),q.map=new Jn(i.x,i.y,st),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}s.setRenderTarget(q.map),s.clear();let et=q.getViewportCount();for(let st=0;st<et;st++){let ft=q.getViewport(st);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),H.viewport(a),q.updateMatrices(J,st),n=q.getFrustum(),M(E,P,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===qn&&v(q,P),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(N,y,w)};function v(T,E){let P=t.update(_);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Jn(i.x,i.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(E,null,P,m,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(E,null,P,f,_,null)}function x(T,E,P,N){let y=null,w=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(w!==void 0)y=w;else if(y=P.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let H=y.uuid,Y=E.uuid,L=l[H];L===void 0&&(L={},l[H]=L);let W=L[Y];W===void 0&&(W=y.clone(),L[Y]=W,E.addEventListener("dispose",R)),y=W}if(y.visible=E.visible,y.wireframe=E.wireframe,N===qn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=s.properties.get(y);H.light=P}return y}function M(T,E,P,N,y){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let Y=t.update(T),L=T.material;if(Array.isArray(L)){let W=Y.groups;for(let G=0,J=W.length;G<J;G++){let q=W[G],$=L[q.materialIndex];if($&&$.visible){let et=x(T,$,N,y);T.onBeforeShadow(s,T,E,P,Y,et,q),s.renderBufferDirect(P,null,Y,et,T,q),T.onAfterShadow(s,T,E,P,Y,et,q)}}}else if(L.visible){let W=x(T,L,N,y);T.onBeforeShadow(s,T,E,P,Y,W,null),s.renderBufferDirect(P,null,Y,W,T,null),T.onAfterShadow(s,T,E,P,Y,W,null)}}let H=T.children;for(let Y=0,L=H.length;Y<L;Y++)M(H[Y],E,P,N,y)}function R(T){T.target.removeEventListener("dispose",R);for(let P in l){let N=l[P],y=T.target.uuid;y in N&&(N[y].dispose(),delete N[y])}}}function Xg(s,t,e){let n=e.isWebGL2;function i(){let I=!1,at=new Ue,O=null,nt=new Ue(0,0,0,0);return{setMask:function(ct){O!==ct&&!I&&(s.colorMask(ct,ct,ct,ct),O=ct)},setLocked:function(ct){I=ct},setClear:function(ct,Gt,ne,Fe,hn){hn===!0&&(ct*=Fe,Gt*=Fe,ne*=Fe),at.set(ct,Gt,ne,Fe),nt.equals(at)===!1&&(s.clearColor(ct,Gt,ne,Fe),nt.copy(at))},reset:function(){I=!1,O=null,nt.set(-1,0,0,0)}}}function r(){let I=!1,at=null,O=null,nt=null;return{setTest:function(ct){ct?dt(s.DEPTH_TEST):jt(s.DEPTH_TEST)},setMask:function(ct){at!==ct&&!I&&(s.depthMask(ct),at=ct)},setFunc:function(ct){if(O!==ct){switch(ct){case Sf:s.depthFunc(s.NEVER);break;case wf:s.depthFunc(s.ALWAYS);break;case Ef:s.depthFunc(s.LESS);break;case Zr:s.depthFunc(s.LEQUAL);break;case Tf:s.depthFunc(s.EQUAL);break;case Af:s.depthFunc(s.GEQUAL);break;case Rf:s.depthFunc(s.GREATER);break;case Cf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}O=ct}},setLocked:function(ct){I=ct},setClear:function(ct){nt!==ct&&(s.clearDepth(ct),nt=ct)},reset:function(){I=!1,at=null,O=null,nt=null}}}function a(){let I=!1,at=null,O=null,nt=null,ct=null,Gt=null,ne=null,Fe=null,hn=null;return{setTest:function(ie){I||(ie?dt(s.STENCIL_TEST):jt(s.STENCIL_TEST))},setMask:function(ie){at!==ie&&!I&&(s.stencilMask(ie),at=ie)},setFunc:function(ie,Je,Pn){(O!==ie||nt!==Je||ct!==Pn)&&(s.stencilFunc(ie,Je,Pn),O=ie,nt=Je,ct=Pn)},setOp:function(ie,Je,Pn){(Gt!==ie||ne!==Je||Fe!==Pn)&&(s.stencilOp(ie,Je,Pn),Gt=ie,ne=Je,Fe=Pn)},setLocked:function(ie){I=ie},setClear:function(ie){hn!==ie&&(s.clearStencil(ie),hn=ie)},reset:function(){I=!1,at=null,O=null,nt=null,ct=null,Gt=null,ne=null,Fe=null,hn=null}}}let o=new i,c=new r,l=new a,h=new WeakMap,u=new WeakMap,m={},f={},d=new WeakMap,_=[],p=null,g=!1,v=null,x=null,M=null,R=null,T=null,E=null,P=null,N=new Rt(0,0,0),y=0,w=!1,H=null,Y=null,L=null,W=null,G=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,$=0,et=s.getParameter(s.VERSION);et.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(et)[1]),q=$>=1):et.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),q=$>=2);let st=null,ft={},Lt=s.getParameter(s.SCISSOR_BOX),B=s.getParameter(s.VIEWPORT),j=new Ue().fromArray(Lt),ut=new Ue().fromArray(B);function wt(I,at,O,nt){let ct=new Uint8Array(4),Gt=s.createTexture();s.bindTexture(I,Gt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ne=0;ne<O;ne++)n&&(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)?s.texImage3D(at,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(at+ne,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return Gt}let xt={};xt[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),xt[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(xt[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xt[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),dt(s.DEPTH_TEST),c.setFunc(Zr),Ot(!1),Ht(ml),dt(s.CULL_FACE),Mt(di);function dt(I){m[I]!==!0&&(s.enable(I),m[I]=!0)}function jt(I){m[I]!==!1&&(s.disable(I),m[I]=!1)}function Et(I,at){return f[I]!==at?(s.bindFramebuffer(I,at),f[I]=at,n&&(I===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=at),I===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=at)),!0):!1}function D(I,at){let O=_,nt=!1;if(I){O=d.get(at),O===void 0&&(O=[],d.set(at,O));let ct=I.textures;if(O.length!==ct.length||O[0]!==s.COLOR_ATTACHMENT0){for(let Gt=0,ne=ct.length;Gt<ne;Gt++)O[Gt]=s.COLOR_ATTACHMENT0+Gt;O.length=ct.length,nt=!0}}else O[0]!==s.BACK&&(O[0]=s.BACK,nt=!0);if(nt)if(e.isWebGL2)s.drawBuffers(O);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(O);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function ke(I){return p!==I?(s.useProgram(I),p=I,!0):!1}let vt={[Ni]:s.FUNC_ADD,[cf]:s.FUNC_SUBTRACT,[lf]:s.FUNC_REVERSE_SUBTRACT};if(n)vt[_l]=s.MIN,vt[vl]=s.MAX;else{let I=t.get("EXT_blend_minmax");I!==null&&(vt[_l]=I.MIN_EXT,vt[vl]=I.MAX_EXT)}let Bt={[hf]:s.ZERO,[uf]:s.ONE,[ff]:s.SRC_COLOR,[zo]:s.SRC_ALPHA,[_f]:s.SRC_ALPHA_SATURATE,[gf]:s.DST_COLOR,[pf]:s.DST_ALPHA,[df]:s.ONE_MINUS_SRC_COLOR,[Do]:s.ONE_MINUS_SRC_ALPHA,[xf]:s.ONE_MINUS_DST_COLOR,[mf]:s.ONE_MINUS_DST_ALPHA,[vf]:s.CONSTANT_COLOR,[yf]:s.ONE_MINUS_CONSTANT_COLOR,[Mf]:s.CONSTANT_ALPHA,[bf]:s.ONE_MINUS_CONSTANT_ALPHA};function Mt(I,at,O,nt,ct,Gt,ne,Fe,hn,ie){if(I===di){g===!0&&(jt(s.BLEND),g=!1);return}if(g===!1&&(dt(s.BLEND),g=!0),I!==of){if(I!==v||ie!==w){if((x!==Ni||T!==Ni)&&(s.blendEquation(s.FUNC_ADD),x=Ni,T=Ni),ie)switch(I){case pi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $r:s.blendFunc(s.ONE,s.ONE);break;case gl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case pi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $r:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case gl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case xl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,R=null,E=null,P=null,N.set(0,0,0),y=0,v=I,w=ie}return}ct=ct||at,Gt=Gt||O,ne=ne||nt,(at!==x||ct!==T)&&(s.blendEquationSeparate(vt[at],vt[ct]),x=at,T=ct),(O!==M||nt!==R||Gt!==E||ne!==P)&&(s.blendFuncSeparate(Bt[O],Bt[nt],Bt[Gt],Bt[ne]),M=O,R=nt,E=Gt,P=ne),(Fe.equals(N)===!1||hn!==y)&&(s.blendColor(Fe.r,Fe.g,Fe.b,hn),N.copy(Fe),y=hn),v=I,w=!1}function Wt(I,at){I.side===bn?jt(s.CULL_FACE):dt(s.CULL_FACE);let O=I.side===en;at&&(O=!O),Ot(O),I.blending===pi&&I.transparent===!1?Mt(di):Mt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),c.setFunc(I.depthFunc),c.setTest(I.depthTest),c.setMask(I.depthWrite),o.setMask(I.colorWrite);let nt=I.stencilWrite;l.setTest(nt),nt&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),A(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):jt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(I){H!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),H=I)}function Ht(I){I!==rf?(dt(s.CULL_FACE),I!==Y&&(I===ml?s.cullFace(s.BACK):I===af?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):jt(s.CULL_FACE),Y=I}function ge(I){I!==L&&(q&&s.lineWidth(I),L=I)}function A(I,at,O){I?(dt(s.POLYGON_OFFSET_FILL),(W!==at||G!==O)&&(s.polygonOffset(at,O),W=at,G=O)):jt(s.POLYGON_OFFSET_FILL)}function b(I){I?dt(s.SCISSOR_TEST):jt(s.SCISSOR_TEST)}function V(I){I===void 0&&(I=s.TEXTURE0+J-1),st!==I&&(s.activeTexture(I),st=I)}function Z(I,at,O){O===void 0&&(st===null?O=s.TEXTURE0+J-1:O=st);let nt=ft[O];nt===void 0&&(nt={type:void 0,texture:void 0},ft[O]=nt),(nt.type!==I||nt.texture!==at)&&(st!==O&&(s.activeTexture(O),st=O),s.bindTexture(I,at||xt[I]),nt.type=I,nt.texture=at)}function Q(){let I=ft[st];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function zt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Vt(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _t(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(I){j.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function mt(I){ut.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ut.copy(I))}function Xt(I,at){let O=u.get(at);O===void 0&&(O=new WeakMap,u.set(at,O));let nt=O.get(I);nt===void 0&&(nt=s.getUniformBlockIndex(at,I.name),O.set(I,nt))}function Ct(I,at){let nt=u.get(at).get(I);h.get(at)!==nt&&(s.uniformBlockBinding(at,nt,I.__bindingPointIndex),h.set(at,nt))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},st=null,ft={},f={},d=new WeakMap,_=[],p=null,g=!1,v=null,x=null,M=null,R=null,T=null,E=null,P=null,N=new Rt(0,0,0),y=0,w=!1,H=null,Y=null,L=null,W=null,G=null,j.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:dt,disable:jt,bindFramebuffer:Et,drawBuffers:D,useProgram:ke,setBlending:Mt,setMaterial:Wt,setFlipSided:Ot,setCullFace:Ht,setLineWidth:ge,setPolygonOffset:A,setScissorTest:b,activeTexture:V,bindTexture:Z,unbindTexture:Q,compressedTexImage2D:K,compressedTexImage3D:It,texImage2D:Vt,texImage3D:_t,updateUBOMapping:Xt,uniformBlockBinding:Ct,texStorage2D:tt,texStorage3D:ye,texSubImage2D:bt,texSubImage3D:rt,compressedTexSubImage2D:ot,compressedTexSubImage3D:zt,scissor:pt,viewport:mt,reset:le}}function qg(s,t,e,n,i,r,a){let o=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new lt,u=new WeakMap,m,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,b){return d?new OffscreenCanvas(A,b):na("canvas")}function p(A,b,V,Z){let Q=1,K=ge(A);if((K.width>Z||K.height>Z)&&(Q=Z/Math.max(K.width,K.height)),Q<1||b===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let It=b?Ho:Math.floor,bt=It(Q*K.width),rt=It(Q*K.height);m===void 0&&(m=_(bt,rt));let ot=V?_(bt,rt):m;return ot.width=bt,ot.height=rt,ot.getContext("2d").drawImage(A,0,0,bt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+bt+"x"+rt+")."),ot}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),A;return A}function g(A){let b=ge(A);return jl(b.width)&&jl(b.height)}function v(A){return o?!1:A.wrapS!==Sn||A.wrapT!==Sn||A.minFilter!==Be&&A.minFilter!==tn}function x(A,b){return A.generateMipmaps&&b&&A.minFilter!==Be&&A.minFilter!==tn}function M(A){s.generateMipmap(A)}function R(A,b,V,Z,Q=!1){if(o===!1)return b;if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=b;if(b===s.RED&&(V===s.FLOAT&&(K=s.R32F),V===s.HALF_FLOAT&&(K=s.R16F),V===s.UNSIGNED_BYTE&&(K=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.R8UI),V===s.UNSIGNED_SHORT&&(K=s.R16UI),V===s.UNSIGNED_INT&&(K=s.R32UI),V===s.BYTE&&(K=s.R8I),V===s.SHORT&&(K=s.R16I),V===s.INT&&(K=s.R32I)),b===s.RG&&(V===s.FLOAT&&(K=s.RG32F),V===s.HALF_FLOAT&&(K=s.RG16F),V===s.UNSIGNED_BYTE&&(K=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(K=s.RG8UI),V===s.UNSIGNED_SHORT&&(K=s.RG16UI),V===s.UNSIGNED_INT&&(K=s.RG32UI),V===s.BYTE&&(K=s.RG8I),V===s.SHORT&&(K=s.RG16I),V===s.INT&&(K=s.RG32I)),b===s.RGBA){let It=Q?jr:te.getTransfer(Z);V===s.FLOAT&&(K=s.RGBA32F),V===s.HALF_FLOAT&&(K=s.RGBA16F),V===s.UNSIGNED_BYTE&&(K=It===re?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function T(A,b,V){return x(A,V)===!0||A.isFramebufferTexture&&A.minFilter!==Be&&A.minFilter!==tn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function E(A){return A===Be||A===yl||A===Us?s.NEAREST:s.LINEAR}function P(A){let b=A.target;b.removeEventListener("dispose",P),y(b),b.isVideoTexture&&u.delete(b)}function N(A){let b=A.target;b.removeEventListener("dispose",N),H(b)}function y(A){let b=n.get(A);if(b.__webglInit===void 0)return;let V=A.source,Z=f.get(V);if(Z){let Q=Z[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(A),Object.keys(Z).length===0&&f.delete(V)}n.remove(A)}function w(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let V=A.source,Z=f.get(V);delete Z[b.__cacheKey],a.memory.textures--}function H(A){let b=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let Q=0;Q<b.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)s.deleteFramebuffer(b.__webglFramebuffer[Z]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let V=A.textures;for(let Z=0,Q=V.length;Z<Q;Z++){let K=n.get(V[Z]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(A)}let Y=0;function L(){Y=0}function W(){let A=Y;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),Y+=1,A}function G(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function J(A,b){let V=n.get(A);if(A.isVideoTexture&&Ot(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){let Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(V,A,b);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function q(A,b){let V=n.get(A);if(A.version>0&&V.__version!==A.version){ut(V,A,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function $(A,b){let V=n.get(A);if(A.version>0&&V.__version!==A.version){ut(V,A,b);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function et(A,b){let V=n.get(A);if(A.version>0&&V.__version!==A.version){wt(V,A,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}let st={[Oo]:s.REPEAT,[Sn]:s.CLAMP_TO_EDGE,[ko]:s.MIRRORED_REPEAT},ft={[Be]:s.NEAREST,[yl]:s.NEAREST_MIPMAP_NEAREST,[Us]:s.NEAREST_MIPMAP_LINEAR,[tn]:s.LINEAR,[Za]:s.LINEAR_MIPMAP_NEAREST,[$n]:s.LINEAR_MIPMAP_LINEAR},Lt={[$f]:s.NEVER,[td]:s.ALWAYS,[Zf]:s.LESS,[nu]:s.LEQUAL,[Jf]:s.EQUAL,[Qf]:s.GEQUAL,[Kf]:s.GREATER,[jf]:s.NOTEQUAL};function B(A,b,V){if(b.type===Dn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===tn||b.magFilter===Za||b.magFilter===Us||b.magFilter===$n||b.minFilter===tn||b.minFilter===Za||b.minFilter===Us||b.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),V?(s.texParameteri(A,s.TEXTURE_WRAP_S,st[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,st[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,st[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,ft[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,ft[b.minFilter])):(s.texParameteri(A,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(A,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==Sn||b.wrapT!==Sn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(A,s.TEXTURE_MAG_FILTER,E(b.magFilter)),s.texParameteri(A,s.TEXTURE_MIN_FILTER,E(b.minFilter)),b.minFilter!==Be&&b.minFilter!==tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Lt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Be||b.minFilter!==Us&&b.minFilter!==$n||b.type===Dn&&t.has("OES_texture_float_linear")===!1||o===!1&&b.type===Ys&&t.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function j(A,b){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",P));let Z=b.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let K=G(b);if(K!==A.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[K].usedTimes++;let It=Q[A.__cacheKey];It!==void 0&&(Q[A.__cacheKey].usedTimes--,It.usedTimes===0&&w(b)),A.__cacheKey=K,A.__webglTexture=Q[K].texture}return V}function ut(A,b,V){let Z=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=s.TEXTURE_3D);let Q=j(A,b),K=b.source;e.bindTexture(Z,A.__webglTexture,s.TEXTURE0+V);let It=n.get(K);if(K.version!==It.__version||Q===!0){e.activeTexture(s.TEXTURE0+V);let bt=te.getPrimaries(te.workingColorSpace),rt=b.colorSpace===ui?null:te.getPrimaries(b.colorSpace),ot=b.colorSpace===ui||bt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let zt=v(b)&&g(b.image)===!1,tt=p(b.image,zt,!1,i.maxTextureSize);tt=Ht(b,tt);let ye=g(tt)||o,Vt=r.convert(b.format,b.colorSpace),_t=r.convert(b.type),pt=R(b.internalFormat,Vt,_t,b.colorSpace,b.isVideoTexture);B(Z,b,ye);let mt,Xt=b.mipmaps,Ct=o&&b.isVideoTexture!==!0&&pt!==tu,le=It.__version===void 0||Q===!0,I=K.dataReady,at=T(b,tt,ye);if(b.isDepthTexture)pt=s.DEPTH_COMPONENT,o?b.type===Dn?pt=s.DEPTH_COMPONENT32F:b.type===fi?pt=s.DEPTH_COMPONENT24:b.type===Oi?pt=s.DEPTH24_STENCIL8:pt=s.DEPTH_COMPONENT16:b.type===Dn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===ki&&pt===s.DEPTH_COMPONENT&&b.type!==Cc&&b.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=fi,_t=r.convert(b.type)),b.format===vs&&pt===s.DEPTH_COMPONENT&&(pt=s.DEPTH_STENCIL,b.type!==Oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Oi,_t=r.convert(b.type))),le&&(Ct?e.texStorage2D(s.TEXTURE_2D,1,pt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,pt,tt.width,tt.height,0,Vt,_t,null));else if(b.isDataTexture)if(Xt.length>0&&ye){Ct&&le&&e.texStorage2D(s.TEXTURE_2D,at,pt,Xt[0].width,Xt[0].height);for(let O=0,nt=Xt.length;O<nt;O++)mt=Xt[O],Ct?I&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,mt.width,mt.height,Vt,_t,mt.data):e.texImage2D(s.TEXTURE_2D,O,pt,mt.width,mt.height,0,Vt,_t,mt.data);b.generateMipmaps=!1}else Ct?(le&&e.texStorage2D(s.TEXTURE_2D,at,pt,tt.width,tt.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,Vt,_t,tt.data)):e.texImage2D(s.TEXTURE_2D,0,pt,tt.width,tt.height,0,Vt,_t,tt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ct&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,pt,Xt[0].width,Xt[0].height,tt.depth);for(let O=0,nt=Xt.length;O<nt;O++)mt=Xt[O],b.format!==wn?Vt!==null?Ct?I&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,mt.width,mt.height,tt.depth,Vt,mt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,O,pt,mt.width,mt.height,tt.depth,0,mt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,mt.width,mt.height,tt.depth,Vt,_t,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,O,pt,mt.width,mt.height,tt.depth,0,Vt,_t,mt.data)}else{Ct&&le&&e.texStorage2D(s.TEXTURE_2D,at,pt,Xt[0].width,Xt[0].height);for(let O=0,nt=Xt.length;O<nt;O++)mt=Xt[O],b.format!==wn?Vt!==null?Ct?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,O,0,0,mt.width,mt.height,Vt,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,O,pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?I&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,mt.width,mt.height,Vt,_t,mt.data):e.texImage2D(s.TEXTURE_2D,O,pt,mt.width,mt.height,0,Vt,_t,mt.data)}else if(b.isDataArrayTexture)Ct?(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,pt,tt.width,tt.height,tt.depth),I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Vt,_t,tt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,pt,tt.width,tt.height,tt.depth,0,Vt,_t,tt.data);else if(b.isData3DTexture)Ct?(le&&e.texStorage3D(s.TEXTURE_3D,at,pt,tt.width,tt.height,tt.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Vt,_t,tt.data)):e.texImage3D(s.TEXTURE_3D,0,pt,tt.width,tt.height,tt.depth,0,Vt,_t,tt.data);else if(b.isFramebufferTexture){if(le)if(Ct)e.texStorage2D(s.TEXTURE_2D,at,pt,tt.width,tt.height);else{let O=tt.width,nt=tt.height;for(let ct=0;ct<at;ct++)e.texImage2D(s.TEXTURE_2D,ct,pt,O,nt,0,Vt,_t,null),O>>=1,nt>>=1}}else if(Xt.length>0&&ye){if(Ct&&le){let O=ge(Xt[0]);e.texStorage2D(s.TEXTURE_2D,at,pt,O.width,O.height)}for(let O=0,nt=Xt.length;O<nt;O++)mt=Xt[O],Ct?I&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,Vt,_t,mt):e.texImage2D(s.TEXTURE_2D,O,pt,Vt,_t,mt);b.generateMipmaps=!1}else if(Ct){if(le){let O=ge(tt);e.texStorage2D(s.TEXTURE_2D,at,pt,O.width,O.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Vt,_t,tt)}else e.texImage2D(s.TEXTURE_2D,0,pt,Vt,_t,tt);x(b,ye)&&M(Z),It.__version=K.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function wt(A,b,V){if(b.image.length!==6)return;let Z=j(A,b),Q=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+V);let K=n.get(Q);if(Q.version!==K.__version||Z===!0){e.activeTexture(s.TEXTURE0+V);let It=te.getPrimaries(te.workingColorSpace),bt=b.colorSpace===ui?null:te.getPrimaries(b.colorSpace),rt=b.colorSpace===ui||It===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ot=b.isCompressedTexture||b.image[0].isCompressedTexture,zt=b.image[0]&&b.image[0].isDataTexture,tt=[];for(let O=0;O<6;O++)!ot&&!zt?tt[O]=p(b.image[O],!1,!0,i.maxCubemapSize):tt[O]=zt?b.image[O].image:b.image[O],tt[O]=Ht(b,tt[O]);let ye=tt[0],Vt=g(ye)||o,_t=r.convert(b.format,b.colorSpace),pt=r.convert(b.type),mt=R(b.internalFormat,_t,pt,b.colorSpace),Xt=o&&b.isVideoTexture!==!0,Ct=K.__version===void 0||Z===!0,le=Q.dataReady,I=T(b,ye,Vt);B(s.TEXTURE_CUBE_MAP,b,Vt);let at;if(ot){Xt&&Ct&&e.texStorage2D(s.TEXTURE_CUBE_MAP,I,mt,ye.width,ye.height);for(let O=0;O<6;O++){at=tt[O].mipmaps;for(let nt=0;nt<at.length;nt++){let ct=at[nt];b.format!==wn?_t!==null?Xt?le&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt,0,0,ct.width,ct.height,_t,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt,mt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt,0,0,ct.width,ct.height,_t,pt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt,mt,ct.width,ct.height,0,_t,pt,ct.data)}}}else{if(at=b.mipmaps,Xt&&Ct){at.length>0&&I++;let O=ge(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,I,mt,O.width,O.height)}for(let O=0;O<6;O++)if(zt){Xt?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,tt[O].width,tt[O].height,_t,pt,tt[O].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,mt,tt[O].width,tt[O].height,0,_t,pt,tt[O].data);for(let nt=0;nt<at.length;nt++){let Gt=at[nt].image[O].image;Xt?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt+1,0,0,Gt.width,Gt.height,_t,pt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt+1,mt,Gt.width,Gt.height,0,_t,pt,Gt.data)}}else{Xt?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,_t,pt,tt[O]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,mt,_t,pt,tt[O]);for(let nt=0;nt<at.length;nt++){let ct=at[nt];Xt?le&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt+1,0,0,_t,pt,ct.image[O]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt+1,mt,_t,pt,ct.image[O])}}}x(b,Vt)&&M(s.TEXTURE_CUBE_MAP),K.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function xt(A,b,V,Z,Q,K){let It=r.convert(V.format,V.colorSpace),bt=r.convert(V.type),rt=R(V.internalFormat,It,bt,V.colorSpace);if(!n.get(b).__hasExternalTextures){let zt=Math.max(1,b.width>>K),tt=Math.max(1,b.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,rt,zt,tt,b.depth,0,It,bt,null):e.texImage2D(Q,K,rt,zt,tt,0,It,bt,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),Wt(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,n.get(V).__webglTexture,0,Mt(b)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,n.get(V).__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(A,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let Z=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(V||Wt(b)){let Q=b.depthTexture;Q&&Q.isDepthTexture&&(Q.type===Dn?Z=s.DEPTH_COMPONENT32F:Q.type===fi&&(Z=s.DEPTH_COMPONENT24));let K=Mt(b);Wt(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K,Z,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,K,Z,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,Z,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let Z=Mt(b);V&&Wt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,s.DEPTH24_STENCIL8,b.width,b.height):Wt(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Z,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,A)}else{let Z=b.textures;for(let Q=0;Q<Z.length;Q++){let K=Z[Q],It=r.convert(K.format,K.colorSpace),bt=r.convert(K.type),rt=R(K.internalFormat,It,bt,K.colorSpace),ot=Mt(b);V&&Wt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,rt,b.width,b.height):Wt(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,rt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,rt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function jt(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),J(b.depthTexture,0);let Z=n.get(b.depthTexture).__webglTexture,Q=Mt(b);if(b.depthTexture.format===ki)Wt(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Z,0);else if(b.depthTexture.format===vs)Wt(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Et(A){let b=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");jt(b.__webglFramebuffer,A)}else if(V){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]=s.createRenderbuffer(),dt(b.__webglDepthbuffer[Z],A,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),dt(b.__webglDepthbuffer,A,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function D(A,b,V){let Z=n.get(A);b!==void 0&&xt(Z.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Et(A)}function ke(A){let b=A.texture,V=n.get(A),Z=n.get(b);A.addEventListener("dispose",N);let Q=A.textures,K=A.isWebGLCubeRenderTarget===!0,It=Q.length>1,bt=g(A)||o;if(It||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=b.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(o&&b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[rt]=[];for(let ot=0;ot<b.mipmaps.length;ot++)V.__webglFramebuffer[rt][ot]=s.createFramebuffer()}else V.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(o&&b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)V.__webglFramebuffer[rt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(It)if(i.drawBuffers)for(let rt=0,ot=Q.length;rt<ot;rt++){let zt=n.get(Q[rt]);zt.__webglTexture===void 0&&(zt.__webglTexture=s.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&Wt(A)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){let ot=Q[rt];V.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[rt]);let zt=r.convert(ot.format,ot.colorSpace),tt=r.convert(ot.type),ye=R(ot.internalFormat,zt,tt,ot.colorSpace,A.isXRRenderTarget===!0),Vt=Mt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,ye,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,V.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),dt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),B(s.TEXTURE_CUBE_MAP,b,bt);for(let rt=0;rt<6;rt++)if(o&&b.mipmaps&&b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)xt(V.__webglFramebuffer[rt][ot],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else xt(V.__webglFramebuffer[rt],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);x(b,bt)&&M(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let rt=0,ot=Q.length;rt<ot;rt++){let zt=Q[rt],tt=n.get(zt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),B(s.TEXTURE_2D,zt,bt),xt(V.__webglFramebuffer,A,zt,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,0),x(zt,bt)&&M(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?rt=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,Z.__webglTexture),B(rt,b,bt),o&&b.mipmaps&&b.mipmaps.length>0)for(let ot=0;ot<b.mipmaps.length;ot++)xt(V.__webglFramebuffer[ot],A,b,s.COLOR_ATTACHMENT0,rt,ot);else xt(V.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,rt,0);x(b,bt)&&M(rt),e.unbindTexture()}A.depthBuffer&&Et(A)}function vt(A){let b=g(A)||o,V=A.textures;for(let Z=0,Q=V.length;Z<Q;Z++){let K=V[Z];if(x(K,b)){let It=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,bt=n.get(K).__webglTexture;e.bindTexture(It,bt),M(It),e.unbindTexture()}}}function Bt(A){if(o&&A.samples>0&&Wt(A)===!1){let b=A.textures,V=A.width,Z=A.height,Q=s.COLOR_BUFFER_BIT,K=[],It=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(A),rt=b.length>1;if(rt)for(let ot=0;ot<b.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ot=0;ot<b.length;ot++){K.push(s.COLOR_ATTACHMENT0+ot),A.depthBuffer&&K.push(It);let zt=bt.__ignoreDepthValues!==void 0?bt.__ignoreDepthValues:!1;if(zt===!1&&(A.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),rt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[ot]),zt===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[It]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[It])),rt){let tt=n.get(b[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,tt,0)}s.blitFramebuffer(0,0,V,Z,0,0,V,Z,Q,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,K)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let ot=0;ot<b.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,bt.__webglColorRenderbuffer[ot]);let zt=n.get(b[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}}function Mt(A){return Math.min(i.maxSamples,A.samples)}function Wt(A){let b=n.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ot(A){let b=a.render.frame;u.get(A)!==b&&(u.set(A,b),A.update())}function Ht(A,b){let V=A.colorSpace,Z=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Fo||V!==bi&&V!==ui&&(te.getTransfer(V)===re?o===!1?t.has("EXT_sRGB")===!0&&Z===wn?(A.format=Fo,A.minFilter=tn,A.generateMipmaps=!1):b=ia.sRGBToLinear(b):(Z!==wn||Q!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function ge(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=L,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=$,this.setTextureCube=et,this.rebindTextures=D,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Wt}function Yg(s,t,e){let n=e.isWebGL2;function i(r,a=ui){let o,c=te.getTransfer(a);if(r===gi)return s.UNSIGNED_BYTE;if(r===$h)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Zh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===kf)return s.BYTE;if(r===Ff)return s.SHORT;if(r===Cc)return s.UNSIGNED_SHORT;if(r===Yh)return s.INT;if(r===fi)return s.UNSIGNED_INT;if(r===Dn)return s.FLOAT;if(r===Ys)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Bf)return s.ALPHA;if(r===wn)return s.RGBA;if(r===Hf)return s.LUMINANCE;if(r===Vf)return s.LUMINANCE_ALPHA;if(r===ki)return s.DEPTH_COMPONENT;if(r===vs)return s.DEPTH_STENCIL;if(r===Fo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Jh)return s.RED;if(r===Kh)return s.RED_INTEGER;if(r===Gf)return s.RG;if(r===jh)return s.RG_INTEGER;if(r===Qh)return s.RGBA_INTEGER;if(r===Ja||r===Ka||r===ja||r===Qa)if(c===re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ja)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ka)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ja)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ka)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ja)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ml||r===bl||r===Sl||r===wl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ml)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Sl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===wl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===tu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===El||r===Tl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===El)return c===re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Tl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Al||r===Rl||r===Cl||r===Pl||r===Ll||r===Il||r===zl||r===Dl||r===Nl||r===Ul||r===Ol||r===kl||r===Fl||r===Bl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Al)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Rl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Cl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Pl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ll)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Il)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Dl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Nl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ul)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ol)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Fl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bl)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===to||r===Hl||r===Vl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===to)return c===re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Wf||r===Gl||r===Wl||r===Xl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===to)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Gl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Wl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Oi?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var tc=class extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ve=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},$g={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(l,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],m=h.position.distanceTo(u.position),f=.02,d=.005;l.inputState.pinching&&m>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&m<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($g)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jg=`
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

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new nn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new pn({extensions:{fragDepth:!0},vertexShader:Zg,fragmentShader:Jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new $t(new Mi(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},nc=class extends _i{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,m=null,f=null,d=null,_=new ec,p=e.getContextAttributes(),g=null,v=null,x=[],M=[],R=new lt,T=null,E=new je;E.layers.enable(1),E.viewport=new Ue;let P=new je;P.layers.enable(2),P.viewport=new Ue;let N=[E,P],y=new tc;y.layers.enable(1),y.layers.enable(2);let w=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=x[B];return j===void 0&&(j=new Ws,x[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=x[B];return j===void 0&&(j=new Ws,x[B]=j),j.getGripSpace()},this.getHand=function(B){let j=x[B];return j===void 0&&(j=new Ws,x[B]=j),j.getHandSpace()};function Y(B){let j=M.indexOf(B.inputSource);if(j===-1)return;let ut=x[j];ut!==void 0&&(ut.update(B.inputSource,B.frame,l||a),ut.dispatchEvent({type:B.type,data:B.inputSource}))}function L(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",W);for(let B=0;B<x.length;B++){let j=M[B];j!==null&&(M[B]=null,x[B].disconnect(j))}w=null,H=null,_.reset(),t.setRenderTarget(g),f=null,m=null,u=null,i=null,v=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",L),i.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:i.renderState.layers===void 0?p.antialias:!0,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Jn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,ut=null,wt=null;p.depth&&(wt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?vs:ki,ut=p.stencil?Oi:fi);let xt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=new XRWebGLBinding(i,e),m=u.createProjectionLayer(xt),i.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),v=new Jn(m.textureWidth,m.textureHeight,{format:wn,type:gi,depthTexture:new da(m.textureWidth,m.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0});let dt=t.properties.get(v);dt.__ignoreDepthValues=m.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Lt.setContext(i),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function W(B){for(let j=0;j<B.removed.length;j++){let ut=B.removed[j],wt=M.indexOf(ut);wt>=0&&(M[wt]=null,x[wt].disconnect(ut))}for(let j=0;j<B.added.length;j++){let ut=B.added[j],wt=M.indexOf(ut);if(wt===-1){for(let dt=0;dt<x.length;dt++)if(dt>=M.length){M.push(ut),wt=dt;break}else if(M[dt]===null){M[dt]=ut,wt=dt;break}if(wt===-1)break}let xt=x[wt];xt&&xt.connect(ut)}}let G=new C,J=new C;function q(B,j,ut){G.setFromMatrixPosition(j.matrixWorld),J.setFromMatrixPosition(ut.matrixWorld);let wt=G.distanceTo(J),xt=j.projectionMatrix.elements,dt=ut.projectionMatrix.elements,jt=xt[14]/(xt[10]-1),Et=xt[14]/(xt[10]+1),D=(xt[9]+1)/xt[5],ke=(xt[9]-1)/xt[5],vt=(xt[8]-1)/xt[0],Bt=(dt[8]+1)/dt[0],Mt=jt*vt,Wt=jt*Bt,Ot=wt/(-vt+Bt),Ht=Ot*-vt;j.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(Ht),B.translateZ(Ot),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert();let ge=jt+Ot,A=Et+Ot,b=Mt-Ht,V=Wt+(wt-Ht),Z=D*Et/A*ge,Q=ke*Et/A*ge;B.projectionMatrix.makePerspective(b,V,Z,Q,ge,A),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}function $(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;_.texture!==null&&(B.near=_.depthNear,B.far=_.depthFar),y.near=P.near=E.near=B.near,y.far=P.far=E.far=B.far,(w!==y.near||H!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,H=y.far,E.near=w,E.far=H,P.near=w,P.far=H,E.updateProjectionMatrix(),P.updateProjectionMatrix(),B.updateProjectionMatrix());let j=B.parent,ut=y.cameras;$(y,j);for(let wt=0;wt<ut.length;wt++)$(ut[wt],j);ut.length===2?q(y,E,P):y.projectionMatrix.copy(E.projectionMatrix),et(B,y,j)};function et(B,j,ut){ut===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(ut.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Bo*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function(B){c=B,m!==null&&(m.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return _.texture!==null};let st=null;function ft(B,j){if(h=j.getViewerPose(l||a),d=j,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let wt=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,wt=!0);for(let dt=0;dt<ut.length;dt++){let jt=ut[dt],Et=null;if(f!==null)Et=f.getViewport(jt);else{let ke=u.getViewSubImage(m,jt);Et=ke.viewport,dt===0&&(t.setRenderTargetTextures(v,ke.colorTexture,m.ignoreDepthValues?void 0:ke.depthStencilTexture),t.setRenderTarget(v))}let D=N[dt];D===void 0&&(D=new je,D.layers.enable(dt),D.viewport=new Ue,N[dt]=D),D.matrix.fromArray(jt.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(jt.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(Et.x,Et.y,Et.width,Et.height),dt===0&&(y.matrix.copy(D.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),wt===!0&&y.cameras.push(D)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let dt=u.getDepthInformation(ut[0]);dt&&dt.isValid&&dt.texture&&_.init(t,dt,i.renderState)}}for(let ut=0;ut<x.length;ut++){let wt=M[ut],xt=x[ut];wt!==null&&xt!==void 0&&xt.update(wt,j,l||a)}_.render(t,y),st&&st(B,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),d=null}let Lt=new au;Lt.setAnimationLoop(ft),this.setAnimationLoop=function(B){st=B},this.dispose=function(){}}},zi=new Un,Kg=new ae;function jg(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,ru(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,x,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),m(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),d(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,v,x):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===en&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===en&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let v=t.get(g),x=v.envMap,M=v.envMapRotation;if(x&&(p.envMap.value=x,zi.copy(M),zi.x*=-1,zi.y*=-1,zi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),p.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(zi)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap){p.lightMap.value=g.lightMap;let R=s._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=g.lightMapIntensity*R,e(g.lightMap,p.lightMapTransform)}g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=x*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function m(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),t.get(g).envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&p.clearcoatNormalScale.value.negate())),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qg(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,x){let M=x.program;n.uniformBlockBinding(v,M)}function l(v,x){let M=i[v.id];M===void 0&&(d(v),M=h(v),i[v.id]=M,v.addEventListener("dispose",p));let R=x.program;n.updateUBOMapping(v,R);let T=t.render.frame;r[v.id]!==T&&(m(v),r[v.id]=T)}function h(v){let x=u();v.__bindingPointIndex=x;let M=s.createBuffer(),R=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,R,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(v){let x=i[v.id],M=v.uniforms,R=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,E=M.length;T<E;T++){let P=Array.isArray(M[T])?M[T]:[M[T]];for(let N=0,y=P.length;N<y;N++){let w=P[N];if(f(w,T,N,R)===!0){let H=w.__offset,Y=Array.isArray(w.value)?w.value:[w.value],L=0;for(let W=0;W<Y.length;W++){let G=Y[W],J=_(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,H+L,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,L),L+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,H,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,x,M,R){let T=v.value,E=x+"_"+M;if(R[E]===void 0)return typeof T=="number"||typeof T=="boolean"?R[E]=T:R[E]=T.clone(),!0;{let P=R[E];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return R[E]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function d(v){let x=v.uniforms,M=0,R=16;for(let E=0,P=x.length;E<P;E++){let N=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,w=N.length;y<w;y++){let H=N[y],Y=Array.isArray(H.value)?H.value:[H.value];for(let L=0,W=Y.length;L<W;L++){let G=Y[L],J=_(G),q=M%R;q!==0&&R-q<J.boundary&&(M+=R-q),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=J.storage}}}let T=M%R;return T>0&&(M+=R-T),v.__size=M,v.__cache={},this}function _(v){let x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function p(v){let x=v.target;x.removeEventListener("dispose",p);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:g}}var Ss=class{constructor(t={}){let{canvas:e=nd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let m;n!==null?m=n.getContextAttributes().alpha:m=a;let f=new Uint32Array(4),d=new Int32Array(4),_=null,p=null,g=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this._useLegacyLights=!1,this.toneMapping=mi,this.toneMappingExposure=1;let x=this,M=!1,R=0,T=0,E=null,P=-1,N=null,y=new Ue,w=new Ue,H=null,Y=new Rt(0),L=0,W=e.width,G=e.height,J=1,q=null,$=null,et=new Ue(0,0,W,G),st=new Ue(0,0,W,G),ft=!1,Lt=new $s,B=!1,j=!1,ut=null,wt=new ae,xt=new lt,dt=new C,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Et(){return E===null?J:1}let D=n;function ke(S,z){for(let k=0;k<S.length;k++){let F=S[k],U=e.getContext(F,z);if(U!==null)return U}return null}try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",at,!1),D===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),D=ke(z,S),D===null)throw ke(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let vt,Bt,Mt,Wt,Ot,Ht,ge,A,b,V,Z,Q,K,It,bt,rt,ot,zt,tt,ye,Vt,_t,pt,mt;function Xt(){vt=new m0(D),Bt=new l0(D,vt,t),vt.init(Bt),_t=new Yg(D,vt,Bt),Mt=new Xg(D,vt,Bt),Wt=new _0(D),Ot=new zg,Ht=new qg(D,vt,Mt,Ot,Bt,_t,Wt),ge=new u0(x),A=new p0(x),b=new wd(D,Bt),pt=new o0(D,vt,b,Bt),V=new g0(D,b,Wt,pt),Z=new b0(D,V,b,Wt),tt=new M0(D,Bt,Ht),rt=new h0(Ot),Q=new Ig(x,ge,A,vt,Bt,pt,rt),K=new jg(x,Ot),It=new Ng,bt=new Hg(vt,Bt),zt=new a0(x,ge,A,Mt,Z,m,c),ot=new Wg(x,Z,Bt),mt=new Qg(D,Wt,Bt,Mt),ye=new c0(D,vt,Wt,Bt),Vt=new x0(D,vt,Wt,Bt),Wt.programs=Q.programs,x.capabilities=Bt,x.extensions=vt,x.properties=Ot,x.renderLists=It,x.shadowMap=ot,x.state=Mt,x.info=Wt}Xt();let Ct=new nc(x,D);this.xr=Ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=vt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=vt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(S){S!==void 0&&(J=S,this.setSize(W,G,!1))},this.getSize=function(S){return S.set(W,G)},this.setSize=function(S,z,k=!0){if(Ct.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=S,G=z,e.width=Math.floor(S*J),e.height=Math.floor(z*J),k===!0&&(e.style.width=S+"px",e.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(W*J,G*J).floor()},this.setDrawingBufferSize=function(S,z,k){W=S,G=z,J=k,e.width=Math.floor(S*k),e.height=Math.floor(z*k),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(y)},this.getViewport=function(S){return S.copy(et)},this.setViewport=function(S,z,k,F){S.isVector4?et.set(S.x,S.y,S.z,S.w):et.set(S,z,k,F),Mt.viewport(y.copy(et).multiplyScalar(J).round())},this.getScissor=function(S){return S.copy(st)},this.setScissor=function(S,z,k,F){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,z,k,F),Mt.scissor(w.copy(st).multiplyScalar(J).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(S){Mt.setScissorTest(ft=S)},this.setOpaqueSort=function(S){q=S},this.setTransparentSort=function(S){$=S},this.getClearColor=function(S){return S.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(S=!0,z=!0,k=!0){let F=0;if(S){let U=!1;if(E!==null){let ht=E.texture.format;U=ht===Qh||ht===jh||ht===Kh}if(U){let ht=E.texture.type,gt=ht===gi||ht===fi||ht===Cc||ht===Oi||ht===$h||ht===Zh,yt=zt.getClearColor(),St=zt.getClearAlpha(),kt=yt.r,Tt=yt.g,Pt=yt.b;gt?(f[0]=kt,f[1]=Tt,f[2]=Pt,f[3]=St,D.clearBufferuiv(D.COLOR,0,f)):(d[0]=kt,d[1]=Tt,d[2]=Pt,d[3]=St,D.clearBufferiv(D.COLOR,0,d))}else F|=D.COLOR_BUFFER_BIT}z&&(F|=D.DEPTH_BUFFER_BIT),k&&(F|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",at,!1),It.dispose(),bt.dispose(),Ot.dispose(),ge.dispose(),A.dispose(),Z.dispose(),pt.dispose(),mt.dispose(),Q.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",hn),Ct.removeEventListener("sessionend",ie),ut&&(ut.dispose(),ut=null),Je.stop()};function le(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let S=Wt.autoReset,z=ot.enabled,k=ot.autoUpdate,F=ot.needsUpdate,U=ot.type;Xt(),Wt.autoReset=S,ot.enabled=z,ot.autoUpdate=k,ot.needsUpdate=F,ot.type=U}function at(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function O(S){let z=S.target;z.removeEventListener("dispose",O),nt(z)}function nt(S){ct(S),Ot.remove(S)}function ct(S){let z=Ot.get(S).programs;z!==void 0&&(z.forEach(function(k){Q.releaseProgram(k)}),S.isShaderMaterial&&Q.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,k,F,U,ht){z===null&&(z=jt);let gt=U.isMesh&&U.matrixWorld.determinant()<0,yt=Ku(S,z,k,F,U);Mt.setMaterial(F,gt);let St=k.index,kt=1;if(F.wireframe===!0){if(St=V.getWireframeAttribute(k),St===void 0)return;kt=2}let Tt=k.drawRange,Pt=k.attributes.position,xe=Tt.start*kt,sn=(Tt.start+Tt.count)*kt;ht!==null&&(xe=Math.max(xe,ht.start*kt),sn=Math.min(sn,(ht.start+ht.count)*kt)),St!==null?(xe=Math.max(xe,0),sn=Math.min(sn,St.count)):Pt!=null&&(xe=Math.max(xe,0),sn=Math.min(sn,Pt.count));let Ie=sn-xe;if(Ie<0||Ie===1/0)return;pt.setup(U,F,yt,k,St);let kn,pe=ye;if(St!==null&&(kn=b.get(St),pe=Vt,pe.setIndex(kn)),U.isMesh)F.wireframe===!0?(Mt.setLineWidth(F.wireframeLinewidth*Et()),pe.setMode(D.LINES)):pe.setMode(D.TRIANGLES);else if(U.isLine){let Dt=F.linewidth;Dt===void 0&&(Dt=1),Mt.setLineWidth(Dt*Et()),U.isLineSegments?pe.setMode(D.LINES):U.isLineLoop?pe.setMode(D.LINE_LOOP):pe.setMode(D.LINE_STRIP)}else U.isPoints?pe.setMode(D.POINTS):U.isSprite&&pe.setMode(D.TRIANGLES);if(U.isBatchedMesh)pe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else if(U.isInstancedMesh)pe.renderInstances(xe,Ie,U.count);else if(k.isInstancedBufferGeometry){let Dt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ha=Math.min(k.instanceCount,Dt);pe.renderInstances(xe,Ie,Ha)}else pe.render(xe,Ie)};function Gt(S,z,k){S.transparent===!0&&S.side===bn&&S.forceSinglePass===!1?(S.side=en,S.needsUpdate=!0,mr(S,z,k),S.side=xi,S.needsUpdate=!0,mr(S,z,k),S.side=bn):mr(S,z,k)}this.compile=function(S,z,k=null){k===null&&(k=S),p=bt.get(k),p.init(),v.push(p),k.traverseVisible(function(U){U.isLight&&U.layers.test(z.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),S!==k&&S.traverseVisible(function(U){U.isLight&&U.layers.test(z.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights(x._useLegacyLights);let F=new Set;return S.traverse(function(U){let ht=U.material;if(ht)if(Array.isArray(ht))for(let gt=0;gt<ht.length;gt++){let yt=ht[gt];Gt(yt,k,U),F.add(yt)}else Gt(ht,k,U),F.add(ht)}),v.pop(),p=null,F},this.compileAsync=function(S,z,k=null){let F=this.compile(S,z,k);return new Promise(U=>{function ht(){if(F.forEach(function(gt){Ot.get(gt).currentProgram.isReady()&&F.delete(gt)}),F.size===0){U(S);return}setTimeout(ht,10)}vt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ne=null;function Fe(S){ne&&ne(S)}function hn(){Je.stop()}function ie(){Je.start()}let Je=new au;Je.setAnimationLoop(Fe),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(S){ne=S,Ct.setAnimationLoop(S),S===null?Je.stop():Je.start()},Ct.addEventListener("sessionstart",hn),Ct.addEventListener("sessionend",ie),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Ct.enabled===!0&&Ct.isPresenting===!0&&(Ct.cameraAutoUpdate===!0&&Ct.updateCamera(z),z=Ct.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,z,E),p=bt.get(S,v.length),p.init(),v.push(p),wt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Lt.setFromProjectionMatrix(wt),j=this.localClippingEnabled,B=rt.init(this.clippingPlanes,j),_=It.get(S,g.length),_.init(),g.push(_),Pn(S,z,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(q,$),this.info.render.frame++,B===!0&&rt.beginShadows();let k=p.state.shadowsArray;if(ot.render(k,S,z),B===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1)&&zt.render(_,S),p.setupLights(x._useLegacyLights),z.isArrayCamera){let F=z.cameras;for(let U=0,ht=F.length;U<ht;U++){let gt=F[U];Qc(_,S,gt,gt.viewport)}}else Qc(_,S,z);E!==null&&(Ht.updateMultisampleRenderTarget(E),Ht.updateRenderTargetMipmap(E)),S.isScene===!0&&S.onAfterRender(x,S,z),pt.resetDefaultState(),P=-1,N=null,v.pop(),v.length>0?p=v[v.length-1]:p=null,g.pop(),g.length>0?_=g[g.length-1]:_=null};function Pn(S,z,k,F){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)k=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Lt.intersectsSprite(S)){F&&dt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(wt);let gt=Z.update(S),yt=S.material;yt.visible&&_.push(S,gt,yt,k,dt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Lt.intersectsObject(S))){let gt=Z.update(S),yt=S.material;if(F&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),dt.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),dt.copy(gt.boundingSphere.center)),dt.applyMatrix4(S.matrixWorld).applyMatrix4(wt)),Array.isArray(yt)){let St=gt.groups;for(let kt=0,Tt=St.length;kt<Tt;kt++){let Pt=St[kt],xe=yt[Pt.materialIndex];xe&&xe.visible&&_.push(S,gt,xe,k,dt.z,Pt)}}else yt.visible&&_.push(S,gt,yt,k,dt.z,null)}}let ht=S.children;for(let gt=0,yt=ht.length;gt<yt;gt++)Pn(ht[gt],z,k,F)}function Qc(S,z,k,F){let U=S.opaque,ht=S.transmissive,gt=S.transparent;p.setupLightsView(k),B===!0&&rt.setGlobalState(x.clippingPlanes,k),ht.length>0&&Ju(U,ht,z,k),F&&Mt.viewport(y.copy(F)),U.length>0&&pr(U,z,k),ht.length>0&&pr(ht,z,k),gt.length>0&&pr(gt,z,k),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Ju(S,z,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;let ht=Bt.isWebGL2;ut===null&&(ut=new Jn(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")?Ys:gi,minFilter:$n,samples:ht?4:0})),x.getDrawingBufferSize(xt),ht?ut.setSize(xt.x,xt.y):ut.setSize(Ho(xt.x),Ho(xt.y));let gt=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(Y),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let yt=x.toneMapping;x.toneMapping=mi,pr(S,k,F),Ht.updateMultisampleRenderTarget(ut),Ht.updateRenderTargetMipmap(ut);let St=!1;for(let kt=0,Tt=z.length;kt<Tt;kt++){let Pt=z[kt],xe=Pt.object,sn=Pt.geometry,Ie=Pt.material,kn=Pt.group;if(Ie.side===bn&&xe.layers.test(F.layers)){let pe=Ie.side;Ie.side=en,Ie.needsUpdate=!0,tl(xe,k,F,sn,Ie,kn),Ie.side=pe,Ie.needsUpdate=!0,St=!0}}St===!0&&(Ht.updateMultisampleRenderTarget(ut),Ht.updateRenderTargetMipmap(ut)),x.setRenderTarget(gt),x.setClearColor(Y,L),x.toneMapping=yt}function pr(S,z,k){let F=z.isScene===!0?z.overrideMaterial:null;for(let U=0,ht=S.length;U<ht;U++){let gt=S[U],yt=gt.object,St=gt.geometry,kt=F===null?gt.material:F,Tt=gt.group;yt.layers.test(k.layers)&&tl(yt,z,k,St,kt,Tt)}}function tl(S,z,k,F,U,ht){S.onBeforeRender(x,z,k,F,U,ht),S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),U.onBeforeRender(x,z,k,F,S,ht),U.transparent===!0&&U.side===bn&&U.forceSinglePass===!1?(U.side=en,U.needsUpdate=!0,x.renderBufferDirect(k,z,F,U,S,ht),U.side=xi,U.needsUpdate=!0,x.renderBufferDirect(k,z,F,U,S,ht),U.side=bn):x.renderBufferDirect(k,z,F,U,S,ht),S.onAfterRender(x,z,k,F,U,ht)}function mr(S,z,k){z.isScene!==!0&&(z=jt);let F=Ot.get(S),U=p.state.lights,ht=p.state.shadowsArray,gt=U.state.version,yt=Q.getParameters(S,U.state,ht,z,k),St=Q.getProgramCacheKey(yt),kt=F.programs;F.environment=S.isMeshStandardMaterial?z.environment:null,F.fog=z.fog,F.envMap=(S.isMeshStandardMaterial?A:ge).get(S.envMap||F.environment),F.envMapRotation=F.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,kt===void 0&&(S.addEventListener("dispose",O),kt=new Map,F.programs=kt);let Tt=kt.get(St);if(Tt!==void 0){if(F.currentProgram===Tt&&F.lightsStateVersion===gt)return nl(S,yt),Tt}else yt.uniforms=Q.getUniforms(S),S.onBuild(k,yt,x),S.onBeforeCompile(yt,x),Tt=Q.acquireProgram(yt,St),kt.set(St,Tt),F.uniforms=yt.uniforms;let Pt=F.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=rt.uniform),nl(S,yt),F.needsLights=Qu(S),F.lightsStateVersion=gt,F.needsLights&&(Pt.ambientLightColor.value=U.state.ambient,Pt.lightProbe.value=U.state.probe,Pt.directionalLights.value=U.state.directional,Pt.directionalLightShadows.value=U.state.directionalShadow,Pt.spotLights.value=U.state.spot,Pt.spotLightShadows.value=U.state.spotShadow,Pt.rectAreaLights.value=U.state.rectArea,Pt.ltc_1.value=U.state.rectAreaLTC1,Pt.ltc_2.value=U.state.rectAreaLTC2,Pt.pointLights.value=U.state.point,Pt.pointLightShadows.value=U.state.pointShadow,Pt.hemisphereLights.value=U.state.hemi,Pt.directionalShadowMap.value=U.state.directionalShadowMap,Pt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Pt.spotShadowMap.value=U.state.spotShadowMap,Pt.spotLightMatrix.value=U.state.spotLightMatrix,Pt.spotLightMap.value=U.state.spotLightMap,Pt.pointShadowMap.value=U.state.pointShadowMap,Pt.pointShadowMatrix.value=U.state.pointShadowMatrix),F.currentProgram=Tt,F.uniformsList=null,Tt}function el(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=gs.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function nl(S,z){let k=Ot.get(S);k.outputColorSpace=z.outputColorSpace,k.batching=z.batching,k.instancing=z.instancing,k.instancingColor=z.instancingColor,k.instancingMorph=z.instancingMorph,k.skinning=z.skinning,k.morphTargets=z.morphTargets,k.morphNormals=z.morphNormals,k.morphColors=z.morphColors,k.morphTargetsCount=z.morphTargetsCount,k.numClippingPlanes=z.numClippingPlanes,k.numIntersection=z.numClipIntersection,k.vertexAlphas=z.vertexAlphas,k.vertexTangents=z.vertexTangents,k.toneMapping=z.toneMapping}function Ku(S,z,k,F,U){z.isScene!==!0&&(z=jt),Ht.resetTextureUnits();let ht=z.fog,gt=F.isMeshStandardMaterial?z.environment:null,yt=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:bi,St=(F.isMeshStandardMaterial?A:ge).get(F.envMap||gt),kt=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Tt=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Pt=!!k.morphAttributes.position,xe=!!k.morphAttributes.normal,sn=!!k.morphAttributes.color,Ie=mi;F.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ie=x.toneMapping);let kn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pe=kn!==void 0?kn.length:0,Dt=Ot.get(F),Ha=p.state.lights;if(B===!0&&(j===!0||S!==N)){let un=S===N&&F.id===P;rt.setState(F,S,un)}let he=!1;F.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ha.state.version||Dt.outputColorSpace!==yt||U.isBatchedMesh&&Dt.batching===!1||!U.isBatchedMesh&&Dt.batching===!0||U.isInstancedMesh&&Dt.instancing===!1||!U.isInstancedMesh&&Dt.instancing===!0||U.isSkinnedMesh&&Dt.skinning===!1||!U.isSkinnedMesh&&Dt.skinning===!0||U.isInstancedMesh&&Dt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Dt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Dt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Dt.instancingMorph===!1&&U.morphTexture!==null||Dt.envMap!==St||F.fog===!0&&Dt.fog!==ht||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==rt.numPlanes||Dt.numIntersection!==rt.numIntersection)||Dt.vertexAlphas!==kt||Dt.vertexTangents!==Tt||Dt.morphTargets!==Pt||Dt.morphNormals!==xe||Dt.morphColors!==sn||Dt.toneMapping!==Ie||Bt.isWebGL2===!0&&Dt.morphTargetsCount!==pe)&&(he=!0):(he=!0,Dt.__version=F.version);let wi=Dt.currentProgram;he===!0&&(wi=mr(F,z,U));let il=!1,Is=!1,Va=!1,We=wi.getUniforms(),Ei=Dt.uniforms;if(Mt.useProgram(wi.program)&&(il=!0,Is=!0,Va=!0),F.id!==P&&(P=F.id,Is=!0),il||N!==S){We.setValue(D,"projectionMatrix",S.projectionMatrix),We.setValue(D,"viewMatrix",S.matrixWorldInverse);let un=We.map.cameraPosition;un!==void 0&&un.setValue(D,dt.setFromMatrixPosition(S.matrixWorld)),Bt.logarithmicDepthBuffer&&We.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&We.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),N!==S&&(N=S,Is=!0,Va=!0)}if(U.isSkinnedMesh){We.setOptional(D,U,"bindMatrix"),We.setOptional(D,U,"bindMatrixInverse");let un=U.skeleton;un&&(Bt.floatVertexTextures?(un.boneTexture===null&&un.computeBoneTexture(),We.setValue(D,"boneTexture",un.boneTexture,Ht)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}U.isBatchedMesh&&(We.setOptional(D,U,"batchingTexture"),We.setValue(D,"batchingTexture",U._matricesTexture,Ht));let Ga=k.morphAttributes;if((Ga.position!==void 0||Ga.normal!==void 0||Ga.color!==void 0&&Bt.isWebGL2===!0)&&tt.update(U,k,wi),(Is||Dt.receiveShadow!==U.receiveShadow)&&(Dt.receiveShadow=U.receiveShadow,We.setValue(D,"receiveShadow",U.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(Ei.envMap.value=St,Ei.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Is&&(We.setValue(D,"toneMappingExposure",x.toneMappingExposure),Dt.needsLights&&ju(Ei,Va),ht&&F.fog===!0&&K.refreshFogUniforms(Ei,ht),K.refreshMaterialUniforms(Ei,F,J,G,ut),gs.upload(D,el(Dt),Ei,Ht)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(gs.upload(D,el(Dt),Ei,Ht),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&We.setValue(D,"center",U.center),We.setValue(D,"modelViewMatrix",U.modelViewMatrix),We.setValue(D,"normalMatrix",U.normalMatrix),We.setValue(D,"modelMatrix",U.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let un=F.uniformsGroups;for(let Wa=0,tf=un.length;Wa<tf;Wa++)if(Bt.isWebGL2){let sl=un[Wa];mt.update(sl,wi),mt.bind(sl,wi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return wi}function ju(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Qu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(S,z,k){Ot.get(S.texture).__webglTexture=z,Ot.get(S.depthTexture).__webglTexture=k;let F=Ot.get(S);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=k===void 0,F.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,z){let k=Ot.get(S);k.__webglFramebuffer=z,k.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,k=0){E=S,R=z,T=k;let F=!0,U=null,ht=!1,gt=!1;if(S){let St=Ot.get(S);St.__useDefaultFramebuffer!==void 0?(Mt.bindFramebuffer(D.FRAMEBUFFER,null),F=!1):St.__webglFramebuffer===void 0?Ht.setupRenderTarget(S):St.__hasExternalTextures&&Ht.rebindTextures(S,Ot.get(S.texture).__webglTexture,Ot.get(S.depthTexture).__webglTexture);let kt=S.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(gt=!0);let Tt=Ot.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Tt[z])?U=Tt[z][k]:U=Tt[z],ht=!0):Bt.isWebGL2&&S.samples>0&&Ht.useMultisampledRTT(S)===!1?U=Ot.get(S).__webglMultisampledFramebuffer:Array.isArray(Tt)?U=Tt[k]:U=Tt,y.copy(S.viewport),w.copy(S.scissor),H=S.scissorTest}else y.copy(et).multiplyScalar(J).floor(),w.copy(st).multiplyScalar(J).floor(),H=ft;if(Mt.bindFramebuffer(D.FRAMEBUFFER,U)&&Bt.drawBuffers&&F&&Mt.drawBuffers(S,U),Mt.viewport(y),Mt.scissor(w),Mt.setScissorTest(H),ht){let St=Ot.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,k)}else if(gt){let St=Ot.get(S.texture),kt=z||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.__webglTexture,k||0,kt)}P=-1},this.readRenderTargetPixels=function(S,z,k,F,U,ht,gt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ot.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){Mt.bindFramebuffer(D.FRAMEBUFFER,yt);try{let St=S.texture,kt=St.format,Tt=St.type;if(kt!==wn&&_t.convert(kt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Pt=Tt===Ys&&(vt.has("EXT_color_buffer_half_float")||Bt.isWebGL2&&vt.has("EXT_color_buffer_float"));if(Tt!==gi&&_t.convert(Tt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Tt===Dn&&(Bt.isWebGL2||vt.has("OES_texture_float")||vt.has("WEBGL_color_buffer_float")))&&!Pt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-F&&k>=0&&k<=S.height-U&&D.readPixels(z,k,F,U,_t.convert(kt),_t.convert(Tt),ht)}finally{let St=E!==null?Ot.get(E).__webglFramebuffer:null;Mt.bindFramebuffer(D.FRAMEBUFFER,St)}}},this.copyFramebufferToTexture=function(S,z,k=0){let F=Math.pow(2,-k),U=Math.floor(z.image.width*F),ht=Math.floor(z.image.height*F);Ht.setTexture2D(z,0),D.copyTexSubImage2D(D.TEXTURE_2D,k,0,0,S.x,S.y,U,ht),Mt.unbindTexture()},this.copyTextureToTexture=function(S,z,k,F=0){let U=z.image.width,ht=z.image.height,gt=_t.convert(k.format),yt=_t.convert(k.type);Ht.setTexture2D(k,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment),z.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,F,S.x,S.y,U,ht,gt,yt,z.image.data):z.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,F,S.x,S.y,z.mipmaps[0].width,z.mipmaps[0].height,gt,z.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,F,S.x,S.y,gt,yt,z.image),F===0&&k.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),Mt.unbindTexture()},this.copyTextureToTexture3D=function(S,z,k,F,U=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ht=Math.round(S.max.x-S.min.x),gt=Math.round(S.max.y-S.min.y),yt=S.max.z-S.min.z+1,St=_t.convert(F.format),kt=_t.convert(F.type),Tt;if(F.isData3DTexture)Ht.setTexture3D(F,0),Tt=D.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Ht.setTexture2DArray(F,0),Tt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Pt=D.getParameter(D.UNPACK_ROW_LENGTH),xe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),sn=D.getParameter(D.UNPACK_SKIP_PIXELS),Ie=D.getParameter(D.UNPACK_SKIP_ROWS),kn=D.getParameter(D.UNPACK_SKIP_IMAGES),pe=k.isCompressedTexture?k.mipmaps[U]:k.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,pe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,pe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,S.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,S.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,S.min.z),k.isDataTexture||k.isData3DTexture?D.texSubImage3D(Tt,U,z.x,z.y,z.z,ht,gt,yt,St,kt,pe.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Tt,U,z.x,z.y,z.z,ht,gt,yt,St,pe.data):D.texSubImage3D(Tt,U,z.x,z.y,z.z,ht,gt,yt,St,kt,pe),D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,sn),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ie),D.pixelStorei(D.UNPACK_SKIP_IMAGES,kn),U===0&&F.generateMipmaps&&D.generateMipmap(Tt),Mt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?Ht.setTextureCube(S,0):S.isData3DTexture?Ht.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ht.setTexture2DArray(S,0):Ht.setTexture2D(S,0),Mt.unbindTexture()},this.resetState=function(){R=0,T=0,E=null,Mt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Pc?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===Ta?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ic=class extends Ss{};ic.prototype.isWebGL1Renderer=!0;var pa=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zs=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var sc=class extends nn{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Be,h=Be,u,m){super(null,a,o,c,l,h,i,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ma=class extends Ee{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new ae,kh=new ae,Gr=[],Fh=new Kn,tx=new ae,Vs=new $t,Gs=new vi,Js=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ma(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,tx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Fh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(Fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Gs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),t.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,us),kh.multiplyMatrices(n,us),Vs.matrixWorld=kh,Vs.raycast(t,Gr);for(let a=0,o=Gr.length;a<o;a++){let c=Gr[a];c.instanceId=r,c.object=this,e.push(c)}Gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ma(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sc(new Float32Array(i*this.count),i,this.count,Jh,Dn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ks=class extends yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bh=new ae,rc=new aa,Wr=new vi,Xr=new C,js=class extends Te{constructor(t=new Oe,e=new Ks){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(i),Wr.radius+=r,t.ray.intersectsSphere(Wr)===!1)return;Bh.copy(i).invert(),rc.copy(t.ray).applyMatrix4(Bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let m=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let d=m,_=f;d<_;d++){let p=l.getX(d);Xr.fromBufferAttribute(u,p),Hh(Xr,p,c,i,t,e,this)}}else{let m=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let d=m,_=f;d<_;d++)Xr.fromBufferAttribute(u,d),Hh(Xr,d,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hh(s,t,e,n,i,r,a){let o=rc.distanceSqToPoint(s);if(o<e){let c=new C;rc.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,object:a})}}var ga=class extends nn{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let h=n[i],m=n[i+1]-h,f=(a-h)/m;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new lt:new C);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,i=[],r=[],a=[],o=new C,c=new ae;for(let f=0;f<=t;f++){let d=f/t;i[f]=this.getTangentAt(d,new C)}r[0]=new C,a[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),m=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),m<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(He(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,d))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(He(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(i[d],f*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Qs=class extends mn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new lt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=c-this.aX,f=l-this.aY;c=m*h-f*u+this.aX,l=m*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ac=class extends Qs{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let m=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;m*=h,f*=h,i(a,o,m,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var qr=new C,Co=new Ic,Po=new Ic,Lo=new Ic,ws=class extends mn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=i[(o-1)%r]:(qr.subVectors(i[0],i[1]).add(i[0]),l=qr);let u=i[o%r],m=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(qr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=qr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(m),f),p=Math.pow(m.distanceToSquared(h),f);_<1e-4&&(_=1),d<1e-4&&(d=_),p<1e-4&&(p=_),Co.initNonuniformCatmullRom(l.x,u.x,m.x,h.x,d,_,p),Po.initNonuniformCatmullRom(l.y,u.y,m.y,h.y,d,_,p),Lo.initNonuniformCatmullRom(l.z,u.z,m.z,h.z,d,_,p)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(l.x,u.x,m.x,h.x,this.tension),Po.initCatmullRom(l.y,u.y,m.y,h.y,this.tension),Lo.initCatmullRom(l.z,u.z,m.z,h.z,this.tension));return n.set(Co.calc(c),Po.calc(c),Lo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vh(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function ex(s,t){let e=1-s;return e*e*t}function nx(s,t){return 2*(1-s)*s*t}function ix(s,t){return s*s*t}function Xs(s,t,e,n){return ex(s,t)+nx(s,e)+ix(s,n)}function sx(s,t){let e=1-s;return e*e*e*t}function rx(s,t){let e=1-s;return 3*e*e*s*t}function ax(s,t){return 3*(1-s)*s*s*t}function ox(s,t){return s*s*s*t}function qs(s,t,e,n,i){return sx(s,t)+rx(s,e)+ax(s,n)+ox(s,i)}var xa=class extends mn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(t,i.x,r.x,a.x,o.x),qs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends mn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qs(t,i.x,r.x,a.x,o.x),qs(t,i.y,r.y,a.y,o.y),qs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends mn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cc=class extends mn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends mn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Xs(t,i.x,r.x,a.x),Xs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends mn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Xs(t,i.x,r.x,a.x),Xs(t,i.y,r.y,a.y),Xs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Vh(o,c.x,l.x,h.x,u.x),Vh(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}},lc=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:ws,CubicBezierCurve:xa,CubicBezierCurve3:oc,EllipseCurve:Qs,LineCurve:_a,LineCurve3:cc,QuadraticBezierCurve:va,QuadraticBezierCurve3:ya,SplineCurve:Ma}),hc=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new lc[i.type]().fromJSON(i))}return this}},uc=class extends hc{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _a(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new va(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new xa(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){let l=new Qs(t,e,n,i,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fc=class s extends Oe{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=He(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new C,m=new lt,f=new C,d=new C,_=new C,p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-p,f.z=g*0,d.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(d)}for(let v=0;v<=e;v++){let x=n+v*h*i,M=Math.sin(x),R=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*R,a.push(u.x,u.y,u.z),m.x=v/e,m.y=T/(t.length-1),o.push(m.x,m.y);let E=c[3*T+0]*M,P=c[3*T+1],N=c[3*T+0]*R;l.push(E,P,N)}}for(let v=0;v<e;v++)for(let x=0;x<t.length-1;x++){let M=x+v*t.length,R=M,T=M+t.length,E=M+t.length+1,P=M+1;r.push(R,T,P),r.push(E,P,T)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},ba=class s extends fc{constructor(t=1,e=1,n=4,i=8){let r=new uc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},tr=class s extends Oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new C,h=new lt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,m=3;u<=e;u++,m+=3){let f=n+u/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[m]/t+1)/2,h.y=(a[m+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},jn=class s extends Oe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],m=[],f=[],d=0,_=[],p=n/2,g=0;v(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(f,2));function v(){let M=new C,R=new C,T=0,E=(e-t)/n;for(let P=0;P<=r;P++){let N=[],y=P/r,w=y*(e-t)+t;for(let H=0;H<=i;H++){let Y=H/i,L=Y*c+o,W=Math.sin(L),G=Math.cos(L);R.x=w*W,R.y=-y*n+p,R.z=w*G,u.push(R.x,R.y,R.z),M.set(W,E,G).normalize(),m.push(M.x,M.y,M.z),f.push(Y,1-y),N.push(d++)}_.push(N)}for(let P=0;P<i;P++)for(let N=0;N<r;N++){let y=_[N][P],w=_[N+1][P],H=_[N+1][P+1],Y=_[N][P+1];h.push(y,w,Y),h.push(w,H,Y),T+=6}l.addGroup(g,T,0),g+=T}function x(M){let R=d,T=new lt,E=new C,P=0,N=M===!0?t:e,y=M===!0?1:-1;for(let H=1;H<=i;H++)u.push(0,p*y,0),m.push(0,y,0),f.push(.5,.5),d++;let w=d;for(let H=0;H<=i;H++){let L=H/i*c+o,W=Math.cos(L),G=Math.sin(L);E.x=N*G,E.y=p*y,E.z=N*W,u.push(E.x,E.y,E.z),m.push(0,y,0),T.x=W*.5+.5,T.y=G*.5*y+.5,f.push(T.x,T.y),d++}for(let H=0;H<i;H++){let Y=R+H,L=w+H;M===!0?h.push(L,L+1,Y):h.push(L+1,L,Y),P+=3}l.addGroup(g,P,M===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class s extends jn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dc=class s extends Oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let x=new C,M=new C,R=new C;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],M),f(e[T+2],R),c(x,M,R,v)}function c(v,x,M,R){let T=R+1,E=[];for(let P=0;P<=T;P++){E[P]=[];let N=v.clone().lerp(M,P/T),y=x.clone().lerp(M,P/T),w=T-P;for(let H=0;H<=w;H++)H===0&&P===T?E[P][H]=N:E[P][H]=N.clone().lerp(y,H/w)}for(let P=0;P<T;P++)for(let N=0;N<2*(T-P)-1;N++){let y=Math.floor(N/2);N%2===0?(m(E[P][y+1]),m(E[P+1][y]),m(E[P][y])):(m(E[P][y+1]),m(E[P+1][y+1]),m(E[P+1][y]))}}function l(v){let x=new C;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(v),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let v=new C;for(let x=0;x<r.length;x+=3){v.x=r[x+0],v.y=r[x+1],v.z=r[x+2];let M=p(v)/2/Math.PI+.5,R=g(v)/Math.PI+.5;a.push(M,1-R)}d(),u()}function u(){for(let v=0;v<a.length;v+=6){let x=a[v+0],M=a[v+2],R=a[v+4],T=Math.max(x,M,R),E=Math.min(x,M,R);T>.9&&E<.1&&(x<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function m(v){r.push(v.x,v.y,v.z)}function f(v,x){let M=v*3;x.x=t[M+0],x.y=t[M+1],x.z=t[M+2]}function d(){let v=new C,x=new C,M=new C,R=new C,T=new lt,E=new lt,P=new lt;for(let N=0,y=0;N<r.length;N+=9,y+=6){v.set(r[N+0],r[N+1],r[N+2]),x.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),T.set(a[y+0],a[y+1]),E.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),R.copy(v).add(x).add(M).divideScalar(3);let w=p(R);_(T,y+0,v,w),_(E,y+2,x,w),_(P,y+4,M,w)}}function _(v,x,M,R){R<0&&v.x===1&&(a[x]=v.x-1),M.x===0&&M.z===0&&(a[x]=R/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Sa=class s extends dc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Hi=class s extends Oe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new C,m=new C,f=[],d=[],_=[],p=[];for(let g=0;g<=n;g++){let v=[],x=g/n,M=0;g===0&&a===0?M=.5/e:g===n&&c===Math.PI&&(M=-.5/e);for(let R=0;R<=e;R++){let T=R/e;u.x=-t*Math.cos(i+T*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+T*r)*Math.sin(a+x*o),d.push(u.x,u.y,u.z),m.copy(u).normalize(),_.push(m.x,m.y,m.z),p.push(T+M,1-x),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let x=h[g][v+1],M=h[g][v],R=h[g+1][v],T=h[g+1][v+1];(g!==0||a>0)&&f.push(x,M,T),(g!==n-1||c<Math.PI)&&f.push(M,R,T)}this.setIndex(f),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qn=class s extends Oe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new C,u=new C,m=new C;for(let f=0;f<=n;f++)for(let d=0;d<=i;d++){let _=d/i*r,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),m.subVectors(u,h).normalize(),c.push(m.x,m.y,m.z),l.push(d/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let d=1;d<=i;d++){let _=(i+1)*f+d-1,p=(i+1)*(f-1)+d-1,g=(i+1)*(f-1)+d,v=(i+1)*f+d;a.push(_,p,v),a.push(p,g,v)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var er=class s extends Oe{constructor(t=new ya(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,c=new C,l=new lt,h=new C,u=[],m=[],f=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(m,3)),this.setAttribute("uv",new Kt(f,2));function _(){for(let x=0;x<e;x++)p(x);p(r===!1?e:0),v(),g()}function p(x){h=t.getPointAt(x/e,h);let M=a.normals[x],R=a.binormals[x];for(let T=0;T<=i;T++){let E=T/i*Math.PI*2,P=Math.sin(E),N=-Math.cos(E);c.x=N*M.x+P*R.x,c.y=N*M.y+P*R.y,c.z=N*M.z+P*R.z,c.normalize(),m.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=e;x++)for(let M=1;M<=i;M++){let R=(i+1)*(x-1)+(M-1),T=(i+1)*x+(M-1),E=(i+1)*x+M,P=(i+1)*(x-1)+M;d.push(R,T,P),d.push(T,E,P)}}function v(){for(let x=0;x<=e;x++)for(let M=0;M<=i;M++)l.x=x/e,l.y=M/i,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new lc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var En=class extends yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eu,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Yr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function cx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Es=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends Es{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:r=t,o=2*e-n;break;case $l:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:a=t,c=2*n-e;break;case $l:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,f=this._weightNext,d=(n-e)/(i-e),_=d*d,p=_*d,g=-m*p+2*m*_-m*d,v=(1+m)*p+(-1.5-2*m)*_+(-.5+m)*d+1,x=(-1-f)*p+(1.5+f)*_+.5*d,M=f*p-f*_;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+v*a[l+R]+x*a[c+R]+M*a[u+R];return r}},mc=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),u=1-h;for(let m=0;m!==o;++m)r[m]=a[l+m]*u+a[c+m]*h;return r}},gc=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Tn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yr(e,this.TimeBufferType),this.values=Yr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yr(t.times,Array),values:Yr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Kr:e=this.InterpolantFactoryMethodLinear;break;case eo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&cx(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{let u=o*n,m=u-n,f=u+n;for(let d=0;d!==n;++d){let _=e[u+d];if(_!==e[m+d]||_!==e[f+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,m=a*n;for(let f=0;f!==n;++f)e[m+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Kr;var Vi=class extends Tn{};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Jr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Tn{};xc.prototype.ValueTypeName="color";var _c=class extends Tn{};_c.prototype.ValueTypeName="number";var vc=class extends Es{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},nr=class extends Tn{InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.DefaultInterpolation=Kr;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Tn{};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Jr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Tn{};yc.prototype.ValueTypeName="vector";var Mc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=l.length;u<m;u+=2){let f=l[u],d=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null}}},lx=new Mc,bc=class{constructor(t){this.manager=t!==void 0?t:lx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wa=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ir=class extends wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Io=new ae,Gh=new C,Wh=new C,Sc=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gh),Wh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wh),e.updateMatrixWorld(),Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var wc=class extends Sc{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var zc="\\[\\]\\.:\\/",hx=new RegExp("["+zc+"]","g"),Dc="[^"+zc+"]",ux="[^"+zc.replace("\\.","")+"]",fx=/((?:WC+[\/:])*)/.source.replace("WC",Dc),dx=/(WCOD+)?/.source.replace("WCOD",ux),px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),gx=new RegExp("^"+fx+dx+px+mx+"$"),xx=["material","materials","bones","map"],Ec=class{constructor(t,e,n){let i=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hx,"")}static parseTrackName(t){let e=gx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);xx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fe.Composite=Ec;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Nc=new Map;function _e(s,t={}){let e=s+"|"+(t.emissive||0)+"|"+(t.flat?1:0)+"|"+(t.opacity||1)+"|"+(t.side||0);if(!Nc.has(e)){let n=new En({color:s,flatShading:!!t.flat});t.emissive&&(n.emissive=new Rt(t.emissive),n.emissiveIntensity=t.ei||1),t.opacity&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.side&&(n.side=bn),Nc.set(e,n)}return Nc.get(e)}var Uc=new Map;function $e(s,t){if(!Uc.has(s)){let e=t();e.__shared=!0,Uc.set(s,e)}return Uc.get(s)}var Zt=()=>$e("sph",()=>new Hi(1,14,10)),de=()=>$e("sphlo",()=>new Hi(1,8,6)),qt=()=>$e("cyl",()=>new jn(1,1,1,10)),oe=()=>$e("box",()=>new Fi(1,1,1)),As=()=>$e("cone4",()=>new Bi(1,1,4)),kc=()=>$e("cone",()=>new Bi(1,1,10));function X(s,t,e,n,i,r,a,o,c,l={}){let h=new $t(t,typeof e=="object"&&e.isMaterial?e:_e(e,l));return h.scale.set(n,i,r),h.position.set(a,o,c),l.rx&&(h.rotation.x=l.rx),l.ry&&(h.rotation.y=l.ry),l.rz&&(h.rotation.z=l.rz),h.castShadow=l.shadow!==!1,h.receiveShadow=!1,s.add(h),h}var me=(s,t=0,e=0,n=0)=>{let i=new Ve;return i.position.set(t,e,n),s&&s.add(i),i},_x=[[0,-.04,.03],[0,.08,-.02],[.004,.19,-.01],[.012,.25,.06],[.026,.23,.15],[.042,.15,.2],[.055,.075,.17]],du=new C(.02,.14,.08);function Oc(s,t,e,n=0){let i=_x.map(([f,d,_])=>new C(f,d,_)),r=new ws(i),a=28,o=9,c=new er(r,a,s,o,!1),l=c.attributes.position,h=new C,u=new C,m=new C;for(let f=0;f<=a;f++){let d=f/a,_=n+(e-n)*d;r.getPointAt(d,u);let p=1.15-.6*_,g=m.copy(du).sub(u).setX(0).normalize().multiplyScalar(s*t*1.2);for(let v=0;v<=o;v++){let x=f*(o+1)+v;h.fromBufferAttribute(l,x),h.sub(u).multiplyScalar(p).add(u).add(g),l.setXYZ(x,h.x,h.y,h.z)}}if(n>0||e<1){let f=new ws(Array.from({length:12},(p,g)=>r.getPointAt(n+(e-n)*g/11))),d=new er(f,20,s,o,!1),_=d.attributes.position;for(let p=0;p<=20;p++){let g=p/20,v=n+(e-n)*g;f.getPointAt(g,u);let x=1.15-.6*v,M=m.copy(du).sub(u).setX(0).normalize().multiplyScalar(s*t*1.2);for(let R=0;R<=o;R++){let T=p*(o+1)+R;h.fromBufferAttribute(_,T),h.sub(u).multiplyScalar(x).add(u).add(M),_.setXYZ(T,h.x,h.y,h.z)}}return c.dispose(),d.computeVertexNormals(),d}return c.computeVertexNormals(),c}function pu(s,t,e={}){let n=t.size||1,i=t.len||1,r=t.leg!=null?t.leg:.4,a=t.wide||1,o=t.fluff||0,c=new Ve,l=me(c);l.scale.setScalar(n);let h=r+.12,u=me(l,0,h+.16,0),m=s.base,f=s.white;X(u,Zt(),m,.25*a*(1+o*.18),.23*(1+o*.15),.45*i,0,0,0),X(u,Zt(),f,.2*a,.15,.38*i,0,-.08,.02),X(u,Zt(),f,.19*a*(1+o*.3),.2*(1+o*.2),.16,0,-.02,.33*i),s.saddle&&X(u,Zt(),s.saddle,.22*a,.14,.4*i,0,.1,-.02),s.patch&&X(u,Zt(),s.patch,.2*a,.17,.2,.07,.07,-.12*i),o>.6&&X(u,Zt(),m,.27*a,.26,.22,0,.04,.26*i);let d=[],_=.3*i,p=.13*a;for(let[w,H]of[[p,_],[-p,_],[p,-_],[-p,-_]]){let Y=me(u,w,-.08,H),L=s.tan||m;X(Y,qt(),L,.065*(1+o*.4),h*.62,.065*(1+o*.4),0,-h*.3,0),X(Y,qt(),s.sock||f,.058,h*.42,.058,0,-h*.72,0);let W=X(Y,de(),s.sock||f,.07,.045,.085,0,-h+.04,.02);o>.9&&s.pom&&X(Y,de(),m,.09,.07,.09,0,-h*.75,0),d.push({pv:Y,paw:W})}let g=me(u,0,.16,.38*i),v=me(g,0,.1,.05),x=.2*(1+o*.15);if(X(v,Zt(),s.head||m,x*1.08*(a>1.2?1.2:1),x,x,0,.04,0),s.cheek)for(let w of[-1,1])X(v,Zt(),s.cheek,.095,.085,.09,w*.1,-.03,.08);let M=t.snout!=null?t.snout:.3;X(v,Zt(),s.muzzle||f,.09*(a>1.2?1.4:1),.075,.08+M*.22,0,-.02,.12+M*.2),X(v,de(),s.nose||1314834,.035,.028,.03,0,.02,.19+M*.42);let R=me(v,0,-.06,.1);X(R,de(),8004656,.06,.02,.06+M*.12,0,.01,.05+M*.12,{shadow:!1}),X(R,Zt(),s.muzzle||f,.065,.03,.06+M*.16,0,-.015,.04+M*.16);let T=[];for(let w of[-1,1])T.push(X(v,de(),s.eyes||1182987,.032,.026,.02,w*.085,.08,x*.86,{shadow:!1})),X(v,de(),16777215,.009,.009,.006,w*.085+.01,.092,x*.86+.016,{shadow:!1}),s.brow&&X(v,de(),s.brow,.024,.016,.012,w*.07,.15,x*.82,{shadow:!1});let E=[];for(let w of[-1,1]){let H=me(v,w*.1,.17,-.01);if(t.ears==="prick"||t.ears==="half"){let Y=X(H,As(),s.earOut||m,.075,.19,.05,0,.08,0,{rz:-w*.22,ry:Math.PI/4});X(H,As(),s.ear||15780272,.045,.13,.02,0,.065,.025,{rz:-w*.22,ry:Math.PI/4,shadow:!1}),t.ears==="half"&&(H.rotation.x=.9,H.position.y=.15)}else t.ears==="flop"&&(H.position.set(w*.17,.08,-.01),X(H,Zt(),s.earOut||s.ear2||m,.05,.13*(1+o*.3),.09,0,-.07,0,{rz:w*.15}));E.push(H)}o>.9&&s.topknot&&X(v,Zt(),m,.13,.11,.13,0,.19,-.02);let P=me(u,0,.13,-.42*i),N=s.tail||s.saddle||m;if(t.tail==="curl"){let w=$e("curl2",()=>Oc(.062,0,1)),H=$e("curl2in",()=>Oc(.048,.55,.86)),Y=$e("curl2tip",()=>Oc(.065,0,1,.8)),L=new $t(w,_e(N));L.castShadow=!0,P.add(L),P.add(new $t(H,_e(s.white))),P.add(new $t(Y,_e(s.white))),P.scale.setScalar(1+o*.4)}else t.tail==="plume"?X(P,Zt(),N,.07*(1+o),.07*(1+o),.26,0,.06,-.15,{rx:-.7}):t.tail==="stub"?X(P,de(),N,.06,.05,.06,0,0,-.02):t.tail==="whip"?X(P,qt(),N,.03,.4,.03,0,.05,-.17,{rx:-1}):t.tail==="pom"&&(X(P,qt(),N,.025,.2,.025,0,.06,-.06,{rx:-.6}),X(P,Zt(),N,.08,.08,.08,0,.14,-.12));let y={neck:me(u,0,.17,.36*i),head:me(v,0,.17,-.02),face:me(v,0,.08,x*.92),back:me(u,0,.02,-.02),feet:d.map(w=>me(w.pv,0,-h+.05,.01))};return y.neck.rotation.x=-.75,{root:c,scale:l,body:u,neck:g,head:v,jaw:R,tail:P,legs:d,ears:E,eyes:T,attach:y,legTop:h,S:n,L:i,size:n,worn:{}}}function vx(s){let t=Bn[s]||Bn.red;return{base:t.base,white:t.white,saddle:t.saddle,tan:t.tan,cheek:t.tan||t.white,muzzle:t.white,ear:t.ear,brow:t.brow,nose:t.nose,sock:t.white,head:(t.saddle,t.base),tail:t.saddle||t.base,earOut:t.saddle||t.base}}var yx={len:1.05,leg:.36,size:1,ears:"prick",tail:"curl",snout:.26,fluff:.25};function ar(s,t={}){let e=pu(vx(s),yx);if(s==="dirty"&&X(e.head,Zt(),Bn.dirty.saddle,.16,.08,.15,0,.14,-.02,{shadow:!1}),s==="bt")for(let n of[-1,1])X(e.head,de(),Bn.bt.tan,.06,.05,.08,n*.06,-.01,.13);return Mx(e,t),e}function Mx(s,t){for(let e of Object.keys(s.worn))for(let n of s.worn[e])n.parent&&n.parent.remove(n);s.worn={};for(let[e,n]of Object.entries(t||{})){if(!n)continue;let i=ii.find(o=>o.id===n);if(!i)continue;let r=s.worn[e]=[],a=(o,c)=>{let l=me(o);c(l),r.push(l)};if(i.id==="collar"&&a(s.attach.neck,o=>{let c=new $t($e("collar",()=>new Qn(.165,.03,6,16)),_e(i.col));c.rotation.x=Math.PI/2,o.add(c),X(o,de(),16765503,.03,.03,.03,0,-.02,.17)}),i.id==="scarf"&&a(s.attach.neck,o=>{let c=new $t($e("scarf",()=>new Qn(.17,.055,8,16)),_e(i.col));c.rotation.x=Math.PI/2,o.add(c),X(o,oe(),i.col,.08,.2,.03,.1,-.08,.15,{rz:.3}),X(o,oe(),i.col2,.082,.03,.032,.12,-.15,.15,{rz:.3})}),i.id==="bandana"&&a(s.attach.neck,o=>{let c=new $t($e("collar",()=>new Qn(.165,.03,6,16)),_e(i.col));c.rotation.x=Math.PI/2,o.add(c),X(o,As(),i.col,.14,.2,.03,0,-.06,.16,{rx:Math.PI,ry:Math.PI/4})}),i.id==="flowers"&&a(s.attach.neck,o=>{let c=new $t($e("collar",()=>new Qn(.165,.03,6,16)),_e(3841354));c.rotation.x=Math.PI/2,o.add(c);for(let l=0;l<9;l++){let h=l/9*Math.PI*2;X(o,de(),l%2?i.col:i.col2,.045,.045,.045,Math.cos(h)*.17,0,Math.sin(h)*.17)}}),i.id==="beanie"&&a(s.attach.head,o=>{X(o,Zt(),i.col,.17,.11,.17,0,-.03,0);let c=new $t($e("brim",()=>new Qn(.16,.035,6,16)),_e(i.col2));c.rotation.x=Math.PI/2,c.position.y=-.06,o.add(c),X(o,de(),i.col2,.055,.055,.055,0,.09,0)}),i.id==="straw"&&a(s.attach.head,o=>{X(o,qt(),i.col,.3,.015,.3,0,-.02,0),X(o,qt(),i.col,.13,.1,.13,0,.04,0),X(o,qt(),i.col2,.135,.03,.135,0,0,0)}),i.id==="crown"&&a(s.attach.head,o=>{X(o,qt(),i.col,.1,.06,.1,0,0,0,{emissive:5583616});for(let c=0;c<5;c++){let l=c/5*Math.PI*2;X(o,As(),i.col,.03,.08,.03,Math.cos(l)*.085,.06,Math.sin(l)*.085)}X(o,de(),16726876,.025,.025,.025,0,.01,.1)}),i.id==="shades"&&a(s.attach.face,o=>{for(let c of[-1,1])X(o,qt(),i.col,.055,.02,.045,c*.075,0,0,{rx:Math.PI/2});X(o,oe(),i.col,.07,.012,.012,0,.01,0)}),i.id==="jacket"&&a(s.attach.back,o=>{X(o,Zt(),i.col,.275,.24,.42,0,.03,.03),X(o,qt(),16777215,.2,.02,.2,0,.02,.38,{rx:Math.PI/2})}),i.id==="pack"&&a(s.attach.back,o=>{X(o,oe(),i.col,.3,.12,.24,0,.26,-.02),X(o,oe(),15913323,.31,.04,.05,0,.27,.06),X(o,oe(),2775616,.03,.3,.04,.2,.08,.06),X(o,oe(),2775616,.03,.3,.04,-.2,.08,.06)}),i.id==="booties")for(let o of s.attach.feet)a(o,c=>{X(c,qt(),i.col,.08,.1,.08,0,.02,0)})}}function mu(s){let t=s.shape,e={base:s.col,white:s.col2,muzzle:s.col2,sock:s.col2,ear:s.breed==="shiba"?15782845:s.col2,eyes:s.eyes,nose:1314834};return(s.breed==="golden"||s.breed==="dane"||s.breed==="dachshund")&&(e.white=s.col2,e.muzzle=s.col,e.sock=s.col),s.breed==="poodle"&&(e.muzzle=s.col,e.sock=s.col,e.white=s.col,e.pom=!0,e.topknot=!0),s.breed==="bulldog"&&(e.patch=s.col2,e.muzzle=16117736),s.breed==="husky"&&(e.saddle=5593439,e.cheek=15921906,e.brow=15921906),s.breed==="collie"&&(e.white=16118766,e.muzzle=16118766,e.head=s.col),s.breed==="shiba"&&(e.saddle=8018490,e.cheek=s.col2,e.brow=s.col2,e.tail=10122312),s.breed==="corgi"&&(e.cheek=s.col2),pu(e,t)}function Fc(s){let t=new Ve,e=s.kid?.68:1,n=me(t);n.scale.setScalar(e);let i=[],r=[];for(let h of[-1,1]){let u=me(n,h*.12,.85,0);X(u,qt(),s.pants,.085,.8,.085,0,-.4,0),X(u,oe(),s.shoes||2763306,.13,.08,.22,0,-.82,.04),i.push(u)}let a=me(n,0,.85,0);X(a,$e("caps",()=>new ba(1,1,4,10)),s.coat,.2*(s.puffy?1.18:1),.22,.15*(s.puffy?1.2:1),0,.33,0),s.scarf&&X(a,qt(),s.scarf,.15,.08,.13,0,.62,0);for(let h of[-1,1]){let u=me(a,h*.27,.58,0);X(u,qt(),s.coat,.06*(s.puffy?1.3:1),.5,.06*(s.puffy?1.3:1),0,-.24,0),X(u,de(),s.mitts||s.skin,.06,.06,.06,0,-.5,0),r.push(u)}let o=me(a,0,.82,0);X(o,Zt(),s.skin,.17,.19,.17,0,0,0),X(o,Zt(),s.hair,.18,.13,.18,0,.07,-.02);for(let h of[-1,1])X(o,de(),1708560,.02,.025,.012,h*.06,.01,.16,{shadow:!1});s.hat==="beanie"&&(X(o,Zt(),s.hatCol,.185,.12,.185,0,.1,0),X(o,de(),16777215,.05,.05,.05,0,.23,0)),s.hat==="cap"&&(X(o,Zt(),s.hatCol,.18,.09,.18,0,.1,0),X(o,oe(),s.hatCol,.2,.02,.14,0,.09,.15)),s.hat==="sun"&&(X(o,qt(),s.hatCol,.32,.015,.32,0,.12,0),X(o,qt(),s.hatCol,.16,.1,.16,0,.17,0));let c=X(r[1],oe(),1908518,.07,.13,.015,0,-.55,.06,{shadow:!1});c.visible=!1;let l=null;if(s.bike){l=me(t);let h=$e("wheel",()=>new Qn(.33,.04,6,18));for(let u of[-.55,.55]){let m=new $t(h,_e(1776415));m.rotation.y=Math.PI/2,m.position.set(0,.34,u),m.castShadow=!0,l.add(m)}X(l,oe(),s.bikeCol,.05,.05,1,0,.62,0,{rx:.1}),X(l,oe(),s.bikeCol,.05,.5,.05,0,.5,-.15,{rx:.35}),X(l,oe(),s.bikeCol,.05,.45,.05,0,.55,.5,{rx:-.25}),X(l,oe(),2236962,.5,.04,.04,0,.82,.48),X(l,oe(),2236962,.12,.05,.22,0,.8,-.2),n.position.set(0,0,-.15),i.forEach(u=>{u.position.y=.86}),a.position.y=.8,a.rotation.x=.35,r.forEach(u=>{u.rotation.x=-1.1})}return{root:t,sc:n,legs:i,arms:r,torso:a,head:o,phone:c,bike:l,kid:!!s.kid}}function Bc(s,t,e,n){let i=t==="winter",r=u=>u[Math.floor(s()*u.length)],a=i?[14166074,3108816,3841386,16756782,8080324,1911626,15231642,7031338]:[15921906,16767050,5620200,16743019,9425258,11832575,16752584,2763306],o=i?[2764090,3882834,4864554,1710618]:[3824282,15260864,2764090,6982234,13218442],c=[15845797,14724228,13011551,9263674,6175525,16111036],l=[2759184,4860436,9067050,14200928,1118481,10132122,11024922],h={coat:r(a),pants:r(o),skin:r(c),hair:r(l),kid:n,puffy:i&&s()<.6};return i?(h.hat=s()<.7?"beanie":null,h.hatCol=r(a),h.scarf=s()<.6?r(a):null,h.mitts=r(a)):(h.hat=s()<.25?"cap":s()<.15?"sun":null,h.hatCol=r(a)),e==="jogger"&&(h.coat=i?3108816:r([16735631,5620200,9425258]),h.pants=1710618,h.puffy=!1,h.shoes=16777215),e==="cyclist"&&(h.bike=!0,h.bikeCol=r([14166074,3108816,3841386,16756782,2236962]),h.hat="cap",h.hatCol=15921906,h.puffy=!1),h}function gu(){let s=new Ve;X(s,Zt(),9067066,.1,.09,.15,0,.12,0),X(s,Zt(),9067066,.075,.07,.08,0,.2,.12),X(s,Zt(),15324864,.06,.06,.1,0,.09,.03);let t=X(s,Zt(),10512964,.08,.2,.08,0,.26,-.15,{rx:-.3});for(let e of[-1,1])X(s,As(),9067066,.025,.05,.02,e*.04,.29,.11);return{root:s,tail:t}}function xu(){let s=new Ve;X(s,Zt(),9212835,.09,.08,.13,0,.12,0),X(s,de(),6975619,.055,.055,.055,0,.2,.09),X(s,de(),7259296,.05,.03,.04,0,.16,.08,{shadow:!1}),X(s,As(),14725216,.015,.04,.015,0,.2,.15,{rx:Math.PI/2});let t=[];for(let e of[-1,1]){let n=me(s,e*.06,.15,0);X(n,oe(),8028306,.16,.015,.1,e*.07,0,0),t.push(n)}return{root:s,wings:t}}function _u(s){let t=new Ve,e=16185852;X(t,Zt(),e,.55,.5,.55,0,.45,0),X(t,Zt(),e,.4,.38,.4,0,1.1,0),X(t,Zt(),e,.28,.27,.28,0,1.6,0),X(t,kc(),16747050,.05,.25,.05,0,1.6,.36,{rx:Math.PI/2});for(let n of[-1,1])X(t,de(),1381653,.035,.035,.035,n*.1,1.68,.24);for(let n=0;n<3;n++)X(t,de(),1381653,.035,.035,.035,0,1.25-n*.16,.38-Math.abs(n-1)*.02);for(let n of[-1,1])X(t,qt(),5913120,.025,.6,.025,n*.55,1.2,0,{rz:n*1});return s===0&&(X(t,qt(),1710618,.3,.03,.3,0,1.82,0),X(t,qt(),1710618,.19,.3,.19,0,1.98,0)),s===1&&(X(t,Zt(),14166074,.27,.16,.27,0,1.8,0),X(t,de(),16777215,.07,.07,.07,0,1.98,0)),s===2&&X(t,qt(),14166074,.3,.07,.3,0,1.38,0),t}function vu(){let s=new Ve;return X(s,qt(),16732042,.22,.035,.22,0,0,0),X(s,qt(),16765503,.12,.04,.12,0,.004,0,{shadow:!1}),s}function yu(){let s=new Ve;X(s,qt(),3816e3,.12,.1,.12,0,.05,0);let t=me(s,0,.12,0);return X(t,oe(),5921382,.35,.04,.05,0,0,0),{root:s,head:t}}var Ze=Math.PI*2,or=1.25,Ra={low:{px:1,shadow:0,seg:140,snow:250},medium:{px:1.5,shadow:1024,seg:180,snow:450},high:{px:2,shadow:2048,seg:220,snow:700}},Ca=new C(1,1.25,1).normalize(),Gc={uShiba:{value:new C(0,-99,0)},uCamDir:{value:Ca.clone()}},Hc=new Map;function Si(s,t){let e=s+(t?"f":"");if(Hc.has(e))return Hc.get(e);let n=new En({color:s,flatShading:!!t});return n.onBeforeCompile=i=>{i.uniforms.uShiba=Gc.uShiba,i.uniforms.uCamDir=Gc.uCamDir,i.vertexShader=`varying vec3 vXW;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 xw = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        xw = instanceMatrix * xw;
      #endif
      vXW = (modelMatrix * xw).xyz;`),i.fragmentShader=`uniform vec3 uShiba;
uniform vec3 uCamDir;
varying vec3 vXW;
`+i.fragmentShader.replace("void main() {",`void main() {
      vec3 xd = vXW - uShiba; float along = dot(xd, uCamDir); float rr = length(xd - along * uCamDir);
      if (along > 0.8 && rr < 2.4) {
        float k = smoothstep(2.4, 1.3, rr);
        vec2 q = mod(floor(gl_FragCoord.xy), 2.0);
        float th = q.x == q.y ? 0.25 : 0.75;
        if (k * 0.9 > th) discard;
      }`)},n.customProgramCacheKey=()=>"xray",Hc.set(e,n),n}function Eu(s,t){let e=Ra[t.quality]||Ra.medium,n;try{n=new Ss({canvas:s,antialias:t.quality!=="low",powerPreference:"high-performance"})}catch{n=new Ss({canvas:s,antialias:!1})}n.outputColorSpace=cn,n.toneMapping=Rc,n.toneMappingExposure=1.1,n.shadowMap.enabled=e.shadow>0,n.shadowMap.type=Tc;let i={renderer:n,q:e,settings:t,w:1,h:1};return i.setQuality=r=>{i.q=Ra[r.quality]||Ra.medium,i.settings=r,n.shadowMap.enabled=i.q.shadow>0,n.shadowMap.needsUpdate=!0,i.resize(i.w,i.h)},i.resize=(r,a)=>{i.w=r,i.h=a;let o=Math.min(i.q.px,typeof window<"u"&&window.devicePixelRatio||1);n.setPixelRatio(o),n.setSize(r,a,!1)},i.render=(r,a)=>n.render(r,a),i}var bx=`attribute float size; attribute vec4 pcol; varying vec4 vC; uniform float uScale;
void main(){ vC = pcol; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * uScale; gl_Position = projectionMatrix * mv; }`,Sx="varying vec4 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.2, d); if (a < 0.02) discard; gl_FragColor = vec4(vC.rgb, vC.a * a); }",Pa=class{constructor(t,e){this.n=t,this.i=0,this.d=new Float32Array(t*12);let n=new Oe;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),n.setAttribute("position",new Ee(this.pos,3)),n.setAttribute("pcol",new Ee(this.col,4)),n.setAttribute("size",new Ee(this.size,1)),this.mat=new pn({vertexShader:bx,fragmentShader:Sx,uniforms:{uScale:{value:30}},transparent:!0,depthWrite:!1,blending:e?$r:pi}),this.pts=new js(n,this.mat),this.pts.frustumCulled=!1,this.g=n}emit(t,e,n,i,r,a,o,c,l,h=9){let u=this.i++%this.n,m=u*12,f=new Rt(o);this.d.set([t,e,n,i,r,a,f.r,f.g,f.b,c,l,l],m),this.d[m+11]=l,this.grav=this.grav||[],this.grav[u]=h}burst(t,e,n,i,r,a,o,c,l,h=9,u=1){for(let m=0;m<i;m++){let f=Math.random()*Ze,d=a*(.3+Math.random()*.7)*u;this.emit(t,e,n,Math.cos(f)*d,o*(.5+Math.random()*.8),Math.sin(f)*d,r,c*(.6+Math.random()*.8),l*(.6+Math.random()*.6),h)}}update(t){let e=this.d;for(let n=0;n<this.n;n++){let i=n*12;if(e[i+10]>0){e[i+10]-=t,e[i+4]-=(this.grav&&this.grav[n]||0)*t,e[i]+=e[i+3]*t,e[i+1]+=e[i+4]*t,e[i+2]+=e[i+5]*t,e[i+1]<.02&&(e[i+1]=.02,e[i+3]*=.8,e[i+5]*=.8,e[i+4]=0);let r=Math.max(0,e[i+10]/e[i+11]);this.pos[n*3]=e[i],this.pos[n*3+1]=e[i+1],this.pos[n*3+2]=e[i+2],this.col[n*4]=e[i+6],this.col[n*4+1]=e[i+7],this.col[n*4+2]=e[i+8],this.col[n*4+3]=Math.min(1,r*1.6),this.size[n]=e[i+9]}else this.size[n]!==0&&(this.size[n]=0,this.col[n*4+3]=0)}this.g.attributes.position.needsUpdate=!0,this.g.attributes.pcol.needsUpdate=!0,this.g.attributes.size.needsUpdate=!0}};function wx(s){let t=s==="winter",e=2048,n=e/140,i=document.createElement("canvas");i.width=e,i.height=e;let r=i.getContext("2d"),a=_n(77),o=f=>(f+70)*n;r.fillStyle=t?"#eef3f9":"#76bd4f",r.fillRect(0,0,e,e);for(let f=0;f<2600;f++){let d=a()*e,_=a()*e,p=6+a()*26;r.fillStyle=t?a()<.5?"rgba(210,225,240,0.35)":"rgba(255,255,255,0.5)":a()<.5?"rgba(90,160,60,0.35)":"rgba(140,200,90,0.3)",r.beginPath(),r.arc(d,_,p,0,Ze),r.fill()}if(!t){for(let f=0;f<26e3;f++){let d=a()*e,_=a()*e;r.fillStyle=a()<.5?"rgba(60,130,40,0.5)":"rgba(170,220,110,0.45)",r.fillRect(d,_,1.5,3+a()*3)}r.fillStyle="rgba(180,160,100,0.18)";for(let f=0;f<40;f++)r.beginPath(),r.arc(o(se.x0+a()*(se.x1-se.x0)),o(se.z0+a()*(se.z1-se.z0)),10+a()*30,0,Ze),r.fill()}r.save(),r.translate(o(Jt.x),o(Jt.z)),r.fillStyle=t?"#9fb8cc":"#5c8f62",r.beginPath(),r.ellipse(0,0,(Jt.rx+.8)*n,(Jt.rz+.8)*n,0,0,Ze),r.fill(),r.fillStyle=t?"#c9dceb":"#2f6f9a",r.beginPath(),r.ellipse(0,0,Jt.rx*n,Jt.rz*n,0,0,Ze),r.fill(),r.restore();let c=document.createElement("canvas");c.width=e,c.height=e;let l=c.getContext("2d"),h=(f,d,_,p=0)=>{f.strokeStyle=_,f.lineWidth=(d.w+p)*n,f.lineCap="round",f.lineJoin="round",f.beginPath(),d.pts.forEach(([g,v],x)=>x?f.lineTo(o(g),o(v)):f.moveTo(o(g),o(v))),d.closed&&f.closePath(),f.stroke()},u=[{type:Yt.WALK,base:t?"#a7b0b9":"#d9c39a",edge:t?"#c8d3de":"#bfa679",dots:t?["rgba(255,255,255,0.55)","rgba(120,130,140,0.4)"]:["rgba(160,130,90,0.5)","rgba(240,225,190,0.6)"]},{type:Yt.PED,base:t?"#b9bdc3":"#d8d3c9",edge:t?"#d0d6dc":"#b9b2a5",pavers:!0},{type:Yt.BIKE,base:t?"#5d636c":"#4a4f58",edge:t?"#cfd6de":"#e8e8e8",bike:!0}];for(let f of u){l.clearRect(0,0,e,e);for(let d of fn)d.type===f.type&&h(l,d,f.edge,.5);f.type===Yt.PED&&(l.fillStyle=f.edge,l.beginPath(),l.arc(o(ue.x),o(ue.z),(ue.r+.25)*n,0,Ze),l.fill());for(let d of fn)d.type===f.type&&h(l,d,f.base,-.1);if(f.type===Yt.PED&&(l.fillStyle=f.base,l.beginPath(),l.arc(o(ue.x),o(ue.z),ue.r*n,0,Ze),l.fill()),l.globalCompositeOperation="source-atop",f.dots)for(let d=0;d<3e4;d++)l.fillStyle=f.dots[d&1],l.fillRect(a()*e,a()*e,2,2);if(f.pavers){l.strokeStyle=t?"rgba(140,150,160,0.5)":"rgba(150,140,125,0.55)",l.lineWidth=1.2;let d=n*.9;for(let _=0;_<e;_+=d)l.beginPath(),l.moveTo(_,0),l.lineTo(_,e),l.stroke(),l.beginPath(),l.moveTo(0,_),l.lineTo(e,_),l.stroke();l.strokeStyle=t?"rgba(120,130,145,0.6)":"rgba(170,120,90,0.6)",l.lineWidth=4;for(let _=3;_<ue.r;_+=2)l.beginPath(),l.arc(o(ue.x),o(ue.z),_*n,0,Ze),l.stroke()}if(f.bike){for(let d of fn)if(d.type===Yt.BIKE){l.setLineDash([n*1.4,n*1.2]),l.strokeStyle="#f1c40f",l.lineWidth=n*.14,l.beginPath(),d.pts.forEach(([_,p],g)=>g?l.lineTo(o(_),o(p)):l.moveTo(o(_),o(p))),l.stroke(),l.setLineDash([]);for(let _ of d.seg)for(let p=6;p<_.l;p+=16){let g=p/_.l,v=o(_.ax+(_.bx-_.ax)*g),x=o(_.az+(_.bz-_.az)*g),M=Math.atan2(_.bz-_.az,_.bx-_.ax);for(let R of[-1,1])l.save(),l.translate(v-Math.sin(M)*R*n*.9,x+Math.cos(M)*R*n*.9),l.rotate(M),l.strokeStyle="rgba(255,255,255,0.8)",l.lineWidth=2.2,l.beginPath(),l.arc(-6,0,4,0,Ze),l.arc(6,0,4,0,Ze),l.moveTo(-6,0),l.lineTo(0,-5),l.lineTo(6,0),l.stroke(),l.restore()}}}if(t){l.fillStyle="rgba(255,255,255,0.35)";for(let d=0;d<9e3;d++)l.fillRect(a()*e,a()*e,3,2)}l.globalCompositeOperation="source-over",r.drawImage(c,0,0)}r.fillStyle="rgba(255,255,255,0.85)";for(let f=-2;f<=2;f++)r.fillRect(o(-6+f*.95)-n*.25,o(20)-n*1.6,n*.5,n*3.2);let m=new ga(i);return m.colorSpace=cn,m.anisotropy=4,m.generateMipmaps=!0,m.minFilter=$n,m}function Ex(s,t,e){let n=t==="winter",i=new Ve;s.add(i);let r=new $t(new Mi(200,200),new En({color:n?15331318:5937724}));r.rotation.x=-Math.PI/2,r.position.y=-.03,r.receiveShadow=!0,i.add(r);let a=new $t(new Mi(140,140),new En({map:wx(t)}));if(a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a),n){let v=e.seg,x=new Mi(140,140,v,v);x.rotateX(-Math.PI/2);let M=x.attributes.position,R=new Float32Array(M.count*3);for(let E=0;E<M.count;E++){let P=M.getX(E),N=M.getZ(E),y=ni(P,N);M.setY(E,y>.001?y:-.06);let w=.9+Math.min(.1,y*.25);R[E*3]=.88*w,R[E*3+1]=.93*w,R[E*3+2]=1*w}x.setAttribute("color",new Ee(R,3)),x.computeVertexNormals();let T=new $t(x,new En({vertexColors:!0}));T.receiveShadow=!0,i.add(T)}let o=n?new En({color:13624306,emissive:2767434,emissiveIntensity:.15,transparent:!0,opacity:.92}):new En({color:3901112,transparent:!0,opacity:.85,emissive:666180,emissiveIntensity:.4}),c=new $t(new tr(1,40),o);if(c.rotation.x=-Math.PI/2,c.scale.set(Jt.rx,Jt.rz,1),c.position.set(Jt.x,.02,Jt.z),c.receiveShadow=!0,i.add(c),n){let v=_n(6);for(let x=0;x<7;x++){let M=v()*Ze;X(i,oe(),15266554,2+v()*3,.01,.06,Jt.x+Math.cos(M)*4*v(),.04,Jt.z+Math.sin(M)*3*v(),{ry:v()*3,shadow:!1})}}else{let v=_n(5);for(let x=0;x<9;x++){let M=v()*Ze,R=.4+v()*.5;X(i,qt(),5216842,.5,.02,.5,Jt.x+Math.cos(M)*Jt.rx*R,.05,Jt.z+Math.sin(M)*Jt.rz*R,{shadow:!1})}}let l=(v,x,M,R,T=!0)=>{if(!M.length)return null;let E=new Js(v,x,M.length),P=new Te;return M.forEach((N,y)=>{R(P,N),P.updateMatrix(),E.setMatrixAt(y,P.matrix)}),E.castShadow=T,E.receiveShadow=!1,i.add(E),E},h=At.trees.filter(v=>v.kind==="pine"),u=At.trees.filter(v=>v.kind==="round"),m=new jn(.16,.22,1,7);l(m,Si(7031342),At.trees,(v,x)=>{v.position.set(x.x,x.kind==="pine"?.6:1,x.z),v.scale.set(x.s,x.kind==="pine"?1.2*x.s:2*x.s,x.s),v.rotation.set(0,0,0)});let f=new Bi(1,1,8);for(let v=0;v<3;v++)l(f,Si(n?3103302:3045950,!0),h,(x,M)=>{x.position.set(M.x,(1.3+v*.95)*M.s,M.z),x.scale.set((1.5-v*.38)*M.s,1.5*M.s,(1.5-v*.38)*M.s),x.rotation.set(0,M.rot,0)}),n&&l(f,Si(16054524,!0),h,(x,M)=>{x.position.set(M.x,(1.62+v*.95)*M.s,M.z),x.scale.set((1.08-v*.3)*M.s,.9*M.s,(1.08-v*.3)*M.s),x.rotation.set(0,M.rot+.4,0)},!1);let d=new Sa(1,1);n?(l(d,Si(9075306,!0),u,(v,x)=>{v.position.set(x.x,2.6*x.s,x.z),v.scale.set(1.5*x.s,1.25*x.s,1.5*x.s),v.rotation.set(0,x.rot,0)}),l(d,Si(16054524,!0),u,(v,x)=>{v.position.set(x.x,3.05*x.s,x.z),v.scale.set(1.35*x.s,.75*x.s,1.35*x.s),v.rotation.set(0,x.rot,0)},!1)):(l(d,Si(4168261,!0),u,(v,x)=>{v.position.set(x.x,2.7*x.s,x.z),v.scale.set(1.75*x.s,1.55*x.s,1.75*x.s),v.rotation.set(0,x.rot,0)}),l(d,Si(5944410,!0),u,(v,x)=>{v.position.set(x.x+.5*x.s,3.4*x.s,x.z-.3*x.s),v.scale.set(1*x.s,.9*x.s,1*x.s),v.rotation.set(0,x.rot,0)})),l(d,_e(n?15265524:4165434,{flat:!0}),At.bushes,(v,x)=>{v.position.set(x.x,.45*x.s,x.z),v.scale.set(.95*x.s,.7*x.s,.95*x.s),v.rotation.set(0,x.s*9,0)});let _=[[0,.45,0,1.6,.08,.45,9067058],[0,.78,-.2,1.6,.35,.06,9067058],[-.7,.22,0,.07,.45,.4,2763310],[.7,.22,0,.07,.45,.4,2763310]];n&&_.push([0,.53,.02,1.55,.08,.42,16185852]);for(let[v,x,M,R,T,E,P]of _)l(oe(),_e(P),At.benches,(N,y)=>{let w=Math.cos(y.rot),H=Math.sin(y.rot);N.position.set(y.x+v*w+M*H,x,y.z-v*H+M*w),N.scale.set(R,T,E),N.rotation.set(0,y.rot,0)});l(qt(),_e(2764083),At.lamps,(v,x)=>{v.position.set(x.x,1.5,x.z),v.scale.set(.07,3,.07)}),l(de(),_e(16773828,{emissive:16765562,ei:n?.9:.4}),At.lamps,(v,x)=>{v.position.set(x.x,3.1,x.z),v.scale.set(.22,.26,.22)},!1),l(qt(),_e(3041866),At.bins,(v,x)=>{v.position.set(x.x,.4,x.z),v.scale.set(.3,.8,.3)}),l(oe(),_e(11569754),At.fence,(v,x)=>{v.position.set(x.x,.5,x.z),v.scale.set(.14,1,.14)});let p=[];for(let v=0;v<At.fence.length-1;v++){let x=At.fence[v],M=At.fence[v+1];Math.hypot(x.x-M.x,x.z-M.z)<1.8&&p.push({a:x,b:M})}for(let v of[.4,.8])l(oe(),_e(12884582),p,(x,M)=>{x.position.set((M.a.x+M.b.x)/2,v,(M.a.z+M.b.z)/2),x.scale.set(.08,.08,Math.hypot(M.a.x-M.b.x,M.a.z-M.b.z)),x.rotation.set(0,Math.atan2(M.b.x-M.a.x,M.b.z-M.a.z),0)});for(let v of At.beds)if(X(i,qt(),9071178,1.1,.3,1.1,v.x,.15,v.z),n)X(i,Zt(),16185852,1.05,.35,1.05,v.x,.3,v.z);else{X(i,qt(),4885050,1,.05,1,v.x,.32,v.z,{shadow:!1});let x=_n(v.x*100|0);for(let M=0;M<14;M++){let R=x()*Ze,T=x()*.85;X(i,de(),[16735631,16765503,16777215,11832575,16747066][M%5],.12,.1,.12,v.x+Math.cos(R)*T,.42,v.z+Math.sin(R)*T,{shadow:!1})}}if(X(i,qt(),11907240,Xe.r,.5,Xe.r,Xe.x,.25,Xe.z),X(i,qt(),n?14478326:4889288,Xe.r*.86,.05,Xe.r*.86,Xe.x,.5,Xe.z,{shadow:!1}),X(i,qt(),11907240,.35,1.4,.35,Xe.x,.9,Xe.z),X(i,qt(),11907240,.9,.18,.9,Xe.x,1.55,Xe.z),n)for(let v=0;v<8;v++){let x=v/8*Ze;X(i,kc(),15135999,.06,.4,.06,Xe.x+Math.cos(x)*.85,1.3,Xe.z+Math.sin(x)*.85,{rx:Math.PI,shadow:!1})}for(let v of[-1,1])X(i,oe(),5913130,.35,3.2,.35,-6+v*3.4,1.6,68.5);X(i,oe(),9054762,7.4,.5,.5,-6,3.3,68.5);let g=[];for(let v=-70;v<=70;v+=2)g.push({x:v,z:-70}),g.push({x:-70,z:v}),g.push({x:70,z:v}),Math.abs(v+6)>4&&g.push({x:v,z:70});return l(oe(),Si(n?14674159:3107381,!0),g,(v,x)=>{v.position.set(x.x,.7,x.z),v.scale.set(2.2,1.4,2.2)},!1),i}var Rs=new C,Vc=new C,Tx=new C,Ax=new C,Rx=new C,Cx=new C(0,1,0),Mu=new Nn;function bu(s,t,e){Rs.subVectors(e,t);let n=Rs.length();s.position.copy(t).addScaledVector(Rs,.5),s.scale.set(1,Math.max(.001,n),1),n>1e-4&&(Mu.setFromUnitVectors(Cx,Rs.multiplyScalar(1/n)),s.quaternion.copy(Mu))}var Px=s=>s*s*(3-2*s),Su=(s,t,e)=>Px(Math.max(0,Math.min(1,(e-s)/(t-s))));function Wc(s,t,e,n){let i=t.state||"move",r=t.st||0,a=t.speed||0;s.ph=(s.ph||0)+n*(a*3.1/(.5+s.legTop));let o=s.ph,c=Math.min(1,a/6),l=s.body,h=s.head;l.rotation.set(0,0,0),l.scale.set(1,1,1),l.position.y=s.legTop+.16,h.rotation.set(0,0,0),s.neck.rotation.set(0,0,0),s.jaw.rotation.x=0,s.tail.rotation.set(0,0,0);let u=a>.3?.35+c*.6:0;s.legs.forEach((d,_)=>{let p=_===0||_===3?0:Math.PI;d.pv.rotation.set(Math.sin(o+p)*u,0,0)}),l.position.y+=a>.3?Math.abs(Math.sin(o))*.04*(1+c):Math.sin(e*2)*.006;let m=t.wag||(t.happy?1:.35);s.tail.rotation.y=Math.sin(e*(6+m*10))*(.15+m*.25);let f=Math.sin(e*.9+(t.seed||0)*7)>.985?.15:1;for(let d of s.eyes)d.scale.y=.026*f;switch(s.ears.forEach((d,_)=>{d.rotation.z=Math.max(0,Math.sin(e*1.3+_*2+(t.seed||0)*4)-.96)*6*(_?1:-1)*.3}),t.zoom&&(l.position.y-=.08,l.rotation.x=.12,s.legs.forEach((d,_)=>{d.pv.rotation.x=Math.sin(o*1.2+(_<2?0:Math.PI))*1.1}),s.ears.forEach(d=>{d.rotation.x=-.5})),t.pull>.3&&(l.rotation.x=-.15*t.pull,h.rotation.x=.2),i){case"air":case"dive":{let d=i==="dive"?1:.6;s.legs.forEach((_,p)=>{_.pv.rotation.x=(p<2?-1:1)*.9*d}),l.rotation.x=i==="dive"?Math.min(1.1,r*4):-.2+Math.min(.5,t.vy<0?.4:0),i==="dive"&&(h.rotation.x=.4,s.ears.forEach(_=>{_.rotation.x=-.6})),s.tail.rotation.y=0;break}case"buried":{l.rotation.x=1.15,l.position.y-=.18,s.legs.forEach((d,_)=>{d.pv.rotation.x=_<2?-1.2:-.2+Math.sin(e*20+_)*.2}),s.tail.rotation.y=Math.sin(e*30)*.6;break}case"roll":{let d=r/1.25,_=Su(0,.2,d)*(1-Su(.82,1,d));l.rotation.z=Math.PI*_+Math.sin(r*16)*.25*_,l.position.y-=.12*_,s.legs.forEach((p,g)=>{p.pv.rotation.x=Math.sin(e*22+g*1.7)*.9*_,p.pv.rotation.z=(g%2?1:-1)*.4*_}),h.rotation.y=Math.sin(r*12)*.4*_,s.jaw.rotation.x=.35*_;break}case"pancake":case"brake":case"flop":{let d=Math.min(1,r*6);l.position.y=.15+(s.legTop+.01)*(1-d)*.4,l.scale.set(1+.12*d,1-.25*d,1+.05*d),s.legs.forEach((_,p)=>{_.pv.rotation.x=(p<2?-1.45:1.45)*d,_.pv.rotation.z=(p%2?.3:-.3)*d}),h.rotation.x=i==="brake"?-.5:.15,h.rotation.z=i==="flop"?.3:0,i==="brake"&&(s.jaw.rotation.x=.55+Math.sin(e*40)*.1),s.tail.rotation.y=i==="brake"?0:Math.sin(e*8)*.3;break}case"tilt":{let d=Math.sin(Math.min(1,r/1)*Math.PI);t.bow&&(l.rotation.x=.35*d,l.position.y-=.06*d,s.legs.forEach((_,p)=>{p<2?_.pv.rotation.x=-.9*d:_.pv.rotation.x=-.2*d}),s.tail.rotation.y=Math.sin(e*28)*.6,h.rotation.x=-.25*d),h.rotation.z=.5*d,s.jaw.rotation.x=.2*d,s.ears.forEach((_,p)=>{_.rotation.z=(p?-1:1)*.25*d});break}case"sniff":{h.rotation.x=.7,s.neck.rotation.x=.4,h.rotation.y=Math.sin(e*9)*.2,s.jaw.rotation.x=Math.max(0,Math.sin(e*30))*.05;break}case"dig":{l.rotation.x=.35,h.rotation.x=.6,s.legs.forEach((d,_)=>{_<2&&(d.pv.rotation.x=-.6+Math.sin(e*28+_*Math.PI)*.9)}),s.tail.rotation.y=Math.sin(e*20)*.5;break}case"scream":{let d=Math.sin(Math.min(1,r/1)*Math.PI);h.rotation.x=-.7*d,s.neck.rotation.x=-.3*d,s.jaw.rotation.x=(.6+Math.sin(e*50)*.08)*d,l.rotation.x=-.15*d,s.ears.forEach(_=>{_.rotation.x=-.4*d});break}case"shake":{let d=1-r/.9;l.rotation.z=Math.sin(r*45)*.55*d,h.rotation.z=-Math.sin(r*45)*.6*d;break}case"bonk":{l.rotation.x=-.3*(1-r/.55),h.rotation.z=Math.sin(r*20)*.3;break}case"carried":{l.rotation.z=1.3,s.legs.forEach((d,_)=>{d.pv.rotation.x=Math.sin(e*3+_)*.2}),h.rotation.z=-1,h.rotation.x=-.3,s.tail.rotation.y=Math.sin(e*5)*.2;break}case"meet":{s.tail.rotation.y=Math.sin(e*16)*.5,h.rotation.z=Math.sin(e*1.5)*.15;break}case"chase":case"happy":{s.tail.rotation.y=Math.sin(e*24)*.6,s.jaw.rotation.x=.25;break}case"sulk":{h.rotation.x=.3,s.tail.rotation.y=0,s.tail.rotation.x=.6;break}}}function wu(s,t,e){let n=t.moving&&t.kind!=="stand",i=t.walkPh||0,r=n?t.kind==="jogger"?.9:.5:0;if(s.bike){s.legs.forEach((o,c)=>{o.rotation.x=-.9+Math.sin(i+c*Math.PI)*.6}),s.bike.children.forEach((o,c)=>{c<2&&(o.rotation.x=-i)});return}s.legs.forEach((o,c)=>{o.rotation.x=Math.sin(i+c*Math.PI)*r}),s.arms.forEach((o,c)=>{o.rotation.set(-Math.sin(i+c*Math.PI)*r*.8,0,(c?-1:1)*.08)}),s.torso.position.y=.85+(n?Math.abs(Math.sin(i))*.04:0),s.torso.rotation.x=t.kind==="jogger"&&n?.15:0,s.phone.visible=!1;let a=t.react>0?t.reactKind:t.watchT>0?"watch":"";a==="photo"||a==="watch"&&(t.seed||0)>.55?(s.arms[1].rotation.set(-1.5,0,-.2),s.arms[0].rotation.set(-1.3,0,.3),s.phone.visible=!0):a==="shock"||a==="splash"||a==="cheer"?(s.arms.forEach((o,c)=>o.rotation.set(-2.6+Math.sin(e*12)*.2,0,(c?-1:1)*.3)),a==="splash"&&(s.torso.rotation.x=-.25)):a==="watch"?(s.arms.forEach((o,c)=>o.rotation.set(-.3,0,(c?-1:1)*.15)),s.head.rotation.z=Math.sin(e*1.3)*.12):a==="throw"&&s.arms[1].rotation.set(-2.4+Math.min(1,(.8-t.react)*4)*2.4,0,0),t.windT>0&&s.arms[1].rotation.set(-2.8,0,0),t.act==="call"&&s.arms[1].rotation.set(-2.7+Math.sin(e*8)*.3,0,-.3),t.act==="sigh"&&(s.head.rotation.x=.4,s.arms.forEach(o=>o.rotation.set(.1,0,0))),t.act==="carry"&&s.arms.forEach((o,c)=>o.rotation.set(-1.2,0,(c?-1:1)*.5)),t.leash&&s.arms[0].rotation.set(-.6,0,.1),!a&&!t.act&&s.head.rotation.set(0,0,0)}var cr=class{constructor(t,e,n,i){this.R=t,this.g=e,this.S=n,this.look=i;let r=e.winter,a=this.scene=new Zs;a.background=new Rt(r?13228520:10474480),a.fog=new pa(r?14148848:12116213,90,160);let o=new ir(r?15266559:16774364,r?9083824:6982218,r?1.15:1.25);a.add(o);let c=this.sun=new sr(r?16773856:16773328,r?1.7:2.1);c.position.set(-18,34,10),a.add(c),a.add(c.target);let l=t.q;if(l.shadow){c.castShadow=!0,c.shadow.mapSize.set(l.shadow,l.shadow);let f=c.shadow.camera;f.left=-26,f.right=26,f.top=26,f.bottom=-26,f.near=1,f.far=90,c.shadow.bias=-8e-4,c.shadow.normalBias=.03}this.park=Ex(a,e.mode,l),this.cam=new bs(-10,10,10,-10,.1,400),this.target=new C(e.shiba.x,0,e.shiba.z),this.parts=new Pa(1400,!1),a.add(this.parts.pts),this.glow=new Pa(500,!0),a.add(this.glow.pts),this.shibaM=ar(i.coat,i.acc),this.shibaM.root.scale.multiplyScalar(or),a.add(this.shibaM.root);let h=_n(1234);this.humanM=Fc({...Bc(h,e.mode,"walker",!1),coat:r?2775720:16743002,hat:r?"beanie":"cap",hatCol:r?14166074:2775720,scarf:r?16765503:null}),a.add(this.humanM.root),this.leash=[];for(let f=0;f<2;f++){let d=new $t(new jn(.025,.025,1,5),_e(14166074));d.castShadow=!1,a.add(d),this.leash.push(d)}let u=_n(99);this.peopleM=new Map;for(let f of e.allPeople()){let d=Fc(Bc(u,e.mode,f.kind,!!f.kid));a.add(d.root),this.peopleM.set(f,d)}this.dogM=new Map;for(let f of e.dogs){let d=mu(f.def);a.add(d.root),this.dogM.set(f,d)}this.sqM=e.squirrels.map(f=>{let d=gu();return a.add(d.root),d}),this.pgM=e.pigeons.map(()=>{let f=xu();return a.add(f.root),f}),this.smM=e.snowmen.map(f=>{let d=_u(f.hat);return d.position.set(f.x,ni(f.x,f.z)*.5,f.z),d.rotation.y=f.yaw,a.add(d),d}),this.spM=e.sprinklers.map(f=>{let d=yu();return d.root.position.set(f.x,0,f.z),a.add(d.root),d}),this.frisM=vu(),this.frisM.visible=!1,a.add(this.frisM),this.balls=[];let m=new Hi(.16,8,6);for(let f=0;f<8;f++){let d=new $t(m,_e(16777215));d.visible=!1,d.castShadow=!0,a.add(d),this.balls.push(d)}if(this.prints=null,this.pi=0,r){let f=new tr(1,10);f.rotateX(-Math.PI/2);let d=new ys({color:10466508,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.prints=new Js(f,d,900),this.prints.count=0,this.prints.frustumCulled=!1,a.add(this.prints);let _=l.snow,p=new Oe,g=new Float32Array(_*3);for(let v=0;v<_;v++)g[v*3]=(Math.random()-.5)*60,g[v*3+1]=Math.random()*18,g[v*3+2]=(Math.random()-.5)*60;p.setAttribute("position",new Ee(g,3)),this.snowfall=new js(p,new Ks({color:16777215,size:.14,transparent:!0,opacity:.9,depthWrite:!1})),this.snowfall.frustumCulled=!1,a.add(this.snowfall)}this.popups=[],this.t=0,this.shake=0,this.flash=0,this.zoomMul={close:.75,normal:1,far:1.35}[n.zoom]||1,this.resize(t.w,t.h)}setLook(t){this.look=t,this.scene.remove(this.shibaM.root),this.shibaM=ar(t.coat,t.acc),this.shibaM.root.scale.multiplyScalar(or),this.scene.add(this.shibaM.root)}resize(t,e){let n=t/Math.max(1,e),i=8.5*this.zoomMul,r=i*n;r<5.3*this.zoomMul&&(r=5.3*this.zoomMul,i=r/n),Object.assign(this.cam,{left:-r,right:r,top:i,bottom:-i}),this.cam.updateProjectionMatrix(),this.parts.mat.uniforms.uScale.value=e/(i*2)*1,this.glow.mat.uniforms.uScale.value=e/(i*2),this.snowfall&&(this.snowfall.material.size=Math.max(2,e/(i*2)*.12)),this.snowfall&&(this.snowfall.material.sizeAttenuation=!1)}project(t,e,n){return Vc.set(t,e,n).project(this.cam),{x:(Vc.x*.5+.5)*this.R.w,y:(-Vc.y*.5+.5)*this.R.h}}frame(t,e){let n=this.g,i=n.shiba,r=this.t+=t;for(let d of e)this.onEvent(d);let a=.35;Rs.set(i.x+i.vx*a,0,i.z+i.vz*a),this.target.lerp(Rs,1-Math.exp(-t*4));let o=60;this.cam.position.set(this.target.x+Ca.x*o,Ca.y*o,this.target.z+Ca.z*o),this.shake>0&&this.S.shake!==!1&&(this.shake-=t,this.cam.position.x+=(Math.random()-.5)*this.shake*.6,this.cam.position.z+=(Math.random()-.5)*this.shake*.6),this.cam.lookAt(this.target),this.sun.position.set(this.target.x-18,34,this.target.z+10),this.sun.target.position.copy(this.target);let c=this.shibaM;c.root.position.set(i.x,i.y,i.z),c.root.rotation.y=i.yaw,Gc.uShiba.value.set(i.x,i.y+.5,i.z),Wc(c,{state:i.air?i.dove?"dive":"air":i.state,st:i.st,speed:i.speed,vy:i.vy,zoom:i.zoomT>0,pull:i.pull,bow:n.nearDog&&i.state==="tilt"&&!!n.nearDog(),wag:i.zoomT>0?1.4:.6},r,t),(i.state==="scream"||i.state==="brake")&&(c.root.position.x+=Math.sin(r*60)*.02);let l=n.human,h=this.humanM;h.root.position.set(l.x,0,l.z),h.root.rotation.y=l.yaw;let u={moving:l.speed>.2,walkPh:this.hph=(this.hph||0)+t*l.speed*2.2,kind:l.speed>6?"jogger":"walker",act:l.act==="walk"||l.act==="stand"?"":l.act,leash:!0,react:0,seed:0};wu(h,u,r);let m=Tx.set(l.x+Math.cos(l.yaw)*.3+Math.sin(l.yaw)*.35,.95,l.z-Math.sin(l.yaw)*.3+Math.cos(l.yaw)*.35);if(i.carried)this.leash.forEach(d=>{d.visible=!1});else{let d=Ax.set(i.x+Math.sin(i.yaw)*.42*or,i.y+.68*or,i.z+Math.cos(i.yaw)*.42*or),_=m.distanceTo(d),p=Math.max(0,1-_/9.2)*.9,g=Rx.addVectors(m,d).multiplyScalar(.5);g.y=Math.max(g.y-p,(n.winter?ni(g.x,g.z):0)+.25),bu(this.leash[0],m,g),bu(this.leash[1],g,d),this.leash.forEach(v=>{v.visible=!0})}for(let[d,_]of this.peopleM)_.root.position.set(d.x,0,d.z),_.root.rotation.y=d.yaw,wu(_,d,r);for(let[d,_]of this.dogM)_.root.position.set(d.x,d.y,d.z),_.root.rotation.y=d.yaw,Wc(_,{state:d.state==="walk"?"move":d.state,st:d.st,speed:d.speed,wag:d.wag>0?1.5:d.best?1:.4,seed:d.walkPh},r,t);n.squirrels.forEach((d,_)=>{let p=this.sqM[_],g=d.state==="climb"||d.state==="up"||d.state==="down";p.root.position.set(g?d.tree.x+.45:d.x,g?d.y:Math.abs(Math.sin(d.hop))*.12*(d.state==="flee"?1:.3),g?d.tree.z+.45:d.z),p.root.rotation.set(g?-1.4:0,g?Math.PI*1.25:d.yaw,0),p.tail.rotation.x=-.3+Math.sin(r*8+_)*.2}),n.pigeons.forEach((d,_)=>{let p=this.pgM[_];p.root.visible=d.state!=="away",p.root.position.set(d.x,d.y,d.z),p.root.rotation.y=d.yaw;let g=d.state==="fly"||d.state==="land";p.wings.forEach((v,x)=>{v.rotation.z=g?Math.sin(r*30+x*Math.PI)*.9*(x?1:-1):0}),d.state==="peck"?p.root.rotation.x=Math.max(0,Math.sin(r*6+_))*.4:p.root.rotation.x=0}),n.snowmen.forEach((d,_)=>{let p=this.smM[_];d.smashT>0?p.scale.set(1.25,Math.max(.12,.12),1.25):(p.scale.y+=(1-p.scale.y)*Math.min(1,t*3),p.scale.x+=(1-p.scale.x)*Math.min(1,t*3),p.scale.z=p.scale.x)}),n.sprinklers.forEach((d,_)=>{let p=this.spM[_];if(p.head.rotation.y=d.ang,Math.random()<.9)for(let g of[-1,1]){let v=d.ang+(g>0?0:Math.PI);this.parts.emit(d.x+Math.cos(v)*.18,.2,d.z-Math.sin(v)*.18,Math.cos(v)*(2+Math.random()*1.6),3.4+Math.random(),-Math.sin(v)*(2+Math.random()*1.6),12576511,.16,.9,7)}}),this.balls.forEach((d,_)=>{let p=n.snowballs[_];d.visible=!!p,p&&d.position.set(p.x,p.y,p.z)});let f=n.frisbee;if(this.frisM.visible=!!f,f&&(this.frisM.position.set(f.x,f.y,f.z),this.frisM.rotation.y=f.spin||0,this.frisM.rotation.x=f.state==="fly"?.15:0),n.revealT>0)for(let d of n.treasures){if(d.found)continue;Math.hypot(d.x-i.x,d.z-i.z)<24&&Math.random()<.35&&this.glow.emit(d.x+(Math.random()-.5)*.8,ni(d.x,d.z)+.1,d.z+(Math.random()-.5)*.8,0,1.4+Math.random(),0,16766826,.28,1.1,0)}if(i.zoomT>0&&i.speed>3&&!i.air&&this.parts.emit(i.x-Math.sin(i.yaw)*.5,.15+i.y,i.z-Math.cos(i.yaw)*.5,(Math.random()-.5)*2,1.5+Math.random(),(Math.random()-.5)*2,n.winter?16777215:10127962,.22,.6,7),i.wet>0&&Math.random()<.3&&this.parts.emit(i.x+(Math.random()-.5)*.4,i.y+.5,i.z+(Math.random()-.5)*.4,0,-.5,0,10475775,.1,.5,9),this.snowfall){let d=this.snowfall.geometry.attributes.position,_=d.array;for(let p=0;p<d.count;p++)_[p*3+1]-=t*(1.2+p%5*.15),_[p*3]+=Math.sin(r+p)*t*.3,_[p*3+1]<0&&(_[p*3+1]+=18);d.needsUpdate=!0,this.snowfall.position.set(this.target.x,0,this.target.z)}this.parts.update(t),this.glow.update(t);for(let d of this.popups)d.t+=t;this.popups=this.popups.filter(d=>d.t<d.life),this.flash>0&&(this.flash-=t),this.R.render(this.scene,this.cam)}addPrint(t,e,n,i,r,a){if(!this.prints)return;let o=this._o||(this._o=new Te);o.position.set(t,e+.012,n),o.rotation.set(0,i,0),o.scale.set(r,1,a),o.updateMatrix(),this.prints.setMatrixAt(this.pi%900,o.matrix),this.pi++,this.prints.count=Math.min(900,this.pi),this.prints.instanceMatrix.needsUpdate=!0}popup(t,e,n,i,r={}){let a=this.popups.filter(l=>Math.hypot(l.x-e,l.z-i)<4&&l.t<l.life*.75);if(a.length>=4){let l=a.find(h=>!h.big)||a[0];l.t=Math.max(l.t,l.life*.8)}let o=new Set(a.map(l=>l.lane)),c=0;for(;o.has(c);)c++;this.popups.push({text:t,x:e,y:n,z:i,lane:Math.min(c,4),t:0,life:r.life||1.3,col:r.col||"#fff",big:!!r.big,pts:r.pts}),this.popups.length>14&&this.popups.shift()}onEvent(t){let e=this.g.winter,n=this.parts,i=this.g.shiba;switch(t.type){case"score":this.popup(t.name,t.x,1.6,t.z,{pts:t.pts,big:t.big,col:t.fresh?"#9ff0ff":t.big?"#ffd23f":"#ffffff"});break;case"jump":t.snow&&n.burst(t.x,.3,t.z,8,16777215,1.5,1.5,.28,.6,6);break;case"land":t.snow?(n.burst(t.x,(t.y||0)+.2,t.z,t.dive?34:16,16777215,t.dive?3.2:2.2,t.dive?4.5:3,t.dive?.42:.32,.9,9),t.dive&&(this.shake=.2)):t.ice?this.glow.burst(t.x,.2,t.z,10,12578815,2,1,.25,.5,4):!e&&t.dive&&n.burst(t.x,.2,t.z,12,8042575,2,2,.2,.6,9);break;case"print":this.addPrint(t.x,t.y||0,t.z,t.yaw,t.angel?.5:t.big?t.hop?.32:.36:.075,t.angel?.7:t.big?t.hop?.4:.6:.1);break;case"roll":t.snow?n.burst(t.x,.3,t.z,18,16777215,2.2,2,.3,.8,8):e||n.burst(t.x,.2,t.z,8,9095258,1.5,1.5,.15,.6,9);break;case"dig":for(let r=0;r<26;r++)n.emit(t.x,.35,t.z,(Math.random()-.5)*2.5,3+Math.random()*2,(Math.random()-.5)*2.5,16777215,.26,.9,10);break;case"found":this.glow.burst(t.x,.8,t.z,28,16766826,2.5,3.5,.35,1.1,3),this.popup({potato:"\u{1F360}",ball:"\u{1F3BE}",stick:"\u{1FAB5}",mitten:"\u{1F9E4}",squeak:"\u{1F9F8}",acorn:"\u{1F330}"}[t.kind]||"\u2728",t.x,2.6,t.z,{life:1.6,big:!0});break;case"scream":this.shake=.25;for(let r=0;r<24;r++){let a=r/24*Ze;this.glow.emit(t.x,.9,t.z,Math.cos(a)*6,0,Math.sin(a)*6,16771488,.35,.45,0)}this.popup("AAAAAAA!",t.x,2.6,t.z,{life:1.1,col:"#ff6a5a",big:!0});break;case"brake":this.shake=.35,this.popup(t.n===3?"NOPE NOPE NOPE!":t.n===2?"STILL NO!":"NOPE!",t.x,2.8,t.z,{life:1.6,col:"#ff6a5a",big:!0});break;case"photo":this.glow.burst(t.x,1.6,t.z,14,16777215,3,1,.6,.25,0),this.flash=.18,this.popup("\u{1F4F8}",t.x,2.3,t.z,{life:1});break;case"heart":this.glow.burst(t.x,1.2,t.z,8,16740259,1,2.5,.4,.9,0),this.popup(t.n?"\u2764\uFE0F".repeat(t.n):"\u2764\uFE0F",t.x,1.9,t.z,{life:1.2});break;case"bestPal":this.glow.burst(t.x,1.2,t.z,36,16740259,2.5,3.5,.45,1.3,2),this.shake=.2;break;case"meh":this.popup("meh.",t.x,1.9,t.z,{col:"#bfc7d6",life:1.1});break;case"sulk":this.popup("not today",t.x,2.1,t.z,{col:"#bfc7d6",life:1.6});break;case"howl":this.popup("AWOOOO!",t.x,2.4,t.z,{col:"#9fd8ff",big:!0});break;case"smoosh":n.burst(t.x,1,t.z,50,16777215,4.5,5,.5,1.2,10),this.shake=.35;break;case"rebuilt":n.burst(t.x,.8,t.z,10,16777215,1,2,.3,.6,8);break;case"splat":n.burst(t.x,(t.y||0)+.2,t.z,t.hit?18:10,16777215,2,2.5,.25,.6,9);break;case"catch":n.burst(t.x,1,t.z,16,16777215,2,2,.25,.6,9),this.glow.burst(t.x,1,t.z,10,10481919,2,2,.35,.6,2);break;case"shake":for(let r=0;r<50;r++){let a=Math.random()*Ze;n.emit(t.x,.6,t.z,Math.cos(a)*5,1+Math.random()*2,Math.sin(a)*5,10475775,.14,.7,8)}break;case"flap":n.burst(t.x,.3,t.z,4,12106952,1.5,1.5,.12,.6,2);break;case"zoomies":this.popup("ZOOMIES!",i.x,2.6,i.z,{col:"#ffd23f",big:!0,life:1.5}),this.shake=.15;break;case"loop":this.glow.burst(t.x,.6,t.z,30,16765503,3,1.5,.4,.8,2);break;case"bell":this.popup(t.hit?"DING DING!":"ding!",t.x,2.4,t.z,{col:"#ffe680",life:.9}),t.hit&&(this.shake=.2);break;case"frisbeeCatch":this.glow.burst(t.x,1.2,t.z,20,16740259,2.5,2,.35,.8,2);break;case"pickup":this.popup("Up you go!",this.g.human.x,2.8,this.g.human.z,{life:1.8,col:"#ffffff",big:!0});break;case"homeTime":this.popup("Time to go home!",this.g.human.x,3,this.g.human.z,{life:2.4,col:"#ffe680",big:!0});break;case"sniff":t.reveal&&this.glow.burst(t.x,.4,t.z,10,16766826,2,1,.25,.6,0);break}}dispose(){this.scene.traverse(t=>{(t.isMesh||t.isPoints||t.isInstancedMesh)&&(t.geometry&&!t.geometry.__shared&&t.geometry.dispose(),t.material&&t.material.map&&t.material.map.dispose())})}},La=class{constructor(t,e,n){this.R=t,this.look=e;let i=n!=="summer",r=this.scene=new Zs;r.background=new Rt(i?13623534:11066610),r.add(new ir(16777215,i?9083824:6982218,1.3));let a=new sr(16773856,1.8);a.position.set(-3,6,4),r.add(a),t.q.shadow&&(a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-3,right:3,top:3,bottom:-3}));let o=new $t(new jn(2.2,2.4,.3,32),_e(i?16054524:7781711));o.position.y=-.15,o.receiveShadow=!0,r.add(o),this.cam=new je(32,1,.1,50),this.cam.position.set(2.6,1.9,3.1),this.cam.lookAt(0,.45,0),this.m=ar(e.coat,e.acc),r.add(this.m.root),this.t=0,this.spin=.6}setLook(t){this.scene.remove(this.m.root),this.look=t,this.m=ar(t.coat,t.acc),this.scene.add(this.m.root),this.trick=0}resize(t,e){let n=t/Math.max(1,e),i=e>t?.46:.42;this.cam.aspect=n;let r=this.cam.fov*Math.PI/180,o=Math.max(4.2,2.4/(2*Math.tan(r/2)*Math.min(n,1.6)),1.9/i/(2*Math.tan(r/2))),c=new C(2.6,1.9,3.1).normalize();this.cam.position.copy(c.multiplyScalar(o)).add(new C(0,.45,0)),this.cam.lookAt(0,.45,0),this.cam.setViewOffset(t,e,0,e*(.5-i/2),t,e),this.cam.updateProjectionMatrix()}frame(t){this.t+=t,this.spin+=t*.5,this.m.root.rotation.y=this.spin;let e=this.t%7,n=e<1?"tilt":e>4&&e<5.25?"roll":"move";Wc(this.m,{state:n,st:n==="tilt"?e:e-4,speed:0,wag:1},this.t,t),this.R.render(this.scene,this.cam)}};var Tu=Math.SQRT1_2,Au={small:54,medium:66,large:82},lr=["jump","sniff","cute","roll","scream","zoom","pause"],Ru={jump:"JUMP",sniff:"SNIFF",cute:"CUTE",roll:"ROLL",scream:"SCREAM",zoom:"ZOOMIES!",pause:"II"},Cu={jump:"\u2912",sniff:"\u{1F443}",cute:"\u{1F97A}",roll:"\u{1F300}",scream:"\u{1F631}",zoom:"\u{1F4A8}",pause:""};function Lx(s,t){let e=-t;return{x:(s-e)*Tu,z:(-s-e)*Tu}}var Ia=class{constructor(t){this.el=t,this.st={id:-1,bx:0,by:0,x:0,y:0,hx:0,hy:0,on:!1},this.btn={};for(let e of lr)this.btn[e]={x:0,y:0,r:30,id:-1,down:!1,flash:0};this.keys=new Set,this.pulse={},this.W=1,this.H=1,this.S={},this.R=66,this.active=!1,this.zoomReady=!1,this.pad=null,this.padPrev={},this.onPause=null,this.vib=null,this.bind()}layout(t,e,n,i={t:0,b:0,l:0,r:0}){this.W=t,this.H=e,this.S=n;let r=e>t,a=Math.min(t,e)<420,o=this.R=(Au[n.stickSize]||Au.medium)*(a?.92:1),c=!!n.swap,l=e-i.b-o*(r?1.75:1.4),h=c?t-i.r-o*1.55:i.l+o*1.55;this.st.hx=h,this.st.hy=l,this.st.on||(this.st.bx=h,this.st.by=l,this.st.x=h,this.st.y=l);let u=c?1:-1,m=Math.max(40,o*.72),f=Math.max(27,o*.46),d=c?i.l+m+22:t-i.r-m-22,_=e-i.b-m-(r?34:18);Object.assign(this.btn.jump,{x:d,y:_,r:m});let p=m+f+14,g={roll:180,cute:215,sniff:250,scream:285};for(let[v,x]of Object.entries(g)){let M=x*Math.PI/180,R=Math.cos(M)*p*(c?-1:1),T=Math.sin(M)*p;Object.assign(this.btn[v],{x:d+R,y:_+T,r:f})}Object.assign(this.btn.zoom,{x:d+u*(p*.95),y:_-p*1.55,r:f*1.08}),r||Object.assign(this.btn.zoom,{x:d+u*p*1.75,y:_-p*.75}),Object.assign(this.btn.pause,{x:c?i.l+30:t-i.r-30,y:i.t+30,r:23})}hitBtn(t,e){let n=null,i=1e9;for(let r of lr){let a=this.btn[r];if(r==="zoom"&&!this.zoomReady)continue;let o=Math.hypot(t-a.x,e-a.y),c=a.r+(r==="pause"?10:12);o<c&&o<i&&(i=o,n=r)}return n}press(t){let e=this.btn[t];if(e.flash=.18,t==="pause"){this.onPause&&this.onPause();return}this.pulse[t]=!0,this.vib&&this.vib(t==="jump"?8:12)}down(t,e,n){let i=this.hitBtn(e,n);if(i){this.btn[i].id=t,this.btn[i].down=!0,this.press(i);return}if((this.S.swap?e>this.W*.45:e<this.W*.55)&&this.st.id<0&&n>this.H*.25){let a=this.st;a.id=t,a.on=!0,a.bx=e,a.by=n,a.x=e,a.y=n}}moveEv(t,e,n){let i=this.st;if(i.id===t){i.x=e,i.y=n;let r=e-i.bx,a=n-i.by,o=Math.hypot(r,a),c=this.R*1.25;o>c&&(i.bx=e-r/o*c,i.by=n-a/o*c)}}up(t){if(this.st.id===t){let e=this.st;e.id=-1,e.on=!1,e.bx=e.hx,e.by=e.hy,e.x=e.hx,e.y=e.hy}for(let e of lr)this.btn[e].id===t&&(this.btn[e].id=-1,this.btn[e].down=!1)}bind(){let t=this.el,e=i=>{let r=t.getBoundingClientRect();return{x:i.clientX-r.left,y:i.clientY-r.top}};t.addEventListener("pointerdown",i=>{if(!this.active)return;let r=e(i);try{t.setPointerCapture(i.pointerId)}catch{}this.down(i.pointerId,r.x,r.y),i.preventDefault()},{passive:!1}),t.addEventListener("pointermove",i=>{if(!this.active)return;let r=e(i);this.moveEv(i.pointerId,r.x,r.y),i.preventDefault()},{passive:!1});let n=i=>this.up(i.pointerId);t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n),window.addEventListener("keydown",i=>{let r=i.key.toLowerCase();if(i.repeat){this.keys.add(r);return}if(this.keys.add(r),!this.active)return;let a={" ":"jump",e:"sniff",q:"cute",r:"roll",f:"scream",z:"zoom",escape:"pause",p:"pause"};a[r]&&(this.press(a[r]),i.preventDefault())}),window.addEventListener("keyup",i=>this.keys.delete(i.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear())}reset(){this.keys.clear(),this.pulse={},this.up(this.st.id);for(let t of lr)this.btn[t].id=-1,this.btn[t].down=!1}pollPad(){let t=navigator.getGamepads&&navigator.getGamepads()||[],e=Array.from(t).find(o=>o&&o.connected);if(this.pad=e||null,!e)return null;let n=o=>!!(e.buttons[o]&&e.buttons[o].pressed),i={0:"jump",2:"sniff",3:"cute",1:"roll",4:"scream",5:"zoom",9:"pause"};for(let[o,c]of Object.entries(i)){let l=n(+o);l&&!this.padPrev[o]&&this.active&&this.press(c),this.padPrev[o]=l}let r=e.axes[0]||0,a=e.axes[1]||0;return n(14)&&(r=-1),n(15)&&(r=1),n(12)&&(a=-1),n(13)&&(a=1),Math.hypot(r,a)>.18?{x:r,y:a}:null}read(){let t=0,e=0,n=this.st;if(n.on){let h=n.x-n.bx,u=n.y-n.by,m=Math.hypot(h,u),f=this.R*.14;if(m>f){let d=Math.min(1,(m-f)/(this.R*.8));t=h/m*d,e=u/m*d}}let i=this.keys,r=(i.has("d")||i.has("arrowright")?1:0)-(i.has("a")||i.has("arrowleft")?1:0),a=(i.has("s")||i.has("arrowdown")?1:0)-(i.has("w")||i.has("arrowup")?1:0);if(r||a){let h=Math.hypot(r,a);t=r/h,e=a/h}let o=this.pollPad();if(o){let h=Math.min(1,Math.hypot(o.x,o.y)),u=Math.hypot(o.x,o.y);t=o.x/u*h,e=o.y/u*h}let c=Lx(t,e),l={mx:c.x,mz:c.z,sx:t,sy:e};for(let h of["jump","sniff","cute","roll","scream","zoom"])l[h]=!!this.pulse[h];return this.pulse={},l}tick(t){for(let e of lr)this.btn[e].flash>0&&(this.btn[e].flash-=t)}};var Ix='"Trebuchet MS", "Segoe UI", system-ui, sans-serif',ce=(s,t=800)=>`${t} ${Math.round(s)}px ${Ix}`;function zx(s,t,e,n,i,r,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+i,n,e+i,n+r,a),t.arcTo(e+i,n+r,e,n+r,a),t.arcTo(e,n+r,e,n,a),t.arcTo(e,n,e+i,n,a),t.closePath()}var Wi=(s,t,e,n,i,r)=>zx(0,s,t,e,n,i,r);function Ce(s,t,e,n,i,r="rgba(20,24,40,0.85)",a=4){s.lineJoin="round",s.strokeStyle=r,s.lineWidth=a,s.strokeText(t,e,n),s.fillStyle=i,s.fillText(t,e,n)}var Dx=s=>(s=Math.max(0,Math.ceil(s)),`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`),za=class{constructor(t){this.cv=t,this.ctx=t.getContext("2d"),this.toasts=[],this.t=0,this.shownScore=0,this.safe={t:0,b:0,l:0,r:0},this.hints=[]}resize(t,e,n){this.W=t,this.H=e,this.dpr=n,this.cv.width=Math.round(t*n),this.cv.height=Math.round(e*n)}toast(t,e="#fff",n=2.4){this.toasts.push({text:t,col:e,t:0,life:n}),this.toasts.length>3&&this.toasts.shift()}clear(){this.ctx.setTransform(1,0,0,1,0,0),this.ctx.clearRect(0,0,this.cv.width,this.cv.height)}draw(t,e,n,i,r={}){this.t+=t;let a=this.ctx,o=this.W,c=this.H,l=this.safe;a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,o,c);let h=Math.max(.8,Math.min(1.25,Math.min(o,c)/400));if(n.flash>0&&(a.fillStyle=`rgba(255,255,255,${n.flash/.18*.35})`,a.fillRect(0,0,o,c)),this.drawWorld(a,e,n,h),r.attract)return;this.shownScore+=(e.score-this.shownScore)*Math.min(1,t*10),Math.abs(e.score-this.shownScore)<1&&(this.shownScore=e.score);let u=l.l+14,m=l.t+14;a.textAlign="left",a.textBaseline="top",a.font=ce(30*h,900),Ce(a,Math.round(this.shownScore).toLocaleString("en-US"),u,m,"#ffffff","rgba(20,24,40,0.85)",6);let f=m+36*h;if(e.combo>=2){let v=1+Math.max(0,.25-(e.comboT<3.2?3.2-e.comboT:0))*.6;a.font=ce(18*h*v,900),Ce(a,`${e.combo}x COMBO`,u,f,e.combo>=8?"#ffd23f":"#9ff0ff","rgba(20,24,40,0.85)",5);let x=110*h;Wi(a,u,f+24*h,x,6*h,3*h),a.fillStyle="rgba(20,24,40,0.55)",a.fill(),Wi(a,u,f+24*h,x*Math.max(0,e.comboT/3.2),6*h,3*h),a.fillStyle=e.combo>=8?"#ffd23f":"#9ff0ff",a.fill(),f+=36*h}e.watchers>0&&(a.font=ce(15*h,800),Ce(a,`\u{1F440} ${e.watchers} watching  +${Math.min(e.watchers,4)*50}%`,u,f,"#ffe9a0","rgba(20,24,40,0.8)",4),f+=22*h),a.textAlign="center";let d=o/2,_=l.t+16,p=e.endless?"\u221E":e.phase==="walk"?Dx(e.timeLeft):e.phase==="home"?"HOME TIME":"";if(p){a.font=ce(18*h,900);let v=a.measureText(p).width+30*h;Wi(a,d-v/2,_,v,30*h,15*h),a.fillStyle=e.phase==="home"?"rgba(200,60,50,0.85)":!e.endless&&e.timeLeft<15?"rgba(200,120,40,0.85)":"rgba(20,24,40,0.55)",a.fill(),a.textBaseline="middle",a.fillStyle="#fff",a.fillText(p,d,_+15*h)}{let v=120*h,x=_+38*h;Wi(a,d-v/2,x,v,10*h,5*h),a.fillStyle="rgba(20,24,40,0.55)",a.fill();let M=e.shiba.zoomT>0?e.shiba.zoomT/7:e.zoom;M>0&&(Wi(a,d-v/2,x,Math.max(10*h,v*M),10*h,5*h),a.fillStyle=e.shiba.zoomT>0?`hsl(${this.t*360%360},90%,60%)`:e.zoom>=1?"#ffd23f":"#ff9a3c",a.fill()),a.font=ce(11*h,900),a.textBaseline="top",Ce(a,e.shiba.zoomT>0?"ZOOMIES!":e.zoom>=1?"ZOOMIES READY":"zoomies",d,x+13*h,"#fff","rgba(20,24,40,0.8)",3)}if(e.phase==="home"){let v=c*.3;a.textBaseline="middle",a.font=ce(22*h,900),Ce(a,"Your human wants to go home.",d,v,"#fff","rgba(20,24,40,0.85)",6),a.font=ce(17*h,800),e.brakes<3?Ce(a,`Hit SCREAM to refuse! (${3-e.brakes} left)`,d,v+30*h,Math.floor(this.t*3)%2?"#ffd23f":"#ff8a6a","rgba(20,24,40,0.85)",5):Ce(a,"Okay, okay. Going home.",d,v+30*h,"#ffe9a0","rgba(20,24,40,0.85)",5)}e.phase==="walk"&&!e.endless&&e.timeLeft<10&&e.timeLeft>0&&(a.textBaseline="middle",a.font=ce(15*h,800),Ce(a,"Almost home time...",d,_+70*h,"#ffe9a0","rgba(20,24,40,0.8)",4)),a.textBaseline="middle";let g=c*.2;for(let v of this.toasts){v.t+=t;let x=Math.min(1,v.t*5,(v.life-v.t)*3);if(x<=0)continue;a.globalAlpha=x,a.font=ce(18*h,900);let M=a.measureText(v.text).width+28*h;Wi(a,d-M/2,g-17*h,M,34*h,17*h),a.fillStyle="rgba(20,24,40,0.72)",a.fill(),a.fillStyle=v.col,a.fillText(v.text,d,g),g+=42*h,a.globalAlpha=1}this.toasts=this.toasts.filter(v=>v.t<v.life),this.drawControls(a,i,e,h)}drawWorld(t,e,n,i){t.textAlign="center",t.textBaseline="middle";for(let a of e.dogs){if(!(Math.hypot(a.x-e.shiba.x,a.z-e.shiba.z)<8))continue;let c=n.project(a.x,1.7*(a.def.shape.size||1),a.z);if(a.best){t.font=ce(15*i,900),Ce(t,`\u{1F49B} ${a.def.name}`,c.x,c.y,"#ffe9a0","rgba(20,24,40,0.8)",4);continue}if(a.state==="sulk"){t.font=ce(14*i,800),Ce(t,`${a.def.name} \u{1F624}`,c.x,c.y,"#cfd6e6","rgba(20,24,40,0.8)",4);continue}if(a.state==="meet"||a.hintT>0){let l=a.def.likes.length,h=(l*22+18)*i,u=28*i,m=c.x-h/2,f=c.y-u;Wi(t,m,f,h,u,12*i),t.fillStyle="rgba(255,255,255,0.92)",t.fill(),t.font=ce(15*i,900);for(let d=0;d<l;d++)t.fillText(d<a.step?"\u2764\uFE0F":"\u{1F90D}",m+9*i+(d+.5)*22*i,f+u/2+1);if(t.font=ce(12*i,800),Ce(t,a.met?a.def.name:"???",c.x,f-9*i,"#fff","rgba(20,24,40,0.8)",3),a.hintT>0){let d=a.def.likes[0];t.font=ce(13*i,800),Ce(t,`wants: ${yr[d]} ${Mr[d]} first`,c.x,f+u+12*i,"#ffe680","rgba(20,24,40,0.85)",4)}}else a.state==="walk"&&!a.met&&(t.font=ce(14*i,900),Ce(t,"?",c.x,c.y,"#fff","rgba(20,24,40,0.8)",4))}let r=[];for(let a=n.popups.length-1;a>=0;a--){let o=n.popups[a],c=o.t/o.life,l=1.4*c,h=n.project(o.x,o.y+l,o.z),u=o.big?1.2:1,m=(o.pts?42:26)*i*u;t.font=ce(17*i*u,900);let f=t.measureText(o.text).width+10*i,d=h.y+(o.off||0),_=h.y;for(let g=0;g<8;g++){let v=r.find(x=>Math.abs(x.x-h.x)<(x.w+f)/2&&Math.abs(x.y-_)<(x.h+m)/2);if(!v)break;_=v.y-(v.h+m)/2-2*i}let p=_-h.y;o.off=o.off===void 0||p<o.off?p:o.off+(p-o.off)*.2,d=h.y+o.off,r.push({x:h.x,y:d,w:f,h:m}),o.sx=h.x,o.sy=d}for(let a of n.popups){if(a.sy===void 0)continue;let o=a.t/a.life,c=Math.min(1,(1-o)*3,a.t*8);if(c<=0)continue;let l=a.big?1.2:1,h=1+Math.max(0,.15-a.t)*3;t.globalAlpha=c,t.font=ce(17*i*l*h,900),Ce(t,a.text,a.sx,a.sy,a.col,"rgba(20,24,40,0.85)",5),a.pts&&(t.font=ce(14*i*h,900),Ce(t,`+${a.pts}`,a.sx,a.sy+19*i*l,"#ffe680","rgba(20,24,40,0.85)",4)),t.globalAlpha=1}if(e.revealT>0&&e.hintTarget&&!e.hintTarget.found){let a=e.hintTarget,o=n.project(a.x,.6,a.z),c=this.W,l=this.H,h=40;if(o.x>h&&o.x<c-h&&o.y>h*2&&o.y<l-h*3)t.font=ce(20*i,900),Ce(t,"\u2B07",o.x,o.y-30*i+Math.sin(this.t*6)*4,"#ffd23f","rgba(20,24,40,0.85)",5),t.font=ce(12*i,800),Ce(t,"dig here! SNIFF",o.x,o.y-52*i,"#fff","rgba(20,24,40,0.85)",4);else{let u=c/2,m=l/2,f=Math.atan2(o.y-m,o.x-u),d=u+Math.cos(f)*(c/2-h),_=m+Math.sin(f)*(l/2-h*2.5);t.save(),t.translate(d,_),t.rotate(f),t.fillStyle="#ffd23f",t.strokeStyle="rgba(20,24,40,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(16*i,0),t.lineTo(-10*i,-12*i),t.lineTo(-4*i,0),t.lineTo(-10*i,12*i),t.closePath(),t.stroke(),t.fill(),t.restore(),t.font=ce(18*i,900),t.fillText("\u{1F443}",d-Math.cos(f)*26*i,_-Math.sin(f)*26*i)}}}drawControls(t,e,n,i){let r=e.st,a=e.R;t.globalAlpha=r.on?.9:.45,t.beginPath(),t.arc(r.bx,r.by,a,0,Math.PI*2),t.fillStyle="rgba(20,24,40,0.28)",t.fill(),t.lineWidth=3,t.strokeStyle="rgba(255,255,255,0.55)",t.stroke();let o=r.x-r.bx,c=r.y-r.by,l=Math.hypot(o,c),h=a*.75,u=l>h?h/l:1;t.beginPath(),t.arc(r.bx+o*u,r.by+c*u,a*.42,0,Math.PI*2),t.fillStyle="rgba(255,255,255,0.82)",t.fill(),t.font=ce(a*.34,900),t.textAlign="center",t.textBaseline="middle",t.fillText("\u{1F43E}",r.bx+o*u,r.by+c*u+1),t.globalAlpha=1;let m={jump:"#ff8a3c",sniff:"#5fbf6a",cute:"#ff7fae",roll:"#5aa8ff",scream:"#e8483c",zoom:"#ffd23f",pause:"rgba(20,24,40,0.5)"};e.zoomReady=n.zoom>=1&&n.shiba.zoomT<=0&&n.phase==="walk";let f=n.shiba.state!=="move"&&!n.shiba.air;for(let[_,p]of Object.entries(e.btn)){if(_==="zoom"&&!e.zoomReady)continue;let g=p.down||p.flash>0,v=g?.92:1,x=_==="scream"&&n.phase==="home"&&n.brakes<3||_==="zoom",M=p.r*v*(x?1+Math.sin(this.t*10)*.06:1);if(t.globalAlpha=_==="pause"?.9:f&&_!=="jump"?.55:.88,t.beginPath(),t.arc(p.x,p.y,M,0,Math.PI*2),t.fillStyle=m[_],t.fill(),t.lineWidth=3,t.strokeStyle=x?"#fff":"rgba(255,255,255,0.7)",t.stroke(),g&&(t.beginPath(),t.arc(p.x,p.y,M,0,Math.PI*2),t.fillStyle="rgba(255,255,255,0.3)",t.fill()),t.globalAlpha=1,t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",_==="pause"){t.fillRect(p.x-7,p.y-9,5,18),t.fillRect(p.x+2,p.y-9,5,18);continue}t.font=ce(M*(_==="jump"?.62:.66),900),t.fillText(Cu[_],p.x,p.y-M*.16),t.font=ce(Math.max(9,M*(_==="jump"?.3:.31)),900),Ce(t,Ru[_],p.x,p.y+M*.5,"#fff","rgba(20,24,40,0.6)",3)}let d=!n.winter&&n.nearDog&&n.nearDog();d&&!d.best&&d.state!=="sulk"&&(t.font=ce(13*i,800),t.textAlign="center",Ce(t,`Say hi to ${d.met?d.def.name:"this dog"}: try a trick!`,this.W/2,this.H-this.safe.b-12*i-(e.btn.jump.r*2+90*i)*(this.H>this.W?1:.3),"#fff","rgba(20,24,40,0.85)",4))}};var Pu={winter:{root:146.8,scale:[0,2,4,7,9,12,14,16],beat:.2,lead:"triangle",bass:"sine",bell:!0,mel:[4,-1,3,2,4,-1,5,-1,4,3,2,-1,1,-1,2,-1,4,-1,5,6,7,-1,6,5,4,-1,3,-1,2,-1,-1,-1],bl:[0,0,3,3,4,4,0,0]},summer:{root:174.6,scale:[0,2,4,5,7,9,11,12],beat:.17,lead:"square",bass:"triangle",bell:!1,mel:[0,2,4,-1,4,5,4,2,3,-1,3,4,2,-1,-1,-1,4,5,7,-1,7,5,4,2,3,2,1,-1,0,-1,-1,-1],bl:[0,0,3,3,4,4,0,4]},title:{root:164.8,scale:[0,2,4,7,9,12,14,16],beat:.22,lead:"triangle",bass:"sine",bell:!0,mel:[2,-1,4,-1,5,4,2,-1,1,-1,2,-1,0,-1,-1,-1,2,-1,4,-1,6,5,4,-1,5,-1,4,-1,2,-1,-1,-1],bl:[0,0,5,5,3,3,4,4]}},ln=(s,t)=>s*Math.pow(2,t/12),Da=class{constructor(){this.ac=null,this.sfx=.8,this.musicVol=.5,this.cool={},this.song="title",this.fast=!1,this.step=0,this.nextBeat=0,this.on=!0}kick(){try{let t=this.ac,e=t.createBufferSource();e.buffer=t.createBuffer(1,1,22050),e.connect(t.destination),e.start(0),t.state!=="running"&&t.resume()}catch{}}unlock(){if(this.ac){if(this.ac.state!=="running"){try{this.ac.resume()}catch{}this.kick()}return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.ac=new t;this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=4,this.comp.connect(e.destination),this.out=e.createGain(),this.out.gain.value=this.sfx,this.out.connect(this.comp),this.mus=e.createGain(),this.mus.gain.value=this.musicVol*.45,this.mus.connect(this.comp);let n=e.sampleRate,i=e.createBuffer(1,n,n),r=i.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;this.noise=i,this.nextBeat=e.currentTime+.15,this.kick()}catch{this.ac=null}}setVolumes(t,e){this.sfx=t,this.musicVol=e,this.out&&(this.out.gain.value=t),this.mus&&(this.mus.gain.value=e*.45)}pause(){this.ac&&this.ac.state==="running"&&this.ac.suspend()}resume(){this.ac&&this.ac.state==="suspended"&&this.ac.resume()}setSong(t){t!==this.song&&(this.song=t,this.step=0)}ok(t,e){if(!this.ac)return!1;let n=this.ac.currentTime;return(this.cool[t]||0)>n?!1:(this.cool[t]=n+e,!0)}tone(t,e,n,i,r=.3,a=0,o){if(!this.ac)return;let c=this.ac.currentTime+Math.max(0,a),l=this.ac.createOscillator(),h=this.ac.createGain();l.type=t,l.frequency.setValueAtTime(e,c),l.frequency.exponentialRampToValueAtTime(Math.max(20,n),c+i),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),c+Math.min(.012,i*.2)),h.gain.exponentialRampToValueAtTime(1e-4,c+i),l.connect(h),h.connect(o||this.out),l.start(c),l.stop(c+i+.03)}hiss(t,e,n=2e3,i="bandpass",r=0,a,o=1.2){if(!this.ac)return;let c=this.ac.currentTime+Math.max(0,r),l=this.ac.createBufferSource(),h=this.ac.createBiquadFilter(),u=this.ac.createGain();l.buffer=this.noise,h.type=i,h.frequency.value=n,h.Q.value=o,u.gain.setValueAtTime(e,c),u.gain.exponentialRampToValueAtTime(1e-4,c+t),l.connect(h),h.connect(u),u.connect(a||this.out),l.start(c,Math.random()*.5),l.stop(c+t+.03)}scream(t=1,e=1){if(!this.ac)return;let n=this.ac,i=n.currentTime,r=n.createOscillator(),a=n.createOscillator(),o=n.createGain();r.type="sawtooth";let c=560*e;r.frequency.setValueAtTime(c*.7,i),r.frequency.exponentialRampToValueAtTime(c*1.15,i+t*.25),r.frequency.exponentialRampToValueAtTime(c,i+t*.7),r.frequency.exponentialRampToValueAtTime(c*.6,i+t),a.frequency.value=11,o.gain.value=c*.06,a.connect(o),o.connect(r.frequency);let l=n.createGain();l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(.32,i+.05),l.gain.setValueAtTime(.32,i+t*.75),l.gain.exponentialRampToValueAtTime(1e-4,i+t);for(let[h,u,m]of[[900,6,1],[1500,8,.7],[2800,10,.35]]){let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=h,f.Q.value=u;let d=n.createGain();d.gain.value=m,r.connect(f),f.connect(d),d.connect(l)}l.connect(this.out),r.start(i),a.start(i),r.stop(i+t+.05),a.stop(i+t+.05)}crunch(t=.25){for(let e=0;e<3;e++)this.hiss(.05+Math.random()*.04,t*(.6+Math.random()*.5),1800+Math.random()*2200,"bandpass",e*.03,void 0,.8)}event(t){if(!(!this.ac||this.sfx<=0))switch(t.type){case"jump":this.ok("jump",.06)&&(this.tone("sine",300,620,.12,.18),t.snow&&this.crunch(.12));break;case"land":t.snow?(this.crunch(t.dive?.4:.22),t.dive&&this.tone("sine",220,90,.25,.25)):t.ice?this.tone("triangle",1400,2200,.15,.08):this.hiss(.06,.1,900);break;case"score":if(this.ok("score",.05)){let e=Math.min(t.combo||1,14);this.tone("triangle",520*Math.pow(2,e/12),700*Math.pow(2,e/12),.1,.12),t.big&&this.tone("sine",1046,1568,.18,.12,.06)}break;case"roll":t.snow?this.crunch(.2):this.hiss(.25,.08,700);break;case"pancake":this.tone("sine",240,120,.3,.2);break;case"cute":this.tone("sine",900,1300,.12,.14),this.tone("sine",1300,1e3,.1,.1,.1);break;case"photo":this.ok("photo",.08)&&(this.hiss(.03,.3,5e3,"highpass"),this.hiss(.05,.2,3e3,"bandpass",.06));break;case"sniff":for(let e=0;e<4;e++)this.hiss(.06,.12,2500,"bandpass",e*.09,void 0,3);break;case"dig":for(let e=0;e<6;e++)this.crunch(.14);break;case"found":[0,4,7,12].forEach((e,n)=>this.tone("triangle",ln(784,e),ln(784,e),.15,.15,n*.07));break;case"scream":this.scream(1);break;case"brake":this.scream(1.4,1.15);break;case"bell":this.ok("bell",.3)&&(this.tone("sine",2637,2600,.3,.12),this.tone("sine",2637,2600,.3,.12,.14),t.hit&&this.hiss(.15,.3,600));break;case"heart":this.tone("sine",660,990,.14,.15);break;case"bestPal":[0,4,7,12,16].forEach((e,n)=>this.tone("triangle",ln(523,e),ln(523,e),.2,.15,n*.08));break;case"meh":this.tone("triangle",330,250,.25,.1);break;case"sulk":this.tone("sine",300,180,.5,.12);break;case"howl":this.tone("sawtooth",300,520,.9,.06);break;case"dogNotice":this.ok("bark",.4)&&(this.hiss(.07,.18,900,"bandpass",0,void 0,2),this.tone("square",420,300,.08,.06));break;case"smoosh":this.crunch(.5),this.tone("sine",180,60,.4,.3);break;case"splat":this.ok("splat",.05)&&this.crunch(t.hit?.35:.15);break;case"throw":this.hiss(.15,.1,1200);break;case"catch":case"frisbeeCatch":this.tone("square",660,1320,.12,.08),this.tone("triangle",990,1980,.15,.1,.06);break;case"shake":for(let e=0;e<8;e++)this.hiss(.05,.12,3e3,"bandpass",e*.07);break;case"flap":if(this.ok("flap",.15))for(let e=0;e<5;e++)this.hiss(.03,.1,1500,"bandpass",e*.05);break;case"squeak":this.ok("squeak",.3)&&this.tone("sine",2200,3200,.08,.08);break;case"zoomies":[0,3,7,10,12,15].forEach((e,n)=>this.tone("square",ln(392,e),ln(392,e),.07,.07,n*.04));break;case"loop":this.tone("sine",400,1600,.4,.15);break;case"bump":this.ok("bump",.3)&&this.tone("sine",160,80,.15,.2);break;case"homeTime":this.tone("sine",880,880,.2,.12),this.tone("sine",660,660,.3,.12,.22);break;case"pickup":this.tone("sine",400,300,.4,.12);break;case"comboBreak":this.tone("triangle",400,200,.2,.12);break;case"wet":this.hiss(.2,.12,4e3,"highpass");break;case"frisbeeThrow":this.hiss(.3,.08,1500);break}}click(){this.tone("triangle",900,1200,.05,.1)}tick(){if(!this.ac||this.ac.state!=="running"||this.musicVol<=0)return;let t=Pu[this.song]||Pu.title,e=t.beat*(this.fast?.6:1),n=this.ac;for(this.nextBeat<n.currentTime-.3&&(this.nextBeat=n.currentTime+.05);this.nextBeat<n.currentTime+.25;){let i=this.nextBeat,r=this.step%t.mel.length,a=t.mel[r],o=i-n.currentTime;if(a>=0&&this.tone(t.lead,ln(t.root*2,t.scale[a]),ln(t.root*2,t.scale[a]),e*1.6,.08,o,this.mus),r%4===0){let c=t.bl[r/4%t.bl.length];this.tone(t.bass,ln(t.root/2,t.scale[c]),ln(t.root/2,t.scale[c]),e*3.5,.16,o,this.mus)}if(r%4===2){let c=ln(t.root,t.scale[(t.bl[(r>>2)%t.bl.length]+2)%t.scale.length]);this.tone(t.bass,c,c,e*1.2,.06,o,this.mus)}t.bell&&r%8===4&&this.tone("sine",ln(t.root*8,t.scale[(r>>3)%5]),ln(t.root*8,t.scale[(r>>3)%5]),.5,.025,o,this.mus),this.fast&&r%2===0&&this.hiss(.04,.05,6e3,"highpass",o,this.mus),this.nextBeat+=e,this.step++}}};var Ua=typeof window<"u"&&!!window.ShibarkNative,Lu="shibark.save.v1",Iu="shibark.settings.v1";function zu(s){try{return Ua?window.ShibarkNative.load(s):window.localStorage.getItem(s)}catch{return null}}function Du(s,t){try{Ua?window.ShibarkNative.save(s,t):window.localStorage.setItem(s,t)}catch{}}var Nx={quality:"medium",sfx:.8,music:.5,vibrate:!0,walkLen:"normal",stickSize:"medium",swap:!1,zoom:"normal",shake:!0};function Na(){return{v:1,name:"Mochi",coat:"red",acc:{neck:"collar"},treats:0,best:{winter:0,summer:0},pals:{},missions:{},walks:{winter:0,summer:0},found:{},seenHelp:!1,fact:0}}function Nu(){let s=zu(Lu);if(!s)return Na();try{let t=JSON.parse(s);if(!t||t.v!==1)return Na();let e=Na();for(let n of Object.keys(e))t[n]===void 0&&(t[n]=e[n]);return["red","dirty","bt"].includes(t.coat)||(t.coat="red"),t}catch{return Na()}}function hr(s){Du(Lu,JSON.stringify(s))}function Uu(){let s=zu(Iu),t=Object.assign({},Nx);if(s)try{Object.assign(t,JSON.parse(s))}catch{}return t}function Ou(s){Du(Iu,JSON.stringify(s))}var Xc=(s,t)=>s.treats>=t.cost;function ku(s){return ii.filter(t=>t.cost>s.treats).sort((t,e)=>t.cost-e.cost)[0]||null}function Oa(s,t){return zs.filter(e=>e.mode===t&&!s.missions[e.id]).slice(0,3)}function Fu(s,t){let e=s.treats,n=[];for(let o of Oa(s,t.mode))(o.stat==="score"?t.score:o.stat==="maxCombo"?t.maxCombo:(t.stats[o.stat]||0)+(t.foundKinds&&t.foundKinds[o.stat]?t.foundKinds[o.stat]:0))>=o.goal&&(s.missions[o.id]=1,n.push(o));let i=n.reduce((o,c)=>o+c.reward,0);s.treats+=t.treats+i;let r=t.score>(s.best[t.mode]||0);r&&(s.best[t.mode]=t.score),s.walks[t.mode]=(s.walks[t.mode]||0)+1;for(let o of t.newPals){let c=s.pals[o.id]||(s.pals[o.id]={});o.met&&(c.met=!0),o.best&&(c.best=!0)}for(let o of t.found)s.found[o]=(s.found[o]||0)+1;let a=ii.filter(o=>o.cost>e&&o.cost<=s.treats);return s.fact=(s.fact||0)+1,hr(s),{done:n,bonus:i,unlocks:a,newBest:r}}var Ba=s=>document.querySelector(s),Ge=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ux=Ba("#scene"),Hu=Ba("#hud"),Cs=Ba("#ui"),Ft=Nu(),Pe=Uu(),Ls;try{Ls=Eu(Ux,Pe)}catch(s){throw Cs.className="menu",Cs.innerHTML='<div class="page"><h2>\u{1F415} Shibark needs 3D graphics</h2><p>This browser could not start 3D graphics (WebGL). Try opening the link in Chrome or Safari, and check that hardware acceleration is turned on.</p></div>',s}var ve=new Ia(Hu),be=new za(Hu),Le=new Da;Le.setVolumes(Pe.sfx,Pe.music);var ti=s=>{if(Pe.vibrate)try{Ua&&window.ShibarkNative.vibrate?window.ShibarkNative.vibrate(s):navigator.vibrate&&navigator.vibrate(s)}catch{}};ve.vib=s=>ti(s);var Qt="title",ee=null,we=null,Rn=null,Xi=!1,Jc="winter",qc=null,gn=1,xn=1,Bu=1,An=0,Fa=0,Vu=[],Yc=new Set;function Ox(){let s=document.createElement("div");s.style.cssText="position:fixed;left:0;top:0;width:0;height:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);visibility:hidden",document.body.appendChild(s);let t=getComputedStyle(s),e={t:parseFloat(t.paddingTop)||0,r:parseFloat(t.paddingRight)||0,b:parseFloat(t.paddingBottom)||0,l:parseFloat(t.paddingLeft)||0};return s.remove(),{t:Math.max(8,e.t),r:Math.max(6,e.r),b:Math.max(8,e.b),l:Math.max(6,e.l)}}function Kc(){gn=window.innerWidth,xn=window.innerHeight,Bu=Math.min(window.devicePixelRatio||1,2),Ls.resize(gn,xn),be.resize(gn,xn,Bu),be.safe=Ox(),ve.layout(gn,xn,Pe,be.safe),we&&we.resize(gn,xn),Rn&&Rn.resize(gn,xn)}window.addEventListener("resize",Kc);function fr(){return{coat:Ft.coat,acc:Ft.acc}}function jc(){we&&(we.dispose(),we=null),Rn&&(Rn=null)}function Gu(){jc(),ee=new Ns(Jc,{attract:!0,walkLen:0,seed:7}),ee.bot={tx:ee.shiba.x,tz:ee.shiba.z-10,t:0},we=new cr(Ls,ee,Pe,fr()),we.resize(gn,xn),Le.setSong("title")}function kx(s){let t=ee,e=t.bot,n=t.shiba;if(e.t-=s,e.t<=0||Math.hypot(e.tx-n.x,e.tz-n.z)<2){e.t=4+Math.random()*4;let c=Math.random()*Math.PI*2,l=6+Math.random()*10;e.tx=Math.max(-50,Math.min(50,n.x+Math.cos(c)*l)),e.tz=Math.max(-50,Math.min(60,n.z+Math.sin(c)*l))}let i=e.tx-n.x,r=e.tz-n.z,a=Math.hypot(i,r)||1,o=Math.random();return{mx:i/a*.8,mz:r/a*.8,jump:o<.012,roll:o>.996,cute:o>.992&&o<=.996}}function Cn(s,t=""){Cs.innerHTML=s,Cs.className=t,Cs.scrollTop=0}function Se(s,t,e=""){return`<button data-go="${s}" class="${e}">${t}</button>`}Cs.addEventListener("click",s=>{let t=s.target.closest("[data-go]");if(!t)return;Le.unlock(),Le.click(),ti(8);let e=t.dataset.go,n=t.dataset.arg;$c[e]&&$c[e](n,t)});var $c={title:()=>Ps(),winter:()=>ur("winter"),summer:()=>ur("summer"),dress:()=>ka(),pals:()=>Wu(),missions:()=>Xu(),help:()=>qu(),settings:()=>Zc(Qt==="pause"?"pause":"title"),back:s=>s==="pause"?dr():Ps(),resume:()=>$u(),endwalk:()=>{Yu(),ee.goHome(),Xi=!1,Qt="play",ve.active=!0},quit:()=>{Xi=!1,ve.active=!1,ve.reset(),Ps()},again:()=>ur(qc.mode),other:()=>ur(qc.mode==="winter"?"summer":"winter"),coat:s=>{Ft.coat=s,hr(Ft),Rn.setLook(fr()),ka(!0)},acc:s=>{let t=ii.find(e=>e.id===s);if(t){if(!Xc(Ft,t)){Fx(`Unlocks at ${t.cost} treats`);return}Ft.acc[t.slot]=Ft.acc[t.slot]===t.id?null:t.id,hr(Ft),Rn.setLook(fr()),ka(!0)}},set:(s,t)=>{let[e,n]=s.split(":");Pe[e]=n==="true"?!0:n==="false"?!1:isNaN(+n)?n:+n,Ou(Pe),Bx(e),Zc(t.dataset.back)}};function Fx(s){let t=document.createElement("div");t.className="flash",t.textContent=s,document.body.appendChild(t),setTimeout(()=>t.remove(),1600)}function Bx(s){Le.setVolumes(Pe.sfx,Pe.music),s==="quality"&&(Ls.setQuality(Pe),we&&Qt==="title"&&Gu()),s==="zoom"&&we&&(we.zoomMul={close:.75,normal:1,far:1.35}[Pe.zoom]||1,we.resize(gn,xn)),ve.layout(gn,xn,Pe,be.safe)}function Ps(){Qt="title",Xi=!1,ve.active=!1,be.clear(),(!we||!ee||!ee.attract)&&Gu();let s=ku(Ft);Cn(`<div class="title">
    <div class="logo"><span>SHIBARK</span><small>a very good park simulator</small></div>
    <div class="who">${Ge(Ft.name)} the ${Bn[Ft.coat].name} Shiba \xB7 \u{1F9B4} ${Ft.treats} treats</div>
    <div class="col">
      ${Se("winter","\u2744\uFE0F Snow Day walk","big winter")}
      ${Se("summer","\u2600\uFE0F Summer walk","big summer")}
      <div class="row">${Se("dress","\u{1F380} Dress Up")}${Se("pals","\u{1F415} Pals")}</div>
      <div class="row">${Se("missions","\u2B50 Missions")}${Se("help","\u2753 How to Play")}</div>
      ${Se("settings","\u2699\uFE0F Settings","small")}
    </div>
    <div class="foot">Best: \u2744\uFE0F ${Ft.best.winter.toLocaleString("en-US")} \xB7 \u2600\uFE0F ${Ft.best.summer.toLocaleString("en-US")}${s?` \xB7 next unlock: ${Ge(s.name)} at ${s.cost} \u{1F9B4}`:""}</div>
  </div>`,"menu")}function ka(s){Qt="dress",ve.active=!1,be.clear(),(!Rn||!s)&&(jc(),Rn=new La(Ls,fr(),Jc),Rn.resize(gn,xn));let t=hl.map(r=>{let a=Bn[r],o="#"+a.base.toString(16).padStart(6,"0"),c="#"+a.white.toString(16).padStart(6,"0");return`<button data-go="coat" data-arg="${r}" class="coat ${Ft.coat===r?"on":""}"><i style="background:linear-gradient(135deg, ${o} 58%, ${c} 58%)"></i><b>${a.name}</b></button>`}).join(""),e={neck:"Neck",head:"Head",face:"Face",back:"Back",feet:"Paws"},n=ul.map(r=>`<div class="slot"><h4>${e[r]}</h4><div class="chips">${ii.filter(a=>a.slot===r).map(a=>{let o=Xc(Ft,a),c=Ft.acc[r]===a.id;return`<button data-go="acc" data-arg="${a.id}" class="chip ${c?"on":""} ${o?"":"locked"}">${o?"":"\u{1F512} "}${Ge(a.name)}${o?"":` <em>${a.cost}\u{1F9B4}</em>`}</button>`}).join("")}</div></div>`).join("");Cn(`<div class="dress">
    <div class="panel">
      <div class="namebar"><label>Name <input id="nm" maxlength="12" value="${Ge(Ft.name)}" autocomplete="off"></label><span>\u{1F9B4} ${Ft.treats}</span></div>
      <p class="desc">${Ge(Bn[Ft.coat].desc)}</p>
      <div class="coats">${t}</div>
      <h3>Outfit <small>tap again to take off \xB7 treats from walks unlock more</small></h3>
      ${n}
      ${Se("title","\u2713 Done","big")}
    </div></div>`,"menu dressui");let i=Ba("#nm");i.addEventListener("change",()=>{Ft.name=i.value.trim().slice(0,12)||"Mochi",hr(Ft)}),i.addEventListener("keydown",r=>{r.key==="Enter"&&i.blur(),r.stopPropagation()})}function Wu(){Qt="pals";let s=si.filter(n=>Ft.pals[n.id]&&Ft.pals[n.id].met).length,t=si.filter(n=>Ft.pals[n.id]&&Ft.pals[n.id].best).length,e=si.map(n=>{let i=Ft.pals[n.id]||{},r=i.best?n.likes.map(a=>`${yr[a]} ${Mr[a]}`).join(" \u2192 "):i.met?n.likes.map(()=>"\u2754").join(" \u2192 "):"";return`<div class="pal ${i.best?"best":i.met?"met":""}"><div><b>${i.met?Ge(n.name):"???"}</b> <small>${Ge(n.breed)}</small> ${i.best?'<span class="tag">\u{1F49B} Best Pal</span>':i.met?'<span class="tag g">Met</span>':""}</div>
      <p>${i.met?Ge(n.note):"Not met yet. Find this dog on a summer walk."}</p>${r?`<p class="likes">Hello: ${r}</p>`:""}</div>`}).join("");Cn(`<div class="page"><h2>\u{1F415} Park Pals</h2><p class="sub">Met ${s} of ${si.length} \xB7 Best pals with ${t}</p>
    <p class="tip">Every dog wants a hello in its own order: a sniff, a cute play bow, a roll, a jump, or even a scream. Get it right and hearts fill up. Get it wrong and the dog shows you what it wanted first.</p>
    ${e}${Se("title","\u2190 Back","big")}</div>`,"menu")}function Xu(){Qt="missions";let s=(t,e)=>{let n=Oa(Ft,t),i=zs.filter(a=>a.mode===t&&Ft.missions[a.id]).length,r=zs.filter(a=>a.mode===t).length;return`<h3>${e} <small>${i} of ${r} done</small></h3>${n.length?n.map(a=>`<div class="mis"><span>${Ge(a.text)}</span><em>+${a.reward}\u{1F9B4}</em></div>`).join(""):'<p class="sub">All done. What a pup.</p>'}`};Cn(`<div class="page"><h2>\u2B50 Missions</h2><p class="sub">Finish them during a walk for bonus treats. New ones show up as you go.</p>
    ${s("winter","\u2744\uFE0F Snow Day")}${s("summer","\u2600\uFE0F Summer")}
    <h3>Treasure found <small>dug up on snow days</small></h3><div class="mis">${Yi.map(t=>`<span>${t.icon||""} ${Ge(t.name)} \xD7${Ft.found[t.id]||0}</span>`).join("<br>")}</div>
    ${Se("title","\u2190 Back","big")}</div>`,"menu")}function qu(){Qt="help",Cn(`<div class="page help"><h2>\u2753 How to Play</h2>
  <p>Take your Shiba for a walk in the park and be as cute and chaotic as possible before your human says it's time to go home.</p>
  <h3>Controls</h3>
  <p><b>Left thumb:</b> drag anywhere on the left side to run. The stick appears where you touch.</p>
  <p><b>JUMP:</b> hop. Tap JUMP again in the air to <b>pounce</b> nose first.</p>
  <p><b>SNIFF</b> \u{1F443}, <b>CUTE</b> \u{1F97A} (head tilt or play bow), <b>ROLL</b> \u{1F300} and <b>SCREAM</b> \u{1F631} are your tricks.</p>
  <p><b>ZOOMIES</b> \u{1F4A8} shows up when the meter under the clock is full. Run in circles during zoomies for a Zoomie Loop.</p>
  <p>Keyboard: WASD or arrows, Space jump, E sniff, Q cute, R roll, F scream, Z zoomies, Esc pause. Controllers work too.</p>
  <h3>\u2744\uFE0F Snow Day</h3>
  <p>Hop through deep snow for <b>Snow Boings</b> (keep hopping as you land to chain them). Pounce for a <b>Snoot Dive</b>. Roll for a <b>Snow Wiggle</b>. Untouched snow is worth 1.5x, so keep finding fresh spots.</p>
  <p>SNIFF to smell buried treasure, follow the arrow, then SNIFF on the spot to dig. Watch for kids throwing snowballs: catch one in the air for big points. Zoom through snowmen. Glide on the frozen pond.</p>
  <h3>\u2600\uFE0F Summer</h3>
  <p>Meet the park dogs. Each one wants a hello in its own order. Fill their hearts to become <b>Best Pals</b>, then play chase. Tree a squirrel, scatter pigeons, run through sprinklers, then do a Big Shake next to people. Catch the frisbee on the east lawn.</p>
  <h3>Points</h3>
  <p>Tricks in a row build a <b>combo</b>. People who stop to watch add a bonus, and CUTE in front of them gets you photographed. The same trick over and over is worth less, so mix it up. Watch out for bikes on the bike path.</p>
  <h3>Home time</h3>
  <p>When the clock runs out your human heads home. Hit SCREAM to plant your feet and do the <b>Shiba Brake</b>: 20 more seconds, up to 3 times.</p>
  ${Se("title","\u2190 Back","big")}</div>`,"menu")}function Zc(s="title"){Qt!=="pause"&&(Qt="settings");let t=(e,n,i)=>`<div class="set"><span>${n}</span><div class="seg">${i.map(([r,a])=>`<button data-go="set" data-arg="${e}:${r}" data-back="${s}" class="${String(Pe[e])===String(r)?"on":""}">${a}</button>`).join("")}</div></div>`;Cn(`<div class="page"><h2>\u2699\uFE0F Settings</h2>
    ${t("walkLen","Walk length",[["short","2 min"],["normal","3 min"],["long","5 min"],["endless","Endless"]])}
    ${t("quality","Graphics",[["low","Low"],["medium","Medium"],["high","High"]])}
    ${t("zoom","Camera",[["close","Close"],["normal","Normal"],["far","Far"]])}
    ${t("music","Music",[[0,"Off"],[.3,"Low"],[.5,"Mid"],[.8,"High"]])}
    ${t("sfx","Sounds",[[0,"Off"],[.4,"Low"],[.8,"Mid"],[1,"High"]])}
    ${t("vibrate","Vibration",[[!0,"On"],[!1,"Off"]])}
    ${t("shake","Screen shake",[[!0,"On"],[!1,"Off"]])}
    ${t("stickSize","Stick size",[["small","Small"],["medium","Medium"],["large","Large"]])}
    ${t("swap","Stick side",[[!1,"Left"],[!0,"Right"]])}
    ${Se("back","\u2190 Back","big").replace('data-go="back"',`data-go="back" data-arg="${s}"`)}</div>`,"menu")}function ur(s){Le.unlock(),Jc=s,Cn(`<div class="loading"><div class="spin">\u{1F415}</div><p>Leashing up${s==="winter"?" for snow":""}...</p><p class="fact">${Ge($i[(Ft.fact||0)%$i.length])}</p></div>`,"menu"),setTimeout(()=>{jc(),ee=new Ns(s,{walkLen:$a[Pe.walkLen]!=null?$a[Pe.walkLen]:180,pals:Ft.pals}),we=new cr(Ls,ee,Pe,fr()),we.resize(gn,xn),Vu=Oa(Ft,s),Yc=new Set,Qt="play",Xi=!1,Cn("",""),ve.reset(),ve.active=!0,ve.layout(gn,xn,Pe,be.safe),Le.setSong(s),be.toasts=[],be.shownScore=0,be.toast(s==="winter"?`Snow day! Go be cute, ${Ft.name}!`:`Summer walk! Go meet some dogs, ${Ft.name}!`,"#ffe9a0",3),An=0},60)}function dr(){Qt="pause",Xi=!0,ve.active=!1,ve.reset(),Le.pause(),Cn(`<div class="pause"><h2>Paused</h2>${Se("resume","\u25B6 Keep walking","big")}${Se("endwalk","\u{1F3E0} Head home now")}${Se("settings","\u2699\uFE0F Settings")}${Se("quit","\u2715 Quit to title","small")}</div>`,"menu dim")}function Yu(){Cn("","")}function $u(){!ee||ee.attract||(Yu(),Qt="play",Xi=!1,ve.active=!0,Le.resume(),Fa=performance.now())}ve.onPause=()=>{Qt==="play"&&dr()};function Hx(s){for(let t of s)switch(Le.event(t),t.type){case"met":be.toast(`Met ${t.name}!`,"#ffffff");break;case"bestPal":be.toast(`Best pals with ${t.name}! \u{1F49B}`,"#ffe680",3),ti(40);break;case"found":be.toast(`Dug up: ${t.name}!`,"#ffe680"),ti(30);break;case"zoomies":ti(30),Le.fast=!0;break;case"zoomEnd":Le.fast=!1;break;case"scream":case"brake":ti(60);break;case"land":t.dive&&ti(25);break;case"bell":t.hit&&(ti(80),be.toast("Watch the bikes!","#ffb3a8",1.6));break;case"comboEnd":t.combo>=6&&be.toast(`${t.combo} trick combo!`,"#9ff0ff",1.6);break;case"homeTime":ti(40);break;case"sulk":be.toast(`${t.name} needs a minute.`,"#cfd6e6",2);break;case"met_none":break}for(let t of Vu){if(Yc.has(t.id))continue;(t.stat==="score"?ee.score:t.stat==="maxCombo"?ee.maxCombo:ee.stats[t.stat]||0)>=t.goal&&(Yc.add(t.id),be.toast(`\u2B50 Mission: ${t.text}`,"#ffd23f",2.8),Le.event({type:"found"}))}}function Vx(){ve.active=!1,ve.reset(),Le.fast=!1;let s=ee.results(),t=Fu(Ft,s);qc=s;let e=fl(s.score),n={boing:"Snow Boings",dive:"Snoot Dives",wiggle:"Rolls",photo:"Photos",dig:"Treasures dug",catch:"Snowball catches",smoosh:"Snowmen smooshed",glide:"Ice glides",loop:"Zoomie Loops",zoomies:"Zoomies",pancake:"Pancakes",bestPal:"New best pals",pal:"Good hellos",treed:"Squirrels treed",pigeon:"Pigeons scattered",sprinkler:"Sprinkler runs",shake:"Big Shakes",frisbee:"Frisbee catches",chase:"Games of chase",brake:"Shiba Brakes"},i=Object.entries(s.stats).filter(([a,o])=>n[a]&&o>0).sort((a,o)=>o[1]-a[1]).slice(0,5),r=$i[(Ft.fact-1+$i.length)%$i.length];be.clear(),Cn(`<div class="page results"><h2>${s.mode==="winter"?"\u2744\uFE0F Snow Day":"\u2600\uFE0F Summer walk"} done!</h2>
    <div class="score">${s.score.toLocaleString("en-US")}</div><div class="rank">${Ge(Ft.name)} is a <b>${Ge(e)}</b>${t.newBest?' \xB7 <span class="nb">New best!</span>':""}</div>
    <div class="grid"><div><b>${s.maxCombo}</b><small>best combo</small></div><div><b>+${s.treats+t.bonus}</b><small>treats \u{1F9B4}</small></div><div><b>${s.brakes}</b><small>Shiba Brakes</small></div></div>
    ${i.length?`<div class="stats">${i.map(([a,o])=>`<div><span>${n[a]}</span><b>${o}</b></div>`).join("")}</div>`:""}
    ${t.done.length?`<h3>\u2B50 Missions done</h3>${t.done.map(a=>`<div class="mis"><span>${Ge(a.text)}</span><em>+${a.reward}\u{1F9B4}</em></div>`).join("")}`:""}
    ${t.unlocks.length?`<h3>\u{1F380} Unlocked</h3><p class="sub">${t.unlocks.map(a=>Ge(a.name)).join(", ")}. Try it on in Dress Up!</p>`:""}
    ${s.newPals.filter(a=>a.best).length?`<p class="sub">\u{1F49B} New best pals: ${s.newPals.filter(a=>a.best).map(a=>Ge(si.find(o=>o.id===a.id).name)).join(", ")}</p>`:""}
    <p class="fact">\u{1F43E} Shiba fact: ${Ge(r)}</p>
    ${Se("again","\u21BB Walk again","big")}<div class="row">${Se("other",s.mode==="winter"?"\u2600\uFE0F Summer walk":"\u2744\uFE0F Snow Day")}${Se("dress","\u{1F380} Dress Up")}</div>${Se("title","Home","small")}</div>`,"menu dim"),Qt="results"}var On=1/60;function Zu(s){requestAnimationFrame(Zu);let t=(s-Fa)/1e3;if(Fa=s,t>0||(t=On),t=Math.min(t,.1),Le.tick(),ve.tick(t),Qt==="dress"&&Rn){Rn.frame(t);return}if(!(!we||!ee)){if(Qt==="play"&&!Xi){An+=t;let e=0;for(;An>=On&&e<5;)ee.step(On,ve.read()),An-=On,e++;An>On&&(An=0);let n=ee.events;ee.events=[],Hx(n),we.frame(t,n),be.draw(t,ee,we,ve),ee.over&&Vx();return}if(ee.attract){An+=t;let e=0;for(;An>=On&&e<5;)ee.step(On,kx(On)),An-=On,e++;An>On&&(An=0);let n=ee.events;ee.events=[],we.frame(t,n);return}we.frame(0,[])}}window.__shibarkNativePause=()=>{Le.pause(),Qt==="play"&&dr()};window.__shibarkNativeResume=()=>{Qt!=="pause"&&Le.resume()};window.__shibarkBack=()=>Qt==="play"?(dr(),!0):Qt==="pause"?($u(),!0):Qt==="title"?!1:Qt==="settings"||Qt==="dress"||Qt==="pals"||Qt==="missions"||Qt==="help"||Qt==="results"?(Ps(),!0):!1;document.addEventListener("visibilitychange",()=>{document.hidden&&window.__shibarkNativePause()});document.addEventListener("pointerdown",()=>Le.unlock(),{capture:!0});for(let s of["touchend","click","keydown"])document.addEventListener(s,()=>Le.unlock(),{capture:!0,passive:!0});window.addEventListener("orientationchange",()=>setTimeout(Kc,250));window.__shibark={get game(){return ee},get view(){return we},get screen(){return Qt},input:ve,hud:be,save:Ft,S:Pe,startWalk:ur,toTitle:Ps,toDress:ka,toPals:Wu,toMissions:Xu,toHelp:qu,toSettings:Zc,showPause:dr,actions:$c};Kc();Ps();Fa=performance.now();requestAnimationFrame(Zu);})();
