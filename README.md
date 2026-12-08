# QUEUE ($QUEUE) — One-Line Memecoin Pitch

Entry for the [One-Line Memecoin Pitch](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) bounty on make.fun.

## The coin

**QUEUE** is an invented memecoin that does not exist. There is no roadmap, no
whitepaper, no team — just a line, and everyone in it is convinced they're next.

## The pitch

> QUEUE is the first coin where you only move up when the person ahead of you gives up, so patience is literally the yield.

## How it works

`main.ts` (Node 22+, standard library only) writes that one sentence to
`/output/entry.txt` — 121 characters, inside the bounty gate of 1–160.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
