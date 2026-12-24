{
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LS={get(k,d){try{return localStorage.getItem('bwh-'+k)??d}catch{return d}},set(k,v){try{localStorage.setItem('bwh-'+k,v)}catch{}}};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const toast=t=>{$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('on'),2600)};
const FREE={id:'free',name:'Free painting',short:'Free',w:'#34383d',i:'#f4f3ee',lesson:'Free painting',ground:{c:'#f7f4ec',t:'canvas'},br:['oil','bristle','ink','charcoal','glaze','blend','erase'],steps:[],
 pal:[['Black','#17161a'],['White','#fbf9f2'],['Ultramarine','#2a3f8f'],['Cerulean','#4c93c4'],['Viridian','#2f7a5f'],['Yellow','#f2c12e'],['Ochre','#c08a35'],['Orange','#e57f2c'],['Vermilion','#cf3b26'],['Rose','#d9849a'],['Umber','#5b3f28']]};
const SURF=[['White canvas','#f7f4ec','canvas'],['Washi paper','#f3e8cf','paper'],['Silk','#ece3cb','silk'],['Dark ground','#1d130c','canvas'],['Papyrus','#e3cc98','papyrus'],['Cave wall','#c9a578','rock']];
const IDEAS=['Paint your breakfast as Caravaggio would light it.','Draw one tree three times: in ink, in dabs, in dots.','Take a car you once loved and break it into Cubist planes.','Paint the view from your window using no black.','Make a pattern from one leaf, with Mirror on.'];
const byId=id=>ROOMS.find(r=>r.id===id)||(id==='free'?FREE:null);

/* ================= storage: cloud when offered, this browser otherwise ================= */
let cdb=null,cas=null,dl={save:({filename,data})=>{const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}},ask=null,askImg=false,voice=null;
const idb=new Promise(ok=>{try{const q=indexedDB.open('brush-with-history',1);q.onupgradeneeded=()=>{q.result.createObjectStore('drafts');q.result.createObjectStore('wall')};q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)}catch{ok(null)}});
const tx=async(s,m,f)=>{const d=await idb;if(!d)return;return new Promise(ok=>{try{const q=f(d.transaction(s,m).objectStore(s));q.onsuccess=()=>ok(q.result);q.onerror=()=>ok()}catch{ok()}})};
let hung=[];
async function loadWall(){
  const out=[];
  for(const v of await tx('wall','readonly',s=>s.getAll())||[])out.push({...v,local:1,url:URL.createObjectURL(v.blob)});
  if(cdb)try{const s=await cdb.collection('paintings').get();for(const d of s.docs){const v=d.data();out.push({...v,id:v.id||d.id,url:'/_blob/'+encodeURIComponent(v.asset)})}}catch{}
  hung=out.sort((a,b)=>b.at-a.at);drawWall();
}
async function hang(blob,room){
  const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),v={id,room:room.id,title:room.lesson,at:Date.now()};
  if(cdb&&cas)try{const a=await cas.upload(blob);await cdb.doc('paintings/'+id).set({...v,asset:a.id});await loadWall();return true}catch{}
  await tx('wall','readwrite',s=>s.put({...v,blob},id));await loadWall();return!!hung.find(h=>h.id===id);
}
async function unhang(h){
  if(h.local)await tx('wall','readwrite',s=>s.delete(h.id));
  else try{await cdb.doc('paintings/'+h.id).delete();cas&&await cas.delete(h.asset)}catch{toast('That could not be taken down. Try again.')}
  loadWall();
}

/* ================= the gallery ================= */
$('rooms').innerHTML=ROOMS.map(r=>`<section class="room" id="r-${r.id}" style="--w:${r.w};--i:${r.i}">
 <div class="pic"><button class="hang" data-paint="${r.id}" aria-label="Paint ${esc(r.lesson)}"><img src="rooms/${r.id}.jpg" alt="${esc(r.lesson)}, the painting you make in this room" loading="lazy" width="1200" height="900"></button>
 <div class="acts"><button class="go" data-paint="${r.id}">Paint “${esc(r.lesson)}”</button><button data-hear="${r.id}" hidden>Listen</button><button data-ask="${r.id}" hidden>Ask a question</button></div></div>
 <div class="text"><h2>${esc(r.name)}</h2><p class="when">${esc(r.when)}</p><p>${esc(r.intro)}</p><h3>What changed</h3><p>${esc(r.change)}</p>
 <h3>Works to look up</h3><ul>${r.works.map(([t,d,q])=>`<li><a target="_blank" rel="noopener" href="https://en.wikipedia.org/w/index.php?title=Special:Search&go=Go&search=${encodeURIComponent(q)}">${esc(t)}</a><br>${esc(d)}</li>`).join('')}</ul></div></section>`).join('')
 +`<section class="room wall" id="r-wall" style="--w:#e4e2dc;--i:#1b1c1f"><h2>Your wall</h2><p id="wallP"></p><div class="hung" id="hung"></div></section>`;
