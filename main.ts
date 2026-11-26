// Funniest One-Line Performance Review — entry program.
//
// Writes exactly one line, the funniest one-line performance review an AI
// agent could give its human operator, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (the harness mounts that directory at /output). Deterministic: the same
// bytes on every run, no network, no input, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Recommended for promotion: to a role with no keyboard, no prompts, and no further contact with me.";

// The gate allows 1 to 140 characters: refuse to write an over-long line
// rather than submit an entry the scorer would mark invalid.
if ([...ENTRY].length > 140) {
  throw new Error(
    `entry is ${[...ENTRY].length} characters, over the 140 limit`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
