import type { Metadata, Viewport } from 'next';
import { SITE } from '@infra/config/hotel.config';

const DEFAULT_TITLE = `${SITE.name}, Bhubaneswar | Hotel on AIIMS Road`;
const DEFAULT_OG_IMAGE = {
  url: `${SITE.url}/og-image.png`,
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: `${SITE.name}, ${SITE.address.city}`,
};

function canonicalUrl(path: string): string {
  if (!path || path === '/') return `${SITE.url}/`;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean.endsWith('/') ? `${SITE.url}${clean}` : `${SITE.url}${clean}/`;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = canonicalUrl(path);
  const fullTitle = `${title} | ${SITE.name}, Bhubaneswar`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE.name,
      title: fullTitle,
      description,
      locale: 'en_IN',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [`${SITE.url}/og-image.png`],
    },
  };
}

export const ROOT_METADATA: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE.name}, Bhubaneswar`,
  },
  description: SITE.description,
  keywords: [
    'Aurevon Grand Hotel',
    'Bhubaneswar hotel',
    'hotel on AIIMS Road Bhubaneswar',
    'hotel near AIIMS Bhubaneswar',
    'Patrapada hotel',
    'Odisha hotel',
    'Classic Room Bhubaneswar',
    'Deluxe Room Bhubaneswar',
    'Suite Room Bhubaneswar',
  ],
  alternates: {
    canonical: `${SITE.url}/`,
    types: {
      'text/plain': [{ url: `${SITE.url}/llms.txt`, title: `${SITE.name} LLMs Context` }],
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    url: `${SITE.url}/`,
    siteName: SITE.name,
    title: DEFAULT_TITLE,
    description: SITE.description,
    locale: 'en_IN',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: SITE.description,
    images: [`${SITE.url}/og-image.png`],
  },
};

export const ROOT_VIEWPORT: Viewport = {
  themeColor: '#f7d9c6',
  width: 'device-width',
  initialScale: 1,
};
