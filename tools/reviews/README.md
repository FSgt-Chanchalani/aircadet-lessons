# Site reviews

`worker.js` is the Cloudflare Worker `aircadet-reviews` (https://aircadet-reviews.lakshchan32.workers.dev) behind reviews.html. It stores reviews in the D1 database `aircadet-reviews`; new ones wait until they are approved on /admin. The approval page asks for a password, kept as the Worker secret ADMIN_KEY; it and is never kept in this repository.
