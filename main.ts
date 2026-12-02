// One Pack, One Seriously Upgraded Bowl — entry generator.
// Writes the recipe to /output/entry.txt (UTF-8, 1-1000 chars).
// Node 22+, stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

const TITLE = "MISO-BUTTER LIME NOODLES (ONE PACK)";

const INGREDIENTS = [
  "Broth boost: 1 tsp white miso, 15g butter, 1 tsp chilli crisp, 1 tsp lime juice, 1/2 tsp sugar.",
  "Protein: 60g sliced mushrooms, fried 3 min, medium-high.",
  "Vegetables: 40g shredded cabbage, 2 spring onions, sliced.",
  "Egg: 1 egg, soft-boiled 6 min, halved.",
  "Toppings: 1 tsp sesame seeds, 1 tsp fried garlic.",
];

const STEPS = [
  "1. Boil 500ml water; cook 1 pack noodles 2 min on high; drain, keep 120ml.",
  "2. Melt butter on medium; fry mushrooms 3 min until browned.",
  "3. Whisk miso, chilli crisp, sugar, lime juice into the 120ml hot water.",
  "4. Pour the broth into the pan; toss noodles in 1 min on low; add cabbage and spring onions.",
  "5. Top with the halved egg, sesame and fried garlic.",
];

const VARIATIONS =
  "Variations: (1) Swap mushrooms for 60g chicken; add 1 tsp peanut butter. (2) Swap lime for rice vinegar and add 30g kimchi.";

const TIPS =
  "Tips: (1) The 120ml noodle water's starch makes broth cling. (2) Add lime juice off the heat so it stays bright. (3) Eat at once — noodles go soggy in 5 minutes.";

function buildRecipe(): string {
  return [TITLE, "", ...INGREDIENTS, "", ...STEPS, "", VARIATIONS, "", TIPS, ""].join("\n");
}

function validate(recipe: string): void {
  if (recipe.length < 1 || recipe.length > 1000) {
    throw new Error(`Recipe must be 1-1000 chars, got ${recipe.length}`);
  }
  for (const section of ["Broth boost:", "Protein:", "Vegetables:", "Egg:", "Toppings:", "Variations:", "Tips:"]) {
    if (!recipe.includes(section)) throw new Error(`Missing section: ${section}`);
  }
  const packs = (recipe.match(/1 pack/g) ?? []).length;
  if (packs !== 1) throw new Error(`Recipe must use exactly one pack, found ${packs}`);
  const variations = (recipe.match(/\(\d\)/g) ?? []).length;
  if (variations !== 5) throw new Error(`Expected 2 variations + 3 tips (5 numbered items), found ${variations}`);
  if (!/soft-boiled 6 min/.test(recipe)) throw new Error("Egg step must give an exact time");
}

const recipe = buildRecipe();
validate(recipe);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, recipe, "utf8");
console.log(`Wrote ${OUTPUT_PATH} (${recipe.length} chars)`);
