// Best Excuse Wins — make.fun entry (Node 22, standard library only).
// Program writes one short line: the funniest excuse for missing a deadline,
// in a single sentence, to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "The deadline moved itself: my calendar synced to my smart fridge, which scheduled a software update for the exact hour the report was due.";

// Gate check (matches the competition rules): 1-140 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Excuse must be 1-140 characters, got ${LINE.length} chars.`);
}
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
console.log(`Wrote ${LINE.length}-character excuse to ${join(out, 'entry.txt')}`);
console.log('Gate: ' + LINE.length + ' chars, within the 1-140 limit.');
