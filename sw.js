'use strict';

// Bump the version whenever a precached file changes.
const scope = new URL(self.registration.scope);
const prefix = 'physics-router:' + scope.pathname + ':';
const cacheName = prefix + '2026-12-12-4';
const assetNames = [
  'fonts/inter.woff2', 'js/illustrations.js', 'js/models.js',
  'index.html', 'css/style.css', 'js/breakdowns.js', 'js/knowledge-base.js',
  'js/live-lookup.js', 'js/views.js', 'js/question-bank.js', 'js/main.js', 'manifest.json', 'favicon.svg',
  'icons/router-192.png', 'icons/router-512.png'
];
const assetURLs = new Set(assetNames.map(name => new URL(name,scope).href));
const indexURL = new URL('index.html',scope).href;

self.addEventListener('install',event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([...assetURLs].map(url => new Request(url,{cache:'reload'})));
  })());
});

self.addEventListener('activate',event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== scope.origin) return;
  url.search = '';
  url.hash = '';
  const entry = url.href === scope.href || url.href === indexURL;
  const key = event.request.mode === 'navigate' && entry ? indexURL : url.href;
  if (!assetURLs.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(key)) || fetch(event.request);
  })());
});
