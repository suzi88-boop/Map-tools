// keeps whatever has been viewed, for use without reception
const C='skyline-v1';
self.addEventListener('fetch',e=>e.respondWith((async()=>{
 const r=e.request,cache=await caches.open(C);
 const key=r.method==='POST'?new Request(r.url+'?q='+encodeURIComponent(await r.clone().text())):r;
 const tile=/tile|elevation/.test(r.url);
 if(tile){const hit=await cache.match(key);if(hit)return hit}
 try{const res=await fetch(r);if(res.ok||res.type==='opaque')cache.put(key,res.clone()).catch(()=>{});return res}
 catch(err){const hit=await cache.match(key);if(hit)return hit;throw err}
})()));
