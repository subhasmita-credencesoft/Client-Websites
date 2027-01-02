"use client";
import Link from "next/link";
import photos from "@/content/photos.json";
import { resortProfile } from "@/content/resort";
import { renderPalmHighlightsScene } from "@/lib/canvasScenes";
import { formatMediaAltText } from "@/lib/mediaAssets";
import MediaImage from "../ui/MediaImage";
import SceneCanvas from "../ui/SceneCanvas";

const HIGHLIGHT_CARDS = [
  { key: "pool", label: "Experiences", href: "/experiences/" },
  { key: "rooms", label: "Rooms", href: "/rooms/" },
  { key: "fire", label: "Gallery", href: "/gallery/" },
] as const;

const FALLBACK_ILLUSTRATIONS: Record<string, React.ReactNode> = {
  pool: (
    <>
      <rect width="400" height="270" fill="#e9a46a" />
      <circle cx="290" cy="85" r="34" fill="#ffe0ab" />
      <path d="M0 150Q100 115 210 145T400 135V270H0Z" fill="#4a2c22" />
      <path d="M70 185h260l45 85H25Z" fill="#3f7f86" />
      <path d="M95 215h110M180 245h150" stroke="#cdebe6" strokeWidth="4" />
    </>
  ),
  rooms: (
    <>
      <rect width="400" height="270" fill="#c9926a" />
      <rect x="40" y="40" width="320" height="140" fill="#f0e2d4" />
      <path d="M200 40v140M40 110h320" stroke="#6d4638" strokeWidth="8" />
      <rect x="50" y="170" width="300" height="60" rx="10" fill="#6d4638" />
      <rect x="80" y="150" width="100" height="36" rx="14" fill="#fff6ea" />
      <rect x="220" y="150" width="100" height="36" rx="14" fill="#fff6ea" />
      <rect x="30" y="218" width="340" height="52" fill="#4a3020" />
    </>
  ),
  fire: (
    <>
      <rect width="400" height="270" fill="#38251f" />
      <circle cx="330" cy="50" r="18" fill="#f0e2d4" />
      <path d="M0 210Q200 180 400 215V270H0Z" fill="#342116" />
      <path
        d="M200 70c10 50 55 65 55 110a55 55 0 0 1-110 0c0-25 14-40 26-52 0 20 9 30 20 30 14-30-6-55 9-88"
        fill="#f0913f"
      />
      <path d="M200 140c5 25 26 32 26 55a26 26 0 0 1-52 0c0-20 20-30 26-55" fill="#ffd27d" />
      <path d="M140 235l120-22M140 213l120 22" stroke="#6d4638" strokeWidth="12" strokeLinecap="round" />
    </>
  ),
};

export default function ResortHighlights() {
  return (
    <section className="resort-highlights">
      <div className="resort-highlights__sticky">
        <SceneCanvas className="resort-highlights__canvas" scene={renderPalmHighlightsScene} />
        <div className="resort-highlights__frame">
          <div className="resort-highlights__heading">
            <p className="label-caps">• • • Why stay here • • •</p>
            <h2>
              Why Krushnakunj <span>feels like home</span>
            </h2>
          </div>
          {HIGHLIGHT_CARDS.map((card, index) => (
            <Link key={card.key} href={card.href} className={`resort-highlights__card resort-highlights__card--${index + 1}`}>
              <MediaImage
                path={photos.cards[index]}
                alt={`${card.label} — ${formatMediaAltText(photos.cards[index], resortProfile.fullName)}`}
                fallback={
                  <svg viewBox="0 0 400 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    {FALLBACK_ILLUSTRATIONS[card.key]}
                  </svg>
                }
              />
              <span className="label-caps">{card.label} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
