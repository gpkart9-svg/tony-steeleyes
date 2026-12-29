// Keeps Ponytail Express playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'ponytail-express-1.2.1';
const FILES = ["./", "fonts/jersey.woff2", "fonts/pixelify-b.woff2", "fonts/press.woff2", "fonts/silk.woff2", "img/icon-180.png", "img/icon-192.png", "img/icon-512.png", "img/penny.png", "img/penny_s.png", "img/yuki.png", "img/yuki_s.png", "index.html", "js/art.js", "js/audio.js", "js/cruise.js", "js/freeways.js", "js/game.js", "js/map.js", "js/pix.js", "js/render.js", "js/story.js", "js/track.js", "js/ui.js", "manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('ponytail-express-') && /^[0-9.]+$/.test(k.slice(17)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // Always ask the server whether there is something newer, rather than trusting a ten-minute-old copy.
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.open(CACHE).then((c) => c.match('index.html')) : Response.error()))));
});
