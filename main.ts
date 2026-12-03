// Sell Sunscreen to a Vampire — make.fun entry
//
// The entry is one line of copy. This program assembles it from its
// three beats — the vampire's long history in the dark, the product,
// and the payoff that makes the purchase worth it — then writes it to
// /output/entry.txt, the path the grader reads.
//
// The output directory is created if missing and is never deleted:
// the grader mounts it, so removing it would fail the run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The three beats of the pitch, joined into a single line.
const BEATS: string[] = [
  "You've dodged the sun for 300 years",
  "one bottle of SPF 50",
  "you can finally sit through your granddaughter's noon wedding without bursting into flames.",
];

function buildLine(beats: string[]): string {
  const [history, product, payoff] = beats;
  return `${history} — ${product} and ${payoff}`;
}

function writeEntry(outputDir: string, line: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
writeEntry(outputDir, buildLine(BEATS));
