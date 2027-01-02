// Site reviews for Air Cadet Lessons. Cloudflare Worker "aircadet-reviews" with D1 database "aircadet-reviews" (binding DB)
// and the secret ADMIN_KEY. New reviews wait as "pending" until approved on /admin.
//   GET  /reviews              approved reviews and the average
//   POST /reviews              {stars, comment, name, squadron, lang, website(honeypot)} -> pending
//   GET  /admin                the approval page (asks for the password)
//   GET  /admin/list           all reviews            (header X-Key)
//   POST /admin/set            {id, status: approved|hidden|delete}  (header X-Key)
// Site stats (D1 database "aircadet-stats", binding STATS; tables made by tools/reviews/stats.sql):
//   POST /e                    anonymous counts from assets/stats.js (text/plain JSON, sent with sendBeacon)
//   GET  /stats                the stats page, tools/reviews/stats.html as published on the site (asks for the same password as /admin)
//   GET  /stats/data?days=30   the numbers for that page (header X-Key)
const STATS_PAGE = 'https://fsgt-chanchalani.github.io/aircadet-lessons/tools/reviews/stats.html';
const ORIGINS = ['https://fsgt-chanchalani.github.io'];
const cors = req => {
  const o = req.headers.get('Origin') || '';
  return { 'Access-Control-Allow-Origin': ORIGINS.includes(o) || o.startsWith('http://localhost') ? o : ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, X-Key', 'Vary': 'Origin' };
};
const json = (req, data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...cors(req) } });
const clean = (s, n) => String(s || '').replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, '').replace(/\s+\n/g, '\n').trim().slice(0, n);
async function hash(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join(''); }
const okKey = (req, env) => { const k = req.headers.get('X-Key') || ''; return env.ADMIN_KEY && k.length === env.ADMIN_KEY.length && k === env.ADMIN_KEY; };
// Password check with a lockout: 10 wrong passwords from one address in an hour blocks it for that hour.
async function admin(req, env) {
  const ip = await hash('fail' + (req.headers.get('CF-Connecting-IP') || ''));
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS fails (ip TEXT, t TEXT)").run();
  const f = await env.DB.prepare("SELECT COUNT(*) AS n FROM fails WHERE ip=? AND t > datetime('now','-1 hour')").bind(ip).first();
  if (f && f.n >= 10) return 'locked';
  if (okKey(req, env)) return 'ok';
  await env.DB.prepare("INSERT INTO fails (ip, t) VALUES (?, datetime('now'))").bind(ip).run();
  await env.DB.prepare("DELETE FROM fails WHERE t < datetime('now','-1 day')").run();
  return 'bad';
}

