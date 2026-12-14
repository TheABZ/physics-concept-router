'use strict';

// Bump the version here and in index.html when precached files change.
const scope = new URL(self.registration.scope);
const legacyPrefix = 'physics-router:' + scope.pathname + ':';
const cacheName = 'pcr-v2.2.0';
const assetNames = [
  'js/lab-plotter.js', 'js/cheatsheet-generator.js',
  'js/math-render.js', 'js/interactive-diagrams.js', 'vendor/katex/katex.min.css', 'vendor/katex/katex.min.js',
  ...['AMS-Regular','Caligraphic-Bold','Caligraphic-Regular','Fraktur-Bold','Fraktur-Regular','Main-Bold','Main-BoldItalic','Main-Italic','Main-Regular','Math-BoldItalic','Math-Italic','SansSerif-Bold','SansSerif-Italic','SansSerif-Regular','Script-Regular','Size1-Regular','Size2-Regular','Size3-Regular','Size4-Regular','Typewriter-Regular'].map(name=>'vendor/katex/fonts/KaTeX_'+name+'.woff2'),
  'css/companion.css', 'js/auth.js', 'js/dashboard.js', 'js/revision.js', 'js/cbt-engine.js', 'js/calculator.js', 'js/curator-admin.js',
  'fonts/inter.woff2', 'js/illustrations.js', 'js/models.js',
  'index.html', 'css/style.css', 'js/breakdowns.js', 'js/knowledge-base.js',
  'js/live-lookup.js', 'js/views.js', 'js/question-bank.js', 'js/prompt-engine.js', 'js/ai-tutor.js',
  'js/unilag-vault.js', 'js/edits.js', 'js/publications.js', 'js/about.js', 'js/main.js', 'manifest.json',
  'assets/abz-brand-logo.png', 'assets/gabriel.jpg', 'icons/router-192.png'
];
const assetURLs = new Set(assetNames.map(name => new URL(name,scope).href));
const portraitURL = new URL('assets/gabriel.jpg',scope).href;
const indexURL = new URL('index.html',scope).href;

self.addEventListener('install',event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([...assetURLs].map(url => new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Other GitHub Pages projects can share this origin.
    await Promise.all(keys.map(async key => {
      if (key === cacheName) return;
      if (key.startsWith(legacyPrefix) ||
          (key.startsWith('pcr-v') && await caches.match(indexURL,{cacheName:key}))) {
        await caches.delete(key);
      }
    }));
    await self.clients.claim();
  })());
});

async function networkFirst(event,key) {
  const response = await fetch(event.request,{cache:'reload'}).catch(() => null);
  if (response?.status === 200) {
    const copy = response.clone();
    event.waitUntil(caches.open(cacheName).then(cache => cache.put(key,copy))
      .catch(() => { /* A storage failure should not block an online visit. */ }));
  }
  // Preserve the last working copy during outages and failed deployments.
  const asset = response?.ok ? response : (await caches.match(key,{cacheName})) || response;
  if (!asset) return Response.error();
  // Prevent rapid reloads from reusing scripts and styles in the browser's
  // memory cache without consulting this worker.
  if (key === indexURL || !asset.ok) return asset;
  const headers = new Headers(asset.headers);
  headers.set('Cache-Control','no-store');
  return new Response(asset.body,{status:asset.status,statusText:asset.statusText,headers});
}

self.addEventListener('fetch',event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  // Keep the original request for the network, but share one offline copy
  // across asset versions, hash routes and query parameters.
  url.search = '';
  url.hash = '';
  const key = url.href === scope.href ? indexURL : url.href;
  // Refresh the creator photo independently of app releases.
  if (key === portraitURL || /\.(html|js|css)$/.test(key)) {
    event.respondWith(networkFirst(event,key));
    return;
  }
  if (!assetURLs.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return (await cache.match(key)) || fetch(event.request);
  })());
});
