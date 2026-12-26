// One-Line Recipe for the Perfect Grilled Cheese Sandwich
//
// The whole entry is one cookable sentence, 200 characters or fewer.
// Mayo on the outsides browns more evenly than butter and never tears
// the bread; grated cheddar brings the bite and Gruyere the pull, with
// Dijon underneath to cut the richness. Frying low under a lid traps
// just enough steam to melt the centre before the crust over-browns,
// and the one-minute rest lets the cheese set so the corner-to-corner
// cut pulls instead of spilling. The guards below keep the line within
// the gate's limit and naming the bread and Dijon it depends on.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Mayo the outsides of thick sourdough edge-to-edge, fill with 1 cup grated sharp cheddar-Gruyere and Dijon, fry low under a lid 3 minutes a side till golden, rest 1 minute, then cut corner-to-corner.";

const entry = recipe + "\n";

if (entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, over the 200 limit`);
}
if (recipe.includes("\n") || recipe.trim().length === 0) {
  throw new Error("entry must be exactly one non-empty line");
}
if (!recipe.includes("sourdough") || !recipe.includes("Dijon")) {
  throw new Error("recipe must name its bread and its Dijon");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry + `(${entry.length}/200 characters)`);
