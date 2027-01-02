// Shiba on Bar: play, controls and screens.
'use strict';
const $=id=>document.getElementById(id);
const SKEY='shibaonbar1';
const save=Object.assign({diff:'easy',coat:'red',bandana:'#7f9150',apron:'#55504b',machine:'#c0141f',owned:[],tips:0,xp:0,made:0,best:{},sound:true,music:true,haptics:true,quality:'high',seen:0},(()=>{try{return JSON.parse(localStorage.getItem(SKEY))||{};}catch(e){return {};}})());
const persist=()=>{try{localStorage.setItem(SKEY,JSON.stringify(save));}catch(e){}};
const DIFF={easy:{n:'Easy',d:'Kohi walks you through every step and the gauges show where to stop.',x:1},med:{n:'Medium',d:'A short list of what goes in. No amounts, no target marks.',x:1.6},exp:{n:'Expert',d:'Just the ticket. The grinder drifts, and a fast hand earns more.',x:2.5}};
const S={phase:'title',D:null,pulls:[],pf:null,pit:null,wand:false,grind:0,ideal:0,hold:null,st:0,fx:{}};
const easy=()=>save.diff==='easy',exp=()=>save.diff==='exp';
const pawSvg='<svg viewBox="0 0 24 24" class="%"><ellipse cx="12" cy="16" rx="6" ry="5"/><ellipse cx="5" cy="10" rx="2.3" ry="3.2"/><ellipse cx="9.5" cy="6" rx="2.3" ry="3.4"/><ellipse cx="14.5" cy="6" rx="2.3" ry="3.4"/><ellipse cx="19" cy="10" rx="2.3" ry="3.2"/></svg>';
const paws=(n,big)=>`<span class="pw${big?' big':''}" role="img" aria-label="${n} of 5 paws">${[1,2,3,4,5].map(i=>pawSvg.replace('%',i<=n?'y':'')).join('')}</span>`;
const pawsFor=s=>s>=94?5:s>=84?4:s>=70?3:s>=50?2:1;
const rank=()=>RANKS.filter(r=>save.xp>=r[0]).pop();

// ---- Orders
const resetBar=()=>{S.D=null;S.pulls=[];S.held=0;S.pf={basket:2,dose:0,lev:false,tamp:0,spent:false};S.pit={k:null,oz:0,temp:38,air:0,coarse:0,on:false,steamed:false,swirl:0};S.wand=false;S.brew=null;S.hold=null;S.pouring=false;S.marks=0;};
resetBar();
function startShift(){const lv=save.xp>=60?3:save.xp>=20?2:1,pool=DRINKS.filter(d=>d.lv<=(exp()?3:lv)),q=[];while(q.length<5){const d=pool[Math.floor(Math.random()*pool.length)];if(q.some(o=>o.id===d.id))continue;q.push({id:d.id,z:easy()?1:[0,1,1,2][Math.floor(Math.random()*4)]});}S.q=q;S.qi=0;S.res=[];S.mode='shift';dialIn(true);startOrder(q[0]);}
function dialIn(fresh){S.grind=0;S.ideal=easy()?0:(Math.random()<.5?-1:1)*(exp()?(1+Math.round(Math.random())):1);if(fresh)S.nPull=0;}
function practice(id,z){S.mode='practice';S.q=[{id,z}];S.qi=0;S.res=[];dialIn(true);startOrder(S.q[0]);}
function startOrder(o){resetBar();S.o=o;S.dr=DR[o.id];S.steps=compile(S.dr,o.z,S);S.cur=S.steps[0];S.phase='play';S.t0=performance.now();S.peeks=0;closeSheet();$('top').hidden=$('bot').hidden=false;K.happy=0;K.glance=0;goTo('cups',true);ticket();refresh();}
const DN=(o)=>`${SIZES[DR[o.id].t][o.z].n} ${DR[o.id].n}`;
function ticket(){const d=S.dr,sz=SIZES[d.t][S.o.z];$('tn').textContent=d.n;$('tc').textContent=`${sz.n}, ${sz.oz} oz, ${d.t==='hot'?'hot':'cold cup'}`+(exp()?`  [${d.code}]`:'')+(S.mode==='shift'?`   Order ${S.qi+1} of ${S.q.length}`:'');}
// A step that is only true because nothing has happened yet does not count as done.
const ticked=s=>s.done()&&(s.i<S.cur.i||!/^(wipe|knock)$/.test(s.id));
const nextStep=()=>S.steps.find(s=>!s.done());

function coach(){const c=$('coach'),s=S.cur;c.className=easy()?'':exp()?'exp':'list';
  if(easy()){const n=S.steps.filter(ticked).length;c.innerHTML=`<b>${s.t}</b><span>${s.h}</span><em>${s.why}</em><div class="pr" style="width:${n/S.steps.length*100}%"></div>`;}
  else if(!exp()){const seen=new Set();c.innerHTML='<div id="list">'+S.steps.filter(x=>!['cup','pass','knock','wipe','swirl','tamp','milk','shots'].includes(x.id)).map(x=>{const m=x.id==='steam'?ING[S.dr.b.find(b=>b.a==='steam').k].n+', '+x.m.toLowerCase().replace('steam, ',''):x.id==='grind'?null:x.m;if(!m||seen.has(m))return '';seen.add(m);return `<i class="${x.done()?'d':''}">${m}</i>`;}).join('')+'</div>';}
  else c.innerHTML=`<b id="clk"></b>`;
}
function toast(m,k=''){const t=$('toast');t.innerHTML='';const d=document.createElement('div');d.className=k;d.textContent=m;t.append(d);clearTimeout(S.tt);S.tt=setTimeout(()=>t.innerHTML='',2300);}
const nope=m=>{toast(m,'bad');FX.hmm();K.tiltT=.38;buzz(18);return false;};
const needCup=()=>S.D?[...S.D.lid].some(l=>l!=='sleeve')?nope('The lid is on. Tap it at the lids to take it off.'):true:nope('Grab a cup first');
const yay=(m)=>{FX.good();K.mood=1;if(m&&easy())toast(m,'ok');};

// ---- Moving along the bar
function goTo(id,snap){const i=typeof id==='number'?clamp(id,0,STATIONS.length-1):STATIONS.findIndex(s=>s.id===id);if(S.hold)release();if(S.pit.on&&STATIONS[i].id!=='steam')steamOff();S.st=i;S.sid=STATIONS[i].id;if(snap)S.snap=1;panel();strip();}
function strip(){const el=$('strip');if(!el.children.length)el.innerHTML=STATIONS.map((s,i)=>`<button data-st="${i}">${s.n}</button>`).join('');const nx=easy()&&S.cur?S.cur.st:'';[...el.children].forEach((b,i)=>{b.className=(i===S.st?'on ':'')+(STATIONS[i].id===nx?'nx':'');});const b=el.children[S.st];if(S.stripI!==S.st){S.stripI=S.st;el.scrollTo({left:b.offsetLeft-el.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});}
  const go=$('go'),s=S.cur;go.hidden=!(easy()&&s&&s.st!==S.sid);if(!go.hidden)go.textContent='Walk to '+STATIONS.find(x=>x.id===s.st).n.toLowerCase();}

