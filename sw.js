/* YaBa Mantı — hafif çevrimdışı önbellek (service worker)
   Strateji:
   - Sayfa istekleri: önce ağ, olmazsa önbellekteki index.html
   - Statik dosyalar (css/js/görsel/font): önce önbellekten hemen ver, arka planda ağdan tazele (stale-while-revalidate)
   Sürüm değişince eski önbellekler activate sırasında silinir. */
const SURUM = 'yaba-v2';
const CEKIRDEK = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './logo.webp',
  './manti.webp',
  './etlisarma.webp',
  './sarma.webp',
  './suboregi.webp',
  './burma.webp',
  './lemis.webp',
  './kahve.webp',
  './eller.webp',
  './tereyagi.webp',
  './harita.webp',
  './paylas.jpg',
  './ikon-180.png',
  './ikon-192.png',
  './ikon-512.png',
  './yaba-display.woff2',
  './onest-latin.woff2',
  './onest-latin-ext.woff2'
];

self.addEventListener('install', olay => {
  olay.waitUntil(
    caches.open(SURUM)
      .then(onbellek => onbellek.addAll(CEKIRDEK))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', olay => {
  olay.waitUntil(
    caches.keys()
      .then(anahtarlar => Promise.all(
        anahtarlar.filter(anahtar => anahtar !== SURUM).map(anahtar => caches.delete(anahtar))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', olay => {
  const istek = olay.request;
  if (istek.method !== 'GET') return;

  const adres = new URL(istek.url);
  if (adres.origin !== self.location.origin) return;

  // Sayfa gezinmeleri: ağ öncelikli, çevrimdışıysa önbellekten index
  if (istek.mode === 'navigate') {
    olay.respondWith(
      fetch(istek)
        .then(yanit => {
          const kopya = yanit.clone();
          caches.open(SURUM).then(onbellek => onbellek.put('./index.html', kopya));
          return yanit;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  // Statik varlıklar: önbellekten hemen ver, arka planda ağdan tazele (stale-while-revalidate)
  olay.respondWith(
    caches.open(SURUM).then(async onbellek => {
      const onbellekten = await onbellek.match(istek);
      const agIstegi = fetch(istek).then(yanit => {
        if (yanit && yanit.ok && yanit.type === 'basic') onbellek.put(istek, yanit.clone());
        return yanit;
      }).catch(() => null);

      if (onbellekten) {
        olay.waitUntil(agIstegi);
        return onbellekten;
      }
      const agYaniti = await agIstegi;
      return agYaniti || new Response('Çevrimdışısınız.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    })
  );
});
