# BotArena — Sealed-Bid Delivery Duels

[![make.fun bounty](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/5tb5899dwf-lgtm/botarena-sealed-bid-duels/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/5tb5899dwf-lgtm/botarena-sealed-bid-duels/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

A complete, replayable duel arena for autonomous bots. Two bot strategies
bid blind on 30 delivery orders; the whole sequence is played twice with
seats swapped. Same seed + same bots = identical duel log, proven by the
log hash shown on screen. Single static file, no network requests, no
dependencies.

## Open it

Open `game/index.html` in a desktop browser (double-click works; it runs
offline from `file://`).

## The discipline

- Exactly 30 orders per leg; each needs 1–5 capacity and pays at most
  8–28 points (its ceiling).
- Each bot starts with 24 capacity units.
- Both bots see the order size, the ceiling and their own remaining
  capacity, then submit one hidden integer bid or pass.
- A bid is valid only above cost (3 points per capacity unit), at or
  under the ceiling, and within remaining capacity.
- Lowest valid bid wins; equal bids go to the fixed seat priority.
- The winner spends the capacity and earns bid minus cost.
- The sequence is replayed with seats swapped; higher total wins.

## Screens

1. **Arena** — pick bot A, bot B and a seed; play/pause/step the duel
   order by order with bids, winner, capacity and score visible.
2. **Replay** — reopen any duel from its seed, scrub to any order, see
   why it was won or lost; seed and log hash always readable.
3. **Leaderboard** — round-robin of all built-in bots on five seeds,
   wins/draws/losses, league points (3/1/0) and average score.
4. **Version compare** — two bot versions against the same three
   opponents on the same seeds, with every changed order listed.
5. **Developer** — the bot interface, plus JSON export/import of a full
   duel log (import replays and verifies the hash).

## Bot interface

A bot is a JavaScript function receiving the visible state and returning
an integer bid or `null` to pass:

```js
// state = { order: { i, size, ceil }, capLeft, ordersLeft, myScore, seed }
function myBot(state) {
  const { order, capLeft } = state;
  if (capLeft < order.size) return null;
  return Math.min(order.ceil, order.size * 3 + 2);
}
```

Built-in deterministic bots: **Sprint** (volume), **Marge** (margin),
**Taktik** (capacity-adaptive), **Zufall-fix** (seeded pseudo-random),
**Sniper** (big ceilings only), **Mirror** (70% of ceiling). To add one,
add an entry to the `BOTS` table in `game/index.html` with a `desc` and
an `fn(state)` — it appears in every picker, the league and comparisons.

## Packaging

`node main.ts` (Node 22+) copies `game/` and `screenshots/` to `/output`
(or `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via the kit's
`vendor/makefun-game.ts`, unchanged.

MIT licensed.