// ---- Control panels
const B=(act,k,l,o={})=>`<button class="k ${o.c||''}${o.hi?' hi':''}" data-act="${act}" data-k="${k}" ${o.h?'data-h="1"':''} ${o.dis?'disabled':''}>${o.dot?`<u style="background:${o.dot}"></u>`:''}<span>${l}</span>${o.n?`<s>${o.n}</s>`:''}${o.f?'<div class="f"></div>':''}</button>`;
const gau=(id,l)=>`<div class="gau" id="${id}"><p><span>${l}</span><b></b></p><div><div class="z" hidden></div><div class="v"></div></div></div>`;
function setG(id,v,max,txt,lo,hi){const g=$(id);if(!g)return;g.querySelector('.v').style.width=clamp(v/max)*100+'%';const b=g.querySelector('b');if(b.textContent!==txt)b.textContent=txt;const z=g.querySelector('.z');if(easy()&&lo!==undefined&&lo!==null){z.hidden=false;z.style.left=lo/max*100+'%';z.style.width=(hi-lo)/max*100+'%';}else z.hidden=true;}
const isCur=(id,k)=>easy()&&S.cur&&S.cur.id===id&&(k===undefined||S.cur.k===k);
const cnt=k=>exp()||!S.D||!S.D.pumps[k]?'':'×'+(Math.round(S.D.pumps[k]*10)/10);
const ofSt=st=>Object.keys(ING).filter(k=>ING[k].st===st);
const PANEL={
  cups:()=>`<div class="g g3">${['hot','cold'].map(t=>[0,1,2].map(i=>B('cup',t+i,`${SIZES[t][i].n}<br>${t==='hot'?'Paper':'Clear'} ${SIZES[t][i].oz}`,{c:(S.D&&S.D.t===t&&S.D.s===i?'sel':''),hi:easy()&&S.cur.id==='cup'&&S.dr.t===t&&S.o.z===i})).join('')).join('')}</div>${S.D?`<div class="row" style="margin-top:8px">${B('dump','','Tip it out and start again',{c:'dk'})}</div>`:''}`,
  pumps:()=>`<div class="g ${S.sid==='sauce'?'g2':'g3'}">${ofSt(S.sid).map(k=>B('pump',k,ING[k].s,{h:1,f:1,dot:ING[k].c,n:cnt(k),hi:isCur('pump:'+k)})).join('')}</div><p class="hint">Hold until it clicks. One click is one pump.</p>`,
  milk:()=>gau('g1',S.pit.k?ING[S.pit.k].s+' in the jug':'Steaming jug')+`<div class="g g3">${ofSt('milk').map(k=>B('milkPick',k,ING[k].s,{dot:ING[k].c,c:S.mk===k?'sel':'',hi:easy()&&S.cur.st==='milk'&&S.cur.k===k&&S.mk!==k})).join('')}</div><div class="row" style="margin-top:8px">${B('jug','','Fill the jug',{h:1,c:'r',hi:isCur('milk')&&S.mk===S.cur.k})}${B('pourCup','','Pour in cup',{h:1,c:'r',hi:easy()&&S.cur.id.startsWith('fill:')&&S.cur.st==='milk'&&S.mk===S.cur.k})}</div>`,
  grind:()=>gau('g1','On the scale')+`<div class="row">${B('basket',1,'Single<br>9 g',{c:S.pf.basket===1?'sel':'',hi:isCur('grind',1)&&S.pf.basket!==1})}${B('basket',2,'Double<br>18 g',{c:S.pf.basket===2?'sel':'',hi:isCur('grind',2)&&S.pf.basket!==2})}${easy()?'':B('finer','','Finer',{c:'dk'})+B('coarser','','Coarser',{c:'dk'})}</div><div class="row" style="margin-top:8px">${S.pf.spent?B('knock','','Knock out the old coffee',{c:'sg big'}):B('grind','','Hold to grind',{h:1,c:'r big',hi:isCur('grind')&&S.cur.k===S.pf.basket})+B('sweep','','Brush off<br>a little',{c:'dk'})}</div>`,
  tamp:()=>gau('g1','Pressure')+`<div class="row">${B('level','','Level the grounds',{c:S.pf.lev?'sg':'',hi:isCur('tamp')&&!S.pf.lev})}${B('knock','','Knock out',{c:S.pf.spent?'':'dk',hi:isCur('knock')})}</div><div class="row" style="margin-top:8px">${B('tamp','','Hold to tamp',{h:1,c:'r big',hi:isCur('tamp')&&S.pf.lev})}</div>`,
  brew:()=>gau('g1','Espresso in the glass')+`<div class="row">${S.brew?B('stop','','Stop the shot',{c:'r big'}):B('pull','','Start the shot',{c:'r big',hi:isCur('brew')})}</div><div class="row" style="margin-top:8px">${B('shots','',S.held?`Pour ${plural(S.held,'shot')} in the cup`:'Pour shots',{hi:isCur('shots'),c:S.held?'':'dk'})}${S.pf.spent&&!S.brew?B('knock','','Knock out',{c:'sg'}):''}</div>`,
  steam:()=>gau('g1','Milk temperature')+gau('g2','Air stretched in')+`<div class="row">${B('steamT','',S.pit.on?'Stop the steam':'Open the steam',{c:S.pit.on?'dk big':'r big',hi:isCur('steam')&&!S.pit.on})}${B('stretch','','Hold to stretch',{h:1,c:S.pit.on?'r big':'dk big'})}</div><div class="row" style="margin-top:8px">${B('wipe','','Wipe and purge',{c:S.wand?'':'dk',hi:isCur('wipe')})}${B('swirl','','Tap and swirl',{c:S.pit.steamed&&!S.pit.swirl?'':'dk',hi:isCur('swirl')})}</div>`,
  pour:()=>gau('g1','Cup')+`<div class="pad" id="pad" data-pad="pour"><div class="h">Hold: pour from high</div><div class="l">Slide down: close to the surface</div></div>${S.held?`<div class="row" style="margin-top:8px">${B('shots','',`Pour ${plural(S.held,'shot')} in the cup`,{hi:isCur('shots')})}</div>`:''}`,
  hot:()=>gau('g1','Cup')+`<div class="row">${['earl','black'].map(k=>B('bag',k,ING[k].s,{dot:ING[k].c,c:S.D&&S.D.bag===k?'sel':'',hi:isCur('bag:'+k)})).join('')}</div><div class="row" style="margin-top:8px">${B('fill','water','Hold for hot water',{h:1,c:'r big',hi:isCur('fill:water')})}</div>`,
  taps:()=>gau('g1','Cup')+`<div class="g g3">${ofSt('taps').map(k=>B('fill',k,ING[k].s,{h:1,dot:ING[k].c,hi:isCur('fill:'+k)})).join('')}</div><p class="hint">Hold a tap to pour.</p>`,
  ice:()=>gau('g1','Cup')+`<div class="row">${B('scoop','','Scoop of ice',{c:'r big',n:S.D&&S.D.ice&&!exp()?S.D.ice:'',hi:isCur('ice')})}</div>`,
  shake:()=>gau('g1','Shakes')+`<div class="pad" id="pad" data-pad="shake">Swipe up and down, fast</div>`,
  blend:()=>gau('g1','Chunky to smooth')+`<div class="row">${B('blend','','Hold to blend',{h:1,c:'r big',hi:isCur('blend')})}</div><p class="hint">The cup goes into the jar and comes back on its own.</p>`,
  foam:()=>gau('g1','Foam on top')+`<div class="g g3">${ofSt('foam').map(k=>B('top',k,ING[k].s,{h:1,dot:ING[k].c,hi:isCur('top:'+k)})).join('')}</div>`,
  finish:()=>gau('g1','How much')+`<div class="g g3">${ofSt('finish').map(k=>B('fin',k,ING[k].s,{h:1,dot:ING[k].c,hi:isCur('fin:'+k)})).join('')}</div>`,
  lids:()=>`<div class="g g2">${Object.keys(LIDS).map(k=>B('lid',k,LIDS[k],{c:S.D&&S.D.lid.has(k)?'sel':'',hi:isCur('lid:'+k)})).join('')}</div><p class="hint">Tap again to take one off.</p>`,
  pass:()=>`<div class="row">${B('bell','','Ring the bell',{c:'r big',hi:isCur('pass')})}</div><div class="row" style="margin-top:8px">${B('dump','','Tip it out and start again',{c:'dk'})}</div>`,
};
PANEL.syr1=PANEL.syr2=PANEL.sauce=PANEL.pumps;
function panel(){$('panel').innerHTML=PANEL[S.sid]();gauges();}
const stepOf=(id,k)=>S.steps.find(s=>s.id===id&&(k===undefined||s.k===k));
function gauges(){const D=S.D,p=S.pit,c=S.cur;const lv=level(D),cupT=()=>{let lo,hi;const f=c&&(c.id.startsWith('fill:')||c.id==='pour')&&c.st===S.sid?c:null;if(f){lo=f.lo;hi=f.hi;}setG('g1',lv,1.1,exp()?'':D?Math.round(lv*100)+'% full':'No cup',lo,hi);};
  switch(S.sid){
    case 'milk':{const s=c&&c.id==='milk'?c:null,f=c&&c.id.startsWith('fill:')&&c.st==='milk'?c:null;if(f||S.hold&&S.hold.act==='pourCup'){const g=$('g1');g&&(g.querySelector('span').textContent='Cup');setG('g1',lv,1.1,exp()?'':Math.round(lv*100)+'% full',f&&f.lo,f&&f.hi);}else setG('g1',p.oz,20,exp()?'':p.oz.toFixed(1)+' oz',s&&s.lo,s&&s.hi);break;}
    case 'grind':{const d=T.dose[S.pf.basket];setG('g1',S.pf.spent?0:S.pf.dose,S.pf.basket===2?24:14,S.pf.spent?'Used':S.pf.dose.toFixed(1)+' g',d.lo,d.hi);W.screen((S.pf.spent?0:S.pf.dose).toFixed(1)+' g');break;}
    case 'tamp':setG('g1',S.hold&&S.hold.act==='tamp'?S.hold.v:S.pf.tamp,50,(S.hold&&S.hold.act==='tamp'?S.hold.v:S.pf.tamp).toFixed(0)+' lb',T.tamp.lo,T.tamp.hi);break;
    case 'brew':{const b=S.brew,l=b||S.last,ris=S.dr.b.some(x=>x.ris),y=(ris?T.yieldRis:T.yieldStd)[b?b.k:S.pf.basket];setG('g1',l?l.y:0,60,l?`${l.y.toFixed(0)} g   ${l.t.toFixed(0)} s`:'0 g   0 s',y.lo,y.hi);break;}
    case 'steam':{const s=stepOf('steam'),f=s&&T.foam[s.foam];setG('g1',p.temp-32,158,p.oz?Math.round(p.temp)+'°F':'No milk',s&&s.lo-32,s&&s.hi-32);setG('g2',p.air,85,exp()?'':Math.round(p.air)+'%',f&&f.lo,f&&f.hi);break;}
    case 'pour':case 'hot':case 'taps':case 'ice':cupT();break;
    case 'shake':setG('g1',D?D.shake:0,28,D?String(D.shake):'0',T.shake.lo,T.shake.hi);break;
    case 'blend':setG('g1',D?D.blended:0,42,D&&D.blended>0?D.blended.toFixed(0)+' s':'',T.blend.lo,T.blend.hi);break;
    case 'foam':case 'finish':{const t=S.sid==='foam'?D&&D.top:D&&D.fin,pre=S.sid==='foam'?'top:':'fin:',k=S.hold&&S.hold.k||S.lastK||(c&&c.id.startsWith(pre)?c.k:null);const r=S.sid==='foam'?T.top:T.drz;setG('g1',t&&k&&t[k]||0,S.sid==='foam'?1.7:1.9,'',r.lo,r.hi);break;}
  }}
function refresh(){if(S.phase!=='play')return;const was=S.cur;S.cur=nextStep()||S.steps[S.steps.length-1];if(was!==S.cur&&was&&was.done&&was.done())yay();coach();panel();strip();cupView();}

