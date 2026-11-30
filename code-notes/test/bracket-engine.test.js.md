# bracket-engine.test.js

## bracket-engine.test.js
- That loop is the only thing that surfaces a deadlock, which is how a bracket bug actually presents: not an exception, just a tournament that can never finish.

## field of 3 bye test
- A field of 3 leaves an empty bracket slot, which is a bye — and a bye is never *played*. Both custom final formats used to seed their final stage when a match completed, so the bye never seeded its side and the tournament ran out of playable matches with nobody on the podium.

## re-confirm unchanged result test
- The reason invalidation is gated on the winner actually changing: a scorer re-confirming what they already entered must not wipe the draw.

## 3-way final runoff test
- recordUnit rebuilds cumSp from the units array, so the carry-over has to survive the first end recorded.
