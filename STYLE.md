# Lesson style guide

Every lesson has four parts, all in its folder `lessons/<level>/<ID>/` (the `path` field in `lessons.json`; `<level>` is `level-1` to `level-4`, or `common`):

| File | What it is |
|---|---|
| `plan.json` | The lesson plan. `lesson.html?id=<ID>` turns it into the printable plan page. |
| `slides.html` | The animated presentation. |
| `game.html` | The review game. |
| `official-guide.pdf` | The official instructional guide pages (already there when one exists). |

**One art style for every lesson (from FSgt Chanchalani, December 2026): the inked cartoon style.** Every lesson's slides and game are drawn in the same house style, so the site looks like one set. Each lesson still has its own real setting (the hangar, the range, the cockpit, the drill hall, the sky), but the drawing style never changes:
- **Ink outlines:** every shape has a dark outline (`#14161c`, about 0.35 to 0.6 scene units, round joins), like the drill hall in `lessons/level-4/M403.06` and the classroom in `lessons/level-3/M309.01`.
- **Flat colour with one soft shade:** clean flat fills, one simple shadow side, one light direction. No photo-real gradients, blueprints, pencil sketches, chalk, ink-wash, split-flap boards, pixel art, isometric toys or 3D renders.
- **The house palette:** warm wall cream and wood, uniform blue, sky blue, with marker blue, green, red and yellow for accents and labels. Night or indoor-dark scenes use deep navy, not black.
- **The house layout:** words in a column on the left over a soft wash of the scene's sky colour, the scene on the right; Barlow Condensed for labels and headings, Barlow for text; clean pill tags for labels.
- **People** are always the inked cartoon cadets of `tools/ink/wl/kit_ink.js` (`cad()`), only when they make sense.
- **Build with the shared toolkit in `tools/ink/`** (see `tools/ink/README.md`): `kit_ink.js` and `kit_helpers.js` for drawing, the setting files (`hclass.js` classroom, `hlife.js` drill hall, `hrange.js` range, `h23201.js` museum, `h23202.js` hangar, `h43203.js` cockpit, `h33101.js` wind tunnel, `h33602.js` sky, `h23101.js` gliding site, `h43601.js` winds) and the game builder in `tools/ink/gk/`. A new setting is drawn with the same kit and the same rules.

**Keep the old versions.** Before you redraw a lesson, run `python3 tools/ink/archive.py <ID>`: it copies the current slides, game and plan to `archive/<level>/<ID>/` and lists them on `archive/index.html`. Never delete an archived copy, never force-push, and never rewrite history.

Lessons share `assets/fonts.css`, `assets/deck.js` (navigation) and `assets/teamgame.js` (game rules) as well. Before you design, read the `theme` field of every `ready` lesson in `lessons.json` so no two lessons use the same scene, and open `M403.06` and `M309.01` to match the style.

---

## Phones

On a phone held upright, `assets/world.js` puts the picture at the top (centred on the part of the scene that shows on a big screen) and the words right under it, larger, and shrinks the words of a slide only if they do not fit. `assets/teamgame.js` keeps the game's question card clear of the corner buttons. Lessons do not need their own phone layout for this; check with `tools/contact_sheet.py <ID> phone`.

## English and French

Every lesson is released in English and French together (see AUTOMATION.md, "French version"). Keep drawn labels as plain strings in the code so they can be translated; do not use a label's English text as a test in code (test the index instead). Leave room: French text is often 20% longer.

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

One self-contained HTML file. Load `<link rel="stylesheet" href="../../../assets/fonts.css">` and `<script src="../../../assets/deck.js"></script>`. Nothing else external: no images, libraries or CDNs. Everything is drawn in code (canvas, SVG or CSS).

**The theme and the pictures: rules (from FSgt Chanchalani, December 2026).** Compare your slides side by side with `lessons/level-3/M336.04` (the condensation lesson) and `lessons/level-4/M403.06` (the drill hall): if yours look emptier, plainer or less intentional, they are not done.

