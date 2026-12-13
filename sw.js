const C='hsk-th-v49';
const CORE=['./','./index.html','./data.json','./read.json','./mywords.json','./conv.json','./tw.json','./sbank.json','./wx.json','./songs.json','./creator.jpg','./comp.json','./lang/en.json','./lang/de.json','./lang/vi.json','./charpy.json','./extra.json','./hanzi-writer.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png',...Array.from({length:64},(_,i)=>`./hw/${i}.json`)];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;if(e.request.url.includes('version.json')){e.respondWith(fetch(e.request,{cache:'no-store'}));return}
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit)))});
self.addEventListener('push',e=>{let j={};try{j=e.data?e.data.json():{}}catch(_){}const d=j.data||j.notification||j||{};const title=d.title||'ศัพท์จีน';
 e.waitUntil(Promise.all([self.registration.showNotification(title,{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.kind==='chat'?'chat-'+(d.from||''):(d.kind||'hsk'),renotify:true,requireInteraction:d.kind==='call',data:{kind:d.kind||'',from:d.from||''}}),
  (self.navigator&&self.navigator.setAppBadge)?self.navigator.setAppBadge(1).catch(()=>{}):Promise.resolve()]))});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};const url=self.registration.scope+'?open='+encodeURIComponent(d.kind||'')+'&from='+encodeURIComponent(d.from||'');
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.postMessage({type:'hsk-open',kind:d.kind,from:d.from});return c.focus()}}return self.clients.openWindow(url)}))});
