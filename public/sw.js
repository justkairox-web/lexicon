// Ventera service worker: makes the app open instantly and work offline.
const CACHE = 'ventera-v2';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'logo.svg', 'favicon.svg', 'favicon-32.png', 'icon-180.png', 'icon-192.png', 'icon-512.png',
  'fonts/manrope-var.woff2', 'fonts/instrument-serif.woff2', 'fonts/instrument-serif-italic.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.startsWith('/api/')) return;               // never cache the API
  if (url.origin !== location.origin) return;

  // Serve from cache right away, refresh it in the background.
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => {
      if (res && res.ok) cache.put(req, res.clone());
      return res;
    }).catch(() => hit || Response.error());
    return hit || net;
  }));
});
