import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { cp, mkdtemp, rename, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const nextBin = createRequire(import.meta.url).resolve('next/dist/bin/next');
const stage = await mkdtemp(path.join(root, '.static-build-'));
const current = path.join(root, 'out');
const previous = path.join(stage, 'previous');
const candidate = path.join(stage, 'out');
let preserve = false;

function run(args) {
  const result = spawnSync(process.execPath, args, {
    cwd: stage, stdio: 'inherit',
    env: { ...process.env, NEXT_OUTPUT_MODE: 'static', NEXT_DIST_DIR: '.next' },
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error('Static build or validation failed. Existing export retained.');
}

try {
  // Next can share dependencies via the parent, but must not share the dev cache.
  for (const name of ['src', 'public', 'package.json', 'next.config.mjs', 'tsconfig.json', 'next-env.d.ts',
    '.eslintrc.json', '.env', '.env.local', '.env.production', '.env.production.local']) {
    try {
      await cp(path.join(root, name), path.join(stage, name), { recursive: true });
    } catch (error) {
      if (!name.startsWith('.env') || error.code !== 'ENOENT') throw error;
    }
  }
  // The old dynamic route is served by the Hostinger redirect.
  await rm(path.join(stage, 'src/app/rooms/[slug]/page.tsx'), { force: true });
  run([nextBin, 'build']);
  run([path.join(root, 'scripts/check-hostinger.mjs'), candidate]);

  let hadPrevious = false;
  try {
    await rename(current, previous);
    hadPrevious = true;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  try {
    await rename(candidate, current);
  } catch (error) {
    if (hadPrevious) {
      preserve = true;
      await rename(previous, current);
      preserve = false;
    }
    throw error;
  }
} finally {
  if (!preserve) await rm(stage, { recursive: true, force: true, maxRetries: 3 });
  else console.error('Restore the previous export from', previous);
}
