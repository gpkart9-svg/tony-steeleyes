// Drink state, the step-by-step coach, and the judge. No 3D or page code in here.
'use strict';

const newDrink=(t,s)=>({t,s,cap:SIZES[t][s].oz,layers:[],pumps:{},fills:{},ice:0,shake:0,shaken:false,blended:0,top:{},fin:{},bag:null,lid:new Set(),shots:0,pulls:[],milk:null,pourOz:0,foamOz:0,art:null,log:[],spill:0,marked:false});
const liquid=D=>D.layers.reduce((a,l)=>a+l.oz,0)+D.foamOz;
const level=D=>D?(liquid(D)+(D.blended>0?D.ice*D.cap*.075:D.ice*D.cap*.09))/D.cap:0;
const note=(D,e)=>{if(!D.log.includes(e))D.log.push(e);};
const hex2=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)), toHex=a=>'#'+a.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
const PULL={shots:3.2,coldbrew:3,bluerazz:7,straw:4,mocha:5,peach:3,brown:2.5,chai:2,coffee:2.4,pumpkin:3,caramel:2,earl:1,tea:1.6};
function mixCol(L){let w=0,r=[0,0,0];for(const l of L){const k=l.oz*(l.w||PULL[l.k]||1),c=hex2(l.c);w+=k;for(let i=0;i<3;i++)r[i]+=c[i]*c[i]*k;}return toHex(r.map(v=>Math.sqrt(v/(w||1))));}
const BROWN=/shots|coldbrew|coffee|chai|mocha|pumpkin|choc|brown|caramel/;
// What the eye sees: milky coffee scatters warm, it does not go grey.
function vis(l){if(!l.cf)return l.c;const a=hex2(l.c),y=(a[0]*.3+a[1]*.59+a[2]*.11)/255,m=clamp(4*y*(1-y)*1.05);return toHex([a[0]*(1+.08*m),a[1]*(1-.1*m),a[2]*(1-.36*m)]);}
function addLayer(D,k,oz,c,mix){c=c||ING[k].c;const last=D.layers[D.layers.length-1];if(last&&last.k===k)last.oz+=oz;else D.layers.push({k,oz,c,cf:BROWN.test(k)?1:0});if(mix&&D.layers.length>1)stir(D);}
function stir(D){const L=D.layers;if(L.length<2)return;const c=mixCol(L),oz=L.reduce((a,l)=>a+l.oz,0),w=L.reduce((a,l)=>a+l.oz*(l.w||PULL[l.k]||1),0)/oz;D.layers=[{k:'mix',oz,c,w,cf:L.some(l=>l.cf)?1:0}];}
// Colour stops for the side of the cup, bottom to top, blended where layers meet.
function stops(L){const t=L.reduce((a,l)=>a+l.oz,0)||1,o=[];let y=0;L.forEach((l,i)=>{const h=l.oz/t,b=Math.min(.06,h*.4);const c=vis(l);o.push([clamp(y+(i?b:0)),c]);o.push([clamp(y+h-(i<L.length-1?b:0)),c]);y+=h;});return o.length?o:[[0,'#ffffff']];}

const baskets=n=>{const o=[];while(n>0){o.push(n>=2?2:1);n-=2;}return o;};
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
const SHOTOZ=1;

