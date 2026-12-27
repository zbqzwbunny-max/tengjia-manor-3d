const cacheName = 'manor-v56-preview';
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const req = event.request, url = new URL(req.url);
  if (url.origin !== location.origin || req.mode !== 'navigate' ||
      req.method !== 'GET' || !['/', '/index.html'].includes(url.pathname)) return;
  event.respondWith(fetch(req).catch(async error => {
    const cached = await (await caches.open(cacheName)).match('/');
    if (!cached) throw error;
    return cached;
  }));
});
