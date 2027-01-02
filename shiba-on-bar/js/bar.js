// The bar itself: nineteen stations of counter, plus everything that moves on it.
'use strict';

const SP=1.14, CT=.9, WX=.13, WZ=-.17;           // station spacing, counter height, where the cup sits
const SX=id=>STATIONS.findIndex(s=>s.id===id)*SP;
const W={pumps:{},pick:[],anim:[],labels:{}};

W.tag=(txt,bg,fg,w,h,x,y,z,p,ry=0,rx=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:TX.label(txt,bg,fg,1),roughness:.6}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.receiveShadow=true;(p||R.scene).add(m);return m;};
W.curve=(txt,bg,fg,r,h,x,y,z,arc=2.3)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24,1,true,-arc/2,arc),new THREE.MeshStandardMaterial({map:TX.label(txt,bg,fg,1),roughness:.5}));m.position.set(x,y,z);R.scene.add(m);m.receiveShadow=true;return m;};
const ink=c=>{const k=COL(c),l=k.r*.3+k.g*.59+k.b*.11;return l>.28?'#2a160c':'#fff4e2';};

W.build=function(save){
  const N=STATIONS.length, L=N*SP, half=SX('hot')-SP/2, S=R.scene;
  M.red.color.set(save.machine);
  // ---- Counter, wall and shelf in station-wide chunks
  for(let i=-2;i<N+2;i++){const b=new Batch(i*SP),d=i*SP>half,tile=d?M.tileB:M.tileA;
    b.add(G.box(SP,.05,.78,.004),M.counter,0,CT-.025,-.36,0,0,0,.8);
    b.add(G.cyl(.012,.012,SP,12),M.gold,0,CT-.05,.035,0,0,Math.PI/2);
    b.add(new THREE.BoxGeometry(SP,.84,.04),M.walnut,0,.43,-.01,0,0,0,.9); for(let k=0;k<4;k++)b.add(G.box(.02,.8,.02,.005),M.walnut,(k-1.5)*SP/4,.43,.018,0,0,0,.9);
    b.add(new THREE.BoxGeometry(SP,.72,.03),tile,0,CT+.36,-.755,0,0,0,1.0);
    b.add(new THREE.BoxGeometry(SP,1.5,.03),M.walnut,0,2.37,-.76,0,0,0,.6);
    b.add(G.box(SP,.035,.24,.004),M.counter,0,1.625,-.64,0,0,0,.8); b.add(G.cyl(.007,.007,SP,10),M.gold,0,1.68,-.535,0,0,Math.PI/2);
    for(const s of [-.4,.4])b.add(G.cyl(.006,.006,.06,8),M.gold,s*SP,1.655,-.535);
    b.add(G.box(.02,.1,.2,.004),M.gold,SP*.5,1.57,-.64);
    b.add(new THREE.BoxGeometry(SP,.02,6),M.floor,0,-.01,2.2);
    // Shelf dressing
    _seed=1000+i*77; for(let k=0;k<5;k++){const x=(k-2)*.215+rnd(-.02,.02),t=(k*7+i*3+20)%6;
      if(t===0){b.add(G.lathe([[0,0],[.05,0],[.062,.09],[.066,.1],[.058,.1],[.05,.085],[0,.085]]),M.terra,x,1.643,-.66);for(let q=0;q<26;q++){const a=rnd(6.28),l=rnd(.07,.17),g=new THREE.SphereGeometry(1,6,4);g.scale(.022,.004,l*.5);b.add(g,M.leaf,x+Math.cos(a)*.045,1.76+rnd(.07),-.66+Math.sin(a)*.045,rnd(-1,-.2),a,0);}}
      else if(t===1||t===4)for(let q=0;q<4;q++)b.add(W.cupGeo(0,1,.9),d?M.white:M.cream,x,1.645+q*.028,-.65);
      else if(t===2){b.add(G.box(.11,.17,.07,.012),d?M.cream:M.leather,x,1.728,-.66,0,rnd(-.2,.2));b.add(G.box(.11,.02,.02,.006),M.gold,x,1.81,-.66,0,rnd(-.1,.1));}
      else if(t===3){b.add(G.cyl(.045,.045,.15),M.glass,x,1.72,-.65);b.add(G.cyl(.041,.041,.1),M.beans,x,1.695,-.65);b.add(G.cyl(.047,.047,.02),M.walnut,x,1.803,-.65);}
      else {b.add(G.lathe([[0,0],[.036,0],[.042,.02],[.042,.11],[.02,.14],[.02,.16],[0,.16]]),M.gold,x,1.643,-.65);}}
    // Mugs on hooks under the shelf
    if(i%2===0)for(let k=0;k<4;k++){const x=(k-1.5)*.15;b.add(G.tor(.014,.003,Math.PI*1.4),M.gold,x,1.598,-.58,0,Math.PI/2);b.add(W.cupGeo(0,1,.62),k%2?M.white:M.red,x+.01,1.515,-.58,.12,0,2.9+rnd(.3));}
    // Pendants
    if(i%2){b.add(G.cyl(.003,.003,.7,6),M.black,0,2.4,-.3);b.add(G.lathe([[.018,.12],[.03,.1],[.075,.03],[.105,0],[.1,0],[.07,.03],[.025,.095]].reverse()),d?M.red:M.gold,0,1.98,-.3);b.add(G.sph(.034,14,10),M.bulb,0,1.99,-.3);}
    b.done();}
  // ---- The room behind (only seen from the title camera)
  const rb=new Batch(0);for(let i=-3;i<N/2+2;i++){rb.add(new THREE.BoxGeometry(SP*2,3.2,.05),M.walnut,i*SP*2,1.6,4.2,0,0,0,.4);rb.add(G.box(.9,.05,.6),M.counter,i*SP*2,.74,3.1,0,0,0,.8);rb.add(G.cyl(.03,.03,.72),M.black,i*SP*2,.36,3.1);rb.add(G.sph(.07),M.bulb,i*SP*2+.3,2.0,3.3);rb.add(G.sph(.05),M.bulb,i*SP*2-.7,2.25,3.9);rb.add(G.box(.7,.5,.03),i%2?M.red:M.tileB,i*SP*2+1,1.6,4.15);}rb.add(new THREE.BoxGeometry(L*1.6,.05,6),M.walnutD,L/2,3.15,2);rb.done();

  for(const s of STATIONS){const b=new Batch(SX(s.id)); W[s.id]&&W[s.id](b,SX(s.id)); b.done();
    W.tag(s.n,SX(s.id)>half?'#c3202b':'#2a160c','#ffeed2',.3,.1,SX(s.id)+.02,1.49,-.735).visible=s.id!=='brew'&&s.id!=='steam'&&s.id!=='pass';}
  W.movers(); W.lights();
};

W.lights=function(){const S=R.scene;
  S.add(new THREE.HemisphereLight('#ffe9cf','#5a3320',.95));
  const k=W.key=new THREE.DirectionalLight('#ffe3bd',2.25);k.castShadow=true;k.shadow.mapSize.set(R.q.sh,R.q.sh);const c=k.shadow.camera;c.left=-1;c.right=1;c.top=1;c.bottom=-1;c.near=.5;c.far=5;k.shadow.bias=-.0006;k.shadow.normalBias=.012;k.shadow.radius=4;S.add(k,k.target);
  const r=W.rim=new THREE.PointLight('#ffb36b',1.9,2.6,1.6);S.add(r); const f=W.fill=new THREE.PointLight('#cfe2ff',.9,3,1.5);S.add(f);};
