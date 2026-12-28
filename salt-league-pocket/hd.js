/* Salt League Pocket, the high-res look. Swaps the pixel drawing in art.js for smooth drawing. Needs hd_pics.js, loaded only when someone turns this on. */
const HD = (() => {
  'use strict';
  const { hex, mix, mul, css } = Art, cv = Art.cv, PX = { text: Art.text, width: Art.width, wrap: Art.wrap, logo: Art.logo, thing: Art.thing, man: Art.man, park: Art.park, halo: Art.halo }, H = Art.H; let I = null, M = null, ready = null, digits = {};
  const img = s => new Promise((r, j) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => j(new Error('hd picture')); i.src = s; });
  function load() {
    return ready || (ready = new Promise((r, j) => { if (window.HDPICS) return r(); const s = document.createElement('script'); s.src = 'hd_pics.js'; s.onload = () => r(); s.onerror = () => j(new Error('hd_pics')); document.head.appendChild(s); }).then(async () => {
      M = window.HDMETA; const P = window.HDPICS, L = await Promise.all(Object.keys(P.img).map(async k => [k, await img(P.img[k])])); I = Object.fromEntries(L); await Promise.all(Object.entries(P.font).map(async ([n, u]) => { const f = new FontFace(n, `url(${u})`); await f.load(); document.fonts.add(f); })); window.HDPICS.img = null;
    }).catch(e => { ready = null; throw e; }));
  }
  /* ---------- lettering ---------- */
  const F = { s: ['14.3px SaltText', 10], m: ['21px SaltHead', 15], l: ['35.4px SaltHead', 25] }, ws = new Map(); let mc = null;
  const width = (f, s) => { s = String(s); const k = f + s; let w = ws.get(k); if (w !== undefined) return w; if (!mc) mc = cv(4, 4).getContext('2d'); if (ws.size > 4000) ws.clear(); mc.font = F[f][0]; w = Math.min(mc.measureText(s).width, PX.width(f, s)); ws.set(k, w); return w; };
  function text(x, f, s, X, Y, col, o = {}) {
    s = String(s); if (!s) return 0; const w = width(f, s); if (o.a === 'c') X -= w / 2; else if (o.a === 'r') X -= w; x.font = F[f][0]; x.textBaseline = 'alphabetic'; x.textAlign = 'left'; const b = Y + F[f][1], mw = w + .5;
    if (o.out) { x.lineJoin = 'round'; x.strokeStyle = o.out; x.lineWidth = f === 'l' ? 4.2 : 3; x.strokeText(s, X, b, mw); } if (o.sh) { x.fillStyle = o.sh; if (o.out) { x.strokeStyle = o.sh; x.strokeText(s, X, b + 1.6, mw); x.strokeStyle = o.out; x.strokeText(s, X, b, mw); } else x.fillText(s, X, b + 1, mw); } x.fillStyle = col; x.fillText(s, X, b, mw); return w;
  }
  const wrap = (f, s, w) => { const L = []; let c = ''; for (const q of String(s).split(' ')) { const t = c ? c + ' ' + q : q; if (width(f, t) > w && c) { L.push(c); c = q; } else c = t; } if (c) L.push(c); return L; };
  const logo = (x, t, X, Y, z = 0) => { const s = ATLAS.sizes[z], i = ATLAS.logo[t], n = [352, 160, 80][z], y = [0, 352, 512][z]; x.drawImage(I.logos, i * 352, y, n, n, X, Y, s, s); };
  const thing = (x, n, X, Y) => { const q = ATLAS.things[n], a = M.things[n]; x.drawImage(I.things, a[0], a[1], a[2], a[3], X, Y, q[2], q[3]); return q; };
  /* ---------- players ---------- */
  let cache = new Map(), used = 0; const scratch = cv(8, 8), sx = scratch.getContext('2d', { willReadFrequently: true });
  const number = n => { if (digits[n]) return digits[n]; const c = cv(64, 32), x = c.getContext('2d', { willReadFrequently: true }); x.font = '34px SaltHead'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.fillText(n, 32, 28, 60); const d = x.getImageData(0, 0, 64, 32).data, o = new Float32Array(2048); for (let i = 0; i < 2048; i++) o[i] = d[i * 4 + 3] / 255; return digits[n] = o; };
  function sprite(sheet, name, p, home, flip) {
    const S = M[sheet], key = sheet + name + (p.id || 'ump') + (home ? 1 : 0) + (flip ? 1 : 0) + Art.time; let c = cache.get(key); if (c) return c; if (used > 14e6) { cache.clear(); used = 0; } const f = S.f[name]; if (!f) throw new Error('no hd sprite ' + sheet + ' ' + name); const [X, Y, w, h, x0, y0] = f;
    if (scratch.width < w || scratch.height < h) { scratch.width = Math.max(scratch.width, w); scratch.height = Math.max(scratch.height, h); } sx.clearRect(0, 0, w, h); sx.drawImage(I[sheet], X, Y, w, h, 0, 0, w, h); const s = sx.getImageData(0, 0, w, h).data, R = p.tm === '_' ? Art.umpKit() : Art.kit(p, home, { hd: 1 }), k = cv(w, h), x = k.getContext('2d'), o = x.createImageData(w, h), d = o.data, N = p.tm === '_' ? null : number(p.n);
    // every shade of every part, worked out once
    const T = new Uint8Array(16 * 32 * 3); for (let i = 0; i < 16; i++) for (let j = 0; j < 32; j++) { const v = Math.min(1, j / 27), a = v < .5 ? mix(mul(R[i][0], .80), R[i][1], v * 2) : mix(R[i][1], R[i][2], (v - .5) * 2); for (let q = 0; q < 3; q++) T[(i * 32 + j) * 3 + q] = i ? a[q] : R[0][1][q]; }
    for (let y = 0; y < h; y++) for (let q = 0; q < w; q++) { const a = (y * w + q) * 4, g = s[a + 1], b = s[a + 2], al = b & 15; if (!al) continue; let A = s[a] >> 4, B = s[a] & 15, m = (b >> 4) / 15; const l = g >> 3; if (A === 12) { let u = (B << 2) | ((g >> 1) & 3); const v = (b >> 4) << 1 | (g & 1); if (flip) u = 63 - u; B = 4; m = N ? 1 - N[v * 64 + u] : 1; } const i = (A * 32 + l) * 3, j = (B * 32 + l) * 3, e = (y * w + (flip ? w - 1 - q : q)) * 4; d[e] = T[i] + (T[j] - T[i]) * m; d[e + 1] = T[i + 1] + (T[j + 1] - T[i + 1]) * m; d[e + 2] = T[i + 2] + (T[j + 2] - T[i + 2]) * m; d[e + 3] = al * 17; }
    x.putImageData(o, 0, 0); used += w * h; const z = S.z; c = { c: k, x: (flip ? S.w - (x0 + w) / z : x0 / z) - (flip ? S.w - S.ax : S.ax), y: y0 / z - S.ay, w: w / z, h: h / z }; cache.set(key, c); return c;
  }
  let shadow = null; const FLIP = [0, 7, 6, 5, 4, 3, 2, 1];
  function man(x, sheet, p, home, fr, dir, X, Y, o = {}) {
    const left = o.flip !== undefined ? o.flip : p.t === 'L', d = dir == null ? '' : left ? FLIP[dir] : dir, glow = p.tm === 'SOS';
    if (!shadow) { shadow = cv(64, 32); const q = shadow.getContext('2d'); q.scale(1, .5); const g = q.createRadialGradient(32, 32, 4, 32, 32, 31); g.addColorStop(0, 'rgba(6,10,30,.62)'); g.addColorStop(.55, 'rgba(6,10,30,.36)'); g.addColorStop(1, 'rgba(6,10,30,0)'); q.fillStyle = g; q.fillRect(0, 0, 64, 64); }
    if (!o.nosh) { const w = sheet === 'far' ? 8 : 15; x.drawImage(shadow, X - w + 1, Y - w * .42, w * 2, w * .9); }
    if (glow) { const r = (sheet === 'far' ? 17 : 32) * (1 + .05 * Math.sin((o.t || 0) * 4 + (p.n || 0))), h = halo(32, '#c8ff2e', Art.time === 'night' ? .62 : Art.time === 'sunset' ? .46 : .34); x.drawImage(h, X - r, Y - (sheet === 'far' ? 9 : 17) - r, r * 2, r * 2); }
    const s = sprite(sheet, (p.tm === '_' ? '' : Art.build(p)) + fr + d, p, home, left); x.drawImage(s.c, X + s.x, Y + s.y, s.w, s.h);
  }
  const halos = {}; function halo(r, col, soft) { const k = r + col + soft; if (halos[k]) return halos[k]; const c = cv(r * 2, r * 2), x = c.getContext('2d'), g = x.createRadialGradient(r, r, 0, r, r, r), q = hex(col).join(','); for (const [a, b] of [[0, 1], [.35, .62], [.65, .24], [1, 0]]) g.addColorStop(a, `rgba(${q},${b * soft})`); x.fillStyle = g; x.fillRect(0, 0, r * 2, r * 2); return halos[k] = c; }
  /* ---------- ballparks, painted by the graphics chip ---------- */
  const VS = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`, FS = `#version 300 es
precision highp float;precision highp int;out vec4 o;uniform vec2 u0;uniform float uS,uH,uSl;uniform float D[5],Hh[5];uniform vec3 G0,G1,DI,WA,CA,SE,AD[6];uniform int PAT,OUT,TM;uniform bool BIG;
const float PI=3.14159265;
float rnd(vec2 q){uvec2 v=uvec2(ivec2(floor(q)))*uvec2(1597334677u,3812015801u);uint n=(v.x^v.y)*1597334677u;return float(n>>8)/16777216.;}
float nz(vec2 q){vec2 i=floor(q),f=q-i;f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 q){return nz(q)*.5+nz(q*2.03+7.)*.27+nz(q*4.1+3.)*.15+nz(q*8.3+1.)*.08;}
vec2 fence(float a){float k=clamp((a+45.)/22.5,0.,4.);int i=min(3,int(k));float f=k-float(i),s=f*f*(3.-2.*f);return vec2(mix(D[i],D[i+1],s),mix(Hh[i],Hh[i+1],f));}
float deg(float x,float y){return atan(x,y)*57.29578;}
bool ins(vec2 p){float r=length(p),a=deg(p.x,p.y);if(abs(a)<=45.)return r<fence(a).x;if(p.y>0.)return abs(p.x)-p.y<62.&&r<fence(clamp(a,-45.,45.)).x+4.;return r<60.;}
vec3 shirt(float v){int i=int(v*8.);return i==0?vec3(.96,.95,.90):i==1?vec3(.91,.79,.63):i==2?vec3(.30,.56,.62):i==3?vec3(.36,.40,.52):i==4?vec3(.85,.28,.24):i==5?vec3(.23,.42,.69):i==6?vec3(.95,.77,.24):vec3(.52,.36,.62);}
vec3 crowd(vec2 c,vec3 seat){vec2 i=floor(c),f=fract(c)-.5;float v=rnd(i),w=rnd(i+91.);vec3 q=seat*(.72+.35*smoothstep(-.5,.5,f.y));q*=1.-.35*smoothstep(.34,.5,abs(f.x));if(v<.74){vec2 j=f+vec2(w-.5,rnd(i+17.)-.5)*.16;float b=length((j-vec2(0,.12))*vec2(1.,1.25));q=mix(q,shirt(fract(v*37.3))*(.70+.35*(-j.x-j.y+.5)),smoothstep(.40,.34,b));float h=length(j+vec2(0,.12));vec3 sk=mix(vec3(.96,.78,.62),vec3(.44,.28,.18),rnd(i+5.));vec3 hr=rnd(i+33.)>.5?shirt(rnd(i+44.)):vec3(.20,.13,.10);q=mix(q,mix(hr,sk,smoothstep(-.02,.06,j.y+.10)),smoothstep(.25,.20,h));}return q;}
vec3 sea(vec2 p,vec3 a,vec3 b,vec3 fo){float n=fbm(p*.05),w=sin(p.y*.42+sin(p.x*.07)*1.6+n*9.),m=fbm(vec2(p.x*.09+40.,p.y*.35));vec3 q=mix(b,a,smoothstep(-.5,.7,w));q*=.93+.16*fbm(p*vec2(.3,1.1));q=mix(q,fo,smoothstep(.86,.97,w)*smoothstep(.46,.60,m)*.85);return q;}
vec3 beyond(vec2 p,float e,float a){float n=fbm(p*.06);
 if(OUT!=2&&OUT!=5&&e<26.&&abs(abs(a)-30.)<11.){float r=e/4.4;if(r<1.)return vec3(.27,.29,.36)*(.8+.3*r);return crowd(vec2((a+90.)*3.1,r),vec3(.36,.38,.46));}
 if(OUT==0)return e<9.?mix(vec3(.62,.56,.44),vec3(.74,.67,.55),fbm(p*.4))*(.8+.03*e):sea(p,vec3(.28,.49,.63),vec3(.22,.41,.56),vec3(.84,.90,.92));
 if(OUT==1){float l=46.+n*10.;if(e>l)return mix(vec3(.92,.96,.95),sea(p,vec3(.25,.57,.71),vec3(.19,.48,.64),vec3(.90,.95,.95)),smoothstep(0.,4.,e-l));float s=sin(p.x*.10+n*9.+p.y*.03);vec3 q=mix(vec3(.82,.69,.47),vec3(.97,.88,.68),smoothstep(-.8,.9,s));return q*(.94+.10*nz(p*1.6));}
 if(OUT==3){if(e<8.){float k=fract(p.x/5.);return mix(vec3(.58,.42,.27),vec3(.68,.50,.33),nz(vec2(p.x*.2,p.y*2.)))*(k<.10?.6:1.);}return sea(p,vec3(.17,.53,.65),vec3(.13,.44,.58),vec3(.76,.92,.91));}
 if(OUT==4){if(e<12.)return vec3(.81,.75,.59)*(.93+.12*nz(p*.8));if(e<17.)return vec3(.92,.85,.68);return sea(p,vec3(.24,.54,.60),vec3(.19,.45,.53),vec3(.80,.97,.76));}
 if(OUT==2){if(a>8.){vec2 g=abs(mod(p+1000.,26.)-13.);float l=min(g.x,g.y);vec3 q=mix(vec3(.56,.58,.63),vec3(.63,.65,.69),fbm(p*.3));return q*(l<.7?.80:1.)*(.96+.08*nz(p*1.7));}float s=(p.x*.5+p.y)/7.,f=fract(s);int i=int(mod(floor(s),4.));vec3 gr=vec3(.38,.56,.28),fl=i==0?vec3(.60,.38,.80):vec3(.78,.50,.88);bool row=i==0||i==2;float d=length(fract(p*.42)-.5);vec3 q=gr*(.80+.35*nz(p*.9));if(row)q=mix(q,fl*(.85+.3*rnd(floor(p*.42))),smoothstep(.46,.30,d));return q;}
 float s=(p.x*.22+p.y)/6.5;int i=int(mod(floor(s),10.));vec3 gr=vec3(.34,.60,.32)*(.80+.35*nz(p*.9)),fl=i==0?vec3(1.,.36,.42):i==2?vec3(1.,.77,.25):i==4?vec3(1.,.54,.28):i==6?vec3(.98,.95,.92):vec3(.89,.36,.70);if((i&1)==1)return gr;vec2 c=fract(p*.40)-.5;float d=length(c);vec3 q=mix(gr,fl*(.86+.26*rnd(floor(p*.40))),smoothstep(.48,.36,d));return mix(q,vec3(1.,.87,.40),smoothstep(.14,.10,d)*.8);}
vec3 shade(vec2 p){float r=length(p),a=deg(p.x,p.y),fa=clamp(a,-45.,45.),ps=uS;vec2 F=fence(fa);vec3 q;float grain=nz(p*ps/2.2)-.5;
 if(ins(p)){float dm=length(p-vec2(0,60.5)),sq=abs(p.x)+abs(p.y-63.6),b=min(min(length(p),length(p-vec2(63.64,63.64))),min(length(p-vec2(0,127.28)),length(p-vec2(-63.64,63.64))));float ap=abs(p.x)-p.y;
  float wob=(fbm(p*.55)-.5)*1.1,dd=max(max(dm-95.,abs(p.x)-p.y-9.),58.-sq);dd=min(dd,b-13.);dd=min(dd,dm-9.);dd=min(dd,max(max(sq-71.,58.-sq),p.y-66.));dd+=wob*.35;
  float tk=min(min(p.y>0.?(F.x-r)-15.:99.,p.y>0.?50.-ap:99.),p.y<=0.?46.-r:99.)+wob;
  float s;if(PAT==0)s=sin((p.x+500.)/22.*PI);else if(PAT==1)s=sin((p.x+p.y+900.)/26.*PI)*sin((p.x-p.y+900.)/26.*PI)*3.;else if(PAT==2)s=sin((a+180.)/7.5*PI);else if(PAT==3)s=sin((p.y+500.+7.*sin(p.x/17.))/20.*PI);else if(PAT==4)s=sin(length(p-vec2(0,200))/21.*PI);else s=sin((p.x+p.y+900.)/25.*PI);
  float bl=nz(vec2(p.x*ps/1.6,p.y*ps/4.5));q=mix(G1,G0,smoothstep(-.18,.18,s));q*=.90+.20*fbm(p*.14)+.13*(bl-.5)+.05*grain;q=mix(q,q*vec3(1.10,1.06,.80),smoothstep(.55,.8,fbm(p*.045+9.))*.5);
  float edge=1.4/ps*2.2;vec3 tr=mix(DI,vec3(.47,.31,.20),.22)*(.90+.18*fbm(p*.35)+.07*grain);if(tk<1.2)q*=mix(.80,1.,clamp(tk/1.2,0.,1.));q=mix(tr,q,smoothstep(-edge,edge,tk));
  float cl=fbm(p*.30),pb=nz(p*ps/2.6+50.);vec3 di=DI*(.86+.30*cl+.09*grain);di=mix(di,DI*.70,smoothstep(.80,.93,pb)*.40);di=mix(di,mix(DI,vec3(1.,.95,.84),.5),smoothstep(.82,.95,nz(p*ps/3.1+20.))*.30);if(dm<9.)di*=.94+.14*(1.-dm/9.)+.05*(p.y-60.5)/9.;if(dd>0.&&dd<1.3&&tk>0.)q*=.80+.20*dd/1.3;q=mix(di,q,smoothstep(-edge,edge,dd));
  float L=max(.36,.62/ps*2.);if(p.y>1.&&r>(BIG?9.:7.)){float l=abs(abs(p.x)-p.y)*.7071;q=mix(q,vec3(.97,.97,.94)*(.93+.10*nz(p*3.)),smoothstep(L+.6/ps,L-.6/ps,l)*(.82+.18*smoothstep(.25,.6,fbm(p*1.7))));}
  float wl=F.x-r;if(p.y>0.&&wl<9.)q*=.72+.28*smoothstep(0.,9.,wl);
 }else{float hW=F.y*.95;if(p.y>0.&&ins(p-vec2(0,hW))){float u=(a+90.)*1.05*(F.x/330.),m=mod(u,9.),up=float(!ins(p-vec2(0,hW-2.4)));float top=0.;for(int i=1;i<=8;i++)if(ins(p-vec2(0,hW*float(i)/8.)))top=max(top,1.-float(i)/8.);int k=int(mod(floor(u/9.)*7.+3.,6.));q=AD[k];float v=0.;for(int i=0;i<12;i++)if(!ins(p-vec2(0,hW*float(i)/12.)))v=float(i)/12.;if(m<.35)q*=.62;else if(m>1.4&&m<7.9){float ln=smoothstep(.10,.06,abs(v-.38))+smoothstep(.055,.03,abs(v-.62))*step(m,2.2+5.*rnd(vec2(floor(u/9.),3.)));q=mix(q,vec3(.97),min(ln,1.)*.82);}q*=.78+.30*(1.-v)+.06*grain;if(up>.5)q=CA*(1.02+.1*grain);}
  else if(p.y>0.&&abs(a)<45.)q=beyond(p,r-F.x,a);
  else{float e=p.y>0.?abs(p.x)-p.y-62.:r-60.,g=e*uSl/3.,sx=(p.y>0.?(p.x>0.?p.x+p.y:p.x-p.y)*.72:atan(p.x,-p.y)*62.)*uSl/3.+900.;if(g<1.)q=g<.45?WA*1.35:WA*(.85+.1*grain);else{float ai=mod(floor(sx),17.);if(ai<1.)q=SE*(1.05+.22*step(.5,fract(g)));else q=crowd(vec2(sx,g),SE);}q*=.86+.14*smoothstep(0.,14.,e);}}
 if(TM==1)q=mix(q,vec3(1.,.54,.33),.16)*vec3(1.05,.94,.90);if(TM==2){q=pow(q,vec3(1.18))*1.04;q=mix(q,vec3(.10,.14,.36),.13)*vec3(.80,.86,1.);bool n=ins(p);float pl=0.;for(int i=0;i<4;i++){float an=float(i)*.62-.93;pl+=exp(-pow(length(p-vec2(sin(an),cos(an))*170.)/120.,2.));}pl+=exp(-pow(length(p-vec2(0,50))/95.,2.));q*=n?.96+.30*min(pl,1.):.66;}
 return q;}
void main(){vec2 c=gl_FragCoord.xy;vec3 s=vec3(0);for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec2 d=(vec2(i,j)-.5)*.5+vec2(j==0?.12:-.12,i==0?-.12:.12);s+=shade(vec2(u0.x+(c.x+d.x)/uS,u0.y-(uH-c.y-d.y)/uS));}o=vec4(clamp(s/4.,0.,1.),1);}`;
  let gl = null, pr = null, gc = null;
  function paint(t, tm, S, x0, y1, W, h, K, big) {
    if (!gc) gc = document.createElement('canvas'); if (!gl || gl.isContextLost()) { gc = document.createElement('canvas'); gl = gc.getContext('webgl2', { antialias: false, preserveDrawingBuffer: true, alpha: false }); if (!gl) throw new Error('no webgl'); pr = gl.createProgram(); for (const [k, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const q = gl.createShader(k); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(q)); gl.attachShader(pr, q); } gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pr)); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); }
    const w = Math.round(W * K), hh = Math.round(h * K); gc.width = w; gc.height = hh; gl.viewport(0, 0, w, hh); gl.useProgram(pr); const lp = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0); const U = n => gl.getUniformLocation(pr, n), pk = Core.PARKS[t], L = Art.LOOK[t], c = h => hex(h).map(v => v / 255), wall = hex(L.wall), cap = hex(L.cap), cl = TEAMS[t].c;
    gl.uniform2f(U('u0'), x0, y1); gl.uniform1f(U('uS'), S * K); gl.uniform1f(U('uSl'), S); gl.uniform1f(U('uH'), hh); gl.uniform1fv(U('D'), pk.d); gl.uniform1fv(U('Hh'), pk.h); gl.uniform3fv(U('G0'), c(L.g[0])); gl.uniform3fv(U('G1'), c(L.g[1])); gl.uniform3fv(U('DI'), c(L.dirt)); gl.uniform3fv(U('WA'), c(L.wall)); gl.uniform3fv(U('CA'), c(L.cap)); gl.uniform3fv(U('SE'), c(L.seat)); gl.uniform3fv(U('AD'), [wall, mix(wall, cap, .5), mul(wall, 1.25), hex(cl.main), mix(wall, [255, 255, 255], .14), hex(cl.dark)].flat().map(v => v / 255));
    gl.uniform1i(U('PAT'), { stripe: 0, check: 1, rad: 2, wave: 3, atom: 4, diag: 5 }[L.pat]); gl.uniform1i(U('OUT'), { sea: 0, dune: 1, pad: 2, bay: 3, dome: 4, flower: 5 }[L.out]); gl.uniform1i(U('TM'), { day: 0, sunset: 1, night: 2 }[tm]); gl.uniform1i(U('BIG'), big ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); const o = cv(w, hh); o.getContext('2d').drawImage(gc, 0, 0); return o;
  }
  const soft = (x, a, b, w, h) => { x.fillStyle = 'rgba(10,14,30,.28)'; x.beginPath(); x.ellipse(a + 1, b + 1.4, w, h, 0, 0, 7); x.fill(); };
  function park(t, tm, S, x0, x1, y0, y1, big) {
    const o = { W: Math.ceil((x1 - x0) * S), H: Math.ceil((y1 - y0) * S) }, K = H.K, flat = () => { H.on = 0; const q = PX.park(t, tm, S, x0, x1, y0, y1, big); H.on = 1; return q; }; let c; try { c = paint(t, tm, S, x0, y1, o.W, o.H, K, big); } catch (e) { console.warn(e.message || e); return flat(); } const x = c.getContext('2d'); x.scale(K, K); const P = (X, Y) => [(X - x0) * S, (y1 - Y) * S], pk = Core.PARKS[t], tint = v => css(tm === 'night' ? mul(hex(v), [.93, .95, 1]) : tm === 'sunset' ? mul(hex(v), [1, .95, .90]) : hex(v));
    for (const k of [1, 2, 3]) { const [a, b] = P(Core.BASE[k][0], Core.BASE[k][1]), r = big ? 6 : 2.6; soft(x, a, b, r, r * .9); for (const [d, q] of [[r * .22, '#b9b4a4'], [0, '#fdfcf5']]) { x.fillStyle = tint(q); x.beginPath(); x.moveTo(a, b - r + d); x.lineTo(a + r, b + d); x.lineTo(a, b + r + d); x.lineTo(a - r, b + d); x.closePath(); x.lineJoin = 'round'; x.lineWidth = r * .25; x.strokeStyle = x.fillStyle; x.stroke(); x.fill(); } }
    { const [a, b] = P(0, 60.5), w = big ? 10 : 3.2, h = big ? 2.8 : 1; x.fillStyle = tint('#fdfcf5'); x.beginPath(); x.roundRect(a - w / 2, b, w, h, .5); x.fill(); } const [a, b] = P(0, 0);
    if (big) { x.strokeStyle = tint('#f6f4ea'); x.lineWidth = 1.5; for (const s of [-1, 1]) { const l = s < 0 ? a - 39 : a + 13; x.strokeRect(l + .75, b - 25.25, 24.5, 44.5); } const pl = d => { x.beginPath(); x.moveTo(a - 9, b - 5 + d); x.lineTo(a + 9, b - 5 + d); x.lineTo(a + 9, b + 4 + d); x.lineTo(a, b + 13 + d); x.lineTo(a - 9, b + 4 + d); x.closePath(); x.fill(); }; x.fillStyle = 'rgba(30,20,10,.4)'; pl(1.6); x.fillStyle = tint('#b4b0a2'); pl(.8); x.fillStyle = tint('#ffffff'); pl(0); }
    else { x.fillStyle = tint('#ffffff'); x.beginPath(); x.moveTo(a - 1.6, b - 1); x.lineTo(a + 1.6, b - 1); x.lineTo(a + 1.6, b + .6); x.lineTo(a, b + 2); x.lineTo(a - 1.6, b + .6); x.fill(); const fr = x.fillRect.bind(x); x.fillRect = (X, Y, w, h) => { if (w > 14 || h > 14 && w > 3) return fr(X, Y, w, h); x.beginPath(); x.roundRect(X, Y, w, h, Math.min(w, h) * .42); x.fill(); }; Art.features(x, t, tm, P, S, pk); delete x.fillRect; if (Art.features.hd) Art.features.hd(x); }
    let fans = null; return { c, x0, y1, S, get fans() { return fans || (fans = flat().fans); }, W: o.W, H: o.H };
  }
  const NEW = { text, width, wrap, logo, thing, man, park, halo };
  function set(on, K) { H.on = on ? 1 : 0; H.K = K || 4; Object.assign(Art, on ? NEW : PX); cache.clear(); used = 0; ws.clear(); }
  return { load, set, get on() { return !!H.on; } };
})();
