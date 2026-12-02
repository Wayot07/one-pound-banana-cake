// One-pound banana cake entry for the make.fun program/v1 contest.
// The script emits one fixed recipe as /output/entry.txt.
// The output never changes between runs: a single constant string,
// with no network call, no random value and no reading of the clock.
// Needs Node 22.18 or newer; the grader runs Node 22.23.4.
import { mkdirSync as makeDir, writeFileSync as saveFile } from "node:fs";
import { dirname as parentDir } from "node:path";

const RECIPE = `One Pound Banana Cake
Heat the oven to 350F (175C). Grease a 9x5 inch loaf tin and line the base.
Beat 1 lb (454 g) soft butter and 1 lb (454 g) sugar 3 min until pale and fluffy. Beat in 1 lb (454 g) eggs (about 8) one at a time. Mash 1 lb (454 g) very ripe bananas (3-4, black-spotted) with 1 tsp vanilla, then stir in. Fold in 1 lb (454 g) self-raising flour, 1 tsp baking soda and a pinch of salt; stop when no flour shows.
Bake 55-65 min until deep golden and a skewer comes out clean; the top should spring back. Cool 10 min in the tin, then on a rack.
Tender, buttery crumb, warm caramel-banana aroma, and deep ripe banana flavour in every slice.
Variations: 100 g dark chocolate chunks folded in; or 2 tbsp peanut butter swirled through the top.
Tips: black-spotted bananas, pale ones taste bland. Stop stirring once flour vanishes, or the crumb toughens. Bake on a low shelf so the centre rises evenly, not domed.`;

// The sealed scorer only accepts /output/entry.txt holding UTF-8 text
// from 1 to 1000 characters, with something more than blank space.
// The recipe above falls inside that window; anything outside it
// must never reach the file, so refuse loudly instead of writing.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe of ${RECIPE.length} chars breaks the 1-1000 gate`);
}

// OUTPUT_PATH is only a convenience for trying the program locally;
// under the grader the destination stays /output/entry.txt.
const target = process.env.OUTPUT_PATH ?? "/output/entry.txt";
makeDir(parentDir(target), { recursive: true });
saveFile(target, RECIPE, "utf8");
