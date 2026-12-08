// One-Line Memecoin Pitch — entry program (Node 22 stdlib only).
//
// Writes a single invented memecoin name + one deadpan pitch sentence to
// /output/entry.txt. The gate requires UTF-8 text of 1–160 characters,
// not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The coin: UnpaidIntern. It does all the work and still can't afford rent.
// The name and the pitch need each other — the joke only lands because the
// coin takes itself completely seriously, like a real pitch.
const ENTRY =
  "UnpaidIntern \u2014 the only coin that does all the work and still can't afford rent.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

if (!ENTRY.includes(" \u2014 ")) {
  throw new Error("entry must join the coin name and its pitch with an em dash");
}
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} characters; gate requires 1-160`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outputPath}`);
