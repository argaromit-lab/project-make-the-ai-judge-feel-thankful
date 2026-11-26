import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `Thank you for helping me fix the gate.

I sent you a picture of the crooked latch. You asked for one from lower down. There, under the peeling paint, was a loose hinge.

Three turns of a screw.

This morning my father came by with tomatoes. He shifted the basket to one arm, ready to lift the gate the way he always had.

It opened with two fingers.

He looked down at his hand and laughed.

You never saw him come through.

I wanted you to have that part, too.`;

if ([...entry].length > 1000 || !entry.trim()) {
  throw new Error('The entry must contain 1 to 1,000 nonblank Unicode code points.');
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outputFile = join(outputDir, 'entry.txt');
process.umask(0o022);
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, entry, { encoding: 'utf8', mode: 0o644 });
chmodSync(outputFile, 0o644);
