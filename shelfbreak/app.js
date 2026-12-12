(()=>{var Te={yuki:{id:"yuki",name:"Yuki",num:9,role:"Fast melee",color:"#ee5f95",blurb:"Racer #9. Swings a baseball bat in quick three-hit combos (and moves up to cricket bats) and drifts through crowds.",hp:150,spd:7,dmg:15,rate:3.4,range:2.6,radius:.5,weapon:"Baseball Bat",a1:{id:"dash",name:"Drift Dash",cd:4,desc:"Drifts forward through Hollows, leaving a pink fire trail."},a2:{id:"knock",name:"Noggin Knocker",cd:7,desc:"Smacks a baseball that flies through a whole row of Hollows and leaves them seeing stars."}},mochi:{id:"mochi",name:"Mochi",role:"Ranged blaster",color:"#ff9a45",blurb:"Shiba pilot of the Biscuit. Blasts from range and opens wormholes that swallow packs whole.",hp:110,spd:6.5,dmg:11,rate:6,range:17,radius:.45,weapon:"Blaster",a1:{id:"worm",name:"Wormhole",cd:7,desc:"Blinks ahead. The wormhole left behind pulls Hollows in."},a2:{id:"barrage",name:"Treat Barrage",cd:8,desc:"A wide fan of treat bolts that punch through."}},tony:{id:"tony",name:"Tony",role:"Crowd control",color:"#2a9d8f",blurb:"Tony Steeleyes, from Robert's game of the same name. Plunger arrows pierce lines of Hollows; the bola ties up whole crowds.",hp:135,spd:6.3,dmg:21,rate:2.6,range:18,radius:.5,weapon:"Plunger Bow",a1:{id:"bola",name:"Bola",cd:6,desc:"Throws a bola that ties up every Hollow it lands among."},a2:{id:"charge",name:"Paint's Charge",cd:12,desc:"Paint the horse thunders through in a straight line."}}},Kt=["yuki","mochi","tony"],yi={battle:{words:"Hoooka Heii!",english:"Good day to die"},defeat:{words:"Tama Ooh",english:"soon is coming"}},hc={shambler:{hp:34,spd:2.3,dmg:9,r:.5,xp:4,ai:"melee",reach:1,scale:1},runner:{hp:20,spd:5.1,dmg:6,r:.42,xp:3,ai:"melee",reach:.9,scale:.88},spitter:{hp:28,spd:2.1,dmg:9,r:.5,xp:5,ai:"ranged",reach:9,scale:.98},brute:{hp:160,spd:1.8,dmg:24,r:.95,xp:18,ai:"slam",reach:3.2,scale:1.75},crawler:{hp:9,spd:4.4,dmg:4,r:.33,xp:1,ai:"melee",reach:.7,scale:.55}},qi={pass:{id:"pass",name:"Painted Pass",order:1,level:1,from:"Tony Steeleyes",blurb:"Desert dusk around a casino resort in a mountain pass. The Static has the whole valley humming gray.",foes:{shambler:{name:"Dust Drifter",look:"hat"},runner:{name:"Tumbler",look:"bandana"},spitter:{name:"Sand Spitter",look:"poncho"},brute:{name:"Mesa Lug",look:"rock"},crawler:{name:"Scuttler",look:"scorpion"}},boss:"colossus",eye:10482687,pal:{path:"#d9a066",rough:"#a8673a",cliff:"#8a4b2a",rock:"#9a5a36",accent:"#2a9d8f",water:null},sky:["#2d2f6b","#b45a7a","#ff9a5c","#ffd39a"],fog:13929066,fogNear:34,fogFar:120,sun:{color:16757370,i:2.4,dir:[-.6,.55,-.35]},hemi:[16766896,7027242,1],heroLight:16761994,zones:["The Wash","Chip Flats","Neon Row","Old Stage Road"],arena:"The Jackpot Floor"},reef:{id:"reef",name:"Tidecoil Reef",order:2,level:5,from:"Tidecoil",blurb:"Low tide over a coral reef. Pools, sandbars and sunken wrecks, all fading to gray.",foes:{shambler:{name:"Drowned Wader",look:"kelp"},runner:{name:"Eel Dart",look:"fin"},spitter:{name:"Spongeheart",look:"sponge"},brute:{name:"Coral Hulk",look:"coral"},crawler:{name:"Crab Husk",look:"crab"}},boss:"serpent",eye:9109464,pal:{path:"#e8d6a8",rough:"#c4b083",cliff:"#2f8f8a",rock:"#d36b74",accent:"#ff7f6e",water:"#1f8fa6"},sky:["#2a7bb8","#5fb7d9","#a6e3ea","#e8fbf6"],fog:8178127,fogNear:36,fogFar:130,sun:{color:16773590,i:2.6,dir:[.35,.8,-.5]},hemi:[14087935,3832426,1.15],heroLight:13172724,zones:["Sandbar","Anemone Pools","Wreck Shallows","Coil Lagoon"],arena:"The Undertow"},clay:{id:"clay",name:"Red Clay Ovals",order:3,level:9,from:"Red Clay Nights",blurb:"Night at the dirt tracks. Stadium lights, packed red clay, and a grandstand full of Hollows.",foes:{shambler:{name:"Grandstand Shuffler",look:"cap"},runner:{name:"Flagger",look:"flag"},spitter:{name:"Lug-Nut Tosser",look:"apron"},brute:{name:"Tire Hauler",look:"tires"},crawler:{name:"Tire Biter",look:"tire"}},boss:"wing",eye:16769162,pal:{path:"#b5532f",rough:"#7a3420",cliff:"#3a2a2a",rock:"#55413a",accent:"#ffd23f",water:null},sky:["#050816","#0d1530","#1c2448","#36345a"],fog:1711416,fogNear:30,fogFar:105,sun:{color:13623551,i:2.1,dir:[.4,.75,.45]},hemi:[9085183,3807760,.7],heroLight:16770744,zones:["Pit Lane","Turn Three","The Infield","Back Straight"],arena:"The Main Oval"},rift:{id:"rift",name:"The Fathom Rift",order:4,level:6,from:"Fathomlight",blurb:"A crack under the Shelf where the Static comes from. It goes down forever, and it gets meaner the deeper you go.",foes:{shambler:{name:"Deep Husk",look:"wisp"},runner:{name:"Glimmer Dart",look:"fin"},spitter:{name:"Lantern Spitter",look:"lantern"},brute:{name:"Abyss Lug",look:"coral"},crawler:{name:"Mote Crawler",look:"crab"}},boss:null,eye:11832575,pal:{path:"#2a3a63",rough:"#16203d",cliff:"#0a1026",rock:"#24345e",accent:"#5ef0ff",water:"#071433"},sky:["#01030a","#040a1c","#0a1634","#132650"],fog:528682,fogNear:22,fogFar:80,sun:{color:10139903,i:1.3,dir:[.3,.85,.3]},hemi:[4877055,525336,.55],heroLight:12577023,zones:[],arena:"Depth"}},$a=["pass","reef","clay"],ur={colossus:{id:"colossus",name:"The Jackpot Colossus",title:"Slot-machine giant of the Painted Pass",hp:1700,r:2.2,xp:400},serpent:{id:"serpent",name:"The Undertow",title:"Gray serpent of Tidecoil Reef",hp:1900,r:1.6,xp:600},wing:{id:"wing",name:"The Gray Wing",title:"Hollowed sprint car of the Red Clay Ovals",hp:2e3,r:2,xp:800}},rn=[{id:"common",name:"Common",color:"#d8d8d8",affixes:0,w:60},{id:"fine",name:"Fine",color:"#64e08a",affixes:1,w:28},{id:"rare",name:"Rare",color:"#5aaeff",affixes:2,w:10},{id:"epic",name:"Epic",color:"#c77dff",affixes:3,w:3},{id:"legend",name:"Legendary",color:"#ffa63a",affixes:3,w:.6}],Nn=["weapon","charm","gear"],Za={weapon:"Weapon",charm:"Charm",gear:"Gear"},fr={yuki:{weapon:["Baseball Bat","Slugger","Aluminum Bat"],weaponHigh:["Cricket Bat","Willow Cricket Bat","Long-Handle Cricket Bat"],charm:["Hair Ribbon","Lucky Lug Nut","Pit Pass"],gear:["Racing Boots","Driving Gloves","Race Suit"]},mochi:{weapon:["Squeak Blaster","Biscuit Cannon","Kibble Repeater"],charm:["Collar Tag","Bone Charm","Star Chart"],gear:["Flight Jacket","Goggles","Scarf"]},tony:{weapon:["Plunger Bow","Ribbon Bow","Longbow"],charm:["Lucky Chip","Silver Concho","Horseshoe"],gear:["Riding Boots","Hat Band","Ribbon Shirt"]}},Ls={dmg:{label:"damage",fmt:r=>`+${r}% damage`,base:4,per:.9,word:"Fierce"},hp:{label:"health",fmt:r=>`+${r}% health`,base:5,per:1,word:"Stout"},aspd:{label:"attack speed",fmt:r=>`+${r}% attack speed`,base:4,per:.45,word:"Swift"},crit:{label:"crit chance",fmt:r=>`+${r}% critical chance`,base:3,per:.3,word:"Lucky"},cdr:{label:"ability speed",fmt:r=>`${r}% faster abilities`,base:4,per:.4,word:"Clever"},move:{label:"run speed",fmt:r=>`+${r}% run speed`,base:3,per:.25,word:"Fleet"},regen:{label:"regen",fmt:r=>`+${r} health a second`,base:1,per:.25,word:"Mending"},find:{label:"spark find",fmt:r=>`+${r}% sparks`,base:8,per:1.2,word:"Shiny"},leech:{label:"life steal",fmt:r=>`${r}% of damage heals you`,base:1,per:.12,word:"Hungry"}},uc={weapon:"dmg",charm:"hp",gear:"move"},Ds={yuki:{weapon:{name:"The Golden Willow",power:"dash2",text:"A gold-banded cricket bat. Drift Dash holds two charges."},gear:{name:"Pole Position Boots",power:"trail",text:"Your fire trail lasts twice as long and burns hotter."},charm:{name:"Number Nine Ribbon",power:"spinheal",text:"Noggin Knocker heals you for each Hollow it hits."}},mochi:{weapon:{name:"Squeaky Singularity",power:"bigworm",text:"Wormholes pull wider and burst when they close."},gear:{name:"Bottomless Treat Bag",power:"barrage",text:"Treat Barrage fires twice as many bolts."},charm:{name:"Biscuit Star Chart",power:"homing",text:"Your blaster bolts curve toward Hollows."}},tony:{weapon:{name:"Seven-Ribbon Bola",power:"bigbola",text:"Bola ties up a much wider crowd."},gear:{name:"Paint's Blanket",power:"chargebind",text:"Paint's Charge ties up every Hollow it hits."},charm:{name:"Steel-Eye Concho",power:"split",text:"Plunger arrows split in three."}}},fc=[{id:"pow",name:"Power",text:r=>`+${r*8}% damage`,max:10},{id:"grit",name:"Grit",text:r=>`+${r*10}% health`,max:10},{id:"a1",name:"Ability 1 rank",text:r=>`+${r*12}% effect, ${Math.round(r*3)}% faster`,max:10},{id:"a2",name:"Ability 2 rank",text:r=>`+${r*12}% effect, ${Math.round(r*3)}% faster`,max:10}],dc=r=>Math.round(60*Math.pow(1.5,r)),dr=["Every game on the Shelf is a little world of its own: a desert casino, a coral reef, a red clay racetrack.","Then the Static came. It is a gray hum that drains the colour out of everything it touches and hollows out the people who live there. They become Hollows: shambling, empty, and drawn to anything still bright.","Three heroes are too bright to fade: Yuki, racer #9; Mochi, the Shiba pilot; and Tony Steeleyes. Break the Static's hold, one world at a time, and bring the colour back."];function kn(r){let t=r>>>0,e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.int=n=>Math.floor(e()*n),e.pick=n=>n[Math.floor(e()*n.length)],e.range=(n,i)=>n+e()*(i-n),e}var mf=Object.keys(Ls),gf=Date.now()%1e5;function pc(r,t=0,e=0){let n=rn.map((a,o)=>a.w*(o===0?Math.max(.15,1-t*.8):1+t*o*1.4));for(let a=0;a<e;a++)n[a]=0;let i=n.reduce((a,o)=>a+o,0),s=r()*i;for(let a=0;a<n.length;a++)if(s-=n[a],s<=0)return a;return n.length-1}function pr(r,{hero:t,slot:e,ilvl:n=1,rarity:i=0}){t=t||r.pick(Kt),e=e||r.pick(Nn);let s=uc[e],a=rn[i],o=u=>{let d=Ls[u],f=(d.base+d.per*n)*(.75+r()*.5)*(1+i*.12);return u==="regen"||u==="leech"?Math.max(1,Math.round(f*10)/10):Math.max(1,Math.round(f))},l=[{k:s,v:Math.round(o(s)*(e==="gear"?.6:1.4))}],c=mf.filter(u=>u!==s);for(let u=0;u<a.affixes;u++){let d=c.splice(r.int(c.length),1)[0];l.push({k:d,v:o(d)})}let h={id:"i"+(gf++).toString(36)+r.int(1e6).toString(36),hero:t,slot:e,ilvl:n,rarity:i,affixes:l,name:""};if(i===4){let u=Ds[t][e];h.name=u.name,h.power=u.power}else{let u=i>=2&&fr[t][e+"High"]?fr[t][e+"High"]:fr[t][e],d=i===0&&e==="weapon"?u[0]:r.pick(u),f=l.length>1?Ls[l[1].k].word:i===0?"Plain":"Sturdy";h.name=i===0?d:`${f} ${d}`}return t==="yuki"&&e==="weapon"&&(h.look=i>=2?"cricket":"bat"),h}function Us(r){let t={dmg:1.2,hp:.9,aspd:1.1,crit:1.4,cdr:1,move:1.1,regen:2.5,find:.25,leech:4},e=0;for(let n of r.affixes)e+=n.v*(t[n.k]||1);return r.power&&(e+=30),Math.round(e+r.ilvl*.5)}function Ka(r){return Ls[r.k].fmt(r.v)}var bi=r=>Math.round(80*Math.pow(r,1.55)),jn=40;function Yi(r,t){let e=Te[t],n=r.heroes[t],i=r.team.level,s={dmg:0,hp:0,aspd:0,crit:0,cdr:0,move:0,regen:0,find:0,leech:0},a=new Set;for(let c of Nn){let h=n.equip[c];if(!h)continue;let u=r.inv.find(d=>d.id===h);if(u){for(let d of u.affixes)s[d.k]+=d.v;u.power&&a.add(u.power)}}let o=n.up,l=1+(i-1)*.07;return{id:t,lvl:i,maxHp:Math.round(e.hp*l*(1+o.grit*.1)*(1+s.hp/100)),dmgK:l*(1+o.pow*.08)*(1+s.dmg/100),rateK:1+s.aspd/100,crit:Math.min(.6,.05+s.crit/100),cdrK:1/(1+s.cdr/100),a1K:1+o.a1*.12,a1cd:1-o.a1*.03,a2K:1+o.a2*.12,a2cd:1-o.a2*.03,spd:e.spd*(1+s.move/100),regen:s.regen,find:1+s.find/100,leech:s.leech/100,powers:a}}function zs(r,t){let e=r.inv.find(n=>n.id===r.heroes[t.hero].equip[t.slot]);return Us(t)-(e?Us(e):0)}var Mi=r=>Math.round((4+r.ilvl*1.5)*[1,2.5,6,14,30][r.rarity]);var Sn=Math.PI*2,mr=(r,t,e)=>Math.max(t,Math.min(e,r)),Gt=(r,t)=>Math.hypot(r,t),Fn=(r,t)=>{let e=r-t;for(;e>Math.PI;)e-=Sn;for(;e<-Math.PI;)e+=Sn;return e},Ns=Math.PI/4;function ja(r,t){let e=Math.cos(Ns),n=Math.sin(Ns);return{x:r*e+t*n,z:-r*n+t*e}}var mc={relaxed:{hp:.7,dmg:.6,luck:0},normal:{hp:1,dmg:1,luck:.05},tough:{hp:1.45,dmg:1.35,luck:.25}},Ja={crawler:.55,shambler:1,runner:1,spitter:1.6,brute:5};function xf(r,t,e){if(r.k==="c")return Gt(t-r.x,e-r.z)-r.r;let n=r.bx-r.ax,i=r.bz-r.az,s=n*n+i*i,a=mr(((t-r.ax)*n+(e-r.az)*i)/s,0,1);return Gt(t-(r.ax+n*a),e-(r.az+i*a))-r.w/2}function vf(r,t,e,n){if(r.k==="c"){let g=t-r.x,x=e-r.z,m=Gt(g,x),p=Math.max(.1,r.r-n);return m<=p?{x:t,z:e}:{x:r.x+g/m*p,z:r.z+x/m*p}}let i=r.bx-r.ax,s=r.bz-r.az,a=i*i+s*s,o=mr(((t-r.ax)*i+(e-r.az)*s)/a,0,1),l=r.ax+i*o,c=r.az+s*o,h=t-l,u=e-c,d=Gt(h,u),f=Math.max(.1,r.w/2-n);return d<=f?{x:t,z:e}:{x:l+h/d*f,z:c+u/d*f}}function _f(r,t){let e=qi[r],n=kn(t),i=[],s=[],a=-.75*Math.PI+n.range(-.4,.4),o=h=>(h.i=i.length,i.push(h),h),l=o({kind:"start",x:0,z:0,r:7.5,cleared:!0,name:"Landing"}),c=[{kind:"fight",r:11.5,n:0},{kind:"fight",r:12.5,n:1},{kind:"cache",r:5.5},{kind:"fight",r:13,n:2},{kind:"fight",r:13.5,n:3},{kind:"boss",r:17}];for(let h of c){a+=n.range(-.75,.75),a=mr(a,-1.25*Math.PI,-.25*Math.PI);let u=h.kind==="cache"?n.range(5,7):n.range(7,11),d=l.r+h.r+u,f=o({kind:h.kind,x:l.x+Math.cos(a)*d,z:l.z+Math.sin(a)*d,r:h.r,cleared:!1,name:h.kind==="boss"?e.arena:h.kind==="cache"?"Supply Cache":e.zones[h.n],n:h.n??-1,obstacles:[]});s.push({a:l.i,b:f.i,w:h.kind==="cache"||l.kind==="cache"?4.6:5.4}),l=f}for(let h of i)h.kind==="fight"&&gc(h,n,2+n.int(3));return{zones:i,links:s,seed:t}}function gc(r,t,e){for(let n=0;n<e*6&&r.obstacles.length<e;n++){let i=t()*Sn,s=t.range(r.r*.35,r.r*.72),a={x:r.x+Math.cos(i)*s,z:r.z+Math.sin(i)*s,r:t.range(.8,1.5),seed:t.int(1e6)};r.obstacles.every(o=>Gt(o.x-a.x,o.z-a.z)>o.r+a.r+3)&&r.obstacles.push(a)}}function yf(r,t){let e=kn(t+r*977),n=r%5===0,i=[{kind:"start",x:0,z:0,r:6,cleared:!0,name:"Ledge",i:0}],s=-.75*Math.PI+e.range(-.5,.5),a=n?17:14,o=6+a+7;return i.push({kind:n?"boss":"rift",x:Math.cos(s)*o,z:Math.sin(s)*o,r:a,cleared:!1,name:`Depth ${r}`,n:3,obstacles:[],i:1}),n||gc(i[1],e,3+e.int(3)),{zones:i,links:[{a:0,b:1,w:5.4}],seed:t,depth:r}}var ce=1,wi=class{constructor(t,e,n){this.save=t,this.S=e,this.opts=n,this.mode=n.mode,this.landId=n.mode==="rift"?"rift":n.land,this.land=qi[this.landId],this.depth=n.depth||0,this.seed=n.seed??(Date.now()&65535)+7,this.r=kn(this.seed*31+5),this.map=this.mode==="rift"?yf(this.depth,this.seed):_f(this.landId,this.seed),this.ch=mc[e.challenge]||mc.normal,this.t=0,this.events=[],this.foes=[],this.shots=[],this.bolts=[],this.areas=[],this.tele=[],this.drops=[],this.charges=[],this.boss=null,this.bossInfo=null,this.zone=null,this.sealed=!1,this.waves=[],this.waveT=0,this.waveN=0,this.waveTot=0,this.over=null,this.portal=null,this.stats={freed:0,sparks:0,items:[],xp:0,levels:0,time:0},this.lastCry=-99,this.shake=0,this.heroes={};for(let o of Kt){let l=Yi(t,o),c=n.carry&&n.carry[o];this.heroes[o]={id:o,x:0,z:0,face:-.75*Math.PI,vx:0,vz:0,st:l,hp:c?Math.min(l.maxHp,c.hp):l.maxHp,down:c?c.down:!1,downT:c?c.downT:0,cd1:0,cd2:0,atk:0,combo:0,comboT:0,dash:null,inv:0,swing:0,swingStep:0,cast:0,run:0,moving:0,charges:l.powers.has("dash2")?2:1,chargeT:0,aiming:!1,aimA:0,hurtT:0}}let i=t.lead&&!this.heroes[t.lead].down?t.lead:Kt.find(o=>!this.heroes[o].down)||"yuki";this.active=i,this.swapCd=0;let s=this.mode==="land"&&n.zone||0,a=this.map.zones[s];for(let o of this.map.zones)o.i<=s&&(o.cleared=!0,o.cleanse=99);this.hero.x=a.x,this.hero.z=a.z,this.firstZone=s,this.ev("start",{})}get hero(){return this.heroes[this.active]}ev(t,e){return e.type=t,this.events.push(e),e}get monLvl(){if(this.mode==="rift")return this.land.level+this.depth*.85;let t=this.zone;return this.land.level+(t?Math.max(0,t.n)*.4+(t.kind==="boss"?1.6:0):0)}hpK(){return(1+.14*(this.monLvl-1))*this.ch.hp}dmgK(){return(1+.085*(this.monLvl-1))*this.ch.dmg}shapes(t){if(t&&this.sealed&&this.zone)return[{k:"c",x:this.zone.x,z:this.zone.z,r:this.zone.r}];if(!this._shapes){let e=this.map.zones;this._shapes=e.map(n=>({k:"c",x:n.x,z:n.z,r:n.r}));for(let n of this.map.links)this._shapes.push({k:"s",ax:e[n.a].x,az:e[n.a].z,bx:e[n.b].x,bz:e[n.b].z,w:n.w})}return this._shapes}walkDist(t,e){let n=1e9;for(let i of this.shapes(!1))n=Math.min(n,xf(i,t,e));return n}constrain(t,e,n){for(let o of this.map.zones)if(!(!o.obstacles||Math.abs(o.x-t.x)>o.r+3||Math.abs(o.z-t.z)>o.r+3))for(let l of o.obstacles){let c=t.x-l.x,h=t.z-l.z,u=Gt(c,h),d=l.r+e;u<d&&u>1e-4&&(t.x=l.x+c/u*d,t.z=l.z+h/u*d)}let i=this.shapes(n),s=null,a=1e9;for(let o of i){let l=vf(o,t.x,t.z,e),c=Gt(l.x-t.x,l.z-t.z);if(c<1e-6)return;c<a&&(a=c,s=l)}s&&(t.x=s.x,t.z=s.z)}blockedAt(t,e){for(let n of this.map.zones)if(n.obstacles){for(let i of n.obstacles)if(Gt(t-i.x,e-i.z)<i.r)return!0}return this.walkDist(t,e)>1.2}step(t,e){if(this.over){this.updateFx(t);return}this.t+=t,this.stats.time+=t,this.shake=Math.max(0,this.shake-t*2.5),this.updateHeroes(t,e),this.updateZones(t),this.updateFoes(t),this.boss&&this.updateBoss(t),this.updateBolts(t),this.updateShots(t),this.updateAreas(t),this.updateTele(t),this.updateCharges(t),this.updateDrops(t),this.updateFx(t)}updateFx(t){}updateHeroes(t,e){this.swapCd=Math.max(0,this.swapCd-t);for(let f of Kt){let g=this.heroes[f];f!==this.active&&(g.down?(g.downT-=t,g.downT<=0&&(g.down=!1,g.hp=g.st.maxHp*.4,this.ev("revive",{hero:f}))):g.hp=Math.min(g.st.maxHp,g.hp+g.st.maxHp*.02*t),g.cd1=Math.max(0,g.cd1-t),g.cd2=Math.max(0,g.cd2-t))}e.swap&&e.swap!==this.active&&this.swapTo(e.swap,!1);let n=this.hero,i=Te[n.id],s=n.st;if(n.cd1=Math.max(0,n.cd1-t),n.cd2=Math.max(0,n.cd2-t),n.atk=Math.max(0,n.atk-t),n.inv=Math.max(0,n.inv-t),n.swing=Math.max(0,n.swing-t),n.cast=Math.max(0,n.cast-t),n.hurtT=Math.max(0,n.hurtT-t),n.comboT-=t,n.comboT<=0&&(n.combo=0),s.powers.has("dash2")&&n.charges<2&&(n.chargeT-=t,n.chargeT<=0&&(n.charges++,n.chargeT=i.a1.cd*s.a1cd*s.cdrK)),s.regen&&(n.hp=Math.min(s.maxHp,n.hp+s.regen*t)),n.dash){let f=n.dash;f.t+=t;let g=f.speed*t;if(n.x+=f.dx*g,n.z+=f.dz*g,this.constrain(n,i.radius,!0),f.trailT-=t,f.trailT<=0){f.trailT=.045;let x=s.powers.has("trail");this.areas.push({id:ce++,kind:"trail",x:n.x,z:n.z,r:1.15,life:x?4.4:2.2,t:0,dps:15*s.dmgK*s.a1K*(x?1.6:1)})}for(let x of this.foes)!f.hit.has(x.id)&&this.targetable(x)&&Gt(x.x-n.x,x.z-n.z)<x.r+1.3&&(f.hit.add(x.id),this.hitFoe(x,30*s.dmgK*s.a1K,{kx:f.dx,kz:f.dz,kb:5,src:"dash"}));f.t>=f.dur&&(n.dash=null),n.face=Math.atan2(f.dz,f.dx),n.moving=1,n.run+=t*14,this.pickupNear(n);return}let a=e.move.x,o=e.move.z,l=Gt(a,o);l>1&&(a/=l,o/=l);let c=n.swing>0&&n.id==="yuki"?.55:n.cast>0?.6:1,h=s.spd*c;n.vx+=(a*h-n.vx)*Math.min(1,t*14),n.vz+=(o*h-n.vz)*Math.min(1,t*14),n.x+=n.vx*t,n.z+=n.vz*t,this.constrain(n,i.radius,!0),n.moving=Gt(n.vx,n.vz)/i.spd,n.run+=t*Gt(n.vx,n.vz)*1.6;let u=e.aim;if(u){let f=Math.atan2(u.z,u.x),g={off:0,light:.22,strong:.42}[this.S.aimAssist]??.22;if(g>0){let x=null,m=1e9;for(let p of this.foes){if(!this.targetable(p))continue;let b=p.x-n.x,v=p.z-n.z,S=Gt(b,v);if(S>(i.range>5?i.range+2:6))continue;let M=Math.abs(Fn(Math.atan2(v,b),f));M<g&&S+M*10<m&&(m=S+M*10,x=p)}x&&(f=Math.atan2(x.z-n.z,x.x-n.x))}u={x:Math.cos(f),z:Math.sin(f)}}else if(e.fire||this.S.autoAttack&&this.sealed){let f=this.nearestFoe(n.x,n.z,i.range>5?i.range:5);if(f?u={x:f.x-n.x,z:f.z-n.z}:e.fire&&n.id!=="yuki"&&(u=null),u){let g=Gt(u.x,u.z)||1;u.x/=g,u.z/=g}else e.fire&&n.id==="yuki"&&(u={x:Math.cos(n.face),z:Math.sin(n.face)})}n.aiming=!!u,u?(n.aimA=Math.atan2(u.z,u.x),n.face=n.aimA):l>.1&&(n.face=Math.atan2(o,a)),u&&n.atk<=0&&this.primary(n,u);let d=u||(l>.1?{x:a/l,z:o/l}:{x:Math.cos(n.face),z:Math.sin(n.face)});e.a1&&this.ability1(n,d,!!u),e.a2&&this.ability2(n,d,!!u),this.pickupNear(n)}swapTo(t,e){let n=this.heroes[t],i=this.hero;if(!n||n.down||t===this.active||!e&&this.swapCd>0)return!1;if(n.x=i.x,n.z=i.z,n.face=i.face,n.vx=i.vx,n.vz=i.vz,n.dash=null,this.active=t,this.save.lead=t,this.swapCd=1.2,n.inv=Math.max(n.inv,.5),!e){for(let s of this.foes)if(this.targetable(s)&&Gt(s.x-n.x,s.z-n.z)<3.2+s.r){let a=s.x-n.x,o=s.z-n.z,l=Gt(a,o)||1;this.hitFoe(s,18*n.st.dmgK,{kx:a/l,kz:o/l,kb:4,src:"tag"})}}return this.ev("swap",{hero:t,x:n.x,z:n.z,forced:e}),t==="tony"&&this.zone&&this.zone.kind==="boss"&&this.sealed&&this.cry(),!0}cry(){this.t-this.lastCry<9||(this.lastCry=this.t,this.ev("cry",{words:yi.battle.words,english:yi.battle.english}))}primary(t,e){let n=Te[t.id],i=t.st,s=()=>this.r()<i.crit;if(t.id==="yuki"){let a=t.combo%3,o=a===2?3.1:n.range,l=a===2?2.6:2.1,c=Math.atan2(e.z,e.x),h=0;for(let u of this.foes){if(!this.targetable(u))continue;let d=u.x-t.x,f=u.z-t.z,g=Gt(d,f);g>o+u.r||g>u.r+.6&&Math.abs(Fn(Math.atan2(f,d),c))>l/2||(this.hitFoe(u,n.dmg*i.dmgK*(a===2?1.7:1),{kx:d/(g||1),kz:f/(g||1),kb:a===2?4.5:1.6,crit:s(),src:"melee"}),h++)}t.combo++,t.comboT=.9,t.swing=.24,t.swingStep=a,t.atk=1/(n.rate*i.rateK)*(a===2?1.55:1),this.ev("swing",{hero:"yuki",step:a,a:c,hits:h,x:t.x,z:t.z}),t.x+=e.x*.35,t.z+=e.z*.35,this.constrain(t,n.radius,!0)}else if(t.id==="mochi"){let a=(this.r()-.5)*.05,o=Math.atan2(e.z,e.x)+a,l=t.x+Math.cos(o)*.7,c=t.z+Math.sin(o)*.7;this.bolts.push({id:ce++,kind:"bolt",x:l,z:c,y:1,vx:Math.cos(o)*26,vz:Math.sin(o)*26,life:n.range/26,r:.32,dmg:n.dmg*i.dmgK,pierce:0,hit:new Set,crit:s(),homing:i.powers.has("homing")}),t.atk=1/(n.rate*i.rateK),t.cast=.1,this.ev("shoot",{hero:"mochi",x:l,z:c,a:o})}else{let a=Math.atan2(e.z,e.x),o=i.powers.has("split")?3:1;for(let l=0;l<o;l++){let c=a+(l-(o-1)/2)*.2;this.bolts.push({id:ce++,kind:"arrow",x:t.x+Math.cos(c)*.8,z:t.z+Math.sin(c)*.8,y:1.2,vx:Math.cos(c)*24,vz:Math.sin(c)*24,life:n.range/24,r:.38,dmg:n.dmg*i.dmgK*(l===(o-1)/2?1:.6),pierce:2,hit:new Set,crit:s()})}t.atk=1/(n.rate*i.rateK),t.cast=.2,this.ev("shoot",{hero:"tony",x:t.x,z:t.z,a})}}ability1(t,e,n){let i=Te[t.id],s=t.st,a=i.a1.cd*s.a1cd*s.cdrK;if(t.id==="yuki"){if(s.powers.has("dash2")){if(t.charges<=0)return;t.charges--,t.chargeT<=0&&(t.chargeT=a),t.cd1=t.charges>0?.35:t.chargeT}else{if(t.cd1>0)return;t.cd1=a}t.dash={dx:e.x,dz:e.z,t:0,dur:.24,speed:32,trailT:0,hit:new Set},t.inv=Math.max(t.inv,.34),t.combo=2,t.comboT=.6,this.ev("dash",{hero:"yuki",x:t.x,z:t.z,a:Math.atan2(e.z,e.x)});return}if(!(t.cd1>0))if(t.cd1=a,t.id==="mochi"){let o=s.powers.has("bigworm"),l=t.x,c=t.z;t.x+=e.x*7.5,t.z+=e.z*7.5,this.constrain(t,i.radius,!0),t.inv=Math.max(t.inv,.25),this.areas.push({id:ce++,kind:"worm",x:l,z:c,r:o?8:5,life:2.8,t:0,dps:13*s.dmgK*s.a1K,pull:o?9:7,burst:o?70*s.dmgK*s.a1K:0}),this.ev("worm",{hero:"mochi",x:l,z:c,tx:t.x,tz:t.z})}else{let o,l;if(n)o=t.x+e.x*8,l=t.z+e.z*8;else{let h=this.nearestFoe(t.x,t.z,12);h?(o=h.x,l=h.z):(o=t.x+e.x*6,l=t.z+e.z*6)}let c=s.powers.has("bigbola");this.bolts.push({id:ce++,kind:"bola",x:t.x,z:t.z,y:1.4,sx:t.x,sz:t.z,tx:o,tz:l,t:0,dur:.42,life:1,r:0,dmg:22*s.dmgK*s.a1K,rad:c?5.4:3.5,hit:new Set,pierce:99}),t.cast=.3,t.face=Math.atan2(l-t.z,o-t.x),this.ev("throw",{hero:"tony",x:t.x,z:t.z})}}ability2(t,e,n){let i=Te[t.id],s=t.st;if(!(t.cd2>0))if(t.cd2=i.a2.cd*s.a2cd*s.cdrK,t.id==="yuki"){let a=Math.atan2(e.z,e.x);if(!n){let o=this.nearestFoe(t.x,t.z,16);o&&(a=Math.atan2(o.z-t.z,o.x-t.x))}for(let o of this.foes){if(!this.targetable(o))continue;let l=o.x-t.x,c=o.z-t.z,h=Gt(l,c);h<2.8+o.r&&Math.abs(Fn(Math.atan2(c,l),a))<1.3&&this.hitFoe(o,20*s.dmgK*s.a2K,{kx:l/(h||1),kz:c/(h||1),kb:6,src:"knock"})}this.bolts.push({id:ce++,kind:"ball",x:t.x+Math.cos(a)*.9,z:t.z+Math.sin(a)*.9,y:1.1,vx:Math.cos(a)*30,vz:Math.sin(a)*30,life:17/30,r:.7,dmg:52*s.dmgK*s.a2K,pierce:99,hit:new Set,crit:this.r()<s.crit+.1,heal:s.powers.has("spinheal")?s.maxHp*.03:0}),t.swing=.24,t.swingStep=2,t.face=a,t.inv=Math.max(t.inv,.15),this.ev("knock",{hero:"yuki",x:t.x,z:t.z,a})}else if(t.id==="mochi"){let a=s.powers.has("barrage")?28:14,o=Math.atan2(e.z,e.x);for(let l=0;l<a;l++){let c=o+(l/(a-1)-.5)*1.25;this.bolts.push({id:ce++,kind:"treat",x:t.x+Math.cos(c)*.6,z:t.z+Math.sin(c)*.6,y:1,vx:Math.cos(c)*23,vz:Math.sin(c)*23,life:.75,r:.4,dmg:17*s.dmgK*s.a2K,pierce:1,hit:new Set,crit:this.r()<s.crit})}t.cast=.35,t.face=o,this.ev("barrage",{hero:"mochi",x:t.x,z:t.z})}else{let a=Math.atan2(e.z,e.x),o=t.x-Math.cos(a)*5,l=t.z-Math.sin(a)*5;this.charges.push({id:ce++,x:o,z:l,dx:Math.cos(a),dz:Math.sin(a),t:0,dist:0,max:24,speed:30,w:2.8,dmg:62*s.dmgK*s.a2K,bind:s.powers.has("chargebind"),hit:new Set}),t.cast=.4,t.face=a,this.ev("charge",{hero:"tony",x:o,z:l,a}),this.cry()}}heal(t,e){if(e<=0||t.down)return;let n=t.hp;t.hp=Math.min(t.st.maxHp,t.hp+e),t.hp-n>2&&this.ev("heal",{v:t.hp-n,x:t.x,z:t.z})}hurtHero(t,e){let n=this.hero;if(!(n.inv>0||n.down||this.over)&&(t*=this.dmgK(),n.hp-=t,n.hurtT=.25,this.ev("hurt",{v:t,x:n.x,z:n.z,src:e}),this.shake=Math.min(1,this.shake+.25),n.hp<=0)){n.hp=0,n.down=!0,n.downT=20,n.dash=null,this.ev("down",{hero:n.id,x:n.x,z:n.z});let i=Kt.map((s,a)=>Kt[(Kt.indexOf(n.id)+1+a)%3]).find(s=>!this.heroes[s].down);i?(this.swapTo(i,!0),this.hero.inv=1.5):this.lose()}}lose(){this.over="lose",this.save.stats.deaths++,this.ev("lose",{tony:yi.defeat})}targetable(t){return t.state!=="dead"&&t.state!=="rise"&&!t.hidden}nearestFoe(t,e,n){let i=null,s=n;for(let a of this.foes){if(!this.targetable(a))continue;let o=Gt(a.x-t,a.z-e)-a.r;o<s&&(s=o,i=a)}return i}spawnFoe(t,e,n,i){let s=hc[t],a=this.land.foes[t],o=s.hp*this.hpK()*(i?3.6:1),l={id:ce++,type:t,look:a.look,name:(i?"Charged ":"")+a.name,x:e,z:n,vx:0,vz:0,kx:0,kz:0,hp:o,maxHp:o,dmg:s.dmg*(i?1.4:1),spd:s.spd*(i?1.15:1)*(.9+this.r()*.2),r:s.r*(i?1.2:1),ai:s.ai,reach:s.reach,xp:s.xp*(i?5:1),elite:!!i,scale:s.scale*(i?1.2:1),state:"rise",t:.9,face:Math.atan2(this.hero.z-n,this.hero.x-e),bound:0,slow:0,flash:0,phase:this.r()*Sn,atkCd:this.r()*1.5,deadT:0,lunge:0};return this.foes.push(l),this.ev("rise",{x:e,z:n,elite:!!i,type:t}),l}hitFoe(t,e,n={}){if(t.state==="dead"||t.hidden)return;t.isBoss&&t.armor&&(e*=t.armor);let i=this.hero,s=!!n.crit;if(s&&(e*=1.8),e=Math.max(1,e),t.hp-=e,t.flash=.12,n.kb&&!t.isBoss){let a=n.kb*(t.type==="brute"?.3:t.elite?.5:1);t.kx+=n.kx*a,t.kz+=n.kz*a}i.st.leech>0&&(i.hp=Math.min(i.st.maxHp,i.hp+e*i.st.leech)),this.S.numbers!==!1&&this.ev("num",{v:e,x:t.x,z:t.z,y:t.isBoss?4:1.6*t.scale+.4,crit:s,src:n.src}),this.ev("hit",{x:t.x,z:t.z,src:n.src,boss:!!t.isBoss,crit:s}),t.hp<=0&&this.killFoe(t)}killFoe(t){if(t.hp=0,t.state="dead",t.deadT=0,t.isBoss){this.bossDown(t);return}this.stats.freed++,this.save.stats.freed++,this.ev("free",{x:t.x,z:t.z,type:t.type,elite:t.elite}),this.gainXp(t.xp*(1+this.monLvl*.25));let e=this.hero.st,n=this.r,i=t.elite?6:t.type==="brute"?3:n()<.7?1:0;for(let a=0;a<i;a++)this.dropSpark(t.x,t.z,Math.max(1,Math.round((1+this.monLvl*.35)*e.find*(.7+n()*.6))));n()<(t.elite?.6:.06)&&this.placeDrop({id:ce++,kind:"heal",x:t.x+n.range(-.6,.6),z:t.z+n.range(-.6,.6),t:0,y:0});let s=t.elite?1:t.type==="brute"?.22:t.type==="crawler"?.008:.035;n()<s&&this.dropItem(t.x,t.z,t.elite?.4:.05,t.elite?1:0)}dropSpark(t,e,n){let i=this.r()*Sn,s=1.5+this.r()*2.5;this.drops.push({id:ce++,kind:"spark",x:t,z:e,y:.6,vx:Math.cos(i)*s,vz:Math.sin(i)*s,vy:4+this.r()*2,v:n,t:0})}dropItem(t,e,n,i,s){let a=this.r,o=pc(a,n+this.ch.luck,i),l=Math.max(1,Math.round(this.monLvl)),c=s||(a()<.45?this.active:a.pick(Kt)),h=pr(a,{hero:c,ilvl:l,rarity:o}),u=a()*Sn,d=1+a()*1.5;this.placeDrop({id:ce++,kind:"item",item:h,x:t+Math.cos(u)*d,z:e+Math.sin(u)*d,y:0,t:0}),this.ev("dropItem",{x:t,z:e,rarity:o})}gainXp(t){let e=this.save.team;if(!(e.level>=jn))for(e.xp+=Math.round(t),this.stats.xp+=Math.round(t);e.level<jn&&e.xp>=bi(e.level);){e.xp-=bi(e.level),e.level++,this.stats.levels++;for(let n of Kt){let i=this.heroes[n],s=i.hp/i.st.maxHp;i.st=Yi(this.save,n),i.down||(i.hp=Math.min(i.st.maxHp,i.st.maxHp*s+i.st.maxHp*.3))}this.ev("level",{level:e.level})}}refreshStats(){for(let t of Kt){let e=this.heroes[t],n=e.hp/e.st.maxHp;e.st=Yi(this.save,t),e.hp=e.st.maxHp*n}}updateFoes(t){let e=this.hero,n=this.foes;for(let i of n){if(i.flash=Math.max(0,i.flash-t),i.state==="dead"){i.deadT+=t;continue}if(i.isBoss)continue;if(i.phase+=t*i.spd*2.2,i.state==="rise"){i.t-=t,i.t<=0&&(i.state="walk");continue}if(i.kx||i.kz){i.x+=i.kx*t*6,i.z+=i.kz*t*6;let d=Math.pow(.002,t);i.kx*=d,i.kz*=d,Math.abs(i.kx)+Math.abs(i.kz)<.05&&(i.kx=0,i.kz=0)}if(i.bound>0){i.bound-=t,this.constrain(i,i.r,!0);continue}i.slow=Math.max(0,i.slow-t),i.atkCd-=t;let s=e.x-i.x,a=e.z-i.z,o=Gt(s,a)||.001,l=Math.atan2(a,s);if(i.state==="wind"){if(i.t-=t,i.t<=0)if(i.ai==="melee")o<i.r+.5+i.reach+.45&&!e.down&&this.hurtHero(i.dmg,i.type),i.lunge=.2,i.state="recover",i.t=.55;else if(i.ai==="ranged"){let d=i.face;this.shots.push({id:ce++,kind:"glob",x:i.x+Math.cos(d)*.6,z:i.z+Math.sin(d)*.6,y:1.2,vx:Math.cos(d)*10,vz:Math.sin(d)*10,life:1.6,r:.42,dmg:i.dmg}),this.ev("spit",{x:i.x,z:i.z}),i.state="recover",i.t=.5,i.atkCd=1.8+this.r()*1.2}else i.state="recover",i.t=.9;continue}i.state==="recover"&&(i.t-=t,i.t<=0&&(i.state="walk"),i.lunge=Math.max(0,i.lunge-t));let c=0,h=0,u=i.spd*(i.slow>0?.55:1);if(e.down&&(u=0),i.ai==="ranged"){if(o>8+1.5)c=s/o,h=a/o;else if(o<6)c=-s/o,h=-a/o;else{let f=i.id%2?1:-1;c=-a/o*f*.6,h=s/o*f*.6}i.state==="walk"&&i.atkCd<=0&&o<i.reach+4&&(i.state="wind",i.t=.6,i.face=l,this.ev("wind",{x:i.x,z:i.z,kind:"spit"}))}else if(i.ai==="slam"){if(o>2.6&&(c=s/o,h=a/o),i.state==="walk"&&o<3.4&&i.atkCd<=0){i.state="wind",i.t=1.05,i.face=l,i.atkCd=3.2;let d=i.x+Math.cos(l)*1.6,f=i.z+Math.sin(l)*1.6;this.tele.push({id:ce++,kind:"circle",x:d,z:f,r:3,t:0,dur:1.05,dmg:i.dmg,owner:i.id,src:"slam"})}}else{let d=i.r+.5+i.reach;o>d*.85&&(c=s/o,h=a/o),i.state==="walk"&&o<d&&i.atkCd<=0&&(i.state="wind",i.t=i.type==="crawler"?.32:.48,i.face=l,i.atkCd=1+this.r()*.6,this.ev("wind",{x:i.x,z:i.z,kind:"claw"}))}i.state==="recover"&&(u*=.3),i.vx+=(c*u-i.vx)*Math.min(1,t*6),i.vz+=(h*u-i.vz)*Math.min(1,t*6),i.x+=i.vx*t,i.z+=i.vz*t,Gt(i.vx,i.vz)>.3?i.face+=Fn(Math.atan2(i.vz,i.vx),i.face)*Math.min(1,t*8):i.state==="walk"&&(i.face+=Fn(l,i.face)*Math.min(1,t*6))}for(let i=0;i<n.length;i++){let s=n[i];if(!(s.state==="dead"||s.hidden)){for(let a=i+1;a<n.length;a++){let o=n[a];if(o.state==="dead"||o.hidden)continue;let l=o.x-s.x,c=o.z-s.z,h=s.r+o.r;if(Math.abs(l)>h||Math.abs(c)>h)continue;let u=Gt(l,c);if(u<h&&u>1e-4){let d=(h-u)/u*.5,f=s.isBoss?0:o.isBoss?1:.5,g=1-f;s.isBoss||(s.x-=l*d*f*2,s.z-=c*d*f*2),o.isBoss||(o.x+=l*d*g*2,o.z+=c*d*g*2)}}if(!s.isBoss){let a=s.x-e.x,o=s.z-e.z,l=s.r+Te[e.id].radius,c=Gt(a,o);c<l&&c>1e-4&&(s.x=e.x+a/c*l,s.z=e.z+o/c*l),this.constrain(s,s.r,!0)}}}n.some(i=>i.state==="dead"&&i.deadT>1.4)&&(this.foes=n.filter(i=>!(i.state==="dead"&&i.deadT>1.4)))}updateZones(t){let e=this.hero;for(let s of this.map.zones)s.cleared&&s.cleanse<99&&(s.cleanse=(s.cleanse||0)+t);if(this.portal&&(this.portal.t+=t,this.portal.t>1.2&&Gt(e.x-this.portal.x,e.z-this.portal.z)<1.6&&(this.over="descend",this.ev("descend",{}))),!this.sealed){for(let s of this.map.zones){if(s.cleared||s.kind==="start")continue;let a=Gt(e.x-s.x,e.z-s.z);if(s.kind==="cache"){a<2.2&&this.openCache(s);continue}if(a<s.r-2.2){this.beginZone(s);break}}return}let n=this.foes.filter(s=>s.state!=="dead"&&!s.isBoss).length;this.waveT+=t,this.waves.length&&(n<=(this.zone.kind==="boss"?4:2)||this.waveT>16)&&this.waveT>1&&this.nextWave();let i=this.boss&&this.boss.state!=="dead";!this.waves.length&&n===0&&!i&&this.waveT>.6&&this.clearZone()}beginZone(t){this.zone=t,this.sealed=!0,this.waveT=0,this.waves=this.planWaves(t),this.waveTot=this.waves.length,this.waveN=0,this.ev("zone",{name:t.name,kind:t.kind,x:t.x,z:t.z,r:t.r}),t.kind==="boss"?this.spawnBoss(t):this.nextWave()}planWaves(t){let e=this.r,n=this.mode==="rift";if(t.kind==="boss")return n?[]:[];let i=n?Math.min(6,2+Math.floor(this.depth/3)):[2,3,3,4][t.n]??3,s=n?["crawler","shambler","runner","spitter","brute"]:[["crawler","shambler","runner"],["crawler","shambler","runner","spitter"],["crawler","shambler","runner","spitter","brute"],["crawler","shambler","runner","spitter","brute"]][t.n],a=[];for(let o=0;o<i;o++){let l=(n?9+this.depth*1.6:8+t.n*3.5)+o*2.5;l*=this.S.challenge==="relaxed"?.8:this.S.challenge==="tough"?1.2:1;let c=[],h=n?this.depth>=3&&o===i-1?1+Math.floor(this.depth/8):0:t.n>=2&&o===i-1?t.n-1:0;for(let d=0;d<h;d++){let f=e.pick(["shambler","runner","spitter","brute"]);c.push({t:f,elite:!0}),l-=Ja[f]*3}let u=0;for(;l>.5&&u++<80;){let d=e.pick(s);if(!(d==="brute"&&(l<6||c.filter(f=>f.t==="brute").length>=2)))if(d==="crawler"){for(let f=0;f<4;f++)c.push({t:d,pack:!0});l-=Ja.crawler*4}else c.push({t:d}),l-=Ja[d]}a.push(c)}return a}nextWave(){let t=this.zone,e=this.waves.shift(),n=this.hero,i=this.r;this.waveN++,this.waveT=0,this.ev("wave",{n:this.waveN,of:this.waveTot});let s=null;for(let a of e){let o,l,c=!1;a.pack&&s&&i()<.8&&(o=s.x+i.range(-1.2,1.2),l=s.z+i.range(-1.2,1.2),c=!0);for(let u=0;u<20&&!c;u++){let d=i()*Sn,f=i.range(t.r*.45,t.r-1.2);o=t.x+Math.cos(d)*f,l=t.z+Math.sin(d)*f,c=Gt(o-n.x,l-n.z)>6&&!this.blockedAt(o,l)}a.pack&&(s={x:o,z:l});let h=this.spawnFoe(a.t,o,l,a.elite);h.t+=i()*.5,this.constrain(h,h.r,!0)}}clearZone(){let t=this.zone;t.cleared=!0,t.cleanse=0,this.sealed=!1,this.zone=null;for(let e of Kt){let n=this.heroes[e];n.down&&(n.down=!1,n.hp=n.st.maxHp*.5,this.ev("revive",{hero:e}))}this.ev("clear",{name:t.name,x:t.x,z:t.z,kind:t.kind});for(let e=0;e<5;e++)this.dropSpark(t.x,t.z,Math.round(2+this.monLvl));if(this.mode==="rift"){this.portal={x:t.x,z:t.z,t:0};let e=this.save.rift;e.best=Math.max(e.best,this.depth),this.depth%5===0&&(e.checkpoint=Math.max(e.checkpoint,this.depth+1)),this.ev("portal",{x:t.x,z:t.z})}else if(t.kind==="boss"){this.over="win";let e=this.save.lands[this.landId];e.cleared=!0,this.save.run=null,this.ev("win",{})}else this.save.run={land:this.landId,zone:t.i,seed:this.seed};this.ev("autosave",{})}openCache(t){t.cleared=!0,t.cleanse=0,this.ev("cache",{x:t.x,z:t.z}),this.dropItem(t.x,t.z,.3,1),this.dropItem(t.x,t.z,.15,0),this.r()<.5&&this.dropItem(t.x,t.z,.15,0);for(let e=0;e<6;e++)this.dropSpark(t.x,t.z,Math.round(3+this.monLvl));this.drops.push({id:ce++,kind:"heal",x:t.x+1,z:t.z,t:0,y:0})}spawnBoss(t){let e=this.mode==="rift"?["colossus","serpent","wing"][(Math.floor(this.depth/5)-1)%3]:this.land.boss,n=ur[e],i=this.mode==="rift",s=n.hp*this.hpK()*(i?.75:1),a=Math.atan2(t.z-this.hero.z,t.x-this.hero.x),o={id:ce++,isBoss:!0,boss:e,name:(i?"Echo of ":"")+n.name,title:n.title,x:t.x+Math.cos(a)*4,z:t.z+Math.sin(a)*4,vx:0,vz:0,hp:s,maxHp:s,r:n.r,scale:1,state:"intro",t:2.2,face:a+Math.PI,phase:0,flash:0,dmg:1,pat:0,patT:0,sub:0,armor:1,enraged:!1,look:e,type:"boss",hidden:!1,lapA:0,bound:0};this.boss=o,this.foes.push(o),this.ev("boss",{name:o.name,title:o.title,id:e}),this.active==="tony"&&this.cry()}bossDown(t){this.save.stats.bosses++,this.ev("bossDown",{x:t.x,z:t.z,name:t.name}),this.gainXp(ur[t.boss].xp*(1+this.monLvl*.2)),this.shake=1;let e=this.mode==="rift"?"rift"+this.depth:this.landId,n=!this.save.firstLegend[e];n&&(this.save.firstLegend[e]=!0);let i=this.mode==="rift"?2:3;for(let s=0;s<i;s++)this.dropItem(t.x,t.z,.9,2);n&&this.mode==="land"&&this.dropItem(t.x,t.z,1,4,this.r.pick(Kt));for(let s=0;s<16;s++)this.dropSpark(t.x,t.z,Math.round(4+this.monLvl*1.5));this.placeDrop({id:ce++,kind:"heal",x:t.x,z:t.z+1.5,t:0,y:0});for(let s of this.foes)s!==t&&s.state!=="dead"&&(s.hp=0,s.state="dead",s.deadT=0,this.ev("free",{x:s.x,z:s.z,type:s.type}));this.boss=null}updateBoss(t){let e=this.boss,n=this.hero,i=this.zone;if(!e||e.state==="dead"||!i)return;e.flash=Math.max(0,e.flash-t),e.phase+=t;let s=n.x-e.x,a=n.z-e.z,o=Gt(s,a)||.01,l=Math.atan2(a,s);if(!e.enraged&&e.hp<e.maxHp*.5&&(e.enraged=!0,this.ev("enrage",{name:e.name})),e.state==="intro"){e.t-=t,e.face+=Fn(l,e.face)*Math.min(1,t*3),e.t<=0&&(e.state="idle",e.t=.8);return}if(e.boss==="colossus"?this.colossus(e,t,o,l,i):e.boss==="serpent"?this.serpent(e,t,o,l,i):this.wing(e,t,o,l,i),!e.hidden&&e.boss!=="wing"){let c=e.r+.5;o<c&&(n.x=e.x+s/o*c,n.z=e.z+a/o*c,this.constrain(n,.5,!0))}}fan(t,e,n,i,s,a,o){for(let l=0;l<e;l++){let c=o+(e===1?0:(l/(e-1)-.5)*n);this.shots.push({id:ce++,kind:s,x:t.x+Math.cos(c)*(t.r+.3),z:t.z+Math.sin(c)*(t.r+.3),y:s==="coin"?2.2:1.4,vx:Math.cos(c)*i,vz:Math.sin(c)*i,life:3.2,r:.45,dmg:a})}}summon(t,e,n){for(let i=0;i<e;i++){let s=this.r()*Sn,a=this.r.range(n.r*.4,n.r*.85),o=this.spawnFoe(t,n.x+Math.cos(s)*a,n.z+Math.sin(s)*a,!1);this.constrain(o,o.r,!0)}}colossus(t,e,n,i,s){let a=this.hero;if(t.face+=Fn(i,t.face)*Math.min(1,e*1.6),t.state==="idle"){if(n>7?(t.x+=Math.cos(i)*1.3*e,t.z+=Math.sin(i)*1.3*e,this.constrain(t,t.r,!0),t.walk=1):t.walk=0,t.t-=e,t.t<=0){let o=t.enraged?["coins","reels","jackpot","stomp","coins","reels"]:["coins","reels","coins","stomp"];t.state=o[t.pat++%o.length],t.patT=0,t.sub=0,t.state==="jackpot"&&!t.jackpotDone&&(t.jackpotDone=0),this.ev("bossCast",{id:"colossus",move:t.state})}return}if(t.patT+=e,t.walk=0,t.state==="coins")t.patT>.5+t.sub*.42&&t.sub<3&&(t.sub++,this.fan(t,t.enraged?11:9,1.4,10,"coin",10,i+(t.sub%2?.08:-.08)),this.ev("coins",{})),t.patT>2&&(t.state="idle",t.t=t.enraged?.9:1.4);else if(t.state==="reels"){if(t.sub===0){t.sub=1;let o=[{x:a.x,z:a.z}];for(let l=0;l<(t.enraged?4:2);l++){let c=this.r()*Sn,h=2.5+this.r()*4;o.push({x:a.x+Math.cos(c)*h,z:a.z+Math.sin(c)*h})}for(let l of o)this.tele.push({id:ce++,kind:"circle",x:l.x,z:l.z,r:2.6,t:0,dur:1.15,dmg:30,src:"reel",drop:"reel"})}t.patT>1.6&&(t.state="idle",t.t=t.enraged?.8:1.2)}else if(t.state==="stomp")t.sub===0&&(t.sub=1,this.tele.push({id:ce++,kind:"circle",x:t.x,z:t.z,r:6,t:0,dur:1.3,dmg:32,src:"stomp"})),t.patT>1.8&&(t.state="idle",t.t=1);else if(t.state==="jackpot"){if(t.sub===0&&(t.sub=1,this.summon("runner",5,s),this.ev("jackpot",{})),t.spin=(t.spin||0)+e*2.2,Math.floor(t.patT*9)!==Math.floor((t.patT-e)*9))for(let o=0;o<3;o++)this.fan(t,1,0,8,"coin",9,t.spin+o*Sn/3);t.patT>3.2&&(t.state="idle",t.t=1.2)}}serpent(t,e,n,i,s){let a=this.hero;if(t.face+=Fn(i,t.face)*Math.min(1,e*3),t.state==="idle"){t.state="dive",t.t=.8,t.hidden=!1,this.ev("bossCast",{id:"serpent",move:"dive"});return}if(t.state==="dive"){t.t-=e,t.t<=0&&(t.hidden=!0,t.state="under",t.t=.9+this.r()*.6);return}if(t.state==="under"){if(t.x+=Math.cos(i)*9*e,t.z+=Math.sin(i)*9*e,this.constrain(t,1,!0),t.t-=e,t.t<=0){let o=a.x+a.vx*.35,l=a.z+a.vz*.35;t.tx=o,t.tz=l,t.state="mark",t.t=1.25,this.tele.push({id:ce++,kind:"circle",x:o,z:l,r:3.4,t:0,dur:1.25,dmg:30,src:"surface"})}return}if(t.state==="mark"){t.t-=e,t.x+=(t.tx-t.x)*Math.min(1,e*4),t.z+=(t.tz-t.z)*Math.min(1,e*4),t.t<=0&&(t.x=t.tx,t.z=t.tz,this.constrain(t,1.6,!0),t.hidden=!1,t.state="up",t.patT=0,t.sub=0,this.ev("surface",{x:t.x,z:t.z}),this.shake=Math.min(1,this.shake+.5));return}if(t.state==="up"){t.patT+=e;let o=t.enraged?3.6:4.4;t.patT>.7+t.sub*1.05&&t.patT<o-.8&&(t.sub++,this.fan(t,t.enraged?7:5,1,9.5,"orb",11,i),this.ev("spitOrb",{})),t.enraged&&t.sub===2&&!t.tailDone&&(t.tailDone=!0,this.tele.push({id:ce++,kind:"circle",x:t.x,z:t.z,r:5.5,t:0,dur:1.1,dmg:26,src:"tail"})),t.patT>o&&(t.state="dive",t.t=.7,t.tailDone=!1,t.cycles=(t.cycles||0)+1,t.enraged&&t.cycles%2===0?this.summon("crawler",5,s):t.cycles%3===0&&this.summon("crawler",3,s))}}wing(t,e,n,i,s){let a=this.hero,o=s.r-3.2;if(t.armor=t.state==="stall"?1.6:1,t.state==="idle"){t.state="lap",t.t=t.enraged?2.4:3.6,t.lapA=Math.atan2(t.z-s.z,t.x-s.x);return}if(t.state==="lap"){t.lapA+=e*14/o*(t.dirSign||1);let l=s.x+Math.cos(t.lapA)*o,c=s.z+Math.sin(t.lapA)*o,h=l-t.x,u=c-t.z;if(t.x+=h*Math.min(1,e*5),t.z+=u*Math.min(1,e*5),t.face=t.lapA+Math.PI/2*(t.dirSign||1),t.sub+=e,t.sub>(t.enraged?.45:.65)){t.sub=0;let d=i+(this.r()-.5)*.3;this.shots.push({id:ce++,kind:"clay",x:t.x,z:t.z,y:1.2,vx:Math.cos(d)*11,vz:Math.sin(d)*11,life:2.4,r:.5,dmg:9})}if(Gt(t.x-a.x,t.z-a.z)<t.r+.6&&this.hurtHero(14,"wing"),t.t-=e,t.t<=0){let d=Math.atan2(a.z-t.z,a.x-t.x),f=t.x-s.x,g=t.z-s.z,x=Math.cos(d),m=Math.sin(d),p=f*x+g*m,b=f*f+g*g-o*o,v=-p+Math.sqrt(Math.max(0,p*p-b));t.cx=x,t.cz=m,t.runLen=Math.max(6,v),t.ran=0,t.state="aim",t.t=t.enraged?.8:1.05,t.face=d,this.tele.push({id:ce++,kind:"line",x:t.x,z:t.z,a:d,len:t.runLen,w:t.r*2+.6,t:0,dur:t.t,dmg:0,src:"aimline"}),this.ev("rev",{})}return}if(t.state==="aim"){t.t-=e,t.t<=0&&(t.state="charge",t.hitHero=!1,this.ev("bossCast",{id:"wing",move:"charge"}));return}if(t.state==="charge"){let l=27*e;t.x+=t.cx*l,t.z+=t.cz*l,t.ran+=l,!t.hitHero&&Gt(t.x-a.x,t.z-a.z)<t.r+.7&&(t.hitHero=!0,this.hurtHero(36,"charge"),a.vx+=t.cx*14,a.vz+=t.cz*14),t.ran>=t.runLen&&(t.state="stall",t.t=2.6,this.shake=1,this.ev("crash",{x:t.x,z:t.z}),t.charges=(t.charges||0)+1,t.enraged&&t.charges%2===1&&(t.state="reaim",t.t=.5),t.enraged&&this.summon("runner",2,s));return}if(t.state==="reaim"){if(t.t-=e,t.t<=0){let l=Math.atan2(a.z-t.z,a.x-t.x),c=t.x-s.x,h=t.z-s.z,u=Math.cos(l),d=Math.sin(l),f=c*u+h*d,g=c*c+h*h-o*o,x=-f+Math.sqrt(Math.max(0,f*f-g));t.cx=u,t.cz=d,t.runLen=Math.max(6,x),t.ran=0,t.face=l,t.state="aim",t.t=.75,this.tele.push({id:ce++,kind:"line",x:t.x,z:t.z,a:l,len:t.runLen,w:t.r*2+.6,t:0,dur:.75,dmg:0,src:"aimline"})}return}t.state==="stall"&&(t.t-=e,t.t<=0&&(t.state="lap",t.dirSign=this.r()<.5?1:-1,t.lapA=Math.atan2(t.z-s.z,t.x-s.x),t.t=t.enraged?2.2:3.4,t.sub=0))}updateBolts(t){let e=[];for(let n of this.bolts){if(n.kind==="bola"){n.t+=t;let s=Math.min(1,n.t/n.dur);if(n.x=n.sx+(n.tx-n.sx)*s,n.z=n.sz+(n.tz-n.sz)*s,n.y=1.4+Math.sin(s*Math.PI)*2.6-s*1.2,s>=1){for(let a of this.foes)this.targetable(a)&&Gt(a.x-n.tx,a.z-n.tz)<n.rad+a.r&&(this.hitFoe(a,n.dmg,{src:"bola"}),a.isBoss?a.slow=2:a.state!=="dead"&&(a.bound=2.7,a.state=a.state==="wind"?"walk":a.state));this.areas.push({id:ce++,kind:"bind",x:n.tx,z:n.tz,r:n.rad,life:.7,t:0,dps:0}),this.ev("bola",{x:n.tx,z:n.tz,r:n.rad});continue}e.push(n);continue}if(n.homing){let s=this.nearestFoe(n.x,n.z,7);if(s){let a=Math.atan2(n.vz,n.vx),o=Math.atan2(s.z-n.z,s.x-n.x),l=a+mr(Fn(o,a),-t*5,t*5),c=Gt(n.vx,n.vz);n.vx=Math.cos(l)*c,n.vz=Math.sin(l)*c}}n.x+=n.vx*t,n.z+=n.vz*t,n.life-=t;let i=n.life<=0;if(!i&&this.blockedAt(n.x,n.z)&&this.walkDist(n.x,n.z)>3&&(i=!0),!i){for(let s of this.map.zones)if(s.obstacles&&!i){for(let a of s.obstacles)if(Gt(n.x-a.x,n.z-a.z)<a.r){i=!0,this.ev("spark",{x:n.x,z:n.z});break}}}if(!i){for(let s of this.foes)if(!(!this.targetable(s)||n.hit.has(s.id))&&Gt(s.x-n.x,s.z-n.z)<s.r+n.r){n.hit.add(s.id);let a=Gt(n.vx,n.vz)||1;if(this.hitFoe(s,n.dmg,{kx:n.vx/a,kz:n.vz/a,kb:n.kind==="arrow"?1.6:n.kind==="ball"?4.5:.7,crit:n.crit,src:n.kind}),n.kind==="arrow"&&!s.isBoss&&s.state!=="dead"&&(s.slow=Math.max(s.slow,.5)),n.kind==="ball"&&(s.isBoss?s.slow=Math.max(s.slow||0,1.2):s.state!=="dead"&&(s.bound=Math.max(s.bound,1.4),s.state=s.state==="wind"?"walk":s.state),n.heal&&this.heal(this.heroes.yuki,n.heal),this.ev("bonk",{x:s.x,z:s.z,boss:!!s.isBoss})),n.pierce--<=0){i=!0;break}}}i||e.push(n)}this.bolts=e}updateShots(t){let e=this.hero,n=[];for(let i of this.shots)if(i.x+=i.vx*t,i.z+=i.vz*t,i.life-=t,!(i.life<=0)){if(this.walkDist(i.x,i.z)>2){this.ev("splat",{x:i.x,z:i.z,kind:i.kind});continue}if(!e.down&&Gt(e.x-i.x,e.z-i.z)<i.r+.45){this.hurtHero(i.dmg,i.kind),this.ev("splat",{x:i.x,z:i.z,kind:i.kind});continue}n.push(i)}this.shots=n}updateAreas(t){let e=[];for(let n of this.areas){if(n.t+=t,n.kind==="trail"||n.kind==="worm")for(let i of this.foes){if(!this.targetable(i))continue;let s=n.x-i.x,a=n.z-i.z,o=Gt(s,a);if(o<n.r+i.r&&(i.burn=(i.burn||0)+n.dps*t,n.kind==="worm"&&!i.isBoss&&o>.4)){let l=n.pull*t*(i.type==="brute"?.4:1);i.x+=s/o*l,i.z+=a/o*l}}if(n.t>=n.life){if(n.kind==="worm"&&n.burst){for(let i of this.foes)this.targetable(i)&&Gt(n.x-i.x,n.z-i.z)<n.r*.7+i.r&&this.hitFoe(i,n.burst,{src:"burst"});this.ev("burst",{x:n.x,z:n.z,r:n.r})}continue}e.push(n)}this.areas=e;for(let n of this.foes)if(n.burn&&n.burn>=6&&this.targetable(n)){let i=n.burn;n.burn=0,this.hitFoe(n,i,{src:"burn"})}}updateTele(t){let e=this.hero,n=[];for(let i of this.tele){if(i.t+=t,i.t>=i.dur){if(i.dmg>0&&!e.down){let s=!1;i.kind==="circle"&&(s=Gt(e.x-i.x,e.z-i.z)<i.r+.3),s&&this.hurtHero(i.dmg,i.src)}if(i.src==="slam"){let s=this.foes.find(a=>a.id===i.owner);if(s&&s.state==="dead")continue}i.dmg>0&&(this.ev("slam",{x:i.x,z:i.z,r:i.r,src:i.src}),this.shake=Math.min(1,this.shake+.35));continue}if(i.src==="slam"){let s=this.foes.find(a=>a.id===i.owner);if(!s||s.state==="dead"||s.bound>0)continue}n.push(i)}this.tele=n}updateCharges(t){let e=[];for(let n of this.charges){let i=n.speed*t;n.x+=n.dx*i,n.z+=n.dz*i,n.dist+=i,n.t+=t;for(let s of this.foes){if(!this.targetable(s)||n.hit.has(s.id))continue;let a=s.x-n.x,o=s.z-n.z,l=a*n.dx+o*n.dz,c=-a*n.dz+o*n.dx;Math.abs(l)<1.4+s.r&&Math.abs(c)<n.w/2+s.r&&(n.hit.add(s.id),this.hitFoe(s,n.dmg,{kx:n.dx*.6+(c>0?-n.dz:n.dz)*.8,kz:n.dz*.6+(c>0?n.dx:-n.dx)*.8,kb:8,src:"charge"}),n.bind&&!s.isBoss&&s.state!=="dead"&&(s.bound=2.2))}n.dist<n.max?e.push(n):this.ev("chargeEnd",{x:n.x,z:n.z})}this.charges=e}placeDrop(t){this.constrain(t,.6,!1),this.drops.push(t)}updateDrops(t){let e=this.hero,n=[];for(let i of this.drops){if(i.t+=t,i.kind==="spark"){i.vy!==void 0&&(i.x+=i.vx*t,i.z+=i.vz*t,i.y+=i.vy*t,i.vy-=20*t,i.y<=.3&&(i.y=.3,i.vy=void 0,i.vx=0,i.vz=0));let s=e.x-i.x,a=e.z-i.z,o=Gt(s,a);if(i.t>.35&&o<5.5){let l=Math.min(o,(16+i.t*6)*t);i.x+=s/o*l,i.z+=a/o*l,i.y+=(1-i.y)*t*5}if(i.t>.35&&o<.7){this.save.sparks+=i.v,this.stats.sparks+=i.v,this.ev("getSpark",{v:i.v});continue}}n.push(i)}this.drops=n}pickupNear(t){for(let e=this.drops.length-1;e>=0;e--){let n=this.drops[e];if(n.kind==="spark"||n.t<.5||Gt(t.x-n.x,t.z-n.z)>(n.kind==="item"?1.5:1.3))continue;if(n.kind==="heal"){if(t.hp>=t.st.maxHp-1&&!Kt.some(s=>this.heroes[s].hp<this.heroes[s].st.maxHp*.9))continue;this.heal(t,t.st.maxHp*.25);for(let s of Kt)if(s!==t.id&&!this.heroes[s].down){let a=this.heroes[s];a.hp=Math.min(a.st.maxHp,a.hp+a.st.maxHp*.12)}this.drops.splice(e,1),this.ev("getHeal",{});continue}let i=n.item;this.drops.splice(e,1),this.addItem(i)}}addItem(t){let e=this.save;if(this.S.autoSalvage&&t.rarity===0){let a=Mi(t);e.sparks+=a,this.stats.sparks+=a,this.ev("getItem",{item:t,salvaged:a});return}if(e.inv.push(t),this.stats.items.push(t),e.inv.length>80){let a=new Set;for(let l of Kt)for(let c in e.heroes[l].equip)a.add(e.heroes[l].equip[c]);let o=e.inv.filter(l=>!a.has(l.id)&&l.id!==t.id).sort((l,c)=>l.rarity-c.rarity||l.ilvl-c.ilvl);if(o.length){let l=o[0];e.inv.splice(e.inv.indexOf(l),1),e.sparks+=Mi(l)}}let i=e.heroes[t.hero],s=!1;i.equip[t.slot]||(i.equip[t.slot]=t.id,s=!0,this.refreshStats()),this.ev("getItem",{item:t,equipped:s,better:!s&&zs(e,t)>0})}carry(){let t={};for(let e of Kt){let n=this.heroes[e];t[e]={hp:n.hp,down:n.down,downT:n.downT}}return t}};var bf=0,xc=1,Mf=2;var Kh=1,Pl=2,Wn=3,hi=0,Xe=1,mn=2,An=0,oi=1,vn=2,vc=3,_c=4,wf=5,Ii=100,Sf=101,Ef=102,yc=103,bc=104,Tf=200,Af=201,Rf=202,Cf=203,Fo=204,Oo=205,Pf=206,If=207,Lf=208,Df=209,Uf=210,zf=211,Nf=212,kf=213,Ff=214,Of=0,Bf=1,Hf=2,Gr=3,Gf=4,Vf=5,Wf=6,Xf=7,Jh=0,qf=1,Yf=2,li=0,Il=1,Ll=2,Dl=3,nr=4,$f=5,Ul=6,zl=7;var jh=300,gs=301,xs=302,Bo=303,Ho=304,wa=306,Zs=1e3,gn=1001,Go=1002,Ce=1003,Mc=1004;var ks=1005;var Ve=1006,Qa=1007;var Di=1008;var ci=1009,Zf=1010,Kf=1011,Nl=1012,Qh=1013,ai=1014,Tn=1015,_n=1016,tu=1017,eu=1018,Ui=1020,Jf=1021,xn=1023,jf=1024,Qf=1025,zi=1026,vs=1027,nu=1028,iu=1029,td=1030,su=1031,ru=1033,to=33776,eo=33777,no=33778,io=33779,wc=35840,Sc=35841,Ec=35842,Tc=35843,au=36196,Ac=37492,Rc=37496,Cc=37808,Pc=37809,Ic=37810,Lc=37811,Dc=37812,Uc=37813,zc=37814,Nc=37815,kc=37816,Fc=37817,Oc=37818,Bc=37819,Hc=37820,Gc=37821,so=36492,Vc=36494,Wc=36495,ed=36283,Xc=36284,qc=36285,Yc=36286;var Vr=2300,Wr=2301,ro=2302,$c=2400,Zc=2401,Kc=2402;var nd=3200,kl=3201,ou=0,id=1,ri="",We="srgb",mi="srgb-linear",Fl="display-p3",Sa="display-p3-linear",Xr="linear",ae="srgb",qr="rec709",Yr="p3";var $i=7680;var Jc=519,sd=512,rd=513,ad=514,lu=515,od=516,ld=517,cd=518,hd=519,jc=35044,Hi=35048;var Qc="300 es",Vo=1035,qn=2e3,$r=2001,ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},De=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ao=Math.PI/180,Wo=180/Math.PI;function ir(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(De[r&255]+De[r>>8&255]+De[r>>16&255]+De[r>>24&255]+"-"+De[t&255]+De[t>>8&255]+"-"+De[t>>16&15|64]+De[t>>24&255]+"-"+De[e&63|128]+De[e>>8&255]+"-"+De[e>>16&255]+De[e>>24&255]+De[n&255]+De[n>>8&255]+De[n>>16&255]+De[n>>24&255]).toLowerCase()}function Pe(r,t,e){return Math.max(t,Math.min(e,r))}function ud(r,t){return(r%t+t)%t}function oo(r,t,e){return(1-e)*r+e*t}function th(r){return(r&r-1)===0&&r!==0}function Xo(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function Fs(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ge(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var ot=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class r{constructor(t,e,n,i,s,a,o,l,c){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c)}set(t,e,n,i,s,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],b=i[1],v=i[4],S=i[7],M=i[2],E=i[5],A=i[8];return s[0]=a*x+o*b+l*M,s[3]=a*m+o*v+l*E,s[6]=a*p+o*S+l*A,s[1]=c*x+h*b+u*M,s[4]=c*m+h*v+u*E,s[7]=c*p+h*S+u*A,s[2]=d*x+f*b+g*M,s[5]=d*m+f*v+g*E,s[8]=d*p+f*S+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*s*h+n*o*l+i*s*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=e*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*s-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(lo.makeScale(t,e)),this}rotate(t){return this.premultiply(lo.makeRotation(-t)),this}translate(t,e){return this.premultiply(lo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lo=new Wt;function cu(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Zr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function fd(){let r=Zr("canvas");return r.style.display="block",r}var eh={};function dd(r){r in eh||(eh[r]=!0,console.warn(r))}var nh=new Wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ih=new Wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),gr={[mi]:{transfer:Xr,primaries:qr,toReference:r=>r,fromReference:r=>r},[We]:{transfer:ae,primaries:qr,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[Sa]:{transfer:Xr,primaries:Yr,toReference:r=>r.applyMatrix3(ih),fromReference:r=>r.applyMatrix3(nh)},[Fl]:{transfer:ae,primaries:Yr,toReference:r=>r.convertSRGBToLinear().applyMatrix3(ih),fromReference:r=>r.applyMatrix3(nh).convertLinearToSRGB()}},pd=new Set([mi,Sa]),ee={enabled:!0,_workingColorSpace:mi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!pd.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=gr[t].toReference,i=gr[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return gr[r].primaries},getTransfer:function(r){return r===ri?Xr:gr[r].transfer}};function ps(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function co(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Zi,Kr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=Zr("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=ps(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ps(e[n]/255)*255):e[n]=ps(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(ho(i[a].image)):s.push(ho(i[a]))}else s=ho(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ho(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Kr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gd=0,qe=class r extends ui{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=gn,i=gn,s=Ve,a=Di,o=xn,l=ci,c=r.DEFAULT_ANISOTROPY,h=ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ir(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case Go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case Go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=jh;qe.DEFAULT_ANISOTROPY=1;var he=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,S=(f+1)/2,M=(p+1)/2,E=(h+d)/4,A=(u+x)/4,L=(g+m)/4;return v>S&&v>M?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=E/n,s=A/n):S>M?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=E/i,s=L/i):M<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(M),n=A/s,i=L/s),this.set(n,i,s,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let s=new qe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends qo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yo=class extends qe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var on=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=s[a+0],f=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),E=Math.atan2(M,p*b);m=Math.sin(m*E)/M,o=Math.sin(o*E)/M}let S=o*b;if(l=l*m+d*S,c=c*m+f*S,h=h*m+g*S,u=u*m+x*S,m===1-o){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(s/2),d=l(n/2),f=l(i/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(s-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-s*l,this._y=i*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-s*i),u=2*(s*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=i+l*u+s*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-s*o,this.y=s*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new C,sh=new on,Yn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(s,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xr.copy(n.boundingBox)),xr.applyMatrix4(t.matrixWorld),this.union(xr)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),vr.subVectors(this.max,Os),Ki.subVectors(t.a,Os),Ji.subVectors(t.b,Os),ji.subVectors(t.c,Os),Qn.subVectors(Ji,Ki),ti.subVectors(ji,Ji),Si.subVectors(Ki,ji);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-Si.z,Si.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,Si.z,0,-Si.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-Si.y,Si.x,0];return!fo(e,Ki,Ji,ji,vr)||(e=[1,0,0,0,1,0,0,0,1],!fo(e,Ki,Ji,ji,vr))?!1:(_r.crossVectors(Qn,ti),e=[_r.x,_r.y,_r.z],fo(e,Ki,Ji,ji,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},On=[new C,new C,new C,new C,new C,new C,new C,new C],fn=new C,xr=new Yn,Ki=new C,Ji=new C,ji=new C,Qn=new C,ti=new C,Si=new C,Os=new C,vr=new C,_r=new C,Ei=new C;function fo(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){Ei.fromArray(r,s);let o=i.x*Math.abs(Ei.x)+i.y*Math.abs(Ei.y)+i.z*Math.abs(Ei.z),l=t.dot(Ei),c=e.dot(Ei),h=n.dot(Ei);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xd=new Yn,Bs=new C,po=new C,fi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);let e=Bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(po.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(po)),this.expandByPoint(Bs.copy(t.center).sub(po))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new C,mo=new C,yr=new C,ei=new C,go=new C,br=new C,xo=new C,Qr=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){mo.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(mo);let s=t.distanceTo(e)*.5,a=-this.direction.dot(yr),o=ei.dot(this.direction),l=-ei.dot(yr),c=ei.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(mo).addScaledVector(yr,d),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,s){go.subVectors(e,t),br.subVectors(n,t),xo.crossVectors(go,br);let a=this.direction.dot(xo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);let l=o*this.direction.dot(br.crossVectors(ei,br));if(l<0)return null;let c=o*this.direction.dot(go.cross(ei));if(c<0||l+c>a)return null;let h=-o*ei.dot(xo);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class r{constructor(t,e,n,i,s,a,o,l,c,h,u,d,f,g,x,m){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,l,c,h,u,d,f,g,x,m)}set(t,e,n,i,s,a,o,l,c,h,u,d,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Qi.setFromMatrixColumn(t,0).length(),s=1/Qi.setFromMatrixColumn(t,1).length(),a=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,_d)}lookAt(t,e,n){let i=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),ni.crossVectors(n,Je),ni.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),ni.crossVectors(n,Je)),ni.normalize(),Mr.crossVectors(Je,ni),i[0]=ni.x,i[4]=Mr.x,i[8]=Je.x,i[1]=ni.y,i[5]=Mr.y,i[9]=Je.y,i[2]=ni.z,i[6]=Mr.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],b=n[3],v=n[7],S=n[11],M=n[15],E=i[0],A=i[4],L=i[8],B=i[12],y=i[1],R=i[5],Z=i[9],j=i[13],P=i[2],W=i[6],V=i[10],K=i[14],X=i[3],Y=i[7],rt=i[11],et=i[15];return s[0]=a*E+o*y+l*P+c*X,s[4]=a*A+o*R+l*W+c*Y,s[8]=a*L+o*Z+l*V+c*rt,s[12]=a*B+o*j+l*K+c*et,s[1]=h*E+u*y+d*P+f*X,s[5]=h*A+u*R+d*W+f*Y,s[9]=h*L+u*Z+d*V+f*rt,s[13]=h*B+u*j+d*K+f*et,s[2]=g*E+x*y+m*P+p*X,s[6]=g*A+x*R+m*W+p*Y,s[10]=g*L+x*Z+m*V+p*rt,s[14]=g*B+x*j+m*K+p*et,s[3]=b*E+v*y+S*P+M*X,s[7]=b*A+v*R+S*W+M*Y,s[11]=b*L+v*Z+S*V+M*rt,s[15]=b*B+v*j+S*K+M*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+s*l*u-i*c*u-s*o*d+n*c*d+i*o*f-n*l*f)+x*(+e*l*f-e*c*d+s*a*d-i*a*f+i*c*h-s*l*h)+m*(+e*c*u-e*o*f-s*a*u+n*a*f+s*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*d+i*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,v=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,S=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,M=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,E=e*b+n*v+i*S+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=b*A,t[1]=(x*d*s-u*m*s-x*i*f+n*m*f+u*i*p-n*d*p)*A,t[2]=(o*m*s-x*l*s+x*i*c-n*m*c-o*i*p+n*l*p)*A,t[3]=(u*l*s-o*d*s-u*i*c+n*d*c+o*i*f-n*l*f)*A,t[4]=v*A,t[5]=(h*m*s-g*d*s+g*i*f-e*m*f-h*i*p+e*d*p)*A,t[6]=(g*l*s-a*m*s-g*i*c+e*m*c+a*i*p-e*l*p)*A,t[7]=(a*d*s-h*l*s+h*i*c-e*d*c-a*i*f+e*l*f)*A,t[8]=S*A,t[9]=(g*u*s-h*x*s-g*n*f+e*x*f+h*n*p-e*u*p)*A,t[10]=(a*x*s-g*o*s+g*n*c-e*x*c-a*n*p+e*o*p)*A,t[11]=(h*o*s-a*u*s-h*n*c+e*u*c+a*n*f-e*o*f)*A,t[12]=M*A,t[13]=(h*x*i-g*u*i+g*n*d-e*x*d-h*n*m+e*u*m)*A,t[14]=(g*o*i-a*x*i-g*n*l+e*x*l+a*n*m-e*o*m)*A,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*d+e*o*d)*A,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,l=t.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,l=e._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,x=a*h,m=a*u,p=o*u,b=l*c,v=l*h,S=l*u,M=n.x,E=n.y,A=n.z;return i[0]=(1-(x+p))*M,i[1]=(f+S)*M,i[2]=(g-v)*M,i[3]=0,i[4]=(f-S)*E,i[5]=(1-(d+p))*E,i[6]=(m+b)*E,i[7]=0,i[8]=(g+v)*A,i[9]=(m-b)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Qi.set(i[0],i[1],i[2]).length(),a=Qi.set(i[4],i[5],i[6]).length(),o=Qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);let c=1/s,h=1/a,u=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=qn){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(o===qn)f=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===$r)f=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=qn){let l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-s),d=(e+t)*c,f=(n+i)*h,g,x;if(o===qn)g=(a+s)*u,x=-2*u;else if(o===$r)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qi=new C,dn=new ne,vd=new C(0,0,0),_d=new C(1,1,1),ni=new C,Mr=new C,Je=new C,rh=new ne,ah=new on,Ye=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ye.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yd=0,oh=new C,ts=new on,Hn=new ne,wr=new C,Hs=new C,bd=new C,Md=new on,lh=new C(1,0,0),ch=new C(0,1,0),hh=new C(0,0,1),wd={type:"added"},Sd={type:"removed"},vo={type:"childadded",child:null},_o={type:"childremoved",child:null},Ne=class r extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new C,e=new Ye,n=new on,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new Wt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(ch,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(ch,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Hs,wr,this.up):Hn.lookAt(wr,Hs,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(Hn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(wd),vo.child=t,this.dispatchEvent(vo),vo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),_o.child=t,this.dispatchEvent(_o),_o.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(t.shapes,u)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ne.DEFAULT_UP=new C(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new C,Gn=new C,yo=new C,Vn=new C,es=new C,ns=new C,uh=new C,bo=new C,Mo=new C,wo=new C,us=class r{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){pn.subVectors(i,e),Gn.subVectors(n,e),yo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(Gn),l=pn.dot(yo),c=Gn.dot(Gn),h=Gn.dot(yo),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,s,a,o,l){return this.getBarycoord(t,e,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),Gn.subVectors(t,e),pn.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),pn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;es.subVectors(i,n),ns.subVectors(s,n),bo.subVectors(t,n);let l=es.dot(bo),c=ns.dot(bo);if(l<=0&&c<=0)return e.copy(n);Mo.subVectors(t,i);let h=es.dot(Mo),u=ns.dot(Mo);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(es,a);wo.subVectors(t,s);let f=es.dot(wo),g=ns.dot(wo);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ns,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return uh.subVectors(s,i),o=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(uh,o);let p=1/(m+x+d);return a=x*p,o=d*p,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function So(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var _t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=ud(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=So(a,s,t+1/3),this.g=So(a,s,t),this.b=So(a,s,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=We){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ee.fromWorkingColorSpace(Ue.copy(this),t),Math.round(Pe(Ue.r*255,0,255))*65536+Math.round(Pe(Ue.g*255,0,255))*256+Math.round(Pe(Ue.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ue.copy(this),e);let n=Ue.r,i=Ue.g,s=Ue.b,a=Math.max(n,i,s),o=Math.min(n,i,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-s)/u+(i<s?6:0);break;case i:l=(s-n)/u+2;break;case s:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ue.copy(this),e),t.r=Ue.r,t.g=Ue.g,t.b=Ue.b,t}getStyle(t=We){ee.fromWorkingColorSpace(Ue.copy(this),t);let e=Ue.r,n=Ue.g,i=Ue.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(Sr);let n=oo(ii.h,Sr.h,e),i=oo(ii.s,Sr.s,e),s=oo(ii.l,Sr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ue=new _t;_t.NAMES=hu;var Ed=0,di=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=oi,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fo,this.blendDst=Oo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==oi&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fo&&(n.blendSrc=this.blendSrc),this.blendDst!==Oo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Rn=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var be=new C,Er=new ot,se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return dd("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Er.fromBufferAttribute(this,e),Er.applyMatrix3(t),this.setXY(e,Er.x,Er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),i=Ge(i,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jc&&(t.usage=this.usage),t}};var ea=class extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var na=class extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}},Td=0,an=new ne,Eo=new Ne,is=new C,je=new Yn,Gs=new Yn,Ae=new C,ve=class r extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cu(t)?na:ea)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Wt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new jt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];je.setFromBufferAttribute(s),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(je.min,Gs.min),je.expandByPoint(Ae),Ae.addVectors(je.max,Gs.max),je.expandByPoint(Ae)):(je.expandByPoint(Gs.min),je.expandByPoint(Gs.max))}je.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)Ae.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ae));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Ae.add(is)),i=Math.max(i,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new C,l[L]=new C;let c=new C,h=new C,u=new C,d=new ot,f=new ot,g=new ot,x=new C,m=new C;function p(L,B,y){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,y),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,B),g.fromBufferAttribute(s,y),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(R),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),o[L].add(x),o[B].add(x),o[y].add(x),l[L].add(m),l[B].add(m),l[y].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,B=b.length;L<B;++L){let y=b[L],R=y.start,Z=y.count;for(let j=R,P=R+Z;j<P;j+=3)p(t.getX(j+0),t.getX(j+1),t.getX(j+2))}let v=new C,S=new C,M=new C,E=new C;function A(L){M.fromBufferAttribute(i,L),E.copy(M);let B=o[L];v.copy(B),v.sub(M.multiplyScalar(M.dot(B))).normalize(),S.crossVectors(E,B);let R=S.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,R)}for(let L=0,B=b.length;L<B;++L){let y=b[L],R=y.start,Z=y.count;for(let j=R,P=R+Z;j<P;j+=3)A(t.getX(j+0)),A(t.getX(j+1)),A(t.getX(j+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,s=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,s),u.subVectors(i,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fh=new ne,Ti=new Qr,Tr=new fi,dh=new C,ss=new C,rs=new C,as=new C,To=new C,Ar=new C,Rr=new ot,Cr=new ot,Pr=new ot,ph=new C,mh=new C,gh=new C,Ir=new C,Lr=new C,zt=class extends Ne{constructor(t=new ve,e=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){Ar.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(To.fromBufferAttribute(u,t),a?Ar.addScaledVector(To,h):Ar.addScaledVector(To.sub(e),h))}e.add(Ar)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Ti.copy(t.ray).recast(t.near),!(Tr.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Tr,dh)===null||Ti.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(fh.copy(s).invert(),Ti.copy(t.ray).applyMatrix4(fh),!(n.boundingBox!==null&&Ti.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,M=v;S<M;S+=3){let E=o.getX(S),A=o.getX(S+1),L=o.getX(S+2);i=Dr(this,p,t,n,c,h,u,E,A,L),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=o.getX(m),v=o.getX(m+1),S=o.getX(m+2);i=Dr(this,a,t,n,c,h,u,b,v,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=b,M=v;S<M;S+=3){let E=S,A=S+1,L=S+2;i=Dr(this,p,t,n,c,h,u,E,A,L),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let b=m,v=m+1,S=m+2;i=Dr(this,a,t,n,c,h,u,b,v,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Ad(r,t,e,n,i,s,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,s,i,!0,o):l=n.intersectTriangle(i,s,a,t.side===hi,o),l===null)return null;Lr.copy(o),Lr.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Lr);return c<e.near||c>e.far?null:{distance:c,point:Lr.clone(),object:r}}function Dr(r,t,e,n,i,s,a,o,l,c){r.getVertexPosition(o,ss),r.getVertexPosition(l,rs),r.getVertexPosition(c,as);let h=Ad(r,t,e,n,ss,rs,as,Ir);if(h){i&&(Rr.fromBufferAttribute(i,o),Cr.fromBufferAttribute(i,l),Pr.fromBufferAttribute(i,c),h.uv=us.getInterpolation(Ir,ss,rs,as,Rr,Cr,Pr,new ot)),s&&(Rr.fromBufferAttribute(s,o),Cr.fromBufferAttribute(s,l),Pr.fromBufferAttribute(s,c),h.uv1=us.getInterpolation(Ir,ss,rs,as,Rr,Cr,Pr,new ot)),a&&(ph.fromBufferAttribute(a,o),mh.fromBufferAttribute(a,l),gh.fromBufferAttribute(a,c),h.normal=us.getInterpolation(Ir,ss,rs,as,ph,mh,gh,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new C,materialIndex:0};us.getNormal(ss,rs,as,u.normal),h.face=u}return h}var Ni=class r extends ve{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function g(x,m,p,b,v,S,M,E,A,L,B){let y=S/A,R=M/L,Z=S/2,j=M/2,P=E/2,W=A+1,V=L+1,K=0,X=0,Y=new C;for(let rt=0;rt<V;rt++){let et=rt*R-j;for(let yt=0;yt<W;yt++){let Ut=yt*y-Z;Y[x]=Ut*b,Y[m]=et*v,Y[p]=P,c.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=E>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(yt/A),u.push(1-rt/L),K+=1}}for(let rt=0;rt<L;rt++)for(let et=0;et<A;et++){let yt=d+et+W*rt,Ut=d+et+W*(rt+1),H=d+(et+1)+W*(rt+1),nt=d+(et+1)+W*rt;l.push(yt,Ut,nt),l.push(Ut,H,nt),X+=6}o.addGroup(f,X,B),f+=X,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Oe(r){let t={};for(let e=0;e<r.length;e++){let n=_s(r[e]);for(let i in n)t[i]=n[i]}return t}function Rd(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function uu(r){return r.getRenderTarget()===null?r.outputColorSpace:ee.workingColorSpace}var In={clone:_s,merge:Oe},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,re=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ia=class extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},si=new C,xh=new ot,vh=new ot,ze=class extends ia{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,xh,vh),e.subVectors(vh,xh)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ao*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,ls=1,$o=class extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(os,ls,t,e);i.layers=this.layers,this.add(i);let s=new ze(os,ls,t,e);s.layers=this.layers,this.add(s);let a=new ze(os,ls,t,e);a.layers=this.layers,this.add(a);let o=new ze(os,ls,t,e);o.layers=this.layers,this.add(o);let l=new ze(os,ls,t,e);l.layers=this.layers,this.add(l);let c=new ze(os,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},sa=class extends qe{constructor(t,e,n,i,s,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:gs,super(t,e,n,i,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zo=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new sa(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ni(5,5,5),s=new re({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:An});s.uniforms.tEquirect.value=e;let a=new zt(i,s),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Ve),new $o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}},Ao=new C,Id=new C,Ld=new Wt,Xn=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ao.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ao),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ld.getNormalMatrix(t),i=this.coplanarPoint(Ao).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ai=new fi,Ur=new C,Ks=class{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,s=new Xn,a=new Xn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){let n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],b=i[13],v=i[14],S=i[15];if(n[0].setComponents(l-s,d-c,m-f,S-p).normalize(),n[1].setComponents(l+s,d+c,m+f,S+p).normalize(),n[2].setComponents(l+a,d+h,m+g,S+b).normalize(),n[3].setComponents(l-a,d-h,m-g,S-b).normalize(),n[4].setComponents(l-o,d-u,m-x,S-v).normalize(),e===qn)n[5].setComponents(l+o,d+u,m+x,S+v).normalize();else if(e===$r)n[5].setComponents(o,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){return Ai.center.set(0,0,0),Ai.radius=.7071067811865476,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ur.x=i.normal.x>0?t.max.x:t.min.x,Ur.y=i.normal.y>0?t.max.y:t.min.y,Ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fu(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Dd(r,t){let e=t.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,d=c.usage,f=u.byteLength,g=r.createBuffer();r.bindBuffer(h,g),r.bufferData(h,u,d),c.onUploadCallback();let x;if(u instanceof Float32Array)x=r.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)x=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=r.SHORT;else if(u instanceof Uint32Array)x=r.UNSIGNED_INT;else if(u instanceof Int32Array)x=r.INT;else if(u instanceof Int8Array)x=r.BYTE;else if(u instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function s(c,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(r.bindBuffer(u,c),f.count===-1&&g.length===0&&r.bufferSubData(u,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):r.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(r.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var ln=class r extends ve{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*d-a;for(let v=0;v<c;v++){let S=v*u-s;g.push(S,-b,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let v=b+c*p,S=b+c*(p+1),M=b+1+c*(p+1),E=b+1+c*p;f.push(v,S,E),f.push(S,M,E)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zd=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ip=`#define PI 3.141592653589793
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
} // validated`,sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rp=`vec3 transformedNormal = objectNormal;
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
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`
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
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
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
}`,Mp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`struct PhysicalMaterial {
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
}`,Up=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Bp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wp=`#if defined( USE_POINTS_UV )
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
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zp=`#ifdef USE_MORPHNORMALS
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
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Jp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,S0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,em=`#define NORMAL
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
}`,nm=`#define PHONG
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
}`,im=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,rm=`#define STANDARD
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
}`,am=`#define TOON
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
}`,om=`#define TOON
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
}`,lm=`uniform float size;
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,dm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Ud,alphahash_pars_fragment:zd,alphamap_fragment:Nd,alphamap_pars_fragment:kd,alphatest_fragment:Fd,alphatest_pars_fragment:Od,aomap_fragment:Bd,aomap_pars_fragment:Hd,batching_pars_vertex:Gd,batching_vertex:Vd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:qd,iridescence_fragment:Yd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:Jd,clipping_planes_vertex:jd,color_fragment:Qd,color_pars_fragment:tp,color_pars_vertex:ep,color_vertex:np,common:ip,cube_uv_reflection_fragment:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:fp,envmap_common_pars_fragment:dp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ap,envmap_vertex:gp,fog_vertex:xp,fog_pars_vertex:vp,fog_fragment:_p,fog_pars_fragment:yp,gradientmap_pars_fragment:bp,lightmap_fragment:Mp,lightmap_pars_fragment:wp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:Ep,lights_pars_begin:Tp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Cp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Up,lights_fragment_maps:zp,lights_fragment_end:Np,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Fp,logdepthbuf_pars_vertex:Op,logdepthbuf_vertex:Bp,map_fragment:Hp,map_pars_fragment:Gp,map_particle_fragment:Vp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:$p,morphnormal_vertex:Zp,morphtarget_pars_vertex:Kp,morphtarget_vertex:Jp,normal_fragment_begin:jp,normal_fragment_maps:Qp,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:f0,dithering_pars_fragment:d0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:x0,shadowmap_vertex:v0,shadowmask_pars_fragment:_0,skinbase_vertex:y0,skinning_pars_vertex:b0,skinning_vertex:M0,skinnormal_vertex:w0,specularmap_fragment:S0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:I0,uv_vertex:L0,worldpos_vertex:D0,background_vert:U0,background_frag:z0,backgroundCube_vert:N0,backgroundCube_frag:k0,cube_vert:F0,cube_frag:O0,depth_vert:B0,depth_frag:H0,distanceRGBA_vert:G0,distanceRGBA_frag:V0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:$0,meshbasic_frag:Z0,meshlambert_vert:K0,meshlambert_frag:J0,meshmatcap_vert:j0,meshmatcap_frag:Q0,meshnormal_vert:tm,meshnormal_frag:em,meshphong_vert:nm,meshphong_frag:im,meshphysical_vert:sm,meshphysical_frag:rm,meshtoon_vert:am,meshtoon_frag:om,points_vert:lm,points_frag:cm,shadow_vert:hm,shadow_frag:um,sprite_vert:fm,sprite_frag:dm},ht={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},En={basic:{uniforms:Oe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Oe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new _t(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Oe([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Oe([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Oe([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new _t(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Oe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Oe([ht.points,ht.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Oe([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Oe([ht.common,ht.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Oe([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Oe([ht.sprite,ht.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Oe([ht.common,ht.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Oe([ht.lights,ht.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};En.physical={uniforms:Oe([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var zr={r:0,b:0,g:0},Ri=new Ye,pm=new ne;function mm(r,t,e,n,i,s,a){let o=new _t(0),l=s===!0?0:1,c,h,u=null,d=0,f=null;function g(m,p){let b=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?e:t).get(v)),v===null?x(o,l):v&&v.isColor&&(x(v,1),b=!0);let S=r.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||b)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),v&&(v.isCubeTexture||v.mapping===wa)?(h===void 0&&(h=new zt(new Ni(1,1,1),new re({name:"BackgroundCubeMaterial",uniforms:_s(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ri.copy(p.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(Ri)),h.material.toneMapped=ee.getTransfer(v.colorSpace)!==ae,(u!==v||d!==v.version||f!==r.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new zt(new ln(2,2),new re({name:"BackgroundMaterial",uniforms:_s(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ee.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=r.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(zr,uu(r)),n.buffers.color.setClear(zr.r,zr.g,zr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,x(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(o,l)},render:g}}function gm(r,t,e,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},l=m(null),c=l,h=!1;function u(P,W,V,K,X){let Y=!1;if(a){let rt=x(K,V,W);c!==rt&&(c=rt,f(c.object)),Y=p(P,K,V,X),Y&&b(P,K,V,X)}else{let rt=W.wireframe===!0;(c.geometry!==K.id||c.program!==V.id||c.wireframe!==rt)&&(c.geometry=K.id,c.program=V.id,c.wireframe=rt,Y=!0)}X!==null&&e.update(X,r.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,L(P,W,V,K),X!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function d(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function f(P){return n.isWebGL2?r.bindVertexArray(P):s.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?r.deleteVertexArray(P):s.deleteVertexArrayOES(P)}function x(P,W,V){let K=V.wireframe===!0,X=o[P.id];X===void 0&&(X={},o[P.id]=X);let Y=X[W.id];Y===void 0&&(Y={},X[W.id]=Y);let rt=Y[K];return rt===void 0&&(rt=m(d()),Y[K]=rt),rt}function m(P){let W=[],V=[],K=[];for(let X=0;X<i;X++)W[X]=0,V[X]=0,K[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:V,attributeDivisors:K,object:P,attributes:{},index:null}}function p(P,W,V,K){let X=c.attributes,Y=W.attributes,rt=0,et=V.getAttributes();for(let yt in et)if(et[yt].location>=0){let H=X[yt],nt=Y[yt];if(nt===void 0&&(yt==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),yt==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor)),H===void 0||H.attribute!==nt||nt&&H.data!==nt.data)return!0;rt++}return c.attributesNum!==rt||c.index!==K}function b(P,W,V,K){let X={},Y=W.attributes,rt=0,et=V.getAttributes();for(let yt in et)if(et[yt].location>=0){let H=Y[yt];H===void 0&&(yt==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),yt==="instanceColor"&&P.instanceColor&&(H=P.instanceColor));let nt={};nt.attribute=H,H&&H.data&&(nt.data=H.data),X[yt]=nt,rt++}c.attributes=X,c.attributesNum=rt,c.index=K}function v(){let P=c.newAttributes;for(let W=0,V=P.length;W<V;W++)P[W]=0}function S(P){M(P,0)}function M(P,W){let V=c.newAttributes,K=c.enabledAttributes,X=c.attributeDivisors;V[P]=1,K[P]===0&&(r.enableVertexAttribArray(P),K[P]=1),X[P]!==W&&((n.isWebGL2?r:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,W),X[P]=W)}function E(){let P=c.newAttributes,W=c.enabledAttributes;for(let V=0,K=W.length;V<K;V++)W[V]!==P[V]&&(r.disableVertexAttribArray(V),W[V]=0)}function A(P,W,V,K,X,Y,rt){rt===!0?r.vertexAttribIPointer(P,W,V,X,Y):r.vertexAttribPointer(P,W,V,K,X,Y)}function L(P,W,V,K){if(n.isWebGL2===!1&&(P.isInstancedMesh||K.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let X=K.attributes,Y=V.getAttributes(),rt=W.defaultAttributeValues;for(let et in Y){let yt=Y[et];if(yt.location>=0){let Ut=X[et];if(Ut===void 0&&(et==="instanceMatrix"&&P.instanceMatrix&&(Ut=P.instanceMatrix),et==="instanceColor"&&P.instanceColor&&(Ut=P.instanceColor)),Ut!==void 0){let H=Ut.normalized,nt=Ut.itemSize,gt=e.get(Ut);if(gt===void 0)continue;let Ct=gt.buffer,Mt=gt.type,vt=gt.bytesPerElement,Yt=n.isWebGL2===!0&&(Mt===r.INT||Mt===r.UNSIGNED_INT||Ut.gpuType===Qh);if(Ut.isInterleavedBufferAttribute){let At=Ut.data,z=At.stride,pe=Ut.offset;if(At.isInstancedInterleavedBuffer){for(let J=0;J<yt.locationSize;J++)M(yt.location+J,At.meshPerAttribute);P.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let J=0;J<yt.locationSize;J++)S(yt.location+J);r.bindBuffer(r.ARRAY_BUFFER,Ct);for(let J=0;J<yt.locationSize;J++)A(yt.location+J,nt/yt.locationSize,Mt,H,z*vt,(pe+nt/yt.locationSize*J)*vt,Yt)}else{if(Ut.isInstancedBufferAttribute){for(let At=0;At<yt.locationSize;At++)M(yt.location+At,Ut.meshPerAttribute);P.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let At=0;At<yt.locationSize;At++)S(yt.location+At);r.bindBuffer(r.ARRAY_BUFFER,Ct);for(let At=0;At<yt.locationSize;At++)A(yt.location+At,nt/yt.locationSize,Mt,H,nt*vt,nt/yt.locationSize*At*vt,Yt)}}else if(rt!==void 0){let H=rt[et];if(H!==void 0)switch(H.length){case 2:r.vertexAttrib2fv(yt.location,H);break;case 3:r.vertexAttrib3fv(yt.location,H);break;case 4:r.vertexAttrib4fv(yt.location,H);break;default:r.vertexAttrib1fv(yt.location,H)}}}}E()}function B(){Z();for(let P in o){let W=o[P];for(let V in W){let K=W[V];for(let X in K)g(K[X].object),delete K[X];delete W[V]}delete o[P]}}function y(P){if(o[P.id]===void 0)return;let W=o[P.id];for(let V in W){let K=W[V];for(let X in K)g(K[X].object),delete K[X];delete W[V]}delete o[P.id]}function R(P){for(let W in o){let V=o[W];if(V[P.id]===void 0)continue;let K=V[P.id];for(let X in K)g(K[X].object),delete K[X];delete V[P.id]}}function Z(){j(),h=!0,c!==l&&(c=l,f(c.object))}function j(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:Z,resetDefaultState:j,dispose:B,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:S,disableUnusedAttributes:E}}function xm(r,t,e,n){let i=n.isWebGL2,s;function a(h){s=h}function o(h,u){r.drawArrays(s,h,u),e.update(u,s,1)}function l(h,u,d){if(d===0)return;let f,g;if(i)f=r,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](s,h,u,d),e.update(u,s,d)}function c(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(s,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x];e.update(g,s,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function vm(r,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=s(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),d=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),m=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),p=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,S=a||t.has("OES_texture_float"),M=v&&S,E=a?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:S,floatVertexTextures:M,maxSamples:E}}function _m(r){let t=this,e=null,n=0,i=!1,s=!1,a=new Xn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=r.get(u);if(!i||g===null||g.length===0||s&&!m)s?h(null):c();else{let b=s?0:n,v=b*4,S=p.clippingState||null;l.value=S,S=h(g,d,v,f);for(let M=0;M!==v;++M)S[M]=e[M];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,S=f;v!==x;++v,S+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function ym(r){let t=new WeakMap;function e(a,o){return o===Bo?a.mapping=gs:o===Ho&&(a.mapping=xs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Bo||o===Ho)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Zo(l.height);return c.fromEquirectangularTexture(r,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var ys=class extends ia{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fs=4,_h=[.125,.215,.35,.446,.526,.582],Li=20,Ro=new ys,yh=new _t,Co=null,Po=0,Io=0,Pi=(1+Math.sqrt(5))/2,cs=1/Pi,bh=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,Pi,cs),new C(0,Pi,-cs),new C(cs,0,Pi),new C(-cs,0,Pi),new C(Pi,cs,0),new C(-Pi,cs,0)],ra=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Co=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Po,Io),t.scissorTest=!1,Nr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:_n,format:xn,colorSpace:mi,depthBuffer:!1},i=Mh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mh(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(s)),this._blurMaterial=Mm(s,t,e)}return i}_compileMaterial(t){let e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,Ro)}_sceneToCubeUV(t,e,n,i){let o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(yh),h.toneMapping=li,h.autoClear=!1;let f=new Rn({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new zt(new Ni,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(yh),x=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;Nr(i,b*v,p>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===gs||t.mapping===xs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wh());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new zt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let l=this._cubeSize;Nr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ro)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=bh[(i-1)%bh.length];this._blur(t,i-1,i,s,a)}e.autoClear=n}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new zt(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Li-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Li;m>Li&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Li}`);let p=[],b=0;for(let A=0;A<Li;++A){let L=A/x,B=Math.exp(-L*L/2);p.push(B),A===0?b+=B:A<m&&(b+=2*B)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let S=this._sizeLods[i],M=3*S*(i>v-fs?i-v+fs:0),E=4*(this._cubeSize-S);Nr(e,M,E,3*S,2*S),l.setRenderTarget(e),l.render(u,Ro)}};function bm(r){let t=[],e=[],n=[],i=r,s=r-fs+1+_h.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);e.push(o);let l=1/o;a>r-fs?l=_h[a-r+fs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*f),v=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,L=E>2?0:-1,B=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];b.set(B,x*g*E),v.set(d,m*g*E);let y=[E,E,E,E,E,E];S.set(y,p*g*E)}let M=new ve;M.setAttribute("position",new se(b,x)),M.setAttribute("uv",new se(v,m)),M.setAttribute("faceIndex",new se(S,p)),t.push(M),i>fs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mh(r,t,e){let n=new Be(r,t,e);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nr(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Mm(r,t,e){let n=new Float32Array(Li),i=new C(0,1,0);return new re({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function wh(){return new re({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Sh(){return new re({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function wm(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Bo||l===Ho,h=l===gs||l===xs;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new ra(r)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&i(u)){e===null&&(e=new ra(r));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",s),d.texture}else return null}}}return o}function i(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Sm(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Em(r,t,e,n){let i={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete i[d.id];let f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],r.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],r.ARRAY_BUFFER)}}function c(u){let d=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,S=b.length;v<S;v+=3){let M=b[v+0],E=b[v+1],A=b[v+2];d.push(M,E,E,A,A,M)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,S=b.length/3-1;v<S;v+=3){let M=v+0,E=v+1,A=v+2;d.push(M,E,E,A,A,M)}}else return;let m=new(cu(d)?na:ea)(d,1);m.version=x;let p=s.get(u);p&&t.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Tm(r,t,e,n){let i=n.isWebGL2,s;function a(f){s=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){r.drawElements(s,g,o,f*l),e.update(g,s,1)}function u(f,g,x){if(x===0)return;let m,p;if(i)m=r,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](s,g,o,f*l,x),e.update(g,s,x)}function d(f,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(s,g,0,o,f,0,x);let p=0;for(let b=0;b<x;b++)p+=g[b];e.update(p,s,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Am(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Rm(r,t){return r[0]-t[0]}function Cm(r,t){return Math.abs(t[1])-Math.abs(r[1])}function Pm(r,t,e){let n={},i=new Float32Array(8),s=new WeakMap,a=new he,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=s.get(h);if(x===void 0||x.count!==g){let Z=function(){y.dispose(),s.delete(h),h.removeEventListener("dispose",Z)};x!==void 0&&x.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],M=h.morphAttributes.color||[],E=0;m===!0&&(E=1),p===!0&&(E=2),b===!0&&(E=3);let A=h.attributes.position.count*E,L=1;A>t.maxTextureSize&&(L=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let B=new Float32Array(A*L*4*g),y=new jr(B,A,L,g);y.type=Tn,y.needsUpdate=!0;let R=E*4;for(let j=0;j<g;j++){let P=v[j],W=S[j],V=M[j],K=A*L*4*j;for(let X=0;X<P.count;X++){let Y=X*R;m===!0&&(a.fromBufferAttribute(P,X),B[K+Y+0]=a.x,B[K+Y+1]=a.y,B[K+Y+2]=a.z,B[K+Y+3]=0),p===!0&&(a.fromBufferAttribute(W,X),B[K+Y+4]=a.x,B[K+Y+5]=a.y,B[K+Y+6]=a.z,B[K+Y+7]=0),b===!0&&(a.fromBufferAttribute(V,X),B[K+Y+8]=a.x,B[K+Y+9]=a.y,B[K+Y+10]=a.z,B[K+Y+11]=V.itemSize===4?a.w:1)}}x={count:g,texture:y,size:new ot(A,L)},s.set(h,x),h.addEventListener("dispose",Z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(r,"morphTexture",c.morphTexture,e);else{let m=0;for(let b=0;b<d.length;b++)m+=d[b];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(r,"morphTargetBaseInfluence",p),u.getUniforms().setValue(r,"morphTargetInfluences",d)}u.getUniforms().setValue(r,"morphTargetsTexture",x.texture,e),u.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<f;v++){let S=g[v];S[0]=v,S[1]=d[v]}g.sort(Cm);for(let v=0;v<8;v++)v<f&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Rm);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let S=o[v],M=S[0],E=S[1];M!==Number.MAX_SAFE_INTEGER&&E?(x&&h.getAttribute("morphTarget"+v)!==x[M]&&h.setAttribute("morphTarget"+v,x[M]),m&&h.getAttribute("morphNormal"+v)!==m[M]&&h.setAttribute("morphNormal"+v,m[M]),i[v]=E,p+=E):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),m&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let b=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(r,"morphTargetBaseInfluence",b),u.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:l}}function Im(r,t,e,n){let i=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function a(){i=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:a}}var aa=class extends qe{constructor(t,e,n,i,s,a,o,l,c,h){if(h=h!==void 0?h:zi,h!==zi&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zi&&(n=ai),n===void 0&&h===vs&&(n=Ui),super(null,i,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ce,this.minFilter=l!==void 0?l:Ce,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},du=new qe,pu=new aa(1,1);pu.compareFunction=lu;var mu=new jr,gu=new Yo,xu=new sa,Eh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Es(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Eh[i];if(s===void 0&&(s=new Float32Array(i),Eh[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function we(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Se(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Ea(r,t){let e=Th[t];e===void 0&&(e=new Int32Array(t),Th[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Lm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Dm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2fv(this.addr,t),Se(e,t)}}function Um(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;r.uniform3fv(this.addr,t),Se(e,t)}}function zm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4fv(this.addr,t),Se(e,t)}}function Nm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(we(e,n))return;Ch.set(n),r.uniformMatrix2fv(this.addr,!1,Ch),Se(e,n)}}function km(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(we(e,n))return;Rh.set(n),r.uniformMatrix3fv(this.addr,!1,Rh),Se(e,n)}}function Fm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(we(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(we(e,n))return;Ah.set(n),r.uniformMatrix4fv(this.addr,!1,Ah),Se(e,n)}}function Om(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Bm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2iv(this.addr,t),Se(e,t)}}function Hm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3iv(this.addr,t),Se(e,t)}}function Gm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4iv(this.addr,t),Se(e,t)}}function Vm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Wm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;r.uniform2uiv(this.addr,t),Se(e,t)}}function Xm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;r.uniform3uiv(this.addr,t),Se(e,t)}}function qm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;r.uniform4uiv(this.addr,t),Se(e,t)}}function Ym(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?pu:du;e.setTexture2D(t||s,i)}function $m(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gu,i)}function Zm(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xu,i)}function Km(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mu,i)}function Jm(r){switch(r){case 5126:return Lm;case 35664:return Dm;case 35665:return Um;case 35666:return zm;case 35674:return Nm;case 35675:return km;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return Hm;case 35669:case 35673:return Gm;case 5125:return Vm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Km}}function jm(r,t){r.uniform1fv(this.addr,t)}function Qm(r,t){let e=Es(t,this.size,2);r.uniform2fv(this.addr,e)}function tg(r,t){let e=Es(t,this.size,3);r.uniform3fv(this.addr,e)}function eg(r,t){let e=Es(t,this.size,4);r.uniform4fv(this.addr,e)}function ng(r,t){let e=Es(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function ig(r,t){let e=Es(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function sg(r,t){let e=Es(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function rg(r,t){r.uniform1iv(this.addr,t)}function ag(r,t){r.uniform2iv(this.addr,t)}function og(r,t){r.uniform3iv(this.addr,t)}function lg(r,t){r.uniform4iv(this.addr,t)}function cg(r,t){r.uniform1uiv(this.addr,t)}function hg(r,t){r.uniform2uiv(this.addr,t)}function ug(r,t){r.uniform3uiv(this.addr,t)}function fg(r,t){r.uniform4uiv(this.addr,t)}function dg(r,t,e){let n=this.cache,i=t.length,s=Ea(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||du,s[a])}function pg(r,t,e){let n=this.cache,i=t.length,s=Ea(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||gu,s[a])}function mg(r,t,e){let n=this.cache,i=t.length,s=Ea(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xu,s[a])}function gg(r,t,e){let n=this.cache,i=t.length,s=Ea(e,i);we(n,s)||(r.uniform1iv(this.addr,s),Se(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||mu,s[a])}function xg(r){switch(r){case 5126:return jm;case 35664:return Qm;case 35665:return tg;case 35666:return eg;case 35674:return ng;case 35675:return ig;case 35676:return sg;case 5124:case 35670:return rg;case 35667:case 35671:return ag;case 35668:case 35672:return og;case 35669:case 35673:return lg;case 5125:return cg;case 36294:return hg;case 36295:return ug;case 36296:return fg;case 35678:case 36198:case 36298:case 36306:case 35682:return dg;case 35679:case 36299:case 36307:return pg;case 35680:case 36300:case 36308:case 36293:return mg;case 36289:case 36303:case 36311:case 36292:return gg}}var Ko=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Jm(e.type)}},Jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xg(e.type)}},jo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},Lo=/(\w+)(\])?(\[|\.)?/g;function Ph(r,t){r.seq.push(t),r.map[t.id]=t}function vg(r,t,e){let n=r.name,i=n.length;for(Lo.lastIndex=0;;){let s=Lo.exec(n),a=Lo.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ph(e,c===void 0?new Ko(o,r,t):new Jo(o,r,t));break}else{let u=e.map[o];u===void 0&&(u=new jo(o),Ph(e,u)),e=u}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);vg(s,a,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ih(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var _g=37297,yg=0;function bg(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Mg(r){let t=ee.getPrimaries(ee.workingColorSpace),e=ee.getPrimaries(r),n;switch(t===e?n="":t===Yr&&e===qr?n="LinearDisplayP3ToLinearSRGB":t===qr&&e===Yr&&(n="LinearSRGBToLinearDisplayP3"),r){case mi:case Sa:return[n,"LinearTransferOETF"];case We:case Fl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Lh(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+bg(r.getShaderSource(t),a)}else return i}function wg(r,t){let e=Mg(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Sg(r,t){let e;switch(t){case Il:e="Linear";break;case Ll:e="Reinhard";break;case Dl:e="OptimizedCineon";break;case nr:e="ACESFilmic";break;case Ul:e="AgX";break;case zl:e="Neutral";break;case $f:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Eg(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.alphaToCoverage||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ds).join(`
`)}function Tg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function Ag(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rg(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function ds(r){return r!==""}function Dh(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uh(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(r){return r.replace(Cg,Ig)}var Pg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ig(r,t){let e=Vt[t];if(e===void 0){let n=Pg.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qo(e)}var Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(r){return r.replace(Lg,Dg)}function Dg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Nh(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	`;return r.isWebGL2&&(t+=`precision ${r.precision} sampler3D;
		precision ${r.precision} sampler2DArray;
		precision ${r.precision} sampler2DShadow;
		precision ${r.precision} samplerCubeShadow;
		precision ${r.precision} sampler2DArrayShadow;
		precision ${r.precision} isampler2D;
		precision ${r.precision} isampler3D;
		precision ${r.precision} isamplerCube;
		precision ${r.precision} isampler2DArray;
		precision ${r.precision} usampler2D;
		precision ${r.precision} usampler3D;
		precision ${r.precision} usamplerCube;
		precision ${r.precision} usampler2DArray;
		`),r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Ug(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Kh?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function zg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case gs:case xs:t="ENVMAP_TYPE_CUBE";break;case wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Ng(r){let t="ENVMAP_MODE_REFLECTION";return r.envMap&&r.envMapMode===xs&&(t="ENVMAP_MODE_REFRACTION"),t}function kg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Jh:t="ENVMAP_BLENDING_MULTIPLY";break;case qf:t="ENVMAP_BLENDING_MIX";break;case Yf:t="ENVMAP_BLENDING_ADD";break}return t}function Fg(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Og(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ug(e),c=zg(e),h=Ng(e),u=kg(e),d=Fg(e),f=e.isWebGL2?"":Eg(e),g=Tg(e),x=Ag(s),m=i.createProgram(),p,b,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ds).join(`
`),p.length>0&&(p+=`
`),b=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ds).join(`
`),b.length>0&&(b+=`
`)):(p=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),b=[f,Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==li?"#define TONE_MAPPING":"",e.toneMapping!==li?Vt.tonemapping_pars_fragment:"",e.toneMapping!==li?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,wg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ds).join(`
`)),a=Qo(a),a=Dh(a,e),a=Uh(a,e),o=Qo(o),o=Dh(o,e),o=Uh(o,e),a=zh(a),o=zh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let S=v+p+a,M=v+b+o,E=Ih(i,i.VERTEX_SHADER,S),A=Ih(i,i.FRAGMENT_SHADER,M);i.attachShader(m,E),i.attachShader(m,A),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function L(Z){if(r.debug.checkShaderErrors){let j=i.getProgramInfoLog(m).trim(),P=i.getShaderInfoLog(E).trim(),W=i.getShaderInfoLog(A).trim(),V=!0,K=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(V=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,E,A);else{let X=Lh(i,E,"vertex"),Y=Lh(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+j+`
`+X+`
`+Y)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(P===""||W==="")&&(K=!1);K&&(Z.diagnostics={runnable:V,programLog:j,vertexShader:{log:P,prefix:p},fragmentShader:{log:W,prefix:b}})}i.deleteShader(E),i.deleteShader(A),B=new ms(i,m),y=Rg(i,m)}let B;this.getUniforms=function(){return B===void 0&&L(this),B};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(m,_g)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=A,this}var Bg=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new el(t),e.set(t,n)),n}},el=class{constructor(t){this.id=Bg++,this.code=t,this.usedTimes=0}};function Hg(r,t,e,n,i,s,a){let o=new ta,l=new tl,c=new Set,h=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,R,Z,j,P){let W=j.fog,V=P.geometry,K=y.isMeshStandardMaterial?j.environment:null,X=(y.isMeshStandardMaterial?e:t).get(y.envMap||K),Y=X&&X.mapping===wa?X.image.height:null,rt=x[y.type];y.precision!==null&&(g=i.getMaxPrecision(y.precision),g!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",g,"instead."));let et=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,yt=et!==void 0?et.length:0,Ut=0;V.morphAttributes.position!==void 0&&(Ut=1),V.morphAttributes.normal!==void 0&&(Ut=2),V.morphAttributes.color!==void 0&&(Ut=3);let H,nt,gt,Ct;if(rt){let oe=En[rt];H=oe.vertexShader,nt=oe.fragmentShader}else H=y.vertexShader,nt=y.fragmentShader,l.update(y),gt=l.getVertexShaderID(y),Ct=l.getFragmentShaderID(y);let Mt=r.getRenderTarget(),vt=P.isInstancedMesh===!0,Yt=P.isBatchedMesh===!0,At=!!y.map,z=!!y.matcap,pe=!!X,J=!!y.aoMap,q=!!y.lightMap,it=!!y.bumpMap,ft=!!y.normalMap,lt=!!y.displacementMap,bt=!!y.emissiveMap,Pt=!!y.metalnessMap,T=!!y.roughnessMap,_=y.anisotropy>0,G=y.clearcoat>0,$=y.iridescence>0,st=y.sheen>0,tt=y.transmission>0,Ot=_&&!!y.anisotropyMap,Lt=G&&!!y.clearcoatMap,ut=G&&!!y.clearcoatNormalMap,pt=G&&!!y.clearcoatRoughnessMap,Bt=$&&!!y.iridescenceMap,at=$&&!!y.iridescenceThicknessMap,ye=st&&!!y.sheenColorMap,$t=st&&!!y.sheenRoughnessMap,Rt=!!y.specularMap,wt=!!y.specularColorMap,St=!!y.specularIntensityMap,Jt=tt&&!!y.transmissionMap,kt=tt&&!!y.thicknessMap,ue=!!y.gradientMap,I=!!y.alphaMap,dt=y.alphaTest>0,k=!!y.alphaHash,ct=!!y.extensions,mt=li;y.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(mt=r.toneMapping);let Zt={isWebGL2:u,shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:H,fragmentShader:nt,defines:y.defines,customVertexShaderID:gt,customFragmentShaderID:Ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:g,batching:Yt,instancing:vt,instancingColor:vt&&P.instanceColor!==null,instancingMorph:vt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?r.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:mi,alphaToCoverage:!!y.alphaToCoverage,map:At,matcap:z,envMap:pe,envMapMode:pe&&X.mapping,envMapCubeUVHeight:Y,aoMap:J,lightMap:q,bumpMap:it,normalMap:ft,displacementMap:f&&lt,emissiveMap:bt,normalMapObjectSpace:ft&&y.normalMapType===id,normalMapTangentSpace:ft&&y.normalMapType===ou,metalnessMap:Pt,roughnessMap:T,anisotropy:_,anisotropyMap:Ot,clearcoat:G,clearcoatMap:Lt,clearcoatNormalMap:ut,clearcoatRoughnessMap:pt,iridescence:$,iridescenceMap:Bt,iridescenceThicknessMap:at,sheen:st,sheenColorMap:ye,sheenRoughnessMap:$t,specularMap:Rt,specularColorMap:wt,specularIntensityMap:St,transmission:tt,transmissionMap:Jt,thicknessMap:kt,gradientMap:ue,opaque:y.transparent===!1&&y.blending===oi&&y.alphaToCoverage===!1,alphaMap:I,alphaTest:dt,alphaHash:k,combine:y.combine,mapUv:At&&m(y.map.channel),aoMapUv:J&&m(y.aoMap.channel),lightMapUv:q&&m(y.lightMap.channel),bumpMapUv:it&&m(y.bumpMap.channel),normalMapUv:ft&&m(y.normalMap.channel),displacementMapUv:lt&&m(y.displacementMap.channel),emissiveMapUv:bt&&m(y.emissiveMap.channel),metalnessMapUv:Pt&&m(y.metalnessMap.channel),roughnessMapUv:T&&m(y.roughnessMap.channel),anisotropyMapUv:Ot&&m(y.anisotropyMap.channel),clearcoatMapUv:Lt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:at&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:$t&&m(y.sheenRoughnessMap.channel),specularMapUv:Rt&&m(y.specularMap.channel),specularColorMapUv:wt&&m(y.specularColorMap.channel),specularIntensityMapUv:St&&m(y.specularIntensityMap.channel),transmissionMapUv:Jt&&m(y.transmissionMap.channel),thicknessMapUv:kt&&m(y.thicknessMap.channel),alphaMapUv:I&&m(y.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ft||_),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!V.attributes.uv&&(At||I),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:P.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ut,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:r.shadowMap.enabled&&Z.length>0,shadowMapType:r.shadowMap.type,toneMapping:mt,useLegacyLights:r._useLegacyLights,decodeVideoTexture:At&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===ae,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===mn,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ct&&y.extensions.derivatives===!0,extensionFragDepth:ct&&y.extensions.fragDepth===!0,extensionDrawBuffers:ct&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ct&&y.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function b(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let Z in y.defines)R.push(Z),R.push(y.defines[Z]);return y.isRawShaderMaterial===!1&&(v(R,y),S(R,y),R.push(r.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function v(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapCubeUVHeight),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.morphAttributeCount),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function S(y,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.instancingMorph&&o.enable(4),R.matcap&&o.enable(5),R.envMap&&o.enable(6),R.normalMapObjectSpace&&o.enable(7),R.normalMapTangentSpace&&o.enable(8),R.clearcoat&&o.enable(9),R.iridescence&&o.enable(10),R.alphaTest&&o.enable(11),R.vertexColors&&o.enable(12),R.vertexAlphas&&o.enable(13),R.vertexUv1s&&o.enable(14),R.vertexUv2s&&o.enable(15),R.vertexUv3s&&o.enable(16),R.vertexTangents&&o.enable(17),R.anisotropy&&o.enable(18),R.alphaHash&&o.enable(19),R.batching&&o.enable(20),y.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.alphaToCoverage&&o.enable(20),y.push(o.mask)}function M(y){let R=x[y.type],Z;if(R){let j=En[R];Z=In.clone(j.uniforms)}else Z=y.uniforms;return Z}function E(y,R){let Z;for(let j=0,P=h.length;j<P;j++){let W=h[j];if(W.cacheKey===R){Z=W,++Z.usedTimes;break}}return Z===void 0&&(Z=new Og(r,R,y,s),h.push(Z)),Z}function A(y){if(--y.usedTimes===0){let R=h.indexOf(y);h[R]=h[h.length-1],h.pop(),y.destroy()}}function L(y){l.remove(y)}function B(){l.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:M,acquireProgram:E,releaseProgram:A,releaseShaderCache:L,programs:h,dispose:B}}function Gg(){let r=new WeakMap;function t(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function e(s){r.delete(s)}function n(s,a,o){r.get(s)[a]=o}function i(){r=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Vg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function kh(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Fh(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,f,g,x,m){let p=r[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},r[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(u,d,f,g,x,m){let p=a(u,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Vg),n.length>1&&n.sort(d||kh),i.length>1&&i.sort(d||kh)}function h(){for(let u=t,d=r.length;u<d;u++){let f=r[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:h,sort:c}}function Wg(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new Fh,r.set(n,[a])):i>=s.length?(a=new Fh,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Xg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new _t};break;case"SpotLight":e={position:new C,direction:new C,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new _t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":e={color:new _t,position:new C,halfWidth:new C,halfHeight:new C};break}return r[t.id]=e,e}}}function qg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Yg=0;function $g(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Zg(r,t){let e=new Xg,n=qg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let s=new C,a=new ne,o=new ne;function l(h,u){let d=0,f=0,g=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let x=0,m=0,p=0,b=0,v=0,S=0,M=0,E=0,A=0,L=0,B=0;h.sort($g);let y=u===!0?Math.PI:1;for(let Z=0,j=h.length;Z<j;Z++){let P=h[Z],W=P.color,V=P.intensity,K=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=W.r*V*y,f+=W.g*V*y,g+=W.b*V*y;else if(P.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(P.sh.coefficients[Y],V);B++}else if(P.isDirectionalLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity*y),P.castShadow){let rt=P.shadow,et=n.get(P);et.shadowBias=rt.bias,et.shadowNormalBias=rt.normalBias,et.shadowRadius=rt.radius,et.shadowMapSize=rt.mapSize,i.directionalShadow[x]=et,i.directionalShadowMap[x]=X,i.directionalShadowMatrix[x]=P.shadow.matrix,S++}i.directional[x]=Y,x++}else if(P.isSpotLight){let Y=e.get(P);Y.position.setFromMatrixPosition(P.matrixWorld),Y.color.copy(W).multiplyScalar(V*y),Y.distance=K,Y.coneCos=Math.cos(P.angle),Y.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Y.decay=P.decay,i.spot[p]=Y;let rt=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,rt.updateMatrices(P),P.castShadow&&L++),i.spotLightMatrix[p]=rt.matrix,P.castShadow){let et=n.get(P);et.shadowBias=rt.bias,et.shadowNormalBias=rt.normalBias,et.shadowRadius=rt.radius,et.shadowMapSize=rt.mapSize,i.spotShadow[p]=et,i.spotShadowMap[p]=X,E++}p++}else if(P.isRectAreaLight){let Y=e.get(P);Y.color.copy(W).multiplyScalar(V),Y.halfWidth.set(P.width*.5,0,0),Y.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=Y,b++}else if(P.isPointLight){let Y=e.get(P);if(Y.color.copy(P.color).multiplyScalar(P.intensity*y),Y.distance=P.distance,Y.decay=P.decay,P.castShadow){let rt=P.shadow,et=n.get(P);et.shadowBias=rt.bias,et.shadowNormalBias=rt.normalBias,et.shadowRadius=rt.radius,et.shadowMapSize=rt.mapSize,et.shadowCameraNear=rt.camera.near,et.shadowCameraFar=rt.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=Y,m++}else if(P.isHemisphereLight){let Y=e.get(P);Y.skyColor.copy(P.color).multiplyScalar(V*y),Y.groundColor.copy(P.groundColor).multiplyScalar(V*y),i.hemi[v]=Y,v++}}b>0&&(t.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_FLOAT_1,i.rectAreaLTC2=ht.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ht.LTC_HALF_1,i.rectAreaLTC2=ht.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;let R=i.hash;(R.directionalLength!==x||R.pointLength!==m||R.spotLength!==p||R.rectAreaLength!==b||R.hemiLength!==v||R.numDirectionalShadows!==S||R.numPointShadows!==M||R.numSpotShadows!==E||R.numSpotMaps!==A||R.numLightProbes!==B)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=b,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=E+A-L,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=B,R.directionalLength=x,R.pointLength=m,R.spotLength=p,R.rectAreaLength=b,R.hemiLength=v,R.numDirectionalShadows=S,R.numPointShadows=M,R.numSpotShadows=E,R.numSpotMaps=A,R.numLightProbes=B,i.version=Yg++)}function c(h,u){let d=0,f=0,g=0,x=0,m=0,p=u.matrixWorldInverse;for(let b=0,v=h.length;b<v;b++){let S=h[b];if(S.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(S.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(S.isRectAreaLight){let M=i.rectArea[x];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),o.identity(),a.copy(S.matrixWorld),a.premultiply(p),o.extractRotation(a),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function Oh(r,t){let e=new Zg(r,t),n=[],i=[];function s(){n.length=0,i.length=0}function a(u){n.push(u)}function o(u){i.push(u)}function l(u){e.setup(n,u)}function c(u){e.setupView(n,u)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Kg(r,t){let e=new WeakMap;function n(s,a=0){let o=e.get(s),l;return o===void 0?(l=new Oh(r,t),e.set(s,[l])):a>=o.length?(l=new Oh(r,t),o.push(l)):l=o[a],l}function i(){e=new WeakMap}return{get:n,dispose:i}}var Js=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Jg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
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
}`;function Qg(r,t,e){let n=new Ks,i=new ot,s=new ot,a=new he,o=new Js({depthPacking:kl}),l=new nl,c={},h=e.maxTextureSize,u={[hi]:Xe,[Xe]:hi,[mn]:mn},d=new re({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:Jg,fragmentShader:jg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new ve;g.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kh;let p=this.type;this.render=function(E,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let B=r.getRenderTarget(),y=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),Z=r.state;Z.setBlending(An),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let j=p!==Wn&&this.type===Wn,P=p===Wn&&this.type!==Wn;for(let W=0,V=E.length;W<V;W++){let K=E[W],X=K.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);let Y=X.getFrameExtents();if(i.multiply(Y),s.copy(X.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/Y.x),i.x=s.x*Y.x,X.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/Y.y),i.y=s.y*Y.y,X.mapSize.y=s.y)),X.map===null||j===!0||P===!0){let et=this.type!==Wn?{minFilter:Ce,magFilter:Ce}:{};X.map!==null&&X.map.dispose(),X.map=new Be(i.x,i.y,et),X.map.texture.name=K.name+".shadowMap",X.camera.updateProjectionMatrix()}r.setRenderTarget(X.map),r.clear();let rt=X.getViewportCount();for(let et=0;et<rt;et++){let yt=X.getViewport(et);a.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),Z.viewport(a),X.updateMatrices(K,et),n=X.getFrustum(),S(A,L,X.camera,K,this.type)}X.isPointLightShadow!==!0&&this.type===Wn&&b(X,L),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(B,y,R)};function b(E,A){let L=t.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Be(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,L,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,L,f,x,null)}function v(E,A,L,B){let y=null,R=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)y=R;else if(y=L.isPointLight===!0?l:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let Z=y.uuid,j=A.uuid,P=c[Z];P===void 0&&(P={},c[Z]=P);let W=P[j];W===void 0&&(W=y.clone(),P[j]=W,A.addEventListener("dispose",M)),y=W}if(y.visible=A.visible,y.wireframe=A.wireframe,B===Wn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:u[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,L.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let Z=r.properties.get(y);Z.light=L}return y}function S(E,A,L,B,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Wn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let j=t.update(E),P=E.material;if(Array.isArray(P)){let W=j.groups;for(let V=0,K=W.length;V<K;V++){let X=W[V],Y=P[X.materialIndex];if(Y&&Y.visible){let rt=v(E,Y,B,y);E.onBeforeShadow(r,E,A,L,j,rt,X),r.renderBufferDirect(L,null,j,rt,E,X),E.onAfterShadow(r,E,A,L,j,rt,X)}}}else if(P.visible){let W=v(E,P,B,y);E.onBeforeShadow(r,E,A,L,j,W,null),r.renderBufferDirect(L,null,j,W,E,null),E.onAfterShadow(r,E,A,L,j,W,null)}}let Z=E.children;for(let j=0,P=Z.length;j<P;j++)S(Z[j],A,L,B,y)}function M(E){E.target.removeEventListener("dispose",M);for(let L in c){let B=c[L],y=E.target.uuid;y in B&&(B[y].dispose(),delete B[y])}}}function tx(r,t,e){let n=e.isWebGL2;function i(){let I=!1,dt=new he,k=null,ct=new he(0,0,0,0);return{setMask:function(mt){k!==mt&&!I&&(r.colorMask(mt,mt,mt,mt),k=mt)},setLocked:function(mt){I=mt},setClear:function(mt,Zt,oe,Re,nn){nn===!0&&(mt*=Re,Zt*=Re,oe*=Re),dt.set(mt,Zt,oe,Re),ct.equals(dt)===!1&&(r.clearColor(mt,Zt,oe,Re),ct.copy(dt))},reset:function(){I=!1,k=null,ct.set(-1,0,0,0)}}}function s(){let I=!1,dt=null,k=null,ct=null;return{setTest:function(mt){mt?vt(r.DEPTH_TEST):Yt(r.DEPTH_TEST)},setMask:function(mt){dt!==mt&&!I&&(r.depthMask(mt),dt=mt)},setFunc:function(mt){if(k!==mt){switch(mt){case Of:r.depthFunc(r.NEVER);break;case Bf:r.depthFunc(r.ALWAYS);break;case Hf:r.depthFunc(r.LESS);break;case Gr:r.depthFunc(r.LEQUAL);break;case Gf:r.depthFunc(r.EQUAL);break;case Vf:r.depthFunc(r.GEQUAL);break;case Wf:r.depthFunc(r.GREATER);break;case Xf:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}k=mt}},setLocked:function(mt){I=mt},setClear:function(mt){ct!==mt&&(r.clearDepth(mt),ct=mt)},reset:function(){I=!1,dt=null,k=null,ct=null}}}function a(){let I=!1,dt=null,k=null,ct=null,mt=null,Zt=null,oe=null,Re=null,nn=null;return{setTest:function(le){I||(le?vt(r.STENCIL_TEST):Yt(r.STENCIL_TEST))},setMask:function(le){dt!==le&&!I&&(r.stencilMask(le),dt=le)},setFunc:function(le,Fe,wn){(k!==le||ct!==Fe||mt!==wn)&&(r.stencilFunc(le,Fe,wn),k=le,ct=Fe,mt=wn)},setOp:function(le,Fe,wn){(Zt!==le||oe!==Fe||Re!==wn)&&(r.stencilOp(le,Fe,wn),Zt=le,oe=Fe,Re=wn)},setLocked:function(le){I=le},setClear:function(le){nn!==le&&(r.clearStencil(le),nn=le)},reset:function(){I=!1,dt=null,k=null,ct=null,mt=null,Zt=null,oe=null,Re=null,nn=null}}}let o=new i,l=new s,c=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,b=null,v=null,S=null,M=null,E=null,A=null,L=null,B=new _t(0,0,0),y=0,R=!1,Z=null,j=null,P=null,W=null,V=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Y=0,rt=r.getParameter(r.VERSION);rt.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(rt)[1]),X=Y>=1):rt.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),X=Y>=2);let et=null,yt={},Ut=r.getParameter(r.SCISSOR_BOX),H=r.getParameter(r.VIEWPORT),nt=new he().fromArray(Ut),gt=new he().fromArray(H);function Ct(I,dt,k,ct){let mt=new Uint8Array(4),Zt=r.createTexture();r.bindTexture(I,Zt),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let oe=0;oe<k;oe++)n&&(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)?r.texImage3D(dt,0,r.RGBA,1,1,ct,0,r.RGBA,r.UNSIGNED_BYTE,mt):r.texImage2D(dt+oe,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,mt);return Zt}let Mt={};Mt[r.TEXTURE_2D]=Ct(r.TEXTURE_2D,r.TEXTURE_2D,1),Mt[r.TEXTURE_CUBE_MAP]=Ct(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Mt[r.TEXTURE_2D_ARRAY]=Ct(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Mt[r.TEXTURE_3D]=Ct(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),vt(r.DEPTH_TEST),l.setFunc(Gr),lt(!1),bt(xc),vt(r.CULL_FACE),it(An);function vt(I){d[I]!==!0&&(r.enable(I),d[I]=!0)}function Yt(I){d[I]!==!1&&(r.disable(I),d[I]=!1)}function At(I,dt){return f[I]!==dt?(r.bindFramebuffer(I,dt),f[I]=dt,n&&(I===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=dt),I===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=dt)),!0):!1}function z(I,dt){let k=x,ct=!1;if(I){k=g.get(dt),k===void 0&&(k=[],g.set(dt,k));let mt=I.textures;if(k.length!==mt.length||k[0]!==r.COLOR_ATTACHMENT0){for(let Zt=0,oe=mt.length;Zt<oe;Zt++)k[Zt]=r.COLOR_ATTACHMENT0+Zt;k.length=mt.length,ct=!0}}else k[0]!==r.BACK&&(k[0]=r.BACK,ct=!0);if(ct)if(e.isWebGL2)r.drawBuffers(k);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(k);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function pe(I){return m!==I?(r.useProgram(I),m=I,!0):!1}let J={[Ii]:r.FUNC_ADD,[Sf]:r.FUNC_SUBTRACT,[Ef]:r.FUNC_REVERSE_SUBTRACT};if(n)J[yc]=r.MIN,J[bc]=r.MAX;else{let I=t.get("EXT_blend_minmax");I!==null&&(J[yc]=I.MIN_EXT,J[bc]=I.MAX_EXT)}let q={[Tf]:r.ZERO,[Af]:r.ONE,[Rf]:r.SRC_COLOR,[Fo]:r.SRC_ALPHA,[Uf]:r.SRC_ALPHA_SATURATE,[Lf]:r.DST_COLOR,[Pf]:r.DST_ALPHA,[Cf]:r.ONE_MINUS_SRC_COLOR,[Oo]:r.ONE_MINUS_SRC_ALPHA,[Df]:r.ONE_MINUS_DST_COLOR,[If]:r.ONE_MINUS_DST_ALPHA,[zf]:r.CONSTANT_COLOR,[Nf]:r.ONE_MINUS_CONSTANT_COLOR,[kf]:r.CONSTANT_ALPHA,[Ff]:r.ONE_MINUS_CONSTANT_ALPHA};function it(I,dt,k,ct,mt,Zt,oe,Re,nn,le){if(I===An){p===!0&&(Yt(r.BLEND),p=!1);return}if(p===!1&&(vt(r.BLEND),p=!0),I!==wf){if(I!==b||le!==R){if((v!==Ii||E!==Ii)&&(r.blendEquation(r.FUNC_ADD),v=Ii,E=Ii),le)switch(I){case oi:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vn:r.blendFunc(r.ONE,r.ONE);break;case vc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _c:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case oi:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case vn:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case vc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _c:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}S=null,M=null,A=null,L=null,B.set(0,0,0),y=0,b=I,R=le}return}mt=mt||dt,Zt=Zt||k,oe=oe||ct,(dt!==v||mt!==E)&&(r.blendEquationSeparate(J[dt],J[mt]),v=dt,E=mt),(k!==S||ct!==M||Zt!==A||oe!==L)&&(r.blendFuncSeparate(q[k],q[ct],q[Zt],q[oe]),S=k,M=ct,A=Zt,L=oe),(Re.equals(B)===!1||nn!==y)&&(r.blendColor(Re.r,Re.g,Re.b,nn),B.copy(Re),y=nn),b=I,R=!1}function ft(I,dt){I.side===mn?Yt(r.CULL_FACE):vt(r.CULL_FACE);let k=I.side===Xe;dt&&(k=!k),lt(k),I.blending===oi&&I.transparent===!1?it(An):it(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),o.setMask(I.colorWrite);let ct=I.stencilWrite;c.setTest(ct),ct&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),T(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?vt(r.SAMPLE_ALPHA_TO_COVERAGE):Yt(r.SAMPLE_ALPHA_TO_COVERAGE)}function lt(I){Z!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),Z=I)}function bt(I){I!==bf?(vt(r.CULL_FACE),I!==j&&(I===xc?r.cullFace(r.BACK):I===Mf?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Yt(r.CULL_FACE),j=I}function Pt(I){I!==P&&(X&&r.lineWidth(I),P=I)}function T(I,dt,k){I?(vt(r.POLYGON_OFFSET_FILL),(W!==dt||V!==k)&&(r.polygonOffset(dt,k),W=dt,V=k)):Yt(r.POLYGON_OFFSET_FILL)}function _(I){I?vt(r.SCISSOR_TEST):Yt(r.SCISSOR_TEST)}function G(I){I===void 0&&(I=r.TEXTURE0+K-1),et!==I&&(r.activeTexture(I),et=I)}function $(I,dt,k){k===void 0&&(et===null?k=r.TEXTURE0+K-1:k=et);let ct=yt[k];ct===void 0&&(ct={type:void 0,texture:void 0},yt[k]=ct),(ct.type!==I||ct.texture!==dt)&&(et!==k&&(r.activeTexture(k),et=k),r.bindTexture(I,dt||Mt[I]),ct.type=I,ct.texture=dt)}function st(){let I=yt[et];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ot(){try{r.compressedTexImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Lt(){try{r.texSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ut(){try{r.texSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Bt(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function at(){try{r.texStorage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ye(){try{r.texStorage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $t(){try{r.texImage2D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Rt(){try{r.texImage3D.apply(r,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(I){nt.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),nt.copy(I))}function St(I){gt.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function Jt(I,dt){let k=u.get(dt);k===void 0&&(k=new WeakMap,u.set(dt,k));let ct=k.get(I);ct===void 0&&(ct=r.getUniformBlockIndex(dt,I.name),k.set(I,ct))}function kt(I,dt){let ct=u.get(dt).get(I);h.get(dt)!==ct&&(r.uniformBlockBinding(dt,ct,I.__bindingPointIndex),h.set(dt,ct))}function ue(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),d={},et=null,yt={},f={},g=new WeakMap,x=[],m=null,p=!1,b=null,v=null,S=null,M=null,E=null,A=null,L=null,B=new _t(0,0,0),y=0,R=!1,Z=null,j=null,P=null,W=null,V=null,nt.set(0,0,r.canvas.width,r.canvas.height),gt.set(0,0,r.canvas.width,r.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:vt,disable:Yt,bindFramebuffer:At,drawBuffers:z,useProgram:pe,setBlending:it,setMaterial:ft,setFlipSided:lt,setCullFace:bt,setLineWidth:Pt,setPolygonOffset:T,setScissorTest:_,activeTexture:G,bindTexture:$,unbindTexture:st,compressedTexImage2D:tt,compressedTexImage3D:Ot,texImage2D:$t,texImage3D:Rt,updateUBOMapping:Jt,uniformBlockBinding:kt,texStorage2D:at,texStorage3D:ye,texSubImage2D:Lt,texSubImage3D:ut,compressedTexSubImage2D:pt,compressedTexSubImage3D:Bt,scissor:wt,viewport:St,reset:ue}}function ex(r,t,e,n,i,s,a){let o=i.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ot,u=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,_){return g?new OffscreenCanvas(T,_):Zr("canvas")}function m(T,_,G,$){let st=1,tt=Pt(T);if((tt.width>$||tt.height>$)&&(st=$/Math.max(tt.width,tt.height)),st<1||_===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Ot=_?Xo:Math.floor,Lt=Ot(st*tt.width),ut=Ot(st*tt.height);d===void 0&&(d=x(Lt,ut));let pt=G?x(Lt,ut):d;return pt.width=Lt,pt.height=ut,pt.getContext("2d").drawImage(T,0,0,Lt,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Lt+"x"+ut+")."),pt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),T;return T}function p(T){let _=Pt(T);return th(_.width)&&th(_.height)}function b(T){return o?!1:T.wrapS!==gn||T.wrapT!==gn||T.minFilter!==Ce&&T.minFilter!==Ve}function v(T,_){return T.generateMipmaps&&_&&T.minFilter!==Ce&&T.minFilter!==Ve}function S(T){r.generateMipmap(T)}function M(T,_,G,$,st=!1){if(o===!1)return _;if(T!==null){if(r[T]!==void 0)return r[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let tt=_;if(_===r.RED&&(G===r.FLOAT&&(tt=r.R32F),G===r.HALF_FLOAT&&(tt=r.R16F),G===r.UNSIGNED_BYTE&&(tt=r.R8)),_===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(tt=r.R8UI),G===r.UNSIGNED_SHORT&&(tt=r.R16UI),G===r.UNSIGNED_INT&&(tt=r.R32UI),G===r.BYTE&&(tt=r.R8I),G===r.SHORT&&(tt=r.R16I),G===r.INT&&(tt=r.R32I)),_===r.RG&&(G===r.FLOAT&&(tt=r.RG32F),G===r.HALF_FLOAT&&(tt=r.RG16F),G===r.UNSIGNED_BYTE&&(tt=r.RG8)),_===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(tt=r.RG8UI),G===r.UNSIGNED_SHORT&&(tt=r.RG16UI),G===r.UNSIGNED_INT&&(tt=r.RG32UI),G===r.BYTE&&(tt=r.RG8I),G===r.SHORT&&(tt=r.RG16I),G===r.INT&&(tt=r.RG32I)),_===r.RGBA){let Ot=st?Xr:ee.getTransfer($);G===r.FLOAT&&(tt=r.RGBA32F),G===r.HALF_FLOAT&&(tt=r.RGBA16F),G===r.UNSIGNED_BYTE&&(tt=Ot===ae?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT_4_4_4_4&&(tt=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(tt=r.RGB5_A1)}return(tt===r.R16F||tt===r.R32F||tt===r.RG16F||tt===r.RG32F||tt===r.RGBA16F||tt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function E(T,_,G){return v(T,G)===!0||T.isFramebufferTexture&&T.minFilter!==Ce&&T.minFilter!==Ve?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function A(T){return T===Ce||T===Mc||T===ks?r.NEAREST:r.LINEAR}function L(T){let _=T.target;_.removeEventListener("dispose",L),y(_),_.isVideoTexture&&u.delete(_)}function B(T){let _=T.target;_.removeEventListener("dispose",B),Z(_)}function y(T){let _=n.get(T);if(_.__webglInit===void 0)return;let G=T.source,$=f.get(G);if($){let st=$[_.__cacheKey];st.usedTimes--,st.usedTimes===0&&R(T),Object.keys($).length===0&&f.delete(G)}n.remove(T)}function R(T){let _=n.get(T);r.deleteTexture(_.__webglTexture);let G=T.source,$=f.get(G);delete $[_.__cacheKey],a.memory.textures--}function Z(T){let _=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let st=0;st<_.__webglFramebuffer[$].length;st++)r.deleteFramebuffer(_.__webglFramebuffer[$][st]);else r.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&r.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)r.deleteFramebuffer(_.__webglFramebuffer[$]);else r.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&r.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&r.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&r.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let G=T.textures;for(let $=0,st=G.length;$<st;$++){let tt=n.get(G[$]);tt.__webglTexture&&(r.deleteTexture(tt.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(T)}let j=0;function P(){j=0}function W(){let T=j;return T>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+i.maxTextures),j+=1,T}function V(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function K(T,_){let G=n.get(T);if(T.isVideoTexture&&lt(T),T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){let $=T.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(G,T,_);return}}e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+_)}function X(T,_){let G=n.get(T);if(T.version>0&&G.__version!==T.version){gt(G,T,_);return}e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+_)}function Y(T,_){let G=n.get(T);if(T.version>0&&G.__version!==T.version){gt(G,T,_);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+_)}function rt(T,_){let G=n.get(T);if(T.version>0&&G.__version!==T.version){Ct(G,T,_);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+_)}let et={[Zs]:r.REPEAT,[gn]:r.CLAMP_TO_EDGE,[Go]:r.MIRRORED_REPEAT},yt={[Ce]:r.NEAREST,[Mc]:r.NEAREST_MIPMAP_NEAREST,[ks]:r.NEAREST_MIPMAP_LINEAR,[Ve]:r.LINEAR,[Qa]:r.LINEAR_MIPMAP_NEAREST,[Di]:r.LINEAR_MIPMAP_LINEAR},Ut={[sd]:r.NEVER,[hd]:r.ALWAYS,[rd]:r.LESS,[lu]:r.LEQUAL,[ad]:r.EQUAL,[cd]:r.GEQUAL,[od]:r.GREATER,[ld]:r.NOTEQUAL};function H(T,_,G){if(_.type===Tn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Ve||_.magFilter===Qa||_.magFilter===ks||_.magFilter===Di||_.minFilter===Ve||_.minFilter===Qa||_.minFilter===ks||_.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),G?(r.texParameteri(T,r.TEXTURE_WRAP_S,et[_.wrapS]),r.texParameteri(T,r.TEXTURE_WRAP_T,et[_.wrapT]),(T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY)&&r.texParameteri(T,r.TEXTURE_WRAP_R,et[_.wrapR]),r.texParameteri(T,r.TEXTURE_MAG_FILTER,yt[_.magFilter]),r.texParameteri(T,r.TEXTURE_MIN_FILTER,yt[_.minFilter])):(r.texParameteri(T,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(T,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(T===r.TEXTURE_3D||T===r.TEXTURE_2D_ARRAY)&&r.texParameteri(T,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(_.wrapS!==gn||_.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(T,r.TEXTURE_MAG_FILTER,A(_.magFilter)),r.texParameteri(T,r.TEXTURE_MIN_FILTER,A(_.minFilter)),_.minFilter!==Ce&&_.minFilter!==Ve&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),_.compareFunction&&(r.texParameteri(T,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(T,r.TEXTURE_COMPARE_FUNC,Ut[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ce||_.minFilter!==ks&&_.minFilter!==Di||_.type===Tn&&t.has("OES_texture_float_linear")===!1||o===!1&&_.type===_n&&t.has("OES_texture_half_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");r.texParameterf(T,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function nt(T,_){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",L));let $=_.source,st=f.get($);st===void 0&&(st={},f.set($,st));let tt=V(_);if(tt!==T.__cacheKey){st[tt]===void 0&&(st[tt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,G=!0),st[tt].usedTimes++;let Ot=st[T.__cacheKey];Ot!==void 0&&(st[T.__cacheKey].usedTimes--,Ot.usedTimes===0&&R(_)),T.__cacheKey=tt,T.__webglTexture=st[tt].texture}return G}function gt(T,_,G){let $=r.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),_.isData3DTexture&&($=r.TEXTURE_3D);let st=nt(T,_),tt=_.source;e.bindTexture($,T.__webglTexture,r.TEXTURE0+G);let Ot=n.get(tt);if(tt.version!==Ot.__version||st===!0){e.activeTexture(r.TEXTURE0+G);let Lt=ee.getPrimaries(ee.workingColorSpace),ut=_.colorSpace===ri?null:ee.getPrimaries(_.colorSpace),pt=_.colorSpace===ri||Lt===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,_.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,_.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Bt=b(_)&&p(_.image)===!1,at=m(_.image,Bt,!1,i.maxTextureSize);at=bt(_,at);let ye=p(at)||o,$t=s.convert(_.format,_.colorSpace),Rt=s.convert(_.type),wt=M(_.internalFormat,$t,Rt,_.colorSpace,_.isVideoTexture);H($,_,ye);let St,Jt=_.mipmaps,kt=o&&_.isVideoTexture!==!0&&wt!==au,ue=Ot.__version===void 0||st===!0,I=tt.dataReady,dt=E(_,at,ye);if(_.isDepthTexture)wt=r.DEPTH_COMPONENT,o?_.type===Tn?wt=r.DEPTH_COMPONENT32F:_.type===ai?wt=r.DEPTH_COMPONENT24:_.type===Ui?wt=r.DEPTH24_STENCIL8:wt=r.DEPTH_COMPONENT16:_.type===Tn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),_.format===zi&&wt===r.DEPTH_COMPONENT&&_.type!==Nl&&_.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),_.type=ai,Rt=s.convert(_.type)),_.format===vs&&wt===r.DEPTH_COMPONENT&&(wt=r.DEPTH_STENCIL,_.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),_.type=Ui,Rt=s.convert(_.type))),ue&&(kt?e.texStorage2D(r.TEXTURE_2D,1,wt,at.width,at.height):e.texImage2D(r.TEXTURE_2D,0,wt,at.width,at.height,0,$t,Rt,null));else if(_.isDataTexture)if(Jt.length>0&&ye){kt&&ue&&e.texStorage2D(r.TEXTURE_2D,dt,wt,Jt[0].width,Jt[0].height);for(let k=0,ct=Jt.length;k<ct;k++)St=Jt[k],kt?I&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,St.width,St.height,$t,Rt,St.data):e.texImage2D(r.TEXTURE_2D,k,wt,St.width,St.height,0,$t,Rt,St.data);_.generateMipmaps=!1}else kt?(ue&&e.texStorage2D(r.TEXTURE_2D,dt,wt,at.width,at.height),I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,at.width,at.height,$t,Rt,at.data)):e.texImage2D(r.TEXTURE_2D,0,wt,at.width,at.height,0,$t,Rt,at.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){kt&&ue&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,wt,Jt[0].width,Jt[0].height,at.depth);for(let k=0,ct=Jt.length;k<ct;k++)St=Jt[k],_.format!==xn?$t!==null?kt?I&&e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,k,0,0,0,St.width,St.height,at.depth,$t,St.data,0,0):e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,k,wt,St.width,St.height,at.depth,0,St.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?I&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,k,0,0,0,St.width,St.height,at.depth,$t,Rt,St.data):e.texImage3D(r.TEXTURE_2D_ARRAY,k,wt,St.width,St.height,at.depth,0,$t,Rt,St.data)}else{kt&&ue&&e.texStorage2D(r.TEXTURE_2D,dt,wt,Jt[0].width,Jt[0].height);for(let k=0,ct=Jt.length;k<ct;k++)St=Jt[k],_.format!==xn?$t!==null?kt?I&&e.compressedTexSubImage2D(r.TEXTURE_2D,k,0,0,St.width,St.height,$t,St.data):e.compressedTexImage2D(r.TEXTURE_2D,k,wt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?I&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,St.width,St.height,$t,Rt,St.data):e.texImage2D(r.TEXTURE_2D,k,wt,St.width,St.height,0,$t,Rt,St.data)}else if(_.isDataArrayTexture)kt?(ue&&e.texStorage3D(r.TEXTURE_2D_ARRAY,dt,wt,at.width,at.height,at.depth),I&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,$t,Rt,at.data)):e.texImage3D(r.TEXTURE_2D_ARRAY,0,wt,at.width,at.height,at.depth,0,$t,Rt,at.data);else if(_.isData3DTexture)kt?(ue&&e.texStorage3D(r.TEXTURE_3D,dt,wt,at.width,at.height,at.depth),I&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,$t,Rt,at.data)):e.texImage3D(r.TEXTURE_3D,0,wt,at.width,at.height,at.depth,0,$t,Rt,at.data);else if(_.isFramebufferTexture){if(ue)if(kt)e.texStorage2D(r.TEXTURE_2D,dt,wt,at.width,at.height);else{let k=at.width,ct=at.height;for(let mt=0;mt<dt;mt++)e.texImage2D(r.TEXTURE_2D,mt,wt,k,ct,0,$t,Rt,null),k>>=1,ct>>=1}}else if(Jt.length>0&&ye){if(kt&&ue){let k=Pt(Jt[0]);e.texStorage2D(r.TEXTURE_2D,dt,wt,k.width,k.height)}for(let k=0,ct=Jt.length;k<ct;k++)St=Jt[k],kt?I&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,$t,Rt,St):e.texImage2D(r.TEXTURE_2D,k,wt,$t,Rt,St);_.generateMipmaps=!1}else if(kt){if(ue){let k=Pt(at);e.texStorage2D(r.TEXTURE_2D,dt,wt,k.width,k.height)}I&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,$t,Rt,at)}else e.texImage2D(r.TEXTURE_2D,0,wt,$t,Rt,at);v(_,ye)&&S($),Ot.__version=tt.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Ct(T,_,G){if(_.image.length!==6)return;let $=nt(T,_),st=_.source;e.bindTexture(r.TEXTURE_CUBE_MAP,T.__webglTexture,r.TEXTURE0+G);let tt=n.get(st);if(st.version!==tt.__version||$===!0){e.activeTexture(r.TEXTURE0+G);let Ot=ee.getPrimaries(ee.workingColorSpace),Lt=_.colorSpace===ri?null:ee.getPrimaries(_.colorSpace),ut=_.colorSpace===ri||Ot===Lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,_.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,_.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let pt=_.isCompressedTexture||_.image[0].isCompressedTexture,Bt=_.image[0]&&_.image[0].isDataTexture,at=[];for(let k=0;k<6;k++)!pt&&!Bt?at[k]=m(_.image[k],!1,!0,i.maxCubemapSize):at[k]=Bt?_.image[k].image:_.image[k],at[k]=bt(_,at[k]);let ye=at[0],$t=p(ye)||o,Rt=s.convert(_.format,_.colorSpace),wt=s.convert(_.type),St=M(_.internalFormat,Rt,wt,_.colorSpace),Jt=o&&_.isVideoTexture!==!0,kt=tt.__version===void 0||$===!0,ue=st.dataReady,I=E(_,ye,$t);H(r.TEXTURE_CUBE_MAP,_,$t);let dt;if(pt){Jt&&kt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,I,St,ye.width,ye.height);for(let k=0;k<6;k++){dt=at[k].mipmaps;for(let ct=0;ct<dt.length;ct++){let mt=dt[ct];_.format!==xn?Rt!==null?Jt?ue&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ct,0,0,mt.width,mt.height,Rt,mt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ct,St,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?ue&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ct,0,0,mt.width,mt.height,Rt,wt,mt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ct,St,mt.width,mt.height,0,Rt,wt,mt.data)}}}else{if(dt=_.mipmaps,Jt&&kt){dt.length>0&&I++;let k=Pt(at[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,I,St,k.width,k.height)}for(let k=0;k<6;k++)if(Bt){Jt?ue&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,at[k].width,at[k].height,Rt,wt,at[k].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,St,at[k].width,at[k].height,0,Rt,wt,at[k].data);for(let ct=0;ct<dt.length;ct++){let Zt=dt[ct].image[k].image;Jt?ue&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ct+1,0,0,Zt.width,Zt.height,Rt,wt,Zt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ct+1,St,Zt.width,Zt.height,0,Rt,wt,Zt.data)}}else{Jt?ue&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Rt,wt,at[k]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,St,Rt,wt,at[k]);for(let ct=0;ct<dt.length;ct++){let mt=dt[ct];Jt?ue&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ct+1,0,0,Rt,wt,mt.image[k]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+k,ct+1,St,Rt,wt,mt.image[k])}}}v(_,$t)&&S(r.TEXTURE_CUBE_MAP),tt.__version=st.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function Mt(T,_,G,$,st,tt){let Ot=s.convert(G.format,G.colorSpace),Lt=s.convert(G.type),ut=M(G.internalFormat,Ot,Lt,G.colorSpace);if(!n.get(_).__hasExternalTextures){let Bt=Math.max(1,_.width>>tt),at=Math.max(1,_.height>>tt);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,tt,ut,Bt,at,_.depth,0,Ot,Lt,null):e.texImage2D(st,tt,ut,Bt,at,0,Ot,Lt,null)}e.bindFramebuffer(r.FRAMEBUFFER,T),ft(_)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,st,n.get(G).__webglTexture,0,it(_)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,st,n.get(G).__webglTexture,tt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function vt(T,_,G){if(r.bindRenderbuffer(r.RENDERBUFFER,T),_.depthBuffer&&!_.stencilBuffer){let $=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(G||ft(_)){let st=_.depthTexture;st&&st.isDepthTexture&&(st.type===Tn?$=r.DEPTH_COMPONENT32F:st.type===ai&&($=r.DEPTH_COMPONENT24));let tt=it(_);ft(_)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,tt,$,_.width,_.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,tt,$,_.width,_.height)}else r.renderbufferStorage(r.RENDERBUFFER,$,_.width,_.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,T)}else if(_.depthBuffer&&_.stencilBuffer){let $=it(_);G&&ft(_)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,$,r.DEPTH24_STENCIL8,_.width,_.height):ft(_)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,$,r.DEPTH24_STENCIL8,_.width,_.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,_.width,_.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,T)}else{let $=_.textures;for(let st=0;st<$.length;st++){let tt=$[st],Ot=s.convert(tt.format,tt.colorSpace),Lt=s.convert(tt.type),ut=M(tt.internalFormat,Ot,Lt,tt.colorSpace),pt=it(_);G&&ft(_)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,pt,ut,_.width,_.height):ft(_)?l.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,pt,ut,_.width,_.height):r.renderbufferStorage(r.RENDERBUFFER,ut,_.width,_.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Yt(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);let $=n.get(_.depthTexture).__webglTexture,st=it(_);if(_.depthTexture.format===zi)ft(_)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0,st):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,$,0);else if(_.depthTexture.format===vs)ft(_)?l.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0,st):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function At(T){let _=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Yt(_.__webglFramebuffer,T)}else if(G){_.__webglDepthbuffer=[];for(let $=0;$<6;$++)e.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer[$]),_.__webglDepthbuffer[$]=r.createRenderbuffer(),vt(_.__webglDepthbuffer[$],T,!1)}else e.bindFramebuffer(r.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer=r.createRenderbuffer(),vt(_.__webglDepthbuffer,T,!1);e.bindFramebuffer(r.FRAMEBUFFER,null)}function z(T,_,G){let $=n.get(T);_!==void 0&&Mt($.__webglFramebuffer,T,T.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&At(T)}function pe(T){let _=T.texture,G=n.get(T),$=n.get(_);T.addEventListener("dispose",B);let st=T.textures,tt=T.isWebGLCubeRenderTarget===!0,Ot=st.length>1,Lt=p(T)||o;if(Ot||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=_.version,a.memory.textures++),tt){G.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(o&&_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer[ut]=[];for(let pt=0;pt<_.mipmaps.length;pt++)G.__webglFramebuffer[ut][pt]=r.createFramebuffer()}else G.__webglFramebuffer[ut]=r.createFramebuffer()}else{if(o&&_.mipmaps&&_.mipmaps.length>0){G.__webglFramebuffer=[];for(let ut=0;ut<_.mipmaps.length;ut++)G.__webglFramebuffer[ut]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(Ot)if(i.drawBuffers)for(let ut=0,pt=st.length;ut<pt;ut++){let Bt=n.get(st[ut]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=r.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&ft(T)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ut=0;ut<st.length;ut++){let pt=st[ut];G.__webglColorRenderbuffer[ut]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[ut]);let Bt=s.convert(pt.format,pt.colorSpace),at=s.convert(pt.type),ye=M(pt.internalFormat,Bt,at,pt.colorSpace,T.isXRRenderTarget===!0),$t=it(T);r.renderbufferStorageMultisample(r.RENDERBUFFER,$t,ye,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ut,r.RENDERBUFFER,G.__webglColorRenderbuffer[ut])}r.bindRenderbuffer(r.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),vt(G.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(tt){e.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),H(r.TEXTURE_CUBE_MAP,_,Lt);for(let ut=0;ut<6;ut++)if(o&&_.mipmaps&&_.mipmaps.length>0)for(let pt=0;pt<_.mipmaps.length;pt++)Mt(G.__webglFramebuffer[ut][pt],T,_,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,pt);else Mt(G.__webglFramebuffer[ut],T,_,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);v(_,Lt)&&S(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ot){for(let ut=0,pt=st.length;ut<pt;ut++){let Bt=st[ut],at=n.get(Bt);e.bindTexture(r.TEXTURE_2D,at.__webglTexture),H(r.TEXTURE_2D,Bt,Lt),Mt(G.__webglFramebuffer,T,Bt,r.COLOR_ATTACHMENT0+ut,r.TEXTURE_2D,0),v(Bt,Lt)&&S(r.TEXTURE_2D)}e.unbindTexture()}else{let ut=r.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?ut=T.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ut,$.__webglTexture),H(ut,_,Lt),o&&_.mipmaps&&_.mipmaps.length>0)for(let pt=0;pt<_.mipmaps.length;pt++)Mt(G.__webglFramebuffer[pt],T,_,r.COLOR_ATTACHMENT0,ut,pt);else Mt(G.__webglFramebuffer,T,_,r.COLOR_ATTACHMENT0,ut,0);v(_,Lt)&&S(ut),e.unbindTexture()}T.depthBuffer&&At(T)}function J(T){let _=p(T)||o,G=T.textures;for(let $=0,st=G.length;$<st;$++){let tt=G[$];if(v(tt,_)){let Ot=T.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,Lt=n.get(tt).__webglTexture;e.bindTexture(Ot,Lt),S(Ot),e.unbindTexture()}}}function q(T){if(o&&T.samples>0&&ft(T)===!1){let _=T.textures,G=T.width,$=T.height,st=r.COLOR_BUFFER_BIT,tt=[],Ot=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Lt=n.get(T),ut=_.length>1;if(ut)for(let pt=0;pt<_.length;pt++)e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let pt=0;pt<_.length;pt++){tt.push(r.COLOR_ATTACHMENT0+pt),T.depthBuffer&&tt.push(Ot);let Bt=Lt.__ignoreDepthValues!==void 0?Lt.__ignoreDepthValues:!1;if(Bt===!1&&(T.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),T.stencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),ut&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Lt.__webglColorRenderbuffer[pt]),Bt===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[Ot]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[Ot])),ut){let at=n.get(_[pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,at,0)}r.blitFramebuffer(0,0,G,$,0,0,G,$,st,r.NEAREST),c&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,tt)}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ut)for(let pt=0;pt<_.length;pt++){e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.RENDERBUFFER,Lt.__webglColorRenderbuffer[pt]);let Bt=n.get(_[pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pt,r.TEXTURE_2D,Bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}}function it(T){return Math.min(i.maxSamples,T.samples)}function ft(T){let _=n.get(T);return o&&T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function lt(T){let _=a.render.frame;u.get(T)!==_&&(u.set(T,_),T.update())}function bt(T,_){let G=T.colorSpace,$=T.format,st=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Vo||G!==mi&&G!==ri&&(ee.getTransfer(G)===ae?o===!1?t.has("EXT_sRGB")===!0&&$===xn?(T.format=Vo,T.minFilter=Ve,T.generateMipmaps=!1):_=Kr.sRGBToLinear(_):($!==xn||st!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),_}function Pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=W,this.resetTextureUnits=P,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=Y,this.setTextureCube=rt,this.rebindTextures=z,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=ft}function nx(r,t,e){let n=e.isWebGL2;function i(s,a=ri){let o,l=ee.getTransfer(a);if(s===ci)return r.UNSIGNED_BYTE;if(s===tu)return r.UNSIGNED_SHORT_4_4_4_4;if(s===eu)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Zf)return r.BYTE;if(s===Kf)return r.SHORT;if(s===Nl)return r.UNSIGNED_SHORT;if(s===Qh)return r.INT;if(s===ai)return r.UNSIGNED_INT;if(s===Tn)return r.FLOAT;if(s===_n)return n?r.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===Jf)return r.ALPHA;if(s===xn)return r.RGBA;if(s===jf)return r.LUMINANCE;if(s===Qf)return r.LUMINANCE_ALPHA;if(s===zi)return r.DEPTH_COMPONENT;if(s===vs)return r.DEPTH_STENCIL;if(s===Vo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===nu)return r.RED;if(s===iu)return r.RED_INTEGER;if(s===td)return r.RG;if(s===su)return r.RG_INTEGER;if(s===ru)return r.RGBA_INTEGER;if(s===to||s===eo||s===no||s===io)if(l===ae)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===to)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===eo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===no)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===to)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===eo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===no)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===io)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===wc||s===Sc||s===Ec||s===Tc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===wc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Sc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ec)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Tc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===au)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Ac||s===Rc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Ac)return l===ae?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===Rc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Cc||s===Pc||s===Ic||s===Lc||s===Dc||s===Uc||s===zc||s===Nc||s===kc||s===Fc||s===Oc||s===Bc||s===Hc||s===Gc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Cc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Pc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ic)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Lc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Dc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Uc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===zc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Nc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===kc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Fc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Oc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Bc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Hc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Gc)return l===ae?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===so||s===Vc||s===Wc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(s===so)return l===ae?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Wc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ed||s===Xc||s===qc||s===Yc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(s===so)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Xc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===qc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Yc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ui?n?r.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var il=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},te=class extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}},ix={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ix)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rx=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new qe,s=t.properties.get(i);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new re({extensions:{fragDepth:!0},vertexShader:sx,fragmentShader:rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new zt(new ln(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},rl=class extends ui{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,x=new sl,m=e.getContextAttributes(),p=null,b=null,v=[],S=[],M=new ot,E=null,A=new ze;A.layers.enable(1),A.viewport=new he;let L=new ze;L.layers.enable(2),L.viewport=new he;let B=[A,L],y=new il;y.layers.enable(1),y.layers.enable(2);let R=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let nt=v[H];return nt===void 0&&(nt=new qs,v[H]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(H){let nt=v[H];return nt===void 0&&(nt=new qs,v[H]=nt),nt.getGripSpace()},this.getHand=function(H){let nt=v[H];return nt===void 0&&(nt=new qs,v[H]=nt),nt.getHandSpace()};function j(H){let nt=S.indexOf(H.inputSource);if(nt===-1)return;let gt=v[nt];gt!==void 0&&(gt.update(H.inputSource,H.frame,c||a),gt.dispatchEvent({type:H.type,data:H.inputSource}))}function P(){i.removeEventListener("select",j),i.removeEventListener("selectstart",j),i.removeEventListener("selectend",j),i.removeEventListener("squeeze",j),i.removeEventListener("squeezestart",j),i.removeEventListener("squeezeend",j),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",W);for(let H=0;H<v.length;H++){let nt=S[H];nt!==null&&(S[H]=null,v[H].disconnect(nt))}R=null,Z=null,x.reset(),t.setRenderTarget(p),f=null,d=null,u=null,i=null,b=null,Ut.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",j),i.addEventListener("selectstart",j),i.addEventListener("selectend",j),i.addEventListener("squeeze",j),i.addEventListener("squeezestart",j),i.addEventListener("squeezeend",j),i.addEventListener("end",P),i.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(M),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let nt={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Be(f.framebufferWidth,f.framebufferHeight,{format:xn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,gt=null,Ct=null;m.depth&&(Ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?vs:zi,gt=m.stencil?Ui:ai);let Mt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Mt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Be(d.textureWidth,d.textureHeight,{format:xn,type:ci,depthTexture:new aa(d.textureWidth,d.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let vt=t.properties.get(b);vt.__ignoreDepthValues=d.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Ut.setContext(i),Ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function W(H){for(let nt=0;nt<H.removed.length;nt++){let gt=H.removed[nt],Ct=S.indexOf(gt);Ct>=0&&(S[Ct]=null,v[Ct].disconnect(gt))}for(let nt=0;nt<H.added.length;nt++){let gt=H.added[nt],Ct=S.indexOf(gt);if(Ct===-1){for(let vt=0;vt<v.length;vt++)if(vt>=S.length){S.push(gt),Ct=vt;break}else if(S[vt]===null){S[vt]=gt,Ct=vt;break}if(Ct===-1)break}let Mt=v[Ct];Mt&&Mt.connect(gt)}}let V=new C,K=new C;function X(H,nt,gt){V.setFromMatrixPosition(nt.matrixWorld),K.setFromMatrixPosition(gt.matrixWorld);let Ct=V.distanceTo(K),Mt=nt.projectionMatrix.elements,vt=gt.projectionMatrix.elements,Yt=Mt[14]/(Mt[10]-1),At=Mt[14]/(Mt[10]+1),z=(Mt[9]+1)/Mt[5],pe=(Mt[9]-1)/Mt[5],J=(Mt[8]-1)/Mt[0],q=(vt[8]+1)/vt[0],it=Yt*J,ft=Yt*q,lt=Ct/(-J+q),bt=lt*-J;nt.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(bt),H.translateZ(lt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let Pt=Yt+lt,T=At+lt,_=it-bt,G=ft+(Ct-bt),$=z*At/T*Pt,st=pe*At/T*Pt;H.projectionMatrix.makePerspective(_,G,$,st,Pt,T),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function Y(H,nt){nt===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(nt.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;x.texture!==null&&(H.near=x.depthNear,H.far=x.depthFar),y.near=L.near=A.near=H.near,y.far=L.far=A.far=H.far,(R!==y.near||Z!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,Z=y.far,A.near=R,A.far=Z,L.near=R,L.far=Z,A.updateProjectionMatrix(),L.updateProjectionMatrix(),H.updateProjectionMatrix());let nt=H.parent,gt=y.cameras;Y(y,nt);for(let Ct=0;Ct<gt.length;Ct++)Y(gt[Ct],nt);gt.length===2?X(y,A,L):y.projectionMatrix.copy(A.projectionMatrix),rt(H,y,nt)};function rt(H,nt,gt){gt===null?H.matrix.copy(nt.matrixWorld):(H.matrix.copy(gt.matrixWorld),H.matrix.invert(),H.matrix.multiply(nt.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(nt.projectionMatrix),H.projectionMatrixInverse.copy(nt.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Wo*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return x.texture!==null};let et=null;function yt(H,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let gt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Ct=!1;gt.length!==y.cameras.length&&(y.cameras.length=0,Ct=!0);for(let vt=0;vt<gt.length;vt++){let Yt=gt[vt],At=null;if(f!==null)At=f.getViewport(Yt);else{let pe=u.getViewSubImage(d,Yt);At=pe.viewport,vt===0&&(t.setRenderTargetTextures(b,pe.colorTexture,d.ignoreDepthValues?void 0:pe.depthStencilTexture),t.setRenderTarget(b))}let z=B[vt];z===void 0&&(z=new ze,z.layers.enable(vt),z.viewport=new he,B[vt]=z),z.matrix.fromArray(Yt.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(Yt.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(At.x,At.y,At.width,At.height),vt===0&&(y.matrix.copy(z.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Ct===!0&&y.cameras.push(z)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let vt=u.getDepthInformation(gt[0]);vt&&vt.isValid&&vt.texture&&x.init(t,vt,i.renderState)}}for(let gt=0;gt<v.length;gt++){let Ct=S[gt],Mt=v[gt];Ct!==null&&Mt!==void 0&&Mt.update(Ct,nt,c||a)}x.render(t,y),et&&et(H,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let Ut=new fu;Ut.setAnimationLoop(yt),this.setAnimationLoop=function(H){et=H},this.dispose=function(){}}},Ci=new Ye,ax=new ne;function ox(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,uu(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,b,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,S=b.envMapRotation;if(v&&(m.envMap.value=v,Ci.copy(S),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(Ci)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let M=r._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*M,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lx(r,t,e,n){let i={},s={},a=[],o=e.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,v){let S=v.program;n.uniformBlockBinding(b,S)}function c(b,v){let S=i[b.id];S===void 0&&(g(b),S=h(b),i[b.id]=S,b.addEventListener("dispose",m));let M=v.program;n.updateUBOMapping(b,M);let E=t.render.frame;s[b.id]!==E&&(d(b),s[b.id]=E)}function h(b){let v=u();b.__bindingPointIndex=v;let S=r.createBuffer(),M=b.__size,E=b.usage;return r.bindBuffer(r.UNIFORM_BUFFER,S),r.bufferData(r.UNIFORM_BUFFER,M,E),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,S),S}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=i[b.id],S=b.uniforms,M=b.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let E=0,A=S.length;E<A;E++){let L=Array.isArray(S[E])?S[E]:[S[E]];for(let B=0,y=L.length;B<y;B++){let R=L[B];if(f(R,E,B,M)===!0){let Z=R.__offset,j=Array.isArray(R.value)?R.value:[R.value],P=0;for(let W=0;W<j.length;W++){let V=j[W],K=x(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,r.bufferSubData(r.UNIFORM_BUFFER,Z+P,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,P),P+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Z,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(b,v,S,M){let E=b.value,A=v+"_"+S;if(M[A]===void 0)return typeof E=="number"||typeof E=="boolean"?M[A]=E:M[A]=E.clone(),!0;{let L=M[A];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return M[A]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(b){let v=b.uniforms,S=0,M=16;for(let A=0,L=v.length;A<L;A++){let B=Array.isArray(v[A])?v[A]:[v[A]];for(let y=0,R=B.length;y<R;y++){let Z=B[y],j=Array.isArray(Z.value)?Z.value:[Z.value];for(let P=0,W=j.length;P<W;P++){let V=j[P],K=x(V),X=S%M;X!==0&&M-X<K.boundary&&(S+=M-X),Z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=S,S+=K.storage}}}let E=S%M;return E>0&&(S+=M-E),b.__size=S,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let S=a.indexOf(v.__bindingPointIndex);a.splice(S,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function p(){for(let b in i)r.deleteBuffer(i[b]);a=[],i={},s={}}return{bind:l,update:c,dispose:p}}var bs=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this._useLegacyLights=!1,this.toneMapping=li,this.toneMappingExposure=1;let v=this,S=!1,M=0,E=0,A=null,L=-1,B=null,y=new he,R=new he,Z=null,j=new _t(0),P=0,W=e.width,V=e.height,K=1,X=null,Y=null,rt=new he(0,0,W,V),et=new he(0,0,W,V),yt=!1,Ut=new Ks,H=!1,nt=!1,gt=null,Ct=new ne,Mt=new ot,vt=new C,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function At(){return A===null?K:1}let z=n;function pe(w,U){for(let F=0;F<w.length;F++){let O=w[F],N=e.getContext(O,U);if(N!==null)return N}return null}try{let w={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",dt,!1),z===null){let U=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&U.shift(),z=pe(U,w),z===null)throw pe(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let J,q,it,ft,lt,bt,Pt,T,_,G,$,st,tt,Ot,Lt,ut,pt,Bt,at,ye,$t,Rt,wt,St;function Jt(){J=new Sm(z),q=new vm(z,J,t),J.init(q),Rt=new nx(z,J,q),it=new tx(z,J,q),ft=new Am(z),lt=new Gg,bt=new ex(z,J,it,lt,q,Rt,ft),Pt=new ym(v),T=new wm(v),_=new Dd(z,q),wt=new gm(z,J,_,q),G=new Em(z,_,ft,wt),$=new Im(z,G,_,ft),at=new Pm(z,q,bt),ut=new _m(lt),st=new Hg(v,Pt,T,J,q,wt,ut),tt=new ox(v,lt),Ot=new Wg,Lt=new Kg(J,q),Bt=new mm(v,Pt,T,it,$,d,l),pt=new Qg(v,$,q),St=new lx(z,ft,q,it),ye=new xm(z,J,ft,q),$t=new Tm(z,J,ft,q),ft.programs=st.programs,v.capabilities=q,v.extensions=J,v.properties=lt,v.renderLists=Ot,v.shadowMap=pt,v.state=it,v.info=ft}Jt();let kt=new rl(v,z);this.xr=kt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=J.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=J.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(w){w!==void 0&&(K=w,this.setSize(W,V,!1))},this.getSize=function(w){return w.set(W,V)},this.setSize=function(w,U,F=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=w,V=U,e.width=Math.floor(w*K),e.height=Math.floor(U*K),F===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(W*K,V*K).floor()},this.setDrawingBufferSize=function(w,U,F){W=w,V=U,K=F,e.width=Math.floor(w*F),e.height=Math.floor(U*F),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(y)},this.getViewport=function(w){return w.copy(rt)},this.setViewport=function(w,U,F,O){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,U,F,O),it.viewport(y.copy(rt).multiplyScalar(K).round())},this.getScissor=function(w){return w.copy(et)},this.setScissor=function(w,U,F,O){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,U,F,O),it.scissor(R.copy(et).multiplyScalar(K).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(w){it.setScissorTest(yt=w)},this.setOpaqueSort=function(w){X=w},this.setTransparentSort=function(w){Y=w},this.getClearColor=function(w){return w.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(w=!0,U=!0,F=!0){let O=0;if(w){let N=!1;if(A!==null){let xt=A.texture.format;N=xt===ru||xt===su||xt===iu}if(N){let xt=A.texture.type,Et=xt===ci||xt===ai||xt===Nl||xt===Ui||xt===tu||xt===eu,It=Bt.getClearColor(),Dt=Bt.getClearAlpha(),qt=It.r,Nt=It.g,Ft=It.b;Et?(f[0]=qt,f[1]=Nt,f[2]=Ft,f[3]=Dt,z.clearBufferuiv(z.COLOR,0,f)):(g[0]=qt,g[1]=Nt,g[2]=Ft,g[3]=Dt,z.clearBufferiv(z.COLOR,0,g))}else O|=z.COLOR_BUFFER_BIT}U&&(O|=z.DEPTH_BUFFER_BIT),F&&(O|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Ot.dispose(),Lt.dispose(),lt.dispose(),Pt.dispose(),T.dispose(),$.dispose(),wt.dispose(),St.dispose(),st.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",nn),kt.removeEventListener("sessionend",le),gt&&(gt.dispose(),gt=null),Fe.stop()};function ue(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let w=ft.autoReset,U=pt.enabled,F=pt.autoUpdate,O=pt.needsUpdate,N=pt.type;Jt(),ft.autoReset=w,pt.enabled=U,pt.autoUpdate=F,pt.needsUpdate=O,pt.type=N}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function k(w){let U=w.target;U.removeEventListener("dispose",k),ct(U)}function ct(w){mt(w),lt.remove(w)}function mt(w){let U=lt.get(w).programs;U!==void 0&&(U.forEach(function(F){st.releaseProgram(F)}),w.isShaderMaterial&&st.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,F,O,N,xt){U===null&&(U=Yt);let Et=N.isMesh&&N.matrixWorld.determinant()<0,It=uf(w,U,F,O,N);it.setMaterial(O,Et);let Dt=F.index,qt=1;if(O.wireframe===!0){if(Dt=G.getWireframeAttribute(F),Dt===void 0)return;qt=2}let Nt=F.drawRange,Ft=F.attributes.position,xe=Nt.start*qt,Ke=(Nt.start+Nt.count)*qt;xt!==null&&(xe=Math.max(xe,xt.start*qt),Ke=Math.min(Ke,(xt.start+xt.count)*qt)),Dt!==null?(xe=Math.max(xe,0),Ke=Math.min(Ke,Dt.count)):Ft!=null&&(xe=Math.max(xe,0),Ke=Math.min(Ke,Ft.count));let Ee=Ke-xe;if(Ee<0||Ee===1/0)return;wt.setup(N,O,It,F,Dt);let zn,me=ye;if(Dt!==null&&(zn=_.get(Dt),me=$t,me.setIndex(zn)),N.isMesh)O.wireframe===!0?(it.setLineWidth(O.wireframeLinewidth*At()),me.setMode(z.LINES)):me.setMode(z.TRIANGLES);else if(N.isLine){let Ht=O.linewidth;Ht===void 0&&(Ht=1),it.setLineWidth(Ht*At()),N.isLineSegments?me.setMode(z.LINES):N.isLineLoop?me.setMode(z.LINE_LOOP):me.setMode(z.LINE_STRIP)}else N.isPoints?me.setMode(z.POINTS):N.isSprite&&me.setMode(z.TRIANGLES);if(N.isBatchedMesh)me.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else if(N.isInstancedMesh)me.renderInstances(xe,Ee,N.count);else if(F.isInstancedBufferGeometry){let Ht=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Wa=Math.min(F.instanceCount,Ht);me.renderInstances(xe,Ee,Wa)}else me.render(xe,Ee)};function Zt(w,U,F){w.transparent===!0&&w.side===mn&&w.forceSinglePass===!1?(w.side=Xe,w.needsUpdate=!0,hr(w,U,F),w.side=hi,w.needsUpdate=!0,hr(w,U,F),w.side=mn):hr(w,U,F)}this.compile=function(w,U,F=null){F===null&&(F=w),m=Lt.get(F),m.init(),b.push(m),F.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),w!==F&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights(v._useLegacyLights);let O=new Set;return w.traverse(function(N){let xt=N.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let It=xt[Et];Zt(It,F,N),O.add(It)}else Zt(xt,F,N),O.add(xt)}),b.pop(),m=null,O},this.compileAsync=function(w,U,F=null){let O=this.compile(w,U,F);return new Promise(N=>{function xt(){if(O.forEach(function(Et){lt.get(Et).currentProgram.isReady()&&O.delete(Et)}),O.size===0){N(w);return}setTimeout(xt,10)}J.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let oe=null;function Re(w){oe&&oe(w)}function nn(){Fe.stop()}function le(){Fe.start()}let Fe=new fu;Fe.setAnimationLoop(Re),typeof self<"u"&&Fe.setContext(self),this.setAnimationLoop=function(w){oe=w,kt.setAnimationLoop(w),w===null?Fe.stop():Fe.start()},kt.addEventListener("sessionstart",nn),kt.addEventListener("sessionend",le),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(U),U=kt.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,U,A),m=Lt.get(w,b.length),m.init(),b.push(m),Ct.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Ut.setFromProjectionMatrix(Ct),nt=this.localClippingEnabled,H=ut.init(this.clippingPlanes,nt),x=Ot.get(w,p.length),x.init(),p.push(x),wn(w,U,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(X,Y),this.info.render.frame++,H===!0&&ut.beginShadows();let F=m.state.shadowsArray;if(pt.render(F,w,U),H===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),(kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1)&&Bt.render(x,w),m.setupLights(v._useLegacyLights),U.isArrayCamera){let O=U.cameras;for(let N=0,xt=O.length;N<xt;N++){let Et=O[N];sc(x,w,Et,Et.viewport)}}else sc(x,w,U);A!==null&&(bt.updateMultisampleRenderTarget(A),bt.updateRenderTargetMipmap(A)),w.isScene===!0&&w.onAfterRender(v,w,U),wt.resetDefaultState(),L=-1,B=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function wn(w,U,F,O){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)F=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ut.intersectsSprite(w)){O&&vt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ct);let Et=$.update(w),It=w.material;It.visible&&x.push(w,Et,It,F,vt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ut.intersectsObject(w))){let Et=$.update(w),It=w.material;if(O&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),vt.copy(w.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),vt.copy(Et.boundingSphere.center)),vt.applyMatrix4(w.matrixWorld).applyMatrix4(Ct)),Array.isArray(It)){let Dt=Et.groups;for(let qt=0,Nt=Dt.length;qt<Nt;qt++){let Ft=Dt[qt],xe=It[Ft.materialIndex];xe&&xe.visible&&x.push(w,Et,xe,F,vt.z,Ft)}}else It.visible&&x.push(w,Et,It,F,vt.z,null)}}let xt=w.children;for(let Et=0,It=xt.length;Et<It;Et++)wn(xt[Et],U,F,O)}function sc(w,U,F,O){let N=w.opaque,xt=w.transmissive,Et=w.transparent;m.setupLightsView(F),H===!0&&ut.setGlobalState(v.clippingPlanes,F),xt.length>0&&hf(N,xt,U,F),O&&it.viewport(y.copy(O)),N.length>0&&cr(N,U,F),xt.length>0&&cr(xt,U,F),Et.length>0&&cr(Et,U,F),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function hf(w,U,F,O){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;let xt=q.isWebGL2;gt===null&&(gt=new Be(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?_n:ci,minFilter:Di,samples:xt?4:0})),v.getDrawingBufferSize(Mt),xt?gt.setSize(Mt.x,Mt.y):gt.setSize(Xo(Mt.x),Xo(Mt.y));let Et=v.getRenderTarget();v.setRenderTarget(gt),v.getClearColor(j),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear();let It=v.toneMapping;v.toneMapping=li,cr(w,F,O),bt.updateMultisampleRenderTarget(gt),bt.updateRenderTargetMipmap(gt);let Dt=!1;for(let qt=0,Nt=U.length;qt<Nt;qt++){let Ft=U[qt],xe=Ft.object,Ke=Ft.geometry,Ee=Ft.material,zn=Ft.group;if(Ee.side===mn&&xe.layers.test(O.layers)){let me=Ee.side;Ee.side=Xe,Ee.needsUpdate=!0,rc(xe,F,O,Ke,Ee,zn),Ee.side=me,Ee.needsUpdate=!0,Dt=!0}}Dt===!0&&(bt.updateMultisampleRenderTarget(gt),bt.updateRenderTargetMipmap(gt)),v.setRenderTarget(Et),v.setClearColor(j,P),v.toneMapping=It}function cr(w,U,F){let O=U.isScene===!0?U.overrideMaterial:null;for(let N=0,xt=w.length;N<xt;N++){let Et=w[N],It=Et.object,Dt=Et.geometry,qt=O===null?Et.material:O,Nt=Et.group;It.layers.test(F.layers)&&rc(It,U,F,Dt,qt,Nt)}}function rc(w,U,F,O,N,xt){w.onBeforeRender(v,U,F,O,N,xt),w.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,U,F,O,w,xt),N.transparent===!0&&N.side===mn&&N.forceSinglePass===!1?(N.side=Xe,N.needsUpdate=!0,v.renderBufferDirect(F,U,O,N,w,xt),N.side=hi,N.needsUpdate=!0,v.renderBufferDirect(F,U,O,N,w,xt),N.side=mn):v.renderBufferDirect(F,U,O,N,w,xt),w.onAfterRender(v,U,F,O,N,xt)}function hr(w,U,F){U.isScene!==!0&&(U=Yt);let O=lt.get(w),N=m.state.lights,xt=m.state.shadowsArray,Et=N.state.version,It=st.getParameters(w,N.state,xt,U,F),Dt=st.getProgramCacheKey(It),qt=O.programs;O.environment=w.isMeshStandardMaterial?U.environment:null,O.fog=U.fog,O.envMap=(w.isMeshStandardMaterial?T:Pt).get(w.envMap||O.environment),O.envMapRotation=O.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",k),qt=new Map,O.programs=qt);let Nt=qt.get(Dt);if(Nt!==void 0){if(O.currentProgram===Nt&&O.lightsStateVersion===Et)return oc(w,It),Nt}else It.uniforms=st.getUniforms(w),w.onBuild(F,It,v),w.onBeforeCompile(It,v),Nt=st.acquireProgram(It,Dt),qt.set(Dt,Nt),O.uniforms=It.uniforms;let Ft=O.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ft.clippingPlanes=ut.uniform),oc(w,It),O.needsLights=df(w),O.lightsStateVersion=Et,O.needsLights&&(Ft.ambientLightColor.value=N.state.ambient,Ft.lightProbe.value=N.state.probe,Ft.directionalLights.value=N.state.directional,Ft.directionalLightShadows.value=N.state.directionalShadow,Ft.spotLights.value=N.state.spot,Ft.spotLightShadows.value=N.state.spotShadow,Ft.rectAreaLights.value=N.state.rectArea,Ft.ltc_1.value=N.state.rectAreaLTC1,Ft.ltc_2.value=N.state.rectAreaLTC2,Ft.pointLights.value=N.state.point,Ft.pointLightShadows.value=N.state.pointShadow,Ft.hemisphereLights.value=N.state.hemi,Ft.directionalShadowMap.value=N.state.directionalShadowMap,Ft.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ft.spotShadowMap.value=N.state.spotShadowMap,Ft.spotLightMatrix.value=N.state.spotLightMatrix,Ft.spotLightMap.value=N.state.spotLightMap,Ft.pointShadowMap.value=N.state.pointShadowMap,Ft.pointShadowMatrix.value=N.state.pointShadowMatrix),O.currentProgram=Nt,O.uniformsList=null,Nt}function ac(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=ms.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function oc(w,U){let F=lt.get(w);F.outputColorSpace=U.outputColorSpace,F.batching=U.batching,F.instancing=U.instancing,F.instancingColor=U.instancingColor,F.instancingMorph=U.instancingMorph,F.skinning=U.skinning,F.morphTargets=U.morphTargets,F.morphNormals=U.morphNormals,F.morphColors=U.morphColors,F.morphTargetsCount=U.morphTargetsCount,F.numClippingPlanes=U.numClippingPlanes,F.numIntersection=U.numClipIntersection,F.vertexAlphas=U.vertexAlphas,F.vertexTangents=U.vertexTangents,F.toneMapping=U.toneMapping}function uf(w,U,F,O,N){U.isScene!==!0&&(U=Yt),bt.resetTextureUnits();let xt=U.fog,Et=O.isMeshStandardMaterial?U.environment:null,It=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:mi,Dt=(O.isMeshStandardMaterial?T:Pt).get(O.envMap||Et),qt=O.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Nt=!!F.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ft=!!F.morphAttributes.position,xe=!!F.morphAttributes.normal,Ke=!!F.morphAttributes.color,Ee=li;O.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=v.toneMapping);let zn=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,me=zn!==void 0?zn.length:0,Ht=lt.get(O),Wa=m.state.lights;if(H===!0&&(nt===!0||w!==B)){let sn=w===B&&O.id===L;ut.setState(O,w,sn)}let fe=!1;O.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Wa.state.version||Ht.outputColorSpace!==It||N.isBatchedMesh&&Ht.batching===!1||!N.isBatchedMesh&&Ht.batching===!0||N.isInstancedMesh&&Ht.instancing===!1||!N.isInstancedMesh&&Ht.instancing===!0||N.isSkinnedMesh&&Ht.skinning===!1||!N.isSkinnedMesh&&Ht.skinning===!0||N.isInstancedMesh&&Ht.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ht.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ht.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ht.instancingMorph===!1&&N.morphTexture!==null||Ht.envMap!==Dt||O.fog===!0&&Ht.fog!==xt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ut.numPlanes||Ht.numIntersection!==ut.numIntersection)||Ht.vertexAlphas!==qt||Ht.vertexTangents!==Nt||Ht.morphTargets!==Ft||Ht.morphNormals!==xe||Ht.morphColors!==Ke||Ht.toneMapping!==Ee||q.isWebGL2===!0&&Ht.morphTargetsCount!==me)&&(fe=!0):(fe=!0,Ht.__version=O.version);let vi=Ht.currentProgram;fe===!0&&(vi=hr(O,U,N));let lc=!1,Is=!1,Xa=!1,Le=vi.getUniforms(),_i=Ht.uniforms;if(it.useProgram(vi.program)&&(lc=!0,Is=!0,Xa=!0),O.id!==L&&(L=O.id,Is=!0),lc||B!==w){Le.setValue(z,"projectionMatrix",w.projectionMatrix),Le.setValue(z,"viewMatrix",w.matrixWorldInverse);let sn=Le.map.cameraPosition;sn!==void 0&&sn.setValue(z,vt.setFromMatrixPosition(w.matrixWorld)),q.logarithmicDepthBuffer&&Le.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Le.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),B!==w&&(B=w,Is=!0,Xa=!0)}if(N.isSkinnedMesh){Le.setOptional(z,N,"bindMatrix"),Le.setOptional(z,N,"bindMatrixInverse");let sn=N.skeleton;sn&&(q.floatVertexTextures?(sn.boneTexture===null&&sn.computeBoneTexture(),Le.setValue(z,"boneTexture",sn.boneTexture,bt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}N.isBatchedMesh&&(Le.setOptional(z,N,"batchingTexture"),Le.setValue(z,"batchingTexture",N._matricesTexture,bt));let qa=F.morphAttributes;if((qa.position!==void 0||qa.normal!==void 0||qa.color!==void 0&&q.isWebGL2===!0)&&at.update(N,F,vi),(Is||Ht.receiveShadow!==N.receiveShadow)&&(Ht.receiveShadow=N.receiveShadow,Le.setValue(z,"receiveShadow",N.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(_i.envMap.value=Dt,_i.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Is&&(Le.setValue(z,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&ff(_i,Xa),xt&&O.fog===!0&&tt.refreshFogUniforms(_i,xt),tt.refreshMaterialUniforms(_i,O,K,V,gt),ms.upload(z,ac(Ht),_i,bt)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ms.upload(z,ac(Ht),_i,bt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Le.setValue(z,"center",N.center),Le.setValue(z,"modelViewMatrix",N.modelViewMatrix),Le.setValue(z,"normalMatrix",N.normalMatrix),Le.setValue(z,"modelMatrix",N.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let sn=O.uniformsGroups;for(let Ya=0,pf=sn.length;Ya<pf;Ya++)if(q.isWebGL2){let cc=sn[Ya];St.update(cc,vi),St.bind(cc,vi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return vi}function ff(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function df(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(w,U,F){lt.get(w.texture).__webglTexture=U,lt.get(w.depthTexture).__webglTexture=F;let O=lt.get(w);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=F===void 0,O.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let F=lt.get(w);F.__webglFramebuffer=U,F.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,F=0){A=w,M=U,E=F;let O=!0,N=null,xt=!1,Et=!1;if(w){let Dt=lt.get(w);Dt.__useDefaultFramebuffer!==void 0?(it.bindFramebuffer(z.FRAMEBUFFER,null),O=!1):Dt.__webglFramebuffer===void 0?bt.setupRenderTarget(w):Dt.__hasExternalTextures&&bt.rebindTextures(w,lt.get(w.texture).__webglTexture,lt.get(w.depthTexture).__webglTexture);let qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Et=!0);let Nt=lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Nt[U])?N=Nt[U][F]:N=Nt[U],xt=!0):q.isWebGL2&&w.samples>0&&bt.useMultisampledRTT(w)===!1?N=lt.get(w).__webglMultisampledFramebuffer:Array.isArray(Nt)?N=Nt[F]:N=Nt,y.copy(w.viewport),R.copy(w.scissor),Z=w.scissorTest}else y.copy(rt).multiplyScalar(K).floor(),R.copy(et).multiplyScalar(K).floor(),Z=yt;if(it.bindFramebuffer(z.FRAMEBUFFER,N)&&q.drawBuffers&&O&&it.drawBuffers(w,N),it.viewport(y),it.scissor(R),it.setScissorTest(Z),xt){let Dt=lt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,Dt.__webglTexture,F)}else if(Et){let Dt=lt.get(w.texture),qt=U||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.__webglTexture,F||0,qt)}L=-1},this.readRenderTargetPixels=function(w,U,F,O,N,xt,Et){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(It=It[Et]),It){it.bindFramebuffer(z.FRAMEBUFFER,It);try{let Dt=w.texture,qt=Dt.format,Nt=Dt.type;if(qt!==xn&&Rt.convert(qt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ft=Nt===_n&&(J.has("EXT_color_buffer_half_float")||q.isWebGL2&&J.has("EXT_color_buffer_float"));if(Nt!==ci&&Rt.convert(Nt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Nt===Tn&&(q.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!Ft){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-O&&F>=0&&F<=w.height-N&&z.readPixels(U,F,O,N,Rt.convert(qt),Rt.convert(Nt),xt)}finally{let Dt=A!==null?lt.get(A).__webglFramebuffer:null;it.bindFramebuffer(z.FRAMEBUFFER,Dt)}}},this.copyFramebufferToTexture=function(w,U,F=0){let O=Math.pow(2,-F),N=Math.floor(U.image.width*O),xt=Math.floor(U.image.height*O);bt.setTexture2D(U,0),z.copyTexSubImage2D(z.TEXTURE_2D,F,0,0,w.x,w.y,N,xt),it.unbindTexture()},this.copyTextureToTexture=function(w,U,F,O=0){let N=U.image.width,xt=U.image.height,Et=Rt.convert(F.format),It=Rt.convert(F.type);bt.setTexture2D(F,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment),U.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,O,w.x,w.y,N,xt,Et,It,U.image.data):U.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,O,w.x,w.y,U.mipmaps[0].width,U.mipmaps[0].height,Et,U.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,O,w.x,w.y,Et,It,U.image),O===0&&F.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),it.unbindTexture()},this.copyTextureToTexture3D=function(w,U,F,O,N=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xt=Math.round(w.max.x-w.min.x),Et=Math.round(w.max.y-w.min.y),It=w.max.z-w.min.z+1,Dt=Rt.convert(O.format),qt=Rt.convert(O.type),Nt;if(O.isData3DTexture)bt.setTexture3D(O,0),Nt=z.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)bt.setTexture2DArray(O,0),Nt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Ft=z.getParameter(z.UNPACK_ROW_LENGTH),xe=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Ke=z.getParameter(z.UNPACK_SKIP_PIXELS),Ee=z.getParameter(z.UNPACK_SKIP_ROWS),zn=z.getParameter(z.UNPACK_SKIP_IMAGES),me=F.isCompressedTexture?F.mipmaps[N]:F.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,me.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,me.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,w.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,w.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,w.min.z),F.isDataTexture||F.isData3DTexture?z.texSubImage3D(Nt,N,U.x,U.y,U.z,xt,Et,It,Dt,qt,me.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,N,U.x,U.y,U.z,xt,Et,It,Dt,me.data):z.texSubImage3D(Nt,N,U.x,U.y,U.z,xt,Et,It,Dt,qt,me),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ft),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,xe),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Ke),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ee),z.pixelStorei(z.UNPACK_SKIP_IMAGES,zn),N===0&&O.generateMipmaps&&z.generateMipmap(Nt),it.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?bt.setTextureCube(w,0):w.isData3DTexture?bt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?bt.setTexture2DArray(w,0):bt.setTexture2D(w,0),it.unbindTexture()},this.resetState=function(){M=0,E=0,A=null,it.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Fl?"display-p3":"srgb",e.unpackColorSpace=ee.workingColorSpace===Sa?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},al=class extends bs{};al.prototype.isWebGL1Renderer=!0;var oa=class r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new _t(t),this.near=e,this.far=n}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},la=class extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ol=class extends qe{constructor(t=null,e=1,n=1,i,s,a,o,l,c=Ce,h=Ce,u,d){super(null,a,o,l,c,h,i,s,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hs=new ne,Bh=new ne,kr=[],Hh=new Yn,cx=new ne,Vs=new zt,Ws=new fi,Ms=class extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Hh.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Ws.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),t.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,hs),Bh.multiplyMatrices(n,hs),Vs.matrixWorld=Bh,Vs.raycast(t,kr);for(let a=0,o=kr.length;a<o;a++){let l=kr[a];l.instanceId=s,l.object=this,e.push(l)}kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ol(new Float32Array(i*this.count),i,this.count,nu,Tn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ll=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gh=new ne,cl=new Qr,Fr=new fi,Or=new C,ca=class extends Ne{constructor(t=new ve,e=new ll){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(i),Fr.radius+=s,t.ray.intersectsSphere(Fr)===!1)return;Gh.copy(i).invert(),cl.copy(t.ray).applyMatrix4(Gh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);Or.fromBufferAttribute(u,m),Vh(Or,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Or.fromBufferAttribute(u,g),Vh(Or,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Vh(r,t,e,n,i,s,a){let o=cl.distanceSqToPoint(r);if(o<e){let l=new C;cl.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,object:a})}}var ws=class extends qe{constructor(t,e,n,i,s,a,o,l,c){super(t,e,n,i,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,s=n.length,a;e?a=e:a=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(s-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let a=this.getPoint(i),o=this.getPoint(s),l=e||(a.isVector2?new ot:new C);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new C,i=[],s=[],a=[],o=new C,l=new ne;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new C)}s[0]=new C,a[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),a[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Pe(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Pe(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),a[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},js=class extends cn{constructor(t=0,e=0,n=1,i=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=i;for(;s>i;)s-=i;s<Number.EPSILON&&(a?s=0:s=i),this.aClockwise===!0&&!a&&(s===i?s=-i:s=s-i);let o=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hl=class extends js{constructor(t,e,n,i,s,a){super(t,e,n,n,i,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let r=0,t=0,e=0,n=0;function i(s,a,o,l){r=s,t=o,e=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){i(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return r+t*s+e*a+n*o}}}var Br=new C,Do=new Bl,Uo=new Bl,zo=new Bl,ul=class extends cn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,s=i.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%s]:(Br.subVectors(i[0],i[1]).add(i[0]),c=Br);let u=i[o%s],d=i[(o+1)%s];if(this.closed||o+2<s?h=i[(o+2)%s]:(Br.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=Br),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Do.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Uo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),zo.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Do.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Uo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),zo.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Do.calc(l),Uo.calc(l),zo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wh(r,t,e,n,i){let s=(n-t)*.5,a=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+s+a)*l+(-3*e+3*n-2*s-a)*o+s*r+e}function hx(r,t){let e=1-r;return e*e*t}function ux(r,t){return 2*(1-r)*r*t}function fx(r,t){return r*r*t}function Ys(r,t,e,n){return hx(r,t)+ux(r,e)+fx(r,n)}function dx(r,t){let e=1-r;return e*e*e*t}function px(r,t){let e=1-r;return 3*e*e*r*t}function mx(r,t){return 3*(1-r)*r*r*t}function gx(r,t){return r*r*r*t}function $s(r,t,e,n,i){return dx(r,t)+px(r,e)+mx(r,n)+gx(r,i)}var ha=class extends cn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set($s(t,i.x,s.x,a.x,o.x),$s(t,i.y,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends cn{constructor(t=new C,e=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set($s(t,i.x,s.x,a.x,o.x),$s(t,i.y,s.y,a.y,o.y),$s(t,i.z,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ua=class extends cn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dl=class extends cn{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends cn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ys(t,i.x,s.x,a.x),Ys(t,i.y,s.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends cn{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,a=this.v2;return n.set(Ys(t,i.x,s.x,a.x),Ys(t,i.y,s.y,a.y),Ys(t,i.z,s.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,s=(i.length-1)*t,a=Math.floor(s),o=s-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Wh(o,l.x,c.x,h.x,u.x),Wh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},Xh=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:ul,CubicBezierCurve:ha,CubicBezierCurve3:fl,EllipseCurve:js,LineCurve:ua,LineCurve3:dl,QuadraticBezierCurve:fa,QuadraticBezierCurve3:pl,SplineCurve:da}),ml=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;for(;s<i.length;){if(i[s]>=n){let a=i[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let a=s[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Xh[i.type]().fromJSON(i))}return this}},gl=class extends ml{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ua(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new fa(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,a){let o=new ha(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new da(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,s,a),this}absarc(t,e,n,i,s,a){return this.absellipse(t,e,n,n,i,s,a),this}ellipse(t,e,n,i,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,a,o,l),this}absellipse(t,e,n,i,s,a,o,l){let c=new js(t,e,n,i,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xl=class r extends ve{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Pe(i,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/e,u=new C,d=new ot,f=new C,g=new C,x=new C,m=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let b=0;b<=e;b++){let v=n+b*h*i,S=Math.sin(v),M=Math.cos(v);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*M,a.push(u.x,u.y,u.z),d.x=b/e,d.y=E/(t.length-1),o.push(d.x,d.y);let A=l[3*E+0]*S,L=l[3*E+1],B=l[3*E+0]*M;c.push(A,L,B)}}for(let b=0;b<e;b++)for(let v=0;v<t.length-1;v++){let S=v+b*t.length,M=S,E=S+t.length,A=S+t.length+1,L=S+1;s.push(M,E,L),s.push(A,L,E)}this.setIndex(s),this.setAttribute("position",new jt(a,3)),this.setAttribute("uv",new jt(o,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.points,t.segments,t.phiStart,t.phiLength)}},ki=class r extends xl{constructor(t=1,e=1,n=4,i=8){let s=new gl;s.absarc(0,-e/2,t,Math.PI*1.5,0),s.absarc(0,e/2,t,0,Math.PI*.5),super(s.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new r(t.radius,t.length,t.capSegments,t.radialSegments)}},Fi=class r extends ve{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],a=[],o=[],l=[],c=new C,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cn=class r extends ve{constructor(t=1,e=1,n=1,i=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,x=[],m=n/2,p=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(d,3)),this.setAttribute("uv",new jt(f,2));function b(){let S=new C,M=new C,E=0,A=(e-t)/n;for(let L=0;L<=s;L++){let B=[],y=L/s,R=y*(e-t)+t;for(let Z=0;Z<=i;Z++){let j=Z/i,P=j*l+o,W=Math.sin(P),V=Math.cos(P);M.x=R*W,M.y=-y*n+m,M.z=R*V,u.push(M.x,M.y,M.z),S.set(W,A,V).normalize(),d.push(S.x,S.y,S.z),f.push(j,1-y),B.push(g++)}x.push(B)}for(let L=0;L<i;L++)for(let B=0;B<s;B++){let y=x[B][L],R=x[B+1][L],Z=x[B+1][L+1],j=x[B][L+1];h.push(y,R,j),h.push(R,Z,j),E+=6}c.addGroup(p,E,0),p+=E}function v(S){let M=g,E=new ot,A=new C,L=0,B=S===!0?t:e,y=S===!0?1:-1;for(let Z=1;Z<=i;Z++)u.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),g++;let R=g;for(let Z=0;Z<=i;Z++){let P=Z/i*l+o,W=Math.cos(P),V=Math.sin(P);A.x=B*V,A.y=m*y,A.z=B*W,u.push(A.x,A.y,A.z),d.push(0,y,0),E.x=W*.5+.5,E.y=V*.5*y+.5,f.push(E.x,E.y),g++}for(let Z=0;Z<i;Z++){let j=M+Z,P=R+Z;S===!0?h.push(P,P+1,j):h.push(P+1,P,j),L+=3}c.addGroup(p,L,S===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class r extends Cn{constructor(t=1,e=1,n=32,i=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class r extends ve{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],a=[];o(i),c(n),h(),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(s.slice(),3)),this.setAttribute("uv",new jt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new C,S=new C,M=new C;for(let E=0;E<e.length;E+=3)f(e[E+0],v),f(e[E+1],S),f(e[E+2],M),l(v,S,M,b)}function l(b,v,S,M){let E=M+1,A=[];for(let L=0;L<=E;L++){A[L]=[];let B=b.clone().lerp(S,L/E),y=v.clone().lerp(S,L/E),R=E-L;for(let Z=0;Z<=R;Z++)Z===0&&L===E?A[L][Z]=B:A[L][Z]=B.clone().lerp(y,Z/R)}for(let L=0;L<E;L++)for(let B=0;B<2*(E-L)-1;B++){let y=Math.floor(B/2);B%2===0?(d(A[L][y+1]),d(A[L+1][y]),d(A[L][y])):(d(A[L][y+1]),d(A[L+1][y+1]),d(A[L+1][y]))}}function c(b){let v=new C;for(let S=0;S<s.length;S+=3)v.x=s[S+0],v.y=s[S+1],v.z=s[S+2],v.normalize().multiplyScalar(b),s[S+0]=v.x,s[S+1]=v.y,s[S+2]=v.z}function h(){let b=new C;for(let v=0;v<s.length;v+=3){b.x=s[v+0],b.y=s[v+1],b.z=s[v+2];let S=m(b)/2/Math.PI+.5,M=p(b)/Math.PI+.5;a.push(S,1-M)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){let v=a[b+0],S=a[b+2],M=a[b+4],E=Math.max(v,S,M),A=Math.min(v,S,M);E>.9&&A<.1&&(v<.2&&(a[b+0]+=1),S<.2&&(a[b+2]+=1),M<.2&&(a[b+4]+=1))}}function d(b){s.push(b.x,b.y,b.z)}function f(b,v){let S=b*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function g(){let b=new C,v=new C,S=new C,M=new C,E=new ot,A=new ot,L=new ot;for(let B=0,y=0;B<s.length;B+=9,y+=6){b.set(s[B+0],s[B+1],s[B+2]),v.set(s[B+3],s[B+4],s[B+5]),S.set(s[B+6],s[B+7],s[B+8]),E.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),L.set(a[y+4],a[y+5]),M.copy(b).add(v).add(S).divideScalar(3);let R=m(M);x(E,y+0,b,R),x(A,y+2,v,R),x(L,y+4,S,R)}}function x(b,v,S,M){M<0&&b.x===1&&(a[v]=b.x-1),S.x===0&&S.z===0&&(a[v]=M/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.details)}};var $n=class r extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},ga=class r extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},yn=class r extends ve{constructor(t=.5,e=1,n=32,i=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/i,f=new C,g=new ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=s+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let b=p+m,v=b,S=b+n+1,M=b+n+2,E=b+1;o.push(v,S,E),o.push(S,M,E)}}this.setIndex(o),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(c,3)),this.setAttribute("uv",new jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Zn=class r extends ve{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,d=new C,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let b=[],v=p/n,S=0;p===0&&a===0?S=.5/e:p===n&&l===Math.PI&&(S=-.5/e);for(let M=0;M<=e;M++){let E=M/e;u.x=-t*Math.cos(i+E*s)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(i+E*s)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+S,1-v),b.push(c++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let v=h[p][b+1],S=h[p][b],M=h[p+1][b],E=h[p+1][b+1];(p!==0||a>0)&&f.push(v,S,E),(p!==n-1||l<Math.PI)&&f.push(S,M,E)}this.setIndex(f),this.setAttribute("position",new jt(g,3)),this.setAttribute("normal",new jt(x,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xa=class r extends ve{constructor(t=1,e=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],l=[],c=[],h=new C,u=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,b=(i+1)*f+g;a.push(x,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var va=class extends re{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pn=class extends di{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new _t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Hr(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function xx(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var Ss=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vl=class extends Ss{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zc:s=t,o=2*e-n;break;case Kc:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zc:a=t,l=2*n-e;break;case Kc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,S=f*m-f*x;for(let M=0;M!==o;++M)s[M]=p*a[h+M]+b*a[c+M]+v*a[l+M]+S*a[u+M];return s}},_l=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},yl=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hr(e,this.TimeBufferType),this.values=Hr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Hr(t.times,Array),values:Hr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new vl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case Wr:e=this.InterpolantFactoryMethodLinear;break;case ro:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return Wr;case this.InterpolantFactoryMethodSmooth:return ro}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&xx(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ro,s=t.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[d+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Wr;var Oi=class extends bn{};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Vr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends bn{};bl.prototype.ValueTypeName="color";var Ml=class extends bn{};Ml.prototype.ValueTypeName="number";var wl=class extends Ss{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)on.slerpFlat(s,0,a,c-o,a,c,l);return s}},Qs=class extends bn{InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.DefaultInterpolation=Wr;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends bn{};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Vr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends bn{};Sl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},vx=new El,Tl=class{constructor(t){this.manager=t!==void 0?t:vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var tr=class extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},_a=class extends tr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},No=new ne,qh=new C,Yh=new C,ya=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yh),e.updateMatrixWorld(),No.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(No),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(No)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $h=new ne,Xs=new C,ko=new C,Al=class extends ya{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),ko.copy(n.position),ko.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ko),n.updateMatrixWorld(),i.makeTranslation(-Xs.x,-Xs.y,-Xs.z),$h.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($h)}},er=class extends tr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Al}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Rl=class extends ya{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ma=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Zh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Zh(){return(typeof performance>"u"?Date:performance).now()}var Hl="\\[\\]\\.:\\/",_x=new RegExp("["+Hl+"]","g"),Gl="[^"+Hl+"]",yx="[^"+Hl.replace("\\.","")+"]",bx=/((?:WC+[\/:])*)/.source.replace("WC",Gl),Mx=/(WCOD+)?/.source.replace("WCOD",yx),wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),Ex=new RegExp("^"+bx+Mx+wx+Sx+"$"),Tx=["material","materials","bones","map"],Cl=class{constructor(t,e,n){let i=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_x,"")}static parseTrackName(t){let e=Ex.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Tx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Cl;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var Ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Qe=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ax=new ys(-1,1,1,-1,0,1),Wl=class extends ve{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}},Rx=new Wl,gi=class{constructor(t){this._mesh=new zt(Rx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ax)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Aa=class extends Qe{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof re?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=In.clone(t.uniforms),this.material=new re({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new gi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var sr=class extends Qe{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}},Ra=class extends Qe{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Ca=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ot);this._width=n.width,this._height=n.height,e=new Be(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Aa(Ta),this.copyPass.material.blending=An,this.clock=new Ma}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}sr!==void 0&&(a instanceof sr?n=!0:a instanceof Ra&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ot);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Pa=class extends Qe{constructor(t,e,n=null,i=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new _t}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var vu={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ts=class r extends Qe{constructor(t,e,n,i){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new ot(t.x,t.y):new ot(256,256),this.clearColor=new _t(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Be(s,a,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Be(s,a,{type:_n});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Be(s,a,{type:_n});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),a=Math.round(a/2)}let o=vu;this.highPassUniforms=In.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new re({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ot(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Ta;this.copyUniforms=In.clone(h.uniforms),this.blendMaterial=new re({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:vn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new _t,this.oldClearAlpha=1,this.basic=new Rn,this.fsQuad=new gi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ot(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=a}getSeperableBlurMaterial(t){let e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new re({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ot(.5,.5)},direction:{value:new ot(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new re({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Ts.BlurDirectionX=new ot(1,0);Ts.BlurDirectionY=new ot(0,1);var _u={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ia=class extends Qe{constructor(){super();let t=_u;this.uniforms=In.clone(t.uniforms),this.material=new va({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new gi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ee.getTransfer(this._outputColorSpace)===ae&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Il?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===nr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ul?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===zl&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};function bu(r,t=!1){let e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),s={},a={},o=r[0].morphTargetsRelative,l=new ve,c=0;for(let h=0;h<r.length;++h){let u=r[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<r.length;++d){let f=r[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=r[d].attributes.position.count}l.setIndex(u)}for(let h in s){let u=yu(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let g=yu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function yu(r){let t,e,n,i=-1,s=0;for(let c=0;c<r.length;++c){let h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let a=new t(s),o=new se(a,e,n),l=0;for(let c=0;c<r.length;++c){let h=r[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}var Mu=new ne,wu=new on,Su=new Ye,Eu=new C,Tu=new C,He=new _t,Xt=class{constructor(t=!1){this.list=[],this.part=0,this.pivot=[0,0,0],this.emis=0,this.hi=t}at(t,e=0,n=0,i=0){return this.part=t,this.pivot=[e,n,i],this}add(t,e,n=0,i=0,s=0,a=0,o=0,l=0,c=1,h=1,u=1){t.index!==null&&(t=t.toNonIndexed()),Su.set(a,o,l),wu.setFromEuler(Su),Eu.set(c,h,u),Tu.set(n,i,s),Mu.compose(Tu,wu,Eu),t.applyMatrix4(Mu);let d=t.attributes.position.count;He.set(e);let f=new Float32Array(d*3),g=new Float32Array(d),x=new Float32Array(d),m=new Float32Array(d*3);for(let p=0;p<d;p++)f[p*3]=He.r,f[p*3+1]=He.g,f[p*3+2]=He.b,g[p]=this.emis,x[p]=this.part,m[p*3]=this.pivot[0],m[p*3+1]=this.pivot[1],m[p*3+2]=this.pivot[2];return t.setAttribute("color",new se(f,3)),t.setAttribute("aEmis",new se(g,1)),t.setAttribute("aPart",new se(x,1)),t.setAttribute("aPivot",new se(m,3)),t.attributes.uv||t.setAttribute("uv",new se(new Float32Array(d*2),2)),this.list.push(t),this}box(t,e,n,i,...s){return this.add(new Ni(t,e,n),i,...s)}cyl(t,e,n,i,s,...a){return this.add(new Cn(t,e,n,i),s,...a)}sph(t,e,...n){return this.add(this.hi?new Zn(t,14,10):new Zn(t,9,6),e,...n)}lowsph(t,e,...n){return this.add(new $n(t,0),e,...n)}ico(t,e,...n){return this.add(new $n(t,1),e,...n)}cap(t,e,n,...i){return this.add(this.hi?new ki(t,e,4,10):new ki(t,e,2,7),n,...i)}cone(t,e,n,i,...s){return this.add(new pa(t,e,n),i,...s)}tor(t,e,n,i,...s){return this.add(new xa(t,e,this.hi?6:5,this.hi?18:12,i??Math.PI*2),n,...s)}glow(t,e){let n=this.emis;return this.emis=t,e(),this.emis=n,this}geo(){let t=bu(this.list,!1);for(let e of this.list)e.dispose();return this.list=[],t.computeBoundingSphere(),t}};function Da(r={}){let t=new Pn({vertexColors:!0,roughness:r.roughness??.62,metalness:r.metalness??.05});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float aEmis;
varying float vEmis;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEmis = aEmis;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vEmis;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vEmis * 2.2;`)},t.customProgramCacheKey=()=>"sb-char",t}function Qt(r,t=.28){He.set(r);let e=He.r*.3+He.g*.59+He.b*.11;return He.r=e+(He.r-e)*t,He.g=e+(He.g-e)*t,He.b=e+(He.b-e)*t,He.getHex()}function _e(r,t,e=0,n=0,i=0){let s=new te;s.position.set(e,n,i);let a=new zt(r.geo(),t);return a.castShadow=!0,a.receiveShadow=!1,s.add(a),s}var Cx={suit:16250362,pink:15622037,dark:1973282,skin:16639704,hair:15979390,hairS:14265941,eye:4861248};function Au(r,t,e,n,i,s,a=1){let o=s*.55,l=s*.14,c=(h,u,d)=>r.box(.02,d?l:s/2,d?o:l,t,e,n+h,i+u*a);c(s/2,0,!0),c(0,0,!0),c(-s/2,0,!0),c(s/4,o/2,!1),c(s/4,-o/2,!1),c(-s/4,-o/2,!1)}function Ru(r){let t=new te,e=new te;t.add(e);let n=Cx,i=new Xt(!0);i.cap(.2,.32,n.suit,0,1.12,0,0,0,0,.9,1,1.05),i.box(.36,.34,.1,n.pink,0,1.12,.17,0,0,0),i.box(.36,.34,.1,n.pink,0,1.12,-.17),i.cyl(.215,.215,.07,14,n.dark,0,.9,0),i.cyl(.11,.13,.14,10,n.suit,0,1.4,0),i.cyl(.13,.13,.03,10,n.pink,0,1.46,0),i.glow(.25,()=>Au(i,n.pink,.19,1.16,0,.16)),Au(i,n.pink,-.19,1.18,0,.2,-1),i.sph(.21,n.skin,.01,1.66,0,0,0,0,1,1.02,1),i.sph(.035,n.eye,.19,1.67,.075,0,0,0,.6,1.35,1),i.sph(.035,n.eye,.19,1.67,-.075,0,0,0,.6,1.35,1),i.glow(1,()=>{i.sph(.011,16777215,.205,1.685,.085),i.sph(.011,16777215,.205,1.685,-.065)}),i.sph(.028,16032693,.18,1.6,.115,0,0,0,.5,.6,1),i.sph(.028,16032693,.18,1.6,-.115,0,0,0,.5,.6,1),i.sph(.232,n.hair,-.025,1.71,0,0,0,0,1,.95,1.04),i.box(.08,.1,.36,n.hair,.17,1.8,0,0,0,-.35),i.box(.07,.14,.12,n.hairS,.19,1.76,.06,0,0,-.2),i.box(.07,.12,.1,n.hair,.2,1.77,-.08,0,0,-.25),i.box(.12,.32,.06,n.hair,.06,1.55,.2),i.box(.12,.32,.06,n.hair,.06,1.55,-.2);for(let c=0;c<6;c++)i.sph(.075-c*.004,c%2?n.hairS:n.hair,-.2-c*.025,1.56-c*.12,0);i.cyl(.05,.05,.05,8,n.pink,-.33,.85,0),i.sph(.05,n.hair,-.34,.8,0),i.box(.06,.12,.2,n.pink,-.18,1.86,.1,.5,0,0),i.box(.06,.12,.2,n.pink,-.18,1.86,-.1,-.5,0,0),i.sph(.045,n.pink,-.18,1.86,0),e.add(_e(i,r));let s=[];for(let c of[1,-1]){let h=new Xt(!0);h.cap(.085,.3,n.suit,0,-.2,0),h.cap(.075,.28,n.suit,0,-.56,0),h.box(.12,.08,.13,n.pink,.01,-.42,0),h.box(.26,.12,.14,n.dark,.05,-.78,0),h.box(.12,.03,.141,n.pink,.1,-.74,0);let u=_e(h,r,0,.86,c*.11);e.add(u),s.push(u)}let a=[],o=null;for(let c of[1,-1]){let h=new Xt(!0);h.cap(.065,.26,n.suit,0,-.18,0),h.cap(.058,.22,n.suit,0,-.45,0),h.sph(.07,n.pink,0,-.62,0),h.box(.1,.04,.11,n.pink,0,-.08,0);let u=_e(h,r,0,1.38,c*.27);if(e.add(u),a.push(u),c===1){let d=new Xt(!0);d.cyl(.042,.042,.05,10,7029795,-.05,-.62,0,0,0,-Math.PI/2),d.cyl(.03,.03,.3,10,n.pink,.12,-.62,0,0,0,-Math.PI/2),d.cyl(.078,.032,.62,12,13210458,.58,-.62,0,0,0,-Math.PI/2),d.sph(.078,13210458,.89,-.62,0,0,0,0,.6,1,1),d.cyl(.07,.07,.05,12,n.pink,.5,-.62,0,0,0,-Math.PI/2),d.cyl(.0715,.0715,.02,12,16777215,.53,-.62,0,0,0,-Math.PI/2);let f=new Xt(!0);f.cyl(.032,.032,.34,10,n.pink,.12,-.62,0,0,0,-Math.PI/2),f.cyl(.026,.03,.12,8,15324320,.33,-.62,0,0,0,-Math.PI/2),f.box(.62,.035,.11,15324320,.69,-.6,0),f.box(.5,.03,.05,14204292,.72,-.575,0),f.box(.05,.04,.115,n.pink,.46,-.6,0),f.box(.05,.04,.115,n.pink,.94,-.6,0);let g=new Xt(!0);g.cyl(.032,.032,.34,10,16765503,.12,-.62,0,0,0,-Math.PI/2),g.glow(.5,()=>{g.box(.62,.036,.11,16769162,.69,-.6,0)}),g.box(.5,.03,.05,14263584,.72,-.575,0),g.glow(.9,()=>{g.box(.05,.045,.118,16777215,.46,-.6,0),g.box(.05,.045,.118,16777215,.94,-.6,0)}),o={bat:new zt(d.geo(),r),cricket:new zt(f.geo(),r),golden:new zt(g.geo(),r)};for(let x in o)o[x].castShadow=!0,o[x].visible=x==="bat",u.add(o[x])}}return{root:t,body:e,legs:s,arms:a,kind:"yuki",height:1.9,setBat:c=>{for(let h in o)o[h].visible=h===(o[c]?c:"bat")}}}var Px={fur:15305269,furD:13068834,cream:16773596,ink:2758416,jacket:8014634,scarf:14240570,teal:2864038};function Cu(r){let t=new te,e=new te;t.add(e);let n=Px,i=new Xt(!0);i.sph(.3,n.fur,0,.66,0,0,0,0,.95,1.05,1),i.sph(.315,n.jacket,-.01,.7,0,0,0,0,.9,.9,1.02),i.sph(.22,n.cream,.13,.66,0,0,0,0,.7,1,.95),i.tor(.2,.06,n.cream,void 0,0,.92,0,Math.PI/2,0,0),i.box(.05,.08,.05,14266972,.26,.78,.08),i.box(.05,.08,.05,14266972,.27,.64,.1),i.sph(.33,n.fur,.03,1.18,0,0,0,0,1,.92,1.05),i.sph(.19,n.cream,.24,1.08,0,0,0,0,.85,.75,1.1),i.sph(.16,n.cream,.17,1.12,.17,0,0,0,.6,.7,.8),i.sph(.16,n.cream,.17,1.12,-.17,0,0,0,.6,.7,.8),i.sph(.045,n.ink,.4,1.13,0,0,0,0,.8,.75,1.1),i.sph(.045,n.ink,.3,1.26,.11,0,0,0,.6,1.2,1),i.sph(.045,n.ink,.3,1.26,-.11,0,0,0,.6,1.2,1),i.glow(1,()=>{i.sph(.014,16777215,.33,1.28,.12),i.sph(.014,16777215,.33,1.28,-.1)}),i.sph(.03,n.cream,.27,1.36,.1),i.sph(.03,n.cream,.27,1.36,-.1),i.sph(.035,16752558,.26,1.14,.2,0,0,0,.5,.6,1),i.sph(.035,16752558,.26,1.14,-.2,0,0,0,.5,.6,1);for(let c of[1,-1])i.cone(.11,.24,4,n.fur,-.02,1.48,c*.17,c*.25,0,0),i.cone(.06,.15,4,n.cream,.02,1.46,c*.17,c*.25,0,0);i.cyl(.335,.335,.05,18,4861723,.02,1.32,0,0,0,.35),i.glow(.5,()=>{i.tor(.06,.02,12159546,void 0,.28,1.4,.09,0,Math.PI/2-.3,0),i.tor(.06,.02,12159546,void 0,.28,1.4,-.09,0,Math.PI/2-.3,0)}),i.glow(.6,()=>{i.cyl(.05,.05,.02,10,n.teal,.29,1.4,.09,0,0,Math.PI/2-.3),i.cyl(.05,.05,.02,10,n.teal,.29,1.4,-.09,0,0,Math.PI/2-.3)}),i.tor(.16,.055,n.scarf,void 0,.02,.95,0,Math.PI/2,0,0),i.tor(.1,.05,n.fur,Math.PI*1.6,-.3,.68,0,0,Math.PI/2,.4),i.sph(.05,n.cream,-.3,.78,.05),e.add(_e(i,r));let s=new Xt(!0);s.box(.32,.05,.1,n.scarf,-.16,0,0),s.box(.12,.051,.101,16119285,-.28,0,0);let a=_e(s,r,-.05,.95,.12);e.add(a);let o=[];for(let c of[1,-1]){let h=new Xt(!0);h.cap(.09,.14,n.fur,0,-.14,0),h.sph(.1,n.cream,.04,-.3,0,0,0,0,1.3,.75,1);let u=_e(h,r,0,.4,c*.14);e.add(u),o.push(u)}let l=[];for(let c of[1,-1]){let h=new Xt(!0);h.cap(.075,.18,n.jacket,0,-.12,0),h.sph(.08,n.cream,0,-.27,0),c===1&&(h.box(.36,.13,.1,n.teal,.14,-.3,0),h.cyl(.045,.045,.24,10,14213864,.38,-.28,0,0,0,Math.PI/2),h.glow(1,()=>h.cyl(.05,.05,.05,10,16757575,.5,-.28,0,0,0,Math.PI/2)),h.box(.08,.14,.06,1929064,.02,-.39,0,0,0,.3),h.box(.1,.05,.11,n.scarf,.15,-.21,0));let u=_e(h,r,.02,.86,c*.3);e.add(u),l.push(u)}return{root:t,body:e,legs:o,arms:l,scarf:a,kind:"mochi",height:1.55}}var Dn={shirt:2845872,ribbons:[16765503,15087942,16777215,2792847],pants:3095378,boots:4861723,hat:2826520,band:13214247,hair:1446157,skin:11564624,shades:14147043,horse:{coat:16052198,patches:8014378,mane:2759184}};function Pu(r){let t=new te,e=new te;t.add(e);let n=Dn,i=new Xt(!0);i.cap(.22,.36,n.shirt,0,1.17,0,0,0,0,.85,1,1.05),n.ribbons.forEach((o,l)=>i.cyl(.215,.215,.035,14,o,0,1.38-l*.045,0,0,0,0,.88,1,1.07));for(let o=0;o<7;o++){let l=-.9+o*.3;i.box(.02,.3,.04,n.ribbons[o%4],Math.cos(l)*.19,1.15,Math.sin(l)*.22,0,-l,0)}for(let o=0;o<6;o++){let l=Math.PI-.75+o*.3;i.box(.02,.32,.04,n.ribbons[(o+1)%4],Math.cos(l)*.19,1.14,Math.sin(l)*.22,0,-l,0)}i.cyl(.2,.2,.07,14,3877406,0,.92,0),i.box(.04,.06,.08,n.band,.2,.92,0),i.cyl(.08,.09,.12,10,n.skin,0,1.47,0),i.sph(.205,n.skin,.01,1.66,0,0,0,0,1,1.06,.98),i.box(.1,.06,.12,n.skin,.19,1.6,0),i.glow(.35,()=>{i.box(.05,.07,.15,n.shades,.2,1.7,.08),i.box(.05,.07,.15,n.shades,.2,1.7,-.08),i.box(.04,.02,.36,n.shades,.18,1.72,0)}),i.box(.04,.015,.08,7027498,.2,1.57,0),i.sph(.215,n.hair,-.03,1.7,0,0,0,0,1,.9,1.04),i.box(.12,.6,.3,n.hair,-.16,1.42,0),i.box(.06,.44,.08,n.hair,-.02,1.48,.2),i.box(.06,.44,.08,n.hair,-.02,1.48,-.2),i.cyl(.4,.4,.03,20,n.hat,0,1.84,0),i.cyl(.19,.22,.22,14,n.hat,0,1.96,0),i.cyl(.225,.225,.05,14,n.band,0,1.88,0),i.cyl(.07,.07,.56,10,7029795,-.23,1.22,.1,.35,0,.3);for(let o=0;o<3;o++)i.sph(.06,14240570,-.33+o*.03,1.52,.02+o*.07,0,0,0,1,.6,1);e.add(_e(i,r));let s=[];for(let o of[1,-1]){let l=new Xt(!0);l.cap(.095,.36,n.pants,0,-.24,0),l.cap(.085,.3,n.pants,0,-.6,0),l.box(.28,.16,.15,n.boots,.04,-.82,0),l.box(.06,.02,.152,n.band,.12,-.75,0);let c=_e(l,r,0,.88,o*.12);e.add(c),s.push(c)}let a=[];for(let o of[1,-1]){let l=new Xt(!0);if(l.cap(.075,.26,n.shirt,0,-.18,0),l.cap(.065,.22,n.shirt,0,-.46,0),l.cyl(.08,.08,.04,8,n.ribbons[1],0,-.36,0),l.sph(.07,n.skin,0,-.63,0),o===-1){let u=Math.PI*.75;l.tor(.6,.028,9067051,u,0,-.63+.6,0,0,0,-Math.PI/2-u/2),l.cyl(.006,.006,2*.6*Math.sin(u/2),4,15658734,0,-.63+.6-.6*Math.cos(u/2),0,0,0,Math.PI/2),l.box(.12,.05,.06,n.ribbons[0],0,-.63,0);for(let d=0;d<3;d++)l.box(.02,.16,.03,n.ribbons[d+1],.05*(d-1),-.72,.03)}let c=_e(l,r,0,1.4,o*.28);e.add(c),a.push(c)}return{root:t,body:e,legs:s,arms:a,kind:"tony",height:2.05}}function Iu(r){let t=Dn.horse,e=new te,n=new Xt(!0);n.cap(.36,1,t.coat,0,1.25,0,0,0,Math.PI/2,1,1,.95),n.box(.5,.42,.64,t.patches,.25,1.3,0,0,0,0,1,1,1.02),n.box(.42,.36,.6,t.patches,-.5,1.2,0,0,0,0,1,1,1.03),n.cap(.2,.5,t.coat,.78,1.65,0,0,0,-.6),n.box(.6,.26,.28,t.coat,1.1,1.92,0,0,0,-.35),n.box(.24,.2,.26,t.patches,1.32,1.83,0,0,0,-.35),n.box(.12,.62,.08,t.mane,.72,1.76,0,0,0,-.6),n.box(.08,.18,.06,t.coat,.92,2.12,.08),n.box(.08,.18,.06,t.coat,.92,2.12,-.08),n.sph(.035,1118481,1.18,2,.14),n.sph(.035,1118481,1.18,2,-.14),n.box(.6,.12,.7,5978654,.05,1.6,0),n.box(.56,.06,.74,Dn.ribbons[1],.05,1.55,0),n.box(.12,.55,.12,t.mane,-.95,1.2,0,0,0,.5),e.add(_e(n,r));let i=[];for(let[s,a]of[[.62,.2],[.62,-.2],[-.62,.2],[-.62,-.2]]){let o=new Xt(!0);o.cap(.08,.7,s>0?t.coat:t.patches,0,-.45,0),o.box(.16,.12,.16,2829099,0,-.92,0);let l=_e(o,r,s,1,a);e.add(l),i.push(l)}return{root:e,legs:i}}var Ln=[9343382,8159365,10133670,7238520],La=16777215;function Ix(r,t){let e=t.skin??Ln[0],n=t.skin2??Ln[1],i=t.cloth??Qt(7031354),s=t.pants??Qt(3885658),a=.85;r.at(0),r.cap(.2,.34,i,.06,1.12,0,0,0,-.32,.85,1,1.05),r.cap(.12,.08,n,.05,1.12,.12,0,0,-.3),r.box(.3,.12,.36,s,0,a+.05,0),r.at(5,.22,1.42,0),r.sph(.19,e,.3,1.52,0,0,0,0,1,1.08,.95),r.box(.1,.07,.16,n,.46,1.43,0),r.glow(1,()=>{r.sph(.042,La,.46,1.56,.07),r.sph(.042,La,.46,1.56,-.07)});for(let o of[1,-1])r.at(o===1?1:2,0,a,o*.12),r.cap(.08,.32,s,0,a-.2,o*.12),r.cap(.07,.26,s,.02,a-.55,o*.12),r.box(.24,.1,.13,t.boots??3814707,.05,.05,o*.12);for(let o of[1,-1])r.at(o===1?3:4,.12,1.32,o*.26),r.cap(.06,.28,t.sleeve??i,.12,1.12,o*.26),r.cap(.055,.26,e,.12,.8,o*.27),r.cone(.05,.12,5,n,.12,.62,o*.27,Math.PI,0,0)}function Lx(r,t){let e=t.skin??Ln[2];r.at(0),t.tire?(r.tor(.32,.16,3815996,void 0,0,.5,0,0,0,0),r.cyl(.2,.2,.22,12,9343382,0,.5,0,Math.PI/2,0,0)):(r.sph(.38,e,0,.42,0,0,0,0,1.15,.6,1),r.sph(.3,t.shell??Ln[1],-.05,.5,0,0,0,0,1.1,.5,.95)),r.glow(1,()=>{r.sph(.05,La,.36,.6,.1),r.sph(.05,La,.36,.6,-.1)});for(let n=0;n<3;n++)for(let i of[1,-1])r.at(n%2===0==(i===1)?1:2,-.15+n*.18,.4,i*.3),r.cap(.04,.32,Ln[3],-.15+n*.18,.22,i*.45,i*.9,0,0);for(let n of[1,-1])r.at(n===1?3:4,.35,.45,n*.25),r.cap(.05,.25,Ln[3],.5,.45,n*.32,0,0,-Math.PI/2),r.sph(.1,t.claw??Ln[0],.72,.45,n*.34,0,0,0,1.3,.7,.8);t.stinger?(r.at(5,-.35,.5,0),r.cap(.06,.4,Ln[1],-.5,.85,0,0,0,.5),r.cone(.07,.18,6,Qt(12597547,.4),-.32,1.12,0,0,0,-.9)):r.at(5,0,0,0)}function Lu(r,t){let e=new Xt;if(r==="crawler")return Lx(e,{tire:t==="tire",stinger:t==="scorpion",skin:t==="crab"?Qt(14704970,.35):t==="scorpion"?Qt(11894842,.3):t==="tire"?Ln[0]:Qt(8031487,.4),shell:t==="crab"?Qt(13191738,.3):void 0}),e.geo();let n={};switch((t==="kelp"||t==="sponge"||t==="fin")&&(n.cloth=Qt(3828330,.35),n.pants=Qt(3100506,.3)),(t==="cap"||t==="flag"||t==="apron")&&(n.cloth=Qt(3824266,.3),n.pants=Qt(2763322,.3)),(t==="wisp"||t==="lantern")&&(n.cloth=4870256,n.pants=3159114,n.skin=9081016,n.skin2=6975640),t==="sponge"&&(n.cloth=Qt(14271050,.35)),Ix(e,n),e.at(5,.22,1.42,0),t){case"hat":e.cyl(.36,.36,.03,14,Qt(7029795),.3,1.68,0,0,0,-.15),e.cyl(.16,.19,.2,10,Qt(7029795),.3,1.78,0,0,0,-.15);break;case"bandana":e.at(0),e.cone(.22,.25,6,Qt(12597547,.4),.2,1.33,0,0,0,Math.PI/2+.3);break;case"poncho":e.at(0),e.cone(.42,.55,8,Qt(14257210,.35),.04,1.15,0,0,0,-.25);break;case"kelp":for(let i=0;i<5;i++)e.box(.03,.4+i%2*.15,.05,Qt(4165455,.45),.3+(i-2)*.03,1.4,(i-2)*.08);break;case"fin":e.at(0),e.cone(.16,.38,3,Qt(3836592,.45),-.08,1.4,0,0,0,.3),e.at(5,.22,1.42,0),e.box(.04,.16,.12,Qt(3836592,.45),.46,1.5,.15);break;case"sponge":e.at(0);for(let i=0;i<5;i++)e.sph(.05,Qt(9075242,.3),.18,1+i*.07,(i-2)*.09);break;case"cap":e.sph(.2,Qt(12597547,.35),.29,1.6,0,0,0,0,1,.6,1),e.box(.2,.03,.22,Qt(12597547,.35),.48,1.6,0);break;case"flag":e.at(4,.12,1.32,-.26),e.cyl(.02,.02,.9,6,10132122,.12,.72,-.27);for(let i=0;i<3;i++)for(let s=0;s<2;s++)e.box(.012,.1,.1,(i+s)%2?2236962:12303291,.12,1.1+s*.1,-.37-i*.1);break;case"apron":e.at(0),e.box(.06,.5,.34,Qt(9071162,.3),.22,.95,0,0,0,-.15);break;case"lantern":e.cap(.015,.35,6711936,.46,1.8,0,0,0,-.7),e.glow(1,()=>e.sph(.08,11832575,.62,1.88,0));break;case"wisp":e.at(0);for(let i=0;i<4;i++)e.glow(.4,()=>e.cone(.08,.4,5,10463487,-.15,1.1+i*.12,(i-1.5)*.12,0,0,1.3));break;case"rock":e.at(0),e.lowsph(.32,Qt(10115638,.3),-.05,1.45,.18),e.lowsph(.28,Qt(9063210,.3),-.02,1.4,-.2),e.lowsph(.22,Ln[1],-.18,1.2,0);break;case"coral":e.at(0);for(let i=0;i<6;i++)e.cone(.07,.36,5,Qt(i%2?16744302:13855604,.4),-.05+i%3*.06,1.5+i%2*.08,(i-2.5)*.11,(i-2.5)*.15,0,.3);break;case"tires":e.at(0),e.tor(.3,.12,3092273,void 0,-.02,1.45,.22,Math.PI/2,0,.3),e.tor(.3,.12,3092273,void 0,-.02,1.45,-.22,Math.PI/2,0,-.3);break;default:break}return e.geo()}function Xl(r,t=!1){let e=t?new Js({depthPacking:kl}):new Pn({vertexColors:!0,roughness:.85,metalness:0});return e.userData.eye={value:new _t(r)},e.onBeforeCompile=n=>{n.uniforms.uEye=e.userData.eye,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aPart; attribute vec3 aPivot; attribute float aEmis;
attribute vec4 iAnim; attribute vec4 iMisc;
varying vec3 vLocal; varying float vDis; varying float vFlash; varying float vEmis; varying float vElite;
mat3 rZ(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0., -s, c, 0., 0., 0., 1.); }
mat3 rX(float a){ float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
mat3 partRot(){
  float ph = iAnim.x, w = iAnim.y;
  if (aPart > 0.5 && aPart < 1.5) return rZ(sin(ph) * 0.7 * w);
  if (aPart > 1.5 && aPart < 2.5) return rZ(-sin(ph) * 0.7 * w);
  if (aPart > 2.5 && aPart < 3.5) return rZ(iAnim.z + sin(ph * 0.5) * 0.14);
  if (aPart > 3.5 && aPart < 4.5) return rZ(iAnim.z + sin(ph * 0.5 + 1.7) * 0.14);
  if (aPart > 4.5) return rX(sin(ph * 0.37) * 0.22) * rZ(-0.15 + iAnim.z * 0.08);
  return mat3(1.);
}`),t||(n.vertexShader=n.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal = partRot() * vec3(normal);")),n.vertexShader=n.vertexShader.replace("#include <begin_vertex>",`vec3 transformed = partRot() * (position - aPivot) + aPivot;
transformed.y += abs(sin(iAnim.x)) * 0.05 * iAnim.y - (1. - iMisc.z) * 2.2;
vLocal = position; vDis = iMisc.x; vFlash = iAnim.w; vEmis = aEmis; vElite = iMisc.y;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uEye; varying vec3 vLocal; varying float vDis; varying float vFlash; varying float vEmis; varying float vElite;
float hsh(vec3 p){ return fract(sin(dot(floor(p * 11.), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`);let i="float nz = hsh(vLocal); if (vDis > 0. && nz < vDis) discard;";t?n.fragmentShader=n.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
`+i):n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${i}
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.0, 0.97, 0.92), vFlash);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 eyeC = mix(uEye, vec3(1.0, 0.78, 0.25), vElite);
totalEmissiveRadiance += eyeC * vEmis * 3.0;
totalEmissiveRadiance += vec3(1.0, 0.7, 0.2) * vElite * 0.22;
if (vDis > 0. && nz < vDis + 0.12) totalEmissiveRadiance += mix(vec3(0.6, 0.9, 1.0), vec3(1.0, 0.6, 0.9), nz) * 2.5;`).replace("#include <opaque_fragment>",`outgoingLight += mix(uEye, vec3(1.0, 0.78, 0.25), vElite) * pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.5) * 0.55;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"sb-hollow"+(t?"d":""),e}function Du(r,t=1){let e=new te,n=new te;e.add(n);let i=Qt(14266972,.45*t),s=Qt(12597547,.45*t),a=8225416,o=3816770,l=new Xt(!0);l.box(1.6,2,2.2,a,0,3.4,0),l.box(1.66,.3,2.26,i,0,4.45,0),l.box(1.66,.22,2.26,i,0,2.38,0),l.box(.2,.9,1.8,o,.78,3.55,0),l.box(.3,.2,1.9,i,.85,3,0),l.box(.3,.12,.7,2236962,.95,3.02,0),l.box(1.2,.7,1.6,a,-.1,2,0),l.box(1.24,.12,1.64,s,-.1,1.7,0),n.add(_e(l,r));let c=new Xt(!0);c.glow(.9,()=>{for(let x=0;x<3;x++)for(let m=0;m<6;m++)c.box(.06,.24,.5,[16765503,16735631,6222079,8191851,16777215,16751173][(m+x*2)%6],0,Math.cos(m*Math.PI/3)*.32,(x-1)*.58+Math.sin(m*0)*0,m*Math.PI/3,0,0)});let h=_e(c,r,.88,3.55,0);n.add(h);let u=new Xt(!0);u.box(.9,.8,1,a,0,.4,0),u.box(.94,.1,1.04,i,0,.82,0),u.glow(1,()=>{u.box(.06,.16,.24,10482687,.46,.46,.22),u.box(.06,.16,.24,10482687,.46,.46,-.22)}),u.glow(1.2,()=>u.sph(.2,16730682,0,1.02,0,0,0,0,1,.8,1));let d=_e(u,r,0,4.6,0);n.add(d);let f=[];for(let x of[1,-1]){let m=new Xt(!0);m.box(.75,.95,.75,a,0,-.5,0),m.box(.65,.85,.65,o,.02,-1.35,0),m.box(1.1,.25,.85,i,.15,-1.82,0);let p=_e(m,r,0,1.95,x*.58);n.add(p),f.push(p)}let g=[];for(let x of[1,-1]){let m=new Xt(!0);m.box(.55,1.2,.55,a,0,-.6,0),m.box(.6,.18,.6,i,0,-1.1,0),m.box(.75,.75,.75,o,0,-1.6,0),x===1&&(m.cyl(.05,.05,.9,8,11580859,0,.45,.4,.3,0,0),m.glow(.6,()=>m.sph(.14,s,0,.92,.55)));let p=_e(m,r,0,4.1,x*1.45);n.add(p),g.push(p)}return{root:e,body:n,legs:f,arms:g,head:d,reels:h,kind:"colossus",height:5.6}}function Uu(r){let t=new te,e=Qt(3116938,.5),n=Qt(15259304,.4),i=Qt(16744302,.5),s=new Xt(!0);s.cap(.75,2.6,e,-.4,1.3,0,0,0,-.35),s.box(1.6,.8,1.15,e,.75,2.75,0,0,0,-.1),s.box(1.2,.3,.95,n,.95,2.3,0,0,0,-.05),s.box(.4,.5,.06,i,0,3.25,.25,0,0,.4),s.box(.4,.5,.06,i,0,3.25,-.25,0,0,.4);for(let l=0;l<4;l++)s.cone(.12,.45,5,i,-.3-l*.35,3.05-l*.55,0,0,0,.6);for(let l=0;l<5;l++)s.cone(.05,.16,4,15790312,1+l*.13,2.43,.38-l%2*.02,Math.PI,0,0);s.glow(1.2,()=>{s.sph(.13,9109464,1.25,3,.45),s.sph(.13,9109464,1.25,3,-.45)});let a=_e(s,r);t.add(a);let o=[];for(let l=0;l<3;l++){let c=new Xt(!0);c.tor(1.2,.55,e,Math.PI,0,0,0,0,0,0);for(let u=0;u<4;u++)c.cone(.1,.36,5,i,Math.cos(.4+u*.75)*1.2,Math.sin(.4+u*.75)*1.2+.5,0,0,0,.4-u*.6);let h=_e(c,r);t.add(h),o.push(h)}return{root:t,head:a,coils:o,kind:"serpent",height:4}}function zu(r){let t=new te,e=new te;t.add(e);let n=10133414,i=Qt(16765503,.45),s=2763824,a=new Xt(!0);a.box(3.4,.6,1.1,n,0,1,0),a.box(1.2,.9,1,n,1.8,.95,0,0,0,-.15),a.box(1,.9,1.2,s,-.4,1.55,0),a.sph(.38,7238520,-.4,2.15,0),a.glow(1.2,()=>{a.box(.08,.1,.3,16769162,-.07,2.15,.12),a.box(.08,.1,.3,16769162,-.07,2.15,-.12)}),a.box(2.6,.1,3,n,-.6,3.05,0,0,0,.12),a.box(2.6,.9,.08,i,-.6,2.7,1.5),a.box(2.6,.9,.08,i,-.6,2.7,-1.5);for(let l=0;l<4;l++)a.box(.06,1,.06,s,-.4+l%2*.6,2.4,l<2?.4:-.4);a.box(.8,.08,1.8,n,2.5,.9,0),a.box(.8,.4,.06,i,2.5,1,.9),a.box(.8,.4,.06,i,2.5,1,-.9),a.glow(1.5,()=>{a.sph(.18,16769162,2.3,1.1,.35),a.sph(.18,16769162,2.3,1.1,-.35)}),a.box(.3,.3,.6,5593182,-1.9,1.1,0),e.add(_e(a,r));let o=[];for(let[l,c,h,u]of[[1.5,1.05,.6,.5],[1.5,-1.05,.6,.5],[-1.3,1.2,.85,.8],[-1.3,-1.25,.85,.95]]){let d=new Xt(!0);d.cyl(h,h,u,18,2039585,0,0,0,Math.PI/2,0,0),d.cyl(h*.55,h*.55,u+.02,10,Qt(14277081,.3),0,0,0,Math.PI/2,0,0);let f=_e(d,r,l,h,c);e.add(f),o.push(f)}return t.scale.setScalar(1.15),{root:t,body:e,wheels:o,kind:"wing",height:3.5}}var en=Math.PI*2,tn=(r,t,e)=>{let n=Math.max(0,Math.min(1,(e-r)/(t-r)));return n*n*(3-2*n)};function rr(r,t,e){let n=r*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}function Dx(r,t,e){let n=Math.floor(r),i=Math.floor(t),s=r-n,a=t-i,o=s*s*(3-2*s),l=a*a*(3-2*a),c=rr(n,i,e),h=rr(n+1,i,e),u=rr(n,i+1,e),d=rr(n+1,i+1,e);return c+(h-c)*o+(u-c)*l+(c-h-u+d)*o*l}function za(r,t,e,n=4){let i=0,s=.5,a=1;for(let o=0;o<n;o++)i+=Dx(r*a,t*a,e+o*17)*s,a*=2.03,s*=.5;return i}var Gi=8;function ku(){let r=[];for(let t=0;t<Gi;t++)r.push(new he(0,0,-1,0));return{uZones:{value:r},uTime:{value:0},uStatic:{value:1},uGrayTint:{value:new _t(.82,.85,.95)}}}function Ua(r,t={}){let e=new Pn({vertexColors:!0,roughness:t.roughness??.9,metalness:t.metalness??0,map:t.map||null,bumpMap:t.bump||null,bumpScale:t.bumpScale??1,transparent:!!t.transparent});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,r),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
attribute float aEmis; varying float vEmis; varying vec3 vWPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEmis = aEmis; vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uZones[${Gi}]; uniform float uTime; uniform float uStatic; uniform vec3 uGrayTint;
varying float vEmis; varying vec3 vWPos;
float sbHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float sbNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(sbHash(i), sbHash(i + vec2(1.0, 0.0)), f.x), mix(sbHash(i + vec2(0.0, 1.0)), sbHash(i + vec2(1.0, 1.0)), f.x), f.y); }
float sbGray(){
  float c = 0.0;
  for (int i = 0; i < ${Gi}; i++) {
    vec4 z = uZones[i];
    if (z.z <= 0.0) continue;
    float d = length(vWPos.xz - z.xy);
    float edge = z.z + (sbNoise(vWPos.xz * 0.3) - 0.5) * 6.0 + (sbNoise(vWPos.xz * 1.4) - 0.5) * 1.6;
    c = max(c, 1.0 - smoothstep(edge - 4.0, edge, d));
  }
  return (1.0 - c) * uStatic;
}`).replace("#include <color_fragment>",`#include <color_fragment>
float sbG = sbGray();
float sbL = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
float sbN = sbHash(floor(vWPos.xz * 7.0) + floor(uTime * 14.0) * 13.1);
diffuseColor.rgb = mix(diffuseColor.rgb, uGrayTint * (sbL * 0.9 + 0.05) + (sbN - 0.5) * 0.07, sbG);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vEmis * 2.4 * (1.0 - sbG * 0.85);`)},e.customProgramCacheKey=()=>"sb-world"+(t.map?"m":"")+(t.key||""),e}function Ux(r,t=256){let e=typeof document<"u"?document.createElement("canvas"):null;if(!e||!e.getContext)return null;e.width=e.height=t;let n=e.getContext("2d");if(!n)return null;let i=n.createImageData(t,t);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=o/t*en,c=a/t*en,h=za(Math.cos(l)*3+10,Math.sin(l)*3+Math.cos(c)*3,r,4)*.6+za(Math.sin(c)*8+o*0,Math.cos(c)*8+Math.cos(l)*2,r+9,3)*.4,u=Math.floor(165+h*90+(rr(o,a,r)-.5)*22),d=(a*t+o)*4;i.data[d]=i.data[d+1]=i.data[d+2]=Math.max(0,Math.min(255,u)),i.data[d+3]=255}n.putImageData(i,0,0);let s=new ws(e);return s.wrapS=s.wrapT=Zs,s.colorSpace=We,s.anisotropy=4,s}var xi={cactus(r,t,e,n,i,s){let a=(s.pal.accent==="#2a9d8f",4160074);r.cap(.22*i,1.6*i,a,t,1*i,e),r.cap(.13*i,.6*i,a,t+Math.cos(n)*.35*i,1.25*i,e+Math.sin(n)*.35*i),r.cap(.11*i,.5*i,a,t-Math.cos(n)*.3*i,1.6*i,e-Math.sin(n)*.3*i),r.glow(.3,()=>r.sph(.08*i,16744368,t,2*i,e))},mesa(r,t,e,n,i,s,a){let o=s.pal.cliff,l=s.pal.rock,c=3+a.int(3);for(let h=0;h<c;h++)r.cyl(i*(1.2-h*.12),i*(1.35-h*.12),i*.7,7,h%2?o:l,t,i*(.35+h*.68),e,0,n+h,0,1,1,.8+a()*.3)},boulder(r,t,e,n,i,s,a){r.lowsph(i,a()<.5?s.pal.rock:s.pal.cliff,t,i*.45,e,n,n*2,0,1,.7,1.1)},sign(r,t,e,n,i){r.cyl(.08,.08,3.2,6,3816e3,t,1.6,e),r.box(.2,1.1,2,2763315,t,3.4,e,0,n,0),r.glow(1.1,()=>{r.box(.22,.12,1.8,16735631,t,3.8,e,0,n,0),r.box(.22,.12,1.8,6222079,t,3,e,0,n,0),r.box(.22,.45,.45,16765503,t,3.4,e,0,n,0)})},slot(r,t,e,n){r.box(.8,1.4,.7,8225416,t,.7,e,0,n,.15),r.box(.82,.15,.72,14266972,t,1.4,e,0,n,.15),r.glow(.6,()=>r.box(.1,.4,.5,10482687,t+Math.cos(n)*.4,.9,e-Math.sin(n)*.4,0,n,.15))},brush(r,t,e,n,i){for(let s=0;s<4;s++)r.cone(.07*i,.5*i,4,9075258,t+Math.cos(n+s)*.15*i,.22*i,e+Math.sin(n+s)*.15*i,Math.cos(n+s)*.4,0,Math.sin(n+s)*.4)},coral(r,t,e,n,i,s,a){let o=[16744302,13855604,16757596,12156159,16735631];for(let l=0;l<5;l++){let c=o[a.int(o.length)],h=n+l*1.3,u=.25*i*(l?1:0);r.cyl(.07*i,.12*i,(.8+a()*.8)*i,6,c,t+Math.cos(h)*u,.5*i,e+Math.sin(h)*u,Math.cos(h)*.35,0,Math.sin(h)*.35),r.glow(.25,()=>r.sph(.11*i,c,t+Math.cos(h)*(u+.2*i),(.95+a()*.4)*i,e+Math.sin(h)*(u+.2*i)))}},anemone(r,t,e,n,i){r.cyl(.25*i,.3*i,.3*i,8,9063034,t,.15*i,e),r.glow(.8,()=>{for(let s=0;s<9;s++){let a=n+s*en/9;r.cap(.035*i,.35*i,16751328,t+Math.cos(a)*.18*i,.45*i,e+Math.sin(a)*.18*i,Math.cos(a)*.5,0,Math.sin(a)*.5)}})},wreck(r,t,e,n,i){r.box(4*i,1.2*i,1.8*i,7031346,t,.3*i,e,.25,n,.18);for(let s=0;s<5;s++)r.tor(.9*i,.08*i,5913640,Math.PI,t+Math.cos(n)*(s-2)*.7*i,.6*i,e-Math.sin(n)*(s-2)*.7*i,0,n+Math.PI/2,0);r.cyl(.08*i,.1*i,3*i,6,5913640,t,1.6*i,e,.4,n,.3)},shell(r,t,e,n,i){r.sph(.14*i,15979201,t,.05,e,0,n,0,1,.45,.8)},kelp(r,t,e,n,i){for(let s=0;s<3;s++)r.box(.08*i,(1.4+s*.4)*i,.03,4165455,t+s*.12*i,(.7+s*.2)*i,e,Math.sin(n+s)*.2,n,Math.cos(n+s)*.15)},palm(r,t,e,n,i){for(let l=0;l<6;l++)r.cyl(.13*i,.15*i,.6*i,7,9071172,t+l*.06*i*Math.cos(n),.3*i+l*.55*i,e+l*.06*i*Math.sin(n),0,0,l*.05);let s=t+.36*i*Math.cos(n),a=e+.36*i*Math.sin(n),o=3.4*i;for(let l=0;l<7;l++){let c=l*en/7;r.box(1.5*i,.05,.36*i,4168282,s+Math.cos(c)*.7*i,o-.2*i,a+Math.sin(c)*.7*i,0,-c,-.4)}},stand(r,t,e,n,i){let s=Math.cos(n),a=Math.sin(n);for(let o=0;o<5;o++){let l=o*1*i;r.box(1*i,.5*i+o*.55*i,9*i,5922666,t-s*l,(.25+o*.275)*i,e-a*l,0,-n,0),r.box(.3*i,.12,9*i,o%2?3824266:11883311,t-s*(l-.25*i),(.5+o*.55)*i,e-a*(l-.25*i),0,-n,0)}r.box(.2,3.2*i,9.2*i,4475221,t-s*5*i,1.6*i,e-a*5*i,0,-n,0)},tower(r,t,e,n,i){r.cyl(.12*i,.2*i,9*i,6,6975096,t,4.5*i,e),r.box(.25*i,1.2*i,2.2*i,3816773,t,9*i,e,0,n,0),r.glow(2.2,()=>{for(let s=0;s<3;s++)for(let a=0;a<2;a++)r.box(.27*i,.32*i,.55*i,16773836,t+Math.cos(n)*.02,(8.7+a*.5)*i,e+(s-1)*.65*i,0,n,0)})},tires(r,t,e,n,i,s,a){let o=2+a.int(3);for(let l=0;l<o;l++)r.tor(.42*i,.17*i,2236966,void 0,t,(.17+l*.33)*i,e,Math.PI/2,0,0);r.glow(.2,()=>r.tor(.43*i,.03,16765503,void 0,t,o*.33*i,e,Math.PI/2,0,0))},fence(r,t,e,n){r.box(.08,1.1,.08,9080729,t,.55,e),r.box(.06,.06,2,13620186,t,1,e,0,n,0),r.box(.05,.05,2,13620186,t,.6,e,0,n,0)},haybale(r,t,e,n,i){r.cyl(.55*i,.55*i,1*i,10,14266972,t,.55*i,e,Math.PI/2,n,0)},flagpole(r,t,e,n,i){r.cyl(.05,.05,5*i,6,13620186,t,2.5*i,e);for(let s=0;s<4;s++)for(let a=0;a<3;a++)r.box(.3,.3,.02,(s+a)%2?1118481:16777215,t+Math.cos(n)*(.2+s*.3),4.7*i-a*.3,e+Math.sin(n)*(.2+s*.3),0,-n,0)},crystal(r,t,e,n,i,s,a){let o=[6222079,11832575,8191947];r.glow(1.2,()=>{for(let l=0;l<4;l++){let c=o[a.int(3)],h=n+l*1.7;r.cone(.22*i,(1.2+a()*1.6)*i,5,c,t+Math.cos(h)*.25*i,.6*i,e+Math.sin(h)*.25*i,Math.cos(h)*.3,0,Math.sin(h)*.3)}})},spire(r,t,e,n,i,s){r.cone(.9*i,6*i,6,s.pal.rock,t,2.6*i,e,.05,n,.08),r.cone(.5*i,3*i,5,s.pal.cliff,t+.6*i,1.2*i,e,0,n,-.2)},mote(r,t,e,n,i){r.glow(1.5,()=>r.ico(.12*i,10479871,t,1.2+i,e))}},zx={pass:{far:[["mesa",2,4.5,3],["boulder",.6,1.6,3],["cactus",.8,1.3,2],["slot",1,1,.6],["sign",1,1,.5]],near:[["brush",.7,1.2,1],["boulder",.2,.4,1]],obstacle:"mesa",mats:[]},reef:{far:[["coral",1,2.2,3],["anemone",1,2,1.5],["wreck",.8,1.2,.35],["kelp",1,1.6,2],["palm",.9,1.2,.8]],near:[["shell",.8,1.6,2],["anemone",.4,.6,.6]],obstacle:"coral",mats:[]},clay:{far:[["stand",.9,1.1,.6],["tower",1,1.15,.45],["tires",1,1.3,1.5],["haybale",1,1.2,1.2],["flagpole",1,1,.4]],near:[["tires",.6,.8,.3]],obstacle:"tires",mats:[]},rift:{far:[["spire",.8,1.6,2],["crystal",1,2.2,2.5],["mote",.5,2,1.5]],near:[["crystal",.3,.5,1]],obstacle:"crystal",mats:[]}};function Nu(r,t){let e=t.reduce((i,s)=>i+s[3],0),n=r()*e;for(let i of t)if(n-=i[3],n<=0)return i;return t[0]}function Fu(r,t,e="high"){let n=r.land,i=r.landId,s=r.map.zones,a=new te,o=kn(r.seed*13+1),l=r.seed%997,c=1e9,h=-1e9,u=1e9,d=-1e9;for(let J of s)c=Math.min(c,J.x-J.r),h=Math.max(h,J.x+J.r),u=Math.min(u,J.z-J.r),d=Math.max(d,J.z+J.r);let f=34;c-=f,h+=f,u-=f,d+=f;let g=h-c,x=d-u,m=e==="low"?1.25:e==="medium"?1:.85,p=Math.ceil(g/m),b=Math.ceil(x/m),v=new ln(g,x,p,b);v.rotateX(-Math.PI/2),v.translate((c+h)/2,0,(u+d)/2);let S=v.attributes.position,M=S.count,E=new Float32Array(M*3),A=new Float32Array(M),L=v.attributes.uv,B=new _t(n.pal.path),y=new _t(n.pal.rough),R=new _t(n.pal.cliff),Z=new _t(n.pal.accent),j=!!n.pal.water,P=new _t,W=new Float32Array(M);for(let J=0;J<M;J++){let q=S.getX(J),it=S.getZ(J),ft=r.walkDist(q,it),lt=za(q*.09,it*.09,l),bt=za(q*.6,it*.6,l+5,2),Pt=0;if(i==="pass"?Pt=tn(.4,4,ft)*(1.2+lt*3.2)+tn(5,16,ft)*(lt>.5?5:2)*lt:i==="clay"?Pt=tn(.8,2.5,ft)*.9+tn(9,18,ft)*1.5:i==="reef"?Pt=-tn(.6,3.5,ft)*1.6+tn(3,9,ft)*(lt>.55?(lt-.55)*7:0):Pt=-tn(.5,3,ft)*3.5-tn(4,14,ft)*6+tn(4,12,ft)*(lt>.58?(lt-.58)*26:0),ft<0&&(Pt+=(bt-.5)*.04),W[J]=Pt,S.setY(J,Pt),ft<0){P.copy(B).lerp(y,tn(.35,.75,lt+bt*.3)*.55+tn(-1.5,0,ft)*.45);for(let T of s){if(T.kind==="start"||T.kind==="cache")continue;let _=Math.hypot(q-T.x,it-T.z);Math.abs(_-(T.r-.9))<.22&&(P.lerp(Z,.65),A[J]=.15)}}else P.copy(y).lerp(R,tn(.3,3.5,ft)*(.6+lt*.4)),j&&Pt<-.3&&P.lerp(new _t(n.pal.water),tn(-.3,-1.6,Pt)*.6);P.multiplyScalar(.85+bt*.3),E[J*3]=P.r,E[J*3+1]=P.g,E[J*3+2]=P.b,L.setXY(J,q/7,it/7)}v.setAttribute("color",new se(E,3)),v.setAttribute("aEmis",new se(A,1)),v.computeVertexNormals();let V=Ux(l),K=Ua(t,{map:V,bump:V,bumpScale:1.2,roughness:i==="rift"?.6:.95,key:"g"}),X=new zt(v,K);X.receiveShadow=!0,a.add(X);let Y=(J,q)=>{let it=(J-c)/g*p,ft=(q-u)/x*b,lt=Math.max(0,Math.min(p-1,Math.floor(it))),bt=Math.max(0,Math.min(b-1,Math.floor(ft)));return W[bt*(p+1)+lt]},rt=zx[i],et=new Xt,yt=Math.round(g*x/(e==="low"?9:5.5)),Ut=0,H=e==="low"?260:520;for(let J=0;J<yt&&Ut<H;J++){let q=c+o()*g,it=u+o()*x,ft=r.walkDist(q,it);if(ft>1.4&&ft<26){let lt=Nu(o,rt.far);if(lt[0]==="stand"&&(ft<5||ft>9)||lt[0]==="tower"&&(ft<4||ft>8)||lt[0]==="mesa"&&ft<4||lt[0]==="wreck"&&ft<3)continue;let bt=lt[1]+o()*(lt[2]-lt[1]),Pt=o()*en;if(lt[0]==="stand"||lt[0]==="tower"||lt[0]==="sign"){let $=r.walkDist(q+.5,it)-r.walkDist(q-.5,it),st=r.walkDist(q,it+.5)-r.walkDist(q,it-.5);Pt=Math.atan2(-st,-$)}let T=Y(q,it),_=et.list.length;if(xi[lt[0]](et,q,it,Pt,bt,n,o),T!==0)for(let G=_;G<et.list.length;G++)et.list[G].translate(0,T,0);Ut++}else if(ft<-.8&&o()<.35){let lt=Nu(o,rt.near),bt=lt[1]+o()*(lt[2]-lt[1]);xi[lt[0]](et,q,it,o()*en,bt,n,o),Ut++}}if(i==="clay")for(let J=0;J<900;J++){let q=c+o()*g,it=u+o()*x,ft=r.walkDist(q,it);if(Math.abs(ft-.7)>.12)continue;let lt=.5,bt=r.walkDist(q+lt,it)-r.walkDist(q-lt,it),Pt=r.walkDist(q,it+lt)-r.walkDist(q,it-lt);xi.fence(et,q,it,Math.atan2(Pt,bt)+Math.PI/2)}for(let J of s)if(J.obstacles)for(let q of J.obstacles){let it=kn(q.seed);if(i==="pass")xi.mesa(et,q.x,q.z,it()*en,q.r*.95,n,it);else if(i==="reef")et.lowsph(q.r*.9,n.pal.cliff,q.x,q.r*.35,q.z,0,it()*en,0,1,.7,1),xi.coral(et,q.x,q.z,it()*en,q.r*.9,n,it);else if(i==="clay"){for(let ft=0;ft<3;ft++){let lt=ft*en/3+it();xi.tires(et,q.x+Math.cos(lt)*q.r*.45,q.z+Math.sin(lt)*q.r*.45,0,q.r*.75,n,it)}xi.haybale(et,q.x,q.z,it()*en,q.r*.7)}else et.lowsph(q.r*.85,n.pal.rock,q.x,q.r*.4,q.z,it(),it(),0),xi.crystal(et,q.x,q.z,it()*en,q.r*.9,n,it)}let nt=Ua(t,{roughness:.8,key:"p"}),gt=new zt(et.geo(),nt);gt.castShadow=!0,gt.receiveShadow=!0,a.add(gt);let Ct=null;if(j){let J=new ln(g,x,1,1);J.rotateX(-Math.PI/2),J.translate((c+h)/2,i==="rift"?-2.4:-.45,(u+d)/2);let q=new re({transparent:!0,depthWrite:!1,fog:!0,uniforms:In.merge([ht.fog,{uTime:{value:0},uCol:{value:new _t(n.pal.water)},uDeep:{value:i==="rift"?1:0},uStatic:t.uStatic,uZones:t.uZones}]),vertexShader:`varying vec3 vW; #include <fog_pars_vertex>
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`.replace("varying vec3 vW; ",`varying vec3 vW;
`),fragmentShader:`uniform float uTime; uniform vec3 uCol; uniform float uDeep; uniform float uStatic; uniform vec4 uZones[${Gi}]; varying vec3 vW;
#include <fog_pars_fragment>
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main(){
  vec2 p = vW.xz * 0.35;
  float c = n(p + vec2(uTime * 0.3, uTime * 0.2)) * n(p * 1.7 - vec2(uTime * 0.25, -uTime * 0.15));
  float caust = smoothstep(0.18, 0.32, c) - smoothstep(0.32, 0.5, c);
  vec3 col = uCol * (0.75 + 0.5 * n(p * 0.5 + uTime * 0.05)) + vec3(0.6, 0.95, 1.0) * caust * (1.0 - uDeep * 0.6);
  if (uDeep > 0.5) col += vec3(0.4, 0.6, 1.0) * pow(h(floor(vW.xz * 2.0)), 40.0) * (0.5 + 0.5 * sin(uTime * 3.0 + vW.x));
  float g = 1.0;
  for (int i = 0; i < ${Gi}; i++) { vec4 z = uZones[i]; if (z.z <= 0.0) continue; g = min(g, smoothstep(z.z - 5.0, z.z, length(vW.xz - z.xy))); }
  g *= uStatic;
  float L = dot(col, vec3(0.3, 0.59, 0.11));
  col = mix(col, vec3(L * 0.85 + 0.05), g);
  gl_FragColor = vec4(col, uDeep > 0.5 ? 0.92 : 0.78);
  #include <fog_fragment>
}`});Ct=new zt(J,q),Ct.renderOrder=2,a.add(Ct)}let Mt=[];for(let J of s){if(J.kind==="start"||J.kind==="cache")continue;let q=new zt(new yn(J.r-.25,J.r+.1,72,1),new Rn({color:n.eye,transparent:!0,opacity:.4,blending:vn,depthWrite:!1,fog:!1}));q.rotation.x=-Math.PI/2,q.position.set(J.x,.04,J.z),a.add(q),Mt.push({zone:J,mesh:q})}let vt=new re({transparent:!0,depthWrite:!1,side:mn,blending:vn,uniforms:{uTime:{value:0},uCol:{value:new _t(n.eye)},uA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; uniform vec3 uCol; uniform float uA; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  float bands = 0.5 + 0.5 * sin(vUv.y * 40.0 - uTime * 6.0);
  float sn = h(floor(vec2(vUv.x * 300.0, vUv.y * 30.0)) + floor(uTime * 20.0));
  float fade = (1.0 - vUv.y) * (1.0 - vUv.y);
  float a = (0.25 + 0.35 * bands * sn + 0.4 * smoothstep(0.92, 1.0, 1.0 - vUv.y)) * fade * uA;
  gl_FragColor = vec4(mix(vec3(0.8), uCol, 0.6) * 1.6, a);
}`}),Yt=new zt(new Cn(1,1,1,96,1,!0),vt);Yt.visible=!1,Yt.renderOrder=3,a.add(Yt);let At=null,z=s.find(J=>J.kind==="cache");if(z){let J=new te,q=new Xt;q.box(1.4,.8,1,7031346,0,.4,0),q.box(1.46,.1,1.06,14266972,0,.1,0),q.box(1.46,.1,1.06,14266972,0,.7,0),q.glow(1.2,()=>q.box(1.3,.06,.9,16769955,0,.8,0));let it=new Xt;it.box(1.46,.3,1.06,8215102,0,.15,.53),it.box(.2,.2,.1,14266972,0,.1,1.07);let ft=Ua(t,{roughness:.7,key:"c"}),lt=new zt(q.geo(),ft);lt.castShadow=!0;let bt=new zt(it.geo(),ft);bt.castShadow=!0;let Pt=new te;Pt.position.set(0,.8,-.53),Pt.add(bt),J.add(lt,Pt),J.position.set(z.x,0,z.z),J.rotation.y=o()*en,a.add(J),At={group:J,lid:Pt,zone:z,open:0}}let pe=0;return{group:a,groundH:Y,rings:Mt,wall:Yt,cache:At,waterMesh:Ct,bounds:{x0:c,x1:h,z0:u,z1:d},update(J,q){pe+=J,t.uTime.value=pe,q.over==="win"&&(t.uStatic.value=Math.max(0,t.uStatic.value-J*.35));let it=t.uZones.value,ft=0;for(let bt of q.map.zones){if(ft>=Gi)break;if(bt.cleared){let Pt=Math.min(1,(bt.cleanse??99)/2.6);it[ft++].set(bt.x,bt.z,Pt<=0?0:(bt.r+2)*(.25+.75*Math.sqrt(Pt))+Pt*5,0)}}for(;ft<Gi;ft++)it[ft].set(0,0,-1,0);Ct&&(Ct.material.uniforms.uTime.value=pe);for(let bt of Mt){let Pt=bt.zone,T=bt.mesh.material,_=Pt.cleared||q.zone===Pt?0:.35+Math.sin(pe*2.5)*.12;T.opacity+=(_-T.opacity)*Math.min(1,J*4),bt.mesh.visible=T.opacity>.01}let lt=q.sealed&&q.zone;vt.uniforms.uTime.value=pe,vt.uniforms.uA.value+=((lt?1:0)-vt.uniforms.uA.value)*Math.min(1,J*3),lt&&(Yt.position.set(q.zone.x,1.6,q.zone.z),Yt.scale.set(q.zone.r+.3,3.2,q.zone.r+.3)),Yt.visible=vt.uniforms.uA.value>.02,At&&(At.zone.cleared&&(At.open=Math.min(1,At.open+J*3)),At.lid.rotation.x=-At.open*1.9)}}}var Vi=Math.PI*2,Na={low:{px:1,shadow:0,bloom:!1},medium:{px:1.5,shadow:1024,bloom:!0},high:{px:2,shadow:2048,bloom:!0}},ql={yuki:15622037,mochi:16751173,tony:2792847},Ou={pass:[16751196,2792847,16765503,16735631],reef:[6222079,16744302,8191947,16765503],clay:[16765503,16735562,16777215,5943039],rift:[6222079,11832575,8191947,16777215]};function Bu(r,t){let e=Na[t.quality]||Na.high,n;try{n=new bs({canvas:r,antialias:t.quality!=="low",powerPreference:"high-performance"})}catch{n=new bs({canvas:r,antialias:!1})}n.toneMapping=nr,n.toneMappingExposure=1.05,n.outputColorSpace=We,n.shadowMap.enabled=e.shadow>0,n.shadowMap.type=Pl;let i={renderer:n,composer:null,bloom:null,q:e,settings:t,w:1,h:1};return i.setQuality=s=>{i.q=Na[s.quality]||Na.high,i.settings=s,n.shadowMap.enabled=i.q.shadow>0,n.shadowMap.needsUpdate=!0,i.resize(i.w,i.h)},i.resize=(s,a)=>{i.w=s,i.h=a;let o=Math.min(i.q.px,typeof window<"u"&&window.devicePixelRatio||1);n.setPixelRatio(o),n.setSize(s,a,!1),i.composer&&(i.composer.setPixelRatio(o),i.composer.setSize(s,a))},i.render=(s,a)=>{let o=i.q.bloom&&i.settings.bloom!==!1;if(o&&!i.composer&&!i.bloomFailed)try{i.composer=new Ca(n),i.renderPass=new Pa(s,a),i.composer.addPass(i.renderPass),i.bloom=new Ts(new ot(i.w,i.h),.55,.45,.82),i.composer.addPass(i.bloom),i.composer.addPass(new Ia),i.resize(i.w,i.h)}catch{i.bloomFailed=!0,i.composer=null}if(o&&i.composer){i.renderPass.scene=s,i.renderPass.camera=a;try{if(!i.bloomChecked){i.bloomChecked=!0;let l=n.getContext(),c=new Uint8Array(4),h=[[.5,.5],[.3,.4],[.7,.6],[.5,.25],[.5,.75]],u=()=>{let g=0;for(let[x,m]of h)l.readPixels(Math.floor(l.drawingBufferWidth*x),Math.floor(l.drawingBufferHeight*m),1,1,l.RGBA,l.UNSIGNED_BYTE,c),g+=c[0]+c[1]+c[2];return g};n.render(s,a);let d=u();i.composer.render();let f=u();d>30&&f<d*.25&&(i.bloomFailed=!0,i.composer=null,n.render(s,a));return}i.composer.render();return}catch{i.bloomFailed=!0,i.composer=null}}n.render(s,a)},i}var Nx=`attribute float size; attribute vec4 pcol; varying vec4 vC; uniform float uScale;
void main(){ vC = pcol; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = size * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,kx=`varying vec4 vC; uniform float uSoft;
void main(){ float d = length(gl_PointCoord - 0.5); float a = uSoft > 0.5 ? smoothstep(0.5, 0.0, d) : smoothstep(0.5, 0.35, d); if (a < 0.01) discard; gl_FragColor = vec4(vC.rgb, vC.a * a); }`,Fa=class{constructor(t,e){this.n=t,this.i=0,this.d=new Float32Array(t*14);let n=new ve;this.pos=new Float32Array(t*3),this.col=new Float32Array(t*4),this.size=new Float32Array(t),n.setAttribute("position",new se(this.pos,3).setUsage(Hi)),n.setAttribute("pcol",new se(this.col,4).setUsage(Hi)),n.setAttribute("size",new se(this.size,1).setUsage(Hi)),this.mat=new re({vertexShader:Nx,fragmentShader:kx,transparent:!0,depthWrite:!1,blending:e?vn:oi,uniforms:{uScale:{value:400},uSoft:{value:e?1:0}}}),this.points=new ca(n,this.mat),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geo=n}emit(t,e,n,i,s,a,o,l,c,h=0,u=0){let d=this.i*14;this.i=(this.i+1)%this.n;let f=typeof o=="number"?Fx.setHex(o):o,g=this.d;g[d]=t,g[d+1]=e,g[d+2]=n,g[d+3]=i,g[d+4]=s,g[d+5]=a,g[d+6]=f.r,g[d+7]=f.g,g[d+8]=f.b,g[d+9]=l,g[d+10]=c,g[d+11]=c,g[d+12]=h,g[d+13]=u}burst(t,e,n,i,s,a,o,l,c={}){for(let h=0;h<i;h++){let u=Math.random()*Vi,d=c.flat?.15+Math.random()*.4:Math.random()*2-1,f=a*(.4+Math.random()*.6),g=Math.sqrt(1-d*d);this.emit(t+(Math.random()-.5)*(c.spread||0),e,n+(Math.random()-.5)*(c.spread||0),Math.cos(u)*g*f,Math.abs(d)*f*(c.up??1)+(c.lift||0),Math.sin(u)*g*f,Array.isArray(s)?s[Math.random()*s.length|0]:s,o*(.6+Math.random()*.8),l*(.6+Math.random()*.6),c.grav??6,c.drag??2)}}update(t){let e=this.d,n=this.pos,i=this.col,s=this.size;for(let a=0;a<this.n;a++){let o=a*14;if(e[o+10]<=0){s[a]=0;continue}e[o+10]-=t;let l=Math.max(0,1-e[o+13]*t);e[o+3]*=l,e[o+5]*=l,e[o+4]=e[o+4]*l-e[o+12]*t,e[o]+=e[o+3]*t,e[o+1]+=e[o+4]*t,e[o+2]+=e[o+5]*t,e[o+1]<.02&&e[o+12]>0&&(e[o+1]=.02,e[o+4]*=-.3);let c=Math.max(0,e[o+10]/e[o+11]);n[a*3]=e[o],n[a*3+1]=e[o+1],n[a*3+2]=e[o+2],i[a*4]=e[o+6],i[a*4+1]=e[o+7],i[a*4+2]=e[o+8],i[a*4+3]=Math.min(1,c*1.6),s[a]=e[o+9]*(.35+.65*c)}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.pcol.needsUpdate=!0,this.geo.attributes.size.needsUpdate=!0}},Fx=new _t,Yl="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";function Ox(){return new re({transparent:!0,depthWrite:!1,uniforms:{uP:{value:0},uCol:{value:new _t(16730682)},uA:{value:1}},vertexShader:Yl,fragmentShader:`uniform float uP; uniform vec3 uCol; uniform float uA; varying vec2 vUv;
void main(){ float d = length(vUv - 0.5) * 2.0; if (d > 1.0) discard;
  float rim = smoothstep(0.9, 0.97, d) * (1.0 - smoothstep(0.98, 1.0, d));
  float fill = step(d, uP) * 0.32 + smoothstep(uP - 0.06, uP, d) * step(d, uP) * 0.5;
  gl_FragColor = vec4(uCol * 1.4, (rim * 0.95 + fill + 0.1) * uA); }`})}function Bx(){return new re({transparent:!0,depthWrite:!1,uniforms:{uP:{value:0},uCol:{value:new _t(16730682)},uA:{value:1}},vertexShader:Yl,fragmentShader:`uniform float uP; uniform vec3 uCol; uniform float uA; varying vec2 vUv;
void main(){ float e = smoothstep(0.0, 0.06, vUv.y) * smoothstep(1.0, 0.94, vUv.y);
  float edge = 1.0 - smoothstep(0.03, 0.09, min(vUv.y, 1.0 - vUv.y));
  float chev = step(0.5, fract(vUv.x * 10.0 - vUv.y * 0.6 * 0.0 - uP * 3.0)) * 0.12;
  float fill = step(vUv.x, uP) * 0.3;
  gl_FragColor = vec4(uCol * 1.4, (edge * 0.9 + fill + chev + 0.08) * e * uA); }`})}var Me=class{constructor(t,e){this.parent=t,this.make=e,this.live=new Map,this.free=[]}get(t){let e=this.live.get(t);return e?e.fresh=!1:(e=this.free.pop()||this.make(),e.obj.visible=!0,e.obj.parent||this.parent.add(e.obj),e.born=performance.now(),e.fresh=!0,this.live.set(t,e)),e.seen=!0,e}sweep(){for(let[t,e]of this.live)e.seen?e.seen=!1:(e.obj.visible=!1,this.live.delete(t),this.free.push(e))}clear(){for(let[,t]of this.live)t.obj.visible=!1,this.free.push(t);this.live.clear()}},ka=null;function Hx(){if(ka||typeof document>"u")return ka;let r=document.createElement("canvas");r.width=r.height=128;let t=r.getContext("2d");if(!t)return null;let e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(255,255,255,0.9)"),e.addColorStop(.55,"rgba(255,255,255,0.45)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ka=new ws(r),ka}function ke(r,t,e=1){return new zt(r,new Rn({color:t,transparent:!0,opacity:e,blending:vn,depthWrite:!1,toneMapped:!1}))}function Gx(r){let t=new Xt;t.cyl(.035,.035,1.1,6,9067051,0,0,0,0,0,Math.PI/2),t.cone(.16,.18,12,14240570,.62,0,0,0,0,Math.PI/2),t.cyl(.165,.165,.03,12,12071466,.71,0,0,0,0,Math.PI/2);for(let n=0;n<3;n++)t.box(.18,.1,.012,Dn.ribbons[n],-.48,0,0,n*Math.PI/3,0,0);t.glow(.6,()=>t.sph(.05,16777215,.73,0,0));let e=new zt(t.geo(),r);return e.castShadow=!0,e}function Vx(r){let t=new Xt;return t.glow(.7,()=>{t.cyl(.07,.07,.5,8,16769971,0,0,0,0,0,Math.PI/2);for(let e of[-.25,.25])for(let n of[-.07,.07])t.sph(.09,16769971,e,0,n)}),new zt(t.geo(),r)}function Wx(r){let t=new Xt;t.glow(.22,()=>t.sph(.32,16775406,0,0,0)),t.glow(.9,()=>{for(let n=0;n<10;n++){let i=n*Vi/10;t.sph(.045,14692410,Math.cos(i)*.3,Math.sin(i)*.3*.55,Math.sin(i)*.12+.1),t.sph(.045,14692410,Math.cos(i)*.3,Math.sin(i)*.3*.55,-Math.sin(i)*.12-.1)}});let e=new zt(t.geo(),r);return e.castShadow=!0,e}function Xx(r){let t=new Xt;for(let n=0;n<3;n++){let i=n*Vi/3;t.sph(.13,Dn.ribbons[n],Math.cos(i)*.45,0,Math.sin(i)*.45),t.cyl(.015,.015,.45,4,15260864,Math.cos(i)*.22,0,Math.sin(i)*.22,0,-i,Math.PI/2)}let e=new zt(t.geo(),r);return e.castShadow=!0,e}function qx(r){let t=new Xt;return t.glow(.8,()=>t.cyl(.32,.32,.07,16,16765503,0,0,0,Math.PI/2,0,0)),t.glow(.4,()=>t.cyl(.2,.2,.08,12,14263584,0,0,0,Math.PI/2,0,0)),new zt(t.geo(),r)}function Yx(r,t,e){let n=new Xt,i=new _t(rn[e].color).getHex();return n.glow(.6,()=>{t==="weapon"?(n.box(.9,.1,.1,14212579,0,0,0,0,0,.8),n.box(.22,.22,.12,i,-.3,-.25,0,0,0,.8)):t==="charm"?(n.tor(.22,.06,i,void 0,0,0,0),n.ico(.13,16777215,0,-.26,0)):(n.box(.45,.5,.18,i,0,0,0),n.box(.5,.1,.2,16777215,0,.2,0))}),new zt(n.geo(),r)}var ar=class{constructor(t,e,n,i={}){this.R=t,this.game=e,this.S=n,this.showcase=!!i.showcase;let s=e.land,a=this.scene=new la;a.background=new _t(s.fog),a.fog=new oa(s.fog,s.fogNear,s.fogFar),this.camera=new ze(32,1,.5,420),this.camT=new C(e.hero.x,0,e.hero.z),this.camD=0,this.intro=1;let o=new _a(s.hemi[0],s.hemi[1],s.hemi[2]);a.add(o);let l=this.sun=new ba(s.sun.color,s.sun.i),c=new C(...s.sun.dir).normalize();if(this.sunDir=c,l.castShadow=t.q.shadow>0,l.castShadow&&(l.shadow.mapSize.set(t.q.shadow,t.q.shadow),l.shadow.bias=-6e-4,l.shadow.normalBias=.03,l.shadow.radius=3),a.add(l,l.target),this.heroLight=new er(s.heroLight,e.landId==="rift"||e.landId==="clay"?22:9,13,1.6),a.add(this.heroLight),this.U=ku(),this.showcase&&(this.U.uStatic.value=0),this.world=Fu(e,this.U,n.quality),a.add(this.world.group),e.landId==="reef"){let f=e.map.zones.find(g=>g.kind==="boss");if(f&&this.world.waterMesh){let g=new zt(new Fi(f.r+1.5,64),this.world.waterMesh.material);g.rotation.x=-Math.PI/2,g.position.set(f.x,.05,f.z),g.renderOrder=2,a.add(g)}}this.charMat=Da(),this.models={yuki:Ru(this.charMat),mochi:Cu(this.charMat),tony:Pu(this.charMat)};for(let f of Kt){let g=this.models[f];g.root.visible=!1,g.root.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),a.add(g.root),g.spin=0,g.swapT=0}this.syncGear(),this.heroRing=ke(new yn(.62,.8,40),16777215,.55),this.heroRing.rotation.x=-Math.PI/2,this.heroRing.position.y=.05,a.add(this.heroRing),this.aimLine=ke(new ln(1,.12),16777215,.35),this.aimLine.rotation.x=-Math.PI/2,this.aimLine.position.y=.06,a.add(this.aimLine),this.hol={};let h={shambler:140,runner:140,spitter:80,brute:40,crawler:180};for(let f of Object.keys(h)){let g=s.foes[f].look,x=Lu(f,g),m=h[f],p=new pi(new Float32Array(m*4),4).setUsage(Hi),b=new pi(new Float32Array(m*4),4).setUsage(Hi);x.setAttribute("iAnim",p),x.setAttribute("iMisc",b);let v=Xl(s.eye),S=new Ms(x,v,m);S.count=0,S.frustumCulled=!1,S.castShadow=!0,S.receiveShadow=!0,S.customDepthMaterial=Xl(s.eye,!0),S.instanceMatrix.setUsage(Hi),a.add(S),this.hol[f]={mesh:S,iAnim:p,iMisc:b,cap:m}}let u=new ln(1,1);u.rotateX(-Math.PI/2),this.marks=new Ms(u,new re({transparent:!0,depthWrite:!1,uniforms:{uCol:{value:new _t(s.eye)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 uCol; varying vec2 vUv; void main(){ float d = length(vUv - 0.5) * 2.0; if (d > 1.0) discard; float a = smoothstep(1.0, 0.75, d) * 0.45 + smoothstep(0.72, 0.85, d) * smoothstep(1.0, 0.88, d) * 0.6; gl_FragColor = vec4(mix(vec3(0.0), uCol, smoothstep(0.7, 0.85, d)), a); }"}),500),this.marks.frustumCulled=!1,this.marks.count=0,this.marks.renderOrder=1,this.marks.position.y=.035,a.add(this.marks);let d=new Xt;for(let f=0;f<4;f++)d.glow(.7,()=>d.tor(.62+f*.05,.035,Dn.ribbons[f],void 0,0,.5+f*.18,0,Math.PI/2,0,f*.3));this.binds=new Ms(d.geo(),Da(),200),this.binds.frustumCulled=!1,this.binds.count=0,a.add(this.binds),this.glow=new Fa(n.quality==="low"?1400:3e3,!0),this.dust=new Fa(900,!1),a.add(this.glow.points,this.dust.points),this.fxMat=Da(),this.pools={bolt:new Me(a,()=>{let f=ke(new ki(.13,.55,3,8),16757575);f.rotation.z=Math.PI/2;let g=new te;g.add(f);let x=ke(new Zn(.11,8,6),16777215);return g.add(x),{obj:g}}),arrow:new Me(a,()=>({obj:Gx(this.fxMat)})),treat:new Me(a,()=>({obj:Vx(this.fxMat)})),bola:new Me(a,()=>({obj:Xx(this.fxMat)})),ball:new Me(a,()=>({obj:Wx(this.fxMat)})),glob:new Me(a,()=>{let f=new te;return f.add(ke(new $n(.34,1),new _t(s.eye).multiplyScalar(.8))),f.add(new zt(new $n(.26,1),new Pn({color:6975608,roughness:.4}))),{obj:f}}),coin:new Me(a,()=>({obj:qx(this.fxMat)})),orb:new Me(a,()=>{let f=new te;return f.add(ke(new Zn(.42,14,10),6222079,.55)),f.add(ke(new Zn(.22,10,8),16777215)),{obj:f}}),clay:new Me(a,()=>({obj:new zt(new $n(.4,0),new Pn({color:9058848,roughness:1,emissive:4198400}))})),circle:new Me(a,()=>{let f=new zt(new ln(2,2),Ox());return f.rotation.x=-Math.PI/2,f.renderOrder=4,{obj:f}}),line:new Me(a,()=>{let f=new te,g=new zt(new ln(1,1),Bx());return g.rotation.x=-Math.PI/2,g.position.x=.5,g.renderOrder=4,f.add(g),f.userData.m=g,{obj:f}}),trail:new Me(a,()=>{let f=ke(new Fi(1,20),16735631,.35),g=Hx();return g&&(f.material.map=g,f.material.needsUpdate=!0),f.rotation.x=-Math.PI/2,{obj:f}}),worm:new Me(a,()=>{let f=new zt(new Fi(1,48),new re({transparent:!0,depthWrite:!1,blending:vn,uniforms:{uT:{value:0},uA:{value:1}},vertexShader:Yl,fragmentShader:"uniform float uT; uniform float uA; varying vec2 vUv; void main(){ vec2 p = vUv - 0.5; float d = length(p) * 2.0; float a = atan(p.y, p.x); float sw = 0.5 + 0.5 * sin(a * 5.0 + d * 14.0 - uT * 9.0); float core = smoothstep(0.35, 0.0, d); vec3 c = mix(vec3(0.6, 0.35, 1.0), vec3(0.3, 1.0, 0.95), sw); gl_FragColor = vec4(c * 1.5 + core, (sw * 0.6 + core) * smoothstep(1.0, 0.6, d) * uA); }"}));return f.rotation.x=-Math.PI/2,f.renderOrder=4,{obj:f}}),bind:new Me(a,()=>{let f=ke(new yn(.9,1,48),16765503,.8);return f.rotation.x=-Math.PI/2,{obj:f}}),spark:new Me(a,()=>({obj:ke(new ga(.16,0),16769162)})),heal:new Me(a,()=>{let f=new Xt;f.glow(1.2,()=>{f.box(.42,.13,.13,8191851),f.box(.13,.42,.13,8191851)});let g=new te;g.add(new zt(f.geo(),this.fxMat));let x=ke(new yn(.3,.45,24),8191851,.5);return x.rotation.x=-Math.PI/2,x.position.y=-.55,g.add(x),{obj:g}}),item:new Me(a,()=>{let f=new te,g=ke(new Cn(.16,.32,6,12,1,!0),16777215,.4);g.position.y=3,f.add(g);let x=ke(new yn(.4,.62,32),16777215,.6);return x.rotation.x=-Math.PI/2,x.position.y=.05,f.add(x),f.userData={beam:g,ring:x,icon:null},{obj:f}}),paint:new Me(a,()=>{let f=Iu(this.charMat);return f.root.traverse(g=>{g.isMesh&&(g.castShadow=!0)}),{obj:f.root,m:f}})},this.arcs=[];for(let f=0;f<5;f++){let g=ke(new yn(1.55,2.75,32,1,-1,2),16761052,0);g.rotation.x=-Math.PI/2,g.visible=!1,a.add(g),this.arcs.push({m:g,t:1})}this.waves=[],this.boss=null,this.portal=null,this.t=0,this.freeCols=Ou[e.landId]||Ou.pass,this._m=new ne,this._q=new on,this._e=new Ye,this._v=new C,this._s=new C,this.resize(t.w,t.h)}syncGear(){let t=this.game.save,e=t.heroes.yuki.equip.weapon,n=t.inv.find(i=>i.id===e);this.models.yuki.setBat(n?n.power==="dash2"?"golden":n.look||(n.rarity>=2?"cricket":"bat"):"bat")}resize(t,e){this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.glow.mat.uniforms.uScale.value=this.dust.mat.uniforms.uScale.value=e*this.R.renderer.getPixelRatio()/(2*Math.tan(16*Math.PI/180))}project(t,e,n){return this._v.set(t,e,n).project(this.camera),{x:(this._v.x+1)/2*this.R.w,y:(1-this._v.y)/2*this.R.h,on:this._v.z<1}}groundAt(t,e){let n=this._v.set(t/this.R.w*2-1,-(e/this.R.h)*2+1,.5).unproject(this.camera),i=this.camera.position,s=n.x-i.x,a=n.y-i.y,o=n.z-i.z;if(a>-1e-4)return null;let l=(.6-i.y)/a;return{x:i.x+s*l,z:i.z+o*l}}camDistance(){let t=this.R.w/this.R.h,e=32*Math.PI/180,n=Math.tan(e/2),i=n*t,s={close:.84,normal:1,far:1.2}[this.S.zoom]||1,a=t>=1?18.5:10.8,o=t>=1?11.5:0,l=a/2/i,c=o*Math.sin(55*Math.PI/180)/2/n;return Math.max(l,c)*s}onEvents(t){let e=this.game,n=this.glow,i=this.dust;for(let s of t)switch(s.type){case"swing":{let a=this.arcs.find(o=>o.t>=1)||this.arcs[0];a.t=0,a.m.position.set(s.x,.9,s.z),a.m.rotation.set(-Math.PI/2,0,s.a),a.m.scale.setScalar(s.step===2?1.25:1),a.m.userData.big=s.step===2,a.m.material.color.setHex(s.step===2?16769264:16748480);break}case"shoot":n.burst(s.x+Math.cos(s.a)*.3,1.1,s.z+Math.sin(s.a)*.3,5,s.hero==="mochi"?16760944:16777215,4,.35,.18,{grav:0});break;case"dash":n.burst(s.x,.4,s.z,16,[16735631,16765503,16777215],7,.45,.4,{flat:!0}),this.models.yuki.drift=.45;break;case"knock":{let a=this.arcs.find(o=>o.t>=1)||this.arcs[0];a.t=0,a.m.position.set(s.x,.9,s.z),a.m.rotation.set(-Math.PI/2,0,s.a),a.m.scale.setScalar(1.25),a.m.userData.big=!0,a.m.material.color.setHex(16769264),n.burst(s.x+Math.cos(s.a)*1.2,1.1,s.z+Math.sin(s.a)*1.2,18,[16777215,16748480,16765503],9,.35,.3,{grav:0});break}case"bonk":for(let a=0;a<(s.boss?3:5);a++){let o=a*Vi/5;this.glow.emit(s.x+Math.cos(o)*.5,s.boss?3.2:2.1,s.z+Math.sin(o)*.5,-Math.sin(o)*2.2,.6,Math.cos(o)*2.2,16769354,.42,1,0,1.2)}break;case"spin":this.models.yuki.spin=.45,this.ring(s.x,s.z,3.6,16748480,.35),n.burst(s.x,.9,s.z,30,[16735631,16777215],9,.4,.45,{flat:!0,grav:0});break;case"worm":n.burst(s.tx,1,s.tz,20,[11832575,6222079],5,.5,.4,{grav:0}),this.models.mochi.swapT=.3;break;case"barrage":n.burst(s.x,1,s.z,14,16769971,6,.4,.3,{grav:0});break;case"throw":this.models.tony.throwT=.35;break;case"bola":this.ring(s.x,s.z,s.r,16765503,.45),n.burst(s.x,.6,s.z,26,Dn.ribbons,7,.45,.6,{flat:!0});break;case"charge":n.burst(s.x,.5,s.z,20,16052198,5,.6,.6);break;case"chargeEnd":i.burst(s.x,.3,s.z,14,13153434,4,.9,.9,{flat:!0,grav:1});break;case"heal":n.burst(s.x,1,s.z,14,8191851,3,.35,.8,{grav:-2,lift:1});break;case"getHeal":{let a=e.hero;n.burst(a.x,1,a.z,18,8191851,3,.35,.9,{grav:-2,lift:1.5});break}case"hurt":n.burst(s.x,1.1,s.z,8,16726586,5,.35,.3),this.hurtT=.2;break;case"swap":{let a=ql[s.hero];n.burst(s.x,1,s.z,34,[a,16777215],8,.5,.5,{flat:!0,grav:0}),this.ring(s.x,s.z,3.2,a,.35),this.models[s.hero].swapT=.35;break}case"down":n.burst(s.x,1,s.z,30,[16777215,10133670],5,.5,.8,{lift:2,grav:-1});break;case"rise":i.burst(s.x,.15,s.z,s.type==="crawler"?5:9,[9080726,7238520],3,.6,.7,{flat:!0,grav:2}),s.elite&&n.burst(s.x,.5,s.z,16,16765503,4,.4,.7,{grav:-1});break;case"free":n.burst(s.x,1,s.z,s.elite?40:s.type==="crawler"?8:16,this.freeCols,s.elite?8:5,.42,.9,{grav:-1.5,lift:1.5});break;case"hit":n.burst(s.x,s.boss?2.2:1,s.z,s.crit?10:4,s.crit?[16769162,16777215]:16777215,s.crit?7:4,s.crit?.45:.3,.2,{grav:0});break;case"slam":this.ring(s.x,s.z,s.r,s.src==="stomp"||s.src==="reel"?16765503:16743002,.4),i.burst(s.x,.2,s.z,22,[11049608,9080726],6,1,.9,{flat:!0,grav:1,spread:s.r});break;case"burst":this.ring(s.x,s.z,s.r,11832575,.4),n.burst(s.x,1,s.z,40,[11832575,6222079,16777215],10,.5,.6,{grav:0});break;case"crash":i.burst(s.x,.4,s.z,40,[11883311,8008736],9,1.1,1.2,{grav:4}),n.burst(s.x,1,s.z,20,16765503,8,.45,.5);break;case"surface":n.burst(s.x,.3,s.z,60,[6222079,16777215,8178127],10,.5,1,{grav:9,lift:4}),this.ring(s.x,s.z,3.4,6222079,.4);break;case"jackpot":this.boss&&n.burst(this.boss.f.x,5,this.boss.f.z,60,[16765503,16735631,6222079],10,.6,1.2,{grav:6});break;case"splat":i.burst(s.x,.6,s.z,6,s.kind==="coin"?16765503:s.kind==="orb"?8178127:9080726,3,.4,.4);break;case"spark":n.burst(s.x,1,s.z,5,16777215,3,.3,.2);break;case"cache":n.burst(s.x,1,s.z,50,[16765503,16769955,16777215],7,.5,1.2,{grav:2,lift:3});break;case"clear":this.ring(s.x,s.z,8,16777215,.7),n.burst(s.x,1,s.z,80,this.freeCols,9,.6,1.6,{grav:-1,lift:2,spread:8});break;case"portal":this.portal=this.makePortal(s.x,s.z);break;case"boss":this.spawnBoss();break;case"bossDown":this.boss&&(this.boss.dying=.001,n.burst(s.x,2.5,s.z,140,this.freeCols.concat([16777215]),12,.7,1.8,{grav:2,lift:4,spread:3}),this.ring(s.x,s.z,10,16777215,.9));break;case"level":{let a=e.hero;n.burst(a.x,.2,a.z,50,[16769162,16777215],4,.45,1.3,{grav:-5,flat:!0,lift:2}),this.ring(a.x,a.z,2.5,16769162,.6);break}case"dropItem":break;case"getItem":this.syncGear();break;case"start":this.intro=1;break;default:break}}ring(t,e,n,i,s){let a=this.waves.find(o=>o.t>=o.life);if(!a){let o=ke(new yn(.86,1,64),16777215,.9);o.rotation.x=-Math.PI/2,this.scene.add(o),a={m:o,t:1,life:1},this.waves.push(a)}a.t=0,a.life=s,a.r=n,a.m.position.set(t,.1,e),a.m.material.color.setHex(i),a.m.visible=!0}makePortal(t,e){let n=new te,i=new zt(new Fi(1.6,48),this.pools.worm.make().obj.material.clone());i.rotation.x=-Math.PI/2,i.position.y=.08;let s=ke(new Cn(1.3,1.6,9,32,1,!0),8162559,.25);return s.position.y=4.5,n.add(i,s),n.position.set(t,0,e),this.scene.add(n),{g:n,disc:i,beam:s}}spawnBoss(){let t=this.game.boss;if(!t)return;let e=this.charMat,n=t.boss==="colossus"?Du(e):t.boss==="serpent"?Uu(e):zu(e);n.root.traverse(a=>{a.isMesh&&(a.castShadow=!0)}),this.scene.add(n.root);let i=this.game.zone;t.boss==="serpent"&&i&&(n.coilAt=n.coils.map((a,o)=>{let l=o*Vi/3+.5;return{x:i.x+Math.cos(l)*(i.r*.62),z:i.z+Math.sin(l)*(i.r*.62),a:l+Math.PI/2,ph:o*2}}));let s=new er(this.game.land.eye,0,14,1.4);this.scene.add(s),this.boss&&this.scene.remove(this.boss.m.root),this.boss={f:t,m:n,y:t.boss==="serpent"?-5:0,light:s,dying:0,spin:0}}frame(t,e){let n=this.game,i=this.S;this.t+=t,e&&e.length&&this.onEvents(e),this.world.update(t,n),this.updateHeroes(t),this.updateHollows(t),this.updateBoss(t),this.updateThings(t);for(let h of this.arcs){if(h.t>=1){h.m.visible=!1;continue}h.t+=t/.2,h.m.visible=!0,h.m.material.opacity=(1-h.t)*(h.m.userData.big?.5:.32);let u=(h.m.userData.big?1.25:1)*(.85+h.t*.25);h.m.scale.setScalar(u)}for(let h of this.waves){if(h.t>=h.life){h.m.visible=!1;continue}h.t+=t;let u=Math.min(1,h.t/h.life);h.m.scale.setScalar(Math.max(.01,h.r*(.3+.7*Math.sqrt(u)))),h.m.material.opacity=(1-u)*.85}this.portal&&(this.portal.disc.material.uniforms.uT.value=this.t,this.portal.beam.material.opacity=.2+Math.sin(this.t*3)*.08,Math.random()<t*30&&this.glow.emit(this.portal.g.position.x+(Math.random()-.5)*2.5,.2,this.portal.g.position.z+(Math.random()-.5)*2.5,0,3+Math.random()*2,0,Math.random()<.5?11832575:6222079,.35,1.2,0,0)),this.glow.update(t),this.dust.update(t);let s=n.hero,a=this.camera;if(this.showcase){let h=this.R.w/this.R.h,u=this.t*.12,d=13/Math.min(1,h*1.45);a.position.set(s.x+Math.cos(u)*d,4.2,s.z+Math.sin(u)*d),a.lookAt(s.x,1.3,s.z);let f=this.shiftX||0;f?a.setViewOffset(this.R.w,this.R.h,-f*this.R.w,0,this.R.w,this.R.h):a.view&&a.clearViewOffset()}else{let h=s.aiming&&!n.over?1.6:.6,u=s.x+Math.cos(s.face)*h,d=s.z+Math.sin(s.face)*h,f=Math.min(1,t*5);this.camT.x+=(u-this.camT.x)*f,this.camT.z+=(d-this.camT.z)*f,this.intro=Math.max(0,this.intro-t*.8);let g=this.camDistance()*(1+this.intro*this.intro*.9),x=(55+this.intro*this.intro*12)*Math.PI/180,m=Math.cos(x)*g,p=0,b=0,v=0,S=i.shake===!1?0:n.shake;if(S>.01){let M=S*S*.45;p=(Math.random()-.5)*M,v=(Math.random()-.5)*M,b=(Math.random()-.5)*M}a.position.set(this.camT.x+Math.sin(Ns)*m+p,Math.sin(x)*g+v,this.camT.z+Math.cos(Ns)*m+b),a.lookAt(this.camT.x+p,.6,this.camT.z+b)}let o=this.sunDir,l=Math.min(38,Math.max(16,this.camDistance()*.7));this.sun.position.set(this.camT.x+o.x*40,o.y*40,this.camT.z+o.z*40),this.sun.target.position.set(this.camT.x,0,this.camT.z);let c=this.sun.shadow.camera;c.right!==l&&(c.left=-l,c.right=l,c.top=l,c.bottom=-l,c.near=1,c.far=110,c.updateProjectionMatrix()),this.heroLight.position.set(s.x,4.2,s.z),this.R.render(this.scene,a)}updateHeroes(t){let e=this.game,n=this.t;for(let a of Kt){let o=this.models[a],l=e.heroes[a],c=this.showcase?!0:a===e.active;if(o.root.visible=c&&(this.showcase||!l.down),!o.root.visible)continue;let h=l.x,u=l.z,d=l.face;if(this.showcase){let b=Kt.indexOf(a),v=-.75*Math.PI;h=l.x+Math.cos(v+Math.PI/2)*(b-1)*1.8,u=l.z+Math.sin(v+Math.PI/2)*(b-1)*1.8,d=Math.atan2(this.camera.position.z-u,this.camera.position.x-h)}o.root.position.set(h,0,u);let f=this.showcase?0:Math.min(1,l.moving),g=l.run,x=Math.sin(g)*.75*f;o.legs[0].rotation.z=x,o.legs[1].rotation.z=-x,o.arms[0].rotation.z=-x*.7,o.arms[1].rotation.z=x*.7,o.arms[0].rotation.x=0,o.arms[1].rotation.x=0,o.body.position.y=Math.abs(Math.cos(g))*.07*f+(this.showcase?Math.sin(n*2+a.length)*.03:0),o.body.rotation.z=-.12*f;let m=-d,p=0;if(a==="yuki"){if(l.swing>0){let b=1-l.swing/.24,v=l.swingStep===1?-1:1;m+=(1.2-2.4*b)*v,o.arms[0].rotation.z=1.1,o.arms[0].rotation.x=-.3*v}o.spin>0&&(o.spin-=t,m+=(1-o.spin/.45)*Vi,o.arms[0].rotation.z=1.4),l.dash&&(p=.25,m+=.55,o.body.rotation.z=-.35,Math.random()<.8&&this.glow.emit(h,.2,u,Math.random()-.5,.5,Math.random()-.5,Math.random()<.5?16735631:16765503,.5,.35,0,1)),this.showcase&&(o.arms[0].rotation.z=.5)}else a==="mochi"?((l.aiming||l.cast>0)&&(o.arms[0].rotation.z=.45+(l.cast>0?.15:0)),o.scarf&&(o.scarf.rotation.y=Math.sin(n*9)*.25*(.4+f))):(o.arms[1].rotation.z=l.aiming?Math.PI/2:.35+x*.3,l.aiming&&(o.arms[0].rotation.z=1.3,o.arms[0].rotation.x=-.25),o.throwT>0&&(o.throwT-=t,o.arms[0].rotation.z=2.6-(1-o.throwT/.35)*3));if(o.swapT>0){o.swapT-=t;let b=o.swapT/.35;o.root.scale.setScalar(1+b*.25)}else o.root.scale.setScalar(1);o.root.rotation.set(0,m,p),!this.showcase&&l.hurtT>0&&(o.root.position.y=.05)}let i=e.hero;this.heroRing.visible=!this.showcase,this.heroRing.position.set(i.x,.05,i.z),this.heroRing.material.color.setHex(ql[e.active]);let s=!this.showcase&&i.aiming&&e.active!=="yuki"&&!e.over;this.aimLine.visible=s,s&&(this.aimLine.position.set(i.x+Math.cos(i.aimA)*(5/2+.8),.06,i.z+Math.sin(i.aimA)*(5/2+.8)),this.aimLine.scale.set(5,1,1),this.aimLine.rotation.set(-Math.PI/2,0,i.aimA),this.aimLine.material.color.setHex(ql[e.active]))}updateHollows(t){let e=this.game,n=this._m,i=this._q,s=this._e,a=this._v,o=this._s,l={};for(let u in this.hol)l[u]=0;let c=0,h=0;for(let u of e.foes){if(u.isBoss)continue;let d=this.hol[u.type];if(!d)continue;let f=l[u.type];if(f>=d.cap)continue;l[u.type]++;let g=1.2,x=1,m=1,p=0;u.state==="rise"?(m=Math.max(0,1-u.t/.9),x=.3,g=2.2):u.state==="wind"?(x=.1,g=u.ai==="slam"?2.9:u.ai==="ranged"?.4:2.4):u.state==="recover"?(x=.2,g=u.ai==="slam"?-.1:.4):u.state==="dead"&&(p=Math.min(1,u.deadT/.85),x=0,g=1.6),u.bound>0&&(x=0,g=-.2),u.type==="crawler"&&(g=u.state==="wind"?.8:Math.sin(u.phase*2)*.3);let b=-u.face+(u.bound>0?Math.sin(this.t*20+u.id)*.08:0);if(s.set(0,b,u.state==="dead"?-p*.6:0),i.setFromEuler(s),a.set(u.x,0,u.z),o.setScalar(u.scale),n.compose(a,i,o),d.mesh.setMatrixAt(f,n),d.iAnim.setXYZW(f,u.phase,x,g,Math.min(1,u.flash/.12)),d.iMisc.setXYZW(f,p,u.elite?1:0,m,u.bound>0?1:0),u.state!=="dead"&&c<500){let v=u.r*2.4*(u.elite?1.25:1);n.makeScale(v,1,v),n.setPosition(u.x,0,u.z),this.marks.setMatrixAt(c++,n)}u.bound>0&&u.state!=="dead"&&h<200&&(s.set(0,this.t*3+u.id,0),i.setFromEuler(s),o.setScalar(u.scale),a.set(u.x,0,u.z),n.compose(a,i,o),this.binds.setMatrixAt(h++,n)),u.elite&&u.state!=="dead"&&Math.random()<t*8&&this.glow.emit(u.x+(Math.random()-.5)*u.r*2,.4+Math.random()*1.6*u.scale,u.z+(Math.random()-.5)*u.r*2,0,1.2,0,16765503,.3,.5,0,0),u.state==="dead"&&u.deadT<.6&&Math.random()<t*25&&this.glow.emit(u.x+(Math.random()-.5),.3+Math.random()*1.6*u.scale,u.z+(Math.random()-.5),0,1.5,0,this.freeCols[Math.random()*4|0],.35,.6,-1,0)}for(let u in this.hol){let d=this.hol[u];d.mesh.count=l[u],d.mesh.instanceMatrix.needsUpdate=!0,d.iAnim.needsUpdate=!0,d.iMisc.needsUpdate=!0}this.marks.count=c,this.marks.instanceMatrix.needsUpdate=!0,this.binds.count=h,this.binds.instanceMatrix.needsUpdate=!0}updateBoss(t){let e=this.boss;if(!e)return;let n=e.f,i=e.m,s=this.t;if(e.dying>0){e.dying+=t;let o=Math.min(1,e.dying/1.6);if(i.root.position.y=-o*3,i.root.scale.setScalar((i.kind==="wing"?1.15:1)*(1-o*.3)),Math.random()<.6&&this.glow.emit(n.x+(Math.random()-.5)*3,Math.random()*4,n.z+(Math.random()-.5)*3,0,3,0,this.freeCols[Math.random()*4|0],.6,.8,-1,0),e.light.intensity=30*(1-o),e.light.position.set(n.x,3,n.z),i.coils)for(let l of i.coils)l.position.y-=t*2;if(o>=1){if(this.scene.remove(i.root),i.coils)for(let l of i.coils)this.scene.remove(l);this.scene.remove(e.light),this.boss=null}return}let a=Math.min(1,n.flash/.12);if(e.light.position.set(n.x,3,n.z),e.light.intensity=a*25+(n.enraged?6+Math.sin(s*8)*3:0),i.root.rotation.y=-n.face,i.kind==="colossus"){i.root.position.set(n.x,0,n.z);let o=n.walk?1:0;e.spin+=t*(n.state==="jackpot"?18:n.state==="reels"?10:3);let l=Math.sin(s*3)*.35*o;i.legs[0].rotation.z=l,i.legs[1].rotation.z=-l,i.reels.rotation.z=0,i.reels.children[0].rotation.x=0,i.reels.rotation.x=e.spin;let c=n.state==="stomp"?Math.min(1,n.patT*2)*2.4:n.state==="coins"?.6+Math.sin(n.patT*14)*.2:n.state==="intro"?2.5:.1;i.arms[0].rotation.z=c,i.arms[1].rotation.z=c*(n.state==="stomp"?1:.4),i.head.rotation.y=Math.sin(s*1.3)*.2,i.body.position.y=n.state==="stomp"&&n.patT>.5?-.2:Math.abs(Math.sin(s*3))*.1*o,n.state==="jackpot"&&Math.random()<.5&&this.glow.emit(n.x,5.2,n.z,(Math.random()-.5)*6,6,(Math.random()-.5)*6,16765503,.45,1.2,9,.5)}else if(i.kind==="serpent"){let o=!n.hidden&&(n.state==="up"||n.state==="intro"||n.state==="idle")?0:n.state==="dive"?-2:-6;e.y+=(o-e.y)*Math.min(1,t*(o>e.y?6:3)),i.head.position.y=e.y,i.root.position.set(n.x,0,n.z),i.head.rotation.z=n.state==="up"?Math.sin(n.patT*2.2)*.12:0,n.hidden&&Math.random()<.9&&(this.glow.emit(n.x+(Math.random()-.5)*2,.15,n.z+(Math.random()-.5)*2,0,1.5,0,14087935,.5,.5,2,1),this.dust.emit(n.x,.1,n.z,(Math.random()-.5)*3,1,(Math.random()-.5)*3,10149861,.6,.6,3,1)),i.coilAt&&i.coils.forEach((l,c)=>{let h=i.coilAt[c];l.parent!==this.scene&&this.scene.attach(l),l.position.set(h.x,-.6+Math.sin(s*1.4+h.ph)*.45+(n.hidden?.3:0),h.z),l.rotation.set(0,-h.a+Math.sin(s*.5+c)*.3,0)})}else{i.root.position.set(n.x,0,n.z);let o=n.state==="charge"?27:n.state==="lap"?14:n.state==="aim"?3:0;for(let l of i.wheels)l.rotation.z-=o*t/.7;i.body.rotation.x=n.state==="lap"?-.12*(n.dirSign||1):0,i.body.position.y=n.state==="aim"?Math.sin(s*40)*.04:n.state==="stall"?-.1:0,i.body.rotation.z=n.state==="aim"?.05:n.state==="stall"?-.06:0,o>5&&Math.random()<.9&&this.dust.emit(n.x-Math.cos(n.face)*2,.3,n.z-Math.sin(n.face)*2,(Math.random()-.5)*3,1.5,(Math.random()-.5)*3,11883311,1.2,.8,2,1.5),n.state==="aim"&&Math.random()<.5&&this.glow.emit(n.x-Math.cos(n.face)*2.6,1.2,n.z-Math.sin(n.face)*2.6,-Math.cos(n.face)*4,1,-Math.sin(n.face)*4,16742970,.5,.3,0,0),n.state==="stall"&&Math.random()<.3&&this.dust.emit(n.x,2.5,n.z,0,2,0,5593182,1.2,1.2,-.5,.5)}}updateThings(t){let e=this.game,n=this.pools,i=this.t;for(let s of e.bolts){let a=n[s.kind]?n[s.kind].get(s.id):null;if(!a)continue;let o=Math.atan2(s.vz||0,s.vx||0);a.obj.position.set(s.x,s.y,s.z),s.kind==="bola"?a.obj.rotation.set(0,i*18,0):s.kind==="treat"?a.obj.rotation.set(i*10,-o,0):s.kind==="ball"?(a.obj.rotation.set(0,-o,-i*30),Math.random()<.9&&this.glow.emit(s.x,s.y,s.z,0,.3,0,Math.random()<.5?16777215:16748480,.45,.22,0,0)):a.obj.rotation.set(0,-o,0),s.kind==="bolt"&&Math.random()<.8&&this.glow.emit(s.x,s.y,s.z,0,0,0,16757575,.4,.15,0,0),s.kind==="arrow"&&Math.random()<.6&&this.glow.emit(s.x,s.y,s.z,0,0,0,Dn.ribbons[Math.random()*4|0],.22,.25,0,0)}for(let s of e.shots){let a=n[s.kind]?n[s.kind].get(s.id):null;a&&(a.obj.position.set(s.x,s.y+Math.sin(i*6+s.id)*.08,s.z),s.kind==="coin"?a.obj.rotation.set(0,i*12,0):a.obj.rotation.set(i*3,i*2,0),Math.random()<.3&&this.dust.emit(s.x,s.y,s.z,0,-.5,0,s.kind==="coin"?16765503:s.kind==="orb"?10149861:8028038,.35,.4,2,0))}for(let s of e.areas){let a=n[s.kind]?n[s.kind].get(s.id):null;if(!a)continue;let o=s.t/s.life;if(s.kind==="trail")a.obj.position.set(s.x,.07,s.z),a.obj.scale.setScalar(s.r*(1-o*.4)),a.obj.material.opacity=.5*(1-o)*(1-o),Math.random()<t*14&&this.glow.emit(s.x+(Math.random()-.5)*s.r,.1,s.z+(Math.random()-.5)*s.r,0,2+Math.random()*2,0,Math.random()<.6?16735631:16757596,.5,.45,-1,.5);else if(s.kind==="worm"){if(a.obj.position.set(s.x,.09,s.z),a.obj.scale.setScalar(s.r*Math.min(1,s.t*5)*(o>.85?(1-o)/.15:1)),a.obj.material.uniforms.uT.value=i,a.obj.material.uniforms.uA.value=1,Math.random()<t*40){let l=Math.random()*Vi,c=s.r;this.glow.emit(s.x+Math.cos(l)*c,.3,s.z+Math.sin(l)*c,-Math.cos(l)*c*1.6,.6,-Math.sin(l)*c*1.6,Math.random()<.5?11832575:6222079,.35,.6,0,0)}}else s.kind==="bind"&&(a.obj.position.set(s.x,.08,s.z),a.obj.scale.setScalar(s.r*(.6+o*.5)),a.obj.material.opacity=.9*(1-o))}for(let s of e.tele){let a=n[s.kind].get(s.id),o=Math.min(1,s.t/s.dur),l=s.src==="aimline"?16765503:s.src==="reel"||s.src==="stomp"?16756768:s.src==="surface"||s.src==="tail"?6222079:16730682;if(s.kind==="circle")a.obj.position.set(s.x,.08+s.id%7*.003,s.z),a.obj.scale.setScalar(s.r),a.obj.material.uniforms.uP.value=o,a.obj.material.uniforms.uCol.value.setHex(l),a.obj.material.uniforms.uA.value=Math.min(1,s.t*6);else{a.obj.position.set(s.x,.09,s.z),a.obj.rotation.y=-s.a,a.obj.scale.set(s.len,1,s.w);let c=a.obj.userData.m.material;c.uniforms.uP.value=o,c.uniforms.uCol.value.setHex(l),c.uniforms.uA.value=Math.min(1,s.t*6)}}for(let s of e.charges){let a=n.paint.get(s.id),o=a.m;a.obj.position.set(s.x,0,s.z),a.obj.rotation.y=-Math.atan2(s.dz,s.dx);let l=Math.min(1,s.t*6)*Math.min(1,(s.max-s.dist)/3+.2);a.obj.scale.setScalar(Math.max(.05,l)),o.legs.forEach((c,h)=>{c.rotation.z=Math.sin(i*22+(h<2?0:Math.PI)+h%2*.6)*.8}),Math.random()<.9&&this.dust.emit(s.x-s.dx,.2,s.z-s.dz,(Math.random()-.5)*3,1.4,(Math.random()-.5)*3,13153434,1,.7,2,1.5),Math.random()<.6&&this.glow.emit(s.x+(Math.random()-.5)*2,1.2+Math.random(),s.z+(Math.random()-.5)*2,-s.dx*3,.5,-s.dz*3,Dn.ribbons[Math.random()*4|0],.35,.4,0,0)}for(let s of e.drops){let a=n[s.kind].get(s.id);if(s.kind==="spark")a.obj.position.set(s.x,s.y+Math.sin(i*5+s.id)*.06,s.z),a.obj.rotation.set(i*2,i*3,0);else if(s.kind==="heal")a.obj.position.set(s.x,.6+Math.sin(i*3+s.id)*.1,s.z),a.obj.rotation.y=i*1.5;else{let o=a.obj.userData,l=new _t(rn[s.item.rarity].color);(a.fresh||o.forId!==s.id)&&(o.icon&&(a.obj.remove(o.icon),o.icon.geometry.dispose()),o.icon=Yx(this.fxMat,s.item.slot,s.item.rarity),a.obj.add(o.icon),o.forId=s.id,o.beam.material.color.copy(l),o.ring.material.color.copy(l),o.beam.scale.set(1,s.item.rarity>=3?1.6:s.item.rarity>=1?1:.5,1),o.beam.position.y=3*o.beam.scale.y),a.obj.position.set(s.x,0,s.z),o.icon.position.y=.8+Math.sin(i*2.5+s.id)*.12,o.icon.rotation.y=i*1.6,o.beam.material.opacity=(s.item.rarity>=3?.45:.25)+Math.sin(i*4)*.06,s.item.rarity>=3&&Math.random()<t*10&&this.glow.emit(s.x+(Math.random()-.5),.2,s.z+(Math.random()-.5),0,2.5,0,l.getHex(),.35,.9,0,0)}}for(let s in n)n[s].sweep()}dispose(){this.scene.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){let e=Array.isArray(t.material)?t.material:[t.material];for(let n of e)n.map&&n.map.dispose(),n.dispose()}})}};var hn=Math.PI*2,Zl={yuki:"#ee5f95",mochi:"#ff9a45",tony:"#2a9d8f"},$x={dash:"DASH",knock:"KNOCK",worm:"WARP",barrage:"TREATS",bola:"BOLA",charge:"PAINT"};function Zx(r,t){let e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d"),i=t/100;n.scale(i,i);let s=(l,c,h,u)=>{n.beginPath(),n.arc(l,c,h,0,hn),n.fillStyle=u,n.fill()},a=(l,c,h,u,d,f=0)=>{n.beginPath(),n.ellipse(l,c,h,u,f,0,hn),n.fillStyle=d,n.fill()},o=n.createRadialGradient(50,40,10,50,50,55);return o.addColorStop(0,"#ffffff"),o.addColorStop(1,Zl[r]),s(50,50,50,o),r==="yuki"?(a(50,46,34,33,"#d9ae55"),a(50,50,25,25,"#ffe0cc"),a(50,30,30,15,"#f3d37e"),a(28,52,8,18,"#f3d37e"),a(72,52,8,18,"#f3d37e"),a(39,53,4,5,"#3a2a40"),a(61,53,4,5,"#3a2a40"),s(40,51,1.4,"#fff"),s(62,51,1.4,"#fff"),a(50,64,5,2.5,"#d9607f"),a(66,22,10,6,"#ee5f95",.5),a(80,20,10,6,"#ee5f95",-.5),s(73,21,4,"#c94377"),n.fillStyle="#ee5f95",n.font="bold 18px system-ui, sans-serif",n.textAlign="center",n.fillText("9",50,93)):r==="mochi"?(n.beginPath(),n.moveTo(22,40),n.lineTo(28,10),n.lineTo(44,30),n.fillStyle="#e98a35",n.fill(),n.beginPath(),n.moveTo(78,40),n.lineTo(72,10),n.lineTo(56,30),n.fill(),a(50,54,32,28,"#e98a35"),a(50,66,20,15,"#fff4e3"),a(30,58,8,6,"#fff4e3"),a(70,58,8,6,"#fff4e3"),a(39,49,4,4.5,"#2a1a10"),a(61,49,4,4.5,"#2a1a10"),s(40,47.5,1.3,"#fff"),s(62,47.5,1.3,"#fff"),a(50,60,5,3.5,"#2a1a10"),n.fillStyle="#8a5a2a",n.fillRect(26,30,48,6),a(38,33,8,5,"#9fe3ff"),a(62,33,8,5,"#9fe3ff"),a(50,86,26,7,"#d62f2f")):(a(50,58,24,27,"#b07650"),a(50,38,26,12,"#16110d"),a(50,31,44,8,"#2b2118"),a(50,24,24,12,"#2b2118"),n.fillStyle="#c9a227",n.fillRect(27,27,46,4),n.fillStyle="#d7dde3",n.fillRect(32,50,15,8),n.fillRect(53,50,15,8),n.fillRect(46,52,8,3),n.fillStyle="#ffffff",n.globalAlpha=.6,n.fillRect(34,51,5,2),n.fillRect(55,51,5,2),n.globalAlpha=1,n.strokeStyle="#5a3020",n.lineWidth=2.5,n.beginPath(),n.moveTo(43,72),n.quadraticCurveTo(50,76,57,72),n.stroke(),["#ffd23f","#e63946","#ffffff","#2a9d8f"].forEach((l,c)=>{n.fillStyle=l,n.fillRect(28+c*11,88,9,7)})),e}var Oa=class{constructor(t,e){this.cv=t,this.ctx=t.getContext("2d"),this.input=e,this.nums=[],this.toasts=[],this.banner=null,this.sub=null,this.cry=null,this.flash=0,this.hurt=0,this.ports={};for(let n of Kt)this.ports[n]=Zx(n,128);this.W=1,this.H=1,this.dpr=1,this.t=0,this.xpShown=0,this.safe={t:0,b:0,l:0,r:0}}resize(t,e,n){this.W=t,this.H=e,this.dpr=n,this.cv.width=Math.round(t*n),this.cv.height=Math.round(e*n)}clear(){this.ctx.setTransform(1,0,0,1,0,0),this.ctx.clearRect(0,0,this.cv.width,this.cv.height)}reset(){this.nums.length=0,this.toasts.length=0,this.banner=null,this.cry=null}say(t,e,n="#fff",i=2.2){this.banner={text:t,sub:e,color:n,t:0,life:i}}toast(t,e="#fff",n=2.6){this.toasts.push({text:t,color:e,t:0,life:n}),this.toasts.length>4&&this.toasts.shift()}onEvents(t,e){for(let n of t)switch(n.type){case"num":this.nums.length<90&&this.nums.push({x:n.x,y:n.y,z:n.z,v:Math.round(n.v),crit:n.crit,t:0,dx:(Math.random()-.5)*30});break;case"zone":this.say(n.name,n.kind==="boss"?"Something big is waking up":"The Static closes in","#fff");break;case"wave":n.n>1&&this.toast(`Wave ${n.n} of ${n.of}`,"#ffe08a",1.6);break;case"clear":this.say(n.kind==="boss"?"Colour restored":"Cleared",n.name,"#7cffcb",2);break;case"boss":this.say(n.name,n.title,"#ffb0b0",3);break;case"enrage":this.toast(`${n.name} is furious`,"#ff7a7a",2);break;case"cry":this.cry={words:n.words,english:n.english,t:0};break;case"level":this.say(`Team level ${n.level}`,"Everyone is a little stronger","#ffe08a",2.2);break;case"getItem":{let i=n.item,s=rn[i.rarity],a=Te[i.hero].name;n.salvaged?this.toast(`${i.name} (${a}) salvaged for ${n.salvaged} sparks`,"#bbb",2):this.toast(`${i.name} for ${a}${n.equipped?", equipped":n.better?". Better than what they have!":""}`,s.color,i.rarity>=3?4:2.8);break}case"down":this.toast(`${Te[n.hero].name} is down and will be back soon`,"#ff9a9a",2.4);break;case"revive":this.toast(`${Te[n.hero].name} is back`,"#9affc0",1.6);break;case"hurt":this.hurt=Math.min(1,this.hurt+.35);break;case"cache":this.toast("Supply cache opened","#ffe08a",2);break;case"portal":this.say("The way down is open","Step into the light","#b9a6ff",2.4);break;default:break}}draw(t,e,n,i){this.t+=t;let s=this.ctx,a=this.W,o=this.H,l=this.input;if(s.setTransform(this.dpr,0,0,this.dpr,0,0),s.clearRect(0,0,a,o),!e)return;let c=e.hero;this.hurt=Math.max(0,this.hurt-t*1.6);let h=c.hp/c.st.maxHp<.3?.35+Math.sin(this.t*6)*.12:0,u=Math.max(this.hurt*.6,h);if(u>.02){let d=s.createRadialGradient(a/2,o/2,Math.min(a,o)*.35,a/2,o/2,Math.max(a,o)*.75);d.addColorStop(0,"rgba(255,0,0,0)"),d.addColorStop(1,`rgba(200,20,30,${u})`),s.fillStyle=d,s.fillRect(0,0,a,o)}this.drawNumbers(t,s,n,i),this.drawPointers(s,e,n),i.hud!==!1&&(this.drawPortraits(s,e),this.drawTop(s,e),this.drawAbilities(s,e),l.keyboardMode||this.drawSticks(s),this.drawPause(s),this.drawXp(s,e)),this.drawBanner(t,s),this.drawToasts(t,s),this.drawCry(t,s)}text(t,e,n,i,s,a="center",o=800,l=!0){let c=this.ctx;c.font=`${o} ${i}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`,c.textAlign=a,c.textBaseline="middle",l&&(c.lineWidth=Math.max(2,i*.16),c.strokeStyle="rgba(10,10,20,0.75)",c.lineJoin="round",c.strokeText(t,e,n)),c.fillStyle=s,c.fillText(t,e,n)}drawNumbers(t,e,n,i){if(i.numbers===!1){this.nums.length=0;return}let s=[];for(let a of this.nums){if(a.t+=t,a.t>.8)continue;s.push(a);let o=n.project(a.x,a.y,a.z);if(!o.on)continue;let l=a.t/.8,c=a.crit?22:15;e.globalAlpha=1-l*l,this.text(String(a.v),o.x+a.dx*l,o.y-34*l-(a.crit?6:0),c*(a.t<.08?1.3:1),a.crit?"#ffd23f":"#ffffff")}e.globalAlpha=1,this.nums=s}drawPointers(t,e,n){let i=this.W,s=this.H,a=26,o=(l,c,h,u)=>{let d=n.project(l,.8,c);if(d.on&&d.x>a&&d.x<i-a&&d.y>a+40&&d.y<s-a)return!1;let f=d.x-i/2,g=d.y-s/2;d.on||(f=-f,g=-g);let x=Math.atan2(g,f),m=Math.min((i/2-a)/Math.abs(Math.cos(x)||.001),(s/2-a-20)/Math.abs(Math.sin(x)||.001)),p=i/2+Math.cos(x)*m,b=s/2+10+Math.sin(x)*m;t.save(),t.translate(p,b),t.rotate(x);let v=u?1.4:1;return t.beginPath(),t.moveTo(12*v,0),t.lineTo(-7*v,-9*v),t.lineTo(-3*v,0),t.lineTo(-7*v,9*v),t.closePath(),t.fillStyle=h,t.strokeStyle="rgba(0,0,0,0.6)",t.lineWidth=2,t.stroke(),t.fill(),t.restore(),!0};if(e.sealed){let l=e.hero,c=e.foes.filter(u=>e.targetable(u)).sort((u,d)=>Math.hypot(u.x-l.x,u.z-l.z)-Math.hypot(d.x-l.x,d.z-l.z)),h=0;for(let u of c){if(h>=6)break;o(u.x,u.z,u.isBoss?"#ff4a4a":u.elite?"#ffd23f":"#ff7a6a",u.isBoss||u.elite)&&h++}}else if(!e.over){let l=e.portal||e.map.zones.find(c=>!c.cleared&&c.kind!=="start");if(l&&!o(l.x,l.z,e.portal?"#b9a6ff":"#ffe08a",!0)){let h=n.project(l.x,2.5+Math.sin(this.t*4)*.3,l.z);h.on&&(t.beginPath(),t.moveTo(h.x,h.y+12),t.lineTo(h.x-10,h.y-4),t.lineTo(h.x+10,h.y-4),t.closePath(),t.fillStyle=e.portal?"#b9a6ff":"#ffe08a",t.strokeStyle="rgba(0,0,0,0.6)",t.lineWidth=2,t.stroke(),t.fill())}}}drawPortraits(t,e){for(let n of this.input.ports){let i=e.heroes[n.id],s=e.active===n.id,a=n.r*(s?1.12:.92);t.save(),t.globalAlpha=i.down?.45:1,t.beginPath(),t.arc(n.x,n.y,a+5,0,hn),t.fillStyle="rgba(0,0,0,0.55)",t.fill();let o=Math.max(0,i.hp/i.st.maxHp);t.beginPath(),t.arc(n.x,n.y,a+3,-Math.PI/2,-Math.PI/2+hn*o),t.strokeStyle=o>.5?"#7cff9a":o>.25?"#ffd23f":"#ff5a5a",t.lineWidth=4,t.stroke(),t.beginPath(),t.arc(n.x,n.y,a,0,hn),t.clip(),t.drawImage(this.ports[n.id],n.x-a,n.y-a,a*2,a*2),t.restore(),s&&(t.beginPath(),t.arc(n.x,n.y,a+8,0,hn),t.strokeStyle=Zl[n.id],t.lineWidth=2.5,t.stroke()),i.down?this.text(String(Math.ceil(i.downT)),n.x,n.y,a*.9,"#fff"):!s&&e.swapCd>0&&(t.beginPath(),t.moveTo(n.x,n.y),t.arc(n.x,n.y,a,-Math.PI/2,-Math.PI/2+hn*(e.swapCd/1.2)),t.fillStyle="rgba(0,0,0,0.45)",t.fill()),this.input.keyboardMode&&this.text(String(Kt.indexOf(n.id)+1),n.x+a*.8,n.y+a*.85,12,"#fff")}}drawTop(t,e){let n=this.W,i=n/2,s=this.input.ports[0].y+this.input.ports[0].r+12,a=this.H>n,o=a?s+8:this.safe.t+22;if(e.boss&&e.boss.state!=="dead"){let u=e.boss,d=Math.min(n*.62,520),f=o+14;this.text(u.name,i,f-4,a?14:16,"#ffd0d0");let g=Math.max(0,u.hp/u.maxHp);t.fillStyle="rgba(0,0,0,0.6)",$l(t,i-d/2-3,f+9,d+6,14,7),t.fill();let x=t.createLinearGradient(i-d/2,0,i+d/2,0);x.addColorStop(0,"#ff4a6a"),x.addColorStop(1,u.enraged?"#ff2a2a":"#ff9a5a"),t.fillStyle=x,$l(t,i-d/2,f+11,d*g,10,5),t.fill()}else if(e.sealed&&e.zone){this.text(`${e.zone.name}   Wave ${e.waveN} of ${e.waveTot}`,i,o+6,a?13:15,"#ffffff");let u=e.foes.filter(d=>d.state!=="dead").length+e.waves.reduce((d,f)=>d+f.length,0);this.text(`${u} Hollows left`,i,o+26,12,"#cfd8ff","center",700)}else{let u=e.mode==="rift"?`${e.land.name}, depth ${e.depth}`:e.land.name;this.text(u,i,o+6,a?13:15,"#ffffff")}let l=this.input.btn.pause.x<n/2?this.input.btn.pause.x+40:this.input.btn.pause.x-40,c=l>n/2,h=this.input.btn.pause.y;t.save(),t.translate(c?l-8:l+8,h),t.rotate(Math.PI/4),t.fillStyle="#ffe08a",t.fillRect(-5,-5,10,10),t.restore(),this.text(String(e.save.sparks),c?l-20:l+20,h,15,"#ffe08a",c?"right":"left")}drawAbilities(t,e){let n=e.hero,i=Te[n.id],s=this.input,a=s.keyboardMode,o=(c,h,u,d,f,g)=>{let x=u<=0;t.beginPath(),t.arc(c.x,c.y,c.r,0,hn),t.fillStyle=x?"rgba(20,20,35,0.55)":"rgba(20,20,35,0.7)",t.fill(),t.lineWidth=3,t.strokeStyle=x?Zl[n.id]:"rgba(255,255,255,0.25)",t.stroke(),x||(t.beginPath(),t.moveTo(c.x,c.y),t.arc(c.x,c.y,c.r-2,-Math.PI/2,-Math.PI/2+hn*(u/d)),t.fillStyle="rgba(0,0,0,0.5)",t.fill()),this.text($x[h.id]||h.name,c.x,c.y-(x?0:6),c.r*.36,x?"#fff":"#aaa"),x||this.text(u.toFixed(u<1?1:0),c.x,c.y+c.r*.38,c.r*.34,"#fff"),g&&this.text(g,c.x+c.r*.72,c.y-c.r*.72,12,"#ffe08a"),a&&this.text(f,c.x,c.y+c.r+11,11,"#cfd8ff","center",700)},l=n.st;o(s.btn.a1,i.a1,n.cd1,i.a1.cd*l.a1cd*l.cdrK,"Q",l.powers.has("dash2")?String(n.charges):null),o(s.btn.a2,i.a2,n.cd2,i.a2.cd*l.a2cd*l.cdrK,"E")}drawSticks(t){let e=this.input,n=e.R;for(let i of[e.move,e.aim]){t.beginPath(),t.arc(i.bx,i.by,n,0,hn),t.fillStyle=i.on?"rgba(255,255,255,0.10)":"rgba(255,255,255,0.06)",t.fill(),t.lineWidth=2,t.strokeStyle=i.on?"rgba(255,255,255,0.45)":"rgba(255,255,255,0.22)",t.stroke();let s=i.x-i.bx,a=i.y-i.by,o=Math.hypot(s,a);o>n&&(s=s/o*n,a=a/o*n),t.beginPath(),t.arc(i.bx+s,i.by+a,n*.42,0,hn),t.fillStyle=i===e.aim?"rgba(255,140,180,0.55)":"rgba(255,255,255,0.45)",t.fill(),i.on||this.text(i===e.aim?"aim + attack":"move",i.bx,i.by+n+12,11,"rgba(255,255,255,0.55)","center",700,!1)}}drawPause(t){let e=this.input.btn.pause;t.beginPath(),t.arc(e.x,e.y,e.r,0,hn),t.fillStyle="rgba(20,20,35,0.55)",t.fill(),t.fillStyle="#fff",t.fillRect(e.x-7,e.y-8,5,16),t.fillRect(e.x+2,e.y-8,5,16)}drawXp(t,e){let n=e.save.team,i=this.W,s=this.H,a=s-this.safe.b-5,o=n.level>=jn?1:bi(n.level),l=n.level>=jn?1:Math.min(1,n.xp/o);this.xpShown+=(l-this.xpShown)*.15,l<this.xpShown-.5&&(this.xpShown=l),t.fillStyle="rgba(0,0,0,0.45)",t.fillRect(0,a-2,i,6),t.fillStyle="#ffe08a",t.fillRect(0,a-1,i*this.xpShown,4),this.text(`Team level ${n.level}`,i/2,a-12,11,"#ffe08a","center",700)}drawBanner(t,e){let n=this.banner;if(!n)return;if(n.t+=t,n.t>n.life){this.banner=null;return}let i=Math.min(1,n.t*5,(n.life-n.t)*3),s=this.W,a=this.H*.3;e.globalAlpha=i;let o=Math.min(34,s/Math.max(10,n.text.length)*1.5);this.text(n.text,s/2,a,o*(1+Math.max(0,.15-n.t)*2),n.color),n.sub&&this.text(n.sub,s/2,a+o*.95,Math.max(13,o*.48),"#e8e8ff","center",700),e.globalAlpha=1}drawToasts(t,e){let n=this.W,i=this.H*(this.H>n?.56:.66);this.toasts=this.toasts.filter(s=>(s.t+=t)<s.life),this.toasts.forEach((s,a)=>{let o=Math.min(1,s.t*6,(s.life-s.t)*3);e.globalAlpha=o;let l=i-(this.toasts.length-1-a)*24;e.font="700 14px system-ui, sans-serif";let c=Math.min(n-20,e.measureText(s.text).width+24);e.fillStyle="rgba(10,10,25,0.6)",$l(e,n/2-c/2,l-11,c,22,11),e.fill(),this.text(s.text,n/2,l,14,s.color,"center",700,!1)}),e.globalAlpha=1}drawCry(t,e){let n=this.cry;if(!n)return;if(n.t+=t,n.t>3.2){this.cry=null;return}let i=Math.min(1,n.t*4,(3.2-n.t)*2),s=this.W,a=this.H*.42;e.globalAlpha=i,this.text(n.words,s/2,a,Math.min(42,s/9),"#ffd23f"),this.text(`"${n.english}"`,s/2,a+34,15,"#ffffff","center",700),e.globalAlpha=1}};function $l(r,t,e,n,i,s){s=Math.min(s,i/2,Math.abs(n)/2),r.beginPath(),r.moveTo(t+s,e),r.arcTo(t+n,e,t+n,e+i,s),r.arcTo(t+n,e+i,t,e+i,s),r.arcTo(t,e+i,t,e,s),r.arcTo(t,e,t+n,e,s),r.closePath()}var Hu={small:52,medium:64,large:80};function Gu(){return{id:-1,bx:0,by:0,x:0,y:0,hx:0,hy:0,on:!1,t0:0}}var Ba=class{constructor(t){this.el=t,this.move=Gu(),this.aim=Gu(),this.btn={a1:{x:0,y:0,r:30,id:-1},a2:{x:0,y:0,r:30,id:-1},pause:{x:0,y:0,r:24,id:-1}},this.ports=Kt.map(e=>({id:e,x:0,y:0,r:26})),this.W=1,this.H=1,this.S={},this.R=64,this.keys=new Set,this.pulse={a1:!1,a2:!1,fire:!1,pause:!1,swap:null,tab:!1,gear:!1},this.mouse={x:0,y:0,down:!1,used:!1,t:-99},this.touchCap=typeof navigator<"u"&&((navigator.maxTouchPoints||0)>0||"ontouchstart"in window),this.lastTouch=this.touchCap?0:-1e9,this.lastKey=-1e8,this.pad=null,this.padPrev={},this.active=!1,this.view=null,this.bind()}layout(t,e,n,i={t:0,b:0,l:0,r:0}){this.W=t,this.H=e,this.S=n;let s=e>t,a=this.R=(Hu[n.stickSize]||Hu.medium)*(Math.min(t,e)<420?.92:1),o=n.swap?this.aim:this.move,l=n.swap?this.move:this.aim,c=a*1.55,h=e-i.b-a*(s?1.7:1.45);o.hx=i.l+c,o.hy=h,l.hx=t-i.r-c,l.hy=h;for(let p of[o,l])p.on||(p.bx=p.hx,p.by=p.hy,p.x=p.bx,p.y=p.by);let u=!n.swap,d=Math.max(30,a*.56),f=u?l.hx:o.hx,g=h,x=u?-1:1;this.btn.a1.r=d,this.btn.a2.r=d,this.btn.a1.x=f+x*a*1.95,this.btn.a1.y=g-a*.55,this.btn.a2.x=f+x*a*.95,this.btn.a2.y=g-a*1.95,s&&(this.btn.a1.x=f+x*a*1.6,this.btn.a1.y=g-a*1.35,this.btn.a2.x=f,this.btn.a2.y=g-a*2.25),this.btn.pause.r=24,this.btn.pause.x=u?t-i.r-32:i.l+32,this.btn.pause.y=i.t+30;let m=Math.max(22,Math.min(30,Math.min(t,e)*.045));this.ports.forEach((p,b)=>{p.r=m,p.x=(u?i.l+14+m:t-i.r-14-m)+(u?1:-1)*b*(m*2+18),p.y=i.t+14+m})}bind(){let t=this.el,e=i=>{let s=t.getBoundingClientRect();return{x:i.clientX-s.left,y:i.clientY-s.top}};t.addEventListener("pointerdown",i=>{if(!this.active)return;let s=e(i);if(i.pointerType==="mouse"){if(this.mouse.x=s.x,this.mouse.y=s.y,this.mouse.used=!0,this.hitUi(s.x,s.y,i.pointerId,!0))return;i.button===2?this.pulse.a1=!0:this.mouse.down=!0,i.preventDefault();return}this.lastTouch=performance.now();try{t.setPointerCapture(i.pointerId)}catch{}this.down(i.pointerId,s.x,s.y),i.preventDefault()},{passive:!1}),t.addEventListener("pointermove",i=>{let s=e(i);if(i.pointerType==="mouse"){this.mouse.x=s.x,this.mouse.y=s.y,this.mouse.used=!0,this.mouse.t=performance.now(),this.lastKey=Math.max(this.lastKey,this.mouse.t);return}this.active&&(this.moveEv(i.pointerId,s.x,s.y),i.preventDefault())},{passive:!1});let n=i=>{if(i.pointerType==="mouse"){i.button!==2&&(this.mouse.down=!1);return}this.up(i.pointerId)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("lostpointercapture",n),t.addEventListener("contextmenu",i=>i.preventDefault()),window.addEventListener("keydown",i=>{if(i.target&&/INPUT|SELECT|TEXTAREA/.test(i.target.tagName))return;let s=i.code||i.key;this.lastKey=performance.now(),this.keys.has(s)||this.onKeyPress(s,i),this.keys.add(s),this.active&&/Arrow|Space|Tab/.test(s)&&i.preventDefault()}),window.addEventListener("keyup",i=>{this.keys.delete(i.code||i.key)}),window.addEventListener("blur",()=>{this.keys.clear(),this.releaseAll()}),this.onKey=null}onKeyPress(t,e){this.onKey&&this.onKey(t,e)||this.active&&((t==="KeyQ"||t==="ShiftLeft"||t==="ShiftRight"||t==="KeyU")&&(this.pulse.a1=!0),(t==="KeyE"||t==="KeyF"||t==="KeyO")&&(this.pulse.a2=!0),t==="Space"&&(this.pulse.fire=!0),(t==="Digit1"||t==="Numpad1")&&(this.pulse.swap="yuki"),(t==="Digit2"||t==="Numpad2")&&(this.pulse.swap="mochi"),(t==="Digit3"||t==="Numpad3")&&(this.pulse.swap="tony"),t==="Tab"&&(this.pulse.tab=!0),(t==="Escape"||t==="KeyP")&&(this.pulse.pause=!0),(t==="KeyI"||t==="KeyC")&&(this.pulse.gear=!0))}hitUi(t,e,n,i){for(let[s,a]of Object.entries(this.btn))if(Math.hypot(t-a.x,e-a.y)<a.r*(i?1:1.3))return i||(a.id=n),s==="pause"?this.pulse.pause=!0:this.pulse[s]=!0,!0;for(let s of this.ports)if(Math.hypot(t-s.x,e-s.y)<s.r*1.35)return this.pulse.swap=s.id,!0;return!1}sideOf(t){return t<this.W/2!==!!this.S.swap?this.move:this.aim}down(t,e,n){if(this.hitUi(e,n,t,!1))return;let i=this.sideOf(e);if(!i.on){if(i.id=t,i.on=!0,i.t0=performance.now(),this.S.sticks==="fixed")i.bx=i.hx,i.by=i.hy;else{let s=this.R;i.bx=Math.max(s*.9,Math.min(this.W-s*.9,e)),i.by=Math.max(s*.9,Math.min(this.H-s*.9,n))}this.moveTo(i,e,n)}}moveTo(t,e,n){let i=this.R,s=e-t.bx,a=n-t.by,o=Math.hypot(s,a);if(o>i&&this.S.sticks!=="fixed"){let l=(o-i)/o;t.bx+=s*l,t.by+=a*l}t.x=e,t.y=n}moveEv(t,e,n){for(let i of[this.move,this.aim])i.on&&i.id===t&&this.moveTo(i,e,n)}up(t){for(let e of Object.values(this.btn))e.id===t&&(e.id=-1);for(let e of[this.move,this.aim])e.on&&e.id===t&&(e.on=!1,e.id=-1,e.bx=e.hx,e.by=e.hy,e.x=e.bx,e.y=e.by)}releaseAll(){for(let t of[this.move,this.aim])t.on=!1,t.id=-1,t.bx=t.hx,t.by=t.hy,t.x=t.bx,t.y=t.by;for(let t of Object.values(this.btn))t.id=-1;this.mouse.down=!1}raw(t){return t.on?{x:(t.x-t.bx)/this.R,y:(t.y-t.by)/this.R}:{x:0,y:0}}pollPad(){let t=navigator.getGamepads&&navigator.getGamepads()||[],e=null;for(let o of t)if(o&&o.connected){e=o;break}if(this.pad=e,!e)return null;let n=o=>!!(e.buttons[o]&&e.buttons[o].pressed),i={};for(let o=0;o<18;o++)i[o]=n(o);let s=o=>i[o]&&!this.padPrev[o];s(4)&&(this.pulse.a1=!0),s(5)&&(this.pulse.a2=!0),s(2)&&(this.pulse.a1=!0),s(3)&&(this.pulse.a2=!0),s(1)&&(this.pulse.tab=!0),s(14)&&(this.pulse.swap="yuki"),s(12)&&(this.pulse.swap="mochi"),s(15)&&(this.pulse.swap="tony"),s(9)&&(this.pulse.pause=!0),s(8)&&(this.pulse.gear=!0),this.padPrev=i;let a=(o,l,c)=>{let h=Math.hypot(o,l);if(h<c)return{x:0,y:0,m:0};let u=Math.min(1,(h-c)/(1-c));return{x:o/h*u,y:l/h*u,m:u}};return{move:a(e.axes[0]||0,e.axes[1]||0,.18),aim:a(e.axes[2]||0,e.axes[3]||0,.3),fire:n(7)||n(0)||n(6)}}read(t,e){let n={move:{x:0,z:0},aim:null,fire:!1,a1:!1,a2:!1,swap:null,pause:!1,gear:!1},i=this.pollPad(),s=0,a=0,o=this.raw(this.move),l=Math.hypot(o.x,o.y),c=.12;if(l>c){let M=Math.min(1,(l-c)/(.8-c));M=Math.pow(M,1.15),s=o.x/l*M,a=o.y/l*M}let h=this.keys,u=(h.has("KeyD")?1:0)-(h.has("KeyA")?1:0),d=(h.has("KeyS")?1:0)-(h.has("KeyW")?1:0);if(u||d){let M=Math.hypot(u,d);s=u/M,a=d/M}i&&i.move.m>0&&(s=i.move.x,a=i.move.y);let f=ja(s,a);n.move={x:f.x,z:f.z};let g=0,x=0,m=!1,p=!1;if(this.aim.on){let M=this.raw(this.aim),E=Math.hypot(M.x,M.y);E>.2?(g=M.x/E,x=M.y/E,m=!0):p=!0}let b=(h.has("ArrowRight")?1:0)-(h.has("ArrowLeft")?1:0),v=(h.has("ArrowDown")?1:0)-(h.has("ArrowUp")?1:0);if(b||v){let M=Math.hypot(b,v);g=b/M,x=v/M,m=!0}if(i&&i.aim.m>0&&(g=i.aim.x,x=i.aim.y,m=!0),m){let M=ja(g,x);n.aim={x:M.x,z:M.z}}else if(this.mouse.down&&e){let M=e.groundAt(this.mouse.x,this.mouse.y),E=t.hero;if(M){let A=M.x-E.x,L=M.z-E.z,B=Math.hypot(A,L);B>.3?n.aim={x:A/B,z:L/B}:p=!0}}n.fire=p||this.pulse.fire||h.has("Space")||i&&i.fire,n.a1=this.pulse.a1,n.a2=this.pulse.a2,n.pause=this.pulse.pause,n.gear=this.pulse.gear;let S=this.pulse.swap;if(this.pulse.tab){let M=Kt,E=M.indexOf(t.active);for(let A=1;A<=2;A++){let L=M[(E+A)%3];if(!t.heroes[L].down){S=L;break}}}return n.swap=S,this.pulse={a1:!1,a2:!1,fire:!1,pause:!1,swap:null,tab:!1,gear:!1},n}get keyboardMode(){return this.lastKey>this.lastTouch&&!this.move.on&&!this.aim.on}};var Vu={pass:{root:110,scale:[0,3,5,7,10,12,15],beat:.155,lead:"triangle",bass:"triangle",pad:"sawtooth",bright:1800},reef:{root:130.8,scale:[0,2,4,7,9,12,14],beat:.17,lead:"sine",bass:"sine",pad:"triangle",bright:1400},clay:{root:98,scale:[0,3,5,6,7,10,12],beat:.125,lead:"square",bass:"sawtooth",pad:"sawtooth",bright:2400},rift:{root:87.3,scale:[0,1,5,7,8,12,13],beat:.19,lead:"sine",bass:"triangle",pad:"sawtooth",bright:900},title:{root:116.5,scale:[0,2,4,7,9,12,14],beat:.18,lead:"triangle",bass:"sine",pad:"triangle",bright:1600}},Wu=(r,t)=>r*Math.pow(2,t/12),Ha=class{constructor(){this.ac=null,this.sfx=.8,this.musicVol=.5,this.cool={},this.mode="title",this.land="title",this.intensity=0,this.nextBeat=0,this.step=0,this.bar=0,this.hoofT=0}kick(){try{let t=this.ac,e=t.createBufferSource();e.buffer=t.createBuffer(1,1,22050),e.connect(t.destination),e.start(0),t.state!=="running"&&t.resume()}catch{}}unlock(){if(this.ac){if(this.ac.state!=="running"){try{this.ac.resume()}catch{}this.kick()}return}let t=window.AudioContext||window.webkitAudioContext;if(t)try{let e=this.ac=new t;this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-14,this.comp.ratio.value=4,this.comp.connect(e.destination),this.out=e.createGain(),this.out.gain.value=this.sfx,this.out.connect(this.comp),this.mus=e.createGain(),this.mus.gain.value=this.musicVol*.55,this.mus.connect(this.comp);let n=e.sampleRate,i=e.createBuffer(1,n,n),s=i.getChannelData(0);for(let a=0;a<n;a++)s[a]=Math.random()*2-1;this.noise=i,this.nextBeat=e.currentTime+.1,this.kick()}catch{this.ac=null}}setVolumes(t,e){this.sfx=t,this.musicVol=e,this.out&&(this.out.gain.value=t),this.mus&&(this.mus.gain.value=e*.55)}pause(){this.ac&&this.ac.state==="running"&&this.ac.suspend()}resume(){this.ac&&this.ac.state==="suspended"&&this.ac.resume()}setScene(t,e){t!==this.land&&(this.land=t,this.step=0,this.bar=0),this.mode=e}tone(t,e,n,i,s=.3,a=0,o){if(!this.ac)return;let l=this.ac.currentTime+Math.max(0,a),c=this.ac.createOscillator(),h=this.ac.createGain();c.type=t,c.frequency.setValueAtTime(e,l),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(Math.max(2e-4,s),l+Math.min(.012,i*.2)),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h),h.connect(o||this.out),c.start(l),c.stop(l+i+.03)}hiss(t,e,n=2e3,i="bandpass",s=0,a,o=1.2){if(!this.ac)return;let l=this.ac.currentTime+Math.max(0,s),c=this.ac.createBufferSource(),h=this.ac.createBiquadFilter(),u=this.ac.createGain();c.buffer=this.noise,h.type=i,h.frequency.value=n,h.Q.value=o,u.gain.setValueAtTime(e,l),u.gain.exponentialRampToValueAtTime(1e-4,l+t),c.connect(h),h.connect(u),u.connect(a||this.out),c.start(l,Math.random()*.5),c.stop(l+t+.03)}pad(t,e,n,i,s,a){if(!this.ac)return;let o=s,l=this.ac.createOscillator(),c=this.ac.createOscillator(),h=this.ac.createBiquadFilter(),u=this.ac.createGain();l.type=t,c.type=t,l.frequency.value=e,c.frequency.value=e*1.006,h.type="lowpass",h.frequency.value=a,h.Q.value=.7,u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(i,o+n*.3),u.gain.linearRampToValueAtTime(1e-4,o+n),l.connect(h),c.connect(h),h.connect(u),u.connect(this.mus),l.start(o),c.start(o),l.stop(o+n+.05),c.stop(o+n+.05)}ok(t,e){if(!this.ac)return!1;let n=this.ac.currentTime;return(this.cool[t]||0)>n?!1:(this.cool[t]=n+e,!0)}event(t){if(!(!this.ac||this.sfx<=0))switch(t.type){case"swing":this.ok("swing",.05)&&(this.hiss(.12,.16,1400+t.step*300,"bandpass"),t.hits&&(this.tone("triangle",900,300,.06,.22),this.hiss(.05,.25,4e3,"highpass")));break;case"shoot":t.hero==="mochi"?this.ok("pew",.05)&&this.tone("square",1400,500,.08,.06):this.ok("bow",.1)&&(this.tone("triangle",240,140,.12,.18),this.hiss(.08,.06,2600));break;case"dash":this.tone("sawtooth",160,420,.3,.1),this.hiss(.35,.12,900,"bandpass"),this.tone("square",700,900,.08,.05,.05);break;case"worm":this.tone("sine",900,120,.5,.2),this.tone("sine",1300,200,.45,.1,.05);break;case"throw":this.hiss(.18,.08,1100);break;case"bola":for(let e=0;e<4;e++)this.hiss(.08,.15,700+e*120,"bandpass",e*.07);this.tone("sawtooth",300,110,.3,.08);break;case"knock":this.hiss(.05,.3,3200,"highpass"),this.tone("square",1400,500,.06,.12),this.tone("sine",160,70,.12,.2);break;case"bonk":this.ok("bonk",.07)&&(this.tone("sine",520,1250,.14,.1),this.tone("triangle",880,700,.1,.05,.04));break;case"spin":this.hiss(.45,.2,800,"bandpass"),this.tone("sawtooth",200,600,.35,.07);break;case"barrage":for(let e=0;e<6;e++)this.tone("square",1500-e*80,600,.06,.05,e*.03);break;case"charge":for(let e=0;e<10;e++)this.tone("sine",80,45,.16,.3,e*.1),this.hiss(.1,.1,400,"lowpass",e*.1);break;case"hit":this.ok("hit",t.boss?.07:.035)&&(this.tone("sine",t.boss?160:260,t.boss?90:130,.07,t.crit?.22:.12),t.crit&&this.tone("triangle",1600,2400,.06,.06));break;case"free":if(this.ok("free",.04)){let e=520+Math.random()*300;this.tone("sine",e,e*1.5,.18,t.elite?.14:.07),this.tone("triangle",e*1.5,e*2,.14,.04,.04)}break;case"hurt":this.ok("hurt",.12)&&(this.tone("sawtooth",220,90,.14,.14),this.hiss(.08,.1,600,"lowpass"));break;case"down":[330,262,196].forEach((e,n)=>this.tone("triangle",e,e*.9,.25,.14,n*.15));break;case"revive":[392,523].forEach((e,n)=>this.tone("triangle",e,e,.15,.1,n*.1));break;case"swap":this.tone("square",600,1200,.1,.07),this.hiss(.15,.08,3e3);break;case"cry":this.tone("sawtooth",300,520,.35,.07),this.tone("sawtooth",520,640,.45,.07,.35);break;case"rise":this.ok("rise",.15)&&this.hiss(.35,.05,300,"lowpass");break;case"wind":t.kind==="slam"&&this.ok("wind",.2)&&this.tone("sawtooth",90,60,.4,.08);break;case"spit":this.ok("spit",.1)&&this.hiss(.12,.08,1200,"bandpass");break;case"slam":this.tone("sine",90,35,.4,.4),this.hiss(.3,.2,300,"lowpass");break;case"zone":[262,233,262,311].forEach((e,n)=>this.tone("sawtooth",e,e,.16,.06,n*.12)),this.hiss(.6,.06,200,"lowpass");break;case"wave":[392,523].forEach((e,n)=>this.tone("triangle",e,e,.15,.09,n*.12));break;case"clear":[523,659,784,659,1046].forEach((e,n)=>this.tone("triangle",e,e,.18,.12,n*.1)),this.hiss(.8,.06,7e3,"highpass",.2);break;case"cache":[784,988,1175,1568].forEach((e,n)=>this.tone("triangle",e,e,.14,.1,n*.06));break;case"boss":[131,131,196,165,131].forEach((e,n)=>this.tone("sawtooth",e,e,.3,.1,n*.25)),this.tone("sine",55,40,1.4,.3);break;case"enrage":this.tone("sawtooth",200,80,.7,.14),this.hiss(.7,.12,400,"lowpass");break;case"bossDown":[262,330,392,523,659,784,1046].forEach((e,n)=>this.tone("triangle",e,e,.22,.13,n*.08)),this.tone("sine",70,30,1.2,.4);break;case"coins":for(let e=0;e<5;e++)this.tone("square",1800+e*200,2200,.05,.03,e*.04);break;case"jackpot":for(let e=0;e<12;e++)this.tone("square",600+e%4*300,900,.07,.05,e*.06);break;case"surface":this.hiss(.9,.3,700,"bandpass"),this.tone("sine",80,50,.8,.3);break;case"spitOrb":this.tone("sine",300,900,.2,.08);break;case"rev":this.tone("sawtooth",80,260,.9,.12),this.tone("square",60,200,.9,.05);break;case"crash":this.hiss(.7,.35,500,"lowpass"),this.tone("sine",70,30,.6,.4);break;case"bossCast":t.move==="charge"&&this.tone("sawtooth",120,400,.8,.1);break;case"burst":this.tone("sine",200,1200,.3,.12);break;case"getSpark":if(this.ok("spark",.045)){let e=1700+Math.random()*500;this.tone("sine",e,e*1.2,.06,.05)}break;case"getHeal":[523,784].forEach((e,n)=>this.tone("sine",e,e,.14,.1,n*.07));break;case"getItem":{let e=t.item?t.item.rarity:0;[659,784,988,1175,1568].slice(0,2+e).forEach((n,i)=>this.tone("triangle",n,n,.12,.1,i*.06));break}case"dropItem":t.rarity>=3&&[1046,1318,1568,2093].forEach((e,n)=>this.tone("sine",e,e,.25,.08,n*.09));break;case"level":[523,659,784,1046,784,1046].forEach((e,n)=>this.tone("square",e,e,.12,.06,n*.08));break;case"portal":this.tone("sine",200,800,1.2,.12);break;case"descend":this.tone("sine",900,80,1,.15);break;case"win":[523,659,784,1046,784,1046,1318].forEach((e,n)=>this.tone("triangle",e,e,.2,.13,n*.11));break;case"lose":[392,330,262,196].forEach((e,n)=>this.tone("triangle",e,e*.98,.4,.14,n*.3));break;case"ui":this.tone("triangle",880,990,.05,.06);break;case"buy":[784,1046,1318].forEach((e,n)=>this.tone("square",e,e,.08,.05,n*.05));break;default:break}}tick(t,e){if(!this.ac||this.ac.state!=="running"||(e&&!e.over&&e.active==="tony"&&e.hero.moving>.3&&this.sfx>0&&(this.hoofT-=t*e.hero.moving,this.hoofT<=0&&(this.hoofT=.3,this.tone("sine",150,80,.04,.05))),this.musicVol<=0))return;let n=e?e.over?0:e.boss?1:e.sealed?.7:.3:.3;this.intensity+=(n-this.intensity)*Math.min(1,t*1.5);let i=Vu[this.land]||Vu.title,s=this.ac,a=i.beat*(e&&e.boss?.9:1);for(this.nextBeat<s.currentTime-.5&&(this.nextBeat=s.currentTime+.05);this.nextBeat<s.currentTime+.2;){let o=this.nextBeat,l=o-s.currentTime,c=this.step%16,h=this.intensity,u=this.mus,d=[0,5,3,6][this.bar%4],f=Wu(i.root,i.scale[d%i.scale.length]-(d>3?12:0));c===0&&(this.pad(i.pad,f*2,a*16,.035+h*.01,o,i.bright),this.pad(i.pad,f*3,a*16,.02,o,i.bright)),(c%4===0||h>.6&&c%4===3)&&this.tone(i.bass,f,f*.98,a*1.8,.16+h*.06,l,u),h>.4&&(c%4===0&&this.tone("sine",120,45,.16,.32*h,l,u),(c===4||c===12)&&this.hiss(.12,.12*h,1800,"bandpass",l,u,.8),c%2===1&&this.hiss(.03,.04*h,8e3,"highpass",l,u),h>.85&&(c===7||c===15)&&this.tone("sine",140,60,.12,.2,l,u));let x=[0,-1,2,-1,4,-1,2,3,0,-1,5,-1,4,2,1,-1][(c+this.bar*3)%16];if(x>=0&&(h>.25||c%4===0)){let m=Wu(i.root*4,i.scale[(d+x)%i.scale.length]);this.tone(i.lead,m,m,a*1.4,.035+h*.02,l,u)}this.nextBeat+=a,this.step++,this.step%16===0&&this.bar++}}};var Rs=typeof window<"u"&&!!window.ShelfNative,Xu="shelfbreak.save.v1",qu="shelfbreak.settings.v1";function Yu(r){try{return Rs?window.ShelfNative.load(r):window.localStorage.getItem(r)}catch{return null}}function $u(r,t){try{Rs?window.ShelfNative.save(r,t):window.localStorage.setItem(r,t)}catch{}}var Zu={sticks:"floating",stickSize:"medium",swap:!1,aimAssist:"light",autoAttack:!1,zoom:"normal",quality:"auto",bloom:!0,shake:!0,numbers:!0,sfx:.8,music:.5,vibrate:!0,challenge:"normal",autoSalvage:!1};function As(){let r=kn(9),t={v:1,created:Date.now(),team:{level:1,xp:0},sparks:0,heroes:{},inv:[],lands:{pass:{cleared:!1,best:0},reef:{cleared:!1,best:0},clay:{cleared:!1,best:0}},rift:{best:0,checkpoint:1},run:null,lead:"yuki",seenStory:!1,firstLegend:{},stats:{freed:0,bosses:0,deaths:0,time:0}};for(let e of Kt){t.heroes[e]={equip:{weapon:null,charm:null,gear:null},up:{pow:0,grit:0,a1:0,a2:0}};let n=pr(r,{hero:e,slot:"weapon",ilvl:1,rarity:0});t.inv.push(n),t.heroes[e].equip.weapon=n.id}return t}function Ku(){let r=Yu(Xu);if(!r)return As();try{let t=JSON.parse(r);if(!t||t.v!==1)return As();let e=As();for(let n of Object.keys(e))t[n]===void 0&&(t[n]=e[n]);for(let n of Kt){t.heroes[n]=t.heroes[n]||e.heroes[n];for(let i of Nn)t.heroes[n].equip[i]&&!t.inv.find(s=>s.id===t.heroes[n].equip[i])&&(t.heroes[n].equip[i]=null)}for(let n of Object.keys(e.lands))t.lands[n]=t.lands[n]||e.lands[n];return t}catch{return As()}}function Ju(r){$u(Xu,JSON.stringify(r))}function ju(){let r=Yu(qu),t=Object.assign({},Zu);if(r)try{Object.assign(t,JSON.parse(r))}catch{}return t}function Qu(r){$u(qu,JSON.stringify(r))}var Ql=document.getElementById("ui"),Kx=document.getElementById("scene"),tf=document.getElementById("hud"),ef="1.1",Tt=Ku(),ge=ju(),Cs=ge.quality==="auto"?"high":ge.quality,Ps=()=>Object.assign({},ge,{quality:Cs}),Mn=Bu(Kx,Ps()),Ze=new Ba(tf),$e=new Oa(tf,Ze),Ie=new Ha;Ie.setVolumes(ge.sfx,ge.music);var Q={state:"title",game:null,view:null,paused:!1,showLand:null,menuBack:null,slow:0,slowT:0,fps:[],rift:null,runStart:null};window.__shelf={app:Q,get save(){return Tt},get S(){return ge},R:Mn,input:Ze,hud:$e,sound:Ie};function Jx(){let r=document.createElement("div");r.style.cssText="position:fixed;top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);left:env(safe-area-inset-left);right:env(safe-area-inset-right);pointer-events:none;visibility:hidden",document.body.appendChild(r);let t=r.getBoundingClientRect(),e=window.innerWidth,n=window.innerHeight;return r.remove(),{t:t.top||0,l:t.left||0,b:Math.max(0,n-(t.bottom||n)),r:Math.max(0,e-(t.right||e))}}function lr(){let r=window.innerWidth,t=window.innerHeight,e=Math.min(2,window.devicePixelRatio||1);Mn.resize(r,t),$e.resize(r,t,e),$e.safe=Jx(),Ze.layout(r,t,ge,$e.safe),Q.view&&Q.view.resize(r,t),document.body.classList.toggle("landscape",r>t)}window.addEventListener("resize",lr);window.addEventListener("orientationchange",()=>setTimeout(lr,120));var D=(r,t={},...e)=>{let n=document.createElement(r);for(let[i,s]of Object.entries(t))if(i==="on")for(let[a,o]of Object.entries(s))n.addEventListener(a,l=>{Ie.unlock(),o(l)});else i==="class"?n.className=s:i==="html"?n.innerHTML=s:i==="style"?n.style.cssText=s:s===!0?n.setAttribute(i,""):s!==!1&&s!=null&&n.setAttribute(i,s);for(let i of e.flat())i!=null&&i!==!1&&n.append(i.nodeType?i:document.createTextNode(String(i)));return n},ie=(r,t,e="",n=!1)=>D("button",{class:e,disabled:n,on:{click:()=>{Ie.event({type:"ui"}),t()}}},r);function Jn(r,...t){Ql.innerHTML="";let e=D("div",{class:"screen "+r},...t);return Ql.append(e),e}function nf(){Ql.innerHTML=""}function Kl(r){if(ge.vibrate)try{Rs&&window.ShelfNative.vibrate?window.ShelfNative.vibrate(r):navigator.vibrate&&navigator.vibrate(r)}catch{}}var jx=r=>`${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,"0")}`,Jl=r=>r==="pass"||r==="reef"&&Tt.lands.pass.cleared||r==="clay"&&Tt.lands.reef.cleared||r==="rift"&&Tt.lands.pass.cleared;function un(){Ju(Tt)}function sf(r){if(Q.view&&Q.showLand===r&&Q.view.showcase)return;rf();let t=r==="rift"?new wi(Tt,ge,{mode:"rift",depth:1,seed:3}):new wi(Tt,ge,{mode:"land",land:r,seed:5});t.events.length=0,Q.game=t,Q.view=new ar(Mn,t,Ps(),{showcase:!0}),Q.view.resize(Mn.w,Mn.h),Q.showLand=r,Ie.setScene(r==="rift"?"rift":"title","menu")}function rf(){Q.view&&Q.view.dispose(),Q.view=null,Q.game=null}function Qx(){return Tt.lands.clay.cleared||Tt.lands.reef.cleared?"clay":Tt.lands.pass.cleared?"reef":"pass"}function Un(){Q.state="title",Ze.active=!1,$e.reset(),sf(Qx());let r=window.innerWidth>window.innerHeight*1.15;Q.view&&(Q.view.shiftX=r?.2:0);let t=Jn("fade"+(r?" side":""),D("div",{class:"logo"},"SHELFBREAK"),D("div",{class:"tag"},"Yuki  \xB7  Mochi  \xB7  Tony"),D("div",{class:"menu"},Tt.run?ie(`Continue: ${qi[Tt.run.land].name}`,()=>or(Tt.run.land,!0),"main"):null,ie("Play",Kn,Tt.run?"":"main"),ie("Heroes and gear",()=>Xi(Un)),ie("Settings",()=>ic(Un)),ie("How to play",()=>lf(Un))),D("div",{class:"muted",style:"text-align:center"},`Team level ${Tt.team.level}  \xB7  version ${ef}`));Tt.seenStory||tv()}function tv(){let r=0,t=()=>{Jn("dim",D("div",{class:"story"},D("p",{},dr[r]),D("div",{class:"row",style:"justify-content:center;margin-top:20px"},ie(r<dr.length-1?"Next":"Let's go",()=>{r++,r>=dr.length?(Tt.seenStory=!0,un(),Un()):t()},"main"),r===0?ie("Skip",()=>{Tt.seenStory=!0,un(),Un()}):null)))};t()}function Kn(){Q.state="map",Q.view&&(Q.view.shiftX=0);let r=Q.mapSel&&Jl(Q.mapSel)?Q.mapSel:$a.find(e=>Jl(e)&&!Tt.lands[e].cleared)||"pass",t=()=>{sf(r);let e=[...$a,"rift"].map(n=>{let i=qi[n],s=Jl(n),a=n==="rift"?Tt.rift:Tt.lands[n],o=n==="reef"?"Clear the Painted Pass first":n==="clay"?"Clear Tidecoil Reef first":"Clear the Painted Pass first",l=D("div",{class:"row"},D("span",{class:"badge"},n==="rift"?"Endless":`Level ${i.level}+`),n!=="rift"&&a.cleared?D("span",{class:"badge",style:"background:#2a9d8f"},"Bright again"):null,n==="rift"&&a.best>0?D("span",{class:"badge"},`Deepest: ${a.best}`):null,D("span",{class:"badge",style:"opacity:.8"},`from ${i.from}`)),c=D("div",{class:"land"+(s?"":" locked")+(r===n?" sel":""),on:{click:()=>{s&&r!==n&&(r=n,Q.mapSel=n,t())}}},D("div",{class:"name"},i.name),l,D("div",{class:"muted"},s?i.blurb:o));if(s&&r===n)if(n==="rift"){let h=[1];for(let u=6;u<=Tt.rift.checkpoint;u+=5)h.push(u);c.append(D("div",{class:"row"},...h.map(u=>ie(u===1?"Dive from depth 1":`Start at depth ${u}`,()=>nc(u),u===h[h.length-1]?"main small":"small")))),c.append(D("div",{class:"muted"},"Every fifth depth has a boss echo and saves a new starting point."))}else{let h=Tt.run&&Tt.run.land===n;c.append(D("div",{class:"row"},h?ie("Continue",()=>or(n,!0),"main small"):null,ie(h?"Start over":a.cleared?"Play again":"Play",()=>or(n,!1),h?"small":"main small")))}return c});Jn("dim",D("div",{class:"panel"},D("div",{class:"row between"},D("h1",{},"Choose a land"),D("div",{class:"row"},ie("Heroes",()=>Xi(Kn),"small"),ie("Back",Un,"small"))),D("div",{class:"lands"},...e)))};t()}function or(r,t){let e=t&&Tt.run&&Tt.run.land===r?Tt.run:null;e||(Tt.run=null),af(new wi(Tt,ge,{mode:"land",land:r,zone:e?e.zone:0,seed:e?e.seed:void 0}))}function nc(r,t){Q.rift={depth:r},af(new wi(Tt,ge,{mode:"rift",depth:r,carry:t}))}function af(r){rf(),nf(),$e.reset(),Q.game=r,Q.view=new ar(Mn,r,Ps()),Q.view.resize(Mn.w,Mn.h),Q.state="play",Q.paused=!1,Ze.active=!0,Ze.releaseAll(),Q.runStart={sparks:Tt.sparks,level:Tt.team.level},Ie.setScene(r.landId,"play"),$e.say(r.mode==="rift"?`Depth ${r.depth}`:r.land.name,r.mode==="rift"?r.depth%5===0?"A boss echo waits below":"The Fathom Rift":r.land.blurb,"#fff",3),lr(),un()}function Wi(){if(Q.state!=="play"||Q.paused||Q.game.over)return;Q.paused=!0,Ze.active=!1,Ze.releaseAll(),un();let r=Q.game;Jn("dim",D("div",{class:"menu",style:"margin:auto"},D("div",{class:"big"},"Paused"),D("div",{class:"muted",style:"text-align:center"},r.mode==="rift"?`Fathom Rift, depth ${r.depth}`:`${r.land.name}: ${r.map.zones.filter(t=>t.cleared&&t.kind!=="start").length} of ${r.map.zones.filter(t=>t.kind!=="start").length} areas clear`),ie("Resume",Va,"main"),ie("Heroes and gear",()=>Xi(tc)),ie("Settings",()=>ic(tc)),ie(r.mode==="rift"?"Leave the Rift":"Leave (progress is kept)",ev)))}function tc(){Q.paused=!1,Wi()}function Va(){nf(),Q.paused=!1,Ze.active=!0,Ze.releaseAll(),Ie.resume()}function ev(){let r=Q.game;r&&r.mode,un(),Kn()}window.__shelfBack=()=>{if(Q.state==="play"&&!Q.paused&&Q.game&&!Q.game.over)return Wi(),!0;if(Q.state==="play"&&Q.paused)return Va(),!0;if(Q.menuBack){let r=Q.menuBack;return Q.menuBack=null,r(),!0}return Q.state==="map"?(Un(),!0):!1};function of(){let r=Q.game;un(),Q.state="over",Ze.active=!1,Ze.releaseAll();let t=r.stats,e=Tt.sparks-Q.runStart.sparks,n=D("div",{class:"stats",style:"margin:10px 0"},D("div",{},`Hollows freed: ${t.freed}`),D("div",{},"Sparks: ",D("span",{class:"spark"},`+${Math.max(0,e)}`)),D("div",{},`Gear found: ${t.items.length}`),D("div",{},`Time: ${jx(t.time)}`));if(r.over==="descend"){nc(r.depth+1,nv(r));return}setTimeout(()=>{if(Q.state==="over")if(r.over==="win")Jn("dim",D("div",{class:"panel",style:"margin:auto;text-align:center"},D("div",{class:"big"},`${r.land.name} is bright again`),D("div",{class:"muted"},"The Static lets go of this land. Its people are themselves again."),n,D("div",{class:"row",style:"justify-content:center"},ie("World map",Kn,"main"),ie("Heroes and gear",()=>Xi(Kn)))));else{let i=r.mode==="rift";Jn("dim",D("div",{class:"panel",style:"margin:auto;text-align:center"},D("div",{class:"cry"},yi.defeat.words),D("div",{class:"muted",style:"margin-bottom:6px"},`"${yi.defeat.english}"`),D("div",{class:"big",style:"font-size:26px;margin-top:10px"},i?`The Rift pushed back at depth ${r.depth}`:"The Static won this round"),D("div",{class:"muted"},i?`Deepest so far: ${Tt.rift.best}. Your gear and sparks are kept.`:"Your gear and sparks are kept. Continue picks up at the last area you cleared."),n,D("div",{class:"row",style:"justify-content:center"},i?ie("Dive again",Kn,"main"):ie("Try again",()=>or(r.landId,!0),"main"),ie("Heroes and gear",()=>Xi(Kn)),ie("World map",Kn))))}},r.over==="win"?2200:1600)}function nv(r){let t={};for(let e of Kt){let n=r.heroes[e];t[e]={hp:Math.max(n.hp,n.st.maxHp*.35),down:n.down,downT:n.downT}}return t}function Xi(r){let t=Q.state;Q.state=t==="play"?"play":"heroes",Q.menuBack=r;let e=Q.heroTab||(Q.game&&t==="play"?Q.game.active:"yuki"),n={};for(let a of Kt)n[a]=$e.ports[a].toDataURL();let i=()=>{un(),Q.game&&t==="play"&&(Q.game.refreshStats(),Q.view.syncGear())},s=()=>{Q.heroTab=e;let a=Te[e],o=Tt.heroes[e],l=Yi(Tt,e),c=D("div",{class:"tabs"},...Kt.map(M=>D("button",{class:M===e?"sel":"",on:{click:()=>{e=M,s()}}},D("img",{src:n[M],alt:""}),Te[M].name))),h=M=>Tt.inv.find(E=>E.id===o.equip[M]),u=M=>{let E=h(M);return D("div",{class:"slot"},D("div",{class:"k"},Za[M]),E?D("div",{},D("div",{class:"iname",style:`color:${rn[E.rarity].color}`},E.name),...E.affixes.map(A=>D("div",{},Ka(A))),E.power?D("div",{style:"color:#ffa63a"},Ds[e][M].text):null):D("div",{class:"muted"},"Empty"))},d=D("div",{class:"stats"},D("div",{},`Health: ${l.maxHp}`),D("div",{},`Damage: ${Math.round(a.dmg*l.dmgK)}`),D("div",{},`Attack speed: ${Math.round(l.rateK*100)}%`),D("div",{},`Critical: ${Math.round(l.crit*100)}%`),D("div",{},`Run speed: ${l.spd.toFixed(1)}`),l.regen?D("div",{},`Regen: ${l.regen.toFixed(1)}/s`):null,l.leech?D("div",{},`Life steal: ${Math.round(l.leech*100)}%`):null,l.find>1?D("div",{},`Spark find: +${Math.round((l.find-1)*100)}%`):null),f=D("div",{class:"stats"},D("div",{},D("b",{},a.a1.name),` (Q): ${a.a1.desc}`),D("div",{},D("b",{},a.a2.name),` (E): ${a.a2.desc}`)),g=D("div",{class:"items"},...fc.map(M=>{let E=o.up[M.id],A=dc(E),L=E>=M.max,B=M.id==="a1"?`${a.a1.name} rank`:M.id==="a2"?`${a.a2.name} rank`:M.name;return D("div",{class:"item"},D("div",{},D("div",{class:"iname"},`${B}  ${E}/${M.max}`),D("div",{class:"muted"},E?M.text(E):"Not upgraded yet")),D("div",{class:"acts"},L?D("span",{class:"badge"},"Max"):ie(`${A} sparks`,()=>{Tt.sparks>=A&&(Tt.sparks-=A,o.up[M.id]++,Ie.event({type:"buy"}),i(),s())},"small gold",Tt.sparks<A)))})),x=Tt.inv.filter(M=>M.hero===e).sort((M,E)=>E.slot===M.slot?Us(E)-Us(M):Nn.indexOf(M.slot)-Nn.indexOf(E.slot)),m=M=>o.equip[M.slot]===M.id,p=D("div",{class:"items"},...x.map(M=>{let E=zs(Tt,M),A=m(M);return D("div",{class:"item"},D("div",{},D("div",{class:"k"},`${Za[M.slot]} \xB7 item level ${M.ilvl}${A?" \xB7 equipped":""}`),D("div",{class:"iname",style:`color:${rn[M.rarity].color}`},M.name," ",D("span",{class:"badge"},rn[M.rarity].name)),D("div",{class:"muted"},M.affixes.map(Ka).join(", ")),M.power?D("div",{style:"color:#ffa63a;font-size:13px"},Ds[e][M.slot].text):null),D("div",{class:"acts"},A?null:D("span",{class:E>0?"up":"down"},E>0?`+${E}`:`${E}`),A?null:ie("Equip",()=>{o.equip[M.slot]=M.id,i(),s()},E>0?"small main":"small"),A?null:ie(`Salvage +${Mi(M)}`,()=>{Tt.inv=Tt.inv.filter(L=>L!==M),Tt.sparks+=Mi(M),i(),s()},"small")))})),b=Tt.inv.filter(M=>M.hero===e&&!m(M)&&M.rarity<=1&&zs(Tt,M)<=0),v=Tt.team,S=v.level>=jn?0:bi(v.level);Jn("dim",D("div",{class:"panel"},D("div",{class:"row between"},D("h1",{},"Heroes and gear"),D("div",{class:"row"},D("span",{class:"spark"},`${Tt.sparks} sparks`),ie("Done",()=>{Q.menuBack=null,t==="play"&&(Q.state="play"),r()},"small main"))),D("div",{class:"muted",style:"margin-bottom:8px"},`Team level ${v.level}${S?` (${v.xp} of ${S} to the next)`:" (max)"}. The whole team levels together.`),c,D("div",{class:"muted",style:"margin-bottom:8px"},a.blurb),d,D("h2",{},"Equipped"),D("div",{class:"slots"},...Nn.map(u)),D("h2",{},"Abilities"),f,D("h2",{},"Workshop"),D("div",{class:"muted",style:"margin-bottom:6px"},"Spend sparks on lasting upgrades for "+a.name+"."),g,D("div",{class:"row between"},D("h2",{},`Bag (${x.length})`),b.length?ie(`Salvage ${b.length} weaker Common and Fine items`,()=>{let M=0;for(let E of b)M+=Mi(E);Tt.inv=Tt.inv.filter(E=>!b.includes(E)),Tt.sparks+=M,i(),s()},"small"):null),x.length?p:D("div",{class:"muted"},"Nothing here yet. Hollows and caches drop gear.")))};s()}function ic(r){Q.menuBack=r;let t=(l,c)=>D("div",{class:"seg"},...c.map(([h,u])=>D("button",{class:ge[l]===h?"sel":"",on:{click:()=>{n(l,h),s()}}},u))),e=l=>D("input",{type:"range",min:0,max:1,step:.05,value:ge[l],on:{input:c=>n(l,+c.target.value)}}),n=(l,c)=>{ge[l]=c,Qu(ge),(l==="sfx"||l==="music")&&Ie.setVolumes(ge.sfx,ge.music),l==="quality"&&(Cs=c==="auto"?"high":c,Mn.setQuality(Ps()),Q.view&&(Q.view.S=ge)),l==="bloom"&&Mn.setQuality(Ps()),["sticks","stickSize","swap"].includes(l)&&lr()},i=l=>t(l,[[!0,"On"],[!1,"Off"]]),s=()=>{Jn("dim",D("div",{class:"panel"},D("div",{class:"row between"},D("h1",{},"Settings"),ie("Done",()=>{Q.menuBack=null,r()},"small main")),D("h2",{},"Controls"),D("div",{class:"set"},D("div",{},"Thumb sticks"),t("sticks",[["floating","Follow thumb"],["fixed","Fixed"]]),D("div",{},"Stick size"),t("stickSize",[["small","Small"],["medium","Medium"],["large","Large"]]),D("div",{},"Aim stick on the left"),i("swap"),D("div",{},"Aim help"),t("aimAssist",[["off","Off"],["light","Light"],["strong","Strong"]]),D("div",{},"Attack automatically in fights"),i("autoAttack")),D("h2",{},"Picture"),D("div",{class:"set"},D("div",{},"Camera"),t("zoom",[["close","Close"],["normal","Normal"],["far","Far"]]),D("div",{},"Graphics"),t("quality",[["auto","Auto"],["high","High"],["medium","Medium"],["low","Low"]]),D("div",{},"Glow"),i("bloom"),D("div",{},"Screen shake"),i("shake"),D("div",{},"Damage numbers"),i("numbers")),D("h2",{},"Sound"),D("div",{class:"set"},D("div",{},"Sound effects"),e("sfx"),D("div",{},"Music"),e("music"),D("div",{},"Vibration"),i("vibrate")),D("h2",{},"Game"),D("div",{class:"set"},D("div",{},"Challenge"),t("challenge",[["relaxed","Relaxed"],["normal","Normal"],["tough","Tough (better loot)"]]),D("div",{},"Turn Common drops into sparks"),i("autoSalvage")),D("h2",{},"Progress"),D("div",{class:"row"},o()),D("div",{class:"muted",style:"margin-top:10px"},`Shelfbreak ${ef}. Saves on this ${Rs?"phone":"device, in this browser"} after every area. No ads, no accounts.`)))},a=!1,o=()=>ie(a?"Tap again to erase everything":"Start over from scratch",()=>{if(!a){a=!0,s();return}Tt=As(),un(),a=!1,window.__shelf.app.mapSel=null,Un()},a?"small main":"small");s()}function lf(r){Q.menuBack=r,Jn("dim",D("div",{class:"panel help"},D("div",{class:"row between"},D("h1",{},"How to play"),ie("Done",()=>{Q.menuBack=null,r()},"small main")),D("p",{},"The Static has turned the people of each land into Hollows. Walk into an area and the Static walls you in: clear every wave to break it and bring the colour back. Beat the boss at the end of a land to free it. Then go deeper into the endless Fathom Rift."),D("h2",{},"Touch"),D("ul",{},D("li",{},"Left thumb moves. Right thumb aims and attacks; just holding it down attacks the nearest Hollow."),D("li",{},"The two round buttons are your hero's abilities. The faces at the top swap heroes (each swap hits everything nearby)."),D("li",{},"Works held upright or sideways. Settings can put the aim stick on the left.")),D("h2",{},"Keyboard (iPad Magic Keyboard)"),D("ul",{},D("li",{},D("kbd",{},"W A S D")," move \xB7 ",D("kbd",{},"arrow keys")," aim and attack \xB7 ",D("kbd",{},"Space")," attack the nearest Hollow"),D("li",{},D("kbd",{},"Q")," or ",D("kbd",{},"Shift")," first ability \xB7 ",D("kbd",{},"E")," second ability"),D("li",{},D("kbd",{},"1")," ",D("kbd",{},"2")," ",D("kbd",{},"3")," or ",D("kbd",{},"Tab")," swap heroes \xB7 ",D("kbd",{},"Esc")," pause \xB7 ",D("kbd",{},"I")," gear"),D("li",{},"With the trackpad: click (or hold) to attack toward the pointer; two-finger click is the first ability.")),D("h2",{},"Heroes"),D("ul",{},...Kt.map(t=>D("li",{},D("b",{},Te[t].name),`: ${Te[t].blurb}`))),D("h2",{},"Gear and sparks"),D("p",{},"Gear drops in five rarities, from Common up to Legendary. A green number means it beats what that hero has on. Each land's boss drops a Legendary the first time. Sparks buy workshop upgrades, and anything you don't need can be salvaged for more."),D("p",{},"A hero who falls comes back after a short wait. If all three fall, try again from the last area you cleared.")))}var ec=performance.now(),Ga=0,jl=1/60;function cf(r){requestAnimationFrame(cf);let t=Math.min(.1,Math.max(0,(r-ec)/1e3));ec=r;let e=Q.game,n=Q.view;if(!e||!n){$e.clear();return}if(Q.state==="play"&&!Q.paused){let i=Ze.read(e,n);i.pause?Wi():i.gear&&(Wi(),Xi(tc)),Ga+=t;let s=0;for(;Ga>=jl&&s<5&&!Q.paused;)e.step(jl,i),s++,Ga-=jl,i.a1=i.a2=!1,i.swap=null;s>=5&&(Ga=0);let a=e.events.splice(0);iv(a),n.frame(t,a),$e.onEvents(a,e),$e.draw(t,e,n,ge),Ie.tick(t,e),sv(t),e.over&&Q.state==="play"&&of()}else Q.state==="play"&&Q.paused?(n.frame(0,null),$e.draw(0,e,n,ge)):(n.showcase&&(e.events.length=0),n.frame(t,e.events.splice(0)),$e.clear(),Ie.tick(t,null))}function iv(r){for(let t of r)Ie.event(t),t.type==="autosave"?un():t.type==="hurt"?Kl(18):t.type==="down"||t.type==="bossDown"||t.type==="crash"||t.type==="surface"?Kl(60):t.type==="getItem"&&t.item.rarity>=3&&Kl(30)}function sv(r){if(ge.quality!=="auto"||Cs==="low"||(Q.slowT+=r,Q.fps.push(r),Q.slowT<4))return;let t=Q.fps.reduce((e,n)=>e+n,0)/Q.fps.length;Q.fps=[],Q.slowT=0,t>1/38&&(Cs=Cs==="high"?"medium":"low",Mn.setQuality(Ps()),$e.toast(`Graphics set to ${Cs} to keep it smooth`,"#cfd8ff",2.5))}document.addEventListener("visibilitychange",()=>{document.hidden?(un(),Q.state==="play"&&!Q.paused&&Q.game&&!Q.game.over&&Wi(),Ie.pause()):Ie.resume()});window.addEventListener("pagehide",un);for(let r of["pointerdown","pointerup","keydown","touchstart","touchend","click"])window.addEventListener(r,()=>Ie.unlock(),{passive:!0});Ze.onKey=r=>Q.state==="play"&&Q.paused&&(r==="Escape"||r==="KeyP")&&!Q.menuBack?(Va(),!0):!!(Q.state!=="play"&&r==="Escape"&&window.__shelfBack());lr();Un();requestAnimationFrame(r=>{ec=r,cf(r)});setTimeout(()=>{let r=document.getElementById("loading");r&&r.remove()},60);Object.assign(window.__shelf,{title:Un,worldMap:Kn,startLand:or,startRift:nc,heroes:Xi,settings:ic,help:lf,pause:Wi,resume:Va,finish:of});window.__shelfNativePause=()=>{un(),Q.state==="play"&&!Q.paused&&Q.game&&!Q.game.over&&Wi(),Ie.pause()};window.__shelfNativeResume=()=>{Ie.resume()};!Rs&&location.protocol==="https:"&&"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
