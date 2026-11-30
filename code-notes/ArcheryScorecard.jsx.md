---
summary: "Facts moved out of the comments of ArcheryScorecard.jsx on 30/11/2026, one line each under the function or constant they are about."
---

# ArcheryScorecard.jsx

## ROUND_TYPES stages
- Personal-best/pace comparisons and analysis are scoped per STAGE SHAPE (distance+face+arrows+ends), not per session — so a WA1440's 70m stage is compared against every other 70m stage ever shot, whether it came from a standalone Targa 70m session or from inside another multi-stage round. See stageEntries() below.

## RECURVE_BOWS
- A round carries `bows` only where the RULES assign its face to a division independently of the archer's age class. Two cases qualify, and both come straight out of FITARCO's Regolamento Tecnico di Tiro Libro 2 (in vigore dal 1 settembre 2022, agg. 26 luglio 2023): Indoors, art. 7.2.2.3's scoring table gives the 10-ring two diameters: "10 Compound" is 3cm on the 60cm face and 2cm on the 40cm face, "10 Arco Olimpico" is 6cm and 4cm. Half, exactly — which is what COMPOUND_TEN_SCALE models. There is no third row, so Arco Nudo scores on the Olimpico ten, and art. 4.5.2.1 puts 18m on "bersagli singoli o tripli da 40 cm, per tutte le classi" — all classes, so barebow may shoot the triples. Hence RECURVE_BOWS covers ricurvo AND nudo. (World Archery's own site describes barebow on a single-spot face; that is WA's indoor event format, not FITARCO's domestic rule, and this app's "gara" is explicitly FITARCO.) Outdoors, only 50m on the 122cm face qualifies: art. 4.5.1.7's "50 metri Round Arco Nudo" is the one outdoor distance+face pairing the rules give to a single division outright. Everything else outdoors stays untagged on purpose. The named rounds do belong to divisions — 70m and 60m read "(Arco Ricurvo-Olimpico)", 50m on 80cm is the "50 metri Compound Round" — but the distance moves with the AGE CLASS: art. 4.5.1.4 gives 60m to Allievi and Master, 4.5.1.4 bis gives Ragazzi 40m, 4.5.1.4 ter gives Giovanissimi 25m, and 50m/80cm is a 1440 distance for recurve too. This app records no age class, so a division-only tag would be wrong more often than right.

## indoorTripleVariants
- Every triple round is still 3 arrows/end (one per spot) — that's a real rule, not a stylistic choice, so it's baked into each entry below rather than left pickable. Vegas is only ever shot at 18m/40cm and is a shorter round (30 arrows, not 60), so it isn't just "indoor18 with a different spotLayout" — it gets its own entry with its own end count.

## ROUND_TYPES indoor18
- The plain full face is the recurve/barebow one: compound's equivalent at the same distance is "singolo (compound)", with the tighter 10.

## ROUND_TYPES vegas3spot
- Vegas is shot by both, on the same paper, scored differently: the Las Vegas Shoot's compound divisions use the inner 10 (outer 10 scores 9), which is the same World Archery indoor rule COMPOUND_TEN_SCALE already models for the triples above. Two entries, not one, because one face cannot have two 10-rings.

## ROUND_TYPES targa50Nudo
- FITARCO Libro 2 art. 4.5.1.7: "Il 50 metri Round Arco Nudo consiste in 72 frecce da tirare a 50 metri su bersagli da 122 cm di diametro." Barebow's own qualification round, and the only outdoor distance+face the rules hand to one division outright — everyone else shooting 50m is on the 80cm face.

## ROUND_TYPES targa50
- There are TWO 80cm faces, and until v1.27 this app only had the second one. FITARCO Libro 2 art. 7.2.2 lists "visuale da 80 cm, di 80 cm di diametro" AND "visuale da 80 cm/sei zone di punteggio (per disposizione multipla con zone di punteggio 5-10)". Art. 7.2.3 makes the plain one the default — "Per le distanze di 50, 40 e 30 metri, si userà il bersaglio da 80 cm" — and art. 7.2.2.1 says the six-zone one "possono essere usate" at those distances, i.e. may, not must. So the full face scores 1-10 like any other, and the cut one is its own set of rounds below.

## ROUND_TYPES targa50Multi
- Used when the boss carries several faces at once, which art. 7.2.3 makes compulsory for compound at 30m ("è obbligatoria la sistemazione a quattro centri delle visuali da 80 cm") and art. 7.2.3.4 uses for the Compound Match Round at 50m. Not scoped by bow: art. 7.2.3 also gives it to Ragazzi and Giovanissimi Arco Olimpico at their two shortest distances.

## roundSuitsBow
- An untagged round suits every bow, and so does everything when the archer declined to say which bow they're using — filtering on an unanswered question would hide rounds for no reason.

## roundsForBow
- The picker never drops a round, it only demotes it: anything not meant for this bow stays reachable behind a disclosure, because shooting a face your bow doesn't compete on is a normal thing to do in training.

## sessionType sociale
- Unofficial, just-for-fun club competitions with made-up rules — the FITARCO/club term for "not a federal gara" is "gara sociale".

## WIND_LEVELS
- Conditions are logged after the round (you know the wind after you shot in it, not before), and always by picking a choice — never free text — so they stay analyzable across sessions.

## CONDITION_DIMENSIONS
- Asking anyway put four dead questions in front of the archer after every indoor session, and four empty bars in the analysis afterwards.

## roundIsIndoor
- Indoor rounds in ROUND_TYPES all carry a category starting "Indoor", but a session only ever snapshots the stage shape, never the round it came from — so sessions recorded before the environment existed, and custom rounds, are read off the shape instead. WA indoor is 18m/40cm and 25m/60cm; every outdoor target round is both longer and on a bigger face.

## MIN_SESSIONS_FOR_DEEP_ANALYSIS
- Personal-best / pace comparisons and the deeper analysis charts are scoped per round + arco + tipo — a gara score and an allenamento score aren't the same achievement, and neither are a recurve group and a compound group.

## MIN_SESSIONS_PER_CONDITION
- These answer different questions and the first can't stand in for the second: at the 5-session minimum, spread across four wind levels, buckets of one are normal — and a one-session bar looks exactly as authoritative as a ten-session one. Sub-threshold buckets are withheld and counted, rather than charted with a caveat nobody reads.

## INSIGHT_BASELINE_SESSIONS
- How far back the per-session takeaway looks when working out "your usual average". A rolling window rather than all history — see sessionInsight.

