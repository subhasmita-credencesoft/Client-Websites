import { resortAmenities, resortExperiences } from "@/content/resort";
import photos from "@/content/photos.json";
import ExperienceIcon from "../ui/ExperienceIcon";
import MediaImage from "../ui/MediaImage";

type AmenityName = (typeof resortAmenities)[number];

const AMENITY_IMAGE_ICONS: Partial<Record<AmenityName, keyof typeof photos.icons>> = {
  Garden: "garden",
  Parking: "parking",
  "Free Wi-Fi": "wifi",
  Music: "music",
  "Play area": "playground",
  Bonfire: "fire",
  "Rain dance": "rain",
};

function AmenityVectorIcon({ amenity }: { amenity: AmenityName }) {
  switch (amenity) {
    case "Swimming pool":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7.5 14V6.2a2.2 2.2 0 0 1 4.4 0M16.5 14V6.2a2.2 2.2 0 0 1 4.4 0" />
          <path d="M7.5 9.2h9M7.5 12.2h9" />
          <path d="M2.5 16.5c1.8 1.5 3.6 1.5 5.4 0s3.6-1.5 5.4 0 3.6 1.5 5.4 0 2.8-.9 2.8-.9" />
          <path d="M2.5 20c1.8 1.4 3.6 1.4 5.4 0s3.6-1.4 5.4 0 3.6 1.4 5.4 0" />
        </svg>
      );
    case "Jacuzzi":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 3.5c0 1.6-1.4 2-1.4 3.5M12 2.8c0 1.6-1.4 2-1.4 3.5M16 3.5c0 1.6-1.4 2-1.4 3.5" />
          <path d="M3 10.5h18v2.5a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-2.5Z" />
          <path d="M6.5 14c1.2.8 2.4.8 3.6 0s2.4-.8 3.6 0 2.4.8 3.6 0" />
          <path d="M7.5 21h9" />
        </svg>
      );
    case "Badminton":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="14.5" cy="9.5" rx="4.4" ry="6" transform="rotate(45 14.5 9.5)" />
          <path d="M12 7l5 5M11.6 10.6l1.8-1.8" strokeWidth="1.3" />
          <path d="M10.2 13.8 5.2 18.8" />
          <path d="M4.2 17.8 6.2 19.8" strokeWidth="2.4" />
        </svg>
      );
    case "Volleyball":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" />
          <path d="M12 12c0-3.8 2.2-7 5.8-8.2M12 12c-3.4 1.9-7.1 1.4-8.8-1.4M12 12c1.2 3.7 0 7.1-2.8 8.6" />
          <path d="M7.2 4.6c1.8 1.5 3.1 4.1 3.3 7.1M19.8 8.4c-1.8 1.6-4.5 2.5-7.6 2.5M6.1 18.4c2.4-1.2 4.2-3.4 5.1-6.2" />
        </svg>
      );
    case "Football":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="8.8" />
          <polygon points="12,7.6 15.8,10.4 14.4,14.9 9.6,14.9 8.2,10.4" fill="currentColor" stroke="none" />
          <path d="M12 7.6V3.2M15.8 10.4l4.4-1.4M14.4 14.9l2.8 3.9M9.6 14.9 6.8 18.8M8.2 10.4 3.8 9" />
        </svg>
      );
    case "Carrom":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="2.6" />
          <rect x="6" y="6" width="12" height="12" rx="1.2" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="2.7" />
          <circle cx="6.2" cy="6.2" r="1" fill="currentColor" stroke="none" />
          <circle cx="17.8" cy="6.2" r="1" fill="currentColor" stroke="none" />
          <circle cx="6.2" cy="17.8" r="1" fill="currentColor" stroke="none" />
          <circle cx="17.8" cy="17.8" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Garden":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20V10M12 12c-4.5 0-6.5-3.2-5.5-7 4 0 5.5 3 5.5 7ZM12 15c4.5 0 6.5-2.8 6-6.5-4 0-6 2.6-6 6.5Z" />
          <path d="M7 20h10" />
        </svg>
      );
    case "Bonfire":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3.5c1.5 4 5.5 5.8 5.5 10.2a5.5 5.5 0 0 1-11 0c0-2.5 1.4-4 2.5-5 0 2 1 3 2 3 1.4-3-.5-5.5 1-8.2Z" />
          <path d="M5 20.5h14" />
        </svg>
      );
    case "Rain dance":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6.5 14a4.5 4.5 0 0 1 1-8.8 5.5 5.5 0 0 1 10.5 1.5 4 4 0 0 1-.5 7.3H6.5Z" />
          <path d="M8.5 17.5l-1.5 3M12.5 17.5l-1.5 3M16.5 17.5l-1.5 3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="7" />
          <path d="m9.5 12 1.8 1.8 3.5-3.8" />
        </svg>
      );
  }
}

function AmenityChipIcon({ amenity }: { amenity: AmenityName }) {
  const imageKey = AMENITY_IMAGE_ICONS[amenity];
  const svgFallback = (
    <span className="amenity-tags__svg-badge" aria-hidden="true">
      <AmenityVectorIcon amenity={amenity} />
    </span>
  );

  if (!imageKey) return svgFallback;

  return (
    <MediaImage
      path={photos.icons[imageKey]}
      alt=""
      decorative
      fallback={svgFallback}
    />
  );
}

export default function ExperiencesSection() {
  return (
    <section className="content-section content-section--stage" id="experiences">
      <p className="label-caps content-section__eyebrow">Experiences</p>
      <h2 data-reveal>Days that run late</h2>
      <ul className="experience-cards" data-stagger>
        {resortExperiences.map((experience, index) => (
          <li key={experience.title} className="experience-cards__item">
            <div className="experience-cards__head">
              <span className="experience-cards__icon-wrap">
                <MediaImage
                  path={photos.icons[experience.iconKey]}
                  alt=""
                  className="experience-cards__icon"
                  decorative
                  fallback={<ExperienceIcon name={experience.iconKey} />}
                />
              </span>
              <span className="experience-cards__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3>{experience.title}</h3>
            <p>{experience.text}</p>
          </li>
        ))}
      </ul>
      <ul className="amenity-tags label-caps">
        {resortAmenities.map((amenityName) => (
          <li key={amenityName} className="amenity-tags__item">
            <AmenityChipIcon amenity={amenityName} />
            <span>{amenityName}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
