// Boost X entrypoint (Node 22, stdlib only).
// The scored artefact is the set of X posts listed in POSTS.json; this
// program's only job is to hand that file to the grader unchanged by
// copying it from the repository root into the output directory.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`failed to copy POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}
