'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { CoverPhoto } from '@/components/ui/CoverPhoto';
import { img } from '@/data/assets';
import type { Room } from '@/data/rooms';
import { SITE } from '@/data/site';
import { useFlight } from '@/context/FlightContext';
import { formatINR } from '@/lib/utils';
import { HeartButton } from '@/components/ui/HeartButton';
import { Reveal } from '@/components/ui/Reveal';
import { Stars } from '@/components/ui/Stars';
import s from './RoomCard.module.scss';

interface Props {
  room: Room;
  /** position in its grid, used to stagger the entrance by column */
  index?: number;
}

export function RoomCard({ room, index = 0 }: Props) {
  const plan = room.plans[0];
  const flight = useFlight();
  const cardRef = useRef<HTMLElement>(null);

  const onOpen = () => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    flight.begin({
      src: img(room.imageKey),
      rect: { left: r.left, top: r.top, width: r.width, height: r.height },
      radius: 12,
    });
  };

  return (
    <Reveal delay={(index % 4) * 90}>
      <article ref={cardRef} className={s.card}>
        <div className={s.photo}>
          <CoverPhoto asset={room.imageKey} />
        </div>
        <div className={s.shade} />

        <Link href={room.href} className={s.cover} onClick={onOpen} aria-label={`View ${room.name}`} />

        <span className={s.price}>
          {plan ? <>From {formatINR(Math.min(...plan.breakdown.map(day => day.base)))}<small>/night</small></> : 'Check dates'}
        </span>
        <HeartButton className={s.heart} roomId={room.id} />

        <div className={s.info}>
          <h3 className={s.name}>{room.name}</h3>
          <p className={s.area}>
            {room.status}
          </p>
          <p className={s.rating}>
            <Stars value={SITE.rating} size={11} />
            <span>{SITE.rating.toFixed(1)}</span>
          </p>
        </div>
      </article>
    </Reveal>
  );
}
