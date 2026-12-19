import React from 'react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const STATS = [
  { value: '4.7★', label: 'Guest Rating' },
  { value: '5 min', label: 'Walk To Puri Beach' },
  { value: '3.5 km', label: 'To Jagannath Temple' },
];

const About: React.FC = () => {
  return (
    <section id="about" className="scroll-mt-24 overflow-x-clip bg-white py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 md:gap-16 lg:grid-cols-2">
          <div>
            <SectionHeader
              align="left"
              label="About Hotel Pearl Paradise"
              title="Your Comfortable Home in Puri"
            />
            <Reveal variant="up" delay={150}>
              <p className="text-zinc-600 leading-relaxed mb-5">
                Hotel Pearl Paradise is a comfortable, value-focused hotel on Sea Beach
                Road in Baliapanda — one of Puri&apos;s most convenient neighbourhoods.
                Step outside and the golden sands of Puri Beach are only a short walk
                away; the revered Shree Jagannath Temple is an easy ride across town.
              </p>
              <p className="text-zinc-600 leading-relaxed mb-8 sm:mb-10">
                Every room is air-conditioned with a private bathroom offering hot water,
                LED TV, and complimentary toiletries, backed by free Wi-Fi, power backup,
                housekeeping, and round-the-clock security. Whether you come for a temple
                pilgrimage, a beach holiday, or a bit of both, our team makes sure your
                stay stays simple, safe, and restful.
              </p>

              <dl className="grid grid-cols-3 gap-3 sm:gap-6 border-t border-zinc-200 pt-7 sm:pt-8">
                {STATS.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse min-w-0">
                    <dt className="mt-1.5 sm:mt-2 text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.15em] text-zinc-500 leading-relaxed">
                      {stat.label}
                    </dt>
                    <dd className="font-serif text-2xl sm:text-3xl md:text-4xl text-zinc-900">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal variant="zoom" className="relative pb-12 pr-6 sm:pb-16 sm:pr-14 lg:pb-24 lg:pr-20">
            <img
              src="/front1.jpg"
              alt="Hotel Pearl Paradise Puri lobby and stay"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/5] object-cover shadow-xl"
            />
            <img
              src="/homehero3.jpg"
              alt="Comfortable room at Hotel Pearl Paradise near Puri Beach"
              loading="lazy"
              decoding="async"
              className="absolute bottom-0 right-0 w-1/2 aspect-square object-cover border-4 sm:border-8 border-white shadow-xl"
            />
            <span
              className="absolute top-4 left-3 sm:top-6 sm:left-0 bg-zinc-950 text-white text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] px-4 sm:px-5 py-2.5 sm:py-3 shadow-lg"
              aria-hidden="true"
            >
              Near Puri Beach
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
