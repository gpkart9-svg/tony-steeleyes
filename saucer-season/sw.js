// Keeps Saucer Season playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'saucer-season-1.0';
const FILES = ["./", "fonts/bc500.woff2", "fonts/bc600.woff2", "fonts/bc700.woff2", "fonts/bowlby.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "js/audio.js", "js/base.js", "js/bots.js", "js/city.js", "js/fx.js", "js/game.js", "js/map.js", "js/models.js", "js/sites.js", "js/story.js", "js/textures.js", "js/three.js", "js/ui.js", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('saucer-season-') && /^[0-9.]+$/.test(k.slice(14)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
