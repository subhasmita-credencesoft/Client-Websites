import React from 'react';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { setBookingModalOpen, setBookingRoomId } from '@/store/uiSlice';
import { ROOMS } from '@/utils/constants';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const Rooms: React.FC = () => {
  const dispatch = useDispatch();

  const reserveRoom = (roomId: string) => {
    dispatch(setBookingRoomId(roomId));
    dispatch(setBookingModalOpen(true));
  };

  return (
    <section id="rooms" className="scroll-mt-24 overflow-x-clip bg-zinc-50 py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="Accommodation"
          title="Our Rooms"
          subtitle="Air-conditioned comfort, private bathrooms with hot water, and all the essentials for a restful stay near Puri Beach."
        />

        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((room, index) => (
            <Reveal key={room.id} variant="up" delay={(index % 3) * 120} className="h-full">
              <article className="group flex flex-col h-full bg-white border border-zinc-200 shadow-sm hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Link href={`/stay/${room.id}`} aria-label={`View details for ${room.name}`}>
                    <img
                      src={room.image}
                      alt={room.name}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </Link>
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur px-3 py-1.5 text-[11px] uppercase tracking-[0.15em] font-medium text-zinc-900">
                    {room.badge}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-5 sm:p-6 md:p-7 xl:p-8">
                  <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                    {[
                      room.sqm ? `${room.sqm} m²` : null,
                      room.bedType,
                    ]
                      .filter(Boolean)
                      .join('  ·  ')}
                  </p>
                <h3 className="font-serif text-xl sm:text-2xl text-zinc-900 mt-3">
                  <Link href={`/stay/${room.id}`} className="hover:text-amber-700 transition-colors">
                    {room.name}
                  </Link>
                </h3>
                <p className="text-sm text-zinc-600 leading-relaxed mt-3 line-clamp-3">
                  {room.description}
                </p>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-4 gap-y-2">
                  {room.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs text-zinc-500 leading-relaxed"
                    >
                      <span className="mt-0.5 text-amber-500 shrink-0" aria-hidden="true">
                        +
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-end justify-between gap-4 mt-auto pt-7 sm:pt-8 border-t border-zinc-100">
                  <p>
                    <span className="block text-[11px] uppercase tracking-[0.15em] text-zinc-500 mb-1">
                      From
                    </span>
                    <span className="font-serif text-xl md:text-2xl text-zinc-900">
                      {room.currency ?? '₹'} {room.price.toLocaleString('en-US')}
                    </span>
                    <span className="text-xs text-zinc-500 ml-1">/ night</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => reserveRoom(room.id)}
                    className="shrink-0 bg-zinc-900 text-white text-xs uppercase tracking-[0.15em] font-medium px-5 py-3 min-h-[44px] hover:bg-zinc-800 transition-colors"
                  >
                    Reserve
                  </button>
                </div>

                <Link
                  href={`/stay/${room.id}`}
                  className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
                >
                  View Details
                  <iconify-icon icon="solar:arrow-right-linear" className="text-sm" aria-hidden="true" />
                </Link>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
