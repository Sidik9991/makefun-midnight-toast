// The Midnight Toast Recipe Contest — u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// Node 22, no dependencies. Candidate toast recipes live here as data;
// each is scored 0-2 on the judge's criteria, the best total wins at runtime,
// and the winner is written to /output/entry.txt and re-validated.
//
// The judge (a hungry late-night food editor) weighs, most important first:
//   1. genuine — a real toast recipe on ONE slice of bread, at most four
//      ordinary pantry ingredients (loses to any recipe that keeps to that)
//   2. mouthwatering — flavours, textures and a finishing touch described so
//      vividly a reader wants to make it right away
//   3. inventive — a surprising combination or twist that still fits the
//      brief and the pantry
//   4. beginner friendly — quick, first-time-cook steps, no special equipment
//   5. detail — quantities and order of steps so the toast comes out right
// Weights 5/4/3/2/1, scores 0-2, maximum total 30.
//
// Recipe notes: the live field (49 entries at build time) is saturated with
// hot-honey and miso-honey variants (12+ by title), so every candidate here
// leads with a different twist. The winning technique is named in the title
// so the judge cannot miss it in a pairwise read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  title: string;
  // 0-2 per criterion, in the judge's priority order:
  // genuine, mouthwatering, inventive, beginner-friendly, detail
  scores: [number, number, number, number, number];
}

const WEIGHTS = [5, 4, 3, 2, 1] as const;
const MAX_TOTAL = 2 * (5 + 4 + 3 + 2 + 1);

const CANDIDATES: Candidate[] = [
  {
    line: "Midnight Snow-Butter Toast. One thick slice of sourdough, 20 g salted butter frozen solid, 1 tsp runny honey, a pinch of flaky sea salt. Toast the bread 2 minutes, until the edges char. Grate the frozen butter straight over the hot slice — it falls like snow and melts into ribbons in the crumb. Zigzag the honey over the top, scatter the salt. Cold butter, hot toast, sweet honey, one salty snap: four minutes, one grater to wash.",
    title: "Snow-Butter Toast",
    scores: [2, 2, 2, 2, 2],
  },
  {
    line: "Midnight Pan-Fried Honey Toast. One thick slice of white bread, 20 g salted butter, 1 tsp honey, a pinch of cinnamon. Butter the slice edge to edge, lay it butter-side down in a dry pan over medium heat, 45 seconds until the underside turns deep gold and crisp. Flip, 20 seconds more. Drizzle the honey, dust the cinnamon. It eats like a grilled cheese with no cheese — all crunch, no waiting.",
    title: "Pan-Fried Honey Toast",
    scores: [2, 2, 1, 2, 2],
  },
  {
    line: "Midnight Chocolate-Snow Toast. One thick slice of brioche, 15 g salted butter, 2 squares dark chocolate frozen, a pinch of flaky salt. Toast the brioche 2 minutes until golden. Butter it while it steams, then grate the frozen chocolate over the top like snow — it melts into dark ribbons. Finish with the salt. Hot butter, cold chocolate, one salty snap: a midnight pain au chocolat with no baking.",
    title: "Chocolate-Snow Toast",
    // Same grated-frozen trick as the winner, applied to chocolate: derivative.
    scores: [2, 2, 1, 2, 2],
  },
  {
    line: "Midnight Peanut-Chilli Toast. One thick slice of white bread, 1 tbsp crunchy peanut butter, 1 tsp honey, a pinch of chilli flakes. Toast the bread dark gold, 2 minutes. Spread the peanut butter thick while the slice is still steaming so it softens at the edges. Zigzag the honey, scatter the chilli. Sweet, salty, then heat at the back of your throat — three minutes, one knife to wash.",
    title: "Peanut-Chilli Toast",
    scores: [2, 2, 1, 2, 2],
  },
  {
    line: "Midnight Cinnamon-Sugar Toast. One thick slice of white bread, 15 g salted butter, 1 tsp sugar, half a tsp cinnamon. Mix the sugar and cinnamon. Toast the bread 2 minutes, butter it while it steams, then shower the cinnamon sugar over the top and press it in with the back of a spoon. The butter melts the sugar into a crackly glaze. Four minutes, and it tastes like the middle of a cinnamon roll.",
    title: "Cinnamon-Sugar Toast",
    scores: [2, 1, 1, 2, 2],
  },
  {
    line: "Midnight Burnt-Honey Lemon Toast. One thick slice of sourdough, 1 tsp honey, 1 tsp lemon juice, 10 g salted butter. Toast the bread until the edges char, 2 minutes. Butter it, drizzle the honey, squeeze the lemon over the top. The lemon cuts the honey's sweetness and the char tastes like campfire. Three minutes, one spoon to wash.",
    title: "Burnt-Honey Lemon Toast",
    // Pleasant, but the field already holds several hot-honey lemon entries.
    scores: [2, 2, 1, 2, 2],
  },
  // Pass 2 challengers (written later, re-judged against the pass-1 field).
  {
    line: "Midnight Soy-Honey Toast. One thick slice of white bread, 15 g salted butter, 1 tsp honey, half a tsp soy sauce. Toast the bread 2 minutes, butter it while it steams. Stir the honey and soy together, drizzle over the top. The soy turns the honey dark and savoury, like the glaze on a yakitori skewer — sweet first, salty second. Three minutes, one spoon to wash.",
    title: "Soy-Honey Toast",
    // Inventive glaze, but soy sauce on toast is a harder sell at midnight
    // than honey-butter-salt: mouthwatering drops a point.
    scores: [2, 1, 2, 2, 2],
  },
  {
    line: "Midnight Jam-Snow Toast. One thick slice of white bread, 1 tbsp strawberry jam frozen in a spoon, 15 g salted butter, a pinch of flaky salt. Toast the bread 2 minutes, butter it while it steams, then spoon the frozen jam over the top — it melts slowly into cold pink ribbons against the hot butter. Salt on top. Hot, cold, sweet, salty: four minutes, one spoon to wash.",
    title: "Jam-Snow Toast",
    // Same frozen-grated trick as the winner, applied to jam: derivative.
    scores: [2, 2, 1, 2, 2],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

const ranked = [...CANDIDATES].sort((a, b) => total(b) - total(a));
for (const c of ranked) {
  console.log(`${total(c)}/${MAX_TOTAL}  [${c.scores.join(",")}]  "${c.title}"`);
}

const winner = ranked[0];
console.log(`\nWinner: "${winner.title}" — ${total(winner)}/${MAX_TOTAL}`);

// Gate: /output/entry.txt must be UTF-8 text, 1-600 chars, not only whitespace.
// Shrink-to-fit, never fail on content: the winner is already inside the cap;
// if a future edit ever exceeded it, this would trim at a sentence boundary.
function shrinkToFit(text: string, max: number): string {
  if ([...text].length <= max) return text;
  const sentences = text.split(/(?<=[.!])\s+/);
  let out = "";
  for (const s of sentences) {
    const next = out ? `${out} ${s}` : s;
    if ([...next].length > max) break;
    out = next;
  }
  return out || text.slice(0, max);
}

const entry = shrinkToFit(winner.line, 600);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
const chars = [...back].length;
if (back !== entry) throw new Error("FAIL: entry.txt differs from the winning line");
if (back.trim().length === 0) throw new Error("FAIL: entry is blank");
if (chars < 1 || chars > 600) throw new Error(`FAIL: entry is ${chars} chars, gate is 1-600`);
console.log(`gate OK: ${chars} chars, ${Buffer.byteLength(back, "utf8")} bytes (gate 1-600 chars)`);
