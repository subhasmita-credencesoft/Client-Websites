'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { InventoryStatus, useAvailability } from '@/context/AvailabilityContext';
import { RoomDetail } from './RoomDetail';
import { StayFields } from './StayFields';
import s from './RoomDetail.module.scss';

export function LiveRoom({ id }: { id?: number }) {
  const params = useSearchParams();
  const { rooms, services, loading, error } = useAvailability();
  const roomId = id ?? Number(params.get('id'));
  const room = rooms.find(item => item.id === roomId);
  if (!room) return (
    <section className={s.pending}>
      <h1>Room availability</h1>
      <StayFields />
      <InventoryStatus />
      {!loading && !error && rooms.length > 0 && <p>This room is not listed for your selection.</p>}
      <Link href="/rooms/">Browse all rooms</Link>
    </section>
  );
  return <RoomDetail key={room.id} room={room} services={services} similar={rooms.filter(item => item.id !== room.id)} />;
}
