import type { MetadataRoute } from 'next';
import { roomRoutes } from '@/data/rooms';
import { ALL_PAGES, SITE } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ALL_PAGES.map((page) => ({
    url: `${SITE.url}${page.href === '/' ? '/' : `${page.href.replace(/\/+$/, '')}/`}`,
    changeFrequency: 'weekly' as const,
    priority: page.href === '/' ? 1 : 0.8,
  }));
  const rooms = Object.values(roomRoutes).map((room) => ({
    url: `${SITE.url}/rooms/${room.slug}/`,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));
  return [...pages, ...rooms];
}
