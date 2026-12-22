'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { PROPERTIES } from '@/data/site';
import { fmtShort } from '@/lib/dates';
import { stayStatus, fetchHotelMateAvailability, type HotelMateRoom } from '@/lib/hotelmate';
import { getRoomPhotos } from '@/lib/roomPhotos';
import { cx, formatINR } from '@/lib/utils';
import { ChevronLeftIcon, ChevronRightIcon, ArrowRightIcon, CheckIcon, PinIcon, PhoneIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { useRoomSlides } from '@/hooks/useRoomSlides';
import s from './HomeRoomsShowcase.module.scss';

interface ShowcaseFallback {
  id: number;
  name: string;
  tag: string;
  summary: string;
  guests: number;
  amenities: string[];
}

const FALLBACK_SHOWCASE: ShowcaseFallback[] = [
  {
    id: 101,
    name: 'Classic Room',
    tag: 'Airport Road · Essential Comfort',
    summary: 'Calm, air-conditioned rooms thoughtfully prepared for effortless overnight arrivals just minutes from the terminal.',
    guests: 3,
    amenities: ['Air Conditioning', 'Free Fast Wi-Fi', 'In-house Restaurant', 'Power Backup'],
  },
  {
    id: 102,
    name: 'Saver Room',
    tag: 'Airport Road · Smart Value',
    summary: 'Warm, quiet interiors with reliable everyday comforts for solo travellers, couples, and short business stopovers.',
    guests: 2,
    amenities: ['Air Conditioning', 'Free Wi-Fi', 'Satellite TV', 'Free Parking'],
  },
  {
    id: 103,
    name: 'Suite Room',
    tag: 'Airport Road · Signature Space',
    summary: 'Generous living space with dedicated seating lounge, ideal for families and extended Bhubaneswar stays.',
    guests: 3,
    amenities: ['Seating Lounge', 'Air Conditioning', 'Free Wi-Fi', 'Room Service'],
  },
  {
    id: 104,
    name: 'Deluxe Room',
    tag: 'Airport Road · Refined Stay',
    summary: 'Balanced comfort and modern conveniences with 24-hour power backup and in-house dining access.',
    guests: 2,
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
  const { effectiveIn: fromDate, effectiveOut: toDate } = booking;
  const nights = booking.nights;

  const [rooms, setRooms] = useState<HotelMateRoom[]>([]);
  const [loading, setLoading] = useState(true);
  const [liveError, setLiveError] = useState(false);
  const roomSlides = useRoomSlides(selectedProperty.slug);

  useEffect(() => {
    if (!fromDate || !toDate) return;
    const controller = new AbortController();
    setLoading(true);
    setLiveError(false);
    fetchHotelMateAvailability({ fromDate, toDate, noOfRooms: booking.roomCount, noOfPersons: booking.guests }, controller.signal, selectedProperty.hotelmatePropertyId)
      .then((res) => {
        if (!controller.signal.aborted) setRooms(res.rooms);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        if (!controller.signal.aborted) setLiveError(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [fromDate, toDate, booking.roomCount, booking.guests, selectedProperty.hotelmatePropertyId]);

  const fallbackRooms = useMemo(() => toFallbackRooms(), []);
  const usingFallback = airportSelected && !loading && liveError;
  const list = usingFallback ? fallbackRooms : rooms;


  const bookUrl = booking.bookUrl;

  return (
    <section id="rooms" className={s.section} aria-labelledby="home-rooms-title">
      <div className={s.container}>
        <Reveal>
          <div className={s.head}>
            <div>
              <p className={s.eyebrow}>
                <span className={cx(s.dot, usingFallback ? s.dotWarm : s.dotLive)} aria-hidden="true" />
                The Greenstar Collection · {booking.ready ? `${fmtShort(fromDate)} - ${fmtShort(toDate)}` : 'Today - Tomorrow'} ({nights} night{nights === 1 ? '' : 's'})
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
              <Link href={booking.roomsUrl} className={s.allRooms}>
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
        ) : !usingFallback && (liveError || rooms.length === 0) ? (
          <Reveal delay={80}>
            <div className={s.premiumCard}>
              <div className={s.premiumThumb} style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={airportSelected ? 'propAirport' : 'propPremium'} width={320} />
              </div>
              <div className={s.premiumInfo}>
                <p className={s.premiumKicker}><PinIcon size={12} /> {selectedProperty.area}</p>
                <h4>{liveError ? 'Live availability is temporarily unavailable' : 'No rooms returned for these dates'}</h4>
                <p>{liveError ? 'Try again or check directly on BookOne.' : 'Try another date range or change your room count.'}</p>
                <Link href={booking.roomsUrl}>Search rooms <ArrowRightIcon size={14} /></Link>
                <a href={bookUrl} target="_blank" rel="noopener noreferrer">Book {selectedProperty.name}</a>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className={s.roomGrid}>
            {usingFallback && <p role="status" style={{ gridColumn: '1 / -1' }}>Live availability is temporarily unavailable. These are example room categories. Confirm dates and rates on BookOne.</p>}
            {list.map((room, index) => {
              const photos = getRoomPhotos(room, selectedProperty.slug);
              const { index: photoIndex, select, bind } = roomSlides(room.id, photos.length);
              const photo = photos[photoIndex];
              const status = stayStatus(room, booking.roomCount);
              const detailQuery = new URLSearchParams({
                id: String(room.id),
                property: selectedProperty.slug,
                fromDate,
                toDate,
                noOfRooms: String(booking.roomCount),
                noOfPersons: String(booking.guests),
                noOfAdults: String(booking.adults),
                noOfChildren: String(booking.children),
              });
              const detailsUrl = usingFallback ? booking.roomsUrl : `/room/?${detailQuery.toString()}`;

              return (
                <Reveal key={room.id} delay={index * 70} className={s.roomCardWrap}>
                  <article className={s.roomCard}>
                    <div className={s.cardMedia} {...bind}>
                      <img
                        key={room.id}
                        src={photo.url}
                        alt={photo.description || `${room.name} at ${selectedProperty.name}`}
                        className={s.cardPhoto}
                        loading="lazy" decoding="async"
                        onError={(event) => {
                          const image = event.currentTarget;
                          if (image.getAttribute('src') === photo.fallback) return;
                          image.alt = selectedProperty.name + ' exterior';
                          image.src = photo.fallback;
                        }}
                      />
                      <div className={s.cardShade} aria-hidden="true" />
                      <span className={s.cardPrice}>
                        {room.price !== null ? <><strong>{formatINR(room.price)}</strong><small> / night</small></> : 'View live rates'}
                      </span>
                      <span className={s.cardBadge}>{room.badge || `${selectedProperty.short} · ${String(index + 1).padStart(2, '0')}`}</span>
                      {photos.length > 1 && (
                        <div className={s.slideArrows}>
                          <button type="button" aria-label={`Previous photo of ${room.name}`} onClick={() => select(photoIndex - 1)}><ChevronLeftIcon size={18} /></button>
                          <button type="button" aria-label={`Next photo of ${room.name}`} onClick={() => select(photoIndex + 1)}><ChevronRightIcon size={18} /></button>
                        </div>
                      )}
                      <div className={s.cardImageTitle}>
                        <small>{photo.propertyView ? 'HOTEL EXTERIOR' : 'PHOTO'} {String(photoIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}</small>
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
                        <span className={status !== 'available' ? s.closedStatus : s.openStatus}>{status === 'unavailable' ? 'Unavailable for these dates' : status === 'available' ? `${room.available} available` : 'Availability on request'}</span>
                      </div>
                      {room.amenities.length > 0 && (
                        <ul className={s.cardAmenities}>
                          {room.amenities.slice(0, 3).map((amenity) => <li key={amenity}><CheckIcon size={12} /> {amenity}</li>)}
                        </ul>
                      )}
                      <div className={s.cardActions}>
                        <Link href={detailsUrl} className={s.cardDetails}>View details <ArrowRightIcon size={14} /></Link>
                        <a href={bookUrl} target="_blank" rel="noopener noreferrer" className={s.cardBook}>{status === 'unavailable' ? 'Check dates' : ' Booknow'}</a>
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
