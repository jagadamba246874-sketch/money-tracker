// Tiny service worker so the phone treats Money Tracker as an app you can add to the home screen.
// It keeps nothing: every open comes fresh from the network.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
