import React from 'react';
import { ATTRACTIONS } from '@/utils/constants';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const Nearby: React.FC = () => {
  return (
    <section id="nearby" className="scroll-mt-24 overflow-x-clip bg-white py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="Explore Puri"
          title="Places to Visit Nearby"
          subtitle="From temple town heritage to sun-kissed beaches — the best of Puri is right at our doorstep."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {ATTRACTIONS.map((attraction, index) => (
            <Reveal key={attraction.name} variant="up" delay={(index % 4) * 100} className="h-full">
              <div className="group border border-zinc-200 bg-zinc-50 p-6 sm:p-8 flex flex-col h-full hover:border-amber-500 hover:bg-white transition-colors duration-300">
                <iconify-icon
                  icon="tabler:map-pin"
                  className="text-3xl text-amber-600 mb-5 group-hover:scale-110 transition-transform duration-300"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-xl text-zinc-900 leading-snug">
                  {attraction.name}
                </h3>
                {attraction.distance && (
                  <p className="mt-2 text-xs uppercase tracking-[0.15em] text-amber-700 font-medium">
                    {attraction.distance}
                  </p>
                )}
                <p className="mt-4 text-sm text-zinc-600 leading-relaxed">
                  {attraction.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-3 text-sm text-zinc-500">
          <iconify-icon
            icon="tabler:info-circle"
            className="text-base text-amber-600"
            aria-hidden="true"
          />
          Distances are approximate — our front desk will gladly guide you to any destination.
        </div>
      </div>
    </section>
  );
};

export default Nearby;
