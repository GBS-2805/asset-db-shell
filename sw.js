const SHELL = 'adb-shell-v1';
const PRECACHE = ['./', './manifest.json', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.mode === 'navigate' || u.pathname.endsWith('/asset-db-shell/') || u.pathname.endsWith('/asset-db-shell/index.html')) {
    e.respondWith(fetch(e.request).then(r => {
      const cp = r.clone();
      caches.open(SHELL).then(c => c.put('./', cp));
      return r;
    }).catch(() => caches.match('./')));
    return;
  }
  if (u.pathname.endsWith('manifest.json') || u.pathname.includes('icon-192.png') || u.pathname.includes('icon-512.png')) {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request)));
    return;
  }
});
