"""French versions of a lesson: find the English text in slides.html, game.html and plan.json,
and write slides.fr.html, game.fr.html and plan.fr.json from a translation table.

Text is found in two places:
  - HTML: runs of text and inline tags (b, i, em, strong, br, u, sup, sub) between other tags,
    plus the <title> and the claude:search description.
  - Scripts: string literals ('..', "..", and the fixed parts of `..`) that look like words
    shown to people (canvas labels, game questions, answers, team names).
Each unique English string gets a number. A translation file lists "number<TAB>French";
a number that is left out keeps its English text (names, codes)."""
import re, json, html as H

INLINE = {'b', 'i', 'em', 'strong', 'br', 'u', 'sup', 'sub', 'abbr'}
SKIPTAG = {'script', 'style'}
LETTERS = re.compile(r"[A-Za-zÀ-ÿ]{2,}")


def html_tokens(s):
    """Yield (kind, start, end) for tags and text; script/style content is one 'raw' token."""
    i, n = 0, len(s)
    while i < n:
        if s.startswith('<!--', i):
            j = s.find('-->', i); j = n if j < 0 else j + 3
            yield ('cmt', i, j); i = j; continue
        if s[i] == '<':
            j = s.find('>', i); j = n if j < 0 else j + 1
            tag = s[i:j]
            yield ('tag', i, j)
            m = re.match(r'<([a-zA-Z0-9]+)', tag)
            if m and m.group(1).lower() in SKIPTAG:
                name = m.group(1).lower()
                k = s.lower().find('</' + name, j); k = n if k < 0 else k
                yield ('raw', j, k); i = k
            else:
                i = j
            continue
        j = s.find('<', i); j = n if j < 0 else j
        yield ('text', i, j); i = j


def tagname(t):
    m = re.match(r'</?\s*([a-zA-Z0-9]+)', t)
    return m.group(1).lower() if m else ''


def html_segments(s):
    """Runs of text + inline tags with letters in them: list of (start, end, string)."""
    out, run = [], None
    toks = list(html_tokens(s))
    def close():
        nonlocal run
        if run:
            a, b = run
            seg = s[a:b]
            # trim leading/trailing whitespace and lone tags at the edges
            lead = len(seg) - len(seg.lstrip()); trail = len(seg) - len(seg.rstrip())
            a2, b2 = a + lead, b - trail
            core = s[a2:b2]
            if LETTERS.search(re.sub(r'<[^>]+>', '', core)):
                out.append((a2, b2, core))
        run = None
    for kind, a, b in toks:
        if kind == 'text':
            run = (run[0], b) if run else (a, b)
        elif kind == 'tag' and tagname(s[a:b]) in INLINE and run is not None:
            run = (run[0], b)
        elif kind == 'tag' and tagname(s[a:b]) in INLINE and not s[a:b].startswith('</'):
            run = (a, b)
        else:
            close()
    close()
    # drop runs that are only tags around nothing; balance: a run must not start with a closing tag
    good = []
    for a, b, t in out:
        if re.match(r'\s*</', t):
            m = re.match(r'(\s*</[^>]+>)+', t); a += m.end(); t = s[a:b]
        if re.search(r'<[a-z]+[^>]*>\s*$', t) and not t.endswith('<br>'):
            m = re.search(r'(<[a-z]+[^>]*>\s*)+$', t); b -= len(m.group(0)); t = s[a:b]
        if LETTERS.search(re.sub(r'<[^>]+>', '', t)):
            good.append((a, b, t))
    return good


def js_strings(s, base=0):
    """String literals in a script: list of (start, end, text, quote). start/end cover the inside only."""
    out, i, n = [], 0, len(s)
    prev = ''  # last significant char, to tell a regex from a division
    def tpl(i):
        # i is just after the opening backtick
        a = i
        while i < n:
            c = s[i]
            if c == '\\': i += 2; continue
            if c == '`':
                out.append((base + a, base + i, s[a:i], '`')); return i + 1
            if c == '$' and i + 1 < n and s[i + 1] == '{':
                out.append((base + a, base + i, s[a:i], '`'))
                i = code(i + 2, '}')
                a = i; continue
            i += 1
        return i
    def code(i, end):
        nonlocal prev
        depth = 0
        while i < n:
            c = s[i]
            if c in ' \t\r\n': i += 1; continue
            if s.startswith('//', i) and prev not in '':
                pass
            if s.startswith('//', i):
                j = s.find('\n', i); i = n if j < 0 else j; continue
            if s.startswith('/*', i):
                j = s.find('*/', i + 2); i = n if j < 0 else j + 2; continue
            if c in '\'"':
                a = i + 1; j = a
                while j < n and s[j] != c:
                    if s[j] == '\\': j += 1
                    if s[j] == '\n': break
                    j += 1
                out.append((base + a, base + j, s[a:j], c)); i = j + 1; prev = 'x'; continue
            if c == '`':
                i = tpl(i + 1); prev = 'x'; continue
            if c == '/' and (prev == '' or prev in '(,=:[!&|?{};+-*%<>~^'):
                j = i + 1; cls = False
                while j < n and s[j] != '\n':
                    if s[j] == '\\': j += 2; continue
                    if s[j] == '[': cls = True
                    elif s[j] == ']': cls = False
                    elif s[j] == '/' and not cls: break
                    j += 1
                i = j + 1
                while i < n and s[i].isalpha(): i += 1
                prev = 'x'; continue
            if end and c == '{': depth += 1
            if end and c == '}':
                if depth == 0: return i + 1
                depth -= 1
            prev = c if not (c.isalnum() or c in '_$') else 'x'
            if c == ')' or c == ']': prev = 'x'
            i += 1
        return i
    code(0, None)
    return out


