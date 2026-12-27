# Python Quest Lab

Code Quest Lab · Volume 2, by Arun Kumar Gharami, dedicated to Aronnay Gharami.

First release: 20 mission overviews, 100 output-checked coding activities, 30 open-ended project starters and a Python playground. The 250-page workbook is planned, not finalized. Public activity URLs are stable; print pages and QR assets remain provisional.

## Run locally
Node 22+ and Python 3 are recommended.
```sh
npm install
npm test
npm run build
npm run dev
```
The simple local server serves the homepage and assets; use Vercel dev or an equivalent SPA fallback server for deep links locally. Vercel rewrites handle all mission/project routes in deployment.

## Architecture
Static ES modules and CSS (no frontend framework needed for this foundation). The build copies the pinned Pyodide runtime into the static output; browser code runs in a fresh Web Worker per execution. The worker is cancellable, has a 5-second execution limit and output cap; CSP restricts network to same-origin assets. This is not a general-purpose hostile-code sandbox. The site contains no secret-bearing API or user accounts. No analytics; activity completion IDs only are stored in localStorage. Standard hosting logs may exist. Never enter real personal information.

## Scope and validation
The test suite checks curriculum counts and runs starter programs using CPython. Browser/WASM execution, accessibility, mobile review and printed QR scanning require separate verification. Output matching is formative, not a proof of correctness. Advanced visualizers, instructor materials, book manuscript, finished artwork and print files remain later stages. No private book answer key is included.

Public practice URLs: /missions/01/activities/01 through /missions/20/activities/05. Projects: /projects/01 through /projects/30.
