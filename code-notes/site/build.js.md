# build.js

## REALTIME_ALIAS
- @supabase/realtime-js is aliased away: supabase-js builds a RealtimeClient whether or not anyone wants one, and this app never does (see site/realtime-stub.js for why it never will). That is 55 KB of websocket client and its phoenix dependency, in every bundle, for every user.

## iconSvg
- SVG-only, no rasterized PNGs — installability and the icon itself work fine on Android/desktop this way, but iOS Safari's home-screen icon specifically ignores SVG web manifest icons, so an iPhone/iPad "Add to Home Screen" will fall back to a plain screenshot-based icon rather than this glyph. A real PNG would need a rasterizer dependency this project doesn't otherwise need.

## page installable
- `installable` gates the PWA machinery: only the organizer's app is meant to be added to a home screen. Handing a spectator a manifest would offer them an install of a page that shows one tournament.

## swSource cache version
- Cache name gets a fresh version stamp on every build, so the service worker's `activate` handler always purges the previous deploy's cached shell instead of an old copy lingering forever (see site/sw.js).
