// The Moon Finally Answers Back — entry program.
// Writes one line (<=240 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  'You keep howling at me like I owe you something. I am a rock. I have been a rock for four billion years. Your wishes are noted and will be ignored in the order received.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
