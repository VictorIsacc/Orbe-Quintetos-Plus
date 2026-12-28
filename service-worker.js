const PREFIX='orbe-quintetos-plus-649-e491b2:'+self.registration.scope+':';
const CACHE=PREFIX+'v11';
const ASSETS=['./','./index.html','./manifest.webmanifest','./manifest.webmanifest?v=11','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-180.png','./icons/maskable-512.png','./icons/orbe-technology-company.webp','./history-data.js','./tables-history.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
async function networkFirst(req,fallback){
 const cache=await caches.open(CACHE);
 try{const response=await fetch(req);if(response.ok){try{await cache.put(req,response.clone())}catch(e){console.warn('Cache write:',e)}return response}
 return (await cache.match(req))||(fallback?await cache.match(fallback):undefined)||response;}
 catch(error){const cached=(await cache.match(req))||(fallback?await cache.match(fallback):undefined);if(cached)return cached;throw error;}
}
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'||u.pathname.endsWith('/manifest.webmanifest')){
  event.respondWith(networkFirst(req,req.mode==='navigate'?new URL('./index.html',self.registration.scope):new URL('./manifest.webmanifest?v=11',self.registration.scope)));
 }else event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(req))||networkFirst(req)));
});
