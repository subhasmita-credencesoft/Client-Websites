import Link from 'next/link';
import { img } from '@/data/assets';
import { ALL_PAGES, PROPERTIES, SITE, whatsappLink } from '@/data/site';
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './Footer.module.scss';

export function Footer() {
  const half = Math.ceil(ALL_PAGES.length / 2);
  const columns = [ALL_PAGES.slice(0, half), ALL_PAGES.slice(half)];

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>
          <Link href="/" className={s.logoLink} aria-label={`${SITE.name} – home`}>
            <img loading="lazy" decoding="async" src={img('logo', 207)} alt={SITE.name} width={207} height={76} className={s.logoImg} />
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
          {PROPERTIES.map((p) => (
            <div key={p.slug} className={s.propertyContact}>
              <Link href={`/${p.slug}/`}>{p.short} hotel guide</Link>
              <a href={p.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.row}>
                <PinIcon size={16} />
                <span>{p.name}, {p.line1}, {p.line2}, Bhubaneswar, Odisha {p.pin}</span>
              </a>
              <a href={p.phoneHref} className={s.row}><PhoneIcon size={16} /><span>{p.phone} · Check-in {p.checkIn} · Check-out {p.checkOut}</span></a>
            </div>
          ))}
          <a href={SITE.phoneHref} className={s.row}>
            <PhoneIcon size={16} />
            <span>{SITE.phone}</span>
          </a>
          <a href={SITE.phone2Href} className={s.row}>
            <PhoneIcon size={16} />
            <span>
              {SITE.phone2} · {SITE.phone2Label}
            </span>
          </a>
          <a href={`mailto:${SITE.email}`} className={s.row}>
            <MailIcon size={16} />
            <span>{SITE.email}</span>
          </a>
          <div className={s.row}>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <span> · </span>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>

      <p className={s.big} aria-hidden="true">
        Greenstar
      </p>

      <div className={s.bar}>
        <span>
          © {new Date().getFullYear()} {SITE.name}, Bhubaneswar. All rights reserved.
        </span>
        <span className={s.credit}>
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
        <span>Rates are indicative and subject to availability. Please confirm with the front desk.</span>
      </div>
    </footer>
  );
}
