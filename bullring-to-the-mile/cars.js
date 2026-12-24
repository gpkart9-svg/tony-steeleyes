// Builds a wingless pavement midget out of plain shapes. Forward is +x, up is +y, the driver's right is +z.
const CARS = (() => {
const V3=THREE.Vector3;
class Bag { // gathers geometry into one mesh, with colour per vertex
  constructor(){ this.p=[];this.n=[];this.u=[];this.c=[]; }
  add(g,color='#fff',m){ if(m) g.applyMatrix4(m); if(g.index) g=g.toNonIndexed(); const c=new THREE.Color(color), P=g.attributes.position, N=g.attributes.normal, U=g.attributes.uv;
    for(let i=0;i<P.count;i++){ this.p.push(P.getX(i),P.getY(i),P.getZ(i)); this.n.push(N.getX(i),N.getY(i),N.getZ(i)); this.u.push(U?U.getX(i):0,U?U.getY(i):0); this.c.push(c.r,c.g,c.b); } return this; }
  geo(){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2)); g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3)); return g; }
  tube(a,b,r=.018,color='#fff',seg=8){ a=new V3(...a); b=new V3(...b); const d=b.clone().sub(a), g=new THREE.CylinderGeometry(r,r,d.length(),seg,1); const q=new THREE.Quaternion().setFromUnitVectors(new V3(0,1,0),d.clone().normalize()); return this.add(g,color,new THREE.Matrix4().compose(a.add(b).multiplyScalar(.5),q,new V3(1,1,1))); }
  path(pts,r,color){ for(let i=1;i<pts.length;i++) this.tube(pts[i-1],pts[i],r,color); for(let i=1;i<pts.length-1;i++) this.ball(pts[i],r,color); return this; }
  ball(p,r,color,sx=1,sy=1,sz=1,seg=10){ return this.add(new THREE.SphereGeometry(r,seg,Math.max(6,seg*.7|0)),color,new THREE.Matrix4().compose(new V3(...p),new THREE.Quaternion(),new V3(sx,sy,sz))); }
  box(p,s,color,ry=0,rz=0){ return this.add(new THREE.BoxGeometry(...s),color,new THREE.Matrix4().compose(new V3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry,rz)),new V3(1,1,1))); }
}
const SEC=[[1.34,.33,.47,.1],[1.31,.27,.56,.19],[1.22,.21,.64,.255],[1.0,.16,.73,.29],[.55,.12,.81,.315],[.16,.11,.87,.33],[.04,.11,.86,.335],[-.04,.11,.7,.35],[-.3,.11,.63,.37],[-.56,.11,.68,.37],[-.66,.12,.9,.33],[-.8,.13,.95,.345],[-1.05,.17,.93,.355],[-1.28,.24,.83,.315],[-1.45,.33,.72,.22],[-1.55,.42,.6,.09]];
const X0=-1.6,X1=1.4,Y0=.05,Y1=1.05;
function bodyGeo(){
  const N=26,pos=[],uv=[],idx=[];
  // each side owns half of the paint sheet, so numbers read the right way round on both
  const ring=(s,side)=>{ const [x,b,t,w]=s, cy=(b+t)/2, h=(t-b)/2; for(let i=0;i<=N/2;i++){ const a=-Math.PI/2+Math.PI*i/(N/2), c=Math.cos(a), q=Math.sin(a), e=.62; const z=side*w*Math.pow(Math.abs(c),e), y=cy+h*Math.sign(q)*Math.pow(Math.abs(q),e); pos.push(x,y,z); let u=(x-X0)/(X1-X0); if(side<0) u=1-u; const v=(y-Y0)/(Y1-Y0); uv.push(u,side>0?.5+v*.5:v*.5); } };
  for(const side of [1,-1]){ const base=pos.length/3; SEC.forEach(s=>ring(s,side)); const m=N/2+1; for(let i=0;i<SEC.length-1;i++) for(let j=0;j<m-1;j++){ const a=base+i*m+j,b=a+1,c=a+m,d=c+1; side>0?idx.push(a,b,c,b,d,c):idx.push(a,c,b,b,c,d); } }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); g.setIndex(idx); g.computeVertexNormals();
  // smooth the seam along the spine
  const n=g.attributes.normal; for(let i=0;i<n.count;i++){ const z=pos[i*3+2]; if(Math.abs(z)<1e-3){ const k=Math.hypot(n.getX(i),n.getY(i))||1; n.setXYZ(i,n.getX(i)/k,n.getY(i)/k,0); } }
  return g;
}
function paint(l){ // l: {base,trim,accent,num,name,style}
  const W=1024,H=640,c=document.createElement('canvas'); c.width=W;c.height=H; const g=c.getContext('2d');
  for(const side of [0,1]){ const oy=side*H/2,h=H/2; g.save(); g.beginPath(); g.rect(0,oy,W,h); g.clip(); g.translate(0,oy); if(side){ g.translate(W,0); g.scale(-1,1); }
    const X=x=>(x-X0)/(X1-X0)*W, Y=y=>h-(y-Y0)/(Y1-Y0)*h, poly=(p,f)=>{ g.fillStyle=f; g.beginPath(); p.forEach((q,i)=>g[i?'lineTo':'moveTo'](X(q[0]),Y(q[1]))); g.fill(); };
    g.fillStyle=l.base; g.fillRect(0,0,W,h);
    if(l.style===0){ poly([[1.5,.5],[.5,.45],[-.6,.3],[-1.7,.12],[-1.7,0],[1.5,0]],l.trim); poly([[1.5,.56],[.5,.51],[-.6,.36],[-1.7,.18],[-1.7,.12],[-.6,.3],[.5,.45],[1.5,.5]],l.accent); }
    else if(l.style===1){ poly([[1.5,1.1],[.92,1.1],[.7,0],[1.5,0]],l.trim); poly([[.92,1.1],[.84,1.1],[.62,0],[.7,0]],l.accent); poly([[-1.7,.34],[.76,.34],[.72,.26],[-1.7,.26]],l.accent); }
    else if(l.style===2){ g.fillStyle=l.trim; g.beginPath(); g.moveTo(X(1.5),Y(.82)); g.bezierCurveTo(X(.7),Y(.8),X(.6),Y(.5),X(0),Y(.44)); g.bezierCurveTo(X(.3),Y(.36),X(.5),Y(.32),X(-.3),Y(.22)); g.bezierCurveTo(X(.5),Y(.2),X(.9),Y(.14),X(1.5),Y(.1)); g.fill(); poly([[-1.7,.2],[-.4,.14],[1.5,.1],[1.5,0],[-1.7,0]],l.accent); }
    else { poly([[-1.7,.62],[1.5,.6],[1.5,.44],[-1.7,.38]],l.trim); poly([[-1.7,.36],[1.5,.42],[1.5,.38],[-1.7,.31]],l.accent); }
    const text=(s,x,y,size,font,col,line)=>{ g.save(); g.translate(X(x),Y(y)); g.scale(side?-1:1,1); g.scale(W/(X1-X0)/(h/(Y1-Y0)),1); g.font=`${size*h}px ${font}`; g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round'; if(line){ g.lineWidth=size*h*.2; g.strokeStyle=line; g.strokeText(s,0,0); } g.fillStyle=col; g.fillText(s,0,0); g.restore(); };
    text(l.num,-1.02,.58,.5,'"Bowlby One",Impact,sans-serif',l.numC||'#fff',l.numL||'#111'); text(l.num,.98,.46,.24,'"Bowlby One",Impact,sans-serif',l.numC||'#fff',l.numL||'#111');
    text((l.spon||'').toUpperCase(),.32,.63,.13,'"Barlow Semi Condensed",sans-serif',l.numC||'#fff'); if(l.name) text(l.name,-.3,.5,.075,'"Barlow Semi Condensed",sans-serif',l.numC||'#fff');
    g.restore(); }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8; return t;
}
const tireCache={};
function tire(r,w,rim){ const k=r+'|'+w+rim; if(tireCache[k]) return tireCache[k]; const b=new Bag(), pr=[[r*.56,-w/2],[r*.84,-w/2*1.04],[r*.965,-w/2*.93],[r,-w/2*.74],[r,w/2*.74],[r*.965,w/2*.93],[r*.84,w/2*1.04],[r*.56,w/2]].map(p=>new THREE.Vector2(...p));
  const ax=new THREE.Matrix4().makeRotationX(Math.PI/2); b.add(new THREE.LatheGeometry(pr,28),'#1b1a1c',ax);
  for(const s of [1,-1]){ b.add(new THREE.RingGeometry(r*.88,r*.92,28),'#d9cfae',new THREE.Matrix4().compose(new V3(0,0,s*w/2*1.045),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,s>0?0:Math.PI,0)),new V3(1,1,1)));
    b.add(new THREE.CylinderGeometry(r*.57,r*.2,w*.3,20,1,true),rim,new THREE.Matrix4().compose(new V3(0,0,s*w*.36),new THREE.Quaternion().setFromEuler(new THREE.Euler(s*Math.PI/2,0,0)),new V3(1,1,1)));
    b.add(new THREE.CylinderGeometry(r*.2,r*.2,w*.12,12),'#c9ccd2',new THREE.Matrix4().compose(new V3(0,0,s*w*.24),new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI/2,0,0)),new V3(1,1,1)));
    b.add(new THREE.TorusGeometry(r*.57,r*.035,6,24),'#d6d9de',new THREE.Matrix4().makeTranslation(0,0,s*w*.5));
    for(let i=0;i<6;i++){ const a=i*Math.PI/3; b.ball([Math.cos(a)*r*.38,Math.sin(a)*r*.38,s*w*.35],r*.045,'#2a2b30',1,1,1,6); } }
  return tireCache[k]=b.geo(); }
