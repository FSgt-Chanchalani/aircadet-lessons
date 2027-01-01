/* sw.js: keeps the take-home pages (lessons/<level>/<ID>/takehome.html and takehome.fr.html) working offline.
   Registered by assets/takehome.js with the scope lessons/. It only answers for the take-home pages and the
   few files they use; every other request goes to the network as usual. With a connection it always
   fetches the newest copy (and keeps it); with no connection it serves the copy kept on the device. */
const CACHE = 'acl-takehome-v1';
const MINE = /\/(takehome(\.fr)?\.html|assets\/(takehome\.js|takehome\.css|fonts\.css|lang\.js|orbit\.js))$/;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !MINE.test(u.pathname)) return;
  const key = u.origin + u.pathname;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const net = await fetch(r, { cache: 'no-cache' });
      if (net.ok) c.put(key, net.clone());
      return net;
    } catch (err) {
      const hit = await c.match(key);
      if (hit) return hit;
      throw err;
    }
  })());
});
