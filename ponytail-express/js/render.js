/* RENDER: a software road-raster engine. Low resolution, whole pixels, one palette table per distance band. */
'use strict';
const h3=h=>{const v=parseInt(h.slice(1),16);return[v>>16,v>>8&255,v&255]};
const mk=o=>({sky:o.sky.map(h3),amb:o.amb,fog:h3(o.fog),fd:o.fd,sun:h3(o.sun||'#fff4d0'),sel:o.sel==null?.3:o.sel,sr:o.sr||12,st:o.st||0,win:o.win||0,head:o.head||0,cl:h3(o.cl||'#ffffff'),ca:o.ca==null?1:o.ca,mt:h3(o.mt||'#8a90b0')});
/* time of day. sky runs top to horizon. fd is haze thickness. */
const ENV={
 predawn:mk({sky:['#141a44','#2c3470','#6a5490','#d88a8a'],amb:[.46,.46,.72],fog:'#7a6494',fd:.0016,sel:-.12,st:.6,win:.7,head:.7,cl:'#5a5088',mt:'#3a3a6c'}),
 dawn:mk({sky:['#3a5aa8','#7a8ac8','#f0b0a0','#ffdc98'],amb:[.9,.78,.8],fog:'#f0bca0',fd:.0014,sun:'#fff0b0',sel:.05,sr:15,win:.3,head:.1,cl:'#ffd0b8',mt:'#9a80a8'}),
 day:mk({sky:['#1f78d8','#3c98ea','#7cc4f4','#d0ecf4'],amb:[1,1,.98],fog:'#b8dcee',fd:.0010,sun:'#fffbe0',sel:.42,sr:11,cl:'#ffffff',mt:'#8aa4cc'}),
 golden:mk({sky:['#3c6cb8','#8a9ac8','#f8c080','#ffe08a'],amb:[1.06,.90,.72],fog:'#f8c88c',fd:.0013,sun:'#fff6c8',sel:.16,sr:17,cl:'#ffe0b0',mt:'#a88898'}),
 sunset:mk({sky:['#3a2c78','#8a3c88','#f0645c','#ffc050'],amb:[.92,.66,.70],fog:'#e87868',fd:.0014,sun:'#fff0a0',sel:.045,sr:24,win:.45,head:.25,cl:'#f07878',mt:'#6a3c74'}),
 dusk:mk({sky:['#161a4a','#3a2c70','#8a4080','#f08a68'],amb:[.52,.44,.70],fog:'#7a4878',fd:.0015,sun:'#ffb060',sel:-.03,sr:24,st:.4,win:.85,head:.75,cl:'#6a4080',mt:'#342860'}),
 night:mk({sky:['#060818','#0c1232','#1a2050','#38346c'],amb:[.30,.32,.56],fog:'#1c1e48',fd:.0015,sel:-.3,st:1,win:1,head:1,cl:'#24264e',mt:'#141836'}),
 fog:mk({sky:['#2a3048','#363c54','#444a60','#50566a'],amb:[.36,.38,.52],fog:'#4a5066',fd:.0105,sel:-.3,win:1,head:.9,cl:'#444a60',ca:0,mt:'#4a5066'}),
 stars:mk({sky:['#03040f','#070b26','#101a48','#2c3a78'],amb:[.36,.40,.68],fog:'#28306a',fd:.0008,sel:-.3,st:1.6,win:1,head:1,cl:'#8a94c8',ca:0,mt:'#1a2452'})};
function mixEnv(a,b,t){if(t<=0||a===b)return a;if(t>=1)return b;const m=(x,y)=>Array.isArray(x)?x.map((v,i)=>m(v,y[i])):lerp(x,y,t),o={};for(const k in a)o[k]=m(a[k],b[k]);return o}

