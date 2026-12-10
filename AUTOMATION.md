# Nightly run: how to build the next lessons

This is the procedure the scheduled task follows. Read all of it, then `STYLE.md`, before you start.

## What is where

- `lessons.json`: the master list. One entry per EO, already in build order (`order`). `status` is `todo` or `ready`. `review: true` means made automatically and not yet checked by a person.
- `source/<level>/<ID>.txt`: the text of the official instructional guide for that EO. Your only source of facts.
- `lessons/<level>/<ID>/` (the entry's `path`): the lesson folder. `official-guide.pdf` is already there; you add `plan.json`, `slides.html` and `game.html`.
- `lessons/level-3/M336.04/`: the reference lesson. Copy its engine and quality, not its theme.
- `tools/check.py`: the quality check.
- **Never add QSP documents or QSP text to this repository.**

## Steps

1. **Pick the batch.** Take the first **3** entries in `lessons.json` with `status: "todo"`, in `order`. If none are left, stop and report that every lesson is done.
2. **For each lesson, one at a time:**
   1. Read `source/<level>/<ID>.txt` in full (if it exists). Note the total time, each teaching point and its time, the confirmation questions, activities, resources and safety notes.
   2. Plan the presentation: pick the world/theme (`IDEA`) that fits this topic and is different from the lessons before it in the same PO. List the slides: title, why, sections with their slides and a quick check after each, summary.
   3. Write `<path>/slides.html`, starting from a copy of `lessons/level-3/M336.04/slides.html`: keep the engine, replace the words, slides, moods, scenes and section list.
   4. Write `<path>/game.html`, starting from a copy of `lessons/level-3/M336.04/game.html`: keep the engine (menu, lanes, pass and steal, results), keep the element IDs (`#menu`, `#start`, `#qb`, `#pass`, `#lanes`, `#fb`, `#end`, `[name=pl]`, `[name=tm]`), give it a name and look that fit the lesson, and replace the question bank, sections and tasks.
   5. Write `<path>/plan.json` following `STYLE.md` section 3. Minutes must add up exactly. Slide numbers must match.
   6. Run `python3 tools/check.py <ID>`. Fix every problem and run it again until it says PASS. Look at the screenshots in `/tmp/check/<ID>/` with the Read tool and fix overlaps, cut-off text and unreadable labels.
   7. In `lessons.json`, set that entry's `status` to `"ready"` and `review` to `true`, and set the top-level `updated` to today's date (YYYY-MM-DD).
   8. Commit just that lesson: `git add <path> lessons.json && git commit -m "Add <ID> <title>"`, then push (see below). Pushing after each lesson means a later problem never loses earlier work.
3. **If a lesson fails** and you cannot fix it after two honest tries, leave its status as `todo`, add `"note": "<what went wrong>"` to its entry, commit that, and move on to the next one.
4. **Finish** with a short report: which lessons were published (EO and title), any that failed and why, and how many mandatory lessons remain.

## Pushing

Push with `git -c push.negotiate=true push origin main`. If it is rejected because the remote moved, run `git pull --rebase origin main` and push again. Never force-push. Never rewrite history.

## Rules

- Facts only from `source/<level>/<ID>.txt`. For lessons with no guide, see `STYLE.md` section 1.
- Safety procedures (air rifle, survival, field, first aid) are copied exactly from the guide.
- Super simple language. Times on everything.
- Every lesson gets its own theme.
- Do not change other lessons, `official-guide.pdf` files, `source/`, `index.html`, `lesson.html`, `assets/` or this file, unless a lesson cannot work without a fix there; if so, explain it in the report.
