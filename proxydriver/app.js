(()=>{var St={x0:-1520,x1:1620,z0:-1120,z1:1720},Yo=.947368,rr=s=>-200-(s-450)*Yo,fu=s=>700-(s-450)*Yo,pu=s=>250-(s-450)*Yo;function ee(s){let t=s>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Mn=.44704;function mu(){let s=[],t=(i,r,o={})=>s.push({name:i,pts:r,lanes:o.lanes||1,oneway:o.oneway||0,limit:o.limit||25,median:o.median||0,kind:o.kind||((o.lanes||1)>=2?"arterial":"local")}),e=(i,r,o,a,c)=>t(i,[[r,o],[r,a]],c),n=(i,r,o,a,c)=>t(i,[[o,r],[a,r]],c);return e("Pine St",-300,-540,450),e("Market St",-200,-950,450,{lanes:2,limit:35}),e("Main St",-100,-540,-180),e("Main St",-100,90,450),e("Orange St",0,-950,450),e("Lemon St",100,-540,450,{lanes:2,oneway:1,limit:25,kind:"local"}),e("Lime St",200,450,-950,{lanes:2,oneway:1,limit:25,kind:"local"}),e("Mulberry St",300,-540,450),e("Vine St",400,-950,450,{limit:30}),n("3rd St",-540,-300,1450,{limit:30}),n("4th St",-450,-300,400),n("5th St",-360,-300,800),n("6th St",-270,-300,400),n("Mission Inn Ave",-180,-600,800,{lanes:2,limit:30}),n("University Ave",-90,-300,1450,{lanes:2,limit:35}),n("9th St",0,-300,800),n("10th St",90,-300,800),n("11th St",180,-300,800),n("12th St",270,-300,800),n("13th St",360,-300,800),n("14th St",450,-750,1450,{lanes:2,limit:35}),n("Fairmount Blvd",-650,-1150,800,{limit:30}),n("Strong St",-800,-200,800),n("Columbia Ave",-950,-200,800,{limit:30}),e("Redwood Dr",-600,-650,450,{limit:30}),e("Iowa Ave",800,-950,1250,{lanes:2,limit:40}),e("Canyon Crest Dr",1250,-540,850,{limit:30}),e("Chicago Ave",1025,-90,1250,{limit:30}),n("Campus Dr",-300,800,1250),e("Canyon Springs Pkwy",1450,-540,1250,{lanes:2,limit:40}),t("Magnolia Ave",[[-200,450],[rr(1250),1250]],{lanes:2,limit:40}),t("Victoria Ave",[[700,450],[fu(1250),1250]],{lanes:1,limit:35,median:9,kind:"arterial"}),t("Olivewood Ave",[[250,450],[pu(1250),1250]],{limit:30}),n("Jurupa Ave",650,-750,1450,{lanes:2,limit:35}),n("Bandini Ave",750,rr(750)-2,800),n("Central Ave",850,-1250,1450,{lanes:2,limit:40}),n("Gibson St",950,-1250,800),n("Indiana Ave",1050,-1250,1450,{limit:35}),n("Dufferin Ave",1150,-1250,1250),n("Arlington Ave",1250,-1400,1450,{lanes:2,limit:45}),n("Airport Dr",1450,-1250,400,{limit:35}),e("Van Buren Blvd",-1250,850,1560,{lanes:2,limit:45}),e("Brockton Ave",-750,450,1250,{limit:30}),e("Maplewood Pl",-1e3,750,1450),e("Ramona Dr",-560,450,860),n("Rosewood Pl",550,-750,rr(550)-2),n("Beechwood Pl",750,-1e3,rr(750)-2),e("Hole Ave",-600,1250,1450,{limit:35}),e("Madison St",-300,520,1450),e("Jefferson St",0,450,1450,{limit:30}),e("Monroe St",200,450,1250),e("Adams St",400,450,1450,{limit:30}),e("Lincoln Ave",600,450,1250),s}function $o(s){return s.oneway?s.lanes*3.5/2+.6:s.lanes*3.5+s.median/2+.6}function gu(s,t,e,n){let i=t[0]-s[0],r=t[1]-s[1],o=n[0]-e[0],a=n[1]-e[1],c=i*a-r*o;if(Math.abs(c)<1e-6)return null;let l=e[0]-s[0],h=e[1]-s[1],d=(l*a-h*o)/c,u=(l*r-h*i)/c,f=Math.hypot(i,r),g=Math.hypot(o,a),x=4;return d*f<-x||d*f>f+x||u*g<-x||u*g>g+x?null:{t:d,u,p:[s[0]+i*d,s[1]+r*d]}}var or=class{constructor(t=9){this.seed=t,this.streets=mu(),this.nodes=[],this.edges=[],this._buildGraph(),this._index(),this._controls(),this.buildings=[],this.places={hospital:[],clinic:[],lab:[],depot:[],restaurant:[],home:[],business:[],terminal:[]},this._specials(),this._fill(),this._assign(),this._cameras()}_node(t){for(let n of this.nodes)if(Math.abs(n.x-t[0])<3&&Math.abs(n.z-t[1])<3)return n;let e={id:this.nodes.length,x:t[0],z:t[1],edges:[],r:0};return this.nodes.push(e),e}_buildGraph(){let t=[];this.streets.forEach((o,a)=>{for(let c=0;c<o.pts.length-1;c++)t.push({si:a,a:o.pts[c],b:o.pts[c+1],cuts:[{t:0,p:o.pts[c]},{t:1,p:o.pts[c+1]}]})});for(let o=0;o<t.length;o++)for(let a=o+1;a<t.length;a++){let c=t[o],l=t[a];if(c.si===l.si)continue;let h=gu(c.a,c.b,l.a,l.b);if(!h)continue;let d=(u,f)=>{f=Math.max(0,Math.min(1,f));let g=u.cuts.find(x=>Math.abs(x.t-f)<1e-4||f===0&&x.t===0||f===1&&x.t===1);g?g.p=h.p:u.cuts.push({t:f,p:h.p})};d(c,h.t),d(l,h.u)}for(let o of t){o.cuts.sort((l,h)=>l.t-h.t);let a=this.streets[o.si],c=null;for(let l of o.cuts){let h=this._node(l.p);c&&c!==h&&this._edge(c,h,a),c=h}}for(let o=0;o<4;o++)for(let a of this.edges){if(a.dead)continue;let c=this.nodes[a.a].edges.filter(h=>!this.edges[h].dead).length,l=this.nodes[a.b].edges.filter(h=>!this.edges[h].dead).length;(c===1||l===1)&&a.len<32&&(a.dead=!0)}let e=this.edges.filter(o=>!o.dead),n=new Set;e.forEach(o=>{n.add(o.a),n.add(o.b)});let i=new Map,r=[];this.nodes.forEach(o=>{n.has(o.id)&&(i.set(o.id,r.length),o.id=r.length,o.edges=[],r.push(o))}),this.nodes=r,this.edges=e.map((o,a)=>(o.id=a,o.a=i.get(o.a),o.b=i.get(o.b),this.nodes[o.a].edges.push(a),this.nodes[o.b].edges.push(a),o));for(let o of this.nodes){let a=0,c=o.edges.map(l=>this.edges[l]);for(let l of c)a=Math.max(a,$o(l));if(c.length>=3){let l=0;for(let h=0;h<c.length;h++)for(let d=0;d<c.length;d++){if(h===d)continue;let u=this.out(c[h],o.id),f=this.out(c[d],o.id),g=Math.abs(u[0]*f[1]-u[1]*f[0]);g>.2&&(l=Math.max(l,$o(c[d])/g))}a=Math.max(a,l)+2.5}else c.length===2?a=a+.5:a=0;o.r=a}for(let o of this.edges)o.trimA=this.nodes[o.a].r,o.trimB=this.nodes[o.b].r}_edge(t,e,n){let i=e.x-t.x,r=e.z-t.z,o=Math.hypot(i,r);if(o<1)return;let a={id:this.edges.length,a:t.id,b:e.id,name:n.name,lanes:n.lanes,oneway:n.oneway,limit:n.limit,median:n.median,kind:n.kind,len:o,dx:i/o,dz:r/o,closed:!1};a.hw=$o(a),this.edges.push(a),t.edges.push(a.id),e.edges.push(a.id)}out(t,e){return t.a===e?[t.dx,t.dz]:[-t.dx,-t.dz]}other(t,e){return t.a===e?t.b:t.a}canLeave(t,e){return!t.closed&&(!t.oneway||t.a===e)}_index(){this.cell=60,this.grid=new Map;let t=this.cell;for(let e of this.edges){let n=this.nodes[e.a],i=this.nodes[e.b],r=e.hw+8,o=Math.floor((Math.min(n.x,i.x)-r)/t),a=Math.floor((Math.max(n.x,i.x)+r)/t),c=Math.floor((Math.min(n.z,i.z)-r)/t),l=Math.floor((Math.max(n.z,i.z)+r)/t);for(let h=o;h<=a;h++)for(let d=c;d<=l;d++){let u=(h+.5)*t,f=(d+.5)*t;if(this._segDist(e,u,f).d>t*.75+r)continue;let g=h+","+d,x=this.grid.get(g);x||this.grid.set(g,x=[]),x.push(e.id)}}}_segDist(t,e,n){let i=this.nodes[t.a],r=(e-i.x)*t.dx+(n-i.z)*t.dz;r=Math.max(0,Math.min(t.len,r));let o=i.x+t.dx*r,a=i.z+t.dz*r,c=(e-i.x)*-t.dz+(n-i.z)*t.dx;return{d:Math.hypot(e-o,n-a),s:r,px:o,pz:a,side:c}}edgesNear(t,e){let n=this.cell,i=Math.floor(t/n),r=Math.floor(e/n);return this.grid.get(i+","+r)||[]}nearest(t,e,n){let i=null,r=this.cell,o=Math.floor(t/r),a=Math.floor(e/r);for(let c=0;c<=3&&!i;c++){for(let l=o-c;l<=o+c;l++)for(let h=a-c;h<=a+c;h++)if(Math.max(Math.abs(l-o),Math.abs(h-a))===c)for(let d of this.grid.get(l+","+h)||[]){let u=this.edges[d];if(n&&!n(u))continue;let f=this._segDist(u,t,e);(!i||f.d<i.d)&&(i=f,i.e=u)}if(i&&c===0)for(let l=o-1;l<=o+1;l++)for(let h=a-1;h<=a+1;h++)for(let d of this.grid.get(l+","+h)||[]){let u=this.edges[d];if(n&&!n(u))continue;let f=this._segDist(u,t,e);f.d<i.d&&(i=f,i.e=u)}}return i}roadClearance(t,e){let n=1e9,i=this.cell,r=Math.floor(t/i),o=Math.floor(e/i);for(let a=r-1;a<=r+1;a++)for(let c=o-1;c<=o+1;c++)for(let l of this.grid.get(a+","+c)||[]){let h=this.edges[l],d=this._segDist(h,t,e);n=Math.min(n,d.d-h.hw)}for(let a of this.nodes)Math.abs(a.x-t)>60||Math.abs(a.z-e)>60||(n=Math.min(n,Math.hypot(a.x-t,a.z-e)-a.r));return n}onRoad(t,e){return this.roadClearance(t,e)<0}lanePos(t,e,n,i){let r=t.a===e,o=this.nodes[e],a=r?t.dx:-t.dx,c=r?t.dz:-t.dz,l;return t.oneway?l=-(t.lanes*3.5)/2+(t.lanes-1-n+.5)*3.5:l=t.median/2+(t.lanes-1-n+.5)*3.5,{x:o.x+a*i-c*l,z:o.z+c*i+a*l,dx:a,dz:c}}limitAt(t,e){let n=this.nearest(t,e);return n&&n.d<n.e.hw+6?n.e.limit:25}_controls(){for(let t of this.nodes){let e=t.edges.map(r=>this.edges[r]);if(t.signal=!1,t.stops=[],e.length<3)continue;let n=e.filter(r=>r.kind==="arterial").length,i=Pn(t.x,t.z)==="downtown";if(n>=2||i&&e.length>=4||n>=1&&i){t.signal=!0;let r=this.out(e[0],t.id);t.groups=e.map(o=>{let a=this.out(o,t.id);return Math.abs(r[0]*a[1]-r[1]*a[0])<.6?0:1}),t.phaseOff=t.id*7.3%32}else{let r=c=>c.lanes*10+c.limit+(c.kind==="arterial"?50:0),o=Math.max(...e.map(r)),a=e.every(c=>r(c)===o);t.stops=e.map(c=>a||r(c)<o?c.id:-1).filter(c=>c>=0)}}}signal(t,e,n){if(!t.signal)return"g";let i=t.groups[t.edges.indexOf(e.id)],r=34,o=(n+t.phaseOff)%r,a=i===0?o:(o+17)%r;return a<13?"g":a<16?"y":"r"}_bhash(t){let n=Math.floor(t.x/64)+","+Math.floor(t.z/64),i=this._bgrid.get(n);i||this._bgrid.set(n,i=[]),i.push(t)}_bnear(t,e){let i=Math.floor(t/64),r=Math.floor(e/64),o=[];for(let a=i-2;a<=i+2;a++)for(let c=r-2;c<=r+2;c++){let l=this._bgrid.get(a+","+c);l&&o.push(...l)}return o}corners(t,e=0){let n=Math.cos(t.rot),i=Math.sin(t.rot),r=t.w/2+e,o=t.d/2+e,a=(c,l)=>[t.x+c*n+l*i,t.z-c*i+l*n];return[a(-r,-o),a(r,-o),a(r,o),a(-r,o)]}_fits(t,e){if(t.x<St.x0+30||t.x>St.x1-30||t.z<St.z0+30||t.z>St.z1-30)return!1;let n=this.corners(t),i=[...n,[t.x,t.z]];for(let r=0;r<4;r++){let o=n[r],a=n[(r+1)%4];i.push([(o[0]+a[0])/2,(o[1]+a[1])/2])}for(let r of i)if(xu(r[0],r[1])||this.roadClearance(r[0],r[1])<e)return!1;for(let r of this._bnear(t.x,t.z))if(Mu(this.corners(t,1.2),this.corners(r,1.2)))return!1;return!0}_make(t,e,n,i,r,o,a,c,l){let h=this.nodes[t.a],d=-t.dz*n,u=t.dx*n,f=t.hw+3.2+o+r/2,g={x:h.x+t.dx*e+d*f,z:h.z+t.dz*e+u*f,w:i,d:r,floors:c,style:a,edge:t.id,side:n,s:e};g.rot=Math.atan2(d,u),g.h=c*(a==="warehouse"||a==="hangar"?1:3.6)+(a==="house"?.6:0),g.front=[-d,-u],g.door={x:g.x-d*(r/2+.9),z:g.z-u*(r/2+.9)};let x=t.hw-1.9;return g.curb={x:h.x+t.dx*e+d*x,z:h.z+t.dz*e+u*x,edge:t.id,s:e},Object.assign(g,l||{}),g}_specials(){this._bgrid=new Map;let t=[{kind:"depot",name:"Ninefold Depot",at:[-860,1350],w:96,d:56,floors:12,style:"warehouse",setback:14},{kind:"lab",name:"Inland Specimen Lab",at:[-300,1330],w:46,d:34,floors:2,style:"office",setback:10},{kind:"hospital",name:"Riverside Mercy Medical Center",at:[500,540],w:84,d:58,floors:7,style:"hospital",setback:10},{kind:"hospital",name:"Canyon Crest Hospital",at:[1140,540],w:76,d:56,floors:6,style:"hospital",setback:10},{kind:"terminal",name:"Riverside Municipal Airport",at:[-700,1500],w:120,d:38,floors:10,style:"hangar",setback:16},{kind:"landmark",name:"Old Mission Hotel",at:[-50,-215],w:74,d:60,floors:4,style:"mission",setback:1},{kind:"landmark",name:"Civic Tower",at:[150,-130],w:38,d:38,floors:14,style:"office",setback:4},{kind:"clinic",name:"Northside Medical Group",at:[300,-880],w:36,d:24,floors:2,style:"clinic",setback:8},{kind:"clinic",name:"Eastside Community Clinic",at:[600,130],w:34,d:24,floors:2,style:"clinic",setback:8},{kind:"clinic",name:"University Urgent Care",at:[1100,-60],w:34,d:24,floors:2,style:"clinic",setback:10},{kind:"clinic",name:"Arlington Health Center",at:[-1100,1220],w:38,d:26,floors:2,style:"clinic",setback:10},{kind:"clinic",name:"Wood Streets Family Clinic",at:[-650,480],w:32,d:22,floors:2,style:"clinic",setback:8},{kind:"clinic",name:"Canyon Springs Medical",at:[1340,-220],w:36,d:26,floors:2,style:"clinic",setback:10},{kind:"clinic",name:"Downtown Health Clinic",at:[-150,-420],w:30,d:24,floors:3,style:"clinic",setback:1},{kind:"clinic",name:"Victoria Pediatrics",at:[200,900],w:32,d:22,floors:2,style:"clinic",setback:8}];for(let e of t){let n=this.nearest(e.at[0],e.at[1],c=>c.len>e.w+30),i=n.e,r=n.side>=0?1:-1,o=Math.max(i.trimA+e.w/2+4,Math.min(i.len-i.trimB-e.w/2-4,n.s)),a=null;for(let c=1;c>.55&&!a;c-=.08)for(let l of[0,-15,15,-30,30,-50,50]){let h=this._make(i,o+l,r,e.w*c,e.d*c,e.setback,e.style,e.floors,{kind:e.kind,name:e.name,special:!0});if(!(h.s-h.w/2<i.trimA+2||h.s+h.w/2>i.len-i.trimB-2)&&this._fits(h,3.2)){a=h;break}}if(!a){console.warn("special did not fit",e.name);continue}this.buildings.push(a),this._bhash(a)}}_fill(){let t=ee(this.seed*7+1);for(let e of this.edges)for(let n of[1,-1]){let i=e.trimA+3+t()*6;for(;i<e.len-e.trimB-6;){let r=this.nodes[e.a],o=-e.dz*n,a=e.dx*n,c=r.x+e.dx*i+o*(e.hw+18),l=r.z+e.dz*i+a*(e.hw+18),h=Pn(c,l);h==="residential"&&e.kind==="arterial"&&vu(Math.floor(i/160)+e.id*31,n)<.55&&(h="strip");let d=_u[h];if(!d){i+=20;continue}let u=d.w[0]+t()*(d.w[1]-d.w[0]),f=d.d[0]+t()*(d.d[1]-d.d[0]),g=Math.round(d.f[0]+Math.pow(t(),d.fp||1)*(d.f[1]-d.f[0]));h==="downtown"&&Math.hypot(c-50,l+150)<260&&t()<.35&&(g+=3+Math.floor(t()*5));let x=d.styles[Math.floor(t()*d.styles.length)],m=this._make(e,i+u/2,n,u,f,d.set[0]+t()*(d.set[1]-d.set[0]),x,g,{kind:h});m.s+u/2<e.len-e.trimB-2&&this._fits(m,3.2-.2)?(m.color=ll(x,t),this.buildings.push(m),this._bhash(m),i+=u+d.gap[0]+t()*(d.gap[1]-d.gap[0])):i+=7}}for(let e of this.buildings)e.color||(e.color=ll(e.style,t))}_assign(){let t=ee(this.seed*13+5),e=0;for(let r of this.buildings){r.id=e++;let o=this.edges[r.edge];r.street=o.name;let a=this.nodes[o.a],c=Math.abs(o.dx)>Math.abs(o.dz)?a.x+o.dx*r.s+2e3:a.z+o.dz*r.s+2e3;if(r.number=1e3+Math.round(c/9)*2+(r.side>0?1:0),r.kind==="hospital"||r.kind==="clinic"||r.kind==="lab"||r.kind==="depot"||r.kind==="terminal"){this.places[r.kind].push(r);continue}if(r.kind==="landmark"){this.places.business.push(r);continue}if(r.style==="house"){r.kind="home",r.name=`${r.number} ${r.street}`,this.places.home.push(r);continue}if(r.style==="apt"){r.kind="home",r.name=`${hl[Math.floor(t()*hl.length)]} Apartments`,this.places.home.push(r);continue}}let n=this.buildings.filter(r=>!r.name&&(r.kind==="downtown"||r.kind==="strip"||r.kind==="commercial")&&r.floors<=4),i=[];for(let r of yu)for(let o=0;o<60;o++){let a=n[Math.floor(t()*n.length)];if(!(!a||a.name)&&!i.some(c=>Math.hypot(c.x-a.x,c.z-a.z)<220)){a.name=r,a.kind="restaurant",i.push(a),this.places.restaurant.push(a);break}}for(let r of this.buildings)r.name||(r.style==="warehouse"||r.style==="hangar"?r.name=`${fl[Math.floor(t()*fl.length)]}`:r.style==="campus"?r.name=`${pl[Math.floor(t()*pl.length)]} Hall`:r.name=`${dl[Math.floor(t()*dl.length)]} ${ul[Math.floor(t()*ul.length)]}`,r.kind=r.kind==="campus"?"campus":"business",this.places.business.push(r))}_cameras(){let t=ee(this.seed*3+11);this.speedCams=[],this.lightCams=[];let e=this.edges.filter(i=>i.kind==="arterial"&&i.len-i.trimA-i.trimB>110);for(let i=0;i<18&&e.length;i++){let r=e.splice(Math.floor(t()*e.length),1)[0],o=r.trimA+(r.len-r.trimA-r.trimB)*(.35+t()*.3),a=this.nodes[r.a];this.speedCams.push({edge:r.id,s:o,x:a.x+r.dx*o-r.dz*(r.hw+1.5),z:a.z+r.dz*o+r.dx*(r.hw+1.5),id:i})}let n=this.nodes.filter(i=>i.signal);for(let i=0;i<10&&n.length;i++){let r=n.splice(Math.floor(t()*n.length),1)[0];r.lightCam=!0,this.lightCams.push(r.id)}}locate(t,e){let n=this.nearest(t,e);return n?{e:n.e,s:n.s,d:n.d,side:n.side}:null}route(t,e,n,i,r,o={}){let a=this.locate(t,e);if(!a)return null;let c=this.edges[r.edge],l=Y=>Math.max(10,Y.limit)*Mn,h=this.nodes.length,d=new Float64Array(h).fill(1/0),u=new Int32Array(h).fill(-1),f=new Int32Array(h).fill(-1),g=[],x=(Y,J,gt,F)=>{J<d[Y]&&(d[Y]=J,u[Y]=F,f[Y]=gt,g.push(Y))},m=a.e,p=n*m.dx+i*m.dz,v=null;m.id===c.id&&(r.s-a.s)*Math.sign(p||1)>-5&&(!m.oneway||r.s>=a.s-5)&&(v=Math.abs(r.s-a.s)/l(m)),m.closed||((p>=0||m.oneway)&&(m.oneway,x(m.b,(m.len-a.s)/l(m)+(p<0?18:0),m.id,-2)),m.oneway||x(m.a,a.s/l(m)+(p>=0?18:0),m.id,-2));let _=this.nodes[c.a].x+c.dx*r.s,y=this.nodes[c.a].z+c.dz*r.s,E=Y=>Math.hypot(this.nodes[Y].x-_,this.nodes[Y].z-y)/(45*Mn),w=v!==null?v:1/0,S=-1,P=new Uint8Array(h);for(;g.length;){let Y=0;for(let j=1;j<g.length;j++)d[g[j]]+E(g[j])<d[g[Y]]+E(g[Y])&&(Y=j);let J=g[Y];if(g.splice(Y,1),P[J])continue;if(P[J]=1,d[J]+E(J)>=w)break;if(!c.closed&&(c.a===J||c.b===J)&&this.canLeave(c,J)){let j=d[J]+(c.a===J?r.s:c.len-r.s)/l(c);j<w&&(w=j,S=J)}let gt=this.nodes[J],F=f[J]>=0?this.edges[f[J]]:null;for(let j of gt.edges){let ct=this.edges[j];if(!this.canLeave(ct,J)||F&&ct.id===F.id&&gt.edges.length>1)continue;let At=d[J]+ct.len/l(ct)+(gt.signal?5:gt.stops.length?2.5:.3);if(F){let _t=this.out(F,this.other(F,J)),ut=this.out(ct,J),jt=_t[0]*ut[1]-_t[1]*ut[0];_t[0]*ut[0]+_t[1]*ut[1]<.5&&(At+=jt<0?6:2)}x(this.other(ct,J),At,ct.id,J)}}if(w===1/0)return null;let L=[[t,e]],M=(Y,J,gt)=>this.lanePos(Y,J,0,gt);if(S<0){let Y=r.s>=a.s?m.a:m.b,J=M(m,Y,Y===m.a?r.s:m.len-r.s);return L.push([J.x,J.z]),{pts:L,nodes:[],eta:w,len:Math.abs(r.s-a.s),firstEdge:m.id}}let A=[],O=S;for(;O>=0&&(A.push({n:O,e:f[O],p:u[O]}),O=u[O],O!==-2););A.reverse();let H=A.map(Y=>Y.n),R=0,k=this.nodes[H[0]],N=this.other(m,H[0]),X=N===m.a?a.s:m.len-a.s;{let Y=M(m,N,X);L.push([Y.x,Y.z]);let J=M(m,N,m.len-this.nodes[H[0]].r);L.push([J.x,J.z]),R+=m.len-X}for(let Y=1;Y<H.length;Y++){let J=this.edges[A[Y].e],gt=H[Y-1],F=M(J,gt,this.nodes[gt].r),j=M(J,gt,J.len-this.nodes[H[Y]].r);L.push([F.x,F.z],[j.x,j.z]),R+=J.len}let W=c.a===S?r.s:c.len-r.s,$=M(c,S,Math.min(W,this.nodes[S].r)),Q=M(c,S,W);return L.push([$.x,$.z],[Q.x,Q.z]),R+=W,{pts:L,nodes:H,eta:w,len:R,endEdge:c.id,edgesPath:A.map(Y=>Y.e)}}};function Pn(s,t){return t>1470?"airport":t>=1258&&t<=1462&&s>-1262&&s<420?"industrial":s>-322&&s<422&&t>-562&&t<472?"downtown":s>805&&s<1245&&t>-545&&t<-95?"campus":s>1255&&t<1260&&t>-545?"commercial":"residential"}function xu(s,t){return s<-1320||s>-1160&&s<-615&&t>-1010&&t<-655||Math.hypot(s+990,t+280)<250||s>104&&s<196&&t>-356&&t<-274||s>-118&&s<-82&&t>-185&&t<95?!0:t>1468&&!(s>-800&&s<-560&&t<1560)?t<1700:!1}var Je={x:-990,z:-280,r:250,h:70},ze={x:-880,z:-830,rx:170,rz:95},ar=[{x0:-1160,x1:-615,z0:-1010,z1:-655},{x0:104,x1:196,z0:-356,z1:-274}],fn={x0:-1500,x1:-1350},ml={x0:-1200,x1:-260,z:1620,w:42},_u={downtown:{w:[16,34],d:[20,38],set:[.2,.8],gap:[.5,2],f:[2,6],fp:1.6,styles:["office","brick","mission","office","stucco"]},residential:{w:[11,15],d:[10,14],set:[6,9],gap:[5,9],f:[1,2],fp:3,styles:["house","house","house","house","house","apt"]},strip:{w:[26,48],d:[18,26],set:[12,18],gap:[3,8],f:[1,2],fp:2,styles:["shop","shop","stucco"]},commercial:{w:[30,60],d:[22,34],set:[14,22],gap:[4,10],f:[1,3],fp:2,styles:["shop","office","stucco"]},industrial:{w:[40,80],d:[30,50],set:[10,16],gap:[6,12],f:[9,13],styles:["warehouse"]},campus:{w:[36,64],d:[24,40],set:[12,20],gap:[10,20],f:[3,5],styles:["campus"]},airport:{w:[36,50],d:[28,36],set:[10,14],gap:[10,16],f:[10,13],styles:["hangar"]}};function vu(s,t){let e=s*374761393+t*668265263|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var cl={house:["#f1e4cc","#e9d6b4","#f4efe4","#dcc8a6","#e6d0c0","#cfd9d0","#f0dcc8","#d8c7a5","#e8e0d0","#c9d3db"],apt:["#e8dcc8","#d9c9ae","#cfd3d6","#e6d4bc"],office:["#b8c4cc","#9fb0bc","#c8ccd0","#aeb8b4","#d4d0c4"],brick:["#a5634d","#9a5a46","#b47458","#8e5444"],mission:["#efe2c6","#e8d5b0","#f2e8d4"],stucco:["#e9d9bc","#dfc7a2","#efe4d0","#d7c3a8","#e5cfb6"],shop:["#e4d6c0","#d0c4b4","#e8e0cc","#c8c0b0","#ded2bc"],warehouse:["#c9cbc8","#bfc3c4","#d2d0c8","#b8bcbc"],campus:["#b06a50","#a86448","#c07a5a"],hangar:["#cfd3d6","#c4c8cc"],clinic:["#eef1f2","#e6eef0"],hospital:["#eef2f4"]};function ll(s,t){let e=cl[s]||cl.stucco;return e[Math.floor(t()*e.length)]}var yu=["Taqueria Las Palmas","Mission Noodle House","Citrus Grove Diner","Orange Street Pizza","Pho Rubidoux","Big Nine Burgers","Navel Orange Cafe","Raincross Coffee","Magnolia Thai Kitchen","Arlington BBQ Pit","Canyon Springs Sushi","Victoria Bakery","Golden Fork Curry","Desert Rose Falafel"],hl=["Palm Court","Citrus Gardens","Mission Terrace","Orangewood","Sunset Villas","Arroyo Vista","Rubidoux View"],dl=["Citrus","Raincross","Inland","Mission","Arroyo","Sunrise","Pacific","Magnolia","Golden State","Redwood","Canyon","Victoria","Navel","Jurupa","Nine Palms"],ul=["Dental","Print Shop","Insurance","Bookstore","Law Office","Hardware","Florist","Pet Supply","Bike Shop","Pharmacy","Architects","Tax Service","Music","Optometry","Real Estate","Barber","Tailor","Bakery Supply","Studio","Accounting"],fl=["Inland Freight","Pacific Cold Storage","Arroyo Parts Supply","Citrus Packing Co.","Raincross Logistics","Golden State Plastics","Western Tool & Die","Airport Air Cargo"],pl=["Hinderaker","Watkins","Olmsted","Sproul","Pierce","Bourns","Webber","Statistics","Spieth","Science"];function Mu(s,t){for(let e of[s,t])for(let n=0;n<4;n++){let i=e[n],r=e[(n+1)%4],o=-(r[1]-i[1]),a=r[0]-i[0],c=1/0,l=-1/0,h=1/0,d=-1/0;for(let u of s){let f=u[0]*o+u[1]*a;c=Math.min(c,f),l=Math.max(l,f)}for(let u of t){let f=u[0]*o+u[1]*a;h=Math.min(h,f),d=Math.max(d,f)}if(l<h||d<c)return!1}return!0}function cr(s,t,e,n){let i=Math.cos(s.rot),r=Math.sin(s.rot),o=t-s.x,a=e-s.z,c=o*i-a*r,l=o*r+a*i,h=s.w/2,d=s.d/2,u=Math.max(-h,Math.min(h,c)),f=Math.max(-d,Math.min(d,l)),g=c-u,x=l-f,m=Math.hypot(g,x);if(m>=n)return null;if(m<1e-6){let p=h-Math.abs(c),v=d-Math.abs(l);p<v?(g=Math.sign(c)||1,x=0,m=-p):(g=0,x=Math.sign(l)||1,m=-v);let _=g*i+x*r,y=-g*r+x*i;return{nx:_,nz:y,depth:n-m}}return g/=m,x/=m,{nx:g*i+x*r,nz:-g*r+x*i,depth:n-m}}var bu=0,gl=1,Su=2;var qh=1,Tc=2,Wn=3,hi=0,qe=1,Pe=2,oi=0,ds=1,zr=2,xl=3,_l=4,wu=5,Ri=100,Eu=101,Tu=102,vl=103,yl=104,Au=200,Ru=201,Cu=202,Pu=203,Da=204,Na=205,Iu=206,Lu=207,Du=208,Nu=209,Uu=210,zu=211,Ou=212,Fu=213,ku=214,Bu=0,Hu=1,Gu=2,Or=3,Vu=4,Wu=5,Xu=6,qu=7,$h=0,$u=1,Yu=2,ai=0,Zu=1,Ju=2,Ku=3,Ac=4,ju=5,Qu=6,tf=7;var Yh=300,ps=301,ms=302,Ua=303,za=304,bo=306,Di=1e3,En=1001,Oa=1002,Oe=1003,Ml=1004;var Es=1005;var tn=1006,Zo=1007;var qn=1008;var ci=1009,ef=1010,nf=1011,Rc=1012,Zh=1013,ri=1014,Ln=1015,Fs=1016,Jh=1017,Kh=1018,Ii=1020,sf=1021,Tn=1023,rf=1024,of=1025,Li=1026,gs=1027,jh=1028,Qh=1029,af=1030,td=1031,ed=1033,Jo=33776,Ko=33777,jo=33778,Qo=33779,bl=35840,Sl=35841,wl=35842,El=35843,nd=36196,Tl=37492,Al=37496,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,zl=37816,Ol=37817,Fl=37818,kl=37819,Bl=37820,Hl=37821,ta=36492,Gl=36494,Vl=36495,cf=36283,Wl=36284,Xl=36285,ql=36286;var Fr=2300,kr=2301,ea=2302,$l=2400,Yl=2401,Zl=2402;var lf=3200,hf=3201,id=0,df=1,si="",ye="srgb",pi="srgb-linear",Cc="display-p3",So="display-p3-linear",Br="linear",de="srgb",Hr="rec709",Gr="p3";var Gi=7680;var Jl=519,uf=512,ff=513,pf=514,sd=515,mf=516,gf=517,xf=518,_f=519,Fa=35044,rd=35048;var Kl="300 es",ka=1035,$n=2e3,Vr=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var na=Math.PI/180,Wr=180/Math.PI;function li(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Fe(s,t,e){return Math.max(t,Math.min(e,s))}function vf(s,t){return(s%t+t)%t}function ia(s,t,e){return(1-e)*s+e*t}function jl(s){return(s&s-1)===0&&s!==0}function Ba(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var ot=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class s{constructor(t,e,n,i,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],v=i[1],_=i[4],y=i[7],E=i[2],w=i[5],S=i[8];return r[0]=o*x+a*v+c*E,r[3]=o*m+a*_+c*w,r[6]=o*p+a*y+c*S,r[1]=l*x+h*v+d*E,r[4]=l*m+h*_+d*w,r[7]=l*p+h*y+d*S,r[2]=u*x+f*v+g*E,r[5]=u*m+f*_+g*w,r[8]=u*p+f*y+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sa=new Dt;function od(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Xr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yf(){let s=Xr("canvas");return s.style.display="block",s}var Ql={};function ad(s){s in Ql||(Ql[s]=!0,console.warn(s))}var th=new Dt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),eh=new Dt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),lr={[pi]:{transfer:Br,primaries:Hr,toReference:s=>s,fromReference:s=>s},[ye]:{transfer:de,primaries:Hr,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[So]:{transfer:Br,primaries:Gr,toReference:s=>s.applyMatrix3(eh),fromReference:s=>s.applyMatrix3(th)},[Cc]:{transfer:de,primaries:Gr,toReference:s=>s.convertSRGBToLinear().applyMatrix3(eh),fromReference:s=>s.applyMatrix3(th).convertLinearToSRGB()}},Mf=new Set([pi,So]),oe={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Mf.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;let n=lr[t].toReference,i=lr[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return lr[s].primaries},getTransfer:function(s){return s===si?Br:lr[s].transfer}};function us(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ra(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vi,qr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=Xr("canvas")),Vi.width=t.width,Vi.height=t.height;let n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=us(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(us(e[n]/255)*255):e[n]=us(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bf=0,$r=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=li(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(oa(i[o].image)):r.push(oa(i[o]))}else r=oa(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function oa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?qr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sf=0,nn=class s extends di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=En,i=En,r=tn,o=qn,a=Tn,c=ci,l=s.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=li(),this.name="",this.source=new $r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case En:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case En:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Yh;nn.DEFAULT_ANISOTROPY=1;var Ie=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(f+1)/2,E=(p+1)/2,w=(h+u)/4,S=(d+x)/4,P=(g+m)/4;return _>y&&_>E?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=w/n,r=S/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=P/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=S/r,i=P/r),this.set(n,i,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new nn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new $r(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Ha{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Yr=class extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ga=class extends nn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Le=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==u||l!==f||h!==g){let m=1-a,p=c*u+l*f+h*g+d*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let E=Math.sqrt(_),w=Math.atan2(E,p*v);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let y=a*v;if(c=c*m+u*y,l=l*m+f*y,h=h*m+g*y,d=d*m+x*y,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new I,nh=new Le,Zn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bn):bn.fromBufferAttribute(r,o),bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),hr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hr.copy(n.boundingBox)),hr.applyMatrix4(t.matrixWorld),this.union(hr)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),dr.subVectors(this.max,Ts),Wi.subVectors(t.a,Ts),Xi.subVectors(t.b,Ts),qi.subVectors(t.c,Ts),jn.subVectors(Xi,Wi),Qn.subVectors(qi,Xi),Mi.subVectors(Wi,qi);let e=[0,-jn.z,jn.y,0,-Qn.z,Qn.y,0,-Mi.z,Mi.y,jn.z,0,-jn.x,Qn.z,0,-Qn.x,Mi.z,0,-Mi.x,-jn.y,jn.x,0,-Qn.y,Qn.x,0,-Mi.y,Mi.x,0];return!ca(e,Wi,Xi,qi,dr)||(e=[1,0,0,0,1,0,0,0,1],!ca(e,Wi,Xi,qi,dr))?!1:(ur.crossVectors(jn,Qn),e=[ur.x,ur.y,ur.z],ca(e,Wi,Xi,qi,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new I,new I,new I,new I,new I,new I,new I,new I],bn=new I,hr=new Zn,Wi=new I,Xi=new I,qi=new I,jn=new I,Qn=new I,Mi=new I,Ts=new I,dr=new I,ur=new I,bi=new I;function ca(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){bi.fromArray(s,r);let a=i.x*Math.abs(bi.x)+i.y*Math.abs(bi.y)+i.z*Math.abs(bi.z),c=t.dot(bi),l=e.dot(bi),h=n.dot(bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wf=new Zn,As=new I,la=new I,Ni=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(la)),this.expandByPoint(As.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new I,ha=new I,fr=new I,ti=new I,da=new I,pr=new I,ua=new I,Va=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ha.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),ti.copy(this.origin).sub(ha);let r=t.distanceTo(e)*.5,o=-this.direction.dot(fr),a=ti.dot(this.direction),c=-ti.dot(fr),l=ti.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ha).addScaledVector(fr,u),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){da.subVectors(e,t),pr.subVectors(n,t),ua.crossVectors(da,pr);let o=this.direction.dot(ua),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ti.subVectors(this.origin,t);let c=a*this.direction.dot(pr.crossVectors(ti,pr));if(c<0)return null;let l=a*this.direction.dot(da.cross(ti));if(l<0||c+l>o)return null;let h=-a*ti.dot(ua);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yt=class s{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,g,x,m)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,f=c*d,g=l*h,x=l*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*c,f=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ef,t,Tf)}lookAt(t,e,n){let i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),ei.crossVectors(n,on),ei.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ei.crossVectors(n,on)),ei.normalize(),mr.crossVectors(on,ei),i[0]=ei.x,i[4]=mr.x,i[8]=on.x,i[1]=ei.y,i[5]=mr.y,i[9]=on.y,i[2]=ei.z,i[6]=mr.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],E=n[15],w=i[0],S=i[4],P=i[8],L=i[12],M=i[1],A=i[5],O=i[9],H=i[13],R=i[2],k=i[6],N=i[10],X=i[14],W=i[3],$=i[7],Q=i[11],Y=i[15];return r[0]=o*w+a*M+c*R+l*W,r[4]=o*S+a*A+c*k+l*$,r[8]=o*P+a*O+c*N+l*Q,r[12]=o*L+a*H+c*X+l*Y,r[1]=h*w+d*M+u*R+f*W,r[5]=h*S+d*A+u*k+f*$,r[9]=h*P+d*O+u*N+f*Q,r[13]=h*L+d*H+u*X+f*Y,r[2]=g*w+x*M+m*R+p*W,r[6]=g*S+x*A+m*k+p*$,r[10]=g*P+x*O+m*N+p*Q,r[14]=g*L+x*H+m*X+p*Y,r[3]=v*w+_*M+y*R+E*W,r[7]=v*S+_*A+y*k+E*$,r[11]=v*P+_*O+y*N+E*Q,r[15]=v*L+_*H+y*X+E*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+x*(+e*c*f-e*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=d*m*l-x*u*l+x*c*f-a*m*f-d*c*p+a*u*p,_=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,y=h*x*l-g*d*l+g*a*f-o*x*f-h*a*p+o*d*p,E=g*d*c-h*x*c-g*a*u+o*x*u+h*a*m-o*d*m,w=e*v+n*_+i*y+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=v*S,t[1]=(x*u*r-d*m*r-x*i*f+n*m*f+d*i*p-n*u*p)*S,t[2]=(a*m*r-x*c*r+x*i*l-n*m*l-a*i*p+n*c*p)*S,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*S,t[4]=_*S,t[5]=(h*m*r-g*u*r+g*i*f-e*m*f-h*i*p+e*u*p)*S,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*S,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*f+e*c*f)*S,t[8]=y*S,t[9]=(g*d*r-h*x*r-g*n*f+e*x*f+h*n*p-e*d*p)*S,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*S,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*S,t[12]=E*S,t[13]=(h*x*i-g*d*i+g*n*u-e*x*u-h*n*m+e*d*m)*S,t[14]=(g*a*i-o*x*i-g*n*c+e*x*c+o*n*m-e*a*m)*S,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,x=o*h,m=o*d,p=a*d,v=c*l,_=c*h,y=c*d,E=n.x,w=n.y,S=n.z;return i[0]=(1-(x+p))*E,i[1]=(f+y)*E,i[2]=(g-_)*E,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(u+p))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(g+_)*S,i[9]=(m-v)*S,i[10]=(1-(u+x))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=$i.set(i[0],i[1],i[2]).length(),o=$i.set(i[4],i[5],i[6]).length(),a=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Sn.copy(this);let l=1/r,h=1/o,d=1/a;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=$n){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),f,g;if(a===$n)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Vr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=$n){let c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),u=(e+t)*l,f=(n+i)*h,g,x;if(a===$n)g=(o+r)*d,x=-2*d;else if(a===Vr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$i=new I,Sn=new Yt,Ef=new I(0,0,0),Tf=new I(1,1,1),ei=new I,mr=new I,on=new I,ih=new Yt,sh=new Le,mn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ih.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ih,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Af=0,rh=new I,Yi=new Le,Hn=new Yt,gr=new I,Rs=new I,Rf=new I,Cf=new Le,oh=new I(1,0,0),ah=new I(0,1,0),ch=new I(0,0,1),Pf={type:"added"},If={type:"removed"},fa={type:"childadded",child:null},pa={type:"childremoved",child:null},De=class s extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new mn,n=new Le,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Dt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(ah,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return rh.copy(t).applyQuaternion(this.quaternion),this.position.add(rh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(ah,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Rs,gr,this.up):Hn.lookAt(gr,Rs,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Pf),fa.child=t,this.dispatchEvent(fa),fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(If),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,Rf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,Cf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};De.DEFAULT_UP=new I(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new I,Gn=new I,ma=new I,Vn=new I,Zi=new I,Ji=new I,lh=new I,ga=new I,xa=new I,_a=new I,Pi=class s{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){wn.subVectors(i,e),Gn.subVectors(n,e),ma.subVectors(t,e);let o=wn.dot(wn),a=wn.dot(Gn),c=wn.dot(ma),l=Gn.dot(Gn),h=Gn.dot(ma),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(o,Vn.y),c.addScaledVector(a,Vn.z),c)}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Gn.subVectors(t,e),wn.cross(Gn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),wn.cross(Gn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Zi.subVectors(i,n),Ji.subVectors(r,n),ga.subVectors(t,n);let c=Zi.dot(ga),l=Ji.dot(ga);if(c<=0&&l<=0)return e.copy(n);xa.subVectors(t,i);let h=Zi.dot(xa),d=Ji.dot(xa);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Zi,o);_a.subVectors(t,r);let f=Zi.dot(_a),g=Ji.dot(_a);if(g>=0&&f<=g)return e.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Ji,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return lh.subVectors(r,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(lh,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(Zi,o).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ni={h:0,s:0,l:0},xr={h:0,s:0,l:0};function va(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=vf(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=va(o,r,t+1/3),this.g=va(o,r,t),this.b=va(o,r,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ye){let n=cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=us(t.r),this.g=us(t.g),this.b=us(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ye){return oe.fromWorkingColorSpace(We.copy(this),t),Math.round(Fe(We.r*255,0,255))*65536+Math.round(Fe(We.g*255,0,255))*256+Math.round(Fe(We.b*255,0,255))}getHexString(t=ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(We.copy(this),e);let n=We.r,i=We.g,r=We.b,o=Math.max(n,i,r),a=Math.min(n,i,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=ye){oe.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,i=We.b;return t!==ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ni),this.setHSL(ni.h+t,ni.s+e,ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ni),t.getHSL(xr);let n=ia(ni.h,xr.h,e),i=ia(ni.s,xr.s,e),r=ia(ni.l,xr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new mt;mt.NAMES=cd;var Lf=0,ui=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=li(),this.name="",this.type="Material",this.blending=ds,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Na,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Da&&(n.blendSrc=this.blendSrc),this.blendDst!==Na&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ke=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new I,_r=new ot,en=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ad("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fa&&(t.usage=this.usage),t}};var Jr=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},Df=0,pn=new Yt,ya=new De,Ki=new I,an=new Zn,Cs=new Zn,Ce=new I,we=class s extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?Kr:Jr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Wt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Cs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(an.min,Cs.min),an.expandByPoint(Ce),Ce.addVectors(an.max,Cs.max),an.expandByPoint(Ce)):(an.expandByPoint(Cs.min),an.expandByPoint(Cs.max))}an.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(Ki.fromBufferAttribute(t,l),Ce.add(Ki)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new I,c[P]=new I;let l=new I,h=new I,d=new I,u=new ot,f=new ot,g=new ot,x=new I,m=new I;function p(P,L,M){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,M),h.sub(l),d.sub(l),f.sub(u),g.sub(u);let A=1/(f.x*g.y-g.x*f.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(A),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(A),a[P].add(x),a[L].add(x),a[M].add(x),c[P].add(m),c[L].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,L=v.length;P<L;++P){let M=v[P],A=M.start,O=M.count;for(let H=A,R=A+O;H<R;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new I,y=new I,E=new I,w=new I;function S(P){E.fromBufferAttribute(i,P),w.copy(E);let L=a[P];_.copy(L),_.sub(E.multiplyScalar(E.dot(L))).normalize(),y.crossVectors(w,L);let A=y.dot(c[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,A)}for(let P=0,L=v.length;P<L;++P){let M=v[P],A=M.start,O=M.count;for(let H=A,R=A+O;H<R;H+=3)S(t.getX(H+0)),S(t.getX(H+1)),S(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new en(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hh=new Yt,Si=new Va,vr=new Ni,dh=new I,ji=new I,Qi=new I,ts=new I,Ma=new I,yr=new I,Mr=new ot,br=new ot,Sr=new ot,uh=new I,fh=new I,ph=new I,wr=new I,Er=new I,ft=class extends De{constructor(t=new we,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(r&&a){yr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(Ma.fromBufferAttribute(d,t),o?yr.addScaledVector(Ma,h):yr.addScaledVector(Ma.sub(e),h))}e.add(yr)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),Si.copy(t.ray).recast(t.near),!(vr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(vr,dh)===null||Si.origin.distanceToSquared(dh)>(t.far-t.near)**2))&&(hh.copy(r).invert(),Si.copy(t.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Si)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=_;y<E;y+=3){let w=a.getX(y),S=a.getX(y+1),P=a.getX(y+2);i=Tr(this,p,t,n,l,h,d,w,S,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);i=Tr(this,o,t,n,l,h,d,v,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,E=_;y<E;y+=3){let w=y,S=y+1,P=y+2;i=Tr(this,p,t,n,l,h,d,w,S,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;i=Tr(this,o,t,n,l,h,d,v,_,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Nf(s,t,e,n,i,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===hi,a),c===null)return null;Er.copy(a),Er.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Er);return l<e.near||l>e.far?null:{distance:l,point:Er.clone(),object:s}}function Tr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,ji),s.getVertexPosition(c,Qi),s.getVertexPosition(l,ts);let h=Nf(s,t,e,n,ji,Qi,ts,wr);if(h){i&&(Mr.fromBufferAttribute(i,a),br.fromBufferAttribute(i,c),Sr.fromBufferAttribute(i,l),h.uv=Pi.getInterpolation(wr,ji,Qi,ts,Mr,br,Sr,new ot)),r&&(Mr.fromBufferAttribute(r,a),br.fromBufferAttribute(r,c),Sr.fromBufferAttribute(r,l),h.uv1=Pi.getInterpolation(wr,ji,Qi,ts,Mr,br,Sr,new ot)),o&&(uh.fromBufferAttribute(o,a),fh.fromBufferAttribute(o,c),ph.fromBufferAttribute(o,l),h.normal=Pi.getInterpolation(wr,ji,Qi,ts,uh,fh,ph,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new I,materialIndex:0};Pi.getNormal(ji,Qi,ts,d.normal),h.face=d}return h}var ne=class s extends we{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2));function g(x,m,p,v,_,y,E,w,S,P,L){let M=y/S,A=E/P,O=y/2,H=E/2,R=w/2,k=S+1,N=P+1,X=0,W=0,$=new I;for(let Q=0;Q<N;Q++){let Y=Q*A-H;for(let J=0;J<k;J++){let gt=J*M-O;$[x]=gt*v,$[m]=Y*_,$[p]=R,l.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=w>0?1:-1,h.push($.x,$.y,$.z),d.push(J/S),d.push(1-Q/P),X+=1}}for(let Q=0;Q<P;Q++)for(let Y=0;Y<S;Y++){let J=u+Y+k*Q,gt=u+Y+k*(Q+1),F=u+(Y+1)+k*(Q+1),j=u+(Y+1)+k*Q;c.push(J,gt,j),c.push(gt,F,j),W+=6}a.addGroup(f,W,L),f+=W,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){let t={};for(let e=0;e<s.length;e++){let n=xs(s[e]);for(let i in n)t[i]=n[i]}return t}function Uf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function ld(s){return s.getRenderTarget()===null?s.outputColorSpace:oe.workingColorSpace}var zf={clone:xs,merge:je},Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=Ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},jr=class extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=$n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ii=new I,mh=new ot,gh=new ot,Xe=class extends jr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},es=-90,ns=1,Wa=class extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Xe(es,ns,t,e);i.layers=this.layers,this.add(i);let r=new Xe(es,ns,t,e);r.layers=this.layers,this.add(r);let o=new Xe(es,ns,t,e);o.layers=this.layers,this.add(o);let a=new Xe(es,ns,t,e);a.layers=this.layers,this.add(a);let c=new Xe(es,ns,t,e);c.layers=this.layers,this.add(c);let l=new Xe(es,ns,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===$n)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Qr=class extends nn{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xa=class extends Yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ne(5,5,5),r=new gn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:oi});r.uniforms.tEquirect.value=e;let o=new ft(i,r),a=e.minFilter;return e.minFilter===qn&&(e.minFilter=tn),new Wa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ba=new I,kf=new I,Bf=new Dt,Xn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ba.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ba),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bf.getNormalMatrix(t),i=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new Ni,Ar=new I,ks=class{constructor(t=new Xn,e=new Xn,n=new Xn,i=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=$n){let n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],v=i[13],_=i[14],y=i[15];if(n[0].setComponents(c-r,u-l,m-f,y-p).normalize(),n[1].setComponents(c+r,u+l,m+f,y+p).normalize(),n[2].setComponents(c+o,u+h,m+g,y+v).normalize(),n[3].setComponents(c-o,u-h,m-g,y-v).normalize(),n[4].setComponents(c-a,u-d,m-x,y-_).normalize(),e===$n)n[5].setComponents(c+a,u+d,m+x,y+_).normalize();else if(e===Vr)n[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ar.x=i.normal.x>0?t.max.x:t.min.x,Ar.y=i.normal.y>0?t.max.y:t.min.y,Ar.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Hf(s,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let d=l.array,u=l.usage,f=d.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,d,u),l.onUploadCallback();let x;if(d instanceof Float32Array)x=s.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=s.SHORT;else if(d instanceof Uint32Array)x=s.UNSIGNED_INT;else if(d instanceof Int32Array)x=s.INT;else if(d instanceof Int8Array)x=s.BYTE;else if(d instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(s.bindBuffer(d,l),f.count===-1&&g.length===0&&s.bufferSubData(d,0,u),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];e?s.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):s.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):s.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(s.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,i(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Be=class s extends we{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*u-o;for(let _=0;_<l;_++){let y=_*d-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,y=v+l*(p+1),E=v+1+l*(p+1),w=v+1+l*p;f.push(_,y,w),f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,Zf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jf=`#ifdef USE_BATCHING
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
#endif`,Kf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,dp=`#define PI 3.141592653589793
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
} // validated`,up=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",vp=`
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
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Pp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Np=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,Hp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,em=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,im=`#ifdef USE_MORPHNORMALS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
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
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Am=`float getShadowMask() {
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
}`,Rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,Lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Nm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`uniform float scale;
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,o0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,h0=`#define PHONG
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
}`,d0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,p0=`#define TOON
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
}`,m0=`#define TOON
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
}`,g0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,M0=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:Gf,alphahash_pars_fragment:Vf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:qf,alphatest_pars_fragment:$f,aomap_fragment:Yf,aomap_pars_fragment:Zf,batching_pars_vertex:Jf,batching_vertex:Kf,begin_vertex:jf,beginnormal_vertex:Qf,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:op,color_fragment:ap,color_pars_fragment:cp,color_pars_vertex:lp,color_vertex:hp,common:dp,cube_uv_reflection_fragment:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:xp,colorspace_fragment:_p,colorspace_pars_fragment:vp,envmap_fragment:yp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:bp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Up,envmap_vertex:wp,fog_vertex:Ep,fog_pars_vertex:Tp,fog_fragment:Ap,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:Lp,lights_lambert_pars_fragment:Dp,lights_pars_begin:Np,lights_toon_fragment:zp,lights_toon_pars_fragment:Op,lights_phong_fragment:Fp,lights_phong_pars_fragment:kp,lights_physical_fragment:Bp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:qp,logdepthbuf_pars_vertex:$p,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Jp,map_particle_fragment:Kp,map_particle_pars_fragment:jp,metalnessmap_fragment:Qp,metalnessmap_pars_fragment:tm,morphinstance_vertex:em,morphcolor_vertex:nm,morphnormal_vertex:im,morphtarget_pars_vertex:sm,morphtarget_vertex:rm,normal_fragment_begin:om,normal_fragment_maps:am,normal_pars_fragment:cm,normal_pars_vertex:lm,normal_vertex:hm,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:pm,iridescence_pars_fragment:mm,opaque_fragment:gm,packing:xm,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:ym,dithering_pars_fragment:Mm,roughnessmap_fragment:bm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:wm,shadowmap_pars_vertex:Em,shadowmap_vertex:Tm,shadowmask_pars_fragment:Am,skinbase_vertex:Rm,skinning_pars_vertex:Cm,skinning_vertex:Pm,skinnormal_vertex:Im,specularmap_fragment:Lm,specularmap_pars_fragment:Dm,tonemapping_fragment:Nm,tonemapping_pars_fragment:Um,transmission_fragment:zm,transmission_pars_fragment:Om,uv_pars_fragment:Fm,uv_pars_vertex:km,uv_vertex:Bm,worldpos_vertex:Hm,background_vert:Gm,background_frag:Vm,backgroundCube_vert:Wm,backgroundCube_frag:Xm,cube_vert:qm,cube_frag:$m,depth_vert:Ym,depth_frag:Zm,distanceRGBA_vert:Jm,distanceRGBA_frag:Km,equirect_vert:jm,equirect_frag:Qm,linedashed_vert:t0,linedashed_frag:e0,meshbasic_vert:n0,meshbasic_frag:i0,meshlambert_vert:s0,meshlambert_frag:r0,meshmatcap_vert:o0,meshmatcap_frag:a0,meshnormal_vert:c0,meshnormal_frag:l0,meshphong_vert:h0,meshphong_frag:d0,meshphysical_vert:u0,meshphysical_frag:f0,meshtoon_vert:p0,meshtoon_frag:m0,points_vert:g0,points_frag:x0,shadow_vert:_0,shadow_frag:v0,sprite_vert:y0,sprite_frag:M0},st={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},In={basic:{uniforms:je([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:je([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new mt(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:je([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:je([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:je([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new mt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:je([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:je([st.points,st.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:je([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:je([st.common,st.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:je([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:je([st.sprite,st.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:je([st.common,st.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:je([st.lights,st.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};In.physical={uniforms:je([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var Rr={r:0,b:0,g:0},Ei=new mn,b0=new Yt;function S0(s,t,e,n,i,r,o){let a=new mt(0),c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(m,p){let v=!1,_=p.isScene===!0?p.background:null;_&&_.isTexture&&(_=(p.backgroundBlurriness>0?e:t).get(_)),_===null?x(a,c):_&&_.isColor&&(x(_,1),v=!0);let y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,o):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),_&&(_.isCubeTexture||_.mapping===bo)?(h===void 0&&(h=new ft(new ne(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:xs(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ei.copy(p.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(Ei)),h.material.toneMapped=oe.getTransfer(_.colorSpace)!==de,(d!==_||u!==_.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ft(new Be(2,2),new gn({name:"BackgroundMaterial",uniforms:xs(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=oe.getTransfer(_.colorSpace)!==de,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,f=s.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function x(m,p){m.getRGB(Rr,ld(s)),n.buffers.color.setClear(Rr.r,Rr.g,Rr.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),c=p,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,x(a,c)},render:g}}function w0(s,t,e,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=m(null),l=c,h=!1;function d(R,k,N,X,W){let $=!1;if(o){let Q=x(X,N,k);l!==Q&&(l=Q,f(l.object)),$=p(R,X,N,W),$&&v(R,X,N,W)}else{let Q=k.wireframe===!0;(l.geometry!==X.id||l.program!==N.id||l.wireframe!==Q)&&(l.geometry=X.id,l.program=N.id,l.wireframe=Q,$=!0)}W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),($||h)&&(h=!1,P(R,k,N,X),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function u(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(R){return n.isWebGL2?s.bindVertexArray(R):r.bindVertexArrayOES(R)}function g(R){return n.isWebGL2?s.deleteVertexArray(R):r.deleteVertexArrayOES(R)}function x(R,k,N){let X=N.wireframe===!0,W=a[R.id];W===void 0&&(W={},a[R.id]=W);let $=W[k.id];$===void 0&&($={},W[k.id]=$);let Q=$[X];return Q===void 0&&(Q=m(u()),$[X]=Q),Q}function m(R){let k=[],N=[],X=[];for(let W=0;W<i;W++)k[W]=0,N[W]=0,X[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:X,object:R,attributes:{},index:null}}function p(R,k,N,X){let W=l.attributes,$=k.attributes,Q=0,Y=N.getAttributes();for(let J in Y)if(Y[J].location>=0){let F=W[J],j=$[J];if(j===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(j=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(j=R.instanceColor)),F===void 0||F.attribute!==j||j&&F.data!==j.data)return!0;Q++}return l.attributesNum!==Q||l.index!==X}function v(R,k,N,X){let W={},$=k.attributes,Q=0,Y=N.getAttributes();for(let J in Y)if(Y[J].location>=0){let F=$[J];F===void 0&&(J==="instanceMatrix"&&R.instanceMatrix&&(F=R.instanceMatrix),J==="instanceColor"&&R.instanceColor&&(F=R.instanceColor));let j={};j.attribute=F,F&&F.data&&(j.data=F.data),W[J]=j,Q++}l.attributes=W,l.attributesNum=Q,l.index=X}function _(){let R=l.newAttributes;for(let k=0,N=R.length;k<N;k++)R[k]=0}function y(R){E(R,0)}function E(R,k){let N=l.newAttributes,X=l.enabledAttributes,W=l.attributeDivisors;N[R]=1,X[R]===0&&(s.enableVertexAttribArray(R),X[R]=1),W[R]!==k&&((n.isWebGL2?s:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](R,k),W[R]=k)}function w(){let R=l.newAttributes,k=l.enabledAttributes;for(let N=0,X=k.length;N<X;N++)k[N]!==R[N]&&(s.disableVertexAttribArray(N),k[N]=0)}function S(R,k,N,X,W,$,Q){Q===!0?s.vertexAttribIPointer(R,k,N,W,$):s.vertexAttribPointer(R,k,N,X,W,$)}function P(R,k,N,X){if(n.isWebGL2===!1&&(R.isInstancedMesh||X.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;_();let W=X.attributes,$=N.getAttributes(),Q=k.defaultAttributeValues;for(let Y in $){let J=$[Y];if(J.location>=0){let gt=W[Y];if(gt===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(gt=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(gt=R.instanceColor)),gt!==void 0){let F=gt.normalized,j=gt.itemSize,ct=e.get(gt);if(ct===void 0)continue;let At=ct.buffer,_t=ct.type,ut=ct.bytesPerElement,jt=n.isWebGL2===!0&&(_t===s.INT||_t===s.UNSIGNED_INT||gt.gpuType===Zh);if(gt.isInterleavedBufferAttribute){let Pt=gt.data,z=Pt.stride,Ne=gt.offset;if(Pt.isInstancedInterleavedBuffer){for(let wt=0;wt<J.locationSize;wt++)E(J.location+wt,Pt.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let wt=0;wt<J.locationSize;wt++)y(J.location+wt);s.bindBuffer(s.ARRAY_BUFFER,At);for(let wt=0;wt<J.locationSize;wt++)S(J.location+wt,j/J.locationSize,_t,F,z*ut,(Ne+j/J.locationSize*wt)*ut,jt)}else{if(gt.isInstancedBufferAttribute){for(let Pt=0;Pt<J.locationSize;Pt++)E(J.location+Pt,gt.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<J.locationSize;Pt++)y(J.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,At);for(let Pt=0;Pt<J.locationSize;Pt++)S(J.location+Pt,j/J.locationSize,_t,F,j*ut,j/J.locationSize*Pt*ut,jt)}}else if(Q!==void 0){let F=Q[Y];if(F!==void 0)switch(F.length){case 2:s.vertexAttrib2fv(J.location,F);break;case 3:s.vertexAttrib3fv(J.location,F);break;case 4:s.vertexAttrib4fv(J.location,F);break;default:s.vertexAttrib1fv(J.location,F)}}}}w()}function L(){O();for(let R in a){let k=a[R];for(let N in k){let X=k[N];for(let W in X)g(X[W].object),delete X[W];delete k[N]}delete a[R]}}function M(R){if(a[R.id]===void 0)return;let k=a[R.id];for(let N in k){let X=k[N];for(let W in X)g(X[W].object),delete X[W];delete k[N]}delete a[R.id]}function A(R){for(let k in a){let N=a[k];if(N[R.id]===void 0)continue;let X=N[R.id];for(let W in X)g(X[W].object),delete X[W];delete N[R.id]}}function O(){H(),h=!0,l!==c&&(l=c,f(l.object))}function H(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:O,resetDefaultState:H,dispose:L,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:y,disableUnusedAttributes:w}}function E0(s,t,e,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,d){s.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,u){if(u===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),e.update(d,r,u)}function l(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x];e.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function T0(s,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=u>0,y=o||t.has("OES_texture_float"),E=_&&y,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:v,vertexTextures:_,floatFragmentTextures:y,floatVertexTextures:E,maxSamples:w}}function A0(s){let t=this,e=null,n=0,i=!1,r=!1,o=new Xn,a=new Dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,_=v*4,y=p.clippingState||null;c.value=y,y=h(g,u,_,f);for(let E=0;E!==_;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,v=u.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==x;++_,y+=4)o.copy(d[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function R0(s){let t=new WeakMap;function e(o,a){return a===Ua?o.mapping=ps:a===za&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ua||a===za)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Xa(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var to=class extends jr{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ls=4,xh=[.125,.215,.35,.446,.526,.582],Ci=20,Sa=new to,_h=new mt,wa=null,Ea=0,Ta=0,Ai=(1+Math.sqrt(5))/2,is=1/Ai,vh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Ai,is),new I(0,Ai,-is),new I(is,0,Ai),new I(-is,0,Ai),new I(Ai,is,0),new I(-Ai,is,0)],eo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){wa=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wa,Ea,Ta),t.scissorTest=!1,Cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wa=this._renderer.getRenderTarget(),Ea=this._renderer.getActiveCubeFace(),Ta=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Fs,format:Tn,colorSpace:pi,depthBuffer:!1},i=yh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C0(r)),this._blurMaterial=P0(r,t,e)}return i}_compileMaterial(t){let e=new ft(this._lodPlanes[0],t);this._renderer.compile(e,Sa)}_sceneToCubeUV(t,e,n,i){let a=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(_h),h.toneMapping=ai,h.autoClear=!1;let f=new ke({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new ft(new ne,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(_h),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let _=this._cubeSize;Cr(i,v*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ps||t.mapping===ms;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Cr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Sa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=vh[(i-1)%vh.length];this._blur(t,i-1,i,r,o)}e.autoClear=n}_blur(t,e,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ft(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ci-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let p=[],v=0;for(let S=0;S<Ci;++S){let P=S/x,L=Math.exp(-P*P/2);p.push(L),S===0?v+=L:S<m&&(v+=2*L)}for(let S=0;S<p.length;S++)p[S]=p[S]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let y=this._sizeLods[i],E=3*y*(i>_-ls?i-_+ls:0),w=4*(this._cubeSize-y);Cr(e,E,w,3*y,2*y),c.setRenderTarget(e),c.render(d,Sa)}};function C0(s){let t=[],e=[],n=[],i=s,r=s-ls+1+xh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ls?c=xh[o-s+ls-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let w=0;w<f;w++){let S=w%3*2/3-1,P=w>2?0:-1,L=[S,P,0,S+2/3,P,0,S+2/3,P+1,0,S,P,0,S+2/3,P+1,0,S,P+1,0];v.set(L,x*g*w),_.set(u,m*g*w);let M=[w,w,w,w,w,w];y.set(M,p*g*w)}let E=new we;E.setAttribute("position",new en(v,x)),E.setAttribute("uv",new en(_,m)),E.setAttribute("faceIndex",new en(y,p)),t.push(E),i>ls&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yh(s,t,e){let n=new Yn(s,t,e);return n.texture.mapping=bo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function P0(s,t,e){let n=new Float32Array(Ci),i=new I(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Mh(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function bh(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function I0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ua||c===za,h=c===ps||c===ms;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new eo(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&i(d)){e===null&&(e=new eo(s));let u=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,u),a.addEventListener("dispose",r),u.texture}else return null}}}return a}function i(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function L0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function D0(s,t,e,n){let i={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",o),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],s.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],s.ARRAY_BUFFER)}}function l(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let v=f.array;x=f.version;for(let _=0,y=v.length;_<y;_+=3){let E=v[_+0],w=v[_+1],S=v[_+2];u.push(E,w,w,S,S,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let E=_+0,w=_+1,S=_+2;u.push(E,w,w,S,S,E)}}else return;let m=new(od(u)?Kr:Jr)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function N0(s,t,e,n){let i=n.isWebGL2,r;function o(f){r=f}let a,c;function l(f){a=f.type,c=f.bytesPerElement}function h(f,g){s.drawElements(r,g,a,f*c),e.update(g,r,1)}function d(f,g,x){if(x===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*c,x),e.update(g,r,x)}function u(f,g,x){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let v=0;v<x;v++)p+=g[v];e.update(p,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function U0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function z0(s,t){return s[0]-t[0]}function O0(s,t){return Math.abs(t[1])-Math.abs(s[1])}function F0(s,t,e){let n={},i=new Float32Array(8),r=new WeakMap,o=new Ie,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(h);if(x===void 0||x.count!==g){let O=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",O)};x!==void 0&&x.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,v=h.morphAttributes.color!==void 0,_=h.morphAttributes.position||[],y=h.morphAttributes.normal||[],E=h.morphAttributes.color||[],w=0;m===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let S=h.attributes.position.count*w,P=1;S>t.maxTextureSize&&(P=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let L=new Float32Array(S*P*4*g),M=new Yr(L,S,P,g);M.type=Ln,M.needsUpdate=!0;let A=w*4;for(let H=0;H<g;H++){let R=_[H],k=y[H],N=E[H],X=S*P*4*H;for(let W=0;W<R.count;W++){let $=W*A;m===!0&&(o.fromBufferAttribute(R,W),L[X+$+0]=o.x,L[X+$+1]=o.y,L[X+$+2]=o.z,L[X+$+3]=0),p===!0&&(o.fromBufferAttribute(k,W),L[X+$+4]=o.x,L[X+$+5]=o.y,L[X+$+6]=o.z,L[X+$+7]=0),v===!0&&(o.fromBufferAttribute(N,W),L[X+$+8]=o.x,L[X+$+9]=o.y,L[X+$+10]=o.z,L[X+$+11]=N.itemSize===4?o.w:1)}}x={count:g,texture:M,size:new ot(S,P)},r.set(h,x),h.addEventListener("dispose",O)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",l.morphTexture,e);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(s,"morphTargetBaseInfluence",p),d.getUniforms().setValue(s,"morphTargetInfluences",u)}d.getUniforms().setValue(s,"morphTargetsTexture",x.texture,e),d.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let f=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let _=0;_<f;_++)g[_]=[_,0];n[h.id]=g}for(let _=0;_<f;_++){let y=g[_];y[0]=_,y[1]=u[_]}g.sort(O0);for(let _=0;_<8;_++)_<f&&g[_][1]?(a[_][0]=g[_][0],a[_][1]=g[_][1]):(a[_][0]=Number.MAX_SAFE_INTEGER,a[_][1]=0);a.sort(z0);let x=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let _=0;_<8;_++){let y=a[_],E=y[0],w=y[1];E!==Number.MAX_SAFE_INTEGER&&w?(x&&h.getAttribute("morphTarget"+_)!==x[E]&&h.setAttribute("morphTarget"+_,x[E]),m&&h.getAttribute("morphNormal"+_)!==m[E]&&h.setAttribute("morphNormal"+_,m[E]),i[_]=w,p+=w):(x&&h.hasAttribute("morphTarget"+_)===!0&&h.deleteAttribute("morphTarget"+_),m&&h.hasAttribute("morphNormal"+_)===!0&&h.deleteAttribute("morphNormal"+_),i[_]=0)}let v=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(s,"morphTargetBaseInfluence",v),d.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:c}}function k0(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var no=class extends nn{constructor(t,e,n,i,r,o,a,c,l,h){if(h=h!==void 0?h:Li,h!==Li&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Li&&(n=ri),n===void 0&&h===gs&&(n=Ii),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Oe,this.minFilter=c!==void 0?c:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},dd=new nn,ud=new no(1,1);ud.compareFunction=sd;var fd=new Yr,pd=new Ga,md=new Qr,Sh=[],wh=[],Eh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function vs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Sh[i];if(r===void 0&&(r=new Float32Array(i),Sh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Te(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ae(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function wo(s,t){let e=wh[t];e===void 0&&(e=new Int32Array(t),wh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function B0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2fv(this.addr,t),Ae(e,t)}}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;s.uniform3fv(this.addr,t),Ae(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4fv(this.addr,t),Ae(e,t)}}function W0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Ah.set(n),s.uniformMatrix2fv(this.addr,!1,Ah),Ae(e,n)}}function X0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Th.set(n),s.uniformMatrix3fv(this.addr,!1,Th),Ae(e,n)}}function q0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Eh.set(n),s.uniformMatrix4fv(this.addr,!1,Eh),Ae(e,n)}}function $0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2iv(this.addr,t),Ae(e,t)}}function Z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3iv(this.addr,t),Ae(e,t)}}function J0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4iv(this.addr,t),Ae(e,t)}}function K0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;s.uniform2uiv(this.addr,t),Ae(e,t)}}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;s.uniform3uiv(this.addr,t),Ae(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;s.uniform4uiv(this.addr,t),Ae(e,t)}}function eg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?ud:dd;e.setTexture2D(t||r,i)}function ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||pd,i)}function ig(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||md,i)}function sg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||fd,i)}function rg(s){switch(s){case 5126:return B0;case 35664:return H0;case 35665:return G0;case 35666:return V0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return $0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return j0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function og(s,t){s.uniform1fv(this.addr,t)}function ag(s,t){let e=vs(t,this.size,2);s.uniform2fv(this.addr,e)}function cg(s,t){let e=vs(t,this.size,3);s.uniform3fv(this.addr,e)}function lg(s,t){let e=vs(t,this.size,4);s.uniform4fv(this.addr,e)}function hg(s,t){let e=vs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function dg(s,t){let e=vs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ug(s,t){let e=vs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function fg(s,t){s.uniform1iv(this.addr,t)}function pg(s,t){s.uniform2iv(this.addr,t)}function mg(s,t){s.uniform3iv(this.addr,t)}function gg(s,t){s.uniform4iv(this.addr,t)}function xg(s,t){s.uniform1uiv(this.addr,t)}function _g(s,t){s.uniform2uiv(this.addr,t)}function vg(s,t){s.uniform3uiv(this.addr,t)}function yg(s,t){s.uniform4uiv(this.addr,t)}function Mg(s,t,e){let n=this.cache,i=t.length,r=wo(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||dd,r[o])}function bg(s,t,e){let n=this.cache,i=t.length,r=wo(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||pd,r[o])}function Sg(s,t,e){let n=this.cache,i=t.length,r=wo(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||md,r[o])}function wg(s,t,e){let n=this.cache,i=t.length,r=wo(e,i);Te(n,r)||(s.uniform1iv(this.addr,r),Ae(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||fd,r[o])}function Eg(s){switch(s){case 5126:return og;case 35664:return ag;case 35665:return cg;case 35666:return lg;case 35674:return hg;case 35675:return dg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return xg;case 36294:return _g;case 36295:return vg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return wg}}var qa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}},$a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Ya=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Aa=/(\w+)(\])?(\[|\.)?/g;function Rh(s,t){s.seq.push(t),s.map[t.id]=t}function Tg(s,t,e){let n=s.name,i=n.length;for(Aa.lastIndex=0;;){let r=Aa.exec(n),o=Aa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Rh(e,l===void 0?new qa(a,s,t):new $a(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Ya(a),Rh(e,d)),e=d}}}var fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Tg(r,o,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Ch(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ag=37297,Rg=0;function Cg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Pg(s){let t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(s),n;switch(t===e?n="":t===Gr&&e===Hr?n="LinearDisplayP3ToLinearSRGB":t===Hr&&e===Gr&&(n="LinearSRGBToLinearDisplayP3"),s){case pi:case So:return[n,"LinearTransferOETF"];case ye:case Cc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Ph(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Cg(s.getShaderSource(t),o)}else return i}function Ig(s,t){let e=Pg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Lg(s,t){let e;switch(t){case Zu:e="Linear";break;case Ju:e="Reinhard";break;case Ku:e="OptimizedCineon";break;case Ac:e="ACESFilmic";break;case Qu:e="AgX";break;case tf:e="Neutral";break;case ju:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Dg(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.alphaToCoverage||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(hs).join(`
`)}function Ng(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hs).join(`
`)}function Ug(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function hs(s){return s!==""}function Ih(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(s){return s.replace(Og,kg)}var Fg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function kg(s,t){let e=kt[t];if(e===void 0){let n=Fg.get(t);if(n!==void 0)e=kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Za(e)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dh(s){return s.replace(Bg,Hg)}function Hg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Gg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===qh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function Vg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case bo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ms&&(t="ENVMAP_MODE_REFRACTION"),t}function Xg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case Yu:t="ENVMAP_BLENDING_ADD";break}return t}function qg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $g(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Gg(e),l=Vg(e),h=Wg(e),d=Xg(e),u=qg(e),f=e.isWebGL2?"":Dg(e),g=Ng(e),x=Ug(r),m=i.createProgram(),p,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(hs).join(`
`),p.length>0&&(p+=`
`),v=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(hs).join(`
`),v.length>0&&(v+=`
`)):(p=[Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hs).join(`
`),v=[f,Nh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?kt.tonemapping_pars_fragment:"",e.toneMapping!==ai?Lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hs).join(`
`)),o=Za(o),o=Ih(o,e),o=Lh(o,e),a=Za(a),a=Ih(a,e),a=Lh(a,e),o=Dh(o),a=Dh(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,v=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Kl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Kl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let y=_+p+o,E=_+v+a,w=Ch(i,i.VERTEX_SHADER,y),S=Ch(i,i.FRAGMENT_SHADER,E);i.attachShader(m,w),i.attachShader(m,S),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function P(O){if(s.debug.checkShaderErrors){let H=i.getProgramInfoLog(m).trim(),R=i.getShaderInfoLog(w).trim(),k=i.getShaderInfoLog(S).trim(),N=!0,X=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,S);else{let W=Ph(i,w,"vertex"),$=Ph(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+H+`
`+W+`
`+$)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(R===""||k==="")&&(X=!1);X&&(O.diagnostics={runnable:N,programLog:H,vertexShader:{log:R,prefix:p},fragmentShader:{log:k,prefix:v}})}i.deleteShader(w),i.deleteShader(S),L=new fs(i,m),M=zg(i,m)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(m,Ag)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=S,this}var Yg=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ka(t),e.set(t,n)),n}},Ka=class{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}};function Zg(s,t,e,n,i,r,o){let a=new Zr,c=new Ja,l=new Set,h=[],d=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,g=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,A,O,H,R){let k=H.fog,N=R.geometry,X=M.isMeshStandardMaterial?H.environment:null,W=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),$=W&&W.mapping===bo?W.image.height:null,Q=x[M.type];M.precision!==null&&(g=i.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let Y=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=Y!==void 0?Y.length:0,gt=0;N.morphAttributes.position!==void 0&&(gt=1),N.morphAttributes.normal!==void 0&&(gt=2),N.morphAttributes.color!==void 0&&(gt=3);let F,j,ct,At;if(Q){let ce=In[Q];F=ce.vertexShader,j=ce.fragmentShader}else F=M.vertexShader,j=M.fragmentShader,c.update(M),ct=c.getVertexShaderID(M),At=c.getFragmentShaderID(M);let _t=s.getRenderTarget(),ut=R.isInstancedMesh===!0,jt=R.isBatchedMesh===!0,Pt=!!M.map,z=!!M.matcap,Ne=!!W,wt=!!M.aoMap,Vt=!!M.lightMap,Tt=!!M.bumpMap,Zt=!!M.normalMap,Bt=!!M.displacementMap,Xt=!!M.emissiveMap,_e=!!M.metalnessMap,C=!!M.roughnessMap,b=M.anisotropy>0,Z=M.clearcoat>0,K=M.iridescence>0,et=M.sheen>0,tt=M.transmission>0,zt=b&&!!M.anisotropyMap,Rt=Z&&!!M.clearcoatMap,rt=Z&&!!M.clearcoatNormalMap,lt=Z&&!!M.clearcoatRoughnessMap,Ot=K&&!!M.iridescenceMap,nt=K&&!!M.iridescenceThicknessMap,be=et&&!!M.sheenColorMap,qt=et&&!!M.sheenRoughnessMap,bt=!!M.specularMap,vt=!!M.specularColorMap,yt=!!M.specularIntensityMap,Jt=tt&&!!M.transmissionMap,Nt=tt&&!!M.thicknessMap,fe=!!M.gradientMap,D=!!M.alphaMap,at=M.alphaTest>0,G=!!M.alphaHash,it=!!M.extensions,ht=ai;M.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(ht=s.toneMapping);let $t={isWebGL2:d,shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:F,fragmentShader:j,defines:M.defines,customVertexShaderID:ct,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:jt,instancing:ut,instancingColor:ut&&R.instanceColor!==null,instancingMorph:ut&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:_t===null?s.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:pi,alphaToCoverage:!!M.alphaToCoverage,map:Pt,matcap:z,envMap:Ne,envMapMode:Ne&&W.mapping,envMapCubeUVHeight:$,aoMap:wt,lightMap:Vt,bumpMap:Tt,normalMap:Zt,displacementMap:f&&Bt,emissiveMap:Xt,normalMapObjectSpace:Zt&&M.normalMapType===df,normalMapTangentSpace:Zt&&M.normalMapType===id,metalnessMap:_e,roughnessMap:C,anisotropy:b,anisotropyMap:zt,clearcoat:Z,clearcoatMap:Rt,clearcoatNormalMap:rt,clearcoatRoughnessMap:lt,iridescence:K,iridescenceMap:Ot,iridescenceThicknessMap:nt,sheen:et,sheenColorMap:be,sheenRoughnessMap:qt,specularMap:bt,specularColorMap:vt,specularIntensityMap:yt,transmission:tt,transmissionMap:Jt,thicknessMap:Nt,gradientMap:fe,opaque:M.transparent===!1&&M.blending===ds&&M.alphaToCoverage===!1,alphaMap:D,alphaTest:at,alphaHash:G,combine:M.combine,mapUv:Pt&&m(M.map.channel),aoMapUv:wt&&m(M.aoMap.channel),lightMapUv:Vt&&m(M.lightMap.channel),bumpMapUv:Tt&&m(M.bumpMap.channel),normalMapUv:Zt&&m(M.normalMap.channel),displacementMapUv:Bt&&m(M.displacementMap.channel),emissiveMapUv:Xt&&m(M.emissiveMap.channel),metalnessMapUv:_e&&m(M.metalnessMap.channel),roughnessMapUv:C&&m(M.roughnessMap.channel),anisotropyMapUv:zt&&m(M.anisotropyMap.channel),clearcoatMapUv:Rt&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:qt&&m(M.sheenRoughnessMap.channel),specularMapUv:bt&&m(M.specularMap.channel),specularColorMapUv:vt&&m(M.specularColorMap.channel),specularIntensityMapUv:yt&&m(M.specularIntensityMap.channel),transmissionMapUv:Jt&&m(M.transmissionMap.channel),thicknessMapUv:Nt&&m(M.thicknessMap.channel),alphaMapUv:D&&m(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Zt||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Pt||D),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:R.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:gt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&O.length>0,shadowMapType:s.shadowMap.type,toneMapping:ht,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Pt&&M.map.isVideoTexture===!0&&oe.getTransfer(M.map.colorSpace)===de,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pe,flipSided:M.side===qe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:it&&M.extensions.derivatives===!0,extensionFragDepth:it&&M.extensions.fragDepth===!0,extensionDrawBuffers:it&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:it&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:it&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:it&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function v(M){let A=[];if(M.shaderID?A.push(M.shaderID):(A.push(M.customVertexShaderID),A.push(M.customFragmentShaderID)),M.defines!==void 0)for(let O in M.defines)A.push(O),A.push(M.defines[O]);return M.isRawShaderMaterial===!1&&(_(A,M),y(A,M),A.push(s.outputColorSpace)),A.push(M.customProgramCacheKey),A.join()}function _(M,A){M.push(A.precision),M.push(A.outputColorSpace),M.push(A.envMapMode),M.push(A.envMapCubeUVHeight),M.push(A.mapUv),M.push(A.alphaMapUv),M.push(A.lightMapUv),M.push(A.aoMapUv),M.push(A.bumpMapUv),M.push(A.normalMapUv),M.push(A.displacementMapUv),M.push(A.emissiveMapUv),M.push(A.metalnessMapUv),M.push(A.roughnessMapUv),M.push(A.anisotropyMapUv),M.push(A.clearcoatMapUv),M.push(A.clearcoatNormalMapUv),M.push(A.clearcoatRoughnessMapUv),M.push(A.iridescenceMapUv),M.push(A.iridescenceThicknessMapUv),M.push(A.sheenColorMapUv),M.push(A.sheenRoughnessMapUv),M.push(A.specularMapUv),M.push(A.specularColorMapUv),M.push(A.specularIntensityMapUv),M.push(A.transmissionMapUv),M.push(A.thicknessMapUv),M.push(A.combine),M.push(A.fogExp2),M.push(A.sizeAttenuation),M.push(A.morphTargetsCount),M.push(A.morphAttributeCount),M.push(A.numDirLights),M.push(A.numPointLights),M.push(A.numSpotLights),M.push(A.numSpotLightMaps),M.push(A.numHemiLights),M.push(A.numRectAreaLights),M.push(A.numDirLightShadows),M.push(A.numPointLightShadows),M.push(A.numSpotLightShadows),M.push(A.numSpotLightShadowsWithMaps),M.push(A.numLightProbes),M.push(A.shadowMapType),M.push(A.toneMapping),M.push(A.numClippingPlanes),M.push(A.numClipIntersection),M.push(A.depthPacking)}function y(M,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.instancingMorph&&a.enable(4),A.matcap&&a.enable(5),A.envMap&&a.enable(6),A.normalMapObjectSpace&&a.enable(7),A.normalMapTangentSpace&&a.enable(8),A.clearcoat&&a.enable(9),A.iridescence&&a.enable(10),A.alphaTest&&a.enable(11),A.vertexColors&&a.enable(12),A.vertexAlphas&&a.enable(13),A.vertexUv1s&&a.enable(14),A.vertexUv2s&&a.enable(15),A.vertexUv3s&&a.enable(16),A.vertexTangents&&a.enable(17),A.anisotropy&&a.enable(18),A.alphaHash&&a.enable(19),A.batching&&a.enable(20),M.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),M.push(a.mask)}function E(M){let A=x[M.type],O;if(A){let H=In[A];O=zf.clone(H.uniforms)}else O=M.uniforms;return O}function w(M,A){let O;for(let H=0,R=h.length;H<R;H++){let k=h[H];if(k.cacheKey===A){O=k,++O.usedTimes;break}}return O===void 0&&(O=new $g(s,A,M,r),h.push(O)),O}function S(M){if(--M.usedTimes===0){let A=h.indexOf(M);h[A]=h[h.length-1],h.pop(),M.destroy()}}function P(M){c.remove(M)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:E,acquireProgram:w,releaseProgram:S,releaseShaderCache:P,programs:h,dispose:L}}function Jg(){let s=new WeakMap;function t(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function e(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function Kg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Uh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zh(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,x,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function a(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,g,x,m){let p=o(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||Kg),n.length>1&&n.sort(u||Uh),i.length>1&&i.sort(u||Uh)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function jg(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new zh,s.set(n,[o])):i>=r.length?(o=new zh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Qg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new mt};break;case"SpotLight":e={position:new I,direction:new I,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function tx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ex=0;function nx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ix(s,t){let e=new Qg,n=tx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new I);let r=new I,o=new Yt,a=new Yt;function c(h,d){let u=0,f=0,g=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let x=0,m=0,p=0,v=0,_=0,y=0,E=0,w=0,S=0,P=0,L=0;h.sort(nx);let M=d===!0?Math.PI:1;for(let O=0,H=h.length;O<H;O++){let R=h[O],k=R.color,N=R.intensity,X=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=k.r*N*M,f+=k.g*N*M,g+=k.b*N*M;else if(R.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(R.sh.coefficients[$],N);L++}else if(R.isDirectionalLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity*M),R.castShadow){let Q=R.shadow,Y=n.get(R);Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,i.directionalShadow[x]=Y,i.directionalShadowMap[x]=W,i.directionalShadowMatrix[x]=R.shadow.matrix,y++}i.directional[x]=$,x++}else if(R.isSpotLight){let $=e.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(k).multiplyScalar(N*M),$.distance=X,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,i.spot[p]=$;let Q=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,Q.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[p]=Q.matrix,R.castShadow){let Y=n.get(R);Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,i.spotShadow[p]=Y,i.spotShadowMap[p]=W,w++}p++}else if(R.isRectAreaLight){let $=e.get(R);$.color.copy(k).multiplyScalar(N),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),i.rectArea[v]=$,v++}else if(R.isPointLight){let $=e.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity*M),$.distance=R.distance,$.decay=R.decay,R.castShadow){let Q=R.shadow,Y=n.get(R);Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=R.shadow.matrix,E++}i.point[m]=$,m++}else if(R.isHemisphereLight){let $=e.get(R);$.skyColor.copy(R.color).multiplyScalar(N*M),$.groundColor.copy(R.groundColor).multiplyScalar(N*M),i.hemi[_]=$,_++}}v>0&&(t.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=g;let A=i.hash;(A.directionalLength!==x||A.pointLength!==m||A.spotLength!==p||A.rectAreaLength!==v||A.hemiLength!==_||A.numDirectionalShadows!==y||A.numPointShadows!==E||A.numSpotShadows!==w||A.numSpotMaps!==S||A.numLightProbes!==L)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=v,i.point.length=m,i.hemi.length=_,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=w+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=L,A.directionalLength=x,A.pointLength=m,A.spotLength=p,A.rectAreaLength=v,A.hemiLength=_,A.numDirectionalShadows=y,A.numPointShadows=E,A.numSpotShadows=w,A.numSpotMaps=S,A.numLightProbes=L,i.version=ex++)}function l(h,d){let u=0,f=0,g=0,x=0,m=0,p=d.matrixWorldInverse;for(let v=0,_=h.length;v<_;v++){let y=h[v];if(y.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),u++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(y.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:i}}function Oh(s,t){let e=new ix(s,t),n=[],i=[];function r(){n.length=0,i.length=0}function o(d){n.push(d)}function a(d){i.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function sx(s,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Oh(s,t),e.set(r,[c])):o>=a.length?(c=new Oh(s,t),a.push(c)):c=a[o],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var ja=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function ax(s,t,e){let n=new ks,i=new ot,r=new ot,o=new Ie,a=new ja({depthPacking:hf}),c=new Qa,l={},h=e.maxTextureSize,d={[hi]:qe,[qe]:hi,[Pe]:Pe},u=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qh;let p=this.type;this.render=function(w,S,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let L=s.getRenderTarget(),M=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),O=s.state;O.setBlending(oi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==Wn&&this.type===Wn,R=p===Wn&&this.type!==Wn;for(let k=0,N=w.length;k<N;k++){let X=w[k],W=X.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let $=W.getFrameExtents();if(i.multiply($),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,W.mapSize.y=r.y)),W.map===null||H===!0||R===!0){let Y=this.type!==Wn?{minFilter:Oe,magFilter:Oe}:{};W.map!==null&&W.map.dispose(),W.map=new Yn(i.x,i.y,Y),W.map.texture.name=X.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let Q=W.getViewportCount();for(let Y=0;Y<Q;Y++){let J=W.getViewport(Y);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),O.viewport(o),W.updateMatrices(X,Y),n=W.getFrustum(),y(S,P,W.camera,X,this.type)}W.isPointLightShadow!==!0&&this.type===Wn&&v(W,P),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(L,M,A)};function v(w,S){let P=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Yn(i.x,i.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,P,u,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,P,f,x,null)}function _(w,S,P,L){let M=null,A=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)M=A;else if(M=P.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=M.uuid,H=S.uuid,R=l[O];R===void 0&&(R={},l[O]=R);let k=R[H];k===void 0&&(k=M.clone(),R[H]=k,S.addEventListener("dispose",E)),M=k}if(M.visible=S.visible,M.wireframe=S.wireframe,L===Wn?M.side=S.shadowSide!==null?S.shadowSide:S.side:M.side=S.shadowSide!==null?S.shadowSide:d[S.side],M.alphaMap=S.alphaMap,M.alphaTest=S.alphaTest,M.map=S.map,M.clipShadows=S.clipShadows,M.clippingPlanes=S.clippingPlanes,M.clipIntersection=S.clipIntersection,M.displacementMap=S.displacementMap,M.displacementScale=S.displacementScale,M.displacementBias=S.displacementBias,M.wireframeLinewidth=S.wireframeLinewidth,M.linewidth=S.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let O=s.properties.get(M);O.light=P}return M}function y(w,S,P,L,M){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let H=t.update(w),R=w.material;if(Array.isArray(R)){let k=H.groups;for(let N=0,X=k.length;N<X;N++){let W=k[N],$=R[W.materialIndex];if($&&$.visible){let Q=_(w,$,L,M);w.onBeforeShadow(s,w,S,P,H,Q,W),s.renderBufferDirect(P,null,H,Q,w,W),w.onAfterShadow(s,w,S,P,H,Q,W)}}}else if(R.visible){let k=_(w,R,L,M);w.onBeforeShadow(s,w,S,P,H,k,null),s.renderBufferDirect(P,null,H,k,w,null),w.onAfterShadow(s,w,S,P,H,k,null)}}let O=w.children;for(let H=0,R=O.length;H<R;H++)y(O[H],S,P,L,M)}function E(w){w.target.removeEventListener("dispose",E);for(let P in l){let L=l[P],M=w.target.uuid;M in L&&(L[M].dispose(),delete L[M])}}}function cx(s,t,e){let n=e.isWebGL2;function i(){let D=!1,at=new Ie,G=null,it=new Ie(0,0,0,0);return{setMask:function(ht){G!==ht&&!D&&(s.colorMask(ht,ht,ht,ht),G=ht)},setLocked:function(ht){D=ht},setClear:function(ht,$t,ce,Ue,dn){dn===!0&&(ht*=Ue,$t*=Ue,ce*=Ue),at.set(ht,$t,ce,Ue),it.equals(at)===!1&&(s.clearColor(ht,$t,ce,Ue),it.copy(at))},reset:function(){D=!1,G=null,it.set(-1,0,0,0)}}}function r(){let D=!1,at=null,G=null,it=null;return{setTest:function(ht){ht?ut(s.DEPTH_TEST):jt(s.DEPTH_TEST)},setMask:function(ht){at!==ht&&!D&&(s.depthMask(ht),at=ht)},setFunc:function(ht){if(G!==ht){switch(ht){case Bu:s.depthFunc(s.NEVER);break;case Hu:s.depthFunc(s.ALWAYS);break;case Gu:s.depthFunc(s.LESS);break;case Or:s.depthFunc(s.LEQUAL);break;case Vu:s.depthFunc(s.EQUAL);break;case Wu:s.depthFunc(s.GEQUAL);break;case Xu:s.depthFunc(s.GREATER);break;case qu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}G=ht}},setLocked:function(ht){D=ht},setClear:function(ht){it!==ht&&(s.clearDepth(ht),it=ht)},reset:function(){D=!1,at=null,G=null,it=null}}}function o(){let D=!1,at=null,G=null,it=null,ht=null,$t=null,ce=null,Ue=null,dn=null;return{setTest:function(le){D||(le?ut(s.STENCIL_TEST):jt(s.STENCIL_TEST))},setMask:function(le){at!==le&&!D&&(s.stencilMask(le),at=le)},setFunc:function(le,Ze,Cn){(G!==le||it!==Ze||ht!==Cn)&&(s.stencilFunc(le,Ze,Cn),G=le,it=Ze,ht=Cn)},setOp:function(le,Ze,Cn){($t!==le||ce!==Ze||Ue!==Cn)&&(s.stencilOp(le,Ze,Cn),$t=le,ce=Ze,Ue=Cn)},setLocked:function(le){D=le},setClear:function(le){dn!==le&&(s.clearStencil(le),dn=le)},reset:function(){D=!1,at=null,G=null,it=null,ht=null,$t=null,ce=null,Ue=null,dn=null}}}let a=new i,c=new r,l=new o,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,y=null,E=null,w=null,S=null,P=null,L=new mt(0,0,0),M=0,A=!1,O=null,H=null,R=null,k=null,N=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,$=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=$>=1):Q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=$>=2);let Y=null,J={},gt=s.getParameter(s.SCISSOR_BOX),F=s.getParameter(s.VIEWPORT),j=new Ie().fromArray(gt),ct=new Ie().fromArray(F);function At(D,at,G,it){let ht=new Uint8Array(4),$t=s.createTexture();s.bindTexture(D,$t),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ce=0;ce<G;ce++)n&&(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)?s.texImage3D(at,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(at+ce,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return $t}let _t={};_t[s.TEXTURE_2D]=At(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=At(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(_t[s.TEXTURE_2D_ARRAY]=At(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=At(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),ut(s.DEPTH_TEST),c.setFunc(Or),Bt(!1),Xt(gl),ut(s.CULL_FACE),Tt(oi);function ut(D){u[D]!==!0&&(s.enable(D),u[D]=!0)}function jt(D){u[D]!==!1&&(s.disable(D),u[D]=!1)}function Pt(D,at){return f[D]!==at?(s.bindFramebuffer(D,at),f[D]=at,n&&(D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=at),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=at)),!0):!1}function z(D,at){let G=x,it=!1;if(D){G=g.get(at),G===void 0&&(G=[],g.set(at,G));let ht=D.textures;if(G.length!==ht.length||G[0]!==s.COLOR_ATTACHMENT0){for(let $t=0,ce=ht.length;$t<ce;$t++)G[$t]=s.COLOR_ATTACHMENT0+$t;G.length=ht.length,it=!0}}else G[0]!==s.BACK&&(G[0]=s.BACK,it=!0);if(it)if(e.isWebGL2)s.drawBuffers(G);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(G);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Ne(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let wt={[Ri]:s.FUNC_ADD,[Eu]:s.FUNC_SUBTRACT,[Tu]:s.FUNC_REVERSE_SUBTRACT};if(n)wt[vl]=s.MIN,wt[yl]=s.MAX;else{let D=t.get("EXT_blend_minmax");D!==null&&(wt[vl]=D.MIN_EXT,wt[yl]=D.MAX_EXT)}let Vt={[Au]:s.ZERO,[Ru]:s.ONE,[Cu]:s.SRC_COLOR,[Da]:s.SRC_ALPHA,[Uu]:s.SRC_ALPHA_SATURATE,[Du]:s.DST_COLOR,[Iu]:s.DST_ALPHA,[Pu]:s.ONE_MINUS_SRC_COLOR,[Na]:s.ONE_MINUS_SRC_ALPHA,[Nu]:s.ONE_MINUS_DST_COLOR,[Lu]:s.ONE_MINUS_DST_ALPHA,[zu]:s.CONSTANT_COLOR,[Ou]:s.ONE_MINUS_CONSTANT_COLOR,[Fu]:s.CONSTANT_ALPHA,[ku]:s.ONE_MINUS_CONSTANT_ALPHA};function Tt(D,at,G,it,ht,$t,ce,Ue,dn,le){if(D===oi){p===!0&&(jt(s.BLEND),p=!1);return}if(p===!1&&(ut(s.BLEND),p=!0),D!==wu){if(D!==v||le!==A){if((_!==Ri||w!==Ri)&&(s.blendEquation(s.FUNC_ADD),_=Ri,w=Ri),le)switch(D){case ds:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zr:s.blendFunc(s.ONE,s.ONE);break;case xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _l:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ds:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _l:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,E=null,S=null,P=null,L.set(0,0,0),M=0,v=D,A=le}return}ht=ht||at,$t=$t||G,ce=ce||it,(at!==_||ht!==w)&&(s.blendEquationSeparate(wt[at],wt[ht]),_=at,w=ht),(G!==y||it!==E||$t!==S||ce!==P)&&(s.blendFuncSeparate(Vt[G],Vt[it],Vt[$t],Vt[ce]),y=G,E=it,S=$t,P=ce),(Ue.equals(L)===!1||dn!==M)&&(s.blendColor(Ue.r,Ue.g,Ue.b,dn),L.copy(Ue),M=dn),v=D,A=!1}function Zt(D,at){D.side===Pe?jt(s.CULL_FACE):ut(s.CULL_FACE);let G=D.side===qe;at&&(G=!G),Bt(G),D.blending===ds&&D.transparent===!1?Tt(oi):Tt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),c.setFunc(D.depthFunc),c.setTest(D.depthTest),c.setMask(D.depthWrite),a.setMask(D.colorWrite);let it=D.stencilWrite;l.setTest(it),it&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),C(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):jt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(D){O!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),O=D)}function Xt(D){D!==bu?(ut(s.CULL_FACE),D!==H&&(D===gl?s.cullFace(s.BACK):D===Su?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):jt(s.CULL_FACE),H=D}function _e(D){D!==R&&(W&&s.lineWidth(D),R=D)}function C(D,at,G){D?(ut(s.POLYGON_OFFSET_FILL),(k!==at||N!==G)&&(s.polygonOffset(at,G),k=at,N=G)):jt(s.POLYGON_OFFSET_FILL)}function b(D){D?ut(s.SCISSOR_TEST):jt(s.SCISSOR_TEST)}function Z(D){D===void 0&&(D=s.TEXTURE0+X-1),Y!==D&&(s.activeTexture(D),Y=D)}function K(D,at,G){G===void 0&&(Y===null?G=s.TEXTURE0+X-1:G=Y);let it=J[G];it===void 0&&(it={type:void 0,texture:void 0},J[G]=it),(it.type!==D||it.texture!==at)&&(Y!==G&&(s.activeTexture(G),Y=G),s.bindTexture(D,at||_t[D]),it.type=D,it.texture=at)}function et(){let D=J[Y];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function zt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ot(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function be(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qt(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function vt(D){j.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),j.copy(D))}function yt(D){ct.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),ct.copy(D))}function Jt(D,at){let G=d.get(at);G===void 0&&(G=new WeakMap,d.set(at,G));let it=G.get(D);it===void 0&&(it=s.getUniformBlockIndex(at,D.name),G.set(D,it))}function Nt(D,at){let it=d.get(at).get(D);h.get(at)!==it&&(s.uniformBlockBinding(at,it,D.__bindingPointIndex),h.set(at,it))}function fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Y=null,J={},f={},g=new WeakMap,x=[],m=null,p=!1,v=null,_=null,y=null,E=null,w=null,S=null,P=null,L=new mt(0,0,0),M=0,A=!1,O=null,H=null,R=null,k=null,N=null,j.set(0,0,s.canvas.width,s.canvas.height),ct.set(0,0,s.canvas.width,s.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:ut,disable:jt,bindFramebuffer:Pt,drawBuffers:z,useProgram:Ne,setBlending:Tt,setMaterial:Zt,setFlipSided:Bt,setCullFace:Xt,setLineWidth:_e,setPolygonOffset:C,setScissorTest:b,activeTexture:Z,bindTexture:K,unbindTexture:et,compressedTexImage2D:tt,compressedTexImage3D:zt,texImage2D:qt,texImage3D:bt,updateUBOMapping:Jt,uniformBlockBinding:Nt,texStorage2D:nt,texStorage3D:be,texSubImage2D:Rt,texSubImage3D:rt,compressedTexSubImage2D:lt,compressedTexSubImage3D:Ot,scissor:vt,viewport:yt,reset:fe}}function lx(s,t,e,n,i,r,o){let a=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ot,d=new WeakMap,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return g?new OffscreenCanvas(C,b):Xr("canvas")}function m(C,b,Z,K){let et=1,tt=_e(C);if((tt.width>K||tt.height>K)&&(et=K/Math.max(tt.width,tt.height)),et<1||b===!0)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let zt=b?Ba:Math.floor,Rt=zt(et*tt.width),rt=zt(et*tt.height);u===void 0&&(u=x(Rt,rt));let lt=Z?x(Rt,rt):u;return lt.width=Rt,lt.height=rt,lt.getContext("2d").drawImage(C,0,0,Rt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Rt+"x"+rt+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function p(C){let b=_e(C);return jl(b.width)&&jl(b.height)}function v(C){return a?!1:C.wrapS!==En||C.wrapT!==En||C.minFilter!==Oe&&C.minFilter!==tn}function _(C,b){return C.generateMipmaps&&b&&C.minFilter!==Oe&&C.minFilter!==tn}function y(C){s.generateMipmap(C)}function E(C,b,Z,K,et=!1){if(a===!1)return b;if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let tt=b;if(b===s.RED&&(Z===s.FLOAT&&(tt=s.R32F),Z===s.HALF_FLOAT&&(tt=s.R16F),Z===s.UNSIGNED_BYTE&&(tt=s.R8)),b===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(tt=s.R8UI),Z===s.UNSIGNED_SHORT&&(tt=s.R16UI),Z===s.UNSIGNED_INT&&(tt=s.R32UI),Z===s.BYTE&&(tt=s.R8I),Z===s.SHORT&&(tt=s.R16I),Z===s.INT&&(tt=s.R32I)),b===s.RG&&(Z===s.FLOAT&&(tt=s.RG32F),Z===s.HALF_FLOAT&&(tt=s.RG16F),Z===s.UNSIGNED_BYTE&&(tt=s.RG8)),b===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(tt=s.RG8UI),Z===s.UNSIGNED_SHORT&&(tt=s.RG16UI),Z===s.UNSIGNED_INT&&(tt=s.RG32UI),Z===s.BYTE&&(tt=s.RG8I),Z===s.SHORT&&(tt=s.RG16I),Z===s.INT&&(tt=s.RG32I)),b===s.RGBA){let zt=et?Br:oe.getTransfer(K);Z===s.FLOAT&&(tt=s.RGBA32F),Z===s.HALF_FLOAT&&(tt=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(tt=zt===de?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function w(C,b,Z){return _(C,Z)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==tn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function S(C){return C===Oe||C===Ml||C===Es?s.NEAREST:s.LINEAR}function P(C){let b=C.target;b.removeEventListener("dispose",P),M(b),b.isVideoTexture&&d.delete(b)}function L(C){let b=C.target;b.removeEventListener("dispose",L),O(b)}function M(C){let b=n.get(C);if(b.__webglInit===void 0)return;let Z=C.source,K=f.get(Z);if(K){let et=K[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&A(C),Object.keys(K).length===0&&f.delete(Z)}n.remove(C)}function A(C){let b=n.get(C);s.deleteTexture(b.__webglTexture);let Z=C.source,K=f.get(Z);delete K[b.__cacheKey],o.memory.textures--}function O(C){let b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(b.__webglFramebuffer[K]))for(let et=0;et<b.__webglFramebuffer[K].length;et++)s.deleteFramebuffer(b.__webglFramebuffer[K][et]);else s.deleteFramebuffer(b.__webglFramebuffer[K]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[K])}else{if(Array.isArray(b.__webglFramebuffer))for(let K=0;K<b.__webglFramebuffer.length;K++)s.deleteFramebuffer(b.__webglFramebuffer[K]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let K=0;K<b.__webglColorRenderbuffer.length;K++)b.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[K]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Z=C.textures;for(let K=0,et=Z.length;K<et;K++){let tt=n.get(Z[K]);tt.__webglTexture&&(s.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(Z[K])}n.remove(C)}let H=0;function R(){H=0}function k(){let C=H;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),H+=1,C}function N(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function X(C,b){let Z=n.get(C);if(C.isVideoTexture&&Bt(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ct(Z,C,b);return}}e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+b)}function W(C,b){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){ct(Z,C,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+b)}function $(C,b){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){ct(Z,C,b);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+b)}function Q(C,b){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){At(Z,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+b)}let Y={[Di]:s.REPEAT,[En]:s.CLAMP_TO_EDGE,[Oa]:s.MIRRORED_REPEAT},J={[Oe]:s.NEAREST,[Ml]:s.NEAREST_MIPMAP_NEAREST,[Es]:s.NEAREST_MIPMAP_LINEAR,[tn]:s.LINEAR,[Zo]:s.LINEAR_MIPMAP_NEAREST,[qn]:s.LINEAR_MIPMAP_LINEAR},gt={[uf]:s.NEVER,[_f]:s.ALWAYS,[ff]:s.LESS,[sd]:s.LEQUAL,[pf]:s.EQUAL,[xf]:s.GEQUAL,[mf]:s.GREATER,[gf]:s.NOTEQUAL};function F(C,b,Z){if(b.type===Ln&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===tn||b.magFilter===Zo||b.magFilter===Es||b.magFilter===qn||b.minFilter===tn||b.minFilter===Zo||b.minFilter===Es||b.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Z?(s.texParameteri(C,s.TEXTURE_WRAP_S,Y[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Y[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Y[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,J[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,J[b.minFilter])):(s.texParameteri(C,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(C,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==En||b.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(C,s.TEXTURE_MAG_FILTER,S(b.magFilter)),s.texParameteri(C,s.TEXTURE_MIN_FILTER,S(b.minFilter)),b.minFilter!==Oe&&b.minFilter!==tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,gt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Oe||b.minFilter!==Es&&b.minFilter!==qn||b.type===Ln&&t.has("OES_texture_float_linear")===!1||a===!1&&b.type===Fs&&t.has("OES_texture_half_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function j(C,b){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",P));let K=b.source,et=f.get(K);et===void 0&&(et={},f.set(K,et));let tt=N(b);if(tt!==C.__cacheKey){et[tt]===void 0&&(et[tt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),et[tt].usedTimes++;let zt=et[C.__cacheKey];zt!==void 0&&(et[C.__cacheKey].usedTimes--,zt.usedTimes===0&&A(b)),C.__cacheKey=tt,C.__webglTexture=et[tt].texture}return Z}function ct(C,b,Z){let K=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(K=s.TEXTURE_3D);let et=j(C,b),tt=b.source;e.bindTexture(K,C.__webglTexture,s.TEXTURE0+Z);let zt=n.get(tt);if(tt.version!==zt.__version||et===!0){e.activeTexture(s.TEXTURE0+Z);let Rt=oe.getPrimaries(oe.workingColorSpace),rt=b.colorSpace===si?null:oe.getPrimaries(b.colorSpace),lt=b.colorSpace===si||Rt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Ot=v(b)&&p(b.image)===!1,nt=m(b.image,Ot,!1,i.maxTextureSize);nt=Xt(b,nt);let be=p(nt)||a,qt=r.convert(b.format,b.colorSpace),bt=r.convert(b.type),vt=E(b.internalFormat,qt,bt,b.colorSpace,b.isVideoTexture);F(K,b,be);let yt,Jt=b.mipmaps,Nt=a&&b.isVideoTexture!==!0&&vt!==nd,fe=zt.__version===void 0||et===!0,D=tt.dataReady,at=w(b,nt,be);if(b.isDepthTexture)vt=s.DEPTH_COMPONENT,a?b.type===Ln?vt=s.DEPTH_COMPONENT32F:b.type===ri?vt=s.DEPTH_COMPONENT24:b.type===Ii?vt=s.DEPTH24_STENCIL8:vt=s.DEPTH_COMPONENT16:b.type===Ln&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Li&&vt===s.DEPTH_COMPONENT&&b.type!==Rc&&b.type!==ri&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=ri,bt=r.convert(b.type)),b.format===gs&&vt===s.DEPTH_COMPONENT&&(vt=s.DEPTH_STENCIL,b.type!==Ii&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=Ii,bt=r.convert(b.type))),fe&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,vt,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,vt,nt.width,nt.height,0,qt,bt,null));else if(b.isDataTexture)if(Jt.length>0&&be){Nt&&fe&&e.texStorage2D(s.TEXTURE_2D,at,vt,Jt[0].width,Jt[0].height);for(let G=0,it=Jt.length;G<it;G++)yt=Jt[G],Nt?D&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,yt.width,yt.height,qt,bt,yt.data):e.texImage2D(s.TEXTURE_2D,G,vt,yt.width,yt.height,0,qt,bt,yt.data);b.generateMipmaps=!1}else Nt?(fe&&e.texStorage2D(s.TEXTURE_2D,at,vt,nt.width,nt.height),D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,nt.width,nt.height,qt,bt,nt.data)):e.texImage2D(s.TEXTURE_2D,0,vt,nt.width,nt.height,0,qt,bt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Nt&&fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,vt,Jt[0].width,Jt[0].height,nt.depth);for(let G=0,it=Jt.length;G<it;G++)yt=Jt[G],b.format!==Tn?qt!==null?Nt?D&&e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,yt.width,yt.height,nt.depth,qt,yt.data,0,0):e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,G,vt,yt.width,yt.height,nt.depth,0,yt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,G,0,0,0,yt.width,yt.height,nt.depth,qt,bt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,G,vt,yt.width,yt.height,nt.depth,0,qt,bt,yt.data)}else{Nt&&fe&&e.texStorage2D(s.TEXTURE_2D,at,vt,Jt[0].width,Jt[0].height);for(let G=0,it=Jt.length;G<it;G++)yt=Jt[G],b.format!==Tn?qt!==null?Nt?D&&e.compressedTexSubImage2D(s.TEXTURE_2D,G,0,0,yt.width,yt.height,qt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,G,vt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?D&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,yt.width,yt.height,qt,bt,yt.data):e.texImage2D(s.TEXTURE_2D,G,vt,yt.width,yt.height,0,qt,bt,yt.data)}else if(b.isDataArrayTexture)Nt?(fe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,vt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,qt,bt,nt.data)):e.texImage3D(s.TEXTURE_2D_ARRAY,0,vt,nt.width,nt.height,nt.depth,0,qt,bt,nt.data);else if(b.isData3DTexture)Nt?(fe&&e.texStorage3D(s.TEXTURE_3D,at,vt,nt.width,nt.height,nt.depth),D&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,qt,bt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,vt,nt.width,nt.height,nt.depth,0,qt,bt,nt.data);else if(b.isFramebufferTexture){if(fe)if(Nt)e.texStorage2D(s.TEXTURE_2D,at,vt,nt.width,nt.height);else{let G=nt.width,it=nt.height;for(let ht=0;ht<at;ht++)e.texImage2D(s.TEXTURE_2D,ht,vt,G,it,0,qt,bt,null),G>>=1,it>>=1}}else if(Jt.length>0&&be){if(Nt&&fe){let G=_e(Jt[0]);e.texStorage2D(s.TEXTURE_2D,at,vt,G.width,G.height)}for(let G=0,it=Jt.length;G<it;G++)yt=Jt[G],Nt?D&&e.texSubImage2D(s.TEXTURE_2D,G,0,0,qt,bt,yt):e.texImage2D(s.TEXTURE_2D,G,vt,qt,bt,yt);b.generateMipmaps=!1}else if(Nt){if(fe){let G=_e(nt);e.texStorage2D(s.TEXTURE_2D,at,vt,G.width,G.height)}D&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,qt,bt,nt)}else e.texImage2D(s.TEXTURE_2D,0,vt,qt,bt,nt);_(b,be)&&y(K),zt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function At(C,b,Z){if(b.image.length!==6)return;let K=j(C,b),et=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Z);let tt=n.get(et);if(et.version!==tt.__version||K===!0){e.activeTexture(s.TEXTURE0+Z);let zt=oe.getPrimaries(oe.workingColorSpace),Rt=b.colorSpace===si?null:oe.getPrimaries(b.colorSpace),rt=b.colorSpace===si||zt===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,Ot=b.image[0]&&b.image[0].isDataTexture,nt=[];for(let G=0;G<6;G++)!lt&&!Ot?nt[G]=m(b.image[G],!1,!0,i.maxCubemapSize):nt[G]=Ot?b.image[G].image:b.image[G],nt[G]=Xt(b,nt[G]);let be=nt[0],qt=p(be)||a,bt=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),yt=E(b.internalFormat,bt,vt,b.colorSpace),Jt=a&&b.isVideoTexture!==!0,Nt=tt.__version===void 0||K===!0,fe=et.dataReady,D=w(b,be,qt);F(s.TEXTURE_CUBE_MAP,b,qt);let at;if(lt){Jt&&Nt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,D,yt,be.width,be.height);for(let G=0;G<6;G++){at=nt[G].mipmaps;for(let it=0;it<at.length;it++){let ht=at[it];b.format!==Tn?bt!==null?Jt?fe&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,it,0,0,ht.width,ht.height,bt,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,it,yt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?fe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,it,0,0,ht.width,ht.height,bt,vt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,it,yt,ht.width,ht.height,0,bt,vt,ht.data)}}}else{if(at=b.mipmaps,Jt&&Nt){at.length>0&&D++;let G=_e(nt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,D,yt,G.width,G.height)}for(let G=0;G<6;G++)if(Ot){Jt?fe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,nt[G].width,nt[G].height,bt,vt,nt[G].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,yt,nt[G].width,nt[G].height,0,bt,vt,nt[G].data);for(let it=0;it<at.length;it++){let $t=at[it].image[G].image;Jt?fe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,it+1,0,0,$t.width,$t.height,bt,vt,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,it+1,yt,$t.width,$t.height,0,bt,vt,$t.data)}}else{Jt?fe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,bt,vt,nt[G]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,yt,bt,vt,nt[G]);for(let it=0;it<at.length;it++){let ht=at[it];Jt?fe&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,it+1,0,0,bt,vt,ht.image[G]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,it+1,yt,bt,vt,ht.image[G])}}}_(b,qt)&&y(s.TEXTURE_CUBE_MAP),tt.__version=et.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function _t(C,b,Z,K,et,tt){let zt=r.convert(Z.format,Z.colorSpace),Rt=r.convert(Z.type),rt=E(Z.internalFormat,zt,Rt,Z.colorSpace);if(!n.get(b).__hasExternalTextures){let Ot=Math.max(1,b.width>>tt),nt=Math.max(1,b.height>>tt);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,tt,rt,Ot,nt,b.depth,0,zt,Rt,null):e.texImage2D(et,tt,rt,Ot,nt,0,zt,Rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Zt(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,et,n.get(Z).__webglTexture,0,Tt(b)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,et,n.get(Z).__webglTexture,tt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(C,b,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer&&!b.stencilBuffer){let K=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(Z||Zt(b)){let et=b.depthTexture;et&&et.isDepthTexture&&(et.type===Ln?K=s.DEPTH_COMPONENT32F:et.type===ri&&(K=s.DEPTH_COMPONENT24));let tt=Tt(b);Zt(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,tt,K,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,K,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,C)}else if(b.depthBuffer&&b.stencilBuffer){let K=Tt(b);Z&&Zt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,K,s.DEPTH24_STENCIL8,b.width,b.height):Zt(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,C)}else{let K=b.textures;for(let et=0;et<K.length;et++){let tt=K[et],zt=r.convert(tt.format,tt.colorSpace),Rt=r.convert(tt.type),rt=E(tt.internalFormat,zt,Rt,tt.colorSpace),lt=Tt(b);Z&&Zt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,rt,b.width,b.height):Zt(b)?c.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,rt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,rt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function jt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),X(b.depthTexture,0);let K=n.get(b.depthTexture).__webglTexture,et=Tt(b);if(b.depthTexture.format===Li)Zt(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(b.depthTexture.format===gs)Zt(b)?c.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Pt(C){let b=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");jt(b.__webglFramebuffer,C)}else if(Z){b.__webglDepthbuffer=[];for(let K=0;K<6;K++)e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[K]),b.__webglDepthbuffer[K]=s.createRenderbuffer(),ut(b.__webglDepthbuffer[K],C,!1)}else e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),ut(b.__webglDepthbuffer,C,!1);e.bindFramebuffer(s.FRAMEBUFFER,null)}function z(C,b,Z){let K=n.get(C);b!==void 0&&_t(K.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Pt(C)}function Ne(C){let b=C.texture,Z=n.get(C),K=n.get(b);C.addEventListener("dispose",L);let et=C.textures,tt=C.isWebGLCubeRenderTarget===!0,zt=et.length>1,Rt=p(C)||a;if(zt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=b.version,o.memory.textures++),tt){Z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(a&&b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer[rt]=[];for(let lt=0;lt<b.mipmaps.length;lt++)Z.__webglFramebuffer[rt][lt]=s.createFramebuffer()}else Z.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let rt=0;rt<b.mipmaps.length;rt++)Z.__webglFramebuffer[rt]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(zt)if(i.drawBuffers)for(let rt=0,lt=et.length;rt<lt;rt++){let Ot=n.get(et[rt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=s.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&C.samples>0&&Zt(C)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let rt=0;rt<et.length;rt++){let lt=et[rt];Z.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[rt]);let Ot=r.convert(lt.format,lt.colorSpace),nt=r.convert(lt.type),be=E(lt.internalFormat,Ot,nt,lt.colorSpace,C.isXRRenderTarget===!0),qt=Tt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,qt,be,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,Z.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(Z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(tt){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),F(s.TEXTURE_CUBE_MAP,b,Rt);for(let rt=0;rt<6;rt++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)_t(Z.__webglFramebuffer[rt][lt],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else _t(Z.__webglFramebuffer[rt],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);_(b,Rt)&&y(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let rt=0,lt=et.length;rt<lt;rt++){let Ot=et[rt],nt=n.get(Ot);e.bindTexture(s.TEXTURE_2D,nt.__webglTexture),F(s.TEXTURE_2D,Ot,Rt),_t(Z.__webglFramebuffer,C,Ot,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,0),_(Ot,Rt)&&y(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(a?rt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,K.__webglTexture),F(rt,b,Rt),a&&b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)_t(Z.__webglFramebuffer[lt],C,b,s.COLOR_ATTACHMENT0,rt,lt);else _t(Z.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,rt,0);_(b,Rt)&&y(rt),e.unbindTexture()}C.depthBuffer&&Pt(C)}function wt(C){let b=p(C)||a,Z=C.textures;for(let K=0,et=Z.length;K<et;K++){let tt=Z[K];if(_(tt,b)){let zt=C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Rt=n.get(tt).__webglTexture;e.bindTexture(zt,Rt),y(zt),e.unbindTexture()}}}function Vt(C){if(a&&C.samples>0&&Zt(C)===!1){let b=C.textures,Z=C.width,K=C.height,et=s.COLOR_BUFFER_BIT,tt=[],zt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=n.get(C),rt=b.length>1;if(rt)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){tt.push(s.COLOR_ATTACHMENT0+lt),C.depthBuffer&&tt.push(zt);let Ot=Rt.__ignoreDepthValues!==void 0?Rt.__ignoreDepthValues:!1;if(Ot===!1&&(C.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),rt&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[lt]),Ot===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[zt]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[zt])),rt){let nt=n.get(b[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,nt,0)}s.blitFramebuffer(0,0,Z,K,0,0,Z,K,et,s.NEAREST),l&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt)}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[lt]);let Ot=n.get(b[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,Ot,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}}function Tt(C){return Math.min(i.maxSamples,C.samples)}function Zt(C){let b=n.get(C);return a&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Bt(C){let b=o.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Xt(C,b){let Z=C.colorSpace,K=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===ka||Z!==pi&&Z!==si&&(oe.getTransfer(Z)===de?a===!1?t.has("EXT_sRGB")===!0&&K===Tn?(C.format=ka,C.minFilter=tn,C.generateMipmaps=!1):b=qr.sRGBToLinear(b):(K!==Tn||et!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),b}function _e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=k,this.resetTextureUnits=R,this.setTexture2D=X,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=Q,this.rebindTextures=z,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Zt}function hx(s,t,e){let n=e.isWebGL2;function i(r,o=si){let a,c=oe.getTransfer(o);if(r===ci)return s.UNSIGNED_BYTE;if(r===Jh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Kh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===ef)return s.BYTE;if(r===nf)return s.SHORT;if(r===Rc)return s.UNSIGNED_SHORT;if(r===Zh)return s.INT;if(r===ri)return s.UNSIGNED_INT;if(r===Ln)return s.FLOAT;if(r===Fs)return n?s.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===sf)return s.ALPHA;if(r===Tn)return s.RGBA;if(r===rf)return s.LUMINANCE;if(r===of)return s.LUMINANCE_ALPHA;if(r===Li)return s.DEPTH_COMPONENT;if(r===gs)return s.DEPTH_STENCIL;if(r===ka)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===jh)return s.RED;if(r===Qh)return s.RED_INTEGER;if(r===af)return s.RG;if(r===td)return s.RG_INTEGER;if(r===ed)return s.RGBA_INTEGER;if(r===Jo||r===Ko||r===jo||r===Qo)if(c===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Jo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ko)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===jo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qo)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Jo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ko)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===jo)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qo)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===bl||r===Sl||r===wl||r===El)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===bl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Sl)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===El)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===nd)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Tl||r===Al)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Tl)return c===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Al)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rl||r===Cl||r===Pl||r===Il||r===Ll||r===Dl||r===Nl||r===Ul||r===zl||r===Ol||r===Fl||r===kl||r===Bl||r===Hl)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Rl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Cl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Pl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Il)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ll)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Dl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Nl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ul)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ol)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Bl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hl)return c===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ta||r===Gl||r===Vl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===ta)return c===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Gl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Vl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===cf||r===Wl||r===Xl||r===ql)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===ta)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Wl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xl)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ql)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ii?n?s.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var tc=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},Us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ux=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new nn,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,i=new gn({extensions:{fragDepth:!0},vertexShader:ux,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new ft(new Be(20,20),i)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},nc=class extends di{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null,x=new ec,m=e.getContextAttributes(),p=null,v=null,_=[],y=[],E=new ot,w=null,S=new Xe;S.layers.enable(1),S.viewport=new Ie;let P=new Xe;P.layers.enable(2),P.viewport=new Ie;let L=[S,P],M=new tc;M.layers.enable(1),M.layers.enable(2);let A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let j=_[F];return j===void 0&&(j=new Us,_[F]=j),j.getTargetRaySpace()},this.getControllerGrip=function(F){let j=_[F];return j===void 0&&(j=new Us,_[F]=j),j.getGripSpace()},this.getHand=function(F){let j=_[F];return j===void 0&&(j=new Us,_[F]=j),j.getHandSpace()};function H(F){let j=y.indexOf(F.inputSource);if(j===-1)return;let ct=_[j];ct!==void 0&&(ct.update(F.inputSource,F.frame,l||o),ct.dispatchEvent({type:F.type,data:F.inputSource}))}function R(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",R),i.removeEventListener("inputsourceschange",k);for(let F=0;F<_.length;F++){let j=y[F];j!==null&&(y[F]=null,_[F].disconnect(j))}A=null,O=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,v=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",R),i.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let j={antialias:i.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,j),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Yn(f.framebufferWidth,f.framebufferHeight,{format:Tn,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ct=null,At=null;m.depth&&(At=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?gs:Li,ct=m.stencil?Ii:ri);let _t={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(_t),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Yn(u.textureWidth,u.textureHeight,{format:Tn,type:ci,depthTexture:new no(u.textureWidth,u.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let ut=t.properties.get(v);ut.__ignoreDepthValues=u.ignoreDepthValues}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),gt.setContext(i),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function k(F){for(let j=0;j<F.removed.length;j++){let ct=F.removed[j],At=y.indexOf(ct);At>=0&&(y[At]=null,_[At].disconnect(ct))}for(let j=0;j<F.added.length;j++){let ct=F.added[j],At=y.indexOf(ct);if(At===-1){for(let ut=0;ut<_.length;ut++)if(ut>=y.length){y.push(ct),At=ut;break}else if(y[ut]===null){y[ut]=ct,At=ut;break}if(At===-1)break}let _t=_[At];_t&&_t.connect(ct)}}let N=new I,X=new I;function W(F,j,ct){N.setFromMatrixPosition(j.matrixWorld),X.setFromMatrixPosition(ct.matrixWorld);let At=N.distanceTo(X),_t=j.projectionMatrix.elements,ut=ct.projectionMatrix.elements,jt=_t[14]/(_t[10]-1),Pt=_t[14]/(_t[10]+1),z=(_t[9]+1)/_t[5],Ne=(_t[9]-1)/_t[5],wt=(_t[8]-1)/_t[0],Vt=(ut[8]+1)/ut[0],Tt=jt*wt,Zt=jt*Vt,Bt=At/(-wt+Vt),Xt=Bt*-wt;j.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Xt),F.translateZ(Bt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let _e=jt+Bt,C=Pt+Bt,b=Tt-Xt,Z=Zt+(At-Xt),K=z*Pt/C*_e,et=Ne*Pt/C*_e;F.projectionMatrix.makePerspective(b,Z,K,et,_e,C),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function $(F,j){j===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(j.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;x.texture!==null&&(F.near=x.depthNear,F.far=x.depthFar),M.near=P.near=S.near=F.near,M.far=P.far=S.far=F.far,(A!==M.near||O!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),A=M.near,O=M.far,S.near=A,S.far=O,P.near=A,P.far=O,S.updateProjectionMatrix(),P.updateProjectionMatrix(),F.updateProjectionMatrix());let j=F.parent,ct=M.cameras;$(M,j);for(let At=0;At<ct.length;At++)$(ct[At],j);ct.length===2?W(M,S,P):M.projectionMatrix.copy(S.projectionMatrix),Q(F,M,j)};function Q(F,j,ct){ct===null?F.matrix.copy(j.matrixWorld):(F.matrix.copy(ct.matrixWorld),F.matrix.invert(),F.matrix.multiply(j.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(j.projectionMatrix),F.projectionMatrixInverse.copy(j.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Wr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(F){c=F,u!==null&&(u.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null};let Y=null;function J(F,j){if(h=j.getViewerPose(l||o),g=j,h!==null){let ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let At=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,At=!0);for(let ut=0;ut<ct.length;ut++){let jt=ct[ut],Pt=null;if(f!==null)Pt=f.getViewport(jt);else{let Ne=d.getViewSubImage(u,jt);Pt=Ne.viewport,ut===0&&(t.setRenderTargetTextures(v,Ne.colorTexture,u.ignoreDepthValues?void 0:Ne.depthStencilTexture),t.setRenderTarget(v))}let z=L[ut];z===void 0&&(z=new Xe,z.layers.enable(ut),z.viewport=new Ie,L[ut]=z),z.matrix.fromArray(jt.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(jt.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),ut===0&&(M.matrix.copy(z.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),At===!0&&M.cameras.push(z)}let _t=i.enabledFeatures;if(_t&&_t.includes("depth-sensing")){let ut=d.getDepthInformation(ct[0]);ut&&ut.isValid&&ut.texture&&x.init(t,ut,i.renderState)}}for(let ct=0;ct<_.length;ct++){let At=y[ct],_t=_[ct];At!==null&&_t!==void 0&&_t.update(At,j,l||o)}x.render(t,M),Y&&Y(F,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let gt=new hd;gt.setAnimationLoop(J),this.setAnimationLoop=function(F){Y=F},this.dispose=function(){}}},Ti=new mn,px=new Yt;function mx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ld(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;if(_&&(m.envMap.value=_,Ti.copy(y),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(Ti)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let E=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*E,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gx(s,t,e,n){let i={},r={},o=[],a=e.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=i[v.id];y===void 0&&(g(v),y=h(v),i[v.id]=y,v.addEventListener("dispose",m));let E=_.program;n.updateUBOMapping(v,E);let w=t.render.frame;r[v.id]!==w&&(u(v),r[v.id]=w)}function h(v){let _=d();v.__bindingPointIndex=_;let y=s.createBuffer(),E=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,y),y}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let _=i[v.id],y=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let w=0,S=y.length;w<S;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let L=0,M=P.length;L<M;L++){let A=P[L];if(f(A,w,L,E)===!0){let O=A.__offset,H=Array.isArray(A.value)?A.value:[A.value],R=0;for(let k=0;k<H.length;k++){let N=H[k],X=x(N);typeof N=="number"||typeof N=="boolean"?(A.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,O+R,A.__data)):N.isMatrix3?(A.__data[0]=N.elements[0],A.__data[1]=N.elements[1],A.__data[2]=N.elements[2],A.__data[3]=0,A.__data[4]=N.elements[3],A.__data[5]=N.elements[4],A.__data[6]=N.elements[5],A.__data[7]=0,A.__data[8]=N.elements[6],A.__data[9]=N.elements[7],A.__data[10]=N.elements[8],A.__data[11]=0):(N.toArray(A.__data,R),R+=X.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,A.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,_,y,E){let w=v.value,S=_+"_"+y;if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:E[S]=w.clone(),!0;{let P=E[S];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return E[S]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(v){let _=v.uniforms,y=0,E=16;for(let S=0,P=_.length;S<P;S++){let L=Array.isArray(_[S])?_[S]:[_[S]];for(let M=0,A=L.length;M<A;M++){let O=L[M],H=Array.isArray(O.value)?O.value:[O.value];for(let R=0,k=H.length;R<k;R++){let N=H[R],X=x(N),W=y%E;W!==0&&E-W<X.boundary&&(y+=E-W),O.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=X.storage}}}let w=y%E;return w>0&&(y+=E-w),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(let v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}var Bs=class{constructor(t={}){let{canvas:e=yf(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ye,this._useLegacyLights=!1,this.toneMapping=ai,this.toneMappingExposure=1;let _=this,y=!1,E=0,w=0,S=null,P=-1,L=null,M=new Ie,A=new Ie,O=null,H=new mt(0),R=0,k=e.width,N=e.height,X=1,W=null,$=null,Q=new Ie(0,0,k,N),Y=new Ie(0,0,k,N),J=!1,gt=new ks,F=!1,j=!1,ct=null,At=new Yt,_t=new ot,ut=new I,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return S===null?X:1}let z=n;function Ne(T,U){for(let V=0;V<T.length;V++){let q=T[V],B=e.getContext(q,U);if(B!==null)return B}return null}try{let T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",D,!1),e.addEventListener("webglcontextcreationerror",at,!1),z===null){let U=["webgl2","webgl","experimental-webgl"];if(_.isWebGL1Renderer===!0&&U.shift(),z=Ne(U,T),z===null)throw Ne(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let wt,Vt,Tt,Zt,Bt,Xt,_e,C,b,Z,K,et,tt,zt,Rt,rt,lt,Ot,nt,be,qt,bt,vt,yt;function Jt(){wt=new L0(z),Vt=new T0(z,wt,t),wt.init(Vt),bt=new hx(z,wt,Vt),Tt=new cx(z,wt,Vt),Zt=new U0(z),Bt=new Jg,Xt=new lx(z,wt,Tt,Bt,Vt,bt,Zt),_e=new R0(_),C=new I0(_),b=new Hf(z,Vt),vt=new w0(z,wt,b,Vt),Z=new D0(z,b,Zt,vt),K=new k0(z,Z,b,Zt),nt=new F0(z,Vt,Xt),rt=new A0(Bt),et=new Zg(_,_e,C,wt,Vt,vt,rt),tt=new mx(_,Bt),zt=new jg,Rt=new sx(wt,Vt),Ot=new S0(_,_e,C,Tt,K,u,c),lt=new ax(_,K,Vt),yt=new gx(z,Zt,Vt,Tt),be=new E0(z,wt,Zt,Vt),qt=new N0(z,wt,Zt,Vt),Zt.programs=et.programs,_.capabilities=Vt,_.extensions=wt,_.properties=Bt,_.renderLists=zt,_.shadowMap=lt,_.state=Tt,_.info=Zt}Jt();let Nt=new nc(_,z);this.xr=Nt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(k,N,!1))},this.getSize=function(T){return T.set(k,N)},this.setSize=function(T,U,V=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,N=U,e.width=Math.floor(T*X),e.height=Math.floor(U*X),V===!0&&(e.style.width=T+"px",e.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(k*X,N*X).floor()},this.setDrawingBufferSize=function(T,U,V){k=T,N=U,X=V,e.width=Math.floor(T*V),e.height=Math.floor(U*V),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(M)},this.getViewport=function(T){return T.copy(Q)},this.setViewport=function(T,U,V,q){T.isVector4?Q.set(T.x,T.y,T.z,T.w):Q.set(T,U,V,q),Tt.viewport(M.copy(Q).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Y)},this.setScissor=function(T,U,V,q){T.isVector4?Y.set(T.x,T.y,T.z,T.w):Y.set(T,U,V,q),Tt.scissor(A.copy(Y).multiplyScalar(X).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(T){Tt.setScissorTest(J=T)},this.setOpaqueSort=function(T){W=T},this.setTransparentSort=function(T){$=T},this.getClearColor=function(T){return T.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(T=!0,U=!0,V=!0){let q=0;if(T){let B=!1;if(S!==null){let dt=S.texture.format;B=dt===ed||dt===td||dt===Qh}if(B){let dt=S.texture.type,Mt=dt===ci||dt===ri||dt===Rc||dt===Ii||dt===Jh||dt===Kh,Et=Ot.getClearColor(),Ct=Ot.getClearAlpha(),Ht=Et.r,Lt=Et.g,Ut=Et.b;Mt?(f[0]=Ht,f[1]=Lt,f[2]=Ut,f[3]=Ct,z.clearBufferuiv(z.COLOR,0,f)):(g[0]=Ht,g[1]=Lt,g[2]=Ut,g[3]=Ct,z.clearBufferiv(z.COLOR,0,g))}else q|=z.COLOR_BUFFER_BIT}U&&(q|=z.DEPTH_BUFFER_BIT),V&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",D,!1),e.removeEventListener("webglcontextcreationerror",at,!1),zt.dispose(),Rt.dispose(),Bt.dispose(),_e.dispose(),C.dispose(),K.dispose(),vt.dispose(),yt.dispose(),et.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",dn),Nt.removeEventListener("sessionend",le),ct&&(ct.dispose(),ct=null),Ze.stop()};function fe(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let T=Zt.autoReset,U=lt.enabled,V=lt.autoUpdate,q=lt.needsUpdate,B=lt.type;Jt(),Zt.autoReset=T,lt.enabled=U,lt.autoUpdate=V,lt.needsUpdate=q,lt.type=B}function at(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function G(T){let U=T.target;U.removeEventListener("dispose",G),it(U)}function it(T){ht(T),Bt.remove(T)}function ht(T){let U=Bt.get(T).programs;U!==void 0&&(U.forEach(function(V){et.releaseProgram(V)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,V,q,B,dt){U===null&&(U=jt);let Mt=B.isMesh&&B.matrixWorld.determinant()<0,Et=lu(T,U,V,q,B);Tt.setMaterial(q,Mt);let Ct=V.index,Ht=1;if(q.wireframe===!0){if(Ct=Z.getWireframeAttribute(V),Ct===void 0)return;Ht=2}let Lt=V.drawRange,Ut=V.attributes.position,ve=Lt.start*Ht,rn=(Lt.start+Lt.count)*Ht;dt!==null&&(ve=Math.max(ve,dt.start*Ht),rn=Math.min(rn,(dt.start+dt.count)*Ht)),Ct!==null?(ve=Math.max(ve,0),rn=Math.min(rn,Ct.count)):Ut!=null&&(ve=Math.max(ve,0),rn=Math.min(rn,Ut.count));let Re=rn-ve;if(Re<0||Re===1/0)return;vt.setup(B,q,Et,V,Ct);let Fn,ge=be;if(Ct!==null&&(Fn=b.get(Ct),ge=qt,ge.setIndex(Fn)),B.isMesh)q.wireframe===!0?(Tt.setLineWidth(q.wireframeLinewidth*Pt()),ge.setMode(z.LINES)):ge.setMode(z.TRIANGLES);else if(B.isLine){let Ft=q.linewidth;Ft===void 0&&(Ft=1),Tt.setLineWidth(Ft*Pt()),B.isLineSegments?ge.setMode(z.LINES):B.isLineLoop?ge.setMode(z.LINE_LOOP):ge.setMode(z.LINE_STRIP)}else B.isPoints?ge.setMode(z.POINTS):B.isSprite&&ge.setMode(z.TRIANGLES);if(B.isBatchedMesh)ge.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)ge.renderInstances(ve,Re,B.count);else if(V.isInstancedBufferGeometry){let Ft=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Vo=Math.min(V.instanceCount,Ft);ge.renderInstances(ve,Re,Vo)}else ge.render(ve,Re)};function $t(T,U,V){T.transparent===!0&&T.side===Pe&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,sr(T,U,V),T.side=hi,T.needsUpdate=!0,sr(T,U,V),T.side=Pe):sr(T,U,V)}this.compile=function(T,U,V=null){V===null&&(V=T),m=Rt.get(V),m.init(),v.push(m),V.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==V&&T.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights(_._useLegacyLights);let q=new Set;return T.traverse(function(B){let dt=B.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){let Et=dt[Mt];$t(Et,V,B),q.add(Et)}else $t(dt,V,B),q.add(dt)}),v.pop(),m=null,q},this.compileAsync=function(T,U,V=null){let q=this.compile(T,U,V);return new Promise(B=>{function dt(){if(q.forEach(function(Mt){Bt.get(Mt).currentProgram.isReady()&&q.delete(Mt)}),q.size===0){B(T);return}setTimeout(dt,10)}wt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let ce=null;function Ue(T){ce&&ce(T)}function dn(){Ze.stop()}function le(){Ze.start()}let Ze=new hd;Ze.setAnimationLoop(Ue),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(T){ce=T,Nt.setAnimationLoop(T),T===null?Ze.stop():Ze.start()},Nt.addEventListener("sessionstart",dn),Nt.addEventListener("sessionend",le),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(U),U=Nt.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,U,S),m=Rt.get(T,v.length),m.init(),v.push(m),At.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),gt.setFromProjectionMatrix(At),j=this.localClippingEnabled,F=rt.init(this.clippingPlanes,j),x=zt.get(T,p.length),x.init(),p.push(x),Cn(T,U,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(W,$),this.info.render.frame++,F===!0&&rt.beginShadows();let V=m.state.shadowsArray;if(lt.render(V,T,U),F===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1)&&Ot.render(x,T),m.setupLights(_._useLegacyLights),U.isArrayCamera){let q=U.cameras;for(let B=0,dt=q.length;B<dt;B++){let Mt=q[B];nl(x,T,Mt,Mt.viewport)}}else nl(x,T,U);S!==null&&(Xt.updateMultisampleRenderTarget(S),Xt.updateRenderTargetMipmap(S)),T.isScene===!0&&T.onAfterRender(_,T,U),vt.resetDefaultState(),P=-1,L=null,v.pop(),v.length>0?m=v[v.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Cn(T,U,V,q){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||gt.intersectsSprite(T)){q&&ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(At);let Mt=K.update(T),Et=T.material;Et.visible&&x.push(T,Mt,Et,V,ut.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||gt.intersectsObject(T))){let Mt=K.update(T),Et=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ut.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ut.copy(Mt.boundingSphere.center)),ut.applyMatrix4(T.matrixWorld).applyMatrix4(At)),Array.isArray(Et)){let Ct=Mt.groups;for(let Ht=0,Lt=Ct.length;Ht<Lt;Ht++){let Ut=Ct[Ht],ve=Et[Ut.materialIndex];ve&&ve.visible&&x.push(T,Mt,ve,V,ut.z,Ut)}}else Et.visible&&x.push(T,Mt,Et,V,ut.z,null)}}let dt=T.children;for(let Mt=0,Et=dt.length;Mt<Et;Mt++)Cn(dt[Mt],U,V,q)}function nl(T,U,V,q){let B=T.opaque,dt=T.transmissive,Mt=T.transparent;m.setupLightsView(V),F===!0&&rt.setGlobalState(_.clippingPlanes,V),dt.length>0&&cu(B,dt,U,V),q&&Tt.viewport(M.copy(q)),B.length>0&&ir(B,U,V),dt.length>0&&ir(dt,U,V),Mt.length>0&&ir(Mt,U,V),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function cu(T,U,V,q){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let dt=Vt.isWebGL2;ct===null&&(ct=new Yn(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")?Fs:ci,minFilter:qn,samples:dt?4:0})),_.getDrawingBufferSize(_t),dt?ct.setSize(_t.x,_t.y):ct.setSize(Ba(_t.x),Ba(_t.y));let Mt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(H),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear();let Et=_.toneMapping;_.toneMapping=ai,ir(T,V,q),Xt.updateMultisampleRenderTarget(ct),Xt.updateRenderTargetMipmap(ct);let Ct=!1;for(let Ht=0,Lt=U.length;Ht<Lt;Ht++){let Ut=U[Ht],ve=Ut.object,rn=Ut.geometry,Re=Ut.material,Fn=Ut.group;if(Re.side===Pe&&ve.layers.test(q.layers)){let ge=Re.side;Re.side=qe,Re.needsUpdate=!0,il(ve,V,q,rn,Re,Fn),Re.side=ge,Re.needsUpdate=!0,Ct=!0}}Ct===!0&&(Xt.updateMultisampleRenderTarget(ct),Xt.updateRenderTargetMipmap(ct)),_.setRenderTarget(Mt),_.setClearColor(H,R),_.toneMapping=Et}function ir(T,U,V){let q=U.isScene===!0?U.overrideMaterial:null;for(let B=0,dt=T.length;B<dt;B++){let Mt=T[B],Et=Mt.object,Ct=Mt.geometry,Ht=q===null?Mt.material:q,Lt=Mt.group;Et.layers.test(V.layers)&&il(Et,U,V,Ct,Ht,Lt)}}function il(T,U,V,q,B,dt){T.onBeforeRender(_,U,V,q,B,dt),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(_,U,V,q,T,dt),B.transparent===!0&&B.side===Pe&&B.forceSinglePass===!1?(B.side=qe,B.needsUpdate=!0,_.renderBufferDirect(V,U,q,B,T,dt),B.side=hi,B.needsUpdate=!0,_.renderBufferDirect(V,U,q,B,T,dt),B.side=Pe):_.renderBufferDirect(V,U,q,B,T,dt),T.onAfterRender(_,U,V,q,B,dt)}function sr(T,U,V){U.isScene!==!0&&(U=jt);let q=Bt.get(T),B=m.state.lights,dt=m.state.shadowsArray,Mt=B.state.version,Et=et.getParameters(T,B.state,dt,U,V),Ct=et.getProgramCacheKey(Et),Ht=q.programs;q.environment=T.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(T.isMeshStandardMaterial?C:_e).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",G),Ht=new Map,q.programs=Ht);let Lt=Ht.get(Ct);if(Lt!==void 0){if(q.currentProgram===Lt&&q.lightsStateVersion===Mt)return rl(T,Et),Lt}else Et.uniforms=et.getUniforms(T),T.onBuild(V,Et,_),T.onBeforeCompile(Et,_),Lt=et.acquireProgram(Et,Ct),Ht.set(Ct,Lt),q.uniforms=Et.uniforms;let Ut=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=rt.uniform),rl(T,Et),q.needsLights=du(T),q.lightsStateVersion=Mt,q.needsLights&&(Ut.ambientLightColor.value=B.state.ambient,Ut.lightProbe.value=B.state.probe,Ut.directionalLights.value=B.state.directional,Ut.directionalLightShadows.value=B.state.directionalShadow,Ut.spotLights.value=B.state.spot,Ut.spotLightShadows.value=B.state.spotShadow,Ut.rectAreaLights.value=B.state.rectArea,Ut.ltc_1.value=B.state.rectAreaLTC1,Ut.ltc_2.value=B.state.rectAreaLTC2,Ut.pointLights.value=B.state.point,Ut.pointLightShadows.value=B.state.pointShadow,Ut.hemisphereLights.value=B.state.hemi,Ut.directionalShadowMap.value=B.state.directionalShadowMap,Ut.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ut.spotShadowMap.value=B.state.spotShadowMap,Ut.spotLightMatrix.value=B.state.spotLightMatrix,Ut.spotLightMap.value=B.state.spotLightMap,Ut.pointShadowMap.value=B.state.pointShadowMap,Ut.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Lt,q.uniformsList=null,Lt}function sl(T){if(T.uniformsList===null){let U=T.currentProgram.getUniforms();T.uniformsList=fs.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function rl(T,U){let V=Bt.get(T);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function lu(T,U,V,q,B){U.isScene!==!0&&(U=jt),Xt.resetTextureUnits();let dt=U.fog,Mt=q.isMeshStandardMaterial?U.environment:null,Et=S===null?_.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:pi,Ct=(q.isMeshStandardMaterial?C:_e).get(q.envMap||Mt),Ht=q.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Lt=!!V.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ut=!!V.morphAttributes.position,ve=!!V.morphAttributes.normal,rn=!!V.morphAttributes.color,Re=ai;q.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Re=_.toneMapping);let Fn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ge=Fn!==void 0?Fn.length:0,Ft=Bt.get(q),Vo=m.state.lights;if(F===!0&&(j===!0||T!==L)){let un=T===L&&q.id===P;rt.setState(q,T,un)}let pe=!1;q.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Vo.state.version||Ft.outputColorSpace!==Et||B.isBatchedMesh&&Ft.batching===!1||!B.isBatchedMesh&&Ft.batching===!0||B.isInstancedMesh&&Ft.instancing===!1||!B.isInstancedMesh&&Ft.instancing===!0||B.isSkinnedMesh&&Ft.skinning===!1||!B.isSkinnedMesh&&Ft.skinning===!0||B.isInstancedMesh&&Ft.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ft.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ft.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ft.instancingMorph===!1&&B.morphTexture!==null||Ft.envMap!==Ct||q.fog===!0&&Ft.fog!==dt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==rt.numPlanes||Ft.numIntersection!==rt.numIntersection)||Ft.vertexAlphas!==Ht||Ft.vertexTangents!==Lt||Ft.morphTargets!==Ut||Ft.morphNormals!==ve||Ft.morphColors!==rn||Ft.toneMapping!==Re||Vt.isWebGL2===!0&&Ft.morphTargetsCount!==ge)&&(pe=!0):(pe=!0,Ft.__version=q.version);let vi=Ft.currentProgram;pe===!0&&(vi=sr(q,U,B));let ol=!1,ws=!1,Wo=!1,Ge=vi.getUniforms(),yi=Ft.uniforms;if(Tt.useProgram(vi.program)&&(ol=!0,ws=!0,Wo=!0),q.id!==P&&(P=q.id,ws=!0),ol||L!==T){Ge.setValue(z,"projectionMatrix",T.projectionMatrix),Ge.setValue(z,"viewMatrix",T.matrixWorldInverse);let un=Ge.map.cameraPosition;un!==void 0&&un.setValue(z,ut.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&Ge.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ge.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),L!==T&&(L=T,ws=!0,Wo=!0)}if(B.isSkinnedMesh){Ge.setOptional(z,B,"bindMatrix"),Ge.setOptional(z,B,"bindMatrixInverse");let un=B.skeleton;un&&(Vt.floatVertexTextures?(un.boneTexture===null&&un.computeBoneTexture(),Ge.setValue(z,"boneTexture",un.boneTexture,Xt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Ge.setOptional(z,B,"batchingTexture"),Ge.setValue(z,"batchingTexture",B._matricesTexture,Xt));let Xo=V.morphAttributes;if((Xo.position!==void 0||Xo.normal!==void 0||Xo.color!==void 0&&Vt.isWebGL2===!0)&&nt.update(B,V,vi),(ws||Ft.receiveShadow!==B.receiveShadow)&&(Ft.receiveShadow=B.receiveShadow,Ge.setValue(z,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(yi.envMap.value=Ct,yi.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),ws&&(Ge.setValue(z,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&hu(yi,Wo),dt&&q.fog===!0&&tt.refreshFogUniforms(yi,dt),tt.refreshMaterialUniforms(yi,q,X,N,ct),fs.upload(z,sl(Ft),yi,Xt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(fs.upload(z,sl(Ft),yi,Xt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ge.setValue(z,"center",B.center),Ge.setValue(z,"modelViewMatrix",B.modelViewMatrix),Ge.setValue(z,"normalMatrix",B.normalMatrix),Ge.setValue(z,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let un=q.uniformsGroups;for(let qo=0,uu=un.length;qo<uu;qo++)if(Vt.isWebGL2){let al=un[qo];yt.update(al,vi),yt.bind(al,vi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return vi}function hu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function du(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(T,U,V){Bt.get(T.texture).__webglTexture=U,Bt.get(T.depthTexture).__webglTexture=V;let q=Bt.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=V===void 0,q.__autoAllocateDepthBuffer||wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,U){let V=Bt.get(T);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,V=0){S=T,E=U,w=V;let q=!0,B=null,dt=!1,Mt=!1;if(T){let Ct=Bt.get(T);Ct.__useDefaultFramebuffer!==void 0?(Tt.bindFramebuffer(z.FRAMEBUFFER,null),q=!1):Ct.__webglFramebuffer===void 0?Xt.setupRenderTarget(T):Ct.__hasExternalTextures&&Xt.rebindTextures(T,Bt.get(T.texture).__webglTexture,Bt.get(T.depthTexture).__webglTexture);let Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Mt=!0);let Lt=Bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Lt[U])?B=Lt[U][V]:B=Lt[U],dt=!0):Vt.isWebGL2&&T.samples>0&&Xt.useMultisampledRTT(T)===!1?B=Bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Lt)?B=Lt[V]:B=Lt,M.copy(T.viewport),A.copy(T.scissor),O=T.scissorTest}else M.copy(Q).multiplyScalar(X).floor(),A.copy(Y).multiplyScalar(X).floor(),O=J;if(Tt.bindFramebuffer(z.FRAMEBUFFER,B)&&Vt.drawBuffers&&q&&Tt.drawBuffers(T,B),Tt.viewport(M),Tt.scissor(A),Tt.setScissorTest(O),dt){let Ct=Bt.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ct.__webglTexture,V)}else if(Mt){let Ct=Bt.get(T.texture),Ht=U||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.__webglTexture,V||0,Ht)}P=-1},this.readRenderTargetPixels=function(T,U,V,q,B,dt,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Et=Et[Mt]),Et){Tt.bindFramebuffer(z.FRAMEBUFFER,Et);try{let Ct=T.texture,Ht=Ct.format,Lt=Ct.type;if(Ht!==Tn&&bt.convert(Ht)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ut=Lt===Fs&&(wt.has("EXT_color_buffer_half_float")||Vt.isWebGL2&&wt.has("EXT_color_buffer_float"));if(Lt!==ci&&bt.convert(Lt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Lt===Ln&&(Vt.isWebGL2||wt.has("OES_texture_float")||wt.has("WEBGL_color_buffer_float")))&&!Ut){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-q&&V>=0&&V<=T.height-B&&z.readPixels(U,V,q,B,bt.convert(Ht),bt.convert(Lt),dt)}finally{let Ct=S!==null?Bt.get(S).__webglFramebuffer:null;Tt.bindFramebuffer(z.FRAMEBUFFER,Ct)}}},this.copyFramebufferToTexture=function(T,U,V=0){let q=Math.pow(2,-V),B=Math.floor(U.image.width*q),dt=Math.floor(U.image.height*q);Xt.setTexture2D(U,0),z.copyTexSubImage2D(z.TEXTURE_2D,V,0,0,T.x,T.y,B,dt),Tt.unbindTexture()},this.copyTextureToTexture=function(T,U,V,q=0){let B=U.image.width,dt=U.image.height,Mt=bt.convert(V.format),Et=bt.convert(V.type);Xt.setTexture2D(V,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment),U.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,q,T.x,T.y,B,dt,Mt,Et,U.image.data):U.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,q,T.x,T.y,U.mipmaps[0].width,U.mipmaps[0].height,Mt,U.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,q,T.x,T.y,Mt,Et,U.image),q===0&&V.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Tt.unbindTexture()},this.copyTextureToTexture3D=function(T,U,V,q,B=0){if(_.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let dt=Math.round(T.max.x-T.min.x),Mt=Math.round(T.max.y-T.min.y),Et=T.max.z-T.min.z+1,Ct=bt.convert(q.format),Ht=bt.convert(q.type),Lt;if(q.isData3DTexture)Xt.setTexture3D(q,0),Lt=z.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)Xt.setTexture2DArray(q,0),Lt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let Ut=z.getParameter(z.UNPACK_ROW_LENGTH),ve=z.getParameter(z.UNPACK_IMAGE_HEIGHT),rn=z.getParameter(z.UNPACK_SKIP_PIXELS),Re=z.getParameter(z.UNPACK_SKIP_ROWS),Fn=z.getParameter(z.UNPACK_SKIP_IMAGES),ge=V.isCompressedTexture?V.mipmaps[B]:V.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,ge.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ge.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,T.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,T.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,T.min.z),V.isDataTexture||V.isData3DTexture?z.texSubImage3D(Lt,B,U.x,U.y,U.z,dt,Mt,Et,Ct,Ht,ge.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Lt,B,U.x,U.y,U.z,dt,Mt,Et,Ct,ge.data):z.texSubImage3D(Lt,B,U.x,U.y,U.z,dt,Mt,Et,Ct,Ht,ge),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ut),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ve),z.pixelStorei(z.UNPACK_SKIP_PIXELS,rn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Re),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Fn),B===0&&q.generateMipmaps&&z.generateMipmap(Lt),Tt.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?Xt.setTextureCube(T,0):T.isData3DTexture?Xt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Xt.setTexture2DArray(T,0):Xt.setTexture2D(T,0),Tt.unbindTexture()},this.resetState=function(){E=0,w=0,S=null,Tt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Cc?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===So?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ic=class extends Bs{};ic.prototype.isWebGL1Renderer=!0;var io=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},so=class extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return ad("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=li()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ke=new I,ro=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),i=re(i,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Hs=class extends ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new mt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ss,Ps=new I,rs=new I,os=new I,as=new ot,Is=new ot,gd=new Yt,Pr=new I,Ls=new I,Ir=new I,Fh=new ot,Ra=new ot,kh=new ot,oo=class extends De{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",ss===void 0){ss=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sc(e,5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute("position",new ro(n,3,0,!1)),ss.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=ss,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),gd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-os.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Lr(Pr.set(-.5,-.5,0),os,o,rs,i,r),Lr(Ls.set(.5,-.5,0),os,o,rs,i,r),Lr(Ir.set(.5,.5,0),os,o,rs,i,r),Fh.set(0,0),Ra.set(1,0),kh.set(1,1);let a=t.ray.intersectTriangle(Pr,Ls,Ir,!1,Ps);if(a===null&&(Lr(Ls.set(-.5,.5,0),os,o,rs,i,r),Ra.set(0,1),a=t.ray.intersectTriangle(Pr,Ir,Ls,!1,Ps),a===null))return;let c=t.ray.origin.distanceTo(Ps);c<t.near||c>t.far||e.push({distance:c,point:Ps.clone(),uv:Pi.getInterpolation(Ps,Pr,Ls,Ir,Fh,Ra,kh,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Lr(s,t,e,n,i,r){as.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Is.x=r*as.x-i*as.y,Is.y=i*as.x+r*as.y):Is.copy(as),s.copy(t),s.x+=Is.x,s.y+=Is.y,s.applyMatrix4(gd)}var rc=class extends nn{constructor(t=null,e=1,n=1,i,r,o,a,c,l=Oe,h=Oe,d,u){super(null,o,a,c,l,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ao=class extends en{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},cs=new Yt,Bh=new Yt,Dr=[],Hh=new Zn,xx=new Yt,Ds=new ft,Ns=new Ni,Nn=class extends ft{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,xx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Hh.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ni),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Ns.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ds.geometry=this.geometry,Ds.material=this.material,Ds.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cs),Bh.multiplyMatrices(n,cs),Ds.matrixWorld=Bh,Ds.raycast(t,Dr);for(let o=0,a=Dr.length;o<a;o++){let c=Dr[o];c.instanceId=r,c.object=this,e.push(c)}Dr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ao(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(i*this.count),i,this.count,jh,Ln));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var xn=class extends nn{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},_n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);let h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ot:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new I,i=[],r=[],o=[],a=new I,c=new Yt;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new I)}r[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Fe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Fe(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Gs=class extends _n{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oc=class extends Gs{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Nr=new I,Ca=new Ic,Pa=new Ic,Ia=new Ic,ac=class extends _n{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new I){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Nr.subVectors(i[0],i[1]).add(i[0]),l=Nr);let d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Nr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Nr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ca.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,x,m),Pa.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,x,m),Ia.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ca.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Pa.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ia.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ca.calc(c),Pa.calc(c),Ia.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new I().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gh(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function _x(s,t){let e=1-s;return e*e*t}function vx(s,t){return 2*(1-s)*s*t}function yx(s,t){return s*s*t}function zs(s,t,e,n){return _x(s,t)+vx(s,e)+yx(s,n)}function Mx(s,t){let e=1-s;return e*e*e*t}function bx(s,t){let e=1-s;return 3*e*e*s*t}function Sx(s,t){return 3*(1-s)*s*s*t}function wx(s,t){return s*s*s*t}function Os(s,t,e,n,i){return Mx(s,t)+bx(s,e)+Sx(s,n)+wx(s,i)}var co=class extends _n{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(t,i.x,r.x,o.x,a.x),Os(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cc=class extends _n{constructor(t=new I,e=new I,n=new I,i=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Os(t,i.x,r.x,o.x,a.x),Os(t,i.y,r.y,o.y,a.y),Os(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lo=class extends _n{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends _n{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends _n{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(zs(t,i.x,r.x,o.x),zs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hc=class extends _n{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(zs(t,i.x,r.x,o.x),zs(t,i.y,r.y,o.y),zs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Gh(a,c.x,l.x,h.x,d.x),Gh(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},Vh=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:ac,CubicBezierCurve:co,CubicBezierCurve3:cc,EllipseCurve:Gs,LineCurve:lo,LineCurve3:lc,QuadraticBezierCurve:ho,QuadraticBezierCurve3:hc,SplineCurve:uo}),dc=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Vh[i.type]().fromJSON(i))}return this}},uc=class extends dc{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new lo(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ho(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new co(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new uo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){let l=new Gs(t,e,n,i,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fc=class s extends we{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Fe(i,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,d=new I,u=new ot,f=new I,g=new I,x=new I,m=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let v=0;v<=e;v++){let _=n+v*h*i,y=Math.sin(_),E=Math.cos(_);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*y,d.y=t[w].y,d.z=t[w].x*E,o.push(d.x,d.y,d.z),u.x=v/e,u.y=w/(t.length-1),a.push(u.x,u.y);let S=c[3*w+0]*y,P=c[3*w+1],L=c[3*w+0]*E;l.push(S,P,L)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,E=y,w=y+t.length,S=y+t.length+1,P=y+1;r.push(E,w,P),r.push(S,P,w)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},Un=class s extends fc{constructor(t=1,e=1,n=4,i=8){let r=new uc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new s(t.radius,t.length,t.capSegments,t.radialSegments)}},fo=class s extends we{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new I,h=new ot;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Kt=class s extends we{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function v(){let y=new I,E=new I,w=0,S=(e-t)/n;for(let P=0;P<=r;P++){let L=[],M=P/r,A=M*(e-t)+t;for(let O=0;O<=i;O++){let H=O/i,R=H*c+a,k=Math.sin(R),N=Math.cos(R);E.x=A*k,E.y=-M*n+m,E.z=A*N,d.push(E.x,E.y,E.z),y.set(k,S,N).normalize(),u.push(y.x,y.y,y.z),f.push(H,1-M),L.push(g++)}x.push(L)}for(let P=0;P<i;P++)for(let L=0;L<r;L++){let M=x[L][P],A=x[L+1][P],O=x[L+1][P+1],H=x[L][P+1];h.push(M,A,H),h.push(A,O,H),w+=6}l.addGroup(p,w,0),p+=w}function _(y){let E=g,w=new ot,S=new I,P=0,L=y===!0?t:e,M=y===!0?1:-1;for(let O=1;O<=i;O++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;let A=g;for(let O=0;O<=i;O++){let R=O/i*c+a,k=Math.cos(R),N=Math.sin(R);S.x=L*N,S.y=m*M,S.z=L*k,d.push(S.x,S.y,S.z),u.push(0,M,0),w.x=k*.5+.5,w.y=N*.5*M+.5,f.push(w.x,w.y),g++}for(let O=0;O<i;O++){let H=E+O,R=A+O;y===!0?h.push(R,R+1,H):h.push(R+1,R,H),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},An=class s extends Kt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vs=class s extends we{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new I,y=new I,E=new I;for(let w=0;w<e.length;w+=3)f(e[w+0],_),f(e[w+1],y),f(e[w+2],E),c(_,y,E,v)}function c(v,_,y,E){let w=E+1,S=[];for(let P=0;P<=w;P++){S[P]=[];let L=v.clone().lerp(y,P/w),M=_.clone().lerp(y,P/w),A=w-P;for(let O=0;O<=A;O++)O===0&&P===w?S[P][O]=L:S[P][O]=L.clone().lerp(M,O/A)}for(let P=0;P<w;P++)for(let L=0;L<2*(w-P)-1;L++){let M=Math.floor(L/2);L%2===0?(u(S[P][M+1]),u(S[P+1][M]),u(S[P][M])):(u(S[P][M+1]),u(S[P+1][M+1]),u(S[P+1][M]))}}function l(v){let _=new I;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new I;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;o.push(y,1-E)}g(),d()}function d(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],E=o[v+4],w=Math.max(_,y,E),S=Math.min(_,y,E);w>.9&&S<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new I,_=new I,y=new I,E=new I,w=new ot,S=new ot,P=new ot;for(let L=0,M=0;L<r.length;L+=9,M+=6){v.set(r[L+0],r[L+1],r[L+2]),_.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),w.set(o[M+0],o[M+1]),S.set(o[M+2],o[M+3]),P.set(o[M+4],o[M+5]),E.copy(v).add(_).add(y).divideScalar(3);let A=m(E);x(w,M+0,v,A),x(S,M+2,_,A),x(P,M+4,y,A)}}function x(v,_,y,E){E<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}},po=class s extends Vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var fi=class s extends Vs{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},mo=class s extends Vs{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},go=class s extends we{constructor(t=.5,e=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],c=[],l=[],h=[],d=t,u=(e-t)/i,f=new I,g=new ot;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,_=v,y=v+n+1,E=v+n+2,w=v+1;a.push(_,y,w),a.push(y,E,w)}}this.setIndex(a),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var cn=class s extends we{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new I,u=new I,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let w=E/e;d.x=-t*Math.cos(i+w*r)*Math.sin(o+_*a),d.y=t*Math.cos(o+_*a),d.z=t*Math.sin(i+w*r)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(w+y,1-_),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],E=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&f.push(_,y,w),(p!==n-1||c<Math.PI)&&f.push(y,E,w)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(x,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xo=class s extends we{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],c=[],l=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,v=(i+1)*f+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ae=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=id,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ur(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ex(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var _s=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pc=class extends _s{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Yl:r=t,a=2*e-n;break;case Zl:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yl:o=t,c=2*n-e;break;case Zl:o=1,c=n+i[1]-i[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+v*o[l+E]+_*o[c+E]+y*o[d+E];return r}},mc=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},gc=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fr:e=this.InterpolantFactoryMethodDiscrete;break;case kr:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return kr;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(i!==void 0&&Ex(i))for(let a=0,c=i.length;a!==c;++a){let l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(i)c=!0;else{let d=a*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=kr;var Ui=class extends Rn{};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Fr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends Rn{};xc.prototype.ValueTypeName="color";var _c=class extends Rn{};_c.prototype.ValueTypeName="number";var vc=class extends _s{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),l=t*a;for(let h=l+a;l!==h;l+=4)Le.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ws=class extends Rn{InterpolantFactoryMethodLinear(t){return new vc(this.times,this.values,this.getValueSize(),t)}};Ws.prototype.ValueTypeName="quaternion";Ws.prototype.DefaultInterpolation=kr;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Rn{};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Fr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends Rn{};yc.prototype.ValueTypeName="vector";var Mc=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Tx=new Mc,bc=class{constructor(t){this.manager=t!==void 0?t:Tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xs=class extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},_o=class extends Xs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},La=new Yt,Wh=new I,Xh=new I,vo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ks,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Wh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wh),Xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xh),e.updateMatrixWorld(),La.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sc=class extends vo{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=Wr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},yo=class extends Xs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Sc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wc=class extends vo{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mo=class extends Xs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new wc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Lc="\\[\\]\\.:\\/",Ax=new RegExp("["+Lc+"]","g"),Dc="[^"+Lc+"]",Rx="[^"+Lc.replace("\\.","")+"]",Cx=/((?:WC+[\/:])*)/.source.replace("WC",Dc),Px=/(WCOD+)?/.source.replace("WCOD",Rx),Ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),Lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),Dx=new RegExp("^"+Cx+Px+Ix+Lx+"$"),Nx=["material","materials","bones","map"],Ec=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ax,"")}static parseTrackName(t){let e=Dx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Ec;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var qs=new mt,te=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}get count(){return this.p.length/3}col(t){return typeof t=="number"||typeof t=="string"?(qs.set(t),qs.convertSRGBToLinear(),[qs.r,qs.g,qs.b]):t}tri(t,e,n,i,r,o,a,c){let l=this.col(c);for(let[h,d]of[[t,r],[e,o],[n,a]])this.p.push(h[0],h[1],h[2]),this.n.push(i[0],i[1],i[2]),this.u.push(d[0],d[1]),this.c.push(l[0],l[1],l[2])}quad(t,e,n,i,r,o=[[0,0],[1,0],[1,1],[0,1]],a=!1){a&&([t,e,n,i]=[i,n,e,t],o=[o[3],o[2],o[1],o[0]]);let c=e[0]-t[0],l=e[1]-t[1],h=e[2]-t[2],d=n[0]-t[0],u=n[1]-t[1],f=n[2]-t[2],g=l*f-h*u,x=h*d-c*f,m=c*u-l*d,p=Math.hypot(g,x,m)||1;g/=p,x/=p,m/=p;let v=[g,x,m];this.tri(t,e,n,v,o[0],o[1],o[2],r),this.tri(t,n,i,v,o[0],o[2],o[3],r)}quadUp(t,e,n){let i=t[1][0]-t[0][0],r=t[1][2]-t[0][2],o=t[2][0]-t[0][0],a=t[2][2]-t[0][2],c=r*o-i*a;if(Math.abs(c)<1e-9){let l=t[3][0]-t[0][0],h=t[3][2]-t[0][2];c=r*l-i*h}this.quad(t[0],t[1],t[2],t[3],e,n,c<0)}flat(t,e,n,i){let r=t.map(u=>[u[0],e,u[1]]),o=t.map(u=>i?i(u):[u[0]/8,-u[1]/8]),a=r[1][0]-r[0][0],c=r[1][2]-r[0][2],l=r[2][0]-r[0][0],h=r[2][2]-r[0][2];c*l-a*h<0&&(r.reverse(),o.reverse()),this.quad(r[0],r[1],r[2],r[3],n,o)}wall(t,e,n,i,r,o,a,c,l,h,d,u=0){let f=Math.hypot(n-t,i-e),g=[t,r,e],x=[n,r,i],m=[n,o,i],p=[t,o,e],v=[[u,r/l],[u+f/c,r/l],[u+f/c,o/l],[u,o/l]],_=-(i-e),y=n-t,E=(t+n)/2-h,w=(e+i)/2-d,S=-(i-e),P=n-t;S*E+P*w<0&&([g,x,m,p]=[x,g,p,m],v=[[u,r/l],[u+f/c,r/l],[u+f/c,o/l],[u,o/l]]),this.quad(g,x,m,p,a,v)}box(t,e,n,i,r,o,a,c,l=1,h=!0,d=!1){let u=Math.cos(a),f=Math.sin(a),g=i/2,x=o/2,m=(v,_)=>[t+v*u+_*f,n-v*f+_*u],p=[m(-g,-x),m(g,-x),m(g,x),m(-g,x)];for(let v=0;v<4;v++){let _=p[v],y=p[(v+1)%4];this.wall(_[0],_[1],y[0],y[1],e,e+r,c,l,l,t,n)}if(h&&this.flat(p,e+r,c,v=>[v[0]/l,v[1]/l]),d){let _=p.slice().reverse().map(y=>[y[0],e,y[1]]);this.quad(_[0],_[1],_[2],_[3],c)}return p}add(t,e,n){let i=t.index?t.toNonIndexed():t,r=i.attributes.position,o=i.attributes.normal,a=i.attributes.uv,c=this.col(n),l=new I,h=new Dt().getNormalMatrix(e),d=new I;for(let u=0;u<r.count;u++)l.fromBufferAttribute(r,u).applyMatrix4(e),this.p.push(l.x,l.y,l.z),o?(d.fromBufferAttribute(o,u).applyMatrix3(h).normalize(),this.n.push(d.x,d.y,d.z)):this.n.push(0,1,0),a?this.u.push(a.getX(u),a.getY(u)):this.u.push(0,0),this.c.push(c[0],c[1],c[2]);i!==t&&i.dispose()}build(){let t=new we;return t.setAttribute("position",new Wt(this.p,3)),t.setAttribute("normal",new Wt(this.n,3)),t.setAttribute("uv",new Wt(this.u,2)),t.setAttribute("color",new Wt(this.c,3)),t.computeBoundingSphere(),t.computeBoundingBox(),t}},It=(s=0,t=0,e=0,n=0,i=1,r=1,o=1,a=0,c=0)=>{let l=new Yt;return l.compose(new I(s,t,e),new Le().setFromEuler(new mn(a,n,c,"YXZ")),new I(i,r,o)),l};var Nc=new Map;function ln(s,t){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function hn(s,{repeat:t=!0,srgb:e=!0,aniso:n=4}={}){let i=new xn(s);return t&&(i.wrapS=i.wrapT=Di),e&&(i.colorSpace=ye),i.anisotropy=n,i.generateMipmaps=!0,i.minFilter=qn,i.needsUpdate=!0,i}function $e(s,t,e,n,i,r,o,a=1){s.fillStyle=n,s.fillRect(0,0,t,e);for(let c=0;c<r;c++){let l=(o()-.5)*i;s.fillStyle=l>0?`rgba(255,255,255,${l})`:`rgba(0,0,0,${-l})`;let h=a*(.5+o());s.fillRect(o()*t,o()*e,h,h)}}function Qe(s,t){return Nc.has(s)||Nc.set(s,t()),Nc.get(s)}var xd=()=>Qe("asphalt",()=>{let s=ln(256,256),t=s.getContext("2d");return $e(t,256,256,"#4a4d52",.16,9e3,ee(3),2),hn(s)}),_d=()=>Qe("concrete",()=>{let s=ln(256,256),t=s.getContext("2d");$e(t,256,256,"#b9b6ae",.1,6e3,ee(4),2),t.strokeStyle="rgba(60,55,50,0.35)",t.lineWidth=2;for(let e=0;e<=256;e+=64)t.beginPath(),t.moveTo(0,e),t.lineTo(256,e),t.stroke(),t.beginPath(),t.moveTo(e,0),t.lineTo(e,256),t.stroke();return hn(s)}),vd=()=>Qe("grass",()=>{let s=ln(512,512),t=s.getContext("2d"),e=ee(5);$e(t,512,512,"#c9c9c9",.22,26e3,e,2);for(let n=0;n<260;n++)t.fillStyle=`rgba(${e()<.5?"120,100,60":"255,255,230"},${.05+e()*.08})`,t.beginPath(),t.arc(e()*512,e()*512,6+e()*30,0,7),t.fill();return hn(s)});function yd(s){let t=`road-${s.oneway}-${s.lanes}-${s.median}`;return Qe(t,()=>{let e=2*s.hw,n=256/e,i=ln(256,256),r=i.getContext("2d");$e(r,256,256,"#45484d",.15,7e3,ee(s.lanes*7+s.oneway),2);let o=s.oneway?s.lanes:2*s.lanes,a=u=>u*n,c=256/12,l=(u,f,g,x)=>{if(r.fillStyle=g,!x)r.fillRect(a(u)-a(f)/2,0,a(f),256);else for(let m=0;m<12;m+=12)r.fillRect(a(u)-a(f)/2,m*c,a(f),3*c)},h=.6,d=e-.6;for(let u=0;u<o;u++){let f;s.oneway?f=h+u*3.5:f=u<s.lanes?h+u*3.5:h+s.lanes*3.5+s.median+(u-s.lanes)*3.5;for(let g of[.9,2.6])r.fillStyle="rgba(0,0,0,0.10)",r.fillRect(a(f+g)-a(.35),0,a(.7),256)}if(l(h+.15,.15,"#e8e6df"),l(d-.15,.15,"#e8e6df"),s.oneway)for(let u=1;u<s.lanes;u++)l(h+u*3.5,.13,"#efeee8",!0);else{let u=e/2;s.median?(l(u-s.median/2-.15,.15,"#e8c64a"),l(u+s.median/2+.15,.15,"#e8c64a")):(l(u-.14,.11,"#e6c14a"),l(u+.14,.11,"#e6c14a"));for(let f=1;f<s.lanes;f++)l(h+f*3.5,.13,"#efeee8",!0),l(d-f*3.5,.13,"#efeee8",!0)}return hn(i)})}var Md=()=>Qe("crosswalk",()=>{let s=ln(128,64),t=s.getContext("2d");t.clearRect(0,0,128,64);for(let e=0;e<128;e+=16)t.fillStyle="rgba(240,240,232,0.92)",t.fillRect(e+2,0,9,64);return hn(s)}),bd=()=>Qe("parking",()=>{let s=ln(256,256),t=s.getContext("2d");$e(t,256,256,"#55585c",.12,5e3,ee(8),2),t.fillStyle="rgba(235,235,225,0.85)";for(let e=0;e<256;e+=32)t.fillRect(e,0,3,110);for(let e=0;e<256;e+=32)t.fillRect(e,146,3,110);return hn(s)}),Sd=()=>Qe("water",()=>{let s=ln(256,256),t=s.getContext("2d"),e=ee(12);$e(t,256,256,"#3a6f86",.1,3e3,e,3),t.strokeStyle="rgba(255,255,255,0.12)";for(let n=0;n<70;n++){t.beginPath();let i=e()*256,r=e()*256;t.moveTo(i,r),t.quadraticCurveTo(i+10,r-3,i+20+e()*20,r),t.stroke()}return hn(s)}),wd=()=>Qe("runway",()=>{let s=ln(512,128),t=s.getContext("2d");$e(t,512,128,"#3f4246",.12,6e3,ee(14),2),t.fillStyle="#e9e9e2",t.fillRect(0,6,512,4),t.fillRect(0,118,512,4);for(let e=0;e<512;e+=64)t.fillRect(e,61,36,6);return hn(s)});function Eo(s,t,e,n){let o=256/t,a=256/e;for(let c=0;c<t;c++)for(let l=0;l<e;l++){let h=c*o+o*n.mx,d=l*a+a*n.my,u=o*(1-2*n.mx),f=a*(1-n.my-n.mb);n.draw(h,d,u,f,c,l)}}var Oi={office(s,t,e){$e(s,256,256,"#e4e7ea",.06,1500,e,2),s.fillStyle=t?"#000":"rgba(0,0,0,0)",Eo(s,2,1,{mx:.04,my:.18,mb:.12,draw:(n,i,r,o)=>{if(t){s.fillStyle=e()<.55?`rgba(255,${200+e()*40},${130+e()*60},1)`:"#000",s.fillRect(n,i,r,o);return}let a=s.createLinearGradient(n,i,n+r,i+o);a.addColorStop(0,"#2b4a63"),a.addColorStop(.5,"#6f93ad"),a.addColorStop(1,"#2a4256"),s.fillStyle=a,s.fillRect(n,i,r,o),s.fillStyle="rgba(255,255,255,0.25)",s.fillRect(n+r/2-1,i,2,o)}}),t||(s.fillStyle="rgba(0,0,0,0.12)",s.fillRect(0,252,256,4))},brick(s,t,e){if(t)s.fillStyle="#000",s.fillRect(0,0,256,256);else{$e(s,256,256,"#d6d0c8",.1,3e3,e,2),s.fillStyle="rgba(80,40,30,0.18)";for(let n=0;n<256;n+=8){s.fillRect(0,n,256,1);for(let i=n/8%2?0:12;i<256;i+=24)s.fillRect(i,n,1,8)}}Eo(s,2,1,{mx:.16,my:.2,mb:.1,draw:(n,i,r,o)=>{if(t){s.fillStyle=e()<.5?"#ffd69a":"#000",s.fillRect(n,i,r,o);return}s.fillStyle="#efeae0",s.fillRect(n-4,i-4,r+8,o+8),s.fillStyle="#2f3b44",s.fillRect(n,i,r,o),s.fillStyle="#efeae0",s.fillRect(n,i+o/2-2,r,4),s.fillRect(n+r/2-2,i,4,o)}})},stucco(s,t,e){t?(s.fillStyle="#000",s.fillRect(0,0,256,256)):$e(s,256,256,"#f2eee6",.08,2500,e,3),Eo(s,2,1,{mx:.2,my:.22,mb:.12,draw:(n,i,r,o)=>{if(t){s.fillStyle=e()<.45?"#ffcf8a":"#000",s.beginPath(),s.moveTo(n,i+o),s.lineTo(n,i+r/2),s.arc(n+r/2,i+r/2,r/2,Math.PI,0),s.lineTo(n+r,i+o),s.fill();return}let a=s.createLinearGradient(n,i,n,i+o);a.addColorStop(0,"#5f7180"),a.addColorStop(1,"#2c3740"),s.fillStyle=a,s.beginPath(),s.moveTo(n,i+o),s.lineTo(n,i+r/2),s.arc(n+r/2,i+r/2,r/2,Math.PI,0),s.lineTo(n+r,i+o),s.fill(),s.fillStyle="#6a4632",s.fillRect(n-6,i+o,r+12,6)}})},mission(s,t,e){Oi.stucco(s,t,e),t||(s.fillStyle="rgba(150,80,50,0.5)",s.fillRect(0,0,256,10))},shop(s,t,e){if(t){s.fillStyle="#000",s.fillRect(0,0,256,256),s.fillStyle="#ffe2a8",s.fillRect(12,70,232,170);return}$e(s,256,256,"#eeeae2",.06,1500,e,2);let n=s.createLinearGradient(0,70,0,240);n.addColorStop(0,"#5d7d92"),n.addColorStop(1,"#22303a"),s.fillStyle=n,s.fillRect(12,70,232,170),s.fillStyle="rgba(255,255,255,0.55)";for(let i=12;i<244;i+=58)s.fillRect(i,70,3,170);s.fillStyle="rgba(0,0,0,0.25)",s.fillRect(0,30,256,22)},house(s,t,e){t?(s.fillStyle="#000",s.fillRect(0,0,256,256)):$e(s,256,256,"#f3efe8",.07,2e3,e,3),Eo(s,1,1,{mx:.28,my:.3,mb:.22,draw:(n,i,r,o)=>{if(t){s.fillStyle=e()<.6?"#ffcf8a":"#000",s.fillRect(n,i,r,o);return}s.fillStyle="#fbfaf6",s.fillRect(n-7,i-7,r+14,o+14),s.fillStyle="#34414b",s.fillRect(n,i,r,o),s.fillStyle="#fbfaf6",s.fillRect(n+r/2-3,i,6,o),s.fillRect(n,i+o/2-3,r,6),s.fillStyle="#5b6a58",s.fillRect(n-20,i-7,12,o+14),s.fillRect(n+r+8,i-7,12,o+14)}})},warehouse(s,t,e){if(t){s.fillStyle="#000",s.fillRect(0,0,256,256),s.fillStyle="#ffeab8",s.fillRect(20,40,216,18);return}$e(s,256,256,"#e2e3e0",.05,1500,e,2),s.fillStyle="rgba(0,0,0,0.10)";for(let n=0;n<256;n+=8)s.fillRect(n,0,3,256);s.fillStyle="#7c8c96",s.fillRect(20,40,216,18),s.fillStyle="#9aa1a3",s.fillRect(60,150,136,106),s.fillStyle="rgba(0,0,0,0.2)";for(let n=150;n<256;n+=10)s.fillRect(60,n,136,2)},campus(s,t,e){Oi.brick(s,t,e)},clinic(s,t,e){if(t){s.fillStyle="#000",s.fillRect(0,0,256,256),s.fillStyle="#d8ecff",s.fillRect(0,60,256,110);return}$e(s,256,256,"#f6f8f8",.04,1200,e,2);let n=s.createLinearGradient(0,60,0,170);n.addColorStop(0,"#3f7aa6"),n.addColorStop(1,"#1f4766"),s.fillStyle=n,s.fillRect(0,60,256,110),s.fillStyle="rgba(255,255,255,0.6)";for(let i=0;i<256;i+=64)s.fillRect(i,60,3,110)},hospital(s,t,e){Oi.clinic(s,t,e)},hangar(s,t,e){Oi.warehouse(s,t,e)},apt(s,t,e){Oi.house(s,t,e)}};function Uc(s,t){return Qe(`fac-${s}-${t?1:0}`,()=>{let e=ln(256,256),n=e.getContext("2d");return(Oi[s]||Oi.stucco)(n,t,ee(s.length*31+(t?7:0))),hn(e)})}var Ed=()=>Qe("rooftile",()=>{let s=ln(256,256),t=s.getContext("2d"),e=ee(21);$e(t,256,256,"#d9d9d9",.12,2e3,e,2);for(let n=0;n<256;n+=16){t.fillStyle="rgba(0,0,0,0.28)",t.fillRect(0,n+13,256,3);for(let i=0;i<256;i+=16)t.fillStyle="rgba(255,255,255,0.12)",t.fillRect(i+3,n+2,6,10)}return hn(s)}),Td=()=>Qe("roofflat",()=>{let s=ln(256,256),t=s.getContext("2d");return $e(t,256,256,"#b8b8b4",.14,5e3,ee(22),3),hn(s)});function $s(s,{bg:t="#173a4c",fg:e="#ffffff",sub:n="",accent:i="#2ec4b6",icon:r=""}={}){return Qe(`sign-${s}-${t}-${n}-${r}`,()=>{let o=ln(512,128),a=o.getContext("2d");a.fillStyle=t,a.fillRect(0,0,512,128),a.fillStyle=i,a.fillRect(0,118,512,10);let c=20;r&&(a.fillStyle=i,a.fillRect(14,14,100,100),a.fillStyle="#fff",a.font="bold 80px sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(r,64,68),c=130),a.fillStyle=e,a.textAlign="left",a.textBaseline="middle";let l=52;for(a.font=`bold ${l}px sans-serif`;a.measureText(s).width>512-c-16&&l>20;)l-=2,a.font=`bold ${l}px sans-serif`;return a.fillText(s,c,n?50:64),n&&(a.font="26px sans-serif",a.globalAlpha=.8,a.fillText(n,c,96),a.globalAlpha=1),hn(o,{repeat:!1})})}var Ys=()=>Qe("logo9",()=>{let s=ln(256,256),t=s.getContext("2d");return t.clearRect(0,0,256,256),t.fillStyle="#2ec4b6",t.beginPath(),t.arc(128,128,120,0,7),t.fill(),t.fillStyle="#fff",t.font="bold 170px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("9",128,140),hn(s,{repeat:!1})});var gi=400,Oc={office:[8,3.6],brick:[8,3.6],stucco:[8,3.6],mission:[8,3.6],shop:[12,3.6],house:[5,3.6],apt:[5,3.6],warehouse:[12,0],hangar:[12,0],campus:[8,3.6],clinic:[8,3.6],hospital:[8,3.6]};function vn(s,t){let e=0,n=Math.hypot(s-Je.x,t-Je.z);if(n<Je.r){let c=1-n/Je.r;e+=Je.h*(c*c*(3-2*c))*(.85+.15*Math.sin(s*.05)*Math.cos(t*.06))}if(s<fn.x1+25&&s>fn.x0-25){let c=Math.min(1,Math.min(s-(fn.x0-25),fn.x1+25-s)/25);e-=2.2*c}let i=((s-ze.x)/ze.rx)**2+((t-ze.z)/ze.rz)**2;i<1.3&&(e-=1.6*Math.max(0,Math.min(1,(1.3-i)/.3)));let r=Math.max(0,St.x0-60-s,s-St.x1-60),o=Math.max(0,St.z0-60-t,t-St.z1-60),a=Math.hypot(r,o);if(a>0){let c=s>St.x1?1.8:1;e+=Math.min(260,a*.12*c)*(.7+.3*Math.sin(s*.004+t*.006)*Math.cos(t*.003))+Math.sin(s*.02)*Math.cos(t*.017)*Math.min(1,a/200)*14}return e}function Js(s,t){if(s<St.x0-80||s>St.x1+80||t<St.z0-80||t>St.z1+80)return[.68,.6,.42];if(Math.hypot(s-Je.x,t-Je.z)<Je.r){let n=Math.hypot(s-Je.x,t-Je.z)/Je.r;return[.62-.1*n,.55-.05*n,.42]}if(s<fn.x1+25)return[.58,.55,.42];for(let n of ar)if(s>n.x0&&s<n.x1&&t>n.z0&&t<n.z1)return[.42,.62,.3];let e=Pn(s,t);return e==="downtown"?[.8,.79,.76]:e==="industrial"?[.66,.62,.54]:e==="airport"?[.62,.6,.45]:e==="commercial"?[.66,.65,.58]:e==="campus"?[.46,.62,.34]:[.5,.62,.36]}var To=class{constructor(t,e,n){this.city=t,this.scene=e,this.q=n,this.root=new Qt,e.add(this.root),this.mats={},this.chunks=new Map,this.night=0,this._materials(),this._ground(),this._roads(),this._buildings(),this._trees(),this._props(),this._airport(),this._finish()}_materials(){let t=this.mats,e=n=>new ae(Object.assign({roughness:.9,metalness:0},n));t.ground=e({map:vd(),vertexColors:!0}),t.inter=e({map:xd(),color:14211288}),t.side=e({map:_d(),polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),t.park=e({map:bd()}),t.cross=e({map:Md(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),t.plain=e({vertexColors:!0,roughness:.8}),t.metal=e({vertexColors:!0,roughness:.45,metalness:.3}),t.water=e({map:Sd(),color:10471126,roughness:.12,metalness:.2}),t.roofFlat=e({map:Td(),vertexColors:!0}),t.roofTile=e({map:Ed(),vertexColors:!0,roughness:.75}),t.runway=e({map:wd()});for(let n of Object.keys(Oc))t["f_"+n]=e({map:Uc(n,!1),vertexColors:!0,roughness:n==="office"?.55:.88,emissive:16777215,emissiveMap:Uc(n,!0),emissiveIntensity:0});t.glow=new ke({vertexColors:!0})}gb(t,e,n){let i=Math.floor(e/gi)+","+Math.floor(n/gi)+"|"+t,r=this.chunks.get(i);return r||this.chunks.set(i,r=new te),r}_ground(){let t=new te,e=50,n=St.x0-2200,i=St.x1+2400,r=St.z0-2200,o=St.z1+2200,a=Math.ceil((i-n)/e),c=Math.ceil((o-r)/e),l=(f,g)=>[f,vn(f,g)-.02,g];for(let f=0;f<a;f++)for(let g=0;g<c;g++){let x=n+f*e,m=r+g*e,v=x>=St.x0-100&&x<St.x1+100&&m>=St.z0-100&&m<St.z1+100?2:1,_=e/v;for(let y=0;y<v;y++)for(let E=0;E<v;E++){let w=x+y*_,S=m+E*_,P=w+_,L=S+_,M=[l(w,S),l(P,S),l(P,L),l(w,L)],A=Js(w+_/2,S+_/2),O=(N,X)=>new I(vn(N-2,X)-vn(N+2,X),4,vn(N,X-2)-vn(N,X+2)).normalize().toArray(),H=[Js(w,S),Js(P,S),Js(P,L),Js(w,L)].map(N=>N||A),R=[O(w,S),O(P,S),O(P,L),O(w,L)],k=M.map(N=>[N[0]/24,-N[2]/24]);for(let[N,X,W]of[[0,2,1],[0,3,2]])for(let $ of[N,X,W])t.p.push(...M[$]),t.n.push(...R[$]),t.u.push(...k[$]),t.c.push(...H[$].map(Q=>Math.pow(Q,2.2)))}}let h=new ft(t.build(),this.mats.ground);h.receiveShadow=!0,h.name="ground",this.root.add(h);let d=new te;d.flat([[fn.x0,St.z0-600],[fn.x1,St.z0-600],[fn.x1,St.z1+600],[fn.x0,St.z1+600]],-.9,16777215,f=>[f[0]/30,-f[1]/30]);let u=[];for(let f=0;f<28;f++){let g=f/28*Math.PI*2;u.push([ze.x+Math.cos(g)*ze.rx*1.02,ze.z+Math.sin(g)*ze.rz*1.02])}for(let f=0;f<28;f++){let g=u[f],x=u[(f+1)%28];d.tri([ze.x,-.4,ze.z],[x[0],-.4,x[1]],[g[0],-.4,g[1]],[0,1,0],[ze.x/30,-ze.z/30],[x[0]/30,-x[1]/30],[g[0]/30,-g[1]/30],16777215)}this.water=new ft(d.build(),this.mats.water),this.water.receiveShadow=!0,this.root.add(this.water)}_roads(){let t=this.city,e=this.mats,n=new Map;for(let i of t.edges){let r=t.nodes[i.a],o=t.nodes[i.b],a=i.trimA,c=i.len-i.trimB;if(c<=a)continue;let l=-i.dz,h=i.dx,d=(x,m)=>[r.x+i.dx*x+l*m,r.z+i.dz*x+h*m],u=`${i.oneway}-${i.lanes}-${i.median}`;n.has(u)||n.set(u,{tex:yd(i),chunks:new Map});let f=n.get(u),g=Math.max(1,Math.ceil((c-a)/120));for(let x=0;x<g;x++){let m=a+(c-a)*x/g,p=a+(c-a)*(x+1)/g,v=r.x+i.dx*(m+p)/2,_=r.z+i.dz*(m+p)/2,y=Math.floor(v/gi)+","+Math.floor(_/gi),E=f.chunks.get(y);E||f.chunks.set(y,E=new te);let w=d(m,-i.hw),S=d(m,i.hw),P=d(p,i.hw),L=d(p,-i.hw);E.flat([w,S,P,L],.07,16777215,null);let M=E.u.length,A={l0:[0,m/12],r0:[1,m/12],r1:[1,p/12],l1:[0,p/12]},O={l0:w,r0:S,r1:P,l1:L};for(let H=0;H<6;H++){let R=E.p[(E.count-6+H)*3],k=E.p[(E.count-6+H)*3+2];for(let N in O)Math.abs(O[N][0]-R)<.001&&Math.abs(O[N][1]-k)<.001&&(E.u[M-12+H*2]=A[N][0],E.u[M-12+H*2+1]=A[N][1])}for(let H of[-1,1]){let R=H*i.hw,k=H*(i.hw+3.2);this.gb("side",v,_).flat([d(m,R),d(m,k),d(p,k),d(p,R)],.05,16777215,W=>[W[0]/6,-W[1]/6]);let N=d(m,R),X=d(p,R);this.gb("plain",v,_).wall(N[0],N[1],X[0],X[1],0,.16,10131343,4,4,r.x+i.dx*(m+p)/2-l*H*50,r.z+i.dz*(m+p)/2-h*H*50)}if(i.median){let H=this.gb("plain",v,_),R=i.median/2-.3;H.flat([d(m,-R),d(m,R),d(p,R),d(p,-R)],.22,7313996),H.wall(d(m,-R)[0],d(m,-R)[1],d(p,-R)[0],d(p,-R)[1],0,.22,11907494,4,4,r.x+i.dx*(m+p)/2,r.z+i.dz*(m+p)/2),H.wall(d(m,R)[0],d(m,R)[1],d(p,R)[0],d(p,R)[1],0,.22,11907494,4,4,r.x+i.dx*(m+p)/2,r.z+i.dz*(m+p)/2)}}}this.roadMeshes=[];for(let[,i]of n){let r=new ae({map:i.tex,roughness:.92});for(let[,o]of i.chunks){let a=new ft(o.build(),r);a.receiveShadow=!0,this.root.add(a),this.roadMeshes.push(a)}}for(let i of t.nodes){if(i.edges.length<2&&i.r===0){let f=t.edges[i.edges[0]].hw,g=this.gb("inter",i.x,i.z);for(let x=0;x<16;x++){let m=x/16*Math.PI*2,p=(x+1)/16*Math.PI*2;g.tri([i.x,.069,i.z],[i.x+Math.cos(p)*f,.069,i.z+Math.sin(p)*f],[i.x+Math.cos(m)*f,.069,i.z+Math.sin(m)*f],[0,1,0],[i.x/8,-i.z/8],[(i.x+Math.cos(p)*f)/8,-(i.z+Math.sin(p)*f)/8],[(i.x+Math.cos(m)*f)/8,-(i.z+Math.sin(m)*f)/8],16777215)}continue}let r=i.edges.map(u=>t.edges[u]).map(u=>({e:u,d:t.out(u,i.id)})).sort((u,f)=>Math.atan2(u.d[1],u.d[0])-Math.atan2(f.d[1],f.d[0])),o=[];for(let{e:u,d:f}of r){let g=-f[1],x=f[0];o.push([i.x+f[0]*i.r-g*u.hw,i.z+f[1]*i.r-x*u.hw]),o.push([i.x+f[0]*i.r+g*u.hw,i.z+f[1]*i.r+x*u.hw])}let a=this.gb("inter",i.x,i.z),c=this.gb("side",i.x,i.z),l=(u,f,g,x)=>{for(let m=0;m<f.length;m++){let p=f[m],v=f[(m+1)%f.length];u.tri([i.x,g,i.z],[v[0],g,v[1]],[p[0],g,p[1]],[0,1,0],[i.x/x,-i.z/x],[v[0]/x,-v[1]/x],[p[0]/x,-p[1]/x],16777215)}};l(a,o,.071,8);let h=o.map(u=>{let f=u[0]-i.x,g=u[1]-i.z,x=Math.hypot(f,g)||1;return[u[0]+f/x*3.2*1.3,u[1]+g/x*3.2*1.3]});l(c,h,.049,6);let d=Pn(i.x,i.z)==="downtown";for(let{e:u,d:f}of r){if(r.length<3)break;let g=-f[1],x=f[0],m=i.x+f[0]*(i.r-1.6),p=i.z+f[1]*(i.r-1.6);if(d||i.signal){let _=[m-g*u.hw,p-x*u.hw],y=[m+g*u.hw,p+x*u.hw],E=[_[0]+f[0]*3,_[1]+f[1]*3],w=[y[0]+f[0]*3,y[1]+f[1]*3];this.gb("cross",i.x,i.z).flat([_,y,w,E],.075,16777215,S=>[((S[0]-_[0])*g+(S[1]-_[1])*x)/2.6,(S[0]-_[0])*f[0]+(S[1]-_[1])*f[1]>1?1:0])}if((!u.oneway||u.oneway&&u.b===i.id)&&(i.signal||i.stops.includes(u.id))){let _=u.oneway?-u.hw+.6:u.median/2,y=u.hw-.6,E=d||i.signal?3.6:.6,w=[i.x+f[0]*(i.r+E),i.z+f[1]*(i.r+E)],S=(P,L)=>[w[0]-g*P+f[0]*L,w[1]-x*P+f[1]*L];this.gb("plain",i.x,i.z).flat([S(_,0),S(y,0),S(y,.5),S(_,.5)],.076,15658730)}}}}_buildings(){let t=this.city,e=ee(77);this.signs=[];for(let r of t.buildings){let o=r.style,a=Oc[o]||Oc.stucco,c=r.color||"#dddddd",l=t.corners(r),h=this.gb("f_"+o,r.x,r.z),d=a[1]||r.h;for(let S=0;S<4;S++){let P=l[S],L=l[(S+1)%4];h.wall(P[0],P[1],L[0],L[1],0,r.h,c,a[0],d,r.x,r.z)}let u=Math.cos(r.rot),f=Math.sin(r.rot),g=(S,P,L=0)=>[r.x+S*u+P*f,L,r.z-S*f+P*u],x=r.w/2,m=r.d/2;if(o==="house"||o==="apt"){let P=r.h,L=Math.min(r.w,r.d)*(o==="apt"?.2:.3),M=e()<.72?"#c0603f":e()<.5?"#6d6a66":"#8c5a45",A=x+.6,O=m+.6,H=Math.max(0,A-O),R=this.gb("roofTile",r.x,r.z),k=J=>{R.quadUp(J,M,[[0,0],[r.w/3,0],[r.w/3,2],[0,2]])},N=(J,gt,F)=>{R.quadUp([J,gt,F,F],M,[[0,0],[2,0],[1,2],[1,2]])};if(r.w>=r.d){let J=g(-H,0,P+L),gt=g(H,0,P+L);k([g(-A,-O,P),g(A,-O,P),gt,J].reverse()),k([g(A,O,P),g(-A,O,P),J,gt].reverse()),N(g(A,-O,P),g(A,O,P),gt),N(g(-A,O,P),g(-A,-O,P),J);let F=R}else{let J=O-A,gt=g(0,-J,P+L),F=g(0,J,P+L);k([g(A,-O,P),g(A,O,P),F,gt].reverse()),k([g(-A,O,P),g(-A,-O,P),gt,F].reverse()),N(g(A,O,P),g(-A,O,P),F),N(g(-A,-O,P),g(A,-O,P),gt)}let X=this.gb("plain",r.x,r.z),W=1.1;X.quad(g(-W/2,-m-.03,0),g(W/2,-m-.03,0),g(W/2,-m-.03,2.2),g(-W/2,-m-.03,2.2),e()<.5?"#6b4430":"#3c5a6e",void 0,!0);let $=-m-(t.edges[r.edge].hw,0)-this._setback(r),Q=this.gb("side",r.x,r.z);Q.flat([[...Ye(g,-.7,-m)],[...Ye(g,.7,-m)],[...Ye(g,.7,$)],[...Ye(g,-.7,$)]],.04,16777215,J=>[J[0]/4,-J[1]/4]);let Y=e()<.5?x-3.2:-x+.2;o==="house"&&Q.flat([[...Ye(g,Y,-m)],[...Ye(g,Y+3,-m)],[...Ye(g,Y+3,$)],[...Ye(g,Y,$)]],.035,16777215,J=>[J[0]/4,-J[1]/4]);continue}this.gb("roofFlat",r.x,r.z).flat(l,r.h,o==="warehouse"||o==="hangar"?"#c9ccce":"#a7a7a3",S=>[S[0]/10,-S[1]/10]);let v=this.gb("plain",r.x,r.z),_=Math.floor(r.w*r.d/500)+(e()<.5?1:0);for(let S=0;S<Math.min(6,_);S++){let P=g((e()-.5)*(r.w-4),(e()-.5)*(r.d-4));v.box(P[0],r.h,P[2],1.5+e()*2,1+e(),1.5+e()*1.5,r.rot,"#9da2a4")}if(o==="mission"||o==="stucco"||o==="clinic"||r.special){let S=this.gb("roofTile",r.x,r.z);for(let P=0;P<4;P++){let L=l[P],M=l[(P+1)%4],A=M[0]-L[0],O=M[1]-L[1],H=Math.hypot(A,O),R=A/H,k=O/H,N=(L[0]+M[0])/2-r.x,X=(L[1]+M[1])/2-r.z,W=Math.hypot(N,X)||1;if(o!=="mission"&&o!=="stucco")break;let $=(L[0]+M[0])/2+N/W*.3,Q=(L[1]+M[1])/2+X/W*.3;S.box($,r.h-.2,Q,H+.8,.6,1.2,Math.atan2(k,R)*-1,"#c4643f",2)}}if(r.name==="Old Mission Hotel"){let S=g(x*.55,-m*.3);v.box(S[0],r.h,S[2],7,12,7,r.rot,"#efe2c6"),this.gb("roofTile",r.x,r.z).box(S[0],r.h+12,S[2],8.5,.8,8.5,r.rot,"#c4643f",2);let P=new cn(3.6,16,8,0,Math.PI*2,0,Math.PI/2);this.gb("roofTile",r.x,r.z).add(P,It(S[0],r.h+12.8,S[2]),"#c06a45");let L=g(0,-m-1.2);v.box(L[0],0,L[2],r.w*.6,4.5,2,r.rot,"#e9dcc0")}if(r.name==="Civic Tower"){let S=g(0,0);v.box(S[0],r.h,S[2],r.w*.6,6,r.d*.6,r.rot,"#c8ccd0"),v.box(S[0],r.h+6,S[2],1.2,14,1.2,r.rot,"#888")}let y=o==="warehouse"||o==="hangar"?4:2.6;v.quad(g(-y/2,-m-.03,0),g(y/2,-m-.03,0),g(y/2,-m-.03,2.6),g(-y/2,-m-.03,2.6),"#2d3d48",void 0,!0);let E=["#2ec4b6","#e76f51","#264653","#e9c46a","#8d5a97","#c0392b","#2a9d8f"][Math.floor(e()*7)];if(o!=="warehouse"&&o!=="hangar"){let S=g(0,-m-1.1);v.box(S[0],2.9,S[2],Math.min(r.w*.7,y+4),.3,2.2,r.rot,r.kind==="restaurant"?E:"#3b4a52")}let w=this._setback(r);w>6&&(this.gb("park",r.x,r.z).flat([Ye(g,-x,-m-.5),Ye(g,x,-m-.5),Ye(g,x,-m-w+.2),Ye(g,-x,-m-w+.2)],.045,16777215,L=>{let M=(L[0]-r.x)*u-(L[1]-r.z)*f,A=(L[0]-r.x)*f+(L[1]-r.z)*u;return[M/8,A/12]}),this.gb("side",r.x,r.z).flat([Ye(g,-1.5,-m-.5),Ye(g,1.5,-m-.5),Ye(g,1.5,-m-w+.2),Ye(g,-1.5,-m-w+.2)],.05,16777215,L=>[L[0]/4,-L[1]/4])),(r.special||r.kind==="restaurant"||r.kind==="clinic"||r.kind==="hospital")&&this._sign(r,g,E)}let n=this.gb("plain",150,-315);n.add(new Kt(4,4,.4,8),It(150,.2,-315),"#e8e2d4");for(let r=0;r<8;r++){let o=r/8*Math.PI*2;n.box(150+Math.cos(o)*3.5,.4,-315+Math.sin(o)*3.5,.3,3,.3,0,"#f4f1ea")}n.add(new An(5,2.2,8),It(150,4.5,-315),"#2f5d50"),this.gb("side",-100,-45).flat([[-112,-165],[-88,-165],[-88,75],[-112,75]],.05,16777215,r=>[r[0]/3,-r[1]/3]),this.gb("plain",-100,-45).add(new Kt(3.2,3.6,.8,16),It(-100,.4,-45),"#d8cfbd"),this.gb("plain",-100,-45).add(new Kt(.5,.7,2.4,10),It(-100,1.2,-45),"#d8cfbd")}_setback(t){let e=this.city.edges[t.edge],n=this.city.nodes[e.a],i=n.x+e.dx*t.s,r=n.z+e.dz*t.s;return Math.hypot(t.x-i,t.z-r)-e.hw-3.2-t.d/2}_sign(t,e,n){let i=t.d/2,r=t.kind==="hospital"||t.kind==="clinic"||t.kind==="lab",o=t.kind==="hospital"?{bg:"#ffffff",fg:"#0d3b66",accent:"#1d6fd1",icon:"H",sub:"Emergency"}:r?{bg:"#ffffff",fg:"#13324a",accent:"#2a8fd6",icon:"+",sub:t.kind==="lab"?"Specimen receiving":"Clinic"}:t.kind==="depot"?{bg:"#0f2730",fg:"#ffffff",accent:"#2ec4b6",icon:"9",sub:"Ninefold Robotics"}:t.kind==="restaurant"?{bg:"#2b2118",fg:"#fff3dd",accent:n,sub:"Takeout and delivery"}:t.kind==="terminal"?{bg:"#14283a",fg:"#fff",accent:"#f4a261",sub:"Departures and arrivals"}:{bg:"#2d2a26",fg:"#fff",accent:"#c4643f"},a=$s(t.name,o),c=Math.min(t.w*.85,t.kind==="restaurant"||t.kind==="clinic"?9:16),l=c/4,h=t.kind==="hospital"||t.kind==="depot"||t.kind==="terminal"?t.h-l-.6:Math.min(t.h-l-.3,3.4),d=new ae({map:a,roughness:.6,emissive:16777215,emissiveMap:a,emissiveIntensity:.15}),u=new ft(new Be(c,l),d),f=e(0,-i-.08,h+l/2);if(u.position.set(f[0],f[1],f[2]),u.rotation.y=t.rot+Math.PI,this.root.add(u),this.signs.push(u),t.kind==="hospital"||t.kind==="depot"){let g=new ft(new Be(c*.8,l*.8),d),x=e(0,-i+2,t.h+l*.5);g.position.set(x[0],x[1],x[2]),g.rotation.y=t.rot+Math.PI,this.root.add(g),this.gb("plain",t.x,t.z).box(x[0],t.h,x[2],.4,l*.2,.4,t.rot,"#555")}}_trees(){let t=this.city,e=ee(31),n={palm:[],tree:[],shrub:[],rock:[]},i=(o,a,c=1.2)=>{if(t.roadClearance(o,a)<c||o<St.x0||o>St.x1||a<St.z0||a>St.z1)return!1;for(let l of t._bnear(o,a)){let h=Math.cos(l.rot),d=Math.sin(l.rot),u=o-l.x,f=a-l.z,g=u*h-f*d,x=u*d+f*h;if(Math.abs(g)<l.w/2+c&&Math.abs(x)<l.d/2+c)return!1}return!0};for(let o of t.edges){let a=t.nodes[o.a],c=Pn(a.x+o.dx*o.len/2,a.z+o.dz*o.len/2),l=o.name==="Magnolia Ave"||o.name==="Victoria Ave"?16:c==="downtown"?18:c==="residential"?22:34,h=o.name==="Magnolia Ave"||o.name==="Victoria Ave"||o.name==="University Ave"||o.name==="Market St";for(let d=o.trimA+6;d<o.len-o.trimB-6;d+=l*(.8+e()*.4))for(let u of[-1,1]){let f=o.hw+3.2+1.2,g=a.x+o.dx*d-o.dz*f*u,x=a.z+o.dz*d+o.dx*f*u;c==="industrial"&&e()<.6||i(g,x,.8)&&(h||e()<.18?n.palm:n.tree).push([g,x,.8+e()*.5])}if(o.median)for(let d=o.trimA+4;d<o.len-o.trimB-4;d+=14)n.palm.push([a.x+o.dx*d,a.z+o.dz*d,1.1+e()*.3])}for(let o of t.buildings){if(o.style!=="house"&&o.style!=="apt")continue;let a=Math.cos(o.rot),c=Math.sin(o.rot);for(let l=0;l<2;l++){let h=(e()-.5)*(o.w+6),d=l===0?-o.d/2-2-e()*3:o.d/2+2+e()*4,u=o.x+h*a+d*c,f=o.z-h*c+d*a;i(u,f,1)&&(e()<.25?n.palm:e()<.5?n.shrub:n.tree).push([u,f,.7+e()*.6])}}for(let o=0;o<520;o++){let a=ar[0],c=a.x0+e()*(a.x1-a.x0),l=a.z0+e()*(a.z1-a.z0);((c-ze.x)/ze.rx)**2+((l-ze.z)/ze.rz)**2<1.25||i(c,l)&&(e()<.2?n.palm:n.tree).push([c,l,.8+e()*.8])}for(let o=0;o<40;o++){let a=ar[1],c=a.x0+4+e()*(a.x1-a.x0-8),l=a.z0+4+e()*(a.z1-a.z0-8);Math.hypot(c-150,l+315)>9&&i(c,l)&&n.tree.push([c,l,.9+e()*.5])}for(let o=0;o<700;o++){let a=e()*Math.PI*2,c=Math.sqrt(e())*Je.r*.95,l=Je.x+Math.cos(a)*c,h=Je.z+Math.sin(a)*c;i(l,h)&&(e()<.45?n.rock:n.shrub).push([l,h,.7+e()*1.4])}for(let o=St.z0-400;o<St.z1+400;o+=13)for(let a of[fn.x0-14,fn.x1+12])e()<.7&&n.tree.push([a+(e()-.5)*16,o,.8+e()*.7]);for(let o=0;o<260;o++){let a=820+e()*420,c=-540+e()*440;i(a,c,2)&&n.tree.push([a,c,1+e()*.5])}for(let o=0;o<60;o++){let a=-112+e()*24,c=-160+e()*230;Math.abs(a+100)>3&&Math.abs(c+45)>6&&n.tree.push([a,c,.7+e()*.3])}for(let o=0;o<1600;o++){let a=St.x0-1800+e()*(St.x1-St.x0+3800),c=St.z0-1800+e()*(St.z1-St.z0+3600);a>St.x0-60&&a<St.x1+60&&c>St.z0-60&&c<St.z1+60||n.shrub.push([a,c,2+e()*3])}this.treePts=n;let r=zx();this.mats.leaf=new ae({vertexColors:!0,roughness:.85,side:Pe,emissive:1451023,emissiveIntensity:1});for(let o of Object.keys(n))this._instanced(r[o],o==="rock"?this.mats.plain:this.mats.leaf,n[o],e,o!=="rock"&&o!=="shrub",o)}_instanced(t,e,n,i,r,o){let a=new Map;for(let d of n){let u=Math.floor(d[0]/gi)+","+Math.floor(d[1]/gi),f=a.get(u);f||a.set(u,f=[]),f.push(d)}let c=new Yt,l=new Le,h=new mt;for(let[,d]of a){let u=new Nn(t,e,d.length);d.forEach((f,g)=>{l.setFromAxisAngle(new I(0,1,0),i()*Math.PI*2);let x=f[2];c.compose(new I(f[0],vn(f[0],f[1]),f[1]),l,new I(x,x*(o==="palm"?.9+i()*.35:1),x)),u.setMatrixAt(g,c),h.setHSL(o==="rock"?.08:.22+(i()-.5)*.08,o==="rock"?.1:.25,o==="rock"?.85:.88+i()*.12),u.setColorAt(g,h)}),u.castShadow=r,u.receiveShadow=!1,u.computeBoundingSphere(),this.root.add(u)}}_props(){let t=this.city,e=ee(41),n=[];for(let p of t.edges){if(p.kind!=="arterial"&&Pn(t.nodes[p.a].x,t.nodes[p.a].z)!=="downtown")continue;let v=t.nodes[p.a],_=1;for(let y=p.trimA+10;y<p.len-p.trimB-5;y+=38){let E=p.hw+.7;_=-_,n.push({x:v.x+p.dx*y-p.dz*E*_,z:v.z+p.dz*y+p.dx*E*_,ry:Math.atan2(p.dz*_,-p.dx*_)})}}let i=new te;i.add(new Kt(.09,.14,8,6),It(0,4,0),"#5d6366"),i.add(new ne(2.6,.12,.12),It(1.3,7.9,0),"#5d6366"),i.add(new ne(.7,.18,.35),It(2.5,7.8,0),"#4a4f52");let r=new ne(.55,.06,.28);r.translate(2.5,7.68,0),this.lampMat=new ke({color:7829367}),this._instancedXZ(i.build(),this.mats.metal,n.map(p=>[p.x,p.z,p.ry]),!0),this._instancedXZ(r,this.lampMat,n.map(p=>[p.x,p.z,p.ry]),!1),this.lightPts=n;let o=new te,a=[];this.lamps=[];for(let p of t.nodes)if(p.signal)for(let v of p.edges){let _=t.edges[v];if(_.oneway&&_.a===p.id)continue;let y=t.out(_,p.id),E=-y[1],w=y[0],S=p.x+y[0]*(p.r+1.5)-E*(_.hw+1.2),P=p.z+y[1]*(p.r+1.5)-w*(_.hw+1.2);o.add(new Kt(.16,.2,6.4,8),It(S,3.2,P),"#3d4245");let L=Math.min(_.hw*1.3,9),M=Math.atan2(-E,-w);o.add(new ne(.14,.14,L),It(S+E*L/2,6.2,P+w*L/2,Math.atan2(E,w)),"#3d4245");let A=S+E*L*.85,O=P+w*L*.85;a.push([A,O,Math.atan2(y[0],y[1])]);for(let H=0;H<3;H++)this.lamps.push({n:p.id,e:_.id,k:H,x:A+y[0]*.22,y:6-H*.34,z:O+y[1]*.22});p.lightCam&&o.box(S-E*.2,5.4,P-w*.2,.5,.35,.6,Math.atan2(y[0],y[1]),"#d9d2b0")}let c=new ft(o.build(),this.mats.metal);c.castShadow=!0,this.root.add(c);let l=new ne(.42,1.15,.3);l.translate(0,5.66,0),this._instancedXZ(l,new ae({color:2303786,roughness:.6}),a,!1);let h=new cn(.12,8,6);this.lampIM=new Nn(h,new ke({color:16777215}),this.lamps.length);let d=new Yt;this.lamps.forEach((p,v)=>{d.makeTranslation(p.x,p.y,p.z),this.lampIM.setMatrixAt(v,d),this.lampIM.setColorAt(v,new mt(2236962))}),this.lampIM.frustumCulled=!1,this.root.add(this.lampIM);let u=[];for(let p of t.nodes)for(let v of p.stops){let _=t.edges[v];if(_.oneway&&_.a===p.id)continue;let y=t.out(_,p.id),E=-y[1],w=y[0];u.push([p.x+y[0]*(p.r+.6)-E*(_.hw+.9),p.z+y[1]*(p.r+.6)-w*(_.hw+.9),Math.atan2(y[0],y[1])])}let f=new te;f.add(new Kt(.05,.05,2.6,5),It(0,1.3,0),"#8c9093"),this._instancedXZ(f.build(),this.mats.metal,u,!1);let g=new fo(.42,8);g.rotateZ(Math.PI/8),g.translate(0,2.45,.05),this._instancedXZ(g,new ae({map:Ux(),roughness:.5}),u,!1);let x=new te;for(let p of t.speedCams){let v=t.edges[p.edge];x.add(new Kt(.12,.16,4.2,8),It(p.x,2.1,p.z),"#4b5054"),x.box(p.x,4.2,p.z,.6,.55,.9,Math.atan2(v.dx,v.dz),"#e2d48a"),x.box(p.x,3.1,p.z,.05,.6,.9,Math.atan2(v.dx,v.dz),"#f3f3ef")}let m=new ft(x.build(),this.mats.metal);m.castShadow=!0,this.root.add(m)}_instancedXZ(t,e,n,i){if(!n.length)return null;let r=new Map;for(let h of n){let d=Math.floor(h[0]/gi)+","+Math.floor(h[1]/gi),u=r.get(d);u||r.set(d,u=[]),u.push(h)}let o=new Yt,a=new Le,c=new I(0,1,0),l=new I(1,1,1);for(let[,h]of r){let d=new Nn(t,e,h.length);h.forEach((u,f)=>{a.setFromAxisAngle(c,u[2]||0),o.compose(new I(u[0],0,u[1]),a,l),d.setMatrixAt(f,o)}),d.castShadow=i,d.computeBoundingSphere(),this.root.add(d)}}_airport(){let t=this.gb("runway",-700,1620),e=ml;t.flat([[e.x0,e.z-e.w/2],[e.x1,e.z-e.w/2],[e.x1,e.z+e.w/2],[e.x0,e.z+e.w/2]],.05,16777215,o=>[(o[0]-e.x0)/80,(o[1]-(e.z-e.w/2))/e.w]);let n=this.gb("inter",-700,1560);n.flat([[e.x0+60,1555],[e.x1-60,1555],[e.x1-60,1573],[e.x0+60,1573]],.045,16777215,o=>[o[0]/8,-o[1]/8]);for(let o of[-1080,-820,-560,-380])n.flat([[o-8,1530],[o+8,1530],[o+8,1600],[o-8,1600]],.046,16777215,a=>[a[0]/8,-a[1]/8]);let i=this.gb("plain",-700,1560);i.add(new Kt(2.4,3,24,12),It(-470,12,1520),"#dfe2e3"),i.add(new Kt(4.4,3.6,4,12),It(-470,26,1520),"#3f6176"),i.add(new Kt(4.8,4.8,.6,12),It(-470,28.3,1520),"#dfe2e3");let r=ee(55);for(let o=0;o<9;o++){let a=-1150+o*60+r()*10,c=1585+o%2*6,l=Math.PI/2+(r()-.5)*.3,h=["#f4f4f0","#e9eef2","#f2ece2"][o%3],d=["#c0392b","#1d6fd1","#2ec4b6","#f4a261"][o%4];i.add(new Kt(.7,.45,8,10),It(a,1.4,c,l,1,1,1,0,Math.PI/2),h),i.box(a,1.5,c,.35,.12,10,l,d),i.box(a+Math.sin(l)*-3.6,1.8,c+Math.cos(l)*-3.6,.3,.1,3.6,l,d),i.box(a+Math.sin(l)*-3.8,1.6,c+Math.cos(l)*-3.8,1.4,1.4,.1,l,h)}i.add(new Kt(.08,.08,6,6),It(-300,3,1650),"#ddd"),i.add(new An(.5,2.6,8,1,!0),It(-298.6,5.6,1650,0,1,1,1,0,Math.PI/2),"#f28c28")}_finish(){for(let[t,e]of this.chunks){let n=t.split("|")[1],i=this.mats[n]||this.mats.plain,r=new ft(e.build(),i);r.receiveShadow=!0,r.castShadow=n.startsWith("f_")||n==="roofTile"||n==="plain",r.name=n,this.root.add(r)}this.chunks.clear()}update(t,e,n){let i=this.city;if(!this._lt||t-this._lt>.2){this._lt=t;let r=new mt;for(let o=0;o<this.lamps.length;o++){let a=this.lamps[o];if(n&&Math.abs(a.x-n.x)>500||n&&Math.abs(a.z-n.z)>500)continue;let c=i.signal(i.nodes[a.n],i.edges[a.e],t),l=i.nodes[a.n].glitch,h=a.k===0&&c==="r"||a.k===1&&c==="y"||a.k===2&&c==="g";l&&(h=Math.sin(t*13+a.k*2+a.n)>.3);let d=l?[16727538,10181887,3065087][a.k]:[16722458,16757274,3014522][a.k];r.set(h?d:1973790),h&&r.multiplyScalar(1.6),this.lampIM.setColorAt(o,r)}this.lampIM.instanceColor.needsUpdate=!0}if(this.night!==e){this.night=e;for(let r of Object.keys(this.mats))r.startsWith("f_")&&(this.mats[r].emissiveIntensity=e*1.1);this.lampMat.color.setScalar(.45+e*.55).multiply(new mt(e>.3?16769702:16777215));for(let r of this.signs)r.material.emissiveIntensity=.15+e*.8}this.mats.water.map.offset.set(t*.004,t*.013)}};function Ye(s,t,e){let n=s(t,e);return[n[0],n[2]]}function Ux(){return Qe("stop",()=>{let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");t.fillStyle="#c62828",t.fillRect(0,0,128,128),t.fillStyle="#fff",t.font="bold 40px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("STOP",64,66);let e=new xn(s);return e.colorSpace=ye,e})}function zx(){let s=new te;for(let i=0;i<3;i++)s.add(new Kt(.19-i*.02,.25-i*.02,3.2,5,1,!0),It(Math.sin(i*.5)*.3,1.6+i*3.1,0,0,1,1,1,0,-.06),"#a3845d");for(let i=0;i<9;i++){let r=i/9*Math.PI*2+i%2*.2,o=Math.cos(r),a=Math.sin(r),c=[.45,9.3,0],l=[c[0]+o*2.2,c[1]+.55,c[2]+a*2.2],h=[c[0]+o*4.2,c[1]-.9-i%3*.3,c[2]+a*4.2],d=.15,u=.62,f=.08,g=-a,x=o,m=i%2?"#5f9e4a":"#72b257",p=(v,_,y,E)=>{let w=[[v[0]-g*_,v[1],v[2]-x*_],[v[0]+g*_,v[1],v[2]+x*_],[y[0]+g*E,y[1],y[2]+x*E],[y[0]-g*E,y[1],y[2]-x*E]];s.quadUp(w,m)};p(c,d,l,u),p(l,u,h,f)}s.add(new mo(.5,0),It(.45,9.3,0),"#5f5a2e");let t=new te;t.add(new Kt(.18,.28,3,5,1,!0),It(0,1.5,0),"#8a6a4c"),t.add(new fi(2.5,0),It(0,4.6,0,0,1,.85,1),"#6a9e48"),t.add(new fi(1.8,0),It(1.1,5.5,.6,.7),"#7aae52");let e=new te;e.add(new fi(.9,0),It(0,.6,0,0,1,.75,1),"#7a9a50");let n=new te;return n.add(new po(1,0),It(0,.4,0,.3,1.3,.7,1),"#9b8f80"),{palm:s.build(),tree:t.build(),shrub:e.build(),rock:n.build()}}function Ad(s,t){let e=t.quality==="auto"?Ox():t.quality,n=new Bs({canvas:s,antialias:e!=="low",powerPreference:"high-performance",stencil:!1});n.setPixelRatio(Math.min(window.devicePixelRatio||1,e==="high"?2:e==="medium"?1.5:1)),n.outputColorSpace=ye,n.toneMapping=Ac,n.toneMappingExposure=1.05,n.shadowMap.enabled=e!=="low",n.shadowMap.type=Tc;let i=new so,r=new Xe(62,1,.3,5200),o=new _o(13624319,9075290,.9);i.add(o);let a=new Mo(16773596,2.6);a.castShadow=e!=="low";let c=e==="high"?2048:1024;a.shadow.mapSize.set(c,c);let l=e==="high"?95:75;Object.assign(a.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:10,far:600}),a.shadow.bias=-4e-4,a.shadow.normalBias=.6,i.add(a),i.add(a.target);let h=Fx();i.add(h);let d=new yo(16773328,0,75,.62,.55,0);d.castShadow=!1,i.add(d),i.add(d.target),i.fog=new io(13622760,250,2600);let u={renderer:n,scene:i,camera:r,hemi:o,sun:a,sky:h,head:d,quality:e,W:1,H:1,night:0};return u.resize=(f,g)=>{u.W=f,u.H=g,n.setSize(f,g,!1),r.aspect=f/g,r.updateProjectionMatrix()},u.setTime=(f,g=0,x)=>{let m=g>.5?.35:.25+Math.sin(Math.PI*(.12+f*.8))*.95,p=-.9+f*2.2,v=new I(Math.cos(p)*Math.cos(m),Math.sin(m),Math.sin(p)*Math.cos(m)).normalize(),_=Math.max(0,1-m/.55),y=new mt(16774112).lerp(new mt(16757611),_*.8);a.color.copy(g?new mt(9414399):y),a.intensity=g?.75:2.2+m*.8-_*.6,o.intensity=g?1.1:.85-_*.15,o.color.set(g?6452400:13624319),o.groundColor.set(g?3814470:9075290),u.night=g;let E=g?new mt(1777984):new mt(13951982).lerp(new mt(16171930),_*.85),w=g?new mt(329487):new mt(6133206).lerp(new mt(7046852),_*.4);h.material.uniforms.top.value.copy(w),h.material.uniforms.horizon.value.copy(E),h.material.uniforms.sunDir.value.copy(v),h.material.uniforms.sunCol.value.copy(g?new mt(14673663):y),h.material.uniforms.night.value=g,i.fog.color.copy(E),i.fog.near=g?120:350,i.fog.far=g?1300:3600,u.sunDir=v,x&&u.follow(x),n.toneMappingExposure=g?1.25:1.05},u.follow=f=>{let g=u.sunDir||new I(.4,.8,.3);if(a.position.set(f.x+g.x*300,g.y*300,f.z+g.z*300),a.target.position.set(f.x,0,f.z),d.intensity=u.night?9:0,u.night&&f.h!==void 0){let x=Math.sin(f.h),m=Math.cos(f.h);d.position.set(f.x+x*1.8,1.1,f.z+m*1.8),d.target.position.set(f.x+x*26,0,f.z+m*26)}},u.render=()=>{h.position.copy(r.position),n.render(i,r)},u.setTime(.2,0),u}function Ox(){let s=typeof navigator<"u"&&navigator.userAgent||"";return/iPad|iPhone|Macintosh/.test(s),"high"}function Fx(){let s=new cn(3800,32,16),t=new gn({side:qe,depthWrite:!1,fog:!1,uniforms:{top:{value:new mt(6133206)},horizon:{value:new mt(13951982)},sunDir:{value:new I(0,1,0)},sunCol:{value:new mt(16777215)},night:{value:0}},vertexShader:"varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunCol; uniform float night; varying vec3 vP;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
      void main(){ float y = max(vP.y, 0.0); vec3 c = mix(horizon, top, pow(y, 0.55));
        float s = max(dot(normalize(vP), normalize(sunDir)), 0.0);
        c += sunCol * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.25) * (1.0 - night * 0.6);
        if (night > 0.0) { vec2 q = floor(vP.xz / (vP.y + 0.2) * 220.0); float st = step(0.997, h(q)) * smoothstep(0.05, 0.4, y); c += vec3(st) * night; }
        if (vP.y < 0.0) c = horizon * 0.9;
        gl_FragColor = vec4(c, 1.0); }`}),e=new ft(s,t);return e.frustumCulled=!1,e.renderOrder=-1,e}var kx=2.85;var Ao=class{constructor(){this.x=0,this.z=0,this.h=0,this.vx=0,this.vz=0,this.v=0,this.steer=0,this.yaw=0,this.reverse=!1,this.pedal=0,this.slip=0,this.aLong=0,this.aLat=0,this.up={motor:0,steer:0},this.solid=!0}get dir(){return[Math.sin(this.h),Math.cos(this.h)]}place(t,e,n){this.x=t,this.z=e,this.h=n,this.vx=this.vz=0,this.v=0,this.steer=0,this.yaw=0}step(t,e,n,i){let[r,o]=this.dir,a=-o,c=r,l=this.vx*r+this.vz*o,h=this.vx*a+this.vz*c,d=Math.abs(l),u=1+this.up.motor*.13,f=this.up.steer,g=.6/(1+d/(11+f*1.5)),x=2.6+f*.4,m=e*g;this.steer+=Math.max(-x*t,Math.min(x*t,m-this.steer)),this.pedal=n;let p=0,v=Math.min(i,40+this.up.motor*2.2),_=this.reverse?-1:1,y=l*_;if(n>.12){let O=(n-.12)/.88,H=7.2*u*Math.min(1,15/Math.max(5,y)),R=this.reverse?Math.min(v,7):v;y<R?p=H*O*Math.min(1,(R-y)/2.5+.15):p=-Math.min(3.5,(y-R)*1.5),y<-.3&&(p=7)}else{let O=n>.02?1.6:4.6;p=-Math.sign(y)*Math.min(O,Math.abs(y)/t)}p-=Math.sign(y)*(55e-5*y*y+.12),Math.abs(y)<.05&&n<=.12&&(l=0,p=0),l+=p*_*t,this.aLong=p;let E=(8.8+f*.5)*t;Math.abs(h)<=E?(h=0,this.slip=Math.max(0,this.slip-t*3)):(h-=Math.sign(h)*E,this.slip=Math.min(1,Math.abs(h)/4));let w=l*Math.tan(this.steer)/kx,S=(9.4+f*.5)/Math.max(2,Math.abs(l))*1.12;Math.abs(w)>S&&(h-=Math.sign(w)*Math.sign(l)*(Math.abs(w)-S)*Math.abs(l)*t*.55,w=Math.sign(w)*S),this.yaw=w,this.aLat=l*w,this.h-=w*t;let[P,L]=this.dir,M=-L,A=P;this.vx=P*l+M*h,this.vz=L*l+A*h,this.x+=this.vx*t,this.z+=this.vz*t,this.v=l,this.x<St.x0+5&&(this.x=St.x0+5,this.vx=Math.abs(this.vx)*.2),this.x>St.x1-5&&(this.x=St.x1-5,this.vx=-Math.abs(this.vx)*.2),this.z<St.z0+5&&(this.z=St.z0+5,this.vz=Math.abs(this.vz)*.2),this.z>St.z1-5&&(this.z=St.z1-5,this.vz=-Math.abs(this.vz)*.2)}circles(){let[t,e]=this.dir;return[-1.45,0,1.45].map(n=>[this.x+t*n,this.z+e*n])}collide(t,e){let n=null,i=1.08,r=(o,a,c,l,h)=>{this.x+=o*c,this.z+=a*c;let d=this.vx*o+this.vz*a;if(d<0){this.vx-=(1+.25)*d*o,this.vz-=(1+.25)*d*a,this.vx*=.92,this.vz*=.92;let[f,g]=this.dir;this.v=this.vx*f+this.vz*g;let x=-d;(!n||x>n.speed)&&(n={speed:x,what:l,other:h})}};for(let o=0;o<2;o++)for(let[a,c]of this.circles()){for(let l of t){if(Math.abs(l.x-a)>l.w+l.d+4||Math.abs(l.z-c)>l.w+l.d+4)continue;let h=cr(l,a,c,i);h&&r(h.nx,h.nz,h.depth,l.barrier?"barrier":"building",l)}for(let l of e){if(Math.abs(l.x-a)>8||Math.abs(l.z-c)>8)continue;let h=l.L/2-1;for(let d of[-h,0,h]){let u=l.x+l.hx*d,f=l.z+l.hz*d,g=a-u,x=c-f,m=Math.hypot(g,x),p=i+1;if(m<p&&m>1e-4){let v=(this.vx-l.hx*l.v)*(g/m)+(this.vz-l.hz*l.v)*(x/m);r(g/m,x/m,p-m,"car",l),n&&n.other===l&&(n.speed=Math.max(n.speed,-v))}}}}return n}},Fc=s=>Math.abs(s)/Mn;var Me=s=>new ae(Object.assign({roughness:.6,metalness:.1},s));function Rd(){let s=new Qt,t=new te,e=new te,n=new te,i=1.96,r=2.35,o=[[-r,.42,.72],[-r+.15,.34,1],[-1.2,.3,1.05],[1.2,.3,1.02],[r-.25,.34,.86],[r,.45,.66]];for(let R=0;R<o.length-1;R++){let[k,N,X]=o[R],[W,$,Q]=o[R+1],Y=i/2,J=i/2;t.quadUp,t.quad([Y,N,k],[J,$,W],[J,$+Q,W],[Y,N+X,k],"#f4f6f7",void 0,!0),t.quad([-Y,N,k],[-J,$,W],[-J,$+Q,W],[-Y,N+X,k],"#f4f6f7"),t.quad([-Y+.05,N+X,k],[Y-.05,N+X,k],[J-.05,$+Q,W],[-J+.05,$+Q,W],"#f4f6f7",void 0,!0)}t.quad([-i/2,.42,-r],[i/2,.42,-r],[i/2,1.14,-r],[-i/2,1.14,-r],"#e9ecee"),t.quad([-i/2,.45,r],[i/2,.45,r],[i/2,1.11,r],[-i/2,1.11,r],"#e9ecee",void 0,!0);let a=[[-1.85,1.3,.86],[-1.2,1.36,.82],[.9,1.36,.82],[1.45,1.36,.86]],c=1.95;e.quad([.86,1.3,-1.85],[.82,1.36,1.45],[.7,c,.85],[.72,c,-1.45],"#33505f"),e.quad([-.86,1.3,-1.85],[-.82,1.36,1.45],[-.7,c,.85],[-.72,c,-1.45],"#33505f",void 0,!0),e.quad([-.82,1.36,1.45],[.82,1.36,1.45],[.7,c,.85],[-.7,c,.85],"#33505f",void 0,!0),e.quad([-.86,1.3,-1.85],[.86,1.3,-1.85],[.72,c,-1.45],[-.72,c,-1.45],"#33505f"),t.quad([-.72,c,-1.45],[.72,c,-1.45],[.7,c,.85],[-.7,c,.85],"#f4f6f7",void 0,!0);for(let R of[-1,1])t.quad([R*.985,.78,-2.2],[R*.985,.78,2.1],[R*.985,.92,2.1],[R*.985,.92,-2.2],"#2ec4b6",void 0,R>0),n.quad([R*.99,.3,-2],[R*.99,.3,2],[R*.99,.5,2],[R*.99,.5,-2],"#2b3135",void 0,R>0);n.box(0,.36,r-.02,1.7,.24,.1,0,"#2b3135"),n.box(0,.36,-r+.02,1.7,.24,.1,0,"#2b3135");let l=Pe,h=new ft(t.build(),Me({vertexColors:!0,roughness:.35,metalness:.15,side:l})),d=new ft(e.build(),Me({vertexColors:!0,roughness:.12,metalness:.2,side:l,emissive:727072,emissiveIntensity:.6})),u=new ft(n.build(),Me({vertexColors:!0,roughness:.8,side:l}));for(let R of[h,d,u])R.castShadow=!0,s.add(R);let f=new ft(new Kt(.26,.3,.22,16),Me({color:2304301,roughness:.3}));f.position.set(0,c+.11,-.1),s.add(f);let g=new ft(new Kt(.22,.22,.16,12),Me({color:3065014,emissive:3065014,emissiveIntensity:.8,roughness:.2}));g.position.set(0,c+.3,-.1),s.add(g);for(let[R,k]of[[.75,1.6],[-.75,1.6],[.75,-1.9],[-.75,-1.9]]){let N=new ft(new cn(.08,8,6),Me({color:1118481,roughness:.1}));N.position.set(R,1.32,k),s.add(N)}let x=new ae({map:Ys(),transparent:!0,roughness:.4});for(let R of[-1,1]){let k=new ft(new Be(.55,.55),x);k.position.set(R*1,1.15,-.2),k.rotation.y=R*Math.PI/2,s.add(k)}let m=new ft(new Be(.7,.7),x);m.rotation.x=-Math.PI/2+.12,m.position.set(0,1.18,1.75),s.add(m);let p=document.createElement("canvas");p.width=256,p.height=128;let v=p.getContext("2d");v.fillStyle="#f7f7f2",v.fillRect(0,0,256,128),v.strokeStyle="#1f3a7a",v.lineWidth=6,v.strokeRect(4,4,248,120),v.fillStyle="#c0392b",v.font="italic bold 22px serif",v.textAlign="center",v.fillText("California",128,30),v.fillStyle="#1f3a7a",v.font="bold 60px sans-serif",v.fillText("9PXD900",128,96);let _=new xn(p);_.colorSpace=ye;let y=new ft(new Be(.52,.26),new ae({map:_,roughness:.5}));y.position.set(0,.62,-r-.03),y.rotation.y=Math.PI,s.add(y);let E=Me({color:16777215,emissive:16774358,emissiveIntensity:1.2}),w=Me({color:5570560,emissive:16718362,emissiveIntensity:.6}),S=new ft(new ne(1.6,.07,.05),E);S.position.set(0,1,r+.01),s.add(S);let P=new ft(new ne(1.75,.09,.05),w);P.position.set(0,1.04,-r-.01),s.add(P);let L=[],M=new Kt(.38,.38,.26,18);M.rotateZ(Math.PI/2);let A=new Kt(.24,.24,.27,6);A.rotateZ(Math.PI/2);let O=Me({color:1842206,roughness:.9}),H=Me({color:12568009,metalness:.7,roughness:.3});for(let[R,k]of[[.86,1.48],[-.86,1.48],[.86,-1.42],[-.86,-1.42]]){let N=new Qt;N.position.set(R,.38,k);let X=new Qt;X.add(new ft(M,O)),X.add(new ft(A,H)),X.children[0].castShadow=!0,N.add(X),s.add(N),L.push({piv:N,w:X,front:k>0})}return s.userData={wheels:L,spin:g,tail:w,head:E,plate:y},s}function Cd(){let s={},t=(e,n,i,r,o,a={})=>{let c=new te,l="#ffffff",h="#1b2229",d="#151515",u="#2a2d30";c.box(0,.32,0,i,r,n,0,l);let[f,g,x]=o;a.pickup?(c.box(0,.32+r,f+(g-f)/2,i*.94,x,g-f,0,l),c.box(0,.32+r+.02,f+(g-f)/2,i*.95,x*.7,(g-f)*.9,0,h)):(c.box(0,.32+r,(f+g)/2,i*.88,x,g-f,0,l),c.box(0,.32+r+x*.18,(f+g)/2,i*.9,x*.62,(g-f)*.96,0,h,1,!1)),c.box(0,.32+r*.62,n/2+.01,i*.8,.12,.04,0,"#fffbe8"),c.box(0,.32+r*.62,-n/2-.01,i*.85,.14,.04,0,"#c81f1f"),c.box(0,.25,n/2+.02,i*.95,.2,.06,0,u),c.box(0,.25,-n/2-.02,i*.95,.2,.06,0,u);let m=new Kt(.34,.34,.24,10);m.rotateZ(Math.PI/2);for(let[p,v]of[[i/2-.1,n/2-.75],[-i/2+.1,n/2-.75],[i/2-.1,-n/2+.75],[-i/2+.1,-n/2+.75]])c.add(m,It(p,.34,v),d);if(a.bus)for(let p=-n/2+1;p<n/2-1.5;p+=1.6)for(let v of[-1,1])c.box(v*(i/2+.01),.32+r*.55,p,.02,r*.35,1.2,0,h,1,!1);s[e]={geo:c.build(),L:n,W:i}};return t("sedan",4.6,1.8,.72,[-1.3,.9,.62]),t("suv",4.8,1.95,.95,[-2,1,.72]),t("pickup",5.4,2,.9,[-.3,1.2,.72],{pickup:!0}),t("van",5.2,2,1.75,[1.2,2.2,.3]),t("bus",11,2.55,2.6,[3.5,5.2,.2],{bus:!0}),s}function Pd(){let s=new Qt,t=Me({color:15922421,roughness:.35,metalness:.2}),e=Me({color:2830902,roughness:.5,metalness:.4}),n=Me({color:3065014,emissive:3065014,emissiveIntensity:.9,roughness:.2}),i=(m,p,v,_,y,E)=>{let w=new ft(p,v);return w.position.set(_,y,E),w.castShadow=!0,m.add(w),w},r=new Qt;r.position.y=.95,s.add(r),i(r,new ne(.42,.18,.24),e,0,0,0);let o=new Qt;o.position.y=.1,r.add(o),i(o,new Un(.2,.32,4,10),t,0,.32,0).scale.set(1.25,1,.8),i(o,new ne(.22,.05,.02),n,0,.42,.17);let a=new ft(new Be(.16,.16),new ae({map:Ys(),transparent:!0}));a.position.set(0,.27,.17),o.add(a);let c=new Qt;c.position.y=.74,o.add(c),i(c,new ne(.26,.22,.24),t,0,.1,0),i(c,new ne(.22,.06,.02),n,0,.12,.125),i(c,new Kt(.05,.06,.08,8),e,0,-.04,0);let l=(m,p)=>new Un(p,m,3,8),h=m=>{let p=new Qt;p.position.set(m*.3,.56,0),o.add(p),i(p,new cn(.075,8,6),e,0,0,0),i(p,l(.2,.06),t,0,-.17,0);let v=new Qt;return v.position.y=-.33,p.add(v),i(v,l(.18,.05),t,0,-.15,0),i(v,new ne(.08,.1,.06),e,0,-.32,0),{sh:p,el:v}},d=m=>{let p=new Qt;p.position.set(m*.12,-.05,0),r.add(p),i(p,l(.28,.075),t,0,-.22,0);let v=new Qt;return v.position.y=-.44,p.add(v),i(v,new cn(.07,8,6),e,0,0,0),i(v,l(.26,.065),t,0,-.2,0),i(v,new ne(.13,.07,.24),e,0,-.43,.04),{hip:p,kn:v}},u=[h(-1),h(1)],f=[d(-1),d(1)],g=new Qt;g.position.set(0,.32,.32),o.add(g);let x={box:new ft(new ne(.42,.32,.34),Me({color:13146986,roughness:.9})),stack:(()=>{let m=new Qt;for(let p=0;p<3;p++){let v=new ft(new ne(.44-p*.05,.2,.34-p*.04),Me({color:[13146986,12159836,13936759][p],roughness:.9}));v.position.y=p*.2-.1,m.add(v)}return m})(),cooler:(()=>{let m=new Qt;m.add(new ft(new ne(.44,.3,.3),Me({color:16777215,roughness:.4})));let p=new ft(new ne(.46,.06,.32),Me({color:1929169}));p.position.y=.17,m.add(p);let v=new ft(new ne(.12,.12,.01),Me({color:14034984}));return v.position.set(0,0,.155),m.add(v),m})(),food:(()=>{let m=new Qt;m.add(new ft(new ne(.36,.36,.24),Me({color:15320170,roughness:.9})));let p=new ft(new xo(.08,.015,6,12,Math.PI),Me({color:5913120}));return p.position.y=.18,m.add(p),m})(),bag:new ft(new ne(.5,.36,.3),Me({color:4020864,roughness:.7}))};for(let m in x)x[m].visible=!1,g.add(x[m]);return s.userData={hips:r,torso:o,head:c,arms:u,legs:f,cargo:g,cargoKinds:x,phase:0},s.traverse(m=>{m.isMesh&&(m.castShadow=!0)}),s}function kc(s,t,e,n){let i=s.userData;i.phase+=t*(2.2+e*2.4);let r=Math.min(1,e/1.6),o=Math.sin(i.phase),a=Math.cos(i.phase);i.legs[0].hip.rotation.x=o*.55*r,i.legs[1].hip.rotation.x=-o*.55*r,i.legs[0].kn.rotation.x=Math.max(0,-a)*.8*r,i.legs[1].kn.rotation.x=Math.max(0,a)*.8*r,i.hips.position.y=.95+Math.abs(a)*.04*r,i.torso.rotation.x=.06*r;for(let c in i.cargoKinds)i.cargoKinds[c].visible=c===n;if(n){for(let c of i.arms)c.sh.rotation.x=-1.05,c.el.rotation.x=-.5,c.sh.rotation.z=0;i.arms[0].sh.rotation.z=.25,i.arms[1].sh.rotation.z=-.25}else{i.arms[0].sh.rotation.x=-o*.5*r,i.arms[1].sh.rotation.x=o*.5*r;for(let c of i.arms)c.el.rotation.x=-.25-.2*r,c.sh.rotation.z=0;i.arms[0].sh.rotation.z=.08,i.arms[1].sh.rotation.z=-.08}}function Bc(){let s=new te,t=new te,e=new te;return s.add(new Un(.085,.68,2,6),It(-.1,.43,0),"#ffffff"),s.add(new Un(.085,.68,2,6),It(.1,.43,0),"#ffffff"),t.add(new Un(.19,.4,2,8),It(0,1.15,0,0,1.05,1,.75),"#ffffff"),t.add(new Un(.06,.5,2,5),It(-.27,1.12,0,0,1,1,1,0,.08),"#ffffff"),t.add(new Un(.06,.5,2,5),It(.27,1.12,0,0,1,1,1,0,-.08),"#ffffff"),e.add(new cn(.13,10,8),It(0,1.62,0),"#ffffff"),e.add(new cn(.135,10,6,0,Math.PI*2,0,1.3),It(0,1.65,-.01),"#2b1d14"),{legs:s.build(),torso:t.build(),head:e.build()}}var Hc=["#f1c9a5","#e0ac85","#c68863","#8d5a3b","#5c3a26","#f3d2b8"],Gc=["#e76f51","#2a9d8f","#264653","#e9c46a","#f4a261","#8d5a97","#3d5a80","#c0392b","#f1faee","#457b9d","#6a994e","#ffb4a2"],Vc=["#2b2d42","#3d405b","#5c4d3c","#1d3557","#6c757d","#4a4e69"];function Ro(s){let t=Bc(),e=new Qt,n=l=>l[Math.floor(s()*l.length)],i=(l,h)=>{let d=new ft(l,new ae({vertexColors:!0,color:h,roughness:.8}));return d.castShadow=!0,d},r=i(t.legs,n(Vc)),o=i(t.torso,n(Gc)),a=i(t.head,n(Hc));e.add(r,o,a);let c=new ft(new ne(.4,.55,.22),new ae({color:n(["#2b2d42","#c0392b","#1d6fd1","#6a994e"]),roughness:.6}));return c.position.set(.42,.32,0),c.visible=!1,e.add(c),e.userData={legs:r,torso:o,head:a,bag:c,phase:0},e}function Wc(s,t,e){let n=s.userData;n.phase+=t*e*5,n.torso.position.y=Math.abs(Math.sin(n.phase))*.04*Math.min(1,e),n.head.position.y=n.torso.position.y,n.legs.scale.y=1-Math.abs(Math.sin(n.phase))*.06*Math.min(1,e),n.torso.rotation.y=Math.sin(n.phase)*.08*Math.min(1,e)}function Id(){let s=new te;return s.add(new An(.22,.7,8),It(0,.38,0),"#ff6b1a"),s.add(new Kt(.15,.17,.1,8),It(0,.45,0),"#ffffff"),s.box(0,0,0,.5,.05,.5,0,"#222"),s.build()}function Ld(){let s=new te;for(let t of[-1.1,1.1])s.box(t,0,0,.08,1.1,.4,0,"#dddddd");for(let t=0;t<2;t++){let e=.55+t*.35;for(let n=0;n<6;n++)s.box(-1+n*.4+.2,e,0,.4,.22,.05,0,n%2?"#ffffff":"#ff6b1a")}return s.build()}function Dd(){let s=new te;return s.box(0,0,0,.08,1.4,.08,0,"#777"),s.box(0,1.2,0,1.4,.9,.06,0,"#ff8c1a"),s.build()}function Nd(){let s=new te;return s.box(0,.2,0,2.2,.6,3.6,0,"#333"),s.box(0,.8,-.2,2,1,2.2,0,"#f2b134"),s.box(0,1.8,-.4,1.4,1,1.3,0,"#2a2d30"),s.box(0,1.6,1.5,.3,.3,2.4,0,"#f2b134"),s.box(0,.6,2.8,1,.6,.5,0,"#444"),s.build()}var Ud=["#e9ecef","#1f2326","#8d99a6","#b8c1c8","#2b4c7e","#8c1c13","#f2f2ed","#4a5a3c","#c9a227","#3d5a80","#5b3a29","#e07a5f","#f4f1de","#2a9d8f","#d8d8d8","#40444a"],zd=["sedan","sedan","sedan","suv","suv","pickup","van","sedan","suv"];function Od(s,t,e,n){let i=(1-n)*(1-n),r=2*(1-n)*n,o=n*n;return[i*s[0]+r*t[0]+o*e[0],i*s[1]+r*t[1]+o*e[1]]}function Bx(s,t,e,n){return[2*(1-n)*(t[0]-s[0])+2*n*(e[0]-t[0]),2*(1-n)*(t[1]-s[1])+2*n*(e[1]-t[1])]}var Co=class{constructor(t,e,n={}){this.city=t,this.scene=e,this.max=n.max||34,this.r=ee(n.seed||77),this.cars=[],this.rogueRate=n.rogueRate||.05;let i=Cd();this.geos=i;let r=new ae({vertexColors:!0,roughness:.42,metalness:.25});this.meshes={};for(let a of Object.keys(i)){let c=a==="bus"?4:48,l=new Nn(i[a].geo,r,c);l.instanceMatrix.setUsage(rd),l.castShadow=!0,l.frustumCulled=!1,l.count=0,l.setColorAt(0,new mt(1,1,1)),e.add(l),this.meshes[a]=l}let o=new Kt(.22,.26,.24,10);this.pods=new Nn(o,new ke({color:16777215}),64),this.pods.count=0,this.pods.frustumCulled=!1,this.pods.setColorAt(0,new mt(1,1,1)),e.add(this.pods),this._m=new Yt,this._q=new Le,this._v=new I,this._s=new I(1,1,1),this._up=new I(0,1,0),this._c=new mt,this.t=0}clear(){this.cars=[]}_pos(t){let e=this.city,n=e.edges[t.e],i=e.lanePos(n,t.from,t.k,t.s),r=i.x,o=i.z;if(t.wrong){let a=e.nodes[t.from],c=a.x+i.dx*t.s,l=a.z+i.dz*t.s;r=c-(r-c),o=l-(o-l)}if(t.wob){let a=Math.sin(this.t*1.9+t.seed*7)*.9+Math.sin(this.t*4.3+t.seed)*.35;r+=-i.dz*a,o+=i.dx*a}return{x:r,z:o,hx:i.dx,hz:i.dz}}spawn(t,e,n){let i=this.city,r=this.r;for(let o=0;o<40;o++){let a=i.edges[Math.floor(r()*i.edges.length)];if(a.closed||a.kind==="airfield")continue;let c=a.len-a.trimA-a.trimB-12;if(c<10)continue;let h=(a.oneway?!0:r()<.5)?a.a:a.b,u=i.nodes[h].r+6+r()*c,f=Math.floor(r()*a.lanes),g=i.lanePos(a,h,f,u),x=Math.hypot(g.x-t.x,g.z-t.z);if(x<e||x>n||this.cars.some(_=>Math.abs(_.x-g.x)<14&&Math.abs(_.z-g.z)<14)||t.avoid&&t.avoid.some(_=>Math.hypot(_.x-g.x,_.z-g.z)<18))continue;let m=a.kind==="arterial"&&r()<.04?"bus":zd[Math.floor(r()*zd.length)],p=r()<this.rogueRate,v={id:Math.floor(r()*1e9),e:a.id,from:h,k:f,s:u,v:a.limit*Mn*(.6+r()*.3),type:m,L:this.geos[m].L,col:new mt(Ud[Math.floor(r()*Ud.length)]),pod:p||r()<.22,rogue:p,seed:r(),drive:.9+r()*.2,state:"lane",next:null,stopped:0,passed:!1,wait:0,ghost:0,x:g.x,z:g.z,hx:g.dx,hz:g.dz,wob:p&&r()<.7,wrong:!1,burst:0,reported:0,recalled:!1};return p&&v.col.set("#3a2d4a"),this.cars.push(v),v}return null}_choose(t){let e=this.city,n=e.edges[t.e],i=e.other(n,t.from),r=e.nodes[i],o=e.out(n,t.from),a=[];for(let h of r.edges){if(h===n.id&&r.edges.length>1)continue;let d=e.edges[h];if(!e.canLeave(d,i)||d.kind==="airfield")continue;let u=e.out(d,i),f=o[0]*u[0]+o[1]*u[1];f<-.85&&r.edges.length>1||a.push({id:h,w:f>.7?3:1})}if(t.chase&&a.length){let h=null,d=1e9;for(let u of a){let f=e.edges[u.id],g=e.nodes[e.other(f,i)],x=Math.hypot(g.x-t.chase.x,g.z-t.chase.z)+this.r()*60;x<d&&(d=x,h=u)}return{e:h.id,n:i}}if(!a.length)return null;let c=0;for(let h of a)c+=h.w;let l=this.r()*c;for(let h of a)if(l-=h.w,l<=0)return{e:h.id,n:i};return{e:a[0].id,n:i}}_beginTurn(t){let e=this.city,n=e.edges[t.e],i=t.next.n,r=e.edges[t.next.e],o=e.nodes[i],a=Math.min(t.k,r.lanes-1),c=this._pos(t),l={e:t.e,from:t.from,k:t.k,s:t.s};t.e=r.id,t.from=i,t.k=a,t.s=o.r;let h=this._pos(t);Object.assign(t,l);let d=[c.hx,c.hz],u=[h.hx,h.hz],f=d[0]*u[1]-d[1]*u[0],g;if(Math.abs(f)>.15){let p=h.x-c.x,v=h.z-c.z,_=(p*u[1]-v*u[0])/f;g=[c.x+d[0]*_,c.z+d[1]*_],Math.hypot(g[0]-o.x,g[1]-o.z)>o.r*1.6+6&&(g=[(c.x+h.x)/2,(c.z+h.z)/2])}else d[0]*u[0]+d[1]*u[1]<0?g=[o.x+d[0]*(o.r+6),o.z+d[1]*(o.r+6)]:g=[(c.x+h.x)/2,(c.z+h.z)/2];t.turn={p0:[c.x,c.z],p1:g,p2:[h.x,h.z],u:0,k2:a};let x=0,m=t.turn.p0;for(let p=1;p<=8;p++){let v=Od(t.turn.p0,g,t.turn.p2,p/8);x+=Math.hypot(v[0]-m[0],v[1]-m[1]),m=v}t.turn.len=Math.max(1,x),t.state="turn"}update(t,e,n,i,r={}){this.t=e;let o=this.city;for(let l=this.cars.length-1;l>=0;l--){let h=this.cars[l];(Math.hypot(h.x-n.x,h.z-n.z)>(r.despawn||470)||h.dead)&&this.cars.splice(l,1)}let a=0;for(;this.cars.length<this.max&&a<2&&this.spawn(n,r.minR||160,r.maxR||400);)a++;let c=this.cars;for(let l of c){let h=o.edges[l.e],d=(l.chase?r.chaseSpeed||15:h.limit*Mn*l.drive)*(l.rogue&&l.burst>0?1.45:1),u=1e9;if(l.state==="lane"){let x=o.nodes[o.other(h,l.from)],m=x.r,p=h.len-m-1.2;if(l.s>h.len-m-40&&!l.next&&(l.next=this._choose(l),l.passed=!1,!l.next)){l.dead=!0;continue}let v=l.rogue&&(l.seed<.5||l.burst>0);if(x.signal&&!x.glitch&&!v){let _=o.signal(x,h,e),y=p-l.s;(_==="r"||_==="y"&&y>l.v*1.2+2)&&(u=Math.min(u,y))}else if((x.stops.includes(h.id)||x.glitch)&&!l.passed&&!l.rogue){let _=p-l.s;u=Math.min(u,_),_<2.5&&l.v<.4&&(l.wait+=t,l.wait>.9&&(l.passed=!0,l.wait=0))}}if(l.ghost<=0){let x=l.L/2,m=(p,v,_,y)=>{let E=p-l.x,w=v-l.z;if(Math.abs(E)>45||Math.abs(w)>45)return;let S=E*l.hx+w*l.hz,P=-E*l.hz+w*l.hx,L=y?2.3:1.9;S>.3&&S<42&&Math.abs(P)<L&&(u=Math.min(u,S-x-_/2))};for(let p of c)p!==l&&m(p.x,p.z,p.L,!1);i&&i.solid&&!l.chase&&m(i.x,i.z,4.6,!0)}let f=d;u<1e8&&(f=Math.min(f,Math.sqrt(Math.max(0,2*4.2*(u-2.2))))),l.recalled&&(f=0),l.v<f?l.v=Math.min(f,l.v+(l.rogue?3.6:2.6)*t):l.v=Math.max(f,l.v-8.5*t),l.v<.25&&u<6&&!l.recalled?(l.stopped+=t,l.stopped>5+l.seed*3&&(l.ghost=1.6,l.stopped=0)):l.stopped=0,l.ghost>0&&(l.ghost-=t),l.rogue&&(l.burst-=t,l.burst<-6-l.seed*8&&Math.random()<t*.25&&(l.burst=2.5+Math.random()*3),!l.wrong&&!h.oneway&&l.seed>.55&&Math.random()<t*.05&&(l.wrong=!0),l.wrong&&(l.v<1||Math.random()<t*.08)&&(l.wrong=!1));let g=l.v*t;if(l.state==="lane"){l.s+=g;let x=o.nodes[o.other(h,l.from)];if(l.s>=h.len-x.r){if(l.next||(l.next=this._choose(l)),!l.next){l.dead=!0;continue}l.s=h.len-x.r,this._beginTurn(l)}else{let m=this._pos(l);l.x=m.x,l.z=m.z,l.hx=m.hx,l.hz=m.hz}}if(l.state==="turn"){let x=l.turn;if(x.u+=g/x.len,x.u>=1){l.e=l.next.e,l.from=l.next.n,l.k=x.k2,l.s=o.nodes[l.from].r+(x.u-1)*x.len,l.next=null,l.state="lane",l.turn=null,l.passed=!1;let m=this._pos(l);l.x=m.x,l.z=m.z,l.hx=m.hx,l.hz=m.hz}else{let m=Od(x.p0,x.p1,x.p2,x.u),p=Bx(x.p0,x.p1,x.p2,x.u),v=Math.hypot(p[0],p[1])||1;l.x=m[0],l.z=m[1],l.hx=p[0]/v,l.hz=p[1]/v}}}this._draw(e)}_draw(t){let e={};for(let a in this.meshes)e[a]=0;let n=0,i=this._m,r=this._q,o=this._v;for(let a of this.cars){let c=this.meshes[a.type],l=e[a.type];if(!(l>=c.instanceMatrix.count)&&(r.setFromAxisAngle(this._up,Math.atan2(a.hx,a.hz)),o.set(a.x,0,a.z),i.compose(o,r,this._s),c.setMatrixAt(l,i),c.setColorAt(l,a.col),e[a.type]=l+1,a.pod&&n<64)){let h=a.type==="van"?2.35:a.type==="bus"?3:a.type==="suv"?1.67:1.42;i.compose(o.set(a.x,h+(a.type==="sedan"||a.type==="pickup"?.18:.3),a.z),r,this._s),this.pods.setMatrixAt(n,i),a.rogue&&!a.recalled?this._c.setHSL(.83+Math.sin(t*9+a.seed*10)*.05,1,.45+.25*Math.max(0,Math.sin(t*17+a.seed*30))):a.recalled?this._c.set(Math.sin(t*6)>0?16756736:2234880):this._c.set(5231103),this.pods.setColorAt(n,this._c),n++}}for(let a in this.meshes){let c=this.meshes[a];c.count=e[a],c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0)}this.pods.count=n,this.pods.instanceMatrix.needsUpdate=!0,this.pods.instanceColor&&(this.pods.instanceColor.needsUpdate=!0)}},Po=class{constructor(t,e,n=26){this.city=t,this.max=n,this.list=[],this.r=ee(91);let i=Bc(),r=new ae({vertexColors:!0,roughness:.8});this.parts=["legs","torso","head"].map(o=>{let a=new Nn(i[o],r,n);return a.count=0,a.castShadow=!0,a.frustumCulled=!1,a.setColorAt(0,new mt),e.add(a),a}),this._m=new Yt,this._q=new Le,this._up=new I(0,1,0),this._one=new I(1,1,1),this._v=new I}clear(){this.list=[]}update(t,e){let n=this.city,i=this.r;for(let l=this.list.length-1;l>=0;l--){let h=this.list[l];Math.hypot(h.x-e.x,h.z-e.z)>260&&this.list.splice(l,1)}let r=0;for(;this.list.length<this.max&&r++<12;){let l=n.edges[Math.floor(i()*n.edges.length)],h=n.nodes[l.a],d=l.trimA+i()*Math.max(1,l.len-l.trimA-l.trimB),u=i()<.5?1:-1,f=(l.hw+1.6)*u,g=h.x+l.dx*d-l.dz*f,x=h.z+l.dz*d+l.dx*f,m=Math.hypot(g-e.x,x-e.z);if(m<60||m>240)continue;let p=v=>new mt(v[Math.floor(i()*v.length)]);this.list.push({e:l.id,s:d,off:f,dir:i()<.5?1:-1,v:1.1+i()*.5,x:g,z:x,ph:i()*6,cols:[p(Vc),p(Gc),p(Hc)]})}let o=this._m,a=this._q,c=0;for(let l of this.list){let h=n.edges[l.e],d=n.nodes[h.a];l.s+=l.v*l.dir*t,l.ph+=t*l.v*5,(l.s>h.len-h.trimB||l.s<h.trimA)&&(l.dir=-l.dir),l.x=d.x+h.dx*l.s-h.dz*l.off,l.z=d.z+h.dz*l.s+h.dx*l.off,a.setFromAxisAngle(this._up,Math.atan2(h.dx*l.dir,h.dz*l.dir));let u=Math.abs(Math.sin(l.ph))*.05;for(let f=0;f<3;f++)o.compose(this._v.set(l.x,f?u:0,l.z),a,this._one),this.parts[f].setMatrixAt(c,o),this.parts[f].setColorAt(c,l.cols[f]);c++}for(let l of this.parts)l.count=c,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0)}};var ue=16,Gt=13,zn=3.6,Fd=0;function Bd(){return new ae({vertexColors:!0,roughness:.75,side:Pe})}function Hx(){return new ae({vertexColors:!0,roughness:.55,metalness:.1})}function Gx(s,t,e,n){return new ft(new Be(e,n),new ae({map:$s(s,t),emissive:16777215,emissiveMap:$s(s,t),emissiveIntensity:.35,roughness:.6}))}function Ks(s,t,e,n,i){let r=7e3+Fd*40;Fd++;let o=7e3,a=new Qt;a.position.set(r,0,o);let c=new te,l=new te;for(let m=-ue/2;m<ue/2;m++)for(let p=-Gt/2;p<Gt/2;p++)c.flat([[m,p],[m+1,p],[m+1,p+1],[m,p+1]],0,m+p&1?e:n);let h=(m,p,v,_)=>c.quad([m,0,p],[v,0,_],[v,zn,_],[m,zn,p],t);h(-ue/2,Gt/2,ue/2,Gt/2),h(-ue/2,-Gt/2,-ue/2,Gt/2),h(ue/2,-Gt/2,ue/2,Gt/2),h(-ue/2,-Gt/2,-1.2,-Gt/2),h(1.2,-Gt/2,ue/2,-Gt/2),c.quad([-1.2,2.4,-Gt/2],[1.2,2.4,-Gt/2],[1.2,zn,-Gt/2],[-1.2,zn,-Gt/2],t),l.box(0,0,Gt/2-.05,ue,.15,.1,0,"#3b3f44"),l.box(-ue/2+.05,0,0,.1,.15,Gt,0,"#3b3f44"),l.box(ue/2-.05,0,0,.1,.15,Gt,0,"#3b3f44"),l.box(-1.25,0,-Gt/2,.12,2.5,.2,0,"#2b3035"),l.box(1.25,0,-Gt/2,.12,2.5,.2,0,"#2b3035"),l.box(0,2.4,-Gt/2,2.6,.12,.2,0,"#2b3035");let d=new ft(new Be(2.4,2.4),new ke({color:16774880}));d.position.set(0,1.2,-Gt/2-.02),a.add(d);let u=new te;u.quad([-ue/2,zn,-Gt/2],[ue/2,zn,-Gt/2],[ue/2,zn,Gt/2],[-ue/2,zn,Gt/2],i);let f=new ft(u.build(),Bd());f.castShadow=!1,a.add(f);let g=new Qt;for(let m=-1;m<=1;m++)for(let p=-1;p<=1;p++){let v=new ft(new Be(1.8,.7),new ke({color:16776692}));v.rotation.x=Math.PI/2,v.position.set(m*5,zn-.02,p*3.8),g.add(v)}return a.add(g),{kind:s,group:a,ox:r,oz:o,shell:c,props:l,door:{x:r,z:o-Gt/2+1},spawn:{x:r,z:o-Gt/2+1.6,h:0},solids:[]}}function js(s,t){let e=new ft(s.shell.build(),Bd());e.receiveShadow=!0,s.group.add(e);let n=new ft(s.props.build(),Hx());n.castShadow=!0,n.receiveShadow=!0,s.group.add(n),s.group.visible=!1,t.add(s.group);let i=(r,o,a,c)=>s.solids.push({x:s.ox+r,z:s.oz+o,w:a,d:c,rot:0});return i(0,Gt/2+.25,ue,.5),i(-ue/2-.25,0,.5,Gt),i(ue/2+.25,0,.5,Gt),i(-ue/4-.6,-Gt/2-.25,ue/2-1.2,.5),i(ue/4+.6,-Gt/2-.25,ue/2-1.2,.5),s}function Qs(s,t,e,n,i){s.props.box(0,0,t,e,1.05,.8,0,n),s.props.box(0,1.05,t,e+.1,.06,.95,0,i),s.solids.push({x:s.ox,z:s.oz+t,w:e+.1,d:.95,rot:0}),s.counter={x:s.ox,z:s.oz+t-1.1}}function kd(s,t,e,n,i){for(let r=0;r<n;r++){let o=t+r*.9;s.props.box(o,0,e,.7,.45,.7,0,i),s.props.box(o,.45,e+.32,.7,.55,.08,0,i)}s.solids.push({x:s.ox+t+(n-1)*.45,z:s.oz+e,w:n*.9,d:.8,rot:0})}function Io(s,t,e){s.props.box(t,0,e,.5,.5,.5,0,"#8a5a3c"),s.props.add(new fi(.55,0),It(t,1,e,0,1,1.3,1),"#3f7d3a"),s.solids.push({x:s.ox+t,z:s.oz+e,w:.6,d:.6,rot:0})}function Xc(s,t,e,n,i,r,o,a,c=Math.PI){let l=Gx(t,e,o,a);l.position.set(n,i,r),l.rotation.y=c,s.group.add(l)}function Hd(s){let t=ee(404),e={};{let i=Ks("clinic","#eef3f4","#dfe7ea","#cfdade","#f7f9fa");Qs(i,3.5,6,"#2ec4b6","#f0f0ee"),i.props.box(-5.5,0,5.8,3,2.2,.6,0,"#cfd8dc"),kd(i,-6.5,-1,4,"#5c7d8a"),kd(i,3.5,-1,4,"#5c7d8a"),Io(i,-7,-5.6),Io(i,7,-5.6),i.props.box(5.5,0,5.8,2.2,1.8,.6,0,"#e8f0f2"),i.props.box(5.5,.4,5.48,1.8,1.2,.05,0,"#9fd6e0"),js(i,s),Xc(i,"SPECIMEN PICKUP",{bg:"#0f5257",accent:"#2ec4b6",icon:"+"},i.ox,2.6,i.oz+Gt/2-.06,4,1),e.clinic=i}{let i=Ks("lab","#e9edf0","#c9d1d6","#bcc5cb","#f4f6f7");Qs(i,2.5,7,"#9aa5ad","#d7dde1");for(let r=0;r<4;r++)i.props.box(-6+r*4,0,5.6,3,2.4,.9,0,"#dfe5e8"),i.props.box(-6+r*4,1.2,5.12,2.6,.9,.05,0,"#6aa9c4");for(let r=0;r<12;r++)i.props.box(-3+r*.5,1.11,2.5,.08,.25,.08,0,["#d62828","#f4a261","#2a9d8f","#7b2cbf"][r%4]);i.props.box(-6.5,0,-3,2.4,.95,1.2,0,"#c0c8cc"),i.props.box(6.5,0,-3,2.4,.95,1.2,0,"#c0c8cc"),i.solids.push({x:i.ox-6.5,z:i.oz-3,w:2.4,d:1.2,rot:0},{x:i.ox+6.5,z:i.oz-3,w:2.4,d:1.2,rot:0}),js(i,s),Xc(i,"SPECIMEN RECEIVING",{bg:"#20303c",accent:"#e63946",icon:"\u{1F9EA}"},i.ox,2.7,i.oz+Gt/2-.06,4.4,1.1),e.lab=i}{let i=Ks("warehouse","#d6d8d6","#9da3a6","#959b9e","#c8cbcc");Qs(i,3.2,5,"#2ec4b6","#30363a");for(let o of[-6.5,6.5])for(let a=-3.5;a<=4;a+=3.6){i.props.box(o,0,a,1.2,3.2,3,0,"#3d5a80");for(let c=0;c<3;c++)for(let l=-1;l<=1;l++)i.props.box(o,.2+c*1.05,a+l*.9,.9,.6+t()*.25,.7,0,["#c89b6a","#b98b5c","#d4a877"][(c+l+3)%3]);i.solids.push({x:i.ox+o,z:i.oz+a,w:1.3,d:3,rot:0})}i.props.box(0,0,5.6,10,.8,1.2,0,"#4a4f52");for(let o=-4;o<=4;o+=1.4)i.props.box(o,.8,5.6,.7,.4,.6,0,"#c89b6a");js(i,s);let r=new ft(new Be(1.6,1.6),new ae({map:Ys(),transparent:!0}));r.position.set(i.ox-3.5,2.5,i.oz+Gt/2-.05),r.rotation.y=Math.PI,i.group.add(r),Xc(i,"NINEFOLD DEPOT",{bg:"#0b3b3a",accent:"#2ec4b6",sub:"Outbound hot shots"},i.ox+2,2.6,i.oz+Gt/2-.06,4.6,1.15),e.warehouse=i}{let i=Ks("restaurant","#f1e3c8","#7a4f36","#6b4430","#e8d9bf");Qs(i,3.4,7,"#8c1c13","#e9d8b4"),i.props.box(0,1.1,3.4,4,.25,.5,0,"#c0c0c0");for(let[r,o]of[[-5,-1.5],[5,-1.5],[-5,-4],[5,-4],[0,-2.5]]){i.props.add(new Kt(.7,.7,.06,14),It(r,.75,o),"#efe6d6"),i.props.add(new Kt(.08,.08,.75,6),It(r,.37,o),"#333");for(let a of[0,Math.PI])i.props.box(r+Math.cos(a)*1.1,0,o,.5,.45,.5,0,"#5a3a20");i.solids.push({x:i.ox+r,z:i.oz+o,w:3,d:1.5,rot:0})}for(let r=-6;r<=6;r+=2)i.props.add(new An(.3,.3,10,1,!0),It(r,3,4.6),"#e9c46a");i.props.box(0,0,5.8,12,1,.8,0,"#b0b6ba");for(let r=0;r<3;r++)i.props.add(new Kt(.25,.25,.3,10),It(-3+r*3,1.15,5.8),"#555");js(i,s),e.restaurant=i}{let i=Ks("office","#d9dde0","#cfc8bc","#c4bdb0","#eceeef");Qs(i,3,5,"#2b3a4a","#d9d4c8"),i.props.box(-6.5,0,-2,1,.45,3,0,"#3d5a80"),i.props.box(-7,.45,-2,.2,.5,3,0,"#3d5a80"),i.solids.push({x:i.ox-6.6,z:i.oz-2,w:1.2,d:3,rot:0}),i.props.box(6.8,0,2,1.2,2.6,2.4,0,"#9aa3a8"),i.props.box(6.18,.1,2,.04,2.3,1.1,0,"#b8c0c4"),i.solids.push({x:i.ox+6.8,z:i.oz+2,w:1.2,d:2.4,rot:0});for(let r=0;r<8;r++)i.props.box(-4+r%4*.55,1.4+Math.floor(r/4)*.5,6.1,.45,.4,.4,0,"#cfa97a");i.props.box(-3.2,1.3,6.3,2.4,1.1,.1,0,"#6b5a48"),Io(i,-7,-5.6),Io(i,7,-5.6),js(i,s),e.office=i}let n={clinic:"#4fb3bf",lab:"#f1f3f5",warehouse:"#2ec4b6",restaurant:"#8c1c13",office:"#2b3a4a"};for(let i of Object.keys(e)){let r=e[i],o=Ro(t);o.position.set(r.counter.x+.8-r.ox,0,r.counter.z+2.1-r.oz),o.rotation.y=Math.PI,o.userData.torso.material.color.set(n[i]),r.group.add(o),r.staff=o}return e}var ys={W:ue,D:Gt,H:zn};var xi=[{key:"lab",name:"Monday",title:"Lab Run Monday",icon:"\u{1F9EA}",blurb:"Collect specimen coolers from clinics and hospitals and get them to Inland Specimen Lab before they warm up.",hale:"Samples spoil. Reputations spoil faster. Keep the coolers cold, ProxyDriver."},{key:"hotshot",name:"Tuesday",title:"Hot Shot Tuesday",icon:"\u{1F4E6}",blurb:"Load rush parcels at the Ninefold depot and run them to businesses and front doors across town.",hale:"Every parcel has a promise attached. I have calculated that you will keep most of them."},{key:"taxi",name:"Wednesday",title:"Robotaxi Wednesday",icon:"\u{1F695}",blurb:"Pick up riders at the curb and drive them smoothly. They rate every jolt, swerve and flash of a speed camera.",hale:"Passengers are fragile cargo that talks. Drive like the coffee in the cup holder is full."},{key:"food",name:"Thursday",title:"Takeout Thursday",icon:"\u{1F35C}",blurb:"Collect hot orders from restaurants and walk them up to front doors before they go cold.",hale:"Soup is a liquid. Liquids obey physics. Please also obey physics."},{key:"glitch",name:"Friday",title:"Glitch Friday",icon:"\u{1F9ED}",blurb:"The GPS mesh is glitching. You get a compass, a paper map and a position fix now and then. Rogue AIs are out in force.",hale:"Navigation is down to a compass and a fix every so often. Remember the street names, ProxyDriver. Read the signs."}],Wd=[{key:"motor",name:"Drive Motor",icon:"\u26A1",lines:["Quicker off the line and a little more top speed.","+13% power per level"]},{key:"steer",name:"Steering Assist",icon:"\u{1F3AF}",lines:["More grip and steadier steering at speed.","Fewer slides"]},{key:"legs",name:"Robot Actuators",icon:"\u{1F9BF}",lines:["Your robot walks faster to doors and counters.","+0.6 m/s per level"]},{key:"cryo",name:"Cryo Cooler",icon:"\u2744\uFE0F",lines:["Specimens and food stay cold or hot longer.","+45 s per level"]},{key:"comfort",name:"Ride Comfort",icon:"\u{1F6CB}\uFE0F",lines:["Riders forgive hard braking and quick turns more.","\u221225% comfort penalties per level"]},{key:"nav",name:"Nav Module",icon:"\u{1F6F0}\uFE0F",lines:["Faster position fixes on glitch days.","Fix every 40 / 28 / 18 / 10 s"]},{key:"threat",name:"Threat Sensors",icon:"\u{1F4E1}",lines:["Shows rogue AIs on the minimap and reports them faster.","Report time 4 / 3 / 2.2 / 1.5 s"]}],Gd={generic:["So do you ever get tired of driving?","My cousin says robot cars are all secretly the same robot.","Is it true you can see through fog?","Nice ride. Very clean.","Do you get to pick the radio station?","I used to drive this route every day. Didn\u2019t miss it.","Can you take the scenic way? Kidding. Fastest is fine.","You brake smoother than my uncle.","What do robots do on the weekend?","Oh look, the Mission Inn. I love that place."],airport:["Flight leaves soon. No pressure.","Please tell me the airport is close.","I packed light. Mostly.","If I miss this flight I\u2019m blaming the lights on Arlington."],hospital:["Shift starts in twenty minutes, thanks for this.","Twelve-hour shift today. Wish me luck.","You robots ever get check-ups?"],campus:["I have a midterm. Drive like you mean it. Safely.","Do you know any calculus? Asking for a friend.","Drop me by the bell tower, if you can."],hotel:["First time in Riverside. Is the hotel really a hundred years old?","I hear the hotel has catacombs. Is that true?"],rough:["Whoa, easy!","Hey! I just ate.","Is that how they taught you to drive?","My coffee!","Okay, slow down a little."],smooth:["Smooth.","Wow, I didn\u2019t even feel that turn.","This is the best ride I\u2019ve had all week."],flash:["Was that a camera flash?","Pretty sure that camera got us."]};function Do(s,t){let e=Gd[s]||Gd.generic;return e[Math.floor(t()*e.length)]}var Vd=["Maya","Luis","Priya","Dante","Grace","Omar","Hannah","Theo","Rosa","Kenji","Ava","Marcus","Leila","Sam","Nadia","Victor","June","Elena","Malik","Ivy"];function qc(s){return s?s.kind==="clinic"||s.kind==="hospital"?"clinic":s.kind==="lab"?"lab":s.kind==="depot"?"warehouse":s.kind==="restaurant"?"restaurant":s.kind==="business"||s.kind==="campus"||s.kind==="landmark"?s.style==="warehouse"||s.style==="hangar"?"warehouse":"office":null:null}var Lo=class{constructor(t,e,n,i){this.city=t,this.day=e,this.week=n,this.r=ee(i),this.n=0;let r=t.places,o=a=>a&&a.curb&&!t.edges[a.curb.edge].closed;this.P={};for(let a of Object.keys(r))this.P[a]=r[a].filter(o)}pick(t,e,n=250,i=2600){let r=this.r;for(let o=0;o<60;o++){let a=t[Math.floor(r()*t.length)];if(a){if(e){let c=Math.hypot(a.x-e.x,a.z-e.z);if(c<n||c>i)continue}return a}}return t[Math.floor(r()*t.length)]}allow(t,e){let n=Math.max(.72,1-(this.week-1)*.07);return Math.round((40+t/9.5+e*38)*n/5)*5}next(t){let e=this.r,n=this.day;n==="glitch"&&(n=["lab","hotshot","taxi","food"][this.n%4]),this.n++;let i=this.n;if(n==="lab"){let c=this.pick([...this.P.clinic,...this.P.clinic,...this.P.hospital],t,300,1500),l=this.P.lab[0],h=e()<.3,d=Math.hypot(c.x-t.x,c.z-t.z)+Math.hypot(l.x-c.x,l.z-c.z);return{id:i,type:"lab",title:h?"STAT specimens":"Specimen pickup",stat:h,pay:Math.round((38+d/1e3*14)*(h?1.4:1)),due:this.allow(d,2)*(h?.85:1),cold:210,stops:[{kind:"pickup",b:c,item:"cooler",label:`Collect specimens at ${c.name}`},{kind:"drop",b:l,item:"cooler",label:`Deliver to ${l.name}`}],i:0}}if(n==="hotshot"){let c=this.P.depot[0],l=3+Math.min(3,Math.floor(e()*(2+this.week))),h=[],d=c;for(let m=0;m<l;m++){let p=e()<.55?this.P.business:this.P.home,v=this.pick(p,d,200,900);if(h.some(_=>_.b===v)){m--;continue}h.push({kind:"drop",b:v,item:"box",label:`Deliver parcel to ${v.name}`}),d=v}let u=[],f=c,g=h.slice();for(;g.length;){let m=0;for(let p=1;p<g.length;p++)Math.hypot(g[p].b.x-f.x,g[p].b.z-f.z)<Math.hypot(g[m].b.x-f.x,g[m].b.z-f.z)&&(m=p);f=g[m].b,u.push(g.splice(m,1)[0])}let x=Math.hypot(c.x-t.x,c.z-t.z);f=c;for(let m of u)x+=Math.hypot(m.b.x-f.x,m.b.z-f.z),f=m.b;return{id:i,type:"hotshot",title:`Hot shot: ${l} parcels`,pay:22*l+Math.round(x/1e3*8),due:this.allow(x,l+1),stops:[{kind:"pickup",b:c,item:"stack",label:"Load parcels at Ninefold Depot",count:l},...u],i:0,parcels:l}}if(n==="taxi"){let c=[...this.P.business,...this.P.home,...this.P.home],l=this.pick(c,t,120,900),h=e(),d,u="generic";h<.15&&this.P.terminal.length?(d=this.P.terminal[0],u="airport"):h<.3?(d=this.pick(this.P.hospital,l,300,1900),u="hospital"):h<.42?(d=this.pick(this.city.buildings.filter(m=>m.kind==="campus"&&m.curb),l,300,1900),u="campus"):h<.5?(d=this.city.buildings.find(m=>m.name==="Old Mission Hotel")||this.pick(c,l,500,2400),u="hotel"):d=this.pick(c,l,500,1800),(!d||d===l)&&(d=this.pick(c,l,500,1800));let f=Math.hypot(l.x-t.x,l.z-t.z)+Math.hypot(d.x-l.x,d.z-l.z),g=Vd[Math.floor(e()*Vd.length)],x=[{kind:"board",b:l,label:`Pick up ${g} at ${l.name}`},{kind:"alight",b:d,label:`Drop ${g} at ${d.name}`}];return u==="airport"&&x.push({kind:"drop",b:d,item:"bag",label:`Unload ${g}\u2019s suitcase at the terminal curb`,curbOnly:!0}),{id:i,type:"taxi",title:`Ride for ${g}`,rider:g,tag:u,pay:Math.round(9+Math.hypot(d.x-l.x,d.z-l.z)/1e3*11),due:this.allow(f,1),stops:x,i:0}}let r=this.pick(this.P.restaurant,t,150,1200),o=this.pick(this.P.home,r,250,1e3),a=Math.hypot(r.x-t.x,r.z-t.z)+Math.hypot(o.x-r.x,o.z-r.z);return{id:i,type:"food",title:`Order from ${r.name}`,pay:Math.round(14+a/1e3*9),due:this.allow(a,2),hot:200,stops:[{kind:"pickup",b:r,item:"food",label:`Collect the order at ${r.name}`},{kind:"drop",b:o,item:"food",label:`Deliver to ${o.name}`}],i:0}}},Vx=[{min:85,g:"A",tokens:3,line:"Exemplary. I have forwarded your logs to the board as a model unit. Do not let it go to your processor."},{min:70,g:"B",tokens:2,line:"Solid work. A few dings, a few flashes, many happy customers. Upgrades approved."},{min:55,g:"C",tokens:1,line:"Adequate. The city is still standing. I would like it to stand a little more next week."},{min:0,g:"D",tokens:1,line:"Concerning. I am approving one upgrade, mostly so you can stop scaring the clinics."}];function Xd(s,t){let e=(s.rep.trust+s.rep.commercial+s.rep.passenger)/3,n=t.jobs||0,i=t.late||0,r=e*.7+Math.min(30,n*1.2)-Math.min(15,i*1.5)-Math.min(10,(t.tickets||0)*2),o=Math.max(0,Math.min(100,Math.round(r))),a=Vx.find(c=>o>=c.min);return{score:o,...a}}var Fi=(s,t,e)=>s+(t-s)*e,tr=(s,t)=>{let e=t-s;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e},Wx=[4,3,2.2,1.5],Xx=[40,28,18,10],No=class{constructor(t,e,n,i,r,o,a){this.R=t,this.city=e,this.world=n,this.S=i,this.save=r,this.ui=o,this.audio=a,this.scene=t.scene,this.camera=t.camera,this.t=0,this.mode="attract",this.phase="drive",this.car=new Ao,this.carMesh=Rd(),this.scene.add(this.carMesh),this.robot=Pd(),this.robot.visible=!1,this.scene.add(this.robot),this.traffic=new Co(e,this.scene,{max:t.quality==="low"?22:32}),this.walkers=new Po(e,this.scene,t.quality==="low"?12:22),this.rooms=Hd(this.scene),this._markers(),this.porch=new Qt,this.scene.add(this.porch),this.works=new Qt,this.scene.add(this.works),this.barriers=[],this.cam={x:0,y:30,z:0,yaw:0,view:0,shake:0,fov:62},this.r=ee(1234),this.route=null,this.target=null,this.view={},this.parts={orbit:0}}_markers(){let t=this.scene,e=document.createElement("canvas");e.width=64,e.height=64;let n=e.getContext("2d");n.fillStyle="rgba(46,196,182,0.55)",n.fillRect(0,0,64,64),n.fillStyle="rgba(255,255,255,0.95)",n.beginPath(),n.moveTo(14,44),n.lineTo(32,18),n.lineTo(50,44),n.lineTo(40,44),n.lineTo(32,32),n.lineTo(24,44),n.fill(),this.ribbonTex=new xn(e),this.ribbonTex.wrapS=this.ribbonTex.wrapT=Di,this.ribbonTex.colorSpace=ye,this.ribbon=new ft(new we,new ke({map:this.ribbonTex,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.ribbon.frustumCulled=!1,this.ribbon.renderOrder=2,t.add(this.ribbon);let i=new Kt(2.2,2.2,60,20,1,!0);i.translate(0,30,0);let r=document.createElement("canvas");r.width=4,r.height=128;let o=r.getContext("2d"),a=o.createLinearGradient(0,0,0,128);a.addColorStop(0,"rgba(46,196,182,0)"),a.addColorStop(1,"rgba(46,196,182,0.75)"),o.fillStyle=a,o.fillRect(0,0,4,128);let c=new xn(r);this.beacon=new ft(i,new ke({map:c,transparent:!0,depthWrite:!1,side:Pe,blending:zr})),this.beacon.visible=!1,t.add(this.beacon),this.ring=new ft(new go(.75,1,32),new ke({color:3065014,transparent:!0,opacity:.9,side:Pe,depthWrite:!1})),this.ring.rotation.x=-Math.PI/2,this.ring.visible=!1,t.add(this.ring);let l=new An(.7,1.9,4);l.rotateX(Math.PI/2),this.arrow=new ft(l,new ae({color:3065014,emissive:3065014,emissiveIntensity:.6,roughness:.3})),this.arrow.visible=!1,t.add(this.arrow),this.rider=Ro(ee(5)),this.rider.visible=!1,t.add(this.rider),this.riderTag=new oo(new Hs({depthTest:!1,transparent:!0})),this.riderTag.scale.set(4,1,1),this.riderTag.visible=!1,this.riderTag.renderOrder=5,t.add(this.riderTag),this.coneG=Id(),this.barrierG=Ld(),this.boardG=Dd(),this.diggerG=Nd(),this.workMat=new ae({vertexColors:!0,roughness:.6})}_tag(t){let e=document.createElement("canvas");e.width=256,e.height=64;let n=e.getContext("2d");n.fillStyle="rgba(11,30,36,0.85)",n.beginPath(),n.roundRect?n.roundRect(2,2,252,60,14):n.rect(2,2,252,60),n.fill(),n.strokeStyle="#2ec4b6",n.lineWidth=4,n.stroke(),n.fillStyle="#fff",n.font="bold 30px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(t,128,34);let i=new xn(e);i.colorSpace=ye,this.riderTag.material.map=i,this.riderTag.material.needsUpdate=!0}_reset(t){this.r=ee(t);for(let e of this.city.edges)e.closed=!1;for(let e of this.city.nodes)e.glitch=!1;for(this.traffic.clear(),this.walkers.clear();this.works.children.length;)this.works.remove(this.works.children[0]);for(;this.porch.children.length;)this.porch.remove(this.porch.children[0]);this.barriers=[],this.phase="drive",this.robot.visible=!1,this.carMesh.visible=!0,this.ring.visible=!1,this.rider.visible=!1,this.riderTag.visible=!1;for(let e in this.rooms)this.rooms[e].group.visible=!1;this.world.root.visible=!0,this.route=null,this.target=null,this.beacon.visible=!1,this.ribbon.visible=!1,this.camTicket=new Map,this.lastNode=-1,this.report=0,this.reportCar=null,this.comfort=null,this.toastCool={},this.ended=!1,this.paused=!1,this.car.up={motor:this.save.up.motor,steer:this.save.up.steer},this.car.reverse=!1}_placeCarAt(t){let e=this.city,n=e.edges[t.curb.edge],i=e.nodes[n.a],r=t.side>0,o=r?n.a:n.b,a=r?t.s:n.len-t.s,c=e.lanePos(n,o,0,a);this.car.place(c.x,c.z,Math.atan2(c.dx,c.dz))}startShift(){let t=this.save,e=xi[t.day];this.mode="shift",this._reset(t.week*100+t.day*7+1),this.day={idx:t.day,def:e,time:0,length:(this.S.shift||12)*60,job:null,done:[],next:2,earned:0,tips:0,fines:0,repairs:0,bounties:0,jobs:0,late:0,tickets:0,crashes:0,rep0:{...t.rep}},this.glitch=e.key==="glitch",this.traffic.rogueRate=this.glitch?.2:.05+(t.week-1)*.015,this.traffic.max=(this.R.quality==="low"?20:30)+Math.min(10,(t.week-1)*3),this._construction(this.glitch?5:2+Math.min(2,t.week-1)),this.glitch&&this._glitchSignals(10),this.dispatch=new Lo(this.city,e.key,t.week,t.week*31+t.day);let n=this.city.places.depot[0];this._placeCarAt(n),this.ping={t:0,x:this.car.x,z:this.car.z,show:0},this.tod=.05,this.R.setTime(this.tod,0,this.car),this.ui.toast(`${e.title}`,"day",3200)}startFree(t=.35){this.mode="free",this._reset(77),this.glitch=!1,this.traffic.rogueRate=.04,this.traffic.max=this.R.quality==="low"?20:30,this._construction(2);let e=this.city.buildings.find(n=>n.name==="Old Mission Hotel")||this.city.places.depot[0];this._placeCarAt(e),this.tod=t,this.R.setTime(t,0,this.car),this.freeDest=null}startSweep(){this.mode="sweep",this._reset(4242),this.glitch=!1,this.traffic.rogueRate=0,this.traffic.max=14;let t=this.city,e=t.nodes.filter(c=>c.signal&&Pn(c.x,c.z)==="downtown"),n=[],i=this.r;for(;n.length<Math.min(20,e.length);){let c=e[Math.floor(i()*e.length)];n.includes(c)||n.push(c)}for(let c of n)c.glitch=!0;this.sweep={left:180,nodes:n,restored:0,shields:3,inv:0,score:0,hunters:0};let r=t.nodes.reduce((c,l)=>Math.hypot(l.x-0,l.z-0)<Math.hypot(c.x,c.z)?l:c,t.nodes[0]),o=t.edges[r.edges[0]],a=t.lanePos(o,o.a,0,Math.min(o.len-o.trimB-5,o.trimA+12));this.car.place(a.x,a.z,Math.atan2(a.dx,a.dz)),this.tod=.5,this.R.setTime(.5,1,this.car),this.ui.toast("Night Sweep: restore the glitched signals","day",3e3)}startAttract(){this.mode="attract",this._reset(9),this.glitch=!1,this.traffic.rogueRate=.04,this.traffic.max=26;let t=this.city.buildings.find(e=>e.name==="Old Mission Hotel")||this.city.places.depot[0];this._placeCarAt(t),this.tod=.32,this.R.setTime(this.tod,0,this.car),this._autoDest()}_autoDest(){let t=this.city.places,e=[...t.restaurant,...t.clinic,...t.hospital,...t.business.filter(n=>Pn(n.x,n.z)==="downtown")];for(let n=0;n<20;n++){let i=e[Math.floor(this.r()*e.length)];if(!(!i.curb||Math.hypot(i.x-this.car.x,i.z-this.car.z)<300)&&(this.target={b:i,curb:i.curb},this._reroute(),this.route))return}}_construction(t){let e=this.city,n=this.r,i=new Set;for(let a of["depot","lab","hospital","clinic","terminal"])for(let c of e.places[a])i.add(c.curb.edge);let r=0,o=0;for(this.closures=[];r<t&&o++<200;){let a=e.edges[Math.floor(n()*e.edges.length)];if(a.closed||i.has(a.id)||a.len-a.trimA-a.trimB<70||e.nodes[a.a].edges.length<3||e.nodes[a.b].edges.length<3)continue;a.closed=!0;let c=e.places.depot[0];if(![e.places.lab[0],...e.places.hospital].every(d=>e.route(c.curb.x||c.x,c.curb.z||c.z,1,0,d.curb))){a.closed=!1;continue}this._works(a),r++;let h=[e.nodes[a.a],e.nodes[a.b]].map(d=>d.edges.map(u=>e.edges[u].name).find(u=>u!==a.name)||"the next block");this.closures.push(`${a.name} between ${h[0]} and ${h[1]}`)}}_works(t){let e=this.city,n=e.nodes[t.a],i=Math.atan2(t.dx,t.dz),r=new Yt,o=new Le,a=new I(0,1,0),c=(h,d,u,f,g=1)=>{let x=new ft(h,this.workMat);x.position.set(d,0,u),x.rotation.y=f,x.scale.x=g,x.castShadow=!0,this.works.add(x)};for(let h of[t.trimA+2,t.len-t.trimB-2]){let d=n.x+t.dx*h,u=n.z+t.dz*h,f=Math.max(1,Math.round(t.hw*2/2.4));for(let g=0;g<f;g++){let x=-t.hw+1.2+g*(t.hw*2-2.4)/Math.max(1,f-1);c(this.barrierG,d-t.dz*x,u+t.dx*x,i+Math.PI/2)}this.barriers.push({x:d,z:u,w:t.hw*2,d:.7,rot:i,barrier:!0}),c(this.boardG,d-t.dz*(t.hw-.5)+t.dx*(h<t.len/2?-3:3),u+t.dx*(t.hw-.5)+t.dz*(h<t.len/2?-3:3),i+(h<t.len/2?Math.PI:0))}let l=t.len/2;c(this.diggerG,n.x+t.dx*l-t.dz*1.5,n.z+t.dz*l+t.dx*1.5,i+.4);for(let h=t.trimA+8;h<t.len-t.trimB-8;h+=7){let d=Math.sin(h)*t.hw*.6;c(this.coneG,n.x+t.dx*h-t.dz*d,n.z+t.dz*h+t.dx*d,0)}}_glitchSignals(t){let n=this.city.nodes.filter(i=>i.signal);for(let i=0;i<t&&n.length;i++)n.splice(Math.floor(this.r()*n.length),1)[0].glitch=!0}_stop(){let t=this.day&&this.day.job;return t?t.stops[t.i]:null}_setTarget(t){this.target=t?{b:t,curb:t.curb}:null,this.route=null,this.ribbonAge=99,t&&this._reroute()}_reroute(){if(!this.target){this.route=null;return}let t=this.car;this.route=this.city.route(t.x,t.z,Math.sin(t.h),Math.cos(t.h),this.target.curb),this.offRoute=0,this.ribbonAge=99}_routeProgress(){let t=this.route;if(!t)return null;let e=t.pts,n=this.car,i={d:1e9,i:0,t:0};for(let r=0;r<e.length-1;r++){let o=e[r],a=e[r+1],c=a[0]-o[0],l=a[1]-o[1],h=c*c+l*l||1,d=Math.max(0,Math.min(1,((n.x-o[0])*c+(n.z-o[1])*l)/h)),u=o[0]+c*d,f=o[1]+l*d,g=Math.hypot(n.x-u,n.z-f);g<i.d&&(i={d:g,i:r,t:d,px:u,pz:f})}return i}_nextTurn(t){let e=this.route,n=this.city;if(!e||!e.nodes||!e.nodes.length)return null;let i=e.pts,r=0,o=t.i,a=h=>[n.nodes[h].x,n.nodes[h].z],c=Math.hypot(i[o+1][0]-t.px,i[o+1][1]-t.pz);for(let h=o+1;h<i.length-1;h++)c+=Math.hypot(i[h+1][0]-i[h][0],i[h+1][1]-i[h][1]);let l=c;for(let h=0;h<e.nodes.length;h++){let d=e.nodes[h],u=a(d),f=u[0]-this.car.x,g=u[1]-this.car.z;if(f*Math.sin(this.car.h)+g*Math.cos(this.car.h)<-n.nodes[d].r-2&&Math.hypot(f,g)>n.nodes[d].r+4)continue;let m=h===0?null:n.edges[e.edgesPath[h]],p=h+1<e.nodes.length?n.edges[e.edgesPath[h+1]]:n.edges[e.endEdge],v=h===0?null:e.nodes[h-1],_;m&&v!==null?_=n.out(m,v):_=[Math.sin(this.car.h),Math.cos(this.car.h)];let y=n.out(p,d),E=_[0]*y[1]-_[1]*y[0],w=_[0]*y[0]+_[1]*y[1],S=Math.hypot(f,g);if(!(w>.82))return{dir:E>0?"left":"right",sharp:w<-.3,street:p.name,dist:S,total:l}}return{dir:"arrive",dist:l,total:l,street:this.target&&this.target.b?this.target.b.name:""}}_buildRibbon(t){let e=this.route;if(!e||!t){this.ribbon.visible=!1;return}let n=[[t.px,t.pz],...e.pts.slice(t.i+1)],i=[],r=[],o=[],a=0,c=.9;for(let h=0;h<n.length-1&&a<1500;h++){let d=n[h],u=n[h+1],f=u[0]-d[0],g=u[1]-d[1],x=Math.hypot(f,g);if(x<.1)continue;let m=-g/x*c,p=f/x*c,v=i.length/3;i.push(d[0]-m,.14,d[1]-p,d[0]+m,.14,d[1]+p,u[0]+m,.14,u[1]+p,u[0]-m,.14,u[1]-p),r.push(0,a/3,1,a/3,1,(a+x)/3,0,(a+x)/3),o.push(v,v+2,v+1,v,v+3,v+2),a+=x}let l=new we;l.setAttribute("position",new Wt(i,3)),l.setAttribute("uv",new Wt(r,2)),l.setIndex(o),this.ribbon.geometry.dispose(),this.ribbon.geometry=l,this.ribbon.visible=!0}update(t,e){t=Math.min(t,.05),this.t+=t,this.mode==="shift"&&this._shiftTick(t),this.mode==="sweep"&&this._sweepTick(t),this.phase==="drive"?this._drive(t,e):this._walk(t,e);let n=this.phase==="inside"?{x:this.car.x,z:this.car.z}:this.phase==="walk"?{x:this.robot.position.x,z:this.robot.position.z}:{x:this.car.x,z:this.car.z,h:this.car.h};if(this.phase!=="inside"){let r=this.phase==="drive"?{x:this.car.x,z:this.car.z,solid:!0}:{x:this.car.x,z:this.car.z,solid:!0};this.traffic.update(t,this.t,{...n,avoid:[this.car]},r,this.mode==="sweep"?{chaseSpeed:11+(180-this.sweep.left)*.04}:{}),this.walkers.update(t,n)}this._markersTick(t),this._camera(t);let i=this.mode==="sweep"?1:0;(!this._lt||this.t-this._lt>1)&&(this._lt=this.t,this.R.setTime(this.tod,i,this.phase==="inside"?this._roomFocus():n)),this.R.follow(this.phase==="inside"?this._roomFocus():n),this.world.update(this.t,i,n),this._hudState()}_roomFocus(){let t=this.room;return t?{x:t.ox,z:t.oz}:{x:this.car.x,z:this.car.z}}_shiftTick(t){let e=this.day;if(this.phase!=="inside"&&(e.time+=t),this.tod=.05+.9*Math.min(1,e.time/e.length),!e.job&&!this.ended&&(e.next-=t,e.next<=0)){if(e.time>e.length-20){this._endShift();return}e.job=this.dispatch.next({x:this.car.x,z:this.car.z}),e.job.left=e.job.due,e.job.carry=null,this._stopBegin(),this.ui.toast(`New job: ${e.job.title}`,"job",2600),this.audio.sfx("job")}let n=e.job;if(n&&(n.left-=t,n.left<0&&!n.lateSaid&&(n.lateSaid=!0,this.ui.toast("Running late on this job","warn",2200)),n.coldLeft!==void 0&&n.carry&&(n.coldLeft-=t*(this.phase==="inside"?.3:1),n.coldLeft<0&&!n.spoiled&&(n.spoiled=!0,this.ui.toast(n.type==="food"?"The food has gone cold":"The specimens warmed up: they may be spoiled","bad",3e3),this.audio.sfx("bad")))),e.time>=e.length&&!this.ended&&this.phase==="drive"&&(n&&n.i>0?(this._overtime||(this._overtime=!0,this.ui.toast("Shift is over: finish this job, then clock out","warn",3e3)),e.time>e.length+120&&this._endShift()):this._endShift()),this.glitch){let i=this.ping;i.t+=t,i.show=Math.max(0,i.show-t),i.t>=Xx[this.save.up.nav||0]&&(i.t=0,i.x=this.car.x,i.z=this.car.z,i.h=this.car.h,i.show=3,this.audio.sfx("ping"))}}_endShift(){if(this.ended)return;this.ended=!0;let t=this.day;t.job&&t.job.i>0&&(t.late++,this._rep(t.job.type==="lab"?"trust":t.job.type==="taxi"?"passenger":"commercial",-4)),this.ui.onShiftEnd&&this.ui.onShiftEnd(t)}_stopBegin(){let t=this._stop();if(this.rider.visible=!1,this.riderTag.visible=!1,!t){this._setTarget(null);return}if(this._setTarget(t.b),t.kind==="board"){let e=t.b,n=this.city.edges[e.curb.edge],i=-n.dz*e.side,r=n.dx*e.side,o=this.city.nodes[n.a],a=o.x+n.dx*e.s+i*(n.hw+1.4),c=o.z+n.dz*e.s+r*(n.hw+1.4);this.rider.position.set(a,.05,c),this.rider.rotation.y=Math.atan2(-i,-r),this.rider.visible=!0,this.rider.userData.bag.visible=this.day.job.tag==="airport",this._tag(`\u{1F64B} ${this.day.job.rider}`),this.riderTag.visible=!0,this.riderTag.position.set(a,3.1,c)}}_stopDone(){let t=this.day.job,e=t.stops[t.i];t.i++,e.kind==="pickup"&&(t.carry=e.item==="stack"?"box":e.item,e.item==="stack"&&(t.boxes=e.count),t.type==="lab"&&(t.coldLeft=t.cold+this.save.up.cryo*45),t.type==="food"&&(t.coldLeft=t.hot+this.save.up.cryo*45)),e.kind==="drop"&&t.type==="hotshot"&&(t.boxes--,this._payPart(t,e)),t.i>=t.stops.length?this._jobDone():this._stopBegin()}_payPart(t,e){let n=t.left<0,i=Math.round(t.pay/t.parcels*(n?.6:1));this._earn(i),this._rep("commercial",n?-2:2),this.ui.toast(`${n?"Late delivery":"Delivered"} to ${e.b.name}: +$${i}`,n?"warn":"good",2200)}_jobDone(){let t=this.day,e=t.job,n=e.left<0,i="",r="good";if(e.type==="lab"){let o=e.pay;n&&(o=Math.round(o*.6)),e.spoiled&&(o=Math.round(o*.25)),this._earn(o),this._rep("trust",e.spoiled?-8:n?-3:e.stat?6:4),i=e.spoiled?`Specimens arrived warm. +$${o}`:n?`Specimens delivered late. +$${o}`:`Specimens delivered cold and on time. +$${o}`,(e.spoiled||n)&&(r="warn")}else if(e.type==="hotshot"){let o=n?0:15;o&&this._earn(o),i=n?"Hot shot route finished":`Hot shot route finished on time: +$${o} bonus`}else if(e.type==="food"){let o=e.pay;(n||e.spoiled)&&(o=Math.round(o*.6));let a=!n&&!e.spoiled?3+Math.floor(this.r()*6):0;this._earn(o),a&&(this._earn(a),t.tips+=a),this._rep("commercial",e.spoiled?-4:n?-3:3),i=`Order delivered${e.spoiled?" cold":""}. +$${o}${a?` and a $${a} tip`:""}`,(e.spoiled||n)&&(r="warn")}else e.type==="taxi"&&(i=e.rateMsg||"Ride finished");t.jobs++,n&&t.late++,this.ui.toast(i,r,3200),this.audio.sfx(r==="good"?"done":"meh"),t.job=null,t.next=2.5,this._setTarget(null),this.comfort=null}_earn(t){this.day.earned+=t,this.save.money+=t}_rep(t,e){let n=this.save.rep;n[t]=Math.max(0,Math.min(100,n[t]+e)),this.ui.repPulse&&this.ui.repPulse(t,e)}_nearStop(){let t=this._stop();if(!t)return null;let e=this.car,n=t.b,i=Math.hypot(e.x-n.door.x,e.z-n.door.z),r=Math.hypot(e.x-n.curb.x,e.z-n.curb.z);return t.kind==="board"?Math.hypot(e.x-this.rider.position.x,e.z-this.rider.position.z)<20?t:null:Math.min(r,i-n.d*.1)<24||i<30+(n.special?20:0)?t:null}_drive(t,e){let n=this.car,i=this.city.limitAt(n.x,n.z),r=this.S.allowance,o=r<0||this.mode==="sweep"?1/0:(i+r)*Mn,a=e.steer,c=e.pedal;if(this.mode==="attract"||e.autopilot){let f=this._autopilot();a=f.steer,c=f.pedal}e.reverse&&(Math.abs(n.v)<1.5?(n.reverse=!n.reverse,this.audio.sfx("click")):this.ui.toast("Slow down to change direction","info",1200)),n.step(t,a,c,o);let l=this.city.roadClearance(n.x,n.z);if(this.offroad=l>1.2,this.offroad&&Math.abs(n.v)>6){let f=Math.exp(-t*.6);n.vx*=f,n.vz*=f}let h=this.city._bnear(n.x,n.z).concat(this.barriers.filter(f=>Math.abs(f.x-n.x)<40&&Math.abs(f.z-n.z)<40)),d=n.collide(h,this.traffic.cars);d&&d.speed>2.2&&this._crash(d),this.carMesh.position.set(n.x,Math.max(.03,vn(n.x,n.z)),n.z),this.carMesh.rotation.set(0,n.h,0),this.carMesh.rotation.z=Fi(this.carMesh.rotation.z,Math.max(-.06,Math.min(.06,n.aLat*.006)),.2),this.carMesh.rotation.x=Fi(this.carMesh.rotation.x,Math.max(-.04,Math.min(.04,-n.aLong*.004)),.2);let u=this.carMesh.userData;for(let f of u.wheels)f.w.rotation.x+=n.v*t/.38,f.front&&(f.piv.rotation.y=n.steer*1.2);if(u.spin.rotation.y+=t*9,u.tail.emissiveIntensity=n.pedal<=.12&&Math.abs(n.v)>.5?2.2:n.reverse?1.6:.6,u.head.emissiveIntensity=this.mode==="sweep"?3:1.2,this.audio.engine(Math.abs(n.v),n.pedal,n.slip),this._rules(t),this._rogues(t),this.comfort&&this._comfortTick(t),this.mode==="shift"&&this.day.job){let f=this._nearStop(),g=Math.abs(n.v)<1;if(f&&f.kind==="board"?(g&&this._board(t),this.action=null):f&&f.kind==="alight"?(g&&this._alight(t),this.action=null):f?this.action=g?{label:"STEP OUT",icon:"\u{1F916}",go:()=>this._deploy()}:{label:"STOP HERE",icon:"\u{1F916}",disabled:!0}:this.action=null,this.route&&!this.glitch){let x=this._routeProgress();x&&x.d>24?(this.offRoute+=t,this.offRoute>1.2&&this._reroute()):this.offRoute=0}}else if(this.mode==="free"||this.mode==="attract"){if(this.action=null,this.target){let f=this.target.b;if(Math.hypot(n.x-f.curb.x,n.z-f.curb.z)<25)this.mode==="attract"?this._autoDest():(this.ui.toast(`Arrived at ${f.name}`,"good",2e3),this._setTarget(null));else if(this.route){let x=this._routeProgress();x&&x.d>24?(this.offRoute+=t,this.offRoute>1.2&&this._reroute()):this.offRoute=0}}}else this.action=null;e.action&&this.action&&this.action.go&&!this.action.disabled&&this.action.go(),this._nodeTick()}_crash(t){let e=t.speed;if(window.__crashLog&&window.__crashLog.push({what:t.what,sp:+e.toFixed(1),x:Math.round(this.car.x),z:Math.round(this.car.z),rogue:t.other&&t.other.rogue,t:Math.round(this.t)}),this.cam.shake=Math.min(1.2,e/8),this.audio.sfx("crash",Math.min(1,e/12)),this.ui.vibrate(Math.min(220,40+e*14)),this.mode==="sweep"){t.what==="car"&&t.other.rogue&&this.sweep.inv<=0&&(this.sweep.shields--,this.sweep.inv=2.5,t.other.recalled=!0,t.other.dead=!0,this.ui.toast(this.sweep.shields>0?`A rogue hit you: ${this.sweep.shields} shields left`:"Shields down","bad",2200),this.sweep.shields<=0&&this._sweepEnd());return}if(this.mode!=="shift")return;let n=this.day;if(!this._lastCrash||this.t-this._lastCrash>1.2){this._lastCrash=this.t,n.crashes++;let i=Math.round(8+e*5);n.repairs+=i,this.save.money-=i;let r=t.what==="car"&&t.other.rogue;!r&&e>5&&this._rep("commercial",-1);let o=n.job;o&&o.carry==="cooler"&&e>4?(this._rep("trust",-2),this.ui.toast(`Crash: repairs $${i}. Specimens jostled.`,"bad",2200)):o&&o.carry==="food"&&e>4?(o.coldLeft=Math.max(0,(o.coldLeft||0)-40),this.ui.toast(`Crash: repairs $${i}. Something spilled.`,"bad",2200)):this.ui.toast(`${r?"A rogue AI hit you":"Crash"}: repairs $${i}`,"bad",1800),this.comfort&&this._discomfort(1,"rough")}}_rules(t){if(this.mode!=="shift"&&this.mode!=="free")return;let e=this.city,n=this.car,i=Fc(n.v);for(let o of e.speedCams){if(Math.abs(o.x-n.x)>20||Math.abs(o.z-n.z)>20||Math.hypot(o.x-n.x,o.z-n.z)>16||this.camTicket.get("s"+o.id)>this.t)continue;let a=e.edges[o.edge].limit;i>a+11&&(this.camTicket.set("s"+o.id,this.t+12),this._ticket("speed",`Speed camera: 9PXD900 at ${Math.round(i)} in a ${a}`,35+Math.round((i-a-11)*8)))}let r=e.nearest(n.x,n.z);if(r){for(let o of[r.e.a,r.e.b]){let a=e.nodes[o],c=Math.hypot(a.x-n.x,a.z-n.z);if(c<a.r&&this.lastNode!==o&&!(this.camTicket.get("r"+o)>this.t)&&(this.lastNode=o,this.camTicket.set("r"+o,this.t+10),a.signal&&!a.glitch&&i>6&&this.prevEdge!==void 0)){let l=e.edges[this.prevEdge];l&&(l.a===o||l.b===o)&&e.signal(a,l,this.t)==="r"&&(window.__crashLog&&window.__crashLog.push({what:"RED",node:o,glitch:!!a.glitch,prevEdge:this.prevEdge,x:Math.round(n.x),z:Math.round(n.z),t:Math.round(this.t),mph:Math.round(i)}),a.lightCam?this._ticket("red","Red-light camera: 9PXD900 ran a red",60):this.comfort?this._discomfort(.6,"rough"):(!this.toastCool.red||this.t>this.toastCool.red)&&(this.toastCool.red=this.t+8,this.ui.toast("That light was red","warn",1500)))}c>a.r+6&&this.lastNode===o&&(this.lastNode=-1)}r.d<r.e.hw&&(this.prevEdge=r.e.id)}}_ticket(t,e,n){if(this.audio.sfx("flash"),this.ui.flash(),this.mode==="shift"){let i=this.day;i.tickets++,i.fines+=n,this.save.money-=n,this._rep("commercial",t==="red"?-3:-2),this.comfort&&this._discomfort(.5,"flash")}this.ui.toast(`\u{1F4F8} ${e}. Fine $${n}`,"bad",3200)}_rogues(t){if(this.mode==="attract")return;let e=this.car,n=null,i=1e9;for(let o of this.traffic.cars){if(!o.rogue||o.recalled)continue;let a=Math.hypot(o.x-e.x,o.z-e.z);a<i&&(i=a,n=o)}this.nearRogue=n&&i<120?{x:n.x,z:n.z,d:i}:null;let r=this.mode==="sweep"?2.5:Wx[this.save.up.threat||0];n&&i<16?(this.reportCar!==n&&(this.reportCar=n,this.report=0),this.report+=t,this.report>=r&&(n.recalled=!0,this.report=0,this.reportCar=null,this.audio.sfx("report"),this.mode==="shift"?(this._earn(40),this.day.bounties+=40,this._rep("commercial",1),this.ui.toast("Rogue AI reported and recalled: $40 bounty","good",2600)):this.mode==="sweep"?(this.sweep.score+=50,setTimeout(()=>{n.dead=!0},3e3),this.ui.toast("Rogue recalled: +50","good",1600)):this.ui.toast("Rogue AI reported and recalled","good",2200))):(this.report=Math.max(0,this.report-t*2),this.report===0&&(this.reportCar=null)),this.reportFrac=this.reportCar?Math.min(1,this.report/r):0}_nodeTick(){if(!(this.glitch||this.S.nav==="arrow"||this.mode==="free"))return;let t=this.city,e=this.car,n=t.nearest(e.x,e.z);if(n)for(let i of[n.e.a,n.e.b]){let r=t.nodes[i];if(Math.hypot(r.x-e.x,r.z-e.z)<r.r+2&&this._callNode!==i){this._callNode=i;let o=[...new Set(r.edges.map(a=>t.edges[a].name))];o.length>1&&this.ui.street(o.slice(0,3).join("  \xD7  "))}}}_board(t){this._boardT=(this._boardT||0)+t;let e=this.rider.position,n=this.car,i=n.x-Math.cos(n.h)*1.4,r=n.z+Math.sin(n.h)*1.4,o=i-e.x,a=r-e.z,c=Math.hypot(o,a);if(c>.4&&(e.x+=o/c*Math.min(c,2.2*t),e.z+=a/c*Math.min(c,2.2*t),this.rider.rotation.y=Math.atan2(o,a),Wc(this.rider,t,1.4)),this.riderTag.position.set(e.x,3.1,e.z),c<.6||this._boardT>6){this._boardT=0,this.rider.visible=!1,this.riderTag.visible=!1;let l=this.day.job;this.comfort={score:5,cool:0,chat:6,rough:0,smoothT:0},this.ui.chat(l.rider,l.tag==="airport"?Do("airport",this.r):`Hi! ${l.stops[1].b.name}, please.`),this.audio.sfx("door"),this._stopDone()}}_alight(t){if(!this._alightT){this._alightT=.001;let c=this.car;this.rider.visible=!0,this.rider.userData.bag.visible=!1,this.rider.position.set(c.x-Math.cos(c.h)*1.6,.05,c.z+Math.sin(c.h)*1.6),this.audio.sfx("door"),this._rateRide()}this._alightT+=t;let e=this.day.job,n=e.stops[e.i],i=this.rider.position,r=n.b.door.x-i.x,o=n.b.door.z-i.z,a=Math.hypot(r,o);a>.5&&(i.x+=r/a*2*t,i.z+=o/a*2*t,this.rider.rotation.y=Math.atan2(r,o),Wc(this.rider,t,1.3)),this._alightT>1.6&&(this._alightT=0,this.rider.visible=!1,this.comfort=null,this._stopDone())}_rateRide(){let t=this.day,e=t.job,n=this.comfort||{score:4},i=e.left<0,r=n.score-(i?.8:0),o=Math.max(1,Math.min(5,Math.round(r*2)/2)),a=e.pay,c=o>=4.5?4+Math.floor(this.r()*5):o>=4?2:0;this._earn(a),c&&(this._earn(c),t.tips+=c),this._rep("passenger",Math.round((o-3)*2.5));let l="\u2605".repeat(Math.floor(o))+(o%1?"\xBD":"");e.rateMsg=`${e.rider} rated the ride ${l} (${o}). Fare $${a}${c?` + $${c} tip`:""}`,e.stars=o}_discomfort(t,e){let n=this.comfort;if(!n)return;let i=1-.25*(this.save.up.comfort||0);n.score=Math.max(1,n.score-t*i),n.cool<=0&&this.day&&this.day.job&&(n.cool=6,this.ui.chat(this.day.job.rider,Do(e==="flash"?"flash":"rough",this.r)))}_comfortTick(t){let e=this.comfort,n=this.car;if(e.cool-=t,e.chat-=t,e.rough-=t,Math.abs(n.aLong)>5.2&&e.rough<=0&&(e.rough=1.2,this._discomfort(.12,"rough")),Math.abs(n.aLat)>6.8&&e.rough<=0&&(e.rough=1.2,this._discomfort(.15,"rough")),this.offroad&&Math.abs(n.v)>3&&this._discomfort(.25*t,"rough"),e.chat<=0){e.chat=18+this.r()*12;let i=this.day.job;i&&this.ui.chat(i.rider,Do(e.score>4.6&&this.r()<.4?"smooth":i.tag&&this.r()<.5?i.tag:"generic",this.r))}}_deploy(){let t=this._stop();if(!t)return;let e=this.car,n=-Math.cos(e.h),i=Math.sin(e.h),r=(t.b.door.x-e.x)*n+(t.b.door.z-e.z)*i>=0?1:-1;this.robot.position.set(e.x+n*1.7*r,.05,e.z+i*1.7*r),this.robot.rotation.y=Math.atan2(t.b.door.x-this.robot.position.x,t.b.door.z-this.robot.position.z),this.robot.visible=!0,this.phase="walk",this.walk={stop:t,carry:t.kind==="drop"?t.item:null,done:!1,inside:!1,step:"door",auto:this.S.autoWalk,stuck:0,last:{x:0,z:0},side:0,anim:0},this.cam.yaw=this.robot.rotation.y,e.v=0,e.vx=e.vz=0,this.audio.sfx("door"),this.ui.vibrate(25)}_walkTarget(){let t=this.walk,e=t.stop,n=e.b;if(t.inside)return t.done?{x:this.room.door.x,z:this.room.door.z,act:"exit"}:{x:this.room.counter.x,z:this.room.counter.z,act:e.kind==="pickup"?"pick":"give"};if(!t.done)return{x:n.door.x,z:n.door.z,act:qc(n)&&!e.curbOnly?"enter":"porch"};let i=this.car,r=-Math.cos(i.h),o=Math.sin(i.h),a=(this.robot.position.x-i.x)*r+(this.robot.position.z-i.z)*o>=0?1:-1;return{x:i.x+r*1.6*a,z:i.z+o*1.6*a,act:"car"}}_walk(t,e){let n=this.walk,i=this.robot,r=i.position;if(this.fading){kc(i,t,0,n.carry);return}let o=this._walkTarget(),a=3+.6*(this.save.up.legs||0),c=0,l=0,h=Math.hypot(e.joyX||0,e.joyY||0);if(e.auto&&(n.auto=!n.auto),h>.15){n.auto=!1;let g=Math.sin(this.cam.yaw),x=Math.cos(this.cam.yaw),m=-Math.cos(this.cam.yaw),p=Math.sin(this.cam.yaw);c=g*-e.joyY+m*e.joyX,l=x*-e.joyY+p*e.joyX;let v=Math.hypot(c,l);c/=v,l/=v,c*=Math.min(1,h),l*=Math.min(1,h)}else if(n.auto){let g=o.x-r.x,x=o.z-r.z,m=Math.hypot(g,x);m>.3&&(g/=m,x/=m),n.stuck+=t,n.stuck>.8&&(Math.hypot(r.x-n.last.x,r.z-n.last.z)<.5?n.side=n.side?-n.side:1.5:n.side&&(n.side*=.5),Math.abs(n.side)<.2&&(n.side=0),n.last={x:r.x,z:r.z},n.stuck=0),c=g-x*n.side,l=x+g*n.side;let p=Math.hypot(c,l)||1;c/=p,l/=p,m<.3&&(c=l=0)}let d=Math.hypot(c,l);if(d>.01){let g=Math.atan2(c,l);i.rotation.y+=tr(i.rotation.y,g)*Math.min(1,t*10),r.x+=c*a*t,r.z+=l*a*t,n.anim+=t,Math.floor(n.anim*3.6)!==Math.floor((n.anim-t)*3.6)&&this.audio.sfx("step")}let u=n.inside?this.room.solids:this.city._bnear(r.x,r.z);for(let g=0;g<2;g++)for(let x of u){let m=cr(x,r.x,r.z,.38);m&&(r.x+=m.nx*m.depth,r.z+=m.nz*m.depth)}if(n.inside)r.y=0;else{let g=this.car,x=r.x-g.x,m=r.z-g.z,p=x*Math.sin(g.h)+m*Math.cos(g.h),v=-x*Math.cos(g.h)+m*Math.sin(g.h);if(Math.abs(p)<2.6&&Math.abs(v)<1.35){let _=1.35-Math.abs(v);r.x+=-Math.cos(g.h)*Math.sign(v||1)*_,r.z+=Math.sin(g.h)*Math.sign(v||1)*_}r.y=Math.max(.05,vn(r.x,r.z))}kc(i,t,d*a,n.carry);let f=Math.hypot(o.x-r.x,o.z-r.z);f<(o.act==="car"?1.7:1.2)&&this._walkAct(o.act),this.action={label:n.auto?"WALKING\u2026":"AUTO WALK",icon:"\u{1F9BF}",go:()=>{n.auto=!n.auto}},e.action&&this.action.go&&this.action.go(),this.walkHint={act:o.act,d:f}}_walkAct(t){let e=this.walk,n=e.stop;if(t==="enter"){let i=qc(n.b),r=this.rooms[i];this._fade(()=>{this.room=r,e.inside=!0,r.group.visible=!0,this.world.root.visible=!1,this._showCity(!1),this.robot.position.set(r.spawn.x,0,r.spawn.z),this.robot.rotation.y=0,this.cam.yaw=0,this.phase="inside",this._snapCam=!0,this.ui.toast(n.b.name,"info",1600)})}else if(t==="exit")this._fade(()=>{let i=this.room;i.group.visible=!1,this.world.root.visible=!0,this._showCity(!0),e.inside=!1,this.room=null,this.phase="walk";let r=n.b,o=r.front[0],a=r.front[1];this.robot.position.set(r.door.x+o*1.6,.05,r.door.z+a*1.6),this.robot.rotation.y=Math.atan2(o,a),this.cam.yaw=this.robot.rotation.y,this._snapCam=!0});else if(t==="pick"||t==="give"){if(e.done)return;e.done=!0,t==="pick"?(e.carry=n.item==="stack"?"stack":n.item,this.ui.toast(n.item==="stack"?`Loaded ${n.count} parcels`:n.item==="cooler"?"Specimen cooler collected":"Order collected","good",1800)):(e.carry=null,this.ui.toast(n.item==="cooler"?"Specimens handed over":"Parcel signed for","good",1800)),this.audio.sfx("pickup"),this.ui.vibrate(20),this._stopDone(),this._keepWalkStop(n)}else if(t==="porch"){if(e.done)return;e.done=!0,e.carry=null;let i=new ft(new ne(.45,.32,.36),new ae({color:n.item==="food"?15320170:n.item==="bag"?4020864:13146986,roughness:.9}));i.position.set(n.b.door.x-n.b.front[0]*.3,.2,n.b.door.z-n.b.front[1]*.3),i.castShadow=!0,this.porch.add(i),this.porch.children.length>12&&this.porch.remove(this.porch.children[0]),n.item!=="bag"?(this.ui.flash(),this.audio.sfx("photo"),this.ui.toast("\u{1F4F8} Proof-of-delivery photo sent","good",1800)):this.ui.toast("Suitcase set down at the curb","good",1600),this._stopDone(),this._keepWalkStop(n)}else t==="car"&&(this.robot.visible=!1,this.phase="drive",this.walk=null,this.audio.sfx("door"),this._snapCam=!1)}_keepWalkStop(t){this.walk.stop=t}_showCity(t){for(let e in this.traffic.meshes)this.traffic.meshes[e].visible=t;this.traffic.pods.visible=t;for(let e of this.walkers.parts)e.visible=t;this.carMesh.visible=t,this.works.visible=t,this.porch.visible=t,this.ribbon.visible=t&&!!this.route}_fade(t){this.fading=!0,this.ui.fade(()=>{t(),this.fading=!1})}_sweepTick(t){let e=this.sweep;if(this.ended)return;e.left-=t,e.inv-=t;let n=this.car,i=this.city;for(let a of e.nodes)a.glitch&&Math.hypot(a.x-n.x,a.z-n.z)<a.r+1&&Math.abs(n.v)<30*Mn&&(a.glitch=!1,e.restored++,e.score+=100,this.audio.sfx("restore"),this.ui.toast(`Signal restored (${e.restored}/${e.nodes.length})`,"good",1400));let r=this.traffic.cars.filter(a=>a.chase&&!a.dead),o=Math.min(6,2+Math.floor((180-e.left)/30));if(r.length<o){let a=this.traffic.spawn({x:n.x,z:n.z},160,330);a&&(a.rogue=!0,a.pod=!0,a.wob=!1,a.col.set("#2a1f36"),a.chase=n,a.drive=1)}for(let a of r)a.chase=n;e.restored>=e.nodes.length?(e.score+=Math.round(e.left)*5+e.shields*150,this._sweepEnd(!0)):e.left<=0&&this._sweepEnd()}_sweepEnd(t){if(this.ended)return;this.ended=!0;let e=this.sweep;e.win=!!t,e.score>(this.save.best.sweep||0)&&(this.save.best.sweep=e.score,e.newBest=!0),this.ui.onSweepEnd&&this.ui.onSweepEnd(e)}_autopilot(){let t=this.car;if(!this.route)return this.mode==="attract"&&this._autoDest(),{steer:0,pedal:0};let e=this._routeProgress();if(!e)return{steer:0,pedal:0};e.d>20&&this._reroute();let n=this.route.pts,i=5+Math.abs(t.v)*.35,r=e.px,o=e.pz,a=e.i;for(;a<n.length-1&&i>0;){let _=n[a+1][0],y=n[a+1][1],E=Math.hypot(_-r,y-o);E>=i?(r+=(_-r)/E*i,o+=(y-o)/E*i,i=0):(i-=E,r=_,o=y,a++)}let c=Math.atan2(r-t.x,o-t.z),l=tr(t.h,c),h=Math.max(-1,Math.min(1,-l*2.2/Math.max(.15,.6/(1+Math.abs(t.v)/11)))),u=this.city.limitAt(t.x,t.z)*Mn*.95,f=this._nextTurn(e);f&&f.dir!=="arrive"&&f.dist<45&&(u=Math.min(u,6+f.dist*.25)),f&&f.dir==="arrive"&&f.dist<60&&(u=Math.min(u,f.dist<4?0:1+(f.dist-4)*.3)),this.mode==="shift"&&this._nearStop()&&(u=0);let g=Math.sin(t.h),x=Math.cos(t.h);for(let _ of this.traffic.cars){let y=_.x-t.x,E=_.z-t.z,w=y*g+E*x,S=-y*x+E*g;w>0&&w<30&&Math.abs(S)<2&&(u=Math.min(u,Math.sqrt(Math.max(0,8*(w-7)))))}let m=this.city,p=m.nearest(t.x,t.z);if(p&&Math.hypot(p.e.dx,p.e.dz)>0){let _=p.e,y=_.dx*g+_.dz*x>0?_.b:_.a,E=m.nodes[y],w=Math.hypot(E.x-t.x,E.z-t.z)-E.r-2;if(E.signal&&!E.glitch&&w>0&&w<40&&m.signal(E,_,this.t)!=="g"){let S=t.v*t.v/8.4;(m.signal(E,_,this.t)==="r"||w>S)&&(this._apHold={n:E,e:_})}}if(this._apHold){let{n:_,e:y}=this._apHold,E=Math.hypot(_.x-t.x,_.z-t.z)-_.r-2;m.signal(_,y,this.t)==="g"||E<-1||E>60?this._apHold=null:u=Math.min(u,Math.sqrt(Math.max(0,2*3.5*(E-1))))}let v=Math.abs(t.v)<u?Math.min(1,.3+(u-Math.abs(t.v))*.25):Math.abs(t.v)>u+1.5?0:.11;return{steer:h,pedal:v}}_camera(t){let e=this.camera,n=this.cam,i,r,o,a,c,l,h=62;if(this.phase==="drive"){let g=this.car,x=Math.abs(g.v),m=x>2&&g.v>0?Math.atan2(g.vx,g.vz):g.h,p=g.reverse?g.h:Fi(g.h,g.h+tr(g.h,m),.5);n.yaw+=tr(n.yaw,p)*Math.min(1,t*(this.mode==="attract"?2:4.5));let v=this.S.camView??0,_=[7.2,9.5,13][this.S.camDist??1]+x*.08,y=[[_,2.9,5],[_*1.8,10,8],[34,46,18]],[E,w,S]=y[(n.view+v)%3];this.mode==="attract"&&(E=11+Math.sin(this.t*.1)*3,w=4+Math.sin(this.t*.07)*2),i=g.x-Math.sin(n.yaw)*E,o=g.z-Math.cos(n.yaw)*E,r=w+vn(g.x,g.z),a=g.x+Math.sin(n.yaw)*S,l=g.z+Math.cos(n.yaw)*S,c=1.1,h=60+Math.min(12,x*.3)}else{let g=this.robot.position,x=this.robot;n.yaw+=tr(n.yaw,x.rotation.y)*Math.min(1,t*1.6);let m=this.phase==="inside"?4.4:5.4,p=this.phase==="inside"?3:3.5;if(i=g.x-Math.sin(n.yaw)*m,o=g.z-Math.cos(n.yaw)*m,r=g.y+p,this.phase==="inside"&&this.room){let v=this.room;i=Math.max(v.ox-ys.W/2+.4,Math.min(v.ox+ys.W/2-.4,i)),o=Math.max(v.oz-ys.D/2+.4,Math.min(v.oz+ys.D/2-.4,o)),r=Math.min(r,ys.H-.4)}a=g.x+Math.sin(n.yaw)*1.5,l=g.z+Math.cos(n.yaw)*1.5,c=g.y+1.1,h=60}let d=this._snapCam?1:Math.min(1,t*6);if(this._snapCam=!1,n.x=Fi(n.x,i,d),n.y=Fi(n.y,r,d),n.z=Fi(n.z,o,d),this.phase==="drive"){let g=vn(n.x,n.z)+1.2;n.y<g&&(n.y=g)}let u=0,f=0;n.shake>0&&(n.shake=Math.max(0,n.shake-t*2.5),u=(Math.random()-.5)*n.shake*.6,f=(Math.random()-.5)*n.shake*.4),e.position.set(n.x+u,n.y+f,n.z),e.lookAt(a,c,l),n.fov=Fi(n.fov,h,Math.min(1,t*3)),Math.abs(e.fov-n.fov)>.05&&(e.fov=n.fov,e.updateProjectionMatrix())}cycleView(){this.cam.view=(this.cam.view+1)%3}_markersTick(t){let e=this.t,n=this.target&&this.target.b;if(n&&this.phase==="drive"&&!(this.glitch&&this.S.glitchBeacon===!1)?(this.beacon.visible=!0,this.beacon.position.set(n.door.x,0,n.door.z),this.beacon.material.opacity=.65+Math.sin(e*3)*.15):this.beacon.visible=!1,this.route&&!this.glitch&&this.S.nav!=="arrow"&&this.phase==="drive"?(this.ribbonAge=(this.ribbonAge||0)+t,this.ribbonAge>.4&&(this.ribbonAge=0,this._buildRibbon(this._routeProgress())),this.ribbonTex.offset.y=-e*1.2):this.ribbon.visible=!1,n&&this.phase==="drive"&&this.S.nav==="arrow"&&!this.glitch){let r=this.car;this.arrow.visible=!0,this.arrow.position.set(r.x,3.4+Math.sin(e*3)*.12,r.z),this.arrow.rotation.set(0,Math.atan2(n.door.x-r.x,n.door.z-r.z),0)}else this.arrow.visible=!1;if(this.phase!=="drive"&&this.walk){let r=this._walkTarget();this.ring.visible=!0,this.ring.position.set(r.x,(this.phase==="inside"?0:Math.max(.05,vn(r.x,r.z)))+.08,r.z);let o=1+Math.sin(e*5)*.12;this.ring.scale.set(o,o,o),this.ring.material.color.set(r.act==="car"?16763213:3065014)}else this.ring.visible=!1;this.rider.visible&&this.phase==="drive"&&(this.riderTag.position.y=3.1+Math.sin(e*3)*.1)}_hudState(){let t=this.car,e=this.view;if(e.phase=this.phase,e.mode=this.mode,e.mph=Math.round(Fc(t.v)),e.limit=this.city.limitAt(t.x,t.z),e.allow=this.S.allowance,e.reverse=t.reverse,e.action=this.action,e.glitch=this.glitch,e.heading=t.h,e.x=t.x,e.z=t.z,e.report=this.reportFrac||0,e.rogue=this.nearRogue,e.offroad=this.offroad,e.walkHint=this.phase==="drive"?null:this.walkHint,e.target=this.target?this.target.b:null,e.route=this.route&&!this.glitch&&this.S.nav!=="arrow"?this.route.pts:null,this.route&&this.phase==="drive"&&!this.glitch&&this.S.nav!=="arrow"){let n=this._routeProgress();e.turn=n?this._nextTurn(n):null}else e.turn=null;if(this.target&&(this.glitch||this.S.nav==="arrow")){let n=this.glitch?this.ping:t,i=this.target.b;e.bearing=Math.atan2(i.door.x-n.x,i.door.z-n.z),e.destDist=Math.hypot(i.door.x-n.x,i.door.z-n.z)}else e.bearing=null,e.destDist=null;if(e.ping=this.glitch?this.ping:null,this.mode==="shift"){let n=this.day;e.day=n.def,e.clock=480+Math.floor(540*Math.min(1,n.time/n.length)),e.money=this.save.money,e.job=n.job,e.stop=this._stop(),e.rep=this.save.rep,e.shiftLeft=n.length-n.time}else e.day=null,e.job=null,e.stop=null,e.clock=null,e.money=null,e.rep=null;e.sweep=this.mode==="sweep"?this.sweep:null,e.closures=this.barriers}};var Ms=typeof window<"u"&&!!window.ProxyNative,qd="proxydriver.save.v1",$d="proxydriver.settings.v1";function Yd(s){try{return Ms?window.ProxyNative.load(s):window.localStorage.getItem(s)}catch{return null}}function Zd(s,t){try{Ms?window.ProxyNative.save(s,t):window.localStorage.setItem(s,t)}catch{}}var qx={allowance:10,nav:"route",spring:!0,swap:!1,camDist:1,camView:0,shift:12,quality:"auto",sfx:.8,vibrate:!0,autoWalk:!1,units:"mph"};function ki(){return{v:1,created:Date.now(),week:1,day:0,money:0,tokens:0,rep:{trust:50,commercial:50,passenger:50},up:{motor:0,steer:0,legs:0,cryo:0,comfort:0,nav:0,threat:0},weekStats:{jobs:0,late:0,tickets:0,earned:0,crashes:0},best:{sweep:0},history:[],seenHelp:!1}}function Jd(){let s=Yd(qd);if(!s)return ki();try{let t=JSON.parse(s);if(!t||t.v!==1)return ki();let e=ki();for(let n of Object.keys(e))t[n]===void 0&&(t[n]=e[n]);for(let n of Object.keys(e.up))t.up[n]===void 0&&(t.up[n]=0);for(let n of Object.keys(e.rep))t.rep[n]===void 0&&(t.rep[n]=50);return t}catch{return ki()}}function On(s){Zd(qd,JSON.stringify(s))}function Kd(){let s=Yd($d),t=Object.assign({},qx);if(s)try{Object.assign(t,JSON.parse(s))}catch{}return t}function $c(s){Zd($d,JSON.stringify(s))}function Uo(s,t){if(s.vibrate)try{Ms&&window.ProxyNative.vibrate?window.ProxyNative.vibrate(t):navigator.vibrate&&navigator.vibrate(t)}catch{}}var pt=(s,t=document)=>t.querySelector(s),zo=(s,t,e)=>{let n=document.createElement(s);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n},$x=s=>{let t=Math.floor(s/60),e=s%60;return`${(t+11)%12+1}:${String(e).padStart(2,"0")} ${t<12?"AM":"PM"}`},Yc=s=>{let t=s<0;return s=Math.abs(Math.round(s)),`${t?"\u2212":""}${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`},jd=s=>s>=950?`${(s/1609.34).toFixed(1)} mi`:`${Math.round(s*3.281/10)*10} ft`,Zc=[0,5,10,15,20,30,40,-1],Oo=class{constructor(t,e){this.S=e,this.root=t,this.input={steer:0,pedal:0,action:!1,reverse:!1,view:!1,joyX:0,joyY:0},this._steerTarget=0,this._steerHeld=!1,this._pedalHeld=!1,this.keys={},this.cache={},this._build(),this._bindKeys(),this.visible(!1)}_build(){let t=this.root;t.innerHTML="";let e=this.h=zo("div","hud");t.appendChild(e),e.innerHTML=`
      <div class="tl"><div class="job"><div class="jt"></div><div class="js"></div><div class="jm"></div></div>
        <div class="reps"><div class="rep" data-k="trust"><b>\u{1FA7A}</b><i><s></s></i></div><div class="rep" data-k="commercial"><b>\u{1F4E6}</b><i><s></s></i></div><div class="rep" data-k="passenger"><b>\u{1F9D1}</b><i><s></s></i></div></div></div>
      <div class="tc"><div class="clock"><span class="day"></span><span class="time"></span><span class="money"></span></div><div class="banner"><span class="bi"></span><span class="bt"></span><span class="bd"></span></div><div class="street"></div></div>
      <div class="tr"><canvas class="mini"></canvas><div class="minibtns"><button class="b-map">MAP</button><button class="b-pause">\u275A\u275A</button></div></div>
      <div class="toasts"></div>
      <div class="chat"><b></b><span></span></div>
      <div class="speedo"><div class="limit"><small>SPEED<br>LIMIT</small><b></b></div><div class="spd"><b>0</b><small>MPH</small></div><button class="allow"></button></div>
      <div class="report"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"></circle><circle class="p" cx="20" cy="20" r="16"></circle></svg><span>REPORTING ROGUE</span></div>
      <div class="ctl-left"><div class="smallbtns"><button class="b-rev">R</button><button class="b-view">VIEW</button></div><div class="steer"><div class="track"><i></i></div><div class="knob">\u25C0 \u25B6</div></div></div>
      <div class="ctl-right"><button class="action"><span class="ai"></span><span class="al"></span></button><div class="pedal"><div class="fill"></div><span>GO</span></div></div>
      <div class="joyzone"><div class="joybase"><div class="joyknob"></div></div><div class="joyhint">drag to walk</div></div>
      <div class="sweephud"><b class="sw-left"></b><span class="sw-sig"></span><span class="sw-sh"></span><span class="sw-sc"></span></div>
      <div class="flash"></div>`,this.mini=pt(".mini",e),this.mctx=this.mini.getContext("2d"),this.fadeEl=zo("div","fadeov"),t.appendChild(this.fadeEl),this.mapEl=zo("div","mapview hidden",'<canvas></canvas><div class="maphead"><b>Riverside</b><span class="mapnote"></span><button class="close">\u2715</button></div>'),t.appendChild(this.mapEl),this._bindTouch(),pt(".b-map",e).onclick=()=>this.openMap(),pt(".b-pause",e).onclick=()=>this.onPause&&this.onPause(),pt(".close",this.mapEl).onclick=()=>this.closeMap(),pt(".b-rev",e).addEventListener("pointerdown",n=>{n.preventDefault(),this.input.reverse=!0}),pt(".b-view",e).addEventListener("pointerdown",n=>{n.preventDefault(),this.input.view=!0}),pt(".allow",e).addEventListener("pointerdown",n=>{n.preventDefault();let i=Zc.indexOf(this.S.allowance);this.S.allowance=Zc[(i+1)%Zc.length],this.onSettings&&this.onSettings()}),this.applyLayout()}applyLayout(){this.h.classList.toggle("swap",!!this.S.swap)}visible(t){this.h.style.display=t?"":"none",t||this.closeMap()}_bindTouch(){let t=this.h,e=pt(".steer",t),n=pt(".knob",e),i=y=>{let E=e.getBoundingClientRect(),w=E.width/2-30,S=(y-(E.left+E.width/2))/w;S=Math.max(-1,Math.min(1,S)),this._steerTarget=Math.sign(S)*Math.pow(Math.abs(S),1.35)},r=null;e.addEventListener("pointerdown",y=>{y.preventDefault(),r=y.pointerId,e.setPointerCapture(r),this._steerHeld=!0,i(y.clientX)}),e.addEventListener("pointermove",y=>{y.pointerId===r&&i(y.clientX)});let o=y=>{y.pointerId===r&&(r=null,this._steerHeld=!1,this.S.spring&&(this._steerTarget=0))};e.addEventListener("pointerup",o),e.addEventListener("pointercancel",o),this._knob=n,this._steerEl=e;let a=pt(".pedal",t),c=pt(".fill",a),l=null,h=y=>{let E=a.getBoundingClientRect(),w=1-(y-E.top)/E.height;this.input.pedal=Math.max(.3,Math.min(1,.3+.75*w))};a.addEventListener("pointerdown",y=>{y.preventDefault(),l=y.pointerId,a.setPointerCapture(l),this._pedalHeld=!0,a.classList.add("on"),h(y.clientY),Uo(this.S,8)}),a.addEventListener("pointermove",y=>{y.pointerId===l&&h(y.clientY)});let d=y=>{y.pointerId===l&&(l=null,this._pedalHeld=!1,this.input.pedal=0,a.classList.remove("on"))};a.addEventListener("pointerup",d),a.addEventListener("pointercancel",d),this._fill=c,pt(".action",t).addEventListener("pointerdown",y=>{y.preventDefault(),this.input.action=!0,Uo(this.S,15)});let f=pt(".joyzone",t),g=pt(".joybase",f),x=pt(".joyknob",f),m=null,p=0,v=0;f.addEventListener("pointerdown",y=>{y.preventDefault(),m=y.pointerId,f.setPointerCapture(m);let E=f.getBoundingClientRect();p=y.clientX,v=y.clientY,g.style.left=p-E.left+"px",g.style.top=v-E.top+"px",g.classList.add("on"),x.style.transform="translate(-50%,-50%)"}),f.addEventListener("pointermove",y=>{if(y.pointerId!==m)return;let E=y.clientX-p,w=y.clientY-v,S=Math.hypot(E,w),P=55;S>P&&(E=E/S*P,w=w/S*P),this.input.joyX=E/P,this.input.joyY=w/P,x.style.transform=`translate(calc(-50% + ${E}px), calc(-50% + ${w}px))`});let _=y=>{y.pointerId===m&&(m=null,this.input.joyX=this.input.joyY=0,g.classList.remove("on"))};f.addEventListener("pointerup",_),f.addEventListener("pointercancel",_)}_bindKeys(){window.addEventListener("keydown",t=>{if(t.repeat){this.keys[t.code]=!0;return}this.keys[t.code]=!0,(t.code==="Space"||t.code==="Enter"||t.code==="KeyE")&&(this.input.action=!0),t.code==="KeyR"&&(this.input.reverse=!0),(t.code==="KeyV"||t.code==="KeyC")&&(this.input.view=!0),t.code==="KeyM"&&(this.mapOpen?this.closeMap():this.openMap()),(t.code==="Escape"||t.code==="KeyP")&&(this.mapOpen?this.closeMap():this.onPause&&this.onPause())}),window.addEventListener("keyup",t=>{this.keys[t.code]=!1})}poll(t){let e=this.keys,n=this.input,i=e.ArrowLeft||e.KeyA,r=e.ArrowRight||e.KeyD,o=e.ArrowUp||e.KeyW,a=e.ArrowDown||e.KeyS;i||r?(this._keySteer=Math.max(-1,Math.min(1,(this._keySteer||0)+((r?1:0)-(i?1:0))*t*3.2)),this._steerTarget=this._keySteer,this._usedKeys=!0):this._usedKeys&&(this._keySteer=0,this._usedKeys=!1,this._steerHeld||(this._steerTarget=0)),n.steer+=(this._steerTarget-n.steer)*Math.min(1,t*18),!this._steerHeld&&!this.S.spring&&this._usedKeys,this._kbPedal=o?1:0;let c={...n,pedal:Math.max(n.pedal,this._kbPedal)};if((o||a||i||r)&&(c.joyX=(r?1:0)-(i?1:0),c.joyY=(a?1:0)-(o?1:0),this.mode==="robot"&&(c.joyX=c.joyX||n.joyX,c.joyY=c.joyY||n.joyY)),this.mode==="robot"&&!(o||a||i||r)&&(c.joyX=n.joyX,c.joyY=n.joyY),n.action=!1,n.reverse=!1,n.view=!1,this._knob){let l=this._steerEl.clientWidth/2-30,h=Math.sign(n.steer)*Math.pow(Math.abs(n.steer),1/1.35);this._knob.style.transform=`translateX(calc(-50% + ${h*l}px))`}return this._fill&&(this._fill.style.height=`${Math.round(c.pedal*100)}%`),c}resetInput(){Object.assign(this.input,{steer:0,pedal:0,action:!1,reverse:!1,view:!1,joyX:0,joyY:0}),this._steerTarget=0}toast(t,e="info",n=2200){let i=pt(".toasts",this.h),r=zo("div",`toast ${e}`);for(r.textContent=t,i.appendChild(r);i.children.length>3;)i.removeChild(i.firstChild);setTimeout(()=>r.classList.add("out"),n),setTimeout(()=>r.remove(),n+400)}street(t){let e=pt(".street",this.h);e.textContent=t,e.classList.remove("show"),e.offsetWidth,e.classList.add("show"),clearTimeout(this._st),this._st=setTimeout(()=>e.classList.remove("show"),2600)}chat(t,e){let n=pt(".chat",this.h);pt("b",n).textContent=t,pt("span",n).textContent=e,n.classList.add("show"),clearTimeout(this._ct),this._ct=setTimeout(()=>n.classList.remove("show"),3800)}flash(){let t=pt(".flash",this.h);t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}fade(t){let e=this.fadeEl;e.classList.add("on"),setTimeout(()=>{t(),setTimeout(()=>e.classList.remove("on"),80)},260)}vibrate(t){Uo(this.S,t)}repPulse(t,e){let n=pt(`.rep[data-k="${t}"]`,this.h);n&&(n.classList.remove("up","down"),n.offsetWidth,n.classList.add(e>=0?"up":"down"))}_set(t,e,n,i="textContent"){this.cache[t]!==n&&(this.cache[t]=n,e[i]=n)}update(t,e){let n=this.h,i=t.phase!=="drive";this.mode!==(i?"robot":"drive")&&(this.mode=i?"robot":"drive",n.classList.toggle("robot",i),this.resetInput()),n.classList.toggle("shiftmode",!!t.day),n.classList.toggle("sweepmode",!!t.sweep),n.classList.toggle("attract",t.mode==="attract"),this._set("mph",pt(".spd b",n),String(t.mph)),this._set("lim",pt(".limit b",n),String(t.limit)),this._set("allow",pt(".allow",n),t.allow<0?"NO GOV":`+${t.allow}`),n.classList.toggle("over",t.mph>t.limit+11),pt(".b-rev",n).classList.toggle("on",!!t.reverse);let r=t.action,o=pt(".action",n);if(o.style.display=r?"":"none",r&&(this._set("al",pt(".al",o),r.label),this._set("ai",pt(".ai",o),r.icon||""),o.classList.toggle("dis",!!r.disabled),o.classList.toggle("pulse",!r.disabled&&!i)),t.day){this._set("day",pt(".day",n),`${t.day.icon} ${t.day.name}`),this._set("time",pt(".time",n),$x(t.clock)),this._set("money",pt(".money",n),`$${t.money.toLocaleString()}`);for(let u of["trust","commercial","passenger"]){let f=pt(`.rep[data-k="${u}"] s`,n);this._set("rep"+u,f.style,`${t.rep[u]}%`,"width")}}else t.sweep?(this._set("day",pt(".day",n),"\u{1F319} Night Sweep"),this._set("time",pt(".time",n),""),this._set("money",pt(".money",n),"")):(this._set("day",pt(".day",n),t.mode==="free"?"\u{1F697} Free drive":""),this._set("time",pt(".time",n),""),this._set("money",pt(".money",n),""));let a=t.job,c=pt(".job",n);if(c.style.display=a||t.mode==="free"?"":"none",a){this._set("jt",pt(".jt",c),a.title);let u=t.stop;this._set("js",pt(".js",c),u?u.label:"Wrapping up\u2026");let f=`<span class="${a.left<0?"late":a.left<30?"soon":""}">\u23F1 ${Yc(a.left)}</span>`;a.coldLeft!==void 0&&a.carry&&(f+=` <span class="${a.coldLeft<0?"late":a.coldLeft<40?"soon":""}">${a.type==="food"?"\u2668":"\u2744"} ${Yc(Math.max(0,a.coldLeft))}</span>`),a.type==="hotshot"&&a.boxes!==void 0&&(f+=` <span>\u{1F4E6} ${a.boxes} left</span>`),f+=` <span>$${a.pay}</span>`,this._set("jm",pt(".jm",c),f,"innerHTML")}else t.mode==="free"&&(this._set("jt",pt(".jt",c),t.target?`Heading to ${t.target.name}`:"Free drive"),this._set("js",pt(".js",c),t.target?"":"Open the menu to pick a place to drive to."),this._set("jm",pt(".jm",c),"","innerHTML"));let l=pt(".banner",n),h=t.turn;if(h&&t.phase==="drive"){l.style.display="";let u=h.dir==="left"?h.sharp?"\u21B0":"\u2B05":h.dir==="right"?h.sharp?"\u21B1":"\u27A1":"\u{1F4CD}";this._set("bi",pt(".bi",l),u),this._set("bt",pt(".bt",l),h.dir==="arrive"?h.street||"Destination":`${h.dir==="left"?"Left":"Right"} onto ${h.street}`),this._set("bd",pt(".bd",l),jd(h.dist))}else if(t.bearing!==null&&t.bearing!==void 0&&t.phase==="drive"){l.style.display="";let f=(-(t.bearing-t.heading)*180/Math.PI%360+540)%360-180,g=["N","NE","E","SE","S","SW","W","NW"][Math.round((Math.PI-t.bearing)/(Math.PI*2)*8+8)%8];this._set("bi",pt(".bi",l),"\u{1F9ED}"),this._set("bt",pt(".bt",l),`${t.target?t.target.name:""} \xB7 ${g}${t.glitch?" (last fix)":""}`),this._set("bd",pt(".bd",l),`${jd(t.destDist)} ${Math.abs(f)<20?"ahead":f>0?`${Math.round(f)}\xB0 right`:`${Math.round(-f)}\xB0 left`}`)}else if(t.walkHint){l.style.display="";let u=t.walkHint,f={enter:"Walk to the door",porch:"Walk to the front door",pick:"Walk to the counter",give:"Walk to the counter",exit:"Head back out the door",car:"Back to the car"}[u.act]||"";this._set("bi",pt(".bi",l),u.act==="car"?"\u{1F697}":"\u{1F6AA}"),this._set("bt",pt(".bt",l),f),this._set("bd",pt(".bd",l),`${Math.round(u.d*3.281)} ft`)}else l.style.display="none";let d=pt(".report",n);if(d.style.display=t.report>0?"":"none",t.report>0&&(pt(".report .p",n).style.strokeDashoffset=String(100.5*(1-t.report))),t.sweep){let u=t.sweep;this._set("swl",pt(".sw-left",n),Yc(Math.max(0,u.left))),this._set("sws",pt(".sw-sig",n),`\u{1F6A6} ${u.restored}/${u.nodes.length}`),this._set("swh",pt(".sw-sh",n),"\u{1F6E1}".repeat(Math.max(0,u.shields))||"\u2014"),this._set("swc",pt(".sw-sc",n),`${u.score}`)}(!this._mt||performance.now()-this._mt>45)&&(this._mt=performance.now(),this._drawMini(t,e)),this.mapOpen&&this._drawMapDyn(t,e)}_drawMini(t,e){let n=this.mini,i=Math.min(2,window.devicePixelRatio||1),r=n.clientWidth||170;n.width!==Math.round(r*i)&&(n.width=n.height=Math.round(r*i));let o=this.mctx,a=n.width,c=a/2,l=e.city;o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,a,a),o.save(),o.beginPath(),o.arc(c,c,c-2,0,Math.PI*2),o.clip(),o.fillStyle=t.sweep?"#0c1020":"#1b2a36",o.fillRect(0,0,a,a);let h=t.glitch&&!(t.ping&&t.ping.show>0),d=t.x,u=t.z,f=t.phase==="drive"?t.heading:e.robot.rotation.y,g=170+Math.min(140,t.mph*2.5),x=c/g,m=(p,v)=>{let _=p-d,y=v-u;return[c+(_*-Math.cos(f)+y*Math.sin(f))*x,c-(_*Math.sin(f)+y*Math.cos(f))*x]};if(h){for(let p=0;p<260;p++)o.fillStyle=`rgba(160,180,200,${Math.random()*.25})`,o.fillRect(Math.random()*a,Math.random()*a,2*i,2*i);o.strokeStyle="rgba(255,255,255,0.25)",o.lineWidth=2*i,o.beginPath(),o.arc(c,c,c*.62,0,Math.PI*2),o.stroke();for(let p=0;p<8;p++){let v=-p*Math.PI/4+f,_=c+Math.sin(v)*c*.62,y=c-Math.cos(v)*c*.62;o.fillStyle=p===0?"#ff5d5d":"#cfe3ff",o.font=`bold ${(p%2?9:13)*i}px sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText(["N","NE","E","SE","S","SW","W","NW"][p],_,y)}if(t.bearing!==null){let p=t.bearing-f;o.save(),o.translate(c,c),o.rotate(-p),o.fillStyle="#2ec4b6",o.beginPath(),o.moveTo(0,-c*.45),o.lineTo(c*.12,-c*.2),o.lineTo(-c*.12,-c*.2),o.fill(),o.restore()}o.fillStyle="#ffd166",o.font=`bold ${11*i}px sans-serif`,o.textAlign="center",o.fillText("NO GPS",c,c*1.42),o.fillStyle="rgba(255,255,255,0.7)",o.font=`${9*i}px sans-serif`,o.fillText(`fix in ${Math.max(0,Math.ceil(e.ping?[40,28,18,10][e.save.up.nav||0]-e.ping.t:0))}s`,c,c*1.6)}else{o.fillStyle=t.sweep?"#1a2238":"#2c3e4d";for(let p of l._bnear(d,u)){let v=l.corners(p);o.beginPath(),v.forEach((_,y)=>{let E=m(_[0],_[1]);y?o.lineTo(E[0],E[1]):o.moveTo(E[0],E[1])}),o.fill()}o.lineCap="round";for(let p of l.edges){let v=l.nodes[p.a],_=l.nodes[p.b];if(Math.min(v.x,_.x)>d+g*1.5||Math.max(v.x,_.x)<d-g*1.5||Math.min(v.z,_.z)>u+g*1.5||Math.max(v.z,_.z)<u-g*1.5)continue;let y=m(v.x,v.z),E=m(_.x,_.z);o.strokeStyle=p.closed?"#f28c28":p.kind==="arterial"?"#8a9aa6":"#62737f",o.lineWidth=Math.max(2*i,p.hw*2*x),p.closed?o.setLineDash([4*i,4*i]):o.setLineDash([]),o.beginPath(),o.moveTo(y[0],y[1]),o.lineTo(E[0],E[1]),o.stroke()}o.setLineDash([]);for(let p of l.nodes)if(p.glitch&&Math.abs(p.x-d)<g*1.4&&Math.abs(p.z-u)<g*1.4){let v=m(p.x,p.z);o.fillStyle="#ff3df2",o.beginPath(),o.arc(v[0],v[1],5*i,0,7),o.fill()}if(t.route&&t.phase==="drive"&&(o.strokeStyle="#2ec4b6",o.lineWidth=5*i,o.lineJoin="round",o.beginPath(),t.route.forEach((p,v)=>{let _=m(p[0],p[1]);v?o.lineTo(_[0],_[1]):o.moveTo(_[0],_[1])}),o.stroke()),(e.save.up.threat||0)>0||t.sweep){for(let p of e.traffic.cars)if(p.rogue&&!p.recalled){let v=m(p.x,p.z);o.fillStyle="#ff3df2",o.fillRect(v[0]-3*i,v[1]-3*i,6*i,6*i)}}if(t.phase!=="drive"){let p=m(e.car.x,e.car.z);o.fillStyle="#ffc94d",o.beginPath(),o.arc(p[0],p[1],4*i,0,7),o.fill()}}if(t.target&&!h){let p=m(t.target.door.x,t.target.door.z),v=p[0]-c,_=p[1]-c,y=Math.hypot(v,_);y>c-12*i&&(p=[c+v/y*(c-12*i),c+_/y*(c-12*i)]),o.fillStyle="#ffd166",o.strokeStyle="#1b2a36",o.lineWidth=2*i,o.beginPath(),o.arc(p[0],p[1],6*i,0,7),o.fill(),o.stroke()}if(o.restore(),!h){let p=f;o.fillStyle="#ff5d5d",o.font=`bold ${11*i}px sans-serif`,o.textAlign="center",o.textBaseline="middle",o.fillText("N",c+Math.sin(-p+Math.PI)*-(c-10*i),c-Math.cos(p)*-(c-10*i)*-1)}o.fillStyle="#ffffff",o.strokeStyle="#2ec4b6",o.lineWidth=2*i,o.beginPath(),o.moveTo(c,c-9*i),o.lineTo(c+6*i,c+7*i),o.lineTo(c,c+3*i),o.lineTo(c-6*i,c+7*i),o.closePath(),o.fill(),o.stroke(),o.strokeStyle="rgba(255,255,255,0.35)",o.lineWidth=3*i,o.beginPath(),o.arc(c,c,c-2,0,Math.PI*2),o.stroke()}_bakeMap(t){if(this._mapImg)return;let e=t.city,n={x0:-1520,x1:1620,z0:-1120,z1:1720},i=.5,r=document.createElement("canvas");r.width=Math.round((n.x1-n.x0)*i),r.height=Math.round((n.z1-n.z0)*i);let o=r.getContext("2d"),a=(d,u)=>[(n.x1-d)*i,(u-n.z0)*i];this._mapTr=a,this._mapS=i,o.fillStyle="#e8e4d8",o.fillRect(0,0,r.width,r.height),o.fillStyle="#9fc6d8";{let d=a(-1500,n.z0),u=a(-1350,n.z1);o.fillRect(Math.min(d[0],u[0]),0,Math.abs(u[0]-d[0]),r.height)}o.fillStyle="#b9d7a0";for(let d of[{x0:-1160,x1:-615,z0:-1010,z1:-655},{x0:104,x1:196,z0:-356,z1:-274}]){let u=a(d.x0,d.z0),f=a(d.x1,d.z1);o.fillRect(Math.min(u[0],f[0]),u[1],Math.abs(f[0]-u[0]),f[1]-u[1])}o.fillStyle="#cdbf9b";{let d=a(-990,-280);o.beginPath(),o.arc(d[0],d[1],250*i,0,7),o.fill()}o.fillStyle="#9fc6d8";{let d=a(-880,-830);o.beginPath(),o.ellipse(d[0],d[1],170*i,95*i,0,0,7),o.fill()}for(let d of e.buildings){let u=e.corners(d);o.fillStyle=d.special?"#b7a890":"#d3cbbb",o.beginPath(),u.forEach((f,g)=>{let x=a(f[0],f[1]);g?o.lineTo(x[0],x[1]):o.moveTo(x[0],x[1])}),o.fill()}o.lineCap="round";for(let d of[0,1])for(let u of e.edges){let f=a(e.nodes[u.a].x,e.nodes[u.a].z),g=a(e.nodes[u.b].x,e.nodes[u.b].z);o.strokeStyle=d?u.kind==="arterial"?"#ffffff":"#fbfaf6":"#a7a196",o.lineWidth=Math.max(2,u.hw*2*i)+(d?0:2),o.beginPath(),o.moveTo(f[0],f[1]),o.lineTo(g[0],g[1]),o.stroke()}{let d=a(-1200,1599),u=a(-260,1641);o.fillStyle="#7d8187",o.fillRect(Math.min(d[0],u[0]),d[1],Math.abs(u[0]-d[0]),u[1]-d[1])}let c=new Map;for(let d of e.edges){let u=c.get(d.name);(!u||d.len>u.len)&&c.set(d.name,d)}o.fillStyle="#4a4e57",o.font="bold 13px sans-serif",o.textAlign="center",o.textBaseline="middle";for(let[d,u]of c){if(u.len<120)continue;let f=e.nodes[u.a],g=a(f.x+u.dx*u.len/2,f.z+u.dz*u.len/2),x=Math.atan2(u.dz*i,-u.dx*i);x>Math.PI/2&&(x-=Math.PI),x<-Math.PI/2&&(x+=Math.PI),o.save(),o.translate(g[0],g[1]),o.rotate(x),o.strokeStyle="rgba(255,255,255,0.85)",o.lineWidth=3,o.strokeText(d,0,0),o.fillText(d,0,0),o.restore()}let l=(d,u,f)=>{let g=a(d.x,d.z);o.fillStyle=f,o.beginPath(),o.arc(g[0],g[1],9,0,7),o.fill(),o.fillStyle="#fff",o.font="bold 11px sans-serif",o.fillText(u,g[0],g[1]+1)};for(let d of e.places.hospital)l(d,"H","#d62828");for(let d of e.places.clinic)l(d,"+","#2a9d8f");for(let d of e.places.lab)l(d,"\u{1F9EA}","#7b2cbf");for(let d of e.places.depot)l(d,"9","#2ec4b6");for(let d of e.places.terminal)l(d,"\u2708","#3d5a80");for(let d of e.places.restaurant)l(d,"\u{1F374}","#e76f51");o.fillStyle="#5b5f68",o.font="italic bold 16px sans-serif";let h=(d,u,f)=>{let g=a(u,f);o.fillText(d,g[0],g[1])};h("Downtown",50,-60),h("Wood Streets",-500,620),h("UC campus",1020,-320),h("Mt. Rubidoux",-990,-280),h("Fairmount Park",-880,-700),h("Santa Ana River",-1425,300),h("Arlington",-900,1180),h("Canyon Crest",1100,300),h("Airport",-700,1650),this._mapImg=r}openMap(){let t=this.game;if(!t)return;this._bakeMap(t),this.mapOpen=!0,this.mapEl.classList.remove("hidden");let e=t.glitch?"GPS is down: your last position fix is shown.":t.mode==="free"?"Tap a place to drive there.":"North is up.";pt(".mapnote",this.mapEl).textContent=e;let n=pt("canvas",this.mapEl);n.onclick=i=>{if(t.mode!=="free"||!this._mapView)return;let r=n.getBoundingClientRect(),o=this._mapView,a=(i.clientX-r.left)*o.dpr,c=(i.clientY-r.top)*o.dpr,l=(a-o.ox)/o.k,h=(c-o.oy)/o.k,d=-1520+(3140-l/this._mapS),u=-1120+h/this._mapS,f=1620-l/this._mapS,g=u,x=null,m=1e9;for(let p of t.city.buildings){if(!p.curb)continue;let v=Math.hypot(p.x-f,p.z-g);v<m&&(m=v,x=p)}x&&m<120&&(t._setTarget(x),this.toast(`Route to ${x.name}`,"info",1800),this.closeMap())}}closeMap(){this.mapOpen=!1,this.mapEl.classList.add("hidden")}_drawMapDyn(t,e){let n=pt("canvas",this.mapEl),i=Math.min(2,window.devicePixelRatio||1),r=Math.round(n.clientWidth*i),o=Math.round(n.clientHeight*i);(n.width!==r||n.height!==o)&&(n.width=r,n.height=o);let a=n.getContext("2d"),c=this._mapImg,l=Math.min(r/c.width,o/c.height),h=(r-c.width*l)/2,d=(o-c.height*l)/2;this._mapView={k:l,ox:h,oy:d,dpr:i},a.fillStyle="#20262d",a.fillRect(0,0,r,o),a.drawImage(c,h,d,c.width*l,c.height*l);let u=(p,v)=>{let _=this._mapTr(p,v);return[h+_[0]*l,d+_[1]*l]};for(let p of t.closures||[]){let v=u(p.x,p.z);a.fillStyle="#f28c28",a.fillRect(v[0]-4*i,v[1]-4*i,8*i,8*i)}if(t.route&&(a.strokeStyle="#2ec4b6",a.lineWidth=4*i,a.beginPath(),t.route.forEach((p,v)=>{let _=u(p[0],p[1]);v?a.lineTo(_[0],_[1]):a.moveTo(_[0],_[1])}),a.stroke()),t.target){let p=u(t.target.door.x,t.target.door.z);a.fillStyle="#ffd166",a.strokeStyle="#222",a.lineWidth=2*i,a.beginPath(),a.arc(p[0],p[1],8*i,0,7),a.fill(),a.stroke()}let f=t.glitch&&t.ping?{x:t.ping.x,z:t.ping.z,h:t.ping.h??t.heading}:{x:t.x,z:t.z,h:t.heading},g=u(f.x,f.z);a.save(),a.translate(g[0],g[1]),a.rotate(Math.PI-f.h+Math.PI),a.rotate(0),a.fillStyle=t.glitch?"rgba(255,255,255,0.6)":"#fff",a.strokeStyle="#0b3b3a",a.lineWidth=2*i,a.restore();let x=-Math.sin(f.h),m=Math.cos(f.h);a.save(),a.translate(g[0],g[1]),a.rotate(Math.atan2(x,-m)),a.beginPath(),a.moveTo(0,-11*i),a.lineTo(7*i,8*i),a.lineTo(0,4*i),a.lineTo(-7*i,8*i),a.closePath(),a.fillStyle=t.glitch?"#ffd166":"#2ec4b6",a.fill(),a.stroke(),a.restore(),t.glitch&&(a.fillStyle="#fff",a.font=`bold ${12*i}px sans-serif`,a.textAlign="left",a.fillText("last fix",g[0]+12*i,g[1]))}};var Fo=class{constructor(t){this.S=t,this.ctx=null,this.on=!1}start(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.S.sfx,this.master.connect(e.destination),this.mg=e.createGain(),this.mg.gain.value=0,this.mg.connect(this.master);let n=e.createBiquadFilter();n.type="lowpass",n.frequency.value=1800,n.connect(this.mg),this.o1=e.createOscillator(),this.o1.type="sawtooth",this.o2=e.createOscillator(),this.o2.type="triangle";let i=e.createGain();i.gain.value=.18;let r=e.createGain();r.gain.value=.5,this.o1.connect(i).connect(n),this.o2.connect(r).connect(n),this.o1.start(),this.o2.start();let o=e.createBuffer(1,e.sampleRate,e.sampleRate),a=o.getChannelData(0);for(let u=0;u<a.length;u++)a[u]=Math.random()*2-1;this.noise=o;let c=e.createBufferSource();c.buffer=o,c.loop=!0;let l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1100,l.Q.value=6,this.sg=e.createGain(),this.sg.gain.value=0,c.connect(l).connect(this.sg).connect(this.master),c.start();let h=e.createBufferSource();h.buffer=o,h.loop=!0;let d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=400,this.rg=e.createGain(),this.rg.gain.value=0,h.connect(d).connect(this.rg).connect(this.master),h.start(),this.on=!0}setVolume(t){this.master&&(this.master.gain.value=t)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}engine(t,e,n){if(!this.on)return;let i=this.ctx.currentTime;this.o1.frequency.setTargetAtTime(60+t*22,i,.05),this.o2.frequency.setTargetAtTime(120+t*44,i,.05),this.mg.gain.setTargetAtTime(Math.min(.16,.02+t*.002+(e>.12?e*.07:0)),i,.08),this.sg.gain.setTargetAtTime(n>.15&&t>6?Math.min(.25,n*.3):0,i,.05),this.rg.gain.setTargetAtTime(Math.min(.12,t*.003),i,.1)}quiet(){if(!this.on)return;let t=this.ctx.currentTime;this.mg.gain.setTargetAtTime(0,t,.05),this.sg.gain.setTargetAtTime(0,t,.05),this.rg.gain.setTargetAtTime(0,t,.05)}tone(t,e,n="sine",i=.2,r=0,o=0){let a=this.ctx,c=a.currentTime+r,l=a.createOscillator(),h=a.createGain();l.type=n,l.frequency.setValueAtTime(t,c),o&&l.frequency.exponentialRampToValueAtTime(Math.max(30,t+o),c+e),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(i,c+.01),h.gain.exponentialRampToValueAtTime(1e-4,c+e),l.connect(h).connect(this.master),l.start(c),l.stop(c+e+.05)}burst(t,e,n,i=0){let r=this.ctx,o=r.currentTime+i,a=r.createBufferSource();a.buffer=this.noise;let c=r.createBiquadFilter();c.type="lowpass",c.frequency.value=e;let l=r.createGain();l.gain.setValueAtTime(n,o),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(c).connect(l).connect(this.master),a.start(o),a.stop(o+t+.05)}sfx(t,e=1){if(this.on)switch(t){case"job":this.tone(660,.12,"sine",.2),this.tone(880,.18,"sine",.2,.1);break;case"done":this.tone(523,.12,"triangle",.25),this.tone(659,.12,"triangle",.25,.1),this.tone(784,.25,"triangle",.25,.2);break;case"meh":this.tone(440,.15,"triangle",.2),this.tone(392,.25,"triangle",.2,.12);break;case"bad":this.tone(220,.3,"square",.12,0,-80);break;case"crash":this.burst(.35,900,.6*e),this.tone(90,.3,"sine",.4*e,0,-40);break;case"flash":this.burst(.06,6e3,.4),this.tone(1800,.08,"square",.08,.05);break;case"photo":this.burst(.05,5e3,.3),this.burst(.05,5e3,.25,.08);break;case"ping":this.tone(1320,.25,"sine",.15),this.tone(1760,.35,"sine",.1,.12);break;case"report":this.tone(880,.1,"square",.1),this.tone(1175,.1,"square",.1,.1),this.tone(1568,.2,"square",.1,.2);break;case"restore":this.tone(784,.1,"triangle",.2),this.tone(1047,.25,"triangle",.2,.08);break;case"door":this.burst(.12,700,.25),this.tone(180,.1,"sine",.15,.04);break;case"pickup":this.tone(740,.08,"sine",.2),this.tone(988,.15,"sine",.2,.07);break;case"step":this.burst(.05,500,.08),this.tone(140,.05,"square",.03);break;case"click":this.tone(1200,.04,"square",.06);break;default:break}}};var Yx="1.0.1",nr=(s,t=document)=>t.querySelector(s),Bo=s=>String(s).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Hi=s=>`${s<0?"\u2212":""}$${Math.abs(Math.round(s)).toLocaleString()}`,Kn=Kd(),xt=Jd(),Zx=nr("#c"),Qd=nr("#loading"),Jc=s=>{let t=nr("#loading .bar i");t&&(t.style.width=s)},He=new Fo(Kn),he=new Oo(nr("#hud"),Kn),bs=nr("#menu"),Bi,Ss,Kc,se,xe="boot",tu=performance.now();function Jx(){Jc("15%"),Bi=Ad(Zx,Kn);let s=()=>{let t=window.innerWidth,e=window.innerHeight;Bi.resize(t,e)};window.addEventListener("resize",s),s(),setTimeout(()=>{Ss=new or(9),Jc("45%"),setTimeout(()=>{Kc=new To(Ss,Bi.scene,Bi.quality),Jc("85%"),se=new No(Bi,Ss,Kc,Kn,xt,he,He),he.game=se,he.onPause=()=>_i(),he.onSettings=()=>$c(Kn),se.startAttract(),window.__pd={game:se,hud:he,city:Ss,world:Kc,R:Bi,S:Kn,get save(){return xt},showTitle:sn,startShiftFlow:jc,pause:_i,resume:er,clockIn:nu,freeDrive:su,sweep:ru,weeklyReview:iu,showUpgrades:tl,showSettings:Go,state:()=>xe},Qd.classList.add("done"),setTimeout(()=>Qd.remove(),600),sn(),requestAnimationFrame(eu)},30)},30)}function eu(s){let t=Math.min(.05,(s-tu)/1e3);if(tu=s,se){if(xe==="play"){let e=he.poll(t);e.view&&se.cycleView(),se.update(t,e),he.update(se.view,se)}else xe==="title"&&se.update(t,{steer:0,pedal:0,joyX:0,joyY:0});Bi.render()}requestAnimationFrame(eu)}function yn(s,t=""){bs.className=`menu show ${t}`,bs.innerHTML=`<div class="panel">${s}</div>`,bs.scrollTop=0;for(let e of bs.querySelectorAll("[data-go]"))e.addEventListener("click",n=>{n.preventDefault(),He.sfx("click"),r_[e.dataset.go](e.dataset.arg)})}function Ho(){bs.className="menu",bs.innerHTML=""}var ie=(s,t,e="",n="")=>`<button class="btn ${e}" data-go="${s}" data-arg="${Bo(n)}">${t}</button>`,Ee=null;function sn(){xe="title",he.visible(!1),Ee=null,se.mode!=="attract"&&se.startAttract();let s=xi[xt.day],t=xt.week>1||xt.day>0||xt.money!==0;yn(`
    <div class="logo"><span class="nine">9</span><div><b>ProxyDriver</b><i>9000</i></div></div>
    <p class="tag">Ninefold Robotics \xB7 Riverside, CA</p>
    <div class="col">
      ${ie("shift",t?`Continue: Week ${xt.week}, ${s.name}`:"Start your first shift","big primary")}
      <div class="row">${ie("free","Free drive")}${ie("sweep","Night Sweep")}</div>
      <div class="row">${ie("upgrades",`Upgrades${xt.tokens?` (${xt.tokens})`:""}`)}${ie("settings","Settings")}</div>
      <div class="row">${ie("help","How to play")}${ie("credits","Credits")}</div>
    </div>
    <p class="stats">${t?`${Hi(xt.money)} earned \xB7 \u{1FA7A} ${xt.rep.trust} \xB7 \u{1F4E6} ${xt.rep.commercial} \xB7 \u{1F9D1} ${xt.rep.passenger}`:"Five shifts a week. One very particular supervisor."}</p>`,"title")}function jc(){let s=xi[xt.day];if(xe="card",Ee=sn,!xt.seenHelp){ou(!0);return}yn(`
    <div class="daycard"><div class="dicon">${s.icon}</div><small>Week ${xt.week} \xB7 ${s.name}</small><h1>${s.title}</h1><p>${s.blurb}</p>
    <div class="hale"><div class="face">H</div><div><b>Supervisor HALE</b><span>\u201C${Bo(s.hale)}\u201D</span></div></div></div>
    <div class="row">${ie("title","Back")}${ie("clockin","Clock in","primary big")}</div>`,"card")}var Qc=null;function nu(){Ho(),he.resetInput(),Qc=JSON.stringify(xt),se.startShift(),xe="play",he.visible(!0),Ee=_i,He.start()}function Kx(s){xe="card",Ee=null,he.visible(!1);let t=xt.weekStats;t.jobs+=s.jobs,t.late+=s.late,t.tickets+=s.tickets,t.earned+=s.earned,t.crashes+=s.crashes;let e=s.earned-s.fines-s.repairs+s.bounties,n=r=>{let o=xt.rep[r]-s.rep0[r];return`<span class="${o>0?"up":o<0?"down":""}">${xt.rep[r]} (${o>=0?"+":""}${o})</span>`};xt.history.push({week:xt.week,day:xt.day,earned:s.earned,net:e,jobs:s.jobs}),xt.history.length>40&&xt.history.shift();let i=xt.day>=xi.length-1;xt.day=i?xt.day:xt.day+1,On(xt),yn(`
    <h2>${s.def.icon} ${s.def.title}: shift over</h2>
    <div class="sum">
      <div><b>${s.jobs}</b><small>jobs done</small></div><div><b>${s.late}</b><small>late</small></div>
      <div><b>${Hi(e)}</b><small>take-home</small></div>
    </div>
    <table class="ledger">
      <tr><td>Pay${s.tips?" and tips":""}</td><td>${Hi(s.earned)}</td></tr>
      ${s.bounties?`<tr><td>Rogue AI bounties</td><td>${Hi(s.bounties)}</td></tr>`:""}
      ${s.fines?`<tr><td>Camera tickets (${s.tickets})</td><td class="down">\u2212${Hi(s.fines)}</td></tr>`:""}
      ${s.repairs?`<tr><td>Repairs (${s.crashes} bumps)</td><td class="down">\u2212${Hi(s.repairs)}</td></tr>`:""}
    </table>
    <div class="reps3"><div>\u{1FA7A} Healthcare Network Trust ${n("trust")}</div><div>\u{1F4E6} Commercial Rating ${n("commercial")}</div><div>\u{1F9D1} Passenger Satisfaction ${n("passenger")}</div></div>
    <div class="row">${i?ie("review","HALE\u2019s weekly review","primary big"):ie("title","Main menu")+ie("shift",`Next: ${xi[xt.day].title}`,"primary")}</div>`,"card")}function iu(){let s=Xd(xt,xt.weekStats);xt.tokens+=s.tokens;let t=xt.weekStats,e=xt.week;xt.week++,xt.day=0,xt.weekStats=ki().weekStats,On(xt),yn(`
    <h2>Week ${e} performance review</h2>
    <div class="grade"><b>${s.g}</b><small>${s.score} / 100</small></div>
    <div class="hale"><div class="face">H</div><div><b>Supervisor HALE</b><span>\u201C${Bo(s.line)}\u201D</span></div></div>
    <p class="mid">${t.jobs} jobs \xB7 ${t.late} late \xB7 ${t.tickets} tickets \xB7 ${t.crashes} bumps \xB7 ${Hi(t.earned)} earned</p>
    <p class="mid">HALE approved <b>${s.tokens} upgrade token${s.tokens>1?"s":""}</b>. Next week brings more traffic, more rogue AIs and more road work.</p>
    <div class="row">${ie("upgrades","Spend tokens","primary big")}</div>`,"card"),Ee=sn}function tl(){xe=xe==="pause"?"pause":"card",Ee=sn;let s=Wd.map(t=>{let e=xt.up[t.key]||0,n=3,i=Array.from({length:n},(o,a)=>`<i class="${a<e?"on":""}"></i>`).join(""),r=xt.tokens>0&&e<n;return`<div class="up"><div class="ui">${t.icon}</div><div class="ut"><b>${t.name}</b><span>${t.lines[0]}</span><small>${t.lines[1]}</small><div class="dots">${i}</div></div>${e>=n?"<em>MAX</em>":ie("buy","Install",r?"primary":"dis",t.key)}</div>`}).join("");yn(`<h2>Upgrades</h2><p class="mid">${xt.tokens} token${xt.tokens===1?"":"s"} to spend. HALE gives tokens at each Friday review.</p><div class="ups">${s}</div><div class="row">${ie("title","Done","primary")}</div>`,"card")}function jx(s){let t=xt.up[s]||0;if(xt.tokens<=0||t>=3){He.sfx("meh");return}xt.tokens--,xt.up[s]=t+1,On(xt),He.sfx("done"),tl()}function _i(){xe==="play"&&(xe="pause",he.closeMap(),He.quiet&&He.quiet(),el())}function el(){xe="pause",Ee=er;let s=se.mode==="free";yn(`<h2>Paused</h2><div class="col">
    ${ie("resume","Resume","primary big")}
    ${s?ie("dest","Pick a destination"):""}
    ${ie("settings","Settings")}
    ${ie("help","How to play")}
    ${ie("quit",se.mode==="shift"?"Quit shift (this day restarts)":"Main menu","danger")}</div>`,"card")}function er(){Ho(),he.resetInput(),xe="play",Ee=_i}function Qx(){se.mode==="shift"&&Qc&&(xt=JSON.parse(Qc),se.save=xt,On(xt)),se.ended=!0,sn()}function su(){Ho(),he.resetInput(),se.startFree(.3+Math.random()*.4),xe="play",he.visible(!0),Ee=_i,He.start(),ko()}function ko(){xe="pause",Ee=er;let s=Ss.places,t=[],e=(i,r)=>{i&&i.curb&&Math.hypot(i.x-se.car.x,i.z-se.car.z)>120&&t.push([i,r])};e(Ss.buildings.find(i=>i.name==="Old Mission Hotel"),"Downtown landmark");for(let i of s.hospital)e(i,"Hospital");for(let i of s.lab)e(i,"Specimen lab");for(let i of s.depot)e(i,"Ninefold depot");for(let i of s.terminal)e(i,"Airport terminal");for(let i of s.clinic.slice(0,4))e(i,"Clinic");for(let i of s.restaurant.slice(0,3))e(i,"Restaurant");let n=t.map(([i,r],o)=>`<button class="dest" data-go="go" data-arg="${o}"><b>${Bo(i.name)}</b><small>${r} \xB7 ${Math.round(Math.hypot(i.x-se.car.x,i.z-se.car.z)/160.9)/10} mi</small></button>`).join("");ko.pick=t,yn(`<h2>Where to?</h2><p class="mid">Or open the map and tap any building.</p><div class="dests">${n}</div><div class="row">${ie("resume","Just cruise","primary")}</div>`,"card")}function ru(){Ho(),he.resetInput(),se.startSweep(),xe="play",he.visible(!0),Ee=_i,He.start()}function t_(s){xe="card",he.visible(!1),On(xt),Ee=sn,yn(`<h2>\u{1F319} Night Sweep ${s.win?"complete!":"over"}</h2>
    <div class="sum"><div><b>${s.score}</b><small>score${s.newBest?" \xB7 new best!":""}</small></div><div><b>${s.restored}/${s.nodes.length}</b><small>signals restored</small></div><div><b>${xt.best.sweep}</b><small>best</small></div></div>
    <p class="mid">${s.win?"Every downtown signal is back on the grid. HALE is almost impressed.":s.shields<=0?"The rogue hunters knocked out your shields.":"Time ran out before every signal was restored."}</p>
    <div class="row">${ie("title","Main menu")}${ie("sweep","Go again","primary")}</div>`,"card")}function Go(){Ee=xe==="pause"?el:sn;let t=(e,n,i)=>`<button class="chip ${Kn[e]===n?"on":""}" data-go="set" data-arg="${e}:${n}">${i}</button>`;yn(`<h2>Settings</h2>
    <div class="set"><b>Speed allowance</b><small>How far over the posted limit the governor lets you go. Cameras flash above about 11 mph over.</small>
      <div class="chips">${[0,5,10,15,20,30,40].map(e=>t("allowance",e,`+${e}`)).join("")}${t("allowance",-1,"No limit")}</div></div>
    <div class="set"><b>Navigation</b><small>Route shows the path on the road and map. Arrow shows only a pointer and distance.</small>
      <div class="chips">${t("nav","route","Route")}${t("nav","arrow","Arrow")}</div></div>
    <div class="set"><b>Steering slider</b><div class="chips">${t("spring",!0,"Springs back")}${t("spring",!1,"Stays put")}</div></div>
    <div class="set"><b>Control sides</b><div class="chips">${t("swap",!1,"Steer left, pedal right")}${t("swap",!0,"Pedal left, steer right")}</div></div>
    <div class="set"><b>Shift length</b><div class="chips">${t("shift",8,"8 min")}${t("shift",12,"12 min")}${t("shift",16,"16 min")}</div></div>
    <div class="set"><b>Robot walking</b><div class="chips">${t("autoWalk",!1,"I steer it")}${t("autoWalk",!0,"Walks itself")}</div></div>
    <div class="set"><b>Graphics</b><small>Takes effect next time the game starts.</small><div class="chips">${t("quality","auto","Auto")}${t("quality","low","Low")}${t("quality","medium","Medium")}${t("quality","high","High")}</div></div>
    <div class="set"><b>Sound</b><div class="chips">${t("sfx",0,"Off")}${t("sfx",.4,"Low")}${t("sfx",.8,"Normal")}</div></div>
    <div class="set"><b>Vibration</b><div class="chips">${t("vibrate",!0,"On")}${t("vibrate",!1,"Off")}</div></div>
    <div class="row">${ie("reset","Reset progress","danger")}${ie("back","Done","primary")}</div>
    <p class="ver">ProxyDriver 9000 \xB7 version ${Yx}${Ms?" \xB7 Android":""}</p>`,"card")}function e_(s){let[t,e]=s.split(":"),n=e==="true"?!0:e==="false"?!1:isNaN(Number(e))?e:Number(e);Kn[t]=n,$c(Kn),t==="swap"&&he.applyLayout(),t==="sfx"&&He.setVolume(n),Go()}function n_(){Ee=Go,yn(`<h2>Reset progress?</h2><p class="mid">This wipes your money, reputation, upgrades and week number. Settings stay.</p><div class="row">${ie("back","Keep it")}${ie("resetYes","Reset","danger")}</div>`,"card")}function i_(){xt=ki(),se.save=xt,On(xt),sn()}function ou(s){Ee=s?null:xe==="pause"?el:sn,yn(`<h2>How to play</h2>
    <div class="help">
      <p><b>You are ProxyDriver 9000</b>, the driving AI for Ninefold Robotics in Riverside. Each weekday has its own work. HALE, your supervisor bot, reviews you every Friday.</p>
      <p><b>Driving:</b> slide the bar at bottom left to steer. Hold the pedal at bottom right to go: higher on the pedal is more power. Let go and the car slows itself to a stop. <b>R</b> flips between drive and reverse when you're stopped.</p>
      <p><b>The speed governor</b> holds you to the posted limit plus your allowance (tap the +10 chip by the speedometer). Plate-reading cameras flash anyone more than about 11 mph over, and red-light cameras watch big intersections.</p>
      <p><b>Stops:</b> follow the teal ribbon. Pull up to the glowing beacon and tap <b>STEP OUT</b>. Drag anywhere on the lower part of the screen to walk your robot to the door, counter or porch, then tap the action button.</p>
      <p><b>The days:</b> \u{1F9EA} Monday lab runs (keep coolers cold) \xB7 \u{1F4E6} Tuesday hot shots \xB7 \u{1F695} Wednesday robotaxi (smooth rides earn stars) \xB7 \u{1F35C} Thursday takeout \xB7 \u{1F9ED} Friday glitched GPS: steer by compass and the occasional position fix.</p>
      <p><b>Reputation:</b> \u{1FA7A} Healthcare Network Trust, \u{1F4E6} Commercial Rating and \u{1F9D1} Passenger Satisfaction. They decide HALE's grade and how many upgrade tokens you get.</p>
      <p><b>Rogue AIs</b> glow magenta. Tail one for a few seconds to report it and earn a bounty. Orange barriers mean road work: the route finds a way round.</p>
      <p><b>Keyboard:</b> arrows or WASD, Space to act, R reverse, V camera, M map, Esc pause.</p>
    </div>
    <div class="row">${s?ie("helpok","Got it","primary big"):ie("back","Back","primary")}</div>`,"card")}function s_(){Ee=sn,yn(`<h2>Credits</h2><div class="help">
    <p><b>Game idea and design direction:</b> Robert. Reputation meters suggested by Yuki.</p>
    <p><b>Built by:</b> Claude.</p>
    <p><b>The map:</b> Riverside's streets were laid out by hand from the city's real grid and street names. Building placement, businesses and the companies in the game are made up. No OpenStreetMap data was used in this version.</p>
    <p><b>Made with:</b> three.js (MIT licence).</p>
    <p>Ninefold Robotics, HALE and every business in the game are fictional.</p></div>
    <div class="row">${ie("title","Back","primary")}</div>`,"card")}var r_={shift:()=>jc(),clockin:()=>nu(),title:()=>sn(),review:()=>iu(),upgrades:()=>tl(),buy:s=>jx(s),resume:()=>er(),quit:()=>Qx(),free:()=>su(),dest:()=>ko(),go:s=>{let t=ko.pick[Number(s)];t&&se._setTarget(t[0]),er()},sweep:()=>ru(),settings:()=>Go(),set:s=>e_(s),back:()=>Ee?Ee():sn(),reset:()=>n_(),resetYes:()=>i_(),help:()=>ou(!1),helpok:()=>{xt.seenHelp=!0,On(xt),jc()},credits:()=>s_()};he.onShiftEnd=s=>setTimeout(()=>Kx(s),900);he.onSweepEnd=s=>setTimeout(()=>t_(s),900);Object.assign(he,{onShiftEnd:he.onShiftEnd,onSweepEnd:he.onSweepEnd});window.addEventListener("pointerdown",()=>He.start(),{once:!1,passive:!0});var au=()=>{xe==="play"&&_i(),He.suspend&&He.suspend(),se&&se.save&&On(xt)};document.addEventListener("visibilitychange",()=>{document.hidden?au():He.resume&&He.resume()});window.__proxyNativePause=au;window.__proxyNativeResume=()=>{He.resume&&He.resume()};window.__proxyBack=()=>he.mapOpen?(he.closeMap(),!0):xe==="play"?(_i(),!0):xe==="title"?!1:Ee?(Ee(),!0):(sn(),!0);setInterval(()=>{xe==="play"&&se.mode==="shift"&&On(xt)},15e3);Jx();!Ms&&typeof location<"u"&&location.protocol==="https:"&&"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));})();