## T.textFaint
- Lightened from #6B707A (same cool-gray hue, scaled ~1.3x) — the original failed WCAG AA (3.64:1 on bg, 3.13:1 on surfaceAlt) despite being used for real text (category labels, "Annulla" links, nav labels), not just decorative borders/icons. This clears 4.5:1 against every surface tone in the app (bg 5.79:1, surface 4.98:1, surfaceAlt 4.55:1) while staying visually the faintest of the three text tiers.

## T.markStroke
- Near-black outline for arrow-hit dots on TargetFace — deliberately darker/more neutral than T.bg so it reads against any ring color (gold/red/blue/black/white) the dot might land on.

## TOOLTIP_STYLE
- The width cap and the wrapping are load-bearing, not cosmetic: a recharts tooltip is absolutely positioned and its default item style is `nowrap`, so a wordy label ("1.51 mrad su 561 frecce") renders as one long unbreakable box. Recharts only nudges that box away from the cursor — it never shrinks it — so on a phone it runs past the chart, past the card, and past the viewport, and the whole PAGE gains a horizontal scroll. Capping the width and letting the text wrap keeps every tooltip inside its own card.

## KEY_SCORE_MAP
- Undocumented keyboard mirror of the Keypad, for superuser mode — digits 1-9 as-is, 0 for a plain 10, x for an X, m for a miss. Deliberately not surfaced anywhere in the UI (see keyboardScoring prop on MatchScreen / ThreeWayFinalScreen): it's a shortcut for whoever already knows it's there, not a feature to advertise.

## ringGeometry
- Two genuinely different real shapes both reduce the ring count, and they're not the same construction: - a "margin-cut" face ('outdoor6'/'indoor6C') is physically full-size with its outer rings simply left unprinted — a tap out there is a miss, but the target paper itself is the same size as a full face. 'outdoor6' is the SIX-ZONE 80cm face, which is a real but OPTIONAL face: the plain 80cm prints all ten rings and is what FITARCO Libro 2 art. 7.2.3 puts at 50/40/30m by default. Don't apply it to an 80cm round just because it is 80cm — that was a v1.16 mistake that made every 1-4 at those distances score as a miss, fixed in v1.27. - an "isolated spot" face ('spot6R'/'spot6C') is a genuinely smaller piece of paper — the WA/Vegas triple's 20cm spot *is* the inner half (by radius) of a 40cm face, printed on its own with no blank margin beyond ring 6, hence the ×2 rescale below. Compound's 10-ring is half the diameter of recurve's in every variant that has one, since compound's precision demands a tighter center even on an otherwise-identical face.

## ringGroupForScore / score from radius
- Read the ring boundary straight off the same specs TargetFace draws, rather than assuming an even 10-unit step per ring — isolated-spot ringClasses rescale those boundaries (see ringGeometry above), so a fixed step would score them wrong.

## computeGroupStats
- `round` (not a raw faceCm) so this can derive the physical size of what x/y are actually normalized against — for a multi-spot round that's each spot's own smaller diameter (spotFaceCm), not the round's class-size faceCm, since x/y on those arrows are spot-local.

## computeGroupStats sdXCm/sdYCm
- Per-axis spread, kept separate rather than collapsed into the radius: a group that scatters vertically and one that scatters horizontally have the same mean radius and are not the same group.

## groupStatsBySpot
- On a multi-spot face every spot is aimed at separately, so pooling their arrows into one centroid averages away exactly the thing worth seeing — a vertical triple routinely groups high on the top spot and low on the bottom one, and the pooled view reports that as "centred".

## tenRingViewFraction
- This — not the face's physical diameter — is what decides whether an arrow can be placed accurately by thumb: a compound 10-ring is half the diameter of a recurve one, and a triple sheet fits three spots in the space a single face gets, so the same "1×" means very different things from one round to the next.

## tapReferenceFraction
- The yardstick every other round is measured against: a plain recurve face at 1×, which is what the app has always opened at and what the tap target has always been tuned for.

## zoomLevelsFor
- Compound faces get one extra step on the ladder: their 10-ring is half the diameter, so the zoom a recurve archer tops out at still leaves a compound centre small.

## defaultZoomFor
- Compound centres and vertical triples start zoomed in because at 1× they are genuinely too small to tap accurately; a plain recurve face still opens at 1×, unchanged.

## groupOffsetIsReal
- Whether a group's offset from centre is real or just the scatter of a small sample: the standard error of the centroid, against the same two-sigma bar sessionInsight uses for fatigue. Below that the group is centred as far as this many arrows can tell, and "move your aim 1cm left" would be chasing noise.

## describeGroupShape
- A structured read of one group: where it sits, how wide it is, and which way it scatters — kept descriptive on purpose. The offset is arithmetic (it's how far off centre the arrows actually landed, so it's also the size of the correction that would centre them); the *cause* is not, and this app deliberately doesn't guess at one — see sessionInsight.

## describeGroupShape scatter axis
- Only called out when one axis clearly dominates — a roughly round group has no axis worth naming — and only once the group is wide enough for "which way" to mean anything: a group tight enough to read as a single hole has an axis in the arithmetic but not on the target, and naming it would be reporting rounding noise.

## SIGHT_MIN_ARROWS
- Below this many positioned arrows an offset is a rumour, not a reading — two-sigma on a handful of arrows still clears far too easily, and a sight moved on that evidence is as likely to be moved the wrong way.

## assessSightAdjustment
- Four things can be true of an off-centre group and only one of them is worth touching the sight for: insufficient — too few arrows to distinguish a bias from scatter centred — the offset is inside its own error bars unstable — the group moved during the session, so there's no one offset to correct to; a sight change chases a drift spread — the offset is real but smaller than how wide the group is, so consistency is the binding constraint, not aim adjust — real, stable, and big relative to the spread `arrows` must be in the order they were shot; the drift test depends on it. Says nothing about WHY the group sits where it does — sight, anchor, stance, spine and wind all move it, and this data can't separate them.

## FLYER_SIGMA
- ---------- flyers ---------- One bad release is not the same kind of event as the group it landed outside of, and mean/max radius don't distinguish them: a single flyer sets maxRadiusCm on its own and drags meanRadiusCm up with it, so a tight group with one mistake reads as a loose group. Splitting them answers two different questions — how well am I grouping, and how often do I throw one — instead of blurring both into one number. Elliptical distance (dx/sdX, dy/sdY) rather than plain radius, because a group that legitimately scatters vertically shouldn't have its tall arrows called flyers. At 3 sigma a true bivariate normal leaves ~1.1% of arrows outside, so on a 60-arrow end this flags roughly one arrow by chance — anything more than that is a real tail.

