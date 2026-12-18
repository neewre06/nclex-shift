/* NCLEX Shift · offline and Home Screen support (R44.4; R45.0 build).
   Opened from a web address, the app saves itself on this device so it works offline afterwards.
   Opened from a file (file://), nothing here runs: the app works exactly as before. */
(function (root) {
  var nav = root.navigator || {}, ua = nav.userAgent || '';
  var S = {
    web: /^https?:$/.test(root.location.protocol),
    sw: 'serviceWorker' in nav,
    ios: /iPad|iPhone|iPod/.test(ua) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1),
    standalone: nav.standalone === true || !!(root.matchMedia && root.matchMedia('(display-mode: standalone)').matches),
    have: 0, total: 0, ready: false, waiting: false, canInstall: false, persisted: null, error: ''
  };
  var reg = null, prompt = null, updating = false;
  function emit() { try { root.dispatchEvent(new CustomEvent('offline-change')); } catch (e) { /* old browser */ } }
  function ask(worker) {
    if (!worker || typeof MessageChannel === 'undefined') return;
    var ch = new MessageChannel();
    ch.port1.onmessage = function (e) { var d = e.data || {}; S.have = d.have || 0; S.total = d.total || 0; S.ready = !!d.total && d.have === d.total; emit(); };
    worker.postMessage('status', [ch.port2]);
  }
  function check() { if (reg) ask(reg.active || reg.waiting || reg.installing); }
  function setup() {
    var l = document.createElement('link'); l.rel = 'manifest'; l.href = 'manifest.webmanifest'; document.head.appendChild(l);
    root.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; S.canInstall = true; emit(); });
    root.addEventListener('appinstalled', function () { prompt = null; S.canInstall = false; S.installed = true; emit(); });
    if (nav.storage && nav.storage.persist) nav.storage.persist().then(function (p) { S.persisted = p; emit(); }, function () {});
    if (!S.sw) return;
    nav.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' }).then(function (r) {
      reg = r;
      if (r.waiting && nav.serviceWorker.controller) S.waiting = true;
      r.addEventListener('updatefound', function () {
        var n = r.installing; if (!n) return;
        n.addEventListener('statechange', function () {
          if (n.state === 'installed' && nav.serviceWorker.controller) { S.waiting = true; emit(); }
          if (n.state === 'activated' || n.state === 'installed') check();
        });
      });
      check(); emit();
    }, function (e) { S.error = String(e && e.message || e); emit(); });
    nav.serviceWorker.addEventListener('controllerchange', function () { if (updating) { updating = false; root.location.reload(); } else check(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && reg) reg.update().catch(function () {}); });
  }
  if (S.web) setup();
  root.OFFLINE = {
    state: S,
    /* iPhone downloads open a preview you can get stuck in, so files go through the Share sheet there. */
    useShare: function () { return S.ios && !!(nav.share && nav.canShare); },
    install: function () {
      if (!prompt) return Promise.resolve(false);
      var p = prompt; prompt = null; S.canInstall = false; emit();
      return p.prompt().then(function () { return p.userChoice; }).then(function (c) { return c && c.outcome === 'accepted'; }, function () { return false; });
    },
    update: function () { if (reg && reg.waiting) { updating = true; reg.waiting.postMessage('skip'); return true; } return false; },
    refresh: check
  };
})(window);
