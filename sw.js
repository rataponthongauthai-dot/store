// ver 86aabbf200
const C='store-86aabbf200', F=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
// หน้าแอป: มีเน็ตใช้ของใหม่ทันที (อัปเดตอัตโนมัติ) ไม่มีเน็ตใช้ที่เก็บไว้
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET') return;
  if(e.request.mode==='navigate'){
    e.respondWith(Promise.race([fetch(e.request).then(r=>{ if(r.ok){ const c=r.clone(); caches.open(C).then(x=>x.put('index.html',c)); } return r; }), new Promise((_,rej)=>setTimeout(rej,4000))])
      .catch(()=>caches.match('index.html'))); return; }
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))); });
