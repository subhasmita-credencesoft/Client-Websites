import React, { FormEvent, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToast } from '@/store/uiSlice';
import { CONTACT_INFO } from '@/utils/constants';
import type { ContactForm } from '@/types';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const INQUIRY_TYPES = ['General Inquiry', 'Reservation', 'Room Booking', 'Group Booking', 'Feedback'];

const initialForm: ContactForm = {
  firstName: '',
  lastName: '',
  email: '',
  inquiryType: INQUIRY_TYPES[0],
  message: '',
};

const inputClass =
  'w-full min-w-0 min-h-[44px] bg-white border border-zinc-300 px-3.5 sm:px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-zinc-900 transition-colors';

const Contact: React.FC = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [sending, setSending] = useState(false);

  const update = (field: keyof ContactForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.email.trim() || !form.message.trim()) return;
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      dispatch(
        addToast({
          title: 'Invalid Email',
          message: 'Please enter a valid email address.',
          type: 'error',
        })
      );
      return;
    }
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      setForm(initialForm);
      dispatch(
        addToast({
          title: 'Message Sent',
          message: `Thank you, ${form.firstName}. Our team will respond within 24 hours.`,
          type: 'success',
        })
      );
    }, 800);
  };

  return (
    <section id="contact" className="scroll-mt-24 overflow-x-clip bg-zinc-50 py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="Get in Touch"
          title="Contact Us"
          subtitle="Our front desk team is happy to help with reservations, directions, and anything else you need."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <form onSubmit={handleSubmit} noValidate={false}>
            <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className="block text-xs uppercase tracking-[0.15em] text-zinc-500 mb-2 font-medium">
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  required
                  value={form.firstName}
                  onChange={update('firstName')}
                  placeholder="John"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-xs uppercase tracking-[0.15em] text-zinc-500 mb-2 font-medium">
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  required
                  value={form.lastName}
                  onChange={update('lastName')}
                  placeholder="Sharma"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="email" className="block text-xs uppercase tracking-[0.15em] text-zinc-500 mb-2 font-medium">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="inquiryType" className="block text-xs uppercase tracking-[0.15em] text-zinc-500 mb-2 font-medium">
                  Inquiry Type
                </label>
                <select
                  id="inquiryType"
                  value={form.inquiryType}
                  onChange={update('inquiryType')}
                  className={inputClass}
                >
                  {INQUIRY_TYPES.map((type) => (
                    <option key={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="block text-xs uppercase tracking-[0.15em] text-zinc-500 mb-2 font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={update('message')}
                  placeholder="How may we assist you?"
                  className={`${inputClass} resize-none`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              className="mt-7 sm:mt-8 w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-zinc-900 text-white text-xs uppercase tracking-[0.15em] font-medium px-10 py-4 min-h-[48px] hover:bg-zinc-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? 'Sending…' : 'Send Message'}
              {!sending && (
                <iconify-icon icon="solar:arrow-right-linear" className="text-base" aria-hidden="true" />
              )}
            </button>
            </form>
          </Reveal>

          <Reveal variant="right" delay={150}>
            <div className="flex flex-col gap-6 sm:gap-8">
            <div className="bg-white border border-zinc-200 shadow-sm p-6 sm:p-8 md:p-10">
              <ul className="space-y-6">
                <li className="flex items-start gap-4">
                  <span className="w-11 h-11 shrink-0 border border-zinc-200 flex items-center justify-center">
                    <iconify-icon icon="tabler:map-pin" className="text-lg text-amber-600" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-zinc-500 mb-1">Location</p>
                    <p className="text-sm text-zinc-900 leading-relaxed">{CONTACT_INFO.location}</p>
                    <p className="text-xs text-zinc-500 mt-1">{CONTACT_INFO.locationSubtitle}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-11 h-11 shrink-0 border border-zinc-200 flex items-center justify-center">
                    <iconify-icon icon="tabler:phone" className="text-lg text-amber-600" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-zinc-500 mb-1">Phone</p>
                    <a href={`tel:${CONTACT_INFO.phone.replace(/[^+\d]/g, '')}`} className="text-sm text-zinc-900 hover:text-amber-700 transition-colors">
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="w-11 h-11 shrink-0 border border-zinc-200 flex items-center justify-center">
                    <iconify-icon icon="tabler:mail" className="text-lg text-amber-600" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-zinc-500 mb-1">Email</p>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="text-sm text-zinc-900 hover:text-amber-700 transition-colors break-all">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="w-full overflow-hidden border border-zinc-200 shadow-sm bg-white">
              <iframe
                src={CONTACT_INFO.mapEmbedUrl}
                title="Hotel Pearl Paradise location map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-64 sm:h-72 lg:min-h-[280px] border-0 block"
                allowFullScreen
              />
            </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
