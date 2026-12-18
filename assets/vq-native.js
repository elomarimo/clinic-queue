/* VQ native layer: active only inside the VQ iPhone / Android app (Capacitor).
   On the website every function here is a safe no-op, so pages behave exactly as before.
   Load after vq.js. */
(function () {
  'use strict';
  var VQ = window.VQ || (window.VQ = {});
  var C = window.Capacitor;
  var native = !!(C && C.isNativePlatform && C.isNativePlatform());
  var P = native ? (C.Plugins || {}) : {};
  var platform = native && C.getPlatform ? C.getPlatform() : 'web';
  VQ.native = native;
  VQ.platform = platform;
  var store = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var put = function (k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  var lang = function () { return VQ.getLang ? VQ.getLang() : 'ar'; };
  var T = {
    en: { offline: 'No internet connection. VQ will update by itself when you are back online.',
      pushTitle: 'Get an alert when it is your turn', pushSub: 'Even when your phone is locked or you are using another app.',
      pushYes: 'Allow alerts', pushNo: 'Not now', pull: 'Release to refresh' },
    ar: { offline: 'مافيش إنترنت. VQ يتحدّث وحده أول ما يرجع الإنترنت.',
      pushTitle: 'خلّينا ننبّهوك لما يجي دورك', pushSub: 'حتى لو التليفون مقفول أو تستخدم في تطبيق ثاني.',
      pushYes: 'اسمح بالتنبيهات', pushNo: 'مش توا', pull: 'سيب باش تحدّث' }
  };
  var tr = function (k) { return (T[lang()] || T.ar)[k]; };

  /* ---------- website: nothing native, keep everything as it was ---------- */
  if (!native) {
    VQ.haptic = function () {};
    VQ.share = function (o) {
      if (navigator.share) return navigator.share({ title: o.title, text: o.text, url: o.url }).catch(function () {});
      try { navigator.clipboard.writeText(o.url); if (VQ.toast) VQ.toast(lang() === 'ar' ? 'تم نسخ الرابط' : 'Link copied'); } catch (e) {}
      return Promise.resolve();
    };
    VQ.push = { supported: false, enabled: function () { return false; }, setEnabled: function () {}, status: function () { return Promise.resolve('off'); }, watch: function () {}, ask: function () { return Promise.resolve(false); } };
    VQ.pullRefresh = function () {};
    VQ.appInfo = function () { return Promise.resolve(null); };
    VQ.openSettings = function () {};
    return;
  }

  var root = document.documentElement;
  root.classList.add('native', 'native-' + platform);

  /* An app does not zoom like a web page */
  var vp = document.querySelector('meta[name=viewport]');
  if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');
  var css = document.createElement('style');
  css.textContent =
    'html.native, html.native body { -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; overscroll-behavior: none; }' +
    'html.native input, html.native textarea, html.native [contenteditable] { -webkit-user-select: text; user-select: text; }' +
    'html.native img { -webkit-user-drag: none; }' +
    '.vqn-off { position: fixed; z-index: 90; inset-inline: 12px; top: calc(env(safe-area-inset-top) + 10px); background: #17181D; color: #fff; border-radius: 14px; padding: 12px 14px; font-size: 14px; line-height: 1.5; box-shadow: 0 8px 30px rgba(0,0,0,.25); display: flex; gap: 10px; align-items: center; }' +
    '.vqn-off[hidden] { display: none; }' +
    '.vqn-sheet { position: fixed; inset: 0; z-index: 95; background: rgba(0,0,0,.45); display: flex; align-items: flex-end; }' +
    '.vqn-sheet > div { background: #fff; color: #17181D; width: 100%; border-radius: 24px 24px 0 0; padding: 26px 22px calc(22px + env(safe-area-inset-bottom)); text-align: center; animation: vqnUp .25s ease-out; }' +
    '.vqn-sheet .ic { width: 58px; height: 58px; border-radius: 18px; background: #FFF1E2; color: #F08A24; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 10px; }' +
    '.vqn-sheet b { display: block; font-size: 19px; margin-bottom: 6px; }' +
    '.vqn-sheet p { margin: 0 0 18px; color: #5F6470; font-size: 15px; }' +
    '.vqn-sheet button { display: block; width: 100%; border: 0; border-radius: 14px; padding: 15px; font: inherit; font-weight: 700; font-size: 16px; margin-top: 8px; cursor: pointer; }' +
    '.vqn-sheet .y { background: #17181D; color: #fff; } .vqn-sheet .n { background: transparent; color: #5F6470; }' +
    '@keyframes vqnUp { from { transform: translateY(100%); } }' +
    '.vqn-ptr { position: fixed; z-index: 30; left: 50%; top: calc(env(safe-area-inset-top) + 8px); width: 38px; height: 38px; margin-left: -19px; border-radius: 50%; background: #fff; box-shadow: 0 4px 16px rgba(0,0,0,.18); display: flex; align-items: center; justify-content: center; color: #17181D; opacity: 0; transform: translateY(-50px); pointer-events: none; }' +
    '.vqn-ptr.spin svg { animation: vqnSpin .8s linear infinite; } @keyframes vqnSpin { to { transform: rotate(360deg); } }';
  (document.head || root).appendChild(css);

  /* ---------- haptics: a light tap on buttons, a real vibration for the turn alert ---------- */
  var H = P.Haptics;
  VQ.haptic = function (kind) {
    if (!H) return;
    try {
      if (kind === 'success' || kind === 'warning' || kind === 'error') H.notification({ type: kind.toUpperCase() });
      else H.impact({ style: kind === 'medium' ? 'MEDIUM' : 'LIGHT' });
    } catch (e) {}
  };
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('button, .chip, .tab, .row, a.go, a.bk, a.visit, [role=button]')) VQ.haptic('light');
  }, true);
  /* The pages already call navigator.vibrate() for the turn alert; iPhone web views do not have it, the app does */
  var vibTimers = [];
  navigator.vibrate = function (pat) {
    vibTimers.forEach(clearTimeout); vibTimers = [];
    if (!H || !pat) return true;
    var a = [].concat(pat), at = 0;
    for (var i = 0; i < a.length; i += 2) {
      (function (d) { vibTimers.push(setTimeout(function () { try { H.vibrate({ duration: Math.max(100, d) }); } catch (e) {} }, at)); })(a[i]);
      at += a[i] + (a[i + 1] || 0);
    }
    return true;
  };

  /* ---------- share with the iPhone share sheet ---------- */
  VQ.share = function (o) {
    if (P.Share) return P.Share.share({ title: o.title, text: o.text, url: o.url, dialogTitle: o.title }).catch(function () {});
    return Promise.resolve();
  };

  /* ---------- app info, iPhone Settings ---------- */
  VQ.appInfo = function () { return P.App && P.App.getInfo ? P.App.getInfo().catch(function () { return null; }) : Promise.resolve(null); };
  VQ.openSettings = function () { try { location.href = 'app-settings:'; } catch (e) {} };

  /* ---------- back to the app, back button (Android) ---------- */
  if (P.App) {
    try {
      P.App.addListener('resume', function () { window.dispatchEvent(new Event('vq:resume')); });
      P.App.addListener('backButton', function (d) { if (d && d.canGoBack) history.back(); else P.App.exitApp(); });
    } catch (e) {}
  }

  /* ---------- vqueue.io links open inside the app ----------
     A VQ QR code scanned with the iPhone Camera (or a link in WhatsApp) opens the app when it is installed:
     https://vqueue.io/c/?b=cocos&t=S002  ->  the Cocos page in the app, with that ticket */
  function openLink(url) {
    var m = String(url || '').match(/^https?:\/\/(?:www\.)?vqueue\.io(\/[^#]*)?/i);
    if (!m) return false;
    var path = m[1] || '/';
    var to = /^\/c\/?\?/.test(path) ? '/c/' + path.slice(path.indexOf('?')) : '/app/';
    if (location.pathname + location.search === to) return true;
    location.href = to;
    return true;
  }
  VQ.openLink = openLink;
  if (P.App) {
    try {
      P.App.addListener('appUrlOpen', function (d) { openLink(d && d.url); });
      if (P.App.getLaunchUrl) P.App.getLaunchUrl().then(function (r) {   // the app was closed and the link started it
        var u = r && r.url; if (!u) return;
        var done = null; try { done = sessionStorage.getItem('vq_launch'); } catch (e) {}
        if (done === u) return;
        try { sessionStorage.setItem('vq_launch', u); } catch (e) {}
        openLink(u);
      }).catch(function () {});
    } catch (e) {}
  }

  /* ---------- no internet: a clear message instead of a blank screen ---------- */
  var off = document.createElement('div');
  off.className = 'vqn-off'; off.hidden = true; off.setAttribute('role', 'status');
  off.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" style="flex:none"><path d="M2 8.8a15 15 0 0 1 4.2-2.6M10.7 5a15 15 0 0 1 11.3 3.8M5 12.6a10 10 0 0 1 5.2-2.5M19 12.6a10 10 0 0 0-2.2-1.5M8.5 16.4a5 5 0 0 1 7 0M12 20h.01M3 3l18 18"></path></svg><span></span>';
  var online = true;
  function setOnline(on) {
    var was = online; online = on;
    off.querySelector('span').textContent = tr('offline');
    off.hidden = on;
    if (on && !was) window.dispatchEvent(new Event('vq:online'));
  }
  VQ.isOnline = function () { return online; };
  function mountOff() { if (!off.parentNode && document.body) document.body.appendChild(off); }
  if (document.body) mountOff(); else document.addEventListener('DOMContentLoaded', mountOff);
  if (P.Network) {
    try {
      P.Network.getStatus().then(function (s) { setOnline(!!s.connected); });
      P.Network.addListener('networkStatusChange', function (s) { setOnline(!!s.connected); });
    } catch (e) {}
  } else {
    window.addEventListener('online', function () { setOnline(true); });
    window.addEventListener('offline', function () { setOnline(false); });
  }
  if (VQ.onLang) VQ.onLang(function () { off.querySelector('span').textContent = tr('offline'); });

  /* ---------- pull to refresh ---------- */
  VQ.pullRefresh = function (fn) {
    var ind = document.createElement('div');
    ind.className = 'vqn-ptr';
    ind.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"></path></svg>';
    document.body.appendChild(ind);
    var y0 = null, dy = 0, busy = false;
    document.addEventListener('touchstart', function (e) { y0 = (window.scrollY <= 0 && !busy && e.touches.length === 1) ? e.touches[0].clientY : null; dy = 0; }, { passive: true });
    document.addEventListener('touchmove', function (e) {
      if (y0 == null) return;
      dy = Math.max(0, Math.min(120, (e.touches[0].clientY - y0) * 0.6));
      ind.style.transition = 'none';
      ind.style.opacity = Math.min(1, dy / 70);
      ind.style.transform = 'translateY(' + (dy - 50) + 'px) rotate(' + dy * 3 + 'deg)';
    }, { passive: true });
    document.addEventListener('touchend', function () {
      if (y0 == null) return; y0 = null;
      ind.style.transition = 'transform .25s, opacity .25s';
      if (dy < 70) { ind.style.opacity = 0; ind.style.transform = 'translateY(-50px)'; return; }
      busy = true; VQ.haptic('medium');
      ind.classList.add('spin'); ind.style.transform = 'translateY(20px)';
      Promise.resolve().then(fn).catch(function () {}).then(function () {
        setTimeout(function () { busy = false; ind.classList.remove('spin'); ind.style.opacity = 0; ind.style.transform = 'translateY(-50px)'; }, 500);
      });
    });
  };

  /* ---------- turn alerts by notification (phone locked, app closed) ----------
     The phone gets a device address from Apple; we save it next to the ticket or booking in
     push/{business}/{q|bk}/{id}. The VQ server sends the alert when staff press Call,
     when you are next, and before a booking. Nothing else is stored. */
  var PN = P.PushNotifications;
  var tokWaiters = [];
  function db() { return window.firebase && firebase.apps && firebase.apps.length ? firebase.database() : (VQ.initFirebase ? VQ.initFirebase().db : null); }
  if (PN) {
    try {
      PN.addListener('registration', function (t) {
        put('vq_push_tok', t.value);
        var w = tokWaiters; tokWaiters = []; w.forEach(function (f) { f(t.value); });
        refreshAll(t.value);
      });
      PN.addListener('registrationError', function () { var w = tokWaiters; tokWaiters = []; w.forEach(function (f) { f(null); }); });
      PN.addListener('pushNotificationActionPerformed', function (a) {
        var d = (a && a.notification && a.notification.data) || {};
        if (d.b && /^[a-z0-9-]+$/i.test(d.b)) location.href = (/\/(app|c|privacy|find)\//.test(location.pathname) ? '../' : '') + 'c/?b=' + d.b;
      });
    } catch (e) {}
  }
  function getToken() {
    return new Promise(function (res) {
      var done = false, fin = function (v) { if (!done) { done = true; res(v); } };
      tokWaiters.push(fin);
      setTimeout(function () { fin(store('vq_push_tok')); }, 8000);
      try { PN.register(); } catch (e) { fin(store('vq_push_tok')); }
    });
  }
  function watched() { try { return JSON.parse(store('vq_push_list') || '{}'); } catch (e) { return {}; } }
  function save(path, tok) {
    var d = db(); if (!d || !tok) return;
    d.ref('push/' + path).set({ to: tok, l: lang(), p: platform, t: Date.now() }).catch(function () {});
  }
  function refreshAll(tok) {   // the device address can change: update the tickets and bookings this phone follows
    var w = watched(), now = Date.now(), keep = {};
    Object.keys(w).forEach(function (path) { if (now - w[path].t < 3 * 86400000 || w[path].bk) { keep[path] = { t: w[path].t, bk: w[path].bk, tok: tok }; if (w[path].tok !== tok) save(path, tok); } });
    put('vq_push_list', JSON.stringify(keep));
  }
  var asked = false;
  function sheet() {
    return new Promise(function (res) {
      var s = document.createElement('div');
      s.className = 'vqn-sheet';
      s.innerHTML = '<div role="dialog" aria-modal="true"><span class="ic"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path></svg></span>' +
        '<b></b><p></p><button class="y" type="button"></button><button class="n" type="button"></button></div>';
      s.querySelector('b').textContent = tr('pushTitle');
      s.querySelector('p').textContent = tr('pushSub');
      s.querySelector('.y').textContent = tr('pushYes');
      s.querySelector('.n').textContent = tr('pushNo');
      document.body.appendChild(s);
      var end = function (v) { s.remove(); res(v); };
      s.querySelector('.y').onclick = function () { end(true); };
      s.querySelector('.n').onclick = function () { end(false); };
      s.onclick = function (e) { if (e.target === s) end(false); };
    });
  }
  VQ.push = {
    supported: !!PN,
    enabled: function () { return !!PN && store('vq_push') !== '0'; },
    setEnabled: function (on) {
      put('vq_push', on ? '1' : '0');
      if (!on) {   // stop: remove this phone from every ticket and booking it follows
        var d = db(), w = watched();
        Object.keys(w).forEach(function (path) { if (d) d.ref('push/' + path).remove().catch(function () {}); });
        put('vq_push_list', null);
        return Promise.resolve('off');
      }
      return VQ.push.ask(true);
    },
    /* 'on' | 'off' (switched off in VQ) | 'denied' (blocked in iPhone Settings) | 'prompt' (not asked yet) */
    status: function () {
      if (!PN) return Promise.resolve('off');
      if (store('vq_push') === '0') return Promise.resolve('off');
      return PN.checkPermissions().then(function (p) { return p.receive === 'granted' ? 'on' : p.receive === 'denied' ? 'denied' : 'prompt'; }).catch(function () { return 'off'; });
    },
    ask: function (fromSettings) {
      if (!PN) return Promise.resolve(false);
      return PN.checkPermissions().then(function (p) {
        if (p.receive === 'granted') return true;
        if (p.receive === 'denied') { if (fromSettings) VQ.openSettings(); return false; }
        if (store('vq_push_no') && !fromSettings) return false;
        return (fromSettings ? Promise.resolve(true) : sheet()).then(function (yes) {
          if (!yes) { put('vq_push_no', String(Date.now())); return false; }
          return PN.requestPermissions().then(function (r) { return r.receive === 'granted'; });
        });
      }).catch(function () { return false; });
    },
    /* Follow a ticket ('q', queue entry id) or a booking ('bk', booking id) */
    watch: function (slug, kind, id) {
      if (!PN || !slug || !id || !VQ.push.enabled()) return;
      var path = slug + '/' + kind + '/' + id, w = watched();
      if (w[path] && w[path].tok && w[path].tok === store('vq_push_tok')) return;   // already saved
      if (asked && !store('vq_push_tok')) return;
      asked = true;
      VQ.push.ask(false).then(function (ok) {
        if (!ok) return;
        return getToken().then(function (tok) {
          if (!tok) return;
          w = watched(); w[path] = { t: Date.now(), tok: tok, bk: kind === 'bk' ? 1 : 0 }; put('vq_push_list', JSON.stringify(w));
          save(path, tok);
        });
      });
    }
  };
  /* Already allowed: make sure the device address is fresh each time the app opens */
  if (PN) PN.checkPermissions().then(function (p) { if (p.receive === 'granted' && VQ.push.enabled()) PN.register(); }).catch(function () {});
})();
