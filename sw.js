// sw.js — LifeOS Service Worker v3.5.1
// Scope: /LifeOS-v2/ (GitHub Pages)

const CACHE_NAME = 'lifeos-v3.5.1';

const ASSETS = [
  '/LifeOS-v2/',
  '/LifeOS-v2/index.html',
  '/LifeOS-v2/manifest.json',
  '/LifeOS-v2/icon-192.png',
  '/LifeOS-v2/icon-512.png',
  '/LifeOS-v2/css/variables.css',
  '/LifeOS-v2/css/layout.css',
  '/LifeOS-v2/css/components.css',
  '/LifeOS-v2/js/foundation/logger.js',
  '/LifeOS-v2/js/foundation/eventbus.js',
  '/LifeOS-v2/js/foundation/schema.js',
  '/LifeOS-v2/js/foundation/perf.js',
  '/LifeOS-v2/js/data/dataprotection.js',
  '/LifeOS-v2/js/data/store.js',
  '/LifeOS-v2/js/system/dailyreset.js',
  '/LifeOS-v2/js/system/lifecycle.js',
  '/LifeOS-v2/js/system/audio.js',
  '/LifeOS-v2/js/system/charts.js',
  '/LifeOS-v2/js/system/accessibility.js',
  '/LifeOS-v2/js/system/ui.js',
  '/LifeOS-v2/js/system/backupstatus.js',
  '/LifeOS-v2/js/system/interactionmonitor.js',
  '/LifeOS-v2/js/features/badges.js',
  '/LifeOS-v2/js/features/exportreminder.js',
  '/LifeOS-v2/js/features/notifications.js',
  '/LifeOS-v2/js/features/onboarding.js',
  '/LifeOS-v2/js/sections/dashboard.js',
  '/LifeOS-v2/js/sections/study.js',
  '/LifeOS-v2/js/sections/habits.js',
  '/LifeOS-v2/js/sections/workout.js',
  '/LifeOS-v2/js/sections/health.js',
  '/LifeOS-v2/js/sections/reports.js',
  '/LifeOS-v2/js/sections/profile.js',
  '/LifeOS-v2/js/app.js',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(response => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => caches.match('/LifeOS-v2/index.html'));
    })
  );
});
