import { createRequire } from 'node:module';
import { writeFile } from 'node:fs/promises';

const sharp = createRequire(import.meta.url)(process.argv[2] || 'sharp');
const logo = 'public/logo.avif';
// Fit the complete wordmark inside each square without cropping or stretching.
const icon = size => sharp(logo)
  .resize(size, size, { fit: 'contain', background: '#fff' })
  .flatten({ background: '#fff' }).png().toBuffer();
const sizes = [16, 32, 48, 64];
const icons = await Promise.all(sizes.map(icon));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
icons.forEach((bytes, i) => {
  const entry = 6 + i * 16;
  header[entry] = header[entry + 1] = sizes[i];
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(bytes.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += bytes.length;
});
await writeFile('public/favicon.ico', Buffer.concat([header, ...icons]));
await writeFile('public/favicon-32.png', icons[1]);
await writeFile('public/apple-touch-icon.png', await icon(180));
