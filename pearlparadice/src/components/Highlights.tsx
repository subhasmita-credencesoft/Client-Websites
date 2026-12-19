import React from 'react';
import { HIGHLIGHTS } from '@/utils/constants';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const Highlights: React.FC = () => {
  return (
    <section id="highlights" className="scroll-mt-24 overflow-x-clip bg-zinc-950 py-16 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <SectionHeader
          dark
          label="Why Guests Choose Us"
          title="Comfort, Location & Value"
          subtitle="A trusted stay minutes from Puri Beach — rated highly by the guests who matter most."
        />
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-x-8">
          {HIGHLIGHTS.map((highlight, index) => (
            <Reveal key={highlight.title} variant="up" delay={index * 120} className="h-full">
              <div className="text-center px-2 sm:px-4">
                <div className="font-serif italic text-[clamp(2rem,4vw,3rem)] text-amber-400 mb-4">
                  {highlight.value}
                </div>
                <div
                  className="h-px w-10 bg-zinc-700 mx-auto mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-serif text-lg text-white mb-1 leading-snug">
                  {highlight.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.15em] text-zinc-500">
                  {highlight.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Highlights;
