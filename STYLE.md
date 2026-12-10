# Lesson style guide

Every lesson has four parts, all in its folder `lessons/<level>/<ID>/` (the `path` field in `lessons.json`; `<level>` is `level-1` to `level-4`, or `common`):

| File | What it is |
|---|---|
| `plan.json` | The lesson plan. `lesson.html?id=<ID>` turns it into the printable plan page. |
| `slides.html` | The animated presentation. |
| `game.html` | The review game. |
| `official-guide.pdf` | The official instructional guide pages (already there when one exists). |

The reference lesson is **`lessons/level-3/M336.04/`**. Open its `slides.html` and `game.html` and copy how they work. Do not copy their theme.

---

## 1. Content: get it right first

- **Teach only what the official guide says.** The guide text for each EO is in `source/<level>/<ID>.txt`. Every fact, number, step and answer comes from there.
- **No guide?** (`official_ig: false` in `lessons.json`.) Write the lesson from the EO title and PO, at a cadet level, using well-established facts only. These are mostly activities (tours, presentations, sports, citizenship, CAF familiarization). Make the plan a practical activity plan: brief, activity, debrief. Keep claims general. Never invent squadron-specific details, names, dates or rules.
- **Safety lessons are copied, not created.** For marksmanship, air rifle, survival, field craft, first aid, fire and anything with a safety procedure, give the procedure exactly as the guide gives it: same steps, same order, same words for commands. Do not simplify safety rules away. Add the guide's safety notes to `plan.json`.
- **Drill commands are written exactly as in the guide.**
- **Known errors in the guides are corrected.** Where a guide uses a wrong or outdated term, use the correct one and add a line to the plan's `notes` saying what the guide says and what the lesson uses instead. Known so far:
  - Gas straight to solid (frost, snow, ice crystals forming from vapour) is **deposition**. **Sublimation** is solid straight to gas. Several guides call gas-to-solid "sublimation" (e.g. M336.04, C436.02); always teach deposition.
- Never put cadet names, photos or personal information anywhere.

## 2. Language: super simple

- Write for a 12-year-old. Short words. Short sentences. One idea per sentence.
- Speak to the instructor in the plan ("Show the slide." "Ask:"). Speak to cadets in the slides and game.
- Use the official term, then say what it means in plain words: "Dew point: the temperature where air becomes full of water."
- No filler, no hype, no exclamation marks except in the game's "Stolen!".
- Canadian spelling (colour, centre, practise as a verb).

## 3. Lesson plan (`plan.json`)

```json
{
 "id": "M103.01",
 "title": "…exact EO title…",
 "minutes": 30,
 "goal": "Cadets can … (one sentence, from the guide's OBJECTIVES, in plain words)",
 "why": "One or two sentences from the guide's IMPORTANCE, in plain words.",
 "before": ["Things the instructor does before the lesson."],
 "bring": ["Equipment and resources from the guide."],
 "parts": [
  {"name": "Start the lesson", "minutes": 2, "slides": "1–2", "do": ["…"], "say": ["…"]},
  {"name": "…teaching point in plain words…", "minutes": 8, "slides": "3–7", "do": ["…"], "points": ["…key facts…"]},
  {"name": "Review game", "minutes": 5, "do": ["…"]},
  {"name": "Wrap up", "minutes": 2, "slides": "…", "do": ["…"], "say": ["…"]}
 ],
 "check": [{"q": "…", "a": "…"}],
 "safety": ["…only if the guide has safety points…"],
 "notes": "Short notes: assessment, prerequisites, anything the instructor must know."
}
```

**Timing rules (the most important part of the plan):**
- The part minutes must add up **exactly** to the EO's official time (`minutes` in `lessons.json`; it is also "Total Time" in the guide).
- Keep the guide's teaching points and their times. Take the time for the intro, game and wrap-up from the guide's own intro/conclusion time, and shorten a lecture point by a minute or two only if needed.
- Game time: 5 min for a 30-min lesson, 5–8 min for 60, 10 min for 90.
- If the official time is unknown, use 30 min per period stated in the guide; if still unknown, 30 min.
- Every part has a `do` list. Lecture parts also have `points` (the facts to teach). `say` is optional: a line or two the instructor can read out.
- `slides` must match the real slide numbers in `slides.html` (count the `<section class="slide">` elements, starting at 1).
- `check`: 3–5 questions with short answers from the guide's confirmation questions.

