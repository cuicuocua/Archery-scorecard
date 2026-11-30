# preset-scoring-sweep.test.js

## preset-scoring-sweep.test.js
- A sweep, not a unit test. The 80cm scoring bug (v1.28) survived a suite with 280 passing tests because every test of scoreFromRadiusUnits fed it a hand-written ring class, and every test of ROUND_TYPES checked the data. Nobody ever bound the two: no test asked "what does THIS preset actually score". These do, for every preset, so a round whose face and whose scoring disagree cannot ship again.

## preset scoring test
- The bug that started this: a face silently unable to produce scores that its rings plainly show.

## indoor triple lowest ring test
- FITARCO Libro 2 art. 7.2.2.1, on the indoor triples: "la bassa zona di punteggio è pertanto il sei (Azzurro)". On a face whose lowest printed ring is 6, a 5 is not a bad arrow — it is an arrow that cannot exist, and a keypad that accepts one records a score no judge could award.

## preset distinguishability test
- Multi-stage rounds legitimately repeat a shape; only whole single-stage presets must be distinguishable from one another.
