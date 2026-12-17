// Service worker: mostra as notificações "PRONTO: MESA 5" e, ao tocar nelas,
// traz o app do restaurante para a frente (ou abre de novo) já com o alerta grande.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './#garcom';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => 'focus' in x);
    if (c) return c.focus();
    return self.clients.openWindow(url);
  }));
});