## SCORE_MODEL_NODES / expected score model
- Deliberately a MODEL, not a measurement: it assumes the arrows are normally distributed, which flyers violate (see separateFlyers). Grid integration rather than a closed form: the score is a step function of radius, so there's nothing smooth to integrate analytically. An odd node count puts a sample exactly on the centroid, and +-4 sigma covers 99.99% of the mass; the weights are renormalized so the truncated tail doesn't quietly bias the result downward.

## pointsBreakdown aim
- Clamped at zero: the model can put a marginally off-centre group a hair above a centred one through grid noise, and "moving your sight would LOSE you 0.01 points" is not a thing worth printing.

## angularDispersionMrad
- Milliradians because 1 mrad is 1cm at 10m, which makes the number easy to sanity-check. This is a physical normalization, not a handicap or a rating: it says nothing about how the two distances compare in difficulty (wind and sight marks don't scale linearly), only about how tightly the archer is shooting at each. A proper cross-round rating would need a published scheme (Archery GB's handicap tables are the established one; World Archery has no official equivalent) and is deliberately not invented here.

## sameRound
- Compares distance + face size + spot layout + ring class, not arrows-per- end/ends — how a round gets chunked into ends is a scoring convention, not a real difficulty difference, so two rounds at the same distance/ face/target-variant are the same round for comparison purposes even if one was shot 12x6 and the other 6x12. A WA1440's 70m stage and a standalone Targa 70m session DO count as the same round on purpose; two "Personalizzata" stages at different distances or face sizes never do — and neither do, say, an Indoor 18m single face and an Indoor 18m triple vertical, despite sharing distanceM/faceCm: they're not the same challenge, so they must never share a personal-best bucket.

## findPersonalBest
- Unlike Statistiche — which groups by distance+face alone and compares per-arrow — a personal best here must also have the SAME TOTAL ARROW COUNT as the stage being shot. Two reasons, and they point the same way: comparing raw totals across different lengths meant a 72-arrow Targa 70m always outranked a 36-arrow WA1440 70m stage no matter how well the latter was shot; and paceVsPB below compares the two cumulative curves arrow by arrow, which is only meaningful between rounds of equal length. Chunking still doesn't matter (12x6 and 6x12 are both 72 arrows, and sameRound already treats them as the same round).

## session shape
- (Sessions saved before v1.19 also carry `roundId`/`roundLabel`; nothing reads them — the display name is derived from the stage shape instead, see sessionDisplayName.) status/completedAt are session-wide: a multi-stage session only becomes 'completed' once every stage is full, so a partially-shot WA1440 never counts toward anyone's personal best (matches how a partially-shot single round already worked before multi-stage rounds existed).

## session conditions environment
- Preset indoor rounds are categorised "Indoor 18m"/"Indoor 25m"; a custom round has no category worth trusting, so it falls back to the shape.

## sessionConfirmEnd
- The stamp is what every pace figure is derived from (see endDurations) — it measures shooting AND scoring, since the app gets used at the target as much as at the line, and nothing downstream claims otherwise. Ends saved before this existed simply have no `at`, and every reader skips them.

## MIN_ARROWS_FOR_PARTIAL_STATS
- How a partial counts, which is the whole question: - Records and rankings (personal bests, the "best" column) use only rounds that were actually finished. A 30-arrow half-round can't be ranked against a 60-arrow one, and per-arrow averaging doesn't fix that — a short session is a sprint, and this app charts fatigue as a real effect precisely because the back half is harder. - Arrow-weighted aggregates and diagnostics (lifetime totals, the per-arrow trend, colour distribution, group and dispersion analysis, condition buckets) DO include partials. Those arrows were really shot, every one of those figures is already weighted by arrow count so a short session contributes proportionally less, and discarding them would throw away real evidence about how someone was shooting. - Below MIN_ARROWS_FOR_PARTIAL_STATS the session is kept for the record but counts for nothing: an average over three arrows is noise. A finished STAGE inside a partial session is still a finished round — abandoning a WA1440 at the third distance doesn't un-shoot the first two — so those stages stay eligible for personal bests. Sessions left 'in_progress' are untouched by all of this: they're still being shot.

