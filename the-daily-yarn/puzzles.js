/* The seven puzzles on screen. Each mount() draws one puzzle and answers keys. */
(function (root) {
  'use strict';
  const Y = root.Yarn, S = () => root.Sound;
  const $ = (tag, cls, txt, fn) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (fn) e.addEventListener('click', fn); return e; };
  const shake = e => { if (!e) return; e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); };
  const byHelp = n => n === 0 ? 3 : n <= 3 ? 2 : 1;
  const helps = n => n === 0 ? 'No hints at all' : n === 1 ? 'One hint' : n + ' hints';
  const P = {};

  /* ---------- Haystack ---------- */
  P.hay = {
    name: 'Haystack', blurb: 'Find the hidden word by the alphabet', color: '#b47c08',
    how: ['A five-letter word is hidden in the haystack. You have seven guesses.', 'After each guess, every letter tells you which way to go. An arrow pointing left means the hidden letter comes earlier in the alphabet. An arrow pointing right means later. Green means that letter is right.', 'The line above the boxes keeps track of what is still possible in each spot.', 'Four guesses or fewer earns three balls of yarn.'],
    mount(c) {
      const st = c.st; st.g = st.g || []; st.cur = st.cur || ''; const W = c.p.word, N = c.p.tries;
      const range = () => [0, 1, 2, 3, 4].map(i => { let a = 0, b = 25; st.g.forEach(g => { const v = g.charCodeAt(i) - 97, k = Y.compare(g, W)[i]; if (k === 0) a = b = v; else if (k < 0) b = Math.min(b, v - 1); else a = Math.max(a, v + 1); }); return [a, b]; });
      const L = v => String.fromCharCode(65 + v);
      function draw(pop) {
        c.field.textContent = ''; const box = $('div', 'hay'), s = Math.min(62, Math.floor((c.field.clientWidth - 48) / 5), Math.floor((c.field.clientHeight - 100) / (N + .1)) - 6); box.style.setProperty('--s', Math.max(34, s) + 'px');
        const say = $('p', 'say', c.done ? '' : st.g.length ? '' : c.field.clientHeight < 400 ? '' : 'Start with any five-letter word'); if (say.textContent) c.field.append(say);
        const rr = $('div'); range().forEach(r => rr.append($('span', 'rng', r[0] === r[1] ? L(r[0]) : L(r[0]) + '–' + L(r[1])))); box.append(rr);
        for (let y = 0; y < N; y++) {
          const d = $('div'), g = st.g[y], f = g && Y.compare(g, W);
          for (let i = 0; i < 5; i++) { const now = !g && y === st.g.length && !c.done, t = $('span', g ? (f[i] === 0 ? 'hit' : f[i] < 0 ? 'lo' : 'hi') : now ? 'cur' : 'dim', g ? g[i].toUpperCase() : now ? (st.cur[i] || '').toUpperCase() : ''); if (g) t.setAttribute('aria-label', g[i] + (f[i] === 0 ? ', right' : f[i] < 0 ? ', earlier' : ', later')); if (pop && y === st.g.length - 1) { t.classList.add('pop'); t.style.animationDelay = i * 50 + 'ms'; } d.append(t); }
          box.append(d);
        }
        c.field.append(box);
        if (!c.done) { const k = $('p', 'key3'); k.append($('span', '', '◀ earlier in the alphabet'), $('span', '', 'later ▶')); c.field.append(k); } else if (!st.g.includes(W)) c.field.append($('p', 'say', 'It was ' + W.toUpperCase() + '.'));
      }
      draw(); c.kb({ enter: 'Guess' });
      return { draw, key(k) {
        if (c.done) return;
        if (k === 'BACK') { st.cur = st.cur.slice(0, -1); S().back(); draw(); } else if (k === 'ENTER') {
          const g = st.cur; if (g.length < 5) return c.no('Five letters, please', c.field.querySelector('.cur') && c.field.querySelector('.cur').parentNode);
          if (!Y.valid.has(g)) return c.no('Not in our dictionary', c.field.querySelector('.cur').parentNode); if (st.g.includes(g)) return c.no('You tried that one already');
          st.g.push(g); st.cur = ''; const n = st.g.length;
          if (g === W) { c.done = true; draw(1); c.finish(n <= 4 ? 3 : n <= 6 ? 2 : 1, n + (n === 1 ? ' guess' : ' guesses')); } else if (n >= N) { c.done = true; draw(1); c.finish(0, 'The word was ' + W.toUpperCase()); } else { S().knit(); draw(1); c.save(); }
        } else if (/^[A-Z]$/.test(k) && st.cur.length < 5) { st.cur += k.toLowerCase(); S().key(); draw(); }
        c.save();
      } };
    } };

  /* ---------- Patchwork ---------- */
  P.patch = {
    name: 'Patchwork', blurb: 'A small crossword', color: '#2b3f86',
    how: ['A crossword, cut to size. Tap a square to write in it, and tap it again to switch between across and down.', 'The arrows beside the clue take you to the next one. “All clues” shows the whole list.', 'Finish with no hints for three balls of yarn. Checking for mistakes or revealing a letter counts as a hint. Three hints or fewer still earns two.'],
    mount(c) {
      const st = c.st, p = c.p; st.l = st.l || {}; st.f = st.f || {}; st.help = st.help || 0; let bad = {}, w = p.words[0], at = 0;
      const cells = q => q.w.split('').map((_, i) => (q.x + (q.dn ? 0 : i)) + ',' + (q.y + (q.dn ? i : 0)));
      const all = Object.keys(p.cells), full = q => cells(q).every(k => st.l[k]);
      const first = () => { const q = p.words.find(q => !full(q)) || p.words[0]; w = q; at = Math.max(0, cells(q).findIndex(k => !st.l[k])); }; first();
      const dirName = q => q.no + ' ' + (q.dn ? 'down' : 'across');
      const icon = d => { const b = $('button', '', null, () => { step(d); }); b.innerHTML = root.Icon(d < 0 ? 'left' : 'right'); b.setAttribute('aria-label', d < 0 ? 'Previous clue' : 'Next clue'); return b; };
      function step(d) { const i = p.words.indexOf(w); let j = i; for (let k = 0; k < p.words.length; k++) { j = (j + d + p.words.length) % p.words.length; if (!full(p.words[j]) || c.done) break; } w = p.words[j]; at = Math.max(0, cells(w).findIndex(k => !st.l[k])); S().page(); draw(); }
      function list(fn) { const l = $('div', 'clues'); [0, 1].forEach(dn => { l.append($('h3', '', dn ? 'Down' : 'Across')); p.words.filter(q => +q.dn === dn).forEach(q => { const b = $('button', full(q) ? 'done' : '', null, () => { w = q; at = Math.max(0, cells(q).findIndex(k => !st.l[k])); draw(); if (fn) fn(); }); b.append($('b', '', q.no), document.createTextNode(q.clue + ' (' + q.w.length + ')')); l.append(b); }); }); return l; }
      function draw() {
        const wide = c.field.clientWidth >= 800; c.field.textContent = '';
        const bar = $('div', 'clue'), t = $('button', 't', null, () => { flip(); }); t.append($('b', '', dirName(w) + '  '), document.createTextNode(w.clue + ' (' + w.w.length + ')')); bar.append(icon(-1), t, icon(1));
        const room = c.field.clientHeight - 56 - 24, s = Math.floor(Math.min(56, ((wide ? c.field.clientWidth * .5 : c.field.clientWidth) - 26) / p.w, room / p.h)), box = $('div', 'pw'); box.style.cssText = `--s:${s}px;width:${p.w * s + 2}px;height:${p.h * s + 2}px`;
        const mine = cells(w);
        all.forEach(k => { const [x, y] = k.split(',').map(Number), i = mine.indexOf(k), b = $('button', (i >= 0 ? (i === at && !c.done ? 'at ' : 'in ') : '') + (bad[k] ? 'bad ' : '') + (st.f[k] ? 'set' : ''), (st.l[k] || '').toUpperCase(), () => tap(k)); b.style.cssText = `left:${x * s}px;top:${y * s}px;width:${s + 1.5}px;height:${s + 1.5}px`; if (p.no[k]) b.append($('i', '', p.no[k])); b.setAttribute('aria-label', 'Row ' + (y + 1) + ', column ' + (x + 1) + (st.l[k] ? ', ' + st.l[k] : ', empty')); box.append(b); });
        if (wide) { const sd = $('div', 'side'); sd.append(box, list()); c.field.append(sd, bar); } else c.field.append(box, bar);
      }
      function flip() { const k = cells(w)[at], o = p.words.find(q => q !== w && cells(q).includes(k)); if (o) { w = o; at = cells(o).indexOf(k); S().page(); draw(); } else step(1); }
      function tap(k) { const m = cells(w), i = m.indexOf(k); if (i === at) { const o = p.words.find(q => q !== w && cells(q).includes(k)); if (o) { w = o; at = cells(o).indexOf(k); } } else if (i >= 0) at = i; else { const q = p.words.filter(q => cells(q).includes(k)); w = q.find(q => q.dn === w.dn) || q[0]; at = cells(w).indexOf(k); } S().key(); draw(); }
      function look() { if (all.every(k => st.l[k])) { if (all.every(k => st.l[k] === p.cells[k])) { c.done = true; draw(); c.tools([['All clues', 'alt', clues]]); c.finish(byHelp(st.help), helps(st.help)); } else c.toast('All filled in, but something is off'); } }
      function clues() { c.sheet(s => { s.append($('h2', '', 'Clues'), list(c.close)); }); }
      const check = () => { bad = {}; let n = 0; all.forEach(k => { if (st.l[k] && st.l[k] !== p.cells[k]) { bad[k] = 1; n++; } }); st.help++; c.toast(n ? n + (n === 1 ? ' letter is' : ' letters are') + ' wrong' : 'So far, so good'); c.save(); draw(); };
      const reveal = () => { const m = cells(w); let k = m[at]; if (st.l[k] === p.cells[k]) k = m.find(q => st.l[q] !== p.cells[q]); if (!k) return c.toast('This one is already right'); st.l[k] = p.cells[k]; st.f[k] = 1; delete bad[k]; st.help++; at = Math.max(0, m.findIndex(q => !st.l[q])); S().good(); c.save(); draw(); look(); };
      draw(); c.kb({}); c.tools(c.done ? [['All clues', 'alt', clues]] : [['All clues', '', clues], ['Check', '', check], ['Reveal a letter', '', reveal]]);
      return { draw, key(k) {
        if (k === 'TAB' || k === 'ENTER') return step(1); const m = cells(w);
        const dx = { LEFT: [-1, 0], RIGHT: [1, 0], UP: [0, -1], DOWN: [0, 1] }[k]; if (dx) { const [x, y] = m[at].split(',').map(Number), q = (x + dx[0]) + ',' + (y + dx[1]); if (p.cells[q]) { const want = dx[0] ? 0 : 1, o = p.words.find(z => +z.dn === want && cells(z).includes(q)) || p.words.find(z => cells(z).includes(q)); w = o; at = cells(o).indexOf(q); draw(); } return; }
        if (c.done) return;
        if (k === 'BACK') { if (st.l[m[at]] && !st.f[m[at]]) delete st.l[m[at]]; else if (at) { at--; if (!st.f[m[at]]) delete st.l[m[at]]; } delete bad[m[at]]; S().back(); draw(); c.save(); return; }
        if (/^[A-Z]$/.test(k)) { if (!st.f[m[at]]) st.l[m[at]] = k.toLowerCase(); delete bad[m[at]]; S().key(); const was = at; let n = m.findIndex((q, i) => i > at && !st.l[q]); if (n < 0) n = at < m.length - 1 && !full(w) ? m.findIndex(q => !st.l[q]) : -1; if (n >= 0) at = n; else if (full(w) && !p.words.every(full)) { S().link(); step(1); } else at = Math.min(m.length - 1, was + 1); c.save(); draw(); look(); }
      } };
    } };

  /* ---------- Ball of Yarn ---------- */
  P.ball = {
    name: 'Ball of Yarn', blurb: 'Nine letters, a pile of words', color: '#c02f50',
    how: ['Make words of four letters or more. Every word has to use the letter in the middle, and each letter only as often as it appears.', 'Longer words are worth more. Fill the bar to the first, second and third ball of yarn.', 'All nine letters make at least one word. Find it and Purl adds a ball of golden yarn.', 'The marks count everyday words only. Rare words are a bonus and show in brown.'],
    mount(c) {
      const st = c.st, p = c.p; st.f = st.f || []; let cur = [], ring = (st.ring || p.ring).split(''), msg = ''; const known = new Set(p.known), ok = new Set(p.words);
      const pts = () => st.f.reduce((s, w) => s + Y.worth(w), 0), level = () => p.goals.filter(g => pts() >= g).length; let wheel, word, bar, found, seats;
      const ch = i => i < 0 ? p.center : ring[i];
      function build() {
        c.field.textContent = ''; const H = c.field.clientHeight, wide = c.field.clientWidth >= 800, W = Math.max(190, Math.min(330, c.field.clientWidth - 40, H - (wide ? 150 : 210)));
        word = $('div', 'word'); bar = $('div', 'bar'); const fill = $('b'); bar.append(fill); p.goals.forEach((g, i) => { const m = $('i'); m.style.left = Math.min(100, g / (p.goals[2] * 1.0) * 100) + '%'; m.dataset.g = g; bar.append(m); });
        wheel = $('div', 'wheel'); wheel.style.setProperty('--w', W + 'px'); const mid = $('button', 'mid', p.center.toUpperCase(), () => tap(-1)); mid.style.cssText = 'left:35.5%;top:35.5%'; wheel.append(mid); seats = ring.map((l, i) => { const b = $('button', '', l.toUpperCase(), () => tap(i)); wheel.append(b); return b; });
        found = $('div', 'found'); if (wide) { const s = $('div', 'side'), r = $('div'); r.style.cssText = 'flex:1;max-width:440px;align-self:stretch;overflow:auto;padding:16px 14px 0'; r.append(bar, found); const l = $('div'); l.append(word, wheel); s.append(l, r); c.field.append(s); } else { const pad = $('div'); pad.style.cssText = 'width:100%;padding:0 14px;display:flex;justify-content:center;flex:none'; pad.append(bar); c.field.append(pad, word, wheel, found); }
        place(); draw();
      }
      function place() { seats.forEach((b, i) => { const a = i / 8 * 6.283 - 1.571; b.style.left = 35.5 + Math.cos(a) * 35 + '%'; b.style.top = 35.5 + Math.sin(a) * 35 + '%'; b.textContent = ring[i].toUpperCase(); }); }
      function draw() {
        word.textContent = ''; if (cur.length) cur.forEach(i => word.append(i < 0 ? $('em', '', p.center.toUpperCase()) : document.createTextNode(ch(i).toUpperCase()))); [...wheel.children].forEach((b, i) => { b.style.opacity = cur.includes(i - 1) ? .38 : 1; });
        bar.firstChild.style.width = Math.min(100, pts() / p.goals[2] * 100) + '%'; [...bar.querySelectorAll('i')].forEach(m => { m.innerHTML = root.Icon.yarn(pts() >= +m.dataset.g ? '#c02f50' : null); });
        found.textContent = ''; const nine = st.f.filter(w => w.length === 9).length;
        found.append($('div', 'say', st.f.length ? st.f.length + (st.f.length === 1 ? ' word' : ' words') + ', ' + pts() + ' points' + (nine ? ', and the nine-letter word' : '') : 'The first ball is at ' + p.goals[0] + ' points')); found.lastChild.style.width = '100%';
        st.f.slice().reverse().forEach(w => found.append($('span', w.length === 9 ? 'nine' : known.has(w) ? '' : 'rare', w))); if (st.end) { const m = p.known.filter(w => !st.f.includes(w)); if (m.length) { const h = $('div', 'say', 'Everyday words you missed'); h.style.width = '100%'; found.append(h); m.forEach(w => found.append($('span', 'miss', w))); } }
      }
      function tap(i) { if (st.end) return; if (cur.includes(i)) { if (cur[cur.length - 1] === i) cur.pop(); S().back(); } else { cur.push(i); S().pick(cur.length); } draw(); }
      function enter() {
        if (st.end) return; const w = cur.map(ch).join(''); const miss = m => { c.no(m, word); cur = []; draw(); };
        if (!w) return; if (w.length < 4) return miss('Four letters or more'); if (!cur.includes(-1) && !w.includes(p.center)) return miss('It needs the ' + p.center.toUpperCase() + ' in the middle'); if (st.f.includes(w)) return miss('Already found'); if (!ok.has(w)) return miss('Not in our dictionary');
        const a = level(); st.f.push(w); cur = []; c.word(w); const b = level(); draw(); shakeless(found);
        if (w.length === 9) { S().big(); c.toast('All nine letters! Golden yarn for you'); c.gold(); } else if (b > a && b < 3) { S().ball(b); c.toast(b === 1 ? 'That’s your first ball of yarn' : 'Second ball of yarn'); } else S().good();
        if (b > a) { if (b === 3) c.finish(3, st.f.length + ' words'); else c.partial(b, st.f.length + ' words'); } c.save(); tools();
      }
      const shakeless = e => { const s = e.querySelector('span'); if (s) s.classList.add('pop'); };
      const mix = () => { ring = Y.dice(Date.now() >>> 0).shuffle(ring); cur = []; st.ring = ring.join(''); S().page(); place(); draw(); c.save(); };
      const end = () => c.ask('Stop here?', 'You’ll see the everyday words you missed, and this ball is finished.', 'Show me', () => { st.end = 1; c.done = true; cur = []; draw(); tools(); c.finish(level(), st.f.length + ' words'); });
      function tools() { c.tools(st.end ? [] : [['Delete', '', () => { cur.pop(); S().back(); draw(); }], ['Shuffle', '', mix], ...(st.f.length > 2 ? [['I’m done', '', end]] : []), ['Enter', 'go', enter]]); }
      c.kb(null); tools(); build();
      return { draw: build, key(k) { if (st.end) return; if (k === 'ENTER') enter(); else if (k === 'BACK') { cur.pop(); draw(); } else if (/^[A-Z]$/.test(k)) { const l = k.toLowerCase(); let i = -2; if (p.center === l && !cur.includes(-1)) i = -1; else { const j = ring.findIndex((x, n) => x === l && !cur.includes(n)); if (j >= 0) i = j; } if (i === -2) shake(word); else tap(i); } } };
    } };

  /* ---------- Tangle ---------- */
  P.tangle = {
    name: 'Tangle', blurb: 'Pull the mixed-up words apart', color: '#25795a',
    how: ['Several words on one theme have been shuffled together. Their letters are still in the right order, but the words run through each other.', 'Tap letters from left to right to spell a word. When you have one, it comes loose by itself.', 'Tap a chosen letter again to let go of it. On Saturdays the theme is a secret until you ask.', 'No hints earns three balls of yarn, and three or fewer earns two.'],
    mount(c) {
      const st = c.st, p = c.p; st.got = st.got || []; st.help = st.help || 0; let sel = [], tip = []; const gone = i => st.got.includes(p.own[i]);
      function draw() {
        c.field.textContent = ''; const theme = $('p', 'say'); theme.style.cssText = 'font:400 22px/1.2 var(--head);color:var(--ink);margin:4px 0 2px'; theme.textContent = p.blind && !st.th && !c.done ? 'Secret theme' : p.theme; c.field.append(theme);
        const g = $('div', 'got'); p.words.forEach((w, i) => { const f = st.got.includes(i); g.append($('span', f ? '' : 'un', f ? w : p.lv < 2 || st.len ? '·'.repeat(w.length) : '? ? ?')); }); 
        const n = p.letters.length, W = Math.min(470, c.field.clientWidth - 10), H = c.field.clientHeight - (p.words.length > 4 ? 196 : 164); let s = 62; for (; s > 36; s--) { const per = Math.floor((W + 7) / (s + 7)); if (Math.ceil(n / per) * (s + 7) <= H) break; }
        const box = $('div', 'tang'); box.style.setProperty('--s', s + 'px'); [...p.letters].forEach((l, i) => { const b = $('button', gone(i) ? 'gone' : sel.includes(i) ? 'sel' : tip.includes(i) ? 'tip' : '', l.toUpperCase(), () => tap(i)); box.append(b); }); c.field.append(box);
        const w = $('div', 'word', sel.map(i => p.letters[i]).join('').toUpperCase()); if (!sel.length) w.style.setProperty('--x', 1); c.field.append(w, g);
      }
      function tap(i) { if (c.done || gone(i)) return; const k = sel.indexOf(i); if (k >= 0) { sel = sel.slice(0, k); S().back(); return draw(); } if (sel.length && i < sel[sel.length - 1]) { c.no('Keep going from left to right'); return; } sel.push(i); S().pick(sel.length); look(); }
      function look() {
        const w = sel.map(i => p.letters[i]).join(''), k = p.words.findIndex((x, i) => x === w && !st.got.includes(i));
        if (k >= 0) { st.got.push(k); sel = []; tip = []; c.word(w); if (st.got.length === p.words.length - 1) st.got.push(p.words.findIndex((_, i) => !st.got.includes(i))); c.save(); S().link(); if (st.got.length === p.words.length) { c.done = true; c.tools([]); draw(); c.finish(byHelp(st.help), helps(st.help)); return; } } draw();
      }
      const hint = () => { if (p.blind && !st.th) { st.th = 1; st.help++; c.toast('The theme is: ' + p.theme); c.save(); return draw(); } const k = p.words.findIndex((_, i) => !st.got.includes(i)), idx = [...p.letters].map((_, i) => i).filter(i => p.own[i] === k), n = Math.min(idx.length, (tip.length && p.own[tip[0]] === k ? tip.length : 0) + 2); tip = idx.slice(0, n); sel = []; st.help++; S().good(); c.save(); draw(); };
      const lens = () => { st.len = 1; st.help++; c.save(); tools(); draw(); };
      function tools() { c.tools(c.done ? [] : [['Clear', '', () => { sel = []; S().back(); draw(); }], ...(p.lv > 1 && !st.len ? [['Word lengths', '', lens]] : []), ['Hint', '', hint]]); }
      c.kb(null); tools(); draw();
      return { draw, key(k) { if (c.done) return; if (k === 'BACK') { sel.pop(); draw(); } else if (/^[A-Z]$/.test(k)) { const l = k.toLowerCase(), a = sel.length ? sel[sel.length - 1] : -1, i = [...p.letters].findIndex((x, n) => n > a && x === l && !gone(n)); if (i < 0) c.no('No ' + k + ' further along'); else tap(i); } } };
    } };

  /* ---------- Chain Stitch ---------- */
  P.chain = {
    name: 'Chain Stitch', blurb: 'Every word links to the next', color: '#7a49a6',
    how: ['Seven words in a chain. Each one joins the next to make a new word or a common phrase, the way SNOW links to BALL, and BALL links to GAME.', 'Work down from the top, or up from the bottom when the last word is showing. Tap a row to choose it.', 'A wrong guess costs a miss, but it also shows you the next letter.', 'Two misses or fewer earns three balls of yarn. Five or fewer earns two.'],
    mount(c) {
      const st = c.st, p = c.p, N = 7; st.ok = st.ok || p.words.map((_, i) => i === 0 || (i === N - 1 && p.ends)); st.n = st.n || p.words.map(() => p.first ? 1 : 0); st.miss = st.miss || 0; let cur = '', at = -1;
      const open = i => i >= 0 && i < N && !st.ok[i] && (st.ok[i - 1] || st.ok[i + 1]); const pick = () => { if (!open(at)) at = st.ok.findIndex((_, i) => open(i)); cur = ''; }; pick();
      const rest = i => p.words[i].length - st.n[i];
      function draw() {
        c.field.textContent = ''; c.field.append($('p', 'say', c.done ? 'All linked up' : st.miss ? st.miss + (st.miss === 1 ? ' miss' : ' misses') : p.words[0].toUpperCase() + ' links to what?')); const big = Math.max(...p.words.map(w => w.length)), s = Math.min(46, Math.floor((c.field.clientWidth - 20) / big) - 5, Math.floor((c.field.clientHeight - 50) / N) - 12), box = $('div', 'chn'); box.style.setProperty('--s', s + 'px');
        p.words.forEach((w, i) => { const r = $('button', st.ok[i] ? 'ok' : i === at ? 'on' : open(i) ? '' : 'far', null, () => { if (open(i)) { at = i; cur = ''; S().key(); draw(); } }); [...w].forEach((l, k) => { const g = k < st.n[i], t = st.ok[i] || g ? l : i === at ? cur[k - st.n[i]] || '' : ''; r.append($('span', (g && !st.ok[i] ? 'g' : '') + (i === at && k === st.n[i] + cur.length ? ' now' : ''), t.toUpperCase())); }); r.setAttribute('aria-label', st.ok[i] ? w : w.length + ' letters'); box.append(r); }); c.field.append(box);
      }
      function solved(i) { st.ok[i] = true; at = st.ok[i - 1] ? i + 1 : i - 1; pick(); }
      draw(); c.kb({ enter: 'Link' });
      return { draw, key(k) {
        if (c.done) return; const row = () => c.field.querySelector('.on');
        if (k === 'BACK') { cur = cur.slice(0, -1); S().back(); return draw(); } if (k === 'UP' || k === 'DOWN') { const o = st.ok.map((_, i) => i).filter(open); if (o.length > 1) { at = o[(o.indexOf(at) + 1) % o.length]; cur = ''; draw(); } return; }
        if (k === 'ENTER') {
          if (cur.length < rest(at)) return c.no('Fill in every box', row()); const w = p.words[at], g = w.slice(0, st.n[at]) + cur;
          if (g === w) { S().link(); c.word(w); solved(at); } else if ((!st.ok[at - 1] || Y.linked(p.words[at - 1], g)) && (!st.ok[at + 1] || Y.linked(g, p.words[at + 1])) && (st.ok[at - 1] || st.ok[at + 1])) { cur = ''; draw(); return c.no('That does link, but it isn’t this one. No miss', row()); } else { st.miss++; st.n[at]++; cur = ''; if (st.n[at] >= w.length) { solved(at); c.no('It was ' + w.toUpperCase()); } else { draw(); c.no('Not that one. Here’s a letter', row()); } }
          if (st.ok.every(Boolean)) { c.done = true; draw(); c.finish(st.miss <= 2 ? 3 : st.miss <= 5 ? 2 : 1, st.miss ? st.miss + (st.miss === 1 ? ' miss' : ' misses') : 'Not a single miss'); } c.save(); return draw();
        }
        if (/^[A-Z]$/.test(k) && cur.length < rest(at)) { cur += k.toLowerCase(); S().key(); draw(); }
      } };
    } };

  /* ---------- Slip Stitch ---------- */
  P.slip = {
    name: 'Slip Stitch', blurb: 'Change one letter at a time', color: '#c4541b',
    how: ['Turn the top word into the bottom word. Change one letter at a time, and make a real word at every step.', 'Tap the letter you want to change, then type the new one.', 'Reach the end in par or better, with no hints, for three balls of yarn. There is no limit on steps, and undo is free.'],
    mount(c) {
      const st = c.st, p = c.p; st.path = st.path || [p.from]; st.help = st.help || 0; let col = 0; const now = () => st.path[st.path.length - 1];
      function draw() {
        c.field.textContent = ''; const steps = st.path.length - 1; c.field.append($('p', 'say', 'Par is ' + p.par + '. ' + (steps ? steps + (steps === 1 ? ' step so far' : ' steps so far') : 'Tap a letter, then type a new one'))); const show = st.path.slice(-Math.max(2, Math.floor((c.field.clientHeight - 170) / 52))), rows = show.length + 1.6, s = Math.min(56, Math.floor((c.field.clientHeight - 74) / rows) - 7), box = $('div', 'slp'); box.style.setProperty('--s', s + 'px');
        const row = (w, cls, prev, live) => { const d = $('div', cls); [...w].forEach((l, i) => { const b = live ? $('button', (i === col ? 'at' : l === p.to[i] ? 'same' : ''), l.toUpperCase(), () => { col = i; S().key(); draw(); }) : $('span', prev && prev[i] !== l ? 'ch' : '', l.toUpperCase()); d.append(b); }); return d; };
        const cut = st.path.length - show.length; if (cut) box.append($('div', 'gap', cut + ' more above')); show.forEach((w, i) => { const last = i === show.length - 1; box.append(row(w, w === p.from && !cut && !i && !last ? 'end' : '', st.path[cut + i - 1], last && !c.done)); }); if (!c.done) box.append($('div', 'gap', 'to'), row(p.to, 'end')); c.field.append(box);
      }
      function go(w) { st.path.push(w); S().knit(); if (w === p.to) { c.done = true; c.tools([]); draw(); const n = st.path.length - 1; c.finish(n <= p.par && !st.help ? 3 : n <= p.par + 2 && st.help < 2 ? 2 : 1, n + ' steps, par ' + p.par); } else { draw(); } c.save(); }
      const undo = () => { if (st.path.length > 1) { st.path.pop(); S().back(); c.save(); draw(); } }, hint = () => { const w = Y.stepToward(now(), p.to); if (!w) { undo(); return c.toast('That was a dead end, so Purl took a step back'); } st.help++; col = [...w].findIndex((l, i) => l !== now()[i]); go(w); };
      draw(); c.kb({}); c.tools(c.done ? [] : [['Undo', '', undo], ['Hint', '', hint]]);
      return { draw, key(k) { if (c.done) return; if (k === 'BACK') return undo(); if (k === 'LEFT' || k === 'RIGHT') { col = (col + (k === 'LEFT' ? 3 : 1)) % 4; return draw(); } if (/^[A-Z]$/.test(k)) { const w = now().slice(0, col) + k.toLowerCase() + now().slice(col + 1); if (w === now()) return; if (!Y.valid.has(w)) return c.no(w.toUpperCase() + ' isn’t in our dictionary', c.field.querySelector('.slp button').parentNode); if (st.path.includes(w)) return c.no('You’ve been there already'); go(w); } } };
    } };

  /* ---------- Unravel ---------- */
  P.unravel = {
    name: 'Unravel', blurb: 'A saying in secret code', color: '#1f7598',
    how: ['An old saying is written in code. Every letter has been swapped for another one, the same way all the way through.', 'Tap a blank and type your guess. It fills in everywhere that code letter appears.', 'Short words are the way in. A word of one letter is nearly always A or I. Some of the sayings are Purl’s own, so expect sea life.', 'No hints earns three balls of yarn, and three or fewer earns two.'],
    mount(c) {
      const st = c.st, p = c.p; st.m = st.m || {}; st.fix = st.fix || p.free.slice(); st.help = st.help || 0; const key = {}; [...p.code].forEach((x, i) => { if (/[A-Z]/.test(x)) key[x] = p.text[i]; }); st.fix.forEach(x => { st.m[x] = key[x]; });
      const seq = [...p.code].map((x, i) => i).filter(i => /[A-Z]/.test(p.code[i])); let at = seq.find(i => !st.m[p.code[i]]), bad = {}; if (at == null) at = seq[0];
      const next = d => { const i = seq.indexOf(at); for (let k = 1; k <= seq.length; k++) { const j = seq[(i + d * k + seq.length * 2) % seq.length]; if (!st.m[p.code[j]]) { at = j; return; } } };
      function draw() {
        c.field.textContent = ''; const L = p.text.length, W = c.field.clientWidth, H = c.field.clientHeight - 40; let s = 31; const words = p.code.split(' '), max = Math.max(...words.map(w => w.length)); for (; s > 17; s--) { if (max * (s + 2) > W - 8) continue; let x = 0, r = 1; words.forEach(w => { const z = w.length * (s + 2) + 16; if (x + z > Math.min(600, W) + 14) { r++; x = 0; } x += z; }); if (r * (s * 1.25 + 38) <= H) break; }
        const box = $('div', 'unr'); box.style.setProperty('--s', s + 'px'); const used = {}; Object.keys(st.m).forEach(k => { (used[st.m[k]] = used[st.m[k]] || []).push(k); }); let i = 0;
        words.forEach(w => { const d = $('div'); [...w].forEach(x => { const n = i++; if (!/[A-Z]/.test(x)) { d.append($('s', '', x)); return; } const v = st.m[x] || '', b = $('button', (n === at && !c.done ? 'at ' : x === p.code[at] && !c.done ? 'in ' : '') + (st.fix.includes(x) ? 'fix ' : '') + (v && used[v].length > 1 ? 'dup ' : '') + (bad[x] ? 'bad' : ''), null, () => { at = n; S().key(); draw(); }); b.append($('b', '', v), $('i', '', x)); b.setAttribute('aria-label', 'Code ' + x + (v ? ', ' + v : ', blank')); d.append(b); }); i++; box.append(d); });
        c.field.append(box); if (c.done && p.own) c.field.append($('p', 'say', 'One of Purl’s own'));
        const on = new Set(Object.values(st.m)); c.dim(on);
      }
      function look() { if (seq.every(i => st.m[p.code[i]])) { if (seq.every(i => st.m[p.code[i]] === p.text[i])) { c.done = true; c.tools([]); draw(); c.finish(byHelp(st.help), helps(st.help)); } else c.toast('All filled in, but something is off'); } }
      const check = () => { bad = {}; let n = 0; Object.keys(st.m).forEach(k => { if (st.m[k] !== key[k]) { bad[k] = 1; n++; } }); st.help++; c.toast(n ? n + (n === 1 ? ' letter is' : ' letters are') + ' wrong' : 'So far, so good'); c.save(); draw(); };
      const reveal = () => { let x = p.code[at]; if (st.m[x] === key[x]) { const j = seq.find(i => st.m[p.code[i]] !== p.text[i]); if (j == null) return; x = p.code[j]; at = j; } Object.keys(st.m).forEach(k => { if (st.m[k] === key[x] && k !== x) delete st.m[k]; }); st.m[x] = key[x]; st.fix.push(x); delete bad[x]; st.help++; S().good(); next(1); c.save(); draw(); look(); };
      c.kb({}); c.tools(c.done ? [] : [['Check', '', check], ['Reveal a letter', '', reveal]]); draw();
      return { draw, key(k) { if (c.done) return; const x = p.code[at]; if (k === 'LEFT' || k === 'RIGHT') { at = seq[(seq.indexOf(at) + (k === 'LEFT' ? -1 : 1) + seq.length) % seq.length]; return draw(); } if (k === 'TAB' || k === 'ENTER') { next(1); return draw(); } if (k === 'BACK') { if (!st.fix.includes(x)) delete st.m[x]; delete bad[x]; S().back(); c.save(); return draw(); } if (/^[A-Z]$/.test(k)) { if (st.fix.includes(x)) { next(1); return draw(); } st.m[x] = k; delete bad[x]; S().key(); next(1); c.save(); draw(); look(); } } };
    } };

  root.Puzzles = P; root.$el = $; root.shake = shake;
})(window);
