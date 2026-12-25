const C="rosahub-img";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(u.origin!==self.location.origin||!u.pathname.includes("/foto-cat/"))return;
 e.respondWith(caches.open(C).then(c=>c.match(u.href)).then(r=>r||new Response("",{status:404})))});
