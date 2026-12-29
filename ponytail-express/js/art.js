/* ART: the convertible, the crew, traffic, trees, signs and Riverside's buildings. All drawn in code, all original. */
'use strict';
const INK='#1a1026';
const ring=(z,wb,wm,wt,y0,y1,y2)=>[[-wb,y0,z],[-wm,y1,z],[-wt,y2,z],[wt,y2,z],[wm,y1,z],[wb,y0,z]];
const PAINTS=[['Pool blue','#1fa9b8','#127a90'],['Golden hour','#f0ac20','#b06f12'],['Bougainvillea','#e0407e','#982258'],['Navel orange','#f0702a','#a8401c'],['Night drive','#3a3658','#22203c'],['Cream soda','#f0e2c4','#b89a78']];

/* ---- hair and heads ---- */
function chain(m,pts,r0,r1,mat){for(let i=0;i<pts.length;i++){const k=i/(pts.length-1||1),r=lerp(r0,r1,k);m.ball(pts[i][0],pts[i][1],pts[i][2],r,r*.95,r*1.05,mat[i%mat.length],6)}}
/* w is wind 0..1, f is the flutter phase */
function headPenny(m,x,y,z,w,f){const H='#e9bd58',H2='#d39b3a',S='#f0b890';
 m.box(x-.05,x+.05,y-.3,y-.1,z-.04,z+.05,S);
 m.ball(x,y,z,.175,.2,.185,S,8);m.ball(x,y+.035,z-.035,.198,.205,.195,H,8);m.box(x-.19,x+.19,y+.02,y+.14,z+.1,z+.185,H);
 for(const s of[-1,1]){m.box(x+s*.055-.022,x+s*.055+.022,y-.03,y+.015,z+.165,z+.192,'=#2b5fc0');
  m.ball(x+s*.18,y+.17,z-.04,.06,.065,.06,'#b8742a',6);const P=[];const n=10;for(let i=0;i<n;i++){const k=i/(n-1),a=Math.sin(f*Math.PI*2-k*4.4+s*.6)*(.03+.13*k)*(.3+w);P.push([x+s*(.24+k*(.20+.34*w)-(1-w)*k*k*.12),y+.21+w*(.17*Math.sin(k*2.2)-.10*k*k)-(1-w)*(k*.78-.12*Math.sin(k*3.1))+a,z-.05-k*(.10+.30*w)])}for(const [ox,oy,oz,q,mt] of[[0,.03,0,0,H],[.02,-.045,.02,.12,H2],[-.01,-.01,-.05,-.1,'#f4d078']])for(let i=0;i<n;i++){const k=i/(n-1),r=(.055+.055*Math.sin(Math.min(1,k*1.5+.25)*Math.PI*.62))*(k>.6?1-(k-.6)*1.9:1),sp=1+k*1.8;m.ball(P[i][0]+s*ox*sp,P[i][1]+oy*sp+Math.sin(f*6.283-k*6+q*30)*.03*k*w,P[i][2]+oz,r,r,r*1.05,mt,6)}}}
function headYuki(m,x,y,z,w,f){const H='#dfb068',H2='#b98544',S='#f2bc98',R='#e0407e';
 m.box(x-.05,x+.05,y-.3,y-.1,z-.04,z+.05,S);
 m.ball(x,y,z,.175,.2,.185,S,8);m.ball(x,y+.03,z-.035,.2,.21,.2,H,8);m.box(x-.19,x+.19,y+.02,y+.14,z+.1,z+.185,H);
 for(const s of[-1,1])m.box(x+s*.055-.022,x+s*.055+.022,y-.03,y+.015,z+.165,z+.192,'=#2b5fc0');
 for(let i=0;i<9;i++){const a=(i/8-.5)*Math.PI*1.1;m.ball(x+Math.sin(a)*.195,y+.075+.05*Math.cos(a),z-.05-.135*Math.cos(a),.05,.05,.05,i%2?H2:H,6)}
 const P=[];for(let i=0;i<7;i++){const k=i/6;P.push([x+.12+k*.10+Math.sin(f*Math.PI*2-k*3)*.05*k*(.4+w),y-.03-k*.36*(1-w*.55)+Math.cos(f*Math.PI*2-k*3)*.03*k*w,z-.17-k*.22*w])}chain(m,P,.075,.05,[H,H2]);
 for(const s of[-1,1]){const a=Math.sin(f*Math.PI*2+s)*.05*w;m.ball(x+.17+s*.07,y+.05+.02*s+a,z-.17,.065,.04,.03,R,6);m.box(x+.15+s*.03,x+.18+s*.03,y-.16+a,y+.03,z-.2-.1*w,z-.17-.1*w,R)}
 m.ball(x-.2,y-.1,z,.02,.045,.02,'=#e8ecf4',5);m.ball(x+.2,y-.1,z,.02,.045,.02,'=#e8ecf4',5)}
function crew(M,who,X,drive,w,f){const m=new Model(),x=0,K=1.3,y=.98,z=0,pen=who==='penny',shirt=pen?'#e0a626':'#f2f0f4',vest=pen?'#5a3222':'#ef7fa8';
 m.loft([[-.34,.2],[-.02,.17]].map(([dz,k])=>[[x-.21,.35,z+dz+.1],[x-.23,.62,z+dz+.1],[x-.13,.76,z+dz+.1],[x+.13,.76,z+dz+.1],[x+.23,.62,z+dz+.1],[x+.21,.35,z+dz+.1]]),vest);
 for(const s of[-1,1]){m.ball(x+s*.215,.66,z-.03,.085,.1,.09,shirt,6);const hx=drive?s*.13:s*.24,hy=drive?.66:(s>0?.72:.45),hz=drive?z+.42:z+.1;for(let i=1;i<=4;i++){const k=i/4;m.ball(lerp(x+s*.22,hx,k)+(drive?s*.06*Math.sin(k*3.14):0),lerp(.6,hy,k)-(drive?.05*Math.sin(k*3.14):0),lerp(z,hz,k),.058,.058,.06,k>.8?'#f0b890':shirt,5)}}
 if(pen){for(const s of[-1,1])m.tri([x+s*.03,.8,z-.13],[x+s*.24,.68,z-.13],[x+s*.05,.62,z-.16],'#f0c040');const cs=['#c8452c','#2f6fc4','#f0c040','#f2ead8'];m.ball(x,.76,z,.115,.05,.11,'#c8452c',6);for(let i=0;i<6;i++){const k=i/5;m.ball(x+.02+Math.sin(f*Math.PI*2-k*3+1)*.05*(k+.2),.74+w*k*.07-(1-w)*k*.28+Math.cos(f*6.283-k*3.4)*.045*k,z-.14-k*.34*w,.05,.045,.05,cs[i%4],5)}headPenny(m,x,y,z,w,f)}
 else{m.box(x-.12,x+.12,.72,.79,z-.12,z+.08,'#ef7fa8');headYuki(m,x,y,z,w,f)}
 for(const t of m.t)M.t.push([...t.slice(0,3).map(p=>[p[0]*K+X,(p[1]-.35)*K+.5,p[2]*K-.12]),t[3]])}