W.follow=x=>{W.key.position.set(x+.95,2.95,1.05);W.key.target.position.set(x-.02,.95,-.22);W.rim.position.set(x-.1,1.92,-.3);W.fill.position.set(x-.8,1.7,.9);};

// ---- Cups
W.DIM={hot:[[.041,.030,.104],[.0435,.031,.131],[.0445,.0315,.155]],cold:[[.042,.030,.110],[.045,.031,.140],[.049,.033,.176]]};
W.cupGeo=(t,s,k=1)=>{const [a,b,h]=W.DIM[t?'cold':'hot'][s],w=.0016;return G.lathe([[0,.004],[b-.002,.004],[b,0],[a,h-.002],[a+.0022,h],[a+.001,h+.0022],[a-w,h],[b-w,.006],[0,.006]].map(p=>[p[0]*k,p[1]*k]),40);};

// Station builders. b is the static batch (local x), X the world x.
W.bottle=function(k,x,y,z,big){const ing=ING[k],c=ing.c,r=big?.05:.037,h=big?.17:.2,X=x;
  const syr=M.phy(c,.16,0,{clearcoat:1,clearcoatRoughness:.04,envMapIntensity:.55});
  mesh(G.lathe([[0,0],[r,0],[r*1.02,.006],[r*1.02,h*.8],[r*.6,h*.95],[r*.42,h],[0,h]],30),syr,X,y,z,R.scene);
  W.curve(ing.s,big?'#2a160c':'#fff4e2',big?'#ffeed2':'#2a160c',r*1.075,h*.42,X,y+h*.4,z);
  mesh(G.cyl(r*.5,r*.5,.022),M.black,X,y+h*1.05,z,R.scene);
  const g=grp(X,y+h*1.05,z);const hd=W._pump||(W._pump=THREE.mergeGeometries([G.cyl(.0045,.0045,.07,10).toNonIndexed().translate(0,.035,0),G.cyl(.013,.015,.014,16).toNonIndexed().translate(0,.072,0),G.tube([[0,.074,0],[0,.078,.02],[0,.074,.05],[0,.06,.062]],.0052,16,10).toNonIndexed()]));
  mesh(hd,big?M.steel:M.black,0,0,0,g); W.pumps[k]={g,y:g.position.y,x:X,z,top:y+h*1.05+.08,mat:syr}; W.hit(k,X,y+h*.6,z,r*2.1,h*1.6);};
W.hit=(k,x,y,z,w,h)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,w),W._hm||(W._hm=new THREE.MeshBasicMaterial({visible:false})));m.position.set(x,y,z);m.userData.k=k;R.scene.add(m);W.pick.push(m);W.labels[k]=V3(x,y+h*.5,z);};
const XS6=[-.3,-.06,.18,.42];

W.cups=function(b,X){ // tall stacks
  b.add(G.box(.94,.02,.3),M.walnut,.06,CT+.01,-.5,0,0,0,.9);
  for(let s=0;s<3;s++){const x=-.3+s*.16;for(let i=0;i<13-s*2;i++)b.add(W.cupGeo(0,s),M.white,x,CT+.02+i*.013,-.5);b.add(W.cupGeo(0,s),M.red,x,CT+.02+(13-s*2)*.013,-.5);W.hit('hot'+s,X+x,CT+.18,-.5,.12,.38);}
  for(let s=0;s<3;s++){const x=.2+s*.15;for(let i=0;i<7;i++)b.add(W.cupGeo(1,s),M.glass,x,CT+.02+i*.016,-.5);W.hit('cold'+s,X+x,CT+.18,-.5,.12,.38);}
  for(let s=0;s<3;s++){W.tag(['12','16','20'][s],'#c3202b','#fff4e2',.07,.045,X-.3+s*.16,CT+.045,-.335,0,0,-.5);W.tag(['12','16','24'][s],'#2f6a78','#fff4e2',.07,.045,X+.2+s*.15,CT+.045,-.335,0,0,-.5);}
};
W.rack=(b,X,ks,big)=>{b.add(G.box(.98,.09,.17),M.walnut,.06,CT+.045,-.6,0,0,0,.9);b.add(G.box(.98,.012,.16),M.brushed,.06,CT+.006,-.41);
  ks.forEach((k,i)=>{const back=i<Math.ceil(ks.length/2),j=back?i:i-Math.ceil(ks.length/2);W.bottle(k,X-.2+j*.24+(back?0:.1),back?CT+.09:CT+.012,back?-.6:-.41,big);});};