$('line').innerHTML=[...ROOMS,{id:'wall',short:'Your wall',w:'#e4e2dc',i:'#1b1c1f'}].map(r=>`<button data-room="${r.id}" style="--w:${r.w};--i:${r.i}">${esc(r.short)}</button>`).join('');
const tabs=[...$('line').children],stops=tabs.map(t=>t.dataset.room);
let here=-1;
function mark(i){if(i===here||!stops[i])return;here=i;const r=ROOMS[i]||{w:'#e4e2dc',i:'#1b1c1f'};$('hall').style.cssText=`--w:${r.w};--i:${r.i}`;
  tabs.forEach((t,j)=>t.setAttribute('aria-current',j===i));const t=tabs[i],L=$('line');L.scrollTo({left:t.offsetLeft-(L.clientWidth-t.offsetWidth)/2,behavior:calm?'auto':'smooth'});
  LS.set('room',stops[i]);if(voice)voice.stop();if($('studio').hidden)history.replaceState(null,'','#'+stops[i])}
const goRoom=(id,jump)=>{const i=stops.indexOf(id);if(i<0)return;const R=$('rooms');R.scrollTo({left:i*R.clientWidth,behavior:jump||calm||Math.abs(i-here)>2?'instant':'smooth'});mark(i)};
$('rooms').addEventListener('scroll',()=>{clearTimeout(mark.t);mark.t=setTimeout(()=>mark(Math.round($('rooms').scrollLeft/$('rooms').clientWidth)),60)},{passive:true});
$('line').onclick=e=>{const b=e.target.closest('button');if(b)goRoom(b.dataset.room)};
let width=innerWidth;addEventListener('resize',()=>{if(innerWidth!==width){width=innerWidth;if($('studio').hidden)goRoom(stops[here],1)}fit()});
function drawWall(){
  $('wallP').textContent=hung.length?'Everything you have hung, newest first.':'Nothing here yet. Paint in any room, tap Hang it, and your picture goes up here.';
  $('hung').innerHTML=hung.map((h,i)=>`<figure><img src="${esc(h.url)}" alt="${esc(h.title)}"><figcaption><b>${esc(h.title)}</b>${new Date(h.at).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})}<br><button data-get="${i}" ${dl?'':'hidden'}>Save image</button><button data-del="${i}">Take down</button></figcaption></figure>`).join('');
  const done=new Set(hung.map(h=>h.room));tabs.forEach(t=>t.classList.toggle('done',done.has(t.dataset.room)));
}
$('hung').onclick=async e=>{const g=e.target.dataset.get,d=e.target.dataset.del;
  if(d!=null){if(e.target.dataset.sure)unhang(hung[d]);else{e.target.dataset.sure=1;e.target.textContent='Tap again to remove for good'}}
  if(g!=null&&dl)try{const h=hung[g],b=h.blob||await(await fetch(h.url)).blob();await dl.save({filename:h.title.replace(/[^\w ]/g,'')+'.jpg',data:b})}catch{toast('The image was not saved.')}};
$('rooms').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.paint)openStudio(d.paint);if(d.hear)hear(byId(d.hear),b);if(d.ask)openAsk(byId(d.ask))});

