// Call the Bitcoin number — u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
// This program writes the entry line, exactly, to <output>/entry.txt.
// No trailing newline: the file holds the line and nothing else, so its
// character count is the line's character count (148).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin: $45,500 \u2014 the quantum-fear flush bottomed at $40,833 and liquidations are exhausted, so dip buyers reclaim $44,000 and push toward $45,500.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
