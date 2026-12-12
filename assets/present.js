/* Presenter link: keeps a slideshow in step with presenter.html (same lesson, same browser).
   The slides window reports where it is and follows "go" messages; previews inside the presenter
   (opened with ?pv=1) stay out of it. */
(function () {
  if (/[?&]pv=1/.test(location.search) || !window.BroadcastChannel) return;
  const m = /\/lessons\/[^/]+\/([^/]+)\//.exec(location.pathname) || [0, (document.title.match(/EO (\S+)/) || [0, 'x'])[1]];
  const ch = new BroadcastChannel('acl-present-' + m[1]);
  let li = -1, ls = -1;
  const say = () => window.Deck && ch.postMessage({ t: 'at', i: Deck.i, s: Deck.step, n: Deck.n });
  ch.onmessage = e => { const d = e.data || {}; if (!window.Deck) return;
    if (d.t === 'go') { Deck.go(d.i, d.s || 0) } else if (d.t === 'hello') say() };
  setInterval(() => { if (!window.Deck || !Deck.n) return; if (Deck.i !== li || Deck.step !== ls) { li = Deck.i; ls = Deck.step; say() } }, 150);
  addEventListener('load', () => ch.postMessage({ t: 'open' }));
})();
