// Network-first: свежая версия приложения важнее кеша, кеш нужен только при отсутствии сети.
// Базовый путь берётся из scope регистрации, поэтому работает и в корне домена, и в подпапке.
const CACHE_NAME = 'astana-party-v2';
const BASE = new URL(self.registration.scope).pathname;
const OFFLINE_FALLBACK = BASE + 'index.html';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll([BASE, OFFLINE_FALLBACK]))
      .catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Чужие домены (Telegram, Firebase, тайлы карты) и API не трогаем.
  if (url.origin !== self.location.origin || url.pathname.startsWith(BASE + 'api/')) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => (await caches.match(request)) || (request.mode === 'navigate' ? caches.match(OFFLINE_FALLBACK) : undefined) || Response.error())
  );
});

self.addEventListener('push', (event) => {
  if (!event.data) return;
  try {
    const data = event.data.json();
    event.waitUntil(
      self.registration.showNotification(data.title || 'Astana Party', {
        body: data.body || 'Новое уведомление от Astana Party',
        tag: data.tag || 'astana-party-notification',
        requireInteraction: data.requireInteraction || false,
        data: data.data || {},
      })
    );
  } catch (error) {
    console.error('Push notification error:', error);
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(BASE);
    })
  );
});
