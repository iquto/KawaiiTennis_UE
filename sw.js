self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const scope = self.registration.scope;
  url.search = url.hash = '';
  if (e.request.mode !== 'navigate' || (url.href !== scope && url.href !== scope + 'index.html')) return;
  e.respondWith(fetch(e.request).then(response => {
    if (!response.ok || response.type !== 'basic') return response;
    const headers = new Headers(response.headers);
    headers.set('Cross-Origin-Opener-Policy', 'same-origin');
    headers.set('Cross-Origin-Embedder-Policy', 'require-corp');
    return new Response(response.body, {headers, status: response.status});
  }));
});
