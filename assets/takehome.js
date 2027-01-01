/* takehome.js: the take-home page of a lesson (takehome.html / takehome.fr.html). Cadets scan the QR code
   on the last slide, go through the flashcards and a short quiz at home, and show the "done" record to
   their instructor next class. The lesson's cards and questions are in <script id="th-data">, built by
   tools/takehome/build.py from the lesson's own review game. Everything is saved on this device only
   (localStorage "acl-th-<ID>"); nothing is sent anywhere. sw.js and the Cache API keep it working offline. */
(function () {
  'use strict';
  const D = JSON.parse(document.getElementById('th-data').textContent);
  const FR = D.lang === 'fr', FILE = !!window.TH_FILE || location.protocol === 'file:';
  const T = FR ? {
    tag: 'À la maison', lead: 'Révisez les cartes, puis faites le petit quiz. Environ 10 minutes. Tout reste sur cet appareil.',
    name: 'Votre nom', namePh: 'Ex. : Cdt Tremblay', s1: 'Cartes éclair', s2: 'Quiz', s3: 'Montrez à votre instructeur',
    cardsOf: (a, b) => `${a} sur ${b} apprises`, cardsN: n => `${n} cartes`, quizN: n => `${n} questions`, best: (s, n, k) => `Meilleur : ${s}/${n} · ${k} essai${k > 1 ? 's' : ''}`,
    start: 'Commencer', keep: 'Continuer', again: 'Revoir', quiz: 'Faire le quiz', retry: 'Refaire',
    doneT: 'Terminé', notYet: 'Pas encore terminé', needs: 'Apprenez toutes les cartes et faites le quiz pour obtenir votre preuve.',
    lesson: 'Leçon', when: 'Terminé le', score: 'Quiz', cards: 'Cartes', last: 'Dernier essai', noName: 'Écrivez votre nom ci-dessus',
    tip: 'Conseil : faites une capture d’écran au cas où.', back: '‹ Retour', card: 'Carte', of: 'sur', tap: 'Touchez pour retourner',
    tapBack: 'Touchez pour revoir la question', againB: 'À revoir', gotB: 'Je la sais', allDone: 'Toutes les cartes sont apprises',
    allDoneP: n => `Vous connaissez les ${n} cartes. Passez au quiz quand vous êtes prêt.`, toQuiz: 'Faire le quiz', home: 'Retour au début',
    q: 'Question', tf: 'Vrai ou faux ?', tr: 'Vrai', fa: 'Faux', right: 'Bonne réponse', wrong: 'Pas tout à fait', answer: 'Réponse',
    next: 'Suivante', finish: 'Voir mon résultat', yourScore: 'Votre résultat', perfect: 'Parfait ! Tout est bon.',
    good: 'Bien joué. Revoyez ce que vous avez manqué.', low: 'Revoyez les cartes, puis réessayez.', missed: 'À revoir',
    offOk: 'Prêt hors ligne sur cet appareil : rouvrez cette page même sans Internet.', offNo: 'Ouvrez cette page une fois avec Internet pour l’utiliser hors ligne.',
    offFile: 'Fichier hors ligne : votre progression est enregistrée dans ce navigateur.', dl: 'Télécharger le fichier', dlBusy: 'Préparation…',
    saved: 'Votre progression et vos résultats restent sur cet appareil. Rien n’est envoyé.', credit: 'Powered by FSgt Chanchalani',
    lic: 'Fait pour les Cadets royaux de l’Aviation canadienne. Licence CC BY-NC-ND 4.0.', lvl: 'Niveau', mins: 'min', reset: 'Tout effacer',
    resetQ: 'Effacer vos cartes apprises et vos résultats pour cette leçon ?', site: 'Leçons des cadets de l’Air', all: 'Toutes les leçons', thisL: 'Cette leçon', below: 'Votre preuve apparaît ci-dessous après les étapes 1 et 2.'
  } : {
    tag: 'Take-home', lead: 'Go through the flashcards, then the short quiz. About 10 minutes. Everything stays on this device.',
    name: 'Your name', namePh: 'e.g. Cdt Smith', s1: 'Flashcards', s2: 'Quiz', s3: 'Show your instructor',
    cardsOf: (a, b) => `${a} of ${b} learned`, cardsN: n => `${n} cards`, quizN: n => `${n} questions`, best: (s, n, k) => `Best: ${s}/${n} · ${k} ${k > 1 ? 'tries' : 'try'}`,
    start: 'Start', keep: 'Keep going', again: 'Review', quiz: 'Take the quiz', retry: 'Try again',
    doneT: 'Done', notYet: 'Not done yet', needs: 'Learn all the cards and take the quiz to get your record.',
    lesson: 'Lesson', when: 'Finished', score: 'Quiz', cards: 'Cards', last: 'Last try', noName: 'Type your name above',
    tip: 'Tip: take a screenshot to be safe.', back: '‹ Back', card: 'Card', of: 'of', tap: 'Tap to flip',
    tapBack: 'Tap to see the question again', againB: 'Again', gotB: 'Got it', allDone: 'All cards learned',
    allDoneP: n => `You know all ${n} cards. Take the quiz when you're ready.`, toQuiz: 'Take the quiz', home: 'Back to start',
    q: 'Question', tf: 'True or false?', tr: 'True', fa: 'False', right: 'Right', wrong: 'Not quite', answer: 'Answer',
    next: 'Next', finish: 'See my score', yourScore: 'Your score', perfect: 'Perfect! All right.',
    good: 'Good work. Look over what you missed.', low: 'Go over the cards again, then try again.', missed: 'To review',
    offOk: 'Ready offline on this device: open this page again, even with no internet.', offNo: 'Open this page once with internet to use it offline.',
    offFile: 'Offline file: your progress is saved in this browser.', dl: 'Download the file', dlBusy: 'Getting it ready…',
    saved: 'Your progress and results stay on this device. Nothing is sent anywhere.', credit: 'Powered by FSgt Chanchalani',
    lic: 'Made for the Royal Canadian Air Cadets. Licence CC BY-NC-ND 4.0.', lvl: 'Level', mins: 'min', reset: 'Clear everything',
    resetQ: 'Clear your learned cards and results for this lesson?', site: 'Air Cadet Lessons', all: 'All lessons', thisL: 'This lesson', below: 'Your record shows below after steps 1 and 2.'
  };
  const QUIZ_N = 8, KEY = 'acl-th-' + D.id, NKEY = 'acl-th-name', eoTag = (FR ? 'OCOM ' : 'EO ') + D.eo;
  const root = document.getElementById('th');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
  };
  let S = Object.assign({ v: 1, learned: [], attempts: [], done: null }, store.get(KEY, {}));
  S.learned = (S.learned || []).filter(i => i >= 0 && i < D.cards.length);
  const save = () => store.set(KEY, S);
  const nLearned = () => new Set(S.learned).size;
  const best = () => S.attempts.reduce((m, a) => a.s > m ? a.s : m, -1);
  const fmt = iso => { try { return new Date(iso).toLocaleString(FR ? 'fr-CA' : 'en-CA', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) } catch (e) { return iso } };
  function checkDone() { if (!S.done && nLearned() >= D.cards.length && S.attempts.length) { S.done = new Date().toISOString(); save() } }
  const SITE = FILE ? 'https://fsgt-chanchalani.github.io/aircadet-lessons/' : new URL('../../../', location.href).href;
  const head = () => `<header class="top"><a class="brand" href="${SITE}">${T.site}</a><nav><a href="${SITE}lessons.html">${T.all}</a><a href="${SITE}lesson.html?id=${encodeURIComponent(D.id)}">${T.thisL}</a></nav></header>`;
  const top = where => head() + `<div class="bar2"><button type="button" class="back" data-go="home">${T.back}</button><span class="where">${esc(where)}</span></div>`;
  /* the site's EN/FR switch (assets/lang.js) sits in the header, as on the other pages */
  function placeSwitch() { const sw = document.getElementById('acl-lang'), h = root.querySelector('header.top'); if (sw && h && sw.parentNode !== h) { sw.classList.remove('fx'); h.appendChild(sw) } }
  function paint(html) { const sw = document.getElementById('acl-lang'); if (sw && root.contains(sw)) document.body.appendChild(sw); root.innerHTML = html; placeSwitch() }
  document.addEventListener('DOMContentLoaded', () => setTimeout(placeSwitch, 0)); setTimeout(placeSwitch, 300);
  const go = v => { (V[v] || V.home)(); window.scrollTo(0, 0); const h = root.querySelector('h1,h2,.qq,.card'); if (h && v !== 'home') { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }) } };
  root.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go) });

  /* ---------- home: the three steps and the record ---------- */
  const V = {};
  V.home = function () {
    keys = null; checkDone();
    const nl = nLearned(), nc = D.cards.length, b = best(), tries = S.attempts.length, done = !!S.done, name = store.get(NKEY, '');
    const last = S.attempts[S.attempts.length - 1];
    paint(head() + `<header class="lh"><p class="crumb">${esc(eoTag)} · ${T.tag}</p><h1>${esc(D.title)}</h1><p class="lead">${T.lead}</p></header>
<div class="wrap">
 <div class="who"><label for="nm">${T.name}</label><input id="nm" autocomplete="name" maxlength="60" placeholder="${esc(T.namePh)}" value="${esc(name)}"></div>
 <ol class="steps">
  <li class="step${nl >= nc ? ' ok' : ''}"><span class="n">${nl >= nc ? '✓' : '1'}</span><h2>${T.s1}</h2><button type="button" class="b go${nl < nc ? ' main' : ''}" data-go="cards">${nl === 0 ? T.start : nl < nc ? T.keep : T.again}</button><p>${nl ? T.cardsOf(nl, nc) : T.cardsN(nc)}</p><div class="bar" aria-hidden="true"><i style="width:${Math.round(100 * nl / nc)}%"></i></div></li>
  <li class="step${tries ? ' ok' : ''}"><span class="n">${tries ? '✓' : '2'}</span><h2>${T.s2}</h2><button type="button" class="b go${nl >= nc && !tries ? ' main' : ''}" data-go="quiz">${tries ? T.retry : T.quiz}</button><p>${tries ? T.best(b, last.n, tries) : T.quizN(Math.min(QUIZ_N, D.mc.length + D.tf.length))}</p></li>
  <li class="step${done ? ' ok' : ''}"><span class="n">${done ? '✓' : '3'}</span><h2>${T.s3}</h2><p>${done ? T.doneT : T.below}</p></li>
 </ol>
 <section class="rec${done ? '' : ' off'}" id="rec" aria-live="polite">
  <div class="st"><span class="tk" aria-hidden="true">${done ? '✓' : '·'}</span><h3>${done ? T.doneT : T.notYet}</h3></div>
  ${done ? `<p class="nm" id="recname">${name ? esc(name) : `<span style="color:var(--no)">${T.noName}</span>`}</p>
  <dl><dt>${T.lesson}</dt><dd>${esc(eoTag)} · ${esc(D.title)}</dd>
  <dt>${T.when}</dt><dd>${esc(fmt(S.done))}</dd>
  <dt>${T.score}</dt><dd>${T.best(b, last.n, tries)}</dd>
  <dt>${T.last}</dt><dd>${esc(fmt(last.d))} · ${last.s}/${last.n}</dd>
  <dt>${T.cards}</dt><dd>${T.cardsOf(nl, nc)}</dd></dl>
  <p class="tip">${T.tip}</p>` : `<p class="off-msg">${T.needs}</p>`}
 </section>
</div>
<footer class="foot">
 <p>${T.saved}</p>
 <p id="offst"><span class="dot"></span>${FILE ? T.offFile : T.offNo}</p>
 <div class="sv">${FILE ? '' : `<button type="button" class="ln" id="dl">${T.dl}</button>`}<button type="button" class="ln" id="rst">${T.reset}</button></div>
 <p>${T.credit} · ${T.lic}</p>
</footer>`);
    if (done) { const rec = root.querySelector('#rec'), w = root.querySelector('.wrap'); w.insertBefore(rec, w.firstChild); rec.style.margin = '0 0 24px' }
    const nm = root.querySelector('#nm');
    nm.addEventListener('input', () => { store.set(NKEY, nm.value.trim()); const r = root.querySelector('#recname'); if (r) r.innerHTML = nm.value.trim() ? esc(nm.value.trim()) : `<span style="color:var(--no)">${T.noName}</span>` });
    const dl = root.querySelector('#dl'); if (dl) dl.addEventListener('click', download);
    root.querySelector('#rst').addEventListener('click', () => { if (confirm(T.resetQ)) { S = { v: 1, learned: [], attempts: [], done: null }; save(); V.home() } });
    offlineStatus();
  };

  /* ---------- flashcards ---------- */
  V.cards = function () {
    const nc = D.cards.length, L = new Set(S.learned);
    let queue = D.cards.map((_, i) => i).filter(i => !L.has(i));
    if (!queue.length) queue = D.cards.map((_, i) => i);
    const review = queue.length === nc && L.size === nc, seenNow = new Set();
    let flipped = false;
    function draw() {
      if (!queue.length) {
        paint(top(T.s1) + `<div class="prog"><i style="width:100%"></i></div><div class="view"><div class="done-card"><h2>${T.allDone}</h2><p>${T.allDoneP(nc)}</p></div><div class="row"><button type="button" class="b main" data-go="quiz">${T.toQuiz}</button><button type="button" class="b" data-go="home">${T.home}</button></div></div>`);
        return;
      }
      const i = queue[0], c = D.cards[i], have = review ? seenNow.size : nLearned();
      const longF = (c.f || '').length > 70, longA = (c.a || c.b || '').length > 40;
      let back;
      if (c.k === 'order') back = `<ol>${c.l.map(x => `<li>${esc(x)}</li>`).join('')}</ol>${c.b ? `<p class="w">${esc(c.b)}</p>` : ''}`;
      else if (c.k === 'q') back = `<p class="a${longA ? ' long' : ''}">${esc(c.a)}</p>${c.b ? `<p class="w">${esc(c.b)}</p>` : ''}`;
      else back = `<p class="a${c.b.length > 60 ? ' long' : ''}" style="${c.b.length > 110 ? 'font-family:var(--font);font-weight:500;font-size:20px;line-height:1.35' : ''}">${esc(c.b)}</p>`;
      paint(top(T.s1) + `<div class="prog" aria-hidden="true"><i style="width:${Math.round(100 * have / nc)}%"></i></div>
<div class="view"><p class="count">${T.card} ${Math.min(have + 1, nc)} ${T.of} ${nc}</p>
<button type="button" class="card${flipped ? ' flip' : ''}" id="card" aria-live="polite"><div class="in">
 <div class="face fr" aria-hidden="${flipped}"><p class="h">${esc(c.h || '')}</p><p class="f${longF ? ' long' : ''}">${esc(c.f)}</p><p class="tap">${T.tap} ↻</p></div>
 <div class="face bk" aria-hidden="${!flipped}"><p class="h">${esc(c.k === 'term' ? c.f : T.answer)}</p>${back}<p class="tap">${T.tapBack} ↻</p></div>
</div></button>
<div class="pair"><button type="button" class="b again" id="ag">${T.againB}</button><button type="button" class="b got" id="gt">${T.gotB}</button></div></div>`);
      const card = root.querySelector('#card');
      card.addEventListener('click', () => { flipped = !flipped; card.classList.toggle('flip', flipped); card.querySelector('.fr').setAttribute('aria-hidden', flipped); card.querySelector('.bk').setAttribute('aria-hidden', !flipped) });
      root.querySelector('#ag').addEventListener('click', () => { queue.push(queue.shift()); flipped = false; draw() });
      root.querySelector('#gt').addEventListener('click', () => { const x = queue.shift(); seenNow.add(x); if (!S.learned.includes(x)) S.learned.push(x); checkDone(); save(); flipped = false; draw() });
    }
    keys = e => {
      if (e.target.tagName === 'INPUT') return;
      const c = root.querySelector('#card'); if (!c) return;
      if (e.key === ' ' || e.key === 'Enter' && e.target === document.body) { e.preventDefault(); c.click() }
      else if (e.key === 'ArrowLeft' || e.key === '1') root.querySelector('#ag').click();
      else if (e.key === 'ArrowRight' || e.key === '2') root.querySelector('#gt').click();
    };
    draw();
  };

  /* ---------- quiz ---------- */
  function pickQuiz() {
    const tf = sh(D.tf), nTf = Math.min(tf.length, 2, QUIZ_N), want = Math.min(QUIZ_N, D.mc.length + tf.length);
    const bySec = {}; sh(D.mc).forEach(q => (bySec[q.s] = bySec[q.s] || []).push(q));
    const secs = sh(Object.keys(bySec)), mc = [];
    let i = 0; while (mc.length < want - nTf && secs.some(s => bySec[s].length)) { const s = secs[i++ % secs.length]; if (bySec[s].length) mc.push(bySec[s].shift()) }
    const items = mc.map(q => { const right = q.a[0]; return { q: q.q, opts: sh(q.a), right, why: q.why } })
      .concat(tf.slice(0, Math.max(nTf, want - mc.length)).map(f => ({ q: f.q, tf: 1, opts: [T.tr, T.fa], right: f.t ? T.tr : T.fa, why: '' })));
    return sh(items).slice(0, want);
  }
  V.quiz = function () {
    const items = pickQuiz(), miss = [];
    let ix = 0, ok = 0, answered = false;
    function draw() {
      if (ix >= items.length) return result();
      const it = items[ix]; answered = false;
      paint(top(T.s2) + `<div class="prog" aria-hidden="true"><i style="width:${Math.round(100 * ix / items.length)}%"></i></div>
<div class="view"><p class="count">${T.q} ${ix + 1} ${T.of} ${items.length}</p>${it.tf ? `<p class="tfl">${T.tf}</p>` : ''}<h2 class="qq">${esc(it.q)}</h2>
<div class="opts">${it.opts.map((o, k) => `<button type="button" class="opt" data-k="${k}"><span class="k">${it.tf ? (k ? 'F' : (FR ? 'V' : 'T')) : 'ABC'[k]}</span><span>${esc(o)}</span></button>`).join('')}</div>
<div id="fb" aria-live="polite"></div></div>`);
      root.querySelectorAll('.opt').forEach(b => b.addEventListener('click', () => answer(+b.dataset.k)));
    }
    function answer(k) {
      if (answered) return; answered = true;
      const it = items[ix], gave = it.opts[k], good = gave === it.right;
      if (good) ok++; else miss.push(it);
      root.querySelectorAll('.opt').forEach((b, j) => { b.disabled = true; const o = it.opts[j]; b.classList.add(o === it.right ? 'right' : j === k ? 'wrong' : 'dim') });
      root.querySelector('#fb').innerHTML = `<div class="fbk${good ? '' : ' no'}"><b>${good ? T.right : T.wrong}</b>${!good ? `<p>${T.answer}${FR ? ' :' : ':'} <strong>${esc(it.right)}</strong></p>` : ''}${it.why ? `<p>${esc(it.why)}</p>` : ''}</div>
<div class="row" style="margin-top:14px"><button type="button" class="b main" id="nx">${ix + 1 < items.length ? T.next : T.finish}</button></div>`;
      const nx = root.querySelector('#nx'); nx.addEventListener('click', () => { ix++; draw(); window.scrollTo(0, 0) }); nx.focus({ preventScroll: false });
    }
    function result() {
      S.attempts.push({ d: new Date().toISOString(), s: ok, n: items.length }); checkDone(); save();
      const n = items.length, msg = ok === n ? T.perfect : ok >= Math.ceil(n * .6) ? T.good : T.low;
      paint(top(T.s2) + `<div class="prog"><i style="width:100%"></i></div><div class="view"><p class="count">${T.yourScore}</p>
<div class="score"><b>${ok}</b><span>/ ${n}</span></div><p class="big">${msg}</p>
${miss.length ? `<p class="count">${T.missed}</p><ul class="miss">${miss.map(m => `<li><b>${esc(m.q)}</b><span>${esc(m.right)}</span>${m.why ? ` · ${esc(m.why)}` : ''}</li>`).join('')}</ul>` : ''}
<div class="row"><button type="button" class="b main" data-go="home">${S.done ? T.s3 : T.home}</button><button type="button" class="b" data-go="quiz">${T.retry}</button></div></div>`);
    }
    keys = e => {
      if (e.target.tagName === 'INPUT') return;
      if (e.key === 'Enter' && root.querySelector('#nx') && e.target === document.body) { root.querySelector('#nx').click(); return }
      const k = { '1': 0, '2': 1, '3': 2 }[e.key];
      const b = k != null && root.querySelectorAll('.opt')[k]; if (b && !b.disabled) b.click();
    };
    draw();
  };
  let keys = null;
  document.addEventListener('keydown', e => { if (keys) keys(e) });

  /* ---------- offline: cache this page and its files, and a download ---------- */
  const here = new URL(location.href); here.search = ''; here.hash = '';
  const base = new URL('../../../', here), pageEn = new URL('takehome.html', here).href, pageFr = new URL('takehome.fr.html', here).href;
  const files = ['assets/takehome.js', 'assets/takehome.css', 'assets/lang.js', 'assets/orbit.js'].map(f => new URL(f, base).href);
  let offReady = false;
  function offlineStatus() {
    const el = root.querySelector('#offst'); if (!el || FILE) return;
    el.innerHTML = `<span class="dot${offReady ? ' on' : ''}"></span>${offReady ? T.offOk : T.offNo}`;
  }
  if (!FILE && /^https?:$/.test(location.protocol)) {
    const jobs = [];
    if ('caches' in window) jobs.push(caches.open('acl-takehome-v1').then(c => Promise.all([pageEn, pageFr].concat(files).map(u => fetch(u, { cache: 'no-cache' }).then(r => r.ok ? c.put(u, r) : null).catch(() => null)))));
    if ('serviceWorker' in navigator) jobs.push(navigator.serviceWorker.register(new URL('sw.js', base).href, { scope: new URL('lessons/', base).href }).then(r => r));
    const dbg = /[?&]thdebug/.test(location.search);
    if (jobs.length === 2) Promise.all(jobs).then(() => { offReady = true; offlineStatus() }).catch(e => { if (dbg) { const el = root.querySelector('#offst'); if (el) el.textContent += ' [' + (e && e.message || e) + ']' } });
    else if (dbg) setTimeout(() => { const el = root.querySelector('#offst'); if (el) el.textContent += ' [caches:' + ('caches' in window) + ' sw:' + ('serviceWorker' in navigator) + ']' }, 50);
    try { navigator.storage && navigator.storage.persist && navigator.storage.persist() } catch (e) {}
  }
  async function download() {
    const b = root.querySelector('#dl'); if (!b) return; const label = b.textContent; b.textContent = T.dlBusy; b.disabled = true;
    try {
      const [css, js] = await Promise.all(['assets/takehome.css', 'assets/takehome.js'].map(f => fetch(new URL(f, base)).then(r => { if (!r.ok) throw 0; return r.text() })));
      const safe = s => s.replace(/<\/(script|style)/gi, '<\\/$1');
      const out = `<!DOCTYPE html>\n<!-- ${T.credit}. Made for the Royal Canadian Air Cadets. Licence: CC BY-NC-ND 4.0 (https://creativecommons.org/licenses/by-nc-nd/4.0/). Keep this credit with the file; do not remove it or share edited versions. -->\n<html lang="${D.lang}" data-lang="${D.lang}" data-th="${esc(D.id)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(document.title)}</title>
<style>${safe(css)}</style></head><body><main id="th"></main>
<script id="th-data" type="application/json">${safe(document.getElementById('th-data').textContent)}</script><script>window.TH_FILE=true</script><script>${safe(js)}</script></body></html>`;
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([out], { type: 'text/html' }));
      a.download = `${D.eo}-${FR ? 'a-la-maison' : 'take-home'}${FR ? '-fr' : ''}.html`; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 2000);
    } catch (e) { }
    b.textContent = label; b.disabled = false;
  }

  go('home');
})();
