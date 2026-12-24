/* ---------- the line: a path integrated from bends and slopes ---------- */
const N=860,EXIT=650,END=742;
const BENDS=[[74,112,-.9],[168,205,.6],[239,277,.95],[345,385,-.5],[425,465,-.6],[497,537,.45],[575,610,.3],[672,730,-.35]];
const SLOPE=[[0,-.04],[52,0],[82,0],[108,-.55],[130,-.12],[142,0],[158,0],[186,-.42],[212,-.1],[226,0],[246,0],[270,-.5],[296,-.06],[312,.05],[338,0],[362,-.46],[390,-.05],[402,0],[424,.05],[452,-.45],[476,0],[500,0],[530,-.4],[552,0],[572,0],[604,.26],[636,.12],[652,.04],[690,-.16],[725,0]];
const px=[],yw=[],pt=[];{let p=V(0,0,0),y=0;for(let i=0;i<=N;i++){px.push(p.clone());for(const[a,b,t]of BENDS)if(i>=a&&i<b)y+=t/(b-a)*(1-cos(2*PI*(i-a+.5)/(b-a)));const f=kv(SLOPE,i);yw.push(y);pt.push(f);p.add(V(sin(y)*cos(f),sin(f),-cos(y)*cos(f)))}}
const smp=(a,s)=>{s=cl(s,0,N-1.01);const i=Math.floor(s);return lerp(a[i],a[i+1],s-i)};
const frm={R:V(),U:V(),T:V(),P:V()},M4=new THREE.Matrix4();
function frame3(s){const c=cl(s,0,N-1.01),i=Math.floor(c),y=smp(yw,s),f=smp(pt,s);frm.P.lerpVectors(px[i],px[i+1],c-i);frm.T.set(sin(y)*cos(f),sin(f),-cos(y)*cos(f));frm.R.set(cos(y),0,sin(y));frm.U.crossVectors(frm.R,frm.T);return frm}
const at3=(s,x,y,o=V())=>{const f=frame3(s);return o.copy(f.P).addScaledVector(f.R,x).addScaledVector(f.U,y)};
function place(o,s,x=0,y=0){at3(s,x,y,o.position);M4.makeBasis(frm.R,frm.U,frm.T.clone().negate());o.quaternion.setFromRotationMatrix(M4);return o}
const FORK=[70,235],GAP=320;
const wide=s=>4.6+7.5*(win(s,66,92,9)+win(s,231,257,9))+13*win(s,302,350,12)+4*win(s,474,504,10)+2.5*win(s,392,416,10);
const high=s=>6.9+3*(win(s,66,92,9)+win(s,231,257,9))+9*win(s,302,350,12)+3.5*win(s,470,506,10)+3*win(s,388,418,10)+2.5*win(s,545,580,8);
const low=s=>-.35-10*win(s,GAP-2.5,GAP+11.5,1.2);
const gapAt=s=>(s>GAP-1.5&&s<GAP+10)||(s>EXIT-.5&&s<EXIT+21);
const ZONE=[[0,'#8a5440'],[125,'#6d4a7a'],[205,'#2f7482'],[290,'#8a3a3a'],[355,'#7a3a48'],[395,'#566b66'],[455,'#5d3a63'],[560,'#7c3346'],[620,'#3a6678'],[700,'#2f6a72']];
const FOGC=[[0,'#5a2f22'],[125,'#33203f'],[205,'#0f3f4c'],[290,'#6a1f18'],[352,'#4a1a20'],[395,'#23362f'],[455,'#2a1838'],[545,'#4a1420'],[612,'#174456'],[660,'#1c4f60']];
const LITE=[[0,'#ffa552'],[125,'#d58cff'],[205,'#5fe3ec'],[290,'#ff7a35'],[352,'#ff7a45'],[395,'#b9f07a'],[455,'#c98cff'],[545,'#ff5a35'],[612,'#8fd8ff'],[660,'#fdf0c8']];
const kc=(k,s,o=new THREE.Color())=>{const[a,b,t]=keyed(k,s);return o.copy(cA.set(a[1])).lerp(cB.set(b[1]),t)};

const mineW=new THREE.Group();scene.add(mineW);
/* ---------- the mine ---------- */
const mine=new THREE.Group();mineW.add(mine);
{const J=22,ring=s=>{const w=wide(s),h=high(s),b=low(s),o=[];for(let j=0;j<J;j++){let x,y;const q=hash(Math.round(s*2)*31+j*7)-.5;if(j<15){const a=PI*j/14;x=cos(a)*w*(1+q*.2);y=max(b,b*(b<-2?abs(cos(a))**3:1)+sin(a)*(h-(b<-2?0:b))*(1+q*.22))}else{const u=(j-14)/8;x=lerp(-w,w,u);y=b+q*.22}if(j===0||j===14)y=b;o.push(at3(s,x,y))}return o};
 const mat=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp,side:THREE.DoubleSide});const ST=1.7;let prev=ring(-0+0);
 for(let a=0;a<EXIT;a+=ST*28){const p=[],c=[];for(let k=0;k<28;k++){const s=a+k*ST;if(s>=EXIT)break;const nx=ring(min(EXIT,s+ST)),base=kc(ZONE,s);for(let j=0;j<J;j++){const q=(j+1)%J;for(const t of[[prev[j],nx[j],prev[q]],[prev[q],nx[j],nx[q]]]){for(const v of t)p.push(v.x,v.y,v.z);const l=.72+hash(s*3+j*1.7+p.length)*.5;for(let i=0;i<3;i++)c.push(base.r*l,base.g*l,base.b*l)}}prev=nx}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.computeVertexNormals();mine.add(new THREE.Mesh(g,mat))}}