/* ================= the studio ================= */
let P=null,demo=null,play=null,main=null,room=null,step=0,brush=BR.oil,color='#000',size=40,op=1,busy=false;
let guides=true,stencil=true,mirror=true,gc,view={z:1,x:0,y:0,b:1};
const sizes={};
function setup(){
  P=new Painter(1);const G=mk(1600,1200);gc=G.getContext('2d');$('sheet').append(P.art,P.view,G);
  main=new Player(P,()=>{busy=false;P.endGroup();P.sym=symNow();tick();draft()});
}
const cur=()=>room.steps[step],symNow=()=>room===FREE?(mirror?8:1):(cur()&&cur().sym&&mirror?cur().sym:1);
async function openStudio(id,push=1){
  const r=byId(id);if(!r)return;if(!P)setup();if(voice)voice.stop();
  room=r;$('hall').hidden=true;$('studio').hidden=false;$('studio').style.cssText=`--w:${r.w};--i:${r.i}`;$('backT').textContent=r===FREE?'Gallery':r.short;
  if(r===FREE){mirror=false;try{const g=JSON.parse(LS.get('surf'));if(g)FREE.ground=g}catch{}}else mirror=true;
  P.sym=1;P.clip=null;P.setGround(r.ground);step=clamp(+LS.get('step-'+id,0)||0,0,Math.max(0,r.steps.length-1));
  history.replaceState(null,'','#paint-'+id);
  if(document.fonts)document.fonts.ready.then(fit);
  brush=BR[cur()?cur().b:'oil'];drawPal();drawDock();showStep(true);fit(true);tick();
  const b=await tx('drafts','readonly',s=>s.get(id));
  if(b&&room===r&&!P.undos.length&&!P.strokes&&!busy)try{const u=URL.createObjectURL(b),m=new Image;m.src=u;await m.decode();if(room===r&&!P.undos.length&&!P.strokes&&!busy){P.ax.drawImage(m,0,0,1600,1200)}URL.revokeObjectURL(u)}catch{}
}
function leave(){if(main&&main.on)main.stop();if(play)play.stop();clearTimeout(draft.t);saveDraft();$('studio').hidden=true;$('hall').hidden=false;goRoom(room===FREE?stops[Math.max(0,here)]:room.id,1);history.replaceState(null,'','#'+stops[here])}
const saveDraft=()=>{const id=room.id;if(!P||!saveDraft.d)return;saveDraft.d=0;P.art.toBlob(b=>b&&tx('drafts','readwrite',s=>s.put(b,id)))};
function draft(){saveDraft.d=1;clearTimeout(draft.t);draft.t=setTimeout(saveDraft,1500)}
addEventListener('pagehide',()=>room&&saveDraft());document.addEventListener('visibilitychange',()=>document.hidden&&room&&saveDraft());

function fit(reset){
  if($('studio').hidden)return;const s=$('stage'),w=s.clientWidth,h=s.clientHeight,m=w<700?6:16;view.b=Math.min((w-m*2)/1600,(h-m*2)/1200);
  if(reset||view.z===1){view.z=1;view.x=(w-1600*view.b)/2;view.y=(h-1200*view.b)/2}place();
}
function place(){const k=view.b*view.z,s=$('sheet').style;s.width=1600*view.b+'px';s.height=1200*view.b+'px';s.transform=`translate(${view.x}px,${view.y}px) scale(${view.z})`;$('zoomed').hidden=view.z===1;view.k=k}
$('zoomed').onclick=()=>fit(true);