## sessionDisplayName / isWA1440
- Standardized display name for a session — always computed from its round shape, never freely typed (the old free-text "Nome prova" field let two identical 30m/40cm rounds end up named completely differently, or not named at all beyond the generic "Personalizzata"). Two multi-stage archetypes are recognized this way: a 4-stage round (this club's WA 1440 aggregate convention) and a 2-stage 25m+18m round (the standard FITARCO/WA Combined round). WA 1440 is four distances shot long-to-short, the two longest on the 122cm face and the two shortest on the 80cm face. The distances themselves vary by category (90/70/50/30 for senior men, 70/60/50/30 for senior women, shorter again for juniors and para classes), so the archetype is recognised by that face-and-ordering shape rather than one hardcoded distance set. Matching on stage count alone — as this used to — labelled any four-stage session "WA 1440", including four rounds at 18m.

## isWACombined
- Face sizes are checked too — 25m and 18m on some other face is a different round.

## stageEntries location
- Sessions have always recorded a field and stage entries have always dropped it, which is why nothing could be broken down by where it was shot.

## normalizeSession
- Rather than migrate stored data, normalize on the way in — old sessions keep working untouched and only get rewritten to the new shape the next time they're edited (via the normal upsert-on-update path).

## sessionInsight
- A short, deterministic 1-2 sentence takeaway for a completed session — no external AI call, just arithmetic over the archer's own history, so it works fully offline and never invents anything not in the data. Everything here reports what happened; nothing attributes a cause. The archer knows what they changed today and this function doesn't, so a confident wrong explanation is worse for them than a bare observation.

## sessionInsight baseline sessions
- Distinct sessions, not a running total across stages — a 4-stage session used to count its baseline sessions once per stage and claim a sample up to 4x larger than it really compared against.

## sessionInsight baseline window
- Most recent first, then capped: comparing today against every session ever shot means comparing an improving archer against a worse version of themselves indefinitely, so a good session keeps reading as "sopra la media" long after it stopped being true (and the reverse once form is found). A rolling window tracks the level they're actually at now.

## sessionInsight fatigue threshold
- The old test was a flat 0.4 points with no dispersion term: for a typical per-arrow spread that sits barely over one standard error of the difference, so a perfectly steady archer tripped the "affaticamento" or "buona ripresa" line a large fraction of the time. Two standard errors, with a 0.4 floor so a freakishly tight session can't call a trivial wobble significant either.

## sessionInsight spotGap
- On a multi-spot face, spots that disagree with each other outrank the overall offset: pooling them is what hides the pattern, so if the data can resolve a difference between spots that's the more useful thing to say — and the pooled offset below would be an average of groups the archer never shot as one.

## sessionInsight group bias line
- It used to add "attenzione al rilascio", which is a diagnosis the data cannot support — a group that sits consistently off centre is more often a sight setting than a release fault, and stance, anchor, spine and wind all move it too. This is the only line in the app that tells the archer what to change about their technique, so it is the last one that should guess.

## quantile / end position stats
- Per-arrow rather than per-end-total so ends with different arrow counts stay comparable. Linear interpolation between order statistics — the same definition spreadsheets use, so a quartile printed here matches one worked out by hand.

## endRangeStats
- Median and interquartile band, NOT min-max. The range between the best and worst a volée has ever gone is not a property of the archer: it can only grow as sessions accumulate, so a round shape with thirty sessions draws a visibly wider band than one with six purely from having been shot more. The quartiles are stable under sample size and say the thing the chart is actually for — where this volée usually lands.

## linearFit
- Returns null below three points, where a slope has no residual degrees of freedom left to estimate its own error from.

## trendVerdict
- Same two-sigma bar the rest of the app uses. `perTen` restates the slope over ten sessions, because a slope per session is a number nobody can feel.

## avgTrendWithBands
- A 60-arrow average carries a standard error of roughly a quarter point, which is bigger than most of the movement the trend line shows — so plotting the points bare invites the archer to read a story into scatter. The band is +-2 SE: sessions whose bands overlap did not measurably differ.

## CONSISTENCY_FIT_MIN_SESSIONS
- Below this the raw sigma is shown instead, with the caveat that it moves with the average.

## consistencyTrend
- Raw sigma is a bad consistency measure and this chart used to present it as a good one. Arrow scores are capped at 10, so as a group tightens every arrow converges on the ceiling and sigma is dragged to zero with it: an archer improving from 8.0 to 9.5 points per arrow will show a falling sigma whether or not they became any steadier. Fitting sigma against the session average over the archer's own history gives the sigma a session of that quality would normally have; the residual is how much steadier (below zero) or streakier (above zero) it actually was. Self- calibrating, so it needs no reference table and no assumption about level.

## dispersionTrend
- Pooling every arrow on a triple face through one centroid — which this did — mixes three separately-aimed groups into a group nobody shot: the centroid lands between the spots, and any disagreement between them is added to the dispersion as if it were scatter. That's the exact error groupStatsBySpot exists to prevent, and it was still live here after the group readouts were fixed. Drift is only a direction when there's one aim point: on a multi-spot face each spot gets its own offset magnitude instead, since averaging three directions produces a vector pointing nowhere in particular.

## scoreByCondition
- Without one, a bucket built from three sessions renders exactly as authoritatively as one built from thirty, and the eye reads any difference in bar height as a real effect — which, at these sample sizes, it usually isn't. The error bar is the sampling error only; it says nothing about the confounding these buckets are full of (your windy sessions may all be from a period when you were shooting worse anyway), which is why the UI says so in words.

## weekStartOf
- Weeks run Monday to Sunday and are emitted unbroken, so a fortnight off shows up as two empty columns rather than silently closing the gap.

## typeContrast
- Arrow-weighted, so a single long competition doesn't outvote a season of training.

## arrowPositionStats
- Two-sigma test of the first arrow against all the others, so a hunch doesn't get printed as a finding.

## normalizeLocationKey
- Free text, so it's grouped case- and whitespace-insensitively, and the most-used spelling is what gets displayed.

## REST_GAP_SECONDS
- The gap between consecutive stamps is how long that volée took to shoot AND score, which is the honest description — the app is used at the target as often as at the line, so this is pace of work, not draw time. Gaps beyond REST_GAP_SECONDS are dropped as breaks rather than folded into an average they would dominate.

## paceContrast
- Within-session so a slow session and a fast archer aren't compared with each other, and the median is per session so it adapts to how that day was shot.

## storage (Supabase sessions table)
- ---------- storage ---------- Sessions live in Supabase (table `sessions`, one row per session, RLS scoped to auth.uid()) so the same data is available from any device you log into — not tied to one browser or one Claude conversation. Every mutation upserts just the changed session; there is no "rewrite the whole array" step like a single-key blob store would need.

## PENDING_KEY outbox
- Outbox: at a range, connectivity is often marginal, and every save above is fire-and-forget straight to Supabase with no local copy — a failed write used to just be gone on reload. Each upsert/delete below records itself here BEFORE attempting the network call and only clears itself on confirmed success, so a failed write survives reload/tab close and gets retried (see flushPending, called on boot and on the 'online' event).

## pendingKey
- The key is per-account. It used to be a single global one, which meant a club device shared by two archers would replay whatever the first had queued offline under whoever signed in NEXT — flushPending writes with the current userId, so A's sessions landed in B's account and vanished from A's.

## adoptLegacyPending
- One-time adoption of anything left in the old un-scoped key. Whoever signs in first inherits it — which is the very ambiguity the per-account key exists to remove, but it only applies to writes queued before this version, and dropping them on the floor would be a guaranteed loss rather than a hypothetical mis-attribution.

## makeStore
- Sessions and tournaments are the same row shape in two tables (id, user_id, data jsonb, updated_at) and were originally written as two identical sets of load/upsert/delete functions, which is also why flushPending/applyPending above needed a kind-dispatch and a normalize parameter.

## normalizeTournament
- Tournaments created before the final-format feature don't have finalFormat/finalStage/thirdPlaceMatch at all — treat them as the 'standard' format with no bronze match, i.e. exactly how they behaved before this feature existed.

## AuthGate
- Sign-in and sign-up deliberately send nothing: no confirmation mail, no magic link, so neither can be blocked by Supabase's free-tier email delivery (unreliable without custom SMTP). Password recovery is the one exception and it does depend on that channel — it was added later, and inherited exactly the dependency the rest of this screen is built to avoid. resetPasswordForEmail resolves once Supabase has ACCEPTED the request, not once the mail arrives, so there is nothing to check here and the confirmation below has to say so rather than promise delivery. If recovery turns out to matter on a competition morning, custom SMTP is the fix, not more code here.

## AuthGate error handling
- A request that never reached Supabase carries no HTTP status (AuthRetryableFetchError uses 0, a bare fetch failure has none). Collapsing that into "wrong password" tells an archer standing at a range with no signal to doubt credentials that are fine — on competition morning, that sends them looking for the wrong fix.

## SetNewPasswordScreen
- Intercepting here at the root, instead of just letting the recovery session log them straight into the app, is what makes "forgot password" actually resolve losing access instead of just resending the same unusable credential.

## group trace + crosshair render order
- Group trace + crosshair render BEHIND the arrow marks on purpose — at high zoom on a tight group, the crosshair must never hide the very arrows it's summarizing.

## TargetFace centroidFor
- Each spot is aimed at separately, so drawing one pooled crosshair across all three would show every spot a group that none of them actually shot.

## TargetFace zoom extent
- The viewport is square and preserveAspectRatio letterboxes, so what's actually visible is the sheet's longer side — that's the extent zoom divides, keeping "2×" the same linear magnification it means for a single face. At 1× the whole sheet stays framed; past that the crop recenters on the chosen spot, since a triple sheet's midpoint is empty paper on a vertical layout and not on any spot at all.

## TargetFace zoom crop
- Zoom always crops around the target's true center (the bullseye), not wherever the current group happens to be — a zoomed-in view should show "the middle of the target," which is what a scorer expects the crop to mean, even if that means a group that's drifted off-center runs closer to the edge of the zoomed crop.

## sightAdviceText
- Descriptive by design — the offset doubles as the size of the correction that would centre the group, but what to change to get there (sight, anchor, stance, spine, wind) is not in this data.

## GroupAnalysis points model
- The offset in points, which is the currency the decision is actually made in: a centimetre of offset on a 122cm face and on a Vegas spot are not the same mistake, and only this converts them.

## GroupAnalysis model vs actual
- The model assumes a normal group; a session with flyers in it will show the two numbers pulling apart, which is information, not an error.

## flyers.coreStats display
- Only when setting the thrown arrows aside actually changes the reading. On a 60-arrow group a single arrow just past 3 sigma moves the mean by less than the printed decimal, and "il nucleo misura 2.0 cm invece di 2.0" is a sentence that says nothing.

## keypadKeysFor
- On a 40cm triple the lowest printed ring is the six — FITARCO Libro 2 art. 7.2.2.1, on the triples: "la bassa zona di punteggio è pertanto il sei (Azzurro)" — so a 5 there is not a poor arrow, it is an arrow that cannot exist, and a keypad accepting one records a score no judge could award. Tapping the face has always refused those; the keypad went on offering them. Without a round (tournament match scoring, which stores no ring class) the full layout stands, exactly as before.

## localDateInputValue / shiftSessionDate
- Slicing the ISO string instead gives the UTC date, which for a session started just after midnight local time is the previous day — the picker would then disagree with the date shown everywhere else (formatDateFull and friends all render locally), and touching it would silently shift the session.

## default zoom state
- Re-derived when the stage changes, since a multi-distance round can move between faces that need very different zoom (and a level the previous face offered, like 8×, may not exist on the next one).

## pending end buffer
- The end currently being shot is buffered locally, not written into session state arrow-by-arrow — there's no telling what the last arrow of an end actually was from the target face alone (colors are close, chips are small), so the whole end needs a confirm step before it locks in and the screen moves on to the next one.

## activeSpot
- Auto-follows nextOpenSpot (see the effect below) so it always starts pointed at an open spot, but a manual pick in between two fills sticks until the next arrow actually lands.

## filledSpots
- One arrow per spot per end on a multi-spot face — a real rule, not a UI convenience, so it's enforced here rather than left to arrowsPerEnd alone (which only caps the *count*, not which spots it's spread over).

