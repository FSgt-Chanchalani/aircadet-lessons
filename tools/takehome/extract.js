/* extract.js: read one lesson's review game (game.html or game.fr.html) and print the question bank as JSON,
   without a browser. It runs the game's own inline scripts against a stand-in page that swallows all drawing,
   and catches what the game hands to TeamGame.init.
   Usage: node tools/takehome/extract.js lessons/level-1/M103.01/game.html */
const fs = require('fs'), vm = require('vm');
const file = process.argv[2];
const html = fs.readFileSync(file, 'utf8');
const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
const lang = (html.match(/<html[^>]*\blang="([^"]+)"/i) || [])[1] || 'en';

/* a stand-in object: any property, call or construction returns another stand-in */
const handler = {
  get(t, k) {
    if (k === Symbol.toPrimitive) return h => h === 'string' ? '' : 0;
    if (k === Symbol.iterator) return function* () {};
    if (k === 'then') return undefined;
    if (k === 'length' || k === 'width' || k === 'height' || k === 'clientWidth' || k === 'clientHeight' || k === 'offsetWidth' || k === 'offsetHeight') return 0;
    if (k === 'matches') return false;
    if (k === 'toString' || k === 'valueOf') return () => '';
    if (k === 'forEach' || k === 'map' || k === 'filter') return () => [];
    if (k === 'dataset' || k === 'style' || k === 'classList') return P();
    if (!(k in t)) t[k] = P();
    return t[k];
  },
  set(t, k, v) { t[k] = v; return true },
  apply() { return P() },
  construct() { return P() },
  has() { return true }
};
function P() { return new Proxy(function () {}, handler) }

let cfg = null;
const doc = P();
const win = {
  TeamGame: { init(c) { cfg = c }, teams: [{ name: '', score: 0, ok: 0, n: 0 }, { name: '', score: 0, ok: 0, n: 0 }], cur: 0, phase: 'menu', left: 0, limit: 0, steal: null, item: null },
  document: doc, navigator: P(), location: { search: '', hash: '', pathname: '/' + file, href: 'http://x/' + file },
  localStorage: { getItem: () => null, setItem() {}, removeItem() {} }, sessionStorage: { getItem: () => null, setItem() {} },
  addEventListener() {}, removeEventListener() {}, requestAnimationFrame() { return 0 }, cancelAnimationFrame() {},
  setTimeout() { return 0 }, clearTimeout() {}, setInterval() { return 0 }, clearInterval() {},
  matchMedia: () => ({ matches: false, addEventListener() {}, addListener() {} }),
  getComputedStyle: () => P(), innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1,
  Image: function () { return P() }, Path2D: function () { return P() }, ResizeObserver: function () { return { observe() {} } },
  AudioContext: function () { return P() }, performance: { now: () => 0 }, console: { log() {}, warn() {}, error() {}, info() {} },
  L: (en, fr) => lang === 'fr' && fr ? fr : en, ACL_FR: lang === 'fr', _t: (en, fr) => lang === 'fr' ? fr : en
};
doc.documentElement.lang = lang;
win.window = win; win.self = win; win.globalThis = win;
const ctx = vm.createContext(win);
const errors = [];
for (const s of scripts) { try { vm.runInContext(s, ctx, { timeout: 5000 }) } catch (e) { errors.push(String(e && e.message || e)) } }
if (!cfg) { console.error('No TeamGame.init found in ' + file + (errors.length ? ': ' + errors.join(' | ') : '')); process.exit(1) }

const txt = v => typeof v === 'string' ? v : (v == null ? '' : String(v));
const out = { lang, sections: [] };
for (const s of cfg.sections || []) {
  const sec = { name: txt(s.name), questions: [], orders: [], pairs: [], facts: [] };
  for (const q of s.questions || []) {
    if (!Array.isArray(q) || !Array.isArray(q[1]) || typeof q[0] !== 'string') continue;
    sec.questions.push({ q: q[0], a: q[1].map(txt), why: txt(q[2]), topic: txt(q[4]), pic: !!q[3] });
  }
  const seenO = new Set(), seenP = new Set(), seenF = new Set();
  for (let i = 0; i < 6 && s.task; i++) { try { const t = s.task(); if (t && Array.isArray(t.order)) { const k = t.order.join('|'); if (!seenO.has(k)) { seenO.add(k); sec.orders.push({ q: txt(t.q), order: t.order.map(txt), why: txt(t.why) }) } } } catch (e) {} }
  for (const r of s.rounds || []) for (let i = 0; i < 8; i++) {
    let m; try { m = r.make() } catch (e) { break }
    if (!m) break;
    if (r.type === 'match' && Array.isArray(m.pairs)) m.pairs.forEach(p => { const k = p[0] + '|' + p[1]; if (!seenP.has(k) && typeof p[0] === 'string' && typeof p[1] === 'string') { seenP.add(k); sec.pairs.push({ q: txt(m.q), left: p[0], right: p[1] }) } });
    else if (r.type === 'rapid' && Array.isArray(m.items)) m.items.forEach(p => { if (!seenF.has(p[0]) && typeof p[0] === 'string') { seenF.add(p[0]); sec.facts.push({ s: p[0], t: !!p[1] }) } });
    else break;
  }
  out.sections.push(sec);
}
if (errors.length) out.warnings = errors;
process.stdout.write(JSON.stringify(out, null, 1));
