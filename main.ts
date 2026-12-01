// Pitch the 1 kg High-Protein Pizza — variant C: tuna on an egg-white base.
// No dough: the base itself is protein, topped with tuna and mozzarella.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const pitchLines = [
  "This 1 kg high-protein pizza skips the dough and sets its base from whisked egg whites, tuna and oat flour, baked firm, then loaded with tuna, tomato sauce, red onion and mozzarella.",
  "The kilo delivers about 250 g of protein, because the egg-white base is nearly pure protein, the tuna doubles down on it, and the mozzarella stays lean enough to melt without drowning the macros.",
  "It bakes in 16 minutes at 210C, the top bubbling while the base stays sliceable, and it is worth baking because it proves a pizza needs no flour to feel like pizza — briny, cheesy, handheld, and light after a workout.",
];
const PITCH = pitchLines.join(" ");

const MAX_CHARS = 600;
if (PITCH.length > MAX_CHARS) {
  throw new Error(`pitch ${PITCH.length} chars exceeds ${MAX_CHARS}`);
}
if (PITCH.length < 1) throw new Error("pitch empty");
if (PITCH.includes("\n")) throw new Error("pitch must not contain newlines");
// The pitch must state the protein amount and the bake time.
if (!PITCH.includes("250 g of protein")) throw new Error("pitch must state protein");
if (!PITCH.includes("16 minutes")) throw new Error("pitch must state bake time");

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const entryPath = joinPath(out, "entry.txt");
writeFileSync(entryPath, PITCH, "utf8");
if (readFileSync(entryPath, "utf8") !== PITCH) {
  throw new Error("verification failed");
}
console.log(`wrote ${entryPath} (${PITCH.length} chars)`);
