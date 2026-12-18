import { FULL_ADDRESS, SITE } from '@/data/site';
import { ClockIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './ContactDetails.module.scss';

export function ContactDetails() {
  return (
    <div className={s.wrap}>
      <a href={SITE.phoneHref} className={s.card}>
        <span className={s.icon}>
          <PhoneIcon size={22} />
        </span>
        <div>
          <h3>Call us</h3>
          <p>{SITE.phone}</p>
        </div>
      </a>

      <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.card}>
        <span className={s.icon}>
          <PinIcon size={22} />
        </span>
        <div>
          <h3>Visit us</h3>
          <p>{FULL_ADDRESS}</p>
        </div>
      </a>

      <div className={s.card}>
        <span className={s.icon}>
          <ClockIcon size={22} />
        </span>
        <div>
          <h3>Front desk</h3>
          <p>Open 24 hours. Check-in and check-out times can vary by booking channel, so please confirm when you reserve.</p>
        </div>
      </div>
    </div>
  );
}
