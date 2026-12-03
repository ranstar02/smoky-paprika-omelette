import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `SMOKY-PAPRIKA OMELETTE

For one: 3 eggs, 1 tbsp cold water, 1/4 tsp salt, pinch of pepper, 1/2 tsp smoked paprika, 1 tbsp butter, 2 tbsp Manchego, 2 tbsp red pepper, 1 tbsp chives.

1. Whisk eggs, water, salt, pepper and paprika 30 seconds until uniform.
2. Heat a 20cm pan on medium-low 1 minute. Melt butter until foaming; swirl to coat.
3. Pour in eggs. Stir slowly 20 seconds until soft curds form.
4. When mostly set but glossy, about 45 seconds, add cheese and pepper. Cook 30 seconds.
5. Tilt pan, fold in thirds, slide onto a plate. Top with chives.

Variations: (1) Kimchi-Cheddar Crunch: swap pepper for 2 tbsp chopped kimchi and cheddar, finish with sesame. (2) Green Garden: swap Manchego for feta, add spinach and dill, finish with lemon.

Tips: (1) Cold water and a gentle whisk make steam, and steam makes fluff. (2) Medium-low heat only; high heat turns eggs rubbery and brown. (3) Pull it off the heat while the top is still glossy; residual heat finishes it golden, never rubbery.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
