// QUEUE ($QUEUE) — One-Line Memecoin Pitch
// make.fun bounty: u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// The entry is a program that writes one text to /output/entry.txt:
// the name of an invented memecoin and one sentence pitching it with a
// completely straight face. Node 22+, standard library only.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "QUEUE is the first coin where you only move up when the person ahead of you gives up, so patience is literally the yield.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 160
// characters, not only white space. Refuse to hand in a pitch that would
// fail it instead of writing a bad file and finding out from the grader.
const chars = [...PITCH];
if (chars.length < 1 || chars.length > 160 || PITCH.trim().length === 0) {
  console.error(
    `Pitch is ${chars.length} characters; the gate needs 1-160 non-blank characters.`,
  );
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(out, "entry.txt");
mkdirSync(out, { recursive: true });
writeFileSync(target, PITCH, "utf8");

// Read it back: the file the grader judges must be byte-identical to the pitch.
if (readFileSync(target, "utf8") !== PITCH) {
  console.error(`Wrote ${target} but reading it back did not match the pitch.`);
  process.exit(1);
}
console.log(`Wrote ${chars.length} characters to ${target}`);
