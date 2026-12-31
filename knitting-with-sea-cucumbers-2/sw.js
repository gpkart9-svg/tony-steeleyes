// Keeps Knitting with Sea Cucumbers 2 playable offline once it has been opened. Network first, so updates show up when online.
const CACHE = 'knitting-with-sea-cucumbers-2-2.1.1';
const FILES = ["./", "closet.js", "critter.js", "duel.js", "engine.js", "fonts/bagel-fat-one-400-ext.woff2", "fonts/bagel-fat-one-400.woff2", "fonts/fonts.css", "fonts/rubik-500-ext.woff2", "fonts/rubik-500.woff2", "game.js", "goods.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "img/box.webp", "img/bubble.webp", "img/champ.webp", "img/classic.webp", "img/cowboy.webp", "img/disco.webp", "img/dozen.webp", "img/fridge.webp", "img/game.webp", "img/gold.webp", "img/grandma.webp", "img/jumbo.webp", "img/ninja.webp", "img/open.webp", "img/piano.webp", "img/pile.webp", "img/pinchy.webp", "img/pirate.webp", "img/rock.webp", "img/royal.webp", "img/second.webp", "img/shark.webp", "img/sleepover.webp", "img/snag.webp", "img/space.webp", "img/spooky.webp", "img/tramp.webp", "img/tub.webp", "img/urchin.webp", "img/viking.webp", "img/warranty.webp", "img/wit.webp", "index.html", "kit.js", "manifest.webmanifest", "place.js", "shop.js", "sound.js", "stock.js", "three.min.js", "toys.js", "world.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
// All the games share one site, so clear only this game's old versions.
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('knitting-with-sea-cucumbers-2-') && /^[0-9.]+$/.test(k.slice(30)) && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; })
    .catch(() => caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true })).then((r) => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
