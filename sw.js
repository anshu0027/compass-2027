const C='compass2027-v10';
const A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='meta27').map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
async function remind(){
 const c=await caches.open('meta27'),r=await c.match('./meta.json');if(!r)return;
 const m=await r.json(),now=Date.now();
 if(!m.on||!m.lb||now-new Date(m.lb)<7*864e5||(m.n&&now-m.n<864e5))return;
 await self.registration.showNotification('Time to back up your 2027 plan',{body:'Tap to open the app and share your backup.',icon:'icon-192.png',badge:'icon-192.png',tag:'backup'});
 m.n=now;await c.put('./meta.json',new Response(JSON.stringify(m)));
}
self.addEventListener('periodicsync',e=>{if(e.tag==='backup-reminder')e.waitUntil(remind())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./index.html#more')}))});
