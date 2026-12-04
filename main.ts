import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Resolve the master next to the runner, even when invoked from another directory.
const master = new URL('entry.png', import.meta.url);
const directory = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const output = join(directory, 'entry.png');
mkdirSync(directory, { recursive: true });
copyFileSync(master, output);