function showStep(first){
  const s=cur(),L=$('les');if(play)play.stop();
  if(!s){ // free painting
    L.innerHTML=`<h2>Free painting</h2><p>Every brush, any surface, no instructions. Choose a surface to start a new sheet.</p><div id="surf">${SURF.map((g,i)=>`<button data-s="${i}" style="background:${g[1]};color:${g[2]==='canvas'&&i===3?'#fff':'#1b1c1f'}">${g[0]}</button>`).join('')}</div><p class="hold" id="idea"></p><div class="two"><button id="idB">Another idea</button></div>`;
    let i=new Date().getDate()%IDEAS.length;const say=()=>$('idea').textContent='Try this: '+IDEAS[i++%IDEAS.length];say();$('idB').onclick=say;
    $('surf').onclick=e=>{const g=SURF[e.target.dataset.s];if(!g)return;FREE.ground={c:g[1],t:g[2]};LS.set('surf',JSON.stringify(FREE.ground));layGround(P.gx,1600,1200,FREE.ground);P.wipe();tick();draft()};
    P.clip=null;P.sym=symNow();if(first)pick('oil','#2a3f8f');toggles();drawGuide();return;
  }
  const n=room.steps.length,last=step===n-1;LS.set('step-'+room.id,step);
  L.innerHTML=`<p class="n">${esc(room.lesson)}, step ${step+1} of ${n}</p><h2>${esc(s.t)}</h2><p>${esc(s.x)}</p>
  <p class="hold">${esc(s.h)}</p>${s.pr?`<div class="gauge"><span>Pressure</span><i><u style="left:${s.pr[0]*100}%;right:${100-s.pr[1]*100}%"></u><s id="needle" hidden></s></i></div>`:''}
  <div id="demo" role="img" aria-label="Demonstration of this step"></div><div class="two"><button id="watch">Watch again</button><button id="forme">Paint it for me</button></div>
  <div class="two end"><button id="prev" ${step?'':'disabled'}>Back</button><button id="next" class="main">${last?'Hang it':'Next step'}</button></div>`;
  L.scrollTop=0;
  $('prev').onclick=()=>{step--;showStep()};$('next').onclick=()=>{if(last)return hangIt();step++;showStep()};
  $('watch').onclick=()=>runDemo();$('forme').onclick=forMe;
  P.sym=symNow();P.clip=stencil&&s.clip?{path:new Path2D(s.clip.d),rule:s.clip.rule}:null;
  pick(s.b,s.c,s.z);toggles();drawGuide();runDemo();
}
const strokesOf=s=>s.S||(s.S=flat(s.make()));
function runDemo(){
  const R=room,k=step;if(play)play.stop();
  if(!demo){demo=new Painter(.36);demo.noHistory()}
  $('demo').replaceChildren(demo.art,demo.view);
  const go=(i,base)=>{ // earlier steps appear at once, this one is painted at a watchable pace
    if(room!==R||step!==k)return;const s=R.steps[i];
    demo.sym=s.sym||1;demo.clip=s.clip?{path:new Path2D(s.clip.d),rule:s.clip.rule}:null;
    const secs=i<k||calm?0:clamp(strokesOf(s).reduce((a,q)=>a+q.p.length,0)/260,2.5,9);
    play=new Player(demo,ok=>{if(!ok)return;if(i<k){if(i===k-1){demo.base={R,k,b:demo.cut(demo.art,[0,0,demo.art.width,demo.art.height])}}go(i+1)}});play.play(strokesOf(s),secs)};
  if(demo.base&&demo.base.R===R&&demo.base.k===k){demo.put(demo.base.b.c,demo.base.b.q);go(k);return}
  if(demo.base&&demo.base.R===R&&demo.base.k===k-1&&demo.gr===R){demo.put(demo.base.b.c,demo.base.b.q);go(k-1);return}
  demo.gr=R;demo.setGround(R.ground);go(0);
}
function forMe(){
  const s=cur();if(busy)return main.stop();busy=true;P.sym=s.sym||1;P.clip=s.clip?{path:new Path2D(s.clip.d),rule:s.clip.rule}:null;
  P.startGroup();const c0=main.onEnd;main.onEnd=ok=>{main.onEnd=c0;c0(ok);P.clip=stencil&&s.clip&&cur()===s?{path:new Path2D(s.clip.d),rule:s.clip.rule}:null};
  main.play(strokesOf(s),calm?0:clamp(strokesOf(s).length/60,1.5,5));
}
function drawGuide(){
  gc.clearRect(0,0,1600,1200);const s=cur();
  if(room===FREE&&mirror||s&&s.sym&&mirror){gc.strokeStyle='#0090ff55';gc.lineWidth=2;for(let i=0;i<4;i++){gc.beginPath();const a=i*TAU/8+TAU/16;gc.moveTo(800-Math.cos(a)*1000,600-Math.sin(a)*1000);gc.lineTo(800+Math.cos(a)*1000,600+Math.sin(a)*1000);gc.stroke()}}
  if(!guides||!s||!s.g)return;
  gc.lineCap='round';for(let i=0;i<(s.sym||1);i++){gc.save();gc.translate(800,600);gc.rotate(i*TAU/(s.sym||1));gc.translate(-800,-600);
    for(const d of s.g){const p=new Path2D(d);gc.setLineDash([]);gc.strokeStyle='#ffffff66';gc.lineWidth=6;gc.stroke(p);gc.setLineDash([12,10]);gc.strokeStyle='#0078e6';gc.lineWidth=3;gc.stroke(p)}gc.restore()}
}
function toggles(){const s=cur();$('gT').hidden=!s||!s.g;$('sT').hidden=!s||!s.clip;$('mT').hidden=!(room===FREE||s&&s.sym);$('gT').setAttribute('aria-pressed',guides);$('sT').setAttribute('aria-pressed',stencil);$('mT').setAttribute('aria-pressed',mirror)}
$('gT').onclick=()=>{guides=!guides;toggles();drawGuide()};
$('sT').onclick=()=>{stencil=!stencil;const s=cur();P.clip=stencil&&s&&s.clip?{path:new Path2D(s.clip.d),rule:s.clip.rule}:null;toggles()};
$('mT').onclick=()=>{mirror=!mirror;P.sym=symNow();toggles();drawGuide()};

