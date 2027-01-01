# Take-home flashcards and quiz: how to write `takehome.json`

Every lesson has a take-home page (`takehome.html`, `takehome.fr.html`) that cadets open from the QR code on the
last slide and do at home: flashcards, then a short quiz. It is **separate from the review game**: cadets never
need to have played the game, so nothing on it may come from the game.

You write one file per lesson, `lessons/<level>/<ID>/takehome.json`, then run
`python3 tools/takehome/build.py <ID>` (it needs Node), which checks the file and writes both pages. It must say PASS.
The example to copy is `lessons/level-3/M336.03/takehome.json`.

## Where the content comes from

- **Only the lesson itself:** the official guide text `source/<level>/<ID>.txt` first, then the lesson's
  `plan.json` (teaching points, check questions). For French, use `plan.fr.json`, `slides.fr.html` and
  `tools/fr/tr/<ID>.tsv` so the terms match the French lesson.
- **Never the review game** (`game.html`): no game characters, teams, story, scene or world ("the keeper",
  "your canoe", "Riley"), no "in the game", and no questions copied from it. Also leave out the lesson's theme
  setting (the lighthouse, the drill hall): plain facts only, so a card makes sense to a cadet on its own.
- Cover every teaching point. Use the guide's confirmation questions (each teaching point and the end of lesson)
  as cards, with the anticipated answer in simple words.
- Safety steps (air rifle, first aid, field, survival) are copied word for word from the guide.
- Never QSP text. A lesson with no guide (for example M409.05) uses its `plan.json` only.
- Super simple language, as on the slides. Canadian spelling.

## The file

```json
{
 "id": "M336.03",
 "en": {
  "sections": ["The Polar Front theory", "Air masses"],
  "cards": [
   {"s": 0, "f": "What is a hectopascal?", "b": "1 000 dynes of force on a 1 cm² area.", "n": "Meteorologists measure air pressure in hPa."},
   {"s": 1, "f": "The five kinds of air mass", "l": ["Continental: formed over land, dry", "Maritime: formed over water, moist"]}
  ],
  "quiz": [
   {"s": 0, "q": "How far apart are the isobars on a weather map?", "a": ["4 hPa", "10 hPa", "1 hPa"], "why": "Each isobar ring is 4 hPa from the next."}
  ],
  "tf": [
   {"s": 1, "q": "Continental air masses are moist", "t": false}
  ]
 },
 "fr": { "same shape, the same items in the same order, translated": "" }
}
```

- `sections`: one short name per teaching point, in order (the plan's part names are good). `s` in every item is
  the index of its section (0 = first).
- `cards`: **12 to 16**. `f` is the front: a short question or a term (max 110 characters). `b` is the answer
  (max 240), short and direct. `n` is an optional extra line (max 200). For steps or a list to learn in order, use
  `l` (2 to 10 items, each max 90; never drop an item from a list the guide gives) instead of `b`.
- `quiz`: **10 to 14** multiple-choice questions. `a` has exactly 3 choices, **the right one first** (the page
  shuffles them). The two wrong choices are believable but clearly wrong by the guide, about the same length as
  the right one, never "all of the above" or jokes. `why` is one sentence from the guide that explains the answer.
  Ask about the same facts as the cards in different words, so the quiz checks what the cards teach.
- `tf`: 0 to 6 true or false statements (`t` is true or false). Optional.
- `fr`: required. Same number of sections, cards, quiz and tf items, in the same order, with the same `s`, the same
  `t` and the same card kind (`b` or `l`). A faithful translation with the official Canadian Cadet terms
  (OCOM, OREN, PE, CR, NQP, officier d'instruction), Canadian French typography (comma decimals, a space before
  the colon, « », pi for feet) and the typographic apostrophe ’.

The quiz page picks 8 questions at random each try (at most 2 true or false), so write at least 10.
