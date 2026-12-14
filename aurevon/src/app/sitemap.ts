import type { MetadataRoute } from 'next';
import { SITE } from '@infra/config/hotel.config';
import { fetchRoomSlugsForBuild } from '@infra/pms/thehotelmate.adapter';
import { ALL_PAGES } from '@infra/config/routes.config';

export const dynamic = 'force-static';

function withTrailingSlash(baseUrl: string, path: string): string {
  if (!path || path === '/') return `${baseUrl}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return normalized.endsWith('/') ? `${baseUrl}${normalized}` : `${baseUrl}${normalized}/`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const pages = ALL_PAGES.map((page) => ({
    url: withTrailingSlash(SITE.url, page.href),
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: page.href === '/' ? 1 : 0.8,
  }));
  const roomSlugs = await fetchRoomSlugsForBuild();
  const rooms = roomSlugs.map((slug) => ({
    url: withTrailingSlash(SITE.url, `/rooms/${slug}`),
    lastModified,
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }));
  return [...pages, ...rooms];
}
