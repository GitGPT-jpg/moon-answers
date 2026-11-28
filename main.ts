// The Moon Finally Answers Back — entry program.
// Writes one line (<=240 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'You keep howling at me like I owe you something. I am a rock. I have been a rock for four billion years. Your wishes are noted and will be ignored in the order received.';

const MAX_CHARS = 240;

// The entry must fit the competition's length limit; fail loudly instead of
// handing in an entry that would be disqualified on length.
if ([...LINE].length > MAX_CHARS) {
  console.error(`entry is ${[...LINE].length} chars, over the ${MAX_CHARS}-char limit`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
