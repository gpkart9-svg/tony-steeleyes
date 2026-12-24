// Keeps A Murder in Riverside playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'a-murder-in-riverside-1.0';
const FILES = ["./", "css/ui.css", "fonts/bc500.woff2", "fonts/bc700.woff2", "fonts/oleo.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "js/audio.js", "js/base.js", "js/birds.js", "js/folk.js", "js/game.js", "js/map.js", "js/minis.js", "js/models.js", "js/places.js", "js/quests.js", "js/textures.js", "js/three.js", "js/ui.js", "js/world.js", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('a-murder-in-riverside-') && /^[0-9.]+$/.test(k.slice(22)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
