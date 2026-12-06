const CACHE='solitaer-pb-shell-v5';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 for(const path of ['./','./icon.png','./app.webmanifest','./Solitaer.html']){
 const resp=await fetch(path,{cache:'reload'});if(!resp.ok||resp.redirected)throw Error('Spiel nicht verfügbar');
 await cache.put(path,resp)}
 await self.skipWaiting()
})()));
self.addEventListener('activate',ev=>ev.waitUntil(Promise.all([...['v2','v3','v4'].map(v=>caches.delete('solitaer-pb-shell-'+v)),self.clients.claim()])));
self.addEventListener('fetch',ev=>{
 const url=new URL(ev.request.url);
 if(ev.request.method!=='GET'||url.origin!==self.location.origin)return;
 ev.respondWith(fetch(ev.request).catch(async()=>await caches.match(ev.request)||(ev.request.mode==='navigate'?await caches.match('./'):null)||Response.error()))
});
