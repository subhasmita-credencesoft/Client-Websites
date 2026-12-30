'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { img } from '@/data/assets';
import { ALL_PAGES, getOtherProperty, getProperty, parsePropertyPath, PROPERTIES, propertyHref, SITE, whatsappLink } from '@/data/site';
import { useBooking } from '@/context/BookingContext';
import { ChatIcon, MailIcon, PhoneIcon, PinIcon } from '@/components/ui/Icons';
import s from './Footer.module.scss';

export function Footer() {
  const booking = useBooking();
  const scoped = booking.isPropertyScoped;
  const pathname = usePathname();
  const { section } = parsePropertyPath(pathname);
  const selectedProperty = getProperty(booking.propertySlug);
  const otherProperty = getOtherProperty(booking.propertySlug);
  const half = Math.ceil(ALL_PAGES.length / 2);
  const columns = [ALL_PAGES.slice(0, half), ALL_PAGES.slice(half)];

  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.brand}>
          <Link href="/" className={s.logoLink} aria-label={`${SITE.name} – home`}>
            <img loading="lazy" decoding="async" src={img(selectedProperty.logo, 207)} alt={scoped ? selectedProperty.name : SITE.name} width={207} height={76} className={s.logoImg} />
          </Link>
          <p className={s.tag}>
            {scoped ? `${selectedProperty.name} · ${selectedProperty.area}, Bhubaneswar.` : `${SITE.tagline}.`}
          </p>
          {(!scoped || selectedProperty.whatsappNumber) ? (
            <a
              className={s.chat}
              href={whatsappLink(`Hello ${scoped ? selectedProperty.name : SITE.name}, I would like to enquire about a stay.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ChatIcon size={16} /> Chat on WhatsApp
            </a>
          ) : (
            <a className={s.chat} href={selectedProperty.phoneHref}>
              <PhoneIcon size={16} /> Call {selectedProperty.phone}
            </a>
          )}
        </div>

        {columns.map((links, i) => (
          <div className={s.col} key={i}>
            <h3>{i === 0 ? 'Explore' : 'Plan'}</h3>
            {links.map((l) => (
              <Link key={l.href} href={booking.hrefFor(l.href)}>
                {l.label}
              </Link>
            ))}
          </div>
        ))}

        <div className={s.col}>
          <h3>Find us</h3>
          {scoped ? (
            <>
              <div className={s.propertyContact}>
                <Link href={booking.hrefFor('/')}>{selectedProperty.name}</Link>
                <a href={selectedProperty.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.row}>
                  <PinIcon size={16} />
                  <span>{selectedProperty.name}, {selectedProperty.line1}, {selectedProperty.line2}, Bhubaneswar, Odisha {selectedProperty.pin}</span>
                </a>
                <a href={selectedProperty.phoneHref} className={s.row}>
                  <PhoneIcon size={16} />
                  <span>{selectedProperty.phone} · Check-in {selectedProperty.checkIn} · Check-out {selectedProperty.checkOut}</span>
                </a>
              </div>
              <a href={SITE.phone2Href} className={s.row}>
                <PhoneIcon size={16} />
                <span>{SITE.phone2} · {SITE.phone2Label}</span>
              </a>
              <a href={`mailto:${selectedProperty.email}`} className={s.row}>
                <MailIcon size={16} />
                <span>{selectedProperty.email}</span>
              </a>
              <Link href={propertyHref(otherProperty.slug, section)}>
                Switch to {otherProperty.name} ({otherProperty.area}) →
              </Link>
            </>
          ) : (
            <>
              {PROPERTIES.map((p) => (
                <div key={p.slug} className={s.propertyContact}>
                  <Link href={`/${p.slug}/`}>{p.name} ({p.area})</Link>
                  <a href={p.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.row}>
                    <PinIcon size={16} />
                    <span>{p.line1}, {p.line2}, Bhubaneswar, Odisha {p.pin}</span>
                  </a>
                  <a href={p.phoneHref} className={s.row}>
                    <PhoneIcon size={16} />
                    <span>{p.phone} · Check-in {p.checkIn} · Check-out {p.checkOut}</span>
                  </a>
                </div>
              ))}
              <a href={SITE.phone2Href} className={s.row}>
                <PhoneIcon size={16} />
                <span>{SITE.phone2} · {SITE.phone2Label}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className={s.row}>
                <MailIcon size={16} />
                <span>{SITE.email}</span>
              </a>
            </>
          )}
          <div className={s.row}>
            <a href={SITE.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
            <span> · </span>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>

      <p className={s.big} aria-hidden="true">
        {scoped ? selectedProperty.short : 'Greenstar'}
      </p>

      <div className={s.bar}>
        <span>
          © {new Date().getFullYear()} {scoped ? selectedProperty.name : SITE.name}, Bhubaneswar. All rights reserved.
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
