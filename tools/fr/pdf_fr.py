#!/usr/bin/env python3
"""French copies of a lesson's handouts (materials/*.pdf -> materials/fr/*.pdf), marked as unofficial.
   python3 tools/fr/pdf_fr.py extract M106.04   -> tools/fr/pdfsrc/M106.04.txt  (one numbered line per text block)
   python3 tools/fr/pdf_fr.py apply   M106.04   <- tools/fr/pdftr/M106.04.tsv  ("number<TAB>French", "=" keeps it)
Each English text block is removed from the page (pictures stay) and the French text is written in the same box,
made smaller if it does not fit. A line break inside a block is written as " ¶ "."""
import sys, os, re, json
import pymupdf as fitz

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
FR = os.path.join(ROOT, 'tools', 'fr')
FONT = os.path.join(FR, 'fonts', 'LiberationSans-Regular.ttf')
FONTB = os.path.join(FR, 'fonts', 'LiberationSans-Bold.ttf')
STAMP = 'Traduction française non officielle. En cas de différence, le guide officiel fait foi.'


def lesson_dir(id_):
    L = json.load(open(os.path.join(ROOT, 'lessons.json'), encoding='utf-8'))
    L = L['lessons'] if isinstance(L, dict) else L
    return os.path.join(ROOT, next(l for l in L if l['id'] == id_)['path'])


def blocks(page):
    """Paragraphs of text: lines of a block that share a left edge and follow each other.
    Each has its box, text (line breaks inside kept as ' ¶ ' only for short list lines), size, colour, boldness."""
    out = []
    for b in page.get_text('dict')['blocks']:
        if b.get('type') != 0: continue
        groups = []
        for ln in b['lines']:
            spans = [s for s in ln['spans'] if s['text'].strip()]
            if not spans: continue
            t = ''.join(s['text'] for s in ln['spans']).strip()
            x0, y0, x1, y1 = ln['bbox']; size = max(s['size'] for s in spans)
            g = groups[-1] if groups else None
            if g and abs(x0 - g['x0']) < 6 and y0 - g['y1'] < 1.6 * size and y0 >= g['y0'] - 1:
                g['lines'].append(t); g['y1'] = max(g['y1'], y1); g['x1'] = max(g['x1'], x1)
            else:
                g = {'x0': x0, 'y0': y0, 'x1': x1, 'y1': y1, 'lines': [t], 'spans': []}; groups.append(g)
            g['spans'] += spans
        for g in groups:
            lines = g['lines']
            if not re.search(r'[A-Za-z]{2}', ' '.join(lines)): continue
            txt = lines[0]
            for prev, cur in zip(lines, lines[1:]):
                wrapped = len(prev) > 22 and not re.search(r'[.:;!?]$', prev)
                if prev.endswith('-') and wrapped: txt = txt[:-1] + cur
                else: txt += (' ' if wrapped else ' ¶ ') + cur
            sp = g['spans']; sizes = [s['size'] for s in sp]
            bold = sum(1 for s in sp if 'Bold' in s['font'] or s['flags'] & 16)
            out.append({'bbox': fitz.Rect(g['x0'], g['y0'], g['x1'], g['y1']), 'text': txt, 'size': max(sizes),
                        'bold': bold > len(sp) / 2, 'color': sp[0]['color']})
    return out


def room(page, bl, b):
    """The free box a paragraph may use: right to the next vertical rule (or margin), down to the next rule or text."""
    r = b['bbox']; W, H = page.rect.width, page.rect.height
    right, bottom = W - 30, min(H - 30, r.y1 + 3.2 * b['size'])
    for d in page.get_drawings():
        for it in d['items']:
            pts = [p for p in it[1:] if isinstance(p, fitz.Point)] if it[0] == 'l' else []
            rects = [it[1]] if it[0] == 're' else []
            for rc in rects:
                pts += [fitz.Point(rc.x0, rc.y0), fitz.Point(rc.x0, rc.y1), fitz.Point(rc.x1, rc.y0), fitz.Point(rc.x1, rc.y1)]
                segs = [(rc.x0, rc.y0, rc.x0, rc.y1), (rc.x1, rc.y0, rc.x1, rc.y1), (rc.x0, rc.y0, rc.x1, rc.y0), (rc.x0, rc.y1, rc.x1, rc.y1)]
                for x0, y0, x1, y1 in segs:
                    if abs(x0 - x1) < 1 and x0 > r.x1 - 1 and y0 < r.y1 and y1 > r.y0: right = min(right, x0 - 2)
                    if abs(y0 - y1) < 1 and y0 > r.y1 - 1 and x0 < r.x1 and x1 > r.x0: bottom = min(bottom, y0 - 1)
            if it[0] == 'l':
                p, q = it[1], it[2]
                if abs(p.x - q.x) < 1 and p.x > r.x1 - 1 and min(p.y, q.y) < r.y1 and max(p.y, q.y) > r.y0: right = min(right, p.x - 2)
                if abs(p.y - q.y) < 1 and p.y > r.y1 - 1 and min(p.x, q.x) < r.x1 and max(p.x, q.x) > r.x0: bottom = min(bottom, p.y - 1)
    for o in bl:
        q = o['bbox']
        if o is b: continue
        if q.y0 >= r.y1 - 1 and q.x0 < r.x1 + 40 and q.x1 > r.x0: bottom = min(bottom, q.y0 - 1)
        if q.x0 >= r.x1 - 1 and q.y0 < r.y1 and q.y1 > r.y0: right = min(right, q.x0 - 3)
    return fitz.Rect(r.x0, r.y0, max(right, r.x1), max(bottom, r.y1))


