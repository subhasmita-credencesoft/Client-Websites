'use client';

import { useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { img, roomPhotos, type AssetKey } from '@/data/assets';
import type { Room, Service } from '@/data/rooms';
import { SITE } from '@/data/site';
import { useFlight } from '@/context/FlightContext';
import { useIsoLayoutEffect } from '@/hooks/useIsoLayoutEffect';
import { cx } from '@/lib/utils';
import { HeartButton } from '@/components/ui/HeartButton';
import { ChevronRightIcon } from '@/components/ui/Icons';
import { Amenities } from './Amenities';
import { BookingCard } from './BookingCard';
import { RatingRow } from './RatingRow';
import { RoomCard } from './RoomCard';
import s from './RoomDetail.module.scss';

interface Props {
  room: Room;
  similar: Room[];
  services: Service[];
}

const DEFAULT_PHOTOS: AssetKey[] = ['interior1', 'interior2', 'interior3'];

/** Staggered rise-in wrapper for the detail blocks (70ms apart, from 250ms). */
function Rise({ step, children, className }: { step: number; children: ReactNode; className?: string }) {
  return (
    <div className={cx(s.rise, className)} style={{ animationDelay: `${250 + step * 70}ms` }}>
      {children}
    </div>
  );
}

export function RoomDetail({ room, similar, services }: Props) {
  const flight = useFlight();
  const mainRef = useRef<HTMLDivElement>(null);
  const [landed, setLanded] = useState(true);
  const [shot, setShot] = useState(0); // 0 = room photo, 1-3 = interiors

  // shared-element flight: card photo → main image rectangle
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

  const interiors = roomPhotos[room.imageKey] ?? DEFAULT_PHOTOS;
  const mainKey: AssetKey = shot === 0 ? room.imageKey : interiors[shot - 1];

  return (
    <div className={s.page}>
      <nav className={s.crumbs} aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <ChevronRightIcon size={12} />
        <Link href="/rooms">Rooms</Link>
        <ChevronRightIcon size={12} />
        <span className={s.muted}>
          {room.name}, {SITE.address.city}
        </span>
      </nav>

      <div className={s.grid}>
        {/* ───────── left: gallery ───────── */}
        <div className={s.left}>
          <div ref={mainRef} className={cx(s.main, !landed && s.hidden)}>
            <div className={s.mainHigh}>
              <CoverPhoto asset={mainKey} critical />
            </div>
            <HeartButton className={s.mainHeart} size={18} roomId={room.id} />
          </div>

          <Rise step={1}>
            <div className={s.thumbs}>
              {interiors.map((key, i) => (
                <button
                  key={key}
                  type="button"
                  className={cx(s.thumb, shot === i + 1 && s.thumbOn)}
                  style={{ backgroundImage: `url("${img(key)}")` }}
                  onClick={() => setShot((current) => (current === i + 1 ? 0 : i + 1))}
                  aria-label={`Show interior photo ${i + 1}`}
                  aria-pressed={shot === i + 1}
                />
              ))}
            </div>
          </Rise>
        </div>

        {/* ───────── right: details + booking ───────── */}
        <div className={s.right}>
          <Rise step={0}>
            <h1 className={s.name}>{room.name}</h1>
            <p className={s.meta}>
              {room.capacity && `Up to ${room.capacity} guests per room`} {room.size}
            </p>
          </Rise>

          <Rise step={1}>
            <p className={s.host}>
              Hosted by
              <span className={s.hostAvatar} style={{ backgroundImage: `url("${img('avatar1')}")` }} />
              <strong>{SITE.name} front desk</strong>
            </p>
          </Rise>

          <Rise step={2}>
            {room.description && (<>
              <h2 className={s.h2}>About {room.name}</h2>
              <p className={s.about}>{room.description}</p>
            </>)}
          </Rise>

          <Rise step={3}>
            <BookingCard room={room} />
          </Rise>

          <Rise step={4}>
            <RatingRow />
          </Rise>

          <Rise step={5}>
            <h2 className={s.h2}>Room facilities</h2>
            {room.facilities.length ? <Amenities items={room.facilities} /> : <p>No room-specific facilities listed.</p>}
            {services.length > 0 && (
              <>
                <h2 className={s.h2}>Hotel services &amp; nearby places</h2>
                <Amenities items={services} />
              </>
            )}
          </Rise>
        </div>
      </div>

      {similar.length > 0 && <Rise step={6}>
        <section className={s.similar}>
          <h2 className={s.similarTitle}>Similar Rooms to Stay</h2>
          <div className={s.similarGrid}>
            {similar.map((r, i) => (
              <RoomCard key={r.id} room={r} index={i} />
            ))}
          </div>
        </section>
      </Rise>}
    </div>
  );
}
