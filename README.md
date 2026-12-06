# Vibe Check

[![Vibe Check](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![Rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/ASEP9929/makefun-vibe-check-01/rank.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)
[![Reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/reward.svg)](https://make.fun/c/u-pucuys-vibe-check-d15fe71b)

Entry for the [Vibe Check](https://make.fun/c/u-pucuys-vibe-check-d15fe71b) bounty on make.fun — one funny, specific line naming the vibe this codebase gives off.

## Entry

> My codebase gives off the vibe of a main.ts that writes one sentence, counts its characters twice, and calls that a product.

## How it works

`main.ts` writes that single line to `/output/entry.txt` and verifies the gate on every run: 1–199 UTF-8 characters, exactly one line, exactly one sentence, non-whitespace, and a byte-identical round-trip read-back.

Run it with:

```sh
node main.ts
```
