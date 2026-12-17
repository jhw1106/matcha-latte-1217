// The Perfect Iced Matcha Latte in Grams — make.fun entry program.
// Node standard library only. Writes one short recipe (under 500
// characters) to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// The recipe is built around a 1 : 15 : 45 matcha-to-water-to-milk
// ratio by weight, which is the balance most home drinkers land on:
// enough ceremonial matcha to taste vivid and sweet rather than
// grassy-bitter, just enough warm water to whisk it into a glossy
// concentrate, and cold milk that carries it without drowning it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Perfect Iced Matcha Latte (350 g glass)
4 g ceremonial matcha, 60 g water at 75°C, 180 g cold milk, 12 g honey, 90 g ice.
1. Sift matcha into a bowl, add water, whisk in a fast W motion for 20 seconds until glossy with fine foam.
2. Stir honey into the milk. Fill the glass with ice, pour the milk over it.
3. Pour matcha slowly over the back of a spoon so it layers green on white. Stir once, sip.
Tip: water over 80°C turns matcha bitter; 75°C keeps it sweet and vivid green.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
console.log(`Wrote ${recipe.length} characters to ${join(outDir, 'entry.txt')}`);
