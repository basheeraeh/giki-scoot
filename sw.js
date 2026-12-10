const CACHE = 'gikiscoot-1.0';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "index.html", "scooter_side.png", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "manifest.webmanifest"])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request, {ignoreSearch: true}).then(r => r || fetch(e.request))));
