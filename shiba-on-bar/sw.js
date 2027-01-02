// Keeps Shiba on Bar playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'shiba-on-bar-1.0';
const FILES = ["./", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "js/audio.js", "js/bar.js", "js/core.js", "js/data.js", "js/game.js", "js/rules.js", "js/shiba.js", "lib/fonts.css", "lib/three.min.js", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('shiba-on-bar-') && /^[0-9.]+$/.test(k.slice(13)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