/* ---- the convertible: a made-up 1986 roadster, long nose, wide tail ---- */
function roadster(o){const m=new Model(),B=o.paint[1],B2=o.paint[2],DK='#2a2434',CR='#ead9b8',CH='#c8ccd8';
 // tail, then nose
 m.loft([ring(-2.1,.80,.93,.86,.34,.55,.74),ring(-1.9,.84,.97,.86,.3,.56,.80),ring(-1.25,.86,.98,.80,.28,.6,.86),ring(-.78,.86,.96,.80,.28,.6,.85)],B);
 m.loft([ring(.62,.86,.94,.80,.28,.58,.82),ring(1.3,.84,.95,.80,.28,.58,.78),ring(1.95,.8,.90,.76,.3,.5,.62),ring(2.2,.7,.78,.66,.34,.44,.52)],B);
 for(const s of[-1,1]){const a=s*.76,b=s*.955;m.box(Math.min(a,b),Math.max(a,b),.28,.8,-.8,.64,B);m.box(s*.96-.012,s*.96+.012,.5,.535,-2,2.0,B2);m.box(s*.9-.1,s*.9+.1,.78,.815,-.8,.62,B);
  m.wheel(s*.85,.33,-1.34,.34,.26,'#241f2c',CH);m.wheel(s*.85,.33,1.36,.33,.24,'#241f2c',CH);
  // shoulder hump behind each seat
  m.loft([ring(-1.7,.05,.06,.04,.7,.78,.8),ring(-1.2,.2,.22,.14,.7,.84,.9),ring(-.82,.24,.25,.18,.7,.86,.94)].map(r=>r.map(p=>[p[0]+s*.4,p[1],p[2]])),B);
  m.box(s*.4-.24,s*.4+.24,.35,.97,-.72,-.52,CR);
  m.box(s*1.06-.09,s*1.06+.09,.86,.99,.5,.6,B2,{back:'=#a8d4e8'});m.box(s*.99-.05,s*.99+.05,.84,.9,.5,.58,DK)}
 m.box(-.8,.8,.3,.36,-.8,.64,DK);m.box(-.78,.78,.55,.82,.5,.66,'#5a3a2c');
 // windshield frame
 for(const s of[-1,1])m.quad([s*.8,.82,.66],[s*.84,.82,.66],[s*.72,1.2,.38],[s*.67,1.2,.38],CH);m.box(-.72,.72,1.18,1.235,.35,.4,CH);
 // tail panel: a dark band, lamps, plate, bumper, pipes
 m.box(-.86,.86,.47,.675,-2.13,-2.06,'#1c1824');const on=o.brake?'!#ff5638':'!#b4182c',mid=o.brake?'!#ffc0a0':'!#e03a3a';
 for(const s of[-1,1]){for(let i=0;i<3;i++){const x=s*(.42+i*.155);m.box(x-.065,x+.065,.5,.65,-2.16,-2.12,on);m.box(x-.035,x+.035,.55,.6,-2.17,-2.15,mid)}m.box(s*.86-.05,s*.86+.05,.5,.65,-2.15,-2.1,'!#ffa02c');m.ball(s*.5,.29,-2.12,.06,.05,.06,CH,6)}
 m.box(-.9,.9,.33,.46,-2.2,-2.02,B2);m.box(-.9,.9,.445,.465,-2.21,-2.1,CH);m.box(-.21,.21,.5,.655,-2.18,-2.12,'=#f2ead8');
 // plate says 9
 const n='=#20307a';m.box(-.05,.05,.62,.64,-2.19,-2.17,n);m.box(-.05,-.025,.575,.64,-2.19,-2.17,n);m.box(-.05,.05,.572,.59,-2.19,-2.17,n);m.box(.025,.05,.515,.64,-2.19,-2.17,n);m.box(-.04,.05,.515,.532,-2.19,-2.17,n);
 // nose lamps for when we spin
 for(const s of[-1,1])m.box(s*.55-.15,s*.55+.15,.46,.56,2.12,2.2,'!#ffe9b0');
 return m}
/* a round, cheerful economy ragtop with a wheezy four in the back */
function dumpling(o){const m=new Model(),B=o.paint[1],B2=o.paint[2],DK='#2a2434',CR='#ead9b8',CH='#d4d8e2';
 const hump=(z,w,y0,y,r)=>{const p=[];for(let i=0;i<=8;i++){const a=Math.PI*(1-i/8);p.push([Math.cos(a)*w,y0+Math.pow(Math.sin(a),r||.8)*(y-y0),z])}return p};
 m.loft([hump(-1.98,.34,.42,.55),hump(-1.88,.5,.38,.74),hump(-1.6,.6,.34,.92),hump(-1.2,.64,.32,1.02),hump(-.78,.66,.32,1.02)],B);
 m.loft([hump(.6,.64,.32,.98),hump(1.1,.6,.32,.94),hump(1.55,.52,.34,.80),hump(1.85,.36,.4,.6)],B);
 for(const s of[-1,1]){const a=s*.56,b=s*.68;m.box(Math.min(a,b),Math.max(a,b),.32,.95,-.8,.62,B);m.box(s*.68-.015,s*.68+.015,.62,.66,-.8,.62,CH);m.box(s*.72-.1,s*.72+.1,.26,.34,-.8,.7,DK);
  m.ball(s*.68,.44,-1.3,.2,.4,.52,B2,9);m.ball(s*.67,.44,1.3,.2,.38,.5,B2,9);m.wheel(s*.72,.3,-1.32,.31,.2,'#241f2c',CH);m.wheel(s*.72,.3,1.32,.31,.2,'#241f2c',CH);
  m.ball(s*.68,.62,-1.76,.075,.13,.06,o.brake?'!#ff5638':'!#c81c30',7);m.ball(s*.68,.72,-1.75,.05,.05,.05,'!#ffa02c',6);m.ball(s*.6,.62,1.74,.12,.12,.08,'!#ffe9b0',7);m.ball(s*.22,.3,-2.02,.045,.045,.09,CH,5);
  m.box(s*.33-.2,s*.33+.2,.35,.98,-.74,-.56,CR);m.ball(s*.8,1.02,.5,.085,.08,.05,CH,6)}
 // folded top behind the seats, engine lid slats
 m.box(-.62,.62,.98,1.1,-1.12,-.78,'#c8b48c',{top:'#e0cfa8'});for(let i=0;i<4;i++)m.box(-.26,.26,.78-i*.035,.795-i*.035,-1.83-i*.02,-1.72,DK);
 m.box(-.6,.6,.3,.36,-.8,.62,DK);m.box(-.58,.58,.7,.96,.48,.62,B2);
 for(const s of[-1,1])m.quad([s*.6,.95,.6],[s*.64,.95,.6],[s*.58,1.36,.5],[s*.54,1.36,.5],CH);m.box(-.57,.57,1.34,1.39,.48,.52,CH);
 for(const z of[-2.08,1.98])m.box(-.74,.74,.36,.44,z-.04,z+.04,CH);for(const x of[-.4,.4])m.box(x-.03,x+.03,.3,.56,-2.14,-2.08,CH);
 plate(m,.52,-2.03);return m}
/* a light little sports roadster: small, low, all corners */
function kumquat(o){const m=new Model(),B=o.paint[1],B2=o.paint[2],DK='#2a2434',CR='#ead9b8',CH='#c8ccd8';
 m.loft([ring(-1.92,.56,.70,.62,.34,.5,.66),ring(-1.78,.68,.80,.68,.28,.54,.76),ring(-1.2,.74,.84,.66,.26,.56,.84),ring(-.7,.72,.80,.64,.26,.56,.82)],B);
 m.loft([ring(.58,.72,.80,.64,.26,.54,.80),ring(1.2,.72,.82,.66,.26,.54,.76),ring(1.7,.64,.74,.60,.28,.48,.62),ring(1.95,.46,.56,.44,.32,.42,.5)],B);
 for(const s of[-1,1]){const a=s*.64,b=s*.80;m.box(Math.min(a,b),Math.max(a,b),.27,.78,-.72,.6,B);m.wheel(s*.72,.3,-1.22,.31,.22,'#241f2c',CH);m.wheel(s*.72,.3,1.24,.31,.21,'#241f2c',CH);
  m.box(s*.36-.21,s*.36+.21,.32,.94,-.68,-.5,DK);m.ball(s*.36,1.0,-.86,.15,.13,.05,CH,7);m.ball(s*.36,.98,-.88,.115,.11,.05,'#8a4a3c',7);m.box(s*.9-.08,s*.9+.08,.84,.95,.44,.52,B2,{back:'=#a8d4e8'});
  m.ball(s*.52,.55,-1.88,.15,.075,.07,o.brake?'!#ff5638':'!#c81c30',7);m.ball(s*.52,.55,-1.93,.06,.035,.03,o.brake?'!#ffc0a0':'!#ffa02c',5);m.ball(s*.42,.56,1.82,.12,.07,.06,'!#ffe9b0',6)}
 m.ball(.44,.28,-1.95,.055,.05,.07,CH,6);m.box(-.6,.6,.3,.36,-.72,.6,DK);m.box(-.6,.6,.55,.8,.44,.6,DK);m.box(-.58,.58,.80,.88,-1.12,-.72,'#3a3440');
 for(const s of[-1,1])m.quad([s*.62,.8,.6],[s*.66,.8,.6],[s*.58,1.18,.36],[s*.54,1.18,.36],DK);m.box(-.58,.58,1.16,1.21,.33,.38,DK);m.box(-.74,.74,.3,.4,-1.98,-1.86,B2);plate(m,.5,-1.97);return m}
