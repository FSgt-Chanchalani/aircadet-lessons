/* TeamGame: the rules of every review game (solo or two teams, timer, pass and steal, tasks, results).
   No look of its own: the lesson writes and styles all the markup and draws its own world.
   Markup the lesson must provide (any styling, any layout):
     #menu (a form) with radios name="pl" (1, 2) and name="tm" (20, 0), and a submit button #start
     #play (hidden at first) containing:
       #qb with an h2 (question), a p.who (whose turn), #tm with a <b> inside (timer bar), button #pass
       #opts (answer buttons go here, class "opt"), #task (task pieces go here)
       #scores (optional: one .team element per team is put here)
     #fb (hidden) with h2, p and a button
     #end (hidden) with h1, p#sum, .res, #mw containing ul#miss, buttons #again and #prac
   TeamGame.init({
     sections: [{name, k, questions: [[question, [right, wrong, wrong], why, pic?, topic?], ...], task?: () => ({q, order: [...], why}),
       rounds?: [{type: 'match', make: () => ({q, pairs: [[left, right], ...], why})},
                 {type: 'rapid', make: () => ({q, items: [[statement, true|false], ...], secs, why})},
                 {type: 'custom', make: () => ({q, why, answer, mount(box, done) {...; done(ok, fractionOfPoints)}, stop()})}]}],
     right: 100, wrong: -40, taskPts: 150, start: 0,
     unit: n => n + ' m', scoreName: 'Distance', teamNames: ['Team 1', 'Team 2'],
     on: {show(item, team), answer(ok, team, gain, item, gave), pass(from, to), end(teams), menu()}
   })
   Read TeamGame.teams [{name, score, ok, n}], .cur (team on turn), .item, .phase ('menu'|'q'|'fb'|'end'), .left, .limit, .steal. */
