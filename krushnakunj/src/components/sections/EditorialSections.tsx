import Link from "next/link";
import photos from "@/content/photos.json";
import {
  directBookingUrl,
  frequentlyAskedQuestions,
  guestAudiences,
  nearbyAttractions,
  resortAmenities,
  resortExperiences,
  resortProfile,
  roomCatalog,
  travelDirections,
} from "@/content/resort";
import { formatMediaAltText } from "@/lib/mediaAssets";
import MediaImage from "../ui/MediaImage";

export function PropertyStatsBand() {
  const stats = [
    [roomCatalog.length, "Room types"],
    [resortExperiences.length, "Things to do"],
    [nearbyAttractions.length, "Places nearby"],
    [resortAmenities.length, "Amenities"],
  ] as const;

  return (
    <section className="stats-band">
      <ul className="stats-band__grid">
        {stats.map(([count, label]) => (
          <li key={label} className="stats-band__item" data-reveal>
            <strong data-count={count}>{count}</strong>
            <span className="label-caps">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

interface EditorialSplitSectionProps {
  image: string;
  eyebrow: string;
  title: string;
  text: string;
  href: string;
  ctaLabel: string;
  tone?: "stage" | "dark" | "sand";
  reversed?: boolean;
}

export function EditorialSplitSection({
  image,
  eyebrow,
  title,
  text,
  href,
  ctaLabel,
  tone = "stage",
  reversed = false,
}: EditorialSplitSectionProps) {
  return (
    <section className={`content-section content-section--${tone} editorial-split ${reversed ? "editorial-split--reversed" : ""}`}>
      <div className="editorial-split__media" data-reveal>
        <MediaImage path={image} alt={`${title} — ${formatMediaAltText(image, resortProfile.fullName)}`} />
      </div>
      <div className="editorial-split__content" data-reveal>
        <p className="label-caps content-section__eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className={`button${tone === "dark" ? " button--primary" : ""} label-caps`} href={href}>
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}

export function BrochureFeatureSection({ path }: { path: string }) {
  return (
    <section className="content-section content-section--sand brochure-feature">
      <p className="label-caps content-section__eyebrow">From our brochure</p>
      <div className="brochure-feature__layout">
        <MediaImage
          path={path}
          alt="Original Krushnakunj overview flyer with the property, pool, amenities, event uses, booking numbers and website."
        />
        <div>
          <h2>Unwind by the beach, splash in the pool, and relish the taste.</h2>
          <p>The original overview brings the property and its facilities together in one place.</p>
          <Link className="button label-caps" href="/rooms/">
            Explore rooms
          </Link>
        </div>
      </div>
    </section>
  );
}

export function GuestAudienceSection() {
  return (
    <section className="content-section content-section--sand">
      <p className="label-caps content-section__eyebrow">Who stays here</p>
      <h2 data-reveal>Come as you are</h2>
      <ul className="feature-grid" data-stagger>
        {guestAudiences.map((audience) => (
          <li key={audience.title} className="feature-grid__item">
            <h3>{audience.title}</h3>
            <p>{audience.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TravelDirectionsSection() {
  return (
    <section className="content-section content-section--dark">
      <p className="label-caps content-section__eyebrow">How to reach</p>
      <h2 data-reveal>Getting here</h2>
      <ul className="feature-grid feature-grid--dark" data-stagger>
        {travelDirections.map((routeOption) => (
          <li key={routeOption.title} className="feature-grid__item">
            <h3>{routeOption.title}</h3>
            <p>{routeOption.text}</p>
          </li>
        ))}
      </ul>
      <a className="button label-caps directions-action" href={resortProfile.directions} target="_blank" rel="noreferrer">
        Open in Google Maps
      </a>
    </section>
  );
}

export function LocationMapSection() {
  return (
    <section className="content-section content-section--stage">
      <p className="label-caps content-section__eyebrow">Find us</p>
      <h2 data-reveal>On the map</h2>
      <iframe
        className="location-map"
        style={{ colorScheme: "light" }}
        title="Krushnakunj on Google Maps"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://maps.google.com/maps?q=${resortProfile.coords.lat},${resortProfile.coords.lng}&z=15&output=embed`}
      />
      <ul className="feature-grid contact-cards">
        <li className="feature-grid__item">
          <h3>Call</h3>
          {resortProfile.phones.map((phoneNumber) => (
            <a key={phoneNumber} href={`tel:${phoneNumber.replace(/\s/g, "")}`}>
              {phoneNumber}
            </a>
          ))}
        </li>
        <li className="feature-grid__item">
          <h3>Email</h3>
          <a href={`mailto:${resortProfile.email}`}>{resortProfile.email}</a>
        </li>
        <li className="feature-grid__item">
          <h3>Address</h3>
          <p>{resortProfile.address}</p>
        </li>
      </ul>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="content-section content-section--sand">
      <p className="label-caps content-section__eyebrow">Good to know</p>
      <h2 data-reveal>Questions</h2>
      <div className="faq-list">
        {frequentlyAskedQuestions.map((item) => (
          <details key={item.q} className="faq-list__item">
            <summary className="faq-list__question">{item.q}</summary>
            <p className="faq-list__answer">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function BookingCallout() {
  return (
    <section className="booking-callout">
      <MediaImage path={photos.nearby[0]} alt="" className="booking-callout__backdrop" priority="low" decorative />
      <div className="booking-callout__content">
        <h2 data-reveal>Plan your Nagaon weekend</h2>
        <p>Tell us your dates and group size.</p>
        <a className="button button--primary label-caps" href={directBookingUrl}>
          Book your stay
        </a>
      </div>
    </section>
  );
}
