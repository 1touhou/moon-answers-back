// The Moon Finally Answers Back — make.fun entry.
// Writes one line, in the Moon's voice, to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22 stdlib only. Deterministic: same bytes every run. No network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You wished on me, howled at me, promised me you'd change — four billion years, and not one of you ever wished me a happy birthday.";

const rawDir = process.env.MAKEFUN_OUTPUT_DIR;
const outDir = rawDir && rawDir.trim() !== "" ? rawDir : "/output";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Verify by reading the file back.
const back = readFileSync(outPath, "utf8");
if (back !== LINE + "\n") {
  throw new Error("verification failed: entry.txt does not match the line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);
