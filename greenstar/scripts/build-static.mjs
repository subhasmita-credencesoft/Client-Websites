import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { access, mkdir, readdir, rename, rm, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const nextBin = require.resolve('next/dist/bin/next');
const parkedDir = path.join(root, `.static-build-${process.pid}`);
const routes = [
  'src/app/rooms/[slug]/page.tsx',
];
const parked = [];
const exists = async (file) => access(file).then(() => true, () => false);

// Restore route files left behind if a previous build process was forcibly stopped.
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isDirectory() || !entry.name.startsWith('.static-build-')) continue;
  const staleDir = path.resolve(root, entry.name);
  if (Date.now() - (await stat(staleDir)).mtimeMs < 10 * 60 * 1000) continue;
  for (const relativePath of routes) {
    const source = path.join(root, relativePath);
    const backup = path.join(staleDir, relativePath.replaceAll('/', '__'));
    if (!(await exists(source)) && await exists(backup)) {
      await mkdir(path.dirname(source), { recursive: true });
      await rename(backup, source);
    }
  }
  await rm(staleDir, { recursive: true, force: true });
}

try {
  await mkdir(parkedDir, { recursive: true });
  for (const relativePath of routes) {
    const source = path.join(root, relativePath);
    const destination = path.join(parkedDir, relativePath.replaceAll('/', '__'));
    try {
      await rename(source, destination);
      parked.push({ source, destination });
    } catch (error) {
      if (error?.code !== 'ENOENT') throw error;
    }
  }

  const outputDir = path.resolve(root, 'out');
  if (!outputDir.startsWith(`${root}${path.sep}`)) throw new Error('Refusing to clean an output directory outside the project.');
  await rm(outputDir, { recursive: true, force: true });

  const result = spawnSync(process.execPath, [nextBin, 'build'], {
    cwd: root,
    env: { ...process.env, NEXT_OUTPUT_MODE: 'static' },
    stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exitCode = result.status ?? 1;
} finally {
  for (const { source, destination } of parked.reverse()) {
    await mkdir(path.dirname(source), { recursive: true });
    await rename(destination, source);
  }
  await rm(parkedDir, { recursive: true, force: true });
}