W.syr1=(b,X)=>W.rack(b,X,['vanilla','caramelS','hazelnut','brown','cane','irish']);
W.syr2=(b,X)=>W.rack(b,X,['coconut','macadamia','peach','straw','bluerazz','chai']);
W.sauce=(b,X)=>W.rack(b,X,['mocha','white','caramel','pumpkin'],1);
W.milk=function(b,X){
  b.add(G.box(1.02,.07,.34,.015),M.brushed,.05,CT+.035,-.52);b.add(G.box(.98,.05,.3,.01),M.ice,.05,CT+.055,-.52);
  ['two','whole','oat','half','choc','cream'].forEach((k,i)=>{const back=i<3,x=back?-.24+i*.25:-.14+(i-3)*.25,z=back?-.6:-.45,y=CT+.05+(back?.06:0),c=ING[k].c,bc={two:'#2f6fb0',whole:'#c3202b',oat:'#8a6a3b',half:'#5f8d4e',choc:'#6b3a20',cream:'#e2a93b'}[k];
    const mt=M.std(k==='choc'?'#a56f4b':'#f8f2e6',.5);b.add(G.box(.1,.2,.1,.008),mt,x,y+.1,z);
    const rf=new THREE.CylinderGeometry(.002,.069,.06,4,1);rf.rotateY(Math.PI/4);b.add(rf,mt,x,y+.228,z);b.add(G.box(.1,.03,.008,.002),mt,x,y+.262,z);b.add(G.cyl(.017,.017,.016),M.white,x,y+.225,z+.045,.85);
    W.tag(ING[k].s,bc,'#fff8ea',.098,.15,X+x,y+.1,z+.0512);W.hit(k,X+x,y+.14,z,.13,.3);});
};
W.grind=function(b,X){const x=.1,z=-.5;
  b.add(G.box(.24,.03,.34,.012),M.black,x,CT+.015,z+.02);b.add(G.box(.2,.3,.22,.03,5),M.red,x,CT+.2,z-.02);b.add(G.box(.17,.02,.19,.008),M.chrome,x,CT+.36,z-.02);
  b.add(G.cyl(.05,.06,.05),M.chrome,x,CT+.39,z-.02);b.add(G.cyl(.022,.03,.06),M.chrome,x,CT+.26,z+.11,.15);b.add(G.box(.05,.04,.07,.01),M.black,x,CT+.29,z+.09);
  b.add(G.lathe([[.045,0],[.1,.1],[.1,.23],[.104,.235]],40),M.glassD,x,CT+.41,z-.02);b.add(G.cyl(.106,.106,.014),M.black,x,CT+.65,z-.02);
  _seed=5;for(let i=0;i<260;i++){const h=rnd(.02,.19),r=Math.sqrt(rnd())*(h<.1?lerp(.045,.098,h/.1):.096)*.95,a=rnd(6.28),g=new THREE.SphereGeometry(.0095,6,5);g.scale(1,.6,.72);b.add(g,M.beans,x+Math.cos(a)*r,CT+.415+h,z-.02+Math.sin(a)*r,rnd(3),rnd(3),0);}
  b.add(G.box(.05,.012,.09,.003),M.chrome,x-.045,CT+.155,z+.12);b.add(G.box(.05,.012,.09,.003),M.chrome,x+.045,CT+.155,z+.12);
  b.add(G.box(.15,.025,.13,.008),M.brushed,x,CT+.043,z+.13);
  b.add(G.cyl(.026,.026,.02),M.chrome,x+.1,CT+.3,z+.06,0,0,Math.PI/2);
  const cv=W.scr=document.createElement('canvas');cv.width=256;cv.height=96;W.scrT=new THREE.CanvasTexture(cv);W.scrT.colorSpace=THREE.SRGBColorSpace;const p=new THREE.Mesh(new THREE.PlaneGeometry(.12,.045),new THREE.MeshBasicMaterial({map:W.scrT}));p.position.set(X+x,CT+.335,z+.0925);R.scene.add(p);W.screen('0.0 g');
  b.add(G.box(.13,.2,.09,.015),M.leather,-.28,CT+.1,-.56,0,.3);b.add(G.box(.13,.2,.09,.015),M.cream,-.15,CT+.1,-.62,0,-.15);W.tag('House beans','#c3202b','#fff4e2',.11,.08,X-.15,CT+.1,-.574,0,-.15);
};
W.screen=s=>{if(!W.scr||W.scrV===s)return;W.scrV=s;const g=W.scr.getContext('2d');g.fillStyle='#120806';g.fillRect(0,0,256,96);g.fillStyle='#ffb13d';g.font='58px "Dela Gothic One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,128,52);W.scrT.needsUpdate=true;};
W.tamp=function(b,X){
  b.add(G.box(.44,.014,.26,.006),M.rubber,.1,CT+.007,-.2);b.add(G.box(.19,.15,.17,.014),M.walnut,.36,CT+.075,-.55,0,0,0,1.4);b.add(G.box(.165,.02,.145,.01),M.black,.36,CT+.143,-.55);b.add(G.cyl(.0135,.0135,.18),M.rubber,.36,CT+.155,-.55,0,0,Math.PI/2);
  b.add(G.box(.34,.02,.16),M.walnut,-.08,CT+.01,-.58,0,0,0,1);for(let i=0;i<3;i++){b.add(G.lathe([[0,0],[.029,0],[.029,.012],[.008,.02],[.007,.05],[.016,.07],[.012,.095],[0,.1]]),i===1?M.gold:M.steel,-.18+i*.1,CT+.02,-.58);}
  b.add(G.box(.16,.012,.1,.004),M.cream,-.22,CT+.006,-.36,0,.25);b.add(G.box(.15,.01,.09,.004),M.cream,-.22,CT+.016,-.36,0,.15);
};
W.brew=function(b,X){ // the two-station machine, cherry red and chrome
  const c=SP*.44,w=1.5,z=-.47,y=CT;
  b.add(G.box(w,.09,.5,.02),M.red,c,y+.075,z);b.add(G.box(w-.04,.012,.3,.004),M.grate,c,y+.125,z+.09,0,0,0,1);b.add(G.box(w+.012,.018,.014,.004),M.chrome,c,y+.118,z+.25);
  for(const s of [-1,1])for(const q of [-.2,.18])b.add(G.cyl(.02,.026,.035),M.chrome,c+s*(w/2-.08),y+.017,z+q);
  b.add(G.box(w-.02,.3,.2,.02),M.brushed,c,y+.27,z-.13);b.add(G.box(w+.02,.2,.42,.045,6),M.red,c,y+.475,z-.02);
  b.add(G.box(w+.03,.014,.43,.006),M.chrome,c,y+.375,z-.02);b.add(G.box(w+.03,.014,.43,.006),M.chrome,c,y+.578,z-.02);
  for(const s of [-1,1])b.add(G.box(.03,.5,.44,.014),M.red,c+s*(w/2+.005),y+.33,z-.02);
  b.add(G.cyl(.007,.007,w-.05,10),M.chrome,c,y+.64,z+.16,0,0,Math.PI/2);for(let i=0;i<5;i++)b.add(G.cyl(.005,.005,.06,8),M.chrome,c-w/2+.06+i*(w-.12)/4,y+.61,z+.16);
  _seed=44;for(let i=0;i<9;i++)for(let j=0;j<2;j++)b.add(G.lathe([[0,.004],[.022,.004],[.024,0],[.04,.04],[.041,.055],[.038,.055],[.036,.04],[.02,.008],[0,.008]],28),M.white,c-.62+i*.155,y+.586,z+.05-j*.12);
  for(const gx of [-.2,.2]){const q=gx;b.add(G.cyl(.052,.058,.05,36),M.chrome,q,y+.345,z+.05);b.add(G.cyl(.066,.066,.032,40),M.chrome,q,y+.315,z+.05);b.add(G.cyl(.06,.064,.02,40),M.steel,q,y+.29,z+.05);b.add(G.box(.09,.07,.14,.02),M.brushed,q,y+.36,z);
    for(let i=0;i<4;i++){b.add(G.cyl(.013,.013,.012,20),M.chrome,q-.06+i*.04,y+.475,z+.193,Math.PI/2);b.add(G.cyl(.0085,.0085,.014,16),M.led,q-.06+i*.04,y+.475,z+.1935,Math.PI/2);}}
  b.add(G.cyl(.042,.042,.022,36),M.chrome,0,y+.48,z+.19,Math.PI/2);const gg=new THREE.Mesh(new THREE.CircleGeometry(.036,36),new THREE.MeshStandardMaterial({roughness:.3,map:new THREE.CanvasTexture(TX.cv(128,128,(g)=>{g.fillStyle='#fffaf0';g.fillRect(0,0,128,128);g.strokeStyle='#1a100b';g.lineWidth=3;for(let i=0;i<13;i++){const a=2.4+i*.37;g.beginPath();g.moveTo(64+Math.cos(a)*44,64+Math.sin(a)*44);g.lineTo(64+Math.cos(a)*54,64+Math.sin(a)*54);g.stroke();}g.strokeStyle='#3a9a4a';g.lineWidth=7;g.beginPath();g.arc(64,64,38,4.8,5.9);g.stroke();}))}));gg.position.set(X,y+.48,z+.2015);R.scene.add(gg);
  W.needle=grp(X,y+.48,z+.203);mesh(G.box(.004,.03,.002,.0008),M.led,0,.012,0,W.needle);W.needle.rotation.z=2.2;
  
  W.tag('Kohi','#fff4e2','#c3202b',.15,.06,X+c+.1,y+.475,z+.1925);W.tag('Steam','#2a160c','#ffeed2',.11,.045,X+SP-.1,y+.475,z+.1925);
  // steam wand, on the next station along
  const sx=SP+.05;b.add(G.sph(.026),M.chrome,sx,y+.38,z+.17);b.add(G.cyl(.024,.024,.05,20),M.black,sx,y+.47,z+.215,Math.PI/2);b.add(G.cyl(.011,.011,.04,16),M.chrome,sx,y+.47,z+.185,Math.PI/2);
  W.wandTip=V3(X+sx+.045,y+.185,z+.3);b.add(G.tube([[sx,y+.37,z+.18],[sx+.005,y+.345,z+.215],[sx+.022,y+.27,z+.25],[sx+.045,y+.185,z+.3]],.0062,24,12),M.chrome);b.add(G.tube([[sx+.008,y+.33,z+.221],[sx+.02,y+.285,z+.244]],.0105,6,12),M.black);b.add(G.sph(.0085),M.chrome,sx+.045,y+.185,z+.3);
};
W.pour=function(b,X){
  b.add(G.box(.5,.012,.3,.006),M.rubber,.1,CT+.006,-.18);b.add(G.box(.3,.02,.2,.008),M.brushed,.26,CT+.01,-.53);b.add(G.cyl(.05,.05,.014),M.grate,.26,CT+.024,-.53);b.add(G.tube([[.26,CT+.02,-.62],[.26,CT+.16,-.62],[.26,CT+.19,-.59],[.26,CT+.17,-.57]],.009,20),M.chrome);
  // framed practice sheet: heart and leaf
  const c=TX.cv(512,384,(g,w,h)=>{g.fillStyle='#f5ead4';g.fillRect(0,0,w,h);for(let i=0;i<2;i++){const x=140+i*232,y=170;g.fillStyle='#8d4f23';g.beginPath();g.arc(x,y,100,0,7);g.fill();g.fillStyle='#fff7e6';if(!i){g.beginPath();g.moveTo(x,y+66);g.bezierCurveTo(x-90,y,x-62,y-66,x,y-30);g.bezierCurveTo(x+62,y-66,x+90,y,x,y+66);g.fill();}else for(let k=0;k<5;k++){g.beginPath();g.ellipse(x,y-50+k*24,62-k*8,13,0,0,7);g.fill();g.fillStyle=k<4?'#8d4f23':'#fff7e6';g.beginPath();g.ellipse(x,y-58+k*24,58-k*8,9,0,0,7);g.fill();g.fillStyle='#fff7e6';}g.fillStyle='#2a160c';g.font='34px "Dela Gothic One",sans-serif';g.textAlign='center';g.fillText(i?'Leaf: rock it':'Heart: hold',x,322);}});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;b.add(G.box(.4,.31,.02,.006),M.walnut,-.02,CT+.37,-.73,0,0,0,1);const m=new THREE.Mesh(new THREE.PlaneGeometry(.36,.27),new THREE.MeshStandardMaterial({map:t,roughness:.5}));m.position.set(X-.02,CT+.37,-.718);R.scene.add(m);
  for(let i=0;i<3;i++)b.add(W.pitGeo(.8+i*.12),M.steel,-.28+i*.14,CT,-.6);
};
W.pitGeo=(k=1)=>G.lathe([[0,.003],[.046,.003],[.05,0],[.053,.012],[.046,.07],[.0385,.1],[.042,.118],[.0435,.121],[.0405,.121],[.0365,.1],[.044,.07],[.05,.014],[0,.01]].map(p=>[p[0]*k,p[1]*k]),44);
W.hot=function(b,X){
  b.add(G.box(.22,.05,.22,.012),M.brushed,.14,CT+.025,-.46);b.add(G.box(.17,.008,.17,.003),M.grate,.14,CT+.053,-.43);b.add(G.cyl(.032,.036,.4,30),M.chrome,.14,CT+.25,-.55);b.add(G.sph(.033),M.chrome,.14,CT+.45,-.55);b.add(G.tube([[.14,CT+.4,-.54],[.14,CT+.43,-.47],[.14,CT+.42,-.42],[.14,CT+.36,-.41]],.011,20),M.chrome);b.add(G.box(.014,.08,.02,.006),M.red,.14,CT+.5,-.55);W.hit('water',X+.14,CT+.3,-.5,.16,.5);
  for(const [i,k] of [['0','earl'],['1','black']]){const x=-.24+i*.15;const mt=i==='0'?M.std('#3b5f8a',.35,.3):M.std('#1f1a17',.35,.3);b.add(G.cyl(.052,.052,.14,32),mt,x,CT+.07,-.56);b.add(G.cyl(.054,.054,.025,32),M.gold,x,CT+.15,-.56);W.curve(ING[k].s,'#fff4e2','#2a160c',.0528,.07,X+x,CT+.07,-.56,2);W.hit(k,X+x,CT+.1,-.56,.12,.24);}
  for(let i=0;i<3;i++)b.add(G.lathe([[0,0],[.05,0],[.07,.03],[.066,.1],[.03,.125],[.012,.13],[.012,.145],[0,.15]]),i===1?M.red:M.white,.38+i*.001,CT,-.6+i*.0);
};
W.taps=function(b,X){const ks=['coldbrew','lemonade','fetch','cwater','coffee'];
  b.add(G.box(1.0,.03,.24,.01),M.brushed,.05,CT+.015,-.42);b.add(G.box(.94,.006,.18,.002),M.grate,.05,CT+.032,-.4);for(const s of [-.34,.44])b.add(G.cyl(.03,.036,.36,30),M.chrome,s,CT+.2,-.54);b.add(G.cyl(.045,.045,.98,36),M.chrome,.05,CT+.37,-.54,0,0,Math.PI/2);for(const s of [-1,1])b.add(G.sph(.045),M.chrome,.05+s*.49,CT+.37,-.54);
  ks.forEach((k,i)=>{const x=-.31+i*.18;b.add(G.cyl(.011,.011,.07,16),M.chrome,x,CT+.36,-.48,Math.PI/2);b.add(G.cyl(.009,.012,.06,16),M.chrome,x,CT+.325,-.45);b.add(G.lathe([[0,0],[.011,0],[.018,.05],[.022,.13],[.012,.16],[0,.165]]),M.phy(ING[k].c,.25,0,{clearcoat:1}),x,CT+.375,-.45);W.tag(ING[k].s,'#2a160c','#ffeed2',.12,.055,X+x,CT+.2,-.5,0,0,-.1);W.hit(k,X+x,CT+.34,-.47,.15,.4);});};
W.iceGeo=()=>G.box(.021,.021,.021,.004,2);
W.ice=function(b,X){
  for(const [w,d,x,z] of [[.66,.02,.08,-.24],[.66,.02,.08,-.68],[.02,.46,-.25,-.46],[.02,.46,.41,-.46]])b.add(G.box(w,.1,d,.008),M.brushed,x,CT+.05,z);b.add(new THREE.BoxGeometry(.64,.02,.44),M.steel,.08,CT+.01,-.46);
  const im=new THREE.InstancedMesh(W.iceGeo(),M.ice,420),m=new THREE.Matrix4(),q=new THREE.Quaternion();_seed=9;for(let i=0;i<420;i++){q.setFromEuler(new THREE.Euler(rnd(3),rnd(3),rnd(3)));const s=rnd(1.1,1.55);const x=rnd(-.2,.36),z=rnd(-.65,-.27);m.compose(V3(X+x,CT+.03+rnd(.06)+Math.exp(-((x-.08)**2+(z+.46)**2)*18)*.05,z),q,V3(s,s,s));im.setMatrixAt(i,m);}im.frustumCulled=false;R.scene.add(im);W.iceIM=im;
  W.scoop=grp(X+.28,CT+.13,-.4);mesh(new THREE.SphereGeometry(.05,24,12,0,Math.PI*2,Math.PI/2,Math.PI/2),M.steel,0,0,0,W.scoop).material=M.std('#cfccc6',.25,1,{side:THREE.DoubleSide});mesh(G.cyl(.008,.008,.13,12),M.steel,.09,.02,.05,W.scoop).rotation.set(1.2,0,1.25);W.scoop.home=W.scoop.position.clone();W.hit('ice',X+.08,CT+.12,-.45,.6,.2);};
W.shake=function(b,X){b.add(G.box(.44,.014,.28,.006),M.rubber,.1,CT+.007,-.2);b.add(G.box(.9,.018,.2,.006),M.walnut,.05,CT+.009,-.56,0,0,0,.9);
  for(let i=0;i<3;i++)b.add(W.tinGeo(),i===1?M.gold:M.steel,-.26+i*.13,CT+.018,-.56);for(let i=0;i<2;i++)b.add(G.lathe([[0,0],[.03,0],[.008,.05],[.025,.09],[.023,.09],[.006,.05],[0,.045]]),M.gold,.2+i*.09,CT+.018,-.55);
  _seed=3;for(let i=0;i<7;i++)b.add(G.sph(.034,18,12),M.std('#f2d33c',.45),.4+rnd(-.05,.05),CT+.05+(i>4?.05:0),-.56+rnd(-.05,.05));b.add(G.lathe([[0,0],[.05,0],[.09,.05],[.088,.05],[.046,.006],[0,.006]]),M.white,.4,CT+.018,-.56);};
W.tinGeo=()=>THREE.mergeGeometries([G.lathe([[0,0],[.034,0],[.046,.13],[.044,.13],[0,.13]]).toNonIndexed(),G.lathe([[.047,.126],[.04,.165],[.024,.178],[.024,.2],[.02,.21],[0,.21]]).toNonIndexed()]);
W.blend=function(b,X){for(const x of [-.24,.16]){b.add(G.box(.18,.15,.2,.03,5),x>0?M.red:M.black,x,CT+.075,-.52);b.add(G.cyl(.06,.07,.025,30),M.rubber,x,CT+.16,-.52);b.add(G.cyl(.024,.024,.012,24),M.chrome,x,CT+.07,-.415,Math.PI/2);}
  b.add(W.jarGeo(),M.glass,-.24,CT+.17,-.52);b.add(G.cyl(.066,.066,.022),M.black,-.24,CT+.405,-.52);
  const j=W.jar=grp(X+.16,CT+.17,-.52);W.jarIn=mesh(G.cyl(.058,.043,.15,28),M.phy('#caa27a',.4),0,.085,0,j);W.jarIn.visible=false;mesh(W.jarGeo(),M.glass,0,0,0,j).renderOrder=4;mesh(G.cyl(.066,.066,.022),M.black,0,.235,0,j);};
W.jarGeo=()=>G.lathe([[.044,0],[.047,.01],[.064,.225],[.067,.23]],8);
W.foam=function(b,X){b.add(G.box(.98,.05,.2,.008),M.walnut,.05,CT+.025,-.58,0,0,0,.9);
  ['whip','cfoam','sfoam','soft','softs'].forEach((k,i)=>{const x=-.28+i*.165,c={whip:'#f6f1e7',cfoam:'#f3d9a2',sfoam:'#c98b46',soft:'#9fd0dd',softs:'#f07a94'}[k],mt=M.phy(c,.28,.25,{clearcoat:1});b.add(G.lathe([[0,0],[.045,0],[.048,.01],[.048,.15],[.034,.185],[.028,.19],[0,.19]],32),mt,x,CT+.05,-.56);b.add(G.cyl(.03,.03,.03),M.chrome,x,CT+.25,-.56);b.add(G.tube([[x,CT+.26,-.56],[x,CT+.275,-.53],[x,CT+.265,-.49],[x,CT+.235,-.475]],.009,14),M.black);b.add(G.box(.012,.012,.09,.004),M.chrome,x,CT+.285,-.57,-.25);
    W.curve(ING[k].s,'#fff4e2','#2a160c',.0488,.085,X+x,CT+.125,-.56,2.2);W.hit(k,X+x,CT+.2,-.55,.14,.34);});};
W.finish=function(b,X){b.add(G.box(.98,.05,.2,.008),M.walnut,.05,CT+.025,-.58,0,0,0,.9);
  ['dcar','dmoc'].forEach((k,i)=>{const x=-.3+i*.15;b.add(G.lathe([[0,0],[.033,0],[.035,.01],[.035,.13],[.02,.155],[.012,.16],[.003,.2],[0,.2]],28),M.phy(ING[k].c,.25,0,{clearcoat:1}),x,CT+.05,-.56);W.curve(ING[k].s,'#fff4e2','#2a160c',.0358,.07,X+x,CT+.12,-.56,2.4);W.hit(k,X+x,CT+.16,-.56,.13,.3);});
  ['cinn','spice'].forEach((k,i)=>{const x=.02+i*.14;b.add(G.cyl(.032,.032,.1,28),M.phy(ING[k].c,.5),x,CT+.1,-.56);b.add(G.lathe([[.033,0],[.033,.02],[.02,.036],[0,.038]]),M.chrome,x,CT+.15,-.56);W.curve(ING[k].s,'#fff4e2','#2a160c',.0328,.06,X+x,CT+.1,-.56,2.4);W.hit(k,X+x,CT+.14,-.56,.13,.28);});
  ['fruit','pop'].forEach((k,i)=>{const x=.3+i*.16;b.add(G.lathe([[0,0],[.04,0],[.068,.06],[.066,.06],[.037,.005],[0,.005]]),M.white,x,CT+.05,-.56);_seed=12;const mt=M.phy(ING[k].c,.25,0,{clearcoat:1});for(let q=0;q<46;q++){const a=rnd(6.28),r=Math.sqrt(rnd())*.055,g=k==='fruit'?G.box(.016,.012,.014,.004,1):G.sph(.0052,6,5);b.add(g,k==='pop'?[mt,M.led,M.gold][q%3]:mt,x+Math.cos(a)*r,CT+.095+rnd(.022)-r*.15,-.56+Math.sin(a)*r,rnd(3),rnd(3));}W.tag(ING[k].s,'#2a160c','#ffeed2',.12,.05,X+x,CT+.03,-.478);W.hit(k,X+x,CT+.12,-.56,.15,.2);});};
W.lids=function(b,X){b.add(G.box(.98,.02,.3),M.walnut,.05,CT+.01,-.52,0,0,0,.9);
  for(let i=0;i<14;i++)b.add(W.sleeveGeo(),M.leather,-.28,CT+.02+i*.011,-.52);for(let i=0;i<12;i++)b.add(W.lidGeo('sip'),M.white,-.06,CT+.02+i*.011,-.52);for(let i=0;i<12;i++)b.add(W.lidGeo('flat'),M.glass,.16,CT+.02+i*.011,-.52);for(let i=0;i<7;i++)b.add(W.lidGeo('dome'),M.glass,.38,CT+.02+i*.016,-.52);
  ['sleeve','sip','flat','dome'].forEach((k,i)=>{W.tag(LIDS[k],i<2?'#c3202b':'#2f6a78','#fff4e2',.15,.055,X-.28+i*.22,CT+.05,-.35,0,0,-.5);W.hit(k,X-.28+i*.22,CT+.12,-.52,.15,.26);});};
W.lidGeo=k=>k==='sip'?G.lathe([[0,.012],[.034,.012],[.036,.019],[.042,.019],[.044,.004],[.0475,.002],[.0475,-.004],[.045,-.004]].reverse(),40):k==='flat'?G.lathe([[0,.008],[.012,.009],[.014,.012],[.028,.008],[.043,.006],[.047,.002],[.0475,-.005]].reverse(),40):G.lathe([[.01,.05],[.03,.044],[.042,.024],[.045,.005],[.0485,.002],[.0485,-.005]].reverse(),40);
W.sleeveGeo=()=>G.lathe([[.0335,.0],[.041,.06],[.0425,.06],[.035,0],[.0335,0]],40);
W.pass=function(b,X){ // the hand-off window: evening outside, nobody in shot
  const c=TX.cv(512,384,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#2b3566');s.addColorStop(.45,'#b0567a');s.addColorStop(.68,'#ff9c57');s.addColorStop(1,'#ffd28a');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#2a1f3a';g.beginPath();g.moveTo(0,300);for(let x=0;x<=w;x+=16)g.lineTo(x,270+Math.sin(x*.02)*22+Math.sin(x*.07)*9);g.lineTo(w,h);g.lineTo(0,h);g.fill();
    for(const [x,t] of [[70,190],[410,170],[460,215]]){g.strokeStyle='#171022';g.lineWidth=6;g.beginPath();g.moveTo(x,330);g.quadraticCurveTo(x+8,260,x+4,t);g.stroke();g.lineWidth=5;for(let i=0;i<9;i++){const a=-Math.PI+i*.39;g.beginPath();g.moveTo(x+4,t);g.quadraticCurveTo(x+4+Math.cos(a)*30,t+Math.sin(a)*26-8,x+4+Math.cos(a)*48,t+Math.sin(a)*20+22);g.stroke();}}
    for(let i=0;i<34;i++){g.fillStyle=['#ffe9b0','#ffb36b','#ff6a5a'][i%3];g.globalAlpha=.9;g.beginPath();g.arc(rnd(w),318+rnd(40),rnd(1.5,5),0,7);g.fill();}});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(.94,.66),new THREE.MeshBasicMaterial({map:t,color:COL('#fff').multiplyScalar(1.25)}));m.position.set(X+.05,CT+.38,-.735);R.scene.add(m);
  for(const s of [-.43,.05,.53])b.add(G.box(.03,.7,.05,.006),M.red,s,CT+.38,-.72);for(const s of [.03,.72])b.add(G.box(1,.03,.06,.006),M.red,.05,CT+s,-.72);
  b.add(G.box(.94,.03,.34,.008),M.counter,.05,CT+.015,-.5,0,0,0,.8);b.add(G.cyl(.05,.055,.012,30),M.black,.3,CT+.036,-.36);b.add(G.lathe([[0,.05],[.02,.048],[.04,.03],[.05,0],[.047,0]].reverse(),36),M.gold,.3,CT+.043,-.36);W.bellTop=mesh(G.cyl(.007,.007,.02,12),M.gold,X+.3,CT+.1,-.36,R.scene);W.hit('bell',X+.3,CT+.08,-.36,.14,.16);
  W.tag('Order up','#c3202b','#fff4e2',.3,.1,X+.05,CT+.82,-.72);};