// ---- Taps
const TAP={
  cup:k=>{const t=k.startsWith('hot')?'hot':'cold',s=+k.slice(-1);if(S.D&&S.D.layers.length)return nope('There is a drink in that one. Tip it out first.');S.D=newDrink(t,s);FX.paper();S.fx.grab=.5;},
  dump:()=>{if(!S.D)return;S.D=null;S.pulls=[];S.held=0;FX.knock();toast('Poured away. It happens to everyone.');goTo('cups');},
  milkPick:k=>{S.mk=k;FX.clink();},
  basket:k=>{if(S.pf.dose>0&&!S.pf.spent&&S.pf.basket!=k){S.pf.dose=0;}S.pf.basket=+k;S.pf.lev=false;S.pf.tamp=0;FX.clink();},
  finer:()=>{S.grind=clamp(S.grind+1,-4,4);FX.click();toast('Grind: '+gl());},coarser:()=>{S.grind=clamp(S.grind-1,-4,4);FX.click();toast('Grind: '+gl());},
  sweep:()=>{S.pf.dose=Math.max(0,S.pf.dose-.3);FX.click();},
  knock:()=>{if(!S.pf.spent&&!S.pf.dose)return nope('The basket is already empty');FX.knock();buzz(25);S.fx.knock=.4;S.pf={basket:S.pf.basket,dose:0,lev:false,tamp:0,spent:false};},
  level:()=>{if(S.pf.spent)return nope('That coffee is used. Knock it out.');if(S.pf.dose<2)return nope('Nothing in the basket yet');S.pf.lev=true;FX.tap();S.fx.lev=.4;},
  pull:()=>{const f=S.pf;if(f.spent)return nope('That coffee is used. Knock it out.');if(f.dose<4)return nope('Grind some coffee first');if(!f.tamp)return nope('Tamp it first, or water will race straight through');
    const d=T.dose[f.basket].v;let k=1+.15*(S.grind-S.ideal)+.045*(f.dose-d)*(f.basket===1?1.6:1)+.007*(clamp(f.tamp,5,45)-30);if(!f.lev)k*=.72;S.brew={k:f.basket,t:0,y:0,f:clamp(k,.4,2),T:27.5*clamp(k,.4,2),std:T.yieldStd[f.basket].v};S.last=null;FX.click();buzz(12);},
  stop:()=>{const b=S.brew;if(!b)return;S.brew=null;A.c&&A.loop('brew',0);S.last=b;const f=S.pf;S.pulls.push({k:b.k,y:b.y,t:b.t,tq:b.T,dose:f.dose,tamp:f.tamp,lev:f.lev,used:0});S.held+=b.k;f.spent=true;f.tamp=0;FX.click();S.nPull=(S.nPull||0)+1;
    if(!easy())toast(b.T<25?'That ran fast. Try finer.':b.T>30?'That dragged. Try coarser.':b.y<4?'Hardly anything came out':'Nice flow',b.T>=25&&b.T<=30?'ok':'');if(exp()&&S.nPull%3===0)S.ideal=clamp(S.ideal+(Math.random()<.5?-1:1),-3,3);},
  shots:()=>{if(!S.held)return nope('No shots pulled yet');if(!needCup())return false;S.fx.shots=.9;const D=S.D,n=S.held;S.held=0;note(D,'shots');for(const p of S.pulls)if(!p.used){p.used=1;D.pulls.push(p);}setTimeout(()=>{if(S.D!==D)return;const over=D.pourOz>0||D.ice>0&&D.layers.length&&!Object.keys(D.fills).some(k=>k==='coldbrew');addLayer(D,'shots',n*SHOTOZ);D.shots+=n;if(D.pourOz>0){D.marked=true;D.art=null;}else if(!over&&D.t==='hot')stir(D);spillCheck();FX.clink();refresh();},650);A.noise(.7,.16,700,1);},
  steamT:()=>{if(S.pit.on){steamOff();return;}if(S.pit.oz<1)return nope('No milk in the jug');if(S.pit.steamed&&S.pit.temp>100)toast('Steaming it twice costs sweetness');S.pit.on=true;S.wand=true;S.pit.swirl=0;FX.purge();},
  wipe:()=>{if(S.pit.on)return nope('Close the steam first');S.wand=false;S.fx.wipe=.8;FX.purge();W.puff(W.wandTip,6,.16,.09);},
  swirl:()=>{if(!S.pit.steamed)return nope('Steam the milk first');S.pit.swirl++;S.pit.coarse=Math.max(0,S.pit.coarse-.45);S.fx.swirl=1;FX.tap();buzz(15);},
  bag:k=>{if(!needCup())return false;S.D.bag=S.D.bag===k?null:k;if(S.D.bag)note(S.D,'bag:'+k);FX.paper();},
  scoop:()=>{if(!needCup())return false;if(S.D.ice>=5)return nope('There is no more room');S.fx.scoop=.55;const D=S.D;note(D,'ice');D.ice++;setTimeout(()=>{FX.ice();spillCheck();cupView();},260);},
  lid:k=>{const D=S.D;if(!D)return nope('Grab a cup first');if(D.lid.has(k))D.lid.delete(k);else{if(k!=='sleeve')for(const l of ['sip','flat','dome'])D.lid.delete(l);if(D.t==='hot'&&k==='flat')return nope('That lid is for cold cups');if(D.t==='cold'&&k==='sip')return nope('That lid is for hot cups');D.lid.add(k);}FX.lid();buzz(10);},
  bell:()=>{if(!S.D)return nope('There is no drink to send');FX.bell();S.fx.bell=.5;K.mood=1;finish();},
};
const gl=()=>S.grind===0?'middle':Math.abs(S.grind)+(S.grind>0?' finer':' coarser');
function steamOff(){S.pit.on=false;S.pit.steamed=true;A.c&&A.loop('steam',0);refresh();}
function spillCheck(){const D=S.D;if(!D)return;const l=level(D);if(l>1.02){const o=(l-1)*D.cap;D.spill+=o;const t=D.layers.reduce((a,x)=>a+x.oz,0);if(t>0)D.layers.forEach(x=>x.oz*=Math.max(0,1-o/t));W.splash(W.cup.position.clone().add(V3(.03,.12,.03)),D.layers.length?D.layers[D.layers.length-1].c:'#fff',14,.35);if(!S.sp||performance.now()-S.sp>1500){S.sp=performance.now();nope('Over the top');}}}

// ---- Holds: pressed and timed by feel
const HOLD={
  pump:{go:()=>needCup(),t:(h,dt)=>{const D=S.D,k=h.k,p=W.pumps[k];if(h.p>=1){p.press=1;return;}const d=Math.min(1-h.p,dt/.4);h.p+=d;p.press=h.p;D.pumps[k]=(D.pumps[k]||0)+d;note(D,'pump:'+k);addLayer(D,k,d*ING[k].oz);if(h.p>=1){D.pumps[k]=Math.round(D.pumps[k]*100)/100;FX.pump();buzz(14);h.click=1;const b=document.querySelector(`[data-act=pump][data-k=${k}]`);if(b){let s=b.querySelector('s');if(!s&&!exp()){s=document.createElement('s');b.append(s);}if(s)s.textContent=cnt(k);}}},
    end:h=>{W.pumps[h.k].press=0;if(easy()&&h.p<1){const D=S.D,d=1-h.p;D.pumps[h.k]=Math.round((D.pumps[h.k]+d)*100)/100;addLayer(D,h.k,d*ING[h.k].oz);FX.pump();}},keep:1},
  jug:{go:()=>!S.mk?nope('Pick a milk first'):S.pit.k&&S.pit.k!==S.mk&&S.pit.oz>.3?(S.pit={k:null,oz:0,temp:38,air:0,coarse:0,on:false,steamed:false,swirl:0},toast('Jug rinsed for the new milk'),true):true,t:(h,dt)=>{const p=S.pit;if(p.steamed){Object.assign(p,{oz:0,temp:38,air:0,coarse:0,steamed:false,swirl:0});}p.k=S.mk;p.oz=Math.min(20,p.oz+dt*4.6);h.s='pour';},end:()=>{}},
  pourCup:{go:()=>!S.mk?nope('Pick a milk first'):needCup(),t:(h,dt)=>fillCup(S.mk,dt,h),end:()=>{}},
  fill:{go:()=>needCup(),t:(h,dt)=>fillCup(h.k,dt,h),end:()=>{}},
  grind:{go:()=>S.pf.spent?nope('Knock out the old coffee first'):true,t:(h,dt)=>{S.pf.dose=Math.min(26,S.pf.dose+dt*(S.pf.basket===2?6.2:4));S.pf.lev=false;S.pf.tamp=0;h.s='grind';},end:()=>{}},
  tamp:{go:()=>S.pf.spent?nope('That coffee is used. Knock it out.'):S.pf.dose<2?nope('Nothing in the basket yet'):true,t:(h,dt)=>{h.v=Math.min(50,(h.v||0)+dt*(19+Math.max(0,h.v||0)*.15));if(Math.abs(h.v-30)<.7&&!h.b){h.b=1;easy()&&buzz(20);}},end:h=>{S.pf.tamp=h.v||0;FX.tap();}},
  stretch:{go:()=>S.pit.on?true:nope('Open the steam first'),t:()=>{},end:()=>{}},
  blend:{go:()=>needCup()&&(level(S.D)<.05?nope('Nothing to blend yet'):!S.D.ice?nope('It needs ice'):true),t:(h,dt)=>{const D=S.D;if(!D.blended){note(D,'blend');stir(D);}D.blended=Math.min(42,D.blended+dt*5);h.s='blend';if(D.blended>4&&!h.m){h.m=1;const L=D.layers[0];L.c=mixCol([{k:'x',oz:L.oz,c:L.c,w:1},{k:'y',oz:L.oz*.35,c:'#ffffff',w:1}]);}},end:()=>{}},
  top:{go:h=>needCup(),t:(h,dt)=>{const D=S.D;S.lastK=h.k;D.top[h.k]=Math.min(1.7,(D.top[h.k]||0)+dt*.8);note(D,'top:'+h.k);h.s='whip';},end:()=>{}},
  fin:{go:()=>needCup(),t:(h,dt)=>{const D=S.D;S.lastK=h.k;D.fin[h.k]=Math.min(1.9,(D.fin[h.k]||0)+dt*.85);note(D,'fin:'+h.k);h.s=ING[h.k].dust?'dust':'';},end:()=>{}},
};
function fillCup(k,dt,h){const D=S.D,o=dt*D.cap*.27;D.fills[k]=(D.fills[k]||0)+o;note(D,'fill:'+k);let c=ING[k].c;if(k==='water'&&D.bag)c=ING[D.bag].c;const under=D.layers.length&&!D.ice;addLayer(D,k,o,c);if(under&&!['coldbrew'].includes(k)||k==='water')stirSoft(D);h.s='pour';spillCheck();}
const stirSoft=D=>{if(D.layers.length>1){const hasSauce=0;stir(D);}};
function startHold(act,k,el){const H=HOLD[act];if(!H)return;const h={act,k,p:0,t:0,el};if(!H.go(h))return;S.hold=h;if(el)el.classList.add('dn');}
function release(){const h=S.hold;if(!h)return;S.hold=null;HOLD[h.act]&&HOLD[h.act].end(h);if(h.el)h.el.classList.remove('dn');for(const k of ['pour','grind','blend','whip'])A.c&&A.loop(k,0);if(h.act!=='stretch')refresh();else{const b=document.querySelector('[data-act=stretch]');b&&b.classList.remove('dn');}}
function tap(act,k){A.init();const r=TAP[act]&&TAP[act](k);if(S.phase==='play'&&act!=='bell')refresh();return r;}

// ---- Pouring and latte art
const pad={on:false};
function padDown(e,el){pad.on=true;pad.id=e.pointerId;pad.r=el.getBoundingClientRect();pad.x=e.clientX;pad.y0=pad.y=e.clientY;pad.dir=0;pad.ax=e.clientX;pad.kind=el.dataset.pad;
  if(pad.kind==='pour'){if(S.pit.oz<.05&&!S.D){pad.on=false;nope('Nothing to pour yet');return;}if(!needCup()){pad.on=false;return;}if(S.pit.oz<.05){pad.on=false;nope(S.D.pourOz?'The jug is empty':'Fill and steam the jug first');return;}S.pouring=true;if(!S.D.artS)S.D.artS={low:0,leaf:0,x:0,n:0};padMove(e);}
  else{if(!needCup()){pad.on=false;return;}if(level(S.D)<.05){pad.on=false;nope('Nothing to shake yet');return;}pad.n0=S.D.shake;pad.pk=e.clientY;}}