/* ---------- site stats ---------- */
// Only counts: no cookies, no IDs, no IP address kept. Cloudflare adds the country (and province or state for Canada and the US).
const EVENTS = new Set(['view', 'time', 'download', 'outbound', 'go', 'language', 'orbit', 'search', 'filter', 'click', 'print', 'fullscreen', 'error', 'slides', 'game']);
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|pingdom|preview|python|curl|wget|httpclient|scrapy|phantom|puppeteer|playwright/i;
const DAY_CAP = 40000;   // most events kept in one day, so a flood can't use up the free plan
const word = (s, n) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, n);
const num = (v, lo, hi) => { v = Number(v); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : null; };
async function ingest(req, env, ctx) {
  const done = new Response(null, { status: 204, headers: cors(req) });
  if ((req.headers.get('Origin') || '') !== ORIGINS[0] || !env.STATS) return done;
  let b; try { b = JSON.parse(await req.text()); } catch { return done; }
  const test = b && b.test ? 1 : 0, ua = req.headers.get('User-Agent') || '';
  if (!test && BOT.test(ua)) return done;
  const list = (Array.isArray(b.e) ? b.e : []).slice(0, 60).filter(x => x && EVENTS.has(x.ev));
  if (!list.length) return done;
  const day = new Date().toISOString().slice(0, 10);
  const d = await env.STATS.prepare('INSERT INTO daily (day, n) VALUES (?, ?) ON CONFLICT(day) DO UPDATE SET n = n + excluded.n RETURNING n').bind(day, list.length).first();
  if (d && d.n > DAY_CAP) return done;
  const cf = req.cf || {}, country = word(cf.country, 2), region = country === 'CA' || country === 'US' ? word(cf.region, 40) : '';
  const dev = word(b.dev, 12), br = word(b.br, 12), os = word(b.os, 12), ref = word(b.ref, 60).toLowerCase(), t = Math.floor(Date.now() / 1000);
  const ins = env.STATS.prepare('INSERT INTO ev (t, day, ev, page, lesson, detail, val, lang, hr, wd, entry, dev, br, os, ref, country, region, test) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)');
  const rows = list.map(x => ins.bind(t, day, x.ev, word(x.page, 24).replace(/[^\w.-]/g, ''), /^[MC]\d{3}\.\d{2}$/.test(x.lesson) ? x.lesson : '', word(x.detail, 120),
    num(x.val, -1e6, 1e7), x.lang === 'fr' ? 'fr' : 'en', num(x.hr, 0, 23), num(x.wd, 0, 6), x.entry ? 1 : 0, dev, br, os, ref, country, region, test));
  ctx.waitUntil(env.STATS.batch(rows).then(() => Math.random() < 0.01 &&
    env.STATS.batch([env.STATS.prepare("DELETE FROM ev WHERE day < date('now','-400 days')"), env.STATS.prepare("DELETE FROM daily WHERE day < date('now','-400 days')")])).catch(() => {}));
  return done;
}
async function statsData(req, env, url) {
  const days = Math.max(1, Math.min(5000, Number(url.searchParams.get('days')) || 30));
  const from = new Date(Date.now() - (days - 1) * 864e5).toISOString().slice(0, 10), test = url.searchParams.get('test') === '1' ? 1 : 0;
  const W = 'FROM ev WHERE test = ?2 AND day >= ?1';
  const Q = {
    totals: `SELECT ev, COUNT(*) n, SUM(val) s, COUNT(val) c ${W} GROUP BY ev`,
    daily: `SELECT day, ev, COUNT(*) n, SUM(entry) v ${W} AND ev IN ('view','download','game','slides') GROUP BY day, ev`,
    pages: `SELECT ev, page, COUNT(*) n, SUM(entry) v, SUM(val) s, COUNT(val) c ${W} AND ev IN ('view','time') GROUP BY ev, page`,
    lessons: `SELECT lesson, page, ev, detail, lang, COUNT(*) n, SUM(val) s, COUNT(val) c ${W} AND lesson != '' GROUP BY lesson, page, ev, detail, lang`,
    details: `SELECT ev, detail, COUNT(*) n, SUM(val) s, COUNT(val) c ${W} AND ev NOT IN ('view','time','slides') AND detail != '' GROUP BY ev, detail ORDER BY n DESC LIMIT 800`,
    lost: `SELECT detail, COUNT(*) n ${W} AND ev = 'view' AND page = '404' GROUP BY detail ORDER BY n DESC LIMIT 60`,
    refs: `SELECT ref, COUNT(*) n ${W} AND ev = 'view' AND entry = 1 GROUP BY ref ORDER BY n DESC LIMIT 80`,
    geo: `SELECT country, region, COUNT(*) n, SUM(entry) v ${W} AND ev = 'view' GROUP BY country, region ORDER BY n DESC LIMIT 150`,
    tech: `SELECT dev, br, os, lang, COUNT(*) n, SUM(entry) v ${W} AND ev = 'view' GROUP BY dev, br, os, lang`,
    when: `SELECT wd, hr, COUNT(*) n ${W} AND ev = 'view' GROUP BY wd, hr`
  };
  const keys = Object.keys(Q), res = await env.STATS.batch(keys.map(k => env.STATS.prepare(Q[k]).bind(from, test)));
  const out = { from, days, test }; keys.forEach((k, i) => out[k] = res[i].results || []);
  const first = await env.STATS.prepare('SELECT MIN(day) d FROM daily').first(); out.since = first && first.d;
  return json(req, out);
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), p = url.pathname.replace(/\/+$/, '') || '/';
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors(req) });
    if (p === '/e' && req.method === 'POST') return ingest(req, env, ctx);
    if (p === '/stats' && req.method === 'GET') {
      const r = await fetch(STATS_PAGE, { cf: { cacheTtl: 300, cacheEverything: true } }).catch(() => null);
      const html = r && r.ok ? await r.text() : '<!DOCTYPE html><meta charset="utf-8"><title>Site stats</title><p>The stats page could not load from the site just now. Try again in a minute.</p>';
      return new Response(html, { status: r && r.ok ? 200 : 503, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer' } });
    }
    if (p === '/stats/data' && req.method === 'GET') {
      const a = await admin(req, env); if (a !== 'ok') return json(req, { error: a }, a === 'locked' ? 429 : 401);
      return statsData(req, env, url);
    }
    if (p === '/reviews' && req.method === 'GET') {
      const r = await env.DB.prepare("SELECT id, stars, comment, name, squadron, lang, created FROM reviews WHERE status='approved' ORDER BY created DESC LIMIT 200").all();
      const list = r.results || [];
      const avg = list.length ? Math.round(list.reduce((a, x) => a + x.stars, 0) / list.length * 10) / 10 : 0;
      return json(req, { count: list.length, average: avg, reviews: list });
    }
    if (p === '/reviews' && req.method === 'POST') {
      let b; try { b = await req.json(); } catch { return json(req, { error: 'bad' }, 400); }
      if (b.website) return json(req, { ok: true });               // honeypot: bots fill it, people never see it
      const stars = Math.round(Number(b.stars));
      const comment = clean(b.comment, 600), name = clean(b.name, 60).replace(/\n/g, ' '), squadron = clean(b.squadron, 80).replace(/\n/g, ' ');
      if (!(stars >= 1 && stars <= 5) || comment.length < 3 || !name || !squadron) return json(req, { error: 'missing' }, 400);
      const ip = await hash((req.headers.get('CF-Connecting-IP') || '') + (env.ADMIN_KEY || ''));
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM reviews WHERE ip=? AND created > datetime('now','-1 day')").bind(ip).first();
      if (n && n.n >= 3) return json(req, { error: 'limit' }, 429);
      await env.DB.prepare("INSERT INTO reviews (stars, comment, name, squadron, lang, status, created, ip) VALUES (?,?,?,?,?,'pending',datetime('now'),?)")
        .bind(stars, comment, name, squadron, b.lang === 'fr' ? 'fr' : 'en', ip).run();
      return json(req, { ok: true });
    }
    if (p === '/admin' && req.method === 'GET') return new Response(ADMIN, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', 'Referrer-Policy': 'no-referrer' } });
    if (p === '/admin/list' && req.method === 'GET') {
      const a = await admin(req, env); if (a !== 'ok') return json(req, { error: a }, a === 'locked' ? 429 : 401);
      const r = await env.DB.prepare("SELECT id, stars, comment, name, squadron, lang, status, created FROM reviews ORDER BY (status='pending') DESC, created DESC LIMIT 500").all();
      return json(req, { reviews: r.results || [] });
    }
    if (p === '/admin/set' && req.method === 'POST') {
      const a = await admin(req, env); if (a !== 'ok') return json(req, { error: a }, a === 'locked' ? 429 : 401);
      const b = await req.json().catch(() => ({})), id = Number(b.id);
      if (!id) return json(req, { error: 'id' }, 400);
      if (b.status === 'delete') await env.DB.prepare('DELETE FROM reviews WHERE id=?').bind(id).run();
      else if (b.status === 'approved' || b.status === 'hidden') await env.DB.prepare('UPDATE reviews SET status=? WHERE id=?').bind(b.status, id).run();
      else return json(req, { error: 'status' }, 400);
      return json(req, { ok: true });
    }
    return json(req, { error: 'not found' }, 404);
  }
};

const ADMIN = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Approve reviews</title>
<style>body{font:16px/1.45 system-ui,sans-serif;margin:0;background:#f3f1ec;color:#1d2433}main{max-width:760px;margin:0 auto;padding:20px}h1{font-size:24px;margin:8px 0 4px}
.r{background:#fff;border:2px solid #1d2433;border-radius:6px;padding:14px;margin:12px 0}.r.pending{border-color:#d1462f}.st{color:#e0a100;font-size:20px;letter-spacing:2px}
.m{color:#5b6475;font-size:14px}.b{display:flex;gap:8px;margin-top:10px;flex-wrap:wrap}button{font:inherit;padding:8px 14px;border:2px solid #1d2433;border-radius:4px;background:#fff;cursor:pointer}
button.ok{background:#1f7a4d;color:#fff;border-color:#1f7a4d}button.no{background:#d1462f;color:#fff;border-color:#d1462f}.tag{font-size:12px;font-weight:700;text-transform:uppercase;padding:2px 6px;border-radius:3px;background:#eee}
.pending .tag{background:#d1462f;color:#fff}.approved .tag{background:#1f7a4d;color:#fff}p.c{white-space:pre-wrap;margin:8px 0}</style></head>
<body><main><h1>Site reviews</h1>
<form id="lg"><label for="pw">Password</label><br><input type="password" id="pw" autocomplete="current-password" style="font:inherit;padding:8px 10px;border:2px solid #1d2433;border-radius:4px;margin:6px 8px 0 0"><button class="ok">Open</button><p class="m" id="lm"></p></form>
<p class="m" id="sum" hidden></p><div id="list"></div><p class="m"><a href="/stats">Site stats</a></p></main>
<script>
history.replaceState(null,'',location.pathname);
let K=sessionStorage.getItem('acl-k')||'';const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
lg.onsubmit=e=>{e.preventDefault();K=pw.value;load()};
async function load(){if(!K)return;
 const r=await fetch('/admin/list',{headers:{'X-Key':K}});
 if(!r.ok){K='';sessionStorage.removeItem('acl-k');lg.hidden=false;lm.textContent=r.status===429?'Too many wrong passwords. Try again in an hour.':'Wrong password.';return}
 sessionStorage.setItem('acl-k',K);lg.hidden=true;sum.hidden=false;
 const d=await r.json(),p=d.reviews.filter(x=>x.status==='pending').length;
 sum.textContent=p+' waiting for approval · '+d.reviews.filter(x=>x.status==='approved').length+' showing on the site';
 list.innerHTML=d.reviews.map(x=>'<div class="r '+x.status+'"><span class="tag">'+(x.status==='pending'?'Waiting':x.status==='approved'?'Showing':'Hidden')+'</span> <span class="st">'+'★'.repeat(x.stars)+'☆'.repeat(5-x.stars)+'</span><p class="c">'+esc(x.comment)+'</p><div class="m">'+esc(x.name)+' · '+esc(x.squadron)+' · '+x.created.slice(0,16)+' UTC'+(x.lang==='fr'?' · FR':'')+'</div><div class="b">'
  +(x.status!=='approved'?'<button class="ok" data-id="'+x.id+'" data-s="approved">Approve</button>':'<button data-id="'+x.id+'" data-s="hidden">Hide</button>')
  +'<button class="no" data-id="'+x.id+'" data-s="delete">Delete</button></div></div>').join('')||'<p>No reviews yet.</p>'}
list.onclick=async e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.s==='delete'&&!confirm('Delete this review for good?'))return;
 b.disabled=true;await fetch('/admin/set',{method:'POST',headers:{'X-Key':K,'Content-Type':'application/json'},body:JSON.stringify({id:+b.dataset.id,status:b.dataset.s})});load()};
load();
</script></body></html>`;
