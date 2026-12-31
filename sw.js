/* Prima la rete, così gli aggiornamenti arrivano subito; senza rete usa la copia salvata. */
const C='micky-gp-1',F=['./','index.html','three.min.js','manifest.webmanifest','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('micky-gp-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
const net=r=>fetch(r).then(a=>{if(a.ok){const b=a.clone();caches.open(C).then(c=>c.put(r,b))}return a});
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 if(/^fonts\.g/.test(u.host)||u.pathname.endsWith('three.min.js'))e.respondWith(caches.open(C).then(c=>c.match(r)).then(m=>m||net(r)));
 else if(u.origin==location.origin)e.respondWith(net(r).catch(()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true}))))});
