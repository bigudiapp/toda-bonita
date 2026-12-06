/* Toda Bonita — guarda uma cópia do app para abrir sem internet.
   Os lançamentos ficam no próprio celular; aqui só fica o "programa". */
const C='tb-app-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(C).then(c=>c.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}))));return}
  if(u.origin!==location.origin)return;
  const nav=r.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname);
  const key=nav?new Request('./'):r;
  e.respondWith(fetch(r).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(key,cp))}return n}).catch(()=>caches.match(key).then(h=>h||caches.match(r))));
});
