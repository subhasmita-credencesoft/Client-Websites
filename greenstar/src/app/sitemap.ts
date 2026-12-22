import { propertyPages } from '@/data/propertyPages';
import type { MetadataRoute } from 'next';
import { ALL_PAGES, SITE } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ALL_PAGES.map(({ href }) => ({
    url: new URL(href === '/' ? '/' : href + '/', SITE.url).href,
  }));
  return [...pages, ...propertyPages.map(p => ({ url: SITE.url + p.path }))];
}