function plate(m,y,z){m.box(-.17,.17,y-.07,y+.07,z-.03,z,'=#f2ead8');const n='=#20307a',q=z-.05;m.box(-.045,.045,y+.035,y+.055,q,z-.03,n);m.box(-.045,-.02,y-.005,y+.055,q,z-.03,n);m.box(-.045,.045,y-.008,y+.01,q,z-.03,n);m.box(.02,.045,y-.055,y+.055,q,z-.03,n);m.box(-.035,.045,y-.055,y-.038,q,z-.03,n)}
const MODELS=[{b:dumpling,x:.33,y:.05,box:[-1.6,.98]},{b:kumquat,x:.36,y:-.05,box:[-1.45,.80]},{b:roadster,x:.4,y:0,box:[-1.5,.82]}];
function buildCar(o){const M=MODELS[o.car],m=M.b(o),L=o.driver==='penny'?['penny','yuki']:['yuki','penny'],c=new Model();c.wheel(-M.x,.8,.36,.17,.03,'#2a2434');crew(c,L[0],-M.x,true,o.wind,o.flap);crew(c,L[1],M.x,false,o.wind,(o.flap+.37)%1);for(const t of c.t)m.t.push([...t.slice(0,3).map(p=>[p[0],p[1]+M.y,p[2]]),t[3]]);
 if(o.box){const [z,y]=M.box;m.box(-.28,.28,y,y+.2,z-.22,z+.22,'#fff4e8',{top:'#ffe0ec'});for(const [q,e,d] of[[.29,0,.23],[.21,.2,.17],[.12,.36,.1]])m.box(-q,q,y+e,y+e+.045,z-d,z+d,'#ef7fa8');m.box(-.2,.2,y+.2,y+.36,z-.16,z+.16,'#fff4e8',{top:'#ffe0ec'});m.box(-.11,.11,y+.36,y+.5,z-.09,z+.09,'#fff4e8',{top:'#ef7fa8'})}return m}
const CARC=new Map();
function carSpr(st){const k=[st.car,st.paint[0],st.driver,st.wind>.5?1:0,st.fr,st.yaw,st.roll||0,st.brake?1:0,st.ppm,st.box?1:0].join();let s=CARC.get(k);if(s)return s;if(CARC.size>420)CARC.clear();
 s=bake(buildCar({car:st.car,paint:st.paint,driver:st.driver,wind:st.wind>.5?1:.08,flap:st.fr/5,brake:st.brake,box:st.box}),{ppm:st.ppm,dist:7.2,camH:2.6,w:4.6,h:3.2,lift:1.0,yaw:st.yaw,roll:st.roll||0});CARC.set(k,s);return s}

