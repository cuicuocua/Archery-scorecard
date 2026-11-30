# keypad-ui.test.js

## keypad-ui.test.js
- The keypad is a component, and the bug it had was invisible to the pure-logic suite: it rendered every key from 10 down to 1 whatever face the round was shot on, so an archer on a 40cm triple could tap a 3 that the paper cannot award. Tapping the face had always refused those.

## keypad 80cm face test
- The v1.28 fix, seen from the other end: the standard 80cm face has to offer the low rings, because it prints them.

## keypad fallback test
- Tournament match scoring stores no ring class, so it must keep the full keypad rather than silently losing keys.
