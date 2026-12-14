import { RoomDetailView } from '@composition/views/RoomDetailView';
import { SITE } from '@infra/config/hotel.config';
import { fetchRoomSlugsForBuild } from '@infra/pms/thehotelmate.adapter';
import { buildRoomJsonLd } from '@infra/seo/jsonld.builder';
import { buildPageMetadata } from '@infra/seo/metadata.builder';

interface PageProps {
  params: { slug: string };
}

function formatSlugTitle(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export async function generateStaticParams() {
  const slugs = await fetchRoomSlugsForBuild();
  return slugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps) {
  const roomTitle = formatSlugTitle(params.slug);
  return buildPageMetadata({
    title: roomTitle,
    description: `Live rates, availability and facilities for ${roomTitle} at ${SITE.name}, Bhubaneswar.`,
    path: `/rooms/${params.slug}`,
  });
}

export default function RoomPage({ params }: PageProps) {
  const roomName = formatSlugTitle(params.slug);
  const roomLd = buildRoomJsonLd(params.slug, roomName);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(roomLd) }} />
      <RoomDetailView key={params.slug} slug={params.slug} />
    </>
  );
}
