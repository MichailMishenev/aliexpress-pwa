const ICON_URL = '/icon-192x192.png';
const DEFAULT_TAG = 'aliexpress-clone';

// Файл подключается двумя способами:
// 1. в production — через importScripts внутрь Workbox-воркера vite-plugin-pwa;
// 2. в dev — как самостоятельный service worker.
// Поэтому здесь только обработчики уведомлений, без install/activate:
// жизненным циклом воркера управляет Workbox.

self.addEventListener('message', function(event) {
  const data = event.data;

  if (!data || data.type !== 'SHOW_NOTIFICATION') return;

  const { title, body, url = '/', tag } = data;

  event.waitUntil(
    self.registration.showNotification(title || 'AliExpress Clone', {
      body: body || '',
      icon: ICON_URL,
      badge: ICON_URL,
      tag: tag || DEFAULT_TAG,
      data: { url: url },
      vibrate: [200, 100, 200]
    })
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();

  const targetUrl =
    (event.notification.data && event.notification.data.url) || '/';

  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then(function(clientList) {
        for (const client of clientList) {
          if ('focus' in client) {
            if ('navigate' in client && client.url !== targetUrl) {
              client.navigate(targetUrl);
            }
            return client.focus();
          }
        }

        return self.clients.openWindow(targetUrl);
      })
  );
});