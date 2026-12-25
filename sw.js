// Com internet, busca a versão nova. Sem internet (ou se demorar), usa a cópia guardada.
const CACHE = 'folha-de-logos-v15';
const IA = 'folha-de-logos-ia-2';      // modelo: grande e não muda, fica guardado entre versões
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('folha-de-logos-') && k !== CACHE && k !== IA).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.includes('/ia/')) {
    e.respondWith(caches.open(IA).then(async c => {
      const hit = await c.match(e.request); if (hit) return hit;
      const r = await fetch(e.request); if (r.ok) await c.put(e.request, r.clone()); return r;
    }));
    return;
  }
  const saved = () => caches.match(e.request, {ignoreSearch: true}).then(r => r || (e.request.mode === 'navigate' ? caches.match('./') : undefined));
  const fresh = fetch(new Request(e.request, {cache: 'no-cache'})).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith((async () => {
    const slow = new Promise(ok => setTimeout(ok, 6000)).then(saved);
    try { return await Promise.race([fresh, slow]) || await fresh; }
    catch (err) { return await saved() || Response.error(); }
  })());
});
