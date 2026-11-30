# analysis.test.js

## analysis.test.js fixtures
- x/y are normalized to the radius of the face the arrow was shot at, which for a multi-spot round is the SPOT's radius, not the sheet's. Two helpers so a fixture can't silently halve every distance in a test: `at` for a 40cm single face (20cm radius), `atSpot` for a spot of a 40cm triple (10cm radius).

## quartile band test
- The old min-max band could only widen as sessions accumulated, so a well-shot round shape looked MORE erratic the more it was practised.

## sigma residual test
- Sigma is dragged down by a rising mean whether or not the archer got steadier — the residual is what's left once that's taken out.

## per-spot centroid test
- The regression this exists for: pooling every arrow on a triple face through one centroid puts the centre between the spots and books the distance between them as scatter. Three spots, each shot in a tight knot, each 5cm off in a different direction: pooled that reads as a wildly dispersed group, per spot it reads as three tight ones.

## timedEntry
- Each session is split at its OWN median pace, so a slow day and a fast archer are never compared with each other.

## recent form test
- Comparing today against every session ever shot means comparing an improving archer against a worse version of themselves forever.
