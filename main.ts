// One slice, four pantry staples, yolk doing the sauce work.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const recipe = `Spam Musubi Midnight Toast
1 thick slice milk bread. Ingredients: 2 slices Spam, 1 egg, 1 tbsp Japanese mayonnaise, 1 tsp furikake. Fry Spam 2 minutes per side until mahogany and crisp at the edges. Toast the bread in the Spam fat. Fry the egg sunny-side up, whites set and yolk glossy. Spread mayonnaise on the toast, lay on the Spam, crown with the egg, shower furikake last. Cut through so the yolk floods the salty, crisp Spam and soft, sweet crumb.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe);
chmodSync("/output/entry.txt", 0o644);
