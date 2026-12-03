import Head from 'next/head';
import { SITE } from '@/config';

export interface SeoProps {
  title: string;
  description: string;
  path: string;
  canonicalUrl?: string;
  keywords?: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article' | 'product';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

function absolutizeUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  const normalized = url.startsWith('/') ? url : `/${url}`;
  return `${SITE.domain}${encodeURI(normalized)}`;
}

function inferImageMimeType(url: string): string | null {
  const clean = url.split('?')[0].toLowerCase();
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg';
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.webp')) return 'image/webp';
  if (clean.endsWith('.avif')) return 'image/avif';
  return null;
}

function buildTitle(title: string, path: string): string {
  if (path === '/' || /baibhab/i.test(title)) {
    return title;
  }
  const withFullBrand = `${title} | ${SITE.name}`;
  if (withFullBrand.length <= 65) {
    return withFullBrand;
  }
  return `${title} | ${SITE.shortName}`;
}

export default function Seo({
  title,
  description,
  path,
  canonicalUrl,
  keywords = SITE.metaKeywords,
  image = SITE.ogImage,
  imageAlt,
  type = 'website',
  jsonLd,
  noIndex = false,
}: SeoProps) {
  const cleanPath = path.split('?')[0];
  const normalizedPath = cleanPath === '/' ? '/' : cleanPath.replace(/\/+$/, '');
  const url = canonicalUrl || `${SITE.domain}${normalizedPath}`;
  const fullTitle = buildTitle(title, path);
  const absoluteImage = absolutizeUrl(image);
  const imageMimeType = inferImageMimeType(absoluteImage);
  const isDefaultOgImage = image === SITE.ogImage;
  const imageAltText =
    imageAlt ?? 'Baibhab Resorts & Conventions, Phulnakhara, Bhubaneswar–Cuttack, Odisha';
  const jsonLdList = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={url} />
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      )}
      <meta name="geo.region" content="IN-OR" />
      <meta name="geo.placename" content="Phulnakhara, Bhubaneswar, Cuttack, Odisha" />
      <meta name="geo.position" content="20.3844;85.8603" />
      <meta name="ICBM" content="20.3844, 85.8603" />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteImage} />
      <meta property="og:image:alt" content={imageAltText} />
      {imageMimeType && <meta property="og:image:type" content={imageMimeType} />}
      {isDefaultOgImage && <meta property="og:image:width" content="1200" />}
      {isDefaultOgImage && <meta property="og:image:height" content="630" />}
      <meta property="og:locale" content={SITE.locale} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SITE.twitterHandle} />
      <meta name="twitter:creator" content={SITE.twitterHandle} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteImage} />
      <meta name="twitter:image:alt" content={imageAltText} />

      {jsonLdList.map((entry, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
        />
      ))}
    </Head>
  );
}
