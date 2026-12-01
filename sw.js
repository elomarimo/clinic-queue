/* VQ homepage: lets Android offer "Install app". Caches nothing, so every page always loads fresh.
   It also replaces the old Burger Boss offline helper on phones that still had it. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function () { /* pass through to the network */ });
