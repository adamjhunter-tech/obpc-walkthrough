const CACHE='obpc-walkthrough-v3';
const ASSETS=["./", "index.html", "three.min.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "tiles/abstract-figurative.webp", "tiles/abstract-portray.webp", "tiles/artdeco-streamline.webp", "tiles/colorpoint-cloud.webp", "tiles/element-galaxy.webp", "tiles/formation-regiment.webp", "tiles/homepage-search.webp", "tiles/homepage-wireframe.webp", "tiles/hypnotic-soothing.webp", "tiles/linea.webp", "tiles/reverb-carob.webp", "tiles/universe-aurora.webp", "tiles/veritas-coldhard.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok&&/fonts\.(googleapis|gstatic)\.com/.test(e.request.url)){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit)))});
