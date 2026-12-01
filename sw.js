/* CourseCraft service worker.
   >>> To release an update: change VERSION below, then re-upload the folder. <<<
   Users' saved courses are NOT touched by updates (they live in the browser's storage, not in this cache). */
const VERSION = '1.2.2';
const CACHE = 'coursecraft-' + VERSION;
const ASSETS = ['./', './index.html', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
    for (const c of await self.clients.matchAll()) c.postMessage({ version: VERSION });
  })());
});

/* Network-first: online users always get the newest files; offline users get the cached copy. */
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    try {
      const res = await fetch(r, { cache: 'no-store' });
      if (res.ok) (await caches.open(CACHE)).put(r, res.clone());
      return res;
    } catch (err) {
      return (await caches.match(r)) || (await caches.match('./index.html'));
    }
  })());
});

self.addEventListener('message', e => { if (e.data === 'getVersion' && e.source) e.source.postMessage({ version: VERSION }); });
