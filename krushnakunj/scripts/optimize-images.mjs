// Generates optimized WebP siblings in public/photos without modifying originals.
// Writes src/content/webp-assets.json for <picture> serving in MediaImage.
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const PHOTOS_DIR = "public/photos";
const DOWNLOADED_PATH = "src/content/downloaded.json";
const WEBP_MANIFEST_PATH = "src/content/webp-assets.json";

const LOGO_FILES = new Set([
  "krushnakunj-resort-logo-transparent.png",
  "holiday-home-logo.png",
]);
const ICON_FILES = new Set([
  "bonfire.png",
  "cricket.png",
  "fishing.png",
  "garden.png",
  "homemade-food.png",
  "live-music.png",
  "parking.png",
  "play-area.png",
  "rain-dance.png",
  "wifi.png",
]);
const HERO_FILE = "resort-exterior-night.jpg";

const sanitizeName = (assetPath) =>
  assetPath.split("/").pop().replace(/[^A-Za-z0-9._-]/g, "_");

const toWebpName = (fileName) => fileName.replace(/\.(jpe?g|png|webp)$/i, ".webp");

async function main() {
  const downloaded = JSON.parse(await readFile(DOWNLOADED_PATH, "utf8"));
  const files = await readdir(PHOTOS_DIR);
  const byFile = new Map();

  let originalBytes = 0;
  let webpBytes = 0;
  let converted = 0;

  for (const file of files) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;
    const srcPath = path.join(PHOTOS_DIR, file);
    const srcStat = await stat(srcPath);
    const webpFile = toWebpName(file);
    const dstPath = path.join(PHOTOS_DIR, webpFile);

    const isLogo = LOGO_FILES.has(file);
    const isIcon = ICON_FILES.has(file);
    const isHero = file === HERO_FILE;

    const maxDim = isLogo ? 256 : isIcon ? 150 : isHero ? 1248 : 1200;
    const quality = isLogo ? 88 : isIcon ? 88 : isHero ? 78 : 76;

    const meta = await sharp(srcPath).metadata();
    const pipeline = sharp(srcPath).rotate();

    if ((meta.width ?? 0) > maxDim || (meta.height ?? 0) > maxDim) {
      pipeline.resize({ width: maxDim, height: maxDim, fit: "inside", withoutEnlargement: true });
    }

    await pipeline.webp({ quality, effort: 5 }).toFile(dstPath);
    const dstStat = await stat(dstPath);

    if (dstStat.size < srcStat.size) {
      originalBytes += srcStat.size;
      webpBytes += dstStat.size;
      byFile.set(file, webpFile);
      converted++;
    } else {
      originalBytes += srcStat.size;
      webpBytes += srcStat.size;
      // Keep original when WebP is not smaller
      const { unlink } = await import("node:fs/promises");
      await unlink(dstPath).catch(() => {});
    }
  }

  const webpAssetPaths = downloaded.filter((assetPath) => byFile.has(sanitizeName(assetPath)));
  await writeFile(WEBP_MANIFEST_PATH, JSON.stringify(webpAssetPaths, null, 2) + "\n");

  const origMB = (originalBytes / 1024 / 1024).toFixed(2);
  const webpMB = (webpBytes / 1024 / 1024).toFixed(2);
  const savedPct = originalBytes ? (((originalBytes - webpBytes) / originalBytes) * 100).toFixed(1) : "0";
  console.log(`WebP generated: ${converted} files | Originals: ${origMB} MB -> Served WebP: ${webpMB} MB (${savedPct}% smaller)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
