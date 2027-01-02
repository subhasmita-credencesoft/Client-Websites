"use client";
import { useEffect, useRef } from "react";

export interface LightboxImageItem {
  url: string;
  alt: string;
}

interface LightboxDialogProps {
  images: LightboxImageItem[];
  activeIndex: number | null;
  onClose: () => void;
  onStep: (direction: number) => void;
}

export default function LightboxDialog({ images, activeIndex, onClose, onStep }: LightboxDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogElement = dialogRef.current;
    if (!dialogElement) return;
    if (activeIndex !== null && !dialogElement.open) dialogElement.showModal();
    if (activeIndex === null && dialogElement.open) dialogElement.close();
  }, [activeIndex]);

  const activeImage = activeIndex !== null ? images[activeIndex] : undefined;
  const counterLabel = activeIndex !== null ? `${activeIndex + 1} / ${images.length}` : "";

  return (
    <dialog
      ref={dialogRef}
      className="lightbox-dialog"
      data-lenis-prevent
      aria-label="Photo viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (target === dialogRef.current || target.classList.contains("lightbox-dialog__stage")) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") onStep(-1);
        if (event.key === "ArrowRight") onStep(1);
      }}
    >
      <div className="lightbox-dialog__topbar">
        <span className="lightbox-dialog__counter label-caps">{counterLabel}</span>
        {activeImage && <p className="lightbox-dialog__caption">{activeImage.alt}</p>}
        <button
          type="button"
          className="lightbox-dialog__close"
          onClick={onClose}
          aria-label="Close photo viewer"
          title="Close (Esc)"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="lightbox-dialog__stage">
        {activeImage && (
          <img
            className="lightbox-dialog__image"
            src={activeImage.url}
            alt={activeImage.alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
        )}
      </div>

      {images.length > 1 && (
        <div className="lightbox-dialog__toolbar label-caps">
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo">
            ← Prev
          </button>
          <span className="lightbox-dialog__counter">{counterLabel}</span>
          <button type="button" onClick={() => onStep(1)} aria-label="Next photo">
            Next →
          </button>
        </div>
      )}
    </dialog>
  );
}
