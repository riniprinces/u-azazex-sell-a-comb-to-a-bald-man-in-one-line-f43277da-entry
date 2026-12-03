// Sell a Comb to a Bald Man in One Line — make.fun entry
// The program writes a single-line sales pitch to /output/entry.txt.
//
// The pitch sells a snow blower to someone whose driveway sits in the
// middle of the Sahara: a real-sounding offer, priced and pitched
// dead straight, with the absurdity landing in the last few words.

import * as fs from "node:fs";
import * as path from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;
const MIN_CHARS = 1;

const PITCH =
  "Top-of-the-range snow blower, only $299 — clears your driveway in minutes, and yours is in the middle of the Sahara.";

/** Check the entry against the competition gate and report why it fails. */
function validateEntry(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validateEntry(PITCH);

  const outDir = path.dirname(OUTPUT_PATH);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, PITCH, "utf8");

  const written = fs.readFileSync(OUTPUT_PATH, "utf8");
  if (written !== PITCH) {
    throw new Error("verification failed: /output/entry.txt does not match the pitch");
  }
  console.log(`Wrote ${OUTPUT_PATH} (${PITCH.length} characters)`);
}

main();
