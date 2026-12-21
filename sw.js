const CACHE_NAME = 'alquran-premium-v5';
const DATA_CACHE = 'alquran-data'; // tetap, tidak ikut naik versi: unduhan 30 juz awet
const CORE_ASSETS = [
  './',
  './index.html',
  './app.js',
  './adhan.js',
  './manifest.json',
  './favicon.ico',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './fonts/uthmanic-hafs.woff2',
  './fonts/sch-ar-400.woff2',
  './fonts/sch-ar-700.woff2',
  './data/meta.json',
  './data/idx.json',
  './data/doa.json',
  './data/surah_info.json',
  './data/roots.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(c => c.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(async keys => {
      // Pindahkan data/fonts dari cache versi lama ke DATA_CACHE agar
      // unduhan offline 30 juz tidak hilang saat versi aplikasi naik.
      const dataCache = await caches.open(DATA_CACHE);
      for (const k of keys) {
        if (k === CACHE_NAME || k === DATA_CACHE) continue;
        const old = await caches.open(k);
        for (const req of await old.keys()) {
          const path = new URL(req.url).pathname;
          if (path.includes('/data/') || path.includes('/fonts/')) {
            const res = await old.match(req);
            if (res) await dataCache.put(req, res);
          }
        }
        await caches.delete(k);
      }
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // Cache-first for data/ and fonts/, network-first for app shell
  if (url.pathname.includes('/data/') || url.pathname.includes('/fonts/')) {
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request, { cache: 'no-cache' }).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(DATA_CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }))
    );
  } else {
    e.respondWith(
      fetch(e.request).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        }
        return res;
      }).catch(() => caches.match(e.request))
    );
  }
});

self.addEventListener('push', e => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (err) {}
  e.waitUntil(self.registration.showNotification(data.title || "Muslim App by Masbagusstwn", {
    body: data.body || 'Waktu sholat telah masuk.',
    icon: 'icon-192.png', badge: 'icon-192.png',
    tag: data.tag || 'sholat',
    data: { url: data.url || './#sholat' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = (e.notification.data && e.notification.data.url) || './#sholat';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) { c.navigate(target); return c.focus(); } }
    return clients.openWindow(target);
  }));
});
