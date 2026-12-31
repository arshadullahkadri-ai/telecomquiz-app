const CACHE='telecomquiz-v12';
const FILES=['./','index.html','TelecomquizArena.html','telecom_quiz_game-5.html','manifest.json','learn.html','quiz.html','learn-data.js','learn-d1.js','learn-d2.js','learn-d9.js','learn-d4.js','learn-h12.js','icon-192.png','icon-512.png','icon-maskable-512.png',...Array.from({length:57},(_,i)=>'p-'+String(i+5).padStart(2,'0')+'.jpg')];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('telecomquiz-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// Online: newest file. Offline: saved copy.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