1. **The theme: a good cadet setting, or a more fun world (FSgt Chanchalani, December 2026).** If the topic has a good, obvious cadet or real-world setting, use it: aviation on the flight line, in the sky, the cockpit, the hangar or on a blueprint; weather at a weather station or on a balloon; marksmanship on the range; summer training at the CSTC; history in its war or memorial; navigation in a planning room; drill on the parade square; squadron life in the drill hall, the open house or the ceremonial review. If there is no good cadet setting, or a fun world teaches it better, use a fun themed world instead, drawn in the same inked cartoon style: a comic book page (M309.03), a detective's corkboard (M309.04), a workshop shadow board (M309.05), a doll-house school (M309.02), a climbing gym (M309.07), a TV studio (M409.01), a coral reef (M409.02), a model railway (M409.03), a race weekend (M409.04), a concert hall (M409.05), a puppet theatre (M203.03), a board game (M203.05), a big top (M203.08), a rocket launch (M403.03), a sailing voyage (M303.02), geese on a lake (M203.04). A plain classroom or whiteboard is never the theme. Art-style ideas (pencil sketch, watercolour, chalk, risograph, 8-bit) become places drawn in the inked style (a notebook on a desk, an artist's easel, an arcade machine). Check `theme` in `lessons.json` so no two lessons share a world.
2. **Every illustration follows that theme.** No props or scenes from another world, and no switching worlds part way through.
3. **The picture teaches.** Each slide has one big main drawing that shows the idea itself (the molecules in M336.04, the five steps on the drill hall floor in M403.06). If the picture could sit on any other slide, it is wrong.
4. **Everything is intentional.** Every object, label and motion means something. No empty boxes, no meaningless props, no filler shapes.
5. **Rich, layered and full, never empty or dead.** Each scene has depth (a sky or ceiling, a back wall or background, a middle ground, a detailed foreground) and real detail and texture. No big flat areas of one colour and no tiny figures lost in a big space.
6. **Big and close.** The main subject fills its half of the slide; people and objects are large enough to read from the back of a room. Keep it inside the frame and clear of the words.
7. **People only when they make sense.** Not every lesson needs people. Add them when the topic is about people doing something (leading, instructing, drill, teamwork, safety on the range). An engine, a cloud or a wing does not need a cadet standing next to it. When there are people, draw them well: use the inked cartoon cadets of `lessons/level-3/M309.03` and `lessons/level-4/M403.06` (smooth limbs, expressive faces, no wedge caps indoors or when seated), never stick figures or blocky shapes.
8. **The one house style:** the inked cartoon style above, with one light direction and shapes drawn with care rather than built from plain rectangles.
9. **Labels belong in the scene:** clean pill tags next to the thing they name, never floating in empty space.
10. **Always alive:** something moves on every slide, every click makes something happen in the picture, and the background is busy and moving (see "A busy, living background" below).
11. **Check slides and the end slide get the same care:** the questions sit in the world, never on a blank stage.
12. **The game is set in the same world** and follows the same rules.

Safety topics (air rifle, survival, first aid) get a calm, clear, serious world. Never show a person pointing a rifle at anyone.

**Make the world do the teaching.** Every slide's picture shows the idea working, animated: the crew switching sides together, the switchback climb, the knot untangling, the piston moving, the lift arrow growing. No decoration for its own sake.

**Vary everything that can be varied** from lesson to lesson: layout (text left, bottom, on a card, on a screen, in a speech bubble, on a sign), the background (map, paper, dark screen, sky, blueprint), the navigation's look (dots, a gauge, a profile, a scoreboard, a progress strip, tabs), how text arrives, how the quick check looks (dock planks, taped notes, instant replay), and the colour palette and type treatment.

