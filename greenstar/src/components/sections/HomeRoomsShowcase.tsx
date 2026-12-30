'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { bookingEngineLink, PROPERTIES } from '@/data/site';
import { fmtShort } from '@/lib/dates';
import { stayStatus } from '@/lib/hotelmate';
import { getRoomPhotos } from '@/lib/roomPhotos';
import { cx, formatINR } from '@/lib/utils';
import { ChevronLeftIcon, ChevronRightIcon, ArrowRightIcon, CheckIcon, PinIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { useHotelMateAvailability } from '@/hooks/useHotelMateAvailability';
import { useRoomSlides } from '@/hooks/useRoomSlides';
import s from './HomeRoomsShowcase.module.scss';

export function HomeRoomsShowcase() {
  const booking = useBooking();
  const [previewSlug, setPreviewSlug] = useState(PROPERTIES[0].slug);
  const activeSlug = booking.isPropertyScoped ? booking.propertySlug : previewSlug;
  const selectedProperty = PROPERTIES.find((property) => property.slug === activeSlug) ?? PROPERTIES[0];
  const airportSelected = selectedProperty.slug === PROPERTIES[0].slug;
  const { effectiveIn: fromDate, effectiveOut: toDate } = booking;
  const nights = booking.nights;

  const { data, loading, error: liveError, retry } = useHotelMateAvailability({
    fromDate,
    toDate,
    roomCount: booking.roomCount,
    guests: booking.guests,
    propertyId: selectedProperty.hotelmatePropertyId,
  });
  const roomSlides = useRoomSlides(selectedProperty.slug);
  const rooms = useMemo(() => data?.rooms ?? [], [data]);
  const propertyImages = data?.propertyId === selectedProperty.hotelmatePropertyId ? data.propertyImages : undefined;
  const bookUrl = bookingEngineLink(
    booking.ready
      ? {
        fromDate,
        toDate,
        noOfRooms: booking.roomCount,
        noOfPersons: booking.guests,
        noOfAdults: booking.adults,
        noOfChildren: booking.children,
      }
      : undefined,
    selectedProperty.slug,
  );
  const roomsUrl = `/${selectedProperty.slug}/rooms/` + (booking.roomsUrl.includes('?') ? '?' + booking.roomsUrl.split('?')[1] : '');

  return (
    <section id="rooms" className={s.section} aria-labelledby="home-rooms-title">
      <div className={s.container}>
        <Reveal>
          <div className={s.head}>
            <div>
              <p className={s.eyebrow}>
                <span className={cx(s.dot, liveError || (!loading && rooms.length === 0) ? s.dotWarm : s.dotLive)} aria-hidden="true" />
                The Greenstar Collection · {booking.ready ? `${fmtShort(fromDate)} - ${fmtShort(toDate)}` : 'Today - Tomorrow'} ({nights} night{nights === 1 ? '' : 's'})
              </p>
              <h2 id="home-rooms-title" className={s.title}>
                {data?.property || selectedProperty.name}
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
                    onClick={() => {
                      if (booking.isPropertyScoped) booking.setProperty(property.slug);
                      else setPreviewSlug(property.slug);
                    }}
                  >
                    {property.short}
                  </button>
                ))}
              </div>
              <Link href={roomsUrl} className={s.allRooms}>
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
        ) : liveError || rooms.length === 0 ? (
          <Reveal delay={80}>
            <div className={s.premiumCard}>
              <div className={s.premiumThumb} style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={airportSelected ? 'propAirport' : 'propPremium'} width={320} />
              </div>
              <div className={s.premiumInfo}>
                <p className={s.premiumKicker}><PinIcon size={12} /> {selectedProperty.area}</p>
                <h4>{liveError ? 'Live availability is temporarily unavailable' : 'No rooms returned for these dates'}</h4>
                <p>{liveError ? 'Try again or check directly on BookOne.' : 'Try another date range or change your room count.'}</p>
                <button type="button" onClick={retry}>Try again</button>
                <Link href={roomsUrl}>Search rooms <ArrowRightIcon size={14} /></Link>
                <a href={bookUrl} target="_blank" rel="noopener noreferrer">Book {selectedProperty.name}</a>
              </div>
            </div>
          </Reveal>
        ) : (
          <div className={s.roomGrid}>
            {rooms.map((room, index) => {
              const photos = getRoomPhotos(room, selectedProperty.slug, propertyImages);
              const { index: photoIndex, select, bind } = roomSlides(room.id, photos.length);
              const photo = photos[photoIndex];
              const status = stayStatus(room, booking.roomCount);
              const indicativePrice = status === 'unavailable' ? null : (room.price ?? room.roomOnlyPrice ?? room.pricePerNight);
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
              const detailsUrl = `/${selectedProperty.slug}/room/?${detailQuery.toString()}`;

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
                        {indicativePrice !== null ? <><strong>{formatINR(indicativePrice)}</strong><small> / night</small></> : 'View live rates'}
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
                        {room.summary || room.description || room.roomDetails || `${room.name} at ${selectedProperty.name}.`}
                      </p>
                      <div className={s.cardFacts}>
                        <span>Sleeps {room.minimumOccupancy}{room.maximumOccupancy && room.maximumOccupancy !== room.minimumOccupancy ? `–${room.maximumOccupancy}` : ''}</span>
                        {room.roomSize !== null && <span>{room.roomSize}</span>}
                        <span className={status !== 'available' ? s.closedStatus : s.openStatus}>{status === 'unavailable' ? 'Unavailable for these dates' : status === 'available' ? `${room.available} available` : 'Confirm availability'}</span>
                      </div>
                      {room.amenities.length > 0 && (
                        <ul className={s.cardAmenities}>
                          {room.amenities.slice(0, 3).map((amenity) => <li key={amenity}><CheckIcon size={12} /> {amenity}</li>)}
                        </ul>
                      )}
                      <div className={s.cardActions}>
                        <Link href={detailsUrl} className={s.cardDetails}>View details <ArrowRightIcon size={14} /></Link>
                        <a href={bookUrl} target="_blank" rel="noopener noreferrer" className={s.cardBook}>{status === 'unavailable' ? 'Check dates' : 'Book now'}</a>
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
