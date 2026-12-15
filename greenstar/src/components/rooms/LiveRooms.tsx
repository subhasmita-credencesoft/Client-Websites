'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { MAX_ADULTS, MAX_CHILDREN, MAX_ROOMS, useBooking } from '@/context/BookingContext';
import { bg, img, type AssetKey } from '@/data/assets';
import { PROPERTIES, SITE, bookingEngineLink, whatsappLink } from '@/data/site';
import { addDaysKey, fmtShort, nightsBetween, todayKey } from '@/lib/dates';
import { fetchHotelMateAvailability, type HotelMateAvailability, type HotelMateRoom } from '@/lib/hotelmate';
import { getRoomPhotos } from '@/lib/roomPhotos';
import { cx, formatINR } from '@/lib/utils';
import {
  ArrowRightIcon,
  CalendarIcon,
  ChatIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PeopleIcon,
  PhoneIcon,
  PinIcon,
} from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import s from './LiveRooms.module.scss';

type AvailabilityResult = HotelMateAvailability & { error?: string };
type RoomFilter = 'all' | 'overnight' | 'hourly';

interface FallbackRoomSpec {
  id: number;
  name: string;
  eyebrow: string;
  badge: string;
  hourly: boolean;
  summary: string;
  guests: number;
  images: Array<{ key: AssetKey; desc: string }>;
  highlights: string[];
  amenities: string[];
}

const FALLBACK_ROOMS: FallbackRoomSpec[] = [
  {
    id: 101,
    name: 'Suite Room',
    eyebrow: 'Airport Road · Signature Stay',
    badge: 'Most spacious',
    hourly: false,
    summary: 'Generous air-conditioned suite near Biju Patnaik International Airport with seating lounge, high-speed Wi-Fi and in-house dining access.',
    guests: 3,
    images: [
      { key: 'hotel3', desc: 'Suite Room bedroom and lounge' },
      { key: 'airportPhoto3', desc: 'Suite seating area' },
      { key: 'airportPhoto4', desc: 'Reception lounge' },
    ],
    highlights: ['1 km from Airport', 'Seating area', 'Power backup'],
    amenities: ['Air conditioning', 'Free fast Wi-Fi', 'Satellite TV', 'In-house restaurant', 'Free car parking', 'Geyser'],
  },
  {
    id: 102,
    name: 'Deluxe Room',
    eyebrow: 'Airport Road · Comfort Collection',
    badge: 'Guest favourite',
    hourly: false,
    summary: 'Well-appointed room tailored for business flyers and families seeking quiet rest minutes from the terminal.',
    guests: 2,
    images: [
      { key: 'hotel4', desc: 'Deluxe Room interior' },
      { key: 'airportPhoto2', desc: 'Guest bedroom' },
      { key: 'propAirport', desc: 'Property exterior' },
    ],
    highlights: ['Couple friendly', '24/7 power backup', 'Card payment'],
    amenities: ['Air conditioning', 'Free fast Wi-Fi', 'Cable TV', 'Coffee machine', 'Free parking', 'CCTV security'],
  },
  {
    id: 103,
    name: 'Classic Room',
    eyebrow: 'Airport Road · Essential Comfort',
    badge: 'Best value',
    hourly: false,
    summary: 'Clean, comfortable air-conditioned accommodation with everything needed for an easy overnight Bhubaneswar stopover.',
    guests: 2,
    images: [
      { key: 'hotel1', desc: 'Classic Room' },
      { key: 'hotel2', desc: 'Room interior' },
    ],
    highlights: ['About 1 km from Airport', 'Hot water geyser', 'In-house kitchen'],
    amenities: ['Air conditioning', 'Free Wi-Fi', 'Satellite TV', 'Free parking', 'Power backup'],
  },
  {
    id: 104,
    name: 'Hourly Transit Stay',
    eyebrow: 'Airport Road · Day & Transit',
    badge: 'Flexible hours',
    hourly: true,
    summary: 'Designed for short layovers, early morning arrivals, and daytime refreshes just about 1 km from Bhubaneswar Airport.',
    guests: 2,
    images: [
      { key: 'hotelHourly', desc: 'Hourly Transit room' },
      { key: 'propAirport', desc: 'Airport Road entrance' },
    ],
    highlights: ['Quick airport access', 'Day-use friendly', 'Fast check-in'],
    amenities: ['Air conditioning', 'Free Wi-Fi', 'Hot shower', 'In-house dining', 'Parking'],
  },
];