**What every deck must still have** (function, not look):
- Slides are `<section class="slide" data-id="...">` in order. `deck.js` adds the class `on` to the current one; your CSS decides how it looks and moves. Inside a slide, `data-s="n"` reveals an element from step n; `data-only="n"` shows it only at step n.
- Arrow keys, click, swipe, wheel, F for fullscreen and `#s3` links work automatically through `deck.js`. Add your own visible navigation (clickable) using `Deck.go(i)`.
- Structure: title → why it matters → one section per teaching point (several slides) → a quick check after each section (3 questions, answers revealed one at a time) → summary.
- **Few words.** A small label, a heading of 2–6 words, and at most two short lines or four short bullets (aim for under 35 words per slide). Details belong in the lesson plan, not on the slide. Safety procedures are the only exception: they stay word for word.
- **Emphasise the key words:** wrap them in `<b>`, and style `.col p b, .col li b` bold, in the deck's accent colour and about 8% bigger. One to three key words per line, not whole sentences.
- Big, readable type: body at least about 3.4% of the screen height on a projector.
- Start the `<style>` block with the five-line comment: `VOICE`, `IDEA`, `PICTURE`, `COLOUR and TYPE`, `LAYOUT`.
- **Design for the big screen first:** projector, TV, laptop and tablet (landscape). A phone held upright only needs to stay usable. Nothing important is cut off or covered. Labels drawn on canvas are kept inside the screen.
- **Titles are plain and official.** The title slide heading, the page `<title>`, and the game menu heading are always the EO number and the official lesson name from `lessons.json` (for example "EO M203.03" above "Discuss Effective Communication in a Peer Setting"; page title "EO M203.03 Discuss Effective Communication in a Peer Setting"; game page title "EO M203.03 Review Game: …"). Never invent a catchy title or slogan for a lesson or game ("Centre Stage", "The Mix", "Lift-off" and the like), and don't draw one into the picture either. The theme lives in the picture, not in the title. Long names: use the `.lt` title style (smaller, no capitals).
- **Keep moving: a new view for every slide.** A "journey" means **movement**, not the outdoors. Every slide must look clearly different from the last, and the camera must move between them (fly, pan, zoom in on a detail, zoom out to the whole), with something always moving inside each view. Move around *inside* the lesson's real setting: along the hangar from part to part, across the range, from desk to whiteboard. `assets/world.js` gives a ready camera that flies between stops in a world (see `lessons/level-2/M203.06`); the world can be any place that fits, indoors or out. One fixed picture that only lights up a label per slide is not acceptable. Steps inside a slide should also change the view clearly (zoom to a new detail, new objects arrive, the situation changes).
  - Scenes draw in scene units: about 100 wide and 80 tall, centred on x = 0, ground at `W.GY` (28). Keep everything between y = -40 and the ground (labels higher than about -40 reach the top edge), and keep the left edge of buildings and walls at x = -36 or further right so nothing runs under the words.
  - Read `W.E` (seconds on the slide), `W.ST` (current step) and `W.SE` (seconds since the step) to animate. Helpers: `dot`, `ell`, `poly`, `line`, `box`, `frame`, `pill` (a readable label), `txt`, `person` (a cadet), `lg`, `rg`, `al` (alpha).
  - `W.init({moods, scenes, deco, traveller})`: moods set sky, hills and ground colours (and `dk:1` for dark skies, which switches the words to light colours); `deco` draws the small things between stops; `traveller` draws the guide that flies across during a camera move.
- **Make it alive.** The picture should always be moving and should react to every click: the camera flying between stops, a simulation (as the wave pond in M203.02), things that ignite, grow, travel or burst when a step is revealed, plus gentle ambient motion between clicks. A still picture with a small change per slide is not enough.
- Animations loop smoothly and respect `prefers-reduced-motion` (`Deck.reduced`).

**Credit:** the shared scripts (deck.js, teamgame.js) draw the "Powered by FSgt Chanchalani" corner credit and the fullscreen and download buttons themselves. Do not add a `.credit` div or your own corner credit. Do show "Powered by FSgt Chanchalani" on the title slide and on the game menu. Keep the top-right corner (about 70 × 40 px) clear of important content: the buttons sit there.

## 5. Review game (`game.html`)

