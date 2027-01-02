"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar, Download, MapPin, MessageCircle, X } from "lucide-react";
import styles from "./SattePopupBanner.module.scss";

const STORAGE_KEY = "taksonz_satte_2027_popup_dismissed";
const POPUP_DELAY_MS = 3500;
const BROCHURE_URL = "/documents/taksonz-brochure.pdf";
const BROCHURE_FILENAME = "Hotel-The-Taksonz-SATTE-2027-Fact-Sheet.pdf";
const WHATSAPP_URL =
  "https://wa.me/919041133384?text=Hello%20Stephen%2C%20I%20would%20like%20to%20connect%20and%20schedule%20a%20meeting%20with%20Hotel%20The%20Taksonz%2C%20Ludhiana%20at%20SATTE%202027%20(19%E2%80%9321%20Jan%202027%2C%20New%20Delhi).";

export function SattePopupBanner() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    previousFocusRef.current?.focus();
  }, []);

  const reopen = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(true);
  }, []);

  useEffect(() => {
    setMounted(true);

    let alreadyDismissed = false;
    try {
      alreadyDismissed = window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      alreadyDismissed = false;
    }

    if (alreadyDismissed) return;

    const timer = window.setTimeout(() => {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) return;

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, dismiss]);

  function handleBrochureDownload() {
    // Allow native <a download> to start the PDF download immediately.
  }

  if (!mounted) return null;

  return (
    <>
      {!open && (
        <button
          type="button"
          className={styles.reopenPill}
          onClick={reopen}
          aria-label="Open SATTE 2027 exhibition banner"
        >
          <span className={styles.reopenDot} aria-hidden="true" />
          <span>SATTE 2027</span>
        </button>
      )}

      {open && (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="satte-popup-title"
          aria-describedby="satte-popup-desc"
          onClick={(e) => {
            if (e.target === e.currentTarget) dismiss();
          }}
        >
          <div ref={dialogRef} className={styles.dialog}>
            {/* Full-bleed genuine Hotel The Taksonz facade */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/taksonzhome.avif"
              alt="Hotel The Taksonz exterior facade on Grand Trunk Road, Ludhiana"
              className={styles.bgImg}
              width={1600}
              height={1000}
            />
            <div className={styles.overlay} aria-hidden="true" />
            <div className={styles.goldArc} aria-hidden="true" />

            <button
              ref={closeBtnRef}
              type="button"
              className={styles.close}
              aria-label="Close SATTE 2027 banner"
              onClick={dismiss}
            >
              <X size={18} strokeWidth={2.2} />
            </button>

            {/* Top Brand Row */}
            <div className={styles.topBar}>
              <div className={styles.brand}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/logo.png"
                  alt="Hotel The Taksonz official logo"
                  className={styles.brandLogo}
                  width={42}
                  height={42}
                />
                <div className={styles.brandText}>
                  <strong>Hotel The Taksonz</strong>
                  <span>Ludhiana · Punjab</span>
                </div>
              </div>
            </div>

            {/* Hero Overlay Copy & CTAs */}
            <div className={styles.body}>
              <p className={styles.kicker}>Meet Us at</p>
              <h2 id="satte-popup-title" className={styles.title}>
                SATTE <span className={styles.year}>2027</span>
              </h2>
              <p id="satte-popup-desc" className={styles.subtitle}>
                Hotel The Taksonz, Ludhiana is visiting SATTE 2027 from 19–21 January 2027 in New
                Delhi. For any queries, kindly download our B2B Fact Sheet.
              </p>

              <div className={styles.metaRow}>
                <div className={styles.metaItem}>
                  <Calendar size={18} aria-hidden="true" />
                  <div>
                    <strong>Event Dates</strong>
                    <span>Jan 19–21, 2027</span>
                  </div>
                </div>

                <span className={styles.metaDivider} aria-hidden="true" />

                <div className={styles.metaItem}>
                  <MapPin size={18} aria-hidden="true" />
                  <div>
                    <strong>Venue</strong>
                    <span>Yashobhoomi, New Delhi</span>
                  </div>
                </div>
              </div>

              <div className={styles.actions}>
                <a
                  href={BROCHURE_URL}
                  download={BROCHURE_FILENAME}
                  className={styles.goldBtn}
                  onClick={handleBrochureDownload}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download B2B Fact Sheet</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.outlineBtn}
                  onClick={dismiss}
                >
                  <MessageCircle size={16} className={styles.waIcon} aria-hidden="true" />
                  <span>Schedule a Meeting</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Bottom Slim Gold-Bordered Bar */}
            <div className={styles.footerBar}>
              <div className={styles.footerFacts}>
                <span>75 Rooms</span>
                <span className={styles.dot} aria-hidden="true">•</span>
                <span>30–200 MICE Pax</span>
                <span className={styles.dot} aria-hidden="true">•</span>
                <span>Hotel The Taksonz, Ludhiana</span>
              </div>
              <div className={styles.footerLinks}>
                <Link href="/satte-2027/" className={styles.detailsLink} onClick={dismiss}>
                  View Details &rarr;
                </Link>
                <button type="button" className={styles.dismissLink} onClick={dismiss}>
                  Continue to website
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
