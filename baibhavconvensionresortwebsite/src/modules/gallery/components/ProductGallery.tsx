'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from '@/styles/ProductGallery.module.scss';
import lightboxStyles from '@/styles/GalleryPage.module.scss';
import { GalleryImage } from '@/types';

export default function ProductGallery({ images, totalCount }: { images: GalleryImage[]; totalCount?: number }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const count = totalCount ?? images.length;
  const lastIndex = images.length - 1;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    triggerRef.current?.focus();
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      setLightboxIndex((current) => {
        if (current === null) return current;
        return (current + dir + images.length) % images.length;
      });
    },
    [images.length]
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    dialogRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, step]);

  const current = lightboxIndex !== null ? images[lightboxIndex] : null;

  return (
    <>
      <div className={styles.grid} data-reveal>
        {images.map((image, index) => (
          <div key={image.id} className={`${styles.item} ${image.span === 'main' ? styles.main : ''}`}>
            <Image
              src={image.src}
              alt={image.alt}
              className={styles.image}
              loading={index === 0 ? 'eager' : 'lazy'}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              priority={index === 0}
            />
            {index === lastIndex ? (
              <button
                type="button"
                className={styles.viewAll}
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setLightboxIndex(0);
                }}
              >
                View all {count} photos
              </button>
            ) : (
              <button
                type="button"
                aria-label={`Preview photo: ${image.alt}`}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'transparent',
                  cursor: 'pointer',
                }}
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setLightboxIndex(index);
                }}
              />
            )}
          </div>
        ))}
      </div>

      {lightboxIndex !== null && current
        ? createPortal(
            <div
              ref={dialogRef}
              className={lightboxStyles.lightbox}
              role="dialog"
              aria-modal="true"
              aria-label={current.alt}
              tabIndex={-1}
              onClick={closeLightbox}
            >
              <div className={lightboxStyles.lightboxStage} onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className={lightboxStyles.lightboxClose}
                  onClick={closeLightbox}
                  aria-label="Close preview"
                >
                  <iconify-icon icon="solar:close-circle-bold" width="28" aria-hidden="true" />
                </button>

                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className={`${lightboxStyles.lightboxNav} ${lightboxStyles.lightboxNavPrev}`}
                      onClick={() => step(-1)}
                      aria-label="Previous photo"
                    >
                      <iconify-icon icon="solar:alt-arrow-left-linear" width="22" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className={`${lightboxStyles.lightboxNav} ${lightboxStyles.lightboxNavNext}`}
                      onClick={() => step(1)}
                      aria-label="Next photo"
                    >
                      <iconify-icon icon="solar:alt-arrow-right-linear" width="22" aria-hidden="true" />
                    </button>
                  </>
                )}

                <div className={lightboxStyles.lightboxImageWrap}>
                  <Image
                    key={current.src}
                    src={current.src}
                    alt={current.alt}
                    className={lightboxStyles.lightboxImage}
                    fill
                    sizes="(max-width: 1024px) 100vw, 80vw"
                    priority
                  />
                </div>

                <div className={lightboxStyles.lightboxInfo}>
                  <p className={lightboxStyles.lightboxCaption}>{current.alt}</p>
                  <span className={lightboxStyles.lightboxCounter}>
                    {String(lightboxIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