**The players take part, they don't just watch a score.** Every answer is an action inside the game's world, and the world reacts to it on the spot: your answer is the line your character says, the knob you turn, the move your piece makes, the stone you throw, the command you give. Phrase questions as moments in a scene ("The new cadet looks lost. What do you say?") whenever the content allows, show the consequence of the choice in the picture (the scene plays out, the crowd reacts, the plant wilts), and give each team its own visible place in the world that changes because of what they did. Use custom challenges (real-time tasks, things to set, order or aim) wherever they fit the lesson.

One self-contained HTML file with the fonts and `<script src="../../../assets/teamgame.js"></script>`. **The game lives in the same world as its lesson** and uses the lesson's look: the river lesson's game is a canoe race on that river; the trail journal's game is a climb up the journal's mountain; the stadium lesson's game is a relay on the stadium track. Invent a race, climb, build, delivery or journey that fits the topic. Right answers move the team forward in that world; wrong answers set them back in a way that fits (the current pushes the canoe back, the climber slips, the baton drops). Answer buttons are styled as part of the world (paddles, trail signs, scoreboard tiles…).

**Game interface look:** square and sharp, like the website. No rounded corners, no pill or circle buttons, no tilted cards, no heavy shadows or bevels. Flat, minimal panels and buttons, but keep the lesson's colours: colourful is good, decorated is not.

`teamgame.js` runs the rules; you provide the markup and the look. Required markup (any style): `#menu` (a form with radios `name="pl"` values 1 and 2, `name="tm"` values 20 and 0, and submit button `#start`), `#play` (hidden) containing `#qb` (with an `h2`, a `p.who`, `#tm` with a `b` inside, and button `#pass`), `#opts`, `#task` and optionally `#scores`; `#fb` (hidden; `h2`, `p`, button); `#end` (hidden; `h1`, `p#sum`, `.res`, `#mw` with `ul#miss`, buttons `#again` and `#prac`). Then call `TeamGame.init({sections, right, wrong, taskPts, unit, scoreName, teamNames, on:{answer(ok, team, gain, item, gave), show(item, team), pass(from, to), end(teams)}})` and draw the world from `TeamGame.teams[i].score`. When `gave` is true (the answer was only shown), do not play the wrong-answer animation.

The rules it gives you, which every game must keep: Solo or Two teams; 20 seconds or no limit; 3 choices (first in the bank is correct; shuffled in play); an explanation after every answer; **pass and steal** (the team on turn can pass; the other team answers the same question, right = full points, wrong = no loss; the stealing team cannot pass back but can show the answer; in solo the button is "Show answer"); one ordering task per section; results with correct by section, a review list and "Practise missed questions"; keys 1–3 and P.

Question bank: at least 12 questions, covering every teaching point, all from the guide; never the same fact twice in one game (use the topic key).

## 6. Quality check before publishing

Run `python3 tools/check.py <ID>`. It opens the slides and game in a headless browser at desktop and phone sizes, steps through every slide, starts both game modes, tests pass and steal, checks the plan's minutes, and fails on any console error. Fix everything it reports. Then look at the screenshots it saves in `/tmp/check/<ID>/` and fix anything that overlaps, is cut off, or is hard to read.

**No visual interference.** Graphics must never overlap in a way that looks sloppy or makes anything unclear: no drawing running under the text column or a text card, no label on top of another label or a line, no leader line crossing a label, no tag spilling into the next row, no label cut off at the screen edge, no colour on colour that is hard to read (for example red text on brown). Place labels where there is room (above, outside, or clamped inside the picture), shrink or move the drawing to clear the text, and fade out or remove things that are finished (dropped boosters, earlier callouts). Check every slide at every step, not only the last step.

Review tools (all write to `/tmp`):
- `python3 tools/contact_sheet.py <ID>` and `python3 tools/contact_sheet.py <ID> phone`: every slide on one sheet.
- `python3 tools/shots.py level-x/<ID> s4-2,s9`: close-ups of chosen slides and steps.
- `python3 tools/gameshot.py level-x/<ID> 300 800`: the game menu and a round after one pick, desktop and phone.
- `python3 tools/motion.py <ID>`: how much each slide moves on its own (near 0 means static: add life).
- `python3 tools/wordcount.py 40`: slides with too many words.