let shared;
function common(){ if(shared) return shared;
  const chrome=new THREE.MeshStandardMaterial({color:0xe6e9ee,metalness:1,roughness:.2,vertexColors:true}), matte=new THREE.MeshStandardMaterial({metalness:.1,roughness:.62,vertexColors:true}), wheel=new THREE.MeshStandardMaterial({metalness:.25,roughness:.6,vertexColors:true,side:THREE.DoubleSide});
  const ch=new Bag(), W='#ffffff';
  ch.tube([1.02,.27,-.6],[1.02,.27,.6],.024,W); ch.tube([-.82,.33,-.62],[-.82,.33,.7],.032,W); ch.ball([-.82,.33,.02],.13,'#c4c7ce',1.1,1,.9);
  for(const z of [-1,1]){ ch.tube([1.02,.33,z*.5],[.12,.4,z*.36],.013,W); ch.tube([1.02,.22,z*.5],[.12,.24,z*.36],.013,W); ch.tube([-.82,.42,z*.5],[-.05,.42,z*.38],.013,W); ch.tube([-.82,.24,z*.5],[-.05,.22,z*.38],.013,W); ch.tube([1.0,.29,z*.42],[.84,.7,z*.27],.02,W); ch.tube([-.86,.34,z*.44],[-.94,.86,z*.36],.022,W);
    ch.path([[.52,.26,z*.31],[.5,.3,z*.66],[-.3,.3,z*.68],[-.36,.26,z*.36]],.017,W); }
  ch.path([[1.12,.2,-.2],[1.47,.24,-.2],[1.5,.46,-.12],[1.5,.46,.12],[1.47,.24,.2],[1.12,.2,.2]],.016,W); ch.path([[-1.2,.24,-.3],[-1.62,.3,-.34],[-1.66,.52,-.2],[-1.66,.52,.2],[-1.62,.3,.34],[-1.2,.24,.3]],.017,W);
  for(let i=0;i<4;i++){ ch.add(new THREE.CylinderGeometry(.04,.026,.13,10,1,true),W,new THREE.Matrix4().makeTranslation(.86-i*.14,.86,.12)); ch.path([[.86-i*.14,.55,-.27],[.84-i*.14,.5,-.42],[.7-i*.14,.42,-.45]],.024,'#d7b98f'); }
  ch.path([[.74,.42,-.45],[.1,.4,-.46],[-.42,.34,-.5],[-.6,.35,-.56]],.045,'#dcd3c6');
  const seat=(b)=>{ b.box([-.34,.5,0],[.5,.5,.5],'#17171a'); };
  const mt=(o)=>{ const b=new Bag(); seat(b); const cg=o.cage;
    for(const z of [-1,1]){ b.path([[.02,.8,z*.31],[-.06,1.2,z*.25],[-.62,1.33,z*.25],[-.66,.66,z*.32]],.017,cg); b.tube([-.62,1.3,z*.25],[-1.14,.88,z*.24],.015,cg); b.tube([-.04,1.02,z*.27],[-.64,.98,z*.29],.016,cg); }
    b.tube([-.06,1.2,-.25],[-.06,1.2,.25],.017,cg); b.tube([-.62,1.33,-.25],[-.62,1.33,.25],.017,cg); b.tube([-.34,1.265,-.25],[-.34,1.265,.25],.016,cg); b.tube([-.62,1.3,-.25],[-.65,.92,.28],.014,cg);
    b.add(new THREE.CylinderGeometry(.33,.33,.1,14,1,true,Math.PI*.18,Math.PI*.64),'#2b2b30',new THREE.Matrix4().makeTranslation(-.24,.9,0));
    b.box([1.335,.42,0],[.02,.2,.2],'#0c0c0e');
    // driver
    b.ball([-.42,.74,0],.2,o.suit,.9,1.15,1.2,12); for(const z of [-1,1]) b.path([[-.4,.86,z*.2],[-.24,.74,z*.27],[-.06,.84,z*.11]],.05,o.suit);
    b.add(new THREE.TorusGeometry(.13,.016,6,18),'#0f0f11',new THREE.Matrix4().compose(new V3(-.04,.85,0),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,Math.PI/2,0)),new V3(1,1,1)));
    const h=o.split?new Bag():b; h.ball([-.4,1.03,0],.14,o.helmet,1.08,1.05,.95,18); h.ball([-.365,1.035,0],.128,'#121318',1.07,.42,.98,16); h.ball([-.41,1.065,0],.139,o.stripe,1.07,1.08,.3,14); h.box([-.33,.95,0],[.15,.08,.17],o.helmet); if(o.net!==false){ }
    return [b,h]; };
  return shared={chrome,matte,wheel,ch:ch.geo(),mt,body:bodyGeo()}; }
