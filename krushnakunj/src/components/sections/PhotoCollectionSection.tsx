"use client";
import { useMemo, useState } from "react";
import { formatMediaAltText, resolveMediaUrl } from "@/lib/mediaAssets";
import LightboxDialog from "../ui/LightboxDialog";
import MediaImage from "../ui/MediaImage";

interface PhotoCollectionSectionProps {
  eyebrow: string;
  title: string;
  paths: string[];
  altPrefix: string;
}

export default function PhotoCollectionSection({ eyebrow, title, paths, altPrefix }: PhotoCollectionSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const lightboxImages = useMemo(
    () =>
      paths.map((assetPath) => ({
        url: resolveMediaUrl(assetPath),
        alt: `${altPrefix} — ${formatMediaAltText(assetPath)}`,
      })),
    [paths, altPrefix],
  );

  const handleStep = (direction: number) => {
    if (activeIndex === null || !paths.length) return;
    setActiveIndex((activeIndex + direction + paths.length) % paths.length);
  };

  return (
    <section className="content-section content-section--stage photo-collection">
      <p className="label-caps content-section__eyebrow">{eyebrow}</p>
      <h2 data-reveal>{title}</h2>
      <div className="photo-collection__grid">
        {paths.map((assetPath, index) => (
          <button
            key={`${assetPath}-${index}`}
            type="button"
            className="photo-collection__item"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open ${formatMediaAltText(assetPath)}, photo ${index + 1}`}
          >
            <MediaImage path={assetPath} alt={`${altPrefix} — ${formatMediaAltText(assetPath)}`} />
          </button>
        ))}
      </div>
      <LightboxDialog
        images={lightboxImages}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onStep={handleStep}
      />
    </section>
  );
}
