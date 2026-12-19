import React, { useCallback, useEffect, useState } from 'react';
import { GALLERY_IMAGES } from '@/utils/constants';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const aspectClass = (image: { featured?: boolean; wide?: boolean }): string =>
  image.featured
    ? 'col-span-2 aspect-[16/10] sm:aspect-[2/1] md:aspect-auto md:row-span-2'
    : image.wide
      ? 'col-span-2 aspect-[16/10] sm:aspect-[2/1]'
      : 'aspect-square';

const Gallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }, []);
  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeImage = activeIndex !== null ? GALLERY_IMAGES[activeIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-24 overflow-x-clip bg-zinc-50 py-16 sm:py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <SectionHeader
          label="Gallery"
          title="Moments at Hotel Pearl Paradise"
          subtitle="A glimpse into a stay with us — from quiet mornings to golden evenings by the sea."
        />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_IMAGES.map((image, index) => (
            <Reveal
              key={`${image.src}-${index}`}
              variant="zoom"
              delay={(index % 4) * 80}
              className={aspectClass(image)}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View photo: ${image.alt}`}
                className="relative overflow-hidden group w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-amber-500"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-zinc-950/0 group-hover:bg-zinc-950/35 transition-colors duration-300 flex items-end p-3 sm:p-4">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs text-white/95 line-clamp-1">
                    {image.alt}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          className="fixed inset-0 z-[5000] flex items-center justify-center bg-zinc-950/90 backdrop-blur-sm p-3 sm:p-6"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close image preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-11 h-11 flex items-center justify-center text-white/80 hover:text-white bg-zinc-900/70 border border-zinc-700/80 transition-colors"
          >
            <iconify-icon icon="solar:close-square-linear" className="text-2xl" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label="Previous image"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center text-white/85 hover:text-white bg-zinc-900/70 border border-zinc-700/80 transition-colors"
          >
            <iconify-icon icon="solar:arrow-left-linear" className="text-xl" aria-hidden="true" />
          </button>

          <figure
            className="relative flex flex-col items-center max-w-[92vw] max-h-[88dvh]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-w-[90vw] max-h-[76dvh] w-auto h-auto object-contain shadow-2xl"
            />
            <figcaption className="mt-3 text-center text-xs sm:text-sm text-zinc-300 px-4">
              {activeImage.alt}{' '}
              <span className="text-zinc-500 ml-2">
                ({activeIndex + 1} / {GALLERY_IMAGES.length})
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label="Next image"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center text-white/85 hover:text-white bg-zinc-900/70 border border-zinc-700/80 transition-colors"
          >
            <iconify-icon icon="solar:arrow-right-linear" className="text-xl" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
