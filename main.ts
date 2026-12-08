// QUEUE ($QUEUE) — a one-line memecoin pitch.
//
// The program writes the pitch to entry.txt inside the output directory
// named by MAKEFUN_OUTPUT_DIR (default /output) and checks the result
// against the competition gate before it exits: the text must be UTF-8,
// one line, 1-160 characters, and not blank.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH_TEXT =
  "QUEUE is the first coin where you only move up when the person ahead of you gives up, so patience is literally the yield.";

const GATE_MIN = 1;
const GATE_MAX = 160;

function abort(reason: string): never {
  console.error(`error: ${reason}`);
  process.exit(1);
}

function checkGate(text: string): number {
  // Count characters as Unicode code points, the way a scorer counts them,
  // so a multi-byte character can never slip past the limit unnoticed.
  const chars = Array.from(text).length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    abort(`pitch is ${chars} characters, outside the ${GATE_MIN}-${GATE_MAX} gate`);
  }
  if (text.trim() === "") {
    abort("pitch is blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    abort("pitch must be one line, with no newline in it");
  }
  if (text !== text.trim()) {
    abort("pitch has stray space at the start or the end");
  }
  return chars;
}

function main(): void {
  const chars = checkGate(PITCH_TEXT);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  if (dir === "") {
    abort("MAKEFUN_OUTPUT_DIR is set but empty; refusing to write entry.txt to the working directory");
  }
  const file = join(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(file, PITCH_TEXT, "utf8");

  // Read the file back and make sure it holds exactly the pitch, nothing
  // more: no trailing newline, no re-encoding surprise.
  const back = readFileSync(file, "utf8");
  if (back !== PITCH_TEXT) {
    abort("entry.txt does not read back as the pitch");
  }

  console.log(`wrote ${file} (${chars} characters)`);
}

main();
