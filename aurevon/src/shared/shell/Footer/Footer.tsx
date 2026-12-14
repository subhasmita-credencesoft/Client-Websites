import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChatIcon, PhoneIcon, PinIcon } from '@shared/ui/Icons/Icons';
import s from './Footer.module.scss';

export interface FooterPageLink {
  readonly href: string;
  readonly label: string;
}

interface Props {
  brandName: string;
  logoSrc: string;
  shortName: string;
  tagline: string;
  whatsappHref: string;
  pages: readonly FooterPageLink[];
  mapsUrl: string;
  address: string;
  phone: string;
  phoneHref: string;
  credit: ReactNode;
}

export function Footer({
  brandName,
  logoSrc,
  shortName,
  tagline,
  whatsappHref,
  pages,
  mapsUrl,
  address,
  phone,
  phoneHref,
  credit,
}: Props) {
  const half = Math.ceil(pages.length / 2);
  const columns = [pages.slice(0, half), pages.slice(half)];

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>
          <Link href="/" className={s.logoLink} aria-label={`${brandName} – home`}>
            <img src={logoSrc} alt={brandName} className={s.logoImg} />
          </Link>
          <p className={s.tag}>{tagline}.</p>
          <a className={s.chat} href={whatsappHref} target="_blank" rel="noopener noreferrer">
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
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={s.row}>
            <PinIcon size={16} />
            <span>{address}</span>
          </a>
          <a href={phoneHref} className={s.row}>
            <PhoneIcon size={16} />
            <span>{phone}</span>
          </a>
        </div>
      </div>

      <p className={s.big} aria-hidden="true">
        {shortName}
      </p>

      <div className={s.bar}>
        <span>{credit}</span>
        <span>Rates are indicative and subject to availability. Please confirm with the front desk.</span>
      </div>
    </footer>
  );
}