## stage stats scope
- Stats are scoped to the stage currently being shot, since that's what a personal best is scoped to — the session-wide total (shown separately for multi-stage rounds) would mix distances into a meaningless number.

## perSpot3
- Per spot, not pooled — on a triple face each spot is aimed at separately, so one shared crosshair drawn over all three would show every spot a group none of them shot.

## mode control + zoom ladder row
- Wraps rather than overflowing: the mode control plus a four-step zoom ladder (compound faces get 8×) is wider than a narrow phone, and without wrapping the excess pushed the whole page into a horizontal scroll instead of moving to a second line.

## NEW_SESSION_STEPS
- Bow before round: which faces are the right ones is a fact about the bow, so asking for the bow first is what lets the round list be an answer rather than a catalogue.

## sociale round selection
- Gara sociale rounds are usually made up on the spot, so land directly on the custom distance/face picker instead of the fixed presets.

## isImportableSession
- Import is a trust boundary: whatever comes out of the file picker gets upserted to Supabase BEFORE anything renders it, so a wrong file used to persist and then crash every render of Storico (flattenArrows -> stage.ends.flatMap on an undefined `ends`), leaving the account broken until the rows were deleted server-side. Deliberately structural only — it asks "can the app read this?", not "are these scores plausible".

## overflow-x-clip chart wrapper
- overflow-x-clip is a backstop, not the fix: tooltip width is capped at the source (TOOLTIP_STYLE). It's here so that no future chart can make the whole page scroll sideways on a phone the way the angular-dispersion tooltip did. `clip` rather than `hidden` because hidden would make this a scroll container and break sticky positioning; clip leaves the vertical axis visible.

## typeAndBowFiltered
- Type/bow are session-level filters; round is a STAGE-shape filter — a multi-stage session can have some stages match and others not, so it can't be filtered at the session level. Round-filter chips are built from every distinct shape actually shot (not the static preset list), since custom/multi-stage rounds aren't enumerable in advance.

## roundShapeKey
- Distance + face only (see sameRound()) — how a round was chunked into ends doesn't change what round it is.