const NL=16,VIEW=760;
/* ground colours by theme: verge a/b, tarmac a/b, edge */
const TH={
 city:{g:['#7fae54','#76a54e'],r:['#6c6a78','#686674'],e:'#cfc4b4',w:'#bdb2a4'},
 canyon:{g:['#d2ac68','#caa35f'],r:['#7c7680','#77717b']},suburb:{g:['#8fae5c','#86a555'],r:['#827c84','#7d777f']},city5:{g:['#b0a890','#a89f88'],r:['#85808a','#7f7a84']},
 coast:{g:['#a8b468','#9fab60'],r:['#7e7a84','#79757f']},pass:{g:['#8a9a5c','#809054'],r:['#74727e','#6f6d79']},grass:{g:['#dcb85e','#d3ae56'],r:['#7c7680','#77717b']},orchard:{g:['#a88a58','#9e8050'],r:['#807a82','#7b757d']},desert:{g:['#d8a878','#d09f70'],r:['#7c7680','#77717b']}};
TH.city5.k=1;
const R={W:0,H:0,cv:null,
 init(cv){this.cv=cv;this.x=cv.getContext('2d',{alpha:false});for(const k in TH){const t=TH[k];t.G=t.g.map(C);t.Rr=t.r.map(C);t.E=C(t.e||'#c8bca8');t.Wk=C(t.w||'#bdb2a4')}this.cWht=C('#f4f0e8');this.cYel=C('#f0b832');this.cSea=[C('#2f8fb8'),C('#2a86b0')];this.cSand=C('#ecd49c');this.cShad=C('#241c38');this.lut=new Uint32Array(NL*MAXC);this.env=ENV.day;this.crev=-1;this.clip=new Int16Array(400);this.P=[];for(let i=0;i<220;i++)this.P.push({x:0,y:0,s:0,z:0});this.mount=null},
 size(cssW,cssH){const port=cssH>cssW,short=port?224:226,k=Math.max(1,Math.min(cssW,cssH)/short);let w=Math.round(cssW/k),h=Math.round(cssH/k);w=clamp(w,200,620);h=clamp(h,200,560);w&=~1;if(w===this.W&&h===this.H)return;this.W=w;this.H=h;this.port=port;this.cv.width=w;this.cv.height=h;this.img=this.x.createImageData(w,h);this.b=new Uint32Array(this.img.data.buffer);this.f=port?196:234;this.hor0=port?Math.round(h*.40):Math.round(h*.42);this.camH=2.6;this.CZ=7.2;this.ppm=this.f/this.CZ;this.sky=new Uint32Array(w*(h+80));this.crev=-1},
 /* palette for this moment: one row per distance band */
 setEnv(e){this.env=e;const L=this.lut;for(let l=0;l<NL;l++){const z=(l/15)*(l/15)*VIEW,fg=1-Math.exp(-z*e.fd*1.5),hd=e.head*clamp(1-(z-14)/95,0,1);const ar=Math.max(e.amb[0],lerp(e.amb[0],1.0,hd*.78)),ag=Math.max(e.amb[1],lerp(e.amb[1],.93,hd*.78)),ab=Math.max(e.amb[2],lerp(e.amb[2],.78,hd*.7));
   for(let i=1;i<PAL.n;i++){const c=PAL.rgb[i],m=PAL.em[i];let r=c[0]*ar,g=c[1]*ag,b=c[2]*ab,k=fg;if(m===1){r=c[0];g=c[1];b=c[2];k=fg*.5}else if(m===2){r=lerp(r,255,e.win);g=lerp(g,206,e.win);b=lerp(b,118,e.win);k=fg*(1-.35*e.win)}r+=(e.fog[0]-r)*k;g+=(e.fog[1]-g)*k;b+=(e.fog[2]-b)*k;L[l*MAXC+i]=0xff000000|(b>255?255:b)<<16|(g>255?255:g)<<8|(r>255?255:r)}}
  this.crev=PAL.rev;
  const W=this.W,h=this.hor0+60,S=e.sky,st=22;for(let y=0;y<h;y++){const t=clamp(y/this.hor0,0,1),q=t*3,i=Math.min(2,q|0);const lv=(i+(q-i))*st/3;for(let x=0;x<W;x++){const u=clamp((Math.floor(lv+BAYER[(y&3)*4+(x&3)]))/st*3,0,3),j=Math.min(2,u|0),k=u-j,a=S[j],b=S[j+1];this.sky[y*W+x]=0xff000000|(a[2]+(b[2]-a[2])*k)<<16|(a[1]+(b[1]-a[1])*k)<<8|(a[0]+(b[0]-a[0])*k)}}},
 lv(z){return z<=0?0:Math.min(15,Math.sqrt(z/VIEW)*15+.35|0)},
 span(y,a,b,c){a=a<0?0:a|0;b=b>this.W?this.W:b|0;const o=y*this.W,B=this.b;for(let x=a;x<b;x++)B[o+x]=c},
 /* scaled sprite: sx is where its anchor sits, sy the ground line */
 blit(s,sx,sy,sc,l,clipY,flip,o){const k=sc/s.ppm,base=s.base||0,w=s.w*k,h=s.h*k;if(w<1||h<1)return;let x0=Math.round(sx-(flip?s.w-s.ax:s.ax)*k),y0=Math.round(sy-h+base*k);const x1=x0+Math.max(1,Math.round(w)),y1=y0+Math.max(1,Math.round(h)),W=this.W,ye=Math.min(y1,clipY,this.H),L=o&&o.lut||this.lut,lo=l*MAXC,B=this.b,iw=s.w/(x1-x0),ih=s.h/(y1-y0),d=s.d;if(x1<=0||x0>=W||y0>=ye)return;const xa=Math.max(0,x0),xb=Math.min(W,x1);for(let y=Math.max(0,y0);y<ye;y++){const sr=((y-y0+.5)*ih|0)*s.w,row=y*W;for(let x=xa;x<xb;x++){let u=(x-x0+.5)*iw|0;if(flip)u=s.w-1-u;const c=d[sr+u];if(c)B[row+x]=L[lo+c]}}},
 shadow(sx,sy,w,h,clipY){const W=this.W;for(let y=Math.max(0,Math.floor(sy-h));y<Math.min(sy+h,clipY,this.H);y++){const k=Math.sqrt(Math.max(0,1-((y+.5-sy)/h)**2))*w;for(let x=Math.max(0,Math.round(sx-k));x<Math.min(W,sx+k);x++)if((x+y)&1){const i=y*W+x,c=this.b[i];this.b[i]=0xff000000|(c>>1&0x7f7f7f)}}},
 fill(p,c,c2,clipY){let a=1e9,b=-1e9;for(const q of p){a=Math.min(a,q[1]);b=Math.max(b,q[1])}const W=this.W;for(let y=Math.max(0,Math.ceil(a-.5));y<Math.min(b,clipY,this.H);y++){let l=1e9,r=-1e9;const Y=y+.5;for(let i=0;i<p.length;i++){const A=p[i],B=p[(i+1)%p.length];if((A[1]<=Y)!==(B[1]<=Y)){const x=A[0]+(Y-A[1])/(B[1]-A[1])*(B[0]-A[0]);l=Math.min(l,x);r=Math.max(r,x)}}if(r<l)continue;const q=(y&1)?c2:c,o=y*W;for(let x=Math.max(0,Math.round(l));x<Math.min(W,Math.round(r));x++)this.b[o+x]=q}},
 /* flat face looking at the camera */
 face(t,x0,x1,yTop,yBot,u0,ulen,l,clipY,dark){if(x1<x0){const q=x0;x0=x1;x1=q}const w=x1-x0;if(w<1)return;const W=this.W,h=yBot-yTop,lo=l*MAXC,L=this.lut;for(let y=Math.max(0,Math.round(yTop));y<Math.min(yBot,clipY,this.H);y++){const v=clamp((y+.5-yTop)/h*t.h|0,0,t.h-1)*t.w;for(let x=Math.max(0,Math.round(x0));x<Math.min(W,Math.round(x1));x++){const u=((u0+(x-x0)/w*ulen)*TP|0)%t.w,c=t.d[v+u];if(c){let q=L[lo+c];if(dark)q=0xff000000|((q>>>1&0x7f7f7f)+(q>>>2&0x3f3f3f));this.b[y*W+x]=q}}}},
 /* one 5 m slice of wall running along the road */
 slice(w,a,b,clipY,l){const x0=a.x+w.x*a.s,x1=b.x+w.x*b.s,t=w.t,W=this.W;const y0=a.y,y1=b.y;
  if(w.cap){const dep=(w.dep||1)*Math.sign(w.x);if(!w.thin){const xo=x0+dep*a.s,sc=a.s;if(w.house&&w.roof){const top=y0-w.h*sc,rc=ramp(w.roof),mid=(x0+xo)/2;this.face(t,x0,xo,top,y0,1,Math.abs(dep),l,clipY,1);this.fill([[x0,top],[xo,top],[mid,top-2.3*sc]],this.lut[l*MAXC+t.d[t.w*4+2]],this.lut[l*MAXC+t.d[t.w*4+2]],clipY)}else this.face(t,x0,xo,y0-w.h*sc,y0,0,Math.abs(dep),l,clipY,1)}else this.face(t,x0-.2*a.s,x0+.2*a.s,y0-w.h*a.s,y0,0,.4,l,clipY,1)}
  if(w.house&&w.roof){const e0=y0-w.h*a.s,e1=y1-w.h*b.s,d=(w.dep/2)*Math.sign(w.x),rc=ramp(w.roof),ov=.5*Math.sign(w.x);this.fill([[x0-ov*a.s,e0+.15*a.s],[x1-ov*b.s,e1+.15*b.s],[x1+d*b.s,e1-2.3*b.s],[x0+d*a.s,e0-2.3*a.s]],this.lut[l*MAXC+rc[2]],this.lut[l*MAXC+rc[3]],clipY)}
  const dir=Math.sign(x1-x0);if(dir===0||(w.x<0?dir<0:dir>0)&&!w.thin)return;const n=Math.abs(x1-x0),lo=l*MAXC,L=this.lut,B=this.b;const xs=Math.min(x0,x1),xe=Math.max(x0,x1);for(let x=Math.max(0,Math.round(xs));x<Math.min(W,Math.round(xe));x++){const k=clamp((x+.5-x0)/(x1-x0),0,1),iz=lerp(1/a.z,1/b.z,k),z=1/iz,u=((w.u+(z-a.z))*TP|0)%t.w,s=lerp(a.s,b.s,k),yb=lerp(y0,y1,k),yt=yb-w.h*s,st=t.h/(yb-yt);let y=Math.max(0,Math.round(yt));const ye=Math.min(Math.round(yb),clipY,this.H);for(;y<ye;y++){const c=t.d[clamp((y+.5-yt)*st|0,0,t.h-1)*t.w+u];if(c)B[y*W+x]=L[lo+c]}}},

 backdrop(st,horY,heading){const W=this.W,H=this.H,e=this.env,sh=horY-this.hor0;for(let y=0;y<Math.min(H,horY+30);y++){const sy=clamp(y-sh,0,this.hor0+58);this.b.set(this.sky.subarray(sy*W,sy*W+W),y*W)}
  const F=this.f,cx=W/2,wrap=a=>{a=(a+Math.PI)%(2*Math.PI);if(a<0)a+=2*Math.PI;return a-Math.PI};const rgb=(c,k)=>0xff000000|Math.min(255,c[2]*k)<<16|Math.min(255,c[1]*k)<<8|Math.min(255,c[0]*k);
  if(e.st>.05){for(let i=0;i<150;i++){const a=wrap(hs(i)*6.283-heading),x=cx+a*F|0,y=horY-6-hs(i+500)*(horY-4)|0;if(x<0||x>=W||y<0||y>=horY)continue;if(hs(i+900)>e.st*.8)continue;const tw=(i%7===0&&(st.t*3+i|0)%5===0);this.b[y*W+x]=rgb(i%5===0?[255,220,180]:[220,230,255],(tw?.5:1)*clamp(e.st,0,1)*(.55+.45*hs(i+77)))}}
  if(st.comet)this.comet(cx+wrap(st.comet-heading)*F,horY-st.cometEl*F,st.t);
  if(e.sel>-.12){const a=wrap(st.sunAz-heading),sx=cx+a*F,sy=horY-e.sel*F,r=e.sr;const s=e.sun;for(let y=Math.max(0,sy-r*2.6|0);y<Math.min(horY,sy+r*2.6);y++)for(let x=Math.max(0,sx-r*2.6|0);x<Math.min(W,sx+r*2.6);x++){const d=Math.hypot(x+.5-sx,y+.5-sy)/r;if(d<1)this.b[y*W+x]=rgb([255,lerp(s[1],s[1]*.86,clamp((y-sy)/r*.5+.5,0,1)),lerp(s[2],s[2]*.45,clamp((y-sy)/r*.5+.5,0,1))],1);else if(d<2.6&&BAYER[(y&3)*4+(x&3)]<(2.6-d)*.36){const i=y*W+x,c=this.b[i];this.b[i]=0xff000000|((c>>16&255)*3+s[2]>>2)<<16|((c>>8&255)*3+s[1]>>2)<<8|((c&255)*3+s[0]>>2)}}}
  if(e.ca>.02&&st.clouds!==0){const c1=rgb(e.cl,1),c2=rgb(e.cl.map((v,i)=>lerp(v,e.sky[1][i],.35)),1);for(let i=0;i<13;i++){const a=wrap(hs(i+40)*6.283-heading+st.t*.0016*(1+i%3)),X=cx+a*F,Y=horY*(.16+hs(i+60)*.62),w=22+hs(i+80)*48;if(X<-90||X>W+90)continue;for(let y=-7;y<4;y++){const k=y<0?1-(-y/8)**1.7:1-(y/5)*.45,ww=w*Math.max(0,k)*(.6+.22*Math.sin(y*1.9+i*2));const yy=Y+y|0;if(yy<0||yy>=horY)continue;for(let x=Math.max(0,X-ww+Math.sin(y+i)*6|0);x<Math.min(W,X+ww+Math.cos(y*1.3+i)*7);x++){if(BAYER[(yy&3)*4+(x&3)]<e.ca*(.9-.07*Math.abs(y)))this.b[yy*W+x]=y>0?c2:c1}}}}
  // ridges
  const rid=st.ridge||[];for(const q of rid){const m=q.sea?null:e.mt,k=q.k==null?.5:q.k,col=[0,1,2].map(i=>lerp((q.tint?q.tint[i]*e.amb[i]:m[i]),e.fog[i],q.haze)),c=rgb(col,1),c2=rgb(col,.9),c3=rgb(col,1.1);if(q.city){this.skyline(q,horY,cx+wrap(q.city-heading)*F,c,c2);continue}
   for(let x=0;x<W;x++){const a=heading+(x-cx)/F;const h=q.h(a);const yt=Math.round(horY-h*F),dh=q.h(a+.012)-h;for(let y=Math.max(0,yt);y<Math.min(H,horY+30);y++)this.b[y*W+x]=y===yt?c3:(dh>0.0005?BAYER[(y&3)*4+(x&3)]<.75:BAYER[(y&3)*4+(x&3)]<.2)?c2:c}}
  if(st.marks)for(const m of st.marks){const x=cx+wrap(m.a-heading)*F,h=m.h*F;if(x<-150||x>W+150)continue;const c=rgb(e.mt.map((v,i)=>lerp(v*.72+(i===0?18:0),e.fog[i],m.haze)),1),c2=rgb(e.mt.map((v,i)=>lerp(v*.6+(i===0?14:0),e.fog[i],m.haze)),1),w=m.w*F;for(let X=Math.max(0,x-w|0);X<Math.min(W,x+w);X++){const u=(X-x)/w,hh=h*Math.pow(Math.max(0,1-u*u),1.3)*(1+.05*Math.sin(X*.7)+.06*Math.sin(X*.23));for(let y=Math.max(0,horY-hh|0);y<Math.min(H,horY+30);y++)this.b[y*W+X]=u>.05&&((X+y)&1)?c2:c}const top=horY-h|0;if(!m.cross)continue;for(let k=1;k<6;k++)if(x>1&&x<W-2&&top-k>=0)this.b[(top-k)*W+(x|0)]=rgb([250,244,230],Math.max(.6,e.amb[0]));if(x>2&&x<W-3&&top>5)for(const q of[-1,1])this.b[(top-4)*W+(x|0)+q]=rgb([250,244,230],Math.max(.6,e.amb[0]))}
  for(const o of st.air||[]){const a=wrap(o.a-heading),x=cx+a*F;this.blit(o.s,x,horY-o.el*F,o.k*o.s.ppm,o.l==null?3:o.l,H,o.f)}},
 skyline(q,horY,X,c,c2){const W=this.W,on=this.env.win;for(let i=0;i<46;i++){const u=(i/45-.5),x=X+u*210,w=4+hs(i+q.seed)*8|0,h=(8+hs(i+q.seed+50)*40*Math.exp(-u*u*14))*(q.k||1)|0;if(x<-14||x>W)continue;for(let y=Math.max(0,horY-h);y<horY+20;y++)for(let k=0;k<w;k++){const xx=x+k|0;if(xx>=0&&xx<W)this.b[y*W+xx]=on>.3&&(y&1)&&(k&1)&&hs(i*31+y*7+k)<.4*on?0xff78d0ff:k>w-3?c2:c}}},
 comet(x,y,t){const W=this.W;for(let i=0;i<150;i++){const k=i/150,w=1.2+k*13;for(let j=-w;j<=w;j++){if(BAYER[((i)&3)*4+((j+64)&3)]>(1-k)*(1-Math.abs(j)/w*.7)*.95)continue;const X=x+i*.72-j*.55|0,Y=y-i*.62-j*.7|0;if(X<0||X>=W||Y<0||Y>=this.H)continue;const b=1-k;this.b[Y*W+X]=0xff000000|(170+85*b)<<16|(150+100*b)<<8|(120+135*b)}}for(let v=-4;v<=4;v++)for(let u=-4;u<=4;u++)if(u*u+v*v<15+Math.sin(t*3)*2){const X=x+u|0,Y=y+v|0;if(X>=0&&X<W&&Y>=0&&Y<this.H)this.b[Y*W+X]=0xffffffff}},

 /* draw the world. cam: {s, x}, st: scene state */
 world(T,cam,st){if(PAL.rev!==this.crev)this.setEnv(this.env);const W=this.W,H=this.H,F=this.f,i0=clamp(Math.floor(cam.s/SEG),0,T.s.length-2),fr=cam.s/SEG-i0,S=T.s,P=this.P,b0=S[i0],hd=b0.hd+(S[i0+1].hd-b0.hd)*fr;
  const cy=T.y_(cam.s+4)+this.camH+(cam.dy||0),slope=(T.y_(cam.s+34)-T.y_(cam.s))/34,horY=clamp(Math.round(this.hor0+slope*F*.55+(cam.shake||0)),20,H-40);
  this.horY=horY;this.cy=cy;
  this.backdrop(st,horY,hd);
  const N=Math.min(Math.floor(VIEW/SEG*(this.env.fd>.006?.42:1)),S.length-i0-1);let th=-(b0.c*SEG)*fr*.5,xo=0,maxy=H;const horT=this.hor0+slope*F*.0;
  // haze floor so no gaps show at the horizon
  {const e=this.env.fog,c=0xff000000|e[2]<<16|e[1]<<8|e[0];for(let y=horY;y<H;y++)this.span(y,0,W,c)}
  const pitch=horY-this.hor0;
  let n=0;for(;n<=N;n++){const g=S[i0+n],p=P[n];let z=(n-fr)*SEG;if(n===0)z=0;const zz=Math.max(z,1.15);p.z=zz;p.s=F/zz;const gy=n===0?T.y_(cam.s):g.y;p.x=W/2+(xo-cam.x)*p.s;p.y=horY+(cy-gy)*p.s-0;p.i=i0+n;th+=g.c*SEG*(n===0?(1-fr):1);xo+=Math.tan(clamp(th,-1.35,1.35))*SEG*(n===0?(1-fr):1);if(Math.abs(p.x)>W*60)break}
  const M=n-1;this.M=M;this.i0=i0;
  for(n=1;n<=M;n++){const a=P[n-1],b=P[n],g=S[i0+n-1];this.clip[n]=maxy;const y1=Math.min(maxy,Math.ceil(a.y)),y0=Math.max(0,Math.ceil(b.y));if(y0>=y1)continue;const l=this.lv(b.z),lo=l*MAXC,L=this.lut,t=TH[g.th==='city'&&!g.nm?'city':g.th]||TH.canyon,bd=(i0+n-1>>1)&1,gc=L[lo+t.G[bd]],rc=L[lo+t.Rr[(i0+n-1>>2)&1]],wh=L[lo+this.cWht],ye=L[lo+this.cYel],iy=1/((a.y-b.y)||1);
   for(let y=y0;y<y1;y++){const k=(y+.5-b.y)*iy,cx=lerp(b.x,a.x,k),s=lerp(b.s,a.s,k),hw=g.hw*s;this.span(y,0,W,gc);
    if(g.th==='city'){if(g.x){this.span(y,0,W,rc);this.span(y,cx-hw,cx+hw,rc)}else{const sw=3.1*s,cb=Math.max(1,.22*s);this.span(y,cx-hw-sw,cx+hw+sw,L[lo+t.Wk]);if(((i0+n)%2===0)&&k<.12)this.span(y,cx-hw-sw,cx+hw+sw,L[lo+t.E]);this.span(y,cx-hw-cb,cx+hw+cb,L[lo+t.E]);this.span(y,cx-hw,cx+hw,rc);if(g.zb&&s>2.2){const m=1.15*s;for(let q=cx-hw+m*.4;q<cx+hw-m*.4;q+=m)this.span(y,q,q+Math.max(1,m*.5),wh)}else{const lw=Math.max(1,.13*s);if(!g.one){if(s>1){this.span(y,cx-lw*1.8,cx-lw*.6,ye);this.span(y,cx+lw*.6,cx+lw*1.8,ye)}if(g.ln>=4&&((i0+n)&3)<2&&s>1.2)for(const q of[-3.6,3.6])this.span(y,cx+q*s-lw/2,cx+q*s+lw/2+.5,wh)}else if(((i0+n)&3)<2&&s>1.2)for(let q=1;q<g.ln;q++){const X=cx+(q-g.ln/2)*(g.hw*2-1)/g.ln*s;this.span(y,X-lw/2,X+lw/2+.5,wh)}}}}
    else{const D=g.rd||[[0,g.hw]];
     const road=(o,w,ln,rev)=>{const c=cx+o*s,h=w*s,lw=Math.max(1,.15*s);this.span(y,c-h,c+h,rc);const e=(w-ln*1.8)*s*.85;this.span(y,c-h+e-lw,c-h+e+lw*.3,rev?wh:ye);this.span(y,c+h-e-lw*.3,c+h-e+lw,rev?ye:wh);if(((i0+n)&3)<2&&s>.9)for(let q=1;q<ln;q++){const X=c+(q-ln/2)*3.6*s;this.span(y,X-lw/2,X+lw/2+.5,wh)}if((i0+n)%4===0&&k<.1*(1+0)&&s>6){this.span(y,c-h,c-h+e*.5,L[lo+t.E])}};
     if(g.opp)road(-(g.hw*2+1.4),g.hw,g.ln,1);for(const q of D)road(q[0],q[1],g.ln,0)}}
   maxy=Math.min(maxy,y0)}
  // far to near: walls, scenery, cars
  const buckets=st.bk;for(n=M;n>=1;n--){const a=P[n-1],b=P[n],g=S[i0+n-1],cl=this.clip[n],l=this.lv(b.z);if(a.s<.28)continue;if(n===1&&st.mid){st.mid();st.mid=null}
   for(const w of g.wl)this.slice(w,a,b,cl,l);
   if(n===2&&st.mid){st.mid();st.mid=null}
   for(const o of g.sp){if(o.gone)continue;const s=o.sig?S_sig(o.sig):o.s,X=a.x+o.x*a.s;if(o.mk){const bob=Math.sin(st.t*6)*.25;this.blit(s,X,a.y-(1.9+bob)*a.s,a.s*(o.k||1),0,cl);continue}if(!o.wide&&!(o.k>1)&&a.s>1.4&&o.solid)this.shadow(X,a.y,.8*a.s,.16*a.s,cl);this.blit(s,X,a.y,a.s*(o.k||1),l,cl,o.f)}
   const q=buckets&&buckets.get(i0+n-1);if(q)for(const c of q.sort((u,v)=>v.s-u.s)){const k=clamp(c.s/SEG-(i0+n-1),0,1),z=lerp(a.z,b.z,k),s=F/z,x=(lerp((a.x-W/2)/a.s,(b.x-W/2)/b.s,k))*s+W/2+c.x*s,y=lerp(a.y,b.y,Math.min(1,(1/z-1/a.z)/((1/b.z-1/a.z)||1)));if(c.draw){c.draw(x,y,s,cl,l);continue}this.shadow(x,y,c.w*.62*s,.34*s,cl);const an=(x-W/2)/W,vw=an<-.16?1:an>.16?-1:0;this.blit(trafSpr(c.kind,c.ci,c.dir<0,c.dir<0?-vw:vw),x,y-(c.hop||0)*s,s,Math.min(l,15),cl)}}
  if(st.mid)st.mid()},
 show(){this.x.putImageData(this.img,0,0)}};
