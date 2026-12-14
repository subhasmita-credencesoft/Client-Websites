import { ClockIcon, PhoneIcon, PinIcon } from '@shared/ui/Icons/Icons';
import s from './ContactDetails.module.scss';

interface Props {
  phone: string;
  phoneHref: string;
  mapsUrl: string;
  fullAddress: string;
}

export function ContactDetails({ phone, phoneHref, mapsUrl, fullAddress }: Props) {
  return (
    <div className={s.wrap}>
      <a href={phoneHref} className={s.card}>
        <span className={s.icon}>
          <PhoneIcon size={22} />
        </span>
        <div>
          <h3>Call us</h3>
          <p>{phone}</p>
        </div>
      </a>

      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={s.card}>
        <span className={s.icon}>
          <PinIcon size={22} />
        </span>
        <div>
          <h3>Visit us</h3>
          <p>{fullAddress}</p>
        </div>
      </a>

      <div className={s.card}>
        <span className={s.icon}>
          <ClockIcon size={22} />
        </span>
        <div>
          <h3>Check-in</h3>
          <p>Please confirm check-in and check-out times when you reserve. Call or WhatsApp the front desk with your dates.</p>
        </div>
      </div>
    </div>
  );
}
