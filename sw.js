const C='rachelslife-v1',A=['./','index.html','manifest.json','icon-192.png','icon-512.png'],F='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Karla:wght@400;600&display=swap';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(A);await c.add(F).catch(()=>{});self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:e.request.mode=='navigate'})))});