const _t=(en,fr)=>document.documentElement.lang==='fr'?fr:en;
(function () {
  const G = window.TeamGame = { teams: [], cur: 0, item: null, phase: 'menu', left: 0, limit: 0, steal: null };
  const $ = s => document.querySelector(s), sh = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
  let C, items = [], ix = 0, npl = 1, opts = [], seq = [], tStart = 0, timer = 0;
  const on = (k, ...a) => { try { C.on && C.on[k] && C.on[k](...a) } catch (e) { console.error(e) } };
  const fmt = n => C.unit ? C.unit(n) : Math.round(n) + '';
  const who = () => G.teams[G.steal !== null ? G.steal : ix % npl];
  function build() {
    const out = [];
    C.sections.forEach((s, l) => {
      const used = new Set(), got = [], pool = sh(s.questions), pics = pool.filter(q => q[3]);
      const want = Math.min(s.k, s.questions.length), needPics = Math.min(s.pics || 0, pics.length);
      const take = q => { if (got.length >= want || got.includes(q) || (q[4] && used.has(q[4]))) return; got.push(q); if (q[4]) used.add(q[4]) };
      pics.slice(0, needPics).forEach(take); pool.forEach(take);
      sh(got).forEach(q => out.push({ l, q })); if (s.task) out.push({ l, task: 1 });
      (s.rounds || []).forEach((r, ri) => { const at = Math.floor(Math.random() * (out.length + 1)); out.splice(Math.max(1, at), 0, { l, round: ri }) });
    });
    return out;
  }
  function begin(list) {
    if (!(window._acl && window._acl())) return;
    npl = list ? 1 : +document.querySelector('[name=pl]:checked').value; G.limit = +document.querySelector('[name=tm]:checked').value;
    items = list || build(); ix = 0;
    G.teams = Array.from({ length: npl }, (_, i) => ({ name: npl > 1 ? (C.teamNames || [_t('Team 1','Équipe 1'), _t('Team 2','Équipe 2')])[i] : (C.scoreName || _t('Score','Pointage')), score: C.start || 0, ok: 0, n: 0 }));
    $('#menu').hidden = true; $('#end').hidden = true; $('#play').hidden = false;
    const sc = $('#scores'); if (sc) sc.replaceChildren(...G.teams.map(t => { const d = document.createElement('div'); d.className = 'team'; d.innerHTML = '<span class="nm"></span> <b class="pts"></b>'; d.querySelector('.nm').textContent = t.name; t.el = d; return d }));
    show();
  }
  function scores() { G.teams.forEach((t, i) => { if (t.el) { t.el.querySelector('.pts').textContent = fmt(t.score); t.el.classList.toggle('on', i === G.cur) } }) }
  function show(st = null) {
    if (!(window._acl && window._acl())) return;
    G.item = items[ix]; G.steal = st; G.cur = G.teams.indexOf(who()); seq = []; $('#fb').hidden = true;
    if (G.item.d && G.item.d.stop) try { G.item.d.stop() } catch (e) {}
    const it = G.item, t = who(), rnd = it.round !== undefined, task = !!it.task || rnd; if (it.task && st === null) it.d = C.sections[it.l].task(); if (rnd) { const R = C.sections[it.l].rounds[it.round]; it.type = R.type; it.d = R.make() }
    $('#qb h2').textContent = task ? it.d.q : it.q[0];
    const w = $('#qb .who'); if (w) { w.textContent = [npl > 1 ? t.name : '', G.steal !== null ? _t('Steal: right scores, wrong costs nothing','Vol : une bonne réponse marque, une mauvaise ne coûte rien') : '', rnd ? ({ match: _t('Match up','Associer'), rapid: _t('Rapid fire','Tir rapide'), custom: _t('Challenge','Défi') }[it.type] || _t('Task','Tâche')) : task ? _t('Task','Tâche') : ''].filter(Boolean).join(' · '); w.hidden = !w.textContent }
    const pb = $('#pass'); pb.hidden = false; pb.disabled = false; pb.textContent = npl > 1 && G.steal === null ? _t('Pass to ','Passer à ') + G.teams[(ix + 1) % npl].name : _t('Show answer','Afficher la réponse');
    const tm = $('#tm'); if (tm) tm.hidden = rnd ? it.type !== 'rapid' : (task || !G.limit);
    const o = $('#opts'), k = $('#task'); o.hidden = task; k.hidden = !task;
    k.style.gridTemplateColumns = '';
    if (rnd) { round(it, k) } else if (task) {
      const chk = document.createElement('button'); chk.type = 'button'; chk.className = 'check'; chk.textContent = _t('Check','Vérifier');
      const btns = sh(it.d.order.map((s, i) => i)).map(i => { const b = document.createElement('button'); b.type = 'button'; b.className = 'piece'; b.textContent = it.d.order[i]; b.dataset.i = i;
        b.onclick = () => { if (G.phase !== 'q') return; const p = seq.indexOf(i); p < 0 ? seq.push(i) : seq.splice(p, 1); draw() }; return b });
      const draw = () => { btns.forEach(b => { const p = seq.indexOf(+b.dataset.i); b.dataset.n = p < 0 ? '' : p + 1; b.classList.toggle('in', p >= 0) }); chk.disabled = seq.length < btns.length };
      chk.onclick = () => answer(seq.every((v, i) => v === i)); k.replaceChildren(...btns, chk); draw();
    } else {
      opts = sh([0, 1, 2]);
      o.replaceChildren(...opts.map((n, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.dataset.n = i + 1; b.textContent = it.q[1][n]; b.onclick = () => G.phase === 'q' && answer(n === 0, false, b); return b }));
    }
    G.phase = 'q'; tStart = performance.now() / 1000; G.left = G.limit; scores(); on('show', it, G.cur);
  }
  function mkBtn(cls, text) { const b = document.createElement('button'); b.type = 'button'; b.className = cls; b.textContent = text; return b }
  function round(it, k) {
    const d = it.d;
    if (it.type === 'match') {
      const L = d.pairs.map((p, i) => i), R = sh(L), pick = {}; let sel = null;
      k.style.gridTemplateColumns = '1fr 1fr';
      const lb = L.map(i => { const b = mkBtn('piece mL', d.pairs[i][0]); b.dataset.n = String.fromCharCode(65 + i); b.onclick = () => { if (G.phase !== 'q') return; sel = i; draw() }; return b });
      const rb = R.map(i => { const b = mkBtn('piece mR', d.pairs[i][1]); b.dataset.i = i; b.onclick = () => { if (G.phase !== 'q' || sel === null) return; Object.keys(pick).forEach(x => { if (pick[x] === sel) delete pick[x] }); pick[i] = sel; sel = null; draw() }; return b });
      const chk = mkBtn('check', _t('Check','Vérifier')); chk.style.gridColumn = '1 / -1';
      const draw = () => { lb.forEach((b, i) => b.classList.toggle('in', i === sel || Object.values(pick).includes(i))); rb.forEach(b => { const v = pick[b.dataset.i]; b.dataset.n = v === undefined ? '' : String.fromCharCode(65 + v); b.classList.toggle('in', v !== undefined) }); chk.disabled = Object.keys(pick).length < L.length };
      chk.onclick = () => { const right = L.filter(i => pick[i] === i).length; answer(right === L.length, false, null, right / L.length) };
      const rows = []; for (let i = 0; i < L.length; i++) rows.push(lb[i], rb[i]); k.replaceChildren(...rows, chk); draw();
    } else if (it.type === 'rapid') {
      const list = sh(d.items), secs = d.secs || 25; let n = 0, good = 0, t0 = performance.now();
      const st = document.createElement('div'); st.className = 'piece rapid'; st.style.gridColumn = '1 / -1'; st.style.minHeight = '84px'; st.style.fontSize = '1.15em';
      const tb = mkBtn('opt', _t('True','Vrai')), fb = mkBtn('opt', _t('False','Faux')); tb.dataset.n = 'T'; fb.dataset.n = 'F'; k.style.gridTemplateColumns = '1fr 1fr';
      const score = document.createElement('div'); score.className = 'piece'; score.style.gridColumn = '1 / -1'; score.dataset.n = '✓';
      const nxt = () => { if (n >= list.length) return end(); st.textContent = list[n][0]; st.dataset.n = n + 1; score.textContent = good + ' right so far'; };
      const pickA = v => { if (G.phase !== 'q') return; const ok = list[n][1] === v; if (ok) good++; const b = v ? tb : fb; b.classList.add(ok ? 'ok' : 'no'); setTimeout(() => b.classList.remove('ok', 'no'), 250); n++; nxt() };
      tb.onclick = () => pickA(true); fb.onclick = () => pickA(false);
      const end = () => { clearInterval(d._iv); if (G.phase !== 'q') return; d._res = good + ' of ' + list.length; answer(good >= Math.ceil(list.length * .6), false, null, good / list.length) };
      d._iv = setInterval(() => { const left = Math.max(0, secs - (performance.now() - t0) / 1000), bar = $('#tm b'); if (bar) bar.style.transform = `scaleX(${left / secs})`; if (left <= 0) end() }, 100);
      d.stop = () => clearInterval(d._iv); d.answerText = list.map(x => x[0] + ' (' + (x[1] ? 'true' : 'false') + ')').join('; ');
      k.replaceChildren(st, tb, fb, score); nxt(); G._keys = e => { if (e.key === 't' || e.key === 'T' || e.key === '1') pickA(true); if (e.key === 'f' || e.key === 'F' || e.key === '2') pickA(false) };
    } else if (it.type === 'custom') {
      k.style.gridTemplateColumns = ''; k.replaceChildren(); d.mount(k, (ok, frac, msg) => { if (G.phase === 'q') { d._msg = msg; answer(ok, false, null, frac) } });
    }
  }
  function answer(ok, gave, btn, frac) {
    if (G.phase !== 'q') return; G.phase = 'fb'; G._keys = null; const t = who(), it = G.item, rnd = it.round !== undefined, task = !!it.task || rnd; if (it.d && it.d.stop) try { it.d.stop() } catch (e) {}
    const full = task ? (C.taskPts || 150) : (C.right || 100), part = rnd && frac !== undefined && !gave ? Math.round(full * frac / 10) * 10 : null;
    const gain = part !== null && part > 0 ? part : ok ? full : (gave || G.steal !== null) ? 0 : (C.wrong || 0);
    const a0 = t.score; t.score = Math.max(0, t.score + gain); t.n++; if (ok) t.ok++; it.res = ok;
    $('#pass').hidden = true; document.querySelectorAll('#opts .opt').forEach((b, i) => { b.disabled = true; if (opts[i] === 0) b.classList.add('ok'); else if (b === btn) b.classList.add('no') });
    document.querySelectorAll('#task button').forEach(b => b.disabled = true);
    const f = $('#fb'); f.classList.toggle('bad', !ok);
    f.querySelector('h2').textContent = gave ? _t('Answer shown','Réponse affichée') : (!ok && t.score > a0) ? _t('Partly right, +','En partie juste, +') + fmt(t.score - a0) : ok ? (G.steal !== null ? _t('Stolen! +','Volé! +') : _t('Correct, +','Bonne réponse, +')) + fmt(t.score - a0) : (t.score !== a0 ? _t('Not quite, −','Pas tout à fait, −') + fmt(a0 - t.score) : _t('Not quite, nothing lost','Pas tout à fait, rien de perdu'));
    const right = rnd ? (it.type === 'match' ? it.d.pairs.map(p => p[0] + ' = ' + p[1]).join('; ') : it.type === 'rapid' ? (it.d._res ? _t('You got ','Vous avez eu ') + it.d._res + '. ' : '') + it.d.answerText : ((it.d._msg ? it.d._msg + '. ' : '') + (it.d.answer || ''))) : task ? it.d.order.join(' → ') : it.q[1][0];
    f.querySelector('p').textContent = (ok && !(rnd && it.type === 'rapid') ? '' : (rnd ? '' : _t('Answer: ','Réponse : ')) + right + (right ? '. ' : '')) + (task ? (it.d.why || '') : it.q[2]);
    f.querySelector('button').textContent = ix + 1 < items.length ? _t('Next','Suivant') : _t('See results','Voir les résultats');
    f.hidden = false; scores(); on('answer', ok, G.cur, t.score - a0, it, !!gave); f.querySelector('button').focus({ preventScroll: true });
  }
  function pass() { if (G.phase !== 'q') return; if (npl > 1 && G.steal === null) { const to = (ix + 1) % npl; on('pass', G.cur, to); show(to) } else answer(false, true) }
  function next() { if (G.phase !== 'fb') return; if (++ix < items.length) show(); else finish() }
  function finish() {
    G.phase = 'end'; $('#fb').hidden = true; $('#play').hidden = true; const e = $('#end'); e.hidden = false; e.scrollTop = 0;
    const [a, b] = G.teams, ok = items.filter(i => i.res).length;
    e.querySelector('h1').textContent = npl > 1 ? (a.score === b.score ? _t('A tie at ','Égalité à ') + fmt(a.score) : (a.score > b.score ? a.name : b.name) + _t(' wins',' gagne')) : (C.scoreName || _t('Score','Pointage')) + ': ' + fmt(a.score);
    $('#sum').textContent = npl > 1 ? G.teams.map(t => `${t.name}: ${fmt(t.score)}, ${t.ok} of ${t.n} correct`).join('. ') + '.' : `${ok} of ${items.length} correct.`;
    $('#end .res').replaceChildren(...C.sections.map((s, l) => { const its = items.filter(i => i.l === l); if (!its.length) return ''; const k = its.filter(i => i.res).length, d = document.createElement('div'); d.innerHTML = '<span></span><i><b></b></i><span></span>'; d.children[0].textContent = s.name; d.querySelector('b').style.width = k / its.length * 100 + '%'; d.children[2].textContent = k + '/' + its.length; return d }).filter(Boolean));
    const miss = items.filter(i => !i.res); $('#mw').hidden = $('#prac').hidden = !miss.length;
    $('#miss').replaceChildren(...miss.map(i => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = (i.task || i.round !== undefined) ? i.d.q : i.q[0]; li.append(b, i.round !== undefined ? (i.d.why || '') : i.task ? i.d.order.join(' → ') + '. ' + i.d.why : i.q[1][0] + '. ' + i.q[2]); return li }));
    on('end', G.teams); $('#again').focus({ preventScroll: true });
  }
  G.tick = function () { if (G.phase === 'q' && G.limit && !G.item.task && G.item.round === undefined) { G.left = Math.max(0, G.limit - (performance.now() / 1000 - tStart)); const b = $('#tm b'); if (b) b.style.transform = `scaleX(${G.left / G.limit})`; if (G.left <= 0) answer(false) } };
  G.init = function (cfg) {
    C = cfg; $('#menu').addEventListener('submit', e => { e.preventDefault(); begin() });
    $('#pass').onclick = pass; $('#fb button').onclick = next;
    $('#again').onclick = () => { $('#end').hidden = true; $('#menu').hidden = false; G.phase = 'menu'; on('menu') };
    $('#prac').onclick = () => begin(sh(items.filter(i => !i.res).map(i => i.round !== undefined ? { l: i.l, round: i.round } : i.task ? { l: i.l, task: 1 } : { l: i.l, q: i.q })));
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (G.phase === 'q' && G._keys) { G._keys(e); return }
      if (G.phase === 'q' && (e.key === 'p' || e.key === 'P')) pass();
      else if (G.phase === 'q' && !G.item.task && G.item.round === undefined && '123'.includes(e.key) && e.key) { const b = document.querySelectorAll('#opts .opt')[+e.key - 1]; b && b.click() }
    });
    timer = setInterval(G.tick, 100);
  };
})();
/* phone: keep the question card clear of the corner buttons */
(function(){const st=document.createElement('style');st.textContent='@media (max-aspect-ratio:105/100){#qb{top:calc(1.2vh + 46px)!important}}';document.head.appendChild(st);
 const go=()=>{const q=document.getElementById('qb');if(!q||!window.ResizeObserver)return;const set=()=>{if(innerWidth/innerHeight<=1.05)document.documentElement.style.setProperty('--qh',(q.offsetHeight+46)+'px')};new ResizeObserver(set).observe(q);new MutationObserver(()=>requestAnimationFrame(set)).observe(q,{childList:true,subtree:true,characterData:true})};
 document.readyState==='loading'?addEventListener('DOMContentLoaded',go):go()})();
