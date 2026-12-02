
const CACHE_NAME = "olabisi-cakes-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./images/white-gold-birthday-cake.jpg",
    "./images/pink-half-birthday-cake.jpg",
    "./images/heart-celebration-cake.jpg",
    "./images/black-anniversary-cake.jpg",
    "./images/branded-chin-chin.jpg",
    "./images/cake-loaf.jpg",
    "./images/cake-parfait.jpg",
    "./images/money-cake-surprise.jpg"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache =>
            cache.addAll(FILES_TO_CACHE)
        )
    );
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(cached =>
            cached || fetch(event.request)
        )
    );
});
