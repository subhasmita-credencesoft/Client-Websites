"use client";
import photos from "@/content/photos.json";
import { resortProfile, resortStoryQuote } from "@/content/resort";
import { renderStoryPalmScene, renderTideSurfaceScene } from "@/lib/canvasScenes";
import { formatMediaAltText } from "@/lib/mediaAssets";
import MediaImage from "../ui/MediaImage";
import SceneCanvas from "../ui/SceneCanvas";

export default function ResortStory() {
  return (
    <>
      <section className="resort-story" id="story">
        <SceneCanvas className="resort-story__canvas" scene={renderStoryPalmScene} />
        <p className="resort-story__quote">{resortStoryQuote}</p>
        <p className="resort-story__eyebrow label-caps">• • • Our story • • •</p>
      </section>
      <div className="story-gallery">
        {photos.about.map((photoPath, index) => (
          <figure key={photoPath} className={`story-gallery__frame story-gallery__frame--${index + 1}`} data-reveal>
            <MediaImage path={photoPath} alt={formatMediaAltText(photoPath, resortProfile.fullName)} />
          </figure>
        ))}
      </div>
      <div className="shoreline-tide">
        <SceneCanvas scene={renderTideSurfaceScene} reveal={false} />
      </div>
    </>
  );
}
