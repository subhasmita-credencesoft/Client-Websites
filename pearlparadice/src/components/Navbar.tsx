import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  setNavbarScrolled,
  toggleMobileMenu,
  closeMobileMenu,
  setBookingModalOpen,
  setBookingRoomId,
} from '@/store/uiSlice';
import { RootState } from '@/store';
import { debounce } from '@/utils/helpers';
import styles from '@/styles/components/Navbar.module.scss';

const NAV_ITEMS = [
  { label: 'About', href: '/about' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Amenities', href: '/amenities' },
  // { label: 'Events', href: '/events' },
  { label: 'Explore', href: '/explore' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

const Navbar: React.FC = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const isScrolled = useSelector((state: RootState) => state.ui.isNavbarScrolled);
  const isMobileMenuOpen = useSelector((state: RootState) => state.ui.isMobileMenuOpen);

  useEffect(() => {
    const syncScroll = () => {
      dispatch(setNavbarScrolled(window.scrollY > 50));
    };
    syncScroll();
    const handleScroll = debounce(syncScroll, 50);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  const openBooking = () => {
    dispatch(closeMobileMenu());
    dispatch(setBookingRoomId(null));
    dispatch(setBookingModalOpen(true));
  };

  return (
    <>
      <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`} aria-label="Primary">
        <div className={styles.container}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <img
              src="/pearlparadiselogo.jpg"
              alt="Hotel Pearl Paradise Logo"
              className={styles['logo-image']}
            />
            <span className={styles['logo-text']}>HOTEL PEARL PARADISE</span>
          </Link>

          {/* Desktop Navigation */}
          <ul className={styles['nav-links']}>
            {NAV_ITEMS.map((item) => {
              const isActive = router.pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`${styles['nav-link']} ${isActive ? styles.active : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className={styles['nav-actions']}>
            <button
              type="button"
              className={styles['book-btn']}
              onClick={openBooking}
            >
              Book Now
            </button>
            <button
              type="button"
              className={styles.hamburger}
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label="Open menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
            >
              <iconify-icon icon="solar:hamburger-menu-linear" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => dispatch(closeMobileMenu())}
        onBookNow={openBooking}
      />
    </>
  );
};

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onBookNow: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onBookNow }) => {
  const router = useRouter();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!isOpen}
      className={`fixed inset-0 bg-zinc-950/95 z-[2000] flex flex-col items-center justify-center gap-5 sm:gap-7 overflow-y-auto px-6 py-16 transition-all duration-300 backdrop-blur-md ${
        isOpen
          ? 'visible opacity-100 pointer-events-auto'
          : 'invisible opacity-0 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 sm:top-8 sm:right-8 text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
        aria-label="Close menu"
      >
        <iconify-icon icon="solar:close-square-linear" className="text-3xl" aria-hidden="true" />
      </button>

      {NAV_ITEMS.map((item) => {
        const label = item.href === '/explore' ? 'Explore Puri' : item.label;
        const isActive = router.pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            className={`text-xl sm:text-2xl font-serif transition-colors tracking-tight ${
              isActive ? 'text-amber-400' : 'text-white hover:text-amber-500'
            }`}
          >
            {label}
          </Link>
        );
      })}

      <button
        type="button"
        onClick={onBookNow}
        tabIndex={isOpen ? 0 : -1}
        className="mt-4 w-full max-w-[240px] bg-amber-500 text-zinc-950 text-xs uppercase tracking-[0.15em] font-semibold py-4 px-6 hover:bg-amber-400 transition-colors"
      >
        Book Now
      </button>
    </div>
  );
};

export default Navbar;
