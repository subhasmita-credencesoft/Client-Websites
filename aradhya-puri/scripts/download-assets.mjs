import { readFile, stat } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('src/data/assets.manifest.json', root), 'utf8'));
const paths = new Set(Object.values(manifest));
for (const path of paths) {
  if (!/^\/images\/(photos|details)\/[\w-]+\.avif$/.test(path)) throw new Error('Invalid image path ' + path);
  const file = new URL('public' + path, root);
  if (!(await stat(file)).isFile()) throw new Error('Missing image ' + path);
  const bytes = await readFile(file);
  if (bytes.toString('ascii', 4, 12) !== 'ftypavif') throw new Error('Invalid AVIF ' + path);
}
console.log('Verified ' + paths.size + ' local AVIF files.');
