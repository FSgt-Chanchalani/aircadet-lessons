/* glass.js: the site pages' glass finish (January 2027). Loaded by index, lessons, lesson and reviews.
   1. The header is part of the background; once the page has scrolled, a very light frost fades in behind it
      (site.css, html.scrolled).
   2. "Liquid" glass on the lesson filter bar: a calm frosted middle, and only a thin band along the edges that
      meet the page refracts what is behind it, like the rim of a thick lens. The band is masked, so the middle
      can never distort. Chromium browsers (Chrome, Edge, Android Chrome, Samsung Internet) can use an SVG filter
      in backdrop-filter; other browsers keep the plain frosted blur from site.css. */
(function () {
  var d = document, NS = 'http://www.w3.org/2000/svg';
  function sc() { d.documentElement.classList.toggle('scrolled', scrollY > 4); }
  addEventListener('scroll', sc, { passive: true }); sc();

  var ua = navigator.userAgent;
  if (!/Chrome\/\d+/.test(ua) || /CriOS|EdgiOS/.test(ua)) return;
  var holder = null, n = 0;
  function defs() {
    if (holder) return holder;
    var svg = d.createElementNS(NS, 'svg'); svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    holder = d.createElementNS(NS, 'defs'); svg.appendChild(holder); d.body.appendChild(svg);
    return holder;
  }
  function mapURL(w, h, b) {
    /* red = sideways shift, green = up-down shift, 128 = none: full strength at the very edge, none b px in */
    var ex = (b / w * 100).toFixed(3), ey = (b / h * 100).toFixed(3);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><defs>' +
      '<linearGradient id="x" x1="0" x2="1"><stop offset="0" stop-color="rgb(255,0,0)"/><stop offset="' + ex + '%" stop-color="rgb(128,0,0)"/><stop offset="' + (100 - ex) + '%" stop-color="rgb(128,0,0)"/><stop offset="1" stop-color="rgb(0,0,0)"/></linearGradient>' +
      '<linearGradient id="y" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="rgb(0,255,0)"/><stop offset="' + ey + '%" stop-color="rgb(0,128,0)"/><stop offset="' + (100 - ey) + '%" stop-color="rgb(0,128,0)"/><stop offset="1" stop-color="rgb(0,0,0)"/></linearGradient>' +
      '</defs><rect width="100%" height="100%" fill="url(#x)"/><rect width="100%" height="100%" fill="url(#y)" style="mix-blend-mode:screen"/></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function apply(el) {
    var r = el.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (w < 20 || h < 20 || getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)') {
      if (el._lg) { el.style.backdropFilter = el.style.webkitBackdropFilter = ''; el._lg.key = ''; }
      return;
    }
    /* only edges that meet the page bend: the bottom, and the sides when the bar is inset; never its top,
       which sits under the header */
    var left = r.left > 1, right = r.right < innerWidth - 1, key = w + 'x' + h + (left ? 'l' : '') + (right ? 'r' : '');
    if (el._lg && el._lg.key === key) return;
    var id = el._lg ? el._lg.id : 'acl-lg' + (++n), f = d.getElementById(id);
    if (!f) { f = d.createElementNS(NS, 'filter'); f.id = id; defs().appendChild(f); }
    var b = 10, fl = function (x, y, fw, fh, res) { return '<feFlood flood-color="#fff" x="' + x + '" y="' + y + '" width="' + fw + '" height="' + fh + '" result="' + res + '"/>'; };
    f.setAttribute('x', 0); f.setAttribute('y', 0); f.setAttribute('width', w); f.setAttribute('height', h);
    f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse'); f.setAttribute('color-interpolation-filters', 'sRGB');
    f.innerHTML =
      '<feGaussianBlur in="SourceGraphic" stdDeviation="5" result="frost"/>' +
      '<feImage href="' + mapURL(w, h, b) + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="14" xChannelSelector="R" yChannelSelector="G" result="bent"/>' +
      '<feGaussianBlur in="bent" stdDeviation=".6" result="bent2"/>' +
      fl(0, h - b, w, b, 'b') + (left ? fl(0, 0, b, h, 'l') : '') + (right ? fl(w - b, 0, b, h, 'r') : '') +
      '<feMerge result="band"><feMergeNode in="b"/>' + (left ? '<feMergeNode in="l"/>' : '') + (right ? '<feMergeNode in="r"/>' : '') + '</feMerge>' +
      '<feGaussianBlur in="band" stdDeviation="2" result="band2"/>' +
      '<feComposite in="bent2" in2="band2" operator="in" result="edge"/>' +
      '<feMerge><feMergeNode in="frost"/><feMergeNode in="edge"/></feMerge>';
    el._lg = { id: id, key: key };
    var v = 'url(#' + id + ') saturate(140%)';
    el.style.backdropFilter = v; el.style.webkitBackdropFilter = v;
  }
  function run() {
    var els = [].slice.call(d.querySelectorAll('.bar')); if (!els.length) return;
    d.documentElement.classList.add('lg');
    var ro = new ResizeObserver(function () { els.forEach(apply); });
    els.forEach(function (el) { apply(el); ro.observe(el); });
    addEventListener('resize', function () { els.forEach(apply); });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run); else run();
})();
