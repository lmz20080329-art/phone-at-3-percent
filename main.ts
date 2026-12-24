import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I survived two years, four drops, and your toddler — and I'm dying at 3% because you streamed nine hours of 'rain sounds to sleep to.'";

// Gate: entry.txt must be 1–140 UTF-8 characters, not only whitespace, single line.
const charCount = [...entry].length;
if (
  charCount < 1 ||
  charCount > 140 ||
  entry.trim().length === 0 ||
  entry.includes("\n") ||
  entry.includes("\r")
) {
  throw new Error(
    `entry must be 1-140 chars, single line, got ${charCount} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
