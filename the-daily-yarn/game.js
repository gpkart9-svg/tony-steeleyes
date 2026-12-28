/* The paper itself: front page, knitting, blanket, desk, and everything that is kept between days. */
(function () {
  'use strict';
  const Y = window.Yarn, P = window.Puzzles, K = window.Knit, C = window.Content, $ = window.$el, Sd = window.Sound, T = Y.TYPES;
  const id = x => document.getElementById(x), view = id('view'), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- icons ---------- */
  const svg = (d, w) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="${w || 2.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const IC = {
    hay: '<path d="M5 16h22M10 10l-5 6 5 6M22 10l5 6-5 6"/><path d="M16 9v14" stroke-dasharray="1 5"/>', patch: '<path d="M4 11h24v8H4zM12 4v24M20 4v24M12 4h8M12 28h8"/>', ball: '<circle cx="16" cy="16" r="4.4" fill="currentColor"/><circle cx="16" cy="5.5" r="2.6"/><circle cx="16" cy="26.5" r="2.6"/><circle cx="6.5" cy="11" r="2.6"/><circle cx="25.5" cy="11" r="2.6"/><circle cx="6.5" cy="21" r="2.6"/><circle cx="25.5" cy="21" r="2.6"/>',
    tangle: '<path d="M4 8c9 0 6 16 14 16 6 0 5-9 0-9-6 0-6 9 10 9M4 24c9 0 5-16 14-16h10"/>', chain: '<rect x="3" y="11" width="13" height="10" rx="5"/><rect x="16" y="11" width="13" height="10" rx="5"/><path d="M12 16h8"/>', slip: '<path d="M10 4v24M22 4v24M10 9h12M10 16h12M10 23h12"/>', unravel: '<path d="M5 25l5-15 5 15M6.700 20h6.600M20 12h8M20 19h8"/>',
    sunday: '<path d="M16 4v6M16 22v6M4 16h6M22 16h6M8 8l4 4M20 20l4 4M24 8l-4 4M12 20l-4 4"/>', today: '<path d="M5 6h18v20H7a2 2 0 0 1-2-2zM23 12h4v12a2 2 0 0 1-4 0M9 11h10M9 16h10M9 21h6"/>', knit: '<path d="M5 5l17 20M27 5L10 25M8 27a14 7 0 0 0 16 0"/>', blanket: '<path d="M5 5h22v22H5zM12.300 5v22M19.600 5v22M5 12.300h22M5 19.600h22"/>', desk: '<path d="M4 13h24M7 13v13M25 13v13M12 13V7h8v6M16 13v6h9"/>',
    left: '<path d="M20 6L10 16l10 10"/>', right: '<path d="M12 6l10 10-10 10"/>', back: '<path d="M27 16H6M14 7l-9 9 9 9"/>', help: '<path d="M11 11.500a5 5 0 1 1 7 4.500c-1.500.700-2 1.500-2 3.500M16 25v.2"/>', del: '<path d="M11 7h16v18H11L3 16zM15 12l8 8M23 12l-8 8"/>', lock: '<path d="M8 15h16v12H8zM11 15v-4a5 5 0 0 1 10 0v4"/>', snd: '<path d="M5 12v8h5l7 6V6l-7 6zM22 11a7 7 0 0 1 0 10"/>' };
  const Icon = k => svg(IC[k]); window.Icon = Icon;
  Icon.yarn = c => c ? `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="${c}"/><g fill="none" stroke="#fff" stroke-opacity=".62" stroke-width="1.800" stroke-linecap="round"><path d="M5 11c7-3 15-1 21 7M4 17c7-3 13-1 18 8M9 6c8-1 14 3 18 9M9 27c-1-8 3-16 11-22M15 29c-1-8 3-15 10-19"/></g></svg>` : '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12.500" fill="none" stroke="#a9b5be" stroke-width="2" stroke-dasharray="4 4"/></svg>';
  const COL = {}; T.forEach(t => { COL[t] = K.BASE[t]; }); COL.gold = K.BASE.gold;
  const WOOL = { hay: 'h', patch: 'p', ball: 'b', tangle: 't', chain: 'c', slip: 's', unravel: 'u', gold: 'g' }, WOOLN = {}; Object.keys(WOOL).forEach(k => { WOOLN[WOOL[k]] = k; });
  const COLN = { hay: 'Marigold', patch: 'Navy', ball: 'Cranberry', tangle: 'Pine', chain: 'Plum', slip: 'Pumpkin', unravel: 'Harbor', gold: 'Gold' };

  /* ---------- save ---------- */
  const KEY = 'daily-yarn-1', fresh = () => ({ v: 1, d: {}, p: {}, x: {}, xs: 0, y: {}, life: 0, w: '', pi: 0, shelf: [], words: {}, wc: 0, long: '', nines: 0, st: { cur: 0, best: 0, last: -9, darn: -99, n: 0 }, pins: {}, wk: {}, seen: {}, read: 0, three: 0, snd: 1, mus: 0, hello: 0 });
  let S = fresh(); const good = o => o && o.v === 1 && o.d && typeof o.d === 'object' && typeof o.life === 'number';
  try { const r = window.Native ? Native.load() : localStorage.getItem(KEY); if (r) { const o = JSON.parse(r); if (good(o)) S = Object.assign(fresh(), o); } } catch (e) { }
  let saveT = 0; const flush = () => { clearTimeout(saveT); saveT = 0; const j = JSON.stringify(S); try { if (window.Native) Native.save(j); else localStorage.setItem(KEY, j); } catch (e) { } }; const save = () => { if (!saveT) saveT = setTimeout(flush, 250); };
  const buzz = n => { try { if (window.Native) Native.buzz(n); else if (navigator.vibrate) navigator.vibrate(n); } catch (e) { } };

  /* ---------- days ---------- */
  const realDay = () => Math.max(0, Y.dayOf(new Date())); let today = realDay(), day = today;
  const WD = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], LV = ['Gentle', 'Steady', 'Tricky', 'Fiendish'];
  const dstr = n => { const d = Y.dateOf(n); return WD[d.w] + ', ' + MO[d.m] + ' ' + d.d; };
  const rec = (n, t) => S.d[n] && S.d[n][t], doneIn = n => T.filter(t => rec(n, t)).length, ballsIn = n => T.reduce((a, t) => a + (rec(n, t) ? rec(n, t)[0] : 0), 0);
  const editions = () => Object.keys(S.d).filter(n => doneIn(n) >= 3).length, dailies = () => Object.keys(S.d).reduce((a, n) => a + doneIn(n), 0), solvedOf = t => Object.keys(S.d).filter(n => rec(n, t)).length + [0, 1, 2, 3].reduce((a, l) => a + (S.x[t + l] || 0), 0);
  const streak = () => S.st.last >= today - 1 ? S.st.cur : S.st.last === today - 2 && today - S.st.darn >= 7 ? S.st.cur : 0;

  /* ---------- the long climb ---------- */
  const OPEN = { hay: 0, patch: 0, ball: 0, tangle: 3, chain: 7, slip: 11, unravel: 15 }, isOpen = t => S.life >= (OPEN[t] || 0);
  const RANKS = [[0, 'Paper Carrier'], [6, 'Copy Kid'], [16, 'Cub Puzzler'], [30, 'Typesetter'], [50, 'Proofreader'], [75, 'Clue Checker'], [105, 'Night Desk'], [145, 'Stringer'], [195, 'Crossword Clerk'], [255, 'Staff Puzzler'], [325, 'Features Desk'], [410, 'City Desk'], [510, 'Senior Unraveler'], [630, 'Foreign Correspondent'], [770, 'Weekend Editor'], [930, 'Page Editor'], [1120, 'Managing Editor'], [1340, 'Editor at Large'], [1600, 'Editor in Chief'], [1900, 'Keeper of the Lighthouse'], [2300, 'Friend of the Goat'], [2800, 'Publisher'], [3400, 'Publisher Emeritus'], [4200, 'Local Legend'], [5200, 'Statue in the Square']];
  const rankOf = b => { let i = 0; while (i + 1 < RANKS.length && b >= RANKS[i + 1][0]) i++; return i; };
  const MED = [[5, 'Swatch'], [25, 'Scarf'], [75, 'Sweater'], [200, 'Afghan'], [500, 'Masterwork']], medal = n => MED.filter(m => n >= m[0]).length;
  const months = () => { const m = {}; Object.keys(S.d).forEach(n => { if (doneIn(n)) { const d = Y.dateOf(+n), k = d.y + '-' + d.m; m[k] = (m[k] || 0) + 1; } }); return m; };
  const PINS = [['first', 'Stop the Presses', 'heart', 'Finish your first puzzle', () => dailies() + S.xs > 0], ['full', 'Cover to Cover', 'star', 'Finish all seven puzzles in one edition', () => Object.keys(S.d).some(n => doneIn(n) === 7)], ['ace', 'Not a Stitch Dropped', 'crown', 'Earn all 21 balls in one edition', () => Object.keys(S.d).some(n => ballsIn(n) === 21)], ['s3', 'Regular Reader', 'cup', 'Keep a 3-day streak', () => S.st.best >= 3], ['s7', 'A Week in Wool', 'sock', 'Keep a 7-day streak', () => S.st.best >= 7], ['s30', 'Home Delivery', 'mail', 'Keep a 30-day streak', () => S.st.best >= 30], ['s100', 'Lighthouse Keeper', 'light', 'Keep a 100-day streak', () => S.st.best >= 100], ['s365', 'All Year Round', 'sun', 'Keep a 365-day streak', () => S.st.best >= 365],
    ['nine1', 'Whole Skein', 'spool', 'Find a nine-letter word', () => S.nines >= 1], ['nine25', 'Nine Lives', 'cat', 'Find 25 nine-letter words', () => S.nines >= 25], ['w100', 'Good With Words', 'bird', 'Collect 100 different words', () => S.wc >= 100], ['w1000', 'Walking Dictionary', 'purl', 'Collect 1,000 different words', () => S.wc >= 1000], ['hay2', 'Needle, Found', 'key', 'Solve Haystack in two guesses', () => !!S.two], ['under', 'Under Par', 'boat', 'Beat par in Slip Stitch', () => !!S.under], ['sat', 'Saturday Person', 'moon', 'Three balls on a Saturday Patchwork', () => Object.keys(S.d).some(n => Y.dateOf(+n).w === 5 && rec(n, 'patch') && rec(n, 'patch')[0] === 3)],
    ['sun1', 'Sunday Best', 'flower', 'Solve a Sunday Word', () => Object.keys(S.wk).length >= 1], ['sun10', 'Ten Sundays', 'tree', 'Solve ten Sunday Words', () => Object.keys(S.wk).length >= 10], ['x25', 'Extra! Extra!', 'bee', 'Finish 25 extra puzzles', () => S.xs >= 25], ['x250', 'Hot Off the Press', 'snow', 'Finish 250 extra puzzles', () => S.xs >= 250], ['p1', 'Cast Off', 'house', 'Finish a knitting project', () => S.shelf.length >= 1], ['p10', 'Full Basket', 'shroom', 'Finish ten projects', () => S.shelf.length >= 10], ['p24', 'Out of Closet Space', 'whale', 'Finish all 24 of Purl’s projects', () => S.shelf.length >= 24], ['story', 'Mind the Goat', 'goat', 'Read Purl’s story to the end', () => S.read >= 24],
    ['month', 'Month of Wool', 'fish', 'Fill 28 squares in one month', () => Object.values(months()).some(v => v >= 28)], ['back', 'Back Issues', 'clam', 'Finish a puzzle from the archive', () => !!S.arch], ['blanket', 'The Big Blanket', 'anchor', 'Fill 365 squares', () => Object.keys(S.d).filter(n => doneIn(n)).length >= 365]];

  let news = []; // things to tell the reader at the next good moment
  function checkPins() { PINS.forEach(p => { if (!S.pins[p[0]] && p[4]()) { S.pins[p[0]] = today + 1; news.push({ art: p[2], c: '#a01c36', t: 'New pin: ' + p[1], s: p[3] }); } }); }
  function earn(t, n) { // n balls of colour t
    if (n <= 0) return; const a = rankOf(S.life), was = T.filter(isOpen); S.y[t] = (S.y[t] || 0) + n; S.life += n;
    const b = rankOf(S.life); if (b > a) news.push({ art: 'star', c: '#2b3f86', t: 'Promoted to ' + RANKS[b][1], s: b + 1 < RANKS.length ? 'Next: ' + RANKS[b + 1][1] + ', at ' + RANKS[b + 1][0] + ' balls of yarn' : 'There is no higher office. There may be a parade.' });
    T.filter(isOpen).forEach(q => { if (!was.includes(q)) news.push({ art: 'key', c: P[q].color, t: P[q].name + ' is open', s: P[q].blurb }); });
  }
  function bump(n) { // reading today's paper keeps the streak going
    if (n !== today || S.st.last === today) return; const st = S.st;
    if (st.last === today - 1) st.cur++; else if (st.last === today - 2 && st.cur > 1 && today - st.darn >= 7) { st.cur++; st.darn = today; st.n++; news.push({ art: 'sock', c: '#25795a', t: 'Purl darned your streak', s: 'You missed a day, so she mended it. She can do that once a week.' }); } else st.cur = 1;
    st.last = today; st.best = Math.max(st.best, st.cur);
  }
  function record(n, t, balls, stat) {
    const e = S.d[n] = S.d[n] || {}, was = e[t], had = doneIn(n), add = Math.max(0, balls - (was ? was[0] : 0)); e[t] = [Math.max(balls, was ? was[0] : 0), stat]; if (n !== today) S.arch = 1; bump(n);
    if (had < 3 && doneIn(n) >= 3) { const k = editions(); if (k <= C.STORY.length) news.push({ art: 'purl', c: '#7a49a6', t: 'Chapter ' + k + ' is ready', s: '“' + C.STORY[k - 1][0] + '” is on the Desk', go: () => { closeSheet(); leave(); tab('desk'); chapter(k - 1); } }); }
    earn(t, add); if (doneIn(n) === 7 && !e.g) { e.g = 1; earn('gold', 1); news.push({ art: 'crown', c: '#8a6a10', t: 'The whole edition, done', s: 'One ball of golden yarn, with Purl’s thanks' }); }
    checkPins(); prune(); save(); return add;
  }
  function prune() { Object.keys(S.p).forEach(k => { const n = parseInt(k, 10); if (k[0] !== 'x' && n < today - 45 && rec(n, k.split(':')[1])) delete S.p[k]; }); }

  /* ---------- small parts ---------- */
  let toastT; function toast(m) { const e = id('toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 1900); }
  let onClose = null; function closeSheet() { const v = id('veil'); if (v) v.remove(); const f = onClose; onClose = null; if (f) f(); }
  function sheet(fill, after) { const v = id('veil'); if (v) v.remove(); const o = $('div'); o.id = 'veil'; const s = $('div'); s.id = 'sheet'; s.setAttribute('role', 'dialog'); o.append(s); o.addEventListener('click', e => { if (e.target === o && performance.now() - born > 400) closeSheet(); }); const born = performance.now(); fill(s); document.body.append(o); onClose = after || null; return s; }
  const btn = (txt, cls, fn) => $('button', 'btn ' + (cls || ''), txt, fn);
  const btns = (...b) => { const d = $('div', 'btns'); d.append(...b); return d; };
  function ask(t, m, yes, fn) { sheet(s => { s.append($('h2', '', t), $('p', '', m), btns(btn(yes, '', () => { closeSheet(); fn(); }), btn('Never mind', 'alt', closeSheet))); }); }
  const ico = t => { const i = $('span', 'ico'); i.style.background = P[t] ? P[t].color : '#a01c36'; i.innerHTML = Icon(t); return i; };
  const balls = (n, c) => { const d = $('span', 'balls'); d.innerHTML = [0, 1, 2].map(i => Icon.yarn(i < n ? c : null)).join(''); d.setAttribute('aria-label', n + ' of 3 balls'); return d; };
  const gain = g => { const d = $(g.go ? 'button' : 'div', 'gain', null, g.go); if (g.go) d.style.width = '100%'; const b = $('div'); b.append($('b', '', g.t), $('div', '', g.s)); d.append(K.patch(g.art, '#fbfaf6', g.c, 4), b); return d; };
  const pal = m => K.MONTHS[m];
  function dress() { const m = Y.dateOf(day).m, c = pal(m)[0]; document.documentElement.style.setProperty('--brand', c); }

  /* ---------- front page ---------- */
  let cur = 'today', mastCache = {};
  function tab(t) { cur = t; day = t === 'today' ? day : day; tabs(); draw(); view.scrollTop = 0; }
  function tabs() {
    const n = id('tabs'); n.textContent = ''; const wool = Object.values(S.y).reduce((a, b) => a + b, 0), unread = Math.min(editions(), C.STORY.length) - S.read;
    [['today', 'Today', 'today', 0], ['knit', 'Knitting', 'knit', wool], ['blanket', 'Blanket', 'blanket', 0], ['desk', 'Desk', 'desk', unread]].forEach(([k, l, i, c]) => { const b = $('button', k === cur ? 'on' : '', null, () => { Sd.page(); if (k === 'today') day = today; tab(k); }); b.innerHTML = Icon(i); b.append(document.createTextNode(l)); if (c > 0) b.append($('i', '', c > 99 ? '99+' : c)); if (k === cur) b.setAttribute('aria-current', 'page'); n.append(b); });
  }
  function draw() { dress(); view.textContent = ''; ({ today: front, knit: knitting, blanket, desk })[cur](); }
  function mast() {
    const m = $('div'); m.id = 'mast'; const w = Math.min(1160, view.clientWidth), px = Math.round((w >= 880 ? (w - 36 - 34) / 2 : Math.min(640, w)) * Math.min(2, devicePixelRatio || 1)), mo = Y.dateOf(day).m, k = mo + '/' + px; if (!mastCache[k]) { mastCache = {}; mastCache[k] = K.masthead(pal(mo), px); } mastCache[k].setAttribute('role', 'img'); mastCache[k].setAttribute('aria-label', 'The Daily Yarn'); m.append(mastCache[k]);
    const p = $('button', 'purl', null, () => { Sd.good(); buzz(8); toast(C.SAYINGS[Math.floor(Math.random() * C.SAYINGS.length)].replace(/'/g, '’')); }); p.setAttribute('aria-label', 'Purl, the editor'); m.append(p); return m;
  }
  function puzzleRow(t, n) {
    const r = rec(n, t), open = isOpen(t), st = S.p[n + ':' + t], b = $('button', 'row' + (open ? '' : ' shut'), null, () => { if (!open) { Sd.no(); return toast(P[t].name + ' opens at ' + OPEN[t] + ' balls of yarn. You have ' + S.life + '.'); } play(t, n); });
    const x = $('div'); x.append($('h3', '', P[t].name), $('p', '', !open ? 'Opens at ' + OPEN[t] + ' balls of yarn' : r ? r[1] : P[t].blurb)); b.append(ico(t), x); if (r) b.append(balls(r[0], COL[t])); else if (open) b.append($('span', 'play', st ? 'Resume' : 'Play')); else { const l = $('span', 'play'); l.innerHTML = `<span style="display:block;width:24px;color:#7f8c97">${Icon('lock')}</span>`; b.append(l); } return b;
  }
  function front() {
    const w = $('div', 'wrap home'), a = $('section'), b = $('section'), n = day, d = Y.dateOf(n), s = streak(); a.style.padding = '0';
    const inA = $('div'); inA.style.padding = view.clientWidth >= 880 ? '0' : '0 18px'; a.append(mast(), inA);
    const dl = $('div', 'dateline'); dl.append($('b', '', dstr(n)), $('span', '', n === today ? s > 1 ? s + '-day streak' : 'Edition no. ' + (n + 1) : 'Edition no. ' + (n + 1))); inA.append(dl);
    const note = $('p', 'note'); if (n === today) { note.append($('b', '', 'Around Little Skein. '), document.createTextNode(Y.turn(C.NOTES, n, 'note'))); } else { note.append($('b', '', 'From the archive. '), document.createTextNode('Finishing this one still fills its square on the blanket.')); } inA.append(note);
    if (n !== today) { const bt = btn('Back to today’s paper', 'alt w', () => { day = today; tab('today'); }); bt.style.marginTop = '12px'; inA.append(bt); }
    T.forEach(t => b.append(puzzleRow(t, n)));
    const dn = doneIn(n), more = $('div', 'box'); more.append($('p', '', LV[Y.levelOf(n)] + ' edition. ' + (dn >= 7 ? 'All seven done. Purl is impressed.' : dn >= 3 ? 'Finish all seven for a ball of golden yarn.' : editions() < C.STORY.length ? 'Finish three puzzles for the next chapter of Purl’s story.' : 'Finish all seven for a ball of golden yarn.'))); b.append(more);
    const xb = $('div', 'box'); xb.append($('h2', '', 'Extra! Extra!'), $('p', '', 'More puzzles, as many as you like. They earn yarn too.')); const g = $('div', 'ex'); T.forEach(t => { const o = isOpen(t), e = $('button', o ? '' : 'shut', null, () => o ? extraSheet(t) : toast(P[t].name + ' opens at ' + OPEN[t] + ' balls of yarn')); e.append(ico(t), document.createTextNode(P[t].name)); g.append(e); }); xb.append(g);
    if (view.clientWidth >= 880) { inA.append(sundayBox(n), xb); } else b.append(sundayBox(n), xb);
    w.append(a, b); view.append(w);
  }
  function sundayBox(n) {
    const k = Y.weekOf(n), wk = Y.week(k), x = $('div', 'box'), ready = today >= wk.first + 6; x.append($('h2', '', 'The Sunday Word')); const tl = $('div', 'tiles');
    for (let i = 0; i < 7; i++) { const q = wk.first + i, got = S.wk[k] || (q >= 0 && doneIn(q) >= 3); tl.append($('span', got ? '' : 'no', S.wk[k] ? wk.word[i].toUpperCase() : got ? wk.letters[i].toUpperCase() : WD[i].slice(0, 2))); }
    x.append(tl, $('p', '', S.wk[k] ? 'Solved. “' + wk.clue + '”' : ready ? '“' + wk.clue + '”' : 'Finish three puzzles in a day to earn that day’s letter. The clue comes out on Sunday.'));
    if (!S.wk[k] && ready) { const b = btn('Solve it', 'w', () => play('sunday', k)); b.style.marginTop = '12px'; x.append(b); } return x;
  }
  P.sunday = { name: 'The Sunday Word', blurb: 'One clue, seven letters', color: '#a01c36', how: ['Every day of the week has one letter of a seven-letter word. Finish three puzzles in an edition to earn that day’s letter.', 'On Sunday the clue comes out. Put the letters in order for three balls of golden yarn.', 'You can guess with letters missing, and you can go back and earn the ones you don’t have.'],
    mount(c) { const wk = c.p, st = c.st; st.c = st.c || ''; const got = [0, 1, 2, 3, 4, 5, 6].map(i => wk.first + i >= 0 && doneIn(wk.first + i) >= 3);
      function draw() { c.field.textContent = ''; const m = $('div'); m.style.cssText = 'margin:auto;width:100%;max-width:430px;text-align:center'; const q = $('h2', '', wk.clue); q.style.fontSize = '25px'; const a = $('div', 'tiles'), b = $('div', 'tiles'); [a, b].forEach(e => { e.style.justifyContent = 'center'; }); a.style.margin = '26px 0'; const used = {}; [...st.c].forEach(l => { used[l] = (used[l] || 0) + 1; });
        for (let i = 0; i < 7; i++) { a.append($('span', (c.done ? wk.word : st.c)[i] ? '' : 'no', ((c.done ? wk.word : st.c)[i] || '').toUpperCase())); const l = wk.letters[i], s = $('span', got[i] ? '' : 'no', got[i] ? l.toUpperCase() : WD[i].slice(0, 2)); if (got[i] && used[l]) { used[l]--; s.style.opacity = .35; } b.append(s); } m.append(q, a, $('p', 'say', 'Letters you’ve earned'), b); c.field.append(m); }
      draw(); c.kb({ enter: 'Try it' });
      return { draw, key(k) { if (c.done) return; if (k === 'BACK') { st.c = st.c.slice(0, -1); Sd.back(); } else if (k === 'ENTER') { if (st.c.length < 7) return c.no('Seven letters', c.field.querySelector('.tiles')); if (st.c !== wk.word) { c.no('Not that one', c.field.querySelector('.tiles')); return; } c.done = true; draw(); c.finish(3, 'Solved'); return; } else if (/^[A-Z]$/.test(k) && st.c.length < 7) { st.c += k.toLowerCase(); Sd.key(); } c.save(); draw(); } }; } };

  function extraSheet(t) { sheet(s => { s.append($('h2', '', P[t].name), $('p', '', 'How hard should Purl make it? Harder ones can earn more yarn.')); const g = $('div', 'lv'); LV.forEach((l, i) => { const on = S.p['x:' + t + ':' + i], b = btn(l + (on ? ', resume' : ''), i ? 'alt' : 'alt', () => { closeSheet(); play(t, 'x', i); }); g.append(b); }); s.append(g); const d = [0, 1, 2, 3].reduce((a, i) => a + (S.x[t + i] || 0), 0); const q = $('p', '', d ? 'You’ve finished ' + d + ' of these.' : 'Up to 1 ball for gentle, 2 for steady, and 3 for the rest.'); q.style.margin = '14px 0 0'; s.append(q); }); }

  /* ---------- one puzzle ---------- */
  let G = null; const CHEER = ['Neat as a purl row', 'Not a stitch out of place', 'That’s going on the fridge', 'Knit happens', 'Somebody had their coffee', 'Smooth as merino', 'Purl is doing a small dance', 'Tight gauge, loose wrists', 'Send that one to the printer', 'Mrs. Gusset would nod', 'You make it look easy', 'The goat is impressed'], MEH = ['Done and dusted', 'It holds together, and that counts', 'A sturdy piece of work', 'Finished is a kind of perfect', 'Wool is forgiving'], OOPS = ['The haystack won today', 'So close. So much hay'];
  function play(t, n, lv) {
    if (G) leave(true); const x = n === 'x', sun = t === 'sunday', key = x ? 'x:' + t + ':' + lv : sun ? 'w:' + n : n + ':' + t, num = x ? (S.x[t + lv] || 0) : 0;
    const p = sun ? Y.week(n) : x ? Y.extra(t, num * 4 + lv, lv) : Y.daily(t, n), st = S.p[key] = S.p[key] || {}, g = $('div'); g.id = 'game'; g.style.setProperty('--c', P[t].color); const was = !x && !sun && rec(n, t);
    const top = $('div', 'top'), back = $('button', '', null, () => leave()), help = $('button', '', null, () => how(t)); back.innerHTML = Icon('back'); back.setAttribute('aria-label', 'Back to the paper'); help.innerHTML = Icon('help'); help.setAttribute('aria-label', 'How to play'); const tt = $('div'); tt.append($('h2', '', P[t].name), $('p', '', sun ? P[t].blurb : LV[p.lv] + ', ' + (x ? 'extra no. ' + (num + 1) : n === today ? 'today' : MO[Y.dateOf(n).m] + ' ' + Y.dateOf(n).d))); top.append(back, tt, help);
    const field = $('div'), tools = $('div'), kb = $('div'); field.id = 'field'; tools.id = 'tools'; kb.id = 'kb'; g.append(top, field, tools, kb); document.body.append(g); view.classList.add('still');
    const c = { key, p, st, field, done: !!st.z, toast, ask, sheet, close: closeSheet, save,
      word(w) { if (w.length < 3 || S.words[w]) return; S.words[w] = 1; S.wc++; if (w.length > S.long.length) S.long = w; }, gold() { S.nines++; earn('gold', 1); checkPins(); save(); buzz(30); },
      no(m, e) { Sd.no(); buzz(14); toast(m); window.shake(e); },
      tools(l) { tools.textContent = ''; l.forEach(([a, b, f]) => tools.append($('button', b, a, f))); if (c.api) requestAnimationFrame(() => { if (G === c && field.isConnected && c.lastH !== field.clientHeight) { c.lastH = field.clientHeight; c.api.draw(); } }); },
      kb(o) { kb.textContent = ''; if (!o || c.done) return; ['QWERTYUIOP', 'ASDFGHJKL', (o.enter ? '>' : '') + 'ZXCVBNM<'].forEach(r => { const d = $('div'); [...r].forEach(k => { const b = $('button', k === '>' ? 'wide go' : k === '<' ? 'wide' : '', k === '>' ? o.enter : k === '<' ? '' : k); b.dataset.k = k === '>' ? 'ENTER' : k === '<' ? 'BACK' : k; if (k === '<') { b.innerHTML = Icon('del'); b.setAttribute('aria-label', 'Delete'); } b.addEventListener('pointerdown', e => { e.preventDefault(); press(b.dataset.k); }); d.append(b); }); kb.append(d); }); },
      dim(set) { kb.querySelectorAll('button').forEach(b => b.classList.toggle('off', set.has(b.dataset.k))); },
      partial(b, s) { if (!x) record(n, t, b, s); else save(); },
      finish(b, stat) {
        st.z = 1; kb.textContent = ''; let got = b; const first = !st.paid; st.paid = 1;
        if (sun) { S.wk[n] = 1; delete S.p[key]; earn('gold', 3); checkPins(); } else if (x && !first) got = Math.min(b, [1, 2, 3, 3][lv]); else if (x) { got = Math.min(b, [1, 2, 3, 3][lv]); S.x[t + lv] = num + 1; S.xs++; delete S.p[key]; earn(t, got); checkPins(); } else if (first) got = record(n, t, b, stat);
        if (t === 'hay' && b === 3 && st.g.length <= 2) S.two = 1; if (t === 'slip' && st.path && st.path.length - 1 < p.par && !st.help) S.under = 1; checkPins(); flush();
        const show = () => { if (G !== c || id('veil')) return; if (b) Sd.win(); buzz(b ? 40 : 20); result(t, n, x ? got : b, stat, x, lv, c, b); }; setTimeout(show, reduce ? 60 : 620); requestAnimationFrame(() => { if (G === c) c.api.draw(); });
      } };
    G = c; c.g = g; c.t = t; c.api = P[t].mount(c); if (c.done && !sun && (t !== 'ball' || st.end)) c.tools([['See the score', '', () => result(t, n, was ? was[0] : 0, was ? was[1] : '', x, lv, c)]]);
    c.api.draw(); c.lastH = field.clientHeight; id('toast').classList.remove('on'); if (!S.seen[t]) { S.seen[t] = 1; how(t); } save(); Sd.page();
  }
  const press = k => { if (!G || id('veil')) return; Sd.wake(); G.api.key(k); };
  function how(t) { sheet(s => { s.append($('h2', '', P[t].name)); P[t].how.forEach(l => s.append($('p', '', l))); s.append(btns(btn('Got it', '', closeSheet))); }); }
  function leave(quiet) { if (!G) return; G.g.remove(); G = null; view.classList.remove('still'); flush(); if (window.YARN.sync) window.YARN.sync(); if (!quiet) { const y = view.scrollTop; tabs(); draw(); view.scrollTop = y; if (news.length) { const l = news; news = []; sheet(s => { s.append($('h2', '', 'News from the desk')); l.forEach(q => s.append(gain(q))); s.append(btns(btn('Good to know', '', closeSheet))); }); } } }
  function shareText(t, n, b, stat, x, lv) { const w = '🧶'.repeat(b) + '▫️'.repeat(3 - b); return 'The Daily Yarn' + (x ? ', extra ' + LV[lv].toLowerCase() : ', no. ' + (n + 1)) + '\n' + P[t].name + ' ' + w + '\n' + stat; }
  function shareDay(n) { return 'The Daily Yarn, no. ' + (n + 1) + '\n' + T.filter(t => rec(n, t)).map(t => ('🧶'.repeat(rec(n, t)[0]) + '▫️'.repeat(3 - rec(n, t)[0])) + ' ' + P[t].name).join('\n') + '\n' + ballsIn(n) + ' of 21 balls of yarn'; }
  function share(txt) { if (window.Native) { Native.share(txt); return; } const copy = () => { const fall = () => sheet(s => { const a = $('textarea'); a.value = txt; a.readOnly = true; s.append($('h2', '', 'Copy this'), a, btns(btn('Done', '', closeSheet))); a.select(); }); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(() => toast('Copied, ready to paste'), fall); else fall(); }; if (navigator.share && /Android|iPhone|iPad/.test(navigator.userAgent)) navigator.share({ text: txt }).catch(e => { if (e && e.name !== 'AbortError') copy(); }); else copy(); }
  function result(t, n, b, stat, x, lv, c, real) {
    const l = news; news = []; sheet(s => {
      s.classList.add('win'); const im = $('img'); im.src = b ? 'purl-cheer.webp' : 'purl-think.webp'; im.alt = ''; const q3 = real || b, list = !b ? OOPS : q3 === 3 ? CHEER : MEH, sun = t === 'sunday'; s.append(im, $('h2', '', list[(sun ? 0 : (S.life + (x ? 5 : n))) % list.length]));
      const row = $('div', 'big3'); for (let i = 0; i < 3; i++) { const q = $('span', i < b ? 'y' : ''); q.style.animationDelay = i * .16 + 's'; q.innerHTML = Icon.yarn(i < b ? sun ? COL.gold : COL[t] : null); row.append(q); if (i < b && !reduce) setTimeout(() => { if (id('veil')) Sd.ball(i); }, 420 + i * 160); } s.append(row, $('p', '', sun ? 'Three balls of golden yarn' : stat + (x && b < 3 && lv < 2 ? '. ' + LV[lv] + ' extras earn up to ' + (lv + 1) : ''))); l.forEach(q => s.append(gain(q)));
      const d = $('div', 'btns two'); if (x) d.append(btn('Another one', 'full', () => { closeSheet(); play(t, 'x', lv); })); else if (!sun) { const nx = T.find(q => isOpen(q) && !rec(n, q)); if (nx) d.append(btn('Next: ' + P[nx].name, 'full', () => { closeSheet(); play(nx, n); })); }
      if (!sun) d.append(btn('Share', 'alt', () => share(!x && doneIn(n) === 7 ? shareDay(n) : shareText(t, n, b, stat, x, lv)))); d.append(btn('Front page', sun ? 'full' : 'alt', () => { closeSheet(); leave(); })); s.append(d); if (c && !sun) { const lk = $('button', '', 'Look at the puzzle', closeSheet); lk.style.cssText = 'color:var(--soft);text-decoration:underline;margin-top:12px;min-height:40px;width:100%;text-align:center'; s.append(lk); }
    });
  }

  /* ---------- knitting ---------- */
  const wools = w => [...w].map(l => WOOLN[l]); let auto = 0;
  function knitting() {
    const w = $('div', 'wrap'), p = K.project(S.pi), left = p.rows - S.w.length, have = Object.values(S.y).reduce((a, b) => a + b, 0); w.style.paddingTop = 'calc(var(--t) + 12px)';
    const h = $('h1', '', p.name); h.style.fontSize = '30px'; const sub = $('p', '', S.w.length + ' of ' + p.rows + ' rows'); sub.id = 'kr'; sub.style.color = 'var(--soft)'; w.append(h, sub);
    const r = $('div', 'piece'); r.id = 'pc'; w.append(r); drawPiece(p, r);
    const t = $('p', 'say', have ? 'Each ball knits one row. You choose the colors.' : left ? 'The basket is empty. Every puzzle fills it back up.' : ''); t.style.margin = '6px auto 0'; w.append(t);
    const b = $('div', 'bask'); T.concat('gold').forEach(k => { const n = S.y[k] || 0, e = $('button', n ? '' : 'none', null, () => { stop(); row(k); }); e.innerHTML = Icon.yarn(COL[k]); e.dataset.k = k; e.append($('span', '', n), $('small', '', COLN[k])); e.setAttribute('aria-label', COLN[k] + ', ' + n); b.append(e); }); w.append(b);
    const go = btn(auto ? 'Stop' : 'Knit it all', 'w', () => { if (auto) { stop(); draw(); } else { auto = setInterval(() => { const o = T.concat('gold').filter(k => S.y[k] > 0); if (!o.length || cur !== 'knit' || id('veil')) { stop(); if (cur === 'knit') draw(); return; } o.sort((a, z) => S.y[z] - S.y[a]); const last = WOOLN[S.w[S.w.length - 1]], pre = WOOLN[S.w[S.w.length - 2]]; row(last && last !== pre && S.y[last] > 0 ? last : o.find(k => k !== last) || o[0]); }, 110); draw(); } }); go.disabled = !have; go.id = 'ka'; w.append(go);
    if (S.shelf.length) { const x = $('div', 'box'); x.append($('h2', '', 'Finished'), $('p', '', S.shelf.length + (S.shelf.length === 1 ? ' piece' : ' pieces') + ' off the needles')); const g = $('div', 'shelf'); S.shelf.slice().reverse().slice(0, 60).forEach(([i, wo]) => { const q = K.project(i), e = $('button', '', null, () => show(i, wo)); e.append(K.piece(q, wools(wo), 5), document.createTextNode(q.name)); g.append(e); }); x.append(g); w.append(x); } else { const x = $('div', 'box'); x.append($('p', '', 'Purl has 24 projects planned, and after that the basket never runs out.')); w.append(x); }
    view.append(w);
  }
  function drawPiece(p, r) { r.textContent = ''; const q = K.SHAPES[p.shape], W = Math.min(view.clientWidth - 36, 420), H = Math.min(330, view.clientHeight * .42), dpr = Math.min(2, devicePixelRatio || 1), s = Math.max(4, Math.min(W * dpr / q.c, H * dpr / (q.r * K.RISE), 13 * dpr)), c = K.piece(p, wools(S.w), Math.floor(s), true); c.style.width = c.width / dpr + 'px'; r.append(c); }
  const stop = () => { clearInterval(auto); auto = 0; };
  function row(k) {
    if (!(S.y[k] > 0)) return toast('No ' + COLN[k].toLowerCase() + ' left'); const p = K.project(S.pi); S.y[k]--; S.w += WOOL[k]; Sd.knit(); buzz(6); const y = view.scrollTop;
    if (S.w.length >= p.rows) { stop(); const i = S.pi, wo = S.w; S.shelf.push([i, wo]); S.pi++; S.w = ''; checkPins(); flush(); tabs(); draw(); view.scrollTop = y; Sd.big(); buzz(50); const l = news; news = []; show(i, wo, l); return; }
    save(); const pc = id('pc'); if (pc) { drawPiece(p, pc); id('kr').textContent = S.w.length + ' of ' + p.rows + ' rows'; const e = view.querySelector(`.bask [data-k="${k}"]`); e.querySelector('span').textContent = S.y[k]; e.classList.toggle('none', !S.y[k]); id('ka').disabled = !Object.values(S.y).some(v => v > 0); tabs(); }
  }
  function show(i, wo, l) { const p = K.project(i); sheet(s => { s.classList.add('win'); const c = K.piece(p, wools(wo), 9); c.style.cssText = 'max-width:250px;max-height:290px;display:block;margin:4px auto 14px;filter:drop-shadow(0 4px 4px rgba(20,30,40,.25))'; s.append(c, $('h2', '', p.name), $('p', '', p.note)); (l || []).forEach(q => s.append(gain(q))); s.append(btns(btn(l ? 'Cast on the next one' : 'Put it back', '', closeSheet))); }); }

  /* ---------- the blanket ---------- */
  const sqs = {}; function square(m, lv) { const k = m + '/' + lv; if (sqs[k]) return sqs[k]; const c = document.createElement('canvas'), s = 8, R = 14, base = K.MONTHS[m][0], hx = f => '#' + K.tint(base, f).match(/\d+/g).map(v => (+v).toString(16).padStart(2, '0')).join(''), bg = hx([.72, .52, .3, 0, 0][lv]), ink = lv === 4 ? '#f7cf5a' : lv > 1 ? '#fbfaf6' : hx(lv ? -.1 : 0), a = K.ART[K.MOTIF[m]], oy = Math.floor((R - a.length) / 2); c.width = 13 * s; c.height = Math.round(R * s * K.RISE + s * .3); K.draw(c.getContext('2d'), 13, R + 1, s, (x, y) => K.art(K.MOTIF[m], x - 1, y - oy) ? ink : bg, 0, -2); return sqs[k] = 'url(' + c.toDataURL() + ')'; }
  const shadeOf = b => b >= 21 ? 4 : b >= 14 ? 3 : b >= 8 ? 2 : b >= 4 ? 1 : 0;
  function blanket() {
    const w = $('div', 'wrap'); w.style.paddingTop = 'calc(var(--t) + 12px)'; const h = $('h1', '', 'The Big Blanket'); h.style.fontSize = '30px'; const n = Object.keys(S.d).filter(k => doneIn(k)).length; const sub = $('p', '', (n ? n + (n === 1 ? ' square' : ' squares') + ' so far. ' : '') + 'Every edition you play adds a square, and a better score makes a deeper color. Tap any day to open that paper.'); sub.style.cssText = 'color:var(--soft);margin-top:4px'; w.append(h, sub);
    const T1 = Y.dateOf(today); for (let y = T1.y, m = T1.m; y > 2026 || (y === 2026 && m === 11); m--, (m < 0 ? (m = 11, y--) : 0)) {
      const first = Y.dayOf(new Date(y, m, 1)), len = new Date(y, m + 1, 0).getDate(), b = $('div', 'mon'), t = $('h3', '', MO[m] + (y === T1.y ? '' : ' ' + y)); let c = 0; const g = $('div', 'sq'); for (let i = Y.dateOf(first).w; i > 0; i--) g.append($('span'));
      for (let i = 0; i < len; i++) { const q = first + i, d = doneIn(q), e = $('button', (d ? '' : 'em') + (q > today ? ' fu' : '') + (q === today ? ' to' : ''), d ? null : i + 1, () => { if (q > today) return; day = q; Sd.page(); cur = 'today'; tabs(); draw(); view.scrollTop = 0; }); e.setAttribute('aria-label', MO[m] + ' ' + (i + 1) + (d ? ', ' + ballsIn(q) + ' balls' : ', not played')); if (d) { c++; e.style.backgroundImage = square(m, shadeOf(ballsIn(q))); } g.append(e); }
      t.append($('small', '', c + ' of ' + len)); const dw = $('div', 'dow'); 'MTWTFSS'.split('').forEach(l => dw.append($('span', '', l))); b.append(t, dw, g); w.append(b);
    } view.append(w);
  }

  /* ---------- the desk ---------- */
  function desk() {
    const w = $('div', 'wrap'); w.style.paddingTop = 'calc(var(--t) + 4px)'; const r = rankOf(S.life), nx = RANKS[r + 1], top = $('div', 'rank'), pu = $('div', 'purl'), tx = $('div'); tx.style.flex = 1; tx.append($('h2', '', RANKS[r][1])); const bar = $('div', 'bar'), f = $('b'); f.style.cssText = `width:${nx ? Math.max(3, (S.life - RANKS[r][0]) / (nx[0] - RANKS[r][0]) * 100) : 100}%;background:var(--brand)`; bar.append(f); tx.append(bar, $('div', '', nx ? S.life + ' of ' + nx[0] + ' balls to ' + nx[1] : S.life + ' balls of yarn. The pigeons are very fond of you.')); top.append(pu, tx); w.append(top);
    const sec = (t, s) => { const b = $('div', 'box'); b.append($('h2', '', t)); if (s) b.append($('p', '', s)); w.append(b); return b; };
    const un = Math.min(editions(), C.STORY.length), st = sec('The Missing Square', un >= 24 ? 'Purl’s story, complete in 24 chapters' : 'Purl’s story. Finish three puzzles in an edition for the next chapter.');
    const from = Math.max(0, Math.min(un - 3, S.read)); const list = all => { C.STORY.forEach((c, i) => { if (i >= un + (un < 24 ? 1 : 0) || (!all && (i < from || i > from + 3))) return; const ok = i < un, b = $('button', 'ch' + (ok ? '' : ' no'), null, () => ok ? chapter(i) : toast('Finish three puzzles in one more edition')); b.append($('span', '', i + 1), $('b', '', ok ? c[0] : 'Next chapter')); if (ok && i >= S.read) { const n = $('span', '', 'New'); n.style.cssText = 'color:var(--brand);font-weight:700;margin-left:auto'; b.append(n); } st.append(b); }); }; list(false); if (un > 3) { const b = btn('All chapters', 'alt', () => { [...st.querySelectorAll('.ch')].forEach(e => e.remove()); b.remove(); list(true); }); b.style.marginTop = '10px'; st.append(b); }
    const nb = $('div', 'nums'); [[streak(), 'day streak'], [S.st.best, 'best streak'], [dailies(), 'daily puzzles'], [S.xs, 'extra puzzles'], [S.wc, 'words collected'], [S.nines, 'nine-letter words']].forEach(([a, b]) => { const d = $('div'); d.append($('b', '', a.toLocaleString('en-US')), $('span', '', b)); nb.append(d); }); const sb = sec('Your record', S.long ? 'Longest word so far: ' + S.long : ''); sb.append(nb);
    const ms = sec('Mastery', 'Solve more of a puzzle to work up from a swatch to a masterwork.'); T.forEach(t => { const n = solvedOf(t), m = medal(n), d = $('div', 'mast'), b = $('div'), ne = MED[m]; b.append($('b', '', P[t].name), $('small', '', (m ? MED[m - 1][1] : 'Just starting') + (ne ? ', ' + n + ' of ' + ne[0] + ' to ' + ne[1] : ', ' + n + ' solved'))); d.append(ico(t), b); const all = Object.keys(S.d).filter(q => rec(q, t)); if (all.length) d.append($('span', '', (all.reduce((a, q) => a + rec(q, t)[0], 0) / all.length).toFixed(1) + ' avg')); ms.append(d); });
    const pg = $('div', 'pins'); PINS.forEach((p, i) => { const ok = S.pins[p[0]], b = $('button', ok ? '' : 'no', null, () => toast(p[3])); b.append(K.patch(p[2], '#fbfaf6', Object.values(K.BASE)[i % 7], 6), document.createTextNode(p[1])); pg.append(b); }); sec('Pins', Object.keys(S.pins).length + ' of ' + PINS.length + '. Tap one to see how it’s earned.').append(pg);
    const op = sec('Settings'); const sw = (t, k) => { const b = $('button', 'sw' + (S[k] ? ' on' : ''), t, () => { S[k] = S[k] ? 0 : 1; b.classList.toggle('on', !!S[k]); b.setAttribute('aria-checked', !!S[k]); Sd.set(!!S.snd, !!S.mus); Sd.wake(); Sd.good(); save(); }); b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', !!S[k]); b.append($('i')); op.append(b); }; sw('Sound effects', 'snd'); sw('Music', 'mus');
    const mv = btn('Move my progress', 'alt w', mover); mv.style.marginTop = '14px'; op.append(mv); const co = $('p', '', 'The Daily Yarn is a ViralCorp publication. Editor: Purl. No ads, no subscription, no golf.'); co.style.marginTop = '18px'; op.append(co); view.append(w);
  }
  function chapter(i) { const c = C.STORY[i]; if (!c) return; S.read = Math.max(S.read, i + 1); checkPins(); save(); tabs(); sheet(s => { const n = $('p', '', 'Chapter ' + (i + 1) + ' of 24'); n.style.cssText = 'color:var(--soft);margin:0 0 2px'; s.append(n, $('h2', '', c[0]), $('p', 'story', c[1]), btns(btn(i + 1 < Math.min(editions(), 24) ? 'Next chapter' : i === 23 ? 'The end' : 'To be continued', '', () => { if (i + 1 < Math.min(editions(), 24)) chapter(i + 1); else { closeSheet(); if (cur === 'desk') { const y = view.scrollTop; draw(); view.scrollTop = y; } } }))); }); }
  function mover() {
    sheet(s => { s.append($('h2', '', 'Move my progress'), $('p', '', (window.YARN.cloud ? 'In the browser, your progress is kept with your Claude account. To carry it to the Android app, or bring it back, use a code.' : 'Your progress lives on this device. To carry it to another one, copy the code here and paste it there.'))); const code = 'YARN1:' + btoa(JSON.stringify(S)); s.append(btns(btn(window.Native ? 'Send the code' : 'Copy the code', '', () => { flush(); if (window.Native) Native.share(code); else share2(code); }), btn('Paste a code', 'alt', () => sheet(q => { const a = $('textarea'); a.placeholder = 'Paste the code here. It starts with YARN1'; q.append($('h2', '', 'Paste a code'), $('p', '', 'This replaces the progress on this device.'), a, btns(btn('Use this code', '', () => { try { const o = JSON.parse(atob(a.value.trim().replace(/\s+/g, '').replace(/^YARN1:/, ''))); if (!good(o)) throw 0; S = clean(Object.assign(fresh(), o)); flush(); closeSheet(); tab('today'); toast('Welcome back'); } catch (e) { toast('That code isn’t complete. Copy all of it and try again'); } }), btn('Never mind', 'alt', closeSheet))); })), btn('Close', 'alt', closeSheet))); });
  }
  const share2 = t => { const f = () => sheet(s => { const a = $('textarea'); a.value = t; a.readOnly = true; s.append($('h2', '', 'Copy all of this'), a, btns(btn('Done', '', closeSheet))); a.select(); }); if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(() => toast('Copied. Paste it on the other device'), f); else f(); };
  function clean(o) { o.w = String(o.w).replace(/[^hpbtcsug]/g, ''); o.shelf = (Array.isArray(o.shelf) ? o.shelf : []).filter(e => Array.isArray(e) && e[0] >= 0).map(e => [e[0] | 0, String(e[1]).replace(/[^hpbtcsug]/g, '')]); o.pi = o.pi | 0; return o; }

  /* ---------- hands on ---------- */
  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /TEXTAREA|INPUT/.test(e.target.tagName)) return;
    if (e.key === 'Escape') { back(); return; } if (id('veil')) return; if (!G) return;
    const m = { Enter: 'ENTER', Backspace: 'BACK', ArrowLeft: 'LEFT', ArrowRight: 'RIGHT', ArrowUp: 'UP', ArrowDown: 'DOWN', Tab: 'TAB' }[e.key] || (/^[a-z]$/i.test(e.key) ? e.key.toUpperCase() : ''); if (!m) return; e.preventDefault(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); press(m);
  });
  document.addEventListener('pointerdown', () => Sd.wake(), { passive: true });
  function back() { if (id('veil')) { closeSheet(); return true; } if (G) { leave(); return true; } if (cur !== 'today' || day !== today) { day = today; tab('today'); return true; } return false; }
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (G) G.api.draw(); const y = view.scrollTop; draw(); view.scrollTop = y; }, 120); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { stop(); flush(); Sd.sleep(); } else { roll(); if (S.mus) Sd.wake(); } }); addEventListener('pagehide', flush);
  function roll() { const n = realDay(); if (n !== today) { const same = day === today; today = n; if (same) day = n; if (!G && !id('veil')) { tabs(); draw(); } } } setInterval(roll, 30000);
  window.YARN = { back, ok: good, adopt(o) { const keep = G && G.st, k = keep && G.key; S = clean(Object.assign(fresh(), o)); if (k) S.p[k] = keep; flush(); tabs(); if (!G && !(id('veil') && !S.hello)) { if (id('veil') && S.hello) closeSheet(); const y = view.scrollTop; draw(); view.scrollTop = y; } }, get S() { return S; }, set S(o) { S = Object.assign(fresh(), o); }, play, tab, leave, get G() { return G; }, setDay(n) { today = day = n; tabs(); draw(); }, record, press, news: () => news, realDay };

  Sd.set(!!S.snd, !!S.mus); tabs(); const go = () => draw(); go(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!G && cur === 'today') { const y = view.scrollTop; draw(); view.scrollTop = y; } });
  if (!S.hello) sheet(s => { s.classList.add('win'); const im = $('img'); im.src = 'purl-cheer.webp'; im.alt = 'Purl, a pink sea cucumber in a green eyeshade'; s.append(im, $('h2', '', 'You must be the new puzzler'), $('p', '', 'I’m Purl. I edit the puzzle page. There’s a new edition every day, and every puzzle you finish earns yarn.'), $('p', '', 'The yarn knits things. One day at a time, it also knits a very big blanket.'), btns(btn('Open today’s paper', '', closeSheet))); }, () => { S.hello = 1; save(); });
})();
