import type { MetadataRoute } from 'next';
import { propertyPages } from '@/data/propertyPages';
import { ALL_PAGES, SITE } from '@/data/site';
import { INDEXABLE_PROPERTY_SECTIONS } from '@/lib/propertySections';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ALL_PAGES.map(({ href }) => ({
    url: new URL(href === '/' ? '/' : href + '/', SITE.url).href,
  }));
  const hotelHomes = propertyPages.map((p) => ({ url: SITE.url + p.path }));
  const hotelSections = propertyPages.flatMap((p) =>
    INDEXABLE_PROPERTY_SECTIONS.map((section) => ({
      url: `${SITE.url}/${p.hotel.slug}/${section}/`,
    })),
  );
  return [...pages, ...hotelHomes, ...hotelSections];
}