function padMove(e){if(!pad.on)return;pad.x=e.clientX;pad.y=e.clientY;
  if(pad.kind==='pour'){S.low=(pad.y-pad.r.top)/pad.r.height>.5;const el=$('pad');if(el)el.className='pad '+(S.low?'lo':'hi');const d=e.clientX-pad.ax,a=S.D&&S.D.artS;if(a&&Math.abs(d)>16){const s=Math.sign(d);if(s!==pad.dir&&pad.dir!==0&&S.low)a.leaf++;pad.dir=s;pad.ax=e.clientX;}else if(a&&pad.dir&&d*pad.dir>0)pad.ax=e.clientX;}
  else{const d=e.clientY-pad.pk;if(Math.abs(d)>26){const s=Math.sign(d);if(s!==pad.dir){pad.dir=s;S.fx.shk=.16;S.shD=s;pad.half=(pad.half||0)+1;FX.shake();buzz(8);if(pad.half%2===0)shakeOne();}pad.pk=e.clientY;}}}
function shakeOne(){const D=S.D;if(!D)return;D.shake++;if(D.shake>=3&&!D.shaken){D.shaken=true;note(D,'shake');stir(D);const L=D.layers[0];L.c=mixCol([{k:'x',oz:L.oz,c:L.c,w:1},{k:'y',oz:L.oz*.12,c:'#fff3dd',w:1}]);}gauges();}
function padUp(){if(!pad.on)return;const moved=Math.abs(pad.y-pad.y0)>10;pad.on=false;if(pad.kind==='pour'){S.pouring=false;A.c&&A.loop('pour',0);if(S.D){S.D.pourLv=level(S.D);gradeArt(S.D);}}else if(!moved&&S.D){S.fx.shk=.16;S.shD=-(S.shD||1);FX.shake();shakeOne();}const el=$('pad');if(el)el.classList.remove('hi','lo');S.hold=null;refresh();}
function pourTick(dt){const D=S.D,p=S.pit;if(!D||p.oz<=0){S.pouring=false;return;}const r=Math.min(p.oz,dt*D.cap*(S.low?.15:.21)),f=p.steamed?p.air/100*.9:0;p.oz-=r;note(D,'pour');if(!D.milk)D.milk={k:p.k,temp:p.temp,air:p.air,coarse:p.coarse,swirl:p.swirl,steamed:p.steamed};D.pourOz+=r;const c=ING[p.k].c;
  addLayer(D,'m_'+p.k,r,c);if(D.layers.length>1){const t=D.layers.pop();D.layers.push(t);stir(D);}D.foamOz+=r*f;const l=level(D),a=D.artS;if(S.low&&l>.42&&p.steamed)a.low+=dt;
  if(p.steamed){drawArt(D);}spillCheck();A.loop('pour',.09,S.low?900:620,1.2);}
function drawArt(D){if(!D.artCv){D.artCv=TX.cv(256,256,()=>{});D.artTx=new THREE.CanvasTexture(D.artCv);D.artTx.colorSpace=THREE.SRGBColorSpace;D.artTx.anisotropy=4;}D.art=D.art||{kind:'heart',q:0};
  const g=D.artCv.getContext('2d'),a=D.artS,m=D.milk,base=D.layers.length?vis(D.layers[0]):'#c89a6a',lv=level(D),cof=D.shots>0||D.pumps.chai>0||D.bag;
  const b=hex2(base),dk=toHex(b.map((v,i)=>cof?v*[.8,.68,.55][i]:v)),mid=toHex(b.map((v,i)=>cof?v*[.95,.85,.72][i]:v)),wh='#fff6e6';g.filter='none';const r=g.createRadialGradient(128,128,20,128,128,128);r.addColorStop(0,mid);r.addColorStop(1,dk);g.fillStyle=r;g.fillRect(0,0,256,256);
  const bl=clamp(m.coarse*2.2+(m.swirl?0:1.4),0,5),foam=clamp(m.air/25,.2,1.5),s=clamp(a.low/1.5)*foam;if(bl>.3)g.filter=`blur(${bl.toFixed(1)}px)`;g.fillStyle=wh;
  if(m.air>42){g.globalAlpha=.9;g.beginPath();g.arc(128,128,lerp(30,112,clamp((lv-.5)*2.4)),0,7);g.fill();g.globalAlpha=1;}
  if(s>.04){if(a.leaf>=2){const n=Math.min(7,a.leaf);for(let i=0;i<n;i++){const q=i/(n-1||1),y=lerp(60,190,q),w=lerp(.45,1,Math.sin(lerp(.5,2.5,q)))*88*clamp(s+.25);g.lineWidth=11;g.lineCap='round';g.strokeStyle=wh;g.beginPath();g.moveTo(128-w,y-w*.34);g.quadraticCurveTo(128,y+w*.42,128+w,y-w*.34);g.stroke();}g.beginPath();g.moveTo(128,38);g.lineTo(134,214);g.lineTo(122,214);g.fill();g.beginPath();g.ellipse(128,50,16,13,0,0,7);g.fill();}
    else{const w=s*88;g.beginPath();g.moveTo(128,128+w*.95);g.bezierCurveTo(128-w*1.5,128,128-w*.85,128-w*1.05,128,128-w*.45);g.bezierCurveTo(128+w*.85,128-w*1.05,128+w*1.5,128,128,128+w*.95);g.fill();}}
  g.filter='none';if(m.coarse>.25){const n=Math.round(m.coarse*26);g.fillStyle='#ffffffb0';g.strokeStyle='#7a4a2a50';for(let i=0;i<n;i++){const an=i*2.4,q=Math.sqrt((i+.5)/n)*112;g.beginPath();g.arc(128+Math.cos(an)*q,128+Math.sin(an)*q,2+(i*7)%5,0,7);g.fill();g.stroke();}}
  D.artTx.needsUpdate=true;}
function gradeArt(D){if(!D.art||!D.milk)return;const a=D.artS,m=D.milk,f=clamp(1-Math.abs(m.air-26)/46)*clamp(1-m.coarse*.5)*(m.swirl?1:.7);if(a.leaf>=2){D.art.kind='leaf';D.art.q=clamp(f*(.45+Math.min(a.leaf,6)*.095)*clamp(a.low/.9));}else{D.art.kind='heart';D.art.q=clamp(f*clamp(a.low/1.1)*(a.low>3.6?.8:1));}}

// ---- Input
function bind(){
  document.addEventListener('contextmenu',e=>e.preventDefault());
  const pn=$('panel');
  pn.addEventListener('pointerdown',e=>{A.init();const p=e.target.closest('[data-pad]');if(p){e.preventDefault();try{p.setPointerCapture(e.pointerId);}catch(x){}padDown(e,p);return;}const b=e.target.closest('[data-act]');if(!b||b.disabled)return;if(b.dataset.h){e.preventDefault();startHold(b.dataset.act,b.dataset.k,b);}});
  pn.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;if(!b.dataset.h)tap(b.dataset.act,b.dataset.k);else if(e.detail===0){startHold(b.dataset.act,b.dataset.k,b);setTimeout(release,420);}});
  addEventListener('pointermove',e=>{if(pad.on)padMove(e);else if(sw.on)swMove(e);});
  const up=()=>{if(pad.on)padUp();if(S.hold)release();sw.on=false;};addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('blur',up);
  const sw={on:false};const cv=$('gl'),ray=new THREE.Raycaster();
  cv.addEventListener('pointerdown',e=>{A.init();if(S.phase!=='play')return;sw.on=true;sw.x=e.clientX;sw.moved=0;const m=new THREE.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(m,R.cam);const h=ray.intersectObjects(W.pick)[0];if(h){const b=pn.querySelector(`[data-k="${h.object.userData.k}"]`)||(h.object.userData.k==='bell'&&pn.querySelector('[data-act=bell]'))||(h.object.userData.k==='ice'&&pn.querySelector('[data-act=scoop]'));if(b){if(b.dataset.h){startHold(b.dataset.act,b.dataset.k,b);sw.held=1;}else sw.tap=b;}}});
  const swMove=e=>{const d=e.clientX-sw.x;if(Math.abs(d)>42){sw.tap=null;if(S.hold)release();goTo(S.st-Math.sign(d));sw.x=e.clientX;FX.step();}};
  cv.addEventListener('pointerup',()=>{if(sw.tap){const b=sw.tap;sw.tap=null;tap(b.dataset.act,b.dataset.k);}});
  $('strip').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(b){FX.click();goTo(+b.dataset.st);}});
  $('go').onclick=()=>{A.init();goTo(S.cur.st);}; $('coach').onclick=()=>{if(easy()&&S.cur.st!==S.sid)goTo(S.cur.st);else if(!exp())pause();}; $('mbtn').onclick=pause;
  const keys={ArrowLeft:-1,ArrowRight:1};addEventListener('keydown',e=>{if(S.phase==='play'&&keys[e.key]&&!e.target.closest('#strip')){goTo(S.st+keys[e.key]);e.preventDefault();}if(e.key==='Escape')back();});
  addEventListener('resize',()=>R.size());
  document.addEventListener('visibilitychange',()=>{if(document.hidden){up();if(A.c)A.c.suspend();}else if(A.c)A.c.resume();});
}
function back(){if(S.phase==='play'){if($('sheet').firstChild)closeSheet();else pause();return true;}if(S.phase!=='title'){title();return true;}if(S.page){title();return true;}return false;}
window.appBack=back;

