const CACHE='spotifeur-shell-v14';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('spotifeur-shell-')&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);
 const isAppPage=event.request.mode==='navigate'||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/sw.js');
 if(isAppPage){
  event.respondWith((async()=>{
   try{
    const fresh=await fetch(event.request,{cache:'no-store'});
    if(fresh&&fresh.ok){const copy=fresh.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return fresh;
   }catch(error){return (await caches.match(event.request))||(await caches.match('./index.html'));}
  })());
  return;
 }
 event.respondWith((async()=>{
  const cached=await caches.match(event.request);
  if(cached)return cached;
  try{
   const response=await fetch(event.request);
   if(response&&response.ok&&url.origin===self.location.origin)caches.open(CACHE).then(cache=>cache.put(event.request,response.clone()));
   return response;
  }catch(error){return caches.match('./index.html');}
 })());
});