## Game variety

Every game mixes round types, not only three-choice questions. Use TeamGame's `rounds` on a section:
- `match`: 4 or 5 pairs to match up (terms to meanings, commands to actions, ranks to badges, rules to measurements).
- `rapid`: 6 to 8 true/false statements in 25 seconds.
- `custom`: a real-time challenge where the lesson is a skill, set in the lesson's world (examples: M106.02 make the rifle safe, M106.03 load in order, hold the pump, aim and fire, M108.01 react to words of command). `mount(box, done)` builds it inside #task with the game's own .piece, .opt and .check classes; call `done(ok, fraction, message)`.
All content still comes only from the guide. Show-answer and pass must still work for every round.


## Adapting to what the instructor has

Every lesson must still be teachable when something is missing. The lesson page shows a "What do you have for this lesson?" checklist built from `plan.json` materials, and the plan, the presentation and the download change to match.

- **Every material** in `plan.json` has an `id` (short, lower case) and an `alt`: one plain sentence saying what to do without it. Common ids: `screen`, `board`, `markers`, `paper`, `timer`; printables use a slug of their name.
- **Every part that depends on something** has `needs` (a list of material ids), `alt` (`{"do": [...]}` with the same minutes, written so the part still works) and `note` (one short line shown on its slides). Add `"skip": true` only if the part's slides make no sense without it.
- **Slides change too.** `assets/adapt.js` (load it before `deck.js`) puts the note on the part's slides. Where a slide is about the missing thing, write both versions in the slide: `data-needs="id"` on the normal text, `data-alt="id"` on the replacement; scenes can read `window.ACL_MISSING` to draw the other version (see the poster slide in M203.07).
- Safety steps never change. If the equipment for a safety-critical activity is missing, the alternative is to postpone that activity, not to do it differently.

## The last slide

Every deck ends on `data-id="end"` with the shared finale (`assets/finale.js`, loaded at the end of the page). The end section holds only:
`<div class="fin" data-pal="#deep,#mid,#accent" data-fx="leaves" data-qs="sign"><ul class="fin-sum"><li>…</li><li>…</li><li>…</li></ul><p class="fin-close">…</p><p class="fin-note">(optional instructor note)</p></div>`.
The lesson's own end scene keeps drawing behind it, so make that scene a strong final picture of the lesson's world. Pick `data-fx` (confetti, leaves, snow, rain, bubbles, balloons, lanterns, sparks, stars, planes, feathers, notes, qmarks) and `data-qs` (bubble, sign, cloud, screen, banner, note) to fit the theme. Three summary points, one closing line; no separate closing slide.

The final slide also shows a QR code to the lesson's take-home page (drawn by `assets/finale.js` with `assets/qr.js`), so cadets can do the flashcards and quiz at home on their phones. The review game is for the instructor's big screen and stays on the lesson page. Keep the bottom right of the end scene clear for it. Every slides.html loads, in this order before `</body>`: `assets/present.js`, `assets/qr.js`, `assets/finale.js` (`tools/world/build.py` adds them).

## Presenter view

`presenter.html?id=<ID>` (button on the lesson page) shows the current slide, the next slide, the plan notes for that part (Do, Teach, Say, adapted when materials are missing), a lesson timer and whether you are ahead or behind. The pace is worked out slide by slide: each part's minutes are shared by its slides (a slide with more clicks gets more time), and a part with no slides (the review game, an activity) adds its minutes to the slide before it. The timer and the pace turn green when you are on time, blue when you are more than a minute ahead (too fast) and red when you are more than a minute behind. Every slide also gets a "Do now" box: the part's `do` list on its first slide, any `do` line that names the slide ("on slide 7"), check-question lines on the slides with `.q` questions, lines that say "each slide" on every slide of the part, and "hand out" for printables in the part's `needs`. Slides with nothing from the plan get a prompt from the slide itself (ask the questions, click in each point). To give a slide its own cue, add `"cues": {"11": "Hand out the scenario."}` to that part in plan.json (a string or a list per slide number). "Open the slides window" opens the slides for the projector; `assets/present.js` keeps both in step. The notes come from each part's `slides` in plan.json, so keep those slide numbers right.

