// Woklume's portal adapter (same calls as Shadow Thread's src/platform.js, tested on the portals, plus Yandex RSYA rewarded
// ads on our own site cipherrootsoftware.com — matching ZeroGol's proven ownRewarded() flow).
// The page sets window.WK_PLATFORM (web | yandex | crazygames | pixidus | facebook) and loads that portal's SDK <script>;
// Facebook Instant Games: window.WK_FB_REWARDED_ID = the rewarded placement from Monetization Manager (empty: no ads).
// Tools/web_portals.py writes one folder per portal. Without an SDK every call is a no-op, so the game never waits on one.
(function () {
  var NAME = window.WK_PLATFORM || new URLSearchParams(location.search).get('platform') || 'web';
  var sdk = null, booted = false, ad = false, hidden = false, away = false, lastObj = '', lastLate = '';
  function safe(fn) { try { var r = fn(); return r && r.then ? r.catch(function (e) { console.warn('[portal]', NAME, e); }) : r; } catch (e) { console.warn('[portal]', NAME, e); } }
  function wait(p, ms) { return Promise.race([p, new Promise(function (r) { setTimeout(function () { r(undefined); }, ms); })]); }

  // ---- sound: silence every Web AudioContext while an ad plays or the tab is hidden/blurred
  var ctxs = [], AC = window.AudioContext || window.webkitAudioContext;
  function silent() { return ad || hidden || away; }
  if (AC) {
    var Wrapped = function (o) {
      var c = o ? new AC(o) : new AC(), resume = c.resume.bind(c);
      c.resume = function () { return silent() ? Promise.resolve() : resume(); };
      ctxs.push(c); return c;
    };
    Wrapped.prototype = AC.prototype; window.AudioContext = window.webkitAudioContext = Wrapped;
  }
  function sound() {
    ctxs.forEach(function (c) {
      try { if (c.state !== 'closed') { var p = silent() ? c.suspend() : c.resume(); if (p && p.catch) p.catch(function () { }); } }
      catch (e) { /* not started yet */ }
    });
  }
  document.addEventListener('visibilitychange', function () { hidden = document.hidden; sound(); });
  window.addEventListener('blur', function () { away = true; sound(); });
  function back() { if (away) { away = false; sound(); } }
  window.addEventListener('focus', back); window.addEventListener('pointerdown', back, true); window.addEventListener('keydown', back, true);

  function lateReward() {
    if (!lastObj || !lastLate) return;
    try {
      if (typeof SendMessage === 'function') SendMessage(lastObj, lastLate, '');
      else if (window.wkUnity) window.wkUnity.SendMessage(lastObj, lastLate, '');
    } catch (e) { console.warn('[portal]', e); }
  }

  // ---- our own site: Yandex Advertising Network (RSYA) rewarded units (only served on the approved domain)
  var OWN = NAME === 'web' && (/(^|\.)cipherrootsoftware\.com$/.test(location.hostname) || !!window.WK_ODUL_TEST);
  var RTB = { desktop: 'R-A-20030613-5', touch: 'R-A-20030613-6' }, rtb = null;
  // Inside the game window on cipherrootsoftware.com/games/woklume, the ad belongs to the parent page (same origin).
  var HOST = window;
  try { if (OWN && window.parent !== window && window.parent.yaContextCb) HOST = window.parent; } catch (e) { /* foreign page */ }

  function loadRtb() {
    if (rtb) return rtb;
    if (HOST !== window) {
      rtb = new Promise(function (ok) {
        HOST.yaContextCb.push(function () { ok(true); });
        setTimeout(function () { ok(false); }, 4000);
      }).then(function (v) { if (!v) rtb = null; return v; });
      return rtb;
    }
    window.yaContextCb = window.yaContextCb || [];
    rtb = new Promise(function (ok) {
      window.yaContextCb.push(function () { ok(true); });
      var existing = document.querySelector('script[src*="yandex.ru/ads/system/context.js"]');
      if (existing) { setTimeout(function () { if (!(window.Ya && window.Ya.Context && window.Ya.Context.AdvManager)) ok(false); }, 5000); return; }
      var s = document.createElement('script');
      s.src = 'https://yandex.ru/ads/system/context.js'; s.async = true;
      s.onerror = function () { rtb = null; ok(false); };
      document.head.appendChild(s);
      setTimeout(function () { if (!(window.Ya && window.Ya.Context && window.Ya.Context.AdvManager)) { rtb = null; ok(false); } }, 8000);
    });
    return rtb;
  }

  function ownRewarded(start, end) {
    var c = document.getElementById('unity-canvas'), paid = false, failed = false, over = false, seen = false, clear = 0, t0 = performance.now(), poll = 0;
    function covered() {
      if (HOST !== window) {
        var F = window.frameElement;
        if (!F) return false;
        var r = F.getBoundingClientRect(), t = Math.max(r.top, 0), b = Math.min(r.bottom, HOST.innerHeight);
        var q = b > t ? HOST.document.elementFromPoint((r.left + r.right) / 2, (t + b) / 2) : F;
        return !!q && q !== F && !q.contains(F);
      }
      var e = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
      return !!e && e !== c && e !== document.body && e !== document.documentElement;
    }
    function finish() { if (over) return; over = true; clearInterval(poll); end(paid); }
    // The RSYA rewarded unit has no close callback: it is over once the game canvas is uncovered again.
    poll = setInterval(function () {
      if (covered()) { clear = 0; if (!seen) { seen = true; start(); } return; }
      if (seen || paid || failed) { if (++clear >= (paid || failed ? 2 : 8)) finish(); }
      else if (performance.now() - t0 > 15000) finish();
    }, 250);
    // Free pointer lock so the player can interact with / close the ad immediately on desktop.
    try { if (document.pointerLockElement && document.exitPointerLock) document.exitPointerLock(); } catch (e) { }
    // A full screen iframe would hide an ad drawn on the parent page around it.
    var out = null;
    try {
      if (HOST !== window && HOST.document.fullscreenElement && HOST.document.exitFullscreen)
        out = HOST.document.exitFullscreen().catch(function () { });
    } catch (e) { }
    Promise.resolve(out).then(loadRtb).then(function (ok) {
      var m = ok && HOST.Ya && HOST.Ya.Context && HOST.Ya.Context.AdvManager;
      if (!m) { failed = true; return; }
      var p = m.getPlatform && m.getPlatform() === 'desktop' ? 'desktop' : 'touch';
      try { if (m.destroy) m.destroy({ blockId: RTB[p] }); } catch (e) { /* first call */ }
      m.render({
        blockId: RTB[p],
        type: 'rewarded',
        platform: p,
        onRewarded: function (yes) { if (!yes) { failed = true; return; } if (paid) return; paid = true; if (over) lateReward(); },
        onError: function (x) { console.warn('[portal] ad', x && x.type, x && x.code); if (!x || x.type !== 'warning') failed = true; }
      }, function () { failed = true; });
    }).catch(function (e) { console.warn('[portal]', e); failed = true; });
  }

  // Up before the game starts (it reads the language at start). Never blocks for long: a slow SDK is skipped.
  function preInit() {
    if (OWN) return Promise.resolve(); // RSYA script loads lazily on first ad request so startup stays fast
    if (NAME === 'yandex' && window.YaGames) {
      return wait(window.YaGames.init(), 8000).then(function (s) { if (s) sdk = s; });
    }
    if (NAME === 'crazygames' && window.CrazyGames && window.CrazyGames.SDK) {
      var s = window.CrazyGames.SDK;
      return wait(s.init().then(function () { return true; }), 5000).then(function (ok) {
        if (ok) { sdk = s; safe(function () { sdk.game.loadingStart(); }); }
      });
    }
    if (NAME === 'facebook' && window.FBInstant) {
      // first call of all on Facebook; its loading screen stays up until startGameAsync (loadingDone)
      return wait(window.FBInstant.initializeAsync().then(function () { return true; }), 8000).then(function (ok) { if (ok) sdk = window.FBInstant; });
    }
    if (NAME === 'pixidus' && window.Pixidus && window.Pixidus.ready) {
      // the SDK only answers inside the Pixidus page: never wait for it forever
      return wait(window.Pixidus.ready(), 4000).then(function (ctx) { if (ctx && window.Pixidus.SDK) sdk = window.Pixidus.SDK; });
    }
    return Promise.resolve();
  }

  window.WKPortal = {
    name: NAME,
    preInit: preInit,
    lang: function () {
      if (NAME === 'yandex' && sdk && sdk.environment && sdk.environment.i18n) return sdk.environment.i18n.lang || '';
      return '';
    },
    // the game's download / start progress (0..1): Facebook shows it on its own loading screen
    progress: function (p) {
      if (NAME === 'facebook' && sdk) safe(function () { sdk.setLoadingProgress(Math.min(99, Math.round(p * 100))); });
    },
    loadingDone: function () {
      booted = true;
      if (OWN) loadRtb(); // warm up RSYA in the background once the restaurant has loaded
      if (!sdk) return;
      if (NAME === 'facebook') { safe(function () { sdk.setLoadingProgress(100); return sdk.startGameAsync(); }); return; }
      if (NAME === 'crazygames') safe(function () { sdk.game.loadingStop(); });
      else if (NAME === 'yandex') safe(function () { sdk.features.LoadingAPI && sdk.features.LoadingAPI.ready(); });
    },
    gameplayStart: function () {
      if (!sdk) return;
      if (NAME === 'pixidus') safe(function () { sdk.analytics.logEvent('gameplay_start', {}); });
      else if (NAME === 'crazygames') safe(function () { sdk.game.gameplayStart(); });
      else if (NAME === 'yandex') safe(function () { sdk.features.GameplayAPI && sdk.features.GameplayAPI.start(); });
    },
    gameplayStop: function () {
      if (!sdk) return;
      if (NAME === 'pixidus') safe(function () { sdk.analytics.logEvent('gameplay_stop', {}); });
      else if (NAME === 'crazygames') safe(function () { sdk.game.gameplayStop(); });
      else if (NAME === 'yandex') safe(function () { sdk.features.GameplayAPI && sdk.features.GameplayAPI.stop(); });
    },
    hasRewarded: function () {
      if (OWN) return true;
      if (NAME === 'facebook') return !!sdk && !!window.WK_FB_REWARDED_ID && typeof sdk.getRewardedVideoAsync === 'function';
      return !!sdk && ['crazygames', 'yandex', 'pixidus'].indexOf(NAME) >= 0;
    },
    // resolves true only when the video was watched to the end
    rewarded: function (objName, lateMethod) {
      if (!this.hasRewarded()) return Promise.resolve(false);
      lastObj = objName || ''; lastLate = lateMethod || '';
      return new Promise(function (resolve) {
        var done = false;
        function start() { ad = true; sound(); }
        function end(ok) { if (done) return; done = true; ad = false; sound(); resolve(!!ok); }
        try {
          if (OWN) { ownRewarded(start, end); return; }
          if (NAME === 'pixidus') {
            start();
            sdk.ad.showRewardedAd().then(function (r) {
              end(!(r === false || (r && (r.rewarded === false || r.success === false || r.completed === false))));
            }, function () { end(false); });
          } else if (NAME === 'crazygames') {
            sdk.ad.requestAd('rewarded', { adStarted: start, adFinished: function () { end(true); }, adError: function () { end(false); } });
          } else if (NAME === 'yandex') {
            var got = false, closed = false, over = false;
            var finish = function () { if (over) return; over = true; end(got); };
            sdk.adv.showRewardedVideo({ callbacks: {
              onOpen: start,
              onRewarded: function () { if (got) return; got = true; if (over) lateReward(); else if (closed) finish(); },
              onClose: function () { closed = true; if (got) finish(); else setTimeout(finish, 2000); },
              onError: function () { finish(); }
            } });
          } else if (NAME === 'facebook') {
            start();
            sdk.getRewardedVideoAsync(window.WK_FB_REWARDED_ID)
              .then(function (a) { return a.loadAsync().then(function () { return a.showAsync(); }); })
              .then(function () { end(true); }, function () { end(false); });
          } else end(false);
        } catch (e) { console.warn('[portal]', e); end(false); }
      });
    },
  };
})();
