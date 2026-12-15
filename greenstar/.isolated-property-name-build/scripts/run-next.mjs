import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const nextBin = require.resolve('next/dist/bin/next');
const args = process.argv.slice(2);
const serverMode = args.includes('--server');
const nextArgs = args.filter((arg) => arg !== '--server');
const result = spawnSync(process.execPath, [nextBin, ...nextArgs], {
  cwd: root,
  env: { ...process.env, ...(serverMode ? { NEXT_OUTPUT_MODE: 'server' } : {}) },
  stdio: 'inherit',
});

if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