## Learn it first (for the instructor)

Every plan.json has a `learn` block, shown on the lesson page above the plan and in the printable plan:
- `brief`: 2 to 4 plain sentences on what the instructor must understand, from the official guide only. Flag known errors in the guide.
- `links`: 3 to 6 outside sources, each `{t, by, u, k, why}` (`k` is Read, Watch, Manual, Policy or Reference). Prefer official Canadian sources (canada.ca, National Defence, Transport Canada, Environment Canada), then trusted educators (NOAA, TED, PBS, universities). Open every URL before adding it; never guess a URL. Never link QSPs.
- `videos`: 1 to 3 YouTube search phrases (the page turns them into search links, since single videos can't be checked here).

## Few words on the slides, and big

The instructor says most of it. A slide shows the heading and only the key words: usually one to three short lines (`p.big`) or one short line per step (`li.big`), each a few words, shown big. Check questions are short, with a big answer reveal. Everything the instructor needs to say goes in `<aside class="say" hidden>` at the end of each section, one `<p>` per point: presenter view shows it under "On this slide", and the printable slide notes use it. Safety steps stay word for word in the `say` aside and the plan; the slide shows a short keyword per step. `assets/adapt.js` hides the asides and sizes `p.big` and `li.big`.


## Fill the picture: almost no blank space

The picture beside the words must fill its space. Draw the main objects big: together they should cover most of the area to the right of the words, from near the top edge to near the bottom, with only a small margin. Big empty patches of background (an empty sky, a bare board, half a screen of floor) are a fault, just like overlaps. If a scene looks small on the contact sheet, scale it up (draw the scene inside a `translate`/`scale` around its centre) or add objects that belong in the world, then check that nothing is cut off at the edges. In games, each team's place should also fill its own frame.

## A busy, living background: never a flat colour

The background is part of the world, not a plain colour behind it. A flat wall, a blank sheet of paper or a single gradient is a fault, even if the main picture is big. Every deck and game needs a background with a lot going on, all of it moving:

- **Depth:** at least three layers (far, middle, near) that drift or parallax at different speeds, such as distant hills, clouds, a skyline, shelves, crowds or machinery.
- **Life:** many small things that move on their own all the time: birds, drifting particles, steam, flickering lights, passing vehicles, people at work, leaves, sparks, waves.
- **Texture:** the surface has detail (wood grain, brick, paper fibres, panels, rivets, tiles), not a solid fill.
- **The words stay readable:** keep the busy layers a little softer (lower contrast) behind the words column, and the strongest detail around the picture.

Check it: on the contact sheet no slide should be mostly one flat colour, and two screenshots a second apart should differ across much of the frame.

## Take-home flashcards and quiz (`takehome.html`)

Every lesson has a take-home page for cadets, in English and French (`takehome.html`, `takehome.fr.html`), reached from the QR code on the last slide and from the lesson page. It has 12 to 16 flashcards (tap to flip; "Again" puts a card back in the pile, "Got it" marks it learned) and an 8-question quiz picked at random from the lesson's questions each try, with the explanation after every answer. When every card is learned and the quiz is done, the page shows a "Done" record with the cadet's name, the lesson, the date and time, and the best quiz score, for the instructor to check next class.

- **From the lesson, not the game:** the cards and questions are written in `takehome.json` from the guide and the plan, in English and French (`tools/takehome/README.md`), so cadets never need the game. `python3 tools/takehome/build.py <ID>` checks it and makes both pages; never edit the pages by hand.
- **On the device only:** progress and results are kept in the browser's local storage on that device (`acl-th-<ID>`, and the name in `acl-th-name`). Nothing is sent anywhere and there is no account. Clearing the browser's data, or Safari not opening the site for a week, can erase it, so the page suggests a screenshot of the record.
- **Offline:** once the page has opened with internet, `sw.js` (scope `lessons/`) and the browser cache keep it, in both languages, so it opens again with no connection. The "Download the file" button saves one self-contained HTML file for a computer.
- **Look:** the website's own look, the same on every lesson (`assets/takehome.css`, matching `assets/site.css`): the site header, white page, black Helvetica type, hairline rules, square corners and black buttons; green and red only for right and wrong answers. Not the lesson's deck colours. Phone first.

## Orbit, the pixel helper (January 2027)

Orbit, the white pixel satellite, is on every page. `assets/lang.js` loads `assets/orbit.js`, so every page that loads `lang.js` (every lesson's slides, game and take-home, and the site pages) gets him with nothing to add. Don't copy him into a lesson or draw him in a scene. He reads each page (slide changes, game answers, take-home cards) without changing its code, keeps clear of text and buttons, hides when printing, and respects reduced motion. Art rules: every frame is drawn on his own grid in `pose()`; his face never changes shape (eyes and mouth only shift 1 pixel; eyes close only to blink or doze); head 6 x 5; panels 5 x 5, rigid and flat; the dish is always the same disc; flame orange to yellow. `?orbit=off` turns him off for one page load. A soft light-blue halo sits behind him on its own element (`#orbit-halo`, never a filter on his sprite, so he stays pixel-sharp while he moves, is dragged or thrown), and a quick tap or poke (under 250 ms and 8 px, never a hold or drag) sends a small clear-glass ripple out around him that bends what is beneath it in Chromium browsers and is a faint frosted ring elsewhere; off with reduced motion. A double tap or double click on him (two quick taps within 450 ms) opens a tip bubble, "On this page", that says in one or two plain sentences what to do on the page you are on, in English or French (`TIPS` in `orbit.js`, one entry per page kind: home, list, lesson, slides, presenter, game, takehome, reviews, 404, other). The first tap is the usual poke and ripple; the second makes no ripple or poke; three or more quick taps stay a tickle. Keyboard: Enter twice or `?` on his focus button. A tap anywhere else, Escape or about 10 seconds closes it. Keep the tips in Orbit's friendly voice and never call him an AI or an assistant. When a page's buttons or wording change, update its tip. All of Orbit's text boxes (his speech bubble `#orbit-b` and the tip `#orbit-t`) are black with white text (FSgt Chanchalani, January 2027).


## Site pages: the glass finish (January 2027)

FSgt Chanchalani approved this look for the site pages (`index.html`, `lessons.html`, `lesson.html`, `reviews.html`, `404.html`). It lives in the "glass finish" section at the end of `assets/site.css` and in `assets/glass.js`. Keep it as it is:
- **Same site underneath:** the layout, wording, hierarchy, Enter button, ticker, black and white lesson rows (ready rows solid black with white text) and square corners are unchanged. No rounded corners, pills, new sections or copy changes.
- **Background:** a faint 48 px square grid with a soft, subtle blue glow (top right) and a grey glow (bottom left) behind every page.
- **Header:** part of the background, with no bar, line or shadow. It stays at the top when you scroll, and only then does a very light frost fade in behind it.
- **Glass:** the glass surfaces are the header's frost (after scrolling) and the lesson filter bar. In Chromium browsers every glass surface bends what is behind it along the edges that meet the page (bottom, and sides when inset), with the same water look as Orbit's tap ripple (FSgt Chanchalani, January 2027), only in a thin band, with a calm frosted middle; other browsers get a plain frost. Never bend an edge pinned to the top or side of the screen. Any new glass on the site gets the same edge (`assets/glass.js`).
- **Full screen:** a square icon button in the header (expand, collapse in full screen), labelled "Full screen" / "Exit full screen"; on phones it sits on the right.
- **Cache:** when `site.css`, `glass.js`, `fs.js` or `lang.js` change, bump the `?v=` on their links in the site pages; bump `orbit.js?v=` in `lang.js` when Orbit changes.
