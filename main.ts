// The Best Meal You Ever Had — entry composer.
//
// The program composes one single sentence (at most 200 characters) about
// the best meal its author ever had, scores a small bench of hand-written
// candidate memories for concreteness, and writes the best fitting one to
// /output/entry.txt. Deterministic: the same sentence comes out every run,
// so both grading runs agree.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { bench, pickBest } from "./meal.ts";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const MAX_CHARS = 200;

function verify(path: string): void {
  // Re-read what we just wrote: the gate refuses anything over the cap,
  // blank, or split across sentences, so refuse to exit dirty ourselves.
  const text = readFileSync(path, "utf8").trim();
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, cap is ${MAX_CHARS}`);
  }
  if ((text.match(/[.!?]/g) ?? []).length !== 1) {
    throw new Error("entry is not exactly one sentence");
  }
}

function main(): void {
  const sentence = pickBest(bench, MAX_CHARS);
  if (sentence === null) {
    throw new Error("no candidate sentence fits the 200-character cap");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  const path = join(OUT_DIR, "entry.txt");
  writeFileSync(path, sentence + "\n", "utf8");
  verify(path);
}

main();