// ---- Frame
let last=0,acc=0,T0=0;
function frame(ts){requestAnimationFrame(frame);if(ts-acc<15.2)return;acc=ts;const dt=Math.min(.05,(ts-last)/1000||.016);last=ts;if(document.hidden)return;tick(dt);perf(dt);}
let pa=0,pn=0;function perf(dt){if(dt>=.05)return;pa+=dt;if(++pn<100)return;const m=pa/pn;pa=pn=0;if(m>.0215&&R.scale>.6){R.scale=Math.max(.6,R.scale*.86);R.size();}}
function tick(dt,nodraw){const t=T0+=dt;A.tick();
  for(const k in S.fx)if(S.fx[k]>0)S.fx[k]-=dt;
  if(S.phase==='play'){
    const h=S.hold;if(h){h.t+=dt;h.s=h.s;HOLD[h.act].t(h,dt);const f=h.el&&h.el.querySelector('.f');if(f)f.style.width=clamp(h.p)*100+'%';
      if(h.s==='pour')A.loop('pour',.11,h.act==='fill'?740:560,1.2);if(h.s==='grind')A.loop('grind',.2,1500,.5);if(h.s==='blend')A.loop('blend',.24,lerp(700,1900,clamp(S.D.blended/24)),.9);if(h.s==='whip')A.loop('whip',.13,4300,.5);if(h.s==='dust'&&t%.14<dt)FX.click();}
    if(S.pouring)pourTick(dt);
    const b=S.brew;if(b){b.t+=dt*4;const pre=5*b.f,q=(b.t-pre)/(b.T-pre);b.y=q<=0?0:b.std*Math.pow(q,1.12);A.loop('brew',.1+(q>0?.05:0),q>0?420:240,2);if(b.y>=60){b.y=60;TAP.stop();refresh();}}
    const p=S.pit;if(p.on){const st=h&&h.act==='stretch',m=12/Math.max(6,p.oz);p.temp+=dt*9.6*Math.pow(m,.6);const fat=p.k==='half'||p.k==='choc'?.85:1;if(st){p.air=Math.min(85,p.air+dt*11.5*fat);if(p.temp>104)p.coarse+=dt*.8;}A.loop('steam',st?.2:.13,st?3600+Math.sin(t*40)*900:1700-p.temp*3,st?.7:1.1);if(t%.09<dt)W.puff(W.pit.position.clone().add(V3(0,.12,0)),1,.14,.06);if(p.temp>196){steamOff();nope('That milk boiled');}}
    gauges();cupView();
    const c=nextStep();if(c&&c!==S.cur&&!S.hold&&!S.pouring)refresh();
    if(exp()){const e=$('clk');if(e){const s=(performance.now()-S.t0)/1000|0;const x=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;if(e.textContent!==x)e.textContent=x;}}
  }
  pose(dt,t);W.update(dt,t);K.update(dt,t);if(!nodraw)R.render(t);
}