/* ---- traffic ---- */
const TCOL=['#c43c34','#e8e2d2','#3c64a4','#8a6a44','#4c8a5a','#d8b04a','#7c8494','#a84a7c','#c8743c','#4a4658'];
function traffic(kind,col,front){const m=new Model(),D='#2a2434',G='#3a5468',CH='#c8ccd8',lamps=(z,w,y,k)=>{for(const s of[-1,1]){m.box(s*w-.13,s*w+.13,y,y+.16,z-.05,z,k?'!#d82c34':'=#d82c34')}},heads=(z,w,y)=>{for(const s of[-1,1])m.box(s*w-.14,s*w+.14,y,y+.17,z,z+.05,'!#ffeebc')},
 wh=(zs,r,w)=>{for(const z of zs)for(const s of[-1,1])m.wheel(s*w,r,z,r,.24,'#241f2c',CH)};
 if(kind==='sedan'||kind==='wagon'||kind==='hatch'){const L=kind==='hatch'?1.85:2.25,wg=kind==='wagon',h=kind==='hatch'?1.4:1.42;
  m.loft([ring(-L,.76,.84,.8,.36,.6,.84),ring(-L+.2,.8,.88,.82,.3,.6,.92),ring(L*.4,.8,.88,.82,.3,.6,.92),ring(L-.1,.78,.86,.78,.32,.58,.8),ring(L,.74,.8,.74,.36,.55,.74)],col);
  const a=wg?-L+.1:kind==='hatch'?-L+.15:-L+.75,b=wg?-L+.35:a+.55;m.loft([ring(a,.8,.76,.72,.9,.95,wg?1.3:.98),ring(b,.8,.72,.66,.9,1.15,h),ring(L*.12,.8,.72,.66,.9,1.15,h),ring(L*.42,.8,.76,.74,.88,.9,.94)],G);m.box(-.68,.68,h-.02,h+.04,b-.05,L*.12+.05,col);
  if(wg){for(const s of[-1,1])m.box(s*.87-.02,s*.87+.02,.5,.8,-L+.2,L*.5,'#8a5a34');m.box(-.7,.7,.5,.62,-L-.03,-L,'#8a5a34');for(const s of[-1,1])m.box(s*.55-.03,s*.55+.03,h+.04,h+.12,-L+.4,0,CH);m.box(-.45,.45,h+.08,h+.34,-1.5,-.4,'#7a4a3a',{top:'#94604a'})}
  m.box(-.84,.84,.36,.5,-L-.1,-L+.05,CH);m.box(-.2,.2,.52,.64,-L-.12,-L,'=#e8dcc0');lamps(-L-.03,.62,.62);heads(L,.58,.56);m.box(-.8,.8,.34,.46,L-.02,L+.1,CH);m.box(-.4,.4,.56,.7,L-.02,L+.04,D);wh([-L*.62,L*.62],.32,.78)}
 if(kind==='pickup'){m.box(-.9,.9,.5,1.0,-2.5,-.2,col,{top:D});m.box(-.78,.78,.98,1.02,-2.4,-.3,D);m.loft([ring(-.25,.88,.92,.88,.45,.8,1.05),ring(1.6,.88,.92,.86,.45,.8,1.02),ring(2.4,.82,.88,.82,.45,.75,.92)],col);m.loft([ring(-.22,.84,.78,.72,1,1.2,1.66),ring(.7,.84,.78,.7,1,1.2,1.66),ring(1.2,.84,.82,.8,1,1.02,1.05)],G);m.box(-.74,.74,1.64,1.72,-.25,.72,col);
  for(const [x,z] of[[-.45,-2],[.1,-1.9],[.5,-2.1],[-.2,-1.5],[.35,-1.2],[-.5,-1]])m.ball(x,1.08,z,.27,.24,.27,'#f08a24',6);lamps(-2.52,.76,.68);m.box(-.88,.88,.42,.55,-2.65,-2.5,CH);heads(2.4,.66,.66);m.box(-.88,.88,.42,.55,2.4,2.52,CH);wh([-1.5,1.55],.38,.8)}
 if(kind==='van'){m.loft([ring(-2.3,.88,.96,.84,.42,1.0,1.98),ring(1.3,.88,.96,.84,.42,1.0,1.98),ring(2.1,.88,.94,.86,.42,.9,1.15),ring(2.3,.84,.9,.84,.42,.8,1.05)],col);m.box(-.66,.66,1.25,1.75,-2.34,-2.28,G);m.quad([-.76,1.2,2.14],[.76,1.2,2.14],[.72,1.86,1.42],[-.72,1.86,1.42],G);for(const s of[-1,1]){m.box(s*.95-.02,s*.95+.02,.86,1.0,-2.2,2,'#f0c86a');m.box(s*.95-.025,s*.95+.025,.72,.86,-2.2,2,'#d8743c');m.box(s*.92-.02,s*.92+.02,1.3,1.7,.5,1.3,G)}lamps(-2.33,.78,.86);m.box(-.9,.9,.4,.54,-2.42,-2.28,CH);heads(2.3,.66,.7);m.box(-.9,.9,.4,.54,2.28,2.4,CH);wh([-1.5,1.5],.36,.82)}
 if(kind==='semi'||kind==='citrus'){const T=kind==='citrus'?'#f2e6c4':'#d8dce4';if(!front){m.box(-1.25,1.25,1.05,3.95,-4,4,T,{side:T});m.box(-.02,.02,1.1,3.9,-4.03,-3.99,D);for(const s of[-1,1]){m.box(s*.6-.03,s*.6+.03,1.15,3.85,-4.04,-4,'#9aa0b0');m.box(s*1.1-.1,s*1.1+.1,3.75,3.86,-4.05,-4,'!#ffa02c')}
   if(kind==='citrus'){m.ball(0,2.6,-4,.78,.78,.06,'#f0862a',10);m.ball(.25,3.36,-4.05,.3,.14,.05,'#4c9a4a',6);m.box(-1.24,1.24,1.2,1.45,-4.03,-4,'#4c8a5a')}else m.box(-1.24,1.24,2.2,2.6,-4.03,-4,col);
   m.box(-1.2,1.2,.75,1.05,-4,3.5,D);m.box(-1.15,1.15,.5,.62,-4.1,-4,'!#d8b030');lamps(-4.05,.95,.78,1);wh([-3.4,-2.4],.5,1.0)}
  else{m.box(-1.25,1.25,1.05,3.95,-5,1.2,T);m.box(-1.2,1.2,.7,2.9,1.4,3.6,col);m.box(-1.0,1.0,1.95,2.7,3.58,3.63,G);m.box(-.62,.62,.85,1.8,3.6,3.68,CH);for(let i=0;i<5;i++)m.box(-.55,.55,.95+i*.17,1.01+i*.17,3.67,3.7,D);heads(3.62,.92,.95);m.box(-1.2,1.2,.55,.85,3.6,3.8,CH);for(const s of[-1,1])m.box(s*1.3-.06,s*1.3+.06,1.2,3.7,1.3,1.45,CH);wh([2.9],.5,1.0)}}
 if(kind==='bus'){m.box(-1.25,1.25,.45,3.0,-5,5,'#ece6d6',{top:'#ffffff'});for(const s of[-1,1]){m.box(s*1.25-.02,s*1.25+.02,1.6,2.5,-4.6,4.6,G);m.box(s*1.25-.02,s*1.25+.02,1.15,1.4,-5,5,'#2f7fc4')}m.box(-1.26,1.26,1.15,1.4,-5.02,-4.9,'#2f7fc4');m.box(-1.0,1.0,1.7,2.5,-5.03,-5,G);m.box(-1.1,1.1,1.5,2.5,5,5.03,G);m.box(-.8,.8,2.62,2.88,5,5.04,'!#ffb040');lamps(-5.03,1,.8,1);heads(5,1,.7);wh([-3.4,3.2],.5,1.02)}
 if(kind==='patrol'){return traffic2(m,front)}
 return m}
function traffic2(m){const K='#2c2a3c',W='#f0f0f0',L=2.3;m.loft([ring(-L,.76,.84,.8,.36,.6,.84),ring(-L+.2,.8,.88,.82,.3,.6,.92),ring(L*.4,.8,.88,.82,.3,.6,.92),ring(L,.74,.8,.74,.36,.55,.74)],K);m.box(-.89,.89,.35,.86,-.7,.8,W);m.loft([ring(-1.5,.8,.76,.72,.9,.95,.98),ring(-.95,.8,.72,.66,.9,1.15,1.42),ring(.3,.8,.72,.66,.9,1.15,1.42),ring(1,.8,.76,.74,.88,.9,.94)],'#3a5468');m.box(-.68,.68,1.4,1.46,-1,.35,W);m.box(-.55,-.06,1.46,1.6,-.45,-.2,'!#ff3844');m.box(.06,.55,1.46,1.6,-.45,-.2,'!#3a6cff');for(const s of[-1,1]){m.box(s*.62-.13,s*.62+.13,.62,.78,-L-.05,-L,'!#d82c34');m.box(s*.58-.14,s*.58+.14,.56,.73,L,L+.05,'!#ffeebc');for(const z of[-1.4,1.4])m.wheel(s*.78,.32,z,.32,.24,'#241f2c','#c8ccd8')}m.box(-.84,.84,.36,.5,-L-.1,-L+.05,'#c8ccd8');return m}
const DIM={sedan:[1.8,4.5,2.4],wagon:[1.8,4.5,2.6],hatch:[1.8,3.7,2.4],pickup:[1.9,5,2.8],van:[2,4.6,3],semi:[2.6,10,5.2],citrus:[2.6,10,5.2],bus:[2.6,10,4.2],patrol:[1.8,4.6,2.6]};
const TC=new Map();
function trafSpr(kind,ci,front,view){const k=kind+ci+(front?'f':'r')+view;let s=TC.get(k);if(!s){const big=DIM[kind][1]>8;s=bake(traffic(kind,TCOL[ci],front),{ppm:big?15:24,dist:big?26:14,camH:2.6,w:DIM[kind][0]+(big?3:2.4),h:DIM[kind][2]+(big?1:1),lift:big?.6:.5,yaw:(front?Math.PI:0)+view*(big?.12:.16)});TC.set(k,s)}return s}

/* ---- plants ---- */
function foliage(s,blobs,rp,r,dots){for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){let b=-1;for(const [cx,cy,R] of blobs){const u=(x-cx)/R,v=(y-cy)/R,d=u*u+v*v;const e=1+(BAYER[(y&3)*4+(x&3)]-.5)*.22;if(d<e){const l=.62-.42*u*.8-.55*v-.25*d;if(l>b)b=l}}if(b>-1){const q=clamp(Math.floor(b*4+(r()-.5)*1.5),0,4);s.px(x,y,dots&&r()<.022&&b>.2?dots[r()*dots.length|0]:rp[q])}}}
function tree(o){const r=rng(o.seed),p=o.ppm||12,s=new Spr(o.w*p,o.h*p,p),tk=ramp(o.trunk||'#6a4a38'),cx=s.w/2,tw=Math.max(2,(o.tw||.4)*p|0);s.rect(cx-tw/2,s.h*.45,tw,s.h*.55,tk[2]);s.rect(cx-tw/2,s.h*.45,Math.max(1,tw>>2),s.h*.55,tk[4]);s.rect(cx+tw/2-Math.max(1,tw>>2),s.h*.45,Math.max(1,tw>>2),s.h*.55,tk[0]);
 const B=[],n=o.n||9;for(let i=0;i<n;i++){const a=r()*6.283,d=Math.sqrt(r());B.push([cx+Math.cos(a)*d*s.w*.29,s.h*(o.cy||.34)+Math.sin(a)*d*s.h*(o.ry||.19),s.w*(.15+r()*.09)])}foliage(s,B,ramp(o.leaf),r,o.dots&&o.dots.map(C));return s.outline(C(o.ol||INK))}
