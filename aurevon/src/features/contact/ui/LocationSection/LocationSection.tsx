import { Reveal } from '@shared/motion/Reveal/Reveal';
import { PhoneIcon, PinIcon } from '@shared/ui/Icons/Icons';
import s from './LocationSection.module.scss';

interface Props {
  hotelName: string;
  line1: string;
  plusCode?: string;
  fullAddress: string;
  mapsUrl: string;
  phone: string;
  phoneHref: string;
}

export function LocationSection({ hotelName, line1, plusCode, fullAddress, mapsUrl, phone, phoneHref }: Props) {
  return (
    <section className={s.section} aria-labelledby="location-title">
      <Reveal>
        <div className={s.panel}>
          <div>
            <p className={s.eyebrow}>Find us</p>
            <h2 id="location-title" className={s.title}>
              On AIIMS Road, Patrapada
            </h2>
            <p className={s.address}>{fullAddress}</p>

            <ul className={s.points}>
              <li>Near the Biju Patnaik State Police Academy.</li>
              <li>On the road to AIIMS Bhubaneswar.</li>
              <li>A cab ride from the airport, the station and the old city.</li>
            </ul>

            <div className={s.actions}>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={s.primary}>
                <PinIcon size={16} /> Get directions
              </a>
              <a href={phoneHref} className={s.secondary}>
                <PhoneIcon size={16} /> {phone}
              </a>
            </div>
          </div>

          <div className={s.map} aria-hidden="true">
            <span className={s.pin}>
              <PinIcon size={28} />
            </span>
            <p>{hotelName}</p>
            <small>{line1}, AIIMS Road</small>
            {plusCode && <small>{plusCode}</small>}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
