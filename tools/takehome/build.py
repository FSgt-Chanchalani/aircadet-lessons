#!/usr/bin/env python3
"""Build a lesson's take-home page: flashcards and a short quiz that cadets scan from the last slide
and do at home, in English and French.

  python3 tools/takehome/build.py M403.06      one lesson
  python3 tools/takehome/build.py all          every ready lesson

The cards and questions come from the lesson itself, never from the review game: each lesson folder has a
`takehome.json` written from the official guide (source/<level>/<ID>.txt) and the lesson plan, in English and
French (see tools/takehome/README.md for how to write it). This script checks that file and writes
takehome.html and takehome.fr.html. The page is drawn by assets/takehome.js and assets/takehome.css;
progress and quiz results stay on the cadet's device (localStorage), and sw.js keeps it working offline.
"""
import html, json, os, re, subprocess, sys, unicodedata

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EXTRACT = os.path.join(ROOT, "tools", "takehome", "extract.js")
MIN_CARDS, MAX_CARDS, MIN_QUIZ = 12, 18, 10
LIM = {"f": 110, "b": 240, "n": 200, "q": 160, "a": 90, "why": 260, "l": 90}


def lum(h):
    h = h.lstrip("#")
    if len(h) == 3: h = "".join(c * 2 for c in h)
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= .03928 else ((x + .055) / 1.055) ** 2.4 for x in c]
    return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]


def contrast(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + .05) / (lb + .05)


def palette(slides):
    """The lesson's colours, from the end slide: a deep colour for the band and a readable accent on it."""
    m = re.search(r'data-pal="\s*(#[0-9a-fA-F]{3,6})\s*,\s*(#[0-9a-fA-F]{3,6})\s*,\s*(#[0-9a-fA-F]{3,6})', slides or "")
    deep, acc = "#1b2340", "#ffcf24"
    if m:
        c0, c1, c2 = m.groups()
        if contrast(c0, "#ffffff") >= 7: deep = c0
        own = sorted((c for c in (c2, c1) if contrast(c, deep) >= 4.5), key=lambda c: -contrast(c, deep))
        acc = own[0] if own else ("#ffcf24" if contrast("#ffcf24", deep) >= 4.5 else "#ffffff")
    return deep, acc


def norm(t):
    t = unicodedata.normalize("NFKD", str(t)).lower()
    return re.sub(r"[^a-z0-9]+", " ", t).strip()


def game_texts(path):
    """Every question, answer and statement of the review game, to make sure the take-home does not copy it."""
    if not os.path.exists(path): return set()
    r = subprocess.run(["node", EXTRACT, path], capture_output=True, text=True)
    if r.returncode: return set()
    out = set()
    for s in json.loads(r.stdout)["sections"]:
        for q in s["questions"]: out.add(norm(q["q"]))
        for f in s["facts"]: out.add(norm(f["s"]))
    return {t for t in out if len(t) > 25}


