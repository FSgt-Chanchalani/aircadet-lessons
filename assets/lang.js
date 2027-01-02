/* English / French switch for the whole site.
   The choice is kept on this device (localStorage "acl-lang") and can be set with ?lang=fr or ?lang=en.
   Pages read window.ACL_FR and window.L(english, french).
   Lesson pages: slides.html <-> slides.fr.html, game.html <-> game.fr.html and takehome.html <-> takehome.fr.html when <html data-fr="1"> says a French version exists. */
(function () {
  var K = 'acl-lang', q = new URLSearchParams(location.search).get('lang'), v = 'en';
  try { if (q === 'fr' || q === 'en') localStorage.setItem(K, q); v = localStorage.getItem(K) || 'en'; } catch (e) { v = q || 'en'; }
  var FR = v === 'fr';
  var base = ''; try { base = (document.currentScript && document.currentScript.src || '').replace(/assets\/lang\.js(\?.*)?$/, ''); } catch (e) {}
  window.ACL_FR = FR;
  window.L = function (en, fr) { return FR && fr != null && fr !== '' ? fr : en; };
  var root = document.documentElement, path = location.pathname;
  var m = path.match(/\/(slides|game|takehome)(\.fr)?\.html$/);
  var onFr = !!(m && m[2]), hasFr = root.getAttribute('data-fr') === '1';
  /* lesson pages: go to the version in the chosen language */
  if (m) {
    var rest = location.search + location.hash;
    if (FR && !onFr && hasFr) { location.replace(m[1] + '.fr.html' + rest); return; }
    if (!FR && onFr) { location.replace(m[1] + '.html' + rest); return; }
  }
  /* a lesson file saved for offline use keeps its own language and has no switch */
  var fixed = !m && root.hasAttribute('data-lang');
  if (!m && !fixed) root.lang = FR ? 'fr' : 'en';

  var done = false;
  function apply() {
    if (done) return; done = true;
    if (fixed) return;
    if (FR) {
      document.querySelectorAll('[data-fr]').forEach(function (e) { e.innerHTML = e.getAttribute('data-fr'); });
      document.querySelectorAll('[data-fr-placeholder]').forEach(function (e) { e.placeholder = e.getAttribute('data-fr-placeholder'); });
      document.querySelectorAll('[data-fr-label]').forEach(function (e) { e.setAttribute('aria-label', e.getAttribute('data-fr-label')); });
      var t = document.querySelector('meta[name="title-fr"]'); if (t) document.title = t.content;
    }
    addSwitch();
    addPrivacy();
  }

  /* a Privacy link in the footer of every site page (privacy.html says what the site counts) */
  function addPrivacy() {
    if (m || !base || document.getElementById('acl-privacy')) return;
    var f = document.querySelector('footer.foot, footer.sp-foot'); if (!f) return;
    var a = document.createElement('a'); a.id = 'acl-privacy'; a.href = base + 'privacy.html';
    a.textContent = FR ? 'Confidentialité' : 'Privacy'; a.style.textDecoration = 'underline';
    var at = f.querySelector('p') || f; at.appendChild(document.createTextNode(' · ')); at.appendChild(a);
  }

  function addSwitch() {
    if (document.getElementById('acl-lang')) return;
    var lesson = !!m, nav = document.createElement('div');
    nav.id = 'acl-lang';
    nav.setAttribute('role', 'group');
    nav.setAttribute('aria-label', FR ? 'Langue' : 'Language');
    nav.innerHTML = '<button type="button" data-l="en" lang="en" aria-pressed="' + !FR + '">EN</button><button type="button" data-l="fr" lang="fr" aria-pressed="' + FR + '">FR</button>';
    var css = document.createElement('style');
    css.textContent = '#acl-lang{display:inline-flex;border:2px solid currentColor;border-radius:999px;overflow:hidden;font:700 13px/1 "Barlow Condensed","Helvetica Neue",Arial,sans-serif;letter-spacing:.06em;z-index:2147483000;flex:none}' +
      '#acl-lang button{all:unset;cursor:pointer;padding:6px 10px;color:inherit}' +
      '#acl-lang button[aria-pressed="true"]{background:#111;color:#fff}' +
      '#acl-lang button:focus-visible{outline:3px solid #ffcf24;outline-offset:-3px}' +
      '#acl-lang.fx{position:fixed;top:8px;right:84px;color:#fff;background:rgba(17,17,17,.62);border-color:rgba(255,255,255,.85)}' +
      '#acl-lang.fx button[aria-pressed="true"]{background:#fff;color:#111}' +
      'header.top #acl-lang{margin-left:auto}header.top nav{margin-left:auto}header.top nav+#acl-lang{margin-left:14px}' +
      '.app>header #acl-lang{color:#fff}.app>header #acl-lang button[aria-pressed="true"]{background:#fff;color:#000}' +
      '#acl-toast{position:fixed;top:52px;right:12px;max-width:320px;background:#111;color:#fff;font:500 14px/1.35 Barlow,"Helvetica Neue",Arial,sans-serif;padding:10px 14px;border-radius:10px;z-index:2147483001}';
    document.head.appendChild(css);
    var host = !lesson && document.querySelector('header.top, .app > header');
    if (host) host.appendChild(nav); else { nav.classList.add('fx'); document.body.appendChild(nav); }
    nav.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var to = b.getAttribute('data-l'); if ((to === 'fr') === FR) return;
      try { localStorage.setItem(K, to); } catch (x) {}
      var u = new URL(location.href); u.searchParams.delete('lang');
      if (lesson) {
        if (to === 'fr' && !hasFr) { toast('Cette leçon n’est pas encore traduite en français. Les autres pages du site sont en français.'); FR = true; setPressed(); return; }
        u.pathname = u.pathname.replace(/(slides|game|takehome)(\.fr)?\.html$/, '$1' + (to === 'fr' ? '.fr' : '') + '.html');
      }
      location.href = u.toString();
    });
    function setPressed() { nav.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String((x.getAttribute('data-l') === 'fr') === FR)); }); }
  }
  function toast(t) {
    var d = document.getElementById('acl-toast') || document.createElement('div');
    d.id = 'acl-toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d);
    clearTimeout(toast.k); toast.k = setTimeout(function () { d.remove(); }, 5000);
  }
  /* Orbit, the pixel helper (assets/orbit.js), on every page that loads this file */
  try { var me = document.currentScript; if (me && me.src && !document.getElementById('orbit-js')) { var ob = document.createElement('script'); ob.id = 'orbit-js'; ob.src = me.src.replace(/lang\.js(\?.*)?$/, 'orbit.js?v=9'); ob.async = true; (document.head || root).appendChild(ob) } } catch (e) {}
  /* anonymous site counts (assets/stats.js: no cookies, no IDs), on every page that loads this file */
  try { var me2 = document.currentScript; if (me2 && me2.src && !document.getElementById('stats-js')) { var st = document.createElement('script'); st.id = 'stats-js'; st.src = me2.src.replace(/lang\.js(\?.*)?$/, 'stats.js?v=2'); st.async = true; (document.head || root).appendChild(st) } } catch (e) {}
  window.ACLApply = apply;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
