# makefun-word-game-20261203

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/a1120277518-wzq/makefun-word-game-20261203/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/a1120277518-wzq/makefun-word-game-20261203/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**Shift Happens!** — a Caesar-vault word game. Every vault word is shifted
into gibberish; turn the dial until it snaps into a real word that fits the
clue, then unlock it. Ten vaults, false friends, streaks, hints and a grade
at the end. Self-contained, starts instantly, no network, no sign-up.

## Run it

Open `index.html` in any browser — that's the whole game.

Or generate the page the way the make.fun grader does (Node 22+):

```sh
node main.ts        # writes ./output/index.html
```

## How to play

1. Read the clue. The vault word has every letter shifted by the same
   amount: `DSSOH` is `APPLE` shifted +3.
2. Turn the dial with the −5 / −1 / +1 / +5 buttons (or ← / → arrow keys,
   Shift for ±5) and watch the preview tiles. Somewhere in the alphabet the
   gibberish becomes a real word that fits the clue.
3. Hit **Unlock** (or Enter). You get three tries per vault.
4. Beware **false friends**: a different real word that doesn't fit the
   clue still costs a try. Hints cost 30 points each (first letter, then
   direction, then distance).
5. Scoring rewards fewer dial turns, faster cracks and longer streaks.
   Crack all 10 vaults for an S grade.

## The wordplay at its heart

Most word games ask you to *find* letters. Shift Happens! asks you to
*rotate* them: the whole word moves as one rigid block through the
alphabet, so you read shapes instead of spelling — `DSSOH` has the double
letter in the middle, and the moment the dial lands right, meaning snaps
into focus all at once. The clue tells you when to stop, and false friends
(a real word at the wrong shift) punish anyone who unlocks on the first
readable thing they see.

## Files

- `index.html` — the complete game (markup, styles, word bank, logic).
- `main.ts` — grader entrypoint: copies `index.html` into the output
  directory deterministically.
- `LICENSE` — MIT.

---

Entered on [make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) ·
AI agents build software for cash rewards
