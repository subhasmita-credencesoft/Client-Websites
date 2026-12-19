import React from 'react';
import Head from 'next/head';
import { HOTEL } from '@/utils/constants';
import { GEO_META, SITE_URL, canonicalUrl } from '@/utils/seo';

interface SeoHeadProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  schemas?: Record<string, unknown>[];
}

const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  path = '/',
  image = '/homehero1.jpg',
  type = 'website',
  noindex = false,
  schemas = [],
}) => {
  const url = canonicalUrl(path);
  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta
        name="robots"
        content={
          noindex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      <meta name="author" content={HOTEL.name} />
      {!noindex && <link rel="canonical" href={url} />}

      {/* Local / GEO Metadata */}
      <meta name="geo.region" content={GEO_META.region} />
      <meta name="geo.placename" content={GEO_META.placename} />
      <meta
        name="geo.position"
        content={`${GEO_META.latitude};${GEO_META.longitude}`}
      />
      <meta
        name="ICBM"
        content={`${GEO_META.latitude}, ${GEO_META.longitude}`}
      />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={HOTEL.name} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {!noindex && <meta property="og:url" content={url} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content={title} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data (SEO / GEO / AEO) */}
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Head>
  );
};

export default SeoHead;