function build(l,split){ const S=common(), root=new THREE.Group(), body=new THREE.Group(); root.add(body);
  const pm=new THREE.MeshStandardMaterial({map:paint(l),metalness:.18,roughness:.24,envMapIntensity:1.15});
  const add=(g,m,p=body)=>{ const o=new THREE.Mesh(g,m); o.castShadow=true; o.receiveShadow=p===body&&m===pm; p.add(o); return o; };
  const bm=add(S.body,pm); add(S.ch,S.chrome); const [b,h]=S.mt({cage:l.cage||l.trim,suit:l.suit||l.base,helmet:l.helmet||l.accent,stripe:l.base,split}); add(b.geo(),S.matte); let head=null; if(split) head=add(h.geo(),S.matte);
  const wh=[]; const rim=l.rim||'#c9ccd2'; for(const [x,z,r,w,f] of [[1.02,-.68,.265,.2,1],[1.02,.7,.27,.22,1],[-.82,-.66,.315,.28,0],[-.82,.8,.345,.36,0]]){ const s=new THREE.Group(); s.position.set(x,r,z); const m=add(tire(r,w,rim),S.wheel,s); root.add(s); wh.push({s,m,r,f}); }
  return {root,body,wh,head,pm,l,roll:0,pitch:0,spin:0,
    repaint(n){ Object.assign(l,n); pm.map.dispose(); pm.map=paint(l); pm.needsUpdate=true; },
    dispose(){ root.removeFromParent(); pm.map.dispose(); pm.dispose(); } }; }
