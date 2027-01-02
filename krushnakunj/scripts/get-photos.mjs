// Copies every photo from the old website into public/photos. Runs before "dev" and "build".
import { mkdir, readFile, writeFile, access } from "node:fs/promises";

const BASE = process.env.PHOTO_BASE ?? "https://krushnakunjholidaysnagaonalibag.com/wp-content/uploads/";
if (process.env.SKIP_PHOTOS) process.exit(0);

const photos = JSON.parse(await readFile("src/content/photos.json", "utf8"));
const sources = JSON.parse(await readFile("src/content/photo-sources.json", "utf8"));
const collectPaths = (value) => {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(collectPaths);
  if (value && typeof value === "object") return Object.values(value).flatMap(collectPaths);
  return [];
};
const all = [...new Set(collectPaths(photos))];
const name = (p) => p.split("/").pop().replace(/[^A-Za-z0-9._-]/g, "_");
await mkdir("public/photos", { recursive: true });

// The listed files are partly small thumbnails. Try the full-size upload first, then the listed file.
const candidates = (path) => {
  const file = path.split("/").pop();
  const full = file.replace(/-q[a-z0-9]{40,}(?=\.\w+$)/, "").replace(/-\d+x\d+(?=\.\w+$)/, "");
  if (full === file || path.includes("/icons/") || /-150x150\./.test(file)) return [path];
  const names = [...new Set([full, full.replace(/-e\d{13}(?=\.\w+$)/, "")])];
  return [...names.flatMap((n) => [`2024/03/${n}`, `2024/04/${n}`]), path];
};

async function get(path) {
  const res = await fetch(BASE + encodeURI(path), {
    headers: { "User-Agent": "Mozilla/5.0", Referer: new URL("/", BASE).href },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

const done = [], failed = [];
for (const path of all) {
  const file = `public/photos/${name(path)}`;
  try { await access(file); done.push(path); continue; } catch {}
  let error;
  for (const source of candidates(sources[path] ?? path)) {
    try {
      await writeFile(file, await get(source));
      done.push(path);
      error = undefined;
      break;
    } catch (e) {
      error = e;
    }
  }
  if (error) failed.push(`${path} (${error.message})`);
}
await writeFile("src/content/downloaded.json", JSON.stringify(done, null, 2) + "\n");
console.log(`Photos saved: ${done.length} of ${all.length}`);
if (failed.length) console.log("Not downloaded:\n  " + failed.join("\n  "));