// Put every prop, paw and the camera where this moment needs them.
const camP=V3(0,1.7,1.1),camL=V3(0,1,-.3);let fov=56;
const CAM={brew:[.3,1.5,.94,.2,1.07,-.36],steam:[.24,1.54,.9,.14,1.04,-.3],pour:[.18,1.64,.9,.1,1.0,-.2],pass:[.16,1.64,1.05,.04,1.05,-.3],cups:[.16,1.66,1.08,.05,1.04,-.34],tamp:[.17,1.58,.86,.07,1.0,-.26],blend:[.26,1.6,1.0,.16,1.08,-.34],syr1:[.2,1.64,1.02,.1,1.04,-.34],syr2:[.2,1.64,1.02,.1,1.04,-.34],grind:[.22,1.6,1.0,.12,1.1,-.36]};
function pose(dt,t){
  const X=S.st*SP,play=S.phase==='play',D=S.D,h=S.hold,fx=S.fx,pw=K.arms,c=W.cup,ttl=S.phase==='title';
  let dx=X-.13,dz=.25;if(ttl){dx=SX('brew')+.34;dz=.24;}
  const r=K.root.position;if(S.snap||ttl&&!S.tset){r.x=dx;r.z=dz;S.tset=ttl;}const was=r.x;r.x=damp(r.x,dx,5.5,dt);r.z=damp(r.z,dz,5,dt);const v=Math.abs(r.x-was)/Math.max(dt,.001),mv=Math.abs(r.x-dx)>.05;
  K.walk=damp(K.walk,clamp(v*1.6),10,dt);K.root.rotation.y=damp(K.root.rotation.y,clamp((dx-r.x)*-1.4,-.7,.7)*(mv?1:0),8,dt);if(K.walk>.3&&(S.stp=(S.stp||0)-dt)<0){S.stp=.34;FX.step();}
  // camera
  if(S.pouring||h&&/top|fin/.test(h.act))S.close=S.pouring?2.6:1.5;else S.close=Math.max(0,(S.close||0)-dt);
  const q=S.close>0&&play&&!mv?(S.sid==='pour'?[.25,1.8,.2,.2,.98,-.16]:[.3,1.72,.42,.2,1.0,-.25]):CAM[S.sid]||[.16,1.62,1.02,.06,1.03,-.33];let a,b,fv=R.land?40:57;
  if(ttl){a=V3(SX('brew')-.62+Math.sin(t*.14)*.03,1.36+Math.sin(t*.11)*.02,.1);b=V3(SX('brew')+.4,R.land?1.14:.96,.05);fv=R.land?42:58;}
  else if(S.phase==='result'){a=V3(X+.62,1.42,-.1);b=V3(X-.1,R.land?1.15:.9,.14);fv=R.land?44:60;}
  else {a=V3(r.x+.13+q[0]-.07,q[1]+.07,q[2]+.14);b=V3(r.x+.13+q[3]-.07,q[4]-(R.land?0:.05),q[5]);if(h&&/tamp|stretch|top|fin|pump/.test(h.act)||S.pouring)a.lerp(b,.14);a.z+=.32*K.walk;a.y+=.05*K.walk;}
  if(!ttl&&S.phase!=='result'&&!S.snap){camP.x+=r.x-was;camL.x+=r.x-was;}const k=S.snap?1:1-Math.exp(-5*dt);camP.lerp(a,k);camL.lerp(b,k);fov=lerp(fov,fv,k);R.cam.position.copy(camP);R.cam.lookAt(camL);if(R.cam.fov!==fov){R.cam.fov=fov;R.cam.updateProjectionMatrix();}{const want=R.land?(play?1:-1)*Math.min(230,R.w*.22):0;if(R.shift!==want){R.shift=want;want?R.cam.setViewOffset(R.w,R.h,want,0,R.w,R.h):R.cam.clearViewOffset();R.cam.updateProjectionMatrix();}}W.follow(r.x+.15);
  const foc=ttl||S.phase==='result'?camP.distanceTo(V3(r.x,1.2,r.z)):camP.distanceTo(V3(r.x+.3,1.0,S.sid==='brew'||S.sid==='grind'?-.36:-.24));R.focus=S.snap?foc:damp(R.focus,foc,6,dt);R.dofAmt=ttl||S.phase==='result'?1.25:.62;S.snap=0;
  // the cup
  const cw=V3(X+WX,CT+.0005,WZ),carry=V3(r.x+.3,CT+.14,-.02);if(['grind','tamp','brew','steam'].includes(S.sid))cw.x+=.2;if(S.sid==='brew'||S.sid==='steam')cw.z=-.12;let hid=false;
  const wk=play&&mv&&D;c.position.lerp(wk?carry:cw,1-Math.exp(-(wk?14:11)*dt));c.rotation.set(0,0,0);
  W.drawCup(D);if(D&&S.sid==='shake'&&(pad.on||fx.shk>0)){hid=true;}if(D&&S.sid==='blend'&&h)hid=true;if(D)c.visible=!hid;
  const H=D?W.DIM[D.t][D.s][2]:.13,top=c.position.y+H;
  // paws at rest on the counter edge
  const L=V3(r.x-.15,CT+.022,-.05),Rr=V3(r.x+.2,CT+.022,-.06);if(wk){L.copy(c.position).add(V3(-.05,.06,.03));Rr.copy(c.position).add(V3(.05,.06,.03));}
  const look=V3(c.position.x,CT+.1,c.position.z);W.pourFrom(null);W.stream2.visible=false;
  // portafilter
  const f=W.pf,pf=S.pf;f.visible=play&&['grind','tamp','brew'].includes(S.sid)&&!mv;f.rotation.set(0,0,0);W.pfC.visible=pf.dose>0||pf.spent;const fl=clamp(pf.dose/18/(pf.basket===1?.5:1),0,1.3);W.pfC.scale.y=pf.tamp||pf.spent?1:lerp(.3,1.7,fl);W.pfC.position.y=pf.tamp||pf.spent?.02:.01+.012*fl;W.pfC.material.color.set(pf.spent?'#26120a':'#5a301a');
  const pr=W.jugHome||V3();
  if(S.sid==='grind'){f.position.set(X+.1,CT+.165,-.37);look.copy(f.position);const st=h&&h.act==='grind';if(st){f.position.y+=Math.sin(t*90)*.0012;W.pourFrom(V3(X+.1,CT+.235,-.375),V3(X+.1,CT+.19,-.372),'#5a301a',.008);if(Math.random()<.4)W.splash(V3(X+.1,CT+.2,-.37),'#5a301a',1,.12);}Rr.copy(f.position).add(V3(.0,.02,.15));}
  W.tmp.visible=S.sid==='tamp'&&play&&!mv;
  if(S.sid==='tamp'){const kn=fx.knock>0;if(kn){f.position.set(X+.36,CT+.2+Math.abs(Math.sin(fx.knock*16))*.05,-.52);f.rotation.x=Math.PI-.3;}else f.position.set(X+.1,CT+.016,-.24);const tm=h&&h.act==='tamp',v=tm?h.v:0;W.tmp.position.set(X+.1,tm?CT+.046-.008*clamp(v/30)+(h.t<.18?(.18-h.t)*.5:0):CT+.014,-.24);if(!tm)W.tmp.position.set(X-.03,CT+.014,-.3);look.copy(f.position);
    if(tm)Rr.copy(W.tmp.position).add(V3(0,.1,.01));else Rr.copy(f.position).add(V3(.06,.02,.19));if(fx.lev>0){const s=Math.sin(fx.lev*40)*.012;f.position.x+=s;Rr.copy(f.position).add(V3(.0,.04,.02));}if(kn)Rr.copy(f.position).add(V3(0,.02,.1));}
  // shot glass and espresso
  const sg=W.sg,br=S.brew;sg.visible=play&&(S.sid==='brew'||S.held>0)&&!mv;const gp=V3(X+.2,CT+.133,-.42);let gy=0;
  if(S.sid==='brew'){f.position.set(X+.2,CT+.258,-.42);sg.position.copy(gp);look.copy(gp);Rr.set(X+.07,br?CT+.14:CT+.02,br?-.25:-.06);
    W.needle.rotation.z=damp(W.needle.rotation.z,br?-.35+Math.sin(t*30)*.02:2.2,4,dt);if(br&&br.y>.3){const w=.0012+.0012*clamp(br.y/20),cl=br.t>br.T+5?'#c99255':'#4a2210';for(const [s,sx] of [[W.stream,-.0135],[W.stream2,.0135]]){s.visible=true;s.material.color.set(cl);s.position.set(gp.x+sx,CT+.236,gp.z);s.quaternion.identity();s.scale.set(w,CT+.236-gp.y-.012-.05*clamp(br.y/46),w);}if(t%.3<dt)W.puff(gp.clone().add(V3(0,.07,0)),1,.07,.035);}}
  else if(S.held)sg.position.set(cw.x+.1,CT,cw.z+.02);
  const gl_=clamp((br?br.y:S.held?S.held*17:0)/42);W.sgL.visible=gl_>.02;W.sgC.visible=gl_>.06;W.sgL.scale.y=Math.max(.02,gl_);W.sgL.position.y=.01+.025*gl_;W.sgC.position.y=.01+.05*gl_;sg.rotation.z=0;
  if(fx.shots>0&&D){const u=1-fx.shots/.9;sg.visible=true;const tp=V3(c.position.x+.062,top+.055,c.position.z);sg.position.lerpVectors(sg.position,tp,sst(0,.3,u)*(1-sst(.85,1,u)));sg.rotation.z=sst(.15,.4,u)*(1-sst(.8,1,u))*2.0;W.sgL.visible=W.sgC.visible=u<.6;if(u>.3&&u<.8)W.pourFrom(V3(tp.x-.03,tp.y+.01,tp.z),V3(c.position.x,c.position.y+H*clamp(level(D),.05,1),c.position.z),'#4a2210',.003);Rr.copy(sg.position).add(V3(.035,.02,.02));look.copy(c.position);}
  // jug
  const p=W.pit,P=S.pit;p.visible=play&&['milk','steam','pour'].includes(S.sid)&&!mv;p.rotation.set(0,0,0);const jl=clamp(P.oz*(1+P.air/130)/22,0,1);W.pitM.visible=P.oz>.05;W.pitM.position.y=.014+.1*jl;W.pitM.scale.setScalar(lerp(1.2,.95,jl));if(P.k)W.pitM.material.color.set(ING[P.k].c);p.position.set(cw.x+.13,CT,cw.z-.02);
  if(S.sid==='milk'){p.position.set(X+.28,CT,-.2);if(h&&(h.act==='jug'||h.act==='pourCup')){const to=h.act==='jug'?p.position.clone().add(V3(0,.02+.1*jl,0)):c.position.clone().add(V3(0,H*clamp(level(D),.05,1),0));const up=to.clone();up.y=h.act==='jug'?CT+.27:top+.14;W.pourFrom(up,to,ING[S.mk].c,.005);W.carton(S.mk,up);Rr.copy(up).add(V3(.07,.03,.03));look.copy(to);}else{W.carton(null);if(h||P.oz)look.copy(p.position).add(V3(0,.1,0));}}else W.carton(null);
  if(S.sid==='steam'){const tip=W.wandTip,st=h&&h.act==='stretch';p.position.set(tip.x-.006,tip.y-(P.on?(st?.112:.062):.165)+.0,tip.z+.004);if(P.on){p.rotation.z=.16;p.position.x+=Math.sin(t*60)*.0008;W.pitM.rotation.z=t*9;}look.copy(p.position).add(V3(0,.1,0));L.copy(p.position).add(V3(-.055,.05,.02));Rr.copy(p.position).add(V3(.075,.06,.02));
    if(fx.swirl>0){p.position.set(X+.02,CT+.01+Math.abs(Math.sin(fx.swirl*9))*.01*(fx.swirl>.7),-.14);p.position.x+=Math.cos(fx.swirl*22)*.014;p.position.z+=Math.sin(fx.swirl*22)*.014;L.copy(p.position).add(V3(-.05,.05,.02));Rr.copy(p.position).add(V3(.075,.06,.02));}if(fx.wipe>0){Rr.copy(tip).add(V3(Math.sin(fx.wipe*14)*.01,.02+Math.sin(fx.wipe*12)*.03,.02));look.copy(tip);p.position.set(X+.28,CT,-.14);}}
  if(S.sid==='pour'){p.position.set(cw.x+.15,CT,cw.z);if(S.pouring&&D){const lo=S.low,wob=clamp((pad.x-(pad.r.left+pad.r.width/2))/pad.r.width,-.5,.5),sy=c.position.y+H*clamp(level(D),.1,1),py=lo?top+.012:top+.1;p.userData.y=damp(p.userData.y||py,py,9,dt);p.rotation.z=lerp(1.45,1.0,jl);const sp=V3(c.position.x+.026+wob*.05,p.userData.y,c.position.z);p.position.copy(sp).sub(V3(-.066,.13,0).applyAxisAngle(V3(0,0,1),p.rotation.z));W.pourFrom(sp,V3(c.position.x+wob*.03,sy,c.position.z),ING[P.k].c,lo?.0055:.0032);Rr.copy(p.position).add(V3(.07,.075,.02));L.copy(c.position).add(V3(-.05,.05,.02));look.copy(c.position).add(V3(0,H,0));}else p.userData.y=0;}
  // syrups, taps, ice, foams
  if(h&&h.act==='pump'){const pu=W.pumps[h.k],nz=V3(pu.x,pu.g.position.y+.055,pu.z+.064);c.position.lerp(V3(nz.x,CT+.012,nz.z+.0),1-Math.exp(-22*dt));const pw_=pu.x<X+.12?L:Rr;pw_.set(pu.x-(pw_===L?.012:0),pu.g.position.y+.1,pu.z+.01);look.copy(pw_);if(h.p<1)W.pourFrom(nz,V3(nz.x,c.position.y+H*clamp(level(D),.05,1),nz.z),ING[h.k].c,.0028);}
  if(h&&h.act==='fill'){const ix=['coldbrew','lemonade','fetch','cwater','coffee'].indexOf(h.k),n=h.k==='water'?V3(X+.14,CT+.35,-.41):V3(X-.31+ix*.18,CT+.295,-.45);c.position.lerp(V3(n.x,h.k==='water'?CT+.057:CT+.036,n.z),1-Math.exp(-16*dt));if(n.x<X+.1&&h.k!=='water'){L.copy(n).add(V3(0,.18,.03));Rr.copy(c.position).add(V3(.05,.05,.03));}else{Rr.copy(n).add(V3(.0,h.k==='water'?.13:.18,.03));L.copy(c.position).add(V3(-.05,.05,.03));}look.copy(c.position);W.pourFrom(n,V3(n.x,c.position.y+H*clamp(level(D),.05,1),n.z),h.k==='water'&&D.bag?'#dfeef2':ING[h.k].c,.005);if(h.k==='water'&&t%.15<dt)W.puff(c.position.clone().add(V3(0,H,0)),1,.1,.06);if(h.k==='fetch'&&t%.1<dt)W.splash(c.position.clone().add(V3(0,H*level(D),0)),'#fff3c0',1,.25);}
  if(S.sid==='ice'){const sc=W.scoop;if(fx.scoop>0){const u=1-fx.scoop/.55;const tp=V3(c.position.x+.03,top+.07,c.position.z);sc.position.lerpVectors(V3(X+.12,CT+.1,-.44),tp,sst(.15,.5,u));sc.rotation.z=sst(.5,.75,u)*1.5;if(u>.5&&u<.6)W.splash(tp,'#e8f6fc',6,.2);}else{sc.position.lerp(sc.home,1-Math.exp(-8*dt));sc.rotation.z=0;}Rr.copy(sc.position).add(V3(.11,.03,.04));if(fx.scoop>0)L.copy(c.position).add(V3(-.05,.05,.03));}
  W.tin.visible=S.sid==='shake'&&play&&(pad.on||fx.shk>0);if(W.tin.visible){const s=fx.shk>0?Math.sin(clamp(fx.shk/.16)*Math.PI)*(S.shD||1):0;W.tin.position.set(X+.1,CT+.2+s*.07,-.12);W.tin.rotation.set(.35,0,-.5+s*.15);K.fast=26;L.copy(W.tin.position).add(V3(-.045,.03,.03));Rr.copy(W.tin.position).add(V3(.075,.17,.03));look.copy(W.tin.position).add(V3(0,.1,0));K.torso.position.y=s*.012;}else{K.fast=0;K.torso.position.y=0;}
  if(S.sid==='blend'){const on=h&&h.act==='blend';W.jarIn.visible=!!(on&&D);if(on){W.jarIn.material.color.set(D.layers.length?vis(D.layers[0]):'#fff');W.jar.position.x=X+.16+Math.sin(t*80)*.0012;W.jarIn.rotation.y=t*30;W.jarIn.scale.set(1,1+Math.sin(t*17)*.05,1);Rr.copy(W.jar.position).add(V3(0,.255,.02));look.copy(W.jar.position).add(V3(0,.12,0));}}
  if(h&&(h.act==='top'||h.act==='fin')){const n=V3(c.position.x+Math.cos(t*9)*.016,top+(D.lid.size?.05:.045)+.02*(D.top.whip||0),c.position.z+Math.sin(t*9)*.016),cl=ING[h.k].c;if(!ING[h.k].dust)W.pourFrom(n,V3(n.x,c.position.y+H*clamp(level(D),.1,1),n.z),cl,h.act==='top'?.007:.0013);else if(t%.05<dt)W.splash(n,cl,2,.06);W.bottleIn(h.k,n);Rr.copy(n).add(V3(.07,.085,.02));L.copy(c.position).add(V3(-.05,.04,.03));look.copy(c.position).add(V3(0,H,0));}else W.bottleIn(null);
  if(S.sid==='pass'){if(fx.bell>0)Rr.set(X+.3,CT+.125+Math.abs(Math.sin(fx.bell*12))*.03,-.36);W.bellTop.position.y=CT+.1-(fx.bell>.3?.006:0);if(D)look.copy(c.position).add(V3(0,.1,0));}
  if(fx.grab>0){L.copy(c.position).add(V3(-.05,.06,.03));Rr.copy(c.position).add(V3(.05,.06,.03));}
  // steam curling off a hot drink
  if(D&&D.t==='hot'&&!D.lid.has('sip')&&!D.lid.has('dome')&&level(D)>.3&&t%.5<dt)W.puff(c.position.clone().add(V3(0,H,0)),1,.06,.05);
  // easy mode: gold ring where to touch
  const g=W.ring,s=S.cur,lb=play&&easy()&&s&&s.st===S.sid&&!h&&!mv?(s.k&&W.labels[s.k]?W.labels[s.k]:s.id==='cup'?W.labels[S.dr.t+S.o.z]:s.id==='ice'?W.labels.ice:s.id==='pass'?W.labels.bell:null):null;g.visible=!!lb;if(lb){g.position.copy(lb).add(V3(0,-.03+Math.sin(t*4)*.008,.02));g.quaternion.copy(R.cam.quaternion);g.scale.setScalar(.62+Math.sin(t*4)*.05);g.material.depthTest=false;}
  if(ttl){c.visible=false;const gpt=V3(SX('brew')+.2,CT+.133,-.42);sg.visible=true;sg.position.copy(gpt);W.sgL.visible=W.sgC.visible=true;W.sgL.scale.y=.8;W.sgL.position.y=.03;W.sgC.position.y=.051;f.visible=true;f.position.set(SX('brew')+.2,CT+.258,-.42);L.set(r.x-.16,CT+.14,-.2);Rr.set(r.x+.12,CT+.14,-.2);
    const cy=t%9;K.glance=1;K.glanceYaw=cy<5?.95:.5;look.copy(gpt);if(t%.8<dt)W.puff(gpt.clone().add(V3(0,.08,0)),1,.06,.045);if(!K.mood&&cy<.1)K.mood=.7;}
  if(S.phase==='result'){K.glance=1;K.glanceYaw=-1.25;if(D){c.visible=true;c.position.set(r.x+.16,CT+.13,.0);L.copy(c.position).add(V3(-.05,.05,.02));Rr.copy(c.position).add(V3(.05,.05,.02));}}
  if(mv&&play){if(wk){L.copy(c.position).add(V3(-.05,.06,.03));Rr.copy(c.position).add(V3(.05,.06,.03));}else{const s=Math.sin(t*9)*.05;L.set(r.x-.14,CT+.07+s,.0);Rr.set(r.x+.14,CT+.07-s,.0);}look.set(r.x+Math.sign(dx-r.x)*.6,CT+.15,-.2);}
  K.reach(0,L.x,L.y,L.z);K.reach(1,Rr.x,Rr.y,Rr.z);K.lookT.copy(look);
}
// Loose props that appear in a paw while pouring or topping.
W.carton=(k,p)=>{let g=W._ct;if(!g){g=W._ct=grp(0,0,0);W._ctM=M.std('#f8f2e6',.5);mesh(G.box(.085,.17,.085,.008),W._ctM,.03,.095,0,g);W._ctB=mesh(G.box(.087,.06,.087,.008),M.std('#c3202b',.5),.03,.09,0,g);mesh(G.cyl(.015,.015,.016),M.white,0,.0,0,g);}g.visible=!!k;if(!k)return;g.position.copy(p).add(V3(0,.012,0));g.rotation.z=-1.95+Math.PI*.0;g.rotation.z=2.1;g.position.add(V3(.02,.0,0));W._ctM.color.set(k==='choc'?'#a56f4b':'#f8f2e6');W._ctB.material.color.set({two:'#2f6fb0',whole:'#c3202b',oat:'#8a6a3b',half:'#5f8d4e',choc:'#6b3a20',cream:'#e2a93b'}[k]);};
W.bottleIn=(k,p)=>{let g=W._bt;if(!g){g=W._bt=grp(0,0,0);W._btM=M.phy('#fff',.3,.1,{clearcoat:1});mesh(G.lathe([[0,0],[.003,0],[.01,.035],[.03,.055],[.032,.15],[0,.155]],26),W._btM,0,.004,0,g);}g.visible=!!k;if(!k)return;g.position.copy(p);g.rotation.z=-.38;W._btM.color.set({whip:'#f6f1e7',cfoam:'#f3d9a2',sfoam:'#c98b46',soft:'#9fd0dd',softs:'#f07a94'}[k]||ING[k].c);};