function palm(seed,h,fan){const r=rng(seed),p=11,w=6.4,s=new Spr(w*p,h*p,p),lean=(r()-.5)*p*1.2,cx=s.w/2-lean*.5,ty=2.6*p,tk=ramp('#8a6a54'),X=k=>cx+lean*k*k;
 for(let y=ty|0;y<s.h;y++){const k=1-(y-ty)/(s.h-ty),wd=(fan?2.2:3)+(1-k)*2.2+(y>s.h-5?2:0),x=X(k);for(let i=0;i<wd;i++)s.px(x-wd/2+i,y,tk[clamp(3-Math.floor(i/wd*3.4)+((y+seed)%4===0?-1:0),0,4)])}
 const L=ramp(fan?'#4f8a4a':'#5a9444'),ox=X(1),oy=ty;if(fan){for(let y=0;y<22;y++){const wd=9-y*.2;for(let i=0;i<wd;i++)if(r()<.88)s.px(ox-wd/2+i,oy+y,ramp('#9a7648')[clamp(3-Math.floor(i/wd*4),0,4)])}}
 const n=fan?17:13;for(let q=0;q<n;q++){const a=lerp(-.35,Math.PI+.35,(q+.5*r())/(n-1)),len=(fan?1.75:2.7)*p*(.85+r()*.3),dr=(fan?.35:.95)*len,sh=clamp(2+Math.round(Math.sin(a)*1.6-Math.cos(a)*-.8+(r()-.5)),0,4);let px=ox,py=oy;for(let i=1;i<=14;i++){const k=i/14,x=ox+Math.cos(a)*len*k,y=oy-Math.sin(a)*len*.72*k+dr*k*k*.8;s.line(px,py,x,y,L[Math.max(0,sh-1)]);if(i>2){const lf=(fan?3.2:4.6)*Math.sin(k*2.6+.3);s.line(x,y,x-Math.cos(a)*1.5,y+lf,L[sh]);if(!fan)s.line(x,y,x+Math.cos(a)*1.2,y-lf*.45,L[Math.min(4,sh+1)]);else s.line(x,y,x+Math.cos(a)*lf*.8,y-lf*.6,L[Math.min(4,sh+1)])}px=x;py=y}}
 return s.outline(C(INK))}
function pine(seed,h){const r=rng(seed),p=10,s=new Spr(h*.42*p,h*p,p),L=ramp('#3d6a4c'),cx=s.w/2,t=ramp('#5c4236');s.rect(cx-1.5,s.h*.8,4,s.h*.2,t[2]);s.rect(cx+1,s.h*.8,1,s.h*.2,t[0]);for(let y=0;y<s.h*.9;y++){const k=y/(s.h*.9),tier=(k*7.5)%1,w=(k*.75+.04)*s.w*.5*(.55+.5*tier);for(let x=-w;x<=w;x++)if(r()<.93)s.px(cx+x,y,L[clamp(Math.floor(2.8-x/w*1.3-tier*1.7+(r()-.5)*1.2),0,4)])}return s.outline(C(INK))}
function bush(seed,leaf,w,h,dots){const r=rng(seed),p=12,s=new Spr(w*p,h*p,p),B=[];for(let i=0;i<7;i++){const x=r();B.push([s.w*(.16+x*.68),s.h*(.62+r()*.18),s.h*(.32+r()*.16)])}foliage(s,B,ramp(leaf),r,dots&&dots.map(C));return s.outline(C(INK))}
function rock(seed){const r=rng(seed),p=12,s=new Spr(3*p,1.7*p,p),g=ramp('#b08a6a');for(let i=0;i<5;i++){const x=s.w*(.2+r()*.6),R=s.h*(.3+r()*.3),y=s.h-R*.7;s.ell(x,y,R*1.2,R,g[1]);s.ell(x-R*.2,y-R*.15,R*.9,R*.75,g[2+(i&1)]);s.ell(x-R*.35,y-R*.35,R*.5,R*.35,g[4])}return s.outline(C(INK))}
function agave(){const p=12,s=new Spr(2*p,1.4*p,p),L=ramp('#7aa08a');for(let i=0;i<11;i++){const a=i/10*Math.PI;s.line(s.w/2,s.h-1,s.w/2+Math.cos(a)*s.w*.45,s.h-1-Math.sin(a)*s.h*.85,L[1+(i%4)],2)}return s.outline(C(INK))}

