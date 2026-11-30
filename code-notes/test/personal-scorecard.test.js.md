# personal-scorecard.test.js

## roundShape
- arrowsPerEnd/ends are load-bearing for findPersonalBest, which only ranks entries of the same total length against each other.

## findPersonalBest test
- sameRound deliberately ignores length so all your 18m work groups together, but a personal best has to be like-for-like: a longer round scores higher for arithmetic reasons, not for shooting better.
