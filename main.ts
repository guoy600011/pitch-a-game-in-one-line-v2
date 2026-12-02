// Pitch a Game in One Line — v2 entry program.
//
// The program does one thing: it writes the pitch line to
// /output/entry.txt, exactly as-is. No trailing newline, no extra
// text — the gate counts every character, and the file holds the
// line and nothing else.
//
// The pitch: DOOR TAX. A rent collector works a house where every
// door opens into a different year. The line gives the job, the
// twist, and the play in one breath — knock, take the coins, and
// the one rule that makes it a game: never open tomorrow's door.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "DOOR TAX: a rent collector in a house where every door opens into a different year — knock, take the coins, never open tomorrow's door.";

// The gate only takes 1–140 characters, one line, not only
// whitespace. Fail loudly here, with the real length in the
// message, instead of shipping a file the gate throws out.
if (PITCH.length < 1 || PITCH.length > 140) {
  throw new Error(`pitch is ${PITCH.length} chars; the gate takes 1–140`);
}
if (PITCH.trim().length === 0 || PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("pitch must be a single non-blank line");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
}

main();
