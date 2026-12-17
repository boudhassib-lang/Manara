const CACHE = 'manara-v4-__CACHE_VERSION__';
const SCOPE = self.registration.scope;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const response = await fetch(new URL('precache-manifest.json', SCOPE));
    if (!response.ok) throw new Error('Unable to load the offline asset manifest.');
    const files = await response.json();
    const cache = await caches.open(CACHE);
    await cache.addAll(files.map(file => new URL(file, SCOPE)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('manara-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then(cached => {
    if (cached) return cached;
    return fetch(request).then(response => {
      if (response.ok) {
        caches.open(CACHE).then(cache => cache.put(request, response.clone()));
      }
      return response;
    }).catch(() => {
      if (request.mode === 'navigate') return caches.match(new URL('index.html', SCOPE));
      return Response.error();
    });
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({ type: 'window' }).then(windows => {
    if (windows.length) return windows[0].focus();
    return self.clients.openWindow(new URL('./', SCOPE));
  }));
});
