/* com.vert — service worker
   deixa o site instalável e funcionando offline.
   - páginas e arquivos do site: busca na rede primeiro (atualizações aparecem na hora)
     e guarda uma cópia; sem internet, usa a cópia guardada.
   - fontes do google: usa a cópia guardada primeiro (elas não mudam).
   os arquivos que você converte nunca passam por aqui: eles não são baixados nem enviados. */

const CACHE = 'comvert-v10';
const CORE = [
  './',
  'index.html',
  'termos.html',
  'privacidade.html',
  'terms.html',
  'privacy.html',
  '404.html',
  'favicon.svg',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png'
];
const FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  // guarda cada arquivo separadamente: se um faltar, os outros continuam funcionando offline
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('comvert-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // fontes: cache primeiro
  if (FONT_HOSTS.includes(url.hostname)) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok || res.type === 'opaque') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  if (url.origin !== location.origin) return;

  // site: rede primeiro (sempre confere com o servidor, sem usar o cache de 10 min do github pages),
  // cópia guardada se estiver offline
  e.respondWith(
    fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() =>
      caches.match(req, { ignoreSearch: true }).then(hit =>
        hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error())
      )
    )
  );
});
