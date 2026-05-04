const CACHE_NAME = 'suzanaah-v2';
const assets = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.json',
  './school-badge.png'
];

// Install stage: Pre-load the files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// Activate stage: Clean up old versions
self.addEventListener('activate', event => {
  console.log('Suzanaah Service Worker activated');
});

// Fetch stage: REQUIRED for the "Install" button to show up
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
