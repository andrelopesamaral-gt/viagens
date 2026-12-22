/* Nossa Família · Viagens — abre sem internet.
   App: rede primeiro (sempre a versão nova), cópia guardada se a rede falhar ou demorar.
   Mapa: guarda os trechos já vistos. Os dados da viagem NÃO passam por aqui (ficam no IndexedDB). */
const APP = 'nfv-app-v1', MAP = 'nfv-map-v1', MAX = 900;
const SHELL = new URL('./', self.registration.scope).href;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(APP).then(c => c.addAll([SHELL, 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('nfv-') && k !== APP && k !== MAP).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const put = async (name, key, res) => { try { const c = await caches.open(name); await c.put(key, res); if (name === MAP && Math.random() < 0.03) { const ks = await c.keys(); await Promise.all(ks.slice(0, Math.max(0, ks.length - MAX)).map(k => c.delete(k))); } } catch (e) { /* sem espaço: segue só com a rede */ } };
function netFirst(e, name, key, ms) {
  const net = fetch(e.request.mode === 'navigate' ? new Request(key, { cache: 'no-cache' }) : e.request).then(r => { if (r.ok) e.waitUntil(put(name, key, r.clone())); return r; });
  e.waitUntil(net.catch(() => { }));
  const saved = () => caches.match(key);
  const late = new Promise(res => setTimeout(async () => { const s = await saved(); if (s) res(s); }, ms));
  return Promise.race([net.then(async r => (r.status >= 500 && await saved()) || r).catch(async err => { const s = await saved(); if (s) return s; throw err; }), late]);
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (r.mode === 'navigate' && u.href.startsWith(SHELL)) return e.respondWith(netFirst(e, APP, SHELL, 4000));
  if (u.href.startsWith(SHELL)) return e.respondWith(netFirst(e, APP, u.origin + u.pathname, 4000));
  if (u.hostname !== 'tiles.openfreemap.org') return;
  if (/\.(pbf|png)$/.test(u.pathname)) return e.respondWith(caches.match(r.url).then(s => s || fetch(r).then(res => { if (res.ok) e.waitUntil(put(MAP, r.url, res.clone())); return res; })));
  e.respondWith(netFirst(e, MAP, r.url, 5000));
});
