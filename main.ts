import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Madam Moiselle, "inspired by" DIY recipe — an original recreation
// from the public notes only (the commercial formula is proprietary).
// Gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space.
//
// The recipe names all 14 public notes, grouped into the scent
// pyramid, with a millilitre share per group for a 30 ml batch,
// plus maceration steps and safety notes:
//   top: orange, mandarin, bergamot, orange blossom
//   heart: Turkish rose, jasmine, ylang ylang, mimosa
//   base: patchouli, white musk, vanilla, vetiver, tonka, opoponax
// Carrier: 21 ml perfumer's alcohol. Total: 21 + 3 + 2.5 + 3.5 = 30 ml.
const MAX_CHARS = 280;
const OUTPUT_DIR = process.env.ENTRY_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = "entry.txt";

const CARRIER_ML = 21;
const TOP_ML = 3;
const HEART_ML = 2.5;
const BASE_ML = 3.5;

const TOP_NOTES = "orange, mandarin, bergamot, orange blossom";
const HEART_NOTES = "Turkish rose, jasmine, ylang ylang, mimosa";
const BASE_NOTES = "patchouli, white musk, vanilla, vetiver, tonka, opoponax";

// One compact recipe text: proportions per group so the reader can
// follow the build at a glance, then shake, macerate, filter, and
// the safety line (skin patch test first, never use oils undiluted).
const ENTRY = [
  `Madam Moiselle: ${CARRIER_ML}ml alcohol.`,
  `Top ${TOP_ML}ml: ${TOP_NOTES}.`,
  `Heart ${HEART_ML}ml: ${HEART_NOTES}.`,
  `Base ${BASE_ML}ml: ${BASE_NOTES}.`,
  "Shake; macerate 4 weeks dark; filter.",
  "Patch-test; never undiluted.",
].join(" ");

const entryChars = [...ENTRY].length;
if (ENTRY.trim().length === 0 || entryChars < 1 || entryChars > MAX_CHARS) {
  throw new Error(
    `entry must be 1 to ${MAX_CHARS} characters, got ${entryChars}`,
  );
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), ENTRY, "utf8");
