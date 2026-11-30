# dom.cjs

## dom.cjs
- Everything else in test/ drives pure functions, which is why three real bugs shipped from the component layer in a single day: a submit that reported success after a failed RPC, a re-entry screen that wiped every set the archer confirmed, and a sign-in that blamed the password for a dead network. None were reachable without rendering.
- The DOM has to exist before react-dom is required — it decides at import time whether it is in a browser — so this module installs jsdom's globals at require time and only then hands back loadScorecardModule. Require THIS, not ./load.cjs, from any test that renders.

## JSDOM pretendToBeVisual
- No pretendToBeVisual: it starts a repeating requestAnimationFrame timer that keeps the process alive, so `node --test` would hang after the last assertion. React 18's scheduler doesn't need rAF; the shim below is enough for anything that asks for it.

## IS_REACT_ACT_ENVIRONMENT
- React 18 refuses to batch updates from act() without this.

## act
- React 18.3 exports act() directly; react-dom/test-utils warns on every use.

## dom.cjs fill
- React tracks input values on the node, so the native setter has to be used or the change event carries the old value.

## dom.cjs window.close
- Closing the window releases what it can. Two handles survive it and keep the process alive after the last assertion: a Timeout that jsdom holds from construction (present before React or the app is even loaded) and React's scheduler MessageChannel. Neither belongs to this codebase and neither can be reached from here, which is why `npm test` runs with --test-force-exit. Without it the suite passes and then hangs forever — in CI that is a stuck job, not a failure.
