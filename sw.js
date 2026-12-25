const version="last-night-2.1-v1";
const assets=["./","./index.html","./game.js","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith("last-night-")&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
 if(e.request.method==="GET" && e.request.url.startsWith(self.registration.scope))
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});
