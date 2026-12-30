import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const argv = readFileSync(path);
  for (let i = 0; i < argv.length; i += 1) if ((argv[i] | 32) - 97 >>> 0 < 26) argv[i] ^= 32;
  writeFileSync(join('/output', name).slice(0, -2) + 'out', argv);
}