// ---- Things that move: the drink, the shots, the jug, the basket, pours and steam.
W.movers=function(){
  const c=W.cup=grp(0,CT,WZ);c.visible=false;W.cupParts={};
  W.sg=grp(0,CT,0);mesh(G.lathe([[0,.006],[.024,.006],[.026,0],[.031,.066],[.0295,.066],[.0245,.01],[0,.01]],32),M.glass,0,0,0,W.sg).renderOrder=5;W.sgL=mesh(G.cyl(.0275,.0245,.05,28),M.phy('#3a1a0b',.18,0,{clearcoat:1}),0,.03,0,W.sg);W.sgC=mesh(G.cyl(.0285,.0278,.006,28),M.std('#c98a46',.5),0,.05,0,W.sg);W.sg.visible=false;
  const p=W.pit=grp(0,CT,0);const pg=W.pitGeo(1.06),pa=pg.attributes.position;for(let i=0;i<pa.count;i++){const y=pa.getY(i),x=pa.getX(i),z=pa.getZ(i);if(y>.09&&x<-.03){const k=sst(.09,.128,y)*sst(.03,.045,-x)*(1-sst(.006,.02,Math.abs(z)));pa.setX(i,x-k*.018);pa.setY(i,y+k*.006);}}pg.computeVertexNormals();
  mesh(pg,M.std('#d8d5cf',.2,1,{side:THREE.DoubleSide,envMapIntensity:1.3}),0,0,0,p);mesh(G.tube([[.042,.112,0],[.075,.108,0],[.088,.08,0],[.078,.035,0],[.052,.022,0]],.0052,24,10),M.steel,0,0,0,p);W.pitM=mesh(new THREE.CircleGeometry(.041,32),M.phy('#f8f0e2',.25,0,{clearcoat:.8,clearcoatRoughness:.1}),0,.02,0,p);W.pitM.rotation.x=-Math.PI/2;W.pitM.castShadow=false;p.visible=false;
  const f=W.pf=grp(0,CT,0);mesh(G.lathe([[0,0],[.03,0],[.0315,.004],[.0325,.03],[.036,.032],[.036,.037],[.0315,.037],[.0295,.008],[0,.008]],36),M.chrome,0,0,0,f);mesh(G.cyl(.0085,.01,.05,16),M.chrome,0,.018,.055,f).rotation.x=Math.PI/2;mesh(G.lathe([[0,0],[.012,0],[.0155,.02],[.0135,.07],[.0165,.105],[.012,.12],[0,.122]],24),M.black,0,.018,.075,f).rotation.x=Math.PI/2-.06;mesh(G.cyl(.011,.011,.006,20),M.chrome,0,.0135,.196,f).rotation.x=Math.PI/2;
  for(const s of [-1,1])mesh(G.tube([[0,0,0],[s*.008,-.008,0],[s*.013,-.014,0],[s*.0135,-.022,0]],.0045,10,10),M.chrome,0,0,0,f);W.pfC=mesh(G.cyl(.0295,.029,.02,30),M.std('#4a2614',.95),0,.02,0,f);W.pfC.visible=false;
  const t=W.tmp=grp(0,CT,0);mesh(G.lathe([[0,0],[.0295,0],[.0295,.012],[.01,.02],[.008,.045],[.019,.066],[.016,.09],[0,.097]],32),M.steel,0,0,0,t);t.visible=false;
  W.tin=grp(0,CT,0);mesh(W.tinGeo(),M.std('#d8d5cf',.16,1),0,0,0,W.tin);W.tin.visible=false;
  W.stream=mesh(new THREE.CylinderGeometry(1,1,1,12,1,true).translate(0,-.5,0),M.phy('#fff',.15,0,{clearcoat:1}),0,0,0,R.scene);W.stream.visible=false;W.stream2=mesh(W.stream.geometry,W.stream.material,0,0,0,R.scene);W.stream2.visible=false;
  // steam and splash particles
  const sm=TX.cv(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.55)');r.addColorStop(.5,'rgba(255,255,255,.18)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);}),smt=new THREE.CanvasTexture(sm);
  W.puffs=Array.from({length:26},()=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:smt,transparent:true,depthWrite:false,opacity:0,color:'#fff3e4'}));s.visible=false;s.userData.l=0;R.scene.add(s);return s;});
  W.dots=new THREE.InstancedMesh(new THREE.SphereGeometry(.0035,6,5),M.std('#fff',.5),60);W.dots.frustumCulled=false;W.dot=Array.from({length:60},()=>({l:0,p:V3(),v:V3()}));R.scene.add(W.dots);
  W.ring=mesh(new THREE.RingGeometry(.052,.062,48),new THREE.MeshBasicMaterial({color:COL('#ffcf5a').multiplyScalar(2),transparent:true,opacity:.9,depthWrite:false}),0,0,0,R.scene);W.ring.visible=false;
};
W.puff=(p,n=1,sp=.1,sz=.05)=>{for(const s of W.puffs){if(n<=0)break;if(s.userData.l>0)continue;n--;s.userData={l:1,v:V3(rndT(-.03,.03),rndT(.6,1)*sp,rndT(-.02,.02)),s:sz,k:rndT(.6,1.1)};s.position.copy(p).add(V3(rndT(-.012,.012),0,rndT(-.012,.012)));s.visible=true;}};
W.splash=(p,c,n=12,sp=.5)=>{W.dots.material.color.set(c);for(const d of W.dot){if(n<=0)break;if(d.l>0)continue;n--;d.l=rndT(.4,.8);d.p.copy(p);d.v.set(rndT(-1,1)*sp*.5,rndT(.4,1)*sp,rndT(-.6,1)*sp*.5);}};
const _im=new THREE.Matrix4();
W.update=function(dt,t){
  for(const s of W.puffs){const u=s.userData;if(u.l<=0)continue;u.l-=dt*u.k;if(u.l<=0){s.visible=false;continue;}s.position.addScaledVector(u.v,dt);s.position.x+=Math.sin(t*3+u.k*20)*dt*.02;s.scale.setScalar(u.s*(1.9-u.l));s.material.opacity=Math.sin(u.l*Math.PI)*.34;}
  W.dot.forEach((d,i)=>{if(d.l>0){d.l-=dt;d.v.y-=dt*3.2;d.p.addScaledVector(d.v,dt);if(d.p.y<CT+.003){d.p.y=CT+.003;d.v.set(0,0,0);}}const s=d.l>0?1:0;_im.makeScale(s,s,s).setPosition(d.p);W.dots.setMatrixAt(i,_im);});W.dots.instanceMatrix.needsUpdate=true;
  for(const k in W.pumps){const p=W.pumps[k];p.g.position.y=damp(p.g.position.y,p.y-(p.press||0)*.034,26,dt);}
};
W.pourFrom=(a,b,c,r=.0035)=>{const s=W.stream;if(!a){s.visible=W.stream2.visible=false;return;}s.visible=true;s.material.color.set(c);s.position.copy(a);const d=V3().subVectors(a,b),l=d.length();s.scale.set(r,Math.max(.002,l),r);s.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());};

