#!/usr/bin/env python3
"""Build a lesson's take-home page: flashcards and a short quiz that cadets scan from the last slide
and do at home, in English and French.

  python3 tools/takehome/build.py M403.06      one lesson
  python3 tools/takehome/build.py all          every ready lesson

It reads the lesson's own review game (game.html and game.fr.html, through tools/takehome/extract.js,
so it needs Node) and writes takehome.html and takehome.fr.html in the lesson folder. The page itself
is drawn by assets/takehome.js and assets/takehome.css; progress and quiz results stay on the cadet's
device (localStorage), and sw.js keeps the page working offline once it has opened.
Facts come only from the game, which comes only from the official guide: never add your own here.
"""
import html, json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EXTRACT = os.path.join(ROOT, "tools", "takehome", "extract.js")
MAX_CARDS, MAX_PAIRS, MAX_ORDERS, MAX_TERMS = 16, 8, 2, 4
MIN_CARDS, MIN_QUIZ = 8, 8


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
    """The lesson's colours, from the end slide: a deep colour for the band and the brightest readable accent on it."""
    m = re.search(r'data-pal="\s*(#[0-9a-fA-F]{3,6})\s*,\s*(#[0-9a-fA-F]{3,6})\s*,\s*(#[0-9a-fA-F]{3,6})', slides or "")
    deep, acc = "#1b2340", "#ffcf24"
    if m:
        c0, c1, c2 = m.groups()
        if contrast(c0, "#ffffff") >= 7: deep = c0
        best = max((c2, c1, "#ffcf24", "#ffffff"), key=lambda c: contrast(c, deep) + (0.8 if c in (c2, c1) else 0))
        if contrast(best, deep) >= 4.5: acc = best
        elif contrast("#ffcf24", deep) >= 4.5: acc = "#ffcf24"
        else: acc = "#ffffff"
    return deep, acc


def extract(path):
    r = subprocess.run(["node", EXTRACT, path], capture_output=True, text=True)
    if r.returncode: raise SystemExit(f"Could not read the questions in {path}: {r.stderr.strip()}")
    return json.loads(r.stdout)


def build_data(game):
    secs = game["sections"]
    cards = []  # (section index, order, card)
    n = 0
    def add(si, card):
        nonlocal n; cards.append((si, n, card)); n += 1
    pairs = [(si, p) for si, s in enumerate(secs) for p in s["pairs"]][:MAX_PAIRS]
    for si, p in pairs: add(si, {"k": "term", "h": p["q"], "f": p["left"], "b": p["right"]})
    terms = [(si, q) for si, s in enumerate(secs) for q in s["questions"] if q["pic"]][:MAX_TERMS]
    for si, q in terms: add(si, {"k": "term", "h": secs[si]["name"], "f": q["a"][0], "b": q["why"]})
    orders = [(si, o) for si, s in enumerate(secs) for o in s["orders"]][:MAX_ORDERS]
    for si, o in orders: add(si, {"k": "order", "h": secs[si]["name"], "f": o["q"], "l": o["order"], "b": o["why"]})
    qs = [[q for q in s["questions"] if not q["pic"]] for s in secs]
    i = 0
    while len(cards) < MAX_CARDS and any(qs):
        si = i % len(qs); i += 1
        if qs[si]:
            q = qs[si].pop(0)
            add(si, {"k": "q", "h": secs[si]["name"], "f": q["q"], "a": q["a"][0], "b": q["why"]})
    cards.sort(key=lambda c: (c[0], c[1]))
    mc = [{"s": si, "q": q["q"], "a": q["a"], "why": q["why"]} for si, s in enumerate(secs) for q in s["questions"] if not q["pic"] and len(q["a"]) >= 2]
    tf = [{"s": si, "q": f["s"], "t": f["t"]} for si, s in enumerate(secs) for f in s["facts"]]
    return {"sections": [s["name"] for s in secs], "cards": [c[2] for c in cards], "mc": mc, "tf": tf}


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
    en_game, fr_game = os.path.join(base, "game.html"), os.path.join(base, "game.fr.html")
    if not os.path.exists(en_game): raise SystemExit(f"{entry['id']}: game.html is missing")
    slides = open(os.path.join(base, "slides.html"), encoding="utf-8").read() if os.path.exists(os.path.join(base, "slides.html")) else ""
    deep, acc = palette(slides)
    en = build_data(extract(en_game))
    problems = []
    if len(en["cards"]) < MIN_CARDS: problems.append(f"only {len(en['cards'])} flashcards")
    if len(en["mc"]) + len(en["tf"]) < MIN_QUIZ: problems.append(f"only {len(en['mc']) + len(en['tf'])} quiz questions")
    files = [write_page(entry, "en", en, deep, acc)]
    if os.path.exists(fr_game):
        fr = build_data(extract(fr_game))
        for k in ("cards", "mc", "tf"):
            if len(fr[k]) != len(en[k]): problems.append(f"French {k} count {len(fr[k])} is not the English {len(en[k])}")
        files.append(write_page(entry, "fr", fr, deep, acc))
    else:
        problems.append("game.fr.html is missing, so there is no French take-home page")
    return files, problems, len(en["cards"]), len(en["mc"]) + len(en["tf"])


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
