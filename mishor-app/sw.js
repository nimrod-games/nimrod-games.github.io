// keeps the game working offline and always tries the newest version first.
// It only touches the game's own files, so other projects on the site (like /drums) are left alone.
const CACHE='mishor-v4',BASE=new URL('./',self.location).pathname,MINE=['','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(f=>BASE+f);
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','index.html','icon-192.png','icon-512.png','manifest.webmanifest'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('mishor-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){if(!MINE.includes(u.pathname))return;e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(k=>k.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  if(u.hostname==='cdn.jsdelivr.net'&&u.pathname.includes('/mqtt@')){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(k=>k.put(r,c));return res})))}});
