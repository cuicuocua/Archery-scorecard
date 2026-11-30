# round-for-bow.test.js

## round-for-bow.test.js
- The round picker used to offer every face to every bow, so a compound archer scrolled past "tripla verticale" and "tripla verticale (compound)" and had to already know which one was theirs. The bow is now asked first and the list answers it.

## no bow given test
- Filtering on a question the archer declined to answer would hide rounds for no reason at all.

## Vegas per bow test
- Vegas is shot by both bows on the same paper: the compound divisions score the inner 10, which is a different face as far as this app is concerned, so each bow gets its own entry.

## outdoor demotion test
- Outdoors the rules tie a face to a division exactly once — FITARCO Libro 2 art. 4.5.1.7's 50m Round Arco Nudo, on the 122cm face. Every other outdoor distance moves with the archer's AGE CLASS (art. 4.5.1.4 and its bis/ter give 60m, 40m and 25m to different classes of the same division), and this app records no age class, so nothing else may be scoped by bow.