/* ---- brushes, colours, sliders ---- */
const swatchCache={};
function sample(b,c){
  const k=b.id+c;if(swatchCache[k])return swatchCache[k];
  const Q=new Painter(1,220,72);Q.noHistory();const dark=['stylus','erase'].includes(b.id),bg={stylus:'#17110f',erase:'#5f6d75'}[b.id]||(toHsl(c)[2]>80?'#6b6c6e':'#f3efe6');
  Q.gx.fillStyle=b.id==='erase'?'#f3efe6':bg;Q.gx.fillRect(0,0,220,72);Q.blank();if(dark){Q.ax.fillStyle=bg;Q.ax.fillRect(0,0,220,72)}
  if(b.kind==='smudge'){Q.ax.fillStyle='#c65a3a';Q.ax.fillRect(0,0,110,72);Q.ax.fillStyle='#e9cf8a';Q.ax.fillRect(110,0,110,72)}
  if(b.kind==='shape')Q.stamp({b:b.id,c,z:0,p:pts('M20 52L60 14L112 24L200 12L186 56L90 60Z',5).map(q=>[q[0],q[1],1])});
  else{const z=clamp(b.size,4,b.kind==='spray'?90:46)*(b.id==='glaze'||b.id==='bokashi'?1.3:1);
    for(let i=0;i<(['pad','spray','glaze','bokashi','silver'].includes(b.id)?4:1);i++)Q.stamp({b:b.id,c:b.id==='stylus'?'#d98a4f':c,z,p:pts('M22 46C60 4 90 70 130 34S190 20 200 30',b.id==='drip'?16:6).map((q,j,a)=>[q[0],q[1]+i*1.5,Math.sin(j/(a.length-1)*Math.PI)*.9+.05])})}
  return swatchCache[k]=Q.art;
}
const brushBtn=(b,note)=>{const e=document.createElement('button');e.className='br';e.dataset.b=b.id;e.setAttribute('aria-pressed',b===brush);const c=mk(220,72);c.getContext('2d').drawImage(sample(b,room.pal[0][1]),0,0);e.append(c,b.name);if(note){const s=document.createElement('small');s.textContent=b.note;e.append(s)}return e};
function drawDock(){const D=$('dock'),l=[...new Set([...(cur()?[cur().b]:[]),...room.br])];if(!l.includes(brush.id))l.unshift(brush.id);D.replaceChildren(...l.map(b=>brushBtn(BR[b])));const m=document.createElement('button');m.id='moreB';m.textContent='All brushes';m.onclick=()=>{$('allB').replaceChildren(...BRUSHES.map(b=>brushBtn(b,1)));$('brushD').showModal()};D.append(m)}
$('dock').addEventListener('click',e=>{const b=e.target.closest('.br');if(b)pick(b.dataset.b)});
$('allB').onclick=e=>{const b=e.target.closest('.br');if(b){pick(b.dataset.b);$('brushD').close()}};
function drawPal(){
  $('pal').innerHTML=room.pal.map(([n,c])=>`<button data-c="${c}" aria-label="${esc(n)}" style="background:${c}"></button>`).join('')+'<label aria-label="Mix any colour"><input type="color" id="mixC" value="#3377aa"></label>';
  $('mixC').oninput=e=>setCol(e.target.value);
}
$('pal').addEventListener('click',e=>{const c=e.target.dataset.c;if(c)setCol(c)});
function setCol(c){color=c;let n='Your own mix';for(const b of $('pal').querySelectorAll('button')){const on=b.dataset.c.toLowerCase()===c.toLowerCase();b.setAttribute('aria-pressed',on);if(on)n=b.getAttribute('aria-label')}$('colName').textContent=n}
function pick(id,c,z){
  brush=BR[id];const b=brush;size=z||sizes[id]||b.size;if(z)sizes[id]=z;op=b.op;
  if(b.min){$('size').value=100*Math.sqrt((clamp(size,b.min,b.max)-b.min)/(b.max-b.min))}$('size').disabled=!b.min;$('opac').value=op*100;
  $('opac').disabled=!(b.grain||b.buf||b.kind==='shape');if(c)setCol(c);
  if(![...$('dock').querySelectorAll('.br')].some(x=>x.dataset.b===id))drawDock();
  for(const x of $('dock').querySelectorAll('.br')){const on=x.dataset.b===id;x.setAttribute('aria-pressed',on);if(on)x.scrollIntoView({block:'nearest',inline:'nearest'})}
}
const setSize=()=>{const b=brush,t=$('size').value/100;size=sizes[b.id]=lerp(b.min,b.max,t*t);const s=$('stage');ring(s.clientWidth/2,s.clientHeight/2);clearTimeout(setSize.t);setSize.t=setTimeout(()=>$('ring').style.display='none',700)};
$('size').oninput=setSize;$('opac').oninput=()=>op=$('opac').value/100;
function ring(x,y){const d=Math.max(4,(brush.kind==='shape'?6:size)*view.k),r=$('ring').style;r.display='block';r.width=r.height=d+'px';r.transform=`translate(${x-d/2}px,${y-d/2}px)`}

