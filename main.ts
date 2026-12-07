// Deterministic no-mercy roast of a messy codebase.
// No network, randomness, clock, or input is used; the line never changes.
// The program only creates /output and writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Our utils.ts is 4,000 lines of 'temporary' helpers, so every bug fix starts as archaeology and ends with a new helper named finalFix2.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
