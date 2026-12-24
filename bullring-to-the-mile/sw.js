// Keeps Bullring to the Mile playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'bullring-to-the-mile-1.0';
const FILES = ["./", "cars.js", "fonts/barlow-semi-condensed-500-ext.woff2", "fonts/barlow-semi-condensed-500.woff2", "fonts/barlow-semi-condensed-700-ext.woff2", "fonts/barlow-semi-condensed-700.woff2", "fonts/barlow-semi-condensed-800-ext.woff2", "fonts/barlow-semi-condensed-800.woff2", "fonts/bowlby-one-400.woff2", "fonts/fonts.css", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "main.js", "manifest.webmanifest", "sim.js", "sound.js", "three.min.js", "world.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('bullring-to-the-mile-') && /^[0-9.]+$/.test(k.slice(21)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
