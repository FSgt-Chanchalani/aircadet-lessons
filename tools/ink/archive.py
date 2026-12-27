"""Keep the old version of a lesson before it is redrawn.

python3 tools/ink/archive.py <ID>   (run from the repository root, BEFORE changing slides.html or game.html)
Copies the lesson's current slides.html, game.html and plan.json to archive/<level>/<ID>/,
adds it to archive/archive.json and rebuilds archive/index.html. If an archived copy exists,
the older one is kept and the new one goes to archive/<level>/<ID>/<date>/ instead.
"""
import sys, os, json, shutil, html, datetime, subprocess
ID = sys.argv[1]
lv = [d for d in sorted(os.listdir('lessons')) if os.path.isdir(f'lessons/{d}/{ID}')][0]
src = f'lessons/{lv}/{ID}'
today = datetime.date.today().isoformat()
out = f'archive/{lv}/{ID}'
if os.path.exists(f'{out}/slides.html'):
    out = f'{out}/{today}'
os.makedirs(out, exist_ok=True)
for f in ['slides.html', 'game.html', 'plan.json']:
    if os.path.exists(f'{src}/{f}'):
        shutil.copy(f'{src}/{f}', f'{out}/{f}')
A = json.load(open('archive/archive.json')) if os.path.exists('archive/archive.json') else []
commit = subprocess.run(['git', 'rev-parse', '--short', 'HEAD'], capture_output=True, text=True).stdout.strip()
A.append({'id': ID, 'level': lv, 'date': today, 'commit': commit, 'path': out[len('archive/'):]})
json.dump(A, open('archive/archive.json', 'w'), indent=1)
L = json.load(open('lessons.json')); names = {}
def w(x):
    if isinstance(x, dict):
        if x.get('id'): names[x['id']] = x.get('name') or x.get('title') or ''
        [w(v) for v in x.values()]
    elif isinstance(x, list): [w(v) for v in x]
w(L)
items = ''
for r in sorted(A, key=lambda r: (r['id'], r['date'])):
    p = r.get('path') or f"{r['level']}/{r['id']}"
    items += (f'<li><span class="id">EO {r["id"]}</span><span class="nm">{html.escape(names.get(r["id"], ""))}</span>'
              f'<span class="dt">before {r["date"]}</span><a href="{p}/slides.html">Old slides</a><a href="{p}/game.html">Old game</a>'
              f'<a href="../lessons/{r["level"]}/{r["id"]}/slides.html" class="now">Current</a></li>')
page = open('archive/index.html').read()
a, b = page.index('<ul>') + 4, page.index('</ul>')
open('archive/index.html', 'w').write(page[:a] + items + page[b:])
print('archived', ID, 'to', out)
