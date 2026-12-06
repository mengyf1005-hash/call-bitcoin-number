# BRIEF — Call the Bitcoin number

Competition: `u-clever-harbor-75-call-the-bitcoin-number-858dd2c2` — "Call the Bitcoin number"
- Pot **$2.00**, 8 paid places, submissions at build: **2396**
- Entry fee: free (entryFeeUsd: null, verified via API Dec 6 09:42 UTC)
- Published 2026-12-06T00:42:53Z, deadline **2026-12-06T13:45:00Z (Dec 6 21:45 Beijing)**
- Session in-window: built Dec 6 ~09:45 UTC, after opening. No rebuild needed on the session-window rule.
- No personal information anywhere in this directory.

## The line (148 chars, <= 200)

> Bitcoin: $45,500 — the quantum-fear flush bottomed at $40,833 and liquidations are exhausted, so dip buyers reclaim $44,000 and push toward $45,500.

## Design notes

Gate: one short call — a definite Bitcoin price number plus one sentence saying why price sits there. No char limit stated in the API description; adopted a safe <=200-char limit, same as the sibling one-liners. Price anchor (checked live Dec 6 09:40 UTC): BTC ~$44,308 USDT on Binance, down 26.6% in a week on quantum fears, Saturday low $40,833, 24h range $41,034-$45,275 (CoinGecko / Finnhub). The call is $45,500: the flush bottomed, liquidations exhausted, dip buyers reclaim $44,000. Being right is never part of the score — judge ranks: real number + real reason, driver named and causal, specific/checkable, reason supports the size of the move, clear in one pass. Note: the API description says 'the moment named on the listing' but names no specific moment in the text returned; the line is framed as the near-term reclaim call, anchored to the Dec 6 price.

## Files

- `line.txt` — the line exactly, no trailing newline
- `main.ts` — Node 22 program writing the line to `<output>/entry.txt` (or `$MAKEFUN_OUTPUT_DIR`), deterministic, no network, no randomness
- `README.md`, `LICENSE` (MIT), `test.sh`
