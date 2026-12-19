const SHELL='kanto-pwa-shell-v6-2-5', IMAGES='kanto-pwa-images-v1';
const assets=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('kanto-pwa-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate' && u.origin===self.location.origin){e.respondWith(fetch(r).catch(()=>caches.match('./index.html')));return;}
 if(u.origin===self.location.origin){e.respondWith(caches.match(r).then(v=>v||fetch(r)));return;}
 if(u.hostname==='raw.githubusercontent.com' && r.destination==='image'){e.respondWith((async()=>{const c=await caches.open(IMAGES);const v=await c.match(r);if(v && (r.mode!=='cors'||v.type!=='opaque'))return v;const fresh=await fetch(r);if(fresh.ok||fresh.type==='opaque'){try{await c.put(r,fresh.clone());}catch(_) {}}return fresh;})());}
});