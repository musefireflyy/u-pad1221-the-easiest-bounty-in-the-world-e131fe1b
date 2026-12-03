// The Easiest Bounty in the World — entry program.
// Writes the one word to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "defenestration";

// Why this word: the field will be full of the obvious beautiful
// words (serendipity, petrichor, love). Defenestration wins on the
// judge's own brief instead — humor, strangeness and power in one
// breath, and nobody needs it explained: the image of something
// sailing out of a window lands on its own.

// The gate allows 1 to 280 characters: fail loudly instead of
// submitting an over-long word that would score 0.
if (WORD.length < 1 || WORD.length > 280) {
  throw new Error(`entry is ${WORD.length} chars, cap is 280`);
}

// The brief demands exactly one word: no spaces, no punctuation,
// no line break — one word and nothing else.
if (/\s/.test(WORD)) {
  throw new Error(`entry must be exactly one word, got ${JSON.stringify(WORD)}`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, WORD, "utf8");
console.log(`Wrote ${WORD.length} chars to ${dir}/entry.txt`);
