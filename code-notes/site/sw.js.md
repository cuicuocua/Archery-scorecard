# sw.js

## sw.js
- The whole app is one self-contained index.html (see site/build.js) — no separate JS/CSS files, so there's exactly one thing worth caching: the document itself. Strategy is network-first with a cache fallback: an online scorer always gets whatever was just deployed (this app updates often — a stale cached copy silently winning would be worse than no offline support at all), and an offline one gets the last copy that did load instead of a blank "no internet" page.
- Deliberately never touches cross-origin requests (Supabase's REST/Auth API) — those need to succeed or fail on their own so the app's existing localStorage outbox (see ArcheryScorecard.jsx) is the thing handling offline writes, not this service worker.

## sw.js CACHE_NAME
- CACHE_NAME gets a fresh value baked in by build.js on every deploy, so `activate` always purges the previous version's cached shell rather than serving it forever.
