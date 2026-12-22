import Link from 'next/link';
import { ALL_PAGES, FULL_ADDRESS, SITE, whatsappLink } from '@/data/site';
import { ChatIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons';
import { HotelLogo } from './HotelLogo';
import s from './Footer.module.scss';

export function Footer() {
  const half = Math.ceil(ALL_PAGES.length / 2);
  const columns = [ALL_PAGES.slice(0, half), ALL_PAGES.slice(half)];

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>
          <Link className={s.logo} href="/" aria-label={SITE.name + " home"}>
            <HotelLogo />
            <span>{SITE.name}</span>
          </Link>
          <p className={s.tag}>{SITE.tagline}.</p>
          <a
            className={s.chat}
            href={whatsappLink(`Hello ${SITE.name}, I would like to enquire about a stay.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ChatIcon size={16} /> Chat on WhatsApp
          </a>
        </div>

        {columns.map((links, i) => (
          <div className={s.col} key={i}>
            <h3>{i === 0 ? 'Explore' : 'Plan'}</h3>
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </div>
        ))}

        <div className={s.col}>
          <h3>Find us</h3>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.row}>
            <PinIcon size={16} />
            <span>{FULL_ADDRESS}</span>
          </a>
          <a href={SITE.phoneHref} className={s.row}>
            <PhoneIcon size={16} />
            <span>{SITE.phone}</span>
          </a>
        </div>
      </div>

      <p className={s.big} aria-hidden="true">
        Aradhya
      </p>

      <div className={s.bar}>
        <span>
          Designed and Developed By{' '}
          <a href="https://credencesoft.in/" target="_blank" rel="noopener noreferrer">
            CredenceSoft
          </a>
          , Powered By{' '}
          <a href="https://bookonepms.com/" target="_blank" rel="noopener noreferrer">
            BookOne
          </a>
          .
        </span>
        <span>Room rates are indicative and subject to availability. Please confirm with the front desk.</span>
        <a href="#page-top">Back to top &uarr;</a>
      </div>
    </footer>
  );
}
