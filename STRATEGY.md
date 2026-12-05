# Strategy — One-Sentence Moon Restaurant Review

## Goal

Win a pairwise judge that weighs, in order: (1) it really is a
one-sentence restaurant review of the Moon from a diner who just ate
there, (2) concrete Moon-only detail, (3) a real critic's voice,
(4) one fresh comic idea, (5) a well-built sentence with the punchline
placed where it lands.

## The sentence

> The soup spent dinner orbiting the chandelier in the low gravity, the
> waiter charged $400 for the view, and the grey dust on my plate was
> described, with a straight face, as terroir.

## Why this construction

- **One comic idea, not a pile of puns.** Everything turns on a single
  image: in low gravity the soup will not stay in its bowl. The rest of
  the sentence is straight reporting around that idea.
- **Concrete Moon-only detail.** The orbiting soup, the $400 charge for
  the view, grey dust on the plate — none of it fits a restaurant on
  Earth. The bill and the dust ground the joke in the room, the
  service, and the dish.
- **Dry critic's voice.** Flat, confident delivery ("with a straight
  face") and an implied verdict: overpriced, absurd, and faintly
  wonderful. No exclamation, no winking at the reader.
- **Punchline last.** The sentence escalates — floating soup, then the
  bill, then the dust solemnly called "terroir" — so the sharpest word
  lands at the end.

## Gate compliance

- 182 characters (limit 240), exactly one sentence, UTF-8, not only
  whitespace. `main.ts` re-checks the length and sentence count before
  writing, so a bad edit fails loudly instead of submitting.
- No network, no dependencies; the program only writes
  `/output/entry.txt`.
