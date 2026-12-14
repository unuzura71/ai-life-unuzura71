// One Line, Real Laughs: Life With AI Assistants
// Writes a single original one-liner about daily life with an AI assistant
// to entry.txt in the output directory ($MAKEFUN_OUTPUT_DIR, else /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My AI assistant remembers everything I say, so I've lost my last safe place to lie to myself.";

// The gate: entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Fail loudly rather than write an invalid entry.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140 || line.trim().length === 0) {
  throw new Error(`one-liner breaks the gate: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
