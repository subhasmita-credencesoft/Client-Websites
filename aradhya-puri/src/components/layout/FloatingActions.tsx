'use client';

import { useEffect, useState } from 'react';
import { SITE, whatsappLink } from '@/data/site';
import { cx } from '@/lib/utils';
import { ChatIcon, ChevronDownIcon } from '@/components/ui/Icons';
import s from './FloatingActions.module.scss';

/** WhatsApp shortcut and back-to-top, revealed after the first screen. */
export function FloatingActions() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    const update = () => {
      const height = window.innerHeight;
      const pastHero = window.scrollY > height * 0.6;
      const covered = pastHero && Array.from(document.querySelectorAll('main form, [data-booking-card]')).some(el => {
        const rect = el.getBoundingClientRect();
        return rect.top < height && rect.bottom > height - 150 &&
          rect.right > document.documentElement.clientWidth - (window.innerWidth <= 1000 ? 76 : 188);
      });
      const atFooter = footer && footer.getBoundingClientRect().top <= height;
      setShow(pastHero && !covered && !atFooter);
    };
    const observer = new ResizeObserver(update);
    const main = document.querySelector('main');
    if (main) observer.observe(main);
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className={cx(s.wrap, show && s.show)}>
      <button
        type="button"
        className={s.top}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ChevronDownIcon size={18} />
      </button>
      <a
        className={s.chat}
        aria-label="Chat with us on WhatsApp"
        href={whatsappLink(`Hello ${SITE.name}, I would like to know more about rooms and rates.`)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <ChatIcon size={18} />
        <span>Chat with us</span>
      </a>
    </div>
  );
}
