const shell='otonote-shell-v1'
const root=self.registration.scope
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','maskable.png','apple-touch-icon.png']
const urls=files.map(path=>new URL(path,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(shell)
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('otonote-shell-')&&k!==shell)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET')return
 const url=new URL(req.url)
 url.search='';url.hash=''
 const key=url.href===root?urls[0]:url.href
 if(!urls.includes(key))return
 event.respondWith((async()=>{
 const cache=await caches.open(shell)
 return (await cache.match(key))||fetch(req)
 })())
})
