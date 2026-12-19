"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from "@/config/site";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  closeLightbox,
  next,
  openLightbox,
  prev,
  setCategory,
} from "@/store/slices/gallerySlice";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./GallerySection.module.css";

export default function GallerySection() {
  const dispatch = useAppDispatch();
  const { activeCategory, activeIndex, isLightboxOpen } = useAppSelector(
    (state) => state.gallery
  );

  const filteredImages =
    activeCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((item) => item.category === activeCategory);

  const currentItem = filteredImages[activeIndex] || filteredImages[0];

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dispatch(closeLightbox());
      } else if (e.key === "ArrowRight") {
        dispatch(next(filteredImages.length));
      } else if (e.key === "ArrowLeft") {
        dispatch(prev(filteredImages.length));
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, filteredImages.length, dispatch]);

  return (
    <section className={`section ${styles.section}`} id="gallery">
      <div className="container">
        <Reveal direction="depth">
          <div className={styles.headerSplit}>
            <div>
              <span className="eyebrow">Visual Tour</span>
              <h2 className="heading-lg">
                Inside{" "}
                <span className="display-italic">Sai Shakti Guest House</span>
              </h2>
            </div>
            <p className={styles.copy}>
              Explore our exterior facade, 24-hour reception, Double &amp; Triple
              Bed AC rooms, private bathrooms, and serene common spaces.
            </p>
          </div>
        </Reveal>

        <Reveal direction="up" delay={70}>
          <div
            className={styles.tabs}
            role="tablist"
            aria-label="Gallery categories"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const count =
                category === "All"
                  ? GALLERY_IMAGES.length
                  : GALLERY_IMAGES.filter((i) => i.category === category)
                      .length;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`${styles.tab} ${
                    activeCategory === category ? styles.tabActive : ""
                  }`.trim()}
                  onClick={() => dispatch(setCategory(category))}
                >
                  <span>{category}</span>
                  <span className={styles.tabCount}>{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className={styles.grid}>
          {filteredImages.map((item, idx) => {
            const featured = idx === 0 || idx === 5 || idx === 8;
            return (
              <Reveal
                key={`${item.src}-${idx}`}
                direction="depth"
                delay={(idx % 6) * 55}
                className={featured ? styles.featuredSpan : ""}
              >
                <TiltCard max={6} className={styles.tiltWrap}>
                  <button
                    type="button"
                    className={styles.cell}
                    onClick={() => dispatch(openLightbox(idx))}
                    aria-label={`View ${item.alt} in full size`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className={styles.image}
                    />
                    <div className={styles.tint} />
                    <span className={styles.expandBtn} aria-hidden="true">
                      <Icon icon="lucide:maximize-2" width={15} />
                    </span>
                    <div className={styles.captionBar}>
                      <span className={styles.catBadge}>{item.category}</span>
                      <span className={styles.label}>{item.alt}</span>
                    </div>
                  </button>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {isLightboxOpen && currentItem && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.alt}
          onClick={() => dispatch(closeLightbox())}
        >
          <div
            className={styles.lightboxDialog}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.lightboxTopBar}>
              <div>
                <span className={styles.lightboxCat}>
                  {currentItem.category}
                </span>
                <p className={styles.lightboxCaption}>{currentItem.alt}</p>
              </div>
              <div className={styles.lightboxControls}>
                <span className={styles.lightboxCounter}>
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(filteredImages.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className={styles.lightboxClose}
                  onClick={() => dispatch(closeLightbox())}
                  aria-label="Close lightbox"
                >
                  <Icon icon="lucide:x" width={20} />
                </button>
              </div>
            </div>

            <div className={styles.lightboxStage}>
              {filteredImages.length > 1 && (
                <button
                  type="button"
                  className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
                  onClick={() => dispatch(prev(filteredImages.length))}
                  aria-label="Previous image"
                >
                  <Icon icon="lucide:chevron-left" width={22} />
                </button>
              )}

              <div className={styles.lightboxMedia}>
                <Image
                  src={currentItem.src}
                  alt={currentItem.alt}
                  fill
                  sizes="90vw"
                  className={styles.lightboxImage}
                />
              </div>

              {filteredImages.length > 1 && (
                <button
                  type="button"
                  className={`${styles.lightboxNav} ${styles.lightboxNext}`}
                  onClick={() => dispatch(next(filteredImages.length))}
                  aria-label="Next image"
                >
                  <Icon icon="lucide:chevron-right" width={22} />
                </button>
              )}
            </div>

            {filteredImages.length > 1 && (
              <div className={styles.filmstrip} aria-label="Image thumbnails">
                {filteredImages.map((thumb, idx) => (
                  <button
                    key={`thumb-${thumb.src}-${idx}`}
                    type="button"
                    onClick={() => dispatch(openLightbox(idx))}
                    className={`${styles.thumbBtn} ${
                      idx === activeIndex ? styles.thumbActive : ""
                    }`.trim()}
                    aria-label={`Jump to ${thumb.alt}`}
                  >
                    <Image
                      src={thumb.src}
                      alt={thumb.alt}
                      fill
                      sizes="64px"
                      className={styles.thumbImg}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
