import { PROPERTIES } from '@/data/site';
import { CarIcon, ClockIcon, CompassIcon, PinIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './HowToReach.module.scss';

const ROUTES = [
  {
    icon: 'rail',
    title: 'By rail',
    lead: 'Bhubaneswar Railway Station',
    text: 'About 3.9 km (12 minutes) from The Greenstar Inn and about 8.5 km (20 minutes) from the Premium hotel, according to our website. Take a cab or auto, and allow extra time at peak hours.',
  },
  {
    icon: 'air',
    title: 'By air',
    lead: 'Biju Patnaik International Airport',
    text: 'The Greenstar Inn is about 500 m (3 minutes) from the airport. The Premium hotel is about 7.5 km (19 minutes) away. Check flight schedules with your airline.',
  },
  {
    icon: 'road',
    title: 'By road',
    lead: 'Bhimpur, Unit-6 · Shampur',
    text: 'The Greenstar Inn is at Plot No. 223/8, Bhimpur, Unit-6. The Premium hotel is at Plot No. 789/1328, Lane 4, Shampur, near SUM Hospital. Free parking is available.',
  },
] as const;

const TIPS = [
  'Choose the hotel closest to where you need to be: the airport or SUM Hospital.',
  'Share your train or flight time when you book and ask about pick-up options.',
  'Open the map link for turn-by-turn directions.',
];

function RouteIcon({ name }: { name: (typeof ROUTES)[number]['icon'] }) {
  if (name === 'road') return <CarIcon size={26} />;
  if (name === 'rail') return <ClockIcon size={26} />;
  return <CompassIcon size={26} />;
}

export function HowToReach() {
  return (
    <section className={s.section} aria-labelledby="reach-title">
      <SectionHeading
        id="reach-title"
        eyebrow="Getting here"
        title="Your way to The Greenstar Inn"
        lead="Bhubaneswar is well connected by rail, road and air. Distances and times are approximate."
      />

      <div className={s.grid}>
        {ROUTES.map((route, i) => (
          <Reveal key={route.title} delay={i * 90}>
            <article className={s.card}>
              <span className={s.icon}>
                <RouteIcon name={route.icon} />
              </span>
              <h3>{route.title}</h3>
              <p className={s.routeLead}>{route.lead}</p>
              <p>{route.text}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className={s.address}>
          <div>
            <p className={s.addrLabel}>
              <PinIcon size={16} /> Our hotels
            </p>
            {PROPERTIES.map((p) => (
              <p key={p.slug} className={s.addr}>
                <strong>{p.name}:</strong> {p.line1}, {p.line2}, Bhubaneswar {p.pin} ·{' '}
                <a href={p.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.map}>
                  Map
                </a>
              </p>
            ))}
          </div>
          <ul>
            {TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