const branch=(b,d)=>s=>d*9.5*ez((s-b)/24)**1.15;
function rail(a,b,off=()=>0){for(const k of[-.82,.82]){let r=[];const flush=()=>{if(r.length>1)mesh(skin(r),toon('#c9dcdc'),mine,0,0,0,.05);r=[]};for(let s=a;s<=b;s+=1){if(gapAt(s)){flush();continue}const x=k+off(s);r.push([[-.09,.0],[.09,0],[.09,.2],[-.09,.2]].map(q=>at3(s,x+q[0],q[1])));if(r.length>40){const l=r[r.length-1];flush();r=[l]}}flush()}}
rail(0,N-70);rail(70,92,branch(70,1));rail(235,257,branch(235,-1));
{const T=[];for(let s=0;s<N-70;s+=1.35)if(!gapAt(s))T.push({s,y:-.1,r:[0,rnd(-.06,.06),0],c:['#8f5a38','#7c4c30','#a3693f'][Math.floor(rnd(3))]});for(const[b,d]of[[70,1],[235,-1]])for(let s=b+4;s<b+22;s+=1.35)T.push({s,x:branch(b,d)(s),y:-.1,c:'#7c4c30'});inst(box(2.7,.2,.5),toon('#ffffff'),T,.05);
 /* pit props and lanterns */const A=[],B=[],L=[],G=[];for(let s=6;s<EXIT;s+=13){if(wide(s)>6||[150,405,490,565,650].some(h=>s>h-25&&s<h+9))continue;for(const k of[-1,1])A.push({s,x:k*3.9,y:2.6,r:[0,0,k*.06]});B.push({s,y:5.8,r:[0,0,rnd(-.04,.04)]});L.push({s:s+.4,x:rnd()<.5?-2.8:2.8,y:4.9});}
 inst(box(.5,6.3,.5),toon('#8a5638'),A,.06);inst(box(8.6,.55,.6),toon('#9c6440'),B,.06);inst(sph(.24,1,1.3,1,10),lit('#ffe6a0'),L,.05);
 for(const l of L)G.push([at3(l.s,l.x,l.y),'#ff9a3c']);
 /* crystals, stalactites, rubble */const C=[],S=[],Q=[];for(let i=0;i<230;i++){const s=rnd(4,EXIT-6),k=rnd()<.5?-1:1,w=wide(s),z=kc(LITE,s),near=s>195&&s<290?1:s>450&&s<545?.8:.35;if(rnd()>near||w>13)continue;const y=rnd(.2,3),n=3+Math.floor(rnd(3));for(let j=0;j<n;j++)C.push({s:s+rnd(-.7,.7),x:k*(w*.9-rnd(.4)),y:y+rnd(-.5,.5),r:[rnd(-.6,.6),rnd(3),k*rnd(.5,1.3)],k:[rnd(.16,.34),rnd(.7,1.8),rnd(.16,.34)],c:'#'+z.clone().offsetHSL(rnd(-.04,.04),0,rnd(-.08,.1)).getHexString()});G.push([at3(s,k*w*.8,y),'#'+z.getHexString()])}
 for(let i=0;i<330;i++){const s=rnd(2,EXIT-4),w=wide(s),h=high(s),x=rnd(-.75,.75)*w;S.push({s,x,y:h*Math.sqrt(1-(x/w)**2)-.6,r:[PI,0,0],k:[rnd(.3,.8),rnd(.4,1.25)*(w>10?1.8:1),rnd(.3,.8)],c:'#'+kc(ZONE,s).multiplyScalar(rnd(.7,1.1)).getHexString()});if(low(s)>-1)Q.push({s,x:(rnd()<.5?-1:1)*rnd(2.6,w*.85),y:-.2,r:[rnd(3),rnd(3),rnd(3)],k:[rnd(.25,.8),rnd(.2,.6),rnd(.25,.8)],c:'#'+kc(ZONE,s).multiplyScalar(rnd(.8,1.35)).getHexString()})}
 const oc=new THREE.OctahedronGeometry(1,0);inst(oc,lit('#ffffff'),C);inst(cone(.8,2.2,6),toon('#ffffff'),S,.05);inst(new THREE.IcosahedronGeometry(1,0),toon('#ffffff'),Q,.05);
 const gp=new THREE.BufferGeometry();gp.setAttribute('position',new THREE.Float32BufferAttribute(G.flatMap(g=>g[0].toArray()),3));gp.setAttribute('color',new THREE.Float32BufferAttribute(G.flatMap(g=>new THREE.Color(g[1]).toArray()),3));const pm=new THREE.PointsMaterial({size:6.5,map:dot,vertexColors:true,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:.6});const po=new THREE.Points(gp,pm);po.frustumCulled=false;mine.add(po)}
/* lava cavern */
const lavaU={t:{value:0}};const lavaM=new THREE.ShaderMaterial({uniforms:lavaU,side:THREE.DoubleSide,vertexShader:'varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:`uniform float t;varying vec3 p;float n(vec2 q){return sin(q.x)*sin(q.y);}void main(){vec2 q=p.xz*.55+vec2(0.,p.y*.5+t*.9*step(.5,abs(p.y-floor(p.y))*0.+.0));float a=n(q+vec2(t*.5,0.)+n(q*1.7-t*.4)*1.4)+.5*n(q*2.3+t*.6);vec3 c=mix(vec3(.72,.1,.05),vec3(1.,.36,.08),smoothstep(-.3,.15,a));c=mix(c,vec3(1.,.72,.25),step(.42,a));c=mix(c,vec3(1.,.95,.7),step(.85,a));gl_FragColor=vec4(c,1.);}`});
{const o=place(new THREE.Mesh(new THREE.PlaneGeometry(46,26),lavaM),GAP+4.5,0,-5.4);o.rotateX(-PI/2);mine.add(o);for(const[s,x]of[[GAP-1,-14.5],[GAP+9,14.5],[GAP+14,-15.5]]){const f=place(new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.7,26,10),lavaM),s,x,3);mine.add(f);halo('#ff7a35',9,mine,...at3(s,x*.9,1).toArray(),0).material.opacity=.5}
 for(const s of[GAP+1,GAP+8])halo('#ff6a2a',15,mine,...at3(s,0,-4).toArray()).material.opacity=.45;
 for(const[s,d]of[[GAP-1.4,1],[GAP+10,-1]])for(const k of[-.82,.82]){const q=place(mesh(box(.18,.2,2),toon('#c9dcdc'),null,0,0,0,.05),s,k,.35);q.rotateX(d*.75);q.rotateY(k*.4);mine.add(q)}}
