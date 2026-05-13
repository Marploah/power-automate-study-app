const CACHE = 'pa-study-v1';
const ASSETS = [
  '/power-automate-study-app/',
  '/power-automate-study-app/index.html',
  '/power-automate-study-app/manifest.json',
  '/power-automate-study-app/icon-192.png',
  '/power-automate-study-app/icon-512.png'
];

self.addEventListener('install', e =>
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)))
);

self.addEventListener('activate', e =>
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  )
);

self.addEventListener('fetch', e => {
  if (!e.request.url.startsWith(self.location.origin)) return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
