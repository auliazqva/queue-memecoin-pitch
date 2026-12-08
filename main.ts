// QUEUE ($QUEUE) — One-Line Memecoin Pitch
// make.fun bounty: u-ninetynine99-n-one-line-memecoin-pitch-49a12b45
//
// The entry is a program that writes one text to /output/entry.txt:
// the name of an invented memecoin and one sentence pitching it with a
// completely straight face. Node 22+, standard library only.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "QUEUE is the first coin where you only move up when the person ahead of you gives up, so patience is literally the yield.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${join(out, "entry.txt")}`);