def pdfs(id_):
    d = os.path.join(lesson_dir(id_), 'materials')
    return d, sorted(f for f in os.listdir(d) if f.lower().endswith('.pdf')) if os.path.isdir(d) else []


def extract(id_):
    d, files = pdfs(id_)
    seen, out = set(), []
    for f in files:
        doc = fitz.open(os.path.join(d, f))
        for p in doc:
            for b in blocks(p):
                if b['text'] not in seen: seen.add(b['text']); out.append(b['text'])
    os.makedirs(os.path.join(FR, 'pdfsrc'), exist_ok=True)
    with open(os.path.join(FR, 'pdfsrc', id_ + '.txt'), 'w', encoding='utf-8') as fh:
        for i, t in enumerate(out, 1): fh.write(f'{i}\t{t}\n')
    print(f'{id_}: {len(out)} text blocks in {len(files)} handouts')


def auto(t):
    """Guide headers every handout has: translated without listing them."""
    r = re.sub(r'(?:Attachment|Annex) ([A-Z]) to EO (\S+)', r'Annexe \1 de l’OCOM \2', t)
    r = r.replace('Instructional Guide', 'Guide pédagogique')
    left = re.sub(r'A-CR-CCP-\S+|Annexe [A-Z] de l’OCOM \S+|Guide pédagogique|¶|\s', '', r)
    return r if not left else None


def table(id_):
    src = dict(l.rstrip('\n').split('\t', 1) for l in open(os.path.join(FR, 'pdfsrc', id_ + '.txt'), encoding='utf-8') if '\t' in l)
    tr = {}
    for l in open(os.path.join(FR, 'pdftr', id_ + '.tsv'), encoding='utf-8'):
        l = l.rstrip('\n')
        if '\t' not in l or l.startswith('#'): continue
        n, t = l.split('\t', 1)
        tr[src[n]] = src[n] if t == '=' else t
    for n in src:
        if src[n] not in tr and auto(src[n]) is not None: tr[src[n]] = auto(src[n])
    miss = [n for n in src if src[n] not in tr]
    if miss: raise SystemExit(f'{id_}: handout lines not translated yet: {miss[:10]}')
    return tr


def fit(page, rect, text, size, bold, color, align=0):
    """Write text in rect, shrinking the type until it fits (and growing the box a little if needed)."""
    font = 'frb' if bold else 'fr'
    rgb = tuple(((color >> s) & 255) / 255 for s in (16, 8, 0))
    text = text.replace(' ¶ ', '\n')
    r = fitz.Rect(rect.x0, rect.y0 - 1, max(rect.x1, rect.x0 + 20) + 1, rect.y1 + 2)
    s = size
    while s >= 4:
        # measure first on a scratch shape so nothing is drawn twice
        sh = page.new_shape()
        rc = sh.insert_textbox(r, text, fontsize=s, fontname=font, color=rgb, align=align)
        if rc >= 0:
            sh.commit(); return s
        s -= 0.5
    sh = page.new_shape(); sh.insert_textbox(fitz.Rect(r.x0, r.y0, r.x1, r.y1 + 40), text, fontsize=4, fontname=font, color=rgb); sh.commit()
    return 4


def apply(id_):
    tr = table(id_)
    d, files = pdfs(id_)
    out = os.path.join(d, 'fr'); os.makedirs(out, exist_ok=True)
    for f in files:
        doc = fitz.open(os.path.join(d, f))
        for p in doc:
            bl = blocks(p)
            todo = [(b, tr[b['text']]) for b in bl if tr.get(b['text'], b['text']) != b['text']]
            for b, _ in todo:
                p.add_redact_annot(b['bbox'])
            if todo:
                p.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE, graphics=fitz.PDF_REDACT_LINE_ART_NONE)
            p.insert_font(fontname='fr', fontfile=FONT); p.insert_font(fontname='frb', fontfile=FONTB)
            rooms = [(b, t, room(p, bl, b)) for b, t in todo]
            for b, t, rm in rooms:
                right = b['bbox'].x0 > p.rect.width * 0.55 and b['bbox'].x1 > p.rect.width * 0.8
                if right: rm = fitz.Rect(b['bbox'].x0 - 90, rm.y0, b['bbox'].x1 + 1, rm.y1)
                fit(p, rm, t, b['size'], b['bold'], b['color'], 2 if right else 0)
            # unofficial-translation mark, top of every page
            w = p.rect.width
            p.insert_textbox(fitz.Rect(18, 4, w - 18, 16), STAMP, fontsize=6.5, fontname='fr', color=(0.4, 0.4, 0.4), align=1)
        doc.save(os.path.join(out, f), garbage=3, deflate=True)
    print(f'{id_}: {len(files)} French handouts written to materials/fr')


if __name__ == '__main__':
    {'extract': extract, 'apply': apply}[sys.argv[1]](sys.argv[2])
