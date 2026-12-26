/* 온라인이면 항상 최신, 오프라인이면 저장된 화면 */
const C='assetnote-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-180.png','vid.js'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,new URL(e.request.url).origin===location.origin?{cache:'no-cache'}:{}).then(r=>{if((r.ok||r.type==='opaque')&&!/[?&]u=/.test(e.request.url)){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
