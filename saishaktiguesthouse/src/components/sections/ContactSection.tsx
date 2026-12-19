"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { SITE_CONFIG } from "@/config/site";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  resetContact,
  setField,
  submitContact,
  submitError,
  submitSuccess,
} from "@/store/slices/contactSlice";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./ContactSection.module.css";

const ENQUIRY_ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "";

function calculateNights(checkIn: string, checkOut: string): number | null {
  if (!checkIn || !checkOut) return null;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
  const diff = Math.round(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return diff > 0 ? diff : null;
}

export default function ContactSection() {
  const dispatch = useAppDispatch();
  const contact = useAppSelector((state) => state.contact);
  const nights = calculateNights(contact.checkIn, contact.checkOut);

  const buildWhatsAppMessage = () => {
    const lines = [
      `Hello ${SITE_CONFIG.name}, I would like to enquire about a room booking:`,
      `Name: ${contact.name.trim()}`,
      `Phone: ${contact.phone.trim()}`,
      contact.email.trim() ? `Email: ${contact.email.trim()}` : "",
      contact.checkIn ? `Check-in: ${contact.checkIn}` : "",
      contact.checkOut ? `Check-out: ${contact.checkOut}` : "",
      `Guests: ${contact.adults} Adult(s), ${contact.children} Child(ren)`,
      `Room Type: ${contact.roomType}`,
      contact.specialRequest.trim()
        ? `Special Request: ${contact.specialRequest.trim()}`
        : "",
    ].filter(Boolean);

    return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = contact.name.trim();
    const digitsOnlyPhone = contact.phone.replace(/\D/g, "");

    if (!trimmedName || !contact.phone.trim()) {
      dispatch(
        submitError(
          "Please fill in your name and phone number to submit the enquiry."
        )
      );
      return;
    }

    if (digitsOnlyPhone.length < 10) {
      dispatch(
        submitError("Please enter a valid 10-digit mobile or phone number.")
      );
      return;
    }

    if (
      contact.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim())
    ) {
      dispatch(submitError("Please enter a valid email address."));
      return;
    }

    if (
      contact.checkIn &&
      contact.checkOut &&
      contact.checkOut < contact.checkIn
    ) {
      dispatch(
        submitError("Check-out date cannot be earlier than check-in date.")
      );
      return;
    }

    dispatch(submitContact());

    if (ENQUIRY_ENDPOINT) {
      try {
        const res = await fetch(ENQUIRY_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: trimmedName,
            phone: contact.phone.trim(),
            email: contact.email.trim(),
            checkIn: contact.checkIn,
            checkOut: contact.checkOut,
            adults: contact.adults,
            children: contact.children,
            roomType: contact.roomType,
            specialRequest: contact.specialRequest.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        dispatch(submitSuccess());
      } catch {
        dispatch(
          submitError(
            "Unable to submit online right now. Please call us or send your enquiry via WhatsApp."
          )
        );
      }
      return;
    }

    dispatch(submitSuccess());
  };

  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.twoCol}>
          <Reveal direction="left">
            <TiltCard max={4} className={styles.conciergeCard}>
              <div className={styles.conciergeBody}>
                <h2 className={styles.cardTitle}>Get in Touch</h2>

                <div className={styles.infoList}>
                  <div className={styles.infoItem}>
                    <div className={styles.infoIcon}>
                      <Icon icon="lucide:map-pin" width={16} />
                    </div>
                    <div>
                      <span className={styles.infoLabel}>Address</span>
                      <p className={styles.infoValue}>
                        {SITE_CONFIG.address.full}
                      </p>
                    </div>
                  </div>

                  <div className={styles.infoItem}>
                    <div className={styles.infoIcon}>
                      <Icon icon="lucide:phone" width={16} />
                    </div>
                    <div>
                      <span className={styles.infoLabel}>Phone</span>
                      <a
                        href={`tel:${SITE_CONFIG.phone}`}
                        className={styles.infoValue}
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className={styles.infoItem}>
                    <div className={styles.infoIcon}>
                      <Icon icon="lucide:mail" width={16} />
                    </div>
                    <div>
                      <span className={styles.infoLabel}>Email</span>
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className={styles.infoValue}
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className={styles.infoItem}>
                    <div className={styles.infoIcon}>
                      <Icon icon="lucide:clock" width={16} />
                    </div>
                    <div>
                      <span className={styles.infoLabel}>
                        Check-in / Check-out
                      </span>
                      <p className={styles.infoValue}>
                        Check-in: {SITE_CONFIG.checkIn} · Check-out:{" "}
                        {SITE_CONFIG.checkOut}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={styles.quickActions}>
                  <a href={`tel:${SITE_CONFIG.phone}`} className="btn-gold">
                    <Icon icon="lucide:phone" width={15} />
                    Call Us
                  </a>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                    className={styles.waBtn}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon icon="lucide:message-circle" width={15} />
                    WhatsApp
                  </a>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    className="btn-glass"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon icon="lucide:navigation" width={15} />
                    Get Directions
                  </a>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          <Reveal direction="depth" delay={100}>
            <div className={styles.formPanel}>
              <div className={styles.formHead}>
                <div>
                  <span className="eyebrow">Booking Enquiry</span>
                  <h2 className="heading-md">Send Booking Enquiry</h2>
                </div>
                {nights !== null && (
                  <span className={styles.nightsPill}>
                    <Icon icon="lucide:moon" width={14} />
                    {nights} {nights === 1 ? "Night" : "Nights"}
                  </span>
                )}
              </div>

              {contact.status === "submitted" ? (
                <div className={styles.success}>
                  <div className={styles.successRing}>
                    <Icon icon="lucide:check" width={30} />
                  </div>
                  <h3 className={styles.successTitle}>
                    {ENQUIRY_ENDPOINT ? "Thank You!" : "Enquiry Prepared"}
                  </h3>
                  <p className={styles.successText}>
                    {ENQUIRY_ENDPOINT
                      ? "Your enquiry has been received. Our team will contact you shortly regarding availability and your reservation request."
                      : "Your stay summary is ready. Send your request directly via WhatsApp or call us for immediate confirmation."}
                  </p>
                  <div className={styles.successActions}>
                    <a
                      href={buildWhatsAppMessage()}
                      className={styles.waBtn}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icon icon="lucide:message-circle" width={16} />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => dispatch(resetContact())}
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                  <Link href="/" className={styles.backLink}>
                    Back to Home
                  </Link>
                </div>
              ) : (
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label htmlFor="contact-name" className={styles.label}>
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        placeholder="Enter your full name"
                        className={styles.input}
                        value={contact.name}
                        onChange={(e) =>
                          dispatch(
                            setField({ field: "name", value: e.target.value })
                          )
                        }
                        required
                      />
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="contact-phone" className={styles.label}>
                        Mobile Number *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        placeholder="10-digit mobile number"
                        className={styles.input}
                        value={contact.phone}
                        onChange={(e) =>
                          dispatch(
                            setField({ field: "phone", value: e.target.value })
                          )
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com (optional)"
                      className={styles.input}
                      value={contact.email}
                      onChange={(e) =>
                        dispatch(
                          setField({ field: "email", value: e.target.value })
                        )
                      }
                    />
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.field}>
                      <label htmlFor="contact-checkin" className={styles.label}>
                        Check-in Date
                      </label>
                      <input
                        id="contact-checkin"
                        name="checkIn"
                        type="date"
                        className={styles.input}
                        value={contact.checkIn}
                        onChange={(e) =>
                          dispatch(
                            setField({ field: "checkIn", value: e.target.value })
                          )
                        }
                      />
                    </div>

                    <div className={styles.field}>
                      <label
                        htmlFor="contact-checkout"
                        className={styles.label}
                      >
                        Check-out Date
                      </label>
                      <input
                        id="contact-checkout"
                        name="checkOut"
                        type="date"
                        className={styles.input}
                        value={contact.checkOut}
                        onChange={(e) =>
                          dispatch(
                            setField({
                              field: "checkOut",
                              value: e.target.value,
                            })
                          )
                        }
                      />
                    </div>
                  </div>

                  <div className={styles.threeColRow}>
                    <div className={styles.field}>
                      <label htmlFor="contact-adults" className={styles.label}>
                        Adults
                      </label>
                      <select
                        id="contact-adults"
                        name="adults"
                        className={styles.input}
                        value={contact.adults}
                        onChange={(e) =>
                          dispatch(
                            setField({
                              field: "adults",
                              value: Number(e.target.value),
                            })
                          )
                        }
                      >
                        {[1, 2, 3, 4].map((count) => (
                          <option key={count} value={count}>
                            {count}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={styles.field}>
                      <label
                        htmlFor="contact-children"
                        className={styles.label}
                      >
                        Children
                      </label>
                      <select
                        id="contact-children"
                        name="children"
                        className={styles.input}
                        value={contact.children}
                        onChange={(e) =>
                          dispatch(
                            setField({
                              field: "children",
                              value: Number(e.target.value),
                            })
                          )
                        }
                      >
                        {[0, 1, 2, 3].map((count) => (
                          <option key={count} value={count}>
                            {count}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="contact-room" className={styles.label}>
                        Room Type
                      </label>
                      <select
                        id="contact-room"
                        name="roomType"
                        className={styles.input}
                        value={contact.roomType}
                        onChange={(e) =>
                          dispatch(
                            setField({
                              field: "roomType",
                              value: e.target.value,
                            })
                          )
                        }
                      >
                        <option value="Double Bed AC Room">
                          Double Bed AC Room
                        </option>
                        <option value="Triple Bed AC Room">
                          Triple Bed AC Room
                        </option>
                        <option value="Any Available Room">
                          Any Available Room
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-request" className={styles.label}>
                      Special Request
                    </label>
                    <textarea
                      id="contact-request"
                      name="specialRequest"
                      className={`${styles.input} ${styles.textarea}`}
                      rows={3}
                      value={contact.specialRequest}
                      onChange={(e) =>
                        dispatch(
                          setField({
                            field: "specialRequest",
                            value: e.target.value,
                          })
                        )
                      }
                    />
                  </div>

                  {contact.status === "error" && (
                    <p className={styles.error} role="alert">
                      <Icon icon="lucide:alert-circle" width={16} />
                      {contact.errorMessage ||
                        "Please fill in your name and phone number to submit the enquiry."}
                    </p>
                  )}

                  <button
                    type="submit"
                    className={`btn-gold ${styles.submitFull}`}
                    disabled={contact.status === "submitting"}
                  >
                    <Icon icon="lucide:send" width={16} />
                    {contact.status === "submitting"
                      ? "Sending..."
                      : "Send Booking Enquiry"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal direction="depth" delay={120}>
          <div className={styles.mapBlock}>
            <div className={styles.mapHeader}>
              <div>
                <h2 className="heading-md">Our Location</h2>
              </div>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Open Google Maps
                <Icon icon="lucide:external-link" width={14} />
              </a>
            </div>
            <div className={styles.mapWrap}>
              <iframe
                src={SITE_CONFIG.mapEmbedUrl}
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`${SITE_CONFIG.name} Location`}
                className={styles.map}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
