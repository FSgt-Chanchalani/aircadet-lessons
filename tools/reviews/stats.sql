-- Tables of the D1 database "aircadet-stats" (binding STATS of the Worker aircadet-reviews). One row per counted event.
-- No IP address, cookie or ID is stored: only what happened, on which page or lesson, and coarse context.
CREATE TABLE IF NOT EXISTS ev (
  t INTEGER,          -- when (unix seconds)
  day TEXT,           -- UTC date, YYYY-MM-DD
  ev TEXT,            -- view, time, download, outbound, go, language, orbit, search, filter, click, print, fullscreen, error, slides, game
  page TEXT,          -- home, lessons, lesson, presenter, reviews, slides, game, 404, ...
  lesson TEXT,        -- EO number, e.g. M403.06, or ''
  detail TEXT,        -- what exactly (file, link site, search words, 25%, started: solo, ...)
  val INTEGER,        -- a number when there is one (seconds on screen, load ms, game accuracy %, slide count, timer)
  lang TEXT, hr INTEGER, wd INTEGER,   -- page language; the visitor's local hour and weekday
  entry INTEGER,      -- 1 = first page opened in that browser tab (a visit)
  dev TEXT, br TEXT, os TEXT,          -- phone / tablet / computer / big screen; browser; system
  ref TEXT,           -- where the visit came from (instagram, google, direct, a site's name)
  country TEXT, region TEXT,           -- from Cloudflare; region only for Canada and the US
  test INTEGER DEFAULT 0               -- 1 = sent with ?statstest=1
);
CREATE INDEX IF NOT EXISTS ev_day ON ev (test, day, ev);
CREATE TABLE IF NOT EXISTS daily (day TEXT PRIMARY KEY, n INTEGER);
