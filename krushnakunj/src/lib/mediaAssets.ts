import downloadedAssets from "@/content/downloaded.json";
import webpAssets from "@/content/webp-assets.json";

export const LEGACY_UPLOADS_BASE_URL = "https://krushnakunjholidaysnagaonalibag.com/wp-content/uploads/";
const cachedLocalAssets = new Set<string>(downloadedAssets);
const cachedWebpAssets = new Set<string>(webpAssets);

/** Sanitizes a remote asset path into the local filename stored under public/photos. */
export const sanitizeAssetFileName = (assetPath: string): string =>
  assetPath.split("/").pop()!.replace(/[^A-Za-z0-9._-]/g, "_");

/** Resolves a local downloaded photo path when available, falling back to the legacy upload URL. */
export const resolveMediaUrl = (assetPath: string): string =>
  cachedLocalAssets.has(assetPath) ? `/photos/${sanitizeAssetFileName(assetPath)}` : LEGACY_UPLOADS_BASE_URL + encodeURI(assetPath);

/** Resolves the optimized WebP sibling path when generated locally under public/photos. */
export const resolveWebpUrl = (assetPath: string): string | null =>
  cachedWebpAssets.has(assetPath)
    ? `/photos/${sanitizeAssetFileName(assetPath).replace(/\.(jpe?g|png)$/i, ".webp")}`
    : null;

/** Formats an asset path into clean, descriptive alternative text. */
export function formatMediaAltText(assetPath: string, locationContext?: string): string {
  const cleanStem = assetPath
    .split("/")
    .pop()!
    .replace(/\.\w+$/, "")
    .replace(/-\d+$/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  const formattedLabel = cleanStem ? cleanStem.charAt(0).toUpperCase() + cleanStem.slice(1) : "Resort view";
  return locationContext ? `${formattedLabel} at ${locationContext}` : formattedLabel;
}
