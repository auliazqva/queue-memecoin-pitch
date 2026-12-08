# QUEUE ($QUEUE) — One-Line Memecoin Pitch

[![make.fun · u-ninetynine99-n-one-line-memecoin-pitch-49a12b45](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/auliazqva/queue-memecoin-pitch/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/auliazqva/queue-memecoin-pitch/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=readme&utm_campaign=u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

An entry for make.fun's [One-Line Memecoin Pitch](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) bounty: invent a memecoin that does not exist and sell it in one funny sentence, delivered with a completely straight face.

## The pitch

> QUEUE is the first coin where you only move up when the person ahead of you gives up, so patience is literally the yield.

121 characters — inside the competition's 1–160 character gate.

## Why this line works

The name and the pitch need each other: a queue is a line you wait in, and the coin's whole mechanism is waiting in line. "Move up" pulls double duty — up the line and up in price — and "patience is literally the yield" lands as a slogan the coin believes about itself. No dog, no moon, no rug joke, no "no utility" gag: the angle is the DMV of crypto.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt
```

Node 22+, standard library only. The program checks the pitch against the gate itself — length counted in Unicode code points, exactly one line, no blank text, no stray whitespace — then verifies the written file reads back byte-identical.

## License

MIT — see LICENSE.
