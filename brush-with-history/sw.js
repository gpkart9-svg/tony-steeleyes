// Keeps Brush with history playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'brush-with-history-1.0';
const FILES = ["./", "app.js", "engine.js", "fonts/alegreya-400-ext.woff2", "fonts/alegreya-400.woff2", "fonts/alegreya-400i-ext.woff2", "fonts/alegreya-400i.woff2", "fonts/alegreya-sans-400-ext.woff2", "fonts/alegreya-sans-400.woff2", "fonts/alegreya-sans-500-ext.woff2", "fonts/alegreya-sans-500.woff2", "fonts/alegreya-sans-700-ext.woff2", "fonts/alegreya-sans-700.woff2", "fonts/alegreya-sans-800-ext.woff2", "fonts/alegreya-sans-800.woff2", "fonts/fonts.css", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "lessons-kit.js", "lessons.js", "manifest.webmanifest", "rooms/abex.jpg", "rooms/baroque.jpg", "rooms/byzantium.jpg", "rooms/cave.jpg", "rooms/cubism.jpg", "rooms/egypt.jpg", "rooms/greece.jpg", "rooms/impression.jpg", "rooms/islam.jpg", "rooms/pop.jpg", "rooms/post.jpg", "rooms/renaissance.jpg", "rooms/song.jpg", "rooms/ukiyo.jpg"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('brush-with-history-') && /^[0-9.]+$/.test(k.slice(19)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
