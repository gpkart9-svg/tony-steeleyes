// Keeps Dodo et Grenouille playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'dodo-et-grenouille-1.0';
const FILES = ["./", "app.js", "font/OFL.txt", "font/grandstander-latin-600-normal.woff2", "font/grandstander-latin-800-normal.woff2", "frog/card1.webp", "frog/card2.webp", "frog/card3.webp", "frog/card4.webp", "frog/card5.webp", "frog/cheer1.webp", "frog/cheer2.webp", "frog/cheer3.webp", "frog/cheer4.webp", "frog/cheer5.webp", "frog/cheer6.webp", "frog/down1.webp", "frog/down2.webp", "frog/down3.webp", "frog/flop1.webp", "frog/flop2.webp", "frog/flop3.webp", "frog/flop4.webp", "frog/flop5.webp", "frog/flop6.webp", "frog/kickL1.webp", "frog/kickL2.webp", "frog/kickR1.webp", "frog/kickR2.webp", "frog/look0.webp", "frog/look1.webp", "frog/look2.webp", "frog/look3.webp", "frog/look4.webp", "frog/look5.webp", "frog/look6.webp", "frog/look7.webp", "frog/look8.webp", "frog/wave1.webp", "frog/wave2.webp", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('dodo-et-grenouille-') && /^[0-9.]+$/.test(k.slice(19)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
