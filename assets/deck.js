/* Deck: slide navigation only. No look of its own: every lesson styles and draws everything itself.
   Markup: <section class="slide" data-id="..."> for each slide, in order.
   Inside a slide: [data-s="n"] gets class "in" from step n on; [data-only="n"] gets "in" only at step n.
   A slide's step count is data-steps, or the highest data-s / data-only number in it.
   Controls: arrow keys, space, enter, Page Up/Down, Home/End, F for fullscreen, click (left fifth goes back),
   swipe, mouse wheel. Address #s3 or #s3-2 opens slide 3 (step 2).
   Deck.init({onChange(i, step, from)}) then read Deck.i, Deck.step, Deck.n, Deck.t0 (time the slide opened),
   Deck.st0 (time the step changed), Deck.dir (1 forward, -1 back), Deck.reduced (prefers less motion). */
(function () {
  const D = window.Deck = { i: 0, step: 0, n: 0, dir: 1, t0: 0, st0: 0, reduced: matchMedia('(prefers-reduced-motion: reduce)').matches };
  let slides = [], cb = () => {};
  const now = () => performance.now() / 1000;
  const steps = i => {
    const s = slides[i]; if (!s) return 0;
    if (s.dataset.steps) return +s.dataset.steps;
    let m = 0; s.querySelectorAll('[data-s],[data-only]').forEach(e => { m = Math.max(m, +(e.dataset.s || e.dataset.only)) });
    return m;
  };
  D.steps = steps;
  function show() {
    slides.forEach((s, k) => {
      const on = k === D.i; s.classList.toggle('on', on); s.setAttribute('aria-hidden', on ? 'false' : 'true');
      s.classList.toggle('past', k < D.i); s.classList.toggle('future', k > D.i);
      if (on) {
        s.querySelectorAll('[data-s]').forEach(e => e.classList.toggle('in', D.step >= +e.dataset.s));
        s.querySelectorAll('[data-only]').forEach(e => e.classList.toggle('in', D.step === +e.dataset.only));
      }
    });
    try { history.replaceState(null, '', '#s' + (D.i + 1) + (D.step ? '-' + D.step : '')) } catch (e) {}
  }
  D.go = function (i, s = 0) {
    i = Math.max(0, Math.min(D.n - 1, i)); s = Math.max(0, Math.min(steps(i), s));
    if (i === D.i && s === D.step && D.t0) return;
    const from = D.i; if (i !== D.i) { D.dir = i > D.i ? 1 : -1; D.i = i; D.t0 = now() }
    D.step = s; D.st0 = now(); show(); cb(D.i, D.step, from);
  };
  D.next = () => D.step < steps(D.i) ? D.go(D.i, D.step + 1) : D.go(D.i + 1, 0);
  D.prev = () => D.step > 0 ? D.go(D.i, D.step - 1) : D.i > 0 && D.go(D.i - 1, steps(D.i - 1));
  const fromHash = () => { const m = /^#s(\d+)(?:-(\d+))?$/.exec(location.hash); return m ? [+m[1] - 1, +(m[2] || 0)] : null };
  D.init = function (o = {}) {
    slides = [...document.querySelectorAll('section.slide')]; D.n = slides.length; cb = o.onChange || cb;
    const h = fromHash(); D.t0 = 0; D.i = -1;
    D.go(h ? h[0] : 0, h ? h[1] : 0);
    addEventListener('hashchange', () => { const r = fromHash(); if (r) D.go(r[0], r[1]) });
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return; const k = e.key;
      if ((k === ' ' || k === 'Enter') && e.target.closest && e.target.closest('button,a,input')) return;
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); D.next() }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); D.prev() }
      else if (k === 'Home') D.go(0); else if (k === 'End') D.go(D.n - 1);
      else if (k === 'f' || k === 'F') { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}) } catch (er) {} }
    });
    let sw = 0, tx = 0, ty = 0, wl = 0;
    addEventListener('click', e => { if (e.target.closest('button,a,input,label,[data-noclick]') || performance.now() - sw < 500) return; e.clientX < innerWidth * .2 ? D.prev() : D.next() });
    addEventListener('wheel', e => { const t = performance.now(); if (t < wl || Math.abs(e.deltaY) + Math.abs(e.deltaX) < 20) return; wl = t + 900; (e.deltaY || e.deltaX) > 0 ? D.next() : D.prev() }, { passive: true });
    addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY }, { passive: true });
    addEventListener('touchend', e => { const a = e.changedTouches[0].clientX - tx, b = e.changedTouches[0].clientY - ty, d = Math.abs(a) > Math.abs(b) ? a : b; if (Math.abs(d) > 45) { sw = performance.now(); d < 0 ? D.next() : D.prev() } }, { passive: true });
  };
})();
