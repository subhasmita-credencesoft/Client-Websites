'use client';

import { useEffect, useState } from 'react';
import { cx } from '@shared/lib/cx';
import { ChatIcon, ChevronDownIcon } from '@shared/ui/Icons/Icons';
import s from './FloatingActions.module.scss';

export function FloatingActions({ whatsappHref }: { whatsappHref: string }) {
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
      <a className={s.chat} href={whatsappHref} target="_blank" rel="noopener noreferrer">
        <ChatIcon size={18} />
        <span>Chat with us</span>
      </a>
    </div>
  );
}