/* ---- Pencil, finger and mouse ---- */
let penSeen=LS.get('pen','')==='1',hasP=LS.get('press','')==='1',feel=LS.get('feel','med'),finger=LS.get('finger','auto'),lastPen=0;
document.body.classList.toggle('lefty',LS.get('side','left')==='right');
const FEEL={soft:.6,med:.85,firm:1.3},S=$('stage'),fingers=new Map();
let act=null,pinch=null,box=null,queued=false;
const refresh=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;if(P.strokes&&!busy)P.flush()})}};
function sheetXY(e){return[(e.clientX-box.left-view.x)/view.k,(e.clientY-box.top-view.y)/view.k]}
function feed(e){
  const[x,y]=sheetXY(e),a=act,dt=Math.max(1,e.timeStamp-a.t);let p=e.pressure;
  if(a.type==='pen'&&p>0&&p<1&&Math.abs(p-.5)>.002&&!hasP){hasP=true;LS.set('press','1')}
  if(a.type!=='pen'||!hasP){const v=Math.hypot(x-a.x,y-a.y)*view.k/dt;a.v=lerp(a.v,v,.2);a.r=Math.min(1,a.r+.09);p=clamp(.8-a.v*.2,.22,.8)*lerp(.45,1,a.r)}
  else p=Math.pow(p,FEEL[feel]);
  let alt=e.altitudeAngle;if(alt==null)alt=(e.tiltX||e.tiltY)?Math.atan(1/Math.hypot(Math.tan(e.tiltX*D),Math.tan(e.tiltY*D))):Math.PI/2;
  let az=e.azimuthAngle??((e.tiltX||e.tiltY)?Math.atan2(Math.tan(e.tiltY*D),Math.tan(e.tiltX*D)):null);if(a.type!=='pen')az=null;else if(e.twist)az=e.twist*D-Math.PI/2;
  P.vk=clamp(10/dt,.3,4);P.move(x,y,p,a.type==='pen'?clamp((.92-alt)/.5,0,1):0,az);
  a.x=x;a.y=y;a.t=e.timeStamp;
  if(a.type==='pen'&&hasP){const n=$('needle');if(n){n.hidden=false;n.style.left=clamp(p,0,1)*100+'%'}}
}
function start(e,type){
  box=S.getBoundingClientRect();const[x,y]=sheetXY(e);act={id:e.pointerId,type,x,y,t:e.timeStamp-8,v:.4,r:0,born:performance.now()};
  P.begin(e.button===5?BR.erase:brush,color,Math.max(1,size),op);feed(e);refresh();
}
setInterval(()=>{if(act&&brush.kind==='spray'&&!brush.fling&&P.strokes&&performance.now()-act.born>120){for(const s of P.strokes)if(s.last)s.step(s.last,0);refresh()}},45);
function finish(e){if(!act)return;P.end();act=null;tick();draft();const n=$('needle');if(n)n.hidden=true}
S.addEventListener('pointerdown',e=>{
  if(e.target.id==='zoomed'||busy)return;e.preventDefault();
  if(e.pointerType==='touch'){
    if(e.timeStamp-lastPen<700||act&&act.type==='pen'||e.width>90)return;
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:e.timeStamp});fingers.most=Math.max(fingers.most||0,fingers.size);if(fingers.size===1){fingers.most=1;fingers.t=e.timeStamp;fingers.moved=0}
    if(fingers.size===1&&(!penSeen||finger==='on')){try{S.setPointerCapture(e.pointerId)}catch{}start(e,'touch')}
    else if(fingers.size===2){if(act){P.cancel();act=null}startPinch()}
    return;
  }
  if(e.pointerType==='mouse'&&e.button!==0)return;
  if(e.pointerType==='pen'){lastPen=e.timeStamp;fingers.clear();pinch=null;if(act){P.cancel();act=null}if(!penSeen){penSeen=true;LS.set('pen','1')}}
  try{S.setPointerCapture(e.pointerId)}catch{}$('ring').style.display='none';start(e,e.pointerType);
});
S.addEventListener('pointermove',e=>{
  if(e.pointerType==='pen')lastPen=e.timeStamp;
  if(act&&act.id===e.pointerId){const c=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const q of c.length?c:[e])feed(q);refresh();if(e.pointerType==='touch'&&fingers.has(e.pointerId)){const f=fingers.get(e.pointerId);f.x=e.clientX;f.y=e.clientY;fingers.moved=Math.max(fingers.moved,Math.hypot(f.x-f.x0,f.y-f.y0))}return}
  if(e.pointerType==='touch'){const f=fingers.get(e.pointerId);if(!f)return;f.x=e.clientX;f.y=e.clientY;fingers.moved=Math.max(fingers.moved,Math.hypot(f.x-f.x0,f.y-f.y0));if(pinch)doPinch();return}
  if(!e.buttons&&room){const b=S.getBoundingClientRect();ring(e.clientX-b.left,e.clientY-b.top)}
});
const up=e=>{
  if(e.pointerType==='touch'){fingers.delete(e.pointerId);if(fingers.size<2)pinch=null;
    if(!fingers.size&&fingers.most>1&&fingers.moved<14&&e.timeStamp-fingers.t<380){fingers.most===2?undo():fingers.most===3&&redo()}
    if(!fingers.size&&view.z<1.03&&view.z!==1)fit(true)}
  if(act&&act.id===e.pointerId){if(e.type==='pointercancel'&&e.pointerType==='touch'){P.cancel();act=null}else finish(e)}
};
S.addEventListener('pointerup',up);S.addEventListener('pointercancel',up);S.addEventListener('pointerleave',()=>{if(!act)$('ring').style.display='none'});
for(const t of['touchstart','touchmove','gesturestart'])S.addEventListener(t,e=>{if(e.target.id!=='zoomed')e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());
function mids(){const[a,b]=[...fingers.values()],q=S.getBoundingClientRect();return{x:(a.x+b.x)/2-q.left,y:(a.y+b.y)/2-q.top,d:Math.hypot(a.x-b.x,a.y-b.y)}}
function startPinch(){const m=mids();pinch={m,z:view.z,x:view.x,y:view.y}}
function doPinch(){if(fingers.size<2)return;const m=mids(),p=pinch,z=clamp(p.z*m.d/p.m.d,.7,8),r=z/p.z;view.z=z;view.x=m.x-(p.m.x-p.x)*r;view.y=m.y-(p.m.y-p.y)*r;place()}
S.addEventListener('wheel',e=>{e.preventDefault();const b=S.getBoundingClientRect();if(e.ctrlKey){const z=clamp(view.z*Math.exp(-e.deltaY*.01),1,8),r=z/view.z,x=e.clientX-b.left,y=e.clientY-b.top;view.x=x-(x-view.x)*r;view.y=y-(y-view.y)*r;view.z=z;z===1?fit(true):place()}else if(view.z!==1){view.x-=e.deltaX;view.y-=e.deltaY;place()}},{passive:false});

/* ---- actions ---- */
const tick=()=>{$('undo').disabled=!P.undos.length;$('redo').disabled=!P.redos.length};
const undo=()=>{if(!busy&&P.undo()){tick();draft()}},redo=()=>{if(!busy&&P.redo()){tick();draft()}};
$('undo').onclick=undo;$('redo').onclick=redo;$('wipe').onclick=()=>{if(busy)return;P.wipe();tick();draft();toast('Fresh sheet. Undo brings the old one back.')};
$('back').onclick=leave;$('freeBtn').onclick=()=>openStudio('free');
const shot=(w,type,q)=>new Promise(ok=>{const c=mk(w,w*.75);c.getContext('2d').drawImage(P.art,0,0,c.width,c.height);c.toBlob(ok,type,q)});
async function hangIt(){if(busy||hangIt.on)return;hangIt.on=1;$('hangB').disabled=true;const ok=await hang(await shot(1600,'image/jpeg',.92),room);hangIt.on=0;$('hangB').disabled=false;toast(ok?'It is on your wall.':'It could not be saved in this browser.')}
$('hangB').onclick=hangIt;
addEventListener('keydown',e=>{if(e.target.matches('input[type=text]')||document.querySelector('dialog[open]'))return;
  if($('studio').hidden){if(e.key==='ArrowRight')goRoom(stops[here+1]);if(e.key==='ArrowLeft')goRoom(stops[here-1]);return}
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo()}
  if((e.key==='['||e.key===']')&&brush.min){$('size').value=+$('size').value+(e.key===']'?6:-6);setSize()}});
