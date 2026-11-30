# target-faces.test.js

## SINGLE_R_CM
- Arrow x/y are normalized to the radius of the face they were shot at, so the two helpers below differ only in what that radius is: a 40cm single face has a 20cm radius, while one spot of a 40cm triple sheet is 20cm across and so has a 10cm radius. Using the wrong one silently halves every distance the assertions talk about.

## tight group axis test
- Regression: a group tight enough to read as one hole was being labelled with whichever axis won by a rounding error.

## Vegas name test
- Regression: Vegas shares distance/face/layout/ring class with the 20-end triangular triple and differs only in length, which sameRound ignores — so it was being displayed under the other round's name.
