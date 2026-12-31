/* 푸시 알림 전용. 화면 파일은 저장하지 않아 항상 최신 앱이 열린다. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'한장희국어',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:'a'+(d.id||'')}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
  e.waitUntil((async()=>{const w=await self.clients.matchAll({type:'window',includeUncontrolled:true});const c=w.find(x=>x.url.startsWith(self.registration.scope));
    if(c){await c.focus();return}await self.clients.openWindow(self.registration.scope)})())});
