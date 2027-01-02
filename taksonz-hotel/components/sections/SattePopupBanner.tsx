"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Download,
  MapPin,
  MessageCircle,
  X,
} from "lucide-react";
import styles from "./SattePopupBanner.module.scss";

const STORAGE_KEY = "taksonz_satte_2027_popup_dismissed";
const EVENT_START_MS = Date.parse("2027-01-19T10:00:00+05:30");
const EVENT_END_MS = Date.parse("2027-01-21T18:00:00+05:30");
const BROCHURE_URL = "/documents/taksonz-brochure.pdf";
const GM_PHONE_DISPLAY = "+91 90411 33384";
const WHATSAPP_URL =
  "https://wa.me/919041133384?text=Hello%20Stephen%2C%20I%20would%20like%20to%20schedule%20a%20meeting%20with%20Hotel%20The%20Taksonz%20at%20SATTE%202027.";

interface CountdownState {
  phase: "upcoming" | "live" | "ended";
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function getCountdown(): CountdownState {
  const now = Date.now();
  if (now >= EVENT_END_MS) {
    return { phase: "ended", days: "00", hours: "00", minutes: "00", seconds: "00" };
  }
  if (now >= EVENT_START_MS) {
    return { phase: "live", days: "00", hours: "00", minutes: "00", seconds: "00" };
  }
  const diff = Math.max(0, EVENT_START_MS - now);
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1_000);
  const pad = (n: number) => String(n).padStart(2, "0");

  return {
    phase: "upcoming",
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
}

export function SattePopupBanner() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [countdown, setCountdown] = useState<CountdownState | null>(null);
  const [copied, setCopied] = useState(false);
  const [brochureNotice, setBrochureNotice] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const dismiss = useCallback(() => {
    setOpen(false);
    setBrochureNotice(null);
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
    setCountdown(getCountdown());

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
    }, 550);

    return () => window.clearTimeout(timer);
  }, []);

  // Live countdown ticker while modal is open
  useEffect(() => {
    if (!open) return;
    setCountdown(getCountdown());
    const id = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(id);
  }, [open]);

  // Body scroll lock, Escape to close, and keyboard focus trap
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

  async function handleBrochureClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    setBrochureNotice(null);

    try {
      const res = await fetch(BROCHURE_URL, { method: "HEAD", cache: "no-store" });
      if (res.ok) {
        const link = document.createElement("a");
        link.href = BROCHURE_URL;
        link.download = "taksonz-brochure.pdf";
        link.rel = "noopener";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return;
      }
    } catch {
      // Fallback below
    }

    setBrochureNotice(
      "Brochure PDF will be available shortly. Request the latest Fact Sheet directly via WhatsApp."
    );
  }

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText(GM_PHONE_DISPLAY);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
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
            <button
              ref={closeBtnRef}
              type="button"
              className={styles.close}
              aria-label="Close SATTE 2027 banner"
              onClick={dismiss}
            >
              <X size={18} strokeWidth={2.2} />
            </button>

            {/* Left Brand & Countdown Panel */}
            <div className={styles.visual}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/taksonzhome.avif"
                alt="Hotel The Taksonz exterior facade on Grand Trunk Road, Ludhiana"
                className={styles.bgImg}
                width={420}
                height={520}
              />
              <div className={styles.visualOverlay} aria-hidden="true" />

              <div className={styles.visualTop}>
                <div className={styles.brandRow}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.png"
                    alt="Hotel The Taksonz"
                    className={styles.brandLogo}
                    width={38}
                    height={38}
                  />
                  <div className={styles.brandText}>
                    <strong>Hotel The Taksonz</strong>
                    <span>3-Star · Ludhiana</span>
                  </div>
                </div>
              </div>

              <div className={styles.visualBottom}>
                <span className={styles.datePill}>
                  <Calendar size={12} aria-hidden="true" />
                  Jan 19–21, 2027
                </span>

                <p className={styles.venueRow}>
                  <MapPin size={15} aria-hidden="true" />
                  <span>Yashobhoomi Convention Centre, New Delhi</span>
                </p>

                {countdown?.phase === "upcoming" && (
                  <div className={styles.countdown} aria-label="Countdown to SATTE 2027">
                    <div className={styles.timeBox}>
                      <strong>{countdown.days}</strong>
                      <span>Days</span>
                    </div>
                    <div className={styles.timeBox}>
                      <strong>{countdown.hours}</strong>
                      <span>Hrs</span>
                    </div>
                    <div className={styles.timeBox}>
                      <strong>{countdown.minutes}</strong>
                      <span>Min</span>
                    </div>
                    <div className={styles.timeBox}>
                      <strong>{countdown.seconds}</strong>
                      <span>Sec</span>
                    </div>
                  </div>
                )}

                {countdown?.phase === "live" && (
                  <p className={styles.countdownLive}>SATTE 2027 is live now — connect with us.</p>
                )}

                {countdown?.phase === "ended" && (
                  <p className={styles.countdownLive}>Connect for 2027–28 B2B Net Trade Tariffs.</p>
                )}
              </div>
            </div>

            {/* Right Content & Conversion Actions */}
            <div className={styles.content}>
              <p className={styles.eyebrow}>B2B Travel Trade Exhibition</p>
              <h2 id="satte-popup-title" className={styles.title}>
                Meet Hotel The Taksonz at SATTE 2027
              </h2>
              <p id="satte-popup-desc" className={styles.lead}>
                Partner with Ludhiana&apos;s solar-powered 3-star hotel directly opposite the
                Railway Station for 2027–28 Net B2B tariffs, group series, and corporate MICE.
              </p>

              <div className={styles.metrics}>
                <div>
                  <strong>75</strong>
                  <span>Total Rooms</span>
                </div>
                <div>
                  <strong>30–200</strong>
                  <span>MICE Pax</span>
                </div>
                <div>
                  <strong>2 Min</strong>
                  <span>To Station</span>
                </div>
              </div>

              <div className={styles.actions}>
                <a
                  href="/satte-2027/index.html"
                  className={styles.primaryBtn}
                  onClick={dismiss}
                >
                  <span>Explore SATTE 2027</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.whatsappBtn}
                  onClick={dismiss}
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Schedule Meeting</span>
                </a>
              </div>

              <div className={styles.utilityRow}>
                <a
                  href={BROCHURE_URL}
                  download="taksonz-brochure.pdf"
                  className={styles.brochureLink}
                  onClick={handleBrochureClick}
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download Fact Sheet (PDF)</span>
                </a>

                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyPhone}
                  aria-label="Copy General Manager phone number"
                >
                  {copied ? (
                    <>
                      <Check size={14} aria-hidden="true" />
                      <span>Copied {GM_PHONE_DISPLAY}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      <span>{GM_PHONE_DISPLAY}</span>
                    </>
                  )}
                </button>
              </div>

              {brochureNotice && (
                <p className={styles.statusNote} role="status">
                  {brochureNotice}{" "}
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Request via WhatsApp
                  </a>
                </p>
              )}

              <div className={styles.footerRow}>
                <span className={styles.repName}>
                  GM: <strong>Stephen Rodrigues</strong>
                </span>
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
