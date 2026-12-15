import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './PlatformRatings.module.scss';

interface Rating {
  name: string;
  hotel: string;
  score: number;
  scale: number;
  count: string;
}

/** Public scores seen on each platform. Update when you refresh the data. */
const RATINGS: Rating[] = [
  { name: 'Google', hotel: 'The Greenstar Inn Premium', score: 4.6, scale: 5, count: '1,114 reviews' },
  { name: 'Google', hotel: 'The Greenstar Inn', score: 3.7, scale: 5, count: '1,555 reviews' },
  { name: 'MakeMyTrip', hotel: 'The Greenstar Inn Premium', score: 4.3, scale: 5, count: '350 ratings' },
  { name: 'MakeMyTrip', hotel: 'The Greenstar Inn', score: 3.3, scale: 5, count: '167 ratings' },
  { name: 'Agoda', hotel: 'The Greenstar Inn Premium', score: 7.3, scale: 10, count: '73 reviews' },
  { name: 'Booking.com', hotel: 'The Greenstar Inn Premium', score: 7.5, scale: 10, count: '25 reviews' },
  { name: 'Goibibo', hotel: 'The Greenstar Inn', score: 3.3, scale: 5, count: '47 ratings' },
  { name: 'Tripadvisor', hotel: 'The Greenstar Inn', score: 4.3, scale: 5, count: '6 reviews' },
];

export function PlatformRatings() {
  return (
    <section className={s.section} aria-labelledby="platforms-title">
      <SectionHeading
        id="platforms-title"
        eyebrow="Ratings"
        title="What guests score us"
        lead="Real scores from the platforms guests use, for both hotels. The Premium hotel scores higher than the original; we show both."
      />

      <div className={s.grid}>
        {RATINGS.map((r, i) => (
          <Reveal key={`${r.name}-${r.hotel}`} delay={(i % 3) * 90}>
            <div className={s.card}>
              <p className={s.name}>
                {r.name} · {r.hotel}
              </p>
              <p className={s.score}>
                {r.score.toFixed(1)}
                <span>/{r.scale}</span>
              </p>
              <span className={s.meter} aria-hidden="true">
                <span style={{ width: `${(r.score / r.scale) * 100}%` }} />
              </span>
              <p className={s.count}>{r.count}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
