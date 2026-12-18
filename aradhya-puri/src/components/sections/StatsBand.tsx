'use client';

import { useAvailability } from '@/context/AvailabilityContext';
import { SITE } from '@/data/site';
import { Counter } from '@/components/ui/Counter';
import { Reveal } from '@/components/ui/Reveal';
import s from './StatsBand.module.scss';

const STATS = [
  { to: SITE.rating, decimals: 1, suffix: '/5', label: 'Google rating' },
  { to: SITE.reviewCount, label: 'Google reviews' },
];

export function StatsBand() {
  const { rooms, services, loading, error } = useAvailability();
  const rates = rooms.flatMap(room => room.plans.flatMap(plan => plan.breakdown.map(day => day.base)));
  const stats: { label: string; to: number | null; decimals?: number; prefix?: string; suffix?: string }[] = [
    ...STATS,
    { to: rates.length ? Math.min(...rates) : null, prefix: '₹', label: 'Rooms from, per night' },
    { to: loading || error ? null : services.length, label: 'Services & nearby places' },
    { to: loading || error ? null : rooms.length, label: 'Room types' },
  ];
  return (
    <section className={s.band} aria-label="Hotel Aradhya at a glance">
      <ul className={s.grid}>
        {stats.map((stat, i) => (
          <li key={stat.label}>
            <Reveal delay={i * 80}>
              <p className={s.num}>
                {stat.to === null ? '—' : <Counter to={stat.to} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} />}
              </p>
              <p className={s.label}>{stat.label}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