/* spider webs */
{const p=[];for(const[s,x,y,r,t]of[[392,-3.6,3.6,3,.7],[399,3.8,3.4,3.2,-.7],[411,-4,3,3,.5],[415,3.4,4.2,2.8,-.5],[405,0,7.4,3.4,0]]){const c=place(new THREE.Object3D(),s,x,y);c.rotateY(t);if(!t)c.rotateX(PI/2);c.updateMatrix();const q=(a,k)=>V(cos(a)*r*k,sin(a)*r*k,0).applyMatrix4(c.matrix);for(let i=0;i<9;i++){const a=i/9*2*PI,b=(i+1)/9*2*PI;p.push(q(0,0),q(a,1));for(const k of[.25,.45,.65,.88])p.push(q(a,k),q((a+b)/2,k*.88),q((a+b)/2,k*.88),q(b,k))}}const g=new THREE.BufferGeometry().setFromPoints(p);mine.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#e6f2e0',transparent:true,opacity:.7})))}

/* ---------- outside: night, moon, castle ---------- */
const out=new THREE.Group();mineW.add(out);
{const O=at3(700,0,0).clone(),yaw=smp(yw,700);const c=document.createElement('canvas');c.width=8;c.height=256;const q=c.getContext('2d'),g=q.createLinearGradient(0,0,0,256);[[0,'#071a2c'],[.3,'#12445a'],[.44,'#3d7f82'],[.52,'#e6a06a'],[.58,'#1c4f60'],[1,'#0c2b38']].forEach(e=>g.addColorStop(...e));q.fillStyle=g;q.fillRect(0,0,8,256);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;const d=new THREE.Mesh(new THREE.SphereGeometry(520,24,20),new THREE.MeshBasicMaterial({map:tx,side:THREE.BackSide,fog:false}));d.position.copy(O);out.add(d);
 const st=[];for(let i=0;i<420;i++){const a=rnd(2*PI),e=rnd(.12,1.4);st.push(O.x+cos(a)*cos(e)*480,O.y+sin(e)*480,O.z+sin(a)*cos(e)*480)}const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(st,3));out.add(new THREE.Points(sg,new THREE.PointsMaterial({color:'#fdf0c8',size:2.6,sizeAttenuation:false,fog:false,map:dot,transparent:true,depthWrite:false})));
 const at=(f,r,y)=>V(O.x+sin(yaw+f)*r,O.y+y,O.z-cos(yaw+f)*r);for(let i=0;i<34;i++){const f=i/34*2*PI+rnd(.1),r=rnd(190,300),h=rnd(50,130);if(cos(f)<.12)continue;const m=mesh(cone(h*.95,h,7),toon(i%2?'#2f6a78':'#275a69'),out,0,0,0,.6);m.position.copy(at(f,r,h/2-32));m.rotation.y=rnd(3)}
 const gr=new THREE.PlaneGeometry(520,520,52,52);const P=gr.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i);P.setZ(i,sin(x*.05)*3+cos(y*.045)*3+hash(i)*1.4)}gr.computeVertexNormals();{const e=at3(EXIT+3,0,0).clone(),t=frame3(EXIT).T.clone(),ix=gr.index.array,o=[],v=V();for(let i=0;i<ix.length;i+=3){let ok=true;for(let j=0;j<3;j++){const k=ix[i+j];v.set(P.getX(k),0,-P.getY(k)).add(O).sub(e);if(v.dot(t)<0)ok=false}if(ok)o.push(ix[i],ix[i+1],ix[i+2])}gr.setIndex(o)}const gd=new THREE.Mesh(gr,toon('#2c665c'));gd.rotation.x=-PI/2;gd.position.copy(O).y-=17;out.add(gd);
 for(let i=0;i<150;i++){const f=rnd(-1.5,1.5),r=rnd(24,150),h=rnd(4,10);if(cos(f)*r<-30)continue;const t=mesh(cone(h*.32,h,7),toon(i%2?'#1c5049':'#286355'),out,0,0,0,.09);t.position.copy(at(f,r,h/2-14))}
 const cs=new THREE.Group();cs.position.copy(at(.42,125,-14));out.add(cs);for(const[x,z,r,h]of[[0,0,7,46],[-13,3,5,32],[13,2,5.5,36],[-24,-3,4,22],[25,-2,4,24]]){mesh(cyl(r*.9,r,h,14),toon('#3f7486'),cs,x,h/2,z,.25);mesh(cyl(r*1.2,r*1.05,3,14),toon('#33606f'),cs,x,h,z,.25);mesh(cone(r*1.35,r*2.4,14),toon('#a8453d'),cs,x,h+1.5+r*1.2,z,.25);for(let i=0;i<5;i++){const a=rnd(2*PI);mesh(box(.9,2,.5),lit('#ffd98a',{fog:false}),cs,x+sin(a)*r,h*rnd(.3,.85),z+cos(a)*r,0).rotation.y=a}}mesh(box(50,14,7),toon('#33606f'),cs,0,7,0,.25);
 const rk=[];for(let i=0;i<70;i++){const a=rnd(-.15,PI+.15),r=rnd(7.2,20);rk.push({s:EXIT-rnd(.5,5),x:cos(a)*r,y:sin(a)*r-1,r:[rnd(3),rnd(3),rnd(3)],k:[rnd(2,4),rnd(2,4),rnd(2,3)],c:['#4d7f8a','#3f6d7a','#5b919a'][i%3]})}for(let i=0;i<26;i++)rk.push({s:EXIT-rnd(1,5),x:rnd(-20,20),y:-rnd(4,15),r:[rnd(3),rnd(3),0],k:[4,4,3],c:'#3f6d7a'});inst(new THREE.IcosahedronGeometry(1,0),toon('#ffffff'),rk,.06);
 const po=[];for(let s=EXIT+22;s<N-72;s+=6)for(const k of[-1.1,1.1])po.push({s,x:k,y:-9,r:[0,0,k*.05]});inst(box(.4,18,.4),toon('#8a5638'),po,.07)}
function makeMoon(){const moonG=new THREE.Group();mesh(sph(7,1,1,1,28),lit('#fdecb8',{fog:false}),moonG,0,0,0,.25);for(const[a,b,r]of[[.5,.3,1.5],[-.5,.6,1],[.1,-.5,1.8],[-.7,-.2,1.2],[.8,-.3,.9]]){const v=V(a,b,Math.sqrt(max(0,1-a*a-b*b))).multiplyScalar(6.75);mesh(sph(r,1,1,.35,12),lit('#e0c581',{fog:false}),moonG,v.x,v.y,v.z,0).lookAt(v.clone().multiplyScalar(2))}halo('#ffe9b0',24,moonG,0,0,0,.65);return moonG}
/* ---------- the cart ---------- */
const cart=new THREE.Group(),tub=new THREE.Group();mineW.add(cart);cart.add(tub);const wheels=[];
{const wd=[toon('#a5683d'),toon('#8d5633'),toon('#b57748')],me=toon('#8fadb6');for(let i=0;i<4;i++){const y=.62+i*.3,w=.86+i*.09;for(const k of[-1,1]){mesh(box(.12,.29,2.3+i*.12),wd[(i+(k>0))%3],tub,k*w,y,0,.03);mesh(box(w*2,.29,.12),wd[(i+1)%3],tub,0,y,k*(1.1+i*.06),.03)}}mesh(box(1.7,.12,2.2),wd[1],tub,0,.45,0);
 for(const k of[-1,1]){mesh(box(.2,.13,2.8),toon('#c8dbdd'),tub,k*1.16,1.72,0);mesh(box(2.5,.13,.2),toon('#c8dbdd'),tub,0,1.72,k*1.33);for(const z of[-1,1]){const b=mesh(box(.16,1.3,.16),me,tub,k*1.05,1.08,z*1.2);b.rotation.set(z*.05,0,-k*.27);const w=mesh(cyl(.4,.4,.16,16).rotateZ(PI/2),me,cart,k*.82,.55,z*.78);mesh(box(.18,.62,.1),toon('#5c7a86'),w,0,0,0,0);mesh(box(.18,.1,.62),toon('#5c7a86'),w,0,0,0,0);wheels.push(w)}}
 mesh(cyl(.34,.34,.06,20).rotateX(PI/2),toon('#c8a15a'),tub,0,1.12,1.3);mesh(sph(.2,1,1,.3,14),lit('#fdf0c8'),tub,0,1.12,1.34,0);
 mesh(cyl(.05,.05,.9,8),me,tub,-.98,2.0,-1.35);const l=mesh(sph(.2,1,1.25,1,12),lit('#ffe9a0'),tub,-.98,2.5,-1.35);mesh(cone(.24,.2,8),me,tub,-.98,2.8,-1.35);halo('#ffb050',2.6,tub,-.98,2.5,-1.35,.65);}

