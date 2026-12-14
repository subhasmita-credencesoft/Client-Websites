'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { formatINR } from '@domain/common/money';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import type { Room } from '@features/rooms/domain/room.types';
import { cx } from '@shared/lib/cx';
import { useFlight } from '@shared/motion/FlightContext';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { HeartButton } from '@shared/ui/HeartButton/HeartButton';
import { PinIcon } from '@shared/ui/Icons/Icons';
import s from './RoomCard.module.scss';

interface Props {
  room: Room;
  index?: number;
  requestedRooms?: number;
}

export function RoomCard({ room, index = 0, requestedRooms = 1 }: Props) {
  const { assets, hotel } = useAppPorts();
  const flight = useFlight();
  const cardRef = useRef<HTMLElement>(null);
  const photoSrc = room.imageUrls[0] ?? assets.img(room.imageKey, 700);
  const isAvailable = room.status.toLowerCase() === 'open' && room.noOfAvailable >= requestedRooms;
  const facPreview = room.roomFacilities
    .slice(0, 3)
    .map((f) => f.name)
    .join(' · ');

  const onOpen = () => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    flight.begin({
      src: photoSrc,
      rect: { left: r.left, top: r.top, width: r.width, height: r.height },
      radius: 12,
    });
  };

  return (
    <Reveal delay={(index % 4) * 90}>
      <article ref={cardRef} className={s.card}>
        <div className={s.photo} style={{ backgroundImage: `url("${photoSrc}")` }} />
        <div className={s.shade} />

        <Link href={`/rooms/${room.slug}`} className={cx(s.cover)} onClick={onOpen} aria-label={`View ${room.name}`} />

        <span className={cx(s.price, !isAvailable && s.soldOut)}>
          {!isAvailable ? (
            'Unavailable'
          ) : room.price === null ? (
            'On request'
          ) : (
            <>
              {formatINR(room.price)}
              <small>/night</small>
            </>
          )}
        </span>
        <HeartButton className={s.heart} />

        <div className={s.info}>
          <h3 className={s.name}>{room.name}</h3>
          <p className={s.meta}>
            {room.noOfAvailable} of {room.noOfRooms} left · Up to {room.maximumOccupancy} guests
          </p>
          {facPreview ? (
            <p className={s.area}>{facPreview}</p>
          ) : (
            <p className={s.area}>
              <PinIcon size={12} /> {hotel.address.area}, {hotel.address.city}
            </p>
          )}
        </div>
      </article>
    </Reveal>
  );
}
