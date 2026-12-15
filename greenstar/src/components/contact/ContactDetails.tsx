import { PROPERTIES, SITE } from '@/data/site';
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './ContactDetails.module.scss';

export function ContactDetails() {
  return (
    <div className={s.wrap}>
      <a href={SITE.phoneHref} className={s.card}>
        <span className={s.icon}>
          <PhoneIcon size={22} />
        </span>
        <div>
          <h3>Bookings</h3>
          <p>{SITE.phone}</p>
        </div>
      </a>

      <a href={SITE.phone2Href} className={s.card}>
        <span className={s.icon}>
          <PhoneIcon size={22} />
        </span>
        <div>
          <h3>{SITE.phone2Label}</h3>
          <p>{SITE.phone2}</p>
        </div>
      </a>

      {PROPERTIES.map((p) => (
        <a key={p.slug} href={p.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.card}>
          <span className={s.icon}>
            <PinIcon size={22} />
          </span>
          <div>
            <h3>{p.name}</h3>
            <p>
              {p.line1}, {p.line2}, Bhubaneswar {p.pin}
            </p>
          </div>
        </a>
      ))}

      <a href={`mailto:${SITE.email}`} className={s.card}>
        <span className={s.icon}>
          <MailIcon size={22} />
        </span>
        <div>
          <h3>Email</h3>
          <p>{SITE.email}</p>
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
