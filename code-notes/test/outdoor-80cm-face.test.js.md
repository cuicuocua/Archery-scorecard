# outdoor-80cm-face.test.js

## outdoor-80cm-face test
- v1.16 declared "the real 80cm competition face only prints scoring rings 5-10" and gave Targa 50m/40m/30m ringClass 'outdoor6'. FITARCO Libro 2 art. 7.2.2 lists TWO 80cm faces, and art. 7.2.3 makes the full ten-ring one the default at those distances: "Per le distanze di 50, 40 e 30 metri, si userà il bersaglio da 80 cm". The six-zone one is "per disposizione multipla" and art. 7.2.2.1 says it only "possono essere usate" there. So every arrow in the blue/black/white outer bands at 50m was being recorded as a miss.

## 80cm face round shapes test
- Same distance, same paper size, different scoring floor — pooling their scores would compare rounds that are not the same challenge.

## six-zone stage test
- Stages snapshot their round config, so a session recorded before this fix keeps ringClass 'outdoor6' and must keep being read as the cut face — its scores were entered under those rules.
