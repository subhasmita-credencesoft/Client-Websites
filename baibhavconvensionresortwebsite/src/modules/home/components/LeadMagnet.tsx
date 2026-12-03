'use client';

import { useRef, useState } from 'react';
import styles from '@/styles/LeadMagnet.module.scss';
import { SITE } from '@/config';
import { trackEvent } from '@/services/analytics';

const BROCHURE_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '';

export default function LeadMagnet() {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const startedRef = useRef(false);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent('event_form_start', {
      form_id: 'brochure_lead_magnet',
      inquiry_type: 'Banquets / Events Brochure',
    });
  };

  const whatsappBrochureUrl = `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(
    `Hello Baibhab Resorts & Conventions, please share your Wedding & Event Package Guide.\nName: ${name.trim()}\nPhone: ${phone.trim()}${
      eventDate ? `\nExpected Event Date: ${eventDate}` : ''
    }`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || phone.trim().length < 8) {
      setError('Please enter your name and a valid phone number.');
      return;
    }

    setSubmitting(true);
    if (BROCHURE_ENDPOINT) {
      try {
        const res = await fetch(BROCHURE_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            eventDate: eventDate || undefined,
            inquiry: 'Event Brochure Request',
            source: 'baibhab-website-brochure',
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitting(false);
        setDone(true);
        trackEvent('generate_lead', {
          form_id: 'brochure_lead_magnet',
          inquiry_type: 'Event Brochure',
          method: 'api',
        });
        return;
      } catch {
        setSubmitting(false);
        setError('Could not submit automatically. Use WhatsApp below to receive the guide immediately.');
        return;
      }
    }

    if (typeof window !== 'undefined') {
      window.open(whatsappBrochureUrl, '_blank', 'noopener,noreferrer');
    }
    setSubmitting(false);
    setDone(true);
    trackEvent('generate_lead', {
      form_id: 'brochure_lead_magnet',
      inquiry_type: 'Event Brochure',
      method: 'whatsapp_handoff',
    });
  };

  return (
    <section className={styles.banner} aria-labelledby="lead-magnet-heading">
      <div className="container">
        <div className={styles.inner} data-reveal>
          <div>
            <h2 id="lead-magnet-heading" className={styles.title}>
              Planning a Wedding or Corporate Event?
            </h2>
            <p className={styles.text}>
              Get our venue setup guide, menu options, and package details directly on WhatsApp or Email.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-light"
            onClick={() => {
              setOpen(true);
              setDone(false);
              setError('');
            }}
          >
            <iconify-icon icon="solar:document-text-bold" aria-hidden="true" />
            Request Event Package Guide
          </button>
        </div>
      </div>

      {open && (
        <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Request event guide">
          <div className={styles.modalCard}>
            <button
              type="button"
              className={styles.close}
              aria-label="Close"
              onClick={() => {
                setOpen(false);
                setDone(false);
              }}
            >
              <iconify-icon icon="solar:close-circle-bold" width="24" aria-hidden="true" />
            </button>
            {done ? (
              <div className={styles.success}>
                <iconify-icon icon="solar:check-circle-bold" width="40" aria-hidden="true" />
                <h3 className={styles.successTitle}>Request Prepared</h3>
                <p className={styles.successText}>
                  Thank you, {name.split(' ')[0]}. Your Wedding &amp; Event Package Guide request is ready on WhatsApp.
                </p>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <a
                    href={whatsappBrochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                    onClick={() => trackEvent('whatsapp_click', { link_location: 'lead_magnet_handoff' })}
                  >
                    Open WhatsApp
                  </a>
                  <button type="button" className="btn btn-outline" onClick={() => setOpen(false)}>
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h3 className={styles.modalTitle}>Get the Event Package Guide</h3>
                <p className={styles.modalText}>Share your name, phone, and tentative event date.</p>
                {error && (
                  <p role="alert" style={{ color: '#b91c1c', fontSize: '0.85rem', marginBottom: 8 }}>
                    {error}
                  </p>
                )}
                <form className={styles.form} onSubmit={handleSubmit} onFocus={markStarted}>
                  <label className={styles.label}>
                    Name
                    <input
                      className={styles.input}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </label>
                  <label className={styles.label}>
                    Phone Number
                    <input
                      className={styles.input}
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </label>
                  <label className={styles.label}>
                    Event Date
                    <input
                      className={styles.input}
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                    />
                  </label>
                  <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                    {submitting ? 'Preparing…' : 'Send Me the Guide'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
