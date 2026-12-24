// Keeps Small Block playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'small-block-1.0';
const FILES = ["./", "fonts/archivo-400-ext.woff2", "fonts/archivo-400.woff2", "fonts/archivo-400i-ext.woff2", "fonts/archivo-400i.woff2", "fonts/fonts.css", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "js/audio.js", "js/cars.js", "js/levels.js", "js/main.js", "js/stage.js", "js/track.js", "js/world.js", "lib/BufferGeometryUtils.js", "lib/RoomEnvironment.js", "lib/RoundedBoxGeometry.js", "lib/rapier.js", "lib/three.module.min.js", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('small-block-') && /^[0-9.]+$/.test(k.slice(12)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
