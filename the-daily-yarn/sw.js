// Keeps The Daily Yarn playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'the-daily-yarn-1.0';
const FILES = ["./", "content.js", "content2.js", "engine.js", "fonts/atkinson-hyperlegible-400-ext.woff2", "fonts/atkinson-hyperlegible-400.woff2", "fonts/atkinson-hyperlegible-700-ext.woff2", "fonts/atkinson-hyperlegible-700.woff2", "fonts/fonts.css", "fonts/young-serif-400-ext.woff2", "fonts/young-serif-400.woff2", "game.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "knit.js", "manifest.webmanifest", "purl-cheer.webp", "purl-knit.webp", "purl-think.webp", "puzzles.js", "sound.js", "words.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('the-daily-yarn-') && /^[0-9.]+$/.test(k.slice(15)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