// Side-on view of the cup so you can see the layers and the line to hit.
let cvSig='';
function cupView(){const D=S.D,c=$('cupv'),s=S.cur;const tg=easy()&&s&&(s.id.startsWith('fill:')||s.id==='pour')?(s.lo+s.hi)/2:0;const sig=D?[level(D).toFixed(3),D.layers.map(l=>l.c).join(),D.ice,JSON.stringify(D.top),tg,D.t+D.s,D.lid.size].join('|'):'';if(sig===cvSig)return;cvSig=sig;const g=c.getContext('2d');g.clearRect(0,0,148,224);if(!D)return;
  const h=[116,142,168][D.s],y0=214,y1=y0-h,tw=52,bw=36,cx=74,lv=clamp(level(D),0,1.02),X=(y)=>lerp(bw,tw,(y0-y)/h);g.fillStyle='#fff4e2e6';g.beginPath();g.roundRect(8,y1-36,132,h+44,16);g.fill();
  const path=(a,b)=>{g.beginPath();g.moveTo(cx-X(a),a);g.lineTo(cx-X(b),b);g.lineTo(cx+X(b),b);g.lineTo(cx+X(a),a);g.closePath();};
  if(lv>0){const yt=y0-h*lv;const gr=g.createLinearGradient(0,y0,0,yt);stops(D.layers).forEach(([o,cc])=>gr.addColorStop(o,cc));g.fillStyle=gr;path(y0,yt);g.fill();if(D.foamOz>0&&D.pourOz>0){g.fillStyle='#fff8ea';const f=h*D.foamOz/D.cap;path(yt+f,yt);g.fill();}
    if(!D.blended)for(let i=0;i<D.ice*3;i++){g.fillStyle='#ffffff66';g.strokeStyle='#ffffffb0';g.lineWidth=2;const a=(i*53)%70-38,b=yt+8+((i*31)%Math.max(20,h*.5));g.save();g.translate(cx+a*.8,b);g.rotate(i);g.fillRect(-9,-9,18,18);g.strokeRect(-9,-9,18,18);g.restore();}
    let yy=yt;for(const k in D.top){const f=18*Math.min(1.5,D.top[k]);g.fillStyle=ING[k].c;g.beginPath();g.ellipse(cx,yy-f*.3,X(Math.max(y1,yy))*.96,f*.8,0,0,7);g.fill();yy-=f;}}
  g.strokeStyle='#26130a';g.lineWidth=5;g.lineJoin='round';g.beginPath();g.moveTo(cx-tw-2,y1);g.lineTo(cx-bw-1,y0);g.lineTo(cx+bw+1,y0);g.lineTo(cx+tw+2,y1);g.stroke();
  if(tg){const y=y0-h*tg;g.strokeStyle='#c3202b';g.lineWidth=4;g.setLineDash([10,6]);g.beginPath();g.moveTo(cx-tw-10,y);g.lineTo(cx+tw+10,y);g.stroke();g.setLineDash([]);}}

// ---- Results
function finish(){const D=S.D,j=judge(S.dr,S.o.z,D,S,save.diff);S.j=j;const sec=(performance.now()-S.t0)/1000,x=DIFF[save.diff].x;j.score=Math.max(0,j.score-S.peeks*3);j.paws=pawsFor(j.score);j.tip=j.score<50?0:Math.max(1,Math.round(j.score/22*x));const par=45+S.steps.length*5;j.fast=exp()&&j.score>=80&&sec<par?Math.round(3+(par-sec)/12):0;save.tips+=j.tip+j.fast;save.xp+=Math.round(j.score/10*x);save.made++;const key=save.diff;save.best[key]=save.best[key]||{};const old=save.best[key][S.dr.id]||0;j.rec=j.score>old;save.best[key][S.dr.id]=Math.max(old,j.score);S.res.push({...S.o,s:j.score});persist();
  A.c&&A.hush();setTimeout(()=>{S.phase='result';$('top').hidden=$('bot').hidden=true;K.happy=j.paws>=4?1:0;if(j.paws>=4){FX.win();setTimeout(FX.woof,420);K.mood=1;}else if(j.paws<=2){FX.whine();K.tiltT=.4;}else FX.woof();resultCard();},650);}
const VERD=['Back to the cups','Drinkable, just','A solid drink','Regulars would come back','Flawless. Good dog.'];
function resultCard(){const j=S.j,col=s=>s>=.9?'#7f9150':s>=.6?'#f0b548':'#c3202b',it=L=>[...L].sort((a,b)=>a.s-b.s).map(i=>`<div class="it"><i style="background:${col(i.s)}"></i><div><b>${i.n}</b> <span>${i.note}</span></div></div>`).join('');const more=S.qi<S.q.length-1;
  sheet(`<div style="text-align:center">${paws(j.paws,1)}<h2 style="margin-top:6px">${VERD[j.paws-1]}</h2><p class="sub">${DN(S.o)}, ${DIFF[save.diff].n.toLowerCase()} mode${j.rec&&save.made>1?'. Your best yet':''}</p></div>
  <div class="bars"><div>Complete<b>${j.comp}</b></div><div>Quality<b>${j.qual}</b></div></div><p class="sub" style="margin:8px 0 12px">Score ${j.score}. Tip jar +${j.tip}${j.fast?`, +${j.fast} for speed`:''}${S.peeks?`. ${plural(S.peeks,'peek')} cost ${S.peeks*3}`:''}.</p>
  <button class="main" data-do="${more?'next':S.mode==='shift'?'shiftEnd':'again'}">${more?'Next order':S.mode==='shift'?'End of shift':'Make it again'}</button><div class="g g2" style="margin-top:10px"><button class="alt lt" data-do="${more||S.mode==='shift'?'redo':'menu'}">${S.mode==='shift'?'Redo this drink':'Pick another'}</button><button class="alt" data-do="title">Home</button></div>
  <h3>How it was made</h3>${it(j.Q)}<h3>What was in it</h3>${it(j.C)}`,'58%');}
function shiftEnd(){const a=Math.round(S.res.reduce((x,r)=>x+r.s,0)/S.res.length);sheet(`<h2>Shift over</h2><p>${S.res.length} drinks out, average ${a}. You are ranked <b>${rank()[1]}</b>, with ${save.tips} in the tip jar.</p>${S.res.map(r=>`<div class="dr" style="grid-template-columns:minmax(0,1fr) auto"><b>${DN(r)}</b>${paws(pawsFor(r.s))}</div>`).join('')}<div style="height:14px"></div><button class="main" data-do="shift">Another shift</button><div class="g g2" style="margin-top:10px"><button class="alt lt" data-do="outfit">Spend tips</button><button class="alt" data-do="title">Home</button></div>`);}