for(const d of document.querySelectorAll('dialog')){d.querySelector('.close').onclick=()=>d.close();d.addEventListener('click',e=>e.target===d&&d.close())}

/* ---- Pencil settings ---- */
const penOpen=()=>{$('penS').textContent=!penSeen?'No Pencil seen yet. Draw one line in any lesson and this page will adjust to it.':hasP?'Pressure and tilt are both working. Your palm is ignored while you draw.':'Your Pencil is not reporting pressure (the USB-C model does not have it), so line weight follows your speed: slow is heavy, fast is light. Tilt still works.';
  for(const[id,v]of[['feel',feel],['fing',finger],['side',LS.get('side','left')]])for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset.v===v);$('penD').open||$('penD').showModal()};
$('penBtn1').onclick=$('penBtn2').onclick=penOpen;
$('feel').onclick=e=>{if(e.target.dataset.v){feel=e.target.dataset.v;LS.set('feel',feel);penOpen()}};
$('fing').onclick=e=>{if(e.target.dataset.v){finger=e.target.dataset.v;LS.set('finger',finger);penOpen()}};
$('side').onclick=e=>{const v=e.target.dataset.v;if(v){LS.set('side',v);document.body.classList.toggle('lefty',v==='right');penOpen();fit(true)}};

/* ================= Claude: questions, critique, reading aloud ================= */
let stopAsk=null;
async function put(prompt,opts={}){
  if(stopAsk)stopAsk.abort();const c=stopAsk=new AbortController;$('ans').textContent='Thinking…';
  try{const r=await ask(prompt,{...opts,signal:c.signal,cache:false,onText:({text})=>{if(stopAsk===c&&text)$('ans').textContent=text}});if(stopAsk===c)$('ans').textContent=r.text}
  catch(e){if(stopAsk!==c||c.signal.aborted)return;$('ans').textContent=e.code==='rate_limited'?'That is a lot of questions at once. Wait a minute, then try again.':e.code==='not_granted'?'You turned this off for the page. Reload to be asked again.':'No answer came back. Check your connection and try again.'}
}
const plain='Write plain text only: no markdown, no headings, no lists. Be warm, concrete and brief.';
function openAsk(r){$('askH').textContent='Ask about '+r.name.split(',')[0];$('askP').textContent='Anything: how it was made, who paid for it, what a word means.';$('askF').hidden=false;$('ans').textContent='';$('askI').value='';
  $('askF').onsubmit=e=>{e.preventDefault();const q=$('askI').value.trim();if(q)put(`You are a museum guide who knows art history well. The visitor is in a room about: ${r.name} (${r.when}). The wall text says: ${r.intro} ${r.change}\nVisitor's question: ${q}\nAnswer in under 130 words. If scholars disagree or it is unknown, say so. ${plain}`)};
  $('askD').showModal()}
