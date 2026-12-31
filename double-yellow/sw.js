// Keeps Double Yellow playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'double-yellow-1.0';
const FILES = ["./", "app.js", "fonts.css", "fonts/overpass-latin-400-italic.woff2", "fonts/overpass-latin-400-normal.woff2", "fonts/overpass-latin-600-normal.woff2", "fonts/overpass-latin-800-normal.woff2", "fonts/overpass-latin-900-italic.woff2", "fonts/overpass-latin-900-normal.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "manifest.webmanifest", "style.css"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('double-yellow-') && /^[0-9.]+$/.test(k.slice(14)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
