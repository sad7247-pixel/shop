// يخلي التطبيق ينزل على التلفون. ما يحفظ شي، كل شي يجي من الإنترنت.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
