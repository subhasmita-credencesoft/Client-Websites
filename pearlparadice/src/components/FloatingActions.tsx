import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store';
import { setBookingModalOpen, setBookingRoomId } from '@/store/uiSlice';
import { CONTACT_INFO } from '@/utils/constants';

const FloatingActions: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const isBookingOpen = useSelector((state: RootState) => state.ui.isBookingModalOpen);
  const isMobileMenuOpen = useSelector((state: RootState) => state.ui.isMobileMenuOpen);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      if (router.pathname !== '/') {
        setVisible(true);
      } else {
        setVisible(window.scrollY > 180);
      }
    };
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, [router.pathname]);

  if (isBookingOpen || isMobileMenuOpen) return null;

  const digits = CONTACT_INFO.phone.replace(/\D/g, '');
  const hasValidPhone = digits.length >= 10;
  const telHref = hasValidPhone ? `tel:+${digits}` : '/contact';
  const waHref = hasValidPhone
    ? `https://wa.me/${digits}?text=${encodeURIComponent(
        'Hello Hotel Pearl Paradise, I would like to enquire about room availability.'
      )}`
    : '/contact';

  const openBooking = () => {
    dispatch(setBookingRoomId(null));
    dispatch(setBookingModalOpen(true));
  };

  return (
    <div
      className={`fixed bottom-3 right-3 sm:bottom-6 sm:right-6 z-[3000] flex flex-col items-end gap-2 sm:gap-2.5 transition-all duration-300 ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
      aria-hidden={!visible}
      aria-label="Quick actions"
    >
      {hasValidPhone ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp"
          tabIndex={visible ? 0 : -1}
          className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-600 text-white shadow-lg hover:bg-emerald-500 transition-colors flex items-center justify-center border border-emerald-500/40"
        >
          <iconify-icon icon="tabler:brand-whatsapp" className="text-lg sm:text-xl" aria-hidden="true" />
        </a>
      ) : (
        <Link
          href="/contact"
          aria-label="WhatsApp and inquiries"
          title="Contact / WhatsApp"
          tabIndex={visible ? 0 : -1}
          className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-600 text-white shadow-lg hover:bg-emerald-500 transition-colors flex items-center justify-center border border-emerald-500/40"
        >
          <iconify-icon icon="tabler:brand-whatsapp" className="text-lg sm:text-xl" aria-hidden="true" />
        </Link>
      )}

      {hasValidPhone ? (
        <a
          href={telHref}
          aria-label="Call Hotel Pearl Paradise"
          title="Call Us"
          tabIndex={visible ? 0 : -1}
          className="w-10 h-10 sm:w-12 sm:h-12 bg-zinc-950 text-white shadow-lg hover:bg-zinc-800 transition-colors flex items-center justify-center border border-zinc-700"
        >
          <iconify-icon icon="tabler:phone" className="text-base sm:text-lg text-amber-400" aria-hidden="true" />
        </a>
      ) : (
        <Link
          href="/contact"
          aria-label="Phone and contact details"
          title="Call / Contact"
          tabIndex={visible ? 0 : -1}
          className="w-10 h-10 sm:w-12 sm:h-12 bg-zinc-950 text-white shadow-lg hover:bg-zinc-800 transition-colors flex items-center justify-center border border-zinc-700"
        >
          <iconify-icon icon="tabler:phone" className="text-base sm:text-lg text-amber-400" aria-hidden="true" />
        </Link>
      )}

      <button
        type="button"
        onClick={openBooking}
        aria-label="Book a room"
        title="Book Now"
        tabIndex={visible ? 0 : -1}
        className="h-10 w-10 sm:w-auto sm:h-12 sm:px-4 bg-amber-500 text-zinc-950 shadow-lg hover:bg-amber-400 transition-colors flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.15em] font-semibold"
      >
        <iconify-icon icon="tabler:calendar-check" className="text-base shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Book</span>
      </button>
    </div>
  );
};

export default FloatingActions;
