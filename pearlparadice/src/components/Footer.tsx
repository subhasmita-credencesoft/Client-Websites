import React from 'react';
import Link from 'next/link';
import { useHotelContact } from './HotelContact';

const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Amenities', href: '/amenities' },
  // { label: 'Events', href: '/events' },
  { label: 'Explore Puri', href: '/explore' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

const Footer: React.FC = () => {
  const {contact: CONTACT_INFO} = useHotelContact();
  return (
    <footer className="bg-zinc-950 text-zinc-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 pt-16 md:pt-20 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
          <div className="md:col-span-2 lg:col-span-1">
            <img
              src="/pearlparadiselogo.jpg"
              alt="Hotel Pearl Paradise Logo"
              loading="lazy"
              className="h-12 w-auto mb-4"
            />
            <p className="font-sans font-medium tracking-[0.1em] text-amber-400 text-lg">
              HOTEL PEARL PARADISE
            </p>
            <p className="text-sm leading-relaxed mt-4 mb-0 max-w-md">
              Comfortable, value-focused accommodation minutes from Puri Beach —
              with easy access to the Shree Jagannath Temple and the best of Puri, Odisha.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[
                {
                  icon: 'tabler:brand-instagram',
                  label: 'Instagram',
                  href: CONTACT_INFO.instagram,
                },
                {
                  icon: 'tabler:brand-facebook',
                  label: 'Facebook',
                  href: CONTACT_INFO.facebook,
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 border border-zinc-800 flex items-center justify-center hover:border-amber-500/60 hover:text-amber-400 transition-colors"
                >
                  <iconify-icon icon={social.icon} className="text-base" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white font-serif text-lg">Explore</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:block sm:space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-amber-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-serif text-lg">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="leading-relaxed">{CONTACT_INFO.locationSubtitle}</li>
              <li>Puri, Odisha – 752002, India</li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, '')}`}
                  className="hover:text-amber-400 transition-colors"
                >
                  {CONTACT_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-amber-400 transition-colors break-all"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800/80 mt-12 md:mt-16 pt-8 flex flex-col items-center justify-between gap-3 sm:flex-row text-center sm:text-left">
          <p className="text-xs text-zinc-500 mb-0">
            © {new Date().getFullYear()} Hotel Pearl Paradise. All rights reserved.
          </p>
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-600 mb-0">
            Puri · Odisha · India
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
