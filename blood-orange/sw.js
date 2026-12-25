// Keeps Blood Orange playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'bloodorange-2.0';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'js/three.js', 'js/map.js', 'js/textures.js', 'js/fx.js', 'js/world.js', 'js/people.js', 'js/hands.js', 'js/items.js', 'js/audio.js', 'js/music.js', 'js/ui.js', 'js/game.js',
  'fonts/alfa.woff2', 'fonts/barlow500.woff2', 'fonts/barlow600.woff2', 'fonts/barlow800.woff2', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('bloodorange-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
