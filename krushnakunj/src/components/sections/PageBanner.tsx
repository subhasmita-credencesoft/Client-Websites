"use client";
import { renderHeaderPalmScene } from "@/lib/canvasScenes";
import SceneCanvas from "../ui/SceneCanvas";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  intro: string;
}

export default function PageBanner({ eyebrow, title, intro }: PageBannerProps) {
  return (
    <header className="page-banner">
      <SceneCanvas className="page-banner__canvas" scene={renderHeaderPalmScene} reveal={false} />
      <div className="page-banner__content">
        <p className="label-caps content-section__eyebrow page-banner__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
    </header>
  );
}
