/* glass.js: the site pages' glass finish (January 2027). Loaded by index, lessons, lesson and reviews.
   1. The header is part of the background; once the page has scrolled, a very light frost fades in behind it
      (site.css, html.scrolled).
   2. "Liquid" glass on every glass surface (the header's frost and the lesson filter bar): a calm frosted middle,
      and only a thin band along the edges that meet the page bends what is behind it, with the same water look as
      Orbit's tap ripple (January 2027, FSgt Chanchalani). The band is masked, so the middle can never distort. Chromium browsers (Chrome, Edge, Android Chrome, Samsung Internet) can use an SVG filter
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
  /* The edge map uses the same water profile as Orbit's tap ripple (assets/orbit.js, ringMap): the bend rises
     a few pixels in from the edge and fades to nothing inside the band, pushing outward toward the edge, so every
     piece of glass has the rim of a drop of water. red = sideways shift, green = up-down shift, 128 = none. */
  var B = 14;
  function prof(dd) { return dd < 0 || dd > B ? 0 : Math.exp(-Math.pow((dd - 5) / 4.5, 2)) * Math.min(1, (B - dd) / 4); }
  function mapURL(w, h, e) {
    var c = d.createElement('canvas'); c.width = w; c.height = h;
    var x = c.getContext('2d'); if (!x) return null;
    var im = x.createImageData(w, h), D = im.data, px, py, k, rx, gy;
    for (k = 0; k < D.length; k += 4) { D[k] = 128; D[k + 1] = 128; D[k + 2] = 128; D[k + 3] = 255; }
    function put(px, py) {
      rx = 0; gy = 0;
      if (e.b) gy += prof(h - 1 - py); if (e.t) gy -= prof(py);
      if (e.r) rx += prof(w - 1 - px); if (e.l) rx -= prof(px);
      k = (py * w + px) * 4;
      D[k] = 128 + Math.round(127 * Math.max(-1, Math.min(1, rx))); D[k + 1] = 128 + Math.round(127 * Math.max(-1, Math.min(1, gy)));
    }
    for (py = 0; py < h; py++) {
      if ((e.t && py < B) || (e.b && h - 1 - py < B)) { for (px = 0; px < w; px++) put(px, py); continue; }
      if (e.l) for (px = 0; px < Math.min(B, w); px++) put(px, py);
      if (e.r) for (px = Math.max(0, w - B); px < w; px++) put(px, py);
    }
    x.putImageData(im, 0, 0);
    return c.toDataURL('image/png');
  }
  /* box: the element measured; set(v): where the filter goes (the element itself, or a CSS variable for a
     pseudo-element); frost: the blur of the calm middle */
  function apply(g) {
    var el = g.box, r = el.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height);
    if (w < 20 || h < 20 || (g.check && getComputedStyle(el).backgroundColor === 'rgba(0, 0, 0, 0)')) {
      if (g.key) { g.set(''); g.key = ''; }
      return;
    }
    /* only edges that meet the page bend: never a side pinned to the screen's edge, never the top of the header
       (pinned to the top of the screen) or of the filter bar (it sits under the header) */
    var e = { t: false, b: true, l: r.left > 1, r: r.right < innerWidth - 1 };
    var key = w + 'x' + h + (e.l ? 'l' : '') + (e.r ? 'r' : '');
    if (g.key === key) return;
    var url = mapURL(w, h, e); if (!url) return;
    var id = g.id || (g.id = 'acl-lg' + (++n)), f = d.getElementById(id);
    if (!f) { f = d.createElementNS(NS, 'filter'); f.id = id; defs().appendChild(f); }
    var fl = function (x, y, fw, fh, res) { return '<feFlood flood-color="#fff" x="' + x + '" y="' + y + '" width="' + fw + '" height="' + fh + '" result="' + res + '"/>'; };
    f.setAttribute('x', 0); f.setAttribute('y', 0); f.setAttribute('width', w); f.setAttribute('height', h);
    f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse'); f.setAttribute('color-interpolation-filters', 'sRGB');
    f.innerHTML =
      '<feGaussianBlur in="SourceGraphic" stdDeviation="' + g.frost + '" result="frost"/>' +
      '<feImage href="' + url + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" result="map"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="map" scale="18" xChannelSelector="R" yChannelSelector="G" result="bent"/>' +
      '<feGaussianBlur in="bent" stdDeviation=".5" result="bent2"/>' +
      fl(0, h - B, w, B, 'b') + (e.l ? fl(0, 0, B, h, 'l') : '') + (e.r ? fl(w - B, 0, B, h, 'r') : '') +
      '<feMerge result="band"><feMergeNode in="b"/>' + (e.l ? '<feMergeNode in="l"/>' : '') + (e.r ? '<feMergeNode in="r"/>' : '') + '</feMerge>' +
      '<feGaussianBlur in="band" stdDeviation="2" result="band2"/>' +
      '<feComposite in="bent2" in2="band2" operator="in" result="edge"/>' +
      '<feMerge><feMergeNode in="frost"/><feMergeNode in="edge"/></feMerge>';
    g.key = key;
    g.set('url(#' + id + ') saturate(' + g.sat + '%)');
  }
  function run() {
    var G = [];
    [].forEach.call(d.querySelectorAll('.bar'), function (el) {
      G.push({ box: el, check: true, frost: 5, sat: 140, set: function (v) { el.style.backdropFilter = v; el.style.webkitBackdropFilter = v; } });
    });
    var hd = d.querySelector('.page>.top');
    if (hd) G.push({ box: hd, check: false, frost: 7, sat: 120, set: function (v) { if (v) hd.style.setProperty('--acl-lg', v); else hd.style.removeProperty('--acl-lg'); } });
    if (!G.length) return;
    d.documentElement.classList.add('lg');
    var all = function () { G.forEach(apply); };
    var ro = new ResizeObserver(all);
    G.forEach(function (g) { apply(g); ro.observe(g.box); });
    addEventListener('resize', all);
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', run); else run();
})();
