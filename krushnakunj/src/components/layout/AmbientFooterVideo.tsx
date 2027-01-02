"use client";
import { useEffect, useRef, useState } from "react";

interface AmbientFooterVideoProps {
  src: string;
  poster: string;
}

/** Defers the decorative 4MB footer video and poster until the visitor scrolls near the footer. */
export default function AmbientFooterVideo({ src, poster }: AmbientFooterVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="site-footer__backdrop" aria-hidden="true">
      {shouldLoad && (
        <video autoPlay muted loop playsInline preload="metadata" poster={poster}>
          <source src={src} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
