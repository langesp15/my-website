const C='gilang-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Internet dulu, cache dipakai kalau offline
self.addEventListener('fetch',e=>{
  const q=e.request;
  if(q.method!=='GET'||!q.url.startsWith('http'))return;
  e.respondWith(fetch(q).then(r=>{
    if(r.ok){const s=r.clone();caches.open(C).then(c=>c.put(q,s))}
    return r;
  }).catch(()=>caches.match(q).then(r=>r||Response.error())));
});
