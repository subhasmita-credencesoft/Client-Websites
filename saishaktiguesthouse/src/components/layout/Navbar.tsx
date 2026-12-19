"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Icon } from "@iconify/react";
import { IMAGES, NAV_LINKS, SITE_CONFIG } from "@/config/site";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  closeMobileMenu,
  setNavScrolled,
  toggleMobileMenu,
} from "@/store/slices/uiSlice";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { isNavScrolled, isMobileMenuOpen } = useAppSelector(
    (state) => state.ui
  );

  useEffect(() => {
    const onScroll = () => {
      dispatch(setNavScrolled(window.scrollY > window.innerHeight * 0.3));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [dispatch]);

  useEffect(() => {
    dispatch(closeMobileMenu());
  }, [pathname, dispatch]);

  return (
    <>
      <header
        className={`${styles.nav} ${isNavScrolled ? styles.scrolled : ""}`.trim()}
      >
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            <Image
              src={IMAGES.logo}
              alt={SITE_CONFIG.name}
              width={44}
              height={44}
              priority
              className={styles.logoImg}
            />
            <span className={styles.logoText}>{SITE_CONFIG.name}</span>
          </Link>

          <nav className={styles.links} aria-label="Primary">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.link} ${active ? styles.active : ""}`.trim()}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className={styles.right}>
            <a href={`tel:${SITE_CONFIG.phone}`} className={styles.hostLink}>
              <Icon icon="lucide:phone" width={14} />
              <span>Call Now</span>
            </a>

            <Link href="/contact" className={styles.pillBtn}>
              <span>Book Now</span>
              <span className={styles.userCircle}>
                <Icon icon="lucide:user" width={12} />
              </span>
            </Link>

            <button
              type="button"
              className={styles.hamburger}
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <Icon icon="lucide:x" width={20} />
              ) : (
                <Icon icon="lucide:menu" width={20} />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        className={`${styles.mobileMenu} ${
          isMobileMenuOpen ? styles.open : ""
        }`.trim()}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className={styles.mobileHeader}>
          <Image
            src={IMAGES.logo}
            alt={SITE_CONFIG.name}
            width={48}
            height={48}
            className={styles.mobileLogo}
          />
          <p className={styles.mobileBrand}>{SITE_CONFIG.name}</p>
        </div>

        <div className={styles.mobileInner}>
          {NAV_LINKS.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${styles.mobileLink} ${
                pathname === item.href ? styles.mobileActive : ""
              }`.trim()}
            >
              <span className={styles.mobileIndex}>
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span>{item.label}</span>
              <Icon icon="lucide:chevron-right" width={16} />
            </Link>
          ))}

          <div className={styles.mobileActions}>
            <a href={`tel:${SITE_CONFIG.phone}`} className={styles.mobileCall}>
              <Icon icon="lucide:phone" width={16} />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
              className={styles.mobileWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon icon="lucide:message-circle" width={16} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
