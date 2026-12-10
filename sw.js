self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Agenda',{body:'Novo agendamento ou pedido de alteração. Toque para abrir.',tag:'agenda',renotify:true,vibrate:[200,100,200],requireInteraction:true})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const w=l.find(c=>c.url.includes('admin.html'));return w?w.focus():clients.openWindow('admin.html')}))});
