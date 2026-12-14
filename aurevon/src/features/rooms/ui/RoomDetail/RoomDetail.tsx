'use client';

import { useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { splitPropertyServices } from '@domain/booking/rules';
import { formatINR } from '@domain/common/money';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import { useBooking } from '@features/booking';
import { findRoomBySlug, getSimilarRoomsFromList, roomAbout } from '@features/rooms/data/rooms.repo';
import type { Room } from '@features/rooms/domain/room.types';
import { useIsoLayoutEffect } from '@shared/hooks/useIsoLayoutEffect';
import { cx } from '@shared/lib/cx';
import { useFlight } from '@shared/motion/FlightContext';
import { HeartButton } from '@shared/ui/HeartButton/HeartButton';
import { ChevronRightIcon } from '@shared/ui/Icons/Icons';
import { Amenities } from '../Amenities/Amenities';
import { RoomCard } from '../RoomCard/RoomCard';
import { RoomCtaCard } from '../RoomCtaCard/RoomCtaCard';
import s from './RoomDetail.module.scss';

interface Props {
  slug: string;
  renderBooking: (room: Room) => ReactNode;
}

function Rise({ step, children, className }: { step: number; children: ReactNode; className?: string }) {
  return (
    <div className={cx(s.rise, className)} style={{ animationDelay: `${250 + step * 70}ms` }}>
      {children}
    </div>
  );
}

export function RoomDetail({ slug, renderBooking }: Props) {
  const { assets, hotel } = useAppPorts();
  const { rooms, availability, availabilityStatus, availabilityError, roomsCount, refreshAvailability } = useBooking();
  const flight = useFlight();
  const mainRef = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState(true);
  const [shot, setShot] = useState(0);

  useIsoLayoutEffect(() => {
    window.scrollTo(0, 0);
    const started = flight.land(
      () => {
        const r = mainRef.current?.getBoundingClientRect();
        return r
          ? { left: r.left, top: r.top, width: r.width, height: r.height }
          : { left: 0, top: 0, width: 0, height: 0 };
      },
      10,
      () => setLanded(true),
    );
    if (started) setLanded(false);
  }, [flight]);

  const room = findRoomBySlug(rooms, slug);
  const similar = room ? getSimilarRoomsFromList(rooms, room.slug) : [];

  if (availabilityStatus === 'loading') {
    return (
      <div className={s.page}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRightIcon size={12} />
          <Link href="/rooms">Rooms</Link>
          <ChevronRightIcon size={12} />
          <span className={s.muted}>Loading room details…</span>
        </nav>

        <div className={s.grid}>
          <div className={s.left}>
            <div ref={mainRef} className={cx(s.main, s.skeletonBox, !landed && s.hidden)} />
            <div className={s.thumbs}>
              {[0, 1, 2].map((i) => (
                <div key={i} className={cx(s.thumb, s.skeletonBox)} />
              ))}
            </div>
          </div>
          <div className={s.right}>
            <div className={cx(s.skeletonLine, s.skeletonTitle)} />
            <div className={cx(s.skeletonLine, s.skeletonText)} />
            <div className={cx(s.skeletonBox, s.skeletonCard)} />
          </div>
        </div>
      </div>
    );
  }

  if (availabilityStatus === 'error') {
    return (
      <div className={s.page}>
        <div className={s.stateBox} role="alert">
          <h1>Could not load live room details</h1>
          <p>{availabilityError || 'Please check your connection and try again.'}</p>
          <div className={s.stateActions}>
            <button type="button" className={s.retryBtn} onClick={refreshAvailability}>
              Try again
            </button>
            <Link href="/rooms" className={s.backLink}>
              Back to all rooms
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!room) {
    return (
      <div className={s.page}>
        <div className={s.stateBox}>
          <h1>Room category not found</h1>
          <p>This room category is not available for the selected query. View all active rooms below.</p>
          <div className={s.stateActions}>
            <Link href="/rooms" className={s.retryBtn}>
              Browse all rooms
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const gallerySources =
    room.imageUrls.length > 0
      ? room.imageUrls.slice(0, 4)
      : [assets.img(room.imageKey, 1400), ...room.galleryKeys.map((k) => assets.img(k, 1000))];

  const thumbSources =
    room.imageUrls.length > 1
      ? room.imageUrls.slice(1, 4)
      : room.galleryKeys.map((k) => assets.img(k, 500));

  const activePhoto = gallerySources[shot] ?? gallerySources[0];
  const { facilities: hotelFacilities, distances: nearbyItems } = splitPropertyServices(
    availability?.propertyServices ?? [],
  );
  const cityLabel = availability?.address.city || hotel.address.city;
  const localityLabel = availability?.address.locality || hotel.address.area;
  const hotelLabel = availability?.propertyName || hotel.name;
  const aboutText = roomAbout(room);

  return (
    <div className={s.page}>
      <nav className={s.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <ChevronRightIcon size={12} />
        <Link href="/rooms">Rooms</Link>
        <ChevronRightIcon size={12} />
        <span className={s.muted}>
          {room.name}, {cityLabel}
        </span>
      </nav>

      <div className={s.grid}>
        <div className={s.left}>
          <div ref={mainRef} className={cx(s.main, !landed && s.hidden)}>
            <div className={s.mainHigh} style={{ backgroundImage: `url("${activePhoto}")` }} />
            <HeartButton className={s.mainHeart} size={18} />
          </div>

          <Rise step={1}>
            <div className={s.thumbs}>
              {thumbSources.map((src, i) => (
                <button
                  key={`${room.slug}-thumb-${i}`}
                  type="button"
                  className={cx(s.thumb, shot === i + 1 && s.thumbOn)}
                  style={{ backgroundImage: `url("${src}")` }}
                  onClick={() => setShot((current) => (current === i + 1 ? 0 : i + 1))}
                  aria-label={`Show interior photo ${i + 1}`}
                  aria-pressed={shot === i + 1}
                />
              ))}
            </div>
          </Rise>

          {room.dailyRates.length > 0 && (
            <Rise step={2}>
              <div className={s.ratesTable}>
                <h2 className={s.h2}>Live nightly breakdown</h2>
                <ul>
                  {room.dailyRates.map((day) => (
                    <li key={day.id || day.date}>
                      <span>{day.date}</span>
                      <span>
                        {day.status} · {day.noOfAvailable}/{day.totalNoRooms} available
                      </span>
                      <strong>{formatINR(day.price)}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </Rise>
          )}
        </div>

        <div className={s.right}>
          <Rise step={0}>
            <h1 className={s.name}>{room.name}</h1>
            <p className={s.meta}>{room.highlights.join(' · ')}</p>
            <div className={s.specPills}>
              <span>
                {room.status} · {room.noOfAvailable}/{room.noOfRooms} rooms available
              </span>
              <span>
                Occupancy {room.minimumOccupancy}–{room.maximumOccupancy} guests
                {room.noOfChild > 0 ? ` · ${room.noOfChild} children` : ''}
              </span>
              <span>
                Stay {room.minimumLengthOfStay}–{room.maximumLengthOfStay} nights
              </span>
              {room.roomOnlyPrice > 0 && <span>Base rate {formatINR(room.roomOnlyPrice)}</span>}
            </div>
          </Rise>

          <Rise step={1}>
            <p className={s.host}>
              <span className={s.hostAvatar} style={{ backgroundImage: `url("${assets.img('slide3', 1200)}")` }} />
              <strong>{hotelLabel}</strong>
              <span>
                {localityLabel}, {cityLabel}
                {availability?.managerName ? ` · Managed by ${availability.managerName}` : ''}
              </span>
            </p>
          </Rise>

          <Rise step={2}>
            <h2 className={s.h2}>About {room.name}</h2>
            <p className={s.about}>{aboutText}</p>
          </Rise>

          <Rise step={3}>{renderBooking(room)}</Rise>

          {room.ratePlans.length > 0 && (
            <Rise step={4}>
              <h2 className={s.h2}>Active rate plans</h2>
              <ul className={s.plansList}>
                {room.ratePlans.map((plan) => (
                  <li key={plan.code} className={s.planItem}>
                    <div>
                      <strong>{plan.name}</strong>
                      <small>
                        {plan.code} · Valid {plan.effectiveDate} to {plan.expiryDate} · Min stay {plan.minimumLengthOfStay}n
                      </small>
                    </div>
                    <strong>{formatINR(plan.amount)}</strong>
                  </li>
                ))}
              </ul>
            </Rise>
          )}

          <Rise step={5}>
            <h2 className={s.h2}>Room facilities</h2>
            <Amenities facilities={room.roomFacilities} />
          </Rise>

          {hotelFacilities.length > 0 && (
            <Rise step={6}>
              <h2 className={s.h2}>Property facilities</h2>
              <ul className={s.hotelFacList}>
                {hotelFacilities.map((item, idx) => (
                  <li key={item.id ?? `${item.name}-${idx}`}>
                    {item.logoUrl && <img src={item.logoUrl} alt="" width={20} height={20} loading="lazy" />}
                    <span>{item.name}</span>
                  </li>
                ))}
              </ul>
            </Rise>
          )}

          {nearbyItems.length > 0 && (
            <Rise step={7}>
              <h2 className={s.h2}>Nearby landmarks & transit</h2>
              <ul className={s.nearbyList}>
                {nearbyItems.map((item, idx) => (
                  <li key={`${item.name}-${idx}`}>{item.name}</li>
                ))}
              </ul>
            </Rise>
          )}
        </div>
      </div>

      <Rise step={7}>
        <section className={s.similar}>
          <h2 className={s.similarTitle}>{similar.length ? `Also at ${hotelLabel}` : 'Plan your stay'}</h2>
          <div className={s.similarGrid}>
            {similar.map((r, i) => (
              <RoomCard key={r.id || r.slug} room={r} index={i} requestedRooms={roomsCount} />
            ))}
            <RoomCtaCard count={similar.length} />
          </div>
        </section>
      </Rise>
    </div>
  );
}