## 4. Presentation (`slides.html`)

One self-contained HTML file. Load the shared fonts with `<link rel="stylesheet" href="../../../assets/fonts.css">`. Nothing else external: no images, libraries or CDNs. Everything is drawn in code.

**Copy the engine from `lessons/level-3/M336.04/slides.html`.** Keep these parts as they are: the basics block, the drawing kit, the camera and controls (keys, click, swipe, wheel, `#s3` deep links, the section nav bar, fullscreen on F), reduced-motion handling, the text classes (`.eb`, `h1`, `p.l`, `p.s`, `.quiz` with answers revealed step by step, `.stack` with `data-only` steps), the wash behind the words, and the phone layout (words below the picture).

**Replace the world.** Each lesson gets its own idea:
- Start the `<style>` block with the five-line comment, filled in for this lesson:
  `VOICE`, `IDEA` (one world or journey that runs through the whole deck), `PICTURE` (what the scenes show), `COLOUR and TYPE`, `LAYOUT`.
- The theme must fit the topic. Examples: drill on a parade square seen from above; navigation on a moving map; aircraft engines with cutaway parts turning; leadership as a team moving through a course; marksmanship on a range (safety-first, no people pointing rifles at anyone); space with orbits; aerodromes with a runway and tower; survival in a forest camp. Do not reuse the yellow glider and the sky unless the lesson is about weather or flight. Change the colour moods to suit the world.
- **Every scene shows the idea working.** Animate the actual mechanism: the lift arrow growing, the piston moving, the flight forming up. Not decoration. Labels go on small white "pill" plates so they are always readable.
- One short line per slide: an eyebrow (`.eb`, the section), a heading (`h1`, 2–6 words), one or two lines of `p.l`. Use colour words (`.t` heat/orange, `.w` water/blue, or two lesson-specific colours you define) to tie words to the picture.
- Structure: title slide → why it matters → one section per teaching point (several slides each) → a "Quick check" quiz slide after each section (3 questions, answers revealed one at a time) → summary slide. The nav bar sections match the teaching points.
- Animations loop smoothly, cycle every 8–17 seconds, and respect `prefers-reduced-motion`.
- Must work on a projector (16:9), a laptop and a phone (portrait).

## 5. Review game (`game.html`)

One self-contained HTML file, same fonts link. **Copy the engine from `lessons/level-3/M336.04/game.html`** and give it a new theme and name that fit the lesson (e.g. a parade-square march for drill, a navigation leg for map reading, a rocket climb for space). Right answers move the team forward or up; wrong answers set them back.

Must have:
- Menu: **Solo** or **Two teams**; **20 seconds** or **No limit** per question.
- 3 answer choices per question; the first option in the bank is correct and the order is shuffled in play.
- A short explanation after every answer, from the guide.
- **Pass and steal** (two teams): the team on turn can tap "Pass to Team 2" (or press P). The other team then gets the same question; right = full points, wrong = no loss. The stealing team cannot pass back, but can tap "Show answer". In solo, the button is "Show answer": no points lost, and it goes on the review list.
- At least one hands-on task per section where it fits (slider, ordering, or tap-the-picture), built from the lesson's content.
- Results screen: winner or score, correct by section, "Review these" list, "Practise missed questions".
- At least 12 questions, covering every teaching point. One game never repeats the same fact twice.
- Keyboard: up/down to choose, space to confirm, P to pass.

## 6. Quality check before publishing

Run `python3 tools/check.py <ID>`. It opens the slides and game in a headless browser at desktop and phone sizes, steps through every slide, starts both game modes, tests pass and steal, checks the plan's minutes, and fails on any console error. Fix everything it reports. Then look at the screenshots it saves in `/tmp/check/<ID>/` and fix anything that overlaps, is cut off, or is hard to read.
