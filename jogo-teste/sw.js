// Service worker do jogo VIDA EXTRA. Só cuida da própria pasta.
// Rede primeiro, sempre: com internet, o jogador recebe a versão nova. A cópia guardada só serve sem internet.
const COPIA = 'vidaextra-jogo-1d269799ca', PASTA = new URL('./', self.location).href;
const BASE = ['./', 'manifest.webmanifest', 'icones/icone-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(COPIA).then(c => c.addAll(BASE.map(u => new Request(u, { cache: 'reload' }))))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(n => n.startsWith('vidaextra-jogo-') && n !== COPIA).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || !r.url.startsWith(PASTA) || r.url.slice(PASTA.length).startsWith('api/')) return;
  const pagina = r.mode === 'navigate', chave = pagina ? PASTA : r.url.split('?')[0];
  e.respondWith(fetch(pagina ? new Request(r.url, { cache: 'no-store', credentials: 'same-origin' }) : r, pagina ? undefined : { cache: 'no-cache' })
    .then(q => { if (q.ok && !q.redirected && (!pagina || r.url.split(/[?#]/)[0] === PASTA)) { const k = q.clone(); e.waitUntil(caches.open(COPIA).then(c => c.put(chave, k))); } return q; })
    .catch(() => caches.open(COPIA).then(c => c.match(chave)).then(q => q || Response.error())));
});
