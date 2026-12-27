/* Saves the game on the device so it opens offline. Online, it fetches the newest version first. */
const C='fossilbay-4';self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./", "index.html", "icon.png", "manifest.webmanifest", "three.min.js", "base.js", "dino.js", "species.js", "world.js", "models.js", "sound.js", "game.js", "roars.mp3", "valley.mp3", "nature.mp3"])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
