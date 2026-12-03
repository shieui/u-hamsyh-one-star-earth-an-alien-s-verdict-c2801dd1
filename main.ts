// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+, standard library only. Deterministic: the same bytes every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The advertised breakfast was lukewarm bean soup, served by a species that queues politely for everything except the lift. " +
  "One star: I waited forty minutes for a lift that arrived full of people apologising to each other, and I will not be returning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
