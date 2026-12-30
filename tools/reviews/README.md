# Site reviews

`worker.js` is the Cloudflare Worker `aircadet-reviews` (https://aircadet-reviews.lakshchan32.workers.dev) behind reviews.html. It stores reviews in the D1 database `aircadet-reviews`; new ones wait until they are approved on /admin. The admin key is a Worker secret (ADMIN_KEY) and is never kept in this repository.