// ---- Screens
function sheet(h,max){const s=$('sheet');s.innerHTML=`<div class="sh"${max?` style="max-height:${max}"`:''}>${h}</div>`;}
function closeSheet(){$('sheet').innerHTML='';}
function title(){if(S.phase!=='title')S.tset=0;S.phase='title';S.page='';S.tset=S.tset||0;S.snap=1;A.c&&A.hush();resetBar();K.happy=0;S.sid='brew';S.st=STATIONS.findIndex(s=>s.id==='brew');$('top').hidden=$('bot').hidden=true;W.drawCup(null);const d=DIFF[save.diff];
  $('sheet').innerHTML=`<div class="ttl"><h1>Shiba<br>on Bar</h1></div><div class="sh"><div class="seg">${Object.keys(DIFF).map(k=>`<button data-do="diff" data-v="${k}" class="${k===save.diff?'on':''}">${DIFF[k].n}</button>`).join('')}</div><p class="sub" style="min-height:40px">${d.d}</p><button class="main" data-do="${save.made?'shift':'first'}">${save.made?'Start a shift':'Make your first drink'}</button><div class="g g2" style="margin-top:12px"><button class="alt" data-do="menu">Practise a drink</button><button class="alt" data-do="book">Handbook</button><button class="alt lt" data-do="outfit">Outfits, ${save.tips} tips</button><button class="alt lt" data-do="set">Settings</button></div></div>`;}
function menuPage(){S.page='menu';const z=S.pz??1;sheet(`<h2>Practise a drink</h2><p class="sub">Every recipe is open from the start. Paws show your best on ${DIFF[save.diff].n}.</p><div class="seg">${[0,1,2].map(i=>`<button data-do="pz" data-v="${i}" class="${i===z?'on':''}">${SIZES.hot[i].n}</button>`).join('')}</div>${Object.keys(MENUS).map(m=>`<h3>${MENUS[m].n}</h3><p class="sub">${MENUS[m].d}</p>${DRINKS.filter(d=>d.m===m).map(d=>{const b=(save.best[save.diff]||{})[d.id];return `<button class="dr" data-do="prac" data-v="${d.id}">${cupIcon(d)}<span><b>${d.n}</b><small>${d.d}</small></span>${b?paws(pawsFor(b)):''}</button>`;}).join('')}`).join('')}<div style="height:12px"></div><button class="alt" style="width:100%" data-do="title">Back</button>`);}
function cupIcon(d){const t=d.b.find(b=>b.a==='top'),f=d.b.filter(b=>b.a==='fill'||b.a==='steam').pop(),p=d.b.find(b=>b.a==='pump'),body=d.b.some(b=>b.a==='shots')&&f?mixCol([{k:'shots',oz:2,c:ING.shots.c},{k:f.k,oz:9,c:ING[f.k].c}]):f?(p&&['fetch','lemonade'].includes(f.k)?ING[p.k].c:ING[f.k].c):'#8a5a34',bodyV=d.b.some(b=>b.a==='shots')?vis({c:body,cf:1}):body,tp=t?ING[t.k].c:d.t==='hot'?'#fff8ea':d.b.some(b=>b.a==='shots')&&d.id==='icmac'?'#4b230f':body;return `<svg viewBox="0 0 44 50" width="44" height="50" aria-hidden="true"><path d="M7 8h30l-4 38a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3z" fill="${bodyV}"/><path d="M7 8h30l-1 9H8z" fill="${tp}"/><path d="M6 7h32l-4 39a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="none" stroke="#26130a" stroke-width="2.6"/>${d.t==='cold'?'<path d="M24 7l3-7" stroke="#c3202b" stroke-width="3"/>':`<path d="M8.7 21h26.6l-1.6 15H10.3z" fill="#c3202b"/>`}</svg>`;}
function book(){S.page='book';sheet(`<h2>Barista handbook</h2>${HANDBOOK.map(h=>`<h3>${h[0]}</h3><p>${h[1]}</p>`).join('')}<h3>Sizes and counts</h3><table><tr><th></th><th>Small</th><th>Medium</th><th>Large</th></tr><tr><td>Hot cup, oz</td><td>12</td><td>16</td><td>20</td></tr><tr><td>Iced cup, oz</td><td>12</td><td>16</td><td>24</td></tr><tr><td>Syrup, hot</td><td>3</td><td>4</td><td>5</td></tr><tr><td>Syrup, iced</td><td>3</td><td>4</td><td>6</td></tr><tr><td>Shots, hot</td><td>1</td><td>2</td><td>2</td></tr><tr><td>Shots, iced</td><td>1</td><td>2</td><td>3</td></tr></table><h3>Every build</h3>${DRINKS.map(d=>`<details style="border-bottom:1px solid #26130a24;padding:9px 0"><summary style="font-weight:800;min-height:28px">${d.n}</summary><p style="margin:8px 0 4px">${d.note}</p><p class="sub">${buildText(d,1)}</p></details>`).join('')}<div style="height:12px"></div><button class="alt" style="width:100%" data-do="title">Back</button>`);}
const buildText=(d,z)=>'Medium: '+compile(d,z,{pf:{},pulls:[],pit:{}}).filter(s=>!['cup','pass','knock','wipe','swirl','tamp','shots','milk'].includes(s.id)).map(s=>s.t.charAt(0).toLowerCase()+s.t.slice(1)).join('; ')+'.';
function outfit(){S.page='outfit';const own=(t,v,p)=>p===0||save.owned.includes(t+v);sheet(`<h2>Outfits</h2><p>${save.tips} in the tip jar. Tips come from good drinks.</p>${Object.entries({coat:'Coat',bandana:'Bandana',apron:'Apron',machine:'Espresso machine'}).map(([t,n])=>`<h3>${n}</h3><div class="sw">${SHOP[t].map(([v,l,p])=>`<button data-do="buy" data-t="${t}" data-v="${v}" data-p="${p}" class="${save[t]===v?'on':''}"><i style="background:${t==='coat'?COATS[v].b:v}"></i>${l}${own(t,v,p)?'':` <small>${p}</small>`}</button>`).join('')}</div>`).join('')}<div style="height:14px"></div><button class="alt" style="width:100%" data-do="title">Back</button>`,'52%');}
function settings(){S.page='set';const t=(k,n)=>`<button class="tg" data-do="tog" data-v="${k}">${n}<i class="${save[k]?'':'off'}">${save[k]?'On':'Off'}</i></button>`;sheet(`<h2>Settings</h2>${t('sound','Sound')}${t('music','Radio music')}${t('haptics','Vibration')}<h3>Graphics</h3><div class="seg">${[['ultra','Ultra'],['high','High'],['balanced','Balanced']].map(([k,n])=>`<button data-do="gfx" data-v="${k}" class="${save.quality===k?'on':''}">${n}</button>`).join('')}</div><p class="sub">Ultra has the thickest fur and the sharpest picture. Balanced runs coolest. Runs at 60 frames a second at most.</p><p class="sub">Kohi never drinks the product. Coffee and chocolate are poisonous to dogs.</p><button class="alt" style="width:100%" data-do="title">Back</button>`);}
function pause(){if(S.phase!=='play')return;if(S.hold)release();const e=save.diff;sheet(`<h2>${DN(S.o)}</h2><p>${S.dr.d}</p>${exp()?'<p class="sub">No notes on Expert. You know this one.</p>':`<h3>The build</h3>${!easy()&&!S.peek?`<p class="sub">Peeking at the amounts costs 3 points.</p><button class="alt lt" style="width:100%;margin-bottom:10px" data-do="peek">Show amounts</button>`:S.steps.map(s=>`<div class="it"><i style="background:${ticked(s)?'#7f9150':'#26130a22'}"></i><div>${s.t}</div></div>`).join('')+`<p style="margin-top:12px">${S.dr.note}</p>`}`}<button class="main" data-do="resume">Back to the bar</button><div class="g g2" style="margin-top:12px"><button class="alt lt" data-do="redo">Start it again</button><button class="alt" data-do="title">Home</button></div>`);}
const DO={
  diff:v=>{save.diff=v;persist();title();},first:()=>practice('vlatte',1),shift:startShift,menu:menuPage,book,outfit,set:settings,title,resume:()=>{S.peek=0;closeSheet();},peek:()=>{S.peek=1;S.peeks++;pause();},
  pz:v=>{S.pz=+v;menuPage();},prac:v=>practice(v,S.pz??1),again:()=>practice(S.o.id,S.o.z),redo:()=>{if(S.phase==='result')S.res.pop();startOrder(S.o);},next:()=>{S.qi++;startOrder(S.q[S.qi]);},shiftEnd,
  tog:v=>{save[v]=!save[v];A.on=save.sound;A.music=save.music;A.set();persist();settings();},gfx:v=>{if(v===save.quality)return;save.quality=v;persist();R.quality=v;R.q=R.Q[v];R.size();W.key.shadow.mapSize.set(R.q.sh,R.q.sh);if(W.key.shadow.map){W.key.shadow.map.dispose();W.key.shadow.map=null;}rebuildDog();settings();},
  buy:(v,el)=>{const t=el.dataset.t,p=+el.dataset.p,id=t+v;if(p&&!save.owned.includes(id)){if(save.tips<p){FX.hmm();el.animate([{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:180});return;}save.tips-=p;save.owned.push(id);FX.win();}else FX.click();save[t]=v;persist();K.recolor(save);if(t==='coat')rebuildDog();K.mood=1;outfit();},
};
function rebuildDog(){const p=K.root.position.clone();R.scene.remove(K.root);K.root.traverse(o=>{if(o.geometry)o.geometry.dispose();});_seed=7;K.build(save);K.root.position.copy(p);}
function boot(){
  const step=(p,t)=>new Promise(r=>{$('lb').style.width=p+'%';$('lt').textContent=t;requestAnimationFrame(()=>setTimeout(r,20));});
  (async()=>{
    try{await Promise.race([Promise.all(['40px "Dela Gothic One"','800 20px "M PLUS Rounded 1c"'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,1500))]);}catch(e){}
    try{R.init($('gl'),save.quality);}catch(e){$('lt').textContent='This device could not start 3D graphics.';return;}
    await step(20,'Polishing the machine');M.build();await step(40,'Stocking the bar');W.build(save);await step(70,'Brushing the Shiba');K.build(save);await step(90,'Warming up');
    A.on=save.sound;A.music=save.music;bind();$('sheet').addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(!b)return;A.init();if(!/buy|tog/.test(b.dataset.do))FX.click();DO[b.dataset.do](b.dataset.v,b);});
    title();W.drawCup(null);R.r.compile(R.scene,R.cam);tick(.016);$('lb').style.width='100%';const l=$('load');l.style.opacity=0;setTimeout(()=>l.remove(),650);window.READY=true;if(!/test/.test(location.search))requestAnimationFrame(frame);
  })();
}
window.G_={S,K,W,R,A,save,tick,tap,startHold,release,practice,startOrder,goTo,title,nextStep,padDown,padMove,padUp,finish,judge,TAP,DO,refresh};
boot();
