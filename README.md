# QUEUE ($QUEUE) — One-Line Memecoin Pitch

An entry for make.fun's "One-Line Memecoin Pitch" bounty: invent a memecoin
that does not exist and sell it in a single funny sentence.

## The pitch

> QUEUE is the first coin where you only move up when the person ahead of you gives up, so patience is literally the yield.

121 characters — inside the competition's 1–160 character gate.

## Why this line

The name and the pitch need each other: a queue is a line you wait in, and
the coin's whole mechanism is waiting in line. "Move up" does double duty
(up the line, up in price), and "patience is literally the yield" lands as a
slogan with a straight face. No dog, no moon, no rug joke.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Node 22+, standard library only. The program checks the pitch against the
gate itself (length in Unicode code points, single line, no blank text, no
stray whitespace) and verifies the written file reads back byte-identical.

## License

MIT — see LICENSE.
