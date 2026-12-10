#!/usr/bin/env python3
"""Assemble a lesson's slides.html and game.html from its build/ parts.

    python3 tools/build_lesson.py M103.01

Reads <path>/build/ (path from lessons.json):
  meta.json            {"title", "search", "secs", "game_name", "game_intro", "game_search"}
                       secs: JS array of [section name, first slide id], e.g.
                       "[['Introduction','title'],['Respect','respect'],['Closing','end']]"
  style-comment.txt    the five-line VOICE / IDEA / PICTURE / COLOUR and TYPE / LAYOUT comment
  game-style-comment.txt  the same for the game
  sections.html        the <section class="slide"> elements
  scenes.js            scene code: helpers, moods added to MD, S.<id> scenes, quiz banner,
                       and optionally TRANSIT(x,y,s,ang,dir) for the sprite that crosses
                       the screen between slides. Shared by the slides and the game.
  game.js              LEG, BANK, mkLab, and optionally PLAYER(x,y,s,ang) (the game's
                       sprite), UNIT(n) (score text, e.g. n=>n+' m'), SCORE_NAME ('Distance').
Writes <path>/slides.html and <path>/game.html from tools/template/.
"""
import json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main(lid):
    lessons = json.load(open(os.path.join(ROOT, "lessons.json")))["lessons"]
    entry = next(l for l in lessons if l["id"] == lid)
    path = os.path.join(ROOT, entry["path"]); b = os.path.join(path, "build")
    rd = lambda f: open(os.path.join(b, f)).read().rstrip("\n")
    meta = json.load(open(os.path.join(b, "meta.json")))
    esc = lambda s: s.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;")
    scenes = rd("scenes.js")
    t = open(os.path.join(ROOT, "tools/template/slides.html")).read()
    for k, v in {"{{TITLE}}": esc(meta["title"]), "{{SEARCH}}": esc(meta["search"]),
                 "{{STYLE_COMMENT}}": rd("style-comment.txt"), "{{SECTIONS}}": rd("sections.html"),
                 "{{SCENES}}": scenes, "{{SECS}}": meta["secs"]}.items():
        assert k in t, k; t = t.replace(k, v)
    open(os.path.join(path, "slides.html"), "w").write(t)
    t = open(os.path.join(ROOT, "tools/template/game.html")).read()
    for k, v in {"{{GAME_NAME}}": esc(meta["game_name"]), "{{GAME_SEARCH}}": esc(meta["game_search"]),
                 "{{GAME_STYLE_COMMENT}}": rd("game-style-comment.txt"), "{{GAME_INTRO}}": esc(meta["game_intro"]),
                 "{{SCENES}}": scenes, "{{GAME}}": rd("game.js")}.items():
        assert k in t, k; t = t.replace(k, v)
    open(os.path.join(path, "game.html"), "w").write(t)
    print(f"built {entry['path']}/slides.html and game.html")


if __name__ == "__main__":
    main(sys.argv[1])
