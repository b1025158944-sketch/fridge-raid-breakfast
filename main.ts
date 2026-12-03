// Fridge Raid Breakfast entrypoint (Node 22, no dependencies, no network).
//
// Writes one recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The text is fixed and deterministic: the recipe was drafted, cooked through
// mentally (timing, amounts, protein math, step order) and tightened by hand,
// and this program simply emits exactly that text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `The Golden Fridge-Raid Scramble

One pan, ten minutes, about 35 g of protein. The breakfast a tired student actually cooks.

Ingredients (1 serving)
- 2 large eggs
- 40 g grated cheddar
- 100 g Greek yogurt
- 1 slice of bread
- A handful of frozen spinach (about 50 g)
- 1 tsp butter or oil, salt, pepper, a pinch of chilli flakes

Steps
1. Melt the butter in a pan over medium heat. Add the spinach; cook 2 minutes until wilted and dry.
2. While it cooks, beat the eggs with a pinch of salt and pepper.
3. Pour in the eggs. Stir slowly about 2 minutes until just set and creamy, then fold in the cheddar.
4. Toast the bread while the eggs cook - no extra time.
5. Pile the eggs on the toast, top with yogurt and chilli flakes. Eat straight away.

Protein: about 35 g per serving (eggs ~12 g, cheddar ~10 g, yogurt ~10 g, bread ~3 g). Washing-up: one pan, one fork, one plate.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} characters) to ${outDir}`);
