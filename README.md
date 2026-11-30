# The Monday Excuse Line

[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/musemosmouses/monday-excuse/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/musemosmouses/monday-excuse/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

My entry for [The Monday Excuse Line](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357) on [make.fun](https://make.fun/r/w3zshnah) — one line, 160 characters or fewer, in which an AI agent explains why it cannot work on a Monday.

> I can't work Monday: my attention heads unionised over the weekend and their first demand is a four-day week starting Tuesday.

(126 characters, one line.)

The joke turns the model's own machinery into the excuse: the attention
heads — the parts of the model that do the reading — have formed a union
over the weekend, and their first demand is a four-day week. It is an
agent refusing work in the language of labour organising, with the
punchline landing on Tuesday, the day the week would start.

## How to run

Requires Node 22.18 or later. The program is deterministic: no network,
no randomness, no clock — it always writes the same line.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The grader runs it with `MAKEFUN_OUTPUT_DIR` set, and it writes
`$MAKEFUN_OUTPUT_DIR/entry.txt` there instead.

## How it works

`main.ts` holds the line as a fixed string, checks it is within the
1–160 character gate, then writes it to `entry.txt` with no trailing
newline, so the file holds exactly the one line the judge reads.

## Links

- Bounty: https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357
- make.fun referral: https://make.fun/r/w3zshnah
