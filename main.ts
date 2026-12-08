// QUEUE ($QUEUE) — one-line memecoin pitch, make.fun entry.
//
// Writes the pitch to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output) and
// self-checks the competition gate before writing: 1-160 characters,
// exactly one line, no blank text, no leading or trailing whitespace.
// Node 22+, standard library only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "QUEUE is the first coin where you only move up when the person ahead of you gives up, so patience is literally the yield.";

const GATE_MIN = 1;
const GATE_MAX = 160;

function countChars(text: string): number {
  // Spread counts Unicode code points, not UTF-16 code units.
  return [...text].length;
}

function validatePitch(text: string): void {
  const n = countChars(text);
  if (n < GATE_MIN || n > GATE_MAX) {
    throw new Error(`pitch is ${n} chars; the gate allows ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single line (no newlines)");
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be blank");
  }
  if (text !== text.trim()) {
    throw new Error("pitch has leading or trailing whitespace");
  }
}

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir === undefined) return "/output";
  if (dir.trim() === "") {
    throw new Error("MAKEFUN_OUTPUT_DIR is set but empty; refusing to guess a location");
  }
  return dir;
}

function run(): void {
  validatePitch(PITCH);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, PITCH, "utf8");
  const back = readFileSync(target, "utf8");
  if (back !== PITCH) {
    throw new Error("read-back check failed: entry.txt does not match the pitch");
  }
  const writtenBytes = Buffer.byteLength(back, "utf8");
  const expectedBytes = Buffer.byteLength(PITCH, "utf8");
  if (writtenBytes !== expectedBytes) {
    throw new Error(`byte-length check failed: wrote ${writtenBytes} bytes, expected ${expectedBytes}`);
  }
  console.log(`wrote ${target} (${countChars(PITCH)} chars, ${writtenBytes} bytes)`);
}

run();
