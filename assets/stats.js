/* stats.js: anonymous site counts for Air Cadet Lessons, loaded by assets/lang.js on every page.
   It counts what people do (pages opened, files downloaded, slides reached, games played, Orbit taps, ...)
   and sends the counts to the site's own Cloudflare Worker (tools/reviews/worker.js, path /e). Nothing else.
   - No cookies, no IDs, no fingerprint, nothing saved that tells one person from another. The server
     keeps no IP address; Cloudflare only adds the country (and the province or state).
   - Not on take-home pages (they promise cadets that nothing is sent), not inside presenter view's
     frames, not in files saved for offline use, not for automated browsers.
   - ?nostats=1 turns counting off on that device (?nostats=0 turns it back on), e.g. for your own checks.
   - ?statstest=1 sends the page's counts marked as a test (hidden on the stats page unless you ask). */
(function () {
  'use strict';
  var API = 'https://aircadet-reviews.lakshchan32.workers.dev/e';
  var L = location, path = L.pathname, qs = new URLSearchParams(L.search);
  try {
    var ns = qs.get('nostats');
    if (ns === '1') localStorage.setItem('acl-nostats', '1'); else if (ns === '0') localStorage.removeItem('acl-nostats');
    if (localStorage.getItem('acl-nostats') === '1') return;
  } catch (e) {}
  var TEST = qs.get('statstest') === '1' ? 1 : 0;
  if (window.__aclStats) return; window.__aclStats = 1;
  if (L.protocol !== 'https:' || L.hostname !== 'fsgt-chanchalani.github.io') return;
  if (/\/takehome(\.fr)?\.html$/.test(path)) return;
  try { if (window.top !== window.self) return; } catch (e) { return; }
  if (navigator.webdriver && !TEST) return;

  /* what page this is */
  var m = path.match(/\/(lessons|archive)\/([^/]+)\/([MC]\d{3}\.\d{2})\/([^/]*)$/), page = 'other', lesson = '';
  if (m) { lesson = m[3]; page = (m[1] === 'archive' ? 'archive-' : '') + (m[4].replace(/\.fr\.html$|\.html$/, '') || 'folder'); }
  else {
    var f = path.replace(/^.*\/aircadet-lessons\//, '').replace(/^\//, '');
    page = ({ '': 'home', 'index.html': 'home', 'lessons.html': 'lessons', 'lesson.html': 'lesson', 'presenter.html': 'presenter', 'reviews.html': 'reviews', 'privacy.html': 'privacy', 'LICENSE.md': 'licence' })[f] || 'other';
    if (page === 'lesson' || page === 'presenter') lesson = (qs.get('id') || '').slice(0, 12);
  }
  function is404() { return document.body && document.body.getAttribute('data-orbit') === '404'; }
  var lang = function () { return /\.fr\.html$/.test(path) || document.documentElement.lang === 'fr' ? 'fr' : 'en'; };

  /* coarse, anonymous context */
  var w = Math.max(screen.width || 0, innerWidth || 0), touch = matchMedia('(pointer: coarse)').matches;
  var dev = w >= 1800 ? 'big screen' : !touch ? 'computer' : Math.min(screen.width, screen.height) < 600 ? 'phone' : 'tablet';
  var ua = navigator.userAgent, br = /Edg\//.test(ua) ? 'Edge' : /SamsungBrowser/.test(ua) ? 'Samsung' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /CriOS|Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Other';
  var os = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && touch) ? 'iOS' : /Android/.test(ua) ? 'Android' : /CrOS/.test(ua) ? 'ChromeOS' : /Windows/.test(ua) ? 'Windows' : /Mac OS X/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'Other';
  var ref = (function () {
    var r = document.referrer, u; if (!r) return qs.get('utm_source') ? qs.get('utm_source').toLowerCase().slice(0, 30) : 'direct';
    try { u = new URL(r); } catch (e) { return 'other'; }
    if (u.hostname === L.hostname) return 'site';
    var h = u.hostname.replace(/^www\.|^m\.|^l\./, '');
    if (/instagram/.test(h)) return 'instagram';
    if (/facebook|fb\.com/.test(h)) return 'facebook';
    if (/google\./.test(h)) return 'google';
    if (/bing\.|duckduckgo|yahoo|ecosia|brave/.test(h)) return 'search: ' + h.split('.')[0];
    return h.slice(0, 60);
  })();
  var entry = 0; try { if (!sessionStorage.getItem('acl-s')) { entry = 1; sessionStorage.setItem('acl-s', '1'); } } catch (e) {}

  var Q = [], timer = 0, sent = 0;
  function add(ev, detail, val, extra) {
    if (sent > 300) return; sent++;
    var d = new Date(), o = { ev: ev, page: page, lesson: lesson, detail: detail == null ? '' : String(detail).slice(0, 120), val: val == null || isNaN(val) ? undefined : Math.round(val), lang: lang(), hr: d.getHours(), wd: d.getDay() };
    if (extra) for (var k in extra) o[k] = extra[k];
    Q.push(o);
    clearTimeout(timer); timer = setTimeout(flush, 3000);
  }
  function flush() {
    clearTimeout(timer); if (!Q.length) return;
    var body = JSON.stringify({ dev: dev, br: br, os: os, ref: ref, test: TEST, e: Q.splice(0, 60) });
    try { if (!(navigator.sendBeacon && navigator.sendBeacon(API, new Blob([body], { type: 'text/plain' })))) fetch(API, { method: 'POST', body: body, keepalive: true, mode: 'no-cors', credentials: 'omit' }); } catch (e) {}
    if (Q.length) flush();
  }
  window.ACLStat = add;

  /* page opened, how fast, and where people came from */
  function start() {
    var p = is404() ? '404' : page;
    if (p === '404') page = '404';
    var t0 = 0; try { var n = performance.getEntriesByType('navigation')[0]; if (n) t0 = n.domContentLoadedEventEnd || n.responseEnd; } catch (e) {}
    add('view', page === '404' ? path.slice(0, 120) : '', t0 || null, { entry: entry });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();

  /* time the page was actually on screen (sent each time the page is hidden) */
  var vis = document.visibilityState === 'visible' ? Date.now() : 0, shown = 0;
  function seen() { if (vis) { shown += Date.now() - vis; vis = 0; } }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { seen(); if (shown > 1500) add('time', '', Math.min(shown / 1000, 7200)); shown = 0; flush(); }
    else vis = Date.now();
  });
  addEventListener('pagehide', function () { seen(); if (shown > 1500) add('time', '', Math.min(shown / 1000, 7200)); shown = 0; flush(); });

  /* clicks: downloads, outside links, moves between the site's pages, language switch, Orbit */
  function kind(a) {
    var href = a.getAttribute('href') || '', name = a.getAttribute('download') || '', low = (name || href).toLowerCase();
    if (a.hasAttribute('download') || /^blob:/.test(href)) {
      if (/\.zip$/.test(low)) return ['download', 'lesson pack (.zip)'];
      if (/\.html$/.test(low)) return ['download', (/game|jeu/.test(low) ? 'offline game' : /take-home|a-la-maison/.test(low) ? 'offline take-home' : 'offline slides') + ' (.html)'];
      if (/official-guide\.pdf$/.test(low)) return ['download', 'official guide (.pdf)'];
      return ['download', 'handout: ' + decodeURIComponent((name || href).split('/').pop()).slice(0, 90)];
    }
    var u; try { u = new URL(href, L.href); } catch (e) { return null; }
    if (/\.pdf$/i.test(u.pathname)) return ['download', /official-guide\.pdf$/.test(u.pathname) ? 'official guide (.pdf)' : 'handout (opened): ' + decodeURIComponent(u.pathname.split('/').pop()).slice(0, 80)];
    if (u.hostname !== L.hostname) return /^https?:$/.test(u.protocol) ? ['outbound', u.hostname.replace(/^www\./, '') + (/youtube\.com$/.test(u.hostname) ? ' (search)' : '')] : (u.protocol === 'mailto:' ? ['outbound', 'email link'] : null);
    var t = u.pathname.match(/\/(slides|game|takehome)(\.fr)?\.html$/) || u.pathname.match(/\/(presenter|lesson|lessons|reviews|privacy|index|LICENSE)\.(html|md)$/);
    if (t) return ['go', t[1] === 'index' ? 'home' : t[1]];
    return null;
  }
  addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var a = t.closest('a[href]');
    if (a) { var k = kind(a); if (k) { add(k[0], k[1]); if (k[0] !== 'download' || !/^blob:/.test(a.href)) flush(); } return; }
    var b = t.closest('#acl-lang button');
    if (b) { var to = b.getAttribute('data-l'); if ((to === 'fr') !== (lang() === 'fr')) { add('language', 'switched to ' + (to === 'fr' ? 'French' : 'English')); flush(); } return; }
    if (t.closest('#orbit-x')) return add('orbit', 'hidden');
    if (t.closest('#orbit-back')) return add('orbit', 'brought back');
    var btn = t.closest('button');
    if (btn) {
      if (btn.id === 'dl') add('click', 'download button');
      else if (btn.id === 'notes') add('click', 'print slide notes');
      else if (btn.id === 'allyes') add('click', 'I have everything');
      else if (btn.closest('#tabs')) add('filter', 'level: ' + (btn.textContent || '').trim().slice(0, 20));
      else if (btn.getAttribute('aria-label') && /full ?screen|plein/i.test(btn.getAttribute('aria-label'))) { /* counted by fullscreenchange */ }
    }
    var inp = t.closest('.filters input[type=checkbox], .mats input[type=checkbox]');
    if (inp) add('filter', (inp.id === 'mand' ? 'mandatory only' : inp.id === 'rdy' ? 'ready only' : 'material unticked/ticked') + (inp.checked ? ' on' : ' off'));
  }, true);
  var orbitT = 0;
  addEventListener('pointerdown', function (e) { if (e.target && e.target.closest && e.target.closest('#orbit') && !e.target.closest('#orbit-x') && Date.now() - orbitT > 800) { orbitT = Date.now(); add('orbit', 'tapped'); } }, true);

  /* printing, fullscreen, errors */
  addEventListener('beforeprint', function () { add('print', page); });
  document.addEventListener('fullscreenchange', function () { if (document.fullscreenElement) add('fullscreen', page); });
  var errs = 0;
  addEventListener('error', function (e) { if (errs++ < 5 && e.message) add('error', (e.message + ' @ ' + String(e.filename || '').split('/').pop() + ':' + (e.lineno || 0)).slice(0, 120)); });

  /* lessons list: searches (the words typed, once the person stops typing) */
  var sq = 0;
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t || t.id !== 'q' || page !== 'lessons') return;
    clearTimeout(sq); sq = setTimeout(function () {
      var v = (t.value || '').toLowerCase().replace(/[^a-z0-9àâçéèêëîïôûùüÿœ .'-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 40);
      if (v.length >= 2) add('search', v, document.querySelector('#list .none') ? 0 : 1);
    }, 1500);
  }, true);

  /* slides: how far through the deck people get (25, 50, 75, 100%) */
  var hit = {};
  function watch() {
    var D = window.Deck, G = window.TeamGame;
    if (D && D.n > 1) {
      var pct = (D.i + 1) / D.n;
      [25, 50, 75, 100].forEach(function (q) { if (!hit[q] && pct * 100 >= q - 0.01) { hit[q] = 1; add('slides', q + '%', D.n); } });
    }
    if (G && G.phase !== watch.ph) {
      var was = watch.ph; watch.ph = G.phase;
      if (G.phase === 'q' && (was === 'menu' || was === undefined)) {
        var tm = document.querySelector('input[name="tm"]:checked');
        add('game', G.teams.length > 1 ? 'started: two teams' : 'started: solo', tm ? +tm.value : null);
      }
      if (G.phase === 'end' && was && was !== 'end') {
        var ok = 0, n = 0; (G.teams || []).forEach(function (t) { ok += t.ok || 0; n += t.n || 0; });
        add('game', G.teams.length > 1 ? 'finished: two teams' : 'finished: solo', n ? ok / n * 100 : null);
      }
    }
  }
  if (/slides|game/.test(page)) setInterval(watch, 1000);
})();
