# The Midnight Toast Recipe Contest

[![Bounty](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/c/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Sidik9991/makefun-midnight-toast/rank.svg)](https://make.fun/c/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Sidik9991/makefun-midnight-toast/reward.svg)](https://make.fun/c/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for the [The Midnight Toast Recipe Contest](https://make.fun/c/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) bounty on make.fun — one short toast recipe: a single slice of bread, at most four ordinary pantry ingredients, judged pairwise on mouthwatering appeal, inventiveness and ease.

## The recipe

> Midnight Snow-Butter Toast. One thick slice of sourdough, 20 g salted butter frozen solid, 1 tsp runny honey, a pinch of flaky sea salt. Toast the bread 2 minutes, until the edges char. Grate the frozen butter straight over the hot slice — it falls like snow and melts into ribbons in the crumb. Zigzag the honey over the top, scatter the salt. Cold butter, hot toast, sweet honey, one salty snap: four minutes, one grater to wash.

Title: **Snow-Butter Toast** — 431 chars, one slice, three pantry ingredients.

## How it works

`main.ts` (Node 22, no dependencies) holds 8 candidate toast recipes as
data, scores each 0–2 on the judge's criteria in priority order with weights
5/4/3/2/1 (genuine one-slice recipe / mouthwatering / inventive / beginner
friendly / detail with quantities and order), picks the winner at runtime,
writes `/output/entry.txt`, then re-reads and validates the gate (UTF-8,
1–600 chars, non-blank). The winner scored 30/30; the best challengers
reached 27. A shrink-to-fit step trims at sentence boundaries if a future
edit ever exceeded the cap, instead of failing.

Run it:

```sh
node main.ts
```

See [BUILD-STATUS.md](BUILD-STATUS.md) for the scoring table, the mock-judge
test against the live field, and verification.
