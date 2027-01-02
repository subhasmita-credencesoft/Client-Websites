"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { directBookingUrl } from "@/content/resort";
import {
  buildRoomDetailPath,
  createDefaultAvailabilityQuery,
  fetchPropertyAvailability,
  type AvailabilityQuery,
  type HotelmateImage,
  type HotelmateProperty,
  type HotelmateRatePlan,
  type HotelmateRoom,
} from "@/lib/hotelmateApi";
import LightboxDialog from "../ui/LightboxDialog";

interface RoomExplorerProps {
  detailed?: boolean;
  embedded?: boolean;
  limit?: number;
  roomId?: string;
}

function formatCurrency(amount: number, currencyCode = "INR"): string {
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currencyCode} ${Math.round(amount).toLocaleString("en-IN")}`;
  }
}

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsedDate = new Date(`${isoDate}T12:00:00`);
  return Number.isNaN(parsedDate.valueOf())
    ? isoDate
    : new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(parsedDate);
}

function getMinimumAvailableRooms(room: HotelmateRoom): number | null {
  const counts = room.rates.map((rate) => rate.availableRooms).filter((count): count is number => count !== null);
  return counts.length ? Math.min(...counts) : null;
}

function groupRoomRatePlans(room: HotelmateRoom) {
  const planMap = new Map<string, { plan: HotelmateRatePlan; rates: Array<{ date: string; amount: number }> }>();
  for (const dailyRate of room.rates) {
    for (const plan of dailyRate.plans) {
      const planKey = plan.code || plan.name;
      const group = planMap.get(planKey) ?? { plan, rates: [] };
      if (plan.amount !== null) group.rates.push({ date: dailyRate.date, amount: plan.amount });
      if (!group.plan.effectiveDate && plan.effectiveDate) group.plan = plan;
      planMap.set(planKey, group);
    }
  }
  return [...planMap.values()];
}

function getLowestRoomRate(room: HotelmateRoom): number | null {
  const planAmounts = groupRoomRatePlans(room)
    .flatMap((group) => group.rates)
    .map((entry) => entry.amount)
    .filter((amount) => Number.isFinite(amount));
  if (planAmounts.length) return Math.min(...planAmounts);

  const dailyRates = room.rates
    .map((dailyRate) => dailyRate.price)
    .filter((price): price is number => price !== null && Number.isFinite(price));
  if (dailyRates.length) return Math.min(...dailyRates);

  return room.roomOnlyPrice;
}

function PropertyServiceIcon({ serviceName }: { serviceName: string }) {
  const normalized = serviceName.toLowerCase();
  if (normalized.includes("park")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
      </svg>
    );
  }
  if (normalized.includes("garden") || normalized.includes("lawn") || normalized.includes("tree")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21V11M12 13C7 13 5 9 6 4c5 0 6 4 6 9ZM12 16c5 0 7-3 7-8-5 0-7 3-7 8Z" />
        <path d="M6 21h12" />
      </svg>
    );
  }
  if (normalized.includes("tv") || normalized.includes("screen")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="5" width="20" height="13" rx="2" />
        <path d="M8 21h8M12 18v3" />
      </svg>
    );
  }
  if (normalized.includes("family") || normalized.includes("room")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1v-9Z" />
      </svg>
    );
  }
  if (normalized.includes("play") || normalized.includes("kid") || normalized.includes("game")) {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.9L12 16.4 6.8 19.2l1-5.9L3.5 9.2l5.9-.9L12 3Z" />
    </svg>
  );
}

function LandmarkPinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s-6-5.4-6-11a6 6 0 1 1 12 0c0 5.6-6 11-6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function MissingRoomPlaceholderIcon() {
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 38V20a13 13 0 0 1 26 0v18" />
      <path d="M6 38h34" />
      <path d="M23 14c0 6-4 10-7 12m7-12c0 6 4 10 7 12m-7-12v18" opacity=".8" />
      <circle cx="23" cy="11" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function RoomMediaImage({
  image,
  label,
  className = "",
  eager = false,
  priority,
}: {
  image?: HotelmateImage;
  label: string;
  className?: string;
  eager?: boolean;
  priority?: "high" | "low" | "auto";
}) {
  const [hasLoadError, setHasLoadError] = useState(false);

  if (!image || hasLoadError) {
    return (
      <div className={`room-media__img room-media__fallback ${className}`} role="img" aria-label="Room image not available">
        <MissingRoomPlaceholderIcon />
        <span className="label-caps">Room image not available</span>
      </div>
    );
  }

  const descriptiveFileName = image.name && !/\.(jpe?g|png|webp|gif|avif)$/i.test(image.name) ? image.name : "";

  return (
    <img
      className={`room-media__img ${className}`}
      src={image.url}
      alt={image.description || descriptiveFileName || label}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ?? (eager ? "high" : "low")}
      onError={() => setHasLoadError(true)}
    />
  );
}

function RoomPhotoGallery({
  images,
  label,
  eagerFirst = false,
}: {
  images: HotelmateImage[];
  label: string;
  eagerFirst?: boolean;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxImages = useMemo(
    () =>
      images.map((image, index) => ({
        url: image.url,
        alt: image.description || `${label}, photo ${index + 1}`,
      })),
    [images, label],
  );

  const handleStep = (direction: number) => {
    if (lightboxIndex === null || !images.length) return;
    setLightboxIndex((lightboxIndex + direction + images.length) % images.length);
  };

  if (!images.length) {
    return (
      <div className="room-detail__photos room-detail__photos--empty">
        <RoomMediaImage label={label} />
      </div>
    );
  }

  return (
    <>
      <div className={`room-detail__photos${images.length === 1 ? " room-detail__photos--single" : ""}`}>
        {images.map((image, index) => (
          <button
            key={`${image.url}-${index}`}
            type="button"
            className={`room-detail__photo-btn${index === 0 ? " room-detail__photo-btn--lead" : ""}`}
            onClick={() => setLightboxIndex(index)}
            aria-label={`View ${label}, photo ${index + 1}`}
          >
            <RoomMediaImage
              image={image}
              label={`${label}, photo ${index + 1}`}
              eager={eagerFirst && index === 0}
              priority={eagerFirst && index === 0 ? "high" : "auto"}
            />
            <span className="photo-masonry__zoom-hint label-caps" aria-hidden="true">
              View ↗
            </span>
          </button>
        ))}
      </div>
      <LightboxDialog
        images={lightboxImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onStep={handleStep}
      />
    </>
  );
}

function RoomRatePlansList({ room }: { room: HotelmateRoom }) {
  const plans = groupRoomRatePlans(room);
  if (!plans.length) return <p className="rooms-section__empty">No rate plans were returned for these dates.</p>;

  return (
    <ul className="rate-plans-list">
      {plans.map(({ plan, rates }) => {
        const amounts = rates.map((entry) => entry.amount);
        const minAmount = amounts.length ? Math.min(...amounts) : null;
        const maxAmount = amounts.length ? Math.max(...amounts) : null;
        const formattedTariff =
          minAmount === null
            ? "Rate not returned"
            : minAmount === maxAmount
              ? formatCurrency(minAmount, plan.currencyCode)
              : `${formatCurrency(minAmount, plan.currencyCode)}–${formatCurrency(maxAmount ?? minAmount, plan.currencyCode)}`;
        const isClosed = plan.active === false || plan.status.toLowerCase() !== "open";

        const metadataItems = [
          plan.effectiveDate && plan.expiryDate
            ? `Valid ${formatDisplayDate(plan.effectiveDate)} – ${formatDisplayDate(plan.expiryDate)}`
            : plan.effectiveDate
              ? `From ${formatDisplayDate(plan.effectiveDate)}`
              : "",
          plan.minimumLengthOfStay !== null &&
            `Min stay: ${plan.minimumLengthOfStay} night${plan.minimumLengthOfStay === 1 ? "" : "s"}`,
          plan.maximumLengthOfStay !== null && plan.maximumLengthOfStay < 365 && `Max stay: ${plan.maximumLengthOfStay} nights`,
          plan.minimumOccupancy !== null && plan.maximumOccupancy !== null
            ? `${plan.minimumOccupancy}–${plan.maximumOccupancy} guests`
            : plan.maximumOccupancy !== null
              ? `Up to ${plan.maximumOccupancy} guests`
              : "",
          plan.noOfChildren !== null && plan.noOfChildren > 0 && `${plan.noOfChildren} child included`,
          plan.extraChargePerPerson !== null && `Extra adult: ${formatCurrency(plan.extraChargePerPerson, plan.currencyCode)}`,
          plan.extraChargePerChild !== null &&
            plan.extraChargePerChild > 0 &&
            `Extra child: ${formatCurrency(plan.extraChargePerChild, plan.currencyCode)}`,
          plan.extraChargePerChild3To5yrs !== null &&
            plan.extraChargePerChild3To5yrs > 0 &&
            `Child 3–5 yrs: ${formatCurrency(plan.extraChargePerChild3To5yrs, plan.currencyCode)}`,
          plan.restriction && plan.restriction.toLowerCase() !== "none" && `Restriction: ${plan.restriction}`,
          plan.daysOfWeek.length > 0 &&
            plan.daysOfWeek.length < 7 &&
            `Days: ${plan.daysOfWeek.map((dayName) => dayName.slice(0, 3)).join(", ")}`,
        ].filter((item): item is string => Boolean(item));

        return (
          <li className={`rate-plan-card${!isClosed ? " rate-plan-card--open" : ""}`} key={plan.code || plan.name}>
            <div className="rate-plan-card__heading">
              <div className="rate-plan-card__title">
                <h3>{plan.name}</h3>
                <div className="rate-plan-card__badges">
                  {plan.code && <span className="rate-plan-card__code label-caps">{plan.code}</span>}
                  <span className={`rate-plan-card__status label-caps${isClosed ? " rate-plan-card__status--closed" : ""}`}>
                    {plan.status}
                    {plan.active === false ? " · inactive" : ""}
                  </span>
                </div>
              </div>
              <div className="rate-plan-card__price">
                <strong>{formattedTariff}</strong>
                {minAmount !== null && <span>per night</span>}
              </div>
            </div>
            {plan.description && <p className="rate-plan-card__description">{plan.description}</p>}
            {metadataItems.length > 0 && (
              <ul className="rate-plan-card__meta">
                {metadataItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {!isClosed && (
              <div className="rate-plan-card__footer">
                <a className="rate-plan-card__cta label-caps" href={directBookingUrl}>
                  Select this plan ↗
                </a>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function RoomSummaryCard({ room }: { room: HotelmateRoom }) {
  const availableCount = getMinimumAvailableRooms(room);
  const lowestPrice = getLowestRoomRate(room);
  const plans = groupRoomRatePlans(room);
  const featureList = [...new Set([...room.facilities, ...room.amenities, ...room.highlights])];
  const capacityText =
    room.minimumOccupancy !== null && room.maximumOccupancy !== null
      ? `${room.minimumOccupancy}–${room.maximumOccupancy} guests`
      : room.maximumOccupancy !== null
        ? `Up to ${room.maximumOccupancy} guests`
        : "Not listed";
  const isAvailable = availableCount === null || availableCount > 0;
  const detailUrl = buildRoomDetailPath(room.id);

  return (
    <li className="room-card">
      <a className="room-card__image" href={detailUrl} aria-label={`View ${room.name} details`}>
        <RoomMediaImage image={room.images[0]} label={`${room.name} at Krushnakunj Resort`} priority="auto" />
        <span className="room-card__scrim" aria-hidden="true" />
        {room.images.length > 1 && <span className="room-card__badge label-caps">{room.images.length} photos</span>}
        {availableCount !== null && (
          <span
            className={`room-card__availability label-caps ${
              availableCount > 0 ? "room-card__availability--open" : "room-card__availability--full"
            }`}
          >
            {availableCount > 0 ? `${availableCount} available` : "Sold out"}
          </span>
        )}
        {lowestPrice !== null && (
          <span className="room-card__price-pill">
            <span className="label-caps">From</span>
            <strong>{formatCurrency(lowestPrice)}</strong>
          </span>
        )}
      </a>

      <div className="room-card__body">
        <div className="room-card__top">
          <h3>
            <a href={detailUrl}>{room.name}</a>
          </h3>
          {room.roomCount !== null && (
            <span className="room-card__tag label-caps">
              {room.roomCount} {room.roomCount === 1 ? "unit" : "units"}
            </span>
          )}
        </div>

        <p className="room-card__description">
          {room.description || room.summary || room.roomDetails || "Room description not provided by booking API."}
        </p>

        <dl className="room-card__stats">
          <div>
            <dt className="label-caps">Capacity</dt>
            <dd>{capacityText}</dd>
          </div>
          <div>
            <dt className="label-caps">Plans</dt>
            <dd>{plans.length ? `${plans.length} rate plan${plans.length === 1 ? "" : "s"}` : "Standard"}</dd>
          </div>
          <div className="room-card__price">
            <dt className="label-caps">Tariff</dt>
            <dd>{lowestPrice === null ? "On request" : `${formatCurrency(lowestPrice)} / night`}</dd>
          </div>
        </dl>

        {featureList.length > 0 && (
          <ul className="room-card__tags" aria-label="Room highlights">
            {featureList.slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
            {featureList.length > 3 && <li>+{featureList.length - 3} more</li>}
          </ul>
        )}

        <div className="room-card__actions">
          <a className="button label-caps" href={detailUrl}>
            <span>Details</span>
            <span aria-hidden="true">→</span>
          </a>
          <a className={`button button--primary label-caps${!isAvailable ? " button--outline" : ""}`} href={directBookingUrl}>
            <span>{isAvailable ? "Book now" : "Check dates"}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </li>
  );
}

function RoomDetailView({
  room,
  propertyName,
  standalone,
}: {
  room: HotelmateRoom;
  propertyName: string;
  standalone: boolean;
}) {
  const availableCount = getMinimumAvailableRooms(room);
  const lowestPrice = getLowestRoomRate(room);

  const specificationRows: Array<[string, string | number]> = [];
  if (room.minimumOccupancy !== null) specificationRows.push(["Minimum guests", room.minimumOccupancy]);
  if (room.maximumOccupancy !== null) specificationRows.push(["Maximum guests", room.maximumOccupancy]);
  if (room.maxChildren !== null && room.maxChildren > 0) specificationRows.push(["Child capacity", room.maxChildren]);
  if (room.roomCount !== null) specificationRows.push(["Total units", room.roomCount]);
  if (availableCount !== null) {
    specificationRows.push(["Available", availableCount > 0 ? `${availableCount} room${availableCount === 1 ? "" : "s"}` : "Sold out"]);
  }
  if (room.roomOnlyPrice !== null) specificationRows.push(["Base room-only rate", `${formatCurrency(room.roomOnlyPrice)} / night`]);
  if (room.minimumLengthOfStay !== null && room.minimumLengthOfStay > 0) {
    specificationRows.push(["Minimum stay", `${room.minimumLengthOfStay} night${room.minimumLengthOfStay === 1 ? "" : "s"}`]);
  }
  if (room.maximumLengthOfStay !== null && room.maximumLengthOfStay > 0) {
    specificationRows.push(["Maximum stay", `${room.maximumLengthOfStay} nights`]);
  }
  if (room.extraChargePerPerson !== null) specificationRows.push(["Extra adult charge", formatCurrency(room.extraChargePerPerson)]);
  if (room.size) specificationRows.push(["Room size", room.size]);
  if (room.smoking !== null) specificationRows.push(["Smoking", room.smoking ? "Allowed" : "Non-smoking"]);
  if (room.shared) specificationRows.push(["Room type", "Shared accommodation"]);
  if (room.dayTrip) specificationRows.push(["Day trip", "Available"]);

  const additionalDescriptions = [room.summary, room.roomDetails].filter(Boolean);
  const featureList = [...new Set([...room.facilities, ...room.amenities, ...room.highlights])];
  const plans = groupRoomRatePlans(room);
  const capacityText =
    room.minimumOccupancy !== null && room.maximumOccupancy !== null
      ? `${room.minimumOccupancy}–${room.maximumOccupancy} guests`
      : room.maximumOccupancy !== null
        ? `Up to ${room.maximumOccupancy} guests`
        : "";
  const summaryFacts = [
    capacityText,
    room.roomCount !== null ? `${room.roomCount} ${room.roomCount === 1 ? "unit" : "units"}` : "",
    availableCount !== null ? (availableCount > 0 ? `${availableCount} available` : "Sold out") : "",
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <header className="room-detail__header">
        <Link className="label-caps room-detail__back-link" href="/rooms/">
          ← All rooms
        </Link>
        <div className="room-detail__eyebrows">
          <p className="label-caps content-section__eyebrow">Live room details</p>
          {availableCount !== null && (
            <span
              className={`room-detail__status-pill label-caps ${
                availableCount > 0 ? "room-detail__status-pill--open" : "room-detail__status-pill--full"
              }`}
            >
              {availableCount > 0 ? `${availableCount} available` : "Sold out"}
            </span>
          )}
        </div>
        {standalone ? <h1>{room.name}</h1> : <h3>{room.name}</h3>}
        <p>{room.description || additionalDescriptions[0] || "Room description not provided by the booking API."}</p>
        {room.description && additionalDescriptions.length > 0 && (
          <p className="room-detail__subtitle">{additionalDescriptions.join(" ")}</p>
        )}
      </header>

      <section className="room-detail room-detail--embedded">
        <div className="room-detail__media-column">
          <RoomPhotoGallery images={room.images} label={`${propertyName}, ${room.name}`} eagerFirst={standalone} />
          <div className="room-detail__rate-summary">
            <div className="room-detail__rate-summary-top">
              <div>
                <span className="label-caps">Starting rate</span>
                <strong>{lowestPrice !== null ? `${formatCurrency(lowestPrice)} / night` : "On request"}</strong>
              </div>
              {plans.length > 0 && (
                <span className="label-caps room-detail__plan-count">
                  {plans.length} plan{plans.length === 1 ? "" : "s"}
                </span>
              )}
            </div>
            {summaryFacts && <p className="room-detail__capacity-line">{summaryFacts}</p>}
            <div className="room-detail__rate-summary-foot">
              <span className="room-detail__booking-note">Direct reservation via BookOne</span>
              <a className="button button--primary label-caps room-detail__booking-cta" href={directBookingUrl}>
                <span>Continue to booking</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="room-detail__info">
          <p className="label-caps content-section__eyebrow">Specifications</p>
          <dl className="room-detail__facts">
            {specificationRows.map(([label, value]) => (
              <div key={label}>
                <dt className="label-caps">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <h2>Facilities &amp; highlights</h2>
          {featureList.length > 0 ? (
            <ul className="room-detail__features">
              {featureList.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          ) : (
            <p className="rooms-section__empty">No specific room facilities or highlights were listed by the booking API for this room.</p>
          )}

          {room.rates.length > 0 && (
            <>
              <h2>Daily availability</h2>
              <ul className="daily-availability-list">
                {room.rates.map((dailyRate) => (
                  <li key={dailyRate.date}>
                    <span className="daily-availability-list__date">{formatDisplayDate(dailyRate.date)}</span>
                    <span className="daily-availability-list__count">
                      {dailyRate.availableRooms !== null ? `${dailyRate.availableRooms} available` : "Not listed"}
                      {dailyRate.totalRooms !== null ? ` of ${dailyRate.totalRooms}` : ""}
                    </span>
                    <strong className="daily-availability-list__price">
                      {dailyRate.price !== null ? formatCurrency(dailyRate.price) : "Rate N/A"}
                    </strong>
                    {dailyRate.status && (
                      <span
                        className={`rate-plan-card__status label-caps${
                          dailyRate.status.toLowerCase() !== "open" ? " rate-plan-card__status--closed" : ""
                        }`}
                      >
                        {dailyRate.status}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2>Rate plans</h2>
          <RoomRatePlansList room={room} />
        </div>
      </section>
    </>
  );
}

function PropertyOverviewSection({ property }: { property: HotelmateProperty }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const lightboxImages = useMemo(
    () =>
      property.images.map((image, index) => ({
        url: image.url,
        alt: image.description || `${property.name}, property photo ${index + 1}`,
      })),
    [property.images, property.name],
  );

  const handleStep = (direction: number) => {
    if (lightboxIndex === null || !property.images.length) return;
    setLightboxIndex((lightboxIndex + direction + property.images.length) % property.images.length);
  };

  const detailedServices = property.services.filter((service) => Boolean(service.description));
  const summaryServices = property.services.filter((service) => !service.description);
  const landmarkDistances = summaryServices.filter((service) => /\b\d+(?:\.\d+)?\s*(?:km|m)\b/i.test(service.name));
  const onSiteChips = summaryServices.filter((service) => !/\b\d+(?:\.\d+)?\s*(?:km|m)\b/i.test(service.name));

  return (
    <div className="property-showcase">
      {property.description && (
        <section className="property-showcase__overview">
          <div className="property-showcase__card">
            <div className="property-showcase__lead">
              <p className="label-caps content-section__eyebrow">About {property.name}</p>
              <h2>The sanctuary</h2>
            </div>
            <p className="property-showcase__prose">{property.description}</p>
          </div>
        </section>
      )}

      {property.services.length > 0 && (
        <section className="property-services">
          <p className="label-caps content-section__eyebrow">Property amenities</p>
          <h2>Facilities &amp; services</h2>
          {detailedServices.length > 0 && (
            <ul className="property-services__grid">
              {detailedServices.map((service, index) => (
                <li key={service.id ?? `${service.name}-${index}`}>
                  <div className="property-services__head">
                    <span className="property-services__icon">
                      <PropertyServiceIcon serviceName={service.name} />
                    </span>
                    <span className="property-services__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </li>
              ))}
            </ul>
          )}

          {(onSiteChips.length > 0 || landmarkDistances.length > 0) && (
            <div className="property-highlights">
              {onSiteChips.length > 0 && (
                <div className="property-highlights__group">
                  <span className="label-caps">Also on-site</span>
                  <ul className="property-highlights__chips label-caps">
                    {onSiteChips.map((service, index) => (
                      <li key={service.id ?? `${service.name}-${index}`}>{service.name}</li>
                    ))}
                  </ul>
                </div>
              )}
              {landmarkDistances.length > 0 && (
                <div className="property-highlights__group">
                  <span className="label-caps">Nearby landmarks</span>
                  <ul className="property-highlights__chips property-highlights__chips--distance label-caps">
                    {landmarkDistances.map((service, index) => (
                      <li key={service.id ?? `${service.name}-${index}`}>
                        <LandmarkPinIcon />
                        <span>{service.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {property.images.length > 0 && (
        <section className="property-gallery">
          <p className="label-caps content-section__eyebrow">Property photos</p>
          <h2>Around the resort</h2>
          <div className={`property-gallery__grid${property.images.length >= 6 ? " property-gallery__grid--featured" : ""}`}>
            {property.images.map((image, index) => (
              <button
                key={`${image.url}-${index}`}
                type="button"
                className="property-gallery__item"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View property photo ${index + 1}`}
              >
                <RoomMediaImage image={image} label={`${property.name}, property photo ${index + 1}`} priority="auto" />
                <span className="property-gallery__scrim" aria-hidden="true" />
                <span className="property-gallery__index label-caps" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="photo-masonry__zoom-hint label-caps" aria-hidden="true">
                  View ↗
                </span>
              </button>
            ))}
          </div>
          <LightboxDialog
            images={lightboxImages}
            activeIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onStep={handleStep}
          />
        </section>
      )}
    </div>
  );
}

