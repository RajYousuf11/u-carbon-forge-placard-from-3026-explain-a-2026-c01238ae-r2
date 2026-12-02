import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Placard from 3026: a museum wall card from the year 3026 explaining an
// ordinary 2026 household object to future archaeologists. The object is
// the air fryer, and the card keeps the flat, official voice of a real
// curatorial label: it states what the thing was, how it was used, and how
// rarely it was washed, and lets the absurdity sit in the facts alone.
const PLACARD_LINE =
  "The air fryer, a countertop box that blasted frozen food with hot wind, was used almost daily for six years and washed twice, both times by guests.";

// The gate allows a single sentence of 1 to 280 characters.
const MIN_ENTRY_CHARS = 1;
const MAX_ENTRY_CHARS = 280;

const FALLBACK_OUTPUT_DIR = "output";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return fromEnv ? fromEnv : FALLBACK_OUTPUT_DIR;
}

function main(): void {
  const line = PLACARD_LINE.trim();
  if (line.length < MIN_ENTRY_CHARS) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${MAX_ENTRY_CHARS} limit`,
    );
  }
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const content = line + "\n";
  writeFileSync(target, content, "utf8");

  // Read the file back and confirm the bytes on disk are exactly the bytes
  // we built, so a partial or stale write can never pass silently.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== content) {
    throw new Error("entry.txt on disk does not match the entry line");
  }
}

main();
