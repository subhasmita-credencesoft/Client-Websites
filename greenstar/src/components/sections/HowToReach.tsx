'use client';

import { getProperty, PROPERTIES } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { CarIcon, ClockIcon, CompassIcon, PinIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import s from './HowToReach.module.scss';

const TIPS = [
  'Share your train or flight time when you book and ask the front desk about local transport.',
  'Open the map link for turn-by-turn Google Maps directions to the property.',
  'Call the front desk ahead of arrival if you need landmark guidance.',
];

function RouteIcon({ name }: { name: 'rail' | 'air' | 'road' }) {
  if (name === 'road') return <CarIcon size={26} />;
  if (name === 'rail') return <ClockIcon size={26} />;
  return <CompassIcon size={26} />;
}

export function HowToReach() {
  const booking = useBooking();
  const selectedProperty = getProperty(booking.propertySlug);
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const routes = [
    {
      icon: 'rail' as const,
      title: 'By rail',
      lead: 'Bhubaneswar Railway Station',
      text: isPremium
        ? 'About 9 km from The Greenstar Inn Premium on SUM Hospital Road. Take a cab or auto, and allow extra time at peak hours.'
        : 'About 3.9 km (12 minutes) from The Greenstar Inn in Forest Park. Take a cab or auto, and allow extra time at peak hours.',
    },
    {
      icon: 'air' as const,
      title: 'By air',
      lead: 'Biju Patnaik International Airport',
      text: isPremium
        ? 'Contact The Greenstar Inn Premium on SUM Hospital Road for current airport route and cab directions.'
        : 'The Greenstar Inn is in Forest Park, about 1 km from Biju Patnaik International Airport.',
    },
    {
      icon: 'road' as const,
      title: 'By road',
      lead: isPremium ? 'SUM Hospital Road · Shampur' : 'Forest Park · Airport Road',
      text: `${selectedProperty.name} is at ${selectedProperty.line1}, ${selectedProperty.line2}, Bhubaneswar ${selectedProperty.pin}. Free parking is available.`,
    },
  ];

  return (
    <section className={s.section} aria-labelledby="reach-title">
      <SectionHeading
        id="reach-title"
        eyebrow="Getting here"
        title={`Your way to ${selectedProperty.name}`}
        lead="Bhubaneswar is well connected by rail, road and air. Distances and times are approximate."
      />

      <div className={s.grid}>
        {routes.map((route, i) => (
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
              <PinIcon size={16} /> Address &amp; directions
            </p>
            <p className={s.addr}>
              <strong>{selectedProperty.name}:</strong> {selectedProperty.line1}, {selectedProperty.line2}, Bhubaneswar {selectedProperty.pin} ·{' '}
              <a href={selectedProperty.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.map}>
                Google Maps
              </a>
            </p>
            <p className={s.addr}>
              <strong>Front desk:</strong> <a href={selectedProperty.phoneHref} className={s.map}>{selectedProperty.phone}</a> · {selectedProperty.email}
            </p>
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