const hs=n=>{n=Math.imul(n+11|0,0x27d4eb2d);n^=n>>>15;n=Math.imul(n,0x85ebca6b);n^=n>>>13;return(n>>>0)/4294967296};
const S_sig=m=>S.sig[m.st==null?2:m.st];
/* ridge lines: each is a height in radians for a compass angle */
const rdg=(seed,base,amp,fq)=>{const t=new Float32Array(1024);for(let i=0;i<1024;i++){const a=i/1024*6.2832;let v=0;for(let k=1;k<9;k++)v+=Math.sin(a*k*fq+seed*k*1.7+hs(seed*k)*6)*(1/Math.pow(k,.85));t[i]=Math.max(.002,base+amp*v*.42+(hs(i+seed)-.5)*amp*.10)}return a=>{let u=a/6.2832*1024;u=((u%1024)+1024)%1024;const i=u|0,f=u-i;return t[i]+(t[(i+1)&1023]-t[i])*f}};
/* The real skyline by compass: Baldy to the northwest, the San Bernardinos north, San Gorgonio east, San Jacinto southeast, the Santa Anas southwest. */
const PEAKS=[[318,.105,16],[345,.07,14],[12,.085,18],[38,.09,16],[74,.112,13],[106,.10,10],[128,.045,18],[214,.07,17],[240,.045,16],[272,.02,20]];
const rough=rdg(8,0,.02,5),rough2=rdg(19,.022,.016,6);
const RIDGE={riverside:[{haze:.5,h:a=>{const d=((a*57.2958)%360+360)%360;let v=.022;for(const p of PEAKS){let u=Math.abs(d-p[0]);if(u>180)u=360-u;v=Math.max(v,p[1]*Math.exp(-u*u/(2*p[2]*p[2])))}return v+rough(a)*.55}},{haze:.2,h:rough2}]};
/* nearby hills you can steer by: name, lon, lat, height m, half-width m, cross on top */
const HILLS=[['Mt. Rubidoux',-117.3925,33.9835,120,430,1],['Box Springs Mtn',-117.285,33.968,520,2300,0],['Sugarloaf',-117.318,33.985,240,1000,0],['La Loma Hills',-117.352,34.036,170,900,0],['Blue Mountain',-117.302,34.024,420,1500,0],['Jurupa Mtns',-117.445,34.038,330,2600,0],['Pedley Hills',-117.47,33.995,170,1500,0],['Arlington Mtn',-117.44,33.893,260,1900,0],['Norco Hills',-117.535,33.915,190,1300,0]].map(h=>({n:h[0],p:[(h[1]+117.409)*92320,(33.97-h[2])*110900],h:h[3],w:h[4],cross:h[5]}));
function hillMarks(x,z){const o=[];for(const m of HILLS){const dx=m.p[0]-x,dz=m.p[1]-z,d=Math.hypot(dx,dz);if(d<m.w*.8||d>16000)continue;o.push({a:Math.atan2(dx,-dz),h:Math.min(.2,m.h/d*1.25),w:Math.min(1.1,m.w/d*1.1),haze:clamp(d/16000,.08,.6),cross:m.cross,d})}return o.sort((a,b)=>b.d-a.d)}