/* ---------- things that want him dead ---------- */
const deform=(g,k,s=1)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const n=Math.round(p.getX(i)*50)*7+Math.round(p.getY(i)*50)*13+Math.round(p.getZ(i)*50)*29+s;const m=1+(hash(n)-.5)*k;p.setXYZ(i,p.getX(i)*m,p.getY(i)*m,p.getZ(i)*m)}g.computeVertexNormals();return g};
function troll(){const g=new THREE.Group(),rk=toon('#8a6a78'),r2=toon('#74586a');mesh(deform(new THREE.IcosahedronGeometry(2.5,2).scale(1,.95,.85),.16),rk,g,0,2.2,0,.08);const br=mesh(deform(box(3.2,.6,1,),.1),r2,g,0,3.35,1.55,.06);br.rotation.x=.3;for(const k of[-1,1]){mesh(sph(.42),lit('#ffd23f'),g,k*.75,2.8,1.95,.06);mesh(sph(.16),lit('#140d18'),g,k*.68,2.75,2.33,0);halo('#ff9a30',1.5,g,k*.75,2.8,2.2,.5)}
 const mo=mesh(sph(1,1.25,.75,.5),toon('#3a1420'),g,0,1.45,1.85,.06);for(const k of[-1,-.35,.35,1])mesh(cone(.2,.55,5),toon('#fff6da'),g,k*.85,k%1?1.0:1.05,2.3,.03);g.userData.arms=[-1,1].map(k=>{const a=new THREE.Group();a.position.set(k*2.2,2.6,.3);g.add(a);mesh(deform(new THREE.IcosahedronGeometry(.75,1),.2),r2,a,k*.5,.4,.3,.06);mesh(deform(new THREE.IcosahedronGeometry(1.05,1),.2,3),rk,a,k*.9,1.6,.7,.07);return a});g.userData.mouth=mo;return g}
function sign(good){const g=new THREE.Group();mesh(box(.25,3.4,.25),toon('#8a5638'),g,0,1.7,0,.05);const s=new THREE.Shape();[[-1.1,-.4],[.5,-.4],[.5,-.8],[1.4,0],[.5,.8],[.5,.4],[-1.1,.4]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));const a=mesh(new THREE.ExtrudeGeometry(s,{depth:.15,bevelEnabled:false}),lit('#dffcff'),g,0,3.2,.1,.06);if(good<0)a.rotation.z=PI;halo('#5fe3ec',3.4,g,0,3.2,.5,.8);return g}
const hz=[];const hazard=(s,build)=>{const g=new THREE.Group();mineW.add(g);place(g,s);hz.push(Object.assign({s,g},build(g)))};
for(const[b,d]of[[70,1],[235,-1]])hazard(b,g=>{const t=troll();place(t,b+23.5,branch(b,d)(b+24),-.2);t.rotateY(-d*.35);const w=place(sign(-d),b+7,-d*3.6,0);mineW.remove(g);const G=new THREE.Group();mineW.add(G);G.add(t,w);return{g:G,up(rel){const m=1+.25*sin(T*9);t.userData.mouth.scale.set(1,m,1);t.userData.arms.forEach((a,i)=>{a.rotation.z=(i?-1:1)*(.15+.3*sin(T*5+i));a.rotation.x=.3*sin(T*4+i*2)});t.position.y+=0}}});
hazard(150,g=>{const l=mesh(cyl(.55,.62,9.4,12).rotateZ(PI/2),toon('#a5683d'),g,0,3.05,0,.07);for(const x of[-3,-1,1,3])mesh(cyl(.66,.66,.35,12).rotateZ(PI/2),toon('#c8a15a'),g,x,3.05,0,.04);for(let i=0;i<11;i++)mesh(cone(.24,.85,6).rotateX(PI),toon('#d9e6e4'),g,-3.5+i*.7,2.2,0,.04);halo('#ff4a35',5,g,0,2.6,.6,.35);return{up(){}}});
hazard(GAP,g=>{const h=halo('#ff7a2a',9,g,0,-1,-4.5,.6);return{up(rel,st,dt){h.material.opacity=.5+.15*sin(T*6);if(dt>0&&rel>-62)for(let i=0;i<2;i++){const k=Math.floor(T*1.6)%3-1;at3(GAP+rnd2(1,9),k*5+rnd2(-.7,.7),-5,vC);spark(vC,V(rnd2(-1.5,1.5),rnd2(13,19),rnd2(-1.5,1.5)),i?'#ff8a30':'#ffc050',rnd2(.7,1.7),rnd2(.9,1.4),15)}}}});
const spider=new THREE.Group();const spL=[];
hazard(405,g=>{g.add(spider);const pu=toon('#7a4a9a'),dk=toon('#4a2f66');mesh(sph(1.05,1,.95,1.15),pu,spider,0,.25,-1.1,.06);for(const[x,y]of[[0,1.1],[-.45,.85],[.45,.85]])mesh(sph(.22,1,.4,1,10),toon('#b9f07a'),spider,x,y,-1.2,.03);mesh(sph(.72),dk,spider,0,0,.2,.05);for(const[x,y,r]of[[-.28,.2,.2],[.28,.2,.2],[-.55,.4,.12],[.55,.4,.12],[-.13,.5,.1],[.13,.5,.1]]){mesh(sph(r,1,1,1,10),lit('#ff5a4a'),spider,x,y,.78,.03);mesh(sph(r*.4,1,1,1,6),lit('#fff'),spider,x-.04,y+.05,.78+r*.8,0)}for(const k of[-1,1]){mesh(tube([[k*.2,-.3,.8],[k*.35,-.6,1.05],[k*.15,-.95,1.0]],t=>.13*(1-t)+.015),toon('#fff6da'),spider,0,0,0,.03);for(let i=0;i<4;i++){const L=new THREE.Group();L.position.set(k*.5,0,.35-i*.28);L.rotation.y=k*(.75-i*.5);spider.add(L);mesh(tube([[0,0,0],[k*1.0,.95,0],[k*1.9,.35,0],[k*2.4,-1.1,0]],t=>.15*(1-t)+.03),pu,L,0,0,0,.04);spL.push(L)}}
 const th=mesh(cyl(.03,.03,14,5),lit('#f4fff0'),spider,0,7.6,-.9,0);halo('#b9f07a',3.5,spider,0,0,0,.28);const v={x:0,y:0,r:0,t:0};return{up(rel,st,dt){spL.forEach((l,i)=>l.rotation.z=sin(T*8+i*1.3)*.16);if(st==='done'&&rel>-3.2){v.t+=dt;spider.position.set(v.t*9,2.5+v.t*7-v.t*v.t*9,-v.t*14);spider.rotation.set(v.t*9,v.t*5,0);th.visible=false;spider.visible=v.t<2}else{v.t=0;th.visible=spider.visible=true;const u=ez((rel+42)/24);spider.position.set(0,lerp(10,2.5,u)+sin(T*2.5)*.15,0);spider.rotation.set(0,sin(T*1.7)*.15,0)}}}});
