// Poudre : cache de l'app pour l'ouverture hors ligne.
// Les prévisions ne passent pas par ici : l'app les garde elle-même en mémoire locale.
const V = 'poudre-v6';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  const put = res => { const cp = res.clone(); caches.open(V).then(c => c.put(e.request, cp)); return res; };

  // Fichiers de l'app : réseau d'abord (mises à jour immédiates), cache si hors ligne.
  if (u.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request).then(put).catch(() =>
        caches.match(e.request).then(r => r || caches.match('index.html'))
      )
    );
    return;
  }

  // Polices Google : cache d'abord.
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(put)));
  }
});
