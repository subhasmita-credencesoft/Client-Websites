import { TRANSIT_ROUTES, TRANSIT_TIPS, type TransitRoute } from '@features/discovery/data/transit';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { CarIcon, ClockIcon, CompassIcon, PinIcon } from '@shared/ui/Icons/Icons';
import { SectionHeading } from '@shared/ui/SectionHeading/SectionHeading';
import s from './HowToReach.module.scss';

function RouteIcon({ name }: { name: TransitRoute['icon'] }) {
  if (name === 'road') return <CarIcon size={26} />;
  if (name === 'rail') return <ClockIcon size={26} />;
  return <CompassIcon size={26} />;
}

interface Props {
  hotelName: string;
  fullAddress: string;
  mapsUrl: string;
}

export function HowToReach({ hotelName, fullAddress, mapsUrl }: Props) {
  return (
    <section className={s.section} aria-labelledby="reach-title">
      <SectionHeading
        id="reach-title"
        eyebrow="Getting here"
        title={`Your way to ${hotelName}`}
        lead="Bhubaneswar is well connected by rail, road and air. Distances and times are approximate."
      />

      <div className={s.grid}>
        {TRANSIT_ROUTES.map((route, i) => (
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
            <p className={s.addr}>{fullAddress}</p>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={s.map}>
              Open in Google Maps
            </a>
          </div>
          <ul>
            {TRANSIT_TIPS.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