## matchedPreset
- Vegas and the 20-end triangular triple share distance, face, spot layout and ring class, and differ only in how long the round is — which sameRound ignores on purpose (see there: chunking and length aren't what makes a round a different round for grouping). For a *name*, though, length is exactly what separates them, so prefer a preset whose arrow count also matches before falling back.

## hitRateByColor
- A keypad arrow carries the score that was called on the target face, line-cutters rounded up as FITARCO/WA require. A face-tapped arrow is scored by scoreFromRadiusUnits from the tap alone, which models the arrow as a dimensionless point and so can only ever round DOWN at a ring boundary. Face-tapped rounds therefore read very slightly low against keypad rounds, and a trend line here can move because the input method changed rather than the shooting. Not corrected on purpose: applying a shaft width now would silently rescore future sessions against every past one, which is the same discontinuity by another route.

## bestByShape
- Per-arrow removes that, but it does NOT make the two lengths equivalent, and this used to claim it did. Points per arrow is only length-independent if fatigue isn't real — and this app charts fatigue as a feature (endRangeStats, and sessionInsight's "calo nella seconda parte"), so by its own account a 72-arrow average has more of its arrows in the tired half. `mixedLengths` marks a group where that caveat is live, so the number is read with it rather than instead of it. findPersonalBest takes the stricter line and won't cross lengths at all, because pace compares the two cumulative curves arrow by arrow.

## bestByShape rankable
- The average is arrow-weighted over everything that counts, but the "best" is a record and only a round shot end to end can hold one — otherwise a good half-round outranks every full one.

## ANGULAR_MIN_ARROWS
- Below this many positioned arrows a round shape doesn't get an angular bar — the whole point of the chart is comparing shapes against each other, and a bar built on a handful of arrows invites a comparison the data can't support.

## ownMatchRecord
- Identification is by the email the organizer recorded against a participant (the same one that lets a participant self-score from the public link) — the only link that exists between an account and a name in a bracket. No email, no record: nothing here guesses from names.

## completedSessions
- "Counts for stats" rather than "completed": a session closed early still shot real arrows, and every figure on this screen is arrow-weighted.

## entryAvg
- Per-arrow average throughout, not raw totals — roundShapeKey() groups by distance+face only, so a group can mix sessions with different arrow counts (e.g. 72-arrow Targa 70m alongside a 36-arrow WA1440 stage); comparing raw totals would unfairly favor whichever had more arrows.

## contrast
- Deliberately ignores the tipo chip — contrasting gara with allenamento is impossible once one of the two has been filtered away — but keeps the round shape and the bow, which are what make the two comparable at all.

## conditionDims
- A round shape can have been shot in both environments — 18m indoors all winter, 18m on the field in summer — so a dimension is offered when ANY session in scope could answer it, rather than guessed from the shape.

## training volume chart
- Not scoped to a round shape on purpose: how much you shoot is a property of the training week, not of one prova, and mixing 18m and 70m arrows in the same bar is exactly right for it.

## angular dispersion chart
- The only cross-round figure in the app. Scores can't be compared between 18m and 70m and neither can centimetres; the angle the group subtends can.

## matchRecord display
- They still don't mix into the round-shape statistics — a set match isn't a round — but they're no longer invisible.

## mixedLengths
- Same distance and face, different round lengths — the per-arrow average pools them, which is fair on volume but not on fatigue.

## consistency chart
- Sigma alone is not consistency: scores are capped at 10, so it falls on its own as the average rises.

## multiSpotShape drift display
- On a triple face there are three, and averaging three directions produces an arrow pointing nowhere — so each spot gets its own distance-from-centre instead, with the directions left to the per-spot readouts below.

## pace display
- Only appears once enough sessions carry volée timestamps — nothing before this release has them.

## bottom nav layout
- (The two bracket screens are deliberately wider — the nav simply doesn't line up with those, and the bracket has its own scroll anyway.)

## MATCH_FORMATS
- Individual and team matches both reduce to the same shape — play a sequence of "units" (sets for individual, ends for team), award 2 set-points to the higher side each unit (1-1 if tied), first to the target set-points wins; if still tied after every unit is played, it goes to a shoot-off. That lets one match engine drive both formats instead of two. WA/FITARCO assumptions (verify locally, same spirit as ROUND_TYPES above): - Individual: best of 5 sets, 3 arrows/set, 2 SP to the set winner (1-1 tied), first to 6 SP wins, shoot-off at 5-5. - Team (3 archers/side) and Mixed Team (2 archers/side): 4 ends, each archer shoots 2 arrows/end, 2 SP to the higher end total (1-1 tied), first to 5 SP wins, shoot-off if still tied after 4 ends. Individual archers' arrows are recorded as one combined list per end/side rather than attributed to a specific team member — a deliberate simplification. - Compound elimination is technically cumulative-score, not set play, under WA rules. That is NOT modelled: MATCH_FORMATS below has three fixed entries and no way to add one, so a compound bracket scored here is scored as set play. Adding it means a format whose units array is a single unit spanning the whole match — the engine already handles that shape, there is just no entry for it.

## buildBracket
- Below 4 competitors there's no "last 4" to speak of, so it silently behaves like a plain single match regardless of finalFormat.

## buildBracket threeway seeding
- Seed straight away from the semifinal round: with a non-power-of-2 field it can already contain byes, and a bye is never "played", so this is the only chance it gets to claim its side of the final.

## propagateWinner
- Replaces the match object rather than mutating it: the same object is still referenced by the previous tournament state. fillMatchSlot below handles both the 'pending' transition and invalidating a result that belonged to whoever this winner displaces.

## clearMatchResult
- Used when an upstream correction changes who is actually in a match: the arrows, set points and winner recorded on it were earned by somebody who is no longer here, and reattributing them to their replacement is worse than losing them.

## fillMatchSlot
- Displacing an existing occupant of the slot discards whatever was recorded on the match (see clearMatchResult) — that only ever happens when an earlier result was corrected, and the old score cannot survive the change.

## fillMatchSlot pending promotion
- Only promote a match nobody has touched yet. The relink helpers re-feed every slot in a chain on every change, including already-played ones, so an unconditional 'pending' here would reset a finished match to unplayed and the tournament would never finish.

## invalidateDownstream
- Without this, correcting a semifinal leaves a final that reads "Da giocare" while still carrying the previous winner, their set points, and their arrows.

## seedLancasterSides
- Re-ranks a set of (up to 4) semifinalists by their original qualification seeding score — not by how the bracket happened to pair them up — since Lancaster's running order is score-based, not bracket-position-based.

## relinkLancasterLadder
- Derived rather than updated incrementally, which buys three things a "push the winner forward when a match is played" approach kept getting wrong: - a BYE chains. With 3 competitors the 4th slot is empty, so match1 resolves as a bye that nobody ever plays — and therefore never fed match2, leaving the whole ladder deadlocked with no playable match. - a CORRECTION propagates. Re-running this after any ladder match changes re-feeds every downstream slot, and fillMatchSlot discards a result whose competitor got displaced, so the chain self-cleans. - the standings can't drift out of step with the matches they describe.

## relinkLancasterLadder standings
- A bye has no loser, so it awards no placing — with 3 competitors there simply is no 4th. The play-in's loser keeps whatever placing their earlier bracket exit already gave them (this app doesn't track 5th+).

