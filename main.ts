// Late Line, Big Laugh
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — the funniest excuse for being late to work — to entry.txt
// in the output directory, where the contest's sealed gate checks it is
// UTF-8 text of 1 to 140 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The excuse, picked from the eight candidates scored in CANDIDATES.md
// against the published judge brief. The brief ranks an on-subject,
// straight-faced excuse a boss might actually hear ahead of a general
// workplace joke, then rewards the sharpest twist inside the line itself.
// So the line is built in two beats: the apology anyone could say out loud,
// then the turn — an alarm clock in couples therapy that "respects
// boundaries" instead of ringing — which needs no explanation to land.
const LINE = [
  "Sorry I'm late — my alarm clock and I are in couples therapy,",
  "and this morning it chose to respect my boundaries instead of waking me.",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
