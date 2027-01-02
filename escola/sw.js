const scope = new URL(self.registration.scope)
const assets = ["./", "manifest.webmanifest", "cover.jpg", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png", "m0.jpg", "m1.jpg", "m10.jpg", "m11.jpg", "m12.jpg", "m13.jpg", "m14.jpg", "m15.jpg", "m16.jpg", "m17.jpg", "m18.jpg", "m19.jpg", "m2.jpg", "m21.jpg", "m22.jpg", "m23.jpg", "m24.jpg", "m25.jpg", "m26.jpg", "m27.jpg", "m28.jpg", "m29.jpg", "m3.jpg", "m30.jpg", "m31.jpg", "m32.jpg", "m33.jpg", "m34.jpg", "m35.jpg", "m36.jpg", "m37.jpg", "m38.jpg", "m39.jpg", "m4.jpg", "m40.jpg", "m41.jpg", "m42.jpg", "m43.jpg", "m44.jpg", "m5.jpg", "m8.jpg", "m9.jpg"].map(s=>new URL(s,scope).href)
const prefix='moldaverso-escola-pla-', cacheName=prefix+'5ae4cd76aafd'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 for(let i=0;i<assets.length;i+=5){
  await Promise.all(assets.slice(i,i+5).map(async url=>{
   const response=await fetch(url,{cache:'reload'})
   if (!response.ok || response.redirected || (url===scope.href && !(await response.clone().text()).includes('Escola Moldaverso • Pintura em PLA')))throw Error('Recurso indisponível')
   await cache.put(url,response)
  }))
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return
 u.search='';u.hash=''
 if(u.pathname===scope.pathname+'index.html')u.pathname=scope.pathname
 if(!assets.includes(u.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  if(u.href===scope.href){
   try{const r=await fetch(e.request);if(r.ok)return r}catch{}
  }
  return (await cache.match(u.href))||fetch(e.request)
 })())
})
