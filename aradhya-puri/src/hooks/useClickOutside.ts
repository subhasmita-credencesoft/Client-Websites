'use client';

import { useEffect, type RefObject } from 'react';

/** Calls `handler` when a pointer goes down outside `ref` (only while `active`). */
export function useClickOutside<T extends HTMLElement>(ref: RefObject<T>, handler: () => void, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const onDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) handler();
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [ref, handler, active]);
}
