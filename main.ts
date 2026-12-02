// make.fun — The Midnight Toast Recipe Contest (u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
// Finisher revisions: header comment + empty-entry guard + 600-char gate + length-reporting error. Output is byte-identical to the builder's V3.
import { writeFileSync, mkdirSync } from "node:fs";

// The Midnight Toast Recipe Contest — winning recipe (V3, 322 chars).
// One slice of white bread + 3 pantry staples (butter, sugar, cinnamon).
// Twist: the sugared slice is pan-fried into a thin caramel shell.
const recipe =
  "Butter one slice of white bread on both sides. Mix a spoonful of sugar with a pinch of cinnamon and press it into the butter. Fry the slice in a dry pan over medium heat, one minute a side, until the sugar melts and crackles into a thin caramel shell. Cut it in triangles. It smells like a churro and shatters like toffee.";

// Guard: refuse an empty entry so a blank program can never submit.
if (!recipe || recipe.trim().length === 0) {
  throw new Error("empty toast recipe — refusing to write a blank entry");
}
// Gate: the contest allows 1–600 characters. Report the actual length when it trips.
if (recipe.length > 600) {
  throw new Error(`toast recipe is ${recipe.length} chars — exceeds the 600-character gate`);
}
// Keep the destination in one place so the guard and the writer never drift apart.
const entryPath = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(entryPath, recipe, "utf8");
