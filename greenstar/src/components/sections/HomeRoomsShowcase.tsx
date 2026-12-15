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
import { ArrowRightIcon, CheckIcon, PinIcon, PhoneIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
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
  const reducedMotion = useReducedMotion();

  const [rooms, setRooms] = useState<HotelMateRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [liveError, setLiveError] = useState(false);
  const [photoIndices, setPhotoIndices] = useState<Record<number, number>>({});

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLiveError(false);
    fetchHotelMateAvailability({ fromDate, toDate, noOfRooms: booking.roomCount, noOfPersons: booking.guests }, controller.signal, selectedProperty.hotelmatePropertyId)
      .then((res) => {
        setRooms(res.rooms);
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

  useEffect(() => {
    if (reducedMotion || !list.length) return;
    const timer = window.setInterval(() => {
      setPhotoIndices((current) => {
        const next = { ...current };
        let changed = false;
        for (const room of list) {
          const photoCount = getRoomPhotos(room, selectedProperty.slug).length;
          if (photoCount < 2) continue;
          next[room.id] = ((current[room.id] ?? 0) + 1) % photoCount;
          changed = true;
        }
        return changed ? next : current;
      });
    }, 2000);
    return () => window.clearInterval(timer);
  }, [list, reducedMotion, selectedProperty.slug]);

  const bookUrl = bookingEngineLink({
    fromDate,
    toDate,
    noOfRooms: booking.roomCount,
    noOfPersons: booking.guests,
    noOfAdults: booking.adults,
    noOfChildren: booking.children,
  }, selectedProperty.slug);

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
                    aria-label={property.name}
                    title={property.name}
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
          <div className={s.roomGrid} role="status" aria-label="Loading rooms">
            {[0, 1, 2].map((item) => (
              <article key={item} className={s.skeletonCard}>
                <div className={s.skeletonImage} />
                <div className={s.skeletonBody}><span /><span /><span /></div>
              </article>
            ))}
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
          <div className={s.roomGrid}>
            {list.map((room, index) => {
              const photos = getRoomPhotos(room, selectedProperty.slug);
              const photoIndex = (photoIndices[room.id] ?? 0) % photos.length;
              const photo = photos[photoIndex];
              const soldOut = (room.available !== null && room.available < booking.roomCount) || room.availabilityStatus === 'Closed';
              const detailQuery = new URLSearchParams({
                id: String(room.id),
                property: selectedProperty.slug,
                fromDate,
                toDate,
                noOfRooms: String(booking.roomCount),
                noOfPersons: String(booking.guests),
              });
              const detailsUrl = usingFallback ? `/rooms/?property=${selectedProperty.slug}` : `/room/?${detailQuery.toString()}`;

              return (
                <Reveal key={room.id} delay={index * 70} className={s.roomCardWrap}>
                  <article className={s.roomCard}>
                    <div className={s.cardMedia}>
                      <img
                        key={`${room.id}-${photo.url}`}
                        src={photo.url}
                        alt={photo.description || `${room.name} at ${selectedProperty.name}`}
                        className={s.cardPhoto}
                        loading={index === 0 ? 'eager' : 'lazy'}
                        onError={(event) => {
                          const image = event.currentTarget;
                          if (image.dataset.fallbackApplied) return;
                          image.dataset.fallbackApplied = '1';
                          image.src = photo.fallback;
                        }}
                      />
                      <div className={s.cardShade} aria-hidden="true" />
                      <span className={s.cardPrice}>
                        {room.price !== null ? <><strong>{formatINR(room.price)}</strong><small> / night</small></> : 'View live rates'}
                      </span>
                      <span className={s.cardBadge}>{room.badge || `${selectedProperty.short} · ${String(index + 1).padStart(2, '0')}`}</span>
                      <div className={s.cardImageTitle}>
                        <small>PHOTO {String(photoIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</small>
                        <h3>{room.name}</h3>
                      </div>
                    </div>

                    <div className={s.cardBody}>
                      <p className={s.cardSummary}>
                        {room.summary || room.description || `A comfortable ${room.name.toLowerCase()} at ${selectedProperty.name}.`}
                      </p>
                      <div className={s.cardFacts}>
                        <span>Sleeps {room.minimumOccupancy}{room.maximumOccupancy && room.maximumOccupancy !== room.minimumOccupancy ? `–${room.maximumOccupancy}` : ''}</span>
                        {room.roomSize !== null && <span>{room.roomSize}</span>}
                        <span className={soldOut ? s.closedStatus : s.openStatus}>{soldOut ? 'Unavailable for these dates' : room.available !== null ? `${room.available} available` : 'Availability on request'}</span>
                      </div>
                      {room.amenities.length > 0 && (
                        <ul className={s.cardAmenities}>
                          {room.amenities.slice(0, 3).map((amenity) => <li key={amenity}><CheckIcon size={12} /> {amenity}</li>)}
                        </ul>
                      )}
                      <div className={s.cardActions}>
                        <Link href={detailsUrl} className={s.cardDetails}>View details <ArrowRightIcon size={14} /></Link>
                        <a href={bookUrl} target="_blank" rel="noopener noreferrer" className={s.cardBook}>{soldOut ? 'Check dates' : 'Book now'}</a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
