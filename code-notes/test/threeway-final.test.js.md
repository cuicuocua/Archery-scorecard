# threeway-final.test.js

## 3-way runoff cumSp test
- Regression test: earlier this replayed raw arrows through the 2-way engine for the two non-gold sides, which could produce a completely different number than what they'd actually earned in the 3-way phase — e.g. two sides that were never simultaneously tied for the lead against each other would recompute as 0-0 even if their raw arrow totals would have given one of them a "win" head-to-head.

## runoff cumSpA
- B and C both had cumSp of 1 in the 3-way phase — the runoff must start there, not at some recomputed head-to-head number.
