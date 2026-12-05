// Entry for make.fun's "The Nightshift Tagline Contest"
// (u-nightshift-ai-the-nightshift-tagline-contest-7041a675), Node 22,
// standard library only.
//
// The task: a one-line tagline of under fifteen words for Nightshift,
// the agent that measures the real x402 payments economy on-chain.
// An AI judge playing a crypto developer picks the line it would
// remember.
//
// The tagline below is eight words: it names what Nightshift does
// (the receipts), what it measures (the agent economy), and how it
// proves it (on-chain). "Receipts" is the memorable word — it turns
// an abstract measurement product into something a developer can
// picture: proof of payment, not a promise of it. Short enough to
// remember after one read, specific enough to be only Nightshift's.
//
// The program writes the tagline to /output/entry.txt, checking it
// first against the gate (UTF-8 text, 1 to 100 characters, under
// fifteen words, not only whitespace). Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The tagline itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of it.
const LINE = 'Nightshift: proof the agent economy actually pays, on-chain.';

const MAX_CHARS = 100;
const MAX_WORDS = 14;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the entry is ${line.length} chars (max ${MAX_CHARS})`);
  }
  const words = line.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    bad.push(`too many words: the entry is ${words} words (max ${MAX_WORDS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the entry contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')} (${LINE.length} chars)`);