function buildFallbackRooms(): HotelMateRoom[] {
  return FALLBACK_ROOMS.map((item, idx) => ({
    id: item.id,
    name: item.name,
    description: item.summary,
    price: null,
    available: null,
    availabilityStatus: null,
    minimumOccupancy: 1,
    maximumOccupancy: item.guests,
    children: 1,
    roomSize: null,
    smoking: false,
    inventory: null,
    imageUrl: img(item.images[0].key, 1200),
    imageDescription: item.images[0].desc,
    images: item.images.map((im) => ({ url: img(im.key, 1200), description: im.desc })),
    amenities: item.amenities,
    ratePlans: [],
    hourly: item.hourly,
    alias: item.name,
    businessProductName: item.eyebrow,
    badge: item.badge,
    summary: item.summary,
    highlights: item.highlights,
    featured: idx === 0,
    dayTrip: item.hourly,
    shared: false,
    extraChargePerPerson: null,
    minimumLengthOfStay: null,
    maximumLengthOfStay: null,
  }));
}

export function LiveRooms({ compact = false }: { compact?: boolean }) {
  const booking = useBooking();
  const reducedMotion = useReducedMotion();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const isPremium = selectedProperty.slug === PROPERTIES[1].slug;
  const fromDate = booking.checkIn ?? todayKey();
  const toDate = booking.checkOut ?? addDaysKey(fromDate, 1);
  const nights = Math.max(1, nightsBetween(fromDate, toDate));
  const [result, setResult] = useState<AvailabilityResult | null>(null);
  const [slideMap, setSlideMap] = useState<Record<number, number>>({});
  const [planMap, setPlanMap] = useState<Record<number, number>>({});
  const [filter, setFilter] = useState<RoomFilter>('all');
  const [guestsDraft, setGuestsDraft] = useState(String(booking.guests));
  const [roomsDraft, setRoomsDraft] = useState(String(booking.roomCount));
  const [loading, setLoading] = useState(true);
  const [retry, setRetry] = useState(0);

  useEffect(() => { setGuestsDraft(String(booking.guests)); }, [booking.guests]);
  useEffect(() => { setRoomsDraft(String(booking.roomCount)); }, [booking.roomCount]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchHotelMateAvailability({ fromDate, toDate, noOfRooms: booking.roomCount, noOfPersons: booking.guests }, controller.signal, selectedProperty.hotelmatePropertyId)
      .then(setResult)
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        const message = error instanceof TypeError
          ? 'Live HotelMate feed is unreachable from this browser origin (CORS or offline).'
          : error instanceof Error ? error.message : 'Room availability could not be loaded.';
        setResult({ property: selectedProperty.name, fromDate, toDate, rooms: [], services: [], error: message });
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [fromDate, toDate, booking.guests, booking.roomCount, retry, selectedProperty.hotelmatePropertyId, selectedProperty.name]);

  const fallbackRooms = useMemo(() => buildFallbackRooms(), []);
  const liveRooms = useMemo(() => result?.rooms ?? [], [result]);
  const usingFallback = !isPremium && !loading && (Boolean(result?.error) || liveRooms.length === 0);
  const availabilityFailed = !loading && (Boolean(result?.error) || liveRooms.length === 0);
  const allRooms = usingFallback ? fallbackRooms : liveRooms;

  const visibleRooms = useMemo(() => {
    if (filter === 'hourly') return allRooms.filter((r) => r.hourly || r.dayTrip);
    if (filter === 'overnight') return allRooms.filter((r) => !r.hourly);
    return allRooms;
  }, [allRooms, filter]);

  useEffect(() => {
    if (reducedMotion || loading || !visibleRooms.length) return;
    const timer = window.setInterval(() => {
      setSlideMap((current) => {
        const next = { ...current };
        let changed = false;
        for (const room of visibleRooms) {
          const photoCount = getRoomPhotos(room, selectedProperty.slug).length;
          if (photoCount < 2) continue;
          next[room.id] = ((current[room.id] ?? 0) + 1) % photoCount;
          changed = true;
        }
        return changed ? next : current;
      });
    }, 2000);
    return () => window.clearInterval(timer);
  }, [loading, reducedMotion, selectedProperty.slug, visibleRooms]);

  const hasHourly = useMemo(() => allRooms.some((r) => r.hourly || r.dayTrip), [allRooms]);
  const bookUrl = bookingEngineLink({ fromDate, toDate, noOfRooms: booking.roomCount, noOfPersons: booking.guests, noOfAdults: booking.adults, noOfChildren: booking.children }, selectedProperty.slug);
  const airportProperty = PROPERTIES[0];
  const premiumProperty = PROPERTIES[1];

  useEffect(() => {
    const requestedProperty = new URLSearchParams(window.location.search).get('property');
    if (requestedProperty) booking.setProperty(requestedProperty);
  }, [booking.setProperty]);

  const selectProperty = (slug: string) => {
    booking.setProperty(slug);
    const url = new URL(window.location.href);
    if (slug === PROPERTIES[0].slug) url.searchParams.delete('property');
    else url.searchParams.set('property', slug);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  };

  return (
    <section id="rooms" className={cx(s.section, compact && s.compact)} aria-labelledby="live-rooms-title">
      <div className={s.container}>
        <Reveal>
          <div className={s.header}>
            <div>
              <p className={s.eyebrow}>
                <span className={cx(s.statusDot, availabilityFailed ? s.dotWarm : s.dotLive)} aria-hidden="true" />
                {isPremium ? 'The Greenstar Inn Premium · SUM Hospital Road' : usingFallback ? 'Signature Room Collection · Airport Road' : 'Live HotelMate Inventory · Airport Road'}
              </p>
              <h2 id="live-rooms-title">
                {isPremium ? 'The Greenstar Inn Premium' : compact ? 'Stay near the runway' : 'Suites & rooms curated for calm stays'}
              </h2>
              <p className={s.lead}>
                {isPremium ? 'Explore Premium room categories, facilities, live availability and current rates.' : 'Every room includes air conditioning, high-speed Wi-Fi, free parking, power backup, and in-house dining.'}
              </p>
            </div>
            <div className={s.headerRight}>
              <span className={s.staySummary}>
                {fmtShort(fromDate)} – {fmtShort(toDate)} · {nights} night{nights === 1 ? '' : 's'}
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
            <div className={s.profileImage} style={{ backgroundImage: bg(isPremium ? 'propPremium' : 'propAirport', 1400) }} />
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
                {result?.property === selectedProperty.name && result.services.length > 0 && <div className={s.profileServices}><dt>Hotel facilities</dt><dd>{result.services.join(' · ')}</dd></div>}
              </dl>
              <div className={s.profileActions}>
                <a className={s.book} href={bookUrl} target="_blank" rel="noopener noreferrer">Book this hotel online</a>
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
                  min={todayKey()}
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
                  min={addDaysKey(fromDate, 1)}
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
                    booking.setAdults(Math.min(count, MAX_ADULTS));
                    booking.setChildren(Math.min(MAX_CHILDREN, Math.max(0, count - MAX_ADULTS)));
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

        {usingFallback && (
          <div className={s.notice} role="status">
            <div>
              <strong>Showing our Airport Road room categories</strong>
              <p>
                {result?.error ?? 'HotelMate returned no live slots for these dates.'}{' '}
                Check exact real-time tariffs directly on BookOne or retry live sync.
              </p>
            </div>
            <div className={s.noticeActions}>
              <button type="button" onClick={() => setRetry((value) => value + 1)}>Retry live sync</button>
              <a href={bookUrl} target="_blank" rel="noopener noreferrer">Check live rates on BookOne ↗</a>
            </div>
          </div>
        )}

        {availabilityFailed && isPremium && (
          <div className={s.notice} role="status">
            <div><strong>Premium live rooms are temporarily unavailable</strong><p>{result?.error ?? 'HotelMate returned no rooms for these dates.'} You can retry or check the Premium booking engine directly.</p></div>
            <div className={s.noticeActions}><button type="button" onClick={() => setRetry((value) => value + 1)}>Retry live sync</button><a href={bookUrl} target="_blank" rel="noopener noreferrer">Open Premium booking engine</a></div>
          </div>
        )}

        {!loading && (
          <div className={s.grid}>
            {visibleRooms.map((room, index) => {
              const photos = getRoomPhotos(room, selectedProperty.slug);
              const activeSlide = (slideMap[room.id] ?? 0) % photos.length;
              const currentPhoto = photos[activeSlide] ?? photos[0];
              const soldOut = (room.available !== null && room.available < booking.roomCount) || room.availabilityStatus === 'Closed';
              const activePlanIdx = Math.min(planMap[room.id] ?? 0, Math.max(0, room.ratePlans.length - 1));
              const activePlan = room.ratePlans[activePlanIdx] ?? null;

              const detailQuery = new URLSearchParams({
                id: String(room.id),
                fromDate,
                toDate,
                noOfRooms: String(booking.roomCount),
                noOfPersons: String(booking.guests),
              });
              detailQuery.set('property', selectedProperty.slug);
              const detailsUrl = usingFallback ? bookUrl : `/room/?${detailQuery.toString()}`;
              const displayPrice = activePlan?.averagePerNight ?? room.price;

              return (
                <Reveal key={room.id} delay={(index % 3) * 70} className={s.roomCardWrap}>
                  <Tilt3D maxTilt={2.4} className={s.cardTilt}>
                  <article className={s.card}>
                    <div className={s.mediaColumn}>
                      <div className={s.mediaWrap}>
                        <img
                          key={`${room.id}-${currentPhoto.url}`}
                          src={currentPhoto.url}
                          alt={currentPhoto.description || `${room.name} at ${selectedProperty.name}`}
                          className={cx(s.photo, s.photoActive)}
                          onError={(event) => {
                            const imgEl = event.currentTarget;
                            if (imgEl.dataset.fallbackApplied) return;
                            imgEl.dataset.fallbackApplied = '1';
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
                          <p className={cx(s.availability, soldOut ? s.availClosed : s.availOpen)}>
                            <i aria-hidden="true" />
                            {soldOut
                              ? 'Sold out'
                              : room.available !== null
                                ? `${room.available} left`
                                : 'Available to book'}
                          </p>
                        </div>

                        {photos.length > 1 && (
                          <div className={s.mediaNav}>
                            <button
                              type="button"
                              aria-label={`Previous photo of ${room.name}`}
                              onClick={() => setSlideMap((m) => ({ ...m, [room.id]: (activeSlide - 1 + photos.length) % photos.length }))}
                            >
                              <ChevronLeftIcon size={16} />
                            </button>
                            <span>{activeSlide + 1} / {photos.length}</span>
                            <button
                              type="button"
                              aria-label={`Next photo of ${room.name}`}
                              onClick={() => setSlideMap((m) => ({ ...m, [room.id]: (activeSlide + 1) % photos.length }))}
                            >
                              <ChevronRightIcon size={16} />
                            </button>
                          </div>
                        )}

                        <div className={s.mediaTitle}>
                          <p className={s.roomEyebrow}>{room.businessProductName || 'Airport Road · Bhubaneswar'}</p>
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
                              onClick={() => setSlideMap((m) => ({ ...m, [room.id]: imageIndex }))}
                            >
                              <img
                                src={image.url}
                                alt=""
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

                      {(room.summary || room.description) && (
                        <p className={s.description}>{room.summary || room.description}</p>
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
                                {activePlan.availableForStay ? 'Available' : activePlan.status}
                              </span>
                              {activePlan.total !== null && (
                                <small>{formatINR(activePlan.total)} for {nights} night{nights === 1 ? '' : 's'}</small>
                              )}
                            </div>
                          </div>
                        </section>
                      )}

                      <div className={s.cardActions}>
                        {usingFallback ? (
                          <a className={s.detailsButton} href={whatsappLink(`Hello ${SITE.name}, I would like to enquire about the ${room.name} (${fmtShort(fromDate)} – ${fmtShort(toDate)}).`)} target="_blank" rel="noopener noreferrer">
                            <ChatIcon size={14} /> Enquire rates
                          </a>
                        ) : (
                          <Link className={s.detailsButton} href={detailsUrl}>
                            Explore room <ArrowRightIcon size={14} />
                          </Link>
                        )}
                        <a className={s.book} href={bookUrl} target="_blank" rel="noopener noreferrer">
                          {soldOut ? 'View other dates' : 'Reserve now'} <span aria-hidden="true">↗</span>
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
                <div className={s.compareMedia} style={{ backgroundImage: bg('propAirport', 1200) }}>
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
                <div className={s.compareMedia} style={{ backgroundImage: bg('propPremium', 1200) }}>
                  <span className={s.compareBadge}><PinIcon size={12} /> Near SUM Hospital</span>
                </div>
                <div className={s.compareBody}>
                  <p className={s.eyebrow}>Property 02 · Shampur</p>
                  <h3>{premiumProperty.name}</h3>
                  <p>Featuring <strong>The Sky Lantern</strong> open-air restaurant. {premiumProperty.line1}, Bhubaneswar {premiumProperty.pin}.</p>
                  <div className={s.compareActions}>
                    <Link href={`/rooms/?property=${premiumProperty.slug}`} className={s.book}>
                      <ArrowRightIcon size={14} /> View hotel details
                    </Link>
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
