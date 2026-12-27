// Hält die App selbst offline bereit; zuerst immer die neueste Fassung aus dem Netz. Google-Antworten werden nie gespeichert.
addEventListener('install', () => skipWaiting()); addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; const k = u.origin + u.pathname;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open('puls').then(x => x.put(k, c))); } return r; }).catch(() => caches.match(k))); });
