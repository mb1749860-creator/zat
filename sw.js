// ZAT service worker: caches the shop so it opens offline after the first visit.
const CACHE = 'zat-v10';
const ASSETS = [
  "./",
  "./index.html",
  "./shop.html",
  "./product.html",
  "./cart.html",
  "./wishlist.html",
  "./account.html",
  "./size-guide.html",
  "./shipping.html",
  "./returns.html",
  "./about.html",
  "./contact.html",
  "./styles.css",
  "./app.js",
  "./manifest.webmanifest",
  "./data/products.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./img/brand-hero.jpg",
  "./img/akhdar-burgundy-t.jpg",
  "./img/black-velvet-t.jpg",
  "./img/brown-rust-t.jpg",
  "./img/deep-blue-t.jpg",
  "./img/double-face-jacquard-t.jpg",
  "./img/double-face-velvet-t.jpg",
  "./img/fakhama-aswad-t.jpg",
  "./img/four-colours-t.jpg",
  "./img/geometric-t.jpg",
  "./img/indian-silk-t.jpg",
  "./img/khaleeji-t.jpg",
  "./img/leopard-t.jpg",
  "./img/offwhite-t.jpg",
  "./img/pearl-grey-t.jpg",
  "./img/quiet-luxury-t.jpg",
  "./img/royal-blue-t.jpg",
  "./img/sequin-burgundy-t.jpg",
  "./img/velvet-lace-t.jpg",
  "./img/warm-jacquard-t.jpg",
  "./img/zebra-t.jpg"
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  event.respondWith(
    caches.match(req, { ignoreSearch: false }).then((hit) => {
      if (hit) {
        // refresh in the background, quietly
        fetch(req).then((res) => {
          if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone()));
        }).catch(() => {});
        return hit;
      }
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => {
        // Offline and this exact file was never seen: a product photo can fall back
        // to its cached thumbnail so the page still shows the abaya.
        if (req.destination === 'image') {
          const thumb = req.url.replace(/\.jpg($|\?)/, '-t.jpg$1');
          if (thumb !== req.url) {
            return caches.match(thumb).then((hit) => hit || Response.error());
          }
        }
        if (req.mode === 'navigate') return caches.match('./index.html');
        return Response.error();
      });
    })
  );
});
