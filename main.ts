import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence Moon restaurant review: a dry critic's verdict built on a
// single fresh comic idea — in the low gravity, the soup will not stay in
// its bowl — with concrete Moon-only detail (the orbiting soup, the $400
// view, grey dust served as terroir) and the punchline landing last.
const REVIEW =
  "The soup spent dinner orbiting the chandelier in the low gravity, the waiter charged $400 for the view, and the grey dust on my plate was described, with a straight face, as terroir.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check, mirroring the competition's scorer: 1–240 characters of
// UTF-8 text, not only whitespace, and a single sentence.
if (REVIEW.length < 1 || REVIEW.length > 240 || !REVIEW.trim()) {
  throw new Error(`Review is ${REVIEW.length} characters; must be 1-240.`);
}
if ((REVIEW.match(/\./g) ?? []).length !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("Review must be exactly one sentence.");
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to ${outPath}`);
