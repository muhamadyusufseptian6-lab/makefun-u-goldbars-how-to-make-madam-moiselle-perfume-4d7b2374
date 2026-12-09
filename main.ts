// How to Make Madam Moiselle Perfume — make.fun entry.
// Writes one short DIY recipe (278 chars) to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node stdlib only, deterministic, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  // Drops split by layer in the order listed: 12 top, 10 heart, 8 base.
  "Madam Moiselle DIY: top orange, mandarin, bergamot, orange blossom; " +
  "heart Turkish rose, jasmine, ylang-ylang, mimosa; base patchouli, " +
  "white musk, vanilla, vetiver, tonka, opoponax. 12-10-8 drops, 30ml " +
  "alcohol, macerate 14 days. Patch-test; flammable. Vanilla-musk till midnight.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Gate guard: the kit accepts 1 to 280 characters of non-whitespace text.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  console.error(`entry is ${ENTRY.length} chars, outside the 1-280 gate`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
