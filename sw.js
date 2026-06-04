const CACHE_NAME = 'sani-belajar-v1';
const assets = [
  './',
  './index.html',
  './manifest.json',
  './sw.js'
];

self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      console.log('Cache opened');
      return cache.addAll(assets).catch(function(err) {
        console.log('Cache warning:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function(event) {
  var request = event.request;
  var url = new URL(request.url);

  if (request.method !== 'GET') {
    return;
  }

  if (url.origin !== location.origin) {
    return;
  }

  event.respondWith(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.match(request).then(function(response) {
        if (response) {
          return response;
        }
        return fetch(request).then(function(response) {
          if (!response || response.status !== 200 || response.type === 'error') {
            return response;
          }
          var responseToCache = response.clone();
          cache.put(request, responseToCache);
          return response;
        }).catch(function() {
          return cache.match('./');
        });
      });
    })
  );
});