function dragonHead(noNeck){const g=new THREE.Group(),re=toon('#c93a31'),dk=toon('#a42a2c'),be=toon('#f0b56b'),bo=toon('#f3dfb2');mesh(loft([[1,0,.1,.7,.7],[.4,0,.25,1.0,.95],[-.5,0,.42,1.08,.92],[-1.3,0,.36,.88,.66],[-2.2,0,.24,.62,.44],[-3.1,0,.24,.6,.42],[-3.7,0,.3,.66,.46],[-4.1,0,.22,.46,.32]]),re,g,0,0,0,.07);
 const j=new THREE.Group();j.position.set(0,-.25,.1);g.add(j);mesh(loft([[.5,0,-.1,.75,.4],[-.8,0,-.22,.82,.34],[-2.2,0,-.18,.52,.24],[-3.4,0,-.16,.5,.22],[-3.8,0,-.12,.32,.15]]),dk,j,0,0,0,.07);mesh(tube([[0,.15,-.4],[0,.25,-1.6],[0,.2,-2.6],[0,.4,-3.3]],t=>.26*(1-t)+.05).scale(1.2,1,1),toon('#ff7f73'),j,0,0,0,.03);g.userData.jaw=j;const th=halo('#ff8a2a',2.2,g,0,-.1,-1.8,0);g.userData.fire=th;
 for(const k of[-1,1]){for(let i=0;i<6;i++){mesh(cone(.13,.5-(i%2)*.14,6).rotateX(PI),bo,g,k*(.52+(i<2?.04:0)),-.22,-3.6+i*.42,.03);if(i<5)mesh(cone(.11,.42,6),bo,j,k*.42,.16,-3.35+i*.45,.03)}
  mesh(sph(.3,1,.95,1),lit('#ffe272'),g,k*.78,.82,-.95,.05);mesh(sph(.1,.6,2,1.1,8),lit('#140d18'),g,k*1.0,.84,-1.1,0);halo('#ffd040',1.0,g,k*1.0,.85,-1.1,.55);const b=mesh(tube([[k*.45,.95,-1.6],[k*.85,1.2,-1.0],[k*1.0,1.15,-.3]],t=>.2-.08*t),dk,g,0,0,0,.04);
  mesh(tube([[k*.55,1.0,.0],[k*.95,1.7,.8],[k*1.05,2.0,1.9],[k*.85,1.9,2.7]],t=>.27*(1-t)+.02),bo,g,0,0,0,.05);mesh(tube([[k*.9,.3,.2],[k*1.4,.5,1.0],[k*1.55,.6,1.7]],t=>.18*(1-t)+.02),bo,g,0,0,0,.04);mesh(sph(.12,1,.8,1.2,8),lit('#3a0f1a'),g,k*.3,.62,-3.75,0);for(let i=0;i<3;i++)mesh(cone(.25,1.1,5).rotateX(PI/2).rotateY(k*.7),dk,g,k*1.1,.35-i*.42,.6,.04)}
 if(noNeck)return g;mesh(tube([[0,.1,.4],[0,.35,2.2],[0,.2,4.4],[0,-.3,7.5],[0,-.5,11]],t=>.95+.5*t,12),re,g,0,0,0,.08);for(let i=0;i<9;i++)mesh(cone(.32,1.1,5).rotateX(.5),be,g,0,1.3+(i<3?.1*i:.25-i*.02),.6+i*1.05,.04);for(let i=0;i<9;i++)mesh(box(1.1,.16,.8),be,g,0,-.86+(i<3?i*.05:0)-i*.05,1.0+i*.95,.03);return g}
