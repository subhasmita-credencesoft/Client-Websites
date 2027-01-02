"use client";
import Link from "next/link";
import { useMemo } from "react";
import photos from "@/content/photos.json";
import { resortProfile } from "@/content/resort";
import { formatMediaAltText, resolveMediaUrl, resolveWebpUrl } from "@/lib/mediaAssets";
import { useAppDispatch, useAppSelector } from "@/store";
import { setLightboxPhotoIndex } from "@/store/uiSlice";
import LightboxDialog from "../ui/LightboxDialog";
import MediaImage from "../ui/MediaImage";

interface GallerySectionProps {
  limit?: number;
}

/** Masonry photo gallery preserving each photograph's natural aspect ratio. */
export default function GallerySection({ limit }: GallerySectionProps) {
  const activeIndex = useAppSelector((state) => state.ui.lightboxPhotoIndex);
  const dispatch = useAppDispatch();
  const visiblePhotos = photos.gallery.slice(0, limit);

  const lightboxImages = useMemo(
    () =>
      visiblePhotos.map((assetPath) => ({
        url: resolveWebpUrl(assetPath) ?? resolveMediaUrl(assetPath),
        alt: formatMediaAltText(assetPath, resortProfile.fullName),
      })),
    [visiblePhotos],
  );

  const handleStep = (direction: number) => {
    if (activeIndex === null) return;
    dispatch(setLightboxPhotoIndex((activeIndex + direction + visiblePhotos.length) % visiblePhotos.length));
  };

  return (
    <section className="content-section content-section--stage" id="gallery">
      <p className="label-caps content-section__eyebrow">Gallery</p>
      <h2 data-reveal>A look around</h2>
      <div className="photo-masonry">
        {visiblePhotos.map((assetPath, index) => (
          <button
            key={`${assetPath}-${index}`}
            type="button"
            className="photo-masonry__item"
            onClick={() => dispatch(setLightboxPhotoIndex(index))}
            aria-label={`Open ${formatMediaAltText(assetPath, resortProfile.fullName)}`}
          >
            <MediaImage path={assetPath} alt={formatMediaAltText(assetPath, resortProfile.fullName)} />
            <span className="photo-masonry__zoom-hint label-caps" aria-hidden="true">
              View ↗
            </span>
          </button>
        ))}
      </div>
      {limit && (
        <Link className="button label-caps section-action" href="/gallery/">
          All {photos.gallery.length} photos
        </Link>
      )}
      <LightboxDialog
        images={lightboxImages}
        activeIndex={activeIndex}
        onClose={() => dispatch(setLightboxPhotoIndex(null))}
        onStep={handleStep}
      />
    </section>
  );
}
