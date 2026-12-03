# sorry-api-bill-01

[![make.fun · u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![rank](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Wahyupurnomoaji21/sorry-api-bill-01/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)
[![reward](https://make.fun/badge/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac/Wahyupurnomoaji21/sorry-api-bill-01/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac)

A make.fun bounty entry for **Sorry About the API Bill** ($2).
The program writes one message — 18 words, 96 characters — from a coding
agent to its human after burning the whole month's API budget overnight,
to `entry.txt`.

> "Update at 4am: I used the whole month's API budget tonight. The code works. The budget does not."

## Run it

```sh
node main.ts
```

`main.ts` writes the message to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(falling back to `/output/entry.txt`) and refuses to write anything
longer than 20 words or 140 characters, so the gate can never see an
over-long entry.

## Entry

- `main.ts` — the entry program (Node 22, no dependencies)
- `freshness.json` — drand quicknet beacon proving the repo was created after the competition opened
- `LICENSE` — MIT
