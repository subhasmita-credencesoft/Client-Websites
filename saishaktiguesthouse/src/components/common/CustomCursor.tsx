"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./CustomCursor.module.css";

/**
 * Custom grey dot cursor matching the reference spec:
 * - 26px rgba(72,62,68,.55) circle
 * - 38px rgba(72,62,68,.35) over interactive elements
 * - 44px hollow ring with 5px rgba(20,16,18,.9) border while pressed
 * - Larger sizes when URL contains `?rec`
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add("hasCustomCursor");
    const isRec = window.location.search.includes("rec");
    if (isRec && dotRef.current) {
      dotRef.current.dataset.rec = "true";
    }

    let x = -100;
    let y = -100;
    let rafId = 0;

    const renderPos = () => {
      rafId = 0;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!rafId) rafId = window.requestAnimationFrame(renderPos);

      const target = e.target as HTMLElement | null;
      const clickable = !!target?.closest(
        'a, button, input, select, textarea, label, [role="button"], [role="tab"], [data-clickable="true"]'
      );
      if (dotRef.current) {
        dotRef.current.classList.toggle(styles.hovering, clickable);
        dotRef.current.style.opacity = "1";
      }
    };

    const onDown = () => {
      dotRef.current?.classList.add(styles.pressed);
    };

    const onUp = () => {
      dotRef.current?.classList.remove(styles.pressed);
    };

    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      document.body.classList.remove("hasCustomCursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return <div ref={dotRef} className={styles.cursor} aria-hidden="true" />;
}