// Turn a recipe into the small moves a barista actually makes. S is the live bar state.
function compile(dr,z,S){
  const cap=SIZES[dr.t][z].oz, out=[], sz=SIZES[dr.t][z].n.toLowerCase(), add=o=>{o.i=out.length;out.push(o);return o;}, D=()=>S.D;
  let vol=0, nPull=0, nShots=0;
  add({id:'cup',st:'cups',t:`Grab a ${sz} ${dr.t==='hot'?'paper':'clear'} cup`,h:`${cap} oz, for a${dr.t==='hot'?' hot':'n iced'} drink. Tap it in the panel or on the counter.`,m:`${dr.t==='hot'?'Hot':'Iced'} cup, ${sz}`,why:WHY.cup,done:()=>!!D()});
  const whip=dr.b.some(b=>b.a==='top');
  dr.b.forEach((b,bi)=>{const at=v=>Array.isArray(v)?v[z]:v;
    if(b.a==='pump'){const n=at(b.n),g=ING[b.k];vol+=n*g.oz;add({id:'pump:'+b.k,st:g.st,k:b.k,n,t:`${plural(n,'pump')} of ${g.n.toLowerCase()}`,h:`Press and hold ${g.s} until it clicks. Do that ${n===1?'once':n+' times'}.`,m:g.n,why:WHY.pump,done:()=>D()&&(D().pumps[b.k]||0)>=n-.12});}
    if(b.a==='shots'){const n=at(b.n),bs=baskets(n);nShots=n;
      bs.forEach((k,i)=>{const me=nPull++,d=T.dose[k],y=(b.ris?T.yieldRis:T.yieldStd)[k],of=bs.length>1?` (${i+1} of ${bs.length})`:'';
        if(i>0)add({id:'knock',st:'tamp',t:'Knock out the used coffee',h:'Tap Knock out. The basket has to be empty before you dose again.',m:'Knock out',why:WHY.knock,done:()=>S.pulls.length>me||!S.pf.spent});
        add({id:'grind',st:'grind',k,t:`Grind ${d.v} grams${of}`,h:`Use the ${k===2?'double':'single'} basket. Hold Grind and let go at ${d.v}.0 on the scale.`,m:k===2?'Double basket':'Single basket',why:WHY.grind,lo:d.lo,hi:d.hi,max:k===2?24:14,done:()=>S.pulls.length>me||(!S.pf.spent&&S.pf.basket===k&&S.pf.dose>=d.lo-.35)});
        add({id:'tamp',st:'tamp',t:'Level and tamp',h:'Tap Level the grounds, then hold Tamp and let go at 30 pounds.',m:'Level, tamp',why:WHY.tamp,done:()=>S.pulls.length>me||S.pf.tamp>0});
        add({id:'brew',st:'brew',k,ris:b.ris,t:`Pull a ${b.ris?'ristretto ':''}${k===2?'double':'single'}${of}`,h:`Start the shot. Stop it at ${y.v} grams.`,m:b.ris?(k===2?'Ristretto double':'Ristretto single'):(k===2?'Double shot':'Single shot'),why:b.ris?WHY.brewRis:WHY.brew,lo:y.lo,hi:y.hi,max:60,done:()=>S.pulls.length>me});});
      vol+=n*SHOTOZ; add({id:'shots',st:'brew',n,t:'Pour the shots into the cup',h:'Tap Pour shots.',m:'Shots in',why:WHY.pourShots,done:()=>D()&&D().shots>=n});}
    if(b.a==='steam'){const f=T.foam[b.foam],to=whip?.87:.96,need=(to*cap-vol)/(1+f.v/100*.9),g=ING[b.k],lo=b.t-7,hi=b.t+7;
      add({id:'milk',st:'milk',k:b.k,oz:need,t:`Fill the jug with ${g.n.toLowerCase()}`,h:`Pick ${g.s}, then hold Fill the jug to the marked line, about ${need.toFixed(0)} oz.`,m:g.n,why:WHY.pitcher,lo:need-.7,hi:need+.7,max:20,done:()=>(D()&&D().pourOz>0)||S.pit.steamed||(S.pit.k===b.k&&S.pit.oz>=need-.9)});
      add({id:'steam',st:'steam',foam:b.foam,tt:b.t,lo,hi,t:`Steam to ${b.t}°F with ${f.n}`,h:`Open the steam. Hold Stretch until the foam bar is in the zone, let go to spin, and stop at ${b.t}°F.`,m:{flat:'Steam, hardly any foam',latte:'Steam, thin foam',capp:'Steam, deep foam'}[b.foam],why:WHY.steam,done:()=>(D()&&D().pourOz>0)||(S.pit.steamed&&!S.pit.on)});
      add({id:'wipe',st:'steam',t:'Wipe and purge the wand',h:'Tap Wipe and purge before the milk dries on.',m:'Wipe wand',why:WHY.wipe,done:()=>!S.wand});
      add({id:'swirl',st:'steam',t:'Tap the jug and swirl it',h:'Tap Tap and swirl until the milk shines.',m:'Swirl jug',why:WHY.swirl,done:()=>(D()&&D().pourOz>0)||S.pit.swirl>0});}
    if(b.a==='pour'){const to=whip?.87:.96;vol=to*cap;add({id:'pour',st:'pour',art:b.art,t:'Pour the milk',h:b.art?'Hold High until the cup is over half full, then slide down to Close and let the white float up. Rock side to side for a leaf.':'Hold and pour to the line. Stay high for most of it.',m:b.art?'Pour, with art':'Pour the milk',why:WHY.pour,lo:to-.06,hi:to+.05,max:1.1,done:()=>D()&&D().pourOz>0&&!S.pouring&&(level(D())>=to-.07||S.pit.oz<.05)});}
    if(b.a==='fill'){const g=ING[b.k],need=b.to*cap-vol;vol=b.to*cap;add({id:'fill:'+b.k,st:g.st,k:b.k,oz:need,t:`${g.n} to the ${Math.round(b.to*100)}% line`,h:`Hold ${g.s}${g.st==='milk'?', using Pour in cup,':''} and let go at the marked line.`,m:g.n,why:WHY.fill,lo:b.to-.045,hi:b.to+.045,max:1.1,done:()=>D()&&(D().fills[b.k]||0)>=need-.06*cap&&!(S.hold&&S.hold.act==='fill')});}
    if(b.a==='bag')add({id:'bag:'+b.k,st:'hot',k:b.k,t:`Drop in an ${ING[b.k].n}`.replace('an Black','a Black'),h:`Tap ${ING[b.k].s}.`,m:ING[b.k].n,why:WHY.bag,done:()=>D()&&D().bag===b.k});
    if(b.a==='ice'){vol+=b.n*cap*.09;add({id:'ice',st:'ice',n:b.n,t:`${plural(b.n,'scoop')} of ice`,h:`Tap Scoop ${b.n} times.`,m:'Ice',why:WHY.ice,done:()=>D()&&D().ice>=b.n});}
    if(b.a==='shake')add({id:'shake',st:'shake',t:'Shake it, at least 10 times',h:'Swipe up and down on the pad, hard and fast.',m:'Shake',why:WHY.shake,lo:T.shake.lo,hi:T.shake.hi,max:28,done:()=>D()&&D().shake>=T.shake.lo&&D().shaken});
    if(b.a==='blend')add({id:'blend',st:'blend',t:'Blend until smooth',h:'Hold Blend and let go when the bar is in the zone.',m:'Blend',why:WHY.blend,lo:T.blend.lo,hi:T.blend.hi,max:42,done:()=>D()&&D().blended>=T.blend.lo-1&&!(S.hold&&S.hold.act==='blend')});
    if(b.a==='top')add({id:'top:'+b.k,st:'foam',k:b.k,t:`Top with ${ING[b.k].n.toLowerCase()}`,h:`Hold ${ING[b.k].s} and let go in the zone.`,m:ING[b.k].n,why:WHY.top,lo:T.top.lo,hi:T.top.hi,max:1.7,done:()=>D()&&(D().top[b.k]||0)>=T.top.lo-.06&&!(S.hold&&S.hold.act==='top')});
    if(b.a==='fin')add({id:'fin:'+b.k,st:'finish',k:b.k,t:`Add ${ING[b.k].n.toLowerCase()}`,h:`Hold ${ING[b.k].s} and let go in the zone.`,m:ING[b.k].n,why:WHY.fin,lo:T.drz.lo,hi:T.drz.hi,max:1.9,done:()=>D()&&(D().fin[b.k]||0)>=T.drz.lo-.06&&!(S.hold&&S.hold.act==='fin')});
  });
  if(nPull)add({id:'knock',st:'tamp',t:'Knock out the used coffee',h:'Tap Knock out, so the next shift starts clean.',m:'Knock out',why:WHY.knock,done:()=>!S.pf.spent});
  for(const l of dr.lids)add({id:'lid:'+l,st:'lids',k:l,t:l==='sleeve'?'Slide on a sleeve':`Press on a ${LIDS[l].toLowerCase()}`,h:`Tap ${LIDS[l]}.`,m:LIDS[l],why:WHY.lid,done:()=>D()&&D().lid.has(l)});
  add({id:'pass',st:'pass',t:'Ring the bell',h:'Tap Ring the bell to send it out.',m:'Hand off',why:WHY.pass,done:()=>false});
  return out;
}

