"use client";
import { useEffect, useRef, useState } from "react";
import { resolveMediaUrl, resolveWebpUrl } from "@/lib/mediaAssets";

interface MediaImageProps {
  path: string;
  alt: string;
  className?: string;
  eager?: boolean;
  priority?: "high" | "low" | "auto";
  decorative?: boolean;
  fallback?: React.ReactNode;
}

/** Image component with explicit loading/priority hints and clean fallback rendering. */
export default function MediaImage({
  path,
  alt,
  className,
  eager = false,
  priority,
  decorative = false,
  fallback = null,
}: MediaImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [hasLoadError, setHasLoadError] = useState(false);

  useEffect(() => {
    setHasLoadError(false);
  }, [path]);

  useEffect(() => {
    const element = imageRef.current;
    if (element?.complete && element.naturalWidth === 0) setHasLoadError(true);
  }, [path]);

  if (hasLoadError) return <>{fallback}</>;

  const webpUrl = resolveWebpUrl(path);
  const imgElement = (
    <img
      ref={imageRef}
      className={className}
      src={resolveMediaUrl(path)}
      alt={decorative ? "" : alt}
      aria-hidden={decorative || undefined}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ?? (eager ? "high" : "auto")}
      onError={() => setHasLoadError(true)}
    />
  );

  if (!webpUrl) return imgElement;

  return (
    <picture style={{ display: "contents" }}>
      <source srcSet={webpUrl} type="image/webp" />
      {imgElement}
    </picture>
  );
}
