# Site reviews

`worker.js` is the Cloudflare Worker `aircadet-reviews` (https://aircadet-reviews.lakshchan32.workers.dev) behind reviews.html. It stores reviews in the D1 database `aircadet-reviews`; new ones wait until they are approved on /admin. The approval page asks for a password, kept as the Worker secret ADMIN_KEY; it and is never kept in this repository.

## Site stats

The same Worker counts how the site is used, anonymously, and shows the numbers on **https://aircadet-reviews.lakshchan32.workers.dev/stats** (same password as /admin).
- `assets/stats.js` counts page opens, time on screen, downloads, outside links, site buttons, searches, filters, language switches, Orbit taps, printing, full screen, page errors, how far people get through the slides, and review games started and finished (with accuracy). `assets/lang.js` loads it, so every page and every new lesson gets it with nothing to add.
- It sends the counts to `/e` on this Worker, which keeps them in the D1 database `aircadet-stats` (binding `STATS`, tables in `stats.sql`). No cookies, IDs or IP addresses; Cloudflare adds only the country (and province or state). Bots and automated browsers are skipped, and at most 40,000 events a day are kept, so the free plan is never used up. Rows older than 400 days are removed.
- Not counted: take-home pages (they tell cadets nothing is sent), presenter view's frames, files saved for offline use. Add `?nostats=1` to any address to stop counting on that device (`?nostats=0` to undo); `?statstest=1` sends a page's counts marked as a test.
- `/stats` shows `stats.html` as published on the site; `stats.html#demo` shows the layout with made-up numbers.
- `privacy.html` says what is counted. `assets/lang.js` adds a Privacy link to the footer of every site page. Keep it true if the counting changes.
