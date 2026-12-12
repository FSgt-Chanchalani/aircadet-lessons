/* Lesson download: builds one .zip with the presentation and game (each a single offline file),
   the lesson plan as a printable page, and the official guide. Used by lessons.html and lesson.html. */
window.ACLDownload = (function () {
  const CREDIT = 'Powered by FSgt Chanchalani';
  let zipLib = null;
  const loadZip = () => zipLib || (zipLib = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'; s.onload = () => ok(window.JSZip); s.onerror = no; document.head.appendChild(s) }));
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  async function single(url, pre) {
    const src = await (await fetch(url, { cache: 'no-cache' })).text(), doc = new DOMParser().parseFromString(src, 'text/html'), abs = u => new URL(u, url).href;
    await Promise.all([...doc.querySelectorAll('script[src]')].map(async n => { const t = await (await fetch(abs(n.getAttribute('src')))).text(); const s = doc.createElement('script'); s.textContent = t.replace(/<\/script/gi, '<\\/script'); n.replaceWith(s) }));
    if (pre) { const a = doc.querySelector('script[src*="adapt.js"]'); if (a) { const s = doc.createElement('script'); s.textContent = pre; a.before(s) } }
    await Promise.all([...doc.querySelectorAll('link[rel=stylesheet][href]')].map(async n => { const t = await (await fetch(abs(n.getAttribute('href')))).text(); const s = doc.createElement('style'); s.textContent = t; n.replaceWith(s) }));
    return '<!DOCTYPE html>\n<!-- ' + CREDIT + '. Made for the Royal Canadian Air Cadets. Licence: CC BY-NC-ND 4.0 (https://creativecommons.org/licenses/by-nc-nd/4.0/). Keep this credit with the file; do not remove it or share edited versions. -->\n' + doc.documentElement.outerHTML;
  }
  function planPage(l, p) {
    const list = a => a?.length ? '<ul>' + a.map(x => `<li>${esc(x)}</li>`).join('') + '</ul>' : '';
    let t = 0; const clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
    const parts = (p.parts || []).map(x => { const a = t; t += x.minutes; return `<section class="part"><div class="tm">${clock(a)}–${clock(t)}<small>${x.minutes} min</small></div><div><h3>${esc(x.name)}</h3>${x.slides ? `<p class="sl">Slides ${esc(x.slides)}</p>` : ''}${x.do?.length ? '<h4>Do</h4>' + list(x.do) : ''}${x.points?.length ? '<h4>Teach</h4>' + list(x.points) : ''}${x.say?.length ? '<h4>Say</h4>' + list(x.say) : ''}</div></section>` }).join('');
    return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(l.eo)} ${esc(l.title)} – Lesson plan</title>
<style>body{margin:0 auto;max-width:860px;padding:40px 24px;font:15px/1.5 "Helvetica Neue",Helvetica,Arial,sans-serif;color:#000}h1{font-size:40px;line-height:1;letter-spacing:-.03em;margin:0 0 8px}h2{font-size:13px;margin:34px 0 8px;border-top:1px solid #000;padding-top:10px}h3{margin:0 0 4px;font-size:18px}h4{margin:12px 0 2px;font-size:12px;color:#555}ul{margin:0;padding-left:18px}li{margin:3px 0}.part{display:grid;grid-template-columns:90px 1fr;gap:16px;padding:14px 0;border-bottom:1px solid #ddd;break-inside:avoid}.tm{font-size:18px}.tm small{display:block;font-size:12px;color:#555}.sl{margin:0;color:#555;font-size:13px}.meta{color:#555}.foot{margin-top:40px;font-size:12px;color:#555;border-top:1px solid #000;padding-top:10px}</style></head><body>
<p class="meta">${esc(l.eo)} · ${l.minutes} min · ${l.level === 'Common' ? 'Common to all levels' : 'Level ' + esc(l.level)}</p><h1>${esc(l.title)}</h1>
<h2>Goal</h2><p>${esc(p.goal)}</p>${p.why ? `<p>${esc(p.why)}</p>` : ''}${p.learn ? '<h2>Learn it first</h2>' + (p.learn.brief ? `<p>${esc(p.learn.brief)}</p>` : '') + '<ul>' + (p.learn.links || []).map(x => `<li><b>${esc(x.t)}</b> (${esc(x.by || '')}): ${esc(x.why || '')}<br><small>${esc(x.u)}</small></li>`).join('') + '</ul>' : ''}${p.before?.length ? '<h2>Before you teach</h2>' + list(p.before) : ''}${(p.materials || p.bring)?.length ? '<h2>Materials</h2><ul>' + (p.materials || p.bring.map(n => ({ name: n }))).map(m => `<li>${esc(m.name)}${m.qty ? ' (' + esc(m.qty) + ')' : ''}${m.file ? ' <b>Printable file in the Print folder.</b>' : ''}${m.note ? ' ' + esc(m.note) : ''}</li>`).join('') + '</ul>' : ''}
<h2>Run sheet</h2>${parts}${p.check?.length ? '<h2>Check questions</h2><ul>' + p.check.map(c => `<li><b>${esc(c.q)}</b> ${esc(c.a)}</li>`).join('') + '</ul>' : ''}${(() => { const sf = Array.isArray(p.safety) ? p.safety : p.safety && p.safety !== 'None.' ? [p.safety] : []; return sf.length ? '<h2>Safety</h2>' + list(sf) : '' })()}${p.notes ? `<h2>Notes</h2><p>${esc(p.notes)}</p>` : ''}
<p class="foot">${CREDIT}. © 2026 FSgt Chanchalani, licensed CC BY-NC-ND 4.0. Compare with the official guide before you teach.</p></body></html>`;
  }
  return async function (l, base = '', o) {
    o = Object.assign({ plan: 1, mats: 1, slides: 1, game: 1, guide: 1 }, o || {});
    const JSZip = await loadZip(), zip = new JSZip(), dir = base + l.path + '/', name = (l.eo + ' ' + l.title).replace(/[^\w .-]+/g, '').trim();
    const [slides, game, plan, pdf] = await Promise.all([o.slides ? fetch(dir + 'plan.json').then(r => r.json()).then(pl => single(new URL(dir + 'slides.html', location.href).href, 'window.ACL_MISS=' + JSON.stringify(o.miss || []) + ';window.ACL_PLAN=' + JSON.stringify(pl) + ';')) : null, o.game ? single(new URL(dir + 'game.html', location.href).href) : null, fetch(dir + 'plan.json').then(r => r.json()), l.official_ig && o.guide ? fetch(dir + 'official-guide.pdf').then(r => r.ok ? r.blob() : null) : null]);
    if (slides) zip.file(l.eo + ' presentation.html', slides); if (game) zip.file(l.eo + ' game.html', game); if (o.plan) zip.file(l.eo + ' lesson plan.html', planPage(l, o.parts ? { ...plan, parts: o.parts, materials: (plan.materials || []).map(m => (o.miss || []).includes(m.id) ? { ...m, note: 'You do not have this. ' + (m.alt || '') } : m) } : plan));
    if (pdf) zip.file(l.eo + ' official guide.pdf', pdf);
    if (o.mats) for (const m of (plan.materials || [])) if (m.file && !(o.miss || []).includes(m.id)) { const r = await fetch(dir + encodeURI(m.file)); if (r.ok) zip.file('Print/' + m.file.split('/').pop(), await r.blob()) }
    zip.file('READ ME.txt', `${l.eo} ${l.title}\n\nOpen the presentation and game in any web browser. They work without internet.\nOpen the lesson plan in a browser and print it if you like.\n\n${CREDIT}.\nLicence: CC BY-NC-ND 4.0. You may use and share these files to teach cadets. Keep the credit, do not share edited versions, do not sell them. The official guide belongs to the Department of National Defence.\nhttps://fsgt-chanchalani.github.io/aircadet-lessons/\n`);
    const blob = await zip.generateAsync({ type: 'blob' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name + '.zip'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 4000);
  };
})();
