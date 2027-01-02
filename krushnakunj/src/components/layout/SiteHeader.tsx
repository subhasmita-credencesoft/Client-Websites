"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { directBookingUrl, resortProfile, siteNavigationLinks } from "@/content/resort";
import photos from "@/content/photos.json";
import { useAppDispatch, useAppSelector } from "@/store";
import {
  closeNavigationMenu,
  setLightboxPhotoIndex,
  toggleAnimationsPaused,
  toggleNavigationMenu,
} from "@/store/uiSlice";
import MediaImage from "../ui/MediaImage";

export default function SiteHeader() {
  const { navigationMenuOpen, animationsPaused } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const [hasScrolled, setHasScrolled] = useState(false);

  const handleCloseMenu = () => dispatch(closeNavigationMenu());

  useEffect(() => {
    dispatch(closeNavigationMenu());
    dispatch(setLightboxPhotoIndex(null));
  }, [pathname, dispatch]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") dispatch(closeNavigationMenu());
    };
    addEventListener("keydown", handleKeyDown);
    return () => removeEventListener("keydown", handleKeyDown);
  }, [dispatch]);

  useEffect(() => {
    const syncScrollState = () => setHasScrolled(window.scrollY > 24);
    syncScrollState();
    addEventListener("scroll", syncScrollState, { passive: true });
    return () => removeEventListener("scroll", syncScrollState);
  }, [pathname]);

  const isRouteActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href);

  const headerClassName = [
    "site-header",
    navigationMenuOpen ? "site-header--open" : "",
    pathname === "/" && !hasScrolled && !navigationMenuOpen ? "site-header--transparent" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <header className={headerClassName}>
        <Link
          className="site-header__logo"
          href="/"
          onClick={handleCloseMenu}
          aria-label={`${resortProfile.fullName} home`}
        >
          <MediaImage path={photos.logo} alt="" eager priority="high" decorative />
        </Link>

        <nav className="site-header__links label-caps" aria-label="Main">
          {siteNavigationLinks.map((navItem) => (
            <Link
              key={navItem.href}
              href={navItem.href}
              onClick={handleCloseMenu}
              aria-current={isRouteActive(navItem.href) ? "page" : undefined}
            >
              <span>{navItem.label}</span>
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <a className="site-header__cta label-caps" href={directBookingUrl} onClick={handleCloseMenu}>
            <span>Book now</span>
            <span className="site-header__cta-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <button
            type="button"
            className="site-header__menu-btn"
            onClick={() => dispatch(toggleNavigationMenu())}
            aria-expanded={navigationMenuOpen}
            aria-controls="mobile-drawer"
            aria-label={navigationMenuOpen ? "Close menu" : "Open menu"}
          >
            <span className="site-header__menu-ring" aria-hidden="true" />
            <span className="site-header__menu-icon" aria-hidden="true">
              <span className="site-header__menu-line" />
              <span className="site-header__menu-line" />
              <span className="site-header__menu-line" />
            </span>
          </button>
        </div>
        <span className="site-header__progress" aria-hidden="true" />
      </header>

      <nav
        id="mobile-drawer"
        className={`mobile-drawer ${navigationMenuOpen ? "mobile-drawer--open" : ""}`}
        aria-label="Mobile navigation"
        inert={!navigationMenuOpen}
        data-lenis-prevent
      >
        <div className="mobile-drawer__backdrop" aria-hidden="true">
          <MediaImage path={photos.hero} alt="" className="mobile-drawer__backdrop-photo" priority="low" decorative />
          <span className="mobile-drawer__backdrop-scrim" />
        </div>

        <div className="mobile-drawer__header">
          <span className="label-caps mobile-drawer__kicker">
            {resortProfile.fullName} · {resortProfile.place}
          </span>
        </div>

        <ul className="mobile-drawer__list">
          {siteNavigationLinks.map((navItem, index) => (
            <li key={navItem.href} className="mobile-drawer__item">
              <Link
                href={navItem.href}
                className="mobile-drawer__link"
                onClick={handleCloseMenu}
                aria-current={isRouteActive(navItem.href) ? "page" : undefined}
              >
                <span className="mobile-drawer__index label-caps" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mobile-drawer__label">{navItem.label}</span>
                <span className="mobile-drawer__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobile-drawer__footer">
          <a
            className="button button--primary label-caps mobile-drawer__cta"
            href={directBookingUrl}
            onClick={handleCloseMenu}
          >
            <span>Book your stay</span>
            <span aria-hidden="true">↗</span>
          </a>
          <div className="mobile-drawer__contact">
            <a
              className="label-caps mobile-drawer__phone"
              href={`tel:${resortProfile.phones[0].replace(/\s/g, "")}`}
              onClick={handleCloseMenu}
            >
              {resortProfile.phones[0]}
            </a>
            <div className="mobile-drawer__socials">
              {resortProfile.socials.map((social) => (
                <a
                  key={social.name}
                  className="label-caps"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={handleCloseMenu}
                >
                  {social.name} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <button
        type="button"
        className={`motion-toggle ${animationsPaused ? "motion-toggle--paused" : ""}`}
        onClick={() => dispatch(toggleAnimationsPaused())}
        aria-pressed={animationsPaused}
        aria-label="Pause animations"
        title="Pause animations"
      >
        <i />
        <i />
        <i />
        <i />
        <i />
      </button>

      <a
        className="whatsapp-fab label-caps"
        href={`https://wa.me/${resortProfile.whatsapp}`}
        target="_blank"
        rel="noreferrer"
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.5-.1-1.1-.3-1.9-.7-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.6-.4.8-.4h.6c.2 0 .5 0 .7.6.3.6.9 2.2 1 2.4.1.2.1.4 0 .6-.1.2-.2.3-.3.5l-.4.5c-.2.2-.3.4-.1.7.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1.2-.2.8-.9 1-1.2.2-.3.4-.2.7-.1.3.1 1.9.9 2.2 1.1.3.2.5.2.6.4.1.1.1.7-.1 1.4Z" />
        </svg>
        WhatsApp
      </a>
    </>
  );
}
