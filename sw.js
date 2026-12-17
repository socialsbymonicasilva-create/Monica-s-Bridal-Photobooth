// Keeps the booth working if the venue Wi-Fi drops. Bump VERSION after changing any file.
const VERSION = 'booth-v2';
const FILES = ['./', 'index.html', 'manifest.json',
  'assets/welcome.webp', 'assets/template.webp', 'assets/filter-single.webp', 'assets/filter-strip.webp',
  'assets/shoot-single.webp', 'assets/shoot-strip.webp', 'assets/prints.webp',
  'assets/print-single.png', 'assets/print-strip.png', 'assets/count-1.png', 'assets/count-2.png', 'assets/count-3.png', 'assets/logo.png',
  'assets/icon-180.png', 'assets/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
// Network first (so updates show up), cache as backup when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(ca => ca.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
