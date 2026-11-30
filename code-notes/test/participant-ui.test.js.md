# participant-ui.test.js

## participant-ui.test.js
- The participant scoring flow, rendered — the path a competitor uses from their own phone on the public share link, and the one that produced two silent failures in a single day: * a submit that reported "inviato" after an RPC that never landed, and * a mismatch re-entry that wiped every set as soon as it was confirmed, so the archer could never finish the score they were being asked for. Both were invisible to the pure-logic suite. Everything below drives the real components through SharedTournamentScreen with only the network faked.

## disputed()
- Reconciliation discards both submissions and leaves a marker; the page has to explain that rather than show a bare form or claim it was sent.

## confirmed set banner test
- The regression: confirming a set calls setLiveMatch, which re-renders while the banner is still up. That used to throw the set away, so the match snapped back to "Set 1 di 5" and could never be finished.