export default function RoomExplorer({ detailed = false, embedded = false, limit, roomId }: RoomExplorerProps) {
  const [availabilityQuery, setAvailabilityQuery] = useState<AvailabilityQuery | null>(null);
  const [activeRoomId, setActiveRoomId] = useState(roomId ?? "");
  const [propertyData, setPropertyData] = useState<HotelmateProperty | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [retryCounter, setRetryCounter] = useState(0);

  useEffect(() => {
    setAvailabilityQuery(createDefaultAvailabilityQuery());
    if (!roomId) setActiveRoomId(new URLSearchParams(window.location.search).get("roomId") ?? "");
  }, [roomId]);

  useEffect(() => {
    if (!availabilityQuery) return;
    const abortController = new AbortController();
    setIsLoading(true);
    setErrorMessage("");
    fetchPropertyAvailability(availabilityQuery, abortController.signal)
      .then(setPropertyData)
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") return;
        setErrorMessage(reason instanceof Error ? reason.message : "Could not load live room information.");
      })
      .finally(() => {
        if (!abortController.signal.aborted) setIsLoading(false);
      });
    return () => abortController.abort();
  }, [availabilityQuery, retryCounter]);

  const selectedRoom = useMemo(
    () => propertyData?.rooms.find((room) => String(room.id) === activeRoomId) ?? null,
    [propertyData, activeRoomId],
  );
  const visibleRooms = propertyData?.rooms.slice(0, limit) ?? [];
  const isStandaloneRoomView = Boolean(roomId);

  const sectionClasses = [
    "content-section content-section--dark rooms-section",
    detailed ? "rooms-section--full" : "",
    embedded ? "rooms-section--embedded" : "",
    isStandaloneRoomView ? "rooms-section--standalone" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={sectionClasses} id="stay">
      {!isStandaloneRoomView && !embedded && (
        <>
          <p className="label-caps content-section__eyebrow">Stay with us</p>
          <h2>{activeRoomId ? "Room details and plans" : "Rooms for your stay"}</h2>
        </>
      )}
      {!isStandaloneRoomView && embedded && !activeRoomId && (
        <h2 className="sr-only">Available rooms</h2>
      )}

      {errorMessage && (
        <div className="rooms-section__error" role="alert">
          <p>{errorMessage}</p>
          <button className="button label-caps" type="button" onClick={() => setRetryCounter((count) => count + 1)}>
            Try again
          </button>
        </div>
      )}

      {isLoading && (
        <>
          <p className="rooms-section__status" role="status">
            Loading current room details &amp; rates…
          </p>
          {!activeRoomId && (
            <ul className={`room-grid${limit ? " room-grid--featured" : ""}`} aria-hidden="true">
              {Array.from({ length: limit ?? 5 }).map((_, index) => (
                <li key={index} className="room-card room-card--skeleton">
                  <div className="room-card__image room-card__skeleton-media" />
                  <div className="room-card__body">
                    <span className="room-card__skeleton-line room-card__skeleton-line--title" />
                    <span className="room-card__skeleton-line" />
                    <span className="room-card__skeleton-line room-card__skeleton-line--short" />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      )}

      {!errorMessage && selectedRoom && (
        <RoomDetailView
          room={selectedRoom}
          propertyName={propertyData?.name ?? "Krushnakunj"}
          standalone={isStandaloneRoomView}
        />
      )}

      {!errorMessage && activeRoomId && !isLoading && !selectedRoom && (
        <p className="rooms-section__empty">
          This room was not returned right now.{" "}
          <Link href="/rooms/" style={{ textDecoration: "underline" }}>
            Return to all rooms
          </Link>
          .
        </p>
      )}

      {!errorMessage && propertyData && !activeRoomId && (
        <>
          {propertyData.rooms.length ? (
            <ul className={`room-grid${limit ? " room-grid--featured" : ""}`}>
              {visibleRooms.map((room) => (
                <RoomSummaryCard key={room.id} room={room} />
              ))}
            </ul>
          ) : (
            <p className="rooms-section__empty">No rooms were returned by the booking API.</p>
          )}
          {limit && propertyData.rooms.length > limit && (
            <Link className="button label-caps rooms-section__all-link" href="/rooms/">
              See all {propertyData.rooms.length} rooms
            </Link>
          )}
          {detailed && <PropertyOverviewSection property={propertyData} />}
        </>
      )}

      {!isLoading && !errorMessage && !propertyData && (
        <p className="rooms-section__empty">Room data is not available right now.</p>
      )}
    </section>
  );
}
