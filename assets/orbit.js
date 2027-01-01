/* orbit.js: Orbit, the site's pixel satellite helper. Pure art in the page: no server, no AI, nothing sent anywhere.
   Loaded on every page by assets/lang.js. Skipped inside frames (the presenter's slide preview) and when printing.

   ART RULES (FSgt Chanchalani): every frame is drawn on Orbit's own pixel grid (pose() below), then shown with
   nearest-neighbour pixels. Nothing rotates or scales one picture. His face never changes shape: the eyes and mouth
   only shift 1 pixel toward where he looks, and the eyes close only for blinks and dozing. His head box is always
   6 x 5; squash and stretch move it 1 row at most. Solar panels are 5 x 5, rigid and flat: they only step 1 pixel
   or move as a whole. The dish is always the same 4-wide disc, 1 pixel out each side of the mast. The thruster
   flame runs orange (nozzle) to yellow (tip). A 1-pixel ink outline keeps his white body visible on white pages.

   PEOPLE: he follows the pointer with his eyes, and reacts to pokes (face, dish, panels, thruster), tickles (quick
   pokes), drags and throws. On phones, tap to poke and hold-and-drag to carry him. Hover or long-press shows the
   hide button. Hidden is remembered on this device (localStorage "acl-orbit"); a small tab brings him back.
   prefers-reduced-motion: he stays still and only changes pose.
   GLASS (January 2027): a soft light-blue halo sits behind him on its own element (his sprite is never filtered, so
   he stays pixel-sharp), and a quick tap sends a small clear-glass ripple out around him (see RIPPLE).
   TIPS (January 2027): a double tap (or double click) on him opens a frosted-glass bubble that says what to do on
   the page you are on, in English or French (see TIPS near PLACES). Three or more quick taps stay a tickle.
   PAGES: each page type has its own behaviour (see PLACES at the bottom), all read from the page, none of the
   page's own code is changed. window.Orbit = {play(name), say(text), hide(), show(), moves} for pages and demos. */
