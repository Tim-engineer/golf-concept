// Network first so edits show at once, cache as the offline fallback.
const CACHE = 'skga-v33';
const PRECACHE = [
  './', 'index.html', 'turnaje.html', 'turnaj.html', 'rebricky.html', 'ihriska.html', 'aktuality.html', 'asociacia.html',
  'styles.css?v=15', 'app.js', 'manifest.webmanifest', 'img/skga-logo.svg', 'img/icon-192.png',
  'caddie/', 'caddie/caddie.css?v=28', 'caddie/caddie.js?v=16'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(u)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, req.mode === 'navigate' ? { cache: 'no-cache' } : undefined).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: false }).then((hit) => hit || caches.match(req, { ignoreSearch: true })))
  );
});