/* ---- street furniture and signs ---- */
const G5=ramp('#5a6a72');
function rainLamp(){const p=14,s=new Spr(2.4*p,5.2*p,p),c=s.w/2|0,m=ramp('#3e6a5c');s.rect(c-1,12,3,s.h,m[2]);s.rect(c-1,12,1,s.h,m[4]);s.rect(c-3,s.h-10,7,10,m[1]);s.rect(c-10,16,21,2,m[2]);s.rect(c-6,10,13,2,m[2]);s.rect(c,4,1,9,m[2]);for(const d of[-10,10]){s.ell(c+d+.5,22,3.6,4.2,C('!#fff0c0'));s.rect(c+d-2,17,5,2,m[1]);s.px(c+d-1,20,C('!#ffffff'))}return s.outline(C(INK))}
function hwyLamp(){const p=9,s=new Spr(4*p,10*p,p);s.ax=5;s.rect(4,8,2,s.h,G5[2]);s.line(5,8,14,2,G5[3]);s.rect(13,1,14,2,G5[3]);s.rect(24,2,8,3,G5[1]);s.rect(25,5,6,1,C('!#ffd890'));return s.outline(C(INK))}
function signal(state){const p=12,s=new Spr(6.4*p,6.6*p,p);s.ax=s.w-5;s.rect(s.w-6,6,3,s.h,G5[2]);s.rect(s.w-6,6,1,s.h,G5[4]);s.rect(4,8,s.w-8,2,G5[2]);for(const x of[6,36]){s.rect(x,4,9,23,C('#2a2838'));s.frame(x,4,9,23,C('#d8a830'));const c=['#5a2028','#5a4818','#1c4a30'];const on=['!#ff4040','!#ffc030','!#50ff90'];for(let i=0;i<3;i++)s.ell(x+4.5,8.5+i*7,2.8,2.8,C(state===i?on[i]:c[i]))}return s.outline(C(INK))}
const SG=new Map();const memo=(k,f)=>{let s=SG.get(k);if(!s){s=f();if(SG.size>500)SG.clear();SG.set(k,s)}return s};
function streetSign(name){return memo('st'+name,()=>{const w=FONT.width(name)+10,p=20,s=new Spr(Math.max(w,24),62,p);s.rect(s.w/2-1,8,2,60,G5[3]);s.rect(0,4,s.w,13,C('#1c6a58'));s.frame(0,4,s.w,13,C('#eef6ee'));s.text(name,(s.w-w)/2+5,5,C('#ffffff'));return s.outline(C(INK))})}
/* freeway guide sign; lines beginning > are shields */
function guide(lines,o){o=o||{};return memo('g'+lines.join('|')+(o.c||'')+(o.k||''),()=>{const k=o.k||1,w=Math.max(...lines.map(l=>FONT.width(l.replace(/^>/,''),'s')*k+(l[0]==='>'?14:0)))+14,h=lines.length*10*k+8,p=o.ppm||13,s=new Spr(w,h+(o.post==null?30:o.post),p);const bg=C(o.c||'#1c7a54'),wt=C('#ffffff');s.rect(w*.2,h,3,60,G5[3]);s.rect(w*.8-3,h,3,60,G5[3]);s.rect(0,0,w,h,bg);s.frame(1,1,w-2,h-2,wt);lines.forEach((l,i)=>{const sh=l[0]==='>';l=l.replace(/^>/,'');const tw=FONT.width(l)*k+(sh?0:0);let x=(w-tw)/2|0;if(sh){s.rect(x-4,4+i*10*k,tw+7,10*k,C('#f4f4f4'));s.text(l,x,4+i*10*k,C('#1c3a8a'),'s',k)}else s.text(l,x,4+i*10*k,wt,'s',k)});return s.outline(C(INK))})}
function speedSign(n){return memo('sp'+n,()=>{const s=new Spr(24,52,16);s.rect(11,30,2,30,G5[3]);s.rect(0,0,24,31,C('#f4f2ea'));s.frame(1,1,22,29,C('#2a2434'));s.text('MPH',3,2,C('#2a2434'));s.text(String(n),4,14,C('#2a2434'),'p');return s.outline(C(INK))})}
function arrow(dir){return memo('ar'+dir,()=>{const s=new Spr(26,34,15);s.rect(12,20,2,20,G5[2]);s.rect(0,0,26,22,C('#f4b82c'));for(let i=0;i<9;i++)for(const y of[10-i,11+i]){const x=dir>0?17-i:8+i;s.rect(x-2,y,5,1,C('#2a2434'))}return s.outline(C(INK))})}
function billboard(a,b,bg,fg,ic){return memo('bb'+a,()=>{const w=Math.max(FONT.width(a)*2,FONT.width(b))+(ic?46:18),s=new Spr(w,82,10);for(const x of[w*.25,w*.75])s.rect(x-2,40,4,50,G5[1]);s.rect(0,0,w,46,C('#4a3a3a'));s.rect(3,3,w-6,40,C(bg));const x=ic?40:8;s.text(a,x,6,C(fg),'s',2);s.text(b,x,27,C(fg));if(ic)ic(s);for(let i=8;i<w;i+=22)s.rect(i,45,4,2,C('!#fff0c0'));return s.outline(C(INK))})}
const BOARDS=[()=>billboard('SEA CUCUMBERS','vs Clams. Saturday, 7:05','#f2e2b8','#1c5a6a',s=>{s.ell(21,24,8,15,C('#4c8a5a'));s.ell(19,21,5,11,C('#6cb06a'));s.rect(16,16,2,3,C('#1a1026'));s.rect(22,16,2,3,C('#1a1026'));for(let i=0;i<5;i++)s.px(14+i*3,31-(i&1)*3,C('#f2e2b8'))}),
 ()=>billboard('CAT RAMEN','Goro is listening','#c8402c','#fff0d0',s=>{s.ell(21,30,14,8,C('#fff0d0'));s.rect(7,21,28,9,C('#fff0d0'));s.ell(21,22,13,4,C('#e8a040'));s.poly([[12,18],[14,7],[19,13],[24,13],[29,7],[31,18]],C('#e0a878'));s.rect(16,15,2,2,C('#1a1026'));s.rect(25,15,2,2,C('#1a1026'))}),
 ()=>billboard('PONYTAIL EXPRESS',"On time or it's free",'#2a6a8a','#ffe08a'),
 ()=>billboard('ORANGES 10 FOR $1','They fell off an actual tree','#f0862a','#fff4d8'),
 ()=>billboard('VIDEO BARN','Be nice. Rewind.','#3a2a6a','#ff9ac0'),
 ()=>billboard('LUCKY NINE LANES','Bowl. Skee. Repeat.','#e8c040','#7a1c3c',s=>{s.ell(21,24,13,13,C('#7a1c3c'));s.ell(18,19,2,2,C('#1a1026'));s.ell(24,18,2,2,C('#1a1026'));s.ell(22,24,2,2,C('#1a1026'))}),
 ()=>billboard('KRVR 99.1','More music. Fewer opinions.','#1a1a3a','#50e0d0'),
 ()=>billboard('GRANDPA GLENN','Clocks repaired. Eventually.','#e8dcc0','#4a3428',s=>{s.ell(21,24,13,13,C('#4a3428'));s.ell(21,24,11,11,C('#fff8e8'));s.line(21,24,21,15,C('#1a1026'),2);s.line(21,24,27,27,C('#1a1026'),2)})];
