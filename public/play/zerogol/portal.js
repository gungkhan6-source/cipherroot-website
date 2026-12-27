// ZeroGol ↔ game portals. The packaging step sets window.ZG_PLATFORM and adds the portal SDK before this file:
//   web | yandex | crazygames | pixidus
(function () {
  var NAME = window.ZG_PLATFORM || new URLSearchParams(location.search).get('platform') || 'web';
  var FARE = (location.search.match(/[?&]fare=([\d.]+)/) || [])[1];   // test override of the mouse factor
  // Raw mouse, as in the PC build: without this Windows pointer acceleration changes how far the camera turns.
  var LOCK = Element.prototype.requestPointerLock;
  if (LOCK) Element.prototype.requestPointerLock = function () {
    var el = this, p;
    try { p = LOCK.call(el, { unadjustedMovement: true }); } catch (e) { return LOCK.call(el); }
    if (!p || !p.catch) return p;
    return p.catch(function (e) { if (e && e.name === 'NotSupportedError') return LOCK.call(el); console.log('[portal] pointer lock: ' + (e && e.name)); });
  };
  // Unity Web reports twice the PC mouse value, times canvas pixels per CSS pixel (measured: 48 deg / 72 deg against 24 on PC).
  function mouse() { var c = document.getElementById('unity-canvas'); return c && c.width && c.clientWidth ? (0.5 * c.clientWidth / c.width).toFixed(4) : '0.5'; }
  var inside = false;   // is the cursor over the game page (only asked when the browser refuses pointer lock)
  document.addEventListener('mousemove', function () { inside = true; }, true);
  document.documentElement.addEventListener('mouseleave', function () { inside = false; });
  window.addEventListener('blur', function () { inside = false; });
  var KEY = 'zerogol_save_v1', GAP = 75;          // seconds between interstitials (CrazyGames keeps its own timer)
  var sdk = null, player = null, saved = '', lastAd = -1e9, ready = null, ad = false, hidden = false, away = false, siteMute = false;
  function safe(fn) { try { var r = fn(); return r && r.then ? r.catch(function (e) { console.warn('[portal]', e); return null; }) : r; } catch (e) { console.warn('[portal]', NAME, e); return null; } }
  function within(p, ms) { return Promise.race([Promise.resolve(p).catch(function (e) { console.warn('[portal]', e); return null; }), new Promise(function (r) { setTimeout(function () { r(null); }, ms); })]); }

  // ---- sound: every AudioContext the game opens is silenced while an ad plays, the tab is hidden or the site mutes us
  var ctxs = [], AC = window.AudioContext || window.webkitAudioContext;
  function silent() { return ad || hidden || away || siteMute; }
  if (AC) {
    var Wrapped = function (o) {
      var c = o ? new AC(o) : new AC(), resume = c.resume.bind(c);
      c.resume = function () { return silent() ? Promise.resolve() : resume(); };
      ctxs.push(c); return c;
    };
    Wrapped.prototype = AC.prototype; window.AudioContext = window.webkitAudioContext = Wrapped;
  }
  function sound() { ctxs.forEach(function (c) { try { if (c.state !== 'closed') { var p = silent() ? c.suspend() : c.resume(); if (p && p.catch) p.catch(function () {}); } } catch (e) { /* not started yet */ } }); }
  function lateReward() { try { window.unityInstance.SendMessage('Portal', 'GecOdul', ''); } catch (e) { console.warn('[portal]', e); } }
  function pause() { try { if (window.unityInstance) window.unityInstance.SendMessage('Portal', 'Duraklat', ''); } catch (e) { /* not loaded yet */ } }
  document.addEventListener('visibilitychange', function () { hidden = document.hidden; if (hidden) pause(); sound(); });
  window.addEventListener('blur', function () { away = true; if (!ad) pause(); sound(); });
  function back() { if (away) { away = false; sound(); } }
  window.addEventListener('focus', back); window.addEventListener('pointerdown', back, true); window.addEventListener('keydown', back, true);

  // ---- save: the copy with more matches wins (cloud copy may be older than this browser's copy)
  function local() { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } }
  function count(s) { try { return JSON.parse(s).matches || 0; } catch (e) { return -1; } }
  function best(a, b) { return count(b) > count(a) ? b : a; }

  function init() {
    if (ready) return ready;
    ready = (async function () {
      var cloud = '';
      if (NAME === 'yandex' && window.YaGames) {
        sdk = await within(window.YaGames.init(), 8000);
        if (sdk) {
          if (sdk.on) { safe(function () { sdk.on('game_api_pause', function () { ad = true; pause(); sound(); }); }); safe(function () { sdk.on('game_api_resume', function () { ad = false; sound(); }); }); }
          player = await within(sdk.getPlayer({ scopes: false }), 4000);
          if (player) { var d = await within(player.getData(['save']), 4000); cloud = (d && d.save) || ''; }
        }
      } else if (NAME === 'crazygames' && window.CrazyGames && window.CrazyGames.SDK) {
        var s = window.CrazyGames.SDK;
        if (await within(s.init().then(function () { return true; }), 6000)) {
          sdk = s; safe(function () { sdk.game.loadingStart(); });
          var mute = function (x) { if (x && 'muteAudio' in x) { siteMute = !!x.muteAudio; sound(); } };
          safe(function () { mute(sdk.game.settings); sdk.game.addSettingsChangeListener(mute); });
          cloud = safe(function () { return sdk.data.getItem(KEY); }) || '';
        }
      } else if (NAME === 'pixidus' && window.Pixidus && window.Pixidus.ready) {
        // the SDK only answers inside the Pixidus page: never wait for it forever
        var c = await within(window.Pixidus.ready(), 4000);
        if (c && window.Pixidus.SDK) { sdk = window.Pixidus.SDK; cloud = await within(sdk.data.getItem(KEY), 3000); if (cloud && typeof cloud === 'object') cloud = cloud.value || ''; }
      }
      saved = best(typeof cloud === 'string' ? cloud : '', local());
    })();
    return ready;
  }

  function lang() {
    if (NAME === 'yandex') return (sdk && sdk.environment && sdk.environment.i18n && sdk.environment.i18n.lang) || '';
    if (NAME === 'crazygames') return safe(function () { return sdk && sdk.user && sdk.user.systemInfo && sdk.user.systemInfo.locale; }) || '';
    return '';                                    // elsewhere the game starts in English
  }
  // ---- our own site: rewarded units of the Yandex Advertising Network (only served on the approved domain)
  var OWN = NAME === 'web' && (/(^|\.)cipherrootsoftware\.com$/.test(location.hostname) || !!window.ZG_ODUL_TEST), RTB = { desktop: 'R-A-20030613-5', touch: 'R-A-20030613-6' }, rtb = null;
  // Inside the window on our own game page the ad belongs to that page, not to the frame.
  var HOST = window; try { if (OWN && window.parent !== window && window.parent.yaContextCb) HOST = window.parent; } catch (e) { /* foreign page */ }
  function loadRtb() {                            // fetched after the first match, so it never slows the start or the play
    if (rtb) return rtb;
    if (HOST !== window) return rtb = new Promise(function (ok) { HOST.yaContextCb.push(function () { ok(true); }); setTimeout(function () { ok(false); }, 4000); }).then(function (v) { if (!v) rtb = null; return v; });
    window.yaContextCb = window.yaContextCb || [];
    return rtb = new Promise(function (ok) {
      window.yaContextCb.push(function () { ok(true); });
      var s = document.createElement('script'); s.src = 'https://yandex.ru/ads/system/context.js'; s.async = true;
      s.onerror = function () { rtb = null; ok(false); }; document.head.appendChild(s);
    });
  }
  function ownRewarded(start, end) {
    var c = document.getElementById('unity-canvas'), paid = false, failed = false, over = false, seen = false, clear = 0, t0 = performance.now(), poll = 0;
    function covered() {
      if (HOST !== window) {                      // middle of the visible part of our frame
        var F = window.frameElement, r = F.getBoundingClientRect(), t = Math.max(r.top, 0), b = Math.min(r.bottom, HOST.innerHeight), q = b > t ? HOST.document.elementFromPoint((r.left + r.right) / 2, (t + b) / 2) : F;
        return !!q && q !== F && !q.contains(F);
      }
      var e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return !!e && e !== c && e !== document.body && e !== document.documentElement; }
    function finish() { if (over) return; over = true; clearInterval(poll); end(paid); }
    // the unit has no close callback: the ad is over when the game canvas is back in the middle of the page
    poll = setInterval(function () {
      if (covered()) { clear = 0; if (!seen) { seen = true; start(); } return; }
      if (seen || paid || failed) { if (++clear >= (paid || failed ? 2 : 8)) finish(); }
      else if (performance.now() - t0 > 15000) finish();
    }, 250);
    // a full screen frame would hide an ad drawn on the page around it
    var out = HOST !== window && HOST.document.fullscreenElement ? HOST.document.exitFullscreen().catch(function () {}) : null;
    Promise.resolve(out).then(loadRtb).then(function (ok) {
      var m = ok && HOST.Ya && HOST.Ya.Context && HOST.Ya.Context.AdvManager;
      if (!m) { failed = true; return; }
      var p = m.getPlatform && m.getPlatform() === 'desktop' ? 'desktop' : 'touch';
      try { if (m.destroy) m.destroy({ blockId: RTB[p] }); } catch (e) { /* first call */ }
      m.render({ blockId: RTB[p], type: 'rewarded', platform: p,
        onRewarded: function (yes) { if (!yes) { failed = true; return; } if (paid) return; paid = true; if (over) lateReward(); },
        onError: function (x) { console.warn('[portal] ad', x && x.type, x && x.code); if (!x || x.type !== 'warning') failed = true; } }, function () { failed = true; });
    }).catch(function (e) { console.warn('[portal]', e); failed = true; });
  }
  function rewardedOk() {
    if (OWN) return true;
    if (!sdk) return false;
    // CrazyGames Basic Launch has no ads and forbids reward buttons that do nothing: switch on for Full Launch
    if (NAME === 'crazygames') return !!window.ZG_CG_ADS;
    return NAME === 'yandex' || NAME === 'pixidus';
  }
  function show(run) {                            // run(start, end): start = the ad is on screen, end(ok) = over
    return new Promise(function (resolve) {
      var done = false, end = function (ok) { if (done) return; done = true; ad = false; sound(); lastAd = performance.now() / 1000; resolve(!!ok); };
      try { run(function () { ad = true; sound(); }, end); } catch (e) { console.warn('[portal]', e); end(false); }
    });
  }

  window.ZGPortal = {
    init: init,
    oku: function (k) { return k === 'ad' ? NAME : k === 'dil' ? lang() : k === 'kayit' ? saved : k === 'odul' ? (rewardedOk() ? '1' : '') : k === 'fare' ? (FARE || mouse()) : k === 'icinde' ? (inside ? '1' : '') : ''; },
    yap: function (k, v) {
      if (k === 'kaydet') {
        saved = v; try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked */ }
        if (!sdk) return;
        if (NAME === 'crazygames') safe(function () { sdk.data.setItem(KEY, v); });
        else if (NAME === 'yandex' && player) safe(function () { return player.setData({ save: v }, true); });
        else if (NAME === 'pixidus') safe(function () { return sdk.data.setItem(KEY, v); });
        return;
      }
      if (k === 'basla' && window.matchMedia('(pointer: fine)').matches && !document.pointerLockElement) safe(function () { return document.getElementById('unity-canvas').requestPointerLock(); });   // Unity alone waits for the next key or click
      if (OWN && k === 'olay' && v === 'match_end') loadRtb();
      if (!sdk) return;
      if (k === 'hazir') { if (NAME === 'crazygames') safe(function () { sdk.game.loadingStop(); }); else if (NAME === 'yandex') safe(function () { sdk.features.LoadingAPI && sdk.features.LoadingAPI.ready(); }); }
      else if (k === 'basla') { if (NAME === 'crazygames') safe(function () { sdk.game.gameplayStart(); }); else if (NAME === 'yandex') safe(function () { sdk.features.GameplayAPI && sdk.features.GameplayAPI.start(); }); else if (NAME === 'pixidus') safe(function () { return sdk.analytics.logEvent('gameplay_start', {}); }); }
      else if (k === 'dur') { if (NAME === 'crazygames') safe(function () { sdk.game.gameplayStop(); }); else if (NAME === 'yandex') safe(function () { sdk.features.GameplayAPI && sdk.features.GameplayAPI.stop(); }); else if (NAME === 'pixidus') safe(function () { return sdk.analytics.logEvent('gameplay_stop', {}); }); }
      else if (k === 'sevin') { if (NAME === 'crazygames') safe(function () { sdk.game.happytime(); }); }
      else if (k === 'olay') { if (NAME === 'pixidus') safe(function () { return sdk.analytics.logEvent(v, {}); }); }
    },
    ara: function () {
      if (!sdk || (NAME !== 'crazygames' && performance.now() / 1000 - lastAd < GAP)) return Promise.resolve(false);
      return show(function (start, end) {
        if (NAME === 'crazygames') sdk.ad.requestAd('midgame', { adStarted: start, adFinished: function () { end(true); }, adError: function () { end(false); } });
        else if (NAME === 'yandex') sdk.adv.showFullscreenAdv({ callbacks: { onOpen: start, onClose: function (w) { end(w); }, onError: function () { end(false); }, onOffline: function () { end(false); } } });
        else if (NAME === 'pixidus') { start(); sdk.ad.showInterstitialAd().then(function () { end(true); }, function () { end(false); }); }
        else end(false);
      });
    },
    odullu: function () {
      if (!rewardedOk()) return Promise.resolve(false);
      return show(function (start, end) {
        var got = false;
        if (OWN) return ownRewarded(start, end);
        if (NAME === 'crazygames') sdk.ad.requestAd('rewarded', { adStarted: start, adFinished: function () { end(true); }, adError: function () { end(false); } });
        else if (NAME === 'yandex') {
          // Yandex counts the view on its own time: onRewarded may come after onClose. Wait a moment, and pay even later than that.
          var closed = false, over = false, finish = function () { if (over) return; over = true; end(got); };
          sdk.adv.showRewardedVideo({ callbacks: { onOpen: start,
            onRewarded: function () { if (got) return; got = true; if (over) lateReward(); else if (closed) finish(); },
            onClose: function () { closed = true; if (got) finish(); else setTimeout(finish, 2000); },
            onError: function () { finish(); } } });
        }
        else if (NAME === 'pixidus') { start(); sdk.ad.showRewardedAd().then(function (r) { end(!(r === false || (r && (r.rewarded === false || r.success === false || r.completed === false)))); }, function () { end(false); }); }
        else end(false);
      });
    }
  };
  // index.html calls init() at the end of <body>: the CrazyGames SDK needs document.body
})();
