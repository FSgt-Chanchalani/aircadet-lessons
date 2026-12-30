#!/usr/bin/env python3
"""Write the French files of a lesson from its translation table.
   python3 tools/fr/apply.py M103.01
Reads tools/fr/src/<ID>.txt (from extract.py) and tools/fr/tr/<ID>.tsv ("number<TAB>French"; "=" keeps the English),
plus tools/fr/common.tsv. Writes slides.fr.html, game.fr.html and plan.fr.json next to the English files,
marks the English pages as having a French version, and sets "fr": true in lessons.json."""
import sys, os, json, re
sys.path.insert(0, os.path.dirname(__file__))
from frlib import page_strings, plan_apply, plan_strings, js_encode
from extract import ROOT, FR, common, lesson, auto, strings

TAGS = re.compile(r'<[^>]+>')


def table(id_):
    src = {}
    for line in open(os.path.join(FR, 'src', id_ + '.txt'), encoding='utf-8'):
        n, t = line.rstrip('\n').split('\t', 1); src[n] = t
    d = {}
    p = os.path.join(FR, 'tr', id_ + '.tsv')
    for line in open(p, encoding='utf-8'):
        line = line.rstrip('\n')
        if not line or line.startswith('#') or '\t' not in line: continue
        n, t = line.split('\t', 1)
        if n.startswith('@'):  # override a shared (common.tsv) translation for this lesson only
            d[n[1:]] = t; continue
        if n not in src: raise SystemExit(f'{id_}: line {n} is not in the source list')
        d[src[n]] = src[n] if t == '=' else t
    missing = [n for n in src if src[n] not in d]
    return d, missing


def derive(label, D):
    """A canvas label in capitals made from a slide heading: use the French heading the same way."""
    if re.search(r'[a-zà-ÿ]', label): return None
    ell = label.endswith('…'); core = label[:-1].rstrip() if ell else label
    lead = re.match(r'^[^A-ZÀ-Ý0-9]*', core).group(0); core2 = core[len(lead):]
    best = None
    for en, fr in D.items():
        plain = TAGS.sub('', en).strip(); up = plain.upper()
        if not ell and up == core2: return lead + TAGS.sub('', fr).strip().upper()
        if ell and up.startswith(core2) and len(core2) >= 6:
            best = TAGS.sub('', fr).strip().upper(); break
    if best:
        n = max(len(core2), 8); words, out = best.split(), ''
        for w in words:
            if len(out) + len(w) + 1 > n * 1.1 and out: break
            out = (out + ' ' + w).strip()
        return lead + out + ('…' if out != best else '')
    return None


def translate_page(s, D, l):
    segs = page_strings(s)
    out, miss = s, []
    for a, b, t, k in reversed(segs):
        key = t.strip()
        fr = D.get(key)
        if fr is None and k.startswith('j'): fr = derive(key, D)
        if fr is None and re.fullmatch(r'EO \S+( · .*)?', key): fr = 'OCOM ' + key[3:].replace('Review game', 'Jeu de révision')
        if fr is None:
            miss.append(key); continue
        if k.startswith('j'): fr = js_encode(fr, k[1])
        elif k == 'm': fr = fr.replace('"', '&quot;')
        lead = t[:len(t) - len(t.lstrip())]; trail = t[len(t.rstrip()):]
        out = out[:a] + lead + fr + trail + out[b:]
    return out, miss


def mark(s, lang, has_fr):
    s = re.sub(r'<html[^>]*>', f'<html lang="{lang}" data-lang="{lang}"' + (' data-fr="1"' if has_fr else '') + '>', s, count=1)
    if 'assets/lang.js' not in s:
        s = s.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<script src="../../../assets/lang.js"></script>', 1)
    return s


def main(id_):
    l = lesson(id_)
    D = dict(common()); D.update(auto(l))
    T, missing = table(id_)
    if missing: raise SystemExit(f'{id_}: {len(missing)} lines not translated yet: {missing[:10]}')
    D.update(T)
    d = os.path.join(ROOT, l['path'])
    report = []
    for f in ('slides', 'game'):
        p = os.path.join(d, f + '.html')
        if not os.path.exists(p): continue
        en = open(p, encoding='utf-8').read()
        fr, miss = translate_page(en, D, l)
        report += [(f, m) for m in miss]
        open(os.path.join(d, f + '.fr.html'), 'w', encoding='utf-8').write(mark(fr, 'fr', False))
        open(p, 'w', encoding='utf-8').write(mark(en, 'en', True))
    plan = json.load(open(os.path.join(d, 'plan.json'), encoding='utf-8'))
    Dp = {k.strip(): v for k, v in D.items()}
    def tr(p):
        if isinstance(p, dict): return {k: (v if k in ('id', 'file', 'u', 'url', 'needs', 'slides', 'minutes') else tr(v)) for k, v in p.items()}
        if isinstance(p, list): return [tr(v) for v in p]
        if isinstance(p, str):
            v = Dp.get(p.strip())
            if v is None and re.search(r'[A-Za-z]{2}', p) and not p.startswith('http'): report.append(('plan', p)); return p
            return p if v is None else v
        return p
    pf = tr(plan)
    for m in pf.get('materials', []):
        if m.get('file'):
            frf = os.path.join(os.path.dirname(m['file']), 'fr', os.path.basename(m['file']))
            if os.path.exists(os.path.join(d, frf)): m['file'] = frf
    json.dump(pf, open(os.path.join(d, 'plan.fr.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    LJ = json.load(open(os.path.join(ROOT, 'lessons.json'), encoding='utf-8'))
    LL = LJ['lessons'] if isinstance(LJ, dict) else LJ
    for x in LL:
        if x['id'] == id_: x['fr'] = True
    json.dump(LJ, open(os.path.join(ROOT, 'lessons.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
    for f, m in report: print(f'  left in English ({f}): {m[:90]}')
    print(f'{id_}: French files written')


if __name__ == '__main__':
    for a in sys.argv[1:]: main(a)