$('crit').onclick=async()=>{
  if(busy)return;const s=cur();$('askH').textContent='A second pair of eyes';$('askP').textContent='Claude looks at your sheet as it is now.';$('askF').hidden=true;$('askD').showModal();
  const img=await shot(1000,'image/jpeg',.85);
  put(`You are a kind, honest painting teacher looking at a student's work in progress, made with an Apple Pencil on an iPad. ${s?`They are in a lesson on ${room.name}, painting "${room.lesson}", at step ${step+1} of ${room.steps.length}: "${s.t}". The instruction was: ${s.x}`:'This is free painting, with no set subject.'} Brushes they have: ${room.br.map(b=>BR[b].name).join(', ')}.\nLook closely at the picture. Say one specific thing that works and where it is. Then the one change that would help most, with the exact brush, colour and Pencil movement to try. ${s?'Tie it to how painters of that period worked.':''} If the sheet is mostly empty, say so and tell them how to begin. Do not flatter. Under 120 words. ${plain}`,{images:[img]})};
$('askD').addEventListener('close',()=>{if(stopAsk)stopAsk.abort();stopAsk=null});
let hearing=null;
function hear(r,b){if(hearing===r.id){voice.stop();return}hearing=r.id;b.textContent='Stop';const done=()=>{b.textContent='Listen';if(hearing===r.id)hearing=null};voice.speak([{text:r.name+'. '+r.when+'.'},{text:r.intro},{text:r.change}]).then(done,done)}
(async()=>{const use=n=>window.claude&&claude.use?claude.use(n).catch(()=>null):null;
  use('sample')?.then(async s=>{if(!s)return;ask=s;for(const b of document.querySelectorAll('[data-ask]'))b.hidden=false;try{askImg=(await s.limits()).images}catch{}$('crit').hidden=!askImg});
  use('tts')?.then(t=>{if(!t)return;voice=t;for(const b of document.querySelectorAll('[data-hear]'))b.hidden=false});
  use('downloads')?.then(d=>{dl=d;drawWall()});
  if(window.claude){[cdb,cas]=await Promise.all([use('db'),use('assets')]);loadWall()}})();

/* ================= start ================= */
function route(first){const h=location.hash.slice(1);if(h.startsWith('paint-')&&byId(h.slice(6))){goRoom(h.slice(6),1);openStudio(h.slice(6))}else{if(!first&&!$('studio').hidden)leave();goRoom(stops.includes(h)?h:first?LS.get('room','cave'):stops[here],1)}}
addEventListener('hashchange',()=>route());
route(true);if(here<0)mark(0);loadWall();
}
