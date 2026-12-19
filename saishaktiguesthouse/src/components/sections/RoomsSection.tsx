"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { IMAGES, ROOMS, SITE_CONFIG } from "@/config/site";
import type { RoomInfo } from "@/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setField } from "@/store/slices/contactSlice";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import styles from "./RoomsSection.module.css";

interface RoomsSectionProps {
  isStandalonePage?: boolean;
}

const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatDisplayDate(iso: string, fallback: string): string {
  if (!iso) return fallback;
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  const m = Number(parts[1]) - 1;
  const d = Number(parts[2]);
  if (m < 0 || m > 11 || Number.isNaN(d)) return iso;
  return `${SHORT_MONTHS[m]} ${d}, ${parts[0]}`;
}

export default function RoomsSection({
  isStandalonePage = false,
}: RoomsSectionProps) {
  const dispatch = useAppDispatch();
  const { checkIn, checkOut, adults, children } = useAppSelector(
    (state) => state.contact
  );

  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [selectedRoom, setSelectedRoom] = useState<RoomInfo | null>(null);
  const [flightDone, setFlightDone] = useState(false);

  const targetPhotoRef = useRef<HTMLDivElement | null>(null);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openDetailWithFlight = (
    room: RoomInfo,
    sourceEl: HTMLElement | null
  ) => {
    setSelectedRoom(room);

    if (
      !sourceEl ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setFlightDone(true);
      return;
    }

    setFlightDone(false);
    const startRect = sourceEl.getBoundingClientRect();

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const dest = targetPhotoRef.current;
        if (!dest) {
          setFlightDone(true);
          return;
        }
        const destRect = dest.getBoundingClientRect();

        const flyer = document.createElement("img");
        flyer.src = room.image;
        flyer.alt = "";
        flyer.style.position = "fixed";
        flyer.style.left = `${startRect.left}px`;
        flyer.style.top = `${startRect.top}px`;
        flyer.style.width = `${startRect.width}px`;
        flyer.style.height = `${startRect.height}px`;
        flyer.style.objectFit = "cover";
        flyer.style.borderRadius = "14px";
        flyer.style.zIndex = "180";
        flyer.style.pointerEvents = "none";
        flyer.style.boxShadow = "0 24px 60px rgba(40, 20, 20, 0.28)";
        flyer.style.transition =
          "left 900ms cubic-bezier(.65,0,.35,1), top 900ms cubic-bezier(.65,0,.35,1), width 900ms cubic-bezier(.65,0,.35,1), height 900ms cubic-bezier(.65,0,.35,1), border-radius 900ms cubic-bezier(.65,0,.35,1)";
        document.body.appendChild(flyer);

        void flyer.offsetWidth;

        flyer.style.left = `${destRect.left}px`;
        flyer.style.top = `${destRect.top}px`;
        flyer.style.width = `${destRect.width}px`;
        flyer.style.height = `${destRect.height}px`;
        flyer.style.borderRadius = "10px";

        setTimeout(() => {
          setFlightDone(true);
          flyer.style.opacity = "0";
          setTimeout(() => flyer.remove(), 220);
        }, 900);
      });
    });
  };

  useEffect(() => {
    if (!selectedRoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedRoom(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedRoom]);

  const totalGuests = adults + children;

  const buildBookingWhatsAppUrl = (room: RoomInfo) => {
    const lines = [
      `Hello ${SITE_CONFIG.name}, I would like to enquire about: ${room.title}`,
      `Check-in: ${formatDisplayDate(checkIn, "Flexible")}`,
      `Check-out: ${formatDisplayDate(checkOut, "Flexible")}`,
      `Guests: ${adults} Adult(s), ${children} Child(ren)`,
    ];
    return `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  };

  return (
    <section id="rooms" className={`section ${styles.section}`}>
      <div className="container">
        {!isStandalonePage && (
          <Reveal direction="up">
            <div className={styles.headerRow}>
              <div>
                <span className="eyebrow">Accommodation</span>
                <h2 className="heading-lg">Comfortable Rooms</h2>
                <p className={styles.subLead}>
                  Choose from our range of comfortable AC rooms designed for a
                  pleasant stay in Bhubaneswar.
                </p>
              </div>

              <Link href="/rooms" className={styles.seeAllBtn}>
                View Rooms
              </Link>
            </div>
          </Reveal>
        )}

        <div className={styles.grid}>
          {ROOMS.map((room, idx) => {
            const isFav = !!favorites[room.id];
            return (
              <Reveal key={room.id} direction="depth" delay={idx * 100}>
                <TiltCard max={5} className={styles.card}>
                  <div
                    className={styles.cardMedia}
                    data-card-photo="true"
                    role="button"
                    tabIndex={0}
                    data-clickable="true"
                    onClick={(e) => openDetailWithFlight(room, e.currentTarget)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openDetailWithFlight(room, e.currentTarget);
                      }
                    }}
                  >
                    <Image
                      src={room.image}
                      alt={room.title}
                      fill
                      sizes="(max-width: 1000px) 100vw, 560px"
                      className={styles.cardImg}
                    />
                    <div className={styles.cardScrim} />

                    <span className={styles.indexPill} data-depth="2">
                      Room {room.index}
                    </span>

                    <button
                      type="button"
                      className={`${styles.heartBtn} ${
                        isFav ? styles.heartActive : ""
                      }`.trim()}
                      aria-label={`Save ${room.title} to favourites`}
                      aria-pressed={isFav}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(room.id);
                      }}
                    >
                      <Icon
                        icon={isFav ? "mdi:heart" : "lucide:heart"}
                        width={15}
                      />
                    </button>

                    <div className={styles.mediaBottom}>
                      <span className={styles.bestForBadge}>{room.bestFor}</span>
                    </div>
                  </div>

                  <div className={styles.cardBody} data-depth="1">
                    <h3 className={styles.cardTitle}>{room.title}</h3>
                    <p className={styles.cardDesc}>{room.description}</p>

                    <div className={styles.specsGrid}>
                      <div className={styles.specChip}>
                        <Icon icon="lucide:maximize" width={14} />
                        <span>{room.size}</span>
                      </div>
                      <div className={styles.specChip}>
                        <Icon icon="lucide:bed-double" width={14} />
                        <span>{room.beds}</span>
                      </div>
                      <div className={styles.specChip}>
                        <Icon icon="lucide:bath" width={14} />
                        <span>{room.bathrooms} Private Bathroom</span>
                      </div>
                    </div>

                    <div className={styles.amenities}>
                      {room.amenities.map((amenity) => (
                        <span key={amenity.label} className={styles.amenityTag}>
                          <Icon icon={amenity.icon} width={13} />
                          {amenity.label}
                        </span>
                      ))}
                    </div>

                    <div className={styles.cardFooter}>
                      <button
                        type="button"
                        className="btn-gold"
                        onClick={(e) =>
                          openDetailWithFlight(
                            room,
                            e.currentTarget
                              .closest(`.${styles.card}`)
                              ?.querySelector<HTMLElement>("[data-card-photo]") ||
                              null
                          )
                        }
                      >
                        Quick Preview &amp; Book
                        <Icon icon="lucide:arrow-up-right" width={15} />
                      </button>

                      <Link href="/contact" className="btn-outline">
                        Reserve This Room
                      </Link>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Shared-Element Detail Overlay */}
      {selectedRoom && (
        <div
          className={styles.detailOverlay}
          role="dialog"
          aria-modal="true"
          aria-label={selectedRoom.title}
        >
          <div className={styles.detailPeachBand} aria-hidden="true" />

          <div className={styles.detailHeaderBar}>
            <div className="container">
              <div className={styles.detailNavRow}>
                <button
                  type="button"
                  className={styles.detailBrand}
                  onClick={() => setSelectedRoom(null)}
                >
                  {SITE_CONFIG.name}
                </button>
                <button
                  type="button"
                  className={styles.detailCloseBtn}
                  onClick={() => setSelectedRoom(null)}
                  aria-label="Close room detail"
                >
                  <Icon icon="lucide:x" width={18} />
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>

          <div className={`container ${styles.detailBody}`}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <button
                type="button"
                className={styles.crumbLink}
                onClick={() => setSelectedRoom(null)}
              >
                Home
              </button>
              <span>›</span>
              <Link href="/rooms" className={styles.crumbLink}>
                Rooms
              </Link>
              <span>›</span>
              <span className={styles.crumbMuted}>
                {selectedRoom.title}, {SITE_CONFIG.address.city}
              </span>
            </nav>

            <div className={styles.detailColumns}>
              <div>
                <div ref={targetPhotoRef} className={styles.detailMainPhoto}>
                  <Image
                    src={selectedRoom.image}
                    alt={selectedRoom.title}
                    fill
                    sizes="(max-width: 1000px) 100vw, 560px"
                    className={`${styles.detailImg} ${
                      flightDone ? styles.detailImgVisible : ""
                    }`.trim()}
                  />
                </div>
              </div>

              <div>
                <h2 className={styles.detailTitle}>{selectedRoom.title}</h2>

                <div className={styles.hostRow}>
                  <Image
                    src={IMAGES.logo}
                    alt={SITE_CONFIG.name}
                    width={24}
                    height={24}
                    className={styles.hostAvatar}
                  />
                  <span>
                    {SITE_CONFIG.name} · {SITE_CONFIG.address.line1},{" "}
                    {SITE_CONFIG.address.line2}
                  </span>
                </div>

                <h3 className={styles.aboutSubhead}>
                  About {selectedRoom.title}
                </h3>
                <p className={styles.aboutCopy}>{selectedRoom.description}</p>
                <p className={styles.specsNote}>
                  {selectedRoom.size} · {selectedRoom.beds} ·{" "}
                  {selectedRoom.bathrooms} Private Bathroom ·{" "}
                  {selectedRoom.bestFor}
                </p>

                <div className={styles.bookingBox}>
                  <div className={styles.bookingPriceRow}>
                    <strong>Contact us for today&apos;s best rate</strong>
                    <span>Rates vary by date &amp; availability</span>
                  </div>

                  <div className={styles.dateSummaryBox}>
                    <div>
                      <span className={styles.boxLabel}>Check In</span>
                      <strong className={styles.boxValue}>
                        {formatDisplayDate(checkIn, SITE_CONFIG.checkIn)}
                      </strong>
                    </div>
                    <span className={styles.boxSep} />
                    <div>
                      <span className={styles.boxLabel}>Check Out</span>
                      <strong className={styles.boxValue}>
                        {formatDisplayDate(checkOut, SITE_CONFIG.checkOut)}
                      </strong>
                    </div>
                  </div>

                  <div className={styles.guestsSummaryRow}>
                    <div>
                      <span className={styles.boxLabel}>Guests</span>
                      <strong className={styles.boxValue}>
                        {totalGuests} {totalGuests === 1 ? "Guest" : "Guests"} (
                        {adults}A · {children}C)
                      </strong>
                    </div>
                    <div className={styles.stepGroup}>
                      <button
                        type="button"
                        className={styles.stepBtn}
                        aria-label="Decrease adult guest count"
                        onClick={() =>
                          dispatch(
                            setField({
                              field: "adults",
                              value: Math.max(1, adults - 1),
                            })
                          )
                        }
                      >
                        −
                      </button>
                      <button
                        type="button"
                        className={styles.stepBtn}
                        aria-label="Increase adult guest count"
                        onClick={() =>
                          dispatch(
                            setField({
                              field: "adults",
                              value: Math.min(4, adults + 1),
                            })
                          )
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className={styles.bookBtnRow}>
                    <Link
                      href="/contact"
                      onClick={() => setSelectedRoom(null)}
                      className={styles.bookNowPill}
                    >
                      Proceed to Enquiry Form
                    </Link>
                    <a
                      href={buildBookingWhatsAppUrl(selectedRoom)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.waPill}
                    >
                      <Icon icon="lucide:message-circle" width={16} />
                      WhatsApp Desk
                    </a>
                  </div>
                </div>

                <div>
                  <h4 className={styles.amenitiesLabel}>Room Amenities</h4>
                  <div className={styles.amenitiesGrid}>
                    {selectedRoom.amenities.map((item) => (
                      <div key={item.label} className={styles.amenityRow}>
                        <Icon icon={item.icon} width={16} />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
