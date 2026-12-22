'use client';

import { SITE } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { useInView } from '@/hooks/useInView';
import { cx } from '@/lib/utils';
import s from './PlatformRatings.module.scss';

/** Ratings as listed publicly at the time of writing. Update these numbers periodically. */
const PLATFORMS = [
  { name: 'Google', score: '3.8', scale: '/5', count: '152 reviews', fill: 3.8 / 5 },
  { name: 'Justdial', score: '3.9', scale: '/5', count: '226 ratings', fill: 3.9 / 5 },
  { name: 'Trivago', score: '6.5', scale: '/10', count: '180 reviews', fill: 6.5 / 10 },
];

export function PlatformRatings() {
  const [gridRef, seen] = useInView<HTMLDivElement>();
  return (
    <section className={s.section} aria-labelledby="platforms-title">
      <SectionHeading
        id="platforms-title"
        eyebrow="Ratings"
        title="What guests say, across the web"
        lead="Scores from the platforms where guests review us. Every stay is different, so read the latest reviews before you book."
      />

      <div ref={gridRef} className={cx(s.grid, seen && s.seen)}>
        {PLATFORMS.map((p, i) => (
          <Reveal key={p.name} delay={i * 90}>
            <article className={s.card}>
              <p className={s.name}>{p.name}</p>
              <p className={s.score}>
                {p.score}
                <span>{p.scale}</span>
              </p>
              <span className={s.meter} aria-hidden="true">
                <span style={{ transform: `scaleX(${seen ? p.fill : 0})`, transitionDelay: `${180 + i * 110}ms` }} />
              </span>
              <p className={s.count}>{p.count}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className={s.cta}>
          <p>Stayed with us? Your review helps the next traveller.</p>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
            Review us on Google
          </a>
        </div>
      </Reveal>
    </section>
  );
}
