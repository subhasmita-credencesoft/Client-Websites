import { FULL_ADDRESS, SITE } from '@/data/site';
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
              Behind the Lighthouse, at Baliapanda
            </h2>
            <p className={s.address}>{FULL_ADDRESS}</p>

            <ul className={s.points}>
              <li>A short walk to Puri Beach.</li>
              <li>Local transport (auto or cab) to Shree Jagannath Temple.</li>
            </ul>

            <div className={s.actions}>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.primary}>
                <PinIcon size={16} /> Get directions
              </a>
              <a href={SITE.phoneHref} className={s.secondary}>
                <PhoneIcon size={16} /> {SITE.phone}
              </a>
            </div>
          </div>

          <div className={s.map} aria-hidden="true">
            <span className={s.pin}>
              <PinIcon size={28} />
            </span>
            <p>Hotel Aradhya</p>
            <small>Lighthouse Lane, Baliapanda</small>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
