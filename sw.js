// Menyimpan paparan sahaja. Data kelab sentiasa dibaca terus daripada pelayan.
const VERSI = 'kepak-yuran-10';
const ASAS = ["./", "config.js", "api.js", "pasang.js", "manifest.webmanifest", "img/gambar-1.webp", "img/gambar-2.webp", "img/gambar-3.webp", "img/gambar-4.webp", "img/ikon-192.png", "img/ikon-512.png", "img/ikon-apple.png", "img/ikon-maskable.png", "img/logo.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(ASAS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSI && x.startsWith('kepak-yuran')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSI);
    if (u.pathname.includes('/img/') && !u.pathname.includes('qr-bayaran')) { const a = await c.match(e.request); if (a) return a; }
    try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; }
    catch (x) { return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await c.match('./')) || Response.error(); }
  })());
});
