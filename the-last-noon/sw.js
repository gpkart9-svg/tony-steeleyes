// Keeps The Last Noon playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'the-last-noon-1.0';
const FILES = ["./", "assets/Barbarian.js", "assets/Knight.js", "assets/Mage.js", "assets/Rogue_Hooded.js", "assets/Sk_Mage.js", "assets/Sk_Minion.js", "assets/Sk_Warrior.js", "assets/anims.js", "assets/detail.webp", "assets/dungeon.js", "assets/g400.woff2", "assets/g600.woff2", "assets/gg.woff2", "assets/skw.js", "audio.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "index.html", "isle2.js", "land.js", "manifest.webmanifest", "noon.js", "outdoors.js", "render.js", "rules.js", "style.css", "vendor.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('the-last-noon-') && /^[0-9.]+$/.test(k.slice(14)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
