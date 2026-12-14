'use client';

import { buildBookOneEngineUrl } from '@domain/booking/rules';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import { useBooking } from '@features/booking';
import { cssVars } from '@shared/lib/cx';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { ArrowRightIcon, PhoneIcon } from '@shared/ui/Icons/Icons';
import s from './RoomCtaCard.module.scss';

export function RoomCtaCard({ count }: { count: number }) {
  const { hotel } = useAppPorts();
  const b = useBooking();
  if (count >= 4) return null;
  const bookingUrl = buildBookOneEngineUrl(b.availability?.bookingEngineUrl || hotel.bookingEngineUrl, {
    checkIn: b.effectiveIn,
    checkOut: b.effectiveOut,
    adults: b.adults,
    children: b.children,
    rooms: b.roomsCount,
  });
  return (
    <div className={s.cell} style={cssVars({ '--span': 4 - count, '--span-tablet': count % 2 === 1 ? 1 : 2 })}>
      <Reveal delay={count * 90} className={s.reveal}>
        <aside className={s.card}>
          <p className={s.eyebrow}>Book direct</p>
          <h3>Instant online booking</h3>
          <p className={s.text}>
            Reserve directly through our BookOne booking engine for live room inventory, or call the front desk.
          </p>
          <div className={s.actions}>
            <a href={hotel.phoneHref} className={s.call}>
              <PhoneIcon size={16} /> {hotel.phone}
            </a>
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={s.chat}>
              Book Online <ArrowRightIcon size={16} />
            </a>
          </div>
        </aside>
      </Reveal>
    </div>
  );
}
