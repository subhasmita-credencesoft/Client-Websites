import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { roomRoutes } from '@/data/rooms';
import { LiveRoom } from '@/components/rooms/LiveRoom';

const legacy: Record<string, string> = {
  'family-suite': '/rooms/family-room/',
  'premium-ac-double': '/rooms/',
  'standard-ac-room': '/rooms/',
  'twin-bed-comfort': '/rooms/',
  'terrace-sea-glimpse': '/rooms/',
  'triple-occupancy': '/rooms/',
  'cosy-single': '/rooms/',
};

export function generateStaticParams() {
  return [...Object.values(roomRoutes).map(room => room.slug), 'detail', ...Object.keys(legacy)].map(slug => ({ slug }));
}

export const metadata = { title: 'Room details and availability' };

export default function RoomPage({ params }: { params: { slug: string } }) {
  if (legacy[params.slug]) redirect(legacy[params.slug]);
  const route = Object.entries(roomRoutes).find(([, value]) => value.slug === params.slug);
  return (
    <Suspense fallback={<p>Loading room details…</p>}>
      <LiveRoom id={route ? Number(route[0]) : undefined} />
    </Suspense>
  );
}
