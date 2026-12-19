"use client";

import {
  useEffect,
  useRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import styles from "./Depth4D.module.css";

interface DepthStageProps {
  children: ReactNode;
  className?: string;
  interactiveTilt?: boolean;
}

/**
 * Scroll-driven + pointer-reactive 4DX perspective stage.
 * Updates CSS variables directly on the DOM node at 60fps via rAF
 * without triggering React re-renders.
 */
export function DepthStage({
  children,
  className = "",
  interactiveTilt = true,
}: DepthStageProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const center = rect.top + rect.height / 2;
      const progress = Math.max(-1, Math.min(1, (vh / 2 - center) / (vh * 0.75)));
      el.style.setProperty("--scroll-p", progress.toFixed(4));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (
      !interactiveTilt ||
      !ref.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = ref.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    ref.current.style.setProperty("--mx", nx.toFixed(3));
    ref.current.style.setProperty("--my", ny.toFixed(3));
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--mx", "0");
    ref.current.style.setProperty("--my", "0");
  };

  return (
    <div
      ref={ref}
      className={`${styles.stage} ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}

interface DepthLayerProps {
  children: ReactNode;
  className?: string;
  /** Scroll vertical parallax amplitude in px (positive moves faster upward) */
  yParallax?: number;
  /** Pointer X/Y travel amplitude in px */
  pointerDepth?: number;
  /** 3D Z translation offset inside preserve-3d stage */
  zDepth?: number;
}

export function DepthLayer({
  children,
  className = "",
  yParallax = 24,
  pointerDepth = 12,
  zDepth = 0,
}: DepthLayerProps) {
  const style = {
    "--yp": `${yParallax}px`,
    "--pd": `${pointerDepth}px`,
    "--zd": `${zDepth}px`,
  } as CSSProperties;

  return (
    <div className={`${styles.layer} ${className}`.trim()} style={style}>
      {children}
    </div>
  );
}