function overpass(name){return memo('ov'+name,()=>{const p=8,s=new Spr(56*p,8.4*p,p),c=ramp('#b8a898');s.rect(0,0,s.w,13,c[3]);s.rect(0,0,s.w,2,c[4]);s.rect(0,11,s.w,3,c[1]);for(let x=0;x<s.w;x+=24)s.rect(x,2,1,9,c[2]);for(const x of[-17,17]){const X=s.w/2+x*p;s.rect(X-6,14,13,s.h,c[2]);s.rect(X-6,14,3,s.h,c[3]);s.rect(X+4,14,3,s.h,c[0])}s.rect(0,14,26*1.5,s.h,c[1]);s.rect(s.w-39,14,39,s.h,c[1]);if(name){const w=FONT.width(name)+8;s.rect(s.w/2-w/2,1,w,12,C('#1c7a54'));s.frame(s.w/2-w/2|0,1,w,12,C('#ffffff'));s.text(name,s.w/2-w/2+4,1,C('#ffffff'))}return s.outline(C(INK))})}
function gate(txt,bg,hw){return memo('gt'+txt+hw,()=>{const p=10,W=(hw*2+3)*p,s=new Spr(W,7.4*p,p),k=ramp('#d8d8e0');for(const x of[2,W-9]){s.rect(x,8,7,s.h,k[2]);s.rect(x,8,2,s.h,k[4]);for(let y=26;y<s.h;y+=10)s.rect(x,y,7,5,C(bg))}s.rect(0,0,W,25,C(bg));s.frame(1,1,W-2,23,C('#fff4d8'));const tw=FONT.width(txt,'p')*2>W-12?1:2;s.text(txt,(W-FONT.width(txt,'p')*tw)/2,tw===2?4:8,C('!#fff4d8'),'p',tw);return s.outline(C(INK))})}
function booth(ok){const p=16,s=new Spr(1.3*p,2.7*p,p),b=ramp('#3a78b8');s.rect(1,1,s.w-2,s.h,b[2]);s.rect(1,1,s.w-2,7,b[1]);s.text('TEL',3,0,C('!#ffffff'));s.rect(4,10,s.w-8,s.h-14,C(ok?'!#ffe8a0':'#50606c'));s.rect(8,17,6,9,C('#2a2434'));s.rect(9,18,1,7,C('#c8ccd8'));s.rect(1,24,s.w-2,1,b[0]);if(!ok)s.line(3,12,s.w-4,34,C('#e0c040'),2);return s.outline(C(INK))}
function marker(){const p=12,s=new Spr(30,46,p),y=C('!#ffd23c'),d=C('!#e08a1c');s.rect(9,0,12,22,y);s.rect(18,0,3,22,d);s.poly([[1,20],[29,20],[15,40]],y);s.poly([[24,20],[29,20],[15,40],[15,34]],d);return s.outline(C(INK))}
function mailbox(done){const p=16,s=new Spr(16,24,p),m=ramp(done?'#6a7078':'#e8e4d8');s.rect(7,10,3,14,ramp('#8a5a34')[2]);s.rect(1,2,14,9,m[3]);s.rect(1,2,14,2,m[4]);s.rect(1,9,14,2,m[1]);if(!done)s.rect(12,-1,2,7,C('!#ff4a3a')).rect(9,0,5,3,C('!#ff4a3a'));return s.outline(C(INK))}
function dude(c,h){const p=14,s=new Spr(12,26,p);s.rect(3,15,3,11,C('#3a4a7a'));s.rect(7,15,3,11,C('#2c3a64'));s.rect(2,7,9,9,C(c));s.rect(0,8,2,7,C(c));s.rect(11,3,2,6,C(c));s.ell(6.5,3.5,3,3.4,C('#d8a078'));s.rect(3,0,7,2,C(h));return s.outline(C(INK))}
function cone(){const s=new Spr(10,14,14);s.poly([[3,12],[7,12],[6,0],[4,0]],C('#f07028'));s.rect(3,5,4,2,C('#ffffff'));s.rect(0,11,10,2,C('#c04c18'));return s.outline(C(INK))}
function pole(){const p=9,s=new Spr(26,92,p),t=ramp('#6a5040');s.rect(12,0,3,92,t[2]);s.rect(12,0,1,92,t[4]);s.rect(2,8,23,2,t[1]);s.rect(4,16,19,2,t[1]);for(const x of[3,8,18,23])s.rect(x,5,2,3,C('#7ab0a0'));return s.outline(C(INK))}
function balloon(cs){const p=7,s=new Spr(70,96,p);for(let y=0;y<72;y++){const v=y/72,w=Math.sin(Math.pow(v,.8)*Math.PI*.93+.1)*33;for(let x=-w;x<w;x++){const g=ramp(cs[Math.abs(Math.floor((x/w*.5+.5)*7))%cs.length]);s.px(35+x,y,g[clamp(Math.floor(3.4-x/w*1.6-v),0,4)])}}s.line(27,72,31,86,C('#5a4030'));s.line(43,72,39,86,C('#5a4030'));s.rect(30,85,11,8,ramp('#9a6a3c')[2]);return s.outline(C(INK))}
function plane(){const p=9,s=new Spr(86,34,p),y=ramp('#f0c030'),r2=ramp('#c43c34');s.poly([[6,18],[70,13],[78,18],[70,24],[20,24]],y[3]);s.rect(16,22,52,2,y[1]);s.rect(18,7,50,3,r2[3]);s.rect(18,9,50,1,r2[1]);s.rect(14,22,56,3,r2[2]);for(const x of[28,54])s.rect(x,10,1,12,C('#4a3428'));s.poly([[4,18],[2,6],[12,8],[14,18]],r2[2]);s.ell(50,28,4,4,C('#241f2c'));s.ell(42,13,4,3,C('#5a3a2c'));s.rect(79,8,1,20,C('#d8d8d8'));return s.outline(C(INK))}
function bomber(){const p=5,s=new Spr(170,62,p),g=ramp('#a8b0b8');s.poly([[8,34],[150,30],[166,36],[160,42],[20,44]],g[3]);s.rect(20,40,136,4,g[1]);s.poly([[6,2],[24,2],[34,34],[10,36]],g[2]);s.poly([[60,36],[96,36],[120,48],[70,50]],g[2]);for(const x of[72,82,98,108])s.ell(x,51,7,3,g[1]);s.rect(148,31,10,4,C('#2a3a54'));for(const x of[60,120])s.rect(x,44,3,14,C('#3a3440')).ell(x+1,58,3.5,3.5,C('#241f2c'));s.ell(40,38,4,4,C('#f4f4f4'));s.ell(40,38,2,2,C('#2f5fc4'));return s.outline(C(INK))}
function horse(){const p=12,s=new Spr(30,24,p),b=ramp('#9a5c34');s.ell(13,11,9,5,b[3]);s.poly([[18,8],[23,0],[27,2],[29,6],[25,7],[22,13]],b[2]);s.poly([[17,8],[22,-1],[24,1],[20,9]],C('#3a2018'));for(const x of[6,9,17,20])s.rect(x,14,2,10,b[1]);s.line(4,9,1,17,C('#3a2018'),2);s.px(25,3,C('#1a1026'));return s.outline(C(INK))}
/* ---- building walls: one texel is an eighth of a metre ---- */
const TX=new Map(),TP=8;
const WCOL={house:['#e6c9a0','#d8a888','#c8d0c0','#e8dcc4','#b8c4d0','#d8b46c','#e0a89c'],apt:['#d8c0a0','#c8a890','#b8b8a8'],shop:['#e0c8a4','#c87858','#88a8a0','#e8d8b0'],stucco:['#e8d0a8','#d8b090','#e4d8c0'],office:['#a8b0b8','#c0a890','#8898a8'],brick:['#b0604c','#a0503f','#bc7458'],mission:['#f0e0c0','#e8d4b0'],campus:['#c87c5c','#e0d0b0'],warehouse:['#a8b0b0','#c8b898','#98a4b0'],hospital:['#e8e8e4'],clinic:['#e0d8c8'],hangar:['#a8b8b8','#c0b0a0']};
const SHOPS=['DONUTS','TACOS','VIDEO','RECORDS','PHOTO','TIRES','BOOKS','SHOES','ARCADE','FLORIST','DINER','PIES','GUITARS','OPTICAL','BIKES','CAMERA','JEANS','STEREO','CLOCKS','TAILOR'];
const AWN=['#c8443c','#2f7f8a','#e0a02c','#5a4a8a','#3c7a4c'];
function wallTex(st,fl,v){const k=st+fl+'_'+v;let t=TX.get(k);if(t)return t;fl=clamp(fl,1,14);const r=rng(v*77+fl*13+st.length*5),house=st==='house',fh=(st==='warehouse'||st==='hangar'?44:house?22:27),H=fl*fh+(house?0:8),W=house?80:112,s=new Spr(W,H,TP),q=WCOL[st]||WCOL.stucco,b=ramp(q[v%q.length]),gl=ramp('#4a6478'),tr=ramp('#f0e8d8'),dk=C('#3a3040');s.rect(0,0,W,H,b[3]);
 if(st==='brick'||(st==='campus'&&v%2===0))for(let y=0;y<H;y+=3)for(let x=(y%2)*3;x<W;x+=6)s.px(x,y,b[2]);else s.grain(W*H/26,[b[2],b[4],b[3]],r);
 const win=(x,y,w,h)=>{const lit=r()<.42;s.rect(x-1,y-1,w+2,h+2,tr[2]);s.rect(x,y,w,h,lit?C('~#5a7488'):gl[1]);if(!lit)s.poly([[x+w*.3,y],[x+w*.7,y],[x+w*.3,y+h],[x,y+h],[x,y+h*.6]],gl[3]);s.rect(x-1,y+h,w+2,1,b[1])};
 if(house){for(const x of[10,48])win(x,7,13,9);s.rect(33,6,8,16,ramp(['#8a4438','#3c6a7a','#6a8a5a','#e0b040'][v%4])[2]);s.px(39,14,C('#f0d060'));s.rect(66,8,12,14,tr[1]);for(let y=9;y<22;y+=4)s.rect(66,y,12,1,tr[0]);s.rect(0,H-2,W,2,b[1]);s.rect(0,0,W,2,b[1])}
 else if(st==='warehouse'||st==='hangar'){for(let x=0;x<W;x+=5)s.rect(x,0,1,H,b[2]);s.rect(14,H-30,34,30,b[1]);for(let y=H-28;y<H;y+=4)s.rect(14,y,34,1,b[0]);s.rect(72,H-17,8,17,dk);s.rect(0,H-3,W,3,b[1])}
 else{for(let f=0;f<fl;f++){const y=H-(f+1)*fh;const gnd=f===0&&(st==='shop'||st==='brick'||(st==='stucco'&&v%2));
   if(st==='office'||st==='hospital'){s.rect(0,y+7,W,13,gl[2]);for(let x=0;x<W;x+=8){if(r()<.35)s.rect(x+1,y+7,7,13,C('~#5a7488'));s.rect(x,y+7,1,13,b[1])}s.rect(0,y+7,W,2,gl[4])}
   else if(gnd){const a=C(AWN[v%AWN.length]),a2=C('#f2ead8');s.rect(4,y+9,W-8,fh-9,C('~#6a5a4a'));s.rect(6,y+12,34,fh-15,C('~#7a6a50'));s.rect(62,y+12,42,fh-15,C('~#7a6a50'));s.rect(46,y+11,11,fh-11,dk);for(let x=0;x<W;x+=8){s.rect(x,y+6,4,5,a);s.rect(x+4,y+6,4,5,a2)}const nm=SHOPS[(v*7+fl*3)%SHOPS.length],w=FONT.width(nm)+8;s.rect(W/2-w/2,y-5,w,11,a);s.text(nm,W/2-w/2+4,y-6,C('!#fff0c8'))}
   else if(st==='mission'){for(let x=4;x<W-8;x+=22){s.rect(x+1,y+10,14,fh-10,b[0]);s.ell(x+8,y+11,7,6,b[0]);s.rect(x+4,y+13,8,fh-14,C('~#6a5a4a'))}}
   else for(let x=6;x<W-8;x+=20)win(x,y+8,9,12);s.rect(0,y+fh-1,W,1,b[1])}
  s.rect(0,0,W,3,b[4]);s.rect(0,3,W,2,b[1]);if(st==='mission'||(st==='stucco'&&v%3===0)){const t2=ramp('#c0603c');s.rect(0,0,W,6,t2[2]);for(let x=0;x<W;x+=4){s.rect(x,0,2,6,t2[3]);s.px(x+3,5,t2[0])}}}
 s.hm=H/TP;TX.set(k,s);return s}
