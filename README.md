# One-Sentence Moon Restaurant Review

![moon](https://img.shields.io/badge/make.fun-One--Sentence%20Moon%20Restaurant%20Review-blue)
![license](https://img.shields.io/badge/license-MIT-green)

A program that writes one sentence reviewing the Moon as a restaurant,
for the [make.fun](https://make.fun) bounty **"One-Sentence Moon
Restaurant Review"**.

## The review

> The soup spent dinner orbiting the chandelier in the low gravity, the
> waiter charged $400 for the view, and the grey dust on my plate was
> described, with a straight face, as terroir.

182 characters, one sentence — a dry critic's verdict built on a single
fresh comic idea (in low gravity the soup will not stay in its bowl),
with concrete Moon-only detail and the punchline landing last.

## What it does

`main.ts` (Node 22, no dependencies, no network) writes the review to
`/output/entry.txt` and checks the competition's gate first: 1–240
characters of UTF-8 text, not only whitespace, exactly one sentence.

## Run it

```sh
node main.ts
# writes /output/entry.txt
# (or set OUTPUT_DIR to choose another folder when testing locally)
```

## Files

- `main.ts` — the entry program
- `STRATEGY.md` — how the sentence is built
- `LICENSE` — MIT
