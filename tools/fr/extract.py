#!/usr/bin/env python3
"""List the English text of a lesson that needs a French translation.
   python3 tools/fr/extract.py M103.01   -> tools/fr/src/M103.01.txt  (one "number<TAB>English" per line)
Strings already in tools/fr/common.tsv, and the lesson's own title and EO line, are handled for you."""
import sys, os, json, re
sys.path.insert(0, os.path.dirname(__file__))
from frlib import page_strings, plan_strings

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FR = os.path.join(ROOT, 'tools', 'fr')


def common():
    d = {}
    p = os.path.join(FR, 'common.tsv')
    if os.path.exists(p):
        for line in open(p, encoding='utf-8'):
            line = line.rstrip('\n')
            if '\t' in line and not line.startswith('#'):
                a, b = line.split('\t', 1); d[a] = b
    return d


def lesson(id_):
    L = json.load(open(os.path.join(ROOT, 'lessons.json'), encoding='utf-8'))
    L = L['lessons'] if isinstance(L, dict) else L
    return next(l for l in L if l['id'] == id_)


def auto(l):
    """Translations every lesson gets without listing them."""
    t, tf, eo = l['title'], l['title_fr'], l['eo']
    d = {t: tf, f'EO {eo} {t}': f'OCOM {eo} {tf}', f'EO {eo} Review Game: {t}': f'OCOM {eo} Jeu de révision : {tf}',
         f'EO {eo} · Review game': f'OCOM {eo} · Jeu de révision'}
    if l.get('minutes'): d[f'EO {eo} · {l["minutes"]} min'] = f'OCOM {eo} · {l["minutes"]} min'
    return d


def strings(id_):
    l = lesson(id_)
    d = os.path.join(ROOT, l['path'])
    seen, out = set(), []
    def add(t):
        t2 = t.strip()
        if t2 and t2 not in seen:
            seen.add(t2); out.append(t2)
    for f in ('slides.html', 'game.html'):
        p = os.path.join(d, f)
        if os.path.exists(p):
            for a, b, t, k in page_strings(open(p, encoding='utf-8').read()): add(t)
    p = os.path.join(d, 'plan.json')
    if os.path.exists(p):
        for path, t in plan_strings(json.load(open(p, encoding='utf-8'))): add(t)
    return l, out


if __name__ == '__main__':
    id_ = sys.argv[1]
    l, out = strings(id_)
    C, A = common(), auto(l)
    ups = {re.sub(r'<[^>]+>', '', t).strip().upper() for t in out if re.search(r'[a-z]', t)}
    def derivable(t):
        if re.search(r'[a-zà-ÿ]', t): return False
        core = t[:-1].rstrip() if t.endswith('…') else t
        core = re.sub(r'^[^A-ZÀ-Ý0-9]*', '', core)
        if t.endswith('…'): return len(core) >= 6 and any(u.startswith(core) for u in ups)
        return core in ups
    todo = [t for t in out if t not in C and t not in A and not re.fullmatch(r'EO \S+( · .*)?', t) and not derivable(t)]
    os.makedirs(os.path.join(FR, 'src'), exist_ok=True)
    sp = os.path.join(FR, 'src', id_ + '.txt')
    if os.path.exists(sp):  # keep the old numbers (a translation may exist); new strings go at the end
        old = [l.rstrip('\n').split('\t', 1)[1] for l in open(sp, encoding='utf-8') if '\t' in l]
        todo = old + [t for t in todo if t not in old]
    with open(sp, 'w', encoding='utf-8') as f:
        for i, t in enumerate(todo, 1):
            f.write(f'{i}\t{t}\n')
    print(f'{id_}: {len(todo)} strings to translate ({len(out)} found)')
