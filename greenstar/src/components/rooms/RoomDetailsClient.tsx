'use client';

import Link from 'next/link';
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { guestSplit, MAX_ADULTS, MAX_CHILDREN, MAX_ROOMS, readBookingParams, useBooking } from '@/context/BookingContext';
import { img, thumbnail } from '@/data/assets';
import { PROPERTIES } from '@/data/site';
import { addDaysKey, todayKey } from '@/lib/dates';
import { stayStatus, fetchHotelMateAvailability, type HotelMateImage, type HotelMateRoom } from '@/lib/hotelmate';
import { getRoomPhotos } from '@/lib/roomPhotos';
import { cx, formatINR } from '@/lib/utils';
import { ChevronLeftIcon, ChevronRightIcon } from '@/components/ui/Icons';
import { Lightbox } from '@/components/ui/Lightbox';
import { Reveal } from '@/components/ui/Reveal';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import s from './RoomDetailsClient.module.scss';

interface Search { fromDate: string; toDate: string; noOfRooms: number; noOfPersons: number }

function dateLabel(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function RoomDetailsClient() {
  const booking = useBooking();
  const selectedProperty = PROPERTIES.find((property) => property.slug === booking.propertySlug) ?? PROPERTIES[0];
  const reducedMotion = useReducedMotion();
  const initialBookingRef = useRef(booking);
  const { setDates, setRoomCount, setAdults, setChildren } = booking;
  const [roomId, setRoomId] = useState<number | null>(null);
  const [allRooms, setAllRooms] = useState<HotelMateRoom[]>([]);
  const [propertyImages, setPropertyImages] = useState<HotelMateImage[]>([]);
  const [propertyServices, setPropertyServices] = useState<string[]>([]);
  const [search, setSearch] = useState<Search | null>(null);
  const [guestsDraft, setGuestsDraft] = useState('');
  const [roomsDraft, setRoomsDraft] = useState('');
  const [room, setRoom] = useState<HotelMateRoom | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const roomIdRef = useRef<number | null>(null);
  roomIdRef.current = roomId;

  useEffect(() => {
    const fallback = initialBookingRef.current;
    const params = new URLSearchParams(window.location.search);
    const parsedId = Number(params.get('id'));
    const nextId = params.has('id') ? (Number.isSafeInteger(parsedId) && parsedId > 0 ? parsedId : -1) : null;
    roomIdRef.current = nextId;
    setRoomId(nextId);
    const { fromDate, toDate, noOfRooms, noOfPersons, adults, kids } = readBookingParams(params, fallback);
    setSearch({ fromDate, toDate, noOfRooms, noOfPersons });
    setGuestsDraft(String(noOfPersons));
    setRoomsDraft(String(noOfRooms));
    setDates(fromDate, toDate);
    setRoomCount(noOfRooms);
    setAdults(adults);
    setChildren(kids);
  }, [setDates, setRoomCount, setAdults, setChildren]);

  useEffect(() => {
    if (!search) return;
    const controller = new AbortController();
    setLoading(true);
    setRoom(null);
    setAllRooms([]);
    setLightboxIndex(null);
    setError('');
    fetchHotelMateAvailability(search, controller.signal, selectedProperty.hotelmatePropertyId)
      .then((result) => {
        if (controller.signal.aborted) return;
        setAllRooms(result.rooms);
        setPropertyImages(result.propertyImages);
        setPropertyServices(result.services);
        const targetId = roomIdRef.current;
        const match = targetId === null ? result.rooms[0] : result.rooms.find(item => item.id === targetId);
        setRoom(match ?? null);
        setImageIndex(0);
        if (!match) setError(targetId === null ? 'No rooms were returned for these dates. Try another date range.' : 'This room is unavailable for your search. Browse other rooms or change your dates.');
      })
      .catch((reason: unknown) => {
        if (controller.signal.aborted) return;
        if (reason instanceof DOMException && reason.name === 'AbortError') return;
        setError('We could not check this room right now. Please retry or contact the hotel.');
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [search, retry, selectedProperty.hotelmatePropertyId]);

  const galleryImages = useMemo(() => {
    if (room) return getRoomPhotos(room, selectedProperty.slug, propertyImages);
    const cover = propertyImages[0]?.url || img(selectedProperty.slug === PROPERTIES[1].slug ? 'propPremium' : 'propAirport', 1600);
    return [{ url: cover, description: selectedProperty.name, fallback: img(selectedProperty.slug === PROPERTIES[1].slug ? 'propPremium' : 'propAirport', 1600) }];
  }, [room, selectedProperty, propertyImages]);

  useEffect(() => {
    if (reducedMotion || galleryImages.length <= 1 || lightboxIndex !== null) return;
    const id = window.setInterval(() => {
      setImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [reducedMotion, galleryImages.length, lightboxIndex]);

  const updateSearch = useCallback((patch: Partial<Search>) => {
    if (!search) return;
    const next = { ...search, ...patch };
    if (next.fromDate < todayKey()) return;
    if (next.toDate <= next.fromDate) next.toDate = addDaysKey(next.fromDate, 1);
    const url = new URL(window.location.href);
    const split = guestSplit(next.noOfPersons, booking.children);
    Object.entries({ ...next, noOfAdults: split.adults, noOfChildren: split.children })
      .forEach(([key, value]) => url.searchParams.set(key, String(value)));
    window.history.replaceState(window.history.state, '', url);
    setSearch(next);
    setImageIndex(0);
    setDates(next.fromDate, next.toDate);
    setRoomCount(next.noOfRooms);
    if (next.noOfPersons !== search.noOfPersons) {
      setAdults(split.adults);
      setChildren(split.children);
    }
  }, [search, booking.children, setDates, setRoomCount, setAdults, setChildren]);

  const switchRoom = (nextId: number) => {
    setRoomId(nextId);
    const match = allRooms.find((item) => item.id === nextId);
    if (match) {
      setRoom(match);
      setImageIndex(0);
      setError('');
    }
    if (search) {
      const q = new URLSearchParams({
        id: String(nextId),
        fromDate: search.fromDate,
        toDate: search.toDate,
        noOfRooms: String(search.noOfRooms),
        noOfPersons: String(search.noOfPersons),
        noOfAdults: String(booking.adults),
        noOfChildren: String(booking.children),
      });
      window.history.replaceState(null, '', booking.hrefFor(`/room/?${q.toString()}`));
    }
  };

  const safeGalleryIdx = imageIndex % galleryImages.length;
  const currentHeroPhoto = galleryImages[safeGalleryIdx] ?? galleryImages[0];
  const selectedAlt = currentHeroPhoto?.description || room?.name || `${selectedProperty.name} guest room`;
  const bookUrl = booking.bookUrl;
  const status = room ? stayStatus(room, booking.roomCount) : 'unknown';
  const heroTitle = room?.name ?? (loading ? 'Loading your room' : 'Room unavailable');
  const titleWords = heroTitle.split(' ');

  const lightboxItems = useMemo(
    () => galleryImages.map((image, i) => ({
      src: image.url,
      alt: image.description || `${heroTitle} photo ${i + 1}`,
      caption: image.description || `${heroTitle} - ${selectedProperty.name}`,
    })),
    [galleryImages, heroTitle, selectedProperty.name],
  );

  return (
    <div className={s.page}>
      {/* Always-present full-bleed cinematic hero */}
      <section className={s.heroStage} aria-label={`${heroTitle} showcase`}>
        <div className={s.heroBackdrop}>
          <img loading="eager" decoding="async"
            key={currentHeroPhoto.url}
            src={currentHeroPhoto.url}
            alt={selectedAlt}
            className={cx(s.heroSlide, s.heroSlideActive)}
            onError={(event) => {
              const imgEl = event.currentTarget;
              if (imgEl.dataset.fallbackApplied) return;
              imgEl.dataset.fallbackApplied = '1';
              imgEl.src = currentHeroPhoto.fallback;
            }}
          />
          <div className={s.heroShade} aria-hidden="true" />
          <div className={s.heroFade} aria-hidden="true" />
        </div>

        <div className={s.heroShell}>
          <div className={s.topline}>
            <Link href={booking.roomsUrl} className={s.backLink}>← All rooms</Link>
            <span>{selectedProperty.name} - {selectedProperty.area}</span>
          </div>

          <div className={s.heroMain}>
            <div className={s.heroContent}>
              <p className={s.eyebrow}>
                <span className={cx(s.dot, status !== 'available' ? s.dotClosed : s.dotOpen)} aria-hidden="true" />
                {room ? (room.businessProductName || `${selectedProperty.area} live room`) : `${selectedProperty.name} live inventory`}
                {room?.hourly ? ' · Flexible hourly stay' : ''}
              </p>

              <h1 key={heroTitle} className={s.heroTitle} aria-label={heroTitle}>
                {titleWords.map((word, i) => (
                  <Fragment key={`${word}-${i}`}>
                    <span className={s.word} aria-hidden="true">
                      <span className={s.wordInner} style={{ animationDelay: `${140 + i * 75}ms` }}>
                        {word}
                      </span>
                    </span>{' '}
                  </Fragment>
                ))}
              </h1>

              <p className={s.heroLead}>
                {room
                  ? (room.summary || room.description || `Comfortable, air-conditioned stay in the ${room.name} at ${selectedProperty.name}.`)
                  : error || 'Checking room details and nightly rates.'}
              </p>

              {room && (
                <div className={s.heroFacts}>
                  <span>Sleeps {room.minimumOccupancy}{room.maximumOccupancy ? `–${room.maximumOccupancy}` : ''}</span>
                  {room.roomSize !== null && <span>{room.roomSize} room size</span>}
                  {galleryImages[0].propertyView && <span>Hotel exterior</span>}
                  {status === 'available' && <span>{room.available} available for dates</span>}
                  {room.price !== null && <span>From {formatINR(room.price)} / night</span>}
                </div>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div className={s.heroControls}>
                <button
                  type="button"
                  className={s.slideArrow}
                  aria-label="Previous room photo"
                  onClick={() => setImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
                >
                  <ChevronLeftIcon size={18} />
                </button>
                <button
                  type="button"
                  className={s.expandBtn}
                  onClick={() => setLightboxIndex(safeGalleryIdx)}
                >
                  View full photo ({safeGalleryIdx + 1}/{galleryImages.length})
                </button>
                <button
                  type="button"
                  className={s.slideArrow}
                  aria-label="Next room photo"
                  onClick={() => setImageIndex((prev) => (prev + 1) % galleryImages.length)}
                >
                  <ChevronRightIcon size={18} />
                </button>
              </div>
            )}
          </div>

          {allRooms.length > 1 && (
            <nav className={s.roomSwitcher} aria-label="Switch room type">
              {allRooms.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={cx(s.switchPill, item.id === room?.id && s.switchPillActive)}
                  onClick={() => switchRoom(item.id)}
                  aria-pressed={item.id === room?.id}
                >
                  <span>{item.name}</span>
                  {item.price !== null && <small>{formatINR(item.price)}</small>}
                </button>
              ))}
            </nav>
          )}
        </div>
      </section>

      <div className={s.bodyShell}>
        {galleryImages.length > 1 && (
          <div className={s.gallery} aria-label="Room photo gallery">
            {galleryImages.map((image, index) => (
              <button
                key={`${image.url}-${index}`}
                type="button"
                className={safeGalleryIdx === index ? s.galleryActive : ''}
                aria-label={image.description || `${heroTitle} photo ${index + 1}`}
                aria-pressed={safeGalleryIdx === index}
                onClick={() => setImageIndex(index)}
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

        {loading && (
          <div className={s.loading} role="status">
            <span className={s.loadingShimmer} />
            <p>Loading live room details and rate plans…</p>
          </div>
        )}

        {!loading && error && (
          <div className={s.error} role="status">
            <p>{error}</p>
            <div>
              <button type="button" onClick={() => setRetry((value) => value + 1)}>Try again</button>
              <Link href={booking.roomsUrl}>Browse rooms</Link>
              <a href={bookUrl} target="_blank" rel="noopener noreferrer">Open {selectedProperty.name} booking engine</a>
            </div>
          </div>
        )}

        {!loading && room && search && (
          <div className={s.contentGrid}>
            <div className={s.mainColumn}>
              <Reveal>
                <section className={s.section}>
                  <p className={s.kicker}>Room overview</p>
                  <h2>A comfortable stay, with the details made clear.</h2>
                  <p className={s.copy}>{room.description || room.summary || room.roomDetails || `Stay in the ${room.name} at ${selectedProperty.name}, Bhubaneswar.`}</p>
                  {room.roomDetails && room.roomDetails !== room.description && <p className={s.copy}>{room.roomDetails}</p>}
                  {room.highlights.length > 0 && <ul className={s.highlights}>{room.highlights.map((item) => <li key={item}><span>✦</span>{item}</li>)}</ul>}
                </section>
              </Reveal>

              <Reveal delay={80}>
                <section className={s.section}>
                  <p className={s.kicker}>Everything in the room</p>
                  <h2>Facilities &amp; room details</h2>
                  {propertyServices.length > 0 && <div className={s.propertyServices}><h3>Hotel facilities and services</h3><ul className={s.facilities}>{propertyServices.map((service) => <li key={service}>{service}</li>)}</ul></div>}
                  {room.amenities.length > 0 ? <ul className={s.facilities}>{room.amenities.map((item) => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul> : <p className={s.muted}>HotelMate has not supplied a facilities list for this room.</p>}
                  <dl className={s.detailGrid}>
                    <div><dt>Room type</dt><dd>{room.alias || room.businessProductName || room.name}</dd></div>
                    <div><dt>Occupancy</dt><dd>{room.minimumOccupancy}{room.maximumOccupancy ? `–${room.maximumOccupancy}` : ''} guests</dd></div>
                    {room.children !== null && <div><dt>Children</dt><dd>{room.children} permitted</dd></div>}
                    {room.roomSize !== null && <div><dt>Room size</dt><dd>{room.roomSize}</dd></div>}
                    {room.inventory !== null && <div><dt>Total room inventory</dt><dd>{room.inventory}</dd></div>}
                    {room.smoking !== null && <div><dt>Smoking</dt><dd>{typeof room.smoking === 'boolean' ? (room.smoking ? 'Smoking allowed' : 'Non-smoking') : room.smoking}</dd></div>}
                    <div><dt>Shared room</dt><dd>{room.shared ? 'Yes' : 'No'}</dd></div>
                    <div><dt>Day trip</dt><dd>{room.dayTrip ? 'Available' : 'Not listed'}</dd></div>
                    {room.minimumLengthOfStay !== null && <div><dt>Minimum stay</dt><dd>{room.minimumLengthOfStay} night{room.minimumLengthOfStay === 1 ? '' : 's'}</dd></div>}
                    {room.maximumLengthOfStay !== null && <div><dt>Maximum stay</dt><dd>{room.maximumLengthOfStay} nights</dd></div>}
                    {room.extraChargePerPerson !== null && <div><dt>Extra person charge</dt><dd>{formatINR(room.extraChargePerPerson)}</dd></div>}
                    {room.featured && <div><dt>HotelMate selection</dt><dd>Featured room</dd></div>}
                  </dl>
                </section>
              </Reveal>

              <Reveal delay={140}>
                <section className={s.section}>
                  <div className={s.rateHeading}><div><p className={s.kicker}>HotelMate live inventory</p><h2>Plans for your stay</h2></div><p>{dateLabel(search.fromDate)} – {dateLabel(search.toDate)}</p></div>
                  {room.ratePlans.length > 0 ? <div className={s.plans}>
                    {room.ratePlans.map((plan) => <article className={s.rateCard} key={`${plan.code}-${plan.name}`}>
                      <div className={s.rateTop}><div><span className={s.planCode}>{plan.code}</span><h3>{plan.name}</h3>{plan.description && <p>{plan.description}</p>}</div><span className={plan.availableForStay ? s.open : s.closed}>{plan.availableForStay ? 'Available for selected stay' : stayStatus(room, booking.roomCount, plan) === 'unavailable' ? 'Unavailable' : 'Confirm availability'}</span></div>
                      <div className={s.moneyRow}><strong>{plan.averagePerNight !== null ? <>{formatINR(plan.averagePerNight)}<small> average / night</small></> : 'Rate unavailable'}</strong>{plan.total !== null && <span>{formatINR(plan.total)}<small> rate total for {plan.nightlyRates.length} night{plan.nightlyRates.length === 1 ? '' : 's'}</small></span>}</div>
                      <div className={s.nightlyTable}><div className={s.tableHeader}><span>Date</span><span>Rate</span><span>Availability</span></div>{plan.nightlyRates.map((night) => <div className={s.tableRow} key={night.date}><span>{dateLabel(night.date)}</span><strong>{night.amount !== null ? formatINR(night.amount) : 'No rate'}</strong><span>{night.available !== null ? `${night.available} rooms · ` : ''}{night.status}</span></div>)}</div>
                      <div className={s.planRules}>
                        {plan.currency && <span>Currency: {plan.currency}</span>}
                        {plan.effectiveDate && <span>Plan dates: {dateLabel(plan.effectiveDate)}{plan.expiryDate ? ` – ${dateLabel(plan.expiryDate)}` : ''}</span>}
                        {plan.restriction && <span>Restriction: {plan.restriction}</span>}
                        {plan.minimumOccupancy !== null && <span>Occupancy: {plan.minimumOccupancy}{plan.maximumOccupancy !== null ? `–${plan.maximumOccupancy}` : '+'}</span>}
                        {plan.minimumLengthOfStay !== null && <span>Minimum stay: {plan.minimumLengthOfStay} nights</span>}
                        {plan.maximumLengthOfStay !== null && <span>Maximum stay: {plan.maximumLengthOfStay} nights</span>}
                        {plan.childAgeLimit !== null && <span>Child age limit: {plan.childAgeLimit} years</span>}
                        {plan.noOfChildren !== null && <span>Children included: {plan.noOfChildren}</span>}
                        {plan.extraChargePerPerson !== null && <span>Extra person: {formatINR(plan.extraChargePerPerson)}</span>}
                        {plan.extraChargePerChild !== null && <span>Extra child: {formatINR(plan.extraChargePerChild)}</span>}
                        {plan.extraChargePerChild3To5yrs !== null && <span>Child 3–5 years: {formatINR(plan.extraChargePerChild3To5yrs)}</span>}
                        {plan.weekdays.length > 0 && <span>Applies: {plan.weekdays.map((day) => day.slice(0, 3)).join(', ')}</span>}
                        {plan.services.map((service) => <span key={service}>Includes: {service}</span>)}
                        {plan.active !== null && <span>{plan.active ? 'Active plan' : 'Inactive plan'}</span>}
                      </div>
                    </article>)}
                  </div> : <p className={s.muted}>No rate plans were returned for these dates. Try changing your stay dates or open the booking engine.</p>}
                </section>
              </Reveal>
            </div>

            <aside className={s.bookingAside}>
              <div className={s.bookingCard}>
                <p className={s.kicker}>Your stay</p>
                <h2>Check live dates</h2>
                <label>Check in<input type="date" min={todayKey()} value={search.fromDate} onChange={(event) => event.target.value && updateSearch({ fromDate: event.target.value })} /></label>
                <label>Check out<input type="date" min={addDaysKey(search.fromDate, 1)} value={search.toDate} onChange={(event) => event.target.value && updateSearch({ toDate: event.target.value })} /></label>
                <div className={s.controlRow}><label>Guests<input type="number" min={1} max={MAX_ADULTS + MAX_CHILDREN} value={guestsDraft} onChange={(event) => { const raw = event.target.value; setGuestsDraft(raw); if (!raw) return; const value = Number(raw); if (Number.isInteger(value) && value >= 1 && value <= MAX_ADULTS + MAX_CHILDREN) updateSearch({ noOfPersons: value }); }} onBlur={() => setGuestsDraft(String(search.noOfPersons))} /></label><label>Rooms<input type="number" min={1} max={MAX_ROOMS} value={roomsDraft} onChange={(event) => { const raw = event.target.value; setRoomsDraft(raw); if (!raw) return; const value = Number(raw); if (Number.isInteger(value) && value >= 1 && value <= MAX_ROOMS) updateSearch({ noOfRooms: value }); }} onBlur={() => setRoomsDraft(String(search.noOfRooms))} /></label></div>
                {(room.price ?? room.roomOnlyPrice ?? room.pricePerNight) !== null && (
                  <p className={s.asidePrice}>
                    <strong>{formatINR((room.price ?? room.roomOnlyPrice ?? room.pricePerNight)!)}</strong>
                    <span>{room.price !== null ? 'starting average per night' : 'base room tariff / night'}</span>
                  </p>
                )}
                <p className={status !== 'available' ? s.asideUnavailable : s.asideAvailable}>
                  {status === 'unavailable' ? 'No matching inventory for this search' : status === 'available' ? `${room.available} room${room.available === 1 ? '' : 's'} available` : 'Confirm availability on BookOne'}
                </p>
                <a title="Select your room and rate plan on BookOne" className={s.bookButton} href={bookUrl} target="_blank" rel="noopener noreferrer">{status === 'unavailable' ? 'Check other dates' : 'Choose room on BookOne'} <span aria-hidden="true">↗</span></a>
                <p className={s.bookingNote}>Your dates, rooms and guests carry over. Choose your room and rate plan on BookOne.</p>
              </div>
            </aside>
          </div>
        )}
      </div>

      <Lightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndex={setLightboxIndex}
      />
    </div>
  );
}
