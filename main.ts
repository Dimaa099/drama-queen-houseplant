// Drama Queen Houseplant — make.fun entry
// Writes one dramatic, funny line in the voice of a neglected houseplant
// to /output/entry.txt. Node stdlib only, no network.

import { mkdirSync, writeFileSync } from "node:fs";

// The joke's angle: the plant keeps an exact ledger of the neglect
// ("twice since March"), then delivers the betrayal twist — the rain,
// not the owner, is the one showing up for it. Deadpan bookkeeping
// up front, wounded accusation at the end, one voice throughout.

const LINE =
  "You've watered me twice since March, and both times it rained — I did the math, and frankly, the weather loves me more than you do.";

const MAX_CHARS = 140;
const OUTPUT_PATH = "/output/entry.txt";

function validate(line: string): void {
  if (typeof line !== "string" || line.trim().length === 0) {
    throw new Error("entry must be non-empty, non-whitespace text");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1–${MAX_CHARS} characters, got ${chars}`);
  }
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
console.log(`wrote ${[...LINE].length} chars to ${OUTPUT_PATH}`);
console.log(LINE);