CODEY = re.compile(r'[{}=;]|=>|\)\s*\{|^\s*[#.\[]|\bfunction\b|\breturn\b|\bconst\b|px\b|rgba?\(|hsla?\(|\.(js|html|css|png|svg|pdf)\b|^[a-z][A-Za-z0-9_\-]*$|^[a-z\-]+\s*:')


def shown(t):
    """Does a script string look like words shown to people?"""
    if not LETTERS.search(t): return False
    if t.strip() in ('', 'Powered by FSgt Chanchalani'): return False
    if re.fullmatch(r'\s+[A-Za-z][a-z]*( [a-z]+)?\s*|\s*[a-z]+( [a-z]+)?\s+', t) and not CODEY.search(t.strip() + ' x'): return True
    if re.fullmatch(r"[A-ZÀ-Ý0-9 ,.!?'’:;&=+\-–/()…“”«»]+", t.strip()) and re.search(r'[A-Z]{2}', t) and not re.fullmatch(r'[A-Z0-9_]+', t.strip()): return True
    if CODEY.search(t): return False
    if re.fullmatch(r'[a-z]+( [a-z]+)*', t.strip()) and len(t.split()) == 1: return False
    if re.search(r'Barlow|sans-serif|serif|monospace|system-ui', t): return False
    if re.fullmatch(r'(section|button|div|nav|aside|canvas|span|li|ol|ul|p|h[1-6])([.#\s,>:\[].*)?', t.strip()): return False
    if re.fullmatch(r'[\d.]+fr( [\d.]+fr)*|[\w|]+\|[\w| ]+|.*\($', t.strip()): return False
    if t.startswith('aria-') or t.startswith('data-') or t.startswith('--'): return False
    return True


def scripts(s):
    """(start, end) of inline <script> bodies."""
    return [(m.end(), m.end() + s[m.end():].lower().find('</script')) for m in re.finditer(r'<script(?![^>]*\bsrc=)[^>]*>', s)]


def page_strings(s):
    """All translatable segments of a page: list of (start, end, text, kind)."""
    segs = []
    for a, b, t in html_segments(s):
        segs.append((a, b, t, 'h'))
    for a0, b0 in scripts(s):
        lits = js_strings(s[a0:b0], a0)
        # a string the code compares or looks up is a key, not words: leave every copy of it alone
        keys = set()
        for a, b, t, q in lits:
            if q == '`': continue
            before = s[max(a0, a - 12):a - 1]; after = s[b + 1:b + 12]
            if re.search(r'(===|!==|==|!=|\bcase|\.includes\(|\.indexOf\(|[\w\)\]]\[)\s*$', before) or re.match(r'\s*(===|!==|==|!=|in\b)', after):
                keys.add(t)
        body = s[a0:b0]
        for a, b, t, q in lits:
            if re.fullmatch(r'[A-Za-z_$][\w$]*', t) and re.search(r"[{,]\s*(?:'" + re.escape(t) + r"'|\"" + re.escape(t) + r"\"|" + re.escape(t) + r")\s*:", body):
                keys.add(t)  # an object key: used for lookups
        for a, b, t, q in lits:
            if t in keys: continue
            if shown(js_decode(t)): segs.append((a, b, js_decode(t), 'j' + q))
    m = re.search(r'<meta name="claude:search" content="([^"]*)"', s)
    if m: segs.append((m.start(1), m.end(1), m.group(1), 'm'))
    segs.sort()
    return segs


# ---------- plan.json ----------
PLAN_KEYS_STR = {'goal', 'why', 'safety', 'notes', 'name', 'qty', 'note', 'q', 'a', 'brief', 'why', 'k', 'by', 't', 'alt', 'do', 'points', 'say', 'before', 'cues'}
PLAN_SKIP = {'id', 'file', 'u', 'url', 'needs', 'slides', 'minutes', 'icon', 'type', 'ext', 'yt', 'kind'}


def plan_strings(p, path=()):
    """Yield (path, text) for every translatable string in a plan."""
    if isinstance(p, dict):
        for k, v in p.items():
            if k in PLAN_SKIP: continue
            yield from plan_strings(v, path + (k,))
    elif isinstance(p, list):
        for i, v in enumerate(p):
            yield from plan_strings(v, path + (i,))
    elif isinstance(p, str):
        if LETTERS.search(p) and not re.match(r'https?://', p):
            yield (path, p)


def plan_apply(p, tr):
    if isinstance(p, dict):
        return {k: (v if k in PLAN_SKIP else plan_apply(v, tr)) for k, v in p.items()}
    if isinstance(p, list):
        return [plan_apply(v, tr) for v in p]
    if isinstance(p, str):
        return tr.get(p, p)
    return p


def js_decode(t):
    """The text a JS string literal stands for (common escapes only)."""
    return re.sub(r'\\(u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)', lambda m: (
        chr(int(m.group(1)[2:-1], 16)) if m.group(1).startswith('u{') else
        chr(int(m.group(1)[1:], 16)) if m.group(1)[0] in 'ux' and len(m.group(1)) > 1 else
        {'n': '\n', 't': '\t', 'r': ''}.get(m.group(1), m.group(1))), t)


def js_encode(t, q):
    t = t.replace('\\', '\\\\').replace('\n', '\\n')
    if q in '\'"': t = t.replace(q, '\\' + q)
    if q == '`': t = t.replace('`', '\\`').replace('${', '\\${')
    return t
