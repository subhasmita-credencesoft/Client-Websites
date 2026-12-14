#!/usr/bin/env node
/**
 * Downloads every image listed in src/data/assets.manifest.json into
 * public/images/<key>-<width>.webp, then enables local serving by writing
 * NEXT_PUBLIC_LOCAL_ASSETS=1 into .env.local (unless it is already set).
 *
 *   npm run assets
 */
import { mkdir, writeFile, access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(path.join(root, 'src/infrastructure/assets/assets.manifest.json'), 'utf8'));
const outDir = path.join(root, 'public', 'images');
await mkdir(outDir, { recursive: true });

const exists = (p) => access(p).then(() => true, () => false);
const urlFor = (file, w) =>
  `${manifest.proxy}${encodeURIComponent(manifest.cdn + file)}&w=${w}&q=85`;

const jobs = [];
for (const [key, { file, widths }] of Object.entries(manifest.assets)) {
  for (const w of widths) jobs.push({ key, file, w });
}

let done = 0;
const failed = [];

async function run({ key, file, w }) {
  const target = path.join(outDir, `${key}-${w}.webp`);
  if (await exists(target)) {
    done++;
    return;
  }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(urlFor(file, w));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await writeFile(target, Buffer.from(await res.arrayBuffer()));
      done++;
      console.log(`  ✓ [${done}/${jobs.length}] ${key}-${w}.webp`);
      return;
    } catch (err) {
      if (attempt === 3) {
        failed.push(`${key}-${w} (${err.message})`);
        console.log(`  ✗ ${key}-${w}: ${err.message}`);
      } else {
        await new Promise((r) => setTimeout(r, 600 * attempt));
      }
    }
  }
}

console.log(`Downloading ${jobs.length} images into public/images ...`);
const queue = [...jobs];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) await run(queue.shift());
  }),
);

if (failed.length) {
  console.error(`\n${failed.length} download(s) failed:\n - ${failed.join('\n - ')}`);
  console.error('Re-run `npm run assets` to retry. The site keeps using the CDN URLs until all succeed.');
  process.exit(1);
}

const envPath = path.join(root, '.env.local');
let env = (await exists(envPath)) ? await readFile(envPath, 'utf8') : '';
if (!/^NEXT_PUBLIC_LOCAL_ASSETS=/m.test(env)) {
  env += (env && !env.endsWith('\n') ? '\n' : '') + 'NEXT_PUBLIC_LOCAL_ASSETS=1\n';
  await writeFile(envPath, env);
}
console.log('\nAll images saved. Local serving enabled (.env.local). Restart `npm run dev` / rebuild.');
