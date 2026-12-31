// Keeps Three Stories Tall playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'three-stories-tall-1.0.1';
const FILES = ["./","fonts/barlow400.woff2","fonts/barlow600.woff2","fonts/barlow700.woff2","fonts/bungee.woff2","game.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","index.html","manifest.webmanifest","music/bumblebee.js","music/guard.js","music/kaiju.js","music/lose.js","music/mountain.js","music/night.js","music/robot.js","music/sfx.js","music/tell.js","music/title.js","music/valkyries.js","music/win.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('three-stories-tall-') && /^[0-9.]+$/.test(k.slice(19)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
