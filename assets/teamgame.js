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
     sections: [{name, k, questions: [[question, [right, wrong, wrong], why, pic?, topic?], ...], task?: () => ({q, order: [...], why})}],
     right: 100, wrong: -40, taskPts: 150, start: 0,
     unit: n => n + ' m', scoreName: 'Distance', teamNames: ['Team 1', 'Team 2'],
     on: {show(item, team), answer(ok, team, gain, item, gave), pass(from, to), end(teams), menu()}
   })
   Read TeamGame.teams [{name, score, ok, n}], .cur (team on turn), .item, .phase ('menu'|'q'|'fb'|'end'), .left, .limit, .steal. */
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
    });
    return out;
  }
  function begin(list) {
    npl = list ? 1 : +document.querySelector('[name=pl]:checked').value; G.limit = +document.querySelector('[name=tm]:checked').value;
    items = list || build(); ix = 0;
    G.teams = Array.from({ length: npl }, (_, i) => ({ name: npl > 1 ? (C.teamNames || ['Team 1', 'Team 2'])[i] : (C.scoreName || 'Score'), score: C.start || 0, ok: 0, n: 0 }));
    $('#menu').hidden = true; $('#end').hidden = true; $('#play').hidden = false;
    const sc = $('#scores'); if (sc) sc.replaceChildren(...G.teams.map(t => { const d = document.createElement('div'); d.className = 'team'; d.innerHTML = '<span class="nm"></span> <b class="pts"></b>'; d.querySelector('.nm').textContent = t.name; t.el = d; return d }));
    show();
  }
  function scores() { G.teams.forEach((t, i) => { if (t.el) { t.el.querySelector('.pts').textContent = fmt(t.score); t.el.classList.toggle('on', i === G.cur) } }) }
  function show(st = null) {
    G.item = items[ix]; G.steal = st; G.cur = G.teams.indexOf(who()); seq = []; $('#fb').hidden = true;
    const it = G.item, t = who(), task = !!it.task; if (task && st === null) it.d = C.sections[it.l].task();
    $('#qb h2').textContent = task ? it.d.q : it.q[0];
    const w = $('#qb .who'); if (w) { w.textContent = [npl > 1 ? t.name : '', G.steal !== null ? 'Steal: right scores, wrong costs nothing' : '', task ? 'Task' : ''].filter(Boolean).join(' · '); w.hidden = !w.textContent }
    const pb = $('#pass'); pb.hidden = false; pb.disabled = false; pb.textContent = npl > 1 && G.steal === null ? 'Pass to ' + G.teams[(ix + 1) % npl].name : 'Show answer';
    const tm = $('#tm'); if (tm) tm.hidden = task || !G.limit;
    const o = $('#opts'), k = $('#task'); o.hidden = task; k.hidden = !task;
    if (task) {
      const chk = document.createElement('button'); chk.type = 'button'; chk.className = 'check'; chk.textContent = 'Check';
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
  function answer(ok, gave, btn) {
    if (G.phase !== 'q') return; G.phase = 'fb'; const t = who(), it = G.item, task = !!it.task;
    const gain = ok ? (task ? (C.taskPts || 150) : (C.right || 100)) : (gave || G.steal !== null) ? 0 : (C.wrong || 0);
    const a0 = t.score; t.score = Math.max(0, t.score + gain); t.n++; if (ok) t.ok++; it.res = ok;
    $('#pass').hidden = true; document.querySelectorAll('#opts .opt').forEach((b, i) => { b.disabled = true; if (opts[i] === 0) b.classList.add('ok'); else if (b === btn) b.classList.add('no') });
    document.querySelectorAll('#task button').forEach(b => b.disabled = true);
    const f = $('#fb'); f.classList.toggle('bad', !ok);
    f.querySelector('h2').textContent = gave ? 'Answer shown' : ok ? (G.steal !== null ? 'Stolen! +' : 'Correct, +') + fmt(t.score - a0) : (t.score !== a0 ? 'Not quite, −' + fmt(a0 - t.score) : 'Not quite, nothing lost');
    const right = task ? it.d.order.join(' → ') : it.q[1][0];
    f.querySelector('p').textContent = (ok ? '' : 'Answer: ' + right + '. ') + (task ? it.d.why : it.q[2]);
    f.querySelector('button').textContent = ix + 1 < items.length ? 'Next' : 'See results';
    f.hidden = false; scores(); on('answer', ok, G.cur, t.score - a0, it, !!gave); f.querySelector('button').focus({ preventScroll: true });
  }
  function pass() { if (G.phase !== 'q') return; if (npl > 1 && G.steal === null) { const to = (ix + 1) % npl; on('pass', G.cur, to); show(to) } else answer(false, true) }
  function next() { if (G.phase !== 'fb') return; if (++ix < items.length) show(); else finish() }
  function finish() {
    G.phase = 'end'; $('#fb').hidden = true; $('#play').hidden = true; const e = $('#end'); e.hidden = false; e.scrollTop = 0;
    const [a, b] = G.teams, ok = items.filter(i => i.res).length;
    e.querySelector('h1').textContent = npl > 1 ? (a.score === b.score ? 'A tie at ' + fmt(a.score) : (a.score > b.score ? a.name : b.name) + ' wins') : (C.scoreName || 'Score') + ': ' + fmt(a.score);
    $('#sum').textContent = npl > 1 ? G.teams.map(t => `${t.name}: ${fmt(t.score)}, ${t.ok} of ${t.n} correct`).join('. ') + '.' : `${ok} of ${items.length} correct.`;
    $('#end .res').replaceChildren(...C.sections.map((s, l) => { const its = items.filter(i => i.l === l); if (!its.length) return ''; const k = its.filter(i => i.res).length, d = document.createElement('div'); d.innerHTML = '<span></span><i><b></b></i><span></span>'; d.children[0].textContent = s.name; d.querySelector('b').style.width = k / its.length * 100 + '%'; d.children[2].textContent = k + '/' + its.length; return d }).filter(Boolean));
    const miss = items.filter(i => !i.res); $('#mw').hidden = $('#prac').hidden = !miss.length;
    $('#miss').replaceChildren(...miss.map(i => { const li = document.createElement('li'), b = document.createElement('b'); b.textContent = i.task ? i.d.q : i.q[0]; li.append(b, i.task ? i.d.order.join(' → ') + '. ' + i.d.why : i.q[1][0] + '. ' + i.q[2]); return li }));
    on('end', G.teams); $('#again').focus({ preventScroll: true });
  }
  G.tick = function () { if (G.phase === 'q' && G.limit && !G.item.task) { G.left = Math.max(0, G.limit - (performance.now() / 1000 - tStart)); const b = $('#tm b'); if (b) b.style.transform = `scaleX(${G.left / G.limit})`; if (G.left <= 0) answer(false) } };
  G.init = function (cfg) {
    C = cfg; $('#menu').addEventListener('submit', e => { e.preventDefault(); begin() });
    $('#pass').onclick = pass; $('#fb button').onclick = next;
    $('#again').onclick = () => { $('#end').hidden = true; $('#menu').hidden = false; G.phase = 'menu'; on('menu') };
    $('#prac').onclick = () => begin(sh(items.filter(i => !i.res).map(i => i.task ? { l: i.l, task: 1 } : { l: i.l, q: i.q })));
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (G.phase === 'q' && (e.key === 'p' || e.key === 'P')) pass();
      else if (G.phase === 'q' && !G.item.task && '123'.includes(e.key) && e.key) { const b = document.querySelectorAll('#opts .opt')[+e.key - 1]; b && b.click() }
    });
    timer = setInterval(G.tick, 100);
  };
})();
