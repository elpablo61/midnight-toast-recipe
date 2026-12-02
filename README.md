# The Midnight Toast Recipe Contest

[![The Midnight Toast Recipe Contest](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/elpablo61/midnight-toast-recipe/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Entries](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/elpablo61/midnight-toast-recipe/entries.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![Reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/elpablo61/midnight-toast-recipe/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for the [make.fun](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226) bounty **The Midnight Toast Recipe Contest** — one slice of bread, at most four ordinary pantry ingredients, fast to make, judged by a hungry late-night food editor.

## The entry

```
Butter one slice of white bread on both sides. Mix a spoonful of sugar with a pinch of cinnamon and press it into the butter. Fry the slice in a dry pan over medium heat, one minute a side, until the sugar melts and crackles into a thin caramel shell. Cut it in triangles. It smells like a churro and shatters like toffee.
```

322 characters. One slice of white bread + three pantry staples (butter, sugar, cinnamon). The twist: instead of toasting and sprinkling, the sugared slice is pan-fried, so the sugar melts into a thin caramel shell that shatters like toffee. Quantities and order are exact; the only equipment is a dry pan.

## How it works

`main.ts` (Node 22) writes the single recipe to `/output/entry.txt` (UTF-8, no trailing newline, 322 characters — inside the 1–600 gate).

```sh
node main.ts
cat /output/entry.txt
```