(function () {
  'use strict';
  if (window.Orbit) return;
  /* ---------------------------------------------------------------- ART: one pose on his grid */
  const CW = 32, CH = 28, AX = 16, AY = 13;
  const COL = ['', '#ffffff', '#4f8cff', '#2a4f9e', '#c8ccd4', '#969caa', '#16132e', '#ff6e28', '#ff9630', '#ffbe3c', '#ffe260', '#ffcf24', '#8fd3ff', '#16132e'];
  const W = 1, B = 2, L = 3, G = 4, S = 5, K = 6, F = [7, 8, 9, 10], Y = 11, D = 12, O = 13;
  const PANEL = [B, B, L, B, B];
  const GLYPH = {
    bang: [[0, 0], [0, 1], [0, 2], [0, 4]],
    ask: [[0, 0], [1, 0], [2, 0], [2, 1], [1, 2], [1, 4]],
    z4: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [3, 1], [2, 2], [1, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4]],
    plus: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
    drop: [[1, 0], [0, 1], [1, 1], [0, 2], [1, 2]],
    dot: [[0, 0]]
  };
  function pose(P) {
    P = P || {};
    const fx = P.fx | 0, fy = P.fy | 0, turn = P.turn | 0, sq = P.sq | 0, pl = P.pl | 0, pr = P.pr | 0,
      eyes = P.eyes !== false, thrust = P.thrust == null ? 1 : P.thrust, tick = P.tick | 0;
    const g = new Uint8Array(CW * CH);
    const p = (x, y, c) => { if (x >= 0 && x < CW && y >= 0 && y < CH) g[y * CW + x] = c };
    const by = AY - 2 + (sq < 0 ? 1 : 0) - (sq > 0 ? 1 : 0), left = AX - 3, right = AX + 2, pt = by, pb = by + 4;
    for (let y = pt; y <= pb; y++) for (let x = left; x <= right; x++) p(x, y, W);
    if (turn > 0) for (let y = pt; y <= pb; y++) p(left, y, S);
    if (turn < 0) for (let y = pt; y <= pb; y++) p(right, y, S);
    const prow = by + (sq < 0 ? 1 : 0) - (sq > 0 ? 1 : 0);
    [[-1, pl], [1, pr]].forEach(([sgn, ang]) => {
      const sx = sgn < 0 ? left - 1 : right + 1;
      p(sx, by + 1, G); p(sx, by + 2, G);
      const w = (turn !== 0 && sgn === turn) ? 2 : 5, a = Math.abs(ang), sg = Math.sign(ang);
      const lift = a >= 2 ? sg : 0, step = (a === 1 || a === 3) ? sg : 0;
      for (let j = 0; j < w; j++) {
        const x = sx + sgn * (j + 1), off = lift + (j >= ((w + 1) >> 1) ? step : 0);
        for (let k = 0; k < 5; k++) p(x, prow + k + off, PANEL[k]);
      }
    });
    const mc = AX - 1, ml = sq < 0 ? 1 : sq > 0 ? 3 : 2;
    for (let k = 0; k < ml; k++) { p(mc, pt - 1 - k, W); p(mc + 1, pt - 1 - k, W) }
    const dr = pt - 1 - ml;
    for (let x = mc - 1; x < mc + 3; x++) p(x, dr, W);
    const ex0 = AX - 2 + fx, ex1 = AX + 1 + fx, ey = by + 1 + fy;
    [ex0, ex1].forEach(x => { if (eyes) p(x, ey, K); p(x, ey + 1, K) });
    p(AX - 1 + fx, ey + 2, K); p(AX + fx, ey + 2, K);
    p(AX - 1, pb + 1, B); p(AX, pb + 1, B);
    const n = [0, [1, 2, 1][tick % 3], [2, 3, 2][tick % 3], [3, 4, 4][tick % 3], [4, 5, 5][tick % 3]][Math.max(0, Math.min(4, thrust))];
    for (let k = 0; k < n; k++) {
      const c = F[Math.min(3, Math.max(0, k + (4 - n)))], tip = k === n - 1 && n >= 3;
      if (tip) p(AX - 1 + [0, 1, 1][tick % 3], pb + 2 + k, c); else { p(AX - 1, pb + 2 + k, c); p(AX, pb + 2 + k, c) }
    }
    /* extras: little pixel signs beside him, never on his face */
    const put = (sh, x, y, c) => sh.forEach(([a, b]) => p(x + a, y + b, c));
    const gl = P.g;
    if (gl === 'bang') put(GLYPH.bang, AX + 11, dr - 4, Y);
    if (gl === 'ask') put(GLYPH.ask, AX + 9, dr - 4, Y);
    if (gl === 'spark') {
      const A = (tick >> 1) % 2 ? [[-12, -5], [9, -7], [-10, 5], [10, 4]] : [[-10, -8], [11, -3], [-12, 2], [8, 7]];
      A.forEach(([a, b]) => put(GLYPH.plus, AX + a, AY + b, Y));
    }
    if (gl === 'dizzy') {
      const R = [[-6, 0], [-4, -2], [0, -3], [4, -2], [6, 0], [4, 2], [-4, 2]];
      for (let i = 0; i < 3; i++) { const [a, b] = R[(tick + i * 2) % 7]; put(GLYPH.dot, AX + a, dr + b - 3, Y) }
    }
    if (gl === 'drop') put(GLYPH.drop, right + 4, pt - 7 + ((tick >> 2) % 2), D);
    /* ink outline */
    const o = g.slice();
    for (let y = 0; y < CH; y++) for (let x = 0; x < CW; x++) {
      if (g[y * CW + x]) continue;
      if ((x > 0 && g[y * CW + x - 1]) || (x < CW - 1 && g[y * CW + x + 1]) || (y > 0 && g[(y - 1) * CW + x]) || (y < CH - 1 && g[(y + 1) * CW + x])) o[y * CW + x] = O;
    }
    /* thin signs drawn after the outline, in dark blue, so they stay crisp */
    const q = (sh, x, y) => sh.forEach(([a, b]) => { if (x + a >= 0 && x + a < CW && y + b >= 0 && y + b < CH) o[(y + b) * CW + x + a] = L });
    if (gl === 'zz') { const u = tick % 12; q(GLYPH.z4, AX + 7, dr - 4 - (u >> 2)) }
    if (gl === 'think') { const u = tick % 8; if (u >= 2) q(GLYPH.dot, AX + 6, dr - 1); if (u >= 4) q(GLYPH.dot, AX + 8, dr - 3); if (u >= 6) q(GLYPH.dot, AX + 10, dr - 5) }
    return o;
  }

  /* ---------------------------------------------------------------- MOVES: poses on twos (15 per second) */
  /* Each move: n frames (or loop), f(k, a) -> {x, y (grid offsets), P}. a = extra arguments (direction ...). */
  const bob = k => ((k >> 3) & 1) ? -1 : 0, br = k => ((k >> 3) & 1);
  const MOVES = {
    idle: { loop: 1, f: k => ({ y: bob(k), P: { pl: br(k), pr: br(k) } }) },
    hover: { loop: 1, f: k => ({ y: ((k >> 2) & 1) ? -1 : 0, P: { pl: ((k >> 1) & 1) ? -1 : 0, pr: ((k >> 1) & 1) ? 0 : -1, fy: -1 } }) },
    curious: { loop: 1, f: k => ({ y: bob(k), P: { pl: -1, pr: -1, sq: ((k >> 4) & 1) ? 0 : -1 } }) },
    boop: { n: 8, f: k => [{ y: 1, P: { sq: -1, eyes: false, pl: 2, pr: 2, thrust: 0 } }, { y: 1, P: { sq: -1, eyes: false, pl: 2, pr: 2, thrust: 0 } },
      { y: -1, P: { sq: 1, pl: -3, pr: -3, thrust: 3 } }, { y: -1, P: { sq: 1, pl: -3, pr: -3, thrust: 2 } }, { P: { pl: 3, pr: -3 } }, { P: { pl: -2, pr: 2 } }, { P: { pl: 1, pr: -1 } }, { P: {} }][k] },
    bonk: { n: 10, f: k => k < 2 ? { y: 1, P: { sq: -1, fy: -1, pl: 2, pr: 2, g: 'dizzy', thrust: 0 } } : { x: k < 6 ? (k & 1 ? 1 : -1) : 0, P: { fy: -1, g: k < 8 ? 'dizzy' : '', pl: [3, -3, 2, -2, 1, -1, 0, 0][k - 2], pr: [-3, 3, -2, 2, -1, 1, 0, 0][k - 2] } } },
    flipL: { n: 10, f: k => ({ x: k < 5 ? 1 : 0, P: { turn: k < 6 ? 1 : 0, fx: k < 6 ? 1 : 0, pl: [-3, -3, 3, -3, 2, -1, 1, 0, 0, 0][k], pr: [1, 1, 0, 1, 0, 0, 0, 0, 0, 0][k], thrust: k < 3 ? 2 : 1 } }) },
    flipR: { n: 10, f: k => ({ x: k < 5 ? -1 : 0, P: { turn: k < 6 ? -1 : 0, fx: k < 6 ? -1 : 0, pr: [-3, -3, 3, -3, 2, -1, 1, 0, 0, 0][k], pl: [1, 1, 0, 1, 0, 0, 0, 0, 0, 0][k], thrust: k < 3 ? 2 : 1 } }) },
    hotfoot: { n: 14, f: k => ({ y: [0, -2, -3, -4, -4, -4, -3, -3, -2, -1, -1, 0, 0, 0][k], x: k > 2 && k < 7 ? ((k & 1) ? 1 : -1) : 0, P: { sq: k < 6 ? 1 : 0, fy: 1, thrust: k < 6 ? 4 : k < 10 ? 2 : 1, pl: k < 6 ? -3 : 1, pr: k < 6 ? -3 : 1, g: k > 1 && k < 7 ? 'bang' : '' } }) },
    giggle: { n: 14, f: k => ({ x: (k & 1) ? 1 : -1, y: ((k >> 1) & 1) ? -1 : 0, P: { pl: (k & 1) ? -3 : 3, pr: (k & 1) ? 3 : -3, fx: (k & 1) ? 1 : -1, turn: k % 4 === 0 ? -1 : k % 4 === 2 ? 1 : 0, eyes: k !== 6 } }) },
    dizzy: { n: 30, f: k => { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]][(k >> 1) % 4]; return { x: [0, 1, 1, 0, -1, -1][(k >> 2) % 6], P: { fx: c[0], fy: c[1], g: 'dizzy', pl: (k >> 2) & 1 ? 2 : 1, pr: (k >> 2) & 1 ? 1 : 2, thrust: 1 } } } },
    startled: { n: 16, f: k => k === 0 ? { y: 1, P: { sq: -1, pl: 2, pr: 2 } } : k < 4 ? { y: -1 - k, P: { sq: 1, pl: -3, pr: -3, thrust: 3, g: 'bang' } } : k < 10 ? { y: -3, x: (k & 1) ? 1 : -1, P: { pl: -2, pr: -2, g: 'bang', thrust: 2 } } : { y: -3 + (k - 9), P: { pl: 1, pr: 1 } } },
    shakeoff: { n: 10, f: k => ({ P: { turn: [-1, -1, 1, 1, -1, 1, 0, 0, 0, 0][k], fx: [-1, -1, 1, 1, -1, 1, 0, 0, 0, 0][k], pl: [1, 1, -1, -1, 1, -1, 0, 0, 0, 0][k], pr: [-1, -1, 1, 1, -1, 1, 0, 0, 0, 0][k] } }) },
    celebrate: { n: 32, f: k => {
      const y = [0, 1, -1, -3, -5, -6, -7, -7, -7, -7, -7, -7, -7, -7, -6, -5, -4, -3, -2, -1, 0, 1, 0, 0, -1, -2, -2, -1, 0, 0, 0, 0][k];
      const sp = k >= 6 && k < 14, t = sp ? [-1, 0, 1, 0][((k - 6) >> 1) % 4] : 0;
      return { y, P: { sq: k === 1 || k === 21 ? -1 : (k > 1 && k < 6) ? 1 : 0, turn: t, fx: t, pl: (k >> 1) & 1 ? -3 : -1, pr: (k >> 1) & 1 ? -1 : -3, thrust: k < 6 ? 4 : k < 14 ? 2 : 1, g: k > 4 && k < 28 ? 'spark' : '' } };
    } },
    wave: { n: 16, f: k => ({ y: bob(k), P: { pr: ((k >> 1) & 1) ? -1 : -3, pl: 1, fx: 0 } }) },
    salute: { n: 24, f: k => ({ y: k < 2 ? 1 : 0, P: { sq: k < 2 ? -1 : (k < 20 ? 1 : 0), pr: k < 3 ? 0 : k < 20 ? -3 : 1, pl: k < 20 ? 0 : 1, thrust: k < 20 ? 2 : 1 } }) },
    nod: { n: 8, f: k => ({ y: [0, 1, 1, 0, 0, 1, 0, 0][k], P: { fy: [0, 1, 1, 0, 0, 1, 0, 0][k], pl: [0, 1, 1, 0, 0, 1, 0, 0][k], pr: [0, 1, 1, 0, 0, 1, 0, 0][k] } }) },
    think: { loop: 1, f: k => ({ y: bob(k), P: { fy: -1, fx: [-1, -1, 0, 1, 1, 0][(k >> 2) % 6], turn: [-1, 0, 0, 1, 0, 0][(k >> 2) % 6], g: 'think', pl: br(k), pr: 1 - br(k) } }) },
    read: { loop: 1, f: k => ({ y: bob(k), P: { fy: 1, fx: [-1, 0, 1, 1, -1, 0, 1, 1][(k >> 1) % 8], pl: 1, pr: 1 } }) },
    nervous: { loop: 1, f: k => ({ x: (k & 1) ? 1 : 0, P: { fx: ((k >> 3) & 1) ? 1 : -1, pl: (k & 1) ? 1 : 2, pr: (k & 1) ? 2 : 1, g: 'drop', thrust: 2 } }) },
    doze: { loop: 1, f: k => { const s = Math.min(k, 12); return { y: Math.round(s / 4), P: { eyes: false, thrust: 0, pl: s < 4 ? 1 : s < 8 ? 2 : 3, pr: s < 4 ? 1 : s < 8 ? 2 : 3, fy: s > 8 ? 1 : 0, sq: k > 12 && ((k >> 4) & 1) ? -1 : 0, g: k > 10 ? 'zz' : '' } } } },
    jolt: { n: 12, f: k => ({ y: [3, 0, -2, -2, -2, -2, -2, -1, -1, 0, 0, 0][k], x: k > 1 && k < 6 ? ((k & 1) ? 1 : -1) : 0, P: { sq: k > 0 && k < 5 ? 1 : 0, fy: k < 5 ? -1 : 0, pl: k < 5 ? -3 : [1, -1, 1, -1, 0, 0, 0][k - 5], pr: k < 5 ? -3 : [-1, 1, -1, 1, 0, 0, 0][k - 5], thrust: k < 5 ? 4 : 1, g: k > 0 && k < 6 ? 'bang' : '', turn: k >= 6 && k < 8 ? -1 : k >= 8 && k < 10 ? 1 : 0, fx: k >= 6 && k < 8 ? -1 : k >= 8 && k < 10 ? 1 : 0 } }) },
    shrug: { n: 16, f: k => ({ y: k > 2 && k < 11 ? -1 : 0, P: { pl: k > 2 && k < 11 ? -2 : 1, pr: k > 2 && k < 11 ? -2 : 1, fx: k > 3 && k < 11 ? ((k >> 1) & 1 ? 1 : -1) : 0, g: k > 3 && k < 12 ? 'ask' : '' } }) },
    point: { n: 24, f: (k, a) => { const d = a && a.dir < 0 ? -1 : 1; const up = a && a.up ? -1 : 0; const w = (k >> 1) & 1;
      return { x: k > 1 ? d : 0, y: up && k > 1 ? -1 : 0, P: { fx: d, fy: up, pl: d < 0 ? (w ? -1 : -3) : 1, pr: d > 0 ? (w ? -1 : -3) : 1 } } } },
    boost: { loop: 1, f: (k, a) => { const d = a && a.dir ? Math.sign(a.dir) : 0; return { P: { sq: 1, thrust: 4, turn: d, fx: d, fy: a && a.up ? -1 : a && a.down ? 1 : 0, pl: -3, pr: -3 } } } },
    brake: { n: 6, f: k => ({ y: k < 2 ? 1 : 0, P: { sq: k < 2 ? -1 : 0, pl: [3, 3, -2, 1, 0, 0][k], pr: [3, 3, -2, 1, 0, 0][k], thrust: k < 2 ? 0 : 1 } }) },
    dangle: { loop: 1, f: (k, a) => { const v = a && a.vx || 0, t = v > 2 ? -1 : v < -2 ? 1 : 0; return { P: { thrust: 0, fy: 1, fx: -t, turn: t, sq: 1, pl: t > 0 ? 1 : 3, pr: t < 0 ? 1 : 3 } } } },
    tumble: { loop: 1, f: k => { const t = [-1, 0, 1, 0][(k >> 1) % 4]; return { P: { turn: t, fx: t, fy: [-1, 1][(k >> 2) & 1], thrust: 0, pl: (k & 1) ? -3 : 3, pr: (k & 1) ? 3 : -3 } } } },
    bump: { n: 4, f: k => ({ P: { sq: -1, eyes: k !== 0, pl: 3, pr: 3, thrust: 0, g: 'dizzy' } }) },
    peek: { loop: 1, f: (k, a) => { const d = a && a.dir < 0 ? -1 : 1; return { y: bob(k), P: { turn: d, fx: d, pl: d < 0 ? 1 : 0, pr: d > 0 ? 1 : 0 } } } },
    search: { loop: 1, f: k => ({ y: bob(k), P: { fx: [-1, -1, 0, 1, 1, 0][(k >> 3) % 6], fy: (k >> 5) & 1 ? 1 : 0, turn: [-1, 0, 0, 1, 0, 0][(k >> 3) % 6], g: (k % 64) < 24 ? 'ask' : '', pl: br(k), pr: 1 - br(k), thrust: 1 } }) },
    relaxed: { loop: 1, f: k => ({ y: ((k >> 4) & 1) ? 1 : 0, P: { pl: 2, pr: 2, thrust: 1, fy: 0 } }) },
    still: { loop: 1, f: () => ({ P: {} }) }
  };

  /* ---------------------------------------------------------------- setup */
  /* the site's Full screen button (assets/fs.js) shows every page inside one full-screen frame: Orbit runs there too,
     but not in frames inside it (the presenter's slide previews) */
  let shellFrame = false; try { shellFrame = window.parent === window.top && !!window.top.__aclShell } catch (e) {}
  if (window.top !== window && !shellFrame && !document.documentElement.hasAttribute('data-orbit-frame')) { window.Orbit = { pose, MOVES, CW, CH, AX, AY, COL }; return }
  const FR = !!window.ACL_FR || document.documentElement.lang === 'fr';
  const T = (en, fr) => FR ? fr : en;
  const RM = { get matches() { return mq.matches || !!window.ORBIT_STILL || /[?&]orbit=still\b/.test(location.search) } }, mq = matchMedia('(prefers-reduced-motion: reduce)');
  const path = location.pathname;
  let KIND = 'other';
  const kind = () => document.documentElement.getAttribute('data-orbit') || (document.body && document.body.getAttribute('data-orbit')) ||
    (/\/slides(\.fr)?\.html$/.test(path) ? 'slides' : /\/game(\.fr)?\.html$/.test(path) ? 'game' : /\/takehome(\.fr)?\.html$/.test(path) ? 'takehome' :
      /presenter\.html$/.test(path) ? 'presenter' : /lessons\.html$/.test(path) ? 'list' : /lesson\.html$/.test(path) ? 'lesson' :
        /reviews\.html$/.test(path) ? 'reviews' : /404\.html$/.test(path) ? '404' : /orbit-demo\.html$/.test(path) ? 'demo' :
          (/\/$/.test(path) || /index\.html$/.test(path)) && document.body && document.body.classList.contains('splash') ? 'home' : 'other');
  const KEY = 'acl-orbit';
  let store = {}; try { store = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)) } catch (e) {} };
  const params = new URLSearchParams(location.search);
  if (params.get('orbit') === 'off') return;
  if (params.get('orbit') === 'on') { store.hidden = false; save() }
  if (store.spot) { delete store.spot; save() }     /* older test copies remembered drop spots */

  const css = document.createElement('style');
  css.textContent = `
#orbit{position:fixed;left:0;top:0;z-index:2147482990;pointer-events:none;image-rendering:pixelated;image-rendering:crisp-edges;contain:strict}
#orbit-k{position:fixed;z-index:2147482991;width:10px;height:10px;opacity:0;pointer-events:none;border:0;padding:0;margin:0;background:none}
#orbit-k:focus-visible{opacity:1;outline:3px solid #ffcf24;outline-offset:2px;background:transparent}
#orbit-x{position:fixed;z-index:2147482992;width:22px;height:22px;border-radius:50%;border:2px solid #16132e;background:#fff;color:#16132e;font:700 14px/16px "Helvetica Neue",Arial,sans-serif;text-align:center;padding:0;cursor:pointer;display:none;box-shadow:0 1px 0 #16132e}
#orbit-x:hover{background:#16132e;color:#fff}
#orbit-x.on{display:block}
#orbit-b{position:fixed;left:0;top:0;z-index:2147482989;max-width:220px;background:#fff;color:#16132e;border:2px solid #16132e;padding:7px 10px;font:600 14px/1.25 "Helvetica Neue",Helvetica,Arial,sans-serif;box-shadow:3px 3px 0 #16132e;pointer-events:none;opacity:0;transition:opacity .15s}
#orbit-b.on{opacity:1}
#orbit-back{position:fixed;z-index:2147482988;bottom:max(6px,env(safe-area-inset-bottom));width:34px;height:22px;border:2px solid #16132e;background:#fff;padding:0;cursor:pointer;opacity:.45;display:none}
#orbit-back:hover,#orbit-back:focus-visible{opacity:1}
#orbit-back canvas{display:block;margin:auto;image-rendering:pixelated}
#orbit-back.on{display:block}
#orbit-halo{position:fixed;left:0;top:0;z-index:2147482987;pointer-events:none;border-radius:50%;background:radial-gradient(closest-side,rgba(143,211,255,.5),rgba(143,211,255,.22) 55%,rgba(143,211,255,0) 100%);will-change:transform}
.orbit-ripple{position:fixed;z-index:2147482986;pointer-events:none;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(255,255,255,.55),inset 0 0 12px rgba(255,255,255,.35);-webkit-backdrop-filter:blur(1.2px);backdrop-filter:blur(1.2px)}
.orbit-ripple.lg{-webkit-backdrop-filter:none;backdrop-filter:none}
#orbit-t{position:fixed;left:0;top:0;z-index:2147482993;box-sizing:border-box;width:max-content;max-width:min(300px,calc(100vw - 16px));padding:11px 14px 12px;background:rgba(255,255,255,.74);-webkit-backdrop-filter:blur(16px) saturate(120%);backdrop-filter:blur(16px) saturate(120%);border:1px solid #000;color:#000;font:400 15px/1.38 "Helvetica Neue",Helvetica,Arial,sans-serif;text-align:left;box-shadow:inset 0 1px 0 rgba(255,255,255,.8),0 8px 24px rgba(20,40,80,.12);pointer-events:none;opacity:0;visibility:hidden;transition:opacity .18s ease,visibility 0s linear .18s}
#orbit-t.on{opacity:1;visibility:visible;transition:opacity .18s ease,visibility 0s}
#orbit-t b{display:block;font-weight:700;font-size:13px;margin:0 0 3px}
#orbit-t i{position:absolute;left:var(--tx,50%);width:9px;height:9px;margin-left:-5px;background:inherit;border:solid #000;border-width:0 1px 1px 0;transform:rotate(45deg);-webkit-backdrop-filter:none;backdrop-filter:none;background:rgba(255,255,255,.92)}
#orbit-t.up i{bottom:-6px}
#orbit-t.dn i{top:-6px;transform:rotate(225deg)}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){#orbit-t{background:rgba(255,255,255,.97)}}
@media print{#orbit,#orbit-k,#orbit-x,#orbit-b,#orbit-t,#orbit-back,#orbit-halo,.orbit-ripple{display:none!important}}`;
  document.head.appendChild(css);

  const VW = () => document.documentElement.clientWidth || window['inner' + 'Width'], VH = () => document.documentElement.clientHeight || window['inner' + 'Height'];
  /* ---------------------------------------------------------------- drawing */
  const cache = new Map();
  function sprite(P) {
    const key = JSON.stringify(P);
    let c = cache.get(key); if (c) return c;
    const g = pose(P); c = { g, cv: document.createElement('canvas') };
    c.cv.width = CW; c.cv.height = CH;
    const x = c.cv.getContext('2d'), im = x.createImageData(CW, CH);
    for (let i = 0; i < g.length; i++) if (g[i]) { const h = COL[g[i]]; im.data[i * 4] = parseInt(h.substr(1, 2), 16); im.data[i * 4 + 1] = parseInt(h.substr(3, 2), 16); im.data[i * 4 + 2] = parseInt(h.substr(5, 2), 16); im.data[i * 4 + 3] = 255 }
    x.putImageData(im, 0, 0);
    if (cache.size > 600) cache.clear();
    cache.set(key, c); return c;
  }

  const cv = document.createElement('canvas'); cv.id = 'orbit'; cv.setAttribute('aria-hidden', 'true');
  const ctx = cv.getContext('2d');
  const kb = document.createElement('button'); kb.id = 'orbit-k'; kb.type = 'button';
  kb.setAttribute('aria-label', T('Orbit, the lesson helper. Press Enter to poke him, Enter twice or the question mark for a tip about this page, Delete to hide him.', 'Orbit, l’assistant des leçons. Appuyez sur Entrée pour le toucher, deux fois sur Entrée ou sur le point d’interrogation pour un conseil sur cette page, sur Supprimer pour le cacher.'));
  const xb = document.createElement('button'); xb.id = 'orbit-x'; xb.type = 'button'; xb.textContent = '×';
  xb.setAttribute('aria-label', T('Hide Orbit', 'Cacher Orbit')); xb.title = T('Hide Orbit', 'Cacher Orbit');
  const bub = document.createElement('div'); bub.id = 'orbit-b'; bub.setAttribute('role', 'status');
  /* the tip bubble a double tap opens (frosted glass like the site's filter bar) */
  const tipEl = document.createElement('div'); tipEl.id = 'orbit-t'; tipEl.setAttribute('role', 'status'); tipEl.setAttribute('aria-live', 'polite');
  /* a soft light-blue halo behind him, on its own layer so his pixels are never filtered (January 2027) */
  const halo = document.createElement('div'); halo.id = 'orbit-halo'; halo.setAttribute('aria-hidden', 'true');
  const back = document.createElement('button'); back.id = 'orbit-back'; back.type = 'button';
  back.setAttribute('aria-label', T('Bring Orbit back', 'Ramener Orbit')); back.title = T('Bring Orbit back', 'Ramener Orbit');
  [cv, kb, xb, back].forEach(e => e.setAttribute('data-noclick', ''));

  /* size: 1 grid pixel = s screen pixels */
  let s = 4;
  function scale() {
    const w = VW(), h = VH(), m = Math.min(w, h);
    if (KIND === 'slides') return Math.max(2, Math.round(h / 240));
    if (KIND === 'demo') return 4;
    return m < 520 ? 2 : (w >= 1000 && h >= 640) ? 4 : 3;
  }
  /* state */
  const st = {
    x: 0, y: 0,            /* top-left of the canvas, CSS px (float) */
    hx: 0, hy: 0,          /* home spot */
    move: 'idle', k: 0, args: null, queue: [], after: null,
    fly: null,             /* {x0,y0,x1,y1,t0,dur,then} */
    vx: 0, vy: 0, phys: false,
    drag: null, hidden: !!store.hidden, gone: false,
    blinkAt: 0, lastInput: performance.now(), pokes: [], px: -1, py: -1, ptT: 0,
    over: false, lookAt: null, lookUntil: 0, scrollLag: 0, base: 'idle', baseArgs: null
  };
  let ox = 0, oy = 0, lastKey = '';

  function play(name, args, then) {
    if (!MOVES[name]) return;
    st.move = name; st.k = 0; st.args = args || null; st.after = then || null;
  }
  function setBase(name, args) { const same = st.move === st.base; st.base = name; st.baseArgs = args || null; if (same || MOVES[st.move].loop) { st.move = name; st.args = st.baseArgs; st.k = 0 } }
  function busy() { return !MOVES[st.move].loop || st.fly || st.drag || st.phys }

  /* where his body is, on screen (visible sprite box, not the whole canvas) */
  const box = () => ({ l: st.x + 6 * s, t: st.y + 5 * s, r: st.x + 26 * s, b: st.y + 22 * s, cx: st.x + AX * s, cy: st.y + AY * s });

  /* ---------------------------------------------------------------- home spots and keeping clear of content */
  const safeB = () => 8 + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sab')) || 0);
  function dockSpot() {
    const w = VW(), h = VH(), cw = CW * s, ch = CH * s;
    const leftSide = KIND === 'slides' || KIND === 'game' || KIND === 'presenter';
    let x = leftSide ? 10 - 6 * s : w - cw + 6 * s - 10, y = h - ch + 6 * s - 14;
    if (KIND === 'slides') y -= 34;          /* above the slide dots */
    if (KIND === 'presenter') { x = 24 - 6 * s; y = h - ch + 6 * s - 12 }   /* under Back and Next, watching the slide */
    return clamp(x, y);
  }
  /* RULE (Laksh): he is always fully on screen, unless he has been closed with the ×. These are the
     limits for the top-left of his canvas that keep every pixel he draws (panels, flame, signs) inside. */
  const lim = () => [-2 * s, VW() - 30 * s, -1 * s, VH() - 25 * s];
  function clamp(x, y, free) {
    if (free && st.gone) return [x, y];
    const [x0, x1, y0, y1] = lim(); return [Math.max(x0, Math.min(x1, x)), Math.max(y0, Math.min(y1, y))];
    const cw = CW * s, ch = CH * s;
    return [Math.max(-6 * s, Math.min(VW() - cw + 6 * s, x)), Math.max(-4 * s, Math.min(VH() - ch + 5 * s, y))];
  }
  const BLOCK = 'a,button,input,select,textarea,label,summary,[role=button],h1,h2,h3,h4,p,li,td,th,dt,dd,figcaption,img,video,iframe,blockquote,pre,.opt,.piece,.card,.qr,#qb,#fb';
  function blocked(x, y) {
    const S = [[AX, AY], [8, AY], [24, AY], [AX, 8], [AX, 19], [10, 16], [22, 16]];
    for (const [gx, gy] of S) {
      const px = x + gx * s, py = y + gy * s;
      if (px < 0 || py < 0 || px >= VW() || py >= VH()) continue;
      const els = document.elementsFromPoint(px, py);
      for (const el of els) {
        if (el === cv || el === document.body || el === document.documentElement) continue;
        if (el.id && el.id.indexOf('orbit') === 0) continue;
        const m = el.closest(BLOCK) || ([...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) ? el : null);
        if (m && !m.closest('#orbit-b')) { const r = m.getBoundingClientRect(); if (r.width > 0 && r.height > 0 && getComputedStyle(m).visibility !== 'hidden') return m }
        break;
      }
    }
    return null;
  }
  /* find the nearest clear spot: up the same side, then the other side */
  function clearSpot(x, y) {
    if (!blocked(x, y)) return null;
    const step = 8 * s, sides = [x, VW() - x - CW * s];
    for (const sx of sides) for (let dy = 0; dy < VH() * .6; dy += step) {
      const c = clamp(sx, y - dy); if (!blocked(c[0], c[1])) return c;
    }
    return null;
  }
  let avoidT = 0;
  /* his spot at the side: he always goes back there on his own, and moves aside (always fully on screen)
     only while text or a button is under it */
  function avoid(force) {
    if (st.drag || st.phys || st.fly || st.hidden || st.gone || performance.now() < (st.holdUntil || 0)) return;
    if (PLACE.noHome) {                     /* the lost-signal page: he roams, and only moves off content */
      if (!blocked(st.x, st.y)) return;
      const sp = clearSpot(st.x, st.y); if (sp) flyTo(sp[0], sp[1], { speed: 700 }); return;
    }
    const [hx, hy] = PLACE.homeSpot ? PLACE.homeSpot() : dockSpot();
    let sp = !blocked(hx, hy) ? [hx, hy] : clearSpot(hx, hy);
    if (sp) {
      if (Math.hypot(sp[0] - st.x, sp[1] - st.y) > 8) { if (st.tuck) { st.tuck = false; setBase(st.preTuck || 'idle') } flyTo(sp[0], sp[1], { speed: 600 }) }
      return;
    }
    /* nowhere clear (a phone page full of text): he sits in his corner, fully on screen (never half off the edge) */
    if (st.tuck) { st.tuck = false; setBase(st.preTuck || 'idle') }
    if (Math.hypot(hx - st.x, hy - st.y) > 8) flyTo(hx, hy, { speed: 600 });
  }

  /* ---------------------------------------------------------------- travel */
  function flyTo(x, y, o = {}) {
    [x, y] = clamp(x, y, o.free);
    const d = Math.hypot(x - st.x, y - st.y);
    if (RM.matches || d < 2) { st.x = x; st.y = y; if (o.then) o.then(); return }
    const dur = Math.max(180, Math.min(1600, d / (o.speed || 520) * 1000));
    st.fly = { x0: st.x, y0: st.y, x1: x, y1: y, t0: performance.now(), dur, then: o.then, quiet: o.quiet };
    if (o.pose) { st.move = o.pose; st.args = null } else { st.move = 'boost'; st.args = { dir: Math.abs(x - st.x) > 20 ? x - st.x : 0, up: y < st.y - 20, down: y > st.y + 20 } } st.k = 0;
  }
  const ease = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;

  /* ---------------------------------------------------------------- speech bubble */
  let bubT = 0;
  function say(text, ms) {
    if (!text || st.hidden || tipOn()) return;
    bub.textContent = text; bub.classList.add('on'); placeBubble();
    clearTimeout(bubT); bubT = setTimeout(() => bub.classList.remove('on'), ms || 2600);
  }
  function placeBubble() {
    if (!bub.classList.contains('on')) return;
    const b = box(), bw = bub.offsetWidth, bh = bub.offsetHeight;
    let x = b.cx - bw / 2, y = b.t - bh - 10;
    if (y < 6) y = b.b + 8;
    x = Math.max(6, Math.min(VW() - bw - 6, x));
    bub.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  }

  /* ---------------------------------------------------------------- the frame loop */
  let last = 0, acc = 0, running = false;
  function frame(t) {
    if (!running) return;
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(100, t - (last || t)); last = t;
    /* travel */
    if (st.fly) {
      const u = Math.min(1, (t - st.fly.t0) / st.fly.dur), e = ease(u);
      st.x = st.fly.x0 + (st.fly.x1 - st.fly.x0) * e; st.y = st.fly.y0 + (st.fly.y1 - st.fly.y0) * e;
      if (u >= 1) { const f = st.fly; st.fly = null; if (!f.quiet) play('brake'); else backToBase(); if (f.then) f.then() }
    }
    /* thrown: drifts in space, bounces off the screen edges */
    if (st.phys) {
      const k = dt / 1000;
      st.x += st.vx * k; st.y += st.vy * k;
      const fr = Math.pow(.18, k); st.vx *= fr; st.vy *= fr;
      const [minX, maxX, minY, maxY] = lim();
      let hit = false;
      if (st.x < minX) { st.x = minX; st.vx = Math.abs(st.vx) * .55; hit = true }
      if (st.x > maxX) { st.x = maxX; st.vx = -Math.abs(st.vx) * .55; hit = true }
      if (st.y < minY) { st.y = minY; st.vy = Math.abs(st.vy) * .55; hit = true }
      if (st.y > maxY) { st.y = maxY; st.vy = -Math.abs(st.vy) * .55; hit = true }
      if (hit && Math.hypot(st.vx, st.vy) > 120) { st.move = 'bump'; st.k = 0; st.after = () => { if (st.phys) { st.move = 'tumble'; st.k = 0 } } }
      if (Math.hypot(st.vx, st.vy) < 60) {
        st.phys = false; st.vx = st.vy = 0;
        remember();
        play('shakeoff', null, () => play('nod'));
      }
    }
    /* poses on twos: 15 per second */
    acc += dt;
    let changed = false;
    while (acc >= 66.6) {
      acc -= 66.6; st.k++; changed = true;
      const M = MOVES[st.move];
      if (!M.loop && st.k >= M.n) { const a = st.after; st.after = null; backToBase(); if (a) a() }
    }
    /* scroll lag springs back */
    if (st.scrollLag) { st.scrollLag *= Math.pow(.02, dt / 1000); if (Math.abs(st.scrollLag) < .5) st.scrollLag = 0 }
    draw(t, changed);
  }
  function backToBase() { st.move = st.base; st.args = st.baseArgs; st.k = 0 }

  function currentPose(t) {
    const M = MOVES[st.move];
    const r = M.f(RM.matches && M.loop ? 0 : st.k, st.args) || {};
    const P = Object.assign({ tick: RM.matches ? 0 : st.k }, r.P);
    /* eyes follow the pointer, or what the page points him at */
    const lookable = /^(idle|hover|curious|read|peek|relaxed|nervous|still)$/.test(st.move);
    if (lookable) {
      let tx = null, ty = null;
      if (st.lookAt && t < st.lookUntil) { const rr = st.lookAt.getBoundingClientRect ? st.lookAt.getBoundingClientRect() : null; if (rr) { tx = rr.left + rr.width / 2; ty = rr.top + rr.height / 2 } }
      else if (st.px >= 0 && t - st.ptT < 4000) { tx = st.px; ty = st.py }
      if (tx != null) {
        const b = box(), dx = tx - b.cx, dy = ty - b.cy;
        if (st.move !== 'read') { P.fx = Math.abs(dx) > 30 ? Math.sign(dx) : 0; P.fy = Math.abs(dy) > 30 ? Math.sign(dy) : 0 }
        else if (dy < -60) P.fy = -1;     /* reading something above him */
        if (st.move !== 'peek') P.turn = Math.abs(dx) > 260 && Math.abs(dx) > 1.6 * Math.abs(dy) ? Math.sign(dx) : 0;
      }
    }
    /* blinks (never while eyes are already shut) */
    if (!RM.matches && P.eyes !== false && /^(idle|hover|curious|read|think|peek|nervous|relaxed|search|still|wave|point)$/.test(st.move)) {
      if (t > st.blinkAt) { if (t > st.blinkAt + 130) st.blinkAt = t + 2200 + Math.random() * 4200; else P.eyes = false }
    }
    if (RM.matches) P.thrust = Math.min(P.thrust == null ? 1 : P.thrust, 1);
    return { P, x: r.x | 0, y: r.y | 0 };
  }

  /* the canvas holds one pixel per device pixel, and he moves in whole device pixels, so phones never blur him */
  const DPR = () => Math.max(1, window.devicePixelRatio || 1);
  function placeHalo(gx, gy) { const z = Math.round(CW * s * .78); halo.style.width = halo.style.height = z + 'px'; halo.style.transform = `translate(${Math.round(gx + AX * s - z / 2)}px,${Math.round(gy + AY * s - z / 2)}px)` }
  function sizeCanvas() { const d = DPR(); cv.width = Math.round(CW * s * d); cv.height = Math.round(CH * s * d); cv.style.width = CW * s + 'px'; cv.style.height = CH * s + 'px'; cv._d = d; lastKey = '' }
  function applyScale() {
    const ns = scale();
    if (ns !== s || cv._d !== DPR()) { const b = box(); s = ns; sizeCanvas(); st.x = b.cx - AX * s; st.y = b.cy - AY * s }
  }
  function draw(t, changed) {
    if (st.hidden && !st.gone) return;
    applyScale();
    const { P, x, y } = currentPose(t);
    /* every move snaps to his grid */
    let gx = Math.round(st.x / s) * s + x * s, gy = Math.round((st.y + st.scrollLag) / s) * s + y * s;
    if (!st.gone) { const [x0, x1, y0, y1] = lim(); gx = Math.max(Math.ceil(x0 / s) * s, Math.min(Math.floor(x1 / s) * s, gx)); gy = Math.max(Math.ceil(y0 / s) * s, Math.min(Math.floor(y1 / s) * s, gy)) }
    const key = JSON.stringify(P);
    if (key !== lastKey) { const sp = sprite(P); ctx.clearRect(0, 0, cv.width, cv.height); ctx.imageSmoothingEnabled = false; ctx.drawImage(sp.cv, 0, 0, cv.width, cv.height); lastKey = key; cur = sp }
    if (gx !== ox || gy !== oy) { const d = cv._d || 1; cv.style.left = Math.round(gx * d) / d + 'px'; cv.style.top = Math.round(gy * d) / d + 'px'; ox = gx; oy = gy; placeHalo(gx, gy); kb.style.left = (gx + AX * s - 5) + 'px'; kb.style.top = (gy + AY * s - 5) + 'px'; placeX(); placeBubble(); placeTip() }
  }
  let cur = null;

  /* ---------------------------------------------------------------- hit test on his own pixels */
  function hit(px, py, pad) {
    if (!cur || st.hidden) return null;
    const gx = Math.floor((px - ox) / s), gy = Math.floor((py - oy) / s);
    pad = pad || 0;
    for (let yy = gy - pad; yy <= gy + pad; yy++) for (let xx = gx - pad; xx <= gx + pad; xx++) {
      if (xx < 0 || yy < 0 || xx >= CW || yy >= CH) continue;
      const c = cur.g[yy * CW + xx];
      if (c) {
        /* which part was poked */
        const by = AY - 2;
        if (gy < by - 1) return 'dish';
        if (gy > by + 4) return 'thruster';
        if (gx < AX - 4) return 'panelL';
        if (gx > AX + 3) return 'panelR';
        return 'face';
      }
    }
    return null;
  }

  /* ---------------------------------------------------------------- poking, tickling, dragging, throwing */
  function poke(part) {
    const t = performance.now();
    st.lastInput = t;
    st.pokes = st.pokes.filter(p => t - p < 1800); st.pokes.push(t);
    const n = st.pokes.length;
    if (st.holdUntil && away()) remember();
    if (st.move === 'doze') { play('jolt'); return }
    if (RM.matches) { play({ panelL: 'flipL', panelR: 'flipR', dish: 'bonk', thruster: 'hotfoot' }[part] || 'boop'); return }
    if (n >= 6) { st.pokes = []; play('dizzy', null, flee); return }
    if (n >= 4) { play('giggle'); return }
    play({ panelL: 'flipL', panelR: 'flipR', dish: 'bonk', thruster: 'hotfoot' }[part] || 'boop');
    if (PLACE.poked) PLACE.poked(part);
  }
  /* after too many pokes he scoots to the other side of the screen and peeks back */
  function flee() {
    const b = box(), left = b.cx > VW() / 2;
    const x = left ? 8 - 6 * s : VW() - CW * s + 6 * s - 8;
    const y = Math.max(40, Math.min(VH() - CH * s, st.y - VH() * .15));
    flyTo(x, y, { speed: 900, then: () => { setTimeout(() => { if (!busy()) { st.move = 'peek'; st.args = { dir: left ? 1 : -1 }; st.k = 0; setTimeout(() => { if (st.move === 'peek') { backToBase(); remember() } }, 2600) } }, 350) } });
  }
  /* after a drop, a throw or a trip he hangs around for about 9 seconds, then flies back to his side spot.
     Another poke or drag while he is away starts the wait again. */
  const LINGER = 9000;
  const away = () => { const [hx, hy] = PLACE.homeSpot ? PLACE.homeSpot() : dockSpot(); return Math.hypot(hx - st.x, hy - st.y) > 8 };
  function remember() { st.holdUntil = performance.now() + LINGER; clearTimeout(remember.t); remember.t = setTimeout(() => avoid(), LINGER + 100) }


  let down = null, lpT = 0;
  addEventListener('pointerdown', e => {
    if (st.hidden || e.button > 0) return;
    const part = hit(e.clientX, e.clientY, e.pointerType === 'touch' ? 2 : 0);
    if (!part) { hideTip(); return }
    e.stopPropagation(); if (e.pointerType !== 'touch') e.preventDefault();
    down = { x: e.clientX, y: e.clientY, t: performance.now(), part, id: e.pointerId, ox: e.clientX - st.x, oy: e.clientY - st.y, hist: [] };
    if (e.pointerType === 'touch') { clearTimeout(lpT); lpT = setTimeout(() => { if (down && !st.drag) { showX(3000); down.long = true } }, 550) }
  }, true);
  addEventListener('pointermove', e => {
    st.px = e.clientX; st.py = e.clientY; st.ptT = performance.now(); st.lastInput = st.ptT;
    if (st.move === 'doze' && !down) play('jolt');
    if (down && e.pointerId === down.id) {
      const d = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      if (!st.drag && d > 6) { st.holdUntil = performance.now() + 60000; st.drag = true; st.tuck = false; st.fly = null; st.phys = false; clearTimeout(lpT); hideX(); bub.classList.remove('on'); hideTip(); taps = null; clearTimeout(tipT); try { cv.setPointerCapture && document.documentElement.setPointerCapture(e.pointerId) } catch (x) {} }
      if (st.drag) {
        e.preventDefault();
        const nx = e.clientX - down.ox, ny = e.clientY - down.oy;
        down.hist.push([performance.now(), nx, ny]); if (down.hist.length > 6) down.hist.shift();
        const vx = down.hist.length > 1 ? (nx - down.hist[down.hist.length - 2][1]) : 0;
        [st.x, st.y] = clamp(nx, ny);
        if (RM.matches) { st.move = 'still' } else { st.move = 'dangle'; st.args = { vx } }
      }
      return;
    }
    const part = hit(e.clientX, e.clientY, 1);
    const near = !part && Math.hypot(e.clientX - box().cx, e.clientY - box().cy) < 110;
    if (part !== null) document.documentElement.style.cursor = 'grab'; else if (st.over) document.documentElement.style.cursor = '';
    const was = st.over; st.over = !!part;
    if (st.over && !was) { clearTimeout(xT); xT = setTimeout(() => showX(), 700) }
    if (!st.over && was) { clearTimeout(xT); xT = setTimeout(() => { if (!xb.matches(':hover')) hideX() }, 900) }
    if (!busy() && !RM.matches) {
      const want = st.over ? 'hover' : near ? 'curious' : st.base;
      if (st.move !== want && (MOVES[st.move].loop)) { st.move = want; st.args = want === st.base ? st.baseArgs : null; st.k = 0 }
    }
  }, { capture: true, passive: false });
  addEventListener('pointerup', e => {
    if (!down || e.pointerId !== down.id) return;
    const d = down; down = null; clearTimeout(lpT);
    e.stopPropagation();
    if (st.drag) {
      st.drag = false;
      let vx = 0, vy = 0;
      if (d.hist.length > 1) { const a = d.hist[0], b = d.hist[d.hist.length - 1], dt = Math.max(16, b[0] - a[0]); if (performance.now() - b[0] < 90) { vx = (b[1] - a[1]) / dt * 1000; vy = (b[2] - a[2]) / dt * 1000 } }
      const sp = Math.hypot(vx, vy);
      if (!RM.matches && sp > 700) { st.vx = vx; st.vy = vy; st.phys = true; st.move = 'tumble'; st.k = 0 }
      else { play('brake'); remember() }
      suppressClick = performance.now();
      return;
    }
    if (d.long) { suppressClick = performance.now(); return }
    suppressClick = performance.now();
    if (performance.now() - d.t < 250 && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) tap(d.part);
    else { taps = null; poke(d.part) }
  }, true);
  addEventListener('pointercancel', () => { if (down && st.drag) { st.drag = false; play('brake') } down = null }, true);
  let suppressClick = 0;
  addEventListener('click', e => { if (performance.now() - suppressClick < 400 && !e.target.closest('#orbit-x,#orbit-back')) { e.stopPropagation(); e.preventDefault() } }, true);
  let touchOn = false;
  addEventListener('touchstart', e => { const t = e.touches[0]; touchOn = !!(t && hit(t.clientX, t.clientY, 2)); if (touchOn) e.stopPropagation() }, { passive: true, capture: true });
  addEventListener('touchmove', e => { if (st.drag) e.preventDefault(); if (touchOn) e.stopPropagation() }, { passive: false, capture: true });
  addEventListener('touchend', e => { if (touchOn) { e.stopPropagation(); if (e.cancelable) e.preventDefault(); touchOn = false } }, { passive: false, capture: true });

  /* DOUBLE TAP (January 2027): quick taps close together make a run. The first tap is the usual poke and ripple.
     A second one within DBL ms waits a moment: if no third tap comes, he opens the page's tip (no poke, no second
     ripple). A third or later tap makes it a tickle again, with the poke the second tap held back. A hold or a drag
     is never a tap, so it never counts. */
  const DBL = 380;
  let taps = null, tipT = 0;
  function tap(part) {
    const now = performance.now();
    if (taps && now - taps.t < DBL) taps.n++; else taps = { n: 1 };
    taps.t = now;
    if (taps.n === 1) { taps.part = part; if (tipOn()) hideTip(); ripple(); poke(part); return }
    if (taps.n === 2) {
      const run = taps; clearTimeout(tipT);
      tipT = setTimeout(() => { if (taps === run && run.n === 2) { taps = null; st.pokes.pop(); showTip() } }, DBL - 60);
      return;
    }
    clearTimeout(tipT); hideTip();
    if (taps.n === 3) poke(taps.part);
    ripple(); poke(part);
  }

  /* RIPPLE (January 2027): a quick tap or poke (never a hold or drag) sends a small ring of clear glass out around
     him, like a drop on a glassy puddle. In Chromium browsers it bends what is beneath it (an SVG displacement
     ring in backdrop-filter); elsewhere it is a faint frosted ring. Off with reduced motion. */
  const LG = /Chrome\/\d+/.test(navigator.userAgent) && !/CriOS|EdgiOS/.test(navigator.userAgent);
  let ringURL = null, ripN = 0, ripDefs = null;
  function ringMap() {
    if (ringURL) return ringURL;
    const N = 192, c = document.createElement('canvas'); c.width = c.height = N;
    const x = c.getContext('2d'); if (!x) return null;
    const im = x.createImageData(N, N), h = N / 2;
    for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
      const nx = (px + .5 - h) / h, ny = (py + .5 - h) / h, r = Math.hypot(nx, ny);
      const a = r > 0 && r < 1 ? Math.exp(-(((r - .74) / .14) ** 2)) * Math.min(1, (1 - r) * 6) : 0, k = (py * N + px) * 4;
      im.data[k] = 128 + Math.round(127 * a * (r ? nx / r : 0)); im.data[k + 1] = 128 + Math.round(127 * a * (r ? ny / r : 0)); im.data[k + 2] = 128; im.data[k + 3] = 255;
    }
    x.putImageData(im, 0, 0); ringURL = c.toDataURL('image/png'); return ringURL;
  }
  function ripple() {
    if (RM.matches || st.hidden) return;
    const NS = 'http://www.w3.org/2000/svg', cx = st.x + AX * s, cy = st.y + AY * s;
    const max = Math.max(CW * s * 2.4, 170), min = max * .18, dur = 650, el = document.createElement('div'), id = 'orbit-rip' + (++ripN);
    el.className = 'orbit-ripple';
    let f = null, img = null, dm = null, flip = 0;
    if (LG && ringMap()) {
      if (!ripDefs) { const sv = document.createElementNS(NS, 'svg'); sv.setAttribute('aria-hidden', 'true'); sv.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; ripDefs = document.createElementNS(NS, 'defs'); sv.appendChild(ripDefs); document.body.appendChild(sv) }
      f = document.createElementNS(NS, 'filter'); f.id = id;
      f.setAttribute('filterUnits', 'userSpaceOnUse'); f.setAttribute('primitiveUnits', 'userSpaceOnUse'); f.setAttribute('color-interpolation-filters', 'sRGB');
      img = document.createElementNS(NS, 'feImage'); img.setAttribute('href', ringURL); img.setAttribute('preserveAspectRatio', 'none'); img.setAttribute('result', 'm');
      dm = document.createElementNS(NS, 'feDisplacementMap'); dm.setAttribute('in', 'SourceGraphic'); dm.setAttribute('in2', 'm'); dm.setAttribute('xChannelSelector', 'R'); dm.setAttribute('yChannelSelector', 'G');
      f.append(img, dm); ripDefs.appendChild(f); el.classList.add('lg');
    }
    document.body.appendChild(el);
    const t0 = performance.now();
    const step = now => {
      const t = Math.min(1, (now - t0) / dur), e = 1 - (1 - t) ** 3, z = Math.round(min + (max - min) * e);
      el.style.width = el.style.height = z + 'px'; el.style.left = (cx - z / 2) + 'px'; el.style.top = (cy - z / 2) + 'px';
      el.style.opacity = String(t < .7 ? 1 : 1 - (t - .7) / .3);
      if (f) {
        for (const n of [f, img]) { n.setAttribute('x', 0); n.setAttribute('y', 0); n.setAttribute('width', z); n.setAttribute('height', z) }
        dm.setAttribute('scale', (26 * (1 - e) + 4).toFixed(1));
        const v = 'url(#' + id + ')' + ((++flip) & 1 ? ' saturate(100%)' : '');   /* a new value makes the browser read the changed filter */
        el.style.backdropFilter = v; el.style.webkitBackdropFilter = v;
      }
      if (t < 1) requestAnimationFrame(step); else { el.remove(); if (f) f.remove() }
    };
    requestAnimationFrame(step);
  }

  /* keyboard: the invisible button that sits on him */
  kb.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); if (e.repeat) return; const part = ['face', 'dish', 'panelL', 'panelR', 'thruster'][Math.floor(Math.random() * 5)]; tap(part) }
    if (e.key === '?') { e.preventDefault(); e.stopPropagation(); tipOn() ? hideTip() : showTip() }
    if (e.key === 'Escape' && tipOn()) { e.stopPropagation(); hideTip() }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); e.stopPropagation(); hide() }
  });

  /* hide button */
  let xT = 0;
  function showX(ms) { if (st.hidden) return; xb.classList.add('on'); placeX(); clearTimeout(xT); if (ms) xT = setTimeout(hideX, ms) }
  function hideX() { xb.classList.remove('on') }
  function placeX() { if (!xb.classList.contains('on')) return; const b = box(); xb.style.left = Math.round(Math.min(VW() - 26, b.r - 4)) + 'px'; xb.style.top = Math.round(Math.max(4, b.t - 14)) + 'px' }
  xb.addEventListener('mouseleave', () => { xT = setTimeout(hideX, 600) });
  xb.addEventListener('click', e => { e.stopPropagation(); hide() });

  function hide() {
    hideX(); bub.classList.remove('on'); hideTip();
    store.hidden = true; save();
    const done = () => { st.hidden = true; st.gone = false; cv.style.display = 'none'; halo.style.display = 'none'; kb.style.display = 'none'; back.classList.add('on'); placeBack() };
    if (RM.matches) return done();
    st.gone = true;
    play('wave', null, () => flyTo(st.x, -CH * s - 40, { speed: 900, quiet: true, free: true, then: done }));
  }
  function show() {
    store.hidden = false; save();
    st.hidden = false; back.classList.remove('on'); cv.style.display = ''; halo.style.display = ''; kb.style.display = '';
    const [hx, hy] = dockSpot(); st.x = hx; st.y = VH() + 20; lastKey = '';
    flyTo(hx, hy, { speed: 800, then: () => { play('wave'); setTimeout(() => avoid(), 900) } });
  }
  function placeBack() {
    const leftSide = KIND === 'slides' || KIND === 'game' || KIND === 'presenter';
    back.style.left = leftSide ? '6px' : 'auto'; back.style.right = leftSide ? 'auto' : '6px';
  }
  back.addEventListener('click', e => { e.stopPropagation(); show() });
  /* little dish icon on the "bring back" tab */
  (function () { const c = document.createElement('canvas'), g = pose({ pl: 0, pr: 0, thrust: 0 }); c.width = 20; c.height = 14; const x = c.getContext('2d'); for (let yy = 0; yy < 14; yy++) for (let xx = 0; xx < 20; xx++) { const v = g[(yy + 6) * CW + xx + 6]; if (v) { x.fillStyle = COL[v]; x.fillRect(xx, yy, 1, 1) } } c.style.width = '20px'; c.style.height = '14px'; back.appendChild(c) })();

  /* scrolling gives him a little push */
  let lastSY = scrollY, scrT = 0;
  addEventListener('scroll', () => {
    const dy = scrollY - lastSY; lastSY = scrollY; st.lastInput = performance.now();
    if (!RM.matches && !st.drag && !st.phys && !st.fly) st.scrollLag = Math.max(-6 * s, Math.min(6 * s, st.scrollLag - dy * .35));
    if (st.move === 'doze') play('jolt');
    clearTimeout(scrT); scrT = setTimeout(() => avoid(), 350);
    if (PLACE.scroll) PLACE.scroll(dy);
  }, { passive: true });
  addEventListener('resize', () => { placeTip(); applyScale(); st.fly = null; st.tuck = false; { const [x, y] = PLACE.homeSpot ? PLACE.homeSpot() : dockSpot(); st.x = x; st.y = y } setTimeout(() => avoid(), 200) });
  addEventListener('keydown', e => { st.lastInput = performance.now(); if (st.move === 'doze') play('jolt'); if (e.key === 'Escape' && tipOn()) hideTip() }, true);

  /* idle life: looks around, stretches, dozes when nobody is there */
  setInterval(() => {
    if (st.hidden || busy() || RM.matches) return;
    const idle = performance.now() - st.lastInput;
    const dozeAfter = PLACE.dozeAfter || 45000;
    if (idle > dozeAfter && st.move !== 'doze' && st.base !== 'nervous') { st.move = 'doze'; st.args = null; st.k = 0; return }
    if (st.move === st.base && st.base === 'idle' && Math.random() < (performance.now() < (st.holdUntil || 0) ? .35 : .03)) play(['shakeoff', 'nod', 'wave'][Math.floor(Math.random() * 3)]);
  }, 2000);

  /* ---------------------------------------------------------------- PLACES: what he does on each kind of page */
  const $ = q => document.querySelector(q);
  const watchText = (el, cb) => { if (!el) return; let v = el.textContent; new MutationObserver(() => { if (el.textContent !== v) { v = el.textContent; cb(v) } }).observe(el, { childList: true, subtree: true, characterData: true }) };
  const look = (el, ms) => { st.lookAt = el; st.lookUntil = performance.now() + (ms || 1500) };
  const pointAt = el => { if (!el || st.hidden) return; const r = el.getBoundingClientRect(), b = box(); look(el, 2500); play('point', { dir: (r.left + r.width / 2) < b.cx ? -1 : 1, up: (r.top + r.height / 2) < b.t }) };
  /* fly over beside something, point at it, then go back home */
  const visit = (el, ms) => {
    if (!el || st.hidden || st.drag || st.phys) return;
    const r = el.getBoundingClientRect(), hx = st.x, hy = st.y, left = r.left > CW * s + 20;
    const x = left ? r.left - 28 * s : r.right - 3 * s, y = r.top + r.height / 2 - AY * s;
    flyTo(x, y, { speed: 700, then: () => { look(el, ms || 2600); st.after = null; play('point', { dir: left ? 1 : -1 }, () => { play('point', { dir: left ? 1 : -1 }, () => flyTo(hx, hy, { speed: 600 })) }) } });
  };
  const react = (name, args) => { if (!st.hidden && !st.drag && !st.phys) play(name, args) };
  const PLACES = {
    home() {
      const enter = $('.sp-enter'), n = $('#n');
      let first = params.get('orbit') === 'hello' || !!window.ORBIT_HELLO;
      try { first = first || !sessionStorage.getItem('acl-orbit-hi'); sessionStorage.setItem('acl-orbit-hi', '1') } catch (e) {}
      this.start = () => {
        if (!first || RM.matches) { play('wave'); return }
        st.y = VH() + 30;
        flyTo(st.hx, st.hy, { speed: 650, then: () => { say(T('Hi! I’m Orbit. I help with the lessons.', 'Salut! Je suis Orbit. J’aide avec les leçons.'), 3200); play('wave', null, () => pointAt(enter)) } });
      };
      if (n) { let t = 0; watchText(n, () => { look(n, 900); clearTimeout(t); t = setTimeout(() => react('nod'), 600) }) }
      if (enter) { enter.addEventListener('mouseenter', () => pointAt(enter)); enter.addEventListener('focus', () => pointAt(enter)) }
      this.homeSpot = () => { const h = this.home(); return h ? clamp(h[0], h[1]) : dockSpot() };
      this.home = () => {
        if (!enter) return null; const r = enter.getBoundingClientRect(), cw = CW * s, ch = CH * s;
        const y = r.top + r.height / 2 - AY * s, xr = r.right + 18 - 6 * s;
        if (xr + 26 * s < VW() - 8) return [xr, y];
        const xl = r.left - 30 * s; return xl > 0 ? [xl, y] : null;
      };
    },
    list() {
      const cnt = $('#count'), q = $('#q');
      if (cnt && /Loading|Chargement/.test(cnt.textContent)) setBase('think');
      watchText(cnt, () => { if (st.base === 'think') { setBase('idle'); react('nod') } });
      let t = 0;
      if (q) q.addEventListener('input', () => {
        setBase('think'); look(q, 1200); clearTimeout(t);
        t = setTimeout(() => { setBase('idle'); const none = $('#list .none') || /^0\b/.test(($('#shown') || {}).textContent || ''); react(none ? 'shrug' : 'nod') }, 800);
      });
      document.addEventListener('click', e => { const b = e.target.closest('#tabs button,.filters input'); if (b) { look(b, 1200); react('nod') } });
    },
    lesson() {
      const title = $('#title');
      if (title && /Loading|Chargement/.test(title.textContent)) setBase('think');
      watchText(title, () => { setBase('idle'); setTimeout(() => { const d = $('#do .b.main') || $('#do a'); if (d) pointAt(d) }, 900) });
      let t = 0;
      this.scroll = () => { if (st.base !== 'read') setBase('read'); clearTimeout(t); t = setTimeout(() => setBase('idle'), 1800) };
      document.addEventListener('change', e => { if (e.target.closest('.mats input')) { look(e.target, 1200); react(e.target.checked ? 'nod' : 'shrug') } });
      document.addEventListener('click', e => { const b = e.target.closest('#do .b,#do a,#do button'); if (b) { look(b, 1000); react('nod') } });
    },
    slides() {
      this.dozeAfter = 300000;
      let li = -1, ls = -1;
      setInterval(() => {
        const Dk = window.Deck; if (!Dk || st.hidden) return;
        if (Dk.i !== li) {
          const fwd = Dk.i > li, firstRun = li < 0; li = Dk.i; ls = Dk.step;
          if (firstRun) return;
          if (Dk.i === Dk.n - 1) { react('celebrate'); setTimeout(() => { const qr = document.querySelector('section.slide.on .qr') || document.querySelector('.qr'); if (qr) visit(qr); else react('point', { dir: 1 }) }, 2300) }
          else if (!busy()) { const x0 = st.x; flyTo(x0 + (fwd ? 10 : -10) * s, st.y, { speed: 500, quiet: true, then: () => flyTo(x0, st.y, { speed: 400 }) }) }
        } else if (Dk.step !== ls) { ls = Dk.step; if (!busy()) { look(document.querySelector('section.slide.on') || document.body, 1200); react('nod') } }
      }, 200);
    },
    presenter() {
      let lastPace = '';
      setInterval(() => {
        const el = $('.paceh b') || $('.timer b'); if (!el) return;
        const pace = el.classList.contains('late') ? 'late' : el.classList.contains('fast') ? 'fast' : 'ok';
        if (pace !== lastPace) {
          lastPace = pace;
          if (pace === 'late') { setBase('nervous'); look(el, 2000) } else if (pace === 'fast') setBase('relaxed'); else setBase('idle');
        }
      }, 700);
      watchText($('.notes'), () => { if (!busy()) { look($('.screen') || document.body, 1500); react('nod') } });
    },
    game() {
      let phase = '', item = null, nerv = false;
      const fb = $('#fb');
      setInterval(() => {
        const G = window.TeamGame; if (!G || st.hidden) return;
        if (G.item !== item || G.phase !== phase) {
          const was = phase; phase = G.phase; item = G.item;
          if (phase === 'q') { setBase('think'); look($('#qb'), 2000) }
          else if (phase === 'menu') setBase('idle');
          else if (phase === 'end') {
            setBase('idle');
            const t = G.teams || [], tie = t.length > 1 && t[0].score === t[1].score;
            if (tie) react('shrug'); else react('celebrate');
          }
          else if (phase === 'fb' && fb) {
            setBase('idle');
            if (fb.classList.contains('bad')) react('startled', null); else react('celebrate');
            if (fb.classList.contains('bad')) st.after = () => play('shakeoff');
          }
          nerv = false;
        }
        if (G.phase === 'q' && G.limit && G.left > 0 && G.left < 5 && !nerv) { nerv = true; setBase('nervous') }
      }, 150);
    },
    takehome() {
      const root = document.body;
      let flip = false, fbk = null, score = null, salute = false;
      new MutationObserver(() => {
        const c = $('#card');
        const f = !!(c && c.classList.contains('flip'));
        if (c && f !== flip) { flip = f; if (f) { setBase('read'); look(c, 2000); setTimeout(() => { if (st.base === 'read') setBase('idle') }, 3500) } }
        const k = $('.fbk');
        if (k && k !== fbk) { fbk = k; if (k.classList.contains('no')) { react('startled'); st.after = () => play('shakeoff') } else react('celebrate') }
        if (!k) fbk = null;
        const sc = $('.score b');
        if (sc && sc !== score) { score = sc; const n = +((sc.nextElementSibling || {}).textContent || '').replace(/\D/g, ''); if (+sc.textContent === n) react('celebrate'); else react('nod') }
        if (!sc) score = null;
        const steps = document.querySelectorAll('li.step'), last = steps[steps.length - 1];
        if (last && last.classList.contains('ok') && !salute) { salute = true; setTimeout(() => react('salute'), 600) }
      }).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
      document.addEventListener('click', e => {
        if (e.target.closest('#gt')) react('nod');
        if (e.target.closest('#ag')) react('wave');
      });
    },
    reviews() {
      let t = 0;
      this.scroll = () => { if (st.base !== 'read') setBase('read'); clearTimeout(t); t = setTimeout(() => setBase('idle'), 1800) };
      document.addEventListener('mouseover', e => { const l = e.target.closest('.pick label'); if (l) look(l, 1200) });
      document.addEventListener('change', e => { if (e.target.name === 'stars') { look(e.target.nextElementSibling || e.target, 1200); react(+e.target.value >= 4 ? 'celebrate' : 'nod') } });
      watchText($('.msg'), v => { if (v.trim()) react('celebrate') });
    },
    '404'() {
      setBase('search'); this.noHome = true;
      const link = $('a[data-orbit-go]') || $('main a');
      let found = false;
      this.poked = () => { if (found) return; found = true; play('startled', null, () => { say(T('Found it! This way.', 'Trouvé! Par ici.'), 3000); pointAt(link); setBase('idle') }) };
      this.start = () => {
        say(T('Lost signal…', 'Signal perdu…'), 2500);
        setInterval(() => {            /* drifts around the empty part of the page, searching */
          if (found || busy() || st.hidden || RM.matches || KIND !== '404') return;
          const x = VW() * (.45 + Math.random() * .4) - AX * s, y = VH() * (.35 + Math.random() * .45) - AY * s;
          if (!blocked(x, y)) flyTo(x, y, { speed: 90, quiet: true, pose: 'search' });
        }, 5000);
      };
      this.dozeAfter = 1e9;
    },
    demo() { this.dozeAfter = 1e9 },
    other() {}
  };
  const PLACE = {};

  /* ---------------------------------------------------------------- TIPS: what a double tap tells you on each page
     [English, French, what he points at]. Plain instructions in Orbit's own friendly voice. */
  const TIPS = {
    home: ['Press Enter to see every lesson. Each one comes with a timed plan, slides, a review game and the official guide.',
      'Appuyez sur Entrer pour voir toutes les leçons. Chacune a un plan minuté, une présentation, un jeu de révision et le guide officiel.', '.sp-enter'],
    list: ['Pick a level at the top, or search by EO number or topic. Turn on Mandatory only or Ready to teach only to shorten the list, then choose a lesson to open it.',
      'Choisissez un niveau en haut, ou cherchez par OCOM ou par sujet. Activez Obligatoires seulement ou Prêtes à enseigner seulement pour raccourcir la liste, puis choisissez une leçon pour l’ouvrir.', '#q'],
    lesson: ['Read Get ready, then tick off the Materials as you pack them. When it’s time to teach, open the presentation or the review game and follow the Run sheet.',
      'Lisez Préparez-vous, puis cochez le Matériel au fur et à mesure. Au moment d’enseigner, ouvrez la présentation ou le jeu de révision et suivez le Déroulement.', '#do .b.main,#do a'],
    slides: ['Press the right arrow or space, or tap the slide, to go on. Tap the left edge to go back, and press F for full screen.',
      'Appuyez sur la flèche droite ou la barre d’espace, ou touchez la diapositive, pour avancer. Touchez le bord gauche pour reculer et appuyez sur F pour le plein écran.'],
    presenter: ['Open the slides window, drag it to the projector and press F. Press Start when you begin, and the timer shows if you’re ahead or behind.',
      'Ouvrez la fenêtre des diapositives, glissez-la vers le projecteur et appuyez sur F. Appuyez sur Démarrer quand vous commencez; la minuterie indique si vous êtes en avance ou en retard.'],
    game: ['Choose one team or two, then read each question out loud. If a team gets stuck, pass it to the other team for a steal.',
      'Choisissez une équipe ou deux, puis lisez chaque question à voix haute. Si une équipe bloque, passez la question à l’autre équipe pour un vol.'],
    takehome: ['Flip each card, then press Got it or Again. Once you know them all, take the quiz and show your instructor your result next class.',
      'Retournez chaque carte, puis appuyez sur Je la sais ou À revoir. Quand vous les savez toutes, faites le quiz et montrez votre résultat à votre instructeur au prochain cours.'],
    reviews: ['Read what other instructors think, or leave your own review: pick your stars, write a comment and press Send review.',
      'Lisez ce que les autres instructeurs en pensent, ou laissez votre avis : choisissez vos étoiles, écrivez un commentaire et appuyez sur Envoyer l’avis.', 'form.rv'],
    '404': ['This page drifted off into space. Press All lessons and we’ll get you back on course.',
      'Cette page est partie dans l’espace. Appuyez sur Toutes les leçons pour reprendre le bon cap.', 'a[data-orbit-go],main a'],
    other: ['Press All lessons at the top to find the lesson you want.', 'Appuyez sur Toutes les leçons en haut pour trouver la leçon voulue.']
  };
  let tipHide = 0;
  const tipOn = () => tipEl.classList.contains('on');
  function showTip() {
    if (st.hidden) return;
    const t = TIPS[KIND] || TIPS.other;
    tipEl.innerHTML = '';
    const h = document.createElement('b'); h.textContent = T('On this page', 'Sur cette page');
    const p = document.createElement('span'); p.textContent = FR ? t[1] : t[0];
    tipEl.append(h, p, document.createElement('i'));
    bub.classList.remove('on'); hideX();
    tipEl.classList.add('on'); placeTip();
    clearTimeout(tipHide); tipHide = setTimeout(hideTip, Math.max(7000, Math.min(15000, 2500 + p.textContent.split(/\s+/).length * 330)));
    const at = t[2] && document.querySelector(t[2]);
    const r = at && at.getBoundingClientRect();
    if (r && r.width && r.bottom > 0 && r.top < VH() && !st.drag && !st.phys) pointAt(at);
    else react('wave');
  }
  function hideTip() { clearTimeout(tipHide); tipEl.classList.remove('on') }
  function placeTip() {
    if (!tipOn()) return;
    const b = box(), w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    let x = b.cx - w / 2, y = b.t - h - 12, up = true;
    if (y < 8) { y = b.b + 12; up = false }
    if (y + h > VH() - 8) y = Math.max(8, VH() - 8 - h);
    x = Math.max(8, Math.min(VW() - w - 8, x));
    tipEl.classList.toggle('up', up); tipEl.classList.toggle('dn', !up);
    tipEl.style.setProperty('--tx', Math.round(Math.max(14, Math.min(w - 14, b.cx - x))) + 'px');
    tipEl.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  }

  /* ---------------------------------------------------------------- start */
  function start() {
    KIND = kind();
    s = scale(); sizeCanvas();
    document.body.append(halo, cv, kb, xb, bub, tipEl, back);
    (PLACES[KIND] || PLACES.other).call(PLACE);
    const h = PLACE.home && PLACE.home();
    const [dx, dy] = h ? clamp(h[0], h[1]) : dockSpot();
    st.hx = dx; st.hy = dy; st.x = dx; st.y = dy;
    if (st.hidden) { cv.style.display = 'none'; halo.style.display = 'none'; kb.style.display = 'none'; back.classList.add('on'); placeBack() }
    running = true; requestAnimationFrame(frame);
    if (!st.hidden) { if (PLACE.start) PLACE.start(); setTimeout(() => avoid(), 600) }
    setInterval(() => { if (!busy()) avoid() }, 2500);
  }
  window.Orbit = {
    pose, MOVES, CW, CH, AX, AY, COL,
    play: (n, a) => { if (!st.hidden) play(n, a) }, say, hide, show, flyTo, pointAt, look, setBase, tip: showTip, hideTip, TIPS,
    get state() { return st }, get kind() { return KIND },
    /* demos: switch Orbit to another kind of page without reloading (the page's markup must already be there) */
    setPlace(k) {
      Object.keys(PLACE).forEach(x => delete PLACE[x]); KIND = k; st.tuck = false; st.holdUntil = 0; st.lookAt = null;
      setBase('idle'); (PLACES[k] || PLACES.other).call(PLACE);
      const [hx, hy] = PLACE.homeSpot ? PLACE.homeSpot() : dockSpot();
      st.hx = hx; st.hy = hy;
      if (k === 'home' && PLACE.start) { st.x = hx; st.y = hy; PLACE.start() }
      else flyTo(hx, hy, { speed: 900, then: () => { if (PLACE.start) PLACE.start() } });
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
