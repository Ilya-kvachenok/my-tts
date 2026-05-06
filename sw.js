const CACHE_NAME = 'my-tts-v2';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json',
    './icon.png'
];

// Установка: кешируем основные файлы
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

// Стратегия: сначала кеш, потом сеть
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
    );
});