def check_lang(d, lang, problems):
    secs = d.get("sections")
    if not isinstance(secs, list) or not secs or not all(isinstance(x, str) and x.strip() for x in secs):
        problems.append(f"{lang}: 'sections' must be a list of section names"); secs = secs if isinstance(secs, list) else []
    ns = len(secs)
    cards, quiz, tf = d.get("cards") or [], d.get("quiz") or [], d.get("tf") or []
    if not MIN_CARDS <= len(cards) <= MAX_CARDS: problems.append(f"{lang}: {len(cards)} cards (want {MIN_CARDS} to {MAX_CARDS})")
    if len(quiz) < MIN_QUIZ: problems.append(f"{lang}: {len(quiz)} quiz questions (want at least {MIN_QUIZ})")
    def txt(where, k, v):
        if not isinstance(v, str) or not v.strip(): problems.append(f"{lang} {where}: '{k}' is empty"); return
        if len(v) > LIM[k]: problems.append(f"{lang} {where}: '{k}' is {len(v)} characters (max {LIM[k]})")
        if re.search(r"<|>|https?://", v): problems.append(f"{lang} {where}: no HTML or links")
    for i, c in enumerate(cards):
        w = f"card {i + 1}"
        if not isinstance(c.get("s"), int) or not 0 <= c["s"] < max(ns, 1): problems.append(f"{lang} {w}: bad section number")
        txt(w, "f", c.get("f"))
        if "l" in c:
            if not isinstance(c["l"], list) or not 2 <= len(c["l"]) <= 10: problems.append(f"{lang} {w}: 'l' must list 2 to 10 items")
            else: [txt(w, "l", x) for x in c["l"]]
        else: txt(w, "b", c.get("b"))
        if c.get("n") is not None: txt(w, "n", c["n"])
    for i, q in enumerate(quiz):
        w = f"quiz {i + 1}"
        if not isinstance(q.get("s"), int) or not 0 <= q["s"] < max(ns, 1): problems.append(f"{lang} {w}: bad section number")
        txt(w, "q", q.get("q")); txt(w, "why", q.get("why"))
        a = q.get("a")
        if not isinstance(a, list) or len(a) != 3: problems.append(f"{lang} {w}: 'a' must have 3 choices, the right one first"); continue
        [txt(w, "a", x) for x in a]
        if len({norm(x) for x in a}) < 3: problems.append(f"{lang} {w}: two choices are the same")
    for i, t in enumerate(tf):
        w = f"true/false {i + 1}"
        txt(w, "q", t.get("q"))
        if not isinstance(t.get("t"), bool): problems.append(f"{lang} {w}: 't' must be true or false")
        if not isinstance(t.get("s"), int) or not 0 <= t["s"] < max(ns, 1): problems.append(f"{lang} {w}: bad section number")
    return secs


def to_data(d):
    """takehome.json (one language) -> the data the page uses."""
    secs = d["sections"]
    cards = []
    for c in d["cards"]:
        h = secs[c["s"]]
        if c.get("l"): cards.append({"k": "order", "h": h, "f": c["f"], "l": c["l"], "b": c.get("n", "")})
        else: cards.append({"k": "q", "h": h, "f": c["f"], "a": c["b"], "b": c.get("n", "")})
    mc = [{"s": q["s"], "q": q["q"], "a": q["a"], "why": q["why"]} for q in d["quiz"]]
    tf = [{"s": t["s"], "q": t["q"], "t": t["t"]} for t in d.get("tf") or []]
    return {"sections": secs, "cards": cards, "mc": mc, "tf": tf}


PAGE = """<!DOCTYPE html>
<!-- Powered by FSgt Chanchalani. Made for the Royal Canadian Air Cadets. Licence: CC BY-NC-ND 4.0 (https://creativecommons.org/licenses/by-nc-nd/4.0/). -->
<html lang="{lang}"{frattr} data-th="{id}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="theme-color" content="{deep}">
<meta name="claude:search" content="{id} take-home flashcards quiz">
<link rel="stylesheet" href="../../../assets/fonts.css">
<link rel="stylesheet" href="../../../assets/takehome.css">
<style>:root{{--deep:{deep};--acc:{acc}}}</style>
<script src="../../../assets/lang.js"></script>
</head>
<body>
<main id="th"><noscript>{noscript}</noscript></main>
<script id="th-data" type="application/json">{data}</script>
<script src="../../../assets/takehome.js"></script>
</body>
</html>
"""


