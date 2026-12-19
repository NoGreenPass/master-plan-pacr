// Master plan — service worker: funziona offline e prende la versione nuova appena c'è rete.
const VERSION = 'pacr-v9';
const ASSETS = [
  './', 'index.html', 'manifest.webmanifest',
  'apple-touch-icon-v2.png', 'icon-v2-192.png', 'icon-v2-512.png', 'icon-v2-maskable-512.png', 'favicon-v2-32.png',
  'barlow-latin-400-normal.woff2', 'barlow-latin-500-normal.woff2', 'barlow-latin-600-normal.woff2', 'barlow-latin-700-normal.woff2',
  'barlow-condensed-latin-500-normal.woff2', 'barlow-condensed-latin-600-normal.woff2', 'barlow-condensed-latin-700-normal.woff2',
];

self.addEventListener('install', event => {
  // cache: 'reload' salta la cache HTTP del browser, così non si salva una pagina vecchia.
  event.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('pacr-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  // Dati cifrati e aggiornamenti del piano: sempre dalla rete, mai dalla cache.
  if (url.pathname.endsWith('.enc')) return;
  const scope = new URL(self.registration.scope).pathname;
  // La pagina: prima la rete, così le novità arrivano subito; senza rete la copia salvata.
  if (req.mode === 'navigate') {
    const isApp = url.pathname === scope || url.pathname === scope + 'index.html';
    event.respondWith(
      fetch(isApp ? new Request(url.href, { cache: 'no-cache', credentials: 'same-origin' }) : req)
        .then(res => { if (isApp && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); } return res; })
        .catch(() => caches.match(isApp ? 'index.html' : req).then(hit => hit || caches.match('index.html')))
    );
    return;
  }
  // Il manifest (nome e icone dell'app): prima la rete, così Chrome vede subito un'icona nuova; senza rete la copia salvata.
  if (url.pathname === scope + 'manifest.webmanifest') {
    event.respondWith(
      fetch(new Request(url.href, { cache: 'no-cache', credentials: 'same-origin' }))
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('manifest.webmanifest', copy)); } return res; })
        .catch(() => caches.match('manifest.webmanifest'))
    );
    return;
  }
  // Font e icone: prima la cache.
  event.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }))
  );
});