/* ~ colours are windows that switch on after dark */
{const o=C;C=function(h){if(h[0]!=='~')return o(h);let i=PAL.map.get(h);if(i)return i;i=o('#'+h.slice(2));/* make a private slot */const n=PAL.n++;const v=parseInt(h.slice(2),16);PAL.rgb[n]=[v>>16,v>>8&255,v&255];PAL.em[n]=2;PAL.map.set(h,n);PAL.rev++;return n}}
function flatTex(name,w,h,f){let t=TX.get(name);if(!t){t=new Spr(w,h,TP);f(t,rng(name.length*31));t.hm=h/TP;TX.set(name,t)}return t}
const WALLS={
 krail:()=>flatTex('krail',64,8,(s,r)=>{const c=ramp('#c8bcac');s.rect(0,0,64,8,c[3]);s.rect(0,0,64,1,c[4]);s.rect(0,4,64,1,c[2]);s.rect(0,5,64,3,c[1]);s.rect(0,0,1,8,c[1]);s.rect(32,2,2,1,C('!#ffc040'))}),
 sound:()=>flatTex('sound',128,34,(s,r)=>{const c=ramp('#c8a488');s.rect(0,0,128,34,c[2]);for(let y=0;y<34;y+=4)for(let x=(y%8)*1;x<128;x+=8){s.rect(x,y,1,4,c[1]);s.rect(x,y,8,1,c[1])}s.rect(0,0,128,2,c[4]);s.rect(0,0,4,34,c[3]);const g=ramp('#5a8a4a');for(let i=0;i<260;i++){const x=20+r()*70,y=34-r()*r()*30;s.rect(x,y,2,2,g[r()*5|0])}for(let i=0;i<16;i++)s.rect(24+r()*60,14+r()*18,2,2,C('#e0407e'))}),
 cut:()=>flatTex('cut',160,72,(s,r)=>{const c=ramp('#b88a60');for(let y=0;y<72;y++)for(let x=0;x<160;x++){const n=Math.sin(x*.09+Math.sin(y*.2)*1.2)+Math.sin(y*.55+x*.04)*.8+(r()-.5)*.9;if(y>6+5*Math.sin(x*.08)+3*Math.sin(x*.21))s.px(x,y,c[clamp(Math.floor(2.3+n*.95),0,4)])}}),
 cutg:()=>flatTex('cutg',160,72,(s,r)=>{const c=ramp('#8a8878'),g=ramp('#4a6a4a');for(let y=0;y<72;y++)for(let x=0;x<160;x++){const n=Math.sin(x*.09+Math.sin(y*.2)*1.2)+Math.sin(y*.45-x*.05)*.8+(r()-.5)*.9,T=6+5*Math.sin(x*.08)+3*Math.sin(x*.21);if(y>T)s.px(x,y,y<T+5?g[clamp(2+n|0,0,4)]:c[clamp(Math.floor(2.3+n*.95),0,4)])}}),
 fence:()=>flatTex('fence',64,14,(s)=>{const c=ramp('#d8d0c0');for(let x=0;x<64;x+=4){s.rect(x,2,3,12,c[3]);s.px(x+1,1,c[3]);s.rect(x+2,2,1,12,c[1])}s.rect(0,5,64,1,c[2]);s.rect(0,10,64,1,c[2])}),
 rail:()=>flatTex('rail',64,8,(s)=>{const c=ramp('#b0b4bc');s.rect(0,1,64,3,c[3]);s.rect(0,2,64,1,c[1]);for(let x=2;x<64;x+=16)s.rect(x,1,2,7,c[1])})
};
/* the sprite shelf */
const S={};
function makeArt(){S.palms=[1,2,3,4].map(i=>palm(i*9,11+i*1.6,i%2===1));S.palmS=[palm(77,6.5,false),palm(78,7.2,false)];
 S.shade=[tree({seed:4,w:7,h:8.5,leaf:'#5a8f4c',n:12}),tree({seed:9,w:8,h:9,leaf:'#4a7d50',n:13}),tree({seed:21,w:6,h:7.5,leaf:'#74a052',n:10})];S.jac=[tree({seed:31,w:7,h:7.5,leaf:'#9a78d0',n:12}),tree({seed:32,w:6,h:7,leaf:'#8a68c4',n:11})];
 S.orange=[tree({seed:41,w:4.2,h:4.2,leaf:'#3f7d42',n:9,cy:.42,ry:.2,dots:['#ff9a2a','#f07c1c'],tw:.25}),tree({seed:42,w:4,h:4.4,leaf:'#458546',n:9,cy:.42,ry:.2,dots:['#ff9a2a','#f07c1c'],tw:.25})];
 S.oak=[tree({seed:51,w:9,h:7,leaf:'#5f7a48',n:13,cy:.38}),tree({seed:52,w:7.5,h:6,leaf:'#6a8248',n:12,cy:.38})];S.euc=[tree({seed:61,w:6,h:14,leaf:'#7a9478',n:12,cy:.32,ry:.24,trunk:'#c8b8a0'}),tree({seed:62,w:5,h:12,leaf:'#6c8a70',n:11,cy:.32,ry:.24,trunk:'#c8b8a0'})];
 S.pine=[pine(1,11),pine(2,14),pine(3,9)];S.bush=[bush(1,'#6a8a4c',2.6,1.4),bush(2,'#8a9458',2.4,1.2),bush(3,'#4c7a48',2.8,1.6,['#ff5a9a','#ff8ac0']),bush(4,'#a89058',2.2,1.1)];S.rock=[rock(1),rock(2)];S.agave=agave();
 S.rain=rainLamp();S.hlamp=hwyLamp();S.sig=[0,1,2].map(signal);S.booth=[booth(1),booth(0)];S.mark=marker();S.mail=[mailbox(0),mailbox(1)];S.cone=cone();S.pole=pole();
 S.dudes=[dude('#e05a4a','#5a3a28'),dude('#4a9ac0','#e8c060'),dude('#f0d060','#2a2028'),dude('#8a5ab0','#a85a30')];
 S.balloon=[balloon(['#e04a3c','#f0c040','#f4ead8']),balloon(['#2f7fc4','#f4ead8','#50b0a0']),balloon(['#8a4ab0','#f08a3c','#f0c040'])];S.plane=plane();S.bomber=bomber();S.horse=horse()}
