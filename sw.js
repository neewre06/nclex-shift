/* NCLEX Shift service worker · v0.54-R46.1. Generated with the build: it lists every file the app uses,
   so the whole app, every card picture included, is saved on the device at the first open. */
var VERSION = 'v0.54-R46.1';
var CACHE = 'nclex-shift-' + VERSION;
var FILES = ["index.html","app.js","backup.js","bundles.js","cases.js","cases_ranka.js","cases_rankb.js","cases_rankc.js","cases_rankd.js","cases_sipc.js","commissions.js","connection.js","content.js","corrections.js","engine.js","guide.js","hy_art.js","hy_art_b01.js","hy_art_b02.js","hy_art_b03.js","hy_art_b04.js","hy_art_b05.js","hy_art_b06.js","hy_art_b07.js","hy_art_b08.js","hy_art_b09.js","hy_art_b10.js","hy_art_b11.js","hy_art_b12.js","hy_art_b13.js","hy_art_b14.js","hy_art_b15.js","hy_art_b16.js","hy_art_b17.js","hy_art_b18.js","hy_art_b19.js","hy_art_b20.js","hy_art_b21.js","hy_art_b22.js","hy_art_b23.js","hy_art_b24.js","hy_art_b25.js","hy_art_b26.js","hy_art_b27.js","hy_art_b28.js","hy_art_b29.js","hy_art_b30.js","hy_art_b31.js","hy_art_b32.js","hy_art_b33.js","hy_art_b34.js","hy_art_b35.js","hy_art_b36.js","hy_art_b37.js","hy_art_b38.js","hy_art_b39.js","hy_art_b40.js","hy_art_b41.js","hy_art_b42.js","hy_art_b43.js","hy_art_b44.js","hy_art_b45.js","hy_art_b46.js","hy_art_b47.js","hy_art_b48.js","hy_art_b49.js","hy_art_b50.js","hy_art_b51.js","hy_art_b52.js","hy_art_b53.js","hy_art_b54.js","hy_art_b55.js","hy_art_b56.js","hy_art_b57.js","hy_art_b58.js","hy_art_b59.js","hy_art_b60.js","hy_art_b61.js","hy_art_b62.js","hy_art_b63.js","hy_art_b64.js","hy_art_b65.js","hy_art_b66.js","hy_art_b67.js","hy_art_b68.js","hy_art_b69.js","hy_art_b70.js","hy_cards.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","manifest.webmanifest","nurse.js","offline.js","orientation.js","pearl_text.js","pearls.js","pocket.js","ready.js","recall.js","registry.js","release.js","skills.js","sprints.js","styles.css","tags.js"];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); }));
  }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('nclex-shift-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('message', function (e) {
  if (e.data === 'skip') { self.skipWaiting(); return; }
  if (e.data === 'status' && e.ports && e.ports[0]) {
    var port = e.ports[0];
    caches.open(CACHE).then(function (c) { return Promise.all(FILES.map(function (f) { return c.match(f); })); })
      .then(function (hits) { port.postMessage({ version: VERSION, total: FILES.length, have: hits.filter(Boolean).length }); });
  }
});
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(r, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      if (r.mode === 'navigate') return c.match('index.html').then(function (i) { return i || fetch(r); });
      return fetch(r);
    });
  }));
});
