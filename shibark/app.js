(()=>{var wn=Math.round(280),Et={GRASS:0,WALK:1,BIKE:2,PED:3,PLAZA:4,POND:5,ROAD:6,DRIVE:7,BLDG:8,LOT:9},ye={x:-6,z:0,r:9},ne={x:28,z:38,rx:12,rz:8},de={x0:-46,x1:-16,z0:-46,z1:-18,gates:[[-31,-18],[-16,-32]]},df={x:-6,z:69};function Sn(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function pf(s,t,e,n,i){let r=[],o=[[e-i,t+i,-Math.PI/2],[e-i,n-i,0],[s+i,n-i,Math.PI/2],[s+i,t+i,Math.PI]];for(let[l,c,h]of o)for(let u=0;u<=6;u++){let p=h+u/6*Math.PI/2;r.push([l+Math.cos(p)*i,c+Math.sin(p)*i])}return r}function mf(s,t,e,n,i=28){let r=[];for(let a=0;a<i;a++){let o=a/i*Math.PI*2;r.push([s+Math.cos(o)*e,t+Math.sin(o)*n])}return r}var _n=[{id:"loop",type:Et.WALK,w:3.2,closed:!0,pts:pf(-50,-50,50,50,14),name:"walking loop"},{id:"bike",type:Et.BIKE,w:3.6,pts:[[-72,24],[-50,23],[-30,22],[-6,20],[14,16],[32,10],[50,3],[72,-4]],name:"bike path"},{id:"prom",type:Et.PED,w:5.2,pts:[[-6,-72],[-6,-9],[-6,9],[-6,72]],name:"promenade"},{id:"sw",type:Et.WALK,w:2.4,pts:[[-12,6],[-24,18],[-34,30],[-41,41]],name:"side path"},{id:"ne",type:Et.WALK,w:2.4,pts:[[0,-6],[14,-18],[28,-30],[41,-41]],name:"side path"},{id:"pond",type:Et.WALK,w:2.2,closed:!0,pts:mf(ne.x,ne.z,ne.rx+4.2,ne.rz+4.2),name:"pond path"},{id:"meadow",type:Et.WALK,w:2.2,pts:[[-31,-18],[-31,-12],[-24,-6],[-15,-3]],name:"meadow path"}];for(let s of _n){let t=s.closed?[...s.pts,s.pts[0]]:s.pts;s.seg=[];let e=0;for(let n=0;n<t.length-1;n++){let[i,r]=t[n],[a,o]=t[n+1],l=Math.hypot(a-i,o-r);s.seg.push({ax:i,az:r,bx:a,bz:o,l,s:e}),e+=l}s.len=e}function ks(s,t){t=s.closed?(t%s.len+s.len)%s.len:Math.max(0,Math.min(s.len,t));for(let n of s.seg)if(t<=n.s+n.l){let i=n.l?(t-n.s)/n.l:0;return{x:n.ax+(n.bx-n.ax)*i,z:n.az+(n.bz-n.az)*i,dx:(n.bx-n.ax)/(n.l||1),dz:(n.bz-n.az)/(n.l||1)}}let e=s.seg[s.seg.length-1];return{x:e.bx,z:e.bz,dx:(e.bx-e.ax)/e.l,dz:(e.bz-e.az)/e.l}}function gf(s,t,e){let n=e.bx-e.ax,i=e.bz-e.az,r=n*n+i*i,a=r?((s-e.ax)*n+(t-e.az)*i)/r:0;return a=Math.max(0,Math.min(1,a)),Math.hypot(s-(e.ax+n*a),t-(e.az+i*a))}var Ns=new Uint8Array(wn*wn),Us=new Float32Array(wn*wn);(function(){for(let t=0;t<wn;t++)for(let e=0;e<wn;e++){let n=-70+(e+.5)*.5,i=-70+(t+.5)*.5,r=t*wn+e,a=((n-ne.x)/ne.rx)**2+((i-ne.z)/ne.rz)**2;if(a<1){Ns[r]=Et.POND,Us[r]=0;continue}let l=Math.hypot(n-ye.x,i-ye.z)-ye.r,c=Et.PLAZA;for(let u of _n)for(let p of u.seg){let f=gf(n,i,p)-u.w/2;f<l&&(l=f,c=u.type)}let h=(Math.sqrt(a)-1)*Math.min(ne.rx,ne.rz);l<=0?(Ns[r]=c,Us[r]=0):(Ns[r]=Et.GRASS,Us[r]=Math.min(l,h))}})();function pc(s,t){let e=Math.floor((s+70)/.5),n=Math.floor((t+70)/.5);return e<0||n<0||e>=wn||n>=wn?-1:n*wn+e}function wr(s,t){let e=pc(s,t);return e<0?Et.GRASS:Ns[e]}function Er(s,t){let e=pc(s,t);return e<0?5:Us[e]}function Ki(s,t){let e=Er(s,t);if(e<=0)return 0;let n=.07*Math.sin(s*.31+Math.sin(t*.17)*2)+.05*Math.sin(t*.43-s*.12);return Math.max(0,Math.min(.42,e*.42)+(e>1?n:0))}function Sr(s,t,e=0){return s>de.x0-e&&s<de.x1+e&&t>de.z0-e&&t<de.z1+e}var Rt={trees:[],benches:[],lamps:[],bins:[],fence:[],bushes:[],beds:[]};(function(){let t=Sn(424242),e=(h,u,p)=>!(Math.abs(h)>68||Math.abs(u)>68||Er(h,u)<p||wr(h,u)!==Et.GRASS||((h-ne.x)/(ne.rx+2))**2+((u-ne.z)/(ne.rz+2))**2<1),n=(h,u,p,f)=>h.some(d=>Math.hypot(d.x-u,d.z-p)<f);for(let h=0;h<2600&&Rt.trees.length<150;h++){let u=(t()*2-1)*67,p=(t()*2-1)*67,f=Math.abs(u)>54||Math.abs(p)>54;!f&&t()<.55||Sr(u,p,-4)&&t()<.85||!e(u,p,2.6)||n(Rt.trees,u,p,f?4.2:7.5)||Rt.trees.push({x:u,z:p,r:.55,kind:t()<.45?"pine":"round",s:.8+t()*.6,rot:t()*6.28})}for(let h of _n){if(h.id==="bike"||h.id==="meadow")continue;let u=h.id==="prom"?14:19;for(let p=6;p<h.len-4;p+=u){let f=ks(h,p),d=-f.dz,_=f.dx,m=Math.floor(p/u)%2?1:-1,g=h.w/2+1,y=f.x+d*g*m,x=f.z+_*g*m;e(y,x,.4)&&!n(Rt.trees,y,x,2)&&!n(Rt.benches,y,x,6)&&Rt.benches.push({x:y,z:x,r:.9,rot:Math.atan2(-d*m,-_*m)});let b=f.x-d*g*m,A=f.z-_*g*m;e(b,A,.3)&&!n(Rt.trees,b,A,1.6)&&!n(Rt.lamps,b,A,9)&&Rt.lamps.push({x:b,z:A,r:.25})}}for(let h of Rt.benches)if(t()<.35){let u=h.x+Math.cos(h.rot)*1.6,p=h.z-Math.sin(h.rot)*1.6;e(u,p,.2)&&Rt.bins.push({x:u,z:p,r:.35})}let{x0:i,x1:r,z0:a,z1:o,gates:l}=de,c=[[i,a,r,a],[r,a,r,o],[r,o,i,o],[i,o,i,a]];for(let[h,u,p,f]of c){let d=Math.hypot(p-h,f-u),_=Math.round(d/1.5);for(let m=0;m<=_;m++){let g=h+(p-h)*m/_,y=u+(f-u)*m/_;l.some(([x,b])=>Math.hypot(x-g,b-y)<2.2)||Rt.fence.push({x:g,z:y,r:.35,a:Math.atan2(p-h,f-u)})}}for(let h=0;h<900&&Rt.bushes.length<40;h++){let u=(t()*2-1)*66,p=(t()*2-1)*66;!e(u,p,1.4)||n(Rt.trees,u,p,3)||n(Rt.bushes,u,p,6)||Sr(u,p,1)||Rt.bushes.push({x:u,z:p,r:.8,s:.7+t()*.5})}for(let h=0;h<6;h++){let u=h/6*Math.PI*2+.5,p=ye.x+Math.cos(u)*(ye.r+2.6),f=ye.z+Math.sin(u)*(ye.r+2.6);wr(p,f)===Et.GRASS&&Rt.beds.push({x:p,z:f,r:1.1,a:u})}})();var mc=[...Rt.trees,...Rt.benches,...Rt.lamps,...Rt.bins,...Rt.fence,...Rt.bushes.map(s=>({x:s.x,z:s.z,r:.7*s.s}))],qe={x:ye.x,z:ye.z,r:2.4};mc.push(qe);var Li=8,si=Math.ceil(140/Li),gc=Array.from({length:si*si},()=>[]);for(let s of mc){let t=Math.floor((s.x-s.r+70)/Li),e=Math.floor((s.x+s.r+70)/Li),n=Math.floor((s.z-s.r+70)/Li),i=Math.floor((s.z+s.r+70)/Li);for(let r=Math.max(0,n);r<=Math.min(si-1,i);r++)for(let a=Math.max(0,t);a<=Math.min(si-1,e);a++)gc[r*si+a].push(s)}function Qa(s,t){let e=Math.floor((s+70)/Li),n=Math.floor((t+70)/Li);return e<0||n<0||e>=si||n>=si?[]:gc[n*si+e]}function xf(s,t,e,n){for(let r of Qa(s,t)){let a=s-r.x,o=t-r.z,l=Math.hypot(a,o),c=r.r+e;l<c&&l>1e-4&&(s=r.x+a/l*c,t=r.z+o/l*c)}if(n)for(let r of n){if(!r.solid)continue;let a=s-r.x,o=t-r.z,l=Math.hypot(a,o),c=r.r+e;l<c&&l>1e-4&&(s=r.x+a/l*c,t=r.z+o/l*c)}let i=70-1.5;return s=Math.max(-i,Math.min(i,s)),t=Math.max(-i,Math.min(i,t)),{x:s,z:t}}function _f(s,t=2,e=[]){for(let n=0;n<400;n++){let i=(s()*2-1)*60,r=(s()*2-1)*60;if(!(wr(i,r)!==Et.GRASS||Er(i,r)<t)&&!Qa(i,r).some(a=>Math.hypot(a.x-i,a.z-r)<a.r+1.5)&&!e.some(a=>Math.hypot(a.x-i,a.z-r)<(a.r||4)))return{x:i,z:r}}return{x:20,z:-20}}var xc={id:"park",HALF:70,RES:.5,N:wn,G:Et,ground:Ns,edge:Us,groundAt:wr,edgeAt:Er,snowDepth:Ki,collide:xf,grassSpot:_f,pathPoint:ks,props:Rt,obstaclesNear:Qa,start:{x:-6,z:58,yaw:Math.PI},gate:df,blocked:()=>!1};var Wn={red:{name:"Standard Red",desc:"Bright fox orange with cream urajiro.",base:13658668,dark:11752991,saddle:null,white:16182491,tan:null,ear:15782845,brow:16182491,nose:1905938},dirty:{name:"Dirty Red",desc:"Deep red with sooty dark tips on the back, head and tail.",base:11031338,dark:9192224,saddle:4860442,white:15655631,tan:null,ear:14466211,brow:15259327,nose:1380365},bt:{name:"Black and Tan",desc:"Inky black with tan points, eyebrow dots and white urajiro.",base:2301211,dark:1512210,saddle:null,white:15985369,tan:12876604,ear:13215114,brow:13666888,nose:854537}},yc=["red","dirty","bt"],Xn=[{id:"collar",slot:"neck",name:"Red Collar",cost:0,col:14166074},{id:"scarf",slot:"neck",name:"Knit Scarf",cost:60,col:3108816,col2:16777215},{id:"bandana",slot:"neck",name:"Sky Bandana",cost:150,col:5223400},{id:"flowers",slot:"neck",name:"Flower Collar",cost:650,col:16748472,col2:16769899},{id:"beanie",slot:"head",name:"Bobble Beanie",cost:100,col:15221564,col2:16777215},{id:"straw",slot:"head",name:"Straw Hat",cost:420,col:15255146,col2:12729147},{id:"crown",slot:"head",name:"Park Royalty Crown",cost:1600,col:16764730},{id:"shades",slot:"face",name:"Sunglasses",cost:260,col:1381914},{id:"jacket",slot:"back",name:"Puffy Jacket",cost:320,col:16756782},{id:"pack",slot:"back",name:"Tiny Backpack",cost:850,col:3841386},{id:"booties",slot:"feet",name:"Snow Booties",cost:200,col:14166074},{id:"detective",slot:"head",name:"Detective Cap",cost:0,need:"curios",needText:"Find all 8 Park Curios",col:10123858,col2:6966836},{id:"blockbandana",slot:"neck",name:"Block Bandana",cost:0,need:"diary",needText:"Read pee-mail from every neighborhood dog",col:15764004,col2:16777215}],Dn=[{id:"kite",icon:"\u{1FA81}",name:"Tangled Kite",line:"Someone had a great windy day."},{id:"watch",icon:"\u231A",name:"Old Pocket Watch",line:"Still ticking. Very fancy."},{id:"duck",icon:"\u{1F986}",name:"Rubber Duck",line:"Squeaks when you sniff it. Perfect."},{id:"goldfris",icon:"\u{1F94F}",name:"Golden Frisbee",line:"The legend is true."},{id:"bottle",icon:"\u{1F37E}",name:"Message in a Bottle",line:"It says: you are a very good dog."},{id:"pinecrown",icon:"\u{1F451}",name:"Pinecone Crown",line:"Fit for the ruler of the park."},{id:"harmonica",icon:"\u{1F3B5}",name:"Harmonica",line:"A tiny song for a tiny howl."},{id:"snowglobe",icon:"\u{1F52E}",name:"Snow Globe",line:"A whole park inside a park."},{id:"plush",icon:"\u{1F9F8}",name:"Tiny Shiba Plush",egg:!0,line:"It looks just like you!"},{id:"sock",icon:"\u{1F9E6}",name:"The Legendary Lost Sock",egg:!0,line:"Every Shiba dreams of this moment."},{id:"note",icon:"\u{1F48C}",name:'A Note That Says "Good Dog"',egg:!0,line:"Well. Yes."}],Tr=Dn.filter(s=>!s.egg).length,vc=["neck","head","face","back","feet"],ri=[{id:"biscuit",name:"Biscuit",breed:"corgi",likes:["sniff","cute"],mood:"polite",note:"Polite. Likes a proper sniff hello, then a play bow.",shape:{len:1.15,leg:.22,size:.95,ears:"prick",tail:"stub",snout:.32,fluff:0},col:14256954,col2:16248802,owner:"loop"},{id:"duke",name:"Duke",breed:"golden",likes:["cute","cute"],mood:"playful",note:"All play. Two play bows and he is yours.",shape:{len:1.2,leg:.55,size:1.25,ears:"flop",tail:"plume",snout:.42,fluff:.5},col:14853452,col2:15779960,owner:"loop"},{id:"noodle",name:"Noodle",breed:"dachshund",likes:["roll","sniff"],mood:"shy",note:"Shy. Show your belly first so she feels safe.",shape:{len:1.45,leg:.16,size:.8,ears:"flop",tail:"whip",snout:.42,fluff:0},col:8011294,col2:11823674,owner:"prom"},{id:"pepper",name:"Pepper",breed:"poodle",likes:["cute","roll"],mood:"fancy",note:"Fancy. A bow, then a graceful belly roll.",shape:{len:.95,leg:.55,size:1,ears:"flop",tail:"pom",snout:.38,fluff:1},col:1776159,col2:2894387,owner:"pond"},{id:"tank",name:"Tank",breed:"bulldog",likes:["sniff","sniff"],mood:"grumpy",note:"Grumpy. Keep it cool: sniff, and sniff again. No screaming.",shape:{len:1,leg:.3,size:1.1,ears:"half",tail:"stub",snout:.18,fluff:0,wide:1.35},col:15920356,col2:10251082,owner:"prom"},{id:"ziggy",name:"Ziggy",breed:"husky",likes:["scream","scream"],mood:"loud",note:"Loud. Loves a scream-off. Scream twice.",shape:{len:1.15,leg:.5,size:1.15,ears:"prick",tail:"curl",snout:.4,fluff:.4},col:7304316,col2:15921906,owner:"loop",eyes:7325951},{id:"lulu",name:"Lulu",breed:"pomeranian",likes:["jump","jump","cute"],mood:"bouncy",note:"Bouncy. Hop, hop, then a play bow.",shape:{len:.7,leg:.2,size:.65,ears:"prick",tail:"curl",snout:.18,fluff:1.2},col:15976842,col2:16508610,owner:null},{id:"rocket",name:"Rocket",breed:"collie",likes:["jump","roll"],mood:"herder",note:"Busy. A bounce to get his attention, then a roll.",shape:{len:1.15,leg:.5,size:1.05,ears:"half",tail:"plume",snout:.4,fluff:.4},col:1644570,col2:16118766,owner:null},{id:"hana",name:"Hana",breed:"shiba",likes:["scream","sniff"],mood:"shiba",note:"A fellow Shiba. A quick scream, then a sniff. She gets it.",shape:{len:1,leg:.4,size:.95,ears:"prick",tail:"curl",snout:.3,fluff:.2},col:13607787,col2:16182491,owner:null,shiba:"sesame"},{id:"bruno",name:"Bruno",breed:"dane",likes:["roll","cute"],mood:"gentle",note:"A gentle giant. Roll over, then a play bow.",shape:{len:1.3,leg:.95,size:1.55,ears:"flop",tail:"whip",snout:.48,fluff:0},col:8226449,col2:9410723,owner:"loop"}],Os={sniff:"\u{1F443}",cute:"\u{1F647}",roll:"\u{1F504}",jump:"\u2B06\uFE0F",scream:"\u{1F631}"},Fs={sniff:"Sniff",cute:"Cute",roll:"Roll",jump:"Jump",scream:"Scream"},ji=[{id:"potato",icon:"\u{1F360}",name:"Roasted Sweet Potato",pts:120,w:3},{id:"ball",icon:"\u{1F3BE}",name:"Lost Tennis Ball",pts:60,w:5},{id:"stick",icon:"\u{1FAB5}",name:"The Perfect Stick",pts:45,w:5},{id:"mitten",icon:"\u{1F9E4}",name:"Somebody's Mitten",pts:55,w:4},{id:"squeak",icon:"\u{1F9F8}",name:"Squeaky Toy",pts:80,w:3},{id:"acorn",icon:"\u{1F330}",name:"Golden Acorn",pts:300,w:1}],Bs=[{id:"w_dive3",mode:"winter",text:"Snoot Dive into the snow 3 times",stat:"dive",goal:3,reward:40},{id:"w_boing10",mode:"winter",text:"Snow Boing 10 times",stat:"boing",goal:10,reward:40},{id:"w_photo3",mode:"winter",text:"Get your photo taken 3 times",stat:"photo",goal:3,reward:50},{id:"w_dig2",mode:"winter",text:"Dig up 2 buried treasures",stat:"dig",goal:2,reward:50},{id:"w_catch2",mode:"winter",text:"Catch 2 snowballs in the air",stat:"catch",goal:2,reward:60},{id:"w_wiggle5",mode:"winter",text:"Do 5 Snow Wiggles",stat:"wiggle",goal:5,reward:40},{id:"w_combo6",mode:"winter",text:"Reach a 6 trick combo",stat:"maxCombo",goal:6,reward:60},{id:"w_smoosh",mode:"winter",text:"Zoomie through a snowman",stat:"smoosh",goal:1,reward:60},{id:"w_potato",mode:"winter",text:"Find a roasted sweet potato",stat:"potato",goal:1,reward:80},{id:"w_glide",mode:"winter",text:"Glide on the frozen pond 6 times",stat:"glide",goal:6,reward:50},{id:"w_loop",mode:"winter",text:"Do a Zoomie Loop",stat:"loop",goal:1,reward:60},{id:"w_score",mode:"winter",text:"Score 2,500 in one snow day",stat:"score",goal:2500,reward:80},{id:"w_brake",mode:"winter",text:"Refuse to go home (Shiba Brake)",stat:"brake",goal:1,reward:40},{id:"w_combo10",mode:"winter",text:"Reach a 10 trick combo",stat:"maxCombo",goal:10,reward:100},{id:"w_score2",mode:"winter",text:"Score 6,000 in one snow day",stat:"score",goal:6e3,reward:150},{id:"s_pal2",mode:"summer",text:"Become best pals with 2 dogs",stat:"bestPal",goal:2,reward:60},{id:"s_tree",mode:"summer",text:"Chase a squirrel up a tree",stat:"treed",goal:1,reward:40},{id:"s_pigeon",mode:"summer",text:"Scatter 12 pigeons",stat:"pigeon",goal:12,reward:40},{id:"s_sprink",mode:"summer",text:"Zoom through a sprinkler 5 times",stat:"sprinkler",goal:5,reward:40},{id:"s_shake",mode:"summer",text:"Do a Big Shake when you are wet",stat:"shake",goal:1,reward:40},{id:"s_frisbee",mode:"summer",text:"Catch a frisbee",stat:"frisbee",goal:1,reward:60},{id:"s_photo4",mode:"summer",text:"Get your photo taken 4 times",stat:"photo",goal:4,reward:50},{id:"s_chase",mode:"summer",text:"Play chase with a best pal",stat:"chase",goal:1,reward:50},{id:"s_scream",mode:"summer",text:"Win a scream-off",stat:"screamoff",goal:1,reward:60},{id:"s_pal4",mode:"summer",text:"Become best pals with 4 dogs",stat:"bestPal",goal:4,reward:120},{id:"s_score",mode:"summer",text:"Score 2,500 in one summer walk",stat:"score",goal:2500,reward:80},{id:"s_combo6",mode:"summer",text:"Reach a 6 trick combo",stat:"maxCombo",goal:6,reward:60},{id:"s_treed3",mode:"summer",text:"Tree 3 squirrels in one walk",stat:"treed",goal:3,reward:80},{id:"s_score2",mode:"summer",text:"Score 6,000 in one summer walk",stat:"score",goal:6e3,reward:150}],ai=["The Shiba Inu is one of the oldest dog breeds in Japan, an ancient spitz type bred to hunt in thick mountain brush.",'"Shiba" may come from the word for brushwood, the scrub they hunted in, or from an old word for small.',"Shibas nearly vanished after World War II. Breeders rebuilt them from a few surviving lines from the Shinshu, Mino and San'in regions.","Japan named the Shiba a Natural Monument in 1936.","The cream markings on a Shiba's cheeks, chest, belly and legs are called urajiro.",'The famous "Shiba scream" is a loud, dramatic yell some Shibas let out when they are upset, excited, or asked to have their nails trimmed.',"Shibas groom themselves a lot, like cats, and many hate getting wet.","Shibas blow their thick double coat about twice a year. Expect tumbleweeds of fluff.","Recognized Shiba colors are red, black and tan, and sesame (red with black tips). Cream exists too.","Many Shibas will plant all four feet and refuse to walk when they do not want to go somewhere.","A Shiba's tail curls over its back, either in a full curl or a sickle shape.","Shibas are known for being independent, alert and a little bit stubborn, with a big personality in a small body.","Shibas often love snow. Their double coat keeps them warm while they pounce and roll.","The pounce where a Shiba leaps and dives nose first into the snow is a hunting move, the same one foxes use to catch mice under snow."];var _c=[[0,"Good Pup"],[2e3,"Very Good Pup"],[4500,"Park Celebrity"],[8e3,"Park Legend"],[13e3,"Certified Floof"],[2e4,"Supreme Shiba"]];function to(s){let t=_c[0][1];for(let[e,n]of _c)s>=e&&(t=n);return t}function yf(s){if(s._sg)return s._sg;let t=s.HALF>100?1.5:1,e=Math.ceil(s.HALF*2/t),n=new Float32Array(e*e),i=t*.45,r=o=>o===Et.BLDG||o===Et.POND;for(let o=0;o<e;o++)for(let l=0;l<e;l++){let c=-s.HALF+(l+.5)*t,h=-s.HALF+(o+.5)*t,u=s.groundAt(c,h),p=1;r(u)||r(s.groundAt(c-i,h-i))||r(s.groundAt(c+i,h-i))||r(s.groundAt(c-i,h+i))||r(s.groundAt(c+i,h+i))?p=0:u===Et.ROAD?p=3.2:u===Et.GRASS?p=s.HALF>100?1.6:1.1:(u===Et.DRIVE||u===Et.LOT)&&(p=1.4),(Math.abs(c)>s.HALF-3||Math.abs(h)>s.HALF-3)&&(p=0),n[o*e+l]=p}let a=(o,l,c,h)=>{let u=Math.floor((o-c+s.HALF)/t),p=Math.floor((o+c+s.HALF)/t),f=Math.floor((l-c+s.HALF)/t),d=Math.floor((l+c+s.HALF)/t);for(let _=Math.max(0,f);_<=Math.min(e-1,d);_++)for(let m=Math.max(0,u);m<=Math.min(e-1,p);m++)h(_*e+m,-s.HALF+(m+.5)*t,-s.HALF+(_+.5)*t)};for(let o of s.circleList?s.circleList():[])a(o.x,o.z,o.r+.5,(l,c,h)=>{Math.hypot(c-o.x,h-o.z)<o.r+.55?n[l]=0:n[l]&&(n[l]=Math.max(n[l],3))});for(let o of s.boxes||[])a(o.x,o.z,Math.hypot(o.hw,o.hd)+.6,(l,c,h)=>{let u=c-o.x,p=h-o.z,f=u*o.c+p*o.s,d=-u*o.s+p*o.c;Math.abs(f)<o.hw+.55&&Math.abs(d)<o.hd+.55&&(n[l]=0)});return s._sg={cell:t,N:e,cost:n},s._sg}function eo(s,t,e,n,i){let{cell:r,N:a,cost:o}=yf(s),l=(v,S)=>{let U=Math.max(0,Math.min(a-1,Math.floor((v+s.HALF)/r)));return Math.max(0,Math.min(a-1,Math.floor((S+s.HALF)/r)))*a+U},c=v=>{if(o[v]>0)return v;let S=v%a,U=v/a|0;for(let V=1;V<6;V++)for(let L=-V;L<=V;L++)for(let G=-V;G<=V;G++){let B=S+G,Y=U+L;if(B<0||Y<0||B>=a||Y>=a)continue;let $=Y*a+B;if(o[$]>0)return $}return v},h=c(l(t,e)),u=c(l(n,i)),p=u%a,f=u/a|0,d=new Float32Array(a*a).fill(1/0),_=new Int32Array(a*a).fill(-1),m=new Uint8Array(a*a),g=[],y=(v,S)=>{g.push([S,v]);let U=g.length-1;for(;U>0;){let V=U-1>>1;if(g[V][0]<=g[U][0])break;[g[V],g[U]]=[g[U],g[V]],U=V}},x=()=>{let v=g[0],S=g.pop();if(g.length){g[0]=S;let U=0;for(;;){let V=U*2+1,L=V+1,G=U;if(V<g.length&&g[V][0]<g[G][0]&&(G=V),L<g.length&&g[L][0]<g[G][0]&&(G=L),G===U)break;[g[G],g[U]]=[g[U],g[G]],U=G}}return v},b=v=>{let S=v%a,U=v/a|0;return Math.hypot(S-p,U-f)};d[h]=0,y(h,b(h));let A=!1,E=0,T=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;g.length&&E++<12e4;){let[,v]=x();if(m[v])continue;if(m[v]=1,v===u){A=!0;break}let S=v%a,U=v/a|0;for(let[V,L,G]of T){let B=S+V,Y=U+L;if(B<0||Y<0||B>=a||Y>=a)continue;let $=Y*a+B,Z=o[$];if(!Z||m[$]||V&&L&&(!o[U*a+B]||!o[Y*a+S]))continue;let tt=d[v]+G*Z;tt<d[$]&&(d[$]=tt,_[$]=v,y($,tt+b($)))}}if(!A)return[[t,e],[n,i]];let P=[];for(let v=u;v!==-1;v=_[v])P.push([-s.HALF+(v%a+.5)*r,-s.HALF+((v/a|0)+.5)*r]);P.reverse(),P[0]=[t,e],P[P.length-1]=[n,i];let D=[P[0]];for(let v=2;v<P.length-1;v+=2)D.push(P[v]);D.push(P[P.length-1]);for(let v=0;v<2;v++){let S=[D[0]];for(let U=0;U<D.length-1;U++){let[V,L]=D[U],[G,B]=D[U+1];U>0&&S.push([V*.75+G*.25,L*.75+B*.25]),U<D.length-2&&S.push([V*.25+G*.75,L*.25+B*.75])}S.push(D[D.length-1]),D=S}return D}function no(s){let t=0;for(let e=1;e<s.length;e++)t+=Math.hypot(s[e][0]-s[e-1][0],s[e][1]-s[e-1][1]);return t}function bc(s,t,e,n,i,r,a=()=>!0){for(let o=0;o<200;o++){let l=t()*Math.PI*2,c=i+t()*(r-i),h=e+Math.cos(l)*c,u=n+Math.sin(l)*c;if(Math.abs(h)>s.HALF-6||Math.abs(u)>s.HALF-6)continue;let p=s.groundAt(h,u);if(p===Et.BLDG||p===Et.POND||p===Et.ROAD)continue;let f=s.collide(h,u,.6);if(!(Math.hypot(f.x-h,f.z-u)>.01)&&a(h,u,p))return{x:h,z:u}}return null}var hn=Math.PI*2,Mc=22,wc=(s,t,e)=>Math.max(t,Math.min(e,s)),Ae=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),Nn=(s,t)=>{let e=(t-s)%hn;return e>Math.PI&&(e-=hn),e<-Math.PI&&(e+=hn),e},Vs={short:120,normal:180,long:300,endless:0},io=2,Hs=class{constructor(t,e={}){this.mode=t,this.winter=t==="winter",this.r=Sn(e.seed||(Date.now()&16777215)+7),this.walkLen=e.walkLen!=null?e.walkLen:180,this.endless=this.walkLen===0,this.timeLeft=this.endless?0:this.walkLen,this.attract=!!e.attract,this.pals=e.pals||{},this.t=0,this.score=0,this.combo=0,this.comboT=0,this.maxCombo=0,this.zoom=0,this.phase="walk",this.phaseT=0,this.brakes=0,this.over=!1,this.events=[],this.stats={},this.found=[],this.newPals=[],this.watchers=0,this.revealT=0,this.hintTarget=null,this.W=e.world||xc,this.FN=Math.ceil(this.W.HALF*2/io),this.fresh=new Uint8Array(this.FN*this.FN);let n=this.W.start;this.shiba={x:n.x,z:n.z,y:0,vy:0,vx:0,vz:0,yaw:n.yaw,speed:0,state:"move",st:0,air:!1,dove:!1,wet:0,zoomT:0,hopChain:0,landT:9,cool:{},turnAcc:0,turnT:0,zoomDist:0,glideT:0,sprT:0,pull:0,carried:!1,ground:Et.PED,depth:0,lastPrint:0,side:0,interact:null},this.human={x:n.x-Math.sin(n.yaw)*3.5,z:n.z-Math.cos(n.yaw)*3.5,yaw:n.yaw,speed:0,trail:[],act:"walk",actT:0,wave:0},this.people=[],this.dogs=[],this.squirrels=[],this.pigeons=[],this.snowballs=[],this.treasures=[],this.snowmen=[],this.sprinklers=[],this.frisbee=null,this.kids=[],this.opts=e,this.thread=null,this.wisp=null,this.wispT=14,this.threadVer=0,this.prize=null,this.curioHave=e.curios||{},this.curiosFound=[],this.setup()}setup(){this.spawnPeople(),this.winter?this.spawnWinter():this.spawnSummer()}spawnPeople(){let t=this.r,e=this.winter,n=[["loop",6],["prom",5],["pond",2],["sw",1],["ne",1]],i=0;for(let[o,l]of n){let c=_n.find(h=>h.id===o);for(let h=0;h<l;h++)this.people.push(this.person(i++,c,t()*c.len,t()<.5?1:-1,1.6+t()*.6,"walker"))}let r=_n.find(o=>o.id==="loop"),a=_n.find(o=>o.id==="bike");for(let o=0;o<(e?2:3);o++)this.people.push(this.person(i++,r,t()*r.len,1,4.2+t(),"jogger"));for(let o=0;o<(e?2:4);o++)this.people.push(this.person(i++,a,t()*a.len,t()<.5?1:-1,8+t()*2,"cyclist"))}person(t,e,n,i,r,a){let o=ks(e,n),l=this.r,c=a==="cyclist"?i*.8:(l()*2-1)*e.w*.28;return{id:t,path:e,s:n,dir:i,speed:r,base:r,kind:a,x:o.x,z:o.z,yaw:0,lane:c,watchT:0,coolT:l()*4,photoT:0,react:0,reactKind:"",stopT:0,walkPh:l()*hn,seed:l(),dog:null,moving:!0,kid:!1}}spawnWinter(){let t=this.r,e=[{x:this.W.start.x,z:this.W.start.z,r:8}];for(let i=0;i<5;i++){let r=this.W.grassSpot(t,3,e);e.push({...r,r:10}),this.snowmen.push({x:r.x,z:r.z,r:.85,solid:!0,smashT:0,yaw:t()*hn,hat:i%3})}for(let i=0;i<10;i++)this.treasures.push(this.newTreasure());[{x:18,z:-14},{x:-30,z:-32},{x:22,z:60}].forEach((i,r)=>{let a=this.W.grassSpot(Sn(91+r),3,[]),o=this.W.edgeAt(i.x,i.z)>2?i:a;this.kids.push({id:100+r,x:o.x,z:o.z,home:{...o},yaw:0,throwT:3+r*2.5,windT:0,kind:"kid",kid:!0,watchT:0,photoT:0,react:0,reactKind:"",walkPh:r,seed:.3*r,moving:!1,coolT:0})})}newTreasure(){let t=this.r,e=ji.reduce((a,o)=>a+o.w,0),n=t()*e,i=ji[0];for(let a of ji)if(n-=a.w,n<=0){i=a;break}let r=this.W.grassSpot(t,2.5,[{x:this.shiba?this.shiba.x:this.W.start.x,z:this.shiba?this.shiba.z:this.W.start.z,r:10},...this.treasures.map(a=>({x:a.x,z:a.z,r:9}))]);return{x:r.x,z:r.z,kind:i,found:!1}}spawnSummer(){let t=this.r;for(let a of ri){let o={def:a,id:a.id,x:0,z:0,yaw:t()*hn,speed:0,state:"walk",st:0,step:0,misses:0,coolT:0,hearts:0,best:!!(this.pals[a.id]&&this.pals[a.id].best),met:!!(this.pals[a.id]&&this.pals[a.id].met),owner:null,target:null,chaseT:0,wag:0,bark:0,hintT:0,walkPh:t()*hn,y:0,vy:0,tx:0,tz:0};if(a.owner){let l=_n.find(h=>h.id===a.owner),c=this.person(this.people.length+200,l,t()*l.len,t()<.5?1:-1,1.5+t()*.3,"owner");c.dog=o,o.owner=c,this.people.push(c),o.x=c.x+1,o.z=c.z}else o.x=de.x0+4+t()*(de.x1-de.x0-8),o.z=de.z0+4+t()*(de.z1-de.z0-8),o.tx=o.x,o.tz=o.z;this.dogs.push(o)}let e=Rt.trees.filter(a=>Math.abs(a.x)<48&&Math.abs(a.z)<48&&!Sr(a.x,a.z,2));for(let a=0;a<6;a++){let o=e[Math.floor(t()*e.length)]||Rt.trees[a];this.squirrels.push({x:o.x+3,z:o.z+2,y:0,yaw:0,tree:o,state:"forage",st:t()*3,tx:o.x+3,tz:o.z+2,awarded:!1,hop:0})}let n=[{x:ye.x+4,z:ye.z-4},{x:ye.x-5,z:ye.z+3},...Rt.benches.slice(0,32).filter((a,o)=>o%6===0).map(a=>({x:a.x,z:a.z}))];for(let a of n)for(let o=0;o<6;o++){let l=t()*hn,c=.5+t()*2;this.pigeons.push({hx:a.x+Math.cos(l)*c,hz:a.z+Math.sin(l)*c,x:a.x+Math.cos(l)*c,z:a.z+Math.sin(l)*c,y:0,yaw:t()*hn,state:"peck",st:t()*2,vx:0,vz:0,vy:0})}let i=[{x:14,z:34},{x:22,z:-8},{x:-24,z:40},{x:34,z:-24}];for(let a of i){let o=this.W.edgeAt(a.x,a.z)>3?a:this.W.grassSpot(t,4,[]);this.sprinklers.push({x:o.x,z:o.z,ang:t()*hn,on:!0,t:t()*10})}let r=this.W.edgeAt(24,-4)>2?{x:24,z:-4}:this.W.grassSpot(t,3,[]);this.thrower={id:300,x:r.x,z:r.z,home:{...r},yaw:0,kind:"thrower",throwT:8,watchT:0,photoT:0,react:0,reactKind:"",walkPh:0,seed:.7,moving:!1,coolT:0}}ev(t,e={}){this.events.push(Object.assign({type:t},e))}stat(t,e=1){this.stats[t]=(this.stats[t]||0)+e}get audience(){return this.watchers}freshAt(t,e){let n=this.W.HALF,i=this.FN,r=Math.floor((t+n)/io),a=Math.floor((e+n)/io);return r<0||a<0||r>=i||a>=i?-1:a*i+r}award(t,e,n={}){if(this.attract)return 0;let i=this.shiba,r=n.x!=null?n.x:i.x,a=n.z!=null?n.z:i.z,o=1,l=n.stat||t;n.trick!==!1&&(l===this.lastKind?this.rep=(this.rep||0)+1:this.rep=0,this.lastKind=l,e=Math.max(e*.35,e*(1-.15*Math.max(0,this.rep-1)))),n.trick!==!1&&(this.combo++,this.comboT=3.2,this.maxCombo=Math.max(this.maxCombo,this.combo),this.stats.maxCombo=this.maxCombo);let c=1+Math.min(this.combo-1,12)*.25,h=Math.min(this.watchers,4)*.5;o=Math.max(1,c)+h;let u=!1;if(n.fresh&&this.winter){let f=this.freshAt(r,a);f>=0&&this.fresh[f]<2&&(u=!0,o*=1.5,this.fresh[f]=2)}let p=Math.round(e*o);return this.score+=p,this.stats.score=this.score,this.attract||(this.zoom=Math.min(1,this.zoom+e/360)),n.stat&&this.stat(n.stat),this.ev("score",{name:t,pts:p,x:r,z:a,fresh:u,combo:this.combo,mult:+o.toFixed(2),big:e>=60}),p}step(t,e={}){if(this.over)return;this.t+=t;let n=this.shiba;this.phase==="walk"&&!this.endless&&!this.attract?(this.timeLeft-=t,this.timeLeft<=0&&(this.timeLeft=0,this.phase="home",this.phaseT=6,this.ev("homeTime",{brakes:this.brakes}))):this.phase==="home"?(this.phaseT-=t,this.phaseT<=0&&this.goHome()):this.phase==="carried"&&(this.phaseT-=t,this.phaseT<=0&&(this.over=!0,this.ev("over"))),e.home&&this.phase!=="carried"&&this.goHome(),this.comboT>0&&(this.comboT-=t,this.comboT<=0&&(this.combo>=3&&this.ev("comboEnd",{combo:this.combo}),this.combo=0)),this.updateShiba(t,e),this.updateHuman(t),this.updatePeople(t),this.updateWorld(t),this.updateScent(t)}updateWorld(t){this.winter?this.updateWinter(t):this.updateSummer(t)}goHome(){if(this.phase==="carried")return;this.phase="carried",this.phaseT=2.6;let t=this.shiba;t.state="carried",t.st=0,t.carried=!0,t.zoomT=0,this.ev("pickup")}updateShiba(t,e){let n=this.shiba,i=this.winter;n.st+=t,n.landT+=t;for(let v in n.cool)n.cool[v]-=t;if(n.wet>0&&(n.wet-=t),n.state==="carried"){let v=this.human;n.x=v.x+Math.sin(v.yaw)*.5,n.z=v.z+Math.cos(v.yaw)*.5,n.y=1,n.yaw=v.yaw+1.4,n.speed=0;return}let r=this.W.groundAt(n.x,n.z),a=i&&r===Et.POND,o=i&&r===Et.GRASS?this.W.snowDepth(n.x,n.z):0;n.ground=r,n.depth=o,n.onIce=a;let l=o>.12;n.inSnow=l;let c=e.mx||0,h=e.mz||0,u=Math.min(1,Math.hypot(c,h)),p=["roll","pancake","tilt","sniff","dig","scream","shake","buried","bonk","brake","flop"].includes(n.state);p&&(c=0,h=0),this.phase==="home"&&(c*=.25,h*=.25);let f=n.zoomT>0,d=i?l?4.6:6.2:r===Et.GRASS?6:6.4;f&&(d*=1.75),n.wet>0&&!i&&(d*=1.05);let _=c*d,m=h*d,g=a?1.4:n.air?3:14,y=1-Math.exp(-g*t);!a||u>.05?(n.vx+=(_-n.vx)*y,n.vz+=(m-n.vz)*y):(n.vx*=Math.exp(-.35*t),n.vz*=Math.exp(-.35*t)),p&&!a&&(n.vx*=Math.exp(-10*t),n.vz*=Math.exp(-10*t)),n.state==="bonk"&&(n.vx*=Math.exp(-3*t),n.vz*=Math.exp(-3*t));let x=n.x+n.vx*t,b=n.z+n.vz*t;!i&&this.W.groundAt(x,b)===Et.POND&&(x=n.x,b=n.z,n.vx*=-.2,n.vz*=-.2);let A=this.W.collide(x,b,.45,this.snowmen);if(Math.abs(A.x-x)+Math.abs(A.z-b)>.001){let v=Math.hypot(n.vx,n.vz);f&&v>6&&this.ev("bump",{x:A.x,z:A.z})}if(n.x=A.x,n.z=A.z,n.speed=Math.hypot(n.vx,n.vz),n.speed>.4&&!p){let v=Math.atan2(n.vx,n.vz),S=Nn(n.yaw,v),U=wc(S,-t*11,t*11);n.yaw+=U,f&&(n.turnAcc+=U,n.turnT+=t)}if(e.jump){if(!n.air&&!p&&this.phase!=="carried")n.air=!0,n.dove=!1,n.vy=l?8.2:7.2,n.state="air",n.st=0,n.chainOk=n.landT<.55,this.ev("jump",{x:n.x,z:n.z,snow:l}),this.interact("jump");else if(n.air&&!n.dove){n.dove=!0,n.state="dive",n.st=0,n.vy=Math.max(n.vy,3.5);let v=3.2;n.vx+=Math.sin(n.yaw)*v,n.vz+=Math.cos(n.yaw)*v,this.ev("dive",{x:n.x,z:n.z})}}if(n.air){n.vy-=Mc*t,n.y+=n.vy*t;let v=i?o*.55:0;n.y<=v&&(n.y=v,n.air=!1,this.land(l,a,o))}else{let v=i?o*.55:0;n.y+=(v-n.y)*Math.min(1,t*10)}let E={roll:1.25,pancake:1.1,tilt:1,sniff:.8,dig:1,scream:1,shake:.9,buried:.95,bonk:.55,brake:1.7,flop:1.4};E[n.state]&&n.st>=E[n.state]&&(n.state==="dig"&&this.finishDig(),n.state="move",n.st=0);let T=n.state==="move"&&!n.air&&this.phase!=="carried";if(e.scream&&this.phase==="home"&&this.brakes<3&&(n.brakeQ=!0),n.brakeQ&&(this.phase!=="home"||this.brakes>=3)&&(n.brakeQ=!1),n.brakeQ&&!n.air?(n.brakeQ=!1,this.brake()):n.brakeQ||(T&&e.roll?this.doRoll(l,a):T&&e.cute?this.doCute():T&&e.sniff?this.doSniff():T&&e.scream&&this.doScream()),e.zoom&&this.zoom>=1&&n.zoomT<=0&&this.phase==="walk"&&(n.zoomT=7,this.zoom=0,n.turnAcc=0,n.turnT=0,n.zoomDist=0,this.ev("zoomies"),this.stat("zoomies")),n.zoomT>0){if(n.zoomT-=t,n.zoomDist+=n.speed*t,n.zoomDist>4.5){n.zoomDist=0;let v=i&&l?"Snow Zoom!":"Zoom!";this.award(v,i&&l?9:6,{fresh:l})}Math.abs(n.turnAcc)>=hn&&(n.turnAcc=0,n.turnT=0,this.award("Zoomie Loop!",60,{stat:"loop"}),this.ev("loop",{x:n.x,z:n.z})),n.turnT>3.5&&(n.turnAcc*=.5,n.turnT=1.5),n.zoomT<=0&&this.ev("zoomEnd")}if(a&&!n.air&&n.speed>3.5?(n.glideT+=t,n.glideT>.6&&(n.glideT=0,this.award("Ice Glide",12,{stat:"glide"}))):n.glideT=0,i&&!n.air&&n.speed>.6&&l){n.lastPrint+=n.speed*t,n.lastPrint>.55&&(n.lastPrint=0,n.side^=1,this.ev("print",{x:n.x+Math.cos(n.yaw)*(n.side?.12:-.12),z:n.z-Math.sin(n.yaw)*(n.side?.12:-.12),yaw:n.yaw,y:o,zoom:f}));let v=this.freshAt(n.x,n.z);v>=0&&this.fresh[v]===0&&(this.fresh[v]=1)}let P=this.human.trail,D=P[P.length-1];(!D||Math.hypot(D.x-n.x,D.z-n.z)>.7)&&(P.push({x:n.x,z:n.z}),P.length>80&&P.splice(0,P.length-80))}land(t,e,n){let i=this.shiba;if(this.ev("land",{x:i.x,z:i.z,snow:t,ice:e,dive:i.dove,y:n}),this.winter){if(i.dove)t?(i.state="buried",i.st=0,i.vx*=.1,i.vz*=.1,this.award("Snoot Dive!",40,{fresh:!0,stat:"dive"}),this.ev("print",{x:i.x+Math.sin(i.yaw)*.5,z:i.z+Math.cos(i.yaw)*.5,yaw:i.yaw,y:n,big:!0})):e?(i.state="flop",i.st=0,this.award("Belly Slide!",30,{}),i.vx+=Math.sin(i.yaw)*3,i.vz+=Math.cos(i.yaw)*3):(i.state="bonk",i.st=0,this.award("Faceplant",10,{}));else if(t){i.hopChain=i.chainOk?i.hopChain+1:1;let r=i.hopChain;this.award(r>1?`Snow Boing x${r}`:"Snow Boing",10+Math.min(r-1,6)*5,{fresh:!0,stat:"boing"}),this.ev("print",{x:i.x,z:i.z,yaw:i.yaw,y:n,big:!0,hop:!0})}else e?(i.state="flop",i.st=0,i.hopChain=0,this.award("Ice Spin",20,{})):(i.state="move",i.hopChain=0);(i.state==="air"||i.state==="dive")&&(i.state="move")}else i.dove?(i.state="flop",i.st=0,this.award(this.W.groundAt(i.x,i.z)===Et.GRASS?"Grass Pounce":"Faceplant",this.W.groundAt(i.x,i.z)===Et.GRASS?25:10,{})):(i.state="move",i.hopChain=i.chainOk?i.hopChain+1:1,i.hopChain>=3&&this.award(`Bouncy x${i.hopChain}`,8+i.hopChain*2,{}));i.landT=0}doRoll(t,e){let n=this.shiba;if(n.wet>0&&!this.winter){n.state="shake",n.st=0,n.wet=0,this.award("Big Shake!",40,{stat:"shake"}),this.ev("shake",{x:n.x,z:n.z});for(let i of this.allPeople())Ae(i,n)<4.5&&(i.react=1.6,i.reactKind="splash",this.award("Splash!",25,{x:i.x,z:i.z}));return}if(n.speed<1.2&&!t&&(n.ground!==Et.GRASS||this.winter)){n.state="pancake",n.st=0,this.award("Shiba Pancake",15,{stat:"pancake"}),this.ev("pancake",{x:n.x,z:n.z}),this.interact("roll");return}n.state="roll",n.st=0,t?(this.award("Snow Wiggle",30,{fresh:!0,stat:"wiggle"}),this.ev("print",{x:n.x,z:n.z,yaw:n.yaw+1.57,y:n.depth,big:!0,angel:!0})):!this.winter&&n.ground===Et.GRASS?this.award("Grass Roll",20,{stat:"wiggle"}):this.award("Roll Over",12,{}),this.ev("roll",{x:n.x,z:n.z,snow:t}),this.interact("roll")}doCute(){let t=this.shiba;t.state="tilt",t.st=0;let e=this.nearDog();if(this.ev("cute",{x:t.x,z:t.z,bow:!!e}),!this.interact("cute")){(!t.cool.cute||t.cool.cute<=0)&&(this.award("Head Tilt",10,{stat:"tilt"}),t.cool.cute=1.2);for(let n of this.allPeople())n.watchT>0&&n.photoT<=0&&Ae(n,t)<10&&(n.photoT=7,n.react=1.2,n.reactKind="photo",this.award("Photo!",50,{x:n.x,z:n.z,stat:"photo"}),this.ev("photo",{x:n.x,z:n.z,id:n.id}))}}doSniff(){let t=this.shiba;if(this.interact("sniff")){t.state="sniff",t.st=0,this.ev("sniff",{x:t.x,z:t.z});return}if(this.sniffWisp()){t.state="sniff",t.st=0,this.ev("sniff",{x:t.x,z:t.z});return}if(this.winter){let e=this.treasures.find(r=>!r.found&&Ae(r,t)<1.6);if(e){t.state="dig",t.st=0,t.digging=e,t.yaw=Math.atan2(e.x-t.x,e.z-t.z),this.ev("dig",{x:e.x,z:e.z});return}t.state="sniff",t.st=0,this.revealT=8,this.ev("sniff",{x:t.x,z:t.z,reveal:!0});let n=null,i=30;for(let r of this.treasures)if(!r.found){let a=Ae(r,t);a<i&&(i=a,n=r)}this.hintTarget=n,(!t.cool.sniff||t.cool.sniff<=0)&&(this.award("Sniff Sniff",5,{trick:!1}),t.cool.sniff=4)}else t.state="sniff",t.st=0,this.ev("sniff",{x:t.x,z:t.z}),Rt.beds.find(n=>Ae(n,t)<2.6)&&(!t.cool.sniff||t.cool.sniff<=0)?(this.award("Smell the Flowers",15,{}),t.cool.sniff=5):(!t.cool.sniff||t.cool.sniff<=0)&&(this.award("Sniff Sniff",5,{trick:!1}),t.cool.sniff=4)}finishDig(){let t=this.shiba,e=t.digging;if(t.digging=null,!e||e.found)return;e.found=!0,this.found.push(e.kind.id),this.award(e.kind.name+"!",e.kind.pts,{stat:"dig",x:e.x,z:e.z}),e.kind.id==="potato"&&this.stat("potato"),this.ev("found",{x:e.x,z:e.z,kind:e.kind.id,name:e.kind.name});let n=this.treasures.indexOf(e);this.treasures[n]=this.newTreasure()}doScream(){let t=this.shiba;t.state="scream",t.st=0,this.ev("scream",{x:t.x,z:t.z});for(let n of this.pigeons)n.state==="peck"&&Math.hypot(n.x-t.x,n.z-t.z)<9&&this.flyPigeon(n,!0);for(let n of this.squirrels)n.state==="forage"&&Math.hypot(n.x-t.x,n.z-t.z)<10&&(n.state="flee",n.st=0);for(let n of this.allPeople())Ae(n,t)<11&&n.kind!=="cyclist"&&(n.watchT=Math.max(n.watchT,3.5),n.react=1,n.reactKind="shock");let e=this.squirrels.find(n=>(n.state==="up"||n.state==="climb")&&Math.hypot(n.tree.x-t.x,n.tree.z-t.z)<3);if(!this.interact("scream")){if(e){this.award("Tree Yell!",25,{});return}(!t.cool.scream||t.cool.scream<=0)&&(this.award("Shiba Scream",12,{stat:"scream"}),t.cool.scream=3)}}brake(){let t=this.shiba;this.brakes++,t.state="brake",t.st=0,t.vx=0,t.vz=0,this.phase="walk",this.timeLeft+=20,this.award(this.brakes===1?"Shiba Brake!":this.brakes===2?"Double Brake!":"Ultimate Brake!",50+this.brakes*25,{stat:"brake",trick:!1}),this.ev("brake",{n:this.brakes,x:t.x,z:t.z}),this.human.act="sigh",this.human.actT=1.6}updateHuman(t){let e=this.human,n=this.shiba;if(e.actT>0&&(e.actT-=t),this.phase==="carried"){let p=this.W.gate.x,f=this.W.gate.z,d=Math.hypot(p-e.x,f-e.z);d>.5&&(e.x+=(p-e.x)/d*2.4*t,e.z+=(f-e.z)/d*2.4*t,e.yaw=Math.atan2(p-e.x,f-e.z)),e.speed=2.4,e.act="carry";return}let i=Ae(e,n);this.phase==="home"&&(e.act="call",e.actT=.2);let r=i<3?0:i<6?2.8:i<8.5?5:8;e.actT>0&&e.act==="sigh"&&(r=0);let a=e.trail;for(;a.length>1&&Math.hypot(a[0].x-e.x,a[0].z-e.z)<.8;)a.shift();let o=n.x,l=n.z;a.length>1&&(o=a[0].x,l=a[0].z);let c=Math.hypot(o-e.x,l-e.z);if(r>0&&c>.05){let p=Math.min(c,r*t);e.x+=(o-e.x)/c*p,e.z+=(l-e.z)/c*p,e.yaw+=Nn(e.yaw,Math.atan2(o-e.x,l-e.z))*Math.min(1,t*8)}else i>.5&&(e.yaw+=Nn(e.yaw,Math.atan2(n.x-e.x,n.z-e.z))*Math.min(1,t*4));e.speed=r>0?Math.min(r,c/Math.max(t,.001)):0;let h=9,u=Ae(e,n);if(n.pull=Math.max(0,u-h+1.5)/1.5,u>h){let p=(n.x-e.x)/u,f=(n.z-e.z)/u,d=u-h;n.x-=p*d*.7,n.z-=f*d*.7,e.x+=p*d*.3,e.z+=f*d*.3;let _=n.vx*p+n.vz*f;_>0&&(n.vx-=p*_*.6,n.vz-=f*_*.6),(!n.cool.pull||n.cool.pull<=0)&&(n.cool.pull=6,n.speed>3&&this.award("Stubborn Pull",8,{trick:!1}))}e.act=r>0?"walk":e.actT>0?e.act:"stand"}allPeople(){return this.kids.length||this.thrower?[...this.people,...this.kids,...this.thrower?[this.thrower]:[]]:this.people}updatePeople(t){let e=this.shiba,n=0,i=e.state!=="move"||e.air||e.zoomT>0;for(let r of this.people){r.coolT-=t,r.photoT-=t,r.react>0&&(r.react-=t);let a=Ae(r,e);if(r.kind==="cyclist")if(r.stopT>0)r.stopT-=t,r.moving=!1;else{r.moving=!0;let p=Math.sin(r.yaw),f=Math.cos(r.yaw),d=e.x-r.x,_=e.z-r.z,m=d*p+_*f,g=Math.abs(d*f-_*p),y=r.base;if(m>0&&m<7&&g<1.6&&!e.air&&(y=r.base*.45,r.coolT<=0&&(r.coolT=3,this.ev("bell",{x:r.x,z:r.z}))),a<1.1&&!e.air&&e.state!=="carried"){r.stopT=1.2,this.ev("bell",{x:r.x,z:r.z,hit:!0}),this.combo>0&&(this.combo=0,this.comboT=0,this.ev("comboBreak")),e.state="bonk",e.st=0;let x=6/Math.max(a,.3);e.vx=d*x,e.vz=_*x}r.s+=r.dir*y*t}else r.kind==="owner"&&r.dog&&(r.dog.state==="meet"||r.dog.state==="chase"||r.dog.state==="happy")?(r.moving=!1,r.dog.state==="chase"&&(r.yaw+=Nn(r.yaw,Math.atan2(r.dog.x-r.x,r.dog.z-r.z))*Math.min(1,t*4))):r.watchT>0?(r.watchT-=t,r.moving=!1,r.yaw+=Nn(r.yaw,Math.atan2(e.x-r.x,e.z-r.z))*Math.min(1,t*5)):(r.moving=!0,i&&a<7.5&&r.coolT<=0&&r.kind!=="jogger"&&(r.watchT=4+r.seed*3,r.coolT=14),r.s+=r.dir*r.speed*t);r.watchT>0&&a<10&&n++,!r.path.closed&&(r.s<=0||r.s>=r.path.len)&&(r.dir*=-1,r.s=wc(r.s,0,r.path.len),r.kind==="cyclist"&&(r.lane=r.dir*.8));let o=ks(r.path,r.s),l=-o.dz,c=o.dx,h=o.x+l*r.lane,u=o.z+c*r.lane;r.moving&&(r.yaw+=Nn(r.yaw,Math.atan2(o.dx*r.dir,o.dz*r.dir))*Math.min(1,t*8),r.walkPh+=t*(r.kind==="cyclist"?r.base*1.1:r.kind==="jogger"?9:6.5)),r.x+=(h-r.x)*Math.min(1,t*6),r.z+=(u-r.z)*Math.min(1,t*6)}for(let r of this.kids)r.watchT>0&&(r.watchT-=t,n+=Ae(r,e)<10?1:0),r.react>0&&(r.react-=t),r.photoT-=t;if(this.thrower){let r=this.thrower;r.watchT>0&&(r.watchT-=t,n+=Ae(r,e)<10?1:0),r.react>0&&(r.react-=t),r.photoT-=t}this.watchers=n}updateWinter(t){let e=this.shiba;this.revealT>0&&(this.revealT-=t);for(let n of this.snowmen){if(n.smashT>0){n.smashT-=t,n.smashT<=0&&(n.solid=!0,this.ev("rebuilt",{x:n.x,z:n.z}));continue}e.zoomT>0&&e.speed>5&&Math.hypot(n.x-e.x,n.z-e.z)<1.5&&(n.solid=!1,n.smashT=25,this.award("Snowman Smoosh!",45,{stat:"smoosh",x:n.x,z:n.z}),this.ev("smoosh",{x:n.x,z:n.z}))}for(let n of this.kids){let i=Ae(n,e);if(n.yaw+=Nn(n.yaw,Math.atan2(e.x-n.x,e.z-n.z))*Math.min(1,t*3),n.windT>0){n.windT-=t,n.windT<=0&&this.throwBall(n);continue}n.throwT-=t,n.throwT<=0&&i<15&&i>3&&this.phase==="walk"&&!this.attract?(n.windT=.5,n.throwT=5+this.r()*4,this.ev("windup",{x:n.x,z:n.z})):n.throwT<=0&&(n.throwT=1),i<9&&(e.state!=="move"||e.air)&&(n.watchT=Math.max(n.watchT,2))}for(let n of this.snowballs){n.t+=t;let i=Math.min(1,n.t/n.T);if(n.x=n.x0+(n.x1-n.x0)*i,n.z=n.z0+(n.z1-n.z0)*i,n.y=1.3+(.6-1.3)*i+4*n.h*i*(1-i),i>=1){n.done=!0;let r=Math.hypot(e.x-n.x,e.z-n.z);r<1.5&&e.y>.45&&e.air?(this.award("Snowball Catch!",60,{stat:"catch"}),this.ev("catch",{x:e.x,z:e.z})):r<1&&e.state!=="carried"?(e.state==="move"&&(e.state="bonk",e.st=.25),this.award("Bonk! (still cute)",6,{trick:!1}),this.ev("splat",{x:n.x,z:n.z,y:.6,hit:!0})):this.ev("splat",{x:n.x,z:n.z,y:this.W.snowDepth(n.x,n.z)*.6})}}this.snowballs=this.snowballs.filter(n=>!n.done)}throwBall(t){let e=this.shiba,n=Ae(t,e),i=.75+n*.035,r=e.x+e.vx*i*.8+(this.r()-.5)*1.2,a=e.z+e.vz*i*.8+(this.r()-.5)*1.2;this.snowballs.push({x0:t.x,z0:t.z,x1:r,z1:a,x:t.x,z:t.z,y:1.3,t:0,T:i,h:.8+n*.06,done:!1}),this.ev("throw",{x:t.x,z:t.z})}onGreet(t){this.thread&&this.thread.target===t&&this.thread.kind==="dog"&&this.threadDone()}nearDog(){let t=this.shiba,e=null,n=3.4;for(let i of this.dogs){let r=Ae(i,t);r<n&&i.state!=="sulk"&&(n=r,e=i)}return e}interact(t){if(this.winter)return!1;let e=this.nearDog();if(!e)return!1;let n=this.shiba;if(e.coolT>0&&e.state!=="meet")return!1;if(e.state!=="meet"&&(e.state="meet",e.st=0,e.step=0,e.misses=0),e.st=0,e.met||(e.met=!0,this.newPals.push({id:e.id,met:!0}),this.ev("met",{id:e.id,name:e.def.name})),this.onGreet(e),e.best)return this.award(`${e.def.name} is happy!`,20,{}),this.ev("heart",{x:e.x,z:e.z,id:e.id}),this.palPlay(e),!0;let i=e.def.likes[e.step];return t===i?(e.step++,e.hearts=e.step,e.wag=1.5,this.ev("heart",{x:e.x,z:e.z,id:e.id,n:e.step}),t==="scream"&&e.def.mood==="loud"&&this.ev("howl",{x:e.x,z:e.z}),e.step>=e.def.likes.length?(e.best=!0,this.stat("bestPal"),e.def.mood==="loud"&&this.stat("screamoff"),this.newPals.push({id:e.id,best:!0}),this.award(`Best Pals with ${e.def.name}!`,150,{x:e.x,z:e.z}),this.ev("bestPal",{id:e.id,name:e.def.name,x:e.x,z:e.z}),this.palPlay(e)):this.award(`${e.def.name} likes that`,30,{x:e.x,z:e.z,stat:"pal"})):(e.misses++,e.step=0,e.hearts=0,e.hintT=6,this.ev("meh",{x:e.x,z:e.z,id:e.id,name:e.def.name,want:i}),e.misses>=3&&(e.state="sulk",e.st=0,e.coolT=20,this.ev("sulk",{id:e.id,name:e.def.name,x:e.x,z:e.z}))),!0}palPlay(t){this.startChase(t)}startChase(t){t.state="chase",t.st=0,t.chaseT=8,t.chaseAcc=0,this.ev("chase",{id:t.id,name:t.def.name})}updateSummer(t){this.updateDogs(t),this.updateSquirrels(t),this.updatePigeons(t),this.updateSprinklers(t),this.updateFrisbee(t)}dogWander(t){let e=this.r;return{x:de.x0+3+e()*(de.x1-de.x0-6),z:de.z0+3+e()*(de.z1-de.z0-6)}}updateDogs(t){let e=this.shiba,n=this.r;for(let i of this.dogs){i.st+=t,i.coolT>0&&(i.coolT-=t),i.wag>0&&(i.wag-=t),i.hintT>0&&(i.hintT-=t),i.bark>0&&(i.bark-=t);let r=Ae(i,e),a=i.def.shape.size,o=i.x,l=i.z,c=0;if(i.state==="chase"?(i.chaseT-=t,o=e.x,l=e.z,c=Math.max(4.5,Math.min(e.speed*.92,9)),r<1&&(c=0),r<6&&(i.chaseAcc+=t,i.chaseAcc>=1&&(i.chaseAcc=0,this.award("Chase!",15,{x:i.x,z:i.z}))),i.chaseT<=0&&(i.state="happy",i.st=0,this.stat("chase"),this.award("What a game!",40,{x:i.x,z:i.z}))):i.state==="happy"?i.st>1.5&&(i.state="walk",i.coolT=12):i.state==="meet"?(i.yaw+=Nn(i.yaw,Math.atan2(e.x-i.x,e.z-i.z))*Math.min(1,t*6),(r>6||i.st>9)&&(i.state="walk",i.coolT=2)):i.state==="sulk"?(i.st>2.5&&(i.state="walk"),i.owner||(o=i.x+(i.x-e.x),l=i.z+(i.z-e.z),c=2)):r<3.2&&i.coolT<=0&&e.state!=="carried"&&(i.state="meet",i.st=0,i.step=0,this.ev("dogNotice",{id:i.id,name:i.def.name,x:i.x,z:i.z,best:i.best})),i.owner&&i.state!=="chase"){let u=i.owner,p=1.6+a*.6,f=u.x-Math.sin(u.yaw)*p+Math.cos(u.yaw)*.9,d=u.z-Math.cos(u.yaw)*p-Math.sin(u.yaw)*.9;if(i.state==="meet")Math.hypot(e.x-u.x,e.z-u.z)<3.8&&(o=i.x+(e.x-i.x)*.2,l=i.z+(e.z-i.z)*.2,c=r>1.8?2:0);else{o=f,l=d;let _=Math.hypot(o-i.x,l-i.z);c=_>.3?Math.min(6,_*3):0}}else if(!i.owner&&(i.state==="walk"||i.state==="sulk")){if(Math.hypot(i.tx-i.x,i.tz-i.z)<.6||i.st>7){i.st=0;let u=this.dogWander(i);i.tx=u.x,i.tz=u.z}i.state==="walk"&&(o=i.tx,l=i.tz,c=n()<.002?0:2.4)}else i.state==="meet"&&!i.owner&&(o=e.x,l=e.z,c=r>1.8?2.5:0);let h=Math.hypot(o-i.x,l-i.z);if(c>0&&h>.05){let u=Math.min(h,c*t),p=i.x+(o-i.x)/h*u,f=i.z+(l-i.z)/h*u,d=this.W.collide(p,f,.35*a),_=this.W.groundAt(d.x,d.z);_!==Et.POND&&_!==Et.BLDG&&(i.x=d.x,i.z=d.z),i.state!=="meet"&&(i.yaw+=Nn(i.yaw,Math.atan2(o-i.x,l-i.z))*Math.min(1,t*8)),i.speed=c,i.walkPh+=t*c*2.6/Math.max(.5,i.def.shape.leg+.3)}else i.speed=0;if((i.state==="happy"||i.wag>1.2)&&i.y<=0&&(i.vy=3.5),(i.y>0||i.vy>0)&&(i.vy-=Mc*t,i.y+=i.vy*t,i.y<0&&(i.y=0,i.vy=0)),r<.8+.3*a&&r>.001){let u=(.8+.3*a-r)*.5;i.x+=(i.x-e.x)/r*u,i.z+=(i.z-e.z)/r*u}}}updateSquirrels(t){let e=this.shiba,n=this.r;for(let i of this.squirrels){i.st+=t;let r=Math.hypot(i.x-e.x,i.z-e.z);if(i.state==="forage")if(r<6.5&&e.speed>2.5)i.state="flee",i.st=0,this.ev("squeak",{x:i.x,z:i.z});else{if(i.st>1.5+n()*2){i.st=0;let a=n()*hn,o=2+n()*4;i.tx=i.tree.x+Math.cos(a)*o,i.tz=i.tree.z+Math.sin(a)*o}this.moveCritter(i,i.tx,i.tz,2.2,t)}else i.state==="flee"?this.moveCritter(i,i.tree.x,i.tree.z,8.5,t,.6)&&(i.state="climb",i.st=0):i.state==="climb"?(i.y=Math.min(3.2,i.y+t*5),!i.awarded&&Math.hypot(i.tree.x-e.x,i.tree.z-e.z)<2.6&&(i.awarded=!0,this.award("Treed it!",40,{stat:"treed",x:i.tree.x,z:i.tree.z})),i.y>=3.2&&(i.state="up",i.st=0)):i.state==="up"?(!i.awarded&&Math.hypot(i.tree.x-e.x,i.tree.z-e.z)<2.4&&(i.awarded=!0,this.award("Treed it!",40,{stat:"treed",x:i.tree.x,z:i.tree.z})),i.st>9&&Math.hypot(i.tree.x-e.x,i.tree.z-e.z)>7&&(i.state="down",i.st=0)):i.state==="down"&&(i.y=Math.max(0,i.y-t*3),i.y<=0&&(i.state="forage",i.st=0,i.awarded=!1,i.x=i.tree.x+.8,i.z=i.tree.z+.6,i.tx=i.x+2,i.tz=i.z));i.hop+=t*12}}updatePigeons(t){let e=this.shiba,n=this.r;for(let i of this.pigeons)if(i.st+=t,i.state==="peck")Math.hypot(i.x-e.x,i.z-e.z)<2.6&&e.speed>2?this.flyPigeon(i,!1):i.st>1+n()*3&&(i.st=0,i.yaw=n()*hn);else if(i.state==="fly")i.x+=i.vx*t,i.z+=i.vz*t,i.y+=i.vy*t,i.vy=Math.max(1.5,i.vy-t*2),i.st>3&&(i.state="away",i.st=0);else if(i.state==="away")i.st>14&&Math.hypot(i.hx-e.x,i.hz-e.z)>8&&(i.state="land",i.st=0,i.x=i.hx+(n()-.5)*10,i.z=i.hz-6,i.y=8);else if(i.state==="land"){let r=Math.hypot(i.hx-i.x,i.hz-i.z),a=Math.min(1,t*1.5);i.x+=(i.hx-i.x)*a,i.z+=(i.hz-i.z)*a,i.y+=(0-i.y)*a,i.yaw=Math.atan2(i.hx-i.x,i.hz-i.z),r<.2&&i.y<.1&&(i.state="peck",i.y=0,i.st=0)}}updateSprinklers(t){let e=this.shiba;for(let n of this.sprinklers)n.t+=t,n.ang+=t*1.6,Math.hypot(n.x-e.x,n.z-e.z)<4.2&&!e.carried&&(e.wet<=0&&this.ev("wet"),e.wet=12,e.speed>4&&(e.sprT+=t,e.sprT>.6&&(e.sprT=0,this.award("Sprinkler Zoom!",14,{stat:"sprinkler"}))))}updateFrisbee(t){let e=this.shiba,n=this.thrower;if(n){n.yaw+=Nn(n.yaw,Math.atan2(e.x-n.x,e.z-n.z))*Math.min(1,t*3);let r=Ae(n,e);this.frisbee||(n.throwT-=t,n.throwT<=0&&r<20&&r>5&&!this.attract&&this.phase==="walk"?(this.throwFrisbee(n),n.throwT=12):n.throwT<=0&&(n.throwT=2)),r<9&&(e.state!=="move"||e.air)&&(n.watchT=Math.max(n.watchT,2))}let i=this.frisbee;if(i)if(i.t+=t,i.state==="fly"){let r=Math.min(1,i.t/i.T);i.x=i.x0+(i.x1-i.x0)*r,i.z=i.z0+(i.z1-i.z0)*r,i.y=1.5+2.2*Math.sin(r*Math.PI)*(1-r*.4)-r*.6,i.spin+=t*20;let a=Math.hypot(e.x-i.x,e.z-i.z);r>.55&&a<1.5&&e.air&&Math.abs(e.y+.7-i.y)<1.1?(i.state="held",i.t=0,this.award("Frisbee Catch!",80,{stat:"frisbee"}),this.ev("frisbeeCatch",{x:e.x,z:e.z})):r>=1&&(i.state="ground",i.t=0,i.y=.05,this.ev("frisbeeLand",{x:i.x,z:i.z}))}else i.state==="held"?(i.x=e.x+Math.sin(e.yaw)*.7,i.z=e.z+Math.cos(e.yaw)*.7,i.y=e.y+.55,n&&Ae(e,n)<2.5?(this.award("Good Return!",40,{}),n.react=1.2,n.reactKind="cheer",this.frisbee=null):i.t>10&&(this.frisbee=null)):i.state==="ground"&&i.t>4&&(this.frisbee=null)}moveCritter(t,e,n,i,r,a=.2){let o=Math.hypot(e-t.x,n-t.z);if(o<a)return!0;let l=Math.min(o,i*r);return t.x+=(e-t.x)/o*l,t.z+=(n-t.z)/o*l,t.yaw=Math.atan2(e-t.x,n-t.z),!1}flyPigeon(t,e){t.state="fly",t.st=0;let n=this.shiba,i=Math.atan2(t.x-n.x,t.z-n.z)+(this.r()-.5)*1.2;t.vx=Math.sin(i)*6,t.vz=Math.cos(i)*6,t.vy=4,t.yaw=i,this.ev("flap",{x:t.x,z:t.z}),this.award(e?"Pigeon Panic":"Pigeon Scatter",5,{stat:"pigeon",x:t.x,z:t.z})}throwFrisbee(t){let e=this.shiba,n=Ae(t,e),i=1.3+n*.04,r=e.x+e.vx*i*.6,a=e.z+e.vz*i*.6;this.frisbee={state:"fly",x0:t.x,z0:t.z,x1:r,z1:a,x:t.x,z:t.z,y:1.5,t:0,T:i,spin:0},t.react=.8,t.reactKind="throw",this.ev("frisbeeThrow",{x:t.x,z:t.z})}setThread(t,e,n={}){let i=this.shiba,r=eo(this.W,i.x,i.z,e.x,e.z);this.thread=Object.assign({kind:t,target:e,pts:r,len:no(r),t:0,redo:2.5,col:16766826,icon:"\u2728",label:""},n),this.threadVer++,this.ev("thread",{kind:t,x:i.x,z:i.z,label:this.thread.label})}threadDone(){this.thread&&(this.ev("threadDone",{kind:this.thread.kind}),this.thread=null,this.threadVer++)}prizeFor(){let t=this.r,e=Dn.filter(a=>(a.where||"park")==="park"),n=e.filter(a=>!a.egg&&!this.curioHave[a.id]&&!this.curiosFound.includes(a.id)),i=e.filter(a=>a.egg);return t()<.12||!n.length?i[Math.floor(t()*i.length)]:n[Math.floor(t()*n.length)]}wispSpot(t){let e=this.shiba;return bc(this.W,this.r,e.x,e.z,t?9:26,t?20:55)}sniffWisp(){let t=this.wisp,e=this.shiba;if(!t||Ae(t,e)>2.8||this.thread)return!1;let n=this.prizeFor();if(this.wisp=null,!n)return!1;let i=this.wispSpot(!1)||this.wispSpot(!0);return i?(this.prize={x:i.x,z:i.z,def:n},this.setThread("prize",this.prize,{col:16766826,icon:n.icon,label:n.egg?"Something rare...":"A curious smell"}),this.award("Caught a scent!",20,{trick:!1,stat:"scent"}),!0):!1}updateScent(t){if(this.attract||this.phase==="carried")return;let e=this.shiba;if(!this.thread&&!this.wisp&&(this.wispT-=t,this.wispT<=0)){this.wispT=30+this.r()*20;let i=this.wispSpot(!0);i&&(this.wisp={x:i.x,z:i.z,t:0},this.ev("wisp",{x:i.x,z:i.z}))}this.wisp&&(this.wisp.t+=t,this.wisp.t>40&&Ae(this.wisp,e)>15&&(this.wisp=null));let n=this.thread;if(n){if(n.t+=t,n.redo-=t,n.redo<=0){n.redo=2.5;let i=eo(this.W,e.x,e.z,n.target.x,n.target.z);n.pts=i,n.len=no(i),this.threadVer++}if(n.kind==="prize"&&Ae(e,this.prize)<1.9){let i=this.prize.def;this.prize=null,this.threadDone();let r=!i.egg&&!this.curioHave[i.id]&&!this.curiosFound.includes(i.id);this.curiosFound.includes(i.id)||this.curiosFound.push(i.id),this.stat("curio"),this.award(i.name+"!",i.egg?250:120,{trick:!1}),this.ev("curio",{x:e.x,z:e.z,id:i.id,name:i.name,icon:i.icon,egg:!!i.egg,first:r,line:i.line})}}}results(){let t=Math.floor(this.score/20);return{score:this.score,treats:t,stats:{...this.stats},found:[...this.found],newPals:[...this.newPals],maxCombo:this.maxCombo,brakes:this.brakes,mode:this.mode,time:this.t,curios:[...this.curiosFound]}}};var vf=0,Sc=1,bf=2;var tu=1,Nl=2,Kn=3,yi=0,nn=1,pn=2,mi=0,gi=1,Gi=2,Ec=3,Tc=4,Mf=5,Fi=100,wf=101,Sf=102,Ac=103,Rc=104,Ef=200,Tf=201,Af=202,Rf=203,Vo=204,Go=205,Cf=206,Pf=207,Lf=208,If=209,zf=210,Df=211,Nf=212,Uf=213,kf=214,Of=0,Ff=1,Bf=2,Qr=3,Hf=4,Vf=5,Gf=6,Wf=7,Ul=0,Xf=1,$f=2,xi=0,qf=1,Yf=2,Zf=3,kl=4,Jf=5,Kf=6,jf=7;var eu=300,bs=301,Ms=302,Wo=303,Xo=304,Ca=306,$o=1e3,Rn=1001,qo=1002,He=1003,Cc=1004;var Gs=1005;var en=1006,so=1007;var Qn=1008;var _i=1009,Qf=1010,td=1011,Ol=1012,nu=1013,pi=1014,kn=1015,tr=1016,iu=1017,su=1018,Hi=1020,ed=1021,Cn=1023,nd=1024,id=1025,Vi=1026,ws=1027,ru=1028,au=1029,sd=1030,ou=1031,lu=1033,ro=33776,ao=33777,oo=33778,lo=33779,Pc=35840,Lc=35841,Ic=35842,zc=35843,cu=36196,Dc=37492,Nc=37496,Uc=37808,kc=37809,Oc=37810,Fc=37811,Bc=37812,Hc=37813,Vc=37814,Gc=37815,Wc=37816,Xc=37817,$c=37818,qc=37819,Yc=37820,Zc=37821,co=36492,Jc=36494,Kc=36495,rd=36283,jc=36284,Qc=36285,th=36286;var ta=2300,ea=2301,ho=2302,eh=2400,nh=2401,ih=2402;var ad=3200,od=3201,hu=0,ld=1,di="",dn="srgb",Ei="srgb-linear",Fl="display-p3",Pa="display-p3-linear",na="linear",pe="srgb",ia="rec709",sa="p3";var Qi=7680;var sh=519,cd=512,hd=513,ud=514,uu=515,fd=516,dd=517,pd=518,md=519,rh=35044;var ah="300 es",Yo=1035,ti=2e3,ra=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,Zo=180/Math.PI;function fr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Ve(s,t,e){return Math.max(t,Math.min(e,s))}function gd(s,t){return(s%t+t)%t}function fo(s,t,e){return(1-e)*s+e*t}function oh(s){return(s&s-1)===0&&s!==0}function Jo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Ws(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ct=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class s{constructor(t,e,n,i,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],_=i[0],m=i[3],g=i[6],y=i[1],x=i[4],b=i[7],A=i[2],E=i[5],T=i[8];return r[0]=a*_+o*y+l*A,r[3]=a*m+o*x+l*E,r[6]=a*g+o*b+l*T,r[1]=c*_+h*y+u*A,r[4]=c*m+h*x+u*E,r[7]=c*g+h*b+u*T,r[2]=p*_+f*y+d*A,r[5]=p*m+f*x+d*E,r[8]=p*g+f*b+d*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,p=o*l-h*r,f=c*r-a*l,d=e*u+n*p+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=p*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(po.makeScale(t,e)),this}rotate(t){return this.premultiply(po.makeRotation(-t)),this}translate(t,e){return this.premultiply(po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},po=new Ht;function fu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xd(){let s=aa("canvas");return s.style.display="block",s}var lh={};function _d(s){s in lh||(lh[s]=!0,console.warn(s))}var ch=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),hh=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ar={[Ei]:{transfer:na,primaries:ia,toReference:s=>s,fromReference:s=>s},[dn]:{transfer:pe,primaries:ia,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Pa]:{transfer:na,primaries:sa,toReference:s=>s.applyMatrix3(hh),fromReference:s=>s.applyMatrix3(ch)},[Fl]:{transfer:pe,primaries:sa,toReference:s=>s.convertSRGBToLinear().applyMatrix3(hh),fromReference:s=>s.applyMatrix3(ch).convertLinearToSRGB()}},yd=new Set([Ei,Pa]),ae={enabled:!0,_workingColorSpace:Ei,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!yd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=Ar[t].toReference,i=Ar[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Ar[s].primaries},getTransfer:function(s){return s===di?na:Ar[s].transfer}};function ys(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mo(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ts,oa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ts===void 0&&(ts=aa("canvas")),ts.width=t.width,ts.height=t.height;let n=ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vd=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=fr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(go(i[a].image)):r.push(go(i[a]))}else r=go(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function go(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?oa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bd=0,sn=class s extends vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Rn,i=Rn,r=en,a=Qn,o=Cn,l=_i,c=s.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=fr(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $o:t.x=t.x-Math.floor(t.x);break;case Rn:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $o:t.y=t.y-Math.floor(t.y);break;case Rn:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=eu;sn.DEFAULT_ANISOTROPY=1;var Oe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,b=(f+1)/2,A=(g+1)/2,E=(h+p)/4,T=(u+_)/4,P=(d+m)/4;return x>b&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=T/n):b>A?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=P/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=T/r,i=P/r),this.set(n,i,r,e),this}let y=Math.sqrt((m-d)*(m-d)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-_)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+g-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new sn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ei=class extends Ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ca=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jo=class extends sn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[a+0],f=r[a+1],d=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=d,t[e+3]=_;return}if(u!==_||l!==p||c!==f||h!==d){let m=1-o,g=l*p+c*f+h*d+u*_,y=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let A=Math.sqrt(x),E=Math.atan2(A,g*y);m=Math.sin(m*E)/A,o=Math.sin(o*E)/A}let b=o*y;if(l=l*m+p*b,c=c*m+f*b,h=h*m+d*b,u=u*m+_*b,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],p=r[a+1],f=r[a+2],d=r[a+3];return t[e]=o*d+h*u+l*f-c*p,t[e+1]=l*d+h*p+c*u-o*f,t[e+2]=c*d+h*f+o*p-l*u,t[e+3]=h*d-o*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),p=l(n/2),f=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=i*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xo.copy(this).projectOnVector(t),this.sub(xo)}reflect(t){return this.sub(xo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xo=new C,uh=new On,ni=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Cr.subVectors(this.max,Xs),es.subVectors(t.a,Xs),ns.subVectors(t.b,Xs),is.subVectors(t.c,Xs),oi.subVectors(ns,es),li.subVectors(is,ns),Ii.subVectors(es,is);let e=[0,-oi.z,oi.y,0,-li.z,li.y,0,-Ii.z,Ii.y,oi.z,0,-oi.x,li.z,0,-li.x,Ii.z,0,-Ii.x,-oi.y,oi.x,0,-li.y,li.x,0,-Ii.y,Ii.x,0];return!_o(e,es,ns,is,Cr)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,es,ns,is,Cr))?!1:(Pr.crossVectors(oi,li),e=[Pr.x,Pr.y,Pr.z],_o(e,es,ns,is,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$n=[new C,new C,new C,new C,new C,new C,new C,new C],En=new C,Rr=new ni,es=new C,ns=new C,is=new C,oi=new C,li=new C,Ii=new C,Xs=new C,Cr=new C,Pr=new C,zi=new C;function _o(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){zi.fromArray(s,r);let o=i.x*Math.abs(zi.x)+i.y*Math.abs(zi.y)+i.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Md=new ni,$s=new C,yo=new C,bi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($s,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(yo)),this.expandByPoint($s.copy(t.center).sub(yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new C,vo=new C,Lr=new C,ci=new C,bo=new C,Ir=new C,Mo=new C,ha=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){vo.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(vo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=ci.dot(this.direction),l=-ci.dot(Lr),c=ci.lengthSq(),h=Math.abs(1-a*a),u,p,f,d;if(h>0)if(u=a*l-o,p=a*o-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let _=1/h;u*=_,p*=_,f=u*(u+a*p+2*o)+p*(a*u+p+2*l)+c}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vo).addScaledVector(Lr,p),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,r){bo.subVectors(e,t),Ir.subVectors(n,t),Mo.crossVectors(bo,Ir);let a=this.direction.dot(Mo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ci.subVectors(this.origin,t);let l=o*this.direction.dot(Ir.crossVectors(ci,Ir));if(l<0)return null;let c=o*this.direction.dot(bo.cross(ci));if(c<0||l+c>a)return null;let h=-o*ci.dot(Mo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},me=class s{constructor(t,e,n,i,r,a,o,l,c,h,u,p,f,d,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,p,f,d,_,m)}set(t,e,n,i,r,a,o,l,c,h,u,p,f,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=p,g[3]=f,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/ss.setFromMatrixColumn(t,0).length(),r=1/ss.setFromMatrixColumn(t,1).length(),a=1/ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,d=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+d*c,e[5]=p-_*c,e[9]=-o*l,e[2]=_-p*c,e[6]=d+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,d=c*h,_=c*u;e[0]=p+_*o,e[4]=d*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-d,e[6]=_+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,d=c*h,_=c*u;e[0]=p-_*o,e[4]=-a*u,e[8]=d+f*o,e[1]=f+d*o,e[5]=a*h,e[9]=_-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*h,f=a*u,d=o*h,_=o*u;e[0]=l*h,e[4]=d*c-f,e[8]=p*c+_,e[1]=l*u,e[5]=_*c+p,e[9]=f*c-d,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=_-p*u,e[8]=d*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+d,e[10]=p-_*u}else if(t.order==="XZY"){let p=a*l,f=a*c,d=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+_,e[5]=a*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=o*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wd,t,Sd)}lookAt(t,e,n){let i=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),hi.crossVectors(n,un),hi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),hi.crossVectors(n,un)),hi.normalize(),zr.crossVectors(un,hi),i[0]=hi.x,i[4]=zr.x,i[8]=un.x,i[1]=hi.y,i[5]=zr.y,i[9]=un.y,i[2]=hi.z,i[6]=zr.z,i[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],_=n[6],m=n[10],g=n[14],y=n[3],x=n[7],b=n[11],A=n[15],E=i[0],T=i[4],P=i[8],D=i[12],v=i[1],S=i[5],U=i[9],V=i[13],L=i[2],G=i[6],B=i[10],Y=i[14],$=i[3],Z=i[7],tt=i[11],st=i[15];return r[0]=a*E+o*v+l*L+c*$,r[4]=a*T+o*S+l*G+c*Z,r[8]=a*P+o*U+l*B+c*tt,r[12]=a*D+o*V+l*Y+c*st,r[1]=h*E+u*v+p*L+f*$,r[5]=h*T+u*S+p*G+f*Z,r[9]=h*P+u*U+p*B+f*tt,r[13]=h*D+u*V+p*Y+f*st,r[2]=d*E+_*v+m*L+g*$,r[6]=d*T+_*S+m*G+g*Z,r[10]=d*P+_*U+m*B+g*tt,r[14]=d*D+_*V+m*Y+g*st,r[3]=y*E+x*v+b*L+A*$,r[7]=y*T+x*S+b*G+A*Z,r[11]=y*P+x*U+b*B+A*tt,r[15]=y*D+x*V+b*Y+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],d=t[3],_=t[7],m=t[11],g=t[15];return d*(+r*l*u-i*c*u-r*o*p+n*c*p+i*o*f-n*l*f)+_*(+e*l*f-e*c*p+r*a*p-i*a*f+i*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+g*(-i*o*h-e*l*u+e*o*p+i*a*u-n*a*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],d=t[12],_=t[13],m=t[14],g=t[15],y=u*m*c-_*p*c+_*l*f-o*m*f-u*l*g+o*p*g,x=d*p*c-h*m*c-d*l*f+a*m*f+h*l*g-a*p*g,b=h*_*c-d*u*c+d*o*f-a*_*f-h*o*g+a*u*g,A=d*u*l-h*_*l-d*o*p+a*_*p+h*o*m-a*u*m,E=e*y+n*x+i*b+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return t[0]=y*T,t[1]=(_*p*r-u*m*r-_*i*f+n*m*f+u*i*g-n*p*g)*T,t[2]=(o*m*r-_*l*r+_*i*c-n*m*c-o*i*g+n*l*g)*T,t[3]=(u*l*r-o*p*r-u*i*c+n*p*c+o*i*f-n*l*f)*T,t[4]=x*T,t[5]=(h*m*r-d*p*r+d*i*f-e*m*f-h*i*g+e*p*g)*T,t[6]=(d*l*r-a*m*r-d*i*c+e*m*c+a*i*g-e*l*g)*T,t[7]=(a*p*r-h*l*r+h*i*c-e*p*c-a*i*f+e*l*f)*T,t[8]=b*T,t[9]=(d*u*r-h*_*r-d*n*f+e*_*f+h*n*g-e*u*g)*T,t[10]=(a*_*r-d*o*r+d*n*c-e*_*c-a*n*g+e*o*g)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*T,t[12]=A*T,t[13]=(h*_*i-d*u*i+d*n*p-e*_*p-h*n*m+e*u*m)*T,t[14]=(d*o*i-a*_*i-d*n*l+e*_*l+a*n*m-e*o*m)*T,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*p+e*o*p)*T,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,p=r*c,f=r*h,d=r*u,_=a*h,m=a*u,g=o*u,y=l*c,x=l*h,b=l*u,A=n.x,E=n.y,T=n.z;return i[0]=(1-(_+g))*A,i[1]=(f+b)*A,i[2]=(d-x)*A,i[3]=0,i[4]=(f-b)*E,i[5]=(1-(p+g))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(d+x)*T,i[9]=(m-y)*T,i[10]=(1-(p+_))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=ss.set(i[0],i[1],i[2]).length(),a=ss.set(i[4],i[5],i[6]).length(),o=ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);let c=1/r,h=1/a,u=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,e.setFromRotationMatrix(Tn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ti){let l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),f,d;if(o===ti)f=-(a+r)/(a-r),d=-2*a*r/(a-r);else if(o===ra)f=-a/(a-r),d=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ti){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),p=(e+t)*c,f=(n+i)*h,d,_;if(o===ti)d=(a+r)*u,_=-2*u;else if(o===ra)d=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ss=new C,Tn=new me,wd=new C(0,0,0),Sd=new C(1,1,1),hi=new C,zr=new C,un=new C,fh=new me,dh=new On,Fn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ed=0,ph=new C,rs=new On,Yn=new me,Dr=new C,qs=new C,Td=new C,Ad=new On,mh=new C(1,0,0),gh=new C(0,1,0),xh=new C(0,0,1),Rd={type:"added"},Cd={type:"removed"},wo={type:"childadded",child:null},So={type:"childremoved",child:null},ze=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new C,e=new Fn,n=new On,i=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new Ht}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.multiply(rs),this}rotateOnWorldAxis(t,e){return rs.setFromAxisAngle(t,e),this.quaternion.premultiply(rs),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(qs,Dr,this.up):Yn.lookAt(Dr,qs,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),rs.setFromRotationMatrix(Yn),this.quaternion.premultiply(rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Rd),wo.child=t,this.dispatchEvent(wo),wo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),So.child=t,this.dispatchEvent(So),So.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,t,Td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ze.DEFAULT_UP=new C(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new C,Zn=new C,Eo=new C,Jn=new C,as=new C,os=new C,_h=new C,To=new C,Ao=new C,Ro=new C,gs=class s{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),An.subVectors(t,e),i.cross(An);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){An.subVectors(i,e),Zn.subVectors(n,e),Eo.subVectors(t,e);let a=An.dot(An),o=An.dot(Zn),l=An.dot(Eo),c=Zn.dot(Zn),h=Zn.dot(Eo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-o*h)*p,d=(a*h-o*l)*p;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(a,Jn.y),l.addScaledVector(o,Jn.z),l)}static isFrontFacing(t,e,n,i){return An.subVectors(n,e),Zn.subVectors(t,e),An.cross(Zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),An.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;as.subVectors(i,n),os.subVectors(r,n),To.subVectors(t,n);let l=as.dot(To),c=os.dot(To);if(l<=0&&c<=0)return e.copy(n);Ao.subVectors(t,i);let h=as.dot(Ao),u=os.dot(Ao);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(as,a);Ro.subVectors(t,r);let f=as.dot(Ro),d=os.dot(Ro);if(d>=0&&f<=d)return e.copy(r);let _=f*c-l*d;if(_<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(os,o);let m=h*d-f*u;if(m<=0&&u-h>=0&&f-d>=0)return _h.subVectors(r,i),o=(u-h)/(u-h+(f-d)),e.copy(i).addScaledVector(_h,o);let g=1/(m+_+p);return a=_*g,o=p*g,e.copy(n).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function Co(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=gd(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Co(a,r,t+1/3),this.g=Co(a,r,t),this.b=Co(a,r,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=du[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=mo(t.r),this.g=mo(t.g),this.b=mo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ae.fromWorkingColorSpace(Ze.copy(this),t),Math.round(Ve(Ze.r*255,0,255))*65536+Math.round(Ve(Ze.g*255,0,255))*256+Math.round(Ve(Ze.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,i=Ze.g,r=Ze.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=dn){ae.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,i=Ze.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Nr);let n=fo(ui.h,Nr.h,e),i=fo(ui.s,Nr.s,e),r=fo(ui.l,Nr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Lt;Lt.NAMES=du;var Pd=0,Mi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=gi,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=Go,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gi&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==Go&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ii=class extends Mi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Le=new C,Ur=new ct,Ie=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return _d("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rh&&(t.usage=this.usage),t}};var fa=class extends Ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends Ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Ie{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ld=0,yn=new me,Po=new ze,ls=new C,fn=new ni,Ys=new ni,ke=new C,Re=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fu(t)?da:fa)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Po.lookAt(t),Po.updateMatrix(),this.applyMatrix4(Po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(fn.min,Ys.min),fn.expandByPoint(ke),ke.addVectors(fn.max,Ys.max),fn.expandByPoint(ke)):(fn.expandByPoint(Ys.min),fn.expandByPoint(Ys.max))}fn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(ls.fromBufferAttribute(t,c),ke.add(ls)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ie(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new C,l[P]=new C;let c=new C,h=new C,u=new C,p=new ct,f=new ct,d=new ct,_=new C,m=new C;function g(P,D,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,v),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,v),h.sub(c),u.sub(c),f.sub(p),d.sub(p);let S=1/(f.x*d.y-d.x*f.y);isFinite(S)&&(_.copy(h).multiplyScalar(d.y).addScaledVector(u,-f.y).multiplyScalar(S),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-d.x).multiplyScalar(S),o[P].add(_),o[D].add(_),o[v].add(_),l[P].add(m),l[D].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,D=y.length;P<D;++P){let v=y[P],S=v.start,U=v.count;for(let V=S,L=S+U;V<L;V+=3)g(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let x=new C,b=new C,A=new C,E=new C;function T(P){A.fromBufferAttribute(i,P),E.copy(A);let D=o[P];x.copy(D),x.sub(A.multiplyScalar(A.dot(D))).normalize(),b.crossVectors(E,D);let S=b.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,S)}for(let P=0,D=y.length;P<D;++P){let v=y[P],S=v.start,U=v.count;for(let V=S,L=S+U;V<L;V+=3)T(t.getX(V+0)),T(t.getX(V+1)),T(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),_=t.getX(p+1),m=t.getX(p+2);i.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)p[d++]=c[f++]}return new Ie(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new me,Di=new ha,kr=new bi,vh=new C,cs=new C,hs=new C,us=new C,Lo=new C,Or=new C,Fr=new ct,Br=new ct,Hr=new ct,bh=new C,Mh=new C,wh=new C,Vr=new C,Gr=new C,qt=class extends ze{constructor(t=new Re,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Or.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Lo.fromBufferAttribute(u,t),a?Or.addScaledVector(Lo,h):Or.addScaledVector(Lo.sub(e),h))}e.add(Or)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(kr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(kr,vh)===null||Di.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),Di.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,_=p.length;d<_;d++){let m=p[d],g=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,A=x;b<A;b+=3){let E=o.getX(b),T=o.getX(b+1),P=o.getX(b+2);i=Wr(this,g,t,n,c,h,u,E,T,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=d,g=_;m<g;m+=3){let y=o.getX(m),x=o.getX(m+1),b=o.getX(m+2);i=Wr(this,a,t,n,c,h,u,y,x,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,_=p.length;d<_;d++){let m=p[d],g=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=y,A=x;b<A;b+=3){let E=b,T=b+1,P=b+2;i=Wr(this,g,t,n,c,h,u,E,T,P),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=d,g=_;m<g;m+=3){let y=m,x=m+1,b=m+2;i=Wr(this,a,t,n,c,h,u,y,x,b),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Id(s,t,e,n,i,r,a,o){let l;if(t.side===nn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===yi,o),l===null)return null;Gr.copy(o),Gr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Gr);return c<e.near||c>e.far?null:{distance:c,point:Gr.clone(),object:s}}function Wr(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,cs),s.getVertexPosition(l,hs),s.getVertexPosition(c,us);let h=Id(s,t,e,n,cs,hs,us,Vr);if(h){i&&(Fr.fromBufferAttribute(i,o),Br.fromBufferAttribute(i,l),Hr.fromBufferAttribute(i,c),h.uv=gs.getInterpolation(Vr,cs,hs,us,Fr,Br,Hr,new ct)),r&&(Fr.fromBufferAttribute(r,o),Br.fromBufferAttribute(r,l),Hr.fromBufferAttribute(r,c),h.uv1=gs.getInterpolation(Vr,cs,hs,us,Fr,Br,Hr,new ct)),a&&(bh.fromBufferAttribute(a,o),Mh.fromBufferAttribute(a,l),wh.fromBufferAttribute(a,c),h.normal=gs.getInterpolation(Vr,cs,hs,us,bh,Mh,wh,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};gs.getNormal(cs,hs,us,u.normal),h.face=u}return h}var Wi=class s extends Re{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],p=0,f=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,i,a,2),d("x","z","y",1,-1,t,n,-e,i,a,3),d("x","y","z",1,-1,t,e,n,i,r,4),d("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(h,3)),this.setAttribute("uv",new ie(u,2));function d(_,m,g,y,x,b,A,E,T,P,D){let v=b/T,S=A/P,U=b/2,V=A/2,L=E/2,G=T+1,B=P+1,Y=0,$=0,Z=new C;for(let tt=0;tt<B;tt++){let st=tt*S-V;for(let ft=0;ft<G;ft++){let Ut=ft*v-U;Z[_]=Ut*y,Z[m]=st*x,Z[g]=L,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[g]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(ft/T),u.push(1-tt/P),Y+=1}}for(let tt=0;tt<P;tt++)for(let st=0;st<T;st++){let ft=p+st+G*tt,Ut=p+st+G*(tt+1),W=p+(st+1)+G*(tt+1),j=p+(st+1)+G*tt;l.push(ft,Ut,j),l.push(Ut,W,j),$+=6}o.addGroup(f,$,D),f+=$,p+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ss(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=Ss(s[e]);for(let i in n)t[i]=n[i]}return t}function zd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function pu(s){return s.getRenderTarget()===null?s.outputColorSpace:ae.workingColorSpace}var Dd={clone:Ss,merge:je},Nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Mi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nd,this.fragmentShader=Ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=zd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},pa=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fi=new C,Sh=new ct,Eh=new ct,Qe=class extends pa{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,Eh),e.subVectors(Eh,Sh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=-90,ds=1,Qo=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(fs,ds,t,e);i.layers=this.layers,this.add(i);let r=new Qe(fs,ds,t,e);r.layers=this.layers,this.add(r);let a=new Qe(fs,ds,t,e);a.layers=this.layers,this.add(a);let o=new Qe(fs,ds,t,e);o.layers=this.layers,this.add(o);let l=new Qe(fs,ds,t,e);l.layers=this.layers,this.add(l);let c=new Qe(fs,ds,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ma=class extends sn{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tl=class extends ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ma(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Wi(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:mi});r.uniforms.tEquirect.value=e;let a=new qt(i,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=en),new Qo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Io=new C,kd=new C,Od=new Ht,jn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Io.subVectors(n,e).cross(kd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Io),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Od.getNormalMatrix(t),i=this.coplanarPoint(Io).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ni=new bi,Xr=new C,er=class{constructor(t=new jn,e=new jn,n=new jn,i=new jn,r=new jn,a=new jn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],p=i[7],f=i[8],d=i[9],_=i[10],m=i[11],g=i[12],y=i[13],x=i[14],b=i[15];if(n[0].setComponents(l-r,p-c,m-f,b-g).normalize(),n[1].setComponents(l+r,p+c,m+f,b+g).normalize(),n[2].setComponents(l+a,p+h,m+d,b+y).normalize(),n[3].setComponents(l-a,p-h,m-d,b-y).normalize(),n[4].setComponents(l-o,p-u,m-_,b-x).normalize(),e===ti)n[5].setComponents(l+o,p+u,m+_,b+x).normalize();else if(e===ra)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Xr.x=i.normal.x>0?t.max.x:t.min.x,Xr.y=i.normal.y>0?t.max.y:t.min.y,Xr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mu(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Fd(s,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,p=c.usage,f=u.byteLength,d=s.createBuffer();s.bindBuffer(h,d),s.bufferData(h,u,p),c.onUploadCallback();let _;if(u instanceof Float32Array)_=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=s.SHORT;else if(u instanceof Uint32Array)_=s.UNSIGNED_INT;else if(u instanceof Int32Array)_=s.INT;else if(u instanceof Int8Array)_=s.BYTE;else if(u instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,u){let p=h.array,f=h._updateRange,d=h.updateRanges;if(s.bindBuffer(u,c),f.count===-1&&d.length===0&&s.bufferSubData(u,0,p),d.length!==0){for(let _=0,m=d.length;_<m;_++){let g=d[_];e?s.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count):s.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p.subarray(g.start,g.start+g.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(u,f.offset*p.BYTES_PER_ELEMENT,p,f.offset,f.count):s.bufferSubData(u,f.offset*p.BYTES_PER_ELEMENT,p.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let p=n.get(c);(!p||p.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var wi=class s extends Re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,p=e/l,f=[],d=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*p-a;for(let x=0;x<c;x++){let b=x*u-r;d.push(b,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let x=y+c*g,b=y+c*(g+1),A=y+1+c*(g+1),E=y+1+c*g;f.push(x,b,E),f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,Zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,up=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`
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
}`,_p=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ip=`uniform bool receiveShadow;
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
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Fp=`struct PhysicalMaterial {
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
}`,Bp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,em=`#ifdef USE_MORPHNORMALS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cm=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,um=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`uniform float scale;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,a0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,d0=`#define TOON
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Bd,alphahash_pars_fragment:Hd,alphamap_fragment:Vd,alphamap_pars_fragment:Gd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:$d,aomap_pars_fragment:qd,batching_pars_vertex:Yd,batching_vertex:Zd,begin_vertex:Jd,beginnormal_vertex:Kd,bsdfs:jd,iridescence_fragment:Qd,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:up,displacementmap_pars_vertex:fp,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:xp,envmap_fragment:_p,envmap_common_pars_fragment:yp,envmap_pars_fragment:vp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:zp,envmap_vertex:Mp,fog_vertex:wp,fog_pars_vertex:Sp,fog_fragment:Ep,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_fragment:Rp,lightmap_pars_fragment:Cp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Lp,lights_pars_begin:Ip,lights_toon_fragment:Dp,lights_toon_pars_fragment:Np,lights_phong_fragment:Up,lights_phong_pars_fragment:kp,lights_physical_fragment:Op,lights_physical_pars_fragment:Fp,lights_fragment_begin:Bp,lights_fragment_maps:Hp,lights_fragment_end:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Wp,logdepthbuf_pars_vertex:Xp,logdepthbuf_vertex:$p,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:jp,morphinstance_vertex:Qp,morphcolor_vertex:tm,morphnormal_vertex:em,morphtarget_pars_vertex:nm,morphtarget_vertex:im,normal_fragment_begin:sm,normal_fragment_maps:rm,normal_pars_fragment:am,normal_pars_vertex:om,normal_vertex:lm,normalmap_pars_fragment:cm,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:um,clearcoat_pars_fragment:fm,iridescence_pars_fragment:dm,opaque_fragment:pm,packing:mm,premultiplied_alpha_fragment:gm,project_vertex:xm,dithering_fragment:_m,dithering_pars_fragment:ym,roughnessmap_fragment:vm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:wm,shadowmap_vertex:Sm,shadowmask_pars_fragment:Em,skinbase_vertex:Tm,skinning_pars_vertex:Am,skinning_vertex:Rm,skinnormal_vertex:Cm,specularmap_fragment:Pm,specularmap_pars_fragment:Lm,tonemapping_fragment:Im,tonemapping_pars_fragment:zm,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:Um,uv_pars_vertex:km,uv_vertex:Om,worldpos_vertex:Fm,background_vert:Bm,background_frag:Hm,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Wm,cube_frag:Xm,depth_vert:$m,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:Jm,equirect_frag:Km,linedashed_vert:jm,linedashed_frag:Qm,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:s0,meshmatcap_frag:r0,meshnormal_vert:a0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:u0,meshtoon_vert:f0,meshtoon_frag:d0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:x0,sprite_vert:_0,sprite_frag:y0},it={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Un={basic:{uniforms:je([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:je([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:je([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:je([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:je([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:je([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:je([it.points,it.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:je([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:je([it.common,it.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:je([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:je([it.sprite,it.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:je([it.common,it.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:je([it.lights,it.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Un.physical={uniforms:je([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var $r={r:0,b:0,g:0},Ui=new Fn,v0=new me;function b0(s,t,e,n,i,r,a){let o=new Lt(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function d(m,g){let y=!1,x=g.isScene===!0?g.background:null;x&&x.isTexture&&(x=(g.backgroundBlurriness>0?e:t).get(x)),x===null?_(o,l):x&&x.isColor&&(_(x,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Ca)?(h===void 0&&(h=new qt(new Wi(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Ss(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ui.copy(g.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(Ui)),h.material.toneMapped=ae.getTransfer(x.colorSpace)!==pe,(u!==x||p!==x.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,p=x.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new qt(new wi(2,2),new vn({name:"BackgroundMaterial",uniforms:Ss(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ae.getTransfer(x.colorSpace)!==pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,f=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,g){m.getRGB($r,pu(s)),n.buffers.color.setClear($r.r,$r.g,$r.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(m,g=1){o.set(m),l=g,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:d}}function M0(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function u(L,G,B,Y,$){let Z=!1;if(a){let tt=_(Y,B,G);c!==tt&&(c=tt,f(c.object)),Z=g(L,Y,B,$),Z&&y(L,Y,B,$)}else{let tt=G.wireframe===!0;(c.geometry!==Y.id||c.program!==B.id||c.wireframe!==tt)&&(c.geometry=Y.id,c.program=B.id,c.wireframe=tt,Z=!0)}$!==null&&e.update($,s.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,P(L,G,B,Y),$!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function p(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function d(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,G,B){let Y=B.wireframe===!0,$=o[L.id];$===void 0&&($={},o[L.id]=$);let Z=$[G.id];Z===void 0&&(Z={},$[G.id]=Z);let tt=Z[Y];return tt===void 0&&(tt=m(p()),Z[Y]=tt),tt}function m(L){let G=[],B=[],Y=[];for(let $=0;$<i;$++)G[$]=0,B[$]=0,Y[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:Y,object:L,attributes:{},index:null}}function g(L,G,B,Y){let $=c.attributes,Z=G.attributes,tt=0,st=B.getAttributes();for(let ft in st)if(st[ft].location>=0){let W=$[ft],j=Z[ft];if(j===void 0&&(ft==="instanceMatrix"&&L.instanceMatrix&&(j=L.instanceMatrix),ft==="instanceColor"&&L.instanceColor&&(j=L.instanceColor)),W===void 0||W.attribute!==j||j&&W.data!==j.data)return!0;tt++}return c.attributesNum!==tt||c.index!==Y}function y(L,G,B,Y){let $={},Z=G.attributes,tt=0,st=B.getAttributes();for(let ft in st)if(st[ft].location>=0){let W=Z[ft];W===void 0&&(ft==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),ft==="instanceColor"&&L.instanceColor&&(W=L.instanceColor));let j={};j.attribute=W,W&&W.data&&(j.data=W.data),$[ft]=j,tt++}c.attributes=$,c.attributesNum=tt,c.index=Y}function x(){let L=c.newAttributes;for(let G=0,B=L.length;G<B;G++)L[G]=0}function b(L){A(L,0)}function A(L,G){let B=c.newAttributes,Y=c.enabledAttributes,$=c.attributeDivisors;B[L]=1,Y[L]===0&&(s.enableVertexAttribArray(L),Y[L]=1),$[L]!==G&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,G),$[L]=G)}function E(){let L=c.newAttributes,G=c.enabledAttributes;for(let B=0,Y=G.length;B<Y;B++)G[B]!==L[B]&&(s.disableVertexAttribArray(B),G[B]=0)}function T(L,G,B,Y,$,Z,tt){tt===!0?s.vertexAttribIPointer(L,G,B,$,Z):s.vertexAttribPointer(L,G,B,Y,$,Z)}function P(L,G,B,Y){if(n.isWebGL2===!1&&(L.isInstancedMesh||Y.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let $=Y.attributes,Z=B.getAttributes(),tt=G.defaultAttributeValues;for(let st in Z){let ft=Z[st];if(ft.location>=0){let Ut=$[st];if(Ut===void 0&&(st==="instanceMatrix"&&L.instanceMatrix&&(Ut=L.instanceMatrix),st==="instanceColor"&&L.instanceColor&&(Ut=L.instanceColor)),Ut!==void 0){let W=Ut.normalized,j=Ut.itemSize,ut=e.get(Ut);if(ut===void 0)continue;let Tt=ut.buffer,_t=ut.type,dt=ut.bytesPerElement,se=n.isWebGL2===!0&&(_t===s.INT||_t===s.UNSIGNED_INT||Ut.gpuType===nu);if(Ut.isInterleavedBufferAttribute){let At=Ut.data,N=At.stride,Fe=Ut.offset;if(At.isInstancedInterleavedBuffer){for(let vt=0;vt<ft.locationSize;vt++)A(ft.location+vt,At.meshPerAttribute);L.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let vt=0;vt<ft.locationSize;vt++)b(ft.location+vt);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let vt=0;vt<ft.locationSize;vt++)T(ft.location+vt,j/ft.locationSize,_t,W,N*dt,(Fe+j/ft.locationSize*vt)*dt,se)}else{if(Ut.isInstancedBufferAttribute){for(let At=0;At<ft.locationSize;At++)A(ft.location+At,Ut.meshPerAttribute);L.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let At=0;At<ft.locationSize;At++)b(ft.location+At);s.bindBuffer(s.ARRAY_BUFFER,Tt);for(let At=0;At<ft.locationSize;At++)T(ft.location+At,j/ft.locationSize,_t,W,j*dt,j/ft.locationSize*At*dt,se)}}else if(tt!==void 0){let W=tt[st];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(ft.location,W);break;case 3:s.vertexAttrib3fv(ft.location,W);break;case 4:s.vertexAttrib4fv(ft.location,W);break;default:s.vertexAttrib1fv(ft.location,W)}}}}E()}function D(){U();for(let L in o){let G=o[L];for(let B in G){let Y=G[B];for(let $ in Y)d(Y[$].object),delete Y[$];delete G[B]}delete o[L]}}function v(L){if(o[L.id]===void 0)return;let G=o[L.id];for(let B in G){let Y=G[B];for(let $ in Y)d(Y[$].object),delete Y[$];delete G[B]}delete o[L.id]}function S(L){for(let G in o){let B=o[G];if(B[L.id]===void 0)continue;let Y=B[L.id];for(let $ in Y)d(Y[$].object),delete Y[$];delete B[L.id]}}function U(){V(),h=!0,c!==l&&(c=l,f(c.object))}function V(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:U,resetDefaultState:V,dispose:D,releaseStatesOfGeometry:v,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:b,disableUnusedAttributes:E}}function w0(s,t,e,n){let i=n.isWebGL2,r;function a(h){r=h}function o(h,u){s.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,p){if(p===0)return;let f,d;if(i)f=s,d="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),d="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[d](r,h,u,p),e.update(u,r,p)}function c(h,u,p){if(p===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let d=0;d<p;d++)this.render(h[d],u[d]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,p);let d=0;for(let _=0;_<p;_++)d+=u[_];e.update(d,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function S0(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),g=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=p>0,b=a||t.has("OES_texture_float"),A=x&&b,E=a?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:p,maxTextureSize:f,maxCubemapSize:d,maxAttributes:_,maxVertexUniforms:m,maxVaryings:g,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:b,floatVertexTextures:A,maxSamples:E}}function E0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new jn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||i;return i=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let d=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||d===null||d.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,x=y*4,b=g.clippingState||null;l.value=b,b=h(d,p,x,f);for(let A=0;A!==x;++A)b[A]=e[A];g.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,d){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,d!==!0||m===null){let g=f+_*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let x=0,b=f;x!==_;++x,b+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function T0(s){let t=new WeakMap;function e(a,o){return o===Wo?a.mapping=bs:o===Xo&&(a.mapping=Ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wo||o===Xo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new tl(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Es=class extends pa{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xs=4,Th=[.125,.215,.35,.446,.526,.582],Bi=20,zo=new Es,Ah=new Lt,Do=null,No=0,Uo=0,Oi=(1+Math.sqrt(5))/2,ps=1/Oi,Rh=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Oi,ps),new C(0,Oi,-ps),new C(ps,0,Oi),new C(-ps,0,Oi),new C(Oi,ps,0),new C(-Oi,ps,0)],ga=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Do=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Do,No,Uo),t.scissorTest=!1,qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===Ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Do=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Uo=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:tr,format:Cn,colorSpace:Ei,depthBuffer:!1},i=Ch(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(r)),this._blurMaterial=R0(r,t,e)}return i}_compileMaterial(t){let e=new qt(this._lodPlanes[0],t);this._renderer.compile(e,zo)}_sceneToCubeUV(t,e,n,i){let o=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,p=h.toneMapping;h.getClearColor(Ah),h.toneMapping=xi,h.autoClear=!1;let f=new ii({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),d=new qt(new Wi,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Ah),_=!0);for(let g=0;g<6;g++){let y=g%3;y===0?(o.up.set(0,l[g],0),o.lookAt(c[g],0,0)):y===1?(o.up.set(0,0,l[g]),o.lookAt(0,c[g],0)):(o.up.set(0,l[g],0),o.lookAt(0,0,c[g]));let x=this._cubeSize;qr(i,y*x,g>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(d,o),h.render(t,o)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=p,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===bs||t.mapping===Ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ph());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new qt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;qr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,zo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Rh[(i-1)%Rh.length];this._blur(t,i-1,i,r,a)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new qt(this._lodPlanes[i],c),p=c.uniforms,f=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Bi-1),_=r/d,m=isFinite(r)?1+Math.floor(h*_):Bi;m>Bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Bi}`);let g=[],y=0;for(let T=0;T<Bi;++T){let P=T/_,D=Math.exp(-P*P/2);g.push(D),T===0?y+=D:T<m&&(y+=2*D)}for(let T=0;T<g.length;T++)g[T]=g[T]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=g,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:x}=this;p.dTheta.value=d,p.mipInt.value=x-n;let b=this._sizeLods[i],A=3*b*(i>x-xs?i-x+xs:0),E=4*(this._cubeSize-b);qr(e,A,E,3*b,2*b),l.setRenderTarget(e),l.render(u,zo)}};function A0(s){let t=[],e=[],n=[],i=s,r=s-xs+1+Th.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>s-xs?l=Th[a-s+xs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,d=6,_=3,m=2,g=1,y=new Float32Array(_*d*f),x=new Float32Array(m*d*f),b=new Float32Array(g*d*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,P=E>2?0:-1,D=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(D,_*d*E),x.set(p,m*d*E);let v=[E,E,E,E,E,E];b.set(v,g*d*E)}let A=new Re;A.setAttribute("position",new Ie(y,_)),A.setAttribute("uv",new Ie(x,m)),A.setAttribute("faceIndex",new Ie(b,g)),t.push(A),i>xs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ch(s,t,e){let n=new ei(s,t,e);return n.texture.mapping=Ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function R0(s,t,e){let n=new Float32Array(Bi),i=new C(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Ph(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bl(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Lh(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function Bl(){return`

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
	`}function C0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Wo||l===Xo,h=l===bs||l===Ms;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new ga(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new ga(s));let p=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function P0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function L0(s,t,e,n){let i={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let d in p.attributes)t.remove(p.attributes[d]);for(let d in p.morphAttributes){let _=p.morphAttributes[d];for(let m=0,g=_.length;m<g;m++)t.remove(_[m])}p.removeEventListener("dispose",a),delete i[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)t.update(p[d],s.ARRAY_BUFFER);let f=u.morphAttributes;for(let d in f){let _=f[d];for(let m=0,g=_.length;m<g;m++)t.update(_[m],s.ARRAY_BUFFER)}}function c(u){let p=[],f=u.index,d=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let x=0,b=y.length;x<b;x+=3){let A=y[x+0],E=y[x+1],T=y[x+2];p.push(A,E,E,T,T,A)}}else if(d!==void 0){let y=d.array;_=d.version;for(let x=0,b=y.length/3-1;x<b;x+=3){let A=x+0,E=x+1,T=x+2;p.push(A,E,E,T,T,A)}}else return;let m=new(fu(p)?da:fa)(p,1);m.version=_;let g=r.get(u);g&&t.remove(g),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function I0(s,t,e,n){let i=n.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,d){s.drawElements(r,d,o,f*l),e.update(d,r,1)}function u(f,d,_){if(_===0)return;let m,g;if(i)m=s,g="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](r,d,o,f*l,_),e.update(d,r,_)}function p(f,d,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<_;g++)this.render(f[g]/l,d[g]);else{m.multiDrawElementsWEBGL(r,d,0,o,f,0,_);let g=0;for(let y=0;y<_;y++)g+=d[y];e.update(g,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function z0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function D0(s,t){return s[0]-t[0]}function N0(s,t){return Math.abs(t[1])-Math.abs(s[1])}function U0(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,a=new Oe,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let p=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,d=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==d){let U=function(){v.dispose(),r.delete(h),h.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();let m=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],E=0;m===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let T=h.attributes.position.count*E,P=1;T>t.maxTextureSize&&(P=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let D=new Float32Array(T*P*4*d),v=new ca(D,T,P,d);v.type=kn,v.needsUpdate=!0;let S=E*4;for(let V=0;V<d;V++){let L=x[V],G=b[V],B=A[V],Y=T*P*4*V;for(let $=0;$<L.count;$++){let Z=$*S;m===!0&&(a.fromBufferAttribute(L,$),D[Y+Z+0]=a.x,D[Y+Z+1]=a.y,D[Y+Z+2]=a.z,D[Y+Z+3]=0),g===!0&&(a.fromBufferAttribute(G,$),D[Y+Z+4]=a.x,D[Y+Z+5]=a.y,D[Y+Z+6]=a.z,D[Y+Z+7]=0),y===!0&&(a.fromBufferAttribute(B,$),D[Y+Z+8]=a.x,D[Y+Z+9]=a.y,D[Y+Z+10]=a.z,D[Y+Z+11]=B.itemSize===4?a.w:1)}}_={count:d,texture:v,size:new ct(T,P)},r.set(h,_),h.addEventListener("dispose",U)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(s,"morphTexture",c.morphTexture,e);else{let m=0;for(let y=0;y<p.length;y++)m+=p[y];let g=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",g),u.getUniforms().setValue(s,"morphTargetInfluences",p)}u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{let f=p===void 0?0:p.length,d=n[h.id];if(d===void 0||d.length!==f){d=[];for(let x=0;x<f;x++)d[x]=[x,0];n[h.id]=d}for(let x=0;x<f;x++){let b=d[x];b[0]=x,b[1]=p[x]}d.sort(N0);for(let x=0;x<8;x++)x<f&&d[x][1]?(o[x][0]=d[x][0],o[x][1]=d[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(D0);let _=h.morphAttributes.position,m=h.morphAttributes.normal,g=0;for(let x=0;x<8;x++){let b=o[x],A=b[0],E=b[1];A!==Number.MAX_SAFE_INTEGER&&E?(_&&h.getAttribute("morphTarget"+x)!==_[A]&&h.setAttribute("morphTarget"+x,_[A]),m&&h.getAttribute("morphNormal"+x)!==m[A]&&h.setAttribute("morphNormal"+x,m[A]),i[x]=E,g+=E):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function k0(s,t,e,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;i.get(p)!==c&&(p.update(),i.set(p,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var xa=class extends sn{constructor(t,e,n,i,r,a,o,l,c,h){if(h=h!==void 0?h:Vi,h!==Vi&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vi&&(n=pi),n===void 0&&h===ws&&(n=Hi),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=l!==void 0?l:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gu=new sn,xu=new xa(1,1);xu.compareFunction=uu;var _u=new ca,yu=new jo,vu=new ma,Ih=[],zh=[],Dh=new Float32Array(16),Nh=new Float32Array(9),Uh=new Float32Array(4);function Cs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ih[i];if(r===void 0&&(r=new Float32Array(i),Ih[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function La(s,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function O0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function F0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function B0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function V0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Uh.set(n),s.uniformMatrix2fv(this.addr,!1,Uh),Ne(e,n)}}function G0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Nh.set(n),s.uniformMatrix3fv(this.addr,!1,Nh),Ne(e,n)}}function W0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Dh.set(n),s.uniformMatrix4fv(this.addr,!1,Dh),Ne(e,n)}}function X0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function Z0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function J0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function K0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function Q0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?xu:gu;e.setTexture2D(t||r,i)}function tg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||yu,i)}function eg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||vu,i)}function ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_u,i)}function ig(s){switch(s){case 5126:return O0;case 35664:return F0;case 35665:return B0;case 35666:return H0;case 35674:return V0;case 35675:return G0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return $0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return K0;case 36296:return j0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(s,t){s.uniform1fv(this.addr,t)}function rg(s,t){let e=Cs(t,this.size,2);s.uniform2fv(this.addr,e)}function ag(s,t){let e=Cs(t,this.size,3);s.uniform3fv(this.addr,e)}function og(s,t){let e=Cs(t,this.size,4);s.uniform4fv(this.addr,e)}function lg(s,t){let e=Cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function cg(s,t){let e=Cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function hg(s,t){let e=Cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ug(s,t){s.uniform1iv(this.addr,t)}function fg(s,t){s.uniform2iv(this.addr,t)}function dg(s,t){s.uniform3iv(this.addr,t)}function pg(s,t){s.uniform4iv(this.addr,t)}function mg(s,t){s.uniform1uiv(this.addr,t)}function gg(s,t){s.uniform2uiv(this.addr,t)}function xg(s,t){s.uniform3uiv(this.addr,t)}function _g(s,t){s.uniform4uiv(this.addr,t)}function yg(s,t,e){let n=this.cache,i=t.length,r=La(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||gu,r[a])}function vg(s,t,e){let n=this.cache,i=t.length,r=La(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||yu,r[a])}function bg(s,t,e){let n=this.cache,i=t.length,r=La(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||vu,r[a])}function Mg(s,t,e){let n=this.cache,i=t.length,r=La(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||_u,r[a])}function wg(s){switch(s){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return fg;case 35668:case 35672:return dg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return Mg}}var el=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ig(e.type)}},nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wg(e.type)}},il=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},ko=/(\w+)(\])?(\[|\.)?/g;function kh(s,t){s.seq.push(t),s.map[t.id]=t}function Sg(s,t,e){let n=s.name,i=n.length;for(ko.lastIndex=0;;){let r=ko.exec(n),a=ko.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){kh(e,c===void 0?new el(o,s,t):new nl(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new il(o),kh(e,u)),e=u}}}var vs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Sg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Oh(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Eg=37297,Tg=0;function Ag(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Rg(s){let t=ae.getPrimaries(ae.workingColorSpace),e=ae.getPrimaries(s),n;switch(t===e?n="":t===sa&&e===ia?n="LinearDisplayP3ToLinearSRGB":t===ia&&e===sa&&(n="LinearSRGBToLinearDisplayP3"),s){case Ei:case Pa:return[n,"LinearTransferOETF"];case dn:case Fl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Fh(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Ag(s.getShaderSource(t),a)}else return i}function Cg(s,t){let e=Rg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Pg(s,t){let e;switch(t){case qf:e="Linear";break;case Yf:e="Reinhard";break;case Zf:e="OptimizedCineon";break;case kl:e="ACESFilmic";break;case Kf:e="AgX";break;case jf:e="Neutral";break;case Jf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Lg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(_s).join(`
`)}function Ig(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function zg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Dg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function _s(s){return s!==""}function Bh(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(s){return s.replace(Ng,kg)}var Ug=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function kg(s,t){let e=Bt[t];if(e===void 0){let n=Ug.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sl(e)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(s){return s.replace(Og,Fg)}function Fg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Gh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Bg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===tu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Nl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function Hg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bs:case Ms:t="ENVMAP_TYPE_CUBE";break;case Ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ms&&(t="ENVMAP_MODE_REFRACTION"),t}function Gg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ul:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case $f:t="ENVMAP_BLENDING_ADD";break}return t}function Wg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Xg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Bg(e),c=Hg(e),h=Vg(e),u=Gg(e),p=Wg(e),f=e.isWebGL2?"":Lg(e),d=Ig(e),_=zg(r),m=i.createProgram(),g,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_s).join(`
`),g.length>0&&(g+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(_s).join(`
`),y.length>0&&(y+=`
`)):(g=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),y=[f,Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Bt.tonemapping_pars_fragment:"",e.toneMapping!==xi?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Cg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),a=sl(a),a=Bh(a,e),a=Hh(a,e),o=sl(o),o=Bh(o,e),o=Hh(o,e),a=Vh(a),o=Vh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[d,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let b=x+g+a,A=x+y+o,E=Oh(i,i.VERTEX_SHADER,b),T=Oh(i,i.FRAGMENT_SHADER,A);i.attachShader(m,E),i.attachShader(m,T),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function P(U){if(s.debug.checkShaderErrors){let V=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(E).trim(),G=i.getShaderInfoLog(T).trim(),B=!0,Y=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,E,T);else{let $=Fh(i,E,"vertex"),Z=Fh(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+V+`
`+$+`
`+Z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(L===""||G==="")&&(Y=!1);Y&&(U.diagnostics={runnable:B,programLog:V,vertexShader:{log:L,prefix:g},fragmentShader:{log:G,prefix:y}})}i.deleteShader(E),i.deleteShader(T),D=new vs(i,m),v=Dg(i,m)}let D;this.getUniforms=function(){return D===void 0&&P(this),D};let v;this.getAttributes=function(){return v===void 0&&P(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(m,Eg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=T,this}var $g=0,rl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new al(t),e.set(t,n)),n}},al=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function qg(s,t,e,n,i,r,a){let o=new ua,l=new rl,c=new Set,h=[],u=i.isWebGL2,p=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,S,U,V,L){let G=V.fog,B=L.geometry,Y=v.isMeshStandardMaterial?V.environment:null,$=(v.isMeshStandardMaterial?e:t).get(v.envMap||Y),Z=$&&$.mapping===Ca?$.image.height:null,tt=_[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ft=st!==void 0?st.length:0,Ut=0;B.morphAttributes.position!==void 0&&(Ut=1),B.morphAttributes.normal!==void 0&&(Ut=2),B.morphAttributes.color!==void 0&&(Ut=3);let W,j,ut,Tt;if(tt){let ce=Un[tt];W=ce.vertexShader,j=ce.fragmentShader}else W=v.vertexShader,j=v.fragmentShader,l.update(v),ut=l.getVertexShaderID(v),Tt=l.getFragmentShaderID(v);let _t=s.getRenderTarget(),dt=L.isInstancedMesh===!0,se=L.isBatchedMesh===!0,At=!!v.map,N=!!v.matcap,Fe=!!$,vt=!!v.aoMap,Wt=!!v.lightMap,Mt=!!v.bumpMap,Kt=!!v.normalMap,Vt=!!v.displacementMap,Xt=!!v.emissiveMap,Ee=!!v.metalnessMap,R=!!v.roughnessMap,M=v.anisotropy>0,X=v.clearcoat>0,J=v.iridescence>0,Q=v.sheen>0,K=v.transmission>0,kt=M&&!!v.anisotropyMap,wt=X&&!!v.clearcoatMap,rt=X&&!!v.clearcoatNormalMap,ot=X&&!!v.clearcoatRoughnessMap,Ot=J&&!!v.iridescenceMap,et=J&&!!v.iridescenceThicknessMap,Pe=Q&&!!v.sheenColorMap,$t=Q&&!!v.sheenRoughnessMap,yt=!!v.specularMap,mt=!!v.specularColorMap,gt=!!v.specularIntensityMap,jt=K&&!!v.transmissionMap,It=K&&!!v.thicknessMap,xe=!!v.gradientMap,I=!!v.alphaMap,at=v.alphaTest>0,O=!!v.alphaHash,nt=!!v.extensions,lt=xi;v.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(lt=s.toneMapping);let Zt={isWebGL2:u,shaderID:tt,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:j,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:Tt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:se,instancing:dt,instancingColor:dt&&L.instanceColor!==null,instancingMorph:dt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Ei,alphaToCoverage:!!v.alphaToCoverage,map:At,matcap:N,envMap:Fe,envMapMode:Fe&&$.mapping,envMapCubeUVHeight:Z,aoMap:vt,lightMap:Wt,bumpMap:Mt,normalMap:Kt,displacementMap:f&&Vt,emissiveMap:Xt,normalMapObjectSpace:Kt&&v.normalMapType===ld,normalMapTangentSpace:Kt&&v.normalMapType===hu,metalnessMap:Ee,roughnessMap:R,anisotropy:M,anisotropyMap:kt,clearcoat:X,clearcoatMap:wt,clearcoatNormalMap:rt,clearcoatRoughnessMap:ot,iridescence:J,iridescenceMap:Ot,iridescenceThicknessMap:et,sheen:Q,sheenColorMap:Pe,sheenRoughnessMap:$t,specularMap:yt,specularColorMap:mt,specularIntensityMap:gt,transmission:K,transmissionMap:jt,thicknessMap:It,gradientMap:xe,opaque:v.transparent===!1&&v.blending===gi&&v.alphaToCoverage===!1,alphaMap:I,alphaTest:at,alphaHash:O,combine:v.combine,mapUv:At&&m(v.map.channel),aoMapUv:vt&&m(v.aoMap.channel),lightMapUv:Wt&&m(v.lightMap.channel),bumpMapUv:Mt&&m(v.bumpMap.channel),normalMapUv:Kt&&m(v.normalMap.channel),displacementMapUv:Vt&&m(v.displacementMap.channel),emissiveMapUv:Xt&&m(v.emissiveMap.channel),metalnessMapUv:Ee&&m(v.metalnessMap.channel),roughnessMapUv:R&&m(v.roughnessMap.channel),anisotropyMapUv:kt&&m(v.anisotropyMap.channel),clearcoatMapUv:wt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:et&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:$t&&m(v.sheenRoughnessMap.channel),specularMapUv:yt&&m(v.specularMap.channel),specularColorMapUv:mt&&m(v.specularColorMap.channel),specularIntensityMapUv:gt&&m(v.specularIntensityMap.channel),transmissionMapUv:jt&&m(v.transmissionMap.channel),thicknessMapUv:It&&m(v.thicknessMap.channel),alphaMapUv:I&&m(v.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Kt||M),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(At||I),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,useLegacyLights:s._useLegacyLights,decodeVideoTexture:At&&v.map.isVideoTexture===!0&&ae.getTransfer(v.map.colorSpace)===pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pn,flipSided:v.side===nn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:nt&&v.extensions.derivatives===!0,extensionFragDepth:nt&&v.extensions.fragDepth===!0,extensionDrawBuffers:nt&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:nt&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:nt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:nt&&v.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function y(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)S.push(U),S.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(x(S,v),b(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function x(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function b(v,S){o.disableAll(),S.isWebGL2&&o.enable(0),S.supportsVertexTextures&&o.enable(1),S.instancing&&o.enable(2),S.instancingColor&&o.enable(3),S.instancingMorph&&o.enable(4),S.matcap&&o.enable(5),S.envMap&&o.enable(6),S.normalMapObjectSpace&&o.enable(7),S.normalMapTangentSpace&&o.enable(8),S.clearcoat&&o.enable(9),S.iridescence&&o.enable(10),S.alphaTest&&o.enable(11),S.vertexColors&&o.enable(12),S.vertexAlphas&&o.enable(13),S.vertexUv1s&&o.enable(14),S.vertexUv2s&&o.enable(15),S.vertexUv3s&&o.enable(16),S.vertexTangents&&o.enable(17),S.anisotropy&&o.enable(18),S.alphaHash&&o.enable(19),S.batching&&o.enable(20),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.skinning&&o.enable(4),S.morphTargets&&o.enable(5),S.morphNormals&&o.enable(6),S.morphColors&&o.enable(7),S.premultipliedAlpha&&o.enable(8),S.shadowMapEnabled&&o.enable(9),S.useLegacyLights&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.alphaToCoverage&&o.enable(20),v.push(o.mask)}function A(v){let S=_[v.type],U;if(S){let V=Un[S];U=Dd.clone(V.uniforms)}else U=v.uniforms;return U}function E(v,S){let U;for(let V=0,L=h.length;V<L;V++){let G=h[V];if(G.cacheKey===S){U=G,++U.usedTimes;break}}return U===void 0&&(U=new Xg(s,S,v,r),h.push(U)),U}function T(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function P(v){l.remove(v)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:A,acquireProgram:E,releaseProgram:T,releaseShaderCache:P,programs:h,dispose:D}}function Yg(){let s=new WeakMap;function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function e(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Zg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,p,f,d,_,m){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:p,material:f,groupOrder:d,renderOrder:u.renderOrder,z:_,group:m},s[t]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=f,g.groupOrder=d,g.renderOrder=u.renderOrder,g.z=_,g.group=m),t++,g}function o(u,p,f,d,_,m){let g=a(u,p,f,d,_,m);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):e.push(g)}function l(u,p,f,d,_,m){let g=a(u,p,f,d,_,m);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):e.unshift(g)}function c(u,p){e.length>1&&e.sort(u||Zg),n.length>1&&n.sort(p||Wh),i.length>1&&i.sort(p||Wh)}function h(){for(let u=t,p=s.length;u<p;u++){let f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Jg(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Xh,s.set(n,[a])):i>=r.length?(a=new Xh,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Kg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Lt};break;case"SpotLight":e={position:new C,direction:new C,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new C,halfWidth:new C,halfHeight:new C};break}return s[t.id]=e,e}}}function jg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Qg=0;function tx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ex(s,t){let e=new Kg,n=jg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let r=new C,a=new me,o=new me;function l(h,u){let p=0,f=0,d=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let _=0,m=0,g=0,y=0,x=0,b=0,A=0,E=0,T=0,P=0,D=0;h.sort(tx);let v=u===!0?Math.PI:1;for(let U=0,V=h.length;U<V;U++){let L=h[U],G=L.color,B=L.intensity,Y=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)p+=G.r*B*v,f+=G.g*B*v,d+=G.b*B*v;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(L.sh.coefficients[Z],B);D++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity*v),L.castShadow){let tt=L.shadow,st=n.get(L);st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,i.directionalShadow[_]=st,i.directionalShadowMap[_]=$,i.directionalShadowMatrix[_]=L.shadow.matrix,b++}i.directional[_]=Z,_++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(G).multiplyScalar(B*v),Z.distance=Y,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,i.spot[g]=Z;let tt=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,tt.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[g]=tt.matrix,L.castShadow){let st=n.get(L);st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,i.spotShadow[g]=st,i.spotShadowMap[g]=$,E++}g++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(G).multiplyScalar(B),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=Z,y++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity*v),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let tt=L.shadow,st=n.get(L);st.shadowBias=tt.bias,st.shadowNormalBias=tt.normalBias,st.shadowRadius=tt.radius,st.shadowMapSize=tt.mapSize,st.shadowCameraNear=tt.camera.near,st.shadowCameraFar=tt.camera.far,i.pointShadow[m]=st,i.pointShadowMap[m]=$,i.pointShadowMatrix[m]=L.shadow.matrix,A++}i.point[m]=Z,m++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(B*v),Z.groundColor.copy(L.groundColor).multiplyScalar(B*v),i.hemi[x]=Z,x++}}y>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=p,i.ambient[1]=f,i.ambient[2]=d;let S=i.hash;(S.directionalLength!==_||S.pointLength!==m||S.spotLength!==g||S.rectAreaLength!==y||S.hemiLength!==x||S.numDirectionalShadows!==b||S.numPointShadows!==A||S.numSpotShadows!==E||S.numSpotMaps!==T||S.numLightProbes!==D)&&(i.directional.length=_,i.spot.length=g,i.rectArea.length=y,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=E+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,S.directionalLength=_,S.pointLength=m,S.spotLength=g,S.rectAreaLength=y,S.hemiLength=x,S.numDirectionalShadows=b,S.numPointShadows=A,S.numSpotShadows=E,S.numSpotMaps=T,S.numLightProbes=D,i.version=Qg++)}function c(h,u){let p=0,f=0,d=0,_=0,m=0,g=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let b=h[y];if(b.isDirectionalLight){let A=i.directional[p];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),p++}else if(b.isSpotLight){let A=i.spot[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),d++}else if(b.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),o.identity(),a.copy(b.matrixWorld),a.premultiply(g),o.extractRotation(a),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:c,state:i}}function $h(s,t){let e=new ex(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function nx(s,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),l;return o===void 0?(l=new $h(s,t),e.set(r,[l])):a>=o.length?(l=new $h(s,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var ol=class extends Mi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ll=class extends Mi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sx=`uniform sampler2D shadow_pass;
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
}`;function rx(s,t,e){let n=new er,i=new ct,r=new ct,a=new Oe,o=new ol({depthPacking:od}),l=new ll,c={},h=e.maxTextureSize,u={[yi]:nn,[nn]:yi,[pn]:pn},p=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:ix,fragmentShader:sx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new Re;d.setAttribute("position",new Ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qt(d,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let g=this.type;this.render=function(E,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let D=s.getRenderTarget(),v=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),U=s.state;U.setBlending(mi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=g!==Kn&&this.type===Kn,L=g===Kn&&this.type!==Kn;for(let G=0,B=E.length;G<B;G++){let Y=E[G],$=Y.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;i.copy($.mapSize);let Z=$.getFrameExtents();if(i.multiply(Z),r.copy($.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,$.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,$.mapSize.y=r.y)),$.map===null||V===!0||L===!0){let st=this.type!==Kn?{minFilter:He,magFilter:He}:{};$.map!==null&&$.map.dispose(),$.map=new ei(i.x,i.y,st),$.map.texture.name=Y.name+".shadowMap",$.camera.updateProjectionMatrix()}s.setRenderTarget($.map),s.clear();let tt=$.getViewportCount();for(let st=0;st<tt;st++){let ft=$.getViewport(st);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),U.viewport(a),$.updateMatrices(Y,st),n=$.getFrustum(),b(T,P,$.camera,Y,this.type)}$.isPointLightShadow!==!0&&this.type===Kn&&y($,P),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(D,v,S)};function y(E,T){let P=t.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ei(i.x,i.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,P,p,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,P,f,_,null)}function x(E,T,P,D){let v=null,S=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)v=S;else if(v=P.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let U=v.uuid,V=T.uuid,L=c[U];L===void 0&&(L={},c[U]=L);let G=L[V];G===void 0&&(G=v.clone(),L[V]=G,T.addEventListener("dispose",A)),v=G}if(v.visible=T.visible,v.wireframe=T.wireframe,D===Kn?v.side=T.shadowSide!==null?T.shadowSide:T.side:v.side=T.shadowSide!==null?T.shadowSide:u[T.side],v.alphaMap=T.alphaMap,v.alphaTest=T.alphaTest,v.map=T.map,v.clipShadows=T.clipShadows,v.clippingPlanes=T.clippingPlanes,v.clipIntersection=T.clipIntersection,v.displacementMap=T.displacementMap,v.displacementScale=T.displacementScale,v.displacementBias=T.displacementBias,v.wireframeLinewidth=T.wireframeLinewidth,v.linewidth=T.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=s.properties.get(v);U.light=P}return v}function b(E,T,P,D,v){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Kn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let V=t.update(E),L=E.material;if(Array.isArray(L)){let G=V.groups;for(let B=0,Y=G.length;B<Y;B++){let $=G[B],Z=L[$.materialIndex];if(Z&&Z.visible){let tt=x(E,Z,D,v);E.onBeforeShadow(s,E,T,P,V,tt,$),s.renderBufferDirect(P,null,V,tt,E,$),E.onAfterShadow(s,E,T,P,V,tt,$)}}}else if(L.visible){let G=x(E,L,D,v);E.onBeforeShadow(s,E,T,P,V,G,null),s.renderBufferDirect(P,null,V,G,E,null),E.onAfterShadow(s,E,T,P,V,G,null)}}let U=E.children;for(let V=0,L=U.length;V<L;V++)b(U[V],T,P,D,v)}function A(E){E.target.removeEventListener("dispose",A);for(let P in c){let D=c[P],v=E.target.uuid;v in D&&(D[v].dispose(),delete D[v])}}}function ax(s,t,e){let n=e.isWebGL2;function i(){let I=!1,at=new Oe,O=null,nt=new Oe(0,0,0,0);return{setMask:function(lt){O!==lt&&!I&&(s.colorMask(lt,lt,lt,lt),O=lt)},setLocked:function(lt){I=lt},setClear:function(lt,Zt,ce,Be,gn){gn===!0&&(lt*=Be,Zt*=Be,ce*=Be),at.set(lt,Zt,ce,Be),nt.equals(at)===!1&&(s.clearColor(lt,Zt,ce,Be),nt.copy(at))},reset:function(){I=!1,O=null,nt.set(-1,0,0,0)}}}function r(){let I=!1,at=null,O=null,nt=null;return{setTest:function(lt){lt?dt(s.DEPTH_TEST):se(s.DEPTH_TEST)},setMask:function(lt){at!==lt&&!I&&(s.depthMask(lt),at=lt)},setFunc:function(lt){if(O!==lt){switch(lt){case Of:s.depthFunc(s.NEVER);break;case Ff:s.depthFunc(s.ALWAYS);break;case Bf:s.depthFunc(s.LESS);break;case Qr:s.depthFunc(s.LEQUAL);break;case Hf:s.depthFunc(s.EQUAL);break;case Vf:s.depthFunc(s.GEQUAL);break;case Gf:s.depthFunc(s.GREATER);break;case Wf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}O=lt}},setLocked:function(lt){I=lt},setClear:function(lt){nt!==lt&&(s.clearDepth(lt),nt=lt)},reset:function(){I=!1,at=null,O=null,nt=null}}}function a(){let I=!1,at=null,O=null,nt=null,lt=null,Zt=null,ce=null,Be=null,gn=null;return{setTest:function(he){I||(he?dt(s.STENCIL_TEST):se(s.STENCIL_TEST))},setMask:function(he){at!==he&&!I&&(s.stencilMask(he),at=he)},setFunc:function(he,Ke,zn){(O!==he||nt!==Ke||lt!==zn)&&(s.stencilFunc(he,Ke,zn),O=he,nt=Ke,lt=zn)},setOp:function(he,Ke,zn){(Zt!==he||ce!==Ke||Be!==zn)&&(s.stencilOp(he,Ke,zn),Zt=he,ce=Ke,Be=zn)},setLocked:function(he){I=he},setClear:function(he){gn!==he&&(s.clearStencil(he),gn=he)},reset:function(){I=!1,at=null,O=null,nt=null,lt=null,Zt=null,ce=null,Be=null,gn=null}}}let o=new i,l=new r,c=new a,h=new WeakMap,u=new WeakMap,p={},f={},d=new WeakMap,_=[],m=null,g=!1,y=null,x=null,b=null,A=null,E=null,T=null,P=null,D=new Lt(0,0,0),v=0,S=!1,U=null,V=null,L=null,G=null,B=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,Z=0,tt=s.getParameter(s.VERSION);tt.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(tt)[1]),$=Z>=1):tt.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),$=Z>=2);let st=null,ft={},Ut=s.getParameter(s.SCISSOR_BOX),W=s.getParameter(s.VIEWPORT),j=new Oe().fromArray(Ut),ut=new Oe().fromArray(W);function Tt(I,at,O,nt){let lt=new Uint8Array(4),Zt=s.createTexture();s.bindTexture(I,Zt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ce=0;ce<O;ce++)n&&(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)?s.texImage3D(at,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(at+ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return Zt}let _t={};_t[s.TEXTURE_2D]=Tt(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=Tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(_t[s.TEXTURE_2D_ARRAY]=Tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=Tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),dt(s.DEPTH_TEST),l.setFunc(Qr),Vt(!1),Xt(Sc),dt(s.CULL_FACE),Mt(mi);function dt(I){p[I]!==!0&&(s.enable(I),p[I]=!0)}function se(I){p[I]!==!1&&(s.disable(I),p[I]=!1)}function At(I,at){return f[I]!==at?(s.bindFramebuffer(I,at),f[I]=at,n&&(I===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=at),I===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=at)),!0):!1}function N(I,at){let O=_,nt=!1;if(I){O=d.get(at),O===void 0&&(O=[],d.set(at,O));let lt=I.textures;if(O.length!==lt.length||O[0]!==s.COLOR_ATTACHMENT0){for(let Zt=0,ce=lt.length;Zt<ce;Zt++)O[Zt]=s.COLOR_ATTACHMENT0+Zt;O.length=lt.length,nt=!0}}else O[0]!==s.BACK&&(O[0]=s.BACK,nt=!0);if(nt)if(e.isWebGL2)s.drawBuffers(O);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(O);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Fe(I){return m!==I?(s.useProgram(I),m=I,!0):!1}let vt={[Fi]:s.FUNC_ADD,[wf]:s.FUNC_SUBTRACT,[Sf]:s.FUNC_REVERSE_SUBTRACT};if(n)vt[Ac]=s.MIN,vt[Rc]=s.MAX;else{let I=t.get("EXT_blend_minmax");I!==null&&(vt[Ac]=I.MIN_EXT,vt[Rc]=I.MAX_EXT)}let Wt={[Ef]:s.ZERO,[Tf]:s.ONE,[Af]:s.SRC_COLOR,[Vo]:s.SRC_ALPHA,[zf]:s.SRC_ALPHA_SATURATE,[Lf]:s.DST_COLOR,[Cf]:s.DST_ALPHA,[Rf]:s.ONE_MINUS_SRC_COLOR,[Go]:s.ONE_MINUS_SRC_ALPHA,[If]:s.ONE_MINUS_DST_COLOR,[Pf]:s.ONE_MINUS_DST_ALPHA,[Df]:s.CONSTANT_COLOR,[Nf]:s.ONE_MINUS_CONSTANT_COLOR,[Uf]:s.CONSTANT_ALPHA,[kf]:s.ONE_MINUS_CONSTANT_ALPHA};function Mt(I,at,O,nt,lt,Zt,ce,Be,gn,he){if(I===mi){g===!0&&(se(s.BLEND),g=!1);return}if(g===!1&&(dt(s.BLEND),g=!0),I!==Mf){if(I!==y||he!==S){if((x!==Fi||E!==Fi)&&(s.blendEquation(s.FUNC_ADD),x=Fi,E=Fi),he)switch(I){case gi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gi:s.blendFunc(s.ONE,s.ONE);break;case Ec:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case gi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ec:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,A=null,T=null,P=null,D.set(0,0,0),v=0,y=I,S=he}return}lt=lt||at,Zt=Zt||O,ce=ce||nt,(at!==x||lt!==E)&&(s.blendEquationSeparate(vt[at],vt[lt]),x=at,E=lt),(O!==b||nt!==A||Zt!==T||ce!==P)&&(s.blendFuncSeparate(Wt[O],Wt[nt],Wt[Zt],Wt[ce]),b=O,A=nt,T=Zt,P=ce),(Be.equals(D)===!1||gn!==v)&&(s.blendColor(Be.r,Be.g,Be.b,gn),D.copy(Be),v=gn),y=I,S=!1}function Kt(I,at){I.side===pn?se(s.CULL_FACE):dt(s.CULL_FACE);let O=I.side===nn;at&&(O=!O),Vt(O),I.blending===gi&&I.transparent===!1?Mt(mi):Mt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);let nt=I.stencilWrite;c.setTest(nt),nt&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),R(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?dt(s.SAMPLE_ALPHA_TO_COVERAGE):se(s.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(I){U!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),U=I)}function Xt(I){I!==vf?(dt(s.CULL_FACE),I!==V&&(I===Sc?s.cullFace(s.BACK):I===bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):se(s.CULL_FACE),V=I}function Ee(I){I!==L&&($&&s.lineWidth(I),L=I)}function R(I,at,O){I?(dt(s.POLYGON_OFFSET_FILL),(G!==at||B!==O)&&(s.polygonOffset(at,O),G=at,B=O)):se(s.POLYGON_OFFSET_FILL)}function M(I){I?dt(s.SCISSOR_TEST):se(s.SCISSOR_TEST)}function X(I){I===void 0&&(I=s.TEXTURE0+Y-1),st!==I&&(s.activeTexture(I),st=I)}function J(I,at,O){O===void 0&&(st===null?O=s.TEXTURE0+Y-1:O=st);let nt=ft[O];nt===void 0&&(nt={type:void 0,texture:void 0},ft[O]=nt),(nt.type!==I||nt.texture!==at)&&(st!==O&&(s.activeTexture(O),st=O),s.bindTexture(I,at||_t[I]),nt.type=I,nt.texture=at)}function Q(){let I=ft[st];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function kt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{s.texSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{s.texSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{s.texStorage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pe(){try{s.texStorage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $t(){try{s.texImage2D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{s.texImage3D.apply(s,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(I){j.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),j.copy(I))}function gt(I){ut.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),ut.copy(I))}function jt(I,at){let O=u.get(at);O===void 0&&(O=new WeakMap,u.set(at,O));let nt=O.get(I);nt===void 0&&(nt=s.getUniformBlockIndex(at,I.name),O.set(I,nt))}function It(I,at){let nt=u.get(at).get(I);h.get(at)!==nt&&(s.uniformBlockBinding(at,nt,I.__bindingPointIndex),h.set(at,nt))}function xe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},st=null,ft={},f={},d=new WeakMap,_=[],m=null,g=!1,y=null,x=null,b=null,A=null,E=null,T=null,P=null,D=new Lt(0,0,0),v=0,S=!1,U=null,V=null,L=null,G=null,B=null,j.set(0,0,s.canvas.width,s.canvas.height),ut.set(0,0,s.canvas.width,s.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:dt,disable:se,bindFramebuffer:At,drawBuffers:N,useProgram:Fe,setBlending:Mt,setMaterial:Kt,setFlipSided:Vt,setCullFace:Xt,setLineWidth:Ee,setPolygonOffset:R,setScissorTest:M,activeTexture:X,bindTexture:J,unbindTexture:Q,compressedTexImage2D:K,compressedTexImage3D:kt,texImage2D:$t,texImage3D:yt,updateUBOMapping:jt,uniformBlockBinding:It,texStorage2D:et,texStorage3D:Pe,texSubImage2D:wt,texSubImage3D:rt,compressedTexSubImage2D:ot,compressedTexSubImage3D:Ot,scissor:mt,viewport:gt,reset:xe}}function ox(s,t,e,n,i,r,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ct,u=new WeakMap,p,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,M){return d?new OffscreenCanvas(R,M):aa("canvas")}function m(R,M,X,J){let Q=1,K=Ee(R);if((K.width>J||K.height>J)&&(Q=J/Math.max(K.width,K.height)),Q<1||M===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let kt=M?Jo:Math.floor,wt=kt(Q*K.width),rt=kt(Q*K.height);p===void 0&&(p=_(wt,rt));let ot=X?_(wt,rt):p;return ot.width=wt,ot.height=rt,ot.getContext("2d").drawImage(R,0,0,wt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+wt+"x"+rt+")."),ot}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),R;return R}function g(R){let M=Ee(R);return oh(M.width)&&oh(M.height)}function y(R){return o?!1:R.wrapS!==Rn||R.wrapT!==Rn||R.minFilter!==He&&R.minFilter!==en}function x(R,M){return R.generateMipmaps&&M&&R.minFilter!==He&&R.minFilter!==en}function b(R){s.generateMipmap(R)}function A(R,M,X,J,Q=!1){if(o===!1)return M;if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=M;if(M===s.RED&&(X===s.FLOAT&&(K=s.R32F),X===s.HALF_FLOAT&&(K=s.R16F),X===s.UNSIGNED_BYTE&&(K=s.R8)),M===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.R8UI),X===s.UNSIGNED_SHORT&&(K=s.R16UI),X===s.UNSIGNED_INT&&(K=s.R32UI),X===s.BYTE&&(K=s.R8I),X===s.SHORT&&(K=s.R16I),X===s.INT&&(K=s.R32I)),M===s.RG&&(X===s.FLOAT&&(K=s.RG32F),X===s.HALF_FLOAT&&(K=s.RG16F),X===s.UNSIGNED_BYTE&&(K=s.RG8)),M===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(K=s.RG8UI),X===s.UNSIGNED_SHORT&&(K=s.RG16UI),X===s.UNSIGNED_INT&&(K=s.RG32UI),X===s.BYTE&&(K=s.RG8I),X===s.SHORT&&(K=s.RG16I),X===s.INT&&(K=s.RG32I)),M===s.RGBA){let kt=Q?na:ae.getTransfer(J);X===s.FLOAT&&(K=s.RGBA32F),X===s.HALF_FLOAT&&(K=s.RGBA16F),X===s.UNSIGNED_BYTE&&(K=kt===pe?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function E(R,M,X){return x(R,X)===!0||R.isFramebufferTexture&&R.minFilter!==He&&R.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function T(R){return R===He||R===Cc||R===Gs?s.NEAREST:s.LINEAR}function P(R){let M=R.target;M.removeEventListener("dispose",P),v(M),M.isVideoTexture&&u.delete(M)}function D(R){let M=R.target;M.removeEventListener("dispose",D),U(M)}function v(R){let M=n.get(R);if(M.__webglInit===void 0)return;let X=R.source,J=f.get(X);if(J){let Q=J[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(R),Object.keys(J).length===0&&f.delete(X)}n.remove(R)}function S(R){let M=n.get(R);s.deleteTexture(M.__webglTexture);let X=R.source,J=f.get(X);delete J[M.__cacheKey],a.memory.textures--}function U(R){let M=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let Q=0;Q<M.__webglFramebuffer[J].length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[J][Q]);else s.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)s.deleteFramebuffer(M.__webglFramebuffer[J]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let X=R.textures;for(let J=0,Q=X.length;J<Q;J++){let K=n.get(X[J]);K.__webglTexture&&(s.deleteTexture(K.__webglTexture),a.memory.textures--),n.remove(X[J])}n.remove(R)}let V=0;function L(){V=0}function G(){let R=V;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),V+=1,R}function B(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function Y(R,M){let X=n.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(X,R,M);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+M)}function $(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ut(X,R,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+M)}function Z(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ut(X,R,M);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+M)}function tt(R,M){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Tt(X,R,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+M)}let st={[$o]:s.REPEAT,[Rn]:s.CLAMP_TO_EDGE,[qo]:s.MIRRORED_REPEAT},ft={[He]:s.NEAREST,[Cc]:s.NEAREST_MIPMAP_NEAREST,[Gs]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[so]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},Ut={[cd]:s.NEVER,[md]:s.ALWAYS,[hd]:s.LESS,[uu]:s.LEQUAL,[ud]:s.EQUAL,[pd]:s.GEQUAL,[fd]:s.GREATER,[dd]:s.NOTEQUAL};function W(R,M,X){if(M.type===kn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===so||M.magFilter===Gs||M.magFilter===Qn||M.minFilter===en||M.minFilter===so||M.minFilter===Gs||M.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),X?(s.texParameteri(R,s.TEXTURE_WRAP_S,st[M.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,st[M.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,st[M.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ft[M.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ft[M.minFilter])):(s.texParameteri(R,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(R,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(M.wrapS!==Rn||M.wrapT!==Rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(R,s.TEXTURE_MAG_FILTER,T(M.magFilter)),s.texParameteri(R,s.TEXTURE_MIN_FILTER,T(M.minFilter)),M.minFilter!==He&&M.minFilter!==en&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,Ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===He||M.minFilter!==Gs&&M.minFilter!==Qn||M.type===kn&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===tr&&t.has("OES_texture_half_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function j(R,M){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",P));let J=M.source,Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));let K=B(M);if(K!==R.__cacheKey){Q[K]===void 0&&(Q[K]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),Q[K].usedTimes++;let kt=Q[R.__cacheKey];kt!==void 0&&(Q[R.__cacheKey].usedTimes--,kt.usedTimes===0&&S(M)),R.__cacheKey=K,R.__webglTexture=Q[K].texture}return X}function ut(R,M,X){let J=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=s.TEXTURE_3D);let Q=j(R,M),K=M.source;e.bindTexture(J,R.__webglTexture,s.TEXTURE0+X);let kt=n.get(K);if(K.version!==kt.__version||Q===!0){e.activeTexture(s.TEXTURE0+X);let wt=ae.getPrimaries(ae.workingColorSpace),rt=M.colorSpace===di?null:ae.getPrimaries(M.colorSpace),ot=M.colorSpace===di||wt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Ot=y(M)&&g(M.image)===!1,et=m(M.image,Ot,!1,i.maxTextureSize);et=Xt(M,et);let Pe=g(et)||o,$t=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),mt=A(M.internalFormat,$t,yt,M.colorSpace,M.isVideoTexture);W(J,M,Pe);let gt,jt=M.mipmaps,It=o&&M.isVideoTexture!==!0&&mt!==cu,xe=kt.__version===void 0||Q===!0,I=K.dataReady,at=E(M,et,Pe);if(M.isDepthTexture)mt=s.DEPTH_COMPONENT,o?M.type===kn?mt=s.DEPTH_COMPONENT32F:M.type===pi?mt=s.DEPTH_COMPONENT24:M.type===Hi?mt=s.DEPTH24_STENCIL8:mt=s.DEPTH_COMPONENT16:M.type===kn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Vi&&mt===s.DEPTH_COMPONENT&&M.type!==Ol&&M.type!==pi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=pi,yt=r.convert(M.type)),M.format===ws&&mt===s.DEPTH_COMPONENT&&(mt=s.DEPTH_STENCIL,M.type!==Hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Hi,yt=r.convert(M.type))),xe&&(It?e.texStorage2D(s.TEXTURE_2D,1,mt,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,mt,et.width,et.height,0,$t,yt,null));else if(M.isDataTexture)if(jt.length>0&&Pe){It&&xe&&e.texStorage2D(s.TEXTURE_2D,at,mt,jt[0].width,jt[0].height);for(let O=0,nt=jt.length;O<nt;O++)gt=jt[O],It?I&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,gt.width,gt.height,$t,yt,gt.data):e.texImage2D(s.TEXTURE_2D,O,mt,gt.width,gt.height,0,$t,yt,gt.data);M.generateMipmaps=!1}else It?(xe&&e.texStorage2D(s.TEXTURE_2D,at,mt,et.width,et.height),I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,et.width,et.height,$t,yt,et.data)):e.texImage2D(s.TEXTURE_2D,0,mt,et.width,et.height,0,$t,yt,et.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){It&&xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,mt,jt[0].width,jt[0].height,et.depth);for(let O=0,nt=jt.length;O<nt;O++)gt=jt[O],M.format!==Cn?$t!==null?It?I&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,gt.width,gt.height,et.depth,$t,gt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,O,mt,gt.width,gt.height,et.depth,0,gt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,O,0,0,0,gt.width,gt.height,et.depth,$t,yt,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,O,mt,gt.width,gt.height,et.depth,0,$t,yt,gt.data)}else{It&&xe&&e.texStorage2D(s.TEXTURE_2D,at,mt,jt[0].width,jt[0].height);for(let O=0,nt=jt.length;O<nt;O++)gt=jt[O],M.format!==Cn?$t!==null?It?I&&e.compressedTexSubImage2D(s.TEXTURE_2D,O,0,0,gt.width,gt.height,$t,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,O,mt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?I&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,gt.width,gt.height,$t,yt,gt.data):e.texImage2D(s.TEXTURE_2D,O,mt,gt.width,gt.height,0,$t,yt,gt.data)}else if(M.isDataArrayTexture)It?(xe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,mt,et.width,et.height,et.depth),I&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,$t,yt,et.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,mt,et.width,et.height,et.depth,0,$t,yt,et.data);else if(M.isData3DTexture)It?(xe&&e.texStorage3D(s.TEXTURE_3D,at,mt,et.width,et.height,et.depth),I&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,$t,yt,et.data)):e.texImage3D(s.TEXTURE_3D,0,mt,et.width,et.height,et.depth,0,$t,yt,et.data);else if(M.isFramebufferTexture){if(xe)if(It)e.texStorage2D(s.TEXTURE_2D,at,mt,et.width,et.height);else{let O=et.width,nt=et.height;for(let lt=0;lt<at;lt++)e.texImage2D(s.TEXTURE_2D,lt,mt,O,nt,0,$t,yt,null),O>>=1,nt>>=1}}else if(jt.length>0&&Pe){if(It&&xe){let O=Ee(jt[0]);e.texStorage2D(s.TEXTURE_2D,at,mt,O.width,O.height)}for(let O=0,nt=jt.length;O<nt;O++)gt=jt[O],It?I&&e.texSubImage2D(s.TEXTURE_2D,O,0,0,$t,yt,gt):e.texImage2D(s.TEXTURE_2D,O,mt,$t,yt,gt);M.generateMipmaps=!1}else if(It){if(xe){let O=Ee(et);e.texStorage2D(s.TEXTURE_2D,at,mt,O.width,O.height)}I&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,$t,yt,et)}else e.texImage2D(s.TEXTURE_2D,0,mt,$t,yt,et);x(M,Pe)&&b(J),kt.__version=K.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Tt(R,M,X){if(M.image.length!==6)return;let J=j(R,M),Q=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+X);let K=n.get(Q);if(Q.version!==K.__version||J===!0){e.activeTexture(s.TEXTURE0+X);let kt=ae.getPrimaries(ae.workingColorSpace),wt=M.colorSpace===di?null:ae.getPrimaries(M.colorSpace),rt=M.colorSpace===di||kt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ot=M.isCompressedTexture||M.image[0].isCompressedTexture,Ot=M.image[0]&&M.image[0].isDataTexture,et=[];for(let O=0;O<6;O++)!ot&&!Ot?et[O]=m(M.image[O],!1,!0,i.maxCubemapSize):et[O]=Ot?M.image[O].image:M.image[O],et[O]=Xt(M,et[O]);let Pe=et[0],$t=g(Pe)||o,yt=r.convert(M.format,M.colorSpace),mt=r.convert(M.type),gt=A(M.internalFormat,yt,mt,M.colorSpace),jt=o&&M.isVideoTexture!==!0,It=K.__version===void 0||J===!0,xe=Q.dataReady,I=E(M,Pe,$t);W(s.TEXTURE_CUBE_MAP,M,$t);let at;if(ot){jt&&It&&e.texStorage2D(s.TEXTURE_CUBE_MAP,I,gt,Pe.width,Pe.height);for(let O=0;O<6;O++){at=et[O].mipmaps;for(let nt=0;nt<at.length;nt++){let lt=at[nt];M.format!==Cn?yt!==null?jt?xe&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt,0,0,lt.width,lt.height,yt,lt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt,gt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt,0,0,lt.width,lt.height,yt,mt,lt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt,gt,lt.width,lt.height,0,yt,mt,lt.data)}}}else{if(at=M.mipmaps,jt&&It){at.length>0&&I++;let O=Ee(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,I,gt,O.width,O.height)}for(let O=0;O<6;O++)if(Ot){jt?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,et[O].width,et[O].height,yt,mt,et[O].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,gt,et[O].width,et[O].height,0,yt,mt,et[O].data);for(let nt=0;nt<at.length;nt++){let Zt=at[nt].image[O].image;jt?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt+1,0,0,Zt.width,Zt.height,yt,mt,Zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt+1,gt,Zt.width,Zt.height,0,yt,mt,Zt.data)}}else{jt?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,yt,mt,et[O]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,gt,yt,mt,et[O]);for(let nt=0;nt<at.length;nt++){let lt=at[nt];jt?xe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt+1,0,0,yt,mt,lt.image[O]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+O,nt+1,gt,yt,mt,lt.image[O])}}}x(M,$t)&&b(s.TEXTURE_CUBE_MAP),K.__version=Q.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function _t(R,M,X,J,Q,K){let kt=r.convert(X.format,X.colorSpace),wt=r.convert(X.type),rt=A(X.internalFormat,kt,wt,X.colorSpace);if(!n.get(M).__hasExternalTextures){let Ot=Math.max(1,M.width>>K),et=Math.max(1,M.height>>K);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,K,rt,Ot,et,M.depth,0,kt,wt,null):e.texImage2D(Q,K,rt,Ot,et,0,kt,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Kt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Q,n.get(X).__webglTexture,0,Mt(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Q,n.get(X).__webglTexture,K),e.bindFramebuffer(s.FRAMEBUFFER,null)}function dt(R,M,X){if(s.bindRenderbuffer(s.RENDERBUFFER,R),M.depthBuffer&&!M.stencilBuffer){let J=o===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(X||Kt(M)){let Q=M.depthTexture;Q&&Q.isDepthTexture&&(Q.type===kn?J=s.DEPTH_COMPONENT32F:Q.type===pi&&(J=s.DEPTH_COMPONENT24));let K=Mt(M);Kt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K,J,M.width,M.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,K,J,M.width,M.height)}else s.renderbufferStorage(s.RENDERBUFFER,J,M.width,M.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,R)}else if(M.depthBuffer&&M.stencilBuffer){let J=Mt(M);X&&Kt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,J,s.DEPTH24_STENCIL8,M.width,M.height):Kt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,s.DEPTH24_STENCIL8,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,R)}else{let J=M.textures;for(let Q=0;Q<J.length;Q++){let K=J[Q],kt=r.convert(K.format,K.colorSpace),wt=r.convert(K.type),rt=A(K.internalFormat,kt,wt,K.colorSpace),ot=Mt(M);X&&Kt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,rt,M.width,M.height):Kt(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,rt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,rt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function se(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);let J=n.get(M.depthTexture).__webglTexture,Q=Mt(M);if(M.depthTexture.format===Vi)Kt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(M.depthTexture.format===ws)Kt(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function At(R){let M=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");se(M.__webglFramebuffer,R)}else if(X){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]=s.createRenderbuffer(),dt(M.__webglDepthbuffer[J],R,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=s.createRenderbuffer(),dt(M.__webglDepthbuffer,R,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function N(R,M,X){let J=n.get(R);M!==void 0&&_t(J.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&At(R)}function Fe(R){let M=R.texture,X=n.get(R),J=n.get(M);R.addEventListener("dispose",D);let Q=R.textures,K=R.isWebGLCubeRenderTarget===!0,kt=Q.length>1,wt=g(R)||o;if(kt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=M.version,a.memory.textures++),K){X.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(o&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer[rt]=[];for(let ot=0;ot<M.mipmaps.length;ot++)X.__webglFramebuffer[rt][ot]=s.createFramebuffer()}else X.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){X.__webglFramebuffer=[];for(let rt=0;rt<M.mipmaps.length;rt++)X.__webglFramebuffer[rt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(kt)if(i.drawBuffers)for(let rt=0,ot=Q.length;rt<ot;rt++){let Ot=n.get(Q[rt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=s.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&Kt(R)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let rt=0;rt<Q.length;rt++){let ot=Q[rt];X.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[rt]);let Ot=r.convert(ot.format,ot.colorSpace),et=r.convert(ot.type),Pe=A(ot.internalFormat,Ot,et,ot.colorSpace,R.isXRRenderTarget===!0),$t=Mt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,$t,Pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,X.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),dt(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(K){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),W(s.TEXTURE_CUBE_MAP,M,wt);for(let rt=0;rt<6;rt++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let ot=0;ot<M.mipmaps.length;ot++)_t(X.__webglFramebuffer[rt][ot],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ot);else _t(X.__webglFramebuffer[rt],R,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);x(M,wt)&&b(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let rt=0,ot=Q.length;rt<ot;rt++){let Ot=Q[rt],et=n.get(Ot);e.bindTexture(s.TEXTURE_2D,et.__webglTexture),W(s.TEXTURE_2D,Ot,wt),_t(X.__webglFramebuffer,R,Ot,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,0),x(Ot,wt)&&b(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?rt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,J.__webglTexture),W(rt,M,wt),o&&M.mipmaps&&M.mipmaps.length>0)for(let ot=0;ot<M.mipmaps.length;ot++)_t(X.__webglFramebuffer[ot],R,M,s.COLOR_ATTACHMENT0,rt,ot);else _t(X.__webglFramebuffer,R,M,s.COLOR_ATTACHMENT0,rt,0);x(M,wt)&&b(rt),e.unbindTexture()}R.depthBuffer&&At(R)}function vt(R){let M=g(R)||o,X=R.textures;for(let J=0,Q=X.length;J<Q;J++){let K=X[J];if(x(K,M)){let kt=R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,wt=n.get(K).__webglTexture;e.bindTexture(kt,wt),b(kt),e.unbindTexture()}}}function Wt(R){if(o&&R.samples>0&&Kt(R)===!1){let M=R.textures,X=R.width,J=R.height,Q=s.COLOR_BUFFER_BIT,K=[],kt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=n.get(R),rt=M.length>1;if(rt)for(let ot=0;ot<M.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let ot=0;ot<M.length;ot++){K.push(s.COLOR_ATTACHMENT0+ot),R.depthBuffer&&K.push(kt);let Ot=wt.__ignoreDepthValues!==void 0?wt.__ignoreDepthValues:!1;if(Ot===!1&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),rt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,wt.__webglColorRenderbuffer[ot]),Ot===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[kt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[kt])),rt){let et=n.get(M[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,et,0)}s.blitFramebuffer(0,0,X,J,0,0,X,J,Q,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,K)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let ot=0;ot<M.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,wt.__webglColorRenderbuffer[ot]);let Ot=n.get(M[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,wt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}}function Mt(R){return Math.min(i.maxSamples,R.samples)}function Kt(R){let M=n.get(R);return o&&R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Vt(R){let M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Xt(R,M){let X=R.colorSpace,J=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Yo||X!==Ei&&X!==di&&(ae.getTransfer(X)===pe?o===!1?t.has("EXT_sRGB")===!0&&J===Cn?(R.format=Yo,R.minFilter=en,R.generateMipmaps=!1):M=oa.sRGBToLinear(M):(J!==Cn||Q!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),M}function Ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=G,this.resetTextureUnits=L,this.setTexture2D=Y,this.setTexture2DArray=$,this.setTexture3D=Z,this.setTextureCube=tt,this.rebindTextures=N,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Kt}function lx(s,t,e){let n=e.isWebGL2;function i(r,a=di){let o,l=ae.getTransfer(a);if(r===_i)return s.UNSIGNED_BYTE;if(r===iu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===su)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Qf)return s.BYTE;if(r===td)return s.SHORT;if(r===Ol)return s.UNSIGNED_SHORT;if(r===nu)return s.INT;if(r===pi)return s.UNSIGNED_INT;if(r===kn)return s.FLOAT;if(r===tr)return n?s.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ed)return s.ALPHA;if(r===Cn)return s.RGBA;if(r===nd)return s.LUMINANCE;if(r===id)return s.LUMINANCE_ALPHA;if(r===Vi)return s.DEPTH_COMPONENT;if(r===ws)return s.DEPTH_STENCIL;if(r===Yo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ru)return s.RED;if(r===au)return s.RED_INTEGER;if(r===sd)return s.RG;if(r===ou)return s.RG_INTEGER;if(r===lu)return s.RGBA_INTEGER;if(r===ro||r===ao||r===oo||r===lo)if(l===pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ro)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ro)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ao)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===oo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===lo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pc||r===Lc||r===Ic||r===zc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Pc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Lc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ic)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===zc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Dc||r===Nc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Dc)return l===pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Nc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Uc||r===kc||r===Oc||r===Fc||r===Bc||r===Hc||r===Vc||r===Gc||r===Wc||r===Xc||r===$c||r===qc||r===Yc||r===Zc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Uc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Oc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Hc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$c)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===qc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Yc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zc)return l===pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===co||r===Jc||r===Kc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===co)return l===pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rd||r===jc||r===Qc||r===th)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===co)return o.COMPRESSED_RED_RGTC1_EXT;if(r===jc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Qc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===th)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Hi?n?s.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var cl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ge=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},cx={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ux=`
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

}`,hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new sn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new vn({extensions:{fragDepth:!0},vertexShader:hx,fragmentShader:ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new qt(new wi(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},ul=class extends vi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,_=new hl,m=e.getContextAttributes(),g=null,y=null,x=[],b=[],A=new ct,E=null,T=new Qe;T.layers.enable(1),T.viewport=new Oe;let P=new Qe;P.layers.enable(2),P.viewport=new Oe;let D=[T,P],v=new cl;v.layers.enable(1),v.layers.enable(2);let S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=x[W];return j===void 0&&(j=new Ks,x[W]=j),j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=x[W];return j===void 0&&(j=new Ks,x[W]=j),j.getGripSpace()},this.getHand=function(W){let j=x[W];return j===void 0&&(j=new Ks,x[W]=j),j.getHandSpace()};function V(W){let j=b.indexOf(W.inputSource);if(j===-1)return;let ut=x[j];ut!==void 0&&(ut.update(W.inputSource,W.frame,c||a),ut.dispatchEvent({type:W.type,data:W.inputSource}))}function L(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",L),i.removeEventListener("inputsourceschange",G);for(let W=0;W<x.length;W++){let j=b[W];j!==null&&(b[W]=null,x[W].disconnect(j))}S=null,U=null,_.reset(),t.setRenderTarget(g),f=null,p=null,u=null,i=null,y=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",L),i.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ei(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ut=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?ws:Vi,ut=m.stencil?Hi:pi);let _t={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=new XRWebGLBinding(i,e),p=u.createProjectionLayer(_t),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new ei(p.textureWidth,p.textureHeight,{format:Cn,type:_i,depthTexture:new xa(p.textureWidth,p.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let dt=t.properties.get(y);dt.__ignoreDepthValues=p.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function G(W){for(let j=0;j<W.removed.length;j++){let ut=W.removed[j],Tt=b.indexOf(ut);Tt>=0&&(b[Tt]=null,x[Tt].disconnect(ut))}for(let j=0;j<W.added.length;j++){let ut=W.added[j],Tt=b.indexOf(ut);if(Tt===-1){for(let dt=0;dt<x.length;dt++)if(dt>=b.length){b.push(ut),Tt=dt;break}else if(b[dt]===null){b[dt]=ut,Tt=dt;break}if(Tt===-1)break}let _t=x[Tt];_t&&_t.connect(ut)}}let B=new C,Y=new C;function $(W,j,ut){B.setFromMatrixPosition(j.matrixWorld),Y.setFromMatrixPosition(ut.matrixWorld);let Tt=B.distanceTo(Y),_t=j.projectionMatrix.elements,dt=ut.projectionMatrix.elements,se=_t[14]/(_t[10]-1),At=_t[14]/(_t[10]+1),N=(_t[9]+1)/_t[5],Fe=(_t[9]-1)/_t[5],vt=(_t[8]-1)/_t[0],Wt=(dt[8]+1)/dt[0],Mt=se*vt,Kt=se*Wt,Vt=Tt/(-vt+Wt),Xt=Vt*-vt;j.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Xt),W.translateZ(Vt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let Ee=se+Vt,R=At+Vt,M=Mt-Xt,X=Kt+(Tt-Xt),J=N*At/R*Ee,Q=Fe*At/R*Ee;W.projectionMatrix.makePerspective(M,X,J,Q,Ee,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function Z(W,j){j===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;_.texture!==null&&(W.near=_.depthNear,W.far=_.depthFar),v.near=P.near=T.near=W.near,v.far=P.far=T.far=W.far,(S!==v.near||U!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,U=v.far,T.near=S,T.far=U,P.near=S,P.far=U,T.updateProjectionMatrix(),P.updateProjectionMatrix(),W.updateProjectionMatrix());let j=W.parent,ut=v.cameras;Z(v,j);for(let Tt=0;Tt<ut.length;Tt++)Z(ut[Tt],j);ut.length===2?$(v,T,P):v.projectionMatrix.copy(T.projectionMatrix),tt(W,v,j)};function tt(W,j,ut){ut===null?W.matrix.copy(j.matrixWorld):(W.matrix.copy(ut.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Zo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null};let st=null;function ft(W,j){if(h=j.getViewerPose(c||a),d=j,h!==null){let ut=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Tt=!1;ut.length!==v.cameras.length&&(v.cameras.length=0,Tt=!0);for(let dt=0;dt<ut.length;dt++){let se=ut[dt],At=null;if(f!==null)At=f.getViewport(se);else{let Fe=u.getViewSubImage(p,se);At=Fe.viewport,dt===0&&(t.setRenderTargetTextures(y,Fe.colorTexture,p.ignoreDepthValues?void 0:Fe.depthStencilTexture),t.setRenderTarget(y))}let N=D[dt];N===void 0&&(N=new Qe,N.layers.enable(dt),N.viewport=new Oe,D[dt]=N),N.matrix.fromArray(se.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(se.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(At.x,At.y,At.width,At.height),dt===0&&(v.matrix.copy(N.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Tt===!0&&v.cameras.push(N)}let _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")){let dt=u.getDepthInformation(ut[0]);dt&&dt.isValid&&dt.texture&&_.init(t,dt,i.renderState)}}for(let ut=0;ut<x.length;ut++){let Tt=b[ut],_t=x[ut];Tt!==null&&_t!==void 0&&_t.update(Tt,j,c||a)}_.render(t,v),st&&st(W,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),d=null}let Ut=new mu;Ut.setAnimationLoop(ft),this.setAnimationLoop=function(W){st=W},this.dispose=function(){}}},ki=new Fn,fx=new me;function dx(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,pu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,y,x,b){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),p(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,x):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),x=y.envMap,b=y.envMapRotation;if(x&&(m.envMap.value=x,ki.copy(b),ki.x*=-1,ki.y*=-1,ki.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.envMapRotation.value.setFromMatrix4(fx.makeRotationFromEuler(ki)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap){m.lightMap.value=g.lightMap;let A=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=g.lightMapIntensity*A,e(g.lightMap,m.lightMapTransform)}g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,x){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=x*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function p(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),t.get(g).envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function px(s,t,e,n){let i={},r={},a=[],o=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let b=x.program;n.uniformBlockBinding(y,b)}function c(y,x){let b=i[y.id];b===void 0&&(d(y),b=h(y),i[y.id]=b,y.addEventListener("dispose",m));let A=x.program;n.updateUBOMapping(y,A);let E=t.render.frame;r[y.id]!==E&&(p(y),r[y.id]=E)}function h(y){let x=u();y.__bindingPointIndex=x;let b=s.createBuffer(),A=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let x=i[y.id],b=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,T=b.length;E<T;E++){let P=Array.isArray(b[E])?b[E]:[b[E]];for(let D=0,v=P.length;D<v;D++){let S=P[D];if(f(S,E,D,A)===!0){let U=S.__offset,V=Array.isArray(S.value)?S.value:[S.value],L=0;for(let G=0;G<V.length;G++){let B=V[G],Y=_(B);typeof B=="number"||typeof B=="boolean"?(S.__data[0]=B,s.bufferSubData(s.UNIFORM_BUFFER,U+L,S.__data)):B.isMatrix3?(S.__data[0]=B.elements[0],S.__data[1]=B.elements[1],S.__data[2]=B.elements[2],S.__data[3]=0,S.__data[4]=B.elements[3],S.__data[5]=B.elements[4],S.__data[6]=B.elements[5],S.__data[7]=0,S.__data[8]=B.elements[6],S.__data[9]=B.elements[7],S.__data[10]=B.elements[8],S.__data[11]=0):(B.toArray(S.__data,L),L+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,b,A){let E=y.value,T=x+"_"+b;if(A[T]===void 0)return typeof E=="number"||typeof E=="boolean"?A[T]=E:A[T]=E.clone(),!0;{let P=A[T];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return A[T]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function d(y){let x=y.uniforms,b=0,A=16;for(let T=0,P=x.length;T<P;T++){let D=Array.isArray(x[T])?x[T]:[x[T]];for(let v=0,S=D.length;v<S;v++){let U=D[v],V=Array.isArray(U.value)?U.value:[U.value];for(let L=0,G=V.length;L<G;L++){let B=V[L],Y=_(B),$=b%A;$!==0&&A-$<Y.boundary&&(b+=A-$),U.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=Y.storage}}}let E=b%A;return E>0&&(b+=A-E),y.__size=b,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let b=a.indexOf(x.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function g(){for(let y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:l,update:c,dispose:g}}var Ts=class{constructor(t={}){let{canvas:e=xd(),context:n=null,depth:i=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;let f=new Uint32Array(4),d=new Int32Array(4),_=null,m=null,g=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this._useLegacyLights=!1,this.toneMapping=xi,this.toneMappingExposure=1;let x=this,b=!1,A=0,E=0,T=null,P=-1,D=null,v=new Oe,S=new Oe,U=null,V=new Lt(0),L=0,G=e.width,B=e.height,Y=1,$=null,Z=null,tt=new Oe(0,0,G,B),st=new Oe(0,0,G,B),ft=!1,Ut=new er,W=!1,j=!1,ut=null,Tt=new me,_t=new ct,dt=new C,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function At(){return T===null?Y:1}let N=n;function Fe(w,z){for(let F=0;F<w.length;F++){let H=w[F],k=e.getContext(H,z);if(k!==null)return k}return null}try{let w={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",at,!1),N===null){let z=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&z.shift(),N=Fe(z,w),N===null)throw Fe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&N instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),N.getShaderPrecisionFormat===void 0&&(N.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let vt,Wt,Mt,Kt,Vt,Xt,Ee,R,M,X,J,Q,K,kt,wt,rt,ot,Ot,et,Pe,$t,yt,mt,gt;function jt(){vt=new P0(N),Wt=new S0(N,vt,t),vt.init(Wt),yt=new lx(N,vt,Wt),Mt=new ax(N,vt,Wt),Kt=new z0(N),Vt=new Yg,Xt=new ox(N,vt,Mt,Vt,Wt,yt,Kt),Ee=new T0(x),R=new C0(x),M=new Fd(N,Wt),mt=new M0(N,vt,M,Wt),X=new L0(N,M,Kt,mt),J=new k0(N,X,M,Kt),et=new U0(N,Wt,Xt),rt=new E0(Vt),Q=new qg(x,Ee,R,vt,Wt,mt,rt),K=new dx(x,Vt),kt=new Jg,wt=new nx(vt,Wt),Ot=new b0(x,Ee,R,Mt,J,p,l),ot=new rx(x,J,Wt),gt=new px(N,Kt,Wt,Mt),Pe=new w0(N,vt,Kt,Wt),$t=new I0(N,vt,Kt,Wt),Kt.programs=Q.programs,x.capabilities=Wt,x.extensions=vt,x.properties=Vt,x.renderLists=kt,x.shadowMap=ot,x.state=Mt,x.info=Kt}jt();let It=new ul(x,N);this.xr=It,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(w){w!==void 0&&(Y=w,this.setSize(G,B,!1))},this.getSize=function(w){return w.set(G,B)},this.setSize=function(w,z,F=!0){if(It.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=w,B=z,e.width=Math.floor(w*Y),e.height=Math.floor(z*Y),F===!0&&(e.style.width=w+"px",e.style.height=z+"px"),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(G*Y,B*Y).floor()},this.setDrawingBufferSize=function(w,z,F){G=w,B=z,Y=F,e.width=Math.floor(w*F),e.height=Math.floor(z*F),this.setViewport(0,0,w,z)},this.getCurrentViewport=function(w){return w.copy(v)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,z,F,H){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,z,F,H),Mt.viewport(v.copy(tt).multiplyScalar(Y).round())},this.getScissor=function(w){return w.copy(st)},this.setScissor=function(w,z,F,H){w.isVector4?st.set(w.x,w.y,w.z,w.w):st.set(w,z,F,H),Mt.scissor(S.copy(st).multiplyScalar(Y).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(w){Mt.setScissorTest(ft=w)},this.setOpaqueSort=function(w){$=w},this.setTransparentSort=function(w){Z=w},this.getClearColor=function(w){return w.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(w=!0,z=!0,F=!0){let H=0;if(w){let k=!1;if(T!==null){let ht=T.texture.format;k=ht===lu||ht===ou||ht===au}if(k){let ht=T.texture.type,xt=ht===_i||ht===pi||ht===Ol||ht===Hi||ht===iu||ht===su,bt=Ot.getClearColor(),St=Ot.getClearAlpha(),Gt=bt.r,Pt=bt.g,zt=bt.b;xt?(f[0]=Gt,f[1]=Pt,f[2]=zt,f[3]=St,N.clearBufferuiv(N.COLOR,0,f)):(d[0]=Gt,d[1]=Pt,d[2]=zt,d[3]=St,N.clearBufferiv(N.COLOR,0,d))}else H|=N.COLOR_BUFFER_BIT}z&&(H|=N.DEPTH_BUFFER_BIT),F&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",at,!1),kt.dispose(),wt.dispose(),Vt.dispose(),Ee.dispose(),R.dispose(),J.dispose(),mt.dispose(),gt.dispose(),Q.dispose(),It.dispose(),It.removeEventListener("sessionstart",gn),It.removeEventListener("sessionend",he),ut&&(ut.dispose(),ut=null),Ke.stop()};function xe(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let w=Kt.autoReset,z=ot.enabled,F=ot.autoUpdate,H=ot.needsUpdate,k=ot.type;jt(),Kt.autoReset=w,ot.enabled=z,ot.autoUpdate=F,ot.needsUpdate=H,ot.type=k}function at(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function O(w){let z=w.target;z.removeEventListener("dispose",O),nt(z)}function nt(w){lt(w),Vt.remove(w)}function lt(w){let z=Vt.get(w).programs;z!==void 0&&(z.forEach(function(F){Q.releaseProgram(F)}),w.isShaderMaterial&&Q.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,F,H,k,ht){z===null&&(z=se);let xt=k.isMesh&&k.matrixWorld.determinant()<0,bt=cf(w,z,F,H,k);Mt.setMaterial(H,xt);let St=F.index,Gt=1;if(H.wireframe===!0){if(St=X.getWireframeAttribute(F),St===void 0)return;Gt=2}let Pt=F.drawRange,zt=F.attributes.position,Te=Pt.start*Gt,cn=(Pt.start+Pt.count)*Gt;ht!==null&&(Te=Math.max(Te,ht.start*Gt),cn=Math.min(cn,(ht.start+ht.count)*Gt)),St!==null?(Te=Math.max(Te,0),cn=Math.min(cn,St.count)):zt!=null&&(Te=Math.max(Te,0),cn=Math.min(cn,zt.count));let Ue=cn-Te;if(Ue<0||Ue===1/0)return;mt.setup(k,H,bt,F,St);let Gn,be=Pe;if(St!==null&&(Gn=M.get(St),be=$t,be.setIndex(Gn)),k.isMesh)H.wireframe===!0?(Mt.setLineWidth(H.wireframeLinewidth*At()),be.setMode(N.LINES)):be.setMode(N.TRIANGLES);else if(k.isLine){let Ft=H.linewidth;Ft===void 0&&(Ft=1),Mt.setLineWidth(Ft*At()),k.isLineSegments?be.setMode(N.LINES):k.isLineLoop?be.setMode(N.LINE_LOOP):be.setMode(N.LINE_STRIP)}else k.isPoints?be.setMode(N.POINTS):k.isSprite&&be.setMode(N.TRIANGLES);if(k.isBatchedMesh)be.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)be.renderInstances(Te,Ue,k.count);else if(F.isInstancedBufferGeometry){let Ft=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Za=Math.min(F.instanceCount,Ft);be.renderInstances(Te,Ue,Za)}else be.render(Te,Ue)};function Zt(w,z,F){w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Mr(w,z,F),w.side=yi,w.needsUpdate=!0,Mr(w,z,F),w.side=pn):Mr(w,z,F)}this.compile=function(w,z,F=null){F===null&&(F=w),m=wt.get(F),m.init(),y.push(m),F.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),w!==F&&w.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights(x._useLegacyLights);let H=new Set;return w.traverse(function(k){let ht=k.material;if(ht)if(Array.isArray(ht))for(let xt=0;xt<ht.length;xt++){let bt=ht[xt];Zt(bt,F,k),H.add(bt)}else Zt(ht,F,k),H.add(ht)}),y.pop(),m=null,H},this.compileAsync=function(w,z,F=null){let H=this.compile(w,z,F);return new Promise(k=>{function ht(){if(H.forEach(function(xt){Vt.get(xt).currentProgram.isReady()&&H.delete(xt)}),H.size===0){k(w);return}setTimeout(ht,10)}vt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let ce=null;function Be(w){ce&&ce(w)}function gn(){Ke.stop()}function he(){Ke.start()}let Ke=new mu;Ke.setAnimationLoop(Be),typeof self<"u"&&Ke.setContext(self),this.setAnimationLoop=function(w){ce=w,It.setAnimationLoop(w),w===null?Ke.stop():Ke.start()},It.addEventListener("sessionstart",gn),It.addEventListener("sessionend",he),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),It.enabled===!0&&It.isPresenting===!0&&(It.cameraAutoUpdate===!0&&It.updateCamera(z),z=It.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,z,T),m=wt.get(w,y.length),m.init(),y.push(m),Tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Ut.setFromProjectionMatrix(Tt),j=this.localClippingEnabled,W=rt.init(this.clippingPlanes,j),_=kt.get(w,g.length),_.init(),g.push(_),zn(w,z,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort($,Z),this.info.render.frame++,W===!0&&rt.beginShadows();let F=m.state.shadowsArray;if(ot.render(F,w,z),W===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1)&&Ot.render(_,w),m.setupLights(x._useLegacyLights),z.isArrayCamera){let H=z.cameras;for(let k=0,ht=H.length;k<ht;k++){let xt=H[k];lc(_,w,xt,xt.viewport)}}else lc(_,w,z);T!==null&&(Xt.updateMultisampleRenderTarget(T),Xt.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(x,w,z),mt.resetDefaultState(),P=-1,D=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,g.pop(),g.length>0?_=g[g.length-1]:_=null};function zn(w,z,F,H){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)F=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ut.intersectsSprite(w)){H&&dt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Tt);let xt=J.update(w),bt=w.material;bt.visible&&_.push(w,xt,bt,F,dt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ut.intersectsObject(w))){let xt=J.update(w),bt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),dt.copy(w.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),dt.copy(xt.boundingSphere.center)),dt.applyMatrix4(w.matrixWorld).applyMatrix4(Tt)),Array.isArray(bt)){let St=xt.groups;for(let Gt=0,Pt=St.length;Gt<Pt;Gt++){let zt=St[Gt],Te=bt[zt.materialIndex];Te&&Te.visible&&_.push(w,xt,Te,F,dt.z,zt)}}else bt.visible&&_.push(w,xt,bt,F,dt.z,null)}}let ht=w.children;for(let xt=0,bt=ht.length;xt<bt;xt++)zn(ht[xt],z,F,H)}function lc(w,z,F,H){let k=w.opaque,ht=w.transmissive,xt=w.transparent;m.setupLightsView(F),W===!0&&rt.setGlobalState(x.clippingPlanes,F),ht.length>0&&lf(k,ht,z,F),H&&Mt.viewport(v.copy(H)),k.length>0&&br(k,z,F),ht.length>0&&br(ht,z,F),xt.length>0&&br(xt,z,F),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function lf(w,z,F,H){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;let ht=Wt.isWebGL2;ut===null&&(ut=new ei(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")?tr:_i,minFilter:Qn,samples:ht?4:0})),x.getDrawingBufferSize(_t),ht?ut.setSize(_t.x,_t.y):ut.setSize(Jo(_t.x),Jo(_t.y));let xt=x.getRenderTarget();x.setRenderTarget(ut),x.getClearColor(V),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let bt=x.toneMapping;x.toneMapping=xi,br(w,F,H),Xt.updateMultisampleRenderTarget(ut),Xt.updateRenderTargetMipmap(ut);let St=!1;for(let Gt=0,Pt=z.length;Gt<Pt;Gt++){let zt=z[Gt],Te=zt.object,cn=zt.geometry,Ue=zt.material,Gn=zt.group;if(Ue.side===pn&&Te.layers.test(H.layers)){let be=Ue.side;Ue.side=nn,Ue.needsUpdate=!0,cc(Te,F,H,cn,Ue,Gn),Ue.side=be,Ue.needsUpdate=!0,St=!0}}St===!0&&(Xt.updateMultisampleRenderTarget(ut),Xt.updateRenderTargetMipmap(ut)),x.setRenderTarget(xt),x.setClearColor(V,L),x.toneMapping=bt}function br(w,z,F){let H=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ht=w.length;k<ht;k++){let xt=w[k],bt=xt.object,St=xt.geometry,Gt=H===null?xt.material:H,Pt=xt.group;bt.layers.test(F.layers)&&cc(bt,z,F,St,Gt,Pt)}}function cc(w,z,F,H,k,ht){w.onBeforeRender(x,z,F,H,k,ht),w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(x,z,F,H,w,ht),k.transparent===!0&&k.side===pn&&k.forceSinglePass===!1?(k.side=nn,k.needsUpdate=!0,x.renderBufferDirect(F,z,H,k,w,ht),k.side=yi,k.needsUpdate=!0,x.renderBufferDirect(F,z,H,k,w,ht),k.side=pn):x.renderBufferDirect(F,z,H,k,w,ht),w.onAfterRender(x,z,F,H,k,ht)}function Mr(w,z,F){z.isScene!==!0&&(z=se);let H=Vt.get(w),k=m.state.lights,ht=m.state.shadowsArray,xt=k.state.version,bt=Q.getParameters(w,k.state,ht,z,F),St=Q.getProgramCacheKey(bt),Gt=H.programs;H.environment=w.isMeshStandardMaterial?z.environment:null,H.fog=z.fog,H.envMap=(w.isMeshStandardMaterial?R:Ee).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,Gt===void 0&&(w.addEventListener("dispose",O),Gt=new Map,H.programs=Gt);let Pt=Gt.get(St);if(Pt!==void 0){if(H.currentProgram===Pt&&H.lightsStateVersion===xt)return uc(w,bt),Pt}else bt.uniforms=Q.getUniforms(w),w.onBuild(F,bt,x),w.onBeforeCompile(bt,x),Pt=Q.acquireProgram(bt,St),Gt.set(St,Pt),H.uniforms=bt.uniforms;let zt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=rt.uniform),uc(w,bt),H.needsLights=uf(w),H.lightsStateVersion=xt,H.needsLights&&(zt.ambientLightColor.value=k.state.ambient,zt.lightProbe.value=k.state.probe,zt.directionalLights.value=k.state.directional,zt.directionalLightShadows.value=k.state.directionalShadow,zt.spotLights.value=k.state.spot,zt.spotLightShadows.value=k.state.spotShadow,zt.rectAreaLights.value=k.state.rectArea,zt.ltc_1.value=k.state.rectAreaLTC1,zt.ltc_2.value=k.state.rectAreaLTC2,zt.pointLights.value=k.state.point,zt.pointLightShadows.value=k.state.pointShadow,zt.hemisphereLights.value=k.state.hemi,zt.directionalShadowMap.value=k.state.directionalShadowMap,zt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,zt.spotShadowMap.value=k.state.spotShadowMap,zt.spotLightMatrix.value=k.state.spotLightMatrix,zt.spotLightMap.value=k.state.spotLightMap,zt.pointShadowMap.value=k.state.pointShadowMap,zt.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=Pt,H.uniformsList=null,Pt}function hc(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=vs.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function uc(w,z){let F=Vt.get(w);F.outputColorSpace=z.outputColorSpace,F.batching=z.batching,F.instancing=z.instancing,F.instancingColor=z.instancingColor,F.instancingMorph=z.instancingMorph,F.skinning=z.skinning,F.morphTargets=z.morphTargets,F.morphNormals=z.morphNormals,F.morphColors=z.morphColors,F.morphTargetsCount=z.morphTargetsCount,F.numClippingPlanes=z.numClippingPlanes,F.numIntersection=z.numClipIntersection,F.vertexAlphas=z.vertexAlphas,F.vertexTangents=z.vertexTangents,F.toneMapping=z.toneMapping}function cf(w,z,F,H,k){z.isScene!==!0&&(z=se),Xt.resetTextureUnits();let ht=z.fog,xt=H.isMeshStandardMaterial?z.environment:null,bt=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ei,St=(H.isMeshStandardMaterial?R:Ee).get(H.envMap||xt),Gt=H.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Pt=!!F.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!F.morphAttributes.position,Te=!!F.morphAttributes.normal,cn=!!F.morphAttributes.color,Ue=xi;H.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ue=x.toneMapping);let Gn=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,be=Gn!==void 0?Gn.length:0,Ft=Vt.get(H),Za=m.state.lights;if(W===!0&&(j===!0||w!==D)){let xn=w===D&&H.id===P;rt.setState(H,w,xn)}let _e=!1;H.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Za.state.version||Ft.outputColorSpace!==bt||k.isBatchedMesh&&Ft.batching===!1||!k.isBatchedMesh&&Ft.batching===!0||k.isInstancedMesh&&Ft.instancing===!1||!k.isInstancedMesh&&Ft.instancing===!0||k.isSkinnedMesh&&Ft.skinning===!1||!k.isSkinnedMesh&&Ft.skinning===!0||k.isInstancedMesh&&Ft.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ft.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ft.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ft.instancingMorph===!1&&k.morphTexture!==null||Ft.envMap!==St||H.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==rt.numPlanes||Ft.numIntersection!==rt.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==Pt||Ft.morphTargets!==zt||Ft.morphNormals!==Te||Ft.morphColors!==cn||Ft.toneMapping!==Ue||Wt.isWebGL2===!0&&Ft.morphTargetsCount!==be)&&(_e=!0):(_e=!0,Ft.__version=H.version);let Ci=Ft.currentProgram;_e===!0&&(Ci=Mr(H,z,k));let fc=!1,Ds=!1,Ja=!1,$e=Ci.getUniforms(),Pi=Ft.uniforms;if(Mt.useProgram(Ci.program)&&(fc=!0,Ds=!0,Ja=!0),H.id!==P&&(P=H.id,Ds=!0),fc||D!==w){$e.setValue(N,"projectionMatrix",w.projectionMatrix),$e.setValue(N,"viewMatrix",w.matrixWorldInverse);let xn=$e.map.cameraPosition;xn!==void 0&&xn.setValue(N,dt.setFromMatrixPosition(w.matrixWorld)),Wt.logarithmicDepthBuffer&&$e.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&$e.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),D!==w&&(D=w,Ds=!0,Ja=!0)}if(k.isSkinnedMesh){$e.setOptional(N,k,"bindMatrix"),$e.setOptional(N,k,"bindMatrixInverse");let xn=k.skeleton;xn&&(Wt.floatVertexTextures?(xn.boneTexture===null&&xn.computeBoneTexture(),$e.setValue(N,"boneTexture",xn.boneTexture,Xt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&($e.setOptional(N,k,"batchingTexture"),$e.setValue(N,"batchingTexture",k._matricesTexture,Xt));let Ka=F.morphAttributes;if((Ka.position!==void 0||Ka.normal!==void 0||Ka.color!==void 0&&Wt.isWebGL2===!0)&&et.update(k,F,Ci),(Ds||Ft.receiveShadow!==k.receiveShadow)&&(Ft.receiveShadow=k.receiveShadow,$e.setValue(N,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Pi.envMap.value=St,Pi.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),Ds&&($e.setValue(N,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&hf(Pi,Ja),ht&&H.fog===!0&&K.refreshFogUniforms(Pi,ht),K.refreshMaterialUniforms(Pi,H,Y,B,ut),vs.upload(N,hc(Ft),Pi,Xt)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(vs.upload(N,hc(Ft),Pi,Xt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&$e.setValue(N,"center",k.center),$e.setValue(N,"modelViewMatrix",k.modelViewMatrix),$e.setValue(N,"normalMatrix",k.normalMatrix),$e.setValue(N,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let xn=H.uniformsGroups;for(let ja=0,ff=xn.length;ja<ff;ja++)if(Wt.isWebGL2){let dc=xn[ja];gt.update(dc,Ci),gt.bind(dc,Ci)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ci}function hf(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function uf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,z,F){Vt.get(w.texture).__webglTexture=z,Vt.get(w.depthTexture).__webglTexture=F;let H=Vt.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=F===void 0,H.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,z){let F=Vt.get(w);F.__webglFramebuffer=z,F.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,F=0){T=w,A=z,E=F;let H=!0,k=null,ht=!1,xt=!1;if(w){let St=Vt.get(w);St.__useDefaultFramebuffer!==void 0?(Mt.bindFramebuffer(N.FRAMEBUFFER,null),H=!1):St.__webglFramebuffer===void 0?Xt.setupRenderTarget(w):St.__hasExternalTextures&&Xt.rebindTextures(w,Vt.get(w.texture).__webglTexture,Vt.get(w.depthTexture).__webglTexture);let Gt=w.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(xt=!0);let Pt=Vt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pt[z])?k=Pt[z][F]:k=Pt[z],ht=!0):Wt.isWebGL2&&w.samples>0&&Xt.useMultisampledRTT(w)===!1?k=Vt.get(w).__webglMultisampledFramebuffer:Array.isArray(Pt)?k=Pt[F]:k=Pt,v.copy(w.viewport),S.copy(w.scissor),U=w.scissorTest}else v.copy(tt).multiplyScalar(Y).floor(),S.copy(st).multiplyScalar(Y).floor(),U=ft;if(Mt.bindFramebuffer(N.FRAMEBUFFER,k)&&Wt.drawBuffers&&H&&Mt.drawBuffers(w,k),Mt.viewport(v),Mt.scissor(S),Mt.setScissorTest(U),ht){let St=Vt.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,F)}else if(xt){let St=Vt.get(w.texture),Gt=z||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,St.__webglTexture,F||0,Gt)}P=-1},this.readRenderTargetPixels=function(w,z,F,H,k,ht,xt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=Vt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&xt!==void 0&&(bt=bt[xt]),bt){Mt.bindFramebuffer(N.FRAMEBUFFER,bt);try{let St=w.texture,Gt=St.format,Pt=St.type;if(Gt!==Cn&&yt.convert(Gt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let zt=Pt===tr&&(vt.has("EXT_color_buffer_half_float")||Wt.isWebGL2&&vt.has("EXT_color_buffer_float"));if(Pt!==_i&&yt.convert(Pt)!==N.getParameter(N.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Pt===kn&&(Wt.isWebGL2||vt.has("OES_texture_float")||vt.has("WEBGL_color_buffer_float")))&&!zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-H&&F>=0&&F<=w.height-k&&N.readPixels(z,F,H,k,yt.convert(Gt),yt.convert(Pt),ht)}finally{let St=T!==null?Vt.get(T).__webglFramebuffer:null;Mt.bindFramebuffer(N.FRAMEBUFFER,St)}}},this.copyFramebufferToTexture=function(w,z,F=0){let H=Math.pow(2,-F),k=Math.floor(z.image.width*H),ht=Math.floor(z.image.height*H);Xt.setTexture2D(z,0),N.copyTexSubImage2D(N.TEXTURE_2D,F,0,0,w.x,w.y,k,ht),Mt.unbindTexture()},this.copyTextureToTexture=function(w,z,F,H=0){let k=z.image.width,ht=z.image.height,xt=yt.convert(F.format),bt=yt.convert(F.type);Xt.setTexture2D(F,0),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment),z.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,H,w.x,w.y,k,ht,xt,bt,z.image.data):z.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,H,w.x,w.y,z.mipmaps[0].width,z.mipmaps[0].height,xt,z.mipmaps[0].data):N.texSubImage2D(N.TEXTURE_2D,H,w.x,w.y,xt,bt,z.image),H===0&&F.generateMipmaps&&N.generateMipmap(N.TEXTURE_2D),Mt.unbindTexture()},this.copyTextureToTexture3D=function(w,z,F,H,k=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ht=Math.round(w.max.x-w.min.x),xt=Math.round(w.max.y-w.min.y),bt=w.max.z-w.min.z+1,St=yt.convert(H.format),Gt=yt.convert(H.type),Pt;if(H.isData3DTexture)Xt.setTexture3D(H,0),Pt=N.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)Xt.setTexture2DArray(H,0),Pt=N.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let zt=N.getParameter(N.UNPACK_ROW_LENGTH),Te=N.getParameter(N.UNPACK_IMAGE_HEIGHT),cn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ue=N.getParameter(N.UNPACK_SKIP_ROWS),Gn=N.getParameter(N.UNPACK_SKIP_IMAGES),be=F.isCompressedTexture?F.mipmaps[k]:F.image;N.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,w.min.x),N.pixelStorei(N.UNPACK_SKIP_ROWS,w.min.y),N.pixelStorei(N.UNPACK_SKIP_IMAGES,w.min.z),F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Pt,k,z.x,z.y,z.z,ht,xt,bt,St,Gt,be.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Pt,k,z.x,z.y,z.z,ht,xt,bt,St,be.data):N.texSubImage3D(Pt,k,z.x,z.y,z.z,ht,xt,bt,St,Gt,be),N.pixelStorei(N.UNPACK_ROW_LENGTH,zt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Te),N.pixelStorei(N.UNPACK_SKIP_PIXELS,cn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ue),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gn),k===0&&H.generateMipmaps&&N.generateMipmap(Pt),Mt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?Xt.setTextureCube(w,0):w.isData3DTexture?Xt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Xt.setTexture2DArray(w,0):Xt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){A=0,E=0,T=null,Mt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Fl?"display-p3":"srgb",e.unpackColorSpace=ae.workingColorSpace===Pa?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},fl=class extends Ts{};fl.prototype.isWebGL1Renderer=!0;var _a=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},nr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dl=class extends sn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=He,h=He,u,p){super(null,a,o,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ya=class extends Ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ms=new me,qh=new me,Yr=[],Yh=new ni,mx=new me,Zs=new qt,Js=new bi,ir=class extends qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Yh.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(Yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Js.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ms),qh.multiplyMatrices(n,ms),Zs.matrixWorld=qh,Zs.raycast(t,Yr);for(let a=0,o=Yr.length;a<o;a++){let l=Yr[a];l.instanceId=r,l.object=this,e.push(l)}Yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new dl(new Float32Array(i*this.count),i,this.count,ru,kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var sr=class extends Mi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zh=new me,pl=new ha,Zr=new bi,Jr=new C,rr=class extends ze{constructor(t=new Re,e=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Zr.radius+=r,t.ray.intersectsSphere(Zr)===!1)return;Zh.copy(i).invert(),pl.copy(t.ray).applyMatrix4(Zh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let d=p,_=f;d<_;d++){let m=c.getX(d);Jr.fromBufferAttribute(u,m),Jh(Jr,m,l,i,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let d=p,_=f;d<_;d++)Jr.fromBufferAttribute(u,d),Jh(Jr,d,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jh(s,t,e,n,i,r,a){let o=pl.distanceSqToPoint(s);if(o<e){let l=new C;pl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var va=class extends sn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],p=n[i+1]-h,f=(a-h)/p;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new ct:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,i=[],r=[],a=[],o=new C,l=new me;for(let f=0;f<=t;f++){let d=f/t;i[f]=this.getTangentAt(d,new C)}r[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ve(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,d))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ve(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],f*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends bn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ml=class extends ar{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;p*=h,f*=h,i(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Kr=new C,Oo=new Hl,Fo=new Hl,Bo=new Hl,As=class extends bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Kr.subVectors(i[0],i[1]).add(i[0]),c=Kr);let u=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Kr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),Oo.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,d,_,m),Fo.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,d,_,m),Bo.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&(Oo.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Fo.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Bo.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Oo.calc(l),Fo.calc(l),Bo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kh(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function gx(s,t){let e=1-s;return e*e*t}function xx(s,t){return 2*(1-s)*s*t}function _x(s,t){return s*s*t}function js(s,t,e,n){return gx(s,t)+xx(s,e)+_x(s,n)}function yx(s,t){let e=1-s;return e*e*e*t}function vx(s,t){let e=1-s;return 3*e*e*s*t}function bx(s,t){return 3*(1-s)*s*s*t}function Mx(s,t){return s*s*s*t}function Qs(s,t,e,n,i){return yx(s,t)+vx(s,e)+bx(s,n)+Mx(s,i)}var ba=class extends bn{constructor(t=new ct,e=new ct,n=new ct,i=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,i.x,r.x,a.x,o.x),Qs(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gl=class extends bn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qs(t,i.x,r.x,a.x,o.x),Qs(t,i.y,r.y,a.y,o.y),Qs(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends bn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xl=class extends bn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends bn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(js(t,i.x,r.x,a.x),js(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends bn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(js(t,i.x,r.x,a.x),js(t,i.y,r.y,a.y),js(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Kh(o,l.x,c.x,h.x,u.x),Kh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ct().fromArray(i))}return this}},_l=Object.freeze({__proto__:null,ArcCurve:ml,CatmullRomCurve3:As,CubicBezierCurve:ba,CubicBezierCurve3:gl,EllipseCurve:ar,LineCurve:Ma,LineCurve3:xl,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Sa,SplineCurve:Ea}),yl=class extends bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _l[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new _l[i.type]().fromJSON(i))}return this}},vl=class extends yl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ma(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new wa(this.currentPoint.clone(),new ct(t,e),new ct(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new ba(this.currentPoint.clone(),new ct(t,e),new ct(n,i),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new ar(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bl=class s extends Re{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ve(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new C,p=new ct,f=new C,d=new C,_=new C,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,f.x=g*1,f.y=-m,f.z=g*0,d.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(d)}for(let y=0;y<=e;y++){let x=n+y*h*i,b=Math.sin(x),A=Math.cos(x);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*b,u.y=t[E].y,u.z=t[E].x*A,a.push(u.x,u.y,u.z),p.x=y/e,p.y=E/(t.length-1),o.push(p.x,p.y);let T=l[3*E+0]*b,P=l[3*E+1],D=l[3*E+0]*A;c.push(T,P,D)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let b=x+y*t.length,A=b,E=b+t.length,T=b+t.length+1,P=b+1;r.push(A,E,P),r.push(T,P,E)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Ta=class s extends bl{constructor(t=1,e=1,n=4,i=8){let r=new vl;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},or=class s extends Re{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new C,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Bn=class s extends Re{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],f=[],d=0,_=[],m=n/2,g=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(p,3)),this.setAttribute("uv",new ie(f,2));function y(){let b=new C,A=new C,E=0,T=(e-t)/n;for(let P=0;P<=r;P++){let D=[],v=P/r,S=v*(e-t)+t;for(let U=0;U<=i;U++){let V=U/i,L=V*l+o,G=Math.sin(L),B=Math.cos(L);A.x=S*G,A.y=-v*n+m,A.z=S*B,u.push(A.x,A.y,A.z),b.set(G,T,B).normalize(),p.push(b.x,b.y,b.z),f.push(V,1-v),D.push(d++)}_.push(D)}for(let P=0;P<i;P++)for(let D=0;D<r;D++){let v=_[D][P],S=_[D+1][P],U=_[D+1][P+1],V=_[D][P+1];h.push(v,S,V),h.push(S,U,V),E+=6}c.addGroup(g,E,0),g+=E}function x(b){let A=d,E=new ct,T=new C,P=0,D=b===!0?t:e,v=b===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,m*v,0),p.push(0,v,0),f.push(.5,.5),d++;let S=d;for(let U=0;U<=i;U++){let L=U/i*l+o,G=Math.cos(L),B=Math.sin(L);T.x=D*B,T.y=m*v,T.z=D*G,u.push(T.x,T.y,T.z),p.push(0,v,0),E.x=G*.5+.5,E.y=B*.5*v+.5,f.push(E.x,E.y),d++}for(let U=0;U<i;U++){let V=A+U,L=S+U;b===!0?h.push(L,L+1,V):h.push(L+1,L,V),P+=3}c.addGroup(g,P,b===!0?1:2),g+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class s extends Bn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ml=class s extends Re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new C,b=new C,A=new C;for(let E=0;E<e.length;E+=3)f(e[E+0],x),f(e[E+1],b),f(e[E+2],A),l(x,b,A,y)}function l(y,x,b,A){let E=A+1,T=[];for(let P=0;P<=E;P++){T[P]=[];let D=y.clone().lerp(b,P/E),v=x.clone().lerp(b,P/E),S=E-P;for(let U=0;U<=S;U++)U===0&&P===E?T[P][U]=D:T[P][U]=D.clone().lerp(v,U/S)}for(let P=0;P<E;P++)for(let D=0;D<2*(E-P)-1;D++){let v=Math.floor(D/2);D%2===0?(p(T[P][v+1]),p(T[P+1][v]),p(T[P][v])):(p(T[P][v+1]),p(T[P+1][v+1]),p(T[P+1][v]))}}function c(y){let x=new C;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(y),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function h(){let y=new C;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let b=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;a.push(b,1-A)}d(),u()}function u(){for(let y=0;y<a.length;y+=6){let x=a[y+0],b=a[y+2],A=a[y+4],E=Math.max(x,b,A),T=Math.min(x,b,A);E>.9&&T<.1&&(x<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,x){let b=y*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function d(){let y=new C,x=new C,b=new C,A=new C,E=new ct,T=new ct,P=new ct;for(let D=0,v=0;D<r.length;D+=9,v+=6){y.set(r[D+0],r[D+1],r[D+2]),x.set(r[D+3],r[D+4],r[D+5]),b.set(r[D+6],r[D+7],r[D+8]),E.set(a[v+0],a[v+1]),T.set(a[v+2],a[v+3]),P.set(a[v+4],a[v+5]),A.copy(y).add(x).add(b).divideScalar(3);let S=m(A);_(E,v+0,y,S),_(T,v+2,x,S),_(P,v+4,b,S)}}function _(y,x,b,A){A<0&&y.x===1&&(a[x]=y.x-1),b.x===0&&b.z===0&&(a[x]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var Aa=class s extends Ml{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Si=class s extends Re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,p=new C,f=[],d=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],x=g/n,b=0;g===0&&a===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let A=0;A<=e;A++){let E=A/e;u.x=-t*Math.cos(i+E*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(i+E*r)*Math.sin(a+x*o),d.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),m.push(E+b,1-x),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let x=h[g][y+1],b=h[g][y],A=h[g+1][y],E=h[g+1][y+1];(g!==0||a>0)&&f.push(x,b,E),(g!==n-1||l<Math.PI)&&f.push(b,A,E)}this.setIndex(f),this.setAttribute("position",new ie(d,3)),this.setAttribute("normal",new ie(_,3)),this.setAttribute("uv",new ie(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hn=class s extends Re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new C,u=new C,p=new C;for(let f=0;f<=n;f++)for(let d=0;d<=i;d++){let _=d/i*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(d/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let d=1;d<=i;d++){let _=(i+1)*f+d-1,m=(i+1)*(f-1)+d-1,g=(i+1)*(f-1)+d,y=(i+1)*f+d;a.push(_,m,y),a.push(m,g,y)}this.setIndex(a),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var lr=class s extends Re{constructor(t=new Sa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new C,l=new C,c=new ct,h=new C,u=[],p=[],f=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(p,3)),this.setAttribute("uv",new ie(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),g()}function m(x){h=t.getPointAt(x/e,h);let b=a.normals[x],A=a.binormals[x];for(let E=0;E<=i;E++){let T=E/i*Math.PI*2,P=Math.sin(T),D=-Math.cos(T);l.x=D*b.x+P*A.x,l.y=D*b.y+P*A.y,l.z=D*b.z+P*A.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let x=1;x<=e;x++)for(let b=1;b<=i;b++){let A=(i+1)*(x-1)+(b-1),E=(i+1)*x+(b-1),T=(i+1)*x+b,P=(i+1)*(x-1)+b;d.push(A,E,P),d.push(E,T,P)}}function y(){for(let x=0;x<=e;x++)for(let b=0;b<=i;b++)c.x=x/e,c.y=b/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new _l[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Pn=class extends Mi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hu,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function jr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function wx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Rs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=t,o=2*e-n;break;case ih:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:a=t,l=2*n-e;break;case ih:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(i-e),_=d*d,m=_*d,g=-p*m+2*p*_-p*d,y=(1+p)*m+(-1.5-2*p)*_+(-.5+p)*d+1,x=(-1-f)*m+(1.5+f)*_+.5*d,b=f*m-f*_;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+y*a[c+A]+x*a[l+A]+b*a[u+A];return r}},Sl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[c+p]*u+a[l+p]*h;return r}},El=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case ho:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return ho}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&wx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ho,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let _=e[u+d];if(_!==e[p+d]||_!==e[f+d]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ea;var $i=class extends Ln{};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ta;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Ln{};Tl.prototype.ValueTypeName="color";var Al=class extends Ln{};Al.prototype.ValueTypeName="number";var Rl=class extends Rs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},cr=class extends Ln{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};cr.prototype.ValueTypeName="quaternion";cr.prototype.DefaultInterpolation=ea;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Ln{};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=ta;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends Ln{};Cl.prototype.ValueTypeName="vector";var Pl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null}}},Sx=new Pl,Ll=class{constructor(t){this.manager=t!==void 0?t:Sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ra=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},hr=class extends Ra{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ho=new me,jh=new C,Qh=new C,Il=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new er,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(jh),Qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qh),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zl=class extends Il{constructor(){super(new Es(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends Ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new zl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Vl="\\[\\]\\.:\\/",Ex=new RegExp("["+Vl+"]","g"),Gl="[^"+Vl+"]",Tx="[^"+Vl.replace("\\.","")+"]",Ax=/((?:WC+[\/:])*)/.source.replace("WC",Gl),Rx=/(WCOD+)?/.source.replace("WCOD",Tx),Cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),Px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),Lx=new RegExp("^"+Ax+Rx+Cx+Px+"$"),Ix=["material","materials","bones","map"],Dl=class{constructor(t,e,n){let i=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(t){let e=Lx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ix.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Dl;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Wl=new Map;function Se(s,t={}){let e=s+"|"+(t.emissive||0)+"|"+(t.flat?1:0)+"|"+(t.opacity||1)+"|"+(t.side||0);if(!Wl.has(e)){let n=new Pn({color:s,flatShading:!!t.flat});t.emissive&&(n.emissive=new Lt(t.emissive),n.emissiveIntensity=t.ei||1),t.opacity&&t.opacity<1&&(n.transparent=!0,n.opacity=t.opacity,n.depthWrite=!1),t.side&&(n.side=pn),Wl.set(e,n)}return Wl.get(e)}var Xl=new Map;function We(s,t){if(!Xl.has(s)){let e=t();e.__shared=!0,Xl.set(s,e)}return Xl.get(s)}var te=()=>We("sph",()=>new Si(1,14,10)),ue=()=>We("sphlo",()=>new Si(1,8,6)),ee=()=>We("cyl",()=>new Bn(1,1,1,10)),oe=()=>We("box",()=>new Wi(1,1,1)),Yi=()=>We("cone4",()=>new Xi(1,1,4)),ql=()=>We("cone",()=>new Xi(1,1,10));function q(s,t,e,n,i,r,a,o,l,c={}){let h=new qt(t,typeof e=="object"&&e.isMaterial?e:Se(e,c));return h.scale.set(n,i,r),h.position.set(a,o,l),c.rx&&(h.rotation.x=c.rx),c.ry&&(h.rotation.y=c.ry),c.rz&&(h.rotation.z=c.rz),h.castShadow=c.shadow!==!1,h.receiveShadow=!1,s.add(h),h}var we=(s,t=0,e=0,n=0)=>{let i=new Ge;return i.position.set(t,e,n),s&&s.add(i),i},zx=[[0,-.04,.03],[0,.08,-.02],[.004,.19,-.01],[.012,.25,.06],[.026,.23,.15],[.042,.15,.2],[.055,.075,.17]],Mu=new C(.02,.14,.08);function $l(s,t,e,n=0){let i=zx.map(([f,d,_])=>new C(f,d,_)),r=new As(i),a=28,o=9,l=new lr(r,a,s,o,!1),c=l.attributes.position,h=new C,u=new C,p=new C;for(let f=0;f<=a;f++){let d=f/a,_=n+(e-n)*d;r.getPointAt(d,u);let m=1.15-.6*_,g=p.copy(Mu).sub(u).setX(0).normalize().multiplyScalar(s*t*1.2);for(let y=0;y<=o;y++){let x=f*(o+1)+y;h.fromBufferAttribute(c,x),h.sub(u).multiplyScalar(m).add(u).add(g),c.setXYZ(x,h.x,h.y,h.z)}}if(n>0||e<1){let f=new As(Array.from({length:12},(m,g)=>r.getPointAt(n+(e-n)*g/11))),d=new lr(f,20,s,o,!1),_=d.attributes.position;for(let m=0;m<=20;m++){let g=m/20,y=n+(e-n)*g;f.getPointAt(g,u);let x=1.15-.6*y,b=p.copy(Mu).sub(u).setX(0).normalize().multiplyScalar(s*t*1.2);for(let A=0;A<=o;A++){let E=m*(o+1)+A;h.fromBufferAttribute(_,E),h.sub(u).multiplyScalar(x).add(u).add(b),_.setXYZ(E,h.x,h.y,h.z)}}return l.dispose(),d.computeVertexNormals(),d}return l.computeVertexNormals(),l}function wu(s,t,e={}){let n=t.size||1,i=t.len||1,r=t.leg!=null?t.leg:.4,a=t.wide||1,o=t.fluff||0,l=new Ge,c=we(l);c.scale.setScalar(n);let h=r+.12,u=we(c,0,h+.16,0),p=s.base,f=s.white;q(u,te(),p,.25*a*(1+o*.18),.23*(1+o*.15),.45*i,0,0,0),q(u,te(),f,.2*a,.15,.38*i,0,-.08,.02),q(u,te(),f,.19*a*(1+o*.3),.2*(1+o*.2),.16,0,-.02,.33*i),s.saddle&&q(u,te(),s.saddle,.22*a,.14,.4*i,0,.1,-.02),s.patch&&q(u,te(),s.patch,.2*a,.17,.2,.07,.07,-.12*i),o>.6&&q(u,te(),p,.27*a,.26,.22,0,.04,.26*i);let d=[],_=.3*i,m=.13*a;for(let[S,U]of[[m,_],[-m,_],[m,-_],[-m,-_]]){let V=we(u,S,-.08,U),L=s.tan||p;q(V,ee(),L,.065*(1+o*.4),h*.62,.065*(1+o*.4),0,-h*.3,0),q(V,ee(),s.sock||f,.058,h*.42,.058,0,-h*.72,0);let G=q(V,ue(),s.sock||f,.07,.045,.085,0,-h+.04,.02);o>.9&&s.pom&&q(V,ue(),p,.09,.07,.09,0,-h*.75,0),d.push({pv:V,paw:G})}let g=we(u,0,.16,.38*i),y=we(g,0,.1,.05),x=.2*(1+o*.15);if(q(y,te(),s.head||p,x*1.08*(a>1.2?1.2:1),x,x,0,.04,0),s.cheek)for(let S of[-1,1])q(y,te(),s.cheek,.095,.085,.09,S*.1,-.03,.08);let b=t.snout!=null?t.snout:.3;q(y,te(),s.muzzle||f,.09*(a>1.2?1.4:1),.075,.08+b*.22,0,-.02,.12+b*.2),q(y,ue(),s.nose||1314834,.035,.028,.03,0,.02,.19+b*.42);let A=we(y,0,-.06,.1);q(A,ue(),8004656,.06,.02,.06+b*.12,0,.01,.05+b*.12,{shadow:!1}),q(A,te(),s.muzzle||f,.065,.03,.06+b*.16,0,-.015,.04+b*.16);let E=[];for(let S of[-1,1])E.push(q(y,ue(),s.eyes||1182987,.032,.026,.02,S*.085,.08,x*.86,{shadow:!1})),q(y,ue(),16777215,.009,.009,.006,S*.085+.01,.092,x*.86+.016,{shadow:!1}),s.brow&&q(y,ue(),s.brow,.024,.016,.012,S*.07,.15,x*.82,{shadow:!1});let T=[];for(let S of[-1,1]){let U=we(y,S*.1,.17,-.01);if(t.ears==="prick"||t.ears==="half"){let V=q(U,Yi(),s.earOut||p,.075,.19,.05,0,.08,0,{rz:-S*.22,ry:Math.PI/4});q(U,Yi(),s.ear||15780272,.045,.13,.02,0,.065,.025,{rz:-S*.22,ry:Math.PI/4,shadow:!1}),t.ears==="half"&&(U.rotation.x=.9,U.position.y=.15)}else t.ears==="flop"&&(U.position.set(S*.17,.08,-.01),q(U,te(),s.earOut||s.ear2||p,.05,.13*(1+o*.3),.09,0,-.07,0,{rz:S*.15}));T.push(U)}o>.9&&s.topknot&&q(y,te(),p,.13,.11,.13,0,.19,-.02);let P=we(u,0,.13,-.42*i),D=s.tail||s.saddle||p;if(t.tail==="curl"){let S=We("curl2",()=>$l(.062,0,1)),U=We("curl2in",()=>$l(.048,.55,.86)),V=We("curl2tip",()=>$l(.065,0,1,.8)),L=new qt(S,Se(D));L.castShadow=!0,P.add(L),P.add(new qt(U,Se(s.white))),P.add(new qt(V,Se(s.white))),P.scale.setScalar(1+o*.4)}else t.tail==="plume"?q(P,te(),D,.07*(1+o),.07*(1+o),.26,0,.06,-.15,{rx:-.7}):t.tail==="stub"?q(P,ue(),D,.06,.05,.06,0,0,-.02):t.tail==="whip"?q(P,ee(),D,.03,.4,.03,0,.05,-.17,{rx:-1}):t.tail==="pom"&&(q(P,ee(),D,.025,.2,.025,0,.06,-.06,{rx:-.6}),q(P,te(),D,.08,.08,.08,0,.14,-.12));let v={neck:we(u,0,.17,.36*i),head:we(y,0,.17,-.02),face:we(y,0,.08,x*.92),back:we(u,0,.02,-.02),feet:d.map(S=>we(S.pv,0,-h+.05,.01))};return v.neck.rotation.x=-.75,{root:l,scale:c,body:u,neck:g,head:y,jaw:A,tail:P,legs:d,ears:T,eyes:E,attach:v,legTop:h,S:n,L:i,size:n,worn:{}}}function Dx(s){let t=Wn[s]||Wn.red;return{base:t.base,white:t.white,saddle:t.saddle,tan:t.tan,cheek:t.tan||t.white,muzzle:t.white,ear:t.ear,brow:t.brow,nose:t.nose,sock:t.white,head:(t.saddle,t.base),tail:t.saddle||t.base,earOut:t.saddle||t.base}}var Nx={len:1.05,leg:.36,size:1,ears:"prick",tail:"curl",snout:.26,fluff:.25};function dr(s,t={}){let e=wu(Dx(s),Nx);if(s==="dirty"&&q(e.head,te(),Wn.dirty.saddle,.16,.08,.15,0,.14,-.02,{shadow:!1}),s==="bt")for(let n of[-1,1])q(e.head,ue(),Wn.bt.tan,.06,.05,.08,n*.06,-.01,.13);return Ux(e,t),e}function Ux(s,t){for(let e of Object.keys(s.worn))for(let n of s.worn[e])n.parent&&n.parent.remove(n);s.worn={};for(let[e,n]of Object.entries(t||{})){if(!n)continue;let i=Xn.find(o=>o.id===n);if(!i)continue;let r=s.worn[e]=[],a=(o,l)=>{let c=we(o);l(c),r.push(c)};if(i.id==="collar"&&a(s.attach.neck,o=>{let l=new qt(We("collar",()=>new Hn(.165,.03,6,16)),Se(i.col));l.rotation.x=Math.PI/2,o.add(l),q(o,ue(),16765503,.03,.03,.03,0,-.02,.17)}),i.id==="scarf"&&a(s.attach.neck,o=>{let l=new qt(We("scarf",()=>new Hn(.17,.055,8,16)),Se(i.col));l.rotation.x=Math.PI/2,o.add(l),q(o,oe(),i.col,.08,.2,.03,.1,-.08,.15,{rz:.3}),q(o,oe(),i.col2,.082,.03,.032,.12,-.15,.15,{rz:.3})}),i.id==="bandana"&&a(s.attach.neck,o=>{let l=new qt(We("collar",()=>new Hn(.165,.03,6,16)),Se(i.col));l.rotation.x=Math.PI/2,o.add(l),q(o,Yi(),i.col,.14,.2,.03,0,-.06,.16,{rx:Math.PI,ry:Math.PI/4})}),i.id==="flowers"&&a(s.attach.neck,o=>{let l=new qt(We("collar",()=>new Hn(.165,.03,6,16)),Se(3841354));l.rotation.x=Math.PI/2,o.add(l);for(let c=0;c<9;c++){let h=c/9*Math.PI*2;q(o,ue(),c%2?i.col:i.col2,.045,.045,.045,Math.cos(h)*.17,0,Math.sin(h)*.17)}}),i.id==="beanie"&&a(s.attach.head,o=>{q(o,te(),i.col,.17,.11,.17,0,-.03,0);let l=new qt(We("brim",()=>new Hn(.16,.035,6,16)),Se(i.col2));l.rotation.x=Math.PI/2,l.position.y=-.06,o.add(l),q(o,ue(),i.col2,.055,.055,.055,0,.09,0)}),i.id==="straw"&&a(s.attach.head,o=>{q(o,ee(),i.col,.3,.015,.3,0,-.02,0),q(o,ee(),i.col,.13,.1,.13,0,.04,0),q(o,ee(),i.col2,.135,.03,.135,0,0,0)}),i.id==="crown"&&a(s.attach.head,o=>{q(o,ee(),i.col,.1,.06,.1,0,0,0,{emissive:5583616});for(let l=0;l<5;l++){let c=l/5*Math.PI*2;q(o,Yi(),i.col,.03,.08,.03,Math.cos(c)*.085,.06,Math.sin(c)*.085)}q(o,ue(),16726876,.025,.025,.025,0,.01,.1)}),i.id==="shades"&&a(s.attach.face,o=>{for(let l of[-1,1])q(o,ee(),i.col,.055,.02,.045,l*.075,0,0,{rx:Math.PI/2});q(o,oe(),i.col,.07,.012,.012,0,.01,0)}),i.id==="jacket"&&a(s.attach.back,o=>{q(o,te(),i.col,.275,.24,.42,0,.03,.03),q(o,ee(),16777215,.2,.02,.2,0,.02,.38,{rx:Math.PI/2})}),i.id==="pack"&&a(s.attach.back,o=>{q(o,oe(),i.col,.3,.12,.24,0,.26,-.02),q(o,oe(),15913323,.31,.04,.05,0,.27,.06),q(o,oe(),2775616,.03,.3,.04,.2,.08,.06),q(o,oe(),2775616,.03,.3,.04,-.2,.08,.06)}),i.id==="detective"&&a(s.attach.head,o=>{q(o,te(),i.col,.175,.12,.185,0,-.02,0),q(o,oe(),i.col2,.16,.02,.12,0,-.06,.16,{rx:.25}),q(o,oe(),i.col2,.16,.02,.1,0,-.06,-.16,{rx:-.25}),q(o,ue(),i.col2,.03,.03,.03,0,.1,0);for(let l of[-1,1])q(o,oe(),i.col2,.02,.1,.06,l*.17,-.07,0)}),i.id==="blockbandana"&&a(s.attach.neck,o=>{let l=new qt(We("collar",()=>new Hn(.165,.03,6,16)),Se(i.col));l.rotation.x=Math.PI/2,o.add(l),q(o,Yi(),i.col,.14,.2,.03,0,-.06,.16,{rx:Math.PI,ry:Math.PI/4});for(let[c,h]of[[-.04,-.03],[.04,-.03],[0,-.1]])q(o,ue(),i.col2,.018,.018,.01,c,h,.185,{shadow:!1})}),i.id==="booties")for(let o of s.attach.feet)a(o,l=>{q(l,ee(),i.col,.08,.1,.08,0,.02,0)})}}function Su(s){let t=s.shape,e={base:s.col,white:s.col2,muzzle:s.col2,sock:s.col2,ear:s.breed==="shiba"?15782845:s.col2,eyes:s.eyes,nose:1314834};return(s.breed==="golden"||s.breed==="dane"||s.breed==="dachshund")&&(e.white=s.col2,e.muzzle=s.col,e.sock=s.col),s.breed==="poodle"&&(e.muzzle=s.col,e.sock=s.col,e.white=s.col,e.pom=!0,e.topknot=!0),s.breed==="bulldog"&&(e.patch=s.col2,e.muzzle=16117736),s.breed==="husky"&&(e.saddle=5593439,e.cheek=15921906,e.brow=15921906),s.breed==="collie"&&(e.white=16118766,e.muzzle=16118766,e.head=s.col),s.breed==="shiba"&&(e.saddle=8018490,e.cheek=s.col2,e.brow=s.col2,e.tail=10122312),s.breed==="corgi"&&(e.cheek=s.col2),wu(e,t)}function Yl(s){let t=new Ge,e=s.kid?.68:1,n=we(t);n.scale.setScalar(e);let i=[],r=[];for(let h of[-1,1]){let u=we(n,h*.12,.85,0);q(u,ee(),s.pants,.085,.8,.085,0,-.4,0),q(u,oe(),s.shoes||2763306,.13,.08,.22,0,-.82,.04),i.push(u)}let a=we(n,0,.85,0);q(a,We("caps",()=>new Ta(1,1,4,10)),s.coat,.2*(s.puffy?1.18:1),.22,.15*(s.puffy?1.2:1),0,.33,0),s.scarf&&q(a,ee(),s.scarf,.15,.08,.13,0,.62,0);for(let h of[-1,1]){let u=we(a,h*.27,.58,0);q(u,ee(),s.coat,.06*(s.puffy?1.3:1),.5,.06*(s.puffy?1.3:1),0,-.24,0),q(u,ue(),s.mitts||s.skin,.06,.06,.06,0,-.5,0),r.push(u)}let o=we(a,0,.82,0);q(o,te(),s.skin,.17,.19,.17,0,0,0),q(o,te(),s.hair,.18,.13,.18,0,.07,-.02);for(let h of[-1,1])q(o,ue(),1708560,.02,.025,.012,h*.06,.01,.16,{shadow:!1});s.hat==="beanie"&&(q(o,te(),s.hatCol,.185,.12,.185,0,.1,0),q(o,ue(),16777215,.05,.05,.05,0,.23,0)),s.hat==="cap"&&(q(o,te(),s.hatCol,.18,.09,.18,0,.1,0),q(o,oe(),s.hatCol,.2,.02,.14,0,.09,.15)),s.hat==="sun"&&(q(o,ee(),s.hatCol,.32,.015,.32,0,.12,0),q(o,ee(),s.hatCol,.16,.1,.16,0,.17,0));let l=q(r[1],oe(),1908518,.07,.13,.015,0,-.55,.06,{shadow:!1});l.visible=!1;let c=null;if(s.bike){c=we(t);let h=We("wheel",()=>new Hn(.33,.04,6,18));for(let u of[-.55,.55]){let p=new qt(h,Se(1776415));p.rotation.y=Math.PI/2,p.position.set(0,.34,u),p.castShadow=!0,c.add(p)}q(c,oe(),s.bikeCol,.05,.05,1,0,.62,0,{rx:.1}),q(c,oe(),s.bikeCol,.05,.5,.05,0,.5,-.15,{rx:.35}),q(c,oe(),s.bikeCol,.05,.45,.05,0,.55,.5,{rx:-.25}),q(c,oe(),2236962,.5,.04,.04,0,.82,.48),q(c,oe(),2236962,.12,.05,.22,0,.8,-.2),n.position.set(0,0,-.15),i.forEach(u=>{u.position.y=.86}),a.position.y=.8,a.rotation.x=.35,r.forEach(u=>{u.rotation.x=-1.1})}return{root:t,sc:n,legs:i,arms:r,torso:a,head:o,phone:l,bike:c,kid:!!s.kid}}function Zl(s,t,e,n){let i=t==="winter",r=u=>u[Math.floor(s()*u.length)],a=i?[14166074,3108816,3841386,16756782,8080324,1911626,15231642,7031338]:[15921906,16767050,5620200,16743019,9425258,11832575,16752584,2763306],o=i?[2764090,3882834,4864554,1710618]:[3824282,15260864,2764090,6982234,13218442],l=[15845797,14724228,13011551,9263674,6175525,16111036],c=[2759184,4860436,9067050,14200928,1118481,10132122,11024922],h={coat:r(a),pants:r(o),skin:r(l),hair:r(c),kid:n,puffy:i&&s()<.6};return i?(h.hat=s()<.7?"beanie":null,h.hatCol=r(a),h.scarf=s()<.6?r(a):null,h.mitts=r(a)):(h.hat=s()<.25?"cap":s()<.15?"sun":null,h.hatCol=r(a)),e==="jogger"&&(h.coat=i?3108816:r([16735631,5620200,9425258]),h.pants=1710618,h.puffy=!1,h.shoes=16777215),e==="cyclist"&&(h.bike=!0,h.bikeCol=r([14166074,3108816,3841386,16756782,2236962]),h.hat="cap",h.hatCol=15921906,h.puffy=!1),h}function Eu(){let s=new Ge;q(s,te(),9067066,.1,.09,.15,0,.12,0),q(s,te(),9067066,.075,.07,.08,0,.2,.12),q(s,te(),15324864,.06,.06,.1,0,.09,.03);let t=q(s,te(),10512964,.08,.2,.08,0,.26,-.15,{rx:-.3});for(let e of[-1,1])q(s,Yi(),9067066,.025,.05,.02,e*.04,.29,.11);return{root:s,tail:t}}function Tu(){let s=new Ge;q(s,te(),9212835,.09,.08,.13,0,.12,0),q(s,ue(),6975619,.055,.055,.055,0,.2,.09),q(s,ue(),7259296,.05,.03,.04,0,.16,.08,{shadow:!1}),q(s,Yi(),14725216,.015,.04,.015,0,.2,.15,{rx:Math.PI/2});let t=[];for(let e of[-1,1]){let n=we(s,e*.06,.15,0);q(n,oe(),8028306,.16,.015,.1,e*.07,0,0),t.push(n)}return{root:s,wings:t}}function Au(s){let t=new Ge,e=16185852;q(t,te(),e,.55,.5,.55,0,.45,0),q(t,te(),e,.4,.38,.4,0,1.1,0),q(t,te(),e,.28,.27,.28,0,1.6,0),q(t,ql(),16747050,.05,.25,.05,0,1.6,.36,{rx:Math.PI/2});for(let n of[-1,1])q(t,ue(),1381653,.035,.035,.035,n*.1,1.68,.24);for(let n=0;n<3;n++)q(t,ue(),1381653,.035,.035,.035,0,1.25-n*.16,.38-Math.abs(n-1)*.02);for(let n of[-1,1])q(t,ee(),5913120,.025,.6,.025,n*.55,1.2,0,{rz:n*1});return s===0&&(q(t,ee(),1710618,.3,.03,.3,0,1.82,0),q(t,ee(),1710618,.19,.3,.19,0,1.98,0)),s===1&&(q(t,te(),14166074,.27,.16,.27,0,1.8,0),q(t,ue(),16777215,.07,.07,.07,0,1.98,0)),s===2&&q(t,ee(),14166074,.3,.07,.3,0,1.38,0),t}function Ru(){let s=new Ge;return q(s,ee(),16732042,.22,.035,.22,0,0,0),q(s,ee(),16765503,.12,.04,.12,0,.004,0,{shadow:!1}),s}function Cu(){let s=new Ge;q(s,ee(),3816e3,.12,.1,.12,0,.05,0);let t=we(s,0,.12,0);return q(t,oe(),5921382,.35,.04,.05,0,0,0),{root:s,head:t}}var Xe=Math.PI*2,pr=1.25,Ia={low:{px:1,shadow:0,seg:140,snow:250},medium:{px:1.5,shadow:1024,seg:180,snow:450},high:{px:2,shadow:2048,seg:220,snow:700}},za=new C(1,1.25,1).normalize(),jl={uShiba:{value:new C(0,-99,0)},uCamDir:{value:za.clone()}},Jl=new Map;function Ti(s,t){let e=s+(t?"f":"");if(Jl.has(e))return Jl.get(e);let n=new Pn({color:s,flatShading:!!t});return n.onBeforeCompile=i=>{i.uniforms.uShiba=jl.uShiba,i.uniforms.uCamDir=jl.uCamDir,i.vertexShader=`varying vec3 vXW;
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
      }`)},n.customProgramCacheKey=()=>"xray",Jl.set(e,n),n}function Du(s,t){let e=Ia[t.quality]||Ia.medium,n;try{n=new Ts({canvas:s,antialias:t.quality!=="low",powerPreference:"high-performance"})}catch{n=new Ts({canvas:s,antialias:!1})}n.outputColorSpace=dn,n.toneMapping=kl,n.toneMappingExposure=1.1,n.shadowMap.enabled=e.shadow>0,n.shadowMap.type=Nl;let i={renderer:n,q:e,settings:t,w:1,h:1};return i.setQuality=r=>{i.q=Ia[r.quality]||Ia.medium,i.settings=r,n.shadowMap.enabled=i.q.shadow>0,n.shadowMap.needsUpdate=!0,i.resize(i.w,i.h)},i.resize=(r,a)=>{i.w=r,i.h=a;let o=Math.min(i.q.px,typeof window<"u"&&window.devicePixelRatio||1);n.setPixelRatio(o),n.setSize(r,a,!1)},i.render=(r,a)=>n.render(r,a),i}var kx=`attribute float size; attribute vec4 pcol; varying vec4 vC; uniform float uScale;
void main(){ vC = pcol; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * uScale; gl_Position = projectionMatrix * mv; }`,Ox="varying vec4 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.2, d); if (a < 0.02) discard; gl_FragColor = vec4(vC.rgb, vC.a * a); }",Da=class{constructor(t,e){this.n=t,this.i=0,this.d=new Float32Array(t*12);let n=new Re;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),n.setAttribute("position",new Ie(this.pos,3)),n.setAttribute("pcol",new Ie(this.col,4)),n.setAttribute("size",new Ie(this.size,1)),this.mat=new vn({vertexShader:kx,fragmentShader:Ox,uniforms:{uScale:{value:30}},transparent:!0,depthWrite:!1,blending:e?Gi:gi}),this.pts=new rr(n,this.mat),this.pts.frustumCulled=!1,this.g=n}emit(t,e,n,i,r,a,o,l,c,h=9){let u=this.i++%this.n,p=u*12,f=new Lt(o);this.d.set([t,e,n,i,r,a,f.r,f.g,f.b,l,c,c],p),this.d[p+11]=c,this.grav=this.grav||[],this.grav[u]=h}burst(t,e,n,i,r,a,o,l,c,h=9,u=1){for(let p=0;p<i;p++){let f=Math.random()*Xe,d=a*(.3+Math.random()*.7)*u;this.emit(t,e,n,Math.cos(f)*d,o*(.5+Math.random()*.8),Math.sin(f)*d,r,l*(.6+Math.random()*.8),c*(.6+Math.random()*.6),h)}}update(t){let e=this.d;for(let n=0;n<this.n;n++){let i=n*12;if(e[i+10]>0){e[i+10]-=t,e[i+4]-=(this.grav&&this.grav[n]||0)*t,e[i]+=e[i+3]*t,e[i+1]+=e[i+4]*t,e[i+2]+=e[i+5]*t,e[i+1]<.02&&(e[i+1]=.02,e[i+3]*=.8,e[i+5]*=.8,e[i+4]=0);let r=Math.max(0,e[i+10]/e[i+11]);this.pos[n*3]=e[i],this.pos[n*3+1]=e[i+1],this.pos[n*3+2]=e[i+2],this.col[n*4]=e[i+6],this.col[n*4+1]=e[i+7],this.col[n*4+2]=e[i+8],this.col[n*4+3]=Math.min(1,r*1.6),this.size[n]=e[i+9]}else this.size[n]!==0&&(this.size[n]=0,this.col[n*4+3]=0)}this.g.attributes.position.needsUpdate=!0,this.g.attributes.pcol.needsUpdate=!0,this.g.attributes.size.needsUpdate=!0}};function Fx(s){let t=s==="winter",e=2048,n=e/140,i=document.createElement("canvas");i.width=e,i.height=e;let r=i.getContext("2d"),a=Sn(77),o=f=>(f+70)*n;r.fillStyle=t?"#eef3f9":"#76bd4f",r.fillRect(0,0,e,e);for(let f=0;f<2600;f++){let d=a()*e,_=a()*e,m=6+a()*26;r.fillStyle=t?a()<.5?"rgba(210,225,240,0.35)":"rgba(255,255,255,0.5)":a()<.5?"rgba(90,160,60,0.35)":"rgba(140,200,90,0.3)",r.beginPath(),r.arc(d,_,m,0,Xe),r.fill()}if(!t){for(let f=0;f<26e3;f++){let d=a()*e,_=a()*e;r.fillStyle=a()<.5?"rgba(60,130,40,0.5)":"rgba(170,220,110,0.45)",r.fillRect(d,_,1.5,3+a()*3)}r.fillStyle="rgba(180,160,100,0.18)";for(let f=0;f<40;f++)r.beginPath(),r.arc(o(de.x0+a()*(de.x1-de.x0)),o(de.z0+a()*(de.z1-de.z0)),10+a()*30,0,Xe),r.fill()}r.save(),r.translate(o(ne.x),o(ne.z)),r.fillStyle=t?"#9fb8cc":"#5c8f62",r.beginPath(),r.ellipse(0,0,(ne.rx+.8)*n,(ne.rz+.8)*n,0,0,Xe),r.fill(),r.fillStyle=t?"#c9dceb":"#2f6f9a",r.beginPath(),r.ellipse(0,0,ne.rx*n,ne.rz*n,0,0,Xe),r.fill(),r.restore();let l=document.createElement("canvas");l.width=e,l.height=e;let c=l.getContext("2d"),h=(f,d,_,m=0)=>{f.strokeStyle=_,f.lineWidth=(d.w+m)*n,f.lineCap="round",f.lineJoin="round",f.beginPath(),d.pts.forEach(([g,y],x)=>x?f.lineTo(o(g),o(y)):f.moveTo(o(g),o(y))),d.closed&&f.closePath(),f.stroke()},u=[{type:Et.WALK,base:t?"#a7b0b9":"#d9c39a",edge:t?"#c8d3de":"#bfa679",dots:t?["rgba(255,255,255,0.55)","rgba(120,130,140,0.4)"]:["rgba(160,130,90,0.5)","rgba(240,225,190,0.6)"]},{type:Et.PED,base:t?"#b9bdc3":"#d8d3c9",edge:t?"#d0d6dc":"#b9b2a5",pavers:!0},{type:Et.BIKE,base:t?"#5d636c":"#4a4f58",edge:t?"#cfd6de":"#e8e8e8",bike:!0}];for(let f of u){c.clearRect(0,0,e,e);for(let d of _n)d.type===f.type&&h(c,d,f.edge,.5);f.type===Et.PED&&(c.fillStyle=f.edge,c.beginPath(),c.arc(o(ye.x),o(ye.z),(ye.r+.25)*n,0,Xe),c.fill());for(let d of _n)d.type===f.type&&h(c,d,f.base,-.1);if(f.type===Et.PED&&(c.fillStyle=f.base,c.beginPath(),c.arc(o(ye.x),o(ye.z),ye.r*n,0,Xe),c.fill()),c.globalCompositeOperation="source-atop",f.dots)for(let d=0;d<3e4;d++)c.fillStyle=f.dots[d&1],c.fillRect(a()*e,a()*e,2,2);if(f.pavers){c.strokeStyle=t?"rgba(140,150,160,0.5)":"rgba(150,140,125,0.55)",c.lineWidth=1.2;let d=n*.9;for(let _=0;_<e;_+=d)c.beginPath(),c.moveTo(_,0),c.lineTo(_,e),c.stroke(),c.beginPath(),c.moveTo(0,_),c.lineTo(e,_),c.stroke();c.strokeStyle=t?"rgba(120,130,145,0.6)":"rgba(170,120,90,0.6)",c.lineWidth=4;for(let _=3;_<ye.r;_+=2)c.beginPath(),c.arc(o(ye.x),o(ye.z),_*n,0,Xe),c.stroke()}if(f.bike){for(let d of _n)if(d.type===Et.BIKE){c.setLineDash([n*1.4,n*1.2]),c.strokeStyle="#f1c40f",c.lineWidth=n*.14,c.beginPath(),d.pts.forEach(([_,m],g)=>g?c.lineTo(o(_),o(m)):c.moveTo(o(_),o(m))),c.stroke(),c.setLineDash([]);for(let _ of d.seg)for(let m=6;m<_.l;m+=16){let g=m/_.l,y=o(_.ax+(_.bx-_.ax)*g),x=o(_.az+(_.bz-_.az)*g),b=Math.atan2(_.bz-_.az,_.bx-_.ax);for(let A of[-1,1])c.save(),c.translate(y-Math.sin(b)*A*n*.9,x+Math.cos(b)*A*n*.9),c.rotate(b),c.strokeStyle="rgba(255,255,255,0.8)",c.lineWidth=2.2,c.beginPath(),c.arc(-6,0,4,0,Xe),c.arc(6,0,4,0,Xe),c.moveTo(-6,0),c.lineTo(0,-5),c.lineTo(6,0),c.stroke(),c.restore()}}}if(t){c.fillStyle="rgba(255,255,255,0.35)";for(let d=0;d<9e3;d++)c.fillRect(a()*e,a()*e,3,2)}c.globalCompositeOperation="source-over",r.drawImage(l,0,0)}r.fillStyle="rgba(255,255,255,0.85)";for(let f=-2;f<=2;f++)r.fillRect(o(-6+f*.95)-n*.25,o(20)-n*1.6,n*.5,n*3.2);let p=new va(i);return p.colorSpace=dn,p.anisotropy=4,p.generateMipmaps=!0,p.minFilter=Qn,p}function Bx(s,t,e){let n=t==="winter",i=new Ge;s.add(i);let r=new qt(new wi(200,200),new Pn({color:n?15331318:5937724}));r.rotation.x=-Math.PI/2,r.position.y=-.03,r.receiveShadow=!0,i.add(r);let a=new qt(new wi(140,140),new Pn({map:Fx(t)}));if(a.rotation.x=-Math.PI/2,a.receiveShadow=!0,i.add(a),n){let y=e.seg,x=new wi(140,140,y,y);x.rotateX(-Math.PI/2);let b=x.attributes.position,A=new Float32Array(b.count*3);for(let T=0;T<b.count;T++){let P=b.getX(T),D=b.getZ(T),v=Ki(P,D);b.setY(T,v>.001?v:-.06);let S=.9+Math.min(.1,v*.25);A[T*3]=.88*S,A[T*3+1]=.93*S,A[T*3+2]=1*S}x.setAttribute("color",new Ie(A,3)),x.computeVertexNormals();let E=new qt(x,new Pn({vertexColors:!0}));E.receiveShadow=!0,i.add(E)}let o=n?new Pn({color:13624306,emissive:2767434,emissiveIntensity:.15,transparent:!0,opacity:.92}):new Pn({color:3901112,transparent:!0,opacity:.85,emissive:666180,emissiveIntensity:.4}),l=new qt(new or(1,40),o);if(l.rotation.x=-Math.PI/2,l.scale.set(ne.rx,ne.rz,1),l.position.set(ne.x,.02,ne.z),l.receiveShadow=!0,i.add(l),n){let y=Sn(6);for(let x=0;x<7;x++){let b=y()*Xe;q(i,oe(),15266554,2+y()*3,.01,.06,ne.x+Math.cos(b)*4*y(),.04,ne.z+Math.sin(b)*3*y(),{ry:y()*3,shadow:!1})}}else{let y=Sn(5);for(let x=0;x<9;x++){let b=y()*Xe,A=.4+y()*.5;q(i,ee(),5216842,.5,.02,.5,ne.x+Math.cos(b)*ne.rx*A,.05,ne.z+Math.sin(b)*ne.rz*A,{shadow:!1})}}let c=(y,x,b,A,E=!0)=>{if(!b.length)return null;let T=new ir(y,x,b.length),P=new ze;return b.forEach((D,v)=>{A(P,D),P.updateMatrix(),T.setMatrixAt(v,P.matrix)}),T.castShadow=E,T.receiveShadow=!1,i.add(T),T},h=Rt.trees.filter(y=>y.kind==="pine"),u=Rt.trees.filter(y=>y.kind==="round"),p=new Bn(.16,.22,1,7);c(p,Ti(7031342),Rt.trees,(y,x)=>{y.position.set(x.x,x.kind==="pine"?.6:1,x.z),y.scale.set(x.s,x.kind==="pine"?1.2*x.s:2*x.s,x.s),y.rotation.set(0,0,0)});let f=new Xi(1,1,8);for(let y=0;y<3;y++)c(f,Ti(n?3103302:3045950,!0),h,(x,b)=>{x.position.set(b.x,(1.3+y*.95)*b.s,b.z),x.scale.set((1.5-y*.38)*b.s,1.5*b.s,(1.5-y*.38)*b.s),x.rotation.set(0,b.rot,0)}),n&&c(f,Ti(16054524,!0),h,(x,b)=>{x.position.set(b.x,(1.62+y*.95)*b.s,b.z),x.scale.set((1.08-y*.3)*b.s,.9*b.s,(1.08-y*.3)*b.s),x.rotation.set(0,b.rot+.4,0)},!1);let d=new Aa(1,1);n?(c(d,Ti(9075306,!0),u,(y,x)=>{y.position.set(x.x,2.6*x.s,x.z),y.scale.set(1.5*x.s,1.25*x.s,1.5*x.s),y.rotation.set(0,x.rot,0)}),c(d,Ti(16054524,!0),u,(y,x)=>{y.position.set(x.x,3.05*x.s,x.z),y.scale.set(1.35*x.s,.75*x.s,1.35*x.s),y.rotation.set(0,x.rot,0)},!1)):(c(d,Ti(4168261,!0),u,(y,x)=>{y.position.set(x.x,2.7*x.s,x.z),y.scale.set(1.75*x.s,1.55*x.s,1.75*x.s),y.rotation.set(0,x.rot,0)}),c(d,Ti(5944410,!0),u,(y,x)=>{y.position.set(x.x+.5*x.s,3.4*x.s,x.z-.3*x.s),y.scale.set(1*x.s,.9*x.s,1*x.s),y.rotation.set(0,x.rot,0)})),c(d,Se(n?15265524:4165434,{flat:!0}),Rt.bushes,(y,x)=>{y.position.set(x.x,.45*x.s,x.z),y.scale.set(.95*x.s,.7*x.s,.95*x.s),y.rotation.set(0,x.s*9,0)});let _=[[0,.45,0,1.6,.08,.45,9067058],[0,.78,-.2,1.6,.35,.06,9067058],[-.7,.22,0,.07,.45,.4,2763310],[.7,.22,0,.07,.45,.4,2763310]];n&&_.push([0,.53,.02,1.55,.08,.42,16185852]);for(let[y,x,b,A,E,T,P]of _)c(oe(),Se(P),Rt.benches,(D,v)=>{let S=Math.cos(v.rot),U=Math.sin(v.rot);D.position.set(v.x+y*S+b*U,x,v.z-y*U+b*S),D.scale.set(A,E,T),D.rotation.set(0,v.rot,0)});c(ee(),Se(2764083),Rt.lamps,(y,x)=>{y.position.set(x.x,1.5,x.z),y.scale.set(.07,3,.07)}),c(ue(),Se(16773828,{emissive:16765562,ei:n?.9:.4}),Rt.lamps,(y,x)=>{y.position.set(x.x,3.1,x.z),y.scale.set(.22,.26,.22)},!1),c(ee(),Se(3041866),Rt.bins,(y,x)=>{y.position.set(x.x,.4,x.z),y.scale.set(.3,.8,.3)}),c(oe(),Se(11569754),Rt.fence,(y,x)=>{y.position.set(x.x,.5,x.z),y.scale.set(.14,1,.14)});let m=[];for(let y=0;y<Rt.fence.length-1;y++){let x=Rt.fence[y],b=Rt.fence[y+1];Math.hypot(x.x-b.x,x.z-b.z)<1.8&&m.push({a:x,b})}for(let y of[.4,.8])c(oe(),Se(12884582),m,(x,b)=>{x.position.set((b.a.x+b.b.x)/2,y,(b.a.z+b.b.z)/2),x.scale.set(.08,.08,Math.hypot(b.a.x-b.b.x,b.a.z-b.b.z)),x.rotation.set(0,Math.atan2(b.b.x-b.a.x,b.b.z-b.a.z),0)});for(let y of Rt.beds)if(q(i,ee(),9071178,1.1,.3,1.1,y.x,.15,y.z),n)q(i,te(),16185852,1.05,.35,1.05,y.x,.3,y.z);else{q(i,ee(),4885050,1,.05,1,y.x,.32,y.z,{shadow:!1});let x=Sn(y.x*100|0);for(let b=0;b<14;b++){let A=x()*Xe,E=x()*.85;q(i,ue(),[16735631,16765503,16777215,11832575,16747066][b%5],.12,.1,.12,y.x+Math.cos(A)*E,.42,y.z+Math.sin(A)*E,{shadow:!1})}}if(q(i,ee(),11907240,qe.r,.5,qe.r,qe.x,.25,qe.z),q(i,ee(),n?14478326:4889288,qe.r*.86,.05,qe.r*.86,qe.x,.5,qe.z,{shadow:!1}),q(i,ee(),11907240,.35,1.4,.35,qe.x,.9,qe.z),q(i,ee(),11907240,.9,.18,.9,qe.x,1.55,qe.z),n)for(let y=0;y<8;y++){let x=y/8*Xe;q(i,ql(),15135999,.06,.4,.06,qe.x+Math.cos(x)*.85,1.3,qe.z+Math.sin(x)*.85,{rx:Math.PI,shadow:!1})}for(let y of[-1,1])q(i,oe(),5913130,.35,3.2,.35,-6+y*3.4,1.6,68.5);q(i,oe(),9054762,7.4,.5,.5,-6,3.3,68.5);let g=[];for(let y=-70;y<=70;y+=2)g.push({x:y,z:-70}),g.push({x:-70,z:y}),g.push({x:70,z:y}),Math.abs(y+6)>4&&g.push({x:y,z:70});return c(oe(),Ti(n?14674159:3107381,!0),g,(y,x)=>{y.position.set(x.x,.7,x.z),y.scale.set(2.2,1.4,2.2)},!1),i}var Ps=new C,Kl=new C,Hx=new C,Vx=new C,Gx=new C,Wx=new C(0,1,0),Pu=new On;function Lu(s,t,e){Ps.subVectors(e,t);let n=Ps.length();s.position.copy(t).addScaledVector(Ps,.5),s.scale.set(1,Math.max(.001,n),1),n>1e-4&&(Pu.setFromUnitVectors(Wx,Ps.multiplyScalar(1/n)),s.quaternion.copy(Pu))}var Xx=s=>s*s*(3-2*s),Iu=(s,t,e)=>Xx(Math.max(0,Math.min(1,(e-s)/(t-s))));function Ql(s,t,e,n){let i=t.state||"move",r=t.st||0,a=t.speed||0;s.ph=(s.ph||0)+n*(a*3.1/(.5+s.legTop));let o=s.ph,l=Math.min(1,a/6),c=s.body,h=s.head;c.rotation.set(0,0,0),c.scale.set(1,1,1),c.position.y=s.legTop+.16,h.rotation.set(0,0,0),s.neck.rotation.set(0,0,0),s.jaw.rotation.x=0,s.tail.rotation.set(0,0,0);let u=a>.3?.35+l*.6:0;s.legs.forEach((d,_)=>{let m=_===0||_===3?0:Math.PI;d.pv.rotation.set(Math.sin(o+m)*u,0,0)}),c.position.y+=a>.3?Math.abs(Math.sin(o))*.04*(1+l):Math.sin(e*2)*.006;let p=t.wag||(t.happy?1:.35);s.tail.rotation.y=Math.sin(e*(6+p*10))*(.15+p*.25);let f=Math.sin(e*.9+(t.seed||0)*7)>.985?.15:1;for(let d of s.eyes)d.scale.y=.026*f;switch(s.ears.forEach((d,_)=>{d.rotation.z=Math.max(0,Math.sin(e*1.3+_*2+(t.seed||0)*4)-.96)*6*(_?1:-1)*.3}),t.zoom&&(c.position.y-=.08,c.rotation.x=.12,s.legs.forEach((d,_)=>{d.pv.rotation.x=Math.sin(o*1.2+(_<2?0:Math.PI))*1.1}),s.ears.forEach(d=>{d.rotation.x=-.5})),t.pull>.3&&(c.rotation.x=-.15*t.pull,h.rotation.x=.2),i){case"air":case"dive":{let d=i==="dive"?1:.6;s.legs.forEach((_,m)=>{_.pv.rotation.x=(m<2?-1:1)*.9*d}),c.rotation.x=i==="dive"?Math.min(1.1,r*4):-.2+Math.min(.5,t.vy<0?.4:0),i==="dive"&&(h.rotation.x=.4,s.ears.forEach(_=>{_.rotation.x=-.6})),s.tail.rotation.y=0;break}case"buried":{c.rotation.x=1.15,c.position.y-=.18,s.legs.forEach((d,_)=>{d.pv.rotation.x=_<2?-1.2:-.2+Math.sin(e*20+_)*.2}),s.tail.rotation.y=Math.sin(e*30)*.6;break}case"roll":{let d=r/1.25,_=Iu(0,.2,d)*(1-Iu(.82,1,d));c.rotation.z=Math.PI*_+Math.sin(r*16)*.25*_,c.position.y-=.12*_,s.legs.forEach((m,g)=>{m.pv.rotation.x=Math.sin(e*22+g*1.7)*.9*_,m.pv.rotation.z=(g%2?1:-1)*.4*_}),h.rotation.y=Math.sin(r*12)*.4*_,s.jaw.rotation.x=.35*_;break}case"pancake":case"brake":case"flop":{let d=Math.min(1,r*6);c.position.y=.15+(s.legTop+.01)*(1-d)*.4,c.scale.set(1+.12*d,1-.25*d,1+.05*d),s.legs.forEach((_,m)=>{_.pv.rotation.x=(m<2?-1.45:1.45)*d,_.pv.rotation.z=(m%2?.3:-.3)*d}),h.rotation.x=i==="brake"?-.5:.15,h.rotation.z=i==="flop"?.3:0,i==="brake"&&(s.jaw.rotation.x=.55+Math.sin(e*40)*.1),s.tail.rotation.y=i==="brake"?0:Math.sin(e*8)*.3;break}case"tilt":{let d=Math.sin(Math.min(1,r/1)*Math.PI);t.bow&&(c.rotation.x=.35*d,c.position.y-=.06*d,s.legs.forEach((_,m)=>{m<2?_.pv.rotation.x=-.9*d:_.pv.rotation.x=-.2*d}),s.tail.rotation.y=Math.sin(e*28)*.6,h.rotation.x=-.25*d),h.rotation.z=.5*d,s.jaw.rotation.x=.2*d,s.ears.forEach((_,m)=>{_.rotation.z=(m?-1:1)*.25*d});break}case"sniff":{h.rotation.x=.7,s.neck.rotation.x=.4,h.rotation.y=Math.sin(e*9)*.2,s.jaw.rotation.x=Math.max(0,Math.sin(e*30))*.05;break}case"dig":{c.rotation.x=.35,h.rotation.x=.6,s.legs.forEach((d,_)=>{_<2&&(d.pv.rotation.x=-.6+Math.sin(e*28+_*Math.PI)*.9)}),s.tail.rotation.y=Math.sin(e*20)*.5;break}case"scream":{let d=Math.sin(Math.min(1,r/1)*Math.PI);h.rotation.x=-.7*d,s.neck.rotation.x=-.3*d,s.jaw.rotation.x=(.6+Math.sin(e*50)*.08)*d,c.rotation.x=-.15*d,s.ears.forEach(_=>{_.rotation.x=-.4*d});break}case"shake":{let d=1-r/.9;c.rotation.z=Math.sin(r*45)*.55*d,h.rotation.z=-Math.sin(r*45)*.6*d;break}case"bonk":{c.rotation.x=-.3*(1-r/.55),h.rotation.z=Math.sin(r*20)*.3;break}case"carried":{c.rotation.z=1.3,s.legs.forEach((d,_)=>{d.pv.rotation.x=Math.sin(e*3+_)*.2}),h.rotation.z=-1,h.rotation.x=-.3,s.tail.rotation.y=Math.sin(e*5)*.2;break}case"meet":{s.tail.rotation.y=Math.sin(e*16)*.5,h.rotation.z=Math.sin(e*1.5)*.15;break}case"chase":case"happy":{s.tail.rotation.y=Math.sin(e*24)*.6,s.jaw.rotation.x=.25;break}case"sulk":{h.rotation.x=.3,s.tail.rotation.y=0,s.tail.rotation.x=.6;break}}}function zu(s,t,e){let n=t.moving&&t.kind!=="stand",i=t.walkPh||0,r=n?t.kind==="jogger"?.9:.5:0;if(s.bike){s.legs.forEach((o,l)=>{o.rotation.x=-.9+Math.sin(i+l*Math.PI)*.6}),s.bike.children.forEach((o,l)=>{l<2&&(o.rotation.x=-i)});return}s.legs.forEach((o,l)=>{o.rotation.x=Math.sin(i+l*Math.PI)*r}),s.arms.forEach((o,l)=>{o.rotation.set(-Math.sin(i+l*Math.PI)*r*.8,0,(l?-1:1)*.08)}),s.torso.position.y=.85+(n?Math.abs(Math.sin(i))*.04:0),s.torso.rotation.x=t.kind==="jogger"&&n?.15:0,s.phone.visible=!1;let a=t.react>0?t.reactKind:t.watchT>0?"watch":"";a==="photo"||a==="watch"&&(t.seed||0)>.55?(s.arms[1].rotation.set(-1.5,0,-.2),s.arms[0].rotation.set(-1.3,0,.3),s.phone.visible=!0):a==="shock"||a==="splash"||a==="cheer"?(s.arms.forEach((o,l)=>o.rotation.set(-2.6+Math.sin(e*12)*.2,0,(l?-1:1)*.3)),a==="splash"&&(s.torso.rotation.x=-.25)):a==="watch"?(s.arms.forEach((o,l)=>o.rotation.set(-.3,0,(l?-1:1)*.15)),s.head.rotation.z=Math.sin(e*1.3)*.12):a==="throw"&&s.arms[1].rotation.set(-2.4+Math.min(1,(.8-t.react)*4)*2.4,0,0),t.windT>0&&s.arms[1].rotation.set(-2.8,0,0),t.act==="call"&&s.arms[1].rotation.set(-2.7+Math.sin(e*8)*.3,0,-.3),t.act==="sigh"&&(s.head.rotation.x=.4,s.arms.forEach(o=>o.rotation.set(.1,0,0))),t.act==="carry"&&s.arms.forEach((o,l)=>o.rotation.set(-1.2,0,(l?-1:1)*.5)),t.leash&&s.arms[0].rotation.set(-.6,0,.1),!a&&!t.act&&s.head.rotation.set(0,0,0)}var mr=class{constructor(t,e,n,i){this.R=t,this.g=e,this.S=n,this.look=i;let r=e.winter,a=this.scene=new nr;a.background=new Lt(r?13228520:10474480),a.fog=new _a(r?14148848:12116213,90,160);let o=this.hemi=new hr(r?15266559:16774364,r?9083824:6982218,r?1.15:1.25);a.add(o);let l=this.sun=new ur(r?16773856:16773328,r?1.7:2.1);l.position.set(-18,34,10),a.add(l),a.add(l.target);let c=t.q;if(c.shadow){l.castShadow=!0,l.shadow.mapSize.set(c.shadow,c.shadow);let f=l.shadow.camera;f.left=-26,f.right=26,f.top=26,f.bottom=-26,f.near=1,f.far=90,l.shadow.bias=-8e-4,l.shadow.normalBias=.03}this.park=this.buildWorld(a,e,c),this.cam=new Es(-10,10,10,-10,.1,400),this.target=new C(e.shiba.x,0,e.shiba.z),this.parts=new Da(1400,!1),a.add(this.parts.pts),this.glow=new Da(500,!0),a.add(this.glow.pts),this.shibaM=dr(i.coat,i.acc),this.shibaM.root.scale.multiplyScalar(pr),a.add(this.shibaM.root);let h=Sn(1234);this.humanM=Yl({...Zl(h,e.mode,"walker",!1),coat:r?2775720:16743002,hat:r?"beanie":"cap",hatCol:r?14166074:2775720,scarf:r?16765503:null}),a.add(this.humanM.root),this.leash=[];for(let f=0;f<2;f++){let d=new qt(new Bn(.025,.025,1,5),Se(14166074));d.castShadow=!1,a.add(d),this.leash.push(d)}let u=Sn(99);this.peopleM=new Map;for(let f of e.allPeople()){let d=this.personModel(f,u);a.add(d.root),this.peopleM.set(f,d)}this.dogM=new Map;for(let f of e.dogs){let d=Su(f.def);a.add(d.root),this.dogM.set(f,d)}this.sqM=e.squirrels.map(f=>{let d=Eu();return a.add(d.root),d}),this.pgM=e.pigeons.map(f=>{let d=this.birdModel(f);return a.add(d.root),d}),this.smM=e.snowmen.map(f=>{let d=Au(f.hat);return d.position.set(f.x,Ki(f.x,f.z)*.5,f.z),d.rotation.y=f.yaw,a.add(d),d}),this.spM=e.sprinklers.map(f=>{let d=Cu();return d.root.position.set(f.x,0,f.z),a.add(d.root),d}),this.frisM=Ru(),this.frisM.visible=!1,a.add(this.frisM),this.balls=[];let p=new Si(.16,8,6);for(let f=0;f<8;f++){let d=new qt(p,Se(16777215));d.visible=!1,d.castShadow=!0,a.add(d),this.balls.push(d)}if(this.prints=null,this.pi=0,r){let f=new or(1,10);f.rotateX(-Math.PI/2);let d=new ii({color:10466508,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});this.prints=new ir(f,d,900),this.prints.count=0,this.prints.frustumCulled=!1,a.add(this.prints);let _=c.snow,m=new Re,g=new Float32Array(_*3);for(let y=0;y<_;y++)g[y*3]=(Math.random()-.5)*60,g[y*3+1]=Math.random()*18,g[y*3+2]=(Math.random()-.5)*60;m.setAttribute("position",new Ie(g,3)),this.snowfall=new rr(m,new sr({color:16777215,size:.14,transparent:!0,opacity:.9,depthWrite:!1})),this.snowfall.frustumCulled=!1,a.add(this.snowfall)}this.popups=[],this.t=0,this.shake=0,this.flash=0,this.initScent(a),this.zoomMul={close:.75,normal:1,far:1.35}[n.zoom]||1,this.resize(t.w,t.h)}buildWorld(t,e,n){return Bx(t,e.mode,n)}personModel(t,e){return Yl(Zl(e,this.g.mode,t.kind,!!t.kid))}birdModel(){return Tu()}extra(){}initScent(t){this.threadM=new ii({color:16766826,transparent:!0,opacity:0,depthWrite:!1,blending:Gi,side:pn}),this.threadMesh=new qt(new Re,this.threadM),this.threadMesh.frustumCulled=!1,this.threadMesh.renderOrder=3,t.add(this.threadMesh),this.threadMesh2=new qt(new Re,this.threadM),this.threadMesh2.frustumCulled=!1,t.add(this.threadMesh2),this.beamM=new ii({color:16766826,transparent:!0,opacity:.25,depthWrite:!1,blending:Gi}),this.beam=new qt(new Bn(.35,.6,7,12,1,!0),this.beamM),this.beam.visible=!1,this.beam.frustumCulled=!1,t.add(this.beam),this.wispM=new qt(new Si(.22,10,8),new ii({color:16773808,transparent:!0,opacity:.9,blending:Gi,depthWrite:!1})),this.wispM.visible=!1,t.add(this.wispM),this.tv=-1,this.threadA=0,this.threadKind=null,this.threadPts=null}rebuildThread(t){let e=t.pts||[],n=[],i=null,r=null;for(let o of e){let l=o[0]??o.x,c=o[1]??o.z;(i===null||Math.hypot(l-i,c-r)>.8)&&(n.push([l,c]),i=l,r=c)}if(e.length){let o=e[e.length-1];n.push([o[0]??o.x,o[1]??o.z])}this.threadPts=n;let a=(o,l,c)=>{let h=n.length;if(h<2){o.visible=!1;return}let u=new Float32Array(h*2*3),p=[],f=0;for(let _=0;_<h;_++){let m=n[Math.max(0,_-1)],g=n[Math.min(h-1,_+1)],y=g[0]-m[0],x=g[1]-m[1],b=Math.hypot(y,x)||1;y/=b,x/=b,_&&(f+=Math.hypot(n[_][0]-n[_-1][0],n[_][1]-n[_-1][1]));let A=.75+Math.sin(f*.9)*.18+c,E=l*(.6+.4*Math.sin(f*1.7+1)**2)*Math.min(1,(h-1-_)*.25+.35);u.set([n[_][0]-x*E,A,n[_][1]+y*E,n[_][0]+x*E,A+.02,n[_][1]-y*E],_*6),_<h-1&&p.push(_*2,_*2+1,_*2+2,_*2+1,_*2+3,_*2+2)}o.geometry.dispose();let d=new Re;d.setAttribute("position",new Ie(u,3)),d.setIndex(p),o.geometry=d,o.visible=!0};a(this.threadMesh,.13,0),a(this.threadMesh2,.32,-.05)}updateScent(t,e){let n=this.g,i=n.thread;n.threadVer!==this.tv&&(this.tv=n.threadVer,i?(i.kind!==this.threadKind&&(this.threadA=0),this.threadKind=i.kind,this.threadM.color.setHex(i.col||16766826),this.beamM.color.setHex(i.col||16766826),this.rebuildThread(i)):this.threadKind=null),this.threadA=i?Math.min(1,this.threadA+t*1.5):Math.max(0,this.threadA-t*2),this.threadM.opacity=this.threadA*(.42+Math.sin(e*3)*.12),this.threadMesh.visible=this.threadMesh2.visible=this.threadA>.01&&!!this.threadPts&&this.threadPts.length>1,this.threadMesh2.position.y=this.threadMesh.position.y=Math.sin(e*1.6)*.06;let r=this.threadPts;if(i&&r&&r.length>1){let o=n.shiba,l=0,c=1e9;for(let h=0;h<Math.min(r.length-1,40);h++){let u=(r[h][0]-o.x)**2+(r[h][1]-o.z)**2;u<c&&(c=u,l=h)}for(let h of[this.threadMesh,this.threadMesh2])h.geometry.setDrawRange(l*6,1/0)}if(i){let o=this.threadPts;if(o&&o.length>1&&Math.random()<.7){let c=Math.floor(Math.random()*Math.min(o.length-1,30)),h=o[c],u=o[c+1];this.glow.emit(h[0],.8,h[1],(u[0]-h[0])*1.5,.1,(u[1]-h[1])*1.5,i.col||16766826,.22,.9,0)}let l=i.target;this.beam.visible=!0,this.beam.position.set(l.x,3.5,l.z),this.beamM.opacity=.18+Math.sin(e*4)*.07,Math.random()<.3&&this.glow.emit(l.x+(Math.random()-.5),.3,l.z+(Math.random()-.5),0,2.5,0,i.col||16766826,.3,1.2,0)}else this.beam.visible=!1;let a=n.wisp;if(this.wispM.visible=!!a,a){let o=1.1+Math.sin(e*2.5)*.25;if(this.wispM.position.set(a.x+Math.sin(e*1.3)*.3,o,a.z+Math.cos(e*1.1)*.3),this.wispM.scale.setScalar(1+Math.sin(e*6)*.15),Math.random()<.6){let l=Math.random()*Xe;this.glow.emit(a.x+Math.cos(l)*.5,o,a.z+Math.sin(l)*.5,Math.cos(l+1.6)*.8,.6,Math.sin(l+1.6)*.8,16773808,.26,1,0)}}}setLook(t){this.look=t,this.scene.remove(this.shibaM.root),this.shibaM=dr(t.coat,t.acc),this.shibaM.root.scale.multiplyScalar(pr),this.scene.add(this.shibaM.root)}resize(t,e){let n=t/Math.max(1,e),i=8.5*this.zoomMul,r=i*n;r<5.3*this.zoomMul&&(r=5.3*this.zoomMul,i=r/n),Object.assign(this.cam,{left:-r,right:r,top:i,bottom:-i}),this.cam.updateProjectionMatrix(),this.parts.mat.uniforms.uScale.value=e/(i*2)*1,this.glow.mat.uniforms.uScale.value=e/(i*2),this.snowfall&&(this.snowfall.material.size=Math.max(2,e/(i*2)*.12)),this.snowfall&&(this.snowfall.material.sizeAttenuation=!1)}project(t,e,n){return Kl.set(t,e,n).project(this.cam),{x:(Kl.x*.5+.5)*this.R.w,y:(-Kl.y*.5+.5)*this.R.h}}frame(t,e){let n=this.g,i=n.shiba,r=this.t+=t;for(let d of e)this.onEvent(d);let a=.35;Ps.set(i.x+i.vx*a,0,i.z+i.vz*a),this.target.lerp(Ps,1-Math.exp(-t*4));let o=60;this.cam.position.set(this.target.x+za.x*o,za.y*o,this.target.z+za.z*o),this.shake>0&&this.S.shake!==!1&&(this.shake-=t,this.cam.position.x+=(Math.random()-.5)*this.shake*.6,this.cam.position.z+=(Math.random()-.5)*this.shake*.6),this.cam.lookAt(this.target),this.sun.position.set(this.target.x-18,34,this.target.z+10),this.sun.target.position.copy(this.target);let l=this.shibaM;l.root.position.set(i.x,i.y,i.z),l.root.rotation.y=i.yaw,jl.uShiba.value.set(i.x,i.y+.5,i.z),Ql(l,{state:i.air?i.dove?"dive":"air":i.state,st:i.st,speed:i.speed,vy:i.vy,zoom:i.zoomT>0,pull:i.pull,bow:n.nearDog&&i.state==="tilt"&&!!n.nearDog(),wag:i.zoomT>0?1.4:.6},r,t),(i.state==="scream"||i.state==="brake")&&(l.root.position.x+=Math.sin(r*60)*.02);let c=n.human,h=this.humanM;h.root.position.set(c.x,0,c.z),h.root.rotation.y=c.yaw;let u={moving:c.speed>.2,walkPh:this.hph=(this.hph||0)+t*c.speed*2.2,kind:c.speed>6?"jogger":"walker",act:c.act==="walk"||c.act==="stand"?"":c.act,leash:!0,react:0,seed:0};zu(h,u,r);let p=Hx.set(c.x+Math.cos(c.yaw)*.3+Math.sin(c.yaw)*.35,.95,c.z-Math.sin(c.yaw)*.3+Math.cos(c.yaw)*.35);if(i.carried)this.leash.forEach(d=>{d.visible=!1});else{let d=Vx.set(i.x+Math.sin(i.yaw)*.42*pr,i.y+.68*pr,i.z+Math.cos(i.yaw)*.42*pr),_=p.distanceTo(d),m=Math.max(0,1-_/9.2)*.9,g=Gx.addVectors(p,d).multiplyScalar(.5);g.y=Math.max(g.y-m,(n.winter?Ki(g.x,g.z):0)+.25),Lu(this.leash[0],p,g),Lu(this.leash[1],g,d),this.leash.forEach(y=>{y.visible=!0})}for(let[d,_]of this.peopleM)_.root.position.set(d.x,0,d.z),_.root.rotation.y=d.yaw,zu(_,d,r);for(let[d,_]of this.dogM)_.root.position.set(d.x,d.y,d.z),_.root.rotation.y=d.yaw,Ql(_,{state:d.state==="walk"?"move":d.state,st:d.st,speed:d.speed,wag:d.wag>0?1.5:d.best?1:.4,seed:d.walkPh},r,t);n.squirrels.forEach((d,_)=>{let m=this.sqM[_],g=d.state==="climb"||d.state==="up"||d.state==="down";m.root.position.set(g?d.tree.x+.45:d.x,g?d.y:Math.abs(Math.sin(d.hop))*.12*(d.state==="flee"?1:.3),g?d.tree.z+.45:d.z),m.root.rotation.set(g?-1.4:0,g?Math.PI*1.25:d.yaw,0),m.tail.rotation.x=-.3+Math.sin(r*8+_)*.2}),n.pigeons.forEach((d,_)=>{let m=this.pgM[_];m.root.visible=d.state!=="away",m.root.position.set(d.x,d.y,d.z),m.root.rotation.y=d.yaw;let g=d.state==="fly"||d.state==="land";m.wings.forEach((y,x)=>{y.rotation.z=g?Math.sin(r*30+x*Math.PI)*.9*(x?1:-1):0}),d.state==="peck"?m.root.rotation.x=Math.max(0,Math.sin(r*6+_))*.4:m.root.rotation.x=0}),n.snowmen.forEach((d,_)=>{let m=this.smM[_];d.smashT>0?m.scale.set(1.25,Math.max(.12,.12),1.25):(m.scale.y+=(1-m.scale.y)*Math.min(1,t*3),m.scale.x+=(1-m.scale.x)*Math.min(1,t*3),m.scale.z=m.scale.x)}),n.sprinklers.forEach((d,_)=>{let m=this.spM[_];if(m.head.rotation.y=d.ang,Math.random()<.9)for(let g of[-1,1]){let y=d.ang+(g>0?0:Math.PI);this.parts.emit(d.x+Math.cos(y)*.18,.2,d.z-Math.sin(y)*.18,Math.cos(y)*(2+Math.random()*1.6),3.4+Math.random(),-Math.sin(y)*(2+Math.random()*1.6),12576511,.16,.9,7)}}),this.balls.forEach((d,_)=>{let m=n.snowballs[_];d.visible=!!m,m&&d.position.set(m.x,m.y,m.z)});let f=n.frisbee;if(this.frisM.visible=!!f,f&&(this.frisM.position.set(f.x,f.y,f.z),this.frisM.rotation.y=f.spin||0,this.frisM.rotation.x=f.state==="fly"?.15:0),n.revealT>0)for(let d of n.treasures){if(d.found)continue;Math.hypot(d.x-i.x,d.z-i.z)<24&&Math.random()<.35&&this.glow.emit(d.x+(Math.random()-.5)*.8,Ki(d.x,d.z)+.1,d.z+(Math.random()-.5)*.8,0,1.4+Math.random(),0,16766826,.28,1.1,0)}if(i.zoomT>0&&i.speed>3&&!i.air&&this.parts.emit(i.x-Math.sin(i.yaw)*.5,.15+i.y,i.z-Math.cos(i.yaw)*.5,(Math.random()-.5)*2,1.5+Math.random(),(Math.random()-.5)*2,n.winter?16777215:10127962,.22,.6,7),i.wet>0&&Math.random()<.3&&this.parts.emit(i.x+(Math.random()-.5)*.4,i.y+.5,i.z+(Math.random()-.5)*.4,0,-.5,0,10475775,.1,.5,9),this.snowfall){let d=this.snowfall.geometry.attributes.position,_=d.array;for(let m=0;m<d.count;m++)_[m*3+1]-=t*(1.2+m%5*.15),_[m*3]+=Math.sin(r+m)*t*.3,_[m*3+1]<0&&(_[m*3+1]+=18);d.needsUpdate=!0,this.snowfall.position.set(this.target.x,0,this.target.z)}this.updateScent(t,r),this.extra(t,r),this.parts.update(t),this.glow.update(t);for(let d of this.popups)d.t+=t;this.popups=this.popups.filter(d=>d.t<d.life),this.flash>0&&(this.flash-=t),this.R.render(this.scene,this.cam)}addPrint(t,e,n,i,r,a){if(!this.prints)return;let o=this._o||(this._o=new ze);o.position.set(t,e+.012,n),o.rotation.set(0,i,0),o.scale.set(r,1,a),o.updateMatrix(),this.prints.setMatrixAt(this.pi%900,o.matrix),this.pi++,this.prints.count=Math.min(900,this.pi),this.prints.instanceMatrix.needsUpdate=!0}popup(t,e,n,i,r={}){let a=this.popups.filter(c=>Math.hypot(c.x-e,c.z-i)<4&&c.t<c.life*.75);if(a.length>=4){let c=a.find(h=>!h.big)||a[0];c.t=Math.max(c.t,c.life*.8)}let o=new Set(a.map(c=>c.lane)),l=0;for(;o.has(l);)l++;this.popups.push({text:t,x:e,y:n,z:i,lane:Math.min(l,4),t:0,life:r.life||1.3,col:r.col||"#fff",big:!!r.big,pts:r.pts}),this.popups.length>14&&this.popups.shift()}onEvent(t){let e=this.g.winter,n=this.parts,i=this.g.shiba;switch(t.type){case"score":this.popup(t.name,t.x,1.6,t.z,{pts:t.pts,big:t.big,col:t.fresh?"#9ff0ff":t.big?"#ffd23f":"#ffffff"});break;case"jump":t.snow&&n.burst(t.x,.3,t.z,8,16777215,1.5,1.5,.28,.6,6);break;case"land":t.snow?(n.burst(t.x,(t.y||0)+.2,t.z,t.dive?34:16,16777215,t.dive?3.2:2.2,t.dive?4.5:3,t.dive?.42:.32,.9,9),t.dive&&(this.shake=.2)):t.ice?this.glow.burst(t.x,.2,t.z,10,12578815,2,1,.25,.5,4):!e&&t.dive&&n.burst(t.x,.2,t.z,12,8042575,2,2,.2,.6,9);break;case"print":this.addPrint(t.x,t.y||0,t.z,t.yaw,t.angel?.5:t.big?t.hop?.32:.36:.075,t.angel?.7:t.big?t.hop?.4:.6:.1);break;case"roll":t.snow?n.burst(t.x,.3,t.z,18,16777215,2.2,2,.3,.8,8):e||n.burst(t.x,.2,t.z,8,9095258,1.5,1.5,.15,.6,9);break;case"dig":for(let r=0;r<26;r++)n.emit(t.x,.35,t.z,(Math.random()-.5)*2.5,3+Math.random()*2,(Math.random()-.5)*2.5,16777215,.26,.9,10);break;case"found":this.glow.burst(t.x,.8,t.z,28,16766826,2.5,3.5,.35,1.1,3),this.popup({potato:"\u{1F360}",ball:"\u{1F3BE}",stick:"\u{1FAB5}",mitten:"\u{1F9E4}",squeak:"\u{1F9F8}",acorn:"\u{1F330}"}[t.kind]||"\u2728",t.x,2.6,t.z,{life:1.6,big:!0});break;case"scream":this.shake=.25;for(let r=0;r<24;r++){let a=r/24*Xe;this.glow.emit(t.x,.9,t.z,Math.cos(a)*6,0,Math.sin(a)*6,16771488,.35,.45,0)}this.popup("AAAAAAA!",t.x,2.6,t.z,{life:1.1,col:"#ff6a5a",big:!0});break;case"brake":this.shake=.35,this.popup(t.n===3?"NOPE NOPE NOPE!":t.n===2?"STILL NO!":"NOPE!",t.x,2.8,t.z,{life:1.6,col:"#ff6a5a",big:!0});break;case"photo":this.glow.burst(t.x,1.6,t.z,14,16777215,3,1,.6,.25,0),this.flash=.18,this.popup("\u{1F4F8}",t.x,2.3,t.z,{life:1});break;case"heart":this.glow.burst(t.x,1.2,t.z,8,16740259,1,2.5,.4,.9,0),this.popup(t.n?"\u2764\uFE0F".repeat(t.n):"\u2764\uFE0F",t.x,1.9,t.z,{life:1.2});break;case"bestPal":this.glow.burst(t.x,1.2,t.z,36,16740259,2.5,3.5,.45,1.3,2),this.shake=.2;break;case"meh":this.popup("meh.",t.x,1.9,t.z,{col:"#bfc7d6",life:1.1});break;case"sulk":this.popup("not today",t.x,2.1,t.z,{col:"#bfc7d6",life:1.6});break;case"howl":this.popup("AWOOOO!",t.x,2.4,t.z,{col:"#9fd8ff",big:!0});break;case"smoosh":n.burst(t.x,1,t.z,50,16777215,4.5,5,.5,1.2,10),this.shake=.35;break;case"rebuilt":n.burst(t.x,.8,t.z,10,16777215,1,2,.3,.6,8);break;case"splat":n.burst(t.x,(t.y||0)+.2,t.z,t.hit?18:10,16777215,2,2.5,.25,.6,9);break;case"catch":n.burst(t.x,1,t.z,16,16777215,2,2,.25,.6,9),this.glow.burst(t.x,1,t.z,10,10481919,2,2,.35,.6,2);break;case"shake":for(let r=0;r<50;r++){let a=Math.random()*Xe;n.emit(t.x,.6,t.z,Math.cos(a)*5,1+Math.random()*2,Math.sin(a)*5,10475775,.14,.7,8)}break;case"flap":n.burst(t.x,.3,t.z,4,12106952,1.5,1.5,.12,.6,2);break;case"zoomies":this.popup("ZOOMIES!",i.x,2.6,i.z,{col:"#ffd23f",big:!0,life:1.5}),this.shake=.15;break;case"loop":this.glow.burst(t.x,.6,t.z,30,16765503,3,1.5,.4,.8,2);break;case"bell":this.popup(t.hit?"DING DING!":"ding!",t.x,2.4,t.z,{col:"#ffe680",life:.9}),t.hit&&(this.shake=.2);break;case"frisbeeCatch":this.glow.burst(t.x,1.2,t.z,20,16740259,2.5,2,.35,.8,2);break;case"pickup":this.popup("Up you go!",this.g.human.x,2.8,this.g.human.z,{life:1.8,col:"#ffffff",big:!0});break;case"homeTime":this.popup("Time to go home!",this.g.human.x,3,this.g.human.z,{life:2.4,col:"#ffe680",big:!0});break;case"wisp":this.glow.burst(t.x,1.2,t.z,16,16773808,1.5,1.5,.3,.9,0);break;case"curio":this.glow.burst(t.x,1,t.z,t.egg?60:36,t.egg?16752608:16766826,3,4,.4,1.3,2),this.popup(t.icon,t.x,2.8,t.z,{life:2,big:!0}),this.shake=t.egg?.25:.12;break;case"sniff":t.reveal&&this.glow.burst(t.x,.4,t.z,10,16766826,2,1,.25,.6,0);break}}dispose(){this.scene.traverse(t=>{(t.isMesh||t.isPoints||t.isInstancedMesh)&&(t.geometry&&!t.geometry.__shared&&t.geometry.dispose(),t.material&&t.material.map&&t.material.map.dispose())})}},Na=class{constructor(t,e,n){this.R=t,this.look=e;let i=n!=="summer",r=this.scene=new nr;r.background=new Lt(i?13623534:11066610),r.add(new hr(16777215,i?9083824:6982218,1.3));let a=new ur(16773856,1.8);a.position.set(-3,6,4),r.add(a),t.q.shadow&&(a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-3,right:3,top:3,bottom:-3}));let o=new qt(new Bn(2.2,2.4,.3,32),Se(i?16054524:7781711));o.position.y=-.15,o.receiveShadow=!0,r.add(o),this.cam=new Qe(32,1,.1,50),this.cam.position.set(2.6,1.9,3.1),this.cam.lookAt(0,.45,0),this.m=dr(e.coat,e.acc),r.add(this.m.root),this.t=0,this.spin=.6}setLook(t){this.scene.remove(this.m.root),this.look=t,this.m=dr(t.coat,t.acc),this.scene.add(this.m.root),this.trick=0}resize(t,e){let n=t/Math.max(1,e),i=e>t?.46:.42;this.cam.aspect=n;let r=this.cam.fov*Math.PI/180,o=Math.max(4.2,2.4/(2*Math.tan(r/2)*Math.min(n,1.6)),1.9/i/(2*Math.tan(r/2))),l=new C(2.6,1.9,3.1).normalize();this.cam.position.copy(l.multiplyScalar(o)).add(new C(0,.45,0)),this.cam.lookAt(0,.45,0),this.cam.setViewOffset(t,e,0,e*(.5-i/2),t,e),this.cam.updateProjectionMatrix()}frame(t){this.t+=t,this.spin+=t*.5,this.m.root.rotation.y=this.spin;let e=this.t%7,n=e<1?"tilt":e>4&&e<5.25?"roll":"move";Ql(this.m,{state:n,st:n==="tilt"?e:e-4,speed:0,wag:1},this.t,t),this.R.render(this.scene,this.cam)}};var Nu=Math.SQRT1_2,Uu={small:54,medium:66,large:82},gr=["jump","sniff","cute","roll","scream","zoom","pause"],ku={jump:"JUMP",sniff:"SNIFF",cute:"CUTE",roll:"ROLL",scream:"SCREAM",zoom:"ZOOMIES!",pause:"II"},Ou={jump:"\u2912",sniff:"\u{1F443}",cute:"\u{1F97A}",roll:"\u{1F300}",scream:"\u{1F631}",zoom:"\u{1F4A8}",pause:""};function $x(s,t){let e=-t;return{x:(s-e)*Nu,z:(-s-e)*Nu}}var Ua=class{constructor(t){this.el=t,this.st={id:-1,bx:0,by:0,x:0,y:0,hx:0,hy:0,on:!1},this.btn={};for(let e of gr)this.btn[e]={x:0,y:0,r:30,id:-1,down:!1,flash:0};this.keys=new Set,this.pulse={},this.W=1,this.H=1,this.S={},this.R=66,this.active=!1,this.zoomReady=!1,this.pad=null,this.padPrev={},this.onPause=null,this.vib=null,this.bind()}layout(t,e,n,i={t:0,b:0,l:0,r:0}){this.W=t,this.H=e,this.S=n;let r=e>t,a=Math.min(t,e)<420,o=this.R=(Uu[n.stickSize]||Uu.medium)*(a?.92:1),l=!!n.swap,c=e-i.b-o*(r?1.75:1.4),h=l?t-i.r-o*1.55:i.l+o*1.55;this.st.hx=h,this.st.hy=c,this.st.on||(this.st.bx=h,this.st.by=c,this.st.x=h,this.st.y=c);let u=l?1:-1,p=Math.max(40,o*.72),f=Math.max(27,o*.46),d=l?i.l+p+22:t-i.r-p-22,_=e-i.b-p-(r?34:18);Object.assign(this.btn.jump,{x:d,y:_,r:p});let m=p+f+14,g={roll:180,cute:215,sniff:250,scream:285};for(let[y,x]of Object.entries(g)){let b=x*Math.PI/180,A=Math.cos(b)*m*(l?-1:1),E=Math.sin(b)*m;Object.assign(this.btn[y],{x:d+A,y:_+E,r:f})}Object.assign(this.btn.zoom,{x:d+u*(m*.95),y:_-m*1.55,r:f*1.08}),r||Object.assign(this.btn.zoom,{x:d+u*m*1.75,y:_-m*.75}),Object.assign(this.btn.pause,{x:l?i.l+30:t-i.r-30,y:i.t+30,r:23})}hitBtn(t,e){let n=null,i=1e9;for(let r of gr){let a=this.btn[r];if(r==="zoom"&&!this.zoomReady)continue;let o=Math.hypot(t-a.x,e-a.y),l=a.r+(r==="pause"?10:12);o<l&&o<i&&(i=o,n=r)}return n}press(t){let e=this.btn[t];if(e.flash=.18,t==="pause"){this.onPause&&this.onPause();return}this.pulse[t]=!0,this.vib&&this.vib(t==="jump"?8:12)}down(t,e,n){let i=this.hitBtn(e,n);if(i){this.btn[i].id=t,this.btn[i].down=!0,this.press(i);return}if((this.S.swap?e>this.W*.45:e<this.W*.55)&&this.st.id<0&&n>this.H*.25){let a=this.st;a.id=t,a.on=!0,a.bx=e,a.by=n,a.x=e,a.y=n}}moveEv(t,e,n){let i=this.st;if(i.id===t){i.x=e,i.y=n;let r=e-i.bx,a=n-i.by,o=Math.hypot(r,a),l=this.R*1.25;o>l&&(i.bx=e-r/o*l,i.by=n-a/o*l)}}up(t){if(this.st.id===t){let e=this.st;e.id=-1,e.on=!1,e.bx=e.hx,e.by=e.hy,e.x=e.hx,e.y=e.hy}for(let e of gr)this.btn[e].id===t&&(this.btn[e].id=-1,this.btn[e].down=!1)}bind(){let t=this.el,e=i=>{let r=t.getBoundingClientRect();return{x:i.clientX-r.left,y:i.clientY-r.top}};t.addEventListener("pointerdown",i=>{if(!this.active)return;let r=e(i);try{t.setPointerCapture(i.pointerId)}catch{}this.down(i.pointerId,r.x,r.y),i.preventDefault()},{passive:!1}),t.addEventListener("pointermove",i=>{if(!this.active)return;let r=e(i);this.moveEv(i.pointerId,r.x,r.y),i.preventDefault()},{passive:!1});let n=i=>this.up(i.pointerId);t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n),window.addEventListener("keydown",i=>{let r=i.key.toLowerCase();if(i.repeat){this.keys.add(r);return}if(this.keys.add(r),!this.active)return;let a={" ":"jump",e:"sniff",q:"cute",r:"roll",f:"scream",z:"zoom",escape:"pause",p:"pause"};a[r]&&(this.press(a[r]),i.preventDefault())}),window.addEventListener("keyup",i=>this.keys.delete(i.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear())}reset(){this.keys.clear(),this.pulse={},this.up(this.st.id);for(let t of gr)this.btn[t].id=-1,this.btn[t].down=!1}pollPad(){let t=navigator.getGamepads&&navigator.getGamepads()||[],e=Array.from(t).find(o=>o&&o.connected);if(this.pad=e||null,!e)return null;let n=o=>!!(e.buttons[o]&&e.buttons[o].pressed),i={0:"jump",2:"sniff",3:"cute",1:"roll",4:"scream",5:"zoom",9:"pause"};for(let[o,l]of Object.entries(i)){let c=n(+o);c&&!this.padPrev[o]&&this.active&&this.press(l),this.padPrev[o]=c}let r=e.axes[0]||0,a=e.axes[1]||0;return n(14)&&(r=-1),n(15)&&(r=1),n(12)&&(a=-1),n(13)&&(a=1),Math.hypot(r,a)>.18?{x:r,y:a}:null}read(){let t=0,e=0,n=this.st;if(n.on){let h=n.x-n.bx,u=n.y-n.by,p=Math.hypot(h,u),f=this.R*.14;if(p>f){let d=Math.min(1,(p-f)/(this.R*.8));t=h/p*d,e=u/p*d}}let i=this.keys,r=(i.has("d")||i.has("arrowright")?1:0)-(i.has("a")||i.has("arrowleft")?1:0),a=(i.has("s")||i.has("arrowdown")?1:0)-(i.has("w")||i.has("arrowup")?1:0);if(r||a){let h=Math.hypot(r,a);t=r/h,e=a/h}let o=this.pollPad();if(o){let h=Math.min(1,Math.hypot(o.x,o.y)),u=Math.hypot(o.x,o.y);t=o.x/u*h,e=o.y/u*h}let l=$x(t,e),c={mx:l.x,mz:l.z,sx:t,sy:e};for(let h of["jump","sniff","cute","roll","scream","zoom"])c[h]=!!this.pulse[h];return this.pulse={},c}tick(t){for(let e of gr)this.btn[e].flash>0&&(this.btn[e].flash-=t)}};var qx='"Trebuchet MS", "Segoe UI", system-ui, sans-serif',Yt=(s,t=800)=>`${t} ${Math.round(s)}px ${qx}`;function tc(s,t,e,n,i,r,a){t.beginPath(),t.moveTo(e+a,n),t.arcTo(e+i,n,e+i,n+r,a),t.arcTo(e+i,n+r,e,n+r,a),t.arcTo(e,n+r,e,n,a),t.arcTo(e,n,e+i,n,a),t.closePath()}var Zi=(s,t,e,n,i,r)=>tc(0,s,t,e,n,i,r);function le(s,t,e,n,i,r="rgba(20,24,40,0.85)",a=4){s.lineJoin="round",s.strokeStyle=r,s.lineWidth=a,s.strokeText(t,e,n),s.fillStyle=i,s.fillText(t,e,n)}var Yx=s=>(s=Math.max(0,Math.ceil(s)),`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`),ka=class{constructor(t){this.cv=t,this.ctx=t.getContext("2d"),this.toasts=[],this.t=0,this.shownScore=0,this.safe={t:0,b:0,l:0,r:0},this.hints=[]}resize(t,e,n){this.W=t,this.H=e,this.dpr=n,this.cv.width=Math.round(t*n),this.cv.height=Math.round(e*n)}toast(t,e="#fff",n=2.4){this.toasts.push({text:t,col:e,t:0,life:n}),this.toasts.length>3&&this.toasts.shift()}clear(){this.ctx.setTransform(1,0,0,1,0,0),this.ctx.clearRect(0,0,this.cv.width,this.cv.height)}draw(t,e,n,i,r={}){this.t+=t;let a=this.ctx,o=this.W,l=this.H,c=this.safe;a.setTransform(this.dpr,0,0,this.dpr,0,0),a.clearRect(0,0,o,l);let h=Math.max(.8,Math.min(1.25,Math.min(o,l)/400));if(n.flash>0&&(a.fillStyle=`rgba(255,255,255,${n.flash/.18*.35})`,a.fillRect(0,0,o,l)),this.drawWorld(a,e,n,h),r.attract)return;this.shownScore+=(e.score-this.shownScore)*Math.min(1,t*10),Math.abs(e.score-this.shownScore)<1&&(this.shownScore=e.score);let u=c.l+14,p=c.t+14;a.textAlign="left",a.textBaseline="top",a.font=Yt(30*h,900),le(a,Math.round(this.shownScore).toLocaleString("en-US"),u,p,"#ffffff","rgba(20,24,40,0.85)",6);let f=p+36*h;if(e.combo>=2){let y=1+Math.max(0,.25-(e.comboT<3.2?3.2-e.comboT:0))*.6;a.font=Yt(18*h*y,900),le(a,`${e.combo}x COMBO`,u,f,e.combo>=8?"#ffd23f":"#9ff0ff","rgba(20,24,40,0.85)",5);let x=110*h;Zi(a,u,f+24*h,x,6*h,3*h),a.fillStyle="rgba(20,24,40,0.55)",a.fill(),Zi(a,u,f+24*h,x*Math.max(0,e.comboT/3.2),6*h,3*h),a.fillStyle=e.combo>=8?"#ffd23f":"#9ff0ff",a.fill(),f+=36*h}e.watchers>0&&(a.font=Yt(15*h,800),le(a,`\u{1F440} ${e.watchers} watching  +${Math.min(e.watchers,4)*50}%`,u,f,"#ffe9a0","rgba(20,24,40,0.8)",4),f+=22*h),a.textAlign="center";let d=o/2,_=c.t+16,m=e.endless?"\u221E":e.phase==="walk"?Yx(e.timeLeft):e.phase==="home"?"HOME TIME":"";if(m){a.font=Yt(18*h,900);let y=a.measureText(m).width+30*h;Zi(a,d-y/2,_,y,30*h,15*h),a.fillStyle=e.phase==="home"?"rgba(200,60,50,0.85)":!e.endless&&e.timeLeft<15?"rgba(200,120,40,0.85)":"rgba(20,24,40,0.55)",a.fill(),a.textBaseline="middle",a.fillStyle="#fff",a.fillText(m,d,_+15*h)}{let y=120*h,x=_+38*h;Zi(a,d-y/2,x,y,10*h,5*h),a.fillStyle="rgba(20,24,40,0.55)",a.fill();let b=e.shiba.zoomT>0?e.shiba.zoomT/7:e.zoom;b>0&&(Zi(a,d-y/2,x,Math.max(10*h,y*b),10*h,5*h),a.fillStyle=e.shiba.zoomT>0?`hsl(${this.t*360%360},90%,60%)`:e.zoom>=1?"#ffd23f":"#ff9a3c",a.fill()),a.font=Yt(11*h,900),a.textBaseline="top",le(a,e.shiba.zoomT>0?"ZOOMIES!":e.zoom>=1?"ZOOMIES READY":"zoomies",d,x+13*h,"#fff","rgba(20,24,40,0.8)",3)}if(e.phase==="home"){let y=l*.3;a.textBaseline="middle",a.font=Yt(22*h,900),le(a,"Your human wants to go home.",d,y,"#fff","rgba(20,24,40,0.85)",6),a.font=Yt(17*h,800),e.brakes<3?le(a,`Hit SCREAM to refuse! (${3-e.brakes} left)`,d,y+30*h,Math.floor(this.t*3)%2?"#ffd23f":"#ff8a6a","rgba(20,24,40,0.85)",5):le(a,"Okay, okay. Going home.",d,y+30*h,"#ffe9a0","rgba(20,24,40,0.85)",5)}e.phase==="walk"&&!e.endless&&e.timeLeft<10&&e.timeLeft>0&&(a.textBaseline="middle",a.font=Yt(15*h,800),le(a,"Almost home time...",d,_+70*h,"#ffe9a0","rgba(20,24,40,0.8)",4)),a.textBaseline="middle";let g=l*.2;for(let y of this.toasts){y.t+=t;let x=Math.min(1,y.t*5,(y.life-y.t)*3);if(x<=0)continue;a.globalAlpha=x,a.font=Yt(18*h,900);let b=a.measureText(y.text).width+28*h;Zi(a,d-b/2,g-17*h,b,34*h,17*h),a.fillStyle="rgba(20,24,40,0.72)",a.fill(),a.fillStyle=y.col,a.fillText(y.text,d,g),g+=42*h,a.globalAlpha=1}this.toasts=this.toasts.filter(y=>y.t<y.life),this.drawControls(a,i,e,h)}drawWorld(t,e,n,i){t.textAlign="center",t.textBaseline="middle";for(let a of e.dogs){if(!(Math.hypot(a.x-e.shiba.x,a.z-e.shiba.z)<8))continue;let l=n.project(a.x,1.7*(a.def.shape.size||1),a.z);if(a.tag){t.font=Yt(15*i,900),le(t,a.tag==="it"?`${a.def.name} is IT! Run! ${Math.ceil(a.tagT)}`:`You're IT! Catch ${a.def.name}! ${Math.ceil(a.tagT)}`,l.x,l.y,a.tag==="it"?"#ff9a7a":"#9ff0ff","rgba(20,24,40,0.85)",5);continue}if(a.best){t.font=Yt(15*i,900),le(t,`\u{1F49B} ${a.def.name}`,l.x,l.y,"#ffe9a0","rgba(20,24,40,0.8)",4);continue}if(a.state==="sulk"){t.font=Yt(14*i,800),le(t,`${a.def.name} \u{1F624}`,l.x,l.y,"#cfd6e6","rgba(20,24,40,0.8)",4);continue}if(a.state==="meet"||a.hintT>0){let c=a.def.likes.length,h=(c*22+18)*i,u=28*i,p=l.x-h/2,f=l.y-u;Zi(t,p,f,h,u,12*i),t.fillStyle="rgba(255,255,255,0.92)",t.fill(),t.font=Yt(15*i,900);for(let d=0;d<c;d++)t.fillText(d<a.step?"\u2764\uFE0F":"\u{1F90D}",p+9*i+(d+.5)*22*i,f+u/2+1);if(t.font=Yt(12*i,800),le(t,a.met?a.def.name:"???",l.x,f-9*i,"#fff","rgba(20,24,40,0.8)",3),a.hintT>0){let d=a.def.likes[0];t.font=Yt(13*i,800),le(t,`wants: ${Os[d]} ${Fs[d]} first`,l.x,f+u+12*i,"#ffe680","rgba(20,24,40,0.85)",4)}}else a.state==="walk"&&!a.met&&(t.font=Yt(14*i,900),le(t,"?",l.x,l.y,"#fff","rgba(20,24,40,0.8)",4))}let r=[];for(let a=n.popups.length-1;a>=0;a--){let o=n.popups[a],l=o.t/o.life,c=1.4*l,h=n.project(o.x,o.y+c,o.z),u=o.big?1.2:1,p=(o.pts?42:26)*i*u;t.font=Yt(17*i*u,900);let f=t.measureText(o.text).width+10*i,d=h.y+(o.off||0),_=h.y;for(let g=0;g<8;g++){let y=r.find(x=>Math.abs(x.x-h.x)<(x.w+f)/2&&Math.abs(x.y-_)<(x.h+p)/2);if(!y)break;_=y.y-(y.h+p)/2-2*i}let m=_-h.y;o.off=o.off===void 0||m<o.off?m:o.off+(m-o.off)*.2,d=h.y+o.off,r.push({x:h.x,y:d,w:f,h:p}),o.sx=h.x,o.sy=d}for(let a of n.popups){if(a.sy===void 0)continue;let o=a.t/a.life,l=Math.min(1,(1-o)*3,a.t*8);if(l<=0)continue;let c=a.big?1.2:1,h=1+Math.max(0,.15-a.t)*3;t.globalAlpha=l,t.font=Yt(17*i*c*h,900),le(t,a.text,a.sx,a.sy,a.col,"rgba(20,24,40,0.85)",5),a.pts&&(t.font=Yt(14*i*h,900),le(t,`+${a.pts}`,a.sx,a.sy+19*i*c,"#ffe680","rgba(20,24,40,0.85)",4)),t.globalAlpha=1}if(this.drawScent(t,e,n,i),e.revealT>0&&e.hintTarget&&!e.hintTarget.found){let a=e.hintTarget,o=n.project(a.x,.6,a.z),l=this.W,c=this.H,h=40;if(o.x>h&&o.x<l-h&&o.y>h*2&&o.y<c-h*3)t.font=Yt(20*i,900),le(t,"\u2B07",o.x,o.y-30*i+Math.sin(this.t*6)*4,"#ffd23f","rgba(20,24,40,0.85)",5),t.font=Yt(12*i,800),le(t,"dig here! SNIFF",o.x,o.y-52*i,"#fff","rgba(20,24,40,0.85)",4);else{let u=l/2,p=c/2,f=Math.atan2(o.y-p,o.x-u),d=u+Math.cos(f)*(l/2-h),_=p+Math.sin(f)*(c/2-h*2.5);t.save(),t.translate(d,_),t.rotate(f),t.fillStyle="#ffd23f",t.strokeStyle="rgba(20,24,40,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(16*i,0),t.lineTo(-10*i,-12*i),t.lineTo(-4*i,0),t.lineTo(-10*i,12*i),t.closePath(),t.stroke(),t.fill(),t.restore(),t.font=Yt(18*i,900),t.fillText("\u{1F443}",d-Math.cos(f)*26*i,_-Math.sin(f)*26*i)}}}edgeArrow(t,e,n,i,r,a,o,l){let c=e.project(n,.8,i),h=this.W,u=this.H,p=40;if(c.x>p&&c.x<h-p&&c.y>p*2.5&&c.y<u-p*3.2){t.font=Yt(22*l,900),t.fillText(r,c.x,c.y-34*l+Math.sin(this.t*5)*4),a&&(t.font=Yt(12*l,800),le(t,a,c.x,c.y-58*l,"#fff","rgba(20,24,40,0.85)",4));return}let f=h/2,d=u/2,_=Math.atan2(c.y-d,c.x-f),m=f+Math.cos(_)*(h/2-p),g=d+Math.sin(_)*(u/2-p*2.6);t.save(),t.translate(m,g),t.rotate(_),t.fillStyle=o,t.strokeStyle="rgba(20,24,40,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(16*l,0),t.lineTo(-10*l,-12*l),t.lineTo(-4*l,0),t.lineTo(-10*l,12*l),t.closePath(),t.stroke(),t.fill(),t.restore();let y=m-Math.cos(_)*28*l,x=g-Math.sin(_)*28*l;t.font=Yt(18*l,900),t.fillText(r,y,x),a&&(t.font=Yt(11*l,800),le(t,a,Math.max(60*l,Math.min(h-60*l,y)),x+(Math.sin(_)>0?-22:22)*l,"#fff","rgba(20,24,40,0.85)",3))}drawScent(t,e,n,i){if(e.W&&e.W.streetAt&&e.phase!=="done"){if(this._stT==null||e.t-this._stT>.4||e.t<this._stT){this._stT=e.t;let o=e.W.streetAt(e.shiba.x,e.shiba.z);o&&(this._st=o.replace(/\b(Avenue|Street|Court|Place|Drive|Boulevard|Road|Lane)\b/g,l=>({Avenue:"Ave",Street:"St",Court:"Ct",Place:"Pl",Drive:"Dr",Boulevard:"Blvd",Road:"Rd",Lane:"Ln"})[l]))}if(this._st){t.font=Yt(14*i,900);let o=t.measureText(this._st).width+26*i,l=26*i,c=this.W-this.safe.r-12*i-o/2,h=this.safe.t+16+64*i;tc(0,t,c-o/2,h,o,l,5*i),t.fillStyle="rgba(29,122,60,0.92)",t.fill(),t.lineWidth=2*i,t.strokeStyle="#ffffff",tc(0,t,c-o/2+3*i,h+3*i,o-6*i,l-6*i,3*i),t.stroke(),t.fillStyle="#ffffff",t.textAlign="center",t.textBaseline="middle",t.fillText(this._st,c,h+l/2+1)}}let r=e.shiba,a=e.thread;if(a){let o=a.target,l=Math.hypot(o.x-r.x,o.z-r.z);this.edgeArrow(t,n,o.x,o.z,a.icon,`${a.label}${l>12?" \xB7 "+Math.round(l)+"m":""}`,"#"+a.col.toString(16).padStart(6,"0"),i)}if(e.wisp&&!a){let o=e.wisp,l=Math.hypot(o.x-r.x,o.z-r.z);if(l<26){let c=n.project(o.x,1.4,o.z);t.font=Yt(12*i,800),le(t,l<4?"\u{1F443} SNIFF the sparkle!":"\u2728 a strange smell...",c.x,c.y-20*i,"#ffe9a0","rgba(20,24,40,0.85)",4)}}if(e.lost)for(let o of e.lost){let l=Math.hypot(o.x-r.x,o.z-r.z);if(l<7){let c=n.project(o.x,.6,o.z);t.font=Yt(18*i,900),t.fillText(o.icon,c.x,c.y-26*i+Math.sin(this.t*4)*3),l<3.5&&(t.font=Yt(12*i,800),le(t,`\u{1F443} SNIFF: ${o.name}`,c.x,c.y-48*i,"#fff","rgba(20,24,40,0.85)",4))}}if(e.marks){let o=null,l=3.2;for(let c of e.marks){if(c.read)continue;let h=Math.hypot(c.x-r.x,c.z-r.z);h<l&&(l=h,o=c)}if(o){let c=n.project(o.x,1.1,o.z);t.font=Yt(12*i,800),le(t,"\u{1F48C} pee-mail! SNIFF",c.x,c.y-16*i,"#ffe680","rgba(20,24,40,0.85)",4)}}if(e.carrying){let o=e.carrying;t.textAlign="right",t.font=Yt(14*i,900),le(t,`${o.icon} carrying ${o.name} for ${o.toWho}`,this.W-this.safe.r-14,this.safe.t+84*i,"#ffd9a0","rgba(20,24,40,0.85)",4),t.textAlign="center"}this.chips&&(t.textAlign="right",t.textBaseline="top",t.font=Yt(14*i,900),le(t,this.chips,this.W-this.safe.r-62*i,this.safe.t+16,"#ffffff","rgba(20,24,40,0.85)",4),t.textAlign="center",t.textBaseline="middle")}drawControls(t,e,n,i){let r=e.st,a=e.R;t.globalAlpha=r.on?.9:.45,t.beginPath(),t.arc(r.bx,r.by,a,0,Math.PI*2),t.fillStyle="rgba(20,24,40,0.28)",t.fill(),t.lineWidth=3,t.strokeStyle="rgba(255,255,255,0.55)",t.stroke();let o=r.x-r.bx,l=r.y-r.by,c=Math.hypot(o,l),h=a*.75,u=c>h?h/c:1;t.beginPath(),t.arc(r.bx+o*u,r.by+l*u,a*.42,0,Math.PI*2),t.fillStyle="rgba(255,255,255,0.82)",t.fill(),t.font=Yt(a*.34,900),t.textAlign="center",t.textBaseline="middle",t.fillText("\u{1F43E}",r.bx+o*u,r.by+l*u+1),t.globalAlpha=1;let p={jump:"#ff8a3c",sniff:"#5fbf6a",cute:"#ff7fae",roll:"#5aa8ff",scream:"#e8483c",zoom:"#ffd23f",pause:"rgba(20,24,40,0.5)"};e.zoomReady=n.zoom>=1&&n.shiba.zoomT<=0&&n.phase==="walk";let f=n.shiba.state!=="move"&&!n.shiba.air;for(let[_,m]of Object.entries(e.btn)){if(_==="zoom"&&!e.zoomReady)continue;let g=m.down||m.flash>0,y=g?.92:1,x=_==="scream"&&n.phase==="home"&&n.brakes<3||_==="zoom",b=m.r*y*(x?1+Math.sin(this.t*10)*.06:1);if(t.globalAlpha=_==="pause"?.9:f&&_!=="jump"?.55:.88,t.beginPath(),t.arc(m.x,m.y,b,0,Math.PI*2),t.fillStyle=p[_],t.fill(),t.lineWidth=3,t.strokeStyle=x?"#fff":"rgba(255,255,255,0.7)",t.stroke(),g&&(t.beginPath(),t.arc(m.x,m.y,b,0,Math.PI*2),t.fillStyle="rgba(255,255,255,0.3)",t.fill()),t.globalAlpha=1,t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle",_==="pause"){t.fillRect(m.x-7,m.y-9,5,18),t.fillRect(m.x+2,m.y-9,5,18);continue}t.font=Yt(b*(_==="jump"?.62:.66),900),t.fillText(Ou[_],m.x,m.y-b*.16),t.font=Yt(Math.max(9,b*(_==="jump"?.3:.31)),900),le(t,ku[_],m.x,m.y+b*.5,"#fff","rgba(20,24,40,0.6)",3)}let d=!n.winter&&n.nearDog&&n.nearDog();d&&!d.best&&d.state!=="sulk"&&(t.font=Yt(13*i,800),t.textAlign="center",le(t,`Say hi to ${d.met?d.def.name:"this dog"}: try a trick!`,this.W/2,this.H-this.safe.b-12*i-(e.btn.jump.r*2+90*i)*(this.H>this.W?1:.3),"#fff","rgba(20,24,40,0.85)",4))}};var Fu={winter:{root:146.8,scale:[0,2,4,7,9,12,14,16],beat:.2,lead:"triangle",bass:"sine",bell:!0,mel:[4,-1,3,2,4,-1,5,-1,4,3,2,-1,1,-1,2,-1,4,-1,5,6,7,-1,6,5,4,-1,3,-1,2,-1,-1,-1],bl:[0,0,3,3,4,4,0,0]},summer:{root:174.6,scale:[0,2,4,5,7,9,11,12],beat:.17,lead:"square",bass:"triangle",bell:!1,mel:[0,2,4,-1,4,5,4,2,3,-1,3,4,2,-1,-1,-1,4,5,7,-1,7,5,4,2,3,2,1,-1,0,-1,-1,-1],bl:[0,0,3,3,4,4,0,4]},title:{root:164.8,scale:[0,2,4,7,9,12,14,16],beat:.22,lead:"triangle",bass:"sine",bell:!0,mel:[2,-1,4,-1,5,4,2,-1,1,-1,2,-1,0,-1,-1,-1,2,-1,4,-1,6,5,4,-1,5,-1,4,-1,2,-1,-1,-1],bl:[0,0,5,5,3,3,4,4]}},mn=(s,t)=>s*Math.pow(2,t/12),Oa=class{constructor(){this.ac=null,this.sfx=.8,this.musicVol=.5,this.cool={},this.song="title",this.fast=!1,this.step=0,this.nextBeat=0,this.on=!0}kick(){try{let t=this.ac,e=t.createBufferSource();e.buffer=t.createBuffer(1,1,22050),e.connect(t.destination),e.start(0),t.state!=="running"&&t.resume()}catch{}}unlock(){if(this.ac){if(this.ac.state!=="running"){try{this.ac.resume()}catch{}this.kick()}return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.ac=new t;this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=4,this.comp.connect(e.destination),this.out=e.createGain(),this.out.gain.value=this.sfx,this.out.connect(this.comp),this.mus=e.createGain(),this.mus.gain.value=this.musicVol*.45,this.mus.connect(this.comp);let n=e.sampleRate,i=e.createBuffer(1,n,n),r=i.getChannelData(0);for(let a=0;a<n;a++)r[a]=Math.random()*2-1;this.noise=i,this.nextBeat=e.currentTime+.15,this.kick()}catch{this.ac=null}}setVolumes(t,e){this.sfx=t,this.musicVol=e,this.out&&(this.out.gain.value=t),this.mus&&(this.mus.gain.value=e*.45)}pause(){this.ac&&this.ac.state==="running"&&this.ac.suspend()}resume(){this.ac&&this.ac.state==="suspended"&&this.ac.resume()}setSong(t){t!==this.song&&(this.song=t,this.step=0)}ok(t,e){if(!this.ac)return!1;let n=this.ac.currentTime;return(this.cool[t]||0)>n?!1:(this.cool[t]=n+e,!0)}tone(t,e,n,i,r=.3,a=0,o){if(!this.ac)return;let l=this.ac.currentTime+Math.max(0,a),c=this.ac.createOscillator(),h=this.ac.createGain();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,r),l+Math.min(.012,i*.2)),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h),h.connect(o||this.out),c.start(l),c.stop(l+i+.03)}hiss(t,e,n=2e3,i="bandpass",r=0,a,o=1.2){if(!this.ac)return;let l=this.ac.currentTime+Math.max(0,r),c=this.ac.createBufferSource(),h=this.ac.createBiquadFilter(),u=this.ac.createGain();c.buffer=this.noise,h.type=i,h.frequency.value=n,h.Q.value=o,u.gain.setValueAtTime(e,l),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(u),u.connect(a||this.out),c.start(l,Math.random()*.5),c.stop(l+t+.03)}scream(t=1,e=1){if(!this.ac)return;let n=this.ac,i=n.currentTime,r=n.createOscillator(),a=n.createOscillator(),o=n.createGain();r.type="sawtooth";let l=560*e;r.frequency.setValueAtTime(l*.7,i),r.frequency.exponentialRampToValueAtTime(l*1.15,i+t*.25),r.frequency.exponentialRampToValueAtTime(l,i+t*.7),r.frequency.exponentialRampToValueAtTime(l*.6,i+t),a.frequency.value=11,o.gain.value=l*.06,a.connect(o),o.connect(r.frequency);let c=n.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(.32,i+.05),c.gain.setValueAtTime(.32,i+t*.75),c.gain.exponentialRampToValueAtTime(1e-4,i+t);for(let[h,u,p]of[[900,6,1],[1500,8,.7],[2800,10,.35]]){let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=h,f.Q.value=u;let d=n.createGain();d.gain.value=p,r.connect(f),f.connect(d),d.connect(c)}c.connect(this.out),r.start(i),a.start(i),r.stop(i+t+.05),a.stop(i+t+.05)}crunch(t=.25){for(let e=0;e<3;e++)this.hiss(.05+Math.random()*.04,t*(.6+Math.random()*.5),1800+Math.random()*2200,"bandpass",e*.03,void 0,.8)}event(t){if(!(!this.ac||this.sfx<=0))switch(t.type){case"jump":this.ok("jump",.06)&&(this.tone("sine",300,620,.12,.18),t.snow&&this.crunch(.12));break;case"land":t.snow?(this.crunch(t.dive?.4:.22),t.dive&&this.tone("sine",220,90,.25,.25)):t.ice?this.tone("triangle",1400,2200,.15,.08):this.hiss(.06,.1,900);break;case"score":if(this.ok("score",.05)){let e=Math.min(t.combo||1,14);this.tone("triangle",520*Math.pow(2,e/12),700*Math.pow(2,e/12),.1,.12),t.big&&this.tone("sine",1046,1568,.18,.12,.06)}break;case"roll":t.snow?this.crunch(.2):this.hiss(.25,.08,700);break;case"pancake":this.tone("sine",240,120,.3,.2);break;case"cute":this.tone("sine",900,1300,.12,.14),this.tone("sine",1300,1e3,.1,.1,.1);break;case"photo":this.ok("photo",.08)&&(this.hiss(.03,.3,5e3,"highpass"),this.hiss(.05,.2,3e3,"bandpass",.06));break;case"sniff":for(let e=0;e<4;e++)this.hiss(.06,.12,2500,"bandpass",e*.09,void 0,3);break;case"dig":for(let e=0;e<6;e++)this.crunch(.14);break;case"found":[0,4,7,12].forEach((e,n)=>this.tone("triangle",mn(784,e),mn(784,e),.15,.15,n*.07));break;case"scream":this.scream(1);break;case"brake":this.scream(1.4,1.15);break;case"bell":this.ok("bell",.3)&&(this.tone("sine",2637,2600,.3,.12),this.tone("sine",2637,2600,.3,.12,.14),t.hit&&this.hiss(.15,.3,600));break;case"heart":this.tone("sine",660,990,.14,.15);break;case"bestPal":[0,4,7,12,16].forEach((e,n)=>this.tone("triangle",mn(523,e),mn(523,e),.2,.15,n*.08));break;case"meh":this.tone("triangle",330,250,.25,.1);break;case"sulk":this.tone("sine",300,180,.5,.12);break;case"howl":this.tone("sawtooth",300,520,.9,.06);break;case"dogNotice":this.ok("bark",.4)&&(this.hiss(.07,.18,900,"bandpass",0,void 0,2),this.tone("square",420,300,.08,.06));break;case"smoosh":this.crunch(.5),this.tone("sine",180,60,.4,.3);break;case"splat":this.ok("splat",.05)&&this.crunch(t.hit?.35:.15);break;case"throw":this.hiss(.15,.1,1200);break;case"catch":case"frisbeeCatch":this.tone("square",660,1320,.12,.08),this.tone("triangle",990,1980,.15,.1,.06);break;case"shake":for(let e=0;e<8;e++)this.hiss(.05,.12,3e3,"bandpass",e*.07);break;case"flap":if(this.ok("flap",.15))for(let e=0;e<5;e++)this.hiss(.03,.1,1500,"bandpass",e*.05);break;case"squeak":this.ok("squeak",.3)&&this.tone("sine",2200,3200,.08,.08);break;case"zoomies":[0,3,7,10,12,15].forEach((e,n)=>this.tone("square",mn(392,e),mn(392,e),.07,.07,n*.04));break;case"loop":this.tone("sine",400,1600,.4,.15);break;case"bump":this.ok("bump",.3)&&this.tone("sine",160,80,.15,.2);break;case"homeTime":this.tone("sine",880,880,.2,.12),this.tone("sine",660,660,.3,.12,.22);break;case"pickup":this.tone("sine",400,300,.4,.12);break;case"comboBreak":this.tone("triangle",400,200,.2,.12);break;case"wet":this.hiss(.2,.12,4e3,"highpass");break;case"frisbeeThrow":this.hiss(.3,.08,1500);break}}click(){this.tone("triangle",900,1200,.05,.1)}tick(){if(!this.ac||this.ac.state!=="running"||this.musicVol<=0)return;let t=Fu[this.song]||Fu.title,e=t.beat*(this.fast?.6:1),n=this.ac;for(this.nextBeat<n.currentTime-.3&&(this.nextBeat=n.currentTime+.05);this.nextBeat<n.currentTime+.25;){let i=this.nextBeat,r=this.step%t.mel.length,a=t.mel[r],o=i-n.currentTime;if(a>=0&&this.tone(t.lead,mn(t.root*2,t.scale[a]),mn(t.root*2,t.scale[a]),e*1.6,.08,o,this.mus),r%4===0){let l=t.bl[r/4%t.bl.length];this.tone(t.bass,mn(t.root/2,t.scale[l]),mn(t.root/2,t.scale[l]),e*3.5,.16,o,this.mus)}if(r%4===2){let l=mn(t.root,t.scale[(t.bl[(r>>2)%t.bl.length]+2)%t.scale.length]);this.tone(t.bass,l,l,e*1.2,.06,o,this.mus)}t.bell&&r%8===4&&this.tone("sine",mn(t.root*8,t.scale[(r>>3)%5]),mn(t.root*8,t.scale[(r>>3)%5]),.5,.025,o,this.mus),this.fast&&r%2===0&&this.hiss(.04,.05,6e3,"highpass",o,this.mus),this.nextBeat+=e,this.step++}}};var Ba=typeof window<"u"&&!!window.ShibarkNative,Bu="shibark.save.v1",Hu="shibark.settings.v1";function Vu(s){try{return Ba?window.ShibarkNative.load(s):window.localStorage.getItem(s)}catch{return null}}function Gu(s,t){try{Ba?window.ShibarkNative.save(s,t):window.localStorage.setItem(s,t)}catch{}}var Zx={quality:"medium",sfx:.8,music:.5,vibrate:!0,walkLen:"normal",stickSize:"medium",swap:!1,zoom:"normal",shake:!0,hoodTime:"real"};function Fa(){return{v:1,name:"Mochi",coat:"red",acc:{neck:"collar"},treats:0,best:{winter:0,summer:0},pals:{},missions:{},walks:{winter:0,summer:0},found:{},seenHelp:!1,fact:0,curios:{},diary:{},walkies:{last:"",streak:0,best:0,paid:0},daily:{date:"",done:{}},diaryAll:!1}}function Wu(){let s=Vu(Bu);if(!s)return Fa();try{let t=JSON.parse(s);if(!t||t.v!==1)return Fa();let e=Fa();for(let n of Object.keys(e))t[n]===void 0&&(t[n]=e[n]);return["red","dirty","bt"].includes(t.coat)||(t.coat="red"),t}catch{return Fa()}}function xr(s){Gu(Bu,JSON.stringify(s))}function Xu(){let s=Vu(Hu),t=Object.assign({},Zx);if(s)try{Object.assign(t,JSON.parse(s))}catch{}return t}function $u(s){Gu(Hu,JSON.stringify(s))}var Jx=s=>Dn.filter(t=>!t.egg&&s.curios&&s.curios[t.id]).length;function ec(s,t){return t.need==="curios"?Jx(s)>=Dn.filter(e=>!e.egg).length:t.need==="diary"?!!s.diaryAll:!0}var nc=(s,t)=>t.need?ec(s,t):s.treats>=t.cost;function qu(s){return Xn.filter(t=>!t.need&&t.cost>s.treats).sort((t,e)=>t.cost-e.cost)[0]||null}function Ha(s,t){return Bs.filter(e=>e.mode===t&&!s.missions[e.id]).slice(0,3)}function ic(s,t,e){let n=s.treats,i=[];for(let h of Ha(s,t.mode))(h.stat==="score"?t.score:h.stat==="maxCombo"?t.maxCombo:(t.stats[h.stat]||0)+(t.foundKinds&&t.foundKinds[h.stat]?t.foundKinds[h.stat]:0))>=h.goal&&(s.missions[h.id]=1,i.push(h));let r=i.reduce((h,u)=>h+u.reward,0);s.treats+=t.treats+r;let a=t.score>(s.best[t.mode]||0);a&&(s.best[t.mode]=t.score),s.walks[t.mode]=(s.walks[t.mode]||0)+1;for(let h of t.newPals){let u=s.pals[h.id]||(s.pals[h.id]={});h.met&&(u.met=!0),h.best&&(u.best=!0)}for(let h of t.found)s.found[h]=(s.found[h]||0)+1;let o=Xn.filter(h=>h.need&&ec(s,h)).map(h=>h.id);s.curios||(s.curios={});for(let h of t.curios||[])s.curios[h]=(s.curios[h]||0)+1;let l=e?e(s,t):null;l&&l.bonus&&(s.treats+=l.bonus);let c=Xn.filter(h=>h.need?ec(s,h)&&!o.includes(h.id):h.cost>n&&h.cost<=s.treats);return s.fact=(s.fact||0)+1,xr(s),{done:i,bonus:r,unlocks:c,newBest:a,more:l}}var Nt=globalThis.SHIBARK_HOOD||null,Yu={},Kx=s=>s.need!=="diary"||!!Nt,$a=s=>document.querySelector(s),Ct=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),jx=$a("#scene"),Ju=$a("#hud"),Ls=$a("#ui"),pt=Wu(),fe=Xu(),Ji;try{Ji=Du(jx,fe)}catch(s){throw Ls.className="menu",Ls.innerHTML='<div class="page"><h2>\u{1F415} Shibark needs 3D graphics</h2><p>This browser could not start 3D graphics (WebGL). Try opening the link in Chrome or Safari, and check that hardware acceleration is turned on.</p></div>',s}var ge=new Ua(Ju),Dt=new ka(Ju),Ce=new Oa;Ce.setVolumes(fe.sfx,fe.music);var an=s=>{if(fe.vibrate)try{Ba&&window.ShibarkNative.vibrate?window.ShibarkNative.vibrate(s):navigator.vibrate&&navigator.vibrate(s)}catch{}};ge.vib=s=>an(s);var Jt="title",Qt=null,Me=null,In=null,Ri=!1,qa="winter",Ai=null,on=1,ln=1,Zu=1,Mn=0,Wa=0,yr=[],Xa=new Set;function Qx(){let s=document.createElement("div");s.style.cssText="position:fixed;left:0;top:0;width:0;height:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);visibility:hidden",document.body.appendChild(s);let t=getComputedStyle(s),e={t:parseFloat(t.paddingTop)||0,r:parseFloat(t.paddingRight)||0,b:parseFloat(t.paddingBottom)||0,l:parseFloat(t.paddingLeft)||0};return s.remove(),{t:Math.max(8,e.t),r:Math.max(6,e.r),b:Math.max(8,e.b),l:Math.max(6,e.l)}}function ac(){on=window.innerWidth,ln=window.innerHeight,Zu=Math.min(window.devicePixelRatio||1,2),Ji.resize(on,ln),Dt.resize(on,ln,Zu),Dt.safe=Qx(),ge.layout(on,ln,fe,Dt.safe),Me&&Me.resize(on,ln),In&&In.resize(on,ln)}window.addEventListener("resize",ac);function zs(){return{coat:pt.coat,acc:pt.acc}}function Ya(){Me&&(Me.dispose(),Me=null),In&&(In=null)}function oc(){Ya(),Qt=new Hs(qa,{attract:!0,walkLen:0,seed:7}),Qt.bot={tx:Qt.shiba.x,tz:Qt.shiba.z-10,t:0},Me=new mr(Ji,Qt,fe,zs()),Me.resize(on,ln),Ce.setSong("title")}function t_(s){let t=Qt,e=t.bot,n=t.shiba;if(e.t-=s,e.t<=0||Math.hypot(e.tx-n.x,e.tz-n.z)<2){e.t=4+Math.random()*4;let l=Math.random()*Math.PI*2,c=6+Math.random()*10;e.tx=Math.max(-50,Math.min(50,n.x+Math.cos(l)*c)),e.tz=Math.max(-50,Math.min(60,n.z+Math.sin(l)*c))}let i=e.tx-n.x,r=e.tz-n.z,a=Math.hypot(i,r)||1,o=Math.random();return{mx:i/a*.8,mz:r/a*.8,jump:o<.012,roll:o>.996,cute:o>.992&&o<=.996}}function Je(s,t=""){Ls.innerHTML=s,Ls.className=t,Ls.scrollTop=0}function re(s,t,e=""){return`<button data-go="${s}" class="${e}">${t}</button>`}Ls.addEventListener("click",s=>{let t=s.target.closest("[data-go]");if(!t)return;Ce.unlock(),Ce.click(),an(8);let e=t.dataset.go,n=t.dataset.arg;sc[e]&&sc[e](n,t)});var sc={title:()=>Is(),winter:()=>_r("winter"),summer:()=>_r("summer"),dress:()=>Va(),pals:()=>Ku(),missions:()=>Qu(),help:()=>tf(),settings:()=>rc(Jt==="pause"?"pause":"title"),back:s=>s==="pause"?vr():Is(),resume:()=>rf(),endwalk:()=>{sf(),Qt.goHome(),Ri=!1,Jt="play",ge.active=!0},quit:()=>{Ri=!1,ge.active=!1,ge.reset(),Is()},again:()=>Ai.mode==="hood"?Ga(Ai.hood):_r(Ai.mode),other:()=>Ai.mode==="hood"?Ga(Ai.hood==="a"?"b":"a"):_r(Ai.mode==="winter"?"summer":"winter"),walkies:()=>nf(),hood:s=>Ga(s),finds:()=>ju(),coat:s=>{pt.coat=s,xr(pt),In.setLook(zs()),Va(!0)},acc:s=>{let t=Xn.find(e=>e.id===s);if(t){if(!nc(pt,t)){e_(t.need?t.needText:`Unlocks at ${t.cost} treats`);return}pt.acc[t.slot]=pt.acc[t.slot]===t.id?null:t.id,xr(pt),In.setLook(zs()),Va(!0)}},set:(s,t)=>{let[e,n]=s.split(":");fe[e]=n==="true"?!0:n==="false"?!1:isNaN(+n)?n:+n,$u(fe),n_(e),rc(t.dataset.back)}};function e_(s){let t=document.createElement("div");t.className="flash",t.textContent=s,document.body.appendChild(t),setTimeout(()=>t.remove(),1600)}function n_(s){Ce.setVolumes(fe.sfx,fe.music),s==="quality"&&(Ji.setQuality(fe),Me&&Jt==="title"&&oc()),s==="zoom"&&Me&&(Me.zoomMul={close:.75,normal:1,far:1.35}[fe.zoom]||1,Me.resize(on,ln)),ge.layout(on,ln,fe,Dt.safe)}function Is(){Jt="title",Ri=!1,ge.active=!1,Dt.clear(),(!Me||!Qt||!Qt.attract)&&oc();let s=qu(pt);Je(`<div class="title">
    <div class="logo"><span>SHIBARK</span><small>a very good park simulator</small></div>
    <div class="who">${Ct(pt.name)} the ${Wn[pt.coat].name} Shiba \xB7 \u{1F9B4} ${pt.treats} treats</div>
    <div class="col">
      ${re("winter","\u2744\uFE0F Snow Day walk","big winter")}
      ${re("summer","\u2600\uFE0F Summer walk","big summer")}
      ${Nt?re("walkies",`\u{1F3E1} Daily Walkies${Nt.streakNow(pt)?` \xB7 \u{1F525} ${Nt.streakNow(pt)}`:""}`,"big walkies"):""}
      <div class="row">${re("dress","\u{1F380} Dress Up")}${re("pals","\u{1F415} Pals")}</div>
      <div class="row">${re("missions","\u2B50 Missions")}${re("finds","\u{1F50D} Finds")}</div>
      <div class="row">${re("help","\u2753 How to Play","small")}${re("settings","\u2699\uFE0F Settings","small")}</div>
    </div>
    <div class="foot">Best: \u2744\uFE0F ${pt.best.winter.toLocaleString("en-US")} \xB7 \u2600\uFE0F ${pt.best.summer.toLocaleString("en-US")}${s?` \xB7 next unlock: ${Ct(s.name)} at ${s.cost} \u{1F9B4}`:""}</div>
  </div>`,"menu")}function Va(s){Jt="dress",ge.active=!1,Dt.clear(),(!In||!s)&&(Ya(),In=new Na(Ji,zs(),qa),In.resize(on,ln));let t=yc.map(r=>{let a=Wn[r],o="#"+a.base.toString(16).padStart(6,"0"),l="#"+a.white.toString(16).padStart(6,"0");return`<button data-go="coat" data-arg="${r}" class="coat ${pt.coat===r?"on":""}"><i style="background:linear-gradient(135deg, ${o} 58%, ${l} 58%)"></i><b>${a.name}</b></button>`}).join(""),e={neck:"Neck",head:"Head",face:"Face",back:"Back",feet:"Paws"},n=vc.map(r=>`<div class="slot"><h4>${e[r]}</h4><div class="chips">${Xn.filter(a=>a.slot===r&&Kx(a)).map(a=>{let o=nc(pt,a),l=pt.acc[r]===a.id;return`<button data-go="acc" data-arg="${a.id}" class="chip ${l?"on":""} ${o?"":"locked"}">${o?"":"\u{1F512} "}${Ct(a.name)}${o?"":a.need?" <em>\u{1F50D}</em>":` <em>${a.cost}\u{1F9B4}</em>`}</button>`}).join("")}</div></div>`).join("");Je(`<div class="dress">
    <div class="panel">
      <div class="namebar"><label>Name <input id="nm" maxlength="12" value="${Ct(pt.name)}" autocomplete="off"></label><span>\u{1F9B4} ${pt.treats}</span></div>
      <p class="desc">${Ct(Wn[pt.coat].desc)}</p>
      <div class="coats">${t}</div>
      <h3>Outfit <small>tap again to take off \xB7 treats from walks unlock more</small></h3>
      ${n}
      ${re("title","\u2713 Done","big")}
    </div></div>`,"menu dressui");let i=$a("#nm");i.addEventListener("change",()=>{pt.name=i.value.trim().slice(0,12)||"Mochi",xr(pt)}),i.addEventListener("keydown",r=>{r.key==="Enter"&&i.blur(),r.stopPropagation()})}function Ku(){Jt="pals";let s=ri.filter(n=>pt.pals[n.id]&&pt.pals[n.id].met).length,t=ri.filter(n=>pt.pals[n.id]&&pt.pals[n.id].best).length,e=ri.map(n=>{let i=pt.pals[n.id]||{},r=i.best?n.likes.map(a=>`${Os[a]} ${Fs[a]}`).join(" \u2192 "):i.met?n.likes.map(()=>"\u2754").join(" \u2192 "):"";return`<div class="pal ${i.best?"best":i.met?"met":""}"><div><b>${i.met?Ct(n.name):"???"}</b> <small>${Ct(n.breed)}</small> ${i.best?'<span class="tag">\u{1F49B} Best Pal</span>':i.met?'<span class="tag g">Met</span>':""}</div>
      <p>${i.met?Ct(n.note):"Not met yet. Find this dog on a summer walk."}</p>${r?`<p class="likes">Hello: ${r}</p>`:""}</div>`}).join("");Je(`<div class="page"><h2>\u{1F415} Park Pals</h2><p class="sub">Met ${s} of ${ri.length} \xB7 Best pals with ${t}</p>
    <p class="tip">Every dog wants a hello in its own order: a sniff, a cute play bow, a roll, a jump, or even a scream. Get it right and hearts fill up. Get it wrong and the dog shows you what it wanted first.</p>
    ${e}${Nt?i_():""}${re("title","\u2190 Back","big")}</div>`,"menu")}function i_(){let s=Nt.HOOD_DOGS.filter(e=>pt.diary&&pt.diary[e.id]).length,t=e=>{let n=Nt.HOOD_INFO[e];return`<h3>${n.icon} ${Ct(n.name)}</h3>`+Nt.HOOD_DOGS.filter(i=>i.hood===e).map(i=>{let r=pt.pals[i.id]||{},a=pt.diary&&pt.diary[i.id]||0,o=r.met||a;return`<div class="pal ${r.best?"best":o?"met":""}"><div><b>${o?Ct(i.name):"???"}</b> <small>${Ct(i.breed)}${o?` \xB7 lives with ${Ct(i.human)}`:""}</small> ${r.best?'<span class="tag">\u{1F49B} Best Pal</span>':r.met?'<span class="tag g">Met</span>':""}</div>
        <p>${o?Ct(i.note):i.type==="yard"?"Barks from a yard somewhere on these blocks.":"Out on walks around these blocks."}</p>
        <p class="likes">${a?`\u{1F48C} ${a} pee-mail${a>1?"s":""} read \xB7 favorite toy: ${i.toy.icon} ${Ct(i.toy.name)}`:"\u{1F48C} No pee-mail read yet. SNIFF hydrants, poles and bushes."}</p>
        ${r.best?`<p class="likes">Hello: ${i.likes.map(l=>`${Os[l]} ${Fs[l]}`).join(" \u2192 ")}</p>`:""}</div>`}).join("")};return`<h2 style="margin-top:22px">\u{1F4D6} Sniff Diary</h2><p class="sub">Neighborhood dogs \xB7 pee-mail read from ${s} of ${Nt.HOOD_DOGS.length}</p>
    <p class="tip">Every dog on the block leaves messages on hydrants, poles, mailboxes and bushes. SNIFF one to read it, then follow the scent to find who left it. Read mail from every dog to earn the Block Bandana.</p>
    ${t("a")}${t("b")}`}function ju(){Jt="finds";let s=r=>pt.curios&&pt.curios[r.id],t=r=>`<div class="find ${s(r)?"got":""} ${r.egg?"egg":""}"><i>${s(r)?r.icon:r.egg?"\u{1F95A}":"\u2754"}</i><b>${s(r)?Ct(r.name):r.egg?"Secret":"???"}</b>${s(r)?`<small>${Ct(r.line)}</small>`:""}</div>`,e=Dn,n=Dn.filter(r=>!r.egg&&s(r)).length,i="";if(Nt)for(let r of["a","b"]){let a=Nt.HOOD_INFO[r],o=Nt.HOOD_CURIOS.filter(l=>l.where===r);i+=`<h3>${a.icon} ${Ct(a.name)} <small>${o.filter(s).length} of ${o.length}</small></h3><div class="finds">${o.map(t).join("")}</div>`}Je(`<div class="page"><h2>\u{1F50D} Finds</h2><p class="sub">Now and then a strange smell sparkles in the air. SNIFF it and a scent thread shows the way to something curious.</p>
    <h3>\u{1F333} The Park <small>${n} of ${Tr} curios</small></h3>
    <p class="tip">Find all ${Tr} Park Curios to unlock the <b>Detective Cap</b>.${n>=Tr?" Unlocked! \u{1F575}\uFE0F":""}</p>
    <div class="finds">${e.map(t).join("")}</div>${i}
    ${re("title","\u2190 Back","big")}</div>`,"menu")}function Qu(){Jt="missions";let s=(t,e)=>{let n=Ha(pt,t),i=Bs.filter(a=>a.mode===t&&pt.missions[a.id]).length,r=Bs.filter(a=>a.mode===t).length;return`<h3>${e} <small>${i} of ${r} done</small></h3>${n.length?n.map(a=>`<div class="mis"><span>${Ct(a.text)}</span><em>+${a.reward}\u{1F9B4}</em></div>`).join(""):'<p class="sub">All done. What a pup.</p>'}`};Je(`<div class="page"><h2>\u2B50 Missions</h2><p class="sub">Finish them during a walk for bonus treats. New ones show up as you go.</p>
    ${s("winter","\u2744\uFE0F Snow Day")}${s("summer","\u2600\uFE0F Summer")}
    <h3>Treasure found <small>dug up on snow days</small></h3><div class="mis">${ji.map(t=>`<span>${t.icon||""} ${Ct(t.name)} \xD7${pt.found[t.id]||0}</span>`).join("<br>")}</div>
    ${re("title","\u2190 Back","big")}</div>`,"menu")}function tf(){Jt="help",Je(`<div class="page help"><h2>\u2753 How to Play</h2>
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
  <h3>\u2728 Scent trails</h3>
  <p>Sometimes a strange smell sparkles in the air. SNIFF the sparkle and a glowing scent thread appears. Follow it to a curio or a secret. Your collection is in <b>Finds</b>.</p>
  ${Nt?`<h3>\u{1F3E1} Daily Walkies</h3>
  <p>Walk the neighborhood blocks once every real day to build your <b>walkies streak</b>. Each block has three daily missions that change every day, and the weather and the time of day follow the real clock.</p>
  <p><b>Pee-mail:</b> SNIFF hydrants, poles, mailboxes and bushes to read who was there. A scent thread then leads to that dog. <b>Lost things:</b> SNIFF keys, gloves, toys and more to pick them up, then follow the thread to whoever lost them. Play <b>tag</b> with best pals, shoo raccoons off the trash, wait for cars, and stare down the porch cats with CUTE.</p>
  <p class="sub">Neighborhood maps: map data \xA9 OpenStreetMap contributors (ODbL).</p>`:""}
  <h3>Points</h3>
  <p>Tricks in a row build a <b>combo</b>. People who stop to watch add a bonus, and CUTE in front of them gets you photographed. The same trick over and over is worth less, so mix it up. Watch out for bikes on the bike path.</p>
  <h3>Home time</h3>
  <p>When the clock runs out your human heads home. Hit SCREAM to plant your feet and do the <b>Shiba Brake</b>: 20 more seconds, up to 3 times.</p>
  ${re("title","\u2190 Back","big")}</div>`,"menu")}function rc(s="title"){Jt!=="pause"&&(Jt="settings");let t=(e,n,i)=>`<div class="set"><span>${n}</span><div class="seg">${i.map(([r,a])=>`<button data-go="set" data-arg="${e}:${r}" data-back="${s}" class="${String(fe[e])===String(r)?"on":""}">${a}</button>`).join("")}</div></div>`;Je(`<div class="page"><h2>\u2699\uFE0F Settings</h2>
    ${t("walkLen","Walk length",[["short","2 min"],["normal","3 min"],["long","5 min"],["endless","Endless"]])}
    ${Nt?t("hoodTime","Walkies time",[["real","Real clock"],["day","Day"],["dusk","Sunset"],["night","Night"]]):""}
    ${t("quality","Graphics",[["low","Low"],["medium","Medium"],["high","High"]])}
    ${t("zoom","Camera",[["close","Close"],["normal","Normal"],["far","Far"]])}
    ${t("music","Music",[[0,"Off"],[.3,"Low"],[.5,"Mid"],[.8,"High"]])}
    ${t("sfx","Sounds",[[0,"Off"],[.4,"Low"],[.8,"Mid"],[1,"High"]])}
    ${t("vibrate","Vibration",[[!0,"On"],[!1,"Off"]])}
    ${t("shake","Screen shake",[[!0,"On"],[!1,"Off"]])}
    ${t("stickSize","Stick size",[["small","Small"],["medium","Medium"],["large","Large"]])}
    ${t("swap","Stick side",[[!1,"Left"],[!0,"Right"]])}
    ${re("back","\u2190 Back","big").replace('data-go="back"',`data-go="back" data-arg="${s}"`)}</div>`,"menu")}function _r(s){Ce.unlock(),qa=s,Je(`<div class="loading"><div class="spin">\u{1F415}</div><p>Leashing up${s==="winter"?" for snow":""}...</p><p class="fact">${Ct(ai[(pt.fact||0)%ai.length])}</p></div>`,"menu"),setTimeout(()=>{Ya(),Qt=new Hs(s,{walkLen:Vs[fe.walkLen]!=null?Vs[fe.walkLen]:180,pals:pt.pals}),Me=new mr(Ji,Qt,fe,zs()),Me.resize(on,ln),yr=Ha(pt,s),Xa=new Set,Jt="play",Ri=!1,Je("",""),ge.reset(),ge.active=!0,ge.layout(on,ln,fe,Dt.safe),Ce.setSong(s),Dt.toasts=[],Dt.shownScore=0,Dt.chips=null,Dt.toast(s==="winter"?`Snow day! Go be cute, ${pt.name}!`:`Summer walk! Go meet some dogs, ${pt.name}!`,"#ffe9a0",3),Mn=0},60)}function ef(){let s=new Date,t=Nt.dayKey(s),e=Nt.weatherFor(t,s.getHours()),n=fe.hoodTime&&fe.hoodTime!=="real"?fe.hoodTime:Nt.timeOfDay(s);return{today:t,wx:e,tod:n}}var s_={day:"Daytime",dawn:"Early morning",dusk:"Sunset",night:"Night"};function nf(){Jt="walkies",ge.active=!1,Dt.clear(),(!Me||!Qt||!Qt.attract)&&oc();let{today:s,wx:t,tod:e}=ef(),n=Nt.WEATHER[t],i=Nt.streakNow(pt,s),r=pt.walkies||{},a=Nt.nextStreakStep(i),o=r.last===s,l=["a","b"].map(c=>{let h=Nt.HOOD_INFO[c],u=Nt.missionsFor(pt,c,t,e,s);return`<div class="hoodcard"><h3>${h.icon} ${Ct(h.name)}</h3><p class="sub">${Ct(h.blurb)}</p>
      ${u.map(p=>`<div class="mis ${p.done?"done":""}"><span>${p.done?"\u2705":"\u2B1C"} ${Ct(p.text)}${p.night?" <small>\u{1F319} night bonus</small>":p.daylight&&(e==="night"||e==="dusk")?" <small>\u2600\uFE0F in daylight</small>":""}</span><em>+${p.reward}\u{1F9B4}</em></div>`).join("")}
      ${re("hood",`\u{1F43E} Walk ${Ct(h.name)}`,"big walkies").replace('data-go="hood"',`data-go="hood" data-arg="${c}"`)}</div>`}).join("");Je(`<div class="page walkiespage"><h2>\u{1F3E1} Daily Walkies</h2>
    <div class="today"><span>${n.icon} ${n.name}</span><span>${e==="night"?"\u{1F319}":e==="dusk"?"\u{1F307}":e==="dawn"?"\u{1F305}":"\u{1F551}"} ${s_[e]}</span></div>
    <p class="sub">${Ct(n.line)}</p>
    <div class="streak"><b>\u{1F525} ${i}</b><span>day walkies streak${o?" \xB7 walked today \u2713":i?" \xB7 walk today to keep it going!":" \xB7 start one today!"}<br><small>Best ${r.best||0}${a?` \xB7 next: ${Ct(a.name)} at ${a.n} days (+${a.bones}\u{1F9B4})`:""}</small></span></div>
    ${l}
    <p class="sub">Map data \xA9 OpenStreetMap contributors (ODbL).</p>
    ${re("title","\u2190 Back","big")}</div>`,"menu")}function Ga(s){if(!Nt)return;Ce.unlock(),qa="summer";let t=Nt.HOOD_INFO[s],{today:e,wx:n,tod:i}=ef();Je(`<div class="loading"><div class="spin">\u{1F415}</div><p>Leashing up for ${Ct(t.name)}...</p><p class="fact">${Ct(ai[(pt.fact||0)%ai.length])}</p></div>`,"menu"),setTimeout(()=>{Ya();let r=Nt.HOODS.find(l=>l.id===s),a=Yu[s]||(Yu[s]=Nt.buildHood(r));Qt=new Nt.WalkGame({world:a,walkLen:Vs[fe.walkLen]!=null?Vs[fe.walkLen]:180,weather:n,tod:i,day:e,pals:pt.pals,curios:pt.curios||{},diary:pt.diary||{}}),Me=new Nt.HoodView(Ji,Qt,fe,zs()),Me.resize(on,ln),yr=Nt.missionsFor(pt,s,n,i,e).filter(l=>!l.done),Xa=new Set,Jt="play",Ri=!1,Je("",""),ge.reset(),ge.active=!0,ge.layout(on,ln,fe,Dt.safe),Ce.setSong("summer"),Dt.toasts=[],Dt.shownScore=0;let o=Nt.streakNow(pt,e);Dt.chips=`${Nt.WEATHER[n].icon} ${Nt.WEATHER[n].name}${o?` \xB7 \u{1F525} ${o}`:""}`,Dt.toast(`${t.name}! ${Nt.WEATHER[n].line}`,"#ffe9a0",3.2),yr.length&&Dt.toast(`Today: ${yr.map(l=>l.text).join(" \xB7 ")}`,"#ffd23f",4),Mn=0},60)}function vr(){Jt="pause",Ri=!0,ge.active=!1,ge.reset(),Ce.pause(),Je(`<div class="pause"><h2>Paused</h2>${re("resume","\u25B6 Keep walking","big")}${re("endwalk","\u{1F3E0} Head home now")}${re("settings","\u2699\uFE0F Settings")}${re("quit","\u2715 Quit to title","small")}</div>`,"menu dim")}function sf(){Je("","")}function rf(){!Qt||Qt.attract||(sf(),Jt="play",Ri=!1,ge.active=!0,Ce.resume(),Wa=performance.now())}ge.onPause=()=>{Jt==="play"&&vr()};function r_(s){for(let t of s)switch(Ce.event(t),t.type){case"met":Dt.toast(`Met ${t.name}!`,"#ffffff");break;case"bestPal":Dt.toast(`Best pals with ${t.name}! \u{1F49B}`,"#ffe680",3),an(40);break;case"found":Dt.toast(`Dug up: ${t.name}!`,"#ffe680"),an(30);break;case"zoomies":an(30),Ce.fast=!0;break;case"zoomEnd":Ce.fast=!1;break;case"scream":case"brake":an(60);break;case"land":t.dive&&an(25);break;case"bell":t.hit&&(an(80),Dt.toast("Watch the bikes!","#ffb3a8",1.6));break;case"comboEnd":t.combo>=6&&Dt.toast(`${t.combo} trick combo!`,"#9ff0ff",1.6);break;case"homeTime":an(40);break;case"sulk":Dt.toast(`${t.name} needs a minute.`,"#cfd6e6",2);break;case"wisp":Dt.toast("\u2728 A strange smell is sparkling nearby. SNIFF it!","#ffe9a0",2.6);break;case"curio":Dt.toast(`${t.icon} ${t.egg?"Secret find":"Found"}: ${t.name}!`,t.egg?"#ffb3f0":"#ffe680",2.6),t.first&&t.line&&Dt.toast(t.line,"#ffffff",3),an(40);break;case"peemail":Dt.toast(`\u{1F48C} ${t.name}: "${t.line}"`,"#ffe680",4),an(20);break;case"pickup2":Dt.toast(`${t.icon} ${t.line} Follow the scent to ${t.to}!`,"#ffd9a0",3.6),an(25);break;case"returned":Dt.toast(`${t.icon} Gave the ${t.name} back to ${t.to}! ${t.line||""}`,"#ffb3d0",3.6),an(50);break;case"tracked":Dt.toast(`\u{1F43E} Tracked down ${t.name||"the scent"}!`,"#9ff0ff",2.4);break;case"tag":Dt.toast(`\u{1F3C3} ${t.name} wants to play tag! Run!`,"#ff9a7a",2.4);break;case"tagged":Dt.toast(`You're IT! Catch ${t.name}!`,"#9ff0ff",2.2),an(30);break;case"mail":Dt.toast("\u{1F4EC} The mail carrier says hi!","#ffffff",2.2);break;case"catblink":Dt.toast("\u{1F63C} The cat blinked first. You win!","#d8f0a0",2.2);break;case"met_none":break}for(let t of yr){if(Xa.has(t.id))continue;(t.stat==="score"?Qt.score:t.stat==="maxCombo"?Qt.maxCombo:Qt.stats[t.stat]||0)>=t.goal&&(Xa.add(t.id),Dt.toast(`\u2B50 Mission: ${t.text}`,"#ffd23f",2.8),Ce.event({type:"found"}))}}function af(s){let t=Nt?Nt.ALL_CURIOS:Dn,e=(s.curios||[]).map(n=>t.find(i=>i.id===n)).filter(Boolean);return e.length?`<h3>\u{1F50D} Finds</h3><p class="sub">${e.map(n=>`${n.icon} ${Ct(n.name)}`).join(" \xB7 ")}</p>`:""}function a_(){let s=Qt.results(),t=ic(pt,s,Nt.applyHood);Ai=s;let e=t.more||{},n=Nt.HOOD_INFO[s.hood],i=o=>(Nt.HOOD_DOGS.find(l=>l.id===o)||{}).name||o,r={peemail:"Pee-mails read",returned:"Lost things returned",tracked:"Dogs tracked down",tag:"Games of tag",pal:"Good hellos",bestPal:"New best pals",critter:"Critters startled",treed:"Squirrels treed",pigeon:"Birds scattered",cat:"Cat stare-downs",mail:"Mail carrier hellos",puddle:"Puddle splashes",sprinkler:"Sprinkler runs",leaf:"Leaf pounces",lizard:"Lizard zooms",photo:"Photos",curio:"Curios found",brake:"Shiba Brakes"},a=Object.entries(s.stats).filter(([o,l])=>r[o]&&l>0).sort((o,l)=>l[1]-o[1]).slice(0,6);Dt.clear(),Dt.chips=null,Je(`<div class="page results"><h2>${n.icon} ${Ct(n.name)} walk done!</h2>
    <div class="score">${s.score.toLocaleString("en-US")}</div><div class="rank">${Ct(pt.name)} is a <b>${Ct(to(s.score))}</b>${e.newBest?' \xB7 <span class="nb">New best!</span>':""}</div>
    <div class="streak"><b>\u{1F525} ${e.streak||0}</b><span>day walkies streak${e.firstToday?" \xB7 today counts! \u2713":s.time<60?" \xB7 walk at least a minute to count":""}${e.milestone?`<br><b>\u{1F3C5} ${Ct(e.milestone.name)}! +${e.milestone.bones}\u{1F9B4}</b>`:""}</span></div>
    <div class="grid"><div><b>${s.maxCombo}</b><small>best combo</small></div><div><b>+${s.treats+t.bonus+(e.bonus||0)}</b><small>treats \u{1F9B4}</small></div><div><b>${(s.read||[]).length}</b><small>dogs sniffed</small></div></div>
    ${a.length?`<div class="stats">${a.map(([o,l])=>`<div><span>${r[o]}</span><b>${l}</b></div>`).join("")}</div>`:""}
    ${e.daily&&e.daily.length?`<h3>\u2B50 Daily missions done</h3>${e.daily.map(o=>`<div class="mis"><span>${Ct(o.text)}</span><em>+${o.reward}\u{1F9B4}</em></div>`).join("")}`:""}
    ${e.newDiary&&e.newDiary.length?`<h3>\u{1F4D6} New in the Sniff Diary</h3><p class="sub">${e.newDiary.map(o=>Ct(i(o))).join(", ")}</p>`:""}
    ${(s.returned||[]).length?`<h3>\u{1F49D} Returned</h3><p class="sub">${s.returned.map(o=>Ct(typeof o=="string"?o:`${o.icon||""} ${o.name} to ${o.to}`)).join(" \xB7 ")}</p>`:""}
    ${af(s)}
    ${t.unlocks.length?`<h3>\u{1F380} Unlocked</h3><p class="sub">${t.unlocks.map(o=>Ct(o.name)).join(", ")}. Try it on in Dress Up!</p>`:""}
    ${re("again","\u21BB Walk again","big")}<div class="row">${re("other",s.hood==="a"?`${Nt.HOOD_INFO.b.icon} Other blocks`:`${Nt.HOOD_INFO.a.icon} Other blocks`)}${re("walkies","\u{1F3E1} Walkies")}</div>${re("title","Home","small")}</div>`,"menu dim"),Jt="results"}function o_(){if(ge.active=!1,ge.reset(),Ce.fast=!1,Qt.mode==="hood"){a_();return}let s=Qt.results(),t=ic(pt,s);Ai=s;let e=to(s.score),n={boing:"Snow Boings",dive:"Snoot Dives",wiggle:"Rolls",photo:"Photos",dig:"Treasures dug",catch:"Snowball catches",smoosh:"Snowmen smooshed",glide:"Ice glides",loop:"Zoomie Loops",zoomies:"Zoomies",pancake:"Pancakes",bestPal:"New best pals",pal:"Good hellos",treed:"Squirrels treed",pigeon:"Pigeons scattered",sprinkler:"Sprinkler runs",shake:"Big Shakes",frisbee:"Frisbee catches",chase:"Games of chase",brake:"Shiba Brakes"},i=Object.entries(s.stats).filter(([a,o])=>n[a]&&o>0).sort((a,o)=>o[1]-a[1]).slice(0,5),r=ai[(pt.fact-1+ai.length)%ai.length];Dt.clear(),Je(`<div class="page results"><h2>${s.mode==="winter"?"\u2744\uFE0F Snow Day":"\u2600\uFE0F Summer walk"} done!</h2>
    <div class="score">${s.score.toLocaleString("en-US")}</div><div class="rank">${Ct(pt.name)} is a <b>${Ct(e)}</b>${t.newBest?' \xB7 <span class="nb">New best!</span>':""}</div>
    <div class="grid"><div><b>${s.maxCombo}</b><small>best combo</small></div><div><b>+${s.treats+t.bonus}</b><small>treats \u{1F9B4}</small></div><div><b>${s.brakes}</b><small>Shiba Brakes</small></div></div>
    ${i.length?`<div class="stats">${i.map(([a,o])=>`<div><span>${n[a]}</span><b>${o}</b></div>`).join("")}</div>`:""}
    ${t.done.length?`<h3>\u2B50 Missions done</h3>${t.done.map(a=>`<div class="mis"><span>${Ct(a.text)}</span><em>+${a.reward}\u{1F9B4}</em></div>`).join("")}`:""}
    ${t.unlocks.length?`<h3>\u{1F380} Unlocked</h3><p class="sub">${t.unlocks.map(a=>Ct(a.name)).join(", ")}. Try it on in Dress Up!</p>`:""}
    ${s.newPals.filter(a=>a.best).length?`<p class="sub">\u{1F49B} New best pals: ${s.newPals.filter(a=>a.best).map(a=>Ct(ri.find(o=>o.id===a.id).name)).join(", ")}</p>`:""}
    ${af(s)}
    <p class="fact">\u{1F43E} Shiba fact: ${Ct(r)}</p>
    ${re("again","\u21BB Walk again","big")}<div class="row">${re("other",s.mode==="winter"?"\u2600\uFE0F Summer walk":"\u2744\uFE0F Snow Day")}${re("dress","\u{1F380} Dress Up")}</div>${re("title","Home","small")}</div>`,"menu dim"),Jt="results"}var Vn=1/60;function of(s){requestAnimationFrame(of);let t=(s-Wa)/1e3;if(Wa=s,t>0||(t=Vn),t=Math.min(t,.1),Ce.tick(),ge.tick(t),Jt==="dress"&&In){In.frame(t);return}if(!(!Me||!Qt)){if(Jt==="play"&&!Ri){Mn+=t;let e=0;for(;Mn>=Vn&&e<5;)Qt.step(Vn,ge.read()),Mn-=Vn,e++;Mn>Vn&&(Mn=0);let n=Qt.events;Qt.events=[],r_(n),Me.frame(t,n),Dt.draw(t,Qt,Me,ge),Qt.over&&o_();return}if(Qt.attract){Mn+=t;let e=0;for(;Mn>=Vn&&e<5;)Qt.step(Vn,t_(Vn)),Mn-=Vn,e++;Mn>Vn&&(Mn=0);let n=Qt.events;Qt.events=[],Me.frame(t,n);return}Me.frame(0,[])}}window.__shibarkNativePause=()=>{Ce.pause(),Jt==="play"&&vr()};window.__shibarkNativeResume=()=>{Jt!=="pause"&&Ce.resume()};window.__shibarkBack=()=>Jt==="play"?(vr(),!0):Jt==="pause"?(rf(),!0):Jt==="title"?!1:Jt==="settings"||Jt==="dress"||Jt==="pals"||Jt==="missions"||Jt==="help"||Jt==="results"||Jt==="walkies"||Jt==="finds"?(Is(),!0):!1;document.addEventListener("visibilitychange",()=>{document.hidden&&window.__shibarkNativePause()});document.addEventListener("pointerdown",()=>Ce.unlock(),{capture:!0});for(let s of["touchend","click","keydown"])document.addEventListener(s,()=>Ce.unlock(),{capture:!0,passive:!0});window.addEventListener("orientationchange",()=>setTimeout(ac,250));window.__shibark={get game(){return Qt},get view(){return Me},get screen(){return Jt},input:ge,hud:Dt,save:pt,S:fe,startWalk:_r,startHoodWalk:Ga,toWalkies:nf,toFinds:ju,HOOD:Nt,toTitle:Is,toDress:Va,toPals:Ku,toMissions:Qu,toHelp:tf,toSettings:rc,showPause:vr,actions:sc};ac();Is();Wa=performance.now();requestAnimationFrame(of);})();
