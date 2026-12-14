import type { PlatformCard } from '@features/reviews/data/reviews.repo';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { SectionHeading } from '@shared/ui/SectionHeading/SectionHeading';
import s from './PlatformRatings.module.scss';

interface Props {
  platforms: readonly PlatformCard[];
  mapsUrl: string;
}

export function PlatformRatings({ platforms, mapsUrl }: Props) {
  return (
    <section className={s.section} aria-labelledby="platforms-title">
      <SectionHeading
        id="platforms-title"
        eyebrow="Reviews & contact"
        title="Find us, or book direct"
        lead="Read guest reviews on Google Maps, or call or message the front desk for the best rate."
      />

      <div className={s.grid}>
        {platforms.map((p, i) => (
          <Reveal key={p.name} delay={i * 90}>
            <a className={s.card} href={p.href} target={p.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
              <p className={s.name}>{p.name}</p>
              <p className={s.score}>{p.score}</p>
              <p className={s.count}>{p.text}</p>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className={s.cta}>
          <p>Stayed with us? Your review helps the next traveller.</p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
            Review us on Google
          </a>
        </div>
      </Reveal>
    </section>
  );
}
