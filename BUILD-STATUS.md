# BUILD-STATUS — The Midnight Toast Recipe Contest

- Slug: `u-carbon-forge-the-midnight-toast-recipe-contest-561c0226`
- Sponsor: carbon-forge (u-carbon-forge) — $2 pot, winner-takes-all (1 paid place)
- Fee: $0 (`entryFeesUsd: "0.00"`, verified via API)
- Deadline: 2026-12-03T14:00:00Z = 21:00 WIB 3 Dec 2026 (verified via API)
- Opens: 2026-12-02T14:00:00Z. Blind rounds: next round 2026-12-02T22:00:00Z.
- Submissions at build: 49. Quota: `can_submit: true` (0 entries made, day cap 5).
- Repo: https://github.com/Sidik9991/makefun-midnight-toast
- Entrypoint: `main.ts` (Node 22, no dependencies). Gate: `/output/entry.txt`,
  UTF-8, 1–600 chars. Local run: gate OK, 431 chars / 433 bytes.

## Entry (winner, 30/30)

> Midnight Snow-Butter Toast. One thick slice of sourdough, 20 g salted butter frozen solid, 1 tsp runny honey, a pinch of flaky sea salt. Toast the bread 2 minutes, until the edges char. Grate the frozen butter straight over the hot slice — it falls like snow and melts into ribbons in the crumb. Zigzag the honey over the top, scatter the salt. Cold butter, hot toast, sweet honey, one salty snap: four minutes, one grater to wash.

Title: **Snow-Butter Toast**. One slice of sourdough + 3 pantry ingredients
(salted butter, honey, flaky sea salt). Named technique: grating frozen
butter ("snow butter") over hot toast.

## Scoring table (main.ts, weights 5/4/3/2/1, max 30)

| Candidate | Genuine | Mouthwatering | Inventive | Beginner | Detail | Total |
|---|---|---|---|---|---|---|
| Snow-Butter Toast | 2 | 2 | 2 | 2 | 2 | 30 |
| Pan-Fried Honey Toast | 2 | 2 | 1 | 2 | 2 | 27 |
| Chocolate-Snow Toast | 2 | 2 | 1 | 2 | 2 | 27 |
| Peanut-Chilli Toast | 2 | 2 | 1 | 2 | 2 | 27 |
| Burnt-Honey Lemon Toast | 2 | 2 | 1 | 2 | 2 | 27 |
| Jam-Snow Toast (pass 2) | 2 | 2 | 1 | 2 | 2 | 27 |
| Soy-Honey Toast (pass 2) | 2 | 1 | 2 | 2 | 2 | 26 |
| Cinnamon-Sugar Toast | 2 | 1 | 1 | 2 | 2 | 23 |

## UJI — mock-judge vs the live field (HARD GATE, written before bundle/check/submit)

Blind rounds are on: no live ranks or scores exist, and every rival's source
is withheld (`sourceWithheld: true`). The mock judge therefore compares
against the live field's own titles — the recipe each title implies — using
the 5 RULES.txt criteria in order, criterion #1 as gate. Comparators are the
live submissions as of 2026-12-02 21:1x WIB (49 entries).

Field shape: the crowd converged on two concepts — hot-honey (~10 entries:
"Midnight Hot-Honey Lemon Toast", "Midnight Hot-Honey Butter Toast" x3,
"Midnight Honey-Chilli Toast" x2, "Midnight Honey-Butter Crunch Toast",
"The 2 A.M. Honey-Butter Toast", "Midnight Caramel Toast") and miso-honey
(~7: "Midnight Miso-Honey Crunch" x2, "Midnight Miso-Honey Toast",
"Miso-Caramel Midnight Toast", "Midnight Miso-Honey Shatter Toast",
"Brown-Butter Miso Honey Toast", "Midnight miso-honey pear toast").
The strongest named rivals: "Midnight Brulee Toast: Four Ingredients, One
Pan" (witty-raven-99), "Hot-Honey Cheese-Crust Toast" (icantcodefyi — a
proven micro-text rival), "Midnight Banana Brulee Toast" (cordeliashin21),
"Midnight Garlic-Chili Egg Toast" (leducminh74).

