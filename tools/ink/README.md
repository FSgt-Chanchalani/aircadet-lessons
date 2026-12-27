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

## Topic worlds (December 2026)

Every lesson gets its own world: a good cadet setting when there is one, otherwise a fun themed world (see STYLE.md). The plain classroom (`hclass.js`) is no longer used as a theme. The fun worlds built in December 2026 (comic page, corkboard, shadow board, doll-house school, climbing gym, winter carnival, planner's table, TV studio, reef, railway, race weekend, concert hall, puppet theatre, control tower, rocket, sailing, board game, big top, building site, mountain, stars, mirror lake, greenhouse, geese, paper planes) are in `wl/sw<num>.js` with their game bays `wl/bay_*.js`. The world libraries in `tools/ink/wl/` cover most topics:

- `hcstc.js` summer training centre, outdoors, flags, tents, bus, signposts; `hairshow.js` adds real aircraft (`acft.js`).
- `haero.js` aerodynamics (forces, airfoils, control surfaces); `hbp.js` blueprints; `hfi.js` flight instruments and cockpit.
- `h33602.js` sky and clouds, `hwsta.js` weather station, `hfront.js` fronts.
- `hww.js` the world wars, memorials; `hnav.js` charts and the planning room; `huni.js` uniform and the drill hall; `hfield.js` river, trail, mountain, field; `hbooth.js` open house stations and subject icons (`icon(k)`).
- `gen_world.py` builds a deck from a special file (`S`, `FIT`, `MOOD`); `bworld.sh` builds it into the lesson; `mkcls.sh` builds the game from a bay file and a `gopt` JSON. The per-lesson special files (`sw<num>.js`), bays (`bay_*.js`) and options (`gopt<num>.json`) are kept here as examples.
- Camera: FIT is `[scale, cx, cy]`. At 16:9 the picture area to the right of the words is about screen units −30 to 50 across and −34 to 50 down, so `[min(80/(b-a),2.2), (a+b)/2+2/s, 10+42/s]` frames world x from a to b (see `fitAB` in `sw10701.js`).
