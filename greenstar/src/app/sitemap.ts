import type { MetadataRoute } from 'next';
import { ALL_PAGES, SITE } from '@/data/site';

const PRIORITY_MAP: Record<string, number> = {
  '/': 1.0,
  '/rooms': 0.95,
  '/packages': 0.85,
  '/facilities': 0.85,
  '/contact': 0.85,
  '/where-to-go': 0.8,
  '/experiences': 0.8,
  '/how-to-reach': 0.8,
  '/reviews': 0.8,
  '/faq': 0.8,
  '/about': 0.75,
  '/gallery': 0.75,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ALL_PAGES.map((page) => ({
    url: `${SITE.url}${page.href === '/' ? '/' : `${page.href}/`}`,
    lastModified,
    changeFrequency: page.href === '/rooms' || page.href === '/' ? 'daily' : 'weekly',
    priority: PRIORITY_MAP[page.href] ?? 0.8,
  }));
}
