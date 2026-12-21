// Service worker: sve datoteke aplikacije spremaju se za rad bez interneta.
const CACHE = 'tijelo3d-v26';
const FILES = ['./', './index.html', './manifest.webmanifest', './fonts.css', './anat.json', './parts_m.json', './parts_f.json', './body_m.js', './body_f.js',
  './lib/three.module.min.js', './lib/addons/loaders/GLTFLoader.js', './lib/addons/utils/BufferGeometryUtils.js', './lib/addons/controls/OrbitControls.js',
  './lib/addons/libs/meshopt_decoder.module.js', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return res;
  }).catch(() => r)));
});
