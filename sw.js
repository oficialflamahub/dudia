// Guarda o app para abrir sem internet. Dados e arquivos do Google nunca passam por aqui.
const C = 'dudia-2'
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './dudia.js', './index.css', './manifest.webmanifest', './icone-192.png']))) })
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || u.origin !== location.origin) return
  const guardar = r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)) } return r }
  if (/\.(woff2|png)$/.test(u.pathname)) e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(guardar)))
  else e.respondWith(fetch(e.request).then(guardar).catch(() => caches.match(e.request).then(r => r || caches.match('./'))))
})
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./#lembretes'))) })
