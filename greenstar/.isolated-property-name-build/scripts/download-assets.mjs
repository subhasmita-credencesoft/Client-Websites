#!/usr/bin/env node
/**
 * Downloads every image listed in src/data/assets.manifest.json into
 * public/images/<key>.<ext>. The site serves these files locally.
 *
 *   npm run assets
 */
import { mkdir, writeFile, access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await readFile(path.join(root, 'src/data/assets.manifest.json'), 'utf8'));
const outDir = path.join(root, 'public', 'images');
await mkdir(outDir, { recursive: true });

const exists = (p) => access(p).then(() => true, () => false);

const jobs = [];
for (const [key, { src, file }] of Object.entries(manifest.assets)) {
  if (!src || file) continue;
  const ext = (src.match(/\.(jpe?g|png|webp)$/i)?.[1] ?? 'jpg').toLowerCase();
  jobs.push({ key, url: src, name: `${key}.${ext}` });
}

let done = 0;
const failed = [];

async function run({ url, name }) {
  const target = path.join(outDir, name);
  if (await exists(target)) {
    done++;
    return;
  }
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await writeFile(target, Buffer.from(await res.arrayBuffer()));
      done++;
      console.log(`  ✓ [${done}/${jobs.length}] ${name}`);
      return;
    } catch (err) {
      if (attempt === 3) {
        failed.push(`${name} (${err.message})`);
        console.log(`  ✗ ${name}: ${err.message}`);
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
  console.error('Re-run `npm run assets` to retry the failed downloads.');
  process.exit(1);
}

console.log('\nAll images saved. Restart `npm run dev` / rebuild to use them.');
