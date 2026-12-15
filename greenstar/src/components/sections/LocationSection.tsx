import { PROPERTIES } from '@/data/site';
import { Reveal } from '@/components/ui/Reveal';
import { PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './LocationSection.module.scss';

export function LocationSection() {
  return (
    <section className={s.section} aria-labelledby="location-title">
      <Reveal>
        <div className={s.panel}>
          <div>
            <p className={s.eyebrow}>Find us</p>
            <h2 id="location-title" className={s.title}>
              Two hotels, one welcome
            </h2>
            {PROPERTIES.map((p) => (
              <p key={p.slug} className={s.address}>
                <strong>{p.name}:</strong> {p.line1}, {p.line2}, Bhubaneswar, Odisha {p.pin}
              </p>
            ))}

            <ul className={s.points}>
              <li>The Greenstar Inn: about 1 km from Biju Patnaik International Airport.</li>
              <li>The Greenstar Inn Premium: near SUM Hospital, with casual eateries within a 5-minute walk.</li>
              <li>Free parking at the hotels.</li>
            </ul>

            <div className={s.actions}>
              {PROPERTIES.map((p, i) => (
                <a key={p.slug} href={p.mapsUrl} target="_blank" rel="noopener noreferrer" className={i === 0 ? s.primary : s.secondary}>
                  <PinIcon size={16} /> {p.short}
                </a>
              ))}
              {PROPERTIES.map((property) => <a key={property.slug} href={property.phoneHref} className={s.secondary}><PhoneIcon size={16} /> {property.short}: {property.phone}</a>)}
            </div>
          </div>

          <div className={s.map} aria-hidden="true">
            <span className={s.pin}>
              <PinIcon size={28} />
            </span>
            <p>The Greenstar Inn</p>
            <small>Airport · SUM Hospital, Bhubaneswar</small>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
