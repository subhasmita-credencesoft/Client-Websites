import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setBookingModalOpen } from '@/store/uiSlice';
import { EVENTS, EVENT_CATEGORIES } from '@/data/events';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const Events: React.FC = () => {
  const dispatch = useDispatch();
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredEvents =
    activeCategory === 'all'
      ? EVENTS
      : EVENTS.filter((event) => event.category === activeCategory);

  const handleInquire = () => {
    dispatch(setBookingModalOpen(true));
  };

  return (
    <section id="events" className="scroll-mt-24 overflow-x-clip bg-zinc-50 py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="Host With Us"
          title="Events & Experiences"
          subtitle="From sacred pilgrimages to grand celebrations — let us create unforgettable moments at Hotel Pearl Paradise."
        />

        {/* Category Filter */}
        <Reveal variant="fade" delay={100}>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-14">
            {EVENT_CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs uppercase tracking-[0.15em] font-medium px-4 sm:px-5 py-2.5 sm:py-3 min-h-[42px] transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-zinc-900 text-white'
                    : 'bg-white border border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Events Grid */}
        <div className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
          {filteredEvents.map((event, index) => (
            <Reveal key={event.id} variant="up" delay={(index % 2) * 150} className="h-full">
              <article className="group flex flex-col h-full bg-white border border-zinc-200 overflow-hidden hover:shadow-2xl transition-all duration-500">
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-zinc-950/15 to-transparent" />
                  {event.badge && (
                    <span className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-amber-500 text-zinc-950 text-[10px] sm:text-[11px] uppercase tracking-[0.15em] font-semibold px-3 sm:px-4 py-1.5 sm:py-2">
                      {event.badge}
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                    <h3 className="font-serif text-xl sm:text-2xl text-white drop-shadow-lg">
                      {event.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5 sm:p-6 md:p-8">
                  <p className="text-sm text-zinc-600 leading-relaxed mb-5">
                    {event.description}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {event.highlights.slice(0, 4).map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm text-zinc-500"
                      >
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {event.capacity && (
                    <p className="text-xs uppercase tracking-[0.15em] text-zinc-400 mb-6">
                      Capacity: {event.capacity}
                    </p>
                  )}

                  <div className="mt-auto pt-6 border-t border-zinc-100">
                    <button
                      onClick={handleInquire}
                      className="w-full bg-zinc-900 text-white text-xs uppercase tracking-[0.15em] font-medium py-4 hover:bg-zinc-800 transition-all duration-300 hover:shadow-lg"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <Reveal variant="up" delay={200}>
          <div className="mt-16 text-center">
            <p className="text-sm text-zinc-500 mb-4">
              Need a custom event package? We&apos;ll tailor everything to your vision.
            </p>
            <button
              onClick={handleInquire}
              className="inline-flex items-center gap-3 bg-amber-500 text-zinc-950 text-xs uppercase tracking-[0.15em] font-semibold px-8 py-4 hover:bg-amber-400 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/20"
            >
              Discuss Your Event
              <iconify-icon icon="solar:arrow-right-linear" className="text-base" aria-hidden="true" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Events;
