import type { MetadataRoute } from 'next';
import { ALL_PAGES, SITE } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.map(({ href }) => ({
    url: new URL(href === '/' ? '/' : href + '/', SITE.url).href,
  }));
}