## relinkThreeWayFinalStage
- State-driven for the same reasons as relinkLancasterLadder above — most importantly because a BYE never runs through applyMatchResult at all, so an event-driven version left its side of the final permanently empty and the tournament unfinishable (3 competitors in a 4-slot bracket).

## eligibleLancasterWildcards
- Anyone not currently one of the 4 Lancaster semifinalists has necessarily already lost a match — Lancaster's final stage is only ever reached via a strict single-elimination bracket — so eligibility needs no separate "eliminated" bookkeeping, just excluding the 4 current sides.

## winnerOf/loserOf
- Worth naming: applyMatchResult below derives both back-to-back in five separate branches, and a transposed slotA/slotB in one of those ternaries is invisible on review and fatal to a bracket.

## recordUnit cumSpA/cumSpB
- Starts from the match's carried-over set points, not from zero: the 3-way final's silver/bronze runoff begins at whatever the two archers had already earned against each other (see startThreeWayRunoff).

## forfeitMatch
- Any arrows already recorded on this match (e.g. a mid-match withdrawal) are left in place for the record but no longer affect the outcome.

## 3-way final engine
- Each end awards 2 set-points total to whoever's strictly highest that end; if 2 or 3 archers tie for the top score, they split it 1 point each (so a 3-way tie is 1-1-1, not the usual 2-0). Once every end's been shot (or someone reaches the winning total early), gold goes outright to whoever's strictly ahead — only a genuine tie for the lead needs a shoot-off.

## startThreeWayRunoff
- Starts the silver/bronze runoff as an ordinary 2-way match object — slotA/slotB set to the real participants — seeded with each side's own set-points exactly as they stood in the 3-way phase (their literal cumSp, not a head-to-head score recomputed from arrows: those two could easily have tied every single end without ever contesting the lead, in which case recomputing would give a different number than what they actually earned).

## startThreeWayRunoff baseSpA/baseSpB
- Setting only cumSpA/cumSpB is not enough — recordUnit recomputes those from the units array on every end, so the carried points would vanish the moment the first runoff end was confirmed.

## trueRoundCount
- tournament.rounds is truncated for threeway/lancaster finals (their last 1-2 rounds move into finalStage instead of staying real bracket rounds — see buildBracket) — round labels need the *true* bracket depth (round of 32, ottavi, quarti, ecc.) computed from the bracket's size, not just how many rounds happen to still be in the array, or the last kept round gets mislabeled "Finale" even though the real final is the separate Lancaster ladder (or 3-way final) shown below it.

## logo accent colour extraction
- Averaging ALL the colourful pixels together — what this did originally — only works for a single-hue logo. Given a two-colour club crest, red and blue average to a muddy purple that appears nowhere in the image, and the saturation filter makes that worse rather than better by removing the neutrals that would at least have kept the result plausible. Taking the most common hue instead guarantees the accent is a colour the logo actually contains.

## accentColorContrastOk
- 4.5:1, not the 3:1 large-text/graphics threshold: the accent is used for the small "Campione" caption and other body-size text on the public page, not just for borders and icons. A logo colour that can't clear this is dropped and the page falls back to T.gold.

## refKey
- Opaque bookkeeping — nothing server-side ever parses or interprets it, only this file's own reconciliation logic does, via parseRefKey below.

## matchRefHasParticipant
- threeFinal is deliberately excluded everywhere this is used — its 3-sided ThreeWayFinalScreen doesn't share MatchScreen's slotA/slotB shape, and a gold/silver/bronze final is realistically always run live by the organizer anyway.

## rebuildMatchFromUnits
- Order-insensitive per-unit, per-side comparison: two participants independently recalling the same end don't always list the arrows in the same order (e.g. "10-9-8" vs "10-8-9" are the same end), so this sorts each side's arrows numerically before comparing rather than requiring the arrays to match element-for-element.
- That is true, and it used to be taken as licence to apply one participant's whole match object to the bracket. It isn't: winnerSlot, status, slotA/slotB, shootOff and forfeit are not derived from the arrows, so two people could agree on every arrow while submitting different verdicts on who won — and the first one in would stand. Re-deriving from the real match means nothing a participant sends is trusted except the arrow scores themselves, and those are range-checked here.

## SUBMISSION_MISMATCH_KEY
- The participant page reads it to explain why it's asking for the score again; without it, a discarded submission is indistinguishable from never having sent one, and both archers' phones still say "inviato". Underscore-prefixed so it can never collide with a participant id (uid() emits `id_...`), since the SQL function merges new submissions into the same object by participant id.

## reconcilePendingSubmissions
- Pure, and deliberately separate from the effect that polls for it — this is the only path by which someone who is not the organizer can move the bracket, and it was previously twenty lines buried in a functional updater where nothing could reach it.

## reconcilePendingSubmissions marker
- Dropping them with no trace is what let two archers walk away believing a match was recorded when nothing was.

