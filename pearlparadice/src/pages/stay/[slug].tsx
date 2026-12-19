import React from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { setBookingModalOpen, setBookingRoomId } from '@/store/uiSlice';
import { ROOMS } from '@/data/room';
import Reveal from '@/components/Reveal';
import SeoHead from '@/components/SeoHead';
import { buildBreadcrumbSchema, buildRoomSchema } from '@/utils/seo';
import type { Room } from '@/types';

interface RoomPageProps {
  room: Room;
  others: Room[];
}

const LEGACY_SLUGS: Record<string, string> = {
  'premier-suite': 'premium-room',
};

export const getStaticPaths: GetStaticPaths<{ slug: string }> = async () => {
  return {
    paths: [
      ...ROOMS.map((room) => ({ params: { slug: room.id } })),
      ...Object.keys(LEGACY_SLUGS).map((legacy) => ({ params: { slug: legacy } })),
    ],
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<RoomPageProps, { slug: string }> = async ({
  params,
}) => {
  const raw = params?.slug ?? '';
  const canonical = LEGACY_SLUGS[raw] ?? raw;
  const room = ROOMS.find((r) => r.id === canonical);

  if (!room) {
    return { notFound: true };
  }

  return {
    props: {
      room,
      others: ROOMS.filter((r) => r.id !== room.id),
    },
  };
};

const RoomPage: React.FC<RoomPageProps> = ({ room, others }) => {
  const dispatch = useDispatch();

  const openBooking = () => {
    dispatch(setBookingRoomId(room.id));
    dispatch(setBookingModalOpen(true));
  };

  const formatRoomPrice = (r: Room): string =>
    `${r.currency ?? '₹'} ${r.price.toLocaleString('en-US')}`;

  const facts = [
    { label: 'Bed', value: room.bedType },
    ...(room.roomsCount
      ? [{ label: 'Size', value: `${room.roomsCount} Rooms` }]
      : room.sqm
        ? [{ label: 'Size', value: `${room.sqm} m²` }]
        : []),
    ...(room.guests ? [{ label: 'Capacity', value: `${room.guests} Guests` }] : []),
    ...(room.view ? [{ label: 'View', value: room.view }] : []),
  ];

  return (
    <>
      <SeoHead
        title={`${room.name} — Hotel Pearl Paradise Puri`}
        description={room.tagline ? `${room.tagline}. ${room.description}` : room.description}
        path={`/stay/${room.id}`}
        image={room.image}
        schemas={[
          buildRoomSchema(room),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Rooms', path: '/rooms' },
            { name: room.name, path: `/stay/${room.id}` },
          ]),
        ]}
      />

      {/* Image Banner */}
      <div className="relative min-h-[320px] h-[48svh] max-h-[540px] w-full overflow-hidden bg-zinc-950">
        <img
          src={room.image}
          alt={room.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-zinc-950/85 via-zinc-950/25 to-zinc-950/35"
          aria-hidden="true"
        />
        <div className="absolute inset-x-0 bottom-0 pt-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pb-7 sm:pb-8 lg:px-12">
            <Reveal variant="up" delay={100}>
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-y-1 text-xs uppercase tracking-[0.2em] text-zinc-300">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span className="mx-2.5 sm:mx-3 text-zinc-500" aria-hidden="true">/</span>
              <Link href="/rooms" className="hover:text-white transition-colors">
                Rooms
              </Link>
              <span className="mx-2.5 sm:mx-3 text-zinc-500" aria-hidden="true">/</span>
              <span className="text-amber-400">{room.name}</span>
            </nav>
            <h1 className="font-serif text-[clamp(2rem,5vw,3.75rem)] leading-[1.12] text-white mt-3 sm:mt-4">{room.name}</h1>
            {room.tagline && (
              <p className="text-sm md:text-base text-zinc-300 mt-2.5 sm:mt-3">{room.tagline}</p>
            )}
            </Reveal>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="overflow-x-clip bg-white py-14 sm:py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 grid grid-cols-1 gap-10 md:gap-12 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_360px] lg:gap-12 xl:gap-16">
          <Reveal variant="up">
            <div>
              {/* Quick Facts */}
            <dl
              className={`grid grid-cols-2 ${
                facts.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-4'
              } gap-px bg-zinc-200 border border-zinc-200`}
            >
              {facts.map((fact) => (
                <div key={fact.label} className="bg-white px-4 py-5 text-center sm:text-left">
                  <dt className="text-[11px] uppercase tracking-[0.15em] text-zinc-500">
                    {fact.label}
                  </dt>
                  <dd className="font-serif text-base md:text-lg text-zinc-900 mt-1.5">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 mt-12">
              About This Room
            </h2>
            <p className="h-px w-12 bg-amber-500 my-6" aria-hidden="true" />
            <p className="text-zinc-600 leading-relaxed text-base md:text-lg">
              {room.description}
            </p>
            {room.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-zinc-600 leading-relaxed mt-5">
                {paragraph}
              </p>
            ))}

            <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 mt-12">
              Room Features
            </h2>
            <p className="h-px w-12 bg-amber-500 my-6" aria-hidden="true" />
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {room.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-zinc-600 leading-relaxed"
                >
                  <iconify-icon
                    icon="solar:check-circle-linear"
                    className="mt-0.5 text-lg text-amber-500 shrink-0"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            {/* Gallery */}
            {room.gallery && room.gallery.length > 0 && (
              <>
                <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 mt-12">
                  Photo Gallery
                </h2>
                <p className="h-px w-12 bg-amber-500 my-6" aria-hidden="true" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {room.gallery.map((photo, index) => (
                    <div key={photo} className="relative aspect-[4/3] overflow-hidden group">
                      <img
                        src={photo}
                        alt={`${room.name} photo ${index + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* In-Room Amenities */}
            {room.amenities && room.amenities.length > 0 && (
              <>
                <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 mt-12">
                  In-Room Amenities
                </h2>
                <p className="h-px w-12 bg-amber-500 my-6" aria-hidden="true" />
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {room.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="flex items-start gap-3 text-sm text-zinc-600 leading-relaxed"
                    >
                      <iconify-icon
                        icon="solar:star-linear"
                        className="mt-0.5 text-base text-amber-500 shrink-0"
                        aria-hidden="true"
                      />
                      {amenity}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {/* Guest Perks */}
            {room.perks && (
              <>
                <h2 className="font-serif text-2xl md:text-3xl text-zinc-900 mt-12">
                  Guest Perks
                </h2>
                <p className="h-px w-12 bg-amber-500 my-6" aria-hidden="true" />
                <p className="text-zinc-600 leading-relaxed">{room.perks}</p>
              </>
            )}
            </div>
          </Reveal>

          {/* Booking Card */}
          <aside>
            <Reveal variant="right" delay={150}>
            <div className="lg:sticky lg:top-28 bg-zinc-50 border border-zinc-200 shadow-sm p-8">
              <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">From</p>
              <p className="mt-2">
                <span className="font-serif text-3xl md:text-4xl text-zinc-900">
                  {formatRoomPrice(room)}
                </span>
                <span className="text-sm text-zinc-500 ml-2">/ night</span>
              </p>
              <p className="text-xs text-zinc-500 mt-2">
                {room.priceNote ?? 'Taxes and fees calculated at checkout.'}
              </p>

              <button
                onClick={openBooking}
                className="mt-8 w-full bg-zinc-900 text-white text-xs uppercase tracking-[0.15em] font-medium py-4 hover:bg-zinc-800 transition-colors"
              >
                Reserve This Room
              </button>
              <Link
                href="/contact"
                className="mt-3 block text-center border border-zinc-300 text-zinc-900 text-xs uppercase tracking-[0.15em] font-medium py-4 hover:border-zinc-900 transition-colors"
              >
                Contact Us
              </Link>

              <ul className="mt-8 pt-8 border-t border-zinc-200 space-y-3">
                {['Luggage assistance at reception', 'Laundry service available', 'First-aid kit on premises'].map(
                  (perk) => (
                    <li key={perk} className="flex items-center gap-3 text-xs text-zinc-500">
                      <iconify-icon
                        icon="solar:shield-check-linear"
                        className="text-base text-amber-600 shrink-0"
                        aria-hidden="true"
                      />
                      {perk}
                    </li>
                  )
                )}
              </ul>
            </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {/* Other Rooms */}
      <section className="overflow-x-clip bg-zinc-50 py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-medium text-amber-600">
                Continue Exploring
              </span>
              <h2 className="font-serif text-[clamp(1.75rem,3.6vw,3rem)] font-medium text-zinc-900 mt-4">
                Other Rooms
              </h2>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-zinc-500 hover:text-zinc-900 transition-colors shrink-0"
            >
              View All
              <iconify-icon icon="solar:arrow-right-linear" className="text-sm" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 mt-10 sm:mt-12">
            {others.map((other, index) => (
              <Reveal key={other.id} variant="up" delay={index * 120} className="h-full">
                <article className="group flex flex-col h-full sm:flex-row bg-white border border-zinc-200 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <Link
                  href={`/stay/${other.id}`}
                  className="relative block sm:w-2/5 aspect-[4/3] sm:aspect-auto sm:min-h-[220px] overflow-hidden shrink-0"
                >
                  <img
                    src={other.image}
                    alt={other.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-col p-6 md:p-8">
                  <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                    {[other.sqm ? `${other.sqm} m²` : null, other.bedType]
                      .filter(Boolean)
                      .join('  ·  ')}
                  </p>
                  <h3 className="font-serif text-xl md:text-2xl text-zinc-900 mt-2">
                    <Link href={`/stay/${other.id}`} className="hover:text-amber-700 transition-colors">
                      {other.name}
                    </Link>
                  </h3>
                  {other.tagline && (
                    <p className="text-xs text-zinc-500 leading-relaxed mt-2 mb-0 line-clamp-2">
                      {other.tagline}
                    </p>
                  )}
                  <p className="mt-auto pt-6 text-sm">
                    <span className="font-serif text-xl text-zinc-900">
                      {formatRoomPrice(other)}
                    </span>
                    <span className="text-xs text-zinc-500 ml-1">/ night</span>
                  </p>
                </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default RoomPage;
