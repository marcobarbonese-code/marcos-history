// Prima la rete (così gli aggiornamenti arrivano subito), la copia salvata solo se offline.
// Si occupa solo dei file dell'app: le richieste a Wikidata e Wikipedia vanno dirette, senza copie vecchie.
const CACHE = 'mh-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      if (r.ok) caches.open(CACHE).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
