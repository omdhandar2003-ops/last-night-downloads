const version="last-night-3.0-v1";
const assets=["./","./index.html","./game.js?v=3.0","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets.map(path=>new Request(path,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith("last-night-")&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener("fetch",e=>{
 if(e.request.method==="GET" && e.request.url.startsWith(self.registration.scope))
 e.respondWith(caches.open(version).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)));
});

