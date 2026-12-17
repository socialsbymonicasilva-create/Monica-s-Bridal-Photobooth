// Keeps the booth working if the venue Wi-Fi drops. Bump VERSION after changing any file.
const VERSION = 'nye-v2';
const FILES = ['./', 'index.html', 'manifest.json', 'assets/grab-dice.webp','assets/grab-disco.webp','assets/grab-gold.webp','assets/grab-hny.webp','assets/grab-silver.webp','assets/grab-stars.webp','assets/icon-180.png','assets/icon-512.png','assets/print-dice.webp','assets/print-disco.webp','assets/print-gold.webp','assets/print-hny.webp','assets/print-silver.webp','assets/print-stars.webp','assets/shoot-landscape.webp','assets/shoot-portrait.webp','assets/shoot-strip.webp','assets/shoot-wide.webp','assets/template.webp','assets/welcome.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nye-') && k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
// Network first (so updates show up), cache as backup when offline
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSION).then(ca => ca.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request)));
});
