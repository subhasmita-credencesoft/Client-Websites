import { MetadataRoute } from 'next';
import { fetchAvailableRooms } from '@/services/hotelApi';

export const dynamic = 'force-static';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://taranganresort.com';
  const lastModified = new Date();

  // Core static website routes without trailing slashes
  const staticRoutes = [
    '',
    '/about',
    '/rooms',
    '/facilities',
    '/dining',
    '/experiences',
    '/events',
    '/gallery',
    '/reviews',
    '/location',
    '/contact',
    '/faq',
    '/booking',
    '/privacy-policy',
    '/terms-and-conditions',
  ].map((route) => ({
    url: route === '' ? baseUrl : `${baseUrl}${route}`,
    lastModified,
    changeFrequency: (route === '' ? 'daily' : 'weekly') as 'daily' | 'weekly',
    priority: route === '' ? 1.0 : route === '/rooms' ? 0.9 : 0.8,
  }));

  // Dynamic room routes
  let roomRoutes: MetadataRoute.Sitemap = [];
  try {
    const rooms = await fetchAvailableRooms();
    if (rooms && rooms.length > 0) {
      roomRoutes = rooms.map((room) => ({
        url: `${baseUrl}/rooms/${room.slug}`,
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
      }));
    }
  } catch (error) {
    roomRoutes = [
      {
        url: `${baseUrl}/rooms/super-deluxe-room`,
        lastModified,
        changeFrequency: 'weekly' as const,
        priority: 0.85,
      },
    ];
  }

  return [...staticRoutes, ...roomRoutes];
}