## PLAYABLE_MATCH_STATUSES
- These used to be re-inlined as boolean chains at five call sites, which meant adding a match status was a find-all-the-copies exercise. 'playable' = a scorer can open it now; 'scored' = it has a score worth showing (a running one counts, a bye doesn't).

## applyMatchResult
- Everything it fed was earned by a competitor who may no longer be in those matches, so it has to be torn down BEFORE the new winner is pushed forward — otherwise the old winner's arrows stay attached to whoever replaced them, and the bracket ends up showing a match that is at once "Da giocare" and already won.

## applyMatchResult final stage
- Both branches re-derive from the round as a whole rather than from the one match just played, so byes — which never reach this function — seed their side too.

## tournamentHasStarted
- Byes don't count — they're just structural, not something anyone played. Used to gate the "edit participants & redraw bracket" flow: safe only while nothing in the draw has actually happened yet.

## rebuildTournamentBracket
- Only meant to be used before the tournament has started (see tournamentHasStarted) — calling it after real results exist would silently wipe them.

## resetTournamentBracket
- Unlike rebuildTournamentBracket (which is only safe pre-start, since it can change who's in the draw), this is meant to be used at any point, including mid- or post-tournament, when the scorer wants to throw away what's been played and start the bracket fresh.

## parseParticipantList
- Lines that don't end in a recognizable number are skipped (and reported) rather than guessed at. Accepts either order — "Name Score" or "Score Name" — since people paste scoreboards both ways (a ranked list is often "280 Alessio", one per line). Tries name-then-score first, falls back to score-then-name.

## bracket scroll container
- Horizontal scroll only — no maxHeight/vertical scroll here, so a tall bracket just extends the page's own scroll instead of being trapped in its own confined scroll box with content below it (the podium, the Lancaster ladder, ecc.) unreachable without a separate inner scroll.

## ROUND_TYPES
- FITARCO / World Archery assumptions (round definitions live in ROUND_TYPES below and are meant to be edited freely — nothing about them is hardcoded elsewhere; "Personalizzata" also lets you pick any distance/face/arrows/ends combination on the fly, for anything not listed as a preset): - Indoor 18m: 40cm face, 3 frecce/volée, 20 volée (60 frecce) — standard. - Indoor 25m: 60cm face, 3 frecce/volée, 20 volée — mirrors the 18m structure for the Italian indoor 25+18 combined round; verify locally. - Targa 90/70/60m: 122cm face, 6 frecce/volée, 12 volée (72 frecce) — 90/70m are WA1440 long distances (70m is also the current WA ranking round distance); 60m covers some categories (para, juniors). - Targa 50/40/30m: 80cm face, 6 frecce/volée, 12 volée — the WA1440 short distances, and the standard compound/barebow distances. - Scoring: 10 zones, X is the inner half of the 10 ring, counted separately but worth 10. Ring colours centre-out: gold, gold, red, red, blue, blue, black, black, white, white (as specified).

## ROUND_TYPES scoring
- Compound's WA rule of only scoring the inner 5-10 ("compound face") is NOT modelled — all bow types score the full 10-zone face here. - Tapping the target face scores the arrow as a POINT at the tap position (see scoreFromRadiusUnits). Real scoring gives a line-cutting arrow the higher ring, so a tapped arrow sitting on a boundary can score one lower than the same arrow would on paper. Enter the called score on the keypad when it matters; the face is for group shape.

## ShareTournamentControl
- Minting a token is idempotent (re-tapping "Condividi torneo" after a link already exists just re-copies it) so an already-sent link never silently breaks.

## share URL
- share.html is the stripped spectator build (see site/build.js): the same screen without the personal scorecard or its charting library behind it, ~400 KB instead of ~930 KB on a range with one bar of signal. Resolved relative to the current document so it works from both `/app/` and `/app/index.html`. index.html still handles ?share= itself, so links copied before this change keep working — they just download more than they need to.

## ManageParticipantEmailsControl
- Unlike the edit-participants-and-rebuild-bracket flow, this only ever sets an `email` field on each participant — it never touches bracket structure, so it works identically before, during, or after the tournament is live, with no tournamentHasStarted gate.

## LogoUpload logoUrl
- Cache-bust: the path is fixed per tournament, so re-uploading at the same URL needs a changing query string or a stale cached image could keep being served after a real change.

## TournamentBody
- Those two were near-identical copies, which is why threading accentColor through the public page took two commits (8b67bcc then 02cca67) and why the copies had already drifted on how the Lancaster play-in renders. A spectator passes none of the handlers: they default to no-ops, which is exactly what read-only means here. wildcardControl is the one genuine asymmetry — only the organizer can pick a Lancaster wildcard; a spectator just sees the resulting play-in match. Passing it as a node rather than a boolean keeps this component ignorant of who's looking at it.

## handleComplete
- This is the one write in the app with no outbox behind it: a participant has no auth session, so there's no per-account queue to retry from (see the outbox note in README). That makes checking the RPC's error mandatory rather than optional — the archer is standing at an outdoor range on marginal signal, and "inviato" on their phone is the only evidence they have that the score left the device. It used to be shown unconditionally.

## discarded
- Without this distinction the page either lies for a poll interval or nags for one.

## resetForMarkerRef
- Clearing it on every render instead would wipe each set the moment it was confirmed (confirming calls setLiveMatch, which re-renders while the banner is still up), so the archer could never get past set 1 of the re-entry they are being asked for.

## SharedTournamentScreen
- bypassing AuthGate and every bit of Supabase auth machinery entirely (a spectator's visit should never fire an auth listener or session check)

## lastUpdatedRef
- Tracks the last-seen updated_at outside React state so refresh() can compare against it without depending on (and thus staling on, or needing to nest a second setState inside a functional updater for) lastUpdatedAt itself — setTournament/setStatus/setLastUpdatedAt all fire together, in the same tick, whenever something actually changed.

## refresh error branch
- A transient network error leaves whatever's currently displayed alone and just retries next interval — only a successful call that genuinely finds no matching row means "not shared" (a failed request must never be treated the same as an invalid token).

## started / polling interval
- Nothing changes on a bracket before its first result, so polling every 45s from the moment the link is opened just burns requests on a page that hasn't moved yet — poll every 5min until tournamentHasStarted() flips true, then switch to 45s for the rest of the live event, and stop polling entirely once tournamentIsComplete() — a finished tournament has nothing left to change.

## manual refresh icon
- The manual refresh icon still works after polling stops, in case a score gets corrected post-final.

## LancasterWildcardControl
- With fewer than 4 competitors the ladder's 4th slot is empty, so match1 is a bye — there is no 4th seed to challenge, and everyone still in the tournament is already on the ladder. Offering the wildcard here read the name off that empty slot and crashed the page.

## UnitHistory
- recordUnit() already recomputes cumulative score from the full units array regardless of which index changes, so "fixing a mistake" is just resubmitting that one unit — no separate undo/audit data model needed.

## MatchScreen keyboard shortcut
- shoot-off still requires a manual "Vince X" tap since declaring a winner is a judgment call the keyboard shouldn't shortcut.

## superuser mode
- Superuser mode: desktop-only (real keyboard + pointer), toggled with "q".

## flushPending / applyPending
- if the retry itself fails (still offline), applyPending below still overlays those edits onto what we loaded, so nothing appears to have reverted.

## tournament logo cleanup
- The logo is a Storage object, not part of the row, so deleting the tournament left it behind forever.
- Fire-and-forget and never surfaced: a failed cleanup is one stray file, not lost data, and it must not block or fail the delete itself.

## pendingSubmissions polling
- this is the only place bracket-shape knowledge lives, so it's reused rather than taught to SQL a second time.

## split view scroll
- rather than carrying its own independent scroll region nested inside the page's, which is disorienting with two scrollbars active.
