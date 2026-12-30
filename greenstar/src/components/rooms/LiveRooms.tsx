'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { MAX_ADULTS, MAX_CHILDREN, MAX_ROOMS, useBooking } from '@/context/BookingContext';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { img, thumbnail } from '@/data/assets';
import { PROPERTIES } from '@/data/site';
import { addDaysKey, fmtShort, todayKey } from '@/lib/dates';
import { stayStatus } from '@/lib/hotelmate';
import { getRoomPhotos } from '@/lib/roomPhotos';
import { cx, formatINR } from '@/lib/utils';
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PeopleIcon,
  PhoneIcon,
  PinIcon,
} from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { useHotelMateAvailability } from '@/hooks/useHotelMateAvailability';
import { useRoomSlides } from '@/hooks/useRoomSlides';
import s from './LiveRooms.module.scss';

type RoomFilter = 'all' | 'overnight' | 'hourly';

export function LiveRooms({ compact = false }: { compact?: boolean }) {
  const booking = useBooking();
  const { setProperty } = booking;
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const { effectiveIn: fromDate, effectiveOut: toDate } = booking;
  const nights = booking.nights;
  const { data: result, loading, error: fetchError, retry: retryAvailability } = useHotelMateAvailability({
    fromDate,
    toDate,
    roomCount: booking.roomCount,
    guests: booking.guests,
    propertyId: selectedProperty.hotelmatePropertyId,
  });
  const roomSlides = useRoomSlides(selectedProperty.slug);
  const [planMap, setPlanMap] = useState<Record<number, number>>({});
  const [filter, setFilter] = useState<RoomFilter>('all');
  const [guestsDraft, setGuestsDraft] = useState(String(booking.guests));
  const [roomsDraft, setRoomsDraft] = useState(String(booking.roomCount));

  useEffect(() => { setGuestsDraft(String(booking.guests)); }, [booking.guests]);
  useEffect(() => { setRoomsDraft(String(booking.roomCount)); }, [booking.roomCount]);

  const allRooms = useMemo(() => result?.rooms ?? [], [result]);
  const propertyImages = result?.propertyId === selectedProperty.hotelmatePropertyId ? result.propertyImages : undefined;
  const availabilityFailed = !loading && (fetchError || allRooms.length === 0);

  useEffect(() => {
    setFilter('all');
  }, [selectedProperty.slug]);

  useEffect(() => {
    setPlanMap({});
  }, [selectedProperty.slug, fromDate, toDate, booking.roomCount, booking.guests]);

  const visibleRooms = useMemo(() => {
    if (filter === 'hourly') return allRooms.filter((r) => r.hourly || r.dayTrip);
    if (filter === 'overnight') return allRooms.filter((r) => !r.hourly);
    return allRooms;
  }, [allRooms, filter]);


  const hasHourly = useMemo(() => allRooms.some((r) => r.hourly || r.dayTrip), [allRooms]);
  const bookUrl = booking.bookUrl;
  const airportProperty = PROPERTIES[0];
  const premiumProperty = PROPERTIES[1];

  useEffect(() => {
    const requestedProperty = new URLSearchParams(window.location.search).get('property');
    if (requestedProperty) setProperty(requestedProperty);
  }, [setProperty]);

  const selectProperty = (slug: string) => {
    setProperty(slug);
    const url = new URL(window.location.href);
    if (slug === PROPERTIES[0].slug) url.searchParams.delete('property');
    else url.searchParams.set('property', slug);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  };

  const liveProfilePhoto = propertyImages?.[0]?.url;
  const localProfileFallback = img(isPremium ? 'propPremium' : 'propAirport', 1200);

  return (
    <section id="rooms" className={cx(s.section, compact && s.compact)} aria-labelledby="live-rooms-title">
      <div className={s.container}>
        <Reveal>
          <div className={s.header}>
            <div>
              <p className={s.eyebrow}>
                <span className={cx(s.statusDot, availabilityFailed ? s.dotWarm : s.dotLive)} aria-hidden="true" />
                Live HotelMate Inventory · {selectedProperty.area}
              </p>
              <h2 id="live-rooms-title">
                {result?.property || selectedProperty.name}
              </h2>
              <p className={s.lead}>
                Live room categories, facilities, availability, and current HotelMate rate plans for {selectedProperty.name}.
              </p>
            </div>
            <div className={s.headerRight}>
              <span className={s.staySummary}>
                {booking.ready ? `${fmtShort(fromDate)} - ${fmtShort(toDate)}` : 'Today - Tomorrow'} · {nights} night{nights === 1 ? '' : 's'}
              </span>
              <a className={s.engine} href={bookUrl} target="_blank" rel="noopener noreferrer" aria-label={`Book ${selectedProperty.name} on BookOne`}>
                Book on BookOne
              </a>
            </div>
          </div>
        </Reveal>

        <div className={s.propertySwitch} role="group" aria-label="Choose a Greenstar hotel">
          {PROPERTIES.map((property) => (
            <button key={property.slug} type="button" className={cx(s.propertyTab, property.slug === selectedProperty.slug && s.propertyTabActive)} aria-label={property.name} title={property.name} aria-pressed={property.slug === selectedProperty.slug} onClick={() => selectProperty(property.slug)}>
              <span>{property.short}</span><small>{property.area}</small>
            </button>
          ))}
        </div>

        <article className={s.propertyProfile} aria-label={`${selectedProperty.name} information`}>
            <div className={s.profileImage} style={{ isolation: 'isolate' }}>
                {liveProfilePhoto ? (
                  <img
                    src={liveProfilePhoto}
                    alt={propertyImages?.[0]?.description || selectedProperty.name}
                    loading="eager"
                    decoding="async"
                    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
                    onError={(event) => {
                      const imgEl = event.currentTarget;
                      if (imgEl.dataset.fallbackApplied) return;
                      imgEl.dataset.fallbackApplied = '1';
                      imgEl.src = localProfileFallback;
                    }}
                  />
                ) : (
                  <CoverPhoto asset={isPremium ? 'propPremium' : 'propAirport'} />
                )}
              </div>
            <div className={s.profileContent}>
              <p className={s.eyebrow}>{selectedProperty.area} · Bhubaneswar</p>
              <h3>About this hotel</h3>
              <p>{selectedProperty.about}</p>
              <dl className={s.profileFacts}>
                <div><dt>Check-in</dt><dd>{selectedProperty.checkIn}</dd></div>
                <div><dt>Check-out</dt><dd>{selectedProperty.checkOut}</dd></div>
                <div><dt>Address</dt><dd>{selectedProperty.line1}, {selectedProperty.line2}, Odisha {selectedProperty.pin}</dd></div>
                <div><dt>{isPremium ? 'Health and safety' : 'Guest policy'}</dt><dd>{selectedProperty.features.join(', ')}</dd></div>
                <div><dt>Email</dt><dd><a href={`mailto:${selectedProperty.email}`}>{selectedProperty.email}</a></dd></div>
                {result?.propertyId === selectedProperty.hotelmatePropertyId && result.services.length > 0 && <div className={s.profileServices}><dt>Facilities and services</dt><dd>{result.services.join(' · ')}</dd></div>}
              </dl>
              <div className={s.profileActions}>
                <a title="Choose your room and rate plan on BookOne" className={s.book} href={bookUrl} target="_blank" rel="noopener noreferrer">Book this hotel online</a>
                <a className={s.detailsButton} href={selectedProperty.phoneHref}><PhoneIcon size={14} /> {selectedProperty.phone}</a>
                <a className={s.detailsButton} href={selectedProperty.mapsUrl} target="_blank" rel="noopener noreferrer"><PinIcon size={14} /> Directions</a>
              </div>
              <p className={s.inventoryNote}>Live room details and availability are shown below. Final rates and reservation are confirmed in the secure booking engine.</p>
            </div>
        </article>

        {/* Compact inline search row (shown on home or as quick modifier on /rooms) */}
        <div className={s.toolbar}>
          <div className={s.dateRow}>
            <label>
              <CalendarIcon size={14} />
              <span>
                <small>Check in</small>
                <input
                  type="date"
                  min={booking.ready ? todayKey() : undefined}
                  value={fromDate}
                  onChange={(event) => {
                    const value = event.target.value;
                    if (value) booking.setDates(value, toDate > value ? toDate : addDaysKey(value, 1));
                  }}
                />
              </span>
            </label>
            <label>
              <CalendarIcon size={14} />
              <span>
                <small>Check out</small>
                <input
                  type="date"
                  min={fromDate ? addDaysKey(fromDate, 1) : undefined}
                  value={toDate}
                  onChange={(event) => {
                    if (event.target.value) booking.setDates(fromDate, event.target.value);
                  }}
                />
              </span>
            </label>
            <label className={s.numField}>
              <PeopleIcon size={14} />
              <span>
                <small>Guests</small>
                <input
                  type="number"
                  min={1}
                  max={MAX_ADULTS + MAX_CHILDREN}
                  value={guestsDraft}
                  onChange={(event) => {
                    const raw = event.target.value;
                    setGuestsDraft(raw);
                    if (!raw) return;
                    const count = Number(raw);
                    if (!Number.isInteger(count) || count < 1 || count > MAX_ADULTS + MAX_CHILDREN) return;
                    booking.setGuests(count);
                  }}
                  onBlur={() => setGuestsDraft(String(booking.guests))}
                />
              </span>
            </label>
            <label className={s.numField}>
              <span>
                <small>Rooms</small>
                <input
                  type="number"
                  min={1}
                  max={MAX_ROOMS}
                  value={roomsDraft}
                  onChange={(event) => {
                    const raw = event.target.value;
                    setRoomsDraft(raw);
                    if (!raw) return;
                    const count = Number(raw);
                    if (Number.isInteger(count) && count >= 1 && count <= MAX_ROOMS) booking.setRoomCount(count);
                  }}
                  onBlur={() => setRoomsDraft(String(booking.roomCount))}
                />
              </span>
            </label>
          </div>

          {!compact && (
            <div className={s.filterTabs} role="group" aria-label="Filter room categories">
              <button type="button" className={cx(s.tab, filter === 'all' && s.tabActive)} onClick={() => setFilter('all')}>
                All stays ({allRooms.length})
              </button>
              <button type="button" className={cx(s.tab, filter === 'overnight' && s.tabActive)} onClick={() => setFilter('overnight')}>
                Overnight rooms
              </button>
              {hasHourly && (
                <button type="button" className={cx(s.tab, filter === 'hourly' && s.tabActive)} onClick={() => setFilter('hourly')}>
                  Hourly &amp; transit
                </button>
              )}
            </div>
          )}
        </div>

        {loading && (
          <div className={s.skeletonGrid} role="status" aria-label="Checking live room availability">
            {[0, 1, 2].map((item) => (
              <div key={item} className={s.skeletonCard}>
                <div className={s.skeletonPhoto} />
                <div className={s.skeletonBody}>
                  <span className={s.skeletonLineShort} />
                  <span className={s.skeletonLineTitle} />
                  <span className={s.skeletonLineText} />
                  <span className={s.skeletonBox} />
                </div>
              </div>
            ))}
          </div>
        )}

        {availabilityFailed && (
          <div className={s.notice} role="status">
            <div><strong>{fetchError ? 'Live availability is temporarily unavailable' : 'No rooms returned for this search'}</strong>
              <p>{fetchError ? 'Please try again or check the hotel directly.' : 'Try other dates or change the number of rooms.'}</p></div>
            <div className={s.noticeActions}><button type="button" onClick={retryAvailability}>Try again</button><a href={bookUrl} target="_blank" rel="noopener noreferrer">Check on BookOne</a></div>
          </div>
        )}

        {!loading && (
          <div className={s.grid}>
            {visibleRooms.map((room, index) => {
              const photos = getRoomPhotos(room, selectedProperty.slug, propertyImages);
              const { index: activeSlide, select, bind } = roomSlides(room.id, photos.length);
              const currentPhoto = photos[activeSlide] ?? photos[0];
              const preferred = Math.max(0, room.ratePlans.findIndex(plan => plan.availableForStay));
              const activePlanIdx = room.ratePlans[planMap[room.id]] ? planMap[room.id] : preferred;
              const activePlan = room.ratePlans[activePlanIdx] ?? null;

              const detailQuery = new URLSearchParams({
                id: String(room.id),
                fromDate,
                toDate,
                noOfRooms: String(booking.roomCount),
                noOfPersons: String(booking.guests),
                noOfAdults: String(booking.adults),
                noOfChildren: String(booking.children),
              });
              detailQuery.set('property', selectedProperty.slug);
              const detailsUrl = `/room/?${detailQuery.toString()}`;
              const status = stayStatus(room, booking.roomCount, activePlan ?? undefined);
              const displayPrice = status === 'available'
                ? (activePlan?.averagePerNight ?? room.price)
                : status === 'unknown'
                  ? (room.roomOnlyPrice ?? room.pricePerNight)
                  : null;

              return (
                <Reveal key={room.id} delay={(index % 3) * 70} className={s.roomCardWrap}>
                  <Tilt3D maxTilt={2.4} className={s.cardTilt}>
                  <article className={s.card}>
                    <div className={s.mediaColumn}>
                      <div className={s.mediaWrap} {...bind}>
                        {currentPhoto.propertyView && <span className={s.propertyView}>Hotel exterior</span>}
                        <img loading="lazy" decoding="async"
                          key={room.id}
                          src={currentPhoto.url}
                          alt={currentPhoto.description || `${room.name} at ${selectedProperty.name}`}
                          className={cx(s.photo, s.photoActive)}
                          onError={(event) => {
                            const imgEl = event.currentTarget;
                            if (imgEl.getAttribute('src') === currentPhoto.fallback) return;
                          imgEl.alt = selectedProperty.name + ' exterior';
                            imgEl.src = currentPhoto.fallback;
                          }}
                        />
                        <div className={s.shade} />

                        <div className={s.topBadges}>
                          <p className={s.priceTag}>
                            {displayPrice !== null ? (
                              <>
                                {formatINR(displayPrice)}
                                <small>/night</small>
                              </>
                            ) : (
                              'Live tariff on BookOne'
                            )}
                          </p>
                          <p className={cx(s.availability, status !== 'available' ? s.availClosed : s.availOpen)}>
                            <i aria-hidden="true" />
                            {status === 'unavailable' ? 'Unavailable' : status === 'available' ? `${room.available} left` : 'Confirm availability'}
                          </p>
                        </div>

                        {photos.length > 1 && (
                          <div className={s.mediaNav}>
                            <button
                              type="button"
                              aria-label={`Previous photo of ${room.name}`}
                              onClick={() => select(activeSlide - 1)}
                            >
                              <ChevronLeftIcon size={16} />
                            </button>
                            <span>{activeSlide + 1} / {photos.length}</span>
                            <button
                              type="button"
                              aria-label={`Next photo of ${room.name}`}
                              onClick={() => select(activeSlide + 1)}
                            >
                              <ChevronRightIcon size={16} />
                            </button>
                          </div>
                        )}

                        <div className={s.mediaTitle}>
                          <p className={s.roomEyebrow}>{room.businessProductName || selectedProperty.short}</p>
                          <h3>{room.name}</h3>
                        </div>
                      </div>

                      {photos.length > 1 && (
                        <div className={s.imageChoices} aria-label={`${room.name} photos`}>
                          {photos.map((image, imageIndex) => (
                            <button
                              key={`${image.url}-${imageIndex}`}
                              type="button"
                              className={cx(s.imageChoice, imageIndex === activeSlide && s.imageChoiceActive)}
                              aria-label={image.description || `${room.name} photo ${imageIndex + 1}`}
                              aria-pressed={imageIndex === activeSlide}
                              ref={node => {
                                const strip = node?.parentElement;
                                if (!node || !strip || imageIndex !== activeSlide) return;
                                const item = node.getBoundingClientRect();
                                const box = strip.getBoundingClientRect();
                                if (item.left < box.left || item.right > box.right) {
                                  strip.scrollLeft += item.left - box.left - (box.width - item.width) / 2;
                                }
                              }}
                              onClick={() => select(imageIndex)}
                            >
                              <img
                                src={thumbnail(image.url)}
                                alt={image.description} decoding="async"
                                loading="lazy"
                                onError={(event) => {
                                  const imgEl = event.currentTarget;
                                  if (imgEl.dataset.fallbackApplied) return;
                                  imgEl.dataset.fallbackApplied = '1';
                                  imgEl.src = image.fallback;
                                }}
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className={s.cardBody}>
                      <div className={s.metaTop}>
                        {(room.badge || room.hourly) && (
                          <span className={s.badge}>
                            {room.badge || 'Flexible hourly stay'}
                          </span>
                        )}
                        <span className={s.roomIndex}>{String(index + 1).padStart(2, '0')}</span>
                      </div>

                      {(room.summary || room.description || room.roomDetails) && (
                        <p className={s.description}>{room.summary || room.description || room.roomDetails}</p>
                      )}

                      <div className={s.facts}>
                        <span>Sleeps {room.minimumOccupancy}{room.maximumOccupancy && room.maximumOccupancy !== room.minimumOccupancy ? `–${room.maximumOccupancy}` : ''}</span>
                        {room.children !== null && room.children > 0 && <span>{room.children} child{room.children === 1 ? '' : 'ren'}</span>}
                        {room.roomSize !== null && <span>{room.roomSize}</span>}
                        {room.minimumLengthOfStay !== null && <span>Min. {room.minimumLengthOfStay} night{room.minimumLengthOfStay === 1 ? '' : 's'}</span>}
                      </div>

                      {room.highlights.length > 0 && (
                        <ul className={s.highlights}>
                          {room.highlights.slice(0, 3).map((highlight) => (
                            <li key={highlight}><CheckIcon size={12} /> {highlight}</li>
                          ))}
                        </ul>
                      )}

                      {room.amenities.length > 0 && (
                        <ul className={s.amenities}>
                          {room.amenities.slice(0, 4).map((amenity) => (
                            <li key={amenity}>{amenity}</li>
                          ))}
                          {room.amenities.length > 4 && (
                            <li>+{room.amenities.length - 4} more</li>
                          )}
                        </ul>
                      )}

                      {room.ratePlans.length > 0 && activePlan && (
                        <section className={s.planBox} aria-label={`Rate plans for ${room.name}`}>
                          <div className={s.planTabs}>
                            {room.ratePlans.slice(0, 3).map((plan, pIndex) => (
                              <button
                                key={`${plan.code}-${plan.name}`}
                                type="button"
                                className={cx(s.planTab, pIndex === activePlanIdx && s.planTabActive)}
                                onClick={() => setPlanMap((m) => ({ ...m, [room.id]: pIndex }))}
                              >
                                {plan.name}
                              </button>
                            ))}
                          </div>
                          <div className={s.planDetail}>
                            <div>
                              <span className={s.planCode}>{activePlan.code}</span>
                              <strong>
                                {activePlan.averagePerNight !== null ? (
                                  <>
                                    {formatINR(activePlan.averagePerNight)} <small>/ night avg.</small>
                                  </>
                                ) : (
                                  'Rate unavailable'
                                )}
                              </strong>
                              {activePlan.description && <p>{activePlan.description}</p>}
                            </div>
                            <div className={s.planRight}>
                              <span className={activePlan.availableForStay ? s.planOpen : s.planClosed}>
                                {status === 'available' ? 'Available' : status === 'unavailable' ? 'Unavailable' : 'Confirm availability'}
                              </span>
                              {activePlan.total !== null && (
                                <small>{formatINR(activePlan.total)} for {nights} night{nights === 1 ? '' : 's'}</small>
                              )}
                            </div>
                          </div>
                        </section>
                      )}

                      <div className={s.cardActions}>
                        <Link className={s.detailsButton} href={detailsUrl}>
                          Explore room <ArrowRightIcon size={14} />
                        </Link>
                        <a title="Choose your room and rate plan on BookOne" className={s.book} href={bookUrl} target="_blank" rel="noopener noreferrer">
                          {status === 'unavailable' ? 'View other dates' : 'Book now'} <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  </article>
                  </Tilt3D>
                </Reveal>
              );
            })}
          </div>
        )}

        {!compact && !isPremium && (
          <Reveal delay={100}>
            <aside className={s.propertyCompare} aria-label="Our two Bhubaneswar hotels">
              <div className={s.compareCard}>
                <div className={s.compareMedia} style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={'propAirport'} />
                  <span className={s.compareBadge}><PinIcon size={12} /> 1 km from Airport</span>
                </div>
                <div className={s.compareBody}>
                  <p className={s.eyebrow}>Property 01 · Forest Park</p>
                  <h3>{airportProperty.name}</h3>
                  <p>{airportProperty.line1}, {airportProperty.line2}, Bhubaneswar {airportProperty.pin}.</p>
                  <div className={s.compareActions}>
                    <a href={bookUrl} target="_blank" rel="noopener noreferrer" className={s.book}>
                      Book online ↗
                    </a>
                    <a href={airportProperty.phoneHref} className={s.detailsButton}>
                      <PhoneIcon size={14} /> {airportProperty.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className={s.compareCard}>
                <div className={s.compareMedia} style={{ isolation: 'isolate' }}>
                <CoverPhoto asset={'propPremium'} />
                  <span className={s.compareBadge}><PinIcon size={12} /> Near SUM Hospital</span>
                </div>
                <div className={s.compareBody}>
                  <p className={s.eyebrow}>Property 02 · Shampur</p>
                  <h3>{premiumProperty.name}</h3>
                  <p>Featuring <strong>The Sky Lantern</strong> open-air restaurant. {premiumProperty.line1}, Bhubaneswar {premiumProperty.pin}.</p>
                  <div className={s.compareActions}>
                    <button
                      type="button"
                      className={s.book}
                      onClick={() => {
                        selectProperty(premiumProperty.slug);
                        document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <ArrowRightIcon size={14} /> View hotel details
                    </button>
                    <a href={premiumProperty.phoneHref} className={s.detailsButton}>
                      <PhoneIcon size={14} /> Call {premiumProperty.phone}
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </Reveal>
        )}
      </div>
    </section>
  );
}
