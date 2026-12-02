// One Pound, One Perfect Banana Cake — make.fun program/v1 entry.
// The program writes the complete recipe text to /output/entry.txt.
// Deterministic by construction: one fixed string, no network access,
// no randomness, no clock or environment input beyond the output path.
// Runs on Node 22.18+ (native TypeScript stripping); the grader runs Node 22.23.4.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `One-Pound Banana Cake
Heat oven to 350F (175C). Grease and line a 9x5-in loaf pan.
Cream 1 lb (454 g) soft butter with 1 lb (454 g) sugar 3 min until pale and fluffy. Beat in 1 lb (454 g) eggs (about 8), one at a time. Mash 1 lb (454 g) very ripe bananas (3-4, black-spotted) with 1 tsp vanilla; stir in. Fold in 1 lb (454 g) self-raising flour, 1 tsp baking soda and a pinch of salt - stop as soon as no flour shows.
Bake 55-65 min until deep golden; a skewer comes out clean and the top springs back. Cool 10 min in the pan, then on a rack.
The crumb is buttery-soft and moist, the kitchen smells of caramelised banana, and every bite tastes of ripe banana, not just sweetness.
Variations: fold in 100 g dark chocolate chunks; or swirl 2 tbsp peanut butter through the batter before baking.
Tips: use black-spotted bananas - greener ones taste bland. Stop mixing once the flour disappears, or the cake turns tough. Bake low in the oven so the centre rises evenly instead of doming and cracking.`;

// Built-in gate check, mirroring the sealed scorer: /output/entry.txt must
// be UTF-8 text of 1 to 1000 characters, not only whitespace.
// This recipe is 996 characters.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe length ${RECIPE.length} fails the 1-1000 char gate`);
}

// OUTPUT_PATH is a local-testing override only; the grader runs with the
// default, /output/entry.txt.
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
