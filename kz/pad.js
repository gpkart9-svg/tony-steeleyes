/* Controller support for Yuki KZ. Works with the KZ Pad phone app and ordinary Xbox-style controllers.
   It sits beside the game and only uses window.G, so ../yuki-kz/ stays exactly as it was. */
(() => {
'use strict';
const $ = s => document.querySelector(s), cl = (v, a, b) => v < a ? a : v > b ? b : v;
const LIN = { linear: 1, smooth: 1.5, fine: 2 }, KEY = 'ykz.padmap';
let maps = {}; try { maps = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(maps)); } catch {} };
const EMPTY = { x: 0, y: 0, gas: 0, brk: 0, a: 0, b: 0, start: 0, cam: 0, zoom: 0, up: 0, dn: 0, U: 0, R: 0, D: 0, L: 0 };

// ---- reading a controller, whatever order the browser puts its buttons in
const armed = {};           // triggers that have been seen at rest, so a browser reporting 0 at first is not half throttle
let known = '';
const btn = (p, i) => { const b = p.buttons[i]; return b ? Math.max(b.value || 0, b.pressed ? 1 : 0) : 0; };
const dead = v => Math.abs(v) < .1 ? 0 : Math.sign(v) * (Math.abs(v) - .1) / .9;
function trig(p, i, b) {
  const k = p.id + i, v = p.axes[i]; if (v <= -.9) armed[k] = 1;
  return armed[k] ? cl((v + 1) / 2, 0, 1) : btn(p, b);
}
function part(p, m) { return !m ? 0 : m.t === 'b' ? btn(p, m.i) : cl(((p.axes[m.i] ?? m.r) - m.r) / (m.p - m.r), 0, 1); }
function read(p) {
  const m = maps[p.id];
  if (m) { const o = {}; for (const k in EMPTY) o[k] = part(p, m[k]); o.x = part(p, m.right) - part(p, m.left); o.U = Math.max(o.U, part(p, m.mu)); o.D = Math.max(o.D, part(p, m.md)); o.L = m.ml ? part(p, m.ml) : -o.x; o.R = m.mr ? part(p, m.mr) : o.x; known = 'set up by you'; return o; }
  if (p.mapping === 'standard') { known = 'standard layout'; return { x: dead(p.axes[0] || 0), y: dead(p.axes[1] || 0), gas: btn(p, 7), brk: btn(p, 6), a: btn(p, 0), b: btn(p, 1), cam: btn(p, 2), zoom: btn(p, 3), dn: btn(p, 4), up: btn(p, 5), start: btn(p, 9), U: btn(p, 12), D: btn(p, 13), L: btn(p, 14), R: btn(p, 15) }; }
  // Linux order, which is what KZ Pad and many Bluetooth pads look like in a car's browser.
  const long = p.axes.length >= 8, h = long ? 6 : 4; known = 'Linux layout';
  if (p.buttons.length >= 13) return { x: p.axes[0] || 0, y: p.axes[1] || 0, gas: long ? trig(p, 4, 9) : btn(p, 9), brk: long ? trig(p, 5, 8) : btn(p, 8), a: btn(p, 0), b: btn(p, 1), cam: btn(p, 3), zoom: btn(p, 4), dn: btn(p, 6), up: btn(p, 7), start: btn(p, 11), U: +(p.axes[h + 1] < -.5), D: +(p.axes[h + 1] > .5), L: +(p.axes[h] < -.5), R: +(p.axes[h] > .5) };
  return { x: p.axes[0] || 0, y: p.axes[1] || 0, gas: long ? trig(p, 5, 7) : btn(p, 7), brk: long ? trig(p, 2, 6) : btn(p, 6), a: btn(p, 0), b: btn(p, 1), cam: btn(p, 2), zoom: btn(p, 3), dn: btn(p, 4), up: btn(p, 5), start: btn(p, 7), U: +(p.axes[h + 1] < -.5), D: +(p.axes[h + 1] > .5), L: +(p.axes[h] < -.5), R: +(p.axes[h] > .5) };
}
// If several controllers show up, follow the one being used.
let cur = null; const prev = {};
function pads() { try { return [...(navigator.getGamepads?.() || [])].filter(p => p && p.connected !== false); } catch { return []; } }
function pick() {
  const l = pads(); if (!l.length) { cur = null; return null; }
  for (const p of l) { const s = p.buttons.map(b => b.pressed ? 1 : 0).join('') + p.axes.map(a => Math.round(a * 4)).join(); if (prev[p.index] !== undefined && prev[p.index] !== s) cur = p.index; prev[p.index] = s; }
  return l.find(p => p.index === cur) || l[0];
}
const nice = id => (id.replace(/\s*\((STANDARD GAMEPAD\s*)?Vendor:.*$/i, '').replace(/\s*\(STANDARD GAMEPAD.*$/i, '').trim() || 'Controller').slice(0, 40);
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let tt; const toast = s => { const t = $('#toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); };

let G, S = { ...EMPTY }, was = { ...EMPTY }, active = false, sx = 0, foc = null, fkey = '', rep = { k: '', t: 0 }, wiz = null, page = null;
const use = v => { if (active !== v) { active = v; document.body.classList.toggle('padon', v); if (!v && G) G.inp.gT = G.inp.bT = 0; } };

// ---- driving
function hook() {
  const I = G.inp, up = I.update.bind(I), st = I.steer.bind(I), dr = I.draw.bind(I); let view = {};
  I.update = (dt, set, tilt) => { if (active && G.mode === 'race') { I.gT = S.gas > .03 ? S.gas : S.a ? 1 : 0; I.bT = S.brk > .03 ? S.brk : 0; sx += (S.x - sx) * Math.min(1, dt * 34); if (Math.abs(sx) < .004) sx = 0; } up(dt, set, tilt); };
  I.steer = set => { if (!active) return st(set); const e = cl(sx, -1, 1); return -Math.sign(e) * Math.pow(Math.abs(e), LIN[set.linearity] || 1); };
  I.draw = (x, set, k) => { if (active) { Object.assign(view, set, { showControls: 'hidden', gears: 'auto', steering: 'buttons' }); const g = I.gas, b = I.brk, a = I.auto; I.gas = I.brk = I.auto = 0; dr(x, view, k); I.gas = g; I.brk = b; I.auto = a; } else dr(x, set, k); };
  const show = G.ui.show.bind(G.ui);
  G.ui.show = el => {
    if (el && el !== page) { page = null; wiz = null; }
    if (el?.classList.contains('title')) { const b = document.createElement('button'); b.textContent = 'Controller'; b.dataset.p = 'ctl'; b.onclick = () => ctl('home'); el.querySelector('.lk')?.append(b); const n = document.createElement('div'); n.className = 'edn'; n.textContent = 'Tesla Browser'; el.append(n); }
    if (el?.classList.contains('mid') && el.querySelector('[data-a="resume"]')) { const b = document.createElement('button'); b.className = 'btn c'; b.textContent = 'Controller'; b.dataset.p = 'ctl'; b.onclick = () => ctl('pause'); el.querySelectorAll('.row')[1]?.append(b); }
    show(el); foc = null; if (el && active) focus(find(el, fkey) || first(el));
  };
  $('#c').addEventListener('pointerdown', () => use(false));
}
function next(k, l) { const s = G.set; s[k] = l[(l.indexOf(s[k]) + 1) % l.length]; G.saveSet(k); }

// ---- menus: the arrows move a yellow box from button to button
const id = e => e.dataset.a || e.dataset.p || (e.dataset.r ? 'r:' + e.dataset.r : (e.parentNode.dataset.k || '') + '=' + (e.dataset.v ?? e.textContent));
const list = r => [...r.querySelectorAll('button,input[type=range]')].filter(e => e.offsetWidth && !e.disabled);
const find = (r, k) => k && list(r).find(e => id(e) === k);
const first = r => r.querySelector('.big,.trk') || r.querySelector('button[style*="--p"]') || r.querySelector('.seg .on') || list(r)[0];
function focus(e) { if (foc === e) return; foc?.classList.remove('foc'); foc = e || null; if (!e) return; fkey = id(e); e.classList.add('foc'); e.scrollIntoView({ block: 'nearest' }); }
function go(dx, dy) {
  const r = G.ui.cur; if (!r) return; if (!foc || !r.contains(foc)) return focus(first(r));
  if (dx && foc.type === 'range') { foc.value = +foc.value + dx * (+foc.step || 1); foc.dispatchEvent(new Event('input')); foc.dispatchEvent(new Event('change')); return; }
  const a = foc.getBoundingClientRect(); let best = null, bs = 1e9;
  for (const e of list(r)) {
    if (e === foc) continue; const b = e.getBoundingClientRect();
    const main = dx ? dx * ((b.left + b.right) - (a.left + a.right)) / 2 : dy * ((b.top + b.bottom) - (a.top + a.bottom)) / 2;
    const edge = dx ? (dx > 0 ? b.left - a.right : a.left - b.right) : (dy > 0 ? b.top - a.bottom : a.top - b.bottom);
    if (main <= 2 || edge < -Math.min(dx ? a.width : a.height, dx ? b.width : b.height) * .5) continue;
    const gap = dx ? Math.max(0, b.top - a.bottom, a.top - b.bottom) : Math.max(0, b.left - a.right, a.left - b.right);
    if (dx && gap > 0) continue;            // left and right stay in the row
    const off = dx ? Math.abs((b.top + b.bottom) - (a.top + a.bottom)) / 2 : Math.abs(b.left - a.left);
    const s = Math.max(0, edge) + gap * 2.5 + off * .22; if (s < bs) { bs = s; best = e; }
  }
  if (best) focus(best);
}

// ---- the Controller page: shows what the car hears, and lets you teach it any layout
const STEPS = [['left', 'Steer all the way left'], ['right', 'Steer all the way right'], ['gas', 'Press the gas all the way'], ['brk', 'Press the brake all the way'], ['up', 'Shift up'], ['dn', 'Shift down'], ['mu', 'Menu up'], ['md', 'Menu down'], ['ml', 'Menu left'], ['mr', 'Menu right'], ['a', 'OK'], ['b', 'Back'], ['start', 'Pause'], ['cam', 'Change view'], ['zoom', 'Change zoom']];
function ctl(from) {
  const p = pick(), el = document.createElement('div'); el.className = 'scr sheet';
  if (wiz) {
    el.innerHTML = `<div class="hd"><h2>Set up buttons</h2><button class="btn" data-p="stop">Cancel</button></div><p>${wiz.n + 1} of ${STEPS.length}. Then let go.</p><h2 class="kz" style="font-size:calc(var(--u)*13)">${STEPS[wiz.n][1]}</h2><button class="btn" style="align-self:flex-start" data-p="skip">Skip this one</button>`;
  } else el.innerHTML = `<div class="hd"><h2>Controller</h2><button class="btn" data-p="back">Done</button></div><div class="body">${p ? `<p><b>${esc(nice(p.id))}</b> is connected. Move the controls and watch the bars.</p>` : `<p><b>The car's browser doesn't see a controller yet.</b> Connect KZ Pad or another controller, then press a button on it. Some browsers only notice after the first press.</p>`}
    ${[['x', 'Steering'], ['gas', 'Gas'], ['brk', 'Brake']].map(([k, n]) => `<div class="meter"><span>${n}</span><i><u data-m="${k}"></u></i></div>`).join('')}<p>Pressed: <b id="prs">nothing</b></p>
    <div class="row">${p ? '<button class="btn" data-p="wiz">Set up buttons</button>' : ''}${p && maps[p.id] ? '<button class="btn" data-p="def">Use the usual layout</button>' : ''}</div>
    <p style="color:var(--dim)">In a race: the gas and brake pedals drive, the shift buttons change gear, View changes the camera, Zoom changes the zoom, and Pause stops the race.</p><p style="color:var(--dim);font-size:calc(var(--u)*3.4)">${p ? esc(p.id) + '. ' + p.buttons.length + ' buttons, ' + p.axes.length + ' axes, ' + known + '.' : ''}</p></div>`;
  page = el; el.dataset.from = from; G.ui.ret = () => { wiz = null; from === 'pause' ? G.ui.go('pause') : G.home(); }; G.ui.fn = () => ctl(from); G.ui.show(el);
  const on = (k, f) => el.querySelector(`[data-p="${k}"]`)?.addEventListener('click', f);
  on('back', () => G.ui.ret()); on('def', () => { delete maps[p.id]; keep(); ctl(from); });
  on('wiz', () => { wiz = { n: 0, m: {}, id: p.id, from, phase: 'rest', t: 0 }; ctl(from); }); on('stop', () => { wiz = null; ctl(from); }); on('skip', () => step(null));
}
function step(m) { if (m) wiz.m[STEPS[wiz.n][0]] = m; if (++wiz.n >= STEPS.length) { const w = wiz; wiz = null; maps[w.id] = w.m; keep(); ctl(w.from); toast('Controller saved'); } else { wiz.phase = 'rest'; wiz.t = 0; ctl(wiz.from); } }
function learn(p, dt) {
  if (p.id !== wiz.id) return; const w = wiz, bs = p.buttons.map((b, i) => btn(p, i)), ax = [...p.axes];
  if (w.phase === 'rest') { const still = bs.every(b => b < .2) && w.ax && ax.every((v, i) => Math.abs(v - w.ax[i]) < .06); w.t = still ? w.t + dt : 0; w.ax = ax; if (w.t > .3) { w.base = ax; w.phase = 'press'; } return; }
  if (w.phase === 'press') {
    let bi = -1, bv = .45; ax.forEach((v, i) => { const d = Math.abs(v - w.base[i]); if (d > bv) { bv = d; bi = i; } });
    // A trigger can move an axis and press a button together. The axis is better, so give it a moment.
    if (bi >= 0) { w.got = { t: 'a', i: bi, r: w.base[bi], p: ax[bi] }; w.phase = 'hold'; w.t = 0; }
    else { const k = bs.findIndex(b => b > .5); if (k >= 0) { w.t += dt; if (w.t > .18) { w.got = { t: 'b', i: k }; w.phase = 'hold'; w.t = 0; } } }
    return;
  }
  if (w.got.t === 'a') { const v = ax[w.got.i]; if (Math.abs(v - w.got.r) > Math.abs(w.got.p - w.got.r)) w.got.p = v; if (Math.abs(v - w.got.r) < .15 && bs.every(b => b < .2)) step(w.got); }
  else if (bs.every(b => b < .2)) step(w.got);
}

// ---- every frame
let last = 0, seen = false;
function frame(t) {
  requestAnimationFrame(frame); const dt = Math.min(.1, (t - last) / 1000); last = t;
  if (!G) { if (!window.READY) return; G = window.G; hook(); if ($('.title')) { G.home(); } const s = $('#boot small'); if (s) s.textContent = 'Only while parked. For a controller, connect it first, then press any button on it.'; $('#boot')?.addEventListener('click', full, { once: true }); }
  const p = pick();
  if (!p) { if (seen) { seen = false; use(false); S = { ...EMPTY }; if (G.mode === 'race' && !G.paused) G.pause(); toast('Controller disconnected'); if (page) ctl(page.dataset.from); } return; }
  if (!seen) { seen = true; toast(nice(p.id) + ' connected'); if (page && !wiz) ctl(page.dataset.from); }
  was = S; S = read(p); const hit = k => S[k] > .5 && !(was[k] > .5);
  if (wiz) { learn(p, dt); return; }
  if (Math.abs(S.x) > .15 || Math.abs(S.y) > .3 || ['gas', 'brk', 'a', 'b', 'start', 'cam', 'zoom', 'up', 'dn', 'U', 'D', 'L', 'R'].some(k => S[k] > .3)) { if (!active) { use(true); if (G.ui.cur && !foc) focus(first(G.ui.cur)); } }
  if (['a', 'b', 'start', 'gas', 'U', 'D', 'L', 'R'].some(hit)) try { G.au.init(); } catch {}
  if (page) { for (const u of page.querySelectorAll('[data-m]')) { const v = S[u.dataset.m]; u.style.cssText = u.dataset.m === 'x' ? `left:${50 + Math.min(0, v) * 50}%;width:${Math.max(1, Math.abs(v) * 50)}%` : `left:0;width:${v * 100}%`; } const q = page.querySelector('#prs'); if (q) q.textContent = [['a', 'OK'], ['b', 'Back'], ['start', 'Pause'], ['cam', 'View'], ['zoom', 'Zoom'], ['up', 'Shift up'], ['dn', 'Shift down'], ['U', 'Up'], ['D', 'Down'], ['L', 'Left'], ['R', 'Right']].filter(([k]) => S[k] > .5).map(k => k[1]).join(', ') || 'nothing'; }
  const boot = $('#boot.go'); if (boot && boot.style.pointerEvents !== 'none') { if (hit('a') || hit('start') || hit('gas')) boot.click(); return; }
  if (G.pitO) { if (hit('a') || hit('b') || hit('start')) G.pitO.dispatchEvent(new Event('pointerdown', { bubbles: true, cancelable: true })); return; }
  if (G.mode === 'race' && !G.paused) {
    if (hit('start')) { G.pause(); return; }
    if (hit('up')) G.inp.fire(1); if (hit('dn')) G.inp.fire(-1);
    if (hit('cam')) { next('camera', ['behind', 'chase', 'helmet', 'far']); G.show.snap = true; }
    if (hit('zoom')) { next('zoom', ['near', 'normal', 'wide', 'max']); G.hud.msg({ near: 'Close', normal: 'Normal', wide: 'Wide', max: 'Widest' }[G.set.zoom] + ' view', '#fff', 1.1); }
    return;
  }
  if (!G.ui.cur) return;
  const dx = S.L > .5 || S.x < -.6 ? -1 : S.R > .5 || S.x > .6 ? 1 : 0, dy = dx ? 0 : S.U > .5 || S.y < -.6 ? -1 : S.D > .5 || S.y > .6 ? 1 : 0, k = dx + ',' + dy;
  if (dx || dy) { if (rep.k !== k) { rep = { k, t: t + 380 }; go(dx, dy); } else if (t > rep.t) { rep.t = t + 120; go(dx, dy); } } else rep.k = '';
  if (hit('a')) { if (foc && G.ui.cur.contains(foc)) foc.click(); else focus(first(G.ui.cur)); }
  else if (hit('b')) G.back(); else if (hit('start') && G.mode === 'race' && G.paused) G.resume();
}
const full = () => { try { if (!document.fullscreenElement) document.documentElement.requestFullscreen?.()?.catch?.(() => {}); } catch {} };
addEventListener('gamepadconnected', () => {});
requestAnimationFrame(frame);
})();