def write_page(entry, lang, data, deep, acc):
    fr = lang == "fr"
    name = entry.get("title_fr") if fr and entry.get("title_fr") else entry["title"]
    meta = {"id": entry["id"], "eo": entry["eo"], "title": name, "minutes": entry.get("minutes"), "level": entry["level"],
            "path": entry["path"], "lang": lang}
    blob = json.dumps({**meta, **data}, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    title = f"OCOM {entry['eo']} À la maison : {name}" if fr else f"EO {entry['eo']} Take-home: {name}"
    noscript = ("Cette page a besoin de JavaScript pour afficher les cartes et le quiz." if fr
                else "This page needs JavaScript to show the flashcards and quiz.")
    out = PAGE.format(lang=lang, frattr="" if fr else ' data-fr="1"', id=html.escape(entry["id"]), title=html.escape(title),
                      deep=deep, acc=acc, noscript=noscript, data=blob)
    fn = os.path.join(ROOT, entry["path"], "takehome.fr.html" if fr else "takehome.html")
    open(fn, "w", encoding="utf-8").write(out)
    return fn


def build(entry):
    base = os.path.join(ROOT, entry["path"])
    src = os.path.join(base, "takehome.json")
    if not os.path.exists(src):
        return [], [f"takehome.json is missing (write it from the guide and the plan: tools/takehome/README.md)"], 0, 0
    problems = []
    try: th = json.load(open(src, encoding="utf-8"))
    except Exception as e: return [], [f"takehome.json is not valid JSON: {e}"], 0, 0
    if th.get("id") != entry["id"]: problems.append(f"takehome.json says id {th.get('id')!r}")
    en, fr = th.get("en") or {}, th.get("fr") or {}
    check_lang(en, "en", problems)
    if fr: check_lang(fr, "fr", problems)
    else: problems.append("no French ('fr') in takehome.json")
    if fr and en:
        for k in ("sections", "cards", "quiz", "tf"):
            if len(en.get(k) or []) != len(fr.get(k) or []): problems.append(f"French has {len(fr.get(k) or [])} {k}, English has {len(en.get(k) or [])}")
        for k in ("cards", "quiz", "tf"):
            for i, (a, b) in enumerate(zip(en.get(k) or [], fr.get(k) or [])):
                if a.get("s") != b.get("s"): problems.append(f"{k} {i + 1}: French section number differs")
                if k == "tf" and a.get("t") != b.get("t"): problems.append(f"true/false {i + 1}: French answer differs")
                if k == "cards" and ("l" in a) != ("l" in b): problems.append(f"card {i + 1}: French list differs")
    same = 0
    for lang, d, g in (("en", en, "game.html"), ("fr", fr, "game.fr.html")):
        gt = game_texts(os.path.join(base, g))
        same += sum(norm(c.get(f, "")) in gt for k, f in (("cards", "f"), ("quiz", "q"), ("tf", "q")) for c in d.get(k) or [])
    if same: print(f"  note: {same} line(s) match the review game word for word. That is fine for a plain question from the guide, "
                   "but make sure none depends on the game (its characters, story or scene).")
    if problems: return [], problems, len(en.get("cards") or []), len(en.get("quiz") or []) + len(en.get("tf") or [])
    slides = open(os.path.join(base, "slides.html"), encoding="utf-8").read() if os.path.exists(os.path.join(base, "slides.html")) else ""
    deep, acc = palette(slides)
    files = [write_page(entry, "en", to_data(en), deep, acc), write_page(entry, "fr", to_data(fr), deep, acc)]
    return files, problems, len(en["cards"]), len(en["quiz"]) + len(en.get("tf") or [])


def main():
    if len(sys.argv) < 2: raise SystemExit(__doc__)
    lessons = json.load(open(os.path.join(ROOT, "lessons.json"), encoding="utf-8"))["lessons"]
    want = sys.argv[1]
    todo = [l for l in lessons if l.get("status") == "ready"] if want == "all" else [l for l in lessons if l["id"] == want]
    if not todo: raise SystemExit(f"No ready lesson called {want}")
    bad = 0
    for l in todo:
        files, problems, nc, nq = build(l)
        print(f"{l['id']}: {nc} cards, {nq} quiz questions" + (f"  PROBLEMS: {'; '.join(problems)}" if problems else ""))
        bad += bool(problems)
    print("PASS" if not bad else f"FAIL ({bad} lesson(s) with problems)")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
