"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import styles from "./TiltCard.module.css";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  max?: number;
  glare?: boolean;
  glareColor?: string;
}

export default function TiltCard({
  children,
  className = "",
  max = 8,
  glare = true,
  glareColor = "rgba(255, 225, 145, 0.24)",
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    el.style.transform = `perspective(1100px) rotateX(${(0.5 - y) * max}deg) rotateY(${
      (x - 0.5) * max
    }deg) translate3d(0, -6px, 10px)`;

    el.style.setProperty("--px", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--py", `${(y * 100).toFixed(1)}%`);

    if (glare) {
      const glareEl = el.querySelector<HTMLElement>("[data-glare]");
      if (glareEl) {
        glareEl.style.opacity = "1";
        glareEl.style.background = `radial-gradient(420px circle at ${
          100 * x
        }% ${100 * y}%, ${glareColor} 0%, transparent 62%)`;
      }
    }
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    if (glare) {
      const glareEl = el.querySelector<HTMLElement>("[data-glare]");
      if (glareEl) {
        glareEl.style.opacity = "0";
      }
    }
  };

  return (
    <div
      ref={ref}
      className={`${styles.tilt} ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {glare && (
        <span className={styles.glare} data-glare="true" aria-hidden="true" />
      )}
      {children}
    </div>
  );
}
