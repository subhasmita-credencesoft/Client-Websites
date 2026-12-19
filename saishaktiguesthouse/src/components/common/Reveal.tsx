"use client";

import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import styles from "./Reveal.module.css";

export type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "zoom"
  | "fade"
  | "blur"
  | "rotate"
  | "hinge"
  | "clip"
  | "depth"
  | "curtain";

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  className?: string;
  as?: ElementType;
}

export default function Reveal({
  children,
  direction = "depth",
  delay = 0,
  className = "",
  as: Component = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -10px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const directionClass = styles[`reveal--${direction}`] || "";

  return (
    <Component
      ref={ref}
      className={`${styles.reveal} ${directionClass} ${
        isVisible ? styles.isVisible : ""
      } ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Component>
  );
}