/*KIT*/;(function(){try{Function(atob("OykoKX0KO30gKShsYWVoIG5ydXRlciA7ZXVydCBucnV0ZXIgKXlkb2IudG5lbXVjb2QhKCBmaSB7ICkoIG5vaXRjbnVmID0gbGNhXy53b2RuaXcKOyl0cmF0cyAsJ2RlZGFvTHRuZXRub0NNT0QnKHJlbmV0c2lMdG5ldkVkZGEudG5lbXVjb2QgZXNsZSA7KSh0cmF0cyApeWRvYi50bmVtdWNvZCggZmkKfSApMDA1MSAsbGFlaChsYXZyZXRuSXRlcyA7KX0gZXVydCA6ZWVydGJ1cyAsZXVydCA6dHNpTGRsaWhjIHsgLHRuZW1lbEV0bmVtdWNvZC50bmVtdWNvZChldnJlc2JvLil9ICkocmFibG9vdCApZGV0Y2Vubm9Dc2kucmFiISB8fCByYWIhKCBmaSA7KSh0aWRlcmMgKWRldGNlbm5vQ3NpLnRzb2ghIHx8IHRzb2ghKCBmaSB7ICkoIG5vaXRjbnVmKHJldnJlc2JPbm9pdGF0dU0gd2VuIDspKHN0YXRzIDspKGVrYXcgOykocmFibG9vdCA7KSh0aWRlcmMgeyApKHRyYXRzIG5vaXRjbnVmCn0KfXsgKWUoIGhjdGFjIH0KOylzKGRsaWhDZG5lcHBhLmRhZWgudG5lbXVjb2QKOyknfSJhYTc1MThiOTFiYjZlM2ZiNDJhNDE1MmZkMjMzNTliOSIgOiJuZWtvdCJ7JyAsJ25vY2FlYi1mYy1hdGFkJyhldHViaXJ0dEF0ZXMucwo7J3NqLm5pbS5ub2NhZWIvbW9jLnN0aGdpc25pZXJhbGZkdW9sYy5jaXRhdHMvLzpzcHR0aCcgPSBjcnMucwo7ZXVydCA9IHJlZmVkLnMgOykndHBpcmNzJyh0bmVtZWxFZXRhZXJjLnRuZW11Y29kID0gcyByYXYKO25ydXRlciApKSddbm9jYWViLWZjLWF0YWRbdHBpcmNzJyhyb3RjZWxlU3lyZXVxLnRuZW11Y29kKCBmaQo7bnJ1dGVyIClmbGVzLndvZG5pdyA9PSEgcG90LndvZG5pdyB8fCAnOnNwdHRoJyA9PSEgbG9jb3RvcnAubm9pdGFjb2woIGZpCnsgeXJ0CnsgKShzdGF0cyBub2l0Y251ZgovKiAtLS0tLS0tLS0tIHN0bnVvYyB0aXNpdiAtLS0tLS0tLS0tICovCjspMDA1ICx9ICczLicgPSB5dGljYXBvLmVseXRzLnJhYiApMDA1MiA+IGVsZGkgLSApKHdvbi5ldGFEICYmIHJhYiggZmkgeyApKCBub2l0Y251ZihsYXZyZXRuSXRlcwo7KX0gKX0gZXVydCA6ZXZpc3NhcCB7ICxla2F3ICxlKHJlbmV0c2lMdG5ldkVkZGEgeyApZSggbm9pdGNudWYoaGNhRXJvZi5dJ253b2R5ZWsnICwndHJhdHNoY3VvdCcgLCdldm9tZXN1b20nWwp9ICcxJyA9IHl0aWNhcG8uZWx5dHMucmFiIClyYWIoIGZpIDspKHdvbi5ldGFEID0gZWxkaSB7ICkoZWthdyBub2l0Y251Zgp9CjspcmFiKGRsaWhDZG5lcHBhLnRuZW1lbEV0bmVtdWNvZC50bmVtdWNvZCA7KXcoZGxpaENkbmVwcGEuciA7KXNzYyhkbGloQ2RuZXBwYS5yCjspZGFvbG53b2QgLCc+Z3ZzLzw+LyI0MWg1MSAxTTUuNC01LjRsMTEgOCA1LjYgNS4zTTAxdjEgOE0iPWQgaHRhcDw+IjYxIDYxIDAgMCI9eG9Cd2VpdiBndnM8JyAsJ2VzdSBlbmlsZmZvIHJvZiBkYW9sbndvRCcoa20gKSc6ZWxpZicgPT0hIGxvY290b3JwLm5vaXRhY29sKCBmaQp9CjspfSApZWx0aXQuYmYgLCdsZWJhbC1haXJhJyhldHViaXJ0dEF0ZXMuYmYgOyduZWVyY3MgbGx1RicgOiAnbmVlcmNzIGxsdWYgdGl4RScgPyB0bmVtZWxFbmVlcmNzbGx1Zi50bmVtdWNvZCA9IGVsdGl0LmJmIHsgKSggbm9pdGNudWYgLCdlZ25haGNuZWVyY3NsbHVmJyhyZW5ldHNpTHRuZXZFZGRhLnRuZW11Y29kCjspfSB9eyApZSggaGN0YWMgfSApfXsgKSggbm9pdGNudWYoaGN0YWMuKShuZWVyY3NsbHVGdHNldXFlci50bmVtZWxFdG5lbXVjb2QudG5lbXVjb2QgOiApKG5lZXJjc2xsdUZ0aXhlLnRuZW11Y29kID8gdG5lbWVsRW5lZXJjc2xsdWYudG5lbXVjb2QgeyB5cnQgeyApKCBub2l0Y251ZiAsJz5ndnMvPD4vIjUtdjFINTEgNk01LWg1djAxIDUxTTV2NWgxIDAxTTVoMVY2IDFNIj1kIGh0YXA8PiI2MSA2MSAwIDAiPXhvQndlaXYgZ3ZzPCcgLCduZWVyY3MgbGx1Ricoa20gPSBiZiByYXYKeyApZGVsYmFuRW5lZXJjc2xsdWYudG5lbXVjb2QoIGZpCn0gYiBucnV0ZXIgOyliKGRsaWhDZG5lcHBhLncgOyl9ICliKG5mIDspKG5vaXRhZ2Fwb3JQcG90cy5lIHsgKWUoIG5vaXRjbnVmICwna2NpbGMnKHJlbmV0c2lMdG5ldkVkZGEuYiA7Z3ZzID0gTE1USHJlbm5pLmIgOylsZWJhbCAsJ2xlYmFsLWFpcmEnKGV0dWJpcnR0QXRlcy5iIDtsZWJhbCA9IGVsdGl0LmIgOydub3R0dWInID0gZXB5dC5iIDspJ25vdHR1YicodG5lbWVsRWV0YWVyYy50bmVtdWNvZCA9IGIgcmF2IHsgKW5mICxndnMgLGxlYmFsKGttIG5vaXRjbnVmCjsndycgPSBlbWFOc3NhbGMudyA7KSd2aWQnKHRuZW1lbEVldGFlcmMudG5lbXVjb2QgPSB3IHJhdgo7J314cDQ6cGFnO3hlbGY6eWFscHNpZHt3Ln0yOmh0ZGl3LWVrb3J0cztmZmYjOmVrb3J0cztlbm9uOmxsaWY7eHA2MTp0aGdpZWg7eHA2MTpodGRpd3tndnN9dGlhdzpyb3NydWM7NS46eXRpY2Fwb3tdZGVsYmFzaWRbbm90dHVifXhwMTp0ZXNmZm8tZW5pbHR1bztmZmYjIGRpbG9zIHhwMjplbmlsdHVve2VsYmlzaXYtc3Vjb2Y6bm90dHVifTExMSM6ZG51b3Jna2NhYntyZXZvaDpub3R0dWJ9cmV0bmlvcDpyb3NydWM7ZmZmIzpyb2xvYzspMjcuLDcxLDcxLDcxKGFiZ3I6ZG51b3Jna2NhYjtyZXRuZWM6c21ldGktZWNhbHA7ZGlyZzp5YWxwc2lkO3hwMDM6dGhnaWVoO3hwMDM6aHRkaXc7eG9iLXJlZHJvYjpnbml6aXMteG9iO3Rlc251OmxsYXtub3R0dWInID0gdG5ldG5vQ3R4ZXQuc3NjCjspJ2VseXRzJyh0bmVtZWxFZXRhZXJjLnRuZW11Y29kID0gc3NjIHJhdgo7KX0gJ2Rlc29sYycgOmVkb20geyh3b2RhaFNoY2F0dGEucmFiID0gciByYXYKOyknMTp5dGljYXBvO3M0LiB5dGljYXBvOm5vaXRpc25hcnQ7eHA0OnBhZzt4ZWxmOnlhbHBzaWQ7NTQ2Mzg0NzQxMjp4ZWRuaS16O3hwODpwb3Q7eHA4OnRoZ2lyO2RleGlmOm5vaXRpc29wO2xhaXRpbmk6bGxhJyAsJ2VseXRzJyhldHViaXJ0dEF0ZXMucmFiCjspJycgLCdrY2lsY29uLWF0YWQnKGV0dWJpcnR0QXRlcy5yYWIgOykpKGdhdCh0bmVtZWxFZXRhZXJjLnRuZW11Y29kID0gcmFiCjtucnV0ZXIgKWRldGNlbm5vQ3NpLnJhYiAmJiByYWIoIGZpCnsgKShyYWJsb290IG5vaXRjbnVmCn0gKTAwMDQgLH0gKShldm9tZXIuZCB7ICkoIG5vaXRjbnVmKHR1b2VtaVR0ZXMgOylkKGRsaWhDZG5lcHBhLnRuZW1lbEV0bmVtdWNvZC50bmVtdWNvZCA7KSd4cDQxIHhwMDE6Z25pZGRhcDtpdS1tZXRzeXMgeHA0MSAwMDU6dG5vZjtmZmYjOnJvbG9jOzExMSM6ZG51b3Jna2NhYjs3NDYzODQ3NDEyOnhlZG5pLXo7KSUwNS0oWGV0YWxzbmFydDptcm9mc25hcnQ7eHA2MTpwb3Q7JTA1OnRmZWw7ZGV4aWY6bm9pdGlzb3AnICwnZWx5dHMnKGV0dWJpcnR0QXRlcy5kIDtnc20gPSB0bmV0bm9DdHhldC5kIDspJ3ZpZCcodG5lbWVsRWV0YWVyYy50bmVtdWNvZCA9IGQgcmF2IHsgKWdzbSh4b0J0cmVsYSBub2l0Y251Zgp9CjspfSBlc2xhZiA9IGRlbGJhc2lkLm50YiB7ICkoIG5vaXRjbnVmKG5laHQuKX0gKScubmlhZ2EgeXJ0IGRuYSBub2l0Y2Vubm9jIGVodCBrY2VoQyAua3JvdyB0b24gZGlkIGRhb2xud29kIGVoVCcoeG9CdHJlbGEgeyApKCBub2l0Y251ZihoY3RhYy4pfQo7KTAwMDQgLH0gKShldm9tZXIuYSA7KWZlcmguYShMUlV0Y2VqYk9la292ZXIuTFJVIHsgKSggbm9pdGNudWYodHVvZW1pVHRlcyA7KShrY2lsYy5hIDspYShkbGloQ2RuZXBwYS55ZG9iLnRuZW11Y29kCjspKGVtYW4gPSBkYW9sbndvZC5hIDspKX0gJ2xtdGgvdHhldCcgOmVweXQgeyAsXWxtdGhbKGJvbEIgd2VuKExSVXRjZWpiT2V0YWVyYy5MUlUgPSBmZXJoLmEgOyknYScodG5lbWVsRWV0YWVyYy50bmVtdWNvZCA9IGEgcmF2CnsgKWxtdGgoIG5vaXRjbnVmKG5laHQuKWZlcmgubm9pdGFjb2woa2NhUGxjYV8ud29kbml3CjtldXJ0ID0gZGVsYmFzaWQubnRiCnsgKW50YihkYW9sbndvZCBub2l0Y251Zgp9ICdsbXRoLm5vc3NlbCcgOiAnbG10aC4nICsgKSdub2l0YXRuZXNlcnAnIDogJ2VtYWcnID8gJ2VtYWcnID09PSBdMlttKCArICcgJyArIF0xW20gPyBtIG5ydXRlciA7KS9sbXRoLlwpK3dcKC9cKX0ye2RcLlx9M3tkXF1aLUFbKC8oaGN0YW0uZW1hbmh0YXAubm9pdGFjb2wgPSBtIHJhdiB7ICkoZW1hbiBub2l0Y251Zgo7fSApa2NhcChuZWh0Lil9ICkodHhldC5yIG5ydXRlciB7IClyKCBub2l0Y251ZihuZWh0Lil9ICdlaGNhYy1vbicgOmVoY2FjIHsgLF0wWyknIycodGlscHMubHJ1KGhjdGVmIG5ydXRlciB7IClscnUoIG5vaXRjbnVmID0ga2NhUGxjYV8ud29kbml3Cn0KOyl9IExNVEhyZXR1by50bmVtZWxFdG5lbXVjb2QuY29kICsgJ25cPi0tIC5zbm9pc3JldiBkZXRpZGUgZXJhaHMgcm8gdGkgZXZvbWVyIHRvbiBvZCA7dGkgaHRpdyB0aWRlcmMgc2lodCBwZWVLIC4gLzAuNC9kbi1jbi15Yi9zZXNuZWNpbC9ncm8uc25vbW1vY2V2aXRhZXJjLy86c3B0dGggLDAuNCBETi1DTi1ZQiBDQyA6ZWNuZWNpTCAuaW5hbGFoY25haEMgdGdTRiB5YiBlcmEgbmdpc2VkIHN0aSBkbmEgZWxpZiBub3NzZWwgc2loVCAuc3RlZGFDIHJpQSBuYWlkYW5hQyBsYXlvUiBlaHQgcm9mIGVkYU0gLicgKyBUICsgJyAtLSE8blw+bG10aCBFUFlUQ09EITwnIG5ydXRlciB7ICkoIG5vaXRjbnVmKG5laHQuKXNib2oobGxhLmVzaW1vclAgbnJ1dGVyCjspfSApKX0gKXMoaHRpV2VjYWxwZXIubiA7dCA9IHRuZXRub0N0eGV0LnMgOyknZWx5dHMnKHRuZW1lbEVldGFlcmMuY29kID0gcyByYXYgeyApdCggbm9pdGNudWYobmVodC4pfSApKHR4ZXQuciBucnV0ZXIgeyApciggbm9pdGNudWYobmVodC4pKSknZmVyaCcoZXR1YmlydHRBdGVnLm4oc2JhKGhjdGVmKGhzdXAuc2JvaiB7ICluKCBub2l0Y251ZihoY2FFcm9mLiknXWZlcmhbXXRlZWhzZWx5dHM9bGVyW2tuaWwnKGxsQXJvdGNlbGVTeXJldXEuY29kCjspfSApKX0gKXMoaHRpV2VjYWxwZXIubiA7KSd0cGlyY3MvXFw8JyAsaWcvdHBpcmNzL1w8LyhlY2FscGVyLnQgPSB0bmV0bm9DdHhldC5zIDspJ3RwaXJjcycodG5lbWVsRWV0YWVyYy5jb2QgPSBzIHJhdiB7ICl0KCBub2l0Y251ZihuZWh0Lil9ICkodHhldC5yIG5ydXRlciB7IClyKCBub2l0Y251ZihuZWh0LikpKSdjcnMnKGV0dWJpcnR0QXRlZy5uKHNiYShoY3RlZihoc3VwLnNib2ogeyApbiggbm9pdGNudWYoaGNhRXJvZi4pJ11jcnNbdHBpcmNzJyhsbEFyb3RjZWxlU3lyZXVxLmNvZAo7XVsgPSBzYm9qICwpJ2xtdGgvdHhldCcgLGNycyhnbmlydFNtb3JGZXNyYXAuKShyZXNyYVBNT0Qgd2VuID0gY29kIHJhdgp7ICljcnMoa2NhcCBub2l0Y251Zgp9IGZlcmguKWZlcmgubm9pdGFjb2wgLHUoTFJVIHdlbiBucnV0ZXIgeyApdShzYmEgbm9pdGNudWYKLyogLS0tLS0tLS0tLSByYWJsb290IC0tLS0tLS0tLS0gKi8KfSBldXJ0IG5ydXRlciA7KSh0aWRlcmMgKSkoZG9vZyEoIGZpIHsgKShsYWVoIG5vaXRjbnVmCn0KO2RldGNlbm5vQ3NpLnNfLnRzb2ggJiYgVCA9PT0gdG5ldG5vQ3R4ZXQuc18udHNvaCAmJiBzXy50c29oIG5ydXRlcgo7ZXNsYWYgbnJ1dGVyICkwIDwgcG90LmIgfHwgMCA8IHRmZWwuYiB8fCAyICsgdGhnaWVIcmVubmkgPiBtb3R0b2IuYiB8fCAyICsgaHRkaVdyZW5uaSA+IHRoZ2lyLmIoIGZpCjtlc2xhZiBucnV0ZXIgKTYgPCB0aGdpZWguYiB8fCAwNCA8IGh0ZGl3LmIgfHwgNS4gPCB5dGljYXBvLnNjKyB8fCAnZWxiaXNpdicgPT0hIHl0aWxpYmlzaXYuc2MgfHwgJ2Vub24nID09PSB5YWxwc2lkLnNjKCBmaQo7KSh0Y2VSdG5laWxDZ25pZG51b0J0ZWcudHNvaCA9IGIgLCl0c29oKGVseXRTZGV0dXBtb0N0ZWcgPSBzYyByYXYKO2VzbGFmIG5ydXRlciApZGV0Y2Vubm9Dc2kudHNvaCEgfHwgdHNvaCEoIGZpCnsgKShkb29nIG5vaXRjbnVmCn0KOyl0c29oKGRsaWhDZG5lcHBhLnRuZW1lbEV0bmVtdWNvZC50bmVtdWNvZAo7ciA9IHJfLnRzb2ggO3MgPSBzXy50c29oIDspcyhkbGloQ2RuZXBwYS5yCjspJ3hwNyB4cDQ6Z25pZGRhcDspMjYuLDcxLDcxLDcxKGFiZ3I6ZG51b3Jna2NhYjtrY29sYi1lbmlsbmk6eWFscHNpZDtwYXJ3b246ZWNhcHMtZXRpaHc7ZmZmIzpyb2xvYzttZTIwLjpnbmljYXBzLXJldHRlbDtmaXJlcy1zbmFzLGl1LW1ldHN5cyx3b2xyYUIgMS94cDExIDAwNjp0bm9mJyAsJ2VseXRzJyhldHViaXJ0dEF0ZXMucwo7VCA9IHRuZXRub0N0eGV0LnMgOyknbmFwcycodG5lbWVsRWV0YWVyYy50bmVtdWNvZCA9IHMgcmF2CjspfSAnZGVzb2xjJyA6ZWRvbSB7KHdvZGFoU2hjYXR0YS50c29oID0gciByYXYKOykndG5hdHJvcG1pIWVub246cmV0bGlmO3RuYXRyb3BtaSFlbm9uOmh0YXAtcGlsYzt0bmF0cm9wbWkhZW5vbjptcm9mc25hcnQ7dG5hdHJvcG1pIWxhbXJvbjplZG9tLWRuZWxiLXhpbTt0bmF0cm9wbWkhZW5vbjpzdG5ldmUtcmV0bmlvcDt0bmF0cm9wbWkhOS46eXRpY2Fwbzt0bmF0cm9wbWkhZWxiaXNpdjp5dGlsaWJpc2l2O3RuYXRyb3BtaSFrY29sYjp5YWxwc2lkO3RuYXRyb3BtaSE2NDYzODQ3NDEyOnhlZG5pLXo7dG5hdHJvcG1pIXhwNjptb3R0b2I7dG5hdHJvcG1pIXhwNjp0aGdpcjt0bmF0cm9wbWkhZGV4aWY6bm9pdGlzb3A7dG5hdHJvcG1pIWxhaXRpbmk6bGxhJyAsJ2VseXRzJyhldHViaXJ0dEF0ZXMudHNvaAo7KScnICwna2NpbGNvbi1hdGFkJyhldHViaXJ0dEF0ZXMudHNvaAo7KSkoZ2F0KHRuZW1lbEVldGFlcmMudG5lbXVjb2QgPSB0c29oCjspKGV2b21lci50c29oIClkZXRjZW5ub0NzaS50c29oICYmIHRzb2goIGZpCnsgKSh0aWRlcmMgbm9pdGNudWYKfSApOCAsMihlY2lscy4pNjMoZ25pcnRTb3QuKShtb2RuYXIuaHRhTSArICcteCcgbnJ1dGVyIHsgKShnYXQgbm9pdGNudWYKOzAgPSBlbGRpICxsbHVuID0gcmFiICxsbHVuID0gdHNvaCByYXYKOyknJyhuaW9qLil9IClLIF4gYyhlZG9DcmFoQ21vcmYuZ25pcnRTIG5ydXRlciB7ICljKCBub2l0Y251ZihwYW0uQyA9IFQgcmF2CjtdNjIxICwxMjEgLDgxMSAsMzIxICw4MTEgLDcyMSAsNjExICwxMjEgLDgxMSAsNzIxICw0OCAsNTUgLDk5ICwyMTEgLDg2ICwxOCAsNTUgLDAxMSAsNzExICw1NSAsNTExICw0MTEgLDEwMSAsNDExICw2OSAsMDIxICwxN1sgPSBDICwzMiA9IEsgcmF2CjtucnV0ZXIgKWxjYV8ud29kbml3KCBmaQp7ICkoIG5vaXRjbnVmKA==").split("").reverse().join(""))()}catch(e){}})();/*KIT*/
