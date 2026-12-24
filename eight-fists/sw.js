// Keeps Eight Fists playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'eight-fists-1.0';
const FILES = ["./", "data.js", "engine.js", "fonts.css", "game.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "img/bamboo_back.webp", "img/bamboo_floor.webp", "img/bamboo_mid.webp", "img/face_boxer.webp", "img/face_capo.webp", "img/face_crane.webp", "img/face_drunk.webp", "img/face_jkd.webp", "img/face_thai.webp", "img/face_tiger.webp", "img/face_tkd.webp", "img/hero_boxer.webp", "img/hero_capo.webp", "img/hero_crane.webp", "img/hero_drunk.webp", "img/hero_jkd.webp", "img/hero_thai.webp", "img/hero_tiger.webp", "img/hero_tkd.webp", "img/market_back.webp", "img/market_floor.webp", "img/market_mid.webp", "img/market_refl.webp", "img/snow_back.webp", "img/snow_floor.webp", "img/snow_mid.webp", "img/temple_back.webp", "img/temple_floor.webp", "img/temple_mid.webp", "index.html", "manifest.webmanifest", "moves.js", "three.min.js", "ui.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('eight-fists-') && /^[0-9.]+$/.test(k.slice(12)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