const SPON=['Ortega Speed Shop','Bell & Tully Tires','Kettle Creek Oil','Vance Machine','Big Lou\'s Diner','Palmdale Plating','Hoosick Hardware','Sunbeam Citrus','Dunn Bros Hauling','Lucky 7 Lanes','Mesa Magneto','Grandstand Chili','Wren Plumbing'];
const COL=[['#d21f26','#fff4dc','#f7b51c'],['#f4f0e6','#1c54c4','#e2322a'],['#111214','#f0b41e','#f4f0e6'],['#1a7f5a','#fff4dc','#f0b41e'],['#f36b16','#101114','#fff4dc'],['#4a2a86','#f7c62b','#ffffff'],['#f7c62b','#c4161c','#101114'],['#0b8fb0','#fff4dc','#f0512a'],['#8f1a2f','#e9dcc0','#e9dcc0'],['#f2f2ee','#101114','#35b06a'],['#e64a86','#23233a','#fff4dc'],['#2257b8','#f36b16','#ffffff'],['#23233a','#58c7c1','#fff4dc']];
const lum=c=>{const k=new THREE.Color(c);return k.r*.3+k.g*.6+k.b*.1};
const livery=i=>{ const c=COL[i%13]; const light=lum(c[0])>.4; return {base:c[0],trim:c[1],accent:c[2],style:i%4,num:SIM.NUMS[i],spon:SPON[i%13],name:SIM.NAMES[i],numC:light?'#141416':'#ffffff',numL:light?'#ffffff':'#141416',helmet:c[1],cage:lum(c[1])>.7?c[0]:c[1],rim:['#c9ccd2','#d8b24a','#2c2d31','#c9ccd2'][i%4]}; };
return {build,Bag,livery,lum};
})();
