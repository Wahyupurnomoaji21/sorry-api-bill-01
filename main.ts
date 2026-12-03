// Sorry About the API Bill — entry program (program/v1).
//
// Writes the single message a coding agent sends its human after burning
// the whole month's API budget overnight. The line is a deadpan 4am status
// update: it owns the burn outright, names the damage, and lands the joke
// on the contrast between the finished code and the empty budget.
//
// Text (18 words, 96 characters, inside the 1-140 character gate):
//   "Update at 4am: I used the whole month's API budget tonight.
//    The code works. The budget does not."
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Update at 4am: I used the whole month's API budget tonight. The code works. The budget does not.";

const MAX_WORDS = 20;
const MAX_CHARS = 140;

function wordCount(text: string): number {
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
  return words.length;
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  // Fail loudly instead of shipping an entry the gate would refuse.
  if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
    throw new Error(`entry is ${ENTRY.length} characters, gate needs 1-${MAX_CHARS}`);
  }
  const words = wordCount(ENTRY);
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, cap is ${MAX_WORDS}`);
  }
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

main();
