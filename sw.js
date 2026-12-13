const C='hsk-th-v41';
const CORE=['./','./index.html','./data.json','./read.json','./mywords.json','./conv.json','./tw.json','./sbank.json','./wx.json','./songs.json','./creator.jpg','./comp.json','./lang/en.json','./lang/de.json','./lang/vi.json','./charpy.json','./extra.json','./hanzi-writer.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png',...Array.from({length:64},(_,i)=>`./hw/${i}.json`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(e.request.url.includes('version.json')){e.respondWith(fetch(e.request,{cache:'no-store'}));return}
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit)))});
