'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';
import s from './Lightbox.module.scss';

export interface LightboxItem {
  src: string;
  alt: string;
  caption?: string;
}

interface Props {
  items: LightboxItem[];
  /** null = closed */
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const open = index !== null && Boolean(items[index]);
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open || !dialog.current) return;
    const previous = document.activeElement;
    const buttons = dialog.current.querySelectorAll('button');
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    first?.focus();
    const trap = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const outside = !dialog.current?.contains(document.activeElement);
      if (outside || document.activeElement === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    };
    document.addEventListener('keydown', trap);
    return () => {
      document.removeEventListener('keydown', trap);
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!open || index === null) return;
    const count = items.length;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onIndex((index + 1) % count);
      if (event.key === 'ArrowLeft') onIndex((index - 1 + count) % count);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, index, items.length, onClose, onIndex]);

  if (!open || index === null) return null;
  const item = items[index];
  const count = items.length;

  // portal: ancestors with transforms would otherwise trap a fixed element
  return createPortal(
    <div ref={dialog} className={s.overlay} role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={onClose}>
      <button type="button" className={s.close} onClick={onClose} aria-label="Close">
        <CloseIcon size={22} />
      </button>
      <button
        type="button"
        className={`${s.nav} ${s.prev}`}
        aria-label="Previous photo"
        onClick={(e) => {
          e.stopPropagation();
          onIndex((index - 1 + count) % count);
        }}
      >
        <ChevronLeftIcon size={24} />
      </button>
      <figure className={s.figure} onClick={(e) => e.stopPropagation()}>
        <img loading="eager" decoding="async" key={item.src} src={item.src} alt={item.alt} className={s.image} />
        <figcaption className={s.caption}>
          <span>{item.caption ?? item.alt}</span>
          <span>
            {index + 1} / {count}
          </span>
        </figcaption>
      </figure>
      <button
        type="button"
        className={`${s.nav} ${s.next}`}
        aria-label="Next photo"
        onClick={(e) => {
          e.stopPropagation();
          onIndex((index + 1) % count);
        }}
      >
        <ChevronRightIcon size={24} />
      </button>
    </div>,
    document.body,
  );
}
