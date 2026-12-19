"use client";

import { useEffect, useState, type CSSProperties } from "react";
import styles from "./CinematicBackground.module.css";

const pos = (x: string, y: string): CSSProperties =>
  ({ "--x": x, "--y": y }) as CSSProperties;

const DUST_MOTES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 94}%`,
  top: `${(i * 29 + 11) % 88}%`,
  size: `${2 + (i % 3)}px`,
  dur: `${12 + (i % 7) * 2}s`,
  delay: `${(i % 5) * -2.2}s`,
}));

export default function CinematicBackground() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  if (reducedMotion) return null;

  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.architectGrid} />
      <span className={styles.causticBeam} />
      <span className={styles.blob} style={pos("-10%", "-12%")} />
      <span className={styles.blob2} style={pos("78%", "8%")} />
      <span className={styles.blob3} style={pos("12%", "62%")} />
      <span className={styles.blob4} style={pos("64%", "72%")} />
      {DUST_MOTES.map((mote) => (
        <span
          key={mote.id}
          className={styles.mote}
          style={
            {
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              animationDuration: mote.dur,
              animationDelay: mote.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
