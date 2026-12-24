// Paint engine. All coordinates are in "sheet" units (1600 x 1200); each Painter draws at scale k.
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, TAU=Math.PI*2;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};

/* ---------- colour ---------- */
const hslOf={};
function toHsl(hex){
  if(hslOf[hex])return hslOf[hex];
  const n=parseInt(hex.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255;
  const M=Math.max(r,g,b),m=Math.min(r,g,b),l=(M+m)/2,d=M-m;let h=0,s=0;
  if(d){s=l>.5?d/(2-M-m):d/(M+m);h=M===r?(g-b)/d+(g<b?6:0):M===g?(b-r)/d+2:(r-g)/d+4;h*=60}
  return hslOf[hex]=[h,s*100,l*100];
}
const shift=(hex,h,s,l)=>{const c=toHsl(hex);return`hsl(${(c[0]+h).toFixed(1)} ${clamp(c[1]+s,0,100).toFixed(1)}% ${clamp(c[2]+l,0,100).toFixed(1)}%)`};

/* ---------- brush tips (alpha masks) ---------- */
const TIP=128,tips={};
function makeTip(name){
  const c=mk(TIP,TIP),x=c.getContext('2d'),r=rng(name.length*977+7),h=TIP/2;
  const rad=(...st)=>{const g=x.createRadialGradient(h,h,0,h,h,h);st.forEach(([o,a])=>g.addColorStop(o,`rgba(0,0,0,${a})`));return g};
  if(name==='hard'){x.fillStyle=rad([0,1],[.9,1],[1,0]);x.fillRect(0,0,TIP,TIP)}
  if(name==='soft'){x.fillStyle=rad([0,1],[.2,.86],[.45,.46],[.7,.15],[1,0]);x.fillRect(0,0,TIP,TIP)}
  if(name==='chalk'){
    x.fillStyle=rad([0,1],[.75,.9],[1,0]);x.fillRect(0,0,TIP,TIP);x.globalCompositeOperation='destination-out';
    for(let i=0;i<620;i++){x.fillStyle=`rgba(0,0,0,${.3+r()*.7})`;x.beginPath();x.arc(r()*TIP,r()*TIP,r()*3.2,0,TAU);x.fill()}
  }
  if(name==='daub'){
    for(let i=0;i<90;i++){const a=r()*TAU,d=Math.sqrt(r())*h*.78,s=4+r()*15;x.globalAlpha=.16+r()*.3;x.beginPath();x.arc(h+Math.cos(a)*d,h+Math.sin(a)*d,Math.min(s,h-d),0,TAU);x.fill()}
  }
  if(name==='round'){
    x.fillStyle=rad([0,1],[.7,.95],[.9,.5],[1,0]);x.fillRect(0,0,TIP,TIP);x.globalCompositeOperation='destination-out';
    for(let i=0;i<34;i++){x.globalAlpha=.08+r()*.25;x.beginPath();x.arc(r()*TIP,r()*TIP,1+r()*5,0,TAU);x.fill()}
  }
  if(name==='flat'){
    const t=TIP*.3;x.beginPath();x.roundRect(3,h-t/2,TIP-6,t,8);x.fill();x.globalCompositeOperation='destination-out';
    for(let i=0;i<20;i++){x.globalAlpha=.1+r()*.35;x.fillRect(r()*TIP,h-t/2,1+r()*2,t)}
  }
  return c;
}
const tip=n=>tips[n]||(tips[n]=makeTip(n));
const tints=new Map();
function tint(name,css){
  const k=name+css;let c=tints.get(k);if(c)return c;
  if(tints.size>140)tints.delete(tints.keys().next().value);
  c=mk(TIP,TIP);const x=c.getContext('2d');x.drawImage(tip(name),0,0);x.globalCompositeOperation='source-in';x.fillStyle=css;x.fillRect(0,0,TIP,TIP);
  tints.set(k,c);return c;
}

/* ---------- surface grain ---------- */
const grains={};
function grain(name){
  if(grains[name])return grains[name];
  if(name==='dots'){ // halftone screen at 45 degrees
    const p=26,c=mk(p,p),x=c.getContext('2d');for(const[a,b]of[[0,0],[p,0],[0,p],[p,p],[p/2,p/2]]){x.beginPath();x.arc(a,b,p*.215,0,TAU);x.fill()}
    return grains[name]=c;
  }
  const n=256,c=mk(n,n),x=c.getContext('2d'),im=x.createImageData(n,n),r=rng(41),g=[];
  const cell=name==='wood'?[2,64]:[4,4];
  for(let o=0;o<3;o++){const a=[];for(let i=0;i<n*n;i++)a.push(r());g.push(a)}
  const at=(o,u,v,cx,cy)=>{const gx=n/cx,gy=n/cy,X=u/cx,Y=v/cy,i=Math.floor(X),j=Math.floor(Y),fx=X-i,fy=Y-j,q=(a,b)=>g[o][((b%gy+gy)%gy|0)*n+((a%gx+gx)%gx|0)];
    return lerp(lerp(q(i,j),q(i+1,j),fx),lerp(q(i,j+1),q(i+1,j+1),fx),fy)};
  for(let v=0;v<n;v++)for(let u=0;u<n;u++){
    const k=at(0,u,v,cell[0],cell[1])*.55+at(1,u,v,name==='wood'?4:2,name==='wood'?128:2)*.45;
    const a=name==='wood'?.72+k*.5:clamp((k-.24)*3.1,.12,1);
    im.data[(v*n+u)*4+3]=clamp(a,0,1)*255;
  }
  x.putImageData(im,0,0);return grains[name]=c;
}

/* ---------- grounds: what you paint on ---------- */
function layGround(x,w,h,g){
  x.save();x.fillStyle=g.c;x.fillRect(0,0,w,h);const r=rng(5);
  const speck=(n,s,col,a)=>{x.fillStyle=col;for(let i=0;i<n;i++){x.globalAlpha=a*r();x.beginPath();x.arc(r()*w,r()*h,s*(.3+r()),0,TAU);x.fill()}};
  const cloud=(n,s,col,a)=>{for(let i=0;i<n;i++){const X=r()*w,Y=r()*h,R=s*(.5+r());x.globalAlpha=a*r();const q=x.createRadialGradient(X,Y,0,X,Y,R);q.addColorStop(0,col);q.addColorStop(1,'transparent');x.fillStyle=q;x.fillRect(X-R,Y-R,R*2,R*2)}};
  if(g.t==='rock'){cloud(40,280,'#5d3a1c',.32);cloud(40,220,'#fff0d2',.34);speck(2600,2.4,'#3c2410',.3);speck(1500,3,'#fff4dc',.3);
    x.strokeStyle='#4a2c14';for(let i=0;i<7;i++){x.globalAlpha=.22;x.lineWidth=1+r()*2;x.beginPath();let X=r()*w,Y=r()*h;x.moveTo(X,Y);for(let j=0;j<14;j++){X+=(r()-.35)*70;Y+=(r()-.5)*60;x.lineTo(X,Y)}x.stroke()}}
  if(g.t==='papyrus'){x.lineWidth=2;for(let i=0;i<h;i+=5){x.globalAlpha=.05+r()*.11;x.strokeStyle=r()<.5?'#7d5a22':'#fff3cf';x.beginPath();x.moveTo(0,i+r()*4);x.lineTo(w,i+r()*4);x.stroke()}for(let i=0;i<w;i+=7){x.globalAlpha=.03+r()*.08;x.strokeStyle=r()<.5?'#7d5a22':'#fff3cf';x.beginPath();x.moveTo(i,0);x.lineTo(i+r()*5,h);x.stroke()}}
  if(g.t==='clay'||g.t==='plaster'){cloud(24,320,'#000',.07);cloud(24,300,'#fff',.1);speck(1500,1.6,'#000',.16);speck(900,1.8,'#fff',.16)}
  if(g.t==='silk'||g.t==='paper'){cloud(18,340,'#8a6b34',.06);x.globalAlpha=.05;x.strokeStyle='#4d3d1e';x.lineWidth=1;for(let i=0;i<(g.t==='silk'?h:0);i+=4){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}speck(700,1.1,'#5b4a28',.22);
    if(g.t==='paper'){x.lineWidth=1;for(let i=0;i<150;i++){x.globalAlpha=.1;x.beginPath();const X=r()*w,Y=r()*h;x.moveTo(X,Y);x.quadraticCurveTo(X+r()*30,Y+r()*30-15,X+r()*50,Y+r()*40-20);x.stroke()}}}
  if(g.t==='canvas'){x.lineWidth=1.6;for(let i=0;i<w;i+=5){x.globalAlpha=.03+r()*.05;x.strokeStyle=r()<.5?'#000':'#fff';x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let i=0;i<h;i+=5){x.globalAlpha=.03+r()*.05;x.strokeStyle=r()<.5?'#000':'#fff';x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}}
  x.restore();
}

/* ---------- the brushes ---------- */
// kind: stamp | hair | mix | smudge | erase | spray | tile | drip | shape
const BRUSHES=[
 {id:'pad',name:'Hide pad',kind:'stamp',tip:'daub',size:90,min:20,max:240,sp:.16,p0:.7,a0:.15,flow:.34,op:.9,grain:'paper',blend:'multiply',ang:'rand',tilt:.3,note:'A wad of fur or moss dipped in wet ochre. Dab and rub.'},
 {id:'charcoal',name:'Charcoal',kind:'stamp',tip:'chalk',size:16,min:4,max:90,sp:.1,p0:.45,a0:.25,flow:.6,op:.95,grain:'paper',blend:'multiply',ang:'rand',tilt:3.2,note:'Hold it upright for a line. Lay it on its side for a broad smoky mark.'},
 {id:'spray',name:'Blown pigment',kind:'spray',size:190,min:60,max:420,sp:.09,p0:.8,a0:.4,flow:.5,op:1,note:'Powdered colour blown through a hollow bone. Hold still to build it up.'},
 {id:'reed',name:'Reed brush',kind:'stamp',tip:'hard',size:12,min:2,max:60,sp:.08,p0:.45,a0:1,flow:1,op:1,buf:1,smooth:.35,note:'A rush stem chewed to a fringe. Even, clean, deliberate.'},
 {id:'block',name:'Flat colour',kind:'shape',size:0,op:1,note:'Draw round a shape and lift. It fills with solid colour.'},
 {id:'stylus',name:'Stylus',kind:'stamp',tip:'hard',size:5,min:2,max:20,sp:.12,p0:.75,a0:1,flow:1,op:1,buf:1,smooth:.35,note:'A sharp point that scratches through dark slip to the clay below.'},
 {id:'tile',name:'Tesserae',kind:'tile',size:30,min:16,max:70,sp:1.1,p0:1,a0:1,flow:1,op:1,note:'Lays little cubes of glass that turn to follow your line.'},
 {id:'ink',name:'Ink brush',kind:'stamp',tip:'hard',size:58,min:8,max:140,sp:.045,p0:.03,a0:1,flow:1,op:.94,buf:1,blend:'multiply',pg:1.25,smooth:.2,note:'All pressure. Press to swell, lift to a point.'},
 {id:'wash',name:'Ink wash',kind:'stamp',tip:'round',size:80,min:16,max:260,sp:.05,p0:.35,a0:.6,flow:.42,op:.42,buf:1,blend:'multiply',pg:1.1,note:'Watered ink. Each stroke stays one even grey.'},
 {id:'silver',name:'Silverpoint',kind:'stamp',tip:'hard',size:4,min:2,max:14,sp:.16,p0:.5,a0:.2,flow:.8,op:.75,grain:'paper',blend:'multiply',note:'A silver wire on prepared paper. Pale, fine, cannot be hurried.'},
 {id:'glaze',name:'Glaze',kind:'stamp',tip:'soft',size:190,min:30,max:480,sp:.07,p0:.8,a0:.08,flow:.22,op:.6,buf:1,note:'Thin transparent oil. Layer it to turn a form from the light.'},
 {id:'blend',name:'Blender',kind:'smudge',tip:'soft',size:110,min:20,max:260,sp:.09,p0:.8,a0:.4,flow:.7,op:1,note:'A soft dry brush, no paint. Drag across an edge until it vanishes.'},
 {id:'oil',name:'Round oil',kind:'mix',tip:'round',size:56,min:8,max:180,sp:.07,p0:.4,a0:.5,flow:.85,op:1,pick:.05,load:.045,note:'Buttery paint that picks up whatever wet colour it crosses.'},
 {id:'bristle',name:'Hog bristle',kind:'hair',size:70,min:14,max:200,p0:.55,flow:.9,op:1,lj:5,hj:3,dry:900,ridge:0,note:'Stiff hairs that leave tracks and run dry.'},
 {id:'comma',name:'Broken colour',kind:'hair',size:34,min:10,max:110,p0:.5,flow:.95,op:1,lj:8,hj:14,dry:500,ridge:.35,note:'Short touches. Every one lands a slightly different hue.'},
 {id:'impasto',name:'Impasto',kind:'hair',size:40,min:14,max:130,p0:.6,flow:1,op:1,lj:9,hj:6,dry:1300,ridge:1,note:'Paint straight from the tube, thick enough to cast a shadow.'},
 {id:'point',name:'Point',kind:'stamp',tip:'hard',size:15,min:6,max:44,sp:1.15,p0:.7,a0:1,flow:.96,op:1,hj:16,lj:7,scat:.45,note:'Separate dots of pure colour. Your eye does the mixing.'},
 {id:'knife',name:'Flat brush',kind:'stamp',tip:'flat',size:84,min:18,max:240,sp:.035,p0:.75,a0:.4,flow:.5,op:.92,buf:1,ang:'az',note:'A square edge for planes. Turn the Pencil to turn the edge.'},
 {id:'drip',name:'Poured enamel',kind:'drip',tip:'hard',size:24,min:6,max:70,sp:.07,p0:.6,a0:1,flow:1,op:1,note:'House paint off a stick. Move fast for threads, slow for pools.'},
 {id:'fling',name:'Flicked paint',kind:'spray',fling:1,size:260,min:90,max:520,sp:.5,p0:.8,a0:1,flow:1,op:1,note:'Load a brush and snap your wrist. Mostly luck.'},
 {id:'wood',name:'Woodblock',kind:'shape',size:0,op:.92,grain:'wood',blend:'multiply',note:'Draw round a shape and lift. Prints a flat, see-through colour with wood grain.'},
 {id:'bokashi',name:'Bokashi wipe',kind:'stamp',tip:'soft',size:300,min:100,max:560,sp:.05,p0:.85,a0:.15,flow:.16,op:.8,buf:1,blend:'multiply',note:'A graded wash, the way printers wiped ink across a damp block.'},
 {id:'liner',name:'Ink liner',kind:'stamp',tip:'hard',size:14,min:3,max:50,sp:.06,p0:.4,a0:1,flow:1,op:1,buf:1,smooth:.45,note:'Smooth, black, confident. It steadies your hand.'},
 {id:'dots',name:'Dot screen',kind:'stamp',tip:'hard',size:150,min:40,max:360,sp:.08,p0:.9,a0:1,flow:1,op:1,grain:'dots',note:'Prints a newspaper dot pattern wherever you rub.'},
 {id:'erase',name:'Eraser',kind:'erase',tip:'round',size:70,min:10,max:260,sp:.08,p0:.6,a0:.5,flow:1,op:1,note:'Takes you back to the bare surface.'},
];
const BR=Object.fromEntries(BRUSHES.map(b=>[b.id,b]));

/* ---------- one moving brush ---------- */
class Stroke{
  constructor(P,b,color,size,seed,rot){
    Object.assign(this,{P,b,color,size,r:rng(seed),rot,left:0,n:0,dist:0,dir:0,v:6,pts:[]});
    this.cs=Math.cos(rot);this.sn=Math.sin(rot);
    if(b.kind==='mix'||b.kind==='smudge'){this.L=mk(64,64);this.lx=this.L.getContext('2d');if(b.kind==='mix'){this.lx.fillStyle=color;this.lx.fillRect(0,0,64,64)}}
    if(b.kind==='hair'){
      const n=clamp(Math.round(size/2.6),7,38);this.h=[];
      for(let i=0;i<n;i++){const u=n>1?i/(n-1)*2-1:0,r=this.r;this.h.push({u:u+(r()-.5)*.12,t:Math.abs(u)*.16*r(),w:.7+r()*.8,len:b.dry*(.45+r()*.9),j:(r()-.5)*2,
        c:shift(color,(r()-.5)*2*b.hj,(r()-.5)*10,(r()-.5)*2*b.lj+(b.ridge?b.ridge*4*Math.sin(i*1.9):0)),d:shift(color,0,-6,-15)})}
      const o=this.h;for(let i=o.length-1;i>0;i--){const j=this.r()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}
      this.trail=[];
    }
  }
  add(x,y,p,tl,az){
    if(this.rot){const X=x-800,Y=y-600;x=800+X*this.cs-Y*this.sn;y=600+X*this.sn+Y*this.cs}
    const b=this.b;
    if(b.kind==='shape'){this.pts.push([x,y]);this.P.mark(x,y,4);return}
    const q=this.last;
    if(b.smooth&&q&&!this.P.exact){x=lerp(x,q.x,b.smooth);y=lerp(y,q.y,b.smooth)}
    const n={x,y,p,tl,az};
    if(!q){this.last=n;this.mid=n;return}
    const d=Math.hypot(x-q.x,y-q.y);if(d<.6){q.p=Math.max(q.p,p);return}
    this.v=lerp(this.v,d*this.P.vk,.25);
    const m={x:(x+q.x)/2,y:(y+q.y)/2,p:(p+q.p)/2,tl:(tl+q.tl)/2,az};
    this.curve(this.mid,q,m);this.mid=m;this.last=n;
  }
  end(){
    if(this.b.kind==='shape')return;
    const q=this.last;if(!q)return;
    if(this.n===0){ // a tap
      if(this.b.kind==='hair'){const s=this.size*.5;this.trail=[];this.step({...q,x:q.x-s},0);this.step(q,0);this.step({...q,x:q.x+s},0);this.hairs()}
      else this.step(q,0);
    }else{this.curve(this.mid,this.mid,q);}
  }
  curve(a,c,z){
    const len=Math.hypot(c.x-a.x,c.y-a.y)+Math.hypot(z.x-c.x,z.y-c.y);if(len<.01)return;
    const b=this.b;let d=this.left;
    while(d<=len){
      const t=d/len,u=1-t,x=u*u*a.x+2*u*t*c.x+t*t*z.x,y=u*u*a.y+2*u*t*c.y+t*t*z.y,p=lerp(a.p,z.p,t);
      const dx=2*u*(c.x-a.x)+2*t*(z.x-c.x),dy=2*u*(c.y-a.y)+2*t*(z.y-c.y),g=Math.atan2(dy,dx);
      if(this.n===0)this.dir=g;else{let k=g-this.dir;k=Math.atan2(Math.sin(k),Math.cos(k));this.dir+=k*(b.kind==='hair'?.45:.7)}
      const s=this.step({x,y,p,tl:lerp(a.tl,z.tl,t),az:z.az},this.dir);
      const gap=b.kind==='hair'?Math.max(3,this.size*.07):Math.max(.7,s*b.sp);d+=gap;this.dist+=gap;
    }
    this.left=d-len;
    if(b.kind==='hair')this.hairs();
  }
  step(q,dir){
    const b=this.b,P=this.P,r=this.r;this.n++;
    const pp=Math.pow(clamp(q.p,0,1),b.pg||1);
    let s=this.size*lerp(b.p0,1,pp)*(1+(b.tilt||0)*q.tl);
    if(b.kind==='hair'){this.trail.push([q.x,q.y,s,dir,q.p]);P.mark(q.x,q.y,s*.6+4);return s}
    if(b.kind==='drip'){s=Math.max(3,this.size*lerp(b.p0,1,pp)*clamp(1.55-this.v/40,.2,1.5));
      if(r()<.035){const a=r()*TAU,d=s*(1+r()*4),e=s*(.1+r()*.35);P.dab('hard',this.color,q.x+Math.cos(a)*d,q.y+Math.sin(a)*d,e,0,1)}
      P.dab('hard',this.color,q.x,q.y,s,0,1);return s}
    const al=b.flow*lerp(b.a0,1,pp)*(1-.45*(b.tilt||0)/3.2*q.tl);
    if(b.kind==='spray'){
      const x=P.sx,n=b.fling?10+r()*16:Math.round(26*al+8);x.fillStyle=this.color;
      for(let j=0;j<3;j++){x.globalAlpha=b.fling?1:(.25+.25*j)*al+.12;x.beginPath();
        for(let i=0;i<n;i++){const a=r()*TAU,d=(b.fling?Math.pow(r(),1.4):(r()+r()+r()-1.5)/1.5)*s*.52,e=b.fling?(r()<.12?6+r()*12:1.5+r()*4.5):.8+r()*2.3;
          const X=q.x+Math.cos(a)*d+(b.fling?Math.cos(dir)*r()*s*.3:0),Y=q.y+Math.sin(a)*d+(b.fling?Math.sin(dir)*r()*s*.3:0);x.moveTo(X+e,Y);x.arc(X,Y,e,0,TAU)}
        x.fill()}
      if(!b.fling)P.dab('soft',this.color,q.x,q.y,s,0,.05*al);
      x.globalAlpha=1;P.mark(q.x,q.y,s);return s;
    }
    if(b.kind==='tile'){
      const x=P.sx,w=s*(.86+r()*.12),h=s*(.8+r()*.16),lj=(r()-.5)*(toHsl(this.color)[1]>45?20:13);
      x.save();x.translate(q.x,q.y);x.rotate(dir+(r()-.5)*.16);
      const k=()=>(r()-.5)*s*.1,A=[-w/2+k(),-h/2+k()],B=[w/2+k(),-h/2+k()],C=[w/2+k(),h/2+k()],D=[-w/2+k(),h/2+k()];
      x.fillStyle=shift(this.color,(r()-.5)*10,0,lj);x.beginPath();x.moveTo(...A);x.lineTo(...B);x.lineTo(...C);x.lineTo(...D);x.closePath();x.fill();
      x.fillStyle=`rgba(255,250,225,${.1+r()*.34})`;x.beginPath();x.moveTo(...A);x.lineTo(...B);x.lineTo(w*.18,-h*.16);x.lineTo(-w*.3,h*.1);x.closePath();x.fill();
      x.strokeStyle='rgba(20,10,0,.28)';x.lineWidth=1.2;x.beginPath();x.moveTo(...B);x.lineTo(...C);x.lineTo(...D);x.stroke();
      x.restore();P.mark(q.x,q.y,s);return s;
    }
    if(b.kind==='mix'||b.kind==='smudge'||b.kind==='erase'){
      const k=P.k,R=s/2,T=P.T,tx=P.tx;
      tx.globalCompositeOperation='copy';
      if(b.kind==='erase')tx.drawImage(P.ground,(q.x-R)*k,(q.y-R)*k,s*k,s*k,0,0,64,64);
      else{
        const L=this.lx;
        if(b.kind==='smudge'){L.globalAlpha=this.n===1?1:lerp(.55,.12,al);L.drawImage(P.art,(q.x-R)*k,(q.y-R)*k,s*k,s*k,0,0,64,64);if(this.n===1)return s}
        else{L.globalAlpha=b.pick;L.drawImage(P.art,(q.x-R)*k,(q.y-R)*k,s*k,s*k,0,0,64,64);L.globalAlpha=b.load;L.fillStyle=this.color;L.fillRect(0,0,64,64)}
        tx.drawImage(this.L,0,0);
      }
      tx.globalCompositeOperation='destination-in';tx.drawImage(tip(b.tip),0,0,64,64);
      const A=P.ax;A.globalAlpha=al;A.drawImage(T,q.x-R,q.y-R,s,s);A.globalAlpha=1;P.mark(q.x,q.y,R+2);return s;
    }
    // stamp
    let col=this.color,x=q.x,y=q.y,ang=b.ang==='rand'?r()*TAU:b.ang==='az'?(q.az!=null?q.az+Math.PI/2:-.6):dir;
    if(b.hj)col=shift(col,((r()*7|0)-3)/3*b.hj,0,((r()*5|0)-2)/2*b.lj);
    if(b.scat){x+=(r()-.5)*s*b.scat*2;y+=(r()-.5)*s*b.scat*2}
    P.dab(b.tip,col,x,y,s,ang,al);return s;
  }
  hairs(){
    const T=this.trail,b=this.b,x=this.P.sx;if(T.length<2)return;
    x.lineCap='round';x.lineJoin='round';
    const n=this.h.length;let sw=0;for(const t of T)sw+=t[2];sw/=T.length;
    const lw=Math.max(1.1,sw/n*1.75);
    for(const h of this.h){
      const run=this.dist/h.len;if(run>1.5)continue;
      let a=b.flow;if(run>.6)a*=clamp(1.5-run,0,1);if(a<.05)continue;
      const path=()=>{let on=false;x.beginPath();for(const t of T){if(t[4]<h.t){on=false;continue}const o=h.u*t[2]/2,X=t[0]-Math.sin(t[3])*o,Y=t[1]+Math.cos(t[3])*o;on?x.lineTo(X,Y):x.moveTo(X,Y);on=true}};
      if(b.ridge){x.lineCap='butt';x.globalAlpha=a*.42*b.ridge;x.strokeStyle=h.d;x.lineWidth=lw*h.w;x.save();x.translate(1.7*b.ridge,2*b.ridge);path();x.stroke();x.restore();x.lineCap='round'}
      x.globalAlpha=a;x.strokeStyle=h.c;x.lineWidth=lw*h.w;path();x.stroke();
      if(b.ridge>.5&&h.j>.35){x.lineCap='butt';x.globalAlpha=a*.3;x.strokeStyle='#fff';x.lineWidth=Math.max(.8,lw*.28);x.save();x.translate(-lw*.25,-lw*.3);path();x.stroke();x.restore();x.lineCap='round'}
    }
    x.globalAlpha=1;this.trail=[T[T.length-1]];
  }
}

/* ---------- the sheet ---------- */
class Painter{
  constructor(k=1,w=1600,h=1200){
    this.k=k;this.w=w;this.h=h;
    for(const n of['art','ground','raw','view','before']){this[n]=mk(w*k,h*k)}
    this.ax=this.art.getContext('2d');this.gx=this.ground.getContext('2d');this.rx=this.raw.getContext('2d');this.vx=this.view.getContext('2d');this.bx=this.before.getContext('2d');
    for(const c of[this.ax,this.gx,this.rx,this.vx]){c.setTransform(k,0,0,k,0,0)}
    this.T=mk(64,64);this.tx=this.T.getContext('2d');
    this.sym=1;this.clip=null;this.vk=1;this.exact=false;this.undos=[];this.redos=[];this.seed=1;this.strokes=null;
  }
  setGround(g){layGround(this.gx,this.w,this.h,g);this.blank()}
  blank(){this.ax.save();this.ax.setTransform(1,0,0,1,0,0);this.ax.drawImage(this.ground,0,0);this.ax.restore();this.undos=[];this.redos=[]}
  mark(x,y,r){for(const d of[this.D,this.F])if(d){d[0]=Math.min(d[0],x-r);d[1]=Math.min(d[1],y-r);d[2]=Math.max(d[2],x+r);d[3]=Math.max(d[3],y+r)}}
  box(d,pad=3){const x=clamp(Math.floor((d[0]-pad)*this.k),0,this.art.width),y=clamp(Math.floor((d[1]-pad)*this.k),0,this.art.height),X=clamp(Math.ceil((d[2]+pad)*this.k),0,this.art.width),Y=clamp(Math.ceil((d[3]+pad)*this.k),0,this.art.height);return X>x&&Y>y?[x,y,X-x,Y-y]:null}
  dab(tp,col,x,y,s,ang,a){
    const c=this.sx,im=tint(tp,col);c.globalAlpha=a;
    if(ang&&tp!=='hard'&&tp!=='soft'){c.save();c.translate(x,y);c.rotate(ang);c.drawImage(im,-s/2,-s/2,s,s);c.restore()}
    else c.drawImage(im,x-s/2,y-s/2,s,s);
    c.globalAlpha=1;this.mark(x,y,s*.72+1);
  }
  begin(b,color,size,op){
    if(this.strokes)this.cancel();
    const inf=()=>[1e9,1e9,-1e9,-1e9];this.D=inf();this.F=inf();this.b=b;this.op=op;
    if(!this.group)this.keep();
    this.buf=b.grain||b.buf||b.kind==='shape';
    this.sx=!this.buf?this.ax:b.grain&&b.kind!=='shape'?this.rx:this.vx;
    this.view.style.opacity=this.buf?op:1;this.view.style.mixBlendMode=b.blend||'normal';
    for(const c of[this.ax,this.rx,this.vx]){c.save();if(this.clip)c.clip(this.clip.path,this.clip.rule||'nonzero')}
    const n=b.kind==='shape'||b.kind!=='erase'?this.sym:this.sym;this.strokes=[];
    for(let i=0;i<n;i++)this.strokes.push(new Stroke(this,b,color,size,this.seed*31+7,i*TAU/n));
    this.seed++;this.color=color;
  }
  move(x,y,p,tl=0,az=null){for(const s of this.strokes)s.add(x,y,p,tl,az)}
  flush(){ // refresh the visible in-progress stroke
    if(!this.strokes||!this.buf)return;
    const b=this.b;
    if(b.kind==='shape'){
      const v=this.vx;v.clearRect(0,0,this.w,this.h);v.fillStyle=this.color;v.beginPath();
      for(const s of this.strokes){s.pts.forEach((p,i)=>i?v.lineTo(p[0],p[1]):v.moveTo(p[0],p[1]));v.closePath()}
      v.fill();if(b.grain)this.tex(v,b.grain,0,0,this.w,this.h);
    }else if(b.grain){
      const q=this.box(this.F);if(q){const k=this.k,[x,y,w,h]=q,v=this.vx;v.save();v.beginPath();v.rect(x/k,y/k,w/k,h/k);v.clip();v.clearRect(x/k,y/k,w/k,h/k);v.drawImage(this.raw,x,y,w,h,x/k,y/k,w/k,h/k);this.tex(v,b.grain,x/k,y/k,w/k,h/k);v.restore()}
    }
    this.F=[1e9,1e9,-1e9,-1e9];
  }
  tex(c,g,x,y,w,h){c.globalCompositeOperation='destination-in';c.fillStyle=c.createPattern(grain(g),'repeat');c.fillRect(x,y,w,h);c.globalCompositeOperation='source-over'}
  end(){
    if(!this.strokes)return;
    for(const s of this.strokes)s.end();this.flush();
    if(this.buf){const q=this.box(this.D),a=this.ax,k=this.k;if(q){const[x,y,w,h]=q;a.globalAlpha=this.op;a.globalCompositeOperation=this.b.blend||'source-over';a.drawImage(this.view,x,y,w,h,x/k,y/k,w/k,h/k);a.globalAlpha=1;a.globalCompositeOperation='source-over'}}
    this.tidy();
    if(this.group)this.group=[Math.min(this.group[0],this.D[0]),Math.min(this.group[1],this.D[1]),Math.max(this.group[2],this.D[2]),Math.max(this.group[3],this.D[3])];
    else this.push(this.D);
  }
  tidy(){for(const c of[this.ax,this.rx,this.vx])c.restore();if(this.buf){const q=this.box(this.D,6);if(q){const k=this.k;for(const c of[this.rx,this.vx])c.clearRect(q[0]/k,q[1]/k,q[2]/k,q[3]/k)}}this.strokes=null;this.view.style.opacity=1;this.view.style.mixBlendMode='normal'}
  cancel(){if(!this.strokes)return;this.tidy();const q=this.box(this.D);if(q&&!this.group)this.put(this.before,q,q[0],q[1])}
  /* history: only the touched rectangle is kept */
  noHistory(){this.keep=()=>{};this.push=()=>{}}
  keep(){this.bx.globalCompositeOperation='copy';this.bx.drawImage(this.art,0,0)}
  put(src,q,sx=0,sy=0){const a=this.ax;a.save();a.setTransform(1,0,0,1,0,0);a.drawImage(src,sx,sy,q[2],q[3],q[0],q[1],q[2],q[3]);a.restore()}
  cut(src,q){const c=mk(q[2],q[3]);c.getContext('2d').drawImage(src,q[0],q[1],q[2],q[3],0,0,q[2],q[3]);return{q,c}}
  push(d){const q=this.box(d);if(!q)return;this.undos.push(this.cut(this.before,q));this.redos=[];let px=0,i=this.undos.length;while(i--){px+=this.undos[i].q[2]*this.undos[i].q[3];if(px>2.2e7&&i<this.undos.length-1){this.undos.splice(0,i+1);break}}}
  startGroup(){this.keep();this.group=[1e9,1e9,-1e9,-1e9]}
  endGroup(){const d=this.group;this.group=null;if(d)this.push(d)}
  back(from,to){const u=from.pop();if(!u)return false;to.push(this.cut(this.art,u.q));this.put(u.c,u.q);return true}
  undo(){return!this.strokes&&this.back(this.undos,this.redos)}
  redo(){return!this.strokes&&this.back(this.redos,this.undos)}
  wipe(){this.keep();this.ax.save();this.ax.setTransform(1,0,0,1,0,0);this.ax.drawImage(this.ground,0,0);this.ax.restore();this.push([0,0,this.w,this.h])}
  prep(s){this.exact=true;this.vk=1;this.was=this.clip;if(s.m)this.clip={path:inside.c[s.m]||(inside.c[s.m]=new Path2D(s.m))}}
  done(){this.clip=this.was;this.exact=false}
  stamp(s){ // a whole prepared stroke at once
    this.prep(s);this.begin(BR[s.b],s.c,s.z,s.o??BR[s.b].op);for(const q of s.p)this.move(q[0],q[1],q[2],s.t||0,s.a??null);this.end();this.done();
  }
}

/* ---------- plays prepared strokes back, a little per frame ---------- */
class Player{
  constructor(P,onEnd){this.P=P;this.onEnd=onEnd}
  play(strokes,secs,before){
    this.stop();this.S=strokes;this.i=0;this.j=0;let tot=0;for(const s of strokes)tot+=s.p.length+3;
    this.rate=secs?tot/secs:Infinity;this.t=0;this.on=true;if(before)before();
    const f=now=>{if(!this.on)return;const dt=this.t?Math.min(.05,(now-this.t)/1e3):.016;this.t=now;
      const t0=performance.now();let bud=this.rate*dt+(this.car||0);
      while(this.i<strokes.length&&bud>=1&&performance.now()-t0<11){
        const s=strokes[this.i];if(this.j===0){this.P.prep(s);this.P.begin(BR[s.b],s.c,s.z,s.o??BR[s.b].op)}
        while(this.j<s.p.length&&bud>=1){const q=s.p[this.j++];this.P.move(q[0],q[1],q[2],s.t||0,s.a??null);bud--}
        if(this.j>=s.p.length){this.P.end();this.P.done();this.i++;this.j=0;bud-=3}
      }
      this.car=isFinite(bud)?clamp(bud,0,1):0;this.P.flush();
      if(this.i>=strokes.length){this.on=false;this.onEnd&&this.onEnd(true)}else requestAnimationFrame(f)};
    requestAnimationFrame(f);
  }
  stop(){if(this.on){this.on=false;if(this.P.strokes){this.P.end();this.P.done()}this.onEnd&&this.onEnd(false)}}
}