// Harder modes forgive less outside the target.
let strict=1;
const fit=(v,t)=>v<t.lo?clamp(1-(t.lo-v)/(t.f*strict)):v>t.hi?clamp(1-(v-t.hi)/(t.f*strict)):1;

// The judge. Two halves: is everything in the cup, and was it made well.
function judge(dr,z,D,S,diff){
  strict=diff==='exp'?.5:diff==='med'?.72:1;
  const C=[],Q=[],steps=compile(dr,z,S),c=(n,s,w,note)=>C.push({n,s:clamp(s),w,note}),q=(n,s,w,note)=>Q.push({n,s:clamp(s),w,note});
  const at=v=>Array.isArray(v)?v[z]:v, want={pumps:{},fills:{},top:{},fin:{}};
  c('Cup',(D.t===dr.t?.6:0)+(D.s===z?.4:0),1,D.t!==dr.t?`Went out in a ${D.t==='hot'?'paper':'clear'} cup`:D.s!==z?`Wrong size: ${SIZES[D.t][D.s].n.toLowerCase()} instead of ${SIZES[dr.t][z].n.toLowerCase()}`:'Right cup, right size');
  let hasMilk=0,hasBag=0,ris=0;
  for(const b of dr.b){
    if(b.a==='pump'){const n=at(b.n),g=D.pumps[b.k]||0,r=Math.round(g*4)/4;want.pumps[b.k]=1;c(ING[b.k].n,g?1-Math.abs(r-n)/Math.max(2,n*.7):0,1,g===0?'Left out':Math.abs(r-n)<.2?`${n} pumps, spot on`.replace('1 pumps','1 pump'):`${r} pumps, should be ${n}`);}
    if(b.a==='shots'){const n=at(b.n);ris=b.ris;c('Espresso',D.shots?1-Math.abs(D.shots-n)/n:0,1.5,D.shots===n?plural(n,'shot')+', correct':D.shots?`${plural(D.shots,'shot')}, should be ${n}`:'No espresso in it');
      if(D.pulls.length){let sc=0,worst=null;for(const p of D.pulls){const y=fit(p.y,(ris?T.yieldRis:T.yieldStd)[p.k]),t=fit(p.tq,T.time),d=fit(p.dose,T.dose[p.k]),m=fit(p.tamp,T.tamp)*(p.lev?1:.6);const s=y*.34+t*.36+d*.14+m*.16;sc+=s;if(!worst||s<worst.s)worst={s,p,y,t,d,m};}
        const w=worst,p=w.p;let nt=`${p.y.toFixed(0)} g in ${p.t.toFixed(0)} s: sweet and balanced`;
        if(w.s<.93){if(!p.lev&&w.t<.95)nt=`Ran fast through an uneven bed. Level before you tamp`;else if(w.t<.9)nt=p.tq<T.time.lo?`Fast shot, tastes sour. Grind finer`:`Slow shot, tastes bitter. Grind coarser`;else if(w.y<.9)nt=p.y<(ris?T.yieldRis:T.yieldStd)[p.k].lo?`Stopped early at ${p.y.toFixed(0)} g, a bit sharp`:`Ran long to ${p.y.toFixed(0)} g, thin and bitter`;else if(w.d<.9)nt=`Dose was ${p.dose.toFixed(1)} g`;else nt=`Tamp was ${p.tamp.toFixed(0)} lb, aim for 30`;}
        q('Shots',sc/D.pulls.length,3,nt);}}
    if(b.a==='steam'){hasMilk=1;const m=D.milk;c('Milk',!m?0:m.k===b.k?1:.25,1.5,!m?'No milk poured':m.k===b.k?ING[b.k].n:`${ING[m.k].n} instead of ${ING[b.k].n.toLowerCase()}`);
      if(m){const tt={lo:b.t-8,hi:b.t+8,f:24};q('Milk temperature',m.steamed?fit(m.temp,tt):0,1.6,!m.steamed?'Cold milk in a hot drink':m.temp>tt.hi?`${m.temp.toFixed(0)}°F. ${m.temp>168?'Scalded, the sweetness is gone':'A little hot'}`:m.temp<tt.lo?`${m.temp.toFixed(0)}°F, lukewarm by the door`:`${m.temp.toFixed(0)}°F, just right`);
        const f=T.foam[b.foam],fs=fit(m.air,f);q('Foam',fs*(1-clamp(m.coarse*.35,0,.5))*(m.swirl?1:.85),1.8,m.air<f.lo?'Not enough air, it drank flat':m.air>f.hi?'Too much foam for this drink':m.coarse>.6?'Bubbly: that air went in too late':!m.swirl?'Good foam, but it needed a swirl':'Smooth, like wet paint');}}
    if(b.a==='pour'){const st=steps.find(s=>s.id==='pour');if(D.milk){const lv=D.pourLv;q('Fill',fit(lv,{lo:st.lo,hi:st.hi,f:.25}),1,lv<st.lo?'Short pour':lv>st.hi?'Poured too full':'Filled to the line');
      if(b.art){const a=D.art?D.art.q:0;q('Latte art',.55+.45*a,.9,!D.art||a<.15?'No art this time':D.art.kind==='leaf'?(a>.75?'A crisp leaf':'A leaf, a little blurry'):(a>.75?'A lovely heart':'A heart, more or less'));}}}
    if(b.a==='fill'){const st=steps.find(s=>s.id==='fill:'+b.k),g=D.fills[b.k]||0;want.fills[b.k]=1;c(ING[b.k].n,g>.4?1:0,1,g>.4?'In there':'Left out');if(g>.4){const e=(g-st.oz)/SIZES[dr.t][z].oz;q(ING[b.k].s+' level',fit(e,{lo:-.055,hi:.055,f:.22}),1,e>.055?'Poured past the line':e<-.055?'Under the line':'To the line');}}
    if(b.a==='bag'){hasBag=1;c('Tea',D.bag===b.k?1:0,1,D.bag===b.k?ING[b.k].n:D.bag?'Wrong tea':'No tea bag');}
    if(b.a==='ice')c('Ice',D.ice?1-Math.abs(D.ice-b.n)/b.n*.8:0,1,D.ice===b.n?'Full ice':D.ice?`${plural(D.ice,'scoop')}, should be ${b.n}`:'No ice');
    if(b.a==='shake'){c('Shaken',D.shaken?1:0,1,D.shaken?'Yes':'Never shaken');if(D.shaken)q('Shake',fit(D.shake,T.shake),1.2,D.shake<T.shake.lo?`Only ${D.shake} shakes`:D.shake>T.shake.hi?'Shaken so long the ice melted':'Cold and frothy');}
    if(b.a==='blend'){c('Blended',D.blended>1?1:0,1.3,D.blended>1?'Yes':'Never blended');if(D.blended>1)q('Texture',fit(D.blended,T.blend),1.6,D.blended<T.blend.lo?'Still chunky':D.blended>T.blend.hi?'Overblended and melting':'Smooth');}
    if(b.a==='top'){const a=D.top[b.k]||0;want.top[b.k]=1;c(ING[b.k].n,a>.1?1:0,1,a>.1?'On top':'Left off');if(a>.1)q('Topping',fit(a,T.top),.8,a<T.top.lo?'A bit mean with it':a>T.top.hi?'Spilling out of the lid':'A neat cap');}
    if(b.a==='fin'){const a=D.fin[b.k]||0;want.fin[b.k]=1;c(ING[b.k].n,a>.1?1:0,.8,a>.1?'On there':'Left off');if(a>.1)q('Finish',fit(a,T.drz),.6,a<T.drz.lo?'Barely there':a>T.drz.hi?'Heavy paw':'Light and even');}
  }
  for(const l of dr.lids)c(LIDS[l],D.lid.has(l)?1:0,.5,D.lid.has(l)?'On':'Missing');
  for(const l of D.lid)if(!dr.lids.includes(l))c(LIDS[l],0,.4,'Not the lid for this drink');
  // Order of build
  const idOf=b=>b.a==='pump'?'pump:'+b.k:b.a==='fill'?'fill:'+b.k:b.a==='top'?'top:'+b.k:b.a==='fin'?'fin:'+b.k:b.a==='bag'?'bag:'+b.k:b.a==='steam'?null:b.a;
  const seq=dr.b.map(idOf).filter(Boolean),got=D.log.filter(e=>seq.includes(e));let bad=0,tot=0,first='';
  for(let i=0;i<seq.length;i++)for(let j=i+1;j<seq.length;j++){if(seq[i].startsWith('pump')&&seq[j].startsWith('pump'))continue;const a=got.indexOf(seq[i]),b=got.indexOf(seq[j]);if(a<0||b<0)continue;tot++;if(a>b){bad++;if(!first)first=seq[i];}}
  if(tot)q('Order of build',1-bad/tot*1.6,1,bad?(dr.id.includes('mac')?'A macchiato needs its shots last':'Some steps went in out of order'):'Built in the right order');
  let cl=1,cn=[];if(S.wand){cl-=.45;cn.push('wand left dirty');}if(S.pf.spent){cl-=.35;cn.push('basket not knocked out');}if(D.spill){cl-=.35;cn.push('a spill');}q('Clean bar',cl,.8,cn.length?cn.join(', ').replace(/^./,m=>m.toUpperCase()):'Spotless');
  // Things nobody ordered
  const ex=[];for(const k in D.pumps)if(!want.pumps[k]&&D.pumps[k]>.2)ex.push(ING[k].n);for(const k in D.fills)if(!want.fills[k]&&D.fills[k]>.5)ex.push(ING[k].n);for(const k in D.top)if(!want.top[k])ex.push(ING[k].n);for(const k in D.fin)if(!want.fin[k])ex.push(ING[k].n);
  if(D.bag&&!hasBag)ex.push(ING[D.bag].n);if(D.milk&&!hasMilk)ex.push('Steamed milk');if(D.ice&&!dr.b.some(b=>b.a==='ice'))ex.push('Ice');if(D.shots&&!dr.b.some(b=>b.a==='shots'))ex.push('Espresso');
  const avg=L=>{const w=L.reduce((a,x)=>a+x.w,0);return w?L.reduce((a,x)=>a+x.s*x.w,0)/w:1;};
  const cp=avg(C),ql=avg(Q)*Math.min(1,.35+cp*.65);ex.forEach(e=>C.push({n:e,s:0,w:0,note:'Nobody ordered that'}));
  const score=Math.round(clamp(100*(cp*.5+ql*.5)-ex.length*9,0,100));
  return {C,Q,comp:Math.round(clamp(cp*100-ex.length*9,0,100)),qual:Math.round(ql*100),score,paws:score>=94?5:score>=84?4:score>=70?3:score>=50?2:1};
}
if(typeof module!=='undefined')module.exports={};
