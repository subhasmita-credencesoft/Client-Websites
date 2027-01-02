import Link from "next/link";
import { nearbyAttractions, resortProfile } from "@/content/resort";
import photos from "@/content/photos.json";
import { formatMediaAltText } from "@/lib/mediaAssets";
import MediaImage from "../ui/MediaImage";

interface NearbyAttractionsSectionProps {
  limit?: number;
}

export default function NearbyAttractionsSection({ limit }: NearbyAttractionsSectionProps) {
  return (
    <section className="content-section content-section--sand" id="nearby">
      <p className="label-caps content-section__eyebrow">Around us</p>
      <h2 data-reveal>Beaches, forts, temples</h2>
      {!limit && (
        <MediaImage
          path={photos.nearby[photos.nearby.length - 1]}
          alt={formatMediaAltText(photos.nearby[photos.nearby.length - 1], "Alibaug")}
          className="attraction-cards__banner"
        />
      )}
      <ul className="attraction-cards" data-stagger>
        {nearbyAttractions.slice(0, limit).map((attraction) => (
          <li key={attraction.name} className="attraction-cards__item">
            <a
              className="attraction-cards__link"
              href={`https://www.google.com/maps/dir/?api=1&origin=${resortProfile.coords.lat},${resortProfile.coords.lng}&destination=${encodeURIComponent(`${attraction.name}, Alibaug`)}`}
              target="_blank"
              rel="noreferrer"
            >
              <span className="attraction-cards__media">
                {attraction.image ? (
                  <MediaImage path={attraction.image} alt={`${attraction.name} — ${attraction.note}`} />
                ) : (
                  <span className="attraction-cards__placeholder" aria-hidden="true">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 4v3M9 11c0-3 5-5 5-5s5 2 5 5v11H9V11Z" />
                      <path d="M5 22h18M12 22v-5a2 2 0 0 1 4 0v5" />
                    </svg>
                    <span>{attraction.name}</span>
                  </span>
                )}
              </span>
              <h3>{attraction.name}</h3>
              <p>{attraction.note}</p>
              <span className="attraction-cards__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
      {limit && (
        <Link className="button label-caps section-action" href="/attractions/">
          All places
        </Link>
      )}
    </section>
  );
}
