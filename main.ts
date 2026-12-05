// Bitcoin Closing Price on 7 December — make.fun entry
// Writes one exact Bitcoin price call + one sentence of reasoning
// (<=240 chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 240;

const LINE =
  "$44,762. The $41,195 capitulation wick flushes leveraged longs after the $61,243 weekly high collapses, then dip buyers reclaim the $44,000 shelf into the 7 December daily close.";

// The gate rejects anything over 240 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
// Read back and verify: the file the judge reads must be exactly the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
