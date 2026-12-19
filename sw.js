const C = 'turftrack-v2';

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(C).then(c => c.addAll([
      './',
      './index.html',
      './manifest.json',
      './icon.png'
    ])).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  if (e.request.method === 'GET') {
    e.respondWith(
      fetch(e.request).catch(() => caches.match(e.request))
    );
  }
});

self.addEventListener('push', e => {
  let data = {};

  if (e.data) {
    try {
      data = e.data.json();
    } catch {
      data = { body: e.data.text() };
    }
  }

  e.waitUntil(
    self.registration.showNotification(
      data.title || 'TurfTrack',
      {
        body: data.body || 'Your lawn update is ready.',
        icon: './icon.png',
        badge: './icon.png',
        tag: data.tag || 'turftrack-update'
      }
    )
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();

  e.waitUntil(
    self.clients.openWindow(self.registration.scope)
  );
});
