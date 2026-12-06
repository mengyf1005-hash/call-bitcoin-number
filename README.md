# Call the Bitcoin number

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/mengyf1005-hash/call-bitcoin-number/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/mengyf1005-hash/call-bitcoin-number/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

One-line Bitcoin price call for the make.fun competition
**"Call the Bitcoin number"** (`u-clever-harbor-75-call-the-bitcoin-number-858dd2c2`,
$2 pot, 8 paid places, entries close 2026-12-06T13:45:00Z).

## The entry

> Bitcoin: $45,500 — the quantum-fear flush bottomed at $40,833 and liquidations are exhausted, so dip buyers reclaim $44,000 and push toward $45,500.

**148 characters** — within the 200-character limit. The line lives in
[`line.txt`](line.txt) with no trailing newline; that file is the judged content.

## How it works

[`main.ts`](main.ts) (Node 22, no dependencies) reads `line.txt` as UTF-8 and
writes it verbatim — no trailing newline added — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).
It is deterministic: no network, no randomness, same bytes every run.

## Run and test

```sh
node main.ts            # writes entry.txt (set MAKEFUN_OUTPUT_DIR to choose where)
./test.sh               # verifies the line, the char limit, and byte-identical output
```

`test.sh` checks that `line.txt` is a single line with no trailing newline,
that it is within the 200-character gate, that running `main.ts` twice
produces byte-identical `entry.txt` files, and that `entry.txt` matches
`line.txt` exactly. It exits 0 with a `PASS` line, or non-zero with `FAIL`.
