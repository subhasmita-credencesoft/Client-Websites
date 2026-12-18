import { FULL_ADDRESS, SITE } from '@/data/site';
import { CarIcon, ClockIcon, CompassIcon, PinIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './HowToReach.module.scss';

const ROUTES = [
  {
    icon: 'air',
    title: 'By air',
    lead: 'Biju Patnaik International Airport, Bhubaneswar',
    text: 'The nearest airport is about 60 km from Puri, roughly 1.5 to 2 hours by taxi. Pre-book a cab or ask us to arrange one.',
  },
  {
    icon: 'rail',
    title: 'By rail',
    lead: 'Puri Railway Station',
    text: 'Puri is the end of the line, with direct trains from Kolkata, Delhi, Chennai and Bhubaneswar. From the station, take an auto or cab to Baliapanda.',
  },
  {
    icon: 'road',
    title: 'By road',
    lead: 'Bhubaneswar to Puri, about 60 km',
    text: 'A fast, well-surfaced highway runs from Bhubaneswar to Puri. Konark is about 35 km along the coastal Marine Drive.',
  },
] as const;

const TIPS = [
  'Tell us your arrival time and we will help with pick-up options.',
  'Look for the Puri Lighthouse: we are right behind it on Lighthouse Lane.',
  'Auto-rickshaws are the easiest way to reach the temple and Grand Road.',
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
        title="Your way to Baliapanda"
        lead="Puri is easy to reach from across India. Distances and times are approximate and depend on traffic."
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
              <PinIcon size={16} /> Our address
            </p>
            <p className={s.addr}>{FULL_ADDRESS}</p>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.map}>
              Open in Google Maps
            </a>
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
