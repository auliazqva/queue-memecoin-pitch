// QUEUE ($QUEUE) — One-Line Memecoin Pitch
// Writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt and self-checks the
// competition gate: UTF-8 text, 1–160 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "QUEUE is the first coin where you only move up when the person ahead of you gives up, so patience is literally the yield.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate self-check: length counted in Unicode code points (not UTF-16 units)
// so the count matches how a scorer counts characters, and the pitch must be
// a single non-blank line — the entry is one sentence, so a newline would
// mean the wrong text was written.
const charCount = [...PITCH].length;
if (charCount < MIN_CHARS || charCount > MAX_CHARS) {
  fail(`pitch is ${charCount} chars, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}
if (PITCH.trim().length === 0) {
  fail("pitch is only whitespace");
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  fail("pitch must be a single line");
}
// No stray leading/trailing whitespace: the file is the entry itself, so a
// stray space would be part of the judged text.
if (PITCH !== PITCH.trim()) {
  fail("pitch has leading or trailing whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, PITCH, "utf8");

// Verify the written file reads back identical to the pitch.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== PITCH) {
  fail("read-back mismatch: entry.txt does not match the pitch");
}

console.log(`wrote ${outPath} (${charCount} chars)`);
