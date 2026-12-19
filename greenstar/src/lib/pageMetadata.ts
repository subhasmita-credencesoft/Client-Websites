import type { Metadata } from 'next';
import { img } from '@/data/assets';
import { SITE } from '@/data/site';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, SITE.url).href;
  const fullTitle = title + ' | ' + SITE.name + ', Bhubaneswar';
  const image = new URL(img('airportFront:2', 1200), SITE.url).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', siteName: SITE.name, locale: 'en_IN', url,
      title: fullTitle, description, images: [{ url: image, alt: 'The Greenstar Inn near Bhubaneswar Airport' }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [image] },
    ...(path === '/room/' ? { robots: { index: false, follow: true } } : {}),
  };
}
