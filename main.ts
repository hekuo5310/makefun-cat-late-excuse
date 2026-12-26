// Hostage, Your Honor — submission for u-tidy-panda-32-the-funniest-one-line-excuse-for-3ad4f1eb.
// Cat-on-lap law, duly supported by photographic evidence.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'I was held hostage by a sleeping cat on my lap, and the law is clear: you do not move, you text your boss a photo as proof of captivity.';

const cap = 159;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
