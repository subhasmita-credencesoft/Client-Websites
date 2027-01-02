"use client";
import Link from "next/link";
import { useRef } from "react";
import photos from "@/content/photos.json";
import { resortProfile } from "@/content/resort";
import { renderHeroBirdsScene } from "@/lib/canvasScenes";
import { useAppSelector } from "@/store";
import MediaImage from "../ui/MediaImage";
import SceneCanvas from "../ui/SceneCanvas";

const DESTINATION_PREVIEWS = [
  {
    href: "/rooms/",
    title: "Suites & Rooms",
    caption: "Live tariffs & availability",
    image: photos.pdf.rooms[0],
    alt: "Air-conditioned guest bedroom at Krushnakunj Resort",
  },
  {
    href: "/experiences/",
    title: "Pool & Bonfire",
    caption: "Garden & coastal activities",
    image: photos.pdf.pool[0],
    alt: "Outdoor swimming pool at Krushnakunj Resort",
  },
  {
    href: "/gallery/",
    title: "Resort Gallery",
    caption: "Browse all property photos",
    image: photos.pdf.dining[0],
    alt: "Outdoor garden dining space at Krushnakunj Resort",
  },
] as const;

export default function NotFoundShowcase() {
  const stageRef = useRef<HTMLDivElement>(null);
  const animationsPaused = useAppSelector((state) => state.ui.animationsPaused);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (animationsPaused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const element = stageRef.current;
    if (!element) return;
    const bounds = element.getBoundingClientRect();
    const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
    element.style.setProperty("--tilt-y", `${(normalizedX * 14).toFixed(2)}deg`);
    element.style.setProperty("--tilt-x", `${(-normalizedY * 12).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const element = stageRef.current;
    if (!element) return;
    element.style.removeProperty("--tilt-x");
    element.style.removeProperty("--tilt-y");
  };

  return (
    <section
      className="not-found-page"
      aria-labelledby="not-found-heading"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="not-found-page__backdrop" aria-hidden="true">
        <MediaImage path={photos.hero} alt="" className="not-found-page__backdrop-photo" eager priority="low" decorative />
        <span className="not-found-page__backdrop-scrim" />
        <SceneCanvas className="not-found-page__birds-canvas" scene={renderHeroBirdsScene} reveal={false} />
      </div>

      <div className="not-found-page__container">
        <div className="not-found-page__editorial">
          <p className="label-caps content-section__eyebrow">Error 404 · Uncharted shore</p>
          <h1 id="not-found-heading" className="not-found-page__title">
            The tide carried <span>this page away</span>
          </h1>
          <p className="not-found-page__description">
            The route you followed isn&apos;t on our coastal map. Step back onto the veranda, inspect live room rates, or
            wander through the grounds of {resortProfile.fullName}.
          </p>

          <div className="not-found-page__actions">
            <Link className="button button--primary label-caps" href="/">
              <span>Return home</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link className="button label-caps" href="/rooms/">
              <span>Explore rooms</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button label-caps" href="/contact/">
              <span>Contact us</span>
            </Link>
          </div>

          <div className="not-found-page__destinations" aria-label="Recommended pages">
            <span className="label-caps not-found-page__destinations-label">Continue exploring</span>
            <ul className="not-found-page__cards">
              {DESTINATION_PREVIEWS.map((destination) => (
                <li key={destination.href}>
                  <Link href={destination.href} className="not-found-page__dest-card">
                    <span className="not-found-page__dest-thumb">
                      <MediaImage path={destination.image} alt={destination.alt} priority="low" />
                    </span>
                    <span className="not-found-page__dest-meta">
                      <strong>{destination.title}</strong>
                      <span>{destination.caption}</span>
                    </span>
                    <span className="not-found-page__dest-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="not-found-page__stage-wrap">
          <div ref={stageRef} className="not-found-page__stage">
            <div className="not-found-page__backplate" aria-hidden="true" />
            <div className="not-found-page__portal">
              <MediaImage
                path={photos.about[1]}
                alt={`${resortProfile.fullName} courtyard surrounded by palms near ${resortProfile.place}`}
                className="not-found-page__portal-img"
                eager
                priority="high"
              />
              <span className="not-found-page__portal-sheen" aria-hidden="true" />
              <span className="not-found-page__portal-scrim" aria-hidden="true" />
            </div>

            <div className="not-found-page__floating-code" aria-hidden="true">
              <span className="not-found-page__numeral">404</span>
              <span className="not-found-page__location-pill label-caps">{resortProfile.place}</span>
            </div>

            <Link className="not-found-page__medallion label-caps" href="/" aria-label="Back to home page">
              Back to
              <br />
              Shore
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
