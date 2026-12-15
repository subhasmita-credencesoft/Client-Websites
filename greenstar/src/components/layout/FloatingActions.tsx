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
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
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
