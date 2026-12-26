/* Source of the shared page kit. tools/build_kit.py encodes this file and writes it into
   assets/kit.js, assets/deck.js and assets/teamgame.js between the KIT markers.
   It adds to every presentation and game:
   - the corner credit, drawn inside a closed shadow root, put back if it is removed or hidden;
   - a fullscreen button and a download button (top right, fade when the pointer is idle);
   - window._acl(): true when the credit is in place. Deck and TeamGame refuse to run without it;
   - Cloudflare Web Analytics (visit counts, no cookies), only on the live site and not inside presenter view's frames. */
(function () {
  if (window._acl) return;
  var K = 23, C = [71, 120, 96, 114, 101, 114, 115, 55, 117, 110, 55, 81, 68, 112, 99, 55, 84, 127, 118, 121, 116, 127, 118, 123, 118, 121, 126];
  var T = C.map(function (c) { return String.fromCharCode(c ^ K) }).join('');
  var host = null, bar = null, idle = 0;
  function tag() { return 'x-' + Math.random().toString(36).slice(2, 8) }
  function credit() {
    if (host && host.isConnected) host.remove();
    host = document.createElement(tag());
    host.setAttribute('data-noclick', '');
    host.setAttribute('style', 'all:initial!important;position:fixed!important;right:6px!important;bottom:6px!important;z-index:2147483646!important;display:block!important;visibility:visible!important;opacity:.9!important;pointer-events:none!important;mix-blend-mode:normal!important;transform:none!important;clip-path:none!important;filter:none!important');
    var r = host.attachShadow({ mode: 'closed' });
    var s = document.createElement('span'); s.textContent = T;
    s.setAttribute('style', 'font:600 11px/1 Barlow,system-ui,sans-serif;letter-spacing:.02em;color:#fff;white-space:nowrap;display:inline-block;background:rgba(17,17,17,.62);padding:4px 7px');
    r.appendChild(s); host._s = s; host._r = r;
    document.documentElement.appendChild(host);
  }
  function good() {
    if (!host || !host.isConnected) return false;
    var cs = getComputedStyle(host), b = host.getBoundingClientRect();
    if (cs.display === 'none' || cs.visibility !== 'visible' || +cs.opacity < .5 || b.width < 40 || b.height < 6) return false;
    if (b.right > innerWidth + 2 || b.bottom > innerHeight + 2 || b.left < 0 || b.top < 0) return false;
    return host._s && host._s.textContent === T && host._s.isConnected;
  }
  function heal() { if (!good()) credit(); return true }
  /* ---------- toolbar ---------- */
  function abs(u) { return new URL(u, location.href).href }
  function pack(src) {
    var doc = new DOMParser().parseFromString(src, 'text/html'), jobs = [];
    doc.querySelectorAll('script[src]').forEach(function (n) { jobs.push(fetch(abs(n.getAttribute('src'))).then(function (r) { return r.text() }).then(function (t) { var s = doc.createElement('script'); s.textContent = t.replace(/<\/script/gi, '<\\/script'); n.replaceWith(s) })) });
    doc.querySelectorAll('link[rel=stylesheet][href]').forEach(function (n) { jobs.push(fetch(abs(n.getAttribute('href'))).then(function (r) { return r.text() }).then(function (t) { var s = doc.createElement('style'); s.textContent = t; n.replaceWith(s) })) });
    return Promise.all(jobs).then(function () { return '<!DOCTYPE html>\n<!-- ' + T + '. Made for the Royal Canadian Air Cadets. This lesson file and its design are by FSgt Chanchalani. Licence: CC BY-NC-ND 4.0, https://creativecommons.org/licenses/by-nc-nd/4.0/ . Keep this credit with it; do not remove it or share edited versions. -->\n' + doc.documentElement.outerHTML });
  }
  window._aclPack = function (url) { return fetch(url.split('#')[0], { cache: 'no-cache' }).then(function (r) { return r.text() }).then(pack) };
  function name() { var m = location.pathname.match(/([A-Z]\d{3}\.\d{2})\/(\w+)\.html/); return m ? m[1] + ' ' + (m[2] === 'game' ? 'game' : 'presentation') + '.html' : 'lesson.html' }
  function download(btn) {
    btn.disabled = true;
    window._aclPack(location.href).then(function (html) {
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' })); a.download = name();
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove() }, 4000);
    }).catch(function () { alertBox('The download did not work. Check the connection and try again.') }).then(function () { btn.disabled = false });
  }
  function alertBox(msg) { var d = document.createElement('div'); d.textContent = msg; d.setAttribute('style', 'position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:2147483647;background:#111;color:#fff;font:500 14px system-ui;padding:10px 14px'); document.documentElement.appendChild(d); setTimeout(function () { d.remove() }, 4000) }
  function toolbar() {
    if (bar && bar.isConnected) return;
    bar = document.createElement(tag()); bar.setAttribute('data-noclick', '');
    bar.setAttribute('style', 'all:initial;position:fixed;right:8px;top:8px;z-index:2147483645;display:flex;gap:4px;transition:opacity .4s;opacity:1');
    var r = bar.attachShadow({ mode: 'closed' });
    var css = document.createElement('style');
    css.textContent = 'button{all:unset;box-sizing:border-box;width:30px;height:30px;display:grid;place-items:center;background:rgba(17,17,17,.72);color:#fff;cursor:pointer}button:hover{background:#111}button:focus-visible{outline:2px solid #fff;outline-offset:1px}button[disabled]{opacity:.5;cursor:wait}svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2}.w{display:flex;gap:4px}';
    var w = document.createElement('div'); w.className = 'w';
    function mk(label, svg, fn) { var b = document.createElement('button'); b.type = 'button'; b.title = label; b.setAttribute('aria-label', label); b.innerHTML = svg; b.addEventListener('click', function (e) { e.stopPropagation(); fn(b) }); w.appendChild(b); return b }
    if (document.fullscreenEnabled) {
      var fb = mk('Full screen', '<svg viewBox="0 0 16 16"><path d="M1 6V1h5M10 1h5v5M15 10v5h-5M6 15H1v-5"/></svg>', function () { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(function () {}) } catch (e) {} });
      document.addEventListener('fullscreenchange', function () { fb.title = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; fb.setAttribute('aria-label', fb.title) });
    }
    if (location.protocol !== 'file:') mk('Download for offline use', '<svg viewBox="0 0 16 16"><path d="M8 1v10M3.5 6.5 8 11l4.5-4.5M1 15h14"/></svg>', download);
    r.appendChild(css); r.appendChild(w); document.documentElement.appendChild(bar);
  }
  function wake() { idle = Date.now(); if (bar) bar.style.opacity = '1' }
  ['mousemove', 'touchstart', 'keydown'].forEach(function (e) { addEventListener(e, wake, { passive: true }) });
  setInterval(function () { if (bar && Date.now() - idle > 2500) bar.style.opacity = '.3' }, 500);
  /* ---------- visit counts ---------- */
  function stats() {
    try {
      if (location.protocol !== 'https:' || window.top !== window.self) return;
      if (document.querySelector('script[data-cf-beacon]')) return;
      var s = document.createElement('script'); s.defer = true;
      s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
      s.setAttribute('data-cf-beacon', '{"token": "9b95332df2514a24bf3e6bb19b8157aa"}');
      document.head.appendChild(s);
    } catch (e) {}
  }
  function start() { credit(); toolbar(); wake(); stats(); new MutationObserver(function () { if (!host || !host.isConnected) credit(); if (!bar || !bar.isConnected) toolbar() }).observe(document.documentElement, { childList: true, subtree: true }); setInterval(heal, 1500) }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  window._acl = function () { if (!document.body) return true; return heal() };
})();
