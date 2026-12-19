import React from 'react';
import { AMENITIES } from '@/utils/constants';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const Amenities: React.FC = () => {
  return (
    <section id="amenities" className="scroll-mt-24 overflow-x-clip bg-zinc-50 py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="Facilities"
          title="Everything You Need, and More"
          subtitle="Thoughtful facilities at Hotel Pearl Paradise, designed around a restful, hassle-free stay."
        />

        <div className="grid grid-cols-1 gap-x-6 sm:gap-x-8 gap-y-10 sm:gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES.map((amenity, index) => (
            <Reveal key={amenity.title} variant="up" delay={(index % 4) * 100} className="h-full">
              <div className="group">
                <div className="w-14 h-14 border border-zinc-200 flex items-center justify-center transition-colors duration-300 group-hover:border-amber-500/60 group-hover:bg-amber-50">
                  <iconify-icon
                    icon={amenity.icon}
                    className="text-2xl text-amber-600"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-lg text-zinc-900 mt-5">{amenity.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed mt-2">
                  {amenity.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
