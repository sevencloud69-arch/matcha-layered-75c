// MATCHA, LAYERED — iced matcha latte in grams. Mock-judge winner A, fixed:
// honey dissolves in the warm matcha, not in cold milk.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "Iced matcha latte (1 glass): 4g ceremonial matcha, 60g water at 75°C, 180g cold milk, 12g honey, 120g ice.",
  "1. Sift matcha, add water, whisk in a fast M shape 20 seconds until foamy; stir in honey while warm.",
  "2. Pour cold milk over ice in a tall glass.",
  "3. Pour matcha slowly over the back of a spoon so it layers on top; stir before drinking.",
  "Tip: water above 80°C turns matcha bitter; 75°C keeps it sweet and bright green.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote ${recipe.length} chars to entry.txt`);
