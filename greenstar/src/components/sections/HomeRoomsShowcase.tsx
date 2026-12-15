'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import { bg, img, type AssetKey } from '@/data/assets';
import { PROPERTIES, bookingEngineLink } from '@/data/site';
import { addDaysKey, fmtShort, nightsBetween, todayKey } from '@/lib/dates';
import { fetchHotelMateAvailability, type HotelMateRoom } from '@/lib/hotelmate';
import { getRoomPhotos } from '@/lib/roomPhotos';
import { cx, formatINR } from '@/lib/utils';
import { ArrowRightIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon, PinIcon, PhoneIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { Tilt3D } from '@/components/ui/Tilt3D';
import s from './HomeRoomsShowcase.module.scss';

interface ShowcaseFallback {
  id: number;
  name: string;
  tag: string;
  summary: string;
  guests: number;
  image: AssetKey;
  amenities: string[];
}

const FALLBACK_SHOWCASE: ShowcaseFallback[] = [
  {
    id: 101,
    name: 'Classic Room',
    tag: 'Airport Road · Essential Comfort',
    summary: 'Calm, air-conditioned rooms thoughtfully prepared for effortless overnight arrivals just minutes from the terminal.',
    guests: 3,
    image: 'hotel1',
    amenities: ['Air Conditioning', 'Free Fast Wi-Fi', 'In-house Restaurant', 'Power Backup'],
  },
  {
    id: 102,
    name: 'Saver Room',
    tag: 'Airport Road · Smart Value',
    summary: 'Warm, quiet interiors with reliable everyday comforts for solo travellers, couples, and short business stopovers.',
    guests: 2,
    image: 'hotel2',
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Satellite TV', 'Free Parking'],
  },
  {
    id: 103,
    name: 'Suite Room',
    tag: 'Airport Road · Signature Space',
    summary: 'Generous living space with dedicated seating lounge, ideal for families and extended Bhubaneswar stays.',
    guests: 3,
    image: 'hotel3',
    amenities: ['Seating Lounge', 'Air Conditioning', 'Free Wi-Fi', 'Room Service'],
  },
  {
    id: 104,
    name: 'Deluxe Room',
    tag: 'Airport Road · Refined Stay',
    summary: 'Balanced comfort and modern conveniences with 24-hour power backup and in-house dining access.',
    guests: 2,
    image: 'hotel4',
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Coffee Machine', 'CCTV Security'],
  },
];

function toFallbackRooms(): HotelMateRoom[] {
  return FALLBACK_SHOWCASE.map((item) => ({
    id: item.id,
    name: item.name,
    description: item.summary,
    price: null,
    available: null,
    availabilityStatus: null,
    minimumOccupancy: 1,
    maximumOccupancy: item.guests,
    children: 0,
    roomSize: null,
    smoking: false,
    inventory: null,
    imageUrl: img(item.image, 1400),
    imageDescription: item.name,
    images: [{ url: img(item.image, 1400), description: item.name }],
    amenities: item.amenities,
    ratePlans: [],
    hourly: false,
    alias: item.name,
    businessProductName: item.tag,
    badge: '',
    summary: item.summary,
    highlights: [],
    featured: item.id === 101,
    dayTrip: false,
    shared: false,
    extraChargePerPerson: null,
    minimumLengthOfStay: null,
    maximumLengthOfStay: null,
  }));
}

export function HomeRoomsShowcase() {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const airportSelected = selectedProperty.slug === PROPERTIES[0].slug;
  const fromDate = booking.checkIn ?? todayKey();
  const toDate = booking.checkOut ?? addDaysKey(fromDate, 1);
  const nights = Math.max(1, nightsBetween(fromDate, toDate));

  const [rooms, setRooms] = useState<HotelMateRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [liveError, setLiveError] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLiveError(false);
    fetchHotelMateAvailability({ fromDate, toDate, noOfRooms: booking.roomCount, noOfPersons: booking.guests }, controller.signal, selectedProperty.hotelmatePropertyId)
      .then((res) => {
        setRooms(res.rooms);
        setActiveIdx(0);
        setPhotoIdx(0);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setLiveError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [fromDate, toDate, booking.roomCount, booking.guests, selectedProperty.hotelmatePropertyId]);

  const fallbackRooms = useMemo(() => toFallbackRooms(), []);
  const usingFallback = airportSelected && !loading && (liveError || rooms.length === 0);
  const list = usingFallback ? fallbackRooms : rooms;
  const safeIdx = Math.min(activeIdx, Math.max(0, list.length - 1));
  const activeRoom = list[safeIdx] ?? fallbackRooms[0];

  const photos = useMemo(() => getRoomPhotos(activeRoom, selectedProperty.slug), [activeRoom, selectedProperty.slug]);
  const safePhotoIdx = photoIdx % photos.length;
  const currentPhoto = photos[safePhotoIdx] ?? photos[0];
  const soldOut = (activeRoom.available !== null && activeRoom.available < booking.roomCount) || activeRoom.availabilityStatus === 'Closed';

  const bookUrl = bookingEngineLink({
    fromDate,
    toDate,
    noOfRooms: booking.roomCount,
    noOfPersons: booking.guests,
  }, selectedProperty.slug);

  const detailQuery = new URLSearchParams({
    id: String(activeRoom.id),
    property: selectedProperty.slug,
    fromDate,
    toDate,
    noOfRooms: String(booking.roomCount),
    noOfPersons: String(booking.guests),
  });
  const detailHref = usingFallback ? `/rooms/?property=${selectedProperty.slug}` : `/room/?${detailQuery.toString()}`;

  const selectRoom = (idx: number) => {
    setActiveIdx(idx);
    setPhotoIdx(0);
  };

  return (
    <section id="rooms" className={s.section} aria-labelledby="home-rooms-title">
      <div className={s.container}>
        <Reveal>
          <div className={s.head}>
            <div>
              <p className={s.eyebrow}>
                <span className={cx(s.dot, usingFallback ? s.dotWarm : s.dotLive)} aria-hidden="true" />
                The Greenstar Collection · {fmtShort(fromDate)} – {fmtShort(toDate)} ({nights} night{nights === 1 ? '' : 's'})
              </p>
              <h2 id="home-rooms-title" className={s.title}>
                {airportSelected ? 'Sanctuaries for restful arrivals' : selectedProperty.name}
              </h2>
            </div>

            <div className={s.headActions}>
              <div className={s.propertySwitch} role="group" aria-label="Choose a hotel to view rooms">
                {PROPERTIES.map((property) => (
                  <button
                    key={property.slug}
                    type="button"
                    className={cx(s.propertyOption, selectedProperty.slug === property.slug && s.propertyOptionActive)}
                    aria-pressed={selectedProperty.slug === property.slug}
                    onClick={() => booking.setProperty(property.slug)}
                  >
                    {property.short}
                  </button>
                ))}
              </div>
              <Link href={airportSelected ? '/rooms/' : `/rooms/?property=${selectedProperty.slug}`} className={s.allRooms}>
                All rooms &amp; live rates <ArrowRightIcon size={15} />
              </Link>
            </div>
          </div>
        </Reveal>

        {loading ? (
          <div className={s.skeletonStage} role="status" aria-label="Loading signature rooms">
            <div className={s.skeletonSpotlight} />
            <div className={s.skeletonList}>
              <span />
              <span />
              <span />
            </div>
          </div>
        ) : !airportSelected && (liveError || rooms.length === 0) ? (
          <Reveal delay={80}>
            <div className={s.premiumCard}>
              <div className={s.premiumThumb} style={{ backgroundImage: bg('propPremium', 800) }} />
              <div className={s.premiumInfo}>
                <p className={s.premiumKicker}><PinIcon size={12} /> {selectedProperty.area}</p>
                <h4>Live Premium room data could not be loaded</h4>
                <p>Open the Premium rooms page to retry HotelMate availability or continue to its booking engine.</p>
                <Link href={`/rooms/?property=${selectedProperty.slug}`}>View Premium live rooms <ArrowRightIcon size={14} /></Link>
                <a href={bookUrl} target="_blank" rel="noopener noreferrer">Book {selectedProperty.name}</a>
              </div>
            </div>
          </Reveal>
        ) : (
          <Reveal delay={80}>
            <div className={s.stage}>
              {/* Left: Editorial Featured Room Spotlight */}
              <Tilt3D maxTilt={2} className={s.tiltSlot}>
              <article className={s.spotlight}>
                <div className={s.media}>
                  <img
                    key={`${activeRoom.id}-${currentPhoto.url}`}
                    src={currentPhoto.url}
                    alt={currentPhoto.description || activeRoom.name}
                    className={cx(s.photo, s.photoActive)}
                    onError={(event) => {
                      const imgEl = event.currentTarget;
                      if (imgEl.dataset.fallbackApplied) return;
                      imgEl.dataset.fallbackApplied = '1';
                      imgEl.src = currentPhoto.fallback;
                    }}
                  />
                  <div className={s.mediaShade} aria-hidden="true" />

                  <div className={s.mediaTop}>
                    <span className={s.pricePill}>
                      {activeRoom.price !== null ? (
                        <>
                          From <strong>{formatINR(activeRoom.price)}</strong> / night
                        </>
                      ) : (
                        'Direct BookOne rates'
                      )}
                    </span>
                    <span className={cx(s.availPill, soldOut ? s.availClosed : s.availOpen)}>
                      <i aria-hidden="true" />
                      {soldOut ? 'Sold out for dates' : activeRoom.available !== null ? `${activeRoom.available} available` : 'Available'}
                    </span>
                  </div>

                  {photos.length > 1 && (
                    <div className={s.photoNav}>
                      <button
                        type="button"
                        aria-label="Previous room photo"
                        onClick={() => setPhotoIdx((p) => (p - 1 + photos.length) % photos.length)}
                      >
                        <ChevronLeftIcon size={16} />
                      </button>
                      <span>{safePhotoIdx + 1} / {photos.length}</span>
                      <button
                        type="button"
                        aria-label="Next room photo"
                        onClick={() => setPhotoIdx((p) => (p + 1) % photos.length)}
                      >
                        <ChevronRightIcon size={16} />
                      </button>
                    </div>
                  )}

                  <div className={s.mediaCaption}>
                    <span className={s.counterBadge}>
                      {String(safeIdx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
                    </span>
                    <p>{activeRoom.businessProductName || `${selectedProperty.name} rooms`}</p>
                    <h3>{activeRoom.name}</h3>
                  </div>
                </div>

                {photos.length > 1 && (
                  <div className={s.thumbStrip} aria-label={`${activeRoom.name} photo gallery`}>
                    {photos.map((photo, idx) => (
                      <button
                        key={`${activeRoom.id}-thumb-${photo.url}-${idx}`}
                        type="button"
                        className={cx(s.thumbBtn, idx === safePhotoIdx && s.thumbBtnActive)}
                        aria-label={`View photo ${idx + 1} of ${activeRoom.name}`}
                        aria-pressed={idx === safePhotoIdx}
                        onClick={() => setPhotoIdx(idx)}
                      >
                        <img
                          src={photo.url}
                          alt=""
                          loading="lazy"
                          onError={(event) => {
                            const imgEl = event.currentTarget;
                            if (imgEl.dataset.fallbackApplied) return;
                            imgEl.dataset.fallbackApplied = '1';
                            imgEl.src = photo.fallback;
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}

                <div className={s.spotlightBody}>
                  <p className={s.summary}>
                    {activeRoom.summary || activeRoom.description || `Comfortable stay in the ${activeRoom.name} at ${selectedProperty.name}.`}
                  </p>

                  <div className={s.specs}>
                    <span>
                      Sleeps {activeRoom.minimumOccupancy}
                      {activeRoom.maximumOccupancy && activeRoom.maximumOccupancy !== activeRoom.minimumOccupancy
                        ? `–${activeRoom.maximumOccupancy}`
                        : ''} guests
                    </span>
                    {activeRoom.roomSize !== null && <span>{activeRoom.roomSize}</span>}
                    {activeRoom.minimumLengthOfStay !== null && (
                      <span>Min. {activeRoom.minimumLengthOfStay} night{activeRoom.minimumLengthOfStay === 1 ? '' : 's'}</span>
                    )}
                    {activeRoom.hourly && <span>Flexible hourly stay</span>}
                  </div>

                  {activeRoom.amenities.length > 0 && (
                    <ul className={s.amenities}>
                      {activeRoom.amenities.slice(0, 4).map((amenity) => (
                        <li key={amenity}>
                          <CheckIcon size={13} /> {amenity}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className={s.ctaRow}>
                    <Link href={detailHref} className={s.ghostBtn}>
                      {usingFallback ? 'Browse room catalog' : 'Inspect suite & plans'} <ArrowRightIcon size={14} />
                    </Link>
                    <a href={bookUrl} target="_blank" rel="noopener noreferrer" className={s.primaryBtn} aria-label={`Reserve at ${selectedProperty.name}`}>
                      {soldOut ? 'Check other dates' : 'Reserve direct'}
                    </a>
                  </div>
                </div>
              </article>
              </Tilt3D>

              {/* Right: Tactile Editorial Room Selector */}
              <div className={s.rail} role="listbox" aria-label="Select a room category to preview">
                <div className={s.railHeader}>
                  <span>Select category</span>
                  <small>{list.length} option{list.length === 1 ? '' : 's'}</small>
                </div>

                <div className={s.railList}>
                  {list.map((room, idx) => {
                    const selected = idx === safeIdx;
                    const thumbPhoto = getRoomPhotos(room, selectedProperty.slug)[0];
                    return (
                      <button
                        key={room.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className={cx(s.railItem, selected && s.railItemActive)}
                        onClick={() => selectRoom(idx)}
                      >
                        <span className={s.railThumb}>
                          <img
                            src={thumbPhoto.url}
                            alt=""
                            loading="lazy"
                            onError={(event) => {
                              const imgEl = event.currentTarget;
                              if (imgEl.dataset.fallbackApplied) return;
                              imgEl.dataset.fallbackApplied = '1';
                              imgEl.src = thumbPhoto.fallback;
                            }}
                          />
                        </span>
                        <span className={s.railMeta}>
                          <small className={s.railNo}>{String(idx + 1).padStart(2, '0')}</small>
                          <strong>{room.name}</strong>
                          <span className={s.railSub}>
                            Sleeps {room.minimumOccupancy}
                            {room.maximumOccupancy && room.maximumOccupancy !== room.minimumOccupancy
                              ? `–${room.maximumOccupancy}`
                              : ''}
                            {room.hourly ? ' · Hourly' : ''}
                          </span>
                        </span>
                        <span className={s.railPrice}>
                          {room.price !== null ? (
                            <>
                              <strong>{formatINR(room.price)}</strong>
                              <small>/night</small>
                            </>
                          ) : (
                            <small>View</small>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Premium SUM Hospital Callout */}
                {airportSelected && <Tilt3D maxTilt={3}>
                <div className={s.premiumCard}>
                  <div className={s.premiumThumb} style={{ backgroundImage: bg('propPremium', 800) }} />
                  <div className={s.premiumInfo}>
                    <p className={s.premiumKicker}><PinIcon size={12} /> Shampur · Near SUM Hospital</p>
                    <h4>{PROPERTIES[1].name}</h4>
                    <p>{PROPERTIES[1].about} Check-in {PROPERTIES[1].checkIn}; check-out {PROPERTIES[1].checkOut}.</p>
                    <a href={PROPERTIES[1].phoneHref}>
                      <PhoneIcon size={14} /> Call {PROPERTIES[1].phone}
                    </a>
                    <Link href={`/rooms/?property=${PROPERTIES[1].slug}`}>
                      View this hotel and switch properties <ArrowRightIcon size={14} />
                    </Link>
                    <button type="button" onClick={() => booking.setProperty(PROPERTIES[1].slug)}>
                      Show Premium rooms on this page <ArrowRightIcon size={14} />
                    </button>
                  </div>
                </div>
                </Tilt3D>}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
