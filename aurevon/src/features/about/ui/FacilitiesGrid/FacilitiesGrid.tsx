'use client';

import { splitPropertyServices } from '@domain/booking/rules';
import { formatINR } from '@domain/common/money';
import type { AmenityIcon as AmenityIconName } from '@domain/hotel/amenities';
import { useAppPorts } from '@features/_shared/AppPortsContext';
import { useBooking } from '@features/booking';
import { Reveal } from '@shared/motion/Reveal/Reveal';
import { AmenityIcon } from '@shared/ui/Icons/AmenityIcon';
import { SectionHeading } from '@shared/ui/SectionHeading/SectionHeading';
import s from './FacilitiesGrid.module.scss';

function fallbackIcon(name: string): AmenityIconName {
  const lower = name.toLowerCase();
  if (lower.includes('air')) return 'ac';
  if (lower.includes('tv')) return 'tv';
  if (lower.includes('parking') || lower.includes('transport')) return 'cab';
  if (lower.includes('wifi')) return 'wifi';
  if (lower.includes('housekeeping')) return 'service';
  return 'desk';
}

export function FacilitiesGrid() {
  const { hotel } = useAppPorts();
  const { availability, rooms, availabilityStatus, availabilityError, refreshAvailability } = useBooking();

  const { facilities, distances } = splitPropertyServices(availability?.propertyServices ?? []);

  return (
    <section className={s.section} aria-labelledby="facilities-title">
      <SectionHeading
        id="facilities-title"
        eyebrow="Property Facilities & Services"
        title="Comfort & essentials from our live directory"
        lead={availability?.businessDescription || 'Property amenities, room facilities and local distances loaded live from HotelMate PMS.'}
      />

      {availabilityStatus === 'error' ? (
        <div className={s.errorBox} role="alert">
          <p>{availabilityError || 'Could not load facilities right now.'}</p>
          <button type="button" className={s.retryBtn} onClick={refreshAvailability}>
            Try again
          </button>
        </div>
      ) : availabilityStatus === 'loading' ? (
        <div className={s.grid}>
          {[0, 1, 2, 3, 4, 5].map((skeleton) => (
            <div key={skeleton} className={s.skeleton} aria-hidden="true" />
          ))}
        </div>
      ) : (
        <>
          <div className={s.grid}>
            {facilities.map((item, i) => (
              <Reveal key={item.id ?? `${item.name}-${i}`} delay={(i % 3) * 90}>
                <article className={s.card}>
                  <span className={s.icon}>
                    {item.logoUrl ? (
                      <img src={item.logoUrl} alt="" width={34} height={34} loading="lazy" />
                    ) : (
                      <AmenityIcon name={fallbackIcon(item.name)} size={28} />
                    )}
                  </span>
                  {item.serviceType && <p className={s.badge}>{item.serviceType}</p>}
                  <h3>{item.name}</h3>
                  <p>{item.description || `Available on-site at ${availability?.propertyName || hotel.name}.`}</p>
                </article>
              </Reveal>
            ))}
          </div>

          {rooms.length > 0 && (
            <div className={s.roomFacilitiesBlock}>
              <h3 className={s.subTitle}>Facilities by room category</h3>
              <div className={s.roomFacGrid}>
                {rooms.map((room) => (
                  <article key={room.id || room.slug} className={s.roomFacCard}>
                    <div className={s.roomFacHead}>
                      <h4>{room.name}</h4>
                      {room.price !== null && <span>{formatINR(room.price)}/night</span>}
                    </div>
                    <p className={s.roomFacMeta}>
                      {room.noOfAvailable}/{room.noOfRooms} rooms available · {room.minimumOccupancy}–{room.maximumOccupancy} guests
                    </p>
                    <ul className={s.roomFacList}>
                      {room.roomFacilities.map((fac, idx) => (
                        <li key={fac.id || `${fac.name}-${idx}`}>
                          {fac.logoUrl && <img src={fac.logoUrl} alt="" width={16} height={16} loading="lazy" />}
                          <span>{fac.name}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          )}

          <Reveal>
            <aside className={s.know}>
              <h3>Property information & distances</h3>
              <ul>
                {distances.map((d, idx) => (
                  <li key={`${d.name}-${idx}`}>{d.name}</li>
                ))}
                {availability?.taxDetails.map((tax) => (
                  <li key={tax.name}>
                    {tax.name}:{' '}
                    {tax.slabs.length > 0
                      ? tax.slabs
                          .map((slab) => `${slab.percentage}% (₹${slab.minAmount.toLocaleString('en-IN')}–₹${slab.maxAmount.toLocaleString('en-IN')})`)
                          .join(' · ')
                      : `${tax.percentage}%`}
                  </li>
                ))}
                {availability?.email && <li>Email: {availability.email}</li>}
                {availability?.mobile && <li>Front desk phone / WhatsApp: +{availability.mobile}</li>}
              </ul>
            </aside>
          </Reveal>
        </>
      )}
    </section>
  );
}
