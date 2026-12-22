// Service worker: sve datoteke aplikacije spremaju se za rad bez interneta.
const CACHE = 'tijelo3d-v32';
const FILES = ['./', './index.html', './manifest.webmanifest', './fonts.css', './anat.json', './parts_m.json', './parts_f.json', './body_m.js', './body_f.js',
  './lib/three.module.min.js', './lib/addons/loaders/GLTFLoader.js', './lib/addons/utils/BufferGeometryUtils.js', './lib/addons/controls/OrbitControls.js',
  './lib/addons/libs/meshopt_decoder.module.js', './icon-192.png', './icon-512.png', './privatnost.html', './uvjeti.html', './licence.html'];
// sličice kartica: spremaju se u pozadini, ne zadržavaju instalaciju
const SLIKE = [];
for (const x of ['m', 'f']) {
  for (const i of 'brada,nagib,podizac,scm,rotacija,ramena,kruzenje,lopatice,veslanje,ypod,vrot,vrata,torakalna,macka,pasptica,most,buba,plank,fleksor,cucanj,pregib,loza,list,prsti,piriformis,bocni,sklek,sklekl,triceps,ekst,flx,odmicanje,celjust,zatiljak,disanje,zidcucanj,iskorak,koljeno,kvadriceps,gleznjevi,rucnik,lopticastopalo,leptir,koljenaprsa,dijete,kobra,izometrija,njihalo,andjeo,zapesce,stisak,cekic'.split(',')) SLIKE.push(`./img/v/${i}_${x}_0.webp`, `./img/v/${i}_${x}_1.webp`);
  for (const i of 'vrat,ramena,gornja,donja,kukovi,koljena,stopala,ruke,celjust'.split(',')) SLIKE.push(`./img/v/p_${i}_${x}.webp`);
}
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => { SLIKE.forEach(u => c.add(u).catch(() => {})); })).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const c = res.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); }
    return res;
  }).catch(() => r)));
});
