// The app itself and any surah text you opened stay available offline. Audio always streams.
const C='wirdi-13',SHELL=['./','index.html','style.css','gl.js','logo.js','data.js','days.js','app.js','manifest.webmanifest','icons/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const keep=async res=>{if(res.ok||res.type==='opaque'){const c=await caches.open(C);await c.put(r,res.clone())}return res};
 if(u.origin===location.origin)e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))));
 else if(/^(api\.quran\.com|api\.qurancdn\.com|fonts\.(googleapis|gstatic)\.com)$/.test(u.hostname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)));});
