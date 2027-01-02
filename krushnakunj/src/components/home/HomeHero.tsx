"use client";
import { directBookingUrl, heroHighlights, resortProfile } from "@/content/resort";
import photos from "@/content/photos.json";
import { renderHeroBirdsScene } from "@/lib/canvasScenes";
import KineticWordmark from "../ui/KineticWordmark";
import MediaImage from "../ui/MediaImage";
import SceneCanvas from "../ui/SceneCanvas";

export default function HomeHero() {
  return (
    <section className="home-hero">
      <div className="home-hero__sticky">
        <MediaImage path={photos.pdf.property[2]} alt="" className="home-hero__backdrop" priority="low" decorative />
        <div className="home-hero__viewport">
          <MediaImage
            path={photos.hero}
            alt={`${resortProfile.fullName} exterior illuminated at night near ${resortProfile.place}`}
            className="home-hero__photo"
            eager
            priority="high"
          />
          <div className="home-hero__overlay">
            <p className="home-hero__location-badge label-caps">
              Crafting memories beyond time · {resortProfile.place}
            </p>
            <a className="home-hero__medallion label-caps" data-magnetic href={directBookingUrl}>
              Stay at
              <br />
              {resortProfile.name}
            </a>
            <h1 className="home-hero__wordmark">
              <span className="sr-only">{resortProfile.fullName}</span>
              <KineticWordmark text={resortProfile.name.toUpperCase()} />
            </h1>
            <ul className="home-hero__highlights">
              {heroHighlights.map(([heading, summary]) => (
                <li key={heading} className="label-caps">
                  <strong>{heading}</strong>
                  <span>{summary}</span>
                </li>
              ))}
            </ul>
            <a className="home-hero__scroll-cue label-caps" href="#story" aria-label="Scroll to our story">
              <span>Explore</span>
              <i aria-hidden="true" />
            </a>
          </div>
        </div>
        <SceneCanvas className="home-hero__birds-canvas" scene={renderHeroBirdsScene} reveal={false} />
      </div>
    </section>
  );
}
