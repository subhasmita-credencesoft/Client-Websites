import { createRequire } from 'node:module';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const sharp = createRequire(import.meta.url)(process.argv[2] || 'sharp');
const images = fileURLToPath(new URL('../public/images/', import.meta.url));
const files = (await readdir(images, { recursive: true })).filter(name =>
  name.endsWith('.avif') && !name.startsWith('thumbs' + path.sep) &&
  (name.startsWith('greenstar-avif' + path.sep) || !name.includes(path.sep))
);
sharp.concurrency(2);
async function worker() {
  while (files.length) {
    const name = files.pop();
    const target = path.join(images, 'thumbs', name);
    await mkdir(path.dirname(target), { recursive: true });
    await sharp(path.join(images, name)).resize(560, 560, { fit: 'inside', withoutEnlargement: true })
      .avif({ quality: 48, effort: 3 }).toFile(target);
  }
}
await Promise.all([worker(), worker()]);
