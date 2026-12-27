# The inked cartoon toolkit

Every lesson is drawn in one house style (STYLE.md, "One art style for every lesson"). These files build decks and games in that style.

## Set up in a new session

```
mkdir -p /tmp/wl /tmp/gk && cp tools/ink/wl/* /tmp/wl/ && cp tools/ink/gk/* /tmp/gk/
```

The scripts expect to run from the repository root and read their files from `/tmp/wl` and `/tmp/gk`.

## Keep the old version first

Before you change a lesson, run `python3 tools/ink/archive.py <ID>`. Old versions live in `archive/` and are listed at `archive/index.html`.

## Drawing

- `kit_ink.js`, `kit_helpers.js`: the ink drawing helpers (`cad()` inked cadets, `O`, `L`, `P`, `BX`, `RR`, `txt`, `pill`, `bubble`).
- Settings: `hclass.js` (squadron classroom), `hlife.js` (drill hall), `hrange.js` (air rifle range), `h23201.js` (museum engine hall), `h23202.js` (hangar), `h43203.js` (cockpit), `h33101.js` (wind tunnel), `h33602.js` (sky and clouds), `h23101.js` (gliding site), `h43601.js` (winds, prairie to Rockies).
- Scene coordinates: the wrapper does translate(12,8), scale(kk), translate(-cx,-cy); the floor is near y 40.6; the text wash covers the left of the screen. Every MOOD used must exist in the moods list.

## Decks

- Hand-built decks: `python3 /tmp/wl/conv.py <dir>` turns their sections into world sections (label, h2, list with data-s steps, quick checks and end kept).
- Board-driven scenes for every slide: `python3 /tmp/wl/gen_cls.py <num> <level>/<ID> special.js out.js`. Special scenes override by slide id. `const LIFE={mood:'day'}` in the special file switches to the drill hall.
- Build: `bash /tmp/wl/bcls.sh <num> <level>/<ID> "header"` (classroom) or `blife.sh` (drill hall); other settings use `asm.py` with their own `b<num>.sh` as an example.
- Errors: `python3 /tmp/wl/errs.py <level>/<ID>`. Look: `tools/contact_sheet.py <ID>`, `tools/shots.py <level>/<ID> s3-1,...`.
- The five-line VOICE comment comes from `/tmp/wl/v<num>.txt`.

## Games

- `python3 /tmp/gk/mkgame.py out spec.json data.js draw.js` over `base.html`; draw templates `g*h.js` with specs `s*h.json`.
- Classroom or drill hall games from an existing game's questions: `bash /tmp/wl/mkcls.sh <num> <level>/<ID> /tmp/wl/gopt<num>.json` (options: id, title, ck[8], board, doneMsg, search, voice, menu, start, again, life, subs, resubs, helpers, dropconst). Grep the old questions for old-theme words and reword them with subs.

Then `python3 tools/check.py <ID>` until it says PASS.
