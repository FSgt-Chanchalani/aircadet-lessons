# Nightly run: how to build the next lessons

This is the procedure the scheduled task follows. Read all of it, then `STYLE.md`, before you start.

## What is where

- `lessons.json`: the master list. One entry per EO, already in build order (`order`). `status` is `todo` or `ready`. `review: true` means not yet checked by a person.
- `source/<level>/<ID>.txt`: the text of the official instructional guide for that EO. Your only source of facts.
- `lessons/<level>/<ID>/` (the entry's `path`): the lesson folder. `official-guide.pdf` is already there; you add `plan.json`, `slides.html` and `game.html`.
- `assets/stats.js` (loaded by `assets/lang.js`): anonymous site counts and the footer's Privacy link come from `lang.js` on every page. Lessons add nothing for them; don't add other analytics or trackers. See `tools/reviews/README.md`.
- `assets/deck.js` and `assets/teamgame.js`: shared navigation and game rules (function only, no look).
- `tools/contact_sheet.py`: screenshots of every slide in one picture, to review the design.
- `tools/check.py`: the quality check.
- `<path>/takehome.json` and `tools/takehome/build.py`: each lesson's take-home flashcards and quiz (`takehome.html` and `takehome.fr.html`), written from the guide and the plan and scanned by cadets from the last slide. How to write them: `tools/takehome/README.md`. The page's look is in `assets/takehome.js` and `assets/takehome.css`; `sw.js` keeps it working offline.
- **Never add QSP documents or QSP text to this repository.**

## Steps

1. **Pick the batch: keep the levels equal.** Build **4** lessons, chosen one at a time:
   - Count the lessons with `status: "ready"` in each of levels 1, 2, 3 and 4 (lessons with level `"Common"` are not counted and are built only after every level 1 to 4 lesson is done).
   - Pick the level with the fewest ready lessons (ties: lowest level number). Count the lesson you just picked as ready before picking the next one.
   - In that level take the first `todo` entry in `order`, mandatory before complementary, but **drill lessons last**: skip any lesson whose PO number ends in 08 (drill and ceremonial, e.g. M208.01, M308.02) while that level still has other todo lessons.
   - So while the levels are uneven the lower levels catch up, and once they are equal each run adds one lesson to each of levels 1 to 4.
   - If a level has nothing left to build, skip it. If nothing is left anywhere, stop and report that every lesson is done.
2. **For each lesson, one at a time:**
   1. Read `source/<level>/<ID>.txt` in full (if it exists). Note the total time, each teaching point and its time, the confirmation questions, activities, resources and safety notes.
   2. Design the lesson's world (see `STYLE.md` sections 4 and 5, above all "The theme and the pictures: rules"). Use a good cadet or real-world setting when the topic has one (a hangar for engines, the sky or a weather station for meteorology, the range for marksmanship, the CSTC for summer training, the parade square for drill); when there isn't a good cadet setting, or a fun world teaches it better, use a fun themed world (a comic book, a TV studio, a rocket launch, a board game, a sailing voyage) in the same inked style. Never a plain classroom or whiteboard. Add people only when the topic is about people, drawn as the inked cartoon cadets of M309.03 and M403.06. Draw it in the one house style, the inked cartoon style (STYLE.md, "One art style for every lesson"), with the toolkit in `tools/ink/`; read the `theme` of every ready lesson in `lessons.json` so the setting or scene is not a repeat. Before publishing, compare your contact sheet with M336.04 and M403.06: big, full, layered, intentional and moving, or it is not done. Decide: the idea, the layout, the palette and type treatment, the navigation's look, the quick-check look, and the game that happens in the same world. List the slides: title, why, sections with their slides and a quick check after each, summary.
   3. Write `<path>/slides.html` from scratch, using `assets/deck.js` for navigation.
   4. Write `<path>/game.html` from scratch in the same world, using `assets/teamgame.js` for the rules.
   5. Write `<path>/plan.json` following `STYLE.md` section 3. Minutes must add up exactly. Slide numbers must match.
   6. Run `python3 tools/check.py <ID>`. Fix every problem and run it again until it says PASS. Also run `python3 tools/contact_sheet.py <ID>` and `python3 tools/contact_sheet.py <ID> phone`. Look at those sheets and the screenshots in `/tmp/check/<ID>/` with the Read tool and fix overlaps, cut-off text and unreadable labels.
   7. In `lessons.json`, set that entry's `status` to `"ready"`, `review` to `true`, and `theme` to a one-line description of the world you used (e.g. "top-down river trip; canoe race game"), and set the top-level `updated` to today's date (YYYY-MM-DD). If the lesson is about summer training (CSTC/CTC courses or the glider and power pilot scholarships), also make sure the entry has `"dated": "summer"`: the lesson page then shows a notice that the content may be out of date.
   8. **Make the French version (required: every lesson is released in English and French together).** Follow "French version" below. Do not commit the lesson until its French files exist and `sheet.py` shows no errors.
   9. **Write the take-home flashcards and quiz (required for every lesson).** Cadets scan these from the last slide and do them at home; they are separate from the review game, so they come only from the lesson itself. Write `<path>/takehome.json` from the guide text (`source/<level>/<ID>.txt`) and `plan.json`, in English and French, following `tools/takehome/README.md` (12 to 16 cards, 10 to 14 three-choice quiz questions, optional true or false; copy the example `lessons/level-3/M336.03/takehome.json`). Never use the game: no game characters, story, scene or questions, and no lesson theme setting. Then run `python3 tools/takehome/build.py <ID>` (it needs Node). It checks the file and writes `<path>/takehome.html` and `<path>/takehome.fr.html`, and it must say PASS. If it notes lines that match the game word for word, make sure each is a plain question from the guide. Never edit the take-home pages by hand: change `takehome.json` and rebuild. The last slide's QR code (`assets/finale.js`) points cadets here, so a lesson without it sends them to a missing page.
  10. Commit just that lesson: `git add <path> lessons.json tools/fr && git commit -m "Add <ID> <title> (English and French)"`, then push (see below). Pushing after each lesson means a later problem never loses earlier work.
3. **If a lesson fails** and you cannot fix it after two honest tries, leave its status as `todo`, add `"note": "<what went wrong>"` to its entry, commit that, and move on to the next one.
4. **Finish** with a short report: which lessons were published (EO and title), any that failed and why, and how many mandatory lessons remain.

## Pushing

Push with `git -c push.negotiate=true push origin main`. If it is rejected because the remote moved, run `git pull --rebase origin main` and push again. Never force-push. Never rewrite history.

## Rules

- Facts only from `source/<level>/<ID>.txt`. For lessons with no guide, see `STYLE.md` section 1.
- Safety procedures (air rifle, survival, field, first aid) are copied exactly from the guide.
- Super simple language. Times on everything.
- Every lesson gets its own design and its own game world. Never reuse a look.
- Do not change other lessons, `official-guide.pdf` files, `source/`, `index.html`, `lessons.html`, `lesson.html`, `assets/` or this file, unless a lesson cannot work without a fix there; if so, explain it in the report. In particular, never change the site pages' glass finish (the end of `assets/site.css`, `assets/glass.js`, `assets/fs.js`) or Orbit's halo and ripple in `assets/orbit.js`; see STYLE.md, "Site pages: the glass finish".

## Shared kit
assets/kit.js, and the encoded block between the /*KIT*/ markers in assets/deck.js and assets/teamgame.js, are built from tools/kit.src.js by tools/build_kit.py. Never edit or remove them. Deck and TeamGame stop working without the kit. Lessons do not add their own corner credit.

## Materials
Every plan.json has a `materials` list: `[{"name": "...", "qty": "One per cadet", "file": "materials/<Name>.pdf", "note": "..."}]` (`qty`, `file`, `note` optional).
If the guide has something to print or show (an Attachment or handout), extract those pages from official-guide.pdf into `lessons/<level>/<ID>/materials/` with qpdf (`qpdf official-guide.pdf --pages official-guide.pdf 7-8 -- "materials/<Name>.pdf"`), skip blank pages, and list it with `file`. Never extract anything from a QSP; if the guide says a sheet comes from the QSP, list it with a note to get it from the Training Officer.

## French version

Every lesson is published in English and French at the same time. The site's EN/FR switch (assets/lang.js) sends French readers to `slides.fr.html`, `game.fr.html` and `plan.fr.json`, so a lesson without them falls back to English.

1. `python3 tools/fr/extract.py <ID>` writes `tools/fr/src/<ID>.txt`: every English string of the slides, game and plan, one per line, numbered.
2. Write `/tmp/fr/<ID>.fr`: the French for each line, in the same order, one line each (exactly as many lines as the src file). Write `=` to keep a line in English (names, web titles, "Powered by FSgt Chanchalani", which always stays in English). Keep the `<b>`, `<strong>` and `<i>` tags. For a long lesson write it in two parts and join them with `cat`.
3. `python3 tools/fr/num.py <ID>` writes `tools/fr/tr/<ID>.tsv`. It stops with COUNT MISMATCH if the line counts differ.
4. If a shared glossary word (tools/fr/common.tsv) is wrong for this lesson, append `@English<TAB>French` lines to `tools/fr/tr/<ID>.tsv` after num.py.
5. `python3 tools/fr/apply.py <ID>` writes the French files, sets `"fr": true` in lessons.json, and points materials to `materials/fr/` when they exist.
6. `python3 tools/fr/sheet.py <ID>` renders every French slide and the game to `/tmp/fr/<ID>.jpg` and lists JS errors. Look at the picture: fix English labels left in drawings and text that overflows (shorter French, or an @ override).
7. Handouts: `python3 tools/fr/pdf_fr.py extract <ID>` writes `tools/fr/pdfsrc/<ID>.txt`; write `/tmp/fr/p_<ID>.fr` (one line per line; `~` drops lines the script handles itself, such as A-CR-CCP numbers, "Attachment X to EO" and page footers; `=` keeps English); `python3 tools/fr/numpdf.py <ID>`; `python3 tools/fr/pdf_fr.py apply <ID>`; then run apply.py again. French handouts are marked as unofficial translations; the guide button keeps linking to the English official guide.

French rules:
- Use the official Canadian Cadet terms: OCOM (EO), OREN (PO), PE (TP), CR (PC), NQP (QSP), CIEC (CSTC), Slt (2LT), officier d'instruction (Training Officer), aides à l'instruction / aides didactiques / aides à l'apprentissage. Check common.tsv and earlier lessons in tools/fr/tr/ for the terms already used, and stay consistent.
- Safety steps are translated faithfully, never shortened or reworded.
- Canadian French typography: comma decimals (29,92), a space before the colon, guillemets « », pi for feet.
- Super simple language, as in English.