// Redraw the drink from its recipe state.
W.levelR=(D,l)=>{const [a,b]=W.DIM[D.t][D.s];return lerp(b,a,clamp(l,0,1.02))-.0026;};
W.drawCup=function(D){const c=W.cup;
  const key=D?D.t+D.s:'';if(W.cupKey!==key){W.cupKey=key;c.clear();W.cupParts={};if(!D){c.visible=false;return;}c.visible=true;const [a,bb,h]=W.DIM[D.t][D.s],P=W.cupParts;
    const sh=mesh(W.cupGeo(D.t==='cold'?1:0,D.s),D.t==='cold'?M.phy('#fff',.05,0,{transparent:true,opacity:.1,envMapIntensity:3,side:THREE.DoubleSide,depthWrite:false,clearcoat:1}):M.paper,0,0,0,c);sh.renderOrder=6;sh.castShadow=true;
    P.cv=document.createElement('canvas');P.cv.width=4;P.cv.height=128;P.tx=new THREE.CanvasTexture(P.cv);P.tx.colorSpace=THREE.SRGBColorSpace;P.side=mesh(new THREE.BufferGeometry(),M.phy('#fff',.22,0,{map:P.tx,clearcoat:.5,envMapIntensity:.5}),0,0,0,c);P.h=h;
    P.topM=M.phy('#fff',.22,0,{clearcoat:.7,clearcoatRoughness:.15});P.top=mesh(new THREE.CircleGeometry(1,40),P.topM,0,0,0,c);P.top.rotation.x=-Math.PI/2;P.top.castShadow=false;
    P.ice=new THREE.InstancedMesh(W.iceGeo(),M.ice,22);P.ice.frustumCulled=false;P.ice.renderOrder=5;c.add(P.ice);P.extra=grp(0,0,0,c);P.lid=grp(0,0,0,c);
    const lg=new THREE.Mesh(new THREE.CylinderGeometry(lerp(bb,a,.62)+.0006,lerp(bb,a,.38)+.0006,h*.24,32,1,true,-.6,1.2),new THREE.MeshStandardMaterial({transparent:true,roughness:.7,map:W.paw(D.t==='cold'?'#fff4e2':'#c3202b')}));lg.position.y=h*.5;lg.renderOrder=7;c.add(lg);}
  if(!D)return;const P=W.cupParts,h=P.h,lv=clamp(level(D),0,1.02),lay=D.layers;
  const show=lv>.004;P.side.visible=P.top.visible=show;
  if(show){const n=10,pts=[[0,.006]];for(let i=0;i<=n;i++)pts.push([W.levelR(D,lv*i/n),.006+(h-.008)*lv*i/n]);P.side.geometry.dispose();P.side.geometry=G.lathe(pts,32);
    const uv=P.side.geometry.attributes.uv;const pp=P.side.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setY(i,(pp.getY(i)-.006)/((h-.008)*lv));
    const g=P.cv.getContext('2d'),gr=g.createLinearGradient(0,128,0,0);stops(lay).forEach(([o,c])=>gr.addColorStop(o,c));g.fillStyle=gr;g.fillRect(0,0,4,128);P.tx.needsUpdate=true;
    P.top.position.y=.006+(h-.008)*lv+.0004;P.top.scale.setScalar(W.levelR(D,lv));
    if(D.art&&D.artTx&&!D.marked){P.topM.map=D.artTx;P.topM.color.set('#fff');}else{P.topM.map=D.marked?W.markTx():null;P.topM.color.set(D.marked?'#fff':lay.length?vis(lay[lay.length-1]):'#fff');}if(P.hadMap!==!!P.topM.map){P.hadMap=!!P.topM.map;P.topM.needsUpdate=true;}}
  const ni=Math.min(22,Math.round(D.blended?0:D.ice*7));if(P.ni!==ni+lv){P.ni=ni+lv;_seed=33;const q=new THREE.Quaternion();for(let i=0;i<22;i++){const k=i/Math.max(1,ni),yy=i<ni?clamp(Math.max(lv,.2)-.03-(1-k)*Math.min(.52,D.ice*.17),.07,.95):0,r=W.levelR(D,yy)-.013,a=i*2.4,rr=r*Math.sqrt(rnd(.1,1));q.setFromEuler(new THREE.Euler(rnd(3),rnd(3),rnd(3)));_im.compose(V3(Math.cos(a)*rr,.008+h*yy,Math.sin(a)*rr),q,i<ni?V3(1,1,1):V3(0,0,0));P.ice.setMatrixAt(i,_im);}P.ice.instanceMatrix.needsUpdate=true;}
  // toppings
  const sig=JSON.stringify([D.top,D.fin,D.bag,lv.toFixed(2)]);if(P.sig!==sig){P.sig=sig;P.extra.clear();let y=.006+(h-.008)*lv,r=W.levelR(D,lv);
    if(D.bag){mesh(G.tube([[r*.8,y-.02,0],[r*1.02,h+.002,0],[r*1.25,h*.8,.006]],.0007,10,6),M.paper,0,0,0,P.extra);W.tagS(P.extra,r*1.3,h*.74);}
    for(const k in D.top){const a=clamp(D.top[k],0,1.6),c=ING[k].c;if(k==='whip'){const pt=[];for(let i=0;i<=64;i++){const q=i/64,an=q*6.28*3.3*Math.max(.4,a);pt.push([Math.cos(an)*(r-.011)*(1-q*.86),y+.006+q*.036*a,Math.sin(an)*(r-.011)*(1-q*.86)]);}mesh(G.tube(pt,.0115,90,10),M.phy(c,.55,0,{sheen:.4}),0,0,0,P.extra);mesh(G.sph(r*.9,24,12),M.phy(c,.6),0,y+.002,0,P.extra).scale.y=.32;y+=.03*a+.014;r*=.55;}
      else{const q=.02*a;mesh(G.lathe([[0,q+.004],[r*.55,q+.0035],[r*.93,q+.0005],[r+.0005,q*.7],[r,-.001],[0,-.001]].reverse(),36),M.phy(c,.5,0,{clearcoat:.25}),0,y,0,P.extra);y+=q+.002;}}
    const onW=!!D.top.whip;
    for(const k in D.fin){const a=D.fin[k],m=M.phy(ING[k].c,.15,0,{clearcoat:1});if(ING[k].dust){_seed=8;if(k==='fruit'&&(D.shaken||D.ice))continue;const n=Math.round(46*Math.min(a,1.6)),g=k==='fruit'?G.box(.01,.008,.009,.002,1):new THREE.SphereGeometry(k==='pop'?.0028:.0011,5,4),im=new THREE.InstancedMesh(g,m,n);for(let i=0;i<n;i++){const q=Math.sqrt(rnd())*r*.85,an=rnd(6.28);_im.makeRotationY(an).setPosition(Math.cos(an)*q,y+(onW?.006-q*.5:.0015),Math.sin(an)*q);im.setMatrixAt(i,_im);}im.frustumCulled=false;P.extra.add(im);}
      else{const pt=[],R0=onW?r*1.3:r*.84;const n=Math.max(5,Math.round(26*Math.min(1,a))),ht=rr=>onW?.005-rr*.66:.0034-rr*rr*1.6;for(let i=0;i<=n;i++){const half=i>=13,k=(i%13)/12,zz=-R0+.002+k*(2*R0-.004),w=Math.sqrt(Math.max(0,R0*R0-zz*zz))*(i%2?1:-1);const px=half?zz:w,pz=half?w:zz;for(const f of i?[.5,1]:[1]){const o=pt.length?pt[pt.length-1]:null,qx=o&&f<1?(o[0]+px)/2:px,qz=o&&f<1?(o[2]+pz)/2:pz;pt.push([qx,y+ht(Math.hypot(qx,qz)),qz]);}}mesh(G.tube(pt,.0009+Math.min(.0008,a*.0005),260,6),m,0,0,0,P.extra);}}
    P.topY=y;}
  const ls=[...D.lid].join();if(P.ls!==ls){P.ls=ls;P.lid.clear();const k=W.DIM[D.t][D.s][0]/.0435;for(const l of D.lid){if(l==='sleeve'){mesh(W.sleeveGeo(),M.leather,0,h*.34,0,P.lid).scale.set(lerp(W.DIM[D.t][D.s][1],W.DIM[D.t][D.s][0],.34)/.0325,h*.43/.06*.9,lerp(W.DIM[D.t][D.s][1],W.DIM[D.t][D.s][0],.34)/.0325);}else{const o=mesh(W.lidGeo(l),l==='sip'||D.t==='hot'&&l!=='dome'?M.white:M.glass,0,h,0,P.lid);o.scale.setScalar(k*1.0);o.renderOrder=8;if(l==='dome')mesh(G.cyl(.0035,.0035,h+.075,12),M.red,.004,-.5*h+.06+h*.02,0,P.lid).rotation.z=.05;}}}
};
W.tagS=(p,x,y)=>mesh(G.box(.001,.016,.014,.0004),M.red,x,y,.006,p);
W._pw={};W.paw=c=>W._pw[c]||(W._pw[c]=(()=>{const t=new THREE.CanvasTexture(TX.cv(256,128,(g)=>{g.fillStyle=c;const e=(x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill();};e(128,80,26,21);e(96,54,10,14,-.5);e(117,36,10,15,-.12);e(139,36,10,15,.12);e(160,54,10,14,.5);}));t.colorSpace=THREE.SRGBColorSpace;return t;})());
W.markTx=()=>W._mk||(W._mk=(()=>{const t=new THREE.CanvasTexture(TX.cv(256,256,g=>{g.fillStyle='#fbf3e4';g.fillRect(0,0,256,256);const r=g.createRadialGradient(128,128,10,128,128,92);r.addColorStop(0,'#5a2a12');r.addColorStop(.6,'#8d4d22');r.addColorStop(1,'rgba(200,150,100,0)');g.fillStyle=r;g.fillRect(0,0,256,256);}));t.colorSpace=THREE.SRGBColorSpace;return t;})());
