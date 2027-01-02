import Link from "next/link";
import { ambientFooterVideo, directBookingUrl, resortProfile, siteNavigationLinks } from "@/content/resort";
import photos from "@/content/photos.json";
import MediaImage from "../ui/MediaImage";
import AmbientFooterVideo from "./AmbientFooterVideo";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <AmbientFooterVideo src={ambientFooterVideo.src} poster={ambientFooterVideo.poster} />

      <div className="site-footer__container">
        <div className="site-footer__intro">
          <span className="site-footer__eyebrow">Your Konkan escape</span>
          <p>Slow down, settle in, and make yourself at home.</p>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" className="site-footer__lockup" aria-label={`${resortProfile.fullName} home`}>
              <MediaImage path={photos.logo} alt="" className="site-footer__logo" priority="low" decorative />
            </Link>
            <p className="site-footer__summary">
              A relaxed garden stay near Nagaon Beach, made for family time, celebrations, and easy coastal days.
            </p>
            <a className="site-footer__cta" href={directBookingUrl}>
              Plan your stay <span aria-hidden="true">&#x2197;</span>
            </a>
          </div>

          <nav className="site-footer__group" aria-label="Explore">
            <h2 className="site-footer__title">Explore</h2>
            <ul className="site-footer__list">
              {siteNavigationLinks.map((navItem) => (
                <li key={navItem.href}>
                  <Link href={navItem.href}>{navItem.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer__group">
            <h2 className="site-footer__title">Get in touch</h2>
            <ul className="site-footer__list site-footer__list--contact">
              {resortProfile.phones.map((phoneNumber) => (
                <li key={phoneNumber}>
                  <a href={`tel:${phoneNumber.replace(/\s/g, "")}`}>{phoneNumber}</a>
                </li>
              ))}
              <li>
                <a className="site-footer__email" href={`mailto:${resortProfile.email}`}>
                  {resortProfile.email}
                </a>
              </li>
              <li>
                <a className="site-footer__highlight-link" href={resortProfile.website} target="_blank" rel="noreferrer">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
                  </svg>
                  <span>Visit our website</span>
                  <span className="site-footer__highlight-arrow" aria-hidden="true">&#x2197;</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__group site-footer__location">
            <h2 className="site-footer__title">Find us</h2>
            <p>{resortProfile.address}</p>
            <a
              className="site-footer__highlight-link site-footer__directions"
              href={resortProfile.directions}
              target="_blank"
              rel="noreferrer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11Z" />
                <circle cx="12" cy="10" r="2.2" />
              </svg>
              <span>Get directions</span>
              <span className="site-footer__highlight-arrow" aria-hidden="true">&#x2197;</span>
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copy">
            Designed and Developed By{" "}
            <a href="https://credencesoft.in/" target="_blank" rel="noreferrer">
              CredenceSoft
            </a>
            , Powered By{" "}
            <a href="https://bookonepms.com/" target="_blank" rel="noreferrer">
              BookOne
            </a>
            .
          </p>
          <nav className="site-footer__socials" aria-label="Social media">
            {resortProfile.socials.map((socialProfile) => (
              <a key={socialProfile.name} href={socialProfile.href} target="_blank" rel="noreferrer">
                {socialProfile.name}
                <span aria-hidden="true">&#x2197;</span>
              </a>
            ))}
          </nav>
          <a className="site-footer__top" href="#top" aria-label="Back to top">
            Back to top &#x2191;
          </a>
        </div>
      </div>
    </footer>
  );
}
