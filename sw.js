// بيحفظ نسخة من الصفحة على الجوال، فبتفتح بلا نت.
// كل ما تغيّر شي بالصفحة، زيد الرقم.
const V = 'sandoq-2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/192.png', 'icons/512.png', 'icons/mask.png',
  'fonts/cairo-arabic.woff2', 'fonts/cairo-latin.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('sandoq-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))));
});