const rubble=[];
hazard(490,g=>{const d=dragonHead();g.add(d);d.rotation.order='YXZ';d.rotation.y=PI/2;d.scale.setScalar(1.15);let burstT=0;return{d,up(rel,st,dt){const u=ez((rel+27)/6),b=ez((rel+3)/4),aw=ez((rel-6)/16);d.visible=rel>-30&&rel<60;d.position.set(lerp(17,7.6,u)-b*2.6+aw*9,2.1+sin(T*2.2)*.2,-1.5);d.rotation.z=0;d.userData.jaw.rotation.x=-(rel<0?.25+.5*ez((rel+16)/12):.75*(1-ez(rel/1.5)));d.userData.jaw.rotation.x*=-1;if(rel>-27&&!this.b){this.b=1;const p=at3(490,7.5,2.5).clone();chips(p,46,['#5d3a63','#7a4d82','#432a4a'],15,1.1);dust(p,22,'#8a6a90');sfx('crash');sfx('roar');shake=.8}if(rel<-28)this.b=0}}});
hazard(565,g=>{const d=dragonHead();g.add(d);d.rotation.order='YXZ';d.rotation.y=PI;d.scale.setScalar(1.3);return{d,up(rel,st,dt){d.visible=rel>-40&&rel<45;const u=ez((rel+36)/14),p=ez((rel-1)/8);d.position.set(0,lerp(12,4.1,u)+p*7,lerp(-10,-7.5,u));d.rotation.x=lerp(.9,.22,u);const o=ez((rel+24)/10);d.userData.jaw.rotation.x=.12+.62*o;const f=d.userData.fire,on=rel>-9&&rel<12;f.material.opacity=o*.55;f.scale.setScalar(2+o*1.2+sin(T*30)*.4);if(rel>-9&&!this.b){this.b=1;sfx('fire');shake=.5}if(rel<-10)this.b=0;if(on&&dt>0){d.updateWorldMatrix(true,false);for(let i=0;i<6;i++){const a=V(rnd2(-.4,.4),-.2,-3.6).applyMatrix4(d.matrixWorld),t=at3(565-14,rnd2(-1.5,1.5),3.6+rnd2(-.5,1)).clone().sub(a).normalize().multiplyScalar(rnd2(24,38));spark(a,t,['#ff7a28','#ffb040','#ff4a20'][i%3],rnd2(.5,1.5),rnd2(.35,.7),0)}}}}});
hazard(EXIT,g=>({up(){}}));
/* the thief, leaving */
function makeFlyer(){const flyer=new THREE.Group(),moonG=flyer.userData.moon=makeMoon();const d=dragonHead();d.position.set(0,1.6,-7);flyer.add(d);const re=toon('#c93a31'),mb=new THREE.MeshToonMaterial({color:'#8e1f2a',gradientMap:ramp,side:THREE.DoubleSide});mesh(tube([[0,1.2,-1],[0,.2,3],[0,0,7],[0,.6,12],[0,2,19],[0,1.4,26]],t=>.2+2.2*sin(PI*min(1,t*1.15+.22))**1.5*(1-t*.6)),re,flyer,0,0,0,.1);flyer.userData.w=[-1,1].map(k=>{const w=new THREE.Group();w.position.set(k*1.2,1.4,3);flyer.add(w);const p=[[0,0,-1.5],[k*7,2.2,-4],[k*15,.6,-1],[k*12,-.4,4],[k*8,-.5,2.6],[k*5,-.6,6],[k*2.4,-.3,3.8],[0,0,4]],g=new THREE.BufferGeometry();const v=[];for(let i=1;i<p.length-1;i++)v.push(...(i<3?p[0]:p[1]),...p[i],...p[i+1]);v.push(...p[1],...p[7],...p[0]);g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.computeVertexNormals();w.add(new THREE.Mesh(g,mb));mesh(tube([p[0],p[1],p[2]],t=>.35*(1-t)+.06),re,w,0,0,0,.06);return w});moonG.position.set(0,-9.5,3);flyer.add(moonG);for(const k of[-1,1])mesh(tube([[k*1.2,-.5,3],[k*2,-2,3.5],[k*1.8,-3.8,3]],t=>.6-.25*t),re,flyer,0,0,0,.06);flyer.userData.head=d;return flyer}
const flyer=makeFlyer();out.add(flyer);

/* cocoon, spare hat */
const cocoon=new THREE.Group();mineW.add(cocoon);mesh(sph(.75,1,1.55,1),toon('#eef4e8'),cocoon,0,0,0,.05);for(let i=0;i<6;i++){const t=mesh(new THREE.TorusGeometry(.74*Math.sqrt(1-((i-2.5)/3.4)**2),.05,6,18),toon('#c9d6c2'),cocoon,0,(i-2.5)*.38,0,0);t.rotation.x=PI/2+.25*(i%2?1:-1)}mesh(cyl(.03,.03,12,5),lit('#f4fff0'),cocoon,0,7,0,0);const hat2=H.hat.clone();cocoon.add(hat2);hat2.position.set(0,.98,0);for(const k of[-1,1])mesh(tube([[k*.02,.5,.72],[k*.25,.42,.75],[k*.5,.5,.62],[k*.62,.72,.5]],t=>.11*(1-t)**.7+.015),toon('#d8622b'),cocoon,0,0,0,.025);
const loose=H.hat.clone();loose.scale.setScalar(1.3);scene.add(loose);

/* ---------- the ride ---------- */
const BT=[{s:70,d:'L',die:'splat',q:'The other left.',c:[24,46]},{s:150,d:'D',die:'splat',q:'Low bridge.',c:[50,17]},{s:235,d:'R',die:'splat',q:'Wrong branch. Right troll.',c:[76,46]},{s:GAP,d:'U',die:'lava',q:'Track ends here. So did he.',c:[50,17]},{s:405,d:'S',die:'cocoon',q:'He was wrapped up in his work.',c:[20,34]},{s:490,d:'L',die:'chomp',q:'Dinner and a view.',c:[24,46]},{s:565,d:'D',die:'burn',q:'Extra crispy.',c:[50,17]},{s:EXIT,d:'U',die:'drop',q:'Lovely view on the way down.',c:[50,17]}];
let s=8,x=0,y=0,roll=0,cut=0,lastV=20,coast=false;const stat=BT.map(()=>'wait');
const vel=s=>21*(1-smp(pt,s)*.75);
function mineGo(i){bt=i;s=i?BT[i].s-46:4;stat.forEach((_,j)=>stat[j]=j<i?'done':'wait');st='run';x=y=roll=0;ts=1;coast=false;cart.visible=tub.visible=true;tub.add(hero,arc);arc.position.set(0,2.4,-1.4);arc.rotation.set(-.5,.3,.2);hero.position.set(0,1.2,.05);tub.rotation.set(0,0,0);cocoon.visible=false;pose=PO.ride.slice();snap=true}
const tmpQ=new THREE.Quaternion();
function mineStep(dt){const b=BT[min(bt,7)];let v=vel(s);
 if(coast){v*=1-ez((s-(END-28))/28);if(s>END-.6){v=0;if((cut+=dt)>1.6){chapterDone();return}}else cut=0}
 const want=st==='cue'?SLOW():1;ts=lerp(ts,want,1-Math.exp(-(want<ts?14:6)*dt));
 if(st!=='dead'){s+=v*ts*dt}lastV=st==='dead'?0:v*ts;
 if(coast)return;const rel=s-b.s;
 if(st==='run'){const open=8+WIN()*SLOW()*v+2;if(rel>-open){st='cue';wt=0;cueOn(b);sfx('cue')}}
 else if(st==='cue'){wt+=dt;$('cue').style.setProperty('--q',cl(1-wt/WIN()));if(wt>WIN()||rel>-5.5)fail()}
 else if(st==='act'){if(rel>(b.d==='U'?(b.s===EXIT?27:13):b.d==='S'?8:14)){score+=50;hud();bt++;st='run';if(bt>=BT.length){coast=true;score+=0}}}
 else if(st==='miss'){const lim={splat:b.d==='D'?-.6:17.5,lava:4.5,cocoon:-2.2,chomp:-.4,burn:-3,drop:9}[b.die];if(rel>lim){st='dead';dt0=0;kill(b.die)}}
 else if(st==='dead'){deathClock(dt,b.q)}}
