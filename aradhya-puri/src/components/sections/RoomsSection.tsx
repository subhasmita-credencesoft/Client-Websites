'use client';

import Link from 'next/link';
import { InventoryStatus, useAvailability } from '@/context/AvailabilityContext';
import { StayFields } from '@/components/rooms/StayFields';
import { RoomCard } from '@/components/rooms/RoomCard';
import { cx } from '@/lib/utils';
import s from './RoomsSection.module.scss';

interface Props {
  title?: string;
  /** pull the section up into the hero (home page only) */
  pullUp?: boolean;
  showAll?: boolean;
  id?: string;
}

export function RoomsSection({ title = 'Recommended Rooms to Stay', pullUp = false, showAll = false, id = 'rooms' }: Props) {
  const { rooms } = useAvailability();
  return (
    <section id={id} className={cx(s.section, pullUp && s.pull)}>
      <div className={s.head}>
        <h2 className={s.title}>{title}</h2>
        {showAll && (
          <Link href="/rooms" className={s.all}>
            See All
          </Link>
        )}
      </div>
      {!pullUp && <StayFields />}
      <InventoryStatus />
      <div className={s.grid}>
        {rooms.map((room, i) => (
          <RoomCard key={room.id} room={room} index={i} />
        ))}
      </div>
    </section>
  );
}