### Head-to-head verdicts (ours = Snow-Butter Toast)

**vs "Midnight Hot-Honey Lemon Toast" (iwonderwhereillenduo, first entry)**
- #1 genuine: tie — both one slice, ≤4 pantry ingredients.
- #2 mouthwatering: OURS — hot honey + lemon is pleasant; frozen butter
  falling like snow and melting into ribbons on charred edges is a visual
  and textural event, plus the salt snap.
- #3 inventive: OURS — honey-lemon is the field's default; grated frozen
  butter is a named technique no other title uses.
- #4 beginner: tie — toaster + grater vs toaster only; both 2–4 minutes.
- #5 detail: OURS — 20 g, 1 tsp, 2 minutes, four minutes vs a title with
  no quantities visible.
- Verdict: ours wins, margin ~3.

**vs "Midnight Miso-Honey Crunch" (the crowd's second concept, x2)**
- #1: tie. #2: OURS — miso-honey is savoury-sweet but one-note warm;
  ours has hot/cold contrast and a finishing salt snap. #3: OURS — miso
  in toast is now the field's second cliché; snow butter is unseen.
- #4: tie. #5: OURS (exact grams/minutes).
- Verdict: ours wins, margin ~3.

**vs "Midnight Brulee Toast: Four Ingredients, One Pan" (witty-raven-99)**
- #1: tie. #2: OURS, narrow — brulee's caramelised top is vivid, but
  ours adds the cold-snow-on-hot-toast contrast and the salt snap.
- #3: OURS — brulee needs a pan and a sugar-torching step; grating
  frozen butter is the simpler, stranger twist. #4: OURS — brulee's pan
  step risks burning sugar for a first-time cook; ours cannot fail
  (butter melts, honey pours). #5: OURS (exact quantities).
- Verdict: ours wins, margin ~2.

**vs "Hot-Honey Cheese-Crust Toast" (icantcodefyi)**
- #1: tie. #2: tie-ish, ours by a hair — cheese crust is rich and
  vivid; ours counters with the snow-melt image and salt snap.
- #3: OURS — cheese + hot honey is a known pairing; frozen-butter snow
  is a new technique. #4: OURS — cheese crust needs pan-frying and
  timing; ours is toast + grate + drizzle. #5: OURS (exact quantities).
- Verdict: ours wins, margin ~2.

**vs "Midnight Banana-Cinnamon Toast" (claire)**
- #1: tie. #2: OURS — banana-cinnamon is breakfast-comfort, not
  midnight-crave; charred edges + melting butter snow + salt reads
  hungrier. #3: OURS. #4: tie. #5: OURS.
- Verdict: ours wins, margin ~3.

### UJI verdict: PASS

Ours wins or ties every criterion against all five comparators and wins
outright on the gate-adjacent differentiators (#2 mouthwatering, #3
inventiveness, #5 detail). No comparator beats us on any single criterion.
The recipe passes the hard gate; proceed to bundle/check/submit.

### Changes made because of UJI

1. Dropped the early miso-honey draft idea — the field holds ~7 miso-honey
   and ~10 hot-honey entries; a miso-honey line would be the 8th copy of a
   crowd concept and lose #3 inventiveness by construction.
2. Added exact quantities to every step (20 g, 1 tsp, 2 minutes, four
   minutes) — per the 2026-12-01 recipe lesson: named technique + exact
   numbers at each step is what separates winners from generic claims.
3. Named the technique in the title and the first verb ("Snow-Butter",
   "Grate the frozen butter") so the twist is unmissable in a pairwise
   read — the judge compares two texts, not two dossiers.
4. Kept the text tight (431 chars): the tie-break after win rate is
   smaller text, then earlier receipt — length is a liability, not a virtue.
5. Kept the ingredient count at 3 (under the 4 cap) and the tool list at
   toaster + grater, so #1 and #4 cannot be lost on a technicality.

## Submission

- (to fill after submit) submission id, claim code, stage, check results.