function kill(k){hero.getWorldPosition(from);cart.getWorldPosition(dp);const planks=['#a5683d','#8d5633','#c8dbdd'];if(k==='splat'){shake=1.1;sfx('crash');chips(dp.clone().add(V(0,1.2,0)),44,planks,13,.8);dust(dp,14,'#b98a60');tub.visible=true;scene.attach(hero);tub.visible=false;wheels.forEach(w=>w.visible=true);cart.visible=false}
 if(k==='lava'||k==='drop')sfx('fall');if(k==='cocoon'){sfx('chomp');hero.visible=false;cocoon.visible=true;place(cocoon,405,-1.7,3.4);cocoon.rotateY(PI*.0);cart.visible=false}
 if(k==='chomp'){sfx('chomp');shake=.8;hero.visible=false;cart.visible=false;chips(dp.clone().add(V(0,1.4,0)),30,planks,9,.7)}if(k==='burn'){sfx('fire');char(true);shake=.6}}

/* cart, hero and camera follow the story */
function mineDrive(dt){const b=BT[bt]||BT[7],rel=s-b.s,fork=(b.s===70||b.s===235),dir=b.d==='L'?-1:1;let tx=0,ty=0,tr=0,yaw=0,pit=0,P=PO.ride;
 const curv=(smp(yw,s+4)-smp(yw,s-4))/8;tr=-curv*3.2;
 if(mode==='play'){if(st==='cue'){P=PO.scare}
  if(st==='act'){if(b.d==='D'){P=rel<6?PO.duck:PO.ride}if(b.d==='S'){P=rel<-5?PO.wind:rel<3?PO.cut:PO.cheer;const k=seg(rel,-5,-1);arc.material.opacity=k>0&&k<1?sin(k*PI)*.9:0;arc.rotation.z=1.2-k*2.6;if(rel>-3.2)once('sp',()=>{sfx('hit');shake=.5;const p=at3(405,0,2.6).clone();chips(p,18,['#b9f07a','#7a4a9a','#8fc95a'],10,.4);for(let i=0;i<24;i++)spark(p,V(rnd2(-9,9),rnd2(-3,10),rnd2(-9,9)),'#b9f07a',1.2,.6)})}
   if(b.d==='U'){const w=b.s===EXIT?[-3,25,5.4]:[-3.5,13,3.4],u=seg(rel,w[0],w[1]);ty=w[2]*4*u*(1-u);pit=u>0&&u<1?(.5-u)*.75:0;P=u>0&&u<1?PO.jump:rel<0?PO.duck:PO.ride;if(rel<-3.5)P=mixP(PO.duck,PO.ride,.45);if(u>=1)once('land'+bt,()=>{sfx('clang');shake=.6;sparks(26)})}
   if(!fork&&b.d==='L'){const k=ez((rel+10)/7)*(1-ez((rel-7)/6));tx=-1.5*k;tr=.62*k;P=k>.1?PO.lean:PO.ride;if(k>.5&&Math.random()<.8)sparks(2)}
   if(fork){const k=win(rel,-4,14,6);tr+=-dir*-.28*k;P=k>.2?PO.lean:PO.ride;if(k>.4&&Math.random()<.6)sparks(2)}}
  if(st==='miss'||st==='dead'){P=PO.scare;if(fork)tx=branch(b.s,-dir)(s),yaw=dir*.35*seg(rel,0,10);if(b.d==='U'&&rel>0){ty=-.5*(rel*.5)**2*.25;pit=-rel*.05}}}
 if(coast){P=s>END-26?PO.cheer:PO.ride}
 x=lerp(x,tx,1-Math.exp(-12*dt));if(st==='miss'&&fork)x=tx;y=ty;roll=lerp(roll,tr,1-Math.exp(-9*dt));
 if(st==='dead'&&mode==='play'){const k=b.die;if(k==='lava'||k==='drop'){const g=dt0+.35;y=-12*g*g*.7-.6;tub.rotation.x=-dt0*2.2;const d=k==='lava'?.52:1.5;if(dt0>d)once('dn',()=>{const p=at3(s,0,k==='lava'?-5:-14).clone();cart.visible=false;if(k==='lava'){sfx('fire');shake=.7;for(let i=0;i<60;i++)spark(p,V(rnd2(-6,6),rnd2(4,17),rnd2(-6,6)),['#ff7a28','#ffb040'][i%2],rnd2(.8,2.4),rnd2(.6,1.3),16);scene.attach(hero);char(true)}else{sfx('splat');dust(p,24,'#6fa394')}});
    if(k==='lava'&&dt0>1){hero.visible=true;place(hero,s,0,-5.6+min(1,(dt0-1)*1.6)*1.0+sin(T*4)*.06);hero.rotateY(PI);P=PO.cheer}}
  if(k==='splat'){splat3(dt0);P=PO.star}
  if(k==='chomp'&&dt0>1.1){once('burp',()=>sfx('burp'));const u=dt0-1.1;loose.visible=true;at3(490,2.2-u*2.6,3+u*3.2-u*u*3.6,loose.position);loose.rotation.set(u*5,u*3,0)}
  if(k==='burn'){P=PO.scare;if(Math.random()<.4){hero.getWorldPosition(vC);vC.y+=2;spark(vC,V(rnd2(-.5,.5),2,0),'#6a5a60',1.4,.9,-2)}}}
 if(hero.parent===tub){hero.position.y=1.2;}
 H.mouth.scale.y=(st==='cue'||st==='miss'||st==='dead')?1.5:.35;H.brow.forEach((e,i)=>{e.position.y=st==='cue'||st==='miss'?.37:.3;e.rotation.z=(i?1:-1)*(st==='act'?-.35:.15)});
 setPose(P,dt,st==='act'?20:12);
 const jig=lastV?sin(T*47)*.018+sin(T*31)*.014:0;place(cart,s,x,y+jig);if(!(st==='dead'&&(BT[bt]?.die==='lava'||BT[bt]?.die==='drop')))tub.rotation.x=0;cart.rotateY(-yaw);cart.rotateX(pit);cart.rotateZ(roll);wheels.forEach(w=>w.rotation.x-=lastV*dt*2.2);
 if(lastV>4&&y<.05&&Math.random()<.35)sparks(1);frame3(s);vC.copy(frm.T).multiplyScalar(cl(lastV/18,.25,1.2));if(hero.parent!==tub)vC.set(0,.8,0);scarf(vC);
 hz.forEach((h,i)=>{const r=s-h.s;h.g.visible=r>-85&&r<30;if(h.g.visible)h.up(st==='dead'&&i===bt?r+(BT[bt].die==='chomp'?min(dt0*3,2):0):r,stat[i],dt)});
 flyer.visible=out.visible=s>604;flyer.userData.w.forEach((w,i)=>w.rotation.z=(i?1:-1)*sin(T*4.2)*.5);{const o=at3(700,0,0).clone(),yy=smp(yw,700),k=T*.06;flyer.position.set(o.x+sin(yy-.17+sin(k)*.1)*92,o.y+33+sin(T*1.2)*2,o.z-cos(yy-.17+sin(k)*.1)*92);flyer.rotation.set(0,-yy-1.1,.06*sin(T))}
 /* camera: a chase view for every decision, cinema in between */
 let fov=64,shot='chase',cutNow=false;if(coast){shot='end'}else if(mode==='play'){
  if(st==='run'&&rel>-66&&rel<-40)shot=['chase','front','low','front','side','low','front','high'][bt];
  if(st==='act'&&b.s===GAP&&rel>-3.5)shot='leap';if(st==='act'&&b.s===EXIT&&rel>-1)shot='exit';if(st==='act'&&b.s===490&&rel>5&&rel<13)shot='back';if(st==='dead')shot='hold'}
 if(shot!==lastShot){if(shot!=='hold')snap=true;lastShot=shot;holdS=s}
 const sway=sin(T*.9)*.25;
 if(shot==='chase'){at3(s-6.7,x*.55+sway-curv*14,4.75+y*.55,want);at3(s+9,x*.45,1.75+y*.5,look);fov=66+(lastV-20)*.9}
 if(shot==='title'){at3(s+6.2,2.6+sin(T*.4)*.6,2.5,want);at3(s-1,-.3,2.0,look);fov=52}
 if(shot==='front'){at3(s+5.2,1.7+sway,2.9,want);at3(s-2,-.1,2.1,look);fov=56}
 if(shot==='low'){at3(s+3.6,-3.1,.8,want);at3(s+.6,0,1.9,look);fov=66}
 if(shot==='side'){at3(s+1.5,3.6,2.4,want);at3(s+.8,0,1.9,look);fov=62}
 if(shot==='high'){at3(s-9,1.5,4.6,want);at3(s+10,0,1.2,look);fov=70}
 if(shot==='back'){at3(s+7,-1.2,2.4,want);at3(s-6,.8,2.4,look);fov=62}
 if(shot==='leap'){at3(GAP+7.5,-9.5,1.2,want);at3(s+.8,0,1.3+y*.8,look);fov=64}
 if(shot==='exit'){at3(EXIT+17,-8.5,-1.2,want);at3(s+1,0,1.5+y*.9,look);fov=66}
 if(shot==='end'){const u=ez((s-EXIT-26)/50);at3(s-lerp(5,8.5,u),lerp(-3,2.6,u),lerp(2.6,2.7,u)+y,want);at3(s+16,lerp(0,-1.0,u),lerp(1.6,6.4,u),look);fov=lerp(66,60,u)}
 if(shot==='hold'){want.copy(cp);look.copy(cl2);const k=b.die;if(k==='lava'){at3(GAP-6,-3.5,3.4,want);at3(s,0,-3.6,look)}if(k==='drop'){at3(EXIT+1,-3,5,want);at3(s,0,y*.8,look)}if(k==='cocoon'){at3(398.5,-.6,3,want);at3(405,-.6,3,look)}if(k==='chomp'){at3(482,-2.6,3,want);at3(490,1.4,2.4,look)}if(k==='burn'){at3(s+4.4,1.4,2.7,want);at3(s-1,0,2.1,look)}fov=62}
 const kk=snap?1:1-Math.exp(-(shot==='chase'?9:shot==='hold'?5:14)*dt);cp.lerp(want,kk);cl2.lerp(look,snap?1:1-Math.exp(-12*dt));if(shot==='leap'||shot==='exit'){cp.copy(want)}
 frame3(s);upN.set(0,1,0).addScaledVector(frm.R,shot==='chase'||shot==='high'?-roll*.35:0);up.lerp(upN,snap?1:.15).normalize();cam.up.copy(up);cam.position.copy(cp);if(shake>.01){if(!calm)cam.position.add(V(rnd2(-1,1),rnd2(-1,1),rnd2(-1,1)).multiplyScalar(shake*.3));shake*=Math.exp(-5*dt)}cam.lookAt(cl2);
 const fw=fov+(cam.aspect<1.15?9:0);fovK=snap?fw:lerp(fovK,fw,1-Math.exp(-5*dt));if(abs(cam.fov-fovK)>.02){cam.fov=fovK;cam.updateProjectionMatrix()}snap=false;
 kc(FOGC,s+12,scene.fog.color);scene.background.copy(scene.fog.color);const op=ez((s-600)/50);scene.fog.near=lerp(14,60,op);scene.fog.far=lerp(78,420,op);
 at3(s+4,x-1,4.6+y,lamp.position);at3(s+13,3*sin(s*.09),4,mood.position);kc(LITE,s+13,mood.color);lamp.intensity=8+2*sin(T*17);mood.intensity=42*(1-op*.6);hemi.intensity=lerp(.95,1.5,op);sun.position.copy(cam.position).add(V(4,9,3));sun.target.position.copy(cl2);
 flash=max(0,flash-dt*1.4);$('fl').style.opacity=flash;if(mode==='play'&&!(st==='dead'))rumble(y>.2?.1:cl(lastV/26));else rumble(0)}
let holdS=0;const mixP=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
function sparks(n){for(let i=0;i<n;i++){at3(s+rnd2(-1,1),x+(Math.random()<.5?-.85:.85),.25,vC);frame3(s);spark(vC,V(rnd2(-3,3),rnd2(1,5),rnd2(-3,3)).addScaledVector(frm.T,lastV*.5),Math.random()<.5?'#ffd070':'#ff9a40',rnd2(.25,.6),rnd2(.2,.5))}}


CHS[3]={name:'The Express Descent',root:40,bpm:144,w:mineW,B:BT,enter:mineGo,step:mineStep,drive:mineDrive,ok(){stat[bt]='done'},bad(){stat[bt]='fail';st='miss'}};
