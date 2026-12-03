'use client';

import { useEffect, useRef, useState } from 'react';
import styles from '@/styles/Forms.module.scss';
import { SITE } from '@/config';
import { trackEvent } from '@/services/analytics';

interface ContactFormProps {
  initialInquiry?: string;
}

const INQUIRY_TYPES = ['Rooms', 'Banquets / Events', 'Group', 'General'];

type Status = 'idle' | 'submitting' | 'success' | 'error';

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || '';

export default function ContactForm({ initialInquiry = '' }: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiry, setInquiry] = useState(initialInquiry);
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [message, setMessage] = useState('');
  const [dispatchMode, setDispatchMode] = useState<'api' | 'handoff'>('handoff');
  const startedRef = useRef(false);

  // Static exports cannot read query parameters during getStaticProps,
  // so hydrate ?inquiry=... on the client when linked from Events/Offers/Navbar.
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const paramInquiry = params.get('inquiry');
    if (paramInquiry && INQUIRY_TYPES.includes(paramInquiry)) {
      setInquiry(paramInquiry);
    }
  }, []);

  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent('event_form_start', {
      form_id: 'contact_inquiry_form',
      inquiry_type: inquiry || 'unselected',
    });
  };

  const isEventOrGroup = inquiry === 'Banquets / Events' || inquiry === 'Group';

  const buildInquiryText = () => {
    const lines = [
      `Hello Baibhab Resorts & Conventions,`,
      `I would like to submit an inquiry:`,
      `- Name: ${name.trim()}`,
      `- Phone: ${phone.trim()}`,
      `- Email: ${email.trim()}`,
      `- Inquiry Type: ${inquiry}`,
    ];
    if (isEventOrGroup && eventDate) {
      lines.push(`- Expected Date: ${eventDate}`);
    }
    if (isEventOrGroup && guestCount.trim()) {
      lines.push(`- Estimated Guests: ${guestCount.trim()}`);
    }
    lines.push(`- Message: ${message.trim()}`);
    return lines.join('\n');
  };

  const whatsappUrl = `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(buildInquiryText())}`;
  const mailtoUrl = `mailto:${SITE.emailGeneral}?subject=${encodeURIComponent(
    `${inquiry || 'Website'} Inquiry — ${name.trim()}`
  )}&body=${encodeURIComponent(buildInquiryText())}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please provide your name.');
      setStatus('error');
      return;
    }
    if (!phone.trim() || phone.trim().length < 8) {
      setError('Please provide a valid phone number (at least 8 digits).');
      setStatus('error');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please provide a valid email address.');
      setStatus('error');
      return;
    }
    if (!inquiry) {
      setError('Please select an inquiry type.');
      setStatus('error');
      return;
    }
    if (!message.trim()) {
      setError('Please enter your message.');
      setStatus('error');
      return;
    }

    setStatus('submitting');

    if (CONTACT_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            email: email.trim(),
            inquiry,
            eventDate: eventDate || undefined,
            guestCount: guestCount.trim() || undefined,
            message: message.trim(),
            source: 'baibhab-website-contact',
          }),
        });
        if (!res.ok) {
          throw new Error(`Request failed (${res.status})`);
        }
        setDispatchMode('api');
        setStatus('success');
        trackEvent('generate_lead', {
          form_id: 'contact_inquiry_form',
          inquiry_type: inquiry,
          method: 'api',
        });
        return;
      } catch {
        setError(
          'Automatic submission failed. Please send your inquiry directly via WhatsApp or Email below, or call us directly.'
        );
        setStatus('error');
        return;
      }
    }

    // Static hosting fallback: open pre-filled WhatsApp inquiry and provide direct Email fallback.
    setDispatchMode('handoff');
    if (typeof window !== 'undefined') {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
    setStatus('success');
    trackEvent('generate_lead', {
      form_id: 'contact_inquiry_form',
      inquiry_type: inquiry,
      method: 'whatsapp_handoff',
    });
  };

  if (status === 'success') {
    return (
      <div className={styles.success} role="status">
        <iconify-icon icon="solar:check-circle-bold" width="40" aria-hidden="true" />
        <h3 className={styles.successTitle}>
          {dispatchMode === 'api' ? 'Message Sent!' : 'Inquiry Ready to Send'}
        </h3>
        <p className={styles.successText}>
          {dispatchMode === 'api'
            ? `Thank you, ${name}. Our team has received your inquiry and will contact you shortly.`
            : `Thank you, ${name}. Your inquiry details have been prepared for our team on WhatsApp. If WhatsApp did not open automatically, use the direct options below.`}
        </p>
        {dispatchMode === 'handoff' && (
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              onClick={() => trackEvent('whatsapp_click', { link_location: 'contact_form_handoff' })}
            >
              Send via WhatsApp
            </a>
            <a href={mailtoUrl} className="btn btn-outline">
              Send via Email
            </a>
          </div>
        )}
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => {
            setStatus('idle');
            setName('');
            setPhone('');
            setEmail('');
            setEventDate('');
            setGuestCount('');
            setMessage('');
            startedRef.current = false;
          }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} onFocus={markStarted} data-reveal>
      {status === 'error' && error && (
        <div className={styles.inlineError} role="alert">
          <iconify-icon icon="solar:shield-warning-bold" width="20" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div className={styles.row}>
        <label className={styles.label}>
          <span>
            Name <span className={styles.requiredStar}>*</span>
          </span>
          <input
            className={styles.input}
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            maxLength={120}
          />
        </label>
        <label className={styles.label}>
          <span>
            Phone <span className={styles.requiredStar}>*</span>
          </span>
          <input
            className={styles.input}
            type="tel"
            name="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            pattern="\+?[0-9][0-9\s-]{7,19}"
            title="Enter a valid phone number"
          />
        </label>
      </div>

      <label className={styles.label}>
        <span>
          Email <span className={styles.requiredStar}>*</span>
        </span>
        <input
          className={styles.input}
          type="email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          maxLength={254}
        />
      </label>

      <label className={styles.label}>
        <span>
          Inquiry Type <span className={styles.requiredStar}>*</span>
        </span>
        <select
          className={styles.input}
          name="inquiry"
          required
          value={inquiry}
          onChange={(e) => setInquiry(e.target.value)}
        >
          <option value="" disabled>
            Select inquiry type
          </option>
          {INQUIRY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      {isEventOrGroup && (
        <div className={styles.row}>
          <label className={styles.label}>
            <span>Expected Event / Check-in Date</span>
            <input
              className={styles.input}
              type="date"
              name="eventDate"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
            />
          </label>
          <label className={styles.label}>
            <span>Estimated Guests / Rooms</span>
            <input
              className={styles.input}
              type="text"
              name="guestCount"
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
              placeholder="e.g., 250 guests or 10 rooms"
              maxLength={80}
            />
          </label>
        </div>
      )}

      <label className={styles.label}>
        <span>
          Message <span className={styles.requiredStar}>*</span>
        </span>
        <textarea
          className={styles.textarea}
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          maxLength={2000}
        />
      </label>

      <button type="submit" className="btn btn-primary btn-block" disabled={status === 'submitting'}>
        {status === 'submitting' ? 'Sending…' : 'Send Inquiry'}
      </button>
    </form>
  );
}
